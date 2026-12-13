---
title: Docker & Podman Container Control — SSHMatrix
description: 'List, start, stop, and remove Docker and Podman containers on the SSH host, stream and follow container logs, and open an exec or attach shell from inside the IDE.'
head:
  - - meta
    - name: keywords
      content: Docker container management in IDE, Podman plugin, IntelliJ Docker log viewer, docker exec terminal
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Are Docker and Podman both supported?","acceptedAnswer":{"@type":"Answer","text":"Yes. Both runtimes are detected automatically on the SSH host, and whichever is installed appears as a node in the container tree."}},{"@type":"Question","name":"Why does the container panel show no runtimes?","acceptedAnswer":{"@type":"Answer","text":"Docker or Podman must be on the PATH of the SSH user shell. Run docker ps or podman ps in the terminal first to confirm the command works."}},{"@type":"Question","name":"How does the log viewer behave?","acceptedAnswer":{"@type":"Answer","text":"Tail sets the initial line count, 100 by default and between 1 and 10000. The viewer follows the log automatically and renders stdout and stderr in different colors."}},{"@type":"Question","name":"Can I get an interactive shell inside a container?","acceptedAnswer":{"@type":"Answer","text":"Yes. Exec Terminal runs docker exec -it or podman exec with a switchable /bin/sh or /bin/bash. An attach mode is also available for containers started with -it."}}]}'
---

# Container Management

The container panel controls Docker and Podman on the SSH host, using the same session as your terminal. Both runtimes are detected automatically; whichever is installed appears as a node in the tree.

## Container list

Containers are grouped under a node per detected runtime:

```
Docker (v27.x)
├── nginx            running
├── redis            running
└── postgres         exited

Podman (v5.x)
└── api-gateway      running
```

The table shows **Name**, **Container ID**, **Image**, **Status**, and **Live Time** for each container.

## Show All Container

By default only running containers are listed. Enable **Show All Container** to include stopped containers as well.

## Actions

Select a container and use the toolbar:

| Action | Enabled when | Effect |
| --- | --- | --- |
| Start | Container is exited | Starts the container |
| Stop | Container is running | Stops the container |
| Remove | Container is exited | Removes the container |
| Logs | Container is running | Opens the log viewer |
| Exec Terminal | Container is running | Opens an interactive shell in the container |
| Refresh | Always | Re-reads the container list |

Start, stop, and remove ask for confirmation before running.

## Viewing logs

The **Logs** viewer streams output from the container:

- **Tail** sets how many lines are loaded initially — 100 by default, from 1 to 10000.
- The viewer **follows** the log automatically, appending new lines as they are written. No separate toggle is needed.
- **Reload** restarts the stream with the current tail value and resets the view.
- **Clear View** empties what is currently displayed without interrupting the stream.

Standard output and standard error are rendered in different colors so failures stand out. Closing the viewer stops the stream and releases the channel.

## Container shell

The **Exec Terminal** action opens an independent terminal dialog running `docker exec -it <id> /bin/sh` (or `podman exec`). You can switch the shell between `/bin/sh` and `/bin/bash` depending on what the image provides. Exiting the shell ends the session; the container keeps running.

An **attach** mode is also available for containers started with `-it`: it connects to the container's main process instead of starting a new shell. Note that attaching is only interactive when the container's main process actually reads from stdin.

## Requirements

Docker or Podman must be on the `PATH` of the SSH user's shell. If neither is found, the panel shows no runtime nodes — check that the command runs successfully in the terminal first.

## Next steps

- [Review the quick commands guide](/guide/quick-commands)
- [Back to the landing page](/) 
