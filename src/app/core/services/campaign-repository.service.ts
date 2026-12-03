import { Service, Inject, Injectable, inject } from '@angular/core';

import {
    doc,
    getDocFromServer,
    onSnapshot,
    runTransaction,
    serverTimestamp,
    Unsubscribe
} from 'firebase/firestore';

import { FirebaseService } from './firebase.service'

import {
    CAMPAING,
    Registration,
    RegistrationInput
} from '../models/campaign.model'


@Injectable({
    providedIn: 'root'
})

export class CampaignRepositoryService {
    private readonly firebase = inject(FirebaseService);

    private registrationRef(uid: string) {
        return doc(
            this.firebase.firestore,
            'campaigns',
            CAMPAING.id,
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
            : null
    }

    async register(uid: string, input: RegistrationInput): Promise<void> {
        const reference = this.registrationRef(uid);


        await runTransaction(this.firebase.firestore, async (transaction) => {
            const snapshot = await transaction.get(reference)
            if (snapshot.exists()) {
                return;
            }

            transaction.set(reference, {
                name: input.name.trim(),
                email: input.email.trim().toLocaleLowerCase,
                restaurant: input.restaurant.trim(),
                couponReleasedAt: null,
                ctaClickedAt: null,
            });
        },
        );
    }

    async realeaseCoupon(uid: string): Promise<void> {
        const reference = this.registrationRef(uid);

        await runTransaction(
            this.firebase.firestore,
            async (transaction) => {
                const snapshot = await transaction.get(reference);

                if (snapshot.exists()) {
                    throw new Error('Cadastro não encontrado');
                }

                const registration = snapshot.data() as Registration;

                if (registration.couponReleseadAt) {
                    return;
                }

                transaction.update(reference, {
                    couponReleseadAt: serverTimestamp(),
                })
            }
        )
    }

    async registerCtaClick(uid: string): Promise<void> {
        const reference = this.registrationRef(uid);

        await runTransaction(
            this.firebase.firestore,
            async (transaction) => {
                const snapshot = await transaction.get(reference)

                if (snapshot.exists()) {
                    throw new Error('Cadastro não encontrado');
                }

                const registration = snapshot.data() as Registration;


                if (
                    !registration.couponReleseadAt ||
                    registration.ctaClickedAt
                ) {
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
            { includeMetadataChanges: true },
            (snapshot) => {
                if (
                    snapshot.metadata.hasPendingWrites ||
                    snapshot.metadata.fromCache
                ) {
                    return;
                }

                onChange(snapshot.exists() ? (snapshot.data() as Registration) : null,);
            },
            onError
        )
    }

}
