# Appedia verification for the dependency and documentation update

The guide now lives in `docs/appedia/`. The [dependency inventory](index.html#dependencies) reports all direct dependencies as current. The [filesystem map](index.html#filesystem) includes the relocated documentation and excludes the deleted `.leftover` directory.

The full coverage run exercised **12,179 of 15,909 statements (76.55%)**. The model-free terminal suite passed after the dependency upgrades. Its run preceded the documentation move and the update to the onboarding reference in a test comment. Existing captures retain their original provenance.

The offline smoke test passed with coverage required. Local Markdown links resolved from the new locations.

---

# Appedia verification for the comment cleanup

The December 30, 2026 working-tree snapshot updates [terminal attachment](index.html#flow-attach) and [rename layout](index.html#flow-rename-layout). The [PTY assessment](index.html#tests-pty-detach/escape-timeout) links the test for a lone Escape key. Existing terminal captures retain their original provenance.

The ordinary Go suite passed. The full coverage run exercised **12,177 of 15,909 statements (76.54%)** and included [the restrictive umask test](index.html#tests-source-png-restrictive-umask). The child runs the cache checks under umask 0400 and switches to 0077 before Go writes its coverage files.

The lint configuration now scopes test error shadowing and shared UI style exceptions. Both ordinary lint and lint with the E2E build tag passed. The [lint rule](index.html#rules) describes the scope of each exception.

The coverage-required offline smoke test passed and Appedia accepted the new baseline.

---

# Appedia verification for message feedback dismissal

The guide records the application source at `ca7a0b8`, before squashing this update into the scheduled-messaging commit.

- [Delivery feedback](index.html#flow-message-feedback) documents expiry after six seconds, dismissal on dashboard exit, and restoration of the status row.
- The full Go suite passed with **11,549 of 15,109 statements (76.44%)** exercised. Go vet and focused UI race checks passed.
- A model-free terminal journey used the existing scheduled-message harness with a temporary overlay. At 80×24 it observed the notice after a Now submission, verified it stayed gone after returning from the MCP manager, and observed a second notice expire without navigation. The terminal used a fake agent and the Enter-on-Submit fallback.
- Appedia finalization includes the coverage-required route smoke test.

---

# Appedia verification for scheduled session messages

The guide describes the rebased application source at `a5d3aa7`, above the Settings inventory commit `5e0ffdf`. The Appedia update was then squashed into the feature commit.

- [Dashboard scheduling](index.html#flow-message-compose) captures the session and selected policy. [Shared delivery](index.html#flow-message-delivery) shows where dashboard and MCP admission converge on one operation queue and PTY writer.
- The full Go coverage rerun passed and exercised **11,530 of 15,103 statements (76.34%)**. Tests → Code coverage records the source fingerprint. The initial run failed an intermittent reply-wait shutdown assertion.
- Go vet and focused race tests passed. The scheduled-message, MCP manager and Settings inventory terminal journeys passed on the same application source. The scheduled-message journey used a screenshot-only test overlay to capture the composer and both confirmations at 80×24.
- The terminal harness used a fake agent and exercised the Enter-on-Submit fallback. No provider-backed run was used. Historical captures retain their original provenance.
- Appedia finalization includes the coverage-required route smoke test.

---

# Appedia verification for Settings

The guide describes the Settings source at `d18e4aa`, rebased onto the card-list and Appedia commit `a4846a2` before the documentation squash. The [Settings inventory](index.html#flow-settings-inventory), [management actions](index.html#flow-settings-managers), and [MCP Back handling](index.html#flow-settings-mcp-back) flows link the screen changes to the current source. The [card pagination flow](index.html#flow-card-pagination) retains the card-list update.

- The ordinary Go coverage run passed and executed **11,101 of 14,482 statements (76.65%)**. Tests → Code coverage records the profile and source fingerprint. Vet, changed-code lint, and targeted Settings, MCP, coordinator, and pagination race tests passed.
- The model-free Settings, MCP Manager, native focus return, and offline Codex workspace/report journeys passed. The Tests tab embeds nine current Settings and MCP Manager captures. Settings captures show 120×40 and 80×24 terminal layouts. Earlier captures retain their original provenance.
- Chrome rendered the affected Appedia flows and test pages in both themes at desktop and phone widths. Terminal evidence records asserted checkpoints from the rebased source and has no pixel baseline or model-backed launch.
- Appedia finalization passed the coverage-required offline route smoke test.

---

# Appedia verification for agent attribution across switches

- The authenticated reporting test uses the same session for A → B → A. It verifies both original card names before and after reopening the saved history.
- The dashboard test renders each report’s saved card name and shows `Unknown agent` for a report without attribution.
- The full Go coverage run passed and executed **10,965 of 14,357 statements (76.37%)**. The two model-free workspace subtests passed on the same source fingerprint, including report reconstruction after restart.
- The Appedia flow describes the saved attribution and the fallback for older reports. Unrelated historical captures retain their original provenance.

---

# Appedia verification for dashboard report attribution

The guide describes the rebased feature source at `ec86977`, before squashing the Appedia refresh into the feature commit.

- The report flow shows the agent card name, themed header and compact report preview. At that snapshot, retained reports used the session’s current card association. The workspace flow documents tracked-only Git status, and the MCP flows show structured tool rejections with Go SDK 1.9.0.
- The ordinary Go coverage run passed and executed **10,961 of 14,348 statements (76.39%)**. Tests → Code coverage records the run and its source fingerprint.
- Both model-free workspace journeys passed. The Git journey observed the staged addition after refresh and checked that the untracked file stayed hidden. The restart capture shows `Focus E2E [progress]` in the report header and `Older session` in the session summary.
- The captured Codex journeys used a disposable local configuration and no model prompts. Historical evidence for other journeys retains its original run provenance.
- Appedia finalization includes the coverage-required route smoke test.

---

# Appedia verification for dashboard card duplication

The guide was refreshed from the clean `fbe253b` source snapshot before squashing the Appedia update into the feature branch.

- The card editor flows show how the dashboard loads a scoped source, opens a new draft, reloads it and creates a separate card on save. The existing editor flow links to revision handling, stale loads and read-only view tests.
- The ordinary Go coverage run passed and executed **10,912 of 14,278 statements (76.43%)**. Tests → Code coverage records the run and its source fingerprint.
- `go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json` passed. The guide embeds current captures for reopening an existing card, responsive editor height and duplicate skill labels. The new duplicate-card shortcut is covered by dashboard, coordinator and service assertions.
- The model-driven `token_usage` journey remains gated by explicit user approval. The terminal E2E run used the model-free `e2e` tag.
- Appedia finalization includes the coverage-required route smoke test.

---

# Appedia verification for AGY workspace trust and resume

The guide was refreshed from the clean `41c581e` source snapshot before squashing the documentation into the feature commit.

- The trust and resume flows cover AGY settings, native arguments, rollback, and driver-scoped temporary cleanup. The recovery flows show retention across overlapping deletion cascades and retirement after restart.
- The full Go coverage run passed and executed **10,869 of 14,249 statements (76.28%)**. Tests → Code coverage records the source fingerprint and command.
- The new functional assessments use isolated Go fixtures and simulated agent processes. Native AGY compatibility was outside this run. Historical captures retain their original evidence and provenance.
- Appedia finalization includes the coverage-required route smoke test.

---

# Appedia verification for the responsive card editor

The guide describes the feature worktree based on duplicate-skills commit
`5d564c5`. The [editor layout flow](index.html#flow-editor-layout) shows how
the frame fills the terminal down to the legend and the lists grow to twenty
items per pane. At shorter heights the editor removes optional blank lines
before shrinking the panes or scrolling the form.

- The ordinary Go suite, vet, changed-code lint and module verification passed.
  The coverage run recorded 10,593 of 13,878 statements (76.33%). Tests → Code coverage
  contains the matching source fingerprint.
- The model-free terminal journey checked twenty Skills rows at 160×60, one at
  80×24, and overflow and selection across resize. Both checkpoints show the
  frame border directly above the legend on the last row.
- The duplicate-skill journey passed at 120×40 and 80×24 with both source
  labels visible. The Go suite checks aligned list starts, all three panes, the error banner,
  and complete-or-absent rendering of the puppet photo.
- Appedia finalization includes the full jsdom route check. Historical
  provider-backed captures retain their earlier provenance.

[Card editor height impact dispositions](.maintenance/card-editor-height-review.json)

---

# Appedia verification for workspace discovery and launch overrides

The source model was refreshed from a clean checkout of `e741572` on the
rebased feature branch. The Appedia update changes documentation and generated
site data. The extracted source snapshot predates the documentation squash.

- The dashboard flows show workspace confirmation before launch, shared picker
  behavior, and draft-scoped cancellation and source visits. The MCP flows show
  Dashboard Control gating global workspace discovery and passing ordered IDs
  into initial launch. The session flow documents saved workspace reuse on
  relaunch and ownership of shared sub-workspace copies.
- `go test -count=1 -json ./...` and
  `go test -count=1 -tags=e2e -run '^TestNativeCaptureGlyphs$' ./tests/e2e`
  passed. The MCP HTTP test discovers unreferenced IDs and verifies multiple
  workspace copies, identical request replay, and conflict on reordered IDs.
- Appedia finalization passed the full jsdom route check. Chrome rendered the
  map, launch and discovery flows, source view, and multi-ID assessment in
  light and dark themes. Impact dispositions are in
  [.maintenance/last-review.json](.maintenance/last-review.json).
- Historical terminal captures and statement coverage retain their original
  provenance. This refresh adds Go test evidence and a model-free capture
  smoke result. A native workspace picker capture, model-driven E2E run, and
  new statement profile were outside its verification.

---

# Appedia verification for reasoning effort

The source model and assessments cover the feature worktree based on `110865d`.
The card editor flows show how the optional effort field is saved and reopened.
The activation flow shows argument ordering for launch, relaunch and switch.

- The ordinary Go suite and changed-line lint passed. The model-free E2E
  suite passed with the `e2e` tag. The existing launch-focus journey saves
  `high`, reopens the card and checks the effort row before launching Codex.
  The reopened card screenshot is embedded in the Tests tab.
- Driver fixtures check the Claude, Codex and Antigravity argument mappings
  and the generic fallback, including OpenCode. Native Antigravity behavior
  remains outside this verification.
- Appedia finalization passed its full jsdom route check. Chrome rendered
  the activation flow and terminal evidence in both themes. Historical
  captures, model runs and coverage retain their original provenance.

---

# Appedia verification at 5c80ec8

This refresh covers the two frontend boundary follow-up commits and the
split-index fix. The source model was extracted from a separate checkout
of `5c80ec8`. The existing dashboard and startup flow URLs remain valid.

- The center flows show retained-report notifications, independent scope
  checks, timestamp fitting, and isolated Git inspection with split indexes.
  They describe the labelled directory fallback after metadata or status
  errors. Source references now use the surviving lifecycle API.
- `go test -json ./... -count=1` passed on Linux. The Tests page links
  the named runs and records their limits. The refreshed regressions cover
  ordinary and linked split-index worktrees, Git helper isolation, metadata
  fallback, report creation and eviction, scope loss, and timestamp fitting.
- Prior terminal captures, native-model executions and statement coverage
  retain their earlier endpoints. This refresh ran the ordinary Go suite
  and did not rerun native-model or terminal journeys.
- The validator and full jsdom route check passed during finalization.
  The impact review is in `.maintenance/last-review.json`.
  Chrome rendered the map, both center flows and the Tests page in light
  and dark themes. These captures check the Appedia itself.

---

# Appedia verification at bd03108

This refresh covers the frontend boundary roadmap through the restored
session header and the startup puppet-sync fix. The source candidate came
from a clean checkout of `bd03108`.

- The source and diagram refresh relinks the retired coordinator package to
  `internal/ui`, shows the terminal attachment boundary and deletion outcomes,
  and preserves incoming flow URLs. The startup flow shows the puppet scan
  completing before the first registry read. The session-center flows show
  the header above reports and workspace information.
- `go test -json ./... -count=1` passed. The Tests page links named runs and
  gives every flow at least one linked scenario with scoped evidence.
- The project-owned model-free Codex directory and Git journeys, launch
  focus, and MCP manager passed through tui-test. The current dashboard
  capture shows the header and workspace body at 120×40. A separate capture
  shows the narrow header at 80×24. The previous launch-focus capture remains
  available as historical evidence.
- A temporary tui-test overlay exercised the real startup binary in two
  isolated Linux configurations. Custom artwork was available on first
  dashboard open. A missing source produced the warning and the dashboard
  still opened. Manual puppet refresh picked up an edited source. The
  project test also certifies the initial read and detects any startup puppet
  sync started by the coordinator.
- The prior native-provider runs and statement coverage retain their original
  endpoint. This refresh ran no model prompts. Live native recall, non-Linux
  terminal behavior, and combined live resize, relaunch and all-failure
  recovery remain open.

## Site checks

The refresh used the accepted extraction exclusions. The impact review is
in `.maintenance/last-review.json`. Chrome captured the map, startup and
report flows, and test evidence in both themes. The startup sync step, the
terminal package and the current launch-focus image were inspected in the
rendered site.

The full jsdom route check passed during finalization, and the pipeline accepted
the model and source baseline.

---

# Appedia step 6 refresh verification

Scope: documentation/model refresh against the uncommitted roadmap step-6 worktree,
2026-11-16. This is not the independent final feature review and grants no approval
for advancing or committing implementation.

## Content and provenance

- Re-extracted current Go sources using the accepted baseline's exclusions.
  Added package roles/map nodes for independent `api/contracts` and `ui/models`.
- Replaced the terminal-preview flow with selected-session authored reports.
  Added workspace inspection and recovery/resource-release flows, with real code
  links for every executing step. Preserved the old flow URL for incoming links.
- Removed references to deleted preview code and repaired older steps 1–5 links
  to migrated card, inventory, lifecycle and configuration operations. Backend
  policy and human presentation responsibilities remain distinct.
- Added 21 source-bound center evidence records with inspected assertions and
  explicit limits, plus one unassessed live resize/relaunch/recovery journey.
  No application tests were executed by this documentation refresh. Executor
  reports focused passes separately in `feature_6_evidence.md`.
- Two removed historical evidence records were dropped; changed historical source
  assessments were marked unassessed. Their original reviewed hashes/results are
  retained where available, so stale source/run warnings remain intentional.
  Historical images and coverage keep original provenance. No old coverage
  percentage or capture is claimed for this checkout.
- Dependency collection used Go package-manager queries, without installing or
  upgrading application dependencies. Unknown latest versions remain unknown.

## Documentation checks

The refresh pipeline validates source references, file references, flow participants,
assessment associations and generated diagrams. The initial rebuilt snapshot passed
all-route jsdom smoke: 3,459 routes, including 878 in data-flow mode, over 20 packages,
404 types, 330 functions and 65 flows, with no errors. Finalize rebuilt and passed its all-route smoke gate against the final content,
then accepted the source baseline at 2026-11-16T23:16:43.471Z. Reviewed impact
records are `.maintenance/step6-review.json` and
`.maintenance/step6-extractor-caveat-review.json`. `git diff --check` also passed.

Headless Chrome captured map, contracts package, isolated center type, center source,
three center flows and Tests page at 1600×1100 in both themes (16 images). The map,
report flow and Tests overview were inspected directly: text and nodes are readable,
no overlapping node boxes were observed, and the assessment scope is visible.
These are Appedia browser captures, not application terminal E2E evidence. Eight additional screenshots at 900×1000 cover center feature detail, source
evidence, historical capture and coverage views in both themes. Direct inspection
confirmed readable assessment limits, explicit not-run execution status and old
coverage marked as unbound to the current endpoint. The isolated center view and
workspace flow were also inspected. These checks do not prove every viewport.

Build/refresh commands are in `README.md`. Temporary build/smoke logs and screenshots
are under `/tmp/kankuro-appedia-*`; generated browser assets and raw source evidence
remain in the site. The previous MCP/launch-focus execution report is retained as
`.maintenance/historical-mcp-launch-verification.md` and does not describe this head.

## Limits

Source/model freshness and browser routing do not prove the center implementation
satisfies every feature-6 acceptance criterion. No current project-owned step-6
terminal journey, fresh statement profile or model-driven run was collected here.
The full combined failure-policy/resize/relaunch journey remains unassessed in the
Tests tab. Feature approval belongs to the separate final review gate.

## Extractor limitation observed

The Go extractor's interface inference compares method names, not signatures
(`scripts/extract-go/main.go`, pass 3). In the isolated center view it infers
`SessionCenter -> messages.DataReceiver`, but `SetData(SessionCenterData)` differs
from `SetData(DataLoadedMsg)`. That arrow is a false positive, not an application
relationship. The components package notes flag this caveat. No application or
skill-tooling code was changed to hide it; the real source signatures are linked.
A signature-aware extractor regression/fix is a separate tooling follow-up.

## Refresh after both application review fix rounds

The prior sections describe the initial step-6 snapshot. This refresh supersedes
its source/model freshness and center test-execution status. Both `review.md` and
`review_2.md` remain historical findings; no `review_3.md` is needed unless a new
required change is identified.

Re-extracted the current coordinator, Git inspection, path rendering and their
regressions. Flows now explain attempt/due state independently of cache presence,
stale workspace retention across report-only reads, first-report takeover after a
successful read, 30-second failure recovery, 250 ms inherited-pipe drain bounds,
and separate single-line path sanitization. The existing extractor inference caveat
remains documented; no skill-tooling or application code was changed here.

All six original independent review-overlay assertions now pass. Independently
passed `go test -json ./... -count=1`, the required filtered report/message/center/
attach/command-closure race suite, `go build ./...`, `go vet ./...`, and
`git diff --check`. Current test results are bound to the prepared source fingerprint
in 28 center evidence records and `.maintenance/step6-third-verification.json`.
The ordinary suite does not run E2E-tagged tests. No new native-model run, complete
live-terminal journey or statement-coverage profile is claimed. Existing broader
historical test limitations are retained. No additional application changes were
identified on this re-review.

The accepted post-fix impact dispositions are recorded in
`.maintenance/step6-postfix-review.json`. The post-fix rebuild and all-route smoke passed; baseline accepted at
2026-11-16T23:39:13.192Z. Headless Chrome produced 12 screenshots at 1600×1100
and four at 900×1000 in both themes. Direct inspection of the recovery flow,
inherited-pipe evidence and narrow workspace-freshness evidence confirmed readable
labels, current source excerpts and recorded execution provenance. Temporary
logs/screenshots are `/tmp/kankuro-step6-final-*`. Final application re-review: PASS;
no further required changes, no environment blockers and no `review_3.md` created.
No commit was made.

## Refresh for independent-review fixes

This snapshot follows the additional findings in `ireview.md` and their Executor
fixes. It supersedes earlier source freshness and center execution records, not
that review's approval status. **Independent implementation re-review is pending.**
The earlier planner PASS above describes a prior worktree and does not approve
these new changes or close the independent review.

Re-extracted the current cache/process/header code. Explanations now distinguish
navigation suspension (detached same-dashboard/session content cache plus operation
cancellation) from scope/selection invalidation, describe Unix-owned Git process
groups for cancellation/output limits, state the non-Unix direct-process fallback,
and describe width-aware time/kind headers in the last two content rows.

Read six new regression tests and refreshed all current center source hashes and
excerpt ranges. Independently passed:

```text
go test -json ./internal/api ./internal/session ./internal/app ./internal/ui/components -count=1
```

The 34 center evidence records have actual per-test pass events, commands, timestamps
and the prepared source fingerprint, retained in
`.maintenance/step6-ireview-verification.json`. These checks support the stated
assertion limits; they do not constitute the independent final code review.
No new native-model/live-terminal E2E run or statement profile was collected.
Historical broader execution/coverage/capture provenance and the extractor's
method-name-only interface caveat remain explicit.

Reference validation, rebuild and all-route smoke passed; baseline accepted at
2026-11-16T23:56:20.811Z. After activation restart, the accepted source and content
hashes still matched the checkout and all 34 center evidence hashes matched.
The all-route smoke was rerun successfully. Headless Chrome recreated 14
screenshots at 1600×1100 and four at 900×1000 in both themes. Direct inspection
of the cache diagram, recovery flow, process-cleanup evidence and narrow
header/navigation evidence found readable content and current source/results.
Reviewed impacts are in `.maintenance/step6-ireview-refresh.json`; current
logs/screenshots use `/tmp/kankuro-step6-ireview-*`. No application code or skill
tooling was changed, and no commit was made. Independent code approval remains
with the Reviewer.

## PNG puppet artwork

- Refreshed the guide for the PNG implementation at source snapshot `8b0f551` on
  `sendmsg` base `580ad4a`. The update covers source sync, saved IDs, the
  32×32 raster cache, independent terminal box bounds, and transparent cells
  composited over the card background.
- The model-free `TestPNGPuppetJourney` passed with the supplied fixture and
  recorded eight captures at 120×40 and 80×24. The compact editor and session
  captures establish selection and layout behavior within their visible bounds.
- The Go statement coverage run completed with 11,664 of 15,278 statements
  covered (76.35%). PNG terminal evidence is recorded separately from coverage.

## Larger puppet portraits

- Source snapshot `99652dc` applies the bigger-puppets change to PNG-support
  base `5dd3fb7`. The updated flows and tests cover 16×8 terminal artwork,
  independent compact bounds, and the full editor portrait during Face Style
  focus changes.
- The package-local Go coverage run passed with 11,757 of 15,366 statements
  covered (76.51%). `go vet ./...`, `TestPNGPuppetJourney` and
  `TestCardEditorHeightJourney` passed, as did `TestDuplicateSkillLabelsJourney`.
  The terminal journeys use
  isolated configuration and no live model.
- The PNG journey recorded eight captures at 120×40 and 80×24. The yellow
  artwork is the synthetic fixture. Text width, expanded cards, whole
  session-header text and Face Style focus are covered by Go assertions.

## Adaptive card capability labels

- The card layout, overflow summary, selection and pagination assertions
  passed on the updated working tree. Coverage measured 11,764 of 15,387
  statements (76.45%). `go vet ./...`, diff-scoped lint and the PNG,
  editor height and duplicate-skill terminal journeys also passed.
- A model-free capture with eight skills and seven personas shows nine
  labels and +6 at 120×40, and three labels and +12 at 100×24.
  The Tests tab links the capture and the independent component assertions.
