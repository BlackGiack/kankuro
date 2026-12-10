window.APPEDIA_CONTENT = {
  "app": "KANKURO",
  "title": "Kankuro Appedia",
  "tagline": "A human dashboard and local MCP control plane for agent sessions",
  "language": "go",
  "rulesSource": "project.md §6",
  "tasksSource": "project.md §10",
  "externals": {
    "user": [
      "You",
      "keyboard"
    ],
    "tea": [
      "Bubble Tea",
      "UI loop"
    ],
    "pty": [
      "Agent process",
      "in a PTY"
    ],
    "disk": [
      "Disk",
      "~/.config/kankuro"
    ],
    "cmd": [
      "Command",
      "any tea.Cmd"
    ],
    "files": [
      "Workspace files",
      "source trees, copies and manifest"
    ],
    "process": [
      "External application",
      "Configured IDE or terminal"
    ],
    "orchestrator": [
      "Orchestrator",
      "an ordinary CLI session"
    ],
    "agent": [
      "Recipient agent",
      "reports through MCP"
    ],
    "trust": [
      "CLI user config",
      "Codex TOML / Claude JSON"
    ],
    "registry": [
      "Workspace registry",
      "Registered IDs, names and paths"
    ],
    "client": [
      "MCP caller",
      "Live Dashboard Control"
    ],
    "action": [
      "Session action",
      "Launch, relaunch, switch, or delete"
    ],
    "settings": [
      "CLI settings",
      "User configuration"
    ],
    "manifest": [
      "Deletion manifest",
      "Card or dashboard intent"
    ],
    "clock": [
      "Clock",
      "wall and elapsed time"
    ],
    "puppet-screen": [
      "Terminal",
      "Colored character cells"
    ]
  },
  "flowKinds": {
    "cmd": [
      "⟳ Command",
      "Bubble Tea runs it on its own goroutine"
    ],
    "go": [
      "⟳ Goroutine",
      "starts goroutines"
    ],
    "msg": [
      "Message",
      "comes back through Bubble Tea's Update"
    ]
  },
  "snapshot": "Larger puppets and adaptive card capability labels",
  "pitch": "Organize agent configurations and sessions into independent dashboards. Share selected cards across dashboards while keeping each session, workspace identity and conversation binding in its creation dashboard.",
  "pitch2": "Bubble Tea uses independent application contracts through focused capabilities. The application service owns membership and operations. The center keeps the selected-session header above authored reports or bounded workspace information. Raw terminal output is available through the human attachment. Schedule dashboard prompts and follow their shared delivery path with MCP messages.",
  "concepts": [
    [
      "Dashboard",
      "Persistent ID, name and description owning sessions and card creation.",
      "config.Dashboard"
    ],
    [
      "ID card",
      "Saved agent template for the CLI, model, optional reasoning effort, workspace and capabilities.",
      "config.IDCard"
    ],
    [
      "Session",
      "Immutable dashboard membership, workspace identity and per-card native bindings.",
      "session.Session"
    ],
    [
      "Activation",
      "One process generation, deployed credential and message startup gate.",
      "session.Snapshot"
    ],
    [
      "Scoped service",
      "Common membership policy for human UI and authenticated MCP.",
      "api.Service"
    ],
    [
      "Recurring schedule",
      "An interval and next deadline owned by a session. The scheduler resolves the active process when the deadline arrives.",
      "session.RecurringSchedule"
    ],
    [
      "Conversation binding",
      "Saved native CLI conversation within one session and card.",
      "session.ConversationBinding"
    ],
    [
      "Message and reply",
      "Pinned task delivery, correlated reports and durable wake-ups to the original sender.",
      "session.MessageRecord"
    ],
    [
      "Deletion manifest",
      "Durable cascade effects and cleanup checkpoints for retry.",
      "config.DashboardDeletion"
    ]
  ],
  "path": [
    [
      "See the package boundaries and common UI/MCP service.",
      "map"
    ],
    [
      "Open a dashboard and return safely to the list.",
      "flow-navigation"
    ],
    [
      "Trace scoped launch through publication, confirmed naming and session-focus restoration.",
      "flow-launch"
    ],
    [
      "Trace dashboard scheduling and the shared prompt queue.",
      "flow-message-compose"
    ],
    [
      "See why MCP scope follows the caller session.",
      "flow-caller-scope"
    ],
    [
      "Follow reports from persistence to an automatic orchestrator wake-up.",
      "flow-reports"
    ],
    [
      "Read the invariants before changing lifecycle or recovery.",
      "rules"
    ]
  ],
  "map": {
    "extraEdges": [
      [
        "mcp",
        "api",
        "MCP tools"
      ],
      [
        "session",
        "pty",
        "spawn / input"
      ],
      [
        "driver",
        "disk",
        "MCP config / trust"
      ],
      [
        "ui",
        "contracts",
        "focused contracts"
      ]
    ],
    "flowEdges": [
      [
        "root",
        "mcp",
        "start endpoint"
      ],
      [
        "mcp",
        "api",
        "authenticated operations"
      ],
      [
        "api",
        "session",
        "shared lifecycle"
      ],
      [
        "session",
        "driver",
        "spawn / submit"
      ],
      [
        "driver",
        "pty",
        "PTY input"
      ],
      [
        "session",
        "disk",
        "records / reports"
      ],
      [
        "ui",
        "api",
        "capability calls"
      ]
    ],
    "viewBox": [
      0,
      0,
      1200,
      1010
    ],
    "nodes": {
      "root": [
        580,
        80
      ],
      "testenv": [
        1040,
        80
      ],
      "mcp": [
        810,
        220
      ],
      "api": [
        810,
        360
      ],
      "views": [
        120,
        360
      ],
      "messages": [
        580,
        500
      ],
      "session": [
        810,
        500
      ],
      "components": [
        120,
        500
      ],
      "driver": [
        1040,
        640
      ],
      "config": [
        580,
        640
      ],
      "fsutil": [
        810,
        780
      ],
      "ascii": [
        120,
        780
      ],
      "characters": [
        350,
        780
      ],
      "component": [
        120,
        640
      ],
      "styles": [
        350,
        640
      ],
      "uitest": [
        1040,
        780
      ],
      "tea": [
        120,
        220
      ],
      "pty": [
        1040,
        500
      ],
      "disk": [
        580,
        780
      ],
      "configstartup": [
        580,
        220
      ],
      "contracts": [
        1040,
        360
      ],
      "models": [
        350,
        500
      ],
      "ui": [
        350,
        220
      ],
      "terminal": [
        350,
        360
      ],
      "artwork": [
        350,
        920
      ]
    }
  },
  "packages": {
    "views": {
      "label": "Terminal views",
      "sub": "forms, lists and modals",
      "role": "Owns terminal screens and their interaction state. The dashboard preserves launch focus through refreshed naming, filters and session-list rebuilds, and hosts the existing-session rename dialog. The launch form and card editor share workspace rows and pickers. The card editor labels same-name skills with their source folders. The card editor frames the draft, places the selected puppet in a compact photo box and keeps the focused field visible during resize. The dashboard offers duplication for an inspectable card and keeps the existing key hints at minimum width. Lowercase m opens the composer for a live session. Uppercase M opens the MCP server list. The selector and photo preview fit image artwork to their own boxes.",
      "files": {
        "dashboard.go": "Three panes, keys, search, launch-focus reconciliation and existing-session rename modal with pending-save/error handling",
        "card_editor.go": "card fields, one key switch, focused sub workspace clearing, source shortcuts, skills filter",
        "mcp_form.go": "Create/edit form; overlays visible fields to preserve loaded metadata",
        "source_manager.go": "source directories per registry",
        "settings.go": "Independent IDE/terminal command inputs, focus, save/cancel and bounded rendering",
        "session_launcher.go": "Workspace confirmation, scoped cancellation, naming, and attach handoff",
        "agent_switch.go": "pick a card for a terminated session",
        "workspace_picker_modal.go": "single/multiple selection, provisional checks, missing IDs",
        "puppet_selector_modal.go": "modal: choose a puppet",
        "agentsmd_editor_modal.go": "modal: AGENTS.md content or path",
        "constants.go": "MinTerminalWidth/Height, CoordinatorRows",
        "source_type.go": "per-registry labels",
        "dashboard_list.go": "list-first navigation, forms and delete/retry controls",
        "mcp_manager.go": "Global MCP list, stable selection, protected built-in handling and scoped delete confirmation",
        "workspace_fields.go": "Shared workspace rows, selection summaries, and picker state for editing and launch",
        "message_composer.go": "prompt text, timing choices and confirmation"
      },
      "notes": [
        "The entry screen is the dashboard list. Escape cancels a dialog or stays on the list; q quits there.",
        "Delete/Backspace resumes an incomplete dashboard deletion; Enter inspects its status.",
        "Select an existing session and press e to rename; Enter saves and Esc cancels before submission. Pending saves block repeated submit/dismissal; errors retain the draft for retry.",
        "After launching a card, the sessions pane selects the created session. A confirmed name is reconciled against fresh session data; only a filter hiding the target is cleared.",
        "MCPManager reuses SourceList and Modal; the coordinator owns scoped navigation and off-loop registry mutations.",
        "The dashboard keeps the card page count in the title row so the list body can show every complete card that fits.",
        "Settings owns a read-only inventory viewport and an edit draft. Managers return with a visit-scoped Back message.",
        "The puppet selector and editor photo budget artwork separately from labels, input fields and controls."
      ],
      "rules": [],
      "key": [
        "DashboardList",
        "Dashboard",
        "CardEditor",
        "MessageComposer"
      ],
      "sources": {
        "refs": [
          "views.CardEditor.Draft",
          "views.CardEditor.Reset",
          "views.CardEditor.LoadEditor",
          "views.CardEditor.SetDashboardContext",
          "views.CardEditor.SetChoices",
          "views.CardEditor.SetSettings",
          "views.CardEditor.Update",
          "views.CardEditor.fieldBlocks",
          "views.CardEditor.handleCtrlE",
          "views.CardEditor.handleSpace",
          "views.CardEditor.renderDashboardControlLine",
          "views.CardEditor.renderSharedLine",
          "views.CardEditor.renderTmpWorkspaceLine",
          "views.CardEditor.renderWorkspaceLine",
          "views.CardEditor.visibleFocusOrder",
          "views.ConversationChoiceView.RefreshContext",
          "views.ConversationChoiceView.SelectedOption",
          "views.ConversationChoiceView.Update",
          "views.Dashboard.SetDashboardName",
          "views.Dashboard.SetDashboardScope",
          "views.Dashboard.SetInventory",
          "views.Dashboard.SetSize",
          "views.Dashboard.ShowCardDeletionImpact",
          "views.Dashboard.Update",
          "views.Dashboard.View",
          "views.Dashboard.footerText",
          "views.Dashboard.handleDeleteCard",
          "views.Dashboard.handleEdit",
          "views.Dashboard.handleEnter",
          "views.Dashboard.handleKey",
          "views.Dashboard.handleSessionEnter",
          "views.Dashboard.handleSwitch",
          "views.Dashboard.renderBase",
          "views.Dashboard.renderCenterPane",
          "views.Dashboard.updateCardImpact",
          "views.DashboardCallbacks",
          "views.DashboardList.Init",
          "views.DashboardList.SetDashboards",
          "views.DashboardList.SetSize",
          "views.DashboardList.Update",
          "views.DashboardList.View",
          "views.DashboardList.confirmDeletion",
          "views.DashboardList.openForm",
          "views.DashboardList.renderPage",
          "views.DashboardList.retryDeletion",
          "views.DashboardList.selected",
          "views.DashboardList.updateConfirmation",
          "views.DashboardList.updateForm",
          "views.NewDashboardList",
          "views.SessionLauncher.Reset",
          "views.SessionLauncher.SetNameResult",
          "views.SessionLauncher.handleNameSubmit",
          "views.SettingsView.TerminalInput",
          "views.SettingsView.renderDisplay",
          "views.SettingsView.renderEdit",
          "views.WorkspacePickerModal.SetExcludedID",
          "views.WorkspacePickerModal.SetSelectedID",
          "views.WorkspacePickerModal.SetSelectedIDs",
          "views.WorkspacePickerModal.View",
          "views.WorkspacePickerModal.restoreSingleSelection",
          "views.WorkspacePickerModal.title",
          "views.dashboardItem.Description",
          "views.dashboardItem.FilterValue",
          "views.dashboardItem.Title",
          "views.editorKeyIdentity",
          "views.focusTargetTable",
          "views.workspaceItem.Title",
          "views.NewDashboard",
          "views.dashboardModalInputWidth",
          "views.Dashboard.CompleteRename",
          "views.Dashboard.updateRename",
          "views.Dashboard.closeRename",
          "views.SessionLauncher",
          "views.workspaceFields"
        ]
      }
    },
    "messages": {
      "label": "UI messages",
      "sub": "scoped async results",
      "role": "Defines scoped launch, naming and refresh events; refresh messages carry a session epoch so pre-mutation snapshots can be rejected.",
      "files": {
        "messages.go": "UI intents and scoped contract results"
      },
      "notes": [
        "DataLoadedMsg is always a full snapshot; partial updates get their own type. Session snapshots carry the mutation epoch captured when their read started.",
        "DashboardSessionRenamedMsg is separate from launcher naming: successful rename refreshes without attaching, and includes captured dashboard, generation and target identity.",
        "Settings inventory and manager navigation carry the scope captured by the originating screen."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": [
          "messages.ScopedActionFinishedMsg",
          "messages.DashboardSessionRenamedMsg"
        ]
      }
    },
    "session": {
      "label": "Sessions",
      "sub": "process and workspace owner",
      "role": "Owns processes, activation, saved workspace identity and message history. Tracks temporary workspace trust by driver identifier and retains cleanup checkpoints while deletion can replay. The message store owns recurring definitions and process-wide prompt ordering. Lifecycle admission pins every queued message to a live process.",
      "files": {
        "manager.go": "Manager, Session, Snapshot",
        "lifecycle.go": "Launch, Relaunch, SwitchAgent, Kill, Remove, Shutdown",
        "watch.go": "status polling every 2 s",
        "io.go": "output tracking and scrollback",
        "attach.go": "AttachHandle and the locked input writer",
        "storage.go": "session JSON, atomic",
        "workspace.go": "temporary workspace copies",
        "ide_launcher.go": "shared workspace-command parsing, startup and reaping",
        "sub_workspaces.go": "source resolution, ownership manifest, copy staging/publication, rollback",
        "workspace_launcher.go": "Shared path resolution, placeholder replacement, direct process spawn and asynchronous reaping",
        "conversation.go": "activation credentials and native conversation reports",
        "messaging.go": "atomic reports, child intents and delivery evidence",
        "card_references.go": "pending card reference and deletion guard",
        "startup.go": "startup policy and unpublished-process teardown",
        "message_notifications.go": "pending snapshots, attempt updates and exact-target reservation"
      },
      "notes": [
        "A Kankuro session persists across card changes; each process activation has a fresh credential and generation.",
        "Human attachment is immediate after spawn; only MCP message admission waits ten seconds.",
        "Temporary-workspace deletion removes exact Codex/Claude trust grants before deleting the record; cleanup failure retains the session for retry."
      ],
      "rules": [
        "8",
        "11",
        "13",
        "16",
        "17",
        "18",
        "25",
        "26",
        "27"
      ],
      "key": [
        "Manager",
        "Session",
        "Data",
        "CardReferenceImpact",
        "MessageReply",
        "ReplyNotification",
        "RecurringSchedule"
      ],
      "sources": {
        "refs": [
          "session.Data.restore",
          "session.Manager.AttachChecked",
          "session.Manager.CancelDashboardAdmissions",
          "session.Manager.CancelPendingCardReferences",
          "session.Manager.CardReferences",
          "session.Manager.List",
          "session.Manager.PublishMessageAdmission",
          "session.Manager.RegisterConversation",
          "session.Manager.RelaunchWithChoiceCheckedContext",
          "session.Manager.RemoveResidual",
          "session.Manager.ReserveCardDeletion",
          "session.Manager.ReserveCardReferenceForDashboardWithCancel",
          "session.Manager.ReserveDashboardDeletion",
          "session.Manager.SetNameDetailedChecked",
          "session.Manager.ShutdownStarted",
          "session.Manager.SubmitMessage",
          "session.Manager.TemporaryWorkspaceRoot",
          "session.Manager.WaitCardReferences",
          "session.Manager.WaitDashboardAdmissions",
          "session.Manager.WithAdmissionSnapshot",
          "session.Manager.WithCardReferencesAndSnapshot",
          "session.Manager.activationAuthorityLocked",
          "session.Manager.bindPendingWorkspace",
          "session.Manager.cardReferencesLocked",
          "session.Manager.cleanupNewTemporaryWorkspace",
          "session.Manager.listLocked",
          "session.Manager.notifyCardReferencesLocked",
          "session.Manager.publishActivationLocked",
          "session.Manager.reserveCardReference",
          "session.Manager.resolveWorkspacePath",
          "session.Manager.validateReportedConversationLocked",
          "session.MessageStore.Recover",
          "session.MessageStore.createIntent",
          "session.MessageStore.evictLocked",
          "session.NewManager",
          "session.Session.data",
          "session.Session.snapshot",
          "session.SplitCommand",
          "session.activationEnv",
          "session.addConversationBinding",
          "session.loadSessions",
          "session.preparedSubWorkspaceDescriptors",
          "session.saveSession",
          "session.syncActivationMCPConfig",
          "session.updateSessionOutputState",
          "session.validateConversationChoice",
          "session.activationArgs",
          "session.Manager.prepareSubWorkspacesSnapshot"
        ]
      }
    },
    "components": {
      "label": "UI components",
      "sub": "lists, text and center",
      "role": "Reusable terminal widgets; deleted-card sessions remain visible with an explanatory description. The Skills list reuses fitted labels until its items or width change. Capability lists provide their own selections, filtering and cursor windows for the editor’s responsive columns. The center uses the agent card name in a report header and adapts to narrow panes. The PNG renderer pairs pixel rows into Unicode half-blocks. On cards, transparent cells explicitly carry the card background.",
      "files": {
        "card_list.go": "Render ID cards, size pages from available rows and keep selection valid",
        "session_list.go": "sessions pane list",
        "capability_list.go": "checklists, search and selected-only filtering, cursor normalization",
        "source_list.go": "source directories list",
        "modal.go": "Modal and ModalState",
        "text.go": "DisplayText, TruncateHead, TruncateTail",
        "renderer.go": "puppet rendering",
        "filter.go": "generic search",
        "source_item.go": "source list items",
        "constants.go": "layout constants",
        "session_center.go": "Bounded report and workspace presentation"
      },
      "notes": [
        "Fit by display width, never bytes. Clip art, never wrap it (rule 9).",
        "Selected-only mode changes visible items, not the full item collection or selection map. Normalize the cursor after registry and selection changes.",
        "SourceList retains source-manager defaults while providing configurable labels and bounded MCP-list rendering.",
        "Extractor caveat: implements arrows use method-name matching. SessionCenter.SetData(SessionCenterData) does not satisfy messages.DataReceiver.SetData(DataLoadedMsg); that inferred arrow is false. Open source signatures for authority.",
        "CardList chooses seven-row compact cards or ten-row expanded cards at zero spacing and reports its current page to the dashboard.",
        "Dashboard cards and the session header fit artwork up to sixteen columns by eight terminal rows while reserving room for metadata.",
        "Agent cards pack skill and persona labels to the width beside the portrait and use the rows below the name, driver, and separator."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": [
          "components.CapabilityList.Deselect",
          "components.CapabilityList.Select",
          "components.CapabilityList.SelectedOnly",
          "components.CapabilityList.SetCursor",
          "components.CapabilityList.SetSelected",
          "components.CapabilityList.Toggle",
          "components.CapabilityList.normalizeCursor",
          "components.DisplayText",
          "components.Filter",
          "components.SessionList.refreshItems",
          "components.SessionListItem.Description",
          "components.centerSafeText",
          "components.TruncateHead",
          "components.cardDelegate.Render",
          "components.SessionCenter.View",
          "components.ClampToSize",
          "components.SessionCenter.View",
          "components.NewCardList",
          "components.CardList.Pages",
          "components.CardList.refreshItems"
        ]
      }
    },
    "component": {
      "label": "View interface",
      "sub": "layout contract",
      "role": "Provides the common terminal component contract and sizing state.",
      "files": {
        "component.go": "Base, Model"
      },
      "notes": [],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "styles": {
      "label": "Terminal theme",
      "sub": "colours and spacing",
      "role": "Defines shared terminal styling without domain state. ReportHeaderStyle uses the shared highlight foreground.",
      "files": {
        "styles.go": "colours and styles"
      },
      "notes": [],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "driver": {
      "label": "CLI drivers",
      "sub": "trust, PTY and deployment",
      "role": "Owns CLI arguments, workspace trust settings, managed deployment directories and serialized PTY submission. Each driver handles its own native resume and trust formats. Dashboard prompts carry user text. MCP prompts and report notifications use correlated headers.",
      "files": {
        "driver.go": "typed prompt formatting and serialized PTY input",
        "registry.go": "name → constructor",
        "trust.go": "exact workspace trust preparation and removal",
        "mcp_config.go": "atomic selected-server config and credential-matched cleanup"
      },
      "notes": [
        "Codex and Claude send text, wait 500 ms, then write Enter. Submitted bytes do not prove processing.",
        "Trust edits preserve configuration structurally, with atomic writes and a process-local update lock."
      ],
      "rules": [
        "12",
        "13",
        "16",
        "27",
        "28"
      ],
      "key": [
        "PromptEnvelope"
      ],
      "sources": {
        "refs": [
          "driver.ClaudeCodeDriver.SubmitPrompt",
          "driver.CodexCLIDriver.SubmitPrompt",
          "driver.GenericCLIDriver.PrepareWorkspace",
          "driver.GenericCLIDriver.submitPromptBytes",
          "driver.MCPConfigPath",
          "driver.ValidatePrompt",
          "driver.classifySubmission",
          "driver.trustJSONObject",
          "driver.updateClaudeTrust",
          "driver.updateCodexTrust",
          "driver.writeInstructionFile",
          "driver.writePromptPhases",
          "driver.AgentDriver",
          "driver.AntigravityCLIDriver",
          "driver.NewAntigravityCLIDriver"
        ]
      }
    },
    "ascii": {
      "label": "ASCII rendering",
      "sub": "terminal canvas",
      "role": "Supplies the canvas and drawing primitives used by puppet rendering.",
      "files": {
        "canvas.go": "bounded cell/text drawing surface",
        "shape.go": "Shape interface",
        "options.go": "style configuration"
      },
      "notes": [],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "characters": {
      "label": "Puppet artwork",
      "sub": "faces and characters",
      "role": "Defines built-in faces and puppet art; unchanged by dashboard membership.",
      "files": {
        "puppet.go": "built-in puppets",
        "face.go": "agent faces",
        "text_puppet.go": "user puppets"
      },
      "notes": [
        "Faces have fixed 5×1 bounds; fixed-text puppets derive bounds from their first line and line count."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "config": {
      "label": "Configuration",
      "sub": "registries and recovery",
      "role": "Persists dashboards, owned/shared cards, tombstones and deletion manifests atomically; capability and workspace registries remain global. The puppet registry accepts .puppet and .png files. Config retains up to 32×32 samples (4 KiB of packed pixels per image).",
      "files": {
        "repository.go": "FileRepository, interfaces, settings",
        "storage.go": "WriteAtomic, Fingerprint",
        "types.go": "IDCard, Workspace, Skill, Persona, MCPServer, Puppet, AppSettings",
        "id_cards.go": "cards",
        "skills.go": "skills",
        "personas.go": "personas",
        "mcps.go": "MCP servers",
        "workspaces.go": "workspaces",
        "skill_sources.go": "skill sources",
        "persona_sources.go": "persona sources",
        "puppet_sources.go": "puppet sources",
        "sync.go": "scanning source dirs",
        "builtins.go": "built-in metadata and startup-injected skill content",
        "validation.go": "card validation",
        "validation_helpers.go": "validation helpers",
        "errors.go": "SyncFailedError"
      },
      "notes": [
        "Cards select Kankuro MCP and opt into Dashboard Control separately. The permission is captured at activation.",
        "Cards retain creation ownership and an explicit shared flag. Tombstones retain deleted identities without executable configuration.",
        "File fingerprints include the four source-definition files as well as derived registry files.",
        "Text puppet sources normalize display characters and keep up to sixteen display columns by eight rows."
      ],
      "rules": [],
      "key": [
        "Dashboard",
        "IDCard",
        "CardTombstone",
        "DashboardDeletion"
      ],
      "sources": {
        "refs": [
          "config.BuiltinMCPs",
          "config.BuiltinSkills",
          "config.FileRepository.BeginCardDeletion",
          "config.FileRepository.BeginCardDeletionWithPending",
          "config.FileRepository.BeginDashboardDeletion",
          "config.FileRepository.CreateDashboard",
          "config.FileRepository.CreateIDCard",
          "config.FileRepository.FinalizeDashboardDeletion",
          "config.FileRepository.FinishCardDeletion",
          "config.FileRepository.GetAppSettings",
          "config.FileRepository.ListCardTombstones",
          "config.FileRepository.ListDashboardDeletions",
          "config.FileRepository.ListDashboardTombstones",
          "config.FileRepository.ListDashboards",
          "config.FileRepository.LoadIDCardsFile",
          "config.FileRepository.SaveCardDeletionPending",
          "config.FileRepository.SaveDashboardDeletion",
          "config.FileRepository.UpdateDashboardDetails",
          "config.FileRepository.UpdateIDCard",
          "config.FileRepository.WriteIDCardsFile",
          "config.FileRepository.checkCardNotTombstonedLocked",
          "config.FileRepository.listDashboardDeletionsLocked",
          "config.FileRepository.loadCardTombstonesLocked",
          "config.FileRepository.loadDashboardTombstonesLocked",
          "config.FileRepository.loadDashboardsLocked",
          "config.FileRepository.retainDashboardTombstoneLocked",
          "config.FileRepository.writeDashboardDeletionLocked",
          "config.GetBuiltinSkillContent",
          "config.NewFileRepository",
          "config.OpenExistingFileRepository",
          "config.ResolveDirectory",
          "config.dashboardDeletionFilename",
          "config.registryFiles",
          "config.validTemporaryIdentity",
          "config.validateCardMembershipFormat",
          "config.validateDashboard",
          "config.validateDashboardDeletion",
          "config.validateNewCardPending",
          "config.IDCard"
        ]
      }
    },
    "fsutil": {
      "label": "Atomic file writes",
      "sub": "shared storage primitive",
      "role": "Writes restrictive temporary files, syncs and renames them for configuration, session and migration durability.",
      "files": {
        "atomic.go": "WriteFileAtomic"
      },
      "notes": [
        "A crash leaves at worst a .<name>.<rand>.tmp file, which loaders ignore."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "root": {
      "label": "Kankuro",
      "sub": "application startup",
      "role": "Acquires the configuration-root lock, validates startup, shares one scoped service between MCP and the dashboard-list TUI, and coordinates shutdown. The root starts the message scheduler with the operation runner and joins the scheduler first on shutdown.",
      "files": {
        "main.go": "embed, config injection, flags, wiring, signals, shutdown"
      },
      "notes": [
        "The endpoint starts before agents can launch. On exit the operation runner stops, sessions terminate, then the MCP endpoint closes."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": [
          "root.run"
        ]
      }
    },
    "uitest": {
      "label": "UI assertions",
      "sub": "test helpers",
      "test": true,
      "role": "Checks rendered terminal bounds and visual structure in view tests.",
      "files": {
        "shape.go": "AssertExactRect, AssertWithin, Region, AdversarialNames"
      },
      "notes": [
        "Shape tests check fit; position tests check that elements stay put. A list-like component needs both."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "testenv": {
      "label": "Test isolation",
      "sub": "temporary-root guard",
      "test": true,
      "role": "Isolates test files and checks that session/app/API suites leave no temporary data behind.",
      "files": {
        "testenv.go": "Run(m, name)"
      },
      "notes": [
        "Session-launching tests build managers with newTestManager, which registers a Shutdown cleanup."
      ],
      "rules": [],
      "key": [],
      "sources": {
        "refs": []
      }
    },
    "tea": {
      "label": "Bubble Tea",
      "sub": "UI loop library",
      "ext": true,
      "role": "charm.land/bubbletea/v2. Runs Update(msg) and View() on one goroutine, and every tea.Cmd on its own goroutine, feeding the result back as a message.",
      "files": {},
      "notes": [
        "That last fact is what rule 1 is about."
      ],
      "rules": [],
      "key": []
    },
    "pty": {
      "label": "Agent CLI",
      "sub": "in a PTY",
      "ext": true,
      "role": "The agent process (claude or any CLI), started with creack/pty in its own session and process group.",
      "files": {},
      "notes": [],
      "rules": [],
      "key": []
    },
    "disk": {
      "label": "~/.config/kankuro",
      "sub": "YAML + JSON",
      "ext": true,
      "role": "Stores configuration YAML and session JSON. Session working directories also hold tmp/<sub workspace basename> copies and .kankuro/sub-workspaces.json ownership metadata.",
      "files": {},
      "notes": [],
      "rules": [],
      "key": []
    },
    "api": {
      "label": "Application service",
      "sub": "membership and operations",
      "role": "Coordinates scoped session operations, messaging and recoverable card and dashboard deletion. Cascades preserve temporary trust checkpoints across progress writes and overlapping retries. Card duplication shares the editor visibility check and projects a writable new-card draft. Workspace inspection reports tracked Git changes for the selected session. The scheduler owns timing and queues each due dashboard prompt through the existing runner. MCP sends enter the runner as immediate, activation-scoped operations. Puppet choices carry detached pixel samples in editor and inventory reads.",
      "key": [
        "Service",
        "membershipInventory",
        "persistedDashboardScope",
        "OperationRunner",
        "preparedDelivery",
        "MessageScheduler"
      ],
      "files": {
        "service.go": "shared lifecycle, discovery and inspection",
        "operations.go": "bounded execution, authorization and cancellation",
        "messaging.go": "prepared delivery hooks and message/report APIs",
        "membership.go": "scoped human operations and admission",
        "persisted_scope.go": "authenticated caller membership",
        "card_confirmation.go": "owner confirmation and foreign impact",
        "dashboard_deletion.go": "checkpointed cascading cleanup",
        "notifications.go": "owned dispatcher, retry scheduling and report authority",
        "center_process_unix.go": "Owned Git process-group cancellation",
        "center_process_other.go": "Non-Unix direct process fallback",
        "human_messaging.go": "prepare a dashboard prompt and emit delivery feedback",
        "message_scheduler.go": "one-shot timing, recurring recovery and dispatch"
      },
      "rules": [
        "14",
        "15",
        "17",
        "25",
        "26",
        "27"
      ],
      "sources": {
        "refs": [
          "api.New",
          "api.Service.AttachInDashboard",
          "api.Service.CheckSessionInDashboard",
          "api.Service.ConfirmCardDeletion",
          "api.Service.ConfirmDashboardDeletion",
          "api.Service.CreateEditorCard",
          "api.Service.CreateDashboard",
          "api.Service.GetDashboardDeletion",
          "api.Service.GetMessage",
          "api.Service.GetSession",
          "api.Service.LaunchSession",
          "api.Service.ListDashboards",
          "api.Service.ListSessions",
          "api.Service.PreflightCardDeletion",
          "api.Service.PreflightDashboardDeletion",
          "api.Service.ReadDashboardOverview",
          "api.Service.RelaunchInDashboard",
          "api.Service.RemoveDashboardSession",
          "api.Service.RenameDashboardSession",
          "api.Service.ResolveCaller",
          "api.Service.RetryCardDeletion",
          "api.Service.RetryDashboardDeletion",
          "api.Service.StopDashboardSession",
          "api.Service.SwitchInDashboard",
          "api.Service.UpdateEditorCard",
          "api.Service.UpdateDashboardDetails",
          "api.Service.authorizeExistingOperation",
          "api.Service.availableDashboardCard",
          "api.Service.cardOwnedBy",
          "api.Service.cleanupCardPending",
          "api.Service.dashboardAlreadyDeleted",
          "api.Service.dashboardDeletion",
          "api.Service.deleteDashboardCard",
          "api.Service.deletedCardIDs",
          "api.Service.inspectionFromScopedSnapshot",
          "api.Service.launchDashboardWithIDEvidence",
          "api.Service.listCardTombstones",
          "api.Service.listCardsForCaller",
          "api.Service.loadMembershipInventory",
          "api.Service.prepareDashboardDeletion",
          "api.Service.removeDashboardSession",
          "api.Service.runDashboardDeletion",
          "api.Service.validateCardConfirmationLocked",
          "api.Service.validateDeletionInventory",
          "api.Service.validateDeletionOwner",
          "api.cardImpactDigest",
          "api.cardPendingCleanup",
          "api.dashboardImpactDigest",
          "api.hasForeignCardReferences",
          "api.inspectionFromSnapshot",
          "api.membershipInventory.activeDashboard",
          "api.membershipInventory.allowsCard",
          "api.membershipInventory.allowsSession",
          "api.membershipInventory.hasTombstone",
          "api.newMembershipInventory",
          "api.persistedDashboardScope.AllowsCard",
          "api.persistedDashboardScope.AllowsSession",
          "api.persistedDashboardScope.DashboardForSession",
          "api.persistedDashboardScope.SessionDashboard",
          "api.persistedDashboardScope.inventory",
          "api.persistedDashboardScope.validateScopeInventory",
          "api.sessionInDashboard",
          "api.sessionUsesCard",
          "api.cardValues",
          "api.applyCardChanges",
          "api.Service.ListWorkspaces",
          "api.Service.ReadLaunchPreparation",
          "api.Service.CreateSessionWithOptions"
        ]
      }
    },
    "mcp": {
      "label": "MCP transport",
      "sub": "loopback tools",
      "role": "Authenticated loopback tools. Report input and reply wrapper stay compatible; tool descriptions explain wake-ups and additive delivery status. Agents use list_workspaces to discover IDs for create_session. Tool rejections put their stable error payload in the result’s structured content with MCP Go SDK 1.9.",
      "key": [],
      "files": {
        "server.go": "registration, discovery, lifecycle and message tools"
      },
      "rules": [
        "14",
        "15",
        "25",
        "28"
      ],
      "sources": {
        "refs": [
          "mcp.addDiscoveryTools",
          "mcp.addLifecycleTools"
        ]
      }
    },
    "configstartup": {
      "label": "Config startup",
      "sub": "validation and root locking",
      "role": "Prepares configuration for safe startup: exclusive root locking, direct initialization of empty directories and validation of complete current-format records.",
      "key": [
        "Lock"
      ],
      "files": {
        "startup.go": "fresh initialization and current-format entry gate",
        "validate.go": "strict cross-record membership validation",
        "lock.go": "exclusive config-root process lock",
        "json.go": "reject malformed durable JSON"
      },
      "sources": {
        "refs": [
          "configstartup.AcquireLock",
          "configstartup.Lock.Close",
          "configstartup.PrepareStartup",
          "configstartup.ValidateLayout",
          "configstartup.jsonValue",
          "configstartup.validateJSON",
          "configstartup.validateLayoutHistory",
          "configstartup.validateLayoutSessions"
        ]
      }
    },
    "contracts": {
      "label": "api/contracts",
      "sub": "independent facts",
      "role": "Define independent application inputs, outcomes and resource contracts consumed by the frontend. No backend storage records or terminal presentation types. Skill options carry source provenance for editor display. Message requests capture the selected process and delivery mode. Message events carry a scoped result to the dashboard. PuppetRaster aliases the shared artwork.Raster value.",
      "files": {
        "center.go": "Reports, workspace entries and subscription contract",
        "inventory.go": "Dashboard/card/session focused summaries",
        "card_editor.go": "Editable values and revision changes",
        "messaging.go": "dashboard message request, result and event types"
      },
      "key": [
        "SessionReport",
        "ReportSubscription",
        "SessionWorkspaceResult",
        "DashboardInventory",
        "MessageRequest",
        "MessageEvent"
      ],
      "sources": {
        "refs": [
          "contracts.CardValues",
          "contracts.CardChanges"
        ]
      }
    },
    "models": {
      "label": "ui/models",
      "sub": "presentation data",
      "role": "Own display rows, local editor drafts and detached center presentation state. Application policy and persistence remain behind contracts. Session rows carry the process identity used by the composer. Puppet references resolve by exact ID before legacy name lookup.",
      "files": {
        "session_center.go": "Center state and deep-copy boundary"
      },
      "key": [
        "SessionCenterData",
        "SessionRow",
        "CardEditorDraft"
      ]
    },
    "ui": {
      "label": "UI coordinator",
      "sub": "Scoped command routing",
      "role": "Owns navigation, captured commands, request ordering, and selected-session resource ownership through consumer capability interfaces. The editor tracks the duplicate source for reload while using the standard create path. Composer visits scope async results. Delivery feedback reserves space within the dashboard height. The display-choice snapshot owns its copied puppet pixels.",
      "files": {
        "coordinator.go": "the Coordinator struct, Update, message routing",
        "navigation.go": "navigateTo (rule 2), initViews, resizeAll, broadcasts",
        "handlers.go": "Apply scoped async results",
        "refresh.go": "refresher: read commands, fingerprint check, tick",
        "session_actions.go": "Session actions, shared workspace-command lookup, IDE and terminal launch commands",
        "callbacks.go": "every view's callbacks",
        "attach.go": "Hands an owned attachment to the terminal command and processes the result",
        "size_guard.go": "below 80×24: notice, keys dropped",
        "app.go": "tea.Model wrapper",
        "dashboard_list.go": "dashboard inventory, scope-aware callbacks and cascade confirmation",
        "scoped_refresh.go": "captured scope, generation and fingerprint-aware commands",
        "center.go": "Center reads, detached navigation cache and recovery"
      },
      "notes": [
        "Commands capture dashboard ID, view generation, settings and session-data epoch before running off the coordinator goroutine.",
        "Successful launch and rename advance the epoch so delayed session snapshots cannot displace the selected target.",
        "Test-only adapters in export_test.go exercise the current scoped handlers.",
        "MCP forms have explicit return destinations. Manager commands carry dashboard/generation/visit identity; discarded unadmitted confirmations release pending state.",
        "The coordinator checks the active Settings visit, draft and request before routing inventory or manager commands."
      ],
      "rules": [],
      "key": [
        "Coordinator",
        "sessionActions",
        "refresher"
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.Init",
          "ui.Coordinator.agentSwitchCallbacks",
          "ui.Coordinator.cardEditorCallbacks",
          "ui.Coordinator.conversationChoiceCallbacks",
          "ui.Coordinator.dashboardCallbacks",
          "ui.Coordinator.dashboardListCallbacks",
          "ui.Coordinator.guardKey",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.handleConfigFingerprint",
          "ui.Coordinator.prepareConversation",
          "ui.Coordinator.handleDataLoaded",
          "ui.Coordinator.reconcileCenter",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.handleSessionsRefreshed",
          "ui.Coordinator.handleSpecialMessages",
          "ui.Coordinator.launchCard",
          "ui.Coordinator.launchIDE",
          "ui.Coordinator.launchTerminal",
          "ui.Coordinator.maybeRefreshConfig",
          "ui.Coordinator.reconcileCenter",
          "ui.Coordinator.mcpCallbacks",
          "ui.Coordinator.navigateTo",
          "ui.Coordinator.navigationCommand",
          "ui.Coordinator.refreshDashboardList",
          "ui.Coordinator.refreshDataSeeded",
          "ui.Coordinator.refreshSessions",
          "ui.Coordinator.requestAttach",
          "ui.Coordinator.requestRelaunch",
          "ui.Coordinator.requestSwitch",
          "ui.Coordinator.resizeAll",
          "ui.Coordinator.sessionLauncherCallbacks",
          "ui.Coordinator.settingsCallbacks",
          "ui.New",
          "ui.NewCoordinator",
          "ui.cardDeletionPreflightCommand",
          "ui.confirmCardDeletionCommand",
          "ui.convertViewType",
          "ui.dashboardDeletionStatus",
          "ui.dashboardDeletionSummary",
          "ui.dashboardListCommand",
          "ui.Coordinator.clearCenter",
          "ui.refresher.scopedConfigIfChanged",
          "ui.refresher.scopedFull",
          "ui.refresher.scopedSessions",
          "ui.retryCardDeletionCommand",
          "ui.scopedAttachCommand",
          "ui.sessionActions.launch",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.activate",
          "ui.sessionActions.activate",
          "ui.Coordinator.renameDashboardSession"
        ]
      }
    },
    "terminal": {
      "label": "Human terminal",
      "sub": "Raw mode and detach",
      "role": "Owns raw terminal input, keyboard protocol restoration, resize observation and detach for an abstract attachment.",
      "files": {
        "attach.go": "Manages the human terminal, attachment input/output, resize and detach"
      }
    },
    "artwork": {
      "label": "Image artwork",
      "sub": "raster and PNG decoder",
      "role": "Validates packed RGBA rasters, decodes bounded PNG inputs, and shrinks artwork to caller-supplied pixel bounds. Smaller rasters retain their dimensions.",
      "files": {
        "raster.go": "PNG decoding and alpha-aware area sampling"
      },
      "key": [
        "Raster"
      ]
    }
  },
  "flowGroups": [
    {
      "name": "Dashboard ownership and recovery",
      "flows": [
        "dashboard-details",
        "navigation",
        "caller-scope",
        "manual-session",
        "card-recovery",
        "deleted-session",
        "delete-dashboard",
        "cascade-recovery",
        "list-errors",
        "deletion-outcomes"
      ]
    },
    {
      "name": "Architecture and entry points",
      "flows": [
        "startup",
        "launch",
        "control",
        "mcp-workspace-discovery",
        "mcp-workspace-create",
        "skills"
      ]
    },
    {
      "name": "Conversation and activation identity",
      "flows": [
        "registration",
        "resume",
        "readiness",
        "trust",
        "trust-rollback",
        "trust-reclamation",
        "workspace",
        "mcp-config"
      ]
    },
    {
      "name": "Orchestrator communication",
      "flows": [
        "send",
        "reports",
        "report-progress",
        "notification-dispatch",
        "notification-write",
        "report-inspection",
        "notification-authority",
        "notification-retry",
        "notification-cancel",
        "operations"
      ]
    },
    {
      "name": "Safety, recovery and human use",
      "flows": [
        "card-delete",
        "stop-delete",
        "recovery",
        "quit",
        "dashboard",
        "card-pagination",
        "watch"
      ]
    },
    {
      "name": "Start & stop",
      "flows": [
        "resize",
        "reasoning-effort-activation"
      ]
    },
    {
      "name": "Sessions",
      "flows": [
        "launch-workspace-selection",
        "launch-workspace-navigation",
        "launch-focus",
        "attach",
        "ide",
        "terminal",
        "workspace-command-errors",
        "rename-edit",
        "rename-save",
        "rename-layout",
        "attach-disposal"
      ]
    },
    {
      "name": "Keeping the screen fresh",
      "flows": [
        "tick",
        "preview",
        "center-workspace",
        "center-recovery",
        "mutation"
      ]
    },
    {
      "name": "Card editor",
      "flows": [
        "editcard",
        "duplicate-card",
        "duplicate-card-save",
        "editor-layout",
        "temporary-toggle",
        "duplicate-skill-labels",
        "skill-filter",
        "sub-picker",
        "sub-clear",
        "picker-refresh",
        "workspace-sources",
        "savecard"
      ]
    },
    {
      "name": "Registries & settings",
      "flows": [
        "source",
        "mcp-open",
        "mcp",
        "mcp-delete",
        "mcp-stale",
        "mcp-card",
        "settings-inventory",
        "settings-managers",
        "settings-mcp-back",
        "settings-refresh",
        "settings-mutation",
        "settings",
        "settings-edit",
        "workspace-choices-refresh"
      ]
    },
    {
      "name": "Dashboard messages",
      "flows": [
        "message-compose",
        "message-deadline",
        "message-recurring",
        "message-delivery",
        "message-feedback",
        "message-cleanup"
      ]
    },
    {
      "name": "PNG puppet artwork",
      "flows": [
        "png-source-sync",
        "png-select-puppet",
        "png-display-puppet"
      ]
    }
  ],
  "flows": {
    "startup": {
      "title": "Prepare configuration and start the control plane",
      "summary": "Lock and validate configuration, wire one scoped service, then start loopback MCP and the dashboard-list TUI.",
      "participants": [
        [
          "boot",
          "root.run"
        ],
        [
          "setup",
          "configstartup.PrepareStartup"
        ],
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "runner",
          "api.OperationRunner"
        ],
        [
          "scheduler",
          "api.MessageScheduler"
        ],
        [
          "http",
          "mcp.Runtime"
        ],
        [
          "ui",
          "ui.Coordinator"
        ]
      ],
      "steps": [
        [
          "boot",
          "boot",
          "call",
          "Inject built-in skills",
          "Root main supplies the MCP CLI and puppet skill bytes.",
          "root.main"
        ],
        [
          "boot",
          "setup",
          "call",
          "Lock configuration root",
          "Held throughout startup and runtime.",
          "configstartup.AcquireLock"
        ],
        [
          "boot",
          "setup",
          "call",
          "Initialize or validate",
          "Empty roots initialize directly; existing roots require complete current-format records.",
          "configstartup.PrepareStartup"
        ],
        [
          "boot",
          "repo",
          "call",
          "Open repository",
          "",
          "config.NewFileRepository"
        ],
        [
          "boot",
          "repo",
          "call",
          "Sync skill registry",
          "",
          "config.FileRepository.SyncSkillsFromSources"
        ],
        [
          "boot",
          "repo",
          "call",
          "Sync puppet registry before the UI opens",
          "PNG and text artwork sync before initial inventory. A skipped source file is reported and valid entries remain available.",
          "config.FileRepository.SyncPuppetsFromSources"
        ],
        [
          "boot",
          "mgr",
          "call",
          "Restore sessions, history and trust checkpoints",
          "Reclaim only completed checkpoints with no session or retry consumer. An incomplete session inventory defers reclamation.",
          "session.NewManager"
        ],
        [
          "boot",
          "svc",
          "call",
          "Create shared scoped service",
          "The concrete persisted policy applies to both UI and MCP.",
          "api.New"
        ],
        [
          "boot",
          "runner",
          "call",
          "Load durable operation journal",
          "Bounded workers retain interrupted outcomes rather than replaying uncertain effects.",
          "api.NewOperationRunner"
        ],
        [
          "boot",
          "svc",
          "call",
          "Wire runner and start report dispatcher",
          "SetOperationRunner starts the owned dispatcher before MCP requests can arrive.",
          "api.Service.SetOperationRunner"
        ],
        [
          "boot",
          "scheduler",
          "go",
          "Start message scheduler",
          "Use a startup snapshot of recurring schedules and join the scheduler during shutdown.",
          "api.NewMessageScheduler"
        ],
        [
          "boot",
          "ui",
          "call",
          "Build list-first UI",
          "Pass independent capabilities and any session-load or puppet-sync warnings to the list-first UI.",
          "ui.New"
        ],
        [
          "boot",
          "http",
          "io",
          "Start loopback MCP",
          "Start authenticated loopback MCP and set its endpoint on the session manager before any activation.",
          "mcp.Start"
        ],
        [
          "boot",
          "ui",
          "cmd",
          "Initialize entry view and refresh",
          "Read the registry baseline after the startup writes have finished. Begin the periodic refresh from the coordinator.",
          "ui.Coordinator.Init"
        ]
      ],
      "sources": {
        "refs": [
          "ui.New",
          "config.CardRepository",
          "config.DashboardRepository",
          "config.NewFileRepository",
          "config.OpenExistingFileRepository",
          "config.ResolveDirectory",
          "configstartup.AcquireLock",
          "configstartup.Lock",
          "configstartup.Lock.Close",
          "configstartup.PrepareStartup",
          "configstartup.ValidateLayout",
          "configstartup.jsonValue",
          "configstartup.validateJSON",
          "configstartup.validateLayoutHistory",
          "configstartup.validateLayoutSessions",
          "root.run",
          "config.FileRepository.SyncPuppetsFromSources",
          "session.Manager.SetMCPEndpoint",
          "ui.startupErrorCommand",
          "ui.refresher.scopedFull"
        ]
      }
    },
    "quit": {
      "title": "Quit and stop the control plane",
      "summary": "All managed agent processes stop when Kankuro exits.",
      "participants": [
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "main",
          "root.run"
        ],
        [
          "s",
          "api.MessageScheduler"
        ],
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "http",
          "mcp.Runtime"
        ]
      ],
      "steps": [
        [
          "ui",
          "main",
          "return",
          "Bubble Tea exits",
          "Signals and ordinary quit converge on the same cleanup.",
          "root.run"
        ],
        [
          "main",
          "s",
          "call",
          "Close scheduler admission and join",
          "Stop scheduled dispatch before stopping the shared runner.",
          "api.MessageScheduler.Close"
        ],
        [
          "main",
          "r",
          "call",
          "Join dispatcher, cancel and join workers",
          "Stop the report dispatcher before closing the shared operation queue; then stop sessions and MCP in main.",
          "api.OperationRunner.Shutdown"
        ],
        [
          "main",
          "mgr",
          "call",
          "Cancel startup timers and stop all processes",
          "Wait activations and watcher/teardown work; no persistent daemon is added.",
          "session.Manager.Shutdown"
        ],
        [
          "main",
          "http",
          "call",
          "Gracefully close endpoint after manager shutdown",
          "The endpoint exists while agents finish teardown.",
          "root.shutdownMCP"
        ],
        [
          "http",
          "main",
          "return",
          "Propagate unexpected endpoint failures",
          "A watcher also sends MCPServerFailedMsg to the UI.",
          "mcp.Runtime.Failures"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "resize": {
      "title": "Resize & too-small terminal",
      "summary": "How views get their size, and what happens below 80×24. Rename input follows modal width; long save errors are sanitized and truncated to keep save/cancel controls visible at 80×24.",
      "participants": [
        [
          "tea",
          "tea"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "cards",
          "components.CardList"
        ],
        [
          "settings",
          "views.SettingsView"
        ]
      ],
      "steps": [
        [
          "tea",
          "coord",
          "msg",
          "tea.WindowSizeMsg",
          "",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "coord",
          "dash",
          "call",
          "resizeAll → SetSize(w, h − CoordinatorRows)",
          "Every view gets the terminal minus the rows the coordinator keeps back; the dashboard adds them back to fill the screen exactly. Reserve a row when dashboard delivery feedback is present. Restore the reserved status row after dismissal.",
          "ui.Coordinator.resizeAll"
        ],
        [
          "dash",
          "cards",
          "call",
          "Recalculate card page capacity",
          "Pass the height inside the pane borders and title block. The list picks compact or expanded card geometry before recalculating the page. Displayed labels reflow inside the chosen card height.",
          "components.CardList.SetSize"
        ],
        [
          "coord",
          "settings",
          "call",
          "Size both command inputs",
          "Account for border and padding; no negative input widths. Source rows reflow and stay scrollable while the footer remains visible.",
          "views.SettingsView.SetSize"
        ],
        [
          "tea",
          "coord",
          "call",
          "View()",
          "",
          "ui.Coordinator.View"
        ],
        [
          "coord",
          "coord",
          "self",
          "tooSmall() → tooSmallView()",
          "Below 80×24 every screen is replaced by a centred notice sized to the terminal.",
          "ui.Coordinator.tooSmallView"
        ],
        [
          "dash",
          "dash",
          "self",
          "footerText: compact session hints",
          "At width 80 keep t=Terminal and q=Quit alongside useful session actions.",
          "views.Dashboard.footerText"
        ],
        [
          "tea",
          "coord",
          "msg",
          "a keypress while too small",
          "",
          "ui.Coordinator.Update"
        ],
        [
          "coord",
          "coord",
          "self",
          "guardKey: dropped (q / Ctrl+C still quit)",
          "A blind keypress must not launch or delete anything. Non-key messages keep flowing, so the screen is current when the terminal grows.",
          "ui.Coordinator.guardKey"
        ]
      ],
      "sources": {
        "refs": [
          "views.SettingsView.renderDisplay",
          "views.SettingsView.renderEdit"
        ],
        "files": [
          "internal/ui/views/settings_test.go",
          "internal/ui/views/dashboard_layout_test.go"
        ]
      }
    },
    "launch": {
      "title": "Launch with membership before publication",
      "summary": "Confirmed dashboard requests and MCP creates share scoped admission. Initial workspace selection is applied before publication.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "driver",
          "driver.GenericCLIDriver"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "u",
          "c",
          "key",
          "Confirm workspace selection",
          "The coordinator captures the displayed IDs when the form submits.",
          "views.SessionLauncher.updateWorkspaceForm"
        ],
        [
          "c",
          "svc",
          "cmd",
          "LaunchSession with workspace IDs",
          "MCP create uses the same backend launch path.",
          "api.Service.LaunchSession"
        ],
        [
          "svc",
          "mgr",
          "call",
          "ReserveCardReferenceForDashboardWithCancel",
          "",
          "session.Manager.ReserveCardReferenceForDashboardWithCancel"
        ],
        [
          "svc",
          "svc",
          "self",
          "Apply workspace IDs",
          "Validate and apply the selection to a launch-only copy of the card. Compare the saved card during publication.",
          "api.Service.cardWithWorkspaceOverrides"
        ],
        [
          "svc",
          "mgr",
          "call",
          "LaunchInDashboardWithIDResult",
          "",
          "session.Manager.LaunchInDashboardWithIDResult"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Initialize temporary trust tracking",
          "Write a known-empty checkpoint before a pending workspace becomes visible to deletion.",
          "session.Manager.initializeWorkspaceTrust"
        ],
        [
          "mgr",
          "mgr",
          "call",
          "bindPendingWorkspace before any copy",
          "Newly added during review: exact paths survive later card edits.",
          "session.Manager.bindPendingWorkspace"
        ],
        [
          "mgr",
          "driver",
          "call",
          "Prepare the workspace and spawn",
          "Record temporary trust intent before the driver writes settings. Prepare the final working directory before starting the process.",
          "session.Manager.startSession"
        ],
        [
          "mgr",
          "disk",
          "io",
          "publish + save with immutable dashboard_id",
          "Revalidates card/dashboard under admission; rejects deletion races.",
          "session.Session.data"
        ],
        [
          "mgr",
          "c",
          "msg",
          "SessionLaunchCompletedMsg(session ID)",
          "A usable launch advances the session epoch and requests focus for the exact ID.",
          "ui.Coordinator.handleSessionMessages"
        ]
      ],
      "sources": {
        "refs": [
          "session.CardPendingReference",
          "session.CardReferenceImpact",
          "session.CardSessionReference",
          "session.Manager.CancelPendingCardReferences",
          "session.Manager.CardReferences",
          "session.Manager.List",
          "session.Manager.ReserveCardReferenceForDashboardWithCancel",
          "session.Manager.SetNameDetailedChecked",
          "ui.Coordinator.handleDataLoaded",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.handleSessionsRefreshed",
          "session.Manager.ShutdownStarted",
          "session.Manager.TemporaryWorkspaceRoot",
          "session.Manager.WaitCardReferences",
          "session.Manager.WithCardReferencesAndSnapshot",
          "session.Manager.bindPendingWorkspace",
          "session.Manager.cardReferencesLocked",
          "session.Manager.listLocked",
          "session.Manager.notifyCardReferencesLocked",
          "session.Manager.reserveCardReference",
          "session.NewManager",
          "session.Session.data",
          "session.Session.snapshot",
          "session.cardReservation",
          "views.SessionLauncher",
          "views.SessionLauncher.Reset",
          "views.SessionLauncher.SetNameResult",
          "views.SessionLauncher.handleNameSubmit",
          "views.SessionLauncherCallbacks",
          "views.Dashboard.FocusSession",
          "views.Dashboard.FocusSessionAfterRename",
          "views.Dashboard.applyPendingSessionFocus",
          "views.matchesSessionQuery",
          "components.SessionList.refreshItems",
          "ui.Coordinator.hasStaleSessionSnapshot",
          "messages.SessionsRefreshedMsg",
          "session.activationArgs"
        ],
        "files": [
          "internal/ui/launch_focus_internal_test.go",
          "internal/ui/inline_rename_refresh_internal_test.go",
          "internal/ui/components/session_list_test.go",
          "tests/e2e/launch_focus_test.go"
        ]
      }
    },
    "attach": {
      "title": "Attach and detach within the opened dashboard",
      "summary": "Membership is checked before attachment; obsolete async handles are discarded after navigation.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "exec",
          "terminal.Command"
        ]
      ],
      "steps": [
        [
          "user",
          "ui",
          "key",
          "Attach selected session",
          "",
          "ui.Coordinator.requestAttach"
        ],
        [
          "ui",
          "svc",
          "cmd",
          "AttachInDashboard",
          "Capture dashboard and view generation before asynchronous work.",
          "api.Service.AttachInDashboard"
        ],
        [
          "svc",
          "mgr",
          "call",
          "AttachChecked",
          "Validate ownership while creating the subscription.",
          "session.Manager.AttachChecked"
        ],
        [
          "mgr",
          "ui",
          "msg",
          "ScopedAttachReadyMsg",
          "Discard handles from an obsolete view generation.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "ui",
          "exec",
          "cmd",
          "Release UI terminal; run attach",
          "",
          "ui.scopedAttachCommand"
        ],
        [
          "exec",
          "exec",
          "io",
          "Prepare raw terminal and output",
          "",
          "terminal.Command.Run"
        ],
        [
          "exec",
          "exec",
          "go",
          "Pump process output",
          "",
          "terminal.Command.pumpOutput"
        ],
        [
          "exec",
          "exec",
          "call",
          "Pump terminal input",
          "",
          "terminal.Command.pumpInput"
        ],
        [
          "exec",
          "exec",
          "call",
          "Forward through locked driver input",
          "",
          "terminal.Command.forwardInput"
        ],
        [
          "exec",
          "exec",
          "call",
          "Recognize detach key",
          "Restore terminal state on return.",
          "terminal.inputDecoder.forward"
        ],
        [
          "exec",
          "ui",
          "msg",
          "AttachFinishedMsg",
          "Only matching scope/generation may update the view.",
          "ui.Coordinator.handleSessionMessages"
        ]
      ],
      "sources": {
        "refs": [
          "ui.scopedAttachCommand",
          "session.driverInputWriter"
        ],
        "files": []
      }
    },
    "watch": {
      "title": "Observe process exit and invalidate message waits",
      "summary": "Output remains human-facing; explicit MCP reports remain separate.",
      "participants": [
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "drv",
          "mgr",
          "chan",
          "Track PTY output into bounded scrollback",
          "Output heuristics only describe running/waiting; they do not complete a task.",
          "session.Manager.trackOutput"
        ],
        [
          "mgr",
          "mgr",
          "go",
          "Watch process generation and registration timeout",
          "Old-generation watchers stop affecting replacement activations.",
          "session.Manager.watch"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Invalidate queued message reservations on exit",
          "",
          "session.Manager.cancelPendingMessageAdmissionsLocked"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Revoke token and cancel startup timer",
          "",
          "session.Manager.revokeSessionActivationLocked"
        ],
        [
          "mgr",
          "store",
          "chan",
          "Wake reply waiters",
          "Readers see terminated/replaced recipient rather than waiting for a completion inference.",
          "session.MessageStore.Wake"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Persist terminated record and bindings",
          "",
          "session.Manager.persistSessionLockedErr"
        ]
      ],
      "sources": {
        "refs": [
          "session.Manager.RegisterConversation",
          "session.Session.snapshot",
          "session.updateSessionOutputState"
        ]
      }
    },
    "ide": {
      "title": "Open in IDE",
      "summary": "A captured command calls the application workspace operation, which resolves saved workspace and settings and revalidates scope.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "tea",
          "tea"
        ],
        [
          "act",
          "ui.sessionActions"
        ],
        [
          "ide",
          "session.LaunchWorkspaceCommand"
        ],
        [
          "launch",
          "session.LaunchWorkspaceCommand",
          "Workspace launcher"
        ],
        [
          "process",
          "process"
        ]
      ],
      "steps": [
        [
          "user",
          "dash",
          "key",
          "o in Sessions",
          "Search consumes typing first; no action for card focus or an empty session selection.",
          "views.Dashboard.handleKey"
        ],
        [
          "dash",
          "dash",
          "self",
          "handleLaunchSession(OnLaunchIDE)",
          "Selection and nil-callback guards are shared with t.",
          "views.Dashboard.handleLaunchSession"
        ],
        [
          "dash",
          "coord",
          "call",
          "launchIDE(selected ID)",
          "Capture IDECommand on the UI goroutine before constructing a command.",
          "ui.Coordinator.launchIDE"
        ],
        [
          "tea",
          "act",
          "cmd",
          "launchWorkspace with captured scope/kind",
          "Frontend returns a command using independent contracts.",
          "ui.sessionActions.launchWorkspace"
        ],
        [
          "act",
          "act",
          "call",
          "Check captured membership",
          "Validate the session against the dashboard captured by the command.",
          "api.Service.CheckSessionInDashboard"
        ],
        [
          "act",
          "ide",
          "call",
          "OpenSessionWorkspace(scope, kind)",
          "Application owns settings lookup and saved-directory validation.",
          "api.Service.OpenSessionWorkspace"
        ],
        [
          "ide",
          "launch",
          "call",
          "LaunchWorkspaceCommand(command, path)",
          "Resolve an absolute existing workspace, replace every $PATH and parse command quoting.",
          "session.LaunchWorkspaceCommand"
        ],
        [
          "launch",
          "process",
          "io",
          "Start process, reap asynchronously",
          "Set the workspace as Dir even without a placeholder. No implicit shell or TUI standard streams.",
          "session.LaunchWorkspaceCommand"
        ],
        [
          "act",
          "coord",
          "msg",
          "launchWorkspace with captured scope/kind",
          "Frontend returns a command using independent contracts.",
          "ui.sessionActions.launchWorkspace"
        ],
        [
          "coord",
          "coord",
          "self",
          "Apply scoped completion",
          "Reject stale dashboard/generation results; display current errors without navigation.",
          "ui.Coordinator.handleSessionMessages"
        ]
      ],
      "sources": {
        "refs": [
          "session.SplitCommand"
        ],
        "files": [
          "internal/session/ide_launcher.go",
          "internal/session/ide_launcher_test.go"
        ]
      }
    },
    "tick": {
      "title": "Refresh only the opened dashboard",
      "summary": "Inventory and registry refresh use focused contract reads. Center updates have their own subscription and 30-second fallback cadence.",
      "participants": [
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "r",
          "ui.refresher"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "dash",
          "views.Dashboard"
        ]
      ],
      "steps": [
        [
          "c",
          "c",
          "msg",
          "Periodic inventory tick",
          "Capture scope/generation/epoch and request identities.",
          "ui.Coordinator.refreshSessions"
        ],
        [
          "c",
          "r",
          "cmd",
          "scopedSessions",
          "No coordinator state is accessed by the command.",
          "ui.refresher.scopedSessions"
        ],
        [
          "r",
          "svc",
          "call",
          "ReadDashboardOverview",
          "Persisted membership scopes available cards and owned sessions.",
          "api.Service.ReadDashboardOverview"
        ],
        [
          "r",
          "c",
          "msg",
          "SessionsRefreshedMsg",
          "Reject stale snapshots; keep successful data on read failure.",
          "ui.Coordinator.handleSessionsRefreshed"
        ],
        [
          "c",
          "dash",
          "call",
          "Apply focused inventory",
          "",
          "views.Dashboard.SetInventory"
        ],
        [
          "c",
          "c",
          "call",
          "Reconcile center selection without polling workspace",
          "Only changed selection or increased report limit starts new center work.",
          "ui.Coordinator.reconcileCenter"
        ]
      ],
      "sources": {
        "files": [],
        "refs": [
          "config.registryFiles",
          "ui.Coordinator.loadSettingsInventory"
        ]
      }
    },
    "preview": {
      "title": "Selected-session reports in the center",
      "summary": "Authored reports span activations. Each header displays the saved name of the agent that authored that report, along with kind and local time.",
      "participants": [
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "sub",
          "api.reportSubscription"
        ],
        [
          "panel",
          "components.SessionCenter"
        ]
      ],
      "steps": [
        [
          "dash",
          "dash",
          "self",
          "Reconcile center selection by stable session ID",
          "Stop or activation changes do not change the selected session identity.",
          "views.Dashboard.syncCenterSelection"
        ],
        [
          "dash",
          "panel",
          "call",
          "Refresh the selected-session header",
          "Keep current name, status, ID, workspace, start time, card and puppet artwork visible. A refresh of the same session preserves its body.",
          "components.SessionCenter.SetSession"
        ],
        [
          "dash",
          "c",
          "msg",
          "Reconcile selection and size",
          "Restore matching detached content on return to the same dashboard/session, while canceling old operations. A different selection cannot inherit it.",
          "ui.Coordinator.reconcileCenter"
        ],
        [
          "c",
          "svc",
          "cmd",
          "SubscribeSessionReports(scope)",
          "Capture scope/context/generation before the command runs.",
          "ui.Coordinator.centerSubscribe"
        ],
        [
          "svc",
          "store",
          "call",
          "Capture report and scope signals before reading",
          "Check dashboard membership before and after setup. The application draws identity from the human dashboard selection.",
          "api.Service.SubscribeSessionReports"
        ],
        [
          "sub",
          "store",
          "go",
          "Rearm retained-report changes and revalidate scope",
          "Committed report additions and removals coalesce into one buffered notice. Lifecycle notices recheck scope separately. Delivery changes wake readers only when they evict retained reports.",
          "api.watchReportChanges"
        ],
        [
          "c",
          "svc",
          "cmd",
          "ReadSessionReports(scope, row-derived limit)",
          "Setup completion starts the initial read; notices during a read set one pending follow-up.",
          "ui.Coordinator.centerRead"
        ],
        [
          "svc",
          "store",
          "call",
          "RecentAuthoredReports",
          "Dashboard plus reply author filter, timestamp/sequence descending, stable ID tie. Up to 256 reports and 4 MiB; existing durable retention is unchanged.",
          "session.MessageStore.RecentAuthoredReports"
        ],
        [
          "svc",
          "c",
          "msg",
          "Handle report result",
          "Successful reports cancel obsolete workspace work; mere store notices leave it running. Failures preserve same-session stale reports and wait for the recovery cadence.",
          "ui.Coordinator.handleCenter"
        ],
        [
          "c",
          "panel",
          "call",
          "Publish detached center data",
          "Warnings and structured content are copied into presentation state.",
          "ui.Coordinator.publishCenter"
        ],
        [
          "panel",
          "panel",
          "self",
          "Render reports beneath the session header",
          "Render beneath the selected-session summary. Use the shared report-header foreground and adapt the metadata and body to the available display cells.",
          "components.SessionCenter.View"
        ],
        [
          "panel",
          "panel",
          "self",
          "Render the report’s saved agent",
          "Use the saved name from the reporting activation. Fall back to the saved card ID or Unknown agent. Switching or renaming cards leaves older report names intact.",
          "components.reportAuthor"
        ],
        [
          "panel",
          "panel",
          "self",
          "Fit the report header and preview",
          "Split metadata when needed, keep room for report text beneath warnings, and retain visible Unicode characters when truncating a compact preview.",
          "components.centerReportPreview"
        ]
      ],
      "sources": {
        "files": [
          "internal/api/center.go",
          "internal/session/authored_reports.go",
          "internal/ui/center.go",
          "internal/ui/components/session_center.go",
          "internal/session/messaging.go",
          "internal/ui/styles/styles.go"
        ],
        "refs": [
          "components.SessionCenter.headerRows",
          "components.SessionCenter.ReportLimit",
          "components.RenderPuppetArtwork",
          "models.CloneSessionRow",
          "session.MessageStore.ReportsChanged",
          "session.MessageStore.ReportScopeChanged",
          "session.MessageStore.signalRecordedReportLocked",
          "components.centerReportHeader",
          "components.centerReportMetadataFits",
          "components.centerSplitReportHeader",
          "components.centerSplitReportMetadata"
        ]
      }
    },
    "mutation": {
      "title": "Refresh after a change, and errors",
      "summary": "How a command asks for fresh data, and how the error banner lives and dies. Existing-session rename refreshes after either save outcome; its error stays in the dialog rather than the coordinator banner.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "cmd",
          "cmd",
          "a command"
        ],
        [
          "tea",
          "tea"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "ref",
          "ui.refresher"
        ],
        [
          "views",
          "views.Dashboard",
          "every view"
        ]
      ],
      "steps": [
        [
          "cmd",
          "coord",
          "msg",
          "DataRefreshRequestedMsg",
          "A closure never calls refreshData() itself (rule 1); it asks.",
          "ui.Coordinator.refreshDataSeeded"
        ],
        [
          "tea",
          "ref",
          "cmd",
          "scopedFull(scope, generation, epoch, request IDs)",
          "Load global capabilities and scoped cards/sessions, then seed the fingerprint baseline.",
          "ui.refresher.scopedFull"
        ],
        [
          "ref",
          "coord",
          "msg",
          "configFingerprintMsg{token, data}",
          "",
          "ui.Coordinator.handleConfigFingerprint"
        ],
        [
          "coord",
          "views",
          "call",
          "handleDataLoaded → broadcastData",
          "Reject obsolete dashboard/generation and session-epoch snapshots before applying any data; nil failed fields preserve prior values.",
          "ui.Coordinator.handleDataLoaded"
        ],
        [
          "coord",
          "coord",
          "cmd",
          "Refresh the visible Settings inventory",
          "An accepted change or an explicit source refresh schedules a scoped inventory read when Settings is current.",
          "ui.Coordinator.loadSettingsInventory"
        ],
        [
          "cmd",
          "coord",
          "msg",
          "ErrorMsg",
          "Sets the banner (c.err).",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "user",
          "coord",
          "key",
          "the next keypress",
          "Clears the banner. Navigation alone never does, so an error batched with a navigation survives (rule 4).",
          "ui.Coordinator.Update"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.handleSessionMessages"
        ],
        "files": [
          "internal/ui/terminal_launch_test.go"
        ]
      }
    },
    "editcard": {
      "title": "Read and open the card editor",
      "summary": "The application checks the selected card’s visibility and returns editable values, ownership and a revision. The coordinator applies only the latest result.",
      "participants": [
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "ed",
          "views.CardEditor"
        ]
      ],
      "steps": [
        [
          "dash",
          "c",
          "key",
          "e on selected card",
          "",
          "ui.Coordinator.requestCardEditor"
        ],
        [
          "c",
          "svc",
          "cmd",
          "LoadCardEditor",
          "Capture scope, epoch and request before blocking work.",
          "ui.cardEditorLoadCommand"
        ],
        [
          "svc",
          "svc",
          "call",
          "Check scoped card availability",
          "The edit and duplicate loaders share this lookup.",
          "api.Service.dashboardEditorCard"
        ],
        [
          "svc",
          "svc",
          "call",
          "Check ownership and project editable values",
          "Owners can edit their cards. A shared card is read-only in a consumer dashboard. The service returns a full-record revision.",
          "api.Service.LoadCardEditor"
        ],
        [
          "svc",
          "svc",
          "call",
          "Read skill source facts",
          "Read skill source facts and puppet choices. PNG choices include detached pixels for the editor snapshot.",
          "api.Service.ReadCardEditorChoices"
        ],
        [
          "svc",
          "c",
          "msg",
          "CardEditorLoadedMsg",
          "Discard stale results before changing views.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "ed",
          "call",
          "SetChoices(choices)",
          "Refresh choices while retaining the current puppet reference.",
          "views.CardEditor.SetChoices"
        ],
        [
          "c",
          "ed",
          "call",
          "LoadEditor(data)",
          "The draft loads saved values, including reasoning effort and the puppet reference. Preview resolution preserves the draft.",
          "views.CardEditor.LoadEditor"
        ],
        [
          "c",
          "c",
          "call",
          "Navigate outside view Update",
          "",
          "ui.Coordinator.navigateTo"
        ],
        [
          "c",
          "ed",
          "call",
          "Render the framed editor",
          "Title and owner sit above the card, with the key legend below it.",
          "views.CardEditor.renderForm"
        ]
      ],
      "sources": {
        "files": [],
        "refs": [
          "api.cardValues",
          "views.focusTargetTable",
          "views.CardEditor.fieldBlocks"
        ]
      }
    },
    "savecard": {
      "title": "Save explicit card edits against a revision",
      "summary": "UI submits editable draft and presence-aware changes; application reloads current data, checks owner/revision and preserves unedited fields.",
      "participants": [
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "ed",
          "ed",
          "call",
          "Build editable draft and changes",
          "Trim the effort value and record presence even when clearing it. The draft stores the original skill IDs.",
          "views.CardEditor.Draft"
        ],
        [
          "ed",
          "c",
          "cmd",
          "Capture draft, scope and expected revision",
          "Clone draft before creating command.",
          "ui.Coordinator.cardEditorCallbacks"
        ],
        [
          "c",
          "svc",
          "call",
          "CreateEditorCard for new records",
          "",
          "api.Service.CreateEditorCard"
        ],
        [
          "c",
          "svc",
          "call",
          "UpdateEditorCard for existing records",
          "Recheck ownership and full-record revision under admission.",
          "api.Service.UpdateEditorCard"
        ],
        [
          "svc",
          "svc",
          "call",
          "Apply only explicit changes",
          "Apply the effort field only when present. A changed saved effort also invalidates stale revisions.",
          "api.applyCardChanges"
        ],
        [
          "svc",
          "repo",
          "io",
          "Persist checked current record",
          "",
          "config.FileRepository.UpdateIDCard"
        ]
      ],
      "sources": {
        "files": [],
        "refs": [
          "contracts.CardChanges",
          "contracts.CardValues",
          "config.IDCard"
        ]
      }
    },
    "source": {
      "title": "Mutate and resync a source through contracts",
      "summary": "Source manager commands capture expected identity. Application policy chooses the atomic repository operation and returns saved-with-warning outcomes.",
      "participants": [
        [
          "view",
          "views.SourceManager"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "view",
          "view",
          "key",
          "Capture SourceMutation and expected row identity",
          "Capture the source kind and expected row identity before issuing the command.",
          "views.SourceManager.mutate"
        ],
        [
          "view",
          "svc",
          "cmd",
          "MutateSource(context, input)",
          "",
          "api.Service.MutateSource"
        ],
        [
          "svc",
          "repo",
          "call",
          "Update sources under repository lock",
          "Stale identity rejected; no split read/save mutation.",
          "api.updatePathSource"
        ],
        [
          "repo",
          "repo",
          "io",
          "Persist and resync registry",
          "",
          "config.FileRepository.UpdateSkillSources"
        ],
        [
          "svc",
          "view",
          "msg",
          "Structured saved/refresh/warning result",
          "Failure after saving retains the refresh requirement. The shared refresh request also updates Settings when it is open.",
          "views.SourceManager.Update"
        ],
        [
          "view",
          "svc",
          "cmd",
          "ReadSources for refreshed rows",
          "",
          "api.Service.ReadSources"
        ]
      ],
      "sources": {
        "files": []
      }
    },
    "mcp": {
      "title": "Create or edit and save",
      "summary": "New or a selected custom MCP opens an initialized form; saving preserves identity/metadata and returns to the explicit caller.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "m",
          "views.MCPManager"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "f",
          "views.MCPForm"
        ],
        [
          "r",
          "config.FileRepository"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "u",
          "m",
          "key",
          "Enter custom MCP or New",
          "Protected built-in generates an error instead.",
          "views.MCPManager.Update"
        ],
        [
          "m",
          "c",
          "cmd",
          "Scoped edit request",
          "Reject requests from an earlier visit.",
          "ui.Coordinator.matchesMCPManagerScope"
        ],
        [
          "c",
          "f",
          "call",
          "Reset first, then populate selected MCP",
          "Init resets the inputs, and the dashboard, generation and form visit scope Back while the editor loads.",
          "views.MCPForm.SetMCP"
        ],
        [
          "u",
          "f",
          "key",
          "Enter to save",
          "Form also remains the card editor create entry point.",
          "views.MCPForm.Update"
        ],
        [
          "f",
          "c",
          "call",
          "Overlay edited fields on loaded MCP",
          "Preserve description; new form starts from zero value.",
          "views.MCPForm.handleSubmit"
        ],
        [
          "c",
          "r",
          "cmd",
          "Upsert MCP; return scoped save result",
          "Command captures the configuration capability, cloned editable fields and scope/request.",
          "ui.Coordinator.mcpCallbacks"
        ],
        [
          "c",
          "svc",
          "call",
          "SaveMCP(editable contract)",
          "Application preserves noneditable metadata and enforces built-in protection before repository save.",
          "api.Service.SaveMCP"
        ],
        [
          "c",
          "m",
          "msg",
          "Return to caller and refresh data",
          "A current save returns to the originating manager or card editor. Late successful MCP operations refresh open Settings.",
          "ui.Coordinator.handleSpecialMessages"
        ]
      ],
      "sources": {
        "refs": [
          "views.MCPForm.SetBackScope",
          "messages.MCPFormBackMsg"
        ]
      }
    },
    "settings": {
      "title": "Save settings",
      "summary": "Persist independent IDE and terminal commands plus card-editor visibility options, then refresh and return to the dashboard.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "set",
          "views.SettingsView"
        ],
        [
          "tea",
          "tea"
        ],
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "disk",
          "disk"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "user",
          "set",
          "key",
          "Enter saves both commands",
          "Trim both buffers and preserve toggle values. Enter on any of the five management rows opens that manager.",
          "views.SettingsView.handleEditEnter"
        ],
        [
          "set",
          "tea",
          "return",
          "OnSave(settings) command",
          "Return a command; do not navigate from inside view.Update.",
          "ui.Coordinator.settingsCallbacks"
        ],
        [
          "coord",
          "svc",
          "cmd",
          "SaveSettings(contract)",
          "Captured configuration capability delegates locked persistence.",
          "api.Service.SaveSettings"
        ],
        [
          "repo",
          "disk",
          "io",
          "Write app_settings.yaml",
          "IDECommand and TerminalCommand are independent; terminal_command defaults empty in older files.",
          "config.AppSettings"
        ],
        [
          "repo",
          "coord",
          "msg",
          "SettingsSavedMsg",
          "A write failure becomes an error banner; success replaces c.settings on the UI goroutine.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "coord",
          "ed",
          "call",
          "SetSettings(new visibility options)",
          "Personas and MCP section preferences retain their existing behavior.",
          "views.CardEditor.SetSettings"
        ],
        [
          "coord",
          "coord",
          "self",
          "Refresh and navigate to dashboard",
          "Current-visit successful save applies UI state; later workspace commands resolve settings inside the application operation.",
          "ui.Coordinator.navigateTo"
        ]
      ],
      "sources": {
        "refs": [
          "config.FileRepository.GetAppSettings"
        ],
        "files": [
          "internal/config/app_settings_test.go",
          "internal/ui/views/settings_test.go"
        ]
      }
    },
    "workspace-sources": {
      "title": "Add workspace sources from the editor",
      "summary": "Ctrl+E on either workspace field visits the existing source manager and returns to the unsaved card.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "sm",
          "views.SourceManager"
        ],
        [
          "tea",
          "tea"
        ],
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "user",
          "ed",
          "key",
          "Ctrl+E on Workspace / Sub Workspaces",
          "The shortcut is available on both fields.",
          "views.CardEditor.handleCtrlE"
        ],
        [
          "ed",
          "coord",
          "call",
          "OnOpenWorkspaces()",
          "Already wired callback; the editor now invokes it.",
          "ui.Coordinator.cardEditorCallbacks"
        ],
        [
          "coord",
          "tea",
          "return",
          "NavigateMsg{SourceManagerWorkspaces}",
          "Navigation occurs later in a message handler.",
          "ui.Coordinator.cardEditorCallbacks"
        ],
        [
          "tea",
          "coord",
          "msg",
          "navigateTo(workspace sources)",
          "Retain the editor instance and unsaved values.",
          "ui.Coordinator.navigateTo"
        ],
        [
          "user",
          "sm",
          "key",
          "Handle structured source mutation result",
          "Refresh saved changes and retain synchronization warnings. List-level Escape carries source kind and visit, and the coordinator returns to the caller.",
          "views.SourceManager.Update"
        ],
        [
          "tea",
          "svc",
          "cmd",
          "MutateSource(workspaces, expected identity)",
          "Application validates stable workspace-source identity and owns the locked update/sync.",
          "api.Service.MutateSource"
        ],
        [
          "repo",
          "coord",
          "msg",
          "Handle structured source mutation result",
          "Refresh saved changes and retain synchronization warnings.",
          "views.SourceManager.Update"
        ],
        [
          "user",
          "sm",
          "key",
          "Handle structured source mutation result",
          "Refresh saved changes and retain synchronization warnings.",
          "views.SourceManager.Update"
        ]
      ],
      "sources": {
        "refs": [
          "views.CardEditor.handleCtrlE",
          "views.CardEditor.renderWorkspaceLine"
        ],
        "files": []
      }
    },
    "skill-filter": {
      "title": "Show only selected skills",
      "summary": "Ctrl+S in Skills changes the visible subset; search and saved selections remain independent.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "list",
          "components.CapabilityList"
        ],
        [
          "coord",
          "ui.Coordinator"
        ]
      ],
      "steps": [
        [
          "user",
          "ed",
          "key",
          "Ctrl+S while Skills is focused",
          "Intercept the shortcut before routing text to search.",
          "views.CardEditor.handleKey"
        ],
        [
          "ed",
          "list",
          "call",
          "SetSelectedOnly(!SelectedOnly())",
          "Changing focus or visiting sources retains the mode.",
          "components.CapabilityList.SetSelectedOnly"
        ],
        [
          "list",
          "list",
          "self",
          "Filter skills",
          "The visible subset is the intersection of search and selected IDs. Fitted labels use the full inventory.",
          "components.CapabilityList.FilteredItems"
        ],
        [
          "list",
          "list",
          "self",
          "renderHeader: selected indicator",
          "A query takes precedence in the list header. The editor legend shows the focused list’s shortcuts.",
          "components.CapabilityList.renderHeader"
        ],
        [
          "user",
          "ed",
          "key",
          "Space toggles the visible skill",
          "Selection still uses workspace-independent skill IDs.",
          "views.CardEditor.handleSpace"
        ],
        [
          "ed",
          "list",
          "call",
          "ToggleSelected(), normalizeCursor()",
          "Deselecting the last result leaves a safe empty cursor.",
          "components.CapabilityList.ToggleSelected"
        ],
        [
          "coord",
          "ed",
          "call",
          "Apply refreshed choices without clearing unavailable selected IDs",
          "Failed inventories retain prior valid choices.",
          "views.CardEditor.SetChoices"
        ],
        [
          "ed",
          "list",
          "call",
          "SetItems(), normalizeCursor()",
          "Clamp the cursor against the filtered subset.",
          "components.CapabilityList.SetItems"
        ],
        [
          "ed",
          "list",
          "call",
          "AllSelectedIDs() when saving",
          "Hidden and temporarily unavailable selections keep their original IDs.",
          "components.CapabilityList.AllSelectedIDs"
        ]
      ],
      "sources": {
        "refs": [
          "components.CapabilityList.Deselect",
          "components.CapabilityList.Select",
          "components.CapabilityList.SelectedOnly",
          "components.CapabilityList.SetCursor",
          "components.CapabilityList.SetSelected",
          "components.CapabilityList.Toggle",
          "components.CapabilityList.normalizeCursor"
        ],
        "files": [
          "internal/ui/views/card_editor_test.go"
        ]
      }
    },
    "temporary-toggle": {
      "title": "Toggle temporary workspace mode",
      "summary": "Space changes a boolean instead of requiring a typed y or n.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ed",
          "views.CardEditor"
        ]
      ],
      "steps": [
        [
          "user",
          "ed",
          "key",
          "Space on Use Tmp Workspace",
          "Toggle the boolean directly.",
          "views.CardEditor.handleSpace"
        ],
        [
          "ed",
          "ed",
          "self",
          "renderTmpWorkspaceLine: [x] or [ ]",
          "Focus highlights the checkbox row.",
          "views.CardEditor.renderTmpWorkspaceLine"
        ],
        [
          "user",
          "ed",
          "key",
          "Enter submits the form",
          "The toggle is persisted only when the card is saved.",
          "views.CardEditor.handleSubmit"
        ],
        [
          "ed",
          "ed",
          "self",
          "Draft explicit editable values and changes",
          "Application preserves hidden and unedited fields during save.",
          "views.CardEditor.Draft"
        ]
      ]
    },
    "sub-picker": {
      "title": "Choose multiple sub workspaces",
      "summary": "The shared picker supports checkboxes, search, confirmation and cancellation in the card editor and initial launch form.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "fields",
          "views.workspaceFields"
        ],
        [
          "picker",
          "views.WorkspacePickerModal"
        ]
      ],
      "steps": [
        [
          "user",
          "ed",
          "key",
          "Space: sub list",
          "The summary field is directly below Workspace.",
          "views.CardEditor.handleSpace"
        ],
        [
          "ed",
          "fields",
          "call",
          "Open shared workspace fields",
          "Seed the shared picker from the currently selected IDs and exclude the main workspace.",
          "views.workspaceFields.open"
        ],
        [
          "ed",
          "picker",
          "call",
          "SetSelectedIDs()",
          "Replace provisional checks from the form, including an empty selection after Ctrl+X; rebuilding preserves the selected mode.",
          "views.WorkspacePickerModal.SetSelectedIDs"
        ],
        [
          "picker",
          "picker",
          "self",
          "Rebuild checks",
          "Single mode restores its selected cursor; multiple mode keeps all checks.",
          "views.WorkspacePickerModal.rebuildList"
        ],
        [
          "user",
          "picker",
          "key",
          "Search / toggle",
          "Search changes visible rows without discarding checked IDs.",
          "views.WorkspacePickerModal.Update"
        ],
        [
          "picker",
          "picker",
          "self",
          "toggleChecked()",
          "Stable provisional ordering includes newly checked IDs.",
          "views.WorkspacePickerModal.toggleChecked"
        ],
        [
          "user",
          "picker",
          "key",
          "Enter / Esc",
          "Cancelled edits never replace the editor selection.",
          "views.WorkspacePickerModal.Update"
        ],
        [
          "ed",
          "picker",
          "call",
          "SelectedIDs()",
          "Registered IDs first, then unresolved IDs in selection order.",
          "views.WorkspacePickerModal.SelectedIDs"
        ],
        [
          "ed",
          "fields",
          "self",
          "Commit draft sub-workspace IDs",
          "Switch the shared picker back to single mode.",
          "views.workspaceFields.updatePicker"
        ],
        [
          "ed",
          "ed",
          "self",
          "Render summary",
          "Show names or unresolved IDs. The focused row reserves width for ctrl+e=sources and ctrl+x=clear; an empty selection displays none.",
          "views.CardEditor.renderSubWorkspacesLine"
        ]
      ],
      "sources": {
        "refs": [
          "views.WorkspacePickerModal.SetExcludedID",
          "views.WorkspacePickerModal.SetSelectedID",
          "views.WorkspacePickerModal.View",
          "views.WorkspacePickerModal.restoreSingleSelection",
          "views.WorkspacePickerModal.title",
          "views.workspaceItem.Title"
        ],
        "files": [
          "internal/ui/views/workspace_picker_test.go",
          "internal/ui/views/card_editor_test.go",
          "internal/ui/views/card_editor_layout_test.go"
        ]
      }
    },
    "picker-refresh": {
      "title": "Keep checked workspaces through refresh",
      "summary": "Registry updates can remove a checked workspace while a picker is open. Shared field state keeps unavailable selections visible and a failed read retains cached choices.",
      "participants": [
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "ed",
          "views.CardEditor"
        ],
        [
          "picker",
          "views.WorkspacePickerModal"
        ],
        [
          "user",
          "user"
        ]
      ],
      "steps": [
        [
          "coord",
          "ed",
          "call",
          "Apply refreshed choices without clearing unavailable selected IDs",
          "Failed inventories retain prior valid choices.",
          "views.CardEditor.SetChoices"
        ],
        [
          "ed",
          "picker",
          "call",
          "SetWorkspaces(new registry)",
          "Remember checked workspace labels and paths before replacement.",
          "views.WorkspacePickerModal.SetWorkspaces"
        ],
        [
          "picker",
          "picker",
          "self",
          "rememberWorkspace for checked IDs",
          "Keep enough information to search a now-missing selected row.",
          "views.WorkspacePickerModal.rememberWorkspace"
        ],
        [
          "picker",
          "picker",
          "self",
          "filterWorkspaces includes missing checks",
          "Use all provisional IDs, including those checked during this opening.",
          "views.WorkspacePickerModal.filterWorkspaces"
        ],
        [
          "picker",
          "picker",
          "self",
          "refreshItems and normalizeSelection",
          "Checkbox states are rebuilt without losing the selected set.",
          "views.WorkspacePickerModal.refreshItems"
        ],
        [
          "user",
          "picker",
          "key",
          "Space explicitly deselects missing row",
          "Remove it from the checked map and ordered IDs.",
          "views.WorkspacePickerModal.toggleChecked"
        ],
        [
          "picker",
          "picker",
          "self",
          "removeID from provisional order",
          "Preserve order of the remaining IDs.",
          "views.removeID"
        ],
        [
          "user",
          "picker",
          "key",
          "Enter commits; Esc cancels",
          "An absent checked ID remains selected unless explicitly removed.",
          "views.WorkspacePickerModal.Update"
        ]
      ]
    },
    "sub-clear": {
      "title": "Clear all sub workspace selections",
      "summary": "Ctrl+X clears the draft’s Sub Workspaces row. The card editor saves changes and the launch form proceeds with that selection.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ed",
          "views.CardEditor"
        ]
      ],
      "steps": [
        [
          "user",
          "ed",
          "key",
          "Ctrl+X in the form",
          "Sub Workspaces must be focused. Open modals receive keys first, so the shortcut does not clear selections behind a picker.",
          "views.CardEditor.Update"
        ],
        [
          "ed",
          "ed",
          "self",
          "Clear selected IDs",
          "The Ctrl+X switch case sets subWorkspaceIDs to nil, including unresolved IDs. Other fields retain their normal handling; focus stays put and no save callback runs.",
          "views.CardEditor.handleKey"
        ],
        [
          "ed",
          "ed",
          "self",
          "Show none + hint",
          "The empty field displays none. The focused shortcut hint stays visible by reserving its width before clipping the names.",
          "views.CardEditor.renderSubWorkspacesLine"
        ],
        [
          "user",
          "ed",
          "key",
          "Enter to save",
          "Use the normal save callback. Esc instead cancels the form through handleKey; the loaded card has not been mutated.",
          "views.CardEditor.handleSubmit"
        ],
        [
          "ed",
          "ed",
          "self",
          "Draft explicit editable values and changes",
          "Application preserves hidden and unedited fields during save.",
          "views.CardEditor.Draft"
        ]
      ],
      "sources": {
        "refs": [
          "views.CardEditor.LoadEditor",
          "views.CardEditor.handleSpace",
          "views.WorkspacePickerModal.SetSelectedIDs",
          "views.editorKeyIdentity"
        ],
        "files": [
          "internal/ui/views/card_editor.go",
          "internal/ui/views/constants.go",
          "internal/ui/views/card_editor_test.go",
          "internal/ui/views/card_editor_layout_test.go",
          "kankuro_specs.md",
          "project.md"
        ]
      }
    },
    "terminal": {
      "title": "Open the selected session in a terminal",
      "summary": "A captured command calls the application workspace operation, which resolves saved workspace and settings and revalidates scope.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "act",
          "ui.sessionActions"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "launch",
          "session.LaunchWorkspaceCommand",
          "Workspace launcher"
        ],
        [
          "process",
          "process"
        ]
      ],
      "steps": [
        [
          "user",
          "dash",
          "key",
          "t in Sessions",
          "Search consumes text first; both live and terminated sessions qualify.",
          "views.Dashboard.handleKey"
        ],
        [
          "dash",
          "dash",
          "self",
          "Check focus and selected session",
          "No command for card focus, empty selection or an absent callback.",
          "views.Dashboard.handleLaunchSession"
        ],
        [
          "dash",
          "coord",
          "call",
          "OnLaunchTerminal(selected ID)",
          "The callback is wired with the IDE callback.",
          "ui.Coordinator.dashboardCallbacks"
        ],
        [
          "coord",
          "act",
          "call",
          "Snapshot TerminalCommand by value",
          "Only the coordinator goroutine reads c.settings.",
          "ui.Coordinator.launchTerminal"
        ],
        [
          "coord",
          "act",
          "cmd",
          "launchWorkspace with captured scope/kind",
          "Frontend returns a command using independent contracts.",
          "ui.sessionActions.launchWorkspace"
        ],
        [
          "act",
          "act",
          "call",
          "Check captured dashboard/session",
          "The selected session must still belong to the captured dashboard.",
          "api.Service.CheckSessionInDashboard"
        ],
        [
          "act",
          "launch",
          "call",
          "OpenSessionWorkspace(scope, kind)",
          "Application owns settings lookup and saved-directory validation.",
          "api.Service.OpenSessionWorkspace"
        ],
        [
          "launch",
          "process",
          "io",
          "Resolve path, replace $PATH, Start",
          "Parse quotes and execute directly. Set Dir; disconnect standard streams; reap asynchronously.",
          "session.LaunchWorkspaceCommand"
        ],
        [
          "act",
          "coord",
          "msg",
          "ScopedActionFinishedMsg{Err}",
          "Reports process startup, not the external application’s eventual exit.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "coord",
          "coord",
          "self",
          "Apply scoped completion",
          "Reject stale dashboard/generation results; display current errors without navigation.",
          "ui.Coordinator.handleSessionMessages"
        ]
      ],
      "sources": {
        "refs": [
          "messages.ScopedActionFinishedMsg",
          "views.DashboardCallbacks"
        ],
        "files": [
          "internal/ui/terminal_launch_test.go",
          "internal/ui/views/dashboard_test.go",
          "internal/session/ide_launcher.go"
        ]
      }
    },
    "workspace-command-errors": {
      "title": "Report a workspace-command launch error",
      "summary": "A captured command calls the application workspace operation, which resolves saved workspace and settings and revalidates scope.",
      "participants": [
        [
          "act",
          "ui.sessionActions"
        ],
        [
          "launch",
          "session.LaunchWorkspaceCommand",
          "Workspace launcher"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "user",
          "user"
        ]
      ],
      "steps": [
        [
          "act",
          "act",
          "self",
          "Check scope and session",
          "Membership must still be valid when the command executes.",
          "api.Service.CheckSessionInDashboard"
        ],
        [
          "act",
          "act",
          "self",
          "launchWorkspace with captured scope/kind",
          "Frontend returns a command using independent contracts.",
          "ui.sessionActions.launchWorkspace"
        ],
        [
          "act",
          "launch",
          "call",
          "Resolve and start configured command",
          "Missing directories and executable/start errors are returned.",
          "session.LaunchWorkspaceCommand"
        ],
        [
          "act",
          "coord",
          "msg",
          "ScopedActionFinishedMsg{Err}",
          "The event carries the startup error back into Update.",
          "messages.ScopedActionFinishedMsg"
        ],
        [
          "coord",
          "coord",
          "self",
          "Apply matching scoped error",
          "Only a result for the current dashboard/generation changes the banner.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "user",
          "coord",
          "key",
          "Next key clears the banner",
          "Existing banner lifecycle is unchanged.",
          "ui.Coordinator.Update"
        ]
      ],
      "sources": {
        "refs": [
          "messages.ScopedActionFinishedMsg"
        ],
        "files": [
          "internal/ui/terminal_launch_test.go",
          "internal/ui/command_race_internal_test.go"
        ]
      }
    },
    "settings-edit": {
      "title": "Edit IDE and terminal commands",
      "summary": "Two independent text inputs retain edits while focus moves. Command cancellation restores both saved values; rendering fits the supported terminal size.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "set",
          "views.SettingsView"
        ],
        [
          "coord",
          "ui.Coordinator"
        ]
      ],
      "steps": [
        [
          "set",
          "set",
          "self",
          "NewSettingsView()",
          "Create separate IDE and terminal input models; the terminal placeholder illustrates a separate window.",
          "views.NewSettingsView"
        ],
        [
          "coord",
          "set",
          "call",
          "SetSettings(snapshot)",
          "Populate both buffers from AppSettings.",
          "views.SettingsView.SetSettings"
        ],
        [
          "user",
          "set",
          "key",
          "Enter/e starts editing",
          "Start on IDE Command with both saved command values.",
          "views.SettingsView.startEdit"
        ],
        [
          "user",
          "set",
          "key",
          "Tab / Shift+Tab / arrows",
          "Focus IDE, terminal, Personas, MCP visibility, then Puppet, Workspace, Skill, Persona and MCP management.",
          "views.SettingsView.updateEdit"
        ],
        [
          "set",
          "set",
          "self",
          "syncFocus()",
          "Focus only one command input; toggles and actions blur both. Focus changes retain text.",
          "views.SettingsView.syncFocus"
        ],
        [
          "user",
          "set",
          "key",
          "Type or press Esc",
          "The focused input receives edits. Esc restores the saved command and toggle values without invoking OnSave.",
          "views.SettingsView.updateEdit"
        ],
        [
          "coord",
          "set",
          "call",
          "SetSize(width, height minus 4)",
          "Fit the input boxes and recalculate the inventory viewport for the allocated content area.",
          "views.SettingsView.SetSize"
        ],
        [
          "set",
          "set",
          "self",
          "renderEdit()",
          "All actions and the footer fit at 80×24. Taller terminals restore the spacers.",
          "views.SettingsView.renderEdit"
        ],
        [
          "set",
          "set",
          "self",
          "renderDisplay()",
          "Fit command text and keep the settings above the scrollable sources and MCP list.",
          "views.SettingsView.renderDisplay"
        ]
      ],
      "sources": {
        "refs": [
          "components.DisplayText",
          "components.TruncateHead",
          "views.SettingsView.TerminalInput",
          "views.SettingsCallbacks"
        ],
        "files": [
          "internal/ui/views/settings_test.go"
        ]
      }
    },
    "readiness": {
      "title": "Immediate attachment, delayed MCP delivery",
      "summary": "Successful spawn is visible immediately; ten seconds gate only incoming orchestrator prompts.",
      "participants": [
        [
          "mgr",
          "session.Manager"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "mgr",
          "mgr",
          "self",
          "Install process, identity and generation",
          "",
          "session.Manager.activateSessionLocked"
        ],
        [
          "mgr",
          "mgr",
          "go",
          "Start activation-owned timer",
          "Deadline is anchored to spawn and tied to generation, activation and process.",
          "session.Manager.startStartupLocked"
        ],
        [
          "ui",
          "mgr",
          "call",
          "Checked immediate attachment",
          "Membership and published process are required; the MCP timer does not delay human attachment.",
          "session.Manager.AttachChecked"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Validate generation and finish startup",
          "The timer itself validates identity; lifecycle teardown cancels it separately.",
          "session.Manager.startStartupLocked"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Inspect a consistent snapshot",
          "ProcessStarted, phase and delivery availability are separate facts.",
          "session.Manager.snapshotLocked"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Compute message eligibility",
          "Live process, current authority, MCP selected, no conflicting lifecycle, startup finished.",
          "session.Manager.deliveryAvailableLocked"
        ],
        [
          "svc",
          "svc",
          "return",
          "Use one inspection conversion",
          "Operation outcomes are historical; get_session is current.",
          "api.inspectionFromSnapshot"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "registration": {
      "title": "Register a native CLI conversation",
      "summary": "The agent reports its real native ID and meaningful name through its deployed MCP credential.",
      "participants": [
        [
          "agent",
          "agent"
        ],
        [
          "http",
          "mcp.Runtime"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "agent",
          "http",
          "io",
          "register_conversation(id, name)",
          "The built-in puppet skill explains how to discover the actual native ID and report it.",
          "mcp.Start"
        ],
        [
          "http",
          "http",
          "self",
          "Validate bearer, origin and host",
          "",
          "mcp.authorize"
        ],
        [
          "http",
          "svc",
          "call",
          "RegisterConversation(token, id, name)",
          "",
          "api.Service.RegisterConversation"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Authenticate current activation",
          "Derive card/session/driver from the credential, never caller-supplied IDs.",
          "session.Manager.RegisterConversation"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Stage early report or commit binding",
          "Conflicting and stale reports cannot replace another activation.",
          "session.Manager.registerConversationLocked"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Persist native binding in session JSON",
          "Registered/saved and registered/unsaved are distinct outcomes.",
          "session.Manager.persistSessionLockedErr"
        ]
      ],
      "sources": {
        "refs": [
          "session.CallerIdentity",
          "session.Manager.activationAuthorityLocked",
          "session.Manager.publishActivationLocked",
          "session.Manager.validateReportedConversationLocked",
          "session.RegistrationResult",
          "session.activationAuthority",
          "session.addConversationBinding"
        ]
      }
    },
    "resume": {
      "title": "Choose native conversation on relaunch/switch",
      "summary": "A session retains its workspace while a human or orchestrator chooses a saved native conversation for the selected card, or starts a new one. The saved card’s driver supplies any effort arguments before the conversation arguments.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "pick",
          "views.ConversationChoiceView"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "drv",
          "driver.AgentDriver"
        ],
        [
          "snap",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "user",
          "ui",
          "key",
          "Request relaunch or switch",
          "",
          "ui.Coordinator.requestRelaunch"
        ],
        [
          "ui",
          "svc",
          "call",
          "ReadConversationPreparationResult",
          "Application returns scoped, ordered compatibility options; no backend session snapshot enters the UI.",
          "api.Service.ReadConversationPreparationResult"
        ],
        [
          "ui",
          "pick",
          "msg",
          "Pick saved conversation or New",
          "Even one binding requires an explicit choice.",
          "views.ConversationChoiceView.SetContext"
        ],
        [
          "pick",
          "ui",
          "return",
          "Return explicit choice",
          "",
          "ui.Coordinator.conversationChoiceCallbacks"
        ],
        [
          "ui",
          "svc",
          "cmd",
          "RelaunchDashboardSession / SwitchSession",
          "Captured choice and scope; application revalidates bindings and publishes explicit lifecycle outcome.",
          "api.Service.SwitchSession"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Reserve and validate activation",
          "Recheck session/card availability and native binding before publication.",
          "session.Manager.reserveForActivation"
        ],
        [
          "mgr",
          "mgr",
          "io",
          "Validate saved directory exists",
          "Missing workspaces fail with restoration guidance; never recreate an empty replacement.",
          "session.validateSessionWorkspace"
        ],
        [
          "mgr",
          "drv",
          "call",
          "Build native resume args",
          "Generic --session; Codex resume; Claude --resume.",
          "driver.GenericCLIDriver.SetSession"
        ],
        [
          "mgr",
          "drv",
          "call",
          "Codex resume <id>",
          "",
          "driver.CodexCLIDriver.SetSession"
        ],
        [
          "mgr",
          "drv",
          "call",
          "Claude --resume <id>",
          "",
          "driver.ClaudeCodeDriver.SetSession"
        ],
        [
          "drv",
          "drv",
          "self",
          "AGY --resume <id>",
          "Pass the selected ID as one argument. An empty ID yields no resume arguments.",
          "driver.AntigravityCLIDriver.SetSession"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Publish checked activation",
          "Preserve dashboard membership and saved workspace identity.",
          "session.Manager.SwitchAgentWithChoiceCheckedContext"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.prepareConversation",
          "ui.Coordinator.requestSwitch",
          "session.savedTemporaryRoot",
          "session.validateConversationChoice",
          "views.AgentSwitchView.SetRows",
          "views.AgentSwitchView.handleKey",
          "views.ConversationChoiceView.RefreshContext",
          "views.ConversationChoiceView.SelectedOption",
          "views.ConversationChoiceView.Update",
          "session.activationArgs"
        ]
      }
    },
    "control": {
      "title": "Authenticated discovery and session control",
      "summary": "An authenticated activation with deployed Dashboard Control manages cards and sessions in its linked dashboard. Workspace discovery reads the global registry.",
      "participants": [
        [
          "o",
          "orchestrator"
        ],
        [
          "http",
          "mcp.Runtime"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "o",
          "http",
          "io",
          "List cards and sessions",
          "",
          "mcp.addDiscoveryTools"
        ],
        [
          "http",
          "svc",
          "call",
          "ResolveCaller from deployed credential",
          "Permission is captured per activation and preserved on relaunch.",
          "api.Service.ResolveCaller"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Validate published live Dashboard Control",
          "",
          "session.Manager.ResolveDashboardCaller"
        ],
        [
          "svc",
          "svc",
          "return",
          "Return safe paths and current activation data",
          "Listings exclude the caller; no output, environment or credentials are returned.",
          "api.Service.GetSession"
        ],
        [
          "o",
          "http",
          "io",
          "Call list_workspaces",
          "The discovery flow shows how callers resolve initial launch workspace IDs.",
          "mcp.addDiscoveryTools"
        ],
        [
          "http",
          "svc",
          "call",
          "Return registered workspaces",
          "Use the discovery IDs to build an ordered create_session request.",
          "api.Service.ListWorkspaces"
        ],
        [
          "http",
          "svc",
          "call",
          "CreateSessionWithOptions()",
          "The create request carries optional name and workspace IDs, plus a stable UUID.",
          "api.Service.CreateSessionWithOptions"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Launch in caller dashboard",
          "The saved card is rechecked before publication.",
          "api.Service.launchDashboardWithIDEvidence"
        ]
      ],
      "sources": {
        "refs": [
          "api.CardDiscovery",
          "api.Repository",
          "api.SessionDiscovery"
        ]
      }
    },
    "operations": {
      "title": "Retries, cancellation and crash recovery",
      "summary": "Lifecycle mutations are durable requests executed by a bounded worker pool.",
      "participants": [
        [
          "o",
          "orchestrator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "disk",
          "disk"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "authority",
          "api.controllerAuthority"
        ]
      ],
      "steps": [
        [
          "o",
          "svc",
          "call",
          "Submit lifecycle action with stable UUID",
          "For create_session, include the optional name and ordered workspace IDs in retry identity.",
          "api.Service.CreateSessionWithOptions"
        ],
        [
          "svc",
          "r",
          "call",
          "Replay or admit matching request",
          "Changed arguments conflict; prior outcomes remain historical.",
          "api.OperationRunner.Replay"
        ],
        [
          "r",
          "disk",
          "io",
          "Persist intent before queueing",
          "Four workers, 32 queued requests, five-minute operation deadline.",
          "api.OperationRunner.accept"
        ],
        [
          "r",
          "mgr",
          "cmd",
          "Revalidate authority, execute effect",
          "Controller or narrowly scoped notification authority is checked in the shared runner. HTTP disconnect ends waiting, not admitted work.",
          "api.OperationRunner.execute"
        ],
        [
          "r",
          "authority",
          "call",
          "Validate controller task scope",
          "Controller mutations retain their live credential and dashboard checks. Notification tasks use their own restricted policy.",
          "api.controllerAuthority.validate"
        ],
        [
          "r",
          "disk",
          "io",
          "Persist outcome and safe partial effects",
          "A final-write failure returns observed target IDs with a durability warning. Terminal human operations are retained up to the journal limit.",
          "api.OperationRunner.finishLocked"
        ],
        [
          "o",
          "r",
          "call",
          "Poll / cancel operation",
          "A cancellation after an irreversible effect may arrive too late.",
          "api.OperationRunner.Cancel"
        ],
        [
          "r",
          "r",
          "self",
          "On restart mark unfinished interrupted",
          "Inspect current sessions; do not repeat unknown effects.",
          "api.OperationRunner.loadRecord"
        ]
      ],
      "sources": {
        "refs": [
          "api.operationResult",
          "api.taskAuthority",
          "api.controllerAuthority.validate",
          "api.controllerAuthority.monitor"
        ]
      }
    },
    "send": {
      "title": "Send an orchestrator task through shared delivery",
      "summary": "Authenticate a controller, pin the target activation and admit one idempotent prompt. Delivery follows the same queue and process order as dashboard prompts.",
      "participants": [
        [
          "o",
          "orchestrator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "d",
          "api.preparedDelivery"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "s",
          "session.MessageStore"
        ]
      ],
      "steps": [
        [
          "o",
          "svc",
          "io",
          "SendMessage(UUID, target, activation)",
          "Single-line UTF-8, at most 2 KiB. Replay checks run before admission; complex instructions live in files.",
          "api.Service.SendMessage"
        ],
        [
          "svc",
          "mgr",
          "call",
          "ReserveMessageAdmission",
          "",
          "session.Manager.ReserveMessageAdmission"
        ],
        [
          "svc",
          "r",
          "call",
          "SubmitWithAdmission",
          "",
          "api.OperationRunner.SubmitWithAdmission"
        ],
        [
          "r",
          "d",
          "call",
          "publish(persistAcceptance)",
          "",
          "api.preparedDelivery.publish"
        ],
        [
          "d",
          "mgr",
          "call",
          "PublishMessageAdmission",
          "",
          "session.Manager.PublishMessageAdmission"
        ],
        [
          "mgr",
          "s",
          "io",
          "Create intent + journal acceptance",
          "",
          "session.MessageStore.CreateIntentWithAdmission"
        ],
        [
          "r",
          "d",
          "go",
          "submission() callback",
          "",
          "api.preparedDelivery.submission"
        ],
        [
          "d",
          "mgr",
          "call",
          "SubmitMessage",
          "",
          "session.Manager.SubmitMessage"
        ],
        [
          "svc",
          "o",
          "return",
          "Bounded operation result",
          "Dispatcher admission deliberately does not use this wait.",
          "api.OperationRunner.submit"
        ]
      ],
      "sources": {
        "refs": [
          "api.preparedDelivery.arguments"
        ],
        "files": [
          "internal/api/messaging_shared_delivery_test.go"
        ]
      }
    },
    "reports": {
      "title": "Save a report and wake the original sender",
      "summary": "Completed, blocked and question reports save a pending notification atomically; the worker returns without waiting for delivery.",
      "participants": [
        [
          "w",
          "agent"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "r",
          "api.OperationRunner"
        ]
      ],
      "steps": [
        [
          "w",
          "svc",
          "io",
          "report_reply + stable UUID",
          "Call report_reply through the available MCP client and reuse the request ID on retries.",
          "mcp.addMessagingTools"
        ],
        [
          "svc",
          "mgr",
          "call",
          "ReportMessage",
          "Authenticate the exact recipient activation and use its card attribution. Dashboard Control is not required.",
          "session.Manager.ReportMessage"
        ],
        [
          "svc",
          "w",
          "return",
          "Return a structured rejection on error",
          "A rejected report returns stable error details in structured content, plus the text payload.",
          "mcp.messageError"
        ],
        [
          "mgr",
          "s",
          "io",
          "Save report + pending obligation",
          "Save the report, its card identity, and any pending wake-up together. Identical retries return the original saved reply.",
          "session.MessageStore.RecordReplyWithAuthor"
        ],
        [
          "s",
          "s",
          "self",
          "signalLocked wakes dispatcher",
          "The same change channel also wakes existing reply waiters.",
          "session.MessageStore.signalLocked"
        ],
        [
          "svc",
          "w",
          "return",
          "Return saved reply",
          "Does not wait for prompt delivery.",
          "api.Service.ReportReply"
        ],
        [
          "r",
          "s",
          "go",
          "Read pending report snapshots",
          "",
          "session.MessageStore.Notifications"
        ]
      ],
      "sources": {
        "refs": [
          "session.MessageReply",
          "session.ReplyNotification",
          "session.PendingNotification",
          "session.NotificationState"
        ],
        "files": [
          "internal/session/messaging_test.go",
          "internal/session/messaging_review_test.go",
          "kankuro_skills/kankuro-puppet/SKILL.md"
        ]
      }
    },
    "trust": {
      "title": "Prepare and remove exact workspace trust",
      "summary": "Kankuro prepares the actual workspace before spawn. Temporary-session cleanup removes exact grants using the recorded driver set.",
      "participants": [
        [
          "a",
          "action"
        ],
        [
          "m",
          "session.Manager"
        ],
        [
          "k",
          "disk"
        ],
        [
          "g",
          "driver.GenericCLIDriver"
        ],
        [
          "d",
          "driver.AntigravityCLIDriver"
        ],
        [
          "f",
          "settings"
        ],
        [
          "p",
          "pty"
        ]
      ],
      "steps": [
        [
          "a",
          "m",
          "call",
          "Launch or relaunch",
          "Resolve the original or saved temporary working directory.",
          "session.Manager.startSessionCore"
        ],
        [
          "m",
          "k",
          "io",
          "Initialize a new empty checkpoint",
          "Record the exact temporary path before publishing pending workspace identity.",
          "session.Manager.initializeWorkspaceTrust"
        ],
        [
          "m",
          "k",
          "io",
          "Record the trust driver before writing",
          "Launch, relaunch and switch record the resolved driver’s trust identifier when tracking is available.",
          "session.Manager.markWorkspaceTrust"
        ],
        [
          "m",
          "d",
          "call",
          "PrepareWorkspace(ctx, directory)",
          "Normalize the path, validate AGY settings, and classify failures before replacement.",
          "driver.AntigravityCLIDriver.PrepareWorkspace"
        ],
        [
          "d",
          "f",
          "io",
          "Update trustedWorkspaces",
          "Add the exact absolute path and preserve other JSON settings.",
          "driver.updateAgyTrust"
        ],
        [
          "m",
          "p",
          "call",
          "Spawn in the prepared directory",
          "The child receives the same working directory.",
          "driver.GenericCLIDriver.Spawn"
        ],
        [
          "m",
          "k",
          "io",
          "Read temporary trust checkpoint",
          "A tracked empty set skips settings. Missing metadata on a legacy session triggers the all-driver sweep.",
          "session.Manager.removeTemporaryWorkspaceTrust"
        ],
        [
          "m",
          "f",
          "io",
          "Remove exact recorded grants",
          "Absent grants are harmless. Real settings errors retain the cleanup obligation for retry.",
          "driver.RemoveWorkspaceTrust"
        ]
      ],
      "sources": {
        "refs": [
          "driver.CodexCLIDriver.PrepareWorkspace",
          "driver.ClaudeCodeDriver.PrepareWorkspace",
          "driver.CodexCLIDriver.WorkspaceTrustID",
          "driver.ClaudeCodeDriver.WorkspaceTrustID",
          "driver.AntigravityCLIDriver.WorkspaceTrustID",
          "driver.prepareTrust",
          "driver.resolveAgySettingsPath",
          "driver.atomicTrustWrite",
          "session.workspaceTrustCapability",
          "session.workspaceTrustRecord",
          "session.Manager.writeWorkspaceTrust"
        ],
        "files": [
          "internal/driver/trust.go",
          "internal/session/workspace_trust.go"
        ]
      }
    },
    "card-delete": {
      "title": "Confirm global deletion from the card owner",
      "summary": "Foreign current, saved and pending references require explicit human consent.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "u",
          "dash",
          "key",
          "Delete owned card; review impact",
          "",
          "views.Dashboard.handleDeleteCard"
        ],
        [
          "c",
          "svc",
          "call",
          "Prepare card deletion summary",
          "",
          "api.Service.PrepareHumanCardDeletion"
        ],
        [
          "svc",
          "mgr",
          "call",
          "WithCardReferencesAndSnapshot",
          "",
          "session.Manager.WithCardReferencesAndSnapshot"
        ],
        [
          "svc",
          "dash",
          "return",
          "ShowCardDeletionImpact for foreign refs",
          "",
          "views.Dashboard.ShowCardDeletionImpact"
        ],
        [
          "u",
          "svc",
          "key",
          "Confirm token and consent through the deletion capability",
          "Rechecks owner, revision, expiry and reference-set digest before effects.",
          "api.Service.ConfirmHumanCardDeletion"
        ],
        [
          "svc",
          "repo",
          "call",
          "BeginCardDeletionWithPending atomically",
          "Tombstone closes admission and retains unpublished temporary cleanup identities.",
          "config.FileRepository.BeginCardDeletionWithPending"
        ],
        [
          "svc",
          "svc",
          "call",
          "Drain activations and retry cleanup",
          "The service preserves completed trust checkpoints while card or dashboard deletion can replay them.",
          "api.Service.RetryCardDeletion"
        ]
      ],
      "sources": {
        "refs": [
          "api.CardDeletionPreflight",
          "api.CardDeletionResult",
          "api.cardConfirmation",
          "api.cardImpactDigest",
          "api.cardPendingCleanup",
          "api.tombstoneWriter"
        ]
      }
    },
    "stop-delete": {
      "title": "Stop and delete with truthful effects",
      "summary": "Waiting still means a live process; stop before switching or deleting.",
      "participants": [
        [
          "o",
          "orchestrator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "o",
          "svc",
          "call",
          "StopSession(UUID, target)",
          "",
          "api.Service.StopSession"
        ],
        [
          "svc",
          "mgr",
          "call",
          "KillDetailed reserves teardown",
          "Pending messages are invalidated; in-flight input drains before teardown.",
          "session.Manager.killDetailed"
        ],
        [
          "mgr",
          "drv",
          "io",
          "Terminate process group",
          "",
          "driver.GenericCLIDriver.Kill"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Revoke token and persist terminated record",
          "",
          "session.Manager.revokeSessionActivationLocked"
        ],
        [
          "o",
          "svc",
          "call",
          "DeleteSession(UUID, target)",
          "",
          "api.Service.DeleteSession"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Remove the idle terminated session",
          "Only applicable temporary trust grants are checked. A settings error retains the session for retry.",
          "session.Manager.RemoveDetailed"
        ],
        [
          "mgr",
          "store",
          "io",
          "Remove recipient message content",
          "Compact send receipts prevent old requests from resubmitting evicted/deleted content. Release durable definitions and matching pending one-shots.",
          "session.MessageStore.DeleteRecipient"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "recovery": {
      "title": "Recover obligations without replaying input",
      "summary": "Saved reports persist, but processes restore terminated and replacement activations inherit no wake-ups.",
      "participants": [
        [
          "mgr",
          "session.Manager"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "r",
          "api.OperationRunner"
        ]
      ],
      "steps": [
        [
          "mgr",
          "mgr",
          "self",
          "Restore sessions as terminated",
          "",
          "session.Data.restore"
        ],
        [
          "mgr",
          "s",
          "call",
          "Recover unfinished sends as uncertain",
          "Existing behavior applies to notification child messages as well. The store removes orphaned recurring definitions. The scheduler handles elapsed ticks separately.",
          "session.MessageStore.Recover"
        ],
        [
          "r",
          "r",
          "io",
          "Load journal; mark interrupted operations",
          "",
          "api.OperationRunner.loadRecord"
        ],
        [
          "r",
          "s",
          "call",
          "Read retained pending/accepted reports",
          "",
          "session.MessageStore.Notifications"
        ],
        [
          "r",
          "r",
          "self",
          "Accepted: reconcile delivery evidence",
          "Recovered accepted/submitting child messages are uncertain and are not replayed.",
          "api.OperationRunner.reconcileNotification"
        ],
        [
          "r",
          "s",
          "io",
          "Never admitted + stale target: unavailable",
          "A resumed activation is not the original destination.",
          "api.OperationRunner.dispatchNotification"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "dashboard": {
      "title": "Render owned sessions, cards and session center",
      "summary": "The dashboard keeps its three-pane layout. Center reports or workspace facts replace terminal artwork/output; session actions remain in the session list. A scoped message status temporarily reserves one row at the top of the dashboard.",
      "participants": [
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "cards",
          "components.CardList"
        ],
        [
          "list",
          "components.SessionListItem"
        ],
        [
          "panel",
          "components.SessionCenter"
        ]
      ],
      "steps": [
        [
          "dash",
          "dash",
          "call",
          "Apply contract inventory and retain identity selection",
          "Resolve saved puppet references and carry detached PNG samples into card and session rows.",
          "views.Dashboard.SetInventory"
        ],
        [
          "dash",
          "cards",
          "call",
          "Show the cards that fit",
          "The card list uses pane height to size its pages. The ID Cards title includes a page count when needed.",
          "views.Dashboard.renderCardsPane"
        ],
        [
          "list",
          "list",
          "self",
          "Render session metadata and available action hints",
          "",
          "components.SessionListItem.Description"
        ],
        [
          "dash",
          "panel",
          "call",
          "Synchronize selected stable session",
          "Changing identity clears unrelated content; activation changes do not.",
          "views.Dashboard.syncCenterSelection"
        ],
        [
          "panel",
          "panel",
          "self",
          "Render reports or workspace facts in available area",
          "Report headers show the reporting activation’s saved card name. Without reports, the body displays tracked Git changes or directory facts.",
          "components.SessionCenter.View"
        ],
        [
          "dash",
          "dash",
          "self",
          "Keep pane alignment across sizes",
          "No live terminal output subscription.",
          "views.Dashboard.renderCenterPane"
        ],
        [
          "dash",
          "dash",
          "self",
          "Render applicable dashboard shortcuts",
          "Lowercase m opens the composer on a live session and uppercase M opens the MCP list.",
          "views.Dashboard.footerText"
        ]
      ],
      "sources": {
        "files": []
      }
    },
    "workspace": {
      "title": "Keep main and sub-workspace identity",
      "summary": "Initial launch prepares the selected main and sub-workspaces. Relaunch uses the saved paths and deployed copies.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "svc",
          "mgr",
          "call",
          "Launch with an effective card",
          "The current initial launch selection supplies the main and sub-workspace registry IDs.",
          "api.Service.launchDashboardWithIDEvidence"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Prepare the absolute working directory",
          "Temporary copies and their trust checkpoints share a normalized path.",
          "session.Manager.prepareWorkspace"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Prepare selected copies",
          "Serialize copy ownership and collect this launch’s descriptors under the same gate.",
          "session.Manager.prepareSubWorkspacesSnapshot"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Stage and publish copies",
          "Reuse owned copies and retain shared manifest entries.",
          "session.copyAndPublishSubWorkspace"
        ],
        [
          "mgr",
          "svc",
          "return",
          "Publish workspace identity",
          "Save the original and working paths and the launch’s own sub-workspace descriptors.",
          "session.Manager.startSessionCore"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Relaunch with saved paths",
          "Reuse the saved working directory and the deployed copy information.",
          "session.Manager.relaunchWithChoiceContext"
        ],
        [
          "svc",
          "svc",
          "self",
          "Inspect actual paths",
          "Session inspection reports recorded paths and descriptors.",
          "api.Service.GetSession"
        ]
      ],
      "sources": {
        "refs": [
          "session.Manager.RelaunchWithChoiceCheckedContext",
          "session.Manager.cleanupNewTemporaryWorkspace",
          "session.Manager.resolveWorkspacePath",
          "session.preparedSubWorkspaceDescriptors"
        ]
      }
    },
    "mcp-config": {
      "title": "Deploy MCP credentials in the workspace",
      "summary": "Each activation rotates its token and writes the selected servers to one workspace-local config.",
      "participants": [
        [
          "mgr",
          "session.Manager"
        ],
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "mgr",
          "mgr",
          "self",
          "Create pending activation credential",
          "",
          "session.Manager.prepareActivationMCPConfig"
        ],
        [
          "mgr",
          "drv",
          "io",
          "Serialize complete selected MCP configuration",
          "Built-in Kankuro receives current endpoint and bearer; credentials are not copied into operation journals.",
          "driver.GenericCLIDriver.SelectMCPs"
        ],
        [
          "drv",
          "disk",
          "io",
          "Atomically replace .kankuro/mcp-servers.json",
          "Separate temporary workspaces isolate credentials.",
          "driver.writeWorkspaceMCPConfig"
        ],
        [
          "mgr",
          "drv",
          "io",
          "On relaunch refresh only Kankuro entry",
          "Preserve ordinary MCP entries and workspace metadata.",
          "driver.RefreshKankuroMCP"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "Revoke credential when activation ends",
          "",
          "session.Manager.revokeAuthorityLocked"
        ],
        [
          "mgr",
          "disk",
          "io",
          "Remove entry only when credential matches",
          "Stopping an older shared-workspace activation must not remove the newer token.",
          "driver.RemoveKankuroMCPIfAuthorizationMatches"
        ]
      ],
      "sources": {
        "refs": [
          "driver.MCPConfigPath",
          "session.activationEnv",
          "session.syncActivationMCPConfig"
        ]
      }
    },
    "skills": {
      "title": "Use the built-in puppet skill for registration",
      "summary": "Selecting Kankuro MCP deploys access and puppet-protocol skills; registration guidance lives in the skill.",
      "participants": [
        [
          "main",
          "root.main"
        ],
        [
          "cfg",
          "config.FileRepository"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "main",
          "cfg",
          "call",
          "Inject both embedded skill byte arrays",
          "",
          "config.SetBuiltinKankuroPuppetSkillContent"
        ],
        [
          "svc",
          "svc",
          "self",
          "Ensure access and puppet skills are selected",
          "Automatically append only the missing built-in skills.",
          "api.appendKankuroAccessSkill"
        ],
        [
          "svc",
          "drv",
          "io",
          "Deploy selected skills in driver folder",
          "",
          "driver.GenericCLIDriver.SetSkills"
        ],
        [
          "drv",
          "disk",
          "io",
          "Resolve embedded content and write skill",
          "The root owns go:embed; config owns synchronized cloned bytes.",
          "driver.writeBuiltinSkill"
        ],
        [
          "drv",
          "disk",
          "io",
          "Synchronize configured instructions",
          "Preserve configured card and persona instructions. The installed instructions describe MCP access through mcp-cli.",
          "driver.syncInstructionFile"
        ]
      ],
      "sources": {
        "refs": [
          "config.BuiltinMCPs",
          "config.BuiltinSkills",
          "config.GetBuiltinSkillContent",
          "driver.writeInstructionFile",
          "driver.appendMCPInstruction"
        ]
      }
    },
    "dashboard-details": {
      "title": "Create or edit a dashboard",
      "summary": "The initial list owns name/description forms and immutable selection IDs.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "list",
          "views.DashboardList"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "u",
          "list",
          "key",
          "n / e; edit name and description",
          "",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "list",
          "call",
          "updateForm: validate nonempty name",
          "",
          "views.DashboardList.updateForm"
        ],
        [
          "list",
          "c",
          "cmd",
          "Save callback captures view generation",
          "",
          "ui.Coordinator.dashboardListCallbacks"
        ],
        [
          "c",
          "svc",
          "call",
          "CreateDashboard / UpdateDashboardDetails",
          "",
          "api.Service.CreateDashboard"
        ],
        [
          "svc",
          "repo",
          "call",
          "UpdateDashboardDetails: active owner only",
          "",
          "config.FileRepository.UpdateDashboardDetails"
        ],
        [
          "c",
          "svc",
          "call",
          "ListDashboards includes recovery entries",
          "",
          "api.Service.ListDashboards"
        ],
        [
          "c",
          "list",
          "call",
          "SetDashboards preserves selected ID",
          "",
          "views.DashboardList.SetDashboards"
        ]
      ],
      "sources": {
        "refs": [
          "config.Dashboard",
          "config.FileRepository.CreateDashboard",
          "config.FileRepository.ListDashboards",
          "config.FileRepository.UpdateDashboardDetails",
          "config.FileRepository.loadDashboardsLocked",
          "config.dashboardsFile",
          "config.validateDashboard"
        ]
      }
    },
    "navigation": {
      "title": "Open a dashboard and return to the list",
      "summary": "Enter opens its card/session view; Esc returns without stopping sessions. Changing dashboard scope also closes any rename draft, so it cannot leak into a reopened dashboard.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "list",
          "views.DashboardList"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "u",
          "list",
          "key",
          "Enter on active dashboard",
          "",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "c",
          "msg",
          "DashboardOpenRequestedMsg",
          "Captures dashboard identity and increments view generation.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "dash",
          "call",
          "SetDashboardScope and cached view",
          "",
          "views.Dashboard.SetDashboardScope"
        ],
        [
          "c",
          "svc",
          "call",
          "ReadDashboardOverview(openedID)",
          "",
          "api.Service.ReadDashboardOverview"
        ],
        [
          "u",
          "dash",
          "key",
          "Esc requests dashboard list",
          "",
          "views.Dashboard.handleKey"
        ],
        [
          "dash",
          "c",
          "msg",
          "DashboardListRequestedMsg",
          "Drops the center subscription and invalidates old scoped results.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "u",
          "list",
          "key",
          "Esc stays; q quits",
          "Default Bubbles quit bindings are disabled. Forms and confirmations retain Escape cancellation.",
          "views.DashboardList.Update"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.Init",
          "ui.Coordinator.dashboardListCallbacks",
          "ui.Coordinator.guardKey",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.prepareConversation",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.handleSpecialMessages",
          "ui.Coordinator.navigateTo",
          "ui.Coordinator.refreshDashboardList",
          "ui.Coordinator.resizeAll",
          "ui.NewCoordinator",
          "ui.cardDeletionPreflightCommand",
          "ui.confirmCardDeletionCommand",
          "ui.convertViewType",
          "ui.dashboardDeletionStatus",
          "ui.dashboardDeletionSummary",
          "ui.dashboardListCommand",
          "ui.retryCardDeletionCommand",
          "views.Dashboard.SetDashboardName",
          "views.Dashboard.SetDashboardScope",
          "views.Dashboard.SetSize",
          "views.Dashboard.ShowCardDeletionImpact",
          "views.Dashboard.Update",
          "views.Dashboard.View",
          "views.Dashboard.footerText",
          "views.Dashboard.handleDeleteCard",
          "views.Dashboard.handleEdit",
          "views.Dashboard.handleEnter",
          "views.Dashboard.handleKey",
          "views.Dashboard.handleSessionEnter",
          "views.Dashboard.handleSwitch",
          "views.Dashboard.renderBase",
          "views.Dashboard.updateCardImpact",
          "views.DashboardList",
          "views.DashboardList.Init",
          "views.DashboardList.SetDashboards",
          "views.DashboardList.SetSize",
          "views.DashboardList.Update",
          "views.DashboardList.View",
          "views.DashboardList.confirmDeletion",
          "views.DashboardList.openForm",
          "views.DashboardList.renderPage",
          "views.DashboardList.retryDeletion",
          "views.DashboardList.selected",
          "views.DashboardList.updateConfirmation",
          "views.DashboardList.updateForm",
          "views.DashboardListCallbacks",
          "views.NewDashboardList",
          "views.dashboardItem",
          "views.dashboardItem.Description",
          "views.dashboardItem.FilterValue",
          "views.dashboardItem.Title",
          "views.dashboardListMode"
        ]
      }
    },
    "caller-scope": {
      "title": "Derive MCP scope from the live caller",
      "summary": "A shared card never shares the sessions launched from it.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "mcp",
          "mcp.Runtime"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "scope",
          "api.persistedDashboardScope"
        ]
      ],
      "steps": [
        [
          "u",
          "mcp",
          "io",
          "list_cards / list_sessions / get_session",
          "",
          "mcp.addDiscoveryTools"
        ],
        [
          "mcp",
          "svc",
          "call",
          "ResolveCaller(token)",
          "",
          "api.Service.ResolveCaller"
        ],
        [
          "svc",
          "mgr",
          "call",
          "ResolveDashboardCaller(token)",
          "",
          "session.Manager.ResolveDashboardCaller"
        ],
        [
          "svc",
          "scope",
          "call",
          "DashboardForSession: persisted membership",
          "",
          "api.persistedDashboardScope.DashboardForSession"
        ],
        [
          "svc",
          "scope",
          "call",
          "AllowsCard: owner match or shared",
          "",
          "api.persistedDashboardScope.AllowsCard"
        ],
        [
          "svc",
          "scope",
          "call",
          "AllowsSession: exact session dashboard",
          "",
          "api.persistedDashboardScope.AllowsSession"
        ],
        [
          "svc",
          "mcp",
          "return",
          "Discovery includes dashboard/card state",
          "Human navigation is absent from caller authority.",
          "api.Service.ListSessions"
        ]
      ],
      "sources": {
        "refs": [
          "contracts.DashboardInventory",
          "api.New",
          "api.Service.GetSession",
          "api.Service.ListSessions",
          "api.Service.ResolveCaller",
          "api.Service.authorizeExistingOperation",
          "api.Service.deletedCardIDs",
          "api.Service.inspectionFromScopedSnapshot",
          "api.Service.listCardsForCaller",
          "api.dashboardWriter",
          "api.hasForeignCardReferences",
          "api.inspectionFromSnapshot",
          "api.membershipInventory",
          "api.membershipInventory.activeDashboard",
          "api.membershipInventory.allowsCard",
          "api.membershipInventory.allowsSession",
          "api.membershipInventory.hasTombstone",
          "api.newMembershipInventory",
          "api.persistedDashboardScope",
          "api.persistedDashboardScope.AllowsCard",
          "api.persistedDashboardScope.AllowsSession",
          "api.persistedDashboardScope.DashboardForSession",
          "api.persistedDashboardScope.SessionDashboard",
          "api.persistedDashboardScope.inventory",
          "api.persistedDashboardScope.validateScopeInventory",
          "api.scopedCardWriter",
          "api.sessionInDashboard",
          "api.sessionUsesCard",
          "session.Manager.List",
          "session.Manager.SetNameDetailedChecked",
          "session.Manager.ShutdownStarted",
          "session.Manager.listLocked",
          "session.NewManager",
          "session.Session.data",
          "session.Session.snapshot"
        ]
      }
    },
    "manual-session": {
      "title": "Attach, name a launch, stop or remove an owned session",
      "summary": "Manual session actions use shared dashboard policy. Launch-time naming can attach; existing-session rename has a separate scoped result and is traced in the rename flows.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "launch",
          "views.SessionLauncher"
        ]
      ],
      "steps": [
        [
          "u",
          "c",
          "key",
          "Attach selected session",
          "",
          "ui.Coordinator.requestAttach"
        ],
        [
          "c",
          "svc",
          "call",
          "AttachInDashboard checks at subscription",
          "",
          "api.Service.AttachInDashboard"
        ],
        [
          "svc",
          "mgr",
          "call",
          "AttachChecked returns handle",
          "",
          "session.Manager.AttachChecked"
        ],
        [
          "c",
          "c",
          "call",
          "ScopedAttachReadyMsg rejects stale handles",
          "",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "launch",
          "svc",
          "call",
          "RenameDashboardSession",
          "Launcher naming still attaches after success. Existing-session e rename uses DashboardSessionRenamedMsg and only refreshes.",
          "api.Service.RenameDashboardSession"
        ],
        [
          "c",
          "svc",
          "call",
          "StopDashboardSession validates owned target",
          "",
          "api.Service.StopDashboardSession"
        ],
        [
          "c",
          "svc",
          "call",
          "RemoveDashboardSession retains removal guards",
          "",
          "api.Service.RemoveDashboardSession"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.requestAttach",
          "ui.scopedAttachCommand",
          "ui.sessionActions.launch",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.launchWorkspace",
          "ui.sessionActions.activate",
          "ui.sessionActions.activate",
          "session.Manager.AttachChecked",
          "views.SessionLauncher.Reset",
          "views.SessionLauncher.SetNameResult",
          "views.SessionLauncher.handleNameSubmit"
        ]
      }
    },
    "card-recovery": {
      "title": "Retry failed unpublished-workspace cleanup",
      "summary": "A cancelled launch can fail to remove its temporary copy or trust entries.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "svc",
          "mgr",
          "call",
          "ReserveCardDeletion prevents parallel retry",
          "",
          "session.Manager.ReserveCardDeletion"
        ],
        [
          "svc",
          "mgr",
          "call",
          "CancelPendingCardReferences; wait",
          "",
          "session.Manager.CancelPendingCardReferences"
        ],
        [
          "svc",
          "mgr",
          "call",
          "WaitCardReferences drains launch cleanup",
          "",
          "session.Manager.WaitCardReferences"
        ],
        [
          "svc",
          "svc",
          "call",
          "cleanupCardPending reads durable paths",
          "",
          "api.Service.cleanupCardPending"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Remove residual data at saved paths",
          "Preserve the trust checkpoint across failed manifest writes and overlapping deletions.",
          "session.Manager.RemoveResidual"
        ],
        [
          "svc",
          "repo",
          "call",
          "SaveCardDeletionPending(error or cleaned)",
          "",
          "config.FileRepository.SaveCardDeletionPending"
        ],
        [
          "svc",
          "repo",
          "call",
          "FinishCardDeletion only after all cleaned",
          "",
          "config.FileRepository.FinishCardDeletion"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Retire eligible trust checkpoints",
          "After card deletion completes, keep checkpoints still referenced by another cascade.",
          "session.Manager.RetireCompletedWorkspaceTrust"
        ],
        [
          "repo",
          "disk",
          "io",
          "Keep non-executable tombstone for history",
          "",
          "config.CardTombstone"
        ]
      ],
      "sources": {
        "refs": [
          "api.Service.ConfirmCardDeletion",
          "api.Service.PreflightCardDeletion",
          "api.Service.RetryCardDeletion",
          "api.Service.cardOwnedBy",
          "api.Service.cleanupCardPending",
          "api.Service.validateCardConfirmationLocked",
          "api.Service.validateDeletionInventory",
          "api.Service.validateDeletionOwner",
          "api.cardImpactDigest",
          "api.cardPendingCleanup",
          "config.CardDeletionPending",
          "config.CardTombstone",
          "config.FileRepository.BeginCardDeletion",
          "config.FileRepository.BeginCardDeletionWithPending",
          "config.FileRepository.FinishCardDeletion",
          "config.FileRepository.ListCardTombstones",
          "config.FileRepository.SaveCardDeletionPending",
          "config.FileRepository.checkCardNotTombstonedLocked",
          "config.FileRepository.loadCardTombstonesLocked",
          "config.cardTombstonesFile",
          "config.validateNewCardPending",
          "session.Manager.RemoveResidual"
        ]
      }
    },
    "deleted-session": {
      "title": "Continue using a session after its card is deleted",
      "summary": "Existing foreign activations survive; a stopped session can switch to a different card.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "mgr",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "svc",
          "c",
          "return",
          "ReadDashboardData includes CardDeleted",
          "",
          "api.Service.ReadDashboardOverview"
        ],
        [
          "c",
          "dash",
          "call",
          "Session description names deleted card",
          "",
          "components.SessionListItem.Description"
        ],
        [
          "u",
          "dash",
          "key",
          "Enter blocks deleted-card relaunch",
          "",
          "views.Dashboard.handleSessionEnter"
        ],
        [
          "u",
          "svc",
          "key",
          "Stop and select a different available card",
          "",
          "api.Service.SwitchInDashboard"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Switch preserves session dashboard and files",
          "",
          "session.Manager.SwitchAgentWithChoiceCheckedContext"
        ],
        [
          "mgr",
          "mgr",
          "call",
          "Data.restore keeps saved bindings on restart",
          "",
          "session.Data.restore"
        ]
      ],
      "sources": {
        "refs": [
          "components.SessionListItem.Description"
        ]
      }
    },
    "delete-dashboard": {
      "title": "Delete owned sessions and cards as a recoverable cascade",
      "summary": "Deleting the owner also deletes its shared cards globally after foreign-impact confirmation.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "list",
          "views.DashboardList"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "u",
          "list",
          "key",
          "Delete dashboard; review cascade summary",
          "",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "svc",
          "call",
          "PreflightDashboardDeletion",
          "",
          "api.Service.PreflightDashboardDeletion"
        ],
        [
          "svc",
          "svc",
          "call",
          "prepareDashboardDeletion captures all effects",
          "",
          "api.Service.prepareDashboardDeletion"
        ],
        [
          "u",
          "svc",
          "key",
          "ConfirmDashboardDeletion with consent",
          "",
          "api.Service.ConfirmDashboardDeletion"
        ],
        [
          "svc",
          "repo",
          "call",
          "BeginDashboardDeletion before teardown",
          "",
          "config.FileRepository.BeginDashboardDeletion"
        ],
        [
          "svc",
          "mgr",
          "call",
          "CancelDashboardAdmissions for owned scope",
          "",
          "session.Manager.CancelDashboardAdmissions"
        ],
        [
          "svc",
          "mgr",
          "call",
          "WaitDashboardAdmissions without locks",
          "",
          "session.Manager.WaitDashboardAdmissions"
        ],
        [
          "svc",
          "svc",
          "call",
          "Run and checkpoint cascade cleanup",
          "Trust checkpoints remain available through overlapping or repeated deletion effects.",
          "api.Service.runDashboardDeletion"
        ]
      ],
      "sources": {
        "refs": [
          "api.DashboardDeletionPreflight",
          "api.Service.PreflightDashboardDeletion",
          "api.Service.prepareDashboardDeletion",
          "api.dashboardConfirmation",
          "api.dashboardImpactDigest",
          "ui.Coordinator.dashboardListCallbacks",
          "ui.Coordinator.refreshDashboardList",
          "ui.cardDeletionPreflightCommand",
          "ui.confirmCardDeletionCommand",
          "ui.dashboardDeletionStatus",
          "ui.dashboardDeletionSummary",
          "ui.dashboardListCommand",
          "ui.retryCardDeletionCommand",
          "config.DashboardTombstone",
          "config.dashboardTombstonesFile",
          "session.AdmissionSnapshot",
          "session.Manager.CancelDashboardAdmissions",
          "session.Manager.ReserveCardDeletion",
          "session.Manager.ReserveDashboardDeletion",
          "session.Manager.WaitDashboardAdmissions",
          "session.Manager.WithAdmissionSnapshot"
        ]
      }
    },
    "cascade-recovery": {
      "title": "Recover partial dashboard cleanup after restart",
      "summary": "The durable manifest survives removed memory rows and failed writes. Delete or Backspace resumes its checkpointed effects.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "list",
          "views.DashboardList"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "store",
          "session.MessageStore"
        ]
      ],
      "steps": [
        [
          "u",
          "list",
          "key",
          "Delete / Backspace retries",
          "The dashboard is already deleting, so resume its durable manifest without repeating initial confirmation.",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "list",
          "call",
          "Clear error; resume deletion",
          "",
          "views.DashboardList.retryDeletion"
        ],
        [
          "list",
          "svc",
          "call",
          "RetryDashboardDeletion loads manifest",
          "",
          "api.Service.RetryDashboardDeletion"
        ],
        [
          "svc",
          "svc",
          "call",
          "removeDashboardSession checks identity",
          "",
          "api.Service.removeDashboardSession"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Remove the stopped session",
          "Retain the empty trust checkpoint while durable cascade progress can still replay cleanup.",
          "session.Manager.RemoveDetailedForCascade"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Replay cleanup using recorded paths",
          "The same residual removal handles unpublished launches and missing session rows. An empty trust checkpoint skips settings.",
          "session.Manager.RemoveResidual"
        ],
        [
          "svc",
          "repo",
          "call",
          "SaveDashboardDeletion after each effect",
          "",
          "config.FileRepository.SaveDashboardDeletion"
        ],
        [
          "svc",
          "svc",
          "call",
          "deleteDashboardCard retains tombstone",
          "",
          "api.Service.deleteDashboardCard"
        ],
        [
          "svc",
          "store",
          "call",
          "DeleteDashboard removes scoped history",
          " Clear recurring definitions and matching pending one-shots.",
          "session.MessageStore.DeleteDashboard"
        ],
        [
          "svc",
          "repo",
          "call",
          "FinalizeDashboardDeletion removes record last",
          "",
          "config.FileRepository.FinalizeDashboardDeletion"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Retire eligible trust checkpoints",
          "Other dashboard or card deletion manifests may still reference the same pending workspace.",
          "api.Service.retireDashboardTrust"
        ]
      ],
      "sources": {
        "refs": [
          "api.DashboardDeletionResult",
          "api.Service.ConfirmDashboardDeletion",
          "api.Service.GetDashboardDeletion",
          "api.Service.RetryDashboardDeletion",
          "api.Service.dashboardAlreadyDeleted",
          "api.Service.dashboardDeletion",
          "api.Service.deleteDashboardCard",
          "api.Service.removeDashboardSession",
          "api.Service.runDashboardDeletion",
          "api.dashboardDeletionWriter",
          "config.DashboardDeletion",
          "config.DashboardDeletionCard",
          "config.DashboardDeletionPending",
          "config.DashboardDeletionReference",
          "config.DashboardDeletionSession",
          "config.FileRepository.BeginDashboardDeletion",
          "config.FileRepository.FinalizeDashboardDeletion",
          "config.FileRepository.ListDashboardDeletions",
          "config.FileRepository.ListDashboardTombstones",
          "config.FileRepository.SaveDashboardDeletion",
          "config.FileRepository.listDashboardDeletionsLocked",
          "config.FileRepository.loadDashboardTombstonesLocked",
          "config.FileRepository.retainDashboardTombstoneLocked",
          "config.FileRepository.writeDashboardDeletionLocked",
          "config.dashboardDeletionFilename",
          "config.validTemporaryIdentity",
          "config.validateDashboardDeletion"
        ]
      }
    },
    "list-errors": {
      "title": "Show deletion preparation and recovery errors",
      "summary": "Preflight or status-inspection errors must explain why a list action failed.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "list",
          "views.DashboardList"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "u",
          "list",
          "key",
          "Delete active / Enter deleting dashboard",
          "",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "c",
          "cmd",
          "PreflightDelete / InspectDelete command",
          "",
          "ui.Coordinator.dashboardListCallbacks"
        ],
        [
          "c",
          "svc",
          "call",
          "GetDashboardDeletion or preflight",
          "",
          "api.Service.GetDashboardDeletion"
        ],
        [
          "c",
          "list",
          "call",
          "Result sets safe visible error in list mode",
          "",
          "views.DashboardList.Update"
        ],
        [
          "list",
          "list",
          "call",
          "View clips and sanitizes error text",
          "Errors are visible even when the refreshed list becomes empty.",
          "views.DashboardList.View"
        ],
        [
          "u",
          "list",
          "key",
          "Delete retries after an error",
          "Preparation failures restart preflight; partially completed deletions resume their durable manifest.",
          "views.DashboardList.Update"
        ]
      ],
      "sources": {
        "refs": [
          "views.DashboardList.Init",
          "views.DashboardList.SetDashboards",
          "views.DashboardList.SetSize",
          "views.DashboardList.Update",
          "views.DashboardList.View",
          "views.DashboardList.confirmDeletion",
          "views.DashboardList.openForm",
          "views.DashboardList.retryDeletion",
          "views.DashboardList.selected",
          "views.DashboardList.updateConfirmation",
          "views.DashboardList.updateForm",
          "views.NewDashboardList",
          "views.dashboardItem.Description",
          "views.dashboardItem.FilterValue",
          "views.dashboardItem.Title"
        ]
      }
    },
    "report-progress": {
      "title": "Progress remains silent",
      "summary": "Progress saves a correlated report with not_required notification status. The worker continues working; progress sends no wake-up.",
      "participants": [
        [
          "w",
          "agent"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "s",
          "session.MessageStore"
        ]
      ],
      "steps": [
        [
          "w",
          "svc",
          "io",
          "report_reply(kind=progress)",
          "",
          "api.Service.ReportReply"
        ],
        [
          "svc",
          "mgr",
          "call",
          "Authenticate report",
          "",
          "session.Manager.ReportMessage"
        ],
        [
          "mgr",
          "s",
          "io",
          "Save progress + not_required",
          "",
          "session.MessageStore.RecordReply"
        ],
        [
          "s",
          "s",
          "self",
          "Exclude from dispatcher snapshots",
          "Reports with not_required status and older reports without notification metadata are not dispatched.",
          "session.MessageStore.Notifications"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "notification-dispatch": {
      "title": "Dispatch a saved report without worker involvement",
      "summary": "One owned dispatcher schedules pending reports and feeds the existing bounded operation queue.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "d",
          "api.preparedDelivery"
        ]
      ],
      "steps": [
        [
          "svc",
          "r",
          "call",
          "SetOperationRunner starts dispatcher",
          "",
          "api.Service.SetOperationRunner"
        ],
        [
          "r",
          "r",
          "go",
          "startDispatcher",
          "",
          "api.OperationRunner.startDispatcher"
        ],
        [
          "r",
          "s",
          "call",
          "Notifications in report order",
          "",
          "session.MessageStore.Notifications"
        ],
        [
          "r",
          "r",
          "self",
          "Select due recipients fairly",
          "Earlier pending/accepted reports retain order per recipient; another recipient can proceed.",
          "api.dueNotifications"
        ],
        [
          "r",
          "s",
          "io",
          "Persist deterministic attempt UUID",
          "",
          "session.MessageStore.UpdateNotification"
        ],
        [
          "r",
          "mgr",
          "call",
          "ReserveReportNotification",
          "Destination comes from original message, never from reporter input.",
          "session.Manager.ReserveReportNotification"
        ],
        [
          "r",
          "d",
          "call",
          "Build delivery arguments",
          "",
          "api.preparedDelivery.arguments"
        ],
        [
          "r",
          "r",
          "call",
          "accept without waiting",
          "Reuse four workers and the existing bounded queue.",
          "api.OperationRunner.accept"
        ],
        [
          "r",
          "d",
          "call",
          "publish history + operation",
          "",
          "api.preparedDelivery.publish"
        ],
        [
          "d",
          "s",
          "io",
          "createIntent links parent to child",
          "Accepted state and message ID are saved with child intent; failed journal admission rolls history back.",
          "session.MessageStore.createIntent"
        ],
        [
          "r",
          "s",
          "io",
          "Record operation ID",
          "",
          "session.MessageStore.UpdateNotification"
        ]
      ],
      "sources": {
        "refs": [
          "api.OperationRunner.dispatchNotification",
          "api.notificationSchedule"
        ]
      }
    },
    "notification-authority": {
      "title": "Authorize one report notification",
      "summary": "A retained report permits delivery only to its original sender activation; worker Dashboard Control is not required.",
      "participants": [
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "n",
          "api.notificationAuthority"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "mgr",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "r",
          "n",
          "call",
          "Validate notification authority",
          "Only the report-derived destination is permitted.",
          "api.notificationAuthority.validate"
        ],
        [
          "n",
          "s",
          "call",
          "Find retained pending/accepted report",
          "",
          "session.MessageStore.Notifications"
        ],
        [
          "n",
          "mgr",
          "call",
          "Check exact target activation",
          "Dashboard membership and message availability must still match.",
          "session.Manager.GetSession"
        ],
        [
          "r",
          "r",
          "go",
          "Start authorization monitor",
          "The shared runner monitors authority concurrently with task execution.",
          "api.OperationRunner.monitorCaller"
        ],
        [
          "r",
          "n",
          "call",
          "Revalidate on monitor ticks",
          "Runs in the monitor goroutine while submission proceeds.",
          "api.notificationAuthority.monitor"
        ],
        [
          "r",
          "r",
          "call",
          "Apply the admitted task",
          "Execution and cancellation use the same worker loop as controller tasks.",
          "api.OperationRunner.execute"
        ]
      ],
      "sources": {
        "refs": [
          "api.taskAuthority",
          "api.operationTask",
          "session.Manager.reportDashboardAvailableLocked",
          "session.MessageStore.notification",
          "session.Manager.reportAdmissionValidLocked"
        ]
      }
    },
    "notification-write": {
      "title": "Submit a notification that asks for no reply",
      "summary": "A typed prompt carries correlation IDs, asks for get_replies and requires no report_reply; the report body stays in history.",
      "participants": [
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "d",
          "api.preparedDelivery"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "drv",
          "driver.GenericCLIDriver"
        ],
        [
          "o",
          "orchestrator"
        ]
      ],
      "steps": [
        [
          "r",
          "d",
          "go",
          "Execute shared submission",
          "",
          "api.preparedDelivery.submission"
        ],
        [
          "d",
          "mgr",
          "call",
          "SubmitMessage",
          "",
          "session.Manager.SubmitMessage"
        ],
        [
          "mgr",
          "s",
          "call",
          "Wait existing FIFO turn",
          " Order by the same live process identity used by dashboard and MCP prompts.",
          "session.MessageStore.WaitTurn"
        ],
        [
          "mgr",
          "mgr",
          "self",
          "beginMessageSubmission",
          "",
          "session.Manager.beginMessageSubmission"
        ],
        [
          "mgr",
          "drv",
          "call",
          "SubmitPrompt(PromptEnvelope)",
          "",
          "driver.GenericCLIDriver.SubmitPrompt"
        ],
        [
          "drv",
          "drv",
          "self",
          "formatPrompt(report_notification)",
          "Original message ID, reply ID, reporter, kind; get_replies; no report_reply required.",
          "driver.formatPrompt"
        ],
        [
          "drv",
          "mgr",
          "call",
          "BeforeWrite revalidates after input gate",
          "",
          "session.Manager.SubmitMessage"
        ],
        [
          "drv",
          "o",
          "io",
          "Prompt then Enter",
          "Ordinary input serialization remains; Codex/Claude retain their cancellable 500 ms pause.",
          "driver.GenericCLIDriver.submitPrompt"
        ],
        [
          "mgr",
          "s",
          "io",
          "Persist delivery evidence",
          "",
          "session.MessageStore.UpdateDelivery"
        ]
      ],
      "sources": {
        "refs": [
          "driver.PromptEnvelope",
          "driver.AgentDriver",
          "driver.CodexCLIDriver.SubmitPrompt",
          "driver.ClaudeCodeDriver.SubmitPrompt"
        ],
        "files": [
          "internal/driver/driver_test.go",
          "internal/mcp/server_test.go"
        ]
      }
    },
    "notification-retry": {
      "title": "Retry admission and proven zero-byte failures",
      "summary": "Retry temporary admission failures automatically; create a new attempt only after conclusive zero-byte delivery.",
      "participants": [
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "d",
          "api.preparedDelivery"
        ]
      ],
      "steps": [
        [
          "r",
          "r",
          "self",
          "Queue full or temporary admission error",
          "",
          "api.OperationRunner.dispatchNotification"
        ],
        [
          "r",
          "d",
          "call",
          "Release unpublished reservation",
          "",
          "api.preparedDelivery.releaseUnpublished"
        ],
        [
          "r",
          "r",
          "self",
          "Backoff: 1,2,4,8,16,30 seconds",
          "",
          "api.nextNotificationDelay"
        ],
        [
          "r",
          "r",
          "go",
          "Retry the same attempt identity",
          "",
          "api.OperationRunner.dispatchNotifications"
        ],
        [
          "r",
          "r",
          "self",
          "Reconcile accepted attempt",
          "",
          "api.OperationRunner.reconcileNotification"
        ],
        [
          "r",
          "s",
          "call",
          "GetMessage includes runtime evidence",
          "",
          "session.MessageStore.GetMessage"
        ],
        [
          "r",
          "s",
          "io",
          "Not submitted: advance attempt atomically",
          "Only conclusive zero-byte outcome permits another delivery identity.",
          "session.MessageStore.UpdateNotification"
        ],
        [
          "r",
          "s",
          "io",
          "Submitted/uncertain: terminal status",
          "Never replay partial input or rely on a missing tool response as proof of zero bytes.",
          "session.MessageStore.UpdateNotification"
        ]
      ],
      "sources": {
        "refs": [],
        "files": [
          "internal/api/messaging_review_test.go"
        ]
      }
    },
    "report-inspection": {
      "title": "Read full reports and notification status",
      "summary": "Read the full report and copied notification status through existing bounded, authorized history APIs.",
      "participants": [
        [
          "o",
          "orchestrator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "s",
          "session.MessageStore"
        ]
      ],
      "steps": [
        [
          "o",
          "svc",
          "io",
          "get_replies(original message ID)",
          "",
          "mcp.addMessagingTools"
        ],
        [
          "svc",
          "s",
          "call",
          "GetReplies bounded page",
          "",
          "session.MessageStore.GetReplies"
        ],
        [
          "s",
          "s",
          "self",
          "Clone reply + notification metadata",
          "",
          "session.cloneReply"
        ],
        [
          "svc",
          "o",
          "return",
          "Report text, reply ID and delivery status",
          "Use reply IDs and pagination; submission is not proof of processing.",
          "api.Service.GetReplies"
        ],
        [
          "o",
          "svc",
          "io",
          "Optional get_message inspection",
          "",
          "api.Service.GetMessage"
        ],
        [
          "svc",
          "s",
          "call",
          "Copied message and replies",
          "",
          "session.MessageStore.GetMessage"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "notification-cancel": {
      "title": "Stop notification dispatch and cancel queued delivery",
      "summary": "Shutdown joins the dispatcher before closing the shared queue; common cleanup releases canceled reservations.",
      "participants": [
        [
          "r",
          "api.OperationRunner"
        ],
        [
          "d",
          "api.preparedDelivery"
        ],
        [
          "s",
          "session.MessageStore"
        ],
        [
          "mgr",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "r",
          "r",
          "self",
          "Cancel and join dispatcher first",
          "",
          "api.OperationRunner.Shutdown"
        ],
        [
          "r",
          "r",
          "self",
          "Cancel queued/running operations",
          "",
          "api.OperationRunner.Shutdown"
        ],
        [
          "r",
          "d",
          "call",
          "Shared cancel callback",
          "",
          "api.preparedDelivery.cancel"
        ],
        [
          "d",
          "s",
          "io",
          "Mark not_submitted before write",
          "",
          "session.MessageStore.UpdateDelivery"
        ],
        [
          "d",
          "mgr",
          "call",
          "Release reservation",
          "",
          "session.MessageAdmission.Release"
        ],
        [
          "r",
          "r",
          "self",
          "Join operation workers",
          "",
          "api.OperationRunner.Shutdown"
        ]
      ],
      "sources": {
        "refs": []
      }
    },
    "rename-edit": {
      "title": "Open, edit or cancel a session name",
      "summary": "Press e with a session selected; the focused input owns typing until save or cancel.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ]
      ],
      "steps": [
        [
          "user",
          "dash",
          "key",
          "Update(e)",
          "Search consumes e before shortcut handling.",
          "views.Dashboard.Update"
        ],
        [
          "dash",
          "dash",
          "call",
          "handleEdit: selected session",
          "Capture immutable ID; prefill the current name; reuse modal and text input.",
          "views.Dashboard.handleEdit"
        ],
        [
          "user",
          "dash",
          "key",
          "updateRename: type or Esc",
          "Typing stays inside the dialog. Esc cancels before submission.",
          "views.Dashboard.updateRename"
        ],
        [
          "dash",
          "dash",
          "call",
          "closeRename",
          "Cancellation clears the target, pending state and previous error.",
          "views.Dashboard.closeRename"
        ],
        [
          "dash",
          "dash",
          "call",
          "SetDashboardScope",
          "A changed dashboard or generation resets the form.",
          "views.Dashboard.SetDashboardScope"
        ]
      ]
    },
    "rename-save": {
      "title": "Save, refresh or retry a rename",
      "summary": "An asynchronous scoped command reuses existing policy and persistence, then completes only the matching pending dialog.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "manager",
          "session.Manager"
        ],
        [
          "disk",
          "disk"
        ]
      ],
      "steps": [
        [
          "user",
          "dash",
          "key",
          "updateRename(Enter)",
          "Trim input; blank becomes session ID. Block duplicate submit and Esc while pending.",
          "views.Dashboard.updateRename"
        ],
        [
          "dash",
          "coord",
          "call",
          "dashboardCallbacks → rename command",
          "The callback captures service, dashboard ID and generation on the UI goroutine.",
          "ui.Coordinator.dashboardCallbacks"
        ],
        [
          "coord",
          "svc",
          "cmd",
          "renameDashboardSession",
          "Execute RenameDashboardSession using captured values.",
          "ui.Coordinator.renameDashboardSession"
        ],
        [
          "svc",
          "manager",
          "call",
          "RenameDashboardSession → SetNameDetailedChecked",
          "Existing membership policy runs under manager admission.",
          "api.Service.RenameDashboardSession"
        ],
        [
          "manager",
          "disk",
          "io",
          "SetNameDetailedChecked: persist session",
          "Reject lifecycle conflicts; update memory before saving, so save failure is not rollback.",
          "session.Manager.SetNameDetailedChecked"
        ],
        [
          "coord",
          "coord",
          "msg",
          "handleSessionMessages(result)",
          "DashboardSessionRenamedMsg must match dashboard, generation and current view. A successful inline rename also advances the session epoch so older refreshes cannot restore the old name.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "coord",
          "dash",
          "call",
          "CompleteRename(sessionID, err)",
          "Only a matching pending target completes: success closes; error keeps the draft for retry.",
          "views.Dashboard.CompleteRename"
        ],
        [
          "coord",
          "coord",
          "call",
          "refreshDataSeeded",
          "Refresh after success or failure. No launch, switch, restart or attach request.",
          "ui.Coordinator.refreshDataSeeded"
        ]
      ],
      "sources": {
        "refs": [
          "messages.DashboardSessionRenamedMsg"
        ],
        "files": [
          "internal/ui/coordinator_test.go",
          "internal/ui/views/dashboard_test.go"
        ]
      }
    },
    "rename-layout": {
      "title": "Render rename controls and help",
      "summary": "The new dialog and compact help remain usable at the supported 80×24 minimum.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "modal",
          "components.Modal"
        ]
      ],
      "steps": [
        [
          "dash",
          "modal",
          "call",
          "NewDashboard: reuse Modal",
          "Create rename input and modal alongside the existing delete modal.",
          "views.NewDashboard"
        ],
        [
          "user",
          "dash",
          "key",
          "SetSize(width, height)",
          "Resize the dialog together with dashboard panes.",
          "views.Dashboard.SetSize"
        ],
        [
          "dash",
          "dash",
          "call",
          "dashboardModalInputWidth",
          "Use the responsive modal width and cap the editable input width.",
          "views.dashboardModalInputWidth"
        ],
        [
          "dash",
          "modal",
          "call",
          "View: input, controls and error",
          "Sanitize and truncate a long save error rather than wrapping it beyond the terminal.",
          "views.Dashboard.View"
        ],
        [
          "dash",
          "dash",
          "call",
          "footerText",
          "Scoped compact footer includes e=Rename at 80 columns.",
          "views.Dashboard.footerText"
        ]
      ]
    },
    "mcp-open": {
      "title": "Open the MCP server list",
      "summary": "Press uppercase M on an open dashboard to choose a server or New.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "d",
          "views.Dashboard"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "m",
          "views.MCPManager"
        ]
      ],
      "steps": [
        [
          "u",
          "d",
          "key",
          "M",
          "Dashboard key invokes its captured navigation callback.",
          "views.Dashboard.Update"
        ],
        [
          "d",
          "c",
          "cmd",
          "Request MCP configuration",
          "The dashboard callback emits a scoped request for the existing manager.",
          "ui.Coordinator.dashboardCallbacks"
        ],
        [
          "c",
          "m",
          "call",
          "Open manager; assign visit scope",
          "The coordinator records the dashboard as the entry point. A duplicate open preserves that return target.",
          "ui.Coordinator.navigateTo"
        ],
        [
          "c",
          "m",
          "call",
          "Initialize modal and list",
          "Registry data already arrives via full snapshots.",
          "views.MCPManager.Init"
        ],
        [
          "m",
          "m",
          "call",
          "Render available MCPs and New",
          "Built-in row is marked read-only.",
          "views.MCPManager.View"
        ]
      ],
      "sources": {
        "refs": [
          "components.SourceList",
          "components.SourceListCallbacks",
          "components.SourceListConfig",
          "components.SourceListMode",
          "components.SourceList.HandleDelete",
          "components.SourceList.HandleSave",
          "components.SourceList.Init",
          "components.SourceList.OpenForm",
          "components.SourceList.SetItems",
          "components.SourceList.SetSize",
          "components.SourceList.Update",
          "components.SourceList.View",
          "components.SourceList.cycleInputFocus",
          "components.SourceList.handleListRune",
          "components.SourceList.initEditForm",
          "components.SourceList.initNewForm",
          "components.SourceList.moveDown",
          "components.SourceList.moveUp",
          "components.SourceList.renderForm",
          "components.SourceList.renderList",
          "components.SourceList.updateForm",
          "components.SourceList.updateList",
          "messages.MCPManagerDeleteMsg",
          "messages.MCPManagerDeletedMsg",
          "messages.MCPManagerEditMsg",
          "messages.MCPManagerScope",
          "views.MCPFormCallbacks",
          "views.MCPManager",
          "views.mcpManagerItem",
          "views.MCPManager.AdmitDelete",
          "views.MCPManager.DeleteFinished",
          "views.MCPManager.DiscardDelete",
          "views.MCPManager.Init",
          "views.MCPManager.Leave",
          "views.MCPManager.SetData",
          "views.MCPManager.SetScope",
          "views.MCPManager.SetSize",
          "views.MCPManager.Update",
          "views.MCPManager.View",
          "views.mcpManagerItem.Display",
          "views.mcpManagerItem.ID",
          "views.NewMCPManager",
          "ui.Coordinator.initViews",
          "ui.convertViewType"
        ],
        "files": [
          "feature-mcpedit.md",
          "internal/ui/views/mcp_manager_test.go",
          "internal/ui/navigation_test.go"
        ]
      }
    },
    "mcp-delete": {
      "title": "Confirm deletion of a global MCP",
      "summary": "Delete opens a named modal; confirmation invokes application policy and refreshes consumers.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "m",
          "views.MCPManager"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "a",
          "ui.sessionActions"
        ],
        [
          "r",
          "config.FileRepository"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "u",
          "m",
          "key",
          "Delete on a custom server",
          "New is ignored; built-in returns a visible restriction.",
          "views.MCPManager.Update"
        ],
        [
          "m",
          "m",
          "call",
          "Open confirmation with captured ID",
          "Refresh/reorder cannot redirect the target.",
          "views.MCPManager.Update"
        ],
        [
          "u",
          "m",
          "key",
          "Enter/y confirms; Esc/n cancels",
          "No repository mutation before confirmation.",
          "views.MCPManager.Update"
        ],
        [
          "m",
          "c",
          "cmd",
          "Deliver scoped delete request",
          "Pending state blocks repeated Delete.",
          "ui.Coordinator.matchesMCPManagerScope"
        ],
        [
          "c",
          "m",
          "call",
          "Admit once for the matching visit",
          "Unadmitted requests may be canceled by leaving.",
          "views.MCPManager.AdmitDelete"
        ],
        [
          "c",
          "a",
          "cmd",
          "Run deletion outside UI goroutine",
          "Stable ID is passed rather than a row index.",
          "ui.deleteMCPFromManagerCommand"
        ],
        [
          "a",
          "svc",
          "call",
          "DeleteConfiguredMCP(id)",
          "Application revalidates built-in/reference rules and delegates persistence.",
          "api.Service.DeleteConfiguredMCP"
        ],
        [
          "a",
          "c",
          "msg",
          "Deletion result",
          "Success triggers global refresh; current errors stay visible. A successful delete also refreshes the inventory when Settings is already open.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "m",
          "call",
          "Release deletion pending state",
          "Allows retry after policy or persistence errors.",
          "views.MCPManager.DeleteFinished"
        ]
      ]
    },
    "mcp-stale": {
      "title": "Leave while a command is pending",
      "summary": "Delayed work cannot mutate the interaction state of a later manager visit.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "m",
          "views.MCPManager"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "t",
          "tea"
        ]
      ],
      "steps": [
        [
          "m",
          "t",
          "cmd",
          "Queue scoped edit/delete request",
          "Capture the origin before the command runs.",
          "views.MCPManager.Update"
        ],
        [
          "u",
          "m",
          "key",
          "Esc to the opening screen",
          "Back carries the manager visit. The dashboard shortcut returns to the dashboard, and the Settings action returns to its draft.",
          "views.MCPManager.Update"
        ],
        [
          "c",
          "m",
          "call",
          "Leave clears unadmitted pending state",
          "Admitted repository work continues to its result.",
          "views.MCPManager.Leave"
        ],
        [
          "c",
          "m",
          "call",
          "Reopen with a new visit identity",
          "Later commands/results cannot reuse prior visit admission.",
          "views.MCPManager.SetScope"
        ],
        [
          "t",
          "c",
          "msg",
          "Deliver old command",
          "Scope comparison rejects it even if manager is current again.",
          "ui.Coordinator.matchesMCPManagerScope"
        ],
        [
          "c",
          "m",
          "call",
          "Discard only its unadmitted state",
          "Does not strand or clear a newer pending request.",
          "views.MCPManager.DiscardDelete"
        ],
        [
          "t",
          "c",
          "msg",
          "An admitted deletion eventually finishes",
          "A successful completion refreshes the global registry and any open Settings inventory without navigating away.",
          "ui.Coordinator.handleSpecialMessages"
        ]
      ],
      "sources": {
        "refs": [
          "messages.MCPManagerScope",
          "messages.MCPManagerEditMsg",
          "messages.MCPManagerDeleteMsg",
          "messages.MCPManagerDeletedMsg"
        ],
        "files": [
          "internal/ui/mcp_manager_gaps_test.go",
          "internal/ui/mcp_manager_review_test.go"
        ]
      }
    },
    "mcp-card": {
      "title": "Retain card editor MCP configuration",
      "summary": "The existing card editor create shortcut and deletion policy remain available.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "e",
          "views.CardEditor"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "a",
          "ui.sessionActions"
        ],
        [
          "r",
          "config.FileRepository"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "u",
          "e",
          "key",
          "Delete highlighted MCP",
          "This pre-existing route does not gain a manager modal.",
          "views.CardEditor.deleteSelectedMCP"
        ],
        [
          "e",
          "c",
          "cmd",
          "MCPDeleteRequestedMsg",
          "Coordinator delegates application work.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "a",
          "cmd",
          "deleteMCP",
          "Existing card reference policy is reused.",
          "ui.deleteMCPCommand"
        ],
        [
          "a",
          "svc",
          "call",
          "DeleteConfiguredMCP(id)",
          "Application revalidates built-in/reference rules and delegates persistence.",
          "api.Service.DeleteConfiguredMCP"
        ],
        [
          "a",
          "c",
          "msg",
          "Centralize completion and refresh",
          "Preserve editor deselection, refresh the registry globally.",
          "ui.Coordinator.handleSpecialMessages"
        ]
      ]
    },
    "launch-focus": {
      "title": "Keep the created session selected through naming and detach",
      "summary": "After workspace confirmation, launch and naming results maintain one selected session ID. Old refresh epochs cannot displace it.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "launcher",
          "views.SessionLauncher"
        ],
        [
          "ref",
          "ui.refresher"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "list",
          "components.SessionList"
        ],
        [
          "preview",
          "components.SessionCenter"
        ]
      ],
      "steps": [
        [
          "mgr",
          "c",
          "msg",
          "SessionLaunchCompletedMsg(session ID)",
          "A usable launch advances the session epoch and requests focus for the exact ID.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "c",
          "dash",
          "call",
          "Focus the new session",
          "If its snapshot is not loaded yet, the one-shot focus waits for session data.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "u",
          "launcher",
          "key",
          "Confirm the session name",
          "The scoped naming result carries the confirmed name.",
          "views.SessionLauncher.handleNameSubmit"
        ],
        [
          "launcher",
          "c",
          "msg",
          "ScopedSessionNamedMsg(session ID, name)",
          "Advance the session epoch and keep focus pending until refreshed data contains that name.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "ref",
          "c",
          "msg",
          "Delayed old-epoch refresh",
          "Reject snapshots started before launch or rename, even within the same dashboard generation.",
          "ui.Coordinator.handleSessionsRefreshed"
        ],
        [
          "ref",
          "dash",
          "msg",
          "Current session snapshot",
          "Select by ID, clear search only when it hides the target, and sync center.",
          "ui.Coordinator.handleDataLoaded"
        ],
        [
          "u",
          "c",
          "key",
          "Ctrl+K to detach",
          "The detach refresh retains the selected ID; later refreshes do not steal focus again.",
          "ui.Coordinator.handleSessionMessages"
        ],
        [
          "dash",
          "list",
          "call",
          "Rebuild session list and center by selected ID",
          "Session-list ordering changes do not displace the created session.",
          "views.Dashboard.SetInventory"
        ],
        [
          "dash",
          "preview",
          "call",
          "sync center with focused session",
          "Session action hints and center agree with the selected session.",
          "views.Dashboard.syncCenterSelection"
        ]
      ],
      "sources": {
        "refs": [
          "session.CardPendingReference",
          "session.CardReferenceImpact",
          "session.CardSessionReference",
          "session.Manager.CancelPendingCardReferences",
          "session.Manager.CardReferences",
          "session.Manager.List",
          "session.Manager.ReserveCardReferenceForDashboardWithCancel",
          "session.Manager.SetNameDetailedChecked",
          "ui.Coordinator.handleDataLoaded",
          "ui.Coordinator.handleSessionMessages",
          "ui.Coordinator.handleSessionsRefreshed",
          "session.Manager.ShutdownStarted",
          "session.Manager.TemporaryWorkspaceRoot",
          "session.Manager.WaitCardReferences",
          "session.Manager.WithCardReferencesAndSnapshot",
          "session.Manager.bindPendingWorkspace",
          "session.Manager.cardReferencesLocked",
          "session.Manager.listLocked",
          "session.Manager.notifyCardReferencesLocked",
          "session.Manager.reserveCardReference",
          "session.NewManager",
          "session.Session.data",
          "session.Session.snapshot",
          "session.cardReservation",
          "views.SessionLauncher",
          "views.SessionLauncher.Reset",
          "views.SessionLauncher.SetNameResult",
          "views.SessionLauncher.handleNameSubmit",
          "views.SessionLauncherCallbacks",
          "views.Dashboard.FocusSession",
          "views.Dashboard.FocusSessionAfterRename",
          "views.Dashboard.applyPendingSessionFocus",
          "views.matchesSessionQuery",
          "components.SessionList.refreshItems",
          "ui.Coordinator.hasStaleSessionSnapshot",
          "messages.SessionsRefreshedMsg"
        ],
        "files": [
          "internal/ui/launch_focus_internal_test.go",
          "internal/ui/inline_rename_refresh_internal_test.go",
          "internal/ui/components/session_list_test.go",
          "tests/e2e/launch_focus_test.go"
        ]
      }
    },
    "center-workspace": {
      "title": "Workspace facts when reports are empty",
      "summary": "Inspect the saved actual workspace on initial empty/fallback loading or a scheduled refresh. Failed attempts without cache still wait for the 30-second retry; healthy report events do not restart workspace work.",
      "participants": [
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "panel",
          "components.SessionCenter"
        ]
      ],
      "steps": [
        [
          "c",
          "c",
          "msg",
          "Successful empty report read, or failed read without report cache",
          "Initial workspace loading is immediate; after an attempt, only a due refresh enables another inspection. A failed history read remains a warning, never proof of empty history.",
          "ui.Coordinator.handleCenter"
        ],
        [
          "c",
          "svc",
          "cmd",
          "ReadSessionWorkspace(scope)",
          "Cancelable read; independent report events can preempt it.",
          "ui.Coordinator.centerWorkspace"
        ],
        [
          "svc",
          "svc",
          "call",
          "Validate scope and resolve saved actual directory",
          "Use the session WorkingDir, including temporary copies; revalidate after I/O.",
          "api.Service.ReadSessionWorkspace"
        ],
        [
          "svc",
          "svc",
          "call",
          "Inspect directory and discover repository metadata",
          "Missing/inaccessible workspaces error; do not recreate them.",
          "api.inspectWorkspace"
        ],
        [
          "svc",
          "svc",
          "io",
          "Discover Git paths and inspect with isolated configuration",
          "Build a private Git directory from selected data, including the active split index when present. Disable fsmonitor and hooks. Configured clean filters and repositories with submodules use a labelled directory fallback. Porcelain v2 uses --untracked-files=no.",
          "api.inspectGitWorkspace"
        ],
        [
          "svc",
          "svc",
          "call",
          "Parse Git records, including rename origin",
          "Parse NUL-delimited porcelain v2, preserve rename origins, and cap results at 1,000 entries. Git commands use argv, bounded output and a deadline. Unix cancellation and output overflow terminate the owned process group.",
          "api.parseGitStatus"
        ],
        [
          "svc",
          "svc",
          "io",
          "Non-Git or labelled Git-error fallback: list immediate children",
          "A metadata or status error is visible alongside the fallback when directory access succeeds. Include dotfiles and optional stat metadata without recursion.",
          "api.listWorkspace"
        ],
        [
          "svc",
          "c",
          "msg",
          "Structured workspace result and warnings",
          "Late results cannot overwrite reports. Failed workspace data stays marked stale until actual replacement workspace data or report content succeeds; history-only reads cannot certify its freshness.",
          "ui.Coordinator.handleCenter"
        ],
        [
          "c",
          "panel",
          "call",
          "Render Git or directory information beneath the header",
          "Render root-relative tracked changes, or No tracked changes when the Git list is empty. Directory fallback lists immediate children. Sanitize each path and rename origin independently of report text.",
          "components.SessionCenter.renderWorkspace"
        ]
      ],
      "sources": {
        "files": [
          "internal/api/center_workspace.go",
          "internal/api/center_workspace_linux.go",
          "internal/api/center_workspace_other.go",
          "internal/api/center_process_unix.go",
          "internal/api/center_process_other.go",
          "internal/api/center_git.go"
        ],
        "refs": [
          "api.configureGitProcess",
          "api.killGitProcess",
          "api.runGitWithEnv",
          "api.gitStatusSettings",
          "api.linkSharedGitIndex"
        ]
      }
    },
    "center-recovery": {
      "title": "Center recovery and resource release",
      "summary": "Cancel selection-scoped work on navigation, but preserve a detached successful-content cache for the same dashboard and stable session. Recovery cadence and workspace freshness remain independent of retained content.",
      "participants": [
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "sub",
          "api.reportSubscription"
        ],
        [
          "clock",
          "ui.systemCenterClock"
        ],
        [
          "dash",
          "views.Dashboard"
        ]
      ],
      "steps": [
        [
          "c",
          "c",
          "msg",
          "Read failure or unexpected subscription closure",
          "Coalesce notices after report failure. Track workspaceAttempted/workspaceDue separately from cache presence; retain workspaceStale across successful-empty and failed report reads.",
          "ui.Coordinator.handleCenter"
        ],
        [
          "c",
          "clock",
          "cmd",
          "Schedule 30-second retry only when idle",
          "No duplicate timer while setup/read/workspace work is active.",
          "ui.Coordinator.centerSchedule"
        ],
        [
          "clock",
          "clock",
          "io",
          "Wait for timer or cancellation",
          "Context cancellation stops pending waits.",
          "ui.systemCenterClock.Wait"
        ],
        [
          "clock",
          "c",
          "msg",
          "Timer generation/request checked",
          "Resubscribe first if disconnected, otherwise reread reports.",
          "ui.Coordinator.handleCenter"
        ],
        [
          "dash",
          "c",
          "msg",
          "Resize or selected-session reconciliation",
          "Return restores matching successful content before subscribe/reread; failed history keeps cached reports stale, successful empty clears them, and another selection inherits nothing.",
          "ui.Coordinator.reconcileCenter"
        ],
        [
          "c",
          "sub",
          "call",
          "Suspend on navigation: detach cache, cancel operations",
          "suspendCenter saves detached same-dashboard/session report or workspace content, then clearCenter cancels reads, timer and subscription. Returning restores only a matching selection; scope loss discards it.",
          "ui.Coordinator.suspendCenter"
        ],
        [
          "c",
          "dash",
          "call",
          "Scope rejection clears cached selected-session content",
          "Block immediate retry for the same invalid selection.",
          "ui.Coordinator.invalidateCenterScope"
        ]
      ],
      "sources": {
        "files": [
          "internal/ui/center.go",
          "internal/ui/navigation.go",
          "internal/ui/ui.go"
        ]
      }
    },
    "attach-disposal": {
      "title": "Dispose of stale attachments",
      "summary": "A confirmed missing session cancels acquisition and closes queued handles.",
      "participants": [
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "owner",
          "ui.attachmentOwner"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "term",
          "terminal.Command"
        ]
      ],
      "steps": [
        [
          "coord",
          "owner",
          "call",
          "Capture session and dashboard ownership",
          "",
          "ui.attachmentOwner.begin"
        ],
        [
          "coord",
          "svc",
          "cmd",
          "Acquire scoped attachment",
          "",
          "api.Service.AttachInDashboard"
        ],
        [
          "coord",
          "owner",
          "call",
          "Invalidate missing target",
          "Uses a successful, newer inventory or explicit removal.",
          "ui.attachmentOwner.invalidateMissing"
        ],
        [
          "svc",
          "owner",
          "return",
          "Publish or close late resource",
          "",
          "ui.attachmentOwner.publish"
        ],
        [
          "coord",
          "term",
          "call",
          "Run a still-current attachment",
          "",
          "ui.scopedAttachCommand"
        ]
      ]
    },
    "deletion-outcomes": {
      "title": "Show deletion progress and retry",
      "summary": "Opaque tokens authorize a rechecked operation, and UI feedback follows its authoritative outcome.",
      "participants": [
        [
          "list",
          "views.DashboardList"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "disk",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "list",
          "svc",
          "cmd",
          "Prepare dashboard deletion summary",
          "",
          "api.Service.PrepareHumanDashboardDeletion"
        ],
        [
          "list",
          "svc",
          "cmd",
          "Confirm token and foreign impact",
          "",
          "api.Service.ConfirmHumanDashboardDeletion"
        ],
        [
          "svc",
          "disk",
          "io",
          "Persist intent before teardown",
          "",
          "config.FileRepository.BeginDashboardDeletion"
        ],
        [
          "svc",
          "svc",
          "call",
          "Run cascade and checkpoint work",
          "A retirement error after finalization preserves the completed dashboard state.",
          "api.Service.runDashboardDeletion"
        ],
        [
          "svc",
          "ui",
          "msg",
          "Project completed or pending progress",
          "",
          "api.dashboardDeletionProgress"
        ],
        [
          "ui",
          "list",
          "call",
          "Show outcome and available retry",
          "",
          "views.DashboardList.ShowDeletionResult"
        ]
      ]
    },
    "reasoning-effort-activation": {
      "title": "Apply reasoning effort when starting a process",
      "summary": "Launch, relaunch and card switch build argv from the resolved card. The driver handles CLI-specific effort options.",
      "participants": [
        [
          "manager",
          "session.Manager"
        ],
        [
          "registry",
          "driver.MapRegistry"
        ],
        [
          "driver",
          "driver.AgentDriver"
        ]
      ],
      "steps": [
        [
          "manager",
          "registry",
          "call",
          "Get(card.Driver)",
          "The built-in registry registers Antigravity for agy. OpenCode uses the generic adapter.",
          "driver.MapRegistry.Get"
        ],
        [
          "manager",
          "manager",
          "call",
          "activationArgs",
          "Both spawn paths use this builder. A switch uses the destination card.",
          "session.activationArgs"
        ],
        [
          "manager",
          "driver",
          "call",
          "SetModel(model)",
          "Append model arguments first.",
          "driver.GenericCLIDriver.SetModel"
        ],
        [
          "manager",
          "driver",
          "call",
          "SetReasoningEffort(effort)",
          "Claude and Antigravity use --effort. Codex uses -c model_reasoning_effort=value. Generic drivers emit no effort arguments.",
          "driver.AgentDriver"
        ],
        [
          "manager",
          "driver",
          "call",
          "SetSession(conversationID)",
          "For Codex, resume follows the configuration override.",
          "driver.CodexCLIDriver.SetSession"
        ],
        [
          "manager",
          "driver",
          "io",
          "Spawn with argv",
          "The PTY process receives discrete argv elements.",
          "driver.GenericCLIDriver.Spawn"
        ]
      ],
      "sources": {
        "refs": [
          "session.Manager.startSessionCore",
          "session.Manager.switchAgentWithChoiceCore",
          "driver.NewBuiltinRegistry",
          "driver.NewAntigravityCLIDriver",
          "driver.AntigravityCLIDriver.SetReasoningEffort",
          "driver.ClaudeCodeDriver.SetReasoningEffort",
          "driver.CodexCLIDriver.SetReasoningEffort",
          "driver.GenericCLIDriver.SetReasoningEffort",
          "driver.effortFlagArgs"
        ],
        "files": [
          "internal/driver/driver_test.go",
          "internal/session/reasoning_effort_test.go",
          "tests/e2e/launch_focus_test.go"
        ]
      }
    },
    "launch-workspace-selection": {
      "title": "Confirm a new session launch",
      "summary": "Choose the displayed main and sub-workspaces before starting and naming a new session.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "view",
          "views.SessionLauncher"
        ],
        [
          "api",
          "api.Service"
        ],
        [
          "mgr",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "user",
          "ui",
          "key",
          "Enter on a card",
          "The active dashboard and card scope travel with the read.",
          "ui.Coordinator.dashboardCallbacks"
        ],
        [
          "ui",
          "api",
          "cmd",
          "ReadLaunchPreparation()",
          "Read the eligible card’s default workspace IDs and workspace choices.",
          "api.Service.ReadLaunchPreparation"
        ],
        [
          "ui",
          "view",
          "msg",
          "Open the workspace form",
          "Initialize a detached draft from the scoped result.",
          "ui.Coordinator.launchCard"
        ],
        [
          "user",
          "view",
          "key",
          "Space opens the picker",
          "Tab moves between rows. The card editor and launcher use the same picker.",
          "views.workspaceFields.open"
        ],
        [
          "user",
          "view",
          "key",
          "Enter on the workspace form",
          "Submit all displayed IDs, even when the user has left the defaults as shown.",
          "views.SessionLauncher.updateWorkspaceForm"
        ],
        [
          "view",
          "api",
          "cmd",
          "LaunchSession(WorkspaceIDs)",
          "The command captures a detached copy of the selection.",
          "api.Service.LaunchSession"
        ],
        [
          "api",
          "ui",
          "return",
          "Apply launch result",
          "The existing naming and attach flow handles usable and failed activation outcomes.",
          "ui.Coordinator.handleSessionMessages"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.sessionLauncherCallbacks",
          "views.SessionLauncher.Reset",
          "views.SessionLauncher.SetWorkspaceDraft",
          "views.SessionLauncher.View",
          "views.NewSessionLauncher",
          "views.SessionLauncher.SetSize"
        ]
      }
    },
    "launch-workspace-navigation": {
      "title": "Cancel, quit or visit workspace sources",
      "summary": "Source visits are scoped to the current launch draft. Escape closes the draft to new input.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "view",
          "views.SessionLauncher"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "sources",
          "views.SourceManager"
        ]
      ],
      "steps": [
        [
          "user",
          "view",
          "key",
          "Ctrl+E from the workspace rows",
          "Open the source manager as a side trip.",
          "views.SessionLauncher.updateWorkspaceForm"
        ],
        [
          "view",
          "ui",
          "msg",
          "Check dashboard, card and request",
          "Only an active draft can open sources.",
          "ui.Coordinator.handleLaunchWorkspaceNavigation"
        ],
        [
          "ui",
          "sources",
          "call",
          "Open workspace sources",
          "The launch scope survives this side trip.",
          "ui.Coordinator.invalidateSessionRequestsOnNavigation"
        ],
        [
          "user",
          "sources",
          "key",
          "Return from workspace sources",
          "The draft keeps its selections and focus.",
          "views.SourceManager.Update"
        ],
        [
          "user",
          "view",
          "key",
          "Esc cancels the draft",
          "Disable submission immediately while cancellation navigation is pending.",
          "views.SessionLauncher.Update"
        ],
        [
          "view",
          "ui",
          "msg",
          "Return to the dashboard",
          "Late source commands cannot act on a cancelled or submitted draft.",
          "ui.Coordinator.launchWorkspaceNavigation"
        ],
        [
          "user",
          "view",
          "key",
          "Ctrl+C quits from the rows",
          "An open picker handles its own keys, as in the card editor.",
          "views.SessionLauncher.updateWorkspaceForm"
        ]
      ],
      "sources": {
        "refs": [
          "views.SessionLauncher.WorkspaceDraftActive",
          "views.SessionLauncher.WorkspaceDraftCancelling"
        ]
      }
    },
    "workspace-choices-refresh": {
      "title": "Refresh workspace choices",
      "summary": "Workspace registry reads update option lists while preserving the selected IDs and previous choices on a read failure.",
      "participants": [
        [
          "reg",
          "registry"
        ],
        [
          "api",
          "api.Service"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "view",
          "views.SessionLauncher"
        ],
        [
          "editor",
          "views.CardEditor"
        ]
      ],
      "steps": [
        [
          "api",
          "reg",
          "io",
          "ReadWorkspaceChoices()",
          "The shared mapping returns options or a scoped read error.",
          "api.Service.ReadWorkspaceChoices"
        ],
        [
          "api",
          "ui",
          "return",
          "Return launch preparation",
          "The error remains visible alongside the editable draft.",
          "api.Service.ReadLaunchPreparation"
        ],
        [
          "ui",
          "editor",
          "call",
          "Apply editor choices",
          "A successful choice update preserves retained IDs and remeasures the visible editor panes.",
          "ui.Coordinator.applyEditorChoices"
        ],
        [
          "ui",
          "view",
          "call",
          "SetWorkspaceChoices()",
          "A successful read refreshes choices without replacing selected IDs.",
          "views.SessionLauncher.SetWorkspaceChoices"
        ],
        [
          "view",
          "view",
          "self",
          "Retain options on a failed read",
          "The shared fields leave the previous options available.",
          "views.workspaceFields.setChoices"
        ]
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.handleDataLoaded",
          "views.CardEditor.SetChoices"
        ]
      }
    },
    "mcp-workspace-discovery": {
      "title": "Discover registered workspaces",
      "summary": "A live Dashboard Control caller lists registered workspace IDs, including entries no card references.",
      "participants": [
        [
          "client",
          "client"
        ],
        [
          "mcp",
          "mcp.Runtime"
        ],
        [
          "api",
          "api.Service"
        ],
        [
          "reg",
          "registry"
        ]
      ],
      "steps": [
        [
          "client",
          "mcp",
          "io",
          "Choose a card",
          "Use list_cards to choose an available card. This optional lookup remains dashboard-scoped.",
          "api.Service.ListCards"
        ],
        [
          "client",
          "mcp",
          "io",
          "Call list_workspaces",
          "The tool accepts an empty input object and uses the request credential.",
          "mcp.addDiscoveryTools"
        ],
        [
          "mcp",
          "api",
          "call",
          "ListWorkspaces()",
          "The service owns authorization and discovery.",
          "api.Service.ListWorkspaces"
        ],
        [
          "api",
          "api",
          "self",
          "ResolveCaller()",
          "Require a live activation with Dashboard Control in an available dashboard before registry access.",
          "api.Service.ResolveCaller"
        ],
        [
          "api",
          "reg",
          "io",
          "ReadWorkspaceChoices()",
          "Read the registered entries without syncing sources or checking paths.",
          "api.Service.ReadWorkspaceChoices"
        ],
        [
          "api",
          "mcp",
          "return",
          "Return sorted items",
          "The result includes ID, name and registered path. An empty registry yields an empty array and a read failure propagates.",
          "api.Service.ListWorkspaces"
        ],
        [
          "mcp",
          "client",
          "return",
          "Send discovery result",
          "Both dashboard callers see the global registry. Card and session reads keep their dashboard scope.",
          "mcp.addDiscoveryTools"
        ]
      ],
      "sources": {
        "refs": [
          "api.WorkspaceDiscovery",
          "mcp.discoveryService"
        ]
      }
    },
    "mcp-workspace-create": {
      "title": "Create a session through MCP",
      "summary": "An authenticated caller passes the IDs returned by list_workspaces in an ordered create_session request.",
      "participants": [
        [
          "client",
          "client"
        ],
        [
          "mcp",
          "mcp.Runtime"
        ],
        [
          "api",
          "api.Service"
        ],
        [
          "runner",
          "api.OperationRunner"
        ],
        [
          "mgr",
          "session.Manager"
        ]
      ],
      "steps": [
        [
          "client",
          "mcp",
          "io",
          "Call create_session",
          "Pass the ordered IDs from list_workspaces. Omitting the field uses saved card defaults.",
          "mcp.addLifecycleTools"
        ],
        [
          "mcp",
          "mcp",
          "self",
          "Decode workspace_ids",
          "An explicit null is rejected and an empty list reaches request validation.",
          "mcp.workspaceIDs.UnmarshalJSON"
        ],
        [
          "mcp",
          "api",
          "call",
          "CreateSessionWithOptions()",
          "Capture the name and ordered workspace IDs before queuing work.",
          "api.Service.CreateSessionWithOptions"
        ],
        [
          "mcp",
          "client",
          "return",
          "Return a structured rejection on error",
          "An admission error returns a stable code and safe message in structured content, plus the text payload.",
          "mcp.lifecycleResponse"
        ],
        [
          "api",
          "runner",
          "call",
          "Replay or queue the operation",
          "A changed list with the same request ID conflicts. Omission keeps the prior fingerprint shape.",
          "api.OperationRunner.Submit"
        ],
        [
          "runner",
          "api",
          "cmd",
          "Admit and prepare the launch",
          "Existing dashboard scope and card checks still apply.",
          "api.Service.launchDashboardWithIDEvidence"
        ],
        [
          "api",
          "mgr",
          "call",
          "Start the requested session",
          "An invalid selection fails before workspace preparation.",
          "api.Service.cardWithWorkspaceOverrides"
        ],
        [
          "mgr",
          "api",
          "return",
          "Return operation outcome",
          "The runner returns the saved effect with actual paths.",
          "api.Service.CreateSessionWithOptions"
        ]
      ],
      "sources": {
        "refs": [
          "api.firstName",
          "api.Service.launchDashboardWithIDEvidence"
        ]
      }
    },
    "duplicate-skill-labels": {
      "title": "Render and filter the Skills list",
      "summary": "The Skills list displays source folders for duplicate names and preserves visible distinctions at narrow widths.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "editor",
          "views.CardEditor"
        ],
        [
          "list",
          "components.CapabilityList"
        ],
        [
          "skill",
          "views.skillOptionItem"
        ]
      ],
      "steps": [
        [
          "user",
          "editor",
          "key",
          "Search or move in Skills",
          "Editor input updates the query, selected-only filter or cursor.",
          "views.CardEditor.Update"
        ],
        [
          "editor",
          "list",
          "call",
          "View()",
          "Render from the current list inventory and filter.",
          "components.CapabilityList.View"
        ],
        [
          "list",
          "list",
          "self",
          "Look up the fitted label",
          "Reuse labels for the current width and inventory.",
          "components.CapabilityList.renderedLabel"
        ],
        [
          "list",
          "skill",
          "call",
          "LabelForWidth(width)",
          "Reserve room for the source and abbreviate paths where needed.",
          "views.skillOptionItem.LabelForWidth"
        ],
        [
          "list",
          "list",
          "self",
          "Resolve fitted collisions",
          "Allocate stable markers across all rows, including filtered-out skills.",
          "components.CapabilityList.resolveRenderedLabels"
        ],
        [
          "list",
          "user",
          "return",
          "Show the row",
          "The checkbox still reflects selection by skill ID.",
          "components.CapabilityList.renderItem"
        ]
      ],
      "sources": {
        "refs": [
          "views.skillItems",
          "views.shortestSkillSource",
          "views.abbreviatedSkillSource",
          "views.skillOptionItem.LabelForWidth",
          "views.skillSource",
          "contracts.SkillOption",
          "contracts.CardEditorChoices"
        ],
        "files": [
          "internal/ui/views/card_editor_skill_labels_test.go",
          "internal/ui/components/capability_labels_cache_test.go",
          "tests/e2e/duplicate_skills_test.go"
        ]
      }
    },
    "editor-layout": {
      "title": "Resize the editor and keep focus in view",
      "summary": "The frame fills the terminal down to the legend. Capability panes grow to twenty entries each, and a clipped puppet photo disappears as a unit.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "editor",
          "views.CardEditor"
        ],
        [
          "list",
          "components.CapabilityList"
        ]
      ],
      "steps": [
        [
          "user",
          "coord",
          "msg",
          "Resize the terminal",
          "The coordinator gives the editor the full terminal height, minus the rows of a visible error banner.",
          "ui.Coordinator.resizeCardEditor"
        ],
        [
          "coord",
          "editor",
          "call",
          "SetSize",
          "Give all text fields, including Face Style, the width beside the portrait. Reflow long inputs when the terminal changes while retaining the cursor position.",
          "views.CardEditor.SetSize"
        ],
        [
          "editor",
          "editor",
          "self",
          "Build the photo and fields",
          "Center artwork in an 18×10 outer frame (16×8 artwork cells) when space allows. A short editor can use the 14×7 outer frame. Resolve saved IDs first and fit PNGs without upscaling.",
          "views.CardEditor.fieldBlocks"
        ],
        [
          "editor",
          "editor",
          "self",
          "Budget rows for the lists",
          "Use the full inventories to size visible panes. Remove blank separators first, then shrink pane rows to their usable minimum before scrolling the form.",
          "views.fitCapabilityRows"
        ],
        [
          "editor",
          "list",
          "call",
          "Render the capability panes",
          "Show at most twenty entries per pane plus overflow indicators. Filtering keeps the pane geometry stable. The first item aligns across short and overflowing panes.",
          "components.CapabilityList.viewSized"
        ],
        [
          "user",
          "editor",
          "key",
          "Navigate fields with Tab",
          "Forward and reverse traversal follow display order and omit hidden sections.",
          "views.CardEditor.CycleFocus"
        ],
        [
          "editor",
          "editor",
          "self",
          "Keep the focused block visible",
          "Account for scroll indicators before choosing the visible rows.",
          "views.CardEditor.syncScroll"
        ],
        [
          "editor",
          "user",
          "return",
          "Show the whole photo or hide it",
          "Keep the adjacent fields through the photo boundary. Optional separators return when the terminal is tall enough.",
          "views.CardEditor.visibleRows"
        ],
        [
          "editor",
          "user",
          "return",
          "Draw the frame down to the legend",
          "Fill any spare rows inside the border once the inventories or the twenty-entry cap prevent the panes from growing further.",
          "views.CardEditor.renderForm"
        ]
      ],
      "sources": {
        "refs": [
          "views.CardEditor.puppetPreview",
          "views.CardEditor.capabilityGeometry",
          "views.CardEditor.capabilityRowGeometry",
          "views.CardEditor.capabilityRows",
          "views.CardEditor.skillLabelsNeedMoreWidth",
          "components.CapabilityList.HeightRange",
          "views.formBlock",
          "views.formLayout",
          "views.NewCardEditor",
          "views.panesWithGaps"
        ],
        "files": [
          "internal/ui/views/card_editor_layout_test.go",
          "internal/ui/components/capability_list_layout_test.go",
          "internal/ui/card_editor_async_internal_test.go",
          "tests/e2e/duplicate_skills_test.go"
        ]
      }
    },
    "trust-rollback": {
      "title": "Unwind a failed launch",
      "summary": "Preparation or process creation can fail before the session is published.",
      "participants": [
        [
          "a",
          "action"
        ],
        [
          "m",
          "session.Manager"
        ],
        [
          "k",
          "disk"
        ],
        [
          "d",
          "driver.AntigravityCLIDriver"
        ],
        [
          "f",
          "settings"
        ]
      ],
      "steps": [
        [
          "a",
          "m",
          "call",
          "Launch a temporary session",
          "A preparation or spawn failure can trigger rollback.",
          "session.Manager.startSessionCore"
        ],
        [
          "m",
          "k",
          "io",
          "Persist the driver intent",
          "Persist before changing external settings. A persistence fault stops preparation.",
          "session.Manager.markWorkspaceTrust"
        ],
        [
          "m",
          "d",
          "call",
          "Prepare workspace trust",
          "The driver distinguishes known no-write errors from uncertain replacement.",
          "driver.prepareTrust"
        ],
        [
          "m",
          "k",
          "io",
          "Clear only a newly added mark",
          "A known no-write failure removes the new entry. Earlier or uncertain entries are retained.",
          "session.Manager.unmarkWorkspaceTrust"
        ],
        [
          "m",
          "k",
          "io",
          "Validate the saved workspace once",
          "Read the record for the exact expected directory. A missing record after any preparation attempt leaves cleanup unresolved.",
          "session.Manager.cleanupNewTemporaryWorkspace"
        ],
        [
          "m",
          "f",
          "call",
          "Remove recorded grants only",
          "Use the validated set, even if the file disappears after it was read.",
          "session.Manager.cleanupTrackedWorkspaceTrust"
        ],
        [
          "m",
          "k",
          "io",
          "Mark cleanup complete",
          "After the temporary copy is removed, an unreferenced empty checkpoint can be reclaimed.",
          "session.Manager.completeWorkspaceTrust"
        ]
      ],
      "sources": {
        "refs": [
          "session.failedTrustRollback",
          "session.TemporaryTrustCleanupError.Error"
        ],
        "files": [
          "internal/session/workspace_trust_rollback_test.go",
          "internal/session/workspace_trust_rollback_unix_internal_test.go"
        ]
      }
    },
    "trust-reclamation": {
      "title": "Reclaim completed trust checkpoints",
      "summary": "Startup and deletion retries can recover after a crash or a failed progress write.",
      "participants": [
        [
          "a",
          "action"
        ],
        [
          "m",
          "session.Manager"
        ],
        [
          "s",
          "api.Service"
        ],
        [
          "x",
          "manifest"
        ],
        [
          "k",
          "disk"
        ]
      ],
      "steps": [
        [
          "a",
          "m",
          "call",
          "Start Kankuro",
          "Load saved sessions before running any reclamation.",
          "session.NewManager"
        ],
        [
          "m",
          "k",
          "io",
          "Require a readable session inventory",
          "An unreadable directory or invalid session file defers reclamation.",
          "session.loadSessions"
        ],
        [
          "s",
          "x",
          "io",
          "Finalize the dashboard or card",
          "The cascade persists completed cleanup before finalization.",
          "api.Service.runDashboardDeletion"
        ],
        [
          "m",
          "x",
          "io",
          "Check remaining deletion consumers",
          "Under admission, inspect live sessions, pending activations, dashboard manifests, and card tombstones.",
          "session.Manager.reclaimWorkspaceTrustLocked"
        ],
        [
          "m",
          "k",
          "io",
          "Retire an unreferenced checkpoint",
          "Only reclaimable empty checkpoints are eligible for removal.",
          "session.Manager.RetireCompletedWorkspaceTrust"
        ],
        [
          "s",
          "m",
          "call",
          "Retry a finalized dashboard",
          "Best-effort reclamation keeps unrelated checkpoint errors out of the successful dashboard result.",
          "session.Manager.ReclaimCompletedWorkspaceTrustBestEffort"
        ]
      ],
      "sources": {
        "refs": [
          "session.trustDeletionInventory",
          "session.cardTrustReferenced",
          "session.dashboardTrustReferenced",
          "session.Manager.hasPendingTrustReference",
          "session.Manager.reclaimWorkspaceTrustByIDLocked",
          "api.finalizedDashboardTrustError"
        ],
        "files": [
          "internal/session/workspace_trust.go",
          "internal/session/workspace_trust_startup_internal_test.go"
        ]
      }
    },
    "duplicate-card": {
      "title": "Open a duplicate from the Cards pane",
      "summary": "The current dashboard reads an available source and opens a writable new-card draft.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "editor",
          "views.CardEditor"
        ]
      ],
      "steps": [
        [
          "dash",
          "dash",
          "self",
          "Render the eligible duplicate hint",
          "At 80 columns the compact quit label makes room for Duplicate alongside Tab, back, launch, new, and edit.",
          "views.Dashboard.footerText"
        ],
        [
          "user",
          "dash",
          "key",
          "Press d",
          "Search consumes d as text. The shortcut reads the selection when the Cards pane has focus.",
          "views.Dashboard.handleKey"
        ],
        [
          "dash",
          "dash",
          "call",
          "Resolve the eligible selection",
          "Use the same availability rule as the footer. Empty, Sessions and deletion-retry rows cannot trigger duplication.",
          "views.Dashboard.duplicableCard"
        ],
        [
          "dash",
          "dash",
          "call",
          "Dispatch the duplicate shortcut",
          "The dashboard passes the selected card ID to its callback.",
          "views.Dashboard.handleDuplicateCard"
        ],
        [
          "dash",
          "coord",
          "call",
          "Request a duplicate editor",
          "Keep the source ID for reload and leave the editor target ID empty.",
          "ui.Coordinator.requestDuplicateCardEditor"
        ],
        [
          "coord",
          "svc",
          "cmd",
          "Load the draft off the UI loop",
          "Capture the source, dashboard, generation, epoch and request.",
          "ui.cardEditorLoadCommand"
        ],
        [
          "svc",
          "svc",
          "call",
          "Check source visibility",
          "Find an available dashboard card. Return an unavailable-source error through the load result.",
          "api.Service.dashboardEditorCard"
        ],
        [
          "svc",
          "svc",
          "call",
          "Build the new-card values",
          "Copy the fields the editor exposes and append the copy suffix.",
          "api.Service.NewCardEditorFromCard"
        ],
        [
          "svc",
          "coord",
          "msg",
          "Return CardEditorLoadedMsg",
          "Discard stale results and surface errors before opening the editor.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "coord",
          "editor",
          "call",
          "Load the editable draft",
          "The blank edit ID selects the New ID Card view.",
          "views.CardEditor.LoadEditor"
        ]
      ],
      "sources": {
        "refs": [
          "views.DashboardCallbacks",
          "ui.Coordinator.dashboardCallbacks",
          "ui.cardEditorPort",
          "api.cardValues"
        ],
        "files": [
          "kankuro_specs.md",
          "project.md"
        ]
      }
    },
    "duplicate-card-save": {
      "title": "Reload, cancel or save a duplicate",
      "summary": "A duplicate uses the new-card save and cancel behavior, with a source-specific reload.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "editor",
          "views.CardEditor"
        ],
        [
          "coord",
          "ui.Coordinator"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "repo",
          "config.FileRepository"
        ]
      ],
      "steps": [
        [
          "user",
          "editor",
          "key",
          "Press Ctrl+R in the duplicate draft",
          "The editor calls the reload callback.",
          "views.CardEditor.handleKey"
        ],
        [
          "editor",
          "coord",
          "call",
          "Reload the same source",
          "A new request supersedes older loads. A read error leaves the open draft available.",
          "ui.Coordinator.cardEditorCallbacks"
        ],
        [
          "coord",
          "svc",
          "cmd",
          "Read source values again",
          "The source ID stays distinct from the blank create target.",
          "api.Service.NewCardEditorFromCard"
        ],
        [
          "svc",
          "coord",
          "msg",
          "Apply the current load result",
          "Reuse the editor generation, epoch and request checks.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "user",
          "editor",
          "key",
          "Press Escape or Enter",
          "Escape cancels an unsaved draft. Enter captures the edited values and starts save.",
          "views.CardEditor.handleKey"
        ],
        [
          "editor",
          "coord",
          "cmd",
          "Submit new-card values on Enter",
          "Keep one save in flight. The duplicate still uses a blank editor target.",
          "ui.Coordinator.cardEditorCallbacks"
        ],
        [
          "coord",
          "svc",
          "call",
          "CreateEditorCard",
          "Apply ordinary create validation and active-dashboard admission.",
          "api.Service.CreateEditorCard"
        ],
        [
          "svc",
          "repo",
          "io",
          "Allocate and save a new card",
          "Persist with a fresh ID and timestamps in the current dashboard.",
          "config.FileRepository.CreateIDCard"
        ],
        [
          "svc",
          "coord",
          "msg",
          "Refresh and return to dashboard",
          "A successful save refreshes inventory. A validation error keeps the submitted form open.",
          "ui.Coordinator.handleSpecialMessages"
        ]
      ]
    },
    "card-pagination": {
      "title": "Fit complete ID cards in the dashboard",
      "summary": "Resize and search recalculate the page from the available list rows. Each card uses its available width and height for skill and persona labels.",
      "participants": [
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "cards",
          "components.CardList"
        ]
      ],
      "steps": [
        [
          "cards",
          "cards",
          "self",
          "Configure card sizing",
          "Give the Bubbles list the full card list body. Use the same height in the card renderer and the delegate so pagination matches the visible rows.",
          "components.NewCardList"
        ],
        [
          "dash",
          "cards",
          "call",
          "Size the card list",
          "The pane keeps compact seven-row cards at 80×24 and 80×28. Taller and wider panes can fit at least three ten-row cards with expanded artwork.",
          "views.Dashboard.SetSize"
        ],
        [
          "dash",
          "cards",
          "call",
          "Update the visible cards",
          "Search or inventory refresh updates Bubbles pagination. If the selection falls outside the result set, select an available item. Empty results reset the cursor.",
          "components.CardList.refreshItems"
        ],
        [
          "dash",
          "cards",
          "call",
          "Read current and total pages",
          "The focused list handles keyboard navigation and maintains the current page.",
          "components.CardList.Pages"
        ],
        [
          "cards",
          "cards",
          "self",
          "Fit capabilities beside the portrait",
          "Measure each whole label including padding and margin. Use the rows below the driver and separator, currently up to two on compact cards and five on expanded cards.",
          "components.renderPillRows"
        ],
        [
          "cards",
          "cards",
          "self",
          "Show one count for hidden capabilities",
          "Fit +N after the last visible label. If space runs out, make room by removing trailing labels and recalculating the count.",
          "components.addPillOverflow"
        ],
        [
          "dash",
          "dash",
          "self",
          "Render the cards pane",
          "The count appears beside ID Cards when multiple pages exist. The existing second row remains available for search.",
          "views.Dashboard.renderCardsPane"
        ]
      ],
      "sources": {
        "files": [
          "internal/ui/components/card_list_test.go",
          "internal/ui/views/dashboard_layout_test.go",
          "internal/ui/components/card_render_layout_test.go"
        ],
        "refs": [
          "components.renderCardItem",
          "components.cardGeometry",
          "components.pillRow"
        ]
      }
    },
    "settings-inventory": {
      "title": "Read Settings and scroll the inventory",
      "summary": "Open Settings from the dashboard and inspect commands, source paths and MCP names.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "dashboard",
          "views.Dashboard"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "api",
          "api.Service"
        ],
        [
          "settings",
          "views.SettingsView"
        ]
      ],
      "steps": [
        [
          "user",
          "dashboard",
          "key",
          "Press c",
          "The dashboard still opens Settings.",
          "views.Dashboard.handleOpenSettings"
        ],
        [
          "dashboard",
          "ui",
          "msg",
          "Enter the Settings view",
          "The visit identifies the screen that requested inventory.",
          "ui.Coordinator.navigateToView"
        ],
        [
          "ui",
          "settings",
          "call",
          "Render while loading",
          "Show a loading state for sections on the first read.",
          "views.SettingsView.renderDisplay"
        ],
        [
          "ui",
          "api",
          "cmd",
          "Read four source inventories",
          "The configuration service reads source definitions and preserves their stored order.",
          "ui.Coordinator.loadSettingsInventory"
        ],
        [
          "api",
          "api",
          "call",
          "Read MCP display rows",
          "The registry supplies display names and the built-in marker.",
          "api.Service.ReadMCPRows"
        ],
        [
          "ui",
          "settings",
          "msg",
          "Apply current inventory results",
          "Scope and request checks admit only the latest read for this Settings visit. A failed section retains its last successful rows.",
          "views.SettingsView.ApplyInventory"
        ],
        [
          "settings",
          "user",
          "return",
          "Render the full Settings frame",
          "The command and toggle rows stay visible. Long inventory values wrap and the viewport scrolls beneath them.",
          "views.SettingsView.renderDisplay"
        ],
        [
          "user",
          "settings",
          "key",
          "Scroll with arrows or page keys",
          "Scroll input moves the inventory while the edit and back controls stay visible.",
          "views.SettingsView.updateDisplay"
        ]
      ],
      "sources": {
        "refs": [
          "messages.SettingsInventoryMsg",
          "views.NewSettingsView",
          "views.SettingsView.SetSize",
          "views.inventorySection"
        ],
        "files": [
          "internal/ui/views/settings.go",
          "internal/ui/views/settings_inventory_test.go",
          "tests/e2e/settings_journey_test.go"
        ]
      }
    },
    "settings-managers": {
      "title": "Open a manager and return to the draft",
      "summary": "Use Settings shortcuts and the edit form to reach the existing source and MCP managers.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "settings",
          "views.SettingsView"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "sources",
          "views.SourceManager"
        ],
        [
          "mcps",
          "views.MCPManager"
        ]
      ],
      "steps": [
        [
          "user",
          "settings",
          "key",
          "Press e or Enter to edit",
          "The existing form owns both command inputs and both toggles.",
          "views.SettingsView.startEdit"
        ],
        [
          "settings",
          "user",
          "return",
          "Render Edit Settings",
          "The action list has Puppet, Workspace, Skill, Persona and MCP rows. Short terminals compact the spacers.",
          "views.SettingsView.renderEdit"
        ],
        [
          "user",
          "settings",
          "key",
          "Focus and activate a manager",
          "Enter or Space selects the action. The existing settings save behavior stays with command and toggle rows.",
          "views.SettingsView.handleEditEnter"
        ],
        [
          "settings",
          "ui",
          "cmd",
          "Request the manager destination",
          "The callback captures dashboard, generation, Settings visit and draft ID.",
          "ui.Coordinator.settingsCallbacks"
        ],
        [
          "ui",
          "sources",
          "call",
          "Open the existing source manager",
          "The coordinator validates the destination and current edit draft before opening an existing source manager.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "ui",
          "mcps",
          "call",
          "Open MCP Manager",
          "The coordinator remembers Edit Settings as the manager return target.",
          "ui.Coordinator.navigateToView"
        ],
        [
          "sources",
          "ui",
          "msg",
          "Back from a source manager",
          "Source kind and visit prevent a delayed Escape from acting on another screen.",
          "views.SourceManager.Update"
        ],
        [
          "mcps",
          "ui",
          "msg",
          "Back from MCP Manager",
          "Dashboard and manager visit scope the return event.",
          "views.MCPManager.Update"
        ],
        [
          "ui",
          "settings",
          "call",
          "Return to the Settings model",
          "The current draft and focus carry over while the inventory read starts again.",
          "ui.Coordinator.navigateToView"
        ]
      ],
      "sources": {
        "refs": [
          "messages.SettingsManagerNavigateMsg",
          "messages.SourceManagerBackMsg",
          "messages.MCPManagerBackMsg",
          "views.SourceManager.MatchesBack",
          "views.SettingsView.handleEditSpace",
          "views.SettingsView.openManager"
        ],
        "files": [
          "internal/ui/callbacks.go",
          "internal/ui/navigation.go",
          "internal/ui/settings_inventory_internal_test.go",
          "internal/ui/navigation_test.go"
        ]
      }
    },
    "settings-mcp-back": {
      "title": "Leave the nested MCP form safely",
      "summary": "Open an MCP form from the manager, then save or go back.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "manager",
          "views.MCPManager"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "form",
          "views.MCPForm"
        ],
        [
          "settings",
          "views.SettingsView"
        ]
      ],
      "steps": [
        [
          "user",
          "manager",
          "key",
          "Open an MCP server form",
          "New or an editable row enters the existing form.",
          "views.MCPManager.Update"
        ],
        [
          "manager",
          "ui",
          "msg",
          "Request the MCP editor",
          "The manager scope already ties edit admission to its visit.",
          "ui.Coordinator.matchesMCPManagerScope"
        ],
        [
          "ui",
          "form",
          "call",
          "Set the form visit and return view",
          "Dashboard, generation and form visit scope Back even during loading or saving.",
          "views.MCPForm.SetBackScope"
        ],
        [
          "form",
          "ui",
          "msg",
          "Send a visit-scoped Back event",
          "Escape captures the visit active when the key arrived.",
          "views.MCPForm.Update"
        ],
        [
          "ui",
          "manager",
          "call",
          "Return to MCP Manager",
          "A matching form Back invalidates outstanding editor reads. A successful current save also returns to the manager.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "manager",
          "ui",
          "msg",
          "Press Escape in MCP Manager",
          "The correct manager visit keeps the original entry route.",
          "views.MCPManager.Update"
        ],
        [
          "ui",
          "settings",
          "call",
          "Restore the Settings draft",
          "The Settings entry returns to the same draft and focus. A manager opened by the dashboard shortcut returns to the dashboard.",
          "ui.Coordinator.navigateToView"
        ]
      ],
      "sources": {
        "refs": [
          "messages.MCPFormBackMsg",
          "views.MCPForm.handleSubmit"
        ],
        "files": [
          "internal/ui/views/mcp_form.go",
          "internal/ui/views/mcp_manager.go",
          "internal/ui/settings_inventory_internal_test.go"
        ]
      }
    },
    "settings-refresh": {
      "title": "Refresh open Settings after file changes",
      "summary": "The existing configuration poll picks up source or MCP changes while Settings is open.",
      "participants": [
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "poll",
          "ui.refresher.scopedConfigIfChanged",
          "Configuration poll"
        ],
        [
          "disk",
          "config.FileRepository"
        ],
        [
          "settings",
          "views.SettingsView"
        ]
      ],
      "steps": [
        [
          "ui",
          "poll",
          "cmd",
          "Check the config fingerprint",
          "The existing periodic refresh checks for underlying changes.",
          "ui.refresher.scopedConfigIfChanged"
        ],
        [
          "poll",
          "disk",
          "io",
          "Read registry file stamps",
          "File size and modification time now cover the four source-definition files as well as derived registries and MCPs.",
          "config.registryFiles"
        ],
        [
          "poll",
          "ui",
          "msg",
          "Apply the scoped config result",
          "The coordinator discards superseded or out-of-scope results.",
          "ui.Coordinator.handleConfigFingerprint"
        ],
        [
          "ui",
          "ui",
          "cmd",
          "Start the current Settings read",
          "An accepted config refresh also refreshes Settings when that view is active.",
          "ui.Coordinator.loadSettingsInventory"
        ],
        [
          "ui",
          "settings",
          "msg",
          "Publish the latest eligible inventory",
          "A newer settings visit or request invalidates earlier responses. The editable values are held separately.",
          "views.SettingsView.ApplyInventory"
        ]
      ],
      "sources": {
        "refs": [
          "config.FileRepository.Fingerprint",
          "api.Service.ReadRegistryChangeToken"
        ],
        "files": [
          "internal/config/storage.go",
          "internal/ui/handlers.go",
          "internal/ui/settings_inventory_internal_test.go"
        ]
      }
    },
    "settings-mutation": {
      "title": "Refresh inventory after manager mutations",
      "summary": "A completed save or delete becomes visible even if the user has already backed out to Settings.",
      "participants": [
        [
          "sources",
          "views.SourceManager"
        ],
        [
          "mcp",
          "views.MCPForm",
          "MCP form and manager"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "settings",
          "views.SettingsView"
        ]
      ],
      "steps": [
        [
          "sources",
          "ui",
          "msg",
          "Report a saved source change",
          "The source manager keeps its existing save and sync flow, including explicit refresh requests.",
          "views.SourceManager.mutate"
        ],
        [
          "mcp",
          "ui",
          "msg",
          "Receive pending MCP completion",
          "MCP save or deletion may finish after Esc has left the form or manager.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "ui",
          "ui",
          "cmd",
          "Refresh configuration after MCP write",
          "Successful completions also refresh the Settings inventory when it is open.",
          "ui.Coordinator.refreshAfterMCPMutation"
        ],
        [
          "ui",
          "settings",
          "msg",
          "Update read-only rows",
          "The inventory result leaves commands, toggles and focus owned by the active draft.",
          "views.SettingsView.ApplyInventory"
        ]
      ],
      "sources": {
        "refs": [
          "messages.SettingsInventoryMsg",
          "ui.Coordinator.handleConfigFingerprint"
        ],
        "files": [
          "internal/ui/configuration_ports.go",
          "internal/ui/mcp_manager_gaps_test.go",
          "internal/ui/configuration_pending_internal_test.go"
        ]
      }
    },
    "message-compose": {
      "title": "Compose a dashboard message",
      "summary": "Select a live session, edit the prompt and choose Now, In x min, Every x min or At HH:MM:SS.",
      "participants": [
        [
          "u",
          "user"
        ],
        [
          "d",
          "views.Dashboard"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "form",
          "views.MessageComposer"
        ],
        [
          "s",
          "api.MessageScheduler"
        ]
      ],
      "steps": [
        [
          "u",
          "d",
          "key",
          "m on a live session",
          "Capture the session and its current process identity.",
          "views.Dashboard.handleKey"
        ],
        [
          "d",
          "c",
          "msg",
          "Open a scoped composer visit",
          "A stale dashboard generation cannot open a draft.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "form",
          "call",
          "NewMessageComposer",
          "Bind submission and cancellation to this view visit.",
          "views.NewMessageComposer"
        ],
        [
          "u",
          "form",
          "key",
          "Tab, select a mode, Ctrl+Enter",
          "Enter on Submit also confirms. Pending input is frozen and a successful result is read-only.",
          "views.MessageComposer.Update"
        ],
        [
          "form",
          "c",
          "msg",
          "Confirm captured text and timing",
          "A failed confirmation restores input to the same draft.",
          "views.MessageComposer.confirm"
        ],
        [
          "c",
          "s",
          "cmd",
          "Schedule(request)",
          "The background command owns a copy of the scoped request.",
          "api.MessageScheduler.Schedule"
        ],
        [
          "c",
          "form",
          "msg",
          "Show the confirmation result",
          "Now reports acceptance. Other modes show their first due time.",
          "views.MessageComposer.SetResult"
        ]
      ],
      "sources": {
        "refs": [
          "views.MessageComposer.moveFocus",
          "views.MessageComposer.setFocus",
          "views.MessageComposer.SetSize",
          "views.MessageComposer.View",
          "views.MessageComposer.Init",
          "views.MessageDraft",
          "ui.messagePort",
          "ui.messageOpen",
          "ui.messageSubmit",
          "ui.messageSubmitted",
          "ui.messageCancel",
          "ui.Capabilities",
          "contracts.SessionSummary",
          "models.SessionRows",
          "api.summarizeSession"
        ]
      }
    },
    "message-deadline": {
      "title": "Resolve and dispatch a dashboard deadline",
      "summary": "Immediate sends queue at confirmation. One-shots and repeats enter the queue when due.",
      "participants": [
        [
          "s",
          "api.MessageScheduler"
        ],
        [
          "clock",
          "clock"
        ],
        [
          "run",
          "api.OperationRunner"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "s",
          "svc",
          "call",
          "EnqueueHumanMessage for Now",
          "Pin the process selected by the user.",
          "api.Service.EnqueueHumanMessage"
        ],
        [
          "s",
          "run",
          "call",
          "Check one-shot journal availability",
          "Surface an unavailable runner during confirmation.",
          "api.OperationRunner.messageAdmissionAvailable"
        ],
        [
          "s",
          "clock",
          "call",
          "Resolve the requested time",
          "Elapsed minutes and local HH:MM:SS respect their own clock. Local time includes the next valid instant across daylight-saving changes.",
          "api.nextClockTime"
        ],
        [
          "s",
          "s",
          "self",
          "Hold one-shot or save recurring work",
          "Confirmation validates dashboard membership and the captured live destination.",
          "api.MessageScheduler.Schedule"
        ],
        [
          "s",
          "clock",
          "call",
          "Compare waits against one sample",
          "The background loop rechecks wall time and respects elapsed-time deadlines.",
          "api.nextOccurrence"
        ],
        [
          "s",
          "svc",
          "call",
          "Dispatch the due occurrence",
          "Resolve the active process of the saved session and admit the occurrence.",
          "api.MessageScheduler.dispatch"
        ]
      ],
      "sources": {
        "refs": [
          "api.positiveMinutes",
          "api.MessageScheduler.run",
          "api.MessageScheduler.signal",
          "api.MessageMode",
          "api.MessageScheduleResult",
          "api.scheduledMessage",
          "api.scheduledOccurrence",
          "contracts.MessageMode",
          "contracts.MessageScheduleResult",
          "contracts.MessageRequest"
        ]
      }
    },
    "message-recurring": {
      "title": "Recover recurring schedules and preserve cadence",
      "summary": "Persist intervals by session, advance past missed occurrences and follow the session through relaunch.",
      "participants": [
        [
          "app",
          "root.run"
        ],
        [
          "s",
          "api.MessageScheduler"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "disk",
          "disk"
        ],
        [
          "svc",
          "api.Service"
        ]
      ],
      "steps": [
        [
          "app",
          "s",
          "call",
          "Snapshot schedules at startup",
          "Recovery scans definitions present before the worker starts.",
          "api.newMessageScheduler"
        ],
        [
          "s",
          "store",
          "call",
          "AddRecurringSchedule on confirmation",
          "A scheduled message is acknowledged after the interval and due instant are persisted.",
          "session.MessageStore.AddRecurringSchedule"
        ],
        [
          "store",
          "disk",
          "io",
          "Write history atomically",
          "Schedule definitions share the history file.",
          "session.MessageStore.saveLocked"
        ],
        [
          "s",
          "s",
          "self",
          "Advance from the previous deadline",
          "Startup skips elapsed ticks. At runtime the schedule advances to the first future deadline.",
          "api.advanceDeadline"
        ],
        [
          "s",
          "store",
          "call",
          "ClaimRecurringSchedule",
          "Advance the deadline durably before dispatch. A failed write leaves the occurrence unclaimed.",
          "session.MessageStore.ClaimRecurringSchedule"
        ],
        [
          "s",
          "svc",
          "call",
          "Queue one attempt for the live process",
          "The schedule and due instant determine the request ID. Unavailable recipients skip that tick.",
          "api.MessageScheduler.dispatch"
        ],
        [
          "store",
          "store",
          "self",
          "Prune recurring send receipts",
          "History eviction bounds receipts for already claimed occurrences.",
          "session.MessageStore.pruneRecurringSendsLocked"
        ]
      ],
      "sources": {
        "refs": [
          "session.NewMessageStore",
          "session.RecurringSchedule",
          "session.messageStoreData",
          "session.sendReceipt",
          "session.MessageAdmission"
        ]
      }
    },
    "message-delivery": {
      "title": "Order and submit prompts through the shared queue",
      "summary": "Dashboard and MCP admission converge on one operation runner and one PTY submission path.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "run",
          "api.OperationRunner"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "mgr",
          "session.Manager"
        ],
        [
          "driver",
          "driver.GenericCLIDriver"
        ],
        [
          "pty",
          "pty"
        ]
      ],
      "steps": [
        [
          "svc",
          "run",
          "chan",
          "Admit the prepared message",
          "Dashboard sends reserve through in-process scope. The MCP send flow uses the authenticated calling activation.",
          "api.OperationRunner.accept"
        ],
        [
          "run",
          "store",
          "call",
          "Publish durable intent and acceptance",
          "Reserve history with an operation journal record and store the destination process identity.",
          "api.preparedDelivery.publish"
        ],
        [
          "run",
          "mgr",
          "cmd",
          "Run the submission callback",
          "The admission handles caller authority, lifecycle conflicts and cancellation.",
          "api.preparedDelivery.submission"
        ],
        [
          "mgr",
          "store",
          "call",
          "WaitTurn for the recipient process",
          "Earlier accepted human or MCP messages block this turn until terminal.",
          "session.MessageStore.WaitTurn"
        ],
        [
          "mgr",
          "driver",
          "call",
          "SubmitMessage against the pinned target",
          "The manager validates the reservation and the driver acquires the shared input gate.",
          "session.Manager.SubmitMessage"
        ],
        [
          "driver",
          "pty",
          "io",
          "Write the prompt and Enter",
          "Dashboard prompts use the user text. Agent prompts include the correlated reporting header.",
          "driver.formatPrompt"
        ],
        [
          "mgr",
          "store",
          "call",
          "UpdateDelivery with PTY evidence",
          "Distinguish submitted, unwritten and uncertain outcomes.",
          "session.MessageStore.UpdateDelivery"
        ]
      ],
      "sources": {
        "refs": [
          "api.Service.enqueueHumanMessage",
          "session.Manager.ReserveHumanMessage",
          "session.MessageAdmission.RecipientProcessID",
          "api.humanMessageAuthority",
          "api.humanMessageAuthority.validate",
          "api.humanMessageAuthority.monitor",
          "api.MessageRequest"
        ]
      }
    },
    "message-feedback": {
      "title": "Show scoped delivery feedback at 80×24",
      "summary": "Show the delivery result briefly at 80×24 and restore the row when the notice is dismissed.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "c",
          "ui.Coordinator"
        ],
        [
          "d",
          "views.Dashboard"
        ],
        [
          "u",
          "user"
        ]
      ],
      "steps": [
        [
          "svc",
          "c",
          "chan",
          "Emit a scoped result",
          "The event carries dashboard, session and delivery evidence. Failures also go to the log.",
          "api.Service.emitHumanEvent"
        ],
        [
          "c",
          "c",
          "msg",
          "Read the result on a coordinator tick",
          "The coordinator stores the result for its dashboard with a six-second expiry. A newer result gets its own expiry.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "c",
          "msg",
          "Expire notices on a tick",
          "The regular refresh tick removes notices once their deadline passes.",
          "ui.Coordinator.handleSpecialMessages"
        ],
        [
          "c",
          "c",
          "call",
          "Dismiss notice on dashboard exit",
          "Leaving the dashboard clears its current notice, including going back to the dashboard list.",
          "ui.Coordinator.navigateToView"
        ],
        [
          "c",
          "d",
          "call",
          "Resize dashboard for the status row",
          "Reserve a row while the notice is visible and restore it to the dashboard after dismissal.",
          "ui.Coordinator.resizeMessageDashboard"
        ],
        [
          "d",
          "u",
          "return",
          "Render status and shortcuts",
          "The status is clipped to the terminal width.",
          "ui.Coordinator.View"
        ]
      ],
      "sources": {
        "refs": [
          "api.MessageScheduler.Events",
          "api.MessageScheduler.emit",
          "api.MessageEvent",
          "contracts.MessageEvent"
        ]
      }
    },
    "message-cleanup": {
      "title": "Remove scheduled work and close admission",
      "summary": "Deletion drops owned schedules. Shutdown joins the scheduler before the operation runner.",
      "participants": [
        [
          "app",
          "root.run"
        ],
        [
          "store",
          "session.MessageStore"
        ],
        [
          "s",
          "api.MessageScheduler"
        ],
        [
          "r",
          "api.OperationRunner"
        ]
      ],
      "steps": [
        [
          "store",
          "store",
          "call",
          "DeleteRecipient removes schedules",
          "The existing session cleanup checkpoint removes persisted schedules.",
          "session.MessageStore.DeleteRecipient"
        ],
        [
          "store",
          "store",
          "call",
          "DeleteDashboard removes schedules",
          "The dashboard cleanup checkpoint removes remaining definitions.",
          "session.MessageStore.DeleteDashboard"
        ],
        [
          "store",
          "s",
          "call",
          "Purge in-memory one-shots",
          "Deletion hooks remove pending messages for the deleted owner.",
          "api.MessageScheduler.removePending"
        ],
        [
          "app",
          "s",
          "call",
          "Close and join scheduler",
          "Reject new confirmations and due work once scheduler admission closes.",
          "api.MessageScheduler.Close"
        ],
        [
          "app",
          "r",
          "call",
          "Shutdown operation runner",
          "Drain or cancel work according to the existing runner lifecycle.",
          "api.OperationRunner.Shutdown"
        ]
      ],
      "sources": {
        "refs": [
          "api.MessageScheduler.removeDashboard",
          "api.MessageScheduler.removeRecipient",
          "session.MessageStore.SetDeletionHooks"
        ]
      }
    },
    "png-source-sync": {
      "title": "Discover and save puppet artwork",
      "summary": "Startup and Puppet Sources updates scan configured directories and rebuild the registry.",
      "participants": [
        [
          "repo",
          "config.FileRepository"
        ],
        [
          "disk",
          "disk"
        ],
        [
          "decode",
          "artwork.Decode"
        ]
      ],
      "steps": [
        [
          "repo",
          "disk",
          "io",
          "Scan configured sources",
          "Startup and settings updates both reach repository sync.",
          "config.FileRepository.syncPuppetsFromSourcesLocked"
        ],
        [
          "repo",
          "disk",
          "io",
          "Read a .puppet file",
          "Normalize terminal text, then keep up to eight rows of sixteen display columns. The width budget counts displayed cells, including wide glyphs.",
          "config.readPuppetFile"
        ],
        [
          "repo",
          "disk",
          "io",
          "Open regular PNG source",
          "Case-insensitive extension and regular-file check.",
          "config.readPuppetFile"
        ],
        [
          "repo",
          "decode",
          "call",
          "Decode and fit PNG",
          "Check input limits and pass config’s 32×32 cache dimensions to the decoder.",
          "artwork.Decode"
        ],
        [
          "repo",
          "disk",
          "io",
          "Persist deduplicated registry",
          "Built-ins and same-stem text entries retain precedence. Valid siblings persist before the skipped-file warning returns.",
          "config.writePuppetsWithDedup"
        ]
      ],
      "sources": {
        "refs": [
          "config.normalizePuppetLine",
          "config.truncatePuppetLine"
        ],
        "files": [
          "internal/config/puppet_sources_test.go"
        ]
      }
    },
    "png-select-puppet": {
      "title": "Preview and save a puppet in the card editor",
      "summary": "The card editor loads choices and applies the selection returned by its modal.",
      "participants": [
        [
          "user",
          "user"
        ],
        [
          "svc",
          "api.Service"
        ],
        [
          "editor",
          "views.CardEditor"
        ],
        [
          "picker",
          "views.PuppetSelectorModal"
        ]
      ],
      "steps": [
        [
          "svc",
          "editor",
          "return",
          "Supply editor choices",
          "The response includes a detached raster when present.",
          "api.Service.ReadCardEditorChoices"
        ],
        [
          "editor",
          "picker",
          "call",
          "Set available options",
          "Keep the active choice through a refresh.",
          "views.PuppetSelectorModal.SetPuppets"
        ],
        [
          "user",
          "picker",
          "key",
          "Open selector and move cursor",
          "The selector gives both formats a viewport up to 16×8 terminal cells. Smaller PNGs keep their native size.",
          "views.PuppetSelectorModal.renderCell"
        ],
        [
          "picker",
          "editor",
          "return",
          "Return the selected artwork ID",
          "The editor stores the reference with the card.",
          "views.PuppetSelectorModal.Selected"
        ],
        [
          "editor",
          "editor",
          "call",
          "Render photo preview",
          "Resolve saved IDs first and preserve legacy names. Center artwork in the 16×8 interior of the full photo, using a smaller photo or a label when space is limited.",
          "views.CardEditor.puppetPreview"
        ]
      ]
    },
    "png-display-puppet": {
      "title": "Display artwork on dashboard cards and sessions",
      "summary": "Display choices are resolved into the rows used by the dashboard and selected session.",
      "participants": [
        [
          "svc",
          "api.Service"
        ],
        [
          "ui",
          "ui.Coordinator"
        ],
        [
          "dash",
          "views.Dashboard"
        ],
        [
          "center",
          "components.SessionCenter"
        ],
        [
          "terminal",
          "puppet-screen"
        ]
      ],
      "steps": [
        [
          "svc",
          "ui",
          "return",
          "Provide display choices",
          "Artwork samples accompany the choice metadata.",
          "api.Service.ReadDisplayChoices"
        ],
        [
          "ui",
          "dash",
          "call",
          "Apply inventory snapshot",
          "Card and session rows resolve a reference to artwork data.",
          "views.Dashboard.SetInventory"
        ],
        [
          "dash",
          "terminal",
          "io",
          "Render artwork in card face",
          "Use a 16×8 artwork box when the list can show three expanded cards. Compact cards typically use 10×5. Skill and persona labels fill the available space beside the portrait. Transparent PNG cells use the card background.",
          "components.renderCardItem"
        ],
        [
          "dash",
          "center",
          "call",
          "Supply selected session",
          "The center receives its own presentation row.",
          "components.SessionCenter.SetSession"
        ],
        [
          "center",
          "terminal",
          "io",
          "Render artwork beside header",
          "Reserve room for session metadata and the body. Fit PNGs within the remaining space, up to 16×8 cells, and show text artwork only when it fits whole.",
          "components.SessionCenter.headerRows"
        ]
      ],
      "sources": {
        "refs": [
          "components.cardGeometry",
          "components.RenderRasterOn",
          "components.SessionCenter.headerRows"
        ],
        "files": [
          "internal/ui/components/card_list_test.go",
          "internal/ui/components/session_center_test.go",
          "tests/e2e/png_puppet_test.go"
        ]
      }
    }
  },
  "rules": [
    {
      "n": "1",
      "title": "No tea.Cmd closure touches coordinator state",
      "ref": "ui.Coordinator",
      "why": "A command's closure runs on its own goroutine. Reading or writing c.views, c.center, c.currentView, c.err or c.settings there is a concurrent access that can crash the app. Snapshot what you need before returning the closure.",
      "check": "Capture IDs, generation and settings by value. Run the coordinator command-closure race regression; external test adapters call the real scoped route.",
      "flows": [
        "tick",
        "launch",
        "terminal",
        "ide"
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.launchIDE",
          "ui.Coordinator.launchTerminal",
          "api.Service.OpenSessionWorkspace"
        ],
        "files": [
          "internal/ui/command_race_internal_test.go"
        ]
      }
    },
    {
      "n": "2",
      "title": "Never navigate from inside a view's Update",
      "ref": "ui.Coordinator.navigateTo",
      "why": "Update writes the view back into c.views[c.currentView] after the view returns. Navigating during that call stores the old view under the new key; it once replaced the dashboard with the agent-switch view.",
      "check": "Navigate from handleSpecialMessages / handleSessionMessages. See navigateTo's doc comment.",
      "flows": [
        "editcard",
        "launch"
      ]
    },
    {
      "n": "3",
      "title": "DataLoadedMsg is always a full snapshot",
      "ref": "messages.DataLoadedMsg",
      "why": "A nil field means \"that registry could not be read this round, keep what you have\". Wiping a list makes CapabilityList.SelectedIDs() drop items, and the next save silently loses the card's skills.",
      "check": "Focused read results carry explicit attempted/error state. Failed inventories retain prior choices; center data is published separately through SetCenterData, not a partial DataLoadedMsg.",
      "flows": [
        "tick",
        "preview"
      ]
    },
    {
      "n": "4",
      "title": "The error banner clears on the next keypress",
      "ref": "ui.Coordinator.Update",
      "why": "Navigation leaves it alone, so an ErrorMsg batched beside a NavigateMsg survives in either order.",
      "check": "TestErrorSurvivesNavigationInEitherOrder, TestKeyPressClearsBanner.",
      "flows": [
        "mutation",
        "workspace-command-errors"
      ],
      "sources": {
        "refs": [
          "ui.Coordinator.handleSessionMessages"
        ],
        "files": [
          "internal/ui/error_banner_test.go",
          "internal/ui/terminal_launch_test.go"
        ]
      }
    },
    {
      "n": "5",
      "title": "Application saves preserve unedited card fields",
      "ref": "api.Service.UpdateEditorCard",
      "why": "The UI carries only editable values and explicit changes. Application policy reloads storage and checks ownership and opaque full-record revision before applying those changes.",
      "check": "Card editor and API membership/revision tests; missing choices must not erase selected IDs.",
      "flows": [
        "savecard",
        "sub-clear"
      ]
    },
    {
      "n": "6",
      "title": "Config read-modify-write goes through Update*Sources(fn)",
      "ref": "config.FileRepository.UpdateSkillSources",
      "why": "Listing, mutating and saving in separate calls means a failed read persists a truncated list. A save whose re-sync failed returns *config.SyncFailedError: refresh and warn.",
      "check": "Use the Update*Sources functions; never compose List + Save yourself.",
      "flows": [
        "source"
      ]
    },
    {
      "n": "7",
      "title": "Exported repository methods lock; *Locked helpers assume the lock",
      "ref": "config.FileRepository",
      "why": "Go mutexes are not reentrant. A locked method calling another locked method deadlocks the whole TUI.",
      "check": "Internal calls use the *Locked variants.",
      "flows": []
    },
    {
      "n": "8",
      "title": "\"Started, but the record didn't save\" is not a failure",
      "ref": "session.Manager.LaunchInDashboardWithIDContext",
      "why": "Launch, Relaunch and SwitchAgent wrap a post-spawn persist error in ErrPersistFailed. The agent is running; the UI still offers attach and shows a warning.",
      "check": "Callers use errors.Is(err, session.ErrPersistFailed).",
      "flows": [
        "launch",
        "resume"
      ]
    },
    {
      "n": "9",
      "title": "Rendered output keeps its shape",
      "ref": "components.TruncateHead",
      "why": "Fit content by measured width, never bytes, and never let lipgloss word-wrap a row that must stay on one line: one extra column makes an outer border wrap the whole row.",
      "check": "Layout sweeps in *_layout_test.go with uitest.AssertExactRect / AssertWithin.",
      "flows": []
    },
    {
      "n": "10",
      "title": "A sized component keeps its elements in place",
      "ref": "components.CapabilityList.viewSized",
      "why": "Where an element sits depends on the size the component was given, never on what it shows (page, scroll, search). Pad lists to their width, join left-aligned, reserve rows for optional elements.",
      "check": "TestWorkspacePickerKeepsColumnsAcrossPages, TestCapabilityListItemsKeepTheirRows, TestCardEditorListsKeepTheirPlace.",
      "flows": []
    },
    {
      "n": "11",
      "title": "Keep sub-workspace ownership and publication serialized",
      "ref": "session.Manager.prepareSubWorkspacesSnapshot",
      "why": "Sub-workspace manifest decisions and copy publication share the manager preparation gate. Existing managed copies retain work; concurrent preparations must not publish conflicting destinations. Initial launch captures only its selected descriptors under the gate, while the manifest retains directory-wide ownership.",
      "check": "Review the mutex scope and transaction bookkeeping; run workspace/collision/failure tests and go test -race ./....",
      "flows": [
        "workspace",
        "launch"
      ],
      "sources": {
        "refs": [
          "session.subWorkspaceTransaction.rollback",
          "session.shouldCopySubWorkspace",
          "session.Manager.prepareSubWorkspacesSnapshot"
        ],
        "files": [
          "internal/session/sub_workspaces.go"
        ]
      }
    },
    {
      "n": "12",
      "title": "Main supplies built-in skill bytes; config owns protected copies",
      "ref": "config.SetBuiltinMCPCLISkillContent",
      "why": "main embeds mcp-cli and kankuro-puppet content; config clones bytes on injection and lookup under separate mutexes. Drivers deploy built-in content by stable identity.",
      "check": "TestBuiltinSkillContentOwnershipAndMissingValues, TestBuiltinSkillContentConcurrentReads and TestEmbeddedMCPCLISkillDeploysThroughConfig.",
      "flows": [
        "startup",
        "skills"
      ],
      "sources": {
        "refs": [
          "config.GetBuiltinSkillContent",
          "root.main"
        ],
        "files": [
          "internal/config/builtins_test.go",
          "main_test.go"
        ]
      }
    },
    {
      "n": "13",
      "title": "Bindings belong to a session/card; credentials belong to an activation",
      "ref": "session.Manager.RegisterConversation",
      "why": "A report authenticated with an old activation must not change the native conversation for a replacement. Bindings persist; runtime credentials do not. Registration confirmation and persistence are separate outcomes.",
      "check": "conversation_test.go and MCP registration tests exercise early reports, stale tokens, conflicts and persistence failures.",
      "flows": [
        "registration",
        "resume",
        "recovery"
      ]
    },
    {
      "n": "14",
      "title": "Dashboard access comes from deployed activation permission",
      "ref": "session.Manager.ResolveDashboardCaller",
      "why": "Dashboard Control requires a live deployed credential and selected Kankuro MCP. Persisted session membership determines the caller dashboard; human navigation and caller-supplied IDs cannot widen access.",
      "check": "service and MCP tests cover omitted permission, revoked credentials and scoped discovery/control.",
      "flows": [
        "control",
        "registration",
        "reports"
      ]
    },
    {
      "n": "15",
      "title": "Retries must not repeat process or input effects",
      "ref": "api.OperationRunner",
      "why": "Persist intent before execution, deduplicate by caller/request/fingerprint, and retain compact send receipts. Restart marks uncertain effects interrupted rather than executing them again.",
      "check": "OperationRunner tests plus messaging admission/persistence/ordering regressions.",
      "flows": [
        "operations",
        "send",
        "recovery",
        "mcp-workspace-discovery"
      ]
    },
    {
      "n": "16",
      "title": "Published process is distinct from message availability",
      "ref": "session.Manager.deliveryAvailableLocked",
      "why": "Humans attach immediately after spawn. A ten-second activation-owned timer gates dashboard and MCP delivery; old timers must not enable a replacement activation. Waiting and silence never mean task completion.",
      "check": "startup lifecycle tests use an injected clock and cover early registration, replacement, exit and shutdown.",
      "flows": [
        "readiness",
        "watch",
        "send"
      ]
    },
    {
      "n": "17",
      "title": "Card ownership and deletion share admission",
      "ref": "api.Service.ConfirmCardDeletion",
      "why": "Only the immutable owner edits or deletes a card. Unsharing refuses foreign references; confirmed global deletion preserves existing foreign sessions while blocking new use. Persist exact pending cleanup paths before cancelling activations. Temporary-workspace trust checkpoints remain available while overlapping card or dashboard deletion can replay cleanup.",
      "check": "Owner/foreign-reference tests, pending-activation cleanup failures, durable tombstone restart/retry tests.",
      "flows": [
        "card-delete",
        "card-recovery",
        "deleted-session"
      ]
    },
    {
      "n": "18",
      "title": "Explicit reports carry user-defined workflow meaning",
      "ref": "session.MessageStore.RecordReply",
      "why": "Progress, completed, question and blocked retain user-defined workflow meaning. Completed, blocked and question also wake the exact original sender; progress is silent and the worker must keep working. Wake-up does not mean Kankuro approved work or advanced a stage.",
      "check": "Store, API and MCP tests cover report identity, idempotency, kinds, notification metadata and correlated retrieval.",
      "flows": [
        "reports",
        "report-progress",
        "report-inspection"
      ]
    },
    {
      "n": "19",
      "title": "Prepare configuration before runtime",
      "ref": "configstartup.PrepareStartup",
      "why": "Initialize an empty root directly; existing roots require complete current-format records. Hold the root lock throughout runtime.",
      "check": "Fresh/restart/partial-root and cross-record validation tests in internal/configstartup.",
      "flows": [
        "startup"
      ]
    },
    {
      "n": "20",
      "title": "Session membership never moves",
      "ref": "api.persistedDashboardScope.DashboardForSession",
      "why": "Sharing a card never shares sessions. Resolve human and MCP operations against immutable session dashboard membership.",
      "check": "Scoped UI, service and MCP tests; checked manager launch/switch/relaunch tests.",
      "flows": [
        "caller-scope",
        "launch",
        "resume"
      ]
    },
    {
      "n": "21",
      "title": "Dashboard cascades are resumable",
      "ref": "api.Service.RetryDashboardDeletion",
      "why": "Save intent before teardown and checkpoint each effect. Preserve foreign sessions and global registries; do not finalize while cleanup remains.",
      "check": "Deletion failure, removed-row recovery, restart and foreign-impact regressions. Overlapping cascades, normalized legacy paths, and recovery after finalization preserve the checkpoint lifecycle.",
      "flows": [
        "delete-dashboard",
        "cascade-recovery",
        "trust-reclamation"
      ]
    },
    {
      "n": "22",
      "title": "Ignore obsolete asynchronous UI results",
      "ref": "ui.Coordinator.handleDataLoaded",
      "why": "Capture dashboard/generation before commands, plus the session epoch for refreshes and manager visit for MCP edits/deletes. Late work must not retarget another view or displace a newly launched/renamed selection.",
      "check": "Scoped command-race tests, cross-dashboard MCP tests, and full/session/fingerprint stale-refresh tests.",
      "flows": [
        "navigation",
        "tick",
        "attach",
        "launch",
        "mcp-stale"
      ]
    },
    {
      "n": "23",
      "title": "Escape never quits the dashboard list",
      "ref": "views.DashboardList.Update",
      "why": "Escape returns from a dashboard or cancels a dialog. Repeated Escape on the list stays there. Disable the list widget default quit bindings; q is the explicit quit key.",
      "check": "Dashboard-list keyboard regression at supported and small terminal sizes; real terminal check.",
      "flows": [
        "navigation"
      ]
    },
    {
      "n": "24",
      "title": "Retry deletion with its original key",
      "ref": "views.DashboardList.retryDeletion",
      "why": "Delete/Backspace starts deletion for an active dashboard and resumes its durable manifest after partial failure. The status screen uses the same retry keys.",
      "check": "Both key regressions, preparation failure and actual permission-failure/repaired-retry terminal check.",
      "flows": [
        "cascade-recovery",
        "list-errors"
      ]
    },
    {
      "n": "25",
      "title": "Save the notification with the report",
      "ref": "session.MessageStore.RecordReply",
      "why": "A qualifying report and its pending wake-up must share one atomic write. Once saved, the dispatcher owns retries and the worker can finish its turn without waiting for delivery. Progress creates no delivery obligation.",
      "check": "TestReportNotificationInitialStateIsDurableAndIdempotent and report persistence rollback tests.",
      "flows": [
        "reports",
        "report-progress",
        "notification-dispatch"
      ]
    },
    {
      "n": "26",
      "title": "Report authority permits one original destination",
      "ref": "session.Manager.ReserveReportNotification",
      "why": "A worker need not have Dashboard Control. Its retained report permits a notification only to the original sender session and activation; stopping the reporter does not revoke it, but history deletion and target replacement do.",
      "check": "Non-controller, reporter-stop, original-activation replacement, history-deletion and dashboard-deletion notification regressions.",
      "flows": [
        "notification-authority",
        "notification-dispatch"
      ]
    },
    {
      "n": "27",
      "title": "Only conclusive zero-byte evidence permits another attempt",
      "ref": "api.OperationRunner.reconcileNotification",
      "why": "Queue or temporary persistence failure retries the same pre-admission identity. After acceptance, reconcile the existing delivery; advance an attempt only when no bytes were written. Submitted or uncertain input is never replayed automatically.",
      "check": "Queue/journal recovery, reconciliation evidence, stable-attempt and concurrent-dispatch tests; restart tests.",
      "flows": [
        "notification-retry",
        "recovery",
        "notification-cancel"
      ]
    },
    {
      "n": "28",
      "title": "Notifications request no report back",
      "ref": "driver.formatPrompt",
      "why": "A wake-up carries original message/reply IDs and asks the orchestrator to retrieve retained text. Reusing task report-back instructions risks a reply loop; injecting report bodies violates one-line prompt constraints.",
      "check": "TestReportNotificationPromptDoesNotIncludeReportBody, real-MCP report wake-up and PTY-backed API tests.",
      "flows": [
        "notification-write",
        "report-inspection"
      ]
    },
    {
      "n": "29",
      "title": "MCP editing preserves hidden fields and repository policy",
      "ref": "views.MCPForm.handleSubmit",
      "why": "An edit overlays the loaded definition, so metadata absent from the form survives. Global deletion keeps built-in and saved-card reference guards; confirmation is tied to a stable ID.",
      "check": "Metadata/New-reset, protected/reference deletion, captured-ID, write-error/retry and tui-test configuration journeys.",
      "flows": [
        "mcp",
        "mcp-delete"
      ],
      "sources": {
        "refs": [
          "config.FileRepository.DeleteMCP",
          "views.MCPManager.Update"
        ],
        "files": [
          "internal/ui/mcp_manager_review_test.go",
          "tests/e2e/mcp_manager_test.go"
        ]
      }
    },
    {
      "n": "30",
      "title": "Reports belong to stable author sessions",
      "ref": "session.MessageStore.RecentAuthoredReports",
      "why": "Parent message sender and reply author differ. Filter author and dashboard across activations; never present received messages or wake-up records as authored reports.",
      "check": "Authored report projection, bounds/reload and dashboard scope tests.",
      "flows": [
        "preview"
      ]
    },
    {
      "n": "31",
      "title": "Report failure is not empty history",
      "ref": "ui.Coordinator.handleCenter",
      "why": "Report failure is not empty history. Preserve stale report content or labelled workspace fallback. A history-only read cannot clear workspace staleness; only successful workspace replacement or report takeover can.",
      "check": "Center failure-policy and workspace classification tests.",
      "flows": [
        "preview",
        "center-workspace",
        "center-recovery"
      ]
    },
    {
      "n": "32",
      "title": "Subscribe before reading; cancel obsolete center work",
      "ref": "api.Service.SubscribeSessionReports",
      "why": "Capture both signals before the initial read and rearm before forwarding. Retained content changes wake readers, while lifecycle events independently recheck scope. Failed reads and workspace inspection retain their recovery cadence.",
      "check": "First-read and rearm races, report eviction and failed persistence, scope loss without a report change, and fake-clock recovery tests.",
      "flows": [
        "preview",
        "center-recovery"
      ]
    },
    {
      "n": "33",
      "title": "Content cache outlives navigation operations",
      "ref": "ui.Coordinator.suspendCenter",
      "why": "Stopping reads/subscriptions on navigation must not erase usable same-session reports or workspace facts. Cache detached data keyed by dashboard and stable session, clear on scope loss/other selection, and let confirmed empty reads replace history.",
      "check": "Navigation report/workspace fallback, confirmed-empty clearing and selection/scope regressions.",
      "flows": [
        "preview",
        "center-recovery"
      ]
    },
    {
      "n": "34",
      "title": "Temporary trust follows the recorded driver set",
      "ref": "session.Manager.markWorkspaceTrust",
      "why": "Persist driver intent before a write. Known no-write errors clear only fresh intent. An empty set skips settings, and missing metadata on an older session uses the legacy sweep. Keep the empty checkpoint while deletion can replay.",
      "check": "Driver, rollback, scoped cleanup, and overlapping cascade fixtures.",
      "flows": [
        "trust",
        "trust-rollback",
        "trust-reclamation"
      ]
    },
    {
      "n": "35",
      "title": "Claim recurring deadlines before dispatch",
      "ref": "session.MessageStore.ClaimRecurringSchedule",
      "why": "Advance the session’s next deadline durably before queueing its occurrence. Startup skips elapsed ticks, and interrupted or uncertain PTY writes are left consumed.",
      "check": "Exercise an overdue definition, a failed claim and delivery to a relaunched process.",
      "flows": [
        "message-recurring",
        "message-delivery",
        "message-cleanup"
      ]
    }
  ],
  "tasks": [
    {
      "q": "Add a new agent CLI",
      "a": "Embed GenericCLIDriver and override native behavior where the CLI differs. A trust-writing driver supplies a stable identifier and a cleanup handler in the driver package. Each activation gets a fresh driver instance. AGY provides workspace trust, native resume, and reasoning effort.",
      "refs": [
        "driver.AgentDriver",
        "driver.GenericCLIDriver",
        "driver.NewBuiltinRegistry",
        "driver.AntigravityCLIDriver",
        "driver.AntigravityCLIDriver.WorkspaceTrustID",
        "driver.RemoveWorkspaceTrust"
      ],
      "flow": "trust"
    },
    {
      "q": "Change what gets written into a session's workspace",
      "a": "Driver synchronization owns instructions, skills, personas and workspace MCP config; registration guidance is deployed through the puppet skill. No legacy registration-text rewriting remains. The manager owns main/sub-workspace preparation.",
      "refs": [
        "driver.syncInstructionFile",
        "driver.GenericCLIDriver.SetSkills",
        "session.Manager.prepareSubWorkspaces"
      ],
      "flow": "skills"
    },
    {
      "q": "Change session lifecycle or status detection",
      "a": "Start in Manager and lifecycle/watch/output helpers. Activation now includes sub workspace preparation before driver synchronization. Preserve reservations, generation checks and cleanup of failed new temporary roots.",
      "refs": [
        "session.Manager",
        "session.Manager.watch",
        "driver.IsPromptLike"
      ],
      "flow": "watch"
    },
    {
      "q": "Change attach / detach / keys during attach",
      "a": "Start in internal/ui/terminal/attach.go for human terminal input and display. The coordinator hands it an owned attachment through the attachment capability.",
      "refs": [
        "terminal.Command",
        "ui.scopedAttachCommand",
        "api.Service.AttachInDashboard"
      ],
      "flow": "attach"
    },
    {
      "q": "Add a field to ID cards",
      "a": "Add the storage field, then explicitly choose whether it belongs in editable contracts/drafts. Application saves preserve unedited fields and validate full-record revisions; never round-trip full storage records through the UI.",
      "refs": [
        "config.IDCard",
        "views.CardEditor.Draft"
      ]
    },
    {
      "q": "Add a config registry or source type",
      "a": "repository.go interfaces and filename, a new config/*.go, Update*Sources, and Fingerprint's file list.",
      "refs": [
        "config.Repository",
        "config.registryFiles"
      ]
    },
    {
      "q": "Add a screen",
      "a": "A new type in ui/views; register it in initViews, add a ViewType, wire its callbacks in callbacks.go.",
      "refs": [
        "ui.Coordinator.initViews",
        "ui.ViewType"
      ],
      "flow": "editcard"
    },
    {
      "q": "Add a message",
      "a": "Declare it in messages.go and route it through the coordinator. Partial data gets its own type; async view results carry dashboard ID and generation. Separate dashboard rename completion from launch naming because their success actions differ.",
      "refs": [
        "ui.Coordinator.handleSpecialMessages",
        "ui.Coordinator.handleSessionMessages",
        "messages.ScopedActionFinishedMsg",
        "messages.DashboardSessionRenamedMsg"
      ]
    },
    {
      "q": "Change how cards look",
      "a": "Keep the delegate height aligned with the rendered card so page counts follow the available rows. The label renderer uses the left column’s width and the rows below the card metadata. The dashboard passes artwork bounds and the card background to the PNG half-block renderer.",
      "refs": [
        "components.RenderCardItem",
        "components.NewCardList",
        "components.CardList.Pages",
        "components.RenderRasterOn",
        "components.cardGeometry",
        "components.renderPillRows"
      ]
    },
    {
      "q": "Add or change a puppet",
      "a": "Configure a Puppet Source directory in Settings with .puppet or .png files, then select the artwork in the card editor. Text files support sixteen display columns by eight rows. Expanded views show PNGs at up to 16×16 pixels using two pixels per terminal row.",
      "refs": [
        "config.FileRepository.SyncPuppetsFromSources",
        "artwork.Decode",
        "views.PuppetSelectorModal.Selected"
      ]
    },
    {
      "q": "Change dashboard layout or keys",
      "a": "Dashboard panes use dashboard.go; the entry list, forms and deletion/status controls use dashboard_list.go. Keep the legend visible and Escape safe on return. Session rename reuses Modal and textinput; keep e=Rename visible in scoped 80-column help and bound errors inside the dialog. Keep the duplicate shortcut and its footer hint gated by the same selected card. Keep the card pane title and search rows stable when its page count changes. Delivery feedback expires after six seconds or when leaving the dashboard. Restore its row on dismissal.",
      "refs": [
        "views.Dashboard.handleKey",
        "views.Dashboard.footerText",
        "views.DashboardList.Update",
        "views.DashboardList.renderPage",
        "views.dashboardModalInputWidth",
        "views.Dashboard.updateRename",
        "views.Dashboard.duplicableCard",
        "views.Dashboard.renderCardsPane",
        "ui.Coordinator.resizeMessageDashboard"
      ],
      "sources": {
        "files": [
          "internal/ui/views/dashboard_layout_test.go",
          "internal/ui/views/dashboard_test.go"
        ]
      }
    },
    {
      "q": "Put user text into a fixed-width slot",
      "a": "DisplayText first, then TruncateHead (keep the start) or TruncateTail (keep the end: paths, text being typed).",
      "refs": [
        "components.DisplayText",
        "components.TruncateHead",
        "components.TruncateTail"
      ]
    },
    {
      "q": "Change the minimum terminal size",
      "a": "views/constants.go and ui/size_guard.go.",
      "refs": [
        "ui.Coordinator.tooSmall"
      ],
      "flow": "resize"
    },
    {
      "q": "Change refresh behaviour",
      "a": "refresh.go for the commands, handlers.go for applying results, and config.Fingerprint. Capture session epochs with snapshots and reject old epochs before data or fingerprints are applied. Settings reads source and MCP rows after an accepted config change and checks its own visit and request.",
      "refs": [
        "ui.refresher",
        "config.FileRepository.Fingerprint",
        "ui.Coordinator.loadSettingsInventory"
      ],
      "flow": "tick"
    },
    {
      "q": "Add a session operation for TUI and MCP",
      "a": "Put shared rules in api.Service and the session manager. Add an MCP adapter and a TUI command adapter; reuse permission, operation journaling and partial-success semantics.",
      "refs": [
        "api.Service",
        "api.OperationRunner",
        "mcp.addLifecycleTools",
        "ui.sessionActions"
      ],
      "flow": "control"
    },
    {
      "q": "Change center updates or fallback behavior",
      "a": "Start with the consumer-owned center port, application report/workspace operations and coordinator state machine. Preserve subscribe-before-read, same-session stale content, workspace cancellation and 30-second recovery. Report content changes and lifecycle scope checks use separate signals.",
      "refs": [
        "ui.centerPort",
        "api.Service.SubscribeSessionReports",
        "ui.Coordinator.handleCenter"
      ],
      "flow": "preview"
    },
    {
      "q": "Change how IDE or terminal windows open",
      "a": "Capture settings and scope, check session membership, then launch the configured command in the saved WorkingDir. Completion stays tied to its originating view.",
      "refs": [
        "ui.sessionActions.launchWorkspace",
        "session.LaunchWorkspaceCommand"
      ],
      "flow": "terminal",
      "sources": {
        "files": [
          "internal/ui/terminal_launch_test.go",
          "internal/session/ide_launcher_test.go"
        ]
      }
    },
    {
      "q": "Change sub workspace copying or collision handling",
      "a": "Read sub_workspaces.go: the orchestrator holds one mutex while helpers resolve sources, load ownership metadata, decide reuse, stage/publish and persist. Rollback only the current transaction’s paths. Initial launch captures selected descriptors under the same gate.",
      "refs": [
        "session.Manager.prepareSubWorkspaces",
        "session.shouldCopySubWorkspace",
        "session.subWorkspaceTransaction.rollback",
        "session.Manager.prepareSubWorkspacesSnapshot"
      ],
      "flow": "workspace"
    },
    {
      "q": "Change workspace picking or the selected Skills view",
      "a": "The editor owns unsaved selections; Ctrl+X clears sub workspace IDs only on the focused form field. WorkspacePickerModal owns provisional checks and stable ID order; opening it reseeds all checks, including an empty selection. CapabilityList filters its full collection. Test search, refresh, cancel, clearing, modal scope and cursor behavior.",
      "refs": [
        "views.WorkspacePickerModal",
        "views.CardEditor.handleKey",
        "components.CapabilityList"
      ],
      "flow": "sub-picker",
      "sources": {
        "refs": [
          "views.CardEditor.renderSubWorkspacesLine",
          "views.WorkspacePickerModal.SetSelectedIDs"
        ],
        "files": [
          "internal/ui/views/card_editor_test.go",
          "internal/ui/views/card_editor_layout_test.go"
        ]
      }
    },
    {
      "q": "Change the embedded skill or startup installation",
      "a": "Edit the canonical kankuro_skills/mcp-cli/SKILL.md asset. Root main.go embeds and injects it; config owns metadata/content lookup. Root tests exercise deployment, and go install . installs the root command.",
      "refs": [
        "root.main",
        "config.SetBuiltinMCPCLISkillContent",
        "config.GetBuiltinSkillContent"
      ],
      "flow": "skills"
    },
    {
      "q": "Change session names or activation snapshots",
      "a": "For existing-session e rename, start at Dashboard.handleEdit/updateRename, the captured coordinator callback and its dedicated completion message. Reuse RenameDashboardSession and SetNameDetailedChecked; refresh on either result and preserve process identity. Launch naming keeps its separate attach flow. For operation snapshots, keep inspectionFromSnapshot as the single conversion. Launch naming retains focus by ID and confirmed name; inline rename invalidates older session refreshes.",
      "refs": [
        "views.Dashboard.handleEdit",
        "views.Dashboard.updateRename",
        "ui.Coordinator.renameDashboardSession",
        "messages.DashboardSessionRenamedMsg",
        "api.Service.RenameDashboardSession",
        "session.Manager.SetNameDetailedChecked",
        "api.inspectionFromSnapshot"
      ],
      "flow": "rename-save"
    },
    {
      "q": "Change native conversation registration or resume",
      "a": "Registration identity is derived from an activation credential; native bindings remain session/card-local. Driver SetSession methods build native arguments; the conversation picker handles explicit new/resume choices.",
      "refs": [
        "session.Manager.RegisterConversation",
        "session.validateConversationChoice",
        "views.ConversationChoiceView",
        "driver.ClaudeCodeDriver.SetSession",
        "driver.AntigravityCLIDriver.SetSession"
      ],
      "flow": "resume"
    },
    {
      "q": "Change prompt delivery or explicit report kinds",
      "a": "Use preparedDelivery for shared publication, cancellation and submission. PromptEnvelope and formatPrompt distinguish dashboard text, MCP tasks and wake-ups. Preserve driver input serialization, correlated report rules and Codex/Claude Enter timing.",
      "refs": [
        "api.preparedDelivery",
        "driver.PromptEnvelope",
        "driver.formatPrompt",
        "session.MessageStore.RecordReply",
        "session.Manager.SubmitMessage"
      ],
      "flow": "message-delivery"
    },
    {
      "q": "Change startup delay or workspace trust",
      "a": "Prepare trust before spawn. Temporary sessions track the drivers that may have written a grant. Deletion uses one driver entry point and preserves exact cleanup evidence across retries. The startup timer separately gates MCP delivery.",
      "refs": [
        "session.Manager.startStartupLocked",
        "session.Manager.deliveryAvailableLocked",
        "driver.updateTrust",
        "session.Manager.RemoveDetailed",
        "session.Manager.markWorkspaceTrust",
        "driver.RemoveWorkspaceTrust",
        "session.Manager.ReclaimCompletedWorkspaceTrust"
      ],
      "flow": "trust"
    },
    {
      "q": "Change retry, cancellation or restart behavior",
      "a": "Use the bounded OperationRunner and its explicit task authorities. Notification scheduling retries admission without involving the worker; accepted attempts are reconciled from byte evidence. Preserve no-replay recovery and dispatcher-before-queue shutdown.",
      "refs": [
        "api.OperationRunner",
        "api.OperationRunner.dispatchNotifications",
        "api.OperationRunner.reconcileNotification",
        "session.MessageStore.Recover"
      ],
      "flow": "notification-retry"
    },
    {
      "q": "Change dashboard ownership or shared-card availability",
      "a": "Start in the shared service membership inventory and persisted caller policy. Preserve immutable session membership, card creation ownership and common UI/MCP access.",
      "refs": [
        "api.membershipInventory",
        "api.persistedDashboardScope",
        "config.Dashboard",
        "config.IDCard"
      ],
      "flow": "caller-scope"
    },
    {
      "q": "Change card or dashboard deletion recovery",
      "a": "Keep consent, admission closure, exact cleanup paths, and per-effect checkpoints together. Preserve temporary trust evidence until no durable deletion can replay it. Delete or Backspace resumes an incomplete cascade.",
      "refs": [
        "api.Service.ConfirmCardDeletion",
        "api.Service.runDashboardDeletion",
        "views.DashboardList.retryDeletion",
        "session.Manager.RemoveResidual",
        "session.Manager.RetireCompletedWorkspaceTrust"
      ],
      "flow": "cascade-recovery"
    },
    {
      "q": "Change configuration startup",
      "a": "Use configstartup for the root lock, fresh initialization and strict current-record validation. Runtime does not convert old formats.",
      "refs": [
        "configstartup.AcquireLock",
        "configstartup.PrepareStartup",
        "configstartup.ValidateLayout"
      ],
      "flow": "startup"
    },
    {
      "q": "Change when a report wakes its orchestrator",
      "a": "RecordReply atomically selects pending or not_required. The original message fixes the destination; the dispatcher owns subsequent work. Update the MCP descriptions and deployed puppet instructions with any kind or protocol change.",
      "refs": [
        "session.MessageStore.RecordReply",
        "session.ReplyNotification",
        "mcp.addMessagingTools"
      ],
      "flow": "reports"
    },
    {
      "q": "Change report-notification retry timing or fairness",
      "a": "Keep one owned dispatcher and the existing operation queue. dueNotifications preserves per-recipient report order while allowing other recipients to proceed. nextNotificationDelay caps backoff at 30 seconds; accepted evidence is reconciled separately.",
      "refs": [
        "api.OperationRunner.dispatchNotifications",
        "api.dueNotifications",
        "api.nextNotificationDelay",
        "api.OperationRunner.reconcileNotification"
      ],
      "flow": "notification-retry"
    },
    {
      "q": "Change notification authorization or lifecycle handling",
      "a": "Retain the report-derived destination and exact original activation. Do not borrow controller credentials or add a general worker send permission. Recheck history, dashboard and target at reservation and the driver write boundary.",
      "refs": [
        "api.notificationAuthority",
        "session.Manager.ReserveReportNotification",
        "session.Manager.reportAdmissionValidLocked",
        "driver.PromptEnvelope"
      ],
      "flow": "notification-authority"
    },
    {
      "q": "Change MCP registry management",
      "a": "MCPManager owns list/modal state; MCPForm owns edited fields. Coordinator commands capture request scope and target IDs, then call the repository. Preserve built-in and saved-card reference guards, metadata overlays and stale-visit rejection. Preserve the MCP Manager entry point and the separate MCP form visit when adding navigation.",
      "refs": [
        "views.MCPManager",
        "views.MCPForm",
        "ui.Coordinator.mcpCallbacks",
        "config.FileRepository.DeleteMCP",
        "views.MCPForm.SetBackScope"
      ],
      "flow": "mcp-open"
    },
    {
      "q": "Change launch selection or stale-refresh protection",
      "a": "The coordinator advances session epochs on launch and rename. Dashboard focus waits for the exact ID/name, clears only a hiding session search, and is consumed once. SessionList preserves selected ID across reordering.",
      "refs": [
        "ui.Coordinator.hasStaleSessionSnapshot",
        "views.Dashboard.FocusSession",
        "views.Dashboard.FocusSessionAfterRename",
        "components.SessionList.refreshItems"
      ],
      "flow": "launch"
    },
    {
      "q": "Change workspace inspection limits or classification",
      "a": "Read the saved workspace through the API. Git inspection assembles a private data directory, adds the referenced split index, and falls back visibly on Git errors or unsupported configurations.",
      "refs": [
        "api.Service.ReadSessionWorkspace",
        "api.inspectWorkspace",
        "api.listWorkspace",
        "api.inspectGitWorkspace",
        "api.linkSharedGitIndex"
      ],
      "flow": "center-workspace"
    },
    {
      "q": "Change workspace discovery or initial launch choices",
      "a": "For MCP start with ListWorkspaces and CreateSessionWithOptions. For the dashboard start with ReadLaunchPreparation and the shared workspace fields. Apply IDs only at new session launch and keep relaunch tied to stored workspace paths.",
      "refs": [
        "api.Service.ListWorkspaces",
        "api.Service.CreateSessionWithOptions",
        "api.Service.ReadLaunchPreparation",
        "views.workspaceFields"
      ],
      "flow": "mcp-workspace-discovery"
    },
    {
      "q": "Change how duplicate skills are labelled",
      "a": "The card editor builds source labels from the full option inventory. Keep original names available for automatic mcp-cli selection and original IDs for persistence. Test the 80-column layout and that fitted labels stay stable through search and selection filters.",
      "refs": [
        "views.CardEditor.SetChoices",
        "views.skillItems",
        "components.CapabilityList.resolveRenderedLabels"
      ],
      "flow": "duplicate-skill-labels",
      "sources": {
        "files": [
          "tests/e2e/duplicate_skills_test.go"
        ]
      }
    },
    {
      "q": "Duplicate an agent card",
      "a": "Select an available card and press d. Review the prefilled form, then press Enter to create a separate card or Escape to cancel. Ctrl+R reloads the source values.",
      "refs": [
        "views.Dashboard.handleDuplicateCard",
        "api.Service.NewCardEditorFromCard",
        "ui.Coordinator.cardEditorCallbacks"
      ],
      "flow": "duplicate-card"
    },
    {
      "q": "Inspect or manage configured sources in Settings",
      "a": "Open Settings with c. Press e or Enter to access the existing Puppet, Workspace, Skill, Persona and MCP managers. Escape returns to the edit draft with the management row still focused.",
      "refs": [
        "views.SettingsView.renderDisplay",
        "views.SettingsView.renderEdit",
        "ui.Coordinator.loadSettingsInventory"
      ],
      "flow": "settings-managers"
    },
    {
      "q": "Schedule a prompt for an agent session",
      "a": "Open the composer with m on a running or waiting session. Choose Now, In, Every or At. Follow timed admission to the shared operation queue. Use M to open the MCP server list.",
      "refs": [
        "views.MessageComposer.Update",
        "api.MessageScheduler.Schedule",
        "api.MessageScheduler.dispatch",
        "session.MessageStore.WaitTurn"
      ],
      "flow": "message-compose"
    }
  ],
  "storage": {
    "root": "~/.config/kankuro/",
    "tree": [
      [
        "layout-version",
        "completed current-format marker"
      ],
      [
        ".dashboard-layout.lock",
        "exclusive configuration-root writer lock"
      ],
      [
        "dashboards.yaml",
        "dashboard identity, description and state"
      ],
      [
        "card_tombstones.yaml",
        "deleted-card identities and pending cleanup"
      ],
      [
        "dashboard_tombstones.yaml",
        "deleted dashboard identities"
      ],
      [
        "dashboard_deletions/<id>.json",
        "resumable cascade manifest"
      ],
      [
        "id_cards.yaml",
        ""
      ],
      [
        "skills.yaml",
        "registry"
      ],
      [
        "skills_sources.yaml",
        "dirs it is scanned from"
      ],
      [
        "personas.yaml",
        ""
      ],
      [
        "persona_sources.yaml",
        ""
      ],
      [
        "puppets.yaml",
        ""
      ],
      [
        "puppet_sources.yaml",
        ""
      ],
      [
        "workspaces.yaml",
        ""
      ],
      [
        "workspace_sources.yaml",
        ""
      ],
      [
        "mcps.yaml",
        "entered by hand"
      ],
      [
        "app_settings.yaml",
        "Independent IDE/terminal commands and editor sections"
      ],
      [
        "sessions/<id>.json",
        "one record per session"
      ],
      [
        "workspace-trust/<id>.json",
        "exact temporary working directory, tracked driver identifiers, and cleanup completion"
      ],
      [
        "tmp/<id>/",
        "temp workspace copies"
      ],
      [
        "operations/<caller>-<request>.json",
        "durable lifecycle operations and prompt delivery"
      ],
      [
        "messaging/history.json",
        "messages, reports, notification attempts and recurring schedules"
      ],
      [
        "<WorkingDir>/.kankuro/mcp-servers.json",
        "selected MCP servers and current activation credential"
      ]
    ],
    "facts": [
      "Override the root with KANKURO_CONFIG_DIR or --config-dir; temp copies with KANKURO_TMP_DIR.",
      "All YAML and session JSON go through fsutil.WriteFileAtomic, under the repository or manager mutex.",
      "Loading a session always marks it terminated.",
      "While Bubble Tea owns the terminal, app/session code must not print to stdout/stderr. Main may report flags, startup errors and shutdown after terminal release; --debug logging goes to the user cache.",
      "When running the app by hand, point KANKURO_CONFIG_DIR and KANKURO_TMP_DIR at a throwaway directory. Reading the real config is fine; writing to it is not.",
      "Sub workspace copies live at <session working directory>/tmp/<registered source basename>, separate from the configuration directory’s tmp/<session-id>/ main-workspace copies.",
      "Ownership is recorded at <session working directory>/.kankuro/sub-workspaces.json. Matching managed copies retain edits on relaunch/switch/restart; deselection retains folders and metadata.",
      "o and t work only with Sessions focused and a selected session. Both use session.WorkingDir, including temporary copies; live and terminated sessions qualify.",
      "TerminalCommand (terminal_command) defaults empty: users choose an emulator command that opens a separate window. Both commands substitute $PATH; quote \"$PATH\" for spaces. Commands execute directly with the workspace as Dir and no implicit shell expansion.",
      "External application completion means process startup, not eventual exit. No command is inferred; launch failures use the normal error banner without navigation.",
      "Codex uses ~/.codex/config.toml, Claude uses ~/.claude.json, and AGY uses trustedWorkspaces in ~/.gemini/antigravity-cli/settings.json. Temporary-session deletion removes exact recorded grants. A missing legacy record tries every trust-writing driver.",
      "An empty workspace trust record skips CLI settings. Completed records survive while card or dashboard deletion can replay them. Startup reclaims eligible records after restoring sessions.",
      "Temporary workspaces isolate MCP configs. Sessions sharing an original workspace intentionally accept last-writer server/credential identity. Older cleanup removes only its matching credential.",
      "Message history is bounded by 64 MiB or 10,000 whole messages per dashboard. Reports are capped at 16 KiB and 128/message; reply pages cap at 100 reports/256 KiB, with at most ten-second waits. Compact send receipts outlive content eviction.",
      "Startup phase is runtime-only. Sessions restore terminated; bindings and reports persist; unfinished operation effects are interrupted and message submissions become uncertain.",
      "Cards and sessions require schema 2 and explicit dashboard membership. Global capability/workspace registries remain shared.",
      "Use separate dedicated config and temporary-workspace directories. An empty config root initializes directly; unrelated artifacts in an uninitialized directory cause startup rejection.",
      "Configuration locking serializes writers for one config root; applications using different roots can still target a shared workspace.",
      "Confirmed shared-card deletion removes availability globally but preserves foreign sessions, workspace paths and saved bindings.",
      "Dashboard deletion removes owned sessions and owned cards after foreign-impact consent; each incomplete effect remains retryable after restart.",
      "Notification metadata lives with its reply, and child messages retain the correlation and byte evidence. Statuses are pending, accepted, submitted, uncertain, unavailable and not_required.",
      "Older reports without notification metadata remain readable and do not generate retrospective wake-ups. New/resumed activations never inherit the original activation’s notifications.",
      "Delayed and clock-time dashboard prompts live in memory. Recurring definitions survive restart and skip missed occurrences at the original cadence."
    ]
  },
  "gates": [
    "go build ./...",
    "go vet ./...",
    "go test ./...",
    "go test -race ./...",
    "golangci-lint run          # must exit 0",
    "",
    "# run the app isolated from your real config",
    "KANKURO_TMP_DIR=/tmp/kankuro-test/tmp \\",
    "KANKURO_CONFIG_DIR=/tmp/kankuro-test/config \\",
    "  go run . --debug",
    "",
    "# local installation from the root",
    "go install .",
    "# public installation after publishing the root-command change",
    "go install github.com/BlackGiack/kankuro@latest"
  ],
  "testfacts": [
    "Test the coordinator by driving it: NewCoordinator, Update(msg), then inspect View(), CurrentView(), Views(). Go through Update, not a callback, or you skip the write-back where rule 2 breaks.",
    "Make sure each new test can fail: remove the fix, watch it fail, put it back.",
    "Session-launching tests use newTestManager; testenv.Run fails the package if anything is left in its private temp/home root (about 3 s per package).",
    "Shape tests check that a render fits its box; position tests check that elements stay put as the content changes.",
    "Built-in content tests inject explicit fixtures and restore the previous value with t.Cleanup; do not run content-replacing tests in parallel. The root integration test deploys the real embedded bytes through config and the generic driver.",
    "Terminal launch integration records a helper process’s real working directory and arguments. Substituting OriginalDir for WorkingDir must make TestTerminalLaunchThroughDashboard fail; shared-launcher tests cover repeated quoted placeholders and commands without one.",
    "Terminal action routing covers running, waiting and terminated selections, search, empty selections and nil callbacks. Settings tests cover independent buffers, save/cancel, display sanitization and bounded layout; the coordinator race harness includes terminal launch.",
    "Trust and lifecycle tests isolate HOME; do not run native agent experiments against live factory workspaces. Claude runtime validation is taking place in the user’s separate environment.",
    "Claude now shares Codex’s 500 ms text/Enter separation. The registry-dispatched cancellation regression covers both overrides. The user reports this workaround succeeded on their Claude environment; no local real-Claude run is claimed for this refresh.",
    "Keyboard regression coverage checks Delete/Backspace retries and repeated Escape after navigating back. Actual terminal permission failure/recovery was verified.",
    "Messaging regression tests use isolated generic CLI/PTY fixtures and the real MCP service. Report-kind persistence tests cover all four kinds; integration tests observe the original controller prompt without granting workers Dashboard Control.",
    "The shared-delivery suite exercises queue rejection, journal rollback, cancellation and stable replay through ordinary sends and notification entry points. Notification reconciliation must never turn uncertain bytes into an automatic retry.",
    "Project-owned terminal tests use the tui-test Go binding behind //go:build e2e. Run explicitly for Appedia/Appediff; normal tests and evidence collection create no screenshots.",
    "The corrected OpenCode fixture verifies supported credential export/import, isolates service configuration and selects openrouter/openrouter/free. Its actual result is failed at register. The older Big Pickle quota screen came from an incomplete fixture and does not describe the configured user environment.",
    "Session rename is covered with ordinary Go tests: cancellation/scope changes discard drafts without saving; the coordinator path refreshes without attachment or process replacement and restores the saved name through a fresh manager. Native-agent E2E is not required for these assertions.",
    "Current ordinary-suite statement coverage is collected with atomic instrumentation and matching source/run provenance; it does not execute E2E-tagged tests. The 2026-11-09 profile is archived with its original metadata and is not a paired baseline for a coverage delta.",
    "Model-driven E2E runs require a provider/model choice and total token budget covering retries, per tests/e2e/AGENTS.md. Ordinary tests and model-free screenshot preflight need no model call.",
    "Current MCP and startup-only launch-focus E2E journeys pass with the upgraded UI dependencies. They capture actual terminal checkpoints, without model tasks or pixel-baseline comparisons.",
    "Step 6 center source assertions are linked with exact source hashes and explicit limits. This Appedia refresh does not rerun application tests or claim feature approval; changed historical assessments remain unassessed.",
    "The Settings terminal journey captures read-only Settings at 120×40 and 80×24 and Edit Settings at 80×24. Coordinator and view tests check all five destinations, stale command rejection and external changes."
  ],
  "glossary": [
    [
      "Coordinator goroutine",
      "The goroutine Bubble Tea runs Update and View on. Coordinator state may only be touched there."
    ],
    [
      "Command (tea.Cmd)",
      "A function Bubble Tea runs on its own goroutine; its return value comes back as a message."
    ],
    [
      "generation",
      "Per-session counter bumped on every activation, so goroutines of an old run stop touching the session."
    ],
    [
      "activating",
      "Reservation set by Relaunch and SwitchAgent between the guard and activation."
    ],
    [
      "Fingerprint",
      "mtime + size of each registry file; the tick re-reads config only when one changed."
    ],
    [
      "Seeded refresh",
      "A full refresh that also stores the new fingerprint baseline."
    ],
    [
      "waiting",
      "Status for an agent whose last output looks like a prompt (driver.IsPromptLike)."
    ],
    [
      "ModalState",
      "Embeddable open / confirmed / cancelled bookkeeping shared by every modal."
    ],
    [
      "CoordinatorRows",
      "Four rows reserved for content views; the dashboard compensates to fill the terminal, while the dashboard list receives full terminal height."
    ],
    [
      "Driver files",
      "What a driver writes into a workspace: AGENTS.md or CLAUDE.md, skills, personas, .kankuro/mcp-servers.json."
    ],
    [
      "mcp-cli",
      "Built-in skill explaining access to the selected workspace MCP configuration; kankuro-puppet separately explains native registration and explicit reports."
    ],
    [
      "Shape test / position test",
      "Shape: the render fits its box. Position: elements stay put as content changes."
    ],
    [
      "Sub workspace",
      "An optional workspace registry entry copied under the active session workspace’s tmp directory."
    ],
    [
      "Sub workspace manifest",
      "Versioned workspace-local metadata mapping destination names to workspace IDs and canonical source paths."
    ],
    [
      "Copy transaction",
      "Bookkeeping for staging and newly published directories; rollback removes only those paths."
    ],
    [
      "Content injection",
      "Root main supplies embedded MCP-CLI bytes to config before drivers can deploy the skill."
    ],
    [
      "Workspace command",
      "IDECommand or TerminalCommand executed directly in the session’s WorkingDir, with $PATH substituted before quote-aware parsing."
    ],
    [
      "Activation",
      "One live process generation in a Kankuro session, with runtime identity, credential, deployed permission and startup timer."
    ],
    [
      "Conversation binding",
      "Native CLI conversation ID, name and driver saved per card within one Kankuro session."
    ],
    [
      "Dashboard Control",
      "Opt-in deployed permission for an activation to discover and control other sessions."
    ],
    [
      "Message delivery availability",
      "Kankuro can admit a prompt for this activation; this does not prove CLI readiness or task completion."
    ],
    [
      "Progress reply",
      "Explicit correlated information about ongoing work; it has no completion or transition effect."
    ],
    [
      "Operation journal",
      "Durable request identity, arguments fingerprint and observed outcome for retry/recovery."
    ],
    [
      "Dashboard membership",
      "Immutable session creation dashboard; the basis of both human checks and authenticated caller scope."
    ],
    [
      "Shared card",
      "A card usable across dashboards whose creation owner alone can edit or delete it."
    ],
    [
      "View generation",
      "Counter captured with dashboard identity to reject late asynchronous UI results."
    ],
    [
      "Tombstone",
      "Retained deleted identity and recovery state, without executable settings."
    ],
    [
      "Config startup",
      "Root locking, direct fresh initialization and current-format validation before the app serves UI or MCP."
    ],
    [
      "Report notification",
      "A durable, correlated wake-up to the task sender’s exact activation; it requests no report back."
    ],
    [
      "Delivery attempt",
      "One stable notification request/message identity; only conclusive zero-byte evidence allows advancement."
    ]
  ],
  "tests": {
    "scope": "Current Linux Go statement coverage includes PNG puppet support. The PNG captures come from a model-free terminal journey on this source snapshot. Earlier captures and model runs retain their recorded source provenance.",
    "features": [
      {
        "id": "workspace-feature-dashboard",
        "title": "Dashboard workspace selection",
        "area": "TUI",
        "summary": "Review the two workspace rows, picker and initial launch confirmation.",
        "scenarios": [
          {
            "id": "confirm",
            "title": "Confirm the displayed launch",
            "dimension": "behavior",
            "summary": "Confirm the form and use its displayed IDs even after a card edit.",
            "status": "tested",
            "flows": [
              "launch-workspace-selection"
            ],
            "evidence": [
              "workspace-feature-display",
              "workspace-feature-launch-flow",
              "workspace-feature-warning"
            ],
            "limit": "The real local process uses a generic driver."
          },
          {
            "id": "edit",
            "title": "Navigate and edit selections",
            "dimension": "interaction",
            "summary": "Change roles, clear sub-workspaces and confirm from the form.",
            "status": "tested",
            "flows": [
              "sub-picker"
            ],
            "evidence": [
              "workspace-feature-draft",
              "workspace-feature-promote",
              "workspace-feature-editor-promote",
              "workspace-feature-picker-search"
            ],
            "limit": "The tests exercise models and callbacks."
          },
          {
            "id": "escape",
            "title": "Cancel, quit or visit sources",
            "dimension": "interaction",
            "summary": "Cancel before submission and ignore scoped navigation that arrives late.",
            "status": "tested",
            "flows": [
              "launch-workspace-navigation"
            ],
            "evidence": [
              "workspace-feature-cancel",
              "workspace-feature-sources",
              "workspace-feature-sources-submit",
              "workspace-feature-quit",
              "workspace-feature-picker-quit"
            ],
            "limit": "The assertions drive coordinator and view messages."
          },
          {
            "id": "refresh",
            "title": "Recover from an option read failure",
            "dimension": "interaction",
            "summary": "Keep cached choices and show a scoped error.",
            "status": "tested",
            "flows": [
              "workspace-choices-refresh"
            ],
            "evidence": [
              "workspace-feature-cached"
            ],
            "limit": "The failed read is injected."
          },
          {
            "id": "minimum",
            "title": "Minimum terminal layout",
            "dimension": "layout",
            "summary": "The shared picker and launch draft are exercised at small sizes.",
            "status": "partial",
            "flows": [
              "sub-picker"
            ],
            "evidence": [
              "workspace-feature-draft",
              "workspace-feature-picker-size"
            ],
            "limit": "A native terminal capture of the entire workspace-selection interaction was not collected."
          }
        ]
      },
      {
        "id": "workspace-feature-workspace-discovery",
        "title": "Discover workspaces through MCP",
        "area": "MCP",
        "summary": "Resolve an authorized caller and return the global registry for initial launch selection.",
        "scenarios": [
          {
            "id": "global",
            "title": "List the same registry across dashboards",
            "dimension": "behavior",
            "summary": "Authorized callers see unreferenced entries while card and session reads remain scoped.",
            "status": "tested",
            "flows": [
              "mcp-workspace-discovery"
            ],
            "evidence": [
              "workspace-feature-workspace-scopes",
              "workspace-feature-transport"
            ],
            "limit": "The comparison uses two fixture dashboards and a local registry."
          },
          {
            "id": "authorization",
            "title": "Enforce deployed Dashboard Control",
            "dimension": "behavior",
            "summary": "Ordinary, revoked and invalid credentials cannot read the registry.",
            "status": "tested",
            "flows": [
              "mcp-workspace-discovery"
            ],
            "evidence": [
              "workspace-feature-workspace-service",
              "workspace-feature-transport"
            ],
            "limit": "Service probes count reads and the HTTP lifecycle test exercises the live caller without the grant."
          },
          {
            "id": "registry",
            "title": "Handle ordered, empty and failed reads",
            "dimension": "behavior",
            "summary": "Order by name and ID, project only the intended fields and distinguish empty results from read errors.",
            "status": "tested",
            "flows": [
              "mcp-workspace-discovery"
            ],
            "evidence": [
              "workspace-feature-workspace-service",
              "workspace-feature-workspace-registration",
              "workspace-feature-workspace-error"
            ],
            "limit": "The service probe injects read results and failures. The transport fixtures check the JSON empty array and error response."
          }
        ]
      },
      {
        "id": "workspace-feature-mcp-create",
        "title": "MCP create and replay",
        "area": "MCP",
        "summary": "Resolve the ordered workspace selection in an authorized create operation.",
        "scenarios": [
          {
            "id": "validate",
            "title": "Validate and replay a create request",
            "dimension": "behavior",
            "summary": "Reject invalid shapes and conflict on changed retry arguments.",
            "status": "tested",
            "flows": [
              "mcp-workspace-create"
            ],
            "evidence": [
              "workspace-feature-transport",
              "workspace-feature-retry",
              "workspace-feature-admission"
            ],
            "limit": "The live HTTP fixture exercises lifecycle and request validation with a local generic agent."
          },
          {
            "id": "multi",
            "title": "Create with multiple explicit IDs",
            "dimension": "behavior",
            "summary": "Discover unreferenced IDs through MCP, then launch with a different main workspace and two ordered sub-workspace copies.",
            "status": "tested",
            "flows": [
              "mcp-workspace-discovery",
              "mcp-workspace-create",
              "workspace"
            ],
            "evidence": [
              "workspace-feature-transport"
            ],
            "limit": "The real HTTP fixture uses a local test process and temporary files. It checks the copied source, default exclusion, exact replay and reordered-ID conflict."
          }
        ]
      },
      {
        "id": "workspace-feature-workspace-state",
        "title": "Workspace state across activations",
        "area": "Sessions",
        "summary": "Prepare selected copies and retain saved workspace identity for relaunch.",
        "scenarios": [
          {
            "id": "copies",
            "title": "Prepare copies and preserve shared ownership",
            "dimension": "behavior",
            "summary": "Record only the copies selected by this launch and keep shared manifest ownership.",
            "status": "tested",
            "flows": [
              "workspace"
            ],
            "evidence": [
              "workspace-feature-manifest",
              "workspace-feature-copy",
              "workspace-feature-cleanup"
            ],
            "limit": "Manager tests exercise filesystem behavior directly."
          },
          {
            "id": "restart",
            "title": "Relaunch in the saved directory",
            "dimension": "behavior",
            "summary": "Keep the overridden working path and deployed state across activation.",
            "status": "tested",
            "flows": [
              "resume"
            ],
            "evidence": [
              "workspace-feature-relaunch-override",
              "workspace-feature-relaunch-baseline",
              "workspace-feature-transport"
            ],
            "limit": "Evidence covers the saved overridden main directory and retained deployed copy behavior in separate tests."
          }
        ]
      },
      {
        "id": "boundary",
        "title": "Architecture enforcement",
        "area": "Roadmap verification",
        "summary": "Checks package direction and reviewed exception sets.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Architecture enforcement",
            "dimension": "behavior",
            "summary": "Checks package direction and reviewed exception sets.",
            "status": "tested",
            "flows": [
              "startup"
            ],
            "evidence": [
              "boundary"
            ],
            "limit": "The checker is static. Runtime behavior has separate evidence."
          }
        ]
      },
      {
        "id": "card-save",
        "title": "Preserve hidden card fields",
        "area": "Roadmap verification",
        "summary": "Checks retained fields and rejection of a stale revision.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Preserve hidden card fields",
            "dimension": "behavior",
            "summary": "Checks retained fields and rejection of a stale revision.",
            "status": "tested",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "card-save"
            ],
            "limit": "API and repository seam."
          }
        ]
      },
      {
        "id": "card-race",
        "title": "Concurrent card saves",
        "area": "Roadmap verification",
        "summary": "Only one of two saves with the same revision succeeds.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Concurrent card saves",
            "dimension": "behavior",
            "summary": "Only one of two saves with the same revision succeeds.",
            "status": "tested",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "card-race"
            ],
            "limit": "Concurrent service updates in a controlled fixture."
          }
        ]
      },
      {
        "id": "source-edit",
        "title": "Reject a reordered source",
        "area": "Roadmap verification",
        "summary": "Rejects stale row identity after reorder and addresses duplicate rows.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Reject a reordered source",
            "dimension": "behavior",
            "summary": "Rejects stale row identity after reorder and addresses duplicate rows.",
            "status": "tested",
            "flows": [
              "source"
            ],
            "evidence": [
              "source-edit"
            ],
            "limit": "Backend source mutation path."
          }
        ]
      },
      {
        "id": "conversation",
        "title": "Revalidate scope and conversation",
        "area": "Roadmap verification",
        "summary": "Checks scoped action revalidation and stale conversation choice handling.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Revalidate scope and conversation",
            "dimension": "behavior",
            "summary": "Checks scoped action revalidation and stale conversation choice handling.",
            "status": "tested",
            "flows": [
              "resume"
            ],
            "evidence": [
              "conversation"
            ],
            "limit": "Controlled backend session fixture."
          }
        ]
      },
      {
        "id": "center-history",
        "title": "Render retained reports after reconstruction",
        "area": "Roadmap verification",
        "summary": "Reads a retained report through a reconstructed manager and coordinator.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Render retained reports after reconstruction",
            "dimension": "behavior",
            "summary": "Reads a retained report through a reconstructed manager and coordinator.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-history"
            ],
            "limit": "Exercises backend/UI seam without rendering a live terminal restart."
          }
        ]
      },
      {
        "id": "center-switch",
        "title": "Reject late center reads",
        "area": "Roadmap verification",
        "summary": "Changes selection during a read and checks stale data cannot populate the new center.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Reject late center reads",
            "dimension": "behavior",
            "summary": "Changes selection during a read and checks stale data cannot populate the new center.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-switch"
            ],
            "limit": "Controlled coordinator timing."
          }
        ]
      },
      {
        "id": "pty-detach",
        "title": "Restore terminal after detach",
        "area": "Roadmap verification",
        "summary": "Checks resize, legacy and Kitty detach, and equality of terminal state before and after.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Restore terminal after detach",
            "dimension": "interaction",
            "summary": "Checks resize, legacy and Kitty detach, and equality of terminal state before and after.",
            "status": "tested",
            "flows": [
              "attach"
            ],
            "evidence": [
              "pty-detach"
            ],
            "limit": "Linux PTY fixture."
          }
        ]
      },
      {
        "id": "pty-split",
        "title": "Keep a split detach sequence local",
        "area": "Roadmap verification",
        "summary": "Feeds the detach bytes in two reads and checks that only preceding ordinary bytes were forwarded.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Keep a split detach sequence local",
            "dimension": "interaction",
            "summary": "Feeds the detach bytes in two reads and checks that only preceding ordinary bytes were forwarded.",
            "status": "tested",
            "flows": [
              "attach"
            ],
            "evidence": [
              "pty-split"
            ],
            "limit": "Deterministic decoder test. The full binary run corroborates the behavior."
          }
        ]
      },
      {
        "id": "missing-attach",
        "title": "Close an obsolete attachment",
        "area": "Roadmap verification",
        "summary": "Checks immediate close and rejection after full and sessions-only refresh confirm absence.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Close an obsolete attachment",
            "dimension": "behavior",
            "summary": "Checks immediate close and rejection after full and sessions-only refresh confirm absence.",
            "status": "tested",
            "flows": [
              "attach-disposal"
            ],
            "evidence": [
              "missing-attach"
            ],
            "limit": "Coordinator fixture with controlled ownership."
          }
        ]
      },
      {
        "id": "mcp-scope",
        "title": "Keep dashboard scope through HTTP",
        "area": "Roadmap verification",
        "summary": "Exercises dashboard scope through the MCP server transport.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Keep dashboard scope through HTTP",
            "dimension": "behavior",
            "summary": "Exercises dashboard scope through the MCP server transport.",
            "status": "tested",
            "flows": [
              "control"
            ],
            "evidence": [
              "mcp-scope"
            ],
            "limit": "Local transport and test identities."
          }
        ]
      },
      {
        "id": "delete",
        "title": "Retain deletion progress after read failure",
        "area": "Roadmap verification",
        "summary": "Checks execution progress stays visible when a subsequent status read fails.",
        "scenarios": [
          {
            "id": "assertion",
            "title": "Retain deletion progress after read failure",
            "dimension": "behavior",
            "summary": "Checks execution progress stays visible when a subsequent status read fails.",
            "status": "tested",
            "flows": [
              "deletion-outcomes"
            ],
            "evidence": [
              "delete"
            ],
            "limit": "Coordinator and view fixture."
          }
        ]
      },
      {
        "id": "runtime-gaps",
        "title": "Runtime coverage gaps",
        "area": "Verification limits",
        "summary": "The budget-limited recall and verification beyond Linux remain open.",
        "scenarios": [
          {
            "id": "platform",
            "title": "Terminal behavior outside Linux",
            "dimension": "interaction",
            "summary": "Run native lifecycle and terminal restoration on other supported host platforms.",
            "status": "unassessed",
            "flows": [
              "attach",
              "resize"
            ],
            "limit": "All captured runtime evidence is from Linux."
          }
        ]
      },
      {
        "id": "codex-token-free",
        "title": "Codex startup and session lifecycle",
        "area": "Linux terminal E2E",
        "summary": "Real Codex CLI in a disposable workspace with a dummy credential and loopback model endpoint. The terminal harness never submits a prompt.",
        "scenarios": [
          {
            "id": "idle-attach",
            "title": "Launch, name and reattach to Codex",
            "dimension": "interaction",
            "summary": "Ctrl+K returns to the dashboard. Reattach keeps the created process and session selected.",
            "status": "tested",
            "flows": [
              "launch-focus",
              "attach"
            ],
            "evidence": [
              "tui-codex",
              "tui-launch-focus"
            ],
            "captures": [
              "tui-codex-attached",
              "tui-codex-dashboard",
              "tui-codex-reattached"
            ],
            "limit": "No prompt was submitted."
          },
          {
            "id": "resize",
            "title": "Reject undersized terminal and recover",
            "dimension": "layout",
            "summary": "At 60×20, the size warning appears. Returning to 120×40 restores the dashboard.",
            "status": "tested",
            "flows": [
              "resize"
            ],
            "evidence": [
              "tui-codex"
            ],
            "captures": [
              "tui-codex-minimum-size"
            ],
            "limit": "Checks two terminal sizes on Linux."
          },
          {
            "id": "workspace-refresh",
            "title": "Refresh non-Git workspace facts",
            "dimension": "behavior",
            "summary": "A new file appears in the center after the initial directory listing.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "tui-codex"
            ],
            "captures": [
              "tui-codex-workspace-initial",
              "tui-codex-workspace-updated"
            ],
            "limit": "Uses the actual Codex workspace and waits for the live refresh."
          },
          {
            "id": "stop-relaunch",
            "title": "Relaunch the stopped Codex session",
            "dimension": "interaction",
            "summary": "The same Kankuro session ID and working directory acquire a new Codex PID.",
            "status": "tested",
            "flows": [
              "stop-delete",
              "resume"
            ],
            "evidence": [
              "tui-codex"
            ],
            "captures": [
              "tui-codex-stopped",
              "tui-codex-relaunched"
            ],
            "limit": "Relaunch uses a new conversation. Native conversation recall is separate."
          },
          {
            "id": "report-restart",
            "title": "Reconstruct the selected session’s authored report",
            "dimension": "behavior",
            "summary": "A retained report remains visible after relaunch. Restarting Kankuro restores the body and displays the agent card name in the header.",
            "status": "tested",
            "flows": [
              "preview",
              "center-recovery"
            ],
            "evidence": [
              "tui-codex"
            ],
            "captures": [
              "tui-codex-report-after-relaunch",
              "tui-codex-restart-report"
            ],
            "limit": "Seeded a report through the real store. No live report tool call was made."
          },
          {
            "id": "git-refresh",
            "title": "Refresh the tracked Git preview",
            "dimension": "behavior",
            "summary": "The center starts at No tracked changes. A staged path becomes visible on background refresh and a separate untracked path stays hidden.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "tui-codex-git"
            ],
            "captures": [
              "tui-codex-git-workspace-initial",
              "tui-codex-git-workspace-updated"
            ],
            "limit": "Checks a staged addition through the real dashboard. Rename and malformed status parsing have separate backend assertions."
          },
          {
            "id": "report-relaunch",
            "title": "Preserve reports through Codex relaunch",
            "dimension": "behavior",
            "summary": "A retained report remains visible after relaunch. Restarting Kankuro restores the body and displays the agent card name in the header.",
            "status": "tested",
            "flows": [
              "preview",
              "resume"
            ],
            "evidence": [
              "tui-codex-git"
            ],
            "captures": [
              "tui-codex-git-report-after-relaunch",
              "tui-codex-git-restart-report"
            ],
            "limit": "A previous report is seeded and retained by session ID. No model was used to author a new report."
          }
        ]
      },
      {
        "id": "mcp-terminal-registry",
        "title": "MCP configuration screens",
        "area": "Linux terminal E2E",
        "summary": "The project’s model-free tui-test journey drives the registry screens and checks persistence.",
        "scenarios": [
          {
            "id": "registry-edit",
            "title": "Create and edit a custom MCP",
            "dimension": "interaction",
            "summary": "The custom MCP is created, renamed and retains its command.",
            "status": "tested",
            "flows": [
              "mcp",
              "mcp-open"
            ],
            "evidence": [
              "tui-mcp",
              "settings-ev-mcp-journey"
            ],
            "captures": [
              "tui-mcp-list",
              "tui-mcp-new",
              "tui-mcp-edit",
              "tui-mcp-edited-list",
              "settings-current-mcp-list",
              "settings-current-mcp-new",
              "settings-current-mcp-edit",
              "settings-current-mcp-edited-list",
              "settings-current-mcp-confirm",
              "settings-current-mcp-deleted"
            ],
            "limit": "Uses a placeholder command and never starts it."
          },
          {
            "id": "registry-delete",
            "title": "Cancel and confirm MCP deletion",
            "dimension": "interaction",
            "summary": "Cancel retains the custom entry. Confirmation removes it and preserves the protected built-in.",
            "status": "tested",
            "flows": [
              "mcp-delete"
            ],
            "evidence": [
              "tui-mcp",
              "settings-ev-mcp-journey"
            ],
            "captures": [
              "tui-mcp-confirm",
              "tui-mcp-deleted",
              "settings-current-mcp-list",
              "settings-current-mcp-new",
              "settings-current-mcp-edit",
              "settings-current-mcp-edited-list",
              "settings-current-mcp-confirm",
              "settings-current-mcp-deleted"
            ],
            "limit": "Tests one custom server and the built-in at 80×24."
          }
        ]
      },
      {
        "id": "luna-model-journey",
        "title": "Live Codex Luna registration, reporting and recall",
        "area": "Linux terminal E2E",
        "summary": "The opt-in token-usage journey exercises the real Codex CLI with GPT-6 Luna and an authenticated local Kankuro MCP.",
        "scenarios": [
          {
            "id": "registration",
            "title": "Register the actual Codex conversation",
            "dimension": "behavior",
            "summary": "Kankuro persisted a named Codex binding for the selected session. The rollout recorded the first completed turn.",
            "status": "tested",
            "flows": [
              "registration"
            ],
            "evidence": [
              "tui-luna"
            ],
            "limit": "One real Luna conversation. Relaunch with the saved binding remains unverified."
          },
          {
            "id": "live-report",
            "title": "Show an authored progress report in the center",
            "dimension": "interaction",
            "summary": "The first live progress report replaced the workspace directory view. MCP verified the report text, kind, correlation and author.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "tui-luna"
            ],
            "captures": [
              "tui-luna-workspace-before-report",
              "tui-luna-live-report"
            ],
            "limit": "One first report on Linux. The run ended before stop or relaunch."
          },
          {
            "id": "recall",
            "title": "Resume and recall context",
            "dimension": "interaction",
            "summary": "Choose the real saved conversation after stopping Codex and verify recall of the code from its earlier turn.",
            "status": "partial",
            "flows": [
              "resume",
              "attach"
            ],
            "evidence": [
              "tui-luna"
            ],
            "limit": "The binding was persisted. The first turn exceeded the 60,000 total input threshold, so this run ended before resume and recall.",
            "priority": "First",
            "suggestion": "Bound model requests between tool exchanges and capture sanitized per-request usage before another live run.",
            "reason": "One interactive turn used 129,209 input tokens before the total check could stop the test.",
            "captures": [
              "tui-luna-input-overage"
            ]
          }
        ]
      },
      {
        "id": "configuration-startup",
        "title": "Configuration startup",
        "area": "Runtime",
        "summary": "Initialize an empty root and reject unsupported or incomplete layouts.",
        "scenarios": [
          {
            "id": "fresh-root",
            "title": "Initialize fresh state and reject a partial root",
            "dimension": "behavior",
            "summary": "Checks that fresh startup validates and that a partial root fails with the missing-marker diagnostic.",
            "status": "tested",
            "flows": [
              "startup"
            ],
            "evidence": [
              "fresh-initialization-and-partial-root"
            ],
            "limit": "Calls configuration startup directly; does not start the full TUI/MCP composition root."
          },
          {
            "id": "invalid-records",
            "title": "Reject bad membership without rewriting records",
            "dimension": "behavior",
            "summary": "Validates a known-good fixture before each corrupt session/operation/message/cursor/card record, then checks rejection and exact original bytes.",
            "status": "tested",
            "flows": [
              "startup"
            ],
            "evidence": [
              "validate-layout-rejects-invalid-records-without-rewriting"
            ],
            "limit": "Five explicit fixture cases; not arbitrary schema fuzzing."
          },
          {
            "id": "exclusive-writer",
            "title": "Refuse a second writer and release the lock",
            "dimension": "behavior",
            "summary": "A second AcquireLock fails while held and succeeds after Close.",
            "status": "tested",
            "flows": [
              "startup"
            ],
            "evidence": [
              "exclusive-lock"
            ],
            "limit": "Same-process lock contention on Linux; no cross-platform or subprocess assertion."
          },
          {
            "id": "puppet-sync-order",
            "title": "Finish puppet sync before loading the dashboard",
            "dimension": "behavior",
            "summary": "Read the first registry baseline after the puppet registry is ready. A missing source is a warning and the dashboard still opens with valid artwork.",
            "status": "tested",
            "flows": [
              "startup",
              "tick"
            ],
            "evidence": [
              "startup-puppet-ordered",
              "startup-puppet-terminal",
              "refresh-token-retry"
            ],
            "limit": "Linux terminal observation and targeted unit assertions. Source latency was not measured."
          }
        ]
      },
      {
        "id": "dashboard-management",
        "title": "Dashboard forms and deletion feedback",
        "area": "UI forms",
        "summary": "Create and edit dashboard details and present bounded deletion/recovery errors.",
        "scenarios": [
          {
            "id": "dashboard-details",
            "title": "Create and edit dashboard details with stable identity",
            "dimension": "interaction",
            "summary": "The create form validates name and callback payload; the service test checks create/update inventory equality and immutable identity.",
            "status": "partial",
            "flows": [
              "dashboard-details"
            ],
            "evidence": [
              "dashboard-list-creates-named-dashboard",
              "dashboard-details-through-service"
            ],
            "limit": "No direct retained assertion was found for e-driven edit form, selection preservation across SetDashboards reorder, or the whole callback/generation/save-refresh journey.",
            "sources": {
              "refs": [
                "views.DashboardList.Update",
                "views.DashboardList.updateForm",
                "ui.Coordinator.dashboardListCallbacks",
                "api.Service.CreateDashboard",
                "config.FileRepository.UpdateDashboardDetails"
              ]
            },
            "suggestion": "Select a dashboard, edit with e, save and reorder/refresh inventory; assert name/description, immutable selected ID and scoped completion.",
            "priority": "Next",
            "reason": "Name sorting changes can move the cursor to a different dashboard even when saved IDs remain valid.",
            "previousStatus": "partial"
          },
          {
            "id": "list-errors",
            "title": "Display and clear deletion preparation/recovery errors",
            "dimension": "layout",
            "summary": "Direct view assertions cover sanitized bounded preflight/status errors, cancellation/success clearing and long errors when no dashboards remain.",
            "status": "tested",
            "flows": [
              "list-errors"
            ],
            "evidence": [
              "dashboard-list-shows-deletion-preparation-and-status-errors",
              "dashboard-list-bounds-long-deletion-error-when-list-becomes-empty"
            ],
            "limit": "Layout and injected message interaction only; deletion effects are assessed separately.",
            "sources": {
              "refs": [
                "views.DashboardList.Update",
                "ui.Coordinator.dashboardListCallbacks",
                "api.Service.GetDashboardDeletion",
                "views.DashboardList.View"
              ]
            },
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "dashboard-ownership",
        "title": "Dashboard ownership and sharing",
        "area": "Policy",
        "summary": "Cards may be shared; sessions retain their dashboard identity.",
        "scenarios": [
          {
            "id": "scoped-inventory",
            "title": "Keep sharing, ownership and deletion scoped",
            "dimension": "behavior",
            "summary": "Checks private/shared visibility, consumer edit denial, dashboard-local sessions, stale/foreign deletion confirmation, surviving foreign sessions and switching away from a deleted card.",
            "status": "tested",
            "flows": [
              "dashboard",
              "savecard",
              "card-delete",
              "deleted-session",
              "caller-scope"
            ],
            "evidence": [
              "read-dashboard-data-scopes-cards-and-sessions"
            ],
            "limit": "Service/repository/manager fixture with cat processes; no keyboard or MCP transport assertions.",
            "previousStatus": "tested"
          },
          {
            "id": "revalidate-launch",
            "title": "Reject a card unshared during launch",
            "dimension": "behavior",
            "summary": "Blocks copying, changes sharing, then asserts no publication and release of the pending reservation.",
            "status": "tested",
            "flows": [
              "launch"
            ],
            "evidence": [
              "scoped-launch-revalidates-changed-card-before-publication"
            ],
            "limit": "Injected workspace-copy gate; does not simulate every registry mutation.",
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "dashboard-control",
        "title": "Authenticated dashboard control",
        "area": "Policy",
        "summary": "Authorize dashboard-scoped discovery and lifecycle actions from deployed activation credentials.",
        "scenarios": [
          {
            "id": "control",
            "title": "Authenticate dashboard discovery and lifecycle control",
            "dimension": "behavior",
            "summary": "Retained service and real-HTTP tests assert controller authority, registration-only denial, scoped listings and idempotent scoped creation.",
            "status": "tested",
            "flows": [
              "control"
            ],
            "evidence": [
              "dashboard-scope-over-h-t-t-p",
              "operation-runner-creates-once-and-replays-request",
              "unauthenticated-discovery-is-denied"
            ],
            "limit": "HTTP test directly covers list_sessions; the broader lifecycle authorization checks use the shared service. No arbitrary credential fuzzing.",
            "sources": {
              "refs": [
                "mcp.addDiscoveryTools",
                "api.Service.ResolveCaller",
                "session.Manager.ResolveDashboardCaller",
                "api.Service.GetSession",
                "mcp.addLifecycleTools"
              ]
            }
          }
        ]
      },
      {
        "id": "deletion-recovery",
        "title": "Deletion and restart recovery",
        "area": "Policy",
        "summary": "Durable deletion intent closes admission and resumes cleanup.",
        "scenarios": [
          {
            "id": "pending-launch",
            "title": "Cancel a foreign pending launch before deleting its card",
            "dimension": "behavior",
            "summary": "Asserts foreign pending impact, required confirmation, cancelled launch and no published session.",
            "status": "tested",
            "flows": [
              "card-delete"
            ],
            "evidence": [
              "confirmed-card-deletion-cancels-foreign-pending-launch"
            ],
            "limit": "Controlled copier and service entry points; no confirmation-modal rendering.",
            "previousStatus": "tested"
          },
          {
            "id": "restart-cascade",
            "title": "Resume dashboard deletion after restart",
            "dimension": "behavior",
            "summary": "Persists deleting intent, checks admission denial, rebuilds manager/service, removes owned session while preserving the foreign session and permits idempotent retry.",
            "status": "tested",
            "flows": [
              "delete-dashboard",
              "cascade-recovery"
            ],
            "evidence": [
              "dashboard-cascade-resumes-after-restart"
            ],
            "limit": "In-process restart against real files; no OS kill/power-loss simulation."
          },
          {
            "id": "card-recovery",
            "title": "Retry exact unpublished workspace cleanup after restart",
            "dimension": "behavior",
            "summary": "The recovery regression asserts durable failed-cleanup identity survives card edits and restart, then removes only the captured temporary root and clears its error.",
            "status": "tested",
            "flows": [
              "card-recovery"
            ],
            "evidence": [
              "card-deletion-retries-pending-workspace-cleanup-after-restart"
            ],
            "limit": "Controlled copier and permissions; no general filesystem failure or power-loss claim.",
            "sources": {
              "refs": [
                "session.Manager.ReserveCardDeletion",
                "session.Manager.CancelPendingCardReferences",
                "session.Manager.WaitCardReferences",
                "api.Service.cleanupCardPending",
                "session.Manager.RemoveResidual"
              ]
            },
            "previousStatus": "tested"
          },
          {
            "id": "agy-trust-overlap",
            "title": "Keep evidence across overlapping cascades",
            "summary": "One completed cascade cannot revoke the other cascade’s retry evidence.",
            "flows": [
              "trust",
              "trust-reclamation"
            ],
            "evidence": [
              "agy-trust-checkpoint",
              "agy-trust-overlap",
              "agy-trust-card"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-startup",
            "title": "Recover after finalization or inventory error",
            "summary": "Startup reclaims eligible records; incomplete inventory preserves them and unrelated faults stay diagnostic.",
            "flows": [
              "trust-reclamation"
            ],
            "evidence": [
              "agy-trust-finalized",
              "agy-trust-unreadable",
              "agy-trust-targeted"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          }
        ]
      },
      {
        "id": "dashboard-context",
        "title": "Dashboard context and refresh",
        "area": "UI coordinator",
        "summary": "Reject obsolete asynchronous results and retain independent view contexts.",
        "scenarios": [
          {
            "id": "stale-results",
            "title": "Discard results from a previously opened dashboard",
            "dimension": "behavior",
            "summary": "Checks foreign center rejection, stale refresh/navigation/attach isolation, current cards/sessions and restoration of the original view instance.",
            "status": "tested",
            "flows": [
              "tick",
              "navigation",
              "preview",
              "attach"
            ],
            "evidence": [
              "multi-dashboard-discards-stale-results-and-preserves-views"
            ],
            "limit": "Drives coordinator messages directly with real local cat sessions; not an end-to-end terminal journey.",
            "previousStatus": "tested"
          },
          {
            "id": "fingerprints",
            "title": "Skip reading unchanged registries",
            "dimension": "behavior",
            "summary": "Counts ListIDCards calls and asserts an unchanged fingerprint produces no additional registry read.",
            "status": "tested",
            "flows": [
              "tick"
            ],
            "evidence": [
              "maybe-refresh-config-skips-unchanged-registry"
            ],
            "limit": "Counting repository fixture; does not establish every filesystem timestamp boundary.",
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "minimum-terminal",
        "title": "Terminal bounds and keyboard safety",
        "area": "UI layout",
        "summary": "A too-small terminal displays a bounded notice and ignores ordinary action keys.",
        "scenarios": [
          {
            "id": "notice-rectangle",
            "title": "Fit the notice to every tested tiny size",
            "dimension": "layout",
            "summary": "Sweeps widths 1–85 and heights 1–27; checks exact notice rectangle below 80×24 and notice removal at supported sizes.",
            "status": "tested",
            "flows": [
              "resize"
            ],
            "evidence": [
              "coordinator-too-small-screen-is-exact"
            ],
            "limit": "String/cell layout assertions; no emulator font or image comparison."
          },
          {
            "id": "drop-input",
            "title": "Ignore action keys below the minimum",
            "dimension": "interaction",
            "summary": "Checks that n, Enter, Tab, Backspace and c return no commands and do not change the active view at three undersized dimensions.",
            "status": "tested",
            "flows": [
              "resize"
            ],
            "evidence": [
              "coordinator-drops-keys-when-too-small"
            ],
            "limit": "Selected keys and sizes only; paste is not asserted here."
          },
          {
            "id": "explicit-quit",
            "title": "Require q to quit the dashboard list",
            "dimension": "interaction",
            "summary": "Checks repeated Esc/Ctrl+C keep the dashboard list open at normal and small sizes and q returns QuitMsg.",
            "status": "tested",
            "flows": [
              "navigation",
              "quit",
              "resize"
            ],
            "evidence": [
              "dashboard-list-requires-explicit-quit"
            ],
            "limit": "Coordinator-level input assertions; no physical terminal signal delivery."
          }
        ]
      },
      {
        "id": "card-editor",
        "title": "Card editor state and focus",
        "area": "UI forms",
        "summary": "Edit a card in a framed form with a puppet photo and responsive lists while retaining saved values and keyboard focus.",
        "scenarios": [
          {
            "id": "preserve-fields",
            "title": "Edit a name without losing other card fields",
            "dimension": "behavior",
            "summary": "Saves a name-only draft through the editor service, compares every other persisted field apart from UpdatedAt, and rejects a stale revision.",
            "status": "tested",
            "flows": [
              "editcard",
              "savecard"
            ],
            "evidence": [
              "card-editor-preserves-unmanaged-fields"
            ],
            "limit": "Service and repository assertions. The UI draft is covered separately.",
            "previousStatus": "tested"
          },
          {
            "id": "control-toggle",
            "title": "Round-trip Dashboard Control through Space",
            "dimension": "interaction",
            "summary": "Focuses the control row, toggles off/on and checks Card().DashboardControl.",
            "status": "unassessed",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "dashboard-control-card-editor-toggle-round-trip"
            ],
            "limit": "Does not prove deployed activation authority or MCP permission changes. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          },
          {
            "id": "focused-field",
            "title": "Keep the focused field visible while tabbing",
            "dimension": "layout",
            "summary": "Checks every expected focus target remains visible with optional sections on/off, empty/large lists and minimum-sized form heights.",
            "status": "tested",
            "flows": [
              "editcard",
              "editor-layout"
            ],
            "evidence": [
              "card-editor-focused-field-always-visible"
            ],
            "limit": "Rendered text and model focus; no screenshot, native terminal or image baseline.",
            "previousStatus": "tested"
          },
          {
            "id": "skill-filter",
            "title": "Toggle selected-only skills without losing selection",
            "dimension": "interaction",
            "summary": "The retained regression verifies selected-only filtering/cursor behavior across a registry refresh and toggles the visible selection.",
            "status": "partial",
            "flows": [
              "skill-filter"
            ],
            "evidence": [
              "selected-only-skill-cursor-normalizes-after-registry-refresh"
            ],
            "limit": "No direct Ctrl+S assertion, selected-only header assertion or selected-only/search/save round trip was found in editor and capability-list tests.",
            "sources": {
              "refs": [
                "views.CardEditor.handleKey",
                "components.CapabilityList.SetSelectedOnly",
                "components.CapabilityList.FilteredItems",
                "components.CapabilityList.renderHeader",
                "views.CardEditor.handleSpace"
              ]
            },
            "suggestion": "Send Ctrl+S on Skills and outside Skills; check header, search subset, saved selections and second-toggle restoration.",
            "priority": "Next",
            "reason": "SetSelectedOnly coverage alone cannot detect a broken keyboard binding.",
            "previousStatus": "partial"
          },
          {
            "id": "temporary-toggle",
            "title": "Toggle temporary workspace mode with Space and save it",
            "dimension": "interaction",
            "summary": "The editor focuses Use Tmp Workspace, toggles false→true→false with Space and submits both saved values through OnSave.",
            "status": "tested",
            "flows": [
              "temporary-toggle"
            ],
            "evidence": [
              "temporary-workspace-space-save"
            ],
            "limit": "Ordinary Go key/model regression checks the normalized card payload; repository and lifecycle behavior remain separately assessed.",
            "sources": {
              "refs": [
                "views.CardEditor.handleSpace",
                "views.CardEditor.renderTmpWorkspaceLine",
                "views.CardEditor.handleSubmit",
                "views.CardEditor.Draft"
              ]
            },
            "previousStatus": "tested"
          },
          {
            "id": "portrait-resize",
            "title": "Keep the puppet photo whole when resizing a scrolled card",
            "dimension": "layout",
            "summary": "Checks the compact portrait border, preserved focus, whole-or-absent rendering through the scrolled resize, and the blank separator on the taller terminal.",
            "status": "tested",
            "flows": [
              "editor-layout"
            ],
            "evidence": [
              "editor-photo-scroll",
              "editor-photo-resize",
              "editor-photo-art"
            ],
            "limit": "Rendered Go view and key messages. No pixel comparison or agent launch."
          },
          {
            "id": "responsive-panes",
            "title": "Reflow capability lists at the width breakpoint",
            "dimension": "layout",
            "summary": "Checks that the list headings use the expected rows before and after the three-column width breakpoint.",
            "status": "tested",
            "flows": [
              "editor-layout"
            ],
            "evidence": [
              "editor-responsive-panes"
            ],
            "limit": "Rendered Go view and key messages. No pixel comparison or agent launch."
          },
          {
            "id": "responsive-height",
            "title": "Fill the terminal and show up to twenty capabilities per pane",
            "dimension": "layout",
            "summary": "Checks empty and populated inventories, aligned list starts, the twenty-entry cap, the order in which optional gaps disappear, and the last-row legend with and without error banners. A terminal journey checks a populated Skills inventory, overflow and selection across resize.",
            "status": "tested",
            "flows": [
              "editor-layout"
            ],
            "evidence": [
              "editor-pane-height",
              "editor-gap-compaction",
              "editor-height-error-banner",
              "editor-height-terminal",
              "editor-aligned-list-starts"
            ],
            "captures": [
              "editor-height-160x60",
              "editor-height-80x24"
            ],
            "limit": "The terminal fixture enables Skills only. Go views cover all three panes and the error banner. No pixel-baseline comparison or model launch."
          },
          {
            "id": "existing-revision",
            "title": "Load and apply the owner’s revision",
            "dimension": "behavior",
            "summary": "The real service returns a usable revision for an owned card and rejects a later save using the stale revision.",
            "evidence": [
              "card-save"
            ],
            "limit": "Covers the service and its repository. It does not send dashboard key events.",
            "flows": [
              "editcard"
            ],
            "status": "tested"
          },
          {
            "id": "existing-stale-results",
            "title": "Keep the current editor on stale or failed loads",
            "dimension": "behavior",
            "summary": "An older result cannot replace the current editor, and a failed reload retains the draft and revision.",
            "evidence": [
              "duplicate-guide-existing-async"
            ],
            "limit": "Uses a fake editor port at the coordinator boundary.",
            "flows": [
              "editcard"
            ],
            "status": "tested"
          },
          {
            "id": "existing-read-only",
            "title": "Present a shared card in read-only mode",
            "dimension": "interaction",
            "summary": "The consumer view shows ownership and ignores changes and save when opened with read-only context.",
            "evidence": [
              "editor-read-only"
            ],
            "limit": "The fixture supplies read-only context directly. Service-side consumer admission and the full terminal journey are outside this assertion.",
            "flows": [
              "editcard"
            ],
            "status": "tested"
          },
          {
            "id": "face-style-photo",
            "title": "Keep the photo stable while editing Face Style",
            "dimension": "interaction",
            "status": "tested",
            "summary": "Tab in and out, paste a long Face Style value, and narrow a tall editor. The full photo remains visible and the field retains the value.",
            "flows": [
              "editor-layout"
            ],
            "evidence": [
              "editor-face-style-photo"
            ],
            "limit": "Rendered Go view at 120×40 and 80×40. The test drives key and paste messages directly."
          }
        ]
      },
      {
        "id": "workspace-selection",
        "title": "Workspace selection",
        "area": "UI forms",
        "summary": "Choose multiple sub workspaces, preserve provisional selections during refresh and explicitly clear them.",
        "scenarios": [
          {
            "id": "clear-subworkspaces",
            "title": "Clear only sub-workspace selections",
            "dimension": "interaction",
            "summary": "Checks Ctrl+X clears selected/missing IDs, preserves all other card fields and focus, invokes no save/cancel, shows the hint and ignores plain x.",
            "status": "tested",
            "flows": [
              "sub-clear"
            ],
            "evidence": [
              "ctrl-x-clears-only-sub-workspace-selection"
            ],
            "limit": "In-memory editor; filesystem copies and registry writes are outside this test.",
            "previousStatus": "tested"
          },
          {
            "id": "sub-picker",
            "title": "Select, cancel and save multiple sub workspaces",
            "dimension": "interaction",
            "summary": "The keyboard-level view test covers multiple checks across searches, unresolved entries, cancel/confirm and returning to single-selection main mode.",
            "status": "tested",
            "flows": [
              "sub-picker"
            ],
            "evidence": [
              "sub-workspace-picker-multiple-unresolved-and-main-modes"
            ],
            "limit": "Form callback payload and view text only; source copying is a separate runtime flow.",
            "sources": {
              "refs": [
                "views.CardEditor.handleSpace",
                "views.WorkspacePickerModal.SetMultiple",
                "views.WorkspacePickerModal.SetSelectedIDs",
                "views.WorkspacePickerModal.rebuildList",
                "views.WorkspacePickerModal.Update"
              ]
            },
            "previousStatus": "tested"
          },
          {
            "id": "picker-refresh",
            "title": "Preserve provisional checks through registry refresh",
            "dimension": "interaction",
            "summary": "The editor/picker regression directly checks missing rows, cancellation, explicit deselection and retaining a checked ID absent at confirmation.",
            "status": "tested",
            "flows": [
              "picker-refresh"
            ],
            "evidence": [
              "sub-workspace-new-selection-survives-registry-refresh"
            ],
            "limit": "Controlled DataLoadedMsg refreshes in the model; no screenshot or source-registry race claim.",
            "sources": {
              "refs": [
                "views.CardEditor.SetChoices",
                "views.WorkspacePickerModal.SetWorkspaces",
                "views.WorkspacePickerModal.rememberWorkspace",
                "views.WorkspacePickerModal.filterWorkspaces",
                "views.WorkspacePickerModal.refreshItems"
              ]
            },
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "registry-refresh",
        "title": "Registry refresh and source management",
        "area": "UI coordinator",
        "summary": "Preserve loaded editor state, manage workspace sources and report synchronization failures.",
        "scenarios": [
          {
            "id": "sync-warning",
            "title": "Warn and refresh after a saved source fails to sync",
            "dimension": "behavior",
            "summary": "Checks emitted sync error, refresh request and durable saved source path despite failed scanning.",
            "status": "unassessed",
            "flows": [
              "source",
              "mutation"
            ],
            "evidence": [
              "save-simple-source-surfaces-sync-failure"
            ],
            "limit": "One missing skill-source path through callbacks; no full source-manager UI journey. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          },
          {
            "id": "workspace-sources",
            "title": "Visit workspace sources and return to the unsaved card",
            "dimension": "interaction",
            "summary": "Repository callbacks preserve workspace-source identity and reject malformed registry mutations. Search reviewed: internal/ui/views/{card_editor*,workspace_picker*,source_manager*}_test.go and internal/ui/{navigation,integration,source_save,source_sync_warning}_test.go; Ctrl+E/OnOpenWorkspaces call sites.",
            "status": "partial",
            "flows": [
              "workspace-sources"
            ],
            "evidence": [
              "workspace-source-i-d-assigned-and-preserved-on-edit",
              "save-workspace-source-aborts-on-malformed-registry",
              "delete-workspace-source-aborts-on-malformed-registry"
            ],
            "limit": "Searched editor/navigation/source tests: no direct assertion of Ctrl+E from both Workspace/Sub Workspaces, source edit, Esc return and preservation of the unsaved card was found. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "views.CardEditor.handleCtrlE",
                "ui.Coordinator.cardEditorCallbacks",
                "ui.Coordinator.navigateTo",
                "views.SourceManager.Update",
                "config.FileRepository.UpdateWorkspaceSources"
              ]
            },
            "suggestion": "Drive Ctrl+E from each workspace field, save a source, return with Esc and compare the unsaved card/focus.",
            "priority": "Next",
            "reason": "Cross-view refresh can overwrite unsaved editor state even when repository callbacks work.",
            "previousStatus": "partial"
          },
          {
            "id": "source-crud",
            "title": "Create, edit and delete source rows through keys",
            "dimension": "interaction",
            "summary": "Successful callback/reload transitions and synchronous/asynchronous deletion errors have concrete assertions.",
            "status": "partial",
            "flows": [
              "source",
              "mutation"
            ],
            "evidence": [
              "source-list-key-crud",
              "source-list-delete-error",
              "source-manager-delete-error"
            ],
            "limit": "Component/callback fixtures; full source persistence and unsaved-editor return are separate boundaries. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          },
          {
            "id": "destination-refresh",
            "title": "Apply source and card refreshes to actual views",
            "dimension": "behavior",
            "summary": "Nonempty persisted data is delivered to source lists and dashboard cards; updates and removals cannot be satisfied by repository-only assertions.",
            "status": "partial",
            "flows": [
              "mutation",
              "source"
            ],
            "evidence": [
              "source-refresh-destination",
              "card-refresh-destination"
            ],
            "limit": "In-process coordinator views; not every registry or external filesystem change. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          },
          {
            "id": "corrupt-registry",
            "title": "Identify independently corrupted registries",
            "dimension": "behavior",
            "summary": "Skills, personas and MCP YAML corruption each fails from its own valid baseline and identifies the correct file.",
            "status": "tested",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "isolated-registry-corruption"
            ],
            "limit": "Repository card validation; no TUI save error journey."
          },
          {
            "id": "blank-canvas",
            "title": "Allocate the blank canvas used by puppet rendering",
            "dimension": "layout",
            "summary": "Constructor output must have the expected blank rows, columns and content.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "blank-canvas-representation"
            ],
            "limit": "ASCII representation test; does not compare puppet screenshots."
          }
        ]
      },
      {
        "id": "application-settings",
        "title": "Application settings",
        "area": "UI forms",
        "summary": "Edit and persist independent workspace commands and editor visibility preferences.",
        "scenarios": [
          {
            "id": "settings",
            "title": "Save commands and editor visibility settings",
            "dimension": "behavior",
            "summary": "Retained tests establish settings payloads and exact repository round trips; the new coordinator regression executes a failing save and preserves its visible error and settings state.",
            "status": "partial",
            "flows": [
              "settings"
            ],
            "evidence": [
              "settings-view_-save-in-edit-mode",
              "settings-view_-terminal-command-focus-save-and-cancel",
              "settings-view_-toggle-rows",
              "app-settings-persistence",
              "terminal-launch-through-dashboard",
              "settings-save-failure-visible"
            ],
            "limit": "Failed save composition is now directly asserted. No single successful key→durable YAML→refreshed editor visibility→return-navigation journey is asserted. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "views.SettingsView.handleEditEnter",
                "ui.Coordinator.settingsCallbacks",
                "config.FileRepository.SaveAppSettings",
                "config.AppSettings",
                "ui.Coordinator.handleSpecialMessages"
              ]
            },
            "suggestion": "Add a successful coordinator save journey checking durable YAML, editor visibility refresh and dashboard return.",
            "priority": "First",
            "reason": "The reported error test never executes its error command; failed persistence must not look like a successful save.",
            "previousStatus": "partial"
          },
          {
            "id": "settings-edit",
            "title": "Edit, save and cancel independent workspace commands",
            "dimension": "interaction",
            "summary": "View-level assertions cover field focus, independent text, trimming on save and restoration on cancel.",
            "status": "tested",
            "flows": [
              "settings-edit"
            ],
            "evidence": [
              "settings-view_-terminal-command-focus-save-and-cancel",
              "settings-view_-save-in-edit-mode",
              "settings-view_-toggle-rows"
            ],
            "limit": "Tests use in-memory callbacks; durable saving is assessed separately.",
            "sources": {
              "refs": [
                "views.NewSettingsView",
                "views.SettingsView.SetSettings",
                "views.SettingsView.startEdit",
                "views.SettingsView.updateEdit",
                "views.SettingsView.syncFocus"
              ]
            },
            "previousStatus": "tested"
          },
          {
            "id": "settings-layout",
            "title": "Keep settings controls and long command text within bounds",
            "dimension": "layout",
            "summary": "Commands, toggles, management actions and help fit the supported screen. Read-only Settings shows a scrollable inventory.",
            "status": "tested",
            "flows": [
              "settings-edit",
              "settings",
              "settings-inventory"
            ],
            "evidence": [
              "settings-view_-long-commands-stay-within-size",
              "settings-ev-settings-journey",
              "settings-ev-spacing"
            ],
            "limit": "Two tested view sizes; no screenshot comparison or native terminal font guarantee.",
            "sources": {
              "refs": [
                "views.NewSettingsView",
                "views.SettingsView.SetSettings",
                "views.SettingsView.startEdit",
                "views.SettingsView.updateEdit",
                "views.SettingsView.syncFocus"
              ]
            },
            "previousStatus": "tested",
            "captures": [
              "settings-current-settings-settings-80x24",
              "settings-current-settings-settings-edit-80x24"
            ]
          }
        ]
      },
      {
        "id": "mcp-form",
        "title": "MCP form serialization",
        "area": "UI forms",
        "summary": "Round-trip all MCP fields including escaped comma values.",
        "scenarios": [
          {
            "id": "all-fields",
            "title": "Submit every loaded field without loss",
            "dimension": "interaction",
            "summary": "Presses Enter and asserts one save with exact ID/name/command/args/CWD/URL/env/headers, including an argument containing a comma.",
            "status": "unassessed",
            "flows": [
              "mcp"
            ],
            "evidence": [
              "m-c-p-form-round-trips-every-field"
            ],
            "limit": "Callback payload only; does not connect to that server or persist the configuration. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "workspace-commands",
        "title": "Open workspaces in an IDE or terminal",
        "area": "Workspace tools",
        "summary": "Launch configured commands in the selected session workspace and report configuration or process errors.",
        "scenarios": [
          {
            "id": "ide",
            "title": "Open the selected workspace in an IDE",
            "dimension": "behavior",
            "summary": "The o key targets the selected session; shared command execution validates cwd and argument substitution.",
            "status": "partial",
            "flows": [
              "ide"
            ],
            "evidence": [
              "dashboard_-launch-terminal-routing",
              "launch-workspace-command-executes-in-workspace",
              "terminal-launch-reports-configuration-and-lookup-errors"
            ],
            "limit": "No retained test drives a successful o command through the coordinator and asserts the actual IDE child cwd/argv. The real child test covers the common launcher, and the IDE callback is directly tested for missing configuration. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "views.Dashboard.handleKey",
                "views.Dashboard.handleLaunchSession",
                "ui.Coordinator.launchIDE",
                "ui.sessionActions.launchWorkspace",
                "api.Service.CheckSessionInDashboard"
              ]
            },
            "suggestion": "Drive o with an isolated helper executable configured as IDECommand and assert the child cwd/argv and scoped completion.",
            "priority": "Next",
            "reason": "Terminal and IDE settings are independent; shared-launcher coverage does not prove successful IDE wiring.",
            "previousStatus": "partial"
          },
          {
            "id": "terminal",
            "title": "Launch a terminal in the actual selected workspace",
            "dimension": "interaction",
            "summary": "A coordinator key journey launches a real helper child in the temporary session workspace and checks its arguments and successful scoped completion.",
            "status": "partial",
            "flows": [
              "terminal"
            ],
            "evidence": [
              "terminal-launch-through-dashboard",
              "dashboard_-launch-terminal-routing",
              "launch-workspace-command-executes-in-workspace"
            ],
            "limit": "The child is a test executable, not a graphical terminal emulator; only one configured command template is exercised here. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "views.Dashboard.handleKey",
                "views.Dashboard.handleLaunchSession",
                "ui.Coordinator.dashboardCallbacks",
                "ui.Coordinator.launchTerminal",
                "ui.sessionActions.launchWorkspace"
              ]
            },
            "previousStatus": "tested"
          },
          {
            "id": "workspace-command-errors",
            "title": "Report workspace command configuration and spawn failures",
            "dimension": "behavior",
            "summary": "Tests check command/path failures and delivery of a spawn failure to the coordinator error banner.",
            "status": "partial",
            "flows": [
              "workspace-command-errors"
            ],
            "evidence": [
              "terminal-launch-reports-configuration-and-lookup-errors",
              "launch-workspace-command-errors"
            ],
            "limit": "Checks the listed API/callback cases and banner presence; not exact error copy or external app startup errors after exec succeeds. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "api.Service.CheckSessionInDashboard",
                "ui.sessionActions.launchWorkspace",
                "session.LaunchWorkspaceCommand",
                "messages.ScopedActionFinishedMsg",
                "ui.Coordinator.handleSessionMessages"
              ]
            },
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "conversation-choice",
        "title": "Explicit native conversation choice",
        "area": "Sessions",
        "summary": "Permit compatible bindings and reject incompatible driver identities.",
        "scenarios": [
          {
            "id": "compatible-only",
            "title": "Submit only compatible bindings",
            "dimension": "interaction",
            "summary": "Checks a matching Claude binding is submitted and a selected Codex binding cannot be submitted to the Claude activation.",
            "status": "unassessed",
            "flows": [
              "resume"
            ],
            "evidence": [
              "conversation-choice-requires-explicit-compatible-choice"
            ],
            "limit": "Picker callback boundary; native CLI resume is outside scope. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          },
          {
            "id": "agy-trust-resume",
            "title": "Select a native conversation",
            "summary": "A saved ID gets --resume; explicit fresh and new conversations omit it.",
            "flows": [
              "resume"
            ],
            "evidence": [
              "agy-trust-argv",
              "agy-trust-activate"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          }
        ]
      },
      {
        "id": "activation-readiness",
        "title": "Activation startup and delivery readiness",
        "area": "Sessions",
        "summary": "Publish processes for immediate attachment while gating message delivery separately.",
        "scenarios": [
          {
            "id": "readiness",
            "title": "Attach immediately while message delivery waits for startup",
            "dimension": "behavior",
            "summary": "Manager tests separately assert immediate attachment, delayed delivery, registration independence and inspection snapshot preservation.",
            "status": "tested",
            "flows": [
              "readiness"
            ],
            "evidence": [
              "activation-published-before-startup-delay",
              "startup-admission-and-registration-are-independent",
              "inspection-conversion-preserves-activation-snapshot"
            ],
            "limit": "Controlled startup timers and local processes; delivery eligibility still does not prove an AI agent can process a task.",
            "sources": {
              "refs": [
                "session.Manager.activateSessionLocked",
                "session.Manager.startStartupLocked",
                "session.Manager.AttachChecked",
                "session.Manager.snapshotLocked",
                "session.Manager.deliveryAvailableLocked"
              ]
            }
          },
          {
            "id": "dashboard-launch",
            "title": "Launch a process through dashboard input",
            "dimension": "interaction",
            "summary": "Executed dashboard-key commands publish a live cat process and persist its session identity and workspace.",
            "status": "unassessed",
            "flows": [
              "launch"
            ],
            "evidence": [
              "dashboard-launch-persisted"
            ],
            "limit": "Local process and application policy; native-agent behavior is assessed separately. The changed test source needs a fresh assertion review.",
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "workspace-identity",
        "title": "Saved workspace validation",
        "area": "Sessions",
        "summary": "Relaunch and switch reuse saved paths and do not recreate missing work.",
        "scenarios": [
          {
            "id": "unavailable-path",
            "title": "Fail without spawning until the saved workspace is restored",
            "dimension": "behavior",
            "summary": "For relaunch/switch and original/temporary paths, checks missing/file errors, no extra Spawn, preserved session identity/content, and successful single-spawn retry after restoring the directory.",
            "status": "tested",
            "flows": [
              "workspace",
              "resume"
            ],
            "evidence": [
              "activation-rejects-unavailable-saved-workspace"
            ],
            "limit": "Controlled driver counts and filesystem fixtures; no real Codex/Claude execution."
          },
          {
            "id": "inspect-only",
            "title": "Read sub-workspace descriptors without preparing directories",
            "dimension": "behavior",
            "summary": "Checks descriptor identity/path, absence of a newly created tmp directory and unavailable status for corrupt manifests.",
            "status": "tested",
            "flows": [
              "workspace"
            ],
            "evidence": [
              "read-sub-workspace-descriptors-does-not-prepare-workspace"
            ],
            "limit": "Read-only helper only; copy collision and multi-selection journeys remain separate."
          }
        ]
      },
      {
        "id": "relaunch-mcp",
        "title": "Relaunch deployment and credentials",
        "area": "Sessions",
        "summary": "Preserve workspace-authored files while rotating the Kankuro activation entry.",
        "scenarios": [
          {
            "id": "preserve-and-rotate",
            "title": "Refresh only Kankuro MCP after a manager restart",
            "dimension": "behavior",
            "summary": "Checks invalid config blocks relaunch without rewriting, then preserves instructions/custom server/metadata, rotates token, revokes the old credential and uses the new endpoint.",
            "status": "tested",
            "flows": [
              "mcp-config",
              "resume"
            ],
            "evidence": [
              "relaunch-refreshes-only-kankuro-m-c-p-after-restart"
            ],
            "limit": "Local files and cat process across in-process restart; no native CLI MCP handshake."
          }
        ]
      },
      {
        "id": "workspace-trust",
        "title": "Workspace trust safety",
        "area": "Drivers",
        "summary": "Prepare native settings before spawn and preserve exact temporary grant cleanup across driver switches, restarts, and rollback.",
        "scenarios": [
          {
            "id": "preserve-invalid",
            "title": "Preserve malformed TOML/JSON and wrong-shaped objects",
            "dimension": "behavior",
            "summary": "Checks PrepareWorkspace errors and byte-identical original configuration for Codex TOML, Claude JSON and a wrong-typed projects field.",
            "status": "tested",
            "flows": [
              "trust"
            ],
            "evidence": [
              "trust-invalid-configuration-preserved"
            ],
            "limit": "Isolated HOME; no installed native CLI trust acceptance."
          },
          {
            "id": "agy-trust-grant",
            "title": "Prepare settings before spawn",
            "summary": "The process receives an exact trusted workspace. Invalid settings leave the file unchanged.",
            "flows": [
              "trust"
            ],
            "evidence": [
              "agy-trust-settings",
              "agy-trust-invalid",
              "agy-trust-symlink",
              "agy-trust-activate"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-records",
            "title": "Restore or validate the workspace checkpoint",
            "summary": "A new launch restores missing tracking before preparation. Rollback validates the exact expected directory.",
            "flows": [
              "trust-rollback"
            ],
            "evidence": [
              "agy-trust-restore",
              "agy-trust-mismatch",
              "agy-trust-missing"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-scope",
            "title": "Preserve scope if the checkpoint disappears",
            "summary": "Rollback uses the set it validated even if the file disappears during the read.",
            "flows": [
              "trust-rollback"
            ],
            "evidence": [
              "agy-trust-rollback"
            ],
            "limit": "Unix FIFO fixture controlling the removal between record open and completion.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-failure",
            "title": "Classify trust write failures",
            "summary": "Confirmed no-write failures and uncertain effects retain the appropriate obligations.",
            "flows": [
              "trust-rollback"
            ],
            "evidence": [
              "agy-trust-nowrite",
              "agy-trust-uncertain"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-tracked",
            "title": "Scope cleanup across a switch and restart",
            "summary": "Two provider grants are removed after restart; generic-only sessions skip settings.",
            "flows": [
              "trust"
            ],
            "evidence": [
              "agy-trust-multiple",
              "agy-trust-generic"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-legacy",
            "title": "Retain the legacy fallback",
            "summary": "Legacy removal still tries every handler. Relative workspace identities survive replay.",
            "flows": [
              "trust"
            ],
            "evidence": [
              "agy-trust-legacy",
              "agy-trust-legacy-path"
            ],
            "limit": "Isolated Go fixtures with no native AGY execution.",
            "status": "tested",
            "dimension": "behavior"
          },
          {
            "id": "agy-trust-original",
            "title": "Preserve original workspace trust",
            "summary": "Deleting an original-workspace session retains trust.",
            "flows": [
              "trust"
            ],
            "evidence": [
              "agy-trust-original"
            ],
            "limit": "The retained fixture checks Codex and Claude on the shared original-workspace path.",
            "status": "partial",
            "dimension": "behavior"
          }
        ]
      },
      {
        "id": "protocol-skills",
        "title": "Embedded agent protocol skills",
        "area": "Drivers",
        "summary": "Select and deploy the embedded MCP access and registration/reporting guidance.",
        "scenarios": [
          {
            "id": "skills",
            "title": "Select and deploy the embedded protocol skills",
            "dimension": "behavior",
            "summary": "Capability assertions cover conditional/deduplicated access+puppet selection; root tests compare actual deployed bytes with the embedded content.",
            "status": "tested",
            "flows": [
              "skills"
            ],
            "evidence": [
              "resolve-capabilities-adds-m-c-p-access-skill-only-when-kankuro-m-c-p-selected",
              "embedded-m-c-p-c-l-i-skill-deploys-through-config",
              "embedded-kankuro-puppet-skill-deploys-through-config"
            ],
            "limit": "Embedded file/selection contract only. No end-to-end assertion that an AI agent follows registration/report instructions.",
            "sources": {
              "refs": [
                "config.SetBuiltinKankuroPuppetSkillContent",
                "api.appendKankuroAccessSkill",
                "driver.GenericCLIDriver.SetSkills",
                "driver.writeBuiltinSkill",
                "driver.syncInstructionFile"
              ]
            }
          }
        ]
      },
      {
        "id": "session-actions",
        "title": "Session attachment, naming and removal",
        "area": "Sessions",
        "summary": "Apply manual actions in the owning dashboard and stop processes before deletion.",
        "scenarios": [
          {
            "id": "manual-session",
            "title": "Attach, name, stop and remove owned sessions from the UI",
            "dimension": "interaction",
            "summary": "Manager/service tests assert attachment replay, remove guards/cleanup and naming failure; the launcher checks pending/retry behavior and the command harness drives captured actions. Existing-session rename now has a coordinator/service/disk/reload regression and view-level cancellation/scope-reset assertions.",
            "status": "partial",
            "flows": [
              "manual-session"
            ],
            "evidence": [
              "session-attach-replay",
              "service-remove-session-delegates-guards-cleanup-and-manager-errors",
              "session-launcher-waits-for-name-result-and-allows-retry",
              "set-name-propagates-persist-failure",
              "rename-rename-restart",
              "rename-cancel-draft"
            ],
            "limit": "Existing-session rename has direct successful refresh/restart and cancellation assertions. A complete dashboard stop/remove journey and raw terminal detach and restoration remain outside the retained assertions. The changed test source needs a fresh assertion review.",
            "sources": {
              "refs": [
                "ui.Coordinator.requestAttach",
                "api.Service.AttachInDashboard",
                "session.Manager.AttachChecked",
                "ui.Coordinator.handleSessionMessages",
                "api.Service.RenameDashboardSession"
              ]
            },
            "suggestion": "Drive stop/remove through the coordinator and assert removal effects; add a project-owned terminal detach/restoration journey.",
            "priority": "First",
            "reason": "Scoped asynchronous actions and raw attachment cross ownership and terminal-state boundaries.",
            "previousStatus": "partial"
          },
          {
            "id": "stop-delete",
            "title": "Stop before removing a session and retain truthful outcomes",
            "dimension": "behavior",
            "summary": "The service lifecycle test asserts stop/switch/relaunch/delete and stable replay; removal tests check running guards/temp cleanup and messaging tests check recipient history deletion.",
            "status": "tested",
            "flows": [
              "stop-delete"
            ],
            "evidence": [
              "operation-runner-creates-once-and-replays-request",
              "service-remove-session-delegates-guards-cleanup-and-manager-errors",
              "messaging-operations-pin-activations-and-persist-explicit-reports"
            ],
            "limit": "Local cat processes; no proof every descendant process group is killed. UI confirmations are a separate interaction boundary.",
            "sources": {
              "refs": [
                "api.Service.StopSession",
                "session.Manager.killDetailed",
                "driver.GenericCLIDriver.Kill",
                "session.Manager.revokeSessionActivationLocked",
                "api.Service.DeleteSession"
              ]
            }
          }
        ]
      },
      {
        "id": "durable-operations",
        "title": "Durable lifecycle operations",
        "area": "Runtime",
        "summary": "Deduplicate requests, bound worker admission, cancel work and recover truthful outcomes.",
        "scenarios": [
          {
            "id": "operations",
            "title": "Replay, bound, cancel and recover durable operations",
            "dimension": "behavior",
            "summary": "Assertions cover concurrent duplicate requests, conflicting fingerprints, bounded queues, disconnected waits, late cancellation, post-effect journal warnings and interrupted/corrupt recovery.",
            "status": "tested",
            "flows": [
              "operations"
            ],
            "evidence": [
              "operation-runner-creates-once-and-replays-request",
              "final-journal-write-failure-returns-outcome-and-recovers-interrupted",
              "operation-queue-bound-and-disconnected-wait-return-promptly",
              "operation-journal-recovers-interrupted-and-fails-closed-on-corruption"
            ],
            "limit": "Controlled local runner/real cat fixtures and constructed durable records; no OS crash or exhaustive scheduling proof.",
            "sources": {
              "refs": [
                "api.Service.CreateSession",
                "api.OperationRunner.Replay",
                "api.OperationRunner.accept",
                "api.OperationRunner.execute",
                "api.controllerAuthority.validate"
              ]
            }
          }
        ]
      },
      {
        "id": "shutdown",
        "title": "Shutdown while activation is in flight",
        "area": "Runtime",
        "summary": "Join in-flight work and clean up processes and temporary directories.",
        "scenarios": [
          {
            "id": "spawn-boundary",
            "title": "Kill a process that finishes spawning during shutdown",
            "dimension": "behavior",
            "summary": "Checks shutdown blocks for an in-flight relaunch, returns ErrManagerClosed after release, kills the spawned driver and leaves terminated status.",
            "status": "tested",
            "flows": [
              "quit"
            ],
            "evidence": [
              "shutdown-during-spawn-kills-the-new-process"
            ],
            "limit": "Gated test driver; does not simulate every OS process-group behavior."
          },
          {
            "id": "copy-boundary",
            "title": "Wait for temporary-workspace preparation and remove its copy",
            "dimension": "behavior",
            "summary": "Blocks the copier, asserts Shutdown waits, then checks closed-manager launch error and an empty temporary root.",
            "status": "tested",
            "flows": [
              "quit",
              "workspace"
            ],
            "evidence": [
              "shutdown-waits-for-temporary-workspace-preparation"
            ],
            "limit": "Injected copier; does not prove native cp cancellation under every filesystem."
          }
        ]
      },
      {
        "id": "session-mapping",
        "title": "Persistence and snapshot field mapping",
        "area": "Storage",
        "summary": "Copy actual nonzero values rather than checking only field names.",
        "scenarios": [
          {
            "id": "nonzero-values",
            "title": "Copy every persisted field into restore and snapshot",
            "dimension": "behavior",
            "summary": "Fills fields with nonzero values and compares all persisted values through data/restore and snapshot, excluding intentional schema/status transformations.",
            "status": "tested",
            "flows": [
              "watch"
            ],
            "evidence": [
              "data-round-trip-copies-every-field"
            ],
            "limit": "Pure mapping; no disk durability assertion or complete clone-alias isolation claim."
          }
        ]
      },
      {
        "id": "task-messaging",
        "title": "Orchestrator task delivery",
        "area": "Messaging",
        "summary": "Pin a recipient activation and publish one replay-safe task through shared admission.",
        "scenarios": [
          {
            "id": "send",
            "title": "Pin and submit an idempotent orchestrator message",
            "dimension": "behavior",
            "summary": "Retained tests assert activation-pinned submission, replay conflict behavior, journal rollback and capacity recovery without leaked admission.",
            "status": "tested",
            "flows": [
              "send"
            ],
            "evidence": [
              "messaging-operations-pin-activations-and-persist-explicit-reports",
              "ordinary-message-journal-rejection-rolls-back-history-and-retries",
              "ordinary-message-queue-rejection-releases-reservation-and-preserves-replay"
            ],
            "limit": "Submission/history invariants under local fixtures; no AI-agent task-processing or external client UX claim.",
            "sources": {
              "refs": [
                "api.Service.SendMessage",
                "session.Manager.ReserveMessageAdmission",
                "api.OperationRunner.SubmitWithAdmission",
                "api.preparedDelivery.publish",
                "session.Manager.PublishMessageAdmission"
              ]
            }
          }
        ]
      },
      {
        "id": "report-intent",
        "title": "Report persistence and silent progress",
        "area": "Messaging",
        "summary": "Durably correlate explicit reports and initial notification obligations.",
        "scenarios": [
          {
            "id": "durable-idempotent",
            "title": "Persist report kind and notification state exactly once",
            "dimension": "behavior",
            "summary": "Checks pending for completed/blocked/question and not_required for progress; reopen/retry returns the same report ID and one stored item with the expected state.",
            "status": "tested",
            "flows": [
              "reports",
              "report-progress",
              "report-inspection"
            ],
            "evidence": [
              "report-notification-initial-state-is-durable-and-idempotent"
            ],
            "limit": "Message store on disk; no prompt delivery or agent processing."
          },
          {
            "id": "progress-then-complete",
            "title": "Retain progress separately from later completion",
            "dimension": "behavior",
            "summary": "Checks progress deduplication, rejection of a changed kind under the same request ID, and ordered progress/completed reports after reopening.",
            "status": "tested",
            "flows": [
              "report-progress",
              "report-inspection"
            ],
            "evidence": [
              "progress-replies-persist-before-completion"
            ],
            "limit": "Does not observe whether a live CLI continues working after progress."
          },
          {
            "id": "interrupted-attempt",
            "title": "Recover admitted notification input as uncertain",
            "dimension": "behavior",
            "summary": "Checks recovery marks admitted delivery uncertain while preserving the accepted obligation and request identity.",
            "status": "tested",
            "flows": [
              "recovery"
            ],
            "evidence": [
              "restart-marks-admitted-notification-uncertain"
            ],
            "limit": "Constructed durable records; no process crash at an actual PTY write."
          }
        ]
      },
      {
        "id": "automatic-wakeups",
        "title": "Automatic report wake-ups",
        "area": "Messaging",
        "summary": "Qualifying reports notify the original controller without giving workers send authority.",
        "scenarios": [
          {
            "id": "controller-notified",
            "title": "Deliver a correlated notification with a private report body",
            "dimension": "behavior",
            "summary": "Denies the worker a general send, observes controller PTY output containing message/reply IDs and no-report-reply guidance, and checks sensitive report content is absent.",
            "status": "tested",
            "flows": [
              "reports",
              "notification-dispatch",
              "notification-authority",
              "notification-write"
            ],
            "evidence": [
              "report-automatically-notifies-original-controller"
            ],
            "limit": "Real local PTY harness; receipt of bytes is not proof an AI agent processed or fetched the report."
          },
          {
            "id": "reporter-stop",
            "title": "Dispatch a saved report after the worker stops",
            "dimension": "behavior",
            "summary": "Stops dispatcher, saves report, kills reporter, restarts runner and waits for notification output.",
            "status": "tested",
            "flows": [
              "notification-dispatch",
              "notification-authority"
            ],
            "evidence": [
              "saved-notification-survives-reporter-stopping"
            ],
            "limit": "Same application process and local harness; not an application-wide restart."
          },
          {
            "id": "sender-replaced",
            "title": "Refuse notification to a replacement controller activation",
            "dimension": "behavior",
            "summary": "Stops/relaunches the original sender, attempts dispatch and checks unavailable notification state.",
            "status": "tested",
            "flows": [
              "notification-authority"
            ],
            "evidence": [
              "stopped-original-activation-makes-notification-unavailable"
            ],
            "limit": "State assertion for one activation replacement; not arbitrary authorization races."
          }
        ]
      },
      {
        "id": "notification-retries",
        "title": "Notification retries and cancellation",
        "area": "Messaging",
        "summary": "Retry safe outcomes, preserve ordering and cancel queued notification work.",
        "scenarios": [
          {
            "id": "queue-full",
            "title": "Retry when queue capacity returns",
            "dimension": "behavior",
            "summary": "Fills queue, checks pending obligation and request ID survive rejection, drains queue, starts workers and observes notification with the same request ID.",
            "status": "tested",
            "flows": [
              "notification-retry"
            ],
            "evidence": [
              "notification-retries-after-queue-capacity-returns"
            ],
            "limit": "Controlled runner/queue; no native agent readiness proof."
          },
          {
            "id": "byte-evidence",
            "title": "Reconcile accepted/submitted/uncertain/zero-byte evidence",
            "dimension": "behavior",
            "summary": "Checks state mapping, advances the attempt only for not-submitted delivery and verifies stale reconciliation does not downgrade or advance it again.",
            "status": "tested",
            "flows": [
              "notification-retry",
              "recovery"
            ],
            "evidence": [
              "notification-reconciliation-uses-delivery-evidence"
            ],
            "limit": "Constructed persisted delivery states; concrete driver byte-write boundaries need their own tests."
          },
          {
            "id": "single-admission",
            "title": "Admit one attempt under concurrent dispatch",
            "dimension": "behavior",
            "summary": "Runs twelve dispatchers against the same obligation and asserts one matching runner operation.",
            "status": "tested",
            "flows": [
              "notification-dispatch",
              "notification-retry"
            ],
            "evidence": [
              "concurrent-notification-dispatch-admits-one-attempt"
            ],
            "limit": "One controlled interleaving; this run did not use the race detector."
          },
          {
            "id": "fairness",
            "title": "Preserve recipient ordering without blocking other recipients",
            "dimension": "behavior",
            "summary": "Checks one recipient backs off without suppressing another and keeps its accepted predecessor ahead of a later pending report.",
            "status": "tested",
            "flows": [
              "notification-retry"
            ],
            "evidence": [
              "notification-scheduling-preserves-recipient-order-and-fairness"
            ],
            "limit": "Pure scheduling function with fixed time; no throughput benchmark."
          },
          {
            "id": "notification-cancel",
            "title": "Cancel queued notifications and join shutdown work",
            "dimension": "behavior",
            "summary": "Queued notification cancellation asserts no terminal submission and released lifecycle reservation; deletion revokes saved authority and ordinary delivery shutdown is deadline-checked.",
            "status": "partial",
            "flows": [
              "notification-cancel"
            ],
            "evidence": [
              "queued-delivery-cancellation-releases-reservation-without-submitting",
              "deleting-report-history-cancels-admitted-notification",
              "queued-message-reservations-cannot-deadlock-stop-workers-or-shutdown"
            ],
            "limit": "The notification case cancels captured authority directly. No dedicated retained assertion was found that runner.Shutdown itself cancels a notification queued or blocked at the PTY boundary and joins its dispatcher.",
            "sources": {
              "refs": [
                "api.OperationRunner.Shutdown",
                "api.preparedDelivery.cancel",
                "session.MessageStore.UpdateDelivery",
                "session.MessageAdmission.Release"
              ]
            },
            "suggestion": "Queue a real notification, call runner.Shutdown while it is gated, then assert dispatcher/workers finish, no bytes are written and the destination reservation is released.",
            "priority": "First",
            "reason": "Shutdown must not leave queued notification work or block application exit."
          }
        ]
      },
      {
        "id": "terminal-journeys",
        "title": "Native-agent acceptance boundary",
        "area": "Integration",
        "summary": "Project-owned Go E2E evidence uses verified current credentials, isolated service state and the requested OpenRouter router. The run failed at register; reached checkpoints and limits are explicit.",
        "scenarios": [
          {
            "id": "native-agent",
            "title": "Launch, attach, register and resume an installed native agent",
            "dimension": "interaction",
            "summary": "The corrected Go fixture verifies current OpenCode credentials, uses a private service port and selects OpenRouter Free Models Router. Launch/attach and the requested model label passed; registration did not complete within the four-minute state wait.",
            "status": "partial",
            "flows": [
              "launch",
              "attach",
              "registration",
              "resume"
            ],
            "evidence": [
              "native-agent-terminal-journey",
              "m-c-p-c-l-i-registers-conversation-for-live-activation",
              "claude-resume-lifecycle-uses-selected-native-i-d",
              "session-attach-replay",
              "tui-luna",
              "tui-codex"
            ],
            "limit": "Single OpenCode 2.2.6/OpenRouter run; no other CLI/provider or image baseline comparison. Failure at register; later journey checkpoints remain unverified. Free Models Router may choose different backing models; responsiveness does not establish tool execution. The separate current Codex runs verify idle lifecycle, live registration and report takeover. Live recall remains open.",
            "sources": {
              "refs": [
                "ui.Coordinator.launchCard",
                "api.Service.LaunchSession",
                "session.Manager.ReserveCardReferenceForDashboardWithCancel",
                "session.Manager.LaunchInDashboardWithIDContext",
                "session.Manager.bindPendingWorkspace"
              ],
              "files": [
                "tests/e2e/environment_test.go",
                "tests/e2e/opencode_test.go",
                "tests/e2e/capture_test.go",
                "tests/e2e/provenance_test.go",
                "tests/e2e/README.md"
              ]
            },
            "suggestion": "Rerun the tagged journey when the selected provider/agent can complete registration within the bounded wait.",
            "priority": "First",
            "reason": "Reached launch/model assertions do not establish native registration, detach/restoration or resume.",
            "captures": [
              "native-launched",
              "native-failure"
            ]
          },
          {
            "id": "registration-fixture",
            "title": "Register and persist a conversation through a real MCP CLI",
            "dimension": "behavior",
            "summary": "The shell-agent interoperability test exercises the deployed endpoint/credential and report persistence/retry through an installed mcp-cli.",
            "status": "tested",
            "flows": [
              "registration"
            ],
            "evidence": [
              "m-c-p-c-l-i-registers-conversation-for-live-activation"
            ],
            "limit": "Shell/cat agent rather than Codex/Claude; does not establish native agent task execution.",
            "sources": {
              "refs": [
                "mcp.Start",
                "mcp.authorize",
                "api.Service.RegisterConversation",
                "session.Manager.RegisterConversation",
                "session.Manager.registerConversationLocked"
              ]
            }
          },
          {
            "id": "resume-driver",
            "title": "Construct selected Claude resume arguments through lifecycle",
            "dimension": "behavior",
            "summary": "Capture-driver assertions cover explicit saved/new choices and per-card IDs while retaining the original workspace.",
            "status": "tested",
            "flows": [
              "resume"
            ],
            "evidence": [
              "claude-resume-lifecycle-uses-selected-native-i-d"
            ],
            "limit": "Spawn is overridden; these are actual manager lifecycle and argument assertions, not a native CLI run.",
            "sources": {
              "refs": [
                "ui.Coordinator.requestRelaunch",
                "session.Manager.GetSession",
                "views.ConversationChoiceView.SetContext",
                "ui.Coordinator.conversationChoiceCallbacks",
                "api.Service.SwitchInDashboard"
              ]
            }
          },
          {
            "id": "attachment-handle",
            "title": "Replay output through manager attachment handles",
            "dimension": "behavior",
            "summary": "Real cat attachment replays the exact input bytes after closing and reopening the handle.",
            "status": "tested",
            "flows": [
              "attach"
            ],
            "evidence": [
              "session-attach-replay"
            ],
            "limit": "Does not exercise attachExec terminal mode, Ctrl+K or SIGWINCH.",
            "sources": {
              "refs": [
                "ui.Coordinator.requestAttach",
                "api.Service.AttachInDashboard",
                "session.Manager.AttachChecked",
                "ui.Coordinator.handleSessionMessages",
                "ui.scopedAttachCommand"
              ]
            }
          }
        ]
      },
      {
        "id": "session-rename",
        "title": "Rename an existing session",
        "area": "Dashboard",
        "summary": "Select a session and press e to edit its saved display name.",
        "sources": {
          "refs": [
            "views.Dashboard.handleEdit",
            "ui.Coordinator.renameDashboardSession"
          ],
          "files": [
            "internal/ui/views/dashboard.go",
            "internal/ui/callbacks.go",
            "internal/ui/coordinator.go"
          ]
        },
        "scenarios": [
          {
            "id": "draft-retry",
            "title": "Edit a stable draft and retry a failure",
            "dimension": "interaction",
            "status": "unassessed",
            "evidence": [
              "rename-draft"
            ],
            "limit": "Stub callback; no filesystem or full cancellation journey. The changed test source needs a fresh assertion review.",
            "flows": [
              "rename-edit"
            ],
            "summary": "Captured target, normalized Unicode input, draft survives refresh, duplicate suppression, retry after error.",
            "previousStatus": "tested"
          },
          {
            "id": "blank-name",
            "title": "Blank name falls back to session ID",
            "dimension": "behavior",
            "status": "unassessed",
            "evidence": [
              "rename-blank"
            ],
            "limit": "Does not prove empty sessions-pane behavior. The changed test source needs a fresh assertion review.",
            "flows": [
              "rename-save"
            ],
            "summary": "Blank input submits the session ID.",
            "previousStatus": "tested"
          },
          {
            "id": "stale-result",
            "title": "Reject stale generation and retain save error",
            "dimension": "behavior",
            "status": "unassessed",
            "evidence": [
              "rename-scoped"
            ],
            "limit": "Missing target fixture; success and stale dashboard ID are not directly asserted. The changed test source needs a fresh assertion review.",
            "flows": [
              "rename-save"
            ],
            "summary": "Real command error stays in dialog; stale generation leaves pending state intact.",
            "previousStatus": "tested"
          },
          {
            "id": "layout",
            "title": "Minimum-size dialog and rename hint",
            "dimension": "layout",
            "status": "tested",
            "evidence": [
              "rename-layout"
            ],
            "limit": "Bounds and text assertions only; no native UI capture.",
            "flows": [
              "rename-layout"
            ],
            "summary": "Long error bounds at 80×24 and 120×40, visible save/cancel controls and scoped rename footer.",
            "previousStatus": "tested"
          },
          {
            "id": "search",
            "title": "Retain search typing of e",
            "dimension": "interaction",
            "status": "tested",
            "evidence": [
              "rename-search"
            ],
            "limit": "Existing cards-pane search test only.",
            "flows": [
              "rename-edit"
            ],
            "summary": "Existing search consumes typed t/e/s/t and Esc exits search.",
            "previousStatus": "tested"
          },
          {
            "id": "persist-error",
            "title": "Surface persistence errors",
            "dimension": "behavior",
            "status": "tested",
            "evidence": [
              "rename-persist"
            ],
            "limit": "Existing manager test; no UI integration.",
            "flows": [
              "rename-save"
            ],
            "summary": "Existing checked rename surfaces a record-write failure."
          },
          {
            "id": "launch-naming",
            "title": "Retain separate launch-name retry flow",
            "dimension": "interaction",
            "status": "unassessed",
            "evidence": [
              "rename-launcher"
            ],
            "limit": "Unchanged launcher test does not assert dashboard success avoids attachment. The changed test source needs a fresh assertion review.",
            "flows": [
              "launch"
            ],
            "summary": "Existing launcher naming waits for result and permits retry.",
            "previousStatus": "tested"
          },
          {
            "id": "success-restart",
            "title": "Successful dashboard rename survives restart",
            "dimension": "behavior",
            "status": "unassessed",
            "evidence": [
              "rename-rename-restart"
            ],
            "limit": "Local cat process and ordinary coordinator events; no native-agent terminal rendering journey. The changed test source needs a fresh assertion review.",
            "flows": [
              "rename-save"
            ],
            "summary": "The coordinator saves through the real service, immediately refreshes the selected name without attachment/navigation, preserves the running process and reloads the name after restart.",
            "previousStatus": "tested"
          },
          {
            "id": "cancel",
            "title": "Cancel before submission and clear scope",
            "dimension": "interaction",
            "status": "tested",
            "evidence": [
              "rename-cancel-draft"
            ],
            "limit": "View-level input events and callback spy; not real terminal input decoding.",
            "flows": [
              "rename-edit"
            ],
            "summary": "Esc and both dashboard-scope changes discard the draft without invoking save; reopening restores the original name.",
            "previousStatus": "tested"
          }
        ]
      },
      {
        "id": "mcp-registry",
        "title": "Manage global MCP servers",
        "area": "Dashboard",
        "summary": "Select a global definition while retaining repository safeguards.",
        "sources": {
          "refs": [
            "views.MCPManager.Update",
            "ui.Coordinator.handleSpecialMessages"
          ],
          "files": [
            "feature-mcpedit.md"
          ]
        },
        "scenarios": [
          {
            "id": "back",
            "title": "Nested cancel navigation",
            "dimension": "interaction",
            "status": "tested",
            "flows": [
              "mcp-open",
              "mcp",
              "settings-mcp-back"
            ],
            "evidence": [
              "mcp-navigation",
              "settings-ev-stale-form-back",
              "settings-ev-duplicate-open"
            ],
            "limit": "In-process keys and messages; no native terminal.",
            "summary": "Nested cancel navigation",
            "previousStatus": "tested"
          },
          {
            "id": "edit",
            "title": "Edit metadata and create a clean New record",
            "dimension": "behavior",
            "status": "partial",
            "flows": [
              "mcp"
            ],
            "evidence": [
              "mcp-metadata",
              "mcp-parser-retained",
              "mcp-cross-dashboard-saves",
              "mcp-write-failure-retry",
              "mcp-mcp-terminal-journey"
            ],
            "limit": "Isolated real repository; no restart persistence test. The changed test source needs a fresh assertion review.",
            "summary": "Edit metadata and create a clean New record",
            "previousStatus": "tested"
          },
          {
            "id": "delete",
            "title": "Delete admission and delayed request recovery",
            "dimension": "interaction",
            "status": "partial",
            "flows": [
              "mcp-delete",
              "mcp-stale"
            ],
            "evidence": [
              "mcp-stale-commands",
              "mcp-modal-target",
              "mcp-cross-dashboard-requests",
              "mcp-cross-dashboard-deletes",
              "mcp-write-failure-retry",
              "mcp-mcp-terminal-journey"
            ],
            "limit": "Same dashboard only; delayed result must not change current view. The changed test source needs a fresh assertion review.",
            "summary": "Delete admission and delayed request recovery",
            "previousStatus": "tested"
          },
          {
            "id": "policy",
            "title": "Protected and referenced definitions remain intact",
            "dimension": "behavior",
            "status": "partial",
            "flows": [
              "mcp-delete"
            ],
            "evidence": [
              "mcp-referenced",
              "mcp-protected",
              "mcp-repository-retained"
            ],
            "limit": "No injected filesystem write failure or foreign-dashboard reference integration case. The changed test source needs a fresh assertion review.",
            "summary": "Protected and referenced definitions remain intact",
            "previousStatus": "tested"
          },
          {
            "id": "bounds",
            "title": "Long list and modal stay within bounds",
            "dimension": "layout",
            "status": "unassessed",
            "flows": [
              "mcp-open",
              "mcp-delete"
            ],
            "evidence": [
              "mcp-long-list"
            ],
            "limit": "80×22 component bounds; no actual application screenshot or position-baseline comparison. The changed test source needs a fresh assertion review.",
            "summary": "Long list and modal stay within bounds",
            "captures": [
              "mcp-edited-list",
              "mcp-confirm",
              "mcp-deleted"
            ],
            "previousStatus": "tested"
          },
          {
            "id": "source-reuse",
            "title": "Existing source-list navigation remains usable",
            "dimension": "interaction",
            "status": "tested",
            "flows": [
              "mcp-card"
            ],
            "evidence": [
              "mcp-sources-retained"
            ],
            "limit": "Direct component tests only; workspace CRUD covered by suite but not exhaustively assessed here.",
            "summary": "Existing source-list navigation remains usable",
            "previousStatus": "tested"
          },
          {
            "id": "faults",
            "title": "Cross-dashboard delayed results and disk errors",
            "dimension": "behavior",
            "status": "tested",
            "flows": [
              "mcp-stale",
              "mcp-delete"
            ],
            "evidence": [
              "mcp-cross-dashboard-requests",
              "mcp-cross-dashboard-saves",
              "mcp-cross-dashboard-deletes",
              "mcp-write-failure-retry"
            ],
            "limit": "Deterministic coordinator command delivery with real file storage; ENOSPC injected at the repository boundary. Physical disk fault handling is not claimed.",
            "summary": "Cross-dashboard delayed command/result and write-error recovery boundaries now have direct Go assertions.",
            "previousStatus": "tested"
          },
          {
            "id": "visual",
            "title": "Real terminal configuration journey and captures",
            "dimension": "layout",
            "status": "tested",
            "flows": [
              "mcp-open",
              "mcp",
              "mcp-delete"
            ],
            "evidence": [
              "mcp-mcp-terminal-journey",
              "settings-ev-mcp-journey"
            ],
            "limit": "List/modal at 80×24 and forms at 120×40. Screenshot checkpoints are supported by text/storage assertions and visual inspection; no pixel-baseline comparison.",
            "summary": "Project E2E checks actual keyboard navigation, persisted create/edit/delete and captures the reached list/form/modal states.",
            "captures": [
              "mcp-list",
              "mcp-new",
              "mcp-edit",
              "mcp-edited-list",
              "mcp-confirm",
              "mcp-deleted",
              "settings-current-mcp-list",
              "settings-current-mcp-new",
              "settings-current-mcp-edit",
              "settings-current-mcp-edited-list",
              "settings-current-mcp-confirm",
              "settings-current-mcp-deleted"
            ]
          }
        ]
      },
      {
        "id": "launch-focus",
        "title": "Keep launch and naming focus on the created session",
        "area": "Dashboard",
        "summary": "New-session selection survives naming, older refreshes, detach and session-list reordering.",
        "sources": {
          "refs": [
            "views.Dashboard.FocusSession",
            "views.Dashboard.FocusSessionAfterRename",
            "ui.Coordinator.hasStaleSessionSnapshot"
          ],
          "files": [
            "internal/ui/launch_focus_internal_test.go",
            "internal/ui/inline_rename_refresh_internal_test.go",
            "tests/e2e/launch_focus_test.go"
          ]
        },
        "scenarios": [
          {
            "id": "completion",
            "title": "Select the created ID and align center",
            "summary": "Select the created ID and align center",
            "status": "unassessed",
            "dimension": "interaction",
            "evidence": [
              "focus-completion",
              "focus-search"
            ],
            "limit": "Coordinator/view fixtures; actual terminal checkpoint is separate. The changed test source needs a fresh assertion review.",
            "flows": [
              "launch-focus"
            ],
            "captures": [],
            "previousStatus": "tested"
          },
          {
            "id": "epochs",
            "title": "Reject old launch and inline-rename refreshes",
            "summary": "Reject old launch and inline-rename refreshes",
            "status": "unassessed",
            "dimension": "behavior",
            "evidence": [
              "focus-epochs",
              "rename-epochs"
            ],
            "limit": "Covers full/session/fingerprint delivery with deterministic events. The changed test source needs a fresh assertion review.",
            "flows": [
              "launch-focus"
            ],
            "captures": [],
            "previousStatus": "tested"
          },
          {
            "id": "scope",
            "title": "Keep warnings usable and ignore canceled/stale focus",
            "summary": "Keep warnings usable and ignore canceled/stale focus",
            "status": "unassessed",
            "dimension": "behavior",
            "evidence": [
              "focus-warning",
              "focus-stale",
              "focus-cancel"
            ],
            "limit": "Controlled error/scope messages; no physical filesystem outage. The changed test source needs a fresh assertion review.",
            "flows": [
              "launch-focus"
            ],
            "captures": [],
            "previousStatus": "tested"
          },
          {
            "id": "ordering",
            "title": "Keep selection stable when newer sessions arrive",
            "summary": "Keep selection stable when newer sessions arrive",
            "status": "unassessed",
            "dimension": "interaction",
            "evidence": [
              "focus-order"
            ],
            "limit": "List component identity assertion, no terminal key decoder. The changed test source needs a fresh assertion review.",
            "flows": [
              "launch-focus"
            ],
            "captures": [],
            "previousStatus": "tested"
          },
          {
            "id": "terminal",
            "title": "Launch, name, detach and reattach the same process",
            "summary": "Launch, name, detach and reattach the same process",
            "status": "tested",
            "dimension": "interaction",
            "evidence": [
              "launch-focus-terminal",
              "tui-launch-focus"
            ],
            "limit": "Codex startup only at 120×40; no model task or image baseline.",
            "flows": [
              "launch-focus"
            ],
            "captures": [
              "launch-focus-attached",
              "launch-focus-dashboard",
              "launch-focus-reattached",
              "e2e-codex-attached",
              "e2e-codex-reattached"
            ]
          }
        ]
      },
      {
        "id": "session-center",
        "title": "Selected-session center",
        "area": "Dashboard",
        "summary": "Authored reports, bounded workspace facts and cancelable event/recovery orchestration.",
        "sources": {
          "refs": [
            "api.Service.ReadSessionReports",
            "ui.Coordinator.handleCenter",
            "components.SessionCenter.View"
          ]
        },
        "scenarios": [
          {
            "id": "author-order",
            "title": "Filter authors and stable timestamp ties",
            "dimension": "behavior",
            "summary": "Rejects received/foreign reports, checks timestamp/sequence/ID order, omission, detached results, invalid limit and cancellation.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-author-order"
            ],
            "limit": "In-memory store fixture; not a full agent journey.",
            "sources": {
              "files": [
                "internal/session/authored_reports_test.go"
              ]
            }
          },
          {
            "id": "reload",
            "title": "Bounds and durable reconstruction across activations",
            "dimension": "behavior",
            "summary": "Reloads retained history, clamps to 256 reports, preserves activation attribution and creates no notifications.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-reload"
            ],
            "limit": "Synthetic persisted history; does not execute a process relaunch.",
            "sources": {
              "files": [
                "internal/session/authored_reports_test.go"
              ]
            }
          },
          {
            "id": "takeover",
            "title": "First report rejects late workspace data",
            "dimension": "behavior",
            "summary": "An event reads reports while retaining ongoing workspace work; successful report content cancels it, and late workspace data cannot overwrite reports.",
            "status": "tested",
            "flows": [
              "preview",
              "center-workspace"
            ],
            "evidence": [
              "center-takeover"
            ],
            "limit": "Direct coordinator messages and fake port; no terminal I/O.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "coalesce",
            "title": "Coalesce changes and release obsolete setup",
            "dimension": "behavior",
            "summary": "Multiple changes produce one follow-up and stale setup/current subscriptions are released after clear.",
            "status": "tested",
            "flows": [
              "preview",
              "center-recovery"
            ],
            "evidence": [
              "center-coalesce"
            ],
            "limit": "Deterministic state transitions; not an OS goroutine leak audit.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "scope",
            "title": "Scope removal clears selected content",
            "dimension": "behavior",
            "summary": "Scope rejection clears cached reports and blocks immediate retry for unchanged invalid selection.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-scope"
            ],
            "limit": "Fake scope result; real membership separately tested.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "retry",
            "title": "One 30-second recovery timer",
            "dimension": "behavior",
            "summary": "Fake clock observes 30 seconds, excludes overlapping timer/setup and triggers resubscription first.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-retry"
            ],
            "limit": "No wall-clock or long-lived live-terminal observation.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "failures",
            "title": "Stale reports, empty success and workspace warnings",
            "dimension": "behavior",
            "summary": "Read failure retains stale reports, confirmed empty clears them, workspace failure retains same-session data/warnings, clear drops content.",
            "status": "tested",
            "flows": [
              "preview",
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [
              "center-failures"
            ],
            "limit": "Selected state-machine paths; not exhaustive cross-product of failures.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "closed",
            "title": "Closed subscription preserves reports and schedules retry",
            "dimension": "behavior",
            "summary": "Unexpected stream closure preserves cached reports and sets warning/retry state.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-closed"
            ],
            "limit": "Tests scheduling, not a complete subsequent recovery journey.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "fit",
            "title": "Safe bounded report rendering",
            "dimension": "layout",
            "summary": "ANSI stripped; report text retained within 20×4; changing session clears it; zero size is safe.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-fit"
            ],
            "limit": "One explicit size plus zero-size boundary; no pixel comparison or complete resize/refetch journey.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "service-scope",
            "title": "Human scoped read and coalesced updates",
            "dimension": "behavior",
            "summary": "Real service reads authored progress after subscription signal, rejects foreign dashboard and allows idempotent release.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-service-scope"
            ],
            "limit": "Messaging harness injects records; no native model execution.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "initial-read",
            "title": "Report before initial read and after session stop",
            "dimension": "behavior",
            "summary": "Report inserted after subscribe is read immediately and signals; stopping session keeps reports readable; cancellation closes changes.",
            "status": "tested",
            "flows": [
              "preview",
              "center-recovery"
            ],
            "evidence": [
              "center-initial-read"
            ],
            "limit": "No full relaunch journey or screenshot.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "rearm",
            "title": "Change during signal rearming",
            "dimension": "behavior",
            "summary": "Controlled channels close while watch rearming is paused; a notice is retained and cancellation ends stream.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-rearm"
            ],
            "limit": "Direct subscription helper fixture, not a stress/load measurement.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "saved-path",
            "title": "Resolve the saved session workspace",
            "dimension": "behavior",
            "summary": "Uses the session saved directory and rejects foreign scope.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-saved-path"
            ],
            "limit": "Harness has a normal workspace; temporary identity checked separately.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "temporary-path",
            "title": "Resolve a temporary session copy",
            "dimension": "behavior",
            "summary": "Launches a cat session into a temporary copy and reads exactly its saved WorkingDir.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-temporary-path"
            ],
            "limit": "Does not invoke a model or assert recursive copy contents.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "inventory-failure",
            "title": "Membership read errors are not empty history",
            "dimension": "behavior",
            "summary": "Corrupt card inventory makes the report read fail explicitly.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-inventory-failure"
            ],
            "limit": "One corrupted registry boundary.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "git-directory",
            "title": "Show tracked changes from the repository root",
            "dimension": "behavior",
            "summary": "Finds the repository from a subdirectory, preserves a staged rename and worktree edit, and omits the untracked path.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-git-directory"
            ],
            "limit": "Temporary real Git fixture; conflict/submodule variants not asserted here.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "bounded-directory",
            "title": "Bound inventory, reject missing/canceled/malformed reads",
            "dimension": "behavior",
            "summary": "More than 1,000 entries truncates; missing path and canceled inspection error; malformed/partial Git records rejected.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-bounded-directory"
            ],
            "limit": "Metadata access error combinations are not exhaustive.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "symlink-fallback",
            "title": "Symlink target and missing Git warning",
            "dimension": "behavior",
            "summary": "Immediate hidden/symlink rows retain link target; unavailable Git yields warned directory fallback.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-symlink-fallback"
            ],
            "limit": "Unix fixture, not cross-platform owner/group verification.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "linked-worktree",
            "title": "Inspect a linked Git worktree",
            "dimension": "behavior",
            "summary": "Real linked worktree is classified as Git and reports its modified tracked file.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-linked-worktree"
            ],
            "limit": "Single worktree and tracked-path example.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "git-timeout",
            "title": "Bound status records and cancel subprocess",
            "dimension": "behavior",
            "summary": "Status entries cap at 1,000; a busy fake Git is canceled by an explicit short deadline.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-git-timeout"
            ],
            "limit": "Does not wait out the production ten-second timeout.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "git-output",
            "title": "Terminate Git when output exceeds limit",
            "dimension": "behavior",
            "summary": "Unbounded fake Git output fails on output budget before outer context expires.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-git-output"
            ],
            "limit": "Checks stdout budget, not every stderr variant.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "live-resize-journey",
            "title": "Live resize, relaunch and all-failure recovery journey",
            "dimension": "interaction",
            "summary": "A complete real terminal journey through resize/refetch, session relaunch and combined failure recovery has not been reviewed for this Appedia refresh.",
            "status": "unassessed",
            "flows": [
              "preview",
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [],
            "limit": "The model-free terminal cases verify resize, relaunch and report retention. A single live all-failure recovery journey remains unverified.",
            "suggestion": "Add a project-owned isolated terminal journey checking growth/refetch, relaunch continuity and recovery labels.",
            "priority": "Next",
            "reason": "Unit/state-machine assertions do not establish the complete visible journey."
          },
          {
            "id": "failed-read-clock",
            "title": "Report failures coalesce changes until timer",
            "dimension": "behavior",
            "summary": "Repeated store notices do not advance report requests while degraded; firing the fake clock allows exactly one retry and repeated failure reschedules recovery.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-failed-read-clock"
            ],
            "limit": "Coordinator/fake-clock boundary, no live terminal.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "workspace-clock",
            "title": "Events retain cached and in-flight workspace reads",
            "dimension": "behavior",
            "summary": "Empty event reads do not refresh cached workspace before timer; a due timer refreshes it, and notices do not cancel/restart slow workspace work.",
            "status": "tested",
            "flows": [
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [
              "center-workspace-clock"
            ],
            "limit": "Deterministic coordinator transitions, not real Git load timing.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "failed-workspace-clock",
            "title": "Failed initial workspace without cache waits for retry",
            "dimension": "behavior",
            "summary": "Initial load occurs immediately; after failure without cache, repeated healthy empty report reads cannot retry workspace until fake clock fires.",
            "status": "tested",
            "flows": [
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [
              "center-failed-workspace-clock"
            ],
            "limit": "Tests policy state with fake application capability.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "workspace-freshness",
            "title": "Workspace stale state survives history-only reads",
            "dimension": "behavior",
            "summary": "Failed cached workspace remains stale through successful-empty and failed history reads and retry; successful workspace replacement or report takeover clears it.",
            "status": "tested",
            "flows": [
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [
              "center-workspace-freshness"
            ],
            "limit": "Coordinator state assertions; complete live journey remains unassessed.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "inherited-pipes",
            "title": "Bound inherited pipes on cancellation and output overflow",
            "dimension": "behavior",
            "summary": "Fake Git starts a pipe-holding descendant; both deadline and output-limit paths finish before the child normal exit, using bounded WaitDelay.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-inherited-pipes"
            ],
            "limit": "Unix shell/helper fixture with elapsed-time tolerance; not a process-tree termination guarantee.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "path-rows",
            "title": "Paths and symlink targets cannot forge rows",
            "dimension": "layout",
            "summary": "Git current/original paths, directory names and symlink targets flatten control whitespace; assertions reject forged status/warning rows and check display width.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-path-rows"
            ],
            "limit": "200-column renderer fixture; not pixel comparison.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "multiline",
            "title": "Preserve multiline report bodies separately",
            "dimension": "layout",
            "summary": "Report first/second lines retain their newline after introducing path-specific sanitization.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-multiline"
            ],
            "limit": "Component render at 80×8, no native terminal.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "navigation-reports",
            "title": "Return to cached reports and clear on empty",
            "dimension": "interaction",
            "summary": "Navigation detaches successful reports and cancels resources; return restores the same session, a failed reread renders cached reports stale, and confirmed empty remains cleared after another round trip.",
            "status": "tested",
            "flows": [
              "preview",
              "center-recovery"
            ],
            "evidence": [
              "center-navigation-reports"
            ],
            "limit": "Coordinator/navigation/component boundary with fake report reads; no native terminal journey.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "navigation-isolation",
            "title": "Navigation cache cannot move to another selection",
            "dimension": "interaction",
            "summary": "Switching selected stable session while away restores no prior-session workspace or reports.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-navigation-isolation"
            ],
            "limit": "One dashboard/two-session fixture; not an exhaustive multi-dashboard journey.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "navigation-workspace",
            "title": "Restore workspace fallback and discard on scope loss",
            "dimension": "interaction",
            "summary": "Same-session navigation restores workspace data through a report error; scope rejection clears live and saved content.",
            "status": "tested",
            "flows": [
              "center-workspace",
              "center-recovery"
            ],
            "evidence": [
              "center-navigation-workspace"
            ],
            "limit": "Fake report/scope results, with separate service membership tests.",
            "sources": {
              "files": [
                "internal/ui/center_internal_test.go"
              ]
            }
          },
          {
            "id": "helper-cancel",
            "title": "Unix cancellation terminates owned Git helpers",
            "dimension": "behavior",
            "summary": "A controlled Git fixture starts a child process. Cancellation returns promptly, the child exits, and an unrelated process survives.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-helper-cancel"
            ],
            "limit": "Unix process-group fixture; no equivalent process-tree guarantee is established for non-Unix fallback or helpers that escape the group.",
            "sources": {
              "files": [
                "internal/api/center_process_unix_test.go"
              ]
            }
          },
          {
            "id": "helper-output",
            "title": "Unix output limit terminates helper group",
            "dimension": "behavior",
            "summary": "Fake Git with a sleep child exceeds output budget; command errors and helper is no longer running.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-helper-output"
            ],
            "limit": "Unix helper fixture; zombie state counts as terminated pending OS parent reaping.",
            "sources": {
              "files": [
                "internal/api/center_process_unix_test.go"
              ]
            }
          },
          {
            "id": "header-kind",
            "title": "Keep time and kind in final two rows",
            "dimension": "layout",
            "summary": "80×2 keeps full date/time, blocked kind and body; 20×2 uses compact time while retaining kind and body.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-header-kind"
            ],
            "limit": "Two explicit widths; does not assert every kind/width combination or screenshot comparison.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "selected-header",
            "title": "Keep the selected-session header above reports and workspace details",
            "dimension": "layout",
            "summary": "The selected session keeps its metadata, badge and puppet when the report body replaces workspace information. At minimum size, the narrower header leaves space for content.",
            "status": "tested",
            "flows": [
              "preview",
              "center-workspace",
              "resize",
              "launch-focus"
            ],
            "evidence": [
              "center-header-render",
              "center-header-size",
              "tui-launch-focus",
              "tui-codex"
            ],
            "captures": [
              "launch-focus-dashboard",
              "tui-header-minimum",
              "tui-codex-report-after-relaunch"
            ],
            "limit": "Component assertions and Linux terminal checkpoints at 120×40 and 80×24. No pixel-baseline comparison."
          },
          {
            "id": "split-index",
            "title": "Read split indexes in ordinary and linked worktrees",
            "dimension": "behavior",
            "summary": "Both ordinary and linked worktrees using split indexes return the modified tracked file as Git status.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-split-index"
            ],
            "limit": "Real local Git on Linux.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "helper-isolation",
            "title": "Keep Git helpers out of background inspection",
            "dimension": "behavior",
            "summary": "A split-index repository reports clean status with fsmonitor disabled. Configured clean filters trigger the labelled fallback without executing the sentinel helper.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-helper-isolation"
            ],
            "limit": "Covers fsmonitor and the configured clean-filter fallback.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "metadata-fallback",
            "title": "Retain directory entries after a Git metadata error",
            "dimension": "behavior",
            "summary": "A failing metadata probe yields a warning and preserves a readable file in the directory listing.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "center-metadata-fallback"
            ],
            "limit": "A symlink loop triggers the metadata error.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "report-signal-eviction",
            "title": "Only delivery changes that evict reports wake the center",
            "dimension": "behavior",
            "summary": "An ordinary delivery update wakes general waiters only. Evicting retained replies wakes report readers.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-report-signal-eviction"
            ],
            "limit": "Uses a near-capacity message store with legacy replies.",
            "sources": {
              "files": [
                "internal/session/messaging_review_test.go"
              ]
            }
          },
          {
            "id": "report-signal-commit",
            "title": "Ignore report retries and failed writes",
            "dimension": "behavior",
            "summary": "A persisted report wakes report readers. Replaying the report or failing a new write leaves the signal unchanged.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-report-signal-commit"
            ],
            "limit": "Message-store test with a forced persistence error.",
            "sources": {
              "files": [
                "internal/session/messaging_review_test.go"
              ]
            }
          },
          {
            "id": "report-scope-signal",
            "title": "Recheck scope independently of report updates",
            "dimension": "behavior",
            "summary": "The subscription closes on scope loss without requiring a report change.",
            "status": "tested",
            "flows": [
              "center-recovery"
            ],
            "evidence": [
              "center-report-scope-signal"
            ],
            "limit": "Application service fixture.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "report-timestamp-fit",
            "title": "Omit reports that cannot keep a timestamp",
            "dimension": "layout",
            "summary": "When an older report cannot fit with its timestamp, omit it. A newest report can use a compact one-row timestamp.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-report-timestamp-fit"
            ],
            "limit": "Component assertions at bounded sizes.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "agent-card-header",
            "title": "Show the agent card name in the report header",
            "dimension": "layout",
            "summary": "Checks theme styling, stable attribution after session and card renames, the saved card ID fallback, and unknown legacy authors.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "agent-card-header"
            ],
            "limit": "Uses a rendered component with retained report data.",
            "sources": {
              "files": [
                "internal/ui/components/session_center_test.go"
              ]
            }
          },
          {
            "id": "agent-card-breakpoint",
            "title": "Keep card attribution in a two-row report",
            "dimension": "layout",
            "summary": "At 96×24 and 97×24, the agent card name remains above the older report’s timestamp and preview.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "agent-card-breakpoint"
            ],
            "limit": "Checks the center region with a Unicode name and two reports.",
            "sources": {
              "files": [
                "internal/ui/views/dashboard_layout_test.go"
              ]
            }
          },
          {
            "id": "agent-card-warning-preview",
            "title": "Keep body characters beneath warnings",
            "dimension": "layout",
            "summary": "Checks that warnings leave room for the card name, timestamp and a real Unicode body excerpt.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "agent-card-warning-preview"
            ],
            "limit": "Uses fixed terminal sizes and a synthetic long warning.",
            "sources": {
              "files": [
                "internal/ui/views/dashboard_layout_test.go"
              ]
            }
          },
          {
            "id": "untracked-linked-worktree",
            "title": "Ignore untracked files in a linked worktree",
            "dimension": "behavior",
            "summary": "An untracked-only linked worktree has an empty Git result and no warning.",
            "status": "tested",
            "flows": [
              "center-workspace"
            ],
            "evidence": [
              "untracked-linked-worktree"
            ],
            "limit": "Checks one disposable linked Git worktree.",
            "sources": {
              "files": [
                "internal/api/center_workspace_test.go"
              ]
            }
          },
          {
            "id": "center-history-agent-switch",
            "title": "Keep report attribution through A → B → A",
            "dimension": "behavior",
            "summary": "Records two completions through the authenticated reporting path, switches back to A, and verifies newest-first attribution after reloading the saved history.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-history-agent-switch"
            ],
            "limit": "Uses isolated test data.",
            "sources": {
              "files": [
                "internal/api/center_test.go"
              ]
            }
          },
          {
            "id": "center-render-recorded-agent",
            "title": "Render the saved agent on each report",
            "dimension": "behavior",
            "summary": "Shows B and A on separate reports while the session uses A, plus Unknown agent on an older report.",
            "status": "tested",
            "flows": [
              "preview"
            ],
            "evidence": [
              "center-render-recorded-agent"
            ],
            "limit": "Uses isolated test data.",
            "sources": {
              "files": [
                "internal/ui/views/dashboard_layout_test.go"
              ]
            }
          }
        ]
      },
      {
        "id": "edit-effort",
        "title": "Configure reasoning effort",
        "area": "Agent cards",
        "summary": "Edit, save and clear effort using the card editor and existing repository.",
        "sources": {
          "refs": [
            "views.CardEditor.Draft",
            "config.IDCard",
            "api.applyCardChanges"
          ]
        },
        "scenarios": [
          {
            "id": "draft",
            "title": "Enter a value and navigate the field",
            "dimension": "layout",
            "summary": "The draft trims surrounding whitespace and the focused row stays visible at the supported minimum.",
            "status": "tested",
            "flows": [
              "editcard"
            ],
            "evidence": [
              "effort-draft",
              "effort-layout"
            ],
            "limit": "Go component assertions. No recorded terminal editor journey for this field."
          },
          {
            "id": "save",
            "title": "Create, preserve and clear effort",
            "dimension": "behavior",
            "summary": "The card value round-trips through the repository. Name-only edits preserve it and an explicit empty edit clears it.",
            "status": "tested",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "effort-create",
              "effort-preserve",
              "effort-clear"
            ],
            "limit": "Service and repository coverage. The terminal form submission is outside these cases."
          },
          {
            "id": "guard",
            "title": "Respect revisions and read-only access",
            "dimension": "interaction",
            "summary": "A concurrent effort edit invalidates a stale save. The shared card consumer retains the read-only editor guard.",
            "status": "tested",
            "flows": [
              "editcard",
              "savecard"
            ],
            "evidence": [
              "effort-clear",
              "editor-read-only"
            ],
            "limit": "Separate service and view-level tests. No effort-specific consumer typing assertion."
          },
          {
            "id": "terminal",
            "title": "Edit and reopen a card in a real terminal",
            "dimension": "interaction",
            "summary": "The existing launch-focus E2E journey sets high, saves the card and verifies high on the Reasoning effort row after reopening.",
            "status": "tested",
            "flows": [
              "editcard",
              "savecard"
            ],
            "limit": "Tests the real terminal at 120×40. Clearing remains covered by the Go service fixture.",
            "evidence": [
              "e2e-card-effort"
            ],
            "captures": [
              "e2e-card-effort-reopened"
            ]
          }
        ]
      },
      {
        "id": "apply-effort",
        "title": "Apply reasoning effort on activation",
        "area": "Sessions",
        "summary": "Argument construction adds the saved effort before conversation arguments at both spawn sites.",
        "sources": {
          "refs": [
            "session.activationArgs",
            "driver.AgentDriver"
          ]
        },
        "scenarios": [
          {
            "id": "dispatch",
            "title": "Dispatch supported mappings and generic no-op",
            "dimension": "behavior",
            "summary": "Claude and Agy return --effort, Codex emits a configuration override, and OpenCode appends no effort arguments.",
            "status": "tested",
            "flows": [
              "reasoning-effort-activation"
            ],
            "evidence": [
              "effort-registry"
            ],
            "limit": "Exact argv at the driver boundary. No native Agy invocation."
          },
          {
            "id": "launch-resume-switch",
            "title": "Capture activation arguments",
            "dimension": "behavior",
            "summary": "Capture arguments on launch, relaunch with a changed effort, and switch to and from a card with empty effort.",
            "status": "tested",
            "flows": [
              "launch",
              "resume",
              "reasoning-effort-activation"
            ],
            "evidence": [
              "effort-claude",
              "effort-codex"
            ],
            "limit": "Fixture process boundary. The Codex ordering test uses a saved-conversation fixture."
          },
          {
            "id": "saved-source",
            "title": "Resolve a saved card through the shared service",
            "dimension": "behavior",
            "summary": "Retained tests check latest saved card identity and deployment behavior while manager fixtures cover effort argv.",
            "status": "partial",
            "flows": [
              "launch",
              "resume",
              "reasoning-effort-activation"
            ],
            "evidence": [
              "latest-launch",
              "latest-switch",
              "effort-claude"
            ],
            "limit": "The tests do not combine a persisted effort edit, shared service resolution and captured argv in one case.",
            "suggestion": "Extend a service fixture to capture argv after changing the persisted effort and relaunching.",
            "priority": "Later",
            "reason": "Joins the independently verified storage and activation boundaries."
          },
          {
            "id": "native",
            "title": "Native CLI acceptance",
            "dimension": "behavior",
            "summary": "The launch-focus journey opens idle Codex after saving high. Its screenshot shows GPT-6-Sol high. Fixtures check the exact effort argv.",
            "status": "partial",
            "flows": [
              "reasoning-effort-activation",
              "resume"
            ],
            "evidence": [
              "effort-registry",
              "effort-codex",
              "e2e-launch-focus"
            ],
            "limit": "The footer is a visual observation. Native Claude, Agy and Codex saved-conversation resume remain outside this run.",
            "captures": [
              "e2e-codex-attached"
            ]
          }
        ]
      },
      {
        "id": "duplicate-skill-labels",
        "title": "Identify and select duplicate skills",
        "area": "Card editor",
        "summary": "Source-aware skill labels distinguish duplicate names while preserving card selections.",
        "sources": {
          "refs": [
            "views.CardEditor.SetChoices",
            "views.skillItems",
            "components.CapabilityList.resolveRenderedLabels",
            "api.Service.ReadCardEditorChoices"
          ]
        },
        "scenarios": [
          {
            "id": "provenance",
            "title": "Discover source provenance",
            "dimension": "behavior",
            "summary": "Read two discovered skills with the same canonical name.",
            "status": "tested",
            "limit": "Temporary repository files.",
            "flows": [
              "editcard"
            ],
            "evidence": [
              "duplicate-skills-source-read",
              "duplicate-skills-refresh"
            ]
          },
          {
            "id": "fit",
            "title": "Render distinguishable rows at 80×24",
            "dimension": "layout",
            "summary": "Keep source labels available for similar, sanitized and deep-path folders.",
            "status": "tested",
            "limit": "Rendered strings and terminal cell widths.",
            "flows": [
              "duplicate-skill-labels"
            ],
            "evidence": [
              "duplicate-skills-width",
              "duplicate-skills-sanitized",
              "duplicate-skills-deep-path",
              "duplicate-skills-filter"
            ]
          },
          {
            "id": "interaction",
            "title": "Search, filter and refresh choices",
            "dimension": "interaction",
            "summary": "Preserve fitted labels, focus and IDs when the displayed subset changes.",
            "status": "tested",
            "limit": "Component and editor tests exercise query and key handling.",
            "flows": [
              "editcard",
              "duplicate-skill-labels"
            ],
            "evidence": [
              "duplicate-skills-sanitized",
              "duplicate-skills-filter",
              "duplicate-skills-refresh",
              "duplicate-skills-cursor",
              "duplicate-skills-cache"
            ]
          },
          {
            "id": "original-ids",
            "title": "Save original IDs and auto-select mcp-cli",
            "dimension": "behavior",
            "summary": "Card creation preserves registry names and saves the chosen IDs, and the MCP list selects the expected canonical skill.",
            "status": "tested",
            "limit": "Temporary repository and in-process editor. No native-agent run.",
            "flows": [
              "savecard"
            ],
            "evidence": [
              "duplicate-skills-save",
              "duplicate-skills-mcp"
            ]
          },
          {
            "id": "terminal-captures",
            "title": "See both source-labelled rows in the real editor",
            "dimension": "layout",
            "summary": "The model-free journey captures both rows at 120×40 and at the supported minimum of 80×24.",
            "status": "tested",
            "limit": "Component sections for Personas and MCPs are hidden in the isolated test fixture.",
            "flows": [
              "editcard",
              "duplicate-skill-labels"
            ],
            "evidence": [
              "duplicate-skills-duplicate-skill-e2e",
              "duplicate-skills-duplicate-skill-run-record"
            ],
            "captures": [
              "duplicate-skills-120x40",
              "duplicate-skills-80x24"
            ]
          }
        ]
      },
      {
        "id": "card-duplication",
        "title": "Duplicate an agent card",
        "area": "Dashboard",
        "summary": "Open a prefilled new-card form from the selected dashboard card.",
        "scenarios": [
          {
            "id": "keys",
            "title": "Route the duplicate shortcut",
            "dimension": "interaction",
            "summary": "An available card is duplicated after search closes. Empty, Sessions and deletion states never dispatch it.",
            "flows": [
              "duplicate-card"
            ],
            "evidence": [
              "duplicate-guide-shortcut"
            ],
            "limit": "Dashboard model key events and callbacks were observed.",
            "status": "tested"
          },
          {
            "id": "footer",
            "title": "Keep shortcuts visible at 80 columns",
            "dimension": "layout",
            "summary": "The footer shows Duplicate only for eligible cards and retains the standard dashboard hints at 80 columns.",
            "flows": [
              "duplicate-card"
            ],
            "evidence": [
              "duplicate-guide-shortcut",
              "duplicate-guide-footer-back"
            ],
            "limit": "Rendered footer text is asserted.",
            "status": "tested"
          },
          {
            "id": "reload",
            "title": "Reload a duplicate and create once",
            "dimension": "behavior",
            "summary": "Ctrl+R restores the copied values and stale load results cannot replace the newer form.",
            "flows": [
              "duplicate-card",
              "duplicate-card-save"
            ],
            "evidence": [
              "duplicate-guide-reload",
              "duplicate-guide-load-save"
            ],
            "limit": "Coordinator tests exercise the editor port through a fake.",
            "status": "tested"
          },
          {
            "id": "ownership",
            "title": "Persist a distinct card in the destination",
            "dimension": "behavior",
            "summary": "Saving a prefilled draft gives it a new identity and preserves the shared source and destination owner rules.",
            "flows": [
              "duplicate-card-save"
            ],
            "evidence": [
              "duplicate-guide-copy-record",
              "duplicate-guide-foreign-copy"
            ],
            "limit": "API tests use the real file repository and cover a missing source.",
            "status": "tested"
          }
        ]
      },
      {
        "id": "card-pagination",
        "title": "Dashboard cards, capabilities and pagination",
        "area": "Dashboard",
        "summary": "Fit complete cards and their capability labels while preserving selection through resize, filtering and refresh.",
        "sources": {
          "refs": [
            "components.NewCardList",
            "components.CardList.Pages",
            "views.Dashboard.renderCardsPane"
          ],
          "files": [
            "internal/ui/components/card_list_test.go",
            "internal/ui/views/dashboard_layout_test.go"
          ]
        },
        "scenarios": [
          {
            "id": "fit",
            "title": "Show every complete card that fits",
            "dimension": "layout",
            "summary": "Card geometry sets the page capacity. The page count stays on the title row.",
            "status": "tested",
            "flows": [
              "card-pagination"
            ],
            "evidence": [
              "pagination-height",
              "pagination-capacity",
              "pagination-card-widths",
              "pagination-dashboard"
            ],
            "limit": "The component and dashboard fixtures cover exact row boundaries and representative widths."
          },
          {
            "id": "resize",
            "title": "Keep keyboard selection when resizing",
            "dimension": "interaction",
            "summary": "Moving onto page two and resizing keeps the selected card visible on the resulting page.",
            "status": "tested",
            "flows": [
              "card-pagination"
            ],
            "evidence": [
              "pagination-selection",
              "pagination-dashboard"
            ],
            "limit": "The dashboard fixture checks Down and resize without launching an agent."
          },
          {
            "id": "search",
            "title": "Recompute pages after filtering",
            "dimension": "behavior",
            "summary": "A narrowed or empty result clears the page indicator when only one page remains. Clearing the search restores the full list.",
            "status": "tested",
            "flows": [
              "card-pagination"
            ],
            "evidence": [
              "pagination-selection",
              "pagination-dashboard"
            ],
            "limit": "The fixtures drive search and row refresh in process."
          },
          {
            "id": "card-capabilities",
            "title": "Use the card’s available rows for capabilities",
            "summary": "Compact cards can show two rows of labels and expanded cards can show five. The final count accounts for every hidden label.",
            "dimension": "layout",
            "status": "tested",
            "flows": [
              "card-pagination"
            ],
            "evidence": [
              "pagination-card-widths",
              "capability-resize",
              "capability-overflow",
              "capability-wide",
              "capability-terminal"
            ],
            "captures": [
              "capability-head-wide",
              "capability-head-compact"
            ],
            "limit": "Component assertions and two model-free terminal captures of a fixture with 15 labels."
          }
        ]
      },
      {
        "id": "settings-inventory",
        "title": "Read-only Settings inventory",
        "area": "Settings",
        "summary": "Inspect commands, toggles, sources and MCPs together.",
        "sources": {
          "refs": [
            "views.SettingsView.renderDisplay",
            "views.SettingsView.updateInventory"
          ]
        },
        "scenarios": [
          {
            "id": "bounds",
            "title": "Read the frame at supported sizes",
            "dimension": "layout",
            "status": "tested",
            "summary": "Settings fits the read-only frame at 120×40 and 80×24.",
            "limit": "Captured with an empty source fixture and built-in MCP.",
            "flows": [
              "settings-inventory"
            ],
            "evidence": [
              "settings-ev-settings-journey"
            ],
            "captures": [
              "settings-current-settings-settings-120x40",
              "settings-current-settings-settings-80x24"
            ]
          },
          {
            "id": "long",
            "title": "Reach long inventory values",
            "dimension": "interaction",
            "status": "tested",
            "summary": "Wrap and scroll to distinguish long names and paths.",
            "limit": "Wide-character comparison uses view output rather than a terminal image.",
            "flows": [
              "settings-inventory"
            ],
            "evidence": [
              "settings-ev-wrap"
            ],
            "captures": []
          },
          {
            "id": "partial",
            "title": "Retain rows after one read fails",
            "dimension": "behavior",
            "status": "tested",
            "summary": "Keep prior rows for a failed read and apply successful sibling reads.",
            "limit": "Injects section results directly.",
            "flows": [
              "settings-inventory"
            ],
            "evidence": [
              "settings-ev-inventory-states"
            ],
            "captures": []
          }
        ]
      },
      {
        "id": "settings-management",
        "title": "Edit Settings and manager navigation",
        "area": "Settings",
        "summary": "Open existing settings managers and return to the same draft.",
        "sources": {
          "refs": [
            "views.SettingsView.renderEdit",
            "ui.Coordinator.navigateToView"
          ]
        },
        "scenarios": [
          {
            "id": "actions",
            "title": "Open the five managers and keep the draft",
            "dimension": "interaction",
            "status": "tested",
            "summary": "Enter on a focused management row reaches its manager and preserves the draft and focus on return.",
            "limit": "The terminal journey exercises the MCP route, while the coordinator drives all five routes.",
            "flows": [
              "settings-managers",
              "settings-mcp-back"
            ],
            "evidence": [
              "settings-ev-draft",
              "settings-ev-settings-journey"
            ],
            "captures": [
              "settings-current-settings-settings-edit-80x24"
            ]
          },
          {
            "id": "edit-layout",
            "title": "Keep existing fields and adapt spacing",
            "dimension": "layout",
            "status": "tested",
            "summary": "The compact layout fits the actions, while taller terminals restore the spacers.",
            "limit": "The terminal capture shows the 80×24 fixture. Roomy spacing is asserted in a view test.",
            "flows": [
              "settings-managers"
            ],
            "evidence": [
              "settings-ev-spacing",
              "settings-ev-commands",
              "settings-ev-settings-journey"
            ],
            "captures": [
              "settings-current-settings-settings-edit-80x24"
            ]
          },
          {
            "id": "stale-back",
            "title": "Ignore outdated manager or form navigation",
            "dimension": "behavior",
            "status": "tested",
            "summary": "A delayed Back stays with its original visit and cannot close a newer visit or reopen a manager.",
            "limit": "Timing is controlled by dispatching saved commands in sequence.",
            "flows": [
              "settings-managers",
              "settings-mcp-back"
            ],
            "evidence": [
              "settings-ev-stale-manager-back",
              "settings-ev-stale-form-back",
              "settings-ev-duplicate-open"
            ],
            "captures": []
          }
        ]
      },
      {
        "id": "settings-refresh",
        "title": "Refresh Settings after configuration changes",
        "area": "Settings",
        "summary": "Re-read inventory on qualified file changes and successful writes.",
        "sources": {
          "refs": [
            "ui.Coordinator.loadSettingsInventory",
            "ui.Coordinator.handleConfigFingerprint",
            "config.registryFiles"
          ]
        },
        "scenarios": [
          {
            "id": "external",
            "title": "Detect source and MCP file changes",
            "dimension": "behavior",
            "status": "tested",
            "summary": "A second repository writes all five groups and a config refresh updates open Settings.",
            "limit": "The test advances the existing poll by invoking it directly.",
            "flows": [
              "settings-refresh"
            ],
            "evidence": [
              "settings-ev-external-refresh",
              "settings-ev-stale-results"
            ],
            "captures": []
          },
          {
            "id": "pending",
            "title": "Apply MCP writes that outlive the manager",
            "dimension": "behavior",
            "status": "tested",
            "summary": "Successful save/delete completions refresh open Settings after returning early.",
            "limit": "The tests cover an edit and a delete with ordered command delivery.",
            "flows": [
              "settings-mutation"
            ],
            "evidence": [
              "settings-ev-late-mcp"
            ],
            "captures": []
          }
        ]
      },
      {
        "id": "dashboard-message-scheduling",
        "title": "Dashboard message scheduling",
        "area": "Sessions",
        "summary": "Compose and schedule human prompts, then follow delivery through the operation queue.",
        "sources": {
          "refs": [
            "api.MessageScheduler",
            "views.MessageComposer",
            "session.MessageStore.ClaimRecurringSchedule",
            "session.MessageStore.WaitTurn"
          ]
        },
        "scenarios": [
          {
            "id": "compose",
            "title": "Choose and confirm a message",
            "dimension": "interaction",
            "summary": "The composer opens for a live session, navigates the timing controls, protects pending input and sends the captured prompt.",
            "status": "tested",
            "flows": [
              "message-compose"
            ],
            "evidence": [
              "msg-terminal",
              "msg-form",
              "msg-paste"
            ],
            "limit": "Terminal evidence uses the Enter-on-Submit fallback. View tests use synthetic messages.",
            "captures": [
              "msg-composer",
              "msg-queued"
            ]
          },
          {
            "id": "feedback",
            "title": "Delivery feedback at 80×24",
            "dimension": "layout",
            "summary": "The notice fits at 80×24, clears after about six seconds or when leaving, and releases its row.",
            "status": "tested",
            "flows": [
              "message-feedback"
            ],
            "evidence": [
              "msg-fit",
              "msg-expiry",
              "msg-exit",
              "msg-feedback-terminal"
            ],
            "limit": "Coordinator tests check viewport height and time boundaries. A fake-agent terminal journey observes the notice and both dismissal paths.",
            "captures": [
              "msg-feedback-visible",
              "msg-feedback-after-navigation",
              "msg-feedback-after-expiry"
            ]
          },
          {
            "id": "one-shot",
            "title": "Send once on a deadline",
            "dimension": "behavior",
            "summary": "Elapsed and local-clock sends reach the queue. Clock adjustments and journal errors are exercised.",
            "status": "tested",
            "flows": [
              "message-deadline"
            ],
            "evidence": [
              "msg-delay",
              "msg-clock",
              "msg-clock-jump",
              "msg-clock-order",
              "msg-journal"
            ],
            "limit": "Tests use controlled time.",
            "captures": []
          },
          {
            "id": "recurring",
            "title": "Preserve recurring definitions and cadence",
            "dimension": "behavior",
            "summary": "Reopened history keeps the next due instant, startup skips missed ticks, and a relaunched session receives a prompt.",
            "status": "tested",
            "flows": [
              "message-recurring"
            ],
            "evidence": [
              "msg-reopen",
              "msg-claim-error",
              "msg-startup",
              "msg-startup-race",
              "msg-terminal"
            ],
            "limit": "Storage reopen and scheduler startup are exercised independently of the terminal relaunch.",
            "captures": [
              "msg-recurring-confirmed"
            ]
          },
          {
            "id": "order",
            "title": "Order dashboard and MCP prompts",
            "dimension": "behavior",
            "summary": "Both arrival orders use the same process turn gate, and direct human delivery works on sessions without MCP.",
            "status": "tested",
            "flows": [
              "message-delivery",
              "send"
            ],
            "evidence": [
              "msg-order",
              "msg-no-mcp"
            ],
            "limit": "Queue tests hold worker execution. The fake agent establishes PTY input.",
            "captures": []
          },
          {
            "id": "cleanup",
            "title": "Delete pending work and close admission",
            "dimension": "behavior",
            "summary": "Session and dashboard deletion remove one-shots and scheduler shutdown rejects confirmation.",
            "status": "tested",
            "flows": [
              "message-cleanup"
            ],
            "evidence": [
              "msg-delete",
              "msg-delete-dashboard",
              "msg-close"
            ],
            "limit": "Uses isolated service and store fixtures.",
            "captures": []
          }
        ]
      },
      {
        "id": "png-puppets",
        "title": "Text and PNG puppet artwork",
        "area": "Puppet sources and cards",
        "summary": "Import .puppet and PNG files, save the artwork choice, and display portraits up to 16×8 terminal cells.",
        "scenarios": [
          {
            "id": "sync",
            "title": "Sync sources with valid and rejected entries",
            "dimension": "behavior",
            "summary": "Valid siblings remain usable when source sync warns.",
            "status": "tested",
            "limit": "Local fixtures and one Linux-specific special-file test.",
            "flows": [
              "png-source-sync"
            ],
            "evidence": [
              "png-limit",
              "png-stem",
              "png-text",
              "png-fifo",
              "png-storage",
              "png-normalize"
            ],
            "captures": []
          },
          {
            "id": "sample",
            "title": "Preserve artwork detail and terminal colors",
            "dimension": "behavior",
            "summary": "Larger artwork is reduced to fit. Smaller images retain their original dimensions and pixel values.",
            "status": "tested",
            "limit": "Synthetic images and a direct ANSI256 writer assertion.",
            "flows": [
              "png-source-sync",
              "png-display-puppet"
            ],
            "evidence": [
              "png-stroke",
              "png-colors",
              "png-no-upscale",
              "png-small-render",
              "png-shape",
              "png-transparent-cells",
              "puppet-raster-viewport"
            ],
            "captures": []
          },
          {
            "id": "save",
            "title": "Select and reopen a saved PNG",
            "dimension": "interaction",
            "summary": "Navigate the selector by keyboard and reopen the saved artwork by ID.",
            "status": "tested",
            "limit": "Single supplied fixture and one editor flow.",
            "flows": [
              "png-select-puppet"
            ],
            "evidence": [
              "png-journey",
              "png-id",
              "png-photo-id",
              "png-boundary"
            ],
            "captures": [
              "png-selector",
              "png-selector-80",
              "png-editor",
              "png-editor-80"
            ]
          },
          {
            "id": "fit",
            "title": "Fit artwork in dashboard and session layouts",
            "dimension": "layout",
            "summary": "The selector, expanded cards, editor photo and session header have independent artwork bounds. A compact editor photo can show a centered 10×5 PNG, and the session header can omit art to keep its contents visible.",
            "status": "tested",
            "limit": "Terminal tests use one synthetic PNG and two terminal sizes. Component assertions cover additional layout sizes and text artwork.",
            "flows": [
              "png-display-puppet"
            ],
            "evidence": [
              "png-journey",
              "png-box-width",
              "puppet-selector-resize",
              "puppet-card-resize",
              "puppet-session-text"
            ],
            "captures": [
              "png-dashboard",
              "png-dashboard-80",
              "png-session",
              "png-session-80"
            ]
          },
          {
            "id": "text-bounds",
            "title": "Import text art up to 16×8 cells",
            "dimension": "behavior",
            "status": "tested",
            "summary": "Import preserves up to eight rows and sixteen display columns, with a byte limit for unusually long grapheme sequences.",
            "flows": [
              "png-source-sync"
            ],
            "evidence": [
              "puppet-text-size",
              "puppet-text-normalize"
            ],
            "limit": "Local fixtures cover oversized input and special characters. The expanded-card assertion covers display separately."
          }
        ]
      }
    ],
    "evidence": [
      {
        "id": "boundary",
        "name": "TestFrontendBoundary",
        "method": "automated",
        "integration": "project",
        "file": "internal/architecture/boundary_test.go",
        "line": 39,
        "endLine": 56,
        "proves": "Checks package direction and reviewed exception sets.",
        "limits": "The checker is static. Runtime behavior has separate evidence.",
        "reviewedHash": "7d5b2dae45b6a152df35434f934a406ff8d571c021100a6313a4ba2f34c99c5f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.575547529Z",
          "scope": "TestFrontendBoundary",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "card-save",
        "name": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/card_editor_test.go",
        "line": 14,
        "endLine": 73,
        "proves": "Checks retained fields and rejection of a stale revision.",
        "limits": "API and repository seam.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.844094125Z",
          "scope": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "card-race",
        "name": "TestEditorConcurrentSavesOnlyOneSucceeds",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/card_editor_test.go",
        "line": 75,
        "endLine": 110,
        "proves": "Only one of two saves with the same revision succeeds.",
        "limits": "Concurrent service updates in a controlled fixture.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.847011856Z",
          "scope": "TestEditorConcurrentSavesOnlyOneSucceeds",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "source-edit",
        "name": "TestSourceIdentityRejectsReorderAndAddressesDuplicates",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/configuration_sources_test.go",
        "line": 15,
        "endLine": 50,
        "proves": "Rejects stale row identity after reorder and addresses duplicate rows.",
        "limits": "Backend source mutation path.",
        "reviewedHash": "c686e3adfee6cc943c8347059046e6fa63d950c1059483a1b558fab85d9100b8",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:35.007940237Z",
          "scope": "TestSourceIdentityRejectsReorderAndAddressesDuplicates",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "conversation",
        "name": "TestSessionContractsRevalidateScopeAndChoice",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/session_actions_internal_test.go",
        "line": 45,
        "endLine": 103,
        "proves": "Checks scoped action revalidation and stale conversation choice handling.",
        "limits": "Controlled backend session fixture.",
        "reviewedHash": "e2870b54ecd260896b9782a8394e38f4a5c45eaa20ac8eb8d091c43fdc74aff7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.964513594Z",
          "scope": "TestSessionContractsRevalidateScopeAndChoice",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-history",
        "name": "TestCenterReportSurvivesBackendReconstruction",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/center_integration_internal_test.go",
        "line": 16,
        "endLine": 72,
        "proves": "Reads a retained report through a reconstructed manager and coordinator.",
        "limits": "Exercises backend/UI seam without rendering a live terminal restart.",
        "reviewedHash": "6f5ad56984d7167bf861bb7b3ff437e1defad2c43b52799d0007756372ac631a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.757773423Z",
          "scope": "TestCenterReportSurvivesBackendReconstruction",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-switch",
        "name": "TestCenterSwitchWhileReadInFlight",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/center_internal_test.go",
        "line": 513,
        "endLine": 534,
        "proves": "Changes selection during a read and checks stale data cannot populate the new center.",
        "limits": "Controlled coordinator timing.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.771346864Z",
          "scope": "TestCenterSwitchWhileReadInFlight",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "pty-detach",
        "name": "TestTerminalPTYDetachAndRestoration",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/terminal/pty_test.go",
        "line": 66,
        "endLine": 145,
        "proves": "Checks resize, legacy and Kitty detach, and equality of terminal state before and after.",
        "limits": "Linux PTY fixture.",
        "reviewedHash": "a4359460934eee6d61f2ffd6dc5b2f4a3b9e340a3b2b7081bbf9484334ff2eb6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.353430172Z",
          "scope": "TestTerminalPTYDetachAndRestoration",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "pty-split",
        "name": "TestInputDecoderSplitDetach",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/terminal/attach_test.go",
        "line": 116,
        "endLine": 131,
        "proves": "Feeds the detach bytes in two reads and checks that only preceding ordinary bytes were forwarded.",
        "limits": "Deterministic decoder test. The full binary run corroborates the behavior.",
        "reviewedHash": "f54b9ca0a25861678b6ec4d5fe79adcd858b18f35ca732426ae3d101cf0d1630",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.151447836Z",
          "scope": "TestInputDecoderSplitDetach",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "missing-attach",
        "name": "TestMissingSessionClosesQueuedAttachment",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/attachment_missing_internal_test.go",
        "line": 47,
        "endLine": 77,
        "proves": "Checks immediate close and rejection after full and sessions-only refresh confirm absence.",
        "limits": "Coordinator fixture with controlled ownership.",
        "reviewedHash": "2f535a287c4801d876f2f175f4bcc6a8b6887075989db8456c4bb5eb92058aba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.577025612Z",
          "scope": "TestMissingSessionClosesQueuedAttachment",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "mcp-scope",
        "name": "TestDashboardScopeOverHTTP",
        "method": "automated",
        "integration": "project",
        "file": "internal/mcp/dashboard_scope_test.go",
        "line": 22,
        "endLine": 228,
        "proves": "Exercises dashboard scope through the MCP server transport.",
        "limits": "Local transport and test identities.",
        "reviewedHash": "9ae8d1dc1a1c03913409bba5ce082e3cd25246c99ecb5330b75f599c31681e66",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.685915157Z",
          "scope": "TestDashboardScopeOverHTTP",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "delete",
        "name": "TestDashboardExecutionProgressSurvivesStatusReadFailure",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/deletion_presentation_internal_test.go",
        "line": 97,
        "endLine": 137,
        "proves": "Checks execution progress stays visible when a subsequent status read fails.",
        "limits": "Coordinator and view fixture.",
        "reviewedHash": "5ce881d26236dad53fe14596642d9e4fb51841d8875f19c7640d83b8b2258bf1",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.715044263Z",
          "scope": "TestDashboardExecutionProgressSurvivesStatusReadFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "tui-codex",
        "name": "TestCodexOfflineWorkspaceAndReports/directory",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "file": "tests/e2e/codex_offline_test.go",
        "proves": "Starts idle Codex and checks directory refresh, resize and retained report text. After restart the report shows the agent card name.",
        "limits": "Linux only. The report is seeded through the real store. Codex receives no model prompts.",
        "reviewedHash": "af38bbc0278ad052b4ce779363938c406c925c0fce9a6be64763912746046b81",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
          "at": "2026-12-06T11:13:13.710756501Z",
          "scope": "Starts idle Codex and checks directory refresh, resize and retained report text. After restart the report shows the agent card name.",
          "revision": "WORKTREE",
          "fingerprint": "ad1dec870ba029bfb2d4a57210441cce23c39fe5e8a45ca0101ff61cf29affcd"
        },
        "line": 20,
        "endLine": 74
      },
      {
        "id": "tui-launch-focus",
        "name": "TestNativeLaunchFocusReturn",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "file": "tests/e2e/launch_focus_test.go",
        "proves": "Checks dashboard focus after detach and reattaches to the same Codex PID.",
        "limits": "Codex starts with a dummy credential and receives no prompt. Execution shown here is from the earlier checkout. This refresh compiled the tagged package and ran the model-free capture check.",
        "reviewedHash": "b3322556b2918002831d1c7c5b35f9616ad746410f268d53a633f8d6ad461edb",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json",
          "at": "2026-12-05T11:25:46.65678873Z",
          "scope": "TestNativeLaunchFocusReturn",
          "revision": "fbe253bc18015f04dd348f68da858c5d99aede8a",
          "fingerprint": "931c29d46edd8cf652ac6893a93c5be55f758279bd8d35fc8238488a2ee6c5e7"
        },
        "line": 28,
        "endLine": 33
      },
      {
        "id": "tui-codex-git",
        "name": "TestCodexOfflineWorkspaceAndReports/git",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "file": "tests/e2e/codex_offline_test.go",
        "proves": "Starts idle Codex and checks the Git empty state, the staged addition after refresh, and exclusion of the untracked sentinel. After restart the report shows the agent card name.",
        "limits": "Linux only. The report is seeded through the real store. Codex receives no model prompts.",
        "reviewedHash": "af38bbc0278ad052b4ce779363938c406c925c0fce9a6be64763912746046b81",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
          "at": "2026-12-06T11:14:32.661251101Z",
          "scope": "Starts idle Codex and checks the Git empty state, the staged addition after refresh, and exclusion of the untracked sentinel. After restart the report shows the agent card name.",
          "revision": "WORKTREE",
          "fingerprint": "ad1dec870ba029bfb2d4a57210441cce23c39fe5e8a45ca0101ff61cf29affcd"
        },
        "line": 20,
        "endLine": 74
      },
      {
        "id": "tui-mcp",
        "name": "TestMCPManagerJourney",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "file": "tests/e2e/mcp_manager_test.go",
        "proves": "Creates, edits and deletes a custom MCP, checks persistence and cancel, and preserves the protected built-in at 80 by 24 cells.",
        "limits": "Registry interaction only. The custom service is never started.",
        "reviewedHash": "ba1ccee4ce79fd4dc5b53cd91740f3383f2d6e2068e189bde4f7e466f3ec3ba5",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
          "at": "2026-12-08T21:43:22.768Z",
          "scope": "TestMCPManagerJourney",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 27,
        "endLine": 113
      },
      {
        "id": "tui-luna",
        "name": "TestNativeAgentJourney",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "file": "tests/e2e/codex_token_usage_test.go",
        "proves": "The 60,000-input-budget run registered a Codex conversation and confirmed the first live progress report and its attribution.",
        "limits": "The first turn consumed 129,209 input tokens (117,376 cached) and 1,013 output tokens. The total input usage check failed before resume or recall. No second prompt was sent. Execution shown here is from the earlier checkout. This refresh compiled the tagged package and ran the model-free capture check.",
        "reviewedHash": "32d2db4028633b144215cd8e07c54073a63aca29dce22d8d0f1c5495728d9292",
        "result": {
          "status": "failed",
          "command": "./tests/e2e/run token-usage",
          "at": "2026-11-18T21:47:36.773848345Z",
          "scope": "The 60,000-input-budget run registered a Codex conversation and confirmed the first live progress report and its attribution.",
          "revision": "WORKTREE",
          "fingerprint": "68189939a8365fc1cb81f7b61d700cffdea80f639bca768fdabd0809d0bd2b6e"
        },
        "line": 37,
        "endLine": 91
      },
      {
        "id": "fresh-initialization-and-partial-root",
        "name": "TestFreshInitializationAndPartialRoot",
        "method": "automated",
        "integration": "project",
        "file": "internal/configstartup/startup_test.go",
        "line": 10,
        "endLine": 30,
        "proves": "Checks that fresh startup validates and that a partial root fails with the missing-marker diagnostic.",
        "limits": "Calls configuration startup directly; does not start the full TUI/MCP composition root.",
        "reviewedHash": "23def849d1afd7463ecca53123cd3035b705f5cd4ef39e1b7a2fc5782fd55c31",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.674942236Z",
          "scope": "TestFreshInitializationAndPartialRoot",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "validate-layout-rejects-invalid-records-without-rewriting",
        "name": "TestValidateLayoutRejectsInvalidRecordsWithoutRewriting",
        "method": "automated",
        "integration": "project",
        "file": "internal/configstartup/validate_test.go",
        "line": 20,
        "endLine": 48,
        "proves": "Validates a known-good fixture before each corrupt session/operation/message/cursor/card record, then checks rejection and exact original bytes.",
        "limits": "Five explicit fixture cases; not arbitrary schema fuzzing.",
        "reviewedHash": "a79b37b8df4a3e2f94e517171046fa8d1f212cd9e52cb5075ac05f7c7789b9ca",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.681226316Z",
          "scope": "TestValidateLayoutRejectsInvalidRecordsWithoutRewriting",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "exclusive-lock",
        "name": "TestExclusiveLock",
        "method": "automated",
        "integration": "project",
        "file": "internal/configstartup/startup_test.go",
        "line": 42,
        "endLine": 64,
        "proves": "A second AcquireLock fails while held and succeeds after Close.",
        "limits": "Same-process lock contention on Linux; no cross-platform or subprocess assertion.",
        "reviewedHash": "23def849d1afd7463ecca53123cd3035b705f5cd4ef39e1b7a2fc5782fd55c31",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.675227806Z",
          "scope": "TestExclusiveLock",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "dashboard-list-creates-named-dashboard",
        "name": "TestDashboardListCreatesNamedDashboard",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_list_test.go",
        "reviewedHash": "2217d2cb2378bd49456d51cb12c352bee8f4033d229fe5297211727dea37c806",
        "proves": "Drives n, rejects empty name, edits name/description and asserts callback values.",
        "limits": "Create-form callback only; no edit-form submission, repository write or selected-ID refresh assertion.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:07.446305873Z",
          "scope": "TestDashboardListCreatesNamedDashboard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 171,
        "endLine": 190
      },
      {
        "id": "dashboard-details-through-service",
        "name": "TestDashboardDetailsThroughService",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/membership_internal_test.go",
        "reviewedHash": "c87969fee4dfc1c9298b4816c20b219dafaa07c8651dde6743035470ae63ce17",
        "proves": "Creates and updates dashboard details, then checks the single returned inventory entry equals the update and retains the created identity.",
        "limits": "Service/repository test; no dashboard-list form key journey.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.865093427Z",
          "scope": "TestDashboardDetailsThroughService",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 348,
        "endLine": 369
      },
      {
        "id": "dashboard-list-shows-deletion-preparation-and-status-errors",
        "name": "TestDashboardListShowsDeletionPreparationAndStatusErrors",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_list_test.go",
        "reviewedHash": "2217d2cb2378bd49456d51cb12c352bee8f4033d229fe5297211727dea37c806",
        "proves": "At three sizes, drives preflight/status keys, feeds multiline/ANSI failure messages and checks visible bounded errors that clear after cancel or successful retry.",
        "limits": "View/message assertions; fake callbacks do not execute the deletion service. Helper assertDashboardDeletionErrorVisible supplies the bounds/sanitization oracle.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:07.436654861Z",
          "scope": "TestDashboardListShowsDeletionPreparationAndStatusErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 28,
        "endLine": 69
      },
      {
        "id": "dashboard-list-bounds-long-deletion-error-when-list-becomes-empty",
        "name": "TestDashboardListBoundsLongDeletionErrorWhenListBecomesEmpty",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_list_test.go",
        "reviewedHash": "2217d2cb2378bd49456d51cb12c352bee8f4033d229fe5297211727dea37c806",
        "proves": "Keeps a long CJK cleanup error visible after the dashboard inventory becomes empty and checks the view stays within 80×21.",
        "limits": "One narrow view state; not a screenshot or actual retry service run.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:07.437736661Z",
          "scope": "TestDashboardListBoundsLongDeletionErrorWhenListBecomesEmpty",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 82,
        "endLine": 94
      },
      {
        "id": "read-dashboard-data-scopes-cards-and-sessions",
        "name": "TestReadDashboardDataScopesCardsAndSessions",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/membership_internal_test.go",
        "proves": "Checks private/shared visibility, consumer edit denial, dashboard-local sessions, stale/foreign deletion confirmation, surviving foreign sessions and switching away from a deleted card.",
        "limits": "Service/repository/manager fixture with cat processes; no keyboard or MCP transport assertions.",
        "reviewedHash": "c87969fee4dfc1c9298b4816c20b219dafaa07c8651dde6743035470ae63ce17",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.862544547Z",
          "scope": "TestReadDashboardDataScopesCardsAndSessions",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 139,
        "endLine": 308
      },
      {
        "id": "scoped-launch-revalidates-changed-card-before-publication",
        "name": "TestScopedLaunchRevalidatesChangedCardBeforePublication",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/membership_internal_test.go",
        "proves": "Blocks copying, changes sharing, then asserts no publication and release of the pending reservation.",
        "limits": "Injected workspace-copy gate; does not simulate every registry mutation.",
        "reviewedHash": "c87969fee4dfc1c9298b4816c20b219dafaa07c8651dde6743035470ae63ce17",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.874727238Z",
          "scope": "TestScopedLaunchRevalidatesChangedCardBeforePublication",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 403,
        "endLine": 458
      },
      {
        "id": "dashboard-scope-over-h-t-t-p",
        "name": "TestDashboardScopeOverHTTP",
        "method": "automated",
        "integration": "project",
        "file": "internal/mcp/dashboard_scope_test.go",
        "line": 22,
        "endLine": 228,
        "reviewedHash": "9ae8d1dc1a1c03913409bba5ce082e3cd25246c99ecb5330b75f599c31681e66",
        "proves": "Authenticates two dashboards over the real Streamable HTTP SDK client, checks peer session discovery excludes caller and foreign sessions.",
        "limits": "Only list_sessions transport scope is asserted here; no external AI client.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.685915157Z",
          "scope": "TestDashboardScopeOverHTTP",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "operation-runner-creates-once-and-replays-request",
        "name": "TestOperationRunnerCreatesOnceAndReplaysRequest",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 164,
        "endLine": 504,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "With real cat sessions, checks deployed controller/registration-only authority, scoped discovery/inspection/create, duplicate concurrent create identity, request conflicts, cross-dashboard denials, lifecycle replay/restart and cancellation.",
        "limits": "In-process service/runner fixture; no TUI or installed native-agent client. Tests the declared finite set of authorization and operation cases.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.441661693Z",
          "scope": "TestOperationRunnerCreatesOnceAndReplaysRequest",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "unauthenticated-discovery-is-denied",
        "name": "TestUnauthenticatedDiscoveryIsDenied",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 150,
        "endLine": 161,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Checks empty credentials cannot list cards/sessions or inspect a target.",
        "limits": "Service rejection assertions without transport status assertions.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.164453297Z",
          "scope": "TestUnauthenticatedDiscoveryIsDenied",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "confirmed-card-deletion-cancels-foreign-pending-launch",
        "name": "TestConfirmedCardDeletionCancelsForeignPendingLaunch",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/membership_internal_test.go",
        "proves": "Asserts foreign pending impact, required confirmation, cancelled launch and no published session.",
        "limits": "Controlled copier and service entry points; no confirmation-modal rendering.",
        "reviewedHash": "c87969fee4dfc1c9298b4816c20b219dafaa07c8651dde6743035470ae63ce17",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.881440658Z",
          "scope": "TestConfirmedCardDeletionCancelsForeignPendingLaunch",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 461,
        "endLine": 501
      },
      {
        "id": "dashboard-cascade-resumes-after-restart",
        "name": "TestDashboardCascadeResumesAfterRestart",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/dashboard_deletion_internal_test.go",
        "line": 166,
        "endLine": 218,
        "proves": "Persists deleting intent, checks admission denial, rebuilds manager/service, removes owned session while preserving the foreign session and permits idempotent retry.",
        "limits": "In-process restart against real files; no OS kill/power-loss simulation.",
        "reviewedHash": "dc5ee65b18a9fe15601712974cc5a67724b4bd355b5e65b6fe6079eb5d062ef7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.661599705Z",
          "scope": "TestDashboardCascadeResumesAfterRestart",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "card-deletion-retries-pending-workspace-cleanup-after-restart",
        "name": "TestCardDeletionRetriesPendingWorkspaceCleanupAfterRestart",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/card_cleanup_internal_test.go",
        "reviewedHash": "b52f2d3dd2585929ba9f1192713254a8539d9ecb307988d26e7abb7ea592589e",
        "proves": "Blocks a foreign pending copy, edits the card workspace, checks failed cleanup persists the original exact paths/error in a tombstone, then restarts and retries cleanup without removing a foreign session.",
        "limits": "Permission-based non-root filesystem fixture; in-process restart, not hard OS termination.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.826216475Z",
          "scope": "TestCardDeletionRetriesPendingWorkspaceCleanupAfterRestart",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 17,
        "endLine": 168
      },
      {
        "id": "multi-dashboard-discards-stale-results-and-preserves-views",
        "name": "TestMultiDashboardDiscardsStaleResultsAndPreservesViews",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/multi_dashboard_internal_test.go",
        "proves": "Checks that foreign sessions cannot take over the center, stale settings navigation, refresh and attach cannot cross dashboard scope, and returning restores the original view.",
        "limits": "Drives coordinator messages directly with real local cat sessions; not an end-to-end terminal journey.",
        "reviewedHash": "c90628f27e691c7c0b4aefbdeaaf4e4a0c2e774835ae9246bd541724a0927368",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.892090369Z",
          "scope": "TestMultiDashboardDiscardsStaleResultsAndPreservesViews",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 20,
        "endLine": 111
      },
      {
        "id": "maybe-refresh-config-skips-unchanged-registry",
        "name": "TestMaybeRefreshConfigSkipsUnchangedRegistry",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/refresh_cadence_internal_test.go",
        "proves": "Counts ListIDCards calls and asserts an unchanged fingerprint produces no additional registry read.",
        "limits": "Counting repository fixture; does not establish every filesystem timestamp boundary.",
        "reviewedHash": "afde45f722205d5aefb659b9755f98ae98b0d562fd12fc339b266aef4d0be0df",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.89770968Z",
          "scope": "TestMaybeRefreshConfigSkipsUnchangedRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 67,
        "endLine": 94
      },
      {
        "id": "coordinator-too-small-screen-is-exact",
        "name": "TestCoordinatorTooSmallScreenIsExact",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/size_guard_test.go",
        "line": 26,
        "endLine": 45,
        "proves": "Sweeps widths 1–85 and heights 1–27; checks exact notice rectangle below 80×24 and notice removal at supported sizes.",
        "limits": "String/cell layout assertions; no emulator font or image comparison.",
        "reviewedHash": "0801b02c0bbba2fc83c94692410ff7ad170275438ea78e8a12e56f587f220950",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.215054118Z",
          "scope": "TestCoordinatorTooSmallScreenIsExact",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "coordinator-drops-keys-when-too-small",
        "name": "TestCoordinatorDropsKeysWhenTooSmall",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/size_guard_test.go",
        "line": 54,
        "endLine": 69,
        "proves": "Checks that n, Enter, Tab, Backspace and c return no commands and do not change the active view at three undersized dimensions.",
        "limits": "Selected keys and sizes only; paste is not asserted here.",
        "reviewedHash": "0801b02c0bbba2fc83c94692410ff7ad170275438ea78e8a12e56f587f220950",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.240975552Z",
          "scope": "TestCoordinatorDropsKeysWhenTooSmall",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "dashboard-list-requires-explicit-quit",
        "name": "TestDashboardListRequiresExplicitQuit",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/dashboard_list_keys_test.go",
        "line": 11,
        "endLine": 44,
        "proves": "Checks repeated Esc/Ctrl+C keep the dashboard list open at normal and small sizes and q returns QuitMsg.",
        "limits": "Coordinator-level input assertions; no physical terminal signal delivery.",
        "reviewedHash": "bf4a7614f4eabbcc3f4871f1baa0fb1bceaa11a211b6a1af3dc8e25c11a552ec",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.67385724Z",
          "scope": "TestDashboardListRequiresExplicitQuit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "card-editor-preserves-unmanaged-fields",
        "name": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/card_editor_test.go",
        "proves": "Saves a name-only draft through the editor service, compares every other persisted field apart from UpdatedAt, and rejects a stale revision.",
        "limits": "Service and repository assertions. The UI draft is covered separately.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.844094125Z",
          "scope": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 14,
        "endLine": 73
      },
      {
        "id": "dashboard-control-card-editor-toggle-round-trip",
        "name": "TestDashboardControlCardEditorToggleRoundTrip",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_test.go",
        "proves": "Prior assessment: Focuses the control row, toggles off/on and checks Card().DashboardControl.",
        "limits": "Does not prove deployed activation authority or MCP permission changes. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.190020714Z",
          "scope": "TestDashboardControlCardEditorToggleRoundTrip",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 121,
        "endLine": 136,
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2"
      },
      {
        "id": "card-editor-focused-field-always-visible",
        "name": "TestCardEditorFocusedFieldAlwaysVisible",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "line": 272,
        "endLine": 295,
        "proves": "Checks that focus remains visible at the minimum size with optional sections on and off and with empty and large inventories.",
        "limits": "Rendered Go view and key messages. No pixel comparison or agent launch.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:56.892238514Z",
          "scope": "TestCardEditorFocusedFieldAlwaysVisible",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "selected-only-skill-cursor-normalizes-after-registry-refresh",
        "name": "TestSelectedOnlySkillCursorNormalizesAfterRegistryRefresh",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_test.go",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "proves": "Enables selected-only directly, removes a selected skill during registry refresh, checks cursor normalization to A and that Space toggles A.",
        "limits": "Does not send Ctrl+S or assert header indicator, search intersection or re-enabling all items.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.192863455Z",
          "scope": "TestSelectedOnlySkillCursorNormalizesAfterRegistryRefresh",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 138,
        "endLine": 158
      },
      {
        "id": "temporary-workspace-space-save",
        "name": "TestTemporaryWorkspaceSpaceAndSave",
        "method": "automated",
        "integration": "project",
        "kind": "unit",
        "file": "internal/ui/views/card_editor_test.go",
        "proves": "Starts with each temporary-workspace setting, toggles it with Space, and checks the saved draft materializes to the expected card.",
        "limits": "Card editor model/key/callback boundary; no terminal screenshot or repository write.",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.236553313Z",
          "scope": "TestTemporaryWorkspaceSpaceAndSave",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 581,
        "endLine": 618
      },
      {
        "id": "ctrl-x-clears-only-sub-workspace-selection",
        "name": "TestCtrlXClearsOnlySubWorkspaceSelection",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_test.go",
        "proves": "Checks Ctrl+X clears selected/missing IDs, preserves all other card fields and focus, invokes no save/cancel, shows the hint and ignores plain x.",
        "limits": "In-memory editor; filesystem copies and registry writes are outside this test.",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.194581355Z",
          "scope": "TestCtrlXClearsOnlySubWorkspaceSelection",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 160,
        "endLine": 211
      },
      {
        "id": "sub-workspace-picker-multiple-unresolved-and-main-modes",
        "name": "TestSubWorkspacePickerMultipleUnresolvedAndMainModes",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/workspace_picker_test.go",
        "reviewedHash": "2b3e2e4efc955282f3e19101aa8d0a0576dd8a48c9488d80067e56e1cab7c9b2",
        "proves": "Drives the sub-picker through missing selection repair, search, provisional toggles, cancel, confirmation of two IDs, main-picker mode reset and saving both sub IDs.",
        "limits": "In-memory form/view sequence; does not copy sub-workspace files or persist the card repository.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.360604948Z",
          "scope": "TestSubWorkspacePickerMultipleUnresolvedAndMainModes",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 77,
        "endLine": 129
      },
      {
        "id": "sub-workspace-new-selection-survives-registry-refresh",
        "name": "TestSubWorkspaceNewSelectionSurvivesRegistryRefresh",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/workspace_picker_test.go",
        "reviewedHash": "2b3e2e4efc955282f3e19101aa8d0a0576dd8a48c9488d80067e56e1cab7c9b2",
        "proves": "Checks a newly selected workspace remains visible as missing after refresh, cancel does not commit, explicit missing-row deselection works, and confirming a missing checked ID retains it.",
        "limits": "View/registry-message fixture, not concurrent disk registry scanning.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.368528619Z",
          "scope": "TestSubWorkspaceNewSelectionSurvivesRegistryRefresh",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 131,
        "endLine": 178
      },
      {
        "id": "save-simple-source-surfaces-sync-failure",
        "name": "TestSaveSimpleSourceSurfacesSyncFailure",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/source_sync_warning_test.go",
        "proves": "Prior assessment: Checks emitted sync error, refresh request and durable saved source path despite failed scanning.",
        "limits": "One missing skill-source path through callbacks; no full source-manager UI journey. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.330553338Z",
          "scope": "TestSaveSimpleSourceSurfacesSyncFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 13,
        "endLine": 28,
        "reviewedHash": "9589c78d193033a3ac63d7408e2bb7f415dc38e55b2263bbc4319d3984232ea6"
      },
      {
        "id": "workspace-source-i-d-assigned-and-preserved-on-edit",
        "name": "TestWorkspaceSourceIDAssignedAndPreservedOnEdit",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/source_save_test.go",
        "proves": "Prior assessment: Executes source save/edit callbacks, then checks a nonempty repository-assigned ID survives a change of IsRoot.",
        "limits": "Does not drive Ctrl+E, the source form or navigation back to an unsaved card. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.326030568Z",
          "scope": "TestWorkspaceSourceIDAssignedAndPreservedOnEdit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 67,
        "endLine": 98,
        "reviewedHash": "c48d3ee8f0fe52cdf7e8d02622215662b3eb2a1af2f3218ceb6ddc2b244e5955"
      },
      {
        "id": "save-workspace-source-aborts-on-malformed-registry",
        "name": "TestSourceMutationAbortsOnMalformedRegistry",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/source_save_test.go",
        "reviewedHash": "c48d3ee8f0fe52cdf7e8d02622215662b3eb2a1af2f3218ceb6ddc2b244e5955",
        "proves": "The workspace create case uses the source manager callback and checks a failed result and unchanged malformed YAML.",
        "limits": "Coordinator callback and repository fixture. It does not assert the displayed error.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.321224177Z",
          "scope": "TestSourceMutationAbortsOnMalformedRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 15,
        "endLine": 65
      },
      {
        "id": "delete-workspace-source-aborts-on-malformed-registry",
        "name": "TestSourceMutationAbortsOnMalformedRegistry",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/source_save_test.go",
        "reviewedHash": "c48d3ee8f0fe52cdf7e8d02622215662b3eb2a1af2f3218ceb6ddc2b244e5955",
        "proves": "The workspace delete case uses a valid source identity and checks a failed result and unchanged malformed YAML.",
        "limits": "Coordinator callback and repository fixture. It does not assert the displayed error.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.321224177Z",
          "scope": "TestSourceMutationAbortsOnMalformedRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 15,
        "endLine": 65
      },
      {
        "id": "source-list-key-crud",
        "name": "TestSourceListIntegration_CRUD",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/components/source_list_integration_test.go",
        "proves": "Prior assessment: Drives new/edit/save/delete keys, checks store/display equality, form/list transitions, callback counts, and automatic refresh/reload after successful callbacks.",
        "limits": "In-memory source store; does not establish filesystem persistence. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:55.859574183Z",
          "scope": "TestSourceListIntegration_CRUD",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 15,
        "endLine": 78,
        "reviewedHash": "abe30a2674b1ce1513b7474683429faeea778bf3dc556abbc54ea064eabb4012"
      },
      {
        "id": "source-list-delete-error",
        "name": "TestSourceList_HandleDelete_CallbackError",
        "method": "automated",
        "integration": "project",
        "kind": "unit",
        "file": "internal/ui/components/source_list_test.go",
        "proves": "Drives delete on index 1; checks callback invocation, nil returned command, unchanged cursor/items, and zero refresh/reload calls on synchronous callback failure.",
        "limits": "Component error contract; the callback owns error reporting.",
        "reviewedHash": "9f7c6ae7caf62037b2131c47e7e669a9b1d520fe3f68193add2229f5bee5cf8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:55.860064063Z",
          "scope": "TestSourceList_HandleDelete_CallbackError",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 285,
        "endLine": 307
      },
      {
        "id": "source-manager-delete-error",
        "name": "TestSourceManager_Delete",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/views/source_manager_test.go",
        "proves": "Prior assessment: Drives deletion through SourceManager.Update, checks selected index, returned asynchronous ErrorMsg and preserved items after reload.",
        "limits": "Callback fixture emits the asynchronous error; repository failure coverage is separate. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.349142906Z",
          "scope": "TestSourceManager_Delete",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 117,
        "endLine": 148,
        "reviewedHash": "dab04e3cab7acc5a0f755a56a12e1aceb9d859578f45dac6f58d8ce832cc0eb9"
      },
      {
        "id": "source-refresh-destination",
        "name": "TestSourceManagementFlow",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/integration_test.go",
        "proves": "Prior assessment: Navigates to source management, changes persisted sources, delivers refresh results and checks actual list additions/removals.",
        "limits": "Coordinator/repository integration; does not cover the unsaved editor Ctrl+E return journey. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.765443146Z",
          "scope": "TestSourceManagementFlow",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 214,
        "endLine": 254,
        "reviewedHash": "b490df4ae553b790329f3356c2a722efae0de8f9e8c9dd01b0b0163d12b0b91e"
      },
      {
        "id": "card-refresh-destination",
        "name": "TestCoordinatorDataPropagation",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/integration_test.go",
        "proves": "Checks an initially empty dashboard then verifies refreshed cards and changed names in the actual destination view.",
        "limits": "Coordinator/repository integration, not every capability registry.",
        "reviewedHash": "b490df4ae553b790329f3356c2a722efae0de8f9e8c9dd01b0b0163d12b0b91e",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.820960526Z",
          "scope": "TestCoordinatorDataPropagation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 500,
        "endLine": 537
      },
      {
        "id": "isolated-registry-corruption",
        "name": "TestValidateCardRegistryIntegrity",
        "method": "automated",
        "integration": "project",
        "kind": "unit",
        "file": "internal/config/refactor_test.go",
        "proves": "Each skills/personas/MCP corruption case starts from a passing repository and requires the failing registry filename.",
        "limits": "Malformed YAML paths; not arbitrary registry semantic corruption.",
        "line": 208,
        "endLine": 225,
        "reviewedHash": "9b01386e6b4ab1b5aa57181b11235d30eb05c52cfc559c5a4c7465b87e767786",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.4182827Z",
          "scope": "TestValidateCardRegistryIntegrity",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "blank-canvas-representation",
        "name": "TestCanvasCreation",
        "method": "automated",
        "integration": "project",
        "kind": "unit",
        "file": "internal/ascii/canvas_test.go",
        "proves": "Checks the exact five blank rows of ten cells consumed by the renderer.",
        "limits": "ASCII constructor representation only.",
        "line": 10,
        "endLine": 16,
        "reviewedHash": "677d53291a799c08ed87d7b4b950f840f3254ccbbe4df7702c7f11587deb17f4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.979078084Z",
          "scope": "TestCanvasCreation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-view_-save-in-edit-mode",
        "name": "TestSettingsView_SaveInEditMode",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/settings_test.go",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "proves": "Checks Enter calls OnSave with the edited IDE command and returns the view to display mode.",
        "limits": "In-memory callback payload only; does not execute the asynchronous repository save.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.343116414Z",
          "scope": "TestSettingsView_SaveInEditMode",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 57,
        "endLine": 79
      },
      {
        "id": "settings-view_-terminal-command-focus-save-and-cancel",
        "name": "TestSettingsView_TerminalCommandFocusSaveAndCancel",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/settings_test.go",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "proves": "Checks Tab/Shift+Tab preserve separate command text, Enter trims/saves both fields, and Esc restores both saved inputs after further edits.",
        "limits": "View model callback boundary only; no YAML write.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.343450035Z",
          "scope": "TestSettingsView_TerminalCommandFocusSaveAndCancel",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 137,
        "endLine": 164
      },
      {
        "id": "settings-view_-toggle-rows",
        "name": "TestSettingsView_ToggleRows",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/settings_test.go",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "proves": "Tab focuses the two visibility toggles, Space changes them, and settings values reflect the changes.",
        "limits": "Does not execute coordinator persistence or check every focus wrap boundary.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.343142365Z",
          "scope": "TestSettingsView_ToggleRows",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 81,
        "endLine": 102
      },
      {
        "id": "app-settings-persistence",
        "name": "TestAppSettingsPersistence",
        "method": "automated",
        "integration": "project",
        "file": "internal/config/app_settings_test.go",
        "line": 13,
        "endLine": 48,
        "reviewedHash": "c592744c5bf639742840eff42c89f67ca9d7280245e9bfdfa11301f3914c272d",
        "proves": "Checks default command/visibility settings, saves independent IDE/terminal commands and visibility options, then reads back exact AppSettings equality.",
        "limits": "Repository Save/Get against the same repository instance; no real app restart or coordinated navigation assertion.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.362294617Z",
          "scope": "TestAppSettingsPersistence",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "terminal-launch-through-dashboard",
        "name": "TestTerminalLaunchThroughDashboard",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/terminal_launch_test.go",
        "proves": "Prior assessment: Drives Tab/t through coordinator and executes the command; child record must contain the actual temporary WorkingDir in cwd/args and differ from OriginalDir.",
        "limits": "Real local helper process rather than a graphical terminal emulator; one configured launch shape. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.355724553Z",
          "scope": "TestTerminalLaunchThroughDashboard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 43,
        "endLine": 128,
        "reviewedHash": "11ed32829b9c5f700df27e68c01df713331f23f9f039ed02d0c65260f318dc7f"
      },
      {
        "id": "settings-save-failure-visible",
        "name": "TestSettingsSaveFailureRemainsVisible",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/settings_error_test.go",
        "proves": "Edits settings through coordinator Update, executes the real save callback command, delivers SettingsSavedMsg, and checks the visible error, retained view/edit and unchanged persisted settings.",
        "limits": "Repository wrapper injects save failure; successful save/editor-refresh composition remains separately partial.",
        "line": 27,
        "endLine": 73,
        "reviewedHash": "81bb1da189891e07b7e291451c878bfd68d116805f8f04aa6691a88193a7586c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:50.228021299Z",
          "scope": "TestSettingsSaveFailureRemainsVisible",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-view_-long-commands-stay-within-size",
        "name": "TestSettingsView_LongCommandsStayWithinSize",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/settings_test.go",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "proves": "For display/edit mode at 80×20 and 120×36, checks rows/display widths, no injected ANSI/newline text, retained controls and edit cancel help.",
        "limits": "String/cell assertions rather than terminal screenshots; helper assertSettingsFits is at settings_test.go:181.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.347585345Z",
          "scope": "TestSettingsView_LongCommandsStayWithinSize",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 166,
        "endLine": 176
      },
      {
        "id": "m-c-p-form-round-trips-every-field",
        "name": "TestMCPFormRoundTripsEveryField",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/mcp_form_test.go",
        "proves": "Prior assessment: Presses Enter and asserts one save with exact ID/name/command/args/CWD/URL/env/headers, including an argument containing a comma.",
        "limits": "Callback payload only; does not connect to that server or persist the configuration. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:07.481007179Z",
          "scope": "TestMCPFormRoundTripsEveryField",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 148,
        "endLine": 199,
        "reviewedHash": "884c4191a244bb71a3202b4d43c304bccade81bc5672258073b8d99883ea845c"
      },
      {
        "id": "dashboard_-launch-terminal-routing",
        "name": "TestDashboard_LaunchTerminalRouting",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_test.go",
        "proves": "Prior assessment: Checks the terminal callback receives the selected session for running/waiting/terminated states, ignores no-selection/search/nil callback cases, and checks o selects the expected IDE session.",
        "limits": "View callback assertions only; no command execution or external UI. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.756043295Z",
          "scope": "TestDashboard_LaunchTerminalRouting",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 493,
        "endLine": 541,
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af"
      },
      {
        "id": "launch-workspace-command-executes-in-workspace",
        "name": "TestLaunchWorkspaceCommandExecutesInWorkspace",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/ide_launcher_test.go",
        "line": 69,
        "endLine": 78,
        "reviewedHash": "77686722e24693b846bff6f8047659d01ba9757df42d8e0fed047c940f32849f",
        "proves": "The helper runWorkspaceLauncherCase starts a real child and asserts absolute cwd, exact placeholder multiplicity, quoted paths with spaces and preservation of ordinary arguments.",
        "limits": "Assertions reside in runWorkspaceLauncherCase at internal/session/ide_launcher_test.go:80, called by this table-driven test. Uses the test executable, not an IDE GUI.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.733703883Z",
          "scope": "TestLaunchWorkspaceCommandExecutesInWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "terminal-launch-reports-configuration-and-lookup-errors",
        "name": "TestTerminalLaunchReportsConfigurationAndLookupErrors",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/terminal_launch_test.go",
        "proves": "Prior assessment: Checks missing/foreign scope, missing IDE/terminal commands, failed executable and absent workspace; feeds spawn failure back and asserts the coordinator banner is set.",
        "limits": "Most cases invoke callbacks directly. The banner assertion establishes error presence, not its full displayed text. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:51.365805445Z",
          "scope": "TestTerminalLaunchReportsConfigurationAndLookupErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 164,
        "endLine": 258,
        "reviewedHash": "11ed32829b9c5f700df27e68c01df713331f23f9f039ed02d0c65260f318dc7f"
      },
      {
        "id": "launch-workspace-command-errors",
        "name": "TestLaunchWorkspaceCommandErrors",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/ide_launcher_test.go",
        "line": 155,
        "endLine": 171,
        "reviewedHash": "77686722e24693b846bff6f8047659d01ba9757df42d8e0fed047c940f32849f",
        "proves": "Checks unconfigured/whitespace command, empty/missing workspace path and missing executable return the expected sentinels or an error.",
        "limits": "Shared launcher API tests, not every caller-specific banner or concurrent filesystem change.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.733950823Z",
          "scope": "TestLaunchWorkspaceCommandErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "conversation-choice-requires-explicit-compatible-choice",
        "name": "TestConversationChoiceRequiresExplicitCompatibleChoice",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/conversation_choice_test.go",
        "proves": "Prior assessment: Checks a matching Claude binding is submitted and a selected Codex binding cannot be submitted to the Claude activation.",
        "limits": "Picker callback boundary; native CLI resume is outside scope. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.237296533Z",
          "scope": "TestConversationChoiceRequiresExplicitCompatibleChoice",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 16,
        "endLine": 46,
        "reviewedHash": "25b6007a9cf9c40c53533ee110c55be6998e8805429d0566031858bc55dc2091"
      },
      {
        "id": "activation-published-before-startup-delay",
        "name": "TestActivationPublishedBeforeStartupDelay",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/startup_integration_test.go",
        "line": 56,
        "endLine": 107,
        "reviewedHash": "ebe24d8ac73e34a1ee6e5850f065cde6aabce764f1a9b19ab9123a0f52572c60",
        "proves": "A controlled clock confirms the session is published in the starting phase and becomes active after the timer.",
        "limits": "Simulated child and controlled clock.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:45.593339266Z",
          "scope": "TestActivationPublishedBeforeStartupDelay",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "startup-admission-and-registration-are-independent",
        "name": "TestStartupAdmissionAndRegistrationAreIndependent",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/startup_boundary_test.go",
        "line": 73,
        "endLine": 113,
        "reviewedHash": "d45a7c426f6cc5146d599ef0de532250f821904149f365d147b78f5dc2666c66",
        "proves": "Registers a conversation during starting, checks early delivery rejection, then advances the controlled startup timer and verifies admission becomes available.",
        "limits": "Controlled clock/manager fixture, not native CLI processing.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.897094742Z",
          "scope": "TestStartupAdmissionAndRegistrationAreIndependent",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "inspection-conversion-preserves-activation-snapshot",
        "name": "TestInspectionConversionPreservesActivationSnapshot",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/inspection_runtime_test.go",
        "line": 11,
        "endLine": 39,
        "reviewedHash": "6df6907a9f82ded9c9630b78044cc58fe22938ac554baadb19ec322a3efaa60a",
        "proves": "Checks inspection copies activation/startup/delivery fields, serialized historical effects stay unchanged after source snapshot mutation and old data does not fabricate runtime fields.",
        "limits": "Pure conversion/serialization test, separate from transport.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.791477643Z",
          "scope": "TestInspectionConversionPreservesActivationSnapshot",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "dashboard-launch-persisted",
        "name": "TestFullSessionLaunchFlow",
        "method": "automated",
        "integration": "project",
        "kind": "integration",
        "file": "internal/ui/integration_test.go",
        "proves": "Prior assessment: Drives dashboard Enter, executes launch commands, verifies a running process and reads the persisted session/card/dashboard/workspace identity.",
        "limits": "Real local cat process; no native-agent task execution or raw-terminal attachment. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.751007464Z",
          "scope": "TestFullSessionLaunchFlow",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 23,
        "endLine": 151,
        "reviewedHash": "b490df4ae553b790329f3356c2a722efae0de8f9e8c9dd01b0b0163d12b0b91e"
      },
      {
        "id": "activation-rejects-unavailable-saved-workspace",
        "name": "TestActivationRejectsUnavailableSavedWorkspace",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/workspace_validation_test.go",
        "line": 27,
        "endLine": 116,
        "proves": "For relaunch/switch and original/temporary paths, checks missing/file errors, no extra Spawn, preserved session identity/content, and successful single-spawn retry after restoring the directory.",
        "limits": "Controlled driver counts and filesystem fixtures; no real Codex/Claude execution.",
        "reviewedHash": "e484a44ee3d38d1551068285e2471f861dd497b11af4cc4503256e6e81574550",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.655385007Z",
          "scope": "TestActivationRejectsUnavailableSavedWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "read-sub-workspace-descriptors-does-not-prepare-workspace",
        "name": "TestReadSubWorkspaceDescriptorsDoesNotPrepareWorkspace",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/sub_workspaces_inspection_test.go",
        "line": 11,
        "endLine": 40,
        "proves": "Checks descriptor identity/path, absence of a newly created tmp directory and unavailable status for corrupt manifests.",
        "limits": "Read-only helper only; copy collision and multi-selection journeys remain separate.",
        "reviewedHash": "47b304b52e9a80c1587c84b7b469e5cab9c4696c3769199011887bbdeda0c3a7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:45.608021876Z",
          "scope": "TestReadSubWorkspaceDescriptorsDoesNotPrepareWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "relaunch-refreshes-only-kankuro-m-c-p-after-restart",
        "name": "TestRelaunchRefreshesOnlyKankuroMCPAfterRestart",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/relaunch_mcp_test.go",
        "line": 16,
        "endLine": 91,
        "proves": "Checks invalid config blocks relaunch without rewriting, then preserves instructions/custom server/metadata, rotates token, revokes the old credential and uses the new endpoint.",
        "limits": "Local files and cat process across in-process restart; no native CLI MCP handshake.",
        "reviewedHash": "d6d0f89ec7ac16c4c2395b51aeae0d31ba9bcab099c7395fd6806a03cc127526",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.413914894Z",
          "scope": "TestRelaunchRefreshesOnlyKankuroMCPAfterRestart",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "trust-invalid-configuration-preserved",
        "name": "TestTrustInvalidConfigurationPreserved",
        "method": "automated",
        "integration": "project",
        "file": "internal/driver/trust_test.go",
        "line": 86,
        "endLine": 113,
        "proves": "Checks PrepareWorkspace errors and byte-identical original configuration for Codex TOML, Claude JSON and a wrong-typed projects field.",
        "limits": "Isolated HOME; no installed native CLI trust acceptance.",
        "reviewedHash": "d1a5ed896258386c5b04c0ece48d45d2f51d841ee714a7047492940c9e8126eb",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.425893261Z",
          "scope": "TestTrustInvalidConfigurationPreserved",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "resolve-capabilities-adds-m-c-p-access-skill-only-when-kankuro-m-c-p-selected",
        "name": "TestResolveCapabilitiesAddsMCPAccessSkillOnlyWhenKankuroMCPSelected",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1245,
        "endLine": 1274,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Checks mcp-cli is absent without Kankuro MCP, both protocol skills appear once with Kankuro selection and explicit mcp-cli selection does not duplicate either.",
        "limits": "Tests capability selection, not instruction following by an AI agent.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.774657353Z",
          "scope": "TestResolveCapabilitiesAddsMCPAccessSkillOnlyWhenKankuroMCPSelected",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "embedded-m-c-p-c-l-i-skill-deploys-through-config",
        "name": "TestEmbeddedMCPCLISkillDeploysThroughConfig",
        "method": "automated",
        "integration": "project",
        "file": "main_test.go",
        "line": 13,
        "endLine": 40,
        "reviewedHash": "a7d91caf10f7521dc017c9a9317d878331cf2ebe5dfdc853fea56bbe5ec70b5a",
        "proves": "Checks embedded mcp-cli bytes/metadata and exact deployed SKILL.md bytes through the real driver deployment.",
        "limits": "Uses builtin lookup only as fixture setup for the live deployment path; does not establish any runtime need for that lookup helper. The recorded execution is historical.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-06T11:14:15.591548+00:00",
          "scope": "TestEmbeddedMCPCLISkillDeploysThroughConfig",
          "revision": "WORKTREE",
          "fingerprint": "ad1dec870ba029bfb2d4a57210441cce23c39fe5e8a45ca0101ff61cf29affcd"
        }
      },
      {
        "id": "embedded-kankuro-puppet-skill-deploys-through-config",
        "name": "TestEmbeddedKankuroPuppetSkillDeploysThroughConfig",
        "method": "automated",
        "integration": "project",
        "file": "main_test.go",
        "line": 42,
        "endLine": 60,
        "reviewedHash": "a7d91caf10f7521dc017c9a9317d878331cf2ebe5dfdc853fea56bbe5ec70b5a",
        "proves": "Checks canonical embedded puppet skill metadata and byte-identical driver deployment to the expected skill folder.",
        "limits": "File deployment only; no evidence that an installed CLI reads or follows the skill. The recorded execution is historical.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-06T11:14:15.591548+00:00",
          "scope": "TestEmbeddedKankuroPuppetSkillDeploysThroughConfig",
          "revision": "WORKTREE",
          "fingerprint": "ad1dec870ba029bfb2d4a57210441cce23c39fe5e8a45ca0101ff61cf29affcd"
        }
      },
      {
        "id": "session-attach-replay",
        "name": "TestSessionAttachReplay",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/attach_test.go",
        "line": 11,
        "endLine": 50,
        "reviewedHash": "50a58baf339a4b8439246f3d2e98a6ec453af1063d2a190efd536e99adb6a4f4",
        "proves": "Writes hello through a real cat attachment, closes it, reattaches and asserts exact replayed scrollback.",
        "limits": "Manager handles only; does not run attachExec raw terminal mode, Ctrl+K or resize synchronization.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.088702074Z",
          "scope": "TestSessionAttachReplay",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "service-remove-session-delegates-guards-cleanup-and-manager-errors",
        "name": "TestServiceRemoveSessionDelegatesGuardsCleanupAndManagerErrors",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1727,
        "endLine": 1787,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Rejects removal of a running session, removes a stopped temporary workspace, propagates session-record cleanup failure and closed-manager activation error.",
        "limits": "Service/manager and real filesystem fixture; not the dashboard confirmation key sequence.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.912902672Z",
          "scope": "TestServiceRemoveSessionDelegatesGuardsCleanupAndManagerErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "session-launcher-waits-for-name-result-and-allows-retry",
        "name": "TestSessionLauncherWaitsForNameResultAndAllowsRetry",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "proves": "Prior assessment: Checks name submission starts once, duplicate Enter is suppressed while pending, an error is shown and another Enter can retry.",
        "limits": "In-memory naming callback/result boundary; not a persisted service rename. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.31494494Z",
          "scope": "TestSessionLauncherWaitsForNameResultAndAllowsRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 136,
        "endLine": 161,
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b"
      },
      {
        "id": "set-name-propagates-persist-failure",
        "name": "TestSetNamePropagatesPersistFailure",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/lifecycle_test.go",
        "line": 414,
        "endLine": 452,
        "reviewedHash": "3262855edafbc0b772bdba56425527bb5ea140798949716ae58277820b6f47ff",
        "proves": "Makes the session-record directory unwritable and asserts the checked name operation propagates its persistence error.",
        "limits": "Permission-based test skips as root; manager fixture is not the complete UI rename path.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:41.936035005Z",
          "scope": "TestSetNamePropagatesPersistFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "rename-rename-restart",
        "name": "TestCoordinator_DashboardRenameRefreshesWithoutAttachAndSurvivesRestart",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/coordinator_test.go",
        "proves": "Prior assessment: Real cat session renamed through coordinator input, service and disk; returned command only refreshes; selected dashboard name updates, view stays put, process PID/activation identity are retained; fresh repository/manager/coordinator reloads the saved name.",
        "limits": "Ordinary Go integration test using a local cat PTY; does not drive a native AI CLI or real terminal renderer. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.436283527Z",
          "scope": "TestCoordinator_DashboardRenameRefreshesWithoutAttachAndSurvivesRestart",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 127,
        "endLine": 189,
        "reviewedHash": "83e747f2a8fc41eb74b90f99a8b0b06065d0efc551a48c2fb4d766604d86055c"
      },
      {
        "id": "rename-cancel-draft",
        "name": "TestDashboard_RenameSessionDiscardsDraftWithoutSaving",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_test.go",
        "proves": "Esc, dashboard changes and generation changes close an edited draft without saving or changing the session name. Reopening starts from the original name and submits once.",
        "limits": "View-level callback spy; no native terminal key decoding or persistence is involved.",
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.753348454Z",
          "scope": "TestDashboard_RenameSessionDiscardsDraftWithoutSaving",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 438,
        "endLine": 442
      },
      {
        "id": "messaging-operations-pin-activations-and-persist-explicit-reports",
        "name": "TestMessagingOperationsPinActivationsAndPersistExplicitReports",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1837,
        "endLine": 1954,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Checks target activation inspection, submitted send result, stable replay identity, changed-text conflict, stored text, worker report permission and removal of history on recipient deletion.",
        "limits": "Local service/PTY fixtures; submission is byte evidence, not an agent acknowledgment or processing proof.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.955366834Z",
          "scope": "TestMessagingOperationsPinActivationsAndPersistExplicitReports",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "final-journal-write-failure-returns-outcome-and-recovers-interrupted",
        "name": "TestFinalJournalWriteFailureReturnsOutcomeAndRecoversInterrupted",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 507,
        "endLine": 584,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Injects failure after a successful creation effect, checks usable target/result with warning, in-memory replay without another session, and interrupted recovery without auto-execution.",
        "limits": "Injected journal write seam and in-process runner restart, not OS crash/power-loss.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.472810225Z",
          "scope": "TestFinalJournalWriteFailureReturnsOutcomeAndRecoversInterrupted",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "operation-queue-bound-and-disconnected-wait-return-promptly",
        "name": "TestOperationQueueBoundAndDisconnectedWaitReturnPromptly",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1004,
        "endLine": 1172,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Fills worker/queue gates, checks prompt return on disconnected waits, capacity_exhausted, eventual completed effects and truthful success-with-warning when cancellation arrives after publication.",
        "limits": "Finite controlled worker interleavings and deadlines; not a throughput or starvation proof.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.769340443Z",
          "scope": "TestOperationQueueBoundAndDisconnectedWaitReturnPromptly",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "operation-journal-recovers-interrupted-and-fails-closed-on-corruption",
        "name": "TestOperationJournalRecoversInterruptedAndFailsClosedOnCorruption",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1174,
        "endLine": 1205,
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "proves": "Writes a running record, checks interrupted recovery with warning and verifies a corrupt journal sets loadErr to block mutation admission.",
        "limits": "Constructed journal records and runner state; no actual process crash.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.769892343Z",
          "scope": "TestOperationJournalRecoversInterruptedAndFailsClosedOnCorruption",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "shutdown-during-spawn-kills-the-new-process",
        "name": "TestShutdownDuringSpawnKillsTheNewProcess",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/shutdown_test.go",
        "line": 161,
        "endLine": 192,
        "proves": "Checks shutdown blocks for an in-flight relaunch, returns ErrManagerClosed after release, kills the spawned driver and leaves terminated status.",
        "limits": "Gated test driver; does not simulate every OS process-group behavior.",
        "reviewedHash": "666e34a15335d990b819e1c5bd86fe21046cd25446bf87c1aebbd0f41d88cfee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:45.072302554Z",
          "scope": "TestShutdownDuringSpawnKillsTheNewProcess",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "shutdown-waits-for-temporary-workspace-preparation",
        "name": "TestShutdownWaitsForTemporaryWorkspacePreparation",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/shutdown_test.go",
        "line": 235,
        "endLine": 275,
        "proves": "Shutdown waits for the blocked copy. The launch returns a manager-closed error and leaves no temporary copy.",
        "limits": "The injected copier deliberately blocks until released.",
        "reviewedHash": "666e34a15335d990b819e1c5bd86fe21046cd25446bf87c1aebbd0f41d88cfee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:45.280169917Z",
          "scope": "TestShutdownWaitsForTemporaryWorkspacePreparation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "data-round-trip-copies-every-field",
        "name": "TestDataRoundTripCopiesEveryField",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/mapping_internal_test.go",
        "line": 12,
        "endLine": 30,
        "proves": "Fills fields with nonzero values and compares all persisted values through data/restore and snapshot, excluding intentional schema/status transformations.",
        "limits": "Pure mapping; no disk durability assertion or complete clone-alias isolation claim.",
        "reviewedHash": "7a24af59808ff28547db62ea979f2028b08a805bd1ae443bbd7bef97a9f77831",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.660793566Z",
          "scope": "TestDataRoundTripCopiesEveryField",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "ordinary-message-journal-rejection-rolls-back-history-and-retries",
        "name": "TestOrdinaryMessageJournalRejectionRollsBackHistoryAndRetries",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_shared_delivery_test.go",
        "line": 78,
        "endLine": 119,
        "reviewedHash": "feebb58fc9c0a5bcbe22a357c2d99265fd6509492c47b35e1e7714780b840bf2",
        "proves": "Injects journal admission failure, checks no intent/receipt survives, then retries and replays the same request with the original message identity.",
        "limits": "Controlled write failure; no later partial PTY write claim.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.049998179Z",
          "scope": "TestOrdinaryMessageJournalRejectionRollsBackHistoryAndRetries",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "ordinary-message-queue-rejection-releases-reservation-and-preserves-replay",
        "name": "TestOrdinaryMessageQueueRejectionReleasesReservationAndPreservesReplay",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_shared_delivery_test.go",
        "line": 34,
        "endLine": 76,
        "reviewedHash": "feebb58fc9c0a5bcbe22a357c2d99265fd6509492c47b35e1e7714780b840bf2",
        "proves": "Fills operation queue, checks capacity rejection leaves no message, then retries/replays same message ID and stops recipient without a retained reservation.",
        "limits": "Controlled queue/worker fixture rather than unbounded production load.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.013339757Z",
          "scope": "TestOrdinaryMessageQueueRejectionReleasesReservationAndPreservesReplay",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "report-notification-initial-state-is-durable-and-idempotent",
        "name": "TestReportNotificationInitialStateIsDurableAndIdempotent",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/messaging_test.go",
        "line": 66,
        "endLine": 110,
        "proves": "Checks pending for completed/blocked/question and not_required for progress; reopen/retry returns the same report ID and one stored item with the expected state.",
        "limits": "Message store on disk; no prompt delivery or agent processing.",
        "reviewedHash": "c7865fc7b8bc65ff8b2a396f9bd7c4476f781a5cf8e201f82cd961b40b8d5485",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.367201671Z",
          "scope": "TestReportNotificationInitialStateIsDurableAndIdempotent",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "progress-replies-persist-before-completion",
        "name": "TestProgressRepliesPersistBeforeCompletion",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/messaging_test.go",
        "line": 238,
        "endLine": 278,
        "proves": "Checks progress deduplication, rejection of a changed kind under the same request ID, and ordered progress/completed reports after reopening.",
        "limits": "Does not observe whether a live CLI continues working after progress.",
        "reviewedHash": "c7865fc7b8bc65ff8b2a396f9bd7c4476f781a5cf8e201f82cd961b40b8d5485",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.369178881Z",
          "scope": "TestProgressRepliesPersistBeforeCompletion",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "restart-marks-admitted-notification-uncertain",
        "name": "TestRestartMarksAdmittedNotificationUncertain",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/messaging_test.go",
        "line": 280,
        "endLine": 344,
        "proves": "Checks recovery marks admitted delivery uncertain while preserving the accepted obligation and request identity.",
        "limits": "Constructed durable records; no process crash at an actual PTY write.",
        "reviewedHash": "c7865fc7b8bc65ff8b2a396f9bd7c4476f781a5cf8e201f82cd961b40b8d5485",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.369766031Z",
          "scope": "TestRestartMarksAdmittedNotificationUncertain",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "report-automatically-notifies-original-controller",
        "name": "TestReportAutomaticallyNotifiesOriginalController",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 485,
        "endLine": 524,
        "proves": "Denies the worker a general send, observes controller PTY output containing message/reply IDs and no-report-reply guidance, and checks sensitive report content is absent.",
        "limits": "Real local PTY harness; receipt of bytes is not proof an AI agent processed or fetched the report.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.578498271Z",
          "scope": "TestReportAutomaticallyNotifiesOriginalController",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "saved-notification-survives-reporter-stopping",
        "name": "TestSavedNotificationSurvivesReporterStopping",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 660,
        "endLine": 690,
        "proves": "Stops dispatcher, saves report, kills reporter, restarts runner and waits for notification output.",
        "limits": "Same application process and local harness; not an application-wide restart.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.788028583Z",
          "scope": "TestSavedNotificationSurvivesReporterStopping",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "stopped-original-activation-makes-notification-unavailable",
        "name": "TestStoppedOriginalActivationMakesNotificationUnavailable",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 692,
        "endLine": 714,
        "proves": "Stops/relaunches the original sender, attempts dispatch and checks unavailable notification state.",
        "limits": "State assertion for one activation replacement; not arbitrary authorization races.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.825203255Z",
          "scope": "TestStoppedOriginalActivationMakesNotificationUnavailable",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "notification-retries-after-queue-capacity-returns",
        "name": "TestNotificationRetriesAfterQueueCapacityReturns",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 526,
        "endLine": 581,
        "proves": "Fills queue, checks pending obligation and request ID survive rejection, drains queue, starts workers and observes notification with the same request ID.",
        "limits": "Controlled runner/queue; no native agent readiness proof.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.613527963Z",
          "scope": "TestNotificationRetriesAfterQueueCapacityReturns",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "notification-reconciliation-uses-delivery-evidence",
        "name": "TestNotificationReconciliationUsesDeliveryEvidence",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 584,
        "endLine": 658,
        "proves": "Checks state mapping, advances the attempt only for not-submitted delivery and verifies stale reconciliation does not downgrade or advance it again.",
        "limits": "Constructed persisted delivery states; concrete driver byte-write boundaries need their own tests.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.753648421Z",
          "scope": "TestNotificationReconciliationUsesDeliveryEvidence",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "concurrent-notification-dispatch-admits-one-attempt",
        "name": "TestConcurrentNotificationDispatchAdmitsOneAttempt",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 836,
        "endLine": 865,
        "proves": "Runs twelve dispatchers against the same obligation and asserts one matching runner operation.",
        "limits": "One controlled interleaving; this run did not use the race detector.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.940379393Z",
          "scope": "TestConcurrentNotificationDispatchAdmitsOneAttempt",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "notification-scheduling-preserves-recipient-order-and-fairness",
        "name": "TestNotificationSchedulingPreservesRecipientOrderAndFairness",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 933,
        "endLine": 958,
        "proves": "Checks one recipient backs off without suppressing another and keeps its accepted predecessor ahead of a later pending report.",
        "limits": "Pure scheduling function with fixed time; no throughput benchmark.",
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.976289685Z",
          "scope": "TestNotificationSchedulingPreservesRecipientOrderAndFairness",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "queued-delivery-cancellation-releases-reservation-without-submitting",
        "name": "TestQueuedDeliveryCancellationReleasesReservationWithoutSubmitting",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_shared_delivery_test.go",
        "line": 122,
        "endLine": 230,
        "reviewedHash": "feebb58fc9c0a5bcbe22a357c2d99265fd6509492c47b35e1e7714780b840bf2",
        "proves": "For ordinary and notification queues, cancels before execution, starts a worker, checks not-submitted delivery, successful target stop and absence of message markers in captured output.",
        "limits": "Controlled runner/worker plus PTY bytes; ordinary uses public cancellation, notification cancels the captured task authority directly.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.097816062Z",
          "scope": "TestQueuedDeliveryCancellationReleasesReservationWithoutSubmitting",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "deleting-report-history-cancels-admitted-notification",
        "name": "TestDeletingReportHistoryCancelsAdmittedNotification",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 759,
        "endLine": 824,
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "proves": "Publishes admitted notification intent, deletes dashboard history, then checks submission rejects and notifications stay absent rather than recreating deleted history.",
        "limits": "Direct manager/store admission sequence; no raw agent prompt-processing claim.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.89680117Z",
          "scope": "TestDeletingReportHistoryCancelsAdmittedNotification",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "queued-message-reservations-cannot-deadlock-stop-workers-or-shutdown",
        "name": "TestQueuedMessageReservationsCannotDeadlockStopWorkersOrShutdown",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/messaging_review_test.go",
        "line": 179,
        "endLine": 288,
        "reviewedHash": "87a56ecda3b380db952dd28b2530fb3bc1cb7b78063f5f2e2842153d0476c7ba",
        "proves": "Queues delivery reservations alongside stop operations, cancels sends, waits for stop and checks runner Shutdown returns before deadline with all targets terminated.",
        "limits": "Finite controlled worker interleaving for ordinary sends; dispatcher shutdown during a real notification write is not directly asserted.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.250826901Z",
          "scope": "TestQueuedMessageReservationsCannotDeadlockStopWorkersOrShutdown",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "native-agent-terminal-journey",
        "name": "TestNativeAgentJourney",
        "method": "automated",
        "integration": "project",
        "kind": "e2e",
        "file": "appedia/historical-sources/native_agent_test.go",
        "proves": "Uses tui-test Go to launch real Kankuro/OpenCode, verify imported credentials, assign an isolated service port and select OpenRouter Free Models Router. Reached assertions: Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI.",
        "limits": "Explicit e2e tag required. Single OpenCode 2.2.6/OpenRouter router run; no screenshot baseline comparison. The full test file and configuration, capture and provenance helpers are retained in the inventory. The run failed at register; subsequent assertions were not reached. Historical native-agent result/captures were retained from 2026-11-09; this refresh did not execute that journey or rebind it to the current source fingerprint. Historical observation retained in Appedia.",
        "result": {
          "status": "failed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeAgentJourney$' -count=1 -timeout=10m -v",
          "at": "2026-11-09T22:42:26.268507608Z",
          "scope": "TestNativeAgentJourney; openrouter/openrouter/free; final stage register",
          "revision": "WORKTREE",
          "fingerprint": "22ce60949b80ba3d6d306b85a4c88683bf040372efe7dbbff5d879030f24365a"
        },
        "reviewedHash": "41f3ea85716fea5e9811a386f25b55b6c75f2921f7352de6c63eef22f5e091df"
      },
      {
        "id": "m-c-p-c-l-i-registers-conversation-for-live-activation",
        "name": "TestMCPCLIRegistersConversationForLiveActivation",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/conversation_test.go",
        "line": 63,
        "endLine": 333,
        "reviewedHash": "67dbeb8f4c470db473e3a379e88aa76d2a2e187a372bea1e622d224a5a6ac758",
        "proves": "Runs a shell child using the installed mcp-cli against the real MCP endpoint, checks reserved-env isolation, binding persistence/warnings/retry, stale credentials, explicit choice and card/session-local bindings across restart.",
        "limits": "Interoperability test uses a shell/cat agent; it is not an installed Codex/Claude CLI accepting native resume. Skips when mcp-cli is absent; the recorded endpoint run passed.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.579152983Z",
          "scope": "TestMCPCLIRegistersConversationForLiveActivation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "claude-resume-lifecycle-uses-selected-native-i-d",
        "name": "TestClaudeResumeLifecycleUsesSelectedNativeID",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/claude_resume_test.go",
        "line": 70,
        "endLine": 186,
        "reviewedHash": "1bc77dd8da8a6f189300421e5801adc407c37c2dfe40d5ccc7818e3df9d316dc",
        "proves": "Captures fresh/saved/new and A→B→A Claude arguments, checks original workspace marker survives and conversation IDs stay card-local.",
        "limits": "Overrides Spawn and PrepareWorkspace with a capture driver; never starts the installed Claude CLI.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.116288115Z",
          "scope": "TestClaudeResumeLifecycleUsesSelectedNativeID",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "rename-draft",
        "name": "TestDashboard_RenameSession",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_test.go",
        "proves": "Prior assessment: Captured target, normalized Unicode input, draft survives refresh, duplicate suppression, retry after error.",
        "limits": "View callback is a stub; no service write or cancellation assertion before submit. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.747086394Z",
          "scope": "TestDashboard_RenameSession",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 363,
        "endLine": 410,
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af"
      },
      {
        "id": "rename-blank",
        "name": "TestDashboard_RenameSessionEmptyUsesIDAndNoSelectionIsNoop",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_test.go",
        "proves": "Prior assessment: Blank input submits the session ID.",
        "limits": "No-selection probe starts in the cards pane; it does not establish empty sessions-pane behavior. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.748298005Z",
          "scope": "TestDashboard_RenameSessionEmptyUsesIDAndNoSelectionIsNoop",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 412,
        "endLine": 436,
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af"
      },
      {
        "id": "rename-scoped",
        "name": "TestCoordinator_DashboardRenameFailureStaysInDialogAndIgnoresStaleResult",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/coordinator_test.go",
        "proves": "Prior assessment: Real command error stays in dialog; stale generation leaves pending state intact.",
        "limits": "Missing session fixture; does not establish successful persistence or stale dashboard identity separately. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.410740012Z",
          "scope": "TestCoordinator_DashboardRenameFailureStaysInDialogAndIgnoresStaleResult",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 59,
        "endLine": 98,
        "reviewedHash": "83e747f2a8fc41eb74b90f99a8b0b06065d0efc551a48c2fb4d766604d86055c"
      },
      {
        "id": "rename-layout",
        "name": "TestDashboardRenameLayoutAndScopedFooter",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "proves": "Long error bounds at 80×24 and 120×40, visible save/cancel controls and scoped rename footer.",
        "limits": "String and cell bounds, not a native terminal screenshot or pixel comparison.",
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.986771283Z",
          "scope": "TestDashboardRenameLayoutAndScopedFooter",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 151,
        "endLine": 176
      },
      {
        "id": "rename-search",
        "name": "TestDashboard_Search",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_test.go",
        "proves": "Existing search consumes typed t/e/s/t and Esc exits search.",
        "limits": "Cards-pane search; does not explicitly exercise session-pane e search.",
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.744904154Z",
          "scope": "TestDashboard_Search",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 316,
        "endLine": 348
      },
      {
        "id": "rename-persist",
        "name": "TestSetNamePropagatesPersistFailure",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/lifecycle_test.go",
        "line": 414,
        "endLine": 452,
        "proves": "Existing checked rename surfaces a record-write failure.",
        "limits": "Manager boundary only; no complete dashboard rename/restart journey.",
        "reviewedHash": "3262855edafbc0b772bdba56425527bb5ea140798949716ae58277820b6f47ff",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:41.936035005Z",
          "scope": "TestSetNamePropagatesPersistFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "rename-launcher",
        "name": "TestSessionLauncherWaitsForNameResultAndAllowsRetry",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "proves": "Prior assessment: Existing launcher naming waits for result and permits retry.",
        "limits": "Launch naming form, not dashboard completion routing. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.31494494Z",
          "scope": "TestSessionLauncherWaitsForNameResultAndAllowsRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 136,
        "endLine": 161,
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b"
      },
      {
        "id": "mcp-navigation",
        "name": "TestMCPManagerNestedNavigation",
        "file": "internal/ui/navigation_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Repeated form cancel → manager → dashboard journeys preserve destinations.",
        "limits": "No real terminal or rendered key delivery.",
        "reviewedHash": "6eae8326ad893fe230f510b230bb288e15faf8b5101f6c0148b3bb5a3984ba75",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-07T23:22:44.965692646Z",
          "scope": "TestMCPManagerNestedNavigation",
          "revision": "WORKTREE",
          "fingerprint": "56a3781774d925e750c6a36656df765967f181dc64c9b57e9d4701f89f0da606"
        },
        "line": 121,
        "endLine": 146
      },
      {
        "id": "mcp-metadata",
        "name": "TestMCPManagerEditPreservesMetadataAndNewIsBlank",
        "file": "internal/ui/mcp_manager_review_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Existing ID/description survives edit; New clears fields and metadata.",
        "limits": "In-process coordinator with isolated repository; no process restart. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json ./... -count=1",
          "at": "2026-11-20T00:07:07.473940762Z",
          "scope": "TestMCPManagerEditPreservesMetadataAndNewIsBlank in the ordinary Go suite",
          "revision": "5c80ec87119819563ad7b2253ed9f58cbedbd257",
          "fingerprint": "8083453596feae03e5a7fd245afac917c73bab578245d127b786000ba2b31a66"
        },
        "line": 74,
        "endLine": 126
      },
      {
        "id": "mcp-parser-retained",
        "name": "TestMCPFormRoundTripsEveryField",
        "file": "internal/ui/views/mcp_form_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Retained assertions round-trip visible fields including escaped args/env/headers.",
        "limits": "Direct form callback; no application navigation. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:07.481007179Z",
          "scope": "TestMCPFormRoundTripsEveryField",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 148,
        "endLine": 199,
        "reviewedHash": "884c4191a244bb71a3202b4d43c304bccade81bc5672258073b8d99883ea845c"
      },
      {
        "id": "mcp-cross-dashboard-saves",
        "name": "TestMCPManagerCrossDashboardSaveResults",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Delayed successful/failed saves preserve the other dashboard's form draft, navigation and current error; successful global mutation refreshes with current scope.",
        "limits": "ENOSPC is injected at the repository boundary; does not fill a disk or exercise physical-media failure.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.872073425Z",
          "scope": "TestMCPManagerCrossDashboardSaveResults",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 176,
        "endLine": 182
      },
      {
        "id": "mcp-write-failure-retry",
        "name": "TestMCPManagerWriteFailuresRetainDataAndAllowRetry",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Save/delete PathError(ENOSPC) remains visible, registry bytes stay identical, drafts/rows survive, and retry persists successfully.",
        "limits": "Injects errors at the repository mutation boundary to avoid chmod/root dependence; atomic filesystem fault internals are outside this test.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.912578093Z",
          "scope": "TestMCPManagerWriteFailuresRetainDataAndAllowRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 268,
        "endLine": 274
      },
      {
        "id": "mcp-mcp-terminal-journey",
        "name": "TestMCPManagerJourney",
        "file": "tests/e2e/mcp_manager_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "E2E",
        "proves": "Actual executable: dashboard list → New/create → populated edit → rename preserving ID/command → Delete/cancel → Delete/confirm → return/reopen; six screenshots and saved-file assertions.",
        "limits": "No agents/model calls or screenshot baseline comparison. List/modal checked at 80×24; forms at 120×40. Historical observation retained in Appedia.",
        "reviewedHash": "ba1ccee4ce79fd4dc5b53cd91740f3383f2d6e2068e189bde4f7e466f3ec3ba5",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
          "at": "2026-12-08T21:43:22.768Z",
          "scope": "TestMCPManagerJourney",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 27,
        "endLine": 113
      },
      {
        "id": "mcp-stale-commands",
        "name": "TestMCPManagerStaleRequests",
        "file": "internal/ui/mcp_manager_review_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Old edit/delete requests rejected; new deletion succeeds and delayed result does not navigate.",
        "limits": "Same-dashboard leave/reopen; no explicit cross-dashboard delayed-command assertion. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json ./... -count=1",
          "at": "2026-11-20T00:07:07.466708603Z",
          "scope": "TestMCPManagerStaleRequests in the ordinary Go suite",
          "revision": "5c80ec87119819563ad7b2253ed9f58cbedbd257",
          "fingerprint": "8083453596feae03e5a7fd245afac917c73bab578245d127b786000ba2b31a66"
        },
        "line": 14,
        "endLine": 72
      },
      {
        "id": "mcp-modal-target",
        "name": "TestMCPManagerConfirmationKeepsTargetAcrossRefresh",
        "file": "internal/ui/views/mcp_manager_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Modal captures ID across reorder, Escape cancels, nil data retains loaded rows.",
        "limits": "View-level messages; repository result is covered separately. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.266894117Z",
          "scope": "TestMCPManagerConfirmationKeepsTargetAcrossRefresh",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 15,
        "endLine": 53,
        "reviewedHash": "7eca533ce98f8d0ca579670d255c1f12091f937730c22da6462f3af0501bb004"
      },
      {
        "id": "mcp-cross-dashboard-requests",
        "name": "TestMCPManagerCrossDashboardRequests",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Old edit/delete messages are rejected after dashboard switch without clearing the new visit's confirmation; fresh deletion succeeds.",
        "limits": "Real coordinator and file repository; command delivery is held deterministically rather than scheduled by the terminal.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.850271092Z",
          "scope": "TestMCPManagerCrossDashboardRequests",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 135,
        "endLine": 141
      },
      {
        "id": "mcp-cross-dashboard-deletes",
        "name": "TestMCPManagerCrossDashboardDeleteResults",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Delayed success/failure cannot navigate or overwrite the new dashboard's error; success refreshes its global registry; failure releases pending state for retry.",
        "limits": "Two actual persisted dashboards and an isolated file registry; injected repository failure, no real concurrent disk outage.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.894601839Z",
          "scope": "TestMCPManagerCrossDashboardDeleteResults",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 224,
        "endLine": 230
      },
      {
        "id": "mcp-referenced",
        "name": "TestMCPManagerReferencedDeleteReportsError",
        "file": "internal/ui/mcp_manager_review_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Saved card reference blocks deletion, retains server and displays an error.",
        "limits": "Reference belongs to default dashboard; no injected disk-write failure. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json ./... -count=1",
          "at": "2026-11-20T00:07:07.480588502Z",
          "scope": "TestMCPManagerReferencedDeleteReportsError in the ordinary Go suite",
          "revision": "5c80ec87119819563ad7b2253ed9f58cbedbd257",
          "fingerprint": "8083453596feae03e5a7fd245afac917c73bab578245d127b786000ba2b31a66"
        },
        "line": 128,
        "endLine": 180
      },
      {
        "id": "mcp-protected",
        "name": "TestMCPManagerProtectedAndNew",
        "file": "internal/ui/views/mcp_manager_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Built-in Enter/Delete return errors; New opens blank and cannot be deleted.",
        "limits": "No real CLI or remote MCP server. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.267009677Z",
          "scope": "TestMCPManagerProtectedAndNew",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 55,
        "endLine": 91,
        "reviewedHash": "7eca533ce98f8d0ca579670d255c1f12091f937730c22da6462f3af0501bb004"
      },
      {
        "id": "mcp-repository-retained",
        "name": "TestKankuroMCPIsOfferedOnceAndProtected",
        "file": "internal/config/builtin_mcp_test.go",
        "line": 11,
        "endLine": 44,
        "method": "automated",
        "integration": "project",
        "proves": "Exactly one built-in; repository blocks edits, deletion and name shadowing.",
        "limits": "Isolated file repository; no UI.",
        "reviewedHash": "b28e8471e9e7f5e3c6ef47d89afdbdee27458b6a74c3da4576c34a705ca1f7b6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.365781918Z",
          "scope": "TestKankuroMCPIsOfferedOnceAndProtected",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "mcp-long-list",
        "name": "TestMCPManagerLongListFits",
        "file": "internal/ui/views/mcp_manager_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Forty long Unicode/ANSI names fit 80×22; New reachable; confirmation fits.",
        "limits": "Bounds assertions only, no screenshot baseline or stable row-position assertion. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.28558116Z",
          "scope": "TestMCPManagerLongListFits",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 93,
        "endLine": 111,
        "reviewedHash": "7eca533ce98f8d0ca579670d255c1f12091f937730c22da6462f3af0501bb004"
      },
      {
        "id": "mcp-sources-retained",
        "name": "TestSourceList_Navigation",
        "file": "internal/ui/components/source_list_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Retained source-list arrow navigation and New position.",
        "limits": "Does not assert every source-manager CRUD path.",
        "reviewedHash": "9f7c6ae7caf62037b2131c47e7e669a9b1d520fe3f68193add2229f5bee5cf8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:55.859775073Z",
          "scope": "TestSourceList_Navigation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 106,
        "endLine": 138
      },
      {
        "id": "focus-completion",
        "name": "TestLaunchFocusSnapshotBeforeCompletion",
        "file": "internal/ui/launch_focus_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Launch completion selects the exact created ID, including a snapshot already loaded.",
        "limits": "Coordinator events with controlled snapshots; native attachment is assessed separately. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.799849539Z",
          "scope": "TestLaunchFocusSnapshotBeforeCompletion",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 97,
        "endLine": 104,
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874"
      },
      {
        "id": "focus-search",
        "name": "TestDashboard_FocusSessionWaitsForDataAndClearsOnlySessionSearch",
        "file": "internal/ui/views/dashboard_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Focus waits for target data, clears hiding session search, selects sessions pane and aligns preview; later refreshes do not steal focus.",
        "limits": "Direct view-level data refresh. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.742668545Z",
          "scope": "TestDashboard_FocusSessionWaitsForDataAndClearsOnlySessionSearch",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 233,
        "endLine": 270,
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af"
      },
      {
        "id": "focus-epochs",
        "name": "TestLaunchFocusRejectsRefreshStartedBeforeLaunchAndName",
        "file": "internal/ui/launch_focus_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Old session epochs cannot displace the created or confirmed-name target.",
        "limits": "Deterministic snapshot ordering, not real scheduler timing. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.803315768Z",
          "scope": "TestLaunchFocusRejectsRefreshStartedBeforeLaunchAndName",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 106,
        "endLine": 142,
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874"
      },
      {
        "id": "rename-epochs",
        "name": "TestInlineRenameRejectsOlderRefreshSnapshots",
        "file": "internal/ui/inline_rename_refresh_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Full, sessions and fingerprint snapshots started before inline rename do not restore the old name.",
        "limits": "In-process command/result delivery. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.777912227Z",
          "scope": "TestInlineRenameRejectsOlderRefreshSnapshots",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 17,
        "endLine": 76,
        "reviewedHash": "8f31d9e0cfab5d45ef3afd8de11745da2d835e84cf90cc77558f0ffc81e46c78"
      },
      {
        "id": "focus-warning",
        "name": "TestLaunchFocusPersistenceWarningStillSelectsSession",
        "file": "internal/ui/launch_focus_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Usable launch with metadata persistence warning keeps selected focus and exposes the warning.",
        "limits": "Controlled ErrPersistFailed result, not a physical disk fault. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.815320439Z",
          "scope": "TestLaunchFocusPersistenceWarningStillSelectsSession",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 164,
        "endLine": 176,
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874"
      },
      {
        "id": "focus-stale",
        "name": "TestLaunchFocusIgnoresStaleResults",
        "file": "internal/ui/launch_focus_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Stale dashboard/generation results cannot move session focus.",
        "limits": "Does not launch a native agent. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.82291815Z",
          "scope": "TestLaunchFocusIgnoresStaleResults",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 178,
        "endLine": 204,
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874"
      },
      {
        "id": "focus-cancel",
        "name": "TestLaunchFocusPendingRequestIsCancelledOnDashboardExit",
        "file": "internal/ui/launch_focus_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Leaving a dashboard clears pending focus; delayed launch cannot apply in a different context.",
        "limits": "Controlled coordinator events. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.82719322Z",
          "scope": "TestLaunchFocusPendingRequestIsCancelledOnDashboardExit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 206,
        "endLine": 225,
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874"
      },
      {
        "id": "focus-order",
        "name": "TestSessionList_SetSessionsPreservesSelectionByID",
        "file": "internal/ui/components/session_list_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Prior assessment: Newer session insertion preserves the selected ID rather than its row index.",
        "limits": "Direct list component assertion. The current source differs from that assessment and needs a fresh assertion review.",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:55.859386413Z",
          "scope": "TestSessionList_SetSessionsPreservesSelectionByID",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        },
        "line": 284,
        "endLine": 304,
        "reviewedHash": "02c67a980a63d0f579f5f719bd25bb871a251500137b2855db2d362b42bbcd80"
      },
      {
        "id": "launch-focus-terminal",
        "name": "TestNativeLaunchFocusReturn",
        "file": "tests/e2e/launch_focus_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "E2E",
        "proves": "Real Codex startup screen after launch/name; detach restores selected created session; Enter reattaches to same live process, preserving exactly one older terminated session.",
        "limits": "Startup-only; no agent prompt/provider inference or pixel-baseline comparison. Requires Codex installed. Historical observation retained in Appedia. Execution shown here is from the earlier checkout. This refresh compiled the tagged package and ran the model-free capture check.",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json",
          "at": "2026-12-05T11:25:46.65678873Z",
          "scope": "TestNativeLaunchFocusReturn",
          "revision": "fbe253bc18015f04dd348f68da858c5d99aede8a",
          "fingerprint": "931c29d46edd8cf652ac6893a93c5be55f758279bd8d35fc8238488a2ee6c5e7"
        },
        "line": 28,
        "endLine": 33,
        "reviewedHash": "b3322556b2918002831d1c7c5b35f9616ad746410f268d53a633f8d6ad461edb"
      },
      {
        "id": "center-author-order",
        "name": "TestRecentAuthoredReports",
        "file": "internal/session/authored_reports_test.go",
        "method": "automated",
        "integration": "project",
        "line": 15,
        "endLine": 60,
        "proves": "Rejects received/foreign reports, checks timestamp/sequence/ID order, omission, detached results, invalid limit and cancellation.",
        "limits": "In-memory store fixture; not a full agent journey.",
        "reviewedHash": "6bf7c1ee54b32e350c9c409601cbe6659113b6ffb871592640520920cbd0e28d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.657475576Z",
          "scope": "TestRecentAuthoredReports",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-reload",
        "name": "TestRecentAuthoredReportsBoundsAndReload",
        "file": "internal/session/authored_reports_test.go",
        "method": "automated",
        "integration": "project",
        "line": 62,
        "endLine": 106,
        "proves": "Reloads retained history, clamps to 256 reports, preserves activation attribution and creates no notifications.",
        "limits": "Synthetic persisted history; does not execute a process relaunch.",
        "reviewedHash": "6bf7c1ee54b32e350c9c409601cbe6659113b6ffb871592640520920cbd0e28d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.659426336Z",
          "scope": "TestRecentAuthoredReportsBoundsAndReload",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-takeover",
        "name": "TestCenterReportTakesOverAndRejectsLateWorkspace",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 59,
        "endLine": 90,
        "proves": "An event reads reports while retaining ongoing workspace work; successful report content cancels it, and late workspace data cannot overwrite reports.",
        "limits": "Direct coordinator messages and fake port; no terminal I/O.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.758508603Z",
          "scope": "TestCenterReportTakesOverAndRejectsLateWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-coalesce",
        "name": "TestCenterCoalescesAndReleasesStaleSetup",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 91,
        "endLine": 113,
        "proves": "Multiple changes produce one follow-up and stale setup/current subscriptions are released after clear.",
        "limits": "Deterministic state transitions; not an OS goroutine leak audit.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.759232064Z",
          "scope": "TestCenterCoalescesAndReleasesStaleSetup",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-scope",
        "name": "TestCenterScopeFailureClearsCachedReports",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 114,
        "endLine": 135,
        "proves": "Scope rejection clears cached reports and blocks immediate retry for unchanged invalid selection.",
        "limits": "Fake scope result; real membership separately tested.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.760161463Z",
          "scope": "TestCenterScopeFailureClearsCachedReports",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-retry",
        "name": "TestCenterRetryClockIsNonOverlappingAndCanceled",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 151,
        "endLine": 171,
        "proves": "Fake clock observes 30 seconds, excludes overlapping timer/setup and triggers resubscription first.",
        "limits": "No wall-clock or long-lived live-terminal observation.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.760904193Z",
          "scope": "TestCenterRetryClockIsNonOverlappingAndCanceled",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-failures",
        "name": "TestCenterFailurePolicyRetainsOnlySameSessionData",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 173,
        "endLine": 205,
        "proves": "Read failure retains stale reports, confirmed empty clears them, workspace failure retains same-session data/warnings, clear drops content.",
        "limits": "Selected state-machine paths; not exhaustive cross-product of failures.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.762193704Z",
          "scope": "TestCenterFailurePolicyRetainsOnlySameSessionData",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-closed",
        "name": "TestCenterClosedSubscriptionUsesRetry",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "line": 207,
        "endLine": 217,
        "proves": "Unexpected stream closure preserves cached reports and sets warning/retry state.",
        "limits": "Tests scheduling, not a complete subsequent recovery journey.",
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.765933204Z",
          "scope": "TestCenterClosedSubscriptionUsesRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-fit",
        "name": "TestSessionCenterReportsFitAndSanitize",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "line": 15,
        "endLine": 49,
        "proves": "ANSI stripped; report text retained within 20×4; changing session clears it; zero size is safe.",
        "limits": "One explicit size plus zero-size boundary; no pixel comparison or complete resize/refetch journey.",
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.372975729Z",
          "scope": "TestSessionCenterReportsFitAndSanitize",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "center-service-scope",
        "name": "TestCenterReportsSubscriptionAndScope",
        "file": "internal/api/center_test.go",
        "line": 83,
        "endLine": 137,
        "method": "automated",
        "integration": "project",
        "proves": "Real service reads authored progress after subscription signal, rejects foreign dashboard and allows idempotent release.",
        "limits": "Messaging harness injects records; no native model execution.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.126715442Z",
          "scope": "TestCenterReportsSubscriptionAndScope",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-initial-read",
        "name": "TestCenterReportsChangeBeforeInitialReadAndStop",
        "file": "internal/api/center_test.go",
        "line": 139,
        "endLine": 194,
        "method": "automated",
        "integration": "project",
        "proves": "Report inserted after subscribe is read immediately and signals; stopping session keeps reports readable; cancellation closes changes.",
        "limits": "No full relaunch journey or screenshot.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.143244024Z",
          "scope": "TestCenterReportsChangeBeforeInitialReadAndStop",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-rearm",
        "name": "TestCenterReportChangeDuringRearm",
        "file": "internal/api/center_test.go",
        "line": 209,
        "endLine": 253,
        "method": "automated",
        "integration": "project",
        "proves": "Controlled channels close while watch rearming is paused; a notice is retained and cancellation ends stream.",
        "limits": "Direct subscription helper fixture, not a stress/load measurement.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.156250564Z",
          "scope": "TestCenterReportChangeDuringRearm",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-saved-path",
        "name": "TestCenterWorkspaceUsesSavedSessionDirectory",
        "file": "internal/api/center_test.go",
        "line": 196,
        "endLine": 207,
        "method": "automated",
        "integration": "project",
        "proves": "Uses the session saved directory and rejects foreign scope.",
        "limits": "Harness has a normal workspace; temporary identity checked separately.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.156224414Z",
          "scope": "TestCenterWorkspaceUsesSavedSessionDirectory",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-temporary-path",
        "name": "TestCenterWorkspaceUsesTemporaryCopy",
        "file": "internal/api/center_test.go",
        "line": 255,
        "endLine": 277,
        "method": "automated",
        "integration": "project",
        "proves": "Launches a cat session into a temporary copy and reads exactly its saved WorkingDir.",
        "limits": "Does not invoke a model or assert recursive copy contents.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.168157395Z",
          "scope": "TestCenterWorkspaceUsesTemporaryCopy",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-inventory-failure",
        "name": "TestCenterReportsInventoryFailureIsNotEmptyHistory",
        "file": "internal/api/center_test.go",
        "line": 279,
        "endLine": 290,
        "method": "automated",
        "integration": "project",
        "proves": "Corrupt card inventory makes the report read fail explicitly.",
        "limits": "One corrupted registry boundary.",
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.177409176Z",
          "scope": "TestCenterReportsInventoryFailureIsNotEmptyHistory",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-git-directory",
        "name": "TestCenterWorkspaceGitAndDirectory",
        "file": "internal/api/center_workspace_test.go",
        "line": 32,
        "endLine": 66,
        "method": "automated",
        "integration": "project",
        "proves": "Checks clean Git vs non-Git, root-relative status, and a staged rename with a worktree edit while omitting untracked paths.",
        "limits": "Temporary real Git fixture; conflict/submodule variants not asserted here.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.223698099Z",
          "scope": "TestCenterWorkspaceGitAndDirectory",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-bounded-directory",
        "name": "TestCenterWorkspaceBoundedListingAndErrors",
        "file": "internal/api/center_workspace_test.go",
        "line": 67,
        "endLine": 97,
        "method": "automated",
        "integration": "project",
        "proves": "More than 1,000 entries truncates; missing path and canceled inspection error; malformed/partial Git records rejected.",
        "limits": "Metadata access error combinations are not exhaustive.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.24930188Z",
          "scope": "TestCenterWorkspaceBoundedListingAndErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-symlink-fallback",
        "name": "TestCenterWorkspaceSymlinkAndMissingGit",
        "file": "internal/api/center_workspace_test.go",
        "line": 99,
        "endLine": 125,
        "method": "automated",
        "integration": "project",
        "proves": "Immediate hidden/symlink rows retain link target; unavailable Git yields warned directory fallback.",
        "limits": "Unix fixture, not cross-platform owner/group verification.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.24974692Z",
          "scope": "TestCenterWorkspaceSymlinkAndMissingGit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-linked-worktree",
        "name": "TestCenterWorkspaceLinkedWorktree",
        "file": "internal/api/center_workspace_test.go",
        "line": 127,
        "endLine": 145,
        "method": "automated",
        "integration": "project",
        "proves": "Real linked worktree is classified as Git and reports its modified tracked file.",
        "limits": "Single worktree and tracked-path example.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.281247682Z",
          "scope": "TestCenterWorkspaceLinkedWorktree",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-git-timeout",
        "name": "TestCenterWorkspaceGitTimeoutAndTruncation",
        "file": "internal/api/center_workspace_test.go",
        "line": 147,
        "endLine": 166,
        "method": "automated",
        "integration": "project",
        "proves": "Status entries cap at 1,000; a busy fake Git is canceled by an explicit short deadline.",
        "limits": "Does not wait out the production ten-second timeout.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.332384415Z",
          "scope": "TestCenterWorkspaceGitTimeoutAndTruncation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-git-output",
        "name": "TestCenterWorkspaceKillsGitOnOutputLimit",
        "file": "internal/api/center_workspace_test.go",
        "line": 168,
        "endLine": 181,
        "method": "automated",
        "integration": "project",
        "proves": "Unbounded fake Git output fails on output budget before outer context expires.",
        "limits": "Checks stdout budget, not every stderr variant.",
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.370036047Z",
          "scope": "TestCenterWorkspaceKillsGitOnOutputLimit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-failed-read-clock",
        "name": "TestCenterFailedReadCoalescesChangesUntilRetry",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Repeated store notices do not advance report requests while degraded; firing the fake clock allows exactly one retry and repeated failure reschedules recovery.",
        "limits": "Coordinator/fake-clock boundary, no live terminal.",
        "line": 233,
        "endLine": 261,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.765951914Z",
          "scope": "TestCenterFailedReadCoalescesChangesUntilRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-workspace-clock",
        "name": "TestCenterChangesDoNotRestartWorkspace",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Empty event reads do not refresh cached workspace before timer; a due timer refreshes it, and notices do not cancel/restart slow workspace work.",
        "limits": "Deterministic coordinator transitions, not real Git load timing.",
        "line": 263,
        "endLine": 304,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.765967534Z",
          "scope": "TestCenterChangesDoNotRestartWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-failed-workspace-clock",
        "name": "TestCenterFailedWorkspaceWithoutCacheWaitsForTimer",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Initial load occurs immediately; after failure without cache, repeated healthy empty report reads cannot retry workspace until fake clock fires.",
        "limits": "Tests policy state with fake application capability.",
        "line": 306,
        "endLine": 341,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.765994404Z",
          "scope": "TestCenterFailedWorkspaceWithoutCacheWaitsForTimer",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-workspace-freshness",
        "name": "TestCenterWorkspaceStaleUntilSuccessfulWorkspaceOrReport",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Failed cached workspace remains stale through successful-empty and failed history reads and retry; successful workspace replacement or report takeover clears it.",
        "limits": "Coordinator state assertions; complete live journey remains unassessed.",
        "line": 343,
        "endLine": 394,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.766547034Z",
          "scope": "TestCenterWorkspaceStaleUntilSuccessfulWorkspaceOrReport",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-inherited-pipes",
        "name": "TestCenterWorkspaceBoundsInheritedPipes",
        "file": "internal/api/center_workspace_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Fake Git starts a pipe-holding descendant; both deadline and output-limit paths finish before the child normal exit, using bounded WaitDelay.",
        "limits": "Unix shell/helper fixture with elapsed-time tolerance; not a process-tree termination guarantee.",
        "line": 183,
        "endLine": 215,
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.500124325Z",
          "scope": "TestCenterWorkspaceBoundsInheritedPipes",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-path-rows",
        "name": "TestSessionCenterWorkspaceNamesCannotForgeRows",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Git current/original paths, directory names and symlink targets flatten control whitespace; assertions reject forged status/warning rows and check display width.",
        "limits": "200-column renderer fixture; not pixel comparison.",
        "line": 272,
        "endLine": 325,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.375683699Z",
          "scope": "TestSessionCenterWorkspaceNamesCannotForgeRows",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "center-multiline",
        "name": "TestSessionCenterPreservesMultilineReport",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Report first/second lines retain their newline after introducing path-specific sanitization.",
        "limits": "Component render at 80×8, no native terminal.",
        "line": 327,
        "endLine": 337,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.375714679Z",
          "scope": "TestSessionCenterPreservesMultilineReport",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "center-navigation-reports",
        "name": "TestCenterNavigationRestoresSameSessionAndClearsOnEmpty",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Navigation detaches successful reports and cancels resources; return restores the same session, a failed reread renders cached reports stale, and confirmed empty remains cleared after another round trip.",
        "limits": "Coordinator/navigation/component boundary with fake report reads; no native terminal journey.",
        "line": 396,
        "endLine": 440,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.767785514Z",
          "scope": "TestCenterNavigationRestoresSameSessionAndClearsOnEmpty",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-navigation-isolation",
        "name": "TestCenterNavigationCacheNeverMovesToAnotherSelection",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Switching selected stable session while away restores no prior-session workspace or reports.",
        "limits": "One dashboard/two-session fixture; not an exhaustive multi-dashboard journey.",
        "line": 442,
        "endLine": 464,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.768767884Z",
          "scope": "TestCenterNavigationCacheNeverMovesToAnotherSelection",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-navigation-workspace",
        "name": "TestCenterNavigationRestoresWorkspaceAndClearsOnScopeLoss",
        "file": "internal/ui/center_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Same-session navigation restores workspace data through a report error; scope rejection clears live and saved content.",
        "limits": "Fake report/scope results, with separate service membership tests.",
        "line": 466,
        "endLine": 496,
        "reviewedHash": "6e2a95606fcf1ac1d054b976b2fdbdd78e831a3a6d3e45f8151f8c243c789cee",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.770717304Z",
          "scope": "TestCenterNavigationRestoresWorkspaceAndClearsOnScopeLoss",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-helper-cancel",
        "name": "TestCenterWorkspaceCancellationKillsGitHelpers",
        "file": "internal/api/center_process_unix_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "A controlled Git fixture starts a child process. Cancellation returns promptly, the child exits, and an unrelated process survives.",
        "limits": "Unix process-group fixture; no equivalent process-tree guarantee is established for non-Unix fallback or helpers that escape the group.",
        "line": 21,
        "endLine": 77,
        "reviewedHash": "1c2284cc957f4bc6934a88255e19f0d179da9ad024804115d46152e912c2be04",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.879732458Z",
          "scope": "TestCenterWorkspaceCancellationKillsGitHelpers",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-helper-output",
        "name": "TestCenterWorkspaceOutputLimitKillsGitHelpers",
        "file": "internal/api/center_process_unix_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Fake Git with a sleep child exceeds output budget; command errors and helper is no longer running.",
        "limits": "Unix helper fixture; zombie state counts as terminated pending OS parent reaping.",
        "line": 79,
        "endLine": 109,
        "reviewedHash": "1c2284cc957f4bc6934a88255e19f0d179da9ad024804115d46152e912c2be04",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.91432351Z",
          "scope": "TestCenterWorkspaceOutputLimitKillsGitHelpers",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-header-kind",
        "name": "TestSessionCenterReportHeaderKeepsKindWhenItFits",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks that the card, kind, timestamp, and body are readable with the full or compact header in the available width.",
        "limits": "Two explicit widths; does not assert every kind/width combination or screenshot comparison.",
        "line": 339,
        "endLine": 366,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.375781309Z",
          "scope": "TestSessionCenterReportHeaderKeepsKindWhenItFits",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "center-header-render",
        "name": "TestSessionCenterKeepsSessionHeaderAboveBody",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/session_center_test.go",
        "proves": "Verifies the legacy metadata order and artwork, live refresh of the same row, workspace-to-report takeover beneath the header, and rejection of old-session data.",
        "limits": "Component output and selection assertions. No pixel baseline comparison.",
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "line": 172,
        "endLine": 233,
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.374714679Z",
          "scope": "TestSessionCenterKeepsSessionHeaderAboveBody",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "center-header-size",
        "name": "TestSessionCenterReservesSpaceForBody",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/session_center_test.go",
        "proves": "Checks bounded rows and columns, workspace-tail truncation, optional art and the body-derived report limit across sizes.",
        "limits": "Component dimensions. The separate E2E screenshot shows the 80×24 dashboard.",
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "line": 235,
        "endLine": 269,
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.375058129Z",
          "scope": "TestSessionCenterReservesSpaceForBody",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "startup-puppet-ordered",
        "name": "TestCoordinatorStartupReadsRegistriesWithoutResyncingPuppets",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/refresh_certification_internal_test.go",
        "proves": "Executes the UI startup batch, confirms a valid initial registry baseline and checks that the UI never starts a puppet sync.",
        "limits": "Coordinator commands and repository fixture. The separate terminal smoke drives the real executable.",
        "reviewedHash": "3f8d69d3a93233374abe267c1fdd44aa4c276723ab0dc922b1872cb87f140d56",
        "line": 26,
        "endLine": 46,
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:48.937829997Z",
          "scope": "TestCoordinatorStartupReadsRegistriesWithoutResyncingPuppets",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "refresh-token-retry",
        "name": "TestRefreshTokenCertificationFailuresRetryAndKeepInventory",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/refresh_certification_internal_test.go",
        "proves": "For before/after token errors and mismatches, verifies usable inventory remains visible and a later refresh retries and establishes a stable token.",
        "limits": "Controlled token sequence. Filesystem startup ordering is covered separately.",
        "reviewedHash": "3f8d69d3a93233374abe267c1fdd44aa4c276723ab0dc922b1872cb87f140d56",
        "line": 77,
        "endLine": 112,
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:48.966564102Z",
          "scope": "TestRefreshTokenCertificationFailuresRetryAndKeepInventory",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "startup-puppet-terminal",
        "name": "TestPuppetStartupSmoke",
        "kind": "E2E",
        "method": "automated",
        "integration": "fallback",
        "fallbackReason": "A temporary Go test overlay reuses the existing tui-test harness so the Appedia refresh could verify the real binary without changing project test files.",
        "file": "appedia/evidence/current/startup-smoke_test.go",
        "reviewedHash": "205032814eca6e1c3b96e71cbff72264f1dddc938901bf61b9e24bd4ce3a264b",
        "line": 278,
        "endLine": 372,
        "proves": "Starts a fresh real binary with a blank puppet registry, observes custom artwork on first dashboard open, verifies a missing source raises a nonfatal warning, and refreshes edited artwork through Source Manager.",
        "limits": "Two isolated Linux startups. No model provider, boot timing measurements or pixel comparison.",
        "result": {
          "status": "passed",
          "command": "go test -json -overlay <temporary fixture> -tags=e2e ./tests/e2e -run '^TestPuppetStartupSmoke$' -count=1",
          "at": "2026-11-19T21:27:07.942396604Z",
          "scope": "TestPuppetStartupSmoke",
          "revision": "WORKTREE",
          "fingerprint": "1594c215e9ef7de8ae058411320bd1b0ffc6420de9a370d636424f33cb67a9ce"
        }
      },
      {
        "id": "center-split-index",
        "name": "TestCenterWorkspaceSplitIndexStatus",
        "file": "internal/api/center_workspace_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Both ordinary and linked worktrees using split indexes return the modified tracked file as Git status.",
        "limits": "Real local Git on Linux.",
        "line": 288,
        "endLine": 313,
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.604221842Z",
          "scope": "TestCenterWorkspaceSplitIndexStatus",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-helper-isolation",
        "name": "TestCenterWorkspaceIgnoresConfiguredGitHelpers",
        "file": "internal/api/center_workspace_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "A split-index repository reports clean status with fsmonitor disabled. Configured clean filters trigger the labelled fallback without executing the sentinel helper.",
        "limits": "Covers fsmonitor and the configured clean-filter fallback.",
        "line": 217,
        "endLine": 249,
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.533471897Z",
          "scope": "TestCenterWorkspaceIgnoresConfiguredGitHelpers",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-metadata-fallback",
        "name": "TestCenterWorkspaceFallsBackAfterMetadataProbeFailure",
        "file": "internal/api/center_workspace_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "A failing metadata probe yields a warning and preserves a readable file in the directory listing.",
        "limits": "A symlink loop triggers the metadata error.",
        "line": 251,
        "endLine": 270,
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.533709567Z",
          "scope": "TestCenterWorkspaceFallsBackAfterMetadataProbeFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-report-signal-eviction",
        "name": "TestReportSignalTracksDeliveryEvictionOfLegacyReplies",
        "file": "internal/session/messaging_review_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "An ordinary delivery update wakes general waiters only. Evicting retained replies wakes report readers.",
        "limits": "Uses a near-capacity message store with legacy replies.",
        "line": 598,
        "endLine": 628,
        "reviewedHash": "92d6a439e5a9c53d0d835abbb40a514d925d910779c3f4b7a73cdaa1d112065d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.786651205Z",
          "scope": "TestReportSignalTracksDeliveryEvictionOfLegacyReplies",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-report-signal-commit",
        "name": "TestReportSignalSkipsReplayAndFailedWrite",
        "file": "internal/session/messaging_review_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "A persisted report wakes report readers. Replaying the report or failing a new write leaves the signal unchanged.",
        "limits": "Message-store test with a forced persistence error.",
        "line": 630,
        "endLine": 664,
        "reviewedHash": "92d6a439e5a9c53d0d835abbb40a514d925d910779c3f4b7a73cdaa1d112065d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.786718175Z",
          "scope": "TestReportSignalSkipsReplayAndFailedWrite",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-report-scope-signal",
        "name": "TestCenterReportScopeLossWithoutReportChanges",
        "file": "internal/api/center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "The subscription closes on scope loss without requiring a report change.",
        "limits": "Application service fixture.",
        "line": 292,
        "endLine": 314,
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.188094536Z",
          "scope": "TestCenterReportScopeLossWithoutReportChanges",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-report-timestamp-fit",
        "name": "TestSessionCenterOmitsUntimestampedReport",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "When an older report cannot fit with its timestamp, omit it. A newest report can use a compact one-row timestamp.",
        "limits": "Component assertions at bounded sizes.",
        "line": 368,
        "endLine": 397,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.37587789Z",
          "scope": "TestSessionCenterOmitsUntimestampedReport",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "effort-draft",
        "name": "TestCardEditor_Card",
        "file": "internal/ui/views/card_editor_test.go",
        "kind": "unit",
        "method": "automated",
        "integration": "project",
        "line": 83,
        "endLine": 119,
        "proves": "The draft trims a padded effort string to high.",
        "limits": "Sets the input directly in the view fixture.",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.187917794Z",
          "scope": "TestCardEditor_Card",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "effort-layout",
        "name": "TestCardEditorFocusedFieldAlwaysVisible",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "kind": "unit",
        "method": "automated",
        "integration": "project",
        "line": 272,
        "endLine": 295,
        "proves": "Cycles all focus targets and asserts that the focused row stays visible and within the view at 80×24 and the smaller component fixture.",
        "limits": "Measures rendered text in the component.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:56.892238514Z",
          "scope": "TestCardEditorFocusedFieldAlwaysVisible",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "effort-create",
        "name": "TestEditorSaveResultRevisionMatchesPersistedCard",
        "file": "internal/api/card_editor_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 177,
        "endLine": 230,
        "proves": "Creates a card with high, reloads the saved value and checks its revision.",
        "limits": "Exercises the service and repository without a terminal.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.853217846Z",
          "scope": "TestEditorSaveResultRevisionMatchesPersistedCard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "effort-preserve",
        "name": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
        "file": "internal/api/card_editor_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 14,
        "endLine": 73,
        "proves": "A name-only save compares all other stored fields, including effort.",
        "limits": "Uses the service directly.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.844094125Z",
          "scope": "TestEditorSavePreservesUneditableFieldsAndRejectsStaleRevision",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "effort-clear",
        "name": "TestEditorExplicitClearAndHiddenFieldConflict",
        "file": "internal/api/card_editor_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 112,
        "endLine": 175,
        "proves": "Clears a present effort and rejects the next edit after another writer changes effort.",
        "limits": "Uses the service directly.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.850216366Z",
          "scope": "TestEditorExplicitClearAndHiddenFieldConflict",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "editor-read-only",
        "name": "TestCardEditorSharedAndConsumerReadOnly",
        "file": "internal/ui/views/card_editor_test.go",
        "kind": "unit",
        "method": "automated",
        "integration": "project",
        "line": 326,
        "endLine": 355,
        "proves": "Checks the consumer form is read-only and the save shortcut does not save.",
        "limits": "Retained test of the shared guard. It does not attempt to type in the new input.",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.22223793Z",
          "scope": "TestCardEditorSharedAndConsumerReadOnly",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "e2e-card-effort",
        "name": "editAndReopenReasoningEffort",
        "file": "tests/e2e/launch_focus_test.go",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "line": 35,
        "endLine": 56,
        "reviewedHash": "b3322556b2918002831d1c7c5b35f9616ad746410f268d53a633f8d6ad461edb",
        "proves": "Saves high with the terminal editor, reopens the saved card and matches high on the Reasoning effort row.",
        "limits": "Covers an existing card at 120×40. The journey uses offline Codex and submits no model prompt. Clearing and stale saves are exercised by service tests.",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json",
          "at": "2026-12-05T11:25:46.65678873Z",
          "scope": "TestNativeLaunchFocusReturn",
          "revision": "fbe253bc18015f04dd348f68da858c5d99aede8a",
          "fingerprint": "931c29d46edd8cf652ac6893a93c5be55f758279bd8d35fc8238488a2ee6c5e7"
        }
      },
      {
        "id": "effort-registry",
        "name": "TestReasoningEffortRegistry",
        "file": "internal/driver/driver_test.go",
        "kind": "unit",
        "method": "automated",
        "integration": "project",
        "line": 495,
        "endLine": 514,
        "proves": "Checks exact argument slices for the named drivers, OpenCode, another generic driver and empty effort.",
        "limits": "Calls driver methods. It does not execute native CLIs.",
        "reviewedHash": "85118a6ec888f964e17f1126176daf6b5d9aa93950d3598c0322133f422b3eef",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.449982883Z",
          "scope": "TestReasoningEffortRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "effort-claude",
        "name": "TestClaudeResumeLifecycleUsesSelectedNativeID",
        "file": "internal/session/claude_resume_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 70,
        "endLine": 186,
        "proves": "Captures model, changed effort and conversation arguments on launch, resume, switch and switch back.",
        "limits": "Uses a process fixture in place of native Claude.",
        "reviewedHash": "1bc77dd8da8a6f189300421e5801adc407c37c2dfe40d5ccc7818e3df9d316dc",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:40.116288115Z",
          "scope": "TestClaudeResumeLifecycleUsesSelectedNativeID",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "effort-codex",
        "name": "TestCodexResumeEffortOrdering",
        "file": "internal/session/reasoning_effort_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 28,
        "endLine": 78,
        "proves": "Checks the complete argument slice at Spawn for a saved Codex conversation.",
        "limits": "Uses a capture driver and does not exercise Codex’s parser.",
        "reviewedHash": "c9908e303ff40235c98eb6221d33a7775d5a4aa906f22d830cde63373d484939",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.400083183Z",
          "scope": "TestCodexResumeEffortOrdering",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "latest-launch",
        "name": "TestServiceLaunchResolvesCurrentSavedCard",
        "file": "internal/api/service_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 1358,
        "endLine": 1380,
        "proves": "Launch uses the current saved card name and preserves card identity, dashboard and workspace.",
        "limits": "Retained service regression. It does not inspect effort arguments.",
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.790861764Z",
          "scope": "TestServiceLaunchResolvesCurrentSavedCard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "latest-switch",
        "name": "TestServiceRelaunchAndSwitchResolveLatestSavedCards",
        "file": "internal/api/service_test.go",
        "kind": "integration",
        "method": "automated",
        "integration": "project",
        "line": 1383,
        "endLine": 1425,
        "proves": "A relaunch retains deployed instructions and a switch syncs the latest destination instructions in the existing workspace.",
        "limits": "Retained service regression. It does not inspect effort arguments.",
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.804167975Z",
          "scope": "TestServiceRelaunchAndSwitchResolveLatestSavedCards",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "e2e-launch-focus",
        "name": "TestNativeLaunchFocusReturn",
        "file": "tests/e2e/launch_focus_test.go",
        "kind": "E2E",
        "method": "automated",
        "integration": "project",
        "line": 28,
        "endLine": 33,
        "reviewedHash": "b3322556b2918002831d1c7c5b35f9616ad746410f268d53a633f8d6ad461edb",
        "proves": "Opens the card editor, saves high and reopens the card before launching offline Codex. Detach and reattach preserve the same live process.",
        "limits": "Uses idle Codex and submits no prompt. The automated assertions check the editor value and launch behavior. Execution shown here is from the earlier checkout. This refresh compiled the tagged package and ran the model-free capture check.",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json",
          "at": "2026-12-05T11:25:46.65678873Z",
          "scope": "TestNativeLaunchFocusReturn",
          "revision": "fbe253bc18015f04dd348f68da858c5d99aede8a",
          "fingerprint": "931c29d46edd8cf652ac6893a93c5be55f758279bd8d35fc8238488a2ee6c5e7"
        }
      },
      {
        "id": "workspace-feature-display",
        "name": "TestLaunchUsesDisplayedWorkspaceAfterCardEdit",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 415,
        "endLine": 457,
        "proves": "A real local process launches in the displayed directory after the card default changes.",
        "limits": "Uses cat and a non-temporary launch.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.856628952Z",
          "scope": "TestLaunchUsesDisplayedWorkspaceAfterCardEdit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-cached",
        "name": "TestLaunchPreparationWorkspaceErrorKeepsCachedChoices",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 459,
        "endLine": 491,
        "proves": "A stale result is ignored and an accepted read failure shows an error with cached options.",
        "limits": "Injects a registry read failure into the coordinator.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.862895733Z",
          "scope": "TestLaunchPreparationWorkspaceErrorKeepsCachedChoices",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-cancel",
        "name": "TestWorkspaceDraftCancelBlocksQueuedEnter",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 332,
        "endLine": 354,
        "proves": "Enter after Esc does not issue a launch.",
        "limits": "Uses the fake session action port.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.83506454Z",
          "scope": "TestWorkspaceDraftCancelBlocksQueuedEnter",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-sources",
        "name": "TestWorkspaceSourcesNavigationIsScopedToDraft",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 356,
        "endLine": 389,
        "proves": "Stale navigation is ignored and a valid sources visit returns to the same draft.",
        "limits": "Exercises message routing without native terminal input.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.840114281Z",
          "scope": "TestWorkspaceSourcesNavigationIsScopedToDraft",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-sources-submit",
        "name": "TestWorkspaceSourcesNavigationRejectedAfterSubmission",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 391,
        "endLine": 400,
        "proves": "A queued source navigation cannot interrupt an already submitted launch.",
        "limits": "Uses the fake session action port.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.843762081Z",
          "scope": "TestWorkspaceSourcesNavigationRejectedAfterSubmission",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-quit",
        "name": "TestWorkspaceDraftCtrlCQuits",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/launch_focus_internal_test.go",
        "line": 402,
        "endLine": 413,
        "proves": "Ctrl+C from the form produces a quit message.",
        "limits": "Checks the coordinator command.",
        "reviewedHash": "e86f812b702fe9c0f28a16945fb4a45c793251c98d110b7aa096e251f2e46874",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.848029621Z",
          "scope": "TestWorkspaceDraftCtrlCQuits",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-draft",
        "name": "TestSessionLauncherWorkspaceDraft",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "line": 181,
        "endLine": 220,
        "proves": "Initial labels match defaults and picker Enter is independent from form Enter.",
        "limits": "Checks view strings and callbacks at a configured minimum-sized view.",
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.31856863Z",
          "scope": "TestSessionLauncherWorkspaceDraft",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-promote",
        "name": "TestSessionLauncherPromotesSubWorkspace",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "line": 222,
        "endLine": 243,
        "proves": "Promoting a sub-workspace submits it once as the main workspace.",
        "limits": "Checks the view callback payload.",
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.3197446Z",
          "scope": "TestSessionLauncherPromotesSubWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-editor-promote",
        "name": "TestCardEditorPromotesSubWorkspace",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_draft_test.go",
        "line": 170,
        "endLine": 188,
        "proves": "The same role change removes the duplicate in the editor draft.",
        "limits": "Does not save a real card.",
        "reviewedHash": "f0ebd5bd16ae25ef8ac2e6d57a1b65265a5e15ce0a43f5a3b0a1f88eeb505f7c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.304531154Z",
          "scope": "TestCardEditorPromotesSubWorkspace",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-picker-quit",
        "name": "TestWorkspacePickerCtrlCMatchesEditor",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "line": 245,
        "endLine": 275,
        "proves": "Ctrl+C produces the same command type in both pickers.",
        "limits": "Checks the main workspace picker.",
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.324292051Z",
          "scope": "TestWorkspacePickerCtrlCMatchesEditor",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-picker-search",
        "name": "TestWorkspacePicker_EscapeBehavior",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/workspace_picker_test.go",
        "line": 180,
        "endLine": 208,
        "proves": "Escape clears the query before cancelling the shared picker.",
        "limits": "Calls the picker model directly.",
        "reviewedHash": "2b3e2e4efc955282f3e19101aa8d0a0576dd8a48c9488d80067e56e1cab7c9b2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.37173018Z",
          "scope": "TestWorkspacePicker_EscapeBehavior",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-picker-size",
        "name": "TestWorkspacePicker_SmallTerminal",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/workspace_picker_test.go",
        "line": 341,
        "endLine": 361,
        "proves": "Exercises the shared picker with a small terminal size.",
        "limits": "Does not assert the full launch form layout.",
        "reviewedHash": "2b3e2e4efc955282f3e19101aa8d0a0576dd8a48c9488d80067e56e1cab7c9b2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.386569122Z",
          "scope": "TestWorkspacePicker_SmallTerminal",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-transport",
        "name": "TestRealServiceLifecycleResultsOverMCP",
        "method": "automated",
        "integration": "project",
        "file": "internal/mcp/server_test.go",
        "line": 352,
        "endLine": 982,
        "proves": "Uses real HTTP discovery to launch with an unreferenced main workspace and two ordered sub-workspaces. Checks the copied files, excluded default, identical replay, reordered-ID conflict and no-grant discovery denial.",
        "limits": "Uses local directories and a generic test process without a model provider.",
        "reviewedHash": "5b87cbbbe6c9ed9106d9e8879ad7c3475db7ef54dab4577a59f851ef1dabb63c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.178939167Z",
          "scope": "TestRealServiceLifecycleResultsOverMCP",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-retry",
        "name": "TestOperationRunnerCreatesOnceAndReplaysRequest",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 164,
        "endLine": 504,
        "proves": "Repeated create requests replay, and changed workspace IDs conflict.",
        "limits": "Checks the service operation runner.",
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.441661693Z",
          "scope": "TestOperationRunnerCreatesOnceAndReplaysRequest",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-admission",
        "name": "TestScopedLaunchRevalidatesChangedCardBeforePublication",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/membership_internal_test.go",
        "line": 403,
        "endLine": 458,
        "proves": "A card changed during activation cannot publish an obsolete launch.",
        "limits": "Exercises the retained admission rule on the default path.",
        "reviewedHash": "c87969fee4dfc1c9298b4816c20b219dafaa07c8651dde6743035470ae63ce17",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.874727238Z",
          "scope": "TestScopedLaunchRevalidatesChangedCardBeforePublication",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-manifest",
        "name": "TestSharedWorkspaceLaunchMetadataTracksSelection",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/workspace_test.go",
        "line": 1051,
        "endLine": 1101,
        "proves": "A later main-only launch reports no selected copies while preserving the shared manifest.",
        "limits": "Uses the manager directly.",
        "reviewedHash": "159a0b87ec6b440580373e7d025d2b8190cfb37c41fe91339dc30627e4fb2553",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.554813698Z",
          "scope": "TestSharedWorkspaceLaunchMetadataTracksSelection",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-copy",
        "name": "TestLaunchCopiesSubWorkspaceAndRetainsManagedEdits",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/workspace_test.go",
        "line": 402,
        "endLine": 471,
        "proves": "Managed copies persist and retain edits through another launch.",
        "limits": "Uses the manager directly.",
        "reviewedHash": "159a0b87ec6b440580373e7d025d2b8190cfb37c41fe91339dc30627e4fb2553",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.277593759Z",
          "scope": "TestLaunchCopiesSubWorkspaceAndRetainsManagedEdits",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-cleanup",
        "name": "TestFailedTemporaryLaunchRemovesSessionRoot",
        "method": "automated",
        "integration": "project",
        "file": "internal/session/workspace_test.go",
        "line": 473,
        "endLine": 506,
        "proves": "Failed temporary preparation removes the new session root.",
        "limits": "Uses an induced manager failure.",
        "reviewedHash": "159a0b87ec6b440580373e7d025d2b8190cfb37c41fe91339dc30627e4fb2553",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.287234841Z",
          "scope": "TestFailedTemporaryLaunchRemovesSessionRoot",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-relaunch-override",
        "name": "TestLaunchWorkspaceOverridesDoNotChangeCard",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/session_actions_internal_test.go",
        "line": 233,
        "endLine": 293,
        "proves": "The overridden directory survives stop and relaunch and the saved card retains its original workspace.",
        "limits": "Uses a single explicit ID.",
        "reviewedHash": "e2870b54ecd260896b9782a8394e38f4a5c45eaa20ac8eb8d091c43fdc74aff7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.991518976Z",
          "scope": "TestLaunchWorkspaceOverridesDoNotChangeCard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-relaunch-baseline",
        "name": "TestServiceRelaunchPreservesSavedWorkspaceIdentity",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/service_test.go",
        "line": 1497,
        "endLine": 1575,
        "proves": "Relaunch reuses saved paths after card changes.",
        "limits": "Exercises the retained default launch path.",
        "reviewedHash": "1ad3bdac27c523185d2eb1fa3cbff4801920b7c15c31765775f186d985f588f7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.865585499Z",
          "scope": "TestServiceRelaunchPreservesSavedWorkspaceIdentity",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-launch-flow",
        "name": "TestFullSessionLaunchFlow",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/integration_test.go",
        "line": 23,
        "endLine": 151,
        "proves": "The confirmation reaches launch completion through coordinator and service.",
        "limits": "Local test fixture without a native provider.",
        "reviewedHash": "b490df4ae553b790329f3356c2a722efae0de8f9e8c9dd01b0b0163d12b0b91e",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.751007464Z",
          "scope": "TestFullSessionLaunchFlow",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-warning",
        "name": "TestSessionLauncher_PersistFailureStillOffersAttach",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/session_launcher_test.go",
        "line": 53,
        "endLine": 97,
        "proves": "A persistence warning still permits naming and attachment.",
        "limits": "Uses a supplied lifecycle result.",
        "reviewedHash": "d2a35f3d77fc4e93d3a29699a8d0fc9aa05f053d9649c768855ac0603b9c8c4b",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.31421096Z",
          "scope": "TestSessionLauncher_PersistFailureStillOffersAttach",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-workspace-service",
        "name": "TestListWorkspacesAuthorizationAndRegistry",
        "file": "internal/api/workspace_discovery_test.go",
        "proves": "Checks authorization before registry reads, same-name ordering by ID, projected fields, empty results and registry errors.",
        "limits": "Uses a service-level registry probe and local activation credentials.",
        "method": "automated",
        "integration": "project",
        "line": 26,
        "endLine": 114,
        "reviewedHash": "1eb2ad707fba0f9ea2e834c060e43bcfc66b24ba51842ed270ef37bf192295f0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:35.006526287Z",
          "scope": "TestListWorkspacesAuthorizationAndRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-workspace-scopes",
        "name": "TestDashboardScopeOverHTTP",
        "file": "internal/mcp/dashboard_scope_test.go",
        "proves": "Two callers in separate dashboards get the same workspace list and only their scoped card and session data.",
        "limits": "Uses local fixtures for two dashboards and an unreferenced workspace.",
        "method": "automated",
        "integration": "project",
        "line": 22,
        "endLine": 228,
        "reviewedHash": "9ae8d1dc1a1c03913409bba5ce082e3cd25246c99ecb5330b75f599c31681e66",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.685915157Z",
          "scope": "TestDashboardScopeOverHTTP",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-workspace-registration",
        "name": "TestMCPRegistersLifecycleAndDiscoveryTools",
        "file": "internal/mcp/server_test.go",
        "proves": "The tools list includes list_workspaces, which returns an empty items array for an empty fixture.",
        "limits": "Uses the discovery registrar fixture.",
        "method": "automated",
        "integration": "project",
        "line": 229,
        "endLine": 349,
        "reviewedHash": "5b87cbbbe6c9ed9106d9e8879ad7c3475db7ef54dab4577a59f851ef1dabb63c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.723380089Z",
          "scope": "TestMCPRegistersLifecycleAndDiscoveryTools",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "workspace-feature-workspace-error",
        "name": "TestMCPWorkspaceDiscoveryReadFailure",
        "file": "internal/mcp/server_test.go",
        "proves": "The tool reports a registry read failure as an MCP error.",
        "limits": "Uses an injected error from the discovery registrar fixture.",
        "method": "automated",
        "integration": "project",
        "line": 1052,
        "endLine": 1085,
        "reviewedHash": "5b87cbbbe6c9ed9106d9e8879ad7c3475db7ef54dab4577a59f851ef1dabb63c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:33.195264138Z",
          "scope": "TestMCPWorkspaceDiscoveryReadFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-source-read",
        "name": "TestCardEditorChoicesSkillSources",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/configuration_sources_test.go",
        "line": 259,
        "endLine": 302,
        "proves": "Checks two source roots, IDs, original names and a built-in flag through the real repository.",
        "limits": "Temporary source folders and in-process API.",
        "reviewedHash": "c686e3adfee6cc943c8347059046e6fa63d950c1059483a1b558fab85d9100b8",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:35.027029478Z",
          "scope": "TestCardEditorChoicesSkillSources",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-width",
        "name": "TestSkillLabelsRemainDistinctWhenRendered",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 64,
        "endLine": 89,
        "proves": "Checks distinct focused rows and bounds at 80 columns for ordinary and repeated source basenames.",
        "limits": "Renders a Go component at 80×24.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.145849917Z",
          "scope": "TestSkillLabelsRemainDistinctWhenRendered",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-sanitized",
        "name": "TestSkillLabelsDistinguishSanitizedSources",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 107,
        "endLine": 133,
        "proves": "Checks distinct rows for tab-versus-space folders and searches for the original source text.",
        "limits": "In-process render and direct search-query input.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.150473977Z",
          "scope": "TestSkillLabelsDistinguishSanitizedSources",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-deep-path",
        "name": "TestDiscoveredDeepSourcesKeepDistinguishingComponents",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 372,
        "endLine": 395,
        "proves": "Checks source folder, project and marketplace components remain recognizable for four discovered skills.",
        "limits": "Temporary directory discovery and rendered output.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.178167052Z",
          "scope": "TestDiscoveredDeepSourcesKeepDistinguishingComponents",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-filter",
        "name": "TestFittedSkillCollisionsRemainDistinctWhileFiltered",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 341,
        "endLine": 370,
        "proves": "Checks fitted rows stay distinct and a selected row keeps its label after filtering.",
        "limits": "In-process selected-only filter.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.172660261Z",
          "scope": "TestFittedSkillCollisionsRemainDistinctWhileFiltered",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-refresh",
        "name": "TestCardEditorSkillLabelsAndSelections",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 21,
        "endLine": 62,
        "proves": "Checks labels, searches, failed refresh retention and selection continuity after refresh.",
        "limits": "Simulates successful and failed option reads.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.143950326Z",
          "scope": "TestCardEditorSkillLabelsAndSelections",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-cursor",
        "name": "TestSelectedOnlySkillCursorNormalizesAfterRegistryRefresh",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_test.go",
        "line": 138,
        "endLine": 158,
        "proves": "Checks that Space toggles the visible skill after a selected-only list shrinks.",
        "limits": "Existing unchanged key-handler test.",
        "reviewedHash": "ea3731dd18253155280647a4c78b98ef9b808b9de498ca3f60f679aa78fdc0e2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.192863455Z",
          "scope": "TestSelectedOnlySkillCursorNormalizesAfterRegistryRefresh",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-cache",
        "name": "TestFittedLabelsCachedAcrossRedraws",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/capability_labels_cache_test.go",
        "line": 22,
        "endLine": 55,
        "proves": "Counts repeated fit calls across query and cursor changes, then checks width and inventory invalidation.",
        "limits": "Uses 500 synthetic entries and measures fit calls.",
        "reviewedHash": "458471ef2afeef0cf32b2b3320efb73ebd220a8fe7a7002d38327882ce3ea223",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:54.79015803Z",
          "scope": "TestFittedLabelsCachedAcrossRedraws",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-save",
        "name": "TestEditorSavesDuplicateSkillIDsAndCanonicalNames",
        "method": "automated",
        "integration": "project",
        "file": "internal/api/card_editor_test.go",
        "line": 232,
        "endLine": 284,
        "proves": "Saves both original IDs and rereads both canonical registry names.",
        "limits": "Exercises card creation with temporary repository files.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.858796637Z",
          "scope": "TestEditorSavesDuplicateSkillIDsAndCanonicalNames",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-mcp",
        "name": "TestDecoratedMCPCLIAutoSelection",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_skill_labels_test.go",
        "line": 91,
        "endLine": 105,
        "proves": "Exercises the Space key in the MCP list and verifies selection of the bundled skill with a decorated name.",
        "limits": "Uses in-process editor interaction and a controlled fixture.",
        "reviewedHash": "9213715863fc155ac7ce4d5cd375a17fb5d2b459434ac95b5fb2309aaf701be2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:01.149296957Z",
          "scope": "TestDecoratedMCPCLIAutoSelection",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-skills-duplicate-skill-e2e",
        "name": "TestDuplicateSkillLabelsJourney",
        "method": "automated",
        "integration": "project",
        "kind": "End-to-end terminal test",
        "file": "tests/e2e/duplicate_skills_test.go",
        "line": 26,
        "endLine": 45,
        "reviewedHash": "d87a238c3e64ebfec87e23795727e411d8b865f4f96e09348e1f976e670587d8",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestDuplicateSkillLabelsJourney$' -count=1 -timeout=3m -v",
          "at": "2026-12-12T00:55:27.12011821Z",
          "scope": "TestDuplicateSkillLabelsJourney",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "proves": "Builds and drives the real Kankuro editor, discovers two copies of format, and checks that both source-labelled rows are visible before each screenshot.",
        "limits": "The isolated fixture hides the Personas and MCPs sections. The test exercises opening and resizing the editor without running an agent."
      },
      {
        "id": "duplicate-skills-duplicate-skill-run-record",
        "name": "Duplicate skills E2E run record",
        "method": "automated",
        "integration": "project",
        "kind": "Generated result.json",
        "file": "tmp/terminal-evidence/skills/result.json",
        "reviewedHash": "d9359d27ad2e7c5d11e797f74cd7bb8fed03fb962113d565293cb97f3a106652",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestDuplicateSkillLabelsJourney$' -count=1 -timeout=3m -v",
          "at": "2026-12-12T00:55:27.12011821Z",
          "scope": "TestDuplicateSkillLabelsJourney run record",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "proves": "Records the run command, source fingerprint, timestamps, result, and the two screenshot checkpoints with their terminal sizes and assertions.",
        "limits": "This record covers the model-free duplicate-skills journey. The screenshots document the reached states."
      },
      {
        "id": "editor-photo-scroll",
        "name": "TestCardEditorScrolledResizeKeepsPhotoWhole",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "line": 950,
        "endLine": 976,
        "proves": "Checks the intact or absent photo across a scrolled resize, retained focus, and the separator when the taller size returns.",
        "limits": "Rendered Go view and key messages. No pixel comparison or agent launch.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.852774522Z",
          "scope": "TestCardEditorScrolledResizeKeepsPhotoWhole",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-photo-resize",
        "name": "TestCardEditorPuppetPhotoFrameOnResize",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "line": 839,
        "endLine": 872,
        "proves": "Checks the 14×7 and 18×10 outer frames, visible Workspace fields, and the optional separator at 120×40.",
        "limits": "Rendered Go view and key messages. No pixel comparison or agent launch.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.733276361Z",
          "scope": "TestCardEditorPuppetPhotoFrameOnResize",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-photo-art",
        "name": "TestCardEditorPuppetPhotoCentersAndClipsArt",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "line": 915,
        "endLine": 948,
        "proves": "Checks that custom art is centered and wide text is clipped inside the frame.",
        "limits": "Rendered Go view and key messages. No pixel comparison or agent launch.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.750800651Z",
          "scope": "TestCardEditorPuppetPhotoCentersAndClipsArt",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-responsive-panes",
        "name": "TestCardEditorFrameAndCapabilityColumns",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "line": 529,
        "endLine": 546,
        "proves": "Checks frame and capability column placement on both sides of the three-column breakpoint.",
        "limits": "Rendered Go view and key messages. No pixel comparison or agent launch.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.658755761Z",
          "scope": "TestCardEditorFrameAndCapabilityColumns",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-pane-height",
        "name": "TestCardEditorGrowsCapabilityPanesUpToTwentyItems",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks that all three panes cap at twenty entries for inventories above twenty, including twenty-one and twenty-two, and that the frame reaches the last-row legend.",
        "limits": "Asserts the Go view and key messages. The project terminal journey independently checks a populated Skills pane.",
        "line": 449,
        "endLine": 469,
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.636568771Z",
          "scope": "TestCardEditorGrowsCapabilityPanesUpToTwentyItems",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-gap-compaction",
        "name": "TestCardEditorRemovesGapsBeforeShrinkingCapabilityPanes",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks optional field gaps on the left of the portrait while the Skills list keeps twenty rows through the tested resizes.",
        "limits": "Asserts the Go view and key messages. The project terminal journey independently checks a populated Skills pane.",
        "line": 491,
        "endLine": 527,
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.647565591Z",
          "scope": "TestCardEditorRemovesGapsBeforeShrinkingCapabilityPanes",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-height-error-banner",
        "name": "TestCardEditorUsesTerminalHeightWithAndWithoutError",
        "file": "internal/ui/card_editor_async_internal_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks that the coordinator reserves the displayed error rows and keeps the editor border and legend at the bottom, including after clearing the error.",
        "limits": "Asserts the Go view and key messages. The project terminal journey independently checks a populated Skills pane.",
        "line": 80,
        "endLine": 101,
        "reviewedHash": "0b71a24812fa78f55138dd11396b2b47a9f3984b967283fbb3457c1d71cf5bca",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.647441047Z",
          "scope": "TestCardEditorUsesTerminalHeightWithAndWithoutError",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "editor-height-terminal",
        "name": "TestCardEditorHeightJourney",
        "file": "tests/e2e/duplicate_skills_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "End-to-end terminal test",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestCardEditorHeightJourney$' -count=1 -timeout=3m -v",
          "at": "2026-12-12T00:52:09.718858432Z",
          "scope": "TestCardEditorHeightJourney",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "proves": "Checks twenty skill rows at 160×60, two at 80×24, terminal legend placement, and selected skill retention across resizes.",
        "limits": "The isolated fixture displays Skills. The run makes no agent or model calls.",
        "line": 47,
        "endLine": 71,
        "reviewedHash": "d87a238c3e64ebfec87e23795727e411d8b865f4f96e09348e1f976e670587d8"
      },
      {
        "id": "editor-height-terminal-record",
        "name": "Responsive editor run record",
        "file": "tmp/terminal-evidence/skills/card-editor-height/result.json",
        "method": "automated",
        "integration": "project",
        "kind": "Generated result.json",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestCardEditorHeightJourney$' -count=1 -timeout=3m -v",
          "at": "2026-12-12T00:52:09.718858432Z",
          "scope": "TestCardEditorHeightJourney run record",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "reviewedHash": "0fe1b76eb171f266736b3c9aa55f7f2ea9dda959dca335d13efd3c0ecb9078f3",
        "proves": "Records the source fingerprint, execution result, and terminal dimensions and assertions for both captures.",
        "limits": "The rendered snapshots are recorded separately."
      },
      {
        "id": "editor-aligned-list-starts",
        "name": "TestCardEditorAlignsShortAndOverflowingLists",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks that the first item of an overflowing Skills pane lines up with a single MCP item.",
        "limits": "Measures rows of the rendered Go view.",
        "line": 476,
        "endLine": 489,
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.640009001Z",
          "scope": "TestCardEditorAlignsShortAndOverflowingLists",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "agy-trust-argv",
        "name": "TestAgyResumeRegistry",
        "file": "internal/driver/agy_test.go",
        "line": 16,
        "endLine": 28,
        "method": "automated",
        "integration": "project",
        "proves": "The built-in driver supplies the exact resume vector for an opaque ID and omits it for an empty ID.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "91899b6190197ff0240526a565812badb921396b315db51a216d72a438d76614",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.435535362Z",
          "scope": "TestAgyResumeRegistry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-settings",
        "name": "TestAgyTrustPreservesSettingsAndRemovesExactPaths",
        "file": "internal/driver/agy_test.go",
        "line": 81,
        "endLine": 129,
        "method": "automated",
        "integration": "project",
        "proves": "Removal drops duplicate exact entries and preserves other values and permissions.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "91899b6190197ff0240526a565812badb921396b315db51a216d72a438d76614",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.436216062Z",
          "scope": "TestAgyTrustPreservesSettingsAndRemovesExactPaths",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-invalid",
        "name": "TestAgyTrustInvalid",
        "file": "internal/driver/trust_test.go",
        "line": 537,
        "endLine": 552,
        "method": "automated",
        "integration": "project",
        "proves": "Malformed input and invalid trust field types leave settings unchanged.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "d1a5ed896258386c5b04c0ece48d45d2f51d841ee714a7047492940c9e8126eb",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.434738282Z",
          "scope": "TestAgyTrustInvalid",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-symlink",
        "name": "TestAgyTrustUpdatesSettingsSymlinkTarget",
        "file": "internal/driver/agy_test.go",
        "line": 205,
        "endLine": 225,
        "method": "automated",
        "integration": "project",
        "proves": "The update reaches the settings target and preserves its symlink.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "91899b6190197ff0240526a565812badb921396b315db51a216d72a438d76614",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:31.439715752Z",
          "scope": "TestAgyTrustUpdatesSettingsSymlinkTarget",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-activate",
        "name": "TestAgyResumeLifecycleUsesSelectedNativeID",
        "file": "internal/session/agy_resume_test.go",
        "line": 79,
        "endLine": 168,
        "method": "automated",
        "integration": "project",
        "proves": "The simulated child observes trust before spawn and gets the correct fresh, resume, and new-conversation arguments.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "9ac76ca39ac353afc9252bc43bada20bc94abdf0cb08544d0b3f361234eeb464",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.985567187Z",
          "scope": "TestAgyResumeLifecycleUsesSelectedNativeID",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-multiple",
        "name": "TestTemporarySessionTrustCleanupSurvivesRestartAndCanRetry",
        "file": "internal/session/trust_removal_test.go",
        "line": 48,
        "endLine": 180,
        "method": "automated",
        "integration": "project",
        "proves": "Codex and Claude grants survive a switch and restart, then both are removed after the failed cleanup is retried.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "309c4477301fb91a021c4219283ddd157d452b44fcec58256a69ff223c98001f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.045316823Z",
          "scope": "TestTemporarySessionTrustCleanupSurvivesRestartAndCanRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-original",
        "name": "TestNonTemporarySessionDeletionPreservesTrust",
        "file": "internal/session/trust_removal_test.go",
        "line": 183,
        "endLine": 213,
        "method": "automated",
        "integration": "project",
        "proves": "Original workspace deletion retains existing Codex and Claude trust.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "309c4477301fb91a021c4219283ddd157d452b44fcec58256a69ff223c98001f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.048638593Z",
          "scope": "TestNonTemporarySessionDeletionPreservesTrust",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-generic",
        "name": "TestTemporaryGenericTrustIgnoresAllMalformedSettings",
        "file": "internal/session/workspace_trust_review_test.go",
        "line": 40,
        "endLine": 59,
        "method": "automated",
        "integration": "project",
        "proves": "A new generic-only temporary session deletes successfully with all supported provider settings malformed.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "89cf415f4e9e0438b97eff9fc085d13cd35f3b2d517c4e56c32493d068e64a29",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.560585609Z",
          "scope": "TestTemporaryGenericTrustIgnoresAllMalformedSettings",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-legacy",
        "name": "TestLegacyTrustSweepAfterSwitchContinuesPastErrors",
        "file": "internal/session/workspace_trust_review_test.go",
        "line": 96,
        "endLine": 153,
        "method": "automated",
        "integration": "project",
        "proves": "A legacy session without a checkpoint still sweeps all drivers after a switch and continues past a real error.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "89cf415f4e9e0438b97eff9fc085d13cd35f3b2d517c4e56c32493d068e64a29",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.573233802Z",
          "scope": "TestLegacyTrustSweepAfterSwitchContinuesPastErrors",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-rollback",
        "name": "TestFailedLaunchUsesValidatedTrustWhenRecordDisappears",
        "file": "internal/session/workspace_trust_rollback_unix_internal_test.go",
        "line": 21,
        "endLine": 25,
        "method": "automated",
        "integration": "project",
        "proves": "In both empty and tracked cases, rollback uses the validated records even when the checkpoint disappears after being opened.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "7ee223184747faaa7f0fe9f02940e8508f765b09687eb74b00818bcd733a711a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.954320926Z",
          "scope": "TestFailedLaunchUsesValidatedTrustWhenRecordDisappears",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-restore",
        "name": "TestNewLaunchRestoresMissingTrustRecordBeforePreparation",
        "file": "internal/session/workspace_trust_rollback_test.go",
        "line": 32,
        "endLine": 68,
        "method": "automated",
        "integration": "project",
        "proves": "A new launch recreates its tracking record before preparation if it was removed during workspace setup.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "76b096b18baa8ec4c819e896b9ea6f3024b3d8aca192fa04fde94f8b0884441d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.605771308Z",
          "scope": "TestNewLaunchRestoresMissingTrustRecordBeforePreparation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-mismatch",
        "name": "TestFailedLaunchRejectsSiblingTrustRecord",
        "file": "internal/session/workspace_trust_rollback_test.go",
        "line": 71,
        "endLine": 132,
        "method": "automated",
        "integration": "project",
        "proves": "Rollback refuses to use a checkpoint bound to a sibling directory.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "76b096b18baa8ec4c819e896b9ea6f3024b3d8aca192fa04fde94f8b0884441d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.610110678Z",
          "scope": "TestFailedLaunchRejectsSiblingTrustRecord",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-missing",
        "name": "TestFailedLaunchRetainsWorkspaceWhenTrustRecordDisappearsAfterPreparation",
        "file": "internal/session/workspace_trust_rollback_test.go",
        "line": 135,
        "endLine": 181,
        "method": "automated",
        "integration": "project",
        "proves": "When the checkpoint is already missing at validation after preparation, rollback reports unresolved cleanup and retains the workspace.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "76b096b18baa8ec4c819e896b9ea6f3024b3d8aca192fa04fde94f8b0884441d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.613856859Z",
          "scope": "TestFailedLaunchRetainsWorkspaceWhenTrustRecordDisappearsAfterPreparation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-nowrite",
        "name": "TestAgyPreRenameFailurePreservesOnlyEarlierTrust",
        "file": "internal/session/trust_removal_test.go",
        "line": 384,
        "endLine": 477,
        "method": "automated",
        "integration": "project",
        "proves": "A proven pre-rename failure clears a first obligation and retains an earlier one.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "309c4477301fb91a021c4219283ddd157d452b44fcec58256a69ff223c98001f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:46.092449066Z",
          "scope": "TestAgyPreRenameFailurePreservesOnlyEarlierTrust",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-uncertain",
        "name": "TestUncertainPreparationKeepsTrustObligation",
        "file": "internal/session/workspace_trust_review_test.go",
        "line": 216,
        "endLine": 275,
        "method": "automated",
        "integration": "project",
        "proves": "A simulated uncertain write preserves its cleanup obligation until removal succeeds.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "89cf415f4e9e0438b97eff9fc085d13cd35f3b2d517c4e56c32493d068e64a29",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.585242504Z",
          "scope": "TestUncertainPreparationKeepsTrustObligation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-checkpoint",
        "name": "TestTrustCleanupCheckpointSurvivesResidualRetry",
        "file": "internal/session/workspace_trust_review_test.go",
        "line": 156,
        "endLine": 213,
        "method": "automated",
        "integration": "project",
        "proves": "A session-record deletion failure leaves an empty checkpoint, so residual retry skips unrelated settings.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "89cf415f4e9e0438b97eff9fc085d13cd35f3b2d517c4e56c32493d068e64a29",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:56.578772053Z",
          "scope": "TestTrustCleanupCheckpointSurvivesResidualRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-overlap",
        "name": "TestOverlappingDashboardCascadesRetainSharedCheckpoints",
        "file": "internal/api/dashboard_deletion_internal_test.go",
        "line": 340,
        "endLine": 433,
        "method": "automated",
        "integration": "project",
        "proves": "Completing the first dashboard cascade retains the checkpoint until the second cascade also finishes.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "dc5ee65b18a9fe15601712974cc5a67724b4bd355b5e65b6fe6079eb5d062ef7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.715422888Z",
          "scope": "TestOverlappingDashboardCascadesRetainSharedCheckpoints",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-card",
        "name": "TestDashboardAndCardCascadesSharePendingTrustCheckpoint",
        "file": "internal/api/card_cleanup_internal_test.go",
        "line": 226,
        "endLine": 294,
        "method": "automated",
        "integration": "project",
        "proves": "Overlapping card and dashboard cascades preserve evidence for their shared pending workspace.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "b52f2d3dd2585929ba9f1192713254a8539d9ecb307988d26e7abb7ea592589e",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.839103425Z",
          "scope": "TestDashboardAndCardCascadesSharePendingTrustCheckpoint",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-finalized",
        "name": "TestDashboardFinalizedCheckpointRetirementCanRetry",
        "file": "internal/api/dashboard_deletion_internal_test.go",
        "line": 458,
        "endLine": 541,
        "method": "automated",
        "integration": "project",
        "proves": "Startup reclaims a finalized cascade checkpoint, and a retry keeps errors from unrelated damaged records out of the deletion result.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "dc5ee65b18a9fe15601712974cc5a67724b4bd355b5e65b6fe6079eb5d062ef7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.73996249Z",
          "scope": "TestDashboardFinalizedCheckpointRetirementCanRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-legacy-path",
        "name": "TestDashboardLegacyRelativeWorkspaceRetry",
        "file": "internal/api/dashboard_deletion_internal_test.go",
        "line": 544,
        "endLine": 620,
        "method": "automated",
        "integration": "project",
        "proves": "A checkpoint written from a legacy relative path survives replay using the absolute manifest path.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "dc5ee65b18a9fe15601712974cc5a67724b4bd355b5e65b6fe6079eb5d062ef7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.75269606Z",
          "scope": "TestDashboardLegacyRelativeWorkspaceRetry",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-unreadable",
        "name": "TestUnreadableSessionsDirectoryPreservesCheckpoint",
        "file": "internal/session/workspace_trust_startup_internal_test.go",
        "line": 83,
        "endLine": 143,
        "method": "automated",
        "integration": "project",
        "proves": "An unreadable sessions directory is reported and the existing checkpoint survives.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "c305f5677e497d56cb4686b587006ea5138d97eeae59a134a7d510c3dbc6d11d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.957976146Z",
          "scope": "TestUnreadableSessionsDirectoryPreservesCheckpoint",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agy-trust-targeted",
        "name": "TestIncompleteInventoryDoesNotFailTargetedDeletion",
        "file": "internal/session/workspace_trust_startup_internal_test.go",
        "line": 153,
        "endLine": 221,
        "method": "automated",
        "integration": "project",
        "proves": "Unrelated startup errors defer retirement without failing completed deletion, while a target trust error remains visible.",
        "limits": "Isolated Go fixture with simulated agents where a process is needed.",
        "reviewedHash": "c305f5677e497d56cb4686b587006ea5138d97eeae59a134a7d510c3dbc6d11d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:39.961134956Z",
          "scope": "TestIncompleteInventoryDoesNotFailTargetedDeletion",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-guide-copy-record",
        "file": "internal/api/card_editor_test.go",
        "name": "TestDuplicateCardDraftCreatesIndependentCard",
        "line": 286,
        "endLine": 334,
        "method": "automated",
        "integration": "project",
        "proves": "Checks the suffix, writable draft, source preservation, copied switches and defaults for YAML-only fields. Also rejects a missing source.",
        "limits": "Uses the real file repository through the service.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.862211377Z",
          "scope": "TestDuplicateCardDraftCreatesIndependentCard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-guide-foreign-copy",
        "file": "internal/api/card_editor_test.go",
        "name": "TestDuplicateSharedForeignCardBelongsToCurrentDashboard",
        "line": 336,
        "endLine": 371,
        "method": "automated",
        "integration": "project",
        "proves": "Saves a copy of a shared card owned elsewhere and locates its new ID under the destination dashboard.",
        "limits": "The source is shared and visible.",
        "reviewedHash": "2c807c20a282cf58dcdbdb02b590ca2d9db094081a90bd7007a8a9e77d3248c6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:28.865762647Z",
          "scope": "TestDuplicateSharedForeignCardBelongsToCurrentDashboard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-guide-load-save",
        "file": "internal/ui/card_editor_async_internal_test.go",
        "name": "TestDuplicateCardEditorUsesCreateAndRejectsStaleLoad",
        "line": 282,
        "endLine": 302,
        "method": "automated",
        "integration": "project",
        "proves": "Delivers an older result after a newer duplicate load and verifies only the newer draft is sent once through create.",
        "limits": "Uses a fake editor port and invokes the coordinator request and save callbacks.",
        "reviewedHash": "0b71a24812fa78f55138dd11396b2b47a9f3984b967283fbb3457c1d71cf5bca",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.736762672Z",
          "scope": "TestDuplicateCardEditorUsesCreateAndRejectsStaleLoad",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-guide-reload",
        "file": "internal/ui/card_editor_async_internal_test.go",
        "name": "TestDuplicateEditorReloadPreservesSourceAndCreatePath",
        "line": 304,
        "endLine": 327,
        "method": "automated",
        "integration": "project",
        "proves": "Sends Ctrl+R through Coordinator.Update, checks the restored suffix and blank edit ID, then verifies a create request.",
        "limits": "Uses a fake editor port and invokes the save callback.",
        "reviewedHash": "0b71a24812fa78f55138dd11396b2b47a9f3984b967283fbb3457c1d71cf5bca",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.744157693Z",
          "scope": "TestDuplicateEditorReloadPreservesSourceAndCreatePath",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "duplicate-guide-shortcut",
        "file": "internal/ui/views/dashboard_test.go",
        "name": "TestDashboardDuplicateShortcut",
        "line": 745,
        "endLine": 804,
        "method": "automated",
        "integration": "project",
        "proves": "Covers search, filtered selection, Sessions focus, empty and deletion-retry cases, and visible card and navigation hints at 80 columns.",
        "limits": "Exercises the dashboard model and rendered text.",
        "reviewedHash": "3e5ccd1052fd349fa21243de809543c2265e1261db086aff26c22f99625399af",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.766757964Z",
          "scope": "TestDashboardDuplicateShortcut",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "duplicate-guide-footer-back",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "name": "TestScopedDashboardFooterKeepsBackNavigationAtMinimumWidth",
        "line": 865,
        "endLine": 878,
        "method": "automated",
        "integration": "project",
        "proves": "Checks Esc and quit in both panes. The unchanged assertion passed at both endpoints.",
        "limits": "Checks render text. The new shortcut test checks Duplicate specifically.",
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:06.568736283Z",
          "scope": "TestScopedDashboardFooterKeepsBackNavigationAtMinimumWidth",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "duplicate-guide-existing-async",
        "file": "internal/ui/card_editor_async_internal_test.go",
        "name": "TestCardEditorAsyncRejectsOldLoadsAndFailedReloadRetainsDraft",
        "line": 59,
        "endLine": 78,
        "method": "automated",
        "integration": "project",
        "proves": "Checks that the older load cannot replace the newer selected card. A failed reload keeps the unsaved name and revision and surfaces an error.",
        "limits": "Starts at the coordinator request and uses a fake editor port.",
        "reviewedHash": "0b71a24812fa78f55138dd11396b2b47a9f3984b967283fbb3457c1d71cf5bca",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:38.639366946Z",
          "scope": "TestCardEditorAsyncRejectsOldLoadsAndFailedReloadRetainsDraft",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "agent-card-header",
        "name": "TestSessionCenterReportAttribution",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks theme styling, stable attribution after session and card renames, the saved card ID fallback, and unknown legacy authors.",
        "limits": "Uses a rendered component with retained report data.",
        "line": 51,
        "endLine": 101,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.374009769Z",
          "scope": "TestSessionCenterReportAttribution",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "agent-card-breakpoint",
        "name": "TestDashboardOlderReportAtHeaderBreakpoint",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "At 96×24 and 97×24, the agent card name and time share one row, followed by the older report preview.",
        "limits": "Checks the center region with a Unicode name and two reports.",
        "line": 410,
        "endLine": 445,
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:05.198270615Z",
          "scope": "TestDashboardOlderReportAtHeaderBreakpoint",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "agent-card-warning-preview",
        "name": "TestDashboardCompactWideReportPreview",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "Checks that warnings leave room for the card name, timestamp and a real Unicode body excerpt.",
        "limits": "Uses fixed terminal sizes and a synthetic long warning.",
        "line": 569,
        "endLine": 597,
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:05.213417755Z",
          "scope": "TestDashboardCompactWideReportPreview",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "untracked-linked-worktree",
        "name": "TestCenterWorkspaceLinkedWorktreeStatus",
        "file": "internal/api/center_workspace_test.go",
        "method": "automated",
        "integration": "project",
        "proves": "An untracked-only linked worktree has an empty Git result and no warning.",
        "limits": "Checks one disposable linked Git worktree.",
        "line": 272,
        "endLine": 286,
        "reviewedHash": "7b4527169a20204075f52ca1f85cb9e386b2d74fbec9c037454a8f6df50f4a0c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.558835679Z",
          "scope": "TestCenterWorkspaceLinkedWorktreeStatus",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-history-agent-switch",
        "name": "TestCenterReportsKeepAgentAttributionAcrossSwitches",
        "file": "internal/api/center_test.go",
        "proves": "Records two completions through the authenticated reporting path, switches back to A, and verifies newest-first attribution after reloading the saved history.",
        "limits": "Uses isolated application fixtures without a model provider.",
        "method": "automated",
        "integration": "project",
        "line": 18,
        "endLine": 81,
        "reviewedHash": "17b1423fca4251e26aef8bb900952adda4eb386da59e38f7d129dd1d671bbc60",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.072541049Z",
          "scope": "TestCenterReportsKeepAgentAttributionAcrossSwitches",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "center-render-recorded-agent",
        "name": "TestDashboardReportsShowEachRecordedAgent",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "proves": "Shows B and A on separate reports while the session uses A, plus Unknown agent on an older report.",
        "limits": "Uses isolated application fixtures without a model provider.",
        "method": "automated",
        "integration": "project",
        "line": 345,
        "endLine": 371,
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:05.161217315Z",
          "scope": "TestDashboardReportsShowEachRecordedAgent",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "pagination-height",
        "name": "TestCardListRenderedHeight",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/card_list_test.go",
        "line": 241,
        "endLine": 251,
        "proves": "Checks that selected and unselected cards match the delegate height at three widths with a wide capability name.",
        "limits": "Uses a fixture card and the component renderer.",
        "reviewedHash": "7ad9f4efef1eff5ea2b037c2a849b680455e46217fac66f067f156519bec008a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:52.504111415Z",
          "scope": "TestCardListRenderedHeight",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "pagination-capacity",
        "name": "TestCardListPaginationCapacity",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/card_list_test.go",
        "line": 253,
        "endLine": 279,
        "proves": "Checks page totals, visible names and complete borders at 13, 14, 20 and 21 rows.",
        "limits": "Checks the first page of a four-card fixture.",
        "reviewedHash": "7ad9f4efef1eff5ea2b037c2a849b680455e46217fac66f067f156519bec008a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:52.508635035Z",
          "scope": "TestCardListPaginationCapacity",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "pagination-selection",
        "name": "TestCardListSelectionAfterRefreshAndFilter",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/card_list_test.go",
        "line": 281,
        "endLine": 304,
        "proves": "Checks selected card identity after resize and refresh, one match, empty results and clearing the search.",
        "limits": "Uses the card list model directly.",
        "reviewedHash": "7ad9f4efef1eff5ea2b037c2a849b680455e46217fac66f067f156519bec008a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:52.510422995Z",
          "scope": "TestCardListSelectionAfterRefreshAndFilter",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "pagination-dashboard",
        "name": "TestDashboardCardPaginationAtMinimumSize",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/views/dashboard_layout_test.go",
        "line": 894,
        "endLine": 940,
        "proves": "Checks visible card names, pane bounds, page count, navigation, resize and search at 80 columns.",
        "limits": "Uses a dashboard view fixture. The assertions inspect terminal text and geometry.",
        "reviewedHash": "f9477a512044206cff07f6fb12e08dfbec68edbc01f1d9476cc8331bc82eda91",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T22:00:13.908306657Z",
          "scope": "TestDashboardCardPaginationAtMinimumSize",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "pagination-card-widths",
        "name": "TestRenderCardItemStaysIntactAcrossWidths",
        "method": "automated",
        "integration": "project",
        "file": "internal/ui/components/card_render_layout_test.go",
        "line": 61,
        "endLine": 83,
        "proves": "Checks exact card rectangles across widths and selection states with long labels, wide Unicode and empty capability lists.",
        "limits": "Standalone renderer in compact geometry. The resize test covers expanded cards.",
        "reviewedHash": "271d1f728679a372c2eda78129dc278af984ba70fa3e6743aa9932f9c2361fe0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:53.276601757Z",
          "scope": "TestRenderCardItemStaysIntactAcrossWidths",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "settings-ev-settings-journey",
        "name": "TestSettingsInventoryJourney",
        "method": "automated",
        "integration": "project",
        "kind": "Terminal E2E",
        "file": "tests/e2e/settings_journey_test.go",
        "line": 13,
        "endLine": 68,
        "proves": "Opens Settings, navigates through the MCP form, returns to the draft and captures read-only and edit screens.",
        "limits": "Uses an empty source fixture and opens the MCP form without saving.",
        "reviewedHash": "245df5e5c24175caeb5a178203872ff1e38f1a84f951cff71370eac836e064f7",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
          "at": "2026-12-08T21:43:22.768Z",
          "scope": "TestSettingsInventoryJourney",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-mcp-journey",
        "name": "TestMCPManagerJourney",
        "method": "automated",
        "integration": "project",
        "kind": "Terminal E2E",
        "file": "tests/e2e/mcp_manager_test.go",
        "line": 27,
        "endLine": 113,
        "proves": "Creates, edits and deletes a custom server through the dashboard entry point, including canceling deletion. Checks stored identity and built-in retention.",
        "limits": "Exercises the dashboard route and a disposable registry.",
        "reviewedHash": "ba1ccee4ce79fd4dc5b53cd91740f3383f2d6e2068e189bde4f7e466f3ec3ba5",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
          "at": "2026-12-08T21:43:22.768Z",
          "scope": "TestMCPManagerJourney",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-wrap",
        "name": "TestSettingsInventoryWrapsLongEntries",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/settings_inventory_test.go",
        "line": 60,
        "endLine": 93,
        "proves": "Finds distinct long path suffixes and the end of an MCP name by scrolling an 80-column view.",
        "limits": "Uses simulated keys and measures rendered terminal columns.",
        "reviewedHash": "e1dbfc1acf2587418c4cbdd833dad44aaa3f7ccb717dd9ccddfdd9baf40d17a0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.342973324Z",
          "scope": "TestSettingsInventoryWrapsLongEntries",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-inventory-states",
        "name": "TestSettingsInventoryRetentionAndScrolling",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/settings_inventory_test.go",
        "line": 16,
        "endLine": 58,
        "proves": "Checks built-in and workspace-root labels, empty rows, sibling updates under a failed read and scroll reachability.",
        "limits": "Injects inventory results into the view.",
        "reviewedHash": "e1dbfc1acf2587418c4cbdd833dad44aaa3f7ccb717dd9ccddfdd9baf40d17a0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.325409492Z",
          "scope": "TestSettingsInventoryRetentionAndScrolling",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-draft",
        "name": "TestSettingsManagersPreserveDraft",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/settings_inventory_internal_test.go",
        "line": 16,
        "endLine": 57,
        "proves": "Opens every manager and checks the same Settings draft value and focus on return.",
        "limits": "Uses the coordinator fixture, not a terminal process.",
        "reviewedHash": "307102596986bfaa4e425713d88cb67ba41ca774cdb04c3d6cc5ad3f6c730b8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.252037223Z",
          "scope": "TestSettingsManagersPreserveDraft",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-external-refresh",
        "name": "TestSettingsInventoryUpdatesOnExternalConfigChange",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/settings_inventory_internal_test.go",
        "line": 169,
        "endLine": 211,
        "proves": "Writes all four source definitions and an MCP through another repository instance while Settings is active and checks the rows after the config refresh.",
        "limits": "Steps the poll explicitly under test.",
        "reviewedHash": "307102596986bfaa4e425713d88cb67ba41ca774cdb04c3d6cc5ad3f6c730b8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.394152529Z",
          "scope": "TestSettingsInventoryUpdatesOnExternalConfigChange",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-stale-results",
        "name": "TestSettingsInventoryRejectsStaleResponses",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/settings_inventory_internal_test.go",
        "line": 59,
        "endLine": 83,
        "proves": "Delivers older request and visit results after newer state and checks the displayed inventory.",
        "limits": "Controls command delivery order in a coordinator test.",
        "reviewedHash": "307102596986bfaa4e425713d88cb67ba41ca774cdb04c3d6cc5ad3f6c730b8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.274065887Z",
          "scope": "TestSettingsInventoryRejectsStaleResponses",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-stale-manager-back",
        "name": "TestSettingsRejectsStaleManagerBack",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/settings_inventory_internal_test.go",
        "line": 86,
        "endLine": 125,
        "proves": "Discards delayed Puppet and MCP manager Back commands after returning to Settings and after another visit.",
        "limits": "Samples the two manager types.",
        "reviewedHash": "307102596986bfaa4e425713d88cb67ba41ca774cdb04c3d6cc5ad3f6c730b8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.327283097Z",
          "scope": "TestSettingsRejectsStaleManagerBack",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-stale-form-back",
        "name": "TestMCPFormRejectsStaleBack",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/settings_inventory_internal_test.go",
        "line": 128,
        "endLine": 167,
        "proves": "Checks idle, loading and saving form states, duplicate Escape delivery and a reopened form.",
        "limits": "Uses explicit delivery order to exercise the edge case.",
        "reviewedHash": "307102596986bfaa4e425713d88cb67ba41ca774cdb04c3d6cc5ad3f6c730b8f",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.368541024Z",
          "scope": "TestMCPFormRejectsStaleBack",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-late-mcp",
        "name": "TestSettingsRefreshAfterLateMCPMutation",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "line": 336,
        "endLine": 372,
        "proves": "Holds MCP save and deletion completion until Settings is open and checks the refreshed names.",
        "limits": "Uses controlled timing in a real repository fixture.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.940784368Z",
          "scope": "TestSettingsRefreshAfterLateMCPMutation",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-duplicate-open",
        "name": "TestMCPManagerDuplicateOpenReturnsToDashboard",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/mcp_manager_gaps_test.go",
        "line": 319,
        "endLine": 333,
        "proves": "Queues two dashboard open commands and verifies that Escape still returns to the dashboard.",
        "limits": "Exercises the dashboard shortcut in the coordinator.",
        "reviewedHash": "16494ae86ce4167cdd745f622ef79c8da34acfcd5b606be2a75c31d67aceb175",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:49.918918604Z",
          "scope": "TestMCPManagerDuplicateOpenReturnsToDashboard",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-commands",
        "name": "TestSettingsView_TerminalCommandFocusSaveAndCancel",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/settings_test.go",
        "line": 137,
        "endLine": 164,
        "proves": "Checks focus, command save and cancellation for the IDE and terminal fields.",
        "limits": "View-level assertions. The test does not execute workspace commands.",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.343450035Z",
          "scope": "TestSettingsView_TerminalCommandFocusSaveAndCancel",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "settings-ev-spacing",
        "name": "TestSettingsEditSpacingAdaptsToHeight",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/settings_test.go",
        "line": 287,
        "endLine": 310,
        "proves": "Compares compact and roomy edit layouts and checks restored spacing.",
        "limits": "Inspects rendered text rows, not font rendering.",
        "reviewedHash": "09e57a5f2a241f18b876a8ce36208727a135b958083868fcce9a47037811a5b7",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:45:08.348976476Z",
          "scope": "TestSettingsEditSpacingAdaptsToHeight",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-terminal",
        "name": "TestScheduledHumanMessageJourney",
        "method": "automated",
        "integration": "project",
        "kind": "Terminal E2E",
        "file": "tests/e2e/scheduled_message_test.go",
        "proves": "Opens the composer at 80×24, sends one immediate prompt to the fake agent, opens MCP settings with M and delivers a recurring prompt after session relaunch.",
        "limits": "Uses Enter on Submit and one Kankuro process. Screenshot calls were added through a temporary test overlay.",
        "line": 21,
        "endLine": 136,
        "reviewedHash": "8f701889d26529f417663e3f92f8d48f59b5a1ea4e002514e8af9ea8ec73f24d",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
          "at": "2026-12-08T21:43:22.768Z",
          "scope": "TestScheduledHumanMessageJourney",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-form",
        "name": "TestMessageComposerFocusSubmitAndFit",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/message_composer_test.go",
        "proves": "Tabs through options, edits a delay and submits the captured draft within the view bounds.",
        "limits": "Direct Bubble Tea key messages.",
        "line": 12,
        "endLine": 46,
        "reviewedHash": "dc3f68c1e5acfcb160afb237f7e7fc66fb8502da2a427cc7683adc19dcd94880",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.28751528Z",
          "scope": "TestMessageComposerFocusSubmitAndFit",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-paste",
        "name": "TestMessageComposerPendingFreezesPasteUntilFailure",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/views/message_composer_test.go",
        "proves": "Freezes paste while confirmation is pending and restores editing on failure.",
        "limits": "Direct Bubble Tea paste messages.",
        "line": 66,
        "endLine": 81,
        "reviewedHash": "dc3f68c1e5acfcb160afb237f7e7fc66fb8502da2a427cc7683adc19dcd94880",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:57.288383801Z",
          "scope": "TestMessageComposerPendingFreezesPasteUntilFailure",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-fit",
        "name": "TestDeliveryFeedbackFitsMinimumDashboard",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/message_feedback_internal_test.go",
        "line": 21,
        "endLine": 36,
        "proves": "A scoped submission status and the Message and Quit hints fit at 80×24.",
        "limits": "A coordinator fixture injects the result.",
        "reviewedHash": "d5014bf5e810d5b6dc63e5d25031cd1802369f64e74442c2f05c6ef026c69308",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T23:57:56.307546618Z",
          "scope": "TestDeliveryFeedbackFitsMinimumDashboard",
          "revision": "ca7a0b8e39cf46e24340e33e9c6d0aa15a3e3be1",
          "fingerprint": "95c4116d61d5204b57dfaf5541666c247eaf45f94eacd798a76e2e025d9514d7"
        }
      },
      {
        "id": "msg-delay",
        "name": "TestDelayedMessageUsesSharedDeliveryQueue",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Submits a delayed message when the injected clock reaches the deadline.",
        "limits": "Controlled clock and generic fake agent.",
        "line": 78,
        "endLine": 114,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.899771459Z",
          "scope": "TestDelayedMessageUsesSharedDeliveryQueue",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-clock",
        "name": "TestNextClockTimeHandlesDaylightSaving",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Checks strict clock input and next-day, skipped and repeated local times.",
        "limits": "Calendar calculation uses America/New_York fixtures.",
        "line": 25,
        "endLine": 53,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.888394288Z",
          "scope": "TestNextClockTimeHandlesDaylightSaving",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-clock-jump",
        "name": "TestAtMessageRespondsToForwardClockChange",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "The scheduler observes a forward clock change and submits a due local-clock prompt.",
        "limits": "Uses controlled wall time.",
        "line": 287,
        "endLine": 324,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:30.934670012Z",
          "scope": "TestAtMessageRespondsToForwardClockChange",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-clock-order",
        "name": "TestNextOccurrenceUsesRemainingTimeAcrossClockDomains",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Selects the overdue wall-clock deadline while a future elapsed-time deadline remains queued.",
        "limits": "Injects remaining durations.",
        "line": 399,
        "endLine": 431,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.049477529Z",
          "scope": "TestNextOccurrenceUsesRemainingTimeAcrossClockDomains",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-journal",
        "name": "TestOneShotsRejectUnavailableOperationJournal",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Refuses delayed and clock-time confirmation when the operation journal is unavailable.",
        "limits": "Injects an incomplete operation record.",
        "line": 433,
        "endLine": 469,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.057885749Z",
          "scope": "TestOneShotsRejectUnavailableOperationJournal",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-reopen",
        "name": "TestRecurringSchedulePersistenceClaimAndCleanup",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/session/messaging_test.go",
        "proves": "Reopens the saved deadline, rejects a duplicate claim and removes the schedule on recipient deletion.",
        "limits": "History storage exercised independently from process restart.",
        "line": 346,
        "endLine": 377,
        "reviewedHash": "c7865fc7b8bc65ff8b2a396f9bd7c4476f781a5cf8e201f82cd961b40b8d5485",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.370170801Z",
          "scope": "TestRecurringSchedulePersistenceClaimAndCleanup",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-claim-error",
        "name": "TestRecurringScheduleClaimFailureDoesNotAdvance",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/session/messaging_test.go",
        "proves": "Reopens history after a failed claim and observes the original due instant.",
        "limits": "Forces a storage write error.",
        "line": 379,
        "endLine": 414,
        "reviewedHash": "c7865fc7b8bc65ff8b2a396f9bd7c4476f781a5cf8e201f82cd961b40b8d5485",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:42.370518561Z",
          "scope": "TestRecurringScheduleClaimFailureDoesNotAdvance",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-startup",
        "name": "TestRecurringScheduleSkipsMissedTicksOnRestart",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Skips elapsed occurrences and observes submission of the next recurring tick.",
        "limits": "Starts the scheduler against a prepared store.",
        "line": 116,
        "endLine": 169,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.906924679Z",
          "scope": "TestRecurringScheduleSkipsMissedTicksOnRestart",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-startup-race",
        "name": "TestRecoveryDoesNotRemoveNewSchedule",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "A recurring schedule saved while startup recovery runs survives the scan.",
        "limits": "Uses a controlled inventory read.",
        "line": 253,
        "endLine": 285,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.924678531Z",
          "scope": "TestRecoveryDoesNotRemoveNewSchedule",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-order",
        "name": "TestHumanAndMCPPromptsShareProcessOrder",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/messaging_shared_delivery_test.go",
        "proves": "Exercises both arrival orders and verifies that the later operation waits for the earlier accepted prompt.",
        "limits": "Asserts ordering through WaitTurn with the runner held.",
        "line": 291,
        "endLine": 342,
        "reviewedHash": "feebb58fc9c0a5bcbe22a357c2d99265fd6509492c47b35e1e7714780b840bf2",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:34.162453587Z",
          "scope": "TestHumanAndMCPPromptsShareProcessOrder",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-no-mcp",
        "name": "TestHumanDeliveryWithoutKankuroMCP",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/human_messaging_test.go",
        "proves": "Delivers human prompt text to a live session with no Kankuro MCP configured.",
        "limits": "Uses an isolated generic agent driver.",
        "line": 13,
        "endLine": 48,
        "reviewedHash": "de33b2b3100bd7e3c6b602fcbd544495d2757cdb2df87a226d9a7f838a900160",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.786523702Z",
          "scope": "TestHumanDeliveryWithoutKankuroMCP",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-delete",
        "name": "TestSessionDeletionRemovesPendingOneShots",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Removes pending one-shots when the target session is deleted.",
        "limits": "Exercises service deletion.",
        "line": 326,
        "endLine": 370,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.043115788Z",
          "scope": "TestSessionDeletionRemovesPendingOneShots",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-delete-dashboard",
        "name": "TestDashboardDeletionRemovesPendingOneShots",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Removes pending one-shots when their dashboard is deleted.",
        "limits": "Exercises service deletion.",
        "line": 372,
        "endLine": 397,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:32.049452179Z",
          "scope": "TestDashboardDeletionRemovesPendingOneShots",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-close",
        "name": "TestSchedulerRejectsAllModesAfterClose",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/api/message_scheduler_test.go",
        "proves": "Refuses all delivery modes and suppresses dispatch after worker shutdown.",
        "limits": "Tests confirmations after closure.",
        "line": 55,
        "endLine": 70,
        "reviewedHash": "c7182150983dc1513ce6f5e4495489e222b14b2f7af2272d97dace4cf9fd261d",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T21:44:29.890604218Z",
          "scope": "TestSchedulerRejectsAllModesAfterClose",
          "revision": "a5d3aa74e1af4dd4230d2da3b2771c06eb8aec42",
          "fingerprint": "f3a693b372d1b737dcf18da1d64bd6773dc73f112b76cc328dca0c6bd94df8e7"
        }
      },
      {
        "id": "msg-expiry",
        "name": "TestDeliveryFeedbackExpiresAfterLatestResult",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/message_feedback_internal_test.go",
        "line": 38,
        "endLine": 60,
        "proves": "A newer delivery result stays visible past the earlier expiry. After its own deadline the notice disappears and the dashboard regains the row.",
        "limits": "Coordinator fixture with synthetic ticks and measured dashboard height.",
        "reviewedHash": "d5014bf5e810d5b6dc63e5d25031cd1802369f64e74442c2f05c6ef026c69308",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T23:57:56.321792208Z",
          "scope": "TestDeliveryFeedbackExpiresAfterLatestResult",
          "revision": "ca7a0b8e39cf46e24340e33e9c6d0aa15a3e3be1",
          "fingerprint": "95c4116d61d5204b57dfaf5541666c247eaf45f94eacd798a76e2e025d9514d7"
        }
      },
      {
        "id": "msg-exit",
        "name": "TestDeliveryFeedbackClearsOnDashboardExit",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "file": "internal/ui/message_feedback_internal_test.go",
        "line": 62,
        "endLine": 87,
        "proves": "The notice is visible before navigating away and clears when returning from the MCP manager or reopening the dashboard from the list.",
        "limits": "Coordinator fixture drives navigation messages.",
        "reviewedHash": "d5014bf5e810d5b6dc63e5d25031cd1802369f64e74442c2f05c6ef026c69308",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-08T23:57:56.350086396Z",
          "scope": "TestDeliveryFeedbackClearsOnDashboardExit",
          "revision": "ca7a0b8e39cf46e24340e33e9c6d0aa15a3e3be1",
          "fingerprint": "95c4116d61d5204b57dfaf5541666c247eaf45f94eacd798a76e2e025d9514d7"
        }
      },
      {
        "id": "msg-feedback-terminal",
        "name": "TestDeliveryFeedbackTerminalJourney",
        "method": "scripted",
        "integration": "fallback",
        "kind": "Terminal E2E",
        "file": "tmp/feedback-checks/delivery-feedback-journey_test.go",
        "fallbackReason": "The existing scheduled-message journey asserts prompt delivery. Its temporary overlay adds dismissal assertions and captures.",
        "proves": "After a real Now submission the notice appears, clears on a round trip through the MCP manager, and a second notice expires while the dashboard stays open.",
        "limits": "Uses a fake local agent and the Enter-on-Submit fallback. This supplemental harness is not part of the checked-in Go tests.",
        "reviewedHash": "4f677168a9f76be6d83e68b3966e5b87f3776d609007916adc73fcbae4987d51",
        "result": {
          "status": "passed",
          "command": "go test -p=2 -overlay ../feedback-overlay.json -tags=e2e ./tests/e2e -run '^TestDeliveryFeedbackTerminalJourney$' -v -count=1 -timeout=90s",
          "at": "2026-12-08T23:57:51.409Z",
          "scope": "TestDeliveryFeedbackTerminalJourney",
          "revision": "ca7a0b8e39cf46e24340e33e9c6d0aa15a3e3be1",
          "fingerprint": "95c4116d61d5204b57dfaf5541666c247eaf45f94eacd798a76e2e025d9514d7"
        }
      },
      {
        "id": "png-journey",
        "name": "TestPNGPuppetJourney",
        "file": "tests/e2e/png_puppet_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "E2E",
        "proves": "Checks the saved ID, 16×8 artwork in the selector, expanded card, editor and session header, and the 10×5 compact editor portrait.",
        "limits": "One synthetic 16×16 yellow PNG, two terminal sizes, and a model-free agent process.",
        "reviewedHash": "70e7b645f5b8c30be8f210905f201baeff9ee46630206970f3e2896d30335ca2",
        "result": {
          "status": "passed",
          "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
          "at": "2026-12-12T00:52:07.57741076Z",
          "scope": "TestPNGPuppetJourney",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 20,
        "endLine": 166
      },
      {
        "id": "png-limit",
        "name": "TestSyncPNGSizeLimitsAndLegacyRegistry",
        "file": "internal/config/puppet_sources_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Asserts rejection at both PNG limits, valid sibling persistence, and legacy registry rendering.",
        "limits": "Isolated local files and registry.",
        "reviewedHash": "f8184d522958a44ffc5667eaaec98d3f869b6a1675aee4ac4d180b0c312fdbfd",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.589412838Z",
          "scope": "TestSyncPNGSizeLimitsAndLegacyRegistry",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 393,
        "endLine": 469
      },
      {
        "id": "png-stem",
        "name": "TestSameStemPNGPreservesTextPuppet",
        "file": "internal/config/puppet_sources_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that adding a same-stem PNG keeps the existing text puppet.",
        "limits": "Synthetic source directory and one colliding stem.",
        "reviewedHash": "f8184d522958a44ffc5667eaaec98d3f869b6a1675aee4ac4d180b0c312fdbfd",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.590957028Z",
          "scope": "TestSameStemPNGPreservesTextPuppet",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 472,
        "endLine": 539
      },
      {
        "id": "png-text",
        "name": "TestSyncPuppetsFromSources_DiscoversValidFiles",
        "file": "internal/config/puppet_sources_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that the repository still discovers text files with expected names and lines.",
        "limits": "Repository-level test with unchanged assertions.",
        "reviewedHash": "f8184d522958a44ffc5667eaaec98d3f869b6a1675aee4ac4d180b0c312fdbfd",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.541038898Z",
          "scope": "TestSyncPuppetsFromSources_DiscoversValidFiles",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 52,
        "endLine": 102
      },
      {
        "id": "png-fifo",
        "name": "TestSyncPuppetPNGSkipsFIFO",
        "file": "internal/config/puppet_png_linux_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Rejects a named pipe and retains a valid sibling.",
        "limits": "Linux-only filesystem test.",
        "reviewedHash": "c7ba2ea111cf85e89e451d423eb84321ec0087e103edbb3a906b740f8e846b71",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.524466518Z",
          "scope": "TestSyncPuppetPNGSkipsFIFO",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 15,
        "endLine": 48
      },
      {
        "id": "png-stroke",
        "name": "TestDecodeKeepsThinTransparentStroke",
        "file": "internal/artwork/raster_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that area averaging retains a thin stroke over transparent pixels.",
        "limits": "A generated raster with one thin stroke.",
        "reviewedHash": "9bbe6f24625fd7f2e62f1001a577403e5e32690cbd7dccbbbf89699c5aba4bec",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:22.486852891Z",
          "scope": "TestDecodeKeepsThinTransparentStroke",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 29,
        "endLine": 49
      },
      {
        "id": "png-colors",
        "name": "TestRenderRasterColorsAndPalette",
        "file": "internal/ui/components/renderer_png_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks exact foreground and background colors, alpha composition, and conversion to ANSI256.",
        "limits": "Exercises the color-profile writer in isolation.",
        "reviewedHash": "621c296640ef36185bf0a9968ab73acad8e9b5c5f22089e52016f4c4f51b18f3",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.371697089Z",
          "scope": "TestRenderRasterColorsAndPalette",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 33,
        "endLine": 50
      },
      {
        "id": "png-id",
        "name": "TestPuppetIDPrecedesCollidingName",
        "file": "internal/ui/components/puppet_regression_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks built-in and custom IDs through selector and inventory resolution when a display name collides.",
        "limits": "Uses synthetic inventory inputs.",
        "reviewedHash": "dcfdaec822e9c8b671ddf0eedc8e3efb4c9604022153cf4423ec797e5df9afb1",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.371643599Z",
          "scope": "TestPuppetIDPrecedesCollidingName",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 38,
        "endLine": 64
      },
      {
        "id": "png-photo-id",
        "name": "TestCardEditorPreviewPuppetIDPrecedesName",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks the reopened editor artwork for colliding display names and exact IDs.",
        "limits": "Exercises the editor at the preview size used by the test.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.856247522Z",
          "scope": "TestCardEditorPreviewPuppetIDPrecedesName",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 1008,
        "endLine": 1031
      },
      {
        "id": "png-storage",
        "name": "TestPuppetSourceSyncStoresBoundedRaster",
        "file": "internal/config/puppet_raster_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies that source sync stores the supplied 40×40 PNG as 32×32 packed samples.",
        "limits": "One square PNG fixture.",
        "reviewedHash": "97a837fa8dd51e4e4012541b5c95318a219b8b547e1d636689c048ec20fc38a8",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.527933948Z",
          "scope": "TestPuppetSourceSyncStoresBoundedRaster",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 12,
        "endLine": 40
      },
      {
        "id": "png-normalize",
        "name": "TestPuppetRegistryNormalizesRasters",
        "file": "internal/config/puppet_raster_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies the read and write policies for legacy, oversized, and malformed cached rasters.",
        "limits": "Uses an isolated registry.",
        "reviewedHash": "97a837fa8dd51e4e4012541b5c95318a219b8b547e1d636689c048ec20fc38a8",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.537308558Z",
          "scope": "TestPuppetRegistryNormalizesRasters",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 42,
        "endLine": 72
      },
      {
        "id": "png-no-upscale",
        "name": "TestSampleFitsAndPreservesSmallImages",
        "file": "internal/artwork/raster_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies aspect-ratio fitting and that a smaller image retains its original dimensions and pixel values.",
        "limits": "Synthetic inputs, including a 2×3 image within a 10×10 target.",
        "reviewedHash": "9bbe6f24625fd7f2e62f1001a577403e5e32690cbd7dccbbbf89699c5aba4bec",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:22.486019341Z",
          "scope": "TestSampleFitsAndPreservesSmallImages",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 14,
        "endLine": 27
      },
      {
        "id": "png-small-render",
        "name": "TestRenderRasterHalfBlocksAndBounds",
        "file": "internal/ui/components/renderer_png_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies that a 2×3 raster keeps its two columns and two half-block rows inside a larger terminal box.",
        "limits": "Synthetic pixels and ANSI-aware output measurements.",
        "reviewedHash": "621c296640ef36185bf0a9968ab73acad8e9b5c5f22089e52016f4c4f51b18f3",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.371665119Z",
          "scope": "TestRenderRasterHalfBlocksAndBounds",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 16,
        "endLine": 31
      },
      {
        "id": "png-shape",
        "name": "TestRasterShapeAndClone",
        "file": "internal/artwork/raster_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies that structural checks accept a 32×32 raster, reject malformed dimensions, and keep clones independent.",
        "limits": "Exercises the shared artwork value directly.",
        "reviewedHash": "9bbe6f24625fd7f2e62f1001a577403e5e32690cbd7dccbbbf89699c5aba4bec",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:22.486911911Z",
          "scope": "TestRasterShapeAndClone",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 61,
        "endLine": 81
      },
      {
        "id": "png-box-width",
        "name": "TestPuppetRasterFitsCardAndPhotoIndependently",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Renders the same wide raster at ten columns in the compact card renderer and sixteen in the full editor photo.",
        "limits": "Tests generated terminal output at a single larger size.",
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.860397672Z",
          "scope": "TestPuppetRasterFitsCardAndPhotoIndependently",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 1033,
        "endLine": 1052
      },
      {
        "id": "png-boundary",
        "name": "TestFrontendBoundary",
        "file": "internal/architecture/boundary_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Type-checks the allowed artwork alias and enforces the repository import boundaries.",
        "limits": "Repository architecture test across source variants.",
        "reviewedHash": "501d25dab2dd457bbdc0468281a439f38c2685216d8626852bd37aca9145d53c",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:22.169549029Z",
          "scope": "TestFrontendBoundary",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 40,
        "endLine": 57
      },
      {
        "id": "png-transparent-cells",
        "name": "TestRenderRasterOnPaintsTransparentCells",
        "file": "internal/ui/components/renderer_png_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Verifies explicit background color in cells with one or both halves transparent.",
        "limits": "Checks the emitted terminal styling for a synthetic raster.",
        "reviewedHash": "621c296640ef36185bf0a9968ab73acad8e9b5c5f22089e52016f4c4f51b18f3",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.371727439Z",
          "scope": "TestRenderRasterOnPaintsTransparentCells",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        },
        "line": 52,
        "endLine": 64
      },
      {
        "id": "puppet-text-size",
        "name": "TestSyncPuppetsFromSources_TruncatesOversized",
        "file": "internal/config/puppet_sources_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Asserts eight saved rows and a sixteen-column truncation boundary on oversized text fixtures.",
        "limits": "Synthetic local source files.",
        "line": 142,
        "endLine": 187,
        "reviewedHash": "f8184d522958a44ffc5667eaaec98d3f869b6a1675aee4ac4d180b0c312fdbfd",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.544068958Z",
          "scope": "TestSyncPuppetsFromSources_TruncatesOversized",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "puppet-text-normalize",
        "name": "TestPuppetSourceNormalizesAndBoundsText",
        "file": "internal/config/puppet_sources_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks normalized tab spacing, valid UTF-8 and the 256-byte cap for a long combining sequence.",
        "limits": "Synthetic local source files.",
        "line": 571,
        "endLine": 604,
        "reviewedHash": "f8184d522958a44ffc5667eaaec98d3f869b6a1675aee4ac4d180b0c312fdbfd",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:23.593331588Z",
          "scope": "TestPuppetSourceNormalizesAndBoundsText",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "puppet-raster-viewport",
        "name": "TestRenderRasterPreferredViewport",
        "file": "internal/ui/components/renderer_png_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks PNG rendering against the preferred viewport, a compact viewport and a small native raster.",
        "limits": "Synthetic pixels and ANSI-aware cell measurements.",
        "line": 66,
        "endLine": 99,
        "reviewedHash": "621c296640ef36185bf0a9968ab73acad8e9b5c5f22089e52016f4c4f51b18f3",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.372931339Z",
          "scope": "TestRenderRasterPreferredViewport",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "puppet-selector-resize",
        "name": "TestPuppetSelectorFullRasterAcrossResize",
        "file": "internal/ui/views/modals_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks the sixteen-column fixture, selected ID and modal bounds at 80×20 and 140×40 and after resizing back.",
        "limits": "Rendered Go view with an exact-size raster fixture.",
        "line": 457,
        "endLine": 476,
        "reviewedHash": "584842f0f41c22de0204729e33b3daec2df19b75ba038c05095cda595742b6fe",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:52:07.76884737Z",
          "scope": "TestPuppetSelectorFullRasterAcrossResize",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "puppet-card-resize",
        "name": "TestCardListResizePreservesSelectionAndArtworkBudget",
        "file": "internal/ui/components/card_list_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks compact and expanded PNG widths, eight complete text rows on the expanded card and preserved card selection.",
        "limits": "Uses the list component with three synthetic cards.",
        "line": 306,
        "endLine": 340,
        "reviewedHash": "7ad9f4efef1eff5ea2b037c2a849b680455e46217fac66f067f156519bec008a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:52.516344445Z",
          "scope": "TestCardListResizePreservesSelectionAndArtworkBudget",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "puppet-session-text",
        "name": "TestSessionHeaderTextArtworkFitsWhole",
        "file": "internal/ui/components/session_center_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that text artwork returns whole when the pane gets wider and the report body remains visible at both sizes.",
        "limits": "Rendered Go view at widths on either side of the text-art threshold.",
        "line": 441,
        "endLine": 458,
        "reviewedHash": "28eba859936bc432e9337d071e86b9b2959ca034efc35a48552dbaed2503dec6",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:51.37762645Z",
          "scope": "TestSessionHeaderTextArtworkFitsWhole",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "editor-face-style-photo",
        "name": "TestCardEditorFaceStyleFocusKeepsFullPuppetPhoto",
        "file": "internal/ui/views/card_editor_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks the full frame while focusing, editing and leaving Face Style, including after narrowing the editor. The field retains the long value and keeps its end visible.",
        "limits": "Rendered Go view and key and paste messages.",
        "line": 874,
        "endLine": 913,
        "reviewedHash": "1f2801b9407a71e3335bde4e04aea8e4377d813485b7ee9ad738d59fd2d307a4",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T00:51:59.745289301Z",
          "scope": "TestCardEditorFaceStyleFocusKeepsFullPuppetPhoto",
          "revision": "99652dc",
          "fingerprint": "dba0b7c1280cf9875ba0fc0eeac696dae1b98d49b62ed7c958e95bff74c3b809"
        }
      },
      {
        "id": "capability-resize",
        "name": "TestCardListReflowsCapabilitiesOnResize",
        "file": "internal/ui/components/card_list_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks two compact capability rows and five expanded rows, the exact hidden counts, skills and personas, consistent borders, selection and pagination across resize.",
        "limits": "Uses an in-memory dashboard list with 15 labels on one card.",
        "line": 350,
        "endLine": 391,
        "reviewedHash": "7ad9f4efef1eff5ea2b037c2a849b680455e46217fac66f067f156519bec008a",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:52.521345165Z",
          "scope": "TestCardListReflowsCapabilitiesOnResize",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "capability-overflow",
        "name": "TestRenderCardItemRemeasuresTwoDigitOverflow",
        "file": "internal/ui/components/card_render_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that making room for the summary grows it from +9 to +10 and that a three-column text area can show a plain count.",
        "limits": "Standalone card renderer at deliberately narrow widths.",
        "line": 113,
        "endLine": 127,
        "reviewedHash": "271d1f728679a372c2eda78129dc278af984ba70fa3e6743aa9932f9c2361fe0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:53.278701877Z",
          "scope": "TestRenderCardItemRemeasuresTwoDigitOverflow",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "capability-wide",
        "name": "TestRenderCardItemSummarisesPillsThatDoNotFit",
        "file": "internal/ui/components/card_render_layout_test.go",
        "method": "automated",
        "integration": "project",
        "kind": "Go test",
        "proves": "Checks that hidden names are counted on a narrow card and all names appear when the card is wide enough.",
        "limits": "Standalone compact-height card with six skills.",
        "line": 87,
        "endLine": 111,
        "reviewedHash": "271d1f728679a372c2eda78129dc278af984ba70fa3e6743aa9932f9c2361fe0",
        "result": {
          "status": "passed",
          "command": "go test -json -count=1 -timeout=3m -covermode=atomic -coverprofile=<profile> ./...",
          "at": "2026-12-12T21:59:53.278404127Z",
          "scope": "TestRenderCardItemSummarisesPillsThatDoNotFit",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      },
      {
        "id": "capability-terminal",
        "name": "TestCapabilityCardCaptures",
        "file": "tmp/captures/capability-cards/capture-journey.txt",
        "method": "scripted",
        "integration": "fallback",
        "fallbackReason": "A temporary Go overlay reuses the project terminal harness to record both card sizes with a fixed set of labels.",
        "proves": "Checks the number of visible and hidden labels and card height at both terminal sizes, then captures the current layout.",
        "limits": "One model-free fixture with eight skills and seven personas.",
        "reviewedHash": "ec7f5c493c86aa3c90ef7ad9bcdae97dbe626aa8a22b6a49510e3f6eaf0d3b0f",
        "result": {
          "status": "passed",
          "command": "go test -overlay=<overlay.json> -tags=e2e ./tests/e2e -run '^TestCapabilityCardCaptures$' -count=1 -timeout=3m",
          "at": "2026-12-12T21:59:15.199932977Z",
          "scope": "TestCapabilityCardCaptures on the working tree",
          "revision": "WORKTREE",
          "fingerprint": "ff698271e3aeda5883568a22187075aaf824e65eae34f8637565354be283641f"
        }
      }
    ],
    "captures": [
      {
        "id": "tui-mcp-list",
        "title": "List",
        "file": "appedia/evidence/current/mcp/list.png",
        "state": "Only the protected built-in and New are initially available.",
        "observation": "Only the protected built-in and New are initially available.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "Only the protected built-in and New are initially available."
      },
      {
        "id": "tui-mcp-new",
        "title": "New",
        "file": "appedia/evidence/current/mcp/new.png",
        "state": "New opens a blank MCP form with save/back instructions.",
        "observation": "New opens a blank MCP form with save/back instructions.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "New opens a blank MCP form with save/back instructions."
      },
      {
        "id": "tui-mcp-edit",
        "title": "Edit",
        "file": "appedia/evidence/current/mcp/edit.png",
        "state": "Existing entry loads its name and command in the editor.",
        "observation": "Existing entry loads its name and command in the editor.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "Existing entry loads its name and command in the editor."
      },
      {
        "id": "tui-mcp-edited-list",
        "title": "Edited list",
        "file": "appedia/evidence/current/mcp/edited-list.png",
        "state": "At 80×24 the renamed server, protected built-in, New and help are visible.",
        "observation": "At 80×24 the renamed server, protected built-in, New and help are visible.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "At 80×24 the renamed server, protected built-in, New and help are visible."
      },
      {
        "id": "tui-mcp-confirm",
        "title": "Confirm",
        "file": "appedia/evidence/current/mcp/confirm.png",
        "state": "Delete opens a named confirmation with confirm/cancel instructions at 80×24.",
        "observation": "Delete opens a named confirmation with confirm/cancel instructions at 80×24.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "Delete opens a named confirmation with confirm/cancel instructions at 80×24."
      },
      {
        "id": "tui-mcp-deleted",
        "title": "Deleted",
        "file": "appedia/evidence/current/mcp/deleted.png",
        "state": "Confirmed deletion removes the custom definition and retains built-in/New at 80×24.",
        "observation": "Confirmed deletion removes the custom definition and retains built-in/New at 80×24.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "Linux, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-19T21:27:17.210608058Z",
        "evidence": [
          "tui-mcp"
        ],
        "assertions": "Confirmed deletion removes the custom definition and retains built-in/New at 80×24."
      },
      {
        "id": "tui-codex-attached",
        "title": "Attached",
        "file": "appedia/evidence/current/codex/directory/attached.png",
        "state": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered.",
        "observation": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:12:40.613Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered."
      },
      {
        "id": "tui-codex-dashboard",
        "title": "Dashboard",
        "file": "appedia/evidence/current/codex/directory/dashboard.png",
        "state": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "observation": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:12:40.939Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header."
      },
      {
        "id": "tui-codex-reattached",
        "title": "Reattached",
        "file": "appedia/evidence/current/codex/directory/reattached.png",
        "state": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated.",
        "observation": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:12:41.271Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated."
      },
      {
        "id": "tui-codex-workspace-initial",
        "title": "Workspace initial",
        "file": "appedia/evidence/current/codex/directory/workspace-initial.png",
        "state": "The center displays Directory: for the selected idle Codex workspace.",
        "observation": "The center displays Directory: for the selected idle Codex workspace.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:12:41.424Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The center displays Directory: for the selected idle Codex workspace."
      },
      {
        "id": "tui-codex-workspace-updated",
        "title": "Workspace updated",
        "file": "appedia/evidence/current/codex/directory/workspace-updated.png",
        "state": "The live workspace refresh displays the new file.",
        "observation": "The live workspace refresh displays the new file.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:11.141Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The live workspace refresh displays the new file."
      },
      {
        "id": "tui-codex-minimum-size",
        "title": "Minimum size",
        "file": "appedia/evidence/current/codex/directory/minimum-size.png",
        "state": "At 60×20 cells the dashboard displays its minimum-size warning.",
        "observation": "At 60×20 cells the dashboard displays its minimum-size warning.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          60,
          20
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:11.280Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "At 60×20 cells the dashboard displays its minimum-size warning."
      },
      {
        "id": "tui-codex-stopped",
        "title": "Stopped",
        "file": "appedia/evidence/current/codex/directory/stopped.png",
        "state": "The selected session is stopped and its persisted workspace is unchanged.",
        "observation": "The selected session is stopped and its persisted workspace is unchanged.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:11.486Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The selected session is stopped and its persisted workspace is unchanged."
      },
      {
        "id": "tui-codex-relaunched",
        "title": "Relaunched",
        "file": "appedia/evidence/current/codex/directory/relaunched.png",
        "state": "The same session and workspace have a new Codex process.",
        "observation": "The same session and workspace have a new Codex process.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:12.204Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The same session and workspace have a new Codex process."
      },
      {
        "id": "tui-codex-report-after-relaunch",
        "title": "Report after relaunch",
        "file": "appedia/evidence/current/codex/directory/report-after-relaunch.png",
        "state": "The seeded report remains visible after the author session relaunches with Codex.",
        "observation": "The seeded report remains visible after the author session relaunches with Codex.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:13.047Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "The seeded report remains visible after the author session relaunches with Codex."
      },
      {
        "id": "tui-codex-restart-report",
        "title": "Agent card name after restart",
        "file": "appedia/evidence/current/codex/directory/restart-report.png",
        "state": "A retained report after restarting Kankuro",
        "observation": "Older session is the session label and Focus E2E is the agent card name in the report header.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:13.348Z",
        "evidence": [
          "tui-codex"
        ],
        "assertions": "Matches the retained report body and Focus E2E [progress] in the header."
      },
      {
        "id": "tui-codex-git-attached",
        "title": "Attached",
        "file": "appedia/evidence/current/codex/git/attached.png",
        "state": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered.",
        "observation": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:59.908Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered."
      },
      {
        "id": "tui-codex-git-dashboard",
        "title": "Dashboard",
        "file": "appedia/evidence/current/codex/git/dashboard.png",
        "state": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "observation": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:00.026Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header."
      },
      {
        "id": "tui-codex-git-reattached",
        "title": "Reattached",
        "file": "appedia/evidence/current/codex/git/reattached.png",
        "state": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated.",
        "observation": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:00.237Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated."
      },
      {
        "id": "tui-codex-git-workspace-initial",
        "title": "Workspace initial",
        "file": "appedia/evidence/current/codex/git/workspace-initial.png",
        "state": "The selected session’s Git pane displays No tracked changes.",
        "observation": "The selected session’s Git pane displays No tracked changes.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:00.333Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The selected session’s Git pane displays No tracked changes."
      },
      {
        "id": "tui-codex-git-workspace-updated",
        "title": "Workspace updated",
        "file": "appedia/evidence/current/codex/git/workspace-updated.png",
        "state": "Git workspace after the background refresh",
        "observation": "The staged addition appears as A. refresh-check.txt.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:30.174Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The staged addition is visible and untracked-only.txt is absent."
      },
      {
        "id": "tui-codex-git-minimum-size",
        "title": "Minimum size",
        "file": "appedia/evidence/current/codex/git/minimum-size.png",
        "state": "At 60×20 cells the dashboard displays its minimum-size warning.",
        "observation": "At 60×20 cells the dashboard displays its minimum-size warning.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          60,
          20
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:30.238Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "At 60×20 cells the dashboard displays its minimum-size warning."
      },
      {
        "id": "tui-codex-git-stopped",
        "title": "Stopped",
        "file": "appedia/evidence/current/codex/git/stopped.png",
        "state": "The selected session is stopped and its persisted workspace is unchanged.",
        "observation": "The selected session is stopped and its persisted workspace is unchanged.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:30.435Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The selected session is stopped and its persisted workspace is unchanged."
      },
      {
        "id": "tui-codex-git-relaunched",
        "title": "Relaunched",
        "file": "appedia/evidence/current/codex/git/relaunched.png",
        "state": "The same session and workspace have a new Codex process.",
        "observation": "The same session and workspace have a new Codex process.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:31.103Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The same session and workspace have a new Codex process."
      },
      {
        "id": "tui-codex-git-report-after-relaunch",
        "title": "Report after relaunch",
        "file": "appedia/evidence/current/codex/git/report-after-relaunch.png",
        "state": "The seeded report remains visible after the author session relaunches with Codex.",
        "observation": "The seeded report remains visible after the author session relaunches with Codex.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:31.928Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "The seeded report remains visible after the author session relaunches with Codex."
      },
      {
        "id": "tui-codex-git-restart-report",
        "title": "Agent card name after restart",
        "file": "appedia/evidence/current/codex/git/restart-report.png",
        "state": "A retained report after restarting Kankuro",
        "observation": "Older session is the session label and Focus E2E is the agent card name in the report header.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$/^git$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:14:32.230Z",
        "evidence": [
          "tui-codex-git"
        ],
        "assertions": "Matches the retained report body and Focus E2E [progress] in the header."
      },
      {
        "id": "tui-luna-launched",
        "title": "Launched",
        "file": "tmp/appediff/tui-evidence/project-luna-60k/launched.png",
        "state": "Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI.",
        "observation": "Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "./tests/e2e/run token-usage",
        "at": "2026-11-18T21:47:36.773848345Z",
        "evidence": [
          "tui-luna"
        ],
        "assertions": "Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI."
      },
      {
        "id": "tui-luna-dashboard",
        "title": "Dashboard",
        "file": "tmp/appediff/tui-evidence/project-luna-60k/dashboard.png",
        "state": "Ctrl+K restored the dashboard; c opened settings and Escape returned using ordinary keyboard input.",
        "observation": "Ctrl+K restored the dashboard; c opened settings and Escape returned using ordinary keyboard input.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "./tests/e2e/run token-usage",
        "at": "2026-11-18T21:47:36.773848345Z",
        "evidence": [
          "tui-luna"
        ],
        "assertions": "Ctrl+K restored the dashboard; c opened settings and Escape returned using ordinary keyboard input."
      },
      {
        "id": "tui-luna-workspace-before-report",
        "title": "Workspace before report",
        "file": "tmp/appediff/tui-evidence/project-luna-60k/workspace-before-report.png",
        "state": "The selected Codex session initially displays its saved workspace directory.",
        "observation": "The selected Codex session initially displays its saved workspace directory.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "./tests/e2e/run token-usage",
        "at": "2026-11-18T21:47:36.773848345Z",
        "evidence": [
          "tui-luna"
        ],
        "assertions": "The selected Codex session initially displays its saved workspace directory."
      },
      {
        "id": "tui-luna-live-report",
        "title": "Live report",
        "file": "tmp/appediff/tui-evidence/project-luna-60k/live-report.png",
        "state": "A live Codex progress report replaces the selected session’s workspace listing.",
        "observation": "A live Codex progress report replaces the selected session’s workspace listing.",
        "limits": "One tui-test screenshot at this checkpoint. No image baseline comparison was performed.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "./tests/e2e/run token-usage",
        "at": "2026-11-18T21:47:36.773848345Z",
        "evidence": [
          "tui-luna"
        ],
        "assertions": "A live Codex progress report replaces the selected session’s workspace listing."
      },
      {
        "id": "tui-luna-input-overage",
        "title": "Dashboard checkpoint when the total input check failed",
        "file": "tmp/appediff/tui-evidence/project-luna-60k/failure.png",
        "state": "The dashboard still shows the authored progress report.",
        "observation": "The first progress report remains visible when the test ends on the measured input overage.",
        "limits": "The terminal capture shows the dashboard. The run record measures the overage and identifies where the test ended.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux, Codex CLI, tui-test Go binding",
        "command": "./tests/e2e/run token-usage",
        "at": "2026-11-18T21:47:36.773848345Z",
        "evidence": [
          "tui-luna"
        ]
      },
      {
        "id": "native-launched",
        "title": "OpenCode with OpenRouter Free Models Router (historical)",
        "file": "tests/e2e/artifacts/native-agent/launched.png",
        "state": "Native UI reached through Kankuro launch/attach",
        "observation": "The native model label shows Free Models Router OpenRouter.",
        "limits": "Launch/model/attachment checkpoint only. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux/amd64; tui-test Go v0.1.1; Noto Sans Symbols2 fallback; OpenCode 2.2.6; openrouter/openrouter/free; isolated HOME/config/workspace/service",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeAgentJourney$' -count=1 -timeout=10m -v",
        "at": "2026-11-09T22:38:25.698926+00:00",
        "assertions": [
          "Dashboard Enter launched a persisted native-agent process and Enter attached to the native UI."
        ],
        "evidence": [
          "native-agent-terminal-journey"
        ]
      },
      {
        "id": "native-failure",
        "title": "Native journey failure at register (historical)",
        "file": "tests/e2e/artifacts/native-agent/failure.png",
        "state": "Terminal at failed register checkpoint",
        "observation": "The inspected image shows the explicit registration task and Free Models Router after a completed response, with no registration result or executed shell command visible. No quota error is shown.",
        "limits": "Failure evidence; subsequent checkpoints are not established. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux/amd64; tui-test Go v0.1.1; Noto Sans Symbols2 fallback; OpenCode 2.2.6; openrouter/openrouter/free; isolated HOME/config/workspace/service",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeAgentJourney$' -count=1 -timeout=10m -v",
        "at": "2026-11-09T22:42:25.738775+00:00",
        "assertions": [
          "The recorded run failed at register."
        ],
        "evidence": [
          "native-agent-terminal-journey"
        ]
      },
      {
        "id": "mcp-list",
        "title": "MCP configuration · list (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/list.png",
        "state": "list",
        "observation": "Only the protected built-in and New are initially available.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.147987645Z",
        "assertions": [
          "Only the protected built-in and New are initially available."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "mcp-new",
        "title": "MCP configuration · new (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/new.png",
        "state": "new",
        "observation": "New opens a blank MCP form with save/back instructions.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.291908278Z",
        "assertions": [
          "New opens a blank MCP form with save/back instructions."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "mcp-edit",
        "title": "MCP configuration · edit (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/edit.png",
        "state": "edit",
        "observation": "Existing entry loads its name and command in the editor.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.43776469Z",
        "assertions": [
          "Existing entry loads its name and command in the editor."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "mcp-edited-list",
        "title": "MCP configuration · edited-list (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/edited-list.png",
        "state": "edited-list",
        "observation": "At 80×24 the renamed server, protected built-in, New and help are visible.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.507906977Z",
        "assertions": [
          "At 80×24 the renamed server, protected built-in, New and help are visible."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "mcp-confirm",
        "title": "MCP configuration · confirm (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/confirm.png",
        "state": "confirm",
        "observation": "Delete opens a named confirmation with confirm/cancel instructions at 80×24.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.571669443Z",
        "assertions": [
          "Delete opens a named confirmation with confirm/cancel instructions at 80×24."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "mcp-deleted",
        "title": "MCP configuration · deleted (historical)",
        "file": "tests/e2e/artifacts/mcp-manager/deleted.png",
        "state": "deleted",
        "observation": "Confirmed deletion removes the custom definition and retains built-in/New at 80×24.",
        "limits": "Project-owned asserted checkpoint; no pixel baseline comparison. Visual inspection documents the reached state, not all terminal sizes or themes. Retained from the project Appedia as historical evidence.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test Go v0.1.1; real local Kankuro executable; isolated temporary config/HOME/XDG; no agent/model",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestMCPManagerJourney$' -count=1 -timeout=3m -v",
        "at": "2026-11-11T22:34:15.789639732Z",
        "assertions": [
          "Confirmed deletion removes the custom definition and retains built-in/New at 80×24."
        ],
        "evidence": [
          "mcp-mcp-terminal-journey"
        ]
      },
      {
        "id": "launch-focus-attached",
        "title": "Launch focus · attached (historical)",
        "file": "tests/e2e/artifacts/launch-focus/attached.png",
        "state": "attached",
        "observation": "The isolated Codex startup input screen is visible.",
        "limits": "Startup/attachment checkpoint only; no prompt or baseline-image comparison. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go; isolated HOME/config/workspace; Codex startup only",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeLaunchFocusReturn$' -count=1 -timeout=3m -v",
        "assertions": [
          "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered."
        ],
        "evidence": [
          "launch-focus-terminal"
        ]
      },
      {
        "id": "launch-focus-dashboard",
        "title": "Launch focus · dashboard",
        "file": "appedia/evidence/current/codex/dashboard.png",
        "state": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "observation": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "limits": "Current Linux launch-focus checkpoint. No model prompt or pixel-baseline comparison.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go; isolated HOME/config/workspace; Codex startup only",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeLaunchFocusReturn$' -count=1 -timeout=3m -v",
        "assertions": "Ctrl+K restores the dashboard with both sessions, action hints and the selected session header.",
        "evidence": [
          "tui-launch-focus"
        ],
        "at": "2026-11-19T21:27:15.182353193Z"
      },
      {
        "id": "launch-focus-reattached",
        "title": "Launch focus · reattached (historical)",
        "file": "tests/e2e/artifacts/launch-focus/reattached.png",
        "state": "reattached",
        "observation": "The isolated Codex startup input screen is visible.",
        "limits": "Startup/attachment checkpoint only; no prompt or baseline-image comparison. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go; isolated HOME/config/workspace; Codex startup only",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeLaunchFocusReturn$' -count=1 -timeout=3m -v",
        "assertions": [
          "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated."
        ],
        "evidence": [
          "launch-focus-terminal"
        ]
      },
      {
        "id": "tui-header-minimum",
        "title": "Session header at 80×24",
        "unit": "cells",
        "environment": "Linux, Codex CLI and tui-test",
        "limits": "Minimum supported terminal size. Artwork is omitted and metadata is clipped to the narrow center.",
        "evidence": [
          "tui-codex"
        ],
        "file": "appedia/evidence/current/codex/directory/supported-minimum.png",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCodexOfflineWorkspaceAndReports$' -count=1 -timeout=3m -v",
        "at": "2026-12-06T11:13:11.217Z",
        "size": [
          80,
          24
        ],
        "state": "At 80×24 the selected session header and directory body remain visible.",
        "observation": "At 80×24 the selected session header and directory body remain visible.",
        "assertions": "At 80×24 the selected session header and directory body remain visible."
      },
      {
        "id": "launch-focus-dashboard-historical",
        "title": "Launch focus · dashboard (historical terminal preview)",
        "file": "tests/e2e/artifacts/launch-focus/dashboard.png",
        "state": "dashboard",
        "observation": "The created session and older session are visible with session-pane actions after detach.",
        "limits": "Startup/attachment checkpoint only; no prompt or baseline-image comparison. Retained from the project Appedia as historical evidence.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test Go; isolated HOME/config/workspace; Codex startup only",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestNativeLaunchFocusReturn$' -count=1 -timeout=3m -v",
        "assertions": [
          "Ctrl+K restores the dashboard with both sessions visible and session-pane action hints, without pressing Tab."
        ],
        "evidence": [
          "launch-focus-terminal"
        ]
      },
      {
        "id": "e2e-codex-attached",
        "title": "Codex after card launch",
        "file": "tmp/appediff/runs/codex/attached.png",
        "state": "Idle Codex after naming and attaching to a fresh session.",
        "observation": "The Codex screen shows an empty input prompt and GPT-6-Sol high in the footer.",
        "limits": "The footer value is a visual observation. The test asserts the saved card value and the CLI reaching its idle prompt.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Project tui-test Go harness and Codex CLI 0.171.0 with an unreachable loopback provider",
        "command": "go test -tags=e2e -count=1 -timeout=8m -json ./tests/e2e",
        "assertions": [
          "The real Codex input screen is visible after card launch and name confirmation; no agent prompt was entered."
        ],
        "evidence": [
          "e2e-launch-focus"
        ],
        "at": "2026-11-21T21:33:33.089Z"
      },
      {
        "id": "e2e-codex-reattached",
        "title": "Codex after reattaching",
        "file": "tmp/appediff/runs/codex/reattached.png",
        "state": "The original agent process is active after detach and reattach.",
        "observation": "The same workspace path and GPT-6-Sol high appear after reattaching.",
        "limits": "The fixture verifies session identity. The screenshot does not establish the effort flag.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Project tui-test Go harness and Codex CLI 0.171.0 with an unreachable loopback provider",
        "command": "go test -tags=e2e -count=1 -timeout=8m -json ./tests/e2e",
        "assertions": [
          "Enter without pane navigation reattaches to the same live process; exactly two persisted sessions remain and the older session stays terminated."
        ],
        "evidence": [
          "e2e-launch-focus"
        ],
        "at": "2026-11-21T21:33:33.375Z"
      },
      {
        "id": "e2e-card-effort-reopened",
        "title": "Saved reasoning effort after reopening",
        "file": "tmp/terminal-evidence/native/card-effort-reopened.png",
        "state": "Edit ID Card after saving and reopening the launch card.",
        "observation": "The Reasoning effort row reads high, directly below the Model row.",
        "limits": "The checkpoint covers saving and reopening an existing card at 120×40.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Kankuro terminal driven by the project tui-test Go harness",
        "command": "go test -tags=e2e ./tests/e2e -count=1 -timeout=5m -json",
        "assertions": [
          "Reopening the saved card shows high on the Reasoning effort row."
        ],
        "evidence": [
          "e2e-card-effort"
        ]
      },
      {
        "id": "duplicate-skills-120x40",
        "title": "Duplicate skills at 120×40",
        "file": "tmp/terminal-evidence/skills/duplicate-skills-120x40.png",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "state": "Card editor Skills list with both format entries visible",
        "observation": "The two checkbox rows read format (team-skills) and format (local-skills). Both source names are legible.",
        "assertions": [
          "Both format rows and their distinct team-skills and local-skills source labels are visible."
        ],
        "at": "2026-12-12T00:55:26.93930727Z",
        "environment": "Kankuro executable driven by tui-test in an isolated model-free fixture",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestDuplicateSkillLabelsJourney$' -count=1 -timeout=3m -v",
        "limits": "The fixture hides the optional Personas and MCPs sections. The journey asserts terminal rows, with no pixel-baseline comparison.",
        "evidence": [
          "duplicate-skills-duplicate-skill-e2e",
          "duplicate-skills-duplicate-skill-run-record"
        ]
      },
      {
        "id": "duplicate-skills-80x24",
        "title": "Duplicate skills at 80×24",
        "file": "tmp/terminal-evidence/skills/duplicate-skills-80x24.png",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "state": "Card editor Skills list with both format entries visible",
        "observation": "The two checkbox rows read format (team-skills) and format (local-skills). Both source names are legible.",
        "assertions": [
          "Both format rows and their distinct team-skills and local-skills source labels are visible."
        ],
        "at": "2026-12-12T00:55:26.95315057Z",
        "environment": "Kankuro executable driven by tui-test in an isolated model-free fixture",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestDuplicateSkillLabelsJourney$' -count=1 -timeout=3m -v",
        "limits": "The fixture hides the optional Personas and MCPs sections. The journey asserts terminal rows, with no pixel-baseline comparison.",
        "evidence": [
          "duplicate-skills-duplicate-skill-e2e",
          "duplicate-skills-duplicate-skill-run-record"
        ]
      },
      {
        "id": "editor-height-160x60",
        "title": "Card editor at 160×60",
        "file": "tmp/terminal-evidence/skills/card-editor-height/card-editor-160x60.png",
        "size": [
          160,
          60
        ],
        "unit": "cells",
        "state": "Editor with 20 visible skills and more available by keyboard.",
        "assertions": [
          "Shows 20 skill rows, overflow, and the frame border immediately above the legend on the last row."
        ],
        "at": "2026-12-12T00:52:09.32269368Z",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCardEditorHeightJourney$' -count=1 -timeout=3m -v",
        "environment": "Kankuro executable driven by the tui-test Go binding in an isolated Linux terminal.",
        "limits": "Terminal cell assertions. The fixture enables Skills only.",
        "evidence": [
          "editor-height-terminal",
          "editor-height-terminal-record"
        ],
        "observation": "Twenty Skills rows and a lower overflow marker are visible above the frame border and the legend."
      },
      {
        "id": "editor-height-80x24",
        "title": "Card editor at 80×24",
        "file": "tmp/terminal-evidence/skills/card-editor-height/card-editor-80x24.png",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "state": "Editor with 1 visible skills and more available by keyboard.",
        "assertions": [
          "Shows 2 skill rows, overflow, and the frame border immediately above the legend on the last row."
        ],
        "at": "2026-12-12T00:52:09.546305981Z",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestCardEditorHeightJourney$' -count=1 -timeout=3m -v",
        "environment": "Kankuro executable driven by the tui-test Go binding in an isolated Linux terminal.",
        "limits": "Terminal cell assertions. The fixture enables Skills only.",
        "evidence": [
          "editor-height-terminal",
          "editor-height-terminal-record"
        ],
        "observation": "One selected skill sits between the overflow markers. The form scroll marker appears at the top and the legend sits directly below the frame."
      },
      {
        "id": "settings-current-settings-settings-120x40",
        "title": "Settings · 120x40",
        "file": "tmp/sendmsg-checks/settings/settings-120x40.png",
        "state": "Settings inventory and controls appear at 120×40.",
        "observation": "The four settings and five empty or built-in inventory groups appear in the same frame at 120×40.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:43:21.899583316Z",
        "assertions": [
          "Settings inventory and controls appear at 120×40."
        ],
        "evidence": [
          "settings-ev-settings-journey"
        ]
      },
      {
        "id": "settings-current-settings-settings-80x24",
        "title": "Settings · 80x24",
        "file": "tmp/sendmsg-checks/settings/settings-80x24.png",
        "state": "Settings inventory and help fit at 80×24.",
        "observation": "The read-only footer and all five inventory headings are visible at 80×24.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:43:22.422282327Z",
        "assertions": [
          "Settings inventory and help fit at 80×24."
        ],
        "evidence": [
          "settings-ev-settings-journey"
        ]
      },
      {
        "id": "settings-current-settings-settings-edit-80x24",
        "title": "Settings · edit-80x24",
        "file": "tmp/sendmsg-checks/settings/settings-edit-80x24.png",
        "state": "All management actions and cancel help fit at 80×24.",
        "observation": "Both inputs, both toggles, five manager actions and the cancel footer are visible together at 80×24.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:43:22.489035261Z",
        "assertions": [
          "All management actions and cancel help fit at 80×24."
        ],
        "evidence": [
          "settings-ev-settings-journey"
        ]
      },
      {
        "id": "settings-current-mcp-list",
        "title": "MCP Manager · list",
        "file": "tmp/sendmsg-checks/mcp/list.png",
        "state": "Only the protected built-in and New are initially available.",
        "observation": "Project test checkpoint. Only the protected built-in and New are initially available.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:06.426580249Z",
        "assertions": [
          "Only the protected built-in and New are initially available."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "settings-current-mcp-new",
        "title": "MCP Manager · new",
        "file": "tmp/sendmsg-checks/mcp/new.png",
        "state": "New opens a blank MCP form with save/back instructions.",
        "observation": "Project test checkpoint. New opens a blank MCP form with save/back instructions.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:06.620714352Z",
        "assertions": [
          "New opens a blank MCP form with save/back instructions."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "settings-current-mcp-edit",
        "title": "MCP Manager · edit",
        "file": "tmp/sendmsg-checks/mcp/edit.png",
        "state": "Existing entry loads its name and command in the editor.",
        "observation": "Project test checkpoint. Existing entry loads its name and command in the editor.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:06.842207624Z",
        "assertions": [
          "Existing entry loads its name and command in the editor."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "settings-current-mcp-edited-list",
        "title": "MCP Manager · edited-list",
        "file": "tmp/sendmsg-checks/mcp/edited-list.png",
        "state": "At 80×24 the renamed server, protected built-in, New and help are visible.",
        "observation": "Project test checkpoint. At 80×24 the renamed server, protected built-in, New and help are visible.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:06.925696265Z",
        "assertions": [
          "At 80×24 the renamed server, protected built-in, New and help are visible."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "settings-current-mcp-confirm",
        "title": "MCP Manager · confirm",
        "file": "tmp/sendmsg-checks/mcp/confirm.png",
        "state": "Delete opens a named confirmation with confirm/cancel instructions at 80×24.",
        "observation": "Project test checkpoint. Delete opens a named confirmation with confirm/cancel instructions at 80×24.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:07.039436746Z",
        "assertions": [
          "Delete opens a named confirmation with confirm/cancel instructions at 80×24."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "settings-current-mcp-deleted",
        "title": "MCP Manager · deleted",
        "file": "tmp/sendmsg-checks/mcp/deleted.png",
        "state": "Confirmed deletion removes the custom definition and retains built-in/New at 80×24.",
        "observation": "Project test checkpoint. Confirmed deletion removes the custom definition and retains built-in/New at 80×24.",
        "limits": "Head capture from a disposable profile. No pixel-baseline comparison.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated Kankuro configuration",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:07.275721789Z",
        "assertions": [
          "Confirmed deletion removes the custom definition and retains built-in/New at 80×24."
        ],
        "evidence": [
          "settings-ev-mcp-journey"
        ]
      },
      {
        "id": "msg-composer",
        "title": "Message composer",
        "file": "tmp/sendmsg-checks/scheduled/composer.png",
        "state": "Open the composer on the selected live session",
        "observation": "The destination, editor and four timing choices fit in the frame.",
        "limits": "Screenshot instrumentation used a temporary test overlay. The terminal runs a fake agent.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:20.246Z",
        "assertions": [
          "The terminal contains the recipient name in the composer title."
        ],
        "evidence": [
          "msg-terminal"
        ]
      },
      {
        "id": "msg-queued",
        "title": "Immediate message queued",
        "file": "tmp/sendmsg-checks/scheduled/queued.png",
        "state": "Confirm Now using the Submit control",
        "observation": "The confirmation shows the submitted prompt and return hints.",
        "limits": "Screenshot instrumentation used a temporary test overlay. The terminal runs a fake agent.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:20.309Z",
        "assertions": [
          "The terminal contains Message queued."
        ],
        "evidence": [
          "msg-terminal"
        ]
      },
      {
        "id": "msg-recurring-confirmed",
        "title": "Recurring schedule confirmed",
        "file": "tmp/sendmsg-checks/scheduled/recurring-confirmed.png",
        "state": "Submit a one-minute recurring interval",
        "observation": "The confirmation shows the submitted prompt and first due time.",
        "limits": "Screenshot instrumentation used a temporary test overlay. The terminal runs a fake agent.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../captures-overlay.json -tags=e2e ./tests/e2e -run '^Test(MCPManagerJourney|ScheduledHumanMessageJourney|SettingsInventoryJourney)$' -count=1 -timeout=4m -v",
        "at": "2026-12-08T21:42:20.696Z",
        "assertions": [
          "The terminal contains Scheduled for."
        ],
        "evidence": [
          "msg-terminal"
        ]
      },
      {
        "id": "msg-feedback-visible",
        "title": "Delivery feedback visible",
        "file": "tmp/feedback-checks/visible.png",
        "state": "After the fake agent receives the first prompt",
        "observation": "The submission notice occupies the row above the dashboard.",
        "limits": "A single checkpoint from the model-free terminal journey.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../feedback-overlay.json -tags=e2e ./tests/e2e -run '^TestDeliveryFeedbackTerminalJourney$' -v -count=1 -timeout=90s",
        "at": "2026-12-08T23:57:43.338Z",
        "assertions": [
          "The terminal contains message submitted."
        ],
        "evidence": [
          "msg-feedback-terminal"
        ]
      },
      {
        "id": "msg-feedback-after-navigation",
        "title": "Delivery feedback dismissed by leaving",
        "file": "tmp/feedback-checks/after-navigation.png",
        "state": "After returning from the MCP manager",
        "observation": "The notice row is clear and the dashboard fills the terminal.",
        "limits": "A single checkpoint from the model-free terminal journey.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../feedback-overlay.json -tags=e2e ./tests/e2e -run '^TestDeliveryFeedbackTerminalJourney$' -v -count=1 -timeout=90s",
        "at": "2026-12-08T23:57:43.509Z",
        "assertions": [
          "The dashboard is visible and message submitted is absent."
        ],
        "evidence": [
          "msg-feedback-terminal"
        ]
      },
      {
        "id": "msg-feedback-after-expiry",
        "title": "Delivery feedback expired",
        "file": "tmp/feedback-checks/after-expiry.png",
        "state": "After the second notice clears without navigation",
        "observation": "The dashboard reclaims the status row.",
        "limits": "A single checkpoint from the model-free terminal journey.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, isolated fake agent",
        "command": "go test -p=2 -overlay ../feedback-overlay.json -tags=e2e ./tests/e2e -run '^TestDeliveryFeedbackTerminalJourney$' -v -count=1 -timeout=90s",
        "at": "2026-12-08T23:57:51.301Z",
        "assertions": [
          "The second notice appeared and then became absent while the dashboard stayed open."
        ],
        "evidence": [
          "msg-feedback-terminal"
        ]
      },
      {
        "id": "png-selector",
        "title": "Selector at 120×40",
        "file": "tests/e2e/artifacts/png-puppet/selector.png",
        "state": "PNG half blocks appear in the puppet selector.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:06.623290094Z",
        "assertions": [
          "The selector shows the 16×8 half-block fixture in a 16-column viewport, with fixture color in the capture."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-selector-80",
        "title": "Selector at 80×24",
        "file": "tests/e2e/artifacts/png-puppet/selector-80.png",
        "state": "Selector keeps the PNG visible at the minimum size.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:06.713027404Z",
        "assertions": [
          "The selector retains the full 16×8 fixture and its color at 80×24."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-dashboard",
        "title": "Dashboard at 120×40",
        "file": "tests/e2e/artifacts/png-puppet/dashboard.png",
        "state": "PNG half blocks appear on the saved card.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:06.814841655Z",
        "assertions": [
          "The saved card shows the 16×8 fixture, and the capture contains its color."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-dashboard-80",
        "title": "Dashboard at 80×24",
        "file": "tests/e2e/artifacts/png-puppet/dashboard-80.png",
        "state": "PNG artwork remains visible at 80×24.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:06.902375856Z",
        "assertions": [
          "The dashboard still shows half-block artwork at 80×24."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-editor",
        "title": "Editor at 120×40",
        "file": "tests/e2e/artifacts/png-puppet/editor.png",
        "state": "Reopened editor displays the saved PNG in its photo frame.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:06.989874056Z",
        "assertions": [
          "Reopening shows the saved ID’s 16×8 portrait in the full frame. The right of the capture contains the fixture color."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-editor-80",
        "title": "Editor at 80×24",
        "file": "tests/e2e/artifacts/png-puppet/editor-80.png",
        "state": "Reopened editor retains the PNG selection at the minimum size.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:07.079601616Z",
        "assertions": [
          "The compact editor still shows the saved artwork name and a 10×5 portrait within 80×24."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-session",
        "title": "Session at 120×40",
        "file": "tests/e2e/artifacts/png-puppet/session.png",
        "state": "Selected session header displays PNG artwork.",
        "observation": "The solid yellow square is the synthetic PNG fixture.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:07.421338058Z",
        "assertions": [
          "The session header shows the session metadata and a 16×8 fixture. The center region contains its color."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "png-session-80",
        "title": "Session at 80×24",
        "file": "tests/e2e/artifacts/png-puppet/session-80.png",
        "state": "Session header fits the minimum terminal size; compact layout may hide artwork.",
        "observation": "Minimum-size session header.",
        "limits": "One synthetic fixture; the capture documents the asserted terminal state.",
        "size": [
          80,
          24
        ],
        "unit": "cells",
        "environment": "tui-test, xterm-256color, truecolor",
        "command": "go test -tags=e2e ./tests/e2e -run '^TestPNGPuppetJourney$' -count=1 -timeout=3m",
        "at": "2026-12-12T00:52:07.463033409Z",
        "assertions": [
          "The session name remains visible and the output stays within 80×24."
        ],
        "evidence": [
          "png-journey"
        ]
      },
      {
        "id": "capability-head-wide",
        "title": "Expanded card · 120×40",
        "file": "tmp/captures/capability-cards/head/wide.png",
        "state": "Agent card with 15 capabilities",
        "observation": "The persona label appears below the skills, aligned with the left side of the card.",
        "limits": "Same local card with eight skills and seven personas. No live agent.",
        "size": [
          120,
          40
        ],
        "unit": "cells",
        "environment": "Linux amd64 · tui-test",
        "command": "go test -overlay=<overlay.json> -tags=e2e ./tests/e2e -run '^TestCapabilityCardCaptures$' -count=1 -timeout=3m",
        "at": "2026-12-12T21:59:15.06016118Z",
        "assertions": [
          "The 10-row card shows 9 of 15 labels across 5 rows with +6."
        ],
        "evidence": [
          "capability-terminal"
        ]
      },
      {
        "id": "capability-head-compact",
        "title": "Compact card · 100×24",
        "file": "tmp/captures/capability-cards/head/compact.png",
        "state": "Agent card with 15 capabilities",
        "observation": "The final label and overflow count fit beside the portrait’s bottom line.",
        "limits": "Same local card with eight skills and seven personas. No live agent.",
        "size": [
          100,
          24
        ],
        "unit": "cells",
        "environment": "Linux amd64 · tui-test",
        "command": "go test -overlay=<overlay.json> -tags=e2e ./tests/e2e -run '^TestCapabilityCardCaptures$' -count=1 -timeout=3m",
        "at": "2026-12-12T21:59:15.113989189Z",
        "assertions": [
          "The 7-row card shows 3 of 15 labels across 2 rows with +12."
        ],
        "evidence": [
          "capability-terminal"
        ]
      }
    ]
  }
};
