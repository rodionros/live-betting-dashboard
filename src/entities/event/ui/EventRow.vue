<template>
  <div class="event-row" @click="onClick">
    <div class="event-row__teams">
      <div class="event-row__team event-row__team--main">
        {{ event.teamA }} — {{ event.teamB }}
      </div>
      <div class="event-row__team event-row__team--secondary">
        {{ event.score }}
      </div>
    </div>

    <div class="event-row__coeff">
      <EventCoeffChip
          :coeff="event.coeff"
          :change-direction="event.changeDirection"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EventEntity } from '@/entities/event/model/event.types';
import EventCoeffChip from './EventCoeffChip.vue';

const props = defineProps<{
  event: EventEntity;
}>();

const emit = defineEmits<{
  (e: 'click', id: number): void;
}>();

function onClick(): void {
  emit('click', props.event.id);
}
</script>

<style scoped>
.event-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
  cursor: pointer;
}

.event-row:hover {
  background-color: #f9fafb;
}

.event-row__teams {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.event-row__team {
  font-size: 14px;
}

.event-row__team--main {
  font-weight: 600;
}

.event-row__team--secondary {
  font-size: 13px;
  color: #6b7280;
}

.event-row__coeff {
  display: flex;
  align-items: center;
}
</style>
