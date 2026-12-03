import { Timestamp } from "firebase/firestore";

export type JourneyStep =
    | 'loading'
    | 'hero'
    | 'registration'
    | 'queue'
    | 'coupon';


export interface RegistrationInput {
    name: string;
    email: string;
    restaurant: string;
}

export interface Registration extends RegistrationInput {

    createdAt: Timestamp;
    couponReleasedAt: Timestamp | null;
    ctaClickedAt: Timestamp | null;
}

export const CAMPAIGN = {
    id: 'black-friday-2026',
    queueDurationMs: 120_000,
    coupon: 'DATABITEBF2026',
} as const