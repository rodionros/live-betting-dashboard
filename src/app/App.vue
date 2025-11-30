<template>
  <div class="app-root">
    <router-view />
  </div>
</template>

<script setup lang="ts"></script>

<style>
:root {
  color-scheme: light;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
  sans-serif;
  background-color: #f3f4f6;
}

.app-root {
  min-height: 100vh;
}
</style>
