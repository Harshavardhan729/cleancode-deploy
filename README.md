# CleanCode Deploy

Scan your workspace for leftover debug statements, commented-out code, and
`TODO`/`FIXME` markers before you ship — then clean them up automatically,
with backups you can roll back.

## Features

- **Workspace scan** — walks every supported file in the workspace, flags
  issues, and lists them in a dedicated **Issue Explorer** view in the
  Activity Bar, grouped by file.
- **Auto Fix** — removes detected debug statements and stale comments in
  place, guarded by a configurable profile (`Conservative` / `Balanced` /
  `Aggressive`) so you control how aggressive the cleanup is.
- **Backups** — before any file is modified, a copy is written to
  `.cleancode-backups/` in your workspace so a fix can always be undone.
- **HTML reports** — preview or export a shareable HTML report of everything
  the scan found.
- **Status bar health score** — a quick 0–100 signal for how clean the
  workspace is, updated after every scan.

### Detected issues

| Rule | What it flags |
| --- | --- |
| Debug statements | `console.log`, `print()`, `System.out.println`, `Console.WriteLine`, `fmt.Println`, `echo`, `alert()` |
| `debugger` statements | JavaScript/TypeScript `debugger;` |
| `TODO` comments | Left-behind TODO markers |
| `FIXME` comments | Left-behind FIXME markers |
| Commented-out code | Comment lines that look like disabled code rather than prose |

### Supported languages

Detection + auto-fix today: **JavaScript, TypeScript, Python, Java, C#, Go,
PHP**. Auto-fix registries also exist for C/C++, HTML, CSS/SCSS, JSON, YAML,
XML, SQL, and Markdown, covering formatting-style cleanups in those files.

## Commands

All commands are available from the Command Palette (`Ctrl+Shift+P`) and
most are also exposed as toolbar icons on the Issue Explorer view:

| Command | Description |
| --- | --- |
| `CleanCode Deploy: Scan Workspace` | Scans the workspace and populates the Issue Explorer |
| `CleanCode Deploy: Auto Fix Workspace` | Applies auto-fixes according to the active profile |
| `CleanCode Deploy: Open Issue` | Jumps to an issue's location in the editor |
| `CleanCode Deploy: Clear Issues` | Clears the Issue Explorer |
| `CleanCode Deploy: List Rules` | Lists all available detection rules |
| `CleanCode Deploy: Show Statistics` | Shows scan statistics (issue counts, health score) |
| `CleanCode Deploy: Show Auto Fix Statistics` | Shows a breakdown of applied fixes by category/severity |
| `CleanCode Deploy: Preview HTML Report` | Opens an HTML report of the last scan in a webview |
| `CleanCode Deploy: Export HTML Report` | Saves the HTML report to disk |
| `CleanCode Deploy: Open Backup Folder` | Opens the `.cleancode-backups` folder |
| `CleanCode Deploy: Restore Backup` | Restores a file from its backup |
| `CleanCode Deploy: Clear Backups` | Deletes all stored backups |
| `CleanCode Deploy: Reload Configuration` | Re-reads settings without reloading the window |

## Extension Settings

| Setting | Default | Description |
| --- | --- | --- |
| `cleancodeDeploy.autoFix.enabled` | `true` | Enable/disable Auto Fix |
| `cleancodeDeploy.autoFix.previewOnly` | `false` | Compute fixes without writing them to disk |
| `cleancodeDeploy.autoFix.profile` | `Conservative` | `Conservative`, `Balanced`, or `Aggressive` — controls how risky a fix can be before it's applied |
| `cleancodeDeploy.backup.enabled` | `true` | Write a backup before Auto Fix modifies a file |
| `cleancodeDeploy.rules.consoleLog` | `true` | Detect debug-print statements (console.log, print, etc.) |
| `cleancodeDeploy.rules.debugger` | `true` | Detect `debugger` statements |
| `cleancodeDeploy.rules.alert` | `true` | Detect `alert()` statements |
| `cleancodeDeploy.rules.todo` | `true` | Detect TODO comments |
| `cleancodeDeploy.rules.fixme` | `true` | Detect FIXME comments |
| `cleancodeDeploy.rules.commentedCode` | `true` | Detect commented-out code |

## How it works

1. **Scan** — `WorkspaceScannerService` walks the workspace (respecting your
   exclude patterns), detects each file's language, and runs the matching
   `IAnalyzer`'s rules against it via the `RuleEngine`.
2. **Report** — issues are published as editor diagnostics and surfaced in
   the Issue Explorer, with workspace-wide statistics and a health score.
3. **Fix** — `AutoFixEngine` re-reads each file, removes lines matched by
   the enabled `IAutoFixer`s for that language (filtered by the active
   profile's severity ceiling), backs up the original, and writes the
   result — unless preview-only mode is on.

## Known Issues

- Detection is line-based pattern matching, not full language parsing — it
  won't catch multi-line statements or heavily obfuscated code.
- "Commented-out code" detection is heuristic and may occasionally flag a
  prose comment that happens to contain code-like punctuation.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).
