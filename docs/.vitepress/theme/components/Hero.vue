<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

export interface HeroAction {
  text: string
  hint?: string
  link: string
  variant?: 'primary' | 'secondary'
}

const props = defineProps<{
  name: string
  tagline: string
  description: string
  actions: HeroAction[]
  image: string
  imageAlt: string
  badge?: string
}>()

const imageSrc = computed(() => withBase(props.image))

/** Local pages resolve against the site base; external URLs open in a new tab. */
function isExternal(link: string) {
  return /^https?:/i.test(link)
}
</script>

<template>
  <section class="sm-hero">
    <div class="sm-hero-inner">
      <div class="sm-hero-copy">
        <span v-if="badge" class="sm-hero-badge">{{ badge }}</span>
        <h1 class="sm-hero-title">{{ name }}</h1>
        <p class="sm-hero-tagline">{{ tagline }}</p>
        <p class="sm-hero-desc">{{ description }}</p>
        <div class="sm-hero-actions">
          <a
            v-for="action in actions"
            :key="action.text"
            class="sm-btn"
            :class="action.variant === 'primary' ? 'sm-btn-primary' : 'sm-btn-secondary'"
            :href="isExternal(action.link) ? action.link : withBase(action.link)"
            :target="isExternal(action.link) ? '_blank' : undefined"
            :rel="isExternal(action.link) ? 'noreferrer' : undefined"
          >
            <span class="sm-btn-text">{{ action.text }}</span>
            <span v-if="action.hint" class="sm-btn-hint">{{ action.hint }}</span>
          </a>
        </div>
      </div>
      <div class="sm-hero-visual">
        <div class="sm-hero-frame">
          <img :src="imageSrc" :alt="imageAlt" loading="eager" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sm-hero {
  padding: 104px var(--sm-gutter, 24px) 96px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.sm-hero-inner {
  max-width: 1152px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.sm-hero-copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.sm-hero-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: var(--sm-radius-pill, 999px);
  border: 1px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: transparent;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
}

.sm-hero-title {
  font-size: 60px;
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.035em;
  margin: 0;
  color: var(--vp-c-text-1);
}

.sm-hero-tagline {
  font-size: 22px;
  line-height: 1.4;
  font-weight: 600;
  margin: 16px 0 0;
  color: var(--vp-c-text-1);
}

.sm-hero-desc {
  font-size: 16px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  margin: 12px 0 0;
  max-width: 640px;
}

.sm-hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

.sm-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  /* Fixed floor so sibling buttons share one width and line up. */
  min-width: 168px;
  padding: 12px 32px;
  border-radius: var(--sm-radius-btn, 6px);
  font-size: 15px;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.sm-btn-text {
  line-height: 1.3;
}

.sm-btn-hint {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  opacity: 0.78;
}

.sm-btn-primary {
  background: var(--vp-c-brand-1);
  color: #fff;
}

.sm-btn-primary:hover {
  background: var(--vp-c-brand-2);
}

.sm-btn-secondary {
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}

.sm-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.sm-hero-visual {
  width: 100%;
  margin-top: 64px;
}

.sm-hero-frame {
  padding: 8px;
  border-radius: calc(var(--sm-radius-card, 8px) + 4px);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  box-shadow: var(--sm-shadow-rest, 0 1px 2px rgba(0, 0, 0, 0.04));
}

.sm-hero-frame img {
  display: block;
  width: 100%;
  border-radius: var(--sm-radius-card, 8px);
}

@media (max-width: 900px) {
  .sm-hero {
    padding: 64px 20px 56px;
  }

  .sm-hero-title {
    font-size: 40px;
  }

  .sm-hero-tagline {
    font-size: 19px;
  }

  .sm-hero-visual {
    margin-top: 40px;
  }
}

@media (max-width: 520px) {
  /* Stack instead of squeezing two fixed-width buttons onto one line. */
  .sm-hero-actions {
    flex-direction: column;
    width: 100%;
    max-width: 280px;
  }

  .sm-btn {
    min-width: 0;
    width: 100%;
  }
}
</style>
