import "./firebase_app.js";
import { C as isScheduler, S as innerFrom, b as observeOn, i as isPlatformServer, v as from, y as subscribeOn } from "./common-DxSYDuLr.js";
import { $ as isDevMode, $l as Subscription, Ac as InjectionToken, Fl as ɵɵinject, Fn as Injectable, Gl as createOperatorSubscriber, Kl as operate, Ml as ɵɵdefineInjector, Pn as Inject, Qn as Optional, Vc as PLATFORM_ID, Wc as PendingTasks, Wi as setClassMetadata, Xc as VERSION$1, Zc as Version, Zl as noop, b as REQUEST_CONTEXT, eu as arrRemove, fl as inject, io as ɵɵdefineNgModule, jc as Injector, jl as ɵɵdefineInjectable, ql as Observable, qn as NgModule, tl as assertInInjectionContext, vc as DestroyRef, vl as makeEnvironmentProviders, wl as runInInjectionContext, xc as EnvironmentInjector, y as REQUEST, zc as NgZone } from "./core-C0HfM10p.js";
import { c as __read, l as __spreadArray, o as __extends } from "./tslib.es6-B7JCRBgO.js";
import { C as setLogLevel$2, S as registerVersion$1, _ as getApp$1, b as initializeServerApp$1, g as deleteApp$1, v as getApps$1, x as onLog$1, y as initializeApp$1 } from "./index.esm-C6GolRad.js";
import { t as concatMap } from "./concatMap-CiarXav0.js";
// node_modules/rxjs/dist/esm5/internal/scheduler/dateTimestampProvider.js
var dateTimestampProvider = {
	now: function() {
		return (dateTimestampProvider.delegate || Date).now();
	},
	delegate: void 0
};
// node_modules/rxjs/dist/esm5/internal/scheduler/Action.js
var Action = function(_super) {
	__extends(Action, _super);
	function Action(scheduler, work) {
		return _super.call(this) || this;
	}
	Action.prototype.schedule = function(state, delay) {
		if (delay === void 0) delay = 0;
		return this;
	};
	return Action;
}(Subscription);
// node_modules/rxjs/dist/esm5/internal/scheduler/intervalProvider.js
var intervalProvider = {
	setInterval: function(handler, timeout) {
		var args = [];
		for (var _i = 2; _i < arguments.length; _i++) args[_i - 2] = arguments[_i];
		var delegate = intervalProvider.delegate;
		if (delegate === null || delegate === void 0 ? void 0 : delegate.setInterval) return delegate.setInterval.apply(delegate, __spreadArray([handler, timeout], __read(args)));
		return setInterval.apply(void 0, __spreadArray([handler, timeout], __read(args)));
	},
	clearInterval: function(handle) {
		var delegate = intervalProvider.delegate;
		return ((delegate === null || delegate === void 0 ? void 0 : delegate.clearInterval) || clearInterval)(handle);
	},
	delegate: void 0
};
// node_modules/rxjs/dist/esm5/internal/scheduler/AsyncAction.js
var AsyncAction = function(_super) {
	__extends(AsyncAction, _super);
	function AsyncAction(scheduler, work) {
		var _this = _super.call(this, scheduler, work) || this;
		_this.scheduler = scheduler;
		_this.work = work;
		_this.pending = false;
		return _this;
	}
	AsyncAction.prototype.schedule = function(state, delay) {
		var _a;
		if (delay === void 0) delay = 0;
		if (this.closed) return this;
		this.state = state;
		var id = this.id;
		var scheduler = this.scheduler;
		if (id != null) this.id = this.recycleAsyncId(scheduler, id, delay);
		this.pending = true;
		this.delay = delay;
		this.id = (_a = this.id) !== null && _a !== void 0 ? _a : this.requestAsyncId(scheduler, this.id, delay);
		return this;
	};
	AsyncAction.prototype.requestAsyncId = function(scheduler, _id, delay) {
		if (delay === void 0) delay = 0;
		return intervalProvider.setInterval(scheduler.flush.bind(scheduler, this), delay);
	};
	AsyncAction.prototype.recycleAsyncId = function(_scheduler, id, delay) {
		if (delay === void 0) delay = 0;
		if (delay != null && this.delay === delay && this.pending === false) return id;
		if (id != null) intervalProvider.clearInterval(id);
	};
	AsyncAction.prototype.execute = function(state, delay) {
		if (this.closed) return /* @__PURE__ */ new Error("executing a cancelled action");
		this.pending = false;
		var error = this._execute(state, delay);
		if (error) return error;
		else if (this.pending === false && this.id != null) this.id = this.recycleAsyncId(this.scheduler, this.id, null);
	};
	AsyncAction.prototype._execute = function(state, _delay) {
		var errored = false;
		var errorValue;
		try {
			this.work(state);
		} catch (e) {
			errored = true;
			errorValue = e ? e : /* @__PURE__ */ new Error("Scheduled action threw falsy error");
		}
		if (errored) {
			this.unsubscribe();
			return errorValue;
		}
	};
	AsyncAction.prototype.unsubscribe = function() {
		if (!this.closed) {
			var _a = this, id = _a.id, scheduler = _a.scheduler;
			var actions = scheduler.actions;
			this.work = this.state = this.scheduler = null;
			this.pending = false;
			arrRemove(actions, this);
			if (id != null) this.id = this.recycleAsyncId(scheduler, id, null);
			this.delay = null;
			_super.prototype.unsubscribe.call(this);
		}
	};
	return AsyncAction;
}(Action);
// node_modules/rxjs/dist/esm5/internal/util/Immediate.js
var nextHandle = 1;
var resolved;
var activeHandles = {};
function findAndClearHandle(handle) {
	if (handle in activeHandles) {
		delete activeHandles[handle];
		return true;
	}
	return false;
}
var Immediate = {
	setImmediate: function(cb) {
		var handle = nextHandle++;
		activeHandles[handle] = true;
		if (!resolved) resolved = Promise.resolve();
		resolved.then(function() {
			return findAndClearHandle(handle) && cb();
		});
		return handle;
	},
	clearImmediate: function(handle) {
		findAndClearHandle(handle);
	}
};
// node_modules/rxjs/dist/esm5/internal/scheduler/immediateProvider.js
var setImmediate = Immediate.setImmediate;
var clearImmediate = Immediate.clearImmediate;
var immediateProvider = {
	setImmediate: function() {
		var args = [];
		for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
		var delegate = immediateProvider.delegate;
		return ((delegate === null || delegate === void 0 ? void 0 : delegate.setImmediate) || setImmediate).apply(void 0, __spreadArray([], __read(args)));
	},
	clearImmediate: function(handle) {
		var delegate = immediateProvider.delegate;
		return ((delegate === null || delegate === void 0 ? void 0 : delegate.clearImmediate) || clearImmediate)(handle);
	},
	delegate: void 0
};
// node_modules/rxjs/dist/esm5/internal/scheduler/AsapAction.js
var AsapAction = function(_super) {
	__extends(AsapAction, _super);
	function AsapAction(scheduler, work) {
		var _this = _super.call(this, scheduler, work) || this;
		_this.scheduler = scheduler;
		_this.work = work;
		return _this;
	}
	AsapAction.prototype.requestAsyncId = function(scheduler, id, delay) {
		if (delay === void 0) delay = 0;
		if (delay !== null && delay > 0) return _super.prototype.requestAsyncId.call(this, scheduler, id, delay);
		scheduler.actions.push(this);
		return scheduler._scheduled || (scheduler._scheduled = immediateProvider.setImmediate(scheduler.flush.bind(scheduler, void 0)));
	};
	AsapAction.prototype.recycleAsyncId = function(scheduler, id, delay) {
		var _a;
		if (delay === void 0) delay = 0;
		if (delay != null ? delay > 0 : this.delay > 0) return _super.prototype.recycleAsyncId.call(this, scheduler, id, delay);
		var actions = scheduler.actions;
		if (id != null && ((_a = actions[actions.length - 1]) === null || _a === void 0 ? void 0 : _a.id) !== id) {
			immediateProvider.clearImmediate(id);
			if (scheduler._scheduled === id) scheduler._scheduled = void 0;
		}
	};
	return AsapAction;
}(AsyncAction);
// node_modules/rxjs/dist/esm5/internal/Scheduler.js
var Scheduler = function() {
	function Scheduler(schedulerActionCtor, now) {
		if (now === void 0) now = Scheduler.now;
		this.schedulerActionCtor = schedulerActionCtor;
		this.now = now;
	}
	Scheduler.prototype.schedule = function(work, delay, state) {
		if (delay === void 0) delay = 0;
		return new this.schedulerActionCtor(this, work).schedule(state, delay);
	};
	Scheduler.now = dateTimestampProvider.now;
	return Scheduler;
}();
// node_modules/rxjs/dist/esm5/internal/scheduler/AsyncScheduler.js
var AsyncScheduler = function(_super) {
	__extends(AsyncScheduler, _super);
	function AsyncScheduler(SchedulerAction, now) {
		if (now === void 0) now = Scheduler.now;
		var _this = _super.call(this, SchedulerAction, now) || this;
		_this.actions = [];
		_this._active = false;
		return _this;
	}
	AsyncScheduler.prototype.flush = function(action) {
		var actions = this.actions;
		if (this._active) {
			actions.push(action);
			return;
		}
		var error;
		this._active = true;
		do
			if (error = action.execute(action.state, action.delay)) break;
		while (action = actions.shift());
		this._active = false;
		if (error) {
			while (action = actions.shift()) action.unsubscribe();
			throw error;
		}
	};
	return AsyncScheduler;
}(Scheduler);
// node_modules/rxjs/dist/esm5/internal/scheduler/AsapScheduler.js
var AsapScheduler = function(_super) {
	__extends(AsapScheduler, _super);
	function AsapScheduler() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	AsapScheduler.prototype.flush = function(action) {
		this._active = true;
		var flushId = this._scheduled;
		this._scheduled = void 0;
		var actions = this.actions;
		var error;
		action = action || actions.shift();
		do
			if (error = action.execute(action.state, action.delay)) break;
		while ((action = actions[0]) && action.id === flushId && actions.shift());
		this._active = false;
		if (error) {
			while ((action = actions[0]) && action.id === flushId && actions.shift()) action.unsubscribe();
			throw error;
		}
	};
	return AsapScheduler;
}(AsyncScheduler);
var async = new AsyncScheduler(AsyncAction);
// node_modules/rxjs/dist/esm5/internal/scheduler/QueueAction.js
var QueueAction = function(_super) {
	__extends(QueueAction, _super);
	function QueueAction(scheduler, work) {
		var _this = _super.call(this, scheduler, work) || this;
		_this.scheduler = scheduler;
		_this.work = work;
		return _this;
	}
	QueueAction.prototype.schedule = function(state, delay) {
		if (delay === void 0) delay = 0;
		if (delay > 0) return _super.prototype.schedule.call(this, state, delay);
		this.delay = delay;
		this.state = state;
		this.scheduler.flush(this);
		return this;
	};
	QueueAction.prototype.execute = function(state, delay) {
		return delay > 0 || this.closed ? _super.prototype.execute.call(this, state, delay) : this._execute(state, delay);
	};
	QueueAction.prototype.requestAsyncId = function(scheduler, id, delay) {
		if (delay === void 0) delay = 0;
		if (delay != null && delay > 0 || delay == null && this.delay > 0) return _super.prototype.requestAsyncId.call(this, scheduler, id, delay);
		scheduler.flush(this);
		return 0;
	};
	return QueueAction;
}(AsyncAction);
// node_modules/rxjs/dist/esm5/internal/scheduler/queue.js
var queueScheduler = new (function(_super) {
	__extends(QueueScheduler, _super);
	function QueueScheduler() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	return QueueScheduler;
}(AsyncScheduler))(QueueAction);
// node_modules/rxjs/dist/esm5/internal/util/isDate.js
function isValidDate(value) {
	return value instanceof Date && !isNaN(value);
}
// node_modules/rxjs/dist/esm5/internal/observable/timer.js
function timer(dueTime, intervalOrScheduler, scheduler) {
	if (dueTime === void 0) dueTime = 0;
	if (scheduler === void 0) scheduler = async;
	var intervalDuration = -1;
	if (intervalOrScheduler != null) {
		if (isScheduler(intervalOrScheduler)) scheduler = intervalOrScheduler;
		else intervalDuration = intervalOrScheduler;
	}
	return new Observable(function(subscriber) {
		var due = isValidDate(dueTime) ? +dueTime - scheduler.now() : dueTime;
		if (due < 0) due = 0;
		var n = 0;
		return scheduler.schedule(function() {
			if (!subscriber.closed) {
				subscriber.next(n++);
				if (0 <= intervalDuration) this.schedule(void 0, intervalDuration);
				else subscriber.complete();
			}
		}, due);
	});
}
// node_modules/rxjs/dist/esm5/internal/operators/distinct.js
function distinct(keySelector, flushes) {
	return operate(function(source, subscriber) {
		var distinctKeys = /* @__PURE__ */ new Set();
		source.subscribe(createOperatorSubscriber(subscriber, function(value) {
			var key = keySelector ? keySelector(value) : value;
			if (!distinctKeys.has(key)) {
				distinctKeys.add(key);
				subscriber.next(value);
			}
		}));
		flushes && innerFrom(flushes).subscribe(createOperatorSubscriber(subscriber, function() {
			return distinctKeys.clear();
		}, noop));
	});
}
// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
/**
* @license Angular v22.3.2
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
function pendingUntilEvent(injector) {
	if (injector === void 0) {
		ngDevMode && assertInInjectionContext(pendingUntilEvent);
		injector = inject(Injector);
	}
	const taskService = injector.get(PendingTasks);
	return (sourceObservable) => {
		return new Observable((originalSubscriber) => {
			const removeTask = taskService.add();
			let cleanedUp = false;
			function cleanupTask() {
				if (cleanedUp) return;
				removeTask();
				cleanedUp = true;
			}
			const innerSubscription = sourceObservable.subscribe({
				next: (v) => {
					originalSubscriber.next(v);
					cleanupTask();
				},
				complete: () => {
					originalSubscriber.complete();
					cleanupTask();
				},
				error: (e) => {
					originalSubscriber.error(e);
					cleanupTask();
				}
			});
			innerSubscription.add(() => {
				originalSubscriber.unsubscribe();
				cleanupTask();
			});
			return innerSubscription;
		});
	};
}
// node_modules/@angular/fire/fesm2022/angular-fire.mjs
var VERSION = new Version("ANGULARFIRE2_VERSION");
function ɵgetDefaultInstanceOf(identifier, provided, defaultApp) {
	if (provided) {
		if (provided.length === 1) return provided[0];
		const providedUsingDefaultApp = provided.filter((it) => it.app === defaultApp);
		if (providedUsingDefaultApp.length === 1) return providedUsingDefaultApp[0];
	}
	return defaultApp.container.getProvider(identifier).getImmediate({ optional: true });
}
var ɵgetAllInstancesOf = (identifier, app) => {
	const apps = app ? [app] : getApps$1();
	const instances = [];
	apps.forEach((app) => {
		app.container.getProvider(identifier).instances.forEach((instance) => {
			if (!instances.includes(instance)) instances.push(instance);
		});
	});
	return instances;
};
var microtaskScheduler = new AsapScheduler(AsapAction);
var LogLevel;
(function(LogLevel) {
	LogLevel[LogLevel["SILENT"] = 0] = "SILENT";
	LogLevel[LogLevel["WARN"] = 1] = "WARN";
	LogLevel[LogLevel["VERBOSE"] = 2] = "VERBOSE";
})(LogLevel || (LogLevel = {}));
var currentLogLevel = isDevMode() && typeof Zone !== "undefined" ? LogLevel.WARN : LogLevel.SILENT;
var ɵZoneScheduler = class {
	zone;
	delegate;
	constructor(zone, delegate = queueScheduler) {
		this.zone = zone;
		this.delegate = delegate;
	}
	now() {
		return this.delegate.now();
	}
	schedule(work, delay, state) {
		const targetZone = this.zone;
		const workInZone = function(state) {
			if (targetZone) targetZone.runGuarded(() => {
				work.apply(this, [state]);
			});
			else work.apply(this, [state]);
		};
		return this.delegate.schedule(workInZone, delay, state);
	}
};
var ɵAngularFireSchedulers = class ɵAngularFireSchedulers {
	outsideAngular;
	insideAngular;
	constructor() {
		const ngZone = inject(NgZone);
		this.outsideAngular = ngZone.runOutsideAngular(() => new ɵZoneScheduler(typeof Zone === "undefined" ? void 0 : Zone.current));
		this.insideAngular = ngZone.run(() => new ɵZoneScheduler(typeof Zone === "undefined" ? void 0 : Zone.current, microtaskScheduler));
	}
	static ɵfac = function ɵAngularFireSchedulers_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ɵAngularFireSchedulers)();
	};
	static ɵprov = /*@__PURE__*/ ɵɵdefineInjectable({
		token: ɵAngularFireSchedulers,
		factory: ɵAngularFireSchedulers.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ɵAngularFireSchedulers, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
var alreadyWarned = false;
function warnOutsideInjectionContext(original, logLevel) {
	if (!alreadyWarned && (currentLogLevel > LogLevel.SILENT || isDevMode())) {
		alreadyWarned = true;
		console.warn("Calling Firebase APIs outside of an Injection context may destabilize your application leading to subtle change-detection and hydration bugs. Find more at https://github.com/angular/angularfire/blob/main/docs/zones.md");
	}
	if (currentLogLevel >= logLevel) console.warn(`Firebase API called outside injection context: ${original.name}`);
}
function runOutsideAngular(fn) {
	const ngZone = inject(NgZone, { optional: true });
	if (!ngZone) return fn();
	return ngZone.runOutsideAngular(() => fn());
}
function run(fn) {
	const ngZone = inject(NgZone, { optional: true });
	if (!ngZone) return fn();
	return ngZone.run(() => fn());
}
var zoneWrapFn = (it, taskDone, injector) => {
	return (...args) => {
		try {
			if (injector.destroyed) return it.apply(void 0, args);
			return runInInjectionContext(injector, () => run(() => it.apply(void 0, args)));
		} finally {
			taskDone?.();
		}
	};
};
var observerKeys = [
	"next",
	"error",
	"complete",
	"onNext",
	"onErr",
	"onComplete"
];
var isObserverLike = (value) => typeof value === "object" && value !== null && observerKeys.some((key) => typeof Reflect.get(value, key) === "function");
var zoneWrapObserver = (observer, taskDone, injector) => {
	const wrapped = { ...observer };
	for (const key of observerKeys) {
		const member = Reflect.get(observer, key);
		if (typeof member === "function") wrapped[key] = zoneWrapFn(member.bind(observer), taskDone, injector);
	}
	return wrapped;
};
var ɵzoneWrap = (it, blockUntilFirst, logLevel, acceptsObserver = false) => {
	logLevel ||= blockUntilFirst ? LogLevel.WARN : LogLevel.VERBOSE;
	return function() {
		let taskDone;
		const _arguments = arguments;
		let schedulers;
		let pendingTasks;
		let injector;
		try {
			schedulers = inject(ɵAngularFireSchedulers);
			pendingTasks = inject(PendingTasks);
			injector = inject(EnvironmentInjector);
		} catch (_) {
			warnOutsideInjectionContext(it, logLevel);
			return it.apply(this, _arguments);
		}
		for (let i = 0; i < arguments.length; i++) {
			const argument = _arguments[i];
			const isFunction = typeof argument === "function";
			if (!isFunction && !(acceptsObserver && isObserverLike(argument))) continue;
			if (blockUntilFirst) taskDone ||= run(() => pendingTasks.add());
			_arguments[i] = isFunction ? zoneWrapFn(argument, taskDone, injector) : zoneWrapObserver(argument, taskDone, injector);
		}
		const ret = runOutsideAngular(() => it.apply(this, _arguments));
		if (!blockUntilFirst) {
			if (ret instanceof Observable) return ret.pipe(subscribeOn(schedulers.outsideAngular), observeOn(schedulers.insideAngular));
			else return run(() => ret);
		}
		if (ret instanceof Observable) return ret.pipe(subscribeOn(schedulers.outsideAngular), observeOn(schedulers.insideAngular), pendingUntilEvent(injector));
		else if (ret instanceof Promise) return run(() => {
			const removeTask = pendingTasks.add();
			return new Promise((resolve, reject) => {
				ret.then(resolve, reject).finally(removeTask);
			});
		});
		else if (typeof ret === "function" && taskDone) return function() {
			try {
				return ret.apply(this, arguments);
			} finally {
				taskDone();
			}
		};
		else return run(() => ret);
	};
};
// node_modules/@angular/fire/fesm2022/angular-fire-app.mjs
var FirebaseApp = class {
	constructor(app) {
		return app;
	}
};
var FirebaseApps = class {
	constructor() {
		return getApps$1();
	}
};
var firebaseApp$ = timer(0, 300).pipe(concatMap(() => from(getApps$1())), distinct());
function defaultFirebaseAppFactory(provided) {
	if (provided?.length === 1) return provided[0];
	return new FirebaseApp(getApp$1());
}
var PROVIDED_FIREBASE_APPS = new InjectionToken("angularfire2._apps");
var DEFAULT_FIREBASE_APP_PROVIDER = {
	provide: FirebaseApp,
	useFactory: defaultFirebaseAppFactory,
	deps: [[new Optional(), PROVIDED_FIREBASE_APPS]]
};
var FIREBASE_APPS_PROVIDER = {
	provide: FirebaseApps,
	deps: [[new Optional(), PROVIDED_FIREBASE_APPS]]
};
function firebaseAppFactory(fn) {
	return (zone, injector) => {
		const platformId = injector.get(PLATFORM_ID);
		registerVersion$1("angularfire", VERSION.full, "core");
		registerVersion$1("angularfire", VERSION.full, "app");
		registerVersion$1("angular", VERSION$1.full, platformId.toString());
		return new FirebaseApp(zone.runOutsideAngular(() => fn(injector)));
	};
}
var FirebaseAppModule = class FirebaseAppModule {
	constructor(platformId) {
		registerVersion$1("angularfire", VERSION.full, "core");
		registerVersion$1("angularfire", VERSION.full, "app");
		registerVersion$1("angular", VERSION$1.full, platformId.toString());
	}
	static ɵfac = function FirebaseAppModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || FirebaseAppModule)(ɵɵinject(PLATFORM_ID));
	};
	static ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: FirebaseAppModule });
	static ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ providers: [DEFAULT_FIREBASE_APP_PROVIDER, FIREBASE_APPS_PROVIDER] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FirebaseAppModule, [{
		type: NgModule,
		args: [{ providers: [DEFAULT_FIREBASE_APP_PROVIDER, FIREBASE_APPS_PROVIDER] }]
	}], () => [{
		type: void 0,
		decorators: [{
			type: Inject,
			args: [PLATFORM_ID]
		}]
	}], null);
})();
function provideFirebaseApp(fn, ...deps) {
	return makeEnvironmentProviders([
		DEFAULT_FIREBASE_APP_PROVIDER,
		FIREBASE_APPS_PROVIDER,
		{
			provide: PROVIDED_FIREBASE_APPS,
			useFactory: firebaseAppFactory(fn),
			multi: true,
			deps: [
				NgZone,
				Injector,
				ɵAngularFireSchedulers,
				...deps
			]
		}
	]);
}
var RELEASE_FAILED_MESSAGE = "AngularFire: releasing the server app after the render failed.";
var UNPARSEABLE_TOKEN_MESSAGE = "AngularFire: the ID token or App Check token for this render could not be parsed, so the page renders signed out. Find more at https://github.com/angular/angularfire/blob/main/docs/auth.md";
var MISSING_REQUEST_CONTEXT_MESSAGE = "AngularFire: this server render has a request but no request context, so no ID token or App Check token can be read. Pass the context as the second argument of handle() in server.ts. Find more at https://github.com/angular/angularfire/blob/main/docs/auth.md";
var TOKEN_MISMATCH_MESSAGE = "AngularFire: could not build a server app for the tokens of this render, so the page renders signed out.";
var MAX_TIMER_DELAY = 2147483647;
var warningCounts = /* @__PURE__ */ new Map();
var notedMissingRequestContext = false;
var ɵresetBrowserOrServerAppWarnings = () => {
	warningCounts.clear();
	notedMissingRequestContext = false;
};
var ɵRequestLifetime = class ɵRequestLifetime {
	static ɵfac = function ɵRequestLifetime_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ɵRequestLifetime)();
	};
	static ɵprov = /*@__PURE__*/ ɵɵdefineInjectable({
		token: ɵRequestLifetime,
		factory: ɵRequestLifetime.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ɵRequestLifetime, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var warnRateLimited = (message, repeatLine) => {
	const count = (warningCounts.get(message) ?? 0) + 1;
	warningCounts.set(message, count);
	if (count === 1) console.warn(message);
	else if (count % 100 === 0) console.warn(repeatLine(count));
};
var noteMissingRequestContext = (request, requestContext, settings) => {
	const tokensPassedIn = "authIdToken" in settings || "appCheckToken" in settings;
	if (!isDevMode() || request === null || requestContext !== null && requestContext !== void 0 || tokensPassedIn || notedMissingRequestContext) return;
	notedMissingRequestContext = true;
	console.warn(MISSING_REQUEST_CONTEXT_MESSAGE);
};
var isTokenParseError = (error) => {
	const name = typeof error === "object" && error !== null ? Reflect.get(error, "name") : void 0;
	return name === "SyntaxError" || name === "TypeError";
};
var readStringProperty = (value, key) => {
	if (typeof value !== "object" || value === null || !(key in value)) return;
	const property = Reflect.get(value, key);
	return typeof property === "string" ? property : void 0;
};
var nonEmptyString = (value) => typeof value === "string" && value.length > 0 ? value : void 0;
var readTokens = (settings, requestContext) => ({
	authIdToken: nonEmptyString(settings.authIdToken) ?? nonEmptyString(readStringProperty(requestContext, "authIdToken")),
	appCheckToken: nonEmptyString(settings.appCheckToken) ?? nonEmptyString(readStringProperty(requestContext, "appCheckToken"))
});
var release = (serverApp) => {
	deleteApp$1(serverApp).catch((error) => console.warn(RELEASE_FAILED_MESSAGE, error));
};
var hasUnref = (timer) => typeof timer === "object" && timer !== null && typeof Reflect.get(timer, "unref") === "function";
var scheduleRelease = (serverApp, delay) => {
	if (delay <= 0) {
		release(serverApp);
		return;
	}
	const timer = setTimeout(() => release(serverApp), Math.min(delay, MAX_TIMER_DELAY));
	if (hasUnref(timer)) timer.unref();
};
var buildServerApp = (options, settings, appSettings, tokens, destroyRef) => {
	const { releaseOnDeref: _releaseOnDeref, releaseAfterRender, automaticDataCollectionEnabled: _automaticDataCollectionEnabled, ...serverSettings } = settings;
	const timedRelease = releaseAfterRender !== void 0 || typeof FinalizationRegistry === "undefined";
	let serverApp;
	try {
		serverApp = initializeServerApp$1(options, {
			...serverSettings,
			...appSettings,
			...tokens,
			...timedRelease ? {} : { releaseOnDeref: inject(ɵRequestLifetime) }
		});
	} catch (error) {
		if (!isTokenParseError(error)) throw error;
		warnRateLimited(UNPARSEABLE_TOKEN_MESSAGE, (count) => `AngularFire: ${count} renders in this process carried a token that could not be parsed.`);
		return;
	}
	if (serverApp.settings.authIdToken !== tokens.authIdToken || serverApp.settings.appCheckToken !== tokens.appCheckToken) {
		if (timedRelease) release(serverApp);
		warnRateLimited(TOKEN_MISMATCH_MESSAGE, (count) => `AngularFire: ${count} renders in this process could not build a server app for their tokens.`);
		return;
	}
	if (timedRelease) destroyRef.onDestroy(() => scheduleRelease(serverApp, releaseAfterRender ?? 0));
	return serverApp;
};
function initializeBrowserOrServerApp(options, settings = {}) {
	assertInInjectionContext(initializeBrowserOrServerApp);
	const platformId = inject(PLATFORM_ID);
	const requestContext = inject(REQUEST_CONTEXT, { optional: true });
	const request = inject(REQUEST, { optional: true });
	const destroyRef = inject(DestroyRef);
	registerVersion$1("angularfire", VERSION.full, "browser-or-server-app");
	const appSettings = settings.automaticDataCollectionEnabled === void 0 ? {} : { automaticDataCollectionEnabled: settings.automaticDataCollectionEnabled };
	if (!isPlatformServer(platformId)) return initializeApp$1(options, appSettings);
	noteMissingRequestContext(request, requestContext, settings);
	const tokens = readTokens(settings, requestContext);
	if (tokens.authIdToken === void 0 && tokens.appCheckToken === void 0) return initializeApp$1(options, appSettings);
	return buildServerApp(options, settings, appSettings, tokens, destroyRef) ?? initializeApp$1(options, appSettings);
}
var deleteApp = ɵzoneWrap(deleteApp$1, true);
var getApp = ɵzoneWrap(getApp$1, true);
var getApps = ɵzoneWrap(getApps$1, true);
var initializeApp = ɵzoneWrap(initializeApp$1, true);
var initializeServerApp = ɵzoneWrap(initializeServerApp$1, true);
var onLog = ɵzoneWrap(onLog$1, false, 1);
var registerVersion = ɵzoneWrap(registerVersion$1, true);
var setLogLevel = ɵzoneWrap(setLogLevel$2, true);
export { timer as S, ɵAngularFireSchedulers as _, firebaseApp$ as a, ɵzoneWrap as b, initializeApp as c, onLog as d, provideFirebaseApp as f, VERSION as g, ɵresetBrowserOrServerAppWarnings as h, deleteApp as i, initializeBrowserOrServerApp as l, setLogLevel as m, FirebaseAppModule as n, getApp as o, registerVersion as p, FirebaseApps as r, getApps as s, FirebaseApp as t, initializeServerApp as u, ɵgetAllInstancesOf as v, distinct as x, ɵgetDefaultInstanceOf as y };
