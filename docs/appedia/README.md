# KANKURO Appedia

Open [index.html](index.html) directly in a browser. The guide covers
[puppet source sync](index.html#flow-png-source-sync),
[selection and preview](index.html#flow-png-select-puppet), and
[dashboard and session artwork](index.html#flow-png-display-puppet).
Text artwork supports sixteen display columns by eight rows. Expanded views
can show a 16×16 PNG in the same terminal space. The
[editor layout flow](index.html#flow-editor-layout) explains portrait sizing
and Face Style focus. The [Tests assessment](index.html#tests-png-puppets)
links the model-free PNG terminal captures and the text artwork assertions.

The [card layout flow](index.html#flow-card-pagination) explains how skill and
persona labels use the available rows beside the portrait. The [card tests](index.html#tests-card-pagination/card-capabilities)
show the 15-capability fixture in compact and expanded cards.

Follow [workspace selection](index.html#flow-launch-workspace-selection) for the
dashboard launch form. [MCP workspace discovery](index.html#flow-mcp-workspace-discovery)
shows which callers can list the global registry, and
[MCP workspace creation](index.html#flow-mcp-workspace-create) shows how ordered
IDs enter the initial launch. The Tests tab links the real MCP HTTP test that
discovers IDs unused by any card and launches with them.

The card editor loads and persists an optional effort beside Model. Follow
[the activation flow](index.html#flow-reasoning-effort-activation) to see how the
saved value becomes CLI arguments on launch, relaunch and switch. The Tests
tab includes the model-free terminal journey that saves and reopens a card.

The selected-session center keeps its session details and puppet above reports
or workspace information. The `flow-preview` URL opens the current report-center
flow. The startup flow shows puppet sync completing before the UI reads registry
data and explains how a missing source becomes a startup warning. The center flows
cover report-only notifications, timestamp fitting and isolated Git status,
including repositories with split indexes.

The Tests tab links inspected assertions and recorded runs. Historical coverage
and terminal captures keep their original provenance. Live model recall, the
combined all-failure terminal recovery journey, and non-Linux terminal behavior
remain open.

The [duplicate skill labels flow](index.html#flow-duplicate-skill-labels) shows
how the editor formats source provenance and preserves skill IDs. The
[Tests assessment](index.html#tests-duplicate-skill-labels) includes real editor
captures at 120×40 and 80×24 and the recorded model-free run.

## Updating the snapshot

Edit `data/content.js` for explanations, flows and assessments. Run the
create-appedia `appedia.mjs` workflow with `--action prepare --repo . --out docs/appedia`, review
the generated impact report, then build with `--action rebuild --repo . --out docs/appedia` and
accept with `--action finalize --repo . --out docs/appedia --jsdom <installation>`. Use
`--test-evidence <snapshot>` on rebuild and finalize to retain curated terminal
captures and bind current execution results to their source endpoint.

Architecture diagrams, the source model and `data/content-index.json` are
generated. Native model E2E runs require the approval described in
[tests/e2e/AGENTS.md](../../tests/e2e/AGENTS.md).
