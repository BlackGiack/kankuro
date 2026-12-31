//nolint:testpackage // Exercises private clock calculations and scheduler lifecycle state.
package api

import (
	"os"
	"path/filepath"
	"sync/atomic"
	"testing"

	"time"

	"github.com/BlackGiack/kankuro/internal/config"
	"github.com/BlackGiack/kankuro/internal/session"
	"github.com/google/uuid"
)

func TestPositiveMinutes(t *testing.T) {
	for _, value := range []string{"", "0", "-1", "1.5", "9999999999999999999"} {
		if _, err := positiveMinutes(value); err == nil {
			t.Errorf("%q accepted", value)
		}
	}
	if value, err := positiveMinutes("17"); err != nil || value != 17*time.Minute {
		t.Fatalf("got %s, %v", value, err)
	}
}
func TestNextClockTimeHandlesDaylightSaving(t *testing.T) {
	loc, locationErr := time.LoadLocation("America/New_York")
	if locationErr != nil {
		t.Skip(locationErr)
	}
	tests := []struct {
		name  string
		now   time.Time
		value string
		want  time.Time
	}{
		{"next day", time.Date(2026, 1, 1, 13, 0, 0, 0, loc), "12:00:00", time.Date(2026, 1, 2, 12, 0, 0, 0, loc)},
		{"missing hour", time.Date(2026, 3, 8, 1, 0, 0, 0, loc), "02:30:00", time.Date(2026, 3, 9, 2, 30, 0, 0, loc)},
		{
			"second occurrence",
			time.Date(2026, 11, 1, 5, 45, 0, 0, time.UTC).In(loc),
			"01:30:00",
			time.Date(2026, 11, 1, 6, 30, 0, 0, time.UTC),
		},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := nextClockTime(tc.now, tc.value)
			if err != nil || !got.Equal(tc.want) {
				t.Fatalf("got %v, %v; want %v", got, err, tc.want)
			}
		})
	}
	for _, bad := range []string{"1:00:00", "+1:02:03", "01:+2:03", "01:02:+3", "-1:02:03", "24:00:00", "10:00", "10:60:00", "10:00:60"} {
		if _, err := nextClockTime(time.Now(), bad); err == nil {
			t.Errorf("%q accepted", bad)
		}
	}
}

func TestSchedulerRejectsAllModesAfterClose(t *testing.T) {
	service, _, _, _, _ := newServiceFixture(t)
	scheduler := NewMessageScheduler(service)
	scheduler.Close()
	for _, mode := range []MessageMode{MessageNow, MessageDelay, MessageEvery, MessageAt} {
		if _, err := scheduler.Schedule(MessageRequest{Mode: mode, Text: "work", Value: "1"}); err == nil {
			t.Errorf("mode %s accepted after shutdown", mode)
		}
	}
	scheduler.dispatch("dashboard", "missing", "work", uuid.NewString(), false)
	select {
	case event := <-scheduler.Events():
		t.Fatalf("dispatch after shutdown produced an event: %#v", event)
	default:
	}
}
func TestAdvanceDeadlinePreservesCadence(t *testing.T) {
	due := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	if got := advanceDeadline(due, due.Add(7*time.Minute), 3*time.Minute); !got.Equal(due.Add(9 * time.Minute)) {
		t.Fatalf("next due = %v", got)
	}
}

func TestDelayedMessageUsesSharedDeliveryQueue(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{ImmediateStartup: true})
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "scheduled-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	target, _ := manager.GetSession(id)
	start := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	var unix atomic.Int64
	unix.Store(start.UnixNano())
	scheduler := newMessageScheduler(service, func() time.Time { return time.Unix(0, unix.Load()).UTC() })
	t.Cleanup(scheduler.Close)
	result, err := scheduler.Schedule(
		MessageRequest{
			DashboardID:  target.DashboardID,
			SessionID:    id,
			ActivationID: target.ProcessActivationID,
			Text:         "scheduled prompt",
			Mode:         MessageDelay,
			Value:        "1",
		},
	)
	if err != nil || !result.Due.Equal(start.Add(time.Minute)) {
		t.Fatalf("schedule=%#v err=%v", result, err)
	}
	unix.Store(start.Add(time.Minute).UnixNano())
	scheduler.signal()
	deadline := time.After(5 * time.Second)
	for {
		select {
		case event := <-scheduler.Events():
			if event.Err != nil {
				t.Fatal(event.Err)
			}
			if event.Message == "message submitted" {
				return
			}
		case <-deadline:
			t.Fatal("message was not submitted")
		}
	}
}

func TestRecurringScheduleSkipsMissedTicksOnRestart(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{ImmediateStartup: true})
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "recurring-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	target, _ := manager.GetSession(id)
	start := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	item := session.RecurringSchedule{
		ID:          uuid.NewString(),
		DashboardID: target.DashboardID,
		SessionID:   id,
		Text:        "recurring prompt",
		Interval:    2 * time.Minute,
		NextDue:     start.Add(time.Minute),
	}
	if err = manager.Messages().AddRecurringSchedule(item); err != nil {
		t.Fatal(err)
	}
	var unix atomic.Int64
	unix.Store(start.Add(6 * time.Minute).UnixNano())
	scheduler := newMessageScheduler(service, func() time.Time { return time.Unix(0, unix.Load()).UTC() })
	t.Cleanup(scheduler.Close)
	deadline := time.After(5 * time.Second)
	for {
		changed := manager.Messages().Changed()
		list := manager.Messages().RecurringSchedules()
		if len(list) == 1 && list[0].NextDue.Equal(start.Add(7*time.Minute)) {
			break
		}
		select {
		case <-changed:
		case <-deadline:
			t.Fatal("missed ticks not advanced")
		}
	}
	select {
	case event := <-scheduler.Events():
		t.Fatalf("missed tick produced event: %#v", event)
	default:
	}
	unix.Store(start.Add(7 * time.Minute).UnixNano())
	scheduler.signal()
	for {
		select {
		case event := <-scheduler.Events():
			if event.Err != nil {
				t.Fatal(event.Err)
			}
			if event.Message == "message submitted" {
				return
			}
		case <-deadline:
			t.Fatal("next recurring tick not submitted")
		}
	}
}

func TestRecurringMessageSkipsStoppedTickAndFollowsRelaunch(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t, session.Option{ImmediateStartup: true})
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "relaunch-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	target, _ := manager.GetSession(id)
	start := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	var unix atomic.Int64
	unix.Store(start.UnixNano())
	scheduler := newMessageScheduler(service, func() time.Time { return time.Unix(0, unix.Load()).UTC() })
	t.Cleanup(scheduler.Close)
	_, err = scheduler.Schedule(
		MessageRequest{
			DashboardID:  target.DashboardID,
			SessionID:    id,
			ActivationID: target.ProcessActivationID,
			Text:         "again",
			Mode:         MessageEvery,
			Value:        "1",
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	schedules := manager.Messages().RecurringSchedules()
	if len(schedules) != 1 {
		t.Fatalf("schedules = %#v", schedules)
	}
	scheduleID := schedules[0].ID
	if err = manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	unix.Store(start.Add(time.Minute).UnixNano())
	scheduler.signal()
	select {
	case event := <-scheduler.Events():
		if event.Err == nil {
			t.Fatalf("stopped tick succeeded: %#v", event)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("stopped tick not handled")
	}
	if err = relaunchCardTest(service, id); err != nil {
		t.Fatal(err)
	}
	fresh, _ := manager.GetSession(id)
	if fresh.ProcessActivationID == target.ProcessActivationID {
		t.Fatal("relaunch reused process activation")
	}
	unix.Store(start.Add(2 * time.Minute).UnixNano())
	scheduler.signal()
	assertRelaunchedRecurringReceipt(t, scheduler, manager, scheduleID, start)
}

func assertRelaunchedRecurringReceipt(
	t *testing.T,
	scheduler *MessageScheduler,
	manager *session.Manager,
	scheduleID string,
	start time.Time,
) {
	t.Helper()
	for {
		select {
		case event := <-scheduler.Events():
			if event.Err != nil {
				t.Fatal(event.Err)
			}
			if event.Message == "message submitted" {
				requestID := uuid.NewSHA1(uuid.NameSpaceURL, []byte("kankuro-schedule:"+scheduleID+":"+start.Add(2*time.Minute).UTC().Format(time.RFC3339Nano))).
					String()
				receipt, found, findErr := manager.Messages().FindSend(humanOperationCaller, requestID)
				if findErr != nil || !found || !receipt.Recurring {
					t.Fatalf("recurring receipt = %#v, found=%v err=%v", receipt, found, findErr)
				}
				return
			}
		case <-time.After(5 * time.Second):
			t.Fatal("relaunch did not receive next tick")
		}
	}
}

type pausedInventoryRepository struct {
	Repository

	entered chan struct{}
	release chan struct{}
	blocked atomic.Bool
}

func (r *pausedInventoryRepository) ListDashboards() ([]config.Dashboard, error) {
	dashboards, err := r.Repository.ListDashboards()
	if r.blocked.CompareAndSwap(false, true) {
		close(r.entered)
		<-r.release
	}
	return dashboards, err
}
func TestRecoveryDoesNotRemoveNewSchedule(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	gate := &pausedInventoryRepository{Repository: repo, entered: make(chan struct{}), release: make(chan struct{})}
	service.repo = gate
	scheduler := NewMessageScheduler(service)
	select {
	case <-gate.entered:
	case <-time.After(5 * time.Second):
		t.Fatal("recovery did not reach inventory")
	}
	released := false
	defer func() {
		if !released {
			close(gate.release)
		}
		scheduler.Close()
	}()
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{ID: "new-recovery-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID},
	)
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	target, _ := manager.GetSession(id)
	if _, err = scheduler.Schedule(
		MessageRequest{
			DashboardID:  target.DashboardID,
			SessionID:    id,
			ActivationID: target.ProcessActivationID,
			Text:         "work",
			Mode:         MessageEvery,
			Value:        "1",
		},
	); err != nil {
		t.Fatal(err)
	}
	close(gate.release)
	released = true
	scheduler.Close()
	if got := manager.Messages().RecurringSchedules(); len(got) != 1 || got[0].SessionID != id {
		t.Fatalf("new schedule lost: %#v", got)
	}
}

func TestAtMessageRespondsToForwardClockChange(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "clock-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	target, _ := manager.GetSession(id)
	start := time.Date(2026, 1, 1, 10, 0, 0, 0, time.UTC)
	var unix atomic.Int64
	unix.Store(start.UnixNano())
	scheduler := newMessageScheduler(service, func() time.Time { return time.Unix(0, unix.Load()).UTC() })
	t.Cleanup(scheduler.Close)
	_, err = scheduler.Schedule(
		MessageRequest{
			DashboardID:  target.DashboardID,
			SessionID:    id,
			ActivationID: target.ProcessActivationID,
			Text:         "clock prompt",
			Mode:         MessageAt,
			Value:        "10:30:00",
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	// Let the scheduler consume its admission wake and arm the original timer.
	time.Sleep(100 * time.Millisecond)
	unix.Store(start.Add(30 * time.Minute).UnixNano())
	deadline := time.After(4 * time.Second)
	for {
		select {
		case event := <-scheduler.Events():
			if event.Err != nil {
				t.Fatal(event.Err)
			}
			if event.Message == "message submitted" {
				return
			}
		case <-deadline:
			t.Fatal("clock change was not observed")
		}
	}
}

func TestSessionDeletionRemovesPendingOneShots(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	card := saveCard(t, repo.FileRepository, config.IDCard{ID: "delete-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID})
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	target, _ := manager.GetSession(id)
	start := time.Date(2026, 1, 1, 10, 0, 0, 0, time.UTC)
	var unix atomic.Int64
	unix.Store(start.UnixNano())
	scheduler := newMessageScheduler(service, func() time.Time { return time.Unix(0, unix.Load()).UTC() })
	t.Cleanup(scheduler.Close)
	for _, mode := range []MessageMode{MessageDelay, MessageAt} {
		value := "1"
		if mode == MessageAt {
			value = "10:01:00"
		}
		if _, err = scheduler.Schedule(
			MessageRequest{
				DashboardID:  target.DashboardID,
				SessionID:    id,
				ActivationID: target.ProcessActivationID,
				Text:         "private",
				Mode:         mode,
				Value:        value,
			},
		); err != nil {
			t.Fatal(err)
		}
	}
	if err = manager.Kill(id); err != nil {
		t.Fatal(err)
	}
	if err = removeSessionTest(service, id); err != nil {
		t.Fatal(err)
	}
	scheduler.mu.Lock()
	count := len(scheduler.pending)
	scheduler.mu.Unlock()
	if count != 0 {
		t.Fatalf("deleted session retained %d one-shots", count)
	}
	unix.Store(start.Add(time.Minute).UnixNano())
	scheduler.signal()
	select {
	case event := <-scheduler.Events():
		t.Fatalf("deleted session generated event: %#v", event)
	case <-time.After(1100 * time.Millisecond):
	}
}

func TestDashboardDeletionRemovesPendingOneShots(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{ID: "delete-dashboard-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID},
	)
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	target, _ := manager.GetSession(id)
	scheduler := NewMessageScheduler(service)
	t.Cleanup(scheduler.Close)
	if _, err = scheduler.Schedule(
		MessageRequest{
			DashboardID:  target.DashboardID,
			SessionID:    id,
			ActivationID: target.ProcessActivationID,
			Text:         "private",
			Mode:         MessageDelay,
			Value:        "1",
		},
	); err != nil {
		t.Fatal(err)
	}
	if err = manager.Messages().DeleteDashboard(target.DashboardID); err != nil {
		t.Fatal(err)
	}
	scheduler.mu.Lock()
	count := len(scheduler.pending)
	scheduler.mu.Unlock()
	if count != 0 {
		t.Fatalf("dashboard deletion retained %d one-shots", count)
	}
}

func TestNextOccurrenceUsesRemainingTimeAcrossClockDomains(t *testing.T) {
	start := time.Date(2026, 1, 1, 10, 0, 0, 0, time.UTC)
	delay := scheduledOccurrence{
		id:  "delay",
		due: start.Add(time.Hour),
		one: &scheduledMessage{request: MessageRequest{Mode: MessageDelay}},
	}
	at := scheduledOccurrence{id: "at", due: start.Add(90 * time.Minute), one: &scheduledMessage{request: MessageRequest{Mode: MessageAt}}}
	wall, elapsed := time.Duration(0), time.Duration(0)
	remaining := func(deadline, sample time.Time) time.Duration {
		if !sample.Equal(start) {
			t.Fatalf("unexpected clock sample %v", sample)
		}
		if deadline.Equal(delay.due) {
			return time.Hour - elapsed
		}
		if deadline.Equal(at.due) {
			return 90*time.Minute - wall
		}
		t.Fatalf("unexpected deadline %v", deadline)
		return 0
	}
	selected, wait, ok := nextOccurrence([]scheduledOccurrence{delay, at}, start, remaining)
	if !ok || selected.id != "delay" || wait != time.Hour {
		t.Fatalf("before clock change: %s %v", selected.id, wait)
	}
	wall = 2 * time.Hour
	selected, wait, ok = nextOccurrence([]scheduledOccurrence{delay, at}, start, remaining)
	if !ok || selected.id != "at" || wait != -30*time.Minute {
		t.Fatalf("after wall clock jump: %s %v", selected.id, wait)
	}
	elapsed = 2 * time.Hour
	selected, wait, ok = nextOccurrence([]scheduledOccurrence{delay, at}, start, remaining)
	if !ok || selected.id != "delay" || wait != -time.Hour {
		t.Fatalf("after elapsed advance: %s %v", selected.id, wait)
	}
}

func TestOneShotsRejectUnavailableOperationJournal(t *testing.T) {
	service, repo, manager, _, workspaceID := newServiceFixture(t)
	card := saveCard(
		t,
		repo.FileRepository,
		config.IDCard{ID: "bad-journal-target", Name: "target", Driver: "cat", WorkspaceID: workspaceID},
	)
	id, err := launchCardTest(service, card)
	if err != nil {
		t.Fatal(err)
	}
	dir := filepath.Join(repo.Dir(), "operations")
	if err = os.MkdirAll(dir, 0700); err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(filepath.Join(dir, "incomplete.json"), []byte(`{}`), 0600); err != nil {
		t.Fatal(err)
	}
	runner := NewOperationRunner(repo.Dir(), service)
	service.SetOperationRunner(runner)
	t.Cleanup(runner.Shutdown)
	if runner.LoadError() == nil {
		t.Fatal("invalid journal was accepted")
	}
	scheduler := NewMessageScheduler(service)
	t.Cleanup(scheduler.Close)
	target, _ := manager.GetSession(id)
	for _, tc := range []struct {
		mode  MessageMode
		value string
	}{{MessageNow, ""}, {MessageDelay, "1"}, {MessageAt, "12:00:00"}} {
		_, err = scheduler.Schedule(
			MessageRequest{
				DashboardID:  target.DashboardID,
				SessionID:    id,
				ActivationID: target.ProcessActivationID,
				Text:         "work",
				Mode:         tc.mode,
				Value:        tc.value,
			},
		)
		requireRejectedCode(t, err, "journal_unavailable")
	}
	scheduler.mu.Lock()
	count := len(scheduler.pending)
	scheduler.mu.Unlock()
	if count != 0 {
		t.Fatalf("retained %d undeliverable one-shots", count)
	}
}
