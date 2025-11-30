export interface EventEntity {
    id: number;
    teamA: string;
    teamB: string;
    score: string;
    coeff: number;
    prevCoeff: number | null;
    changeDirection: 'up' | 'down' | 'none';
}

export interface EventsState {
    byId: Record<number, EventEntity>;
    allIds: number[];
    isLoading: boolean;
    error: string | null;
    selectedId: number | null;
}
