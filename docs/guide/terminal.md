---
title: SSH Terminal in the IDE — SSHMatrix
description: 'A full PTY SSH terminal inside IntelliJ IDEA — ANSI colors, TUI apps like vim and htop, resizable sessions, per-connection encoding, reconnect, and searchable command history.'
head:
  - - meta
    - name: keywords
      content: SSH terminal in IntelliJ IDEA, PTY SSH shell plugin, remote terminal JetBrains, command history
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Does the SSHMatrix terminal support full-screen programs like vim and htop?","acceptedAnswer":{"@type":"Answer","text":"Yes. The terminal is backed by a real remote PTY, so interactive programs such as vim, top, htop and less behave as they do in a standalone SSH client, including ANSI and 256-color output."}},{"@type":"Question","name":"Can I open several shells on one host?","acceptedAnswer":{"@type":"Answer","text":"Yes. Each terminal tab holds its own SSH channel on the connection, so several tabs give several independent shells on the same host."}},{"@type":"Question","name":"Do terminal tabs survive a dropped connection?","acceptedAnswer":{"@type":"Answer","text":"No. Open tabs do not survive the disconnect. Use Reconnect to re-establish the session and open new tabs."}}]}'
---

# Terminal

The terminal is a full PTY-backed SSH shell embedded in the IDE. Interactive programs that need a real terminal — `vim`, `top`, `htop`, `less` — behave exactly as they do in a standalone SSH client.

## Opening a terminal

Select a connection in the **SSHMatrix** tree and open the terminal from the connection actions, or use the **Remote Terminal** run configuration action. The terminal opens in a tab.

## What works

| Capability | Details |
| --- | --- |
| PTY | Remote programs see a real terminal, so TUI apps render correctly |
| Colors | ANSI colors and 256-color output are rendered |
| Resize | The remote PTY is resized when the IDE panel is resized |
| Encoding | Configurable per connection under **Advance configuration** |
| Clipboard | Standard IDE copy and paste works with the terminal |

## Tabs and sessions

Each terminal tab holds its own SSH channel against the connection. Opening several tabs gives you several independent shells on the same host — useful for tailing logs in one tab while editing in another.

## Reconnecting

When the network drops, the session status changes to disconnected. Use **Reconnect** to re-establish it. Open terminal tabs do not survive the disconnect; the reconnected session is available for new tabs.

## Command history

Executed commands are recorded and searchable from the **Command History** view. You can:

- Search across past commands
- Replay a command into the current terminal
- Clean individual entries or the whole history

## Clearing the console

Use **Clear All** to wipe the visible buffer without affecting the remote shell state. The remote process keeps running.

## Next steps

- [Transfer files with SFTP](/guide/sftp)
- [Automate recurring work with quick commands](/guide/quick-commands)
