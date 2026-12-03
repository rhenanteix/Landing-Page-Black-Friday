import {
    computed,
    DestroyRef,
    inject,
    Injectable,
    signal,
} from '@angular/core';

import { Unsubscribe } from 'firebase/firestore';

import { FirebaseService } from './firebase.service';

import {
    CampaignRepositoryService,
} from './campaign-repository.service';

import {
    CAMPAIGN,
    JourneyStep,
    Registration,
    RegistrationInput,
} from '../models/campaign.model';

import {
    formatRemainingTime,
    getRemainingSeconds,
} from '../utils/queue.utils';

@Injectable({
    providedIn: 'root',
})
export class JourneyService {
    private readonly firebase = inject(FirebaseService);

    private readonly repository = inject(
        CampaignRepositoryService,
    );

    private readonly destroyRef = inject(DestroyRef);

    private uid: string | null = null;

    private unsubscribe?: Unsubscribe;

    private releaseAttempted = false;

    private readonly ready = signal(false);

    private readonly showForm = signal(false);

    private readonly now = signal(Date.now());

    private readonly registrationState =
        signal<Registration | null>(null);

    private readonly busyState = signal(false);

    private readonly errorState = signal<string | null>(null);

    readonly registration =
        this.registrationState.asReadonly();

    readonly busy = this.busyState.asReadonly();

    readonly error = this.errorState.asReadonly();

    readonly online = signal(navigator.onLine);

    readonly ctaSuccess = signal(false);

    readonly coupon = CAMPAIGN.coupon;

    readonly step = computed<JourneyStep>(() => {
        if (!this.ready()) {
            return 'loading';
        }

        const registration = this.registration();

        if (registration?.couponReleasedAt) {
            return 'coupon';
        }

        if (registration) {
            return 'queue';
        }

        return this.showForm()
            ? 'registration'
            : 'hero';
    });

    readonly remainingSeconds = computed(() => {
        const registration = this.registration();

        if (!registration) {
            return CAMPAIGN.queueDurationMs / 1000;
        }

        return getRemainingSeconds(
            registration.createdAt.toMillis(),
            this.now(),
        );
    });

    readonly formattedTime = computed(() =>
        formatRemainingTime(this.remainingSeconds()),
    );

    readonly progress = computed(() => {
        const total = CAMPAIGN.queueDurationMs / 1000;

        return ((total - this.remainingSeconds()) / total) * 100;
    });

    constructor() {
        // O intervalo atualiza apenas a interface.
        // Nenhuma leitura ou gravação é feita a cada segundo.
        const interval = setInterval(() => {
            this.tick();
        }, 1000);

        const handleOnline = () => {
            this.online.set(true);

            if (!this.ready()) {
                void this.initialize();
            } else if (this.step() === 'queue') {
                this.retryRelease();
            }
        };

        const handleOffline = () => {
            this.online.set(false);
        };

        const handleVisibility = () => {
            if (document.visibilityState === 'visible') {
                this.tick();
            }
        };

        window.addEventListener('online', handleOnline);

        window.addEventListener('offline', handleOffline);

        document.addEventListener(
            'visibilitychange',
            handleVisibility,
        );

        this.destroyRef.onDestroy(() => {
            clearInterval(interval);

            this.unsubscribe?.();

            window.removeEventListener(
                'online',
                handleOnline,
            );

            window.removeEventListener(
                'offline',
                handleOffline,
            );

            document.removeEventListener(
                'visibilitychange',
                handleVisibility,
            );
        });
    }

    async initialize(): Promise<void> {
        if (this.busy()) {
            return;
        }

        this.busyState.set(true);

        this.errorState.set(null);

        try {
            this.uid = await this.firebase.getVisitorId();

            const registration = await this.repository.find(
                this.uid,
            );

            this.applyRegistration(registration);

            this.unsubscribe?.();

            this.unsubscribe = this.repository.watch(
                this.uid,
                (value) => this.applyRegistration(value),
                (error) => {
                    console.error('[Journey] Erro no listener:', error)
                    this.errorState.set(
                        'Não foi possível sincronizar os dados.',
                    );
                },
            );

            this.ready.set(true);
        } catch (error: unknown) {
            console.error('[Journey] Erro na inicialização:', error)
            this.errorState.set(
                'Não foi possível conectar à campanha. Tente novamente.',
            );
        } finally {
            this.busyState.set(false);
        }
    }

    openRegistration(): void {
        this.errorState.set(null);

        this.showForm.set(true);
    }

    backToHero(): void {
        if (!this.busy()) {
            this.errorState.set(null);

            this.showForm.set(false);
        }
    }

    async register(input: RegistrationInput): Promise<void> {
        if (!this.uid || this.busy() || !this.online()) {
            console.warn('[Journey] Cadastro interrompido', {
                hasUid: !!this.uid,
                busy: this.busy(),
                online: this.online(),
            });

            return;
        }

        this.busyState.set(true);
        this.errorState.set(null);

        let stage = 'register';

        try {
            console.log('[Journey] Iniciando cadastro');
            console.log('[Journey] UID:', this.uid);

            // Etapa 1: Gravar o cadastro.
            await this.repository.register(this.uid, input);

            console.log('[Journey] Cadastro gravado com sucesso');

            // Etapa 2: Buscar o cadastro.
            stage = 'find';

            const registration = await this.repository.find(
                this.uid,
            );

            console.log('[Journey] Documento encontrado:', !!registration);

            // Etapa 3: Atualizar o estado.
            stage = 'applyRegistration';

            this.applyRegistration(registration);

        } catch (error: unknown) {

            console.error('[Journey] Etapa com erro:', stage);
            console.error('[Journey] Erro completo:', error);

            if (error instanceof Error) {
                console.error('[Journey] Mensagem:', error.message);
                console.error('[Journey] Stack:', error.stack);
            }

            this.errorState.set(
                'Não foi possível concluir o cadastro. Tente novamente.',
            );

        } finally {
            this.busyState.set(false);
        }
    }

    private applyRegistration(
        registration: Registration | null,
    ): void {
        this.registrationState.set(registration);

        this.now.set(Date.now());

        if (registration?.couponReleasedAt) {
            this.errorState.set(null);
        }
    }

    private tick(): void {
        this.now.set(Date.now());

        if (
            this.step() === 'queue' &&
            this.remainingSeconds() === 0 &&
            this.online() &&
            !this.busy() &&
            !this.releaseAttempted
        ) {
            void this.releaseCoupon();
        }
    }

    retryRelease(): void {
        this.releaseAttempted = false;

        this.errorState.set(null);

        this.tick();
    }

    private async releaseCoupon(): Promise<void> {
        if (!this.uid || this.busy()) {
            return;
        }

        this.releaseAttempted = true;

        this.busyState.set(true);

        this.errorState.set(null);

        try {
            await this.repository.releaseCoupon(this.uid);

            const registration = await this.repository.find(
                this.uid,
            );

            this.applyRegistration(registration);
        } catch {
            this.errorState.set(
                'Ainda não foi possível confirmar seu cupom. Aguarde alguns instantes e tente novamente.',
            );
        } finally {
            this.busyState.set(false);
        }
    }

    async registerCtaClick(): Promise<void> {
        if (!this.uid || this.busy() || !this.online()) {
            return;
        }

        this.busyState.set(true);

        this.errorState.set(null);

        try {
            await this.repository.registerCtaClick(this.uid);

            this.ctaSuccess.set(true);
        } catch {
            this.errorState.set(
                'Não foi possível registrar seu interesse.',
            );
        } finally {
            this.busyState.set(false);
        }
    }
}