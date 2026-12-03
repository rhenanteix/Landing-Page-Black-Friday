import { nu as isFunction } from "./core-C0HfM10p.js";
import { C as isScheduler } from "./common-DxSYDuLr.js";
// node_modules/rxjs/dist/esm5/internal/util/args.js
function last(arr) {
	return arr[arr.length - 1];
}
function popResultSelector(args) {
	return isFunction(last(args)) ? args.pop() : void 0;
}
function popScheduler(args) {
	return isScheduler(last(args)) ? args.pop() : void 0;
}
export { popScheduler as n, popResultSelector as t };
