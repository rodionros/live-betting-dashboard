<template>
  <div class="event-details-page">
    <div class="event-details-page__header">
      <BaseButton @click="goBack">Назад к списку</BaseButton>
    </div>
    <EventDetailsWidget />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import BaseButton from '@/shared/ui/BaseButton/BaseButton.vue';
import EventDetailsWidget from '@/widgets/event-details/ui/EventDetailsWidget.vue';

const router = useRouter();

function goBack(): void {
  router.push({ name: 'events-list' });
}
</script>

<style scoped>
.event-details-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.event-details-page__header {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}
</style>
