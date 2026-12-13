---
title: SSH Connection Setup — SSHMatrix
description: 'Create SSH connection records in the IDE with password or key-pair authentication, test them before saving, tune host key, KEX, cipher and MAC algorithms, and organize hosts into groups.'
head:
  - - meta
    - name: keywords
      content: SSH connection setup, SSH key pair authentication, JetBrains SSH host configuration, SSH signature algorithm
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which authentication methods does SSHMatrix support?","acceptedAnswer":{"@type":"Answer","text":"Password and key pair. A private key can be supplied as a file path or as pasted key content, and passphrase-protected keys have a dedicated passphrase field."}},{"@type":"Question","name":"What port does an SSHMatrix connection use by default?","acceptedAnswer":{"@type":"Answer","text":"Port 22. The port field can be changed per connection."}},{"@type":"Question","name":"A server rejects modern algorithms. Can SSHMatrix still connect?","acceptedAnswer":{"@type":"Answer","text":"Yes. Open Advance configuration and reorder or append older signature, key exchange, cipher, or MAC algorithms instead of switching to a different client."}}]}'
---

# SSH Connection

A connection record describes how to reach one host. Once created, it backs every feature in the plugin — terminal, SFTP, tunnels, and the container panel all reuse the same session.

## Create a connection

1. Open the **SSHMatrix** tool window.
2. Click **Create Connection** in the toolbar.
3. Fill in the connection form:

| Field | Description |
| --- | --- |
| Group | Optional grouping label, used to organize the connection tree |
| Name | Display name for the connection |
| Host | Hostname or IP address |
| Port | SSH port, defaults to `22` |
| Login | SSH username |
| Authorization | `Password` or `Key Pair` |

### Password authentication

Enter the user password. It is stored with the rest of your connection settings.

### Key-pair authentication

Select **Key Pair** as the authorization type, then provide the private key either as a **file path** or as **pasted key content**. If the key is passphrase-protected, enter the passphrase in the dedicated field.

## Test before connecting

Click **Test Connection** in the form to verify the host is reachable and the credentials are accepted. Failures are reported inline, so you can correct the host, port, or credentials before saving.

## Advanced configuration

Open **Advance configuration** to tune the SSH negotiation parameters when a server is unusually strict or old:

- **Console Encoding** — character set used to decode terminal output
- **Signature Algorithm** — accepted server host key algorithms
- **Key Exchange Algorithm** — accepted KEX algorithms
- **Cipher Algorithm** — accepted symmetric ciphers
- **MAC Algorithm** — accepted message authentication codes

Each list can be reordered, extended, or reset to the defaults. Servers that reject modern algorithms usually need an older algorithm appended here rather than a different client.

## Organize with groups

Connections are displayed as a tree grouped by the **Group** field. Use groups to separate environments — for example `Production`, `Staging`, and `Lab`.

## Modify or delete

Right-click a connection in the tree to edit it, or use the toolbar actions to delete it. Deleting a connection removes its saved configuration but does not touch anything on the remote host.

## Reconnecting

If the session drops, the status indicator shows the disconnected state and a **Reconnect** action becomes available. Reconnecting re-establishes the session and restores the tool panels against it.

## Next steps

- [Work in the terminal](/guide/terminal)
- [Browse remote files](/guide/sftp)
