<template>
  <BaseCard>
    <div v-if="!event" class="event-details event-details--empty">
      <p class="event-details__empty-text">Событие не найдено.</p>
    </div>

    <div v-else class="event-details">
      <h2 class="event-details__title">
        {{ event.teamA }} — {{ event.teamB }}
      </h2>

      <div class="event-details__row">
        <span class="event-details__label">Счёт:</span>
        <span class="event-details__value">{{ event.score }}</span>
      </div>

      <div class="event-details__row">
        <span class="event-details__label">Коэффициент:</span>
        <EventCoeffChip
            :coeff="event.coeff"
            :change-direction="event.changeDirection"
        />
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { useEventsStore } from '@/entities/event/model/event.store';
import BaseCard from '@/shared/ui/BaseCard/BaseCard.vue';
import EventCoeffChip from '@/entities/event/ui/EventCoeffChip.vue';

const route = useRoute();
const eventsStore = useEventsStore();

const eventId = computed(() => {
  const idParam = route.params.id;
  if (typeof idParam === 'string') {
    const numeric = Number(idParam);
    if (!Number.isNaN(numeric)) {
      return numeric;
    }
  }
  return null;
});

const event = computed(() => {
  const id = eventId.value;
  if (id === null) {
    return null;
  }
  return eventsStore.byId[id] ?? null;
});

onMounted(async () => {
  if (!eventsStore.eventsList.length && !eventsStore.isLoading) {
    await eventsStore.loadEvents();
  }
  eventsStore.connectLiveUpdates();
});

onBeforeUnmount(() => {
  eventsStore.disconnectLiveUpdates();
});
</script>

<style scoped>
.event-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.event-details--empty {
  padding: 8px 0;
}

.event-details__title {
  margin: 0 0 8px 0;
  font-size: 18px;
}

.event-details__row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.event-details__label {
  font-weight: 600;
  min-width: 100px;
}

.event-details__value {
  font-family: monospace;
}
</style>
