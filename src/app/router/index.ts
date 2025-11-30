import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

import EventsListPage from '@/pages/event-list/ui/EventsListPage.vue';
import EventDetailsPage from '@/pages/event-details/ui/EventDetailsPage.vue';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'events-list',
        component: EventsListPage,
    },
    {
        path: '/event/:id',
        name: 'event-details',
        component: EventDetailsPage,
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});
