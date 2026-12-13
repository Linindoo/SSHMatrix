---
title: Install the Plugin — SSHMatrix
description: 'How to install the SSHMatrix SSH client plugin in IntelliJ IDEA 2024.1 or newer from the JetBrains Marketplace, activate the license, and find the tool window.'
head:
  - - meta
    - name: keywords
      content: install SSHMatrix, JetBrains Marketplace SSH plugin, IntelliJ IDEA SSH plugin install
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which IDE versions does SSHMatrix support?","acceptedAnswer":{"@type":"Answer","text":"IntelliJ IDEA 2024.1 (build 241) and newer, plus other JetBrains IDEs built on the same platform. Java is bundled with the IDE, so no separate JDK is required."}},{"@type":"Question","name":"Where is the SSHMatrix tool window?","acceptedAnswer":{"@type":"Answer","text":"After restarting the IDE, the SSHMatrix tool window appears on the right edge. If it is hidden, open it from View → Tool Windows → SSHMatrix."}},{"@type":"Question","name":"Is SSHMatrix free?","acceptedAnswer":{"@type":"Answer","text":"SSHMatrix is a paid plugin with a free trial. A license is purchased from the JetBrains Marketplace and activated under Settings → Plugins → SSHMatrix."}}]}'
---

# Installation

SSHMatrix is distributed through the JetBrains Marketplace and works in IntelliJ IDEA 2024.1 (build 241) and newer.

## Requirements

| Requirement | Details |
| --- | --- |
| IDE | IntelliJ IDEA 2024.1+ and other JetBrains IDEs based on the same platform |
| Java | Bundled with the IDE — no separate JDK needed |
| Remote host | An SSH server reachable from your machine |
| Optional | Docker or Podman on the remote host, for the container panel |

## Install from the Marketplace

Open the plugin page on the [JetBrains Marketplace](https://plugins.jetbrains.com/plugin/24625-sshmatrix), or install it directly from the IDE:

1. Open **Settings / Preferences** (`Ctrl+Alt+S` on Windows/Linux, `Cmd+,` on macOS).
2. Go to **Plugins → Marketplace**.
3. Search for **SSHMatrix**.
4. Click **Install** and restart the IDE when prompted.

### Licensing

SSHMatrix is a paid plugin with a free trial. A license can be purchased from the
[Marketplace page](https://plugins.jetbrains.com/plugin/24625-sshmatrix) and activated
under **Settings → Plugins → SSHMatrix**.

## Where to find it

After restarting, a **SSHMatrix** tool window appears on the right edge of the IDE. Click the icon to open it.

```
+--------------------------------------------------+
|  IDE editor                                      |
|                                                  |
|                                     +----------+ |
|                                     | SSHMatrix| |
|                                     |  tool    | |
|                                     |  window  | |
|                                     +----------+ |
+--------------------------------------------------+
```

If the tool window is not visible, open it from **View → Tool Windows → SSHMatrix**.

## Global settings

Plugin-wide options live under **Settings → Tools → SSH Matrix Config**. Use this page for defaults that apply to every connection.

## Next steps

- [Create your first SSH connection](/guide/connection)
- [Learn the terminal](/guide/terminal)
