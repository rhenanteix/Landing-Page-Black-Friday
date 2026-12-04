import { describe, expect, it } from 'vitest';

import {
    getQueueEndTime,
    getRemainingSeconds,
    formatRemainingTime,
} from './queue.utils';

describe('Queue Utils', () => {
    const createdAt = 1_800_000_000_000;

    it('should calculate the queue end time', () => {
        expect(getQueueEndTime(createdAt))
            .toBe(createdAt + 120_000);
    });

    it('should start with 120 seconds', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt),
        ).toBe(120);
    });

    it('should have 90 seconds after 30 seconds', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt + 30_000),
        ).toBe(90);
    });

    it('should have 60 seconds after one minute', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt + 60_000),
        ).toBe(60);
    });

    it('should finish after two minutes', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt + 120_000),
        ).toBe(0);
    });

    it('should never return negative seconds', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt + 300_000),
        ).toBe(0);
    });

    it('should not exceed 120 seconds', () => {
        expect(
            getRemainingSeconds(createdAt, createdAt - 30_000),
        ).toBe(120);
    });

    it('should format two minutes correctly', () => {
        expect(formatRemainingTime(120)).toBe('02:00');
    });

    it('should format single digit seconds', () => {
        expect(formatRemainingTime(65)).toBe('01:05');
    });

    it('should format the completed queue', () => {
        expect(formatRemainingTime(0)).toBe('00:00');
    });
});