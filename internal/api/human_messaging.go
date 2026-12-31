package api

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"

	"github.com/BlackGiack/kankuro/internal/driver"
	"github.com/BlackGiack/kankuro/internal/session"
	"github.com/google/uuid"
)

// Generated session IDs are UUIDs; this filesystem-safe namespace is reserved
// for in-process human operations and never used as a credential identity.
const humanOperationCaller = "@human"
const humanMessageOperation = "human_message"

type humanMessageAuthority struct {
	service                              *Service
	dashboardID, sessionID, activationID string
}

func (a humanMessageAuthority) validate(Operation) error {
	if err := a.service.CheckSessionInDashboard(a.dashboardID, a.sessionID); err != nil {
		return err
	}
	target, ok := a.service.sessions.GetSession(a.sessionID)
	if !ok || target.ProcessActivationID != a.activationID {
		return errors.New("recipient activation is unavailable")
	}
	return nil
}
func (a humanMessageAuthority) monitor(op Operation) error { return a.validate(op) }

// EnqueueHumanMessage sends a validated prompt through the shared delivery queue.
// requestID must be stable for retries of the same occurrence.
func (s *Service) EnqueueHumanMessage(dashboardID, sessionID, activationID, requestID, text string) (OperationResult, error) {
	return s.enqueueHumanMessage(dashboardID, sessionID, activationID, requestID, text, false)
}

// Recurring calls are internal to the scheduler after it has claimed a deadline.
func (s *Service) enqueueHumanMessage(
	dashboardID, sessionID, activationID, requestID, text string,
	recurring bool,
) (OperationResult, error) {
	parsed, err := uuid.Parse(requestID)
	if err != nil {
		return OperationResult{}, errors.New("request ID must be a UUID")
	}
	requestID = parsed.String()
	if validationErr := driver.ValidatePrompt(text); validationErr != nil {
		return OperationResult{}, validationErr
	}
	if s.operations == nil || s.sessions.Messages() == nil {
		return OperationResult{}, errors.New("messaging is unavailable")
	}
	if _, exists := s.sessions.GetSession(humanOperationCaller); exists {
		return OperationResult{}, errors.New("human operation namespace conflicts with a session identity")
	}
	scope := func() error { return s.CheckSessionInDashboard(dashboardID, sessionID) }
	if scopeErr := scope(); scopeErr != nil {
		return OperationResult{}, scopeErr
	}
	store := s.sessions.Messages()
	fingerprint := session.SendFingerprint(sessionID, activationID, text)
	if err = checkHumanMessageReceipt(store, requestID, fingerprint); err != nil {
		return OperationResult{}, err
	}
	admission, err := s.sessions.ReserveHumanMessage(dashboardID, sessionID, activationID, scope)
	if err != nil {
		return OperationResult{}, err
	}
	messageID := uuid.NewSHA1(uuid.NameSpaceURL, []byte("kankuro-human-message:"+requestID)).String()
	intent := session.MessageRecord{
		ID:                    messageID,
		Kind:                  driver.PromptHuman,
		Recurring:             recurring,
		DashboardID:           dashboardID,
		SenderSessionID:       humanOperationCaller,
		RecipientSessionID:    sessionID,
		RecipientActivationID: activationID,
		Text:                  text,
	}
	delivery := &preparedDelivery{
		service:     s,
		store:       store,
		admission:   admission,
		intent:      intent,
		requestID:   requestID,
		fingerprint: fingerprint,
	}
	defer delivery.releaseUnpublished()
	args, err := json.Marshal(delivery.arguments())
	if err != nil {
		return OperationResult{}, err
	}
	submit := delivery.submission()
	apply := func(ctx context.Context, op Operation) (json.RawMessage, error) {
		result, submitErr := submit(ctx, op)
		var effects OperationEffects
		_ = json.Unmarshal(result, &effects)
		event := MessageEvent{DashboardID: dashboardID, SessionID: sessionID, Err: submitErr}
		if submitErr == nil {
			event.Message = "message " + effects.Delivery
		} else if effects.Delivery == string(session.MessageUncertain) {
			event.Err = fmt.Errorf("message delivery uncertain: %w", submitErr)
		}
		s.emitHumanEvent(event)
		return result, submitErr
	}
	cancel := func(op Operation) {
		delivery.cancel(op)
		s.emitHumanEvent(
			MessageEvent{DashboardID: dashboardID, SessionID: sessionID, Err: errors.New("message canceled before submission")},
		)
	}
	op, _, err := s.operations.accept(
		humanOperationCaller,
		dashboardID,
		operationKey{caller: humanOperationCaller, request: requestID},
		requestID,
		humanMessageOperation,
		sessionID,
		args,
		operationFingerprint(
			humanMessageOperation,
			sessionID,
			args,
		),
		humanMessageAuthority{s, dashboardID, sessionID, activationID},
		apply,
		cancel,
		delivery.publish,
	)
	result := operationResult(op)
	if op.ID != "" && result.Result == nil {
		result.Result = &OperationEffects{MessageID: messageID, Delivery: string(session.MessageAccepted)}
	}
	return result, err
}

func checkHumanMessageReceipt(store *session.MessageStore, requestID, fingerprint string) error {
	receipt, found, err := store.FindSend(humanOperationCaller, requestID)
	if err != nil {
		return err
	}
	if found {
		if receipt.Fingerprint != fingerprint {
			return errors.New("request ID already used for a different message")
		}
		return errors.New("message was already accepted and will not be submitted again")
	}
	return nil
}

func (s *Service) emitHumanEvent(event MessageEvent) {
	if event.Err != nil {
		s.sessions.LogMessageFailure(event.DashboardID, event.SessionID, event.Err)
	}
	select {
	case s.humanEvents <- event:
	default:
	}
}
