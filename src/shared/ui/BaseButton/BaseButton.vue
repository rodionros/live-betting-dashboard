<template>
  <button class="base-button" type="button" @click="onClick">
    <slot />
  </button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'click'): void;
}>();

function onClick(): void {
  emit('click');
}
</script>

<style scoped>
.base-button {
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  background-color: #2563eb;
  color: #ffffff;
  cursor: pointer;
  font-size: 14px;
  line-height: 1.2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.base-button:hover {
  background-color: #1d4ed8;
}

.base-button:disabled {
  background-color: #9ca3af;
  cursor: default;
}
</style>
