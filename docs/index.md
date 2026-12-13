---
layout: page
sidebar: false
title: SSHMatrix — SSH Client, SFTP & Tunnels for IntelliJ IDEA
description: SSHMatrix brings an SSH terminal, SFTP file manager, SSH tunnels and port forwarding, and Docker/Podman container control into IntelliJ IDEA and other JetBrains IDEs. Installed from the JetBrains Marketplace.
head:
  - - meta
    - name: keywords
      content: SSH client for IntelliJ IDEA, JetBrains SSH plugin, SFTP client plugin, SSH tunnel port forwarding, Docker Podman plugin, remote development IDE
---

<Hero
  badge="IntelliJ IDEA · JetBrains IDEs"
  name="SSHMatrix"
  tagline="Your entire remote infrastructure, inside the IDE."
  description="An all-in-one SSH toolbox that brings terminals, SFTP, tunnels, and Docker/Podman container control directly into JetBrains IDEs — so you never have to leave the editor to manage a server."
  :actions="[
    { text: 'Install', hint: 'Free trial', link: 'https://plugins.jetbrains.com/plugin/24625-sshmatrix', variant: 'primary' },
    { text: 'Get Started', hint: 'Read the guide', link: './guide/install', variant: 'secondary' }
  ]"
  image="/hero.png"
  imageAlt="SSHMatrix tool window showing a connection tree, an SSH terminal running docker ps, and a container list"
/>

<div class="sm-landing">

<section class="sm-section sm-band">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">Everything you need to operate servers</h2>
    <p class="sm-section-subtitle">
      Six capabilities built around the way developers actually work — grouped in one tool window, sharing one SSH session.
    </p>
    <FeatureGrid :features="[
      { icon: '⌨️', title: 'Interactive SSH Terminal', description: 'Full PTY terminals running inside the IDE, with one-click reconnect when the network drops.' },
      { icon: '📁', title: 'SFTP File Manager', description: 'Browse remote directories in a tree, upload and download in batches, and edit remote files without downloading them first.' },
      { icon: '🔀', title: 'Tunnels & Port Forwarding', description: 'Local-to-remote, remote-to-local, and dynamic SOCKS forwarding — saved as reusable templates.' },
      { icon: '🐳', title: 'Docker & Podman Control', description: 'List, start, stop, and remove containers across both runtimes, with a live log viewer and attach terminal.' },
      { icon: '⚡', title: 'Reusable Quick Commands', description: 'Parameterized commands you define once and run on one or many sessions, with the output captured in a report.' },
      { icon: '🕘', title: 'Command History', description: 'Search and replay past commands across sessions instead of retyping them from memory.' }
    ]" />
  </div>
</section>

<section class="sm-section">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">Up and running in three steps</h2>
    <p class="sm-section-subtitle">No external client, no separate terminal window, no context switching.</p>
    <StepList :steps="[
      { title: 'Install from the JetBrains Marketplace', description: 'Search for “SSHMatrix” in Settings → Plugins and install it. It targets IntelliJ IDEA 2024.1 and newer.' },
      { title: 'Create a connection', description: 'Add a host with password or key-pair authentication, optionally with a passphrase. Connections are organized into groups.' },
      { title: 'Open the SSHMatrix tool window', description: 'Connect, and the terminal, SFTP browser, tunnels, and container panel are all available against the same session.' }
    ]" />
  </div>
</section>

<section class="sm-section sm-band">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">See it in action</h2>
    <p class="sm-section-subtitle">A look at the panels you will spend most of your time in.</p>
    <ScreenshotGallery :shots="[
      { src: '/features/terminal.png', alt: 'SSH terminal panel running top and tail -f', caption: 'Terminal with PTY, colors, and streaming output' },
      { src: '/features/sftp.png', alt: 'SFTP file manager listing a remote directory', caption: 'SFTP browser with batch upload and download' },
      { src: '/features/tunnel.png', alt: 'SSH tunnel configuration with local, remote, and dynamic forwarding', caption: 'Tunnel templates for all three forwarding modes' },
      { src: '/features/container.png', alt: 'Container panel listing Docker and Podman containers with a log window', caption: 'Container control across Docker and Podman' }
    ]" />
  </div>
</section>

<section class="sm-section">
  <div class="sm-section-inner">
    <h2 class="sm-section-title">Ready to try it?</h2>
    <p class="sm-section-subtitle">
      Read the installation guide, or browse the source and release notes on GitHub.
    </p>
    <div class="sm-cta">
      <a class="sm-btn sm-btn-primary" href="https://plugins.jetbrains.com/plugin/24625-sshmatrix" target="_blank" rel="noreferrer"><span class="sm-btn-text">Install</span></a>
      <a class="sm-btn sm-btn-secondary" href="./guide/install"><span class="sm-btn-text">Get Started</span></a>
      <a class="sm-btn sm-btn-secondary" href="https://github.com/Linindoo/SSHMatrix/issues" target="_blank" rel="noreferrer"><span class="sm-btn-text">Feedback</span></a>
    </div>
  </div>
</section>

</div>
