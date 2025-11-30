import { defineStore } from 'pinia';
import type { EventEntity, EventsState } from './event.types';
import { fetchEvents } from '@/shared/api/http/eventsApi';
import { liveEventsWs } from '@/shared/api/ws/liveEventsWs';

export const useEventsStore = defineStore('events', {
    state: (): EventsState => ({
        byId: {},
        allIds: [],
        isLoading: false,
        error: null,
        selectedId: null,
    }),

    getters: {
        eventsList(state): EventEntity[] {
            return state.allIds.map((id) => state.byId[id]!);
        },
        selectedEvent(state): EventEntity | null {
            if (state.selectedId === null) {
                return null;
            }
            return state.byId[state.selectedId] ?? null;
        },
    },

    actions: {
        async loadEvents() {
            this.isLoading = true;
            this.error = null;

            try {
                const rawEvents = await fetchEvents();
                const byId: Record<number, EventEntity> = {};
                const allIds: number[] = [];

                for (const raw of rawEvents) {
                    const normalized: EventEntity = {
                        id: raw.id,
                        teamA: raw.teamA,
                        teamB: raw.teamB,
                        score: raw.score,
                        coeff: raw.coeff,
                        prevCoeff: null,
                        changeDirection: 'none',
                    };

                    byId[normalized.id] = normalized;
                    allIds.push(normalized.id);
                }

                this.byId = byId;
                this.allIds = allIds;
            } catch (error) {
                const message =
                    error instanceof Error ? error.message : 'Неизвестная ошибка';
                this.error = message;
            } finally {
                this.isLoading = false;
            }
        },

        selectEvent(id: number) {
            this.selectedId = id;
        },

        applyCoeffUpdate(id: number, newCoeff: number) {
            const current = this.byId[id];

            if (!current) {
                return;
            }

            const prevCoeff = current.coeff;

            let changeDirection: 'up' | 'down' | 'none' = 'none';

            if (newCoeff > prevCoeff) {
                changeDirection = 'up';
            } else if (newCoeff < prevCoeff) {
                changeDirection = 'down';
            }

            this.byId[id] = {
                ...current,
                prevCoeff,
                coeff: newCoeff,
                changeDirection,
            };

            window.setTimeout(() => {
                const latest = this.byId[id];
                if (!latest) {
                    return;
                }
                this.byId[id] = {
                    ...latest,
                    changeDirection: 'none',
                };
            }, 1000);
        },

        connectLiveUpdates() {
            liveEventsWs.subscribe((payload) => {
                this.applyCoeffUpdate(payload.id, payload.coeff);
            });
        },

        disconnectLiveUpdates() {
            liveEventsWs.unsubscribe();
        },
    },
});
