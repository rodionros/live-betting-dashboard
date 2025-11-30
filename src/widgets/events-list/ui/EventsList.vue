<template>
  <BaseCard>
    <div class="events-list">
      <template v-if="isLoading">
        <Loader />
      </template>

      <template v-else-if="error">
        <ErrorText :text="error" />
      </template>

      <template v-else-if="!events.length">
        <p class="events-list__empty">Событий пока нет.</p>
      </template>

      <template v-else>
        <EventRow
            v-for="event in events"
            :key="event.id"
            :event="event"
            @click="handleRowClick"
        />
      </template>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { useEventsStore } from '@/entities/event/model/event.store';
import BaseCard from '@/shared/ui/BaseCard/BaseCard.vue';
import Loader from '@/shared/ui/Loader/Loader.vue';
import ErrorText from '@/shared/ui/ErrorText/ErrorText.vue';
import EventRow from '@/entities/event/ui/EventRow.vue';

const router = useRouter();
const eventsStore = useEventsStore();

const events = computed(() => eventsStore.eventsList);
const isLoading = computed(() => eventsStore.isLoading);
const error = computed(() => eventsStore.error);

function handleRowClick(id: number): void {
  eventsStore.selectEvent(id);
  router.push({ name: 'event-details', params: { id } });
}

onMounted(async () => {
  if (!events.value.length && !isLoading.value) {
    await eventsStore.loadEvents();
  }
  eventsStore.connectLiveUpdates();
});

onBeforeUnmount(() => {
  eventsStore.disconnectLiveUpdates();
});
</script>

<style scoped>
.events-list {
  display: flex;
  flex-direction: column;
}

.events-list__empty {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}
</style>
