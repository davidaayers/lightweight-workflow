# Lightweight Workflow

A project-local OpenCode module for bounded execution: understand, implement,
verify, update current knowledge, and report. Conversation is the default record;
one optional brief supports useful handoff or consequential decisions.

Requires Node 22 or later. No package installation, OpenSpec, game engine, formal
spec corpus, global reviewer setup, or particular model provider is required.

## Motivation

This workflow grew out of using OpenSpec with additional ADR and review stages
for an actively evolving project. Explicit contracts and recorded decisions were
valuable, but the surrounding change-management process became costly for ordinary
work: proposal and delta packets, repeated planning documents, review manifests,
planning commits, and separate synchronization and archive steps. Small fixes and
UI refinements could spend more effort satisfying the lifecycle than improving
the product. Coding agents also had to navigate overlapping instructions and
decide which artifact owned each fact.

Lightweight Workflow keeps the useful discipline—clear scope, consequential
decisions, meaningful verification, bounded review, and current documentation—while
making the process proportional to the work. A clear implementation request can
proceed directly. Conversation is sufficient for ordinary work; one evolving brief
is available when it improves handoff or sequencing. Planning depth follows actual
compatibility, security, persistence, and architectural consequences rather than
the number of files changed. Reversible UI work can iterate with review and
reconciliation at an agreed completion checkpoint.

Projects can retain their specs, ADRs, and historical plans without retaining
OpenSpec tooling or its change lifecycle. Each project names its own continuing
owners and acceptance requirements in a small adapter, and the shared module owns
the execution procedures. The aim is less duplicated paperwork and fewer routing
decisions, with the same responsibility to verify outcomes and preserve guarantees.

## What's Included

| Component | Purpose |
|---|---|
| Execution policy | Bounded execution, optional issue tracking, consequential planning, optional briefs, UI checkpoints, and review selection |
| `lightweight-change` skill and command | Build or resume a change through implementation, verification, reconciliation, and completion |
| `explore` skill and command | Investigate a problem or compare ideas without implementing |
| `code-review` skill and command | Prepare a scoped review, resolve findings, and track relevant evidence |
| Brief template | One optional saved record for outcome, approach, work, evidence, and disposition |
| Reviewer contract and seven agents | Code review (standard, targeted, deep), architecture review (standard, deep), and design/UX review (standard, deep) |
| Project adapter template | Declare project owners, checks, constraints, and explicit overrides |
| Installer and verification tools | Explicit project-local installation/update, version and content-hash recording, and drift checks |
| Source checks and installer tests | Check instruction wiring and exercise adoption, updates, overwrite protection, and standalone verification |

The slash commands are `/lightweight-change`, `/explore`, and `/code-review`.
Reviewers are self-contained and do not pin a model or provider. Installation
manages 17 core files and seeds a separate project-owned adapter.

Product-specific rules, technology choices, verification commands, release gates,
ADR authoring, spec governance, and corpus audits belong to the project or separately
scoped modules. File ownership and maintenance boundaries are detailed below.

## Install And Adopt

For game projects, see the [Furiously Inactive game workspace convention](game-workspace.md)
when setting up a checkout or deciding where to keep art, builds, and evidence.
This optional guide lives in the module repository. The installer leaves workspace
layout to each project.

From this module's checkout:

```bash
node install.mjs /path/to/project
```

The project directory must exist. The installer copies the managed payload and
records its version and exact content hashes in
`.opencode/workflow/installation.json`. Commit these files in the consumer for
reproducibility. It creates `.opencode/workflow/project.md` from the template only
when absent; that adapter remains project-owned on every subsequent update.

Review and complete the adapter, then add this pointer to the project's `AGENTS.md`:

```markdown
## Workflow

Use the project-local lightweight workflow. Read
`.opencode/workflow/project.md` for project owners and overrides and
`.opencode/workflow/policy.md` for shared execution/review policy.
```

The installer does not edit `AGENTS.md`, project configuration, verification
commands, global OpenCode files, or other skills. The adapter names existing owners;
projects without formal specs or ADRs do not need to create them. Adoption is
complete only after wiring the pointer and reviewing that project policy.

Restart OpenCode after installation/update. `/lightweight-change`, `/explore`, and
`/code-review` use the installed skills. Project-local reviewer definitions are
self-contained and do not pin models or reasoning variants; choose those in the
project's OpenCode configuration when needed. Their names match the conventional
shared reviewers, so inspect existing definitions before adoption.

## From discussion to delivery (0.4)

| Example | Expected response |
|---|---|
| “What if we let people save searches?” | Discuss options, with no writes. |
| `/explore saved searches` then “I love the second option” | Keep exploring. No plan, ticket or implementation. |
| “Save that idea for later” | Capture only, using the project's destination and permissions. Stay in discussion. |
| “Let's build it” | Reuse the conversation and any captured Idea. Check tracking and start implementation. |
| “Tighten the spacing” during delivery | Keep the tweak with the current work. |
| “We still need someone to test it on a real device” | Check that an issue owns the outstanding acceptance in tracked scope. |

The [intent policy](payload/.opencode/workflow/policy.md#discussion-capture-and-execution)
works with tracking off. Existing adapters keep their permissions on upgrade.
For a local-only project, set `Idea destination: docs/ideas.md` or name another
existing owner. A clear build request can skip exploration and capture.

## Optional devlog (0.5)

To try this in a private project, add this section to the project adapter,
or edit the existing section after a fresh install:

```markdown
## Devlog

Devlog: automatic
Directory: devlog/
Audience: internal editorial drafting only.
```

At each completion checkpoint the agent reviews the whole increment, including
maintenance, infrastructure and workflow changes. It records each qualifying
story without prompting. Visual stories include available, safe illustrations
of the design process and an animated preview or stills when motion matters.
The final handoff reports **Devlog updated** with entry links, **Devlog reviewed**
with a reason for no change, or **Devlog pending** with a capture gap.
For example, record what a restore drill proved and what remained untested.
A routine backup rotation needs no entry. Later sessions extend the same story. A reader
can discover changes from Git history under the configured directory.
This is an agent instruction, with no watcher, scheduled job, extra model
call or publishing integration. Tracking can stay off. Existing adapters
remain unchanged on upgrade. Set `Devlog: off` to stop future capture.

See [eligibility and safety](payload/.opencode/workflow/policy.md#optional-devlog)
and [capture, format and size guidance](payload/.opencode/skills/lightweight-change/SKILL.md#devlog-capture).

## Optional GitHub tracking (0.2)

An agent follows these instructions through the existing `lightweight-change`
skill. There is no background synchronization, GitHub Action or installation
dependency on `gh`. An absent tracking setting keeps the previous behavior.
Updating a consumer preserves its adapter, so opt in separately in that file.
Use a narrow pilot before replacing an existing backlog.

Example adapter section (replace the illustrative coordinates and mappings):

```markdown
## Work Tracking

Tracking: GitHub
Repository: example-org/example-repo
Scope: children of example-org/example-repo#123 and the parent itself.
Other work: continue using the existing backlog.
Board: example-org project 4. Status and Priority use policy names.
Kind: existing kind labels. Decision needed: needs-owner label.
Evidence: tracked design assets and test references in this repository.
Remote writes: none without explicit permission.
```

For automatic tracking, replace the remote writes line in that example with
a grant adapted to your project. The following assumes the board has matching
Kind and Status fields; replace the Kind label mapping accordingly:

```markdown
Idea destination: GitHub Inbox under the parent in Scope.
Standing permission: within Scope, after checking for duplicates, create
Feature, Polish, Bug or Acceptance sub-issues for authorized work, and Idea
sub-issues only on a capture request. Link them to the existing parent, add
them to the board, update Kind and Status, and record progress and acceptance.
On a build request promote a matching Idea in place. Ask before creating
Epics, broadening scope, closing issues or changing priorities.
```

With this grant, a clear in-scope feature request needs no separate ticket
prompt. Without it the agent proposes a missing ticket and asks for permission.
Installing the module alone grants no remote writes.

Use one board with repository-filtered views for multiple projects. For an
issue-only installation omit the board and specify status labels if needed.
Owners must supply access and configure fields separately. A shared board
can have a wider audience than a repository; check visibility before posting.

Try "show what needs acceptance for #123", "resume #124" or "record the
playtest result for #124". See [policy](payload/.opencode/workflow/policy.md#optional-issue-tracking)
for ticket scope and lifecycle and [the skill](payload/.opencode/skills/lightweight-change/SKILL.md#github-operations)
for operations, permissions and interrupted access. These rules guide the
agent; the installer does not enforce tracker state or validate permissions.

## Explicit Updates And Drift

```bash
node install.mjs --check /path/to/project  # read-only comparison with this checkout
node install.mjs /path/to/project          # explicit update
node /path/to/project/.opencode/workflow/verify-installation.mjs /path/to/project
```

`--check` exits 1 when the project differs from this module, has edited managed
files, or lacks installation metadata/adapter. The installed verifier checks the
recorded installation without requiring this checkout or network access. Neither
check proves semantic agreement or how an agent follows prose.

Updates refuse locally edited or deleted managed files before writing anything.
Change shared files in the module; put project differences in the adapter. A
failed partial write leaves the old ledger, making incomplete state visible; a
retry accepts files already equal to the new source. Resolve other drift explicitly.

For initial migration from existing same-named files only:

```bash
node install.mjs --check /path/to/project
node install.mjs --adopt /path/to/project
```

`--adopt` explicitly permits replacing unmanaged conflicting payload paths. Inspect
those files/diffs first. It never bypasses protection for an existing managed
installation, and it never overwrites the adapter. There is no force-update mode.
Unexpected ledger paths or symbolic links in managed paths fail closed. The module
does not automatically delete retired files; a future removal needs an explicit,
reviewed migration rather than guessing which project files are disposable.

## Ownership

- `payload/.opencode/workflow/policy.md`: generic execution, escalation, review
  selection, UI checkpoints, and brief lifecycle.
- `payload/.opencode/workflow/review-contract.md`: common reviewer contract.
- `payload/.opencode/skills/`: operational procedures and brief template.
- `payload/.opencode/agents/`: reviewer specialties and permission boundaries.
- `payload/.opencode/commands/`: thin skill entry points.
- `templates/project.md`: initial project adapter.
- Consumer adapter and its referenced documents: product/stack guarantees,
  documentation owners, verification, specialist inputs, and release/audit gates.

Shared source is maintained here; installed files are versioned copies, not local
forks. Updates are manual and explicit, not startup synchronization. Increment the
module version for shared changes; hashes also identify the exact installed content.
The `check` command verifies source wiring and rejects obvious project-specific
references. Add optional governance/ADR/audit modules only when separately scoped.

## Develop

```bash
npm run check
npm test
```

Tests use temporary projects and exercise initial adoption, read-only drift checks,
updates, conflict protection, adapter preservation, and installed verification.
