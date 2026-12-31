package session

import (
	"context"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unicode/utf8"

	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/fsutil"
	"github.com/google/uuid"
)

const (
	messageHistoryLimitBytes = 64 << 20
	messageHistoryLimitCount = 10000
	messageReportLimitBytes  = 16 << 10
	reportCardNameLimit      = 512
	messageReportsPerMessage = 128
	maxReplyPageSize         = 100
	maxReplyWaiters          = 32
	messageFileMode          = 0o600
)

// MessageDelivery records process input evidence, not proof of CLI processing.
type MessageDelivery string

const (
	MessageAccepted     MessageDelivery = "accepted"
	MessageSubmitting   MessageDelivery = "submitting"
	MessageSubmitted    MessageDelivery = "submitted"
	MessageNotSubmitted MessageDelivery = "not_submitted"
	MessageUncertain    MessageDelivery = "uncertain"
)

// MessageRecord is retained history for one prompt.
type MessageRecord struct {
	ID                    string          `json:"message_id"`
	Kind                  string          `json:"kind,omitempty"`
	Recurring             bool            `json:"recurring,omitempty"`
	OriginalMessageID     string          `json:"original_message_id,omitempty"`
	ReplyID               string          `json:"reply_id,omitempty"`
	ReportKind            string          `json:"report_kind,omitempty"`
	DashboardID           string          `json:"dashboard_id"`
	SenderSessionID       string          `json:"sender_session_id"`
	SenderActivationID    string          `json:"sender_activation_id"`
	RecipientSessionID    string          `json:"recipient_session_id"`
	RecipientActivationID string          `json:"recipient_activation_id"`
	RecipientProcessID    string          `json:"recipient_process_id,omitempty"`
	Text                  string          `json:"text"`
	Delivery              MessageDelivery `json:"delivery"`
	Warning               string          `json:"warning,omitempty"`
	CreatedAt             time.Time       `json:"created_at"`
	UpdatedAt             time.Time       `json:"updated_at"`
	Replies               []MessageReply  `json:"replies,omitempty"`
	Sequence              uint64          `json:"sequence"`
}

// MessageReply is an explicit report from the pinned recipient activation.
type MessageReply struct {
	ID                 string             `json:"reply_id"`
	MessageID          string             `json:"message_id"`
	SenderSessionID    string             `json:"sender_session_id"`
	SenderActivationID string             `json:"sender_activation_id"`
	SenderCardID       string             `json:"sender_card_id,omitempty"`
	SenderCardName     string             `json:"sender_card_name,omitempty"`
	Kind               string             `json:"kind"`
	Text               string             `json:"text"`
	CreatedAt          time.Time          `json:"created_at"`
	Sequence           uint64             `json:"sequence"`
	Notification       *ReplyNotification `json:"notification,omitempty"`
}

// NotificationState describes delivery evidence for a report wake-up.
type NotificationState string

const (
	NotificationPending     NotificationState = "pending"
	NotificationAccepted    NotificationState = "accepted"
	NotificationSubmitted   NotificationState = "submitted"
	NotificationUncertain   NotificationState = "uncertain"
	NotificationUnavailable NotificationState = "unavailable"
	NotificationNotRequired NotificationState = "not_required"
)

// ReplyNotification tracks delivery of a wake-up independently from the report.
type ReplyNotification struct {
	State          NotificationState `json:"state"`
	MessageID      string            `json:"message_id,omitempty"`
	OperationID    string            `json:"operation_id,omitempty"`
	FailureCode    string            `json:"failure_code,omitempty"`
	FailureMessage string            `json:"failure_message,omitempty"`
	Attempt        uint64            `json:"attempt,omitempty"`
	RequestID      string            `json:"request_id,omitempty"`
}

// PendingNotification binds a retained report to the original delivery identity.
type PendingNotification struct {
	Message MessageRecord
	Reply   MessageReply
}

type sendReceipt struct {
	SenderSessionID string `json:"sender_session_id"`
	RequestID       string `json:"request_id"`
	Fingerprint     string `json:"fingerprint"`
	MessageID       string `json:"message_id"`
	Recurring       bool   `json:"recurring,omitempty"`
}
type reportReceipt struct {
	RecipientSessionID    string `json:"recipient_session_id"`
	RecipientActivationID string `json:"recipient_activation_id"`
	MessageID             string `json:"message_id"`
	RequestID             string `json:"request_id"`
	Fingerprint           string `json:"fingerprint"`
	ReplyID               string `json:"reply_id"`
}
type messageStoreData struct {
	Messages             []MessageRecord     `json:"messages"`
	Sends                []sendReceipt       `json:"send_receipts,omitempty"`
	Reports              []reportReceipt     `json:"report_receipts,omitempty"`
	Sequence             uint64              `json:"sequence"`
	DashboardGenerations map[string]uint64   `json:"dashboard_generations,omitempty"`
	Schedules            []RecurringSchedule `json:"recurring_schedules,omitempty"`
}

// RecurringSchedule is the durable definition of a recurring human prompt.
type RecurringSchedule struct {
	ID          string        `json:"id"`
	DashboardID string        `json:"dashboard_id"`
	SessionID   string        `json:"session_id"`
	Text        string        `json:"text"`
	Interval    time.Duration `json:"interval"`
	NextDue     time.Time     `json:"next_due"`
}

// MessageStore serializes messaging history independently from the manager lock.
type MessageStore struct {
	mu                 sync.Mutex
	path               string
	data               messageStoreData
	changed            chan struct{}
	reportsChanged     chan struct{}
	reportScopeChanged chan struct{}
	waiters            int
	runtimeDelivery    map[string]runtimeDeliveryOutcome
	onRecipientDeleted func(string)
	onDashboardDeleted func(string)
}

// NewMessageStore loads the durable message journal from a private directory.
func NewMessageStore(configDir string) (*MessageStore, error) {
	dir := filepath.Join(configDir, "messaging")
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return nil, fmt.Errorf("create messaging directory: %w", err)
	}
	store := &MessageStore{
		path:               filepath.Join(dir, "history.json"),
		changed:            make(chan struct{}),
		reportsChanged:     make(chan struct{}),
		reportScopeChanged: make(chan struct{}),
		data:               messageStoreData{DashboardGenerations: make(map[string]uint64)},
		runtimeDelivery:    make(map[string]runtimeDeliveryOutcome),
	}
	bytes, err := os.ReadFile(store.path)
	if errors.Is(err, os.ErrNotExist) {
		return store, nil
	}
	if err != nil {
		return nil, fmt.Errorf("read messaging history: %w", err)
	}
	if err = json.Unmarshal(bytes, &store.data); err != nil {
		return nil, fmt.Errorf("decode messaging history: %w", err)
	}
	if store.data.DashboardGenerations == nil {
		store.data.DashboardGenerations = make(map[string]uint64)
	}
	seen := make(map[string]bool)
	for _, schedule := range store.data.Schedules {
		if _, parseErr := uuid.Parse(
			schedule.ID,
		); parseErr != nil || schedule.DashboardID == "" || schedule.SessionID == "" || schedule.Interval <= 0 || schedule.Interval%time.Minute != 0 || schedule.NextDue.IsZero() || driver.ValidatePrompt(schedule.Text) != nil ||
			seen[schedule.ID] {
			return nil, errors.New("invalid recurring message schedule")
		}
		seen[schedule.ID] = true
	}
	return store, nil
}

// SetDeletionHooks installs non-blocking in-memory cleanup callbacks. Hooks run
// under the store lock and must not call back into the store or manager.
func (s *MessageStore) SetDeletionHooks(recipient, dashboard func(string)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onRecipientDeleted, s.onDashboardDeleted = recipient, dashboard
}

type runtimeDeliveryOutcome struct {
	state   MessageDelivery
	warning string
}

// MessageAdmission pins sender and recipient sessions until submission begins
// or lifecycle teardown invalidates the pending operation.
type MessageAdmission struct {
	manager               *Manager
	sender                *Session
	recipient             *Session
	authority             *activationAuthority
	senderID              string
	senderActivationID    string
	recipientID           string
	recipientActivationID string
	recipientProcessID    string
	token                 string
	ctx                   context.Context
	cancel                context.CancelFunc
	started               bool
	invalidated           bool
	publishing            bool
	published             bool
	released              bool
	reportMessageID       string
	reportReplyID         string
	humanDashboardID      string
	humanScope            func() error
}

// RecipientProcessID is the process identity captured by this reservation.
func (a *MessageAdmission) RecipientProcessID() string { return a.recipientProcessID }

// Release drops the lifecycle reservation. It is safe to call more than once.
func (a *MessageAdmission) Release() {
	if a == nil || a.manager == nil {
		return
	}
	m := a.manager
	m.mu.Lock()
	defer m.mu.Unlock()
	m.releaseMessageAdmissionLocked(a)
}

// MessagingError is a safe, stable failure category for API transports.
type MessagingError struct {
	Code    string
	Message string
	Cause   error
}

func (e *MessagingError) Error() string { return e.Message }
func (e *MessagingError) Unwrap() error { return e.Cause }

func messagingError(code, message string, cause error) error {
	return &MessagingError{Code: code, Message: message, Cause: cause}
}

// RecurringSchedules returns an independent snapshot of stored definitions.
func (s *MessageStore) RecurringSchedules() []RecurringSchedule {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]RecurringSchedule(nil), s.data.Schedules...)
}

// AddRecurringSchedule durably saves a definition before it is acknowledged.
func (s *MessageStore) AddRecurringSchedule(schedule RecurringSchedule) error {
	if _, err := uuid.Parse(
		schedule.ID,
	); err != nil || schedule.DashboardID == "" || schedule.SessionID == "" || schedule.Interval <= 0 || schedule.Interval%time.Minute != 0 || schedule.NextDue.IsZero() ||
		driver.ValidatePrompt(schedule.Text) != nil {
		return errors.New("invalid recurring message schedule")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, existing := range s.data.Schedules {
		if existing.ID == schedule.ID {
			return errors.New("schedule already exists")
		}
	}
	s.data.Schedules = append(s.data.Schedules, schedule)
	if err := s.saveLocked(); err != nil {
		s.data.Schedules = s.data.Schedules[:len(s.data.Schedules)-1]
		return err
	}
	s.signalLocked()
	return nil
}

// ClaimRecurringSchedule advances a matching deadline durably before dispatch.
func (s *MessageStore) ClaimRecurringSchedule(id string, expected, next time.Time) (bool, error) {
	if !next.After(expected) {
		return false, errors.New("next deadline must advance")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	for i := range s.data.Schedules {
		item := &s.data.Schedules[i]
		if item.ID != id || !item.NextDue.Equal(expected) {
			continue
		}
		old := item.NextDue
		item.NextDue = next
		if err := s.saveLocked(); err != nil {
			item.NextDue = old
			return false, err
		}
		s.signalLocked()
		return true, nil
	}
	return false, nil
}

// RemoveRecurringSchedule deletes a definition during recovery or cleanup.
func (s *MessageStore) RemoveRecurringSchedule(id string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, item := range s.data.Schedules {
		if item.ID != id {
			continue
		}
		old := append([]RecurringSchedule(nil), s.data.Schedules...)
		s.data.Schedules = append(s.data.Schedules[:i], s.data.Schedules[i+1:]...)
		if err := s.saveLocked(); err != nil {
			s.data.Schedules = old
			return err
		}
		s.signalLocked()
		return nil
	}
	return nil
}

// SendFingerprint returns a stable digest of the complete delivery target and content.
func SendFingerprint(recipientSessionID, activationID, text string) string {
	sum := sha256.Sum256([]byte(recipientSessionID + "\x00" + activationID + "\x00" + text))
	return hex.EncodeToString(sum[:])
}

// FindSend returns a prior receipt for stable request replay.
func (s *MessageStore) FindSend(senderID, requestID string) (sendReceipt, bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, receipt := range s.data.Sends {
		if receipt.SenderSessionID == senderID && receipt.RequestID == requestID {
			return receipt, true, nil
		}
	}
	return sendReceipt{}, false, nil
}

// RollbackIntent removes an intent only when operation admission itself failed.
func (s *MessageStore) RollbackIntent(senderID, requestID, messageID string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	prior, removedReports, removeErr := s.removeRolledBackMessageLocked(senderID, messageID)
	if removeErr != nil {
		return removeErr
	}
	for i, receipt := range s.data.Sends {
		if receipt.SenderSessionID == senderID && receipt.RequestID == requestID {
			s.data.Sends = append(s.data.Sends[:i], s.data.Sends[i+1:]...)
			break
		}
	}
	if err := s.saveLocked(); err != nil {
		if removedReports {
			s.data = prior
			return err
		}
		// Admission never reached a worker, so forgetting it in memory is safe;
		// startup recovery will mark a stale on-disk intent uncertain.
		s.signalLocked()
		return err
	}
	s.signalLocked()
	if removedReports {
		s.signalReportsLocked()
	}
	return nil
}

// Preserve a report-bearing message if the removal cannot be persisted.
func (s *MessageStore) removeRolledBackMessageLocked(senderID, messageID string) (messageStoreData, bool, error) {
	for i, message := range s.data.Messages {
		if message.ID != messageID || message.SenderSessionID != senderID {
			continue
		}
		var prior messageStoreData
		removedReports := len(message.Replies) != 0
		if removedReports {
			old, err := cloneMessageData(s.data)
			if err != nil {
				return messageStoreData{}, false, err
			}
			prior = old
			s.data.DashboardGenerations[message.DashboardID]++
			s.removeReportReceiptsLocked(messageID)
		}
		s.data.Messages = append(s.data.Messages[:i], s.data.Messages[i+1:]...)
		return prior, removedReports, nil
	}
	return messageStoreData{}, false, nil
}

func (s *MessageStore) removeReportReceiptsLocked(messageID string) {
	kept := s.data.Reports[:0]
	for _, receipt := range s.data.Reports {
		if receipt.MessageID != messageID {
			kept = append(kept, receipt)
		}
	}
	s.data.Reports = kept
}

// WaitTurn keeps prompts for one activation in durable acceptance order.
func (s *MessageStore) WaitTurn(ctx context.Context, messageID string) error {
	for {
		s.mu.Lock()
		var current *MessageRecord
		for i := range s.data.Messages {
			if s.data.Messages[i].ID == messageID {
				current = &s.data.Messages[i]
				break
			}
		}
		if current == nil {
			s.mu.Unlock()
			return errors.New("message history is unavailable")
		}
		blocked := false
		for i := range s.data.Messages {
			previous := &s.data.Messages[i]
			if s.messageBlocksTurnLocked(previous, current) {
				blocked = true
				break
			}
		}
		changed := s.changed
		s.mu.Unlock()
		if !blocked {
			return nil
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-changed:
		}
	}
}

func (s *MessageStore) messageBlocksTurnLocked(previous, current *MessageRecord) bool {
	previousProcess, currentProcess := previous.RecipientProcessID, current.RecipientProcessID
	if previousProcess == "" {
		previousProcess = previous.RecipientActivationID
	}
	if currentProcess == "" {
		currentProcess = current.RecipientActivationID
	}
	if previous.RecipientSessionID != current.RecipientSessionID ||
		previousProcess != currentProcess || previous.Sequence >= current.Sequence {
		return false
	}
	if previous.Delivery != MessageAccepted && previous.Delivery != MessageSubmitting {
		return false
	}
	return !s.runtimeDeliveryFinishedLocked(previous.ID)
}

// CreateIntent durably records content and a compact request receipt before PTY input.
func (s *MessageStore) CreateIntent(record MessageRecord, requestID, fingerprint string) (MessageRecord, error) {
	return s.createIntent(record, requestID, fingerprint, nil)
}

// CreateIntentWithAdmission persists intent and retention changes as one
// transaction with durable operation admission.
func (s *MessageStore) CreateIntentWithAdmission(
	record MessageRecord,
	requestID, fingerprint string,
	persistAcceptance func() error,
) (MessageRecord, error) {
	return s.createIntent(record, requestID, fingerprint, persistAcceptance)
}

//nolint:gocognit,funlen // Persistence and operation admission are one rollback-capable history transaction.
func (s *MessageStore) createIntent(
	record MessageRecord,
	requestID, fingerprint string,
	persistAcceptance func() error,
) (MessageRecord, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, receipt := range s.data.Sends {
		if receipt.SenderSessionID == record.SenderSessionID && receipt.RequestID == requestID {
			if receipt.Fingerprint != fingerprint {
				return MessageRecord{}, messagingError(
					"request_id_conflict",
					"request_id was already used with different delivery arguments",
					nil,
				)
			}
			for _, existing := range s.data.Messages {
				if existing.ID == receipt.MessageID {
					return existing, nil
				}
			}
			return MessageRecord{
				ID:       receipt.MessageID,
				Delivery: MessageUncertain,
			}, messagingError("history_unavailable", "message history was evicted or deleted; retry will not submit it again", nil)
		}
	}
	if record.ID == "" {
		record.ID = uuid.NewString()
	}
	if record.CreatedAt.IsZero() {
		record.CreatedAt = time.Now().UTC()
	}
	record.UpdatedAt = record.CreatedAt
	record.Delivery = MessageAccepted
	old, cloneErr := cloneMessageData(s.data)
	if cloneErr != nil {
		return MessageRecord{}, cloneErr
	}
	if record.Kind == driver.PromptReportNotification {
		found := false
		for i := range s.data.Messages {
			parent := &s.data.Messages[i]
			if parent.ID != record.OriginalMessageID || parent.DashboardID != record.DashboardID ||
				parent.SenderSessionID != record.RecipientSessionID || parent.SenderActivationID != record.RecipientActivationID {
				continue
			}
			for j := range parent.Replies {
				reply := &parent.Replies[j]
				if reply.ID == record.ReplyID && reply.Kind == record.ReportKind && reply.SenderSessionID == record.SenderSessionID &&
					reply.SenderActivationID == record.SenderActivationID && reply.Notification != nil &&
					reply.Notification.State == NotificationPending && reply.Notification.RequestID == requestID {
					reply.Notification.State = NotificationAccepted
					reply.Notification.MessageID = record.ID
					found = true
					break
				}
			}
		}
		if !found {
			return MessageRecord{}, messagingError("history_unavailable", "report notification is no longer eligible", nil)
		}
	}
	s.data.Sequence++
	record.Sequence = s.data.Sequence
	s.data.Messages = append(s.data.Messages, record)
	s.data.Sends = append(
		s.data.Sends,
		sendReceipt{
			SenderSessionID: record.SenderSessionID,
			RequestID:       requestID,
			Fingerprint:     fingerprint,
			MessageID:       record.ID,
			Recurring:       record.Recurring,
		},
	)
	_, removedReports := s.evictLocked()
	if err := s.saveLocked(); err != nil {
		s.data = old
		return MessageRecord{}, messagingError(
			"storage_unavailable",
			"message history could not be saved; retry with the same request_id",
			err,
		)
	}
	if persistAcceptance != nil {
		if err := persistAcceptance(); err != nil {
			s.data = old
			rollbackErr := s.saveLocked()
			s.signalLocked()
			return MessageRecord{}, errors.Join(
				messagingError("journal_unavailable", "operation admission could not be saved; retry with the same request_id", err),
				rollbackErr,
			)
		}
	}
	s.pruneRuntimeDeliveryLocked()
	s.signalLocked()
	if removedReports > 0 {
		s.signalReportsLocked()
	}
	return record, nil
}

// UpdateDelivery persists state evidence for an admitted prompt.
func (s *MessageStore) UpdateDelivery(messageID string, state MessageDelivery, warning string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i := range s.data.Messages {
		if s.data.Messages[i].ID != messageID {
			continue
		}
		old, cloneErr := cloneMessageData(s.data)
		if cloneErr != nil {
			return cloneErr
		}
		s.data.Messages[i].Delivery, s.data.Messages[i].Warning = state, warning
		s.data.Messages[i].UpdatedAt = time.Now().UTC()
		_, removedReports := s.evictLocked()
		if err := s.saveLocked(); err != nil {
			s.data = old
			s.rememberUnsavedDeliveryLocked(messageID, state, warning)
			return messagingError("storage_unavailable", "message delivery state could not be saved", err)
		}
		s.pruneRuntimeDeliveryLocked()
		delete(s.runtimeDelivery, messageID)
		s.signalLocked()
		if removedReports > 0 {
			s.signalReportsLocked()
		}
		return nil
	}
	return messagingError("history_unavailable", "message history is unavailable", nil)
}

func (s *MessageStore) rememberUnsavedDeliveryLocked(messageID string, state MessageDelivery, warning string) {
	if !isTerminalMessageDelivery(state) {
		return
	}
	if s.runtimeDelivery == nil {
		s.runtimeDelivery = make(map[string]runtimeDeliveryOutcome)
	}
	outcome := runtimeDeliveryOutcome{state: state, warning: warning}
	if state == MessageSubmitted {
		outcome.state = MessageUncertain
		outcome.warning = "prompt bytes were written but the delivery outcome could not be saved"
	}
	s.runtimeDelivery[messageID] = outcome
	s.signalLocked()
}

func isTerminalMessageDelivery(state MessageDelivery) bool {
	return state == MessageSubmitted || state == MessageNotSubmitted || state == MessageUncertain
}

func (s *MessageStore) runtimeDeliveryFinishedLocked(messageID string) bool {
	_, found := s.runtimeDelivery[messageID]
	return found
}

// ReportAuthor identifies the activation and the card it started with.
type ReportAuthor struct {
	SessionID, ActivationID, CardID, CardName string
}

// RecordReply records a report when card attribution is unavailable.
func (s *MessageStore) RecordReply(recipientID, activationID, requestID, messageID, kind, text string) (MessageReply, error) {
	return s.RecordReplyWithAuthor(ReportAuthor{SessionID: recipientID, ActivationID: activationID}, requestID, messageID, kind, text)
}

// RecordReplyWithAuthor persists an idempotent report and its attribution together.
//
//nolint:funlen,gocognit,nestif // Idempotency, activation binding, quota enforcement, and durable append are atomic.
func (s *MessageStore) RecordReplyWithAuthor(author ReportAuthor, requestID, messageID, kind, text string) (MessageReply, error) {
	recipientID, activationID := author.SessionID, author.ActivationID
	if !utf8.ValidString(text) || len(text) == 0 {
		return MessageReply{}, messagingError("invalid_request", "report text must be nonempty UTF-8", nil)
	}
	if len([]byte(text)) > messageReportLimitBytes {
		return MessageReply{}, messagingError("invalid_request", "report text exceeds 16 KiB", nil)
	}
	if kind != "completed" && kind != "question" && kind != "blocked" && kind != "progress" {
		return MessageReply{}, messagingError("invalid_request", "kind must be completed, question, blocked, or progress", nil)
	}
	fingerprint := SendFingerprint(messageID, kind, text)
	s.mu.Lock()
	defer s.mu.Unlock()
	messageIndex := -1
	for i := range s.data.Messages {
		if s.data.Messages[i].ID == messageID {
			messageIndex = i
			break
		}
	}
	for _, receipt := range s.data.Reports {
		if receipt.RecipientSessionID == recipientID && receipt.MessageID == messageID && receipt.RequestID == requestID {
			if messageIndex >= 0 {
				message := s.data.Messages[messageIndex]
				if message.RecipientSessionID != recipientID || message.RecipientActivationID != activationID {
					return MessageReply{}, messagingError("stale_activation", "message is not assigned to this activation", nil)
				}
			}
			if receipt.RecipientActivationID != activationID {
				return MessageReply{}, messagingError("stale_activation", "report request belongs to a different recipient activation", nil)
			}
			if receipt.Fingerprint != fingerprint {
				return MessageReply{}, messagingError(
					"request_id_conflict",
					"request_id was already used with different report content",
					nil,
				)
			}
			if messageIndex < 0 {
				return MessageReply{}, messagingError(
					"history_unavailable",
					"message history is unavailable; report was previously accepted",
					nil,
				)
			}
			for _, reply := range s.data.Messages[messageIndex].Replies {
				if reply.ID == receipt.ReplyID {
					return cloneReply(reply), nil
				}
			}
			return MessageReply{}, messagingError(
				"history_unavailable",
				"message history is unavailable; report was previously accepted",
				nil,
			)
		}
	}
	if messageIndex < 0 {
		return MessageReply{}, messagingError("history_unavailable", "message history is unavailable", nil)
	}
	message := &s.data.Messages[messageIndex]
	if message.Kind != "" {
		return MessageReply{}, messagingError("invalid_request", "this message cannot receive reports", nil)
	}
	if message.RecipientSessionID != recipientID || message.RecipientActivationID != activationID {
		return MessageReply{}, messagingError("stale_activation", "message is not assigned to this activation", nil)
	}
	if len(message.Replies) >= messageReportsPerMessage {
		return MessageReply{}, messagingError("capacity_exhausted", "message already has 128 reports", nil)
	}
	old, err := cloneMessageData(s.data)
	if err != nil {
		return MessageReply{}, err
	}
	s.data.Sequence++
	reply := MessageReply{ID: uuid.NewString(), MessageID: messageID, SenderSessionID: recipientID,
		SenderActivationID: activationID, SenderCardID: author.CardID, SenderCardName: reportCardName(author.CardName),
		Kind: kind, Text: text, CreatedAt: time.Now().UTC(), Sequence: s.data.Sequence}
	state := NotificationPending
	if kind == "progress" {
		state = NotificationNotRequired
	}
	reply.Notification = &ReplyNotification{State: state}
	message.Replies = append(message.Replies, reply)
	s.data.Reports = append(s.data.Reports, reportReceipt{RecipientSessionID: recipientID, RecipientActivationID: activationID,
		MessageID: messageID, RequestID: requestID, Fingerprint: fingerprint, ReplyID: reply.ID})
	evicted, removedReports := s.evictLocked()
	if err = s.saveLocked(); err != nil {
		s.data = old
		return MessageReply{}, messagingError("storage_unavailable", "report could not be saved; retry with the same request_id", err)
	}
	s.pruneRuntimeDeliveryLocked()
	s.signalLocked()
	s.signalRecordedReportLocked(evicted, messageID, removedReports)
	return cloneReply(reply), nil
}

func reportCardName(name string) string {
	name = strings.ToValidUTF8(name, "\uFFFD")
	if len(name) <= reportCardNameLimit {
		return name
	}
	end := reportCardNameLimit
	for !utf8.RuneStart(name[end]) {
		end--
	}
	return name[:end]
}

func (s *MessageStore) signalRecordedReportLocked(evicted map[string]struct{}, messageID string, removedReports int) {
	// An immediately evicted new report leaves no visible change unless
	// eviction also removed a previously retained reply.
	if _, newReportEvicted := evicted[messageID]; !newReportEvicted || removedReports > 1 {
		s.signalReportsLocked()
	}
}

func cloneReply(reply MessageReply) MessageReply {
	if reply.Notification != nil {
		notification := *reply.Notification
		reply.Notification = &notification
	}
	return reply
}

// GetMessage returns a retained message or a clear unavailable error.
func (s *MessageStore) GetMessage(id string) (MessageRecord, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, message := range s.data.Messages {
		if message.ID == id {
			message.Replies = append([]MessageReply(nil), message.Replies...)
			for i := range message.Replies {
				message.Replies[i] = cloneReply(message.Replies[i])
			}
			if outcome, found := s.runtimeDelivery[id]; found {
				message.Delivery = outcome.state
				message.Warning = outcome.warning
			}
			return message, nil
		}
	}
	return MessageRecord{}, messagingError(
		"history_unavailable",
		"message content is unavailable because it was evicted or its recipient session was deleted",
		nil,
	)
}

func (s *MessageStore) MessageRecipient(messageID string) (string, string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, message := range s.data.Messages {
		if message.ID == messageID {
			return message.RecipientSessionID, message.RecipientActivationID, nil
		}
	}
	return "", "", messagingError("history_unavailable", "message history is unavailable", nil)
}

// MessageCursor is an opaque continuation bound to a dashboard and message filter.
type MessageCursor struct {
	DashboardID string `json:"d"`
	MessageID   string `json:"m"`
	Sequence    uint64 `json:"s"`
	Generation  uint64 `json:"g"`
}
type ReplyPage struct {
	Items      []MessageReply `json:"items"`
	NextCursor string         `json:"next_cursor,omitempty"`
	HasMore    bool           `json:"has_more"`
	Gap        bool           `json:"gap"`
}

// GetReplies returns a bounded page and reports cursor gaps after retention changes.
//
//nolint:gocognit,funlen // Cursor validation and bounded paging use one consistent store snapshot.
func (s *MessageStore) GetReplies(dashboardID, messageID, cursor string, limit int) (ReplyPage, error) {
	if limit <= 0 {
		limit = 50
	}
	if limit > maxReplyPageSize {
		limit = maxReplyPageSize
	}
	start, generation := uint64(0), uint64(0)
	if cursor != "" {
		decoded, err := base64.RawURLEncoding.DecodeString(cursor)
		if err != nil {
			return ReplyPage{}, messagingError("invalid_cursor", "cursor is malformed", err)
		}
		var parsed MessageCursor
		if json.Unmarshal(decoded, &parsed) != nil {
			return ReplyPage{}, messagingError("invalid_cursor", "cursor is malformed", nil)
		}
		if parsed.DashboardID != dashboardID || parsed.MessageID != messageID {
			return ReplyPage{}, messagingError("invalid_cursor", "cursor does not match this dashboard or message filter", nil)
		}
		start, generation = parsed.Sequence, parsed.Generation
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	currentGeneration := s.data.DashboardGenerations[dashboardID]
	gap := cursor != "" && generation != currentGeneration
	items := make([]MessageReply, 0, limit)
	all := make([]MessageReply, 0)
	for _, message := range s.data.Messages {
		if message.DashboardID == dashboardID && (messageID == "" || message.ID == messageID) {
			for _, reply := range message.Replies {
				all = append(all, cloneReply(reply))
			}
		}
	}
	sort.Slice(all, func(i, j int) bool { return all[i].Sequence < all[j].Sequence })
	oldest := uint64(0)
	if len(all) > 0 {
		oldest = all[0].Sequence
	}
	if gap && oldest > 0 {
		start = oldest - 1
	}
	byteCount := 0
	for _, reply := range all {
		if reply.Sequence <= start {
			continue
		}
		if len(items) == limit {
			break
		}
		encoded, _ := json.Marshal(reply)
		if byteCount+len(encoded) > 256<<10 {
			break
		}
		items = append(items, reply)
		byteCount += len(encoded)
	}
	hasMore := false
	if len(items) > 0 {
		last := items[len(items)-1].Sequence
		for _, reply := range all {
			if reply.Sequence > last {
				hasMore = true
				break
			}
		}
	}
	page := ReplyPage{Items: items, HasMore: hasMore, Gap: gap}
	if len(items) > 0 {
		next, _ := json.Marshal(
			MessageCursor{
				DashboardID: dashboardID,
				MessageID:   messageID,
				Sequence:    items[len(items)-1].Sequence,
				Generation:  currentGeneration,
			},
		)
		page.NextCursor = base64.RawURLEncoding.EncodeToString(next)
	}
	return page, nil
}

// Changed returns the current notification channel for optional report waits.
func (s *MessageStore) Changed() <-chan struct{} { s.mu.Lock(); defer s.mu.Unlock(); return s.changed }

// Wake interrupts bounded waiters when lifecycle or authorization state changes.
func (s *MessageStore) Wake() {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.signalLocked()
	close(s.reportScopeChanged)
	s.reportScopeChanged = make(chan struct{})
}

// ReportsChanged returns the next notification for a retained report change.
func (s *MessageStore) ReportsChanged() <-chan struct{} {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.reportsChanged
}

// ReportScopeChanged returns lifecycle wakeups for scope revalidation only.
func (s *MessageStore) ReportScopeChanged() <-chan struct{} {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.reportScopeChanged
}

func (s *MessageStore) signalReportsLocked() {
	close(s.reportsChanged)
	s.reportsChanged = make(chan struct{})
}

// AcquireWait bounds report waiters across every frontend sharing this manager.
func (s *MessageStore) AcquireWait() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.waiters >= maxReplyWaiters {
		return false
	}
	s.waiters++
	return true
}

// ReleaseWait releases one bounded report waiter slot.
func (s *MessageStore) ReleaseWait() {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.waiters > 0 {
		s.waiters--
	}
}

// DeleteRecipient removes incoming history after successful session deletion.
func (s *MessageStore) DeleteRecipient(sessionID string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	old, err := cloneMessageData(s.data)
	if err != nil {
		return err
	}
	kept := s.data.Messages[:0]
	removed := false
	removedReports := 0
	for _, message := range s.data.Messages {
		if message.RecipientSessionID == sessionID {
			removed = true
			removedReports += len(message.Replies)
			s.data.DashboardGenerations[message.DashboardID]++
			continue
		}
		kept = append(kept, message)
	}
	s.data.Messages = kept
	keptSchedules := s.data.Schedules[:0]
	for _, schedule := range s.data.Schedules {
		if schedule.SessionID == sessionID {
			removed = true
		} else {
			keptSchedules = append(keptSchedules, schedule)
		}
	}
	s.data.Schedules = keptSchedules
	if !removed {
		if s.onRecipientDeleted != nil {
			s.onRecipientDeleted(sessionID)
		}
		return nil
	}
	s.pruneReportsLocked()
	s.pruneRecurringSendsLocked()
	if saveErr := s.saveLocked(); saveErr != nil {
		s.data = old
		return saveErr
	}
	s.pruneRuntimeDeliveryLocked()
	s.signalLocked()
	if removedReports > 0 {
		s.signalReportsLocked()
	}
	if s.onRecipientDeleted != nil {
		s.onRecipientDeleted(sessionID)
	}
	return nil
}

// DeleteDashboard removes retained messages in one scope while preserving send
// receipts, so an evicted request can never be submitted again.
func (s *MessageStore) DeleteDashboard(dashboardID string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	old, err := cloneMessageData(s.data)
	if err != nil {
		return err
	}
	kept := s.data.Messages[:0]
	removed := false
	removedReports := 0
	for _, message := range s.data.Messages {
		if message.DashboardID == dashboardID {
			removed = true
			removedReports += len(message.Replies)
			continue
		}
		kept = append(kept, message)
	}
	s.data.Messages = kept
	keptSchedules := s.data.Schedules[:0]
	for _, schedule := range s.data.Schedules {
		if schedule.DashboardID == dashboardID {
			removed = true
		} else {
			keptSchedules = append(keptSchedules, schedule)
		}
	}
	s.data.Schedules = keptSchedules
	if !removed {
		if s.onDashboardDeleted != nil {
			s.onDashboardDeleted(dashboardID)
		}
		return nil
	}
	s.data.DashboardGenerations[dashboardID]++
	s.pruneReportsLocked()
	s.pruneRecurringSendsLocked()
	if saveErr := s.saveLocked(); saveErr != nil {
		s.data = old
		return saveErr
	}
	s.pruneRuntimeDeliveryLocked()
	s.signalLocked()
	if removedReports > 0 {
		s.signalReportsLocked()
	}
	if s.onDashboardDeleted != nil {
		s.onDashboardDeleted(dashboardID)
	}
	return nil
}

// Recover marks unfinished submissions uncertain and drops records for deleted recipients.
func (s *MessageStore) Recover(sessions map[string]*Session) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	old, cloneErr := cloneMessageData(s.data)
	if cloneErr != nil {
		return cloneErr
	}
	kept := s.data.Messages[:0]
	changed := false
	removedReports := 0
	retained := make(map[string]struct{}, len(s.data.Messages))
	for _, message := range s.data.Messages {
		if sessions[message.RecipientSessionID] == nil {
			changed = true
			removedReports += len(message.Replies)
			s.data.DashboardGenerations[message.DashboardID]++
			continue
		}
		if message.Delivery == MessageAccepted || message.Delivery == MessageSubmitting {
			message.Delivery = MessageUncertain
			message.Warning = "Kankuro restarted while submission was in progress; input may have been delivered"
			message.UpdatedAt = time.Now().UTC()
			changed = true
		}
		kept = append(kept, message)
		retained[message.ID] = struct{}{}
	}
	s.data.Messages = kept
	keptSchedules := s.data.Schedules[:0]
	for _, schedule := range s.data.Schedules {
		item := sessions[schedule.SessionID]
		if item == nil || item.DashboardID != schedule.DashboardID {
			changed = true
		} else {
			keptSchedules = append(keptSchedules, schedule)
		}
	}
	s.data.Schedules = keptSchedules
	if !changed {
		return nil
	}
	s.pruneReportsToMessagesLocked(retained)
	s.pruneRecurringSendsLocked()
	_, evictedReports := s.evictLocked()
	removedReports += evictedReports
	if err := s.saveLocked(); err != nil {
		s.data = old
		return err
	}
	s.signalLocked()
	if removedReports > 0 {
		s.signalReportsLocked()
	}
	return nil
}

func cloneMessageData(data messageStoreData) (messageStoreData, error) {
	encoded, err := json.Marshal(data)
	if err != nil {
		return messageStoreData{}, err
	}
	var clone messageStoreData
	if err = json.Unmarshal(encoded, &clone); err != nil {
		return messageStoreData{}, err
	}
	if clone.DashboardGenerations == nil {
		clone.DashboardGenerations = make(map[string]uint64)
	}
	return clone, nil
}

//nolint:gocognit // Retention limits, oldest-message selection, generations, and receipt pruning are one locked mutation.
func (s *MessageStore) evictLocked() (map[string]struct{}, int) {
	removed := make(map[string]struct{})
	removedReports := 0
	for {
		counts, sizes := make(map[string]int), make(map[string]int)
		overLimit := ""
		for _, message := range s.data.Messages {
			counts[message.DashboardID]++
			encoded, _ := json.Marshal(message)
			sizes[message.DashboardID] += len(encoded)
			if counts[message.DashboardID] > messageHistoryLimitCount || sizes[message.DashboardID] > messageHistoryLimitBytes {
				overLimit = message.DashboardID
			}
		}
		if overLimit == "" {
			break
		}
		oldest := -1
		for i, message := range s.data.Messages {
			if message.DashboardID == overLimit && (oldest < 0 || message.Sequence < s.data.Messages[oldest].Sequence) {
				oldest = i
			}
		}
		if oldest < 0 {
			break
		}
		s.data.DashboardGenerations[overLimit]++
		removed[s.data.Messages[oldest].ID] = struct{}{}
		removedReports += len(s.data.Messages[oldest].Replies)
		s.data.Messages = append(s.data.Messages[:oldest], s.data.Messages[oldest+1:]...)
	}
	if len(removed) > 0 {
		kept := s.data.Reports[:0]
		for _, receipt := range s.data.Reports {
			if _, found := removed[receipt.MessageID]; !found {
				kept = append(kept, receipt)
			}
		}
		s.data.Reports = kept
		s.pruneRecurringSendsLocked()
	}
	return removed, removedReports
}

// Recurring occurrence replay is bounded by the durably claimed schedule
// deadline. Retain its receipt while the message is retained, but do not let
// evicted recurring history create an unbounded receipt journal.
func (s *MessageStore) pruneRecurringSendsLocked() {
	retained := make(map[string]bool, len(s.data.Messages))
	for _, message := range s.data.Messages {
		retained[message.ID] = true
	}
	kept := s.data.Sends[:0]
	for _, receipt := range s.data.Sends {
		if !receipt.Recurring || retained[receipt.MessageID] {
			kept = append(kept, receipt)
		}
	}
	s.data.Sends = kept
}

func (s *MessageStore) pruneRuntimeDeliveryLocked() {
	retained := make(map[string]struct{}, len(s.data.Messages))
	for _, message := range s.data.Messages {
		retained[message.ID] = struct{}{}
	}
	for messageID := range s.runtimeDelivery {
		if _, found := retained[messageID]; !found {
			delete(s.runtimeDelivery, messageID)
		}
	}
}

func (s *MessageStore) pruneReportsLocked() {
	retained := make(map[string]struct{}, len(s.data.Messages))
	for _, message := range s.data.Messages {
		retained[message.ID] = struct{}{}
	}
	s.pruneReportsToMessagesLocked(retained)
}

func (s *MessageStore) pruneReportsToMessagesLocked(retained map[string]struct{}) {
	kept := s.data.Reports[:0]
	for _, receipt := range s.data.Reports {
		if _, found := retained[receipt.MessageID]; found {
			kept = append(kept, receipt)
		}
	}
	s.data.Reports = kept
}
func (s *MessageStore) saveLocked() error {
	encoded, err := json.Marshal(s.data)
	if err != nil {
		return err
	}
	return fsutil.WriteFileAtomic(s.path, encoded, messageFileMode)
}
func (s *MessageStore) signalLocked() { close(s.changed); s.changed = make(chan struct{}) }

// ReserveMessageAdmission validates and pins both activations before history
// admission, so deletion and replacement cannot race the durable intent.
func (m *Manager) ReserveMessageAdmission(token, recipientID, recipientActivationID string) (*MessageAdmission, error) {
	caller, err := m.ResolveDashboardCaller(token)
	if err != nil {
		return nil, messagingError("forbidden", "caller activation is no longer authorized", err)
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	authority := m.authorities[token]
	sender := m.sessions[caller.SessionID]
	recipient := m.sessions[recipientID]
	if m.closed || authority == nil || authority.revoked || !authority.published || sender == nil ||
		authority.sessionID != caller.SessionID || authority.activationID != caller.ActivationID ||
		sender.ActivationID != caller.ActivationID || !sender.DashboardControl || sender.Status == StatusTerminated ||
		sender.stopping || sender.activating || sender.deleting {
		return nil, messagingError("forbidden", "caller activation is no longer authorized", nil)
	}
	if recipient == nil || recipientID == caller.SessionID || recipient.Status == StatusTerminated || recipient.stopping ||
		recipient.activating || recipient.deleting {
		return nil, messagingError("lifecycle_conflict", "recipient session is not available for messages", nil)
	}
	if recipient.ActivationID != recipientActivationID || !recipient.KankuroMCPEnabled {
		return nil, messagingError("stale_activation", "recipient activation is stale or does not have Kankuro MCP selected", nil)
	}
	if recipient.starting {
		return nil, messagingError("starting", "recipient is starting; inspect the activation and retry with the same request ID", nil)
	}
	if !m.deliveryAvailableLocked(recipient) {
		return nil, messagingError("lifecycle_conflict", "recipient session is not available for messages", nil)
	}
	if recipient.Driver == nil {
		return nil, messagingError("lifecycle_conflict", "recipient driver is unavailable", nil)
	}
	admissionCtx, cancel := context.WithCancel(context.Background())
	for _, current := range []*Session{sender, recipient} {
		if current.activeSubmissions == 0 {
			current.submissionsDone = make(chan struct{})
		}
		current.activeSubmissions++
	}
	admission := &MessageAdmission{
		manager: m, sender: sender, recipient: recipient, authority: authority,
		senderID: caller.SessionID, senderActivationID: caller.ActivationID,
		recipientID: recipientID, recipientActivationID: recipientActivationID, token: token,
		recipientProcessID: recipient.ProcessActivationID,
		ctx:                admissionCtx, cancel: cancel,
	}
	if m.messageAdmissions == nil {
		m.messageAdmissions = make(map[*MessageAdmission]struct{})
	}
	m.messageAdmissions[admission] = struct{}{}
	return admission, nil
}

// ReserveHumanMessage pins the target process without requiring MCP on its card.
// scope checks the persisted dashboard membership outside the manager lock.
func (m *Manager) ReserveHumanMessage(dashboardID, recipientID, activationID string, scope func() error) (*MessageAdmission, error) {
	if dashboardID == "" || scope == nil {
		return nil, messagingError("forbidden", "dashboard scope is unavailable", nil)
	}
	if err := scope(); err != nil {
		return nil, err
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	recipient := m.sessions[recipientID]
	if !m.humanDeliveryAvailableLocked(recipient) || recipient.DashboardID != dashboardID {
		return nil, messagingError("lifecycle_conflict", "recipient session is not available for messages", nil)
	}
	if recipient.ProcessActivationID != activationID {
		return nil, messagingError("stale_activation", "recipient activation has changed", nil)
	}
	ctx, cancel := context.WithCancel(context.Background())
	if recipient.activeSubmissions == 0 {
		recipient.submissionsDone = make(chan struct{})
	}
	recipient.activeSubmissions++
	a := &MessageAdmission{
		manager:               m,
		recipient:             recipient,
		recipientID:           recipientID,
		recipientActivationID: activationID,
		recipientProcessID:    recipient.ProcessActivationID,
		humanDashboardID:      dashboardID,
		humanScope:            scope,
		ctx:                   ctx,
		cancel:                cancel,
	}
	if m.messageAdmissions == nil {
		m.messageAdmissions = make(map[*MessageAdmission]struct{})
	}
	m.messageAdmissions[a] = struct{}{}
	return a, nil
}

func (m *Manager) humanAdmissionValidLocked(a *MessageAdmission) bool {
	return a.recipient != nil && m.sessions[a.recipientID] == a.recipient &&
		a.recipient.DashboardID == a.humanDashboardID && a.recipient.ProcessActivationID == a.recipientActivationID &&
		m.humanDeliveryAvailableLocked(a.recipient)
}

func (m *Manager) releaseMessageAdmissionLocked(admission *MessageAdmission) {
	if admission.released {
		return
	}
	admission.released = true
	delete(m.messageAdmissions, admission)
	if admission.cancel != nil {
		admission.cancel()
	}
	for _, current := range []*Session{admission.sender, admission.recipient} {
		if current == nil || current.activeSubmissions == 0 {
			continue
		}
		current.activeSubmissions--
		if current.activeSubmissions == 0 {
			close(current.submissionsDone)
			current.submissionsDone = nil
		}
	}
}

// cancelPendingMessageAdmissionsLocked invalidates reservations that have not
// reached PTY submission, so lifecycle workers never wait for queued work.
func (m *Manager) cancelPendingMessageAdmissionsLocked(session *Session) {
	for admission := range m.messageAdmissions {
		if admission.started || admission.publishing || (admission.sender != session && admission.recipient != session) {
			continue
		}
		admission.invalidated = true
		m.releaseMessageAdmissionLocked(admission)
	}
}

// PublishMessageAdmission coordinates durable intent publication with lifecycle
// invalidation. A publisher already in progress holds its reservation until the
// publication transaction finishes; a lifecycle operation can invalidate it
// before publication starts.
func (m *Manager) PublishMessageAdmission(admission *MessageAdmission, publish func() error) error {
	if admission == nil || admission.manager != m || publish == nil {
		return messagingError("lifecycle_conflict", "message admission is no longer available", nil)
	}
	if admission.humanScope != nil {
		if err := admission.humanScope(); err != nil {
			return err
		}
	}
	m.mu.Lock()
	if !m.canPublishMessageAdmissionLocked(admission) {
		m.mu.Unlock()
		return messagingError("lifecycle_conflict", "message admission was canceled before intent publication", nil)
	}
	admission.publishing = true
	m.mu.Unlock()

	err := publish()

	m.mu.Lock()
	admission.publishing = false
	if err == nil {
		admission.published = true
	}
	senderUnavailable := admission.sender != nil &&
		(admission.sender.stopping || admission.sender.deleting || admission.sender.Status == StatusTerminated)
	if m.closed || senderUnavailable ||
		admission.recipient.stopping ||
		admission.recipient.deleting ||
		admission.recipient.Status == StatusTerminated {
		admission.invalidated = true
		m.releaseMessageAdmissionLocked(admission)
	}
	m.mu.Unlock()
	return err
}

func (m *Manager) canPublishMessageAdmissionLocked(admission *MessageAdmission) bool {
	invalidSender := admission.humanDashboardID == "" && admission.reportReplyID == "" &&
		(m.sessions[admission.senderID] != admission.sender ||
			admission.sender.stopping || admission.sender.deleting || admission.sender.Status == StatusTerminated ||
			admission.sender.ActivationID != admission.senderActivationID)
	if admission.reportReplyID != "" {
		invalidSender = !m.reportAdmissionValidLocked(admission)
	}
	recipientAvailable := m.deliveryAvailableLocked(admission.recipient)
	if admission.humanDashboardID != "" {
		recipientAvailable = m.humanAdmissionValidLocked(admission)
	}
	activationMatches := admission.recipient != nil && admission.recipient.ActivationID == admission.recipientActivationID
	if admission.humanDashboardID != "" {
		activationMatches = admission.recipient != nil && admission.recipient.ProcessActivationID == admission.recipientActivationID
	}
	if admission.invalidated || admission.released || admission.published || admission.publishing || m.closed || invalidSender ||
		m.sessions[admission.recipientID] != admission.recipient || !recipientAvailable ||
		!activationMatches {
		return false
	}
	return true
}

//nolint:gocyclo,cyclop // Both authorization paths revalidate their lifecycle reservations at the write boundary.
func (m *Manager) beginMessageSubmission(admission *MessageAdmission, token, recipientID, activationID string) (driver.AgentDriver, bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if admission == nil || admission.manager != m || admission.invalidated || admission.released ||
		!admission.published || admission.started ||
		admission.token != token || admission.recipientID != recipientID || admission.recipientActivationID != activationID {
		return nil, false
	}
	sender, recipient := admission.sender, admission.recipient
	if admission.humanDashboardID != "" {
		if !m.humanAdmissionValidLocked(admission) {
			return nil, false
		}
		admission.started = true
		return recipient.Driver, true
	}
	if admission.reportReplyID != "" {
		if !m.reportAdmissionValidLocked(admission) || recipient == nil ||
			m.closed || m.sessions[recipientID] != recipient || !m.deliveryAvailableLocked(recipient) || recipient.ActivationID != activationID {
			return nil, false
		}
		admission.started = true
		return recipient.Driver, recipient.Driver != nil
	}
	if m.closed || sender == nil || recipient == nil || sender.stopping || sender.deleting || recipient.stopping ||
		recipient.deleting || sender.Status == StatusTerminated || recipient.Status == StatusTerminated ||
		m.sessions[sender.ID] != sender || m.sessions[recipientID] != recipient || !m.deliveryAvailableLocked(recipient) ||
		sender.ActivationID != admission.senderActivationID || recipient.ActivationID != activationID || !sender.DashboardControl {
		return nil, false
	}
	authority := m.authorities[token]
	if authority != admission.authority || authority == nil || authority.revoked || !authority.published {
		return nil, false
	}
	admission.started = true
	return recipient.Driver, recipient.Driver != nil
}

// SubmitMessage admits a prompt against a pinned live recipient activation.
func (m *Manager) SubmitMessage(
	ctx context.Context,
	admission *MessageAdmission,
	token, messageID, recipientID, recipientActivationID, text string,
) (MessageRecord, error) {
	if m.messages == nil {
		return MessageRecord{}, errors.New("messaging history is unavailable")
	}
	failBeforeWrite := func(message string, cause error) (MessageRecord, error) {
		persistErr := m.messages.UpdateDelivery(messageID, MessageNotSubmitted, message)
		record, getErr := m.messages.GetMessage(messageID)
		if record.ID == "" {
			record = MessageRecord{ID: messageID, Delivery: MessageNotSubmitted, Warning: message}
		}
		return record, errors.Join(cause, persistErr, getErr)
	}
	if admission == nil || admission.manager != m || admission.token != token || admission.recipientID != recipientID ||
		admission.recipientActivationID != recipientActivationID {
		return failBeforeWrite("message admission reservation was unavailable", errors.New("message admission was not reserved"))
	}
	defer admission.Release()
	submissionCtx, cancelSubmission := context.WithCancel(ctx)
	stopAdmissionCancel := context.AfterFunc(admission.ctx, cancelSubmission)
	defer func() {
		stopAdmissionCancel()
		cancelSubmission()
	}()
	caller := CallerIdentity{SessionID: admission.senderID}

	record, err := m.messages.GetMessage(messageID)
	if err != nil {
		return failBeforeWrite("message intent was unavailable before prompt submission", err)
	}
	if record.Delivery != MessageAccepted {
		return record, nil
	}
	if err = m.messages.WaitTurn(submissionCtx, messageID); err != nil {
		_ = m.messages.UpdateDelivery(messageID, MessageNotSubmitted, "submission was canceled before writing prompt bytes")
		updated, getErr := m.messages.GetMessage(messageID)
		return updated, errors.Join(err, getErr)
	}
	if err = m.messages.UpdateDelivery(messageID, MessageSubmitting, ""); err != nil {
		_ = m.messages.UpdateDelivery(messageID, MessageNotSubmitted, "submission state could not be saved before writing prompt bytes")
		record.Delivery = MessageNotSubmitted
		return record, err
	}

	d, valid := m.beginMessageSubmission(admission, token, recipientID, recipientActivationID)
	if !valid {
		persistErr := m.messages.UpdateDelivery(
			messageID,
			MessageNotSubmitted,
			"session lifecycle canceled the queued prompt before submission",
		)
		updated, getErr := m.messages.GetMessage(messageID)
		return updated, errors.Join(context.Canceled, persistErr, getErr)
	}
	envelope := m.messageEnvelope(record, admission, caller.SessionID, messageID, text)
	evidence, submitErr := d.SubmitPrompt(submissionCtx, envelope)
	state := MessageDelivery(evidence.State)
	warning := ""
	if state == MessageUncertain {
		warning = "delivery is uncertain; partial input may remain in the CLI input buffer"
	}
	if submitErr != nil && evidence.BytesWritten > 0 && state == MessageNotSubmitted {
		state = MessageUncertain
		warning = "delivery is uncertain; partial input may remain in the CLI input buffer"
	}
	if persistErr := m.messages.UpdateDelivery(messageID, state, warning); persistErr != nil {
		record.Delivery = MessageUncertain
		record.Warning = "prompt bytes were written but the delivery outcome could not be saved"
		return record, errors.Join(submitErr, fmt.Errorf("persist delivery outcome: %w", persistErr))
	}
	updated, getErr := m.messages.GetMessage(messageID)
	return updated, errors.Join(submitErr, getErr)
}

func (m *Manager) messageEnvelope(
	record MessageRecord,
	admission *MessageAdmission,
	senderID, messageID, text string,
) driver.PromptEnvelope {
	envelope := driver.PromptEnvelope{MessageID: messageID, SenderSessionID: senderID, Text: text}
	if record.Kind == driver.PromptHuman {
		envelope.Kind = driver.PromptHuman
		envelope.BeforeWrite = func() error {
			if scopeErr := admission.humanScope(); scopeErr != nil {
				return scopeErr
			}
			m.mu.RLock()
			defer m.mu.RUnlock()
			if !m.humanAdmissionValidLocked(admission) || admission.invalidated || admission.released {
				return errors.New("human message is no longer authorized")
			}
			return nil
		}
	}
	if record.Kind == driver.PromptReportNotification {
		envelope.Kind = record.Kind
		envelope.MessageID = record.OriginalMessageID
		envelope.ReplyID = record.ReplyID
		envelope.ReportKind = record.ReportKind
		envelope.BeforeWrite = func() error {
			m.mu.RLock()
			defer m.mu.RUnlock()
			if !m.reportAdmissionValidLocked(admission) || !m.deliveryAvailableLocked(admission.recipient) {
				return errors.New("report notification is no longer authorized")
			}
			return nil
		}
	}
	return envelope
}

// ReportMessage accepts a report only from its authenticated recipient activation.
func (m *Manager) ReportMessage(token, requestID, messageID, kind, text string) (MessageReply, error) {
	if m.messages == nil {
		return MessageReply{}, messagingError("history_unavailable", "messaging history is unavailable", nil)
	}
	m.mu.RLock()
	if m.closed {
		m.mu.RUnlock()
		return MessageReply{}, ErrManagerClosed
	}
	authority := m.authorities[token]
	if authority == nil || authority.revoked || !authority.published {
		m.mu.RUnlock()
		return MessageReply{}, messagingError("forbidden", "activation credential is stale or unpublished", nil)
	}
	current := m.sessions[authority.sessionID]
	if current == nil || current.ActivationID != authority.activationID || current.Status == StatusTerminated {
		m.mu.RUnlock()
		return MessageReply{}, messagingError("forbidden", "activation is no longer live", nil)
	}
	author := ReportAuthor{
		SessionID: authority.sessionID, ActivationID: authority.activationID,
		CardID: authority.cardID, CardName: authority.cardName,
	}
	m.mu.RUnlock()
	return m.messages.RecordReplyWithAuthor(author, requestID, messageID, kind, text)
}

// MessageRecipientLive reports whether a retained message still targets the
// same live recipient activation.
func (m *Manager) MessageRecipientLive(messageID string) (bool, error) {
	if m.messages == nil {
		return false, messagingError("history_unavailable", "messaging history is unavailable", nil)
	}
	recipientID, activationID, err := m.messages.MessageRecipient(messageID)
	if err != nil {
		return false, err
	}
	m.mu.RLock()
	defer m.mu.RUnlock()
	recipient := m.sessions[recipientID]
	if recipient == nil {
		return false, messagingError("history_unavailable", "message recipient session was deleted", nil)
	}
	return !m.closed && recipient.ActivationID == activationID &&
		recipient.Status != StatusTerminated && !recipient.stopping && !recipient.deleting && !recipient.activating, nil
}
