<script setup lang="ts">
export interface Step {
  title: string
  description: string
}

defineProps<{
  steps: Step[]
}>()
</script>

<template>
  <ol class="sm-steps">
    <li v-for="(step, index) in steps" :key="step.title" class="sm-step">
      <span class="sm-step-index">{{ index + 1 }}</span>
      <div class="sm-step-body">
        <h3 class="sm-step-title">{{ step.title }}</h3>
        <p class="sm-step-desc">{{ step.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.sm-steps {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.sm-step {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px;
  border-radius: var(--sm-radius-card, 8px);
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: var(--sm-shadow-rest, 0 1px 2px rgba(0, 0, 0, 0.04));
}

.sm-step-index {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: var(--sm-radius-pill, 999px);
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: transparent;
  border: 1px solid var(--vp-c-brand-1);
}

.sm-step-title {
  margin: 0 0 8px;
  font-size: 20px;
  line-height: 1.5;
  font-weight: 600;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}

.sm-step-desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

@media (max-width: 768px) {
  .sm-steps {
    grid-template-columns: 1fr;
  }

  .sm-step {
    padding: 24px;
  }
}
</style>
