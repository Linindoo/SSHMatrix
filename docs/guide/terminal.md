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
