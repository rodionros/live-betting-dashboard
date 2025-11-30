<template>
  <p class="error-text">
    {{ text }}
  </p>
</template>

<script setup lang="ts">
const props = defineProps<{
  text: string;
}>();
</script>

<style scoped>
.error-text {
  color: #b91c1c;
  font-size: 14px;
  margin: 0;
}
</style>
