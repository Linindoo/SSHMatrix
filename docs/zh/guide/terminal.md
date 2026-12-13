---
title: IDE 内置 SSH 终端 — SSHMatrix
description: '在 IntelliJ IDEA 内运行完整 PTY 的 SSH 终端——支持 ANSI 色彩与 vim、htop 等 TUI 程序，窗口缩放同步、按连接配置编码、断线重连与可搜索的命令历史。'
head:
  - - meta
    - name: keywords
      content: IDEA SSH 终端, IntelliJ IDEA 内置终端 SSH, 远程终端插件, 命令历史
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"SSHMatrix 终端支持 vim、htop 等全屏程序吗？","acceptedAnswer":{"@type":"Answer","text":"支持。终端基于远程真实 PTY，vim、top、htop、less 等交互式程序的行为与独立 SSH 客户端一致，并支持 ANSI 与 256 色输出。"}},{"@type":"Question","name":"同一台主机能开多个 Shell 吗？","acceptedAnswer":{"@type":"Answer","text":"可以。每个终端标签页在连接上持有独立的 SSH 通道，多个标签页即同一主机上的多个独立 Shell。"}},{"@type":"Question","name":"连接断开后终端标签页会保留吗？","acceptedAnswer":{"@type":"Answer","text":"不会保留。断线后需点击「重新连接」重建会话，再打开新的标签页。"}}]}'
---

# 终端

终端是嵌入 IDE 的、基于真实 PTY 的 SSH Shell。需要真实终端的交互式程序——`vim`、`top`、`htop`、`less`——其行为与独立 SSH 客户端完全一致。

## 打开终端

在 **SSHMatrix** 连接树中选中一个连接，通过连接操作打开终端，或使用 **远程终端** 运行配置动作。终端以标签页形式打开。

## 支持的能力

| 能力 | 说明 |
| --- | --- |
| PTY | 远程程序可见真实的终端，TUI 程序可正常渲染 |
| 色彩 | 支持 ANSI 色彩与 256 色输出 |
| 尺寸同步 | 调整 IDE 面板尺寸时，远程 PTY 同步调整 |
| 编码 | 可在 **连接扩展配置** 中按连接设置 |
| 剪贴板 | 可直接使用 IDE 标准的复制粘贴 |

## 标签页与会话

每个终端标签页持有一个独立的 SSH channel。打开多个标签页即可在同一主机上拥有多个互不干扰的 Shell——例如一个标签页持续查看日志，另一个用于编辑操作。

## 重新连接

网络中断时会话状态变为已断开，使用 **重新连接** 重建会话。断开的终端标签页不会自动恢复，重连后的会话可用于打开新的标签页。

## 命令历史

执行过的命令会被记录，并可在 **历史记录** 视图中检索：

- 跨历史命令搜索
- 将命令重放到当前终端
- 删除单条记录或清空全部历史

## 清空控制台

使用 **清空全部** 只是清除当前可见缓冲区，不影响远程 Shell 状态，远程进程继续运行。

## 下一步

- [使用 SFTP 传输文件](/zh/guide/sftp)
- [用快捷指令自动化重复操作](/zh/guide/quick-commands)
