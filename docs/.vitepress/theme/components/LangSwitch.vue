<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'

const { site, page } = useData()

interface LocaleInfo {
  label: string
  lang?: string
  link?: string
}

const locales = computed<Record<string, LocaleInfo>>(() => site.value.locales ?? {})

const currentKey = computed(() => {
  const keys = Object.keys(locales.value).filter((key) => key !== 'root')
  const match = keys.find((key) => page.value.relativePath.startsWith(`${key}/`))
  return match ?? 'root'
})

const currentLabel = computed(
  () => locales.value[currentKey.value]?.label ?? locales.value.root?.label ?? 'English'
)

const others = computed(() =>
  Object.entries(locales.value)
    .filter(([key]) => key !== currentKey.value)
    .map(([key, info]) => ({ key, ...info }))
)

const open = ref(false)
const el = ref<HTMLElement>()

function onDocumentClick(event: MouseEvent) {
  if (el.value && !el.value.contains(event.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))

/**
 * Map the current page onto the target locale so switching languages keeps the
 * reader on the same document instead of dropping them at the locale home.
 * Falls back to the locale home when the counterpart page does not exist.
 */
function hrefFor(target: LocaleInfo & { key: string }) {
  const base = (site.value.base ?? '/').replace(/\/$/, '')

  // Strip the current locale prefix to get the locale-independent page path.
  const currentPrefix = currentKey.value === 'root' ? '' : `${currentKey.value}/`
  const rest = page.value.relativePath
    .replace(new RegExp(`^${currentPrefix}`), '')
    .replace(/index\.md$/, '')
    .replace(/\.md$/, '')

  const targetPrefix = target.key === 'root' ? '' : `${target.key}/`
  // `cleanUrls` is off, so a doc page is served as `guide/sftp.html`; only the
  // landing pages (already stripped to an empty rest) end in a slash.
  const path = rest ? `${targetPrefix}${rest}.html` : `${targetPrefix}`
  return `${base}/${path}`
}
</script>

<template>
  <div v-if="others.length" ref="el" class="sm-lang">
    <button
      type="button"
      class="sm-lang-button"
      aria-haspopup="true"
      :aria-expanded="open"
      aria-label="Change language"
      @mouseenter="open = true"
      @click="open = !open"
    >
      <span class="vpi-languages sm-lang-icon" />
      <span class="sm-lang-text">{{ currentLabel }}</span>
      <span class="vpi-chevron-down sm-lang-caret" />
    </button>

    <div v-show="open" class="sm-lang-menu" @mouseleave="open = false">
      <a
        v-for="item in others"
        :key="item.key"
        class="sm-lang-item"
        :href="hrefFor(item)"
        @click="open = false"
      >
        {{ item.label }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.sm-lang {
  position: relative;
  display: flex;
  align-items: center;
}

.sm-lang-button {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--vp-nav-height);
  padding: 0 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}

.sm-lang-button:hover {
  color: var(--vp-c-brand-1);
}

.sm-lang-icon {
  font-size: 16px;
}

.sm-lang-text {
  white-space: nowrap;
  line-height: 1;
}

.sm-lang-caret {
  font-size: 14px;
  margin-left: 2px;
}

.sm-lang-menu {
  position: absolute;
  top: calc(var(--vp-nav-height) / 2 + 20px);
  right: 0;
  min-width: 132px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  z-index: 60;
}

.sm-lang-item {
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.sm-lang-item:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}

@media (max-width: 767px) {
  .sm-lang-text,
  .sm-lang-caret {
    display: none;
  }
}
</style>
