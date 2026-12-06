package contracts

import "time"

type MessageMode string

const (
	MessageNow   MessageMode = "now"
	MessageDelay MessageMode = "delay"
	MessageEvery MessageMode = "every"
	MessageAt    MessageMode = "at"
)

type MessageRequest struct {
	DashboardID, SessionID, ActivationID, Text, Value string
	Mode                                              MessageMode
}
type MessageScheduleResult struct{ Due time.Time }
type MessageEvent struct {
	DashboardID, SessionID, Message string
	Err                             error
}
