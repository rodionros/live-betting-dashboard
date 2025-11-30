<template>
  <div class="loader">
    <span class="loader__spinner" />
    <span class="loader__text">Загрузка...</span>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.loader {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #4b5563;
}

.loader__spinner {
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  border: 2px solid #e5e7eb;
  border-top-color: #2563eb;
  animation: loader-spin 0.7s linear infinite;
}

@keyframes loader-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
