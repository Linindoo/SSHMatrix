---
title: 快捷指令 — SSHMatrix
description: '用 %{name}% 占位符定义一次带参数的 Shell 指令，发送前预览、批量在多台 SSH 会话上执行，并保留执行历史便于复盘。'
head:
  - - meta
    - name: keywords
      content: SSH 批量执行命令, 参数化命令模版, 多服务器执行命令, 命令历史
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"快捷指令的参数怎么写？","acceptedAnswer":{"@type":"Answer","text":"使用 %{name}% 语法内联声明，例如 cd %{path}% && tail -n %{lines}% app.log。执行时插件会识别 path 与 lines 并逐个提示填写取值。"}},{"@type":"Question","name":"一条指令能同时在多台服务器上执行吗？","acceptedAnswer":{"@type":"Answer","text":"可以。快捷指令支持一次在多个会话上执行，并汇总各会话结果，便于快速定位失败的主机。"}},{"@type":"Question","name":"命令没有输出时显示什么？","acceptedAnswer":{"@type":"Answer","text":"结果显示「无响应」，而不是空白结果。"}}]}'
---

# 快捷指令

快捷指令是可保存、可带参数的 Shell 命令，按需执行。它省去了在每台服务器上重复敲同一串命令的麻烦。

## 创建指令

1. 打开 **快捷指令** 面板。
2. 点击 **新增指令**。
3. 填写：

| 字段 | 说明 |
| --- | --- |
| 名称 | 指令列表中显示的名称 |
| 指令 | Shell 命令，可包含占位参数 |

两个字段均为必填，空值会被表单拒绝。

## 参数

使用 `%{name}%` 语法在指令中声明参数：

```
cd %{path}% && tail -n %{lines}% app.log
```

执行时插件会识别出 `path` 与 `lines`，并逐个提示填写取值。参数名可任意命名——建议取有描述性的名称，且不要重复，因为每个名称只对应一个输入项。

## 执行

选择目标会话、填写参数值后执行。表单会在发送前展示命令的 **预览**，方便确认替换结果是否正确。

每次执行的结果都会被捕获并展示，包括是否成功与命令输出。若命令无输出，会显示 **无响应** 而非空白结果。

## 批量执行

快捷指令可一次在多个会话上执行，适用于全量运维操作，例如检查磁盘占用或在所有节点上重载服务。

各会话的执行结果会汇总展示，便于快速定位失败的主机，而无需逐个检查。

## 执行历史

每次执行都会记录时间戳与所在会话。通过历史视图可回看执行了什么、何时执行，便于事后复盘。

## 示例指令

```bash
# 按指定行数查看日志
tail -n %{lines}% /var/log/nginx/error.log

# 查看指定挂载点的磁盘占用
df -h %{mount}%

# 重启服务并查看状态
systemctl restart %{service}% && systemctl status %{service}% --no-pager
```

## 下一步

- [返回安装指南](/zh/guide/install)
- [浏览终端指南](/zh/guide/terminal)
