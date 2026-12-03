import { S as timer, _ as ɵAngularFireSchedulers, b as ɵzoneWrap, g as VERSION, r as FirebaseApps, t as FirebaseApp, v as ɵgetAllInstancesOf, x as distinct, y as ɵgetDefaultInstanceOf } from "./angular-fire-app-CxlwQLg-.js";
import { v as from } from "./common-DxSYDuLr.js";
import { t as concatMap } from "./concatMap-CiarXav0.js";
import { Ac as InjectionToken, Gl as createOperatorSubscriber, Hl as map, Jl as pipe, Kl as operate, Ml as ɵɵdefineInjector, Qn as Optional, Vc as PLATFORM_ID, Wi as setClassMetadata, Yl as identity, io as ɵɵdefineNgModule, jc as Injector, ql as Observable, qn as NgModule, vl as makeEnvironmentProviders, zc as NgZone } from "./core-C0HfM10p.js";
import "./firebase_app.js";
import { A as base64, B as getModularInstance, D as Deferred, E as Component, O as ErrorFactory, S as registerVersion, T as Logger, _ as getApp, c as _getProvider, f as _registerComponent, q as isIndexedDBAvailable, z as getGlobal } from "./index.esm-C6GolRad.js";
import { $ as onAuthStateChanged$1, A as checkActionCode$1, At as verifyBeforeUpdateEmail$1, B as getIdTokenResult$1, Ct as updateCurrentUser$1, Dt as updateProfile$2, Et as updatePhoneNumber$1, F as deleteUser$1, G as initializeAuth$1, H as getRedirectResult$1, I as fetchSignInMethodsForEmail$1, J as linkWithCredential$1, K as initializeRecaptchaConfig$1, L as getAdditionalUserInfo$1, M as connectAuthEmulator$1, N as createUserWithEmailAndPassword$1, Ot as useDeviceLanguage$1, R as getAuth$1, St as unlink$1, T as beforeAuthStateChanged$1, Tt as updatePassword$1, V as getMultiFactorResolver$1, X as linkWithPopup$1, Y as linkWithPhoneNumber$2, Z as linkWithRedirect$1, _t as signInWithEmailLink$2, at as reauthenticateWithPopup$1, bt as signInWithRedirect$1, ct as revokeAccessToken$1, dt as sendSignInLinkToEmail$2, et as onIdTokenChanged$1, ft as setPersistence$1, gt as signInWithEmailAndPassword$1, ht as signInWithCustomToken$2, it as reauthenticateWithPhoneNumber$1, j as confirmPasswordReset$1, jt as verifyPasswordResetCode$1, kt as validatePassword$1, lt as sendEmailVerification$2, mt as signInWithCredential$1, ot as reauthenticateWithRedirect$1, pt as signInAnonymously$1, q as isSignInWithEmailLink$1, rt as reauthenticateWithCredential$1, st as reload$1, tt as parseActionCodeURL$1, ut as sendPasswordResetEmail$2, vt as signInWithPhoneNumber$2, w as applyActionCode$2, wt as updateEmail$1, xt as signOut$1, yt as signInWithPopup$1, z as getIdToken$1 } from "./index.esm-BL0jVyj1.js";
import { n as filter, r as of, t as switchMap } from "./switchMap-Ex8HF5mu.js";
import { $ as startAfter, $t as enableMultiTabIndexedDbPersistence$1, A as getDocFromCache$1, At as Z, B as memoryLruGarbageCollector, Bt as arrayRemove, C as enablePersistentCacheIndexAutoCreation$1, Ct as Query, D as getAggregateFromServer$1, Dt as SnapshotMetadata, E as executeWrite, Et as RegexValue, F as getPersistentCacheIndexManager$1, Ft as __PRIVATE_isBase64Available, G as orderBy, Gt as connectFirestoreEmulator$1, H as onSnapshotResume$1, Ht as clearIndexedDbPersistence$1, I as limit, It as __PRIVATE_logWarn, J as persistentSingleTabManager, Jt as doc, K as persistentLocalCache, Kt as deleteField, L as limitToLast, Lt as __PRIVATE_validateIsNotUsedTogether, M as getDocs$1, Mt as __PRIVATE_EmptyAppCheckTokenProvider, N as getDocsFromCache$1, Nt as __PRIVATE_EmptyAuthCredentialsProvider, O as getCountFromServer$1, Ot as Timestamp, P as getDocsFromServer$1, Pt as __PRIVATE_debugAssert, Q as setIndexConfiguration$1, Qt as enableIndexedDbPersistence$1, R as memoryEagerGarbageCollector, Rt as _internalAggregationQueryToProtoRunAggregationQueryRequest, S as disablePersistentCacheIndexAutoCreation$1, St as MinKey, T as endBefore, Tt as QuerySnapshot, U as onSnapshotsInSync$1, Ut as collection, V as onSnapshot$1, Vt as arrayUnion, W as or, Wt as collectionGroup, X as runTransaction$1, Xt as documentSnapshotFromJSON$1, Y as query, Yt as documentId$1, Z as setDoc$1, Zt as ei, _ as and, _n as terminate$1, _t as Int32Value, a as QueryConstraint, an as initializeFirestore$1, at as AbstractUserDataWriter, b as deleteAllPersistentCacheIndexes$1, bn as waitForPendingWrites$1, bt as MaxKey, c as QueryLimitConstraint, cn as minimum$1, ct as ByteString, d as TestingHooks, dn as queryEqual, dt as Decimal128Value, en as enableNetwork$1, et as startAt, f as Transaction, fn as querySnapshotFromJSON$1, ft as DocumentKey, g as aggregateQuerySnapshotEqual, gn as ta, gt as GeoPoint, h as aggregateFieldEqual, hn as snapshotEqual, ht as FieldValue, i as QueryCompositeFilterConstraint, in as increment, it as writeBatch$1, j as getDocFromServer$1, jt as __PRIVATE_AutoId, k as getDoc$1, kt as VectorValue, l as QueryOrderByConstraint, ln as namedQuery$1, lt as Bytes, m as addDoc$1, mn as setLogLevel, mt as FieldPath, n as AggregateQuerySnapshot, nn as getFirestore$1, nt as updateDoc$1, o as QueryEndAtConstraint, on as loadBundle$1, ot as BsonObjectId, p as WriteBatch, pn as serverTimestamp, pt as DocumentSnapshot, q as persistentMultipleTabManager, qt as disableNetwork$1, r as PersistentCacheIndexManager, rn as ha, rt as where, s as QueryFieldFilterConstraint, sn as maximum$1, st as BsonTimestamp, t as AggregateField, tt as sum, u as QueryStartAtConstraint, un as oa, ut as DatabaseId, v as average, vn as ua, vt as J, w as endAt, wt as QueryDocumentSnapshot, x as deleteDoc$1, xt as Me, y as count, yn as vector, yt as LoadBundleTask, z as memoryLocalCache, zt as _internalQueryToProtoQueryTarget } from "./index.esm-D-xGroZ2.js";
import { t as startWith } from "./startWith-Dbu6yOkB.js";
// node_modules/rxjs/dist/esm5/internal/operators/scanInternals.js
function scanInternals(accumulator, seed, hasSeed, emitOnNext, emitBeforeComplete) {
	return function(source, subscriber) {
		var hasState = hasSeed;
		var state = seed;
		var index = 0;
		source.subscribe(createOperatorSubscriber(subscriber, function(value) {
			var i = index++;
			state = hasState ? accumulator(state, value, i) : (hasState = true, value);
			emitOnNext && subscriber.next(state);
		}, emitBeforeComplete && (function() {
			hasState && subscriber.next(state);
			subscriber.complete();
		})));
	};
}
// node_modules/rxjs/dist/esm5/internal/operators/distinctUntilChanged.js
function distinctUntilChanged(comparator, keySelector) {
	if (keySelector === void 0) keySelector = identity;
	comparator = comparator !== null && comparator !== void 0 ? comparator : defaultCompare;
	return operate(function(source, subscriber) {
		var previousKey;
		var first = true;
		source.subscribe(createOperatorSubscriber(subscriber, function(value) {
			var currentKey = keySelector(value);
			if (first || !comparator(previousKey, currentKey)) {
				first = false;
				previousKey = currentKey;
				subscriber.next(value);
			}
		}));
	});
}
function defaultCompare(a, b) {
	return a === b;
}
// node_modules/rxjs/dist/esm5/internal/operators/pairwise.js
function pairwise() {
	return operate(function(source, subscriber) {
		var prev;
		var hasPrev = false;
		source.subscribe(createOperatorSubscriber(subscriber, function(value) {
			var p = prev;
			prev = value;
			hasPrev && subscriber.next([p, value]);
			hasPrev = true;
		}));
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/scan.js
function scan(accumulator, seed) {
	return operate(scanInternals(accumulator, seed, arguments.length >= 2, true));
}
// node_modules/@firebase/app-check/dist/esm/index.esm.js
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var APP_CHECK_STATES = /* @__PURE__ */ new Map();
var DEFAULT_STATE = {
	activated: false,
	tokenObservers: []
};
var DEBUG_STATE = {
	initialized: false,
	enabled: false
};
/**
* Gets a reference to the state object.
*/
function getStateReference(app) {
	return APP_CHECK_STATES.get(app) || { ...DEFAULT_STATE };
}
/**
* Set once on initialization. The map should hold the same reference to the
* same object until this entry is deleted.
*/
function setInitialState(app, state) {
	APP_CHECK_STATES.set(app, state);
	return APP_CHECK_STATES.get(app);
}
function getDebugState() {
	return DEBUG_STATE;
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var BASE_ENDPOINT = "https://content-firebaseappcheck.googleapis.com/v1";
var EXCHANGE_DEBUG_TOKEN_METHOD = "exchangeDebugToken";
var TOKEN_REFRESH_TIME = {
	/**
	* This is the first retrial wait after an error. This is currently
	* 30 seconds.
	*/
	RETRIAL_MIN_WAIT: 3e4,
	/**
	* This is the maximum retrial wait, currently 16 minutes.
	*/
	RETRIAL_MAX_WAIT: 96e4
};
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Port from auth proactiverefresh.js
*
*/
var Refresher = class {
	constructor(operation, retryPolicy, getWaitDuration, lowerBound, upperBound) {
		this.operation = operation;
		this.retryPolicy = retryPolicy;
		this.getWaitDuration = getWaitDuration;
		this.lowerBound = lowerBound;
		this.upperBound = upperBound;
		this.pending = null;
		this.nextErrorWaitInterval = lowerBound;
		if (lowerBound > upperBound) throw new Error("Proactive refresh lower bound greater than upper bound!");
	}
	start() {
		this.nextErrorWaitInterval = this.lowerBound;
		this.process(true).catch(() => {});
	}
	stop() {
		if (this.pending) {
			this.pending.reject("cancelled");
			this.pending = null;
		}
	}
	isRunning() {
		return !!this.pending;
	}
	async process(hasSucceeded) {
		this.stop();
		try {
			this.pending = new Deferred();
			this.pending.promise.catch((_e) => {});
			await sleep(this.getNextRun(hasSucceeded));
			this.pending.resolve();
			await this.pending.promise;
			this.pending = new Deferred();
			this.pending.promise.catch((_e) => {});
			await this.operation();
			this.pending.resolve();
			await this.pending.promise;
			this.process(true).catch(() => {});
		} catch (error) {
			if (this.retryPolicy(error)) this.process(false).catch(() => {});
			else this.stop();
		}
	}
	getNextRun(hasSucceeded) {
		if (hasSucceeded) {
			this.nextErrorWaitInterval = this.lowerBound;
			return this.getWaitDuration();
		} else {
			const currentErrorWaitInterval = this.nextErrorWaitInterval;
			this.nextErrorWaitInterval *= 2;
			if (this.nextErrorWaitInterval > this.upperBound) this.nextErrorWaitInterval = this.upperBound;
			return currentErrorWaitInterval;
		}
	}
};
function sleep(ms) {
	return new Promise((resolve) => {
		setTimeout(resolve, ms);
	});
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ERROR_FACTORY = new ErrorFactory("appCheck", "AppCheck", {
	["already-initialized"]: "You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.",
	["use-before-activation"]: "App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.",
	["fetch-network-error"]: "Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.",
	["fetch-parse-error"]: "Fetch client could not parse response. Original error: {$originalErrorMessage}.",
	["fetch-status-error"]: "Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.",
	["storage-open"]: "Error thrown when opening storage. Original error: {$originalErrorMessage}.",
	["storage-get"]: "Error thrown when reading from storage. Original error: {$originalErrorMessage}.",
	["storage-set"]: "Error thrown when writing to storage. Original error: {$originalErrorMessage}.",
	["recaptcha-error"]: "ReCAPTCHA error.",
	["initial-throttle"]: `{$httpStatus} error. Attempts allowed again after {$time}`,
	["throttled"]: `Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}`
});
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ensureActivated(app) {
	if (!getStateReference(app).activated) throw ERROR_FACTORY.create("use-before-activation", { appName: app.name });
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function exchangeToken({ url, body }, heartbeatServiceProvider) {
	const headers = { "Content-Type": "application/json" };
	const heartbeatService = heartbeatServiceProvider.getImmediate({ optional: true });
	if (heartbeatService) {
		const heartbeatsHeader = await heartbeatService.getHeartbeatsHeader();
		if (heartbeatsHeader) headers["X-Firebase-Client"] = heartbeatsHeader;
	}
	const options = {
		method: "POST",
		body: JSON.stringify(body),
		headers
	};
	let response;
	try {
		response = await fetch(url, options);
	} catch (originalError) {
		throw ERROR_FACTORY.create("fetch-network-error", { originalErrorMessage: originalError?.message });
	}
	if (response.status !== 200) throw ERROR_FACTORY.create("fetch-status-error", { httpStatus: response.status });
	let responseBody;
	try {
		responseBody = await response.json();
	} catch (originalError) {
		throw ERROR_FACTORY.create("fetch-parse-error", { originalErrorMessage: originalError?.message });
	}
	const match = responseBody.ttl.match(/^([\d.]+)(s)$/);
	if (!match || !match[2] || isNaN(Number(match[1]))) throw ERROR_FACTORY.create("fetch-parse-error", { originalErrorMessage: `ttl field (timeToLive) is not in standard Protobuf Duration format: ${responseBody.ttl}` });
	const timeToLiveAsNumber = Number(match[1]) * 1e3;
	const now = Date.now();
	return {
		token: responseBody.token,
		expireTimeMillis: now + timeToLiveAsNumber,
		issuedAtTimeMillis: now
	};
}
function getExchangeDebugTokenRequest(app, debugToken) {
	const { projectId, appId, apiKey } = app.options;
	return {
		url: `${BASE_ENDPOINT}/projects/${projectId}/apps/${appId}:${EXCHANGE_DEBUG_TOKEN_METHOD}?key=${apiKey}`,
		body: { debug_token: debugToken }
	};
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var DB_NAME = "firebase-app-check-database";
var DB_VERSION = 1;
var STORE_NAME = "firebase-app-check-store";
var DEBUG_TOKEN_KEY = "debug-token";
var dbPromise = null;
function getDBPromise() {
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve, reject) => {
		try {
			const request = indexedDB.open(DB_NAME, DB_VERSION);
			request.onsuccess = (event) => {
				resolve(event.target.result);
			};
			request.onerror = (event) => {
				reject(ERROR_FACTORY.create("storage-open", { originalErrorMessage: event.target.error?.message }));
			};
			request.onupgradeneeded = (event) => {
				const db = event.target.result;
				switch (event.oldVersion) {
					case 0: db.createObjectStore(STORE_NAME, { keyPath: "compositeKey" });
				}
			};
		} catch (e) {
			reject(ERROR_FACTORY.create("storage-open", { originalErrorMessage: e?.message }));
		}
	});
	return dbPromise;
}
function readTokenFromIndexedDB(app) {
	return read(computeKey(app));
}
function writeTokenToIndexedDB(app, token) {
	return write(computeKey(app), token);
}
function writeDebugTokenToIndexedDB(token) {
	return write(DEBUG_TOKEN_KEY, token);
}
function readDebugTokenFromIndexedDB() {
	return read(DEBUG_TOKEN_KEY);
}
async function write(key, value) {
	const transaction = (await getDBPromise()).transaction(STORE_NAME, "readwrite");
	const request = transaction.objectStore(STORE_NAME).put({
		compositeKey: key,
		value
	});
	return new Promise((resolve, reject) => {
		request.onsuccess = (_event) => {
			resolve();
		};
		transaction.onerror = (event) => {
			reject(ERROR_FACTORY.create("storage-set", { originalErrorMessage: event.target.error?.message }));
		};
	});
}
async function read(key) {
	const transaction = (await getDBPromise()).transaction(STORE_NAME, "readonly");
	const request = transaction.objectStore(STORE_NAME).get(key);
	return new Promise((resolve, reject) => {
		request.onsuccess = (event) => {
			const result = event.target.result;
			if (result) resolve(result.value);
			else resolve(void 0);
		};
		transaction.onerror = (event) => {
			reject(ERROR_FACTORY.create("storage-get", { originalErrorMessage: event.target.error?.message }));
		};
	});
}
function computeKey(app) {
	return `${app.options.appId}-${app.name}`;
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var logger = new Logger("@firebase/app-check");
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Always resolves. In case of an error reading from indexeddb, resolve with undefined
*/
async function readTokenFromStorage(app) {
	if (isIndexedDBAvailable()) {
		let token = void 0;
		try {
			token = await readTokenFromIndexedDB(app);
		} catch (e) {
			logger.warn(`Failed to read token from IndexedDB. Error: ${e}`);
		}
		return token;
	}
}
/**
* Always resolves. In case of an error writing to indexeddb, print a warning and resolve the promise
*/
function writeTokenToStorage(app, token) {
	if (isIndexedDBAvailable()) return writeTokenToIndexedDB(app, token).catch((e) => {
		logger.warn(`Failed to write token to IndexedDB. Error: ${e}`);
	});
	return Promise.resolve();
}
async function readOrCreateDebugTokenFromStorage(app) {
	/**
	* Theoretically race condition can happen if we read, then write in 2 separate transactions.
	* But it won't happen here, because this function will be called exactly once.
	*/
	let existingDebugToken = void 0;
	try {
		existingDebugToken = await readDebugTokenFromIndexedDB();
	} catch (_e) {}
	if (!existingDebugToken) {
		const newToken = crypto.randomUUID();
		let message = `To use this token for app debugging, register it with your project.\n\nFirebase App Check debug token: ${newToken}\n\n`;
		const appId = app?.options.appId;
		const projectId = app?.options.projectId;
		if (projectId && appId) message += `You can do so in the Firebase Console:\nhttps://console.firebase.google.com/project/${projectId}/appcheck/apps?selectedAppId=${appId}\n\nOr using the Firebase CLI:\nfirebase appcheck:debugtokens:create ${newToken} --project ${projectId} --app ${appId}\n\n`;
		else message += `You will need to add it to your app's App Check settings in the Firebase Console for it to work.\n\n`;
		message += "Note: To keep your project secure, please revoke and delete this token using the\nFirebase Console or the CLI (`firebase appcheck:debugtokens:delete`) when you finish debugging.\n\nWarning: This debug token is a secret and should not be shared or uploaded to source code.\n\nDebug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider\nFirebase CLI install instructions: https://firebase.google.com/docs/cli\n";
		console.log(message);
		writeDebugTokenToIndexedDB(newToken).catch((e) => logger.warn(`Failed to persist debug token to IndexedDB. Error: ${e}`));
		return newToken;
	} else return existingDebugToken;
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function isDebugMode() {
	return getDebugState().enabled;
}
async function getDebugToken() {
	const state = getDebugState();
	if (state.enabled && state.token) return state.token.promise;
	else throw Error(`
            Can't get debug token in production mode.
        `);
}
function initializeDebugMode(app) {
	const globals = getGlobal();
	const debugState = getDebugState();
	debugState.initialized = true;
	if (typeof globals.FIREBASE_APPCHECK_DEBUG_TOKEN !== "string" && globals.FIREBASE_APPCHECK_DEBUG_TOKEN !== true) return;
	debugState.enabled = true;
	const deferredToken = new Deferred();
	debugState.token = deferredToken;
	if (typeof globals.FIREBASE_APPCHECK_DEBUG_TOKEN === "string") deferredToken.resolve(globals.FIREBASE_APPCHECK_DEBUG_TOKEN);
	else deferredToken.resolve(readOrCreateDebugTokenFromStorage(app));
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var defaultTokenErrorData = { error: "UNKNOWN_ERROR" };
/**
* Stringify and base64 encode token error data.
*
* @param tokenError Error data, currently hardcoded.
*/
function formatDummyToken(tokenErrorData) {
	return base64.encodeString(JSON.stringify(tokenErrorData), false);
}
/**
* This function always resolves.
* The result will contain an error field if there is any error.
* In case there is an error, the token field in the result will be populated with a dummy value
*/
async function getToken$2(appCheck, forceRefresh = false, shouldLogErrors = false) {
	const app = appCheck.app;
	ensureActivated(app);
	const state = getStateReference(app);
	/**
	* First check if there is a token in memory from a previous `getToken()` call.
	*/
	let token = state.token;
	let error = void 0;
	/**
	* If an invalid token was found in memory, clear token from
	* memory and unset the local variable `token`.
	*/
	if (token && !isValid(token)) {
		state.token = void 0;
		token = void 0;
	}
	/**
	* If there is no valid token in memory, try to load token from indexedDB.
	*/
	if (!token) {
		const cachedToken = await state.cachedTokenPromise;
		if (cachedToken) {
			if (isValid(cachedToken)) token = cachedToken;
			else await writeTokenToStorage(app, void 0);
		}
	}
	if (!forceRefresh && token && isValid(token)) return { token: token.token };
	let shouldCallListeners = false;
	/**
	* DEBUG MODE
	* If debug mode is set, and there is no cached token, fetch a new App
	* Check token using the debug token, and return it directly.
	*/
	if (isDebugMode()) try {
		const debugToken = await getDebugToken();
		if (!state.exchangeTokenPromise) {
			state.exchangeTokenPromise = exchangeToken(getExchangeDebugTokenRequest(app, debugToken), appCheck.heartbeatServiceProvider).finally(() => {
				state.exchangeTokenPromise = void 0;
			});
			shouldCallListeners = true;
		}
		const tokenFromDebugExchange = await state.exchangeTokenPromise;
		await writeTokenToStorage(app, tokenFromDebugExchange);
		state.token = tokenFromDebugExchange;
		return { token: tokenFromDebugExchange.token };
	} catch (e) {
		if (e.code === `appCheck/throttled` || e.code === `appCheck/initial-throttle`) logger.warn(e.message);
		else if (shouldLogErrors) logger.error(e);
		return makeDummyTokenResult(e);
	}
	/**
	* There are no valid tokens in memory or indexedDB and we are not in
	* debug mode.
	* Request a new token from the exchange endpoint.
	*/
	try {
		if (!state.exchangeTokenPromise) {
			state.exchangeTokenPromise = state.provider.getToken().finally(() => {
				state.exchangeTokenPromise = void 0;
			});
			shouldCallListeners = true;
		}
		token = await getStateReference(app).exchangeTokenPromise;
	} catch (e) {
		if (e.code === `appCheck/throttled` || e.code === `appCheck/initial-throttle`) logger.warn(e.message);
		else if (shouldLogErrors) logger.error(e);
		error = e;
	}
	let interopTokenResult;
	if (!token) interopTokenResult = makeDummyTokenResult(error);
	else if (error) {
		if (isValid(token)) interopTokenResult = {
			token: token.token,
			internalError: error
		};
		else interopTokenResult = makeDummyTokenResult(error);
	} else {
		interopTokenResult = { token: token.token };
		state.token = token;
		await writeTokenToStorage(app, token);
	}
	if (shouldCallListeners) notifyTokenListeners(app, interopTokenResult);
	return interopTokenResult;
}
/**
* Internal API for limited use tokens. Skips all FAC state and simply calls
* the underlying provider.
*/
async function getLimitedUseToken$1(appCheck) {
	const app = appCheck.app;
	ensureActivated(app);
	const { provider } = getStateReference(app);
	if (isDebugMode()) {
		const request = getExchangeDebugTokenRequest(app, await getDebugToken());
		request.body["limited_use"] = true;
		const { token } = await exchangeToken(request, appCheck.heartbeatServiceProvider);
		return { token };
	} else {
		const { token } = await provider.getToken(true);
		return { token };
	}
}
function addTokenListener(appCheck, type, listener, onError) {
	const { app } = appCheck;
	const state = getStateReference(app);
	const tokenObserver = {
		next: listener,
		error: onError,
		type
	};
	state.tokenObservers = [...state.tokenObservers, tokenObserver];
	if (state.token && isValid(state.token)) {
		const validToken = state.token;
		Promise.resolve().then(() => {
			listener({ token: validToken.token });
			initTokenRefresher(appCheck);
		}).catch(() => {});
	}
	/**
	* Wait for any cached token promise to resolve before starting the token
	* refresher. The refresher checks to see if there is an existing token
	* in state and calls the exchange endpoint if not. We should first let the
	* IndexedDB check have a chance to populate state if it can.
	*
	* Listener call isn't needed here because cachedTokenPromise will call any
	* listeners that exist when it resolves.
	*/
	state.cachedTokenPromise.then(() => initTokenRefresher(appCheck));
}
function removeTokenListener(app, listener) {
	const state = getStateReference(app);
	const newObservers = state.tokenObservers.filter((tokenObserver) => tokenObserver.next !== listener);
	if (newObservers.length === 0 && state.tokenRefresher && state.tokenRefresher.isRunning()) state.tokenRefresher.stop();
	state.tokenObservers = newObservers;
}
/**
* Logic to create and start refresher as needed.
*/
function initTokenRefresher(appCheck) {
	const { app } = appCheck;
	const state = getStateReference(app);
	let refresher = state.tokenRefresher;
	if (!refresher) {
		refresher = createTokenRefresher(appCheck);
		state.tokenRefresher = refresher;
	}
	if (!refresher.isRunning() && state.isTokenAutoRefreshEnabled) refresher.start();
}
function createTokenRefresher(appCheck) {
	const { app } = appCheck;
	return new Refresher(async () => {
		const state = getStateReference(app);
		let result;
		if (!state.token) result = await getToken$2(appCheck);
		else result = await getToken$2(appCheck, true);
		/**
		* getToken() always resolves. In case the result has an error field defined, it means
		* the operation failed, and we should retry.
		*/
		if (result.error) throw result.error;
		/**
		* A special `internalError` field reflects that there was an error
		* getting a new token from the exchange endpoint, but there's still a
		* previous token that's valid for now and this should be passed to 2P/3P
		* requests for a token. But we want this callback (`this.operation` in
		* `Refresher`) to throw in order to kick off the Refresher's retry
		* backoff. (Setting `hasSucceeded` to false.)
		*/
		if (result.internalError) throw result.internalError;
	}, () => {
		return true;
	}, () => {
		const state = getStateReference(app);
		if (state.token) {
			let nextRefreshTimeMillis = state.token.issuedAtTimeMillis + (state.token.expireTimeMillis - state.token.issuedAtTimeMillis) * .5 + 3e5;
			const latestAllowableRefresh = state.token.expireTimeMillis - 3e5;
			nextRefreshTimeMillis = Math.min(nextRefreshTimeMillis, latestAllowableRefresh);
			return Math.max(0, nextRefreshTimeMillis - Date.now());
		} else return 0;
	}, TOKEN_REFRESH_TIME.RETRIAL_MIN_WAIT, TOKEN_REFRESH_TIME.RETRIAL_MAX_WAIT);
}
function notifyTokenListeners(app, token) {
	const observers = getStateReference(app).tokenObservers;
	for (const observer of observers) try {
		if (observer.type === "EXTERNAL" && token.error != null) observer.error(token.error);
		else observer.next(token);
	} catch (e) {}
}
function isValid(token) {
	return token.expireTimeMillis - Date.now() > 0;
}
function makeDummyTokenResult(error) {
	return {
		token: formatDummyToken(defaultTokenErrorData),
		error
	};
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* AppCheck Service class.
*/
var AppCheckService = class {
	constructor(app, heartbeatServiceProvider) {
		this.app = app;
		this.heartbeatServiceProvider = heartbeatServiceProvider;
	}
	_delete() {
		const { tokenObservers } = getStateReference(this.app);
		for (const tokenObserver of tokenObservers) removeTokenListener(this.app, tokenObserver.next);
		return Promise.resolve();
	}
};
function factory(app, heartbeatServiceProvider) {
	return new AppCheckService(app, heartbeatServiceProvider);
}
function internalFactory(appCheck) {
	return {
		getToken: (forceRefresh) => getToken$2(appCheck, forceRefresh),
		getLimitedUseToken: () => getLimitedUseToken$1(appCheck),
		addTokenListener: (listener) => addTokenListener(appCheck, "INTERNAL", listener),
		removeTokenListener: (listener) => removeTokenListener(appCheck.app, listener)
	};
}
var name = "@firebase/app-check";
var version = "0.13.2";
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Activate App Check for the given app. Can be called only once per app.
* @param app - the {@link @firebase/app#FirebaseApp} to activate App Check for
* @param options - App Check initialization options
* @public
*/
function initializeAppCheck$1(app = getApp(), options) {
	app = getModularInstance(app);
	const provider = _getProvider(app, "app-check");
	if (!getDebugState().initialized) initializeDebugMode(app);
	if (isDebugMode()) getDebugToken().then((token) => {
		console.log(`Firebase App Check debug token: ${token}`);
	});
	if (provider.isInitialized()) {
		const existingInstance = provider.getImmediate();
		const initialOptions = provider.getOptions();
		if (initialOptions && !!initialOptions.isTokenAutoRefreshEnabled === !!options.isTokenAutoRefreshEnabled && initialOptions.provider?.isEqual(options.provider)) return existingInstance;
		else throw ERROR_FACTORY.create("already-initialized", { appName: app.name });
	}
	const appCheck = provider.initialize({ options });
	_activate(app, options.provider, options.isTokenAutoRefreshEnabled);
	if (getStateReference(app).isTokenAutoRefreshEnabled) addTokenListener(appCheck, "INTERNAL", () => {});
	return appCheck;
}
/**
* Activate App Check
* @param app - Firebase app to activate App Check for.
* @param provider - reCAPTCHA v3 provider or
* custom token provider.
* @param isTokenAutoRefreshEnabled - If true, the SDK automatically
* refreshes App Check tokens as needed. If undefined, defaults to the
* value of `app.automaticDataCollectionEnabled`, which defaults to
* false and can be set in the app config.
*/
function _activate(app, provider, isTokenAutoRefreshEnabled = false) {
	const state = setInitialState(app, { ...DEFAULT_STATE });
	state.activated = true;
	state.provider = provider;
	state.cachedTokenPromise = readTokenFromStorage(app).then((cachedToken) => {
		if (cachedToken && isValid(cachedToken)) {
			state.token = cachedToken;
			notifyTokenListeners(app, { token: cachedToken.token });
		}
		return cachedToken;
	});
	state.isTokenAutoRefreshEnabled = isTokenAutoRefreshEnabled && app.automaticDataCollectionEnabled;
	if (!app.automaticDataCollectionEnabled && isTokenAutoRefreshEnabled) logger.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh.");
	state.provider.initialize(app);
}
/**
* Set whether App Check will automatically refresh tokens as needed.
*
* @param appCheckInstance - The App Check service instance.
* @param isTokenAutoRefreshEnabled - If true, the SDK automatically
* refreshes App Check tokens as needed. This overrides any value set
* during `initializeAppCheck()`.
* @public
*/
function setTokenAutoRefreshEnabled$1(appCheckInstance, isTokenAutoRefreshEnabled) {
	const app = appCheckInstance.app;
	const state = getStateReference(app);
	if (state.tokenRefresher) {
		if (isTokenAutoRefreshEnabled === true) state.tokenRefresher.start();
		else state.tokenRefresher.stop();
	}
	state.isTokenAutoRefreshEnabled = isTokenAutoRefreshEnabled;
}
/**
* Get the current App Check token. If `forceRefresh` is false, this function first
* checks for a valid token in memory, then local persistence (IndexedDB).
* If not found, or if `forceRefresh` is true, it makes a request to the
* App Check endpoint for a fresh token. That request attaches
* to the most recent in-flight request if one is present.
*
* @param appCheckInstance - The App Check service instance.
* @param forceRefresh - If true, will always try to fetch a fresh token.
* If false, will use a cached token if found in storage.
* @public
*/
async function getToken$3(appCheckInstance, forceRefresh) {
	const result = await getToken$2(appCheckInstance, forceRefresh);
	if (result.error) throw result.error;
	if (result.internalError) throw result.internalError;
	return { token: result.token };
}
/**
* Requests a Firebase App Check token. This method should be used
* only if you need to authorize requests to a non-Firebase backend.
*
* Returns limited-use tokens that are intended for use with your
* non-Firebase backend endpoints that are protected with
* <a href="https://firebase.google.com/docs/app-check/custom-resource-backend#replay-protection">
* Replay Protection</a>. This method
* does not affect the token generation behavior of the
* #getAppCheckToken() method.
*
* @param appCheckInstance - The App Check service instance.
* @returns The limited use token.
* @public
*/
function getLimitedUseToken$2(appCheckInstance) {
	return getLimitedUseToken$1(appCheckInstance);
}
/**
* Wraps `addTokenListener`/`removeTokenListener` methods in an `Observer`
* pattern for public use.
*/
function onTokenChanged$1(appCheckInstance, onNextOrObserver, onError, onCompletion) {
	let nextFn = () => {};
	let errorFn = () => {};
	if (onNextOrObserver.next != null) nextFn = onNextOrObserver.next.bind(onNextOrObserver);
	else nextFn = onNextOrObserver;
	if (onNextOrObserver.error != null) errorFn = onNextOrObserver.error.bind(onNextOrObserver);
	else if (onError) errorFn = onError;
	addTokenListener(appCheckInstance, "EXTERNAL", nextFn, errorFn);
	return () => removeTokenListener(appCheckInstance.app, nextFn);
}
/**
* The Firebase App Check Web SDK.
*
* @remarks
* Firebase App Check does not work in a Node.js environment using `ReCaptchaV3Provider` or
* `ReCaptchaEnterpriseProvider`, but can be used in Node.js if you use
* `CustomProvider` and write your own attestation method.
*
* @packageDocumentation
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var APP_CHECK_NAME = "app-check";
var APP_CHECK_NAME_INTERNAL = "app-check-internal";
function registerAppCheck() {
	_registerComponent(new Component(APP_CHECK_NAME, (container) => {
		return factory(container.getProvider("app").getImmediate(), container.getProvider("heartbeat"));
	}, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((container, _identifier, _appcheckService) => {
		container.getProvider(APP_CHECK_NAME_INTERNAL).initialize();
	}));
	_registerComponent(new Component(APP_CHECK_NAME_INTERNAL, (container) => {
		return internalFactory(container.getProvider("app-check").getImmediate());
	}, "PUBLIC").setInstantiationMode("EXPLICIT"));
	registerVersion(name, version);
}
registerAppCheck();
// node_modules/@angular/fire/fesm2022/angular-fire-app-check.mjs
var APP_CHECK_PROVIDER_NAME = "app-check";
var AppCheck = class {
	constructor(appCheck) {
		return appCheck;
	}
};
var AppCheckInstances = class {
	constructor() {
		return ɵgetAllInstancesOf(APP_CHECK_PROVIDER_NAME);
	}
};
timer(0, 300).pipe(concatMap(() => from(ɵgetAllInstancesOf(APP_CHECK_PROVIDER_NAME))), distinct());
var PROVIDED_APP_CHECK_INSTANCES = new InjectionToken("angularfire2.app-check-instances");
new InjectionToken("angularfire2.app-check-on-server", {
	providedIn: "root",
	factory: () => false
});
function defaultAppCheckInstanceFactory(provided, defaultApp) {
	const providedAppChecks = provided?.filter((appCheck) => !!appCheck);
	const defaultAppCheck = ɵgetDefaultInstanceOf(APP_CHECK_PROVIDER_NAME, providedAppChecks, defaultApp);
	return defaultAppCheck && new AppCheck(defaultAppCheck);
}
typeof window !== "undefined" && [
	"localhost",
	"0.0.0.0",
	"127.0.0.1"
].includes(window.location.hostname);
var APP_CHECK_INSTANCES_PROVIDER = {
	provide: AppCheckInstances,
	deps: [[new Optional(), PROVIDED_APP_CHECK_INSTANCES]]
};
var DEFAULT_APP_CHECK_INSTANCE_PROVIDER = {
	provide: AppCheck,
	useFactory: defaultAppCheckInstanceFactory,
	deps: [
		[new Optional(), PROVIDED_APP_CHECK_INSTANCES],
		FirebaseApp,
		PLATFORM_ID
	]
};
var AppCheckModule = class AppCheckModule {
	constructor() {
		registerVersion("angularfire", VERSION.full, "app-check");
	}
	static ɵfac = function AppCheckModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AppCheckModule)();
	};
	static ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: AppCheckModule });
	static ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ providers: [DEFAULT_APP_CHECK_INSTANCE_PROVIDER, APP_CHECK_INSTANCES_PROVIDER] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppCheckModule, [{
		type: NgModule,
		args: [{ providers: [DEFAULT_APP_CHECK_INSTANCE_PROVIDER, APP_CHECK_INSTANCES_PROVIDER] }]
	}], () => [], null);
})();
ɵzoneWrap(getLimitedUseToken$2, true, 2);
ɵzoneWrap(getToken$3, true);
ɵzoneWrap(initializeAppCheck$1, true);
ɵzoneWrap(onTokenChanged$1, false, 1, true);
ɵzoneWrap(setTokenAutoRefreshEnabled$1, true);
// node_modules/rxfire/auth/index.esm.js
/**
* @license
* Copyright 2018 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Create an observable of authentication state. The observer is only
* triggered on sign-in or sign-out.
* @param auth firebase.auth.Auth
*/
function authState$1(auth) {
	return new Observable(function(subscriber) {
		return { unsubscribe: onAuthStateChanged$1(auth, subscriber.next.bind(subscriber), subscriber.error.bind(subscriber), subscriber.complete.bind(subscriber)) };
	});
}
/**
* Create an observable of user state. The observer is triggered for sign-in,
* sign-out, and token refresh events
* @param auth firebase.auth.Auth
*/
function user$1(auth) {
	return new Observable(function(subscriber) {
		return { unsubscribe: onIdTokenChanged$1(auth, subscriber.next.bind(subscriber), subscriber.error.bind(subscriber), subscriber.complete.bind(subscriber)) };
	});
}
/**
* Create an observable of idToken state. The observer is triggered for sign-in,
* sign-out, and token refresh events
* @param auth firebase.auth.Auth
*/
function idToken$1(auth) {
	return user$1(auth).pipe(switchMap(function(user) {
		return user ? from(getIdToken$1(user)) : of(null);
	}));
}
// node_modules/@angular/fire/fesm2022/angular-fire-auth.mjs
var AUTH_PROVIDER_NAME = "auth";
var Auth = class {
	constructor(auth) {
		return auth;
	}
};
var AuthInstances = class {
	constructor() {
		return ɵgetAllInstancesOf(AUTH_PROVIDER_NAME);
	}
};
timer(0, 300).pipe(concatMap(() => from(ɵgetAllInstancesOf(AUTH_PROVIDER_NAME))), distinct());
var PROVIDED_AUTH_INSTANCES = new InjectionToken("angularfire2.auth-instances");
function defaultAuthInstanceFactory(provided, defaultApp) {
	const defaultAuth = ɵgetDefaultInstanceOf(AUTH_PROVIDER_NAME, provided, defaultApp);
	return defaultAuth && new Auth(defaultAuth);
}
var AUTH_INSTANCES_PROVIDER = {
	provide: AuthInstances,
	deps: [[new Optional(), PROVIDED_AUTH_INSTANCES]]
};
var DEFAULT_AUTH_INSTANCE_PROVIDER = {
	provide: Auth,
	useFactory: defaultAuthInstanceFactory,
	deps: [[new Optional(), PROVIDED_AUTH_INSTANCES], FirebaseApp]
};
var AuthModule = class AuthModule {
	constructor() {
		registerVersion("angularfire", VERSION.full, "auth");
	}
	static ɵfac = function AuthModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AuthModule)();
	};
	static ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: AuthModule });
	static ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ providers: [DEFAULT_AUTH_INSTANCE_PROVIDER, AUTH_INSTANCES_PROVIDER] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthModule, [{
		type: NgModule,
		args: [{ providers: [DEFAULT_AUTH_INSTANCE_PROVIDER, AUTH_INSTANCES_PROVIDER] }]
	}], () => [], null);
})();
ɵzoneWrap(authState$1, true);
ɵzoneWrap(idToken$1, true);
ɵzoneWrap(user$1, true);
ɵzoneWrap(applyActionCode$2, true);
ɵzoneWrap(beforeAuthStateChanged$1, false);
ɵzoneWrap(checkActionCode$1, true);
ɵzoneWrap(confirmPasswordReset$1, true, 2);
ɵzoneWrap(connectAuthEmulator$1, true);
ɵzoneWrap(createUserWithEmailAndPassword$1, true, 2);
ɵzoneWrap(deleteUser$1, true, 2);
ɵzoneWrap(fetchSignInMethodsForEmail$1, true, 2);
ɵzoneWrap(getAdditionalUserInfo$1, true, 2);
ɵzoneWrap(getAuth$1, true);
ɵzoneWrap(getIdToken$1, true);
ɵzoneWrap(getIdTokenResult$1, true);
ɵzoneWrap(getMultiFactorResolver$1, true);
ɵzoneWrap(getRedirectResult$1, true);
ɵzoneWrap(initializeAuth$1, true);
ɵzoneWrap(initializeRecaptchaConfig$1, true);
ɵzoneWrap(isSignInWithEmailLink$1, true);
ɵzoneWrap(linkWithCredential$1, true, 2);
ɵzoneWrap(linkWithPhoneNumber$2, true, 2);
ɵzoneWrap(linkWithPopup$1, true, 2);
ɵzoneWrap(linkWithRedirect$1, true, 2);
ɵzoneWrap(onAuthStateChanged$1, true, void 0, true);
ɵzoneWrap(onIdTokenChanged$1, true, void 0, true);
ɵzoneWrap(parseActionCodeURL$1, true);
ɵzoneWrap(reauthenticateWithCredential$1, true, 2);
ɵzoneWrap(reauthenticateWithPhoneNumber$1, true, 2);
ɵzoneWrap(reauthenticateWithPopup$1, true, 2);
ɵzoneWrap(reauthenticateWithRedirect$1, true, 2);
ɵzoneWrap(reload$1, true, 2);
ɵzoneWrap(revokeAccessToken$1, true, 2);
ɵzoneWrap(sendEmailVerification$2, true, 2);
ɵzoneWrap(sendPasswordResetEmail$2, true, 2);
ɵzoneWrap(sendSignInLinkToEmail$2, true, 2);
ɵzoneWrap(setPersistence$1, true);
ɵzoneWrap(signInAnonymously$1, true, 2);
ɵzoneWrap(signInWithCredential$1, true, 2);
ɵzoneWrap(signInWithCustomToken$2, true, 2);
ɵzoneWrap(signInWithEmailAndPassword$1, true, 2);
ɵzoneWrap(signInWithEmailLink$2, true, 2);
ɵzoneWrap(signInWithPhoneNumber$2, true, 2);
ɵzoneWrap(signInWithPopup$1, true, 2);
ɵzoneWrap(signInWithRedirect$1, true, 2);
ɵzoneWrap(signOut$1, true, 2);
ɵzoneWrap(unlink$1, true, 2);
ɵzoneWrap(updateCurrentUser$1, true, 2);
ɵzoneWrap(updateEmail$1, true, 2);
ɵzoneWrap(updatePassword$1, true, 2);
ɵzoneWrap(updatePhoneNumber$1, true, 2);
ɵzoneWrap(updateProfile$2, true, 2);
ɵzoneWrap(useDeviceLanguage$1, true, 2);
ɵzoneWrap(validatePassword$1, true, 2);
ɵzoneWrap(verifyBeforeUpdateEmail$1, true, 2);
ɵzoneWrap(verifyPasswordResetCode$1, true, 2);
// node_modules/rxfire/firestore/index.esm.js
/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function __spreadArray(to, from, pack) {
	if (pack || arguments.length === 2) {
		for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
			if (!ar) ar = Array.prototype.slice.call(from, 0, i);
			ar[i] = from[i];
		}
	}
	return to.concat(ar || Array.prototype.slice.call(from));
}
/**
* @license
* Copyright 2018 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var DEFAULT_OPTIONS = { includeMetadataChanges: false };
function fromRef$1(ref, options) {
	if (options === void 0) options = DEFAULT_OPTIONS;
	return new Observable(function(subscriber) {
		return { unsubscribe: onSnapshot$1(ref, options, {
			next: subscriber.next.bind(subscriber),
			error: subscriber.error.bind(subscriber),
			complete: subscriber.complete.bind(subscriber)
		}) };
	});
}
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function doc$1(ref) {
	return fromRef$1(ref, { includeMetadataChanges: true });
}
/**
* Returns a stream of a document, mapped to its data payload and optionally the document ID
* @param query
* @param options
*/
function docData$1(ref, options) {
	if (options === void 0) options = {};
	return doc$1(ref).pipe(map(function(snap) {
		return snapToData$1(snap, options);
	}));
}
function snapToData$1(snapshot, options) {
	var _a;
	if (options === void 0) options = {};
	var data = snapshot.data(options);
	if (!snapshot.exists() || typeof data !== "object" || data === null || !options.idField) return data;
	Object.assign(data, (_a = {}, _a[options.idField] = snapshot.id, _a));
	return data;
}
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ALL_EVENTS = [
	"added",
	"modified",
	"removed"
];
/**
* Create an operator that determines if a the stream of document changes
* are specified by the event filter. If the document change type is not
* in specified events array, it will not be emitted.
*/
var filterEvents = function(events) {
	return filter(function(changes) {
		var hasChange = false;
		for (var i = 0; i < changes.length; i++) {
			var change = changes[i];
			if (events && events.indexOf(change.type) >= 0) {
				hasChange = true;
				break;
			}
		}
		return hasChange;
	});
};
/**
* Splice arguments on top of a sliced array, to break top-level ===
* this is useful for change-detection
*/
function sliceAndSplice(original, start, deleteCount) {
	var args = [];
	for (var _i = 3; _i < arguments.length; _i++) args[_i - 3] = arguments[_i];
	var returnArray = original.slice();
	returnArray.splice.apply(returnArray, __spreadArray([start, deleteCount], args, false));
	return returnArray;
}
/**
* Creates a new sorted array from a new change.
* @param combined
* @param change
*/
function processIndividualChange(combined, change) {
	switch (change.type) {
		case "added":
			if (combined[change.newIndex] && Z(combined[change.newIndex].doc.ref, change.doc.ref));
			else return sliceAndSplice(combined, change.newIndex, 0, change);
			break;
		case "modified":
			if (combined[change.oldIndex] == null || Z(combined[change.oldIndex].doc.ref, change.doc.ref)) {
				if (change.oldIndex !== change.newIndex) {
					var copiedArray = combined.slice();
					copiedArray.splice(change.oldIndex, 1);
					copiedArray.splice(change.newIndex, 0, change);
					return copiedArray;
				} else return sliceAndSplice(combined, change.newIndex, 1, change);
			}
			break;
		case "removed": if (combined[change.oldIndex] && Z(combined[change.oldIndex].doc.ref, change.doc.ref)) return sliceAndSplice(combined, change.oldIndex, 1);
	}
	return combined;
}
/**
* Combines the total result set from the current set of changes from an incoming set
* of changes.
* @param current
* @param changes
* @param events
*/
function processDocumentChanges(current, changes, events) {
	if (events === void 0) events = ALL_EVENTS;
	changes.forEach(function(change) {
		if (events.indexOf(change.type) > -1) current = processIndividualChange(current, change);
	});
	return current;
}
/**
* Create an operator that allows you to compare the current emission with
* the prior, even on first emission (where prior is undefined).
*/
var windowwise = function() {
	return pipe(startWith(void 0), pairwise());
};
/**
* Given two snapshots does their metadata match?
* @param a
* @param b
*/
var metaDataEquals = function(a, b) {
	return JSON.stringify(a.metadata) === JSON.stringify(b.metadata);
};
/**
* Create an operator that filters out empty changes. We provide the
* ability to filter on events, which means all changes can be filtered out.
* This creates an empty array and would be incorrect to emit.
*/
var filterEmptyUnlessFirst = function() {
	return pipe(windowwise(), filter(function(_a) {
		var prior = _a[0];
		return _a[1].length > 0 || prior === void 0;
	}), map(function(_a) {
		return _a[1];
	}));
};
/**
* Return a stream of document changes on a query. These results are not in sort order but in
* order of occurence.
* @param query
*/
function collectionChanges$1(query, options) {
	if (options === void 0) options = {};
	return fromRef$1(query, { includeMetadataChanges: true }).pipe(windowwise(), map(function(_a) {
		var priorSnapshot = _a[0], currentSnapshot = _a[1];
		var docChanges = currentSnapshot.docChanges();
		if (priorSnapshot && !metaDataEquals(priorSnapshot, currentSnapshot)) currentSnapshot.docs.forEach(function(currentDocSnapshot, currentIndex) {
			var currentDocChange = docChanges.find(function(c) {
				return Z(c.doc.ref, currentDocSnapshot.ref);
			});
			if (currentDocChange) {
				if (metaDataEquals(currentDocChange.doc, currentDocSnapshot)) return;
			} else {
				var priorDocSnapshot = priorSnapshot === null || priorSnapshot === void 0 ? void 0 : priorSnapshot.docs.find(function(d) {
					return Z(d.ref, currentDocSnapshot.ref);
				});
				if (priorDocSnapshot && metaDataEquals(priorDocSnapshot, currentDocSnapshot)) return;
			}
			docChanges.push({
				oldIndex: currentIndex,
				newIndex: currentIndex,
				type: "modified",
				doc: currentDocSnapshot
			});
		});
		return docChanges;
	}), filterEvents(options.events || ALL_EVENTS), filterEmptyUnlessFirst());
}
/**
* Return a stream of document snapshots on a query. These results are in sort order.
* @param query
*/
function collection$1(query) {
	return fromRef$1(query, { includeMetadataChanges: true }).pipe(map(function(changes) {
		return changes.docs;
	}));
}
/**
* Return a stream of document changes on a query. These results are in sort order.
* @param query
*/
function sortedChanges$1(query, options) {
	if (options === void 0) options = {};
	return collectionChanges$1(query, options).pipe(scan(function(current, changes) {
		return processDocumentChanges(current, changes, options.events);
	}, []), distinctUntilChanged());
}
/**
* Create a stream of changes as they occur it time. This method is similar
* to docChanges() but it collects each event in an array over time.
*/
function auditTrail$1(query, options) {
	if (options === void 0) options = {};
	return collectionChanges$1(query, options).pipe(scan(function(current, action) {
		return __spreadArray(__spreadArray([], current, true), action, true);
	}, []));
}
/**
* Returns a stream of documents mapped to their data payload, and optionally the document ID
* @param query
* @param options
*/
function collectionData$1(query, options) {
	if (options === void 0) options = {};
	return collection$1(query).pipe(map(function(arr) {
		return arr.map(function(snap) {
			return snapToData$1(snap, options);
		});
	}));
}
function collectionCountSnap$1(query) {
	return from(getCountFromServer$1(query));
}
function collectionCount$1(query) {
	return collectionCountSnap$1(query).pipe(map(function(snap) {
		return snap.data().count;
	}));
}
// node_modules/@angular/fire/fesm2022/angular-fire-firestore.mjs
var Firestore = class {
	constructor(firestore) {
		return firestore;
	}
};
var FIRESTORE_PROVIDER_NAME = "firestore";
var FirestoreInstances = class {
	constructor() {
		return ɵgetAllInstancesOf(FIRESTORE_PROVIDER_NAME);
	}
};
var firestoreInstance$ = timer(0, 300).pipe(concatMap(() => from(ɵgetAllInstancesOf(FIRESTORE_PROVIDER_NAME))), distinct());
var PROVIDED_FIRESTORE_INSTANCES = new InjectionToken("angularfire2.firestore-instances");
function defaultFirestoreInstanceFactory(provided, defaultApp) {
	const defaultFirestore = ɵgetDefaultInstanceOf(FIRESTORE_PROVIDER_NAME, provided, defaultApp);
	return defaultFirestore && new Firestore(defaultFirestore);
}
function firestoreInstanceFactory(fn) {
	return (zone, injector) => {
		return new Firestore(zone.runOutsideAngular(() => fn(injector)));
	};
}
var FIRESTORE_INSTANCES_PROVIDER = {
	provide: FirestoreInstances,
	deps: [[new Optional(), PROVIDED_FIRESTORE_INSTANCES]]
};
var DEFAULT_FIRESTORE_INSTANCE_PROVIDER = {
	provide: Firestore,
	useFactory: defaultFirestoreInstanceFactory,
	deps: [[new Optional(), PROVIDED_FIRESTORE_INSTANCES], FirebaseApp]
};
var FirestoreModule = class FirestoreModule {
	constructor() {
		registerVersion("angularfire", VERSION.full, "fst");
	}
	static ɵfac = function FirestoreModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || FirestoreModule)();
	};
	static ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: FirestoreModule });
	static ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ providers: [DEFAULT_FIRESTORE_INSTANCE_PROVIDER, FIRESTORE_INSTANCES_PROVIDER] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FirestoreModule, [{
		type: NgModule,
		args: [{ providers: [DEFAULT_FIRESTORE_INSTANCE_PROVIDER, FIRESTORE_INSTANCES_PROVIDER] }]
	}], () => [], null);
})();
function provideFirestore(fn, ...deps) {
	registerVersion("angularfire", VERSION.full, "fst");
	return makeEnvironmentProviders([
		DEFAULT_FIRESTORE_INSTANCE_PROVIDER,
		FIRESTORE_INSTANCES_PROVIDER,
		{
			provide: PROVIDED_FIRESTORE_INSTANCES,
			useFactory: firestoreInstanceFactory(fn),
			multi: true,
			deps: [
				NgZone,
				Injector,
				ɵAngularFireSchedulers,
				FirebaseApps,
				[new Optional(), AuthInstances],
				[new Optional(), AppCheckInstances],
				...deps
			]
		}
	]);
}
var auditTrail = ɵzoneWrap(auditTrail$1, true);
var collectionSnapshots = ɵzoneWrap(collection$1, true);
var collectionChanges = ɵzoneWrap(collectionChanges$1, true);
var collectionCount = ɵzoneWrap(collectionCount$1, true);
var collectionCountSnap = ɵzoneWrap(collectionCountSnap$1, true);
var collectionData = ɵzoneWrap(collectionData$1, true);
var docSnapshots = ɵzoneWrap(doc$1, true);
var docData = ɵzoneWrap(docData$1, true);
var fromRef = ɵzoneWrap(fromRef$1, true);
var snapToData = ɵzoneWrap(snapToData$1, true);
var sortedChanges = ɵzoneWrap(sortedChanges$1, true);
var addDoc = ɵzoneWrap(addDoc$1, true, 2);
var clearIndexedDbPersistence = ɵzoneWrap(clearIndexedDbPersistence$1, true);
var connectFirestoreEmulator = ɵzoneWrap(connectFirestoreEmulator$1, true);
var deleteAllPersistentCacheIndexes = ɵzoneWrap(deleteAllPersistentCacheIndexes$1, true);
var deleteDoc = ɵzoneWrap(deleteDoc$1, true, 2);
var disableNetwork = ɵzoneWrap(disableNetwork$1, true);
var disablePersistentCacheIndexAutoCreation = ɵzoneWrap(disablePersistentCacheIndexAutoCreation$1, true);
var documentSnapshotFromJSON = ɵzoneWrap(documentSnapshotFromJSON$1, true);
var enableIndexedDbPersistence = ɵzoneWrap(enableIndexedDbPersistence$1, true);
var enableMultiTabIndexedDbPersistence = ɵzoneWrap(enableMultiTabIndexedDbPersistence$1, true);
var enableNetwork = ɵzoneWrap(enableNetwork$1, true);
var enablePersistentCacheIndexAutoCreation = ɵzoneWrap(enablePersistentCacheIndexAutoCreation$1, true);
var getAggregateFromServer = ɵzoneWrap(getAggregateFromServer$1, true);
var getCountFromServer = ɵzoneWrap(getCountFromServer$1, true);
var getDoc = ɵzoneWrap(getDoc$1, true);
var getDocFromCache = ɵzoneWrap(getDocFromCache$1, true);
var getDocFromServer = ɵzoneWrap(getDocFromServer$1, true);
var getDocs = ɵzoneWrap(getDocs$1, true);
var getDocsFromCache = ɵzoneWrap(getDocsFromCache$1, true);
var getDocsFromServer = ɵzoneWrap(getDocsFromServer$1, true);
var getFirestore = ɵzoneWrap(getFirestore$1, true);
var getPersistentCacheIndexManager = ɵzoneWrap(getPersistentCacheIndexManager$1, true);
var initializeFirestore = ɵzoneWrap(initializeFirestore$1, true);
var loadBundle = ɵzoneWrap(loadBundle$1, true);
var namedQuery = ɵzoneWrap(namedQuery$1, true, 2);
var onSnapshot = ɵzoneWrap(onSnapshot$1, true, void 0, true);
var onSnapshotResume = ɵzoneWrap(onSnapshotResume$1, true, void 0, true);
var onSnapshotsInSync = ɵzoneWrap(onSnapshotsInSync$1, true, void 0, true);
var querySnapshotFromJSON = ɵzoneWrap(querySnapshotFromJSON$1, true);
var runTransaction = ɵzoneWrap(runTransaction$1, true);
var setDoc = ɵzoneWrap(setDoc$1, true, 2);
var setIndexConfiguration = ɵzoneWrap(setIndexConfiguration$1, true);
var terminate = ɵzoneWrap(terminate$1, true);
var updateDoc = ɵzoneWrap(updateDoc$1, true, 2);
var waitForPendingWrites = ɵzoneWrap(waitForPendingWrites$1, true);
var writeBatch = ɵzoneWrap(writeBatch$1, true, 2);
export { AbstractUserDataWriter, AggregateField, AggregateQuerySnapshot, BsonObjectId, BsonTimestamp, Bytes, ei as CACHE_SIZE_UNLIMITED, oa as CollectionReference, Decimal128Value, ta as DocumentReference, DocumentSnapshot, FieldPath, FieldValue, Firestore, J as FirestoreError, FirestoreInstances, FirestoreModule, GeoPoint, Int32Value, LoadBundleTask, MaxKey, MinKey, PersistentCacheIndexManager, Query, QueryCompositeFilterConstraint, QueryConstraint, QueryDocumentSnapshot, QueryEndAtConstraint, QueryFieldFilterConstraint, QueryLimitConstraint, QueryOrderByConstraint, QuerySnapshot, QueryStartAtConstraint, RegexValue, SnapshotMetadata, Timestamp, Transaction, VectorValue, WriteBatch, __PRIVATE_AutoId as _AutoId, ByteString as _ByteString, DatabaseId as _DatabaseId, DocumentKey as _DocumentKey, __PRIVATE_EmptyAppCheckTokenProvider as _EmptyAppCheckTokenProvider, __PRIVATE_EmptyAuthCredentialsProvider as _EmptyAuthCredentialsProvider, Me as _FieldPath, TestingHooks as _TestingHooks, ua as _cast, __PRIVATE_debugAssert as _debugAssert, _internalAggregationQueryToProtoRunAggregationQueryRequest, _internalQueryToProtoQueryTarget, __PRIVATE_isBase64Available as _isBase64Available, __PRIVATE_logWarn as _logWarn, __PRIVATE_validateIsNotUsedTogether as _validateIsNotUsedTogether, addDoc, aggregateFieldEqual, aggregateQuerySnapshotEqual, and, arrayRemove, arrayUnion, auditTrail, average, clearIndexedDbPersistence, collection, collectionChanges, collectionCount, collectionCountSnap, collectionData, collectionGroup, collectionSnapshots, connectFirestoreEmulator, count, deleteAllPersistentCacheIndexes, deleteDoc, deleteField, disableNetwork, disablePersistentCacheIndexAutoCreation, doc, docData, docSnapshots, documentId$1 as documentId, documentSnapshotFromJSON, enableIndexedDbPersistence, enableMultiTabIndexedDbPersistence, enableNetwork, enablePersistentCacheIndexAutoCreation, endAt, endBefore, ha as ensureFirestoreConfigured, executeWrite, firestoreInstance$, fromRef, getAggregateFromServer, getCountFromServer, getDoc, getDocFromCache, getDocFromServer, getDocs, getDocsFromCache, getDocsFromServer, getFirestore, getPersistentCacheIndexManager, increment, initializeFirestore, limit, limitToLast, loadBundle, maximum$1 as maximum, memoryEagerGarbageCollector, memoryLocalCache, memoryLruGarbageCollector, minimum$1 as minimum, namedQuery, onSnapshot, onSnapshotResume, onSnapshotsInSync, or, orderBy, persistentLocalCache, persistentMultipleTabManager, persistentSingleTabManager, provideFirestore, query, queryEqual, querySnapshotFromJSON, Z as refEqual, runTransaction, serverTimestamp, setDoc, setIndexConfiguration, setLogLevel, snapToData, snapshotEqual, sortedChanges, startAfter, startAt, sum, terminate, updateDoc, vector, waitForPendingWrites, where, writeBatch };
