import { CAMPAING } from "../models/campaign.model";

export function getQueueEndTime(
    createdAtMs: number,
): number {
    return createdAtMs + CAMPAING.queueDurationMs;
}

export function getRemainingSeconds(
    createdAtMs: number,
    nowMs: number,
): number {
    const endTime = getQueueEndTime(createdAtMs)


    return Math.min(
        CAMPAING.queueDurationMs / 1000,
        Math.max(
            0,
            Math.ceil((endTime - nowMs) / 1000)
        ),
    );
}

export function formatRemainingTime(
    seconds: number,
): string {
    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return [
        String(minutes).padStart(2, '0'),
        String(remainingSeconds).padStart(2, '0')
    ].join(':');
}