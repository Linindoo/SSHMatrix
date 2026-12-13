---
title: Quick Commands — SSHMatrix
description: 'Define parameterized shell commands once with %{name}% placeholders, preview them before sending, run them across many SSH sessions in one batch, and review the execution history.'
head:
  - - meta
    - name: keywords
      content: reusable SSH commands, parameterized command template, batch run command on multiple servers, SSH command history
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do parameters work in a quick command?","acceptedAnswer":{"@type":"Answer","text":"Declare them inline with the %{name}% syntax, for example cd %{path}% && tail -n %{lines}% app.log. The plugin detects path and lines and prompts for a value for each before execution."}},{"@type":"Question","name":"Can one command run on several servers at once?","acceptedAnswer":{"@type":"Answer","text":"Yes. A quick command can be executed across several sessions in one operation, and the outcome per session is summarized so failing hosts are easy to spot."}},{"@type":"Question","name":"What happens when a command produces no output?","acceptedAnswer":{"@type":"Answer","text":"The result reports No Response rather than an empty result."}}]}'
---

# Quick Commands

Quick commands are saved, parameterized shell commands you run on demand. They remove the repetition of typing the same multi-step commands on every server.

## Create a command

1. Open the **Quick Command** panel.
2. Click **New Quick Command**.
3. Fill in:

| Field | Description |
| --- | --- |
| Name | Identifier shown in the command list |
| Command | The shell command, optionally containing placeholders |

Both fields are required; the form rejects empty values.

## Parameters

Declare parameters inline with the `%{name}%` syntax:

```
cd %{path}% && tail -n %{lines}% app.log
```

When the command is executed, the plugin detects `path` and `lines` and prompts for a value for each. Parameter names are arbitrary — pick something descriptive and avoid repeating a name, since each name maps to exactly one prompt.

## Execute

Choose the target session, fill in the parameter values, and run. The form shows a **preview** of the resolved command before it is sent, so you can confirm the substitution is correct.

The result of each execution is captured and displayed, including whether it succeeded and the command output. Commands with no output report **No Response** rather than an empty result.

## Batch execution

A quick command can be executed across several sessions in one operation. This is useful for fleet-wide operations such as checking disk usage or reloading a service on every node.

The outcome per session is summarized, so you can spot which hosts failed without checking each one individually.

## Execution history

Every execution is logged with a timestamp and the session it ran on. The history view lets you review what was run and when, which is useful when reconstructing an incident.

## Example commands

```bash
# Tail a log with a configurable number of lines
tail -n %{lines}% /var/log/nginx/error.log

# Check disk usage on a specific mount
df -h %{mount}%

# Restart a service and show its status
systemctl restart %{service}% && systemctl status %{service}% --no-pager
```

## Next steps

- [Back to installation](/guide/install)
- [Browse the terminal guide](/guide/terminal)
