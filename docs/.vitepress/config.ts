import { defineConfig } from 'vitepress'

const repoUrl = 'https://github.com/Linindoo/SSHMatrix'
const issuesUrl = 'https://github.com/Linindoo/SSHMatrix/issues'
const marketplaceUrl = 'https://plugins.jetbrains.com/plugin/24625-sshmatrix'

const enSidebar = [
  {
    text: 'Getting Started',
    items: [
      { text: 'Installation', link: '/guide/install' },
      { text: 'SSH Connection', link: '/guide/connection' },
      { text: 'Terminal', link: '/guide/terminal' }
    ]
  },
  {
    text: 'Daily Workflow',
    items: [
      { text: 'SFTP File Manager', link: '/guide/sftp' },
      { text: 'Tunnels & Port Forwarding', link: '/guide/tunnel' },
      { text: 'Quick Commands', link: '/guide/quick-commands' }
    ]
  },
  {
    text: 'Containers',
    items: [{ text: 'Container Management', link: '/guide/container' }]
  }
]

const zhSidebar = [
  {
    text: '快速开始',
    items: [
      { text: '安装', link: '/zh/guide/install' },
      { text: 'SSH 连接', link: '/zh/guide/connection' },
      { text: '终端', link: '/zh/guide/terminal' }
    ]
  },
  {
    text: '日常使用',
    items: [
      { text: '文件管理', link: '/zh/guide/sftp' },
      { text: '安全隧道与端口转发', link: '/zh/guide/tunnel' },
      { text: '快捷指令', link: '/zh/guide/quick-commands' }
    ]
  },
  {
    text: '容器',
    items: [{ text: '容器管理', link: '/zh/guide/container' }]
  }
]

export default defineConfig({
  // Served from the apex of the custom domain (ssh.52zhoujia.cn), so the site
  // lives at `/` rather than under a /SSHMatrix/ project path.
  base: '/',
  lang: 'en-US',
  title: 'SSHMatrix',
  description:
    'All-in-one SSH toolbox for IntelliJ IDEA and other JetBrains IDEs: SSH terminal, SFTP file manager, tunnels, Docker & Podman containers, and quick commands.',
  lastUpdated: true,
  // Site-level locales: required for VitePress to scan `docs/zh` as a separate
  // language and to render the language switcher. `themeConfig.locales` alone
  // only supplies translated theme strings.
  locales: {
    root: {
      label: 'English',
      lang: 'en-US'
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/'
    }
  },

  // Windows drive-letter case workaround: Node's realpath reports `d:/...`
  // while Rollup canonicalises module ids to `D:/...`, so page chunks would be
  // unresolvable during the SSR pass. Skipping realpath keeps both sides in
  // Rollup's form.
  vite: {
    resolve: {
      preserveSymlinks: true
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0f766e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'SSHMatrix' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'All-in-one SSH toolbox for JetBrains IDEs. Manage remote servers and containers without leaving the editor.'
      }
    ],
    ['meta', { property: 'og:image', content: '/hero.png' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [{ icon: 'github', link: repoUrl }],
    search: {
      provider: 'local'
    },
    locales: {
      root: {
        label: 'English',
        lang: 'en-US',
        themeConfig: {
          nav: [
            { text: 'Guide', link: '/guide/install', activeMatch: '/guide/' },
            { text: 'Marketplace', link: marketplaceUrl },
            { text: 'Issues', link: issuesUrl }
          ],
          sidebar: enSidebar,
          outline: { label: 'On this page' },
          docFooter: { prev: 'Previous page', next: 'Next page' },
          returnToTopLabel: 'Back to top',
          darkModeSwitchLabel: 'Appearance',
          lightModeSwitchTitle: 'Switch to light theme',
          darkModeSwitchTitle: 'Switch to dark theme',
          sidebarMenuLabel: 'Menu',
          lastUpdated: { text: 'Last updated' }
        }
      },
      zh: {
        label: '简体中文',
        lang: 'zh-CN',
        link: '/zh/',
        themeConfig: {
          nav: [
            { text: '使用文档', link: '/zh/guide/install', activeMatch: '/zh/guide/' },
            { text: '插件主页', link: marketplaceUrl },
            { text: '问题反馈', link: issuesUrl }
          ],
          sidebar: zhSidebar,
          outline: { label: '本页目录' },
          docFooter: { prev: '上一页', next: '下一页' },
          returnToTopLabel: '回到顶部',
          darkModeSwitchLabel: '外观',
          lightModeSwitchTitle: '切换到浅色模式',
          darkModeSwitchTitle: '切换到深色模式',
          sidebarMenuLabel: '菜单',
          lastUpdated: { text: '最后更新' }
        }
      }
    },
    footer: {
      message: 'Released under the EULA by Linindoo.',
      copyright: 'Copyright © 2024-present Linindoo'
    }
  }
})
