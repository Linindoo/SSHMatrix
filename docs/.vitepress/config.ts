import { defineConfig } from 'vitepress'

const repoUrl = 'https://github.com/Linindoo/SSHMatrix'
const issuesUrl = 'https://github.com/Linindoo/SSHMatrix/issues'
const marketplaceUrl = 'https://plugins.jetbrains.com/plugin/24625-sshmatrix'
// Canonical origin: the custom domain in `docs/CNAME` (apex, hence `base: '/'`).
// Every absolute URL emitted for SEO (canonical, OG, sitemap, JSON-LD) derives
// from this constant so the domain is changed in exactly one place.
const siteUrl = 'https://ssh.52zhoujia.cn'
const ogImage = `${siteUrl}/hero.png`

const softwareAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SSHMatrix',
  applicationCategory: 'DeveloperApplication',
  applicationSubCategory: 'SSH client',
  operatingSystem: 'Windows, macOS, Linux',
  url: siteUrl,
  downloadUrl: marketplaceUrl,
  image: ogImage,
  sameAs: [repoUrl, marketplaceUrl],
  description:
    'All-in-one SSH toolbox plugin for IntelliJ IDEA and JetBrains IDEs: SSH terminal, SFTP file manager, SSH tunnels and port forwarding, Docker & Podman container management, and reusable quick commands.',
  featureList: [
    'Interactive SSH terminal with full PTY',
    'SFTP file manager with remote file editing',
    'SSH tunnels: local, remote, and dynamic SOCKS forwarding',
    'Docker and Podman container management',
    'Parameterized quick commands with batch execution'
  ],
  offers: { '@type': 'Offer', category: 'free trial' },
  publisher: { '@type': 'Organization', name: 'Linindoo', url: repoUrl }
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SSHMatrix',
  url: siteUrl,
  inLanguage: ['en-US', 'zh-CN']
}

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

/** Locale keys VitePress scans as sub-directories of `docs/`. */
const localeLocales = ['en-US', 'zh-CN'] as const

function localeOf(relativePath: string): 'en-US' | 'zh-CN' {
  return relativePath.startsWith('zh/') ? 'zh-CN' : 'en-US'
}

/**
 * Bring page titles up to search-result length: VitePress numbers the sidebar
 * entries itself, so docs `<title>`s would otherwise all be bare one-word
 * headings ("Terminal", "SFTP file manager") that cannot win any query. The
 * qualifiers below only restate what the page body already documents.
 */
const titleSuffixes: Record<string, { en: string; zh: string }> = {
  'guide/install': { en: 'Install the Plugin', zh: '插件安装' },
  'guide/connection': { en: 'SSH Connection Setup', zh: 'SSH 连接配置' },
  'guide/terminal': { en: 'SSH Terminal in the IDE', zh: 'IDE 内置 SSH 终端' },
  'guide/sftp': { en: 'SFTP File Manager', zh: 'SFTP 文件管理' },
  'guide/tunnel': { en: 'SSH Tunnels & Port Forwarding', zh: 'SSH 隧道与端口转发' },
  'guide/quick-commands': { en: 'Quick Commands', zh: '快捷指令' },
  'guide/container': { en: 'Docker & Podman Container Control', zh: 'Docker 与 Podman 容器管理' }
}

function transformPageData(pageData: Record<string, any>) {
  const rel: string = pageData.relativePath ?? ''
  const lang = localeOf(rel)
  const docPath = rel.replace(/^zh\//, '').replace(/\.md$/, '')
  const isZh = lang === 'zh-CN'
  const suffix = titleSuffixes[docPath]
  const isRootPage = docPath === 'index'

  if (suffix && !pageData.frontmatter.title) {
    // Only fill in titles the Markdown did not already own; a hand-written
    // `title` in frontmatter is editorial and must win.
    const title = `${isZh ? suffix.zh : suffix.en} — SSHMatrix`
    pageData.frontmatter.title = title
    pageData.title = title
  }

  pageData.frontmatter.head ??= []
  // VitePress injects `og:title` / `og:description` from the page title, but a
  // docs page that overrides only `title` still needs the social pair updated,
  // otherwise previews show a one-word heading.
  if (pageData.title) {
    pageData.frontmatter.head.push([
      'meta',
      { property: 'og:title', content: pageData.title }
    ])
  }
  if (pageData.description) {
    pageData.frontmatter.head.push([
      'meta',
      { property: 'og:description', content: pageData.description }
    ])
  }

  pageData.frontmatter.head.push(
    ['meta', { name: 'content-language', content: lang }],
    ['meta', { property: 'og:locale', content: lang.replace('-', '_') }],
    [
      'meta',
      {
        property: 'og:locale:alternate',
        content: localeLocales.filter((l) => l !== lang)[0].replace('-', '_')
      }
    ]
  )

  // Docs pages get a breadcrumb trail; the landing pages are a single hop.
  if (!isRootPage && suffix) {
    // `docPath` has no `.md` suffix, so adding one would emit `/guide/sftp.md`.
    // `cleanUrls` is off (see the note above), hence the explicit `.html`.
    const home = `${siteUrl}${isZh ? '/zh/' : '/'}`
    const guide = `${siteUrl}${isZh ? '/zh' : ''}/guide/`
    const pageUrl = `${guide}${docPath.replace(/^guide\//, '')}.html`
    const crumbs = [
      { name: 'SSHMatrix', item: home },
      { name: isZh ? '使用文档' : 'Guide', item: `${guide}install.html` },
      { name: pageData.title, item: pageUrl }
    ]
    pageData.frontmatter.head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: c.item
        }))
      })
    ])
  }

}

/**
 * Attach `xhtml:link` alternates so the sitemap declares both translations.
 * VitePress already groups translations and passes them as `links`, but it uses
 * the locale-independent page path as `url`, so absolute URLs are rebuilt here
 * from `siteUrl` (`/guide/sftp`, `/zh/guide/sftp`).
 */
function addHreflang(item: { url?: string; [key: string]: any }) {
  // Each item is one rendered page, so `url` still carries the locale prefix
  // (`zh/guide/sftp.html`). Derive the locale-independent path from it instead
  // of trusting the grouped `links`, whose `url` is already stripped.
  const raw = item.url ?? ''
  const page = raw.replace(/^zh\//, '')
  const absolute = (prefix: string) => {
    const joined = `${prefix}${page}`.replace(/\/index\.html$/, '/')
    return `${siteUrl}${joined.startsWith('/') ? joined : `/${joined}`}`
  }
  const enUrl = absolute('/')
  const zhUrl = absolute('/zh/')
  return {
    ...item,
    url: `${siteUrl}/${raw}`,
    links: [
      { lang: 'en', url: enUrl },
      { lang: 'zh-CN', url: zhUrl },
      { lang: 'x-default', url: enUrl }
    ]
  }
}

export default defineConfig({
  // Served from the apex of the custom domain (ssh.52zhoujia.cn), so the site
  // lives at `/` rather than under a /SSHMatrix/ project path.
  base: '/',
  lang: 'en-US',
  title: 'SSHMatrix',
    // Docs titles already end in "— SSHMatrix"; the template only needs to add
  // the positioning keywords that a one-word H1 cannot carry.
  titleTemplate: ':title | SSH Client, SFTP & Tunnels for JetBrains IDEs',
  // Not adding `cleanUrls`: internal links keep their existing `.html` shape and
  // flipping it would 404 every already-indexed guide URL.
  // Hidden duplicate-content source for crawlers now that a canonical exists.
  metaChunk: true,
  description:
    'All-in-one SSH toolbox for IntelliJ IDEA and other JetBrains IDEs: SSH terminal, SFTP file manager, tunnels, Docker & Podman containers, and quick commands.',
  lastUpdated: true,
  // Emits `<link rel="canonical">` on every page. Without it VitePress omits
  // canonical tags entirely, which is what let the custom domain and any
  // mirror host compete as duplicate content.
  // `transformItems` must return the array (not a single item).
  sitemap: {
    hostname: siteUrl,
    transformItems: (items: { url?: string; [key: string]: any }[]) =>
      items.map(addHreflang)
  },
  transformPageData,

  // Site-level locales: required for VitePress to scan `docs/zh` as a separate
  // language and to render the language switcher. `themeConfig.locales` alone
  // only supplies translated theme strings.
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description:
        'All-in-one SSH toolbox for IntelliJ IDEA and other JetBrains IDEs: SSH terminal, SFTP file manager, tunnels, Docker & Podman containers, and quick commands.'
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      description:
        '面向 IntelliJ IDEA 及 JetBrains 系列 IDE 的全能 SSH 工具箱：SSH 终端、SFTP 文件管理、安全隧道与端口转发、Docker 与 Podman 容器管理、快捷指令。'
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
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }],
    ['meta', { name: 'author', content: 'Linindoo' }],
    ['meta', { name: 'google', content: 'notranslate' }],
    // `og:image` must be absolute or social/AI previews silently drop it.
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'SSHMatrix' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:locale:alternate', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: ogImage }],
    ['meta', { property: 'og:image:alt', content: 'SSHMatrix tool window: connection tree, SSH terminal, and container list' }],
    // Legacy fallback for crawlers that predate `og:*`, plus generic previews.
    ['meta', { name: 'image', content: ogImage }],
    ['link', { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/` }],
    ['link', { rel: 'alternate', hreflang: 'zh-CN', href: `${siteUrl}/zh/` }],
    ['link', { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}/` }],
    ['script', { type: 'application/ld+json' }, JSON.stringify(softwareAppJsonLd)],
    ['script', { type: 'application/ld+json' }, JSON.stringify(websiteJsonLd)]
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
