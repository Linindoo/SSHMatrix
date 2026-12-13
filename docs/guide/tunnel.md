---
title: SSH Tunnels & Port Forwarding — SSHMatrix
description: 'Set up local-to-remote, remote-to-local, and dynamic SOCKS port forwarding over one SSH session, save the shapes as reusable tunnel templates, and troubleshoot port conflicts.'
head:
  - - meta
    - name: keywords
      content: SSH tunnel, port forwarding, local remote dynamic SOCKS, SSH tunnel template, database tunnel JetBrains
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which port forwarding modes are supported?","acceptedAnswer":{"@type":"Answer","text":"Three: local to remote (forward a local port to a port on the remote network), remote to local (forward a remote port back to your machine), and dynamic (a local SOCKS proxy)."}},{"@type":"Question","name":"Can tunnel settings be reused across hosts?","acceptedAnswer":{"@type":"Answer","text":"Yes. Save frequently used shapes as templates. A template captures the forwarding type and endpoints but not the SSH host, so it can be applied to any connection."}},{"@type":"Question","name":"Why does a tunnel report address already in use?","acceptedAnswer":{"@type":"Answer","text":"Another process already holds the local port. Pick a different local port for the tunnel."}},{"@type":"Question","name":"Do tunnels survive a reconnect?","acceptedAnswer":{"@type":"Answer","text":"No. A tunnel exists only while its SSH session is alive, so tunnels must be restarted after the session is reconnected."}}]}'
---

# Tunnels & Port Forwarding

SSH tunnels forward network ports through your SSH session. They let you reach a database, an internal web service, or a private API as if it were listening on localhost.

## Forwarding modes

| Mode | Direction | Typical use |
| --- | --- | --- |
| Local to Remote | A local port is forwarded to a port on the remote network | Connect a local client to a database behind the SSH host |
| Remote to Local | A remote port is forwarded back to a port on your machine | Expose a local dev server to the remote host |
| Dynamic | A local SOCKS proxy | Route arbitrary traffic through the SSH host |

```
Local to Remote
+--------+        SSH         +--------+        +-------------+
| your   | -------------->    |  ssh   | -----> | db:5432     |
| :8080  |                    |  host  |        | (internal)  |
+--------+                    +--------+        +-------------+

Dynamic (SOCKS)
+--------+        SSH         +--------+
| :1080  | -------------->    |  ssh   | ---> any destination
| SOCKS  |                    |  host  |
+--------+                    +--------+
```

## Create a tunnel

1. Open the tunnel panel from the SSH session.
2. Click **Create Tunnel**.
3. Choose the **Port Forward Type** and fill in the endpoints:

| Field | Applies to | Description |
| --- | --- | --- |
| Local Host | Local to Remote, Dynamic | Local bind address, usually `127.0.0.1` |
| Local Port | Local to Remote, Dynamic | Local port to listen on |
| Remote Host | Local to Remote | Destination host as seen from the SSH server |
| Remote Port | Local to Remote | Destination port |
| Remote Host / Port | Remote to Local | Address on the remote side to bind |

## Tunnel templates

Frequently used tunnel shapes can be saved as **templates**. A template captures the type and endpoint structure but not the SSH host, so it can be applied to any connection. Pick a template from **Select Template** when creating a tunnel.

## Starting and stopping

- **Start / Restart** activates the tunnel. Running tunnels show an active status.
- **Stop** tears down the forwarding and releases the local port.

A tunnel only exists while its SSH session is alive. Reconnecting the session requires restarting the tunnels you still need.

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| "Address already in use" | Another process holds the local port — change the local port |
| Connection refused via tunnel | The destination host/port is wrong as seen *from the SSH server*, not from your machine |
| Dynamic tunnel does nothing | The client must be configured to use the SOCKS proxy at the local host/port |

## Next steps

- [Manage containers](/guide/container)
- [Automate commands](/guide/quick-commands)
