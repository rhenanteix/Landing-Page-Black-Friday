import { Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../../../environments/environment';



@Injectable({
    providedIn: 'root'
})

@Service()
export class FirebaseService {
    private readonly app = getApps().length
        ? getApp()
        : initializeApp(environment.firebase);

    readonly auth = getAuth(this.app);

    readonly firestore = getFirestore(this.app);

    async getVisitorId(): Promise<string> {

        await this.auth.authStateReady();

        if (this.auth.currentUser) {
            return this.auth.currentUser.uid;
        }

        const credential = await signInAnonymously(this.auth);

        return credential.user.uid;
    }
}
