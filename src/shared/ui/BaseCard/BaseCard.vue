<template>
  <div class="base-card">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.base-card {
  border-radius: 8px;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
</style>
