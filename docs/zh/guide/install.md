# 安装

SSHMatrix 通过 JetBrains Marketplace 分发，支持 IntelliJ IDEA 2024.1（build 241）及以上版本。

## 环境要求

| 项目 | 说明 |
| --- | --- |
| IDE | IntelliJ IDEA 2024.1+ 及基于同一平台的其他 JetBrains IDE |
| Java | 随 IDE 自带，无需单独安装 JDK |
| 远程主机 | 本机可访问的 SSH 服务 |
| 可选 | 远程主机上的 Docker 或 Podman，用于容器面板 |

## 从 Marketplace 安装

可直接访问 [JetBrains Marketplace 插件主页](https://plugins.jetbrains.com/plugin/24625-sshmatrix)，或在 IDE 内安装：

1. 打开 **设置 / 首选项**（Windows/Linux 为 `Ctrl+Alt+S`，macOS 为 `Cmd+,`）。
2. 进入 **插件 → Marketplace**。
3. 搜索 **SSHMatrix**。
4. 点击 **安装**，按提示重启 IDE。

### 授权

SSHMatrix 为付费插件，提供免费试用。可在 [插件主页](https://plugins.jetbrains.com/plugin/24625-sshmatrix)
购买授权，并在 **设置 → 插件 → SSHMatrix** 中激活。

## 在哪里找到它

重启后，IDE 右侧会显示 **SSHMatrix** 工具窗口，点击图标即可打开。

```
+--------------------------------------------------+
|  IDE 编辑区                                      |
|                                                  |
|                                     +----------+ |
|                                     | SSHMatrix| |
|                                     |  工具窗口 | |
|                                     |          | |
|                                     +----------+ |
+--------------------------------------------------+
```

若未看到工具窗口，可通过 **视图 → 工具窗口 → SSHMatrix** 打开。

## 全局配置

插件级设置位于 **设置 → 工具 → SSH Matrix Config**，用于配置对所有连接生效的默认值。

## 下一步

- [创建第一个 SSH 连接](/zh/guide/connection)
- [了解终端用法](/zh/guide/terminal)
