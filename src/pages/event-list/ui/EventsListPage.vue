<template>
  <div class="events-list-page">
    <h1 class="events-list-page__title">Live Betting Dashboard</h1>
    <EventsList />
  </div>
</template>

<script setup lang="ts">
import EventsList from '@/widgets/events-list/ui/EventsList.vue';
</script>

<style scoped>
.events-list-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.events-list-page__title {
  margin: 0 0 8px 0;
  font-size: 22px;
}
</style>
