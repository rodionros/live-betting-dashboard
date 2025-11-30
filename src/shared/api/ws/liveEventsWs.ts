export interface LiveCoeffPayload {
    id: number;
    coeff: number;
}

type LiveEventsHandler = (payload: LiveCoeffPayload) => void;

/**
 * Мок "WebSocket" для фронта: раз в несколько секунд
 * случайно меняет коэффициенты одного из событий.
 */
class LiveEventsWs {
    private handler: LiveEventsHandler | null = null;
    private intervalId: number | null = null;
    private readonly eventIds: number[] = [1, 2, 3, 4];

    subscribe(handler: LiveEventsHandler): void {
        this.handler = handler;

        if (this.intervalId !== null) {
            return;
        }

        const id: number = window.setInterval(() => {
            if (!this.handler) {
                return;
            }

            const randomEventId =
                this.eventIds[Math.floor(Math.random() * this.eventIds.length)]!;

            const randomCoeff =
                Math.round((1.5 + Math.random() * 1.5) * 100) / 100;

            const payload: LiveCoeffPayload = {
                id: randomEventId,
                coeff: randomCoeff,
            };

            this.handler(payload);
        }, 2000);

        this.intervalId = id;
    }

    unsubscribe(): void {
        this.handler = null;

        if (this.intervalId !== null) {
            window.clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}

export const liveEventsWs = new LiveEventsWs();
