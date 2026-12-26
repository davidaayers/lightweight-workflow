# Furiously Inactive game workspace convention

Give each game one workspace. Use its repository slug for `<game>` (for
example, `mahjabble`, `we-slay-monsters`, or `wgta`). Create directories
only when needed. A fresh checkout should contain everything needed to resume
development except documented external dependencies, credentials, and private data.

```text
furiously-inactive/
└── <game>/
    ├── <game>-main-repo/          # Primary Git checkout
    ├── <game>-<name>/             # Temporary Git worktree, one per task
    ├── backups/
    │   ├── database/
    │   └── deployments/
    ├── releases/
    │   └── <platform>/<build>-<revision>/
    ├── evidence/
    │   ├── playtesting/
    │   ├── verification/
    │   └── research/
    └── archive/
        ├── prototypes/
        └── retired-projects/
```

For example, `mahjabble-main-repo/` and `mahjabble-achievements/` sit beside
each other under `mahjabble/`. Use Git to create and remove worktrees under
the game's branch and approval rules.

## What goes in Git

Use the game's existing engine layout. These paths illustrate the Mahjabble pilot:

```text
<game>-main-repo/
├── art/<feature>/                # Approved, reusable design material
│   ├── sources/
│   ├── references/
│   └── README.md                 # Rights, provenance, recipe, runtime destination
├── game/assets/                  # Runtime assets and required import metadata
├── docs/                         # Design and engineering decisions
├── devlog/<YYYY-MM-DD>-<topic>/  # Selected stories and images when enabled
└── tools/                        # Development and verification tools
```

Keep design originals outside game exports. For restricted or unusually large
sources, agree on controlled storage and document how authorized developers can
recover and use them. Keep credentials and private paths out of Git.

## What stays outside Git

| Material | Where to keep it |
|---|---|
| Disposable previews, logs, and test exports | Use the configured external scratch area. Promote unique work before handoff or expiry. |
| Selected captures, comparisons, and failures | Use `evidence/<purpose>/YYYY-MM-DD-<topic>/`. Record the build or revision, relevant device, and outcome. |
| Retained builds and matching debug symbols | Use `releases/<platform>/<build>-<revision>/`, adding a bundle ID when variants collide. Record version, identity, and purpose. Exclude signing secrets. |
| Database snapshots and deployment rollback copies | Use the corresponding `backups/` directory. Encrypt sensitive backups, keep keys separate, and verify recovery before pruning. A copy on the same drive cannot protect against drive failure. |
| Retired experiments and projects | Use `archive/prototypes/` or `archive/retired-projects/`. Preserve purpose, date, and any independent Git history. Keep documentation history in Git. |

Restrict access to evidence, releases, and backups. Use approved protected
storage if the local workspace cannot provide the required safeguards.

## Adopting the convention

Name the game's storage and retention guide in its project adapter. Record
local exceptions, retention periods, access requirements, and release and
recovery obligations in that guide. For Mahjabble, see `docs/development.md`
under “Artifact storage and retention” and “Worktrees”.

For an existing game, inventory material and agree on moves first. Copy and
verify retained files, update references, and obtain separate approval before
removing originals. Adopting this guide alone authorizes no file moves or deletions.
