<template>
  <span :class="chipClass">
    {{ coeff.toFixed(2) }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  coeff: number;
  changeDirection: 'up' | 'down' | 'none';
}>();

const chipClass = computed(() => {
  if (props.changeDirection === 'up') {
    return 'coeff-chip coeff-chip--up';
  }

  if (props.changeDirection === 'down') {
    return 'coeff-chip coeff-chip--down';
  }

  return 'coeff-chip';
});
</script>

<style scoped>
.coeff-chip {
  padding: 4px 8px;
  border-radius: 9999px;
  font-weight: 600;
  background-color: #e5e7eb;
  transition: background-color 0.2s ease, color 0.2s ease;
  font-size: 13px;
}

.coeff-chip--up {
  background-color: #bbf7d0;
  color: #166534;
}

.coeff-chip--down {
  background-color: #fecaca;
  color: #991b1b;
}
</style>
