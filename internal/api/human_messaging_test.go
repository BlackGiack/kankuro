//nolint:testpackage // Exercises private delivery fixtures and operation completion directly.
package api

import (
	"context"
	"testing"
	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/session"
	"github.com/google/uuid"
)

func TestHumanDeliveryWithoutKankuroMCP(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{ImmediateStartup: true})
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "human-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	target, ok := manager.GetSession(id)
	if !ok {
		t.Fatal("target missing")
	}
	requestID := uuid.NewString()
	result, err := service.EnqueueHumanMessage(target.DashboardID, id, target.ProcessActivationID, requestID, "human prompt")
	if err != nil {
		t.Fatal(err)
	}
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	op, err := runner.wait(ctx, result.ID)
	if err != nil || op.State != OperationSucceeded {
		t.Fatalf("operation=%#v err=%v", op, err)
	}
	record, err := manager.Messages().GetMessage(result.Result.MessageID)
	if err != nil || record.Delivery != session.MessageSubmitted {
		t.Fatalf("record=%#v err=%v", record, err)
	}
	if _, err = service.EnqueueHumanMessage(target.DashboardID, id, target.ProcessActivationID, requestID, "human prompt"); err == nil {
		t.Fatal("retry accepted")
	}
	if _, err = service.EnqueueHumanMessage(target.DashboardID, id, "old-activation", uuid.NewString(), "human prompt"); err == nil {
		t.Fatal("stale activation accepted")
	}
}

func TestHumanReservationInvalidatedByStop(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{ImmediateStartup: true})
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{ID: "human-stop-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID},
	)
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	target, _ := manager.GetSession(id)
	admission, err := manager.ReserveHumanMessage(
		target.DashboardID,
		id,
		target.ProcessActivationID,
		func() error { return service.CheckSessionInDashboard(target.DashboardID, id) },
	)
	if err != nil {
		t.Fatal(err)
	}
	defer admission.Release()
	if err = manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	published := false
	if err = manager.PublishMessageAdmission(admission, func() error { published = true; return nil }); err == nil || published {
		t.Fatalf("stopped reservation published=%v err=%v", published, err)
	}
}
