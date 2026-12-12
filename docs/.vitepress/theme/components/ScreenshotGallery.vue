<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

export interface Shot {
  src: string
  alt: string
  caption: string
}

const props = defineProps<{
  shots: Shot[]
}>()

const items = computed(() =>
  props.shots.map((shot) => ({ ...shot, url: withBase(shot.src) }))
)
</script>

<template>
  <div class="sm-gallery">
    <figure v-for="item in items" :key="item.src" class="sm-shot">
      <div class="sm-shot-frame">
        <img :src="item.url" :alt="item.alt" loading="lazy" />
      </div>
      <figcaption>{{ item.caption }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.sm-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.sm-shot {
  margin: 0;
}

/* Frame owns border, radius and shadow; the image only fills and crops. */
.sm-shot-frame {
  padding: 6px;
  border-radius: calc(var(--sm-radius-card, 8px) + 4px);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: var(--sm-shadow-rest, 0 1px 2px rgba(0, 0, 0, 0.04));
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.sm-shot:hover .sm-shot-frame {
  border-color: var(--vp-c-brand-2);
  box-shadow: var(--sm-shadow-hover, 0 8px 24px rgba(0, 0, 0, 0.06));
}

.sm-shot-frame img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--sm-radius-card, 8px);
}

.sm-shot figcaption {
  margin-top: 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  text-align: center;
}

@media (max-width: 768px) {
  .sm-gallery {
    grid-template-columns: 1fr;
  }
}
</style>
