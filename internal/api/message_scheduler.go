package api

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/BlackGiack/kankuro/internal/api/contracts"
	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
	"github.com/google/uuid"
)

type MessageMode = contracts.MessageMode

const (
	MessageNow   = contracts.MessageNow
	MessageDelay = contracts.MessageDelay
	MessageEvery = contracts.MessageEvery
	MessageAt    = contracts.MessageAt
)

type MessageRequest = contracts.MessageRequest
type MessageScheduleResult = contracts.MessageScheduleResult
type MessageEvent = contracts.MessageEvent
type scheduledMessage struct {
	id      string
	request MessageRequest
	due     time.Time
}
type scheduledOccurrence struct {
	id        string
	due       time.Time
	recurring *session.RecurringSchedule
	one       *scheduledMessage
}

// nextOccurrence compares each deadline against one clock sample. A deadline
// with monotonic data and one with wall time cannot be ordered by timestamps
// alone after a clock adjustment.
func nextOccurrence(
	items []scheduledOccurrence,
	now time.Time,
	remaining func(time.Time, time.Time) time.Duration,
) (scheduledOccurrence, time.Duration, bool) {
	var selected scheduledOccurrence
	var wait time.Duration
	for i, item := range items {
		current := remaining(item.due, now)
		if i == 0 || current < wait || (current == wait && item.id < selected.id) {
			selected, wait = item, current
		}
	}
	return selected, wait, len(items) != 0
}

// MessageScheduler owns transient one-shots and durable recurring schedules.
type MessageScheduler struct {
	service     *Service
	admissionMu sync.Mutex
	closed      bool
	mu          sync.Mutex
	pending     []scheduledMessage
	wake        chan struct{}
	stop        chan struct{}
	done        chan struct{}
	events      chan MessageEvent
	now         func() time.Time
}

func NewMessageScheduler(service *Service) *MessageScheduler {
	return newMessageScheduler(service, time.Now)
}
func newMessageScheduler(service *Service, now func() time.Time) *MessageScheduler {
	s := &MessageScheduler{
		service: service,
		wake:    make(chan struct{}, 1),
		stop:    make(chan struct{}),
		done:    make(chan struct{}),
		events:  service.humanEvents,
		now:     now,
	}
	var startup []session.RecurringSchedule
	if store := service.sessions.Messages(); store != nil {
		store.SetDeletionHooks(s.removeRecipient, s.removeDashboard)
		startup = store.RecurringSchedules()
	}
	go s.run(startup)
	return s
}
func (s *MessageScheduler) Close() {
	s.admissionMu.Lock()
	if !s.closed {
		s.closed = true
		close(s.stop)
	}
	s.admissionMu.Unlock()
	<-s.done
}
func (s *MessageScheduler) Events() <-chan MessageEvent { return s.events }
func (s *MessageScheduler) signal() {
	select {
	case s.wake <- struct{}{}:
	default:
	}
}
func (s *MessageScheduler) emit(event MessageEvent) {
	s.service.emitHumanEvent(event)
}

func (s *MessageScheduler) removeRecipient(id string) {
	s.removePending(func(item scheduledMessage) bool { return item.request.SessionID == id })
}
func (s *MessageScheduler) removeDashboard(id string) {
	s.removePending(func(item scheduledMessage) bool { return item.request.DashboardID == id })
}
func (s *MessageScheduler) removePending(match func(scheduledMessage) bool) {
	s.mu.Lock()
	kept := s.pending[:0]
	for _, item := range s.pending {
		if !match(item) {
			kept = append(kept, item)
		}
	}
	clear(s.pending[len(kept):])
	s.pending = kept
	s.mu.Unlock()
	s.signal()
}

func positiveMinutes(value string) (time.Duration, error) {
	n, err := strconv.ParseInt(value, 10, 64)
	if err != nil || n <= 0 || n > (1<<63-1)/int64(time.Minute) {
		return 0, errors.New("minutes must be a positive whole number in range")
	}
	return time.Duration(n) * time.Minute, nil
}

func nextClockTime(now time.Time, value string) (time.Time, error) {
	parts := strings.Split(value, ":")
	if len(parts) != 3 || len(parts[0]) != 2 || len(parts[1]) != 2 || len(parts[2]) != 2 {
		return time.Time{}, errors.New("time must be HH:MM:SS")
	}
	for _, part := range parts {
		for i := range len(part) {
			if part[i] < '0' || part[i] > '9' {
				return time.Time{}, errors.New("time must be HH:MM:SS")
			}
		}
	}
	h, e1 := strconv.Atoi(parts[0])
	m, e2 := strconv.Atoi(parts[1])
	sec, e3 := strconv.Atoi(parts[2])
	if e1 != nil || e2 != nil || e3 != nil || h < 0 || h > 23 || m < 0 || m > 59 || sec < 0 || sec > 59 {
		return time.Time{}, errors.New("time must be HH:MM:SS")
	}
	// Walking instants instead of constructing a wall time preserves both occurrences of a repeated hour.
	candidate := now.Truncate(time.Minute).Add(time.Duration(sec) * time.Second)
	if !candidate.After(now) {
		candidate = candidate.Add(time.Minute)
	}
	for range 4 * 24 * 60 {
		local := candidate.In(now.Location())
		if local.Hour() == h && local.Minute() == m && local.Second() == sec {
			return candidate, nil
		}
		candidate = candidate.Add(time.Minute)
	}
	return time.Time{}, errors.New("no matching local time found")
}

func (s *MessageScheduler) Schedule(request MessageRequest) (MessageScheduleResult, error) {
	s.admissionMu.Lock()
	defer s.admissionMu.Unlock()
	if s.closed {
		return MessageScheduleResult{}, errors.New("message scheduler is shutting down")
	}
	if err := driver.ValidatePrompt(request.Text); err != nil {
		return MessageScheduleResult{}, err
	}
	if err := s.service.CheckSessionInDashboard(request.DashboardID, request.SessionID); err != nil {
		return MessageScheduleResult{}, err
	}
	target, ok := s.service.sessions.GetSession(request.SessionID)
	if !ok || target.ProcessActivationID != request.ActivationID {
		return MessageScheduleResult{}, errors.New("recipient activation has changed")
	}
	if (target.Status != session.StatusRunning && target.Status != session.StatusWaiting) || target.LifecycleActivity != "idle" ||
		target.Phase == "starting" {
		return MessageScheduleResult{}, errors.New("recipient session is unavailable")
	}
	now := s.now()
	if request.Mode == MessageNow {
		_, err := s.service.EnqueueHumanMessage(
			request.DashboardID,
			request.SessionID,
			request.ActivationID,
			uuid.NewString(),
			request.Text,
		)
		return MessageScheduleResult{}, err
	}
	due, interval, err := scheduledDeadline(request, now)
	if err != nil {
		return MessageScheduleResult{}, err
	}
	if err = s.checkScheduledAdmission(request.Mode); err != nil {
		return MessageScheduleResult{}, err
	}
	scope := func() error { return s.service.CheckSessionInDashboard(request.DashboardID, request.SessionID) }
	admission, err := s.service.sessions.ReserveHumanMessage(request.DashboardID, request.SessionID, request.ActivationID, scope)
	if err != nil {
		return MessageScheduleResult{}, err
	}
	defer admission.Release()
	id := uuid.NewString()
	err = s.service.sessions.PublishMessageAdmission(admission, func() error {
		if request.Mode == MessageEvery {
			store := s.service.sessions.Messages()
			if store == nil {
				return errors.New("message storage is unavailable")
			}
			return store.AddRecurringSchedule(
				session.RecurringSchedule{
					ID:          id,
					DashboardID: request.DashboardID,
					SessionID:   request.SessionID,
					Text:        request.Text,
					Interval:    interval,
					NextDue:     due.UTC(),
				},
			)
		}
		s.mu.Lock()
		defer s.mu.Unlock()
		s.pending = append(s.pending, scheduledMessage{id: id, request: request, due: due})
		return nil
	})
	if err != nil {
		return MessageScheduleResult{}, err
	}
	s.signal()
	return MessageScheduleResult{Due: due}, nil
}

func (s *MessageScheduler) checkScheduledAdmission(mode MessageMode) error {
	if mode != MessageEvery {
		if s.service.operations == nil {
			return errors.New("operation runner unavailable")
		}
		if admissionErr := s.service.operations.messageAdmissionAvailable(); admissionErr != nil {
			return admissionErr
		}
	}
	return nil
}

func scheduledDeadline(request MessageRequest, now time.Time) (time.Time, time.Duration, error) {
	var due time.Time
	var interval time.Duration
	var err error
	switch request.Mode {
	case MessageDelay, MessageEvery:
		interval, err = positiveMinutes(request.Value)
		if err == nil {
			due = now.Add(interval)
			if !due.After(now) {
				err = errors.New("deadline out of range")
			}
		}
	case MessageAt:
		due, err = nextClockTime(now, request.Value)
	case MessageNow:
		err = errors.New("immediate delivery already handled")
	default:
		err = errors.New("invalid delivery option")
	}
	return due, interval, err
}

func advanceDeadline(due, now time.Time, interval time.Duration) time.Time {
	if due.After(now) {
		return due
	}
	// Divide before multiplying and advance in two parts to avoid duration overflow.
	elapsed := now.Sub(due)
	steps := int64(elapsed / interval)
	next := due.Add(time.Duration(steps * int64(interval))).Add(interval)
	return next
}
func (s *MessageScheduler) run(startup []session.RecurringSchedule) {
	defer close(s.done)
	store := s.service.sessions.Messages()
	if store == nil {
		return
	}
	if !s.restoreSchedules(store, startup) {
		return
	}
	for {
		select {
		case <-s.stop:
			return
		default:
		}
		now := s.now()
		var all []scheduledOccurrence
		s.mu.Lock()
		for i := range s.pending {
			item := s.pending[i]
			all = append(all, scheduledOccurrence{id: item.id, due: item.due, one: &item})
		}
		s.mu.Unlock()
		for _, item := range store.RecurringSchedules() {
			all = append(all, scheduledOccurrence{id: item.ID, due: item.NextDue, recurring: &item})
		}
		item, remaining, found := nextOccurrence(all, now, time.Time.Sub)
		delay := time.Second
		if found {
			delay = max(min(delay, remaining), 0)
		}
		if found && delay == 0 {
			delay = s.dispatchOccurrence(store, item, now)
			if delay == 0 {
				continue
			}
		}
		timer := time.NewTimer(delay)
		select {
		case <-s.stop:
			timer.Stop()
			return
		case <-s.wake:
			timer.Stop()
		case <-store.Changed():
			timer.Stop()
		case <-timer.C:
		}
	}
}
func (s *MessageScheduler) dispatchOccurrence(store *session.MessageStore, item scheduledOccurrence, now time.Time) time.Duration {
	if item.recurring != nil {
		return s.dispatchRecurringOccurrence(store, item.recurring, now)
	}
	one := item.one
	removed := false
	s.mu.Lock()
	for i, v := range s.pending {
		if v.id == one.id {
			copy(s.pending[i:], s.pending[i+1:])
			s.pending[len(s.pending)-1] = scheduledMessage{}
			s.pending = s.pending[:len(s.pending)-1]
			removed = true
			break
		}
	}
	s.mu.Unlock()
	if removed {
		s.dispatch(one.request.DashboardID, one.request.SessionID, one.request.Text, one.id, false)
	}
	return 0
}

func (s *MessageScheduler) dispatchRecurringOccurrence(
	store *session.MessageStore,
	rec *session.RecurringSchedule,
	now time.Time,
) time.Duration {
	claimed, err := store.ClaimRecurringSchedule(rec.ID, rec.NextDue, advanceDeadline(rec.NextDue, now, rec.Interval))
	if err != nil {
		s.emit(
			MessageEvent{
				DashboardID: rec.DashboardID,
				SessionID:   rec.SessionID,
				Err:         fmt.Errorf("claim scheduled message: %w", err),
			},
		)
		return time.Second
	}
	if claimed {
		s.dispatch(
			rec.DashboardID,
			rec.SessionID,
			rec.Text,
			uuid.NewSHA1(uuid.NameSpaceURL, []byte("kankuro-schedule:"+rec.ID+":"+rec.NextDue.UTC().Format(time.RFC3339Nano))).
				String(),
			true,
		)
	}
	return 0
}

func (s *MessageScheduler) restoreSchedules(store *session.MessageStore, startup []session.RecurringSchedule) bool {
	// Restart skips elapsed occurrences while preserving their original cadence.
	for {
		failed := false
		inventory, inventoryErr := s.service.scope.inventory()
		if inventoryErr != nil {
			s.emit(MessageEvent{Err: fmt.Errorf("load schedule scope: %w", inventoryErr)})
			failed = true
		}
		if inventoryErr == nil && !s.restoreScheduleItems(store, startup, inventory) {
			failed = true
		}
		if !failed {
			break
		}
		timer := time.NewTimer(time.Second)
		select {
		case <-s.stop:
			timer.Stop()
			return false
		case <-timer.C:
		}
	}
	return true
}

func (s *MessageScheduler) restoreScheduleItems(
	store *session.MessageStore,
	startup []session.RecurringSchedule,
	inventory *membershipInventory,
) bool {
	failed := false
	for _, item := range startup {
		if !inventory.allowsSession(item.DashboardID, item.SessionID) {
			if err := store.RemoveRecurringSchedule(item.ID); err != nil {
				s.emit(MessageEvent{DashboardID: item.DashboardID, SessionID: item.SessionID, Err: err})
				failed = true
			}
			continue
		}
		if !item.NextDue.After(s.now()) {
			if _, err := store.ClaimRecurringSchedule(
				item.ID,
				item.NextDue,
				advanceDeadline(item.NextDue, s.now(), item.Interval),
			); err != nil {
				s.emit(MessageEvent{DashboardID: item.DashboardID, SessionID: item.SessionID, Err: err})
				failed = true
			}
		}
	}
	return !failed
}

func (s *MessageScheduler) dispatch(dashboardID, sessionID, text, requestID string, recurring bool) {
	s.admissionMu.Lock()
	defer s.admissionMu.Unlock()
	if s.closed {
		return
	}
	target, ok := s.service.sessions.GetSession(sessionID)
	if !ok {
		return
	}
	_, err := s.service.enqueueHumanMessage(dashboardID, sessionID, target.ProcessActivationID, requestID, text, recurring)
	if err != nil {
		s.emit(MessageEvent{DashboardID: dashboardID, SessionID: sessionID, Err: err})
	}
}
