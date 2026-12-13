---
layout: page
sidebar: false
title: SSHMatrix — IDEA 上的 SSH 客户端、SFTP 与隧道插件
description: SSHMatrix 把 SSH 终端、SFTP 文件管理、SSH 隧道与端口转发、Docker/Podman 容器管理集成进 IntelliJ IDEA 及 JetBrains 系列 IDE，通过 JetBrains Marketplace 安装。
head:
  - - meta
    - name: keywords
      content: IDEA SSH 插件, IntelliJ IDEA SSH 客户端, JetBrains SFTP 插件, SSH 隧道 端口转发, Docker 容器管理插件, 远程开发
---

<Hero
  badge="IntelliJ IDEA · JetBrains 系列 IDE"
  name="SSHMatrix"
  tagline="把整套远程基础设施搬进 IDE。"
  description="一款全能 SSH 工具箱，把终端、SFTP、隧道与 Docker/Podman 容器管理直接集成进 JetBrains IDE —— 管理服务器时不必再离开编辑器。"
  :actions="[
    { text: '立即安装', hint: '免费试用', link: 'https://plugins.jetbrains.com/plugin/24625-sshmatrix', variant: 'primary' },
    { text: '快速开始', hint: '阅读安装指南', link: './guide/install', variant: 'secondary' }
  ]"
  image="/hero.png"
  imageAlt="SSHMatrix 工具窗口：连接树、执行 docker ps 的 SSH 终端以及容器列表"
/>

<div class="sm-landing">

<section class="sm-section sm-band">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">运维服务器所需的一切</h2>
    <p class="sm-section-subtitle">
      六项紧扣开发者真实工作方式的能力 —— 收纳在同一个工具窗口内，共享同一个 SSH 会话。
    </p>
    <FeatureGrid :features="[
      { icon: '⌨️', title: '交互式 SSH 终端', description: '在 IDE 内运行完整的 PTY 终端，网络断开后可一键重连。' },
      { icon: '📁', title: 'SFTP 文件管理', description: '树形浏览远程目录、批量上传下载，无需先下载即可直接编辑远程文件。' },
      { icon: '🔀', title: '安全隧道与端口转发', description: '本地到远程、远程到本地、动态 SOCKS 三种转发，均可保存为可复用模版。' },
      { icon: '🐳', title: 'Docker 与 Podman 管理', description: '跨两种运行时列出、启停、删除容器，并提供实时日志查看与 attach 终端。' },
      { icon: '⚡', title: '可复用快捷指令', description: '一次定义、多处执行的参数化指令，支持批量会话执行并保留输出结果。' },
      { icon: '🕘', title: '命令历史', description: '跨会话搜索并重放历史命令，不必凭记忆重新敲一遍。' }
    ]" />
  </div>
</section>

<section class="sm-section">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">三步上手</h2>
    <p class="sm-section-subtitle">无需额外客户端，无需单独开终端窗口，不打断编码节奏。</p>
    <StepList :steps="[
      { title: '从 JetBrains Marketplace 安装', description: '在「设置 → 插件」中搜索 “SSHMatrix” 即可安装。支持 IntelliJ IDEA 2024.1 及以上版本。' },
      { title: '创建连接', description: '添加主机，支持密码或密钥对认证（可带私钥口令），连接可归入分组管理。' },
      { title: '打开 SSHMatrix 工具窗口', description: '连接后，终端、SFTP、隧道与容器面板均基于同一会话直接可用。' }
    ]" />
  </div>
</section>

<section class="sm-section sm-band">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">界面一览</h2>
    <p class="sm-section-subtitle">以下是日常使用最频繁的几个面板。</p>
    <ScreenshotGallery :shots="[
      { src: '/features/terminal.png', alt: '运行 top 与 tail -f 的 SSH 终端面板', caption: '支持 PTY、色彩与流式输出的终端' },
      { src: '/features/sftp.png', alt: '列出远程目录的 SFTP 文件管理面板', caption: '支持批量上传下载的 SFTP 浏览器' },
      { src: '/features/tunnel.png', alt: '包含本地、远程与动态转发的 SSH 隧道配置', caption: '覆盖三种转发模式的隧道模版' },
      { src: '/features/container.png', alt: '列出 Docker 与 Podman 容器并附带日志窗口的面板', caption: '同时管理 Docker 与 Podman 容器' }
    ]" />
  </div>
</section>

<section class="sm-section">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">准备好试试了吗？</h2>
    <p class="sm-section-subtitle">
      阅读安装指南，或在 GitHub 上浏览源码与更新日志。
    </p>
    <div class="sm-cta">
      <a class="sm-btn sm-btn-primary" href="https://plugins.jetbrains.com/plugin/24625-sshmatrix" target="_blank" rel="noreferrer"><span class="sm-btn-text">立即安装</span></a>
      <a class="sm-btn sm-btn-secondary" href="./guide/install"><span class="sm-btn-text">快速开始</span></a>
      <a class="sm-btn sm-btn-secondary" href="https://github.com/Linindoo/SSHMatrix/issues" target="_blank" rel="noreferrer"><span class="sm-btn-text">问题反馈</span></a>
    </div>
  </div>
</section>

</div>
