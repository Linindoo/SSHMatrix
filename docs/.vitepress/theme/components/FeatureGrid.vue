<script setup lang="ts">
export interface Feature {
  icon: string
  title: string
  description: string
}

defineProps<{
  features: Feature[]
}>()
</script>

<template>
  <div class="sm-features">
    <div v-for="feature in features" :key="feature.title" class="sm-feature">
      <div class="sm-feature-head">
        <span class="sm-feature-icon" aria-hidden="true">{{ feature.icon }}</span>
      </div>
      <h3 class="sm-feature-title">{{ feature.title }}</h3>
      <p class="sm-feature-desc">{{ feature.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.sm-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

.sm-feature {
  padding: 28px;
  border-radius: var(--sm-radius-card, 8px);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: var(--sm-shadow-rest, 0 1px 2px rgba(0, 0, 0, 0.04));
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.sm-feature:hover {
  border-color: var(--vp-c-brand-2);
  box-shadow: var(--sm-shadow-hover, 0 8px 24px rgba(0, 0, 0, 0.06));
}

.sm-feature-head {
  display: flex;
  margin-bottom: 18px;
}

.sm-feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--sm-radius-pill, 999px);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 18px;
  line-height: 1;
}

.sm-feature-title {
  font-size: 20px;
  line-height: 1.5;
  font-weight: 600;
  margin: 0 0 8px;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}

.sm-feature-desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

@media (max-width: 768px) {
  .sm-features {
    grid-template-columns: 1fr;
  }

  .sm-feature {
    padding: 24px;
  }
}
</style>
