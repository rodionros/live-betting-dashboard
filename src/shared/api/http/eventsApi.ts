export interface RawEventDto {
    id: number;
    teamA: string;
    teamB: string;
    score: string;
    coeff: number;
}

/**
 * Моковые данные событий.
 * В реальном приложении вместо этого будет запрос к бэкенду.
 */
const MOCK_EVENTS: RawEventDto[] = [
    {
        id: 1,
        teamA: 'Team Alpha',
        teamB: 'Team Beta',
        score: '1:0',
        coeff: 1.85,
    },
    {
        id: 2,
        teamA: 'Red Warriors',
        teamB: 'Blue Knights',
        score: '2:2',
        coeff: 2.15,
    },
    {
        id: 3,
        teamA: 'City FC',
        teamB: 'United FC',
        score: '0:0',
        coeff: 1.95,
    },
    {
        id: 4,
        teamA: 'Lions',
        teamB: 'Tigers',
        score: '3:1',
        coeff: 2.4,
    },
];

export async function fetchEvents(): Promise<RawEventDto[]> {
    await new Promise((resolve) => {
        setTimeout(resolve, 400);
    });
    return MOCK_EVENTS;
}
