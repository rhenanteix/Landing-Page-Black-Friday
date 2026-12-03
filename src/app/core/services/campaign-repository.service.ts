
import { Injectable, inject } from '@angular/core';

import {
    doc,
    getDocFromServer,
    onSnapshot,
    runTransaction,
    serverTimestamp,
    type Unsubscribe,
} from 'firebase/firestore';

import { FirebaseService } from './firebase.service';

import {
    CAMPAIGN,
    Registration,
    RegistrationInput,
} from '../models/campaign.model';

@Injectable({
    providedIn: 'root',
})
export class CampaignRepositoryService {
    private readonly firebase = inject(FirebaseService);

    private registrationRef(uid: string) {
        return doc(
            this.firebase.firestore,
            'campaigns',
            CAMPAIGN.id,
            'registrations',
            uid,
        );
    }

    async find(uid: string): Promise<Registration | null> {
        const snapshot = await getDocFromServer(
            this.registrationRef(uid),
        );

        return snapshot.exists()
            ? (snapshot.data() as Registration)
            : null;
    }

    async register(
        uid: string,
        input: RegistrationInput,
    ): Promise<void> {
        const reference = this.registrationRef(uid);

        const data = {
            name: input.name.trim(),
            email: input.email.trim().toLowerCase(),
            restaurant: input.restaurant.trim(),
            createdAt: serverTimestamp(),
            couponReleasedAt: null,
            ctaClickedAt: null,
        };

        console.log('[Repository] Validação do cadastro:', {
            campaign: CAMPAIGN.id,
            fields: Object.keys(data),
            nameLength: data.name.length,
            emailValid: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(
                data.email,
            ),
            restaurantLength: data.restaurant.length,
        });

        await runTransaction(
            this.firebase.firestore,
            async (transaction) => {
                const snapshot = await transaction.get(reference);

                if (snapshot.exists()) {
                    return;
                }

                transaction.set(reference, data);
            },
        );

        console.log('[Repository] Cadastro confirmado');
    }

    async releaseCoupon(uid: string): Promise<void> {
        const reference = this.registrationRef(uid);

        await runTransaction(
            this.firebase.firestore,
            async (transaction) => {
                const snapshot = await transaction.get(reference);

                if (!snapshot.exists()) {
                    throw new Error('Cadastro não encontrado');
                }

                const registration =
                    snapshot.data() as Registration;

                if (registration.couponReleasedAt) {
                    return;
                }

                transaction.update(reference, {
                    couponReleasedAt: serverTimestamp(),
                });
            },
        );
    }

    async registerCtaClick(uid: string): Promise<void> {
        const reference = this.registrationRef(uid);

        await runTransaction(
            this.firebase.firestore,
            async (transaction) => {
                const snapshot = await transaction.get(reference);

                if (!snapshot.exists()) {
                    throw new Error('Cadastro não encontrado');
                }

                const registration =
                    snapshot.data() as Registration;

                if (!registration.couponReleasedAt) {
                    throw new Error('Cupom ainda não liberado');
                }

                if (registration.ctaClickedAt) {
                    return;
                }

                transaction.update(reference, {
                    ctaClickedAt: serverTimestamp(),
                });
            },
        );
    }

    watch(
        uid: string,
        onChange: (registration: Registration | null) => void,
        onError: (error: Error) => void,
    ): Unsubscribe {
        return onSnapshot(
            this.registrationRef(uid),
            {
                includeMetadataChanges: true,
            },
            (snapshot) => {
                if (
                    snapshot.metadata.hasPendingWrites ||
                    snapshot.metadata.fromCache
                ) {
                    return;
                }

                const registration = snapshot.exists()
                    ? (snapshot.data() as Registration)
                    : null;

                onChange(registration);
            },
            (error) => {
                console.error(
                    '[Repository] Erro de sincronização:',
                    error,
                );

                onError(error);
            },
        );
    }
}
