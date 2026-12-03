import { CAMPAIGN } from "../models/campaign.model";

export function getQueueEndTime(
    createdAtMs: number,
): number {
    return createdAtMs + CAMPAIGN.queueDurationMs;
}

export function getRemainingSeconds(
    createdAtMs: number,
    nowMs: number,
): number {
    const endTime = getQueueEndTime(createdAtMs)


    return Math.min(
        CAMPAIGN.queueDurationMs / 1000,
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