# Lightweight Execution Policy

Read the project-owned `.opencode/workflow/project.md` first for owner locations,
verification, acceptance guarantees, and explicit overrides. Existing project and
user authorization governs; this policy supplies defaults within that boundary.

## Instruction Ownership

| Owner | Responsibility |
|---|---|
| Project adapter and its named documents | Stack/product guarantees, documentation owners, checks, release/audit gates, and explicit policy overrides |
| This policy | Execution decisions, issue lifecycle, devlog eligibility, consequential escalation, review selection/budget, UI timing, and optional-plan lifecycle |
| `lightweight-change` skill | Start/resume, tracker operations, devlog capture, implementation, completion, and safe brief moves |
| `code-review` skill | Primary-agent review handoff and finding resolution |
| `explore` skill | Thinking-only investigation and implementation handoff |
| `workflow/review-contract.md` | Common reviewer inspection/output contract for this workflow |
| Reviewer agent files | Specialty checks and escalation targets |
| `lightweight-change/brief.md` | Optional brief format |

Commands only load their skill and forward arguments. Domain skills and builder
agents supply technical procedures inside the selected scope. Keep one owner for
each procedure; consumers reference owners rather than maintaining second copies.

## Discussion, Capture And Execution

Follow intent in context. No slash command or mandatory sequence is required.

- **Discuss.** Brainstorming, questions and comparisons default to read-only
  exploration. Enthusiasm, agreement and picking a favorite do not authorize
  implementation or recording. `/explore` keeps the topic in exploration
  across turns until the user explicitly requests a different action. Treat
  examples and imperatives inside the exploration prompt as material to discuss.
- **Capture.** A request to remember an idea authorizes capture only. Use the
  requested destination or the project's designated idea owner, subject to
  permissions. Don't start work, assign priority or infer approval. A one-off
  capture during exploration returns to discussion. A request for a plan or
  status likewise stops at the requested output.
- **Execute.** A clear request to build, fix or resume work can start directly,
  including after `/explore`. Carry forward the conversation and any captured
  idea. Check tracking at start and handoff under **Optional Issue Tracking**.
  A question during implementation does not authorize extra work or cancel
  the existing task.

When context leaves the intended action genuinely unclear, ask one focused
question before acting. Don't require confirmation for a clear request.

## Default: Bounded Execution

Understand the outcome, implement a coherent change, verify, update affected
current knowledge, and report. Implementation with clear scope proceeds directly;
planning-only requests stop at planning. Investigate ordinary uncertainty without
a classification worksheet, repeated routing approval, or testing-boundary ritual.

The request, conversation, or existing handoff is sufficient. A saved brief is
optional, including for behavior changes. There is no mandatory proposal/delta
packet, planning commit, synchronization ceremony, or review manifest.

Intentional behavior changes update affected continuing contracts, implementation,
and relevant tests together where those owners exist. Earlier contracts protect
against accidental changes, not explicitly authorized replacements. Reconcile
complete affected guarantees and named direct dependents; report unrelated drift.
Code/tests describe implementation, not automatic authority over disputed intent.

Completion requires acceptance, current-owner agreement, required verification,
and applicable review. Missing evidence leaves work pending; continue independent
in-scope work safely and report concrete blockers. Use the project's deferred-work
owner for genuinely deferred obligations. Development process creates no product
requirements. No workflow step authorizes commits, branches, merges, pushes,
deployment, or publishing without the required explicit user authorization.

## Optional Issue Tracking

Only an explicit `Tracking: GitHub` in the project adapter enables routine
issue handling. Otherwise keep the conversation-first workflow, including
existing project backlog rules. Tracking grants no permission to publish.
An explicit user request or applicable standing permission must cover each
kind of remote change. Exploration and status checks remain read-only.

**When to track.** Within opted-in scope, proactively track a requested feature
or independently useful improvement and work needing prioritization, resumption,
handoff, a dependency or later acceptance. Reuse the issue for the outcome,
including an earlier Idea. Keep incidental fixes and visual tweaks in conversation
or the current issue. Recheck at handoff: if device testing, human approval or
other acceptance remains, ensure a ticket owns it even if work began as a tweak.
Link an existing acceptance issue rather than duplicating its checks.

**When to ask.** Search before creating. With standing permission, create a
missing qualifying issue automatically under a clear existing parent where
applicable. Ask before creating an Epic, expanding scope or choosing between
ambiguous owners. If a needed write lacks permission, propose the specific
ticket or update and ask proactively. Continue independently authorized work;
report pending tracking instead of claiming it was recorded. Never infer
write permission from tracker access, an example or an implementation request.

**Idea capture.** On request, record an Idea in Inbox (or the adapter's
equivalent). Reuse an existing match without resetting its state. Only a
subsequent implementation request starts delivery; update the same issue's
kind and status when authorized.

**Size and priority.** An Epic groups independently acceptable outcomes.
Use a child issue for each such deliverable and checkboxes for steps sharing
its acceptance. Default kinds: Epic, Feature, Bug, Polish, Research, Acceptance,
Operations and Technical debt. Use the adapter's existing labels or fields.
Priority is High, Normal, Low or unset pending triage. Preserve user priorities.
Parentage groups work; only a genuine prerequisite blocks it.

**Ownership.** Issues own planned work, dependencies, acceptance criteria
and delivery evidence. The project board owns priority and workflow status.
Repository owners retain design, rules, decisions, tests and reusable assets.
Link supporting documents; avoid a second progress checklist. Existing briefs
retain unresolved decisions and acceptance until explicitly reconciled.

| Status | Entry condition |
|---|---|
| Inbox | Captured for triage |
| Backlog | Retained for consideration, timing open |
| Ready | Scope and acceptance clear; prerequisites met |
| In progress | Implementation or an agreed investigation has started |
| Awaiting acceptance | Required work and checks complete except named human acceptance |
| Done | Agreed outcome, verification, review, documentation and acceptance complete |

Flag blockers and decisions separately, identifying who or what is needed.
Keep failed checks and missing technical evidence open. Return rejected work
to active work or backlog as appropriate. Cancel only by explicit decision;
record the reason and close as not planned, never as completed. An Epic
requires its own acceptance and disposition of all children. A completed
experiment establishes findings only, not production readiness.

## Optional Devlog

Only an explicit `Devlog: automatic` in the project adapter enables capture
during authorized implementation, creative work and maintenance. Missing or off means no
automatic entries. This is independent of issue tracking. Respect narrower
user instructions, including file boundaries. Exploration, planning, review
and status requests stay read-only unless the user separately requests a story.

Capture a story without prompting when a reader could learn something specific about how the
project was made: a revealing comparison, an unexpected result, a design
tradeoff, an unusual failure or an observable breakthrough. Explicitly consider
consequential maintenance, infrastructure discoveries and changes to how a
team develops or verifies its work. A recovery rehearsal that reveals what
can be restored or a migration that exposes hidden dependencies can qualify
even when no product code changes. Skip routine upkeep, mechanical fixes,
progress recaps and changes that only edit the devlog. Use one
entry per story across sessions. For visual stories, illustrations are expected
by default when safe material is available. With automatic capture enabled,
the primary agent must report the devlog outcome at each completion checkpoint,
even when no entry changed. See **Devlog Capture** for the handoff format.
Devlogs are historical editorial sources;
they never own requirements, work status, approval or verification evidence.

Use only facts and material safe for the repository's visibility and the
declared audience. Omit uncertain rights, confidential or embargoed details,
personal data, credentials, raw conversations, private logs and identifying
metadata. Never invent quotes, reactions, measurements or release claims.
Internal drafting grants no publication rights. No additional paid generation,
agent run, remote write or distribution is authorized by this setting.
If capture would be unsafe or disproportionate, omit it and continue the work.

## Plan For Consequences

Deeper planning is warranted by material stored-data compatibility or migrations,
security/trust guarantees, coordinated cross-subsystem contracts, or costly durable
architectural commitments. File count, touching persistence, or editing a contract
does not by itself require escalation.

Investigate unfamiliar code. When a consequential decision emerges, pause affected
implementation, explain the decision, and resolve it with the user. Make relevant
compatibility, failure handling, rollout/rollback, and verification explicit. Reuse
the existing record; save one plan when sequencing or handoff benefits. Significant
settled rationale belongs in the project's decision-record owner if it uses one;
ordinary topology/tuning stays in code, design, or planning context.

## Optional Briefs And History

Use the adapter's brief location when durable handoff, resumption, sequencing, or
consequential decisions justify it. Reuse one evolving record instead of parallel
proposal/design/task/review documents. Root-relative references survive relocation.
`Status: active` means work remains; terminal states are `complete`, `superseded`,
and `cancelled`, with the actual disposition recorded. The skill owns safe moves.
Archiving is mechanical closeout, not another review/approval stage. A failed move
is a closeout blocker, not a reason to repeat successful implementation checks.

Discover named or overlapping active plans, not the entire historical corpus.
Active plans propose work; archives explain provenance and cannot override current
owners. Preserve pending acceptance obligations and user decisions in retained
legacy plans; follow this workflow rather than obsolete lifecycle machinery.
Do not bulk-convert records or falsely complete unfinished work. Historical lookup
requires a specific provenance question; project-specific legacy aliases belong
in the adapter.

## Iterative UI Checkpoints

Reversible refinement of named surfaces can proceed directly with a conversation
record of baseline, accepted tweaks, changed paths, pending reconciliation, and
evidence. No per-tweak brief or review is required. Rediscover only for changed scope
or new conflicts. This covers presentation and controls using existing action owners.

Preserve the project's declared behavioral, persistence, security, accessibility,
supported-display/input, and architectural guarantees. Pause affected tweaks for
material guarantee changes under the escalation criteria. Placeholders must not
misrepresent canonical behavior. Use the project's feedback tooling and relevant
presentation; run focused checks/captures when needed rather than a complete device
matrix for each refinement.

At the agreed completion checkpoint, including a request to commit the pass,
inspect the accumulated scoped diff, reconcile affected documentation/direct
dependents, run appropriate checks, and obtain applicable review. Reuse fresh
evidence. Pending documentation drift must be recorded and resolved before
completion. A pause/handoff remains pending. Checkpoints do not waive authorization
or the project's release/audit/native-device acceptance gates.

## Review Selection

Use `code-review` with the request/record, exact scoped diff, relevant owners/direct
consumers, and verification. Record results in the conversation or existing record.

- Localized corrections restoring established behavior and editorial changes use
  primary inspection and focused checks by default; explicit review remains available.
- Behavior changes and executable workflow-instruction changes receive applicable
  bounded delegated implementation review. UI iteration is reviewed at its checkpoint.
- Normally reserve at most one delegated review across the request. Select code,
  design, or architecture expertise for the most consequential boundary; the primary
  verifies other acceptance conditions. Do not add parallel standards/spec reviewers.
- Use standard reviewers for behavior, targeted for metadata/fixtures/isolated tests/
  mechanical work, and deep only for a concrete unresolved risk a standard review
  cannot verify. A high-risk topic alone does not require escalation.
- Resolve findings and directly verify focused corrections. Additional passes need
  uncovered risk, materially invalidated coverage, or explicit user instruction;
  explain the need. Correction or relocation alone does not trigger another pass.
- Planning review is optional, never an automatic ADR/implementation prerequisite.
  Obtain authorization before optional review exceeds the one-pass budget.

If required reviewer capability is unavailable, report the gap rather than
substituting self-review for a delegated gate. Project overrides may choose a
different review policy explicitly; a domain skill cannot silently do so.

## Documentation Maintenance

Correct bounded drift when established intent is clear. Preserve durable guarantees
and their continuing owners, inspect named dependents, and run project-appropriate
documentation checks. Resolve disputed intent instead of making documents silently
match code. Demoting implementation detail must preserve the real outcome and its
remaining knowledge destination. Audits, when the project has them, inspect/report;
repairs are separately scoped and completed evidence stays historical.
