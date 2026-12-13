---
title: Docker 与 Podman 容器管理 — SSHMatrix
description: '在 SSH 主机上列出、启停、删除 Docker 与 Podman 容器，实时跟随日志输出，并在 IDE 内直接打开 exec 或 attach 容器终端。'
head:
  - - meta
    - name: keywords
      content: IDEA Docker 容器管理, Podman 插件, 容器日志查看, docker exec 终端
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Docker 和 Podman 都支持吗？","acceptedAnswer":{"@type":"Answer","text":"都支持。两种运行时会在 SSH 主机上自动探测，安装了哪个就会在容器树中显示对应节点。"}},{"@type":"Question","name":"容器面板没有显示任何运行时的原因？","acceptedAnswer":{"@type":"Answer","text":"Docker 或 Podman 必须位于 SSH 用户 Shell 的 PATH 中。可先在终端执行 docker ps 或 podman ps 确认命令可用。"}},{"@type":"Question","name":"日志查看器如何工作？","acceptedAnswer":{"@type":"Answer","text":"Tail 设定初始加载行数，默认 100，可设 1 到 10000。查看器会自动跟随日志，标准输出与标准错误以不同颜色区分。"}},{"@type":"Question","name":"能进入容器打开交互式 Shell 吗？","acceptedAnswer":{"@type":"Answer","text":"可以。Exec Terminal 会执行 docker exec -it 或 podman exec，并可在 /bin/sh 与 /bin/bash 之间切换；以 -it 启动的容器还可使用 attach 模式。"}}]}'
---

# 容器管理

容器面板通过与你终端相同的会话管理 SSH 主机上的 Docker 与 Podman。两种运行时会被自动探测，安装了哪个就会在树中显示对应节点。

## 容器列表

容器按探测到的运行时分组展示：

```
Docker (v27.x)
├── nginx            running
├── redis            running
└── postgres         exited

Podman (v5.x)
└── api-gateway      running
```

表格展示每个容器的 **名称**、**容器 ID**、**镜像**、**状态** 与 **运行时长**。

## 查看所有

默认只列出运行中的容器。开启 **查看所有** 后，已停止的容器也会一并显示。

## 操作

选中容器后使用工具栏：

| 操作 | 可用条件 | 效果 |
| --- | --- | --- |
| 启动容器 | 容器已退出 | 启动容器 |
| 关闭容器 | 容器运行中 | 停止容器 |
| 删除容器 | 容器已退出 | 删除容器 |
| 日志 | 容器运行中 | 打开日志查看器 |
| 打开容器终端 | 容器运行中 | 在容器内打开交互式 Shell |
| 刷新 | 始终可用 | 重新读取容器列表 |

启动、关闭与删除在执行前都会弹出确认提示。

## 查看日志

**日志** 查看器会流式展示容器输出：

- **行数** 设置初始加载的行数——默认 100，范围 1 至 10000。
- 查看器会**自动实时跟随**，新写入的行持续追加展示，无需额外开关。
- **重新加载** 按当前行数重启流并重置视图。
- **清空视图** 仅清空当前展示内容，不中断流。

标准输出与标准错误会以不同颜色渲染，便于快速定位异常。关闭查看器会停止流并释放 channel。

## 容器终端

**打开容器终端** 会打开一个独立的终端弹窗，执行 `docker exec -it <id> /bin/sh`（或 `podman exec`）。可根据镜像实际情况在 `/bin/sh` 与 `/bin/bash` 之间切换 Shell。退出 Shell 只结束该会话，容器继续运行。

对于以 `-it` 启动的容器，还提供 **attach** 模式：它连接到容器主进程而非新建 Shell。注意，仅当容器主进程确实读取 stdin 时 attach 才真正可交互。

## 前提条件

Docker 或 Podman 需在 SSH 用户 Shell 的 `PATH` 中。若两者都不存在，面板不会显示任何运行时节点——请先在终端中确认命令可正常执行。

## 下一步

- [查看快捷指令指南](/zh/guide/quick-commands)
- [返回官网首页](/zh/)
