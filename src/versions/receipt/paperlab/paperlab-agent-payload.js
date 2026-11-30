// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { n as DAMAGE_LOOK_DEFAULTS, r as roomLight, t as DAMAGE_CHANNELS } from "./paperlab-damageContract.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as React from "react";
import { createContext, forwardRef, useContext, useEffect, useImperativeHandle, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";
import { REVISION } from "three";
import { gsap } from "gsap";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ContactShadows } from "@react-three/drei";
// ../Paperlab-deps/zod/packages/zod/src/v4/core/util.ts
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached(getter) {
	return new Cached(getter);
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
function toPropertyKey(key) {
	return typeof key === "object" || typeof key === "function" ? Reflect.ownKeys({ [key]: 0 })[0] : key;
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc?.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc?.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject$1(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject$1(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
const propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone$1(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
const NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone$1(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone$1(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject$1(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone$1(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend(schema, shape) {
	if (!isPlainObject$1(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone$1(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge$1(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone$1(a, mergeDefs(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone$1(schema, mergeDefs(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone$1(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
/** Prefixes each issue's path with `path` in place and appends it to `target`. */
function pushPrefixed(target, path, issues) {
	for (const iss of issues) {
		iss.path ??= [];
		iss.path.unshift(path);
		target.push(iss);
	}
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The size checks of `defChecks` that set an upper bound ahead of any check that may rewrite the value, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (d.check === "overwrite" || d.check === "custom" && !d.fn) break;
		if (!/_(length|size)$|_equals$/.test(d.check)) continue;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema(issues, start, inst) {
	for (let i = start; i < issues.length; i++) {
		const iss = issues[i];
		iss.schema ??= inst;
		if (iss.path) iss.path = iss.path.slice();
	}
}
/** Gives each issue from `start` on its own path, since receivers prefix a path in place. */
function ownPaths(issues, start) {
	for (let i = start; i < issues.length; i++) {
		const iss = issues[i];
		if (iss.path) iss.path = iss.path.slice();
	}
}
function finalizeIssue(iss, ctx, config) {
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) iss.schema ??= iss.inst;
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ??= [];
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
const highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return iss.path ? {
		...iss,
		path: [...iss.path]
	} : { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide$1(inst, key, value) {
	return own(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
/* @__NO_SIDE_EFFECTS__ */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own(this, key, compute(this));
			},
			set(value) {
				own(this, key, value);
			}
		});
	}
	return table;
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
let installing;
let broke = false;
const breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
const CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/core.ts
const _zodDesc = {
	value: void 0,
	enumerable: false
};
let _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
/* @__NO_SIDE_EFFECTS__ */
function $constructor(name, initializer, proto, params) {
	const zodProto = {};
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = zodProto;
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc);
			} finally {
				_zodDesc.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
globalThis.__zod_globalConfig ??= {};
const globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/errors.ts
function _getMessage() {
	const internals = this._zod;
	internals.message ??= JSON.stringify(internals.def, jsonStringifyReplacer, 2);
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
const _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
const _issuesDesc = {
	value: void 0,
	enumerable: false
};
const _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
const initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
const $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer$1);
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/parse.ts
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
const _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
const COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
const validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length === 0;
}
const validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
const _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
const _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../Paperlab-deps/zod/packages/zod/src/v4/core/regexes.ts
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const cuid = /^[cC][0-9a-z]{6,}$/;
const cuid2 = /^[0-9a-z]+$/;
const ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
const xid = /^[0-9a-vA-V]{20}$/;
const ksuid = /^[A-Za-z0-9]{27}$/;
const nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
const duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
const guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
const uuid = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
const email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const _emoji$1 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
	return new RegExp(_emoji$1, "u");
}
const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
const ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
const cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
const cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
const base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
const base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
const httpProtocol = /^https?$/;
const e164 = /^\+[1-9]\d{6,14}$/;
const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a pure-annotated call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
	return new RegExp(`^${source}$`);
}
const date = /*@__PURE__*/ anchor(dateSource);
function timeSource(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
	return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
const anyString = /^[\s\S]{0,}$/;
const integer = /^-?\d+$/;
const number$1 = /^-?\d+(?:\.\d+)?$/;
const boolean$1 = /^(?:true|false)$/i;
const lowercase = /^[^A-Z]*$/;
const uppercase = /^[^a-z]*$/;
// ../Paperlab-deps/zod/packages/zod/src/v4/core/checks.ts
const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	inst._zod ??= {};
	inst._zod.def = def;
	inst._zod.onattach ??= [];
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
const _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
const numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
const $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.def.when ??= _whenHasLength;
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.def.when ??= _whenHasLength;
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.def.when ??= _whenHasLength;
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	if (def.pattern) inst._zod.check ??= (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	};
	else inst._zod.check ??= () => {};
});
const $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ??= lowercase;
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ??= uppercase;
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck.init(inst, def);
	const escapedRegex = escapeRegex(def.includes);
	def.pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	def.pattern ??= pattern;
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	def.pattern ??= pattern;
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
// ../Paperlab-deps/zod/packages/zod/src/v4/core/doc.ts
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
// ../Paperlab-deps/zod/packages/zod/src/v4/core/versions.ts
const version = {
	major: 4,
	minor: 6,
	patch: 7
};
// ../Paperlab-deps/zod/packages/zod/src/v4/core/schemas.ts
const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	inst ??= {};
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		inst._zod.deferred ??= [];
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) return canary;
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide$1(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
const toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
const $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = def.pattern ?? anyString;
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
const $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	$ZodString.init(inst, def);
});
const $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	def.pattern ??= guid;
	$ZodStringFormat.init(inst, def);
});
const $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ??= uuid(v);
	} else def.pattern ??= uuid();
	$ZodStringFormat.init(inst, def);
});
const $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	def.pattern ??= email;
	$ZodStringFormat.init(inst, def);
});
function canParseURL(input) {
	try {
		if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
		new URL(input);
		return true;
	} catch {
		return false;
	}
}
function validateURL(trimmed, def) {
	if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) return canParseURL(trimmed) || 2;
	return parseURLObject(trimmed, def);
}
/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		if (typeof URL !== "undefined") {
			const URLStatic = URL;
			if (typeof URLStatic.parse === "function") return URLStatic.parse(trimmed) ?? 2;
		}
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
const asciiTabOrNewline = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
	return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
const $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = validateURL(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === true) {
				payload.value = stripTabAndNewline(trimmed);
				return;
			}
			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
const $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	def.pattern ??= emoji();
	$ZodStringFormat.init(inst, def);
});
const $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ??= def.length === void 0 ? nanoid : nanoidOfLength(def.length);
	$ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	def.pattern ??= cuid;
	$ZodStringFormat.init(inst, def);
});
const $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	def.pattern ??= cuid2;
	$ZodStringFormat.init(inst, def);
});
const $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	def.pattern ??= ulid;
	$ZodStringFormat.init(inst, def);
});
const $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	def.pattern ??= xid;
	$ZodStringFormat.init(inst, def);
});
const $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	def.pattern ??= ksuid;
	$ZodStringFormat.init(inst, def);
});
const $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	def.pattern ??= datetime(def);
	$ZodStringFormat.init(inst, def);
});
const $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	def.pattern ??= date;
	$ZodStringFormat.init(inst, def);
});
const $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	def.pattern ??= time(def);
	$ZodStringFormat.init(inst, def);
});
const $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	def.pattern ??= duration;
	$ZodStringFormat.init(inst, def);
});
const $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	def.pattern ??= ipv4;
	$ZodStringFormat.init(inst, def);
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
const ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
	if (!ipv6Alphabet.test(value)) return false;
	return canParseURL(`http://[${value}]`);
}
const $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	def.pattern ??= ipv6;
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidIPv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	def.pattern ??= cidrv4;
	$ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6(address);
}
const $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	def.pattern ??= cidrv6;
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
const base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
const $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	def.pattern ??= base64Charset;
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
	if (!base64urlCharset.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
const $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	def.pattern ??= base64urlCharset;
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64URL(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	def.pattern ??= e164;
	$ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
const $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = number$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
const $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
const $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = boolean$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && ctx?.direction === "backward" === !!ctx?.skipChecks) {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
const arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
	if (result.issues.length) pushPrefixed(final.issues, index, result.issues);
	final.value[index] = result.value;
}
const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else {
				handleArrayResult(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		pushPrefixed(final.issues, key, result.issues);
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$1 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ??= _normalized.value;
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            if (iss.path) iss.path.unshift(${k});
            else iss.path = [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$2 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ??= _normalized.value;
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	let matched = results.filter((r) => !aborted(r));
	if (!matched.length) matched = results.filter((r) => !r.aborted && r.issues.every((iss) => iss.continue !== void 0));
	if (matched.length === 1) {
		final.value = matched[0].value;
		return matched[0];
	}
	return pushUnionIssues(results, final, inst, ctx);
}
function sameIssue(x, y, depth = 16) {
	if (x === y) return true;
	if (!depth || !x || !y || typeof x !== "object" || typeof y !== "object") return false;
	if (Array.isArray(x)) {
		if (!Array.isArray(y) || x.length !== y.length) return false;
		for (let i = 0; i < x.length; i++) if (!sameIssue(x[i], y[i], depth - 1)) return false;
		return true;
	}
	const keys = Object.keys(x);
	if (keys.length !== Object.keys(y).length) return false;
	for (const k of keys) if (!sameIssue(x[k], y[k], depth - 1)) return false;
	return true;
}
const pathKey = (iss) => iss.path.map(String).join("\0");
function findIssue(bucket, iss) {
	const list = Array.isArray(bucket) ? bucket : bucket[pathKey(iss)];
	if (list) {
		for (const other of list) if (other.message === iss.message && sameIssue(other, iss)) return other;
	}
}
function pushUnionIssues(results, final, inst, ctx) {
	const lists = results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
	const buckets = lists.some((list) => list.length > 15) ? lists.map((list) => {
		const map = Object.create(null);
		for (const iss of list) {
			const key = pathKey(iss);
			if (map[key]) map[key].push(iss);
			else map[key] = [iss];
		}
		return map;
	}) : lists;
	const shared = [];
	let matched;
	lists[0]?.forEach((iss, i) => {
		for (let o = 1; o < buckets.length; o++) if (!findIssue(buckets[o], iss)) return;
		matched ??= /* @__PURE__ */ new Set();
		for (let o = 1; o < buckets.length; o++) matched.add(findIssue(buckets[o], iss));
		matched.add(iss);
		shared.push({
			...iss,
			continue: results[0].issues[i].continue
		});
	});
	const own = matched ? lists.map((list) => list.filter((iss) => !matched.has(iss))) : lists;
	if (own.every((list) => list.length)) final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: own
	});
	final.issues.push(...shared);
	return final;
}
const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
function discriminatorMap(def) {
	const map = /* @__PURE__ */ new Map();
	for (const option of def.options) {
		const values = option._zod.propValues?.[def.discriminator];
		if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
		for (const value of values) if (map.has(value)) {
			if (value !== void 0) throw new Error(`Duplicate discriminator value "${String(value)}"`);
			map.set(value, null);
		} else map.set(value, option);
	}
	return map;
}
const $ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
	def.inclusive = false;
	$ZodUnion.init(inst, def);
	const _super = inst._zod.parse;
	defineLazyInternal(inst, "propValues", (zod) => {
		const propValues = {};
		let undefinedCount = 0;
		for (const option of zod.def.options) {
			const pv = option._zod.propValues;
			if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
			if (pv[zod.def.discriminator]?.has(void 0)) undefinedCount++;
			for (const [k, v] of Object.entries(pv)) {
				if (!Object.prototype.hasOwnProperty.call(propValues, k)) assignProp(propValues, k, /* @__PURE__ */ new Set());
				for (const val of v) propValues[k].add(val);
			}
		}
		if (!zod.def.unionFallback && undefinedCount > 1) propValues[zod.def.discriminator]?.delete(void 0);
		return propValues;
	});
	def.options.forEach((option, i) => {
		const propShape = rawShape(option._zod.def);
		if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) throw new Error(`Invalid discriminated union option at index "${i}"`);
	});
	const disc = cached(() => discriminatorMap(def));
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				code: "invalid_type",
				expected: "object",
				input,
				inst
			});
			return payload;
		}
		const value = input?.[def.discriminator];
		const opt = disc.value.get(value);
		if (opt && (value !== void 0 || ctx.direction !== "backward")) return opt._zod.run(payload, ctx);
		if (def.unionFallback || ctx.direction === "backward") return _super(payload, ctx);
		payload.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: def.discriminator,
			options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
			input,
			path: [def.discriminator],
			inst
		});
		return payload;
	};
});
const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b, open, depth = 0) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	const isObj = isPlainObject$1(a) && isPlainObject$1(b);
	if (!isObj && (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length)) return {
		valid: false,
		mergeErrorPath: []
	};
	if (open) {
		for (let i = 0; i < depth; i += 3) if (open[i] === a && open[i + 1] === b) return {
			valid: true,
			data: open[i + 2]
		};
	}
	const merged = isObj ? {
		...a,
		...b
	} : [];
	if (open) {
		open[depth] = a;
		open[depth + 1] = b;
		open[depth + 2] = merged;
	}
	if (isObj && Object.prototype.hasOwnProperty.call(merged, "__proto__")) delete merged.__proto__;
	for (const key of isObj ? Object.keys(a) : a.keys()) {
		if (isObj && (key === "__proto__" || !Object.prototype.propertyIsEnumerable.call(b, key))) continue;
		const x = a[key];
		if (!open && x !== b[key] && x !== null && typeof x === "object") open = [
			a,
			b,
			merged
		];
		const sharedValue = mergeValues(x, b[key], open, depth + 3);
		if (!sharedValue.valid) return {
			valid: false,
			mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
		};
		merged[key] = sharedValue.data;
	}
	return {
		valid: true,
		data: merged
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ??= iss;
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			let flags = unrecKeys.get(k);
			if (!flags) {
				flags = {};
				unrecKeys.set(k, flags);
			}
			flags[side] = true;
			if (iss === unrecIssue) flags.u = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const aggregated = [];
	const rejected = [];
	for (const [k, f] of unrecKeys) {
		if (!f.l || !f.r) continue;
		if (f.u) aggregated.push(k);
		else if (keyIssues.has(k)) rejected.push(keyIssues.get(k));
	}
	if (aggregated.length) result.issues.push({
		...unrecIssue,
		keys: aggregated
	});
	for (const iss of rejected) result.issues.push(iss);
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
const $ZodTuple = /*@__PURE__*/ $constructor("$ZodTuple", (inst, def) => {
	$ZodType.init(inst, def);
	const items = def.items;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				input,
				inst,
				expected: "tuple",
				code: "invalid_type"
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
		const proms = [];
		const optinStart = getTupleOptStart(items, "optin");
		const optoutStart = getTupleOptStart(items, "optout");
		if (!def.rest) {
			if (input.length < optinStart) {
				payload.issues.push({
					code: "too_small",
					minimum: optinStart,
					inclusive: true,
					input,
					inst,
					origin: "array"
				});
				return payload;
			}
			if (input.length > items.length) payload.issues.push({
				code: "too_big",
				maximum: items.length,
				inclusive: true,
				input,
				inst,
				origin: "array"
			});
		}
		const itemResults = new Array(items.length);
		const abortEarly = def.rest ? ctx?.abortEarly : void 0;
		let itemAborted = false;
		for (let i = 0; i < items.length; i++) {
			const r = items[i]._zod.run({
				value: input[i],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((rr) => {
				itemResults[i] = rr;
			}));
			else {
				itemResults[i] = r;
				if (abortEarly && !itemAborted && r.issues.length) itemAborted = aborted(r);
			}
		}
		if (def.rest && !itemAborted) {
			let seen = payload.issues.length;
			for (let i = items.length; i < input.length; i++) {
				if (abortEarly && payload.issues.length !== seen) {
					if (aborted(payload, seen)) break;
					seen = payload.issues.length;
				}
				const result = def.rest._zod.run({
					value: input[i],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((r) => handleTupleResult(r, payload, i)));
				else handleTupleResult(result, payload, i);
			}
		}
		if (proms.length) return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
		return handleTupleResults(itemResults, payload, items, input, optoutStart);
	};
});
function getTupleOptStart(items, key) {
	for (let i = items.length - 1; i >= 0; i--) if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional")) return i + 1;
	return 0;
}
function handleTupleResult(result, final, index) {
	if (result.issues.length) pushPrefixed(final.issues, index, result.issues);
	final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
	for (let i = 0; i < items.length; i++) {
		const r = itemResults[i];
		const isPresent = i < input.length;
		if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
			final.value.length = i;
			break;
		}
		if (r.issues.length) {
			if (!isPresent && i >= optoutStart) {
				final.value.length = i;
				break;
			}
			pushPrefixed(final.issues, i, r.issues);
		}
		final.value[i] = r.value;
	}
	for (let i = final.value.length - 1; i >= input.length; i--) if (items[i]._zod.optout === "optional" && final.value[i] === void 0) final.value.length = i;
	else break;
	return final;
}
const $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject$1(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = toPropertyKey(keyResult.value);
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) pushPrefixed(payload.issues, key, result.issues);
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) pushPrefixed(payload.issues, key, result.issues);
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") {
						if (key !== "__proto__") payload.value[key] = input[key];
					} else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = toPropertyKey(keyResult.value);
				if (key === "__proto__" || outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) pushPrefixed(payload.issues, key, result.issues);
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) pushPrefixed(payload.issues, key, result.issues);
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal(inst, "pattern", (zod) => {
		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodLiteral = /*@__PURE__*/ $constructor("$ZodLiteral", (inst, def) => {
	$ZodType.init(inst, def);
	const values = new Set(def.values);
	inst._zod.values = values;
	defineLazyInternal(inst, "pattern", (zod) => {
		const vals = zod.def.values;
		return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (values.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values: def.values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const start = payload.issues.length;
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			if (payload.issues.length !== start) ownPaths(payload.issues, start);
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		if (payload.issues.length !== start) ownPaths(payload.issues, start);
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/memoizer.ts
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
const STATE = "~memo";
const NO_ISSUES = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function record$1(issues, start, live) {
	let end = issues.length;
	if (end <= start) return live ? issues : NO_ISSUES;
	if (end - start > 100) {
		for (let i = end; --i > start;) if (issues[i].continue !== true) start = i;
		end = start + 1;
	}
	const out = [];
	for (let i = start; i < end; i++) {
		const iss = issues[i];
		out.push(iss.path ? iss : { ...iss }, iss.path ? iss.path.length : 0);
	}
	return out;
}
function replay(rec, into) {
	for (let i = 0; i < rec.length && typeof rec[i + 1] === "number"; i += 2) {
		const iss = rec[i];
		into.push(iss.path ? {
			...iss,
			path: iss.path.slice(iss.path.length - rec[i + 1])
		} : { ...iss });
	}
}
function blockedOn(from, target) {
	if (from && target.waiters?.has(from)) return false;
	const seen = /* @__PURE__ */ new Set();
	const pending = [from];
	while (pending.length) for (let link = pending.pop(); link && !seen.has(link); link = link.up) {
		if (link === target) return true;
		seen.add(link);
		if (link.waiters) for (const waiter of link.waiters) pending.push(waiter);
	}
	return false;
}
function waitFor(hit, link, up, payload) {
	if (up) {
		link.waiters ??= /* @__PURE__ */ new Set();
		link.waiters.add(up);
	}
	return link.done.then(() => {
		replay(hit.issues, payload.issues);
		return payload;
	});
}
const deps = [];
const lows = [];
function skip(to) {
	for (let i = open.length - 1; i > to;) {
		const d = deps[i];
		const lo = lows[i];
		if (d === to || lo === to) return;
		if (lo > to) {
			lows[i] = to;
			i = lo;
		} else if (d > to) i = d;
		else {
			deps[i] = to;
			lows[i] ??= to;
			i--;
		}
	}
}
function failed(issues, inst) {
	return issues.length > 0 && (typeof issues[1] === "number" || issues[0].schema === inst);
}
function rest(entry) {
	let d = entry.dep;
	while (d && Array.isArray(d.issues)) {
		if (failed(d.issues, d.inst)) return null;
		entry.dep = d.dep;
		entry = d;
		d = d.dep;
	}
	return d;
}
const recursive = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (!desc) continue;
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle$1(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle$1(inst, answer) {
	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor(buckets, inst) {
	let bucket = buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		buckets.set(inst, bucket);
	}
	return bucket;
}
let handoff;
const open = [];
const memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: open.length
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		inst._zod.deferred ??= [];
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		let isRecursiveInst;
		let rechecked = false;
		let lastBuckets;
		let lastBucket;
		inst._zod.deferred ??= [];
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						unchecked: void 0,
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				if (ctx.skipChecks) state.unchecked ??= /* @__PURE__ */ new WeakMap();
				const buckets = ctx.skipChecks ? state.unchecked : state.buckets;
				if (lastBuckets !== buckets) {
					lastBuckets = buckets;
					lastBucket = bucketFor(buckets, inst);
				}
				const bucket = lastBucket;
				const hit = bucket.get(input);
				if (hit) {
					const issues = hit.issues;
					const on = !Array.isArray(issues) ? hit : failed(issues, inst) ? void 0 : rest(hit);
					if (on !== null) {
						payload.value = hit.value;
						if (typeof on?.issues === "number") skip(on.issues);
						if (on !== hit) replay(issues, payload.issues);
						else if (typeof issues !== "number" && !blockedOn(ctx["~link"], issues)) return waitFor(hit, issues, ctx["~link"], payload);
						else {
							payload.memo = true;
							state.backEdges ??= /* @__PURE__ */ new WeakSet();
							state.backEdges.add(hit.value);
							if (inst._zod.run !== wrapped) hit.inst = inst;
						}
						return payload;
					}
				}
				let link;
				if (ctx.async) {
					link = {
						up: ctx["~link"],
						done: void 0,
						waiters: void 0
					};
					ctx = {
						...ctx,
						"~link": link
					};
				}
				handoff = bucket;
				const depth = open.length;
				const start = payload.issues.length;
				let result;
				try {
					result = base(payload, ctx);
				} catch (e) {
					open.length = deps.length = lows.length = depth;
					throw e;
				} finally {
					handoff = void 0;
				}
				const entry = open.length > depth ? open.pop() : void 0;
				const d = deps[depth];
				if (d !== void 0) {
					deps[depth] = lows[depth] = void 0;
					if (entry) entry.dep = open[d];
				}
				if (result instanceof Promise) {
					const done = result.then((r) => {
						if (entry) entry.issues = record$1(r.issues, start, (entry.dep || entry.inst) && inst._zod.run !== wrapped);
						return r;
					});
					if (entry && link) {
						link.done = done;
						entry.issues = link;
					}
					return done;
				}
				if (entry) entry.issues = record$1(result.issues, start, (entry.dep || entry.inst) && inst._zod.run !== wrapped);
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
// ../Paperlab-deps/zod/packages/zod/src/v4/locales/en.ts
const error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/registries.ts
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry$3() {
	return new $ZodRegistry();
}
globalThis.__zod_globalRegistry ??= registry$3();
const globalRegistry = globalThis.__zod_globalRegistry;
// ../Paperlab-deps/zod/packages/zod/src/v4/core/api.ts
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
	return new Class(snapshotChecks({
		type: "string",
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
	return new $ZodCheckRegex({
		check: "string_format",
		format: "regex",
		...normalizeParams(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
	return new $ZodCheckLowerCase({
		check: "string_format",
		format: "lowercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
	return new $ZodCheckUpperCase({
		check: "string_format",
		format: "uppercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
	return new $ZodCheckIncludes({
		check: "string_format",
		format: "includes",
		...normalizeParams(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
	return new $ZodCheckStartsWith({
		check: "string_format",
		format: "starts_with",
		...normalizeParams(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
	return new $ZodCheckEndsWith({
		check: "string_format",
		format: "ends_with",
		...normalizeParams(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
	return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
	return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
	return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ??= "custom";
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ??= ch;
				_issue.continue ??= !ch._zod.def.abort;
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
// ../Paperlab-deps/zod/packages/zod/src/v4/core/to-json-schema.ts
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) result.schema.default ??= result.schema._prefault;
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
const FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
const UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			const inherited = seen.inherit ? seen.inherit(refSchema) : refSchema;
			if (inherited.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(inherited);
			} else assignProps(schema, inherited);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else if (ctx.target === "openapi-3.0") {}
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
// ../Paperlab-deps/zod/packages/zod/src/v4/core/json-schema-processors.ts
const narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
const narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
const narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
	agg.multipleOf ??= [];
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
	agg.patterns ??= /* @__PURE__ */ new Set();
	agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
const setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
const contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def, ch) => {
		if (ch._zod.traits.has("$ZodCheckStringFormat")) setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def, ch);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ??= bag.format;
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
const formatMap = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
const exactPatterns = /* @__PURE__ */ new Map([[base64Charset, base64], [base64urlCharset, base64url]]);
const exactPattern = (p) => exactPatterns.get(p) ?? p;
const stringProcessor = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns].map(exactPattern);
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
const numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
const booleanProcessor = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
const nullProcessor = (_schema, ctx, json, _params) => {
	if (ctx.target === "openapi-3.0") {
		json.type = "string";
		json.nullable = true;
		json.enum = [null];
	} else json.type = "null";
};
const neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
const enumProcessor = (schema, _ctx, json, _params) => {
	const def = schema._zod.def;
	const values = getEnumValues(def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
const literalProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	if (def.values.length === 0) {
		json.not = {};
		return;
	}
	const vals = [];
	for (const val of def.values) if (val === void 0) {
		if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof val === "bigint") {
		if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
		vals.push(Number(val));
	} else vals.push(val);
	if (vals.length === 0) {} else if (vals.length === 1) {
		const val = vals[0];
		if (val === null && ctx.target === "openapi-3.0") return nullProcessor(schema, ctx, json, params);
		json.type = val === null ? "null" : typeof val;
		if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
		else json.const = val;
	} else {
		if (vals.every((v) => typeof v === "number")) json.type = "number";
		if (vals.every((v) => typeof v === "string")) json.type = "string";
		if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
		if (vals.every((v) => v === null)) json.type = "null";
		json.enum = vals;
	}
};
const customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
const transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
const arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
const unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
const intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
const tupleProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "array";
	const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
	const restPath = ctx.target === "draft-2020-12" || ctx.target === "openapi-3.0" || def.items.length === 0 ? "items" : "additionalItems";
	const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			prefixPath,
			i
		]
	}));
	const rest = def.rest ? processSchema(def.rest, ctx, {
		...params,
		path: [
			...params.path,
			restPath,
			...ctx.target === "openapi-3.0" && def.items.length ? [def.items.length] : []
		]
	}) : null;
	let minItems = def.items.length;
	while (minItems > 0) {
		const item = def.items[minItems - 1];
		if (!(ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional")) break;
		minItems--;
	}
	const maxItems = def.items.length;
	const isClosed = !def.rest;
	if (ctx.target === "draft-2020-12") {
		if (prefixItems.length) json.prefixItems = prefixItems;
		if (isClosed) json.items = false;
		else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else if (ctx.target === "openapi-3.0") {
		if (prefixItems.length) {
			json.items = { anyOf: prefixItems };
			if (rest) json.items.anyOf.push(rest);
		} else json.items = rest ?? {};
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else {
		if (prefixItems.length) {
			json.items = prefixItems;
			if (isClosed) json.additionalItems = false;
			else if (rest) json.additionalItems = rest;
		} else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	}
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$1 : integer).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
const pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
const recordProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = aggregateChecks(keyType).patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = processSchema(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = processSchema(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = processSchema(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
const nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		seen.inherit = openapiNullable;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
const openapiNullable = (inner) => inner.enum && !inner.enum.includes(null) ? {
	...inner,
	enum: [...inner.enum, null]
} : inner;
const nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
const UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
const prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
const catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
const pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
const readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
const optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
// ../Paperlab-deps/zod/packages/zod/src/v4/classic/errors.ts
const _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
const initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
const ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
// ../Paperlab-deps/zod/packages/zod/src/v4/classic/parse.ts
const parse = /* @__PURE__ */ _parse(ZodRealError);
const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
const encode = /* @__PURE__ */ _encode(ZodRealError);
const decode = /* @__PURE__ */ _decode(ZodRealError);
const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
// ../Paperlab-deps/zod/packages/zod/src/v4/classic/schemas.ts
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone$1(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide$1(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
const _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	format: (inst) => aggregateChecks(inst).format ?? null,
	minLength: (inst) => aggregateChecks(inst).minimum ?? null,
	maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify());
	}
}));
const ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	_ZodString.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email(ZodEmail, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url(ZodURL, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid(ZodXID, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164(ZodE164, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
	}
});
function string(params) {
	return /* @__PURE__ */ _string(ZodString, params);
}
const ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	_ZodString.init(inst, def);
});
const ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	$ZodISODateTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	$ZodISODate.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	$ZodISOTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	$ZodISODuration.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	$ZodEmail.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	$ZodGUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	$ZodUUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	$ZodURL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	$ZodEmoji.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	$ZodNanoID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	$ZodCUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	$ZodCUID2.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	$ZodULID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	$ZodXID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	$ZodKSUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	$ZodIPv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	$ZodIPv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	$ZodBase64.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	$ZodBase64URL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	$ZodE164.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	$ZodJWT.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
}));
function number(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
const ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
const ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
	$ZodBoolean.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
	return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	loose() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	strict() {
		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
	},
	strip() {
		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge$1(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	const def = {
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	};
	return new ZodObject(def);
}
const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
const ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("ZodDiscriminatedUnion", (inst, def) => {
	ZodUnion.init(inst, def);
	$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
	return new ZodDiscriminatedUnion({
		type: "union",
		options,
		discriminator,
		...normalizeParams(params)
	});
}
const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
const ZodTuple = /*@__PURE__*/ $constructor("ZodTuple", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTuple.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
	rest(rest) {
		return this.clone({
			...this._zod.def,
			rest
		});
	},
	partial() {
		const def = this._zod.def;
		if (def.checks?.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...def,
			items: def.items.map((item) => new ZodOptional({
				type: "optional",
				innerType: item
			}))
		});
	}
});
function tuple(items, _paramsOrRest, _params) {
	const hasRest = _paramsOrRest instanceof $ZodType;
	return new ZodTuple({
		type: "tuple",
		items,
		rest: hasRest ? _paramsOrRest : null,
		...normalizeParams(hasRest ? _params : _paramsOrRest)
	});
}
const ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodRecord.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord({
		type: "record",
		keyType: string(),
		valueType: keyType,
		...normalizeParams(valueType)
	});
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params)
	});
}
const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
	return new ZodEnum({
		type: "enum",
		entries,
		...normalizeParams(params)
	});
}
const ZodLiteral = /*@__PURE__*/ $constructor("ZodLiteral", (inst, def) => {
	$ZodLiteral.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
	inst.values = new Set(def.values);
	Object.defineProperty(inst, "value", { get() {
		if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return def.values[0];
	} });
});
function literal(value, params) {
	return new ZodLiteral({
		type: "literal",
		values: Array.isArray(value) ? value : [value],
		...normalizeParams(params)
	});
}
const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$1) => {
			if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
			else {
				const _issue = issue$1;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ??= "custom";
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ??= inst;
				payload.issues.push(issue(_issue));
			}
		};
		const start = payload.issues.length;
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			if (payload.issues.length !== start) ownPaths(payload.issues, start);
			return payload;
		});
		payload.value = output;
		if (payload.issues.length !== start) ownPaths(payload.issues, start);
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
// ../Paperlab-deps/zod/packages/zod/src/v4/classic/compat.ts
/** @deprecated Use the raw string literal codes instead, e.g. "invalid_type". */
const ZodIssueCode = {
	invalid_type: "invalid_type",
	too_big: "too_big",
	too_small: "too_small",
	invalid_format: "invalid_format",
	not_multiple_of: "not_multiple_of",
	unrecognized_keys: "unrecognized_keys",
	invalid_union: "invalid_union",
	invalid_key: "invalid_key",
	invalid_element: "invalid_element",
	invalid_value: "invalid_value",
	custom: "custom"
};
// packages/paperlab/src/config/merge.ts
/**
* Deep-merge preset config with prop overrides (overrides win; arrays and
* discriminated unions replace wholesale, plain objects merge).
*
* Lives in its own module (not serialize.ts) because the schema needs it to
* validate state overrides — schema → serialize would be circular.
*/
function mergeConfig(base, override) {
	if (override === void 0) return base;
	if (base !== null && override !== null && typeof base === "object" && typeof override === "object" && !Array.isArray(base) && !Array.isArray(override)) {
		const b = base;
		const o = override;
		if ("type" in b && "type" in o && b.type !== o.type) return override;
		const out = { ...b };
		for (const key of Object.keys(o)) out[key] = mergeConfig(b[key], o[key]);
		return out;
	}
	return override;
}
/**
* Like {@link mergeConfig}, but an explicit `undefined` DELETES its key instead
* of being ignored — the semantics a BASE-config write needs: structural
* setters can clear `behavior`/`deformers` or toggle a surface effect off.
* Discriminated unions (differing `type`) still replace wholesale.
*/
function mergeWithDeletes(base, patch) {
	if (base !== null && patch !== null && typeof base === "object" && typeof patch === "object" && !Array.isArray(base) && !Array.isArray(patch)) {
		const b = base;
		const p = patch;
		if ("type" in b && "type" in p && b.type !== p.type) return patch;
		const out = { ...b };
		for (const [key, value] of Object.entries(p)) if (value === void 0) delete out[key];
		else out[key] = mergeWithDeletes(b[key], value);
		return out;
	}
	return patch;
}
// packages/paperlab/src/core/tessellation.ts
/**
* The error we are willing to see, in world units (a letter sheet is 1 × 1.4,
* so 1 unit ≈ 216 mm and this is ≈ 0.09 mm).
*
* Calibrated, not picked: at `segments: 'auto'`'s old flat 72, the default
* `roll` (radius 0.12 across a 1.4 span) already ran at a sagitta of 3.9e-4.
* Setting the tolerance there means the tightest configuration in common use
* keeps exactly the density it ships with today, and everything gentler —
* which was paying for that same grid and getting fourteen times the
* precision it needed — stops paying. The number is a statement about the
* status quo, so changing it re-lights every preset in the library.
*/
const SAG_TOL = 4e-4;
/**
* Ceiling for `'auto'` in hero mode, and it is a CPU budget rather than a
* round number.
*
* Hero mode re-deforms every vertex in JS on the main thread, every frame,
* for any animated stack — and `wave` is animated, so a hanging poster pays
* it forever rather than only while something plays. Measured, one sheet,
* one re-deform (`drape + wave`, and `crumple` tracks it within 5%), before
* and after the loop was rewritten around a single-function inner call site
* and `computeSheetNormals`:
*
* |  grid |  verts | was  | now  |
* | ----: | -----: | ---: | ---: |
* |    72 |  3,796 | 0.74 | 0.27 |
* |   128 | 11,868 | 2.30 | 0.84 |
* |   192 | 26,634 | 5.01 | 1.89 |
* |   256 | 47,288 | 8.74 | 3.38 |
*
* **192, raised from 128, and the price is why.** 128 was picked when it cost
* 2.30 ms — the last step that still left room for a scene around it. 192 now
* costs 1.89 ms, which is less than 128 ever did, so the old line was drawn
* against a price that no longer exists.
*
* The reason it is nearly free in practice is the axis split: a demand lands
* on the direction that bends and the other axis stays at `FLAT_SEGMENTS`. A
* `drape` at its own defaults wants 154 across and two segments down, so the
* raise costs it 0.02 ms rather than the 1.89 ms a square 192 grid implies.
* The square case is reachable — a stack that bends both ways, `wave` over
* `drape` — and it is opt-in through options rather than something a preset
* hands anybody.
*
* What it buys, all of it previously capped: `drape` at its defaults (154),
* `roll` and `fold` at `radius: 0.02` (175), `curl` at `radius: 0.02` (142).
* No preset that ships reaches even 128 after the axis split, so this changes
* nothing already in the library — it stops punishing people who ask for a
* tighter crease than any preset uses.
*
* Still NOT high enough for everything the arithmetic asks: `wave` at
* `amplitude: 0.3` wants 272 and a 16-fold `drape` at full depth wants 1377.
* Those stay capped, and the gap is real rather than hidden. Set `segments`
* to a number (up to the schema's 256) to go past it.
*
* A field is capped far lower and separately, because a field draws this
* geometry N times — see `FIELD_AUTO_CEILING`.
*/
const AUTO_CEILING = 192;
/**
* What a sheet gets when nothing deforms it. A flat plane is exact at one
* segment; this is the small margin that keeps anything interpolated across
* the quad (lighting terms, translucency) from reading the corners only.
*/
const FLAT_SEGMENTS = 8;
/**
* Resolved counts are snapped to this ladder. Without it the grid would be a
* continuous function of the options, so dragging a curvature slider would
* rebuild the geometry — a new `PlaneGeometry`, a fresh base-position copy,
* and a disposed buffer — on every tick. Snapped, a drag crosses a step
* rarely and holds one buffer the rest of the time.
*/
const LADDER = [
	8,
	12,
	16,
	24,
	32,
	48,
	64,
	72,
	96,
	128,
	192
];
/** Smallest ladder step at or above `n`, clamped to the ceiling. */
function quantizeSegments(n) {
	for (const step of LADDER) if (n <= step) return step;
	return 192;
}
/**
* Split a deformer's segment demand onto the sheet's two axes.
*
* A deformer curves along ONE direction — `roll`, `bend`, `fold` and `wave`
* all name it `angle`, `drape`'s folds run across the width, `curl` works
* down a corner diagonal — and `segmentsForArc` answers in segments along
* THAT direction. Turning that into a grid is a projection: the demand is
* really a density (segments per world unit along the curve), and each axis
* needs enough of it that a grid edge's component along the curve stays
* inside the chord the sagitta bound allows.
*
* Hence `width·|cos θ|·density` and `height·|sin θ|·density`. A bend across
* x asks everything of x and nothing of y, which is exactly right: the sheet
* does not move along y, so subdividing it there buys a bigger buffer and an
* identical picture.
*
* `null` is for a deformer with no single direction — `crumple`'s creases
* run every way at once. That case keeps the old behaviour of spreading the
* demand by aspect ratio, which is the honest answer when the demand really
* is isotropic.
*/
function axialSegments(sheet, angleDeg, n) {
	if (!(n > 0)) return [0, 0];
	if (angleDeg === null) {
		const long = Math.max(sheet.width, sheet.height);
		if (!(long > 0)) return [n, n];
		return [sheet.width / long * n, sheet.height / long * n];
	}
	const span = spanAlong(sheet, angleDeg);
	if (!(span > 0)) return [n, n];
	const rad = angleDeg * Math.PI / 180;
	const density = n / span;
	return [sheet.width * Math.abs(Math.cos(rad)) * density, sheet.height * Math.abs(Math.sin(rad)) * density];
}
/**
* Extent of the sheet along a direction in its own plane, degrees. For a
* rectangle centered on the origin this is exactly `|w·cos| + |h·sin|` — the
* projection of both half-extents onto the axis, doubled.
*/
function spanAlong(sheet, angleDeg) {
	const rad = angleDeg * Math.PI / 180;
	return Math.abs(sheet.width * Math.cos(rad)) + Math.abs(sheet.height * Math.sin(rad));
}
/**
* Segments needed to hold a circular arc of radius `r` across `span` within
* `tol`. Straight inversion of `sag = h²/8r`.
*
* A flat or near-flat arc (huge radius) needs nothing, hence the 0 — callers
* take the max against the floor, so 0 means "this deformer is not the reason
* for any subdivision", which is exactly true of a bend at curvature 0.
*/
function segmentsForArc(span, radius, tol = SAG_TOL) {
	if (!(span > 0) || !(radius > 0) || !Number.isFinite(radius)) return 0;
	return span / Math.sqrt(8 * radius * tol);
}
/**
* Same question for a sinusoid, which is the shape `wave` and `drape` both
* make. Peak curvature of `A·sin(2πx/λ)` is `A(2π/λ)²` at the crest, so the
* tightest radius on the curve is its reciprocal and the arc form takes over
* from there.
*/
function segmentsForSine(span, amplitude, wavelength, tol = SAG_TOL) {
	if (!(amplitude > 0) || !(wavelength > 0)) return 0;
	const k = 2 * Math.PI / wavelength;
	const peakCurvature = amplitude * k * k;
	if (!(peakCurvature > 0)) return 0;
	return segmentsForArc(span, 1 / peakCurvature, tol);
}
// packages/paperlab/src/deformers/curl.ts
const cornerNames = [
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
];
const curlOptionsSchema = object({
	corner: _enum(cornerNames).default("bottom-right"),
	/** How far the curl has traveled from the corner, as a fraction of the diagonal. */
	amount: number().min(0).max(1).default(.35),
	/** Cylinder radius — curl sharpness. */
	radius: number().min(.02).max(1).default(.16),
	/** Skew of the fold line away from the corner diagonal, degrees. */
	skew: number().min(-40).max(40).default(0)
});
const DEG$9 = Math.PI / 180;
const CORNER_SIGNS$1 = {
	"top-left": [-1, 1],
	"top-right": [1, 1],
	"bottom-left": [-1, -1],
	"bottom-right": [1, -1]
};
/**
* Corner-anchored cylinder wrap — the peel/dog-ear deformer, and the
* crown-jewel realism case: the mesh genuinely wraps the cylinder so content
* bends with perfect continuity and the backside becomes visible.
*
* The fold line runs perpendicular to the corner diagonal and travels inward
* with `amount`; everything cornerward of it wraps around the cylinder.
*/
const curl = {
	id: "curl",
	label: "Curl",
	defaults: curlOptionsSchema.parse({}),
	optionsSchema: curlOptionsSchema,
	geometry: {
		minSegments: 48,
		autoSegments: (o, sheet) => segmentsForArc(Math.hypot(sheet.width, sheet.height), o.radius),
		axis: (o, sheet) => {
			const [sx, sy] = CORNER_SIGNS$1[o.corner];
			return Math.atan2(sy * sheet.height, sx * sheet.width) / DEG$9 + o.skew;
		}
	},
	displace(out, _uv, o, ctx) {
		const [sx, sy] = CORNER_SIGNS$1[o.corner];
		const { width, height } = ctx.sheet;
		const cx = sx * width / 2;
		const cy = sy * height / 2;
		const diag = Math.hypot(width, height);
		const baseX = sx * width / diag;
		const baseY = sy * height / diag;
		const skew = o.skew * DEG$9;
		const cosK = Math.cos(skew);
		const sinK = Math.sin(skew);
		const dirX = baseX * cosK - baseY * sinK;
		const dirY = baseX * sinK + baseY * cosK;
		const travel = o.amount * diag * .5;
		const e = (out.x - cx) * dirX + (out.y - cy) * dirY;
		const s = e + travel;
		if (s <= 0) return;
		const theta = s / o.radius;
		const sin = Math.sin(theta);
		const cos = Math.cos(theta);
		const newE = e - s + (o.radius - out.z) * sin;
		const newZ = o.radius * (1 - cos) + out.z * cos;
		out.x += dirX * (newE - e);
		out.y += dirY * (newE - e);
		out.z = newZ;
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  vec2 c = U_cornerSign * uSheet * 0.5;
  float diag = length(uSheet);
  vec2 base = U_cornerSign * uSheet / diag;
  float cosK = cos(U_skew);
  float sinK = sin(U_skew);
  vec2 dir = vec2(base.x * cosK - base.y * sinK, base.x * sinK + base.y * cosK);
  float travel = U_amount * diag * 0.5;
  float e = dot(p.xy - c, dir);
  float s = e + travel;
  if (s <= 0.0) return;
  float theta = s / U_radius;
  float sn = sin(theta);
  float cs = cos(theta);
  float newE = (e - s) + (U_radius - p.z) * sn;
  float newZ = U_radius * (1.0 - cs) + p.z * cs;
  p.xy += dir * (newE - e);
  p.z = newZ;
}
`,
		strength: "amount",
		uniforms: (o) => {
			const [sx, sy] = CORNER_SIGNS$1[o.corner];
			return {
				cornerSign: [sx, sy],
				amount: o.amount,
				radius: o.radius,
				skew: o.skew * DEG$9
			};
		}
	}
};
// packages/paperlab/src/behaviors/peel.ts
const peelOptionsSchema = object({
	progress: number().min(0).max(1).default(.35),
	/** 'auto' resolves per slot in a `sheet` field (outward-facing corner); standalone it means bottom-right. */
	corner: _enum([...cornerNames, "auto"]).default("bottom-right"),
	/** Curl sharpness — small is a tight dog-ear, large a soft lift. */
	radius: number().min(.05).max(.6).default(.16)
});
const CORNER_UV = {
	"top-left": [0, 1],
	"top-right": [1, 1],
	"bottom-left": [0, 0],
	"bottom-right": [1, 0]
};
/** Fields resolve 'auto' per slot; anywhere else it falls back to the default corner. */
const concreteCorner = (c) => c === "auto" ? "bottom-right" : c;
/** A corner lifts and curls back — the hero-image hover peel. */
const peel = {
	id: "peel",
	label: "Peel",
	defaults: peelOptionsSchema.parse({}),
	optionsSchema: peelOptionsSchema,
	signature: ["progress", "corner"],
	progressParam: "progress",
	duration: 2.2,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "curl",
			options: {
				corner: concreteCorner(o.corner),
				amount: o.progress,
				radius: o.radius + o.progress * .3,
				skew: 0
			}
		}];
	},
	handles: [{
		id: "corner",
		anchor: (o) => CORNER_UV[concreteCorner(o.corner)],
		drag(local, o, sheet) {
			const [ux, uy] = CORNER_UV[concreteCorner(o.corner)];
			const cx = (ux - .5) * sheet.width;
			const cy = (uy - .5) * sheet.height;
			const diag = Math.hypot(sheet.width, sheet.height);
			const inX = -cx / Math.hypot(cx, cy);
			const inY = -cy / Math.hypot(cx, cy);
			const dist = (local.x - cx) * inX + (local.y - cy) * inY;
			return { progress: Math.min(1, Math.max(0, dist / (diag * .5))) };
		}
	}]
};
// packages/paperlab/src/deformers/roll.ts
const rollOptionsSchema = object({
	/** Direction of rolling in the sheet plane, degrees. 0 = +x, 90 = +y. */
	angle: number().min(-360).max(360).default(90),
	/** Signed distance (along the roll direction, from sheet center) where the roll begins. */
	boundary: number().min(-20).max(20).default(0),
	/** Radius of the OUTERMOST wrap — the one the flat sheet leaves the roll on. */
	radius: number().min(.01).max(2).default(.12),
	/** Gap between consecutive wraps, in world units. 0 = a bare cylinder. */
	thickness: number().min(0).max(.2).default(.015)
});
const DEG$8 = Math.PI / 180;
const TAU$3 = Math.PI * 2;
/**
* How far in the spiral is allowed to wind, as a fraction of its outer
* radius. Paper past that point keeps coiling at a constant radius instead.
*
* A spiral that runs all the way to zero collapses every remaining vertex
* onto one point: degenerate triangles, no normals, an unlit hole in the
* sheet. Sizing a roll with {@link rollRadius} never reaches here, but
* `roll` is public and its options are independent numbers, so "more paper
* than fits" has to land somewhere survivable rather than somewhere invalid.
*/
const MIN_RADIUS_FRACTION = .08;
/**
* Angle swept after winding arc length `s` onto a spiral that starts at
* radius `r0` and loses `k` of it per radian.
*
* Arc length along that spiral is `s = r0·θ − k·θ²/2`, so θ is the smaller
* root of the quadratic. Written rationalized (`2s / (r0 + √disc)`) rather
* than as `(r0 − √disc) / k`: the two are equal in exact arithmetic, but the
* subtractive form cancels catastrophically as k → 0 — precisely the common
* case, a plain cylinder — and divides by k on top of that.
*
* Past the point where the radius would fall below its floor, the spiral
* continues as a circle at that radius, which keeps the map C¹ and the
* geometry non-degenerate.
*/
function windAngle(s, r0, k) {
	if (k <= 0) return s / r0;
	const rMin = r0 * MIN_RADIUS_FRACTION;
	const thetaFloor = (r0 - rMin) / k;
	const sFloor = r0 * thetaFloor - k * thetaFloor * thetaFloor / 2;
	if (s >= sFloor) return thetaFloor + (s - sFloor) / rMin;
	return 2 * s / (r0 + Math.sqrt(r0 * r0 - 2 * k * s));
}
/** Radius reached after sweeping `theta`, floored so the coil never collapses. */
function windRadius(theta, r0, k) {
	return Math.max(r0 - k * theta, r0 * MIN_RADIUS_FRACTION);
}
/**
* Outer radius of a roll holding `length` of paper wound onto a core of
* radius `core` at the given layer `thickness`.
*
* The Archimedean identity `L = π(R² − core²) / thickness`, solved for R.
* It is the exact inverse of what {@link roll} does, which is the property
* that matters: size a roll with this and its innermost wrap lands precisely
* on `core` — the paper runs out exactly when the spiral reaches the tube,
* rather than overshooting into a negative radius or stopping short.
*/
function rollRadius(length, core, thickness) {
	return Math.sqrt(core * core + Math.max(0, length) * thickness / Math.PI);
}
/**
* Wrap the sheet around a roll lying across the roll direction. Everything
* past `boundary` winds; the wrap is C¹-continuous at the boundary and
* preserves arc length (content never stretches).
*
* The paper winds INWARD — the far end of the sheet ends up at the core, and
* the flat portion leaves from the outermost wrap. That is the only way round
* that a real roll can be: paper is dispensed off the outside, so the end you
* are holding must be the outermost layer.
*
* The circle's centre is FIXED at `radius` above the boundary and only the
* radius varies, which is what makes the wraps concentric. Deriving the
* centre from the current radius instead — the obvious way to write this, and
* what this deformer did until the geometry was checked — pins every wrap
* tangent to the plane at the same point, so the wraps form a rosette of
* circles through one point rather than a spiral, and the sheet passes
* through itself once per revolution. That bug is invisible at `thickness`
* 0 (a true cylinder does return to its start) and exactly cancels at every
* multiple of 2π, so it survived both the golden vectors and the GPU parity
* gate: they agreed with each other, and both were wrong.
*
* Points arriving with z ≠ 0 (from earlier deformers in the stack) ride
* along the rolled surface's inward normal, so stacks compose sanely.
*/
const roll = {
	id: "roll",
	label: "Roll",
	defaults: rollOptionsSchema.parse({}),
	optionsSchema: rollOptionsSchema,
	geometry: {
		minSegments: 48,
		autoSegments: (o, sheet) => {
			const span = spanAlong(sheet, o.angle);
			const wound = Math.max(0, span / 2 - o.boundary);
			const k = o.thickness / TAU$3;
			return segmentsForArc(span, windRadius(windAngle(wound, o.radius, k), o.radius, k));
		},
		axis: (o) => o.angle
	},
	displace(out, _uv, o) {
		const dirX = Math.cos(o.angle * DEG$8);
		const dirY = Math.sin(o.angle * DEG$8);
		const d = out.x * dirX + out.y * dirY;
		const s = d - o.boundary;
		if (s <= 0) return;
		const k = o.thickness / TAU$3;
		const theta = windAngle(s, o.radius, k);
		const r = windRadius(theta, o.radius, k) - out.z;
		const newD = o.boundary + r * Math.sin(theta);
		const newZ = o.radius - r * Math.cos(theta);
		out.x += dirX * (newD - d);
		out.y += dirY * (newD - d);
		out.z = newZ;
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  vec2 dir = vec2(cos(U_angle), sin(U_angle));
  float d = dot(p.xy, dir);
  float s = d - U_boundary;
  if (s <= 0.0) return;
  float k = U_thickness / 6.2831853071795864;
  float rMin = U_radius * 0.08;
  float thetaFloor = (U_radius - rMin) / max(k, 1e-9);
  float sFloor = U_radius * thetaFloor - 0.5 * k * thetaFloor * thetaFloor;
  float theta = k <= 0.0
    ? s / U_radius
    : (s >= sFloor
        ? thetaFloor + (s - sFloor) / rMin
        : (2.0 * s) / (U_radius + sqrt(U_radius * U_radius - 2.0 * k * s)));
  float r = max(U_radius - k * theta, rMin) - p.z;
  float newD = U_boundary + r * sin(theta);
  float newZ = U_radius - r * cos(theta);
  p.xy += dir * (newD - d);
  p.z = newZ;
}
`,
		uniforms: (o) => ({
			angle: o.angle * DEG$8,
			boundary: o.boundary,
			radius: o.radius,
			thickness: o.thickness
		})
	}
};
// packages/paperlab/src/behaviors/unroll.ts
const unrollOptionsSchema = object({
	/** 0 = fully rolled cylinder, 1 = flat sheet. */
	progress: number().min(0).max(1).default(.5),
	/** How tightly the paper is wound — thin layers and many turns, or few and fat. */
	tightness: number().min(0).max(1).default(.5),
	/** Idle rocking of the rolled end. */
	sway: number().min(0).max(1).default(.25),
	/** Which end of the sheet holds the roll. `top` hangs the paper below it. */
	from: _enum(["bottom", "top"]).default("bottom"),
	/** Radius of the tube the paper is wound onto — the roll never shrinks past it. */
	core: number().min(.005).max(.5).default(.03),
	/**
	* Paper already hanging at `progress` 0, in world units.
	*
	* A roll on a holder is never a bare cylinder: there is always a leaf out,
	* because that is what you take hold of. Starting from nothing showing
	* reads as a fresh roll still in its wrapper.
	*/
	tail: number().min(0).max(20).default(0),
	/**
	* How far below the roll the paper lands, in world units. Omit and it
	* hangs forever.
	*
	* Paper that reaches the ground does not stop and does not carry on
	* through it: it creases and runs out flat. Everything past this distance
	* turns a right angle and lies down.
	*/
	floor: number().min(.1).max(50).optional(),
	/**
	* Hold the roll still in space and let the paper hang off it, instead of
	* letting the roll ride along with the shrinking wound region.
	*/
	fixed: boolean().default(false)
});
/** Layer gap at `tightness` 0 and 1. Visible thickness, not a real receipt's 60µm. */
const LOOSE$1 = .1;
function layerThickness$1(tightness) {
	return LOOSE$1 - tightness * .08;
}
/**
* The span `progress` sweeps the roll boundary across: from the far edge
* (everything wound) past the near edge (flat, plus slack so the last of the
* paper fully relaxes).
*/
function sweep$1(o, sheet) {
	const maxRadius = rollRadius(sheet.height, o.core, layerThickness$1(o.tightness));
	const tail = Math.min(o.tail, sheet.height);
	return {
		start: -sheet.height / 2 + tail,
		end: sheet.height / 2 + maxRadius * 2
	};
}
/** Where the wound region begins, as a signed distance along the roll direction. */
function rollBoundary(o, sheet) {
	const { start, end } = sweep$1(o, sheet);
	return start + o.progress * (end - start);
}
/** Softness of the crease where the paper meets the ground, scaled to the sheet. */
const LANDING_RADIUS = .035;
/**
* The crease where the drop meets the ground: a right-angle hinge at the
* floor line, so the paper above stays vertical and everything below turns
* over and runs out flat.
*
* `fold`, not a second `roll`, and not a steeper angle — both were tried in
* `ribbon`, which lands a strip the same way, and the notes there are worth
* reading before touching this. A roll wraps the landed length up and over
* and ends in the air (a hook, not a pool); anything but exactly 90° either
* drives the paper on through the floor or floats it back up.
*/
function landing(o, sheet, boundary, rollRadiusNow) {
	const radius = Math.min(.5, Math.max(.02, sheet.height * LANDING_RADIUS));
	const hingeDrop = radius / (Math.PI / 2);
	const below = Math.max(o.floor, rollRadiusNow + radius);
	const floorLine = o.from === "top" ? boundary - below : -boundary + below;
	return {
		type: "fold",
		options: o.from === "top" ? {
			angle: -90,
			offset: -floorLine - hingeDrop,
			foldAngle: 90,
			radius
		} : {
			angle: 90,
			offset: floorLine - hingeDrop,
			foldAngle: 90,
			radius
		}
	};
}
/**
* Paper coming off a roll: the sheet hangs flat and whatever is left is wound
* at one end. Content bends true around the roll.
*
* The roll SHRINKS as the paper comes off it, because its radius is derived
* from how much paper is still wound rather than being a constant. That is
* both the honest physics and the whole appeal of a long sheet: scroll it out
* and the roll visibly runs down to its tube.
*/
const unroll = {
	id: "unroll",
	label: "Unroll",
	defaults: unrollOptionsSchema.parse({}),
	optionsSchema: unrollOptionsSchema,
	signature: ["progress", "tightness"],
	progressParam: "progress",
	duration: 3,
	loopMode: "yoyo",
	stack(o, sheet) {
		const thickness = layerThickness$1(o.tightness);
		const boundary = rollBoundary(o, sheet);
		const radius = rollRadius(Math.max(0, sheet.height / 2 - boundary), o.core, thickness);
		const stack = [{
			type: "roll",
			options: {
				angle: o.from === "top" ? 90 : 270,
				boundary,
				radius,
				thickness
			}
		}];
		if (o.floor !== void 0) stack.push(landing(o, sheet, boundary, radius));
		return stack;
	},
	loop(o, t) {
		if (o.sway === 0) return {};
		const wobble = Math.sin(t * 1.5) * .01 * o.sway;
		return { progress: Math.min(1, Math.max(0, o.progress + wobble)) };
	},
	transform(o, _t, pose, sheet) {
		if (!o.fixed) return;
		const travel = sweep$1(o, sheet).end - rollBoundary(o, sheet);
		pose.position[1] += o.from === "top" ? travel : -travel;
	},
	handles: [{
		id: "roll-edge",
		anchor: (o) => {
			const v = o.from === "top" ? o.progress : 1 - o.progress;
			return [.5, Math.max(.02, Math.min(.98, v))];
		},
		drag(local, o, sheet) {
			const along = local.y / sheet.height;
			const p = o.from === "top" ? .5 + along : .5 - along;
			return { progress: Math.min(1, Math.max(0, p)) };
		}
	}]
};
// packages/paperlab/src/behaviors/flip.ts
const flipOptionsSchema = object({
	/** 0 = flat, 1 = page fully turned over the spine. */
	progress: number().min(0).max(1).default(.3),
	/** Which edge is the spine. */
	spine: _enum(["left", "right"]).default("left"),
	/** Softness of the turning curl. */
	radius: number().min(.1).max(.8).default(.3)
});
/**
* A page turn: the free edge curls up and rolls over toward the spine —
* the roll deformer with its boundary swept across the page.
*/
const flip = {
	id: "flip",
	label: "Flip",
	defaults: flipOptionsSchema.parse({}),
	optionsSchema: flipOptionsSchema,
	signature: ["progress", "spine"],
	progressParam: "progress",
	duration: 1.8,
	loopMode: "yoyo",
	stack(o, sheet) {
		const angle = o.spine === "left" ? 0 : 180;
		const start = sheet.width / 2;
		const end = -sheet.width / 2;
		return [{
			type: "roll",
			options: {
				angle,
				boundary: start + o.progress * (end - start),
				radius: o.radius,
				thickness: 0
			}
		}];
	},
	handles: [{
		id: "free-edge",
		anchor: (o) => o.spine === "left" ? [.98, .5] : [.02, .5],
		drag(local, o, sheet) {
			const x = o.spine === "left" ? local.x : -local.x;
			return { progress: Math.min(1, Math.max(0, .5 - x / sheet.width)) };
		}
	}]
};
// packages/paperlab/src/behaviors/letter-fold.ts
const letterFoldOptionsSchema = object({
	/** 0 = flat letter, 1 = fully tri-folded. */
	progress: number().min(0).max(1).default(.4),
	/** Softness of the two creases. */
	crease: number().min(0).max(1).default(.3)
});
/**
* The classic tri-fold: the bottom third folds up first, then the top third
* folds down over it. Two fold deformers stacked — order is the physics.
*/
const letterFold = {
	id: "letter-fold",
	label: "Letter fold",
	defaults: letterFoldOptionsSchema.parse({}),
	optionsSchema: letterFoldOptionsSchema,
	signature: ["progress", "crease"],
	progressParam: "progress",
	duration: 2.6,
	loopMode: "yoyo",
	stack(o, sheet) {
		const radius = .02 + o.crease * .06;
		const bottom = Math.min(1, o.progress / .54);
		const top = Math.min(1, Math.max(0, (o.progress - .46) / .54));
		return [{
			type: "fold",
			options: {
				angle: 270,
				offset: sheet.height / 6,
				foldAngle: bottom * 179,
				radius
			}
		}, {
			type: "fold",
			options: {
				angle: 90,
				offset: sheet.height / 6,
				foldAngle: top * 177,
				radius: radius * 2.2
			}
		}];
	},
	handles: [{
		id: "top-flap",
		anchor: () => [.5, 1],
		drag(local, _o, sheet) {
			return { progress: Math.min(1, Math.max(0, (sheet.height / 2 - local.y) / sheet.height)) };
		}
	}]
};
// packages/paperlab/src/behaviors/hang.ts
const hangOptionsSchema = object({
	/** Wind strength driving the ripple. */
	wind: number().min(0).max(1).default(.4),
	/** Gravity bulge of the hanging sheet. */
	sag: number().min(0).max(1).default(.3)
});
/** A poster hanging from its top edge, rippling in wind. */
const hang = {
	id: "hang",
	label: "Hang",
	defaults: hangOptionsSchema.parse({}),
	optionsSchema: hangOptionsSchema,
	signature: ["wind", "sag"],
	progressParam: "wind",
	duration: 4,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "bend",
			options: {
				curvature: .15 + o.sag * .55,
				angle: 90
			}
		}, {
			type: "wave",
			options: {
				amplitude: o.wind * .055,
				wavelength: .45,
				speed: .9 + o.wind * .8,
				angle: 75,
				pinnedEdge: "top"
			}
		}];
	}
};
// packages/paperlab/src/behaviors/fly.ts
const flyOptionsSchema = object({
	/** Ripple energy. */
	flutter: number().min(0).max(1).default(.5),
	/** Aerodynamic arc of the sheet. */
	curve: number().min(0).max(1).default(.4)
});
/** A note carried on air — arched and fluttering. Pair with the `tumble` idle. */
const fly = {
	id: "fly",
	label: "Fly",
	defaults: flyOptionsSchema.parse({}),
	optionsSchema: flyOptionsSchema,
	signature: ["flutter", "curve"],
	progressParam: "flutter",
	duration: 3.5,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "bend",
			options: {
				curvature: .25 + o.curve,
				angle: 0
			}
		}, {
			type: "wave",
			options: {
				amplitude: o.flutter * .07,
				wavelength: .7,
				speed: 1.6,
				angle: 30,
				pinnedEdge: "none"
			}
		}];
	}
};
// packages/paperlab/src/behaviors/fall.ts
const fallOptionsSchema = object({
	/** Air resistance ripple while falling. */
	flutter: number().min(0).max(1).default(.6),
	/** A falling sheet always lifts a corner. */
	curl: number().min(0).max(1).default(.3)
});
/** A dropped sheet — corner lifted, rippling. Pair with the `tumble` idle for the descent. */
const fall = {
	id: "fall",
	label: "Fall",
	defaults: fallOptionsSchema.parse({}),
	optionsSchema: fallOptionsSchema,
	signature: ["flutter", "curl"],
	progressParam: "flutter",
	duration: 3,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "curl",
			options: {
				corner: "top-right",
				amount: o.curl * .4,
				radius: .3,
				skew: 0
			}
		}, {
			type: "wave",
			options: {
				amplitude: o.flutter * .055,
				wavelength: .85,
				speed: 1.3,
				angle: 60,
				pinnedEdge: "none"
			}
		}];
	}
};
// packages/paperlab/src/behaviors/carry.ts
const carryOptionsSchema = object({
	/**
	* The grab point — where the pointer was on the paper at pick time.
	* 'auto' is resolved by the carry controller (usually the peeled corner:
	* continuity from peel → carry is the immersion moment).
	*/
	grab: _enum([...cornerNames, "auto"]).default("auto"),
	/** From stock feel: a stamp is stiff — it flutters, it doesn't flow. */
	stiffness: number().min(0).max(1).default(.7),
	flutter: number().min(0).max(1).default(.5),
	/** How far the paper's yaw trails the drag direction (runtime transform). */
	lag: number().min(0).max(1).default(.35),
	/** Drag-speed drive (0..1). Written live by the carry controller. */
	drive: number().min(0).max(1).default(.25)
});
const concreteGrab = (g) => g === "auto" ? "top-left" : g;
/** Bend-axis angle pointing from the grab corner toward the sheet center. */
const DROOP_ANGLE = {
	"top-left": -45,
	"top-right": -135,
	"bottom-left": 45,
	"bottom-right": 135
};
/** The edge the grab corner hangs from — that edge doesn't flutter. */
const PIN_EDGE = {
	"top-left": "top",
	"top-right": "top",
	"bottom-left": "bottom",
	"bottom-right": "bottom"
};
/**
* A held paper, alive from motion (the field/cheap path):
* droop away from the grab point + drag-velocity flutter. The hero path —
* cloth with a single pin following the cursor — is the existing
* `physics: 'cloth'` grab; this behavior is what fields and exports run.
*/
const carry = {
	id: "carry",
	label: "Carry",
	defaults: carryOptionsSchema.parse({}),
	optionsSchema: carryOptionsSchema,
	signature: ["stiffness", "flutter"],
	progressParam: "drive",
	duration: 2.4,
	loopMode: "yoyo",
	stack(o) {
		const grab = concreteGrab(o.grab);
		return [{
			type: "bend",
			options: {
				curvature: -((1 - o.stiffness) * 1.6 + o.drive * .35),
				angle: DROOP_ANGLE[grab]
			}
		}, {
			type: "wave",
			options: {
				amplitude: o.flutter * (.012 + o.drive * .085),
				wavelength: .55,
				speed: 1.4 + o.drive * 1.8,
				angle: DROOP_ANGLE[grab],
				pinnedEdge: PIN_EDGE[grab]
			}
		}];
	}
};
// packages/paperlab/src/physics/aero.ts
function dampTo(state, target, smoothing, dt) {
	const omega = 2 / Math.max(smoothing, 1e-4);
	const x = omega * dt;
	const exp = 1 / (1 + x + .48 * x * x + .235 * x * x * x);
	const change = state.value - target;
	const temp = (state.velocity + omega * change) * dt;
	state.velocity = (state.velocity - omega * temp) * exp;
	state.value = target + (change + temp) * exp;
}
/** Coherent gust factor in [1-g, 1+g] — curated, seeded, cheap. */
function gust(t, seed, gustiness) {
	return 1 + (Math.sin(t * 1.7 + seed * 12.9898) * .6 + Math.sin(t * .53 + seed * 78.233) * .3 + Math.sin(t * 3.1 + seed * 3.7) * .1) * gustiness;
}
/**
* Free paper on the wind: the falling-leaf tumble core + a directional wind
* vector + lift, so paper travels ACROSS, not just down. A pure function of
* time and phase — instancing-safe, deterministic, loopable.
*/
function flightPose(t, o, phase, pose) {
	const g = gust(t + phase * 7.3, phase, o.gustiness);
	const time = t + phase * 11.7;
	if (o.path === "loop") {
		const s = Math.max(.2, Math.hypot(o.wind[0], o.wind[1], o.wind[2]));
		const a = time * .35;
		pose.position[0] = Math.sin(a) * o.range * .8 * Math.sign(o.wind[0] || 1);
		pose.position[1] = Math.sin(a * 2) * o.range * .18 * s;
		pose.position[2] = Math.cos(a) * o.range * .35;
	} else {
		const travel = time * .55 * g;
		const wrap = (v, r) => o.respawn ? ((v + r) % (2 * r) + 2 * r) % (2 * r) - r : v;
		pose.position[0] = wrap(o.wind[0] * travel, o.range);
		pose.position[1] = wrap(o.wind[1] * travel, o.range * .6) + Math.sin(time * 1.3) * .08 * g;
		pose.position[2] = wrap(o.wind[2] * travel, o.range);
	}
	pose.rotation[0] = Math.sin(time * .5 + 1) * .65 * o.tumble;
	pose.rotation[1] = Math.sin(time * .23) * .4 * o.tumble;
	pose.rotation[2] = Math.sin(time * .7) * .55 * o.tumble;
	pose.position[1] += Math.sin(time * 1.4) * .06 * o.tumble * g;
}
/**
* Carry flutter drive: how much a held paper ripples for a given drag speed
* (world units/s). Saturates — a violent drag doesn't tear the illusion.
*/
function carryDrive(speed) {
	return Math.min(1, speed * .55);
}
// packages/paperlab/src/behaviors/flight.ts
const flightOptionsSchema = object({
	/** Directional wind vector — paper travels ACROSS the scene, not just down. */
	wind: tuple([
		number().min(-2).max(2),
		number().min(-2).max(2),
		number().min(-2).max(2)
	]).default([
		.6,
		.08,
		0
	]),
	gustiness: number().min(0).max(1).default(.4),
	tumble: number().min(0).max(1).default(.6),
	/** 'loop' is a seamless idle cycle; 'drift' travels along the wind. */
	path: _enum(["drift", "loop"]).default("drift"),
	/** Drift only: exit the scene → re-enter the opposite side. */
	respawn: boolean().default(true),
	/** Half-extent of the travel before respawn wraps it. */
	range: number().min(.5).max(12).default(3.5)
});
/**
* Untethered paper carried across the scene on the wind —
* the falling-leaf tumble core + directional travel + lift. Transform +
* deformer based, so it's instancing-safe: a `scatter` layout + `flight`
* idle = papers blowing through a hero section.
*/
const flight = {
	id: "flight",
	label: "Flight",
	defaults: flightOptionsSchema.parse({}),
	optionsSchema: flightOptionsSchema,
	signature: [
		"gustiness",
		"tumble",
		"path"
	],
	progressParam: "tumble",
	duration: 6,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "bend",
			options: {
				curvature: .35 + o.tumble * .4,
				angle: 20
			}
		}, {
			type: "wave",
			options: {
				amplitude: .02 + o.gustiness * .03,
				wavelength: .8,
				speed: 1.1 + o.gustiness,
				angle: 35,
				pinnedEdge: "none"
			}
		}];
	},
	transform(o, t, pose) {
		flightPose(t, o, 0, pose);
	}
};
// packages/paperlab/src/behaviors/crumple.ts
const crumpleBehaviorOptionsSchema = object({
	/** 0 = flat sheet, 1 = crushed. */
	progress: number().min(0).max(1).default(.55),
	/** Few big facets at 0, many small ones at 1. */
	coarseness: number().min(0).max(1).default(.35),
	/** How far the sheet curls in on itself as it crushes. */
	ball: number().min(0).max(1).default(.5),
	/** A different crush of the same paper. */
	seed: number().int().min(0).max(7).default(0)
});
/**
* A sheet being screwed up in a fist.
*
* Two deformers, in this order for a reason: `crumple` reads the flat sheet
* position to place its creases, so it has to run before anything that moves
* the sheet around. Crush the paper, then curl the crushed paper — the other
* way round would crease a curved sheet as if it were still flat.
*/
const crumpleBehavior = {
	id: "crumple",
	label: "Crumple",
	defaults: crumpleBehaviorOptionsSchema.parse({}),
	optionsSchema: crumpleBehaviorOptionsSchema,
	signature: [
		"progress",
		"ball",
		"coarseness"
	],
	progressParam: "progress",
	duration: 2.6,
	loopMode: "yoyo",
	stack(o) {
		return [{
			type: "crumple",
			options: {
				amount: o.progress,
				scale: 1.5 + o.coarseness * 4.5,
				pull: .5,
				seed: o.seed
			}
		}, {
			type: "bend",
			options: {
				curvature: o.progress * o.ball * .9,
				angle: 35
			}
		}];
	}
};
// packages/paperlab/src/behaviors/settle.ts
const settleOptionsSchema = object({
	/**
	* How long ago it landed, 0..1.
	*
	* 0 is the instant of arrival — still carrying the shape it fell in. 1 is
	* a sheet that has been lying there, where its own weight has flattened
	* out everything except what its stiffness refuses to give up.
	*/
	relax: number().min(0).max(1).default(.45),
	/**
	* How hard the paper resists lying flat, 0..1.
	*
	* This is the stock, not the pose: tissue surrenders completely, card
	* never does. It is the whole reason a settled sheet reads as PAPER and
	* not as a decal — at 0 the mesh is a rectangle painted on the floor.
	*/
	lift: number().min(0).max(1).default(.45),
	/** Which corner stayed up. */
	corner: _enum([
		"top-left",
		"top-right",
		"bottom-left",
		"bottom-right"
	]).default("top-right"),
	/**
	* Slack across the middle — the low, long undulation of a sheet that is
	* touching a floor in two places and bridging between them.
	*/
	slack: number().min(0).max(1).default(.4)
});
/**
* A sheet that has landed and relaxed.
*
* The library could drop paper (`fall`), fly it (`fly`, `flight`), heap it
* (`pile`) and catch it mid-air (`spill`) — and had no way at all to show a
* sheet that has ARRIVED. Every reference installation worth copying has
* paper on the floor: sheets settled on concrete after the fall, ribbons
* pooling where they meet the ground. It is the most beautiful detail in the
* set and it appears in it twice.
*
* The distinction from `fall` is not the shape, it is the CLOCK. `fall`
* flutters — its wave carries `speed: 1.3`, and it is a sheet still arguing
* with the air. This one is over. Everything here is static, and that is the
* point: a settled sheet that ripples is a settled sheet nobody believes.
*
* Which is also why it composes rather than deforming: a landed sheet is a
* gentle curl the stiffness held on to, plus a long slack undulation where
* it bridges the floor. Both already exist, and a deformer that can be
* spelled out of the ones we have does not earn a GLSL twin and a parity
* case.
*/
const settle = {
	id: "settle",
	label: "Settle",
	defaults: settleOptionsSchema.parse({}),
	optionsSchema: settleOptionsSchema,
	signature: ["relax", "lift"],
	progressParam: "relax",
	duration: 2.4,
	loopMode: "yoyo",
	stack(o) {
		const held = o.lift * (1 - o.relax * .55);
		return [{
			type: "curl",
			options: {
				corner: o.corner,
				amount: held * .75,
				radius: .2 + (1 - held) * .14,
				skew: 11
			}
		}, {
			type: "wave",
			options: {
				amplitude: o.slack * (1 - o.relax * .4) * .085,
				wavelength: 1.6,
				speed: 0,
				angle: 22,
				pinnedEdge: "none"
			}
		}];
	}
};
// packages/paperlab/src/behaviors/ribbon.ts
const ribbonOptionsSchema = object({
	/**
	* How much of the drop is lying on the floor, as a fraction of the height.
	*
	* This is the whole image. A strip that stops dead at the ground reads as
	* a strip that was cut to fit; one that arrives with a length to spare and
	* turns over reads as paper meeting a floor, which is the thing the
	* reference installations are actually about.
	*/
	pool: number().min(0).max(.5).default(.16),
	/** How tightly it turns where it lands. Low is a soft slump, high is a curl. */
	curl: number().min(0).max(1).default(.45),
	/** Folds running down the length. A printed strip is never a flat plane. */
	drape: number().min(0).max(1).default(.5)
});
/**
* A strip hung from the ceiling that reaches the floor and keeps going.
*
* The single most striking image in the reference set, and the reason it
* took until now to build is that it needs three separate things that did
* not exist a week ago: a room with a ceiling to hang from, hardware to hang
* BY, and type that can be set down the length of a sheet without looking
* like a caption. It is the payoff for all of them.
*
* The mathematics is not new, which is the point of the contribution ladder.
* A ribbon is a `drape` down its length and a `fold` whose hinge sits at the
* floor line rather than at the sheet's centre — `fold.offset` has always
* been able to say "crease here", and nothing had ever asked it to.
*/
const ribbon = {
	id: "ribbon",
	label: "Ribbon",
	defaults: ribbonOptionsSchema.parse({}),
	optionsSchema: ribbonOptionsSchema,
	/**
	* `curl`, not `pool` — and the reason is tessellation rather than taste.
	*
	* The grid is sized by sampling this parameter from 0 to 1, so it has to
	* BE a 0..1 parameter (a `pool` that stops at 0.5 would be sampled across
	* a range it rejects), and it should be the one that drives the geometry
	* hardest. `curl` opens the crease from a right angle to a fold back on
	* itself, and the sharpest turn is exactly the case that demands the most
	* segments across the hinge.
	*/
	signature: [
		"pool",
		"curl",
		"drape"
	],
	progressParam: "curl",
	duration: 3,
	loopMode: "yoyo",
	stack(o, sheet) {
		const floorLine = -sheet.height / 2 + sheet.height * o.pool;
		const radius = Math.min(.5, Math.max(.02, sheet.height * (.035 - o.curl * .027)));
		/**
		* The hinge does not turn on the spot: it wraps a cylinder of radius
		* `radius / φ`, and the flap leaves that cylinder lower than the crease
		* line by exactly that much.
		*
		* Which means placing the crease AT the floor buries the pool under it.
		* That is what was happening — the pooled length came out about 9cm
		* below the ground on the ribbon stage's own numbers, so the one thing
		* the stage exists to show was inside the floor. The crease goes up by
		* the hinge's own radius so that the POOL lands on the line, which is
		* the thing that has to be true; where the crease sits is arithmetic.
		*/
		const hingeDrop = radius / (Math.PI / 2);
		return [{
			type: "drape",
			options: {
				amplitude: o.drape * .1,
				folds: 2.5,
				falloff: 1.5,
				irregular: .5,
				gather: .22,
				pinnedEdge: "top"
			}
		}, {
			type: "fold",
			options: {
				angle: -90,
				offset: -floorLine - hingeDrop,
				foldAngle: 90,
				radius
			}
		}];
	}
};
// packages/paperlab/src/behaviors/sticker.ts
const stickerOptionsSchema = object({
	/** 0 is stuck flat, 1 is off and gone on the air. Past 0.7 it lets go, past 0.8 it flies away. */
	progress: number().min(0).max(1).default(.4),
	/** Which corner the fingernail gets under. */
	corner: _enum(cornerNames).default("bottom-right"),
	/** Degrees the pull is turned off the corner's diagonal. The drag steers it. */
	skew: number().min(-40).max(40).default(0),
	/**
	* How much the glue fights, 0..1. The front holds while the pull builds,
	* then gives in a jump — stick, slip, stick — and the last edge clings
	* longest before the whole thing snaps free. 0 peels like a label that was
	* never really stuck.
	*/
	tack: number().min(0).max(1).default(.55),
	/** How tightly the lifted part rolls back — small is a tight curl. */
	radius: number().min(.015).max(.3).default(.045),
	/** Degrees off the surface the flap is pulled back to. 180 lays it flat. */
	flap: number().min(90).max(180).default(150)
});
/** Progress at which the last edge lets go; after it, the spring away. */
const STICKER_RELEASE_AT = .7;
/**
* Progress at which the freed sticker takes off; after it, the flight out of
* the shot. Only something stuck to an object flies — see `mount` — so on a
* flat sheet this last stretch is the sticker held still.
*/
const STICKER_FLY_AT = .8;
/** How many times the glue catches on the way across. */
const TEETH = 4;
/** Fraction of each catch spent slipping — short, so it reads as a jump. */
const SLIP = .14;
const CORNER_SIGNS = {
	"top-left": [-1, 1],
	"top-right": [1, 1],
	"bottom-left": [-1, -1],
	"bottom-right": [1, -1]
};
const smooth = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
/**
* Where the peel front actually is for a given pull, and how hard the glue is
* holding it there.
*
* Pure, on purpose. The resistance could have been a spring integrated in the
* frame loop, but then a scrubbed timeline, a shared link and a yoyo loop
* would each show a different peel. As a function of progress the stick-slip
* is the same every time the same pull is asked for, it runs backwards when
* the loop does, and a drag feels it exactly as autoplay shows it: pull
* steadily and the front lags, lags, then jumps.
*
* The front never goes backwards — each catch only slows it — and it never
* gets ahead of the pull.
*/
function stickerFront(progress, tack) {
	const p = clamp01(progress);
	if (p >= .8) return {
		front: 1,
		tension: 0,
		release: 1,
		fly: (p - STICKER_FLY_AT) / .19999999999999996
	};
	if (p >= .7) {
		const t = (p - STICKER_RELEASE_AT) / .10000000000000009;
		const c = 1.2;
		const k = t - 1;
		return {
			front: 1,
			tension: 0,
			release: clamp01(1 + 2.2 * k * k * k + c * k * k),
			fly: 0
		};
	}
	const u = p / STICKER_RELEASE_AT;
	const amplitude = tack * .6 / TEETH;
	const phase = u * TEETH % 1;
	const catchHold = phase < .86 ? phase / .86 : 1 - smooth((phase - .86) / SLIP);
	let front = u - amplitude * catchHold;
	let tension = tack * catchHold;
	const cling = .04 * tack;
	const tail = smooth(clamp01((u - .8) / .2));
	front = Math.min(front, 1 - cling);
	tension = Math.max(tension, tack * tail);
	return {
		front: clamp01(front),
		tension: clamp01(tension),
		release: 0,
		fly: 0
	};
}
/** The direction the front travels — inward from the corner, plus skew. */
function stickerAngle(o, sheet) {
	const [sx, sy] = CORNER_SIGNS[o.corner];
	return Math.atan2(-sy * sheet.height, -sx * sheet.width) * 180 / Math.PI + o.skew;
}
/**
* A sticker coming off: the corner lifts, the glue fights, and it lets go.
*
* On a flat sheet it is a sticker on a table. On a `mount` it is a sticker on
* a lemon, and nothing here changes: the lift is worked out flat, and the
* mount wraps the answer round the object.
*/
const sticker = {
	id: "sticker",
	label: "Sticker peel",
	defaults: stickerOptionsSchema.parse({}),
	optionsSchema: stickerOptionsSchema,
	signature: [
		"progress",
		"tack",
		"corner"
	],
	progressParam: "progress",
	duration: 4.6,
	loopMode: "yoyo",
	stack(o, sheet) {
		const { front, tension, release } = stickerFront(o.progress, o.tack);
		return [{
			type: "lift",
			options: {
				angle: stickerAngle(o, sheet),
				front,
				radius: o.radius,
				flap: o.flap,
				tension,
				release
			}
		}];
	},
	fly: (o) => stickerFront(o.progress, o.tack).fly,
	commit: {
		from: STICKER_RELEASE_AT * .985,
		to: 1,
		duration: 3
	},
	handles: [{
		id: "corner",
		anchor: (o) => {
			const [sx, sy] = CORNER_SIGNS[o.corner];
			return [(sx + 1) / 2, (sy + 1) / 2];
		},
		drag(local, o, sheet) {
			const [sx, sy] = CORNER_SIGNS[o.corner];
			const cx = sx * sheet.width / 2;
			const cy = sy * sheet.height / 2;
			const base = Math.atan2(-cy, -cx);
			const half = (Math.abs(Math.cos(base)) * sheet.width + Math.abs(Math.sin(base)) * sheet.height) / 2;
			const vx = local.x - cx;
			const vy = local.y - cy;
			const along = vx * Math.cos(base) + vy * Math.sin(base);
			const progress = clamp01(along / (4 * half) * STICKER_RELEASE_AT);
			let skew = o.skew;
			if (Math.hypot(vx, vy) > .05 * half) {
				const wrapped = (((Math.atan2(vy, vx) - base) * (180 / Math.PI) + 180) % 360 + 360) % 360 - 180;
				skew = Math.max(-40, Math.min(40, wrapped));
			}
			return {
				progress,
				skew
			};
		}
	}]
};
// packages/paperlab/src/config/schema.ts
/**
* The zod schema is the single source of truth: it validates the public API,
* generates editor panels, defines the `.paper` preset format, and feeds the docs.
* If a feature can't serialize into this schema, it waits.
*
* Every schema here exports BOTH of its types, and the difference is
* load-bearing. `z.infer` is the parsed config — every default filled in,
* every field present — and it is what the renderer reads. `z.input` is what
* a caller is allowed to write, where anything with a default is optional,
* and it is what every public prop must take. Handing a component the
* inferred type instead demands that the caller supply every field of every
* nested object, which turns the documented one-liner into a type error.
*/
const sheetSchema = object({
	/** World units. A letter sheet is ~1 × 1.4, a receipt ~1 × 2.6. */
	width: number().positive().max(20).default(1),
	height: number().positive().max(20).default(1.4),
	/** Visual thickness in mm-ish units; drives edge/shadow treatment, not geometry (yet). */
	thickness: number().min(0).max(2).default(.2),
	/**
	* `'auto'` sizes the grid from the active deformers' needs — genuinely, as
	* of 0.3.0. It asks each one what these options require (a gentle bend and
	* a tight roll are not the same request), takes the densest answer, and
	* snaps it to a ladder so dragging a slider does not rebuild the mesh.
	*
	* It is capped at 72, which is what it used to hand out flat regardless of
	* what was on the sheet, so `'auto'` can only ever subdivide LESS than it
	* did before — a blank sheet drops from 72 a side to 8, and stops being
	* tessellated as finely as a crumpled one.
	*
	* Set a number to take the decision yourself; a deformer's `minSegments`
	* still raises it, because that is a correctness floor rather than a
	* preference.
	*/
	segments: union([literal("auto"), number().int().min(2).max(256)]).default("auto"),
	cornerRadius: number().min(0).max(.5).default(0)
});
const stockNames = [
	"printer",
	"thermal",
	"kraft",
	"newsprint",
	"vellum",
	"photo-gloss",
	"sticker"
];
const stockSchema = _enum(stockNames);
/**
* A watercolour wash, painted under whatever else the sheet carries.
*
* It is a FIELD on every content type rather than a content type of its own,
* and that is the whole design. A wash is a ground, not a subject: the thing
* people want is a letter written over one, a card laid on one, a poster with
* one behind the type. Made a sixth member of the union it would have been
* mutually exclusive with the text it exists to sit behind, and the only way
* to get both would have been to bake the words into an uploaded picture —
* which is exactly the trick this library exists to avoid.
*
* Painted rather than shipped as artwork, for the same reason `DEMO_CARDS`
* are typeset rather than photographed. A bitmap is ~100KB that cannot cross
* a share link, does not survive an export to someone else's codebase, and
* does not know what stock it is lying on. A wash described in nine numbers
* travels anywhere the config does, tints against the paper under it, and
* curls with the mesh because it IS the texture.
*/
const washSchema = object({
	/** The first pigment. */
	color: string().default("#4a5b8c").describe("color"),
	/** The second. Blooms alternate, and overlaps multiply into a third. */
	secondary: string().default("#b06a6a").describe("color"),
	/** How many pools of colour. */
	blooms: number().int().min(1).max(24).default(7),
	/** How far a pool runs before it dries — its size against the sheet. */
	spread: number().min(.1).max(1).default(.7),
	/** Softness of the wet edge. 0 is a hard cut, 1 is a pool still moving. */
	bleed: number().min(0).max(1).default(.5),
	/** How much pigment is in the water. */
	intensity: number().min(0).max(1).default(.55),
	/**
	* Edge darkening — the ring of pigment left where a pool dried.
	*
	* The signature of the medium, and the one thing a plain gradient cannot
	* fake. Without it a wash reads as an airbrush.
	*/
	edge: number().min(0).max(1).default(.6),
	/** Pigment settling into the tooth of the paper. */
	granulation: number().min(0).max(1).default(.35),
	/** Fixed so a preset paints the same wash every time. */
	seed: number().int().min(0).max(99).default(0)
});
const blankContentBase = object({ type: literal("blank") });
const imageContentBase = object({
	type: literal("image"),
	/**
	* Empty means "no picture yet", and renders as bare stock rather than as
	* a failure. That is what lets a built-in preset be an image preset
	* without shipping — or fetching — a photograph: `photo-print` and
	* `postage-stamp` are containers for the caller's own art, handed over via
	* `<PaperField images={...} />` or `content.src`.
	*/
	src: string().default(""),
	fit: _enum(["cover", "contain"]).default("cover"),
	/** Read by the hidden DOM mirror and the no-WebGL fallback. */
	alt: string().optional()
});
const textContentBase = object({
	type: literal("text"),
	text: string().default("Dear reader,"),
	font: string().default("Georgia, \"Times New Roman\", serif"),
	/** px at texture resolution (long edge = 1024 logical px before DPR). */
	size: number().min(8).max(256).default(44),
	weight: number().min(100).max(900).default(400),
	color: string().default("#2b2620").describe("color"),
	align: _enum([
		"left",
		"center",
		"right"
	]).default("left"),
	/** Fraction of the short edge. */
	padding: number().min(0).max(.4).default(.09),
	lineHeight: number().min(.8).max(3).default(1.45),
	/**
	* Letter-spacing, in em. The one control display type cannot do without:
	* a line set large enough to be read across a room needs its tracking
	* pulled IN, and a small line of uppercase small-print needs it pushed
	* out, and neither is achievable by changing the size.
	*/
	tracking: number().min(-.1).max(.6).default(0),
	/**
	* Where the block sits down the sheet.
	*
	* `top` is the old behaviour and stays the default, because a letter
	* starts at the top of the page. `center` is what a card, a label or a
	* poster wants — a block of type optically centred in the sheet rather
	* than hung from its top edge.
	*/
	valign: _enum(["top", "center"]).default("top")
});
/**
* A card: the small stiff printed thing paper is most often cut into.
*
* One type covers the index card, the library due-date card, the museum
* wall label, the telegram slip and the gallery quote sheet, because they
* are the same object — a tracked label, a rule, a body, and a line of small
* print — differing only in which parts are present.
*
* It exists because `text` could not make any of them. `text` sets a block
* of prose in one size and one weight; every artifact above is a
* COMPOSITION, with a hierarchy and a rule in it, and composing one out of
* plain text meant hand-placing newlines and hoping.
*/
const cardContentBase = object({
	type: literal("card"),
	/** Small, tracked, uppercase by convention — the label at the top. */
	title: string().default(""),
	/** The card's reason for existing. */
	body: string().default(""),
	/** Attribution, catalogue number, date — the line in small print at the foot. */
	note: string().default(""),
	/** A hairline under the title. What separates a label from a paragraph. */
	rule: boolean().default(true),
	/**
	* Ruled writing lines behind the body, as on an index card.
	*
	* Drawn UNDER the type and in the stock's own ink at low alpha, so they
	* read as printed on the card rather than as underlines on the words.
	*/
	ruled: boolean().default(false),
	font: string().default("Georgia, \"Times New Roman\", serif"),
	/**
	* Body size, px at texture resolution. Title and note derive from it.
	*
	* Set larger than the `text` default on purpose. A card is a small object
	* read close up, so its type is LARGE relative to the sheet; at the text
	* block's 42 the composition floated in the middle of the card with a
	* third of the stock empty above and below it, which reads as a page that
	* was cropped rather than as a card that was set.
	*/
	size: number().min(8).max(256).default(58),
	color: string().default("#2b2620").describe("color"),
	align: _enum(["left", "center"]).default("left"),
	padding: number().min(0).max(.4).default(.1)
});
const receiptContentBase = object({
	type: literal("receipt"),
	store: string().default("PAPERLAB"),
	address: string().default("124 PAPER ST"),
	items: array(object({
		name: string(),
		price: number()
	})).default([
		{
			name: "CURL, TRUE",
			price: 12
		},
		{
			name: "ROLL, TIGHT",
			price: 8.5
		},
		{
			name: "SHEET, ONE",
			price: .99
		}
	]),
	taxRate: number().min(0).max(1).default(.08),
	barcode: boolean().default(true),
	/** Fixed so presets render deterministically; omit for "now". */
	timestamp: string().optional(),
	footer: string().default("KEEP FOR YOUR RECORDS")
});
/** A ground under the subject, on either side of the sheet. */
const withWash = { wash: washSchema.optional() };
/**
* What every content type carries besides its own subject: what prints on
* the reverse, and what is washed on underneath.
*/
const withBack = {
	back: discriminatedUnion("type", [
		blankContentBase.extend(withWash),
		imageContentBase.extend(withWash),
		textContentBase.extend(withWash),
		cardContentBase.extend(withWash),
		receiptContentBase.extend(withWash)
	]).optional(),
	...withWash
};
const contentSchema = discriminatedUnion("type", [
	blankContentBase.extend(withBack),
	imageContentBase.extend(withBack),
	textContentBase.extend(withBack),
	cardContentBase.extend(withBack),
	receiptContentBase.extend(withBack)
]);
/**
* Every kind of thing that can print on a sheet, in declaration order.
*
* Read off the union rather than written out beside it. The sibling name
* lists here (`stockNames`, `physicsNames`) are the SOURCE their schema is
* built from, so a hand-written array is the single source of truth; this
* one is not — the union is — and a second copy would be free to drift the
* day a sixth content type lands.
*/
const contentNames = contentSchema.options.map((option) => option.shape.type.value);
/**
* One variant's schema, by its `type`.
*
* Exists so that a caller GENERATING UI from the schema — the editor's
* inspector already does this for behaviors, layouts and the stage — can
* reach a content variant without reaching into the union's internals.
* Which member carries which discriminator is the union's own fact to
* state, not a walk's to rediscover.
*/
function contentSchemaFor(type) {
	const option = contentSchema.options.find((candidate) => candidate.shape.type.value === type);
	if (!option) throw new Error(`Unknown content type: ${type}`);
	return option;
}
const paperEdges = [
	"top",
	"right",
	"bottom",
	"left"
];
/**
* Fragment-side effects, composed in registration order into one shader
* program. Stocks contribute defaults (thermal → banding + yellowing);
* explicit surface config overrides per effect.
*/
const surfaceSchema = object({
	/** Paper fiber noise, 0..1. */
	grain: number().min(0).max(1).optional(),
	/** Light passing through the sheet from behind, 0..1. Stock defaults apply. */
	translucency: number().min(0).max(1).optional(),
	/** Torn-edge alpha with a lightened fiber band. */
	deckle: object({
		edges: array(_enum(paperEdges)).default(["bottom"]),
		roughness: number().min(0).max(1).default(.5)
	}).optional(),
	/** Visual AO/highlight companion to the fold deformer. */
	creaseLines: object({
		/** Crease line direction, degrees (0 = horizontal lines). */
		angle: number().min(-360).max(360).default(0),
		/** Positions across the sheet, 0..1 fractions. */
		positions: array(number().min(0).max(1)).default([1 / 3, 2 / 3]),
		strength: number().min(0).max(1).default(.5)
	}).optional(),
	/** Yellowing + foxing spots, 0..1. */
	aging: number().min(0).max(1).optional(),
	/** Reversed front-content ghost on the backside, 0..1. Stock defaults apply. */
	showThrough: number().min(0).max(1).optional(),
	/**
	* Postage-stamp perforation: alpha-punched semicircular holes along chosen
	* edges. `state` flips an edge to a ripped-through profile (torn) — set
	* automatically when a paper detaches from a `sheet` field, manual wins.
	*/
	perforation: object({
		edges: union([array(_enum(paperEdges)), literal("all")]).default("all"),
		/** World units — default tuned to stamp scale. */
		holeRadius: number().min(.002).max(.1).default(.016),
		spacing: number().min(.01).max(.5).default(.055),
		state: object({
			top: _enum(["intact", "torn"]).optional(),
			right: _enum(["intact", "torn"]).optional(),
			bottom: _enum(["intact", "torn"]).optional(),
			left: _enum(["intact", "torn"]).optional()
		}).default({})
	}).optional(),
	/**
	* Cut to the shape of the picture: the sheet keeps only what the content
	* covers, plus a margin of backing round it — a die-cut sticker.
	*
	* The outline comes from the content's own transparency, so a logo on a
	* transparent ground is a logo-shaped sticker, and a photograph (which has
	* none) is a rectangle with a border. The margin is the white vinyl a
	* sticker is cut with, in world units so it is the same width on a small
	* sticker as on a big one.
	*/
	dieCut: object({
		margin: number().min(0).max(.2).default(.022),
		color: string().default("#ffffff").describe("color")
	}).optional()
});
/**
* A crease the paper carries: a line it has been folded along and did not
* fully come back from.
*
* `angle` and `offset` name the line exactly as {@link foldOptionsSchema}
* does — angle is the direction the fold TRAVELS and the crease line runs
* perpendicular to it, offset is the signed distance of that line from the
* sheet's centre along the travel direction. Naming the line in the fold
* deformer's own terms is what lets a remembered crease and a live fold
* recognise each other as the same crease rather than stack into two.
*/
const creaseSchema = object({
	angle: number().min(-360).max(360).default(90),
	offset: number().min(-20).max(20).default(0),
	/**
	* The residual fold angle in degrees, signed — how far open the crease
	* still sits once nothing is holding the paper. This is the whole of what
	* a crease IS: geometry and shading both read it, and it is what makes the
	* field authorable by hand (a dog-ear is a crease with a big `depth` near
	* a corner) rather than only recordable.
	*/
	depth: number().min(-180).max(180).default(12)
});
/**
* What the sheet remembers having been done to it.
*
* Paper is PLASTIC where cloth is elastic: fold it and it keeps the fold.
* Every deformer in the library is a pure function of its options, so a
* sheet folded to 180° and back to 0° comes out of the stack pristine —
* which is right for cloth and wrong for the one material Paperlab models.
* This is the layer that remembers, and it lives beside the stack rather
* than inside it precisely so deformers stay pure.
*/
const memorySchema = object({
	/**
	* How much of a fold this paper keeps, 0..1, over the stock's own
	* {@link Stock.takesSet}. Kraft holds a crease hard; vellum springs most
	* of the way back.
	*/
	set: number().min(0).max(1).optional(),
	/**
	* The creases themselves. Recorded by folding the paper (see
	* `onCrease`), or written by hand — a preset can ship already creased.
	*
	* Capped at four because that is what the crease shader carries, and a
	* cap the schema states is better than one the renderer applies silently.
	*/
	creases: array(creaseSchema).max(4).default([])
});
const behaviorConfigSchema = discriminatedUnion("type", [
	peelOptionsSchema.extend({ type: literal("peel") }),
	unrollOptionsSchema.extend({ type: literal("unroll") }),
	flipOptionsSchema.extend({ type: literal("flip") }),
	letterFoldOptionsSchema.extend({ type: literal("letter-fold") }),
	hangOptionsSchema.extend({ type: literal("hang") }),
	flyOptionsSchema.extend({ type: literal("fly") }),
	fallOptionsSchema.extend({ type: literal("fall") }),
	carryOptionsSchema.extend({ type: literal("carry") }),
	flightOptionsSchema.extend({ type: literal("flight") }),
	crumpleBehaviorOptionsSchema.extend({ type: literal("crumple") }),
	settleOptionsSchema.extend({ type: literal("settle") }),
	ribbonOptionsSchema.extend({ type: literal("ribbon") }),
	stickerOptionsSchema.extend({ type: literal("sticker") })
]);
/** Advanced escape hatch: a raw deformer stack (editing one forks the behavior). */
const deformerInstanceSchema = object({
	type: string(),
	options: record(string(), unknown()).default({}),
	enabled: boolean().default(true)
});
/** Kept in sync with `idleNames` in physics/idle.ts (asserted by test). */
const physicsNames = [
	"none",
	"float",
	"tumble",
	"dangle",
	"taped",
	"breeze"
];
const clothConfigSchema = object({
	type: literal("cloth"),
	pins: _enum([
		"top-edge",
		"top-corners",
		"corner",
		"none"
	]).default("top-edge"),
	wind: number().min(0).max(1).default(.3),
	/** Bend stiffness: 1 = crisp paper, 0 = silk. */
	stiffness: number().min(0).max(1).default(.8),
	gravity: number().min(0).max(2).default(1),
	/** Local-space ground plane the sheet settles onto. */
	floor: number().min(-5).max(0).default(-1.4)
});
/**
* A strip of paper paying off a roll, and the pile it makes when it lands.
*
* The one simulation with a driving body: `scroll` turns the roll, the roll
* extrudes paper, and the paper is left to fall. Bind `scroll` to the page —
* it is a MONOTONIC world-unit figure, not a 0..1 progress, because the sim
* differentiates it and only ever reads the delta.
*/
const stripConfigSchema = object({
	type: literal("strip"),
	/** How far the page has scrolled, in world units of paper asked for. */
	scroll: number().min(-1e3).max(1e3).default(0),
	/** Thin layers and many turns, or few and fat. */
	tightness: number().min(0).max(1).default(.6),
	/** Radius of the cardboard tube — the roll never pays out past it. */
	core: number().min(.01).max(.5).default(.09),
	/** Paper already hanging before the first scroll. A roll always has a leaf out. */
	tail: number().min(0).max(20).default(1.1),
	/** Spacing of the perforations: one sheet's worth of strip, in world units. */
	perforation: number().min(.05).max(5).default(1),
	/**
	* How much a perforation remembers being folded. 0 = a fresh roll, 1 = one
	* that has been used.
	*
	* The default is high on purpose: below about 0.6 the landed paper flops
	* over in flat panels and spreads across the floor, and at 0.7 it holds its
	* folds and stacks into an accordion. The pile is the point.
	*/
	crease: number().min(0).max(1).default(.7),
	/** Bend stiffness between perforations. 1 = card, 0 = cloth. */
	stiffness: number().min(0).max(1).default(.55),
	/** Broadside air drag — what makes paper float down rather than drop. */
	drag: number().min(0).max(1).default(.55),
	gravity: number().min(0).max(2).default(1),
	/**
	* How far below the roll the paper lands. A DISTANCE below the roll's axis,
	* matching `unroll.floor`, not a signed y like `cloth.floor` — the roll
	* family measures drops, and the composition is centred on the origin so
	* an absolute y would not survive the offset anyway.
	*/
	floor: number().min(.1).max(30).default(1.2),
	/** How long the roll coasts after the scroll stops. */
	inertia: number().min(0).max(1).default(.45)
});
const physicsSchema = union([
	_enum(physicsNames),
	literal("cloth").transform(() => clothConfigSchema.parse({ type: "cloth" })),
	literal("strip").transform(() => stripConfigSchema.parse({ type: "strip" })),
	clothConfigSchema,
	stripConfigSchema
]);
const lightingNames = [
	"studio",
	"window",
	"leaves",
	"goldenhour",
	"noir",
	"nave",
	"raking",
	"lightbox"
];
/** Scene-level presentation, serialized with the paper. */
/**
* Overrides on top of a named preset — the Blender-panel half of lighting.
*
* Every field is optional ON PURPOSE. An unset field means "whatever the
* preset says", so a shared link carries the two sliders you actually moved
* rather than a frozen copy of a rig you never touched, and re-basing onto
* another preset keeps your intent instead of your numbers.
*/
const lightSchema = object({
	/** Tone-mapping exposure — the stop the whole picture is printed at. */
	exposure: number().min(.1).max(4).optional(),
	/**
	* The tone curve — the film, where `exposure` is the stop.
	*
	* `filmic` is ACES, which is what every preset used to be pinned to and is
	* kept so a scene tuned against it can say so. On near-white paper it is
	* the wrong film: it desaturates and drags bright neutrals toward
	* yellow-green, which is the sepia cast a lit sheet used to pick up.
	*/
	film: _enum([
		"agx",
		"neutral",
		"filmic"
	]).optional(),
	/** Key light strength. */
	key: number().min(0).max(12).optional(),
	/** Key light colour. */
	color: string().optional().describe("color"),
	/**
	* Where the key stands, degrees around the vertical. 0° is straight in
	* front of the paper (+Z, beside the camera), 90° is off to the right,
	* and ±180° is directly behind it — which is where `nave` puts it, and
	* why that preset is carried by light coming THROUGH the paper.
	*/
	direction: number().min(-180).max(180).optional(),
	/** How high the key stands, degrees above the horizon. */
	height: number().min(-30).max(89).optional(),
	/** Flat fill from every direction at once. Cheap, and it kills form — reach for `studio` first. */
	ambient: number().min(0).max(2).optional(),
	/** The room's own light: an environment map built from `sky`. Directional fill, and the only thing paper's sheen has to reflect. */
	studio: number().min(0).max(3).optional(),
	/** Distance haze, as a multiple of the preset's. 0 clears the air entirely; 2 halves the distance you can see. */
	haze: number().min(0).max(3).optional()
});
/**
* What is behind the sheet.
*
* Optional, and that is deliberate: an unset backdrop means the canvas is
* left exactly as it was found. `<Paper>` has always rendered onto whatever
* is behind it, and a default that painted the frame would change the look
* of every sheet already on a page.
*
* It is part of the CONFIG rather than a preview trick in the editor,
* because the whole export story is that the code you copy makes the picture
* you were looking at. A backdrop that existed only in the editor would make
* the most-photographed part of a composition the one thing that does not
* travel.
*/
const backdropSchema = object({
	/** Behind everything, and behind the picture where it does not reach. */
	color: string().default("#171717").describe("color"),
	/** A URL, or an uploaded picture. Empty is the colour on its own. */
	image: string().default(""),
	fit: _enum(["cover", "contain"]).default("cover"),
	/**
	* Toward the colour, so the paper stays the subject.
	*
	* A backdrop at full strength competes with the sheet in front of it —
	* which is what a real photographer solves by putting the background out
	* of the light, and what this solves by mixing it back toward the ground
	* it sits on.
	*/
	fade: number().min(0).max(1).default(.25),
	/** Out of focus, for the same reason. */
	blur: number().min(0).max(1).default(.2)
});
/**
* The floor under the sheet: off unless a scene asks for it.
*
* A sheet on a black stage has nothing for its light to fall on and nothing
* for a piece it drops to land on — the burn's own ash falls out of the
* frame and into nowhere. A floor answers all three: it takes the contact
* shadow, the warm pool a fire throws, and whatever the paper lets go of.
*
* Off by default because most papers are photographed against nothing at
* all, and a floor that arrived uninvited would change every one of them.
*/
const floorSchema = object({
	enabled: boolean().default(false),
	/** Dark and matte: it is the ground, not the subject. */
	color: string().default("#1a1917").describe("color"),
	/**
	* Where it lies, in the sheet's own space. The contact shadow falls here
	* too, and a simulated sheet stops here — one floor, one height, so paper
	* cannot land through the thing its shadow is on.
	*/
	y: number().min(-4).max(0).default(-1.05),
	/** How rough it is, 0 mirror to 1 chalk. Slate, by default. At 1 it has no highlight at all. */
	roughness: number().min(0).max(1).default(.92)
});
const sceneSchema = object({
	lighting: _enum(lightingNames).default("studio"),
	/** The ground under the sheet — see `floorSchema`. Off unless asked for. */
	floor: floorSchema.prefault({}),
	/** What is behind the sheet. Unset leaves the canvas alone. */
	backdrop: backdropSchema.optional(),
	/**
	* Degrees the whole composition is turned about its vertical axis, so a
	* preset can choose the angle it is READ from.
	*
	* Every camera in the library is fixed and head-on — `<Paper>` sits at
	* `(0, 0.35, 2.4)` looking down -Z, and neither it nor the editor fits a
	* camera to its content. That is the right default for a sheet, which is
	* flat and faces you. It is the wrong one for anything whose shape lives
	* in DEPTH: the `strip` sim folds in z by construction, so head-on its
	* roll and the whole accordion of its pile are edge-on and the preset
	* renders as a blank white column.
	*
	* A camera field would have been the other way to fix it, and is worse: it
	* is meaningless inside `<PaperField>` and `<PaperMesh>`, where the caller
	* owns the camera and there may be a dozen papers sharing it. Turning the
	* paper works everywhere, because it is a property of the paper.
	*
	* Additive with the `rotation` prop rather than overriding it — the prop
	* is the caller's, and a preset does not get to overrule it.
	*/
	turn: number().min(-180).max(180).default(0),
	/**
	* Overrides on the named preset — the same authorable half stage mode has
	* always had, and which a lone sheet had no way to reach.
	*
	* A preset was the starting point everywhere EXCEPT here: a stage could be
	* "nave, but the sun is lower", and a `<Paper>` could only be one of seven
	* rigs exactly as shipped. `<PaperLighting>` has taken these overrides all
	* along; nothing was passing them.
	*/
	light: lightSchema.default({})
});
/** Where on the object something is stuck: around, up, and turned. */
const placement = {
	/** Degrees around the object's long axis, 0 facing the camera. */
	azimuth: number().min(-180).max(180).default(0),
	/** Degrees above the object's middle. */
	elevation: number().min(-85).max(85).default(0),
	/** Degrees turned about its own centre. */
	roll: number().min(-180).max(180).default(0)
};
/**
* Another sticker already on the object — scenery for the one that peels.
*
* Stuck down for good: they wrap, take the skin's texture and cast nothing,
* and they are there so the sticker you peel is one of a collection rather
* than alone on a bare object.
*/
const mountStickerSchema = object({
	/** An image with a transparent ground — a URL or an uploaded data URL. */
	src: string().default(""),
	width: number().min(.05).max(3).default(.4),
	height: number().min(.05).max(3).default(.4),
	...placement,
	/** The white vinyl round the art. */
	margin: number().min(0).max(.2).default(.02)
});
const mountObjectNames = ["lemon", "model"];
/**
* The thing the sheet is stuck to.
*
* Without one, a sheet floats in space — which is what paper does in every
* other preset. With one, the sheet is a sticker: laid onto the object's
* surface along geodesics so it hugs the curve, pressed into its texture
* while it is stuck, and every behavior worked out flat is carried onto the
* curve (`mount/wrap.ts`). A peel on a lemon is a peel on a table, wrapped.
*
* `lemon` is built, not loaded: the library ships no assets and fetches
* none. `model` is any glTF binary you host or upload, normalised to `size`.
*/
const mountSchema = object({
	object: _enum(mountObjectNames).default("lemon"),
	/** A .glb URL or data URL, when `object` is `model`. */
	model: string().default(""),
	/** The object's longest dimension, world units. */
	size: number().min(.2).max(10).default(1.7),
	/** Degrees the object leans, about the axis toward the camera. */
	tilt: number().min(-90).max(90).default(-12),
	/** Degrees it is turned about its own long axis. */
	spin: number().min(-180).max(180).default(0),
	/** The peel's colour. Lemon only. */
	color: string().default("#e8c62e").describe("color"),
	/** How pitted the skin is. Lemon only. */
	pores: number().min(0).max(1).default(.65),
	/** Where the sheet is stuck. */
	...placement,
	elevation: number().min(-85).max(85).default(6),
	roll: number().min(-180).max(180).default(-8),
	/** How much of the surface shows up through the sheet while it is pressed down. */
	press: number().min(0).max(1).default(.22),
	/**
	* What the sheet leaves behind: the skin under it cleaner and glossier, and
	* a trace of adhesive. The proof it was stuck.
	*/
	reveal: number().min(0).max(1).default(.7),
	/**
	* How hard the glue on the collection fights when you peel one by hand,
	* 0..1 — the same stick-slip the `sticker` behavior's `tack` is.
	*/
	tack: number().min(0).max(1).default(.55),
	/** The rest of the collection, stuck down round it — every one of them peelable. */
	stickers: array(mountStickerSchema).max(16).default([])
});
/**
* A state is a set of parameter overrides on the base preset — never a
* separate preset. The base stays the single source of truth; states are
* diffs. Triggers are fixed and built-in for v1 (pointer + pick/drop flow);
* `custom:*` names are the escape hatch for editor v2.
*/
const coreStateNames = [
	"rest",
	"hover",
	"pressed",
	"picked",
	"placed"
];
const isStateName = (s) => coreStateNames.includes(s) || s.startsWith("custom:");
const stateNameSchema = string().refine(isStateName, { message: `state names are ${coreStateNames.join(", ")} or "custom:<name>"` });
const stateTransitionSchema = object({
	duration: number().min(0).max(5).default(.35),
	/** GSAP ease name. */
	ease: string().default("power2.out")
});
const stateDefSchema = object({
	/** Deep-partial override of the paper schema (behavior params, surface, …). */
	overrides: record(string(), unknown()).default({}),
	/** Transition INTO this state. */
	transition: stateTransitionSchema.prefault({}),
	/** Chained actions after arriving. v1: 'emit:<event>' only. */
	onEnter: array(string().regex(/^emit:[\w-]+$/, "v1 actions are \"emit:<event>\"")).default([])
});
const paperStatesSchema = object({
	initial: stateNameSchema.default("rest"),
	states: record(string(), stateDefSchema).default({}).refine((rec) => Object.keys(rec).every(isStateName), { message: `state names are ${coreStateNames.join(", ")} or "custom:<name>"` }),
	/** World-units drag distance that flips pressed → picked (pick-enabled behaviors only). */
	pickThreshold: number().min(.005).max(1).default(.1)
});
const paperConfigSchema = object({
	meta: object({
		name: string().default("untitled"),
		author: string().optional(),
		version: string().default("0"),
		tags: array(string()).default([])
	}).prefault({}),
	sheet: sheetSchema.prefault({}),
	stock: stockSchema.default("printer"),
	content: contentSchema.default({ type: "blank" }),
	/** A behavior OR a raw deformer stack — if both are present, `deformers` wins (it's the fork). */
	behavior: behaviorConfigSchema.optional(),
	deformers: array(deformerInstanceSchema).optional(),
	surface: surfaceSchema.default({}),
	/**
	* What the sheet remembers being folded — creases outlive the fold.
	*
	* Present by default, and on: paper that forgets is the bug this exists
	* to fix, so remembering is not something a preset should have to ask
	* for. `memory: { set: 0 }` is the opt-out, and it is what every sheet in
	* the library did before this shipped.
	*/
	memory: memorySchema.prefault({}),
	physics: physicsSchema.default("none"),
	scene: sceneSchema.prefault({}),
	onTwos: boolean().default(false),
	/** Interaction state machine — overrides-on-base diffs. */
	states: paperStatesSchema.optional(),
	/** What the sheet is stuck to. Absent, it floats — see `mountSchema`. */
	mount: mountSchema.optional()
}).superRefine((config, ctx) => {
	if (typeof config.physics === "object" && config.physics.type === "strip" && (config.behavior || config.deformers)) ctx.addIssue({
		code: ZodIssueCode.custom,
		path: ["physics"],
		message: "the strip simulation and behavior/deformers cannot be used together. The roll owns the vertices, and its rows are chain nodes rather than the sheet's own grid (pick Shape OR Strip)"
	});
	if (config.mount && typeof config.physics === "object") ctx.addIssue({
		code: ZodIssueCode.custom,
		path: ["mount"],
		message: "a mounted sheet cannot also be a cloth or strip simulation. It is stuck to the object (pick Mount OR a simulation)"
	});
	if (config.states) {
		const { states: _states, ...baseSansStates } = config;
		for (const [name, def] of Object.entries(config.states.states)) {
			if (!def) continue;
			if (def.overrides.states !== void 0) {
				ctx.addIssue({
					code: ZodIssueCode.custom,
					path: [
						"states",
						"states",
						name,
						"overrides"
					],
					message: "state overrides cannot override `states` (no nested state machines)"
				});
				continue;
			}
			const candidate = mergeConfig(baseSansStates, def.overrides);
			const result = paperConfigSchema.safeParse(candidate);
			if (!result.success) {
				const first = result.error.issues[0];
				ctx.addIssue({
					code: ZodIssueCode.custom,
					path: [
						"states",
						"states",
						name,
						"overrides"
					],
					message: `state "${name}" overrides don't validate against the paper schema: ${first ? `${first.path.join(".")}: ${first.message}` : "invalid"}`
				});
			}
		}
	}
});
// packages/paperlab/src/config/serialize.ts
/** Parse anything preset-shaped (object or JSON string) into a full, defaulted config. */
function parsePreset(input) {
	const raw = typeof input === "string" ? JSON.parse(input) : input;
	return paperConfigSchema.parse(raw);
}
/** Serialize a config to `.paper` JSON. */
function serializePreset(config) {
	return JSON.stringify(config, null, 2);
}
// packages/paperlab/src/core/normals.ts
/**
* Recompute vertex normals for a sheet, straight over the typed arrays.
*
* Identical arithmetic to `BufferGeometry.computeVertexNormals()` — same
* `cross(C − B, A − B)` per face, same accumulate-then-normalize — and it
* agrees with it bit for bit (`core/normals.test.ts` asserts exact equality,
* not a tolerance). What it does not do is go through `Vector3` and the
* `BufferAttribute` accessors, which is three's cost and not the maths'.
*
* Worth having its own file because of where it sits: this runs once per
* animated sheet per frame in hero mode, over a grid that `segments: 'auto'`
* is allowed to take to 128 (16.6k vertices, 32.8k faces). Measured on a
* `drape + wave` sheet at that ceiling it is 1.37 ms through three and
* 0.18 ms here — normals were three quarters of the cost of a `roll`'s
* frame and are now a tenth of it.
*
* Falls back to three for anything that is not an indexed mesh carrying a
* normal attribute, which is the only shape this fast path knows.
*/
function computeSheetNormals(geometry) {
	const index = geometry.index;
	const normalAttr = geometry.attributes.normal;
	const positionAttr = geometry.attributes.position;
	if (!index || !normalAttr || !positionAttr) {
		geometry.computeVertexNormals();
		return;
	}
	const pos = positionAttr.array;
	const nrm = normalAttr.array;
	const idx = index.array;
	nrm.fill(0);
	for (let i = 0, l = idx.length; i < l; i += 3) {
		const a = idx[i] * 3;
		const b = idx[i + 1] * 3;
		const c = idx[i + 2] * 3;
		const bx = pos[b];
		const by = pos[b + 1];
		const bz = pos[b + 2];
		const cbx = pos[c] - bx;
		const cby = pos[c + 1] - by;
		const cbz = pos[c + 2] - bz;
		const abx = pos[a] - bx;
		const aby = pos[a + 1] - by;
		const abz = pos[a + 2] - bz;
		const nx = cby * abz - cbz * aby;
		const ny = cbz * abx - cbx * abz;
		const nz = cbx * aby - cby * abx;
		nrm[a] = nrm[a] + nx;
		nrm[a + 1] = nrm[a + 1] + ny;
		nrm[a + 2] = nrm[a + 2] + nz;
		nrm[b] = nrm[b] + nx;
		nrm[b + 1] = nrm[b + 1] + ny;
		nrm[b + 2] = nrm[b + 2] + nz;
		nrm[c] = nrm[c] + nx;
		nrm[c + 1] = nrm[c + 1] + ny;
		nrm[c + 2] = nrm[c + 2] + nz;
	}
	for (let i = 0, l = nrm.length; i < l; i += 3) {
		const x = nrm[i];
		const y = nrm[i + 1];
		const z = nrm[i + 2];
		const len = Math.sqrt(x * x + y * y + z * z) || 1;
		nrm[i] = x / len;
		nrm[i + 1] = y / len;
		nrm[i + 2] = z / len;
	}
	normalAttr.needsUpdate = true;
}
// packages/paperlab/src/core/stable.ts
/**
* Deep-equality memo deps, without serializing anything.
*
* Several hooks here need to recompute on the CONTENT of a prop rather than
* on its identity, because the props in question — the paper slots, a
* preset, a content list — are rebuilt as fresh objects on every render of
* whatever is above. The library used to spell that as
* `[JSON.stringify(papers)]`, which reads well and is a trap: a dependency
* array is evaluated on **every render**, so the serialization is paid every
* render whether or not anything changed, and it is paid in garbage rather
* than in time.
*
* That is affordable for a layout's options and ruinous for a paper. An
* image slot carries its bitmap inline as a data URL, so a field of fourteen
* photographs serialized roughly seventeen megabytes per render — and the
* controls that render the most are the continuous ones, which is why
* dragging a speed slider was the way to take the tab out with an
* out-of-memory crash.
*
* `useStable` compares instead of serializing. Nothing is allocated, and the
* comparison short-circuits on `Object.is` at every level, so the common
* case — a fresh wrapper around the same inner objects — costs a handful of
* pointer checks no matter how large the data URL underneath is.
*/
function useStable(value) {
	const held = useRef(value);
	if (!deepEqual(held.current, value)) held.current = value;
	return held.current;
}
/**
* Structural equality over JSON-shaped data, matching what the
* `JSON.stringify` comparison it replaces considered equal.
*
* That last part is the reason for the `undefined` handling below: stringify
* drops a key whose value is `undefined`, so `{a: 1, b: undefined}` and
* `{a: 1}` used to compare equal and must go on doing so — a config that
* spells an absent option either way should not rebuild the field.
*/
function deepEqual(a, b) {
	if (Object.is(a, b)) return true;
	if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
	if (Array.isArray(a) || Array.isArray(b)) {
		if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
		for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
		return true;
	}
	const left = a;
	const right = b;
	const keys = /* @__PURE__ */ new Set();
	for (const key of Object.keys(left)) if (left[key] !== void 0) keys.add(key);
	for (const key of Object.keys(right)) if (right[key] !== void 0) keys.add(key);
	for (const key of keys) if (!deepEqual(left[key], right[key])) return false;
	return true;
}
// packages/paperlab/src/core/sheet.ts
/**
* Resolve the subdivision grid for a sheet.
*
* `minSegments` is the correctness floor the active deformers require, and it
* applies however `segments` is set. `autoSegments` is what those deformers
* WANT for the options they are carrying, and it is what `'auto'` resolves
* to — see `stackAutoSegments` and `core/tessellation.ts`.
*
* Both are per axis, because a demand is a demand along a DIRECTION. A
* banner draped in folds across its width needs those folds resolved across
* and needs almost nothing down its drop; a single number spread by aspect
* ratio gives the drop the density and the folds the leftovers, which is
* both the expensive answer and the wrong-looking one. A bare number is
* still accepted and still means "this many, both ways".
*
* `'auto'` used to hand the long side a flat 72 whatever was on the sheet, so
* a blank page was tessellated exactly as finely as a crumpled one and every
* `minSegments` in the library was dead weight — nothing could ever raise a
* grid that already started at the highest value anyone asked for. It now
* sizes to the work, quantized onto a ladder so that dragging a slider does
* not rebuild the mesh.
*
* Omitting `autoSegments` keeps the old flat 72, which is what a caller with
* no deformer stack in hand should get — this helper is exported, and its
* answer to an unchanged call should not have changed.
*/
function resolveSegments(sheet, minSegments = 2, autoSegments = 72) {
	const [minX, minY] = typeof minSegments === "number" ? [minSegments, minSegments] : minSegments;
	if (sheet.segments !== "auto") return [Math.max(sheet.segments, minX, 2), Math.max(sheet.segments, minY, 2)];
	const [wantX, wantY] = typeof autoSegments === "number" ? spreadByAspect(sheet, quantizeSegments(Math.max(autoSegments, 8))) : [quantizeSegments(Math.max(wantOrFlat(autoSegments[0]), 8)), quantizeSegments(Math.max(wantOrFlat(autoSegments[1]), 8))];
	return [Math.max(wantX, minX, 2), Math.max(wantY, minY, 2)];
}
const wantOrFlat = (n) => Number.isFinite(n) ? n : 8;
function spreadByAspect(sheet, target) {
	const long = Math.max(sheet.width, sheet.height);
	if (!(long > 0)) return [target, target];
	return [Math.round(sheet.width / long * target), Math.round(sheet.height / long * target)];
}
/**
* The point on a sheet's drawn surface at `(u, v)`, in the geometry's local
* space, written into `out`.
*
* `positions` is a `PlaneGeometry`-ordered grid of `cols × rows` vertices —
* the order every sheet in the library is built in, cloth particles and strip
* nodes included. That order runs its rows TOP first, while `v` runs from the
* BOTTOM: `v = 0` is the bottom edge, as it is in the mesh's own `uv`
* attribute and in row 0 of a `DamageSource`. The flip is done here, once, so
* that nothing reading damage at a UV and asking where that is has to know.
*
* Interpolated across the TRIANGLE three draws, not bilinearly across the
* cell. On a flat grid the two agree; on a deformed one they do not, and the
* triangle is what is on screen — an ember that leaves a point a millimetre
* inside the paper is an ember that leaves from behind it.
*
* `u` and `v` are clamped to the sheet.
*/
function surfacePointAt(positions, cols, rows, u, v, out) {
	const fx = Math.min(1, Math.max(0, u)) * (cols - 1);
	const fy = (1 - Math.min(1, Math.max(0, v))) * (rows - 1);
	const ix = Math.min(Math.floor(fx), cols - 2);
	const iy = Math.min(Math.floor(fy), rows - 2);
	const tx = fx - ix;
	const ty = fy - iy;
	const a = (iy * cols + ix) * 3;
	const b = a + cols * 3;
	const c = b + 3;
	const d = a + 3;
	for (let axis = 0; axis < 3; axis++) {
		const pa = positions[a + axis];
		const pb = positions[b + axis];
		const pc = positions[c + axis];
		const pd = positions[d + axis];
		const value = tx + ty <= 1 ? pa + tx * (pd - pa) + ty * (pb - pa) : pc + (1 - tx) * (pb - pc) + (1 - ty) * (pd - pc);
		out.setComponent(axis, value);
	}
	return out;
}
/**
* Geometry factory. The sheet lives in its local XY plane, centered on the
* origin, facing +Z. Deformers displace these vertices; the base (flat)
* positions are kept by the caller for re-deformation each frame.
*/
function createSheetGeometry(sheet, minSegments = 2, autoSegments = 72) {
	const [sx, sy] = resolveSegments(sheet, minSegments, autoSegments);
	return new THREE.PlaneGeometry(sheet.width, sheet.height, sx, sy);
}
// packages/paperlab/src/core/stock.ts
const stocks = {
	printer: {
		id: "printer",
		label: "Printer",
		color: "#fbfaf7",
		roughness: .88,
		opacity: 1,
		translucency: .2,
		inkColor: "#222222",
		banding: 0,
		defaultSurface: { grain: .12 },
		showThrough: 0,
		adhesive: false,
		takesSet: .6
	},
	thermal: {
		id: "thermal",
		label: "Thermal",
		color: "#f6f3e9",
		roughness: .62,
		opacity: 1,
		translucency: .34,
		inkColor: "#3a3a3a",
		banding: .35,
		defaultSurface: { aging: .1 },
		showThrough: .06,
		adhesive: false,
		takesSet: .65
	},
	kraft: {
		id: "kraft",
		label: "Kraft",
		color: "#c9a06c",
		roughness: .96,
		opacity: 1,
		translucency: .08,
		inkColor: "#33261a",
		banding: 0,
		defaultSurface: { grain: .5 },
		showThrough: 0,
		adhesive: false,
		takesSet: .85
	},
	newsprint: {
		id: "newsprint",
		label: "Newsprint",
		color: "#e9e4d6",
		roughness: .95,
		opacity: 1,
		translucency: .38,
		inkColor: "#3d3a34",
		banding: 0,
		defaultSurface: {
			grain: .7,
			aging: .15
		},
		showThrough: .06,
		adhesive: false,
		takesSet: .8
	},
	vellum: {
		id: "vellum",
		label: "Vellum",
		color: "#f4f2ec",
		roughness: .42,
		opacity: .62,
		translucency: .86,
		inkColor: "#4a453d",
		banding: 0,
		defaultSurface: {},
		showThrough: .55,
		adhesive: false,
		takesSet: .25
	},
	"photo-gloss": {
		id: "photo-gloss",
		label: "Photo gloss",
		color: "#ffffff",
		roughness: .22,
		opacity: 1,
		translucency: .03,
		inkColor: "#111111",
		banding: 0,
		defaultSurface: {},
		showThrough: 0,
		adhesive: false,
		takesSet: .3
	},
	sticker: {
		id: "sticker",
		label: "Sticker",
		color: "#ffffff",
		roughness: .3,
		opacity: 1,
		translucency: .06,
		inkColor: "#1a1a1a",
		banding: 0,
		defaultSurface: {},
		showThrough: 0,
		adhesive: true,
		takesSet: .5
	}
};
function getStock(name) {
	return stocks[name];
}
// packages/paperlab/src/mount/stickerArt.ts
/**
* Sticker art for the `peeling-sticker` preset: real marks from the AI and
* design tools of the moment, each set on a die-cut shape the way a laptop
* sticker is. They are EXAMPLES. Every one is swappable for the caller's own
* art, and the editor uploads a replacement in a click.
*
* The marks belong to their owners and are used here to show the effect;
* the shapes and colourways round them are this library's. Plain SVG
* strings, so nothing is fetched and a preset carrying one still works
* offline. Generated from the brands' own SVGs (simple-icons for most,
* and paper.design, quiver.ai and higgsfield.ai for theirs).
*/
const STICKER_ART = {
	paper: `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="384" viewBox="0 0 240 96"><rect x="2" y="2" width="236" height="92" rx="46" fill="#17171c"/><svg x="36" y="18" width="168" height="60" viewBox="0 0 88 24" preserveAspectRatio="xMidYMid meet"><g transform="scale(0.8)"><path d="M34.9805 23.975V2.97656H42.3299C46.6196 2.97656 49.4394 5.52637 49.4394 9.39608C49.4394 13.2658 46.6196 15.8156 42.3299 15.8156H38.4002V23.975H34.9805ZM38.4002 12.6959H42.3299C44.6098 12.6959 45.9597 11.436 45.9597 9.39608C45.9597 7.35623 44.6098 6.12633 42.3299 6.12633H38.4002V12.6959ZM49.2871 16.6255C49.2871 21.1551 52.1369 24.3049 56.2166 24.3049C58.3464 24.3049 60.2063 23.315 61.1062 21.7551V23.9749H64.376V9.24598H61.1062V11.3159C60.2963 9.90594 58.3464 8.91601 56.2166 8.91601C52.1369 8.91601 49.2871 12.0658 49.2871 16.6255ZM56.8765 21.3351C54.3567 21.3351 52.5569 19.3853 52.5569 16.6255C52.5569 13.8657 54.3567 11.8858 56.8765 11.8858C59.4264 11.8858 61.2262 13.8357 61.2262 16.6255C61.2262 19.3853 59.4264 21.3351 56.8765 21.3351ZM67.0505 29.9745V9.24598H70.2903V11.4958C71.1602 9.93593 73.0501 8.91601 75.2099 8.91601C79.2896 8.91601 82.1394 12.0658 82.1394 16.5955C82.1394 21.1551 79.2896 24.3049 75.2099 24.3049C73.0801 24.3049 71.1302 23.315 70.2903 21.8751V29.9745H67.0505ZM70.2003 16.5955C70.2003 19.3853 71.9701 21.3351 74.5199 21.3351C77.0698 21.3351 78.8396 19.3553 78.8396 16.5955C78.8396 13.8357 77.0698 11.8858 74.5199 11.8858C72.0001 11.8858 70.2003 13.8357 70.2003 16.5955ZM83.4049 16.6255C83.4049 21.0651 86.5247 24.3049 90.9344 24.3049C94.1331 24.3049 96.9147 22.428 97.7651 19.6243H94.4187C93.6778 20.7667 92.3991 21.4551 90.9344 21.4551C88.6245 21.4551 86.9746 19.9252 86.6747 17.4954H97.7139C97.7739 17.2254 97.8038 16.8655 97.8038 16.3555C97.8038 11.7658 95.134 8.91601 90.8744 8.91601C86.5547 8.91601 83.4049 12.1258 83.4049 16.6255ZM94.6241 15.0956H86.7947C87.3046 13.0557 88.8345 11.7358 90.8744 11.7358C93.0042 11.7358 94.3541 12.9957 94.6241 15.0956ZM100.068 9.24598V23.9749H103.308V16.4455C103.308 13.6257 104.688 12.0958 107.327 12.0958C108.167 12.0958 108.947 12.2458 109.547 12.3958V9.24598C109.007 9.036 108.287 8.91601 107.537 8.91601C105.618 8.91601 104.118 9.90594 103.308 11.7358V9.24598H100.068Z" fill="#efefe4"></path></g><path d="M3 0H21V13H13V3H3ZM0 3H3V13H13V21H0Z" fill="#81ACEC" shape-rendering="crispEdges"></path></svg></svg>`,
	stripe: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 160 160"><circle cx="80" cy="80" r="78" fill="#635bff"/><svg x="40" y="38" width="80" height="84" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#ffffff"><title>Stripe</title><path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"/></g></svg></svg>`,
	quiver: `<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="336" viewBox="0 0 260 84"><rect x="2" y="2" width="256" height="80" rx="40" fill="#ffffff"/><rect x="2" y="2" width="256" height="80" rx="40" fill="none" stroke="#111" stroke-width="5"/><svg x="28" y="16" width="204" height="52" viewBox="0 -2 110 20" preserveAspectRatio="xMidYMid meet"><g><path fill-rule="evenodd" clip-rule="evenodd" d="M8.00444 0C12.4252 1.26171e-05 16.0088 3.58373 16.0088 8.00444V16.0088H8.00444C3.58373 16.0088 1.26204e-05 12.4252 0 8.00444C0 3.58373 3.58373 0 8.00444 0ZM4.28374 3.80625C3.99031 3.70792 3.71099 3.98775 3.80987 4.281L7.06088 13.9219C7.19639 14.3237 7.79025 14.2263 7.79025 13.8022V7.76177H13.791C14.2155 7.76175 14.3125 7.16708 13.91 7.0322L4.28374 3.80625Z" fill="#111111"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M27.0454 0.913393C31.0401 0.913393 34.0799 3.95153 34.0799 7.92448C34.0799 9.48113 33.6222 10.8912 32.8287 12.034L35.0801 14.3307L33.3754 16L31.1428 13.7225C30.002 14.517 28.5956 14.9745 27.0454 14.9745C23.0508 14.9745 20.011 11.9364 20.011 7.92448C20.011 3.95153 23.0508 0.913394 27.0454 0.913393ZM27.0454 3.38675C24.5512 3.38675 22.6221 5.37322 22.6221 7.92448C22.6221 10.5147 24.5512 12.5012 27.0454 12.5012C27.8905 12.5012 28.6684 12.2731 29.3277 11.8709L26.3283 8.81117L28.033 7.14187L30.9424 10.1098C31.2673 9.46598 31.4493 8.72399 31.4493 7.92448C31.4493 5.37322 29.5396 3.38675 27.0454 3.38675Z" fill="#111111"></path><path d="M39.9165 14.9764C37.3833 14.9764 35.7075 13.0483 35.7075 10.127V4.28445H38.1433V9.97122C38.1433 11.5487 39.1371 12.6588 40.618 12.6588C42.1379 12.6588 43.1512 11.5877 43.1901 9.54277V4.28445H45.6259V14.7621H43.463V12.9509C42.6835 14.2168 41.4364 14.9764 39.9165 14.9764Z" fill="#111111"></path><path d="M47.8277 14.7622V4.28455H50.2635V14.7622H47.8277ZM47.7498 2.57073V0H50.3414V2.57073H47.7498Z" fill="#111111"></path><path d="M55.5447 14.7621L51.3357 4.28445H53.9858L55.8564 9.05589C56.441 10.6529 56.7723 12.0551 56.7723 12.0551C56.7723 12.0551 57.1036 10.6529 57.6881 9.05589L59.5588 4.28445H62.2089L58.0194 14.7621H55.5447Z" fill="#111111"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M67.5862 4.07047C70.4896 4.07047 72.6721 6.23222 72.6721 9.05613C72.6721 9.36774 72.6721 9.89211 72.6721 10.1467H64.6828C64.9556 11.7242 66.1053 12.737 67.7032 12.737C69.0215 12.737 69.9212 12.2218 70.1735 11.3257H72.6491C72.0984 13.5131 70.4322 14.9766 67.7811 14.9766C64.5269 14.9766 62.2471 12.7175 62.2471 9.54301C62.2471 6.38803 64.5854 4.07047 67.5862 4.07047ZM67.5473 6.21275C66.1443 6.21275 65.1895 6.95281 64.7997 8.1408H70.061C70.0025 7.01123 68.9697 6.21275 67.5473 6.21275Z" fill="#111111"></path><path d="M79.5825 4.07031C80.3857 4.07031 80.9917 4.30602 81.4557 4.75294L80.6658 6.73554C80.0006 6.27219 79.3903 6.36672 78.764 6.44629C77.7143 6.57966 76.7375 7.65376 76.7375 9.8155V14.7622H74.3018V4.28453H76.4842V6.13468C77.1077 4.84932 78.199 4.07031 79.5825 4.07031Z" fill="#111111"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M94.1846 14.7615H93.0033L91.34 10.2111H84.9046L83.2329 14.7615H82.1008L87.1952 0.913431H89.041L94.1846 14.7615ZM85.266 9.22721H90.9804L88.1304 1.42997L85.266 9.22721Z" fill="#111111"></path><path d="M100 1.9219H98.0804V13.7776H100V14.7615H95.0287V13.7776H96.9729V1.9219H95.0287V0.913431H100V1.9219Z" fill="#111111"></path><rect x="0" y="0" height="16" fill="none" stroke="var(--color-accent-400)" stroke-width="1" opacity="0" width="16px"></rect><rect y="-2" width="4" height="4" fill="white" stroke="var(--color-accent-400)" stroke-width="1" opacity="0" style="transform:translateX(-2px) scale(0.95);transform-origin:50% 50%;transform-box:fill-box"></rect><rect y="-2" width="4" height="4" fill="white" stroke="var(--color-accent-400)" stroke-width="1" opacity="0" style="transform:translateX(14px) scale(0.95);transform-origin:50% 50%;transform-box:fill-box"></rect><rect y="14" width="4" height="4" fill="white" stroke="var(--color-accent-400)" stroke-width="1" opacity="0" style="transform:translateX(14px) scale(0.95);transform-origin:50% 50%;transform-box:fill-box"></rect><rect y="14" width="4" height="4" fill="white" stroke="var(--color-accent-400)" stroke-width="1" opacity="0" style="transform:translateX(-2px) scale(0.95);transform-origin:50% 50%;transform-box:fill-box"></rect><line y1="-10" y2="0" stroke="var(--color-accent-400)" stroke-width="1" stroke-dasharray="1 1" opacity="0" x1="8" x2="8"></line><line x1="-10" y1="8" x2="0" y2="8" stroke="var(--color-accent-400)" stroke-width="1" stroke-dasharray="1 1" opacity="0"></line></g></svg></svg>`,
	higgsfield: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 160 160"><svg x="0" y="0" width="160" height="160" viewBox="0 0 16 16" preserveAspectRatio="xMidYMid meet"><path d="M7.47059 1.23425C7.73476 0.93209 8.20158 0.93209 8.46575 1.23425L9.29977 2.18819C9.46881 2.38153 9.7328 2.45976 9.97857 2.38935L11.1912 2.04193C11.5753 1.93189 11.968 2.18661 12.0284 2.58495L12.219 3.84255C12.2576 4.09743 12.4378 4.3073 12.6823 4.38217L13.8885 4.75157C14.2706 4.86858 14.4645 5.29716 14.3019 5.66521L13.7886 6.82718C13.6846 7.06268 13.7237 7.33755 13.8893 7.53393L14.7062 8.50288C14.9649 8.80979 14.8985 9.27614 14.5645 9.49705L13.5103 10.1945C13.2966 10.3358 13.1823 10.5884 13.2164 10.844L13.3845 12.1048C13.4378 12.5042 13.1321 12.8603 12.7328 12.8639L11.4724 12.8754C11.2169 12.8777 10.9854 13.0278 10.8772 13.2614L10.3433 14.4138C10.1741 14.7789 9.72624 14.9116 9.38842 14.6968L8.3219 14.0187C8.10574 13.8812 7.8306 13.8812 7.61445 14.0187L6.54792 14.6968C6.21011 14.9116 5.7622 14.7789 5.59307 14.4138L5.05912 13.2614C4.9509 13.0278 4.71944 12.8777 4.46397 12.8754L3.2035 12.8639C2.80424 12.8603 2.49854 12.5042 2.5518 12.1048L2.71995 10.844C2.75403 10.5884 2.63973 10.3358 2.42606 10.1945L1.37182 9.49705C1.03789 9.27614 0.971454 8.80979 1.23019 8.50288L2.04705 7.53393C2.2126 7.33755 2.25176 7.06268 2.14773 6.82718L1.63444 5.66521C1.47185 5.29716 1.66577 4.86858 2.04784 4.75157L3.25406 4.38217C3.49853 4.3073 3.67871 4.09743 3.71735 3.84255L3.90797 2.58495C3.96835 2.18661 4.36106 1.93189 4.74516 2.04193L5.95777 2.38935C6.20354 2.45976 6.46754 2.38153 6.63657 2.18819L7.47059 1.23425Z" fill="#D9D9D9" /> <path d="M7.47059 1.23425C7.73476 0.93209 8.20158 0.93209 8.46575 1.23425L9.29977 2.18819C9.46881 2.38153 9.7328 2.45976 9.97857 2.38935L11.1912 2.04193C11.5753 1.93189 11.968 2.18661 12.0284 2.58495L12.219 3.84255C12.2576 4.09743 12.4378 4.3073 12.6823 4.38217L13.8885 4.75157C14.2706 4.86858 14.4645 5.29716 14.3019 5.66521L13.7886 6.82718C13.6846 7.06268 13.7237 7.33755 13.8893 7.53393L14.7062 8.50288C14.9649 8.80979 14.8985 9.27614 14.5645 9.49705L13.5103 10.1945C13.2966 10.3358 13.1823 10.5884 13.2164 10.844L13.3845 12.1048C13.4378 12.5042 13.1321 12.8603 12.7328 12.8639L11.4724 12.8754C11.2169 12.8777 10.9854 13.0278 10.8772 13.2614L10.3433 14.4138C10.1741 14.7789 9.72624 14.9116 9.38842 14.6968L8.3219 14.0187C8.10574 13.8812 7.8306 13.8812 7.61445 14.0187L6.54792 14.6968C6.21011 14.9116 5.7622 14.7789 5.59307 14.4138L5.05912 13.2614C4.9509 13.0278 4.71944 12.8777 4.46397 12.8754L3.2035 12.8639C2.80424 12.8603 2.49854 12.5042 2.5518 12.1048L2.71995 10.844C2.75403 10.5884 2.63973 10.3358 2.42606 10.1945L1.37182 9.49705C1.03789 9.27614 0.971454 8.80979 1.23019 8.50288L2.04705 7.53393C2.2126 7.33755 2.25176 7.06268 2.14773 6.82718L1.63444 5.66521C1.47185 5.29716 1.66577 4.86858 2.04784 4.75157L3.25406 4.38217C3.49853 4.3073 3.67871 4.09743 3.71735 3.84255L3.90797 2.58495C3.96835 2.18661 4.36106 1.93189 4.74516 2.04193L5.95777 2.38935C6.20354 2.45976 6.46754 2.38153 6.63657 2.18819L7.47059 1.23425Z" fill="url(#paint0_linear_9066_15086)" /> <mask id="mask0_9066_15086" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="1" y="1" width="14" height="14" > <path d="M7.47059 1.23425C7.73476 0.93209 8.20158 0.93209 8.46575 1.23425L9.29977 2.18819C9.46881 2.38153 9.7328 2.45976 9.97857 2.38935L11.1912 2.04193C11.5753 1.93189 11.968 2.18661 12.0284 2.58495L12.219 3.84255C12.2576 4.09743 12.4378 4.3073 12.6823 4.38217L13.8885 4.75157C14.2706 4.86858 14.4645 5.29716 14.3019 5.66521L13.7886 6.82718C13.6846 7.06268 13.7237 7.33755 13.8893 7.53393L14.7062 8.50288C14.9649 8.80979 14.8985 9.27614 14.5645 9.49705L13.5103 10.1945C13.2966 10.3358 13.1823 10.5884 13.2164 10.844L13.3845 12.1048C13.4378 12.5042 13.1321 12.8603 12.7328 12.8639L11.4724 12.8754C11.2169 12.8777 10.9854 13.0278 10.8772 13.2614L10.3433 14.4138C10.1741 14.7789 9.72624 14.9116 9.38842 14.6968L8.3219 14.0187C8.10574 13.8812 7.8306 13.8812 7.61445 14.0187L6.54792 14.6968C6.21011 14.9116 5.7622 14.7789 5.59307 14.4138L5.05912 13.2614C4.9509 13.0278 4.71944 12.8777 4.46397 12.8754L3.2035 12.8639C2.80424 12.8603 2.49854 12.5042 2.5518 12.1048L2.71995 10.844C2.75403 10.5884 2.63973 10.3358 2.42606 10.1945L1.37182 9.49705C1.03789 9.27614 0.971454 8.80979 1.23019 8.50288L2.04705 7.53393C2.2126 7.33755 2.25176 7.06268 2.14773 6.82718L1.63444 5.66521C1.47185 5.29716 1.66577 4.86858 2.04784 4.75157L3.25406 4.38217C3.49853 4.3073 3.67871 4.09743 3.71735 3.84255L3.90797 2.58495C3.96835 2.18661 4.36106 1.93189 4.74516 2.04193L5.95777 2.38935C6.20354 2.45976 6.46754 2.38153 6.63657 2.18819L7.47059 1.23425Z" fill="#D9D9D9" /> <path d="M7.47059 1.23425C7.73476 0.93209 8.20158 0.93209 8.46575 1.23425L9.29977 2.18819C9.46881 2.38153 9.7328 2.45976 9.97857 2.38935L11.1912 2.04193C11.5753 1.93189 11.968 2.18661 12.0284 2.58495L12.219 3.84255C12.2576 4.09743 12.4378 4.3073 12.6823 4.38217L13.8885 4.75157C14.2706 4.86858 14.4645 5.29716 14.3019 5.66521L13.7886 6.82718C13.6846 7.06268 13.7237 7.33755 13.8893 7.53393L14.7062 8.50288C14.9649 8.80979 14.8985 9.27614 14.5645 9.49705L13.5103 10.1945C13.2966 10.3358 13.1823 10.5884 13.2164 10.844L13.3845 12.1048C13.4378 12.5042 13.1321 12.8603 12.7328 12.8639L11.4724 12.8754C11.2169 12.8777 10.9854 13.0278 10.8772 13.2614L10.3433 14.4138C10.1741 14.7789 9.72624 14.9116 9.38842 14.6968L8.3219 14.0187C8.10574 13.8812 7.8306 13.8812 7.61445 14.0187L6.54792 14.6968C6.21011 14.9116 5.7622 14.7789 5.59307 14.4138L5.05912 13.2614C4.9509 13.0278 4.71944 12.8777 4.46397 12.8754L3.2035 12.8639C2.80424 12.8603 2.49854 12.5042 2.5518 12.1048L2.71995 10.844C2.75403 10.5884 2.63973 10.3358 2.42606 10.1945L1.37182 9.49705C1.03789 9.27614 0.971454 8.80979 1.23019 8.50288L2.04705 7.53393C2.2126 7.33755 2.25176 7.06268 2.14773 6.82718L1.63444 5.66521C1.47185 5.29716 1.66577 4.86858 2.04784 4.75157L3.25406 4.38217C3.49853 4.3073 3.67871 4.09743 3.71735 3.84255L3.90797 2.58495C3.96835 2.18661 4.36106 1.93189 4.74516 2.04193L5.95777 2.38935C6.20354 2.45976 6.46754 2.38153 6.63657 2.18819L7.47059 1.23425Z" fill="url(#paint1_linear_9066_15086)" /> </mask> <g mask="url(#mask0_9066_15086)"> <path d="M13.5666 7.90737L13.5559 7.80523C13.4554 6.82497 12.7309 4.9807 10.7211 4.9807C9.22965 4.9807 8.10302 6.27684 7.10874 7.41957C6.31534 8.33471 5.62793 9.11974 4.87153 9.11974C4.67049 9.10123 4.41138 9.01294 4.25279 8.81319C4.10997 8.63194 4.07298 8.39969 4.14697 8.12097C4.26326 7.67965 4.92975 7.27082 5.63308 6.83416C6.01909 6.60191 6.41586 6.35568 6.69089 6.11877C7.48428 5.4452 7.88621 4.9574 7.88621 4.17236C7.88621 3.38733 7.39437 2.99701 6.98183 2.82975C6.15675 2.49536 4.94567 2.69046 4.1735 3.27587C4.05721 3.36882 3.94077 3.45698 3.83495 3.54061C3.05747 4.14919 2.53395 4.56268 1.33333 4.24667V5.51951C2.92527 6.13741 4.26341 4.9574 4.77116 4.41393C5.16247 4.05624 5.57501 3.84717 5.88188 3.84717H5.8978C6.03531 3.85183 6.1516 3.8983 6.23635 3.98193C6.37387 4.12136 6.42678 4.28396 6.40025 4.46507C6.34203 4.84607 5.89249 5.29192 5.06741 5.77972C4.09951 6.35115 2.48119 7.3081 2.35414 8.51129C2.25893 9.37543 2.76668 10.2394 3.56007 10.5738C5.41112 11.345 6.53776 10.0164 7.73293 8.61343C8.64791 7.53103 9.51529 6.50443 10.7212 6.50443C11.8054 6.50443 12.2073 7.29412 12.2073 7.79124V7.88886L12.1015 7.90737C9.47299 8.3162 8.03964 10.481 8.03964 11.4798C8.03964 12.4785 9.00223 13.3334 10.1869 13.3334C11.5727 13.3334 13.2862 12.2928 13.5612 9.36611L13.5719 9.2593H20V7.9075L13.5666 7.90737ZM12.1332 9.40779C11.9217 11.1591 10.9009 11.9768 10.2822 11.9768C10.0018 11.9768 9.61051 11.7723 9.61051 11.3915C9.61051 10.9641 10.3351 9.668 11.964 9.28247L12.1544 9.24066L12.1332 9.40779Z" fill="url(#paint2_linear_9066_15086)" /> </g> <defs> <linearGradient id="paint0_linear_9066_15086" x1="7.96817" y1="0.677645" x2="7.96817" y2="15.3354" gradientUnits="userSpaceOnUse"> <stop offset="0.109375" stop-color="#BEDD4C" /> <stop offset="1" stop-color="#377D01" /> </linearGradient> <linearGradient id="paint1_linear_9066_15086" x1="7.96817" y1="0.677645" x2="7.96817" y2="15.3354" gradientUnits="userSpaceOnUse"> <stop offset="0.109375" stop-color="#BEDD4C" /> <stop offset="1" stop-color="#377D01" /> </linearGradient> <linearGradient id="paint2_linear_9066_15086" x1="1.33333" y1="2.66669" x2="14.3333" y2="14.3334" gradientUnits="userSpaceOnUse"> <stop stop-color="white" stop-opacity="0.16" /> <stop offset="0.349886" stop-color="white" /> <stop offset="1" stop-color="white" stop-opacity="0" /> </linearGradient> </defs></svg></svg>`,
	anthropic: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="744" viewBox="0 0 200 186"><path d="M100 178 C 40 138 8 104 8 64 C 8 30 34 8 62 8 C 80 8 93 18 100 32 C 107 18 120 8 138 8 C 166 8 192 30 192 64 C 192 104 160 138 100 178 Z" fill="#d97757"/><svg x="58" y="40" width="84" height="84" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#f5efe6"><title>Anthropic</title><path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z"/></g></svg></svg>`,
	openai: `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="768" viewBox="0 0 200 192"><path d="M100.00,8.00 L125.86,68.40 L191.30,74.33 L141.85,117.60 L156.43,181.67 L100.00,148.00 L43.57,181.67 L58.15,117.60 L8.70,74.33 L74.14,68.40 Z" fill="#0d0d0d" stroke="#0d0d0d" stroke-width="14" stroke-linejoin="round"/><svg x="66" y="72" width="68" height="68" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#ffffff"><title>OpenAI</title><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></g></svg></svg>`,
	perplexity: `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" viewBox="0 0 180 180"><path d="M90.00,4.00 L104.05,19.38 L122.91,10.55 L130.00,30.13 L150.81,29.19 L149.87,50.00 L169.45,57.09 L160.62,75.95 L176.00,90.00 L160.62,104.05 L169.45,122.91 L149.87,130.00 L150.81,150.81 L130.00,149.87 L122.91,169.45 L104.05,160.62 L90.00,176.00 L75.95,160.62 L57.09,169.45 L50.00,149.87 L29.19,150.81 L30.13,130.00 L10.55,122.91 L19.38,104.05 L4.00,90.00 L19.38,75.95 L10.55,57.09 L30.13,50.00 L29.19,29.19 L50.00,30.13 L57.09,10.55 L75.95,19.38 Z" fill="#20808d" stroke="#20808d" stroke-width="6" stroke-linejoin="round"/><svg x="50" y="50" width="80" height="80" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#fbfaf4"><title>Perplexity</title><path d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"/></g></svg></svg>`,
	huggingface: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 160 160"><circle cx="80" cy="80" r="78" fill="#ff9d00"/><svg x="30" y="30" width="100" height="100" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#1b1b1b"><title>Hugging Face</title><path d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624"/></g></svg></svg>`,
	figma: `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 150 150"><rect x="2" y="2" width="146" height="146" rx="34" fill="#1e1e1e"/><svg x="35" y="30" width="80" height="90" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#ffffff"><title>Figma</title><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></g></svg></svg>`,
	vercel: `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 150 150"><circle cx="75" cy="75" r="73" fill="#ffffff"/><circle cx="75" cy="75" r="73" fill="none" stroke="#000" stroke-width="5"/><svg x="38" y="34" width="74" height="74" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#000000"><title>Vercel</title><path d="m12 1.608 12 20.784H0Z"/></g></svg></svg>`,
	linear: `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="440" viewBox="0 0 170 110"><rect x="2" y="2" width="166" height="106" rx="53" fill="#5e6ad2"/><svg x="57" y="27" width="56" height="56" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#ffffff"><title>Linear</title><path d="M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"/></g></svg></svg>`,
	cursor: `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 150 150"><path d="M75.00,6.00 L94.90,29.96 L125.91,27.09 L123.04,58.10 L147.00,78.00 L123.04,97.90 L125.91,128.91 L94.90,126.04 L75.00,150.00 L55.10,126.04 L24.09,128.91 L26.96,97.90 L3.00,78.00 L26.96,58.10 L24.09,27.09 L55.10,29.96 Z" fill="#e8483b" stroke="#e8483b" stroke-width="10" stroke-linejoin="round"/><svg x="43" y="45" width="64" height="64" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet"><g fill="#ffffff"><title>Cursor</title><path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/></g></svg></svg>`
};
/** One sticker, as a data URL an image content or a mount sticker can take as `src`. */
function stickerArt(name) {
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(STICKER_ART[name])}`;
}
// packages/paperlab/src/config/presets/index.ts
/**
* Built-in `.paper` presets. A preset is the serialized closure of one Paper —
* the unit of saving, sharing, and code export. Stored as plain JSON-safe
* objects, validated on access.
*/
const builtins = {
	/**
	* A sticker peeling off a lemon — the one preset where the paper is stuck
	* to something.
	*
	* Everything that sells it is about the lemon, not the sticker. The sticker
	* is laid onto the fruit along geodesics so it hugs the curve instead of
	* sitting on it like a card; it is pressed into the skin, so the pores come
	* up through the vinyl; the glue fights at the front before it lets go; and
	* the skin it leaves is paler and glossier than the skin round it. The
	* lemon is built rather than scanned, so the preset ships no asset and
	* fetches nothing. The stickers are real marks, as examples: swap any of
	* them for your own art.
	*
	* Lit raking, black behind: the grazing key is what makes the skin and
	* the peel read as relief.
	*/
	"peeling-sticker": {
		meta: {
			name: "Peeling sticker",
			tags: [
				"sticker",
				"peel",
				"mount",
				"hero"
			]
		},
		sheet: {
			width: .43,
			height: .172,
			thickness: .06
		},
		stock: "sticker",
		content: {
			type: "image",
			src: stickerArt("paper"),
			fit: "contain",
			alt: "A Paper sticker"
		},
		behavior: {
			type: "sticker",
			progress: .42,
			corner: "top-left",
			tack: .6,
			radius: .03,
			flap: 150
		},
		surface: { dieCut: { margin: .012 } },
		mount: {
			object: "lemon",
			size: 1.05,
			pores: .5,
			tilt: -14,
			azimuth: 0,
			elevation: 4,
			roll: -8,
			stickers: [
				{
					src: stickerArt("stripe"),
					width: .167,
					height: .167,
					azimuth: -34,
					elevation: 34,
					roll: 12
				},
				{
					src: stickerArt("openai"),
					width: .186,
					height: .18,
					azimuth: 16,
					elevation: 38,
					roll: 14
				},
				{
					src: stickerArt("quiver"),
					width: .347,
					height: .112,
					azimuth: 22,
					elevation: -30,
					roll: -16
				},
				{
					src: stickerArt("higgsfield"),
					width: .167,
					height: .167,
					azimuth: 58,
					elevation: 18,
					roll: 10
				},
				{
					src: stickerArt("anthropic"),
					width: .186,
					height: .174,
					azimuth: -56,
					elevation: -6,
					roll: -12
				},
				{
					src: stickerArt("perplexity"),
					width: .174,
					height: .174,
					azimuth: -22,
					elevation: -46,
					roll: 6
				},
				{
					src: stickerArt("huggingface"),
					width: .161,
					height: .161,
					azimuth: 70,
					elevation: -22,
					roll: -8
				},
				{
					src: stickerArt("figma"),
					width: .136,
					height: .136,
					azimuth: -80,
					elevation: 30,
					roll: -10
				},
				{
					src: stickerArt("vercel"),
					width: .124,
					height: .124,
					azimuth: 44,
					elevation: 44,
					roll: 0
				},
				{
					src: stickerArt("linear"),
					width: .174,
					height: .112,
					azimuth: -88,
					elevation: -34,
					roll: 20
				},
				{
					src: stickerArt("cursor"),
					width: .136,
					height: .136,
					azimuth: 95,
					elevation: 42,
					roll: 8
				}
			]
		},
		scene: {
			lighting: "raking",
			backdrop: {
				color: "#000000",
				fade: 0,
				blur: 0
			},
			light: {
				exposure: 1.25,
				studio: .6
			}
		}
	},
	"receipt-unroll": {
		meta: {
			name: "Receipt unroll",
			tags: [
				"receipt",
				"unroll",
				"hero"
			]
		},
		sheet: {
			width: 1,
			height: 2.6
		},
		stock: "thermal",
		content: {
			type: "receipt",
			store: "nawwara.studio",
			address: "124 Paper St",
			items: [
				{
					name: "Curl, true",
					price: 12
				},
				{
					name: "Roll, tight",
					price: 8.5
				},
				{
					name: "Sheet, one",
					price: .99
				}
			],
			timestamp: "11.07.2026 18:42"
		},
		behavior: {
			type: "unroll",
			progress: .55,
			tightness: .55,
			sway: .3
		},
		surface: { deckle: {
			edges: ["bottom"],
			roughness: .6
		} }
	},
	/**
	* A roll on a holder with a leaf already out, meant to be driven by scroll:
	* bind `behavior.progress` to how far down the page you are and the paper
	* pays out while the roll runs down toward its tube.
	*
	* The three parts that make it read as a real roll rather than a curled
	* sheet: `fixed` keeps the roll on its holder and moves the paper instead,
	* `tail` means there is always a leaf to take hold of, and `floor` gives
	* the drop somewhere to land — paper that reaches the ground creases and
	* lies down rather than hanging into the void forever. A `core` a third of
	* the full radius is a real cardboard tube, so the roll still looks like a
	* roll after it has been used down.
	*/
	"paper-roll": {
		meta: {
			name: "Paper roll",
			tags: [
				"roll",
				"unroll",
				"scroll",
				"hero"
			]
		},
		sheet: {
			width: 1,
			height: 5
		},
		stock: "newsprint",
		content: { type: "blank" },
		behavior: {
			type: "unroll",
			progress: .25,
			tightness: .8,
			sway: .15,
			from: "top",
			fixed: true,
			core: .12,
			tail: .5,
			floor: 2.4
		},
		surface: { deckle: {
			edges: ["bottom"],
			roughness: .5
		} }
	},
	/**
	* The one that is a SIMULATION rather than a shape.
	*
	* `paper-roll` above draws this same object with a deformer stack, and for
	* a roll paying out against a wall that is the cheaper and better answer.
	* This preset exists for the half that geometry cannot reach: what happens
	* once the paper hits the ground. A deformer can bend a sheet along a curve
	* you have already chosen; it cannot discover that a strip under
	* compression buckles at its weakest hinge, and it cannot let one fold land
	* on the one beneath it. Both of those are what a pile IS.
	*
	* Bind `physics.scroll` to the page and the roll turns:
	*
	* ```tsx
	* const [scroll, setScroll] = useState(0)
	* useEffect(() => {
	*   const onScroll = () => setScroll(window.scrollY / 120)
	*   window.addEventListener('scroll', onScroll, { passive: true })
	*   return () => window.removeEventListener('scroll', onScroll)
	* }, [])
	* <Paper preset="toilet-roll" physics={{ type: 'strip', scroll }} />
	* ```
	*
	* It is a MONOTONIC world-unit number, not a 0..1 progress — the sim
	* differentiates it, so scrolling back up rewinds the roll and drags the
	* pile taut before it lifts.
	*
	* The proportions are the real object's: a panel as wide as it is long, so
	* `perforation` equals the sheet width and the strip tears into squares.
	*/
	"toilet-roll": {
		meta: {
			name: "Toilet roll",
			tags: [
				"roll",
				"scroll",
				"simulation",
				"hero"
			]
		},
		sheet: {
			width: .6,
			height: 14
		},
		stock: "printer",
		content: { type: "blank" },
		physics: {
			type: "strip",
			scroll: 0,
			tightness: .65,
			core: .12,
			tail: .9,
			perforation: .6,
			crease: .9,
			stiffness: .4,
			drag: .85,
			gravity: 1,
			floor: .85,
			inertia: .5
		},
		surface: { grain: .25 },
		scene: { turn: 25 }
	},
	"letter-fold": {
		meta: {
			name: "Letter fold",
			tags: ["fold", "text"]
		},
		sheet: {
			width: 1,
			height: 1.4
		},
		stock: "printer",
		content: {
			type: "text",
			text: "Dear you,\n\nSome things are worth folding carefully.\n\nYours,\nN."
		},
		behavior: {
			type: "letter-fold",
			progress: .4,
			crease: .3
		},
		memory: { creases: [{
			angle: 270,
			offset: 1.4 / 6,
			depth: 13
		}, {
			angle: 90,
			offset: 1.4 / 6,
			depth: 11
		}] }
	},
	/**
	* The wash, shown rather than described.
	*
	* A `wash` is a field on every content type, which means it is reachable
	* from any preset and discoverable from none — a toggle three folders down
	* is not an argument for the feature. This is the argument: type set over
	* paint, on cotton, deckled, with the paper still showing through both.
	*/
	"washed-letter": {
		meta: {
			name: "Washed letter",
			tags: ["wash", "text"]
		},
		sheet: {
			width: 1.05,
			height: 1.45
		},
		stock: "printer",
		content: {
			type: "text",
			text: "Painted first,\nwritten after.",
			font: "Georgia, \"Times New Roman\", serif",
			size: 52,
			valign: "center",
			align: "center",
			wash: {
				color: "#5b6f9a",
				secondary: "#c08a86",
				blooms: 6,
				spread: .85,
				intensity: .5,
				seed: 3
			}
		},
		behavior: {
			type: "peel",
			progress: .12,
			corner: "bottom-right",
			radius: .3
		},
		surface: {
			grain: .35,
			deckle: {
				edges: ["bottom", "right"],
				roughness: .45
			}
		}
	},
	"vintage-note": {
		meta: {
			name: "Vintage note",
			tags: ["aging", "text"]
		},
		sheet: {
			width: 1.1,
			height: 1.4
		},
		stock: "newsprint",
		content: {
			type: "text",
			text: "FOUND, ONE PAPER ENGINE.\n\nReward if returned to the web.",
			font: "Georgia, serif",
			size: 40
		},
		behavior: {
			type: "peel",
			progress: .18,
			corner: "top-right",
			radius: .22
		},
		surface: {
			aging: .55,
			grain: .6,
			deckle: {
				edges: ["top", "bottom"],
				roughness: .4
			}
		}
	},
	"hero-peel": {
		meta: {
			name: "Hero peel",
			tags: [
				"peel",
				"card",
				"hero"
			]
		},
		sheet: {
			width: 1.5,
			height: 1
		},
		stock: "photo-gloss",
		content: {
			type: "card",
			title: "Print no. 4",
			body: "Lift the corner.",
			note: "Gloss, 240gsm",
			align: "center"
		},
		behavior: {
			type: "peel",
			progress: .35,
			corner: "bottom-right",
			radius: .16
		}
	},
	"page-flip": {
		meta: {
			name: "Page flip",
			tags: ["flip", "text"]
		},
		sheet: {
			width: 1,
			height: 1.4
		},
		stock: "printer",
		content: {
			type: "text",
			text: "Chapter One\n\nIt was a paper town, and everything in it folded."
		},
		behavior: {
			type: "flip",
			progress: .3,
			spine: "left",
			radius: .3
		}
	},
	"hanging-poster": {
		meta: {
			name: "Hanging poster",
			tags: [
				"hang",
				"text",
				"wind"
			]
		},
		sheet: {
			width: 1.1,
			height: 1.55
		},
		stock: "printer",
		content: {
			type: "text",
			text: "THE\nPAPER\nSHOW",
			size: 96,
			align: "center",
			valign: "center",
			tracking: .08,
			lineHeight: 1.15
		},
		behavior: {
			type: "hang",
			wind: .45,
			sag: .3
		}
	},
	"pinned-sheet": {
		meta: {
			name: "Pinned sheet",
			tags: [
				"cloth",
				"wind",
				"interactive"
			]
		},
		sheet: {
			width: 1.2,
			height: 1.5
		},
		stock: "printer",
		content: {
			type: "text",
			text: "Grab me.\n\n(cloth: pinned at the top edge,\nwind from the left)",
			size: 40
		},
		physics: {
			type: "cloth",
			pins: "top-edge",
			wind: .45,
			stiffness: .8,
			gravity: 1,
			floor: -1.4
		}
	},
	"flying-note": {
		meta: {
			name: "Flying note",
			tags: [
				"fly",
				"tumble",
				"text"
			]
		},
		sheet: {
			width: 1,
			height: .7
		},
		stock: "printer",
		content: {
			type: "text",
			text: "meet me where\nthe paper lands",
			size: 52,
			align: "center",
			padding: .16
		},
		behavior: {
			type: "fly",
			flutter: .55,
			curve: .45
		},
		physics: "tumble"
	},
	"blank-sheet": {
		meta: {
			name: "Blank sheet",
			tags: ["starter"]
		},
		stock: "printer"
	},
	"postage-stamp": {
		meta: {
			name: "Postage stamp",
			tags: [
				"sticker",
				"stamp",
				"states",
				"sheet"
			]
		},
		sheet: {
			width: .64,
			height: .78,
			thickness: .08
		},
		stock: "sticker",
		content: {
			type: "image",
			fit: "cover",
			alt: "A postage stamp"
		},
		behavior: {
			type: "peel",
			progress: 0,
			corner: "auto",
			radius: .12
		},
		surface: { perforation: {
			edges: "all",
			holeRadius: .014,
			spacing: .05
		} },
		states: {
			initial: "rest",
			states: {
				hover: {
					overrides: { behavior: { progress: .22 } },
					transition: {
						duration: .25,
						ease: "power2.out"
					}
				},
				pressed: {
					overrides: { behavior: { progress: .5 } },
					transition: {
						duration: .16,
						ease: "power3.out"
					}
				},
				placed: {
					overrides: {},
					onEnter: ["emit:postmark"]
				}
			},
			pickThreshold: .08
		}
	},
	"photo-print": {
		meta: {
			name: "Photo print",
			tags: ["image", "starter"]
		},
		sheet: {
			width: 1.2,
			height: .9
		},
		stock: "photo-gloss",
		content: {
			type: "image",
			fit: "cover",
			alt: "A photographic print"
		},
		deformers: [{
			type: "bend",
			options: {
				curvature: .35,
				angle: 0
			}
		}]
	},
	"crumpled-note": {
		meta: {
			name: "Crumpled note",
			tags: [
				"crumple",
				"text",
				"handled"
			]
		},
		sheet: {
			width: 1.1,
			height: 1.4
		},
		stock: "printer",
		content: {
			type: "text",
			text: "I wrote it out three times\nand threw all three away.",
			size: 42
		},
		behavior: {
			type: "crumple",
			progress: .62,
			coarseness: .4,
			ball: .55
		},
		surface: {
			grain: .5,
			aging: .18
		}
	},
	/**
	* The second after the fall. `fall` is a sheet still arguing with the air;
	* this one has stopped — which is the half of the story the library could
	* not tell, and the half every paper installation is actually made of.
	*/
	/**
	* A strip hung the full drop of a room. Tall and narrow on purpose: the
	* proportion IS the object, and a ribbon that is not much longer than it
	* is wide is a poster.
	*/
	"paper-ribbon": {
		meta: {
			name: "Paper ribbon",
			tags: [
				"ribbon",
				"hang",
				"text"
			]
		},
		sheet: {
			width: .85,
			height: 6.4
		},
		stock: "printer",
		content: {
			type: "text",
			text: "the paper\nkept going\nlong after\nthe floor\nran out",
			size: 34,
			align: "center",
			valign: "center",
			lineHeight: 1.5,
			tracking: .02
		},
		behavior: {
			type: "ribbon",
			pool: .17,
			curl: .42,
			drape: .55
		},
		surface: { grain: .18 }
	},
	"settled-sheet": {
		meta: {
			name: "Settled sheet",
			tags: [
				"settle",
				"floor",
				"text"
			]
		},
		sheet: {
			width: 1.2,
			height: .9
		},
		stock: "printer",
		content: {
			type: "card",
			title: "Found",
			body: "on the floor, face up,\nwhere somebody dropped it.",
			note: "no. 31"
		},
		behavior: {
			type: "settle",
			relax: .6,
			lift: .5,
			slack: .45
		},
		surface: { grain: .2 }
	},
	"typed-note": {
		meta: {
			name: "Typed note",
			tags: ["text", "starter"]
		},
		sheet: {
			width: 1,
			height: 1.4
		},
		stock: "printer",
		content: {
			type: "text",
			text: "Dear reader,\n\nPaper is the product. Everything else hangs off the sheet.\n\n— Paperlab"
		}
	}
};
/** User presets registered at runtime (the editor persists these to localStorage). */
const userPresets = /* @__PURE__ */ new Map();
function getPreset(name) {
	const raw = builtins[name] ?? userPresets.get(name);
	if (!raw) throw new Error(`[paperlab] Unknown preset "${name}". Registered: ${listPresets().join(", ")}`);
	return paperConfigSchema.parse(raw);
}
/** Register a user preset (validated). Built-in names are reserved. */
function registerPreset(name, input) {
	if (name in builtins) throw new Error(`[paperlab] "${name}" is a built-in preset. Pick another name.`);
	paperConfigSchema.parse(input);
	userPresets.set(name, input);
}
function unregisterPreset(name) {
	userPresets.delete(name);
}
function isBuiltinPreset(name) {
	return name in builtins;
}
function listPresets() {
	return [...Object.keys(builtins), ...userPresets.keys()];
}
/**
* A collision-free preset name built from `base`: `base`, else `base 2`,
* `base 3`, … The disambiguating suffix always grows from the SAME base — a
* name derived from a synthetic base (e.g. an untitled import → "imported")
* must not fall back to the original when it collides. `taken` reports whether
* a candidate is already used (built-in or user preset).
*/
function uniquePresetName(base, taken) {
	if (!taken(base)) return base;
	let n = 2;
	let name = `${base} ${n}`;
	while (taken(name)) name = `${base} ${++n}`;
	return name;
}
// packages/paperlab/src/content/receipt.ts
function receiptTotals(content) {
	const subtotal = content.items.reduce((sum, item) => sum + item.price, 0);
	const tax = subtotal * content.taxRate;
	return {
		subtotal,
		tax,
		total: subtotal + tax
	};
}
/** Deterministic bar widths from a string — stylized Code-128 look. */
function barcodeBars(seed) {
	let h = 2166136261;
	for (let i = 0; i < seed.length; i++) {
		h ^= seed.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	const bars = [
		2,
		1,
		1,
		4
	];
	for (let i = 0; i < 30; i++) {
		h = Math.imul(h ^ h >>> 15, 2246822519);
		bars.push(1 + Math.abs(h) % 4);
	}
	bars.push(2, 3, 3, 1, 1, 2);
	return bars;
}
const money = (v) => v.toFixed(2);
/**
* The procedural receipt: store header, line items, totals, barcode,
* timestamp, footer. Pairs with `deckle: { edges: ['bottom'] }` for the
* jagged thermal tear. One-liner meme potential by design.
*/
function paintReceipt(ctx, w, h, content, stock) {
	const ink = stock.inkColor;
	const pad = w * .09;
	const colWidth = w - pad * 2;
	const base = Math.round(w / 15);
	const mono = (size, weight = 400) => `${weight} ${size}px ui-monospace, Menlo, Consolas, monospace`;
	let y = h * .045;
	const line = (step = 1.6) => y += base * step;
	const center = (text, size = base, weight = 400) => {
		ctx.font = mono(size, weight);
		ctx.textAlign = "center";
		ctx.fillText(text, w / 2, y);
	};
	const row = (left, right, size = base) => {
		ctx.font = mono(size);
		ctx.textAlign = "left";
		ctx.fillText(left, pad, y);
		ctx.textAlign = "right";
		ctx.fillText(right, w - pad, y);
	};
	const divider = () => {
		ctx.font = mono(base);
		ctx.textAlign = "center";
		ctx.fillText("- ".repeat(Math.floor(colWidth / (base * 1.1))).trim(), w / 2, y);
	};
	ctx.fillStyle = ink;
	ctx.textBaseline = "top";
	center(content.store.toUpperCase(), base * 1.5, 700);
	line(2.4);
	center(content.address.toUpperCase());
	line(1.8);
	divider();
	line(1.8);
	for (const item of content.items) {
		row(item.name.toUpperCase(), money(item.price));
		line();
	}
	line(.4);
	divider();
	line(1.8);
	const totals = receiptTotals(content);
	row("SUBTOTAL", money(totals.subtotal));
	line();
	row(`TAX ${(content.taxRate * 100).toFixed(0)}%`, money(totals.tax));
	line();
	row("TOTAL", money(totals.total), base * 1.15);
	line(2);
	center(content.timestamp ?? (/* @__PURE__ */ new Date()).toLocaleString("en-GB"), base * .9);
	line(2.2);
	if (content.barcode) {
		const bars = barcodeBars(content.store);
		const modules = bars.reduce((a, b) => a + b, 0);
		const module = colWidth * .85 / modules;
		const barH = base * 3.2;
		let x = (w - modules * module) / 2;
		bars.forEach((width, i) => {
			if (i % 2 === 0) ctx.fillRect(x, y, width * module, barH);
			x += width * module;
		});
		y += barH;
		line(1.8);
	}
	center(content.footer.toUpperCase(), base * .9);
}
// packages/paperlab/src/content/type.ts
/**
* Line breaking, shared by every content type that sets prose.
*
* It lives on its own because `paintText` and `paintCard` were about to
* carry two copies of it, and two copies of a line-breaker is two answers to
* "where does this wrap" — which on a sheet that CURLS is not a cosmetic
* disagreement: the reader sees the break land on a fold.
*/
/**
* Wrap a paragraph to a measure, breaking a word that cannot fit on its own.
*
* The last clause is the part the old loop got wrong. It appended a word
* whenever the line was empty, on the reasonable theory that one word always
* fits — but a long URL or a compound on a narrow banner does not, and it
* ran off the edge of the sheet with nothing to stop it. A sheet is a
* physical object: type that leaves it has left it.
*/
function wrapLines(ctx, text, maxWidth, font) {
	const previous = ctx.font;
	ctx.font = font;
	const out = [];
	for (const paragraph of text.split("\n")) {
		if (paragraph.trim() === "") {
			out.push("");
			continue;
		}
		let line = "";
		for (const word of paragraph.split(/\s+/).filter(Boolean)) {
			const attempt = line ? `${line} ${word}` : word;
			if (line && ctx.measureText(attempt).width > maxWidth) {
				out.push(line);
				line = word;
			} else line = attempt;
			while (ctx.measureText(line).width > maxWidth && line.length > 1) {
				let cut = line.length - 1;
				while (cut > 1 && ctx.measureText(line.slice(0, cut)).width > maxWidth) cut--;
				out.push(line.slice(0, cut));
				line = line.slice(cut);
			}
		}
		if (line) out.push(line);
	}
	ctx.font = previous;
	return out;
}
/**
* Ask the browser to actually load the face before painting with it.
*
* `document.fonts.ready` — which this library already awaited — resolves
* when the fonts the DOCUMENT has requested have settled. A face named only
* inside a canvas `ctx.font` string was never requested by anything, so on a
* page where no DOM element uses it `ready` resolves immediately and the
* canvas paints in the fallback. The sheet then renders in Times while the
* preset says Playfair, silently and only sometimes, which is the worst
* shape a bug can have.
*
* `fonts.load()` is the request. Failures are swallowed on purpose: a font
* that will not load is a fallback, not an exception, and a sheet that
* refuses to render is worse than one set in the wrong face.
*/
async function ensureFont(font, size) {
	if (typeof document === "undefined" || !document.fonts) return;
	try {
		await document.fonts.load(`${size}px ${font}`);
	} catch {}
	try {
		await document.fonts.ready;
	} catch {}
}
// packages/paperlab/src/content/card.ts
/**
* The card: a tracked label, a rule, a body, and a line of small print.
*
* Held to the receipt's standard rather than the text block's, which is the
* whole reason it exists. The receipt is the only content type in this
* library anybody art-directed — it knows what a dashed rule is, what a
* barcode looks like, and that a total belongs at the bottom — and
* everything else went through one `fillText` loop in the system serif.
*
* The proportions below are the composition, and they are ratios of the body
* size rather than numbers, so a card scales as a card instead of as a
* paragraph that grew.
*/
/** Title sits well under the body: it is a label, not a heading. */
const TITLE_RATIO = .52;
/** Small print smaller still, and the two are deliberately different sizes. */
const NOTE_RATIO = .46;
/** Tracking for the title. Uppercase at small sizes closes up without it. */
const TITLE_TRACKING = .16;
const NOTE_TRACKING = .06;
function paintCard(ctx, w, h, content, stock, dpr) {
	const ink = content.color === "#2b2620" ? stock.inkColor : content.color;
	const size = content.size * dpr;
	const pad = content.padding * Math.min(w, h);
	const maxWidth = w - pad * 2;
	const x = content.align === "center" ? w / 2 : pad;
	ctx.textAlign = content.align === "center" ? "center" : "left";
	ctx.textBaseline = "alphabetic";
	const titleSize = size * TITLE_RATIO;
	const noteSize = size * NOTE_RATIO;
	const bodyStep = size * 1.35;
	const bodyLines = content.body ? wrapLines(ctx, content.body, maxWidth, `${size}px ${content.font}`) : [];
	const titleBlock = content.title ? titleSize * 1.9 : 0;
	const ruleBlock = content.rule && content.title ? titleSize * .9 : 0;
	const noteBlock = content.note ? noteSize * 2.4 : 0;
	const bodyBlock = bodyLines.length * bodyStep;
	const total = titleBlock + ruleBlock + bodyBlock + noteBlock;
	let y = Math.max(pad, (h - total) / 2) + size * .9;
	if (content.title) {
		ctx.font = `${titleSize}px ${content.font}`;
		ctx.letterSpacing = `${TITLE_TRACKING}em`;
		ctx.fillStyle = ink;
		ctx.globalAlpha = .72;
		ctx.fillText(content.title.toUpperCase(), x, y - size * .5);
		ctx.globalAlpha = 1;
		ctx.letterSpacing = "0em";
		y += titleBlock - size * .5;
		if (content.rule) {
			ctx.save();
			ctx.strokeStyle = ink;
			ctx.globalAlpha = .28;
			ctx.lineWidth = Math.max(1, dpr * .75);
			ctx.beginPath();
			ctx.moveTo(content.align === "center" ? w / 2 - maxWidth / 2 : pad, y - titleSize * .5);
			ctx.lineTo(content.align === "center" ? w / 2 + maxWidth / 2 : pad + maxWidth, y - titleSize * .5);
			ctx.stroke();
			ctx.restore();
			y += ruleBlock;
		}
	}
	if (content.ruled && bodyLines.length > 0) {
		ctx.save();
		ctx.strokeStyle = ink;
		ctx.globalAlpha = .14;
		ctx.lineWidth = Math.max(1, dpr * .6);
		for (let i = 0; i < bodyLines.length; i++) {
			const lineY = y + i * bodyStep + size * .28;
			ctx.beginPath();
			ctx.moveTo(pad, lineY);
			ctx.lineTo(pad + maxWidth, lineY);
			ctx.stroke();
		}
		ctx.restore();
	}
	ctx.font = `${size}px ${content.font}`;
	ctx.fillStyle = ink;
	for (const line of bodyLines) {
		if (y > h - pad) break;
		ctx.fillText(line, x, y);
		y += bodyStep;
	}
	if (content.note) {
		ctx.font = `${noteSize}px ${content.font}`;
		ctx.letterSpacing = `${NOTE_TRACKING}em`;
		ctx.globalAlpha = .6;
		ctx.fillText(content.note, x, Math.min(y + noteSize * 1.4, h - pad));
		ctx.globalAlpha = 1;
		ctx.letterSpacing = "0em";
	}
}
// packages/paperlab/src/content/wash.ts
/**
* Painting a watercolour wash.
*
* Five things separate watercolour from a soft gradient, and this paints
* four of them deliberately. In the order they matter:
*
* 1. **Edge darkening.** Pigment migrates to the boundary of a pool as the
*    water retreats and dries there in a ring. It is the signature of the
*    medium — without it any amount of blur reads as an airbrush — and it is
*    the one effect a radial gradient cannot fake, because the ring follows
*    the pool's own irregular outline rather than a circle.
* 2. **An irregular wet edge.** A pool is not a disc. Its outline is a few
*    low harmonics riding on a radius, which is what makes lobes rather than
*    the even scallops a single frequency gives.
* 3. **Glazing.** Two washes over each other are darker than either, and a
*    different hue from both. `multiply` is not a stylistic choice here; it
*    is what transparent pigment over transparent pigment does.
* 4. **Granulation.** Heavy pigment settles into the tooth of the paper and
*    leaves it speckled. Confined to where there IS pigment — speckling the
*    whole sheet would be a dirty scan, not a granulating wash.
*
* The fifth is the paper, and this file does not paint it: the wash goes on
* over the stock's own colour, and the surface shader's grain and aging run
* later over everything. That ordering is the point of washing UNDER the
* content rather than compositing a picture on top of it.
*/
/**
* Deterministic PRNG, so a seed paints the same wash forever.
*
* A preset that repainted itself differently on every mount would be a
* different artwork each time the component remounted, and no screenshot,
* share link or export would agree with any other.
*/
function mulberry32$1(seed) {
	let a = seed * 1831565813 + 2654435769;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
/** `#rrggbb` → `rgba(r, g, b, alpha)`. Anything unparseable paints as grey. */
function rgba(hex, alpha) {
	const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
	const n = m ? Number.parseInt(m[1], 16) : 8421504;
	return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${Math.max(0, Math.min(1, alpha))})`;
}
function bloomShape(rng) {
	return {
		phase: [
			rng() * Math.PI * 2,
			rng() * Math.PI * 2,
			rng() * Math.PI * 2
		],
		amp: [
			.18 + rng() * .1,
			.09 + rng() * .06,
			.05 + rng() * .04
		]
	};
}
/**
* The outline, or an arc of it.
*
* `from`/`to` are turns, 0..1. A whole pool is one closed path; its dried
* edge is drawn as several arcs instead, because pigment does not dry evenly
* all the way round — a pool that sat against a tilt leaves a heavy rim on
* one side and almost none on the other, and a rim of uniform weight is the
* tell that a wash was generated rather than painted.
*/
function bloomPath(ctx, cx, cy, radius, shape, from = 0, to = 1) {
	const { phase, amp } = shape;
	const STEPS = Math.max(6, Math.round(72 * (to - from)));
	ctx.beginPath();
	for (let i = 0; i <= STEPS; i++) {
		const t = (from + (to - from) * i / STEPS) * Math.PI * 2;
		const r = radius * (1 + (amp[0] * Math.sin(2 * t + phase[0]) + amp[1] * Math.sin(3 * t + phase[1]) + amp[2] * Math.sin(5 * t + phase[2])));
		const x = cx + Math.cos(t) * r;
		const y = cy + Math.sin(t) * r;
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	if (from === 0 && to === 1) ctx.closePath();
}
/**
* Whether this canvas can blur.
*
* `ctx.filter` is how the wet edge is made, and where it is missing every
* pool would come out cut with scissors. Detected rather than assumed
* because the answer differs between a browser and a headless canvas, and a
* wash is not worth throwing a render away over: without it the fill still
* lands, just harder-edged.
*/
function canBlur(ctx) {
	if (!("filter" in ctx)) return false;
	const before = ctx.filter;
	try {
		ctx.filter = "blur(2px)";
		const worked = ctx.filter !== "none" && ctx.filter !== before;
		ctx.filter = before;
		return worked;
	} catch {
		return false;
	}
}
function paintWash(ctx, w, h, wash) {
	const rng = mulberry32$1(wash.seed + 1);
	const short = Math.min(w, h);
	const blurs = canBlur(ctx);
	ctx.save();
	ctx.globalCompositeOperation = "multiply";
	for (let i = 0; i < wash.blooms; i++) {
		const pigment = i % 2 === 0 ? wash.color : wash.secondary;
		const cx = (rng() * 1.5 - .25) * w;
		const cy = (rng() * 1.5 - .25) * h;
		const radius = short * wash.spread * (.28 + rng() * .34);
		const alpha = wash.intensity * (.35 + rng() * .4);
		const shape = bloomShape(rng);
		ctx.save();
		if (blurs) ctx.filter = `blur(${(2 + wash.bleed * 26) * (.6 + rng() * .8)}px)`;
		const gx = cx + (rng() - .5) * radius * .5;
		const gy = cy + (rng() - .5) * radius * .5;
		const grad = ctx.createRadialGradient(gx, gy, radius * .05, gx, gy, radius * 1.15);
		grad.addColorStop(0, rgba(pigment, alpha * .55));
		grad.addColorStop(.62, rgba(pigment, alpha));
		grad.addColorStop(1, rgba(pigment, alpha * .75));
		ctx.fillStyle = grad;
		bloomPath(ctx, cx, cy, radius, shape);
		ctx.fill();
		if (wash.edge > 0) {
			if (blurs) ctx.filter = `blur(${(1.5 + wash.bleed * 9) * (.6 + rng() * .6)}px)`;
			ctx.lineWidth = Math.max(1, radius * (.03 + wash.edge * .05));
			const arcs = 5;
			const overlap = .4 / arcs;
			for (let a = 0; a < arcs; a++) {
				ctx.strokeStyle = rgba(pigment, alpha * wash.edge * (.15 + rng() * 1.05));
				bloomPath(ctx, cx, cy, radius, shape, a / arcs, (a + 1) / arcs + overlap);
				ctx.stroke();
			}
		}
		ctx.restore();
		if (wash.granulation > 0) {
			ctx.save();
			bloomPath(ctx, cx, cy, radius, shape);
			ctx.clip();
			const grains = Math.round(wash.granulation * 900);
			ctx.fillStyle = rgba(pigment, wash.granulation * alpha * .5);
			for (let g = 0; g < grains; g++) {
				const a = rng() * Math.PI * 2;
				const d = Math.sqrt(rng()) * radius;
				const size = 1 + rng() * (short * .004);
				ctx.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, size, size);
			}
			ctx.restore();
		}
	}
	ctx.restore();
}
// packages/paperlab/src/content/texture.ts
/**
* All content is composited onto a canvas and applied as a texture — content
* deforms with the mesh because the mesh deforms, never a 2D trick.
* Long edge = 1024 logical px × DPR 2 so text stays crisp when curled.
*/
const LONG_EDGE = 1024;
const DPR = 2;
/** How wide a die-cut margin is on the canvas the dilation is stamped on — see `paintDieCut`. */
const DILATE_PX = 20;
function contentCanvasSize(sheet) {
	const long = Math.max(sheet.width, sheet.height);
	return [Math.round(sheet.width / long * LONG_EDGE * DPR), Math.round(sheet.height / long * LONG_EDGE * DPR)];
}
function paintBackground(ctx, w, h, stock) {
	ctx.fillStyle = stock.color;
	ctx.fillRect(0, 0, w, h);
}
function paintImage(ctx, w, h, img, fit) {
	const scale = fit === "cover" ? Math.max(w / img.width, h / img.height) : Math.min(w / img.width, h / img.height);
	const dw = img.width * scale;
	const dh = img.height * scale;
	ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}
function paintText(ctx, w, h, content, stock) {
	const size = content.size * DPR;
	const pad = content.padding * Math.min(w, h);
	const font = `${content.weight} ${size}px ${content.font}`;
	ctx.font = font;
	ctx.fillStyle = content.color === "#2b2620" ? stock.inkColor : content.color;
	ctx.textBaseline = "top";
	ctx.textAlign = content.align;
	ctx.letterSpacing = `${content.tracking}em`;
	const maxWidth = w - pad * 2;
	const x = content.align === "left" ? pad : content.align === "right" ? w - pad : w / 2;
	const lineStep = size * content.lineHeight;
	const lines = wrapLines(ctx, content.text, maxWidth, font);
	ctx.font = font;
	ctx.letterSpacing = `${content.tracking}em`;
	const block = lines.length * lineStep;
	let y = content.valign === "center" ? Math.max(pad, (h - block) / 2) : pad;
	for (const line of lines) {
		if (y > h - pad) break;
		ctx.fillText(line, x, y);
		y += lineStep;
	}
	ctx.letterSpacing = "0em";
}
/**
* A die-cut sticker's face: the content on NO ground, then a margin of
* backing grown out from its silhouette and laid under it.
*
* The margin is a dilation, drawn as the silhouette stamped round a few rings
* of offsets — a canvas has no morphology operator, and a blur-and-threshold
* would round the inside corners of lettering that a real die keeps sharp.
*
* The stamping is done SMALL, with the margin about `DILATE_PX` wide, and the
* grown silhouette is scaled up under the art. The stamp count grows with the
* square of the margin in pixels, and at full resolution a small sticker's
* margin is a couple of hundred of them: the peeling-sticker preset spent
* 143,000 full-canvas draws on its margins before it could show a frame. The
* outline is only as sharp as the small canvas, which is well under a screen
* pixel at any size a sticker is drawn.
*
* The transparent ground is not quite empty: it carries the margin colour at
* the lowest alpha a canvas stores. A texel at alpha 0 has lost its colour
* (canvas pixels are premultiplied), so filtering across the cut line would
* mix in black and draw a dark hairline round every sticker. At 1/255 the
* colour survives and the edge filters to the margin, as it should.
*/
function paintDieCut(ctx, w, h, cut, sheet, paintArt) {
	const perUnit = Math.max(w, h) / Math.max(sheet.width, sheet.height);
	const margin = cut.margin * perUnit;
	const inset = margin + 2;
	const art = document.createElement("canvas");
	art.width = w;
	art.height = h;
	paintArt(art.getContext("2d"), inset, inset, w - inset * 2, h - inset * 2);
	ctx.save();
	ctx.globalAlpha = 1 / 255;
	ctx.fillStyle = cut.color;
	ctx.fillRect(0, 0, w, h);
	ctx.restore();
	if (margin > .5) {
		const k = Math.min(1, DILATE_PX / margin);
		const sw = Math.max(1, Math.ceil(w * k));
		const sh = Math.max(1, Math.ceil(h * k));
		const small = margin * k;
		const silhouette = document.createElement("canvas");
		silhouette.width = sw;
		silhouette.height = sh;
		const sctx = silhouette.getContext("2d");
		sctx.drawImage(art, 0, 0, sw, sh);
		sctx.globalCompositeOperation = "source-in";
		sctx.fillStyle = cut.color;
		sctx.fillRect(0, 0, sw, sh);
		const grown = document.createElement("canvas");
		grown.width = sw;
		grown.height = sh;
		const gctx = grown.getContext("2d");
		gctx.drawImage(silhouette, 0, 0);
		const rings = Math.max(2, Math.ceil(small / 3));
		for (let r = 1; r <= rings; r++) {
			const radius = small * r / rings;
			const steps = Math.max(12, Math.ceil(radius * 1.2));
			for (let i = 0; i < steps; i++) {
				const a = i / steps * Math.PI * 2;
				gctx.drawImage(silhouette, Math.cos(a) * radius, Math.sin(a) * radius);
			}
		}
		ctx.save();
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = "high";
		ctx.drawImage(grown, 0, 0, w, h);
		ctx.restore();
	}
	ctx.drawImage(art, 0, 0);
}
/**
* Render content to a canvas. Synchronous — image content needs a decoded
* HTMLImageElement passed in (the hook below handles loading).
*/
function renderContentToCanvas(content, sheet, stock, image, dieCut, scale = 1) {
	const [w, h] = contentCanvasSize(sheet);
	const pw = Math.max(1, Math.round(w * scale));
	const ph = Math.max(1, Math.round(h * scale));
	const canvas = document.createElement("canvas");
	canvas.width = pw;
	canvas.height = ph;
	const ctx = canvas.getContext("2d");
	if (dieCut) {
		paintDieCut(ctx, pw, ph, dieCut, sheet, (art, x, y, aw, ah) => {
			art.save();
			art.translate(x, y);
			art.scale(pw / w, ph / h);
			aw *= w / pw;
			ah *= h / ph;
			if (content.type === "image" && image && content.src) paintImage(art, aw, ah, image, "contain");
			if (content.type === "text") paintText(art, aw, ah, content, stock);
			if (content.type === "card") paintCard(art, aw, ah, content, stock, DPR);
			if (content.type === "receipt") paintReceipt(art, aw, ah, content, stock);
			if (content.type === "blank" || content.type === "image" && !(image && content.src)) {
				art.fillStyle = stock.color;
				art.fillRect(0, 0, aw, ah);
			}
			art.restore();
		});
		return canvas;
	}
	ctx.scale(pw / w, ph / h);
	paintBackground(ctx, w, h, stock);
	if (content.wash) paintWash(ctx, w, h, content.wash);
	if (content.type === "image" && image && content.src) paintImage(ctx, w, h, image, content.fit);
	if (content.type === "text") paintText(ctx, w, h, content, stock);
	if (content.type === "receipt") paintReceipt(ctx, w, h, content, stock);
	if (content.type === "card") paintCard(ctx, w, h, content, stock, DPR);
	return canvas;
}
function makeTexture(canvas) {
	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 8;
	tex.generateMipmaps = true;
	return tex;
}
/**
* React hook: content config → texture. Re-renders only on content change,
* never per-frame. Waits for image decode / document.fonts.ready.
*/
function useContentTexture(content, sheet, stock, dieCut, scale = 1) {
	const [texture, setTexture] = useState(null);
	const key = JSON.stringify({
		content: content ?? null,
		w: sheet.width,
		h: sheet.height,
		stock: stock.id,
		cut: dieCut ?? null,
		scale
	});
	useEffect(() => {
		let disposed = false;
		let tex = null;
		if (!content) {
			setTexture(null);
			return;
		}
		const commit = (canvas) => {
			if (disposed) return;
			tex = makeTexture(canvas);
			setTexture(tex);
		};
		if (content.type === "image" && content.src) {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.onload = () => commit(renderContentToCanvas(content, sheet, stock, img, dieCut, scale));
			img.onerror = () => commit(renderContentToCanvas(content, sheet, stock, void 0, dieCut, scale));
			img.src = content.src;
		} else if (content.type === "text" || content.type === "card") ensureFont(content.font, content.size * DPR).then(() => commit(renderContentToCanvas(content, sheet, stock, void 0, dieCut, scale)));
		else if (content.type === "receipt") document.fonts.ready.then(() => commit(renderContentToCanvas(content, sheet, stock, void 0, dieCut, scale)));
		else commit(renderContentToCanvas(content, sheet, stock, void 0, dieCut, scale));
		return () => {
			disposed = true;
			tex?.dispose();
		};
	}, [key]);
	return texture;
}
// packages/paperlab/src/deformers/bend.ts
const bendOptionsSchema = object({
	/** 1/radius in world units; sign flips the arc direction. 0 = flat. */
	curvature: number().min(-4).max(4).default(.6),
	/** Bend axis direction in the sheet plane, degrees. 0 bends across x. */
	angle: number().min(-360).max(360).default(0)
});
const DEG$7 = Math.PI / 180;
const EPS = 1e-5;
/**
* `sin(x) − x`, without the cancellation that eats it for small x.
*
* The arc's in-plane shift is `r·sin θ − d`, and `d` IS `r·θ` — so for a
* gentle bend it is a difference of two nearly-equal large numbers, and the
* answer is the few bits that survive. JS computes that in float64 and gets
* away with it; the GLSL twin computes it in float32 and does not, which put
* the two paths 6e-4 apart at low curvature — past the parity gate's epsilon.
* The series is exact to well under a float32 ulp below |x| = 1 and both
* implementations take the same branch, so the two paths agree by
* construction rather than by luck.
*/
function sinMinusX(x) {
	if (Math.abs(x) > 1) return Math.sin(x) - x;
	const x2 = x * x;
	return -x * x2 / 6 * (1 - x2 / 20 * (1 - x2 / 42 * (1 - x2 / 72)));
}
/**
* Gentle global arc around a cylinder centered on the sheet — a standing
* paper's lean. Arc-length preserving, like roll, but symmetric about the
* center instead of one-sided.
*
* Written in its cancellation-free form throughout: `r(1 − cos θ)` is
* `2r·sin²(θ/2)`, and the in-plane shift goes through `sinMinusX`. Same arc,
* same numbers to sixteen places — it is only the float32 half that could
* tell the difference, and that is exactly the half the parity gate checks.
*/
const bend = {
	id: "bend",
	label: "Bend",
	defaults: bendOptionsSchema.parse({}),
	optionsSchema: bendOptionsSchema,
	geometry: {
		minSegments: 16,
		autoSegments: (o, sheet) => segmentsForArc(spanAlong(sheet, o.angle), 1 / Math.abs(o.curvature)),
		axis: (o) => o.angle
	},
	displace(out, _uv, o) {
		if (Math.abs(o.curvature) < EPS) return;
		const dirX = Math.cos(o.angle * DEG$7);
		const dirY = Math.sin(o.angle * DEG$7);
		const d = out.x * dirX + out.y * dirY;
		const r = 1 / o.curvature;
		const theta = d * o.curvature;
		const sin = Math.sin(theta);
		const halfSin = Math.sin(theta * .5);
		const z0 = out.z;
		const shift = r * sinMinusX(theta) - z0 * sin;
		out.x += dirX * shift;
		out.y += dirY * shift;
		out.z = 2 * r * halfSin * halfSin + z0 * Math.cos(theta);
	},
	glsl: {
		chunk: `
float FN_sinm(float x) {
  if (abs(x) > 1.0) return sin(x) - x;
  float x2 = x * x;
  return (-x * x2 / 6.0) * (1.0 - (x2 / 20.0) * (1.0 - (x2 / 42.0) * (1.0 - x2 / 72.0)));
}

void FN(inout vec3 p, vec2 uv, float t) {
  if (abs(U_curvature) < 1e-5) return;
  vec2 dir = vec2(cos(U_angle), sin(U_angle));
  float d = dot(p.xy, dir);
  float r = 1.0 / U_curvature;
  float theta = d * U_curvature;
  float sn = sin(theta);
  float hs = sin(theta * 0.5);
  float z0 = p.z;
  float shift = r * FN_sinm(theta) - z0 * sn;
  p.xy += dir * shift;
  p.z = 2.0 * r * hs * hs + z0 * cos(theta);
}
`,
		strength: "curvature",
		uniforms: (o) => ({
			curvature: o.curvature,
			angle: o.angle * DEG$7
		})
	}
};
// packages/paperlab/src/deformers/fold.ts
const foldOptionsSchema = object({
	/** Direction of the fold travel in the sheet plane, degrees (the crease line runs perpendicular). */
	angle: number().min(-360).max(360).default(90),
	/** Signed distance of the crease line from the sheet center, along the travel direction. */
	offset: number().min(-20).max(20).default(0),
	/** How far the flap folds over, degrees. 180 = flat against the sheet. */
	foldAngle: number().min(-180).max(180).default(90),
	/** Width of the soft hinge — paper never creases to a mathematical edge. */
	radius: number().min(.005).max(.5).default(.04)
});
const DEG$6 = Math.PI / 180;
/**
* Angular crease across a line: within the hinge width the sheet wraps a
* small cylinder (a roll), beyond it the flap continues rigid at the full
* fold angle. n folds = n instances stacked (half-fold, letter-fold,
* accordion). Arc-length preserving like every Paperlab deformer.
*/
const fold = {
	id: "fold",
	label: "Fold",
	defaults: foldOptionsSchema.parse({}),
	optionsSchema: foldOptionsSchema,
	geometry: {
		minSegments: 48,
		autoSegments: (o, sheet) => segmentsForArc(spanAlong(sheet, o.angle), o.radius),
		axis: (o) => o.angle
	},
	displace(out, _uv, o) {
		const phi = o.foldAngle * DEG$6;
		if (Math.abs(phi) < 1e-6) return;
		const dirX = Math.cos(o.angle * DEG$6);
		const dirY = Math.sin(o.angle * DEG$6);
		const d = out.x * dirX + out.y * dirY;
		const s = d - o.offset;
		if (s <= 0) return;
		const R = o.radius / phi;
		let newD;
		let newZ;
		if (s <= o.radius) {
			const theta = s / o.radius * phi;
			const sin = Math.sin(theta);
			const cos = Math.cos(theta);
			newD = o.offset + (R - out.z) * sin;
			newZ = R * (1 - cos) + out.z * cos;
		} else {
			const rest = s - o.radius;
			const sin = Math.sin(phi);
			const cos = Math.cos(phi);
			newD = o.offset + R * sin + rest * cos - out.z * sin;
			newZ = R * (1 - cos) + rest * sin + out.z * cos;
		}
		out.x += dirX * (newD - d);
		out.y += dirY * (newD - d);
		out.z = newZ;
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  if (abs(U_foldAngle) < 1e-6) return;
  vec2 dir = vec2(cos(U_angle), sin(U_angle));
  float d = dot(p.xy, dir);
  float s = d - U_offset;
  if (s <= 0.0) return;
  float R = U_radius / U_foldAngle;
  float newD;
  float newZ;
  if (s <= U_radius) {
    float theta = (s / U_radius) * U_foldAngle;
    float sn = sin(theta);
    float cs = cos(theta);
    newD = U_offset + (R - p.z) * sn;
    newZ = R * (1.0 - cs) + p.z * cs;
  } else {
    float rest = s - U_radius;
    float sn = sin(U_foldAngle);
    float cs = cos(U_foldAngle);
    newD = U_offset + R * sn + rest * cs - p.z * sn;
    newZ = R * (1.0 - cs) + rest * sn + p.z * cs;
  }
  p.xy += dir * (newD - d);
  p.z = newZ;
}
`,
		strength: "foldAngle",
		uniforms: (o) => ({
			angle: o.angle * DEG$6,
			offset: o.offset,
			foldAngle: o.foldAngle * DEG$6,
			radius: o.radius
		})
	}
};
// packages/paperlab/src/deformers/wave.ts
const waveOptionsSchema = object({
	amplitude: number().min(0).max(.3).default(.04),
	wavelength: number().min(.05).max(2).default(.5),
	/** Travel speed; 0 freezes the ripple. */
	speed: number().min(0).max(3).default(.8),
	/** Travel direction in the sheet plane, degrees. */
	angle: number().min(-360).max(360).default(90),
	/** Zero the displacement at one edge (a taped/pinned edge doesn't ripple). */
	pinnedEdge: _enum([
		"none",
		"top",
		"bottom",
		"left",
		"right"
	]).default("none")
});
const DEG$5 = Math.PI / 180;
const TAU$2 = Math.PI * 2;
/**
* Traveling sine displacement with a quieter second harmonic — idle flutter
* and wind ripple. The only time-driven deformer so far: stacks containing
* it re-deform every frame.
*/
const wave = {
	id: "wave",
	label: "Wave",
	defaults: waveOptionsSchema.parse({}),
	optionsSchema: waveOptionsSchema,
	geometry: {
		minSegments: 32,
		autoSegments: (o, sheet) => {
			const span = spanAlong(sheet, o.angle);
			return Math.max(segmentsForSine(span, o.amplitude, o.wavelength), segmentsForSine(span, o.amplitude * .35, o.wavelength / 2.7));
		},
		axis: (o) => o.angle
	},
	animated: true,
	displace(out, uv, o, ctx) {
		if (o.amplitude === 0) return;
		const dirX = Math.cos(o.angle * DEG$5);
		const dirY = Math.sin(o.angle * DEG$5);
		const phase = ((out.x * dirX + out.y * dirY) / o.wavelength - o.speed * ctx.t) * TAU$2;
		let env = 1;
		if (o.pinnedEdge === "top") env = 1 - uv.y;
		else if (o.pinnedEdge === "bottom") env = uv.y;
		else if (o.pinnedEdge === "left") env = uv.x;
		else if (o.pinnedEdge === "right") env = 1 - uv.x;
		out.z += o.amplitude * env * (Math.sin(phase) + .35 * Math.sin(phase * 2.7 + 1.3));
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  if (U_amplitude == 0.0) return;
  vec2 dir = vec2(cos(U_angle), sin(U_angle));
  float d = dot(p.xy, dir);
  float phase = (d / U_wavelength - U_speed * t) * 6.283185307179586;
  float env = 1.0;
  if (U_pin == 1.0) env = 1.0 - uv.y;
  else if (U_pin == 2.0) env = uv.y;
  else if (U_pin == 3.0) env = uv.x;
  else if (U_pin == 4.0) env = 1.0 - uv.x;
  p.z += U_amplitude * env * (sin(phase) + 0.35 * sin(phase * 2.7 + 1.3));
}
`,
		strength: "amplitude",
		uniforms: (o) => ({
			amplitude: o.amplitude,
			wavelength: o.wavelength,
			speed: o.speed,
			angle: o.angle * DEG$5,
			pin: {
				none: 0,
				top: 1,
				bottom: 2,
				left: 3,
				right: 4
			}[o.pinnedEdge]
		})
	}
};
// packages/paperlab/src/deformers/drape.ts
const drapeOptionsSchema = object({
	/** Fold depth at the free edge, world units. */
	amplitude: number().min(0).max(.6).default(.12),
	/** How many folds run down the drop. */
	folds: number().min(.5).max(16).default(4),
	/**
	* How fast folds deepen away from the pinned edge. 1 is linear; higher
	* holds the top flat and gathers all the movement at the free end, which
	* is what a sheet hung from a rod actually does.
	*/
	falloff: number().min(.3).max(4).default(1.6),
	/** How much a second, non-harmonic fold breaks the regularity. */
	irregular: number().min(0).max(1).default(.45),
	/** How much the sheet narrows as its folds deepen. */
	gather: number().min(0).max(1).default(.5),
	pinnedEdge: _enum(["top", "bottom"]).default("top")
});
const TAU$1 = Math.PI * 2;
/**
* Hung paper: vertical folds running the length of the drop, shallow at the
* fixed edge and deepening toward the free one.
*
* `wave` can put ripples on a sheet, but a traveling sine is a flag, not a
* curtain — it kinks the sheet ACROSS its drop and it is uniform end to end.
* Cloth hung from an edge does the opposite: the folds run WITH the drop and
* they grow as they get further from whatever is holding the sheet up. Two
* details do most of the work:
*
* - the folds are not harmonic. A pure sine reads as corrugated metal, so a
*   second wave at an incommensurate frequency breaks the repeat.
* - gathered paper is narrower than flat paper. Pulling the surface toward
*   its centerline in proportion to fold depth is what stops the drape from
*   looking like a texture painted on a rectangle.
*/
const drape = {
	id: "drape",
	label: "Drape",
	defaults: drapeOptionsSchema.parse({}),
	optionsSchema: drapeOptionsSchema,
	geometry: {
		minSegments: 48,
		autoSegments: (o, sheet) => {
			if (o.folds <= 0) return 0;
			const lambda = sheet.width / o.folds;
			return Math.max(segmentsForSine(sheet.width, o.amplitude, lambda), segmentsForSine(sheet.width, o.amplitude * .6 * o.irregular, lambda / 1.7));
		},
		axis: () => 0
	},
	displace(out, uv, o) {
		if (o.amplitude === 0) return;
		const depth = (o.pinnedEdge === "top" ? 1 - uv.y : uv.y) ** o.falloff;
		const u = uv.x * TAU$1 * o.folds;
		const fold = Math.sin(u) + o.irregular * .6 * Math.sin(u * 1.7 + 2.1);
		out.z += o.amplitude * depth * fold;
		const pinch = o.gather * depth * Math.min(o.amplitude * o.folds * .8, .6);
		out.x *= 1 - pinch;
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  if (U_amplitude == 0.0) return;
  float drop = U_pin == 1.0 ? 1.0 - uv.y : uv.y;
  float depth = pow(drop, U_falloff);
  float u = uv.x * 6.283185307179586 * U_folds;
  float fold = sin(u) + U_irregular * 0.6 * sin(u * 1.7 + 2.1);
  p.z += U_amplitude * depth * fold;
  float pinch = U_gather * depth * min(U_amplitude * U_folds * 0.8, 0.6);
  p.x *= 1.0 - pinch;
}
`,
		strength: "amplitude",
		uniforms: (o) => ({
			amplitude: o.amplitude,
			folds: o.folds,
			falloff: o.falloff,
			irregular: o.irregular,
			gather: o.gather,
			pin: o.pinnedEdge === "top" ? 1 : 2
		})
	}
};
// packages/paperlab/src/deformers/crumple.ts
const crumpleOptionsSchema = object({
	/** How crushed, 0..1. Peak-to-peak height, and it drives the pull too. */
	amount: number().min(0).max(1).default(.35),
	/** Facets per world unit. Higher is finer, and needs more segments to resolve. */
	scale: number().min(.5).max(8).default(3),
	/**
	* How much the sheet draws in on itself. Crumpled paper occupies a smaller
	* footprint than flat paper; without this it reads as an embossed sheet
	* rather than a crushed one.
	*/
	pull: number().min(0).max(1).default(.4),
	/** A different crush of the same paper. */
	seed: number().int().min(0).max(7).default(0)
});
/**
* GLSL's `mod`, which is not JS's `%`.
*
* `%` keeps the sign of the dividend, so a cell at a negative coordinate
* hashes to a different bucket on the two paths — and the sheet is centred on
* the origin, so HALF of every sheet is at a negative coordinate. Mirroring
* `x - y·floor(x/y)` is the whole reason the two halves agree.
*/
function mod(x, y) {
	return x - y * Math.floor(x / y);
}
/**
* Where the feature point of a cell sits, 0..1 within it.
*
* Deliberately integer arithmetic on small numbers rather than the usual
* `fract(sin(dot(…)) * 43758.5)` hash: that one takes the sine of a large
* argument and multiplies the result by forty thousand, which turns a
* last-bit difference between a CPU and a GPU into a completely different
* number. Every product here stays under 2^13, which is exact in float32 and
* in a double alike, so the two implementations land on the same point rather
* than on nearby ones. The pattern repeats every 64 cells — far outside any
* sheet you would put on screen.
*/
function jitter$1(cx, cy, seed) {
	const hx = mod(cx * 37 + cy * 17 + seed * 5, 64);
	const hy = mod(cx * 23 + cy * 41 + seed * 11, 64);
	return [.2 + .6 * mod(hx * 13, 7) / 6, .2 + .6 * mod(hy * 29, 11) / 10];
}
/**
* `F2 − F1` tops out at 0.9315 of a cell on this jitter (measured across
* every seed and the whole `scale` range), so this brings the field back to
* ±amount/2 — `amount` is then a peak-to-peak height you can reason about
* rather than an arbitrary knob. `crumple.test.ts` holds the bound.
*/
const NORM = .5366;
/** Which way a cell's facet is pushed — half up, half down. */
function cellSign(cx, cy, seed) {
	return 1 - 2 * mod(cx * 11 + cy * 7 + seed * 3, 2);
}
/**
* Paper that has been handled.
*
* Six deformers and not one of them crushed a sheet — `wave` and `fold` were
* the nearest and neither reads as crumpled. This is the missing primitive.
*
* The field is a jittered grid of cells, each pushed up or down, with the
* height going to zero exactly on the boundary between them: `F2 − F1`, the
* gap between the two nearest cell points, signed per cell. That vanishes on
* every boundary, so the sheet stays continuous, and its gradient flips
* across one — which is a crease. The result is an irregular polygonal
* network of facets alternating toward and away from you, which is what a
* sheet crushed in a fist actually is.
*
* **The normals matter more than the displacement here**, and getting there
* took three tries worth recording. Three summed triangle waves: periodic,
* an egg-crate. Plain distance-to-nearest (`F1`): irregular but smooth cone
* tips, so it read as hammered metal. Only creases with a sign change across
* them shade like paper.
*
* Both normal paths agree with that: the hero path averages vertex normals
* over a dense grid, the field path probes two tangents a hundredth of a
* sheet apart. Both need facets several segments wide.
*
* Cost, measured rather than assumed (`pnpm perf:field --soft`): a field of
* these runs about four times longer per frame at ×20, and six at ×60, than
* the same field of an undeformed preset. That ratio used to read 45%, and it
* grew without this deformer getting one instruction slower — `'auto'` now
* sizes the grid to the work, so the undeformed sheet it is measured against
* went from 72 segments a side to 8 and got very cheap, while crumple keeps
* the density its creases need. Which makes the point sharper than before:
* almost none of this cost is geometry. It is the nine cell lookups per
* probe, three probes deep for the normal.
*/
const crumple = {
	id: "crumple",
	label: "Crumple",
	defaults: crumpleOptionsSchema.parse({}),
	optionsSchema: crumpleOptionsSchema,
	geometry: { minSegments: 72 },
	displace(out, _uv, o) {
		if (o.amount === 0) return;
		const qx = out.x * o.scale;
		const qy = out.y * o.scale;
		const gx = Math.floor(qx);
		const gy = Math.floor(qy);
		let f1 = 1e9;
		let f2 = 1e9;
		let winX = gx;
		let winY = gy;
		for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
			const cx = gx + dx;
			const cy = gy + dy;
			const [jx, jy] = jitter$1(cx, cy, o.seed);
			const ex = cx + jx - qx;
			const ey = cy + jy - qy;
			const dist = Math.sqrt(ex * ex + ey * ey);
			if (dist < f1) {
				f2 = f1;
				f1 = dist;
				winX = cx;
				winY = cy;
			} else if (dist < f2) f2 = dist;
		}
		out.z += cellSign(winX, winY, o.seed) * (f2 - f1) * o.amount * NORM;
		const pull = 1 - o.amount * o.pull * .35;
		out.x *= pull;
		out.y *= pull;
	},
	glsl: {
		chunk: `
vec2 FN_jitter(float cx, float cy, float seed) {
  float hx = mod(cx * 37.0 + cy * 17.0 + seed * 5.0, 64.0);
  float hy = mod(cx * 23.0 + cy * 41.0 + seed * 11.0, 64.0);
  return vec2(0.2 + 0.6 * mod(hx * 13.0, 7.0) / 6.0, 0.2 + 0.6 * mod(hy * 29.0, 11.0) / 10.0);
}

float FN_sign(float cx, float cy, float seed) {
  return 1.0 - 2.0 * mod(cx * 11.0 + cy * 7.0 + seed * 3.0, 2.0);
}

void FN(inout vec3 p, vec2 uv, float t) {
  if (U_amount == 0.0) return;
  vec2 flat2 = p.xy;
  vec2 q = flat2 * U_scale;
  vec2 g = floor(q);

  float f1 = 1e9;
  float f2 = 1e9;
  vec2 win = g;
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      vec2 c = g + vec2(float(dx), float(dy));
      float dist = length(c + FN_jitter(c.x, c.y, U_seed) - q);
      if (dist < f1) { f2 = f1; f1 = dist; win = c; }
      else if (dist < f2) { f2 = dist; }
    }
  }

  p.z += FN_sign(win.x, win.y, U_seed) * (f2 - f1) * U_amount * ${NORM};
  float pull = 1.0 - U_amount * U_pull * 0.35;
  p.xy = flat2 * pull;
}
`,
		strength: "amount",
		uniforms: (o) => ({
			amount: o.amount,
			scale: o.scale,
			pull: o.pull,
			seed: o.seed
		})
	}
};
// packages/paperlab/src/deformers/lift.ts
const liftOptionsSchema = object({
	/**
	* The direction the peel front TRAVELS across the sheet, degrees — the
	* same convention `angle` uses everywhere else (0 across x, 90 up y). The
	* paper behind the front, on the side it came from, is off the surface.
	*/
	angle: number().min(-360).max(360).default(135),
	/**
	* How far the front has crossed the sheet: 0 is untouched, 1 is the last
	* of it letting go. Measured across the sheet's own extent along `angle`,
	* so 1 means the same thing on a square and on a strip.
	*/
	front: number().min(0).max(1).default(.4),
	/** Bend radius at the front — how tightly the lifted part rolls back. */
	radius: number().min(.01).max(.5).default(.05),
	/**
	* Where the rolled-back flap ends up pointing, degrees off the surface.
	* 180 lays it back flat over the part still stuck down, like a page curl;
	* less than that holds it up off the sheet, the way fingers pull.
	*/
	flap: number().min(60).max(180).default(165),
	/**
	* How hard the adhesive is holding at the front, 0..1. It lifts the stuck
	* paper just ahead of the front into a fillet and tightens the bend — the
	* visible half of the resistance before the glue lets go.
	*/
	tension: number().min(0).max(1).default(0),
	/**
	* Once it has let go, how far it has sprung away, 0..1. Lifts the whole
	* sheet off the surface and on in the direction it was being pulled.
	*/
	release: number().min(0).max(1).default(0)
});
const DEG$4 = Math.PI / 180;
/** The sheet's extent along `(dx, dy)`, half of it — the corners project to ±this. */
function halfExtent(dx, dy, width, height) {
	return (Math.abs(dx) * width + Math.abs(dy) * height) / 2;
}
/**
* The sticker peel: a straight front crossing the sheet, a tight bend where
* the paper leaves the surface, and a flap beyond it.
*
* `curl` wraps its corner around a cylinder forever, which is right for a
* page and wrong for a sticker: nobody rolls a sticker into a tube, they pull
* it back and the flap goes STRAIGHT once it has turned the bend. So this is
* arc-then-tangent — a cylinder of `radius` up to `flap` degrees, then a
* straight run in the direction the arc left it pointing. The front also
* travels the full width of the sheet rather than to its middle, because a
* sticker comes all the way off.
*
* The whole sheet is flat in its own space, which is what makes this
* composable with a curved surface: `mount` maps the result onto the object,
* and a bend that is correct above a plane is correct above a lemon.
*/
const lift = {
	id: "lift",
	label: "Lift",
	defaults: liftOptionsSchema.parse({}),
	optionsSchema: liftOptionsSchema,
	geometry: {
		minSegments: 48,
		autoSegments: (o, sheet) => segmentsForArc(Math.hypot(sheet.width, sheet.height), o.radius),
		axis: (o) => o.angle
	},
	displace(out, _uv, o, ctx) {
		const { width, height } = ctx.sheet;
		const a = o.angle * DEG$4;
		const dx = Math.cos(a);
		const dy = Math.sin(a);
		const half = halfExtent(dx, dy, width, height);
		const release = o.release;
		const s = -half + o.front * 2 * half - (out.x * dx + out.y * dy);
		if (s <= 0) {
			const width0 = o.radius * 1.6;
			out.z += o.tension * o.radius * .45 * Math.exp(s / width0);
		} else {
			const r = o.radius * (1 - .35 * o.tension);
			const phi = o.flap * DEG$4;
			const z0 = out.z;
			const theta = s / r;
			let q;
			let z;
			if (theta <= phi) {
				q = (r - z0) * Math.sin(theta);
				z = r - (r - z0) * Math.cos(theta);
			} else {
				const run = s - r * phi;
				q = (r - z0) * Math.sin(phi) + run * Math.cos(phi);
				z = r - (r - z0) * Math.cos(phi) + run * Math.sin(phi);
			}
			out.x += dx * (s - q);
			out.y += dy * (s - q);
			out.z = z;
		}
		if (release > 0) {
			out.z += release * half * .3;
			out.x += dx * release * half * .12;
			out.y += dy * release * half * .12;
		}
	},
	glsl: {
		chunk: `
void FN(inout vec3 p, vec2 uv, float t) {
  // A field sheet's bias scales how far the front has got (see \`strength\`);
  // the glue and the release are part of the same peel, so they scale with it
  // and a sheet at bias 0 is flat, not flat with a fillet along one edge.
  float tension = U_tension * plBias;
  float release = U_release * plBias;
  vec2 d = U_dir;
  float half_ = (abs(d.x) * uSheet.x + abs(d.y) * uSheet.y) * 0.5;
  float f = -half_ + U_front * 2.0 * half_;
  float e = dot(p.xy, d);
  float s = f - e;
  if (s <= 0.0) {
    p.z += tension * U_radius * 0.45 * exp(s / (U_radius * 1.6));
  } else {
    float r = U_radius * (1.0 - 0.35 * tension);
    float phi = U_flap;
    float z0 = p.z;
    float theta = s / r;
    float q;
    float z;
    if (theta <= phi) {
      q = (r - z0) * sin(theta);
      z = r - (r - z0) * cos(theta);
    } else {
      float run = s - r * phi;
      q = (r - z0) * sin(phi) + run * cos(phi);
      z = r - (r - z0) * cos(phi) + run * sin(phi);
    }
    p.xy += d * (s - q);
    p.z = z;
  }
  if (release > 0.0) {
    p.z += release * half_ * 0.3;
    p.xy += d * release * half_ * 0.12;
  }
}
`,
		strength: "front",
		uniforms: (o) => ({
			dir: [Math.cos(o.angle * DEG$4), Math.sin(o.angle * DEG$4)],
			front: o.front,
			radius: o.radius,
			flap: o.flap * DEG$4,
			tension: o.tension,
			release: o.release
		})
	}
};
// packages/paperlab/src/deformers/registry.ts
const registry$2 = /* @__PURE__ */ new Map();
/** Community deformers register here; built-ins are pre-registered. */
function registerDeformer(deformer) {
	registry$2.set(deformer.id, deformer);
}
function getDeformer(id) {
	const d = registry$2.get(id);
	if (!d) throw new Error(`[paperlab] Unknown deformer "${id}". Registered: ${[...registry$2.keys()].join(", ")}`);
	return d;
}
function listDeformers() {
	return [...registry$2.keys()];
}
registerDeformer(roll);
registerDeformer(curl);
registerDeformer(bend);
registerDeformer(fold);
registerDeformer(wave);
registerDeformer(drape);
registerDeformer(crumple);
registerDeformer(lift);
/**
* Resolve a raw `deformers` stack — the Advanced fork of a behavior — into
* instances safe to render.
*
* The escape hatch used to pass its options straight through, so a preset
* naming an option that doesn't exist (`frequency` where wave wants
* `wavelength`) reached the GLSL builder as `undefined` and died there with
* a message about `.length`, or reached the CPU path and quietly produced
* NaN vertices. Parsing through each deformer's own schema turns that into
* the validation error it always was, and fills in defaults for whatever a
* hand-written preset left out.
*
* Disabled entries keep their slot: the GLSL uniform namespace is indexed by
* position, so dropping one here would rename every uniform after it.
*/
function resolveDeformerStack(raw) {
	return raw.map((instance, i) => {
		const deformer = getDeformer(instance.type);
		const parsed = (deformer.optionsSchema instanceof ZodObject ? deformer.optionsSchema.strict() : deformer.optionsSchema).safeParse(instance.options ?? {});
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(`[paperlab] deformers[${i}] ("${instance.type}"): ${issue ? `${issue.path.join(".") || "options"}: ${issue.message}` : "invalid options"}`);
		}
		return {
			type: instance.type,
			options: parsed.data,
			enabled: instance.enabled
		};
	});
}
/** True if any enabled instance re-deforms every frame (wave etc.). */
function stackIsAnimated(stack) {
	return stack.some((i) => i.enabled !== false && registry$2.get(i.type)?.animated);
}
// packages/paperlab/src/deformers/compose.ts
const scratchPos = new THREE.Vector3();
const scratchUv = new THREE.Vector2();
/**
* The resolved stack, reused across frames: two parallel arrays rather than a
* list of objects, refilled in place. `applyDeformerStack` runs every frame
* for any animated sheet, and a `filter()` plus a registry lookup per vertex
* is a per-frame allocation and 16k map probes for an answer that only
* changes when the stack does.
*/
const activeFns = [];
const activeOptions = [];
/**
* Run an ordered deformer stack over a sheet geometry: each vertex starts
* from its flat base position and flows through every enabled deformer in
* order. Writes positions in place and recomputes normals.
*/
function applyDeformerStack(geometry, basePositions, stack, ctx) {
	const position = geometry.attributes.position;
	const uv = geometry.attributes.uv;
	const array = position.array;
	const uvArray = uv.array;
	const count = position.count;
	activeFns.length = 0;
	activeOptions.length = 0;
	for (const instance of stack) {
		if (instance.enabled === false) continue;
		activeFns.push(getDeformer(instance.type).displace);
		activeOptions.push(instance.options);
	}
	array.set(basePositions);
	for (let k = 0; k < activeFns.length; k++) {
		const displace = activeFns[k];
		const options = activeOptions[k];
		for (let v = 0; v < count; v++) {
			const i3 = v * 3;
			const i2 = v * 2;
			scratchPos.set(array[i3], array[i3 + 1], array[i3 + 2]);
			scratchUv.set(uvArray[i2], uvArray[i2 + 1]);
			displace(scratchPos, scratchUv, options, ctx);
			array[i3] = scratchPos.x;
			array[i3 + 1] = scratchPos.y;
			array[i3 + 2] = scratchPos.z;
		}
	}
	position.needsUpdate = true;
	computeSheetNormals(geometry);
}
/** A single point through the stack — used for handle anchors and tests. */
function displacePoint(point, uvX, uvY, stack, ctx) {
	scratchUv.set(uvX, uvY);
	for (const instance of stack) {
		if (instance.enabled === false) continue;
		getDeformer(instance.type).displace(point, scratchUv, instance.options, ctx);
	}
	return point;
}
/**
* The densest grid any deformer in the stack REQUIRES to work at all, per
* axis — the componentwise max of every entry's floor projected onto the
* sheet's own X and Y by the direction that entry curves in.
*/
function stackMinSegments(stack, sheet) {
	const out = [2, 2];
	for (const instance of stack) {
		const deformer = getDeformer(instance.type);
		const floor = deformer.geometry?.minSegments;
		if (!floor) continue;
		take(out, deformer, instance.options, sheet, floor);
	}
	return out;
}
/**
* The densest grid any deformer in the stack WANTS, given the options it is
* actually carrying — what `segments: 'auto'` resolves to, per axis.
*
* Disabled instances are skipped, exactly as `applyDeformerStack` skips them:
* a deformer that is not displacing anything has no opinion about the grid.
* (`stackMinSegments` does not skip them, and that difference is deliberate —
* a floor is about what the stack could do, a target about what it is doing.)
*
* A deformer with no `autoSegments` falls back to its floor, which is the
* right answer for one whose cost does not move with its options.
*/
function stackAutoSegments(stack, sheet) {
	const out = [0, 0];
	for (const instance of stack) {
		if (instance.enabled === false) continue;
		const deformer = getDeformer(instance.type);
		const geometry = deformer.geometry;
		if (!geometry) continue;
		const want = geometry.autoSegments ? geometry.autoSegments(instance.options, sheet) : geometry.minSegments ?? 0;
		take(out, deformer, instance.options, sheet, want);
	}
	return out;
}
/** Project one demand onto the two axes and keep it if it raises either. */
function take(out, deformer, options, sheet, demand) {
	const declared = deformer.geometry?.axis?.(options, sheet);
	const [x, y] = axialSegments(sheet, typeof declared === "number" && Number.isFinite(declared) ? declared : null, demand);
	if (x > out[0]) out[0] = x;
	if (y > out[1]) out[1] = y;
}
// packages/paperlab/src/deformers/memory.ts
/**
* Paper memory: the sheet keeps what has been done to it.
*
* Every deformer is a pure function of its options — a sheet folded to 180°
* and back to 0° flows through the stack and comes out pristine. That is
* correct for cloth and wrong for paper, which is PLASTIC: the fibres break
* along the fold and the crease outlives it.
*
* The fix lives here rather than inside the deformers, and deliberately.
* Deformer purity is load-bearing — it is what gives the GLSL twins
* something to be identical to, what lets the field scale one instance's
* bend by a per-sheet bias, and what `test:parity` checks. So memory sits
* ABOVE the stack: it watches the stack the behavior built, and it rewrites
* that stack before it runs. Nothing below this file knows it exists.
*
* The whole layer is hero-path only. The field composes one GLSL program for
* every sheet in an instanced draw call, and a crease is per-sheet state —
* so a field of a hundred papers cannot carry a hundred crease sets without
* per-instance attributes that don't exist yet. `applyMemory` is called from
* `PaperMesh` and from nowhere in `field/`.
*/
/**
* What a paper at `takesSet: 1` keeps of a fold, as a fraction of the angle
* it was folded to.
*
* Kraft folded flat (180°) comes to rest around 30° open, which is `180 ×
* 0.85 × 0.2`. Keeping this multiplier here rather than folding it into the
* stock values is what lets `memory.set` and `Stock.takesSet` both be honest
* 0..1 knobs that use their whole range, instead of designer-facing sliders
* that do everything interesting in their bottom fifth.
*/
const MAX_SET = .2;
/**
* Hinge width of a remembered crease, world units.
*
* Sharper than `fold`'s own 0.04 default, because a crease is not a fold: a
* fold bends fibres that are pushing back, a crease is the line where they
* already gave up. It is a constant rather than a schema field because it is
* a property of broken paper and not a thing anyone tunes — `depth` is the
* knob, and a second one here would only ever be set wrong.
*/
const CREASE_RADIUS = .03;
/** What the crease shader carries, and so what memory may record. */
const MAX_CREASES = 4;
/**
* A crease line in canonical form, for identity only.
*
* `(angle, offset)` and `(angle + 180, -offset)` name the same line through
* the sheet — they differ in which half `fold` treats as the flap, not in
* where the crease is. `letter-fold` uses exactly that pair (270 at +h/6 and
* 90 at +h/6) and they are two DIFFERENT lines; folding both into a half-turn
* range is what keeps them apart, and what stops a residual fold being
* stacked on top of a live one that is already there.
*/
function canonicalLine(angle, offset) {
	let a = (angle % 360 + 360) % 360;
	let o = offset;
	if (a >= 180) {
		a -= 180;
		o = -o;
	}
	return [a, o];
}
/** Whether two folds/creases describe the same physical line on the sheet. */
function sameLine(a, b) {
	const [aa, ao] = canonicalLine(a.angle, a.offset);
	const [ba, bo] = canonicalLine(b.angle, b.offset);
	const d = Math.abs(aa - ba);
	return Math.min(d, 180 - d) <= 2 && Math.abs(ao - bo) <= .02;
}
/**
* Fold a sheet's remembered creases into the stack that is about to run.
*
* A crease is a FLOOR on the fold at its line, never an addition. Where the
* behavior is already folding that line further, the crease is invisible and
* contributes nothing; as the behavior lets go, the fold angle falls to the
* crease's depth and stops there. That is what makes the crease appear on
* the way back out of a fold without anything having to detect the release —
* and it is why the residual is written INTO the live instance rather than
* added beside it. Two folds on one line would not be a deeper crease, they
* would be two creases a hair apart, and `fold` does not commute.
*
* Creases with no live fold on their line are prepended: a sheet that is
* already creased is creased BEFORE the behavior gets hold of it, so the
* behavior bends a creased sheet rather than the crease bending a bent one.
*/
function applyMemory(stack, creases) {
	if (creases.length === 0) return stack;
	let out = stack;
	const loose = [];
	for (const crease of creases) {
		if (Math.abs(crease.depth) < 1) continue;
		const index = out.findIndex((i) => i.type === "fold" && i.enabled !== false && sameLine(i.options, crease));
		if (index === -1) {
			loose.push(crease);
			continue;
		}
		const live = out[index];
		const options = live.options;
		if (Math.abs(options.foldAngle) >= Math.abs(crease.depth)) continue;
		if (out === stack) out = [...stack];
		out[index] = {
			...live,
			options: {
				...options,
				foldAngle: crease.depth
			}
		};
	}
	if (loose.length === 0) return out;
	return [...loose.map(toFold), ...out];
}
/** A remembered crease as the deformer that draws it. */
function toFold(crease) {
	return {
		type: "fold",
		options: {
			angle: crease.angle,
			offset: crease.offset,
			foldAngle: crease.depth,
			radius: CREASE_RADIUS
		}
	};
}
/**
* Watches a running deformer stack and records the creases it leaves.
*
* One per sheet, driven from the frame loop. It is deliberately not a
* reducer over config: recording has to happen at frame rate to catch the
* peak of a fold, and routing sixty writes a second through React would cost
* more than the whole rest of the feature. Instead this holds the live truth
* and says when it has changed, and the host persists that at its own pace —
* the same split `onBehaviorChange` already uses for handle drags.
*
* Slots are keyed by POSITION in the stack, which is the only stable identity
* a fold has: a behavior's stack is a pure function of its options, so
* `stack[1]` is the same fold from frame to frame, while its angle and offset
* are exactly the things that may legitimately move.
*/
var CreaseTracker = class {
	slots = /* @__PURE__ */ new Map();
	recorded = [];
	authored = [];
	/** What `observe` last handed out, so an echo can be told from an edit. */
	lastReported = [];
	constructor(authored = []) {
		this.authored = authored;
	}
	/**
	* Forget how the paper got here without forgetting the creases.
	*
	* Called when the stack is replaced wholesale (a new behavior, a new
	* sheet): the slots describe folds that no longer exist, but a crease is a
	* property of the paper and survives being put down and picked up.
	*/
	reset(authored = this.creases) {
		this.slots.clear();
		this.recorded = [];
		this.authored = authored;
	}
	/**
	* Take on a crease set that came from outside, and work out which kind of
	* outside it was — because the two kinds want opposite things.
	*
	* It is USUALLY this tracker's own recording coming back, a frame or two
	* after `onCrease` handed it to the host. Then the slots must survive: the
	* fold that made the crease is very likely still closing, and resetting
	* its peak on the host's echo would stall the crease halfway into the
	* fold that was making it.
	*
	* But it can also be somebody EDITING the paper — a depth dragged down in
	* a panel, a shared link opened, a state's overrides settling. Then the
	* slots are the wrong story to keep. `merge` takes the deeper of two
	* creases on a line, so a recording of 20° would quietly outvote a human
	* asking for 5° and the slider would appear not to work; and it would go
	* on outvoting it, because the fold that recorded the 20 is still sitting
	* in a slot. An edit means the paper is what it is now, and the next
	* crease has to be earned by folding it again.
	*
	* The two are told apart by what we last reported. Anything else is an
	* edit, which is the safe way round: mistaking an echo for an edit costs
	* a crease that gets re-recorded on the next fold, while mistaking an edit
	* for an echo costs a control that does not work.
	*/
	adopt(creases) {
		if (!same(creases, this.lastReported)) this.slots.clear();
		this.authored = creases;
		this.recorded = [];
	}
	/** Everything the sheet currently carries, authored and recorded merged. */
	get creases() {
		return merge(this.authored, this.recorded);
	}
	/**
	* Take one frame's reading. Returns true when the crease set changed by
	* enough to be worth telling anyone about.
	*/
	observe(stack, set) {
		if (set <= 0) return false;
		for (let i = 0; i < stack.length; i++) {
			const instance = stack[i];
			if (instance.type !== "fold" || instance.enabled === false) continue;
			const o = instance.options;
			const magnitude = Math.abs(o.foldAngle);
			const slot = this.slots.get(i);
			if (!slot || Math.abs(slot.angle - o.angle) > 2 || Math.abs(slot.offset - o.offset) > .02) {
				this.slots.set(i, {
					angle: o.angle,
					offset: o.offset,
					trough: magnitude,
					bestGrowth: 0,
					bestPeak: magnitude,
					sign: o.foldAngle < 0 ? -1 : 1
				});
				continue;
			}
			if (magnitude < slot.trough) slot.trough = magnitude;
			const growth = magnitude - slot.trough;
			if (growth > slot.bestGrowth) {
				slot.bestGrowth = growth;
				slot.bestPeak = magnitude;
				slot.sign = o.foldAngle < 0 ? -1 : 1;
			}
		}
		const next = [];
		for (const slot of this.slots.values()) {
			if (slot.bestGrowth < 45) continue;
			const depth = slot.sign * slot.bestPeak * set * MAX_SET;
			if (Math.abs(depth) < 1) continue;
			next.push({
				angle: slot.angle,
				offset: slot.offset,
				depth
			});
		}
		if (same(next, this.recorded)) return false;
		this.recorded = next;
		this.lastReported = this.creases;
		return true;
	}
};
/**
* Merge two crease sets, deepest wins per line, capped at what the shader
* carries.
*
* Recorded creases meet authored ones on the same line whenever a preset
* ships pre-creased and then gets folded along its own crease — and the
* answer there is the deeper of the two, not their sum: folding a creased
* sheet along its crease does not double the crease, it just re-makes it.
*/
function merge(authored, recorded) {
	const out = [];
	for (const crease of [...recorded, ...authored]) {
		const existing = out.find((c) => sameLine(c, crease));
		if (!existing) {
			out.push({ ...crease });
			continue;
		}
		if (Math.abs(crease.depth) > Math.abs(existing.depth)) existing.depth = crease.depth;
	}
	if (out.length > 4) {
		out.sort((a, b) => Math.abs(b.depth) - Math.abs(a.depth));
		out.length = 4;
	}
	return out;
}
/** Whether two crease sets are the same to within a degree of depth. */
function same(a, b) {
	if (a.length !== b.length) return false;
	return a.every((crease, i) => {
		const other = b[i];
		return sameLine(crease, other) && Math.abs(crease.depth - other.depth) < .5;
	});
}
// packages/paperlab/src/surface/creases.ts
/** How many crease lines the shader carries. */
const MAX_SHADED = 4;
/**
* Everything that should draw as a crease line, from the two places creases
* come from.
*
* `surface.creaseLines` is authored SHADING: a designer saying "put fold
* marks here", with no geometry behind it. `memory.creases` is what the paper
* has actually been folded along, and it bends the sheet as well as marking
* it. They coexist because they answer different questions, and the authored
* ones come first so that a hand-placed mark is never the one dropped at the
* cap.
*
* The authored ones are the only ones converted, because they are the only
* ones authored in a different language: `creaseLines` places lines as
* fractions across the sheet, which is the right thing to type by hand and
* the wrong thing to shade with.
*/
function resolveCreases(surface, creases, sheet) {
	const out = [];
	const lines = surface.creaseLines;
	if (lines) {
		const angle = lines.angle + 90;
		const span = spanAlong(sheet, angle);
		for (const position of lines.positions) out.push({
			angle,
			offset: (position - .5) * span,
			strength: lines.strength
		});
	}
	for (const crease of creases) out.push(creaseShading(crease));
	if (out.length > MAX_SHADED) out.length = MAX_SHADED;
	return out;
}
/**
* A remembered crease as the fragment shader draws it — which is now the same
* crease, with only its depth reinterpreted.
*
* A crease reads hardest around a right angle and then saturates: a sheet
* folded flat and reopened is not four times the mark of one folded to 45°,
* it is a slightly harder version of the same line. The divisor is the depth
* a 90° fold leaves in paper that remembers everything — read off
* {@link MAX_SET} rather than written out, so retuning how much paper keeps
* cannot leave the shading calibrated against the old answer.
*
* The sign survives: see {@link CreaseShading.strength}.
*/
function creaseShading(crease) {
	return {
		angle: crease.angle,
		offset: crease.offset,
		strength: Math.max(-1, Math.min(1, -crease.depth / (90 * MAX_SET)))
	};
}
// packages/paperlab/src/behaviors/registry.ts
const registry$1 = /* @__PURE__ */ new Map();
/** Community behaviors register here; built-ins are pre-registered. */
function registerBehavior(behavior) {
	registry$1.set(behavior.id, behavior);
}
function getBehavior(id) {
	const b = registry$1.get(id);
	if (!b) throw new Error(`[paperlab] Unknown behavior "${id}". Registered: ${[...registry$1.keys()].join(", ")}`);
	return b;
}
function listBehaviors() {
	return [...registry$1.keys()];
}
registerBehavior(peel);
registerBehavior(unroll);
registerBehavior(flip);
registerBehavior(letterFold);
registerBehavior(hang);
registerBehavior(fly);
registerBehavior(fall);
registerBehavior(carry);
registerBehavior(flight);
registerBehavior(crumpleBehavior);
registerBehavior(settle);
registerBehavior(ribbon);
registerBehavior(sticker);
// packages/paperlab/src/physics/idle.ts
const idleNames = [
	"float",
	"tumble",
	"dangle",
	"taped",
	"breeze"
];
const idlePresets = {
	float: {
		id: "float",
		label: "Float",
		transform(t, pose) {
			pose.position[1] = Math.sin(t * .9) * .05;
			pose.rotation[1] = Math.sin(t * .31) * .16;
			pose.rotation[2] = Math.sin(t * .23 + 1.2) * .05;
		}
	},
	tumble: {
		id: "tumble",
		label: "Tumble",
		transform(t, pose) {
			pose.rotation[0] = Math.sin(t * .5 + 1) * .6;
			pose.rotation[2] = Math.sin(t * .7) * .5;
			pose.position[1] = Math.sin(t * 1.4) * .07;
			pose.position[0] = Math.sin(t * .35) * .14;
		},
		stack: () => [{
			type: "wave",
			options: {
				amplitude: .02,
				wavelength: .9,
				speed: .9,
				angle: 25,
				pinnedEdge: "none"
			}
		}]
	},
	dangle: {
		id: "dangle",
		label: "Dangle",
		transform(t, pose) {
			pose.rotation[2] = Math.sin(t * 1.5) * .06;
			pose.rotation[0] = Math.sin(t * 1.1 + .7) * .03;
		}
	},
	taped: {
		id: "taped",
		label: "Taped",
		stack: () => [{
			type: "wave",
			options: {
				amplitude: .025,
				wavelength: 1.2,
				speed: .45,
				angle: 90,
				pinnedEdge: "top"
			}
		}]
	},
	breeze: {
		id: "breeze",
		label: "Breeze",
		stack: () => [{
			type: "wave",
			options: {
				amplitude: .035,
				wavelength: .5,
				speed: 1,
				angle: 20,
				pinnedEdge: "none"
			}
		}]
	}
};
function getIdlePreset(name) {
	return idlePresets[name];
}
// packages/paperlab/src/physics/cloth.ts
const FIXED_DT$1 = 1 / 120;
const SOLVER_ITERATIONS$1 = 5;
/**
* How much of the wind reaches a sheet turned edge-on to it.
*
* Zero would be the textbook answer and the wrong one: a sheet hanging exactly
* along the wind would then hang perfectly still forever, because the one
* thing that could break the symmetry is the wind it is not feeling. Real air
* is turbulent and finds it. Small enough that a sheet still visibly turns its
* face to the wind, large enough that it never stalls.
*/
const AERO_TURBULENCE = .15;
/**
* How much of the sheet a hand takes hold of, in world units.
*
* A grab used to move exactly ONE particle, which is a pin and not a pinch:
* the sheet came to a point under the cursor and the rest of it hung off that
* singularity, which is the look every cheap cloth demo has. Fingers hold a
* patch about a centimetre across, and against a sheet whose width is one
* world unit — call it A4 — that is about 0.05.
*
* Clamped at both ends where it is used. Below a cell and a half it collapses
* back to the single particle it is replacing however fine the grid is; above
* a fifth of the sheet a hand would be holding most of a small one.
*/
const GRAB_RADIUS = .05;
const SLEEP_EPSILON$1 = 1e-6;
const SLEEP_FRAMES$1 = 45;
/**
* How the hold falls off across that patch: 1 at the centre, 0 at the rim.
*
* Not a hard patch. Pinning a disc of particles rigidly is as wrong as pinning
* one, in the other direction — the sheet gets a stiff coin in the middle of
* it that gravity cannot bend. A falloff means the centre is held, the rim is
* free, and everything between is partly both, which is what the pad of a
* finger actually does to paper.
*
* Smoothstep rather than linear so the weight arrives at the rim with zero
* slope; a kink in the weight is a visible crease in the drape.
*/
function grabFalloff(distance, radius) {
	const s = 1 - Math.min(1, Math.max(0, distance / radius));
	return s * s * (3 - 2 * s);
}
/**
* Verlet mass-spring grid on the sheet's own vertices — structural + shear +
* bend springs, pins as the interface, wind as a force field, fixed timestep
* with substeps, sleep when kinetic energy is negligible.
*
* Cloth solves the particles and hands them on: `PaperMesh` runs the deformer
* stack over `positions`, so a behavior composes with the sim rather than
* replacing it (pinned by `cloth-hosts-a-shape.test.ts`). Only the STRIP owns
* its vertices outright — its rows are chain nodes, not the sheet's grid.
* Pure JS, no three dependency.
*/
var ClothSim = class {
	cols;
	rows;
	count;
	/** The sheet this grid was laid out on. Read by {@link adopt}. */
	width;
	height;
	positions;
	prev;
	/** Where the constructor laid every particle out — what {@link restore} puts back. */
	laidOut;
	pinned;
	pinTargets;
	/**
	* The constraints, one typed array per field rather than one object each.
	*
	* Because the effects layer has to vary them across the sheet, and an
	* object with a fixed `rest` cannot be varied cheaply. Paper that chars
	* SHRINKS — that is what curls it toward the flame, not softening — which
	* is a shorter rest length on exactly the constraints the heat reached.
	* Burnt-through paper has to stop pulling on what is left, which is a
	* broken flag. A wet corner is floppier than the dry sheet above it, which
	* is a per-constraint stiffness. None of that is in this file; this file
	* only makes it possible, and at the defaults below the solve is
	* bit-identical to the object version it replaces.
	*/
	constraintCount;
	constraintA;
	constraintB;
	/** 0 = structural, 1 = shear, 2 = bend (scaled by `stiffness` at solve time). */
	constraintKind;
	/**
	* The length each constraint is laid out at. Never changes; the reference
	* to shrink from.
	*
	* Float64, not Float32, and that is measured rather than cautious: with
	* single-precision rest lengths every one of them rounded, and the first
	* typed-array version of this solve disagreed with the object version it
	* replaced in 476–711 of 714 coordinates after five seconds. The object
	* version held a JS number, which is a double.
	*/
	naturalLength;
	/** The length it pulls toward now. `naturalLength` until something shrinks or stretches it. */
	restLength;
	/** A multiplier on the constraint's own strength. 1 is the paper as built. */
	constraintStiffness;
	/** Non-zero where the paper between two particles is gone. Skipped by the solve. */
	broken;
	/**
	* How easily each particle is moved, 0..1: one over its mass, relative to
	* dry paper.
	*
	* Mass matters in exactly two places here, and both are wired, because a
	* "heavier" that touched neither would be another knob that does nothing.
	* Gravity is an acceleration, so weight alone does not make wet paper fall
	* differently. What does: the air pushes a heavy particle less (the aero
	* term is divided by mass), and the constraint solve moves a heavy particle
	* less than a light one it is tied to. Zero is infinite mass: static, moved by nothing — not the air, not the solve, and not gravity either.
	*/
	invMass;
	/**
	* How far the middle of each BEND spring sits off the line between its ends
	* when relaxed, along the sheet's normal — a signed rest curvature, as a
	* sagitta in world units. Ignored on every other kind of constraint.
	*
	* Positive curls the paper toward its FRONT, the face a flat sheet turns to
	* +z — which puts the middle of each span that far BEHIND its ends. Paper
	* curling toward you is hollow on the side you see; the first cut of this
	* had the middle in front, which is a dome, and a dome's rim goes the other
	* way.
	*
	* The only lever here with a sign, and the sign is why it exists. A bend
	* spring is a distance, and a distance cannot tell paper curled toward you
	* from paper curled away: shorten it and the sheet buckles, but which way
	* is a coin toss, and gravity can flip it through later. Measured on the
	* first version, which pushed hot paper toward the front along its normal
	* and left the char to hold it — the curl held while the heat did and
	* snapped through to the BACK the moment the front had passed. Charred
	* paper stays curled toward the side that burnt because that side shrank
	* more: a curvature built into the material, which is what this is.
	*
	* Solved as a couple — the middle moves one way, the two ends half as far
	* the other — so it bends the sheet and never pushes it anywhere. A push
	* cannot do this job: it moves paper, and a uniformly curled sheet in still
	* air has no business going anywhere.
	*/
	/**
	* An acceleration on each particle from whatever is in the air around the
	* sheet, xyz — the fire's updraft, so far (`DamageCoupling`). Not the wind:
	* the wind is one thing blowing on the whole sheet, and this is local, a
	* hot column over a burning rim and nothing a hand's width away.
	*
	* An acceleration rather than a force, so it lifts a soaked sheet no
	* differently from a dry one: hot air does not know what paper weighs.
	*/
	draught;
	restBend;
	/** For each bend spring, the particle between its ends; -1 for every other kind. */
	constraintMiddle;
	params;
	time = 0;
	accumulator = 0;
	stillFrames = 0;
	grabbedIndex = -1;
	/**
	* A normal per particle, refreshed once a frame.
	*
	* The sim needs these for one thing only — how much wind each part of the
	* sheet is actually catching — and it needs its OWN rather than the mesh's,
	* because the mesh's are computed after the fact by the adapter and a
	* deformer may be running over the top of them by then. Once a frame rather
	* than once a substep: paper does not turn far in eight milliseconds, and
	* this is the only part of the step that is not a constraint solve.
	*/
	normals;
	/**
	* How hard each particle is held, 0..1. Zero for all but the handful under
	* a hand, so it doubles as the inverse mass the constraint solver wants:
	* a particle is as immovable as it is held.
	*/
	grabWeights;
	/** Just the held ones, so nothing iterates the whole sheet to find six. */
	grabbed = [];
	/** Each held particle's offset from the one under the cursor, at grab time. */
	grabOffsets = /* @__PURE__ */ new Float32Array(0);
	/** Where the hand was at the start of the last step, and how fast it moved. */
	grabAt = /* @__PURE__ */ new Float32Array(3);
	grabWas = /* @__PURE__ */ new Float32Array(3);
	grabVelocity = /* @__PURE__ */ new Float32Array(3);
	/** True when the sim has settled and steps are skipped. */
	asleep = false;
	constructor(cols, rows, width, height, pins, params) {
		this.cols = cols;
		this.rows = rows;
		this.count = cols * rows;
		this.width = width;
		this.height = height;
		this.params = { ...params };
		this.positions = new Float32Array(this.count * 3);
		this.prev = new Float32Array(this.count * 3);
		this.pinned = new Uint8Array(this.count);
		this.pinTargets = new Float32Array(this.count * 3);
		this.grabWeights = new Float32Array(this.count);
		this.normals = new Float32Array(this.count * 3);
		for (let i = 0; i < this.count; i++) this.normals[i * 3 + 2] = 1;
		for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
			const i3 = (r * cols + c) * 3;
			this.positions[i3] = (c / (cols - 1) - .5) * width;
			this.positions[i3 + 1] = (.5 - r / (rows - 1)) * height;
			this.positions[i3 + 2] = 0;
		}
		this.prev.set(this.positions);
		this.laidOut = this.positions.slice();
		const idx = (r, c) => r * cols + c;
		const links = [];
		const link = (a, b, kind) => {
			links.push(a, b, kind);
		};
		for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
			if (c + 1 < cols) link(idx(r, c), idx(r, c + 1), 0);
			if (r + 1 < rows) link(idx(r, c), idx(r + 1, c), 0);
			if (c + 1 < cols && r + 1 < rows) {
				link(idx(r, c), idx(r + 1, c + 1), 1);
				link(idx(r, c + 1), idx(r + 1, c), 1);
			}
			if (c + 2 < cols) link(idx(r, c), idx(r, c + 2), 2);
			if (r + 2 < rows) link(idx(r, c), idx(r + 2, c), 2);
		}
		const m = links.length / 3;
		this.constraintCount = m;
		this.constraintA = new Uint32Array(m);
		this.constraintB = new Uint32Array(m);
		this.constraintKind = new Uint8Array(m);
		this.naturalLength = new Float64Array(m);
		this.restLength = new Float64Array(m);
		this.constraintStiffness = new Float64Array(m).fill(1);
		this.broken = new Uint8Array(m);
		this.restBend = new Float64Array(m);
		this.draught = new Float64Array(this.count * 3);
		this.constraintMiddle = new Int32Array(m).fill(-1);
		for (let k = 0; k < m; k++) {
			const a = links[k * 3];
			const b = links[k * 3 + 1];
			this.constraintA[k] = a;
			this.constraintB[k] = b;
			this.constraintKind[k] = links[k * 3 + 2];
			if (this.constraintKind[k] === 2) this.constraintMiddle[k] = (a + b) / 2;
			const dx = this.positions[a * 3] - this.positions[b * 3];
			const dy = this.positions[a * 3 + 1] - this.positions[b * 3 + 1];
			const rest = Math.hypot(dx, dy);
			this.naturalLength[k] = rest;
			this.restLength[k] = rest;
		}
		this.invMass = new Float32Array(this.count).fill(1);
		const pin = (r, c) => {
			const i = idx(r, c);
			this.pinned[i] = 1;
			this.pinTargets.set(this.positions.subarray(i * 3, i * 3 + 3), i * 3);
		};
		if (pins === "top-edge") for (let c = 0; c < cols; c++) pin(0, c);
		if (pins === "top-corners") {
			pin(0, 0);
			pin(0, cols - 1);
		}
		if (pins === "corner") pin(0, 0);
	}
	/**
	* Carry a previous sim's drape across a rebuild.
	*
	* Sheet dimensions are a GEOMETRY dependency, so changing them builds a new
	* mesh and a new sim, and a new sim starts flat — which means a draped sheet
	* snaps rigid the instant it is resized. Nothing about the physics requires
	* that; it is only that nobody had carried the state over.
	*
	* What carries is the FREE particles, scaled by how much the sheet grew:
	* the constraints' rest lengths are laid out afresh at the new size, so
	* scaling the drape by the same ratio leaves every constraint exactly as
	* violated as it was and the sim simply continues. Pinned particles keep
	* the new layout's own rest positions instead — a pin holds a CORNER, and
	* the corner is where the resized sheet says it is.
	*
	* Refused in one case only: a different grid, because there is no
	* correspondence between the two sets of particles and the nearest thing to
	* one would be a guess. Everything else carries — a resize, a change of
	* pins, a deformer appearing on top. The sheet's state belongs to the sheet,
	* and none of those is a reason to have never fallen.
	*
	* That matters most for the one that is not a resize at all: a shape
	* arriving over a simulation rebuilds the mesh (the stack has its own
	* opinion about tessellation) without touching a single thing the physics
	* knows about. Resetting there would mean the sheet snapped flat the instant
	* you tried to fold the sheet you were holding, which is the whole point of
	* being able to.
	*
	* Returns whether it took.
	*/
	adopt(previous) {
		if (!previous || previous.cols !== this.cols || previous.rows !== this.rows) return false;
		const sx = previous.width > 0 ? this.width / previous.width : 1;
		const sy = previous.height > 0 ? this.height / previous.height : 1;
		const sz = (sx + sy) / 2;
		for (let i = 0; i < this.count; i++) {
			if (this.pinned[i]) continue;
			const i3 = i * 3;
			this.positions[i3] = previous.positions[i3] * sx;
			this.positions[i3 + 1] = previous.positions[i3 + 1] * sy;
			this.positions[i3 + 2] = previous.positions[i3 + 2] * sz;
			this.prev[i3] = previous.prev[i3] * sx;
			this.prev[i3 + 1] = previous.prev[i3 + 1] * sy;
			this.prev[i3 + 2] = previous.prev[i3 + 2] * sz;
		}
		this.wake();
		return true;
	}
	setParams(params) {
		let changed = false;
		for (const key of [
			"stiffness",
			"gravity",
			"wind",
			"floor"
		]) {
			const value = params[key];
			if (value !== void 0 && value !== this.params[key]) {
				this.params[key] = value;
				changed = true;
			}
		}
		if (changed) this.wake();
	}
	wake() {
		this.asleep = false;
		this.stillFrames = 0;
	}
	/**
	* Back to the sheet as it was laid out: flat, still, every particle where
	* the constructor put it. Pins, a grab and every lever are left alone.
	*
	* For a history that has been rewound — a burn played back from an earlier
	* moment, say, which hands back paper that had burnt away and paper that
	* had FALLEN, lying on the floor with its springs to the sheet suddenly
	* whole again. Solved from there, the solve hauls it up through the sheet
	* in a tangle. Laid out afresh, it is simply the sheet it is again.
	*/
	restore() {
		this.positions.set(this.laidOut);
		this.prev.set(this.laidOut);
		this.accumulator = 0;
		this.wake();
	}
	/**
	* Take hold of the sheet at one particle.
	*
	* Separate from {@link grabNearest} because the particle a hand grabbed is
	* not always the particle nearest the point it touched: with a deformer
	* running over the simulation, what the pointer hit was a RENDERED vertex,
	* and the vertex it hit is the particle of the same index — the stack maps
	* a point to a point and never reorders them.
	*
	* What is taken hold of is a PATCH around that particle, not the particle
	* alone — see {@link GRAB_RADIUS}. The patch is measured across the GRID
	* rather than through space, because a hand holds a piece of the sheet and
	* keeps holding the same piece: measured through space, a fold that brought
	* a far corner near the fingers would silently add it to the grip.
	*/
	grab(index) {
		this.grabbedIndex = index >= 0 && index < this.count ? index : -1;
		this.grabWeights.fill(0);
		this.grabbed = [];
		if (this.grabbedIndex < 0) {
			this.grabOffsets = /* @__PURE__ */ new Float32Array(0);
			this.wake();
			return -1;
		}
		const cellX = this.cols > 1 ? this.width / (this.cols - 1) : this.width;
		const cellY = this.rows > 1 ? this.height / (this.rows - 1) : this.height;
		const cell = Math.max(cellX, cellY, 1e-6);
		const radius = Math.min(Math.max(GRAB_RADIUS, cell * 1.5), Math.max(cell, Math.min(this.width, this.height) * .2));
		const centreRow = Math.floor(this.grabbedIndex / this.cols);
		const centreCol = this.grabbedIndex % this.cols;
		const spanRows = Math.ceil(radius / cellY);
		const spanCols = Math.ceil(radius / cellX);
		const offsets = [];
		const anchor = this.grabbedIndex * 3;
		for (let r = centreRow - spanRows; r <= centreRow + spanRows; r++) {
			if (r < 0 || r >= this.rows) continue;
			for (let c = centreCol - spanCols; c <= centreCol + spanCols; c++) {
				if (c < 0 || c >= this.cols) continue;
				const i = r * this.cols + c;
				if (this.pinned[i] || this.invMass[i] <= 0) continue;
				const distance = Math.hypot((c - centreCol) * cellX, (r - centreRow) * cellY);
				const weight = i === this.grabbedIndex ? 1 : grabFalloff(distance, radius);
				if (weight <= 0) continue;
				this.grabWeights[i] = weight;
				this.grabbed.push(i);
				const i3 = i * 3;
				offsets.push(this.positions[i3] - this.positions[anchor], this.positions[i3 + 1] - this.positions[anchor + 1], this.positions[i3 + 2] - this.positions[anchor + 2]);
			}
		}
		if (this.grabbed.length === 0) {
			this.grabbedIndex = -1;
			this.grabOffsets = /* @__PURE__ */ new Float32Array(0);
			this.wake();
			return -1;
		}
		this.grabOffsets = Float32Array.from(offsets);
		this.grabAt.set(this.positions.subarray(anchor, anchor + 3));
		this.grabWas.set(this.grabAt);
		this.grabVelocity.fill(0);
		this.wake();
		return this.grabbedIndex;
	}
	/** Nearest particle to a local-space point — the grab interface. */
	grabNearest(x, y, z) {
		let best = -1;
		let bestDist = Infinity;
		for (let i = 0; i < this.count; i++) {
			const dx = this.positions[i * 3] - x;
			const dy = this.positions[i * 3 + 1] - y;
			const dz = this.positions[i * 3 + 2] - z;
			const d = dx * dx + dy * dy + dz * dz;
			if (d < bestDist) {
				bestDist = d;
				best = i;
			}
		}
		return this.grab(best);
	}
	/** How hard one particle is being held, 0..1 — for tests and for the adapter. */
	grabWeightAt(index) {
		return this.grabWeights[index] ?? 0;
	}
	/** Where the fingers are now. The patch follows, each particle by its weight. */
	moveGrab(x, y, z) {
		if (this.grabbedIndex < 0) return;
		this.grabAt[0] = x;
		this.grabAt[1] = y;
		this.grabAt[2] = z;
		this.wake();
	}
	/**
	* Let go — and let go at SPEED.
	*
	* This used to drop the paper dead. Every held particle had its previous
	* position overwritten with its current one on the way past, and in a verlet
	* integrator the gap between those two IS the velocity, so a sheet whipped
	* across the frame and released came to a perfect standstill and then fell
	* straight down. Whatever you did with your hand, the paper had never heard
	* of it.
	*
	* The hand's velocity is measured per second (see {@link step}) and spent
	* here, converted into the one-substep gap the integrator reads it back out
	* of. Measured per second rather than per frame because a frame is not a
	* fixed length and a substep is: throwing the same sheet at the same speed
	* must not depend on what the frame rate happened to be.
	*/
	release() {
		for (const i of this.grabbed) {
			const i3 = i * 3;
			const held = this.grabWeights[i];
			this.prev[i3] = this.positions[i3] - this.grabVelocity[0] * FIXED_DT$1 * held;
			this.prev[i3 + 1] = this.positions[i3 + 1] - this.grabVelocity[1] * FIXED_DT$1 * held;
			this.prev[i3 + 2] = this.positions[i3 + 2] - this.grabVelocity[2] * FIXED_DT$1 * held;
		}
		this.grabbedIndex = -1;
		this.grabbed = [];
		this.grabWeights.fill(0);
		this.grabVelocity.fill(0);
		this.wake();
	}
	step(delta) {
		if (this.asleep) return;
		if (this.grabbedIndex >= 0 && delta > 0) {
			for (let axis = 0; axis < 3; axis++) this.grabVelocity[axis] = (this.grabAt[axis] - this.grabWas[axis]) / delta;
			this.grabWas.set(this.grabAt);
		}
		this.updateNormals();
		this.accumulator = Math.min(this.accumulator + delta, FIXED_DT$1 * 4);
		while (this.accumulator >= FIXED_DT$1) {
			this.substep(FIXED_DT$1);
			this.accumulator -= FIXED_DT$1;
		}
	}
	/**
	* Which way each part of the sheet is facing, by central difference across
	* the grid.
	*
	* Clamped at the edges rather than wrapped or skipped: an edge particle
	* takes the one-sided difference, which is the same normal its neighbour
	* has, and an edge with no normal is an edge the wind cannot push.
	*
	* Which SIDE the normal points at is deliberately not worried about. The
	* force below is `n (n·v)`, a quadratic form, and that is unchanged by
	* flipping n — which is exactly right for paper, a surface with no front as
	* far as the air is concerned.
	*/
	updateNormals() {
		const p = this.positions;
		const n = this.normals;
		for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) {
			const left = (r * this.cols + (c > 0 ? c - 1 : c)) * 3;
			const right = (r * this.cols + (c < this.cols - 1 ? c + 1 : c)) * 3;
			const up = ((r > 0 ? r - 1 : r) * this.cols + c) * 3;
			const down = ((r < this.rows - 1 ? r + 1 : r) * this.cols + c) * 3;
			const ux = p[right] - p[left];
			const uy = p[right + 1] - p[left + 1];
			const uz = p[right + 2] - p[left + 2];
			const vx = p[down] - p[up];
			const vy = p[down + 1] - p[up + 1];
			const vz = p[down + 2] - p[up + 2];
			const nx = vy * uz - vz * uy;
			const ny = vz * ux - vx * uz;
			const nz = vx * uy - vy * ux;
			const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
			const i3 = (r * this.cols + c) * 3;
			if (length > 1e-12) {
				n[i3] = nx / length;
				n[i3 + 1] = ny / length;
				n[i3 + 2] = nz / length;
			} else {
				n[i3] = 0;
				n[i3 + 1] = 0;
				n[i3 + 2] = 0;
			}
		}
	}
	substep(dt) {
		const { gravity, wind, stiffness, floor } = this.params;
		const p = this.positions;
		const damping = .985;
		const dt2 = dt * dt;
		this.time += dt;
		let maxTravel = 0;
		for (let i = 0; i < this.count; i++) {
			const i3 = i * 3;
			if (this.pinned[i]) {
				p[i3] = this.pinTargets[i3];
				p[i3 + 1] = this.pinTargets[i3 + 1];
				p[i3 + 2] = this.pinTargets[i3 + 2];
				this.prev[i3] = p[i3];
				this.prev[i3 + 1] = p[i3 + 1];
				this.prev[i3 + 2] = p[i3 + 2];
				continue;
			}
			const x = p[i3];
			const y = p[i3 + 1];
			const z = p[i3 + 2];
			const vx = (x - this.prev[i3]) * damping;
			const vy = (y - this.prev[i3 + 1]) * damping;
			const vz = (z - this.prev[i3 + 2]) * damping;
			const gust = wind * (.55 + .45 * Math.sin(this.time * 1.7 + x * 2.1 + y * 1.3)) * .9;
			const relX = gust * .25 - vx / dt;
			const relY = -vy / dt;
			const relZ = gust - vz / dt;
			const nx = this.normals[i3];
			const ny = this.normals[i3 + 1];
			const nz = this.normals[i3 + 2];
			const facing = nx * relX + ny * relY + nz * relZ;
			const ax = nx * facing * .85 + gust * .25 * AERO_TURBULENCE;
			const ay = ny * facing * .85;
			const az = nz * facing * .85 + gust * AERO_TURBULENCE;
			const im = this.invMass[i];
			if (im <= 0) {
				this.prev[i3] = x;
				this.prev[i3 + 1] = y;
				this.prev[i3 + 2] = z;
				continue;
			}
			this.prev[i3] = x;
			this.prev[i3 + 1] = y;
			this.prev[i3 + 2] = z;
			p[i3] = x + vx + (ax * im + this.draught[i3]) * dt2;
			p[i3 + 1] = y + vy + (ay * im - gravity * 3.2 + this.draught[i3 + 1]) * dt2;
			p[i3 + 2] = z + vz + (az * im + this.draught[i3 + 2]) * dt2;
			maxTravel = Math.max(maxTravel, vx * vx + vy * vy + vz * vz);
		}
		for (let k = 0; k < this.grabbed.length; k++) {
			const i = this.grabbed[k];
			const i3 = i * 3;
			const k3 = k * 3;
			const held = this.grabWeights[i];
			for (let axis = 0; axis < 3; axis++) {
				const target = this.grabAt[axis] + this.grabOffsets[k3 + axis];
				p[i3 + axis] = p[i3 + axis] + (target - p[i3 + axis]) * held;
			}
		}
		const { constraintA, constraintB, constraintKind, restLength, constraintStiffness, broken, invMass, restBend, constraintMiddle, normals } = this;
		const bend = .25 + stiffness * .7;
		for (let iter = 0; iter < SOLVER_ITERATIONS$1; iter++) for (let c = 0; c < this.constraintCount; c++) {
			if (broken[c]) continue;
			const kind = constraintKind[c];
			const k = (kind === 2 ? bend : kind === 1 ? .85 : 1) * constraintStiffness[c];
			const ia = constraintA[c];
			const ib = constraintB[c];
			const a3 = ia * 3;
			const b3 = ib * 3;
			const dx = p[b3] - p[a3];
			const dy = p[b3 + 1] - p[a3 + 1];
			const dz = p[b3 + 2] - p[a3 + 2];
			const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
			if (dist === 0) continue;
			const ma = this.pinned[ia] ? 0 : invMass[ia] * (1 - this.grabWeights[ia]);
			const mb = this.pinned[ib] ? 0 : invMass[ib] * (1 - this.grabWeights[ib]);
			const total = ma + mb;
			if (total <= 0) continue;
			const diff = (dist - restLength[c]) / dist / total * k;
			const aw = ma;
			const bw = mb;
			p[a3] = p[a3] + dx * diff * aw;
			p[a3 + 1] = p[a3 + 1] + dy * diff * aw;
			p[a3 + 2] = p[a3 + 2] + dz * diff * aw;
			p[b3] = p[b3] - dx * diff * bw;
			p[b3 + 1] = p[b3 + 1] - dy * diff * bw;
			p[b3 + 2] = p[b3 + 2] - dz * diff * bw;
			const sag = restBend[c];
			if (sag !== 0) {
				const im = constraintMiddle[c];
				const m3 = im * 3;
				const nx = normals[m3];
				const ny = normals[m3 + 1];
				const nz = normals[m3 + 2];
				const offset = (p[m3] - (p[a3] + p[b3]) / 2) * nx + (p[m3 + 1] - (p[a3 + 1] + p[b3 + 1]) / 2) * ny + (p[m3 + 2] - (p[a3 + 2] + p[b3 + 2]) / 2) * nz;
				const mm = this.pinned[im] ? 0 : invMass[im] * (1 - this.grabWeights[im]);
				const weight = mm + (ma + mb) / 4;
				if (weight > 0) {
					const lambda = (-sag - offset) / weight * k;
					const along = lambda * mm;
					const back = lambda / 2;
					p[m3] = p[m3] + nx * along;
					p[m3 + 1] = p[m3 + 1] + ny * along;
					p[m3 + 2] = p[m3 + 2] + nz * along;
					p[a3] = p[a3] - nx * back * ma;
					p[a3 + 1] = p[a3 + 1] - ny * back * ma;
					p[a3 + 2] = p[a3 + 2] - nz * back * ma;
					p[b3] = p[b3] - nx * back * mb;
					p[b3 + 1] = p[b3 + 1] - ny * back * mb;
					p[b3 + 2] = p[b3 + 2] - nz * back * mb;
				}
			}
		}
		for (let i = 0; i < this.count; i++) {
			const i3 = i * 3;
			if (p[i3 + 1] < floor) {
				p[i3 + 1] = floor;
				this.prev[i3] = this.prev[i3] + (p[i3] - this.prev[i3]) * .5;
				this.prev[i3 + 2] = this.prev[i3 + 2] + (p[i3 + 2] - this.prev[i3 + 2]) * .5;
			}
		}
		if (wind === 0 && this.grabbedIndex < 0) {
			if (maxTravel < SLEEP_EPSILON$1) {
				if (++this.stillFrames > SLEEP_FRAMES$1) this.asleep = true;
			} else this.stillFrames = 0;
		}
	}
};
// packages/paperlab/src/physics/damage.ts
/**
* Damage, as the cloth feels it.
*
* The shading layer already draws a burn; this is what makes the paper under
* it behave like burnt paper instead of a picture of it — the four-layer
* rule's physics row. It lives in the main entry beside the sim, not in
* `paperlab/fx`, for the same reason the shading does: `ClothSim` is not
* exported, and what damage DOES to a sheet belongs to the sheet. fx decides
* what causes it.
*
* Read from the 8-bit `pixels`, the same bytes the GPU draws, so the physics
* and the picture cannot disagree about where the paper is. 1/255 is finer
* than any of these levers can be seen to move.
*
* Cheap at rest: nothing is read unless the source's `version` moved.
*/
const { char: CHAR, saturation: SATURATION, heat: HEAT, presence: PRESENCE } = DAMAGE_CHANNELS;
/**
* Presence below this, as a byte, is paper the sheet does not draw.
*
* The shader cuts at `step(0.5, presence)`: drawn from 127.5/255 up, so from
* 128. The physics uses the same line, because a particle that is drawn but
* has left the solve hangs in the air, and one that is gone but still in it
* pulls on paper that can see it isn't there.
*/
const GONE_BELOW$1 = 128;
/**
* How far fully-charred paper shrinks in its own plane, ALONG the burn front.
*
* Char shrinks — it does not soften, which would only make the sheet droop.
*/
const CHAR_SHRINK = .12;
/**
* How hard the hottest paper is pushed up by the air over it, world units a
* second squared, and how much of that pushes it toward its front face.
*
* The gas over a burning rim rises, and the rim rises with it: the edge lifts,
* flutters while it burns, and settles when the fire goes out. Cloth gravity
* is 3.2 of these units, so a third of it is a lift a burning edge feels and
* the rest of the sheet does not. Local, not wind: only where it is hot.
*/
const UPDRAFT = 1.1;
const UPDRAFT_OUT = .35;
/**
* The curvature fully-charred paper relaxes into, toward the sheet's front,
* in one over world units: 6 is a curl of radius a sixth of a sheet — about
* three and a half centimetres on A4, which is what a burnt edge rolls to.
*
* Char and not heat, because a burnt edge STAYS curled. The first version
* drove the curl from heat and it held only while the heat did; see
* `ClothSim.restBend`. Toward the front because that is the side a flame is
* held on, and the side that chars first shrinks most.
*
* Not higher: the shrink across the front helps roll the edge, and with less
* of that ({@link ACROSS_SHRINK}) the obvious answer is more curl — but past
* about 6 the burnt band snaps through and rolls AWAY from the front instead.
*/
const CHAR_CURL = 6;
/**
* How steep the char has to be across a spring — as the squared byte
* difference over four texels — before it counts as a burn front passing.
* 16 over four texels is four bytes a texel; a real front is ten times that,
* and the residue a cooling field leaves behind is well under it.
*/
const FRONT_GRADIENT = 256;
/**
* How much heavier soaked paper is: at full saturation, `1 + WET_MASS` times
* dry. Paper holds a few times its own weight in water; three is where a
* soaked sheet stops being carried by the air and starts to hang.
*/
const WET_MASS = 2;
/**
* How far a triangle with burnt-away corners may stretch before it is torn,
* as a multiple of its laid-out edge.
*
* Nothing that holds together gets near it. Char only ever SHORTENS paper, the
* curl is a bend, and the corners that follow live paper keep their laid-out
* offsets from it. What stretches a triangle that far is two things moving
* apart that used to be side by side — a piece falling away from the sheet it
* was cut from, or a sheet carried off from the still middle of its own hole.
* Well past anything a solve settles into, and near enough to the tear that
* a smear across the gap lasts a frame or two, not a fall.
*/
const TEAR_STRETCH = 1.5;
/**
* Reads a `DamageSource` into one sheet's `ClothSim`: char into rest length
* and rest curvature, saturation into mass, and missing paper out of the
* solve altogether.
*
* Paper that is gone leaves the solve in two ways at once. Every constraint
* touching it breaks, so it neither holds up nor pulls on what is left — a
* sheet whose bottom half burnt away stops swinging from the weight of
* nothing. And it loses its mass, so gravity and the air leave it alone too.
*
* What it does NOT do is fall. A gone particle is still a vertex, and the
* triangles between it and the paper beside it are still drawn wherever the
* paper is: let it drop and the burnt edge is dragged down after it in
* streaks. So the ones next to live paper are carried along with it
* ({@link follow}), and the ones in the middle of a hole stay where they
* were, where nothing can see them.
*
* **A burn that cuts a piece loose drops it.** Nothing here makes it fall —
* every spring across the cut is broken, so the piece is simply no longer
* held, and the sim's gravity and air do the rest, fluttering and all. What
* this class does is keep that honest to look at: each gone particle on the
* cut rides with ONE piece, the one it borders most ({@link piece}), and the
* triangles left spanning the gap are hidden once they stretch
* ({@link tear}), so the piece leaves with its own burnt edge and no streak
* behind it. One mesh, so the price is the other side of those triangles —
* at most half a cloth cell of the rim they held.
*
* The limit, stated once: a sheet cannot come apart along a cut narrower than
* a cloth cell. A constraint breaks only where a PARTICLE is gone, never
* because the paper between two live ones is — breaking there would split
* the sheet across a row of triangles that a fixed-topology mesh can only
* draw stretched. A cut that thin separates the picture and not the paper.
*/
var DamageCoupling = class {
	sim;
	source = null;
	version = -1;
	size = 0;
	/** Each particle's texel, laid out for `size`. */
	particleTexel = /* @__PURE__ */ new Int32Array(0);
	/** Gone, per particle, as of the last read. */
	gone;
	/** Whether any particle has ever been gone since the last reset — nothing can tear before. */
	holed = false;
	/** The gone particles with live paper beside them. See {@link follow}. */
	followers = [];
	/**
	* Which piece of paper each particle belongs to, named by the lowest index
	* in it — or -1 in the middle of a hole.
	*
	* A piece is whatever the sim's unbroken springs still hold together, which
	* is exactly what moves as one: two pieces are two things the solve lets
	* part. A gone particle on a cut takes the piece it borders MOST — a cut a
	* single particle wide borders two, and a particle averaged between them
	* would be dragged across the gap as one piece fell, stretching both edges
	* into it.
	*/
	piece;
	/** Union-find over the particles, reused on every read. */
	parent;
	/**
	* Per spring, how squarely it lies ACROSS the burn front, 0..1 — and
	* remembered once it has been.
	*
	* It decides two things: how far the spring shrinks ({@link ACROSS_SHRINK})
	* and, for a bend spring, which way the paper rolls ({@link CHAR_CURL}).
	*
	* A burnt edge rolls about an axis along the front, like a scroll; it does
	* not dish into a bowl. Measured with the curl in every bend spring alike: a
	* burnt band settled into a saddle, its corners forward and its middle BACK
	* (+0.07, −0.06), because a surface cannot curve two ways at once without
	* stretching and paper does not stretch. Curled across the front only, the
	* same band rolled toward the viewer along its whole edge (+0.13).
	*
	* "Across the front" is the direction the char is changing fastest in, at
	* the moment the front passes. It has to be remembered: once the front has
	* gone by, the char behind it is uniform and says nothing about direction,
	* but the paper stays rolled the way it rolled.
	*/
	acrossFront;
	/** The mesh's index as it was built — what {@link tear} hides triangles from and mends them back to. */
	original = null;
	/** Per triangle of that index: torn, and hidden until the history is rewound. */
	torn = /* @__PURE__ */ new Uint8Array(0);
	/** The triangles with a gone corner — the only ones that can tear. */
	rim = [];
	rimStale = true;
	/** Every torn triangle has to be put back: the history was rewound, or the source went. */
	mend = false;
	constructor(sim) {
		this.sim = sim;
		this.gone = new Uint8Array(sim.count);
		this.piece = new Int32Array(sim.count);
		this.parent = new Int32Array(sim.count);
		this.acrossFront = new Float32Array(sim.constraintCount);
	}
	/**
	* Bring the sim's levers up to date with `source`. Call before stepping.
	*
	* Returns whether anything was read. Free when the source has not changed,
	* and a null source hands every lever back at its default.
	*/
	update(source) {
		const next = source ?? null;
		if (next === this.source && (next === null || next.version === this.version)) return false;
		if (next !== this.source) {
			this.acrossFront.fill(0);
			if (next && this.holed) {
				this.rewind();
				this.gone.fill(0);
			}
		}
		this.source = next;
		if (!next) {
			this.reset();
			return true;
		}
		if (next.size !== this.size) this.layout(next.size);
		this.version = next.version;
		this.read(next.pixels);
		this.sim.wake();
		return true;
	}
	/**
	* Carry the gone particles at the edge of a hole along with the paper beside
	* them. Call after stepping.
	*
	* Each one goes where its live neighbours say it would be if the grid were
	* laid out flat around them — their positions plus its rest offset from
	* each, averaged. The triangles that straddle the burnt edge then keep
	* roughly their shape instead of stretching back to wherever the particle
	* was when it burnt. Only the neighbours in its own {@link piece} count, so
	* on a cut between two pieces it leaves with one of them.
	*/
	follow() {
		if (this.followers.length === 0) return;
		const { gone, sim } = this;
		const piece = this.piece;
		const p = sim.positions;
		const { cols, rows } = sim;
		const cellX = cols > 1 ? sim.width / (cols - 1) : 0;
		const cellY = rows > 1 ? sim.height / (rows - 1) : 0;
		for (const g of this.followers) {
			const r = g / cols | 0;
			const c = g % cols;
			const own = piece[g];
			let sx = 0;
			let sy = 0;
			let sz = 0;
			let n = 0;
			for (let dr = -1; dr <= 1; dr++) {
				const nr = r + dr;
				if (nr < 0 || nr >= rows) continue;
				for (let dc = -1; dc <= 1; dc++) {
					const nc = c + dc;
					if (dr === 0 && dc === 0 || nc < 0 || nc >= cols) continue;
					const j = nr * cols + nc;
					if (gone[j] || piece[j] !== own) continue;
					const j3 = j * 3;
					sx += p[j3] - dc * cellX;
					sy += p[j3 + 1] + dr * cellY;
					sz += p[j3 + 2];
					n++;
				}
			}
			if (n === 0) continue;
			const g3 = g * 3;
			p[g3] = sx / n;
			p[g3 + 1] = sy / n;
			p[g3 + 2] = sz / n;
		}
	}
	/**
	* Hide the triangles a piece has torn away from. Call after {@link follow},
	* with the sheet's index buffer: it is rewritten in place, and the return
	* says whether it changed, so the caller knows to upload it.
	*
	* A triangle tears when one of its edges has stretched past
	* {@link TEAR_STRETCH} — which, among triangles with a burnt-away corner,
	* only ever happens across a gap that is opening. It is then collapsed to a
	* point, which draws nothing, casts no shadow and adds nothing to its
	* corners' normals, and it stays hidden: torn paper does not mend because
	* the two sides swing close again. Only a rewound history puts it back.
	*
	* A sheet in one piece, held, never stretches one that far — so a burn that
	* cuts nothing loose leaves this index exactly as it was built.
	*/
	tear(index) {
		if (!this.holed && !this.mend) return false;
		if (!this.original || this.original.length !== index.length) {
			this.original = index.slice();
			this.torn = new Uint8Array(index.length / 3);
			this.rimStale = true;
		}
		const { original, torn, gone, sim } = this;
		let changed = false;
		if (this.mend) {
			this.mend = false;
			index.set(original);
			changed = true;
		}
		if (this.rimStale) {
			this.rimStale = false;
			const rim = [];
			for (let t = 0; t < torn.length; t++) if (gone[original[t * 3]] || gone[original[t * 3 + 1]] || gone[original[t * 3 + 2]]) rim.push(t);
			this.rim = rim;
		}
		const p = sim.positions;
		const { cols, rows } = sim;
		const cellX = cols > 1 ? sim.width / (cols - 1) : 0;
		const cellY = rows > 1 ? sim.height / (rows - 1) : 0;
		const limit = TEAR_STRETCH * TEAR_STRETCH;
		const stretched = (i, j) => {
			const dc = i % cols - j % cols;
			const dr = (i / cols | 0) - (j / cols | 0);
			const rest = (dc * cellX) ** 2 + (dr * cellY) ** 2;
			const i3 = i * 3;
			const j3 = j * 3;
			return (p[i3] - p[j3]) ** 2 + (p[i3 + 1] - p[j3 + 1]) ** 2 + (p[i3 + 2] - p[j3 + 2]) ** 2 > rest * limit;
		};
		for (const t of this.rim) {
			if (torn[t]) continue;
			const a = original[t * 3];
			const b = original[t * 3 + 1];
			const c = original[t * 3 + 2];
			if (!stretched(a, b) && !stretched(b, c) && !stretched(c, a)) continue;
			torn[t] = 1;
			index[t * 3 + 1] = a;
			index[t * 3 + 2] = a;
			changed = true;
		}
		return changed;
	}
	/** Map each particle to its texel. The damage grid's row 0 is v = 0, the sheet's BOTTOM. */
	layout(size) {
		const { cols, rows, count } = this.sim;
		const last = size - 1;
		this.size = size;
		this.particleTexel = new Int32Array(count);
		for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
			const u = cols > 1 ? c / (cols - 1) : .5;
			const v = rows > 1 ? 1 - r / (rows - 1) : .5;
			this.particleTexel[r * cols + c] = Math.round(v * last) * size + Math.round(u * last);
		}
	}
	read(pixels) {
		const { sim, gone, particleTexel, acrossFront, size } = this;
		const { draught, cols, invMass, restLength, naturalLength, restBend, broken, constraintA, constraintB, constraintKind, constraintMiddle } = sim;
		let rewound = false;
		let holed = false;
		for (let i = 0; i < sim.count; i++) {
			const t = particleTexel[i] * 4;
			const isGone = pixels[t + PRESENCE] < GONE_BELOW$1;
			if (gone[i] && !isGone) rewound = true;
			if (isGone) holed = true;
			gone[i] = isGone ? 1 : 0;
			invMass[i] = isGone ? 0 : 1 / (1 + WET_MASS * pixels[t + SATURATION] / 255);
			const heat = isGone ? 0 : pixels[t + HEAT] / 255;
			const lift = heat > .15 ? (heat - .15) / .85 : 0;
			const i3 = i * 3;
			draught[i3] = 0;
			draught[i3 + 1] = UPDRAFT * lift;
			draught[i3 + 2] = UPDRAFT * UPDRAFT_OUT * lift;
		}
		if (rewound) this.rewind();
		this.holed = holed;
		this.rimStale = true;
		for (let k = 0; k < sim.constraintCount; k++) {
			const a = constraintA[k];
			const b = constraintB[k];
			const m = constraintMiddle[k];
			if (gone[a] || gone[b] || m >= 0 && gone[m]) {
				broken[k] = 1;
				continue;
			}
			broken[k] = 0;
			let charSum = pixels[particleTexel[a] * 4 + CHAR] + pixels[particleTexel[b] * 4 + CHAR];
			let samples = 2;
			if (m >= 0) {
				charSum += pixels[particleTexel[m] * 4 + CHAR];
				samples = 3;
			}
			const char = charSum / (samples * 255);
			const t = particleTexel[m >= 0 ? m : a];
			const x = t % size;
			const y = t / size | 0;
			const gx = pixels[(y * size + Math.min(size - 1, x + 2)) * 4 + CHAR] - pixels[(y * size + Math.max(0, x - 2)) * 4 + CHAR];
			const gy = pixels[(Math.min(size - 1, y + 2) * size + x) * 4 + CHAR] - pixels[(Math.max(0, y - 2) * size + x) * 4 + CHAR];
			const steep = gx * gx + gy * gy;
			if (steep > FRONT_GRADIENT) {
				const dc = b % cols - a % cols;
				const dr = (b / cols | 0) - (a / cols | 0);
				const along = dc * gx - dr * gy;
				const span = dc * dc + dr * dr || 1;
				const across = along * along / (span * steep);
				if (across > acrossFront[k]) acrossFront[k] = across;
			}
			const across = acrossFront[k];
			restLength[k] = naturalLength[k] * (1 - CHAR_SHRINK * char * (1 - .44999999999999996 * across));
			if (constraintKind[k] === 2) {
				const span = naturalLength[k];
				restBend[k] = CHAR_CURL * char * across * span * span / 8;
			}
		}
		this.findPieces();
	}
	/**
	* Which piece each particle is in ({@link piece}), and which gone ones
	* follow a piece at all ({@link followers}).
	*
	* Pieces by union-find over the springs that still hold, rooted at the
	* lowest index so the same burn names the same pieces every time. Then each
	* gone particle with live paper beside it joins the piece it has the most
	* neighbours in, the lower-named on a tie.
	*/
	findPieces() {
		const { sim, gone } = this;
		const parent = this.parent;
		const piece = this.piece;
		const { broken, constraintA, constraintB } = sim;
		for (let i = 0; i < sim.count; i++) parent[i] = i;
		const find = (i) => {
			let r = i;
			while (parent[r] !== r) r = parent[r];
			while (parent[i] !== r) {
				const up = parent[i];
				parent[i] = r;
				i = up;
			}
			return r;
		};
		for (let k = 0; k < sim.constraintCount; k++) {
			if (broken[k]) continue;
			const ra = find(constraintA[k]);
			const rb = find(constraintB[k]);
			if (ra < rb) parent[rb] = ra;
			else if (rb < ra) parent[ra] = rb;
		}
		for (let i = 0; i < sim.count; i++) piece[i] = gone[i] ? -1 : find(i);
		const followers = [];
		const { cols, rows } = sim;
		const seen = [];
		const votes = [];
		for (let i = 0; i < sim.count; i++) {
			if (!gone[i]) continue;
			const r = i / cols | 0;
			const c = i % cols;
			seen.length = 0;
			votes.length = 0;
			for (let dr = -1; dr <= 1; dr++) {
				const nr = r + dr;
				if (nr < 0 || nr >= rows) continue;
				for (let dc = -1; dc <= 1; dc++) {
					const nc = c + dc;
					if (nc < 0 || nc >= cols) continue;
					const j = nr * cols + nc;
					if (gone[j]) continue;
					const at = seen.indexOf(piece[j]);
					if (at < 0) {
						seen.push(piece[j]);
						votes.push(1);
					} else votes[at]++;
				}
			}
			if (seen.length === 0) continue;
			let best = 0;
			for (let k = 1; k < seen.length; k++) if (votes[k] > votes[best] || votes[k] === votes[best] && seen[k] < seen[best]) best = k;
			piece[i] = seen[best];
			followers.push(i);
		}
		this.followers = followers;
	}
	/**
	* A rewound history: the sheet starts over.
	*
	* Paper that had fallen away is paper again, with every spring back to the
	* sheet it was cut from — solved from where it lies, the solve would haul it
	* up off the floor through the sheet in a tangle. And the curl it rolled
	* into belonged to a front that has not passed yet.
	*/
	rewind() {
		this.sim.restore();
		this.acrossFront.fill(0);
		this.torn.fill(0);
		this.mend = true;
	}
	reset() {
		const { sim } = this;
		if (this.holed) this.rewind();
		sim.draught.fill(0);
		sim.invMass.fill(1);
		sim.restBend.fill(0);
		sim.broken.fill(0);
		sim.restLength.set(sim.naturalLength);
		this.gone.fill(0);
		this.acrossFront.fill(0);
		this.followers = [];
		this.holed = false;
		this.version = -1;
		sim.wake();
	}
};
// packages/paperlab/src/physics/strip.ts
const FIXED_DT = 1 / 120;
/** Paper is inextensible; it takes more iterations than cloth to hold that. */
const SOLVER_ITERATIONS = 8;
const SLEEP_EPSILON = 1e-7;
const SLEEP_FRAMES = 45;
/** Layer gap at `tightness` 0 and 1 — visible thickness, not a real 60µm ply. */
const LOOSE = .055;
/**
* Chain nodes per perforated panel.
*
* The floor is about four — below that a panel is a straight line and cannot
* buckle. The number is far above that floor because the ROLL, not the pile,
* sets the requirement: the same nodes that fold on the floor are the ones
* drawing the spiral, and a wound turn is only as round as the nodes spanning
* it. At five to a panel a full roll is a visible sixteen-sided polygon and
* the innermost turn is drawn with FOUR nodes at 85° a step, which is coarse
* enough that the chords cut clean through the neighbouring wrap and the
* spiral comes apart into a sawtooth. See {@link safeSpiralRadius}.
*
* Affordable: the preset's chain is 198 nodes and costs 0.13 ms a frame,
* under a hundredth of a 60fps budget. The chain is one-dimensional, so
* resolution here is cheap in a way a cloth grid's never is.
*/
const NODES_PER_PANEL = 16;
/** Verlet nodes are two vertices each; this is the geometry budget, not the physics one. */
const MAX_NODES = 440;
const MIN_NODES = 8;
/**
* The bend constraint's constants were tuned at this spacing. Panels are
* jointed every `segment`, so a finer chain has proportionally more joints
* bending the same panel — without scaling by this, raising the resolution
* for the roll's sake would quietly turn every panel to cloth.
*/
const REFERENCE_SEGMENT = .0375;
/**
* Arc span the broadside/along-length split is measured over, in world units.
*
* Deliberately a DISTANCE rather than "the two neighbouring nodes". The split
* decides how much of a node's motion the air resists, so a tangent estimated
* from whatever happens to be adjacent makes drag a function of the node
* count: a coarse chain reads a bend as travel along its own length and
* barely damps it, a fine one reads the same bend as broadside and damps it
* hard. Measured over a fixed span the answer is the same at any resolution,
* which is what lets the roll's tessellation be raised without re-tuning
* every drag constant beneath it.
*/
const TANGENT_SPAN = .09;
/** Share of a pull's unmet reach the roll gives up per substep. */
const PULL_STIFFNESS = .35;
/** How much of a segment overlap is resolved per collision pass. */
const COLLISION_RELAXATION = .35;
/**
* Tightest radius this chain can wind to without the spiral cutting through
* itself.
*
* A wrap is drawn as a polygon of `segment`-long chords, and a chord of
* length `s` on a circle of radius `r` dips `s²/8r` inside it. Once that dip
* exceeds half the gap between wraps, the chord crosses into the wrap
* beneath — so `s²/8r < t/2`, and the spiral must stop at `s²/4t`.
*
* Sizing a roll with {@link rollRadius} lands the innermost wrap exactly on
* the core, so a well-proportioned roll never reaches this. It is here
* because `core`, `tightness` and the sheet's length are independent numbers
* a caller may set to anything, and "wound tighter than it can be drawn" has
* to degrade to a smooth tight coil rather than to a starburst.
*/
function safeSpiralRadius(segment, thickness) {
	return thickness > 0 ? segment * segment / (4 * thickness) : 0;
}
function layerThickness(tightness) {
	return LOOSE - Math.min(1, Math.max(0, tightness)) * .043;
}
/**
* How many nodes a strip of this length wants. Exported because the MESH has
* to be built before the sim is — the geometry is a 2×N quad strip and its
* row count has to agree with the chain exactly.
*/
function stripNodeCount(length, perforation) {
	const seg = Math.max(perforation, .001) / NODES_PER_PANEL;
	return Math.min(MAX_NODES, Math.max(MIN_NODES, Math.round(length / seg) + 1));
}
/**
* The longest strip this chain can still draw properly, for a given
* perforation spacing.
*
* {@link stripNodeCount} is CAPPED, and the cap does not fail loudly: past it
* the node count stops growing, so `segment` (which is `length / (count - 1)`)
* grows instead, and every constant that was tuned per node quietly changes
* meaning. The first thing to break is the roll — a longer chord on the same
* radius dips further inside the wrap beneath it, so the spiral heads for the
* {@link safeSpiralRadius} threshold and comes apart into a starburst.
*
* Exported because it is a UI limit as much as a physics one: a length slider
* that runs past this hands the user a roll that visibly falls apart, and the
* editor has no other way to know where the ceiling is. The constants that set
* it live here, so the derivation does too.
*/
function maxStripLength(perforation) {
	return 438.5 * (Math.max(perforation, .001) / NODES_PER_PANEL);
}
/**
* Verlet chain in the y–z plane, extruded from a kinematic roll.
*
* **The chain does not grow.** Nodes are never spawned or destroyed; they are
* RECLASSIFIED. Every node exists from the first frame, and the ones that
* have not been paid out yet are placed analytically on the roll's spiral
* each substep while the rest run free. The boundary between the two walks
* along the chain as paper feeds.
*
* That is worth the paragraph because the obvious implementation — spawn a
* particle at the anchor as `L` grows — needs a resizing vertex buffer, has
* to invent a velocity for each new particle, and pops visibly at the seam.
* Here the buffer is fixed, rewind is the same code path run backwards, and
* the tangential velocity the spec asks new paper to inherit falls out for
* free: a node released from the spiral was already being moved along it, so
* its Verlet velocity is the roll's surface velocity on the frame it lets go.
*
* **It simulates two dimensions, not three.** The strip hangs in y, folds in
* z, and keeps its full width in x with no twist. Toilet paper piles in the
* plane it unrolls in, so the third axis buys almost nothing visually and
* costs the thing that actually matters — self-collision stays a 2D query,
* which is what lets the folds stack instead of passing through each other.
*/
var StripSim = class {
	/** Chain length. Node 0 is the deepest wrap; node `count-1` is the free tip. */
	count;
	/** Rest spacing between neighbours, in world units. */
	segment;
	/** Node centreline, y/z interleaved. x is implicit: the strip never twists. */
	pos;
	prev;
	/** Arc distance from the tip, per node. */
	arc;
	/** 1 where a perforation hinges, and the sign of the crease it remembers. */
	perforated;
	/** Bend gain correction for this chain's node spacing. See {@link REFERENCE_SEGMENT}. */
	bendScale;
	/** Half-width, in nodes, of the window the drag tangent is measured over. */
	tangentNodes;
	halfWidth;
	totalLength;
	/**
	* Paper that can never be paid out, because its inner end is glued to the
	* tube — which is true of every roll you have ever used.
	*
	* Without it the roll pays out to nothing, `firstFreeIndex` reaches 0, and
	* every node the roll was made of becomes free paper and falls: the whole
	* roll drops off its holder and lands flat on the pile. One wrap held back
	* leaves a cylinder at the core radius on the holder, which is what an
	* empty roll looks like and the closest this library can get to drawing a
	* cardboard tube out of the one sheet it has.
	*/
	tubeStub;
	params;
	/** Paid-out length: how much paper is off the roll. */
	paid;
	/** Angular velocity of the roll, rad/s. The thing that coasts. */
	omega = 0;
	/**
	* Whether anything has turned the roll yet — a scroll delta or a hand.
	*
	* `tail` is the opening pose, and editing it should re-pose the roll; but
	* once the host has scrolled, `paid` is the simulation's own state and
	* re-posing would yank the paper back out of the pile.
	*/
	driven = false;
	lastScroll;
	primed = false;
	/** Node held by the pointer, or -1. Kinematic while held, like a wound node. */
	grabbed = -1;
	grabY = 0;
	grabZ = 0;
	stillFrames = 0;
	accumulator = 0;
	time = 0;
	asleep = false;
	cellOf;
	bucketStart;
	bucketItems;
	bucketFill;
	tableSize;
	constructor(length, width, params) {
		this.params = { ...params };
		this.totalLength = length;
		this.halfWidth = width / 2;
		this.count = stripNodeCount(length, params.perforation);
		this.segment = length / (this.count - 1);
		this.bendScale = Math.min(1, this.segment / REFERENCE_SEGMENT);
		this.tangentNodes = Math.max(1, Math.round(TANGENT_SPAN / this.segment));
		this.pos = new Float64Array(this.count * 2);
		this.prev = new Float64Array(this.count * 2);
		this.arc = new Float64Array(this.count);
		this.perforated = new Int8Array(this.count);
		for (let i = 0; i < this.count; i++) this.arc[i] = (this.count - 1 - i) * this.segment;
		const spacing = Math.max(params.perforation, this.segment * 2);
		for (let i = 0; i < this.count - 1; i++) {
			const here = Math.floor(this.arc[i] / spacing);
			if (here !== Math.floor(this.arc[i + 1] / spacing)) this.perforated[i] = here % 2 === 0 ? 1 : -1;
		}
		this.tableSize = 1 << Math.ceil(Math.log2(Math.max(16, this.count * 2)));
		this.cellOf = new Int32Array(this.count);
		this.bucketStart = new Int32Array(this.tableSize + 1);
		this.bucketItems = new Int32Array(this.count);
		this.bucketFill = new Int32Array(this.tableSize);
		this.tubeStub = this.stubFor(params.core);
		this.paid = Math.min(params.tail, this.usableLength);
		this.lastScroll = params.scroll;
		this.layOut();
	}
	/**
	* Local-space y the pile builds on, after centring. A host placing a
	* shadow catcher or a contact shadow needs this; it cannot derive it,
	* because the composition is offset to sit on the origin.
	*/
	get floorY() {
		return -this.params.floor + this.centreOffset;
	}
	/**
	* How far the whole composition is lifted so that it straddles the origin.
	*
	* The roll's axis is the sim's origin, which would park a long drop
	* entirely below the frame — `<Paper>` and the editor both look at the
	* origin through about two world units, and neither fits a camera to the
	* content. `unroll` learned the same lesson and left a note about it: a
	* composition anchored anywhere but the origin needs a bespoke camera at
	* every call site.
	*
	* Measured against the FULL radius rather than the current one, so it is a
	* constant for a given config. Deriving it from the live radius would drift
	* the entire pile upward as the roll ran down.
	*/
	get centreOffset() {
		return (this.params.floor - this.outerRadius) / 2;
	}
	/**
	* The same centring, along the axis the pile actually grows in.
	*
	* Everything here is built around the DROP LINE — the z the paper leaves
	* the roll at — and that line is not the origin and does not stay put. It
	* starts at 0 on a full roll and travels back to `core - outerRadius` as
	* the roll runs down (see {@link tangentZ}), because the spiral's centre is
	* fixed and the tangent point walks in toward it. The pile builds around
	* wherever the line has been, so a composition that ignores this is offset
	* by half that travel before a single fold has landed, and z is DEPTH —
	* the axis a fixed head-on camera has the least room in.
	*
	* A constant for a given config, for the reason {@link centreOffset} is:
	* derived from the live radius it would slide the whole composition
	* backwards as the roll emptied, which reads far worse than sitting still
	* slightly off centre. Centring the line's travel splits the difference
	* between a full roll and an empty one.
	*/
	get centreShift() {
		return (this.outerRadius - this.params.core) / 2;
	}
	/** Outer radius of what is still wound. Shrinks to `core` as the roll empties. */
	get radius() {
		return rollRadius(this.totalLength - this.paid, this.params.core, layerThickness(this.params.tightness));
	}
	/** Radius of the full roll. Fixes the spiral's centre, which must not move. */
	get outerRadius() {
		return rollRadius(this.totalLength, this.params.core, layerThickness(this.params.tightness));
	}
	/**
	* The wrap that never leaves: one full turn around the core, but never so
	* much of a short sheet that there is nothing left to unroll.
	*
	* A method rather than a constant because `core` is a live control. It was
	* a constructor-time `readonly`, which meant dragging `core` moved the
	* radius the spiral is drawn at while `usableLength` and the end stop kept
	* answering for the old tube — the roll would run past its own floor, or
	* stop short of it, depending on which way the slider went.
	*/
	stubFor(core) {
		return Math.min(Math.PI * 2 * core, this.totalLength * .3);
	}
	/** Paper that can actually leave the roll — everything but the glued stub. */
	get usableLength() {
		return this.totalLength - this.tubeStub;
	}
	/** How much paper is left to give. `0` is down to the tube, `1` is untouched. */
	get remaining() {
		return 1 - this.paid / this.usableLength;
	}
	/**
	* Where the paper leaves the roll: the frontmost point of the current
	* outer wrap. The spiral's CENTRE is fixed (a lesson the `roll` deformer
	* paid for — see its notes), so as the roll runs down the tangent point
	* travels back toward the holder and the strip hangs closer to it. That
	* drift is real and worth keeping.
	*/
	get tangentZ() {
		return this.radius - this.outerRadius;
	}
	/** Place every node: the wound ones on the spiral, the free ones straight down. */
	layOut() {
		const firstFree = this.firstFreeIndex();
		for (let i = 0; i < this.count; i++) {
			const p = i * 2;
			if (i < firstFree) this.spiralPoint(this.arc[i] - this.paid, p, this.pos);
			else {
				this.pos[p] = -(this.paid - this.arc[i]);
				this.pos[p + 1] = this.tangentZ;
			}
		}
		this.prev.set(this.pos);
	}
	/** First node that has come off the roll. Everything below it is kinematic. */
	firstFreeIndex() {
		const free = Math.ceil(this.count - 1 - this.paid / this.segment);
		return Math.min(this.count - 1, Math.max(0, free));
	}
	/**
	* Position of a point `wound` along the spiral from the tangent point,
	* written into `out` at offset `o`.
	*
	* Angle 0 is the tangent point at the front of the roll; winding runs up
	* over the top, which is the "over" hang. The radius falls by one layer
	* per turn, so the wraps are concentric and exactly a thickness apart.
	*/
	spiralPoint(wound, o, out) {
		const r0 = this.radius;
		const thickness = layerThickness(this.params.tightness);
		const k = thickness / (Math.PI * 2);
		const phi = windAngle(Math.max(0, wound), r0, k);
		const floor = Math.max(this.params.core, safeSpiralRadius(this.segment, thickness));
		const r = Math.max(floor, r0 - k * phi);
		out[o] = r * Math.sin(phi);
		out[o + 1] = -this.outerRadius + r * Math.cos(phi);
	}
	setParams(params) {
		let changed = false;
		const tailBefore = this.params.tail;
		for (const key of [
			"scroll",
			"tightness",
			"core",
			"tail",
			"crease",
			"stiffness",
			"drag",
			"gravity",
			"floor",
			"inertia"
		]) {
			const value = params[key];
			if (value !== void 0 && value !== this.params[key]) {
				this.params[key] = value;
				changed = true;
			}
		}
		if (params.core !== void 0) {
			this.tubeStub = this.stubFor(params.core);
			this.paid = Math.min(this.paid, this.usableLength);
		}
		if (params.tail !== void 0 && tailBefore !== this.params.tail) {
			if (!this.driven) {
				this.paid = Math.min(this.params.tail, this.usableLength);
				this.layOut();
			}
		}
		if (changed) this.wake();
	}
	wake() {
		this.asleep = false;
		this.stillFrames = 0;
	}
	/**
	* Take hold of the paper at a point, in the same y–z the vertex buffer is
	* written in — mesh-local coordinates, the lift already applied. Returns the
	* node caught, or -1 when there is no free paper to catch.
	*
	* Speaking the buffer's coordinates rather than the solver's is the whole
	* contract here: a caller has a raycast hit on the mesh and nothing else,
	* and the centring lift is an internal detail it has no way to know.
	*
	* Only paper that has left the roll can be caught — a wound node belongs to
	* the spiral, and pinning one would be pinning the roll itself.
	*/
	grabNearest(y, z) {
		const firstFree = this.firstFreeIndex();
		const localY = y - this.centreOffset;
		const localZ = z - this.centreShift;
		let best = -1;
		let bestDist = Infinity;
		for (let i = firstFree; i < this.count; i++) {
			const dy = this.pos[i * 2] - localY;
			const dz = this.pos[i * 2 + 1] - localZ;
			const d = dy * dy + dz * dz;
			if (d < bestDist) {
				bestDist = d;
				best = i;
			}
		}
		this.grabbed = best;
		this.grabY = localY;
		this.grabZ = localZ;
		this.wake();
		return best;
	}
	moveGrab(y, z) {
		if (this.grabbed < 0) return;
		this.grabY = y - this.centreOffset;
		this.grabZ = z - this.centreShift;
		this.wake();
	}
	release() {
		this.grabbed = -1;
	}
	/** Whether a pointer currently holds the paper. */
	get held() {
		return this.grabbed >= 0;
	}
	step(delta) {
		if (this.params.scroll !== this.lastScroll) this.wake();
		if (this.asleep) return;
		this.accumulator = Math.min(this.accumulator + delta, FIXED_DT * 4);
		while (this.accumulator >= FIXED_DT) {
			this.substep(FIXED_DT);
			this.accumulator -= FIXED_DT;
		}
	}
	substep(dt) {
		this.time += dt;
		this.driveRoll(dt);
		this.pullFeed(dt);
		this.integrate(dt);
		const firstFree = this.firstFreeIndex();
		this.pinWound(firstFree);
		for (let iter = 0; iter < SOLVER_ITERATIONS; iter++) {
			this.solveDistance(firstFree);
			this.solveBend(firstFree);
			if (iter >= 4) {
				this.solveSelfCollision(firstFree);
				this.solveFloor(firstFree);
			}
			this.pinWound(firstFree);
		}
		this.solveFloor(firstFree);
	}
	/**
	* Turn the roll. Scroll enters as an angle the roll OWES, which a leaky
	* integrator spends into angular velocity — so a steady scroll gives a
	* steady spin and a flick spikes and coasts down.
	*
	* `ΔL = R·Δθ` with the CURRENT radius, which is why the radius has to be
	* read inside the loop: a nearly-empty roll spins fast and gives up very
	* little paper for the same scroll, and that is the whole tell that a roll
	* is running out.
	*/
	driveRoll(dt) {
		const scroll = this.params.scroll;
		if (!this.primed) {
			this.lastScroll = scroll;
			this.primed = true;
		}
		const impulse = (scroll - this.lastScroll) / this.outerRadius;
		this.lastScroll = scroll;
		const tau = .012 + this.params.inertia * .55;
		this.omega = this.omega * Math.exp(-dt / tau) + impulse / tau;
		if (Math.abs(this.omega) < 1e-6) this.omega = 0;
		const next = this.paid + this.radius * this.omega * dt;
		if (next !== this.paid) this.driven = true;
		this.paid = Math.min(this.usableLength, Math.max(0, next));
		if (this.paid === 0 || this.paid === this.usableLength) this.omega = 0;
	}
	/**
	* Take hold of the paper and pull, and the roll turns — the interaction the
	* real object is famous for.
	*
	* It is driven by TENSION rather than by mapping hand travel to an angle.
	* Paper does not stretch, so if the hand is further from the roll than there
	* is paper to reach it, the only way the constraint can be satisfied is for
	* the roll to give up more. That one rule gets the whole behaviour for free:
	* a slow pull feeds smoothly, a fast yank spins the roll and it carries on
	* after release, and pushing the paper back toward the roll does nothing at
	* all — which is exactly right, because slack does not rewind a roll. Only
	* scrolling up does.
	*/
	pullFeed(dt) {
		if (this.grabbed < 0 || this.grabbed < this.firstFreeIndex()) return;
		const over = Math.hypot(this.grabY, this.grabZ - this.tangentZ) - (this.paid - this.arc[this.grabbed]);
		if (over <= 1e-6) return;
		const feed = Math.min(over * PULL_STIFFNESS, this.usableLength - this.paid);
		if (feed <= 0) return;
		this.paid += feed;
		this.omega = feed / (this.radius * dt);
	}
	/**
	* Verlet with ANISOTROPIC drag. A strip of paper barely notices the air
	* when it moves along its own length and is stopped almost dead when it
	* moves broadside, which is the difference between paper that floats down
	* and a rope that drops. Damping the velocity uniformly — the obvious
	* thing, and what cloth does — gets neither.
	*/
	integrate(dt) {
		const { gravity, drag } = this.params;
		const p = this.pos;
		const dt2 = dt * dt;
		const firstFree = this.firstFreeIndex();
		const across = Math.exp(-(.6 + drag * 11) * dt);
		const along = Math.exp(-(.4 + drag * .8) * dt);
		let travel = 0;
		for (let i = firstFree; i < this.count; i++) {
			const o = i * 2;
			if (i === this.grabbed) {
				p[o] = this.grabY;
				p[o + 1] = this.grabZ;
				continue;
			}
			const y = p[o];
			const z = p[o + 1];
			let vy = y - this.prev[o];
			let vz = z - this.prev[o + 1];
			const a = Math.max(firstFree, i - this.tangentNodes) * 2;
			const b = Math.min(this.count - 1, i + this.tangentNodes) * 2;
			let ty = p[b] - p[a];
			let tz = p[b + 1] - p[a + 1];
			const len = Math.hypot(ty, tz);
			if (len > 1e-9) {
				ty /= len;
				tz /= len;
				const vt = vy * ty + vz * tz;
				const ny = vy - vt * ty;
				const nz = vz - vt * tz;
				vy = vt * ty * along + ny * across;
				vz = vt * tz * along + nz * across;
			}
			this.prev[o] = y;
			this.prev[o + 1] = z;
			const noise = Math.sin(this.time * 2.3 + i * 1.7) * 6e-5;
			p[o] = y + vy - gravity * 3.2 * dt2;
			p[o + 1] = z + vz + noise;
			travel = Math.max(travel, vy * vy + vz * vz);
		}
		if (this.omega === 0 && this.grabbed < 0) {
			if (travel < SLEEP_EPSILON) {
				if (++this.stillFrames > SLEEP_FRAMES) this.asleep = true;
			} else this.stillFrames = 0;
		} else this.stillFrames = 0;
	}
	/** Wound nodes are the roll's, not the solver's: rewrite them every pass. */
	pinWound(firstFree) {
		for (let i = 0; i < firstFree; i++) this.spiralPoint(this.arc[i] - this.paid, i * 2, this.pos);
		const tz = this.tangentZ;
		for (let i = firstFree; i < Math.min(this.count, firstFree + 2); i++) {
			if (i === this.grabbed) continue;
			const o = i * 2;
			this.pos[o + 1] = this.pos[o + 1] + (tz - this.pos[o + 1]) * .5;
		}
		if (this.grabbed >= firstFree) {
			this.pos[this.grabbed * 2] = this.grabY;
			this.pos[this.grabbed * 2 + 1] = this.grabZ;
		}
	}
	/** Paper does not stretch. Distance constraints run at full strength. */
	solveDistance(firstFree) {
		const p = this.pos;
		const rest = this.segment;
		for (let i = Math.max(0, firstFree - 1); i < this.count - 1; i++) {
			const a = i * 2;
			const b = (i + 1) * 2;
			const dy = p[b] - p[a];
			const dz = p[b + 1] - p[a + 1];
			const dist = Math.hypot(dy, dz);
			if (dist < 1e-9) continue;
			const diff = (dist - rest) / dist * .5;
			const aFixed = i < firstFree || i === this.grabbed;
			const bFixed = i + 1 === this.grabbed;
			if (aFixed && bFixed) continue;
			const aw = aFixed ? 0 : bFixed ? 2 : 1;
			const bw = bFixed ? 0 : aFixed ? 2 : 1;
			p[a] = p[a] + dy * diff * aw;
			p[a + 1] = p[a + 1] + dz * diff * aw;
			p[b] = p[b] - dy * diff * bw;
			p[b + 1] = p[b + 1] - dz * diff * bw;
		}
	}
	/**
	* The bend constraint, and the reason this is not a rope preset.
	*
	* Every joint wants to be straight. A joint AT A PERFORATION wants it far
	* less, and may want a slight fold instead — those are the hinges the pile
	* folds at, and the alternating sign is what turns a heap into an
	* accordion. Uniform stiffness gives a coil; no stiffness gives a rope.
	*/
	solveBend(firstFree) {
		const p = this.pos;
		const { stiffness, crease } = this.params;
		const start = Math.max(firstFree + 1, 1);
		for (let i = start; i < this.count - 1; i++) {
			const hinge = this.perforated[i];
			const k = (hinge !== 0 ? stiffness * .06 : stiffness) * .45 * this.bendScale;
			if (k <= 0) continue;
			const a = (i - 1) * 2;
			const m = i * 2;
			const b = (i + 1) * 2;
			let ty = (p[a] + p[b]) * .5;
			let tz = (p[a + 1] + p[b + 1]) * .5;
			if (hinge !== 0 && crease > 0) {
				let cy = p[b] - p[a];
				let cz = p[b + 1] - p[a + 1];
				const len = Math.hypot(cy, cz);
				if (len > 1e-9) {
					cy /= len;
					cz /= len;
					const bow = crease * this.segment * .35 * hinge;
					ty += -cz * bow;
					tz += cy * bow;
				}
			}
			const dy = (ty - p[m]) * k;
			const dz = (tz - p[m + 1]) * k;
			if (i !== this.grabbed) {
				p[m] = p[m] + dy;
				p[m + 1] = p[m + 1] + dz;
			}
			if (i - 1 >= firstFree && i - 1 !== this.grabbed) {
				p[a] = p[a] - dy * .5;
				p[a + 1] = p[a + 1] - dz * .5;
			}
			if (i + 1 !== this.grabbed) {
				p[b] = p[b] - dy * .5;
				p[b + 1] = p[b + 1] - dz * .5;
			}
		}
	}
	/**
	* Folds stack on each other instead of passing through. Without this the
	* pile collapses into a single flat line on the floor and there is nothing
	* to look at, which is the entire reason the preset exists.
	*
	* **Segment against segment, not node against node.** The obvious version
	* puts a sphere on every node and pushes overlapping pairs apart, and it
	* leaks: paper is thinner than the chain is finely cut — the layer gap here
	* is 0.027 against a node spacing of 0.037 — so those spheres do not touch
	* each other, and the chain is a string of beads with gaps between them
	* rather than a continuous tube. Another fold threads straight through a
	* gap, and once it is through, the point test pushes it out the far side
	* instead of back. It shows up exactly as a sheet edge buried in a surface.
	*
	* Testing the SEGMENTS closes the gaps, because a segment is the whole
	* length of paper between two nodes and not just its ends. The cost is a
	* closest-approach solve per candidate pair instead of a subtraction, which
	* is why the hash cell is sized to `segment + d`: a pair that can possibly
	* touch has its midpoints inside that, so a 3×3 neighbourhood is a complete
	* search rather than a hopeful one.
	*
	* Spatial hash over preallocated arrays, refilled by counting sort — no
	* allocation, and it does not degrade when the whole strip lands in one
	* cell, which is exactly what a pile IS.
	*/
	solveSelfCollision(firstFree) {
		this.freeFrom = firstFree;
		const p = this.pos;
		const d = Math.max(layerThickness(this.params.tightness), 1e-4);
		const last = this.count - 2;
		if (last < firstFree + 2) return;
		const inv = 1 / (this.segment + d);
		const table = this.tableSize;
		const mask = table - 1;
		const starts = this.bucketStart;
		const items = this.bucketItems;
		const placed = this.bucketFill;
		starts.fill(0);
		placed.fill(0);
		for (let i = firstFree; i <= last; i++) {
			const my = (p[i * 2] + p[(i + 1) * 2]) * .5;
			const mz = (p[i * 2 + 1] + p[(i + 1) * 2 + 1]) * .5;
			const h = (Math.floor(my * inv) * 92837111 ^ Math.floor(mz * inv) * 689287499) >>> 0 & mask;
			this.cellOf[i] = h;
			starts[h + 1]++;
		}
		for (let c = 0; c < table; c++) starts[c + 1] += starts[c];
		for (let i = firstFree; i <= last; i++) {
			const h = this.cellOf[i];
			items[starts[h] + placed[h]++] = i;
		}
		for (let i = firstFree; i <= last; i++) {
			const my = (p[i * 2] + p[(i + 1) * 2]) * .5;
			const mz = (p[i * 2 + 1] + p[(i + 1) * 2 + 1]) * .5;
			const cy = Math.floor(my * inv);
			const cz = Math.floor(mz * inv);
			for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) {
				const h = ((cy + oy) * 92837111 ^ (cz + oz) * 689287499) >>> 0 & mask;
				const end = starts[h + 1];
				for (let e = starts[h]; e < end; e++) {
					const j = items[e];
					if (j >= i + 2) this.separate(i, j, d);
				}
			}
		}
	}
	/**
	* Push segments `(i, i+1)` and `(j, j+1)` apart to `d`, if they are closer.
	*
	* Closest approach between two 2D segments, then the correction shared over
	* the four endpoints by how near each is to the touching point — so a fold
	* caught at its middle moves bodily, and one grazed at its tip barely
	* pivots. Wound and held nodes are the roll's and the hand's, so they take
	* none of it and their partner takes the lot.
	*/
	separate(i, j, d) {
		const p = this.pos;
		const a = i * 2;
		const b = (i + 1) * 2;
		const c = j * 2;
		const e = (j + 1) * 2;
		const uy = p[b] - p[a];
		const uz = p[b + 1] - p[a + 1];
		const vy = p[e] - p[c];
		const vz = p[e + 1] - p[c + 1];
		const wy = p[a] - p[c];
		const wz = p[a + 1] - p[c + 1];
		const uu = uy * uy + uz * uz;
		const vv = vy * vy + vz * vz;
		if (uu < 1e-12 || vv < 1e-12) return;
		const uv = uy * vy + uz * vz;
		const uw = uy * wy + uz * wz;
		const vw = vy * wy + vz * wz;
		const denom = uu * vv - uv * uv;
		let s = denom > 1e-12 ? (uv * vw - vv * uw) / denom : 0;
		s = s < 0 ? 0 : s > 1 ? 1 : s;
		let t = (uv * s + vw) / vv;
		if (t < 0) {
			t = 0;
			s = -uw / uu;
		} else if (t > 1) {
			t = 1;
			s = (uv - uw) / uu;
		}
		s = s < 0 ? 0 : s > 1 ? 1 : s;
		let ny = p[c] + vy * t - (p[a] + uy * s);
		let nz = p[c + 1] + vz * t - (p[a + 1] + uz * s);
		let dist = Math.hypot(ny, nz);
		if (dist >= d) return;
		if (dist < 1e-9) {
			ny = -uz;
			nz = uy;
			dist = Math.hypot(ny, nz);
			if (dist < 1e-12) return;
			ny = -ny;
			nz = -nz;
		}
		const push = (d - dist) / dist * COLLISION_RELAXATION;
		const gy = ny * push;
		const gz = nz * push;
		const ki = .5 / ((1 - s) * (1 - s) + s * s);
		const kj = .5 / ((1 - t) * (1 - t) + t * t);
		this.nudge(i, -gy * (1 - s) * ki, -gz * (1 - s) * ki);
		this.nudge(i + 1, -gy * s * ki, -gz * s * ki);
		this.nudge(j, gy * (1 - t) * kj, gz * (1 - t) * kj);
		this.nudge(j + 1, gy * t * kj, gz * t * kj);
	}
	/** First free node for the substep in flight — `nudge` runs in the innermost
	*  collision loop and must not recompute it per call. */
	freeFrom = 0;
	/** Move a node, unless the roll or the hand owns it. */
	nudge(i, dy, dz) {
		if (i === this.grabbed || i < this.freeFrom) return;
		this.pos[i * 2] = this.pos[i * 2] + dy;
		this.pos[i * 2 + 1] = this.pos[i * 2 + 1] + dz;
	}
	/** Restitution 0, friction high. Paper lands and stays; it does not slide. */
	solveFloor(firstFree) {
		const p = this.pos;
		const floor = -this.params.floor;
		for (let i = firstFree; i < this.count; i++) {
			const o = i * 2;
			if (i === this.grabbed || p[o] >= floor) continue;
			p[o] = floor;
			this.prev[o] = floor;
			this.prev[o + 1] = this.prev[o + 1] + (p[o + 1] - this.prev[o + 1]) * .92;
		}
	}
	/**
	* Write the chain into a 2×N quad strip, in PlaneGeometry vertex order:
	* row-major, top row first, x left→right. Row `i` is node `i`, so the
	* content texture runs down the strip and folds with it.
	*/
	writeInto(out) {
		const lift = this.centreOffset;
		const shift = this.centreShift;
		for (let i = 0; i < this.count; i++) {
			const o = i * 2;
			const y = this.pos[o] + lift;
			const z = this.pos[o + 1] + shift;
			const v = i * 6;
			out[v] = -this.halfWidth;
			out[v + 1] = y;
			out[v + 2] = z;
			out[v + 3] = this.halfWidth;
			out[v + 4] = y;
			out[v + 5] = z;
		}
	}
};
// ../Paperlab-deps/three-custom-shader-material/package/src/defaults.ts
const defaultCsmDefinitions = `
    
#ifdef IS_VERTEX
    vec3 csm_Position;
    vec4 csm_PositionRaw;
    vec3 csm_Normal;

    // csm_PointSize
    #ifdef IS_POINTSMATERIAL
        float csm_PointSize;
    #endif
#else
    vec4 csm_DiffuseColor;
    vec4 csm_FragColor;
    float csm_UnlitFac;

    // csm_Emissive, csm_Roughness, csm_Metalness
    #if defined IS_MESHSTANDARDMATERIAL || defined IS_MESHPHYSICALMATERIAL
        vec3 csm_Emissive;
        float csm_Roughness;
        float csm_Metalness;
        float csm_Iridescence;
        
        #if defined IS_MESHPHYSICALMATERIAL
            float csm_Clearcoat;
            float csm_ClearcoatRoughness;
            vec3 csm_ClearcoatNormal;
            float csm_Transmission;
            float csm_Thickness;
        #endif
    #endif

    // csm_AO
    #if defined IS_MESHSTANDARDMATERIAL || defined IS_MESHPHYSICALMATERIAL || defined IS_MESHBASICMATERIAL || defined IS_MESHLAMBERTMATERIAL || defined IS_MESHPHONGMATERIAL || defined IS_MESHTOONMATERIAL
        float csm_AO;
    #endif

    // csm_FragNormal
    #if defined IS_MESHLAMBERTMATERIAL || defined IS_MESHMATCAPMATERIAL || defined IS_MESHNORMALMATERIAL || defined IS_MESHPHONGMATERIAL || defined IS_MESHPHYSICALMATERIAL || defined IS_MESHSTANDARDMATERIAL || defined IS_MESHTOONMATERIAL || defined IS_SHADOWMATERIAL 
        vec3 csm_FragNormal;
    #endif

    float csm_DepthAlpha;
#endif
`;
const defaultCsmMainDefinitions = `

#ifdef IS_VERTEX
    // csm_Position & csm_PositionRaw
    #ifdef IS_UNKNOWN
        csm_Position = vec3(0.0);
        csm_PositionRaw = vec4(0.0);
        csm_Normal = vec3(0.0);
    #else
        csm_Position = position;
        csm_PositionRaw = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        csm_Normal = normal;
    #endif

    // csm_PointSize
    #ifdef IS_POINTSMATERIAL
        csm_PointSize = size;
    #endif
#else
    csm_UnlitFac = 0.0;

    // csm_DiffuseColor & csm_FragColor
    #if defined IS_UNKNOWN || defined IS_SHADERMATERIAL || defined IS_MESHDEPTHMATERIAL || defined IS_MESHDISTANCEMATERIAL || defined IS_MESHNORMALMATERIAL || defined IS_SHADOWMATERIAL
        csm_DiffuseColor = vec4(1.0, 0.0, 1.0, 1.0);
        csm_FragColor = vec4(1.0, 0.0, 1.0, 1.0);
    #else
        #ifdef USE_MAP
            vec4 _csm_sampledDiffuseColor = texture2D(map, vMapUv);

            #ifdef DECODE_VIDEO_TEXTURE
            // inline sRGB decode (TODO: Remove this code when https://crbug.com/1256340 is solved)
            _csm_sampledDiffuseColor = vec4(mix(pow(_csm_sampledDiffuseColor.rgb * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), _csm_sampledDiffuseColor.rgb * 0.0773993808, vec3(lessThanEqual(_csm_sampledDiffuseColor.rgb, vec3(0.04045)))), _csm_sampledDiffuseColor.w);
            #endif

            csm_DiffuseColor = vec4(diffuse, opacity) * _csm_sampledDiffuseColor;
            csm_FragColor = vec4(diffuse, opacity) * _csm_sampledDiffuseColor;
        #else
            csm_DiffuseColor = vec4(diffuse, opacity);
            csm_FragColor = vec4(diffuse, opacity);
        #endif
    #endif

    // csm_Emissive, csm_Roughness, csm_Metalness
    #if defined IS_MESHSTANDARDMATERIAL || defined IS_MESHPHYSICALMATERIAL
        csm_Emissive = emissive;
        csm_Roughness = roughness;
        csm_Metalness = metalness;

        #ifdef USE_IRIDESCENCE
            csm_Iridescence = iridescence;
        #else
            csm_Iridescence = 0.0;
        #endif

        #if defined IS_MESHPHYSICALMATERIAL
            #ifdef USE_CLEARCOAT
                csm_Clearcoat = clearcoat;
                csm_ClearcoatRoughness = clearcoatRoughness;
            #else
                csm_Clearcoat = 0.0;
                csm_ClearcoatRoughness = 0.0;
            #endif

            #ifdef USE_TRANSMISSION
                csm_Transmission = transmission;
                csm_Thickness = thickness;
            #else
                csm_Transmission = 0.0;
                csm_Thickness = 0.0;
            #endif
        #endif
    #endif

    // csm_AO
    #if defined IS_MESHSTANDARDMATERIAL || defined IS_MESHPHYSICALMATERIAL || defined IS_MESHBASICMATERIAL || defined IS_MESHLAMBERTMATERIAL || defined IS_MESHPHONGMATERIAL || defined IS_MESHTOONMATERIAL
        csm_AO = 0.0;
    #endif

    #if defined IS_MESHLAMBERTMATERIAL || defined IS_MESHMATCAPMATERIAL || defined IS_MESHNORMALMATERIAL || defined IS_MESHPHONGMATERIAL || defined IS_MESHPHYSICALMATERIAL || defined IS_MESHSTANDARDMATERIAL || defined IS_MESHTOONMATERIAL || defined IS_SHADOWMATERIAL 
        #ifdef FLAT_SHADED
            vec3 fdx = dFdx( vViewPosition );
            vec3 fdy = dFdy( vViewPosition );
            csm_FragNormal = normalize( cross( fdx, fdy ) );
        #else
            csm_FragNormal = normalize(vNormal);
            #ifdef DOUBLE_SIDED
                csm_FragNormal *= gl_FrontFacing ? 1.0 : - 1.0;
            #endif
        #endif
    #endif

    csm_DepthAlpha = 1.0;
#endif
`;
const defaultVertDefinitions = `
    varying mat4 csm_internal_vModelViewMatrix;
`;
const defaultVertMain = `
    csm_internal_vModelViewMatrix = modelViewMatrix;
`;
const defaultFragDefinitions = `
    varying mat4 csm_internal_vModelViewMatrix;
`;
const defaultFragMain = `
    
`;
// ../Paperlab-deps/three-custom-shader-material/package/src/maps/keywordMap.ts
const keywordMap = {
	diffuse: "csm_DiffuseColor",
	roughness: "csm_Roughness",
	metalness: "csm_Metalness",
	emissive: "csm_Emissive",
	ao: "csm_AO",
	fragNormal: "csm_FragNormal",
	clearcoat: "csm_Clearcoat",
	clearcoatRoughness: "csm_ClearcoatRoughness",
	clearcoatNormal: "csm_ClearcoatNormal",
	transmission: "csm_Transmission",
	thickness: "csm_Thickness",
	iridescence: "csm_Iridescence",
	pointSize: "csm_PointSize",
	fragColor: "csm_FragColor",
	depthAlpha: "csm_DepthAlpha",
	unlitFac: "csm_UnlitFac",
	position: "csm_Position",
	positionRaw: "csm_PositionRaw",
	normal: "csm_Normal"
};
// ../Paperlab-deps/three-custom-shader-material/package/src/maps/availabilityMap.ts
const availabilityMap = {
	[`${keywordMap.position}`]: "*",
	[`${keywordMap.positionRaw}`]: "*",
	[`${keywordMap.normal}`]: "*",
	[`${keywordMap.depthAlpha}`]: "*",
	[`${keywordMap.pointSize}`]: ["PointsMaterial"],
	[`${keywordMap.diffuse}`]: "*",
	[`${keywordMap.fragColor}`]: "*",
	[`${keywordMap.fragNormal}`]: "*",
	[`${keywordMap.unlitFac}`]: "*",
	[`${keywordMap.emissive}`]: ["MeshStandardMaterial", "MeshPhysicalMaterial"],
	[`${keywordMap.roughness}`]: ["MeshStandardMaterial", "MeshPhysicalMaterial"],
	[`${keywordMap.metalness}`]: ["MeshStandardMaterial", "MeshPhysicalMaterial"],
	[`${keywordMap.iridescence}`]: ["MeshStandardMaterial", "MeshPhysicalMaterial"],
	[`${keywordMap.ao}`]: [
		"MeshStandardMaterial",
		"MeshPhysicalMaterial",
		"MeshBasicMaterial",
		"MeshLambertMaterial",
		"MeshPhongMaterial",
		"MeshToonMaterial"
	],
	[`${keywordMap.clearcoat}`]: ["MeshPhysicalMaterial"],
	[`${keywordMap.clearcoatRoughness}`]: ["MeshPhysicalMaterial"],
	[`${keywordMap.clearcoatNormal}`]: ["MeshPhysicalMaterial"],
	[`${keywordMap.transmission}`]: ["MeshPhysicalMaterial"],
	[`${keywordMap.thickness}`]: ["MeshPhysicalMaterial"]
};
// ../Paperlab-deps/three-custom-shader-material/package/src/maps/patchMap.ts
const defaultPatchMap = {
	"*": {
		"#include <lights_physical_fragment>": THREE.ShaderChunk.lights_physical_fragment,
		"#include <transmission_fragment>": THREE.ShaderChunk.transmission_fragment
	},
	[`${keywordMap.normal}`]: { "#include <beginnormal_vertex>": `
    vec3 objectNormal = ${keywordMap.normal};
    #ifdef USE_TANGENT
	    vec3 objectTangent = vec3( tangent.xyz );
    #endif
    ` },
	[`${keywordMap.position}`]: { "#include <begin_vertex>": `
    vec3 transformed = ${keywordMap.position};
  ` },
	[`${keywordMap.positionRaw}`]: { "#include <project_vertex>": `
    #include <project_vertex>
    gl_Position = ${keywordMap.positionRaw};
  ` },
	[`${keywordMap.pointSize}`]: { "gl_PointSize = size;": `
    gl_PointSize = ${keywordMap.pointSize};
    ` },
	[`${keywordMap.diffuse}`]: { "#include <color_fragment>": `
    #include <color_fragment>
    diffuseColor = ${keywordMap.diffuse};
  ` },
	[`${keywordMap.fragColor}`]: { "#include <opaque_fragment>": `
    #include <opaque_fragment>
    gl_FragColor = mix(gl_FragColor, ${keywordMap.fragColor}, ${keywordMap.unlitFac});
  ` },
	[`${keywordMap.emissive}`]: { "vec3 totalEmissiveRadiance = emissive;": `
    vec3 totalEmissiveRadiance = ${keywordMap.emissive};
    ` },
	[`${keywordMap.roughness}`]: { "#include <roughnessmap_fragment>": `
    #include <roughnessmap_fragment>
    roughnessFactor = ${keywordMap.roughness};
    ` },
	[`${keywordMap.metalness}`]: { "#include <metalnessmap_fragment>": `
    #include <metalnessmap_fragment>
    metalnessFactor = ${keywordMap.metalness};
    ` },
	[`${keywordMap.ao}`]: { "#include <aomap_fragment>": `
    #include <aomap_fragment>
    reflectedLight.indirectDiffuse *= 1. - ${keywordMap.ao};
    ` },
	[`${keywordMap.fragNormal}`]: { "#include <normal_fragment_maps>": `
      #include <normal_fragment_maps>
      normal = ${keywordMap.fragNormal};
    ` },
	[`${keywordMap.depthAlpha}`]: {
		"gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );": `
      gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity * 1.0 - ${keywordMap.depthAlpha} );
    `,
		"gl_FragColor = packDepthToRGBA( fragCoordZ );": `
      if(${keywordMap.depthAlpha} < 1.0) discard;
      gl_FragColor = packDepthToRGBA( dist );
    `,
		"gl_FragColor = packDepthToRGBA( dist );": `
      if(${keywordMap.depthAlpha} < 1.0) discard;
      gl_FragColor = packDepthToRGBA( dist );
    `
	},
	[`${keywordMap.clearcoat}`]: { "material.clearcoat = clearcoat;": `material.clearcoat = ${keywordMap.clearcoat};` },
	[`${keywordMap.clearcoatRoughness}`]: { "material.clearcoatRoughness = clearcoatRoughness;": `material.clearcoatRoughness = ${keywordMap.clearcoatRoughness};` },
	[`${keywordMap.clearcoatNormal}`]: { "#include <clearcoat_normal_fragment_begin>": `
      vec3 csm_coat_internal_orthogonal = csm_ClearcoatNormal - (dot(csm_ClearcoatNormal, nonPerturbedNormal) * nonPerturbedNormal);
      vec3 csm_coat_internal_projectedbump = mat3(csm_internal_vModelViewMatrix) * csm_coat_internal_orthogonal;
      vec3 clearcoatNormal = normalize(nonPerturbedNormal - csm_coat_internal_projectedbump);
    ` },
	[`${keywordMap.transmission}`]: { "material.transmission = transmission;": `
      material.transmission = ${keywordMap.transmission};
    ` },
	[`${keywordMap.thickness}`]: { "material.thickness = thickness;": `
      material.thickness = ${keywordMap.thickness};
    ` },
	[`${keywordMap.iridescence}`]: { "material.iridescence = iridescence;": `
      material.iridescence = ${keywordMap.iridescence};
    ` }
};
// ../Paperlab-deps/three-custom-shader-material/package/src/maps/requiredPropsMap.ts
/**
* Map of props to their keywords
* this is because Three only injects some defines if certain properties are set in the material options.
*
* For example, "clearcoat" must be set for 3js to include the #USE_CLEARCOAT define in the shader.
* and thus for our custom clearcoar variant to work
*/
const requiredPropsMap = {
	clearcoat: [
		keywordMap.clearcoat,
		keywordMap.clearcoatNormal,
		keywordMap.clearcoatRoughness
	],
	transmission: [keywordMap.transmission],
	iridescence: [keywordMap.iridescence]
};
// ../Paperlab-deps/three-custom-shader-material/package/src/sdbm.js
function sdbm(string) {
	let hash = 0;
	for (let i = 0; i < string.length; i++) hash = string.charCodeAt(i) + (hash << 6) + (hash << 16) - hash;
	const h = hash >>> 0;
	return String(h);
}
// ../Paperlab-deps/three-custom-shader-material/package/src/utils.ts
function isConstructor(f) {
	try {
		new f();
	} catch (err) {
		if (err.message.indexOf("is not a constructor") >= 0) return false;
	}
	return true;
}
function stripComments(str) {
	return str.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "");
}
// ../Paperlab-deps/three-custom-shader-material/package/src/index.ts
var CustomShaderMaterial$1 = class extends THREE.Material {
	constructor({ baseMaterial, vertexShader, fragmentShader, uniforms, patchMap, cacheKey, ...opts }) {
		if (!baseMaterial) throw new Error("CustomShaderMaterial: baseMaterial is required.");
		let base;
		if (isConstructor(baseMaterial)) base = new baseMaterial(Object.keys(opts).length === 0 ? void 0 : opts);
		else {
			base = baseMaterial;
			Object.assign(base, opts);
		}
		if (["ShaderMaterial", "RawShaderMaterial"].includes(base.type)) throw new Error(`CustomShaderMaterial does not support ${base.type} as a base material.`);
		super();
		this.uniforms = {};
		this.vertexShader = "";
		this.fragmentShader = "";
		const extendedBase = base;
		extendedBase.name = `CustomShaderMaterial<${base.name || base.type}>`;
		extendedBase.update = this.update;
		extendedBase.__csm = {
			prevOnBeforeCompile: base.onBeforeCompile,
			baseMaterial: base,
			vertexShader,
			fragmentShader,
			uniforms,
			patchMap,
			cacheKey
		};
		const prevUniforms = extendedBase.uniforms || {};
		const newUniforms = uniforms || {};
		const mergedUniforms = {
			...prevUniforms,
			...newUniforms
		};
		extendedBase.uniforms = this.uniforms = mergedUniforms;
		extendedBase.vertexShader = this.vertexShader = vertexShader || "";
		extendedBase.fragmentShader = this.fragmentShader = fragmentShader || "";
		extendedBase.update({
			fragmentShader: extendedBase.fragmentShader,
			vertexShader: extendedBase.vertexShader,
			uniforms: extendedBase.uniforms,
			patchMap,
			cacheKey
		});
		Object.assign(this, extendedBase);
		const gettersAndSetters = Object.getOwnPropertyDescriptors(Object.getPrototypeOf(extendedBase));
		for (const key in gettersAndSetters) {
			const descriptor = gettersAndSetters[key];
			if (descriptor.get || descriptor.set) Object.defineProperty(this, key, descriptor);
		}
		Object.defineProperty(this, "type", {
			get() {
				return base.type;
			},
			set(value) {
				base.type = value;
			}
		});
		return this;
	}
	update({ fragmentShader: _fs, vertexShader: _vs, uniforms, cacheKey, patchMap }) {
		const vertexShader = stripComments(_vs || "");
		const fragmentShader = stripComments(_fs || "");
		const self = this;
		if (uniforms) self.uniforms = uniforms;
		if (_vs) self.vertexShader = _vs;
		if (_fs) self.fragmentShader = _fs;
		Object.entries(requiredPropsMap).forEach(([prop, matchKeywords]) => {
			for (const keyword in matchKeywords) {
				const matchKeyword = matchKeywords[keyword];
				if (fragmentShader && fragmentShader.includes(matchKeyword) || vertexShader && vertexShader.includes(matchKeyword)) {
					if (!self[prop]) self[prop] = 1;
				}
			}
		});
		const prevOnBeforeCompile = self.__csm.prevOnBeforeCompile;
		const extendShader = (prevShader, newShader, isFrag) => {
			let mainBody;
			let beforeMain = "";
			if (newShader) {
				const mainStartIndex = newShader.search(/void\s+main\s*\(\s*\)\s*{/);
				if (mainStartIndex !== -1) {
					beforeMain = newShader.slice(0, mainStartIndex);
					let braceCount = 0;
					let mainEndIndex = -1;
					for (let i = mainStartIndex; i < newShader.length; i++) {
						if (newShader[i] === "{") braceCount++;
						if (newShader[i] === "}") {
							braceCount--;
							if (braceCount === 0) {
								mainEndIndex = i;
								break;
							}
						}
					}
					if (mainEndIndex !== -1) {
						const fullMain = newShader.slice(mainStartIndex, mainEndIndex + 1);
						mainBody = fullMain.slice(fullMain.indexOf("{") + 1, -1);
					}
				} else beforeMain = newShader;
			}
			if (isFrag) {
				if ((newShader ? newShader.includes(keywordMap.fragColor) : false) && mainBody) mainBody = "csm_UnlitFac = 1.0;\n" + mainBody;
			}
			if (prevShader.includes("//~CSM_DEFAULTS")) {
				prevShader = prevShader.replace("void main() {", `
          // THREE-CustomShaderMaterial by Faraz Shaikh: https://github.com/FarazzShaikh/THREE-CustomShaderMaterial
  
          ${beforeMain}
          
          void main() {
          `);
				const lastMainEndIndex = prevShader.lastIndexOf("//~CSM_MAIN_END");
				if (lastMainEndIndex !== -1) {
					const toAppend = `
            ${mainBody ? `${mainBody}` : ""}
            //~CSM_MAIN_END
          `;
					prevShader = prevShader.slice(0, lastMainEndIndex) + toAppend + prevShader.slice(lastMainEndIndex);
				}
			} else prevShader = prevShader.replace(/void\s*main\s*\(\s*\)\s*{/gm, `
          // THREE-CustomShaderMaterial by Faraz Shaikh: https://github.com/FarazzShaikh/THREE-CustomShaderMaterial
  
          //~CSM_DEFAULTS
          ${isFrag ? defaultFragDefinitions : defaultVertDefinitions}
          ${defaultCsmDefinitions}
  
          ${beforeMain}
          
          void main() {
            {
              ${defaultCsmMainDefinitions}
            }
            ${isFrag ? defaultFragMain : defaultVertMain}

            ${mainBody ? `${mainBody}` : ""}
            //~CSM_MAIN_END
          `);
			return prevShader;
		};
		self.onBeforeCompile = (shader, renderer) => {
			prevOnBeforeCompile?.(shader, renderer);
			const userPatchMap = patchMap || {};
			const type = self.type;
			const typeDefine = type ? `#define IS_${type.toUpperCase()};\n` : `#define IS_UNKNOWN;\n`;
			shader.vertexShader = typeDefine + "#define IS_VERTEX\n" + shader.vertexShader;
			shader.fragmentShader = typeDefine + "#define IS_FRAGMENT\n" + shader.fragmentShader;
			const runPatchMap = (_patchMap) => {
				for (const keyword in _patchMap) {
					const doesIncludeInVert = keyword === "*" || vertexShader && vertexShader.includes(keyword);
					if (keyword === "*" || fragmentShader && fragmentShader.includes(keyword) || doesIncludeInVert) {
						const availableIn = availabilityMap[keyword];
						if (availableIn && availableIn !== "*" && (Array.isArray(availableIn) ? !availableIn.includes(type) : availableIn !== type)) {
							console.error(`CustomShaderMaterial: ${keyword} is not available in ${type}. Shader cannot compile.`);
							return;
						}
						const patchMap = _patchMap[keyword];
						for (const toReplace in patchMap) {
							const replaceWith = patchMap[toReplace];
							if (typeof replaceWith === "object") {
								const type = replaceWith.type;
								const value = replaceWith.value;
								if (type === "fs") shader.fragmentShader = shader.fragmentShader.replace(toReplace, value);
								else if (type === "vs") shader.vertexShader = shader.vertexShader.replace(toReplace, value);
							} else if (replaceWith) {
								shader.vertexShader = shader.vertexShader.replace(toReplace, replaceWith);
								shader.fragmentShader = shader.fragmentShader.replace(toReplace, replaceWith);
							}
						}
					}
				}
			};
			runPatchMap(defaultPatchMap);
			runPatchMap(userPatchMap);
			shader.vertexShader = extendShader(shader.vertexShader, vertexShader, false);
			shader.fragmentShader = extendShader(shader.fragmentShader, fragmentShader, true);
			if (uniforms) shader.uniforms = {
				...shader.uniforms,
				...self.uniforms
			};
			self.uniforms = shader.uniforms;
		};
		const prevCacheKey = self.customProgramCacheKey;
		self.customProgramCacheKey = () => {
			return (cacheKey?.() || sdbm((vertexShader || "") + (fragmentShader || ""))) + prevCacheKey?.call(self);
		};
		self.needsUpdate = true;
	}
	clone() {
		const self = this;
		return new self.constructor({
			baseMaterial: self.__csm.baseMaterial.clone(),
			vertexShader: self.__csm.vertexShader,
			fragmentShader: self.__csm.fragmentShader,
			uniforms: self.__csm.uniforms,
			patchMap: self.__csm.patchMap,
			cacheKey: self.__csm.cacheKey
		});
	}
};
// ../Paperlab-deps/three-custom-shader-material/package/src/React/index.tsx
function useDidUpdateEffect(fn, inputs) {
	const didMountRef = React.useRef(false);
	React.useEffect(() => {
		if (didMountRef.current) return fn();
		didMountRef.current = true;
	}, inputs);
}
function CustomShaderMaterial({ baseMaterial, vertexShader, fragmentShader, uniforms, cacheKey, patchMap, attach, ...opts }, ref) {
	const material = React.useMemo(() => {
		return new CustomShaderMaterial$1({
			baseMaterial,
			vertexShader,
			fragmentShader,
			uniforms,
			cacheKey,
			patchMap,
			...opts
		});
	}, [baseMaterial]);
	useDidUpdateEffect(() => {
		material.dispose();
		material.update({
			vertexShader,
			fragmentShader,
			uniforms,
			patchMap,
			cacheKey
		});
	}, [
		vertexShader,
		fragmentShader,
		uniforms,
		patchMap,
		cacheKey
	]);
	React.useEffect(() => () => material.dispose(), [material]);
	return /* @__PURE__ */ jsx("primitive", {
		ref,
		attach: attach ?? "material",
		object: material,
		...opts
	});
}
var React_default = React.forwardRef(CustomShaderMaterial);
/** Burnt-through islands of this many texels or fewer are specks, not a cut. */
const SPECK_TEXELS = 3;
/** Presence below this, as a byte, is paper that is gone — the shader's own line. */
const GONE_BELOW = 128;
let scratch$1 = null;
/**
* Fill `out` (one byte per texel, row 0 at v = 0 like the field) with each
* texel's distance from the nearest gone texel that belongs to a real cut,
* as a fraction of {@link CUT_REACH_MM}: 0 on the cut, 255 at the reach or
* beyond — which is every texel of a sheet with no cut at all.
*
* `texelMm` is the size of one texel step across and down the sheet, in
* millimetres. A sheet that is not square has texels that are not either, so
* a step down a sheet of A4 is 4.7 mm and a step across it 3.3.
*
* The distance is between texel CENTRES. Sampled with bilinear filtering, the
* drawn edge — halfway between a gone texel and the paper beside it — reads
* half a texel, which the shader takes back off.
*/
function cutDistance(pixels, size, texelMm, out) {
	const n = size * size;
	if (!scratch$1 || scratch$1.size !== size) scratch$1 = {
		size,
		dist: new Float32Array(n),
		kept: new Uint8Array(n),
		stack: new Int32Array(n)
	};
	const { dist, kept, stack } = scratch$1;
	const gone = (i) => pixels[i * 4 + 3] < GONE_BELOW;
	kept.fill(0);
	const seen = dist;
	seen.fill(0);
	for (let start = 0; start < n; start++) {
		if (seen[start] || !gone(start)) continue;
		let top = 0;
		let count = 0;
		stack[top++] = start;
		seen[start] = 1;
		const first = top;
		let head = 0;
		while (head < top) {
			const i = stack[head++];
			count++;
			const x = i % size;
			const y = i / size | 0;
			const next = [
				x > 0 ? i - 1 : -1,
				x < size - 1 ? i + 1 : -1,
				y > 0 ? i - size : -1,
				y < size - 1 ? i + size : -1
			];
			for (const j of next) {
				if (j < 0 || seen[j] || !gone(j)) continue;
				seen[j] = 1;
				stack[top++] = j;
			}
		}
		if (count > SPECK_TEXELS) for (let k = first - 1; k < top; k++) kept[stack[k]] = 1;
	}
	const [dx, dy] = texelMm;
	const dd = Math.hypot(dx, dy);
	for (let i = 0; i < n; i++) dist[i] = kept[i] ? 0 : Number.POSITIVE_INFINITY;
	for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
		const i = y * size + x;
		let v = dist[i];
		if (v === 0) continue;
		if (x > 0) v = Math.min(v, dist[i - 1] + dx);
		if (y > 0) {
			v = Math.min(v, dist[i - size] + dy);
			if (x > 0) v = Math.min(v, dist[i - size - 1] + dd);
			if (x < size - 1) v = Math.min(v, dist[i - size + 1] + dd);
		}
		dist[i] = v;
	}
	for (let y = size - 1; y >= 0; y--) for (let x = size - 1; x >= 0; x--) {
		const i = y * size + x;
		let v = dist[i];
		if (v === 0) continue;
		if (x < size - 1) v = Math.min(v, dist[i + 1] + dx);
		if (y < size - 1) {
			v = Math.min(v, dist[i + size] + dy);
			if (x < size - 1) v = Math.min(v, dist[i + size + 1] + dd);
			if (x > 0) v = Math.min(v, dist[i + size - 1] + dd);
		}
		dist[i] = v;
	}
	for (let i = 0; i < n; i++) out[i] = Math.round(Math.min(dist[i], 16) / 16 * 255);
}
// packages/paperlab/src/scene/lighting.ts
const lightingPresets = {
	studio: {
		id: "studio",
		label: "Studio",
		ambient: .28,
		key: {
			color: "#ffffff",
			intensity: 1.6,
			position: [
				2.5,
				4,
				3
			]
		},
		contactShadowOpacity: .3,
		contactShadowBlur: 2.4,
		exposure: 1,
		film: "neutral",
		shadow: {
			mapSize: 1024,
			radius: 4
		},
		studio: .9,
		sky: {
			zenith: "#f6f7f9",
			horizon: "#e2e2e4",
			ground: "#b4b1ad"
		}
	},
	window: {
		id: "window",
		label: "Window",
		ambient: .22,
		key: {
			color: "#ffe3c0",
			intensity: 1.9,
			position: [
				3,
				2.6,
				2.6
			]
		},
		contactShadowOpacity: .35,
		contactShadowBlur: 2.6,
		exposure: 1,
		film: "neutral",
		shadow: {
			mapSize: 1024,
			radius: 5
		},
		gobo: {
			kind: "blinds",
			drift: .004,
			angle: .62
		},
		studio: .8,
		sky: {
			zenith: "#cfd8e6",
			horizon: "#f4e6d2",
			ground: "#8e8478"
		}
	},
	leaves: {
		id: "leaves",
		label: "Leaves",
		ambient: .2,
		key: {
			color: "#fff2d8",
			intensity: 2,
			position: [
				2.2,
				3.6,
				2.4
			]
		},
		contactShadowOpacity: .4,
		contactShadowBlur: 2.8,
		exposure: 1,
		film: "neutral",
		shadow: {
			mapSize: 1024,
			radius: 6
		},
		gobo: {
			kind: "leaves",
			drift: .012,
			angle: .7
		},
		studio: .85,
		sky: {
			zenith: "#bcd3c4",
			horizon: "#eae2c6",
			ground: "#6f7a5e"
		}
	},
	goldenhour: {
		id: "goldenhour",
		label: "Golden hour",
		ambient: .14,
		key: {
			color: "#ffb066",
			intensity: 2.4,
			position: [
				4,
				.9,
				2.2
			]
		},
		contactShadowOpacity: .45,
		contactShadowBlur: 3.2,
		exposure: 1.15,
		film: "neutral",
		shadow: {
			mapSize: 1024,
			radius: 7
		},
		studio: .7,
		sky: {
			zenith: "#5d6f96",
			horizon: "#ffbe86",
			ground: "#4a3a2e"
		}
	},
	noir: {
		id: "noir",
		label: "Noir",
		ambient: .04,
		key: {
			color: "#ffffff",
			intensity: 2.6,
			position: [
				2,
				3,
				1.6
			]
		},
		contactShadowOpacity: .7,
		contactShadowBlur: 1.1,
		exposure: 1.05,
		film: "neutral",
		shadow: {
			mapSize: 2048,
			radius: 1
		},
		studio: .16,
		sky: {
			zenith: "#0d0d10",
			horizon: "#26262c",
			ground: "#050506"
		}
	},
	/**
	* A hard key at a grazing angle — the light paper is photographed under.
	*
	* This is the only preset in the set whose subject is the SURFACE rather
	* than the sheet. At eight degrees above the horizon the key skims across
	* the stock instead of landing on it, so every fibre, deckle tooth and
	* crease casts a shadow the length of itself and reads as RELIEF. It is
	* how a paper merchant shoots a swatch book, and it is the only way the
	* surface effects this library ships — grain, deckle, creaseLines, aging —
	* are visible as texture rather than as tint.
	*
	* Ambient and studio are both held down on purpose. Raking light works by
	* the shadows it casts, and fill is exactly the thing that fills those in;
	* turning `studio` up here does not brighten the picture so much as erase
	* the subject.
	*/
	raking: {
		id: "raking",
		label: "Raking",
		ambient: .09,
		key: {
			color: "#fff6ea",
			intensity: 3.2,
			position: [
				5.81,
				.84,
				1.24
			]
		},
		contactShadowOpacity: .6,
		contactShadowBlur: 1.6,
		exposure: 1,
		film: "neutral",
		shadow: {
			mapSize: 2048,
			radius: 2
		},
		studio: .32,
		sky: {
			zenith: "#2a2a2e",
			horizon: "#4a4844",
			ground: "#141314"
		}
	},
	/**
	* The sheet on a lightbox: the lamp is behind the paper and level with it.
	*
	* Every other front-lit preset shows you ink ON paper. This one shows you
	* light THROUGH it — which is the most beautiful thing paper does, and
	* which the library has been able to render since `translucency` became a
	* per-stock number without a single preset ever making it the subject.
	* Vellum glows, newsprint turns to a grey lantern with its fibres showing,
	* and a printed sheet reads backwards through itself.
	*
	* Printed a stop under for the same reason `nave` is: a backlit sheet
	* carries the lamp's whole intensity as transmission, so at 1.0 the paper
	* clips to flat white and takes its own texture with it.
	*/
	lightbox: {
		id: "lightbox",
		label: "Lightbox",
		ambient: .05,
		key: {
			color: "#fdfdff",
			intensity: 4.5,
			position: [
				0,
				.7,
				-7.97
			]
		},
		contactShadowOpacity: .15,
		contactShadowBlur: 4,
		exposure: .85,
		film: "neutral",
		shadow: {
			mapSize: 1024,
			radius: 4
		},
		studio: .35,
		sky: {
			zenith: "#dfe4ec",
			horizon: "#f6f8fc",
			ground: "#b9bec8"
		}
	},
	nave: {
		id: "nave",
		label: "Nave",
		ambient: .03,
		key: {
			color: "#fff1dc",
			intensity: 2.8,
			position: [
				0,
				7,
				-16
			]
		},
		contactShadowOpacity: .55,
		contactShadowBlur: 3.6,
		exposure: .8,
		film: "neutral",
		shadow: {
			mapSize: 2048,
			radius: 6
		},
		fog: {
			color: "#a08d72",
			near: 9,
			far: 70
		},
		studio: .55,
		sky: {
			zenith: "#241c17",
			horizon: "#fff4e2",
			ground: "#0e0b09"
		}
	}
};
function getLightingPreset(name) {
	return lightingPresets[name];
}
const DEG$3 = 180 / Math.PI;
/**
* Decompose a key light's position into the two angles the panel edits.
*
* A light at the origin has no direction to give, so it is reported as
* straight overhead — the same fallback the transmission model makes, and
* they have to agree.
*/
function lightAngles(position) {
	const [x, y, z] = position;
	const distance = Math.hypot(x, y, z);
	if (distance < 1e-9) return {
		azimuth: 0,
		elevation: 90,
		distance: 0
	};
	const ground = Math.hypot(x, z);
	return {
		azimuth: ground < 1e-9 ? 0 : Math.atan2(x, z) * DEG$3,
		elevation: Math.atan2(y, ground) * DEG$3,
		distance
	};
}
/** The inverse: put a light back where those angles say it stands. */
function lightPosition(angles) {
	const azimuth = angles.azimuth / DEG$3;
	const elevation = angles.elevation / DEG$3;
	const ground = Math.cos(elevation) * angles.distance;
	return [
		Math.sin(azimuth) * ground,
		Math.sin(elevation) * angles.distance,
		Math.cos(azimuth) * ground
	];
}
/**
* A preset with the overrides applied — the rig everything else reads.
*
* This is deliberately the ONLY way a light gets resolved. The transmission
* uniforms, the shadow-casting lamp, the environment and the exposure all
* come out of one object, because the bug this replaces was exactly that
* disagreement: the banners computed their backlit glow from `studio` while
* the hall was lit by `nave`, and a sheet lit from behind by a lamp that is
* actually in front of it is not a subtle error.
*/
function resolveLighting(base, overrides) {
	const preset = typeof base === "string" ? getLightingPreset(base) : base;
	if (!overrides) return preset;
	const { exposure, film, key, color, direction, height, ambient, studio, haze } = overrides;
	const angles = direction !== void 0 || height !== void 0 ? lightAngles(preset.key.position) : null;
	return {
		...preset,
		ambient: ambient ?? preset.ambient,
		studio: studio ?? preset.studio,
		exposure: exposure ?? preset.exposure,
		film: film ?? preset.film,
		key: {
			color: color ?? preset.key.color,
			intensity: key ?? preset.key.intensity,
			position: angles ? lightPosition({
				azimuth: direction ?? angles.azimuth,
				elevation: height ?? angles.elevation,
				distance: angles.distance || 10
			}) : preset.key.position
		},
		fog: resolveFog(preset.fog, haze)
	};
}
/**
* Haze as a multiplier on the preset's own depth cue, so one slider reads
* "thicker air" rather than asking for two distances in world units. It
* pulls both ends in together: at 2× you see half as far, and the wash
* starts half as far out, which is what actual haze does.
*/
function resolveFog(fog, haze) {
	if (!fog || haze === void 0 || haze === 1) return fog;
	if (haze <= 0) return void 0;
	return {
		color: fog.color,
		near: fog.near / haze,
		far: fog.far / haze
	};
}
// packages/paperlab/src/surface/translucency.ts
/**
* Light passing THROUGH the paper.
*
* Every reference image for stage mode is lit from behind: the paper is a
* filter, not a surface catching a key light. That single change is what
* separates "a render of some paper" from the look — and it is cheap,
* because paper is thin and diffuse. No refraction, no transmission pass,
* no `MeshPhysicalMaterial` (which does not instance): one dot product and
* an additive emissive term, so it works identically in the instanced field
* path and the hero path.
*
* The detail that sells it is the ink filter. What comes through a backlit
* sheet is the lamp MINUS whatever is printed on it, which is why the
* calligraphy on a lit banner reads dark against a glowing field instead of
* blowing out with everything else.
*/
/** Declared by both stages of both pipelines. */
const TRANSLUCENCY_VARYINGS = `
varying vec3 vPlWorldNormal;
varying vec3 vPlViewDir;
`;
/**
* Vertex side: publish the world-space normal and view vector. Doing this in
* the vertex shader (rather than reconstructing from `vNormal`) keeps the
* chunk independent of where in three's fragment pipeline it gets injected.
*/
function translucencyVertexChunk(slots) {
	return `
  {
    mat4 plModel = ${slots.model};
    vec4 plWorld = plModel * vec4(${slots.position}, 1.0);
    // Uniform scale only — layouts scale sheets evenly, so the plain 3×3 is
    // the correct normal matrix here and skips an inverse-transpose.
    vPlWorldNormal = normalize(mat3(plModel) * ${slots.normal});
    vPlViewDir = cameraPosition - plWorld.xyz;
  }
`;
}
/** How much of the incident key light a fully translucent sheet passes on. */
const TRANSMISSION_GAIN = .5;
/** Fragment side: uniforms plus `plTransmission(inkFilter)`. */
const TRANSLUCENCY_FRAGMENT = `
uniform float uTranslucency;
uniform vec3 uBackLightDir;
uniform vec3 uBackLightColor;
uniform float uAmbientTransmission;
${TRANSLUCENCY_VARYINGS}

vec3 plTransmission(vec3 inkFilter) {
  if (uTranslucency <= 0.0) return vec3(0.0);
  vec3 n = normalize(vPlWorldNormal);
  // Sheets render double-sided; the back face needs the normal it actually shows.
  if (!gl_FrontFacing) n = -n;
  // The lamp is BEHIND this sheet when the face we are looking at points away
  // from it — that is the whole test.
  float behind = clamp(-dot(n, uBackLightDir), 0.0, 1.0);
  // A grazing view looks through more paper, and more paper passes less light.
  float thickness = abs(dot(n, normalize(vPlViewDir)));
  // Paper in a lit room glows whatever way it is turned — a sheet standing
  // edge-on to the only lamp is not black. Without this floor, a banner
  // whose face runs parallel to the key light gets neither diffuse nor
  // transmission and drops out of the picture entirely.
  vec3 arriving = uBackLightColor * behind + uAmbientTransmission;
  return arriving * uTranslucency * mix(0.25, 1.0, thickness) * inkFilter;
}
`;
/**
* Resolve the transmission uniforms from the paper and the scene's lighting
* — the key light's own position and color, so translucency can never
* disagree with the lamp casting the shadows.
*
* It takes a resolved rig as well as a name because a rig is no longer
* always a preset: once the light can be moved, the lamp this sheet is
* backlit by is the one the SCENE ended up with, not the one the paper was
* authored against.
*/
function translucencyValues(translucency, lighting) {
	const preset = typeof lighting === "string" ? getLightingPreset(lighting) : lighting;
	const [x, y, z] = preset.key.position;
	const direction = new THREE.Vector3(x, y, z);
	if (direction.lengthSq() < 1e-12) direction.set(0, 1, 0);
	direction.normalize();
	return {
		translucency,
		direction,
		color: new THREE.Color(preset.key.color).multiplyScalar(preset.key.intensity * TRANSMISSION_GAIN),
		ambient: preset.ambient * TRANSMISSION_GAIN
	};
}
/** Ready-to-bind uniform objects for a shader program. */
function translucencyUniforms(translucency, lighting) {
	const values = translucencyValues(translucency, lighting);
	return {
		uTranslucency: { value: values.translucency },
		uBackLightDir: { value: values.direction },
		uBackLightColor: { value: values.color },
		uAmbientTransmission: { value: values.ambient }
	};
}
// packages/paperlab/src/mount/skin.ts
/**
* The lemon's skin, as GLSL, in ONE place.
*
* Three programs draw a piece of this skin: the lemon itself, the patch a
* sticker leaves behind when it comes off, and the sticker while it is
* stuck — because vinyl pressed onto a dimpled peel takes the dimples. They
* all read the same field at the same point in the host's own space, so a
* pore under a sticker lines up with the pore beside it exactly, and the
* sticker's relief sits in the lemon's rather than beside it. Three copies of
* the function would be three chances for them to disagree, and the
* disagreement is the thing a viewer would see.
*
* Everything is procedural and measured in world units of the host, so the
* skin is the same fineness whatever size the object is drawn at, and there
* is no texture to fetch, seam, or stretch.
*/
const SKIN_GLSL = `
vec3 plSkinHash3(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return fract(sin(p) * 43758.5453123);
}

float plSkinValue(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = plSkinHash3(i).x;
  float n100 = plSkinHash3(i + vec3(1.0, 0.0, 0.0)).x;
  float n010 = plSkinHash3(i + vec3(0.0, 1.0, 0.0)).x;
  float n110 = plSkinHash3(i + vec3(1.0, 1.0, 0.0)).x;
  float n001 = plSkinHash3(i + vec3(0.0, 0.0, 1.0)).x;
  float n101 = plSkinHash3(i + vec3(1.0, 0.0, 1.0)).x;
  float n011 = plSkinHash3(i + vec3(0.0, 1.0, 1.0)).x;
  float n111 = plSkinHash3(i + vec3(1.0, 1.0, 1.0)).x;
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

/**
 * The oil glands: a dimple per cell of a jittered 3D lattice, each its own
 * size. 0 on the open skin, up to 1 at the bottom of a pore.
 *
 * Cells rather than a noise because a citrus peel is not noisy — it is
 * PITTED, a field of distinct round hollows with skin between them, and that
 * is what catches a highlight and breaks it into a thousand points.
 */
float plSkinPores(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float pit = 0.0;
  for (int z = -1; z <= 1; z++) {
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec3 o = vec3(float(x), float(y), float(z));
        vec3 h = plSkinHash3(i + o);
        vec3 r = o + h - f;
        float radius = mix(0.45, 0.72, h.z);
        float d = length(r) / radius;
        pit = max(pit, 1.0 - smoothstep(0.0, 1.0, d));
      }
    }
  }
  return pit * pit * (3.0 - 2.0 * pit);
}

/** Pore depth in host units at this point, with a faint larger undulation over it. */
float plSkinHeight(vec3 p, float poreScale, float depth) {
  float pores = plSkinPores(p * poreScale);
  float swell = plSkinValue(p * poreScale * 0.18) - 0.5;
  return depth * (-pores + swell * 0.35);
}

/**
 * The bump, spent: a surface-gradient perturbation from screen derivatives
 * of a height in world units. The same maths as the paper's own relief.
 */
vec3 plSkinPerturb(vec3 n, float height, vec3 viewPos) {
  // Negated against the paper's own plPerturb: measured under the key, the
  // same formula lit a pit on its near wall — a bump. A pit is lit on the
  // wall that faces the light across it, which is what this gives.
  vec2 dH = -vec2(dFdx(height), dFdy(height));
  if (dH.x == 0.0 && dH.y == 0.0) return n;
  vec3 sigmaX = dFdx(viewPos);
  vec3 sigmaY = dFdy(viewPos);
  vec3 r1 = cross(sigmaY, n);
  vec3 r2 = cross(n, sigmaX);
  float det = dot(sigmaX, r1) * (gl_FrontFacing ? 1.0 : -1.0);
  if (abs(det) < 1e-12) return n;
  vec3 grad = sign(det) * (dH.x * r1 + dH.y * r2);
  return normalize(abs(det) * n - grad);
}

/**
 * The peel's colour at a point: mottled between a riper and a greener
 * yellow, darker in the pits, and turning at the two ends — green-brown at
 * the stem's button, drier at the blossom's tip.
 *
 * axial is -1 at the blossom end and +1 at the stem, along the fruit.
 */
vec3 plSkinAlbedo(vec3 p, vec3 base, float pores, float axial) {
  float mottle = plSkinValue(p * 3.2) * 0.65 + plSkinValue(p * 11.0) * 0.35;
  vec3 ripe = base * vec3(1.03, 0.93, 0.78);
  vec3 green = base * vec3(0.88, 0.96, 0.62);
  vec3 c = mix(ripe, base, smoothstep(0.25, 0.75, mottle));
  c = mix(c, green, smoothstep(0.62, 0.95, plSkinValue(p * 1.4 + 7.0)) * 0.35);
  c *= 1.0 - pores * 0.07;
  float stem = smoothstep(0.8, 0.975, axial);
  float tip = smoothstep(0.84, 0.985, -axial);
  c = mix(c, vec3(0.42, 0.40, 0.14), stem * 0.75);
  c = mix(c, vec3(0.55, 0.45, 0.17), tip * 0.6);
  return c;
}
`;
// packages/paperlab/src/surface/compose.ts
/**
* Surface effects are fragment-side chunks composed into ONE shader program
* per effect set (grain + deckle + aging = one program). Uniforms are
* namespaced per effect; shared helpers (noise) are included once.
*/
/**
* The shaded crease's width, as a fraction of the hinge the geometry bends
* over.
*
* These are two halves of one crease and they are not the same width. The
* fold deformer rounds a remembered crease over CREASE_RADIUS of
* world, which is as sharp as a uniform grid can be asked to be; a real crease
* is a burnished line an order of magnitude finer than that, and the only
* place it can live is in the normal. So the shading draws the fine line
* INSIDE the geometric hinge and the two add up.
*
* Derived from the deformer's own constant rather than typed out, because the
* failure it prevents is silent: the shader used to carry its own widths in UV
* fractions, which agreed with the geometry at exactly one sheet size and
* drifted apart at every other — and drifted further every time two hands
* resized the sheet.
*/
const SHADED_CREASE = .35;
const VERTEX = `
varying vec2 vPaperUv;
${TRANSLUCENCY_VARYINGS}
void main() {
  vPaperUv = uv;
${translucencyVertexChunk({
	model: "modelMatrix",
	position: "position",
	normal: "normal"
})}
}
`;
/** The vertex program for a pressed sheet: the same, plus where on the host it is and whether it is stuck. */
const PRESS_VERTEX = VERTEX.replace("void main() {\n  vPaperUv = uv;", "attribute float aAttach;\nvarying float vAttach;\nvarying vec3 vHostPos;\nvoid main() {\n  vPaperUv = uv;\n  vAttach = aAttach;\n  vHostPos = position;");
if (PRESS_VERTEX === VERTEX) throw new Error("compose: VERTEX changed shape — update PRESS_VERTEX");
/**
* The die-cut, as a cutting chunk. The colour program already declares the
* front map; the shadow program does not, so it gets its own declaration.
*/
const DIECUT_FN = `
void plDieCut(inout vec4 color) {
  color.a *= texture2D(uFrontMap, vPaperUv).a;
}
`;
const DIECUT_DEPTH_CHUNK = `uniform sampler2D uFrontMap;\n${DIECUT_FN}`;
/**
* The skin under the sticker, felt through it. Vinyl bridges the finest
* pits and sinks into the rest, so the relief is the skin's, shallower, and
* only where the sheet is still stuck down.
*/
const PRESS_CHUNK = `
varying float vAttach;
varying vec3 vHostPos;
uniform float uPress;
uniform float uPoreScale;
uniform float uPoreDepth;
${SKIN_GLSL}
void plPress() {
  if (vAttach <= 0.001 || uPress <= 0.0) return;
  // Subtracted: the paper's relief convention is the opposite sign of the
  // skin's (see plSkinPerturb), and the pits have to be pits on both.
  plHeight -= plSkinHeight(vHostPos, uPoreScale, uPoreDepth) * uPress * vAttach;
}
`;
const HELPERS = `
varying vec2 vPaperUv;
uniform float uBackDarken;
uniform vec2 uSheetSize;

/**
 * Where this fragment is on the sheet, in the sheet's OWN local space —
 * the same coordinates the deformers displace, centred on the sheet.
 *
 * Every effect below measures in these rather than in UV, and the difference
 * is not cosmetic. UV divides the sheet's aspect out, so a 1.2 x 1.5 sheet is
 * a unit square as far as the shader is concerned: fibre drawn round comes out
 * stretched, a tear bites deeper into the short edge than the long one, and a
 * crease line scored at 45 degrees renders at 51. Worse, all three change when
 * the sheet is RESIZED, which makes the paper's own material a function of how
 * big the piece is. Grain is a property of the stock and a crease is a broken
 * fibre; neither knows how large a sheet it was cut from.
 */
vec2 plLocal() {
  return (vPaperUv - 0.5) * uSheetSize;
}

/**
 * The paper's relief, in world units above the sheet the mesh describes.
 *
 * Accumulated by whichever effects have a shape as well as a colour, and
 * spent once at the end of main by {@link plPerturb}. One shared field rather
 * than a perturbation per effect, because two effects that both tilt the
 * surface tilt it TOGETHER — a crease across a grained sheet is one surface,
 * not a crease lit on top of a grain lit on top of the paper.
 */
float plHeight;

/**
 * The relief, turned into the normal the lighting actually runs on.
 *
 * This is the change that makes the surface effects respond to light at all.
 * They used to be painted: a crease multiplied a grey band into the albedo
 * and added a fixed white sheen beside it, so the mark looked identical from
 * every angle and under every rig, and turning the sheet under the key light
 * did nothing to it. Real creased paper is two facets meeting at a line —
 * swing it and the crease flips from a dark line to a bright one. Only a
 * normal can do that, so now the effects describe a HEIGHT and the standard
 * material lights it.
 *
 * The maths is Mikkelsen's surface-gradient bump, which is what three's own
 * perturbNormalArb implements, with one deliberate difference: three
 * normalises the screen-space position derivatives, which makes a bump map
 * look the same at any scale and is the right call for a texture. Ours is a
 * real depth in world units — a crease is as deep as it is however close you
 * stand — so the raw derivatives stay, and the ratio between them and the
 * height's is a true surface slope.
 *
 * Analytic height plus screen derivatives also anti-aliases itself for free:
 * as a crease shrinks below a pixel the derivative flattens and the mark
 * fades, rather than crawling.
 */
vec3 plPerturb(vec3 n, float height) {
  vec2 dH = vec2(dFdx(height), dFdy(height));
  if (dH.x == 0.0 && dH.y == 0.0) return n;
  // View-space position: the varying is its negation, by three's convention.
  vec3 sigmaX = dFdx(-vViewPosition);
  vec3 sigmaY = dFdy(-vViewPosition);
  vec3 r1 = cross(sigmaY, n);
  vec3 r2 = cross(n, sigmaX);
  float det = dot(sigmaX, r1) * (gl_FrontFacing ? 1.0 : -1.0);
  if (abs(det) < 1e-12) return n;
  vec3 grad = sign(det) * (dH.x * r1 + dH.y * r2);
  return normalize(abs(det) * n - grad);
}

/**
 * A gaussian bell of unit width, pre-filtered against this fragment's own
 * footprint.
 *
 * Convolving a gaussian with the pixel broadens it and flattens it by the
 * same factor, which conserves the integral: a crease seen from across the
 * room dims instead of breaking into a dotted line. s is the distance
 * across the feature in units of its own width, so a caller only ever has to
 * decide how wide the thing is.
 */
float plBell(float s) {
  float px = fwidth(s);
  float widen = sqrt(1.0 + px * px);
  return exp(-(s * s) / (widen * widen)) / widen;
}

float plHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float plNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(plHash(i), plHash(i + vec2(1.0, 0.0)), u.x),
    mix(plHash(i + vec2(0.0, 1.0)), plHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float plFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * plNoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}
`;
const edgeFlags = (edges) => new THREE.Vector4(edges.includes("top") ? 1 : 0, edges.includes("right") ? 1 : 0, edges.includes("bottom") ? 1 : 0, edges.includes("left") ? 1 : 0);
const GRAIN_CHUNK = `
uniform float uGrainAmount;
uniform float uGrainBanding;

/**
 * Fibre density, per world unit.
 *
 * Per WORLD UNIT and not per UV, which is the whole fix: the fibre in a sheet
 * is the stock's, and it does not get coarser because someone cut a bigger
 * piece or stretch oval because the piece is taller than it is wide.
 *
 * The number is carried over from when it was a UV frequency, so a sheet one
 * world unit wide is unchanged across its width. Its height is not, and that
 * is the point: a 1.4-tall sheet used to fit the same 240 cycles into a
 * longer span and its fibre ran visibly coarser the other way.
 */
const float PL_FIBRE = 240.0;

/**
 * The coarser structure underneath it — paper's tooth, the part that has a
 * SHAPE and not just a colour.
 *
 * Separate from the fibre, and much lower, for a reason worth writing down:
 * the relief is differentiated in screen space, and a field at the fibre's own
 * frequency is a few pixels per cycle at any sane viewing distance, so its
 * derivative is noise and the sheet would sparkle. The tooth is safely above
 * the sampling rate, and it is the scale at which paper actually catches a
 * raking light anyway.
 */
const float PL_TOOTH = 70.0;

/**
 * How far the tooth stands proud, in world units, at full grain.
 *
 * Real paper's surface relief is tens of microns. Against a sheet whose width
 * is one world unit — call it A4 — 0.00035 is about 70 microns, and at the
 * tooth's wavelength that is a surface tilting by four degrees or so. Enough
 * to break a specular highlight into paper, not enough to look pebbled.
 */
const float PL_TOOTH_RELIEF = 0.00035;

void plGrain(inout vec4 color, inout float rough) {
  vec2 local = plLocal();
  float fiber = plFbm(local * PL_FIBRE);
  float fleck = plNoise(local * (PL_FIBRE * 3.75));
  float g = mix(0.5, fiber * 0.75 + fleck * 0.25, uGrainAmount);
  color.rgb *= 0.92 + g * 0.16;
  rough = clamp(rough + (g - 0.5) * uGrainAmount * 0.35, 0.0, 1.0);
  // The tooth, handed to the lighting rather than drawn. A single octave: the
  // relief only needs the scale the eye reads as texture, and the fbm above
  // is already carrying everything finer as colour.
  plHeight += (plNoise(local * PL_TOOTH) - 0.5) * PL_TOOTH_RELIEF * uGrainAmount;
  // Thermal-printer banding: faint horizontal density stripes.
  if (uGrainBanding > 0.0) {
    float band = sin(vPaperUv.y * 700.0) * 0.5 + 0.5;
    color.rgb *= 1.0 - uGrainBanding * 0.05 * band;
  }
}
`;
const DECKLE_CHUNK = `
uniform vec4 uDeckleEdges; // top, right, bottom, left
uniform float uDeckleRoughness;

/** Gnaw frequency along a torn edge, per world unit — see {@link plLocal}. */
const float PL_DECKLE_GNAW = 26.0;

void plDeckle(inout vec4 color) {
  // Distance to each selected edge, gnawed by low-frequency noise.
  //
  // The depth is in world units, taken against the sheet's mean dimension.
  // Against the MEAN rather than each edge's own span, which is what UV
  // amounted to: one roughness used to bite a third deeper into the short
  // edges of a 1 x 1.4 sheet than the long ones, for no reason anybody chose.
  //
  // Still proportional to the sheet rather than absolute, which is a decision
  // and not an oversight. A real deckle is a fibre length and would be the
  // same depth on any size of sheet; roughness is a 0..1 knob someone types,
  // and an absolute one would vanish on a poster and swallow a stamp.
  float depth = (0.012 + uDeckleRoughness * 0.05) * (uSheetSize.x + uSheetSize.y) * 0.5;
  float tear = 1.0;
  float fiberBand = 0.0;
  vec4 dists = vec4(1.0 - vPaperUv.y, 1.0 - vPaperUv.x, vPaperUv.y, vPaperUv.x);
  vec4 alongs = vec4(vPaperUv.x, vPaperUv.y, vPaperUv.x, vPaperUv.y);
  vec4 distScale = vec4(uSheetSize.y, uSheetSize.x, uSheetSize.y, uSheetSize.x);
  vec4 alongScale = vec4(uSheetSize.x, uSheetSize.y, uSheetSize.x, uSheetSize.y);
  for (int e = 0; e < 4; e++) {
    if (uDeckleEdges[e] < 0.5) continue;
    float n = plFbm(vec2(alongs[e] * alongScale[e] * PL_DECKLE_GNAW, float(e) * 7.31)) - 0.5;
    float boundary = depth * (0.55 + n * 1.6);
    float d = dists[e] * distScale[e] - boundary;
    tear = min(tear, step(0.0, d));
    // Lightened fiber band just inside the tear.
    fiberBand = max(fiberBand, smoothstep(depth * 1.4, 0.0, d) * step(0.0, d));
  }
  color.a *= tear;
  color.rgb = mix(color.rgb, vec3(1.0), fiberBand * 0.35);
}
`;
const CREASE_CHUNK = `
uniform float uCreaseAngles[4];
uniform float uCreaseStrengths[4];
uniform float uCreaseOffsets[4];
uniform float uCreaseWidth;
uniform int uCreaseCount;

/**
 * Peak tilt of a crease's own facets, as a slope.
 *
 * A gaussian groove of amplitude A and width w reaches a maximum slope of
 * about 0.86 A/w, so an amplitude of 0.55 w peaks near 25 degrees — steep
 * enough that turning the sheet visibly flips the line from dark to bright,
 * shallow enough that it never reads as a fold in its own right. Held as a
 * SLOPE rather than a depth because that is the quantity the lighting
 * responds to, and the only one that stays honest when the width changes.
 */
const float PL_CREASE_TILT = 0.55;

/** How much grime a crease traps, at full strength. */
const float PL_CREASE_SOIL = 0.1;

void plCrease(inout vec4 color, inout float rough) {
  vec2 p = plLocal();
  for (int i = 0; i < 4; i++) {
    if (i >= uCreaseCount) break;
    vec2 dir = vec2(cos(uCreaseAngles[i]), sin(uCreaseAngles[i]));
    // The identical measurement the fold deformer displaces by: signed
    // distance across the line, in the sheet's own space. Shading and
    // geometry cannot place a crease differently when the number they place
    // it by is the same number.
    float s = (dot(p, dir) - uCreaseOffsets[i]) / uCreaseWidth;
    float strength = uCreaseStrengths[i];
    float bell = plBell(s);

    // The relief. This is the fine burnished line where the fibres broke, and
    // it is deliberately narrower than the hinge the fold deformer bends
    // over: the mesh carries the wide bend, the shader carries the crease
    // inside it, and the two add up instead of competing. Signed, so a
    // mountain stands proud and a valley cuts in — the same crease read from
    // the other side of the sheet is the other one.
    plHeight += strength * uCreaseWidth * PL_CREASE_TILT * bell;

    // What is left for the albedo once the lighting is doing the work: a
    // crease collects dirt and its broken fibres scatter wider. The grey band
    // and the painted-on sheen that used to live here were standing in for a
    // normal, and there is one now.
    float mark = bell * abs(strength);
    color.rgb *= 1.0 - mark * PL_CREASE_SOIL;
    rough = clamp(rough + mark * 0.3, 0.0, 1.0);
  }
}
`;
const PERFORATION_CHUNK = `
uniform vec4 uPerfEdges;   // top, right, bottom, left enabled
uniform vec4 uPerfTorn;    // 1 = ripped-through profile, 0 = clean punches
uniform float uPerfRadius; // world units
uniform float uPerfSpacing;

void plPerforation(inout vec4 color) {
  // Per-edge distance/along coordinates, converted from UV to world units so
  // hole size is stable across sheet dimensions.
  vec4 dists = vec4(1.0 - vPaperUv.y, 1.0 - vPaperUv.x, vPaperUv.y, vPaperUv.x);
  vec4 alongs = vec4(vPaperUv.x, vPaperUv.y, vPaperUv.x, vPaperUv.y);
  vec4 distScale = vec4(uSheetSize.y, uSheetSize.x, uSheetSize.y, uSheetSize.x);
  vec4 alongScale = vec4(uSheetSize.x, uSheetSize.y, uSheetSize.x, uSheetSize.y);
  float fiber = 0.0;
  for (int e = 0; e < 4; e++) {
    if (uPerfEdges[e] < 0.5) continue;
    float d = dists[e] * distScale[e];
    float a = alongs[e] * alongScale[e];
    // Signed distance along the edge to the nearest hole center.
    float cell = mod(a + uPerfSpacing * 0.5, uPerfSpacing) - uPerfSpacing * 0.5;
    if (uPerfTorn[e] < 0.5) {
      // Intact: clean semicircular punches on the edge line (alphaTest, not
      // blending — shadow correctness).
      if (length(vec2(cell, d)) < uPerfRadius) color.a = 0.0;
    } else {
      // Torn: ripped profile following the hole rhythm — alternating tabs and
      // notches, gnawed by noise, with a lightened fiber band along the tear.
      float rhythm = abs(sin(a / uPerfSpacing * 3.14159265));
      float n = plNoise(vec2(a * 40.0, float(e) * 7.31)) - 0.5;
      float cut = uPerfRadius * (0.35 + rhythm * 1.35 + n * 0.9);
      if (d < cut) color.a = 0.0;
      fiber = max(fiber, smoothstep(uPerfRadius * 2.4, 0.0, d - cut) * step(cut, d));
    }
  }
  color.rgb = mix(color.rgb, vec3(1.0), fiber * 0.4);
}
`;
/**
* What happened to the paper, read from the damage texture — the part both
* programs need: the fray and the cut.
*
* Written so that an untouched field is an exact identity — char 0, wet 0,
* presence 1 multiplies by one and mixes by zero — because attaching a field
* to a sheet before anything has burnt it must not change a single pixel.
*
* Presence is cut with `step`, not multiplied into alpha. Multiplying would
* put the edge of a hole wherever `opacity × presence` crosses the alpha test,
* which is presence 0.5 on an opaque stock and 0.81 on the 0.62-opacity one:
* the same burn would eat further into some papers than others.
*
* Shared with the shadow pass, which is why it holds only what CUTS: the
* depth program has no view position and no lighting, and a function in here
* that reached for either would stop it compiling. What a burn looks like is
* `DAMAGE_SHADE_CHUNK`, colour program only.
*/
const DAMAGE_CHUNK = `
uniform sampler2D uDamage;
uniform float uDamageDetail;
// (edgeWave mm, edgeBite mm, sparkle, charWidth mm) — see DamageLook.
uniform vec4 uLook3;

// The damage grid's texels sit ON the sheet — texel x at u = x / (N - 1), its
// corners on the sheet's corners, which is how the field paints and how the
// physics reads it. A texture puts texel x at (x + 0.5) / N. Sampled straight,
// the picture of a burn sat up to half a texel off the burn the paper feels.
vec2 plDamageUv(vec2 uv) {
  vec2 n = vec2(textureSize(uDamage, 0));
  // Texel space, on the field's convention: texel x at u = x / (N - 1).
  vec2 t = uv * (n - 1.0) + 0.5;
  // Quintic-smoothed texel coordinates.
  //
  // Bilinear filtering is continuous but its DERIVATIVE is not: the blend
  // weight is a straight line inside each texel and turns a corner at every
  // boundary. Magnify a 64 grid to fill a macro crop — one cell is 4.9 mm of
  // A4, about 58 px there — and those corners fall on a 58 px lattice, so
  // every ramp drawn from this field can crease along it.
  //
  // Also tried against the contour rings, and also not their cause (that was
  // the scorch fingers). Kept because it costs nothing and the crease is
  // real:
  // Bending the fractional part through a quintic (6t^5 - 15t^4 + 10t^3,
  // whose first and second derivatives vanish at both ends) makes the
  // interpolation C2 without a single extra tap: the hardware still does one
  // bilinear fetch, it is just asked for a smoothed position. The sample at a
  // texel's centre is unchanged, so the half-texel alignment this function
  // exists for still holds — and a field nothing has happened to reads 1
  // everywhere whatever the position, so the untouched-sheet identity is
  // untouched too.
  vec2 i = floor(t - 0.5) + 0.5;
  vec2 f = t - i;
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return (i + f) / n;
}

/**
 * The four channels here, frayed finer than the grid.
 *
 * One cell of the field is ~3.3 mm of A4, and a burnt edge is jagged at the
 * scale of a fibre (0.3–2 mm) — so the grid decides roughly WHERE and this
 * decides exactly where. Stretched along the fibre (the field's default grain
 * runs along u), so a tear follows the grain. Scaled by what is already
 * there, so pristine paper (char 0, presence 1) is untouched to the bit, and
 * skipped outright at detail 0: the zones still draw on every tier, only
 * without the finest octaves.
 */
/**
 * Where on the grid this fragment reads its damage — warped.
 *
 * A burnt hole is never a circle: paper burns unevenly, and its edge wobbles
 * in long waves with small bites in and out. The field is too coarse to hold
 * that, so the READ is displaced instead: two octaves of noise in the sheet's
 * own space, a long wave of up to ±6 mm and short bites of ±2 mm. Every zone —
 * the cut, the lip, the ember line, the char, the scorch — reads through the
 * same warp, so they all follow one uneven edge. Warping a field nothing has
 * happened to reads the same untouched value everywhere, so the identity
 * holds.
 */
vec2 plDamageWarpAt(vec2 paperUv) {
  vec2 p = (paperUv - 0.5) * uSheetSize;
  const float mm = 1.0 / 210.0;
  vec2 wave = vec2(plFbm(p * 26.0 + 3.1), plFbm(p * 26.0 + 17.7)) - 0.5;
  vec2 bite = vec2(plNoise(p * 95.0 + 5.3), plNoise(p * 95.0 + 41.9)) - 0.5;
  vec2 shift = (wave * 2.0 * uLook3.x + bite * 2.0 * uLook3.y) * mm;
  return plDamageUv(paperUv + shift / uSheetSize);
}

vec2 plDamageWarp() {
  return plDamageWarpAt(vPaperUv);
}

/** Presence softened over five taps — see \`plDamageRead\`. */
float plSoftPresence(vec2 uv) {
  vec2 texel = 0.75 / vec2(textureSize(uDamage, 0));
  return (2.0 * texture2D(uDamage, uv).a
    + texture2D(uDamage, uv + vec2(texel.x, 0.0)).a + texture2D(uDamage, uv - vec2(texel.x, 0.0)).a
    + texture2D(uDamage, uv + vec2(0.0, texel.y)).a + texture2D(uDamage, uv - vec2(0.0, texel.y)).a) / 6.0;
}

/** The fray and the fibre at a point of the sheet (local units), scaled by detail. */
vec2 plFray(vec2 p) {
  return vec2(
    (plFbm(vec2(p.x * 22.0, p.y * 48.0)) - 0.47) * uDamageDetail,
    (plNoise(vec2(p.x * 140.0, p.y * 420.0)) - 0.5) * uDamageDetail
  );
}

/**
 * The presence the cut is drawn from, at any point of the paper: warped,
 * softened and frayed exactly as \`plDamageRead\` does it for this fragment.
 */
float plDrawnPresenceAt(vec2 paperUv) {
  float a = plSoftPresence(plDamageWarpAt(paperUv));
  if (uDamageDetail > 0.0) {
    vec2 ff = plFray((paperUv - 0.5) * uSheetSize);
    a = clamp(a + (ff.x * 0.36 + ff.y * 0.05) * (1.0 - smoothstep(0.9, 1.0, a)), 0.0, 1.0);
  }
  return a;
}

// The softened presence before the fray, from the last \`plDamageRead\`: what
// the distance to the cut takes its slope from (see \`plDamage\`).
float plDamageSmooth;

vec4 plDamageRead() {
  vec2 uv = plDamageWarp();
  vec4 d = texture2D(uDamage, uv);
  // The cut runs on a SOFTENED presence. Paper burns through within a single
  // texel now, so the raw field is hard-edged and its half-presence contour
  // is the grid's own staircase — the fray below can only move a line within
  // the band it is given, and a one-texel band is not enough to hide a grid.
  // Five taps round the contour; an untouched field is 1 everywhere and
  // stays exactly 1.
  d.a = plSoftPresence(uv);
  plDamageSmooth = d.a;
  if (uDamageDetail > 0.0) {
    vec2 ff = plFray(plLocal());
    float fray = ff.x;
    float fibre = ff.y;
    float edge = 1.0 - smoothstep(0.9, 1.0, d.a);
    d.r = clamp(d.r + fray * 0.3 * smoothstep(0.0, 0.15, d.r), 0.0, 1.0);
    d.a = clamp(d.a + (fray * 0.36 + fibre * 0.05) * edge, 0.0, 1.0);
  }
  return d;
}

void plDamageCut(inout vec4 color, vec4 d) {
  // Missing paper: gone at half presence, on every stock alike.
  color.a *= step(0.5, d.a);
}
`;
/**
* What a burn LOOKS like: the zones of a real burnt edge, drawn
* per fragment from a grid that is coarser than every one of them.
*
* From the hole outward: void · ash lip · ember line · char · scorch · paper.
* The field says roughly where each is — presence is where the paper ends,
* char is how far burning has got — and this measures the rest in
* MILLIMETRES from the cut, off the presence gradient, so a 1 mm ember line
* is 1 mm at any zoom and on any size of sheet. A4 is one world unit across,
* which is what `PL_MM` is.
*
* - **Scorch** is albedo only, multiplied in so the ink under it darkens with
*   it, and PERMANENT: it reads char, which never recedes. A long slow ramp
*   through the sampled browns, then a steep jump to clean paper in its last
*   stretch — an even blur is half of what made the first version read as a
*   gradient. It reaches further ABOVE the burn than below, because hot gas
*   rises and cooks the paper over it: world up is worked out here, in
*   the sheet's own UV, from the surface's screen derivatives.
* - **Char** is not black: near-black in a crack network of 1–4 mm cells, a
*   dark grey body, a brown undertone toward the scorch, and plates tilted so
*   a grazing light catches them. The ink under it is gone.
* - **The ash lip** is pale, matte, lifted toward the viewer — it is what
*   makes a hole read as a hole on a black stage, by catching light.
* - **The ember line** is the only thing on the sheet that emits. It sits
*   between the ash lip and the char, 0.3–1 mm wide, held crisp in screen
*   space, broken into beads that flicker and crawl on the burn's own clock
*   and cool down the blackbody ramp as the heat under them goes. Written to
*   `plDamageLight` in HDR — past paper white, for `FxPost` to bloom — and
*   added after transmission, which owns `csm_Emissive`.
*
* Heat paints nothing anywhere else. The wide glow this chunk once drew over
* unburnt paper was the first fire's failure: red added to white is pink.
*/
const DAMAGE_SHADE_CHUNK = `
uniform float uDamageTime;
// How far each texel is from the cut, as a fraction of PL_CUT_REACH — see cutDistance.
uniform sampler2D uDamageEdge;
// The look, packed — see DamageLook for what each number means.
uniform vec4 uLook0; // emberWidth mm, emberIntensity, emberCoverage, emberFlicker
uniform vec4 uLook1; // emberGlow, lipWidth mm, lipBrightness, charWarmth
uniform vec4 uLook2; // charCracks, scorchReach mm, scorchDarkness, fingers
/** The light the burn gives off from the sheet itself: the ember line, and nothing else. */
vec3 plDamageLight;

// World units per millimetre: a default sheet is one unit across, and A4 is 210 mm.
const float PL_MM = 1.0 / 210.0;
// How far out a burnt edge's zones can be measured from the cut, mm: past
// the widest lip, ember line, char and scorch the look allows by default.
// The same number cutDistance encodes with, so the two cannot drift.
const float PL_CUT_REACH = ${16 .toFixed(1)};

vec3 plLinear(vec3 srgb) {
  return pow(srgb, vec3(2.2));
}

/**
 * World up, as a direction in the sheet's UV, from how this fragment's UV and
 * view position change across the screen. Must be called in uniform control
 * flow — it is all derivatives.
 */
vec2 plUpUv() {
  vec3 dpx = dFdx(-vViewPosition);
  vec3 dpy = dFdy(-vViewPosition);
  vec2 dux = dFdx(vPaperUv);
  vec2 duy = dFdy(vPaperUv);
  float det = dux.x * duy.y - dux.y * duy.x;
  if (abs(det) < 1e-14) return vec2(0.0, 1.0);
  vec3 dPdu = (dpx * duy.y - dpy * dux.y) / det;
  vec3 dPdv = (dpy * dux.x - dpx * duy.x) / det;
  vec3 up = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec2 g = vec2(dot(up, dPdu) / max(dot(dPdu, dPdu), 1e-12), dot(up, dPdv) / max(dot(dPdv, dPdv), 1e-12));
  float l = length(g);
  return l > 1e-6 ? g / l : vec2(0.0, 1.0);
}

/** F1 and F2 of a cell noise — the crack network in char. */
vec2 plVoronoi(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y));
      vec2 r = o + vec2(plHash(i + o), plHash(i + o + 17.31)) - f;
      float dd = dot(r, r);
      if (dd < f1) {
        f2 = f1;
        f1 = dd;
      } else if (dd < f2) {
        f2 = dd;
      }
    }
  }
  return sqrt(vec2(f1, f2));
}

/** The scorch ramp, sampled off Scorch.png and Hero.png, as a tint over paper. 0 is the leading edge. */
vec3 plScorchTint(float t) {
  vec3 paper = plLinear(vec3(0.90, 0.885, 0.855));
  vec3 c0 = plLinear(vec3(0.843, 0.741, 0.569)); // #D7BD91
  vec3 c1 = plLinear(vec3(0.745, 0.514, 0.263)); // #BE8343
  vec3 c2 = plLinear(vec3(0.631, 0.384, 0.180)); // #A1622E
  vec3 c3 = plLinear(vec3(0.541, 0.310, 0.141)); // #8A4F24
  vec3 c4 = plLinear(vec3(0.471, 0.275, 0.149)); // #784626
  vec3 c5 = plLinear(vec3(0.380, 0.216, 0.133)); // #613722
  // The dark end hands over to the char's black: a nearly neutral umber, not
  // the saturated brown (#4F3323) it used to stop at. Beside black char that
  // brown showed through wherever the band thinned, and turned the black
  // brown — measured, the cold char's saturation went from 0.43 to 0.11 with
  // the scorch's darkening switched off.
  vec3 c6 = plLinear(vec3(0.169, 0.133, 0.110)); // #2B221C
  float s = clamp(t, 0.0, 1.0) * 6.0;
  // Each stop is blended with a SMOOTH step, not a linear one.
  //
  // Seven colours joined by six straight segments is a ramp with a corner at
  // every joint: the colour is continuous there but its rate of change is
  // not, and the eye reads a discontinuous gradient as a faint line (Mach
  // banding). smoothstep's derivative is zero at both ends of a segment, so
  // consecutive segments meet with matching slope and there is no corner.
  //
  // Cheap insurance, not a bug fix — this was tried first against the macro
  // crops' contour rings and did NOT remove them; the cause turned out to be
  // the scorch fingers below, sampled in a frame that follows the contours.
  float k = smoothstep(0.0, 1.0, clamp(s, 0.0, 1.0));
  vec3 c = mix(c0, c1, k);
  c = mix(c, c2, smoothstep(0.0, 1.0, clamp(s - 1.0, 0.0, 1.0)));
  c = mix(c, c3, smoothstep(0.0, 1.0, clamp(s - 2.0, 0.0, 1.0)));
  c = mix(c, c4, smoothstep(0.0, 1.0, clamp(s - 3.0, 0.0, 1.0)));
  c = mix(c, c5, smoothstep(0.0, 1.0, clamp(s - 4.0, 0.0, 1.0)));
  c = mix(c, c6, smoothstep(0.0, 1.0, clamp(s - 5.0, 0.0, 1.0)));
  return min(c / paper, vec3(1.0));
}

/** The ember ramp: off → #870E03 → #A12108 → #F77E14 → #FEFBE0, hottest last. */
vec3 plEmberRamp(float t) {
  vec3 c0 = plLinear(vec3(0.529, 0.055, 0.012));
  vec3 c1 = plLinear(vec3(0.631, 0.129, 0.031));
  vec3 c2 = plLinear(vec3(0.969, 0.494, 0.078));
  vec3 c3 = plLinear(vec3(0.996, 0.984, 0.878));
  vec3 c = mix(c0, c1, smoothstep(0.0, 0.3, t));
  c = mix(c, c2, smoothstep(0.3, 0.7, t));
  return mix(c, c3, smoothstep(0.75, 1.0, t));
}

void plDamage(inout vec4 color, inout float roughness) {
  plDamageLight = vec3(0.0);
  vec4 d = plDamageRead();
  vec2 uv = plDamageWarp();
  vec2 texel = 1.0 / vec2(textureSize(uDamage, 0));

  // Everything measured off screen derivatives, up front: derivatives are
  // undefined past a branch that only some fragments of a quad take.
  vec2 upUv = plUpUv();
  vec4 e = texture2D(uDamage, uv + vec2(texel.x, 0.0));
  vec4 w = texture2D(uDamage, uv - vec2(texel.x, 0.0));
  vec4 n = texture2D(uDamage, uv + vec2(0.0, texel.y));
  vec4 s = texture2D(uDamage, uv - vec2(0.0, texel.y));
  // Per world unit: one texel step is 1 / (N - 1) of the sheet.
  vec2 perWorld = (vec2(textureSize(uDamage, 0)) - 1.0) / uSheetSize;
  vec2 gradP = vec2(e.a - w.a, n.a - s.a) * 0.5 * perWorld;
  vec2 gradC = vec2(e.r - w.r, n.r - s.r) * 0.5 * perWorld;
  // Scorch reaches ahead of the char, and further UP than anywhere else:
  // the char a centimetre below this point, and the char a few millimetres
  // around it, each lent to the scorch at a discount.
  vec2 mmUv = vec2(PL_MM) / uSheetSize;
  float charBelow = max(texture2D(uDamage, uv - upUv * uLook2.y * mmUv).r, texture2D(uDamage, uv - upUv * 0.5 * uLook2.y * mmUv).r);
  // A ring of eight, averaged: four diagonal maxima drew the grid back in as
  // squares wherever the scorch was magnified.
  float charWide = 0.0;
  for (int k = 0; k < 8; k++) {
    float a = float(k) * 0.7853982;
    charWide += texture2D(uDamage, uv + vec2(cos(a), sin(a)) * 7.0 * mmUv).r;
  }
  charWide /= 8.0;
  // ── The cut, measured ───────────────────────────────────────────────────
  // How far this point is from the cut, in millimetres, out to PL_CUT_REACH —
  // the one measure every zone of a burnt edge is laid out on: the ash lip,
  // the ember line, the char and the scorch (Ember_line annotated). Worked
  // out on the CPU once per change of the field (cutDistance), where a speck
  // of burnt-through paper can be told from a cut: measured here per pixel,
  // every speck near the rim grew its own lip, char and scorch, and the bands
  // came apart into blotches.
  //
  // Burnt AWAY, not charred: the black and the lip belong to paper beside a
  // cut, so a burn toasts before it blackens.
  //
  // Read through the same warp as the cut, so the zones follow the edge that
  // is drawn. Bilinear between a gone texel and the paper beside it, the
  // drawn edge reads half a texel, which comes back off.
  vec2 edgeTexel = 1.0 / vec2(textureSize(uDamageEdge, 0));
  vec2 edgeWorld = uSheetSize / (vec2(textureSize(uDamageEdge, 0)) - 1.0);
  float edgeRaw = texture2D(uDamageEdge, uv).r;
  float edgeHalf = 0.5 * min(edgeWorld.x, edgeWorld.y) / PL_MM;
  float xCut = max(edgeRaw * PL_CUT_REACH - edgeHalf, 0.0);
  // A pixel or so of antialiasing, measured on the same measure.
  float aa = clamp(fwidth(xCut), 0.05, 1.0);
  // Which way the cut lies, from how the distance falls — and along the edge,
  // across that. In the sheet's own space, so noise laid along it follows the
  // rim wherever the rim goes.
  vec2 toward = -vec2(
    (texture2D(uDamageEdge, uv + vec2(edgeTexel.x, 0.0)).r - texture2D(uDamageEdge, uv - vec2(edgeTexel.x, 0.0)).r) / edgeWorld.x,
    (texture2D(uDamageEdge, uv + vec2(0.0, edgeTexel.y)).r - texture2D(uDamageEdge, uv - vec2(0.0, edgeTexel.y)).r) / edgeWorld.y
  );
  vec2 tangentR = length(toward) > 1e-4 ? normalize(vec2(-toward.y, toward.x)) : vec2(1.0, 0.0);
  // Paper with a cut within reach, eased out toward the reach.
  float cutZone = 1.0 - smoothstep(PL_CUT_REACH - 2.0, PL_CUT_REACH - 0.5, xCut);

  // An untouched texel is left exactly as it was — the identity the whole
  // seam is built on. Nothing here has happened to this paper.
  if (d.r <= 0.0 && d.g <= 0.0 && d.a >= 1.0 && charBelow <= 0.0 && charWide <= 0.0 && edgeRaw >= 1.0 && e.a >= 1.0 && w.a >= 1.0 && n.a >= 1.0 && s.a >= 1.0) {
    return;
  }

  vec2 p = plLocal();

  // The zones, out from the cut: the ash lip, the ember line on its outer
  // edge, the char, then the scorch — each as wide as the look says, and
  // uneven along the rim so none of them is a ribbon. The lip's unevenness
  // stays inside the zone the ember gate allows it (lip plus bead).
  float lipEdge = uLook1.y * mix(0.7, 1.1, plFbm(vec2(dot(p, tangentR) / (5.0 * PL_MM), 1.7)));
  float charEnd = lipEdge + uLook0.x + uLook3.w * mix(0.8, 1.2, plFbm(vec2(dot(p, tangentR) / (7.0 * PL_MM), 4.3)));
  // Further above the burn than below it — hot gas rises and cooks the paper
  // over it — out to the scorch's full reach straight up, and about
  // half of it below and beside.
  vec2 upMm = normalize(upUv * uSheetSize);
  float above = length(toward) > 1e-3 ? max(0.0, dot(-normalize(toward), upMm)) : 0.0;
  float scorchEnd = charEnd + uLook2.y * mix(0.45, 1.0, above)
    + (plFbm(vec2(dot(p, tangentR) / (4.0 * PL_MM), 3.1)) - 0.5) * uLook2.w * 2.5;

  // Wet paper is darker and smoother: water fills the gaps between fibres
  // that scatter light, which is both effects from one cause.
  color.rgb *= 1.0 - 0.38 * d.g;
  roughness *= 1.0 - 0.45 * d.g;

  // ── Scorch ──────────────────────────────────────────────────────────────
  // Fingers: irregular teeth ALONG the scorch front, plus the grain's own
  // streaks. Measured along the front's tangent so they point outward.
  vec2 tangentC = length(gradC) > 1e-4 ? normalize(vec2(-gradC.y, gradC.x)) : vec2(1.0, 0.0);
  float along = dot(p, tangentC) / (4.0 * PL_MM);
  // Only where there really IS a front.
  //
  // This noise is sampled in a frame built from the char gradient, so that
  // its teeth run across the front wherever the front happens to point. That
  // works at the front and is meaningless behind it: a few millimetres into
  // the char the gradient is almost flat, its direction is whatever the
  // eight-bit field rounded to, and the frame turns with position — which
  // makes the noise a function OF THE CONTOURS rather than of the sheet. It
  // drew closed loops following the edge, nested a cell apart: the
  // "concentric contour lines, like a topographic map or tree rings" the
  // review found at macro range and left unexplained. Turning this one term
  // off removes them completely and changes nothing else.
  //
  // Measured on the scripted burn's peak: the gradient runs to about 19 at
  // the front and under 1 a few millimetres behind it.
  float frontness = smoothstep(1.0, 6.0, length(gradC));
  float fingers = (plFbm(vec2(along, dot(p, vec2(tangentC.y, -tangentC.x)) / (12.0 * PL_MM))) - 0.5) * 0.28 * frontness
    + (plFbm(vec2(p.x * 9.0, p.y * 30.0)) - 0.5) * 0.08;
  fingers *= uLook2.w;
  // Fingers on the borrowed scorch too, so the outer edge is irregular
  // teeth rather than a smooth offset of the char.
  float reach = 0.75 + fingers * 4.0;
  // The scorch reads a softened char — its own texel and the four around it
  // — so a bilinear 64² field magnified shows no contours or corners. The
  // char zone keeps the sharp one: its edge is meant to be crisp.
  float soft = (2.0 * d.r + e.r + w.r + n.r + s.r) / 6.0;
  float self_ = clamp(mix(d.r, soft, 0.65) + fingers * smoothstep(0.0, 0.08, d.r), 0.0, 1.0);
  float c = 1.0 - (1.0 - self_) * (1.0 - clamp(0.62 * charBelow * reach, 0.0, 1.0)) * (1.0 - clamp(0.4 * charWide * reach, 0.0, 1.0));
  // Fibre-scale grain in the scorch, so a smooth field magnified never shows
  // its contours — real scorch is fibrous (Scorch.png), not banded.
  c = clamp(c + ((plNoise(p * 300.0) - 0.5) * 0.07 + (plNoise(p * 90.0) - 0.5) * 0.06) * smoothstep(0.0, 0.1, c), 0.0, 1.0);
  // A dither of about one and a half of the damage texture's own levels.
  //
  // The field arrives as eight bits a channel, so char comes in steps of
  // 1/255 — and the leading edge below spans 0.03 of it, which is seven and a
  // half steps. The fibre grain above would have hidden them, but it is
  // multiplied by smoothstep(0, 0.1, c), which is approximately zero exactly
  // where the leading edge lives. This is not: it applies everywhere, and
  // being finer than a level it can only ever move a value into the
  // neighbouring one.
  c = clamp(c + (plNoise(p * 900.0) - 0.5) * (1.5 / 255.0), 0.0, 1.0);
  // The colour INSIDE the scorch reads a smoothed c: the same char and the
  // same reaches, without the fingers. The fingers belong to the front's
  // silhouette (lead, below); carried into the ramp as well, a strong fingers
  // setting swung the scorch between tan and near-black umber a few
  // millimetres apart — a leopard print, not a toast.
  float cSmooth = 1.0 - (1.0 - clamp(mix(d.r, soft, 0.65), 0.0, 1.0)) * (1.0 - clamp(0.62 * charBelow * 0.75, 0.0, 1.0)) * (1.0 - clamp(0.4 * charWide * 0.75, 0.0, 1.0));
  cSmooth = clamp(cSmooth + ((plNoise(p * 300.0) - 0.5) * 0.05 + (plNoise(p * 90.0) - 0.5) * 0.04) * smoothstep(0.0, 0.1, cSmooth), 0.0, 1.0);
  // A steep leading edge — paper to straw in a sliver — then the long ramp.
  // The front's teeth from the noisy c; filled in behind them from the smooth
  // one, so a dip in the noise cannot open a patch of clean paper inside it.
  float lead = max(smoothstep(0.02, 0.05, c), smoothstep(0.1, 0.2, cSmooth));
  // The browns are done by 0.45, where the char's umber hand-over takes them:
  // the ramp used to run on to 0.7, over the char, and most of what read as
  // "char" was this ramp's darkest brown.
  float ramp = smoothstep(0.05, 0.45, cSmooth);
  // That toast is for paper with no cut near it — the first stage of a burn,
  // before anything has gone through.
  color.rgb *= mix(vec3(1.0), pow(plScorchTint(ramp), vec3(uLook2.z)), lead * (1.0 - cutZone));
  // Round a cut, the scorch is a band of its own: dark, only a little lighter
  // than the char it leads from, a shade warmer toward its outer edge, then a
  // steep leading edge into clean paper (Ember_line annotated, zone 5: "steep
  // leading edge · albedo only"). A black band beside a pale tan one was the
  // contrast that read as wrong.
  float scorchT = smoothstep(charEnd, scorchEnd, xCut);
  vec3 scorchTint = mix(plLinear(vec3(0.24, 0.17, 0.12)), plLinear(vec3(0.42, 0.28, 0.17)), scorchT) / plLinear(vec3(0.90, 0.885, 0.855));
  float scorchZone = (1.0 - smoothstep(scorchEnd - 0.35, scorchEnd + 0.35, xCut)) * cutZone;
  color.rgb *= mix(vec3(1.0), pow(min(scorchTint, vec3(1.0)), vec3(uLook2.z)), scorchZone);

  // ── Char ────────────────────────────────────────────────────────────────
  // A wide, smooth hand-over from scorch to char — the gradient is the point.
  // From 0.3: the field carries char in about one texel beside the cut, so
  // past a couple of millimetres c is mostly the scorch borrowed from below,
  // and a zone that began at 0.5 was hardly ever char at all.
  // Away from a cut, c only makes char where it is really high: at 0.3–0.6
  // the finger noise pushed it across the line all through the scorch, and
  // every crossing was a black island in the orange — a leopard print.
  // Round a cut, the band from the lip out to charEnd; away from one, only
  // where the toast has gone all the way to char.
  float charBand = (1.0 - smoothstep(charEnd - 0.5, charEnd + 0.5, xCut)) * cutZone;
  float charZone = max(smoothstep(0.6, 0.85, cSmooth) * (1.0 - cutZone), charBand);
  vec2 cells = plVoronoi(p / (3.6 * PL_MM));
  // Sparse: a real crack network is broken, not a tiled floor — most cell
  // borders never split.
  float crack = (1.0 - smoothstep(0.008, 0.03, cells.y - cells.x)) * smoothstep(0.45, 0.65, plNoise(p / (7.0 * PL_MM)));
  float plate = plHash(floor(p / (3.6 * PL_MM)) + 3.7);
  // Black. Real char is a near-neutral black — (22, 20, 18) on the cold
  // macro references, about 11% of the paper's value. The warm brown this
  // used to be was Hero.png's char LIT BY ITS FLAMES, painted into the paper,
  // which is why ours stayed orange on a frame with no fire in it. Warmth on
  // char comes from the fire's light now, and goes when the fire does.
  // charWarmth adds only a trace of brown to the black, and a warmer umber
  // where the char hands over to the scorch.
  vec3 body = mix(plLinear(vec3(0.086, 0.078, 0.071)), plLinear(vec3(0.11, 0.08, 0.06)), uLook1.w);
  vec3 under = mix(plLinear(vec3(0.20, 0.15, 0.11)), plLinear(vec3(0.28, 0.16, 0.08)), uLook1.w);
  vec3 cracks = plLinear(vec3(0.039, 0.024, 0.016));    // #0A0604
  // Black through the band; the umber only in its outer millimetre.
  float toUnder = mix(1.0 - smoothstep(0.45, 0.8, cSmooth), smoothstep(charEnd - 1.2, charEnd + 0.3, xCut), cutZone);
  vec3 charColor = mix(body, under, toUnder);
  // Mottled at the plate scale and finer, and darker than the sampled body
  // under a bright key — the reference's char reads near black in the frame.
  charColor *= (0.75 + 0.35 * plate) * (0.8 + 0.4 * plNoise(p * 260.0));
  charColor = mix(charColor, cracks, crack * uLook2.x);
  color.rgb = mix(color.rgb, charColor, charZone);
  roughness = mix(roughness, 0.6, charZone);
  // Blistered, and each plate tilted its own way, so a raking light breaks
  // the char into plates rather than lighting it as one sheet of black.
  plHeight += charZone * ((plNoise(p * 380.0) - 0.5) * 0.00008 + (plate - 0.5) * 0.00018 - crack * 0.00016);

  // ── Ash lip ─────────────────────────────────────────────────────────────
  // A crust as wide as the char band, from the cut to lipEdge — the pale
  // thing that makes a hole read as a hole on a black stage (Ember_line
  // annotated, zone 2). It used to be held to about a millimetre, which at a
  // reading distance is a hairline tracing the edge, not ash.
  //
  // Broken, not a hem: ash flakes off a cooling edge in pieces, so the lip
  // comes and goes along the rim and wanders in width. Mostly there, though —
  // it has to be seen.
  float lipAlong = dot(p, tangentR) / (3.2 * PL_MM);
  float lipBreak = smoothstep(0.1, 0.3, plFbm(vec2(lipAlong, 0.9)));
  float lip = (1.0 - smoothstep(lipEdge - aa, lipEdge + aa, xCut)) * cutZone * lipBreak;
  // Pale: the reference's #A49E9D up to a near-white grey, so it reads white
  // beside the char. Still matte and still dimmer than the paper.
  vec3 ash = plLinear(mix(vec3(0.643, 0.620, 0.616), vec3(0.84, 0.82, 0.81), plNoise(p * 520.0) * 0.6 + plNoise(p * 90.0) * 0.4)) * uLook1.z;
  color.rgb = mix(color.rgb, ash, lip);
  roughness = mix(roughness, 0.99, lip);
  // And the crust the ragged edge is made of. The cut is frayed at fibre
  // scale, and the fray opened specks of void all through the first few
  // millimetres — exactly where the lip lies — so at a reading distance the
  // lip was grey specks in black. Paper inside the fray's band is kept, as
  // ash, instead of cut away: the lip overhangs the hole a little, broken
  // where the lip is broken, the way the reference's crust does.
  float crust = lipBreak * cutZone * smoothstep(0.18, 0.3, d.a) * (1.0 - step(0.5, d.a));
  color.rgb = mix(color.rgb, ash, crust);
  roughness = mix(roughness, 0.99, crust);
  // Raised, and crumbly rather than rounded: a smooth ridge round the hole is
  // a cylinder, and a cylinder under a key light has a specular line down it
  // however rough it is — the neon tube this once was.
  plHeight += lip * (0.55 + 0.45 * plNoise(p * 700.0)) * 0.00016;

  // ── The ember line ──────────────────────────────────────────────────────
  // Beads along the cut: position along the edge, crawling on the burn's
  // clock, with a flicker of their own. Only where it is hot — and as the
  // heat goes the threshold rises, so the line breaks into fewer, dimmer
  // beads and they go out one by one.
  float s1 = dot(p, tangentR) / (2.4 * PL_MM) - uDamageTime * 0.55 * uLook0.w;
  float bead = plNoise(vec2(s1, 0.37)) * 0.7 + plNoise(vec2(s1 * 2.3, 5.1)) * 0.3;
  float flicker = 0.62 + 0.38 * plNoise(vec2(floor(s1) * 7.13, uDamageTime * 9.0 * uLook0.w));
  // Down to a smoulder's last flicker: a spent edge keeps a little heat in
  // the texture (\`Afterglow\`), and a bead should glow dim red on it rather
  // than vanish while the edge still has something to give.
  // Heat softened like the cut (its texel and the four around it), so the
  // beads and the crimson glow follow the burn rather than the grid's cells.
  float heatSoft = (2.0 * d.b + e.b + w.b + n.b + s.b) / 6.0;
  float hot = smoothstep(0.012, 0.55, heatSoft);
  // Coverage slides the threshold: more of the edge lit, or less.
  float shift = (uLook0.z - 0.5) * 0.5;
  float lit = smoothstep(mix(0.82, 0.45, hot) - shift, mix(0.9, 0.58, hot) - shift, bead);
  // Each bead tapers at its ends — a bead, not a dash cut from a strip.
  float width = max(mix(0.4, max(uLook0.x, 0.41), plNoise(vec2(s1 * 0.7, 9.0))) * (0.35 + 0.65 * lit), 1.4 * aa);
  // On the lip's outer edge, between the ash and the char.
  float band = smoothstep(lipEdge - aa, lipEdge + aa, xCut) * (1.0 - smoothstep(lipEdge + width - aa, lipEdge + width + aa, xCut)) * cutZone;
  // Mostly orange: a bead is red at its ends and yellow-white only at its
  // hottest core, which is what Ember_line.png shows. Mapped low and pushed
  // high by a power, so white is the exception rather than the line.
  // Orange through, yellow-white at the hottest cores. Dim red alone reads
  // salmon once the curve desaturates it, so the ramp starts at orange and
  // only the cooling (low heat) falls back into red.
  float t = hot * flicker * (0.45 + 0.55 * lit);
  color.rgb = mix(color.rgb, plLinear(vec3(0.12, 0.04, 0.02)), band * lit);
  // Saturated orange at orange brightness; only the hottest cores are pushed
  // high enough for the curve to roll them to white.
  plDamageLight = plEmberRamp(t) * mix(0.8, 6.0, t * t * t * t) * band * lit * hot * uLook0.y;

  // The rest of a real burning edge (Ember_line.png): a dim crimson glow in
  // the char beside the beads — patches of it, drifting — and specks of
  // glowing fibre that come and go. Both stay under the bloom threshold, so
  // they read as heat in the char rather than as light; both only where the
  // edge is hot, and inside the zone the beads are held to — the lip plus
  // the widest bead, measured from the cut — so the glow never reaches out
  // over paper the gate says heat must not light.
  float zoneEnd = lipEdge + uLook0.x;
  float seam = smoothstep(lipEdge - aa, lipEdge + aa, xCut) * (1.0 - smoothstep(zoneEnd - 0.6, zoneEnd, xCut)) * cutZone;
  float patch_ = smoothstep(0.35, 0.72, plFbm(p / (4.0 * PL_MM) + vec2(uDamageTime * 0.15 * uLook0.w, 0.0)));
  plDamageLight += vec3(0.55, 0.06, 0.01) * seam * patch_ * hot * uLook1.x;
  float speck = step(0.985, plHash(floor(p / (0.35 * PL_MM)) + floor(uDamageTime * 8.0 * uLook0.w)));
  plDamageLight += plEmberRamp(0.9) * 1.6 * speck * seam * hot * uLook3.z;

  // The crust stays, however the fray cut it.
  d.a = mix(d.a, max(d.a, 0.5), step(0.5, crust));
  plDamageCut(color, d);
}
`;
/**
* The sheet-space half of `HELPERS`, for the shadow pass.
*
* `HELPERS` is written for the colour program, and part of it cannot compile
* anywhere else: `plPerturb` reads `vViewPosition`, which a depth material
* does not have — and GLSL compiles a function whether or not anything calls
* it. So the depth program gets everything the CUTTING chunks need (the UV
* varying, the sheet size, `plLocal`, the noise) and none of the lighting.
*
* Carved out of the one string at load time rather than written twice, so the
* two can never drift, and so the colour program stays byte-for-byte what it
* was. If an anchor below ever moves, this throws on import rather than
* compiling a shadow program that silently differs.
*/
function carveDepthHelpers(helpers) {
	const darken = "uniform float uBackDarken;\n";
	const relief = helpers.indexOf("/**\n * The paper's relief");
	const bell = helpers.lastIndexOf("/**", helpers.indexOf("float plBell("));
	if (!helpers.includes(darken) || relief < 0 || bell <= relief) throw new Error("compose: HELPERS changed shape — update carveDepthHelpers");
	return (helpers.slice(0, relief) + helpers.slice(bell)).replace(darken, "");
}
/** Exported for its test, which pins what the shadow pass can and cannot see. */
const DEPTH_HELPERS = carveDepthHelpers(HELPERS);
const DEPTH_VERTEX = `
varying vec2 vPaperUv;
void main() {
  vPaperUv = uv;
}
`;
const AGING_CHUNK = `
uniform float uAgingAmount;

void plAging(inout vec4 color) {
  // Yellowing deepens toward the edges, like light exposure.
  float edge = max(abs(vPaperUv.x - 0.5), abs(vPaperUv.y - 0.5)) * 2.0;
  vec3 yellowed = color.rgb * vec3(1.0, 0.94, 0.78);
  color.rgb = mix(color.rgb, yellowed, uAgingAmount * (0.45 + edge * 0.55));
  // Foxing: sparse rusty blotches.
  float fox = plFbm(vPaperUv * 14.0 + 3.7);
  float spots = smoothstep(0.62, 0.78, fox) * uAgingAmount;
  color.rgb = mix(color.rgb, vec3(0.62, 0.45, 0.26), spots * 0.5);
}
`;
/**
* Compose the enabled effects into one program. The shader owns the base
* color entirely: the FRONT face samples the content texture, the BACK face
* renders the stock (or content.back) with an optional reversed show-through
* ghost — a single DoubleSide map would mirror the front content onto the
* back, which real paper doesn't do.
*/
function composeSurface(surface, stock, thickness, maps = {
	hasFrontMap: false,
	hasBackMap: false
}, sheet = {
	width: 1,
	height: 1.4
}, lighting = "studio", creases = resolveCreases(surface, [], sheet)) {
	const grain = surface.grain ?? stock.defaultSurface.grain;
	const aging = surface.aging ?? stock.defaultSurface.aging;
	const deckle = surface.deckle;
	const perforation = surface.perforation;
	const banding = stock.banding;
	const showThrough = stock.adhesive ? 0 : surface.showThrough ?? stock.showThrough;
	const chunks = [];
	const calls = [];
	const uniforms = {
		uBackDarken: { value: stock.adhesive ? 1 : 1 - Math.min(.45, .12 + thickness * .9) * stock.opacity },
		uStockColor: { value: new THREE.Color(stock.color) },
		uSheetSize: { value: new THREE.Vector2(sheet.width, sheet.height) },
		uOpacity: { value: stock.opacity },
		uShowThrough: { value: showThrough },
		...translucencyUniforms(surface.translucency ?? stock.translucency, lighting)
	};
	if (maps.hasFrontMap) uniforms.uFrontMap = { value: null };
	const dieCut = Boolean(maps.dieCut && maps.hasFrontMap);
	const press = maps.press ?? null;
	if (dieCut) {
		chunks.push(DIECUT_FN);
		calls.push("plDieCut(csm_DiffuseColor);");
	}
	if (press) {
		chunks.push(PRESS_CHUNK);
		calls.push("plPress();");
		uniforms.uPress = { value: press.amount };
		uniforms.uPoreScale = { value: press.scale };
		uniforms.uPoreDepth = { value: press.depth };
	}
	if (maps.hasBackMap) uniforms.uBackMap = { value: null };
	if (grain !== void 0 || banding > 0) {
		chunks.push(GRAIN_CHUNK);
		calls.push("plGrain(csm_DiffuseColor, csm_Roughness);");
		uniforms.uGrainAmount = { value: grain ?? 0 };
		uniforms.uGrainBanding = { value: banding };
	}
	if (deckle) {
		chunks.push(DECKLE_CHUNK);
		calls.push("plDeckle(csm_DiffuseColor);");
		uniforms.uDeckleEdges = { value: edgeFlags(deckle.edges) };
		uniforms.uDeckleRoughness = { value: deckle.roughness };
	}
	if (perforation) {
		const edges = perforation.edges === "all" ? [...paperEdges] : perforation.edges;
		chunks.push(PERFORATION_CHUNK);
		calls.push("plPerforation(csm_DiffuseColor);");
		uniforms.uPerfEdges = { value: edgeFlags(edges) };
		uniforms.uPerfTorn = { value: new THREE.Vector4(...paperEdges.map((e) => edges.includes(e) && perforation.state[e] === "torn" ? 1 : 0)) };
		uniforms.uPerfRadius = { value: perforation.holeRadius };
		uniforms.uPerfSpacing = { value: perforation.spacing };
	}
	if (creases.length > 0) {
		chunks.push(CREASE_CHUNK);
		calls.push("plCrease(csm_DiffuseColor, csm_Roughness);");
		uniforms.uCreaseAngles = { value: pad(creases.map((c) => c.angle * Math.PI / 180)) };
		uniforms.uCreaseStrengths = { value: pad(creases.map((c) => c.strength)) };
		uniforms.uCreaseOffsets = { value: pad(creases.map((c) => c.offset)) };
		uniforms.uCreaseWidth = { value: CREASE_RADIUS * SHADED_CREASE };
		uniforms.uCreaseCount = { value: Math.min(creases.length, 4) };
	}
	if (aging !== void 0) {
		chunks.push(AGING_CHUNK);
		calls.push("plAging(csm_DiffuseColor);");
		uniforms.uAgingAmount = { value: aging };
	}
	if (maps.hasDamage) {
		chunks.push(DAMAGE_CHUNK, DAMAGE_SHADE_CHUNK);
		calls.push("plDamage(csm_DiffuseColor, csm_Roughness);");
		uniforms.uDamage = { value: null };
		uniforms.uDamageEdge = { value: null };
		uniforms.uDamageDetail = { value: 1 };
		uniforms.uDamageTime = { value: 0 };
		const look = DAMAGE_LOOK_DEFAULTS;
		uniforms.uLook0 = { value: new THREE.Vector4(look.emberWidth, look.emberIntensity, look.emberCoverage, look.emberFlicker) };
		uniforms.uLook1 = { value: new THREE.Vector4(look.emberGlow, look.lipWidth, look.lipBrightness, look.charWarmth) };
		uniforms.uLook2 = { value: new THREE.Vector4(look.charCracks, look.scorchReach, look.scorchDarkness, look.fingers) };
		uniforms.uLook3 = { value: new THREE.Vector4(look.edgeWave, look.edgeBite, look.sparkle, look.charWidth) };
	}
	/**
	* The shadow pass, for any sheet that removes paper.
	*
	* Holes cut in the colour program by alpha are invisible to the shadow
	* map: three renders shadows with its own depth material, which alpha-tests
	* a `map` if there is one and knows nothing of alpha computed in shader
	* code. So a torn edge, a perforation and a burnt-through hole all cast a
	* solid shadow — the most obvious fake a burn can have, and one the
	* deckle and perforation had been shipping since before this seam.
	*
	* The fix is the same chunks, run again in a depth program that DISCARDS
	* wherever the colour program would have cut. Only what cuts: grain,
	* creases and ageing change colour and not coverage, and a depth program
	* pays per fragment for everything in it.
	*/
	const cutting = [];
	const cuts = [];
	if (deckle) {
		cutting.push(DECKLE_CHUNK);
		cuts.push("plDeckle(color);");
	}
	if (perforation) {
		cutting.push(PERFORATION_CHUNK);
		cuts.push("plPerforation(color);");
	}
	if (maps.hasDamage) {
		cutting.push(DAMAGE_CHUNK);
		cuts.push("plDamageCut(color, plDamageRead());");
	}
	if (dieCut) {
		cutting.push(DIECUT_DEPTH_CHUNK);
		cuts.push("plDieCut(color);");
	}
	const depth = cutting.length > 0 ? {
		vertexShader: DEPTH_VERTEX,
		fragmentShader: `
${DEPTH_HELPERS}
${cutting.join("\n")}
void main() {
  vec4 color = vec4(1.0);
  float roughness = 1.0;
  ${cuts.join("\n  ")}
  if (color.a < 0.5) discard;
}
`
	} : null;
	const relief = grain !== void 0 || creases.length > 0 || Boolean(maps.hasDamage) || Boolean(press);
	const frontExpr = maps.hasFrontMap ? "texture2D(uFrontMap, vPaperUv).rgb" : "uStockColor";
	const backBaseExpr = stock.adhesive ? "vec3(0.965, 0.96, 0.945)" : maps.hasBackMap ? "texture2D(uBackMap, vec2(1.0 - vPaperUv.x, vPaperUv.y)).rgb" : "uStockColor";
	const fragmentShader = `
${HELPERS}
uniform vec3 uStockColor;
uniform float uOpacity;
uniform float uShowThrough;
${maps.hasFrontMap ? "uniform sampler2D uFrontMap;" : ""}
${maps.hasBackMap && !stock.adhesive ? "uniform sampler2D uBackMap;" : ""}
${TRANSLUCENCY_FRAGMENT}
${chunks.join("\n")}
void main() {
  plHeight = 0.0;
  vec3 front = ${frontExpr};
  if (gl_FrontFacing) {
    csm_DiffuseColor = vec4(front, uOpacity);
  } else {
    vec3 backBase = ${backBaseExpr};
    csm_DiffuseColor = vec4(backBase * mix(vec3(1.0), front, uShowThrough), uOpacity);
  }
  ${calls.join("\n  ")}
${relief ? "  // The relief every effect above described, spent once — see plPerturb.\n  csm_FragNormal = plPerturb(csm_FragNormal, plHeight);" : ""}
  if (!gl_FrontFacing) csm_DiffuseColor.rgb *= uBackDarken;
  ${stock.adhesive ? "// Adhesive underside: higher specular than the printed face.\n  if (!gl_FrontFacing) csm_Roughness = 0.18;" : ""}
  // What the key light pushes through the sheet, filtered by the ink on it.
  csm_Emissive = plTransmission(front);
${maps.hasDamage ? "  // The ember line — the only light a burn gives off from the sheet itself.\n  csm_Emissive += plDamageLight;" : ""}
}
`;
	return {
		structureKey: `${[
			grain !== void 0 || banding > 0 ? "g" : "",
			deckle ? "d" : "",
			creases.length > 0 ? "c" : "",
			aging !== void 0 ? "a" : "",
			perforation ? "p" : "",
			stock.adhesive ? "A" : "",
			dieCut ? "x" : "",
			press ? "P" : ""
		].join("")}:${maps.hasFrontMap ? "F" : ""}${maps.hasBackMap ? "B" : ""}${maps.hasDamage ? "D" : ""}`,
		vertexShader: press ? PRESS_VERTEX : VERTEX,
		fragmentShader,
		uniforms,
		alphaTest: deckle || perforation || maps.hasDamage || dieCut ? .5 : 0,
		depth
	};
}
function pad(values, fill = 0) {
	const out = values.slice(0, 4);
	while (out.length < 4) out.push(fill);
	return out;
}
// packages/paperlab/src/scene/rig.tsx
/**
* The rig in force, for anything that has to agree with the lamps.
*
* Transmission is the reason this exists. `translucencyValues()` reads the
* key light's own position and colour so a sheet's backlit glow can never
* disagree with the lamp casting its shadow — but it read it from the
* paper's OWN `scene.lighting`, and in stage mode the banners never carried
* one. Every banner in every stage computed its glow from `studio`, a lamp
* up and to the right, while the hall was lit by `nave` from behind. The
* coupling was correct and the wire was missing.
*
* So the scene publishes the rig it is actually using, and the paper reads
* that in preference to its own name. Outside a stage there is no provider,
* nothing changes, and a paper lights itself as it always did.
*/
const LightRigContext = createContext(null);
function LightRig({ rig, children }) {
	return /* @__PURE__ */ jsx(LightRigContext.Provider, {
		value: rig,
		children
	});
}
/** The scene's rig if one is published, otherwise the paper's own preset. */
function useLightRig(own) {
	return useContext(LightRigContext) ?? getLightingPreset(own);
}
// packages/paperlab/src/surface/useDamageTexture.ts
/** World units per millimetre, the other way round: a default sheet is one unit, 210 mm, across. */
const MM_PER_WORLD = 210;
/**
* A `DamageSource` as the textures the surface shader samples.
*
* The damage texture wraps the source's own `pixels` array — no copy — and is
* re-uploaded only on a frame where `version` has moved. A burning sheet
* uploads 16 KB a frame at 64²; a sheet whose damage has stopped changing
* uploads nothing, which is the same "costs nothing at rest" rule the field
* itself follows.
*
* Beside it, the distance from the cut (`cutDistance`), worked out on the same
* frames and no others: a quarter of the bytes, and a few thousand cells of
* arithmetic.
*
* Linear filtering is what keeps a 64² grid from cutting holes as a staircase:
* the shader cuts at presence one half, and bilinear interpolation turns that
* into straight segments between texels. A hard-edged field still shows them
* as facets; a graded one, which a real burn is, shows far fewer. No
* mipmaps — the sheet is never far enough away for a 64² grid to alias.
*/
function useDamageTexture(source, sheet = {
	width: 1,
	height: 1.4
}) {
	const { width, height } = sheet;
	const textures = useMemo(() => {
		if (!source) return null;
		const damage = new THREE.DataTexture(source.pixels, source.size, source.size, THREE.RGBAFormat, THREE.UnsignedByteType);
		const edge = new THREE.DataTexture(new Uint8Array(source.size * source.size), source.size, source.size, THREE.RedFormat, THREE.UnsignedByteType);
		for (const t of [damage, edge]) {
			t.magFilter = THREE.LinearFilter;
			t.minFilter = THREE.LinearFilter;
			t.wrapS = THREE.ClampToEdgeWrapping;
			t.wrapT = THREE.ClampToEdgeWrapping;
			t.generateMipmaps = false;
			t.colorSpace = THREE.NoColorSpace;
			t.flipY = false;
			t.unpackAlignment = 1;
		}
		measureEdge(source, edge, width, height);
		damage.userData.version = source.version;
		damage.needsUpdate = true;
		return {
			damage,
			edge
		};
	}, [
		source,
		width,
		height
	]);
	useEffect(() => () => {
		textures?.damage.dispose();
		textures?.edge.dispose();
	}, [textures]);
	useFrame(() => {
		if (!source || !textures) return;
		if (textures.damage.userData.version === source.version) return;
		textures.damage.userData.version = source.version;
		textures.damage.needsUpdate = true;
		measureEdge(source, textures.edge, width, height);
	});
	return textures;
}
function measureEdge(source, edge, width, height) {
	const last = Math.max(1, source.size - 1);
	cutDistance(source.pixels, source.size, [width * MM_PER_WORLD / last, height * MM_PER_WORLD / last], edge.image.data);
	edge.needsUpdate = true;
}
// packages/paperlab/src/surface/PaperMaterial.tsx
/**
* The paper's skin: MeshStandardMaterial (real lighting preserved) extended
* with the composed surface-effect chunks. Content textures are sampled by
* OUR fragment (not material.map) so front and back faces can differ — real
* paper doesn't mirror its front through the sheet. Programs rebuild only
* on structure change; value edits mutate uniforms in place.
*/
function PaperMaterial({ stock, texture, backTexture, surface, thickness, sheet, lighting = "studio", creases, damage, press }) {
	const rig = useLightRig(lighting);
	const invalidate = useThree((s) => s.invalidate);
	const damageTextures = useDamageTexture(damage, sheet);
	const composed = composeSurface(surface, stock, thickness, {
		hasFrontMap: Boolean(texture),
		hasBackMap: Boolean(backTexture),
		hasDamage: Boolean(damageTextures),
		dieCut: Boolean(surface.dieCut),
		press: press ?? null
	}, sheet, rig, creases ?? resolveCreases(surface, [], sheet ?? {
		width: 1,
		height: 1.4
	}));
	const bound = useMemo(() => composed.uniforms, [composed.structureKey]);
	useEffect(() => {
		let changed = false;
		for (const [key, uniform] of Object.entries(composed.uniforms)) {
			if (!bound[key] || key === "uFrontMap" || key === "uBackMap" || key === "uDamage" || key === "uDamageEdge" || key === "uDamageDetail" || key === "uDamageTime" || key.startsWith("uLook")) continue;
			if (bound[key].value instanceof THREE.Color && uniform.value instanceof THREE.Color) {
				if (bound[key].value.equals(uniform.value)) continue;
				bound[key].value.copy(uniform.value);
			} else {
				if (bound[key].value === uniform.value) continue;
				bound[key].value = uniform.value;
			}
			changed = true;
		}
		if (changed) invalidate();
	});
	useEffect(() => {
		if (bound.uFrontMap) bound.uFrontMap.value = texture;
		if (bound.uBackMap) bound.uBackMap.value = backTexture ?? null;
		if (bound.uDamage) bound.uDamage.value = damageTextures?.damage ?? null;
		if (bound.uDamageEdge) bound.uDamageEdge.value = damageTextures?.edge ?? null;
		invalidate();
	}, [
		bound,
		texture,
		backTexture,
		damageTextures,
		invalidate
	]);
	useFrame((state) => {
		if (!bound.uDamageDetail) return;
		if (bound.uDamageTime) {
			const time = damage?.time ?? state.clock.elapsedTime;
			bound.uDamageTime.value = Number.isFinite(time) ? time : 0;
		}
		if (bound.uLook0) {
			const look = {
				...DAMAGE_LOOK_DEFAULTS,
				...damage?.look
			};
			const v = (x, d) => Number.isFinite(x) ? x : d;
			const d = DAMAGE_LOOK_DEFAULTS;
			bound.uLook0.value.set(v(look.emberWidth, d.emberWidth), v(look.emberIntensity, d.emberIntensity), v(look.emberCoverage, d.emberCoverage), v(look.emberFlicker, d.emberFlicker));
			bound.uLook1.value.set(v(look.emberGlow, d.emberGlow), v(look.lipWidth, d.lipWidth), v(look.lipBrightness, d.lipBrightness), v(look.charWarmth, d.charWarmth));
			bound.uLook2.value.set(v(look.charCracks, d.charCracks), v(look.scorchReach, d.scorchReach), v(look.scorchDarkness, d.scorchDarkness), v(look.fingers, d.fingers));
			bound.uLook3.value.set(v(look.edgeWave, d.edgeWave), v(look.edgeBite, d.edgeBite), v(look.sparkle, d.sparkle), v(look.charWidth, d.charWidth));
		}
		const detail = damage?.detail ?? 1;
		bound.uDamageDetail.value = Number.isFinite(detail) ? Math.min(1, Math.max(0, detail)) : 1;
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(React_default, {
		baseMaterial: THREE.MeshStandardMaterial,
		vertexShader: composed.vertexShader,
		fragmentShader: composed.fragmentShader,
		uniforms: bound,
		color: "#ffffff",
		roughness: stock.roughness,
		metalness: 0,
		transparent: stock.opacity < 1,
		opacity: stock.opacity,
		alphaTest: composed.alphaTest,
		side: THREE.DoubleSide
	}, composed.structureKey), composed.depth ? /* @__PURE__ */ jsx(React_default, {
		attach: "customDepthMaterial",
		baseMaterial: THREE.MeshDepthMaterial,
		vertexShader: composed.depth.vertexShader,
		fragmentShader: composed.depth.fragmentShader,
		uniforms: bound,
		depthPacking: THREE.RGBADepthPacking
	}, `${composed.structureKey}:depth`) : null] });
}
// packages/paperlab/src/a11y/index.tsx
/**
* Accessibility layer: reduced-motion handling, a hidden DOM mirror so the
* paper's content exists for screen readers and find-in-page, and a no-WebGL
* DOM fallback.
*/
function usePrefersReducedMotion(override) {
	const [system, setSystem] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
	useEffect(() => {
		const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
		if (!query) return;
		const onChange = () => setSystem(query.matches);
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, []);
	return override ?? system;
}
let webglSupport = null;
function supportsWebGL() {
	if (webglSupport !== null) return webglSupport;
	try {
		const canvas = document.createElement("canvas");
		webglSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
	} catch {
		webglSupport = false;
	}
	return webglSupport;
}
/** Human-readable text equivalent of a paper's content. */
function contentText(config) {
	const content = config.content;
	if (content.type === "text") return content.text;
	if (content.type === "image") return content.alt ?? "An image printed on paper.";
	if (content.type === "receipt") {
		const totals = receiptTotals(content);
		const items = content.items.map((i) => `${i.name} ${i.price.toFixed(2)}`).join(", ");
		return `Receipt from ${content.store}: ${items}. Total ${totals.total.toFixed(2)}. ${content.footer}`;
	}
	return "A blank sheet of paper.";
}
const visuallyHidden = {
	position: "absolute",
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	whiteSpace: "nowrap",
	border: 0
};
/** Hidden DOM twin of the 3D paper — screen readers read it, ctrl-F finds it. */
function PaperMirror({ config }) {
	return /* @__PURE__ */ jsx("div", {
		style: visuallyHidden,
		"aria-hidden": false,
		children: contentText(config)
	});
}
/** No WebGL: the paper renders flat — content on a stock-tinted card. */
function PaperFallback({ config }) {
	const stock = getStock(config.stock);
	const isImage = config.content.type === "image";
	return /* @__PURE__ */ jsx("div", {
		role: "img",
		"aria-label": contentText(config),
		style: {
			width: "100%",
			height: "100%",
			display: "grid",
			placeItems: "center",
			background: "transparent"
		},
		children: /* @__PURE__ */ jsx("div", {
			style: {
				aspectRatio: `${config.sheet.width} / ${config.sheet.height}`,
				maxWidth: "80%",
				maxHeight: "90%",
				background: stock.color,
				color: stock.inkColor,
				boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
				padding: "8%",
				overflow: "hidden",
				fontFamily: config.content.type === "receipt" ? "ui-monospace, monospace" : "Georgia, serif",
				whiteSpace: "pre-wrap",
				fontSize: 14
			},
			children: isImage && config.content.type === "image" ? /* @__PURE__ */ jsx("img", {
				src: config.content.src,
				alt: config.content.alt ?? "",
				style: {
					width: "100%",
					height: "100%",
					objectFit: "cover",
					margin: "-8%"
				}
			}) : contentText(config)
		})
	});
}
function quantizeTime(t, fps = 12) {
	return Math.floor(t * fps) / fps;
}
/** Snap a 0..1 progress that plays over `duration` seconds to whole frames. */
function quantizeProgress(p, duration, fps = 12) {
	const steps = Math.max(1, Math.round(duration * fps));
	return Math.round(p * steps) / steps;
}
// packages/paperlab/src/states/machine.ts
/** The fixed v1 transition table: pointer flow + pick/drop flow. */
const stateEventTransitions = {
	rest: { enter: "hover" },
	hover: {
		leave: "rest",
		down: "pressed"
	},
	pressed: {
		up: "hover",
		pick: "picked"
	},
	picked: {
		place: "placed",
		return: "rest"
	},
	placed: {}
};
const DEFAULT_TRANSITION = {
	duration: .35,
	ease: "power2.out"
};
/** The base config with `states` stripped — what a state resolves against. */
function stripStates(config) {
	if (!config.states) return config;
	const { states: _states, ...rest } = config;
	return rest;
}
/**
* Resolve a state name to its full config: base + that state's overrides.
* States without a recorded def (e.g. an untouched 'rest') are the base.
* The merge re-parses so a structural override (a behavior swapped to
* `{ type: 'carry' }`) comes back with every default filled.
*/
function resolveStateConfig(base, state) {
	const def = base.states?.states[state];
	const flat = stripStates(base);
	if (!def || Object.keys(def.overrides).length === 0) return flat;
	return paperConfigSchema.parse(mergeConfig(flat, def.overrides));
}
/** Drop `undefined` leaves at every depth, and any object left empty by that. */
function pruneUndefined(value) {
	if (value === null || typeof value !== "object" || Array.isArray(value)) return value;
	const out = {};
	for (const [key, v] of Object.entries(value)) {
		if (v === void 0) continue;
		const pruned = pruneUndefined(v);
		if (!(pruned !== null && typeof pruned === "object" && !Array.isArray(pruned) && Object.keys(pruned).length === 0)) out[key] = pruned;
	}
	return out;
}
/**
* Record a patch into ONE state's override diff (Figma's overridden
* affordance), returning a new base config with that state updated — the base
* params and every other state stay untouched. This is how an authoring tool
* writes while a state chip is active. `undefined` values are dropped at every
* depth: an override can only SET a base param, never remove one. Re-parsing
* runs the schema's per-state validation, so an override that wouldn't merge
* cleanly throws here.
*/
function recordStateOverride(config, stateName, patch) {
	const cleaned = pruneUndefined(patch);
	const states = config.states ?? paperStatesSchema.parse({});
	const def = states.states[stateName] ?? stateDefSchema.parse({});
	const overrides = mergeConfig(def.overrides, cleaned);
	return paperConfigSchema.parse({
		...config,
		states: {
			...states,
			states: {
				...states.states,
				[stateName]: {
					...def,
					overrides
				}
			}
		}
	});
}
function flattenNumeric(value, prefix = "", out = {}) {
	if (typeof value === "number") {
		if (prefix) out[prefix] = value;
		return out;
	}
	if (value !== null && typeof value === "object") {
		const entries = Array.isArray(value) ? value.map((v, i) => [String(i), v]) : Object.entries(value);
		for (const [key, v] of entries) flattenNumeric(v, prefix ? `${prefix}.${key}` : key, out);
	}
	return out;
}
function setPath(target, path, value) {
	const keys = path.split(".");
	let node = target;
	for (let i = 0; i < keys.length - 1; i++) {
		const next = node[keys[i]];
		if (next === null || typeof next !== "object") return;
		node = next;
	}
	node[keys[keys.length - 1]] = value;
}
/** Apply the flat numeric leaves onto a config object in place (no allocation). */
function applyFlat(target, flat) {
	for (const path in flat) setPath(target, path, flat[path]);
}
const clone = (v) => JSON.parse(JSON.stringify(v));
var PaperStateMachine = class {
	state;
	base;
	opts;
	/** Structural target of the current state; numeric leaves live in `flat`. */
	structure;
	/**
	* The single live tween target — flattened numeric leaves of the config.
	* STABLE IDENTITY for the machine's lifetime: `goto`/`rebase` mutate it in
	* place (add/remove/keep keys) and never reassign, so an in-flight GSAP
	* tween keeps animating the same object across a rebase instead of freezing.
	*/
	flat = {};
	/** Mutable working config, polled by the consumer's frame loop via `liveConfig`. */
	live;
	tween = null;
	resolved = /* @__PURE__ */ new Map();
	constructor(base, opts = {}) {
		this.base = base;
		this.opts = opts;
		this.state = base.states?.initial ?? "rest";
		const target = this.resolve(this.state);
		this.structure = clone(target);
		this.live = clone(target);
		Object.assign(this.flat, flattenNumeric(target));
	}
	/** World-units drag distance that flips pressed → picked. */
	get pickThreshold() {
		return this.base.states?.pickThreshold ?? .1;
	}
	/**
	* The live config — the mutable working object with the current tween values
	* applied in place. Cheap (no allocation); meant to be polled every frame.
	* Never hand this to React; use `structuralConfig()` for an immutable snapshot.
	*/
	get liveConfig() {
		applyFlat(this.live, this.flat);
		return this.live;
	}
	/** Back-compat alias for `liveConfig` (tests, imperative reads). */
	get config() {
		return this.liveConfig;
	}
	/** True while a transition tween is in flight — consumers gate frame work on it. */
	get transitioning() {
		return this.tween !== null;
	}
	/** Exposed for tests: the in-flight transition tween, if any. */
	get activeTween() {
		return this.tween;
	}
	/** An immutable structural snapshot for React consumers (never the live object). */
	structuralConfig() {
		const out = clone(this.structure);
		applyFlat(out, this.flat);
		return out;
	}
	/** Fire a built-in trigger; returns the new state or null if it doesn't apply. */
	send(event) {
		const next = stateEventTransitions[this.state]?.[event];
		if (!next || next === this.state) return null;
		this.goto(next);
		return next;
	}
	/**
	* Drive to 'picked' through the legal chain (rest→hover→pressed→picked),
	* each hop instant so EVERY side effect fires (behavior override, backing
	* silhouette, onChange state reports, placed onEnter chain). This is the
	* keyboard/a11y entry point — it never produced pointer hover/press events,
	* so raw `send('pick')` from 'rest' was a no-op. Returns true if it landed.
	*/
	pickProgrammatic() {
		for (const event of [
			"enter",
			"down",
			"pick"
		]) {
			const next = stateEventTransitions[this.state]?.[event];
			if (next && next !== this.state) this.goto(next, { instant: true });
		}
		return this.state === "picked";
	}
	/** Instant, legal place (picked → placed) so onEnter/emit fires. */
	placeProgrammatic() {
		return this.driveInstant("place");
	}
	/** Instant, legal return (picked → rest). */
	returnProgrammatic() {
		return this.driveInstant("return");
	}
	driveInstant(event) {
		const next = stateEventTransitions[this.state]?.[event];
		if (!next || next === this.state) return false;
		this.goto(next, { instant: true });
		return true;
	}
	/** Transition to a state (escape hatch for custom states; `send` for triggers). */
	goto(state, opts) {
		const def = this.base.states?.states[state];
		const target = this.resolve(state);
		this.state = state;
		const targetFlat = flattenNumeric(target);
		this.structure = clone(target);
		this.live = clone(target);
		const changed = {};
		for (const path in this.flat) if (!(path in targetFlat)) delete this.flat[path];
		for (const [path, value] of Object.entries(targetFlat)) {
			const current = this.flat[path];
			if (current === void 0) this.flat[path] = value;
			else if (current !== value) changed[path] = value;
		}
		const duration = this.opts.instant || opts?.instant ? 0 : def?.transition.duration ?? DEFAULT_TRANSITION.duration;
		const ease = def?.transition.ease ?? DEFAULT_TRANSITION.ease;
		this.tween?.kill();
		this.tween = null;
		const arrive = () => {
			for (const [path, value] of Object.entries(changed)) this.flat[path] = value;
			this.emitStructure();
			for (const action of def?.onEnter ?? []) if (action.startsWith("emit:")) this.opts.onAction?.(action.slice(5), state);
		};
		if (duration === 0 || Object.keys(changed).length === 0) {
			arrive();
			return;
		}
		this.emitStructure();
		this.tween = gsap.to(this.flat, {
			...changed,
			duration,
			ease,
			onComplete: () => {
				this.tween = null;
				arrive();
			}
		});
	}
	/**
	* Swap the base config without resetting the machine — parameter edits and
	* runtime patches (torn perforation on detach) keep the current state and
	* live values instead of snapping back to `initial`. An in-flight tween is
	* left running on the SAME `flat` object, so the transition continues
	* smoothly to its target across the rebase (no freeze, no snap).
	*/
	rebase(base) {
		this.base = base;
		this.resolved.clear();
		const target = this.resolve(this.state);
		this.structure = clone(target);
		this.live = clone(target);
		const targetFlat = flattenNumeric(target);
		for (const path in this.flat) if (!(path in targetFlat)) delete this.flat[path];
		for (const [path, value] of Object.entries(targetFlat)) if (!(path in this.flat)) this.flat[path] = value;
		this.emitStructure();
	}
	dispose() {
		this.tween?.kill();
		this.tween = null;
	}
	resolve(state) {
		let config = this.resolved.get(state);
		if (!config) {
			config = resolveStateConfig(this.base, state);
			this.resolved.set(state, config);
		}
		return config;
	}
	emitStructure() {
		this.opts.onChange?.(this.structuralConfig(), this.state);
	}
};
// packages/paperlab/src/states/usePaperStates.ts
/**
* Bind a state machine to a config with `states`. The machine survives
* config edits via `rebase` (current state and live values are kept —
* flipping perforation to torn mid-pick must not snap the stamp to rest);
* it is only rebuilt when states are toggled on/off.
*
* `animated` holds an IMMUTABLE structural snapshot for the React tree; it
* updates only on structural boundaries (transition start/settle, state swap,
* rebase), not per frame. Per-tick numeric values are read straight off
* `machine.liveConfig` by the caller's frame loop — GSAP owns values, useFrame
* owns uploads. `machine` is returned so the caller can poll it.
*/
function usePaperStates(config, enabled, instant, onAction, onStateChange) {
	const live = enabled && Boolean(config.states);
	const key = useMemo(() => JSON.stringify(config), [config]);
	const onActionRef = useRef(onAction);
	onActionRef.current = onAction;
	const onStateChangeRef = useRef(onStateChange);
	onStateChangeRef.current = onStateChange;
	const machineRef = useRef(null);
	const lastStateRef = useRef("rest");
	const [animated, setAnimated] = useState(null);
	useEffect(() => {
		if (!live) {
			machineRef.current?.dispose();
			machineRef.current = null;
			setAnimated(null);
			return;
		}
		if (machineRef.current) {
			machineRef.current.rebase(config);
			return;
		}
		const machine = new PaperStateMachine(config, {
			instant,
			onChange: (c, state) => {
				if (state !== lastStateRef.current) {
					lastStateRef.current = state;
					onStateChangeRef.current?.(state);
				}
				setAnimated({
					config: c,
					state
				});
			},
			onAction: (event, state) => onActionRef.current?.(event, state)
		});
		machineRef.current = machine;
		lastStateRef.current = machine.state;
		setAnimated({
			config: machine.structuralConfig(),
			state: machine.state
		});
	}, [
		key,
		live,
		instant
	]);
	useEffect(() => () => {
		machineRef.current?.dispose();
		machineRef.current = null;
	}, []);
	return {
		config: live && animated ? animated.config : stripStates(config),
		state: live && animated ? animated.state : "rest",
		machine: live ? machineRef.current : null
	};
}
/** Deterministic hash noise, so the same seed grows the same fruit on every machine. */
function hash(x, y, z, seed) {
	const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 19.19) * 43758.5453;
	return s - Math.floor(s);
}
function valueNoise(x, y, z, seed) {
	const ix = Math.floor(x);
	const iy = Math.floor(y);
	const iz = Math.floor(z);
	const fx = x - ix;
	const fy = y - iy;
	const fz = z - iz;
	const sx = fx * fx * (3 - 2 * fx);
	const sy = fy * fy * (3 - 2 * fy);
	const sz = fz * fz * (3 - 2 * fz);
	const lerp = (a, b, t) => a + (b - a) * t;
	const c = (dx, dy, dz) => hash(ix + dx, iy + dy, iz + dz, seed);
	return lerp(lerp(lerp(c(0, 0, 0), c(1, 0, 0), sx), lerp(c(0, 1, 0), c(1, 1, 0), sx), sy), lerp(lerp(c(0, 0, 1), c(1, 0, 1), sx), lerp(c(0, 1, 1), c(1, 1, 1), sx), sy), sz);
}
/**
* A lemon, built rather than scanned.
*
* The silhouette is what makes a lemon a lemon and not an egg: a prolate body
* that pinches at BOTH ends, a pointed nipple at the blossom end and a
* smaller button where the stem was, and neither end on the axis the other
* one is on. The profile is a superellipse for the body with a Gaussian
* drawn out of each pole; the lumps are low-frequency noise pushed along the
* normal, which is what stops the highlight sliding round it like a
* billiard ball.
*
* The skin's pores are NOT in this geometry. They are a thousandth of the
* fruit's size, which is a normal's job and not a vertex's — see `skin.ts`.
*/
function createLemonGeometry(shape, detail = 1) {
	const widthSegments = Math.round(160 * detail);
	const heightSegments = Math.round(128 * detail);
	const sphere = new THREE.SphereGeometry(1, widthSegments, heightSegments);
	sphere.deleteAttribute("uv");
	sphere.deleteAttribute("normal");
	const geometry = mergeVertices(sphere);
	sphere.dispose();
	const half = 1 / 2;
	const girth = half * shape.girth;
	const pos = geometry.attributes.position;
	const v = new THREE.Vector3();
	for (let i = 0; i < pos.count; i++) {
		v.fromBufferAttribute(pos, i);
		const t = THREE.MathUtils.clamp(v.y, -1, 1);
		const ring = Math.hypot(v.x, v.z);
		const cx = ring > 1e-9 ? v.x / ring : 0;
		const cz = ring > 1e-9 ? v.z / ring : 0;
		const at = Math.abs(t);
		let radius = girth * (1 - at * at) ** .68 * (1 + .04 * t);
		const pole = t < 0 ? shape.nipple : shape.nipple * .4;
		const reach = Math.exp(-(((1 - at) / .045) ** 2));
		const y = half * t * (1 + .2 * pole * reach);
		radius *= 1 + .25 * pole * reach;
		const lean = t < 0 ? reach * shape.nipple * .02 : 0;
		const bumps = (valueNoise(v.x * 2.2, v.y * 2.2, v.z * 2.2, shape.seed) - .5) * .7 + (valueNoise(v.x * 5.5, v.y * 5.5, v.z * 5.5, shape.seed + 3) - .5) * .3;
		radius *= 1 + bumps * shape.lumps * .09;
		pos.setXYZ(i, cx * radius + lean, y, cz * radius);
	}
	geometry.computeVertexNormals();
	geometry.computeBoundingSphere();
	geometry.computeBoundingBox();
	return geometry;
}
// packages/paperlab/src/mount/surface.ts
/**
* Closest-point queries against an arbitrary triangle mesh — the one thing a
* sticker needs to know about what it is stuck to.
*
* Built once per object, never per frame: the sticker is laid onto the
* surface when the object or the sticker's placement changes, and after that
* the frame loop only reads the wrap that came out of it (see `wrap.ts`).
*
* A uniform grid of triangle buckets rather than a BVH, because the queries
* are all NEAR the surface — a step along it, then back down onto it — so
* the answer is almost always in the first cell or its neighbours, and a
* grid finds it without descending anything. A dependency for a BVH would be
* a library's worth of code for an object that is queried a few thousand
* times, once.
*
* Normals are interpolated from the vertices, so a query on a faceted mesh
* still reports a smooth surface: a sticker laid on facets would kink at
* every edge.
*/
var MountSurface = class {
	positions;
	normals;
	index;
	bounds = new THREE.Box3();
	center = new THREE.Vector3();
	cell;
	dims;
	starts;
	items;
	/** Which query last looked at each triangle — a Set per query, without the Set. */
	stamps;
	query = 0;
	constructor(geometry) {
		const position = geometry.attributes.position;
		this.positions = Float32Array.from(position.array);
		if (!geometry.attributes.normal) geometry.computeVertexNormals();
		this.normals = Float32Array.from(geometry.attributes.normal.array);
		if (geometry.index) this.index = Uint32Array.from(geometry.index.array);
		else {
			this.index = new Uint32Array(position.count);
			for (let i = 0; i < position.count; i++) this.index[i] = i;
		}
		this.bounds.setFromBufferAttribute(position);
		this.bounds.getCenter(this.center);
		const size = this.bounds.getSize(new THREE.Vector3());
		const triangles = this.index.length / 3;
		const area = 2 * (size.x * size.y + size.y * size.z + size.x * size.z);
		this.cell = Math.max(1e-4, Math.sqrt(area / Math.max(1, triangles) * 8));
		this.dims = [
			Math.max(1, Math.ceil(size.x / this.cell)),
			Math.max(1, Math.ceil(size.y / this.cell)),
			Math.max(1, Math.ceil(size.z / this.cell))
		];
		const cells = this.dims[0] * this.dims[1] * this.dims[2];
		const counts = new Int32Array(cells + 1);
		const visit = (tri, fn) => {
			const a = this.index[tri * 3] * 3;
			const b = this.index[tri * 3 + 1] * 3;
			const c = this.index[tri * 3 + 2] * 3;
			const p = this.positions;
			const lo = [
				0,
				1,
				2
			].map((k) => Math.min(p[a + k], p[b + k], p[c + k]));
			const hi = [
				0,
				1,
				2
			].map((k) => Math.max(p[a + k], p[b + k], p[c + k]));
			const [x0, y0, z0] = this.cellOf(lo[0], lo[1], lo[2]);
			const [x1, y1, z1] = this.cellOf(hi[0], hi[1], hi[2]);
			for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) fn(this.flat(x, y, z));
		};
		for (let t = 0; t < triangles; t++) visit(t, (c) => counts[c + 1]++);
		for (let c = 0; c < cells; c++) counts[c + 1] = counts[c + 1] + counts[c];
		this.starts = counts;
		this.items = new Int32Array(counts[cells]);
		const cursor = counts.slice(0, cells);
		for (let t = 0; t < triangles; t++) visit(t, (c) => this.items[cursor[c]++] = t);
		this.stamps = new Uint32Array(triangles);
	}
	cellOf(x, y, z) {
		const min = this.bounds.min;
		const clampTo = (v, n) => Math.min(n - 1, Math.max(0, Math.floor(v)));
		return [
			clampTo((x - min.x) / this.cell, this.dims[0]),
			clampTo((y - min.y) / this.cell, this.dims[1]),
			clampTo((z - min.z) / this.cell, this.dims[2])
		];
	}
	flat(x, y, z) {
		return (z * this.dims[1] + y) * this.dims[0] + x;
	}
	/**
	* The nearest point on the surface to `p`, and the smooth normal there.
	*
	* Searches outward in shells of cells until the best hit is nearer than the
	* next shell could possibly be, so it is exact, not approximate — just fast
	* when the query is already close.
	*/
	closest(p, out) {
		const [cx, cy, cz] = this.cellOf(p.x, p.y, p.z);
		let best = Infinity;
		let bestTri = -1;
		let bu = 0;
		let bv = 0;
		const maxRing = Math.max(this.dims[0], this.dims[1], this.dims[2]);
		const outside = this.bounds.distanceToPoint(p);
		const min = this.bounds.min;
		const fx = (p.x - min.x) / this.cell - cx;
		const fy = (p.y - min.y) / this.cell - cy;
		const fz = (p.z - min.z) / this.cell - cz;
		const wall = Math.max(0, Math.min(fx, 1 - fx, fy, 1 - fy, fz, 1 - fz)) * this.cell;
		const stamp = ++this.query;
		for (let ring = 0; ring <= maxRing; ring++) {
			const reach = ring === 0 ? 0 : Math.max((ring - 1) * this.cell + wall, outside);
			if (bestTri >= 0 && reach * reach > best) break;
			for (let z = cz - ring; z <= cz + ring; z++) {
				if (z < 0 || z >= this.dims[2]) continue;
				for (let y = cy - ring; y <= cy + ring; y++) {
					if (y < 0 || y >= this.dims[1]) continue;
					for (let x = cx - ring; x <= cx + ring; x++) {
						if (x < 0 || x >= this.dims[0]) continue;
						if (Math.abs(x - cx) !== ring && Math.abs(y - cy) !== ring && Math.abs(z - cz) !== ring) continue;
						const c = this.flat(x, y, z);
						for (let k = this.starts[c]; k < this.starts[c + 1]; k++) {
							const tri = this.items[k];
							if (this.stamps[tri] === stamp) continue;
							this.stamps[tri] = stamp;
							const d = this.triangleDistance(tri, p);
							if (d < best) {
								best = d;
								bestTri = tri;
								bu = scratch.u;
								bv = scratch.v;
							}
						}
					}
				}
			}
		}
		if (bestTri < 0) {
			out.point.copy(p);
			out.normal.set(0, 0, 1);
			return out;
		}
		const ia = this.index[bestTri * 3] * 3;
		const ib = this.index[bestTri * 3 + 1] * 3;
		const ic = this.index[bestTri * 3 + 2] * 3;
		const w = 1 - bu - bv;
		const P = this.positions;
		const N = this.normals;
		out.point.set(P[ia] * w + P[ib] * bu + P[ic] * bv, P[ia + 1] * w + P[ib + 1] * bu + P[ic + 1] * bv, P[ia + 2] * w + P[ib + 2] * bu + P[ic + 2] * bv);
		out.normal.set(N[ia] * w + N[ib] * bu + N[ic] * bv, N[ia + 1] * w + N[ib + 1] * bu + N[ic + 1] * bv, N[ia + 2] * w + N[ib + 2] * bu + N[ic + 2] * bv);
		if (out.normal.lengthSq() < 1e-6) {
			faceA.set(P[ib] - P[ia], P[ib + 1] - P[ia + 1], P[ib + 2] - P[ia + 2]);
			faceB.set(P[ic] - P[ia], P[ic + 1] - P[ia + 1], P[ic + 2] - P[ia + 2]);
			out.normal.crossVectors(faceA, faceB);
			if (out.normal.lengthSq() < 1e-20) out.normal.set(0, 0, 1);
		}
		out.normal.normalize();
		return out;
	}
	/**
	* Every place the line `o + t·d` crosses the surface for `t` in
	* `[t0, t1]`, as values of `t`, into `out` (cleared first, unsorted).
	*
	* Walks the grid along the segment and tests only the triangles in the
	* cells it passes and their neighbours, so a short segment near the
	* surface costs a few dozen triangle tests however big the model is.
	*/
	crossings(o, d, t0, t1, out) {
		out.length = 0;
		const stamp = ++this.query;
		const step = this.cell * .5;
		const steps = Math.max(1, Math.ceil((t1 - t0) / step));
		const P = this.positions;
		for (let k = 0; k <= steps; k++) {
			const t = t0 + (t1 - t0) * k / steps;
			const [cx, cy, cz] = this.cellOf(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t);
			for (let z = cz - 1; z <= cz + 1; z++) {
				if (z < 0 || z >= this.dims[2]) continue;
				for (let y = cy - 1; y <= cy + 1; y++) {
					if (y < 0 || y >= this.dims[1]) continue;
					for (let x = cx - 1; x <= cx + 1; x++) {
						if (x < 0 || x >= this.dims[0]) continue;
						const c = this.flat(x, y, z);
						for (let q = this.starts[c]; q < this.starts[c + 1]; q++) {
							const tri = this.items[q];
							if (this.stamps[tri] === stamp) continue;
							this.stamps[tri] = stamp;
							const hit = rayTriangle(o, d, P, this.index[tri * 3] * 3, this.index[tri * 3 + 1] * 3, this.index[tri * 3 + 2] * 3, -Infinity);
							if (hit >= t0 && hit <= t1) out.push(hit);
						}
					}
				}
			}
		}
		return out;
	}
	/**
	* Where a line from the object's centre out along `direction` leaves it —
	* the outermost crossing of the surface that way. What an azimuth and an
	* elevation mean on an object nobody has a coordinate system for.
	*
	* A real ray, not the nearest point to somewhere far off in that
	* direction. On a lemon the two are the same point; on a model they are
	* not, and the nearest point to a far one is whatever sticks out furthest
	* — a wing tip, a fingertip, the rim of a cup — so every sticker ended up
	* on an edge of the model instead of in front of its centre. Run once per
	* sticker placement, so a pass over every triangle costs nothing that
	* matters.
	*/
	outermost(direction, out) {
		const d = direction.clone().normalize();
		const o = this.center;
		const P = this.positions;
		let best = -Infinity;
		let bestTri = -1;
		for (let t = 0; t < this.index.length / 3; t++) {
			const hit = rayTriangle(o, d, P, this.index[t * 3] * 3, this.index[t * 3 + 1] * 3, this.index[t * 3 + 2] * 3);
			if (hit > best) {
				best = hit;
				bestTri = t;
			}
		}
		if (bestTri >= 0) this.closest(o.clone().addScaledVector(d, best), out);
		else {
			let bestOff = Infinity;
			for (let k = 0; k < P.length; k += 3) {
				const along = (P[k] - o.x) * d.x + (P[k + 1] - o.y) * d.y + (P[k + 2] - o.z) * d.z;
				if (along <= 0) continue;
				const off = Math.hypot(P[k] - o.x - d.x * along, P[k + 1] - o.y - d.y * along, P[k + 2] - o.z - d.z * along);
				bestOff = Math.min(bestOff, off);
			}
			let far = -Infinity;
			const at = new THREE.Vector3();
			for (let k = 0; k < P.length; k += 3) {
				const along = (P[k] - o.x) * d.x + (P[k + 1] - o.y) * d.y + (P[k + 2] - o.z) * d.z;
				if (along <= 0) continue;
				if (Math.hypot(P[k] - o.x - d.x * along, P[k + 1] - o.y - d.y * along, P[k + 2] - o.z - d.z * along) <= bestOff + this.cell && along > far) {
					far = along;
					at.set(P[k], P[k + 1], P[k + 2]);
				}
			}
			if (far === -Infinity) at.copy(o).addScaledVector(d, this.bounds.getBoundingSphere(new THREE.Sphere()).radius * 3);
			this.closest(at, out);
		}
		if (out.normal.dot(d) < 0) out.normal.negate();
		return out;
	}
	/** Squared distance from p to one triangle; writes the barycentrics to `scratch`. */
	triangleDistance(tri, p) {
		const P = this.positions;
		const ia = this.index[tri * 3] * 3;
		const ib = this.index[tri * 3 + 1] * 3;
		const ic = this.index[tri * 3 + 2] * 3;
		closestOnTriangle(p.x, p.y, p.z, P[ia], P[ia + 1], P[ia + 2], P[ib], P[ib + 1], P[ib + 2], P[ic], P[ic + 1], P[ic + 2]);
		const dx = scratch.x - p.x;
		const dy = scratch.y - p.y;
		const dz = scratch.z - p.z;
		return dx * dx + dy * dy + dz * dz;
	}
};
const scratch = {
	x: 0,
	y: 0,
	z: 0,
	u: 0,
	v: 0
};
/**
* Möller–Trumbore, both faces: how far along the line from `o` in `d` it
* crosses the triangle at those offsets into `P`, or -Infinity if it does not
* or if that is not beyond `tMin` (0: a ray, not the whole line).
*/
function rayTriangle(o, d, P, a, b, c, tMin = 0) {
	const e1x = P[b] - P[a];
	const e1y = P[b + 1] - P[a + 1];
	const e1z = P[b + 2] - P[a + 2];
	const e2x = P[c] - P[a];
	const e2y = P[c + 1] - P[a + 1];
	const e2z = P[c + 2] - P[a + 2];
	const px = d.y * e2z - d.z * e2y;
	const py = d.z * e2x - d.x * e2z;
	const pz = d.x * e2y - d.y * e2x;
	const det = e1x * px + e1y * py + e1z * pz;
	if (Math.abs(det) < 1e-12) return -Infinity;
	const inv = 1 / det;
	const tx = o.x - P[a];
	const ty = o.y - P[a + 1];
	const tz = o.z - P[a + 2];
	const u = (tx * px + ty * py + tz * pz) * inv;
	if (u < 0 || u > 1) return -Infinity;
	const qx = ty * e1z - tz * e1y;
	const qy = tz * e1x - tx * e1z;
	const qz = tx * e1y - ty * e1x;
	const v = (d.x * qx + d.y * qy + d.z * qz) * inv;
	if (v < 0 || u + v > 1) return -Infinity;
	const t = (e2x * qx + e2y * qy + e2z * qz) * inv;
	return t > tMin ? t : -Infinity;
}
const faceA = new THREE.Vector3();
const faceB = new THREE.Vector3();
/**
* Smooth normals for a model made of many meshes, welded across its seams.
*
* A glTF splits its vertices wherever the UVs or the materials do, and
* `computeVertexNormals` on that averages only the faces on one side of each
* split, so the "smooth" normal kinks along every UV seam and a sticker laid
* across one creases there. So the faces are summed at every POSITION, not
* every vertex (area-weighted, the way three does it).
*
* Except where that sum cancels. A wing, a leaf or a flag is often modelled
* as two faces back to back on the same positions, and welded, the front's
* normal and the back's add up to nothing. Where the welded sum has lost most
* of its length, the vertex keeps the normal of its own faces instead.
*
* `size` is the model's length, which sets how close two positions have to
* be to count as one.
*/
function weldedNormals(positions, index, size) {
	const count = positions.length / 3;
	const quantum = Math.max(1e-9, size * 1e-5);
	const ids = new Int32Array(count);
	const seen = /* @__PURE__ */ new Map();
	for (let v = 0; v < count; v++) {
		const key = `${Math.round(positions[v * 3] / quantum)},${Math.round(positions[v * 3 + 1] / quantum)},${Math.round(positions[v * 3 + 2] / quantum)}`;
		let id = seen.get(key);
		if (id === void 0) {
			id = seen.size;
			seen.set(key, id);
		}
		ids[v] = id;
	}
	const welded = new Float64Array(seen.size * 3);
	const weight = new Float64Array(seen.size);
	const own = new Float64Array(count * 3);
	for (let t = 0; t < index.length; t += 3) {
		const a = index[t] * 3;
		const b = index[t + 1] * 3;
		const c = index[t + 2] * 3;
		const ux = positions[b] - positions[a];
		const uy = positions[b + 1] - positions[a + 1];
		const uz = positions[b + 2] - positions[a + 2];
		const wx = positions[c] - positions[a];
		const wy = positions[c + 1] - positions[a + 1];
		const wz = positions[c + 2] - positions[a + 2];
		const nx = uy * wz - uz * wy;
		const ny = uz * wx - ux * wz;
		const nz = ux * wy - uy * wx;
		const len = Math.hypot(nx, ny, nz);
		for (const k of [
			a,
			b,
			c
		]) {
			const w = ids[k / 3];
			const id = w * 3;
			welded[id] = welded[id] + nx;
			welded[id + 1] = welded[id + 1] + ny;
			welded[id + 2] = welded[id + 2] + nz;
			weight[w] = weight[w] + len;
			own[k] = own[k] + nx;
			own[k + 1] = own[k + 1] + ny;
			own[k + 2] = own[k + 2] + nz;
		}
	}
	const out = new Float32Array(count * 3);
	for (let v = 0; v < count; v++) {
		const id = ids[v];
		const k = id * 3;
		const from = Math.hypot(welded[k], welded[k + 1], welded[k + 2]) > .35 * weight[id] ? welded : own;
		const at = from === welded ? k : v * 3;
		const l = Math.hypot(from[at], from[at + 1], from[at + 2]) || 1;
		out[v * 3] = from[at] / l;
		out[v * 3 + 1] = from[at + 1] / l;
		out[v * 3 + 2] = from[at + 2] / l;
	}
	return out;
}
/**
* Ericson's closest point on a triangle (Real-Time Collision Detection
* §5.1.5), unrolled onto scalars. Writes the point and its barycentrics
* (weights of b and c) into `scratch`.
*/
function closestOnTriangle(px, py, pz, ax, ay, az, bx, by, bz, cx, cy, cz) {
	const abx = bx - ax, aby = by - ay, abz = bz - az;
	const acx = cx - ax, acy = cy - ay, acz = cz - az;
	const apx = px - ax, apy = py - ay, apz = pz - az;
	const d1 = abx * apx + aby * apy + abz * apz;
	const d2 = acx * apx + acy * apy + acz * apz;
	const set = (u, v) => {
		scratch.u = u;
		scratch.v = v;
		scratch.x = ax + abx * u + acx * v;
		scratch.y = ay + aby * u + acy * v;
		scratch.z = az + abz * u + acz * v;
	};
	if (d1 <= 0 && d2 <= 0) return void set(0, 0);
	const bpx = px - bx, bpy = py - by, bpz = pz - bz;
	const d3 = abx * bpx + aby * bpy + abz * bpz;
	const d4 = acx * bpx + acy * bpy + acz * bpz;
	if (d3 >= 0 && d4 <= d3) return void set(1, 0);
	const vc = d1 * d4 - d3 * d2;
	if (vc <= 0 && d1 >= 0 && d3 <= 0) return void set(d1 / (d1 - d3), 0);
	const cpx = px - cx, cpy = py - cy, cpz = pz - cz;
	const d5 = abx * cpx + aby * cpy + abz * cpz;
	const d6 = acx * cpx + acy * cpy + acz * cpz;
	if (d6 >= 0 && d5 <= d6) return void set(0, 1);
	const vb = d5 * d2 - d1 * d6;
	if (vb <= 0 && d2 >= 0 && d6 <= 0) return void set(0, d2 / (d2 - d6));
	const va = d3 * d6 - d5 * d4;
	if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
		const w = (d4 - d3) / (d4 - d3 + (d5 - d6));
		set(1 - w, w);
		return;
	}
	const denom = 1 / (va + vb + vc);
	set(vb * denom, vc * denom);
}
// packages/paperlab/src/mount/wrap.ts
/** The unit direction an azimuth and elevation name, in host space. */
function placementDirection(p) {
	const az = p.azimuth * Math.PI / 180;
	const el = p.elevation * Math.PI / 180;
	return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
}
/**
* Lay a sticker onto a surface.
*
* How the flat sheet maps onto a curved one is the whole question, and a
* doubly-curved surface has no perfect answer: paper cannot cover a sphere
* without stretching or wrinkling. The answer here is the one hands use. Put
* the middle down, smooth a line up through it, then smooth outward from
* that line to both edges. In geometry that is a geodesic SPINE through the
* centre along the sticker's y, and from every point on it a geodesic RIB
* along x, each walked on the surface and carrying its direction with it
* (parallel transport by projection). Lengths along the spine and along every
* rib are exact; what little distortion there is goes into the angle between
* them, where on a lemon-sized curve it is invisible.
*
* It is also cheap: one walk per row instead of one per node, so a 49×49
* lay-up is a few thousand closest-point queries, done once.
*/
function buildWrap(surface, placement, halfWidth, halfHeight, resolution = 49, core = [halfWidth, halfHeight]) {
	const key = `${placement.azimuth}|${placement.elevation}|${placement.roll}|${halfWidth}|${halfHeight}|${resolution}|${core[0]}|${core[1]}`;
	let cache = wrapCache.get(surface);
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		wrapCache.set(surface, cache);
	}
	const hit = cache.get(key);
	if (hit) return hit;
	const walked = layWrap(surface, placement, halfWidth, halfHeight, resolution);
	const wrap = coherent(walked, core) ? walked : projectWrap(surface, walked, core);
	if (cache.size >= WRAP_CACHE_SIZE) cache.delete(cache.keys().next().value);
	cache.set(key, wrap);
	return wrap;
}
/** Laid-up wraps per surface, dropped with it. Bounded, because a placement slider makes a new one per step. */
const wrapCache = /* @__PURE__ */ new WeakMap();
const WRAP_CACHE_SIZE = 48;
function layWrap(surface, placement, halfWidth, halfHeight, resolution) {
	const res = resolution | 1;
	const hit = {
		point: new THREE.Vector3(),
		normal: new THREE.Vector3()
	};
	surface.outermost(placementDirection(placement), hit);
	const origin = hit.point.clone();
	const normal = hit.normal.clone();
	const up = new THREE.Vector3(0, 1, 0);
	if (Math.abs(up.dot(normal)) > .97) up.set(0, 0, 1);
	const axisY = up.addScaledVector(normal, -up.dot(normal)).normalize();
	axisY.applyAxisAngle(normal, placement.roll * Math.PI / 180);
	const axisX = new THREE.Vector3().crossVectors(axisY, normal).normalize();
	const extent = [halfWidth, halfHeight];
	const positions = new Float32Array(res * res * 3);
	const normals = new Float32Array(res * res * 3);
	const mid = (res - 1) / 2;
	const dx = 2 * halfWidth / (res - 1);
	const dy = 2 * halfHeight / (res - 1);
	const write = (i, j, p, n) => {
		const k = (j * res + i) * 3;
		positions[k] = p.x;
		positions[k + 1] = p.y;
		positions[k + 2] = p.z;
		normals[k] = n.x;
		normals[k + 1] = n.y;
		normals[k + 2] = n.z;
	};
	const spineP = new Array(res);
	const spineN = new Array(res);
	const spineX = new Array(res);
	spineP[mid] = origin.clone();
	spineN[mid] = normal.clone();
	spineX[mid] = axisX.clone();
	for (const sign of [1, -1]) {
		const walker = new Walker(surface, origin, normal, axisY.clone().multiplyScalar(sign), axisX);
		for (let j = mid + sign; j >= 0 && j < res; j += sign) {
			walker.walk(dy);
			spineP[j] = walker.p.clone();
			spineN[j] = walker.n.clone();
			spineX[j] = walker.side.clone();
		}
	}
	for (let j = 0; j < res; j++) {
		write(mid, j, spineP[j], spineN[j]);
		for (const sign of [1, -1]) {
			const heading = spineX[j].clone().multiplyScalar(sign);
			const walker = new Walker(surface, spineP[j], spineN[j], heading, heading);
			for (let i = mid + sign; i >= 0 && i < res; i += sign) {
				walker.walk(dx);
				write(i, j, walker.p, walker.n);
			}
		}
	}
	return {
		res,
		extent,
		positions,
		normals,
		origin,
		axisX,
		axisY,
		normal
	};
}
/**
* Whether a walked lay-up holds together over the sticker itself.
*
* On a smooth object it always does. On a model it may not: where a sticker
* straddles a joint (a wing meeting a body, an arm meeting a torso) one rib
* walks up the wing and the next stays on the body, and two neighbouring
* rows of the sticker end up a hand's width apart. Drawn, that is a sticker
* shredded into a fan. So: every pair of neighbouring nodes over the sticker
* has to be about a step apart, and no normal on it may face away from the
* one at its centre.
*/
function coherent(wrap, core) {
	const { res, extent, positions: P, normals: N, normal } = wrap;
	const sx = 2 * extent[0] / (res - 1);
	const sy = 2 * extent[1] / (res - 1);
	const reachX = Math.ceil(core[0] / sx);
	const reachY = Math.ceil(core[1] / sy);
	const mid = (res - 1) / 2;
	const i0 = Math.max(0, mid - reachX);
	const i1 = Math.min(res - 1, mid + reachX);
	const j0 = Math.max(0, mid - reachY);
	const j1 = Math.min(res - 1, mid + reachY);
	const ok = (k, l, step) => {
		const d = Math.hypot(P[k] - P[l], P[k + 1] - P[l + 1], P[k + 2] - P[l + 2]) / step;
		return d > .6 && d < 1.6;
	};
	for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
		const k = (j * res + i) * 3;
		if (N[k] * normal.x + N[k + 1] * normal.y + N[k + 2] * normal.z < 0) return false;
		if (i > i0 && !ok(k, k - 3, sx)) return false;
		if (j > j0 && !ok(k, k - res * 3, sy)) return false;
	}
	return true;
}
/**
* The lay-up for a surface that cannot be walked: the sticker PROJECTED onto
* it from its tangent plane, the way a decal is, and then pulled taut.
*
* Every node is dropped straight along the normal at the sticker's centre
* onto the nearest piece of surface under it, so neighbours cannot wander
* apart whatever the model is made of. Then it is smoothed, never below the
* surface: where the model dips (the crease between a wing and a body) the
* sticker bridges the gap as vinyl does, and where the model runs out
* entirely it carries on at the height of its neighbours, an overhang.
*
* What it gives up is exact lengths: on a steep slope a projection is
* squeezed. That is why it is only the answer when walking has failed.
*/
function projectWrap(surface, walked, core) {
	const { res, extent, origin, axisX, axisY, normal } = walked;
	const count = res * res;
	const reach = Math.max(core[0], core[1]);
	const above = reach * .6;
	const below = reach * 1.2;
	const found = new Float64Array(count).fill(NaN);
	const q = new THREE.Vector3();
	const down = normal.clone().negate();
	const ts = [];
	const mid = (res - 1) / 2;
	const sx = 2 * extent[0] / (res - 1);
	const sy = 2 * extent[1] / (res - 1);
	for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
		q.copy(origin).addScaledVector(axisX, (i - mid) * sx).addScaledVector(axisY, (j - mid) * sy).addScaledVector(normal, above);
		surface.crossings(q, down, 0, above + below, ts);
		let best = NaN;
		for (const t of ts) {
			const h = above - t;
			if (Number.isNaN(best) || Math.abs(h) < Math.abs(best)) best = h;
		}
		found[j * res + i] = best;
	}
	const height = Float64Array.from(found);
	for (let ring = 1; ring <= mid; ring++) for (let j = mid - ring; j <= mid + ring; j++) for (let i = mid - ring; i <= mid + ring; i++) {
		if (Math.max(Math.abs(i - mid), Math.abs(j - mid)) !== ring) continue;
		const k = j * res + i;
		if (!Number.isNaN(height[k])) continue;
		let sum = 0;
		let n = 0;
		for (const [di, dj] of [
			[Math.sign(mid - i), 0],
			[0, Math.sign(mid - j)],
			[Math.sign(mid - i), Math.sign(mid - j)]
		]) {
			if (di === 0 && dj === 0) continue;
			const h = height[(j + dj) * res + (i + di)];
			if (!Number.isNaN(h)) {
				sum += h;
				n++;
			}
		}
		height[k] = n ? sum / n : 0;
	}
	if (Number.isNaN(height[mid * res + mid])) height.fill(0);
	const next = new Float64Array(count);
	for (let pass = 0; pass < 12; pass++) {
		for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
			const k = j * res + i;
			const l = height[j * res + Math.max(0, i - 1)];
			const r = height[j * res + Math.min(res - 1, i + 1)];
			const d = height[Math.max(0, j - 1) * res + i];
			const u = height[Math.min(res - 1, j + 1) * res + i];
			const smooth = (l + r + d + u) / 4;
			const floor = found[k];
			next[k] = Number.isNaN(floor) ? smooth : Math.max(smooth, floor);
		}
		height.set(next);
	}
	const positions = new Float32Array(count * 3);
	for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
		q.copy(origin).addScaledVector(axisX, (i - mid) * sx).addScaledVector(axisY, (j - mid) * sy).addScaledVector(normal, height[j * res + i]);
		q.toArray(positions, (j * res + i) * 3);
	}
	const normals = new Float32Array(count * 3);
	const a = new THREE.Vector3();
	const b = new THREE.Vector3();
	const n = new THREE.Vector3();
	const at = (i, j, out) => out.fromArray(positions, (Math.min(res - 1, Math.max(0, j)) * res + Math.min(res - 1, Math.max(0, i))) * 3);
	for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
		at(i + 1, j, a).sub(at(i - 1, j, n));
		at(i, j + 1, b).sub(at(i, j - 1, n));
		n.crossVectors(a, b).normalize();
		if (n.dot(normal) < 0) n.negate();
		n.toArray(normals, (j * res + i) * 3);
	}
	return {
		res,
		extent,
		positions,
		normals,
		origin,
		axisX,
		axisY,
		normal
	};
}
/**
* A point walking along a surface in a straight line — the discrete geodesic.
* Step in the tangent direction, fall back onto the surface, and bend the
* direction into the new tangent plane so it keeps pointing the same way.
*
* Two things a lemon never asks of it and any model someone uploads will.
*
* - SIDES. A wing, a leaf, a sheet of cloth is thin, or two faces back to
*   back, and the nearest face to a step can be the far one, whose normal
*   points the other way. Taken as it comes, the sticker's "out" flips half
*   way across it and the paper folds through the model. So the walker only
*   ever accepts a normal on the side it started on.
* - EDGES. An open mesh ends. Past its edge the nearest point is on the edge
*   itself, so every step lands back on it and the rest of the row piles up
*   there, which crushes the sticker into a crumpled strip. When a step stops
*   getting anywhere the walker has run off the surface, and from there it
*   carries on flat in the last tangent plane it had: an overhang, which is
*   what a sticker put over an edge does.
*/
var Walker = class {
	surface;
	p;
	n;
	/** The heading. */
	v;
	/** A second direction carried along with it — the rib's heading, on the spine. */
	side;
	/** Off the edge of the surface: walking flat from here on. */
	off = false;
	hit = {
		point: new THREE.Vector3(),
		normal: new THREE.Vector3()
	};
	constructor(surface, p, n, heading, side) {
		this.surface = surface;
		this.p = p.clone();
		this.n = n.clone();
		this.v = heading.clone().normalize();
		this.side = side.clone().normalize();
	}
	/** The nearest surface point to `q`, with its normal turned to this walker's side. */
	land(q) {
		this.surface.closest(q, this.hit);
		if (this.hit.normal.dot(this.n) < 0) this.hit.normal.negate();
		return this.hit;
	}
	walk(distance) {
		const steps = Math.max(1, Math.ceil(distance / .012));
		const h = distance / steps;
		for (let s = 0; s < steps; s++) {
			if (this.off) {
				this.p.addScaledVector(this.v, h);
				continue;
			}
			const target = this.p.clone().addScaledVector(this.v, h);
			const hit = this.land(target);
			const moved = hit.point.clone().sub(this.p);
			const len = moved.length();
			if (len < .3 * h || len > 2.5 * h) {
				this.off = true;
				this.p.copy(target);
				continue;
			}
			this.p.addScaledVector(moved, h / len);
			this.land(this.p);
			if (hit.point.distanceTo(this.p) > .7 * h) {
				this.off = true;
				continue;
			}
			this.p.copy(hit.point);
			this.n.copy(hit.normal);
			this.v.addScaledVector(this.n, -this.v.dot(this.n)).normalize();
			this.side.addScaledVector(this.n, -this.side.dot(this.n)).normalize();
		}
	}
};
/**
* Where a point of the sticker's flat space lands on the surface, and the
* normal there. Bilinear inside the lay-up; outside it, carried on flat
* along the edge's tangent, which is only ever reached by a sheet flying
* clear of the object.
*/
function sampleWrap(wrap, x, y, outP, outN) {
	const { res, extent, positions: P, normals: N } = wrap;
	const fx = (x + extent[0]) / (2 * extent[0]) * (res - 1);
	const fy = (y + extent[1]) / (2 * extent[1]) * (res - 1);
	const cx = Math.min(res - 1, Math.max(0, fx));
	const cy = Math.min(res - 1, Math.max(0, fy));
	const i0 = Math.min(res - 2, Math.floor(cx));
	const j0 = Math.min(res - 2, Math.floor(cy));
	const tx = cx - i0;
	const ty = cy - j0;
	const k00 = (j0 * res + i0) * 3;
	const k10 = k00 + 3;
	const k01 = k00 + res * 3;
	const k11 = k01 + 3;
	const w00 = (1 - tx) * (1 - ty);
	const w10 = tx * (1 - ty);
	const w01 = (1 - tx) * ty;
	const w11 = tx * ty;
	outP.set(P[k00] * w00 + P[k10] * w10 + P[k01] * w01 + P[k11] * w11, P[k00 + 1] * w00 + P[k10 + 1] * w10 + P[k01 + 1] * w01 + P[k11 + 1] * w11, P[k00 + 2] * w00 + P[k10 + 2] * w10 + P[k01 + 2] * w01 + P[k11 + 2] * w11);
	outN.set(N[k00] * w00 + N[k10] * w10 + N[k01] * w01 + N[k11] * w11, N[k00 + 1] * w00 + N[k10 + 1] * w10 + N[k01 + 1] * w01 + N[k11 + 1] * w11, N[k00 + 2] * w00 + N[k10 + 2] * w10 + N[k01 + 2] * w01 + N[k11 + 2] * w11).normalize();
	const ox = (fx - cx) * (2 * extent[0] / (res - 1));
	const oy = (fy - cy) * (2 * extent[1] / (res - 1));
	if (ox !== 0 || oy !== 0) {
		const ax = (P[k10] - P[k00]) / (2 * extent[0] / (res - 1));
		const ay = (P[k10 + 1] - P[k00 + 1]) / (2 * extent[0] / (res - 1));
		const az = (P[k10 + 2] - P[k00 + 2]) / (2 * extent[0] / (res - 1));
		const bx = (P[k01] - P[k00]) / (2 * extent[1] / (res - 1));
		const by = (P[k01 + 1] - P[k00 + 1]) / (2 * extent[1] / (res - 1));
		const bz = (P[k01 + 2] - P[k00 + 2]) / (2 * extent[1] / (res - 1));
		outP.x += ax * ox + bx * oy;
		outP.y += ay * ox + by * oy;
		outP.z += az * ox + bz * oy;
	}
}
const shellP = new THREE.Vector3();
const shellN = new THREE.Vector3();
/** One point through the shell map — handles, strands, anything that is not the mesh. */
function shellPoint(wrap, point, gap) {
	const z = point.z + gap;
	sampleWrap(wrap, point.x, point.y, shellP, shellN);
	return point.copy(shellP).addScaledVector(shellN, z);
}
// packages/paperlab/src/mount/rig.ts
/** How far the sticker sits off the surface — enough never to fight it for a pixel. */
const STICKER_GAP = .0025;
/** The skin it leaves, a hair above the skin it is drawn over. */
const REVEAL_GAP = 6e-4;
/** Height above the surface at which a point counts as no longer stuck. */
const LIFTED = .012;
/** Glue strands: columns along the front, rows of them into the gap. */
const STRAND_COLUMNS = 96;
const STRAND_LAYERS = 3;
const scratchP = new THREE.Vector3();
const scratchN = new THREE.Vector3();
const scratchQ = new THREE.Vector3();
const scratchT = new THREE.Vector3();
/** How far a freed sheet travels on the wind before it is gone, in world units. */
const FLY_DISTANCE = 2.8;
/** How high it rises on the way. */
const FLY_RISE = 1.1;
/** How far it first springs off the surface, along the normal, before the wind has it. */
const FLY_CLEAR = .18;
const flyC = new THREE.Vector3();
const flyA = new THREE.Vector3();
const flyB = new THREE.Vector3();
const flyN = new THREE.Vector3();
const flyT = new THREE.Vector3();
const flyS = new THREE.Vector3();
const flyUp = new THREE.Vector3();
const flySide = new THREE.Vector3();
const flyD = new THREE.Vector3();
const flyAxis = new THREE.Vector3();
const hostQ = new THREE.Quaternion();
const hostQInv = new THREE.Quaternion();
const flyQ = new THREE.Quaternion();
const spinQ = new THREE.Quaternion();
const flutterQ = new THREE.Quaternion();
const scratchA = /* @__PURE__ */ new Float32Array(3);
const scratchB = /* @__PURE__ */ new Float32Array(3);
/**
* Everything a mounted sheet needs besides itself: the lay-up, and the two
* things that exist only because the sheet is stuck to something.
*
* - The REVEAL — the patch of skin the sheet has come off, drawn cleaner and
*   glossier than the skin round it, so a viewer sees proof it was stuck. It
*   is laid up once, and the frame only moves the line where the sheet has
*   lifted.
* - The GLUE — strands of adhesive stretched across the gap at the peel
*   front while the glue is under tension. Each strand joins a point of the
*   sheet to the place on the skin that point was stuck to, which is the
*   only honest thing a glue strand can be.
*
* Plain objects, not components: the frame loop that moves the sheet moves
* these in the same pass, from the same stack, so they cannot be a frame
* apart from it.
*/
var MountRig = class {
	wrap;
	sheet;
	reveal;
	strands;
	revealUniforms = {
		uDir: { value: new THREE.Vector2(1, 0) },
		uFront: { value: -1e6 },
		uRelease: { value: 0 },
		uSheet: { value: new THREE.Vector2(1, 1) }
	};
	strandUniforms = { uTension: { value: 0 } };
	/** This frame's peel, if the stack has one — read by `shell` for the hinge. */
	lift = null;
	dirX = 1;
	dirY = 0;
	front = -1e6;
	constructor(wrap, sheet) {
		this.wrap = wrap;
		this.sheet = sheet;
		this.revealUniforms.uSheet.value.set(sheet.width, sheet.height);
		const reveal = new THREE.PlaneGeometry(sheet.width, sheet.height, 64, 64);
		const pos = reveal.attributes.position;
		for (let i = 0; i < pos.count; i++) {
			scratchQ.set(pos.getX(i), pos.getY(i), 0);
			shellPoint(wrap, scratchQ, REVEAL_GAP);
			pos.setXYZ(i, scratchQ.x, scratchQ.y, scratchQ.z);
		}
		reveal.computeVertexNormals();
		this.reveal = reveal;
		const count = 576;
		const strands = new THREE.BufferGeometry();
		strands.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
		strands.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
		strands.setAttribute("aStickerUv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
		const strand = new Float32Array(count * 3);
		const index = [];
		for (let k = 0; k < STRAND_LAYERS; k++) for (let c = 0; c < STRAND_COLUMNS; c++) {
			const v = (k * STRAND_COLUMNS + c) * 2;
			strand.set([
				c / 95,
				0,
				k
			], v * 3);
			strand.set([
				c / 95,
				1,
				k
			], (v + 1) * 3);
			if (c < 95) index.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
		}
		strands.setAttribute("aStrand", new THREE.BufferAttribute(strand, 3));
		strands.setIndex(index);
		this.strands = strands;
	}
	/**
	* Carry the sheet's flat positions onto the surface, in place, and record
	* how stuck each vertex is — the `aAttach` the press shading reads.
	*
	* Stuck paper is shell-mapped: its height goes along the normal where it
	* lies, so it hugs every curve. Paper a peel has LIFTED is not, and the
	* difference is the whole look of a peel on a curved object. Shell-mapped,
	* a flap held up off a lemon would bend round the fruit at height —
	* inflating as it went, like a balloon of sticker — when a sheet of vinyl
	* pulled off a curve goes straight. So a lifted point is placed RIGIDLY,
	* in the surface frame at the point of the peel front it left the surface
	* from: the bend and the flap keep exactly the shape the peel gave them,
	* swung to the angle the skin has at that front. A curve the flap no longer
	* touches is a curve it no longer follows.
	*
	* `base` is the flat rest pose, which is what says where each point was
	* stuck and therefore which point of the front it hinges from.
	*/
	shell(positions, base, attach, count, gap = STICKER_GAP) {
		const lift = this.lift;
		for (let v = 0; v < count; v++) {
			const i3 = v * 3;
			const z = positions[i3 + 2];
			if (attach) {
				const t = Math.min(1, Math.max(0, z / LIFTED));
				attach[v] = 1 - t * t * (3 - 2 * t);
			}
			if (lift) {
				const e = base[i3] * this.dirX + base[i3 + 1] * this.dirY;
				const s = this.front - e;
				if (s > 0 || lift.release > 0) {
					this.hinge(base[i3] + this.dirX * s, base[i3 + 1] + this.dirY * s, positions, i3, gap);
					continue;
				}
			}
			sampleWrap(this.wrap, positions[i3], positions[i3 + 1], scratchP, scratchN);
			const h = z + gap;
			positions[i3] = scratchP.x + scratchN.x * h;
			positions[i3 + 1] = scratchP.y + scratchN.y * h;
			positions[i3 + 2] = scratchP.z + scratchN.z * h;
		}
	}
	/**
	* Place a lifted point rigidly in the surface frame at the hinge `(hx, hy)`
	* — a point on the peel front, in flat space. The point's offset from the
	* hinge in the flat solution becomes the same offset along the surface's
	* own direction of peel there, and its height becomes height along the
	* normal there.
	*/
	hinge(hx, hy, out, i3, gap) {
		const wrap = this.wrap;
		sampleWrap(wrap, hx, hy, scratchP, scratchN);
		const step = .01;
		sampleWrap(wrap, hx + this.dirX * step, hy + this.dirY * step, scratchQ, scratchT);
		let tx = scratchQ.x - scratchP.x;
		let ty = scratchQ.y - scratchP.y;
		let tz = scratchQ.z - scratchP.z;
		const dn = tx * scratchN.x + ty * scratchN.y + tz * scratchN.z;
		tx -= scratchN.x * dn;
		ty -= scratchN.y * dn;
		tz -= scratchN.z * dn;
		const tl = Math.hypot(tx, ty, tz) || 1;
		tx /= tl;
		ty /= tl;
		tz /= tl;
		const along = (out[i3] - hx) * this.dirX + (out[i3 + 1] - hy) * this.dirY;
		const h = out[i3 + 2] + gap;
		out[i3] = scratchP.x + tx * along + scratchN.x * h;
		out[i3 + 1] = scratchP.y + ty * along + scratchN.y * h;
		out[i3 + 2] = scratchP.z + tz * along + scratchN.z * h;
	}
	/** One lifted-or-stuck point through the same mapping as the mesh — handles, strands. */
	place(bx, by, point) {
		scratchA[0] = point.x;
		scratchA[1] = point.y;
		scratchA[2] = point.z;
		scratchB[0] = bx;
		scratchB[1] = by;
		scratchB[2] = 0;
		this.shell(scratchA, scratchB, null, 1);
		point.set(scratchA[0], scratchA[1], scratchA[2]);
	}
	/** Move the reveal line and the glue to where this frame's peel has them. */
	update(stack, ctx) {
		const lift = findLift(stack);
		this.lift = lift;
		const reveal = this.revealUniforms;
		const strands = this.strandUniforms;
		if (!lift) {
			reveal.uFront.value = -1e6;
			reveal.uRelease.value = 0;
			strands.uTension.value = 0;
			return;
		}
		const a = lift.angle * Math.PI / 180;
		const dx = Math.cos(a);
		const dy = Math.sin(a);
		const half = (Math.abs(dx) * this.sheet.width + Math.abs(dy) * this.sheet.height) / 2;
		const f = -half + lift.front * 2 * half;
		this.dirX = dx;
		this.dirY = dy;
		this.front = f;
		reveal.uDir.value.set(dx, dy);
		reveal.uFront.value = f;
		reveal.uRelease.value = lift.release;
		const tension = lift.front > 0 && lift.release <= 0 ? lift.tension : 0;
		strands.uTension.value = tension;
		if (tension < .02) return;
		const px = -dy;
		const py = dx;
		const span = (Math.abs(px) * this.sheet.width + Math.abs(py) * this.sheet.height) / 2;
		const r = lift.radius * (1 - .35 * tension);
		const pos = this.strands.attributes.position;
		const nrm = this.strands.attributes.normal;
		const uv = this.strands.attributes.aStickerUv;
		const P = pos.array;
		const N = nrm.array;
		const U = uv.array;
		for (let k = 0; k < STRAND_LAYERS; k++) {
			const sigma = r * (.3 + .45 * k);
			for (let c = 0; c < STRAND_COLUMNS; c++) {
				const t = -span + 2 * span * c / 95;
				const x = dx * (f - sigma) + px * t;
				const y = dy * (f - sigma) + py * t;
				const u = x / this.sheet.width + .5;
				const w = y / this.sheet.height + .5;
				const v = (k * STRAND_COLUMNS + c) * 2;
				sampleWrap(this.wrap, x, y, scratchP, scratchN);
				put3(P, v * 3, scratchP);
				put3(N, v * 3, scratchN);
				scratchQ.set(x, y, 0);
				displacePoint(scratchQ, u, w, stack, ctx);
				this.place(x, y, scratchQ);
				put3(P, (v + 1) * 3, scratchQ);
				put3(N, (v + 1) * 3, scratchN);
				U[v * 2] = u;
				U[v * 2 + 1] = w;
				U[v * 2 + 2] = u;
				U[v * 2 + 3] = w;
			}
		}
		pos.needsUpdate = true;
		nrm.needsUpdate = true;
		uv.needsUpdate = true;
		this.strands.computeBoundingSphere();
	}
	/**
	* Carry a freed sheet away on the air, in place: `f` is how far through
	* the flight it is, 0 to 1. At 1 it is out of the shot, and the caller
	* stops drawing it.
	*
	* It springs off the surface along its own normal first, so it clears the
	* object it was stuck to, then the air takes it: out to one side, rising,
	* fluttering about the way it travels and turning over as it goes. The side
	* is the one the sticker was already on, so a sticker on the left of the
	* object leaves to the left and never flies back through it. One dead
	* centre takes its side from `seed`.
	*
	* Rigid, because a sticker off a lemon keeps the lemon's curve, and in the
	* WORLD, because the air does not care how the object leans. A pure
	* function of `f` like everything else a behavior drives: scrub back and
	* it flies back and sticks down.
	*/
	fly(positions, count, columns, f, host, seed) {
		if (f <= 0 || count < 3) return;
		flyC.set(0, 0, 0);
		for (let v = 0; v < count; v++) {
			flyC.x += positions[v * 3];
			flyC.y += positions[v * 3 + 1];
			flyC.z += positions[v * 3 + 2];
		}
		flyC.multiplyScalar(1 / count);
		const last = count - 1;
		flyA.fromArray(positions, (columns - 1) * 3).sub(flyB.fromArray(positions, 0));
		flyB.fromArray(positions, (last - columns + 1) * 3).sub(flyN.fromArray(positions, 0));
		flyN.crossVectors(flyA, flyB).normalize().negate();
		host.decompose(flyT, hostQ, flyS);
		hostQInv.copy(hostQ).invert();
		flyUp.set(0, 1, 0).applyQuaternion(hostQInv);
		const worldX = flyA.copy(flyC).applyMatrix4(host).x - flyT.x;
		const side = Math.abs(worldX) > .02 ? Math.sign(worldX) : seed % 2 === 0 ? 1 : -1;
		flySide.set(side, 0, 0).applyQuaternion(hostQInv);
		const clear = 1 - (1 - Math.min(1, f * 3)) ** 3;
		const carry = f * f;
		const gust = seed % 3 * .15;
		const out = Math.max(0, flyN.dot(flyA.set(0, 0, 1).applyQuaternion(hostQInv)));
		flyD.copy(flyN).multiplyScalar(FLY_CLEAR * clear * (.6 + .4 * out)).addScaledVector(flySide, FLY_DISTANCE * carry).addScaledVector(flyUp, FLY_RISE * (1 + gust) * (f * .7 + carry * .3) + Math.sin(f * Math.PI * 4) * .05 * (1 - f));
		flyAxis.copy(flySide).addScaledVector(flyUp, .3).normalize();
		flutterQ.setFromAxisAngle(flyAxis, Math.sin(f * Math.PI * 5 + seed) * .6 * Math.min(1, f * 4));
		flyAxis.copy(flyUp).addScaledVector(flySide, .5).normalize();
		spinQ.setFromAxisAngle(flyAxis, side * (1.2 + seed % 4 * .25) * Math.PI * carry);
		flyQ.copy(spinQ).multiply(flutterQ);
		for (let v = 0; v < count; v++) {
			const i3 = v * 3;
			flyA.fromArray(positions, i3).sub(flyC).applyQuaternion(flyQ).add(flyC).add(flyD);
			positions[i3] = flyA.x;
			positions[i3 + 1] = flyA.y;
			positions[i3 + 2] = flyA.z;
		}
	}
	dispose() {
		this.reveal.dispose();
		this.strands.dispose();
	}
};
function put3(out, at, v) {
	out[at] = v.x;
	out[at + 1] = v.y;
	out[at + 2] = v.z;
}
function findLift(stack) {
	if (!stack) return null;
	for (const instance of stack) if (instance.type === "lift" && instance.enabled !== false) return instance.options;
	return null;
}
// packages/paperlab/src/mount/Mount.tsx
/**
* Pores are fixed to the FRUIT, not the world: a bigger lemon has bigger
* pits. At the default size a pit is about a hundredth of the length.
*/
function skinScale(mount) {
	return {
		scale: 150 / mount.size,
		depth: .0013 * mount.size * mount.pores
	};
}
/**
* The object, built or loaded, and its surface for the sticker to be laid
* on. The lemon is synchronous; a model arrives when it has loaded, and is
* null until then — the sheet waits for it rather than floating in space
* for a frame and snapping on.
*/
function useMountHost(mount) {
	const object = mount?.object;
	const model = mount?.model ?? "";
	const size = mount?.size ?? 1;
	const pores = mount?.pores ?? 0;
	const hasMount = Boolean(mount);
	const [failed, setFailed] = useState("");
	const wantLemon = object === "lemon" || object === "model" && (!model || failed === model);
	const lemon = useMemo(() => {
		if (!wantLemon) return null;
		const geometry = createLemonGeometry({
			girth: .68,
			nipple: .7,
			lumps: .18,
			seed: 3
		});
		geometry.scale(size, size, size);
		geometry.computeBoundingBox();
		geometry.computeBoundingSphere();
		return {
			geometry,
			surface: new MountSurface(geometry)
		};
	}, [wantLemon, size]);
	useEffect(() => () => lemon?.geometry.dispose(), [lemon]);
	const [loaded, setLoaded] = useState(null);
	useEffect(() => {
		if (object !== "model" || !model) return;
		let cancelled = false;
		import("three/examples/jsm/loaders/GLTFLoader.js").then(({ GLTFLoader }) => {
			new GLTFLoader().load(model, (gltf) => {
				if (cancelled) return;
				const { root, surface } = normaliseModel(gltf.scene, size);
				setLoaded({
					key: `${model}|${size}`,
					root,
					surface
				});
			}, void 0, (error) => {
				if (cancelled) return;
				console.warn("[paperlab] mount.model did not load, so the sheet is on the lemon instead:", error);
				setFailed(model);
			});
		});
		return () => {
			cancelled = true;
		};
	}, [
		object,
		model,
		size
	]);
	return useMemo(() => {
		if (!hasMount) return null;
		if (lemon) return {
			surface: lemon.surface,
			lemon: lemon.geometry,
			model: null,
			skin: skinScale({
				size,
				pores
			}),
			halfLength: size / 2
		};
		if (loaded && loaded.key === `${model}|${size}`) {
			const box = loaded.surface.bounds;
			return {
				surface: loaded.surface,
				lemon: null,
				model: loaded.root,
				skin: null,
				halfLength: (box.max.y - box.min.y) / 2
			};
		}
		return null;
	}, [
		hasMount,
		lemon,
		loaded,
		model,
		size,
		pores
	]);
}
/**
* Scale a loaded scene so its longest side is `size`, centre it on the
* origin, and collect every mesh into one surface for the sticker.
*
* Every vertex is read where it is DRAWN, through its skin and morph
* targets (`getVertexPosition`), not where it sits in the buffer: a rigged
* model's buffer holds its bind pose, which can be scaled, turned or simply
* elsewhere, and a sticker laid on the bind pose floats beside the model the
* viewer sees.
*/
function normaliseModel(scene, size) {
	scene.updateMatrixWorld(true);
	const box = new THREE.Box3().setFromObject(scene, true);
	const extent = box.getSize(new THREE.Vector3());
	const scale = size / Math.max(extent.x, extent.y, extent.z, 1e-6);
	const centre = box.getCenter(new THREE.Vector3());
	const root = new THREE.Group();
	scene.position.sub(centre);
	root.add(scene);
	root.scale.setScalar(scale);
	root.updateMatrixWorld(true);
	const positions = [];
	const indices = [];
	const v = new THREE.Vector3();
	root.traverse((node) => {
		const mesh = node;
		if (!mesh.isMesh || !mesh.visible) return;
		mesh.castShadow = true;
		mesh.receiveShadow = true;
		const geometry = mesh.geometry;
		const pos = geometry.attributes.position;
		if (!pos) return;
		const base = positions.length / 3;
		for (let i = 0; i < pos.count; i++) {
			mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld);
			positions.push(v.x, v.y, v.z);
		}
		if (geometry.index) for (let i = 0; i < geometry.index.count; i++) indices.push(base + geometry.index.getX(i));
		else for (let i = 0; i < pos.count; i++) indices.push(base + i);
	});
	const merged = new THREE.BufferGeometry();
	const flat = new Float32Array(positions);
	const index = new Uint32Array(indices);
	merged.setAttribute("position", new THREE.BufferAttribute(flat, 3));
	merged.setAttribute("normal", new THREE.BufferAttribute(weldedNormals(flat, index, size), 3));
	merged.setIndex(new THREE.BufferAttribute(index, 1));
	const surface = new MountSurface(merged);
	merged.dispose();
	return {
		root,
		surface
	};
}
const SKIN_VERTEX = `
varying vec3 vSkinPos;
void main() {
  vSkinPos = position;
}
`;
const SKIN_FRAGMENT = `
uniform vec3 uSkinColor;
uniform float uPoreScale;
uniform float uPoreDepth;
uniform float uHalfLength;
varying vec3 vSkinPos;
${SKIN_GLSL}
void main() {
  float pores = plSkinPores(vSkinPos * uPoreScale);
  float height = uPoreDepth * (-pores + (plSkinValue(vSkinPos * uPoreScale * 0.18) - 0.5) * 0.35);
  float axial = clamp(vSkinPos.y / uHalfLength, -1.0, 1.0);
  csm_DiffuseColor = vec4(plSkinAlbedo(vSkinPos, uSkinColor, pores, axial), 1.0);
  // The skin between the pits is waxy; the pits are matte.
  csm_Roughness = mix(0.4, 0.66, pores);
  csm_FragNormal = plSkinPerturb(csm_FragNormal, height, -vViewPosition);
}
`;
/** The lemon, in its skin. */
function Lemon({ host, color }) {
	const uniforms = useMemo(() => ({
		uSkinColor: { value: new THREE.Color() },
		uPoreScale: { value: 60 },
		uPoreDepth: { value: 0 },
		uHalfLength: { value: 1 }
	}), []);
	uniforms.uSkinColor.value.set(color);
	uniforms.uPoreScale.value = host.skin?.scale ?? 60;
	uniforms.uPoreDepth.value = host.skin?.depth ?? 0;
	uniforms.uHalfLength.value = host.halfLength;
	if (!host.lemon) return null;
	return /* @__PURE__ */ jsx("mesh", {
		geometry: host.lemon,
		castShadow: true,
		receiveShadow: true,
		children: /* @__PURE__ */ jsx(React_default, {
			baseMaterial: THREE.MeshPhysicalMaterial,
			vertexShader: SKIN_VERTEX,
			fragmentShader: SKIN_FRAGMENT,
			uniforms,
			roughness: .45,
			clearcoat: .55,
			clearcoatRoughness: .28,
			metalness: 0
		})
	});
}
const REVEAL_VERTEX = `
varying vec3 vSkinPos;
varying vec2 vStickerUv;
void main() {
  vSkinPos = position;
  vStickerUv = uv;
}
`;
const REVEAL_FRAGMENT = `
uniform vec3 uSkinColor;
uniform float uPoreScale;
uniform float uPoreDepth;
uniform float uHalfLength;
uniform float uSkin;
uniform float uReveal;
uniform vec2 uDir;
uniform float uFront;
uniform float uRelease;
uniform vec2 uSheet;
uniform sampler2D uCut;
uniform float uHasCut;
varying vec3 vSkinPos;
varying vec2 vStickerUv;
${SKIN_GLSL}
void main() {
  // Only where the sheet has come off, and only inside its outline.
  vec2 local = (vStickerUv - 0.5) * uSheet;
  float gone = uRelease > 0.0 ? 1.0 : smoothstep(-0.0015, 0.0015, uFront - dot(local, uDir));
  float cut = uHasCut > 0.5 ? smoothstep(0.35, 0.65, texture2D(uCut, vStickerUv).a) : 1.0;
  float mask = gone * cut * uReveal;
  if (mask <= 0.002) discard;

  // A trace of adhesive: faint, milky, and thickest toward the outline where
  // the glue was pressed hardest at the cut.
  float edge = uHasCut > 0.5 ? 1.0 - smoothstep(0.55, 0.98, texture2D(uCut, vStickerUv).a) : 0.0;
  float residue = (plSkinValue(vSkinPos * 60.0) * 0.6 + plSkinValue(vSkinPos * 190.0) * 0.4);
  residue = smoothstep(0.45, 0.85, residue) * 0.5 + edge * 0.5;

  if (uSkin > 0.5) {
    // The skin that was under it: protected from the air and pressed flat,
    // so paler, glossier, and with its pits half filled.
    float pores = plSkinPores(vSkinPos * uPoreScale);
    float height = uPoreDepth * 0.45 * (-pores + (plSkinValue(vSkinPos * uPoreScale * 0.18) - 0.5) * 0.35);
    float axial = clamp(vSkinPos.y / uHalfLength, -1.0, 1.0);
    vec3 skin = plSkinAlbedo(vSkinPos, uSkinColor, pores * 0.5, axial);
    // Paler and a touch greener: out of the light, and the oil wiped off.
    float lum = dot(skin, vec3(0.299, 0.587, 0.114));
    skin = mix(skin, vec3(lum), 0.12);
    skin = mix(skin, vec3(1.0, 0.98, 0.84), 0.08) * vec3(0.99, 1.01, 0.96);
    skin = mix(skin, vec3(0.9, 0.88, 0.8), residue * 0.1);
    csm_DiffuseColor = vec4(skin, mask);
    csm_Roughness = mix(0.1, 0.3, residue);
    csm_FragNormal = plSkinPerturb(csm_FragNormal, height, -vViewPosition);
  } else {
    // Someone else's material underneath: say it with gloss and a haze.
    csm_DiffuseColor = vec4(vec3(0.92, 0.91, 0.87), mask * (0.08 + residue * 0.18));
    csm_Roughness = 0.14;
  }
}
`;
/** The skin the sheet has come off: cleaner, glossier, and a trace of glue. */
function RevealPatch({ rig, host, mount, cut, meshRef }) {
	const uniforms = useMemo(() => ({
		...rig.revealUniforms,
		uSkinColor: { value: new THREE.Color() },
		uPoreScale: { value: 60 },
		uPoreDepth: { value: 0 },
		uHalfLength: { value: 1 },
		uSkin: { value: 1 },
		uReveal: { value: 1 },
		uCut: { value: null },
		uHasCut: { value: 0 }
	}), [rig]);
	uniforms.uSkinColor.value.set(mount.color);
	uniforms.uPoreScale.value = host.skin?.scale ?? 60;
	uniforms.uPoreDepth.value = host.skin?.depth ?? 0;
	uniforms.uHalfLength.value = host.halfLength;
	uniforms.uSkin.value = host.lemon ? 1 : 0;
	uniforms.uReveal.value = mount.reveal;
	uniforms.uCut.value = cut;
	uniforms.uHasCut.value = cut ? 1 : 0;
	return /* @__PURE__ */ jsx("mesh", {
		ref: meshRef,
		geometry: rig.reveal,
		receiveShadow: true,
		renderOrder: 1,
		children: /* @__PURE__ */ jsx(React_default, {
			baseMaterial: THREE.MeshPhysicalMaterial,
			vertexShader: REVEAL_VERTEX,
			fragmentShader: REVEAL_FRAGMENT,
			uniforms,
			transparent: true,
			depthWrite: false,
			polygonOffset: true,
			polygonOffsetFactor: -1,
			polygonOffsetUnits: -2,
			clearcoat: 1,
			clearcoatRoughness: .12,
			metalness: 0
		})
	});
}
const STRAND_VERTEX = `
attribute vec3 aStrand;
attribute vec2 aStickerUv;
varying vec3 vStrand;
varying vec2 vStickerUv;
void main() {
  vStrand = aStrand;
  vStickerUv = aStickerUv;
}
`;
const STRAND_FRAGMENT = `
uniform float uTension;
uniform sampler2D uCut;
uniform float uHasCut;
varying vec3 vStrand;
varying vec2 vStickerUv;
float plStrandHash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
void main() {
  if (uTension <= 0.0) discard;
  if (vStickerUv.x < 0.0 || vStickerUv.x > 1.0 || vStickerUv.y < 0.0 || vStickerUv.y > 1.0) discard;
  float inside = uHasCut > 0.5 ? smoothstep(0.4, 0.7, texture2D(uCut, vStickerUv).a) : 1.0;
  // Strands: a few hundred across the front, each its own width, most of
  // them already snapped further back from the front.
  float cells = 260.0 - vStrand.z * 70.0;
  float cell = floor(vStrand.x * cells);
  float h = plStrandHash(cell + vStrand.z * 17.0);
  float alive = step(0.35 + vStrand.z * 0.2, h);
  float across = abs(fract(vStrand.x * cells) - 0.5) * 2.0;
  // A strand necks in the middle as it is drawn out.
  float neck = mix(0.9, 0.35, sin(vStrand.y * 3.14159));
  float body = 1.0 - smoothstep(neck * 0.6, neck, across);
  float fade = smoothstep(0.0, 0.1, vStrand.y) * smoothstep(1.0, 0.85, vStrand.y);
  float a = uTension * inside * alive * body * mix(0.85, 0.5, vStrand.z);
  a *= 0.55 + 0.45 * fade;
  if (a < 0.02) discard;
  csm_DiffuseColor = vec4(vec3(0.94, 0.93, 0.88), a);
}
`;
/** The glue, stretched across the gap at the peel front while it holds. */
function GlueStrands({ rig, cut, meshRef }) {
	const uniforms = useMemo(() => ({
		...rig.strandUniforms,
		uCut: { value: null },
		uHasCut: { value: 0 }
	}), [rig]);
	uniforms.uCut.value = cut;
	uniforms.uHasCut.value = cut ? 1 : 0;
	return /* @__PURE__ */ jsx("mesh", {
		ref: meshRef,
		geometry: rig.strands,
		frustumCulled: false,
		renderOrder: 2,
		children: /* @__PURE__ */ jsx(React_default, {
			baseMaterial: THREE.MeshPhysicalMaterial,
			vertexShader: STRAND_VERTEX,
			fragmentShader: STRAND_FRAGMENT,
			uniforms,
			transparent: true,
			depthWrite: false,
			side: THREE.DoubleSide,
			roughness: .2,
			clearcoat: 1,
			metalness: 0
		})
	});
}
/** The resolution a sticker on the object is painted at, as a fraction of a sheet's. */
const STICKER_TEXTURE_SCALE = .5;
/** How tightly a hand-peeled sticker bends back, and how far it is pulled up. */
const PEEL_RADIUS = .028;
const PEEL_FLAP = 150;
/** Past this the release plays on its own clock — the same snap the `sticker` behavior commits to. */
const PEEL_COMMIT = STICKER_RELEASE_AT * .985;
const dragPlane$1 = new THREE.Plane();
const dragHit = new THREE.Vector3();
const dragNormal = new THREE.Vector3();
const dragOrigin = new THREE.Vector3();
/**
* One of the stickers on the object, and every one of them can be peeled.
*
* Take hold of it anywhere and pull: the direction you pull is the direction
* the peel runs, the distance is how far it has got, and the glue fights on
* the way exactly as the `sticker` behavior does (`stickerFront` is shared, so
* a hand-peeled sticker and a scrubbed one catch in the same places). Push
* back and it goes back down. Pull it past the last edge and it lets go on
* its own.
*
* Its peel is the viewer's, not the config's: it lives here and nowhere
* else, the way a handle drag does, so peeling a sticker to look under it
* does not rewrite the preset. The config says where the stickers ARE.
*/
function PeelableSticker({ sticker, host, mount, press, gap, interactive, recall, seed }) {
	const sheet = useMemo(() => ({
		width: sticker.width,
		height: sticker.height,
		thickness: .05,
		segments: 40,
		cornerRadius: 0
	}), [sticker.width, sticker.height]);
	const surface = useMemo(() => surfaceSchema.parse({ dieCut: { margin: sticker.margin } }), [sticker.margin]);
	const content = useMemo(() => ({
		type: "image",
		src: sticker.src,
		fit: "contain"
	}), [sticker.src]);
	const stock = getStock("sticker");
	const texture = useContentTexture(content, sheet, stock, surface.dieCut, STICKER_TEXTURE_SCALE);
	const controls = useThree((s) => s.controls);
	const { width, height, azimuth, elevation, roll } = sticker;
	const built = useMemo(() => {
		const reach = Math.max(width, height) * 1.25;
		const rig = new MountRig(buildWrap(host.surface, {
			azimuth,
			elevation,
			roll
		}, width / 2 + reach, height / 2 + reach, 41, [width / 2, height / 2]), {
			width,
			height
		});
		const geometry = new THREE.PlaneGeometry(width, height, 40, 40);
		const count = geometry.attributes.position.count;
		geometry.setAttribute("aAttach", new THREE.BufferAttribute(new Float32Array(count).fill(1), 1));
		return {
			rig,
			geometry,
			base: Float32Array.from(geometry.attributes.position.array)
		};
	}, [
		host.surface,
		width,
		height,
		azimuth,
		elevation,
		roll
	]);
	useEffect(() => () => {
		built.geometry.dispose();
		built.rig.dispose();
	}, [built]);
	const peel = useRef({
		progress: 0,
		angle: 0,
		dirty: true,
		grab: null
	});
	const tween = useRef(null);
	useEffect(() => {
		peel.current.dirty = true;
	}, [built]);
	useEffect(() => () => void tween.current?.kill(), []);
	useEffect(() => {
		const state = peel.current;
		if (recall === 0 || state.progress < .999) return;
		tween.current?.kill();
		const back = { p: state.progress };
		tween.current = gsap.to(back, {
			p: 0,
			duration: 1.8,
			ease: "power1.inOut",
			onUpdate: () => {
				state.progress = back.p;
				state.dirty = true;
			}
		});
	}, [recall]);
	const liftOptions = useMemo(() => ({
		angle: 0,
		front: 0,
		radius: PEEL_RADIUS,
		flap: PEEL_FLAP,
		tension: 0,
		release: 0
	}), []);
	const stack = useMemo(() => [{
		type: "lift",
		options: liftOptions
	}], [liftOptions]);
	const scratch = useMemo(() => new THREE.Vector3(), []);
	const uvScratch = useMemo(() => new THREE.Vector2(), []);
	const meshRef = useRef(null);
	const revealRef = useRef(null);
	const strandsRef = useRef(null);
	useFrame(() => {
		const state = peel.current;
		if (!state.dirty) return;
		state.dirty = false;
		const { front, tension, release, fly } = stickerFront(state.progress, mount.tack);
		liftOptions.angle = state.angle;
		liftOptions.front = front;
		liftOptions.tension = tension;
		liftOptions.release = release;
		const { geometry, base, rig } = built;
		const position = geometry.attributes.position;
		const attach = geometry.attributes.aAttach;
		const out = position.array;
		const ctx = {
			t: 0,
			sheet: {
				width: sticker.width,
				height: sticker.height
			}
		};
		const deformer = getDeformer("lift");
		for (let v = 0; v < position.count; v++) {
			const i3 = v * 3;
			scratch.set(base[i3], base[i3 + 1], 0);
			if (state.progress > 0) deformer.displace(scratch, uvScratch, liftOptions, ctx);
			out[i3] = scratch.x;
			out[i3 + 1] = scratch.y;
			out[i3 + 2] = scratch.z;
		}
		rig.update(state.progress > 0 ? stack : null, ctx);
		rig.shell(out, base, attach.array, position.count, gap);
		const mesh = meshRef.current;
		const parent = mesh?.parent;
		if (fly > 0 && parent) {
			parent.updateWorldMatrix(true, false);
			rig.fly(out, position.count, 41, fly, parent.matrixWorld, seed);
		}
		if (mesh) hide(mesh, fly >= .999);
		position.needsUpdate = true;
		attach.needsUpdate = true;
		geometry.computeVertexNormals();
		geometry.computeBoundingSphere();
		if (revealRef.current) revealRef.current.visible = state.progress > 0;
		if (strandsRef.current) strandsRef.current.visible = tension > 0;
	});
	/** The pointer, in the sticker's own flat space: on the tangent plane where it is stuck. */
	const flatPoint = (e) => {
		const parent = e.object.parent;
		if (!parent) return null;
		const wrap = built.rig.wrap;
		parent.updateWorldMatrix(true, false);
		dragNormal.copy(wrap.normal).transformDirection(parent.matrixWorld);
		dragOrigin.copy(wrap.origin).applyMatrix4(parent.matrixWorld);
		dragPlane$1.setFromNormalAndCoplanarPoint(dragNormal, dragOrigin);
		if (!e.ray.intersectPlane(dragPlane$1, dragHit)) return null;
		parent.worldToLocal(dragHit).sub(wrap.origin);
		return {
			x: dragHit.dot(wrap.axisX),
			y: dragHit.dot(wrap.axisY)
		};
	};
	const release = (e) => {
		const state = peel.current;
		if (!state.grab) return;
		state.grab = null;
		if (controls) controls.enabled = true;
		e.target.releasePointerCapture?.(e.pointerId);
	};
	const handlers = interactive ? {
		onPointerOver: (e) => {
			e.stopPropagation();
			document.body.style.cursor = "grab";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		},
		onPointerDown: (e) => {
			const at = flatPoint(e);
			if (!at) return;
			e.stopPropagation();
			tween.current?.kill();
			const state = peel.current;
			state.grab = {
				x: at.x,
				y: at.y,
				from: state.progress,
				started: state.progress > 0
			};
			if (controls) controls.enabled = false;
			document.body.style.cursor = "grabbing";
			e.target.setPointerCapture?.(e.pointerId);
		},
		onPointerMove: (e) => {
			const state = peel.current;
			const grab = state.grab;
			if (!grab) return;
			const at = flatPoint(e);
			if (!at) return;
			const vx = at.x - grab.x;
			const vy = at.y - grab.y;
			if (!grab.started) {
				if (Math.hypot(vx, vy) < .012) return;
				state.angle = Math.atan2(vy, vx) * 180 / Math.PI;
				grab.started = true;
			}
			const a = state.angle * Math.PI / 180;
			const dx = Math.cos(a);
			const dy = Math.sin(a);
			const half = (Math.abs(dx) * sticker.width + Math.abs(dy) * sticker.height) / 2;
			const along = vx * dx + vy * dy;
			const next = Math.min(1, Math.max(0, grab.from + along / (4 * half) * STICKER_RELEASE_AT));
			state.progress = next;
			state.dirty = true;
			if (next >= PEEL_COMMIT && grab.from < PEEL_COMMIT) {
				release(e);
				const snap = { p: next };
				tween.current = gsap.to(snap, {
					p: 1,
					duration: 3,
					ease: "none",
					onUpdate: () => {
						state.progress = snap.p;
						state.dirty = true;
					}
				});
			}
		},
		onPointerUp: release,
		onPointerCancel: release
	} : {};
	if (!sticker.src) return null;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("mesh", {
			ref: meshRef,
			geometry: built.geometry,
			receiveShadow: true,
			castShadow: true,
			frustumCulled: false,
			...handlers,
			children: /* @__PURE__ */ jsx(PaperMaterial, {
				stock,
				texture,
				surface,
				thickness: .05,
				sheet,
				press
			})
		}),
		/* @__PURE__ */ jsx(RevealPatch, {
			rig: built.rig,
			host,
			mount,
			cut: texture,
			meshRef: revealRef
		}),
		/* @__PURE__ */ jsx(GlueStrands, {
			rig: built.rig,
			cut: texture,
			meshRef: strandsRef
		})
	] });
}
/**
* Stop drawing a mesh, and stop it being hit: three raycasts an invisible
* mesh as readily as a visible one, and a sticker that has flown out of the
* shot must not go on taking the clicks meant for what is behind it.
*/
function hide(mesh, hidden) {
	if (mesh.visible === !hidden) return;
	mesh.visible = !hidden;
	if (hidden) mesh.raycast = () => {};
	else delete mesh.raycast;
}
/**
* Everything on the object that is not the sheet: the object itself, the
* collection already stuck to it, and — when there is a rig — the skin the
* sheet leaves and the glue it pulls.
*
* A sticker peeled off flies away and is gone; click the object and every
* one that has gone comes back.
*/
function MountScene({ mount, host, rig, cut, press, interactive = false }) {
	const [recall, setRecall] = useState(0);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("group", {
			onClick: interactive ? (e) => {
				if (e.delta > 6) return;
				e.stopPropagation();
				setRecall((n) => n + 1);
			} : void 0,
			children: [host.lemon ? /* @__PURE__ */ jsx(Lemon, {
				host,
				color: mount.color
			}) : null, host.model ? /* @__PURE__ */ jsx("primitive", { object: host.model }) : null]
		}),
		mount.stickers.map((sticker, i) => /* @__PURE__ */ jsx(PeelableSticker, {
			sticker,
			host,
			mount,
			press,
			gap: .0012 + i * 3e-4,
			interactive,
			recall,
			seed: i + 1
		}, i)),
		rig ? /* @__PURE__ */ jsx(RevealPatch, {
			rig,
			host,
			mount,
			cut
		}) : null,
		rig ? /* @__PURE__ */ jsx(GlueStrands, {
			rig,
			cut
		}) : null
	] });
}
// packages/paperlab/src/PaperMesh.tsx
/**
* Everything {@link resolveConfig} reads, as a plain tuple.
*
* Compared with {@link useStable} rather than serialized: a dependency array
* is evaluated on EVERY render, and `content` can hold a whole bitmap as a
* data URL, so a `JSON.stringify` here was megabytes of garbage per frame of
* a slider drag. (There was a `resolveConfigKey` exporting the string form
* for consumers to key their own caches on; it was never part of the package
* entry, so no consumer could reach it, and nothing else uses it now.)
*/
function configInputs(props) {
	return [
		props.preset ?? null,
		props.sheet ?? null,
		props.stock ?? null,
		props.content ?? null,
		props.behavior ?? null,
		props.deformers ?? null,
		props.surface ?? null,
		props.memory ?? null,
		props.scene ?? null,
		props.physics ?? null,
		props.mount ?? null,
		props.onTwos ?? null
	];
}
/** Resolve once, and again only when the inputs actually differ. */
function useResolvedConfig(props) {
	const inputs = useStable(configInputs(props));
	return useMemo(() => resolveConfig(props), [inputs]);
}
/** Resolve preset + prop overrides into a validated config. */
function resolveConfig(props) {
	const base = props.preset ? typeof props.preset === "string" ? getPreset(props.preset) : parsePreset(props.preset) : paperConfigSchema.parse({});
	const overrides = {};
	if (props.sheet) overrides.sheet = {
		...base.sheet,
		...props.sheet
	};
	if (props.stock) overrides.stock = props.stock;
	if (props.content) overrides.content = props.content;
	if (props.behavior) overrides.behavior = props.behavior;
	if (props.deformers) overrides.deformers = props.deformers;
	if (props.surface) overrides.surface = {
		...base.surface,
		...props.surface
	};
	if (props.memory) overrides.memory = {
		...base.memory,
		...props.memory
	};
	if (props.scene) overrides.scene = {
		...base.scene,
		...props.scene
	};
	if (props.physics) overrides.physics = props.physics;
	if (props.mount) overrides.mount = props.mount;
	if (props.onTwos !== void 0) overrides.onTwos = props.onTwos;
	return paperConfigSchema.parse(mergeConfig(base, overrides));
}
/** Cloth grids cap their resolution — 5k verlet particles is the budget ceiling. */
const CLOTH_MAX_SEGMENTS = 28;
/** Where `'auto'` probes a behavior's sweep. Endpoints matter most — a play
*  usually starts or ends at its tightest. */
const PROGRESS_SAMPLES$1 = [
	0,
	.25,
	.5,
	.75,
	1
];
const dragPlane = new THREE.Plane();
const dragPoint = new THREE.Vector3();
const planeNormal = new THREE.Vector3();
const anchorScratch = new THREE.Vector3();
const worldScratch = new THREE.Vector3();
const quatScratch = new THREE.Quaternion();
const DEG$2 = Math.PI / 180;
/**
* The atom: one sheet of paper, hero-mode CPU path. The cloth sim solves the
* particles and the deformer stack runs over them — both, not either; only a
* strip owns its vertices outright. GSAP owns animated values; useFrame owns
* geometry writes.
*/
const PaperMesh = forwardRef(function PaperMesh(props, ref) {
	const resolved = useResolvedConfig(props);
	const reduced = usePrefersReducedMotion(props.reducedMotion);
	const statesLive = Boolean(resolved.states) && props.stateTriggers !== false;
	const { config, machine, state: machineState } = usePaperStates(resolved, statesLive, reduced, props.onStateAction, props.onStateChange);
	const behavior = config.behavior ? getBehavior(config.behavior.type) : null;
	const machineRef = useRef(null);
	machineRef.current = machine;
	const resolvedRef = useRef(resolved);
	resolvedRef.current = resolved;
	const simKind = !reduced && typeof config.physics === "object" ? config.physics.type : null;
	const isCloth = simKind === "cloth";
	const isStrip = simKind === "strip";
	const idle = !reduced && typeof config.physics === "string" && config.physics !== "none" ? getIdlePreset(config.physics) : null;
	const meshRef = useRef(null);
	const groupRef = useRef(null);
	const handleRefs = useRef([]);
	const overridesRef = useRef({});
	const dirtyRef = useRef(true);
	const playingRef = useRef(false);
	const tweenRef = useRef(null);
	const draggingRef = useRef(null);
	/** Where the first handle is in the sheet's flat space this frame, and a sheet-grab's offset from it. */
	const handleFlat = useRef({
		x: 0,
		y: 0
	});
	const dragOffset = useRef({
		x: 0,
		y: 0
	});
	const configRef = useRef(config);
	configRef.current = config;
	/**
	* The caller's rotation with the preset's `scene.turn` folded in.
	*
	* Additive, and about Y: `turn` is how the composition wants to be READ
	* (see `sceneSchema.turn`), while the prop is where the caller has decided
	* to put this paper. A preset does not get to overrule that, so it leans on
	* top of it.
	*/
	const baseRotation = useMemo(() => {
		const [rx, ry, rz] = props.rotation ?? [
			0,
			0,
			0
		];
		return [
			rx,
			ry + config.scene.turn * Math.PI / 180,
			rz
		];
	}, [props.rotation, config.scene.turn]);
	const controls = useThree((s) => s.controls);
	const camera = useThree((s) => s.camera);
	const behaviorKey = JSON.stringify(config.behavior ?? null);
	const deformersKey = JSON.stringify(config.deformers ?? null);
	const sheetKey = JSON.stringify(config.sheet);
	/**
	* What the SHAPE path needs to know about physics, and nothing more.
	*
	* Deliberately not `JSON.stringify(config.physics)`. A simulation's config
	* is live — `strip.scroll` is rewritten every single frame by the host —
	* and a key that moves every frame re-runs the segment probe, hands the
	* geometry memo fresh array identities, rebuilds the geometry, and through
	* it rebuilds the sim, which throws away everything the sim had integrated.
	* A scroll-driven roll pinned to its own starting tail forever, sixty times
	* a second.
	*
	* Nothing downstream of here reads a sim's VALUES: an object-shaped physics
	* means there is no deformer stack at all, so the only thing that can change
	* the shape path is whether a sim is present and which one.
	*/
	const physicsKey = typeof config.physics === "object" ? config.physics.type : config.physics;
	/** Stuck to something. The schema keeps a mounted sheet off the simulations. */
	const mounted = Boolean(config.mount);
	/**
	* The crease LINES, without their depths.
	*
	* Depth is exactly the part that moves while you are folding, and the only
	* thing downstream of this key is the geometry probe — which does not care.
	* `fold`'s appetite for segments is set by its hinge radius and its
	* direction, never by how far it has closed, so a crease deepening from 2°
	* to 20° cannot change the answer. Keying on the depth too would rebuild
	* the geometry on every frame of every fold, and take the sim and the
	* base-position buffer down with it — the same trap `physicsKey` above
	* exists to avoid.
	*/
	const memoryKey = config.memory.creases.map((c) => `${c.angle}:${c.offset}`).join("|");
	/**
	* The creases WITH their depths — what the sheet is actually carrying.
	*
	* The lines-only key above cannot serve here, and the difference is the
	* whole reason there are two. Dragging a crease deeper changes no line, so
	* a lines-only key never fires: the tracker would go on holding the array
	* it was handed when the crease was created, the shading would follow the
	* edit (it reads config) and the geometry would not, and the depth slider
	* would darken the mark without bending the paper.
	*/
	const creaseKey = config.memory.creases.map((c) => `${c.angle}:${c.offset}:${c.depth}`).join("|");
	/**
	* The sheet's live memory. Seeded from config and updated in the frame
	* loop; `onCrease` is how it gets back to config.
	*/
	const creasesRef = useRef(null);
	creasesRef.current ??= new CreaseTracker(config.memory.creases);
	const creases = creasesRef.current;
	useEffect(() => {
		if (!draggingRef.current && !playingRef.current) overridesRef.current = {};
		creases.reset();
		dirtyRef.current = true;
	}, [
		behaviorKey,
		deformersKey,
		sheetKey,
		physicsKey
	]);
	useEffect(() => {
		creases.adopt(configRef.current.memory.creases);
		dirtyRef.current = true;
	}, [creaseKey]);
	const { minSegments, autoSegments, animatedStack } = useMemo(() => {
		const cfg = configRef.current;
		const probe = withMemory(buildStack(cfg, {}), cfg);
		if (!probe) return {
			minSegments: [2, 2],
			autoSegments: [8, 8],
			animatedStack: false
		};
		const want = stackAutoSegments(probe, cfg.sheet);
		let animated = stackIsAnimated(probe);
		if (cfg.behavior && !cfg.deformers) {
			const param = getBehavior(cfg.behavior.type).progressParam;
			for (const p of PROGRESS_SAMPLES$1) {
				const at = withMemory(buildStack(cfg, { [param]: p }), cfg);
				if (!at) continue;
				const [x, y] = stackAutoSegments(at, cfg.sheet);
				if (x > want[0]) want[0] = x;
				if (y > want[1]) want[1] = y;
				animated ||= stackIsAnimated(at);
			}
		}
		return {
			minSegments: stackMinSegments(probe, cfg.sheet),
			autoSegments: want,
			animatedStack: animated
		};
	}, [
		behaviorKey,
		deformersKey,
		physicsKey,
		memoryKey
	]);
	const geometry = useMemo(() => {
		if (isStrip) {
			const strip = configRef.current.physics;
			const nodes = stripNodeCount(config.sheet.height, strip.perforation);
			return new THREE.PlaneGeometry(config.sheet.width, config.sheet.height, 1, nodes - 1);
		}
		if (!isCloth) {
			const sheet = createSheetGeometry(config.sheet, minSegments, autoSegments);
			if (mounted) {
				const count = sheet.attributes.position.count;
				sheet.setAttribute("aAttach", new THREE.BufferAttribute(new Float32Array(count).fill(1), 1));
			}
			return sheet;
		}
		const [sx, sy] = resolveSegments(config.sheet, minSegments);
		const capped = Math.min(Math.max(sx, sy), CLOTH_MAX_SEGMENTS);
		return new THREE.PlaneGeometry(config.sheet.width, config.sheet.height, capped, capped);
	}, [
		sheetKey,
		minSegments,
		autoSegments,
		isCloth,
		isStrip,
		isStrip ? config.physics.perforation : 0,
		mounted
	]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	const basePositions = useMemo(() => Float32Array.from(geometry.attributes.position.array), [geometry]);
	const stripSim = useMemo(() => {
		if (!isStrip) return null;
		const strip = configRef.current.physics;
		return new StripSim(config.sheet.height, config.sheet.width, {
			scroll: strip.scroll,
			tightness: strip.tightness,
			core: strip.core,
			tail: strip.tail,
			perforation: strip.perforation,
			crease: strip.crease,
			stiffness: strip.stiffness,
			drag: strip.drag,
			gravity: strip.gravity,
			floor: strip.floor,
			inertia: strip.inertia
		});
	}, [geometry, isStrip]);
	const lastSimRef = useRef(null);
	const sim = useMemo(() => {
		if (!isCloth) return null;
		const cloth = configRef.current.physics;
		const next = new ClothSim(geometry.parameters.widthSegments + 1, geometry.parameters.heightSegments + 1, config.sheet.width, config.sheet.height, cloth.pins, {
			stiffness: cloth.stiffness,
			gravity: cloth.gravity,
			wind: cloth.wind,
			floor: cloth.floor
		});
		next.adopt(lastSimRef.current);
		return next;
	}, [
		geometry,
		isCloth,
		isCloth ? config.physics.pins : ""
	]);
	useEffect(() => {
		lastSimRef.current = sim;
	}, [sim]);
	const coupling = useMemo(() => sim ? new DamageCoupling(sim) : null, [sim]);
	const stock = getStock(config.stock);
	const texture = useContentTexture(config.content, config.sheet, stock, config.surface.dieCut);
	const mount = config.mount;
	const host = useMountHost(mount);
	const rig = useMemo(() => {
		if (!mount || !host) return null;
		const { width, height } = config.sheet;
		const reach = Math.max(width, height) * 1.25;
		return new MountRig(buildWrap(host.surface, {
			azimuth: mount.azimuth,
			elevation: mount.elevation,
			roll: mount.roll
		}, width / 2 + reach, height / 2 + reach, 61, [width / 2, height / 2]), config.sheet);
	}, [
		host,
		mount?.azimuth,
		mount?.elevation,
		mount?.roll,
		config.sheet.width,
		config.sheet.height
	]);
	useEffect(() => {
		dirtyRef.current = true;
		return () => rig?.dispose();
	}, [rig]);
	const mountPress = mount?.press;
	const press = useMemo(() => mountPress !== void 0 && host?.skin ? {
		amount: mountPress,
		scale: host.skin.scale,
		depth: host.skin.depth
	} : null, [mountPress, host]);
	const hostRef = useRef(null);
	const hostRotation = useMemo(() => new THREE.Euler(0, (mount?.spin ?? 0) * DEG$2, (mount?.tilt ?? 0) * DEG$2, "ZYX"), [mount?.spin, mount?.tilt]);
	const backTexture = useContentTexture(config.content.back, config.sheet, stock);
	const liveConfig = () => machineRef.current?.liveConfig ?? configRef.current;
	const effectiveOptions = (t) => {
		const cfg = liveConfig();
		if (!cfg.behavior || !behavior) return null;
		const o = {
			...cfg.behavior,
			...overridesRef.current
		};
		return behavior.loop ? {
			...o,
			...behavior.loop(o, t)
		} : o;
	};
	const play = () => {
		if (!behavior) return;
		playingRef.current = true;
		if (tweenRef.current) {
			tweenRef.current.play();
			return;
		}
		const param = behavior.progressParam;
		const start = effectiveOptions(0)?.[param] ?? 0;
		const state = { p: start };
		tweenRef.current = gsap.to(state, {
			p: 1,
			duration: behavior.duration * (1 - start),
			ease: "power2.inOut",
			yoyo: behavior.loopMode === "yoyo",
			repeat: -1,
			onRepeat: () => {
				if (behavior.loopMode === "restart") state.p = 0;
			},
			onUpdate: () => {
				const p = configRef.current.onTwos ? quantizeProgress(state.p, behavior.duration) : state.p;
				overridesRef.current[param] = p;
				dirtyRef.current = true;
				props.onProgress?.(p);
			}
		});
	};
	const pause = () => {
		playingRef.current = false;
		tweenRef.current?.pause();
	};
	useEffect(() => {
		if (props.autoplay && !reduced) play();
		return () => {
			tweenRef.current?.kill();
			tweenRef.current = null;
		};
	}, []);
	const snapshot = () => {
		const states = resolvedRef.current.states;
		const cfg = states ? {
			...configRef.current,
			states
		} : configRef.current;
		if (!cfg.behavior) return states ? paperConfigSchema.parse(cfg) : cfg;
		return paperConfigSchema.parse({
			...cfg,
			behavior: {
				...cfg.behavior,
				...overridesRef.current
			}
		});
	};
	useImperativeHandle(ref, () => ({
		play,
		pause,
		get playing() {
			return playingRef.current;
		},
		set(param, value) {
			const key = param === "progress" && behavior ? behavior.progressParam : param;
			overridesRef.current[key] = value;
			dirtyRef.current = true;
			if (behavior && key === behavior.progressParam) props.onProgress?.(value);
		},
		getProgress() {
			if (!behavior) return 0;
			return effectiveOptions(0)?.[behavior.progressParam] ?? 0;
		},
		snapshot,
		toJSON: () => serializePreset(snapshot()),
		get mesh() {
			return meshRef.current;
		},
		handlePoint(id, target) {
			const handles = behavior?.handles;
			if (!handles?.length) return null;
			const index = id ? handles.findIndex((h) => h.id === id) : 0;
			const mesh = handleRefs.current[index];
			if (!mesh) return null;
			return mesh.getWorldPosition(target ?? new THREE.Vector3());
		},
		surfacePoint(u, v, target) {
			const mesh = meshRef.current;
			if (!mesh) return null;
			const { widthSegments, heightSegments } = geometry.parameters;
			const out = surfacePointAt(geometry.attributes.position.array, widthSegments + 1, heightSegments + 1, u, v, target ?? new THREE.Vector3());
			mesh.updateWorldMatrix(true, false);
			return out.applyMatrix4(mesh.matrixWorld);
		},
		get state() {
			return machineState;
		},
		sendState: (event) => machineRef.current?.send(event) ?? null,
		pickProgrammatic: () => machineRef.current?.pickProgrammatic() ?? false,
		placeProgrammatic: () => machineRef.current?.placeProgrammatic() ?? false,
		returnProgrammatic: () => machineRef.current?.returnProgrammatic() ?? false
	}));
	/**
	* The crease lines the shader draws.
	*
	* Off CONFIG rather than off the tracker, and that is the honest trade. The
	* shading is a shader uniform behind a React memo, so it updates when the
	* host writes a recorded crease back — a frame or two after the geometry
	* has it. A crease that has just formed is a fold the sheet is still most
	* of the way inside; the mark landing as it opens rather than as it closes
	* is the order it happens in on real paper anyway.
	*/
	const shadedCreases = useMemo(() => resolveCreases(config.surface, config.memory.creases, config.sheet), [
		config.surface,
		config.memory.creases,
		config.sheet
	]);
	const idlePose = useRef({
		position: [
			0,
			0,
			0
		],
		rotation: [
			0,
			0,
			0
		]
	});
	useFrame(({ clock }, delta) => {
		const cfg = liveConfig();
		const now = reduced ? 0 : cfg.onTwos ? quantizeTime(clock.elapsedTime) : clock.elapsedTime;
		const hasBehaviorTransform = Boolean(behavior?.transform && cfg.behavior);
		if ((idle?.transform || hasBehaviorTransform) && groupRef.current) {
			const pose = idlePose.current;
			pose.position[0] = pose.position[1] = pose.position[2] = 0;
			pose.rotation[0] = pose.rotation[1] = pose.rotation[2] = 0;
			idle?.transform?.(now, pose);
			if (hasBehaviorTransform) {
				const o = effectiveOptions(now);
				if (o) behavior.transform(o, now, pose, cfg.sheet);
			}
			const base = props.position ?? [
				0,
				0,
				0
			];
			const baseRot = baseRotation;
			groupRef.current.position.set(base[0] + pose.position[0], base[1] + pose.position[1], base[2] + pose.position[2]);
			groupRef.current.rotation.set(baseRot[0] + pose.rotation[0], baseRot[1] + pose.rotation[1], baseRot[2] + pose.rotation[2]);
		}
		if (isStrip && stripSim) {
			const strip = cfg.physics;
			stripSim.setParams({
				scroll: strip.scroll,
				tightness: strip.tightness,
				core: strip.core,
				tail: strip.tail,
				crease: strip.crease,
				stiffness: strip.stiffness,
				drag: strip.drag,
				gravity: strip.gravity,
				floor: strip.floor,
				inertia: strip.inertia
			});
			stripSim.step(delta);
			if (!stripSim.asleep) {
				const position = geometry.attributes.position;
				stripSim.writeInto(position.array);
				position.needsUpdate = true;
				computeSheetNormals(geometry);
				geometry.computeBoundingSphere();
			}
			return;
		}
		const applyShape = (base, force) => {
			const animated = !reduced && animatedStack;
			const hasLoop = !reduced && Boolean(cfg.behavior && behavior?.loop);
			const machineAnimating = Boolean(machineRef.current?.transitioning);
			if (!force && !dirtyRef.current && !hasLoop && !animated && !machineAnimating) return false;
			const raw = buildStack(cfg, overridesRef.current, behavior, now);
			const setAmount = cfg.memory.set ?? stock.takesSet;
			if (raw && creases.observe(raw, setAmount)) props.onCrease?.(creases.creases);
			const stack = withMemory(raw, cfg, creases.creases) ?? (rig ? [] : null);
			if (!stack) return false;
			dirtyRef.current = false;
			const ctx = {
				t: now,
				sheet: cfg.sheet
			};
			applyDeformerStack(geometry, base, stack, ctx);
			if (rig) {
				const position = geometry.attributes.position;
				const attach = geometry.attributes.aAttach;
				rig.update(stack, ctx);
				rig.shell(position.array, base, attach?.array ?? null, position.count);
				const flyOptions = behavior?.fly ? effectiveOptions(now) : null;
				const fly = flyOptions && behavior?.fly ? behavior.fly(flyOptions) : 0;
				if (fly > 0 && hostRef.current) {
					hostRef.current.updateWorldMatrix(true, false);
					const columns = geometry.parameters.widthSegments + 1;
					rig.fly(position.array, position.count, columns, fly, hostRef.current.matrixWorld, 0);
				}
				if (meshRef.current) hide(meshRef.current, fly >= .999);
				if (attach) attach.needsUpdate = true;
				computeSheetNormals(geometry);
				geometry.computeBoundingSphere();
			}
			if (props.interactive && behavior?.handles) {
				const o = effectiveOptions(now);
				behavior.handles.forEach((h, i) => {
					const mesh = handleRefs.current[i];
					if (!mesh && !(rig && i === 0) || !o) return;
					const [u, v] = h.anchor(o, cfg.sheet);
					anchorScratch.set((u - .5) * cfg.sheet.width, (v - .5) * cfg.sheet.height, 0);
					displacePoint(anchorScratch, u, v, stack, ctx);
					if (i === 0) {
						handleFlat.current.x = anchorScratch.x;
						handleFlat.current.y = anchorScratch.y;
					}
					if (rig) rig.place((u - .5) * cfg.sheet.width, (v - .5) * cfg.sheet.height, anchorScratch);
					mesh?.position.copy(anchorScratch);
				});
			}
			return true;
		};
		if (isCloth && sim) {
			const cloth = cfg.physics;
			sim.setParams({
				wind: cloth.wind,
				gravity: cloth.gravity,
				stiffness: cloth.stiffness,
				floor: cloth.floor
			});
			coupling?.update(props.damage);
			sim.step(delta);
			const moved = !sim.asleep;
			if (moved && coupling) {
				coupling.follow();
				const index = geometry.index;
				if (index && coupling.tear(index.array)) index.needsUpdate = true;
			}
			if (!applyShape(sim.positions, moved) && moved) {
				const position = geometry.attributes.position;
				position.array.set(sim.positions);
				position.needsUpdate = true;
				computeSheetNormals(geometry);
			}
			return;
		}
		applyShape(basePositions, false);
	});
	const localDragPoint = (e) => {
		const hostGroup = hostRef.current;
		if (rig && hostGroup) {
			const wrap = rig.wrap;
			hostGroup.updateWorldMatrix(true, false);
			planeNormal.copy(wrap.normal).transformDirection(hostGroup.matrixWorld);
			dragPoint.copy(wrap.origin).applyMatrix4(hostGroup.matrixWorld);
			dragPlane.setFromNormalAndCoplanarPoint(planeNormal, dragPoint);
			const hit = e.ray.intersectPlane(dragPlane, dragPoint);
			if (!hit) return null;
			hostGroup.worldToLocal(hit).sub(wrap.origin);
			return {
				x: hit.dot(wrap.axisX),
				y: hit.dot(wrap.axisY)
			};
		}
		const group = groupRef.current;
		if (!group) return null;
		planeNormal.set(0, 0, 1).applyQuaternion(group.getWorldQuaternion(quatScratch));
		dragPlane.setFromNormalAndCoplanarPoint(planeNormal, group.getWorldPosition(dragPoint));
		const hit = e.ray.intersectPlane(dragPlane, dragPoint);
		if (!hit) return null;
		group.worldToLocal(hit);
		return {
			x: hit.x,
			y: hit.y
		};
	};
	const onHandleDrag = (e) => {
		if (!behavior?.handles || !draggingRef.current) return;
		const handleSpec = behavior.handles.find((h) => h.id === draggingRef.current);
		const local = localDragPoint(e);
		const o = effectiveOptions(0);
		if (!handleSpec || !local || !o) return;
		local.x += dragOffset.current.x;
		local.y += dragOffset.current.y;
		Object.assign(overridesRef.current, handleSpec.drag(local, o, configRef.current.sheet));
		dirtyRef.current = true;
		const p = overridesRef.current[behavior.progressParam];
		if (typeof p === "number") props.onProgress?.(p);
		const commit = behavior.commit;
		if (commit && typeof p === "number" && p >= commit.from) {
			draggingRef.current = null;
			if (controls) controls.enabled = true;
			const param = behavior.progressParam;
			const state = { p };
			gsap.to(state, {
				p: commit.to,
				duration: commit.duration,
				ease: "none",
				onUpdate: () => {
					overridesRef.current[param] = state.p;
					dirtyRef.current = true;
					props.onProgress?.(state.p);
				},
				onComplete: () => props.onBehaviorChange?.({ ...overridesRef.current })
			});
		}
	};
	const grabAnchor = useRef(new THREE.Vector3());
	/**
	* Where the vertex you grabbed sits relative to the particle behind it.
	*
	* Zero unless a deformer is running over the simulation, and then it is
	* exactly the displacement that deformer applied at the moment of the grab.
	* The pointer speaks in RENDERED space and the sim only understands its own,
	* so the offset is what translates between them — carried as a constant
	* rather than inverted every frame, because a deformer is a map with no
	* inverse to ask for. Exact when the grab lands and honest as it drifts.
	*/
	const grabOffset = useRef(new THREE.Vector3());
	const clothDown = (e) => {
		if (!isCloth || !sim || !props.interactive || !groupRef.current) return;
		e.stopPropagation();
		if (controls) controls.enabled = false;
		grabAnchor.current.copy(e.point);
		const local = groupRef.current.worldToLocal(worldScratch.copy(e.point));
		const drawn = geometry.attributes.position.array;
		const index = nearestVertex(drawn, sim.count, local.x, local.y, local.z);
		sim.grab(index);
		const i3 = index * 3;
		grabOffset.current.set(drawn[i3] - sim.positions[i3], drawn[i3 + 1] - sim.positions[i3 + 1], drawn[i3 + 2] - sim.positions[i3 + 2]);
		draggingRef.current = "cloth";
		e.target.setPointerCapture(e.pointerId);
	};
	const clothMove = (e) => {
		if (draggingRef.current !== "cloth" || !sim || !groupRef.current) return;
		camera.getWorldDirection(planeNormal);
		dragPlane.setFromNormalAndCoplanarPoint(planeNormal, grabAnchor.current);
		const hit = e.ray.intersectPlane(dragPlane, dragPoint);
		if (!hit) return;
		groupRef.current.worldToLocal(hit);
		const offset = grabOffset.current;
		sim.moveGrab(hit.x - offset.x, hit.y - offset.y, hit.z - offset.z);
	};
	const clothUp = (e) => {
		if (draggingRef.current !== "cloth" || !sim) return;
		draggingRef.current = null;
		if (controls) controls.enabled = true;
		sim.release();
		e.target.releasePointerCapture(e.pointerId);
	};
	/**
	* Take hold of the paper and pull, and the roll turns.
	*
	* Same drag plane as cloth — camera-facing, through the point first
	* touched — which degrades the right way for a strip. Head-on, that plane
	* holds depth fixed and the gesture is purely up and down, which is the
	* pull the object is famous for; from three-quarters it opens up and the
	* paper can be drawn out toward the viewer as well.
	*
	* The sim reads only y and z: the strip carries its width along x and never
	* twists, so there is nothing for a sideways drag to mean.
	*/
	const stripDown = (e) => {
		if (!isStrip || !stripSim || !props.interactive || !groupRef.current) return;
		e.stopPropagation();
		const local = groupRef.current.worldToLocal(worldScratch.copy(e.point));
		if (stripSim.grabNearest(local.y, local.z) < 0) return;
		if (controls) controls.enabled = false;
		grabAnchor.current.copy(e.point);
		draggingRef.current = "strip";
		e.target.setPointerCapture(e.pointerId);
	};
	const stripMove = (e) => {
		if (draggingRef.current !== "strip" || !stripSim || !groupRef.current) return;
		camera.getWorldDirection(planeNormal);
		dragPlane.setFromNormalAndCoplanarPoint(planeNormal, grabAnchor.current);
		const hit = e.ray.intersectPlane(dragPlane, dragPoint);
		if (!hit) return;
		groupRef.current.worldToLocal(hit);
		stripSim.moveGrab(hit.y, hit.z);
	};
	const stripUp = (e) => {
		if (draggingRef.current !== "strip" || !stripSim) return;
		draggingRef.current = null;
		if (controls) controls.enabled = true;
		stripSim.release();
		e.target.releasePointerCapture(e.pointerId);
	};
	const sendState = (event) => machineRef.current?.send(event);
	/**
	* On an object, the sheet itself is the handle: take hold of the sticker
	* anywhere and pull. The drag is RELATIVE — it carries the corner from
	* where it already is by however far the hand moves — so taking hold of the
	* middle does not snap the peel to wherever the middle is.
	*/
	const grabsSheet = Boolean(mounted && props.interactive && behavior?.handles?.length);
	const sheetDown = (e) => {
		const spec = behavior?.handles?.[0];
		const local = localDragPoint(e);
		if (!spec || !local) return;
		e.stopPropagation();
		dragOffset.current.x = handleFlat.current.x - local.x;
		dragOffset.current.y = handleFlat.current.y - local.y;
		draggingRef.current = spec.id;
		pause();
		if (controls) controls.enabled = false;
		e.target.setPointerCapture(e.pointerId);
	};
	const handleUp = (e) => {
		if (!draggingRef.current) return;
		draggingRef.current = null;
		if (controls) controls.enabled = true;
		e.target.releasePointerCapture(e.pointerId);
		props.onBehaviorChange?.({ ...overridesRef.current });
	};
	const sheetMesh = /* @__PURE__ */ jsx("mesh", {
		ref: meshRef,
		visible: !mounted || Boolean(rig),
		geometry,
		castShadow: true,
		receiveShadow: true,
		frustumCulled: false,
		onPointerOver: statesLive ? () => sendState("enter") : void 0,
		onPointerOut: statesLive ? () => sendState("leave") : void 0,
		onPointerDown: isCloth || isStrip || statesLive || grabsSheet ? (e) => {
			if (isCloth) clothDown(e);
			if (isStrip) stripDown(e);
			if (grabsSheet) sheetDown(e);
			if (statesLive) sendState("down");
		} : void 0,
		onPointerMove: isCloth ? clothMove : isStrip ? stripMove : grabsSheet ? onHandleDrag : void 0,
		onPointerUp: isCloth || isStrip || statesLive || grabsSheet ? (e) => {
			if (isCloth) clothUp(e);
			if (isStrip) stripUp(e);
			if (grabsSheet) handleUp(e);
			if (statesLive) sendState("up");
		} : void 0,
		children: /* @__PURE__ */ jsx(PaperMaterial, {
			stock,
			texture,
			backTexture,
			surface: config.surface,
			thickness: config.sheet.thickness,
			sheet: config.sheet,
			lighting: config.scene.lighting,
			creases: shadedCreases,
			damage: props.damage,
			press
		})
	});
	const handles = props.interactive && !simKind && !mounted && behavior?.handles?.map((h, i) => /* @__PURE__ */ jsxs("mesh", {
		userData: { paperlabChrome: true },
		ref: (m) => {
			handleRefs.current[i] = m;
		},
		onPointerDown: (e) => {
			e.stopPropagation();
			dragOffset.current.x = 0;
			dragOffset.current.y = 0;
			draggingRef.current = h.id;
			pause();
			if (controls) controls.enabled = false;
			e.target.setPointerCapture(e.pointerId);
		},
		onPointerMove: onHandleDrag,
		onPointerUp: handleUp,
		children: [/* @__PURE__ */ jsx("sphereGeometry", { args: [
			.035,
			16,
			16
		] }), /* @__PURE__ */ jsx("meshBasicMaterial", {
			color: "#4f7cff",
			depthTest: false,
			transparent: true,
			opacity: .9
		})]
	}, h.id));
	if (mount && host) return /* @__PURE__ */ jsx("group", {
		ref: groupRef,
		position: props.position,
		rotation: baseRotation,
		children: /* @__PURE__ */ jsxs("group", {
			ref: hostRef,
			rotation: hostRotation,
			children: [
				/* @__PURE__ */ jsx(MountScene, {
					mount,
					host,
					rig,
					cut: config.surface.dieCut ? texture : null,
					press,
					interactive: Boolean(props.interactive)
				}),
				sheetMesh,
				handles
			]
		})
	});
	return /* @__PURE__ */ jsxs("group", {
		ref: groupRef,
		position: props.position,
		rotation: baseRotation,
		children: [sheetMesh, handles]
	});
});
/**
* A stack with the sheet's CONFIGURED creases folded in — the probe's view of
* memory.
*
* The frame loop does not use this: it has the tracker's live creases, which
* are ahead of config by however long the host takes to persist them. Both
* paths agree on the lines, which is the only thing the geometry probe reads.
*/
function withMemory(stack, config, creases = config.memory.creases) {
	if (isStripConfig(config.physics)) return null;
	const out = applyMemory(stack ?? [], creases);
	return out.length > 0 ? out : null;
}
/**
* The vertex nearest a local-space point, by index.
*
* Reads the array it is handed rather than the simulation, which is the point
* of it: what a pointer touched is what is on screen.
*/
function nearestVertex(array, count, x, y, z) {
	let best = -1;
	let bestDist = Infinity;
	for (let i = 0; i < count; i++) {
		const i3 = i * 3;
		const dx = array[i3] - x;
		const dy = array[i3 + 1] - y;
		const dz = array[i3 + 2] - z;
		const d = dx * dx + dy * dy + dz * dz;
		if (d < bestDist) {
			bestDist = d;
			best = i;
		}
	}
	return best;
}
/** The one simulation that will not share its vertices. See the schema. */
function isStripConfig(physics) {
	return typeof physics === "object" && physics.type === "strip";
}
/** Expand the config into the deformer stack that should run this frame. */
function buildStack(config, overrides, behavior, t = 0) {
	if (isStripConfig(config.physics)) return null;
	const idleStack = (typeof config.physics === "string" && config.physics !== "none" ? getIdlePreset(config.physics) : null)?.stack?.() ?? [];
	let shapeStack = [];
	if (config.deformers) shapeStack = resolveDeformerStack(config.deformers);
	else if (config.behavior) {
		const b = behavior ?? getBehavior(config.behavior.type);
		let options = {
			...config.behavior,
			...overrides
		};
		if (b.loop) options = {
			...options,
			...b.loop(options, t)
		};
		shapeStack = b.stack(options, config.sheet);
	}
	const combined = [...shapeStack, ...idleStack];
	return combined.length > 0 ? combined : null;
}
// packages/paperlab/src/scene/color.ts
/**
* Colour strings that came from a person, made safe to hand to a canvas.
*
* Every colour in a stage — zenith, horizon, ground, the source, the room —
* is an editable text field, and a text field emits on every keystroke. So
* the library is handed `#f`, and `#ff`, and `not-a-colour`, in the normal
* course of somebody typing `#ffaa22`. That is expected input, not a bug in
* the caller.
*
* It matters because `addColorStop` is one of the few canvas calls that
* **throws** rather than ignoring what it cannot parse:
*
* ```
* Failed to execute 'addColorStop' on 'CanvasGradient':
* The value provided ('not-a-colour') could not be parsed as a color.
* ```
*
* and the sky is built during render, so that throw reached React as an
* uncaught error and took the whole editor down. Three.js is the forgiving
* one here — `new THREE.Color('nonsense')` warns and carries on — which is
* why only the gradient path ever broke.
*
* Validation is the canvas's own opinion rather than a regex, because the
* set of things CSS calls a colour is large (`rebeccapurple`, `hsl(...)`,
* `color-mix(...)`, whatever ships next) and a regex would reject valid
* input the gradient would have accepted.
*/
/** A 1×1 scratch context, made once, used only to ask "is this a colour?". */
let probe;
function probeContext() {
	if (probe !== void 0) return probe;
	probe = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d");
	return probe;
}
/**
* `value` if a canvas can parse it as a colour, else `fallback`.
*
* The test is two assignments from two different starting colours. An
* invalid value leaves `fillStyle` untouched, so it still reads back as
* whichever prior it started from and the two readings disagree; a valid one
* normalizes to the same string both times. One assignment would not do —
* the answer would depend on what the context happened to hold.
*/
function cssColorOr(value, fallback) {
	const ctx = probeContext();
	if (!ctx) return value;
	const previous = ctx.fillStyle;
	ctx.fillStyle = "#000000";
	ctx.fillStyle = value;
	const fromBlack = ctx.fillStyle;
	ctx.fillStyle = "#ffffff";
	ctx.fillStyle = value;
	const fromWhite = ctx.fillStyle;
	ctx.fillStyle = previous;
	return fromBlack === fromWhite ? value : fallback;
}
// packages/paperlab/src/scene/environment.ts
/**
* The room, drawn as an equirectangular image so it can light things.
*
* Stage mode already builds a graded sky around the whole space and it lit
* nothing — it was a gradient mesh the camera looked at. This is the same
* three colours plus a soft disc where the key stands, turned into an
* environment map, so the hall is lit BY the room the viewer can see. That
* is what puts direction into the fill: a banner turned toward the source
* picks up the source, one turned away picks up the dark end of the room,
* and paper's sheen finally has something to reflect.
*
* Procedural on purpose — the repo carries no HDRI, nothing is fetched, and
* the grade stays editable from the same numbers the lights read.
*/
/** Small is fine: PMREM blurs it into mip levels anyway, and roughness eats the detail. */
const WIDTH = 256;
const HEIGHT = 128;
/**
* Where a direction lands in an equirectangular image, matching three's own
* `equirectUv`: `u = atan2(z, x) / 2π + 0.5`. Our azimuth is measured from
* +Z instead (0° in front, 90° right), which works out to `u = 0.75 − az/360`.
* Getting this right is what puts the bright patch of sky on the same side
* of the room as the lamp casting the shadows.
*/
function skyU(azimuthDeg) {
	return ((.75 - azimuthDeg / 360) % 1 + 1) % 1;
}
/** Elevation to image row. Row 0 is the zenith — v is flipped by the texture. */
function skyV(elevationDeg) {
	return .5 - elevationDeg / 180;
}
/**
* Paint the room. The gradient runs zenith → horizon → ground with the
* horizon held as a band rather than a hairline, because a room's brightest
* region is the wall, not a mathematical line through it.
*/
function drawSky(ctx, preset) {
	const zenith = cssColorOr(preset.sky.zenith, "#241c17");
	const horizon = cssColorOr(preset.sky.horizon, "#fff4e2");
	const ground = cssColorOr(preset.sky.ground, "#141210");
	const grade = ctx.createLinearGradient(0, 0, 0, HEIGHT);
	grade.addColorStop(0, zenith);
	grade.addColorStop(.32, zenith);
	grade.addColorStop(.5, horizon);
	grade.addColorStop(.58, horizon);
	grade.addColorStop(1, ground);
	ctx.fillStyle = grade;
	ctx.fillRect(0, 0, WIDTH, HEIGHT);
	const angles = lightAngles(preset.key.position);
	const x = skyU(angles.azimuth) * WIDTH;
	const y = skyV(angles.elevation) * HEIGHT;
	const radius = WIDTH * .3;
	const color = new THREE.Color(preset.key.color);
	const strength = Math.min(1, preset.key.intensity / 3);
	for (const offset of [
		-256,
		0,
		WIDTH
	]) {
		const glow = ctx.createRadialGradient(x + offset, y, 0, x + offset, y, radius);
		glow.addColorStop(0, `rgba(${color.r * 255 | 0}, ${color.g * 255 | 0}, ${color.b * 255 | 0}, ${strength})`);
		glow.addColorStop(1, `rgba(${color.r * 255 | 0}, ${color.g * 255 | 0}, ${color.b * 255 | 0}, 0)`);
		ctx.fillStyle = glow;
		ctx.fillRect(x + offset - radius, y - radius, radius * 2, radius * 2);
	}
}
/** The room as a texture. Caller owns disposal. */
function makeSkyEquirect(preset) {
	const canvas = document.createElement("canvas");
	canvas.width = WIDTH;
	canvas.height = HEIGHT;
	drawSky(canvas.getContext("2d"), preset);
	const texture = new THREE.CanvasTexture(canvas);
	texture.mapping = THREE.EquirectangularReflectionMapping;
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}
/**
* The room, prefiltered into the mip chain a rough surface needs.
*
* PMREM is the expensive part and it runs ONCE per rig — a render target and
* a handful of blur passes — after which sampling it costs a texture read.
* Both the target and the source canvas are the caller's to dispose.
*/
function buildEnvironment(renderer, preset) {
	const equirect = makeSkyEquirect(preset);
	const pmrem = new THREE.PMREMGenerator(renderer);
	const target = pmrem.fromEquirectangular(equirect);
	pmrem.dispose();
	equirect.dispose();
	return {
		texture: target.texture,
		dispose: () => target.dispose()
	};
}
// packages/paperlab/src/scene/PaperLighting.tsx
/**
* The rig's film name, as a three constant.
*
* The mapping lives here rather than beside the presets because
* `lighting.ts` is deliberately pure — it is the half that runs in node
* under vitest, and importing three into it to name three integers would
* trade that for nothing.
*/
const toneMappings = {
	agx: THREE.AgXToneMapping,
	neutral: THREE.NeutralToneMapping,
	filmic: THREE.ACESFilmicToneMapping
};
/** Deterministic PRNG so gobos render identically everywhere. */
function mulberry32(seed) {
	let a = seed;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
/**
* Procedural gobo textures — no binary assets in the repo. White passes
* light, dark blocks it (SpotLight.map multiplies the beam).
*/
function makeGoboTexture(kind) {
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, size, size);
	if (kind === "blinds") {
		ctx.save();
		ctx.translate(size / 2, size / 2);
		ctx.rotate(-.06);
		const slat = 34;
		for (let y = -512; y < size; y += 64) {
			const grad = ctx.createLinearGradient(0, y, 0, y + slat);
			grad.addColorStop(0, "rgba(20,20,20,0)");
			grad.addColorStop(.25, "rgba(20,20,20,0.92)");
			grad.addColorStop(.75, "rgba(20,20,20,0.92)");
			grad.addColorStop(1, "rgba(20,20,20,0)");
			ctx.fillStyle = grad;
			ctx.fillRect(-512, y, size * 2, slat);
		}
		ctx.restore();
	} else {
		const rand = mulberry32(7);
		for (const [count, radius, alpha] of [
			[
				26,
				70,
				.75
			],
			[
				40,
				38,
				.6
			],
			[
				70,
				16,
				.5
			]
		]) for (let i = 0; i < count; i++) {
			const x = rand() * size;
			const y = rand() * size;
			const r = radius * (.6 + rand() * .8);
			const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
			grad.addColorStop(0, `rgba(15,20,12,${alpha})`);
			grad.addColorStop(.7, `rgba(15,20,12,${alpha * .55})`);
			grad.addColorStop(1, "rgba(15,20,12,0)");
			ctx.fillStyle = grad;
			ctx.beginPath();
			ctx.ellipse(x, y, r, r * (.6 + rand() * .5), rand() * Math.PI, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	const texture = new THREE.CanvasTexture(canvas);
	texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
	return texture;
}
/**
* The studio light: the room, prefiltered, hung on the scene.
*
* Mounted as its own component so the PMREM pass runs when the RIG changes
* and not when anything else in the lighting rerenders — it is a render
* target and a chain of blur passes, which is cheap once and silly sixty
* times a second.
*/
function StudioLight({ rig }) {
	const gl = useThree((s) => s.gl);
	const scene = useThree((s) => s.scene);
	const sky = `${rig.sky.zenith}|${rig.sky.horizon}|${rig.sky.ground}|${rig.key.color}|${rig.key.intensity}|${rig.key.position.join()}`;
	useEffect(() => {
		const environment = buildEnvironment(gl, rig);
		const previous = scene.environment;
		scene.environment = environment.texture;
		return () => {
			scene.environment = previous;
			environment.dispose();
		};
	}, [
		gl,
		scene,
		sky
	]);
	useEffect(() => {
		const previous = scene.environmentIntensity;
		scene.environmentIntensity = rig.studio;
		return () => {
			scene.environmentIntensity = previous;
		};
	}, [scene, rig.studio]);
	return null;
}
/**
* How bright the hemisphere stand-in runs against the environment it
* replaces. Prefiltered irradiance integrates the whole sky, and a
* hemisphere light is one cosine term, so matching them by eye means
* pushing the cheap one up.
*/
const HEMISPHERE_STAND_IN = 1.6;
/**
* A scene's lighting rig from one serialized name plus whatever the author
* overrode: key light (spot with a procedural gobo, or directional), the
* room as an environment map, ambient fill, tone-mapping exposure, distance
* haze, and the contact shadow. Swap presets to restyle the same paper;
* move the sliders to light it yourself.
*/
function PaperLighting({ preset = "studio", light, rig, floor = -1.2, scale = 10, reducedMotion, shadowMapSize, contactShadow = true, environment = true, damage }) {
	const p = useMemo(() => rig ?? resolveLighting(preset, light), [
		rig,
		preset,
		light
	]);
	const mapSize = shadowMapSize ?? p.shadow.mapSize;
	const castShadow = mapSize > 0;
	const reduced = usePrefersReducedMotion(reducedMotion);
	const gl = useThree((s) => s.gl);
	const scene = useThree((s) => s.scene);
	useEffect(() => {
		const previousExposure = gl.toneMappingExposure;
		const previousFilm = gl.toneMapping;
		gl.toneMappingExposure = p.exposure;
		gl.toneMapping = toneMappings[p.film];
		return () => {
			gl.toneMappingExposure = previousExposure;
			gl.toneMapping = previousFilm;
		};
	}, [
		gl,
		p.exposure,
		p.film
	]);
	useEffect(() => {
		if (!p.fog) return;
		const previous = scene.fog;
		scene.fog = new THREE.Fog(p.fog.color, p.fog.near, p.fog.far);
		return () => {
			scene.fog = previous;
		};
	}, [scene, p.fog]);
	const goboMap = useMemo(() => p.gobo ? makeGoboTexture(p.gobo.kind) : null, [p.gobo?.kind]);
	useEffect(() => () => goboMap?.dispose(), [goboMap]);
	const driftRef = useRef(0);
	useFrame((_, delta) => {
		if (!goboMap || !p.gobo || reduced) return;
		driftRef.current += delta * p.gobo.drift;
		goboMap.offset.set(driftRef.current, driftRef.current * .6);
	});
	const keyIntensity = p.gobo && goboMap ? p.key.intensity * 3.2 : p.key.intensity;
	const keyRef = useRef(null);
	const ambientRef = useRef(null);
	const hemisphereRef = useRef(null);
	const roomRef = useRef(1);
	useFrame(() => {
		const room = roomLight(damage);
		if (room === 1 && roomRef.current === 1) return;
		roomRef.current = room;
		if (keyRef.current) keyRef.current.intensity = keyIntensity * room;
		if (ambientRef.current) ambientRef.current.intensity = p.ambient * room;
		if (hemisphereRef.current) hemisphereRef.current.intensity = p.studio * HEMISPHERE_STAND_IN * room;
		if (p.studio > 0 && environment) scene.environmentIntensity = p.studio * room;
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		p.studio > 0 && (environment ? /* @__PURE__ */ jsx(StudioLight, { rig: p }) : /* @__PURE__ */ jsx("hemisphereLight", {
			ref: hemisphereRef,
			color: p.sky.horizon,
			groundColor: p.sky.ground,
			intensity: p.studio * HEMISPHERE_STAND_IN
		})),
		/* @__PURE__ */ jsx("ambientLight", {
			ref: ambientRef,
			intensity: p.ambient
		}),
		p.gobo && goboMap ? /* @__PURE__ */ jsx("spotLight", {
			ref: keyRef,
			position: p.key.position,
			color: p.key.color,
			intensity: keyIntensity,
			angle: p.gobo.angle,
			penumbra: .5,
			decay: 0,
			castShadow,
			map: goboMap,
			"shadow-mapSize": [mapSize || 1, mapSize || 1],
			"shadow-radius": p.shadow.radius,
			"shadow-normalBias": .05
		}) : /* @__PURE__ */ jsx("directionalLight", {
			ref: keyRef,
			position: p.key.position,
			color: p.key.color,
			intensity: keyIntensity,
			castShadow,
			"shadow-mapSize": [mapSize || 1, mapSize || 1],
			"shadow-radius": p.shadow.radius,
			"shadow-normalBias": .05
		}),
		contactShadow && /* @__PURE__ */ jsx(ContactShadows, {
			position: [
				0,
				floor,
				0
			],
			opacity: p.contactShadowOpacity,
			scale,
			blur: p.contactShadowBlur,
			far: 3
		})
	] });
}
// packages/paperlab/src/scene/backdrop.tsx
/**
* What is behind the sheet.
*
* Painted onto a canvas at the viewport's own size and handed to
* `scene.background`, rather than assigned as a texture directly. Three
* stretches a background texture to the frame whatever shape it is, so a
* landscape photograph behind a 9:16 export would come out squashed — and
* the export sizes are exactly where a backdrop matters most. Painting it
* means `cover` is really cover, and `fade` and `blur` come along for free
* in the same pass.
*
* It sets the SCENE's background, so it belongs to whoever owns the canvas.
* `<Paper>` and `<PaperField>` render it; `<PaperMesh>` deliberately does
* not — it drops into someone else's scene, and a sheet that repainted the
* background of the app it was embedded in would be a component doing
* something nobody asked it to.
*/
function PaperBackdrop({ backdrop }) {
	const scene = useThree((s) => s.scene);
	const size = useThree((s) => s.size);
	const [image, setImage] = useState(null);
	const src = backdrop?.image ?? "";
	useEffect(() => {
		if (!src) {
			setImage(null);
			return;
		}
		let live = true;
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => live && setImage(img);
		img.onerror = () => live && setImage(null);
		img.src = src;
		return () => {
			live = false;
		};
	}, [src]);
	const key = JSON.stringify({
		backdrop: backdrop ?? null,
		w: size.width,
		h: size.height,
		loaded: !!image
	});
	useEffect(() => {
		if (!backdrop) return;
		const previous = scene.background;
		const texture = paintBackdrop(backdrop, size.width, size.height, image);
		scene.background = texture;
		return () => {
			scene.background = previous;
			texture.dispose();
		};
	}, [key]);
	return null;
}
/** Exported for the test — the painting is the part that can be wrong. */
function paintBackdrop(backdrop, width, height, image) {
	const w = Math.max(2, Math.round(width / 2));
	const h = Math.max(2, Math.round(height / 2));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = backdrop.color;
	ctx.fillRect(0, 0, w, h);
	if (image && image.width > 0 && image.height > 0) {
		const scale = backdrop.fit === "cover" ? Math.max(w / image.width, h / image.height) : Math.min(w / image.width, h / image.height);
		const dw = image.width * scale;
		const dh = image.height * scale;
		ctx.save();
		if (backdrop.blur > 0) ctx.filter = `blur(${backdrop.blur * Math.min(w, h) * .06}px)`;
		ctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
		ctx.restore();
		if (backdrop.fade > 0) {
			ctx.globalAlpha = backdrop.fade;
			ctx.fillStyle = backdrop.color;
			ctx.fillRect(0, 0, w, h);
			ctx.globalAlpha = 1;
		}
	}
	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}
// packages/paperlab/src/scene/release.tsx
/**
* Hands the WebGL context back when the canvas unmounts.
*
* A browser gives a page about sixteen live WebGL contexts and then starts
* killing the oldest to make room. Anything that mounts and unmounts paper as
* it scrolls — the reference page is forty-odd cards doing exactly that — goes
* over that ceiling not because too many sheets are on screen at once, but
* because the ones that left never gave their context back.
*
* React Three Fiber disposes the renderer's own resources on unmount, and that
* is not the same thing: the drawing context itself survives until the garbage
* collector gets to the canvas, which is whenever it likes. `forceContextLoss`
* is three.js's way of saying *now*, and it is the documented one.
*
* Measured on the reference page before this existed: one scroll to the bottom
* produced 101 "Too many active WebGL contexts" warnings at a peak of thirteen
* simultaneous canvases — comfortably under the cap, and still exhausting it.
* Nothing was visibly blank, because a card that scrolls back into view
* remounts and builds a fresh context; the cost was paid in that churn.
*
* Rendered inside a `<Canvas>`, where `useThree` can reach the renderer.
*/
function ReleaseContextOnUnmount() {
	const gl = useThree((s) => s.gl);
	useEffect(() => () => {
		gl.forceContextLoss();
		gl.dispose();
	}, [gl]);
	return null;
}
// packages/paperlab/src/scene/shadows.ts
/**
* The shadow filter every canvas the library owns asks for.
*
* `<Canvas shadows>` means PCFSoftShadowMap, which three removed in r186: it
* falls back to PCFShadowMap and warns every time a renderer's shadow map
* is reset. So ask for PCF by name where soft is gone, and keep soft where
* it still exists, so a consumer on an older three sees what they always did.
*/
const CANVAS_SHADOWS = Number.parseInt(REVISION, 10) >= 186 ? "percentage" : "soft";
// packages/paperlab/src/field/dropZones.tsx
/** Shared zone state: `<DropZone>` children register; the carry loop hit-tests. */
var DropZoneRegistry = class {
	zones = /* @__PURE__ */ new Map();
	hoveredId = null;
	listeners = /* @__PURE__ */ new Set();
	version = 0;
	register(zone) {
		this.zones.set(zone.id, zone);
		this.notify();
		return () => {
			this.zones.delete(zone.id);
			this.notify();
		};
	}
	list() {
		return [...this.zones.values()];
	}
	get(id) {
		return this.zones.get(id);
	}
	get hovered() {
		return this.hoveredId;
	}
	setHovered(id) {
		if (this.hoveredId === id) return;
		this.hoveredId = id;
		this.notify();
	}
	subscribe = (fn) => {
		this.listeners.add(fn);
		return () => this.listeners.delete(fn);
	};
	getVersion = () => this.version;
	notify() {
		this.version++;
		for (const fn of this.listeners) fn();
	}
};
const DropZoneContext = createContext(null);
const globCache = /* @__PURE__ */ new Map();
const globRegExp = (glob) => {
	let re = globCache.get(glob);
	if (!re) {
		re = new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`, "i");
		globCache.set(glob, re);
	}
	return re;
};
/** True when `name` matches the zone's accept globs (all zones accept by default). */
function zoneAccepts(zone, name) {
	if (!zone.accept || zone.accept.length === 0) return true;
	return zone.accept.some((glob) => globRegExp(glob).test(name));
}
const zoneContains = (zone, x, y) => Math.abs(x - zone.bounds.position[0]) <= zone.bounds.size[0] / 2 && Math.abs(y - zone.bounds.position[1]) <= zone.bounds.size[1] / 2;
/**
* A drop target inside a `<PaperField>`. While a paper is picked, its center
* is tested against the bounds each frame; hovering applies the highlight
* and release inside fires `placed` + `onPlace`.
*/
function DropZone(props) {
	const registry = useContext(DropZoneContext);
	const { id, accept, bounds, highlight = "glow", onPlace } = props;
	const place = useRef(onPlace);
	useEffect(() => {
		place.current = onPlace;
	}, [onPlace]);
	useEffect(() => {
		if (!registry) return;
		return registry.register({
			id,
			accept,
			bounds,
			highlight,
			onPlace: (paper, zone) => place.current?.(paper, zone)
		});
	}, [
		registry,
		id,
		JSON.stringify(accept ?? null),
		JSON.stringify(bounds),
		highlight
	]);
	if (!registry) return null;
	return /* @__PURE__ */ jsx(DropZoneVisual, {
		registry,
		config: {
			id,
			accept,
			bounds,
			highlight
		}
	});
}
/** The translucent target — brightens when the carried paper is over it. */
function DropZoneVisual({ registry, config }) {
	useSyncExternalStore(registry.subscribe, registry.getVersion, registry.getVersion);
	const hovered = registry.hovered === config.id;
	const style = config.highlight ?? "glow";
	const [w, h] = config.bounds.size;
	const edges = useMemo(() => {
		const plane = new THREE.PlaneGeometry(w, h);
		const geo = new THREE.EdgesGeometry(plane);
		plane.dispose();
		return geo;
	}, [w, h]);
	useEffect(() => () => edges.dispose(), [edges]);
	return /* @__PURE__ */ jsxs("group", {
		position: config.bounds.position,
		children: [style !== "outline" && /* @__PURE__ */ jsxs("mesh", { children: [/* @__PURE__ */ jsx("planeGeometry", { args: [w, h] }), /* @__PURE__ */ jsx("meshBasicMaterial", {
			color: hovered && style === "glow" ? "#8ea8ff" : "#5c6f9e",
			transparent: true,
			opacity: hovered && style === "glow" ? .32 : .14,
			depthWrite: false
		})] }), /* @__PURE__ */ jsx("lineSegments", {
			geometry: edges,
			children: /* @__PURE__ */ jsx("lineBasicMaterial", { color: hovered ? "#aebfff" : "#6b7da8" })
		})]
	});
}
// packages/paperlab/src/field/sheetGrid.ts
/**
* Pure grid math for the `sheet` layout — a block of stamps on a shared
* backing. Shared by the layout's pose function, the backing silhouette
* renderer, the outward-corner smart default, and the torn-perforation
* auto-wiring, so they can never disagree about where a slot sits.
*/
const sheetLayoutSchema = object({
	rows: number().int().min(1).max(12).default(2),
	columns: number().int().min(1).max(12).default(5),
	/** World-units gap between slots. Stamps are printed in register — no jitter. */
	gutter: number().min(0).max(1).default(.08),
	/** Slot footprint in world units (the paper preset should match). */
	cellWidth: number().min(.1).max(4).default(.72),
	cellHeight: number().min(.1).max(4).default(.86),
	/** Render the shared backing sheet behind the grid. */
	backing: boolean().default(true),
	backingMargin: number().min(0).max(1).default(.12)
});
/** Backing thickness + ε — papers float just above the backing sheet. */
const SHEET_LIFT = .012;
/**
* Cell footprint = the paper's own sheet dims unless the user set an
* explicit cellWidth/cellHeight — so `gutter` is literally the spacing
* between stamps, whatever preset populates the grid.
*/
function withSheetCellFromPaper(parsed, rawOptions, paperDims) {
	if (!paperDims) return parsed;
	const hasW = rawOptions !== void 0 && rawOptions.cellWidth !== void 0;
	const hasH = rawOptions !== void 0 && rawOptions.cellHeight !== void 0;
	if (hasW && hasH) return parsed;
	return {
		...parsed,
		cellWidth: hasW ? parsed.cellWidth : paperDims.width,
		cellHeight: hasH ? parsed.cellHeight : paperDims.height
	};
}
function sheetSlotXY(i, o) {
	const col = i % o.columns;
	const row = Math.floor(i / o.columns);
	return {
		x: (col - (o.columns - 1) / 2) * (o.cellWidth + o.gutter),
		y: ((o.rows - 1) / 2 - row) * (o.cellHeight + o.gutter)
	};
}
/** Grid bounds + margin — the backing sheet's size. */
function sheetBackingSize(o) {
	return {
		width: o.columns * o.cellWidth + (o.columns - 1) * o.gutter + o.backingMargin * 2,
		height: o.rows * o.cellHeight + (o.rows - 1) * o.gutter + o.backingMargin * 2
	};
}
/**
* The corner facing away from the sheet's center — what a thumb would find.
* A tie (an odd grid's exact-center row/column, where the
* cell straddles the midline) breaks outward-and-down: strict `<` on both
* axes sends the center right and down, so a dead-center cell peels
* bottom-right — the standalone peel default.
*/
function outwardCorner(i, o) {
	const col = i % o.columns;
	const row = Math.floor(i / o.columns);
	const horizontal = col + .5 < o.columns / 2 ? "left" : "right";
	return `${row + .5 < o.rows / 2 ? "top" : "bottom"}-${horizontal}`;
}
/**
* Perforation auto-wiring on detach: edges that faced a neighboring slot tear
* through; edges on the sheet's outer boundary keep their clean punches.
*/
function tornEdgesOnDetach(i, o) {
	const col = i % o.columns;
	const row = Math.floor(i / o.columns);
	return {
		top: row > 0 ? "torn" : "intact",
		bottom: row < o.rows - 1 ? "torn" : "intact",
		left: col > 0 ? "torn" : "intact",
		right: col < o.columns - 1 ? "torn" : "intact"
	};
}
// packages/paperlab/src/field/slots.ts
const EMPTY_SET = /* @__PURE__ */ new Set();
/**
* The effective slot list: explicit `papers`, the `images` sugar, or the
* twelve-blank default. ONE derivation shared by PaperFieldMesh and the
* PaperField wrapper, so the mesh and the keyboard mirror always agree on
* which papers exist.
*/
function effectiveFieldPapers(papers, images) {
	if (papers) return papers;
	if (images) return images.map((src) => ({ content: {
		type: "image",
		src,
		fit: "cover"
	} }));
	return Array.from({ length: 12 }, () => ({}));
}
/** Group slots by resolved preset — one instanced draw call per distinct preset. */
function groupFieldPapers(papers, fallback) {
	const groups = /* @__PURE__ */ new Map();
	papers.forEach((slot, i) => {
		const config = resolveConfig({ preset: slot.preset ?? fallback });
		const key = JSON.stringify(config);
		let group = groups.get(key);
		if (!group) {
			group = {
				config,
				indices: [],
				contents: []
			};
			groups.set(key, group);
		}
		group.indices.push(i);
		group.contents.push(slot.content ? contentSchema.parse(slot.content) : config.content);
	});
	return [...groups.values()];
}
/**
* Whether a field runs the per-paper interactive path. A stateful field is
* interactive by nature — and "stateful" must RESOLVE presets: a slot naming
* a stateful preset by string counts exactly like an inline `states` object.
* The single decision shared by PaperFieldMesh (render path) and PaperField
* (keyboard mirror), so pointer interaction and keyboard access never diverge.
*/
function fieldIsInteractive(papers, fallback, explicit) {
	if (explicit !== void 0) return explicit;
	return papers.some((s) => s.states) || groupFieldPapers(papers, fallback).some((g) => Boolean(g.config.states));
}
/**
* Resolve one slot to its final render config: preset (or fallback) + slot
* content + slot-level state overrides merged over the preset's states + the
* `sheet` smart default (an 'auto' peel corner resolves to the corner facing
* away from the sheet's center — what a thumb would find).
*/
function resolveFieldSlotConfig(slot, fallback, index, layoutId, layoutOptions) {
	let config = resolveConfig({ preset: slot.preset ?? fallback });
	const patch = {};
	if (slot.content) patch.content = slot.content;
	if (slot.states) patch.states = slot.states;
	if (layoutId === "sheet" && config.behavior?.type === "peel" && config.behavior.corner === "auto") patch.behavior = { corner: outwardCorner(index, sheetLayoutSchema.parse(layoutOptions)) };
	if (Object.keys(patch).length > 0) config = paperConfigSchema.parse(mergeConfig(config, patch));
	return config;
}
// packages/paperlab/src/content/atlas.ts
/**
* Field mode packs every paper's content into one grid atlas — one texture,
* one draw call. Tiles keep the sheet's aspect; images redraw their tile as
* they decode (LQIP-ish: stock tint first, pixels when ready).
*/
const MAX_ATLAS = 4096;
/**
* Grid shape for `count` tiles of a given aspect (height / width).
*
* Square tiles want a square grid, but a stage banner is 5.7 times taller
* than it is wide, and packing those into a square GRID makes an atlas five
* times taller than it is wide — which then has to be squashed to fit the
* texture budget, and the content with it. Choosing cols/rows ≈ aspect keeps
* the atlas itself roughly square whatever shape the paper is.
*/
function atlasGrid(count, aspect = 1) {
	const cols = Math.max(1, Math.min(count, Math.ceil(Math.sqrt(count * Math.max(aspect, .01)))));
	return {
		cols,
		rows: Math.max(1, Math.ceil(count / cols))
	};
}
function useContentAtlas(contents, sheet, stock) {
	const [atlas, setAtlas] = useState(null);
	const stableContents = useStable(contents);
	useEffect(() => {
		let disposed = false;
		const aspect = sheet.height / sheet.width;
		const { cols, rows } = atlasGrid(contents.length, aspect);
		let tileW = Math.min(1024, Math.floor(MAX_ATLAS / cols));
		let tileH = Math.round(tileW * aspect);
		if (tileH * rows > MAX_ATLAS) {
			tileH = Math.floor(MAX_ATLAS / rows);
			tileW = Math.max(1, Math.round(tileH / aspect));
		}
		const canvas = document.createElement("canvas");
		canvas.width = tileW * cols;
		canvas.height = tileH * rows;
		const ctx = canvas.getContext("2d");
		ctx.fillStyle = stock.color;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		const texture = new THREE.CanvasTexture(canvas);
		texture.colorSpace = THREE.SRGBColorSpace;
		texture.anisotropy = 4;
		setAtlas({
			texture,
			cols,
			rows
		});
		const drawTile = (index, tile) => {
			if (disposed) return;
			const x = index % cols * tileW;
			const y = Math.floor(index / cols) * tileH;
			ctx.drawImage(tile, x, y, tileW, tileH);
			texture.needsUpdate = true;
		};
		contents.forEach((content, index) => {
			if (content.type === "image") {
				const img = new Image();
				img.crossOrigin = "anonymous";
				img.onload = () => drawTile(index, renderContentToCanvas(content, sheet, stock, img));
				img.src = content.src;
			} else if (content.type === "text" || content.type === "receipt") document.fonts.ready.then(() => drawTile(index, renderContentToCanvas(content, sheet, stock)));
			else drawTile(index, renderContentToCanvas(content, sheet, stock));
		});
		return () => {
			disposed = true;
			texture.dispose();
		};
	}, [
		stableContents,
		sheet.width,
		sheet.height,
		stock.id
	]);
	return atlas;
}
// packages/paperlab/src/field/compose.ts
function glslType(value) {
	if (typeof value === "number") return "float";
	return [
		"float",
		"vec2",
		"vec3",
		"vec4"
	][value.length - 1];
}
/**
* Just the uniform VALUES for a stack (same namespaced keys as
* buildDisplacementGLSL) — cheap enough to call every frame while a behavior
* animates. Structure (names) is stable as long as the stack's type order is.
*/
function stackUniformValues(stack, sheet) {
	const uniforms = { uSheet: [sheet.width, sheet.height] };
	stack.forEach((instance, i) => {
		if (instance.enabled === false) return;
		const deformer = getDeformer(instance.type);
		if (!deformer.glsl) return;
		const ns = `u${cap(instance.type)}${i}_`;
		const values = deformer.glsl.uniforms(instance.options);
		for (const [key, value] of Object.entries(values)) uniforms[ns + key] = value;
	});
	return uniforms;
}
function buildDisplacementGLSL(stack, sheet) {
	const decls = ["uniform vec2 uSheet;", "float plBias = 1.0;"];
	const functions = [];
	const calls = [];
	const uniforms = { uSheet: [sheet.width, sheet.height] };
	stack.forEach((instance, i) => {
		if (instance.enabled === false) return;
		const deformer = getDeformer(instance.type);
		if (!deformer.glsl) throw new Error(`[paperlab] Deformer "${instance.type}" has no GLSL implementation, so it can't run in field mode.`);
		const ns = `u${cap(instance.type)}${i}_`;
		const fn = `pl_${instance.type}${i}`;
		const values = deformer.glsl.uniforms(instance.options);
		for (const [key, value] of Object.entries(values)) {
			decls.push(`uniform ${glslType(value)} ${ns}${key};`);
			uniforms[ns + key] = value;
		}
		const strength = deformer.glsl.strength;
		functions.push(deformer.glsl.chunk.replaceAll("FN", fn).replace(/U_(\w+)/g, (_, name) => name === strength ? `(${ns}${name} * plBias)` : ns + name));
		calls.push(`${fn}(q, uv, t);`);
	});
	const displaceSrc = `
vec3 plDisplace(vec3 p, vec2 uv, float t, float bias) {
  plBias = bias;
  vec3 q = p;
  ${calls.join("\n  ")}
  return q;
}
`;
	return {
		functionsSrc: `${decls.join("\n")}\n${functions.join("\n")}`,
		displaceSrc,
		uniforms
	};
}
/**
* The field-mode CSM vertex shader: displaced position + numerically
* recomputed normal (two tangent probes — exact normals of an arbitrary
* stack have no closed form).
*/
function buildFieldVertexShader(composed) {
	return `
uniform float uPlTime;
attribute float aPhase;
attribute float aAtlas;
attribute float aBias;
varying vec2 vPaperUv;
varying float vAtlas;
${TRANSLUCENCY_VARYINGS}
${composed.functionsSrc}
${composed.displaceSrc}
void main() {
  float t = uPlTime + aPhase;
  vec3 p = plDisplace(position, uv, t, aBias);
  vec2 step = uSheet * 0.01;
  vec3 px = plDisplace(position + vec3(step.x, 0.0, 0.0), uv + vec2(0.01, 0.0), t, aBias);
  vec3 py = plDisplace(position + vec3(0.0, step.y, 0.0), uv + vec2(0.0, 0.01), t, aBias);
  vec3 n = cross(px - p, py - p);
  csm_Normal = length(n) > 1e-12 ? normalize(n) : vec3(0.0, 0.0, 1.0);
  csm_Position = p;
${translucencyVertexChunk({
		model: "modelMatrix * instanceMatrix",
		position: "p",
		normal: "csm_Normal"
	})}
  vPaperUv = uv;
  vAtlas = aAtlas;
}
`;
}
/**
* Field fragment shader: per-instance tile from the shared content atlas on
* the FRONT face; the BACK face renders the stock with an optional reversed
* show-through ghost (per-paper back textures are a hero-mode feature).
*/
function buildFieldFragmentShader() {
	return `
uniform sampler2D uAtlas;
uniform vec2 uAtlasGrid;
uniform float uBackDarken;
uniform vec3 uStockColor;
uniform float uShowThrough;
varying vec2 vPaperUv;
varying float vAtlas;
${TRANSLUCENCY_FRAGMENT}
void main() {
  float col = mod(vAtlas, uAtlasGrid.x);
  float row = floor(vAtlas / uAtlasGrid.x);
  vec2 tiled = (vPaperUv + vec2(col, uAtlasGrid.y - 1.0 - row)) / uAtlasGrid;
  vec4 front = texture2D(uAtlas, tiled);
  if (gl_FrontFacing) {
    csm_DiffuseColor = front;
  } else {
    csm_DiffuseColor = vec4(uStockColor * mix(vec3(1.0), front.rgb, uShowThrough), 1.0);
    csm_DiffuseColor.rgb *= uBackDarken;
  }
  // Light coming through the sheet, filtered by what is printed on it. Same
  // ink either side — the light passes through the same fibres regardless of
  // which face happens to be turned toward the camera.
  csm_Emissive = plTransmission(front.rgb);
}
`;
}
function cap(s) {
	return s.charAt(0).toUpperCase() + s.slice(1).replace(/-(\w)/g, (_, c) => c.toUpperCase());
}
// packages/paperlab/src/stage/path.ts
const walkPathSchema = object({
	/**
	* Control points on the ground plane, [x, z]. The default walks away from
	* the camera down -Z — the shot every reference image is composed on.
	*/
	points: array(tuple([number(), number()])).min(2).default([[0, 9], [0, -9]]),
	/** Join the last point back to the first: an endless walk, and the only form `phase` can slide. */
	closed: boolean().default(false)
});
/** Polyline resolution. 24 per segment holds a tight curve to well under a millimetre of chord error. */
const SAMPLES_PER_SEGMENT = 24;
/** Coincident control points would collapse the knot spacing and divide by zero. */
const EPSILON = 1e-6;
/** Centripetal: alpha = 0.5. (0 would be uniform, 1 chordal.) */
const ALPHA = .5;
function knot(a, b, t) {
	return t + Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), EPSILON) ** ALPHA;
}
/** Linear interpolation in knot space — the Barry-Goldman building block. */
function lerpKnot(a, b, ta, tb, t) {
	const span = tb - ta;
	const k = span === 0 ? 0 : (t - ta) / span;
	return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}
/** One centripetal Catmull-Rom segment p1→p2, `u` in 0..1. */
function segmentPoint(p0, p1, p2, p3, u) {
	const t0 = 0;
	const t1 = knot(p0, p1, t0);
	const t2 = knot(p1, p2, t1);
	const t3 = knot(p2, p3, t2);
	const t = t1 + (t2 - t1) * u;
	const a1 = lerpKnot(p0, p1, t0, t1, t);
	const a2 = lerpKnot(p1, p2, t1, t2, t);
	const a3 = lerpKnot(p2, p3, t2, t3, t);
	return lerpKnot(lerpKnot(a1, a2, t0, t2, t), lerpKnot(a2, a3, t1, t3, t), t1, t2, t);
}
/** The phantom control point beyond an open path's end: reflect the interior neighbor. */
function reflect(end, inner) {
	return [2 * end[0] - inner[0], 2 * end[1] - inner[1]];
}
function createWalkPath(options) {
	const pts = options.points;
	const n = pts.length;
	const closed = options.closed && n > 2;
	const segments = closed ? n : n - 1;
	const samples = [];
	const cumulative = [];
	let total = 0;
	for (let seg = 0; seg < segments; seg++) {
		const p1 = pts[seg];
		const p2 = pts[(seg + 1) % n];
		const p0 = closed ? pts[(seg - 1 + n) % n] : seg > 0 ? pts[seg - 1] : reflect(pts[0], pts[1]);
		const p3 = closed ? pts[(seg + 2) % n] : seg + 2 < n ? pts[seg + 2] : reflect(pts[n - 1], pts[n - 2]);
		const last = seg === segments - 1 && !closed ? SAMPLES_PER_SEGMENT : 23;
		for (let k = 0; k <= last; k++) {
			const point = segmentPoint(p0, p1, p2, p3, k / SAMPLES_PER_SEGMENT);
			const previous = samples[samples.length - 1];
			if (previous) total += Math.hypot(point[0] - previous[0], point[1] - previous[1]);
			samples.push(point);
			cumulative.push(total);
		}
	}
	if (closed) {
		const first = samples[0];
		const previous = samples[samples.length - 1];
		total += Math.hypot(first[0] - previous[0], first[1] - previous[1]);
		samples.push([first[0], first[1]]);
		cumulative.push(total);
	}
	const length = total;
	function normalize(s) {
		if (!Number.isFinite(s)) return 0;
		if (!closed) return Math.min(Math.max(s, 0), 1);
		return s - Math.floor(s);
	}
	function pointAt(s) {
		const target = normalize(s) * length;
		if (length === 0) return [samples[0][0], samples[0][1]];
		let low = 0;
		let high = cumulative.length - 1;
		while (low < high) {
			const mid = low + high >> 1;
			if (cumulative[mid] < target) low = mid + 1;
			else high = mid;
		}
		const i = Math.max(low, 1);
		const before = cumulative[i - 1];
		const span = cumulative[i] - before;
		const k = span <= 0 ? 0 : (target - before) / span;
		const a = samples[i - 1];
		const b = samples[i];
		return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
	}
	/** Central difference over a fixed world-space step — stable at any path length. */
	function tangentAt(s) {
		const ds = length > 0 ? Math.min(.01, .5 / length) : .01;
		const here = normalize(s);
		const a = pointAt(closed ? here - ds : Math.max(here - ds, 0));
		const b = pointAt(closed ? here + ds : Math.min(here + ds, 1));
		const dx = b[0] - a[0];
		const dz = b[1] - a[1];
		const len = Math.hypot(dx, dz);
		return len < EPSILON ? [0, -1] : [dx / len, dz / len];
	}
	function normalAt(s) {
		const [tx, tz] = tangentAt(s);
		return [tz, -tx];
	}
	return {
		length,
		closed,
		pointAt,
		tangentAt,
		normalAt
	};
}
/**
* Building the arc-length table costs a few hundred flops, and `pose` runs
* per sheet per frame — so paths are memoized by value. Same options in,
* same object out, which keeps layouts pure from the outside.
*/
const cache = /* @__PURE__ */ new Map();
const CACHE_LIMIT = 32;
function getWalkPath(options) {
	const key = `${options.closed ? "c" : "o"}|${options.points.map((p) => `${p[0]},${p[1]}`).join(";")}`;
	const hit = cache.get(key);
	if (hit) return hit;
	const path = createWalkPath(options);
	if (cache.size >= CACHE_LIMIT) {
		const oldest = cache.keys().next().value;
		if (oldest !== void 0) cache.delete(oldest);
	}
	cache.set(key, path);
	return path;
}
// packages/paperlab/src/field/layouts/index.ts
/** For the odd caller that has no papers yet to measure. */
const DEFAULT_SHEET = {
	width: 1,
	height: 1.4
};
const TAU = Math.PI * 2;
const DEG$1 = Math.PI / 180;
/** Deterministic per-index jitter — layouts must be pure. */
function jitter(seed, i) {
	let h = Math.imul(seed * 1e3 + i + 1 ^ 2654435769, 2654435761);
	h = Math.imul(h ^ h >>> 13, 3266489917);
	return ((h ^ h >>> 16) >>> 0) / 4294967295 * 2 - 1;
}
/** 0 at the first sheet, 1 at the last — the spine of most layouts. */
function ramp(i, n) {
	return n > 1 ? i / (n - 1) : 1;
}
const ringSchema = object({
	radius: number().min(.5).max(12).default(2.6),
	tiltDeg: number().min(-45).max(45).default(8)
});
/** Prints pegged around a circle — the one carousel worth keeping. */
const ring = {
	id: "ring",
	label: "Ring",
	defaults: ringSchema.parse({}),
	optionsSchema: ringSchema,
	pose(i, n, o, phase) {
		const theta = (i / n + phase) * TAU;
		return {
			position: [
				Math.sin(theta) * o.radius,
				0,
				Math.cos(theta) * o.radius
			],
			rotation: [
				o.tiltDeg * Math.PI / 180,
				theta,
				0
			],
			scale: 1
		};
	}
};
const fanSchema = object({
	/** Total angular sweep from the first sheet to the last, degrees. */
	sweep: number().min(0).max(180).default(72),
	/** Where the shared pin sits, in half-sheet-heights below center. 1 = the bottom edge. */
	hinge: number().min(0).max(4).default(1.15),
	/** Thickness step so the sheets stack in order instead of z-fighting. */
	lift: number().min(.002).max(.08).default(.012),
	/** How much flatter the middle of the fan sits than its outer sheets. */
	bow: number().min(0).max(1).default(.7)
});
/**
* A Pantone deck, a paint-chip book, a hand of cards: every sheet pinned at
* one shared point and swung open. The sheets nearest the outside of the
* sweep carry the most curl, which is what sells the hinge as a hinge.
*/
const fan = {
	id: "fan",
	label: "Fan",
	defaults: fanSchema.parse({}),
	optionsSchema: fanSchema,
	pose(i, n, o, _phase, sheet) {
		const f = n > 1 ? i / (n - 1) : .5;
		const theta = (f - .5) * o.sweep * DEG$1;
		const hinge = o.hinge * sheet.height / 2;
		const open = Math.abs(f - .5) * 2;
		return {
			position: [
				-Math.sin(theta) * hinge,
				Math.cos(theta) * hinge - hinge,
				i * o.lift
			],
			rotation: [
				0,
				0,
				theta
			],
			scale: 1,
			bias: 1 - (1 - open) * o.bow
		};
	}
};
const spreadSchema = object({
	/** How far each sheet slides past the one below it. */
	slip: number().min(.02).max(2).default(.3),
	/** Direction of the slide, degrees. 0 slides right, 90 slides up. */
	angle: number().min(-180).max(180).default(28),
	lift: number().min(.002).max(.08).default(.012),
	/** How much more the sheets at the far end of the slide bow. */
	bow: number().min(0).max(1).default(.6),
	/** Nothing hand-slid is perfectly square — a touch of per-sheet rotation. */
	drift: number().min(0).max(1).default(.15)
});
/**
* A ream pushed sideways, or a deck dealt across a table: parallel sheets at
* a constant offset, each one bowing a little more as it comes free of the
* stack's weight.
*/
const spread = {
	id: "spread",
	label: "Spread",
	defaults: spreadSchema.parse({}),
	optionsSchema: spreadSchema,
	pose(i, n, o) {
		const centered = i - (n - 1) / 2;
		const a = o.angle * DEG$1;
		return {
			position: [
				Math.cos(a) * o.slip * centered,
				Math.sin(a) * o.slip * centered,
				i * o.lift
			],
			rotation: [
				0,
				0,
				jitter(11, i) * .2 * o.drift
			],
			scale: 1,
			bias: 1 - (1 - ramp(i, n)) * o.bow
		};
	}
};
const pileSchema = object({
	/** How far sheets wander from the center of the heap. */
	scatter: number().min(0).max(2).default(.22),
	/** Widest angle a sheet sits off square, degrees. */
	turn: number().min(0).max(180).default(24),
	lift: number().min(.002).max(.08).default(.011),
	/** How flat the sheets underneath are pressed by the ones on top. */
	press: number().min(0).max(1).default(.85),
	seed: number().int().min(0).max(9999).default(3)
});
/**
* The heap on a desk. The physical tell no parametric curve can fake: sheets
* rest ON each other, so only the top of the pile keeps its curl and
* everything below is pressed flat by the weight above it.
*/
const pile = {
	id: "pile",
	label: "Pile",
	defaults: pileSchema.parse({}),
	optionsSchema: pileSchema,
	pose(i, n, o) {
		return {
			position: [
				jitter(o.seed, i) * o.scatter,
				jitter(o.seed + 1, i) * o.scatter * .8,
				i * o.lift
			],
			rotation: [
				0,
				0,
				jitter(o.seed + 2, i) * o.turn * DEG$1
			],
			scale: 1,
			bias: 1 - (1 - ramp(i, n)) * o.press
		};
	}
};
const wallSchema = object({
	gapX: number().min(.05).max(1).default(.22),
	gapY: number().min(.05).max(1).default(.3),
	jitterAmt: number().min(0).max(1).default(.25),
	/** Spread of sag across the wall — no two pinned sheets hang alike. */
	sag: number().min(0).max(1).default(.45)
});
/** A studio wall of pinned sheets: a grid, but nothing hangs quite square. */
const wall = {
	id: "wall",
	label: "Wall",
	defaults: wallSchema.parse({}),
	optionsSchema: wallSchema,
	pose(i, n, o, _phase, sheet) {
		const cols = Math.ceil(Math.sqrt(n * sheet.height / sheet.width));
		const rows = Math.ceil(n / cols);
		const col = i % cols;
		const row = Math.floor(i / cols);
		const cellW = sheet.width + o.gapX;
		const cellH = sheet.height + o.gapY;
		return {
			position: [
				(col - (cols - 1) / 2) * cellW,
				((rows - 1) / 2 - row) * cellH,
				jitter(5, i) * .04 * o.jitterAmt * 4
			],
			rotation: [
				0,
				0,
				jitter(6, i) * .05 * o.jitterAmt * 4
			],
			scale: 1,
			bias: 1 - Math.abs(jitter(7, i)) * o.sag
		};
	}
};
const spillSchema = object({
	spreadX: number().min(.5).max(8).default(2.4),
	spreadY: number().min(.5).max(8).default(1.5),
	depth: number().min(0).max(6).default(1.6),
	/** How far sheets pitch and roll out of the picture plane. */
	tumble: number().min(0).max(1).default(.5),
	/** Spread of bend across the sheets — a spill does not fold them alike. */
	vary: number().min(0).max(1).default(.6),
	seed: number().int().min(0).max(9999).default(7)
});
/**
* A dropped folder's worth of paper, mid-air — what a `pile` looks like the
* moment before it settles. Loose in all three axes, and (the part that
* separates it from confetti) every sheet caught at its own angle AND its
* own amount of bend.
*/
const spill = {
	id: "spill",
	label: "Spill",
	defaults: spillSchema.parse({}),
	optionsSchema: spillSchema,
	pose(i, _n, o) {
		const tumble = o.tumble * 2;
		return {
			position: [
				jitter(o.seed, i) * o.spreadX,
				jitter(o.seed + 1, i) * o.spreadY,
				jitter(o.seed + 2, i) * o.depth
			],
			rotation: [
				jitter(o.seed + 3, i) * .4 * tumble,
				jitter(o.seed + 4, i) * .5 * tumble,
				jitter(o.seed + 5, i) * .4 * tumble
			],
			scale: .85 + Math.abs(jitter(o.seed + 6, i)) * .3,
			bias: 1 - Math.abs(jitter(o.seed + 7, i)) * o.vary
		};
	}
};
const sweepSchema = object({
	columns: number().int().min(1).max(24).default(5),
	/** Breathing room around each specimen. */
	gap: number().min(0).max(2).default(.22),
	/** Deformation at the first specimen and at the last. */
	from: number().min(0).max(1).default(0),
	to: number().min(0).max(1).default(1)
});
/**
* A specimen chart: the same sheet mounted in a grid, its deformation ramped
* across the series so one image shows a curl at ten stages instead of one.
* The layout the rest of this library exists to make possible — and the one
* that documents every deformer for free.
*
* Only as legible as the preset it charts: a sheet with no behavior or
* deformers has nothing for the ramp to scale, and every specimen comes out
* identical.
*/
const sweep = {
	id: "sweep",
	label: "Sweep",
	defaults: sweepSchema.parse({}),
	optionsSchema: sweepSchema,
	pose(i, n, o, _phase, sheet) {
		const cols = Math.min(o.columns, Math.max(n, 1));
		const rows = Math.ceil(n / cols);
		const col = i % cols;
		const row = Math.floor(i / cols);
		return {
			position: [
				(col - (cols - 1) / 2) * (sheet.width + o.gap),
				((rows - 1) / 2 - row) * (sheet.height + o.gap),
				0
			],
			rotation: [
				0,
				0,
				0
			],
			scale: 1,
			bias: o.from + (o.to - o.from) * ramp(i, n)
		};
	}
};
const bookSchema = object({
	/** How far the outermost page lifts off the block, degrees. */
	spread: number().min(0).max(150).default(55),
	/** Fraction of the pages bound to the left. 0 = a one-sided sample book. */
	split: number().min(0).max(1).default(.5),
	/** Page thickness — the gap between pages of one block. */
	lift: number().min(.001).max(.05).default(.008),
	/** How much more a lifted page arcs than one lying flat in the block. */
	gutter: number().min(0).max(1).default(.6)
});
/**
* An open codex: pages hinged on a shared spine, each block splaying away
* from the gutter. `split` slides it between the two bound forms paper takes
* — 0.5 is a book lying open, 0 is a swatch deck or sample book bound down
* one side. Pages lying flat in the block are pressed by the ones above;
* only the lifted pages keep their arc.
*/
const book = {
	id: "book",
	label: "Book",
	defaults: bookSchema.parse({}),
	optionsSchema: bookSchema,
	pose(i, n, o, _phase, sheet) {
		const half = sheet.width / 2;
		const left = Math.round(n * o.split);
		const onLeft = i < left;
		const count = onLeft ? left : n - left;
		const k = onLeft ? i : i - left;
		const f = count > 1 ? k / (count - 1) : 1;
		const theta = f * o.spread * DEG$1;
		const side = onLeft ? -1 : 1;
		const cos = Math.cos(theta);
		const sin = Math.sin(theta);
		const offset = k * o.lift;
		return {
			position: [
				side * (half * cos - offset * sin),
				0,
				half * sin + offset * cos
			],
			rotation: [
				0,
				-side * theta,
				0
			],
			scale: 1,
			bias: 1 - (1 - f) * o.gutter
		};
	}
};
const accordionSchema = object({
	/** How far each panel tilts off the strip's line, degrees. 0 = flat, 90 = shut. */
	angle: number().min(0).max(89).default(55),
	/** A concertina holds its creases — how much bow the panels keep. */
	slack: number().min(0).max(1).default(.15)
});
/**
* A concertina: panels alternating about creases they genuinely share, so
* the sheets read as ONE folded strip rather than as N separate papers —
* the only layout here where that is true. Adjacent edges are solved to
* meet, which is why it needs the sheet's real width.
*/
const accordion = {
	id: "accordion",
	label: "Accordion",
	defaults: accordionSchema.parse({}),
	optionsSchema: accordionSchema,
	pose(i, n, o, _phase, sheet) {
		const theta = o.angle * DEG$1;
		const side = i % 2 === 0 ? 1 : -1;
		const step = sheet.width * Math.cos(theta);
		return {
			position: [
				(i - (n - 1) / 2) * step,
				0,
				0
			],
			rotation: [
				0,
				side * theta,
				0
			],
			scale: 1,
			bias: o.slack
		};
	}
};
const rackSchema = object({
	/** Gap along the row, as a fraction of the paper's width. Under 1 they overlap. */
	spacing: number().min(.05).max(2).default(.82),
	/** How far a sheet leans back off vertical, degrees. */
	lean: number().min(0).max(70).default(16),
	/** How much that lean differs sheet to sheet — nothing propped is uniform. */
	vary: number().min(0).max(1).default(.55),
	/** Small rotations off square. */
	sway: number().min(0).max(1).default(.35),
	seed: number().int().min(0).max(9999).default(5)
});
/**
* Prints stood in a row and leaning back — against a wall, in a rack, propped
* along a shelf. The one arrangement here that RESTS on a surface rather than
* floating: every sheet pivots on the bottom edge it actually stands on, so
* the row shares a floor. The further a sheet has leaned, the more it bows
* under its own weight.
*
* (Stacking these front-to-back the way a letter tray really holds paper is
* physically honest and visually useless — the front sheet hides the rest.
* A row is the arrangement you can actually see.)
*/
const rack = {
	id: "rack",
	label: "Rack",
	defaults: rackSchema.parse({}),
	optionsSchema: rackSchema,
	pose(i, n, o, _phase, sheet) {
		const lean = o.lean * DEG$1 * (1 + jitter(o.seed, i) * o.vary);
		const half = sheet.height / 2;
		return {
			position: [
				(i - (n - 1) / 2) * sheet.width * o.spacing,
				half * Math.cos(lean),
				-half * Math.sin(lean) + i * .004
			],
			rotation: [
				-lean,
				jitter(o.seed + 1, i) * .12 * o.sway,
				jitter(o.seed + 2, i) * .06 * o.sway
			],
			scale: 1,
			bias: o.lean === 0 ? 0 : Math.min(1, lean / (o.lean * DEG$1 * (1 + o.vary)))
		};
	}
};
const colonnadeSchema = object({
	/** The walk the colonnade is built along — see `stage/path`. */
	path: walkPathSchema.prefault({}),
	/** Half-width of the clear aisle: how far each banner stands off the walk line. */
	aisle: number().min(.2).max(20).default(2.4),
	/** How much that gap opens and closes along the walk. Nothing hung by hand is a corridor. */
	breathe: number().min(0).max(1).default(.3),
	/** Widest angle a banner turns off square to the aisle, degrees. */
	twist: number().min(0).max(90).default(22),
	/** Fraction of the walk left clear at each end, so the figure has somewhere to enter from. */
	margin: number().min(0).max(.45).default(.05),
	/** Spread of banner heights, 0..1. */
	rise: number().min(0).max(1).default(.28),
	/**
	* How far the banners lift off the floor, as a fraction of their height.
	*
	* NEGATIVE is allowed, and it is what pooling actually requires. At 0 a
	* banner's bottom EDGE sits on the floor — which is not the same as paper
	* pooling on it, however much the old comment here claimed otherwise. A
	* ribbon creases a pool-length above its bottom edge, so it has to hang
	* that much lower for the crease to land on the ground and the slack to
	* lie ON it rather than in mid-air parallel to it.
	*
	* The bound used to be 0, so the one thing this option documented itself
	* as doing was the one thing it could not do.
	*/
	hover: number().min(-.5).max(1).default(0),
	/** Spread of deformation — no two lengths of hung paper drape alike. */
	drape: number().min(0).max(1).default(.5),
	seed: number().int().min(0).max(9999).default(2)
});
/**
* A nave of hanging banners flanking a walk: paper as ARCHITECTURE rather
* than as an object on a desk. The first layout here that arranges along a
* path instead of around an origin, which is what lets a figure walk through
* it — the aisle is guaranteed clear because the banners are placed off the
* walk line, not merely near it.
*
* Banners alternate ranks (left, right, left…) and the two ranks are
* staggered by a quarter step, so you pass them one at a time rather than
* through a ladder of matched pairs. Each faces across the aisle: a banner
* ahead of you presents its face, which is the whole reason to print
* anything on it.
*/
/**
* How far along the walk banner `i` stands, before any phase offset.
*
* Pulled out of `pose` because two things now need it and they must not
* disagree: the banner is PLACED here, and stage mode STOPS here when the
* viewer steps from one paper to the next. A stop that is not where the
* paper is would be a navigation that misses everything it aims at.
*/
function colonnadeStop(i, n, margin) {
	const side = i % 2 === 0 ? 1 : -1;
	const pairs = Math.max(Math.ceil(n / 2), 1);
	const k = Math.floor(i / 2);
	const span = 1 - margin * 2;
	const step = pairs > 1 ? span / (pairs - 1) : 0;
	return margin + (pairs > 1 ? k * step : span / 2) + side * step * .25;
}
const colonnade = {
	id: "colonnade",
	label: "Colonnade",
	defaults: colonnadeSchema.parse({}),
	optionsSchema: colonnadeSchema,
	walkStops(n, o) {
		return Array.from({ length: n }, (_, i) => colonnadeStop(i, n, o.margin));
	},
	pose(i, n, o, phase, sheet) {
		const path = getWalkPath(o.path);
		const side = i % 2 === 0 ? 1 : -1;
		const base = colonnadeStop(i, n, o.margin);
		const s = path.closed ? base + phase : base;
		const [px, pz] = path.pointAt(s);
		const [nx, nz] = path.normalAt(s);
		const scale = 1 + jitter(o.seed, i) * o.rise * .5;
		const offset = o.aisle * (1 + jitter(o.seed + 1, i) * o.breathe);
		const height = sheet.height * scale;
		const yaw = Math.atan2(-side * nx, -side * nz) + jitter(o.seed + 2, i) * o.twist * DEG$1;
		return {
			position: [
				px + nx * side * offset,
				height / 2 + height * o.hover,
				pz + nz * side * offset
			],
			rotation: [
				0,
				yaw,
				0
			],
			scale,
			bias: 1 - Math.abs(jitter(o.seed + 3, i)) * o.drape
		};
	}
};
/**
* A block of stamps: flat rows × columns grid in register, floating a hair
* above the (field-rendered) backing sheet. Standard layout contract — it
* also works standalone as a plain grid; `backing`/`backingMargin` are read
* by the field renderer, not by `pose`.
*/
const sheet = {
	id: "sheet",
	label: "Sheet",
	defaults: sheetLayoutSchema.parse({}),
	optionsSchema: sheetLayoutSchema,
	pose(i, _n, o) {
		const { x, y } = sheetSlotXY(i, o);
		return {
			position: [
				x,
				y,
				SHEET_LIFT
			],
			rotation: [
				0,
				0,
				0
			],
			scale: 1
		};
	}
};
const registry = /* @__PURE__ */ new Map();
function registerLayout(layout) {
	registry.set(layout.id, layout);
}
function getLayout(id) {
	const layout = registry.get(id);
	if (!layout) throw new Error(`[paperlab] Unknown layout "${id}". Registered: ${[...registry.keys()].join(", ")}`);
	return layout;
}
function listLayouts() {
	return [...registry.keys()];
}
registerLayout(ring);
registerLayout(fan);
registerLayout(spread);
registerLayout(pile);
registerLayout(wall);
registerLayout(spill);
registerLayout(sweep);
registerLayout(book);
registerLayout(accordion);
registerLayout(rack);
registerLayout(colonnade);
registerLayout(sheet);
// packages/paperlab/src/field/stack.ts
/**
* The deformer stack one field group renders, at a given behavior progress.
*
* A raw `deformers` array is the Advanced fork of a behavior and wins over
* one — the same precedence the hero path's `buildStack` applies. Field mode
* once read `behavior` only, so a preset shaped by `deformers` (the way to
* say "this print has a permanent bow") silently rendered flat.
*/
function fieldShapeStack(config, progress) {
	if (config.deformers) return resolveDeformerStack(config.deformers);
	if (!config.behavior) return [];
	const behavior = getBehavior(config.behavior.type);
	const options = {
		...config.behavior,
		[behavior.progressParam]: progress
	};
	return behavior.stack(options, config.sheet);
}
// packages/paperlab/src/field/fieldGroup.tsx
const scratchObj = new THREE.Object3D();
const scratchAero = {
	position: [
		0,
		0,
		0
	],
	rotation: [
		0,
		0,
		0
	]
};
/** Mirrors the hero path's sweep sampling — see PaperMesh. */
const PROGRESS_SAMPLES = [
	0,
	.25,
	.5,
	.75,
	1
];
/** Opting a mesh out of raycasting entirely — cheaper than testing and discarding. */
const NO_RAYCAST = () => {};
/** One instanced mesh: one preset's sheet/stock/behavior across its slots. */
function FieldGroup({ group, shared, onSelect, segmentCeiling }) {
	const autoCeiling = Math.min(segmentCeiling ?? 128, 128);
	const { config, indices, contents } = group;
	const count = indices.length;
	const stock = getStock(config.stock);
	const rig = useLightRig(config.scene.lighting);
	const behavior = config.behavior && !config.deformers ? getBehavior(config.behavior.type) : null;
	const progressRef = useRef(behavior ? config.behavior[behavior.progressParam] : 0);
	const buildStackAt = (progress) => fieldShapeStack(config, progress);
	const initialStack = useMemo(() => buildStackAt(progressRef.current), [
		JSON.stringify(config.behavior ?? null),
		JSON.stringify(config.deformers ?? null),
		JSON.stringify(config.sheet)
	]);
	const structureKey = initialStack.map((i) => i.type).join("|");
	const geometry = useMemo(() => {
		const floor = stackMinSegments(initialStack, config.sheet);
		const want = [0, 0];
		for (const p of PROGRESS_SAMPLES) {
			const [x, y] = stackAutoSegments(buildStackAt(p), config.sheet);
			if (x > want[0]) want[0] = x;
			if (y > want[1]) want[1] = y;
		}
		const geo = createSheetGeometry({
			...config.sheet,
			segments: config.sheet.segments === "auto" ? "auto" : Math.min(config.sheet.segments, 48)
		}, [Math.min(floor[0], 48), Math.min(floor[1], 48)], [Math.min(want[0], autoCeiling), Math.min(want[1], autoCeiling)]);
		const atlasIdx = new Float32Array(count);
		const phase = new Float32Array(count);
		const bias = new Float32Array(count).fill(1);
		for (let i = 0; i < count; i++) {
			atlasIdx[i] = i;
			phase[i] = indices[i] * .618034 % 1 * 4;
		}
		geo.setAttribute("aAtlas", new THREE.InstancedBufferAttribute(atlasIdx, 1));
		geo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phase, 1));
		geo.setAttribute("aBias", new THREE.InstancedBufferAttribute(bias, 1));
		return geo;
	}, [
		JSON.stringify(config.sheet),
		structureKey,
		count,
		autoCeiling
	]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	const atlas = useContentAtlas(contents, config.sheet, stock);
	const shader = useMemo(() => {
		const composed = buildDisplacementGLSL(initialStack, config.sheet);
		const uniforms = {};
		for (const [name, value] of Object.entries(composed.uniforms)) uniforms[name] = { value: Array.isArray(value) && value.length === 2 ? new THREE.Vector2(...value) : value };
		uniforms.uPlTime = { value: 0 };
		uniforms.uAtlas = { value: null };
		uniforms.uAtlasGrid = { value: new THREE.Vector2(1, 1) };
		uniforms.uBackDarken = { value: 1 - Math.min(.45, .12 + config.sheet.thickness * .9) * stock.opacity };
		uniforms.uStockColor = { value: new THREE.Color(stock.color) };
		uniforms.uShowThrough = { value: config.surface.showThrough ?? stock.showThrough };
		Object.assign(uniforms, translucencyUniforms(config.surface.translucency ?? stock.translucency, rig));
		return {
			vertexShader: buildFieldVertexShader(composed),
			fragmentShader: buildFieldFragmentShader(),
			uniforms
		};
	}, [
		structureKey,
		JSON.stringify(config.sheet),
		stock.id,
		config.surface.showThrough,
		config.surface.translucency
	]);
	useEffect(() => {
		const values = translucencyValues(config.surface.translucency ?? stock.translucency, rig);
		shader.uniforms.uTranslucency.value = values.translucency;
		shader.uniforms.uBackLightDir.value.copy(values.direction);
		shader.uniforms.uBackLightColor.value.copy(values.color);
		shader.uniforms.uAmbientTransmission.value = values.ambient;
	}, [
		shader,
		rig,
		config.surface.translucency,
		stock.translucency
	]);
	useEffect(() => {
		if (!atlas) return;
		shader.uniforms.uAtlas.value = atlas.texture;
		shader.uniforms.uAtlasGrid.value.set(atlas.cols, atlas.rows);
	}, [atlas, shader]);
	useEffect(() => {
		if (!behavior || shared.reduced) return;
		const state = { p: progressRef.current };
		const tween = gsap.to(state, {
			p: 1,
			duration: behavior.duration * Math.max(.05, 1 - state.p),
			ease: "power2.inOut",
			yoyo: behavior.loopMode === "yoyo",
			repeat: -1,
			onUpdate: () => {
				progressRef.current = state.p;
			}
		});
		return () => {
			tween.kill();
		};
	}, [structureKey, shared.reduced]);
	const meshRef = useRef(null);
	useFrame(({ clock }) => {
		const mesh = meshRef.current;
		if (!mesh) return;
		const elapsed = clock.elapsedTime - Math.max(shared.mountTimeRef.current, 0);
		shader.uniforms.uPlTime.value = shared.reduced ? 0 : clock.elapsedTime;
		if (behavior) {
			const values = stackUniformValues(buildStackAt(progressRef.current), config.sheet);
			for (const [name, value] of Object.entries(values)) {
				const uniform = shader.uniforms[name];
				if (!uniform) continue;
				if (uniform.value instanceof THREE.Vector2 && Array.isArray(value)) uniform.value.set(value[0], value[1]);
				else uniform.value = value;
			}
		}
		const layout = getLayout(shared.layoutId);
		const morph = shared.morphRef.current;
		const behaviorTransform = behavior?.transform && config.behavior ? behavior : null;
		const biasAttr = geometry.getAttribute("aBias");
		const biases = biasAttr.array;
		let biasChanged = false;
		for (let j = 0; j < count; j++) {
			const i = indices[j];
			let pose = layout.pose(i, shared.total, shared.layoutOptions, shared.phaseRef.current, shared.sheet);
			if (morph.from && morph.t < 1) pose = lerpPose(getLayout(morph.from.id).pose(i, shared.total, morph.from.options, shared.phaseRef.current, shared.sheet), pose, easeInOut(morph.t));
			if (shared.entranceType !== "none") {
				const tIn = Math.min(1, Math.max(0, (elapsed - i * shared.stagger) / shared.entranceDuration));
				if (tIn < 1) pose = lerpPose(entrancePose(shared.entranceType, i, pose), pose, easeOut(tIn));
			}
			const bias = Math.min(1, Math.max(0, pose.bias ?? 1));
			if (biases[j] !== bias) {
				biases[j] = bias;
				biasChanged = true;
			}
			scratchObj.position.set(...pose.position);
			scratchObj.rotation.set(...pose.rotation);
			scratchObj.scale.setScalar(pose.scale);
			if (behaviorTransform) {
				const pose2 = scratchAero;
				pose2.position[0] = pose2.position[1] = pose2.position[2] = 0;
				pose2.rotation[0] = pose2.rotation[1] = pose2.rotation[2] = 0;
				const t = shared.reduced ? 0 : clock.elapsedTime + i * .618034 % 1 * 4;
				behaviorTransform.transform({
					...config.behavior,
					[behaviorTransform.progressParam]: progressRef.current
				}, t, pose2, shared.sheet);
				scratchObj.position.x += pose2.position[0];
				scratchObj.position.y += pose2.position[1];
				scratchObj.position.z += pose2.position[2];
				scratchObj.rotation.x += pose2.rotation[0];
				scratchObj.rotation.y += pose2.rotation[1];
				scratchObj.rotation.z += pose2.rotation[2];
			}
			scratchObj.updateMatrix();
			mesh.setMatrixAt(j, scratchObj.matrix);
		}
		mesh.instanceMatrix.needsUpdate = true;
		if (biasChanged) biasAttr.needsUpdate = true;
	});
	return /* @__PURE__ */ jsx("instancedMesh", {
		ref: meshRef,
		args: [
			geometry,
			void 0,
			count
		],
		frustumCulled: false,
		castShadow: true,
		receiveShadow: true,
		raycast: onSelect ? THREE.InstancedMesh.prototype.raycast : NO_RAYCAST,
		onClick: onSelect && ((event) => {
			if (event.instanceId === void 0) return;
			const paper = indices[event.instanceId];
			if (paper === void 0) return;
			event.stopPropagation();
			onSelect(paper);
		}),
		children: /* @__PURE__ */ jsx(React_default, {
			baseMaterial: THREE.MeshStandardMaterial,
			vertexShader: shader.vertexShader,
			fragmentShader: shader.fragmentShader,
			uniforms: shader.uniforms,
			roughness: stock.roughness,
			metalness: 0,
			side: THREE.DoubleSide
		}, `${structureKey}:${count}`)
	});
}
function entrancePose(type, i, target) {
	if (type === "rise") return {
		position: [
			target.position[0],
			target.position[1] - 3.2,
			target.position[2] - .5
		],
		rotation: [
			target.rotation[0] - .7,
			target.rotation[1],
			target.rotation[2] + .25
		],
		scale: target.scale * .85,
		bias: target.bias
	};
	const a = i * 2.399;
	return {
		position: [
			Math.cos(a) * 7,
			Math.sin(a * 1.3) * 4,
			Math.sin(a) * 6
		],
		rotation: [
			Math.sin(a) * 2,
			a,
			Math.cos(a) * 2
		],
		scale: target.scale * .6,
		bias: target.bias
	};
}
function lerpPose(a, b, t) {
	const lerp = (x, y) => x + (y - x) * t;
	return {
		position: [
			lerp(a.position[0], b.position[0]),
			lerp(a.position[1], b.position[1]),
			lerp(a.position[2], b.position[2])
		],
		rotation: [
			lerp(a.rotation[0], b.rotation[0]),
			lerp(a.rotation[1], b.rotation[1]),
			lerp(a.rotation[2], b.rotation[2])
		],
		scale: lerp(a.scale, b.scale),
		bias: lerp(a.bias ?? 1, b.bias ?? 1)
	};
}
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeInOut = (t) => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
// packages/paperlab/src/content/backing.ts
/** Pure: where each slot's silhouette sits on the backing, in canvas UV. */
function silhouetteRects(o, count) {
	const { width, height } = sheetBackingSize(o);
	const rects = [];
	for (let i = 0; i < count; i++) {
		const { x, y } = sheetSlotXY(i, o);
		rects.push({
			x: (x - o.cellWidth / 2 + width / 2) / width,
			y: (height / 2 - y - o.cellHeight / 2) / height,
			w: o.cellWidth / width,
			h: o.cellHeight / height
		});
	}
	return rects;
}
/** Lighten a hex tint toward white by `amount` (0..1). */
function lightenHex(hex, amount) {
	const n = parseInt(hex.replace("#", ""), 16);
	const ch = (shift) => {
		const c = n >> shift & 255;
		return Math.min(255, Math.round(c + (255 - c) * amount));
	};
	return `#${(ch(16) << 16 | ch(8) << 8 | ch(0)).toString(16).padStart(6, "0")}`;
}
/** Draw the backing content onto a canvas (called on state change only). */
function drawBacking(canvas, spec) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const { width: cw, height: chh } = canvas;
	ctx.fillStyle = spec.tint;
	ctx.fillRect(0, 0, cw, chh);
	silhouetteRects(spec.options, spec.count).forEach((r, i) => {
		const removed = spec.removed.has(i);
		const x = r.x * cw;
		const y = r.y * chh;
		const w = r.w * cw;
		const h = r.h * chh;
		const radius = Math.min(w, h) * .06;
		ctx.fillStyle = lightenHex(spec.tint, removed ? .5 : .07);
		roundedRect(ctx, x, y, w, h, radius);
		ctx.fill();
		if (removed) {
			const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
			sheen.addColorStop(0, "rgba(255,255,255,0)");
			sheen.addColorStop(.5, "rgba(255,255,255,0.35)");
			sheen.addColorStop(1, "rgba(255,255,255,0)");
			ctx.fillStyle = sheen;
			roundedRect(ctx, x, y, w, h, radius);
			ctx.fill();
		}
	});
}
function roundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
// packages/paperlab/src/field/backingSheet.tsx
/** Warmer than printer stock — the classic gummed backing paper. */
const BACKING_TINT = "#f3ecdd";
/**
* The shared sheet behind a stamp grid: one extra paper sized to the grid
* bounds + margin, non-interactive, excluded from `papers` indices. Its
* content is a generated canvas of ghost silhouettes, redrawn on state
* change (never per-frame).
*/
function BackingSheet({ options, count, removed }) {
	const { width, height } = sheetBackingSize(options);
	const canvas = useMemo(() => {
		if (typeof document === "undefined") return null;
		const c = document.createElement("canvas");
		const scale = Math.min(1024, Math.round(360 * Math.max(width, height))) / Math.max(width, height);
		c.width = Math.max(2, Math.round(width * scale));
		c.height = Math.max(2, Math.round(height * scale));
		return c;
	}, [width, height]);
	const texture = useMemo(() => canvas ? new THREE.CanvasTexture(canvas) : null, [canvas]);
	const removedKey = [...removed].sort((a, b) => a - b).join(",");
	useEffect(() => {
		if (!canvas || !texture) return;
		drawBacking(canvas, {
			options,
			count,
			tint: BACKING_TINT,
			removed
		});
		texture.needsUpdate = true;
	}, [
		canvas,
		texture,
		JSON.stringify(options),
		count,
		removedKey
	]);
	useEffect(() => () => texture?.dispose(), [texture]);
	return /* @__PURE__ */ jsxs("mesh", {
		receiveShadow: true,
		children: [/* @__PURE__ */ jsx("planeGeometry", { args: [width, height] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
			map: texture,
			color: "#ffffff",
			roughness: .92,
			metalness: 0
		})]
	});
}
// packages/paperlab/src/field/interactiveField.tsx
/** Behaviors with a grab point — the only ones a drag can pick. */
const PICK_BEHAVIORS = /* @__PURE__ */ new Set(["peel", "carry"]);
/**
* The interactive field: one hero-path PaperMesh per slot posed by the
* layout, plus the carry controller — press past `pickThreshold` tears the
* paper off (perforation auto-wires torn), it flies with the cursor
* fluttering from drag velocity, zones test its center each frame, release
* settles (snap → press → flatten) or flutters back to its slot.
*/
function InteractiveField(props) {
	const { papers, fallback, layoutId, layoutOptions, sheetOptions } = props;
	const total = papers.length;
	const layout = getLayout(layoutId);
	const reduced = usePrefersReducedMotion(props.reducedMotion);
	const contextRegistry = useContext(DropZoneContext);
	const registry = useMemo(() => contextRegistry ?? new DropZoneRegistry(), [contextRegistry]);
	const camera = useThree((s) => s.camera);
	const gl = useThree((s) => s.gl);
	const controls = useThree((s) => s.controls);
	const [removed, setRemoved] = useState(EMPTY_SET);
	const [slotPatches, setSlotPatches] = useState({});
	const [slotStates, setSlotStates] = useState({});
	const slotConfigs = useMemo(() => papers.map((slot, i) => {
		const config = resolveFieldSlotConfig(slot, fallback, i, layoutId, layoutOptions);
		const patch = slotPatches[i];
		return patch ? paperConfigSchema.parse(mergeConfig(config, patch)) : config;
	}), [
		JSON.stringify(papers),
		JSON.stringify(fallback ?? null),
		layoutId,
		JSON.stringify(layoutOptions),
		slotPatches
	]);
	const poses = useMemo(() => slotConfigs.map((_, i) => layout.pose(i, total, layoutOptions, 0, props.sheet)), [
		layoutId,
		JSON.stringify(layoutOptions),
		total,
		props.sheet.width,
		props.sheet.height
	]);
	const groupRefs = useRef([]);
	const handleRefs = useRef([]);
	const pressRef = useRef(null);
	const carriedRef = useRef(null);
	const zonesLive = () => [...props.zones ?? [], ...registry.list()];
	const slotName = (i) => {
		const preset = papers[i]?.preset ?? fallback;
		return typeof preset === "string" ? preset : slotConfigs[i]?.meta.name ?? "paper";
	};
	const onSlotState = (i, state) => {
		setSlotStates((prev) => ({
			...prev,
			[i]: state
		}));
		if (state === "picked" || state === "placed") setRemoved((prev) => prev.has(i) ? prev : new Set(prev).add(i));
		props.onSlotStateChange?.(i, state);
	};
	const raycaster = useMemo(() => new THREE.Raycaster(), []);
	const planeScratch = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
	const pointScratch = useMemo(() => new THREE.Vector3(), []);
	const ndcScratch = useMemo(() => new THREE.Vector2(), []);
	const planePoint = (clientX, clientY, planeZ) => {
		const rect = gl.domElement.getBoundingClientRect();
		ndcScratch.set((clientX - rect.left) / rect.width * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
		raycaster.setFromCamera(ndcScratch, camera);
		planeScratch.constant = -planeZ;
		const hit = raycaster.ray.intersectPlane(planeScratch, pointScratch);
		return hit ? [hit.x, hit.y] : null;
	};
	const pick = (slot, atX, atY, pointerId = null) => {
		const config = slotConfigs[slot];
		const handle = handleRefs.current[slot];
		const home = poses[slot];
		if (!config?.states || !handle || !home) return false;
		if (!config.behavior || !PICK_BEHAVIORS.has(config.behavior.type)) return false;
		if (slotStates[slot] === "placed" || carriedRef.current) return false;
		const patch = {};
		if (sheetOptions && config.surface.perforation) patch.surface = { perforation: { state: {
			...tornEdgesOnDetach(slot, sheetOptions),
			...config.surface.perforation.state
		} } };
		if (!(config.states.states.picked?.overrides)?.behavior) patch.states = { states: { picked: { overrides: { behavior: {
			type: "carry",
			grab: config.behavior.type === "peel" && config.behavior.corner !== "auto" ? config.behavior.corner : "top-left",
			drive: .3
		} } } } };
		if (Object.keys(patch).length > 0) setSlotPatches((prev) => ({
			...prev,
			[slot]: mergeConfig(prev[slot] ?? {}, patch)
		}));
		handle.pickProgrammatic();
		carriedRef.current = {
			slot,
			pointerId,
			x: {
				value: atX,
				velocity: 0
			},
			y: {
				value: atY,
				velocity: 0
			},
			targetX: atX,
			targetY: atY,
			lastX: atX,
			lastY: atY,
			homePose: home,
			settling: false
		};
		if (controls) controls.enabled = false;
		return true;
	};
	const settleInto = (carried, zone) => {
		const group = groupRefs.current[carried.slot];
		const handle = handleRefs.current[carried.slot];
		if (!group || !handle) return;
		carried.settling = true;
		handle.placeProgrammatic();
		handle.set("drive", 0);
		registry.setHovered(null);
		const paper = {
			slot: carried.slot,
			presetName: slotName(carried.slot),
			config: slotConfigs[carried.slot]
		};
		const zoneZ = zone.bounds.position[2];
		const done = () => {
			carriedRef.current = null;
			if (controls) controls.enabled = true;
			zone.onPlace?.(paper, zone.id);
			props.onPlace?.(paper, zone.id);
		};
		if (reduced) {
			group.position.set(group.position.x, group.position.y, zoneZ + .005);
			group.rotation.set(0, 0, 0);
			group.scale.setScalar(1);
			done();
			return;
		}
		const tl = gsap.timeline({ onComplete: done });
		tl.to(group.position, {
			z: zoneZ + .005,
			duration: .12,
			ease: "power3.out"
		}, 0);
		tl.to(group.rotation, {
			x: 0,
			y: 0,
			z: 0,
			duration: .12,
			ease: "power3.out"
		}, 0);
		tl.to(group.scale, {
			x: 1.02,
			y: 1.02,
			z: 1,
			duration: .09,
			ease: "power2.in"
		}, .12);
		tl.to(group.position, {
			z: zoneZ + .001,
			duration: .18,
			ease: "power2.out"
		}, .12);
		tl.to(group.scale, {
			x: .985,
			y: .985,
			duration: .06,
			ease: "power1.inOut"
		}, .3);
		tl.to(group.scale, {
			x: 1,
			y: 1,
			duration: .06,
			ease: "power1.out"
		}, .36);
	};
	const returnHome = (carried) => {
		const group = groupRefs.current[carried.slot];
		const handle = handleRefs.current[carried.slot];
		if (!group || !handle) return;
		carried.settling = true;
		registry.setHovered(null);
		const home = carried.homePose;
		const done = () => {
			handle.returnProgrammatic();
			carriedRef.current = null;
			if (controls) controls.enabled = true;
		};
		if (reduced) {
			group.position.set(...home.position);
			group.rotation.set(...home.rotation);
			group.scale.setScalar(home.scale);
			done();
			return;
		}
		const from = {
			x: group.position.x,
			y: group.position.y,
			z: group.position.z
		};
		const dist = Math.hypot(from.x - home.position[0], from.y - home.position[1]);
		const duration = Math.min(.8, Math.max(.25, dist * .55));
		const arc = Math.min(.35, dist * .25);
		const proxy = { t: 0 };
		gsap.to(proxy, {
			t: 1,
			duration,
			ease: "power2.inOut",
			onUpdate: () => {
				const t = proxy.t;
				const lift = Math.sin(t * Math.PI) * arc;
				group.position.x = from.x + (home.position[0] - from.x) * t;
				group.position.y = from.y + (home.position[1] - from.y) * t + lift;
				group.position.z = from.z + (home.position[2] - from.z) * t;
				handle.set("drive", (1 - t) * .5);
			},
			onComplete: done
		});
		gsap.to(group.rotation, {
			x: home.rotation[0],
			y: home.rotation[1],
			z: home.rotation[2],
			duration
		});
		gsap.to(group.scale, {
			x: home.scale,
			y: home.scale,
			z: home.scale,
			duration: duration * .5
		});
	};
	const onPointerMoveRef = useRef(() => {});
	onPointerMoveRef.current = (e) => {
		const press = pressRef.current;
		const carried = carriedRef.current;
		if (carried && !carried.settling && (carried.pointerId === null || e.pointerId === carried.pointerId)) {
			const hit = planePoint(e.clientX, e.clientY, carried.homePose.position[2] + .15);
			if (hit) {
				carried.targetX = hit[0];
				carried.targetY = hit[1];
			}
			return;
		}
		if (!press) return;
		const hit = planePoint(e.clientX, e.clientY, poses[press.slot]?.position[2] ?? 0);
		if (!hit) return;
		if (Math.hypot(hit[0] - press.startX, hit[1] - press.startY) > (slotConfigs[press.slot]?.states?.pickThreshold ?? .1)) {
			const { slot, pointerId } = press;
			pressRef.current = null;
			pick(slot, hit[0], hit[1], pointerId);
		}
	};
	const onPointerUpRef = useRef(() => {});
	onPointerUpRef.current = (e) => {
		pressRef.current = null;
		const carried = carriedRef.current;
		if (!carried || carried.settling) return;
		if (carried.pointerId !== null && e.pointerId !== carried.pointerId) return;
		const name = slotName(carried.slot);
		const zone = zonesLive().find((z) => zoneContains(z, carried.x.value, carried.y.value) && zoneAccepts(z, name));
		if (zone) settleInto(carried, zone);
		else returnHome(carried);
	};
	useEffect(() => {
		const move = (e) => onPointerMoveRef.current(e);
		const up = (e) => onPointerUpRef.current(e);
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
		return () => {
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
		};
	}, []);
	useFrame((_, delta) => {
		const carried = carriedRef.current;
		if (!carried || carried.settling) return;
		const group = groupRefs.current[carried.slot];
		const handle = handleRefs.current[carried.slot];
		if (!group || !handle) return;
		const dt = Math.min(delta, 1 / 30);
		if (reduced) {
			carried.x.value = carried.lastX = carried.targetX;
			carried.y.value = carried.lastY = carried.targetY;
			group.position.x = carried.targetX;
			group.position.y = carried.targetY;
			group.position.z = carried.homePose.position[2] + .15;
		} else {
			dampTo(carried.x, carried.targetX, .09, dt);
			dampTo(carried.y, carried.targetY, .09, dt);
			const vx = (carried.x.value - carried.lastX) / dt;
			const vy = (carried.y.value - carried.lastY) / dt;
			carried.lastX = carried.x.value;
			carried.lastY = carried.y.value;
			const speed = Math.hypot(vx, vy);
			group.position.x = carried.x.value;
			group.position.y = carried.y.value;
			group.position.z = carried.homePose.position[2] + .15;
			handle.set("drive", carryDrive(speed));
			const lag = .25;
			group.rotation.y += (THREE.MathUtils.clamp(-vx * lag, -.6, .6) - group.rotation.y) * .12;
			group.rotation.x += (THREE.MathUtils.clamp(vy * lag * .7, -.5, .5) - group.rotation.x) * .12;
		}
		const name = slotName(carried.slot);
		const zone = zonesLive().find((z) => zoneContains(z, group.position.x, group.position.y) && zoneAccepts(z, name));
		registry.setHovered(zone?.id ?? null);
		const targetScale = (zone ? 1.03 : 1) * carried.homePose.scale;
		group.scale.x += (targetScale - group.scale.x) * .15;
		group.scale.y = group.scale.z = group.scale.x;
	});
	const a11yImplRef = useRef(null);
	a11yImplRef.current = {
		pick: (slot) => {
			const home = poses[slot];
			if (!home) return false;
			return pick(slot, home.position[0], home.position[1]);
		},
		placeAtZone: (slot, zoneId) => {
			const carried = carriedRef.current;
			const zone = zonesLive().find((z) => z.id === zoneId);
			const group = groupRefs.current[slot];
			if (!carried || carried.slot !== slot || !zone || !group) return;
			group.position.x = zone.bounds.position[0];
			group.position.y = zone.bounds.position[1];
			carried.x.value = group.position.x;
			carried.y.value = group.position.y;
			settleInto(carried, zone);
		},
		cancel: (slot) => {
			const carried = carriedRef.current;
			if (carried && carried.slot === slot && !carried.settling) returnHome(carried);
		},
		zoneIds: () => zonesLive().map((z) => z.id),
		slotState: (slot) => slotStates[slot] ?? "rest"
	};
	useEffect(() => {
		const ref = props.a11yRef;
		if (!ref) return;
		ref.current = {
			pick: (slot) => a11yImplRef.current?.pick(slot) ?? false,
			placeAtZone: (slot, zoneId) => a11yImplRef.current?.placeAtZone(slot, zoneId),
			cancel: (slot) => a11yImplRef.current?.cancel(slot),
			zoneIds: () => a11yImplRef.current?.zoneIds() ?? [],
			slotState: (slot) => a11yImplRef.current?.slotState(slot) ?? "rest"
		};
		return () => {
			ref.current = null;
		};
	}, [props.a11yRef]);
	return /* @__PURE__ */ jsxs("group", { children: [
		sheetOptions?.backing && /* @__PURE__ */ jsx(BackingSheet, {
			options: sheetOptions,
			count: total,
			removed
		}),
		(props.zones ?? []).map((zone) => /* @__PURE__ */ jsx(DropZoneVisual, {
			registry,
			config: zone
		}, zone.id)),
		slotConfigs.map((config, i) => {
			const pose = poses[i];
			return /* @__PURE__ */ jsx("group", {
				ref: (g) => {
					groupRefs.current[i] = g;
				},
				position: pose.position,
				rotation: pose.rotation,
				scale: pose.scale,
				onPointerDown: (e) => {
					if (carriedRef.current) return;
					const hit = planePoint(e.clientX, e.clientY, pose.position[2]);
					if (!hit) return;
					pressRef.current = {
						slot: i,
						pointerId: e.pointerId,
						startX: hit[0],
						startY: hit[1]
					};
				},
				children: /* @__PURE__ */ jsx(PaperMesh, {
					ref: (h) => {
						handleRefs.current[i] = h;
					},
					preset: config,
					reducedMotion: props.reducedMotion,
					onStateChange: (state) => onSlotState(i, state)
				})
			}, i);
		})
	] });
}
// packages/paperlab/src/field/keyboardMirror.tsx
/**
* The keyboard flow as a pure step (so it's testable without a DOM):
* given the current carry state, the focused paper `slot`, and the pressed
* `key`, it drives the field `controller` (pick → move between zones → place /
* cancel) and returns the next carry state. All side effects go through
* `controller`; the caller applies `carry` to its state and calls
* `preventDefault()` when `handled` is true.
*/
function fieldKeyboardStep(carry, slot, key, controller) {
	if (!carry) {
		if (key === "Enter" || key === " ") return {
			carry: controller.pick(slot) ? {
				slot,
				zoneIndex: 0
			} : null,
			handled: true
		};
		return {
			carry,
			handled: false
		};
	}
	if (carry.slot !== slot) return {
		carry,
		handled: false
	};
	const zoneCount = Math.max(controller.zoneIds().length, 1);
	if (key === "ArrowRight" || key === "ArrowDown") return {
		carry: {
			...carry,
			zoneIndex: (carry.zoneIndex + 1) % zoneCount
		},
		handled: true
	};
	if (key === "ArrowLeft" || key === "ArrowUp") return {
		carry: {
			...carry,
			zoneIndex: (carry.zoneIndex - 1 + zoneCount) % zoneCount
		},
		handled: true
	};
	if (key === "Enter" || key === " ") {
		const zone = controller.zoneIds()[carry.zoneIndex];
		if (zone) controller.placeAtZone(slot, zone);
		return {
			carry: null,
			handled: true
		};
	}
	if (key === "Escape") {
		controller.cancel(slot);
		return {
			carry: null,
			handled: true
		};
	}
	return {
		carry,
		handled: false
	};
}
const mirrorHidden = {
	position: "absolute",
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0 0 0 0)",
	whiteSpace: "nowrap",
	border: 0
};
/**
* The hidden DOM mirror of an interactive field: each paper is a button.
* Keyboard flow — focus a paper, Enter picks it, arrow keys move between
* zones, Enter places, Escape returns it to its slot. The key
* handling lives in the pure {@link fieldKeyboardStep} so it can be tested.
*/
function FieldKeyboardMirror({ papers, controller }) {
	const [carrying, setCarrying] = useState(null);
	const paperLabel = (slot, i) => {
		try {
			const config = resolveConfig({ preset: slot.preset });
			const content = slot.content ? contentSchema.parse(slot.content) : config.content;
			return `Paper ${i + 1}: ${contentText({
				...config,
				content
			})}`;
		} catch {
			return `Paper ${i + 1}`;
		}
	};
	const onKeyDown = (i) => (e) => {
		const ctl = controller.current;
		if (!ctl) return;
		const { carry, handled } = fieldKeyboardStep(carrying, i, e.key, ctl);
		if (handled) e.preventDefault();
		if (carry !== carrying) setCarrying(carry);
	};
	return /* @__PURE__ */ jsxs("fieldset", {
		style: mirrorHidden,
		children: [/* @__PURE__ */ jsx("legend", { children: "Interactive papers" }), papers.map((slot, i) => /* @__PURE__ */ jsxs("button", {
			type: "button",
			onKeyDown: onKeyDown(i),
			"aria-label": paperLabel(slot, i),
			"aria-pressed": carrying?.slot === i,
			children: [paperLabel(slot, i), carrying?.slot === i && /* @__PURE__ */ jsxs("span", {
				"aria-live": "polite",
				children: [
					", carrying. Zone ",
					controller.current?.zoneIds()[carrying.zoneIndex] ?? "none",
					". Enter places it, Escape puts it back."
				]
			})]
		}, i))]
	});
}
// packages/paperlab/src/field/framing.ts
/** Cyclic layouts sweep as `phase` advances; frame the whole cycle, not one instant. */
const PHASE_SAMPLES = 8;
/**
* Resolve a layout's options the one way both the renderer and the camera
* must agree on — sheet grids size their cells from the papers themselves.
*/
function resolveLayoutOptions(layoutId, layout, propOptions, firstSheet) {
	const parsed = layout.optionsSchema.parse({
		...layout.defaults,
		...propOptions
	});
	if (layoutId !== "sheet") return parsed;
	return withSheetCellFromPaper(parsed, propOptions, firstSheet);
}
/**
* The box `n` sheets occupy under a layout. Each sheet is treated as a ball
* of its half-diagonal, which covers every rotation the pose can apply
* without having to build the pose matrices.
*/
function fieldBounds(layout, n, options, sheet) {
	const reach = Math.hypot(sheet.width, sheet.height) / 2;
	if (n <= 0) return {
		center: [
			0,
			0,
			0
		],
		half: [
			reach,
			reach,
			0
		]
	};
	const min = [
		Infinity,
		Infinity,
		Infinity
	];
	const max = [
		-Infinity,
		-Infinity,
		-Infinity
	];
	for (let s = 0; s < PHASE_SAMPLES; s++) for (let i = 0; i < n; i++) {
		const pose = layout.pose(i, n, options, s / PHASE_SAMPLES, sheet);
		const r = reach * Math.max(pose.scale, 0);
		for (let axis = 0; axis < 3; axis++) {
			min[axis] = Math.min(min[axis], pose.position[axis] - r);
			max[axis] = Math.max(max[axis], pose.position[axis] + r);
		}
	}
	return {
		center: [
			(min[0] + max[0]) / 2,
			(min[1] + max[1]) / 2,
			(min[2] + max[2]) / 2
		],
		half: [
			(max[0] - min[0]) / 2,
			(max[1] - min[1]) / 2,
			(max[2] - min[2]) / 2
		]
	};
}
/** The field has always been viewed from a shade above eye level — keep that. */
const LIFT = .11;
const DEG = Math.PI / 180;
/**
* Where to put a perspective camera so every sheet a layout poses lands in
* frame. Solved per sheet at its own depth rather than against the field's
* bounding box: a `ring`'s widest sheets sit at mid-depth, and pretending
* that width exists at the near face would shove the camera far enough back
* to lose the gallery entirely.
*/
function fitCamera(layout, n, options, sheet, fovDeg, aspect, margin = 1.06) {
	const { center } = fieldBounds(layout, n, options, sheet);
	const reach = Math.hypot(sheet.width, sheet.height) / 2 * margin;
	const vTan = Math.tan(fovDeg * DEG / 2);
	const hTan = vTan * Math.max(aspect, .01);
	let distance = .1;
	for (let s = 0; s < PHASE_SAMPLES; s++) for (let i = 0; i < Math.max(n, 0); i++) {
		const pose = layout.pose(i, n, options, s / PHASE_SAMPLES, sheet);
		const r = reach * Math.max(pose.scale, 0);
		const depth = pose.position[2] - center[2];
		distance = Math.max(distance, (Math.abs(pose.position[0] - center[0]) + r) / hTan + depth, (Math.abs(pose.position[1] - center[1]) + r) / vTan + depth);
	}
	return {
		position: [
			center[0],
			center[1] + distance * LIFT,
			center[2] + distance
		],
		target: center
	};
}
// packages/paperlab/src/PaperField.tsx
/**
* Field mode: sheets render as one instanced draw call PER DISTINCT PRESET
* (usually one). Deformer stacks run as composed GLSL vertex chunks
* (parity-tested against the CPU path); content lives in per-group atlases;
* motion state (driver phase, entrance clock, layout morph) is shared so
* mixed-preset fields move as one field.
*/
const PaperFieldMesh = forwardRef(function PaperFieldMesh(props, ref) {
	const reduced = usePrefersReducedMotion(props.reducedMotion);
	const papers = useMemo(() => effectiveFieldPapers(props.papers, props.images), [props.papers, props.images]);
	const stablePapers = useStable(papers);
	const stablePreset = useStable(props.preset ?? null);
	const groups = useMemo(() => groupFieldPapers(stablePapers, stablePreset ?? void 0), [stablePapers, stablePreset]);
	const total = papers.length;
	const layoutId = props.layout ?? "ring";
	const layout = getLayout(layoutId);
	const firstSheet = groups[0]?.config.sheet;
	const stableLayoutOptions = useStable(props.layoutOptions ?? {});
	const layoutOptions = useMemo(() => resolveLayoutOptions(layoutId, layout, stableLayoutOptions, firstSheet), [
		layoutId,
		stableLayoutOptions,
		firstSheet?.width,
		firstSheet?.height
	]);
	const phaseRef = useRef(0);
	const dragVelRef = useRef(0);
	const mountTimeRef = useRef(-1);
	const morphRef = useRef({
		from: null,
		t: 1
	});
	const prevLayout = useRef({
		id: layoutId,
		options: layoutOptions
	});
	const gl = useThree((s) => s.gl);
	const driver = reduced ? "none" : props.motion?.driver ?? "autoplay";
	const speed = props.motion?.speed ?? .5;
	const entranceType = reduced ? "none" : props.entrance?.type ?? "rise";
	useEffect(() => {
		const prev = prevLayout.current;
		if (prev.id !== layoutId || JSON.stringify(prev.options) !== JSON.stringify(layoutOptions)) {
			morphRef.current = {
				from: prev,
				t: 0
			};
			gsap.to(morphRef.current, {
				t: 1,
				duration: .9,
				ease: "power2.inOut"
			});
			prevLayout.current = {
				id: layoutId,
				options: layoutOptions
			};
		}
	}, [layoutId, layoutOptions]);
	useEffect(() => {
		if (driver !== "drag") return;
		const el = gl.domElement;
		let lastX = null;
		const down = (e) => {
			lastX = e.clientX;
		};
		const move = (e) => {
			if (lastX === null) return;
			const dx = e.clientX - lastX;
			lastX = e.clientX;
			phaseRef.current += dx * .0012;
			dragVelRef.current = dx * .0012;
		};
		const up = () => {
			lastX = null;
		};
		el.addEventListener("pointerdown", down);
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
		return () => {
			el.removeEventListener("pointerdown", down);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
		};
	}, [driver, gl]);
	useFrame(({ clock }, delta) => {
		if (mountTimeRef.current < 0) mountTimeRef.current = clock.elapsedTime;
		if (driver === "autoplay") phaseRef.current += delta * speed * .02;
		if (driver === "drag") {
			phaseRef.current += dragVelRef.current * .5;
			dragVelRef.current *= .94;
		}
	});
	const shared = {
		phaseRef,
		mountTimeRef,
		morphRef,
		layoutId,
		layoutOptions,
		sheet: firstSheet ?? DEFAULT_SHEET,
		entranceType,
		stagger: props.entrance?.stagger ?? .06,
		entranceDuration: props.entrance?.duration ?? .9,
		total,
		reduced
	};
	const interactive = props.interactive ?? (papers.some((s) => s.states) || groups.some((g) => Boolean(g.config.states)));
	const sheetOptions = layoutId === "sheet" ? layoutOptions : null;
	if (interactive) return /* @__PURE__ */ jsx("group", {
		ref,
		children: /* @__PURE__ */ jsx(InteractiveField, {
			papers,
			fallback: props.preset,
			layoutId,
			layoutOptions,
			sheetOptions,
			sheet: firstSheet ?? DEFAULT_SHEET,
			reducedMotion: props.reducedMotion,
			zones: props.zones,
			onSlotStateChange: props.onSlotStateChange,
			onPlace: props.onPlace,
			a11yRef: props.a11yControllerRef
		})
	});
	return /* @__PURE__ */ jsxs("group", {
		ref,
		children: [sheetOptions?.backing && /* @__PURE__ */ jsx(BackingSheet, {
			options: sheetOptions,
			count: total,
			removed: EMPTY_SET
		}), groups.map((group, gi) => /* @__PURE__ */ jsx(FieldGroup, {
			group,
			shared,
			onSelect: props.onSelect,
			segmentCeiling: props.segmentCeiling
		}, `${gi}:${group.indices.length}`))]
	});
});
/**
* Frames whatever the layout actually lays out. A fixed camera can only suit
* one layout — a `wall` of 12 runs past the top of a frame that a `pile`
* leaves nearly empty — and layouts are pure, so the right distance is just
* arithmetic over their poses.
*/
function FitCamera(meshProps) {
	const camera = useThree((s) => s.camera);
	const width = useThree((s) => s.size.width);
	const height = useThree((s) => s.size.height);
	const papersProp = useStable(meshProps.papers ?? null);
	const imagesProp = useStable(meshProps.images ?? null);
	const presetProp = useStable(meshProps.preset ?? null);
	const optionsProp = useStable(meshProps.layoutOptions ?? {});
	const field = useMemo(() => {
		const papers = effectiveFieldPapers(papersProp ?? void 0, imagesProp ?? void 0);
		const layoutId = meshProps.layout ?? "ring";
		const layout = getLayout(layoutId);
		const sheet = groupFieldPapers(papers, presetProp ?? void 0)[0]?.config.sheet;
		const options = resolveLayoutOptions(layoutId, layout, optionsProp, sheet);
		return {
			layout,
			n: papers.length,
			options,
			sheet: sheet ?? DEFAULT_SHEET
		};
	}, [
		papersProp,
		imagesProp,
		presetProp,
		meshProps.layout,
		optionsProp
	]);
	useEffect(() => {
		if (!(camera instanceof THREE.PerspectiveCamera)) return;
		const { position, target } = fitCamera(field.layout, field.n, field.options, field.sheet, camera.fov, width / Math.max(height, 1));
		camera.position.set(...position);
		camera.lookAt(...target);
		camera.updateProjectionMatrix();
	}, [
		camera,
		width,
		height,
		field
	]);
	return null;
}
/** `<PaperField />` owns its own Canvas; PaperFieldMesh drops into existing scenes. */
const PaperField = forwardRef(function PaperField({ children, className, style, scene, ...meshProps }, ref) {
	const rig = sceneSchema.parse(scene ?? {});
	const registry = useMemo(() => new DropZoneRegistry(), []);
	const a11yRef = useRef(null);
	const papers = useMemo(() => effectiveFieldPapers(meshProps.papers, meshProps.images), [meshProps.papers, meshProps.images]);
	const stablePapers = useStable(papers);
	const stablePreset = useStable(meshProps.preset ?? null);
	const interactive = useMemo(() => fieldIsInteractive(stablePapers, stablePreset ?? void 0, meshProps.interactive), [
		stablePapers,
		stablePreset,
		meshProps.interactive
	]);
	return /* @__PURE__ */ jsx("div", {
		className,
		style: {
			width: "100%",
			height: "100%",
			...style
		},
		children: /* @__PURE__ */ jsxs(DropZoneContext.Provider, {
			value: registry,
			children: [/* @__PURE__ */ jsxs(Canvas, {
				shadows: CANVAS_SHADOWS,
				camera: {
					position: [
						0,
						.6,
						5.2
					],
					fov: 45
				},
				dpr: [1, 2],
				children: [
					/* @__PURE__ */ jsx(FitCamera, { ...meshProps }),
					/* @__PURE__ */ jsx(PaperBackdrop, { backdrop: rig.backdrop }),
					/* @__PURE__ */ jsx(PaperLighting, {
						preset: rig.lighting,
						light: rig.light,
						floor: -2.4,
						scale: 14
					}),
					/* @__PURE__ */ jsx(PaperFieldMesh, {
						ref,
						a11yControllerRef: a11yRef,
						...meshProps
					}),
					children,
					/* @__PURE__ */ jsx(ReleaseContextOnUnmount, {})
				]
			}), interactive && /* @__PURE__ */ jsx(FieldKeyboardMirror, {
				papers,
				controller: a11yRef
			})]
		})
	});
});
// packages/paperlab/src/config/diff.ts
/**
* Presets are diffable: exports emit only non-default values, so a shared
* `.paper` file or JSX snippet reads like intent, not like a database dump.
*/
function isPlainObject(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
/** Keys of `value` that differ from `defaults` (deep compare, shallow recurse). */
function diffAgainst(value, defaults, keep = []) {
	const out = {};
	for (const [key, v] of Object.entries(value)) {
		if (keep.includes(key)) {
			out[key] = v;
			continue;
		}
		if (JSON.stringify(v) !== JSON.stringify(defaults[key])) out[key] = isPlainObject(v) && isPlainObject(defaults[key]) ? diffAgainst(v, defaults[key]) : v;
	}
	return out;
}
/** The minimal PaperConfigInput that parses back to `config`. */
function diffConfig(config) {
	const base = paperConfigSchema.parse({});
	const out = {};
	const sheet = diffAgainst(config.sheet, sheetSchema.parse({}));
	if (Object.keys(sheet).length > 0) out.sheet = sheet;
	if (config.stock !== base.stock) out.stock = config.stock;
	if (config.content.type !== "blank") {
		const defaults = contentSchema.parse(config.content.type === "image" ? {
			type: "image",
			src: config.content.src
		} : { type: config.content.type });
		out.content = {
			type: config.content.type,
			...diffAgainst(config.content, defaults, config.content.type === "image" ? ["src"] : [])
		};
	}
	if (config.behavior) {
		const defaults = behaviorConfigSchema.parse({ type: config.behavior.type });
		out.behavior = {
			type: config.behavior.type,
			...diffAgainst(config.behavior, defaults)
		};
	}
	if (config.deformers) out.deformers = config.deformers;
	if (Object.keys(config.surface).length > 0) out.surface = config.surface;
	const memory = diffAgainst(config.memory, memorySchema.parse({}));
	if (Object.keys(memory).length > 0) out.memory = memory;
	if (typeof config.physics === "object") {
		const defaults = clothConfigSchema.parse({ type: "cloth" });
		out.physics = {
			type: "cloth",
			...diffAgainst(config.physics, defaults)
		};
	} else if (config.physics !== "none") out.physics = config.physics;
	const scene = diffAgainst(config.scene, sceneSchema.parse({}));
	if (Object.keys(scene).length > 0) out.scene = scene;
	if (config.mount) out.mount = diffAgainst(config.mount, mountSchema.parse({}), ["object"]);
	if (config.onTwos) out.onTwos = true;
	if (config.states) out.states = config.states;
	const meta = diffAgainst(config.meta, paperConfigSchema.parse({}).meta);
	if (Object.keys(meta).length > 0) out.meta = meta;
	return out;
}
/** Render a value as compact JSX-attribute source. */
function jsxValue(value) {
	if (typeof value === "string") return `"${value}"`;
	return `{${JSON.stringify(value)}}`;
}
/**
* The same config with uploaded pictures swapped for paths.
*
* An uploaded image lives in a config as a data URL — a hundred kilobytes
* and up of base64 — and there are now two places one can be: the sheet's
* own content, and the backdrop behind it. Pasting that into somebody's
* source file is not an export, and the reader cannot edit it, diff it, or
* even scroll past it.
*
* So a code export gets a path in the same position instead, and says that
* is what it did. A referenced URL is already something the receiver can
* fetch and travels untouched. Emitting nothing was the other option and it
* is worse: a sheet that silently loses its picture looks like a bug in the
* library rather than a limit of the clipboard.
*
* The `.paper` file and the share link are deliberately NOT run through
* this — a file has room for the bytes, and losing them there would lose
* the artwork rather than reformat it.
*/
function withoutUploads(value) {
	let replaced = 0;
	const walk = (node) => {
		if (typeof node === "string") {
			if (!node.startsWith("data:")) return node;
			replaced++;
			const extension = node.startsWith("data:image/png") ? "png" : node.startsWith("data:image/svg") ? "svg" : node.startsWith("data:model/") || node.startsWith("data:application/octet-stream") ? "glb" : "jpg";
			return `/paperlab-${extension === "glb" ? "model" : "image"}-${replaced}.${extension}`;
		}
		if (Array.isArray(node)) return node.map(walk);
		if (node && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v)]));
		return node;
	};
	return {
		value: walk(value),
		replaced
	};
}
/** The one-line warning a code export carries when it had to substitute. */
const UPLOAD_NOTE = "// Uploaded pictures cannot travel in a snippet, so the paths below are\n// stand-ins, in order. Point them at your own files.";
/**
* A plain `<Paper />` snippet with only the non-default props — the
* secondary export for people who read code.
*/
function buildJsxSnippet(config) {
	const diffed = diffConfig(config);
	delete diffed.meta;
	const { value: diff, replaced } = withoutUploads(diffed);
	const props = Object.entries(diff).map(([key, value]) => `  ${key}=${jsxValue(value)}`);
	if (props.length === 0) return "<Paper />";
	const snippet = `<Paper\n${props.join("\n")}\n/>`;
	return replaced > 0 ? `${UPLOAD_NOTE}\n${snippet}` : snippet;
}
const BEHAVIOR_PHRASES = {
	peel: (o) => `its ${String(o.corner ?? "bottom-right").replace("-", " ")} corner peeling up`,
	unroll: (o) => o.progress < .35 ? "mostly wound into a roll at the bottom" : "unrolling from a paper roll at the bottom",
	flip: () => "mid page-turn",
	"letter-fold": () => "tri-folding like a letter",
	hang: () => "hanging from its top edge, rippling",
	fly: () => "arched and fluttering like it is airborne",
	fall: () => "rippling with one corner lifted, like a dropped sheet",
	ribbon: (o) => `hanging the full drop of the room and pooling on the floor, about ${Math.round(o.pool * 100)}% of its length lying over`,
	settle: (o) => o.relax > .7 ? "lying where it landed, flat but for one corner the stiffness kept" : "just come to rest, still holding a little of the shape it fell in",
	sticker: (o) => o.progress >= .86 ? "peeled clean off and flying away to one side, curled from what it was stuck to" : `half peeled from its ${String(o.corner ?? "bottom-right").replace("-", " ")} corner in a tight curl, the glue still holding at the front`,
	carry: () => "drooping from a pinched corner, fluttering as if being carried",
	flight: (o) => o.path === "loop" ? "tumbling through a seamless airborne loop" : "tumbling across the scene on the wind",
	crumple: (o) => o.progress < .3 ? "lightly handled, with a few soft creases across it" : o.progress < .7 ? "crushed into irregular creased facets, as if screwed up and flattened out again" : "balled up in a fist"
};
/** One line an agent can verify against what it sees after `npm run dev`. */
function describeConfig(config) {
	const stock = getStock(config.stock);
	const size = `${config.sheet.width}×${config.sheet.height}`;
	let contentPhrase = "a blank sheet";
	if (config.content.type === "image") contentPhrase = "a sheet printed with an image";
	if (config.content.type === "text") contentPhrase = "a sheet with typeset text";
	if (config.content.type === "receipt") contentPhrase = `a store receipt for "${config.content.store}"`;
	const parts = [`${contentPhrase} on ${stock.label.toLowerCase()} paper stock (${size})`];
	if (typeof config.physics === "object") {
		const sim = config.physics;
		parts.push(sim.type === "strip" ? "paying off a roll as the page scrolls, folding at its perforations into a pile on the floor" : sim.pins === "none" ? "falling and settling as cloth" : `pinned (${sim.pins}) and moving like cloth in wind`);
	} else if (config.behavior) {
		const phrase = BEHAVIOR_PHRASES[config.behavior.type];
		if (phrase) parts.push(phrase(config.behavior));
	}
	if (config.surface.deckle) parts.push(`torn (deckled) ${config.surface.deckle.edges.join(" and ")} edge${config.surface.deckle.edges.length > 1 ? "s" : ""}`);
	if ((config.surface.aging ?? 0) > .3) parts.push("visibly aged and yellowed");
	return parts.join(", ");
}
function componentName(config) {
	const pascal = (config.meta.name === "untitled" ? "PaperlabPaper" : config.meta.name).replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, "");
	return /^[A-Za-z]/.test(pascal) ? pascal : `Paper${pascal}`;
}
/** The self-contained integration brief — one paste into a coding agent. */
function buildAgentPayload(config) {
	const name = componentName(config);
	const { value: stripped, replaced } = withoutUploads(diffConfig(config));
	const preset = JSON.stringify(stripped, null, 2);
	return `Integrate a Paperlab paper component into this project. (paperlab agent-payload v3)

1. Install the dependencies:

   npm i paperlab three @react-three/fiber gsap

2. Create the component below as \`components/${name}.tsx\` (or the project's
   component convention). It is self-contained and owns its own <Canvas>:

\`\`\`tsx
import { Paper, type PaperConfigInput } from 'paperlab'

${replaced > 0 ? `${UPLOAD_NOTE}\n` : ""}const preset = ${preset.replace(/\n/g, "\n")} satisfies PaperConfigInput

export function ${name}() {
  return <Paper preset={preset} />
}
\`\`\`

3. Sizing: the component fills its parent container. Place it where I ask;
   give the parent an explicit height.

4. Verify: run the dev server. You should see ${describeConfig(config)}.
   If the canvas is blank, the parent container almost certainly has no height.
   Give it one (this is the classic React Three Fiber integration bug, not a
   paperlab bug).

Constraints: don't modify the preset values; three >= 0.160 and React 19 are
required; the component needs no props.`;
}
export { unregisterPreset as $, usePrefersReducedMotion as A, SAG_TOL as At, MAX_CREASES as B, number as Bt, useResolvedConfig as C, sceneSchema as Ct, PaperFallback as D, washSchema as Dt, resolveStateConfig as E, stripConfigSchema as Et, idleNames as F, mergeConfig as Ft, listDeformers as G, applyMemory as H, string as Ht, getBehavior as I, mergeWithDeletes as It, getPreset as J, registerDeformer as K, listBehaviors as L, ZodObject as Lt, lightAngles as M, segmentsForArc as Mt, resolveLighting as N, segmentsForSine as Nt, PaperMirror as O, AUTO_CEILING as Ot, maxStripLength as P, spanAlong as Pt, uniquePresetName as Q, registerBehavior as R, _enum as Rt, resolveConfig as S, physicsNames as St, recordStateOverride as T, stockNames as Tt, displacePoint as U, MAX_SET as V, object as Vt, getDeformer as W, listPresets as X, isBuiltinPreset as Y, registerPreset as Z, ReleaseContextOnUnmount as _, mountSchema as _t, PaperField as a, serializePreset as at, cssColorOr as b, paperEdges as bt, listLayouts as c, clothConfigSchema as ct, getWalkPath as d, coreStateNames as dt, STICKER_ART as et, walkPathSchema as f, creaseSchema as ft, CANVAS_SHADOWS as g, mountObjectNames as gt, DropZone as h, memorySchema as ht, diffConfig as i, parsePreset as it, LightRig as j, quantizeSegments as jt, supportsWebGL as k, FLAT_SEGMENTS as kt, registerLayout as l, contentNames as lt, sheetLayoutSchema as m, lightingNames as mt, describeConfig as n, getStock as nt, PaperFieldMesh as o, backdropSchema as ot, buildDisplacementGLSL as p, lightSchema as pt, wrapLines as q, buildJsxSnippet as r, stocks as rt, getLayout as s, behaviorConfigSchema as st, buildAgentPayload as t, stickerArt as tt, createWalkPath as u, contentSchemaFor as ut, PaperBackdrop as v, mountStickerSchema as vt, usePaperStates as w, stateDefSchema as wt, PaperMesh as x, paperStatesSchema as xt, PaperLighting as y, paperConfigSchema as yt, CreaseTracker as z, boolean as zt };
