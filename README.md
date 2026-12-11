# nsh-titlebar-bug

Issue: https://github.com/longbridge/nsh/issues/5541

Fix: https://github.com/longbridge/nsh/pull/5552 (NSH `main`, after 0.9.0)

Minimal repro (NSH 0.9.0, Linux): a window size (`defaultSize`) together with a hidden title bar
(`titleBar: { style: "hidden" }`) lays out the first frame at about 390x844 until the user resizes the window.
`windowSize()` already reports the right size.

Each folder is one app. Run it with `nsh run <folder>`. Its `tsconfig.json` extends `.nsh/tsconfig.json`, which is
not in Git: the first `nsh run` or `nsh check` writes it.

| Folder | `defaultSize` | Hidden title bar | Set in | Window child | Result |
|---|---|---|---|---|---|
| `1-nsh-json` | yes | yes | `nsh.json` | function | broken |
| `2-window-props` | yes | yes | `<Window>` props | function | broken |
| `3-element-child` | yes | yes | `nsh.json` | element | broken |
| `4-ok-system-bar` | yes | no | `nsh.json` | function | correct |
| `5-ok-default-size` | no | yes | `nsh.json` | function | correct |

Correct: the red frame fills the window. Broken: it is about 390 points wide and runs past the bottom edge; the
first resize corrects it.

Case 1, first frame (broken):

![Case 1, first frame](screenshots/1-first-frame.png)

Case 1, after the first resize (correct):

![Case 1, after the first resize](screenshots/1-after-resize.png)
