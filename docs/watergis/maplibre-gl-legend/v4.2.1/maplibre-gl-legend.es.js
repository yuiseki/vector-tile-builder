// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/constants.js
var e = {}, t = Symbol("uninitialized"), n = "http://www.w3.org/1999/xhtml", r = "http://www.w3.org/2000/svg", i = Array.isArray, a = Array.prototype.indexOf, o = Array.prototype.includes, s = Array.from, c = Object.defineProperty, l = Object.getOwnPropertyDescriptor, u = Object.getOwnPropertyDescriptors, d = Object.prototype, f = Array.prototype, p = Object.getPrototypeOf, m = Object.isExtensible;
function h(e) {
	return typeof e == "function";
}
var g = () => {};
function _(e) {
	return e();
}
function v(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function ee() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function y(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
function b(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0 || !(Symbol.iterator in e)) return Array.from(e);
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/constants.js
var x = 1 << 24, te = 1024, S = 2048, C = 4096, ne = 8192, re = 16384, ie = 32768, ae = 1 << 25, oe = 65536, se = 1 << 19, ce = 1 << 20, le = 1 << 25, ue = 1 << 21, de = 1 << 22, fe = 1 << 23, pe = Symbol("$state"), me = Symbol("component"), he = Symbol("legacy props"), ge = Symbol(""), _e = Symbol("attributes"), ve = Symbol("class"), ye = Symbol("style"), be = Symbol("text"), xe = Symbol("form reset"), Se = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Ce = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
function we() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function Te(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Ee() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function De() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/hydration.js
var w = !1;
function Oe(e) {
	w = e;
}
var T;
function ke(t) {
	if (t === null) throw Te(), e;
	return T = t;
}
function Ae() {
	return ke(/* @__PURE__ */ Cn(T));
}
function E(t) {
	if (w) {
		if (/* @__PURE__ */ Cn(T) !== null) throw Te(), e;
		T = t;
	}
}
function je(e = 1) {
	if (w) {
		for (var t = e, n = T; t--;) n = /* @__PURE__ */ Cn(n);
		T = n;
	}
}
function Me(e = !0) {
	for (var t = 0, n = T;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ Cn(n);
		e && n.remove(), n = i;
	}
}
function Ne(t) {
	if (!t || t.nodeType !== 8) throw Te(), e;
	return t.data;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/equality.js
function Pe(e) {
	return e === this.v;
}
function Fe(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Ie(e) {
	return !Fe(e, this.v);
}
function Le(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/errors.js
function Re() {
	throw Error("https://svelte.dev/e/async_derived_orphan");
}
function ze(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Be(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Ve() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function He(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Ue() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function We(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Ge() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ke() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function qe() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Je() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/flags/index.js
var Ye = !1;
function Xe() {
	Ye = !0;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/shared/clone.js
var Ze = [];
function Qe(e, t = !1, n = !1) {
	return $e(e, /* @__PURE__ */ new Map(), "", Ze, null, n);
}
function $e(e, t, n, r, a = null, o = !1) {
	if (typeof e == "object" && e) {
		var s = t.get(e);
		if (s !== void 0) return s;
		if (e instanceof Map) return new Map(e);
		if (e instanceof Set) return new Set(e);
		if (i(e)) {
			var c = Array(e.length);
			t.set(e, c), a !== null && t.set(a, c);
			for (var l = 0; l < e.length; l += 1) {
				var u = e[l];
				l in e && (c[l] = $e(u, t, n, r, null, o));
			}
			return c;
		}
		if (p(e) === d) {
			c = {}, t.set(e, c), a !== null && t.set(a, c);
			for (var f of Object.keys(e)) c[f] = $e(e[f], t, n, r, null, o);
			return c;
		}
		if (e instanceof Date) return e.getTime(), structuredClone(e);
		if (typeof e.toJSON == "function" && !o) return $e(e.toJSON(), t, n, r, e);
	}
	if (e instanceof EventTarget) return e;
	try {
		return structuredClone(e);
	} catch {
		return e;
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/shared/context.js
function et(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function tt(e, t) {
	return e === null && Le(t), e.c ??= new Map(et(e) || void 0);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/context.js
var nt = null;
function rt(e) {
	nt = e;
}
function it(e) {
	return tt(nt, "getContext").get(e);
}
function at(e, t) {
	return tt(nt, "setContext").set(e, t), t;
}
function D(e, t = !1, n) {
	nt = {
		p: nt,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: L,
		l: Ye && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function O(e) {
	var t = nt, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) Rn(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, nt = t.p, ot(e);
}
function ot(e = {}) {
	return c(e, me, { value: !0 }), e;
}
function st() {
	return !Ye || nt !== null && nt.l === null;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/task.js
var ct = [];
function lt() {
	var e = ct;
	ct = [], v(e);
}
function ut(e) {
	if (ct.length === 0 && !Bt) {
		var t = ct;
		queueMicrotask(() => {
			t === ct && lt();
		});
	}
	ct.push(e);
}
function dt() {
	for (; ct.length > 0;) lt();
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/status.js
var ft = ~(S | C | te);
function pt(e, t) {
	e.f = e.f & ft | t;
}
function mt(e) {
	e.f & 512 || e.deps === null ? pt(e, te) : pt(e, C);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/utils.js
function ht(e, t) {
	e.f & 2048 ? t.set(e, S) : e.f & 4096 && t.get(e) !== 2048 && t.set(e, C), pt(e, te);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/misc.js
function gt(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, ut(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function _t(e) {
	w && /* @__PURE__ */ Sn(e) !== null && En(e);
}
var vt = !1;
function yt() {
	vt || (vt = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[xe]?.();
		});
	}, { capture: !0 }));
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function bt(e, t, n, r = !0) {
	r && n();
	for (var i of t) e.addEventListener(i, n);
	In(() => {
		for (var r of t) e.removeEventListener(r, n);
	});
}
function xt(e) {
	var t = I, n = L;
	cr(null), lr(null);
	try {
		return e();
	} finally {
		cr(t), lr(n);
	}
}
function St(e, t, n, r = n) {
	e.addEventListener(t, () => xt(n));
	let i = e[xe];
	e[xe] = i ? () => {
		i(), r(!0);
	} : () => r(!0), yt();
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/async.js
function Ct(e, t, n, r) {
	let i = st() ? Dt : At;
	var a = e.filter((e) => !e.settled), o = t.map(i);
	if (n.length === 0 && a.length === 0) {
		r(o);
		return;
	}
	var s = L, c = wt(), l = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
	function u(e) {
		if (!(s.f & 16384)) {
			c();
			try {
				r([...o, ...e]);
			} catch (e) {
				jn(e, s);
			}
			Tt();
		}
	}
	var d = Et();
	if (n.length === 0) {
		l.then(() => u([])).finally(d);
		return;
	}
	function f() {
		Promise.all(n.map((e) => /* @__PURE__ */ kt(e))).then(u).catch((e) => jn(e, s)).finally(d);
	}
	l ? l.then(() => {
		s.f & 16384 ? d() : (c(), f(), Tt());
	}) : f();
}
function wt() {
	var e = L, t = I, n = nt, r = A;
	return function(i = !0) {
		lr(e), cr(t), rt(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
	};
}
function Tt(e = !0) {
	lr(null), cr(null), rt(null), e && A?.deactivate();
}
function Et() {
	var e = L, t = e.b, n = A, r = !!t?.is_rendered();
	return t?.update_pending_count(1, n), n.increment(r, e), () => {
		t?.update_pending_count(-1, n), n.decrement(r, e);
	};
}
/*#__NO_SIDE_EFFECTS__*/
function Dt(e) {
	var n = 2 | S;
	return L !== null && (L.f |= se), {
		ctx: nt,
		deps: null,
		effects: null,
		equals: Pe,
		f: n,
		fn: e,
		reactions: null,
		rv: 0,
		v: t,
		wv: 0,
		parent: L,
		ac: null
	};
}
var Ot = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function kt(e, n, r) {
	let i = L;
	i === null && Re();
	var a = void 0, o = rn(t), s = !I, c = /* @__PURE__ */ new Set();
	return Hn(() => {
		var t = L, n = ee();
		a = n.promise;
		try {
			Promise.resolve(e()).then(n.resolve, (e) => {
				e !== Se && n.reject(e);
			}).finally(Tt);
		} catch (e) {
			n.reject(e), Tt();
		}
		var r = A;
		if (s) {
			if (t.f & 32768) var l = Et();
			if (i.b?.is_rendered()) r.async_deriveds.get(t)?.reject(Ot);
			else for (let e of c.values()) e.reject(Ot);
			c.add(n), r.async_deriveds.set(t, n);
		}
		let u = (e, t = void 0) => {
			l?.(), c.delete(n), t !== Ot && (r.activate(), t ? (o.f |= fe, cn(o, t)) : (o.f & 8388608 && (o.f ^= fe), cn(o, e)), r.deactivate());
		};
		n.promise.then(u, (e) => u(null, e || "unknown"));
	}), In(() => {
		for (let e of c) e.reject(Ot);
	}), new Promise((e) => {
		function t(n) {
			function r() {
				n === a ? e(o) : t(a);
			}
			n.then(r, r);
		}
		t(a);
	});
}
/*#__NO_SIDE_EFFECTS__*/
function k(e) {
	let t = /* @__PURE__ */ Dt(e);
	return dr(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function At(e) {
	let t = /* @__PURE__ */ Dt(e);
	return t.equals = Ie, t;
}
function jt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Xn(t[n]);
	}
}
function Mt(e) {
	var n, r = L, i = e.parent;
	if (!ar && i !== null && e.v !== t && i.f & 24576) return we(), e.v;
	lr(i);
	try {
		jt(e), n = Cr(e);
	} finally {
		lr(r);
	}
	return n;
}
function Nt(e) {
	var t = Mt(e);
	!e.equals(t) && (e.wv = br(), (!A?.is_fork || e.deps === null) && (A === null ? e.v = t : (A.capture(e, t, !0), Lt?.capture(e, t, !0)), e.deps === null)) ? pt(e, te) : ar || (Rt === null ? mt(e) : (Fn() || A?.is_fork) && Rt.set(e, t));
}
function Pt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && xt(() => {
		t.ac.abort(Se), t.ac = null;
	}), t.fn !== null && (t.teardown = g), Er(t, 0), Jn(t));
}
function Ft(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Dr(t);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/batch.js
var It = null, A = null, Lt = null, Rt = null, zt = null, Bt = !1, Vt = !1, Ht = null, Ut = null, Wt = 0, Gt = 1, Kt = class e {
	id = Gt++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	#e = /* @__PURE__ */ new Set();
	#t = /* @__PURE__ */ new Set();
	#n = 0;
	#r = /* @__PURE__ */ new Map();
	#i = null;
	#a = [];
	#o = [];
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Set();
	is_fork = !1;
	#u = !1;
	constructor() {
		It === null ? It = this : (It.next = this, this.prev = It), It = this;
	}
	#d() {
		if (this.is_fork) return !0;
		for (let e of this.#r.keys()) if (!this.#f(e)) return !0;
		return !1;
	}
	#f(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#c.has(t)) return !0;
		return !1;
	}
	skip_effect(e) {
		this.#c.has(e) || this.#c.set(e, {
			d: [],
			m: []
		}), this.#l.delete(e);
	}
	unskip_effect(e, t = (e) => this.schedule(e)) {
		var n = this.#c.get(e);
		if (n) {
			this.#c.delete(e);
			for (var r of n.d) pt(r, S), t(r);
			for (r of n.m) pt(r, C), t(r);
		}
		this.#l.add(e);
	}
	#p() {
		var e = [];
		for (let i of this.#a) if (!(i.f & 16384 || !(i.f & 6144))) {
			for (var t = i, n = !1; t.parent !== null;) {
				t = t.parent;
				var r = t.f;
				if (r & 96) {
					if (!(r & 1024)) {
						n = !0;
						break;
					}
					t.f ^= te;
				}
			}
			n || e.push(t);
		}
		return this.#a = [], e;
	}
	#m() {
		this.started = !0;
		for (let [e, t] of this.#s) pt(e, t), this.schedule(e);
		this.apply();
		for (var t = Ht = [], n = [], r = Ut = []; this.#a.length > 0;) {
			Wt++ > 1e3 && (this.#b(), Jt());
			for (let e of this.#p()) try {
				this.#h(e, t, n);
			} catch (t) {
				throw $t(e), this.#d() || this.discard(), t;
			}
		}
		if (A = null, r.length > 0) {
			var i = e.ensure();
			for (let e of r) i.schedule(e);
		}
		if (Ht = null, Ut = null, this.#d()) {
			this.#y(n), this.#y(t);
			for (let [e, t] of this.#c) Qt(e, t);
			r.length > 0 && A.#m();
			return;
		}
		let a = this.#g();
		if (a) this.#y(n), this.#y(t), a.#v(this);
		else {
			this.#s.clear();
			for (let e of this.#e) e(this);
			this.#e.clear(), Lt = this, Xt(n), Xt(t), Lt = null, this.#i?.resolve();
			var o = A;
			this.#n === 0 && (this.#a.length === 0 || o !== null) && this.#b(), o !== null && (tn.clear(), o.#m());
		}
	}
	#h(e, t, n) {
		e.f ^= te;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 8192 || this.#c.has(r)) && r.fn !== null) {
				a ? r.f ^= te : i & 4 ? t.push(r) : xr(r) && (i & 16 && this.add_dirty_reaction(r, C), Dr(r));
				var o = r.first;
				if (o !== null) {
					r = o;
					continue;
				}
			}
			for (; r !== null;) {
				var s = r.next;
				if (s !== null) {
					r = s;
					break;
				}
				r = r.parent;
			}
		}
	}
	#g() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#_(e)) return e;
		return null;
	}
	#_(e) {
		for (let [t, [, n]] of this.current) if (!n && e.current.has(t)) return !0;
		return !1;
	}
	#v(e) {
		for (let [t, n] of e.current) !this.previous.has(t) && e.previous.has(t) && this.previous.set(t, e.previous.get(t)), this.current.set(t, n);
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && n.promise.then(e.resolve).catch(e.reject);
		}
		e.async_deriveds.clear(), this.transfer_reactions(e.#s);
		let t = (e) => {
			var n = e.reactions;
			if (n !== null && !(e.f & 2 && !(e.f & 6144))) for (let e of n) {
				var r = e.f;
				if (r & 2) t(e);
				else {
					var i = e;
					r & 4194320 && !this.async_deriveds.has(i) && (this.#s.delete(i), pt(i, S), this.schedule(i));
				}
			}
		};
		for (let e of this.current.keys()) t(e);
		this.oncommit(() => e.discard()), e.#b(), A = this, this.#m();
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) ht(e[t], this.#s);
	}
	capture(e, n, r = !1) {
		e.v !== t && !this.previous.has(e) && this.previous.set(e, e.v), e.f & 8388608 || (this.current.set(e, [n, r]), Rt?.set(e, n)), this.is_fork || (e.v = n);
	}
	activate() {
		A = this;
	}
	deactivate() {
		A = null, Rt = null;
	}
	flush() {
		try {
			Vt = !0, A = this, this.#m();
		} finally {
			Wt = 0, zt = null, Ht = null, Ut = null, Vt = !1, A = null, Rt = null, tn.clear();
		}
	}
	discard() {
		for (let e of this.#t) e(this);
		this.#t.clear();
		for (let e of this.async_deriveds.values()) e.reject(Ot);
		this.#b(), this.#i?.resolve();
	}
	register_created_effect(e) {
		this.#o.push(e);
	}
	increment(e, t) {
		if (this.#n += 1, e) {
			let e = this.#r.get(t) ?? 0;
			this.#r.set(t, e + 1);
		}
	}
	decrement(e, t) {
		if (--this.#n, e) {
			let e = this.#r.get(t) ?? 0;
			e === 1 ? this.#r.delete(t) : this.#r.set(t, e - 1);
		}
		this.#u || (this.#u = !0, ut(() => {
			this.#u = !1, this.linked && this.flush();
		}));
	}
	transfer_reactions(e) {
		for (let [t, n] of e) this.add_dirty_reaction(t, n);
		e.clear();
	}
	add_dirty_reaction(e, t) {
		(t === 2048 || this.#s.get(e) !== 2048) && this.#s.set(e, t);
	}
	oncommit(e) {
		this.#e.add(e);
	}
	ondiscard(e) {
		this.#t.add(e);
	}
	settled() {
		return (this.#i ??= ee()).promise;
	}
	static ensure() {
		if (A === null) {
			let t = A = new e();
			!Vt && !Bt && ut(() => {
				t.started || t.flush();
			});
		}
		return A;
	}
	apply() {
		Rt = null;
	}
	schedule(e) {
		zt = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768) ? e.b.defer_effect(e) : this.#a.push(e);
	}
	#b() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null || (e.next = t), t === null ? It = e : t.prev = e, this.linked = !1;
		}
	}
};
function qt(e) {
	var t = Bt, n = Lt;
	Lt = null, Bt = !0;
	try {
		var r;
		for (e && (qt(), r = e());;) {
			if (dt(), A === null) return r;
			A.flush();
		}
	} finally {
		Bt = t, Lt = n;
	}
}
function Jt() {
	try {
		Ue();
	} catch (e) {
		jn(e, zt);
	}
}
var Yt = null;
function Xt(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && xr(r) && (Yt = /* @__PURE__ */ new Set(), Dr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Qn(r), Yt?.size > 0)) {
				tn.clear();
				for (let e of Yt) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) Yt.has(n) && (Yt.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						n.f & 24576 || Dr(n);
					}
				}
				Yt.clear();
			}
		}
		Yt = null;
	}
}
function Zt(e) {
	A.schedule(e);
}
function Qt(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), pt(e, te);
		for (var n = e.first; n !== null;) Qt(n, t), n = n.next;
	}
}
function $t(e) {
	pt(e, te);
	for (var t = e.first; t !== null;) $t(t), t = t.next;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/sources.js
var en = /* @__PURE__ */ new Set(), tn = /* @__PURE__ */ new Map(), nn = !1;
function rn(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Pe,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function j(e, t) {
	let n = rn(e, t);
	return dr(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function an(e, t = !1, n = !0) {
	let r = rn(e);
	return t || (r.equals = Ie), Ye && n && nt !== null && nt.l !== null && (nt.l.s ??= []).push(r), r;
}
function M(e, t, n = !1) {
	return I !== null && (!sr || I.f & 131072) && st() && I.f & 4325394 && (ur === null || !ur.has(e)) && qe(), cn(e, n ? pn(t) : t, Ut);
}
var on = null, sn = 0;
function cn(e, t, n = null) {
	if (!e.equals(t)) {
		ar ? tn.set(e, t) : tn.has(e) || tn.set(e, e.v);
		var r = Kt.ensure();
		if (r.capture(e, t), e.f & 2) {
			let t = e;
			e.f & 2048 && Mt(t), Rt === null && mt(t);
		}
		e.wv = br(), on = null, sn = 0, fn(e, S, n), on = null, st() && L !== null && L.f & 1024 && !(L.f & 96) && (mr === null ? hr([e]) : mr.push(e)), !r.is_fork && en.size > 0 && !nn && ln();
	}
	return t;
}
function ln() {
	nn = !1;
	for (let e of en) {
		e.f & 1024 && pt(e, C);
		let t;
		try {
			t = xr(e);
		} catch {
			t = !0;
		}
		t && Dr(e);
	}
	en.clear();
}
function un(e, t = 1) {
	var n = R(e), r = t === 1 ? n++ : n--;
	return M(e, n), r;
}
function dn(e) {
	M(e, e.v + 1);
}
function fn(e, t, n) {
	var r = e.reactions;
	if (r !== null) {
		var i = st(), a = r.length;
		if (sn += a, sn > 1e5 && on === null && (on = /* @__PURE__ */ new Set()), on !== null) {
			if (on.has(e)) return;
			on.add(e);
		}
		for (var o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== L) {
				var l = (c & S) === 0;
				if (l && pt(s, t), c & 131072) en.add(s);
				else if (c & 2) {
					var u = s;
					Rt?.delete(u), fn(u, C, n);
				} else if (l) {
					var d = s;
					c & 16 && Yt !== null && Yt.add(d), n === null ? Zt(d) : n.push(d);
				}
			}
		}
	}
}
function pn(e) {
	if (typeof e != "object" || !e || pe in e || me in e) return e;
	let n = p(e);
	if (n !== d && n !== f) return e;
	var r = /* @__PURE__ */ new Map(), a = i(e), o = /* @__PURE__ */ j(0), s = null, c = vr, u = (e) => {
		if (vr === c) return e();
		var t = I, n = vr;
		cr(null), yr(c);
		var r = e();
		return cr(t), yr(n), r;
	};
	return a && r.set("length", /* @__PURE__ */ j(e.length, s)), new Proxy(e, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ge();
			var i = r.get(t);
			return i === void 0 ? u(() => {
				var e = /* @__PURE__ */ j(n.value, s);
				return r.set(t, e), e;
			}) : M(i, n.value, !0), !0;
		},
		deleteProperty(e, n) {
			var i = r.get(n);
			if (i === void 0) {
				if (n in e) {
					let e = u(() => /* @__PURE__ */ j(t, s));
					r.set(n, e), dn(o);
				}
			} else M(i, t), dn(o);
			return !0;
		},
		get(n, i, a) {
			if (i === pe) return e;
			var o = r.get(i), c = i in n;
			if (o === void 0 && (!c || l(n, i)?.writable) && (o = u(() => /* @__PURE__ */ j(pn(c ? n[i] : t), s)), r.set(i, o)), o !== void 0) {
				var d = R(o);
				return d === t ? void 0 : d;
			}
			return Reflect.get(n, i, a);
		},
		getOwnPropertyDescriptor(e, n) {
			this.has?.(e, n);
			var i = Reflect.getOwnPropertyDescriptor(e, n), a = r.get(n);
			if (a !== void 0) {
				var o = R(a);
				if (o === t) return;
				if (i && "value" in i) i.value = o;
				else return {
					enumerable: !0,
					configurable: !0,
					value: o,
					writable: !0
				};
			}
			return i;
		},
		has(e, n) {
			if (n === pe) return !0;
			var i = r.get(n), a = i !== void 0 && i.v !== t || Reflect.has(e, n);
			return (i !== void 0 || (L !== null || I !== null) && (!a || l(e, n)?.writable)) && (i === void 0 && (i = u(() => /* @__PURE__ */ j(a ? pn(e[n]) : t, s)), r.set(n, i)), R(i) === t) ? !1 : a;
		},
		set(e, n, i, c) {
			var d = r.get(n), f = n in e;
			if (a && n === "length") for (var p = i; p < d.v; p += 1) {
				var m = r.get(p + "");
				m === void 0 ? p in e && (m = u(() => /* @__PURE__ */ j(t, s)), r.set(p + "", m)) : M(m, t);
			}
			if (d === void 0) (!f || l(e, n)?.writable) && (d = u(() => /* @__PURE__ */ j(void 0, s)), M(d, pn(i)), r.set(n, d));
			else {
				f = d.v !== t;
				var h = u(() => pn(i));
				M(d, h);
			}
			var g = Reflect.getOwnPropertyDescriptor(e, n);
			if (g?.set && g.set.call(c, i), !f) {
				if (a && typeof n == "string") {
					var _ = r.get("length"), v = Number(n);
					Number.isInteger(v) && v >= _.v && M(_, v + 1);
				}
				dn(o);
			}
			return !0;
		},
		ownKeys(e) {
			R(o);
			var n = Reflect.ownKeys(e).filter((e) => {
				var n = r.get(e);
				return n === void 0 || n.v !== t;
			});
			for (var [i, a] of r) a.v !== t && !(i in e) && n.push(i);
			return n;
		},
		setPrototypeOf() {
			Ke();
		}
	});
}
function mn(e) {
	try {
		if (typeof e == "object" && e && pe in e) return e[pe];
	} catch {}
	return e;
}
function hn(e, t) {
	return Object.is(mn(e), mn(t));
}
var gn, _n, vn, yn;
function bn() {
	if (gn === void 0) {
		gn = window, _n = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		vn = l(t, "firstChild").get, yn = l(t, "nextSibling").get, m(e) && (e[ve] = void 0, e[_e] = null, e[ye] = void 0, e.__e = void 0), m(n) && (n[be] = void 0);
	}
}
function xn(e = "") {
	return document.createTextNode(e);
}
/*@__NO_SIDE_EFFECTS__*/
function Sn(e) {
	return vn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function Cn(e) {
	return yn.call(e);
}
function N(e, t) {
	if (!w) return /* @__PURE__ */ Sn(e);
	var n = /* @__PURE__ */ Sn(T);
	if (n === null) n = T.appendChild(xn());
	else if (t && n.nodeType !== 3) {
		var r = xn();
		return n?.before(r), ke(r), r;
	}
	return t && kn(n), ke(n), n;
}
function wn(e, t = !1) {
	if (!w) {
		var n = /* @__PURE__ */ Sn(e);
		return n instanceof Comment && n.data === "" ? /* @__PURE__ */ Cn(n) : n;
	}
	if (t) {
		if (T?.nodeType !== 3) {
			var r = xn();
			return T?.before(r), ke(r), r;
		}
		kn(T);
	}
	return T;
}
function Tn(e, t = !1) {
	if (!w) return /* @__PURE__ */ Sn(e);
	var n = N(e, t);
	return E(e), n;
}
function P(e, t = 1, n = !1) {
	let r = w ? T : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ Cn(r);
	if (!w) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = xn();
			return r === null ? i?.after(a) : r.before(a), ke(a), a;
		}
		kn(r);
	}
	return ke(r), r;
}
function En(e) {
	e.textContent = "";
}
function Dn() {
	return !1;
}
function On(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function kn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function An(e) {
	var t = L;
	if (t === null) return I.f |= fe, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	jn(e, t);
}
function jn(t, n) {
	if (t === e) throw t;
	if (!(n !== null && n.f & 16384)) {
		for (; n !== null;) {
			if (n.f & 128 && !(n.f & 33570816)) {
				if (!(n.f & 32768)) throw t;
				try {
					n.b.error(t);
					return;
				} catch (e) {
					t = e;
				}
			}
			n = n.parent;
		}
		throw t;
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/effects.js
function Mn(e) {
	L === null && (I === null && He(e), Ve()), ar && Be(e);
}
function Nn(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function Pn(e, t) {
	var n = L;
	n !== null && n.f & 8192 && (e |= ne);
	var r = {
		ctx: nt,
		deps: null,
		nodes: null,
		f: e | S | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null
	};
	A?.register_created_effect(r);
	var i = r;
	if (e & 4) Ht === null ? Kt.ensure().schedule(r) : Ht.push(r);
	else if (t !== null) {
		try {
			Dr(r);
		} catch (e) {
			throw Xn(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= oe));
	}
	if (i !== null && (i.parent = n, n !== null && Nn(i, n), I !== null && I.f & 2 && !(e & 64))) {
		var a = I;
		(a.effects ??= []).push(i);
	}
	return r;
}
function Fn() {
	return I !== null && !sr;
}
function In(e) {
	let t = Pn(8, null);
	return pt(t, te), t.teardown = e, t;
}
function Ln(e) {
	Mn("$effect");
	var t = L.f;
	if (!I && t & 32 && nt !== null && !nt.i) {
		var n = nt;
		(n.e ??= []).push(e);
	} else return Rn(e);
}
function Rn(e) {
	return Pn(4 | ce, e);
}
function zn(e) {
	return Mn("$effect.pre"), Pn(8 | ce, e);
}
function Bn(e) {
	Kt.ensure();
	let t = Pn(64 | se, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? $n(t, () => {
			Xn(t), n(void 0);
		}) : (Xn(t), n(void 0));
	});
}
function Vn(e) {
	return Pn(4, e);
}
function Hn(e) {
	return Pn(de | se, e);
}
function Un(e, t = 0) {
	return Pn(8 | t, e);
}
function F(e, t = [], n = [], r = []) {
	Ct(r, t, n, (t) => {
		Pn(8, () => {
			e(...t.map(R));
		});
	});
}
function Wn(e, t = 0) {
	return Pn(16 | t, e);
}
function Gn(e, t = 0) {
	return Pn(x | t, e);
}
function Kn(e) {
	return Pn(32 | se, e);
}
function qn(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = ar, r = I;
		or(!0), cr(null);
		try {
			t.call(null);
		} catch (t) {
			jn(t, e.parent);
		} finally {
			or(n), cr(r);
		}
	}
}
function Jn(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && xt(() => {
			e.abort(Se);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : Xn(n, t), n = r;
	}
}
function Yn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Xn(t), t = n;
	}
}
function Xn(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Zn(e.nodes.start, e.nodes.end), n = !0), e.f |= ae, Jn(e, t && !n), Er(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	qn(e), e.f ^= ae, e.f |= re;
	var i = e.parent;
	i !== null && i.first !== null && Qn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Zn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ Cn(e);
		e.remove(), e = n;
	}
}
function Qn(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function $n(e, t, n = !0) {
	var r = [];
	e.f |= 256, er(e, r, !0);
	var i = () => {
		n && Xn(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function er(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= ne;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				er(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function tr(e) {
	e.f &= -257, nr(e, !0);
}
function nr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= ne, e.f & 1024 || (pt(e, S), Kt.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			nr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function rr(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ Cn(n);
		t.append(n), n = i;
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/legacy.js
var ir = null, ar = !1;
function or(e) {
	ar = e;
}
var I = null, sr = !1;
function cr(e) {
	I = e;
}
var L = null;
function lr(e) {
	L = e;
}
var ur = null;
function dr(e) {
	I !== null && (I.f & 2097152 || I.f & 2) && (ur ??= /* @__PURE__ */ new Set()).add(e);
}
var fr = null, pr = 0, mr = null;
function hr(e) {
	mr = e;
}
var gr = 1, _r = 0, vr = _r;
function yr(e) {
	vr = e;
}
function br() {
	return ++gr;
}
function xr(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (xr(a) && Nt(a), a.wv > e.wv) return !0;
		}
		t & 512 && Rt === null && pt(e, te);
	}
	return !1;
}
function Sr(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(ur !== null && ur.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? Sr(a, t, !1) : t === a && (n ? pt(a, S) : a.f & 1024 && pt(a, C), Zt(a));
	}
}
function Cr(e) {
	var t = fr, n = pr, r = mr, i = I, a = ur, o = nt, s = sr, c = vr, l = e.f;
	fr = null, pr = 0, mr = null, I = l & 96 ? null : e, ur = null, rt(e.ctx), sr = !1, vr = ++_r, e.ac !== null && (xt(() => {
		e.ac.abort(Se);
	}), e.ac = null);
	try {
		e.f |= ue;
		var u = e.fn, d = u();
		e.f |= ie;
		var f = wr(e);
		if (st() && mr !== null && !sr && f !== null && !(e.f & 6146)) for (var p = 0; p < mr.length; p++) Sr(mr[p], e);
		if (i !== null && i !== e) {
			if (_r++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = _r;
			if (t !== null) for (let e of t) e.rv = _r;
			mr !== null && (r === null ? r = mr : r.push(...mr));
		}
		return e.f & 8388608 && (e.f ^= fe), d;
	} catch (t) {
		return wr(e), An(t);
	} finally {
		e.f ^= ue, fr = t, pr = n, mr = r, I = i, ur = a, rt(o), sr = s, vr = c;
	}
}
function wr(e) {
	var t = e.deps, n = A?.is_fork;
	if (fr !== null) {
		var r;
		if (n || Er(e, pr), t !== null && pr > 0) for (t.length = pr + fr.length, r = 0; r < fr.length; r++) t[pr + r] = fr[r];
		else e.deps = t = fr;
		if (Fn() && e.f & 512) for (r = pr; r < t.length; r++) (t[r].reactions ??= []).push(e);
	} else !n && t !== null && pr < t.length && (Er(e, pr), t.length = pr);
	return t;
}
function Tr(e, n) {
	let r = n.reactions;
	if (r !== null) {
		var i = a.call(r, e);
		if (i !== -1) {
			var s = r.length - 1;
			s === 0 ? r = n.reactions = null : (r[i] = r[s], r.pop());
		}
	}
	if (r === null && n.f & 2 && (fr === null || !o.call(fr, n))) {
		var c = n;
		c.f & 512 && (c.f ^= 512), c.v !== t && mt(c), c.ac !== null && xt(() => {
			c.ac.abort(Se), c.ac = null, pt(c, S);
		}), Pt(c), Er(c, 0);
	}
}
function Er(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) Tr(e, n[r]);
}
function Dr(e) {
	var t = e.f;
	if (!(t & 16384)) {
		pt(e, te);
		var n = L;
		L = e;
		try {
			t & 16777232 ? Yn(e) : Jn(e), qn(e);
			var r = Cr(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = gr;
		} finally {
			L = n;
		}
	}
}
async function Or() {
	await Promise.resolve(), qt();
}
function R(e) {
	var t = !!(e.f & 2);
	if (ir?.add(e), I !== null && !sr && !(L !== null && L.f & 16384) && (ur === null || !ur.has(e))) {
		var n = I.deps;
		if (I.f & 2097152) e.rv < _r && (e.rv = _r, fr === null && n !== null && n[pr] === e ? pr++ : fr === null ? fr = [e] : fr.push(e));
		else {
			I.deps ??= [], o.call(I.deps, e) || I.deps.push(e);
			var r = e.reactions;
			r === null ? e.reactions = [I] : o.call(r, I) || r.push(I);
		}
	}
	if (ar && tn.has(e)) return tn.get(e);
	if (t) {
		var i = e;
		if (ar) {
			var a = i.v;
			return (!(i.f & 1024) && i.reactions !== null || Ar(i)) && (a = Mt(i)), tn.set(i, a), a;
		}
		var s = !(i.f & 512) && !sr && I !== null && !!(I.f & 512), c = (i.f & ie) === 0;
		xr(i) && (s && (i.f |= 512), Nt(i)), s && !c && (Ft(i), kr(i));
	}
	if (Rt?.has(e)) return Rt.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function kr(e) {
	if (e.f |= 512, e.deps !== null) for (let n of e.deps) {
		var t = n.reactions;
		t === null ? n.reactions = [e] : o.call(t, e) || t.push(e), n.f & 2 && !(n.f & 512) && (Ft(n), kr(n));
	}
}
function Ar(e) {
	if (e.v === t) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (tn.has(t) || t.f & 2 && Ar(t)) return !0;
	return !1;
}
function jr(e) {
	var t = sr;
	try {
		return sr = !0, e();
	} finally {
		sr = t;
	}
}
function Mr(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (pe in e) Nr(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && pe in n && Nr(n);
		}
	}
}
function Nr(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			Nr(e[n], t);
		} catch {}
		let n = p(e);
		if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
			let t = u(n);
			for (let n in t) {
				let r = t[n].get;
				if (r) try {
					r.call(e);
				} catch {}
			}
		}
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/events.js
var Pr = Symbol("events"), Fr = /* @__PURE__ */ new Set(), Ir = /* @__PURE__ */ new Set();
function Lr(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || Hr.call(t, e), !e.cancelBubble) return xt(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, ut(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function Rr(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = Lr(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && In(() => {
		o.__removed = !0, t.removeEventListener(e, o, a);
	});
}
function z(e, t, n) {
	(t[Pr] ??= {})[e] = n;
}
function zr(e) {
	for (var t = 0; t < e.length; t++) Fr.add(e[t]);
	for (var n of Ir) n(e);
}
var Br = null, Vr = !1;
function Hr(e) {
	var t = this, n = t.ownerDocument, r = e.type, i = e.composedPath?.() || [], a = i[0] || e.target;
	Br = e, Vr || (Vr = !0, setTimeout(() => {
		Vr = !1, Br = null;
	}));
	var o = 0, s = Br === e && e[Pr];
	if (s) {
		var l = i.indexOf(s);
		if (l !== -1 && (t === document || t === window)) {
			e[Pr] = t;
			return;
		}
		var u = i.indexOf(t);
		if (u === -1) return;
		l <= u && (o = l);
	}
	if (a = i[o] || e.target, a !== t) {
		c(e, "currentTarget", {
			configurable: !0,
			get() {
				return a || n;
			}
		});
		var d = I, f = L;
		cr(null), lr(null);
		try {
			for (var p, m = []; a !== null && a !== t;) {
				try {
					var h = a[Pr]?.[r];
					h == null || a.disabled && e.target !== a || h.call(a, e);
				} catch (e) {
					p ? m.push(e) : p = e;
				}
				if (e.cancelBubble) break;
				o++, a = o < i.length ? i[o] : null;
			}
			if (p) {
				for (let e of m) queueMicrotask(() => {
					throw e;
				});
				throw p;
			}
		} finally {
			e[Pr] = t, delete e.currentTarget, cr(d), lr(f);
		}
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/reconciler.js
var Ur = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Wr(e) {
	return Ur?.createHTML(e) ?? e;
}
function Gr(e) {
	var t = On("template");
	return t.innerHTML = Wr(e.replaceAll("<!>", "<!---->")), t.content;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/template.js
function Kr(e, t) {
	var n = L;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function B(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (w) return Kr(T, null), T;
		i === void 0 && (i = Gr(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ Sn(i)));
		var t = r || _n ? document.importNode(i, !0) : i.cloneNode(!0);
		if (n) {
			var o = /* @__PURE__ */ Sn(t), s = t.lastChild;
			Kr(o, s);
		} else Kr(t, t);
		return t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function qr(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (w) return Kr(T, null), T;
		if (!o) {
			var e = /* @__PURE__ */ Sn(Gr(a));
			if (i) for (o = document.createDocumentFragment(); /* @__PURE__ */ Sn(e);) o.appendChild(/* @__PURE__ */ Sn(e));
			else o = /* @__PURE__ */ Sn(e);
		}
		var t = o.cloneNode(!0);
		if (i) {
			var n = /* @__PURE__ */ Sn(t), r = t.lastChild;
			Kr(n, r);
		} else Kr(t, t);
		return t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function Jr(e, t) {
	return /* @__PURE__ */ qr(e, t, "svg");
}
function Yr() {
	if (w) return Kr(T, null), T;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = xn();
	return e.append(t, n), Kr(t, n), e;
}
function V(e, t) {
	if (w) {
		var n = L;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = T), Ae();
	} else e !== null && e.before(t);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/utils.js
function Xr(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Zr = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function Qr(e) {
	return Zr.includes(e);
}
var $r = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), ei = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function ti(e) {
	return e = e.toLowerCase(), ei[e] ?? e;
}
[...$r];
var ni = ["touchstart", "touchmove"];
function ri(e) {
	return ni.includes(e);
}
var ii = [
	"textarea",
	"script",
	"style",
	"title"
];
function ai(e) {
	return ii.includes(e);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/reactivity/create-subscriber.js
function oi(e) {
	let t = 0, n = rn(0), r;
	return () => {
		Fn() && (R(n), Un(() => (t === 0 && (r = jr(() => e(() => dn(n)))), t += 1, () => {
			ut(() => {
				--t, t === 0 && (r?.(), r = void 0, dn(n));
			});
		})));
	};
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var si = oe | se;
function ci(e, t, n, r) {
	new li(e, t, n, r);
}
var li = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = w ? T : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = 0;
	#d = !1;
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = oi(() => (this.#p = rn(this.#l), () => {
		this.#p = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = L;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = L.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = Wn(() => {
			if (w) {
				let e = Ne(this.#t);
				Ae();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#g(t);
				} else t ? this.#y() : this.#h();
			} else this.#b();
		}, si), w && (this.#e = T);
	}
	#h() {
		try {
			this.#a = Kn(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#g(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#_(e);
		ut(r), t && (this.#s = Kn(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#_(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#v() || (t ? De() : (t = !0, n && Je(), this.#s !== null && $n(this.#s, () => {
				this.#s = null;
			}), this.#S(() => {
				this.#b();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#v()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					jn(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#v() {
		return (this.#i.f & (re | ae)) !== 0;
	}
	#y() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = Kn(() => e(this.#e)), ut(() => {
			if (!this.#v()) {
				var e = this.#c = document.createDocumentFragment(), t = xn(), n = !1;
				e.append(t), this.#a = this.#S(() => {
					try {
						return Kn(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e), n = !0;
						} catch (e) {
							jn(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a === null ? (this.#c = null, n && this.#x(A)) : this.#u === 0 && (this.#e.before(e), this.#c = null, $n(this.#o, () => {
					this.#o = null;
				}), this.#x(A));
			}
		}));
	}
	#b() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = Kn(() => {
				this.#r(this.#e);
			}), this.#u > 0) {
				var e = this.#c = document.createDocumentFragment();
				rr(this.#a, e);
				let t = this.#n.pending;
				this.#o = Kn(() => t(this.#e));
			} else this.#x(A);
		} catch (e) {
			this.error(e);
		}
	}
	#x(e) {
		this.is_pending = !1, e.transfer_reactions(this.#f);
	}
	defer_effect(e) {
		ht(e, this.#f);
	}
	is_rendered() {
		return !this.is_pending && (!this.parent || this.parent.is_rendered());
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#S(e) {
		var t = L, n = I, r = nt;
		lr(this.#i), cr(this.#i), rt(this.#i.ctx);
		try {
			return Kt.ensure(), e();
		} finally {
			lr(t), cr(n), rt(r);
		}
	}
	#C(e, t) {
		this.has_pending_snippet() ? (this.#u += e, this.#u === 0 && (this.#x(t), this.#o && $n(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (this.#e.before(this.#c), null))) : this.parent && this.parent.#C(e, t);
	}
	update_pending_count(e, t) {
		this.#C(e, t), this.#l += e, !this.#p || this.#d || (this.#d = !0, ut(() => {
			this.#d = !1, this.#p && cn(this.#p, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#m(), R(this.#p);
	}
	error(t) {
		if (t === e || !this.#n.onerror && !this.#n.failed) throw t;
		A?.is_fork ? (this.#a && A.skip_effect(this.#a), this.#o && A.skip_effect(this.#o), this.#s && A.skip_effect(this.#s), A.oncommit(() => {
			this.#v() || this.#w(t);
		})) : this.#w(t);
	}
	#w(e) {
		this.#a &&= (Xn(this.#a), null), this.#o &&= (Xn(this.#o), null), this.#s &&= (Xn(this.#s), null), w && (ke(this.#t), je(), ke(Me()));
		let t = this.#n.failed, n = (e) => {
			if (this.#v()) return;
			let { reset: n, invoke_onerror: r } = this.#_(e);
			r(), t && !this.#v() && (this.#s = this.#S(() => {
				try {
					return Kn(() => {
						var r = L;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return jn(e, this.#i.parent), null;
				}
			}));
		};
		ut(() => {
			if (!this.#v()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					jn(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => jn(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
};
function ui(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[be] ??= e.nodeValue) && (e[be] = n, e.nodeValue = `${n}`);
}
function di(e, t) {
	return pi(e, t);
}
var fi = /* @__PURE__ */ new Map();
function pi(t, { target: n, anchor: r, props: i = {}, events: a, context: o, intro: c = !0, transformError: l }) {
	bn();
	var u = void 0, d = Bn(() => {
		var c = r ?? n.appendChild(xn());
		ci(c, { pending: () => {} }, (n) => {
			D({});
			var r = nt;
			if (o && (r.c = o), a && (i.$$events = a), w && Kr(n, null), u = t(n, i) || ot(), w && (L.nodes.end = T, T === null || T.nodeType !== 8 || T.data !== "]")) throw Te(), e;
			O();
		}, l);
		var d = /* @__PURE__ */ new Set(), f = (e) => {
			for (var t = 0; t < e.length; t++) {
				var r = e[t];
				if (!d.has(r)) {
					d.add(r);
					var i = ri(r);
					for (let e of [n, document]) {
						var a = fi.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), fi.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, Hr, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return f(s(Fr)), Ir.add(f), () => {
			for (var e of d) for (let r of [n, document]) {
				var t = fi.get(r), i = t.get(e);
				--i == 0 ? (r.removeEventListener(e, Hr), t.delete(e), t.size === 0 && fi.delete(r)) : t.set(e, i);
			}
			Ir.delete(f), c !== r && c.parentNode?.removeChild(c);
		};
	});
	return mi.set(u, d), u;
}
var mi = /* @__PURE__ */ new WeakMap();
function hi(e, t) {
	let n = mi.get(e);
	return n ? (mi.delete(e), n(t)) : Promise.resolve();
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var gi = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t;
	}
	#a = (e) => {
		if (this.#e.has(e)) {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) tr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (tr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
			}
			for (let [t, n] of this.#e) {
				if (this.#e.delete(t), t === e) break;
				let r = this.#n.get(n);
				r && (Xn(r.effect), this.#n.delete(n));
			}
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = document.createDocumentFragment();
						rr(r, t), t.append(xn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Xn(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), $n(r, i, !1)) : i();
			}
		}
	};
	#o = (e) => {
		this.#e.delete(e);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Xn(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = A, r = Dn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = document.createDocumentFragment(), a = xn();
				i.append(a), this.#n.set(e, {
					effect: Kn(() => t(a)),
					fragment: i
				});
			} else this.#t.set(e, Kn(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#a), n.ondiscard(this.#o);
		} else w && (this.anchor = T), this.#a(n);
	}
};
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function _i(e, t, ...n) {
	var r = new gi(e);
	Wn(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, oe);
}
function vi(e) {
	nt === null && Le("onMount"), Ye && nt.l !== null ? bi(nt).m.push(e) : Ln(() => {
		let t = jr(e);
		if (typeof t == "function") return t;
	});
}
function yi(e) {
	nt === null && Le("onDestroy"), vi(() => () => jr(e));
}
function bi(e) {
	var t = e.l;
	return t.u ??= {
		a: [],
		b: [],
		m: []
	};
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/if.js
function xi(e, t, n = !1) {
	var r;
	w && (r = T, Ae());
	var i = new gi(e), a = n ? oe : 0;
	function o(e, t) {
		if (w) {
			var n = Ne(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Me();
				ke(a), i.anchor = a, Oe(!1), i.ensure(e, t), Oe(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	Wn(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Si = Symbol("NaN");
function Ci(e, t, n) {
	w && Ae();
	var r = new gi(e), i = !st();
	Wn(() => {
		var e = t();
		e !== e && (e = Si), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/each.js
function wi(e, t) {
	return t;
}
function Ti(e, t, n) {
	for (var r = [], i = t.length, a, o = t.length, c = 0; c < i; c++) {
		let n = t[c];
		$n(n, () => {
			if (a) {
				if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
					var t = e.outrogroups;
					Ei(e, s(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
				}
			} else --o;
		}, !1);
	}
	if (o === 0) {
		var l = r.length === 0 && n !== null && e.pending.size === 0;
		if (l) {
			var u = n, d = u.parentNode;
			En(d), d.append(u), e.items.clear();
		}
		Ei(e, t, !l);
	} else a = {
		pending: new Set(t),
		done: /* @__PURE__ */ new Set()
	}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
}
function Ei(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= le, rr(a, document.createDocumentFragment())) : Xn(t[i], n);
	}
}
var Di;
function Oi(e, t, n, r, a, o = null) {
	var c = e, l = /* @__PURE__ */ new Map();
	if (t & 4) {
		var u = e;
		c = w ? ke(/* @__PURE__ */ Sn(u)) : u.appendChild(xn());
	}
	w && Ae();
	var d = null, f = /* @__PURE__ */ At(() => {
		var e = n();
		return i(e) ? e : e == null ? [] : s(e);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(_.effect.f & 16384)) {
			_.pending.delete(e);
			var n = R(f);
			_.fallback = d, Ai(_, n, c, t, r), d !== null && (n.length === 0 ? d.f & 33554432 ? (d.f ^= le, Mi(d, null, c)) : tr(d) : $n(d, () => {
				d = null;
			}));
		}
	}
	function g(e) {
		_.pending.delete(e);
	}
	var _ = {
		effect: Wn(() => {
			var e = R(f), i = e.length;
			let s = !1;
			w && Ne(c) === "[!" != (i === 0) && (c = Me(), ke(c), Oe(!1), s = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = A, v = Dn(), ee = 0; ee < i; ee += 1) {
				w && T.nodeType === 8 && T.data === "]" && (c = T, s = !0, Oe(!1));
				var y = e[ee], b = r(y, ee), x = m ? null : l.get(b);
				x ? (x.v && cn(x.v, y), x.i && cn(x.i, ee), v && _.unskip_effect(x.e)) : (x = ji(l, m ? c : Di ??= xn(), y, b, ee, a, t, n), m || (x.e.f |= le), l.set(b, x)), u.add(b);
			}
			if (i === 0 && o && !d && (m ? d = Kn(() => o(c)) : (d = Kn(() => o(Di ??= xn())), d.f |= le)), i > u.size && ze("", "", ""), w && i > 0 && ke(Me()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			s && Oe(!0), R(f);
		}),
		flags: t,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, w && (c = T);
}
function ki(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function Ai(e, t, n, r, i) {
	var a = !!(r & 8), o = t.length, c = e.items, l = ki(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (a) for (v = 0; v < o; v += 1) h = t[v], g = i(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < o; v += 1) {
		if (h = t[v], g = i(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (tr(_), a && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= le, _ === l) Mi(_, null, n);
			else {
				var ee = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ni(e, d, _), Ni(e, _, ee), Mi(_, ee, n), d = _, p = [], m = [], l = ki(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var y = m[0], b;
					d = y.prev;
					var x = p[0], te = p[p.length - 1];
					for (b = 0; b < p.length; b += 1) Mi(p[b], y, n);
					for (b = 0; b < m.length; b += 1) u.delete(m[b]);
					Ni(e, x.prev, te.next), Ni(e, d, x), Ni(e, te, y), l = y, d = te, --v, p = [], m = [];
				} else u.delete(_), Mi(_, l, n), Ni(e, _.prev, _.next), Ni(e, _, d === null ? e.effect.first : d.next), Ni(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = ki(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = ki(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Ei(e, s(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var S = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || S.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && S.push(l), l = ki(l.next);
		var C = S.length;
		if (C > 0) {
			var ne = r & 4 && o === 0 ? n : null;
			if (a) {
				for (v = 0; v < C; v += 1) S[v].nodes?.a?.measure();
				for (v = 0; v < C; v += 1) S[v].nodes?.a?.fix();
			}
			Ti(e, S, ne);
		}
	}
	a && ut(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function ji(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? rn(n) : /* @__PURE__ */ an(n, !1, !1) : null, l = o & 2 ? rn(i) : null;
	return {
		v: c,
		i: l,
		e: Kn(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function Mi(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ Cn(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function Ni(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function Pi(e, t, n) {
	var r;
	w && (r = T, Ae());
	var i = new gi(e);
	Wn(() => {
		var e = t() ?? null;
		if (w && Ne(r) === "[" != (e !== null)) {
			var a = Me();
			ke(a), i.anchor = a, Oe(!1), i.ensure(e, e && ((t) => n(t, e))), Oe(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, oe);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function Fi(e, t, n, i, a, o) {
	let s = w;
	w && Ae();
	var c = null;
	w && T.nodeType === 1 && (c = T, Ae());
	var l = w ? T : e, u = new gi(l, !1);
	Wn(() => {
		let e = t() || null;
		var o = a ? a() : n || e === "svg" ? r : void 0;
		if (e === null) u.ensure(null, null);
		else return u.ensure(e, (t) => {
			if (e) {
				var n = w;
				if (c = w ? c : On(e, o), Kr(c, c), i) {
					var r = null;
					w && ai(e) && c.append(r = document.createComment(""));
					var a = w ? /* @__PURE__ */ Sn(c) : c.appendChild(xn());
					w && (a === null ? Oe(!1) : ke(a)), i(c, a), r?.remove();
				}
				L.nodes.end = c, n || t.before(c);
			}
			w && ke(t);
		}), () => {};
	}, oe), In(() => {}), s && (Oe(!0), ke(l));
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function Ii(e, t) {
	var n = void 0, r;
	Gn(() => {
		n !== (n = t()) && (r &&= (Xn(r), null), n && (r = Kn(() => {
			Vn(() => n(e));
		})));
	});
}
// ../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function Li(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Li(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Ri() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Li(e)) && (r && (r += " "), r += t);
	return r;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/shared/attributes.js
function zi(e) {
	return typeof e == "object" ? Ri(e) : e ?? "";
}
var Bi = [..." 	\n\r\f\xA0\v﻿"];
function Vi(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Bi.includes(r[o - 1])) && (s === r.length || Bi.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Hi(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ui(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Wi(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ui)), i && c.push(...Object.keys(i).map(Ui));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ui(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += Hi(r)), i && (n += Hi(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/class.js
function Gi(e, t, n, r, i, a) {
	var o = e[ve];
	if (w || o !== n || o === void 0) {
		var s = Vi(n, r, a);
		w && s === e.getAttribute("class") || (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e[ve] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/style.js
function Ki(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
	}
}
function qi(e, t, n, r) {
	var i = e[ye];
	if (w || i !== t) {
		var a = Wi(t, r);
		w && a === e.getAttribute("style") || (a == null ? e.removeAttribute("style") : e.style.cssText = a), e[ye] = t;
	} else r && (Array.isArray(r) ? (Ki(e, n?.[0], r[0]), Ki(e, n?.[1], r[1], "important")) : Ki(e, n, r));
	return r;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function Ji(e, t) {
	t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function Yi(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, Xi(e, !n || "__value" in e));
}
function Xi(e, t) {
	var n = e.__defaultValue, r = e.multiple, a = r ? n ?? [] : null;
	if (!r || i(a)) {
		var o = e.selectedIndex, s = t && r ? new Set(e.selectedOptions) : null;
		for (var c of e.options) {
			var l = $i(c);
			Ji(c, r ? a.includes(l) : hn(l, n));
		}
		if (t) {
			if (s !== null) for (c of e.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else e.selectedIndex !== o && (e.selectedIndex = o);
		}
	}
}
function Zi(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!i(t)) return Ee();
		for (var r of e.options) r.selected = t.includes($i(r));
	} else {
		for (r of e.options) if (hn($i(r), t)) {
			r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function Qi(e) {
	var t = new MutationObserver((t) => {
		t.every(ea) || ("__defaultValue" in e && Xi(e, !1), "__value" in e && Zi(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), In(() => {
		t.disconnect();
	});
}
function $i(e) {
	return "__value" in e ? e.__value : e.value;
}
function ea(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var ta = Symbol("class"), na = Symbol("style"), ra = Symbol("is custom element"), ia = Symbol("is html"), aa = Ce ? "link" : "LINK", oa = Ce ? "input" : "INPUT", sa = Ce ? "option" : "OPTION", ca = Ce ? "select" : "SELECT", la = Ce ? "progress" : "PROGRESS";
function ua(e) {
	if (w) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					H(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					H(e, "checked", null), e.checked = r;
				}
			}
		};
		e[xe] = n, ut(n), yt();
	}
}
function da(e, t) {
	var n = ha(e);
	n.value !== (n.value = t ?? void 0) && (e.value !== t || t === 0 && e.nodeName === la) && (e.value = t ?? "");
}
function fa(e, t) {
	var n = ha(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function H(e, t, n, r) {
	var i = ha(e);
	if (!(w && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === aa))) {
		var a = i[t];
		a !== (i[t] = n) && (t === "loading" && (e[ge] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && _a(e).has(t) ? e[t] = n : (!w || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && e.setAttribute(t, n));
	}
}
function pa(e, n, r, i, a = !1, o = !1) {
	w && a && e.nodeName === oa && ("defaultValue" in r || "defaultChecked" in r || ua(e));
	var s = ha(e), c = s[ra], l = !s[ia];
	let u = w && c;
	u && Oe(!1);
	var d = n || {}, f = e.nodeName === sa, p = e.nodeName === ca;
	try {
		for (var m in n) !(m in r) && m[0] + m[1] !== "$$" && (r[m] = null);
		r.class ? r.class = zi(r.class) : (i || r[ta]) && (r.class = null), r[na] && (r.style ??= null);
		var h = _a(e);
		if (e.nodeName === oa && "type" in r && ("value" in r || "__value" in r)) {
			var g = r.type;
			(g !== d.type || g === void 0 && e.hasAttribute("type")) && (d.type = g, H(e, "type", g, o));
		}
		for (let a in r) {
			let u = r[a];
			if (f && a === "value" && u == null) e.value = e.__value = "", d[a] = u;
			else if (a === "class") Gi(e, e.namespaceURI === "http://www.w3.org/1999/xhtml", u, i, n?.[ta], r[ta]), d[a] = u, d[ta] = r[ta];
			else if (a === "style") qi(e, u, n?.[na], r[na]), d[a] = u, d[na] = r[na];
			else {
				var _ = d[a];
				if (u !== _ || u === void 0 && e.hasAttribute(a)) {
					d[a] = u;
					var v = a[0] + a[1];
					if (v !== "$$") {
						if (v === "on") {
							let t = {}, n = "$$" + a, r = a.slice(2);
							var ee = Qr(r);
							if (Xr(r) && (r = r.slice(0, -7), t.capture = !0), !ee && _) {
								if (u != null) continue;
								e.removeEventListener(r, d[n], t), d[n] = null;
							}
							if (ee) z(r, e, u), zr([r]);
							else if (u != null) {
								function i(e) {
									d[a].call(this, e);
								}
								d[n] = Lr(r, e, i, t);
							}
						} else if (a === "style") H(e, a, u);
						else if (a === "autofocus") gt(e, !!u);
						else if (!c && (a === "__value" || a === "value" && u != null)) e.__value = u, (_ == null || e.value !== u || u === 0 && e.nodeName === la) && (e.value = u);
						else if (a === "selected" && f) Ji(e, u);
						else {
							var y = a;
							l || (y = ti(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (p && y === "defaultValue") continue;
							if (u == null && !c && !b) {
								if (s[a] = null, y === "value" || y === "checked") {
									let t = e, r = n === void 0;
									if (y === "value") {
										let e = t.defaultValue;
										t.removeAttribute(y), t.defaultValue = e, t.value = t.__value = r ? e : null;
									} else {
										let e = t.defaultChecked;
										t.removeAttribute(y), t.defaultChecked = e, t.checked = r ? e : !1;
									}
								} else e.removeAttribute(a);
							} else b || (c || typeof u != "string") && h.has(y) ? (e[y] = u, y in s && (s[y] = t)) : typeof u != "function" && H(e, y, u, o);
						}
					}
				}
			}
		}
	} finally {
		u && Oe(!0);
	}
	return d;
}
function ma(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	Ct(i, n, r, (n) => {
		var r = void 0, i = {}, c = e.nodeName === ca, l = !1;
		if (Gn(() => {
			var u = t(...n.map(R)), d = pa(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && Yi(f, u.defaultValue), "value" in u && Zi(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Xn(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Xn(i[t]), i[t] = Kn(() => Ii(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			Vn(() => {
				var e = r;
				"defaultValue" in e && Yi(u, e.defaultValue), Zi(u, e.value, !0), Qi(u);
			});
		}
		l = !0;
	});
}
function ha(e) {
	return e[_e] ??= {
		[ra]: e.nodeName.includes("-"),
		[ia]: e.namespaceURI === n
	};
}
var ga = /* @__PURE__ */ new Map();
function _a(e) {
	var t = e.getAttribute("is") || e.nodeName, n = ga.get(t);
	if (n) return n;
	ga.set(t, n = /* @__PURE__ */ new Set());
	for (var r, i = e, a = Element.prototype; a !== i;) {
		for (var o in r = u(i), r) r[o].set && o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.add(o);
		i = p(i);
	}
	return n;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function va(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	St(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = ba(e) ? xa(a) : a, n(a), A !== null && r.add(A), await Or(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (w && e.defaultValue !== e.value || jr(t) == null && e.value) && (n(ba(e) ? xa(e.value) : e.value), A !== null && r.add(A)), Un(() => {
		var n = t();
		if (e === document.activeElement) {
			var i = A;
			if (r.has(i)) return;
		}
		ba(e) && n === xa(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function ya(e, t, n = t) {
	St(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (w && e.defaultChecked !== e.checked || jr(t) == null) && n(e.checked), Un(() => {
		e.checked = !!t();
	});
}
function ba(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function xa(e) {
	return e === "" ? null : +e;
}
var Sa = /* @__PURE__ */ new class e {
	#e = /* @__PURE__ */ new WeakMap();
	#t;
	#n;
	static entries = /* @__PURE__ */ new WeakMap();
	constructor(e) {
		this.#n = e;
	}
	observe(e, t) {
		var n = this.#e.get(e) || /* @__PURE__ */ new Set();
		return n.add(t), this.#e.set(e, n), this.#r().observe(e, this.#n), () => {
			var n = this.#e.get(e);
			n.delete(t), n.size === 0 && (this.#e.delete(e), this.#t.unobserve(e));
		};
	}
	#r() {
		return this.#t ??= new ResizeObserver((t) => {
			for (var n of t) {
				e.entries.set(n.target, n);
				for (var r of this.#e.get(n.target) || []) r(n);
			}
		});
	}
}({ box: "border-box" });
function Ca(e, t, n) {
	var r = Sa.observe(e, () => n(e[t]));
	Vn(() => (jr(() => n(e[t])), r));
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function wa(e, t) {
	return e === t || e?.[pe] === t;
}
function Ta(e = ot(), t, n, r) {
	var i = nt.r, a = L;
	return Vn(() => {
		var o, s;
		return Un(() => {
			o = s, s = r?.() || [], jr(() => {
				wa(n(...s), e) || (t(e, ...s), o && wa(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && wa(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/elements/bindings/window.js
function Ea(e, t) {
	bt(window, ["resize"], () => xt(() => t(window[e])));
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
function Da(e = !1) {
	let t = nt, n = t.l.u;
	if (!n) return;
	let r = () => Mr(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ Dt(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => R(i);
	}
	n.b.length && zn(() => {
		Oa(t, r), v(n.b);
	}), Ln(() => {
		let e = jr(() => n.m.map(_));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && Ln(() => {
		Oa(t, r), v(n.a);
	});
}
function Oa(e, t) {
	if (e.l.s) for (let t of e.l.s) R(t);
	t();
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/store.js
var ka = !1;
function Aa(e) {
	var t = ka;
	try {
		return ka = !1, [e(), ka];
	} finally {
		ka = t;
	}
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/client/reactivity/props.js
var ja = {
	get(e, t) {
		if (!e.exclude.has(t)) return e.props[t];
	},
	set(e, t) {
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.has(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	has(e, t) {
		return !e.exclude.has(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
	}
};
/*#__NO_SIDE_EFFECTS__*/
function Ma(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, ja);
}
var Na = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (h(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			h(i) && (i = i());
			let a = l(i, t);
			if (a && a.set) return a.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (h(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = l(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === pe || t === he) return !1;
		for (let n of e.props) if (h(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (h(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function Pa(...e) {
	return new Proxy({ props: e }, Na);
}
function U(e, t, n, r) {
	var i = !Ye || !!(n & 2), a = !!(n & 8), o = !!(n & 16), s = r, c = !0, u = void 0, d = () => o && i ? (u ??= /* @__PURE__ */ Dt(r), R(u)) : (c && (c = !1, s = o ? jr(r) : r), s);
	let f;
	if (a) {
		var p = pe in e || he in e;
		f = l(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	a ? [m, h] = Aa(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && We(t), f(m)));
	var g = i ? () => {
		var n = e[t];
		return n === void 0 ? d() : (c = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (s = void 0), n === void 0 ? s : n;
	};
	if (i && !(n & 4)) return g;
	if (f) {
		var _ = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || _ || h) && f(t ? g() : e), e) : g();
		});
	}
	var v = !1, ee = (n & 1 ? Dt : At)(() => (v = !1, g()));
	a && R(ee);
	var y = L;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? R(ee) : i && a ? pn(e) : e;
			return M(ee, n), v = !0, s !== void 0 && (s = n), e;
		}
		return ar && v || y.f & 16384 ? ee.v : R(ee);
	});
}
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/disclose-version.js
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// ../legend-ui/dist/components/VisibilityToggle.svelte
var Fa = /* @__PURE__ */ B("<input type=\"checkbox\" title=\"Toggle visibility\"/>");
function Ia(e, t) {
	D(t, !0);
	let n = U(t, "group", 3, !1), r = /* @__PURE__ */ k(() => t.model.toggleState(t.layerIds));
	var i = Fa();
	ua(i), Ii(i, () => (e) => {
		e.checked = R(r) === "visible", e.indeterminate = R(r) === "partial";
	}), F(() => {
		Gi(i, 1, zi(["maplibregl-legend-visibility-toggle", n() && "maplibregl-legend-group-toggle"])), H(i, "name", t.name), da(i, t.name), H(i, "aria-label", `Toggle visibility of ${t.title ?? ""}`);
	}), z("click", i, (e) => t.model.setLayersVisibility(t.layerIds, e.currentTarget.checked)), V(e, i), O();
}
zr(["click"]);
// ../legend-ui/dist/components/TreeRow.svelte
var La = /* @__PURE__ */ B("<span class=\"maplibregl-legend-style-slot\"><!></span>"), Ra = /* @__PURE__ */ B("<div><span class=\"maplibregl-legend-indent\"></span> <!> <span class=\"maplibregl-legend-label\"> </span> <!> <!></div>");
function za(e, t) {
	D(t, !0);
	let n = U(t, "groupToggle", 3, !1), r = U(t, "header", 3, !1), i = /* @__PURE__ */ k(() => t.model.options.showCheckbox ?? !0), a = /* @__PURE__ */ k(() => t.model.options.showStyleEditor ?? !1);
	function o(e) {
		e.target?.closest("input, .maplibregl-legend-style-slot") || t.onrowclick?.();
	}
	var s = Ra();
	let c;
	var l = N(s);
	let u;
	var d = P(l, 2);
	_i(d, () => t.lead ?? g);
	var f = P(d, 2), p = Tn(f, !0), m = P(f, 2), h = (e) => {
		var n = La();
		_i(N(n), () => t.styleButton ?? g), E(n), V(e, n);
	};
	xi(m, (e) => {
		R(a) && e(h);
	});
	var _ = P(m, 2), v = (e) => {
		Ia(e, {
			get model() {
				return t.model;
			},
			get layerIds() {
				return t.toggleLayerIds;
			},
			get title() {
				return t.title;
			},
			get name() {
				return t.toggleName;
			},
			get group() {
				return n();
			}
		});
	};
	xi(_, (e) => {
		R(i) && e(v);
	}), E(s), F(() => {
		Gi(s, 1, zi(["maplibregl-legend-row", r() && "maplibregl-legend-group-header"])), c = qi(s, "", c, { "--maplibregl-legend-depth": t.depth }), u = qi(l, "", u, { "--maplibregl-legend-tree-levels": t.depth }), ui(p, t.title);
	}), z("click", s, function(...e) {
		(t.onrowclick ? o : void 0)?.apply(this, e);
	}), V(e, s), O();
}
zr(["click"]);
// ../legend-ui/dist/components/TreeGroup.svelte
var Ba = /* @__PURE__ */ B("<button type=\"button\" class=\"maplibregl-legend-group-collapse\"></button>"), Va = /* @__PURE__ */ B("<ul class=\"maplibregl-legend-children\"></ul>"), Ha = /* @__PURE__ */ B("<li class=\"maplibregl-legend-node maplibregl-legend-group\"><!> <!></li>");
function Ua(e, t) {
	D(t, !0);
	let n = /* @__PURE__ */ k(() => t.node.layerIds.every((e) => t.model.hasNoLegend(e))), r = /* @__PURE__ */ k(() => t.model.isCollapsed(t.node.key)), i = () => t.model.setCollapsed(t.node.key, !R(r));
	var a = Yr(), o = wn(a), s = (e) => {
		var n = Ha(), a = N(n);
		za(a, {
			get model() {
				return t.model;
			},
			get depth() {
				return t.node.depth;
			},
			get title() {
				return t.node.title;
			},
			get toggleLayerIds() {
				return t.node.toggleLayerIds;
			},
			groupToggle: !0,
			header: !0,
			onrowclick: i,
			lead: (e) => {
				var n = Ba();
				F(() => {
					H(n, "aria-expanded", !R(r)), H(n, "aria-label", `${R(r) ? "Expand" : "Collapse"} ${t.node.title ?? ""}`), H(n, "title", R(r) ? "Expand" : "Collapse");
				}), V(e, n);
			},
			$$slots: { lead: !0 }
		});
		var o = P(a, 2), s = (e) => {
			var n = Va();
			Oi(n, 21, () => t.node.children, (e) => e.key, (e, n) => {
				Qa(e, {
					get model() {
						return t.model;
					},
					get node() {
						return R(n);
					}
				});
			}), E(n), V(e, n);
		};
		xi(o, (e) => {
			R(r) || e(s);
		}), E(n), F(() => H(n, "data-group", t.node.key)), V(e, n);
	};
	xi(o, (e) => {
		R(n) || e(s);
	}), V(e, a), O();
}
// ../legend-ui/dist/components/LayerSymbol.svelte
var Wa = /* @__PURE__ */ B("<span class=\"maplibregl-legend-symbol\"></span>"), Ga = /* @__PURE__ */ B("<span class=\"maplibregl-legend-symbol\"><svg class=\"post-icon\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"black\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M21,0H3A3,3,0,0,0,0,3V21a3,3,0,0,0,3,3H21a3,3,0,0,0,3-3V3A3,3,0,0,0,21,0ZM3,2H21a1,1,0,0,1,1,1V15.86L14.18,9.35a5.06,5.06,0,0,0-6.39-.06L2,13.92V3A1,1,0,0,1,3,2ZM21,22H3a1,1,0,0,1-1-1V16.48l7-5.63a3.06,3.06,0,0,1,3.86,0L22,18.47V21A1,1,0,0,1,21,22Z\"></path><path d=\"M18,9a3,3,0,1,0-3-3A3,3,0,0,0,18,9Zm0-4a1,1,0,1,1-1,1A1,1,0,0,1,18,5Z\"></path></svg></span>");
function Ka(e, t) {
	D(t, !0);
	var n = Yr(), r = wn(n), i = (e) => {
		var n = Wa();
		Ii(n, () => (e) => {
			e.replaceChildren(t.symbol.svg);
		}), V(e, n);
	}, a = (e) => {
		V(e, Ga());
	};
	xi(r, (e) => {
		t.symbol.type === "single" ? e(i) : t.symbol.type === "error" && e(a, 1);
	}), V(e, n), O();
}
// ../legend-ui/dist/components/TreeLayer.svelte
var qa = /* @__PURE__ */ B("<button type=\"button\" class=\"maplibregl-legend-style-button\" title=\"Edit style\"></button>"), Ja = /* @__PURE__ */ B("<li class=\"maplibregl-legend-class\"><span class=\"maplibregl-legend-indent\"></span> <span class=\"maplibregl-legend-class-symbol\"></span> <span class=\"maplibregl-legend-class-label\"> </span></li>"), Ya = /* @__PURE__ */ B("<ul class=\"maplibregl-legend-classes\"></ul>"), Xa = /* @__PURE__ */ B("<li class=\"maplibregl-legend-node maplibregl-legend-layer\"><!> <!></li>");
function Za(e, t) {
	D(t, !0);
	let n = /* @__PURE__ */ j(void 0);
	Ln(() => {
		let e = t.model.symbol(t.node.layer.id), r = !0;
		return e.then((e) => {
			r && M(n, e, !0);
		}), () => {
			r = !1;
		};
	});
	var r = Yr(), i = wn(r), a = (e) => {
		var r = Xa(), i = N(r);
		za(i, {
			get model() {
				return t.model;
			},
			get depth() {
				return t.node.depth;
			},
			get title() {
				return t.node.title;
			},
			get toggleLayerIds() {
				return t.node.toggleLayerIds;
			},
			get toggleName() {
				return t.node.layer.id;
			},
			get groupToggle() {
				return t.node.group;
			},
			lead: (e) => {
				var t = Yr(), r = wn(t), i = (e) => {
					Ka(e, { get symbol() {
						return R(n);
					} });
				};
				xi(r, (e) => {
					R(n) && R(n).type !== "classes" && e(i);
				}), V(e, t);
			},
			styleButton: (e) => {
				var n = qa();
				F(() => H(n, "aria-label", `Edit style of ${t.node.title ?? ""}`)), z("click", n, () => t.model.openStyleEditor(t.node.layer.id, t.node.title)), V(e, n);
			},
			$$slots: {
				lead: !0,
				styleButton: !0
			}
		});
		var a = P(i, 2), o = (e) => {
			let r = /* @__PURE__ */ k(() => Math.max(0, ...R(n).classes.map((e) => Number(e.svg.getAttribute("width")) || 0)));
			var i = Ya();
			Oi(i, 21, () => R(n).classes, wi, (e, n) => {
				var i = Ja();
				let a;
				var o = N(i);
				let s;
				var c = P(o, 2);
				let l;
				Ii(c, () => (e) => {
					e.replaceChildren(R(n).svg);
				});
				var u = Tn(P(c, 2), !0);
				E(i), F((e) => {
					a = qi(i, "", a, { "--maplibregl-legend-class-symbol-height": e }), s = qi(o, "", s, { "--maplibregl-legend-tree-levels": t.node.depth + 1 }), l = qi(c, "", l, { "min-width": `${R(r) ?? ""}px` }), ui(u, R(n).label);
				}, [() => `${Number(R(n).svg.getAttribute("height")) || 0}px`]), V(e, i);
			}), E(i), V(e, i);
		};
		xi(a, (e) => {
			R(n)?.type === "classes" && e(o);
		}), E(r), F(() => H(r, "data-layer", t.node.layer.id)), V(e, r);
	};
	xi(i, (e) => {
		R(n)?.type !== "none" && e(a);
	}), V(e, r), O();
}
zr(["click"]);
// ../legend-ui/dist/components/TreeNode.svelte
function Qa(e, t) {
	D(t, !0);
	var n = Yr(), r = wn(n), i = (e) => {
		Ua(e, {
			get model() {
				return t.model;
			},
			get node() {
				return t.node;
			}
		});
	}, a = (e) => {
		Za(e, {
			get model() {
				return t.model;
			},
			get node() {
				return t.node;
			}
		});
	};
	xi(r, (e) => {
		t.node.type === "group" ? e(i) : e(a, -1);
	}), V(e, n), O();
}
// ../legend-ui/dist/components/LegendTree.svelte
var $a = /* @__PURE__ */ B("<ul class=\"maplibregl-legend-tree\"></ul>");
function eo(e, t) {
	D(t, !0);
	var n = $a();
	Oi(n, 21, () => t.model.view, (e) => e.key, (e, n) => {
		Qa(e, {
			get model() {
				return t.model;
			},
			get node() {
				return R(n);
			}
		});
	}), E(n), V(e, n), O();
}
// ../legend-ui/dist/components/OnlyRenderedSwitch.svelte
var to = /* @__PURE__ */ B("<div class=\"maplibregl-legend-onlyRendered\"><input type=\"checkbox\" role=\"switch\" class=\"maplibregl-legend-onlyRendered-checkbox\"/> <label class=\"maplibregl-legend-onlyRendered-label\"> </label></div>");
function no(e, t) {
	D(t, !0);
	var n = to(), r = N(n);
	ua(r);
	var i = P(r, 2), a = Tn(i, !0);
	E(n), F(() => {
		H(r, "id", t.id), fa(r, t.model.onlyRendered), H(i, "for", t.id), ui(a, t.model.options.onlyRenderedLabel || "Only rendered");
	}), z("change", r, (e) => t.model.setOnlyRendered(e.currentTarget.checked)), V(e, n), O();
}
zr(["change"]);
// ../legend-ui/dist/components/LegendPanel.svelte
var ro = /* @__PURE__ */ B("<div class=\"maplibregl-legend-list\"><button type=\"button\" class=\"maplibregl-legend-close-button\" aria-label=\"Close legend\" title=\"Close\"></button> <div class=\"maplibregl-legend-title-label\"> </div> <!> <div class=\"maplibregl-legend-table-wrapper\"><!></div></div>");
function io(e, t) {
	D(t, !0);
	let n = U(t, "open", 3, !0), r = U(t, "idPrefix", 3, "maplibregl-legend"), i = /* @__PURE__ */ j(void 0);
	function a(e) {
		return !!e && !!R(i)?.contains(e);
	}
	var o = { contains: a }, s = ro();
	let c;
	var l = N(s), u = P(l, 2), d = Tn(u, !0), f = P(u, 2);
	no(f, {
		get model() {
			return t.model;
		},
		get id() {
			return `${r() ?? ""}-onlyrendered`;
		}
	});
	var p = P(f, 2);
	return eo(N(p), { get model() {
		return t.model;
	} }), E(p), E(s), Ta(s, (e) => M(i, e), () => R(i)), F(() => {
		c = qi(s, "", c, { display: n() ? "block" : "none" }), ui(d, t.model.options.title || "Legend");
	}), z("click", l, () => t.onclose?.()), V(e, s), O(o);
}
zr(["click"]);
// ../legend-ui/dist/tree/legend-node.js
var ao = class {
	parent;
	get depth() {
		return this.parent ? this.parent.depth + 1 : 0;
	}
	ancestors() {
		return this.parent ? [...this.parent.ancestors(), this.parent] : [];
	}
}, oo = class extends ao {
	layer;
	constructor(e) {
		super(), this.layer = e;
	}
	layers() {
		return [this.layer];
	}
}, so = class extends ao {
	key;
	title;
	auto;
	toggleLayerIds;
	children = [];
	constructor(e, t, n, r) {
		super(), this.key = e, this.title = t, this.auto = n, this.toggleLayerIds = r;
	}
	add(e) {
		e.parent = this, this.children.push(e);
	}
	layers() {
		return this.children.flatMap((e) => e.layers());
	}
}, co = (e) => e.length === 1 ? `group:${e[0]}` : `group:${JSON.stringify(e)}`, lo = (e) => typeof e == "object" && !!e && !Array.isArray(e), uo = class {
	options;
	constructor(e) {
		this.options = e;
	}
	build(e, t) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
		this.resolveGroups(t, n, r, i);
		for (let e of t) for (let t = n.get(e.id); t !== void 0; t = r.get(t)) o.set(t, [...o.get(t) ?? [], e.id]);
		if (this.options.groupBySourceLayer) {
			for (let [t, { title: r, members: s }] of this.sourceLayerGroups(e, n)) if (!(s.length < 2)) {
				for (let e of s) n.set(e.id, t);
				a.add(t), i.set(t, r), o.set(t, s.map((e) => e.id));
			}
		}
		let s = [], c = /* @__PURE__ */ new Map(), l = (e) => {
			let t = c.get(e);
			if (t) return t;
			let n = new so(e, i.get(e) ?? e, a.has(e), o.get(e) ?? []);
			c.set(e, n);
			let u = r.get(e);
			return u === void 0 ? s.push(n) : l(u).add(n), n;
		};
		for (let t of e) {
			let e = new oo(t), r = n.get(t.id);
			r === void 0 ? s.push(e) : l(r).add(e);
		}
		return s;
	}
	resolveGroups(e, t, n, r) {
		let i = new Set(e.map((e) => e.id)), a = /* @__PURE__ */ new Set(), o = (e, s, c) => {
			if (!a.has(e)) {
				a.add(e);
				for (let [a, l] of Object.entries(e)) {
					let e = [...s, a], u = co(e);
					r.set(u, a), c !== void 0 && n.set(u, c);
					let d = Array.isArray(l) ? l : lo(l) ? [l] : [];
					for (let n of d) typeof n == "string" ? i.has(n) && !t.has(n) && t.set(n, u) : lo(n) && o(n, e, u);
				}
				a.delete(e);
			}
		};
		o(this.options.groups ?? {}, []);
	}
	sourceLayerGroups(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let r of e) {
			if (t.has(r.id)) continue;
			let e = "source-layer" in r ? r["source-layer"] : void 0;
			if (!e || !("source" in r)) continue;
			let i = `source-layer:${r.source}/${e}`, a = n.get(i) ?? {
				title: e,
				members: []
			};
			a.members.push(r), n.set(i, a);
		}
		return n;
	}
};
// ../legend-ui/dist/tree/legend-view.js
function fo(e, t, n) {
	let r = (e, t, r, i) => ({
		type: "layer",
		key: `layer:${e.id}`,
		layer: e,
		title: n(e),
		depth: t,
		toggleLayerIds: r,
		group: i
	}), i = (e) => {
		if (e instanceof oo) return t(e.layer) ? r(e.layer, e.depth, [e.layer.id], !1) : void 0;
		if (!(e instanceof so)) return;
		let n = e.layers().filter(t);
		if (n.length === 0) return;
		if (e.auto ? n.length === 1 : e.layers().length === 1) return e.auto ? r(n[0], e.depth, [n[0].id], !1) : r(n[0], e.depth, e.toggleLayerIds, !0);
		let a = e.children.map(i).filter((e) => e !== void 0);
		return {
			type: "group",
			key: e.key,
			title: e.title,
			depth: e.depth,
			toggleLayerIds: e.toggleLayerIds,
			layerIds: n.map((e) => e.id),
			children: a
		};
	};
	return e.map(i).filter((e) => e !== void 0);
}
// ../legend-ui/dist/state/legend-model.svelte.js
var po = class {
	#e = /* @__PURE__ */ j([]);
	get view() {
		return R(this.#e);
	}
	set view(e) {
		M(this.#e, e);
	}
	#t = /* @__PURE__ */ j(!0);
	get onlyRendered() {
		return R(this.#t);
	}
	set onlyRendered(e) {
		M(this.#t, e, !0);
	}
	#n = /* @__PURE__ */ j(pn({}));
	get collapsed() {
		return R(this.#n);
	}
	set collapsed(e) {
		M(this.#n, e, !0);
	}
	#r = /* @__PURE__ */ j(pn({}));
	get visible() {
		return R(this.#r);
	}
	set visible(e) {
		M(this.#r, e, !0);
	}
	#i = /* @__PURE__ */ j(pn({}));
	get noLegend() {
		return R(this.#i);
	}
	set noLegend(e) {
		M(this.#i, e, !0);
	}
	symbols = /* @__PURE__ */ new Map();
	keptHidden = /* @__PURE__ */ new Set();
	source;
	targets;
	options;
	constructor(e, t, n = {}) {
		this.source = e, this.targets = t, this.options = n, this.onlyRendered = n.onlyRendered ?? !0;
	}
	isTarget(e) {
		return !this.targets || Object.keys(this.targets).length === 0 || e in this.targets;
	}
	titleOf(e) {
		return this.targets?.[e.id] ?? e.id;
	}
	refresh() {
		let e = this.source.getLayers();
		(this.options.reverseOrder ?? !0) && (e = [...e].reverse());
		let t = new Set(this.source.getRenderedLayerIds()), n = {};
		for (let r of e) n[r.id] = this.source.isLayerVisible(r.id), t.has(r.id) ? this.keptHidden.delete(r.id) : this.keptHidden.has(r.id) && (t.add(r.id), n[r.id] && this.keptHidden.delete(r.id));
		this.visible = n;
		let r = e.filter((e) => this.isTarget(e.id)), i = fo(new uo(this.options).build(r, e), (e) => !this.onlyRendered || t.has(e.id), (e) => this.titleOf(e));
		this.symbols = /* @__PURE__ */ new Map(), this.noLegend = {};
		let a = (e) => {
			for (let t of e) {
				if (t.type === "group") {
					a(t.children);
					continue;
				}
				n[t.layer.id] || this.keptHidden.add(t.layer.id);
				let e = this.source.createSymbol(t.layer).catch(() => ({ type: "error" }));
				this.symbols.set(t.layer.id, e), e.then((n) => {
					n.type === "none" && this.symbols.get(t.layer.id) === e && (this.noLegend = {
						...this.noLegend,
						[t.layer.id]: !0
					});
				});
			}
		};
		a(i), this.view = i;
	}
	setOnlyRendered(e) {
		this.onlyRendered = e, this.refresh();
	}
	symbol(e) {
		return this.symbols.get(e) ?? Promise.resolve({ type: "none" });
	}
	hasNoLegend(e) {
		return this.noLegend[e] === !0;
	}
	isCollapsed(e) {
		return this.collapsed[e] ?? this.options.collapseGroups ?? !1;
	}
	setCollapsed(e, t) {
		this.collapsed = {
			...this.collapsed,
			[e]: t
		};
	}
	toggleState(e) {
		let t = e.filter((e) => this.visible[e] ?? !0).length;
		return t > 0 && t === e.length ? "visible" : t > 0 ? "partial" : "hidden";
	}
	setLayersVisibility(e, t) {
		this.source.setLayersVisibility(e, t);
		let n = this.listedLayerIds(), r = { ...this.visible };
		for (let i of e) r[i] = t, !t && n.has(i) && this.keptHidden.add(i);
		this.visible = r;
	}
	listedLayerIds() {
		let e = /* @__PURE__ */ new Set(), t = (n) => {
			for (let r of n) r.type === "group" ? t(r.children) : e.add(r.layer.id);
		};
		return t(this.view), e;
	}
	openStyleEditor(e, t) {
		this.source.openStyleEditor?.(e, t);
	}
}, mo = 0, ho = class {
	#e;
	get props() {
		return R(this.#e);
	}
	set props(e) {
		M(this.#e, e, !0);
	}
	model;
	component;
	constructor(e) {
		this.model = new po(e.source, e.targets, e.options), this.#e = /* @__PURE__ */ j(pn({
			model: this.model,
			open: e.open ?? !0,
			onclose: () => {
				this.setOpen(!1), e.onClose?.();
			},
			idPrefix: `maplibregl-legend-${++mo}`
		})), this.component = di(io, {
			target: e.target,
			props: this.props
		});
	}
	get isOpen() {
		return this.props.open;
	}
	setOpen(e) {
		this.props.open = e;
	}
	refresh() {
		this.model.refresh();
	}
	contains(e) {
		return this.component?.contains(e) ?? !1;
	}
	destroy() {
		this.component && hi(this.component), this.component = void 0;
	}
}, go = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, _o = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim();
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/utils/buildLucideIconNode.js
function vo(e) {
	return e != null;
}
function yo(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? go.width, a = e.size ?? e.height ?? go.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? _o(...c) : _o("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? go["stroke-width"]) * Number(e.size ?? e.width ?? go.width) / Number(t.size ?? t.width ?? go.width) : t.strokeWidth ?? go["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(go).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && vo(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && vo(t.width) && { [r("width")]: t.width },
			..."height" in t && vo(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/utils/hasA11yProp.js
var bo = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, xo = Symbol("lucide-context"), So = () => it(xo), Co = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"color",
	"size",
	"width",
	"height",
	"strokeWidth",
	"absoluteStrokeWidth",
	"nonScalingStroke",
	"iconNode",
	"icon",
	"class",
	"children"
]), wo = /* @__PURE__ */ Jr("<svg><!><!></svg>");
function To(e, t) {
	D(t, !0);
	let n = So() ?? {}, r = U(t, "color", 19, () => n.color ?? "currentColor"), i = U(t, "size", 19, () => n.size ?? 24), a = U(t, "width", 19, i), o = U(t, "height", 19, i), s = U(t, "strokeWidth", 19, () => n.strokeWidth ?? 2), c = U(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1), l = U(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1), u = U(t, "iconNode", 19, () => []), d = U(t, "icon", 19, () => ({
		node: u(),
		aliases: [],
		size: 24
	})), f = /* @__PURE__ */ Ma(t, Co), p = /* @__PURE__ */ k(() => !!t.children || bo(f)), m = /* @__PURE__ */ k(() => yo(d(), {
		color: r(),
		width: a(),
		height: o(),
		strokeWidth: s(),
		absoluteStrokeWidth: c(),
		nonScalingStroke: l(),
		className: _o("lucide-icon", n.class),
		hasA11yProp: R(p),
		attributes: f
	})), h = /* @__PURE__ */ k(() => b(R(m), 3)), _ = /* @__PURE__ */ k(() => R(h)[1]), v = /* @__PURE__ */ k(() => y(R(h)[2], () => [], !0)), ee = /* @__PURE__ */ k(() => ({
		...R(_),
		class: [...R(_).class.split(" "), t.class]
	}));
	var x = wo();
	ma(x, () => ({ ...R(ee) }));
	var te = N(x);
	Oi(te, 17, () => R(v), wi, (e, t) => {
		var n = /* @__PURE__ */ k(() => b(R(t), 2));
		let r = () => R(n)[0], i = () => R(n)[1];
		var a = Yr();
		Fi(wn(a), r, !0, (e, t) => {
			ma(e, () => ({ ...i() }));
		}), V(e, a);
	}), _i(P(te), () => t.children ?? g), E(x), V(e, x), O();
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/check.svelte
var Eo = {
	name: "check",
	size: 24,
	node: [["path", { d: "M20 6 9 17l-5-5" }]]
};
Eo.node;
var Do = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Oo(e, t) {
	let n = /* @__PURE__ */ Ma(t, Do);
	To(e, Pa(() => n, { get icon() {
		return Eo;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/circle-question-mark.svelte
var ko = {
	name: "circle-question-mark",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}],
		["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
		["path", { d: "M12 17h.01" }]
	],
	aliases: ["help-circle", "circle-help"]
};
ko.node;
var Ao = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function jo(e, t) {
	let n = /* @__PURE__ */ Ma(t, Ao);
	To(e, Pa(() => n, { get icon() {
		return ko;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/code.svelte
var Mo = {
	name: "code",
	size: 24,
	node: [["path", { d: "m16 18 6-6-6-6" }], ["path", { d: "m8 6-6 6 6 6" }]]
};
Mo.node;
var No = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Po(e, t) {
	let n = /* @__PURE__ */ Ma(t, No);
	To(e, Pa(() => n, { get icon() {
		return Mo;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/copy.svelte
var Fo = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2"
	}], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]
};
Fo.node;
var Io = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Lo(e, t) {
	let n = /* @__PURE__ */ Ma(t, Io);
	To(e, Pa(() => n, { get icon() {
		return Fo;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/palette.svelte
var Ro = {
	name: "palette",
	size: 24,
	node: [
		["path", { d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" }],
		["circle", {
			cx: "13.5",
			cy: "6.5",
			r: ".5",
			fill: "currentColor"
		}],
		["circle", {
			cx: "17.5",
			cy: "10.5",
			r: ".5",
			fill: "currentColor"
		}],
		["circle", {
			cx: "6.5",
			cy: "12.5",
			r: ".5",
			fill: "currentColor"
		}],
		["circle", {
			cx: "8.5",
			cy: "7.5",
			r: ".5",
			fill: "currentColor"
		}]
	]
};
Ro.node;
var zo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Bo(e, t) {
	let n = /* @__PURE__ */ Ma(t, zo);
	To(e, Pa(() => n, { get icon() {
		return Ro;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/rotate-ccw.svelte
var Vo = {
	name: "rotate-ccw",
	size: 24,
	node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]
};
Vo.node;
var Ho = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Uo(e, t) {
	let n = /* @__PURE__ */ Ma(t, Ho);
	To(e, Pa(() => n, { get icon() {
		return Vo;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/sliders-horizontal.svelte
var Wo = {
	name: "sliders-horizontal",
	size: 24,
	node: [
		["path", { d: "M10 5H3" }],
		["path", { d: "M12 19H3" }],
		["path", { d: "M14 3v4" }],
		["path", { d: "M16 17v4" }],
		["path", { d: "M21 12h-9" }],
		["path", { d: "M21 19h-5" }],
		["path", { d: "M21 5h-7" }],
		["path", { d: "M8 10v4" }],
		["path", { d: "M8 12H3" }]
	]
};
Wo.node;
var Go = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Ko(e, t) {
	let n = /* @__PURE__ */ Ma(t, Go);
	To(e, Pa(() => n, { get icon() {
		return Wo;
	} }));
}
// ../../node_modules/.pnpm/@lucide+svelte@1.66.0_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/@lucide/svelte/dist/icons/x.svelte
var qo = {
	name: "x",
	size: 24,
	node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]
};
qo.node;
var Jo = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function Yo(e, t) {
	let n = /* @__PURE__ */ Ma(t, Jo);
	To(e, Pa(() => n, { get icon() {
		return qo;
	} }));
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/reference/v8.mjs
var Xo = {
	$version: 8,
	$root: {
		version: {
			required: !0,
			type: "enum",
			values: [8]
		},
		name: { type: "string" },
		metadata: { type: "*" },
		center: {
			type: "array",
			value: "number",
			length: 2
		},
		centerAltitude: { type: "number" },
		zoom: { type: "number" },
		bearing: {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees"
		},
		pitch: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		roll: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		state: {
			type: "state",
			default: {}
		},
		light: { type: "light" },
		sky: { type: "sky" },
		projection: { type: "projection" },
		terrain: { type: "terrain" },
		sources: {
			required: !0,
			type: "sources"
		},
		sprite: { type: "sprite" },
		glyphs: { type: "string" },
		"font-faces": { type: "fontFaces" },
		transition: { type: "transition" },
		layers: {
			required: !0,
			type: "array",
			value: "layer"
		}
	},
	sources: { "*": { type: "source" } },
	source: [
		"source_vector",
		"source_raster",
		"source_raster_dem",
		"source_geojson",
		"source_video",
		"source_image"
	],
	source_vector: {
		type: {
			required: !0,
			type: "enum",
			values: { vector: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		attribution: { type: "string" },
		promoteId: { type: "promoteId" },
		volatile: {
			type: "boolean",
			default: !1
		},
		encoding: {
			type: "enum",
			values: {
				mvt: {},
				mlt: {}
			},
			default: "mvt"
		},
		"*": { type: "*" }
	},
	source_raster: {
		type: {
			required: !0,
			type: "enum",
			values: { raster: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		attribution: { type: "string" },
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_raster_dem: {
		type: {
			required: !0,
			type: "enum",
			values: { "raster-dem": {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		attribution: { type: "string" },
		encoding: {
			type: "enum",
			values: {
				terrarium: {},
				mapbox: {},
				custom: {}
			},
			default: "mapbox"
		},
		redFactor: {
			type: "number",
			default: 1
		},
		blueFactor: {
			type: "number",
			default: 1
		},
		greenFactor: {
			type: "number",
			default: 1
		},
		baseShift: {
			type: "number",
			default: 0
		},
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_geojson: {
		type: {
			required: !0,
			type: "enum",
			values: { geojson: {} }
		},
		data: {
			required: !0,
			type: "*"
		},
		maxzoom: {
			type: "number",
			default: 18
		},
		attribution: { type: "string" },
		buffer: {
			type: "number",
			default: 128,
			maximum: 512,
			minimum: 0
		},
		filter: { type: "filter" },
		tolerance: {
			type: "number",
			default: .375
		},
		cluster: {
			type: "boolean",
			default: !1
		},
		clusterRadius: {
			type: "number",
			default: 50,
			minimum: 0
		},
		clusterMaxZoom: { type: "number" },
		clusterMinPoints: { type: "number" },
		clusterProperties: { type: "*" },
		lineMetrics: {
			type: "boolean",
			default: !1
		},
		generateId: {
			type: "boolean",
			default: !1
		},
		promoteId: { type: "promoteId" }
	},
	source_video: {
		type: {
			required: !0,
			type: "enum",
			values: { video: {} }
		},
		urls: {
			required: !0,
			type: "array",
			value: "string"
		},
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	source_image: {
		type: {
			required: !0,
			type: "enum",
			values: { image: {} }
		},
		url: { type: "string" },
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	layer: {
		id: {
			type: "string",
			required: !0
		},
		type: {
			type: "enum",
			values: {
				fill: {},
				line: {},
				symbol: {},
				circle: {},
				heatmap: {},
				"fill-extrusion": {},
				raster: {},
				hillshade: {},
				"color-relief": {},
				background: {}
			},
			required: !0
		},
		metadata: { type: "*" },
		source: { type: "string" },
		"source-layer": { type: "string" },
		minzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		maxzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		filter: { type: "filter" },
		layout: { type: "layout" },
		paint: { type: "paint" }
	},
	layout: [
		"layout_fill",
		"layout_line",
		"layout_circle",
		"layout_heatmap",
		"layout_fill-extrusion",
		"layout_symbol",
		"layout_raster",
		"layout_hillshade",
		"layout_color-relief",
		"layout_background"
	],
	layout_background: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_fill: {
		"fill-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_circle: {
		"circle-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_heatmap: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_fill-extrusion": {
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-rounded-corner-distance": {
			type: "number",
			default: 0,
			minimum: 0,
			units: "meters",
			"property-type": "constant"
		}
	},
	layout_line: {
		"line-cap": {
			type: "enum",
			values: {
				butt: {},
				round: {},
				square: {}
			},
			default: "butt",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-join": {
			type: "enum",
			values: {
				bevel: {},
				round: {},
				miter: {}
			},
			default: "miter",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-miter-limit": {
			type: "number",
			default: 2,
			requires: [{ "line-join": "miter" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-round-limit": {
			type: "number",
			default: 1.05,
			requires: [{ "line-join": "round" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_symbol: {
		"symbol-placement": {
			type: "enum",
			values: {
				point: {},
				line: {},
				"line-center": {}
			},
			default: "point",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-spacing": {
			type: "number",
			default: 250,
			minimum: 1,
			units: "pixels",
			requires: [{ "symbol-placement": "line" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-avoid-edges": {
			type: "boolean",
			default: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-z-order": {
			type: "enum",
			values: {
				auto: {},
				"viewport-y": {},
				source: {}
			},
			default: "auto",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", { "!": "icon-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-optional": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-size": {
			type: "number",
			default: 1,
			minimum: 0,
			units: "factor of the original icon size",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-text-fit": {
			type: "enum",
			values: {
				none: {},
				width: {},
				height: {},
				both: {}
			},
			default: "none",
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-text-fit-padding": {
			type: "array",
			value: "number",
			length: 4,
			default: [
				0,
				0,
				0,
				0
			],
			units: "pixels",
			requires: [
				"icon-image",
				"text-field",
				{ "icon-text-fit": [
					"both",
					"width",
					"height"
				] }
			],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-image": {
			type: "resolvedImage",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-padding": {
			type: "padding",
			default: [2],
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-keep-upright": {
			type: "boolean",
			default: !1,
			requires: [
				"icon-image",
				{ "icon-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-offset": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				"viewport-glyph": {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-field": {
			type: "formatted",
			default: "",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-font": {
			type: "array",
			value: "string",
			default: ["Open Sans Regular", "Arial Unicode MS Regular"],
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-size": {
			type: "number",
			default: 16,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-width": {
			type: "number",
			default: 10,
			minimum: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-line-height": {
			type: "number",
			default: 1.2,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-letter-spacing": {
			type: "number",
			default: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-justify": {
			type: "enum",
			values: {
				auto: {},
				left: {},
				center: {},
				right: {}
			},
			default: "center",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-radial-offset": {
			type: "number",
			units: "ems",
			default: 0,
			requires: ["text-field"],
			"property-type": "data-driven",
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			}
		},
		"text-variable-anchor": {
			type: "array",
			value: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-variable-anchor-offset": {
			type: "variableAnchorOffsetCollection",
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["text-field", { "!": "text-variable-anchor" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-angle": {
			type: "number",
			default: 45,
			units: "degrees",
			requires: ["text-field", { "symbol-placement": ["line", "line-center"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-writing-mode": {
			type: "array",
			value: "enum",
			values: {
				horizontal: {},
				vertical: {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-padding": {
			type: "number",
			default: 2,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-keep-upright": {
			type: "boolean",
			default: !0,
			requires: [
				"text-field",
				{ "text-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-transform": {
			type: "enum",
			values: {
				none: {},
				uppercase: {},
				lowercase: {}
			},
			default: "none",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-offset": {
			type: "array",
			value: "number",
			units: "ems",
			length: 2,
			default: [0, 0],
			requires: ["text-field", { "!": "text-radial-offset" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["text-field", { "!": "text-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-optional": {
			type: "boolean",
			default: !1,
			requires: ["text-field", "icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-height-offset": {
			type: "number",
			default: 0,
			units: "meters",
			requires: [{ "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-height-anchor": {
			type: "enum",
			values: {
				ground: {},
				absolute: {}
			},
			default: "ground",
			requires: ["symbol-height-offset"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_raster: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_hillshade: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_color-relief": { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	filter: {
		type: "boolean",
		expression: {
			interpolated: !1,
			parameters: ["zoom", "feature"]
		},
		"property-type": "data-driven"
	},
	filter_operator: {
		type: "enum",
		values: {
			"==": {},
			"!=": {},
			">": {},
			">=": {},
			"<": {},
			"<=": {},
			in: {},
			"!in": {},
			all: {},
			any: {},
			none: {},
			has: {},
			"!has": {}
		}
	},
	geometry_type: {
		type: "enum",
		values: {
			Point: {},
			LineString: {},
			Polygon: {}
		}
	},
	function: {
		expression: { type: "expression" },
		stops: {
			type: "array",
			value: "function_stop"
		},
		base: {
			type: "number",
			default: 1,
			minimum: 0
		},
		property: {
			type: "string",
			default: "$zoom"
		},
		type: {
			type: "enum",
			values: {
				identity: {},
				exponential: {},
				interval: {},
				categorical: {}
			},
			default: "exponential"
		},
		colorSpace: {
			type: "enum",
			values: {
				rgb: {},
				lab: {},
				hcl: {}
			},
			default: "rgb"
		},
		default: {
			type: "*",
			required: !1
		}
	},
	function_stop: {
		type: "array",
		minimum: 0,
		maximum: 24,
		value: ["number", "color"],
		length: 2
	},
	expression: {
		type: "array",
		value: "expression_name",
		minimum: 1
	},
	light: {
		anchor: {
			type: "enum",
			default: "viewport",
			values: {
				map: {},
				viewport: {}
			},
			"property-type": "data-constant",
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			}
		},
		position: {
			type: "array",
			default: [
				1.15,
				210,
				30
			],
			length: 3,
			value: "number",
			"property-type": "data-constant",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			}
		},
		color: {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		intensity: {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	sky: {
		"sky-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#88C6FC",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-ground-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-fog-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"sky-horizon-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"atmosphere-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	terrain: {
		source: {
			type: "string",
			required: !0
		},
		exaggeration: {
			type: "number",
			minimum: 0,
			default: 1
		}
	},
	projection: { type: {
		type: "projectionDefinition",
		default: "mercator",
		"property-type": "data-constant",
		transition: !1,
		expression: {
			interpolated: !0,
			parameters: ["zoom"]
		}
	} },
	paint: [
		"paint_fill",
		"paint_line",
		"paint_circle",
		"paint_heatmap",
		"paint_fill-extrusion",
		"paint_symbol",
		"paint_raster",
		"paint_hillshade",
		"paint_color-relief",
		"paint_background"
	],
	paint_fill: {
		"fill-antialias": {
			type: "boolean",
			default: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-layer-blend": {
			type: "enum",
			values: {
				normal: {},
				multiply: {},
				color: {},
				luminosity: {},
				"plus-lighter": {},
				screen: {},
				overlay: {}
			},
			default: "normal",
			"property-type": "constant",
			transition: !1
		},
		"fill-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-outline-color": {
			type: "color",
			transition: !0,
			requires: [{ "!": "fill-pattern" }, { "fill-antialias": !0 }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		}
	},
	"paint_fill-extrusion": {
		"fill-extrusion-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "fill-extrusion-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state",
					"elevation"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-extrusion-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"fill-extrusion-height": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-base": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			requires: ["fill-extrusion-height"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-vertical-gradient": {
			type: "boolean",
			default: !0,
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_line: {
		"line-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"line-layer-blend": {
			type: "enum",
			values: {
				normal: {},
				multiply: {},
				color: {},
				luminosity: {},
				"plus-lighter": {},
				screen: {},
				overlay: {}
			},
			default: "normal",
			"property-type": "constant",
			transition: !1
		},
		"line-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["line-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-width": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-gap-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-offset": {
			type: "number",
			default: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-dasharray": {
			type: "array",
			value: "number",
			minimum: 0,
			transition: !0,
			units: "line widths",
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-gradient": {
			type: "color",
			transition: !1,
			requires: [
				{ "!": "line-dasharray" },
				{ "!": "line-pattern" },
				{
					source: "geojson",
					has: { lineMetrics: !0 }
				}
			],
			expression: {
				interpolated: !0,
				parameters: ["line-progress"]
			},
			"property-type": "color-ramp"
		}
	},
	paint_circle: {
		"circle-radius": {
			type: "number",
			default: 5,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-blur": {
			type: "number",
			default: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["circle-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-scale": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-stroke-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		}
	},
	paint_heatmap: {
		"heatmap-radius": {
			type: "number",
			default: 30,
			minimum: 1,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-weight": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-intensity": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"heatmap-color": {
			type: "color",
			default: [
				"interpolate",
				["linear"],
				["heatmap-density"],
				0,
				"rgba(0, 0, 255, 0)",
				.1,
				"royalblue",
				.3,
				"cyan",
				.5,
				"lime",
				.7,
				"yellow",
				1,
				"red"
			],
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["heatmap-density"]
			},
			"property-type": "color-ramp"
		},
		"heatmap-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_symbol: {
		"icon-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["icon-image", "icon-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			overridable: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["text-field", "text-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_raster: {
		"raster-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-hue-rotate": {
			type: "number",
			default: 0,
			period: 360,
			transition: !0,
			units: "degrees",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-min": {
			type: "number",
			default: 0,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-max": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-saturation": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-contrast": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-resampling": {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-fade-duration": {
			type: "number",
			default: 300,
			minimum: 0,
			transition: !1,
			units: "milliseconds",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_hillshade: {
		"hillshade-illumination-direction": {
			type: "numberArray",
			default: 335,
			minimum: 0,
			maximum: 359,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-altitude": {
			type: "numberArray",
			default: 45,
			minimum: 0,
			maximum: 90,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-exaggeration": {
			type: "number",
			default: .5,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-shadow-color": {
			type: "colorArray",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-highlight-color": {
			type: "colorArray",
			default: "#FFFFFF",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-accent-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-method": {
			type: "enum",
			values: {
				standard: {},
				basic: {},
				combined: {},
				igor: {},
				multidirectional: {}
			},
			default: "standard",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	"paint_color-relief": {
		"color-relief-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"color-relief-color": {
			type: "color",
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["elevation"]
			},
			"property-type": "color-ramp"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_background: {
		"background-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "background-pattern" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"background-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "cross-faded"
		},
		"background-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	transition: {
		duration: {
			type: "number",
			default: 300,
			minimum: 0,
			units: "milliseconds"
		},
		delay: {
			type: "number",
			default: 0,
			minimum: 0,
			units: "milliseconds"
		}
	},
	"property-type": {
		"data-driven": { type: "property-type" },
		"cross-faded": { type: "property-type" },
		"cross-faded-data-driven": { type: "property-type" },
		"color-ramp": { type: "property-type" },
		"data-constant": { type: "property-type" },
		constant: { type: "property-type" }
	},
	promoteId: { "*": { type: "string" } },
	interpolation: {
		type: "array",
		value: "interpolation_name",
		minimum: 1
	},
	interpolation_name: {
		type: "enum",
		values: {
			linear: { syntax: {
				overloads: [{
					parameters: [],
					"output-type": "interpolation"
				}],
				parameters: []
			} },
			exponential: { syntax: {
				overloads: [{
					parameters: ["base"],
					"output-type": "interpolation"
				}],
				parameters: [{
					name: "base",
					type: "number literal"
				}]
			} },
			"cubic-bezier": { syntax: {
				overloads: [{
					parameters: [
						"x1",
						"y1",
						"x2",
						"y2"
					],
					"output-type": "interpolation"
				}],
				parameters: [
					{
						name: "x1",
						type: "number literal"
					},
					{
						name: "y1",
						type: "number literal"
					},
					{
						name: "x2",
						type: "number literal"
					},
					{
						name: "y2",
						type: "number literal"
					}
				]
			} }
		}
	}
}, Zo = Xo, W = class {
	constructor(e, t, n, r, i = "error") {
		this.message = (e ? `${e}: ` : "") + n, r && (this.identifier = r), this.severity = i, t != null && t.__line__ && (this.line = t.__line__);
	}
}, Qo = { kind: "null" }, G = { kind: "number" }, K = { kind: "string" }, q = { kind: "boolean" }, $o = { kind: "color" }, es = { kind: "projectionDefinition" }, ts = { kind: "object" }, J = { kind: "value" }, ns = { kind: "error" }, rs = { kind: "collator" }, is = { kind: "formatted" }, as = { kind: "padding" }, os = { kind: "colorArray" }, ss = { kind: "numberArray" }, cs = { kind: "resolvedImage" }, ls = { kind: "variableAnchorOffsetCollection" };
function us(e, t) {
	return {
		kind: "array",
		itemType: e,
		N: t
	};
}
function ds(e) {
	if (e.kind === "array") {
		let t = ds(e.itemType);
		return typeof e.N == "number" ? `array<${t}, ${e.N}>` : e.itemType.kind === "value" ? "array" : `array<${t}>`;
	}
	return e.kind;
}
var fs = [
	Qo,
	G,
	K,
	q,
	$o,
	es,
	is,
	ts,
	us(J),
	as,
	ss,
	os,
	cs,
	ls
];
function ps(e, t) {
	if (t.kind === "error") return null;
	if (e.kind === "array") {
		if (t.kind === "array" && (t.N === 0 && t.itemType.kind === "value" || !ps(e.itemType, t.itemType)) && (typeof e.N != "number" || e.N === t.N)) return null;
	} else if (e.kind === t.kind) return null;
	else if (e.kind === "value") {
		for (let e of fs) if (!ps(e, t)) return null;
	}
	return `Expected ${ds(e)} but found ${ds(t)} instead.`;
}
function ms(e, t) {
	return t.some((t) => t.kind === e.kind);
}
function hs(e, t) {
	return t.some((t) => t === "null" ? e === null : t === "array" ? Array.isArray(e) : t === "object" ? e && !Array.isArray(e) && typeof e == "object" : t === typeof e);
}
function gs(e, t) {
	return e.kind === "array" && t.kind === "array" ? e.itemType.kind === t.itemType.kind && typeof e.N == "number" : e.kind === t.kind;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/types/color_spaces.mjs
var _s = .96422, vs = 1, ys = .82521, bs = 4 / 29, xs = 6 / 29, Ss = 3 * xs * xs, Cs = xs * xs * xs, ws = Math.PI / 180, Ts = 180 / Math.PI;
function Es(e) {
	return e %= 360, e < 0 && (e += 360), e;
}
function Ds([e, t, n, r]) {
	e = Os(e), t = Os(t), n = Os(n);
	let i, a, o = ks((.2225045 * e + .7168786 * t + .0606169 * n) / vs);
	e === t && t === n ? i = a = o : (i = ks((.4360747 * e + .3850649 * t + .1430804 * n) / _s), a = ks((.0139322 * e + .0971045 * t + .7141733 * n) / ys));
	let s = 116 * o - 16;
	return [
		s < 0 ? 0 : s,
		500 * (i - o),
		200 * (o - a),
		r
	];
}
function Os(e) {
	return e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function ks(e) {
	return e > Cs ? e ** (1 / 3) : e / Ss + bs;
}
function As([e, t, n, r]) {
	let i = (e + 16) / 116, a = isNaN(t) ? i : i + t / 500, o = isNaN(n) ? i : i - n / 200;
	return i = vs * Ms(i), a = _s * Ms(a), o = ys * Ms(o), [
		js(3.1338561 * a - 1.6168667 * i - .4906146 * o),
		js(-.9787684 * a + 1.9161415 * i + .033454 * o),
		js(.0719453 * a - .2289914 * i + 1.4052427 * o),
		r
	];
}
function js(e) {
	return e = e <= .00304 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055, e < 0 ? 0 : e > 1 ? 1 : e;
}
function Ms(e) {
	return e > xs ? e * e * e : Ss * (e - bs);
}
function Ns(e) {
	let [t, n, r, i] = Ds(e), a = Math.sqrt(n * n + r * r);
	return [
		Math.round(a * 1e4) ? Es(Math.atan2(r, n) * Ts) : NaN,
		a,
		t,
		i
	];
}
function Ps([e, t, n, r]) {
	return e = isNaN(e) ? 0 : e * ws, As([
		n,
		Math.cos(e) * t,
		Math.sin(e) * t,
		r
	]);
}
function Fs([e, t, n, r]) {
	e = Es(e), t /= 100, n /= 100;
	function i(r) {
		let i = (r + e / 30) % 12, a = t * Math.min(n, 1 - n);
		return n - a * Math.max(-1, Math.min(i - 3, 9 - i, 1));
	}
	return [
		i(0),
		i(8),
		i(4),
		r
	];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/get_own.mjs
var Is = Object.hasOwn || function(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
};
function Ls(e, t) {
	return Is(e, t) ? e[t] : void 0;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/types/parse_css_color.mjs
function Rs(e) {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t = Ls(Us, e);
	if (t) {
		let [e, n, r] = t;
		return [
			e / 255,
			n / 255,
			r / 255,
			1
		];
	}
	if (e.startsWith("#") && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e)) {
		let t = e.length < 6 ? 1 : 2, n = 1;
		return [
			zs(e.slice(n, n += t)),
			zs(e.slice(n, n += t)),
			zs(e.slice(n, n += t)),
			zs(e.slice(n, n + t) || "ff")
		];
	}
	if (e.startsWith("rgb")) {
		let t = e.match(/^rgba?\(\s*([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
		if (t) {
			let [e, n, r, i, a, o, s, c, l, u, d, f] = t, p = [
				i || " ",
				s || " ",
				u
			].join("");
			if (p === "  " || p === "  /" || p === ",," || p === ",,,") {
				let e = [
					r,
					o,
					l
				].join(""), t = e === "%%%" ? 100 : e === "" ? 255 : 0;
				if (t) {
					let e = [
						Vs(+n / t, 0, 1),
						Vs(+a / t, 0, 1),
						Vs(+c / t, 0, 1),
						d ? Bs(+d, f) : 1
					];
					if (Hs(e)) return e;
				}
			}
			return;
		}
	}
	let n = e.match(/^hsla?\(\s*([\de.+-]+)(?:deg)?(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
	if (n) {
		let [e, t, r, i, a, o, s, c, l] = n, u = [
			r || " ",
			a || " ",
			s
		].join("");
		if (u === "  " || u === "  /" || u === ",," || u === ",,,") {
			let e = [
				+t,
				Vs(+i, 0, 100),
				Vs(+o, 0, 100),
				c ? Bs(+c, l) : 1
			];
			if (Hs(e)) return Fs(e);
		}
	}
}
function zs(e) {
	return parseInt(e.padEnd(2, e), 16) / 255;
}
function Bs(e, t) {
	return Vs(t ? e / 100 : e, 0, 1);
}
function Vs(e, t, n) {
	return Math.min(Math.max(t, e), n);
}
function Hs(e) {
	return !e.some(Number.isNaN);
}
var Us = {
	aliceblue: [
		240,
		248,
		255
	],
	antiquewhite: [
		250,
		235,
		215
	],
	aqua: [
		0,
		255,
		255
	],
	aquamarine: [
		127,
		255,
		212
	],
	azure: [
		240,
		255,
		255
	],
	beige: [
		245,
		245,
		220
	],
	bisque: [
		255,
		228,
		196
	],
	black: [
		0,
		0,
		0
	],
	blanchedalmond: [
		255,
		235,
		205
	],
	blue: [
		0,
		0,
		255
	],
	blueviolet: [
		138,
		43,
		226
	],
	brown: [
		165,
		42,
		42
	],
	burlywood: [
		222,
		184,
		135
	],
	cadetblue: [
		95,
		158,
		160
	],
	chartreuse: [
		127,
		255,
		0
	],
	chocolate: [
		210,
		105,
		30
	],
	coral: [
		255,
		127,
		80
	],
	cornflowerblue: [
		100,
		149,
		237
	],
	cornsilk: [
		255,
		248,
		220
	],
	crimson: [
		220,
		20,
		60
	],
	cyan: [
		0,
		255,
		255
	],
	darkblue: [
		0,
		0,
		139
	],
	darkcyan: [
		0,
		139,
		139
	],
	darkgoldenrod: [
		184,
		134,
		11
	],
	darkgray: [
		169,
		169,
		169
	],
	darkgreen: [
		0,
		100,
		0
	],
	darkgrey: [
		169,
		169,
		169
	],
	darkkhaki: [
		189,
		183,
		107
	],
	darkmagenta: [
		139,
		0,
		139
	],
	darkolivegreen: [
		85,
		107,
		47
	],
	darkorange: [
		255,
		140,
		0
	],
	darkorchid: [
		153,
		50,
		204
	],
	darkred: [
		139,
		0,
		0
	],
	darksalmon: [
		233,
		150,
		122
	],
	darkseagreen: [
		143,
		188,
		143
	],
	darkslateblue: [
		72,
		61,
		139
	],
	darkslategray: [
		47,
		79,
		79
	],
	darkslategrey: [
		47,
		79,
		79
	],
	darkturquoise: [
		0,
		206,
		209
	],
	darkviolet: [
		148,
		0,
		211
	],
	deeppink: [
		255,
		20,
		147
	],
	deepskyblue: [
		0,
		191,
		255
	],
	dimgray: [
		105,
		105,
		105
	],
	dimgrey: [
		105,
		105,
		105
	],
	dodgerblue: [
		30,
		144,
		255
	],
	firebrick: [
		178,
		34,
		34
	],
	floralwhite: [
		255,
		250,
		240
	],
	forestgreen: [
		34,
		139,
		34
	],
	fuchsia: [
		255,
		0,
		255
	],
	gainsboro: [
		220,
		220,
		220
	],
	ghostwhite: [
		248,
		248,
		255
	],
	gold: [
		255,
		215,
		0
	],
	goldenrod: [
		218,
		165,
		32
	],
	gray: [
		128,
		128,
		128
	],
	green: [
		0,
		128,
		0
	],
	greenyellow: [
		173,
		255,
		47
	],
	grey: [
		128,
		128,
		128
	],
	honeydew: [
		240,
		255,
		240
	],
	hotpink: [
		255,
		105,
		180
	],
	indianred: [
		205,
		92,
		92
	],
	indigo: [
		75,
		0,
		130
	],
	ivory: [
		255,
		255,
		240
	],
	khaki: [
		240,
		230,
		140
	],
	lavender: [
		230,
		230,
		250
	],
	lavenderblush: [
		255,
		240,
		245
	],
	lawngreen: [
		124,
		252,
		0
	],
	lemonchiffon: [
		255,
		250,
		205
	],
	lightblue: [
		173,
		216,
		230
	],
	lightcoral: [
		240,
		128,
		128
	],
	lightcyan: [
		224,
		255,
		255
	],
	lightgoldenrodyellow: [
		250,
		250,
		210
	],
	lightgray: [
		211,
		211,
		211
	],
	lightgreen: [
		144,
		238,
		144
	],
	lightgrey: [
		211,
		211,
		211
	],
	lightpink: [
		255,
		182,
		193
	],
	lightsalmon: [
		255,
		160,
		122
	],
	lightseagreen: [
		32,
		178,
		170
	],
	lightskyblue: [
		135,
		206,
		250
	],
	lightslategray: [
		119,
		136,
		153
	],
	lightslategrey: [
		119,
		136,
		153
	],
	lightsteelblue: [
		176,
		196,
		222
	],
	lightyellow: [
		255,
		255,
		224
	],
	lime: [
		0,
		255,
		0
	],
	limegreen: [
		50,
		205,
		50
	],
	linen: [
		250,
		240,
		230
	],
	magenta: [
		255,
		0,
		255
	],
	maroon: [
		128,
		0,
		0
	],
	mediumaquamarine: [
		102,
		205,
		170
	],
	mediumblue: [
		0,
		0,
		205
	],
	mediumorchid: [
		186,
		85,
		211
	],
	mediumpurple: [
		147,
		112,
		219
	],
	mediumseagreen: [
		60,
		179,
		113
	],
	mediumslateblue: [
		123,
		104,
		238
	],
	mediumspringgreen: [
		0,
		250,
		154
	],
	mediumturquoise: [
		72,
		209,
		204
	],
	mediumvioletred: [
		199,
		21,
		133
	],
	midnightblue: [
		25,
		25,
		112
	],
	mintcream: [
		245,
		255,
		250
	],
	mistyrose: [
		255,
		228,
		225
	],
	moccasin: [
		255,
		228,
		181
	],
	navajowhite: [
		255,
		222,
		173
	],
	navy: [
		0,
		0,
		128
	],
	oldlace: [
		253,
		245,
		230
	],
	olive: [
		128,
		128,
		0
	],
	olivedrab: [
		107,
		142,
		35
	],
	orange: [
		255,
		165,
		0
	],
	orangered: [
		255,
		69,
		0
	],
	orchid: [
		218,
		112,
		214
	],
	palegoldenrod: [
		238,
		232,
		170
	],
	palegreen: [
		152,
		251,
		152
	],
	paleturquoise: [
		175,
		238,
		238
	],
	palevioletred: [
		219,
		112,
		147
	],
	papayawhip: [
		255,
		239,
		213
	],
	peachpuff: [
		255,
		218,
		185
	],
	peru: [
		205,
		133,
		63
	],
	pink: [
		255,
		192,
		203
	],
	plum: [
		221,
		160,
		221
	],
	powderblue: [
		176,
		224,
		230
	],
	purple: [
		128,
		0,
		128
	],
	rebeccapurple: [
		102,
		51,
		153
	],
	red: [
		255,
		0,
		0
	],
	rosybrown: [
		188,
		143,
		143
	],
	royalblue: [
		65,
		105,
		225
	],
	saddlebrown: [
		139,
		69,
		19
	],
	salmon: [
		250,
		128,
		114
	],
	sandybrown: [
		244,
		164,
		96
	],
	seagreen: [
		46,
		139,
		87
	],
	seashell: [
		255,
		245,
		238
	],
	sienna: [
		160,
		82,
		45
	],
	silver: [
		192,
		192,
		192
	],
	skyblue: [
		135,
		206,
		235
	],
	slateblue: [
		106,
		90,
		205
	],
	slategray: [
		112,
		128,
		144
	],
	slategrey: [
		112,
		128,
		144
	],
	snow: [
		255,
		250,
		250
	],
	springgreen: [
		0,
		255,
		127
	],
	steelblue: [
		70,
		130,
		180
	],
	tan: [
		210,
		180,
		140
	],
	teal: [
		0,
		128,
		128
	],
	thistle: [
		216,
		191,
		216
	],
	tomato: [
		255,
		99,
		71
	],
	turquoise: [
		64,
		224,
		208
	],
	violet: [
		238,
		130,
		238
	],
	wheat: [
		245,
		222,
		179
	],
	white: [
		255,
		255,
		255
	],
	whitesmoke: [
		245,
		245,
		245
	],
	yellow: [
		255,
		255,
		0
	],
	yellowgreen: [
		154,
		205,
		50
	]
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/interpolate-primitives.mjs
function Ws(e, t, n) {
	return e + n * (t - e);
}
function Gs(e, t, n) {
	return e.map((e, r) => Ws(e, t[r], n));
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/types/color.mjs
var Ks = class e {
	constructor(e, t, n, r = 1, i = !0) {
		this.r = e, this.g = t, this.b = n, this.a = r, i || (this.r *= r, this.g *= r, this.b *= r, r || this.overwriteGetter("rgb", [
			e,
			t,
			n,
			r
		]));
	}
	static {
		this.black = new e(0, 0, 0, 1);
	}
	static {
		this.white = new e(1, 1, 1, 1);
	}
	static {
		this.transparent = new e(0, 0, 0, 0);
	}
	static {
		this.red = new e(1, 0, 0, 1);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t != "string") return;
		let n = Rs(t);
		if (n) return new e(...n, !1);
	}
	get rgb() {
		let { r: e, g: t, b: n, a: r } = this, i = r || Infinity;
		return this.overwriteGetter("rgb", [
			e / i,
			t / i,
			n / i,
			r
		]);
	}
	get hcl() {
		return this.overwriteGetter("hcl", Ns(this.rgb));
	}
	get lab() {
		return this.overwriteGetter("lab", Ds(this.rgb));
	}
	overwriteGetter(e, t) {
		return Object.defineProperty(this, e, { value: t }), t;
	}
	toString() {
		let [e, t, n, r] = this.rgb;
		return `rgba(${[
			e,
			t,
			n
		].map((e) => Math.round(e * 255)).join(",")},${r})`;
	}
	static interpolate(t, n, r, i = "rgb") {
		switch (i) {
			case "rgb": {
				let [i, a, o, s] = Gs(t.rgb, n.rgb, r);
				return new e(i, a, o, s, !1);
			}
			case "hcl": {
				let [i, a, o, s] = t.hcl, [c, l, u, d] = n.hcl, f, p;
				if (!isNaN(i) && !isNaN(c)) {
					let e = c - i;
					c > i && e > 180 ? e -= 360 : c < i && i - c > 180 && (e += 360), f = i + r * e;
				} else isNaN(i) ? isNaN(c) ? f = NaN : (f = c, (o === 1 || o === 0) && (p = l)) : (f = i, (u === 1 || u === 0) && (p = a));
				let [m, h, g, _] = Ps([
					f,
					p ?? Ws(a, l, r),
					Ws(o, u, r),
					Ws(s, d, r)
				]);
				return new e(m, h, g, _, !1);
			}
			case "lab": {
				let [i, a, o, s] = As(Gs(t.lab, n.lab, r));
				return new e(i, a, o, s, !1);
			}
		}
	}
}, qs = [
	"bottom",
	"center",
	"top"
], Js = class {
	constructor(e, t, n, r, i, a) {
		this.text = e, this.image = t, this.scale = n, this.fontStack = r, this.textColor = i, this.verticalAlign = a;
	}
}, Ys = class e {
	constructor(e) {
		this.sections = e;
	}
	static fromString(t) {
		return new e([new Js(t, null, null, null, null, null)]);
	}
	isEmpty() {
		return this.sections.length === 0 || !this.sections.some((e) => e.text.length !== 0 || e.image && e.image.name.length !== 0);
	}
	static factory(t) {
		return t instanceof e ? t : e.fromString(t);
	}
	toString() {
		return this.sections.length === 0 ? "" : this.sections.map((e) => e.text).join("");
	}
}, Xs = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([
			t,
			t,
			t,
			t
		]);
		if (Array.isArray(t) && !(t.length < 1 || t.length > 4)) {
			for (let e of t) if (typeof e != "number") return;
			switch (t.length) {
				case 1:
					t = [
						t[0],
						t[0],
						t[0],
						t[0]
					];
					break;
				case 2:
					t = [
						t[0],
						t[1],
						t[0],
						t[1]
					];
					break;
				case 3: t = [
					t[0],
					t[1],
					t[2],
					t[1]
				];
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(Gs(t.values, n.values, r));
	}
}, Zs = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([t]);
		if (Array.isArray(t)) {
			for (let e of t) if (typeof e != "number") return;
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(Gs(t.values, n.values, r));
	}
}, Qs = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "string") {
			let n = Ks.parse(t);
			return n ? new e([n]) : void 0;
		}
		if (!Array.isArray(t)) return;
		let n = [];
		for (let e of t) {
			if (typeof e != "string") return;
			let t = Ks.parse(e);
			if (!t) return;
			n.push(t);
		}
		return new e(n);
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i = "rgb") {
		let a = [];
		if (t.values.length != n.values.length) throw Error(`colorArray: Arrays have mismatched length (${t.values.length} vs. ${n.values.length}), cannot interpolate.`);
		for (let e = 0; e < t.values.length; e++) a.push(Ks.interpolate(t.values[e], n.values[e], r, i));
		return new e(a);
	}
}, $s = class extends Error {
	constructor(e, t) {
		super(e), this.name = "RuntimeError", this.path = t;
	}
	toJSON() {
		return this.message;
	}
}, ec = /* @__PURE__ */ new Set([
	"center",
	"left",
	"right",
	"top",
	"bottom",
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
]), tc = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (!(!Array.isArray(t) || t.length < 1 || t.length % 2 != 0)) {
			for (let e = 0; e < t.length; e += 2) {
				let n = t[e], r = t[e + 1];
				if (typeof n != "string" || !ec.has(n) || !Array.isArray(r) || r.length !== 2 || typeof r[0] != "number" || typeof r[1] != "number") return;
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i) {
		let a = t.values, o = n.values;
		if (a.length !== o.length) throw new $s(`Cannot interpolate values of different length. from: ${t.toString()}, to: ${n.toString()}`, i);
		let s = [];
		for (let e = 0; e < a.length; e += 2) {
			if (a[e] !== o[e]) throw new $s(`Cannot interpolate values containing mismatched anchors. from[${e}]: ${a[e]}, to[${e}]: ${o[e]}`, i);
			s.push(a[e]);
			let [t, n] = a[e + 1], [c, l] = o[e + 1];
			s.push([Ws(t, c, r), Ws(n, l, r)]);
		}
		return new e(s);
	}
}, nc = class e {
	constructor(e) {
		this.name = e.name, this.available = e.available;
	}
	toString() {
		return this.name;
	}
	static fromString(t) {
		return t ? new e({
			name: t,
			available: !1
		}) : null;
	}
}, rc = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.transition = n;
	}
	toString() {
		return this.from === this.to && this.transition === 1 ? this.from : JSON.stringify([
			this.from,
			this.to,
			this.transition
		]);
	}
	static interpolate(t, n, r) {
		return new e(t, n, r);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (Array.isArray(t) && t.length === 3 && typeof t[0] == "string" && typeof t[1] == "string" && typeof t[2] == "number") return new e(t[0], t[1], t[2]);
		if (typeof t == "object" && typeof t.from == "string" && typeof t.to == "string" && typeof t.transition == "number") return new e(t.from, t.to, t.transition);
		if (typeof t == "string") return new e(t, t, 1);
	}
}, ic = class {
	constructor(e, t, n) {
		this.sensitivity = e ? t ? "variant" : "case" : t ? "accent" : "base", this.locale = n, this.collator = new Intl.Collator(this.locale ? this.locale : [], {
			sensitivity: this.sensitivity,
			usage: "search"
		});
	}
	compare(e, t) {
		return this.collator.compare(e, t);
	}
	resolvedLocale() {
		return new Intl.Collator(this.locale ? this.locale : []).resolvedOptions().locale;
	}
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/values.mjs
function ac(e, t, n, r) {
	return typeof e == "number" && e >= 0 && e <= 255 && typeof t == "number" && t >= 0 && t <= 255 && typeof n == "number" && n >= 0 && n <= 255 ? r === void 0 || typeof r == "number" && r >= 0 && r <= 1 ? null : `Invalid rgba value [${[
		e,
		t,
		n,
		r
	].join(", ")}]: 'a' must be between 0 and 1.` : `Invalid rgba value [${(typeof r == "number" ? [
		e,
		t,
		n,
		r
	] : [
		e,
		t,
		n
	]).join(", ")}]: 'r', 'g', and 'b' must be between 0 and 255.`;
}
function oc(e) {
	if (e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e instanceof rc || e instanceof Ks || e instanceof ic || e instanceof Ys || e instanceof Xs || e instanceof Zs || e instanceof Qs || e instanceof tc || e instanceof nc) return !0;
	if (Array.isArray(e)) {
		for (let t of e) if (!oc(t)) return !1;
		return !0;
	}
	if (typeof e == "object") {
		for (let t in e) if (!oc(e[t])) return !1;
		return !0;
	}
	return !1;
}
function sc(e) {
	if (e === null) return Qo;
	if (typeof e == "string") return K;
	if (typeof e == "boolean") return q;
	if (typeof e == "number") return G;
	if (e instanceof Ks) return $o;
	if (e instanceof rc) return es;
	if (e instanceof ic) return rs;
	if (e instanceof Ys) return is;
	if (e instanceof Xs) return as;
	if (e instanceof Zs) return ss;
	if (e instanceof Qs) return os;
	if (e instanceof tc) return ls;
	if (e instanceof nc) return cs;
	if (Array.isArray(e)) {
		let t = e.length, n;
		for (let t of e) {
			let e = sc(t);
			if (!n) n = e;
			else if (n === e) continue;
			else {
				n = J;
				break;
			}
		}
		return us(n || J, t);
	}
	return ts;
}
function cc(e) {
	let t = typeof e;
	return e === null ? "" : t === "string" || t === "number" || t === "boolean" ? String(e) : e instanceof Ks || e instanceof rc || e instanceof Ys || e instanceof Xs || e instanceof Zs || e instanceof Qs || e instanceof tc || e instanceof nc ? e.toString() : JSON.stringify(e);
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/literal.mjs
var lc = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'literal' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!oc(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = sc(r), a = n.expectedType;
		return i.kind === "array" && i.N === 0 && a && a.kind === "array" && (typeof a.N != "number" || a.N === 0) && (i = a), new e(i, r);
	}
	evaluate() {
		return this.value;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, uc = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
], dc = class {
	constructor() {
		this.globals = null, this.feature = null, this.featureState = null, this.formattedSection = null, this._parseColorCache = /* @__PURE__ */ new Map(), this.availableImages = null, this.canonical = null;
	}
	id() {
		return this.feature && "id" in this.feature ? this.feature.id : null;
	}
	geometryType() {
		return this.feature ? typeof this.feature.type == "number" ? uc[this.feature.type] : this.feature.type : null;
	}
	geometry() {
		return this.feature && "geometry" in this.feature ? this.feature.geometry : null;
	}
	canonicalID() {
		return this.canonical;
	}
	properties() {
		return this.feature && this.feature.properties || {};
	}
	parseColor(e) {
		let t = this._parseColorCache.get(e);
		return t || (t = Ks.parse(e), this._parseColorCache.set(e, t)), t;
	}
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/stops.mjs
function fc(e, t, n) {
	let r = e.length - 1, i = 0, a = r, o = 0, s, c;
	for (; i <= a;) if (o = Math.floor((i + a) / 2), s = e[o], c = e[o + 1], s <= t) {
		if (o === r || t < c) return o;
		i = o + 1;
	} else if (s > t) a = o - 1;
	else throw new $s("Input is not a number.", n);
	return 0;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/step.mjs
var pc = class e {
	constructor(e, t, n, r) {
		this.type = e, this.input = t, this.key = r, this.labels = [], this.outputs = [];
		for (let [e, t] of n) this.labels.push(e), this.outputs.push(t);
	}
	static parse(t, n) {
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		let r = n.parse(t[1], 1, G);
		if (!r) return null;
		let i = [], a = null;
		n.expectedType && n.expectedType.kind !== "value" && (a = n.expectedType);
		for (let e = 1; e < t.length; e += 2) {
			let r = e === 1 ? -Infinity : t[e], o = t[e + 1], s = e, c = e + 1;
			if (typeof r != "number") return n.error("Input/output pairs for \"step\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", s);
			if (i.length && i[i.length - 1][0] >= r) return n.error("Input/output pairs for \"step\" expressions must be arranged with input values in strictly ascending order.", s);
			let l = n.parse(o, c, a);
			if (!l) return null;
			a ||= l.type, i.push([r, l]);
		}
		return new e(a, r, i, n.key);
	}
	evaluate(e) {
		let t = this.labels, n = this.outputs;
		if (t.length === 1) return n[0].evaluate(e);
		let r = this.input.evaluate(e);
		if (r <= t[0]) return n[0].evaluate(e);
		let i = t.length;
		return r >= t[i - 1] ? n[i - 1].evaluate(e) : n[fc(t, r, this.key)].evaluate(e);
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/node_modules/@mapbox/unitbezier/index.mjs
function mc(e, t, n, r) {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c;
	return function(e, t = 1e-6) {
		if (e <= 0) return 0;
		if (e >= 1) return 1;
		let n = e;
		for (let r = 0; r < 8; r++) {
			let r = ((o * n + a) * n + i) * n - e;
			if (Math.abs(r) < t) return ((l * n + c) * n + s) * n;
			let u = (3 * o * n + 2 * a) * n + i;
			if (Math.abs(u) < 1e-6) break;
			n -= r / u;
		}
		let r = 0, u = 1;
		n = e;
		for (let s = 0; s < 20; s++) {
			let s = ((o * n + a) * n + i) * n;
			if (Math.abs(s - e) < t) break;
			e > s ? r = n : u = n, n = (r + u) * .5;
		}
		return ((l * n + c) * n + s) * n;
	};
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/interpolate.mjs
var hc = class e {
	constructor(e, t, n, r, i, a) {
		this.type = e, this.operator = t, this.interpolation = n, this.input = r, this.key = a, this.labels = [], this.outputs = [];
		for (let [e, t] of i) this.labels.push(e), this.outputs.push(t);
	}
	static interpolationFactor(e, t, n, r) {
		let i = 0;
		if (e.name === "exponential") i = gc(t, e.base, n, r);
		else if (e.name === "linear") i = gc(t, 1, n, r);
		else if (e.name === "cubic-bezier") {
			let a = e.controlPoints;
			i = mc(a[0], a[1], a[2], a[3])(gc(t, 1, n, r));
		}
		return i;
	}
	static parse(t, n) {
		let [r, i, a, ...o] = t;
		if (!Array.isArray(i) || i.length === 0) return n.error("Expected an interpolation type expression.", 1);
		if (i[0] === "linear") i = { name: "linear" };
		else if (i[0] === "exponential") {
			let e = i[1];
			if (typeof e != "number") return n.error("Exponential interpolation requires a numeric base.", 1, 1);
			i = {
				name: "exponential",
				base: e
			};
		} else if (i[0] === "cubic-bezier") {
			let e = i.slice(1);
			if (e.length !== 4 || e.some((e) => typeof e != "number" || e < 0 || e > 1)) return n.error("Cubic bezier interpolation requires four numeric arguments with values between 0 and 1.", 1);
			i = {
				name: "cubic-bezier",
				controlPoints: e
			};
		} else return n.error(`Unknown interpolation type ${String(i[0])}`, 1, 0);
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		if (a = n.parse(a, 2, G), !a) return null;
		let s = [], c = null;
		(r === "interpolate-hcl" || r === "interpolate-lab") && n.expectedType != os ? c = $o : n.expectedType && n.expectedType.kind !== "value" && (c = n.expectedType);
		for (let e = 0; e < o.length; e += 2) {
			let t = o[e], r = o[e + 1], i = e + 3, a = e + 4;
			if (typeof t != "number") return n.error("Input/output pairs for \"interpolate\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", i);
			if (s.length && s[s.length - 1][0] >= t) return n.error("Input/output pairs for \"interpolate\" expressions must be arranged with input values in strictly ascending order.", i);
			let l = n.parse(r, a, c);
			if (!l) return null;
			c ||= l.type, s.push([t, l]);
		}
		return !gs(c, G) && !gs(c, es) && !gs(c, $o) && !gs(c, as) && !gs(c, ss) && !gs(c, os) && !gs(c, ls) && !gs(c, us(G)) ? n.error(`Type ${ds(c)} is not interpolatable.`) : new e(c, r, i, a, s, n.key);
	}
	evaluate(t) {
		let n = this.labels, r = this.outputs;
		if (n.length === 1) return r[0].evaluate(t);
		let i = this.input.evaluate(t);
		if (i <= n[0]) return r[0].evaluate(t);
		let a = n.length;
		if (i >= n[a - 1]) return r[a - 1].evaluate(t);
		let o = fc(n, i, this.key), s = n[o], c = n[o + 1], l = e.interpolationFactor(this.interpolation, i, s, c), u = r[o].evaluate(t), d = r[o + 1].evaluate(t);
		switch (this.operator) {
			case "interpolate": switch (this.type.kind) {
				case "number": return Ws(u, d, l);
				case "color": return Ks.interpolate(u, d, l);
				case "padding": return Xs.interpolate(u, d, l);
				case "colorArray": return Qs.interpolate(u, d, l);
				case "numberArray": return Zs.interpolate(u, d, l);
				case "variableAnchorOffsetCollection": return tc.interpolate(u, d, l, this.key);
				case "array": return Gs(u, d, l);
				case "projectionDefinition": return rc.interpolate(u, d, l);
			}
			case "interpolate-hcl": switch (this.type.kind) {
				case "color": return Ks.interpolate(u, d, l, "hcl");
				case "colorArray": return Qs.interpolate(u, d, l, "hcl");
			}
			case "interpolate-lab": switch (this.type.kind) {
				case "color": return Ks.interpolate(u, d, l, "lab");
				case "colorArray": return Qs.interpolate(u, d, l, "lab");
			}
		}
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
function gc(e, t, n, r) {
	let i = r - n, a = e - n;
	return i === 0 ? 0 : t === 1 ? a / i : (t ** +a - 1) / (t ** +i - 1);
}
Ks.interpolate, Xs.interpolate, Zs.interpolate, Qs.interpolate, tc.interpolate;
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/format.mjs
var _c = class e {
	constructor(e) {
		this.type = is, this.sections = e;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[1];
		if (!Array.isArray(r) && typeof r == "object") return n.error("First argument must be an image or text section.");
		let i = [], a = !1;
		for (let e = 1; e <= t.length - 1; ++e) {
			let r = t[e];
			if (a && typeof r == "object" && !Array.isArray(r)) {
				a = !1;
				let e = null;
				if (r["font-scale"] && (e = n.parse(r["font-scale"], 1, G), !e)) return null;
				let t = null;
				if (r["text-font"] && (t = n.parse(r["text-font"], 1, us(K)), !t)) return null;
				let o = null;
				if (r["text-color"] && (o = n.parse(r["text-color"], 1, $o), !o)) return null;
				let s = null;
				if (r["vertical-align"]) {
					if (typeof r["vertical-align"] == "string" && !qs.includes(r["vertical-align"])) return n.error(`'vertical-align' must be one of: 'bottom', 'center', 'top' but found '${r["vertical-align"]}' instead.`);
					if (s = n.parse(r["vertical-align"], 1, K), !s) return null;
				}
				let c = i[i.length - 1];
				c.scale = e, c.font = t, c.textColor = o, c.verticalAlign = s;
			} else {
				let r = n.parse(t[e], 1, J);
				if (!r) return null;
				let o = r.type.kind;
				if (o !== "string" && o !== "value" && o !== "null" && o !== "resolvedImage") return n.error("Formatted text type must be 'string', 'value', 'image' or 'null'.");
				a = !0, i.push({
					content: r,
					scale: null,
					font: null,
					textColor: null,
					verticalAlign: null
				});
			}
		}
		return new e(i);
	}
	evaluate(e) {
		return new Ys(this.sections.map((t) => {
			let n = t.content.evaluate(e);
			return sc(n) === cs ? new Js("", n, null, null, null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null) : new Js(cc(n), null, t.scale ? t.scale.evaluate(e) : null, t.font ? t.font.evaluate(e).join(",") : null, t.textColor ? t.textColor.evaluate(e) : null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null);
		}));
	}
	eachChild(e) {
		for (let t of this.sections) e(t.content), t.scale && e(t.scale), t.font && e(t.font), t.textColor && e(t.textColor), t.verticalAlign && e(t.verticalAlign);
	}
	outputDefined() {
		return !1;
	}
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/node_modules/quickselect/index.mjs
function vc(e, t, n = 0, r = e.length - 1, i = bc) {
	for (; r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
			vc(e, t, Math.max(n, Math.floor(t - o * c / a + l)), Math.min(r, Math.floor(t + (a - o) * c / a + l)), i);
		}
		let a = e[t], o = n, s = r;
		for (yc(e, n, t), i(e[r], a) > 0 && yc(e, n, r); o < s;) {
			for (yc(e, o, s), o++, s--; i(e[o], a) < 0;) o++;
			for (; i(e[s], a) > 0;) s--;
		}
		i(e[n], a) === 0 ? yc(e, n, s) : (s++, yc(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
}
function yc(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
function bc(e, t) {
	return e < t ? -1 : +(e > t);
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/classify_rings.mjs
function xc(e, t) {
	if (e.length <= 1) return [e];
	let n = [], r, i;
	for (let t of e) {
		let e = Cc(t);
		e !== 0 && (t.area = Math.abs(e), i === void 0 && (i = e < 0), i === e < 0 ? (r && n.push(r), r = [t]) : r.push(t));
	}
	if (r && n.push(r), t > 1) for (let e = 0; e < n.length; e++) n[e].length <= t || (vc(n[e], t, 1, n[e].length - 1, Sc), n[e] = n[e].slice(0, t));
	return n;
}
function Sc(e, t) {
	return t.area - e.area;
}
function Cc(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/assertion.mjs
var wc = {
	string: K,
	number: G,
	boolean: q,
	object: ts
}, Tc = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = 1, i, a = t[0];
		if (a === "array") {
			let e;
			if (t.length > 2) {
				let i = t[1];
				if (typeof i != "string" || !(i in wc) || i === "object") return n.error("The item type argument of \"array\" must be one of string, number, boolean", 1);
				e = wc[i], r++;
			} else e = J;
			let a;
			if (t.length > 3) {
				if (t[2] !== null && (typeof t[2] != "number" || t[2] < 0 || t[2] !== Math.floor(t[2]))) return n.error("The length argument to \"array\" must be a positive integer literal", 2);
				a = t[2], r++;
			}
			i = us(e, a);
		} else {
			if (!wc[a]) throw Error(`Types doesn't contain name = ${a}`);
			i = wc[a];
		}
		let o = [];
		for (; r < t.length; r++) {
			let e = n.parse(t[r], r, J);
			if (!e) return null;
			o.push(e);
		}
		return new e(i, o, n.key);
	}
	evaluate(e) {
		for (let t = 0; t < this.args.length; t++) {
			let n = this.args[t].evaluate(e);
			if (!ps(this.type, sc(n))) return n;
			if (t === this.args.length - 1) throw new $s(`Expected value to be of type ${ds(this.type)}, but found ${ds(sc(n))} instead.`, this.key);
		}
		throw Error();
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, Ec = {
	"to-boolean": q,
	"to-color": $o,
	"to-number": G,
	"to-string": K
}, Dc = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[0];
		if (!Ec[r]) throw Error(`Can't parse ${r} as it is not part of the known types`);
		if ((r === "to-boolean" || r === "to-string") && t.length !== 2) return n.error("Expected one argument.");
		let i = Ec[r], a = [];
		for (let e = 1; e < t.length; e++) {
			let r = n.parse(t[e], e, J);
			if (!r) return null;
			a.push(r);
		}
		return new e(i, a, n.key);
	}
	evaluate(e) {
		switch (this.type.kind) {
			case "boolean": return !!this.args[0].evaluate(e);
			case "color": {
				let t, n;
				for (let r of this.args) {
					if (t = r.evaluate(e), n = null, t instanceof Ks) return t;
					if (typeof t == "string") {
						let n = e.parseColor(t);
						if (n) return n;
					} else if (Array.isArray(t) && (n = t.length < 3 || t.length > 4 ? `Invalid rgba value ${JSON.stringify(t)}: expected an array containing either three or four numeric values.` : ac(t[0], t[1], t[2], t[3]), !n)) return new Ks(t[0] / 255, t[1] / 255, t[2] / 255, t[3]);
				}
				throw new $s(n || `Could not parse color from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "padding": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = Xs.parse(t);
					if (r) return r;
				}
				throw new $s(`Could not parse padding from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "numberArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = Zs.parse(t);
					if (r) return r;
				}
				throw new $s(`Could not parse numberArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "colorArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = Qs.parse(t);
					if (r) return r;
				}
				throw new $s(`Could not parse colorArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "variableAnchorOffsetCollection": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = tc.parse(t);
					if (r) return r;
				}
				throw new $s(`Could not parse variableAnchorOffsetCollection from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "number": {
				let t = null;
				for (let n of this.args) {
					if (t = n.evaluate(e), t === null) return 0;
					let r = Number(t);
					if (!isNaN(r)) return r;
				}
				throw new $s(`Could not convert ${JSON.stringify(t)} to number.`, this.key);
			}
			case "formatted": return Ys.fromString(cc(this.args[0].evaluate(e)));
			case "resolvedImage": return nc.fromString(cc(this.args[0].evaluate(e)));
			case "projectionDefinition": {
				let t = this.args[0].evaluate(e);
				if (rc.parse(t)) return t;
				throw new $s(`Could not parse projectionDefinition from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			default: return cc(this.args[0].evaluate(e));
		}
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, Oc = class e {
	constructor(e, t) {
		this.type = t.type, this.bindings = [].concat(e), this.result = t;
	}
	evaluate(e) {
		return this.result.evaluate(e);
	}
	eachChild(e) {
		for (let t of this.bindings) e(t[1]);
		e(this.result);
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found ${t.length - 1} instead.`);
		let r = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let i = t[e];
			if (typeof i != "string") return n.error(`Expected string, but found ${typeof i} instead.`, e);
			if (/[^a-zA-Z0-9_]/.test(i)) return n.error("Variable names must contain only alphanumeric characters or '_'.", e);
			let a = n.parse(t[e + 1], e + 1);
			if (!a) return null;
			r.push([i, a]);
		}
		let i = n.parse(t[t.length - 1], t.length - 1, n.expectedType, r);
		return i ? new e(r, i) : null;
	}
	outputDefined() {
		return this.result.outputDefined();
	}
}, kc = class e {
	constructor(e, t) {
		this.type = t.type, this.name = e, this.boundExpression = t;
	}
	static parse(t, n) {
		if (t.length !== 2 || typeof t[1] != "string") return n.error("'var' expression requires exactly one string literal argument.");
		let r = t[1];
		return n.scope.has(r) ? new e(r, n.scope.get(r)) : n.error(`Unknown variable "${r}". Make sure "${r}" has been bound in an enclosing "let" expression before using it.`, 1);
	}
	evaluate(e) {
		return this.boundExpression.evaluate(e);
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, Ac = class e {
	constructor(e, t, n, r) {
		this.type = e, this.index = t, this.input = n, this.key = r;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, G), i = n.parse(t[2], 2, us(n.expectedType || J));
		if (!r || !i) return null;
		let a = i.type;
		return new e(a.itemType, r, i, n.key);
	}
	evaluate(e) {
		let t = this.index.evaluate(e), n = this.input.evaluate(e);
		if (t < 0) throw new $s(`Array index out of bounds: ${t} < 0.`, this.key);
		if (t >= n.length) throw new $s(`Array index out of bounds: ${t} > ${n.length - 1}.`, this.key);
		if (t !== Math.floor(t)) throw new $s(`Array index must be an integer, but found ${t} instead.`, this.key);
		return n[t];
	}
	eachChild(e) {
		e(this.index), e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, jc = class e {
	constructor(e, t, n) {
		this.needle = e, this.haystack = t, this.key = n, this.type = q;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, J), i = n.parse(t[2], 2, J);
		return !r || !i ? null : ms(r.type, [
			q,
			K,
			G,
			Qo,
			J
		]) ? new e(r, i, n.key) : n.error(`Expected first argument to be of type boolean, string, number or null, but found ${ds(r.type)} instead`);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!n) return !1;
		if (!hs(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new $s(`Expected first argument to be of type boolean, string, number or null, but found ${ds(sc(t))} instead.`, this.key);
		if (!hs(n, ["string", "array"])) throw new $s(`Expected second argument to be of type array or string, but found ${ds(sc(n))} instead.`, this.key);
		return n.indexOf(t) >= 0;
	}
	eachChild(e) {
		e(this.needle), e(this.haystack);
	}
	outputDefined() {
		return !0;
	}
}, Mc = class e {
	constructor(e, t, n, r) {
		this.needle = e, this.haystack = t, this.key = n, this.fromIndex = r, this.type = G;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, J), i = n.parse(t[2], 2, J);
		if (!r || !i) return null;
		if (!ms(r.type, [
			q,
			K,
			G,
			Qo,
			J
		])) return n.error(`Expected first argument to be of type boolean, string, number or null, but found ${ds(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, G);
			return a ? new e(r, i, n.key, a) : null;
		}
		return new e(r, i, n.key);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!hs(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new $s(`Expected first argument to be of type boolean, string, number or null, but found ${ds(sc(t))} instead.`, this.key);
		let r;
		if (this.fromIndex && (r = this.fromIndex.evaluate(e)), hs(n, ["string"])) {
			let e = n.indexOf(t, r);
			return e === -1 ? -1 : [...n.slice(0, e)].length;
		}
		if (hs(n, ["array"])) return n.indexOf(t, r);
		throw new $s(`Expected second argument to be of type array or string, but found ${ds(sc(n))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.needle), e(this.haystack), this.fromIndex && e(this.fromIndex);
	}
	outputDefined() {
		return !1;
	}
}, Nc = class e {
	constructor(e, t, n, r, i, a) {
		this.inputType = e, this.type = t, this.input = n, this.cases = r, this.outputs = i, this.otherwise = a;
	}
	static parse(t, n) {
		if (t.length < 5) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 1) return n.error("Expected an even number of arguments.");
		let r, i;
		n.expectedType && n.expectedType.kind !== "value" && (i = n.expectedType);
		let a = {}, o = [];
		for (let e = 2; e < t.length - 1; e += 2) {
			let s = t[e], c = t[e + 1];
			Array.isArray(s) || (s = [s]);
			let l = n.concat(e);
			if (s.length === 0) return l.error("Expected at least one branch label.");
			for (let e of s) {
				if (typeof e != "number" && typeof e != "string") return l.error("Branch labels must be numbers or strings.");
				if (typeof e == "number" && Math.abs(e) > 2 ** 53 - 1) return l.error(`Branch labels must be integers no larger than ${2 ** 53 - 1}.`);
				if (typeof e == "number" && Math.floor(e) !== e) return l.error("Numeric branch labels must be integer values.");
				if (!r) r = sc(e);
				else if (l.checkSubtype(r, sc(e))) return null;
				if (a[String(e)] !== void 0) return l.error("Branch labels must be unique.");
				a[String(e)] = o.length;
			}
			let u = n.parse(c, e, i);
			if (!u) return null;
			i ||= u.type, o.push(u);
		}
		let s = n.parse(t[1], 1, J);
		if (!s) return null;
		let c = n.parse(t[t.length - 1], t.length - 1, i);
		return !c || s.type.kind !== "value" && n.concat(1).checkSubtype(r, s.type) ? null : new e(r, i, s, a, o, c);
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		return (sc(t) === this.inputType && this.outputs[this.cases[t]] || this.otherwise).evaluate(e);
	}
	eachChild(e) {
		e(this.input), this.outputs.forEach(e), e(this.otherwise);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined()) && this.otherwise.outputDefined();
	}
}, Pc = class e {
	constructor(e, t, n) {
		this.type = e, this.branches = t, this.otherwise = n;
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 0) return n.error("Expected an odd number of arguments.");
		let r;
		n.expectedType && n.expectedType.kind !== "value" && (r = n.expectedType);
		let i = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let a = n.parse(t[e], e, q);
			if (!a) return null;
			let o = n.parse(t[e + 1], e + 1, r);
			if (!o) return null;
			i.push([a, o]), r ||= o.type;
		}
		let a = n.parse(t[t.length - 1], t.length - 1, r);
		if (!a) return null;
		if (!r) throw Error("Can't infer output type");
		return new e(r, i, a);
	}
	evaluate(e) {
		for (let [t, n] of this.branches) if (t.evaluate(e)) return n.evaluate(e);
		return this.otherwise.evaluate(e);
	}
	eachChild(e) {
		for (let [t, n] of this.branches) e(t), e(n);
		e(this.otherwise);
	}
	outputDefined() {
		return this.branches.every(([e, t]) => t.outputDefined()) && this.otherwise.outputDefined();
	}
}, Fc = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.input = t, this.beginIndex = n, this.key = r, this.endIndex = i;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, J), i = n.parse(t[2], 2, G);
		if (!r || !i) return null;
		if (!ms(r.type, [
			us(J),
			K,
			J
		])) return n.error(`Expected first argument to be of type array or string, but found ${ds(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, G);
			return a ? new e(r.type, r, i, n.key, a) : null;
		}
		return new e(r.type, r, i, n.key);
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = this.beginIndex.evaluate(e), r;
		if (this.endIndex && (r = this.endIndex.evaluate(e)), hs(t, ["string"])) return [...t].slice(n, r).join("");
		if (hs(t, ["array"])) return t.slice(n, r);
		throw new $s(`Expected first argument to be of type array or string, but found ${ds(sc(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input), e(this.beginIndex), this.endIndex && e(this.endIndex);
	}
	outputDefined() {
		return !1;
	}
}, Ic = class e {
	constructor(e, t) {
		this.type = e, this.args = t;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = null, i = n.expectedType;
		i && i.kind !== "value" && (r = i);
		let a = [];
		for (let e of t.slice(1)) {
			let t = n.parse(e, 1 + a.length, r, void 0, { typeAnnotation: "omit" });
			if (!t) return null;
			r ||= t.type, a.push(t);
		}
		if (!r) throw Error("No output type");
		return i && a.some((e) => ps(i, e.type)) ? new e(J, a) : new e(r, a);
	}
	evaluate(e) {
		let t = null, n = 0, r;
		for (let i of this.args) if (n++, t = i.evaluate(e), t && t instanceof nc && !t.available && (r ||= t.name, t = null, n === this.args.length && (t = r)), t !== null) break;
		return t;
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
};
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/comparison.mjs
function Lc(e, t) {
	return e === "==" || e === "!=" ? t.kind === "boolean" || t.kind === "string" || t.kind === "number" || t.kind === "null" || t.kind === "value" : t.kind === "string" || t.kind === "number" || t.kind === "value";
}
function Rc(e, t, n) {
	return t === n;
}
function zc(e, t, n) {
	return t !== n;
}
function Bc(e, t, n) {
	return t < n;
}
function Vc(e, t, n) {
	return t > n;
}
function Hc(e, t, n) {
	return t <= n;
}
function Uc(e, t, n) {
	return t >= n;
}
function Wc(e, t, n, r) {
	return r.compare(t, n) === 0;
}
function Gc(e, t, n, r) {
	return !Wc(e, t, n, r);
}
function Kc(e, t, n, r) {
	return r.compare(t, n) < 0;
}
function qc(e, t, n, r) {
	return r.compare(t, n) > 0;
}
function Jc(e, t, n, r) {
	return r.compare(t, n) <= 0;
}
function Yc(e, t, n, r) {
	return r.compare(t, n) >= 0;
}
function Xc(e, t, n) {
	let r = e !== "==" && e !== "!=";
	return class i {
		constructor(e, t, n, r) {
			this.lhs = e, this.rhs = t, this.key = n, this.collator = r, this.type = q, this.hasUntypedArgument = e.type.kind === "value" || t.type.kind === "value";
		}
		static parse(e, t) {
			if (e.length !== 3 && e.length !== 4) return t.error("Expected two or three arguments.");
			let n = e[0], a = t.parse(e[1], 1, J);
			if (!a) return null;
			if (!Lc(n, a.type)) return t.concat(1).error(`"${n}" comparisons are not supported for type '${ds(a.type)}'.`);
			let o = t.parse(e[2], 2, J);
			if (!o) return null;
			if (!Lc(n, o.type)) return t.concat(2).error(`"${n}" comparisons are not supported for type '${ds(o.type)}'.`);
			if (a.type.kind !== o.type.kind && a.type.kind !== "value" && o.type.kind !== "value") return t.error(`Cannot compare types '${ds(a.type)}' and '${ds(o.type)}'.`);
			r && (a.type.kind === "value" && o.type.kind !== "value" ? a = new Tc(o.type, [a], t.key) : a.type.kind !== "value" && o.type.kind === "value" && (o = new Tc(a.type, [o], t.key)));
			let s = null;
			if (e.length === 4) {
				if (a.type.kind !== "string" && o.type.kind !== "string" && a.type.kind !== "value" && o.type.kind !== "value") return t.error("Cannot use collator to compare non-string types.");
				if (s = t.parse(e[3], 3, rs), !s) return null;
			}
			return new i(a, o, t.key, s);
		}
		evaluate(i) {
			let a = this.lhs.evaluate(i), o = this.rhs.evaluate(i);
			if (r && this.hasUntypedArgument) {
				let t = sc(a), n = sc(o);
				if (t.kind !== n.kind || t.kind !== "string" && t.kind !== "number") throw new $s(`Expected arguments for "${e}" to be (string, string) or (number, number), but found (${t.kind}, ${n.kind}) instead.`, this.key);
			}
			if (this.collator && !r && this.hasUntypedArgument) {
				let e = sc(a), n = sc(o);
				if (e.kind !== "string" || n.kind !== "string") return t(i, a, o);
			}
			return this.collator ? n(i, a, o, this.collator.evaluate(i)) : t(i, a, o);
		}
		eachChild(e) {
			e(this.lhs), e(this.rhs), this.collator && e(this.collator);
		}
		outputDefined() {
			return !0;
		}
	};
}
var Zc = Xc("==", Rc, Wc), Qc = Xc("!=", zc, Gc), $c = Xc("<", Bc, Kc), el = Xc(">", Vc, qc), tl = Xc("<=", Hc, Jc), nl = Xc(">=", Uc, Yc), rl = class e {
	constructor(e, t, n) {
		this.type = rs, this.locale = n, this.caseSensitive = e, this.diacriticSensitive = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected one argument.");
		let r = t[1];
		if (typeof r != "object" || Array.isArray(r)) return n.error("Collator options argument must be an object.");
		let i = n.parse(r["case-sensitive"] !== void 0 && r["case-sensitive"], 1, q);
		if (!i) return null;
		let a = n.parse(r["diacritic-sensitive"] !== void 0 && r["diacritic-sensitive"], 1, q);
		if (!a) return null;
		let o = null;
		return r.locale && (o = n.parse(r.locale, 1, K), !o) ? null : new e(i, a, o);
	}
	evaluate(e) {
		return new ic(this.caseSensitive.evaluate(e), this.diacriticSensitive.evaluate(e), this.locale ? this.locale.evaluate(e) : null);
	}
	eachChild(e) {
		e(this.caseSensitive), e(this.diacriticSensitive), this.locale && e(this.locale);
	}
	outputDefined() {
		return !1;
	}
}, il = class e {
	constructor(e, t, n, r, i, a) {
		this.type = K, this.number = e, this.locale = t, this.currency = n, this.unit = r, this.minFractionDigits = i, this.maxFractionDigits = a;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, G);
		if (!r) return null;
		let i = t[2];
		if (typeof i != "object" || Array.isArray(i)) return n.error("NumberFormat options argument must be an object.");
		let a = null;
		if (i.locale && (a = n.parse(i.locale, 1, K), !a)) return null;
		let o = null;
		if (i.currency && (o = n.parse(i.currency, 1, K), !o)) return null;
		let s = null;
		if (i.unit && (s = n.parse(i.unit, 1, K), !s)) return null;
		if (o && s) return n.error("NumberFormat options `currency` and `unit` are mutually exclusive");
		let c = null;
		if (i["min-fraction-digits"] && (c = n.parse(i["min-fraction-digits"], 1, G), !c)) return null;
		let l = null;
		return i["max-fraction-digits"] && (l = n.parse(i["max-fraction-digits"], 1, G), !l) ? null : new e(r, a, o, s, c, l);
	}
	evaluate(e) {
		return new Intl.NumberFormat(this.locale ? this.locale.evaluate(e) : [], {
			style: this.currency ? "currency" : this.unit ? "unit" : "decimal",
			currency: this.currency ? this.currency.evaluate(e) : void 0,
			unit: this.unit ? this.unit.evaluate(e) : void 0,
			minimumFractionDigits: this.minFractionDigits ? this.minFractionDigits.evaluate(e) : void 0,
			maximumFractionDigits: this.maxFractionDigits ? this.maxFractionDigits.evaluate(e) : void 0
		}).format(this.number.evaluate(e));
	}
	eachChild(e) {
		e(this.number), this.locale && e(this.locale), this.currency && e(this.currency), this.unit && e(this.unit), this.minFractionDigits && e(this.minFractionDigits), this.maxFractionDigits && e(this.maxFractionDigits);
	}
	outputDefined() {
		return !1;
	}
}, al = class e {
	constructor(e) {
		this.type = cs, this.input = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, K);
		return r ? new e(r) : n.error("No image name provided.");
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = nc.fromString(t);
		return n && e.availableImages && (n.available = e.availableImages.indexOf(t) > -1), n;
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, ol = class e {
	constructor(e, t) {
		this.input = e, this.key = t, this.type = G;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1);
		return r ? r.type.kind !== "array" && r.type.kind !== "string" && r.type.kind !== "value" ? n.error(`Expected argument of type string or array, but found ${ds(r.type)} instead.`) : new e(r, n.key) : null;
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		if (typeof t == "string") return [...t].length;
		if (Array.isArray(t)) return t.length;
		throw new $s(`Expected value to be of type string or array, but found ${ds(sc(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, sl = 8192;
function cl(e, t) {
	let n = ul(e[0]), r = fl(e[1]), i = 2 ** t.z;
	return [Math.round(n * i * sl), Math.round(r * i * sl)];
}
function ll(e, t) {
	let n = 2 ** t.z, r = (e[0] / sl + t.x) / n, i = (e[1] / sl + t.y) / n;
	return [dl(r), pl(i)];
}
function ul(e) {
	return (180 + e) / 360;
}
function dl(e) {
	return e * 360 - 180;
}
function fl(e) {
	return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360;
}
function pl(e) {
	return 360 / Math.PI * Math.atan(Math.exp((180 - e * 360) * Math.PI / 180)) - 90;
}
function ml(e, t) {
	e[0] = Math.min(e[0], t[0]), e[1] = Math.min(e[1], t[1]), e[2] = Math.max(e[2], t[0]), e[3] = Math.max(e[3], t[1]);
}
function hl(e, t) {
	return !(e[0] <= t[0] || e[2] >= t[2] || e[1] <= t[1] || e[3] >= t[3]);
}
function gl(e, t, n) {
	return t[1] > e[1] != n[1] > e[1] && e[0] < (n[0] - t[0]) * (e[1] - t[1]) / (n[1] - t[1]) + t[0];
}
function _l(e, t, n) {
	let r = e[0] - t[0], i = e[1] - t[1], a = e[0] - n[0], o = e[1] - n[1];
	return r * o - a * i === 0 && r * a <= 0 && i * o <= 0;
}
function vl(e, t, n, r) {
	let i = [t[0] - e[0], t[1] - e[1]];
	return wl([r[0] - n[0], r[1] - n[1]], i) !== 0 && !!(Tl(e, t, n, r) && Tl(n, r, e, t));
}
function yl(e, t, n) {
	for (let r of n) for (let n = 0; n < r.length - 1; ++n) if (vl(e, t, r[n], r[n + 1])) return !0;
	return !1;
}
function bl(e, t, n = !1) {
	let r = !1;
	for (let i of t) for (let t = 0; t < i.length - 1; t++) {
		if (_l(e, i[t], i[t + 1])) return n;
		gl(e, i[t], i[t + 1]) && (r = !r);
	}
	return r;
}
function xl(e, t) {
	for (let n of t) if (bl(e, n)) return !0;
	return !1;
}
function Sl(e, t) {
	for (let n of e) if (!bl(n, t)) return !1;
	for (let n = 0; n < e.length - 1; ++n) if (yl(e[n], e[n + 1], t)) return !1;
	return !0;
}
function Cl(e, t) {
	for (let n of t) if (Sl(e, n)) return !0;
	return !1;
}
function wl(e, t) {
	return e[0] * t[1] - e[1] * t[0];
}
function Tl(e, t, n, r) {
	let i = e[0] - n[0], a = e[1] - n[1], o = t[0] - n[0], s = t[1] - n[1], c = r[0] - n[0], l = r[1] - n[1], u = i * l - c * a, d = o * l - c * s;
	return u > 0 && d < 0 || u < 0 && d > 0;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/definitions/within.mjs
function El(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = [];
		for (let r = 0; r < e[i].length; r++) {
			let o = cl(e[i][r], n);
			ml(t, o), a.push(o);
		}
		r.push(a);
	}
	return r;
}
function Dl(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = El(e[i], t, n);
		r.push(a);
	}
	return r;
}
function Ol(e, t, n, r) {
	if (e[0] < n[0] || e[0] > n[2]) {
		let t = r * .5, i = e[0] - n[0] > t ? -r : n[0] - e[0] > t ? r : 0;
		i === 0 && (i = e[0] - n[2] > t ? -r : n[2] - e[0] > t ? r : 0), e[0] += i;
	}
	ml(t, e);
}
function kl(e) {
	e[0] = e[1] = Infinity, e[2] = e[3] = -Infinity;
}
function Al(e, t, n, r) {
	let i = 2 ** r.z * sl, a = [r.x * sl, r.y * sl], o = [];
	for (let r of e) for (let e of r) {
		let r = [e.x + a[0], e.y + a[1]];
		Ol(r, t, n, i), o.push(r);
	}
	return o;
}
function jl(e, t, n, r) {
	let i = 2 ** r.z * sl, a = [r.x * sl, r.y * sl], o = [];
	for (let n of e) {
		let e = [];
		for (let r of n) {
			let n = [r.x + a[0], r.y + a[1]];
			ml(t, n), e.push(n);
		}
		o.push(e);
	}
	if (t[2] - t[0] <= i / 2) {
		kl(t);
		for (let e of o) for (let r of e) Ol(r, t, n, i);
	}
	return o;
}
function Ml(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = El(t.coordinates, r, i), o = Al(e.geometry(), n, r, i);
		if (!hl(n, r)) return !1;
		for (let e of o) if (!bl(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = Dl(t.coordinates, r, i), o = Al(e.geometry(), n, r, i);
		if (!hl(n, r)) return !1;
		for (let e of o) if (!xl(e, a)) return !1;
	}
	return !0;
}
function Nl(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = El(t.coordinates, r, i), o = jl(e.geometry(), n, r, i);
		if (!hl(n, r)) return !1;
		for (let e of o) if (!Sl(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = Dl(t.coordinates, r, i), o = jl(e.geometry(), n, r, i);
		if (!hl(n, r)) return !1;
		for (let e of o) if (!Cl(e, a)) return !1;
	}
	return !0;
}
var Pl = class e {
	constructor(e, t) {
		this.type = q, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'within' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (oc(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") {
				let t = [];
				for (let e of n.features) {
					let { type: n, coordinates: r } = e.geometry;
					n === "Polygon" && t.push(r), n === "MultiPolygon" && t.push(...r);
				}
				if (t.length) return new e(n, {
					type: "MultiPolygon",
					coordinates: t
				});
			} else if (n.type === "Feature") {
				let t = n.geometry.type;
				if (t === "Polygon" || t === "MultiPolygon") return new e(n, n.geometry);
			} else if (n.type === "Polygon" || n.type === "MultiPolygon") return new e(n, n);
		}
		return n.error("'within' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return Ml(e, this.geometries);
			if (e.geometryType() === "LineString") return Nl(e, this.geometries);
		}
		return !1;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, Fl = class {
	constructor(e = [], t = (e, t) => e < t ? -1 : +(e > t)) {
		if (this.data = e, this.length = this.data.length, this.compare = t, this.length > 0) for (let e = (this.length >> 1) - 1; e >= 0; e--) this._down(e);
	}
	push(e) {
		this.data.push(e), this._up(this.length++);
	}
	pop() {
		if (this.length === 0) return;
		let e = this.data[0], t = this.data.pop();
		return --this.length > 0 && (this.data[0] = t, this._down(0)), e;
	}
	peek() {
		return this.data[0];
	}
	_up(e) {
		let { data: t, compare: n } = this, r = t[e];
		for (; e > 0;) {
			let i = e - 1 >> 1, a = t[i];
			if (n(r, a) >= 0) break;
			t[e] = a, e = i;
		}
		t[e] = r;
	}
	_down(e) {
		let { data: t, compare: n } = this, r = this.length >> 1, i = t[e];
		for (; e < r;) {
			let r = (e << 1) + 1, a = r + 1;
			if (a < this.length && n(t[a], t[r]) < 0 && (r = a), n(t[r], i) >= 0) break;
			t[e] = t[r], e = r;
		}
		t[e] = i;
	}
}, Il = 6378.137, Ll = .0066943799901413165, Rl = Math.PI / 180, zl = class {
	constructor(e) {
		let t = Rl * Il * 1e3, n = Math.cos(e * Rl), r = 1 / (1 - Ll * (1 - n * n)), i = Math.sqrt(r);
		this.kx = t * i * n, this.ky = t * i * r * .9933056200098587;
	}
	distance(e, t) {
		let n = this.wrap(e[0] - t[0]) * this.kx, r = (e[1] - t[1]) * this.ky;
		return Math.sqrt(n * n + r * r);
	}
	pointOnLine(e, t) {
		let n = Infinity, r, i, a, o;
		for (let s = 0; s < e.length - 1; s++) {
			let c = e[s][0], l = e[s][1], u = this.wrap(e[s + 1][0] - c) * this.kx, d = (e[s + 1][1] - l) * this.ky, f = 0;
			(u !== 0 || d !== 0) && (f = (this.wrap(t[0] - c) * this.kx * u + (t[1] - l) * this.ky * d) / (u * u + d * d), f > 1 ? (c = e[s + 1][0], l = e[s + 1][1]) : f > 0 && (c += u / this.kx * f, l += d / this.ky * f)), u = this.wrap(t[0] - c) * this.kx, d = (t[1] - l) * this.ky;
			let p = u * u + d * d;
			p < n && (n = p, r = c, i = l, a = s, o = f);
		}
		return {
			point: [r, i],
			index: a,
			t: Math.max(0, Math.min(1, o))
		};
	}
	wrap(e) {
		for (; e < -180;) e += 360;
		for (; e > 180;) e -= 360;
		return e;
	}
}, Bl = 100, Vl = 50;
function Hl(e, t) {
	return t[0] - e[0];
}
function Ul(e) {
	return e[1] - e[0] + 1;
}
function Wl(e, t) {
	return e[1] >= e[0] && e[1] < t;
}
function Gl(e, t) {
	if (e[0] > e[1]) return [null, null];
	let n = Ul(e);
	if (t) {
		if (n === 2) return [e, null];
		let t = Math.floor(n / 2);
		return [[e[0], e[0] + t], [e[0] + t, e[1]]];
	}
	if (n === 1) return [e, null];
	let r = Math.floor(n / 2) - 1;
	return [[e[0], e[0] + r], [e[0] + r + 1, e[1]]];
}
function Kl(e, t) {
	if (!Wl(t, e.length)) return [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let r = t[0]; r <= t[1]; ++r) ml(n, e[r]);
	return n;
}
function ql(e) {
	let t = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let n of e) for (let e of n) ml(t, e);
	return t;
}
function Jl(e) {
	return e[0] !== -Infinity && e[1] !== -Infinity && e[2] !== Infinity && e[3] !== Infinity;
}
function Yl(e, t, n) {
	if (!Jl(e) || !Jl(t)) return NaN;
	let r = 0, i = 0;
	return e[2] < t[0] && (r = t[0] - e[2]), e[0] > t[2] && (r = e[0] - t[2]), e[1] > t[3] && (i = e[1] - t[3]), e[3] < t[1] && (i = t[1] - e[3]), n.distance([0, 0], [r, i]);
}
function Xl(e, t, n) {
	let r = n.pointOnLine(t, e);
	return n.distance(e, r.point);
}
function Zl(e, t, n, r, i) {
	let a = Math.min(Xl(e, [n, r], i), Xl(t, [n, r], i)), o = Math.min(Xl(n, [e, t], i), Xl(r, [e, t], i));
	return Math.min(a, o);
}
function Ql(e, t, n, r, i) {
	if (!(Wl(t, e.length) && Wl(r, n.length))) return Infinity;
	let a = Infinity;
	for (let o = t[0]; o < t[1]; ++o) {
		let t = e[o], s = e[o + 1];
		for (let e = r[0]; e < r[1]; ++e) {
			let r = n[e], o = n[e + 1];
			if (vl(t, s, r, o)) return 0;
			a = Math.min(a, Zl(t, s, r, o, i));
		}
	}
	return a;
}
function $l(e, t, n, r, i) {
	if (!(Wl(t, e.length) && Wl(r, n.length))) return NaN;
	let a = Infinity;
	for (let o = t[0]; o <= t[1]; ++o) for (let t = r[0]; t <= r[1]; ++t) if (a = Math.min(a, i.distance(e[o], n[t])), a === 0) return a;
	return a;
}
function eu(e, t, n) {
	if (bl(e, t, !0)) return 0;
	let r = Infinity;
	for (let i of t) {
		let t = i[0], a = i[i.length - 1];
		if (t !== a && (r = Math.min(r, Xl(e, [a, t], n)), r === 0)) return r;
		let o = n.pointOnLine(i, e);
		if (r = Math.min(r, n.distance(e, o.point)), r === 0) return r;
	}
	return r;
}
function tu(e, t, n, r) {
	if (!Wl(t, e.length)) return NaN;
	for (let r = t[0]; r <= t[1]; ++r) if (bl(e[r], n, !0)) return 0;
	let i = Infinity;
	for (let a = t[0]; a < t[1]; ++a) {
		let t = e[a], o = e[a + 1];
		for (let e of n) for (let n = 0, a = e.length, s = a - 1; n < a; s = n++) {
			let a = e[s], c = e[n];
			if (vl(t, o, a, c)) return 0;
			i = Math.min(i, Zl(t, o, a, c, r));
		}
	}
	return i;
}
function nu(e, t) {
	for (let n of e) for (let e of n) if (bl(e, t, !0)) return !0;
	return !1;
}
function ru(e, t, n, r = Infinity) {
	let i = ql(e), a = ql(t);
	if (r !== Infinity && Yl(i, a, n) >= r) return r;
	if (hl(i, a)) {
		if (nu(e, t)) return 0;
	} else if (nu(t, e)) return 0;
	let o = Infinity;
	for (let r of e) for (let e = 0, i = r.length, a = i - 1; e < i; a = e++) {
		let i = r[a], s = r[e];
		for (let e of t) for (let t = 0, r = e.length, a = r - 1; t < r; a = t++) {
			let r = e[a], c = e[t];
			if (vl(i, s, r, c)) return 0;
			o = Math.min(o, Zl(i, s, r, c, n));
		}
	}
	return o;
}
function iu(e, t, n, r, i, a) {
	if (!a) return;
	let o = Yl(Kl(r, a), i, n);
	o < t && e.push([
		o,
		a,
		[0, 0]
	]);
}
function au(e, t, n, r, i, a, o) {
	if (!a || !o) return;
	let s = Yl(Kl(r, a), Kl(i, o), n);
	s < t && e.push([
		s,
		a,
		o
	]);
}
function ou(e, t, n, r, i = Infinity) {
	let a = Math.min(r.distance(e[0], n[0][0]), i);
	if (a === 0) return a;
	let o = new Fl([[
		0,
		[0, e.length - 1],
		[0, 0]
	]], Hl), s = ql(n);
	for (; o.length > 0;) {
		let i = o.pop();
		if (i[0] >= a) continue;
		let c = i[1], l = t ? Vl : Bl;
		if (Ul(c) <= l) {
			if (!Wl(c, e.length)) return NaN;
			if (t) {
				let t = tu(e, c, n, r);
				if (isNaN(t) || t === 0) return t;
				a = Math.min(a, t);
			} else for (let t = c[0]; t <= c[1]; ++t) {
				let i = eu(e[t], n, r);
				if (a = Math.min(a, i), a === 0) return 0;
			}
		} else {
			let n = Gl(c, t);
			iu(o, a, r, e, s, n[0]), iu(o, a, r, e, s, n[1]);
		}
	}
	return a;
}
function su(e, t, n, r, i, a = Infinity) {
	let o = Math.min(a, i.distance(e[0], n[0]));
	if (o === 0) return o;
	let s = new Fl([[
		0,
		[0, e.length - 1],
		[0, n.length - 1]
	]], Hl);
	for (; s.length > 0;) {
		let a = s.pop();
		if (a[0] >= o) continue;
		let c = a[1], l = a[2], u = t ? Vl : Bl, d = r ? Vl : Bl;
		if (Ul(c) <= u && Ul(l) <= d) {
			if (!Wl(c, e.length) && Wl(l, n.length)) return NaN;
			let a;
			if (t && r) a = Ql(e, c, n, l, i), o = Math.min(o, a);
			else if (t && !r) {
				let t = e.slice(c[0], c[1] + 1);
				for (let e = l[0]; e <= l[1]; ++e) if (a = Xl(n[e], t, i), o = Math.min(o, a), o === 0) return o;
			} else if (!t && r) {
				let t = n.slice(l[0], l[1] + 1);
				for (let n = c[0]; n <= c[1]; ++n) if (a = Xl(e[n], t, i), o = Math.min(o, a), o === 0) return o;
			} else a = $l(e, c, n, l, i), o = Math.min(o, a);
		} else {
			let a = Gl(c, t), u = Gl(l, r);
			au(s, o, i, e, n, a[0], u[0]), au(s, o, i, e, n, a[0], u[1]), au(s, o, i, e, n, a[1], u[0]), au(s, o, i, e, n, a[1], u[1]);
		}
	}
	return o;
}
function cu(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => ll([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new zl(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, su(r, !1, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, su(r, !1, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, ou(r, !1, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function lu(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => ll([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new zl(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, su(r, !0, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, su(r, !0, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, ou(r, !0, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function uu(e, t) {
	let n = e.geometry();
	if (n.length === 0 || n[0].length === 0) return NaN;
	let r = xc(n, 0).map((t) => t.map((t) => t.map((t) => ll([t.x, t.y], e.canonical)))), i = new zl(r[0][0][0][1]), a = Infinity;
	for (let e of t) for (let t of r) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, ou([e.coordinates], !1, t, i, a));
				break;
			case "LineString":
				a = Math.min(a, ou(e.coordinates, !0, t, i, a));
				break;
			case "Polygon": a = Math.min(a, ru(t, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function du(e) {
	return e.type === "MultiPolygon" ? e.coordinates.map((e) => ({
		type: "Polygon",
		coordinates: e
	})) : e.type === "MultiLineString" ? e.coordinates.map((e) => ({
		type: "LineString",
		coordinates: e
	})) : e.type === "MultiPoint" ? e.coordinates.map((e) => ({
		type: "Point",
		coordinates: e
	})) : [e];
}
var fu = class e {
	constructor(e, t) {
		this.type = G, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'distance' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (oc(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") return new e(n, n.features.map((e) => du(e.geometry)).flat());
			if (n.type === "Feature") return new e(n, du(n.geometry));
			if ("type" in n && "coordinates" in n) return new e(n, du(n));
		}
		return n.error("'distance' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return cu(e, this.geometries);
			if (e.geometryType() === "LineString") return lu(e, this.geometries);
			if (e.geometryType() === "Polygon") return uu(e, this.geometries);
		}
		return NaN;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, pu = class e {
	constructor(e) {
		let t = null;
		for (let n of e) if (!t) t = n.type;
		else if (t === n.type) continue;
		else {
			t = J;
			break;
		}
		this.type = us(t ?? J, e.length), this.arr = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'semiliteral' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!oc(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = sc(r);
		if (i.kind === "array") {
			let t = r, i = n.concat(1), a = [];
			for (let e = 0; e < t.length; e++) {
				let n = i.parse(t[e], e, J);
				if (!n) return null;
				a.push(n);
			}
			return new e(a);
		}
		return new lc(i, r);
	}
	evaluate(e) {
		return this.arr.map((t) => t.evaluate(e));
	}
	eachChild(e) {
		this.arr.forEach(e);
	}
	outputDefined() {
		return this.arr.every((e) => e.outputDefined());
	}
}, mu = class e {
	constructor(e) {
		this.key = e, this.type = J;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = t[1];
		return r == null ? n.error("Global state property must be defined.") : typeof r == "string" ? new e(r) : n.error(`Global state property must be string, but found ${typeof t[1]} instead.`);
	}
	evaluate(e) {
		let t = e.globals?.globalState;
		return !t || Object.keys(t).length === 0 ? null : Ls(t, this.key) ?? null;
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, hu = {
	"==": Zc,
	"!=": Qc,
	">": el,
	"<": $c,
	">=": nl,
	"<=": tl,
	array: Tc,
	at: Ac,
	boolean: Tc,
	case: Pc,
	coalesce: Ic,
	collator: rl,
	format: _c,
	image: al,
	in: jc,
	"index-of": Mc,
	interpolate: hc,
	"interpolate-hcl": hc,
	"interpolate-lab": hc,
	length: ol,
	let: Oc,
	literal: lc,
	match: Nc,
	number: Tc,
	"number-format": il,
	object: Tc,
	semiliteral: pu,
	slice: Fc,
	step: pc,
	string: Tc,
	"to-boolean": Dc,
	"to-color": Dc,
	"to-number": Dc,
	"to-string": Dc,
	var: kc,
	within: Pl,
	distance: fu,
	"global-state": mu
}, gu = class extends Error {
	constructor(e, t) {
		super(t), this.message = t, this.key = e;
	}
}, _u = class e {
	constructor(e, t = []) {
		this.parent = e, this.bindings = {};
		for (let [e, n] of t) this.bindings[e] = n;
	}
	concat(t) {
		return new e(this, t);
	}
	get(e) {
		if (this.bindings[e]) return this.bindings[e];
		if (this.parent) return this.parent.get(e);
		throw Error(`${e} not found in scope.`);
	}
	has(e) {
		return this.bindings[e] ? !0 : this.parent ? this.parent.has(e) : !1;
	}
}, vu = class e {
	constructor(e, t, n = [], r, i = new _u(), a = []) {
		this.registry = e, this.path = n, this.key = n.map((e) => `[${e}]`).join(""), this.scope = i, this.errors = a, this.expectedType = r, this._isConstant = t;
	}
	parse(e, t, n, r, i = {}) {
		return t == null ? this._parse(e, i) : this.concat(t, n, r)._parse(e, i);
	}
	_parse(e, t) {
		(e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number") && (e = ["literal", e]);
		let n = this.key;
		function r(e, t, r) {
			return r === "assert" ? new Tc(t, [e], n) : r === "coerce" ? new Dc(t, [e], n) : e;
		}
		if (Array.isArray(e)) {
			if (e.length === 0) return this.error("Expected an array with at least one element. If you wanted a literal array, use [\"literal\", []].");
			let n = e[0];
			if (typeof n != "string") return this.error(`Expression name must be a string, but found ${typeof n} instead. If you wanted a literal array, use ["literal", [...]].`, 0), null;
			let i = this.registry[n];
			if (i) {
				let n = i.parse(e, this);
				if (!n) return null;
				if (this.expectedType) {
					let e = this.expectedType, i = n.type;
					if ((e.kind === "string" || e.kind === "number" || e.kind === "boolean" || e.kind === "object" || e.kind === "array") && i.kind === "value") n = r(n, e, t.typeAnnotation || "assert");
					else if (e.kind === "projectionDefinition" && [
						"string",
						"array",
						"value"
					].includes(i.kind) || [
						"color",
						"formatted",
						"resolvedImage"
					].includes(e.kind) && ["value", "string"].includes(i.kind) || ["padding", "numberArray"].includes(e.kind) && [
						"value",
						"number",
						"array"
					].includes(i.kind) || e.kind === "colorArray" && [
						"value",
						"string",
						"array"
					].includes(i.kind) || e.kind === "variableAnchorOffsetCollection" && ["value", "array"].includes(i.kind)) n = r(n, e, t.typeAnnotation || "coerce");
					else if (this.checkSubtype(e, i)) return null;
				}
				if (!(n instanceof lc) && n.type.kind !== "resolvedImage" && this._isConstant(n)) {
					let e = new dc();
					try {
						n = new lc(n.type, n.evaluate(e));
					} catch (e) {
						return this.error(e.message), null;
					}
				}
				return n;
			}
			return this.error(`Unknown expression "${n}". If you wanted a literal array, use ["literal", [...]].`, 0);
		}
		return e === void 0 ? this.error("'undefined' value invalid. Use null instead.") : typeof e == "object" ? this.error("Bare objects invalid. Use [\"literal\", {...}] instead.") : this.error(`Expected an array, but found ${typeof e} instead.`);
	}
	concat(t, n, r) {
		let i = typeof t == "number" ? this.path.concat(t) : this.path, a = r ? this.scope.concat(r) : this.scope;
		return new e(this.registry, this._isConstant, i, n || null, a, this.errors);
	}
	error(e, ...t) {
		let n = `${this.key}${t.map((e) => `[${e}]`).join("")}`;
		this.errors.push(new gu(n, e));
	}
	checkSubtype(e, t) {
		let n = ps(e, t);
		return n && this.error(n), n;
	}
}, yu = class e {
	constructor(e, t, n, r, i) {
		this.name = e, this.type = t, this._evaluate = n, this.args = r, this.key = i;
	}
	evaluate(e) {
		return this._evaluate(e, this.args, this.key);
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return !1;
	}
	static parse(t, n) {
		let r = t[0], i = e.definitions[r];
		if (!i) return n.error(`Unknown expression "${r}". If you wanted a literal array, use ["literal", [...]].`, 0);
		let a = Array.isArray(i) ? i[0] : i.type, o = Array.isArray(i) ? [[i[1], i[2]]] : i.overloads, s = o.filter(([e]) => !Array.isArray(e) || e.length === t.length - 1), c = null;
		for (let [i, o] of s) {
			c = new vu(n.registry, Eu, n.path, null, n.scope);
			let s = [], l = !1;
			for (let e = 1; e < t.length; e++) {
				let n = t[e], r = Array.isArray(i) ? i[e - 1] : i.type, a = c.parse(n, 1 + s.length, r);
				if (!a) {
					l = !0;
					break;
				}
				s.push(a);
			}
			if (!l) {
				if (Array.isArray(i) && i.length !== s.length) c.error(`Expected ${i.length} arguments, but found ${s.length} instead.`);
				else {
					for (let e = 0; e < s.length; e++) {
						let t = Array.isArray(i) ? i[e] : i.type, n = s[e];
						c.concat(e + 1).checkSubtype(t, n.type);
					}
					if (c.errors.length === 0) return new e(r, a, o, s, n.key);
				}
			}
		}
		if (s.length === 1) n.errors.push(...c.errors);
		else {
			let e = (s.length ? s : o).map(([e]) => Tu(e)).join(" | "), r = [];
			for (let e = 1; e < t.length; e++) {
				let i = n.parse(t[e], 1 + r.length);
				if (!i) return null;
				r.push(ds(i.type));
			}
			n.error(`Expected arguments of type ${e}, but found (${r.join(", ")}) instead.`);
		}
		return null;
	}
	static register(t, n) {
		e.definitions = n;
		for (let r in n) t[r] = e;
	}
};
function bu(e, [t, n, r, i], a) {
	t = t.evaluate(e), n = n.evaluate(e), r = r.evaluate(e);
	let o = i ? i.evaluate(e) : 1, s = ac(t, n, r, o);
	if (s) throw new $s(s, a);
	return new Ks(t / 255, n / 255, r / 255, o, !1);
}
function xu(e, t) {
	return e in t && t[e] !== void 0;
}
function Su(e, t) {
	let n = t[e];
	return n === void 0 ? null : n;
}
function Cu(e, t, n, r) {
	for (; n <= r;) {
		let i = n + r >> 1;
		if (t[i] === e) return !0;
		t[i] > e ? r = i - 1 : n = i + 1;
	}
	return !1;
}
function wu(e) {
	return { type: e };
}
yu.register(hu, {
	error: [
		ns,
		[K],
		(e, [t], n) => {
			throw new $s(t.evaluate(e), n);
		}
	],
	typeof: [
		K,
		[J],
		(e, [t]) => ds(sc(t.evaluate(e)))
	],
	"to-rgba": [
		us(G, 4),
		[$o],
		(e, [t]) => {
			let [n, r, i, a] = t.evaluate(e).rgb;
			return [
				n * 255,
				r * 255,
				i * 255,
				a
			];
		}
	],
	rgb: [
		$o,
		[
			G,
			G,
			G
		],
		bu
	],
	rgba: [
		$o,
		[
			G,
			G,
			G,
			G
		],
		bu
	],
	has: {
		type: q,
		overloads: [[[K], (e, [t]) => xu(t.evaluate(e), e.properties())], [[K, ts], (e, [t, n]) => xu(t.evaluate(e), n.evaluate(e))]]
	},
	get: {
		type: J,
		overloads: [[[K], (e, [t]) => Su(t.evaluate(e), e.properties())], [[K, ts], (e, [t, n]) => Su(t.evaluate(e), n.evaluate(e))]]
	},
	"feature-state": [
		J,
		[K],
		(e, [t]) => Su(t.evaluate(e), e.featureState || {})
	],
	properties: [
		ts,
		[],
		(e) => e.properties()
	],
	"geometry-type": [
		K,
		[],
		(e) => e.geometryType()
	],
	id: [
		J,
		[],
		(e) => e.id()
	],
	zoom: [
		G,
		[],
		(e) => e.globals.zoom
	],
	"heatmap-density": [
		G,
		[],
		(e) => e.globals.heatmapDensity || 0
	],
	elevation: [
		G,
		[],
		(e) => e.globals.elevation || 0
	],
	"line-progress": [
		G,
		[],
		(e) => e.globals.lineProgress || 0
	],
	accumulated: [
		J,
		[],
		(e) => e.globals.accumulated === void 0 ? null : e.globals.accumulated
	],
	"+": [
		G,
		wu(G),
		(e, t) => {
			let n = 0;
			for (let r of t) n += r.evaluate(e);
			return n;
		}
	],
	"*": [
		G,
		wu(G),
		(e, t) => {
			let n = 1;
			for (let r of t) n *= r.evaluate(e);
			return n;
		}
	],
	"-": {
		type: G,
		overloads: [[[G, G], (e, [t, n]) => t.evaluate(e) - n.evaluate(e)], [[G], (e, [t]) => -t.evaluate(e)]]
	},
	"/": [
		G,
		[G, G],
		(e, [t, n]) => t.evaluate(e) / n.evaluate(e)
	],
	"%": [
		G,
		[G, G],
		(e, [t, n]) => t.evaluate(e) % n.evaluate(e)
	],
	ln2: [
		G,
		[],
		() => Math.LN2
	],
	pi: [
		G,
		[],
		() => Math.PI
	],
	e: [
		G,
		[],
		() => Math.E
	],
	"^": [
		G,
		[G, G],
		(e, [t, n]) => t.evaluate(e) ** +n.evaluate(e)
	],
	sqrt: [
		G,
		[G],
		(e, [t]) => Math.sqrt(t.evaluate(e))
	],
	log10: [
		G,
		[G],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN10
	],
	ln: [
		G,
		[G],
		(e, [t]) => Math.log(t.evaluate(e))
	],
	log2: [
		G,
		[G],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN2
	],
	sin: [
		G,
		[G],
		(e, [t]) => Math.sin(t.evaluate(e))
	],
	cos: [
		G,
		[G],
		(e, [t]) => Math.cos(t.evaluate(e))
	],
	tan: [
		G,
		[G],
		(e, [t]) => Math.tan(t.evaluate(e))
	],
	asin: [
		G,
		[G],
		(e, [t]) => Math.asin(t.evaluate(e))
	],
	acos: [
		G,
		[G],
		(e, [t]) => Math.acos(t.evaluate(e))
	],
	atan: [
		G,
		[G],
		(e, [t]) => Math.atan(t.evaluate(e))
	],
	min: [
		G,
		wu(G),
		(e, t) => Math.min(...t.map((t) => t.evaluate(e)))
	],
	max: [
		G,
		wu(G),
		(e, t) => Math.max(...t.map((t) => t.evaluate(e)))
	],
	abs: [
		G,
		[G],
		(e, [t]) => Math.abs(t.evaluate(e))
	],
	round: [
		G,
		[G],
		(e, [t]) => {
			let n = t.evaluate(e);
			return n < 0 ? -Math.round(-n) : Math.round(n);
		}
	],
	floor: [
		G,
		[G],
		(e, [t]) => Math.floor(t.evaluate(e))
	],
	ceil: [
		G,
		[G],
		(e, [t]) => Math.ceil(t.evaluate(e))
	],
	"filter-==": [
		q,
		[K, J],
		(e, [t, n]) => e.properties()[t.value] === n.value
	],
	"filter-id-==": [
		q,
		[J],
		(e, [t]) => e.id() === t.value
	],
	"filter-type-==": [
		q,
		[K],
		(e, [t]) => e.geometryType() === t.value
	],
	"filter-<": [
		q,
		[K, J],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r < i;
		}
	],
	"filter-id-<": [
		q,
		[J],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n < r;
		}
	],
	"filter->": [
		q,
		[K, J],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r > i;
		}
	],
	"filter-id->": [
		q,
		[J],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n > r;
		}
	],
	"filter-<=": [
		q,
		[K, J],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r <= i;
		}
	],
	"filter-id-<=": [
		q,
		[J],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n <= r;
		}
	],
	"filter->=": [
		q,
		[K, J],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r >= i;
		}
	],
	"filter-id->=": [
		q,
		[J],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n >= r;
		}
	],
	"filter-has": [
		q,
		[J],
		(e, [t]) => {
			let n = t.value, r = e.properties();
			return n in r && r[n] !== void 0;
		}
	],
	"filter-has-id": [
		q,
		[],
		(e) => e.id() !== null && e.id() !== void 0
	],
	"filter-type-in": [
		q,
		[us(K)],
		(e, [t]) => t.value.indexOf(e.geometryType()) >= 0
	],
	"filter-id-in": [
		q,
		[us(J)],
		(e, [t]) => t.value.indexOf(e.id()) >= 0
	],
	"filter-in-small": [
		q,
		[K, us(J)],
		(e, [t, n]) => n.value.indexOf(e.properties()[t.value]) >= 0
	],
	"filter-in-large": [
		q,
		[K, us(J)],
		(e, [t, n]) => Cu(e.properties()[t.value], n.value, 0, n.value.length - 1)
	],
	all: {
		type: q,
		overloads: [[[q, q], (e, [t, n]) => t.evaluate(e) && n.evaluate(e)], [wu(q), (e, t) => {
			for (let n of t) if (!n.evaluate(e)) return !1;
			return !0;
		}]]
	},
	any: {
		type: q,
		overloads: [[[q, q], (e, [t, n]) => t.evaluate(e) || n.evaluate(e)], [wu(q), (e, t) => {
			for (let n of t) if (n.evaluate(e)) return !0;
			return !1;
		}]]
	},
	"!": [
		q,
		[q],
		(e, [t]) => !t.evaluate(e)
	],
	"is-supported-script": [
		q,
		[K],
		(e, [t]) => {
			let n = e.globals && e.globals.isSupportedScript;
			return !n || n(t.evaluate(e));
		}
	],
	upcase: [
		K,
		[K],
		(e, [t]) => t.evaluate(e).toUpperCase()
	],
	downcase: [
		K,
		[K],
		(e, [t]) => t.evaluate(e).toLowerCase()
	],
	concat: [
		K,
		wu(J),
		(e, t) => t.map((t) => cc(t.evaluate(e))).join("")
	],
	split: [
		us(K),
		[K, K],
		(e, [t, n]) => t.evaluate(e).split(n.evaluate(e))
	],
	join: [
		K,
		[us(K), K],
		(e, [t, n]) => t.evaluate(e).join(n.evaluate(e))
	],
	"resolved-locale": [
		K,
		[rs],
		(e, [t]) => t.evaluate(e).resolvedLocale()
	]
});
function Tu(e) {
	return Array.isArray(e) ? `(${e.map(ds).join(", ")})` : `(${ds(e.type)}...)`;
}
function Eu(e) {
	if (e instanceof kc) return Eu(e.boundExpression);
	if (e instanceof yu && e.name === "error" || e instanceof rl || e instanceof Pl || e instanceof fu || e instanceof mu) return !1;
	let t = e instanceof Dc || e instanceof Tc, n = !0;
	return e.eachChild((e) => {
		n &&= t ? Eu(e) : e instanceof lc;
	}), n ? Du(e) && ku(e, [
		"zoom",
		"heatmap-density",
		"elevation",
		"line-progress",
		"accumulated",
		"is-supported-script"
	]) : !1;
}
function Du(e) {
	if (e instanceof yu && (e.name === "get" && e.args.length === 1 || e.name === "feature-state" || e.name === "has" && e.args.length === 1 || e.name === "properties" || e.name === "geometry-type" || e.name === "id" || /^filter-/.test(e.name)) || e instanceof Pl || e instanceof fu) return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !Du(e) && (t = !1);
	}), t;
}
function Ou(e) {
	if (e instanceof yu && e.name === "feature-state") return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !Ou(e) && (t = !1);
	}), t;
}
function ku(e, t) {
	if (e instanceof yu && t.indexOf(e.name) >= 0) return !1;
	let n = !0;
	return e.eachChild((e) => {
		n && !ku(e, t) && (n = !1);
	}), n;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/properties.mjs
function Au(e) {
	return e["property-type"] === "data-driven" || e["property-type"] === "cross-faded-data-driven";
}
function ju(e) {
	return !!e.expression && e.expression.parameters.indexOf("zoom") > -1;
}
function Mu(e) {
	return !!e.expression && e.expression.interpolated;
}
var Nu = /^(.*)-transition$/;
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/extend.mjs
function Pu(e, ...t) {
	for (let n of t) for (let t in n) e[t] = n[t];
	return e;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/get_type.mjs
function Y(e) {
	return e instanceof Number ? "number" : e instanceof String ? "string" : e instanceof Boolean ? "boolean" : Array.isArray(e) ? "array" : e === null ? "null" : typeof e;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/function/index.mjs
function Fu(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && sc(e) === ts;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/result.mjs
function Iu(e) {
	return {
		result: "success",
		value: e
	};
}
function Lu(e) {
	return {
		result: "error",
		value: e
	};
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/expression/index.mjs
var Ru = class {
	constructor(e, t, n, r) {
		this.expression = e, this._warningHistory = {}, this._evaluator = new dc(), this._defaultValue = n ? Yu(n) : null, this._enumValues = n && n.type === "enum" ? n.values : null, this._globalState = r, this._rootKey = t;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Xu(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t, this._evaluator.featureState = n, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a, this.expression.evaluate(this._evaluator);
	}
	evaluate(e, t, n, r, i, a) {
		this._globalState && (e = Xu(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t || null, this._evaluator.featureState = n || null, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a || null;
		try {
			let e = this.expression.evaluate(this._evaluator);
			if (e == null || typeof e == "number" && e !== e) return this._defaultValue;
			if (this._enumValues && !(e in this._enumValues)) throw new $s(`Expected value to be one of ${Object.keys(this._enumValues).map((e) => JSON.stringify(e)).join(", ")}, but found ${JSON.stringify(e)} instead.`, "");
			return e;
		} catch (e) {
			let t = e instanceof $s ? e.path : "", n = `${t}|${e.message}`;
			return this._warningHistory[n] || (this._warningHistory[n] = !0, typeof console < "u" && console.warn(zu(this._rootKey, t, e.message, this._defaultValue))), this._defaultValue;
		}
	}
};
function zu(e, t, n, r) {
	return `${e}${t}: ${n}${r == null ? "" : ` Falling back to ${String(r)}.`}`;
}
function Bu(e) {
	if (!e) throw Error("rootKey must identify the location of the expression in the style JSON, e.g. \"layers[3].paint.line-width\".");
}
function Vu(e) {
	return Array.isArray(e) && e.length > 0 && typeof e[0] == "string" && e[0] in hu;
}
function Hu(e, t, n, r) {
	Bu(t);
	let i = new vu(hu, Eu, [], n ? Ju(n) : void 0), a = i.parse(e, void 0, void 0, void 0, n && n.type === "string" ? { typeAnnotation: "coerce" } : void 0);
	return a ? Iu(new Ru(a, t, n, r)) : Lu(i.errors);
}
var Uu = class {
	constructor(e, t, n) {
		this.kind = e, this._styleExpression = t, this.isStateDependent = e !== "constant" && !Ou(t.expression), this.globalStateRefs = qu(t.expression), this._globalState = n;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Xu(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = Xu(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
}, Wu = class {
	constructor(e, t, n, r, i) {
		this.kind = e, this.zoomStops = n, this._styleExpression = t, this.isStateDependent = e !== "camera" && !Ou(t.expression), this.globalStateRefs = qu(t.expression), this.interpolationType = r, this._globalState = i;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Xu(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = Xu(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
	interpolationFactor(e, t, n) {
		return this.interpolationType ? hc.interpolationFactor(this.interpolationType, e, t, n) : 0;
	}
};
function Gu(e, t, n, r) {
	let i = Hu(e, t, n, r);
	if (i.result === "error") return i;
	let a = i.value.expression, o = Du(a);
	if (!o && !Au(n)) return Lu([new gu("", "data expressions not supported")]);
	let s = ku(a, ["zoom"]);
	if (!s && !ju(n)) return Lu([new gu("", "zoom expressions not supported")]);
	let c = Ku(a);
	if (!c && !s) return Lu([new gu("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.")]);
	if (c instanceof gu) return Lu([c]);
	if (c instanceof hc && !Mu(n)) return Lu([new gu("", "\"interpolate\" expressions cannot be used with this property")]);
	if (!c) return Iu(o ? new Uu("constant", i.value, r) : new Uu("source", i.value, r));
	let l = c instanceof hc ? c.interpolation : void 0;
	return Iu(o ? new Wu("camera", i.value, c.labels, l, r) : new Wu("composite", i.value, c.labels, l, r));
}
function Ku(e, t = /* @__PURE__ */ new Map()) {
	if (t.has(e)) return t.get(e);
	let n = null;
	if (e instanceof Oc) n = Ku(e.result, t);
	else if (e instanceof Ic) {
		for (let r of e.args) if (n = Ku(r, t), n) break;
	} else (e instanceof pc || e instanceof hc) && e.input instanceof yu && e.input.name === "zoom" && (n = e);
	return n instanceof gu ? (t.set(e, n), n) : (e.eachChild((e) => {
		let r = Ku(e, t);
		r instanceof gu ? n = r : !n && r ? n = new gu("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.") : n && r && n !== r && (n = new gu("", "Only one zoom-based \"step\" or \"interpolate\" subexpression may be used in an expression."));
	}), t.set(e, n), n);
}
function qu(e, t = /* @__PURE__ */ new Set()) {
	return e instanceof mu && t.add(e.key), e.eachChild((e) => {
		qu(e, t);
	}), t;
}
function Ju(e) {
	let t = {
		color: $o,
		string: K,
		number: G,
		enum: K,
		boolean: q,
		formatted: is,
		padding: as,
		numberArray: ss,
		colorArray: os,
		projectionDefinition: es,
		resolvedImage: cs,
		variableAnchorOffsetCollection: ls
	};
	return e.type === "array" ? us(t[e.value] || J, e.length) : t[e.type];
}
function Yu(e) {
	if (e.type === "color" && Fu(e.default)) return new Ks(0, 0, 0, 0);
	switch (e.type) {
		case "color": return Ks.parse(e.default) || null;
		case "padding": return Xs.parse(e.default) || null;
		case "numberArray": return Zs.parse(e.default) || null;
		case "colorArray": return Qs.parse(e.default) || null;
		case "variableAnchorOffsetCollection": return tc.parse(e.default) || null;
		case "projectionDefinition": return rc.parse(e.default) || null;
		default: return e.default === void 0 ? null : e.default;
	}
}
function Xu(e, t) {
	let { zoom: n, heatmapDensity: r, elevation: i, lineProgress: a, isSupportedScript: o, accumulated: s } = e ?? {};
	return {
		zoom: n,
		heatmapDensity: r,
		elevation: i,
		lineProgress: a,
		isSupportedScript: o,
		accumulated: s,
		globalState: t
	};
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/feature_filter/index.mjs
function Zu(e) {
	let t = !1;
	for (let n of e) {
		let e = Qu(n);
		if (e === "expression") return "expression";
		e === "legacy" && (t = !0);
	}
	return t ? "legacy" : "neutral";
}
function Qu(e) {
	if (typeof e == "boolean") return "neutral";
	if (!Array.isArray(e) || e.length === 0) return "legacy";
	switch (e[0]) {
		case "has": return e.length < 2 || e[1] === "$id" || e[1] === "$type" ? "legacy" : e.length === 2 ? "neutral" : "expression";
		case "in": return e.length >= 3 && (typeof e[1] != "string" || Array.isArray(e[2])) ? "expression" : "legacy";
		case "!in":
		case "!has": return "legacy";
		case "==":
		case "!=":
		case ">":
		case ">=":
		case "<":
		case "<=": return e.length !== 3 || Array.isArray(e[1]) || Array.isArray(e[2]) ? "expression" : "legacy";
		case "none": return "legacy";
		case "any":
		case "all": return Zu(e.slice(1));
		default: return "expression";
	}
}
function $u(e) {
	return Qu(e) !== "legacy";
}
function ed(e) {
	return e === "$type" ? ["geometry-type"] : e === "$id" ? ["id"] : ["get", e];
}
function td(e) {
	switch (e[0]) {
		case "==":
		case "!=":
		case "<":
		case "<=":
		case ">":
		case ">=": return e.length !== 3 || typeof e[1] != "string" ? null : [
			e[0],
			ed(e[1]),
			e[2]
		];
		case "in":
		case "!in": {
			if (e.length < 2 || typeof e[1] != "string") return null;
			let t = [
				"in",
				ed(e[1]),
				["literal", e.slice(2)]
			];
			return e[0] === "!in" ? ["!", t] : t;
		}
		case "has":
		case "!has": {
			if (e.length !== 2 || typeof e[1] != "string" || e[1] === "$type" || e[1] === "$id") return null;
			let t = ["has", e[1]];
			return e[0] === "!has" ? ["!", t] : t;
		}
		default: return null;
	}
}
function nd(e) {
	if ((e[0] === "<" || e[0] === "<=" || e[0] === ">" || e[0] === ">=") && e[1] === "$type") return `"$type" cannot be use with operator "${e[0]}"`;
	let t = td(e);
	return t ? `Mixing deprecated filter syntax with expression syntax is not supported. Replace ${JSON.stringify(e)} with ${JSON.stringify(t)}.` : `Mixing deprecated filter syntax with expression syntax is not supported. Convert ${JSON.stringify(e)} to expression syntax.`;
}
function rd(e, t, n) {
	let r = n[e];
	return Array.isArray(r) ? $u(r) ? id(r, t.concat(e)) : {
		path: t.concat(e),
		legacyFilter: r
	} : null;
}
function id(e, t = []) {
	if (!Array.isArray(e) || e.length < 1) return null;
	switch (e[0]) {
		case "all":
		case "any":
		case "none":
			for (let n = 1; n < e.length; n++) {
				let r = rd(n, t, e);
				if (r) return r;
			}
			break;
		case "!": {
			let n = rd(1, t, e);
			if (n) return n;
			break;
		}
		case "case": for (let n = 1; n < e.length - 1; n += 2) {
			let r = rd(n, t, e);
			if (r) return r;
		}
	}
	return null;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_constants.mjs
function ad(e) {
	let t = e.key, n = e.value;
	return n ? [new W(t, n, "constants have been deprecated as of v8")] : [];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/unbundle_jsonlint.mjs
function od(e) {
	return e instanceof Number || e instanceof String || e instanceof Boolean ? e.valueOf() : e;
}
function sd(e) {
	if (Array.isArray(e)) return e.map(sd);
	if (e instanceof Object && !(e instanceof Number || e instanceof String || e instanceof Boolean)) {
		let t = {};
		for (let n in e) t[n] = sd(e[n]);
		return t;
	}
	return od(e);
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_object.mjs
function cd(e) {
	let t = e.key, n = e.value, r = e.valueSpec || {}, i = e.objectElementValidators || {}, a = e.style, o = e.styleSpec, s = e.validateSpec, c = [], l = Y(n);
	if (l !== "object") return [new W(t, n, `object expected, ${l} found`)];
	for (let e in n) {
		let l = e.split(".")[0], u = Ls(r, l) || r["*"], d;
		if (Ls(i, l)) d = i[l];
		else if (Ls(r, l)) {
			if (n[e] === void 0) continue;
			d = s;
		} else if (i["*"]) d = i["*"];
		else if (r["*"]) d = s;
		else {
			c.push(new W(t, n[e], `unknown property "${e}"`));
			continue;
		}
		c = c.concat(d({
			key: (t && `${t}.`) + e,
			value: n[e],
			valueSpec: u,
			style: a,
			styleSpec: o,
			object: n,
			objectKey: e,
			validateSpec: s
		}, n));
	}
	for (let e in r) i[e] || r[e].required && r[e].default === void 0 && n[e] === void 0 && c.push(new W(t, n, `missing required property "${e}"`));
	return c;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_array.mjs
function ld(e) {
	let t = e.value, n = e.valueSpec, r = e.validateSpec, i = e.style, a = e.styleSpec, o = e.key, s = e.arrayElementValidator || r;
	if (Y(t) !== "array") return [new W(o, t, `array expected, ${Y(t)} found`)];
	if (n.length && t.length !== n.length) return [new W(o, t, `array length ${n.length} expected, length ${t.length} found`)];
	let c = {
		type: n.value,
		values: n.values
	};
	a.$version < 7 && (c.function = n.function), Y(n.value) === "object" && (c = n.value);
	let l = [];
	for (let n = 0; n < t.length; n++) l = l.concat(s({
		array: t,
		arrayIndex: n,
		value: t[n],
		valueSpec: c,
		validateSpec: e.validateSpec,
		style: i,
		styleSpec: a,
		key: `${o}[${n}]`
	}));
	return l;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_number.mjs
function ud(e) {
	let t = e.key, n = e.value, r = e.valueSpec, i = Y(n);
	return i === "number" && n !== n && (i = "NaN"), i === "number" ? "minimum" in r && n < r.minimum ? [new W(t, n, `${n} is less than the minimum value ${r.minimum}`)] : "maximum" in r && n > r.maximum ? [new W(t, n, `${n} is greater than the maximum value ${r.maximum}`)] : [] : [new W(t, n, `number expected, ${i} found`)];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_function.mjs
function dd(e) {
	let t = e.valueSpec, n = od(e.value.type), r, i = {}, a, o, s = n !== "categorical" && e.value.property === void 0, c = !s, l = Y(e.value.stops) === "array" && Y(e.value.stops[0]) === "array" && Y(e.value.stops[0][0]) === "object", u = cd({
		key: e.key,
		value: e.value,
		valueSpec: e.styleSpec.function,
		validateSpec: e.validateSpec,
		style: e.style,
		styleSpec: e.styleSpec,
		objectElementValidators: {
			stops: d,
			default: m
		}
	});
	return n === "identity" && s && u.push(new W(e.key, e.value, "missing required property \"property\"")), n !== "identity" && !e.value.stops && u.push(new W(e.key, e.value, "missing required property \"stops\"")), n === "exponential" && e.valueSpec.expression && !Mu(e.valueSpec) && u.push(new W(e.key, e.value, "exponential functions not supported")), e.styleSpec.$version >= 8 && (c && !Au(e.valueSpec) ? u.push(new W(e.key, e.value, "property functions not supported")) : s && !ju(e.valueSpec) && u.push(new W(e.key, e.value, "zoom functions not supported"))), (n === "categorical" || l) && e.value.property === void 0 && u.push(new W(e.key, e.value, "\"property\" property is required")), u;
	function d(e) {
		if (n === "identity") return [new W(e.key, e.value, "identity function may not have a \"stops\" property")];
		let t = [], r = e.value;
		return t = t.concat(ld({
			key: e.key,
			value: r,
			valueSpec: e.valueSpec,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec,
			arrayElementValidator: f
		})), Y(r) === "array" && r.length === 0 && t.push(new W(e.key, r, "array must have at least one stop")), t;
	}
	function f(e) {
		let n = [], r = e.value, s = e.key;
		if (Y(r) !== "array") return [new W(s, r, `array expected, ${Y(r)} found`)];
		if (r.length !== 2) return [new W(s, r, `array length 2 expected, length ${r.length} found`)];
		if (l) {
			if (Y(r[0]) !== "object") return [new W(s, r, `object expected, ${Y(r[0])} found`)];
			if (r[0].zoom === void 0) return [new W(s, r, "object stop key must have zoom")];
			if (r[0].value === void 0) return [new W(s, r, "object stop key must have value")];
			if (o && o > od(r[0].zoom)) return [new W(s, r[0].zoom, "stop zoom values must appear in ascending order")];
			od(r[0].zoom) !== o && (o = od(r[0].zoom), a = void 0, i = {}), n = n.concat(cd({
				key: `${s}[0]`,
				value: r[0],
				valueSpec: { zoom: {} },
				validateSpec: e.validateSpec,
				style: e.style,
				styleSpec: e.styleSpec,
				objectElementValidators: {
					zoom: ud,
					value: p
				}
			}));
		} else n = n.concat(p({
			key: `${s}[0]`,
			value: r[0],
			valueSpec: {},
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		}, r));
		return Vu(sd(r[1])) ? n.concat([new W(`${s}[1]`, r[1], "expressions are not allowed in function stops.")]) : n.concat(e.validateSpec({
			key: `${s}[1]`,
			value: r[1],
			valueSpec: t,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		}));
	}
	function p(e, o) {
		let s = Y(e.value), c = od(e.value), l = e.value === null ? o : e.value;
		if (!r) r = s;
		else if (s !== r) return [new W(e.key, l, `${s} stop domain type must match previous stop domain type ${r}`)];
		if (s !== "number" && s !== "string" && s !== "boolean") return [new W(e.key, l, "stop domain value must be a number, string, or boolean")];
		if (s !== "number" && n !== "categorical") {
			let r = `number expected, ${s} found`;
			return Au(t) && n === void 0 && (r += "\nIf you intended to use a categorical function, specify `\"type\": \"categorical\"`."), [new W(e.key, l, r)];
		}
		return n === "categorical" && s === "number" && (!isFinite(c) || Math.floor(c) !== c) ? [new W(e.key, l, `integer expected, found ${c}`)] : n !== "categorical" && s === "number" && a !== void 0 && c < a ? [new W(e.key, l, "stop domain values must appear in ascending order")] : (a = c, n === "categorical" && c in i ? [new W(e.key, l, "stop domain values must be unique")] : (i[c] = !0, []));
	}
	function m(e) {
		return e.validateSpec({
			key: e.key,
			value: e.value,
			valueSpec: t,
			validateSpec: e.validateSpec,
			style: e.style,
			styleSpec: e.styleSpec
		});
	}
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_expression.mjs
function fd(e) {
	let t = (e.expressionContext === "property" ? Gu : Hu)(sd(e.value), e.key, e.valueSpec);
	if (t.result === "error") return t.value.map((t) => new W(`${e.key}${t.key}`, e.value, t.message));
	let n = t.value.expression || t.value._styleExpression.expression;
	if (e.expressionContext === "property" && e.propertyKey === "text-font" && !n.outputDefined()) return [new W(e.key, e.value, `Invalid data expression for "${e.propertyKey}". Output values must be contained as literals within the expression.`)];
	if (e.expressionContext === "property" && e.propertyType === "layout" && !Ou(n)) return [new W(e.key, e.value, "\"feature-state\" data expressions are not supported with layout properties.")];
	if (e.expressionContext === "filter" && !Ou(n)) return [new W(e.key, e.value, "\"feature-state\" data expressions are not supported with filters.")];
	if (e.expressionContext && e.expressionContext.indexOf("cluster") === 0) {
		if (!ku(n, ["zoom", "feature-state"])) return [new W(e.key, e.value, "\"zoom\" and \"feature-state\" expressions are not supported with cluster properties.")];
		if (e.expressionContext === "cluster-initial" && !Du(n)) return [new W(e.key, e.value, "Feature data expressions are not supported with initial expression part of cluster properties.")];
	}
	return [];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_boolean.mjs
function pd(e) {
	let t = e.value, n = e.key, r = Y(t);
	return r === "boolean" ? [] : [new W(n, t, `boolean expected, ${r} found`)];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_color.mjs
function md(e) {
	let t = e.key, n = e.value, r = Y(n);
	return r === "string" ? Ks.parse(String(n)) ? [] : [new W(t, n, `color expected, "${n}" found`)] : [new W(t, n, `color expected, ${r} found`)];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_enum.mjs
function hd(e) {
	let t = e.key, n = e.value, r = e.valueSpec, i = [];
	return Array.isArray(r.values) ? r.values.indexOf(od(n)) === -1 && i.push(new W(t, n, `expected one of [${r.values.join(", ")}], ${JSON.stringify(n)} found`)) : Object.keys(r.values).indexOf(od(n)) === -1 && i.push(new W(t, n, `expected one of [${Object.keys(r.values).join(", ")}], ${JSON.stringify(n)} found`)), i;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_filter.mjs
function gd(e, t) {
	let n = e;
	for (let e of t) n = n[e];
	return n;
}
function _d(e, t) {
	let n = id(t);
	return n ? [new W(`${e.key}${n.path.map((e) => `[${e}]`).join("")}`, gd(e.value, n.path), nd(n.legacyFilter), null, "warning")] : [];
}
function vd(e) {
	let t = sd(e.value);
	return $u(t) ? [..._d(e, t), ...fd(Pu({}, e, {
		expressionContext: "filter",
		valueSpec: { value: "boolean" }
	}))] : yd(e);
}
function yd(e) {
	let t = e.value, n = e.key;
	if (Y(t) !== "array") return [new W(n, t, `array expected, ${Y(t)} found`)];
	let r = e.styleSpec, i, a = [];
	if (t.length < 1) return [new W(n, t, "filter array must have at least 1 element")];
	switch (a = a.concat(hd({
		key: `${n}[0]`,
		value: t[0],
		valueSpec: r.filter_operator,
		style: e.style,
		styleSpec: e.styleSpec
	})), od(t[0])) {
		case "<":
		case "<=":
		case ">":
		case ">=": t.length >= 2 && od(t[1]) === "$type" && a.push(new W(n, t, `"$type" cannot be use with operator "${t[0]}"`));
		case "==":
		case "!=": t.length !== 3 && a.push(new W(n, t, `filter array for operator "${t[0]}" must have 3 elements`));
		case "in":
		case "!in":
			t.length >= 2 && (i = Y(t[1]), i !== "string" && a.push(new W(`${n}[1]`, t[1], `string expected, ${i} found`)));
			for (let o = 2; o < t.length; o++) i = Y(t[o]), od(t[1]) === "$type" ? a = a.concat(hd({
				key: `${n}[${o}]`,
				value: t[o],
				valueSpec: r.geometry_type,
				style: e.style,
				styleSpec: e.styleSpec
			})) : i !== "string" && i !== "number" && i !== "boolean" && a.push(new W(`${n}[${o}]`, t[o], `string, number, or boolean expected, ${i} found`));
			break;
		case "any":
		case "all":
		case "none":
			for (let r = 1; r < t.length; r++) a = a.concat(yd({
				key: `${n}[${r}]`,
				value: t[r],
				style: e.style,
				styleSpec: e.styleSpec
			}));
			break;
		case "has":
		case "!has": i = Y(t[1]), t.length === 2 ? i !== "string" && a.push(new W(`${n}[1]`, t[1], `string expected, ${i} found`)) : a.push(new W(n, t, `filter array for "${t[0]}" operator must have 2 elements`));
	}
	return a;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_property.mjs
function bd(e, t) {
	let n = e.key, r = e.validateSpec, i = e.style, a = e.styleSpec, o = e.value, s = e.objectKey, c = a[`${t}_${e.layerType}`];
	if (!c) return [];
	let l = s.match(Nu);
	if (t === "paint" && l && c[l[1]] && c[l[1]].transition) return r({
		key: n,
		value: o,
		valueSpec: a.transition,
		style: i,
		styleSpec: a
	});
	let u = e.valueSpec || c[s];
	if (!u) return [new W(n, o, `unknown property "${s}"`)];
	let d;
	if (Y(o) === "string" && Au(u) && !u.tokens && (d = /^{([^}]+)}$/.exec(o))) return [new W(n, o, `"${s}" does not support interpolation syntax\nUse an identity property function instead: \`{ "type": "identity", "property": ${JSON.stringify(d[1])} }\`.`)];
	let f = [];
	return e.layerType === "symbol" && s === "text-font" && Fu(sd(o)) && od(o.type) === "identity" && f.push(new W(n, o, "\"text-font\" does not support identity functions")), f.concat(r({
		key: e.key,
		value: o,
		valueSpec: u,
		style: i,
		styleSpec: a,
		expressionContext: "property",
		propertyType: t,
		propertyKey: s
	}));
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_paint_property.mjs
function xd(e) {
	return bd(e, "paint");
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_layout_property.mjs
function Sd(e) {
	return bd(e, "layout");
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_layer.mjs
function Cd(e) {
	let t = [], n = e.value, r = e.key, i = e.style, a = e.styleSpec;
	if (Y(n) !== "object") return [new W(r, n, `object expected, ${Y(n)} found`)];
	!n.type && !n.ref && t.push(new W(r, n, "either \"type\" or \"ref\" is required"));
	let o = od(n.type), s = od(n.ref);
	if (n.id) {
		let a = od(n.id);
		for (let o = 0; o < e.arrayIndex; o++) {
			let e = i.layers[o];
			od(e.id) === a && t.push(new W(r, n.id, `duplicate layer id "${n.id}", previously used at line ${e.id.__line__}`));
		}
	}
	if ("ref" in n) {
		[
			"type",
			"source",
			"source-layer",
			"filter",
			"layout"
		].forEach((e) => {
			e in n && t.push(new W(r, n[e], `"${e}" is prohibited for ref layers`));
		});
		let e;
		i.layers.forEach((t) => {
			od(t.id) === s && (e = t);
		}), e ? e.ref ? t.push(new W(r, n.ref, "ref cannot reference another ref layer")) : o = od(e.type) : t.push(new W(r, n.ref, `ref layer "${s}" not found`));
	} else if (o !== "background") {
		if (!n.source) t.push(new W(r, n, "missing required property \"source\""));
		else {
			let e = i.sources && i.sources[n.source], a = e && od(e.type);
			e ? a === "vector" && o === "raster" ? t.push(new W(r, n.source, `layer "${n.id}" requires a raster source`)) : a !== "raster-dem" && o === "hillshade" || a !== "raster-dem" && o === "color-relief" ? t.push(new W(r, n.source, `layer "${n.id}" requires a raster-dem source`)) : a === "raster" && o !== "raster" ? t.push(new W(r, n.source, `layer "${n.id}" requires a vector source`)) : a === "vector" && !n["source-layer"] ? t.push(new W(r, n, `layer "${n.id}" must specify a "source-layer"`)) : a === "raster-dem" && o !== "hillshade" && o !== "color-relief" ? t.push(new W(r, n.source, "raster-dem source can only be used with layer type 'hillshade' or 'color-relief'.")) : o === "line" && n.paint && n.paint["line-gradient"] && (a !== "geojson" || !e.lineMetrics) && t.push(new W(r, n, `layer "${n.id}" specifies a line-gradient, which requires a GeoJSON source with \`lineMetrics\` enabled.`)) : t.push(new W(r, n.source, `source "${n.source}" not found`));
		}
	}
	return o === "raster" && n.paint?.resampling && n.paint?.["raster-resampling"] && t.push(new W(r, n.paint, `layer "${n.id}" redundantly specifies "resampling" and "raster-resampling" paint properties, but only one is allowed. It is advised to use "resampling".`)), t = t.concat(cd({
		key: r,
		value: n,
		valueSpec: a.layer,
		style: e.style,
		styleSpec: e.styleSpec,
		validateSpec: e.validateSpec,
		objectElementValidators: {
			"*"() {
				return [];
			},
			type() {
				return e.validateSpec({
					key: `${r}.type`,
					value: n.type,
					valueSpec: a.layer.type,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					object: n,
					objectKey: "type"
				});
			},
			filter: vd,
			layout(e) {
				return cd({
					layer: n,
					key: e.key,
					value: e.value,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					objectElementValidators: { "*"(e) {
						return Sd(Pu({ layerType: o }, e));
					} }
				});
			},
			paint(e) {
				return cd({
					layer: n,
					key: e.key,
					value: e.value,
					style: e.style,
					styleSpec: e.styleSpec,
					validateSpec: e.validateSpec,
					objectElementValidators: { "*"(e) {
						return xd(Pu({ layerType: o }, e));
					} }
				});
			}
		}
	})), t;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_string.mjs
function wd(e) {
	let t = e.value, n = e.key, r = Y(t);
	return r === "string" ? [] : [new W(n, t, `string expected, ${r} found`)];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_raster_dem_source.mjs
function Td(e) {
	let t = e.sourceName ?? "", n = e.value, r = e.styleSpec, i = r.source_raster_dem, a = e.style, o = [], s = Y(n);
	if (n === void 0) return o;
	if (s !== "object") return o.push(new W("source_raster_dem", n, `object expected, ${s} found`)), o;
	let c = od(n.encoding) === "custom", l = [
		"redFactor",
		"greenFactor",
		"blueFactor",
		"baseShift"
	], u = e.value.encoding ? `"${e.value.encoding}"` : "Default";
	for (let s in n) !c && l.includes(s) ? o.push(new W(s, n[s], `In "${t}": "${s}" is only valid when "encoding" is set to "custom". ${u} encoding found`)) : i[s] ? o = o.concat(e.validateSpec({
		key: s,
		value: n[s],
		valueSpec: i[s],
		validateSpec: e.validateSpec,
		style: a,
		styleSpec: r
	})) : o.push(new W(s, n[s], `unknown property "${s}"`));
	return o;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_source.mjs
var Ed = { promoteId: Od };
function Dd(e) {
	let t = e.value, n = e.key, r = e.styleSpec, i = e.style, a = e.validateSpec;
	if (!t.type) return [new W(n, t, "\"type\" is required")];
	let o = od(t.type), s;
	switch (o) {
		case "vector":
		case "raster": return s = cd({
			key: n,
			value: t,
			valueSpec: r[`source_${o.replace("-", "_")}`],
			style: e.style,
			styleSpec: r,
			objectElementValidators: Ed,
			validateSpec: a
		}), s;
		case "raster-dem": return s = Td({
			sourceName: n,
			value: t,
			style: e.style,
			styleSpec: r,
			validateSpec: a
		}), s;
		case "geojson":
			if (s = cd({
				key: n,
				value: t,
				valueSpec: r.source_geojson,
				style: i,
				styleSpec: r,
				validateSpec: a,
				objectElementValidators: Ed
			}), t.cluster) for (let e in t.clusterProperties) {
				let [r, i] = t.clusterProperties[e], o = typeof r == "string" ? [
					r,
					["accumulated"],
					["get", e]
				] : r;
				s.push(...fd({
					key: `${n}.${e}.map`,
					value: i,
					validateSpec: a,
					expressionContext: "cluster-map"
				})), s.push(...fd({
					key: `${n}.${e}.reduce`,
					value: o,
					validateSpec: a,
					expressionContext: "cluster-reduce"
				}));
			}
			return s;
		case "video": return cd({
			key: n,
			value: t,
			valueSpec: r.source_video,
			style: i,
			validateSpec: a,
			styleSpec: r
		});
		case "image": return cd({
			key: n,
			value: t,
			valueSpec: r.source_image,
			style: i,
			validateSpec: a,
			styleSpec: r
		});
		case "canvas": return [new W(n, null, "Please use runtime APIs to add canvas sources, rather than including them in stylesheets.", "source.canvas")];
		default: return hd({
			key: `${n}.type`,
			value: t.type,
			valueSpec: { values: [
				"vector",
				"raster",
				"raster-dem",
				"geojson",
				"video",
				"image"
			] },
			style: i,
			validateSpec: a,
			styleSpec: r
		});
	}
}
function Od({ key: e, value: t }) {
	if (Y(t) === "string") return wd({
		key: e,
		value: t
	});
	{
		let n = [];
		for (let r in t) n.push(...wd({
			key: `${e}.${r}`,
			value: t[r]
		}));
		return n;
	}
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_light.mjs
function kd(e) {
	let t = e.value, n = e.styleSpec, r = n.light, i = e.style, a = [], o = Y(t);
	if (t === void 0) return a;
	if (o !== "object") return a = a.concat([new W("light", t, `object expected, ${o} found`)]), a;
	for (let o in t) {
		let s = o.match(Nu);
		a = s && r[s[1]] && r[s[1]].transition ? a.concat(e.validateSpec({
			key: o,
			value: t[o],
			valueSpec: n.transition,
			validateSpec: e.validateSpec,
			style: i,
			styleSpec: n
		})) : r[o] ? a.concat(e.validateSpec({
			key: o,
			value: t[o],
			valueSpec: r[o],
			validateSpec: e.validateSpec,
			style: i,
			styleSpec: n
		})) : a.concat([new W(o, t[o], `unknown property "${o}"`)]);
	}
	return a;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_sky.mjs
function Ad(e) {
	let t = e.value, n = e.styleSpec, r = n.sky, i = e.style, a = Y(t);
	if (t === void 0) return [];
	if (a !== "object") return [new W("sky", t, `object expected, ${a} found`)];
	let o = [];
	for (let a in t) {
		let s = a.match(Nu);
		o = s && r[s[1]] && r[s[1]].transition ? o.concat(e.validateSpec({
			key: a,
			value: t[a],
			valueSpec: n.transition,
			style: i,
			styleSpec: n
		})) : r[a] ? o.concat(e.validateSpec({
			key: a,
			value: t[a],
			valueSpec: r[a],
			style: i,
			styleSpec: n
		})) : o.concat([new W(a, t[a], `unknown property "${a}"`)]);
	}
	return o;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_terrain.mjs
function jd(e) {
	let t = e.value, n = e.styleSpec, r = n.terrain, i = e.style, a = [], o = Y(t);
	if (t === void 0) return a;
	if (o !== "object") return a = a.concat([new W("terrain", t, `object expected, ${o} found`)]), a;
	for (let o in t) a = r[o] ? a.concat(e.validateSpec({
		key: o,
		value: t[o],
		valueSpec: r[o],
		validateSpec: e.validateSpec,
		style: i,
		styleSpec: n
	})) : a.concat([new W(o, t[o], `unknown property "${o}"`)]);
	return a;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_formatted.mjs
function Md(e) {
	return wd(e).length === 0 ? [] : fd(e);
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_image.mjs
function Nd(e) {
	return wd(e).length === 0 ? [] : fd(e);
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_padding.mjs
function Pd(e) {
	let t = e.key, n = e.value;
	if (Y(n) === "array") {
		if (n.length < 1 || n.length > 4) return [new W(t, n, `padding requires 1 to 4 values; ${n.length} values found`)];
		let r = { type: "number" }, i = [];
		for (let a = 0; a < n.length; a++) i = i.concat(e.validateSpec({
			key: `${t}[${a}]`,
			value: n[a],
			validateSpec: e.validateSpec,
			valueSpec: r
		}));
		return i;
	}
	return ud({
		key: t,
		value: n,
		valueSpec: {}
	});
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_number_array.mjs
function Fd(e) {
	let t = e.key, n = e.value;
	if (Y(n) === "array") {
		let r = { type: "number" };
		if (n.length < 1) return [new W(t, n, "array length at least 1 expected, length 0 found")];
		let i = [];
		for (let a = 0; a < n.length; a++) i = i.concat(e.validateSpec({
			key: `${t}[${a}]`,
			value: n[a],
			validateSpec: e.validateSpec,
			valueSpec: r
		}));
		return i;
	}
	return ud({
		key: t,
		value: n,
		valueSpec: {}
	});
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_color_array.mjs
function Id(e) {
	let t = e.key, n = e.value;
	if (Y(n) === "array") {
		if (n.length < 1) return [new W(t, n, "array length at least 1 expected, length 0 found")];
		let e = [];
		for (let r = 0; r < n.length; r++) e = e.concat(md({
			key: `${t}[${r}]`,
			value: n[r],
			valueSpec: {}
		}));
		return e;
	}
	return md({
		key: t,
		value: n,
		valueSpec: {}
	});
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_variable_anchor_offset_collection.mjs
function Ld(e) {
	let t = e.key, n = e.value, r = Y(n), i = e.styleSpec;
	if (r !== "array" || n.length < 1 || n.length % 2 != 0) return [new W(t, n, "variableAnchorOffsetCollection requires a non-empty array of even length")];
	let a = [];
	for (let r = 0; r < n.length; r += 2) a = a.concat(hd({
		key: `${t}[${r}]`,
		value: n[r],
		valueSpec: i.layout_symbol["text-anchor"]
	})), a = a.concat(ld({
		key: `${t}[${r + 1}]`,
		value: n[r + 1],
		valueSpec: {
			length: 2,
			value: "number"
		},
		validateSpec: e.validateSpec,
		style: e.style,
		styleSpec: i
	}));
	return a;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_sprite.mjs
function Rd(e) {
	let t = [], n = e.value, r = e.key;
	if (Array.isArray(n)) {
		let i = [], a = [];
		for (let o in n) n[o].id && i.includes(n[o].id) && t.push(new W(r, n, `all the sprites' ids must be unique, but ${n[o].id} is duplicated`)), i.push(n[o].id), n[o].url && a.includes(n[o].url) && t.push(new W(r, n, `all the sprites' URLs must be unique, but ${n[o].url} is duplicated`)), a.push(n[o].url), t = t.concat(cd({
			key: `${r}[${o}]`,
			value: n[o],
			valueSpec: {
				id: {
					type: "string",
					required: !0
				},
				url: {
					type: "string",
					required: !0
				}
			},
			validateSpec: e.validateSpec
		}));
		return t;
	}
	return wd({
		key: r,
		value: n
	});
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_projection.mjs
function zd(e) {
	let t = e.value, n = e.styleSpec, r = n.projection, i = e.style, a = Y(t);
	if (t === void 0) return [];
	if (a !== "object") return [new W("projection", t, `object expected, ${a} found`)];
	let o = [];
	for (let a in t) o = r[a] ? o.concat(e.validateSpec({
		key: a,
		value: t[a],
		valueSpec: r[a],
		style: i,
		styleSpec: n
	})) : o.concat([new W(a, t[a], `unknown property "${a}"`)]);
	return o;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_projectiondefinition.mjs
function Bd(e) {
	let t = e.key, n = e.value;
	n = n instanceof String ? n.valueOf() : n;
	let r = Y(n);
	return r === "array" && !Hd(n) && !Vd(n) ? [new W(t, n, `projection expected, invalid array ${JSON.stringify(n)} found`)] : ["array", "string"].includes(r) ? [] : [new W(t, n, `projection expected, invalid type "${r}" found`)];
}
function Vd(e) {
	return !![
		"interpolate",
		"step",
		"literal"
	].includes(e[0]);
}
function Hd(e) {
	return Array.isArray(e) && e.length === 3 && typeof e[0] == "string" && typeof e[1] == "string" && typeof e[2] == "number";
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/util/is_object_literal.mjs
function Ud(e) {
	return !!e && e.constructor === Object;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_state.mjs
function Wd(e) {
	return Ud(e.value) ? [] : [new W(e.key, e.value, `object expected, ${Y(e.value)} found`)];
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_font_faces.mjs
var Gd = 1114111, Kd = /^u\+(?:([0-9a-f]{1,6})(?:-([0-9a-f]{1,6}))?|([0-9a-f]{0,5}\?{1,6}))$/i;
function qd(e, t) {
	if (Y(t) !== "string") return [];
	let n = `${t}`, r = () => [new W(e, t, "invalid unicode range, expected a value such as \"U+26\", \"U+0-10FFFF\" or \"U+4??\"")], i = n.match(Kd);
	if (!i) return r();
	let [, a, o, s] = i;
	if (s !== void 0) return s.length > 6 ? r() : [];
	let c = parseInt(a, 16), l = o === void 0 ? c : parseInt(o, 16);
	return c > Gd || l > Gd ? [new W(e, t, "unicode range is out of bounds, the maximum code point is U+10FFFF")] : c > l ? [new W(e, t, `unicode range start must not be greater than its end, but ${n} is`)] : [];
}
function Jd(e) {
	let t = e.key ?? "font-faces", n = e.value, r = e.validateSpec, i = e.styleSpec ?? Xo, a = e.style;
	if (!Ud(n)) return [new W(t, n, `object expected, ${Y(n)} found`)];
	let o = [];
	for (let e in n) {
		let s = n[e], c = Y(s);
		if (c === "string") o.push(...wd({
			key: `${t}.${e}`,
			value: s
		}));
		else if (c === "array") {
			let n = {
				url: {
					type: "string",
					required: !0
				},
				"unicode-range": {
					type: "array",
					value: "string"
				}
			};
			for (let [c, l] of s.entries()) {
				let s = `${t}.${e}[${c}]`;
				o.push(...cd({
					key: s,
					value: l,
					valueSpec: n,
					styleSpec: i,
					style: a,
					validateSpec: r
				}));
				let u = Ud(l) ? l["unicode-range"] : void 0;
				if (Y(u) === "array") for (let [e, t] of u.entries()) o.push(...qd(`${s}.unicode-range[${e}]`, t));
			}
		} else o.push(new W(`${t}.${e}`, s, `string or array expected, ${c} found`));
	}
	return o;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate.mjs
var Yd = {
	"*"() {
		return [];
	},
	array: ld,
	boolean: pd,
	number: ud,
	color: md,
	constants: ad,
	enum: hd,
	filter: vd,
	function: dd,
	layer: Cd,
	object: cd,
	source: Dd,
	light: kd,
	sky: Ad,
	terrain: jd,
	projection: zd,
	projectionDefinition: Bd,
	string: wd,
	formatted: Md,
	resolvedImage: Nd,
	padding: Pd,
	numberArray: Fd,
	colorArray: Id,
	variableAnchorOffsetCollection: Ld,
	sprite: Rd,
	state: Wd,
	fontFaces: Jd
};
function Xd(e) {
	let t = e.value, n = e.valueSpec, r = e.styleSpec;
	return e.validateSpec = Xd, n.expression && Fu(od(t)) ? dd(e) : n.expression && Vu(sd(t)) ? fd(e) : n.type && Yd[n.type] ? Yd[n.type](e) : cd(Pu({}, e, { valueSpec: n.type ? r[n.type] : n }));
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate/validate_glyphs_url.mjs
function Zd(e) {
	let t = e.value, n = e.key, r = wd(e);
	return r.length || (t.indexOf("{fontstack}") === -1 && r.push(new W(n, t, "\"glyphs\" url must include a \"{fontstack}\" token")), t.indexOf("{range}") === -1 && r.push(new W(n, t, "\"glyphs\" url must include a \"{range}\" token"))), r;
}
// ../../node_modules/.pnpm/@maplibre+maplibre-gl-style-spec@26.5.1/node_modules/@maplibre/maplibre-gl-style-spec/dist/validate_style.min.mjs
function Qd(e, t = Zo) {
	let n = [];
	return n = n.concat(Xd({
		key: "",
		value: e,
		valueSpec: t.$root,
		styleSpec: t,
		style: e,
		validateSpec: Xd,
		objectElementValidators: {
			glyphs: Zd,
			"*"() {
				return [];
			}
		}
	})), e.constants && (n = n.concat(ad({
		key: "constants",
		value: e.constants,
		style: e,
		styleSpec: t,
		validateSpec: Xd
	}))), ef(n);
}
Qd.source = tf($d(Dd)), Qd.sprite = tf($d(Rd)), Qd.glyphs = tf($d(Zd)), Qd.fontFaces = tf($d(Jd)), Qd.light = tf($d(kd)), Qd.sky = tf($d(Ad)), Qd.terrain = tf($d(jd)), Qd.state = tf($d(Wd)), Qd.layer = tf($d(Cd)), Qd.filter = tf($d(vd)), Qd.paintProperty = tf($d(xd)), Qd.layoutProperty = tf($d(Sd));
function $d(e) {
	return function(t) {
		return e(Object.assign({}, t, { validateSpec: Xd }));
	};
}
function ef(e) {
	return [].concat(e).sort((e, t) => e.line - t.line);
}
function tf(e) {
	return function(...t) {
		return ef(e.apply(this, t));
	};
}
// ../style-editor-ui/dist/utils/spec.js
var nf = "https://maplibre.org/maplibre-style-spec/layers/";
function rf(e, t, n) {
	return Zo[`${t}_${e}`]?.[n];
}
function af(e, t, n) {
	return t && n ? `${nf}#${t}-${e}-${n}` : `${nf}#${e}`;
}
function of(e, t) {
	let n = /^layers\[0\]\.(?=(paint|layout)\b)/;
	return Qd({
		...e,
		layers: [t]
	}).filter((e) => e.severity !== "warning" && n.test(e.message)).map((e) => e.message.replace(n, ""));
}
// ../style-editor-ui/dist/components/Icon.svelte
var sf = /* @__PURE__ */ B("<span aria-hidden=\"true\"><!></span>");
function cf(e, t) {
	var n = sf();
	Pi(N(n), () => t.icon, (e, t) => {
		t(e, { "aria-hidden": "true" });
	}), E(n), F(() => Gi(n, 1, `gl-style-editor-icon gl-style-editor-icon--${t.name ?? ""}`, "svelte-ydjdao")), V(e, n);
}
// ../style-editor-ui/dist/components/HelpLink.svelte
var lf = /* @__PURE__ */ B("<a class=\"gl-style-editor-help svelte-1puo3we\" target=\"_blank\" rel=\"noreferrer\"><!></a>");
function uf(e, t) {
	D(t, !0);
	let n = /* @__PURE__ */ k(() => t.property ? `Open the specification of ${t.property}` : `Open the specification of ${t.layerType} layers`);
	var r = lf();
	cf(N(r), {
		get icon() {
			return jo;
		},
		name: "help"
	}), E(r), F((e) => {
		H(r, "href", e), H(r, "aria-label", R(n)), H(r, "title", R(n));
	}, [() => af(t.layerType, t.type, t.property)]), V(e, r), O();
}
// ../style-editor-ui/dist/components/IconButton.svelte
var df = /* @__PURE__ */ B("<button type=\"button\"><!></button>");
function ff(e, t) {
	var n = df();
	cf(N(n), {
		get icon() {
			return t.icon;
		},
		get name() {
			return t.name;
		}
	}), E(n), F(() => {
		Gi(n, 1, zi(["gl-style-editor-icon-btn", t.pressed && "gl-style-editor-icon-btn--pressed"]), "svelte-19mmbs"), H(n, "aria-label", t.label), H(n, "aria-pressed", t.pressed), H(n, "title", t.label);
	}), z("click", n, function(...e) {
		t.onclick?.apply(this, e);
	}), V(e, n);
}
zr(["click"]);
// ../style-editor-ui/dist/context.js
var pf = Symbol("gl-style-editor"), mf = (e) => at(pf, e), hf = () => it(pf);
// ../../node_modules/.pnpm/svelte@5.57.3_@typescript-eslint+types@8.72.1/node_modules/svelte/src/internal/flags/legacy.js
Xe();
// ../style-editor-ui/dist/components/Field.svelte
var gf = /* @__PURE__ */ B("<div><div class=\"gl-style-editor-field__header svelte-1xt43c3\"><label class=\"gl-style-editor-field__label svelte-1xt43c3\"> </label> <!></div> <div class=\"gl-style-editor-field__control svelte-1xt43c3\"><!></div></div>");
function _f(e, t) {
	let n = U(t, "inline", 3, !1);
	var r = gf(), i = N(r), a = N(i), o = Tn(a, !0), s = P(a, 2), c = (e) => {
		uf(e, Pa(() => t.help));
	};
	xi(s, (e) => {
		t.help && e(c);
	}), E(i);
	var l = P(i, 2);
	_i(N(l), () => t.children), E(l), E(r), F(() => {
		Gi(r, 1, zi([
			"gl-style-editor-field",
			`gl-style-editor-field--${t.name}`,
			n() && "gl-style-editor-field--inline"
		]), "svelte-1xt43c3"), H(a, "for", t.id), ui(o, t.label);
	}), V(e, r);
}
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/utils/texts.js
var vf = {
	label: {
		h: "hue channel",
		s: "saturation channel",
		v: "brightness channel",
		r: "red channel",
		g: "green channel",
		b: "blue channel",
		a: "alpha channel",
		hex: "hex color",
		withoutColor: "without color"
	},
	color: {
		rgb: "rgb",
		hsv: "hsv",
		hex: "hex"
	},
	changeTo: "change to ",
	swatch: {
		ariaTitle: "saved colors",
		ariaLabel: (e) => `select color: ${e}`
	}
}, yf = "a[href], area[href], input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, *[tabindex], *[contenteditable]";
function bf(e) {
	return function(t) {
		if (t.target === window) return;
		let n = t.target;
		if (!e.contains(n)) return;
		let r = e.querySelectorAll(yf), i = r[0], a = r[r.length - 1];
		function o(e) {
			return e.code === "Tab" && !e.shiftKey;
		}
		function s(e) {
			return e.code === "Tab" && e.shiftKey;
		}
		o(t) && t.target === a ? (t.preventDefault(), i.focus()) : s(t) && t.target === i && (t.preventDefault(), a.focus());
	};
}
// ../../node_modules/.pnpm/colord@2.12.0/node_modules/colord/index.mjs
for (var xf = (e) => {
	let t = e.querySelector(yf);
	t && t.focus();
	let n = bf(e);
	return document.addEventListener("keydown", n), { destroy() {
		document.removeEventListener("keydown", n);
	} };
}, Sf = {
	grad: .9,
	turn: 360,
	rad: 360 / (2 * Math.PI)
}, Cf = function(e) {
	return typeof e == "string" ? e.length > 0 : typeof e == "number";
}, wf = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 10 ** t), Math.round(n * e) / n + 0;
}, Tf = function(e) {
	var t = Math.round(100 * e) / 100;
	return Math.round(255 * t) === 255 * e ? t : Math.round(1e3 * e) / 1e3;
}, Ef = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 1), e > n ? n : e > t ? e : t;
}, Df = function(e) {
	return (e = isFinite(e) ? e % 360 : 0) < 0 ? e + 360 : e;
}, Of = function(e, t) {
	return t === void 0 && (t = 0), wf(e, t) % 360;
}, kf = function(e) {
	return {
		r: Ef(e.r, 0, 255),
		g: Ef(e.g, 0, 255),
		b: Ef(e.b, 0, 255),
		a: Ef(e.a)
	};
}, Af = function(e) {
	return {
		r: wf(e.r),
		g: wf(e.g),
		b: wf(e.b),
		a: Tf(e.a)
	};
}, jf = /^#([0-9a-f]{3,8})$/i, Mf = function(e, t) {
	var n = e.charCodeAt(t);
	return (15 & n) + 9 * (n >> 6);
}, Nf = function(e, t) {
	return Mf(e, t) << 4 | Mf(e, t + 1);
}, Pf = [], Ff = 0; Ff < 256; Ff++) Pf.push((Ff < 16 ? "0" : "") + Ff.toString(16));
var If = function(e) {
	return Pf[Ef(e, 0, 255)];
}, Lf = function(e) {
	var t = e.r, n = e.g, r = e.b, i = e.a, a = Math.max(t, n, r), o = a - Math.min(t, n, r), s = o ? a === t ? (n - r) / o : a === n ? 2 + (r - t) / o : 4 + (t - n) / o : 0;
	return {
		h: 60 * (s < 0 ? s + 6 : s),
		s: a ? o / a * 100 : 0,
		v: a / 255 * 100,
		a: i
	};
}, Rf = function(e) {
	var t = e.h, n = e.s, r = e.v, i = e.a;
	t = t / 360 * 6, n /= 100, r /= 100;
	var a = Math.floor(t), o = r * (1 - n), s = r * (1 - (t - a) * n), c = r * (1 - (1 - t + a) * n), l = a % 6;
	return {
		r: 255 * [
			r,
			s,
			o,
			o,
			c,
			r
		][l],
		g: 255 * [
			c,
			r,
			r,
			s,
			o,
			o
		][l],
		b: 255 * [
			o,
			o,
			c,
			r,
			r,
			s
		][l],
		a: i
	};
}, zf = function(e) {
	return {
		h: Df(e.h),
		s: Ef(e.s, 0, 100),
		l: Ef(e.l, 0, 100),
		a: Ef(e.a)
	};
}, Bf = function(e) {
	return {
		h: Of(e.h),
		s: wf(e.s),
		l: wf(e.l),
		a: Tf(e.a)
	};
}, Vf = function(e) {
	return Rf((n = (t = e).s, {
		h: t.h,
		s: (n *= ((r = t.l) < 50 ? r : 100 - r) / 100) > 0 ? 2 * n / (r + n) * 100 : 0,
		v: r + n,
		a: t.a
	}));
	var t, n, r;
}, Hf = function(e) {
	return {
		h: (t = Lf(e)).h,
		s: (i = (200 - (n = t.s)) * (r = t.v) / 100) > 0 && i < 200 ? n * r / 100 / (i <= 100 ? i : 200 - i) * 100 : 0,
		l: i / 2,
		a: t.a
	};
	var t, n, r, i;
}, Uf = /^hsla?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)%\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)%\s*(?:,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, Wf = /^hsla?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(deg|rad|grad|turn)?\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)%\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)%\s*(?:\/\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, Gf = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*(?:,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, Kf = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*(?:\/\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i, qf = {
	string: [
		[function(e) {
			if (!jf.test(e)) return null;
			var t = e.length;
			return t <= 5 ? {
				r: 17 * Mf(e, 1),
				g: 17 * Mf(e, 2),
				b: 17 * Mf(e, 3),
				a: t === 5 ? 17 * Mf(e, 4) / 255 : 1
			} : t === 7 || t === 9 ? {
				r: Nf(e, 1),
				g: Nf(e, 3),
				b: Nf(e, 5),
				a: t === 9 ? Nf(e, 7) / 255 : 1
			} : null;
		}, "hex"],
		[function(e) {
			var t = Gf.exec(e) || Kf.exec(e);
			return t ? t[2] !== t[4] || t[4] !== t[6] ? null : kf({
				r: Number(t[1]) / (t[2] ? 100 / 255 : 1),
				g: Number(t[3]) / (t[4] ? 100 / 255 : 1),
				b: Number(t[5]) / (t[6] ? 100 / 255 : 1),
				a: t[7] === void 0 ? 1 : Number(t[7]) / (t[8] ? 100 : 1)
			}) : null;
		}, "rgb"],
		[function(e) {
			var t = Uf.exec(e) || Wf.exec(e);
			if (!t) return null;
			var n, r;
			return Vf(zf({
				h: (n = t[1], r = t[2], r === void 0 && (r = "deg"), Number(n) * (Sf[r.toLowerCase()] || 1)),
				s: Number(t[3]),
				l: Number(t[4]),
				a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1)
			}));
		}, "hsl"]
	],
	object: [
		[function(e) {
			var t = e.r, n = e.g, r = e.b, i = e.a, a = i === void 0 ? 1 : i;
			return Cf(t) && Cf(n) && Cf(r) ? kf({
				r: Number(t),
				g: Number(n),
				b: Number(r),
				a: Number(a)
			}) : null;
		}, "rgb"],
		[function(e) {
			var t = e.h, n = e.s, r = e.l, i = e.a, a = i === void 0 ? 1 : i;
			return !Cf(t) || !Cf(n) || !Cf(r) ? null : Vf(zf({
				h: Number(t),
				s: Number(n),
				l: Number(r),
				a: Number(a)
			}));
		}, "hsl"],
		[function(e) {
			var t = e.h, n = e.s, r = e.v, i = e.a, a = i === void 0 ? 1 : i;
			return !Cf(t) || !Cf(n) || !Cf(r) ? null : Rf(function(e) {
				return {
					h: Df(e.h),
					s: Ef(e.s, 0, 100),
					v: Ef(e.v, 0, 100),
					a: Ef(e.a)
				};
			}({
				h: Number(t),
				s: Number(n),
				v: Number(r),
				a: Number(a)
			}));
		}, "hsv"]
	]
}, Jf = function(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n][0](e);
		if (r) return [r, t[n][1]];
	}
	return [null, void 0];
}, Yf = function(e) {
	return typeof e == "string" ? Jf(e.trim(), qf.string) : typeof e == "object" && e ? Jf(e, qf.object) : [null, void 0];
}, Xf = function(e, t) {
	var n = Hf(e);
	return {
		h: n.h,
		s: Ef(n.s + 100 * t, 0, 100),
		l: n.l,
		a: n.a
	};
}, Zf = function(e) {
	return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3 / 255;
}, Qf = function(e, t) {
	var n = Hf(e);
	return {
		h: n.h,
		s: n.s,
		l: Ef(n.l + 100 * t, 0, 100),
		a: n.a
	};
}, $f = function() {
	function e(e) {
		this.parsed = Yf(e)[0], this.rgba = this.parsed || {
			r: 0,
			g: 0,
			b: 0,
			a: 1
		};
	}
	return e.prototype.isValid = function() {
		return this.parsed !== null;
	}, e.prototype.brightness = function() {
		return wf(Zf(this.rgba), 2);
	}, e.prototype.isDark = function() {
		return Zf(this.rgba) < .5;
	}, e.prototype.isLight = function() {
		return Zf(this.rgba) >= .5;
	}, e.prototype.toHex = function() {
		return e = Af(this.rgba), t = e.r, n = e.g, r = e.b, a = (i = e.a) < 1 ? If(wf(255 * i)) : "", "#" + If(t) + If(n) + If(r) + a;
		var e, t, n, r, i, a;
	}, e.prototype.toRgb = function() {
		return Af(this.rgba);
	}, e.prototype.toRgbString = function() {
		return e = Af(this.rgba), t = e.r, n = e.g, r = e.b, (i = e.a) < 1 ? "rgba(" + t + ", " + n + ", " + r + ", " + i + ")" : "rgb(" + t + ", " + n + ", " + r + ")";
		var e, t, n, r, i;
	}, e.prototype.toHsl = function() {
		return Bf(Hf(this.rgba));
	}, e.prototype.toHslString = function() {
		return e = Bf(Hf(this.rgba)), t = e.h, n = e.s, r = e.l, (i = e.a) < 1 ? "hsla(" + t + ", " + n + "%, " + r + "%, " + i + ")" : "hsl(" + t + ", " + n + "%, " + r + "%)";
		var e, t, n, r, i;
	}, e.prototype.toHsv = function() {
		return e = Lf(this.rgba), {
			h: Of(e.h),
			s: wf(e.s),
			v: wf(e.v),
			a: Tf(e.a)
		};
		var e;
	}, e.prototype.invert = function() {
		return ep({
			r: 255 - (e = this.rgba).r,
			g: 255 - e.g,
			b: 255 - e.b,
			a: e.a
		});
		var e;
	}, e.prototype.saturate = function(e) {
		return e === void 0 && (e = .1), ep(Xf(this.rgba, e));
	}, e.prototype.desaturate = function(e) {
		return e === void 0 && (e = .1), ep(Xf(this.rgba, -e));
	}, e.prototype.grayscale = function() {
		return ep(Xf(this.rgba, -1));
	}, e.prototype.lighten = function(e) {
		return e === void 0 && (e = .1), ep(Qf(this.rgba, e));
	}, e.prototype.darken = function(e) {
		return e === void 0 && (e = .1), ep(Qf(this.rgba, -e));
	}, e.prototype.rotate = function(e) {
		return e === void 0 && (e = 15), this.hue(Hf(this.rgba).h + e);
	}, e.prototype.alpha = function(e) {
		return typeof e == "number" ? ep({
			r: (t = this.rgba).r,
			g: t.g,
			b: t.b,
			a: e
		}) : Tf(this.rgba.a);
		var t;
	}, e.prototype.hue = function(e) {
		var t = Hf(this.rgba);
		return typeof e == "number" ? ep({
			h: e,
			s: t.s,
			l: t.l,
			a: t.a
		}) : Of(t.h);
	}, e.prototype.isEqual = function(e) {
		return this.toHex() === ep(e).toHex();
	}, e;
}(), ep = function(e) {
	return e instanceof $f ? e : new $f(e);
}, tp = /* @__PURE__ */ B("<input type=\"hidden\"/>"), np = /* @__PURE__ */ B("<div role=\"slider\" tabindex=\"0\"><div class=\"track svelte-17d5tfh\"></div> <div class=\"thumb svelte-17d5tfh\"></div></div> <!>", 1);
function rp(e, t) {
	D(t, !0);
	let n = U(t, "min", 3, 0), r = U(t, "max", 3, 100), i = U(t, "step", 3, 1), a = U(t, "value", 15, 50), o = U(t, "ariaValueText", 3, (e) => e.toString()), s = U(t, "direction", 3, "horizontal"), c = U(t, "reverse", 3, !1), l = U(t, "keyboardOnly", 3, !1), u = U(t, "slider", 7), d = U(t, "isDragging", 7, !1), f = /* @__PURE__ */ k(() => typeof n() == "string" ? parseFloat(n()) : n()), p = /* @__PURE__ */ k(() => typeof r() == "string" ? parseFloat(r()) : r()), m = /* @__PURE__ */ k(() => typeof i() == "string" ? parseFloat(i()) : i());
	function h(e) {
		let t = 1 / R(m), n = Math.round(e * t) / t;
		return Math.max(R(f), Math.min(R(p), n));
	}
	function g(e) {
		let n = e.shiftKey ? R(m) * 10 : R(m);
		e.key === "ArrowUp" || e.key === "ArrowRight" ? (a(a() + n), e.preventDefault()) : e.key === "ArrowDown" || e.key === "ArrowLeft" ? (a(a() - n), e.preventDefault()) : e.key === "Home" ? (a(R(f)), e.preventDefault()) : e.key === "End" ? (a(R(p)), e.preventDefault()) : e.key === "PageUp" ? (a(a() + R(m) * 10), e.preventDefault()) : e.key === "PageDown" && (a(a() - R(m) * 10), e.preventDefault()), a(h(a())), t.onInput?.(a());
	}
	let _ = {
		horizontal: {
			clientSize: "clientWidth",
			offset: "left",
			client: "clientX"
		},
		vertical: {
			clientSize: "clientHeight",
			offset: "top",
			client: "clientY"
		}
	};
	function v(e) {
		let n = u()?.[_[s()].clientSize] || 120, r = u()?.getBoundingClientRect()[_[s()].offset] || 0, i = e[_[s()].client] - r;
		s() === "vertical" && (i = -1 * i + n), c() ? a(R(p) - i / n * (R(p) - R(f))) : a(i / n * (R(p) - R(f)) + R(f)), a(h(a())), t.onInput?.(a());
	}
	function ee(e) {
		v(e), d(!0);
	}
	function y(e) {
		d() && v(e);
	}
	function b() {
		d(!1);
	}
	function x(e) {
		e.preventDefault(), v({
			clientX: e.changedTouches[0].clientX,
			clientY: e.changedTouches[0].clientY
		});
	}
	let te = /* @__PURE__ */ k(() => ((a() - R(f)) / (R(p) - R(f)) * 1).toFixed(4));
	var S = np();
	Rr("mousemove", gn, y), Rr("mouseup", gn, b);
	var C = wn(S);
	let ne, re;
	Ta(C, (e) => u(e), () => u());
	var ie = P(C, 2), ae = (e) => {
		var n = tp();
		ua(n), F(() => {
			H(n, "name", t.name), da(n, a());
		}), V(e, n);
	};
	xi(ie, (e) => {
		t.name && e(ae);
	}), F((e) => {
		ne = Gi(C, 1, "slider svelte-17d5tfh", null, ne, { reverse: c() }), H(C, "aria-orientation", s()), H(C, "aria-valuemax", R(p)), H(C, "aria-valuemin", R(f)), H(C, "aria-valuenow", a()), H(C, "aria-valuetext", e), H(C, "aria-label", t.ariaLabel), H(C, "aria-labelledby", t.ariaLabelledBy), H(C, "aria-controls", t.ariaControls), re = qi(C, "", re, { "--position": R(te) });
	}, [() => o()(a())]), z("keydown", C, g), z("mousedown", C, function(...e) {
		(l() ? void 0 : ee)?.apply(this, e);
	}), z("touchstart", C, function(...e) {
		(l() ? void 0 : x)?.apply(this, e);
	}, void 0, !0), z("touchmove", C, function(...e) {
		(l() ? void 0 : x)?.apply(this, e);
	}, void 0, !0), z("touchend", C, function(...e) {
		(l() ? void 0 : x)?.apply(this, e);
	}), V(e, S), O();
}
zr([
	"keydown",
	"mousedown",
	"touchstart",
	"touchmove",
	"touchend"
]);
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/Picker.svelte
var ip = /* @__PURE__ */ B("<div class=\"picker svelte-1d5us5t\"><!> <div class=\"s svelte-1d5us5t\"><!></div> <div class=\"v svelte-1d5us5t\"><!></div></div>");
function ap(e, t) {
	D(t, !0);
	let n = U(t, "s", 15), r = U(t, "v", 15), i = /* @__PURE__ */ j(void 0), a = !1, o = /* @__PURE__ */ j(pn({
		x: 100,
		y: 0
	})), s = /* @__PURE__ */ k(() => ep({
		h: t.h,
		s: 100,
		v: 100,
		a: 1
	}).toHex());
	function c(e, t, n) {
		return Math.min(Math.max(t, e), n);
	}
	function l(e) {
		if (!R(i)) return;
		let { width: t, left: a, height: o, top: s } = R(i).getBoundingClientRect(), l = {
			x: c(e.clientX - a, 0, t),
			y: c(e.clientY - s, 0, o)
		};
		n(c(l.x / t, 0, 1) * 100), r(c((o - l.y) / o, 0, 1) * 100), m();
	}
	function u(e) {
		e.preventDefault(), e.button === 0 && (a = !0, l(e));
	}
	function d() {
		a = !1;
	}
	function f(e) {
		a && l(e);
	}
	function p(e) {
		e.preventDefault(), l(e.changedTouches[0]);
	}
	Ln(() => {
		typeof n() == "number" && typeof r() == "number" && R(i) && M(o, {
			x: n(),
			y: 100 - r()
		}, !0);
	});
	function m(e = {}) {
		t.onInput({
			s: n(),
			v: r(),
			...e
		});
	}
	var h = ip();
	Rr("mouseup", gn, d), Rr("mousemove", gn, f);
	let g;
	var _ = N(h);
	Pi(_, () => t.components.pickerIndicator, (e, n) => {
		n(e, {
			get pos() {
				return R(o);
			},
			get isDark() {
				return t.isDark;
			}
		});
	});
	var v = P(_, 2);
	let ee;
	rp(N(v), {
		get value() {
			return n();
		},
		onInput: (e) => m({ s: e }),
		keyboardOnly: !0,
		ariaValueText: (e) => `${e}%`,
		get ariaLabel() {
			return t.texts.label.s;
		}
	}), E(v);
	var y = P(v, 2);
	let b;
	rp(N(y), {
		get value() {
			return r();
		},
		onInput: (e) => m({ v: e }),
		keyboardOnly: !0,
		ariaValueText: (e) => `${e}%`,
		direction: "vertical",
		get ariaLabel() {
			return t.texts.label.v;
		}
	}), E(y), E(h), Ta(h, (e) => M(i, e), () => R(i)), F(() => {
		g = qi(h, "", g, { "--picker-color-bg": R(s) }), ee = qi(v, "", ee, { "--pos-y": R(o).y }), b = qi(y, "", b, { "--pos-x": R(o).x });
	}), z("mousedown", h, u), z("touchstart", h, p, void 0, !0), z("touchmove", h, p, void 0, !0), z("touchend", h, p), V(e, h), O();
}
zr([
	"mousedown",
	"touchstart",
	"touchmove",
	"touchend"
]);
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/Input.svelte
var op = /* @__PURE__ */ B("<label class=\"svelte-dp1gg3\"><div class=\"container svelte-dp1gg3\"><input type=\"color\" aria-haspopup=\"dialog\" class=\"svelte-dp1gg3\"/> <div class=\"alpha svelte-dp1gg3\"></div> <div class=\"color svelte-dp1gg3\"></div></div> </label>");
function sp(e, t) {
	D(t, !0);
	let n = U(t, "labelElement", 15), r = U(t, "name", 3, void 0);
	function i(e) {
		e.preventDefault();
	}
	var a = op(), o = N(a), s = N(o);
	ua(s);
	var c = P(s, 4);
	let l;
	E(o);
	var u = P(o);
	E(a), Ta(a, (e) => n(e), () => n()), F(() => {
		H(a, "dir", t.dir), H(s, "name", r()), da(s, t.hex), l = qi(c, "", l, { background: t.hex }), ui(u, ` ${t.label ?? ""}`), a.dir = a.dir;
	}), z("click", a, i), z("mousedown", a, i), z("click", s, i), z("mousedown", s, i), V(e, a), O();
}
zr(["click", "mousedown"]);
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/NullabilityCheckbox.svelte
var cp = /* @__PURE__ */ B("<label class=\"nullability-checkbox svelte-15pqsez\"><div class=\"svelte-15pqsez\"><input type=\"checkbox\" class=\"svelte-15pqsez\"/> <span class=\"svelte-15pqsez\"></span></div> </label>");
function lp(e, t) {
	D(t, !0);
	let n = U(t, "isUndefined", 15);
	var r = cp(), i = N(r), a = N(i);
	ua(a), je(2), E(i);
	var o = P(i);
	E(r), F(() => ui(o, ` ${t.texts.label.withoutColor ?? ""}`)), ya(a, n), V(e, r), O();
}
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/PickerIndicator.svelte
var up = /* @__PURE__ */ B("<div class=\"picker-indicator svelte-1c4fl3s\"></div>");
function dp(e, t) {
	D(t, !0);
	var n = up();
	let r;
	F(() => r = qi(n, "", r, {
		"--pos-x": t.pos.x,
		"--pos-y": t.pos.y
	})), V(e, n), O();
}
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/Swatches.svelte
var fp = /* @__PURE__ */ B("<button type=\"button\" class=\"swatch svelte-7fzeur\"></button>"), pp = /* @__PURE__ */ B("<div class=\"swatches svelte-7fzeur\"></div>");
function mp(e, t) {
	D(t, !0);
	var n = Yr(), r = wn(n), i = (e) => {
		var n = pp();
		Oi(n, 20, () => t.swatches, (e) => e, (e, n) => {
			var r = fp();
			F((e) => {
				qi(r, `background: ${n ?? ""}`), H(r, "aria-label", e);
			}, [() => t.texts.swatch.ariaLabel(n)]), z("click", r, () => t.selectSwatch(n)), V(e, r);
		}), E(n), F(() => H(n, "aria-label", t.texts.swatch.ariaTitle)), V(e, n);
	};
	xi(r, (e) => {
		t.swatches && e(i);
	}), V(e, n), O();
}
zr(["click"]);
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/TextInput.svelte
var hp = /* @__PURE__ */ B("<input class=\"svelte-18wt116\"/>"), gp = /* @__PURE__ */ B("<input type=\"number\" min=\"0\" max=\"255\" class=\"svelte-18wt116\"/> <input type=\"number\" min=\"0\" max=\"255\" class=\"svelte-18wt116\"/> <input type=\"number\" min=\"0\" max=\"255\" class=\"svelte-18wt116\"/>", 1), _p = /* @__PURE__ */ B("<input type=\"number\" min=\"0\" max=\"360\" class=\"svelte-18wt116\"/> <input type=\"number\" min=\"0\" max=\"100\" class=\"svelte-18wt116\"/> <input type=\"number\" min=\"0\" max=\"100\" class=\"svelte-18wt116\"/>", 1), vp = /* @__PURE__ */ B("<input type=\"number\" min=\"0\" max=\"1\" step=\"0.01\" class=\"svelte-18wt116\"/>"), yp = /* @__PURE__ */ B("<button type=\"button\" class=\"svelte-18wt116\"><span class=\"disappear svelte-18wt116\" aria-hidden=\"true\"> </span> <span class=\"appear svelte-18wt116\"> </span></button>"), bp = /* @__PURE__ */ B("<div class=\"button-like svelte-18wt116\"> </div>"), xp = /* @__PURE__ */ B("<div class=\"text-input svelte-18wt116\"><div class=\"input-container svelte-18wt116\"><!> <!></div> <!></div>");
function Sp(e, t) {
	D(t, !0);
	let n = U(t, "rgb", 15), r = U(t, "hsv", 15), i = U(t, "hex", 15), a = /^#?([A-F0-9]{6}|[A-F0-9]{8})$/i, o = /* @__PURE__ */ k(() => t.textInputModes[0] || "hex"), s = /* @__PURE__ */ k(() => t.textInputModes[(t.textInputModes.indexOf(R(o)) + 1) % t.textInputModes.length]), c = /* @__PURE__ */ k(() => Math.round(r().h)), l = /* @__PURE__ */ k(() => Math.round(r().s)), u = /* @__PURE__ */ k(() => Math.round(r().v)), d = /* @__PURE__ */ k(() => r().a === void 0 ? 1 : Math.round(r().a * 100) / 100);
	function f(e) {
		let n = e.target;
		a.test(n.value) && (i(n.value), t.onInput({ hex: i() }));
	}
	function p(e) {
		return function(r) {
			let i = parseFloat(r.target.value);
			n({
				...n(),
				[e]: isNaN(i) ? 0 : i
			}), t.onInput({ rgb: n() });
		};
	}
	function m(e) {
		return function(n) {
			let i = parseFloat(n.target.value);
			r({
				...r(),
				[e]: isNaN(i) ? 0 : i
			}), t.onInput({ hsv: r() });
		};
	}
	var h = xp(), g = N(h), _ = N(g), v = (e) => {
		var n = hp();
		ua(n), qi(n, "", {}, { flex: 3 }), F(() => {
			H(n, "aria-label", t.texts.label.hex), da(n, i());
		}), z("input", n, f), V(e, n);
	}, ee = (e) => {
		var r = gp(), i = wn(r);
		ua(i);
		var a = /* @__PURE__ */ k(() => p("r")), o = P(i, 2);
		ua(o);
		var s = /* @__PURE__ */ k(() => p("g")), c = P(o, 2);
		ua(c);
		var l = /* @__PURE__ */ k(() => p("b"));
		F(() => {
			H(i, "aria-label", t.texts.label.r), da(i, n().r), H(o, "aria-label", t.texts.label.g), da(o, n().g), H(c, "aria-label", t.texts.label.b), da(c, n().b);
		}), z("input", i, function(...e) {
			R(a)?.apply(this, e);
		}), z("input", o, function(...e) {
			R(s)?.apply(this, e);
		}), z("input", c, function(...e) {
			R(l)?.apply(this, e);
		}), V(e, r);
	}, y = (e) => {
		var n = _p(), r = wn(n);
		ua(r);
		var i = /* @__PURE__ */ k(() => m("h")), a = P(r, 2);
		ua(a);
		var o = /* @__PURE__ */ k(() => m("s")), s = P(a, 2);
		ua(s);
		var d = /* @__PURE__ */ k(() => m("v"));
		F(() => {
			H(r, "aria-label", t.texts.label.h), da(r, R(c)), H(a, "aria-label", t.texts.label.s), da(a, R(l)), H(s, "aria-label", t.texts.label.v), da(s, R(u));
		}), z("input", r, function(...e) {
			R(i)?.apply(this, e);
		}), z("input", a, function(...e) {
			R(o)?.apply(this, e);
		}), z("input", s, function(...e) {
			R(d)?.apply(this, e);
		}), V(e, n);
	};
	xi(_, (e) => {
		R(o) === "hex" ? e(v) : R(o) === "rgb" ? e(ee, 1) : e(y, -1);
	});
	var b = P(_, 2), x = (e) => {
		var n = vp();
		ua(n);
		var r = /* @__PURE__ */ k(() => R(o) === "hsv" ? m("a") : p("a"));
		F(() => {
			H(n, "aria-label", t.texts.label.a), da(n, R(d));
		}), z("input", n, function(...e) {
			R(r)?.apply(this, e);
		}), V(e, n);
	};
	xi(b, (e) => {
		t.isAlpha && e(x);
	}), E(g);
	var te = P(g, 2), S = (e) => {
		var n = yp(), r = N(n), i = Tn(r, !0), a = Tn(P(r, 2));
		E(n), F(() => {
			ui(i, t.texts.color[R(o)]), ui(a, `${t.texts.changeTo ?? ""} ${t.texts.color[R(s)] ?? ""}`);
		}), z("click", n, () => M(o, R(s))), V(e, n);
	}, C = (e) => {
		var n = bp(), r = Tn(n, !0);
		F(() => ui(r, t.texts.color[R(o)])), V(e, n);
	};
	xi(te, (e) => {
		t.textInputModes.length > 1 ? e(S) : e(C, -1);
	}), E(h), V(e, h), O();
}
zr(["input", "click"]);
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/variant/default/Wrapper.svelte
var Cp = /* @__PURE__ */ B("<div aria-label=\"color picker\"><!></div>");
function wp(e, t) {
	D(t, !0);
	let n = U(t, "wrapper", 15);
	var r = Cp();
	let i;
	_i(N(r), () => t.children), E(r), Ta(r, (e) => n(e), () => n()), F(() => {
		i = Gi(r, 1, "wrapper svelte-1d2zia0", null, i, { "is-open": t.isOpen }), H(r, "role", t.isDialog ? "dialog" : void 0);
	}), V(e, r), O();
}
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/components/ColorPicker.svelte
var Tp = /* @__PURE__ */ B("<input type=\"hidden\"/>"), Ep = /* @__PURE__ */ B("<div class=\"a svelte-5gicvy\"><!></div>"), Dp = /* @__PURE__ */ B("<!> <!> <div class=\"h svelte-5gicvy\"><!></div> <!> <!> <!> <!>", 1), Op = /* @__PURE__ */ B("<span><!> <!></span>");
function kp(e, t) {
	D(t, !0);
	let n = U(t, "components", 19, () => ({})), r = U(t, "label", 3, "Choose a color"), i = U(t, "name", 3, void 0), a = U(t, "nullable", 3, !1), o = U(t, "rgb", 31, () => pn(a() ? null : {
		r: 255,
		g: 0,
		b: 0,
		a: 1
	})), s = U(t, "hsv", 31, () => pn(a() ? null : {
		h: 0,
		s: 100,
		v: 100,
		a: 1
	})), c = U(t, "hex", 31, () => pn(a() ? null : "#ff0000")), l = U(t, "color", 15, null), u = U(t, "isDark", 15, !1), d = U(t, "isAlpha", 3, !0), f = U(t, "isDialog", 3, !0), p = U(t, "isOpen", 31, () => !f()), m = U(t, "position", 3, "responsive"), h = U(t, "dir", 3, "ltr"), g = U(t, "isTextInput", 3, !0), _ = U(t, "textInputModes", 19, () => [
		"hex",
		"rgb",
		"hsv"
	]), v = U(t, "sliderDirection", 3, "vertical"), ee = U(t, "disableCloseClickOutside", 3, !1), y = U(t, "a11yColors", 19, () => [{ bgHex: "#ffffff" }]), b = U(t, "a11yLevel", 3, "AA"), x = U(t, "texts", 3, void 0), te = U(t, "a11yTexts", 3, void 0), S = /* @__PURE__ */ j(pn({
		r: 255,
		g: 0,
		b: 0,
		a: 1
	})), C = /* @__PURE__ */ j(pn({
		h: 0,
		s: 100,
		v: 100,
		a: 1
	})), ne = /* @__PURE__ */ j("#ff0000"), re = /* @__PURE__ */ j(!1), ie = /* @__PURE__ */ j(pn(R(re))), ae = /* @__PURE__ */ j(void 0), oe = /* @__PURE__ */ j(void 0), se = /* @__PURE__ */ j(void 0), ce, le = /* @__PURE__ */ j(1080), ue = /* @__PURE__ */ j(720), de = {
		pickerIndicator: dp,
		textInput: Sp,
		input: sp,
		nullabilityCheckbox: lp,
		wrapper: wp
	};
	function fe() {
		return {
			...de,
			...n()
		};
	}
	function pe() {
		return {
			label: {
				...vf.label,
				...x()?.label
			},
			color: {
				...vf.color,
				...x()?.color
			},
			changeTo: x()?.changeTo ?? vf.changeTo,
			swatch: {
				...x()?.swatch,
				...vf.swatch
			}
		};
	}
	function me({ target: e }) {
		f() && (R(oe)?.contains(e) || R(oe)?.isSameNode(e) ? p(!p()) : p() && !R(se)?.contains(e) && !ee() && p(!1));
	}
	function he({ key: e, target: t }) {
		f() && R(oe) && R(ae) && (e === "Enter" && R(oe).contains(t) ? (p(!p()), setTimeout(() => {
			R(se) && (ce = xf(R(se)));
		})) : e === "Escape" && p() && (p(!1), R(ae).contains(t) && (R(oe)?.focus(), ce?.destroy())));
	}
	function ge(e) {
		c(e), s(ep(e).toHsv()), o(ep(e).toRgb()), M(ie, !1), M(re, !1), ve();
	}
	function _e() {
		return !(s() && o() && s().h === R(C).h && s().s === R(C).s && s().v === R(C).v && s().a === R(C).a && o().r === R(S).r && o().g === R(S).g && o().b === R(S).b && o().a === R(S).a && c() === R(ne));
	}
	function ve() {
		R(re) && !R(ie) ? (M(ie, !0), s(null), o(null), c(null), t.onInput?.({
			color: l(),
			hsv: s(),
			rgb: o(),
			hex: c()
		})) : R(ie) && !R(re) ? (M(ie, !1), s(Qe(R(C))), o(Qe(R(S))), c(Qe(R(ne))), t.onInput?.({
			color: l(),
			hsv: s(),
			rgb: o(),
			hex: c()
		})) : !s() && !o() && !c() ? (M(re, M(ie, !0), !0), t.onInput?.({
			color: null,
			hsv: s(),
			rgb: o(),
			hex: c()
		})) : _e() && (M(re, !1), s() && s().a === void 0 && s({
			...s(),
			a: 1
		}), R(C).a === void 0 && M(C, {
			...R(C),
			a: 1
		}, !0), o() && o().a === void 0 && o({
			...o(),
			a: 1
		}), R(S).a === void 0 && M(S, {
			...R(S),
			a: 1
		}, !0), c()?.substring(7) === "ff" && c(c().substring(0, 7)), R(ne)?.substring(7) === "ff" && M(ne, R(ne).substring(0, 7), !0), s() && (s().h !== R(C).h || s().s !== R(C).s || s().v !== R(C).v || s().a !== R(C).a || !o() && !c()) ? (l(ep(s())), o(l().toRgb()), c(l().toHex())) : o() && (o().r !== R(S).r || o().g !== R(S).g || o().b !== R(S).b || o().a !== R(S).a || !s() && !c()) ? (l(ep(o())), c(l().toHex()), s(l().toHsv())) : c() && (c() !== R(ne) || !s() && !o()) && (l(ep(c())), o(l().toRgb()), s(l().toHsv())), l() && u(l().isDark()), c() && s() && o() && (M(C, Qe(s()), !0), M(S, Qe(o()), !0), M(ne, c(), !0), M(ie, R(re), !0), t.onInput?.({
			color: l(),
			hsv: s(),
			rgb: o(),
			hex: c()
		})));
	}
	Ln(() => {
		(s() || o() || c()) && ve();
	}), Ln(() => {
		R(re), ve();
	});
	function ye(e) {
		return (t) => {
			s() || (M(re, !1), M(ie, !1), s(Qe(R(C)))), s({
				...s(),
				[e]: t
			});
		};
	}
	function be(e) {
		return (t) => {
			s() || (M(re, !1), M(ie, !1), s(Qe(R(C)))), s({
				...s(),
				...Object.fromEntries(e.map((e) => [e, t[e]]))
			});
		};
	}
	async function xe() {
		if (await Or(), m() === "fixed" || !p() || !f() || !R(oe) || !R(se)) return;
		let e = R(se).getBoundingClientRect(), t = R(oe).getBoundingClientRect();
		if ((m() === "responsive" || m() === "responsive-y") && (t.top + e.height + 12 > R(ue) ? R(se).style.top = `-${e.height + 12}px` : R(se).style.top = `${t.height + 12}px`), m() === "responsive" || m() === "responsive-x") {
			if (h() === "rtl") {
				let n = t.left + t.width - e.width < 0;
				console.log(n, t.left - e.width, t.left, e.width), n ? R(se).style.left = "0px" : R(se).style.left = `${t.width - e.width}px`;
			} else t.left + e.width > R(le) ? R(se).style.left = `${t.width - e.width}px` : R(se).style.left = "0px";
		}
	}
	Ln(() => {
		R(le) && R(ue) && p() && xe();
	});
	let Se = /* @__PURE__ */ k(fe);
	var Ce = Op();
	Rr("mousedown", gn, me), Rr("keyup", gn, he), Rr("scroll", gn, xe);
	var we = N(Ce), Te = (e) => {
		var t = Yr();
		Pi(wn(t), () => R(Se).input, (e, t) => {
			t(e, {
				get hex() {
					return c();
				},
				get label() {
					return r();
				},
				get name() {
					return i();
				},
				get dir() {
					return h();
				},
				get labelElement() {
					return R(oe);
				},
				set labelElement(e) {
					M(oe, e, !0);
				}
			});
		}), V(e, t);
	}, Ee = (e) => {
		var t = Tp();
		ua(t), F(() => {
			da(t, c()), H(t, "name", i());
		}), V(e, t);
	};
	xi(we, (e) => {
		f() ? e(Te) : i() && e(Ee, 1);
	}), Pi(P(we, 2), () => R(Se).wrapper, (e, n) => {
		n(e, {
			get isOpen() {
				return p();
			},
			get isDialog() {
				return f();
			},
			get wrapper() {
				return R(se);
			},
			set wrapper(e) {
				M(se, e, !0);
			},
			children: (e, n) => {
				var r = Dp(), i = wn(r), l = (e) => {
					var t = Yr(), n = wn(t);
					{
						let e = /* @__PURE__ */ k(pe);
						Pi(n, () => R(Se).nullabilityCheckbox, (t, n) => {
							n(t, {
								get texts() {
									return R(e);
								},
								get isUndefined() {
									return R(re);
								},
								set isUndefined(e) {
									M(re, e, !0);
								}
							});
						});
					}
					V(e, t);
				};
				xi(i, (e) => {
					a() && e(l);
				});
				var f = P(i, 2);
				{
					let e = /* @__PURE__ */ k(fe), t = /* @__PURE__ */ k(() => s()?.h ?? R(C).h), n = /* @__PURE__ */ k(() => s()?.s ?? R(C).s), r = /* @__PURE__ */ k(() => s()?.v ?? R(C).v), i = /* @__PURE__ */ k(() => be(["s", "v"])), a = /* @__PURE__ */ k(pe);
					ap(f, {
						get components() {
							return R(e);
						},
						get h() {
							return R(t);
						},
						get s() {
							return R(n);
						},
						get v() {
							return R(r);
						},
						get onInput() {
							return R(i);
						},
						get isDark() {
							return u();
						},
						get texts() {
							return R(a);
						}
					});
				}
				var p = P(f, 2), m = N(p);
				{
					let e = /* @__PURE__ */ k(() => s()?.h ?? R(C).h), t = /* @__PURE__ */ k(() => ye("h")), n = /* @__PURE__ */ k(() => v() === "vertical"), r = /* @__PURE__ */ k(() => pe().label.h);
					rp(m, {
						min: 0,
						max: 360,
						step: 1,
						get value() {
							return R(e);
						},
						get onInput() {
							return R(t);
						},
						get direction() {
							return v();
						},
						get reverse() {
							return R(n);
						},
						get ariaLabel() {
							return R(r);
						}
					});
				}
				E(p);
				var h = P(p, 2), ee = (e) => {
					var t = Ep();
					let n;
					var r = N(t);
					{
						let e = /* @__PURE__ */ k(() => s()?.a ?? R(C).a), t = /* @__PURE__ */ k(() => ye("a")), n = /* @__PURE__ */ k(() => v() === "vertical"), i = /* @__PURE__ */ k(() => pe().label.a);
						rp(r, {
							min: 0,
							max: 1,
							step: .01,
							get value() {
								return R(e);
							},
							get onInput() {
								return R(t);
							},
							get direction() {
								return v();
							},
							get reverse() {
								return R(n);
							},
							get ariaLabel() {
								return R(i);
							}
						});
					}
					E(t), F((e) => n = qi(t, "", n, { "--alphaless-color": e }), [() => (c() ? c() : R(ne)).substring(0, 7)]), V(e, t);
				};
				xi(h, (e) => {
					d() && e(ee);
				});
				var x = P(h, 2), ie = (e) => {
					{
						let n = /* @__PURE__ */ k(pe);
						mp(e, {
							get swatches() {
								return t.swatches;
							},
							selectSwatch: ge,
							get texts() {
								return R(n);
							}
						});
					}
				};
				xi(x, (e) => {
					t.swatches && t.swatches.length > 0 && e(ie);
				});
				var ae = P(x, 2), oe = (e) => {
					var t = Yr(), n = wn(t);
					{
						let e = /* @__PURE__ */ k(() => c() ?? R(ne)), t = /* @__PURE__ */ k(() => o() ?? R(S)), r = /* @__PURE__ */ k(() => s() ?? R(C)), i = /* @__PURE__ */ k(pe);
						Pi(n, () => R(Se).textInput, (n, a) => {
							a(n, {
								get hex() {
									return R(e);
								},
								get rgb() {
									return R(t);
								},
								get hsv() {
									return R(r);
								},
								onInput: (e) => {
									e.hsv ? s(e.hsv) : e.rgb ? o(e.rgb) : e.hex && c(e.hex);
								},
								get isAlpha() {
									return d();
								},
								get textInputModes() {
									return _();
								},
								get texts() {
									return R(i);
								}
							});
						});
					}
					V(e, t);
				};
				xi(ae, (e) => {
					g() && e(oe);
				});
				var se = P(ae, 2), ce = (e) => {
					var t = Yr(), n = wn(t);
					{
						let e = /* @__PURE__ */ k(fe), t = /* @__PURE__ */ k(() => c() || "#00000000");
						Pi(n, () => R(Se).a11yNotice, (n, r) => {
							r(n, {
								get components() {
									return R(e);
								},
								get a11yColors() {
									return y();
								},
								get hex() {
									return R(t);
								},
								get a11yTexts() {
									return te();
								},
								get a11yLevel() {
									return b();
								}
							});
						});
					}
					V(e, t);
				}, le = /* @__PURE__ */ k(() => fe().a11yNotice);
				xi(se, (e) => {
					R(le) && e(ce);
				}), V(e, r);
			},
			$$slots: { default: !0 }
		});
	}), E(Ce), Ta(Ce, (e) => M(ae, e), () => R(ae)), F(() => Gi(Ce, 1, `color-picker ${v() ?? ""}`, "svelte-5gicvy")), Ea("innerWidth", (e) => M(le, e, !0)), Ea("innerHeight", (e) => M(ue, e, !0)), V(e, Ce), O();
}
// ../../node_modules/.pnpm/svelte-awesome-color-picker@4.1.3_svelte@5.57.3_@typescript-eslint+types@8.72.1_/node_modules/svelte-awesome-color-picker/dist/index.js
var Ap = kp, jp = /* @__PURE__ */ B("<div class=\"gl-style-editor-color__popup svelte-1w13ld8\" role=\"dialog\"><!></div>"), Mp = /* @__PURE__ */ B("<div class=\"gl-style-editor-color svelte-1w13ld8\"><button class=\"gl-style-editor-color__toggle svelte-1w13ld8\" type=\"button\"><span class=\"gl-style-editor-color__swatch svelte-1w13ld8\"><span class=\"gl-style-editor-color__preview svelte-1w13ld8\"></span></span> <span class=\"gl-style-editor-color__hex svelte-1w13ld8\"> </span> <span class=\"gl-style-editor-color__alpha svelte-1w13ld8\"><span class=\"gl-style-editor-color__alpha-label svelte-1w13ld8\">Opacity</span> </span></button> <!></div>");
function Np(e, t) {
	D(t, !0);
	let n = U(t, "value", 15), r = /* @__PURE__ */ j(!1), i = /* @__PURE__ */ j(void 0), a = /* @__PURE__ */ j(void 0), o = /* @__PURE__ */ j(0), s = /* @__PURE__ */ j(void 0), c = () => {
		if (!R(r) || !R(a)) return;
		let e = R(a).getBoundingClientRect(), t = e.bottom + 6, n = e.top - 6 - R(o), i = window.innerHeight - R(o) - 8, c = t <= i ? t : n >= 8 ? n : Math.max(Math.min(t, i), 8), l = Math.min(Math.max(e.left, 8), Math.max(window.innerWidth - 232 - 8, 8));
		M(s, {
			left: l,
			top: c
		}, !0);
	};
	Ln(() => {
		if (!R(r)) return;
		R(o), c();
		let e = () => c();
		window.addEventListener("scroll", e, !0), window.addEventListener("resize", e);
		let t = new ResizeObserver(e), n = R(a)?.closest(".gl-style-editor-dialog");
		n && t.observe(n);
		let i = new MutationObserver(e);
		return n && i.observe(n, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => {
			window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), t.disconnect(), i.disconnect();
		};
	});
	let l = (e) => Math.round(e).toString(16).padStart(2, "0"), u = /* @__PURE__ */ k(() => {
		let e = parseInt(n().hex.slice(1), 16);
		return {
			r: e >> 16 & 255,
			g: e >> 8 & 255,
			b: e & 255,
			a: n().alpha
		};
	}), d = /* @__PURE__ */ k(() => Math.round(n().alpha * 100)), f = (e) => {
		if (!e) return;
		let r = Math.round((e.a ?? 1) * 100) / 100, i = {
			hex: Math.abs(e.r - R(u).r) <= 1 && Math.abs(e.g - R(u).g) <= 1 && Math.abs(e.b - R(u).b) <= 1 && r !== n().alpha ? n().hex : `#${l(e.r)}${l(e.g)}${l(e.b)}`,
			alpha: r
		};
		(i.hex !== n().hex || i.alpha !== n().alpha) && (n(i), t.onchange?.(i));
	}, p = (e) => {
		R(r) && R(i) && !R(i).contains(e.target) && M(r, !1);
	}, m = (e) => {
		e.key === "Escape" && R(r) && R(i) && (e.stopPropagation(), M(r, !1), R(a)?.focus());
	};
	var h = Mp();
	Rr("pointerdown", gn, p);
	var g = N(h), _ = N(g), v = N(_);
	let ee;
	E(_);
	var y = P(_, 2), b = Tn(y, !0), x = P(y, 2), te = P(N(x));
	E(x), E(g), Ta(g, (e) => M(a, e), () => R(a));
	var S = P(g, 2), C = (e) => {
		var n = jp();
		let r;
		Ap(N(n), {
			get rgb() {
				return R(u);
			},
			isDialog: !1,
			sliderDirection: "horizontal",
			textInputModes: ["hex", "rgb"],
			texts: { label: { a: "opacity" } },
			onInput: (e) => f(e.rgb)
		}), E(n), F(() => {
			H(n, "id", `${t.id ?? ""}-picker`), H(n, "aria-label", t.label ? `${t.label} picker` : "Colour picker"), r = qi(n, "", r, {
				left: `${R(s)?.left ?? 0 ?? ""}px`,
				top: `${R(s)?.top ?? 0 ?? ""}px`,
				visibility: R(s) ? void 0 : "hidden",
				width: "232px",
				padding: "12px",
				"--picker-width": "208px"
			});
		}), Ca(n, "offsetHeight", (e) => M(o, e)), V(e, n);
	};
	xi(S, (e) => {
		R(r) && e(C);
	}), E(h), Ta(h, (e) => M(i, e), () => R(i)), F(() => {
		H(g, "id", t.id), H(g, "name", t.name), H(g, "aria-label", t.label ? `${t.label}: ${n().hex}, opacity ${R(d)}%` : void 0), H(g, "aria-expanded", R(r)), H(g, "aria-controls", `${t.id ?? ""}-picker`), H(g, "title", t.label), ee = qi(v, "", ee, {
			"background-color": n().hex,
			opacity: n().alpha
		}), ui(b, n().hex), ui(te, ` ${R(d) ?? ""}%`);
	}), z("keydown", h, m), z("click", g, () => M(r, !R(r))), V(e, h), O();
}
zr(["keydown", "click"]);
// ../style-editor-ui/dist/utils/color.js
var Pp = (e) => Math.round(Math.min(Math.max(e, 0), 1) * 255).toString(16).padStart(2, "0");
function Fp(e) {
	let t;
	if (typeof e == "string" ? t = e : Array.isArray(e) && (e[0] === "rgb" || e[0] === "rgba") && e.slice(1).every((e) => typeof e == "number") && (t = `${e[0]}(${e.slice(1).join(",")})`), t === void 0) return;
	let n = Ks.parse(t);
	if (!n) return;
	let [r, i, a, o] = n.rgb;
	return {
		hex: `#${Pp(r)}${Pp(i)}${Pp(a)}`,
		alpha: Math.round(o * 100) / 100
	};
}
function Ip(e) {
	if (e.alpha >= 1) return e.hex;
	let t = parseInt(e.hex.slice(1), 16);
	return `rgba(${t >> 16 & 255}, ${t >> 8 & 255}, ${t & 255}, ${e.alpha})`;
}
// ../style-editor-ui/dist/utils/stops.js
function Lp(e) {
	if (Array.isArray(e)) {
		if (e[0] === "get" && typeof e[1] == "string") return e[1];
		if (e.length === 1 && typeof e[0] == "string") return e[0].replace(/-/g, " ");
	}
	return "value";
}
var Rp = (e) => Array.isArray(e) ? e.join(", ") : typeof e == "string" ? e : JSON.stringify(e);
function zp(e, t) {
	let n = t(e);
	if (n !== void 0) return {
		kind: "constant",
		value: n
	};
	if (e && typeof e == "object" && !Array.isArray(e) && "stops" in e) {
		let n = e;
		if (!Array.isArray(n.stops)) return { kind: "expression" };
		let r = n.stops.map((e) => t(e[1]));
		if (r.some((e) => e === void 0)) return { kind: "expression" };
		let i = n.property ?? "zoom";
		return {
			kind: "stops",
			stops: n.stops.map((e, t) => ({
				label: `${i} ${Rp(e[0])}`,
				value: r[t]
			})),
			update: (e) => ({
				...n,
				stops: n.stops.map((t, n) => [t[0], e[n]])
			})
		};
	}
	if (!Array.isArray(e)) return { kind: "expression" };
	let [r] = e, i = [], a = [];
	if (r === "interpolate" || r === "interpolate-hcl" || r === "interpolate-lab") {
		let t = Lp(e[2]);
		for (let n = 3; n + 1 < e.length; n += 2) i.push(n + 1), a.push(`${t} ${Rp(e[n])}`);
	} else if (r === "step") {
		let t = Lp(e[1]);
		i.push(2), a.push(`${t} < ${Rp(e[3])}`);
		for (let n = 3; n + 1 < e.length; n += 2) i.push(n + 1), a.push(`${t} ≥ ${Rp(e[n])}`);
	} else if (r === "match") {
		let t = Lp(e[1]);
		for (let n = 2; n + 1 < e.length; n += 2) i.push(n + 1), a.push(`${t} = ${Rp(e[n])}`);
		i.push(e.length - 1), a.push("other");
	} else return { kind: "expression" };
	let o = i.map((n) => t(e[n]));
	return i.length === 0 || o.some((e) => e === void 0) ? { kind: "expression" } : {
		kind: "stops",
		stops: o.map((e, t) => ({
			label: a[t],
			value: e
		})),
		update: (t) => {
			let n = [...e];
			return i.forEach((e, r) => n[e] = t[r]), n;
		}
	};
}
// ../style-editor-ui/dist/controls/ExpressionNote.svelte
var Bp = /* @__PURE__ */ B("<div class=\"gl-style-editor-expression svelte-jq76nz\"><code class=\"gl-style-editor-expression__code svelte-jq76nz\"> </code> <button type=\"button\" class=\"gl-style-editor-expression__edit svelte-jq76nz\"><!> <span>Edit in the manual editor</span></button></div>");
function Vp(e, t) {
	D(t, !0);
	let n = hf(), r = /* @__PURE__ */ k(() => JSON.stringify(t.value));
	var i = Bp(), a = N(i), o = Tn(a, !0), s = P(a, 2);
	cf(N(s), {
		get icon() {
			return Po;
		},
		name: "manualEditor"
	}), je(2), E(s), E(i), F(() => {
		H(a, "title", R(r)), ui(o, R(r));
	}), z("click", s, () => n.openManualEditor()), V(e, i), O();
}
zr(["click"]);
// ../style-editor-ui/dist/controls/Stops.svelte
var Hp = /* @__PURE__ */ B("<li class=\"gl-style-editor-stops__stop svelte-rosk3s\"><span class=\"gl-style-editor-stops__label svelte-rosk3s\"> </span> <div class=\"gl-style-editor-stops__control\"><!></div></li>"), Up = /* @__PURE__ */ B("<ul class=\"gl-style-editor-stops svelte-rosk3s\"></ul>");
function Wp(e, t) {
	var n = Up();
	Oi(n, 21, () => t.stops, wi, (e, n, r) => {
		var i = Hp(), a = N(i), o = Tn(a, !0), s = P(a, 2);
		_i(N(s), () => t.control, () => R(n), () => r), E(s), E(i), F(() => {
			H(a, "title", R(n).label), ui(o, R(n).label);
		}), V(e, i);
	}), E(n), V(e, n);
}
// ../style-editor-ui/dist/utils/debounce.js
function Gp(e, t) {
	let n, r, i = () => {
		if (n = void 0, !r) return;
		let t = r;
		r = void 0, e(...t);
	}, a = (...e) => {
		r = e, n !== void 0 && clearTimeout(n), n = setTimeout(i, t);
	};
	return a.flush = () => {
		n !== void 0 && clearTimeout(n), i();
	}, a;
}
function Kp(e, t) {
	return Gp((n) => {
		let r = t();
		for (let t of [r.property, ...r.linked ?? []]) e.setProperty(r.type, t, n);
	}, 60);
}
var qp = (e) => Math.round(e * 1e6) / 1e6;
// ../style-editor-ui/dist/controls/ColorProperty.svelte
function Jp(e, t) {
	D(t, !0);
	let n = hf(), r = /* @__PURE__ */ k(() => `${n.idPrefix}-${t.field.property}`), i = pn(zp(t.value, Fp)), a = Kp(n, () => t.field);
	yi(() => a.flush());
	let o = () => {
		i.kind === "stops" && a(i.update(i.stops.map((e) => Ip(e.value))));
	};
	var s = Yr(), c = wn(s), l = (e) => {
		Np(e, {
			get id() {
				return R(r);
			},
			get name() {
				return t.field.property;
			},
			get label() {
				return t.field.label;
			},
			onchange: (e) => a(Ip(e)),
			get value() {
				return i.value;
			},
			set value(e) {
				i.value = e;
			}
		});
	}, u = (e) => {
		Wp(e, {
			get stops() {
				return i.stops;
			},
			control: (e, n = g, i = g) => {
				Np(e, {
					get id() {
						return `${R(r) ?? ""}-${i() ?? ""}`;
					},
					get name() {
						return `${t.field.property ?? ""}-${i() ?? ""}`;
					},
					get label() {
						return `${t.field.label ?? ""}, ${n().label ?? ""}`;
					},
					onchange: o,
					get value() {
						return n().value;
					},
					set value(e) {
						n().value = e;
					}
				});
			},
			$$slots: { control: !0 }
		});
	}, d = (e) => {
		Vp(e, { get value() {
			return t.value;
		} });
	};
	xi(c, (e) => {
		i.kind === "constant" ? e(l) : i.kind === "stops" ? e(u, 1) : e(d, -1);
	}), V(e, s), O();
}
// ../style-editor-ui/dist/components/Switch.svelte
var Yp = /* @__PURE__ */ B("<input class=\"gl-style-editor-switch svelte-1rfly9n\" type=\"checkbox\" role=\"switch\"/>");
function Xp(e, t) {
	D(t, !0);
	let n = U(t, "checked", 15);
	var r = Yp();
	ua(r), F(() => {
		H(r, "id", t.id), H(r, "name", t.name), fa(r, n());
	}), z("change", r, (e) => {
		n(e.currentTarget.checked), t.onchange?.(n());
	}), V(e, r), O();
}
zr(["change"]);
// ../style-editor-ui/dist/controls/HeatmapGenerator.svelte
function Zp(e, t) {
	D(t, !0);
	let { map: n, layer: r } = hf(), i = `${r.id} heatmap`, a = /* @__PURE__ */ j(!!n.getLayer(i));
	function o() {
		if (!("source" in r)) return;
		let e = {
			id: i,
			type: "heatmap",
			source: r.source,
			layout: { visibility: "visible" },
			paint: {
				"heatmap-color": [
					"interpolate",
					["linear"],
					["heatmap-density"],
					0,
					"rgba(0, 0, 255, 0)",
					.1,
					"royalblue",
					.3,
					"cyan",
					.5,
					"lime",
					.7,
					"yellow",
					1,
					"red"
				],
				"heatmap-intensity": 1,
				"heatmap-opacity": 1,
				"heatmap-radius": 30,
				"heatmap-weight": 1
			}
		};
		return "source-layer" in r && r["source-layer"] && (e["source-layer"] = r["source-layer"]), "filter" in r && r.filter && (e.filter = r.filter), r.minzoom !== void 0 && (e.minzoom = r.minzoom), r.maxzoom !== void 0 && (e.maxzoom = r.maxzoom), e;
	}
	Xp(e, {
		get id() {
			return t.id;
		},
		name: "heatmap",
		onchange: (e) => {
			if (e && !n.getLayer(i)) {
				let e = o();
				e && n.addLayer(e, r.id);
			} else !e && n.getLayer(i) && n.removeLayer(i);
			M(a, !!n.getLayer(i));
		},
		get checked() {
			return R(a);
		},
		set checked(e) {
			M(a, e, !0);
		}
	}), O();
}
// ../style-editor-ui/dist/components/NumberInput.svelte
var Qp = /* @__PURE__ */ B("<span class=\"gl-style-editor-number__unit svelte-1x6724w\"> </span>"), $p = /* @__PURE__ */ B("<div class=\"gl-style-editor-number svelte-1x6724w\"><input class=\"gl-style-editor-number__range svelte-1x6724w\" type=\"range\" tabindex=\"-1\"/> <div class=\"gl-style-editor-number__box svelte-1x6724w\"><input class=\"gl-style-editor-number__input svelte-1x6724w\" type=\"number\"/> <!></div></div>");
function em(e, t) {
	D(t, !0);
	let n = U(t, "value", 15), r = /* @__PURE__ */ k(() => Math.min(Math.max((n() - t.min) / Math.max(t.max - t.min, 2 ** -52) * 100, 0), 100)), i = (e) => {
		let r = Number(e);
		e.trim() !== "" && Number.isFinite(r) && (n(r), t.onchange?.(r));
	};
	var a = $p(), o = N(a);
	ua(o);
	let s;
	var c = P(o, 2), l = N(c);
	ua(l);
	var u = P(l, 2), d = (e) => {
		var n = Qp(), r = Tn(n, !0);
		F(() => ui(r, t.unit)), V(e, n);
	};
	xi(u, (e) => {
		t.unit && e(d);
	}), E(c), E(a), F((e) => {
		H(o, "name", t.name), H(o, "min", t.min), H(o, "max", t.max), H(o, "step", t.step), da(o, e), H(o, "aria-label", t.label), s = qi(o, "", s, { "--gl-style-editor-range-progress": `${R(r) ?? ""}%` }), H(l, "id", t.id), H(l, "name", t.name), H(l, "step", t.step), da(l, n()), H(l, "aria-label", t.label);
	}, [() => Math.min(Math.max(n(), t.min), t.max)]), z("input", o, (e) => i(e.currentTarget.value)), z("input", l, (e) => i(e.currentTarget.value)), V(e, a), O();
}
zr(["input"]);
// ../style-editor-ui/dist/controls/NumberProperty.svelte
function tm(e, t) {
	D(t, !0);
	let n = hf(), r = /* @__PURE__ */ k(() => `${n.idPrefix}-${t.field.property}`), i = /* @__PURE__ */ k(() => t.field.percent ? 100 : 1), a = /* @__PURE__ */ k(() => t.field.percent ? "%" : t.field.unit), o = pn(zp(t.value, (e) => typeof e == "number" ? qp(e * (t.field.percent ? 100 : 1)) : void 0)), s = Kp(n, () => t.field);
	yi(() => s.flush());
	let c = (e) => s(qp(e / R(i))), l = () => {
		o.kind === "stops" && s(o.update(o.stops.map((e) => qp(e.value / R(i)))));
	};
	var u = Yr(), d = wn(u), f = (e) => {
		em(e, {
			get id() {
				return R(r);
			},
			get name() {
				return t.field.property;
			},
			get label() {
				return t.field.label;
			},
			get min() {
				return t.field.min;
			},
			get max() {
				return t.field.max;
			},
			get step() {
				return t.field.step;
			},
			get unit() {
				return R(a);
			},
			onchange: c,
			get value() {
				return o.value;
			},
			set value(e) {
				o.value = e;
			}
		});
	}, p = (e) => {
		Wp(e, {
			get stops() {
				return o.stops;
			},
			control: (e, n = g, i = g) => {
				em(e, {
					get id() {
						return `${R(r) ?? ""}-${i() ?? ""}`;
					},
					get name() {
						return `${t.field.property ?? ""}-${i() ?? ""}`;
					},
					get label() {
						return `${t.field.label ?? ""}, ${n().label ?? ""}`;
					},
					get min() {
						return t.field.min;
					},
					get max() {
						return t.field.max;
					},
					get step() {
						return t.field.step;
					},
					get unit() {
						return R(a);
					},
					onchange: l,
					get value() {
						return n().value;
					},
					set value(e) {
						n().value = e;
					}
				});
			},
			$$slots: { control: !0 }
		});
	}, m = (e) => {
		Vp(e, { get value() {
			return t.value;
		} });
	};
	xi(d, (e) => {
		o.kind === "constant" ? e(f) : o.kind === "stops" ? e(p, 1) : e(m, -1);
	}), V(e, u), O();
}
// ../style-editor-ui/dist/components/Select.svelte
var nm = /* @__PURE__ */ B("<option> </option>"), rm = /* @__PURE__ */ B("<select class=\"gl-style-editor-select svelte-zk8atv\"></select>");
function im(e, t) {
	D(t, !0);
	let n = U(t, "value", 15);
	var r = rm();
	Oi(r, 21, () => t.options, (e) => e.value, (e, t) => {
		var r = nm(), i = Tn(r, !0), a = {};
		F(() => {
			Ji(r, R(t).value === n()), ui(i, R(t).label), a !== (a = R(t).value) && (r.value = (r.__value = a) ?? "");
		}), V(e, r);
	}), E(r);
	var i;
	Qi(r), F(() => {
		H(r, "id", t.id), H(r, "name", t.name), i !== (i = n()) && (r.value = (r.__value = i) ?? "", Zi(r, i));
	}), z("change", r, (e) => {
		n(e.currentTarget.value), t.onchange?.(n());
	}), V(e, r), O();
}
zr(["change"]);
// ../style-editor-ui/dist/controls/SelectProperty.svelte
function am(e, t) {
	D(t, !0);
	let n = hf(), r = /* @__PURE__ */ k(() => `${n.idPrefix}-${t.field.property}`), i = /* @__PURE__ */ k(() => {
		if (t.field.options) return t.field.options;
		let e = (Array.isArray(t.spec?.values) ? t.spec.values : Object.keys(t.spec?.values ?? {})).map((e) => ({
			label: e,
			value: e
		}));
		return t.spec?.default === void 0 ? [{
			label: "Default",
			value: void 0
		}, ...e] : e;
	}), a = (e) => JSON.stringify(e ?? null), o = /* @__PURE__ */ j(pn(String(R(i).findIndex((e) => a(e.value) === a(t.value ?? t.spec?.default))))), s = Kp(n, () => t.field);
	var c = Yr(), l = wn(c), u = (e) => {
		Vp(e, { get value() {
			return t.value;
		} });
	}, d = (e) => {
		{
			let n = /* @__PURE__ */ k(() => R(i).map((e, t) => ({
				label: e.label,
				value: String(t)
			})));
			im(e, {
				get id() {
					return R(r);
				},
				get name() {
					return t.field.property;
				},
				get options() {
					return R(n);
				},
				onchange: (e) => {
					s(R(i)[Number(e)].value), s.flush();
				},
				get value() {
					return R(o);
				},
				set value(e) {
					M(o, e, !0);
				}
			});
		}
	};
	xi(l, (e) => {
		R(o) === "-1" ? e(u) : e(d, -1);
	}), V(e, c), O();
}
// ../style-editor-ui/dist/controls/PropertyField.svelte
function om(e, t) {
	D(t, !0);
	let n = hf(), r = n.layer.type;
	var i = Yr(), a = wn(i), o = (e) => {
		_f(e, {
			name: "heatmap",
			get label() {
				return t.field.label;
			},
			get id() {
				return `${n.idPrefix ?? ""}-heatmap`;
			},
			help: { layerType: "heatmap" },
			inline: !0,
			children: (e, t) => {
				Zp(e, { get id() {
					return `${n.idPrefix ?? ""}-heatmap`;
				} });
			},
			$$slots: { default: !0 }
		});
	}, s = (e) => {
		let i = /* @__PURE__ */ k(() => rf(r, t.field.type, t.field.property)), a = /* @__PURE__ */ k(() => n.getProperty(t.field.type, t.field.property) ?? R(i)?.default);
		{
			let o = /* @__PURE__ */ k(() => ({
				layerType: r,
				type: t.field.type,
				property: t.field.property
			}));
			_f(e, {
				get name() {
					return t.field.property;
				},
				get label() {
					return t.field.label;
				},
				get id() {
					return `${n.idPrefix ?? ""}-${t.field.property ?? ""}`;
				},
				get help() {
					return R(o);
				},
				children: (e, n) => {
					var r = Yr(), o = wn(r), s = (e) => {
						tm(e, {
							get field() {
								return t.field;
							},
							get value() {
								return R(a);
							}
						});
					}, c = (e) => {
						Jp(e, {
							get field() {
								return t.field;
							},
							get value() {
								return R(a);
							}
						});
					}, l = (e) => {
						am(e, {
							get field() {
								return t.field;
							},
							get spec() {
								return R(i);
							},
							get value() {
								return R(a);
							}
						});
					};
					xi(o, (e) => {
						t.field.kind === "number" ? e(s) : t.field.kind === "color" ? e(c, 1) : e(l, -1);
					}), V(e, r);
				},
				$$slots: { default: !0 }
			});
		}
	};
	xi(a, (e) => {
		t.field.kind === "heatmap-generator" ? e(o) : e(s, -1);
	}), V(e, i), O();
}
// ../style-editor-ui/dist/panels/fields.js
var sm = (e, t) => ({
	kind: "number",
	type: "paint",
	property: e,
	linked: t,
	label: "Opacity",
	min: 0,
	max: 100,
	step: 1,
	percent: !0
}), cm = (e, t, n = "paint") => ({
	kind: "color",
	type: n,
	property: e,
	label: t
}), lm = (e, t, n, r = "paint") => ({
	kind: "number",
	type: r,
	property: e,
	label: t,
	...n
}), um = {
	kind: "heatmap-generator",
	label: "Heatmap"
}, dm = (e, t = 1) => ({
	min: 0,
	max: e,
	step: t,
	unit: "px"
}), fm = {
	min: 0,
	max: 359,
	step: 1,
	unit: "°"
}, pm = {
	min: -1,
	max: 1,
	step: .01
}, mm = ({ map: e, layer: t }) => {
	let n = e.getLayoutProperty(t.id, "icon-image");
	return typeof n == "string" && e.getImage(n)?.sdf === !0;
}, hm = ({ map: e, layer: t }) => !!e.getLayoutProperty(t.id, "icon-image"), gm = ({ map: e, layer: t }) => !!e.getLayoutProperty(t.id, "text-field"), _m = (e, t) => e.map((e) => ({
	...e,
	when: t
})), vm = {
	background: [sm("background-opacity"), cm("background-color", "Background color")],
	fill: [
		sm("fill-opacity"),
		cm("fill-color", "Fill color"),
		cm("fill-outline-color", "Fill outline color")
	],
	line: [
		um,
		sm("line-opacity"),
		cm("line-color", "Line color"),
		lm("line-width", "Line width", dm(20, .5)),
		{
			kind: "select",
			type: "paint",
			property: "line-dasharray",
			label: "Line pattern",
			options: [
				{
					label: "Solid",
					value: void 0
				},
				{
					label: "Dash",
					value: [10, 4]
				},
				{
					label: "Dash dot",
					value: [
						10,
						3,
						2,
						3
					]
				},
				{
					label: "Dot",
					value: [1, 1]
				}
			]
		},
		lm("line-blur", "Line blur", dm(20, .5))
	],
	symbol: [
		um,
		sm("icon-opacity", ["text-opacity"]),
		..._m([lm("icon-size", "Icon size", {
			min: 0,
			max: 10,
			step: .1
		}, "layout"), {
			kind: "select",
			type: "layout",
			property: "icon-overlap",
			label: "Icon overlap"
		}], hm),
		..._m([
			cm("icon-color", "Icon color"),
			cm("icon-halo-color", "Icon halo color"),
			lm("icon-halo-width", "Icon halo width", dm(10, .5)),
			lm("icon-halo-blur", "Icon halo blur", dm(10, .5))
		], mm),
		..._m([
			lm("text-size", "Text size", dm(64, .5), "layout"),
			cm("text-color", "Text color"),
			lm("text-rotate", "Text rotate", fm, "layout"),
			cm("text-halo-color", "Text halo color"),
			lm("text-halo-width", "Text halo width", dm(10, .5)),
			lm("text-halo-blur", "Text halo blur", dm(10, .5))
		], gm)
	],
	circle: [
		um,
		sm("circle-opacity"),
		lm("circle-radius", "Circle radius", dm(30, .5)),
		cm("circle-color", "Circle color"),
		lm("circle-stroke-width", "Circle stroke width", dm(20, .5)),
		cm("circle-stroke-color", "Circle stroke color")
	],
	"fill-extrusion": [
		sm("fill-extrusion-opacity"),
		cm("fill-extrusion-color", "Fill extrusion color"),
		lm("fill-extrusion-height", "Fill extrusion height", {
			min: 0,
			max: 200,
			step: 1,
			unit: "m"
		}),
		lm("fill-extrusion-base", "Fill extrusion base", {
			min: 0,
			max: 200,
			step: 1,
			unit: "m"
		})
	],
	hillshade: [
		lm("hillshade-exaggeration", "Hillshade exaggeration", {
			min: 0,
			max: 100,
			step: 1,
			percent: !0
		}),
		cm("hillshade-accent-color", "Hillshade accent color"),
		cm("hillshade-highlight-color", "Hillshade highlight color"),
		cm("hillshade-shadow-color", "Hillshade shadow color"),
		lm("hillshade-illumination-direction", "Hillshade illumination direction", fm)
	],
	raster: [
		sm("raster-opacity"),
		lm("raster-brightness-max", "Raster brightness max", {
			min: 0,
			max: 1,
			step: .01
		}),
		lm("raster-brightness-min", "Raster brightness min", {
			min: 0,
			max: 1,
			step: .01
		}),
		lm("raster-contrast", "Raster contrast", pm),
		lm("raster-saturation", "Raster saturation", pm),
		lm("raster-hue-rotate", "Raster hue rotate", fm),
		{
			kind: "select",
			type: "paint",
			property: "raster-resampling",
			label: "Raster resampling"
		}
	],
	heatmap: [
		sm("heatmap-opacity"),
		cm("heatmap-color", "Heatmap color"),
		lm("heatmap-intensity", "Heatmap intensity", {
			min: 0,
			max: 10,
			step: .1
		}),
		lm("heatmap-radius", "Heatmap radius", {
			min: 1,
			max: 100,
			step: 1,
			unit: "px"
		}),
		lm("heatmap-weight", "Heatmap weight", {
			min: 0,
			max: 10,
			step: .1
		})
	],
	"color-relief": [sm("color-relief-opacity"), cm("color-relief-color", "Color relief color")]
};
function ym(e) {
	return (vm[e.layer.type] ?? []).filter((t) => t.when?.(e) ?? !0);
}
function bm(e) {
	return (vm[e] ?? []).some((e) => e.kind !== "heatmap-generator" && e.type === "layout");
}
// ../style-editor-ui/dist/panels/LayerPanel.svelte
var xm = /* @__PURE__ */ B("<p class=\"gl-style-editor-panel__empty svelte-bzikaf\"> <button type=\"button\" class=\"gl-style-editor-panel__link svelte-bzikaf\">Use the manual editor</button>.</p>"), Sm = /* @__PURE__ */ B("<div></div>");
function Cm(e, t) {
	D(t, !1);
	let n = hf(), r = ym({
		map: n.map,
		layer: n.layer
	});
	Da();
	var i = Sm();
	Oi(i, 5, () => r, (e) => e.kind === "heatmap-generator" ? e.kind : e.property, (e, t) => {
		om(e, { get field() {
			return R(t);
		} });
	}, (e) => {
		var t = xm(), r = N(t), i = P(r);
		je(), E(t), F(() => ui(r, `The ${n.layer.type ?? ""} layer has no property to edit here. `)), z("click", i, () => n.openManualEditor()), V(e, t);
	}), E(i), F(() => Gi(i, 1, `gl-style-editor-panel gl-style-editor-panel--${n.layer.type ?? ""}`, "svelte-bzikaf")), V(e, i), O();
}
zr(["click"]);
// ../style-editor-ui/dist/components/Button.svelte
var wm = /* @__PURE__ */ B("<button type=\"button\"><!> <span class=\"gl-style-editor-btn__label\"> </span></button>");
function Tm(e, t) {
	let n = U(t, "iconName", 3, ""), r = U(t, "disabled", 3, !1);
	var i = wm(), a = N(i), o = (e) => {
		cf(e, {
			get icon() {
				return t.icon;
			},
			get name() {
				return n();
			}
		});
	};
	xi(a, (e) => {
		t.icon && e(o);
	});
	var s = Tn(P(a, 2), !0);
	E(i), F(() => {
		Gi(i, 1, zi(["gl-style-editor-btn", `gl-style-editor-btn--${t.variant}`]), "svelte-3keotf"), H(i, "title", t.title), i.disabled = r(), ui(s, t.label);
	}), z("click", i, function(...e) {
		t.onclick?.apply(this, e);
	}), V(e, i);
}
zr(["click"]);
// ../style-editor-ui/dist/components/SegmentedButton.svelte
var Em = /* @__PURE__ */ B("<label class=\"gl-style-editor-segmented__option svelte-r3mp9z\"><input class=\"gl-style-editor-segmented__input svelte-r3mp9z\" type=\"radio\"/> <!> <span class=\"gl-style-editor-segmented__label svelte-r3mp9z\"> </span></label>"), Dm = /* @__PURE__ */ B("<div role=\"radiogroup\"></div>");
function Om(e, t) {
	D(t, !0);
	let n = U(t, "value", 15), r = U(t, "compact", 3, !1);
	var i = Dm();
	Oi(i, 21, () => t.choices, (e) => e.value, (e, r) => {
		var i = Em(), a = N(i);
		ua(a);
		var o = P(a, 2), s = (e) => {
			cf(e, {
				get icon() {
					return R(r).icon;
				},
				get name() {
					return R(r).value;
				}
			});
		};
		xi(o, (e) => {
			R(r).icon && e(s);
		});
		var c = Tn(P(o, 2), !0);
		E(i), F(() => {
			H(a, "name", t.name), da(a, R(r).value), fa(a, n() === R(r).value), ui(c, R(r).label);
		}), z("change", a, (e) => {
			e.currentTarget.checked && (n(R(r).value), t.onchange?.(R(r).value));
		}), V(e, i);
	}), E(i), F(() => {
		Gi(i, 1, zi(["gl-style-editor-segmented", r() && "gl-style-editor-segmented--compact"]), "svelte-r3mp9z"), H(i, "aria-label", t.label);
	}), V(e, i), O();
}
zr(["change"]);
// ../../node_modules/.pnpm/js-yaml@4.3.2/node_modules/js-yaml/dist/js-yaml.mjs
function km(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Am = {}, jm = {}, Mm = {}, Nm;
function Pm() {
	if (Nm) return Mm;
	Nm = 1;
	function e(e) {
		return e == null;
	}
	function t(e) {
		return typeof e == "object" && !!e;
	}
	function n(t) {
		return Array.isArray(t) ? t : e(t) ? [] : [t];
	}
	function r(e, t) {
		if (t) {
			let n = Object.keys(t);
			for (let r = 0, i = n.length; r < i; r += 1) {
				let i = n[r];
				e[i] = t[i];
			}
		}
		return e;
	}
	function i(e, t) {
		let n = "";
		for (let r = 0; r < t; r += 1) n += e;
		return n;
	}
	function a(e) {
		return e === 0 && 1 / e == -Infinity;
	}
	return Mm.isNothing = e, Mm.isObject = t, Mm.toArray = n, Mm.repeat = i, Mm.isNegativeZero = a, Mm.extend = r, Mm;
}
var Fm, Im;
function Lm() {
	if (Im) return Fm;
	Im = 1;
	function e(e, t) {
		let n = "", r = e.reason || "(unknown reason)";
		return e.mark ? (e.mark.name && (n += "in \"" + e.mark.name + "\" "), n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (n += "\n\n" + e.mark.snippet), r + " " + n) : r;
	}
	function t(t, n) {
		Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = n, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ Error()).stack || "";
	}
	return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function(t) {
		return this.name + ": " + e(this, t);
	}, Fm = t, Fm;
}
var Rm, zm;
function Bm() {
	if (zm) return Rm;
	zm = 1;
	let e = Pm();
	function t(e, t, n, r, i) {
		let a = "", o = "", s = Math.floor(i / 2) - 1;
		return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
			str: a + e.slice(t, n).replace(/\t/g, "→") + o,
			pos: r - t + a.length
		};
	}
	function n(t, n) {
		return e.repeat(" ", n - t.length) + t;
	}
	function r(r, i) {
		if (i = Object.create(i || null), !r.buffer) return null;
		i.maxLength || (i.maxLength = 79), typeof i.indent != "number" && (i.indent = 1), typeof i.linesBefore != "number" && (i.linesBefore = 3), typeof i.linesAfter != "number" && (i.linesAfter = 2);
		let a = /\r?\n|\r|\0/g, o = [0], s = [], c, l = -1;
		for (; c = a.exec(r.buffer);) s.push(c.index), o.push(c.index + c[0].length), r.position <= c.index && l < 0 && (l = o.length - 2);
		l < 0 && (l = o.length - 1);
		let u = "", d = Math.min(r.line + i.linesAfter, s.length).toString().length, f = i.maxLength - (i.indent + d + 3);
		for (let a = 1; a <= i.linesBefore && !(l - a < 0); a++) {
			let c = t(r.buffer, o[l - a], s[l - a], r.position - (o[l] - o[l - a]), f);
			u = e.repeat(" ", i.indent) + n((r.line - a + 1).toString(), d) + " | " + c.str + "\n" + u;
		}
		let p = t(r.buffer, o[l], s[l], r.position, f);
		u += e.repeat(" ", i.indent) + n((r.line + 1).toString(), d) + " | " + p.str + "\n", u += e.repeat("-", i.indent + d + 3 + p.pos) + "^\n";
		for (let a = 1; a <= i.linesAfter && !(l + a >= s.length); a++) {
			let c = t(r.buffer, o[l + a], s[l + a], r.position - (o[l] - o[l + a]), f);
			u += e.repeat(" ", i.indent) + n((r.line + a + 1).toString(), d) + " | " + c.str + "\n";
		}
		return u.replace(/\n$/, "");
	}
	return Rm = r, Rm;
}
var Vm, Hm;
function Um() {
	if (Hm) return Vm;
	Hm = 1;
	let e = Lm(), t = [
		"kind",
		"multi",
		"resolve",
		"construct",
		"instanceOf",
		"predicate",
		"represent",
		"representName",
		"defaultStyle",
		"styleAliases"
	], n = [
		"scalar",
		"sequence",
		"mapping"
	];
	function r(e) {
		let t = {};
		return e !== null && Object.keys(e).forEach(function(n) {
			e[n].forEach(function(e) {
				t[String(e)] = n;
			});
		}), t;
	}
	function i(i, a) {
		if (a ||= {}, Object.keys(a).forEach(function(n) {
			if (t.indexOf(n) === -1) throw new e("Unknown option \"" + n + "\" is met in definition of \"" + i + "\" YAML type.");
		}), this.options = a, this.tag = i, this.kind = a.kind || null, this.resolve = a.resolve || function() {
			return !0;
		}, this.construct = a.construct || function(e) {
			return e;
		}, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = r(a.styleAliases || null), n.indexOf(this.kind) === -1) throw new e("Unknown kind \"" + this.kind + "\" is specified for \"" + i + "\" YAML type.");
	}
	return Vm = i, Vm;
}
var Wm, Gm;
function Km() {
	if (Gm) return Wm;
	Gm = 1;
	let e = Lm(), t = Um();
	function n(e, t) {
		let n = [];
		return e[t].forEach(function(e) {
			let t = n.length;
			n.forEach(function(n, r) {
				n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
			}), n[t] = e;
		}), n;
	}
	function r() {
		let e = {
			scalar: {},
			sequence: {},
			mapping: {},
			fallback: {},
			multi: {
				scalar: [],
				sequence: [],
				mapping: [],
				fallback: []
			}
		};
		function t(t) {
			t.multi ? (e.multi[t.kind].push(t), e.multi.fallback.push(t)) : e[t.kind][t.tag] = e.fallback[t.tag] = t;
		}
		for (let e = 0, n = arguments.length; e < n; e += 1) arguments[e].forEach(t);
		return e;
	}
	function i(e) {
		return this.extend(e);
	}
	return i.prototype.extend = function(a) {
		let o = [], s = [];
		if (a instanceof t) s.push(a);
		else if (Array.isArray(a)) s = s.concat(a);
		else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit))) a.implicit && (o = o.concat(a.implicit)), a.explicit && (s = s.concat(a.explicit));
		else throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
		o.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
			if (n.loadKind && n.loadKind !== "scalar") throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
			if (n.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
		}), s.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
		});
		let c = Object.create(i.prototype);
		return c.implicit = (this.implicit || []).concat(o), c.explicit = (this.explicit || []).concat(s), c.compiledImplicit = n(c, "implicit"), c.compiledExplicit = n(c, "explicit"), c.compiledTypeMap = r(c.compiledImplicit, c.compiledExplicit), c;
	}, Wm = i, Wm;
}
var qm, Jm;
function Ym() {
	return Jm || (Jm = 1, qm = new (Um())("tag:yaml.org,2002:str", {
		kind: "scalar",
		construct: function(e) {
			return e === null ? "" : e;
		}
	})), qm;
}
var Xm, Zm;
function Qm() {
	return Zm || (Zm = 1, Xm = new (Um())("tag:yaml.org,2002:seq", {
		kind: "sequence",
		construct: function(e) {
			return e === null ? [] : e;
		}
	})), Xm;
}
var $m, eh;
function th() {
	return eh || (eh = 1, $m = new (Um())("tag:yaml.org,2002:map", {
		kind: "mapping",
		construct: function(e) {
			return e === null ? {} : e;
		}
	})), $m;
}
var nh, rh;
function ih() {
	return rh || (rh = 1, nh = new (Km())({ explicit: [
		Ym(),
		Qm(),
		th()
	] })), nh;
}
var ah, oh;
function sh() {
	if (oh) return ah;
	oh = 1;
	let e = Um();
	function t(e) {
		if (e === null) return !0;
		let t = e.length;
		return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
	}
	function n() {
		return null;
	}
	function r(e) {
		return e === null;
	}
	return ah = new e("tag:yaml.org,2002:null", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			canonical: function() {
				return "~";
			},
			lowercase: function() {
				return "null";
			},
			uppercase: function() {
				return "NULL";
			},
			camelcase: function() {
				return "Null";
			},
			empty: function() {
				return "";
			}
		},
		defaultStyle: "lowercase"
	}), ah;
}
var ch, lh;
function uh() {
	if (lh) return ch;
	lh = 1;
	let e = Um();
	function t(e) {
		if (e === null) return !1;
		let t = e.length;
		return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
	}
	function n(e) {
		return e === "true" || e === "True" || e === "TRUE";
	}
	function r(e) {
		return Object.prototype.toString.call(e) === "[object Boolean]";
	}
	return ch = new e("tag:yaml.org,2002:bool", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			lowercase: function(e) {
				return e ? "true" : "false";
			},
			uppercase: function(e) {
				return e ? "TRUE" : "FALSE";
			},
			camelcase: function(e) {
				return e ? "True" : "False";
			}
		},
		defaultStyle: "lowercase"
	}), ch;
}
var dh, fh;
function ph() {
	if (fh) return dh;
	fh = 1;
	let e = Pm(), t = Um();
	function n(e) {
		return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
	}
	function r(e) {
		return e >= 48 && e <= 55;
	}
	function i(e) {
		return e >= 48 && e <= 57;
	}
	function a(e) {
		if (e === null) return !1;
		let t = e.length, a = 0, s = !1;
		if (!t) return !1;
		let c = e[a];
		if ((c === "-" || c === "+") && (c = e[++a]), c === "0") {
			if (a + 1 === t) return !0;
			if (c = e[++a], c === "b") {
				for (a++; a < t; a++) {
					if (c = e[a], c !== "0" && c !== "1") return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
			if (c === "x") {
				for (a++; a < t; a++) {
					if (!n(e.charCodeAt(a))) return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
			if (c === "o") {
				for (a++; a < t; a++) {
					if (!r(e.charCodeAt(a))) return !1;
					s = !0;
				}
				return s && isFinite(o(e));
			}
		}
		for (; a < t; a++) {
			if (!i(e.charCodeAt(a))) return !1;
			s = !0;
		}
		return s ? isFinite(o(e)) : !1;
	}
	function o(e) {
		let t = e, n = 1, r = t[0];
		if ((r === "-" || r === "+") && (r === "-" && (n = -1), t = t.slice(1), r = t[0]), t === "0") return 0;
		if (r === "0") {
			if (t[1] === "b") return n * parseInt(t.slice(2), 2);
			if (t[1] === "x") return n * parseInt(t.slice(2), 16);
			if (t[1] === "o") return n * parseInt(t.slice(2), 8);
		}
		return n * parseInt(t, 10);
	}
	function s(e) {
		return o(e);
	}
	function c(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && t % 1 == 0 && !e.isNegativeZero(t);
	}
	return dh = new t("tag:yaml.org,2002:int", {
		kind: "scalar",
		resolve: a,
		construct: s,
		predicate: c,
		represent: {
			binary: function(e) {
				return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
			},
			octal: function(e) {
				return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
			},
			decimal: function(e) {
				return e.toString(10);
			},
			hexadecimal: function(e) {
				return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
			}
		},
		defaultStyle: "decimal",
		styleAliases: {
			binary: [2, "bin"],
			octal: [8, "oct"],
			decimal: [10, "dec"],
			hexadecimal: [16, "hex"]
		}
	}), dh;
}
var mh, hh;
function gh() {
	if (hh) return mh;
	hh = 1;
	let e = Pm(), t = Um(), n = /* @__PURE__ */ RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), r = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function i(e) {
		return e === null || !n.test(e) ? !1 : isFinite(parseFloat(e, 10)) ? !0 : r.test(e);
	}
	function a(e) {
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? n === 1 ? Infinity : -Infinity : t === ".nan" ? NaN : n * parseFloat(t, 10);
	}
	let o = /^[-+]?[0-9]+e/;
	function s(t, n) {
		if (isNaN(t)) switch (n) {
			case "lowercase": return ".nan";
			case "uppercase": return ".NAN";
			case "camelcase": return ".NaN";
		}
		else if (t === Infinity) switch (n) {
			case "lowercase": return ".inf";
			case "uppercase": return ".INF";
			case "camelcase": return ".Inf";
		}
		else if (t === -Infinity) switch (n) {
			case "lowercase": return "-.inf";
			case "uppercase": return "-.INF";
			case "camelcase": return "-.Inf";
		}
		else if (e.isNegativeZero(t)) return "-0.0";
		let r = t.toString(10);
		return o.test(r) ? r.replace("e", ".e") : r;
	}
	function c(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && (t % 1 != 0 || e.isNegativeZero(t));
	}
	return mh = new t("tag:yaml.org,2002:float", {
		kind: "scalar",
		resolve: i,
		construct: a,
		predicate: c,
		represent: s,
		defaultStyle: "lowercase"
	}), mh;
}
var _h, vh;
function yh() {
	return vh || (vh = 1, _h = ih().extend({ implicit: [
		sh(),
		uh(),
		ph(),
		gh()
	] })), _h;
}
var bh, xh;
function Sh() {
	return xh || (xh = 1, bh = yh()), bh;
}
var Ch, wh;
function Th() {
	if (wh) return Ch;
	wh = 1;
	let e = Um(), t = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), n = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
	function r(e) {
		return e === null ? !1 : t.exec(e) !== null || n.exec(e) !== null;
	}
	function i(e) {
		let r = 0, i = null, a = t.exec(e);
		if (a === null && (a = n.exec(e)), a === null) throw Error("Date resolve error");
		let o = +a[1], s = a[2] - 1, c = +a[3];
		if (!a[4]) return new Date(Date.UTC(o, s, c));
		let l = +a[4], u = +a[5], d = +a[6];
		if (a[7]) {
			for (r = a[7].slice(0, 3); r.length < 3;) r += "0";
			r = +r;
		}
		if (a[9]) {
			let e = +a[10], t = +(a[11] || 0);
			i = (e * 60 + t) * 6e4, a[9] === "-" && (i = -i);
		}
		let f = new Date(Date.UTC(o, s, c, l, u, d, r));
		return i && f.setTime(f.getTime() - i), f;
	}
	function a(e) {
		return e.toISOString();
	}
	return Ch = new e("tag:yaml.org,2002:timestamp", {
		kind: "scalar",
		resolve: r,
		construct: i,
		instanceOf: Date,
		represent: a
	}), Ch;
}
var Eh, Dh;
function Oh() {
	if (Dh) return Eh;
	Dh = 1;
	let e = Um();
	function t(e) {
		return e === "<<" || e === null;
	}
	return Eh = new e("tag:yaml.org,2002:merge", {
		kind: "scalar",
		resolve: t
	}), Eh;
}
var kh, Ah;
function jh() {
	if (Ah) return kh;
	Ah = 1;
	let e = Um();
	function t(e) {
		if (e === null) return !1;
		let t = 0, n = e.length;
		for (let r = 0; r < n; r++) {
			let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(e.charAt(r));
			if (!(n > 64)) {
				if (n < 0) return !1;
				t += 6;
			}
		}
		return t % 8 == 0;
	}
	function n(e) {
		let t = e.replace(/[\r\n=]/g, ""), n = t.length, r = 0, i = [];
		for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)), r = r << 6 | "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(t.charAt(e));
		let a = n % 4 * 6;
		return a === 0 ? (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)) : a === 18 ? (i.push(r >> 10 & 255), i.push(r >> 2 & 255)) : a === 12 && i.push(r >> 4 & 255), new Uint8Array(i);
	}
	function r(e) {
		let t = "", n = 0, r = e.length, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
		for (let a = 0; a < r; a++) a % 3 == 0 && a && (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]), n = (n << 8) + e[a];
		let a = r % 3;
		return a === 0 ? (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]) : a === 2 ? (t += i[n >> 10 & 63], t += i[n >> 4 & 63], t += i[n << 2 & 63], t += i[64]) : a === 1 && (t += i[n >> 2 & 63], t += i[n << 4 & 63], t += i[64], t += i[64]), t;
	}
	function i(e) {
		return Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	return kh = new e("tag:yaml.org,2002:binary", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: i,
		represent: r
	}), kh;
}
var Mh, Nh;
function Ph() {
	if (Nh) return Mh;
	Nh = 1;
	let e = Um(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
	function r(e) {
		if (e === null) return !0;
		let r = {}, i = e;
		for (let e = 0, a = i.length; e < a; e += 1) {
			let a = i[e], o = !1;
			if (n.call(a) !== "[object Object]") return !1;
			let s;
			for (s in a) if (t.call(a, s)) {
				if (!o) o = !0;
				else return !1;
			}
			if (!o || t.call(r, s)) return !1;
			Object.defineProperty(r, s, { value: !0 });
		}
		return !0;
	}
	function i(e) {
		return e === null ? [] : e;
	}
	return Mh = new e("tag:yaml.org,2002:omap", {
		kind: "sequence",
		resolve: r,
		construct: i
	}), Mh;
}
var Fh, Ih;
function Lh() {
	if (Ih) return Fh;
	Ih = 1;
	let e = Um(), t = Object.prototype.toString;
	function n(e) {
		if (e === null) return !0;
		let n = e, r = Array(n.length);
		for (let e = 0, i = n.length; e < i; e += 1) {
			let i = n[e];
			if (t.call(i) !== "[object Object]") return !1;
			let a = Object.keys(i);
			if (a.length !== 1) return !1;
			r[e] = [a[0], i[a[0]]];
		}
		return !0;
	}
	function r(e) {
		if (e === null) return [];
		let t = e, n = Array(t.length);
		for (let e = 0, r = t.length; e < r; e += 1) {
			let r = t[e], i = Object.keys(r);
			n[e] = [i[0], r[i[0]]];
		}
		return n;
	}
	return Fh = new e("tag:yaml.org,2002:pairs", {
		kind: "sequence",
		resolve: n,
		construct: r
	}), Fh;
}
var Rh, zh;
function Bh() {
	if (zh) return Rh;
	zh = 1;
	let e = Um(), t = Object.prototype.hasOwnProperty;
	function n(e) {
		if (e === null) return !0;
		let n = e;
		for (let e in n) if (t.call(n, e) && n[e] !== null) return !1;
		return !0;
	}
	function r(e) {
		return e === null ? {} : e;
	}
	return Rh = new e("tag:yaml.org,2002:set", {
		kind: "mapping",
		resolve: n,
		construct: r
	}), Rh;
}
var Vh, Hh;
function Uh() {
	return Hh || (Hh = 1, Vh = Sh().extend({
		implicit: [Th(), Oh()],
		explicit: [
			jh(),
			Ph(),
			Lh(),
			Bh()
		]
	})), Vh;
}
var Wh;
function Gh() {
	if (Wh) return jm;
	Wh = 1;
	let e = Pm(), t = Lm(), n = Bm(), r = Uh(), i = Object.prototype.hasOwnProperty, a = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, o = /[\x85\u2028\u2029]/, s = /[,\[\]{}]/, c = /^(?:!|!!|![0-9A-Za-z-]+!)$/, l = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
	function u(e) {
		return Object.prototype.toString.call(e);
	}
	function d(e) {
		return e === 10 || e === 13;
	}
	function f(e) {
		return e === 9 || e === 32;
	}
	function p(e) {
		return e === 9 || e === 32 || e === 10 || e === 13;
	}
	function m(e) {
		return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
	}
	function h(e) {
		if (e >= 48 && e <= 57) return e - 48;
		let t = e | 32;
		return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
	}
	function g(e) {
		return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
	}
	function _(e) {
		return e >= 48 && e <= 57 ? e - 48 : -1;
	}
	function v(e) {
		switch (e) {
			case 48: return "\0";
			case 97: return "\x07";
			case 98: return "\b";
			case 116: return "	";
			case 9: return "	";
			case 110: return "\n";
			case 118: return "\v";
			case 102: return "\f";
			case 114: return "\r";
			case 101: return "\x1B";
			case 32: return " ";
			case 34: return "\"";
			case 47: return "/";
			case 92: return "\\";
			case 78: return "";
			case 95: return "\xA0";
			case 76: return "\u2028";
			case 80: return "\u2029";
			default: return "";
		}
	}
	function ee(e) {
		return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
	}
	function y(e, t, n) {
		t === "__proto__" ? Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			value: n
		}) : e[t] = n;
	}
	let b = Array(256), x = Array(256);
	for (let e = 0; e < 256; e++) b[e] = +!!v(e), x[e] = v(e);
	function te(e, t) {
		this.input = e, this.filename = t.filename || null, this.schema = t.schema || r, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : 100, this.maxTotalMergeKeys = typeof t.maxTotalMergeKeys == "number" ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
	}
	function S(e, r) {
		let i = {
			name: e.filename,
			buffer: e.input.slice(0, -1),
			position: e.position,
			line: e.line,
			column: e.position - e.lineStart
		};
		return i.snippet = n(i), new t(r, i);
	}
	function C(e, t) {
		throw S(e, t);
	}
	function ne(e, t) {
		e.onWarning && e.onWarning.call(null, S(e, t));
	}
	function re(e, t, n) {
		let r = e.anchorMapTransactions;
		if (r.length !== 0) {
			let n = r[r.length - 1];
			i.call(n, t) || (n[t] = {
				existed: i.call(e.anchorMap, t),
				value: e.anchorMap[t]
			});
		}
		e.anchorMap[t] = n;
	}
	function ie(e) {
		e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
	}
	function ae(e) {
		let t = e.anchorMapTransactions.pop(), n = e.anchorMapTransactions;
		if (n.length === 0) return;
		let r = n[n.length - 1], a = Object.keys(t);
		for (let e = 0, n = a.length; e < n; e += 1) {
			let n = a[e];
			i.call(r, n) || (r[n] = t[n]);
		}
	}
	function oe(e) {
		let t = e.anchorMapTransactions.pop(), n = Object.keys(t);
		for (let r = n.length - 1; r >= 0; --r) {
			let i = t[n[r]];
			i.existed ? e.anchorMap[n[r]] = i.value : delete e.anchorMap[n[r]];
		}
	}
	function se(e) {
		return {
			position: e.position,
			line: e.line,
			lineStart: e.lineStart,
			lineIndent: e.lineIndent,
			firstTabInLine: e.firstTabInLine,
			tag: e.tag,
			anchor: e.anchor,
			kind: e.kind,
			result: e.result
		};
	}
	function ce(e, t) {
		e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
	}
	let le = {
		YAML: function(e, t, n) {
			e.version !== null && C(e, "duplication of %YAML directive"), n.length !== 1 && C(e, "YAML directive accepts exactly one argument");
			let r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
			r === null && C(e, "ill-formed argument of the YAML directive");
			let i = parseInt(r[1], 10), a = parseInt(r[2], 10);
			i !== 1 && C(e, "unacceptable YAML version of the document"), e.version = n[0], e.checkLineBreaks = a < 2, a !== 1 && a !== 2 && ne(e, "unsupported YAML version of the document");
		},
		TAG: function(e, t, n) {
			let r;
			n.length !== 2 && C(e, "TAG directive accepts exactly two arguments");
			let a = n[0];
			r = n[1], c.test(a) || C(e, "ill-formed tag handle (first argument) of the TAG directive"), i.call(e.tagMap, a) && C(e, "there is a previously declared suffix for \"" + a + "\" tag handle"), l.test(r) || C(e, "ill-formed tag prefix (second argument) of the TAG directive");
			try {
				r = decodeURIComponent(r);
			} catch {
				C(e, "tag prefix is malformed: " + r);
			}
			e.tagMap[a] = r;
		}
	};
	function ue(e, t, n, r) {
		if (t < n) {
			let i = e.input.slice(t, n);
			if (r) for (let t = 0, n = i.length; t < n; t += 1) {
				let n = i.charCodeAt(t);
				n === 9 || n >= 32 && n <= 1114111 || C(e, "expected valid JSON character");
			}
			else a.test(i) && C(e, "the stream contains non-printable characters");
			e.result += i;
		}
	}
	function de(e) {
		e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && C(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
	}
	function fe(t, n, r, a) {
		e.isObject(r) || C(t, "cannot merge mappings; the provided source object is unacceptable"), de(t);
		let o = Object.keys(r);
		for (let e = 0, s = o.length; e < s; e += 1) {
			let s = o[e];
			de(t), i.call(n, s) || (y(n, s, r[s]), a[s] = !0);
		}
	}
	function pe(e, t, n, r, a, o, s, c, l) {
		if (Array.isArray(a)) {
			a = Array.prototype.slice.call(a);
			for (let t = 0, n = a.length; t < n; t += 1) Array.isArray(a[t]) && C(e, "nested arrays are not supported inside keys"), typeof a == "object" && u(a[t]) === "[object Object]" && (a[t] = "[object Object]");
		}
		if (typeof a == "object" && u(a) === "[object Object]" && (a = "[object Object]"), a = String(a), t === null && (t = {}), r === "tag:yaml.org,2002:merge") {
			if (Array.isArray(o)) {
				o.length > 100 && C(e, "abnormal merge sequence size");
				for (let r = 0, i = o.length; r < i; r += 1) fe(e, t, o[r], n);
			} else fe(e, t, o, n);
		} else !e.json && !i.call(n, a) && i.call(t, a) && (e.line = s || e.line, e.lineStart = c || e.lineStart, e.position = l || e.position, C(e, "duplicated mapping key")), y(t, a, o), delete n[a];
		return t;
	}
	function me(e) {
		let t = e.input.charCodeAt(e.position);
		t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : C(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
	}
	function he(e, t, n) {
		let r = 0, i = e.input.charCodeAt(e.position);
		for (; i !== 0;) {
			for (; f(i);) i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
			if (t && i === 35) do
				i = e.input.charCodeAt(++e.position);
			while (i !== 10 && i !== 13 && i !== 0);
			if (d(i)) for (me(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0; i === 32;) e.lineIndent++, i = e.input.charCodeAt(++e.position);
			else break;
		}
		return n !== -1 && r !== 0 && e.lineIndent < n && ne(e, "deficient indentation"), r;
	}
	function ge(e) {
		let t = e.position, n = e.input.charCodeAt(t);
		return !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, n = e.input.charCodeAt(t), n === 0 || p(n)));
	}
	function _e(t, n) {
		n === 1 ? t.result += " " : n > 1 && (t.result += e.repeat("\n", n - 1));
	}
	function ve(e, t, n) {
		let r, i, a, o, s, c, l = e.kind, u = e.result, h = e.input.charCodeAt(e.position);
		if (p(h) || m(h) || h === 35 || h === 38 || h === 42 || h === 33 || h === 124 || h === 62 || h === 39 || h === 34 || h === 37 || h === 64 || h === 96) return !1;
		if (h === 63 || h === 45) {
			let t = e.input.charCodeAt(e.position + 1);
			if (p(t) || n && m(t)) return !1;
		}
		for (e.kind = "scalar", e.result = "", r = i = e.position, a = !1; h !== 0;) {
			if (h === 58) {
				let t = e.input.charCodeAt(e.position + 1);
				if (p(t) || n && m(t)) break;
			} else if (h === 35) {
				if (p(e.input.charCodeAt(e.position - 1))) break;
			} else if (e.position === e.lineStart && ge(e) || n && m(h)) break;
			else if (d(h)) {
				if (o = e.line, s = e.lineStart, c = e.lineIndent, he(e, !1, -1), e.lineIndent >= t) {
					a = !0, h = e.input.charCodeAt(e.position);
					continue;
				}
				e.position = i, e.line = o, e.lineStart = s, e.lineIndent = c;
				break;
			}
			a &&= (ue(e, r, i, !1), _e(e, e.line - o), r = i = e.position, !1), f(h) || (i = e.position + 1), h = e.input.charCodeAt(++e.position);
		}
		return ue(e, r, i, !1), e.result ? !0 : (e.kind = l, e.result = u, !1);
	}
	function ye(e, t) {
		let n, r, i = e.input.charCodeAt(e.position);
		if (i !== 39) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (i = e.input.charCodeAt(e.position)) !== 0;) if (i === 39) {
			if (ue(e, n, e.position, !0), i = e.input.charCodeAt(++e.position), i === 39) n = e.position, e.position++, r = e.position;
			else return !0;
		} else d(i) ? (ue(e, n, r, !0), _e(e, he(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ge(e) ? C(e, "unexpected end of the document within a single quoted scalar") : (e.position++, f(i) || (r = e.position));
		C(e, "unexpected end of the stream within a single quoted scalar");
	}
	function be(e, t) {
		let n, r, i, a = e.input.charCodeAt(e.position);
		if (a !== 34) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) if (a === 34) return ue(e, n, e.position, !0), e.position++, !0;
		else if (a === 92) {
			if (ue(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), d(a)) he(e, !1, t);
			else if (a < 256 && b[a]) e.result += x[a], e.position++;
			else if ((i = g(a)) > 0) {
				let t = i, n = 0;
				for (; t > 0; t--) a = e.input.charCodeAt(++e.position), (i = h(a)) >= 0 ? n = (n << 4) + i : C(e, "expected hexadecimal character");
				e.result += ee(n), e.position++;
			} else C(e, "unknown escape sequence");
			n = r = e.position;
		} else d(a) ? (ue(e, n, r, !0), _e(e, he(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ge(e) ? C(e, "unexpected end of the document within a double quoted scalar") : (e.position++, f(a) || (r = e.position));
		C(e, "unexpected end of the stream within a double quoted scalar");
	}
	function xe(e, t) {
		let n = !0, r, i, a, o = e.tag, s, c = e.anchor, l, u, d, f, m = /* @__PURE__ */ Object.create(null), h, g, _, v = e.input.charCodeAt(e.position);
		if (v === 91) l = 93, f = !1, s = [];
		else if (v === 123) l = 125, f = !0, s = {};
		else return !1;
		for (e.anchor !== null && re(e, e.anchor, s), v = e.input.charCodeAt(++e.position); v !== 0;) {
			if (he(e, !0, t), v = e.input.charCodeAt(e.position), v === l) return e.position++, e.tag = o, e.anchor = c, e.kind = f ? "mapping" : "sequence", e.result = s, !0;
			n ? v === 44 && C(e, "expected the node content, but found ','") : C(e, "missed comma between flow collection entries"), g = h = _ = null, u = d = !1, v === 63 && p(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, he(e, !0, t)), r = e.line, i = e.lineStart, a = e.position, Oe(e, t, 1, !1, !0), g = e.tag, h = e.result, he(e, !0, t), v = e.input.charCodeAt(e.position), (d || e.line === r) && v === 58 && (u = !0, v = e.input.charCodeAt(++e.position), he(e, !0, t), Oe(e, t, 1, !1, !0), _ = e.result), f ? pe(e, s, m, g, h, _, r, i, a) : u ? s.push(pe(e, null, m, g, h, _, r, i, a)) : s.push(h), he(e, !0, t), v = e.input.charCodeAt(e.position), v === 44 ? (n = !0, v = e.input.charCodeAt(++e.position)) : n = !1;
		}
		C(e, "unexpected end of the stream within a flow collection");
	}
	function Se(t, n) {
		let r, i = 1, a = !1, o = !1, s = n, c = 0, l = !1, u, p = t.input.charCodeAt(t.position);
		if (p === 124) r = !1;
		else if (p === 62) r = !0;
		else return !1;
		for (t.kind = "scalar", t.result = ""; p !== 0;) if (p = t.input.charCodeAt(++t.position), p === 43 || p === 45) i === 1 ? i = p === 43 ? 3 : 2 : C(t, "repeat of a chomping mode identifier");
		else if ((u = _(p)) >= 0) u === 0 ? C(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? C(t, "repeat of an indentation width identifier") : (s = n + u - 1, o = !0);
		else break;
		if (f(p)) {
			do
				p = t.input.charCodeAt(++t.position);
			while (f(p));
			if (p === 35) do
				p = t.input.charCodeAt(++t.position);
			while (!d(p) && p !== 0);
		}
		for (; p !== 0;) {
			for (me(t), t.lineIndent = 0, p = t.input.charCodeAt(t.position); (!o || t.lineIndent < s) && p === 32;) t.lineIndent++, p = t.input.charCodeAt(++t.position);
			if (!o && t.lineIndent > s && (s = t.lineIndent), d(p)) {
				c++;
				continue;
			}
			if (!o && s === 0 && C(t, "missing indentation for block scalar"), t.lineIndent < s) {
				i === 3 ? t.result += e.repeat("\n", a ? 1 + c : c) : i === 1 && a && (t.result += "\n");
				break;
			}
			r ? f(p) ? (l = !0, t.result += e.repeat("\n", a ? 1 + c : c)) : l ? (l = !1, t.result += e.repeat("\n", c + 1)) : c === 0 ? a && (t.result += " ") : t.result += e.repeat("\n", c) : t.result += e.repeat("\n", a ? 1 + c : c), a = !0, o = !0, c = 0;
			let n = t.position;
			for (; !d(p) && p !== 0;) p = t.input.charCodeAt(++t.position);
			ue(t, n, t.position, !1);
		}
		return !0;
	}
	function Ce(e, t) {
		let n = e.tag, r = e.anchor, i = [], a = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && re(e, e.anchor, i);
		let o = e.input.charCodeAt(e.position);
		for (; o !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, C(e, "tab characters must not be used in indentation")), o === 45 && p(e.input.charCodeAt(e.position + 1)));) {
			if (a = !0, e.position++, he(e, !0, -1) && e.lineIndent <= t) {
				i.push(null), o = e.input.charCodeAt(e.position);
				continue;
			}
			let n = e.line;
			if (Oe(e, t, 3, !1, !0), i.push(e.result), he(e, !0, -1), o = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && o !== 0) C(e, "bad indentation of a sequence entry");
			else if (e.lineIndent < t) break;
		}
		return a ? (e.tag = n, e.anchor = r, e.kind = "sequence", e.result = i, !0) : !1;
	}
	function we(e, t, n) {
		let r, i, a, o, s = e.tag, c = e.anchor, l = {}, u = /* @__PURE__ */ Object.create(null), d = null, m = null, h = null, g = !1, _ = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && re(e, e.anchor, l);
		let v = e.input.charCodeAt(e.position);
		for (; v !== 0;) {
			!g && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, C(e, "tab characters must not be used in indentation"));
			let ee = e.input.charCodeAt(e.position + 1), y = e.line;
			if ((v === 63 || v === 58) && p(ee)) v === 63 ? (g && (pe(e, l, u, d, m, null, i, a, o), d = m = h = null), _ = !0, g = !0, r = !0) : g ? (g = !1, r = !0) : C(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = ee;
			else {
				if (i = e.line, a = e.lineStart, o = e.position, !Oe(e, n, 2, !1, !0)) break;
				if (e.line === y) {
					for (v = e.input.charCodeAt(e.position); f(v);) v = e.input.charCodeAt(++e.position);
					if (v === 58) v = e.input.charCodeAt(++e.position), p(v) || C(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (pe(e, l, u, d, m, null, i, a, o), d = m = h = null), _ = !0, g = !1, r = !1, d = e.tag, m = e.result;
					else if (_) C(e, "can not read an implicit mapping pair; a colon is missed");
					else return e.tag = s, e.anchor = c, !0;
				} else if (_) C(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
				else return e.tag = s, e.anchor = c, !0;
			}
			if ((e.line === y || e.lineIndent > t) && (g && (i = e.line, a = e.lineStart, o = e.position), Oe(e, t, 4, !0, r) && (g ? m = e.result : h = e.result), g || (pe(e, l, u, d, m, h, i, a, o), d = m = h = null), he(e, !0, -1), v = e.input.charCodeAt(e.position)), (e.line === y || e.lineIndent > t) && v !== 0) C(e, "bad indentation of a mapping entry");
			else if (e.lineIndent < t) break;
		}
		return g && pe(e, l, u, d, m, null, i, a, o), _ && (e.tag = s, e.anchor = c, e.kind = "mapping", e.result = l), _;
	}
	function Te(e) {
		let t = !1, n = !1, r, a, o = e.input.charCodeAt(e.position);
		if (o !== 33) return !1;
		e.tag !== null && C(e, "duplication of a tag property"), o = e.input.charCodeAt(++e.position), o === 60 ? (t = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, r = "!!", o = e.input.charCodeAt(++e.position)) : r = "!";
		let u = e.position;
		if (t) {
			do
				o = e.input.charCodeAt(++e.position);
			while (o !== 0 && o !== 62);
			e.position < e.length ? (a = e.input.slice(u, e.position), o = e.input.charCodeAt(++e.position)) : C(e, "unexpected end of the stream within a verbatim tag");
		} else {
			for (; o !== 0 && !p(o);) o === 33 && (n ? C(e, "tag suffix cannot contain exclamation marks") : (r = e.input.slice(u - 1, e.position + 1), c.test(r) || C(e, "named tag handle cannot contain such characters"), n = !0, u = e.position + 1)), o = e.input.charCodeAt(++e.position);
			a = e.input.slice(u, e.position), s.test(a) && C(e, "tag suffix cannot contain flow indicator characters");
		}
		a && !l.test(a) && C(e, "tag name cannot contain such characters: " + a);
		try {
			a = decodeURIComponent(a);
		} catch {
			C(e, "tag name is malformed: " + a);
		}
		return t ? e.tag = a : i.call(e.tagMap, r) ? e.tag = e.tagMap[r] + a : r === "!" ? e.tag = "!" + a : r === "!!" ? e.tag = "tag:yaml.org,2002:" + a : C(e, "undeclared tag handle \"" + r + "\""), !0;
	}
	function Ee(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 38) return !1;
		e.anchor !== null && C(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !p(t) && !m(t);) t = e.input.charCodeAt(++e.position);
		return e.position === n && C(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(n, e.position), !0;
	}
	function De(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 42) return !1;
		t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !p(t) && !m(t);) t = e.input.charCodeAt(++e.position);
		e.position === n && C(e, "name of an alias node must contain at least one character");
		let r = e.input.slice(n, e.position);
		return i.call(e.anchorMap, r) || C(e, "unidentified alias \"" + r + "\""), e.result = e.anchorMap[r], he(e, !0, -1), !0;
	}
	function w(e, t, n, r) {
		let i = se(e);
		return ie(e), ce(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, we(e, n, r) && e.kind === "mapping" ? (ae(e), !0) : (oe(e), ce(e, i), !1);
	}
	function Oe(e, t, n, r, a) {
		let o, s, c = 1, l = !1, u = !1, d = null, f, p, m;
		e.depth >= e.maxDepth && C(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
		let h = o = s = n === 4 || n === 3;
		if (r && he(e, !0, -1) && (l = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1) for (;;) {
			let n = e.input.charCodeAt(e.position), r = se(e);
			if (l && (n === 33 && e.tag !== null || n === 38 && e.anchor !== null) || !Te(e) && !Ee(e)) break;
			d === null && (d = r), he(e, !0, -1) ? (l = !0, s = h, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : s = !1;
		}
		if (s &&= l || a, c === 1 || n === 4) {
			if (p = n === 1 || n === 2 ? t : t + 1, m = e.position - e.lineStart, c === 1) {
				if (s && (Ce(e, m) || we(e, m, p)) || xe(e, p)) u = !0;
				else {
					let t = e.input.charCodeAt(e.position);
					d !== null && h && !s && t !== 124 && t !== 62 && w(e, d, d.position - d.lineStart, p) || o && Se(e, p) || ye(e, p) || be(e, p) ? u = !0 : De(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && C(e, "alias node should not have any properties")) : ve(e, p, n === 1) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && re(e, e.anchor, e.result);
				}
			} else c === 0 && (u = s && Ce(e, m));
		}
		if (e.tag === null) e.anchor !== null && re(e, e.anchor, e.result);
		else if (e.tag === "?") {
			e.result !== null && e.kind !== "scalar" && C(e, "unacceptable node kind for !<?> tag; it should be \"scalar\", not \"" + e.kind + "\"");
			for (let t = 0, n = e.implicitTypes.length; t < n; t += 1) if (f = e.implicitTypes[t], f.resolve(e.result)) {
				e.result = f.construct(e.result), e.tag = f.tag, e.anchor !== null && re(e, e.anchor, e.result);
				break;
			}
		} else if (e.tag !== "!") {
			if (i.call(e.typeMap[e.kind || "fallback"], e.tag)) f = e.typeMap[e.kind || "fallback"][e.tag];
			else {
				f = null;
				let t = e.typeMap.multi[e.kind || "fallback"];
				for (let n = 0, r = t.length; n < r; n += 1) if (e.tag.slice(0, t[n].tag.length) === t[n].tag) {
					f = t[n];
					break;
				}
			}
			f || C(e, "unknown tag !<" + e.tag + ">"), e.result !== null && f.kind !== e.kind && C(e, "unacceptable node kind for !<" + e.tag + "> tag; it should be \"" + f.kind + "\", not \"" + e.kind + "\""), f.resolve(e.result, e.tag) ? (e.result = f.construct(e.result, e.tag), e.anchor !== null && re(e, e.anchor, e.result)) : C(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
		}
		return e.listener !== null && e.listener("close", e), --e.depth, e.tag !== null || e.anchor !== null || u;
	}
	function T(e) {
		let t = e.position, n = !1, r;
		for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (r = e.input.charCodeAt(e.position)) !== 0 && (he(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || r !== 37));) {
			n = !0, r = e.input.charCodeAt(++e.position);
			let t = e.position;
			for (; r !== 0 && !p(r);) r = e.input.charCodeAt(++e.position);
			let a = e.input.slice(t, e.position), o = [];
			for (a.length < 1 && C(e, "directive name must not be less than one character in length"); r !== 0;) {
				for (; f(r);) r = e.input.charCodeAt(++e.position);
				if (r === 35) {
					do
						r = e.input.charCodeAt(++e.position);
					while (r !== 0 && !d(r));
					break;
				}
				if (d(r)) break;
				for (t = e.position; r !== 0 && !p(r);) r = e.input.charCodeAt(++e.position);
				o.push(e.input.slice(t, e.position));
			}
			r !== 0 && me(e), i.call(le, a) ? le[a](e, a, o) : ne(e, "unknown document directive \"" + a + "\"");
		}
		he(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, he(e, !0, -1)) : n && C(e, "directives end mark is expected"), Oe(e, e.lineIndent - 1, 4, !1, !0), he(e, !0, -1), e.checkLineBreaks && o.test(e.input.slice(t, e.position)) && ne(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && ge(e) ? e.input.charCodeAt(e.position) === 46 && (e.position += 3, he(e, !0, -1)) : e.position < e.length - 1 && C(e, "end of the stream or a document separator is expected");
	}
	function ke(e, t) {
		e = String(e), t ||= {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += "\n"), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
		let n = new te(e, t), r = e.indexOf("\0");
		for (r !== -1 && (n.position = r, C(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
		for (; n.position < n.length - 1;) T(n);
		return n.documents;
	}
	function Ae(e, t, n) {
		typeof t == "object" && t && n === void 0 && (n = t, t = null);
		let r = ke(e, n);
		if (typeof t != "function") return r;
		for (let e = 0, n = r.length; e < n; e += 1) t(r[e]);
	}
	function E(e, n) {
		let r = ke(e, n);
		if (r.length !== 0) {
			if (r.length === 1) return r[0];
			throw new t("expected a single document in the stream, but found more");
		}
	}
	return jm.loadAll = Ae, jm.load = E, jm;
}
var Kh = {}, qh;
function Jh() {
	if (qh) return Kh;
	qh = 1;
	let e = Pm(), t = Lm(), n = Uh(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, a = 65279, o = {};
	o[0] = "\\0", o[7] = "\\a", o[8] = "\\b", o[9] = "\\t", o[10] = "\\n", o[11] = "\\v", o[12] = "\\f", o[13] = "\\r", o[27] = "\\e", o[34] = "\\\"", o[92] = "\\\\", o[133] = "\\N", o[160] = "\\_", o[8232] = "\\L", o[8233] = "\\P";
	let s = [
		"y",
		"Y",
		"yes",
		"Yes",
		"YES",
		"on",
		"On",
		"ON",
		"n",
		"N",
		"no",
		"No",
		"NO",
		"off",
		"Off",
		"OFF"
	], c = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
	function l(e, t) {
		if (t === null) return {};
		let n = {}, r = Object.keys(t);
		for (let a = 0, o = r.length; a < o; a += 1) {
			let o = r[a], s = String(t[o]);
			o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2));
			let c = e.compiledTypeMap.fallback[o];
			c && i.call(c.styleAliases, s) && (s = c.styleAliases[s]), n[o] = s;
		}
		return n;
	}
	function u(n) {
		let r, i, a = n.toString(16).toUpperCase();
		if (n <= 255) r = "x", i = 2;
		else if (n <= 65535) r = "u", i = 4;
		else if (n <= 4294967295) r = "U", i = 8;
		else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
		return "\\" + r + e.repeat("0", i - a.length) + a;
	}
	function d(t) {
		this.schema = t.schema || n, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = l(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === "\"" ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
	}
	function f(t, n) {
		let r = e.repeat(" ", n), i = 0, a = "", o = t.length;
		for (; i < o;) {
			let e, n = t.indexOf("\n", i);
			n === -1 ? (e = t.slice(i), i = o) : (e = t.slice(i, n + 1), i = n + 1), e.length && e !== "\n" && (a += r), a += e;
		}
		return a;
	}
	function p(t, n) {
		return "\n" + e.repeat(" ", t.indent * n);
	}
	function m(e, t) {
		for (let n = 0, r = e.implicitTypes.length; n < r; n += 1) if (e.implicitTypes[n].resolve(t)) return !0;
		return !1;
	}
	function h(e) {
		return e === 32 || e === 9;
	}
	function g(e) {
		return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && e !== 8232 && e !== 8233 || e >= 57344 && e <= 65533 && e !== a || e >= 65536 && e <= 1114111;
	}
	function _(e) {
		return g(e) && e !== a && e !== 13 && e !== 10;
	}
	function v(e, t, n) {
		let r = _(e), i = r && !h(e);
		return (n ? r : r && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125) && e !== 35 && !(t === 58 && !i) || _(t) && !h(t) && e === 35 || t === 58 && i;
	}
	function ee(e) {
		return g(e) && e !== a && !h(e) && e !== 45 && e !== 63 && e !== 58 && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125 && e !== 35 && e !== 38 && e !== 42 && e !== 33 && e !== 124 && e !== 61 && e !== 62 && e !== 39 && e !== 34 && e !== 37 && e !== 64 && e !== 96;
	}
	function y(e) {
		return !h(e) && e !== 58;
	}
	function b(e, t) {
		let n = e.charCodeAt(t), r;
		return n >= 55296 && n <= 56319 && t + 1 < e.length && (r = e.charCodeAt(t + 1), r >= 56320 && r <= 57343) ? (n - 55296) * 1024 + r - 56320 + 65536 : n;
	}
	function x(e) {
		return /^\n* /.test(e);
	}
	function te(e, t, n, r, i, a, o, s) {
		let c, l = 0, u = null, d = !1, f = !1, p = r !== -1, m = -1, h = ee(b(e, 0)) && y(b(e, e.length - 1));
		if (t || o) for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
			if (l = b(e, c), !g(l)) return 5;
			h &&= v(l, u, s), u = l;
		}
		else {
			for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
				if (l = b(e, c), l === 10) d = !0, p && (f ||= c - m - 1 > r && e[m + 1] !== " ", m = c);
				else if (!g(l)) return 5;
				h &&= v(l, u, s), u = l;
			}
			f ||= p && c - m - 1 > r && e[m + 1] !== " ";
		}
		return !d && !f ? h && !o && !i(e) ? 1 : a === 2 ? 5 : 2 : n > 9 && x(e) ? 5 : o ? a === 2 ? 5 : 2 : f ? 4 : 3;
	}
	function S(e, n, r, i, a) {
		e.dump = (function() {
			if (n.length === 0) return e.quotingType === 2 ? "\"\"" : "''";
			if (!e.noCompatMode && (s.indexOf(n) !== -1 || c.test(n))) return e.quotingType === 2 ? "\"" + n + "\"" : "'" + n + "'";
			let o = e.indent * Math.max(1, r), l = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - o), u = i || e.flowLevel > -1 && r >= e.flowLevel;
			function d(t) {
				return m(e, t);
			}
			switch (te(n, u, e.indent, l, d, e.quotingType, e.forceQuotes && !i, a)) {
				case 1: return n;
				case 2: return "'" + n.replace(/'/g, "''") + "'";
				case 3: return "|" + C(n, e.indent) + ne(f(n, o));
				case 4: return ">" + C(n, e.indent) + ne(f(re(n, l), o));
				case 5: return "\"" + ae(n) + "\"";
				default: throw new t("impossible error: invalid scalar style");
			}
		})();
	}
	function C(e, t) {
		let n = x(e) ? String(t) : "", r = e[e.length - 1] === "\n";
		return n + (r && (e[e.length - 2] === "\n" || e === "\n") ? "+" : r ? "" : "-") + "\n";
	}
	function ne(e) {
		return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
	}
	function re(e, t) {
		let n = /(\n+)([^\n]*)/g, r = (function() {
			let r = e.indexOf("\n");
			return r = r === -1 ? e.length : r, n.lastIndex = r, ie(e.slice(0, r), t);
		})(), i = e[0] === "\n" || e[0] === " ", a, o;
		for (; o = n.exec(e);) {
			let e = o[1], n = o[2];
			a = n[0] === " ", r += e + (!i && !a && n !== "" ? "\n" : "") + ie(n, t), i = a;
		}
		return r;
	}
	function ie(e, t) {
		if (e === "" || e[0] === " ") return e;
		let n = / [^ ]/g, r, i = 0, a, o = 0, s = 0, c = "";
		for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += "\n" + e.slice(i, a), i = a + 1), o = s;
		return c += "\n", e.length - i > t && o > i ? c += e.slice(i, o) + "\n" + e.slice(o + 1) : c += e.slice(i), c.slice(1);
	}
	function ae(e) {
		let t = "", n = 0;
		for (let r = 0; r < e.length; n >= 65536 ? r += 2 : r++) {
			n = b(e, r);
			let i = o[n];
			!i && g(n) ? (t += e[r], n >= 65536 && (t += e[r + 1])) : t += i || u(n);
		}
		return t;
	}
	function oe(e, t, n) {
		let r = "", i = e.tag;
		for (let i = 0, a = n.length; i < a; i += 1) {
			let a = n[i];
			e.replacer && (a = e.replacer.call(n, String(i), a)), (de(e, t, a, !1, !1) || a === void 0 && de(e, t, null, !1, !1)) && (r !== "" && (r += "," + (e.condenseFlow ? "" : " ")), r += e.dump);
		}
		e.tag = i, e.dump = "[" + r + "]";
	}
	function se(e, t, n, r) {
		let i = "", a = e.tag;
		for (let a = 0, o = n.length; a < o; a += 1) {
			let o = n[a];
			e.replacer && (o = e.replacer.call(n, String(a), o)), (de(e, t + 1, o, !0, !0, !1, !0) || o === void 0 && de(e, t + 1, null, !0, !0, !1, !0)) && (r && i === "" || (i += p(e, t)), e.dump && e.dump.charCodeAt(0) === 10 ? i += "-" : i += "- ", i += e.dump);
		}
		e.tag = a, e.dump = i || "[]";
	}
	function ce(e, t, n) {
		let r = "", i = e.tag, a = Object.keys(n);
		for (let i = 0, o = a.length; i < o; i += 1) {
			let o = "";
			r !== "" && (o += ", "), e.condenseFlow && (o += "\"");
			let s = a[i], c = n[s];
			e.replacer && (c = e.replacer.call(n, s, c)), de(e, t, s, !1, !1) && (e.dump.length > 1024 && (o += "? "), o += e.dump + (e.condenseFlow ? "\"" : "") + ":" + (e.condenseFlow ? "" : " "), de(e, t, c, !1, !1) && (o += e.dump, r += o));
		}
		e.tag = i, e.dump = "{" + r + "}";
	}
	function le(e, n, r, i) {
		let a = "", o = e.tag, s = Object.keys(r);
		if (e.sortKeys === !0) s.sort();
		else if (typeof e.sortKeys == "function") s.sort(e.sortKeys);
		else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
		for (let t = 0, o = s.length; t < o; t += 1) {
			let o = "";
			i && a === "" || (o += p(e, n));
			let c = s[t], l = r[c];
			if (e.replacer && (l = e.replacer.call(r, c, l)), !de(e, n + 1, c, !0, !0, !0)) continue;
			let u = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024;
			u && (e.dump && e.dump.charCodeAt(0) === 10 ? o += "?" : o += "? "), o += e.dump, u && (o += p(e, n)), de(e, n + 1, l, !0, u) && (e.dump && e.dump.charCodeAt(0) === 10 ? o += ":" : o += ": ", o += e.dump, a += o);
		}
		e.tag = o, e.dump = a || "{}";
	}
	function ue(e, n, a) {
		let o = a ? e.explicitTypes : e.implicitTypes;
		for (let s = 0, c = o.length; s < c; s += 1) {
			let c = o[s];
			if ((c.instanceOf || c.predicate) && (!c.instanceOf || typeof n == "object" && n instanceof c.instanceOf) && (!c.predicate || c.predicate(n))) {
				if (e.tag = a ? c.multi && c.representName ? c.representName(n) : c.tag : "?", c.represent) {
					let a = e.styleMap[c.tag] || c.defaultStyle, o;
					if (r.call(c.represent) === "[object Function]") o = c.represent(n, a);
					else if (i.call(c.represent, a)) o = c.represent[a](n, a);
					else throw new t("!<" + c.tag + "> tag resolver accepts not \"" + a + "\" style");
					e.dump = o;
				}
				return !0;
			}
		}
		return !1;
	}
	function de(e, n, i, a, o, s, c) {
		e.tag = null, e.dump = i, ue(e, i, !1) || ue(e, i, !0);
		let l = r.call(e.dump), u = a;
		a &&= e.flowLevel < 0 || e.flowLevel > n;
		let d = l === "[object Object]" || l === "[object Array]", f, p;
		if (d && (f = e.duplicates.indexOf(i), p = f !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && n > 0) && (o = !1), p && e.usedDuplicates[f]) e.dump = "*ref_" + f;
		else {
			if (d && p && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), l === "[object Object]") a && Object.keys(e.dump).length !== 0 ? (le(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (ce(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object Array]") a && e.dump.length !== 0 ? (e.noArrayIndent && !c && n > 0 ? se(e, n - 1, e.dump, o) : se(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (oe(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object String]") e.tag !== "?" && S(e, e.dump, n, s, u);
			else if (l === "[object Undefined]") return !1;
			else {
				if (e.skipInvalid) return !1;
				throw new t("unacceptable kind of an object to dump " + l);
			}
			if (e.tag !== null && e.tag !== "?") {
				let t = encodeURI(e.tag[0] === "!" ? e.tag.slice(1) : e.tag).replace(/!/g, "%21");
				t = e.tag[0] === "!" ? "!" + t : t.slice(0, 18) === "tag:yaml.org,2002:" ? "!!" + t.slice(18) : "!<" + t + ">", e.dump = t + " " + e.dump;
			}
		}
		return !0;
	}
	function fe(e, t) {
		let n = [], r = [];
		pe(e, n, r);
		let i = r.length;
		for (let e = 0; e < i; e += 1) t.duplicates.push(n[r[e]]);
		t.usedDuplicates = Array(i);
	}
	function pe(e, t, n) {
		if (typeof e == "object" && e) {
			let r = t.indexOf(e);
			if (r !== -1) n.indexOf(r) === -1 && n.push(r);
			else if (t.push(e), Array.isArray(e)) for (let r = 0, i = e.length; r < i; r += 1) pe(e[r], t, n);
			else {
				let r = Object.keys(e);
				for (let i = 0, a = r.length; i < a; i += 1) pe(e[r[i]], t, n);
			}
		}
	}
	function me(e, t) {
		t ||= {};
		let n = new d(t);
		n.noRefs || fe(e, n);
		let r = e;
		return n.replacer && (r = n.replacer.call({ "": r }, "", r)), de(n, 0, r, !0, !0) ? n.dump + "\n" : "";
	}
	return Kh.dump = me, Kh;
}
var Yh;
function Xh() {
	if (Yh) return Am;
	Yh = 1;
	let e = Gh(), t = Jh();
	function n(e, t) {
		return function() {
			throw Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
		};
	}
	return Am.Type = Um(), Am.Schema = Km(), Am.FAILSAFE_SCHEMA = ih(), Am.JSON_SCHEMA = yh(), Am.CORE_SCHEMA = Sh(), Am.DEFAULT_SCHEMA = Uh(), Am.load = e.load, Am.loadAll = e.loadAll, Am.dump = t.dump, Am.YAMLException = Lm(), Am.types = {
		binary: jh(),
		float: gh(),
		map: th(),
		null: sh(),
		pairs: Lh(),
		set: Bh(),
		timestamp: Th(),
		bool: uh(),
		int: ph(),
		merge: Oh(),
		omap: Ph(),
		seq: Qm(),
		str: Ym()
	}, Am.safeLoad = n("safeLoad", "load"), Am.safeLoadAll = n("safeLoadAll", "loadAll"), Am.safeDump = n("safeDump", "dump"), Am;
}
var Zh = /* @__PURE__ */ km(Xh()), { Type: Qh, Schema: $h, FAILSAFE_SCHEMA: eg, JSON_SCHEMA: tg, CORE_SCHEMA: ng, DEFAULT_SCHEMA: rg, load: ig, loadAll: ag, dump: og, YAMLException: sg, types: cg, safeLoad: lg, safeLoadAll: ug, safeDump: dg } = Zh;
// ../style-editor-ui/dist/utils/manual-format.js
function fg(e, t) {
	return !e || Object.keys(e).length === 0 ? "" : t === "yaml" ? Zh.dump(e, {
		lineWidth: -1,
		flowLevel: 2
	}) : JSON.stringify(e, null, 2);
}
function pg(e, t) {
	return e ? t === "yaml" ? Zh.dump(e, {
		lineWidth: -1,
		flowLevel: 3
	}) : JSON.stringify(e, null, 2) : "";
}
function mg(e, t) {
	if (e.trim() === "") return {};
	let n = t === "yaml" ? Zh.load(e) : JSON.parse(e);
	if (n == null) return {};
	if (typeof n != "object" || Array.isArray(n)) throw Error("Properties must be an object of property names and values");
	return n;
}
function hg(e, t) {
	let n = [], r = e ?? {}, i = t ?? {};
	for (let e of Object.keys(r)) e in i || n.push([e, void 0]);
	for (let [e, t] of Object.entries(i)) JSON.stringify(r[e]) !== JSON.stringify(t) && n.push([e, t]);
	return n;
}
// ../style-editor-ui/dist/panels/ManualEditor.svelte
var gg = /* @__PURE__ */ B("<div class=\"gl-style-editor-manual__label-row svelte-1azgzkp\"><label class=\"gl-style-editor-manual__label svelte-1azgzkp\"> </label> <!></div>"), _g = /* @__PURE__ */ B("<!> <textarea class=\"gl-style-editor-manual__text gl-style-editor-manual__text--full svelte-1azgzkp\" spellcheck=\"false\" readonly=\"\"></textarea> <p class=\"gl-style-editor-manual__error svelte-1azgzkp\" role=\"alert\"> </p>", 1), vg = /* @__PURE__ */ B("<!> <textarea class=\"gl-style-editor-manual__text svelte-1azgzkp\" spellcheck=\"false\"></textarea>", 1), yg = /* @__PURE__ */ B("<!> <p class=\"gl-style-editor-manual__error svelte-1azgzkp\" role=\"alert\"> </p> <div class=\"gl-style-editor-manual__actions svelte-1azgzkp\"><span class=\"gl-style-editor-manual__status svelte-1azgzkp\" aria-live=\"polite\"> </span> <!></div>", 1), bg = /* @__PURE__ */ B("<div class=\"gl-style-editor-manual svelte-1azgzkp\"><div class=\"gl-style-editor-manual__toolbar svelte-1azgzkp\"><!></div> <div class=\"gl-style-editor-manual__full svelte-1azgzkp\"><!> <label class=\"svelte-1azgzkp\">Show full layer spec</label></div> <!></div>");
function xg(e, t) {
	D(t, !0);
	let n = (e, t = g, n = g, r = g) => {
		var i = gg(), a = N(i), o = Tn(a, !0), s = P(a, 2);
		{
			let e = /* @__PURE__ */ k(() => R(y) === t() ? Oo : Lo);
			ff(s, {
				get icon() {
					return R(e);
				},
				get name() {
					return `copy-${t() ?? ""}`;
				},
				get label() {
					return `Copy ${n() ?? ""}`;
				},
				onclick: () => C(t(), r())
			});
		}
		E(i), F(() => {
			H(a, "for", `${c ?? ""}-${t() ?? ""}`), ui(o, n());
		}), V(e, i);
	}, r = U(t, "format", 15), i = U(t, "full", 15, !1), a = hf(), { map: o, layer: s, idPrefix: c } = a, l = bm(s.type) ? ["paint", "layout"] : ["paint"], u = () => o.getStyle().layers.find((e) => e.id === s.id), d = (e) => u()?.[e], f = pn({
		paint: fg(d("paint"), r()),
		layout: fg(d("layout"), r())
	}), p = /* @__PURE__ */ j(pn(pg(u(), r()))), m = /* @__PURE__ */ j(void 0), h = /* @__PURE__ */ j(!1), _ = () => ({
		paint: d("paint"),
		layout: d("layout")
	}), v = /* @__PURE__ */ j(_()), ee = /* @__PURE__ */ k(() => l.some((e) => {
		try {
			return hg(R(v)[e], mg(f[e], r())).length > 0;
		} catch {
			return !0;
		}
	})), y = /* @__PURE__ */ j(void 0), b = (e, t) => `${e}: ${t instanceof Error ? t.message.split("\n")[0] : String(t)}`, x = (e) => {
		let t = e === "yaml" ? "json" : "yaml", n = {};
		for (let i of l) try {
			n[i] = fg(mg(f[i], t), e);
		} catch (e) {
			r(t), M(m, b(i, e), !0);
			return;
		}
		for (let e of l) f[e] = n[e] ?? "";
		M(p, pg(u(), e), !0), M(m, void 0);
	}, te = (e) => {
		e && M(p, pg(u(), r()), !0), M(m, void 0);
	}, S = () => {
		let e = {};
		for (let t of l) try {
			e[t] = mg(f[t], r());
		} catch (e) {
			M(m, b(t, e), !0);
			return;
		}
		let n = o.getStyle(), i = n.layers.find((e) => e.id === s.id);
		if (i) {
			let t = of(n, {
				...i,
				...e
			}).filter((e) => l.some((t) => e.startsWith(`${t}.`)));
			if (t.length > 0) {
				M(m, t.join("\n"), !0);
				return;
			}
		}
		for (let t of ["layout", "paint"]) if (l.includes(t)) for (let [n, r] of hg(d(t), e[t])) a.setProperty(t, n, r);
		M(v, _()), M(m, void 0), M(h, !0), setTimeout(() => M(h, !1), 1500), t.onapply?.();
	}, C = async (e, t) => {
		try {
			try {
				await navigator.clipboard.writeText(t);
			} catch (t) {
				let n = document.getElementById(`${c}-${e}`);
				if (!(n instanceof HTMLTextAreaElement) || (n.select(), !document.execCommand("copy"))) throw t;
			}
			M(m, void 0), M(y, e, !0), setTimeout(() => {
				R(y) === e && M(y, void 0);
			}, 1500);
		} catch (e) {
			M(m, `copy: ${e instanceof Error ? e.message : String(e)}`);
		}
	}, ne = {
		paint: "Paint",
		layout: "Layout"
	};
	var re = bg(), ie = N(re);
	Om(N(ie), {
		get name() {
			return `${c ?? ""}-format`;
		},
		label: "Format",
		choices: [{
			value: "yaml",
			label: "YAML"
		}, {
			value: "json",
			label: "JSON"
		}],
		onchange: x,
		get value() {
			return r();
		},
		set value(e) {
			r(e);
		}
	}), E(ie);
	var ae = P(ie, 2), oe = N(ae);
	Xp(oe, {
		get id() {
			return `${c ?? ""}-full`;
		},
		name: "full",
		onchange: te,
		get checked() {
			return i();
		},
		set checked(e) {
			i(e);
		}
	});
	var se = P(oe, 2);
	E(ae);
	var ce = P(ae, 2), le = (e) => {
		var t = _g(), r = wn(t);
		n(r, () => "layer", () => "Layer", () => R(p));
		var i = P(r, 2);
		_t(i);
		var a = P(i, 2), o = Tn(a, !0);
		F(() => {
			H(i, "id", `${c ?? ""}-layer`), da(i, R(p)), H(a, "hidden", !R(m)), ui(o, R(m) ?? "");
		}), V(e, t);
	}, ue = (e) => {
		var t = yg(), r = wn(t);
		Oi(r, 16, () => l, (e) => e, (e, t) => {
			var r = vg(), i = wn(r);
			n(i, () => t, () => ne[t], () => f[t]);
			var a = P(i, 2);
			_t(a), F(() => H(a, "id", `${c ?? ""}-${t ?? ""}`)), va(a, () => f[t], (e) => f[t] = e), V(e, r);
		});
		var i = P(r, 2), a = Tn(i, !0), o = P(i, 2), s = N(o), u = Tn(s, !0), d = P(s, 2);
		{
			let e = /* @__PURE__ */ k(() => !R(ee));
			Tm(d, {
				variant: "primary",
				get icon() {
					return Oo;
				},
				iconName: "apply",
				label: "Apply",
				get disabled() {
					return R(e);
				},
				onclick: S
			});
		}
		E(o), F(() => {
			H(i, "hidden", !R(m)), ui(a, R(m) ?? ""), ui(u, R(h) ? "Applied" : "");
		}), V(e, t);
	};
	xi(ce, (e) => {
		i() ? e(le) : e(ue, -1);
	}), E(re), F(() => H(se, "for", `${c ?? ""}-full`)), V(e, re), O();
}
// ../style-editor-ui/dist/dialog/StyleEditorDialog.svelte
var Sg = /* @__PURE__ */ B("<p class=\"gl-style-editor-dialog__subtitle svelte-ku7nbj\"><span class=\"gl-style-editor-dialog__type svelte-ku7nbj\"> </span> <span class=\"gl-style-editor-dialog__id svelte-ku7nbj\"> </span> <!></p>"), Cg = /* @__PURE__ */ B("<p class=\"gl-style-editor-dialog__missing svelte-ku7nbj\"> </p>"), wg = /* @__PURE__ */ B("<dialog><header class=\"gl-style-editor-dialog__header svelte-ku7nbj\"><!> <div class=\"gl-style-editor-dialog__heading svelte-ku7nbj\"><h2 class=\"gl-style-editor-dialog__title svelte-ku7nbj\"> </h2> <!></div> <!></header> <div class=\"gl-style-editor-dialog__tabs svelte-ku7nbj\" role=\"toolbar\" aria-label=\"Editor mode\"><!> <!> <span class=\"gl-style-editor-dialog__spacer svelte-ku7nbj\"></span> <!></div> <div class=\"gl-style-editor-dialog__body svelte-ku7nbj\"><!></div></dialog>");
function Tg(e, t) {
	D(t, !0);
	let n = /* @__PURE__ */ k(() => t.options.map), r = /* @__PURE__ */ j(pn(t.target)), i = /* @__PURE__ */ j(void 0), a = /* @__PURE__ */ j(0), o = /* @__PURE__ */ j(!1), s = /* @__PURE__ */ j("yaml"), c = /* @__PURE__ */ j(!1), l, u = (e) => R(n).getStyle().layers.find((t) => t.id === e), d = (e) => {
		let t = u(e.layerId);
		return t ? (M(r, e, !0), M(i, structuredClone(t)), un(a), !0) : !1;
	};
	function f(e) {
		return d(e);
	}
	function p() {
		l?.close();
	}
	function m(e) {
		return !!e && !!l?.contains(e);
	}
	let h = (e, r, a) => {
		if (R(i) && R(n).getLayer(R(i).id)) {
			try {
				e === "paint" ? R(n).setPaintProperty(R(i).id, r, a) : R(n).setLayoutProperty(R(i).id, r, a);
			} catch (e) {
				console.error(e);
				return;
			}
			t.options.onChange?.(R(i).id);
		}
	};
	mf({
		get map() {
			return R(n);
		},
		get layer() {
			return R(i);
		},
		get idPrefix() {
			return t.idPrefix;
		},
		setProperty: h,
		getProperty: (e, t) => {
			if (R(i) && R(n).getLayer(R(i).id)) return e === "paint" ? R(n).getPaintProperty(R(i).id, t) : R(n).getLayoutProperty(R(i).id, t);
		},
		openManualEditor: () => M(o, !0)
	});
	let g = () => {
		if (!R(i)) return;
		let e = u(R(i).id);
		for (let t of ["layout", "paint"]) for (let [n, r] of hg(e?.[t], R(i)[t])) h(t, n, r);
		un(a);
	}, _ = (e) => {
		e.key === "Escape" && (e.stopPropagation(), p());
	}, v = () => t.options.container?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight), ee = () => {
		let e = parseFloat(getComputedStyle(l).getPropertyValue("--gl-style-editor-offset"));
		return Number.isFinite(e) ? e : 16;
	}, y = () => window.matchMedia("(max-width: 480px)").matches, b = /* @__PURE__ */ j(void 0), x = /* @__PURE__ */ j(void 0), te = /* @__PURE__ */ j(void 0), S = (e, t) => ({
		x: Math.min(Math.max(e.x, 0), Math.max(t.width - l.offsetWidth, 0)),
		y: Math.min(Math.max(e.y, 0), Math.max(t.height - l.offsetHeight, 0))
	}), C = () => {
		if (!l || y()) return;
		let e = v();
		M(b, e, !0), t.options.container && M(te, Math.max(e.height - 2 * ee(), 120), !0), R(x) && M(x, S(R(x), e), !0);
	}, ne = () => {
		if (y()) return;
		let e = v();
		M(b, e, !0);
		let n = ee();
		t.options.container && M(te, Math.max(e.height - 2 * n, 120), !0);
		let r = t.options.position ?? "top-left", i = l.offsetWidth, a = Math.min(l.offsetHeight, R(te) ?? Infinity);
		M(x, S({
			x: r.endsWith("left") ? n : e.width - n - i,
			y: r.startsWith("top") ? n : e.height - n - a
		}, e), !0);
	}, re = (e) => {
		if (e.button !== 0 || e.target.closest("button, a") || y()) return;
		let t = v(), n = l.getBoundingClientRect(), r = {
			x: n.left - t.left,
			y: n.top - t.top
		}, i = {
			x: e.clientX,
			y: e.clientY
		}, a = e.currentTarget;
		a.setPointerCapture(e.pointerId);
		let o = (e) => {
			let t = v();
			M(b, t, !0), M(x, S({
				x: r.x + e.clientX - i.x,
				y: r.y + e.clientY - i.y
			}, t), !0);
		}, s = () => {
			a.removeEventListener("pointermove", o), a.removeEventListener("pointerup", s), a.removeEventListener("pointercancel", s);
		};
		a.addEventListener("pointermove", o), a.addEventListener("pointerup", s), a.addEventListener("pointercancel", s), e.preventDefault();
	};
	vi(() => {
		d(t.target), l.show(), ne();
		let e = new ResizeObserver(C);
		return e.observe(l), t.options.container && e.observe(t.options.container), window.addEventListener("resize", C), window.addEventListener("scroll", C, !0), () => {
			e.disconnect(), window.removeEventListener("resize", C), window.removeEventListener("scroll", C, !0);
		};
	});
	var ie = {
		setTarget: f,
		close: p,
		contains: m
	}, ae = wg();
	let oe;
	var se = N(ae), ce = N(se);
	cf(ce, {
		get icon() {
			return Bo;
		},
		name: "title"
	});
	var le = P(ce, 2), ue = N(le), de = Tn(ue, !0), fe = P(ue, 2), pe = (e) => {
		var t = Sg(), n = N(t), r = Tn(n, !0), a = P(n, 2), o = Tn(a, !0);
		uf(P(a, 2), { get layerType() {
			return R(i).type;
		} }), E(t), F(() => {
			ui(r, R(i).type), H(a, "title", R(i).id), ui(o, R(i).id);
		}), V(e, t);
	};
	xi(fe, (e) => {
		R(i) && e(pe);
	}), E(le), ff(P(le, 2), {
		get icon() {
			return Yo;
		},
		name: "close",
		label: "Close",
		onclick: p
	}), E(se);
	var me = P(se, 2), he = N(me);
	{
		let e = /* @__PURE__ */ k(() => !R(o));
		ff(he, {
			get icon() {
				return Ko;
			},
			name: "fields",
			label: "Properties",
			get pressed() {
				return R(e);
			},
			onclick: () => {
				M(o, !1), un(a);
			}
		});
	}
	var ge = P(he, 2);
	ff(ge, {
		get icon() {
			return Po;
		},
		name: "manualEditor",
		label: "Manual editor",
		get pressed() {
			return R(o);
		},
		onclick: () => M(o, !0)
	}), ff(P(ge, 4), {
		get icon() {
			return Uo;
		},
		name: "reset",
		label: "Reset changes",
		onclick: g
	}), E(me);
	var _e = P(me, 2), ve = N(_e), ye = (e) => {
		var t = Yr();
		Ci(wn(t), () => `${R(i).id}:${R(a)}:${R(o)}`, (e) => {
			var t = Yr(), n = wn(t), r = (e) => {
				xg(e, {
					get format() {
						return R(s);
					},
					set format(e) {
						M(s, e, !0);
					},
					get full() {
						return R(c);
					},
					set full(e) {
						M(c, e, !0);
					}
				});
			}, i = (e) => {
				Cm(e, {});
			};
			xi(n, (e) => {
				R(o) ? e(r) : e(i, -1);
			}), V(e, t);
		}), V(e, t);
	}, be = (e) => {
		var t = Cg(), n = Tn(t);
		F(() => ui(n, `The layer ${R(r).layerId ?? ""} is not in the style.`)), V(e, t);
	};
	return xi(ve, (e) => {
		R(i) ? e(ye) : e(be, -1);
	}), E(_e), E(ae), Ta(ae, (e) => l = e, () => l), F(() => {
		Gi(ae, 1, zi([
			"gl-style-editor-dialog",
			`gl-style-editor-dialog--${t.options.position ?? "top-left"}`,
			R(x) && "gl-style-editor-dialog--placed"
		]), "svelte-ku7nbj"), H(ae, "aria-labelledby", `${t.idPrefix ?? ""}-title`), oe = qi(ae, "", oe, {
			left: R(x) && R(b) ? `${R(b).left + R(x).x}px` : void 0,
			top: R(x) && R(b) ? `${R(b).top + R(x).y}px` : void 0,
			"max-height": R(te) ? `${R(te)}px` : void 0
		}), H(ue, "id", `${t.idPrefix ?? ""}-title`), ui(de, R(r).title ?? R(r).layerId);
	}), z("keydown", ae, _), Rr("close", ae, function(...e) {
		t.onclosed?.apply(this, e);
	}), z("pointerdown", se, re), V(e, ae), O(ie);
}
zr(["keydown", "pointerdown"]);
// ../style-editor-ui/dist/style-editor-dialog.js
var Eg = 0, Dg = class {
	options;
	component;
	constructor(e) {
		this.options = e;
	}
	get isOpen() {
		return !!this.component;
	}
	open(e) {
		this.component ? this.component.setTarget(e) : this.component = di(Tg, {
			target: document.body,
			props: {
				options: this.options,
				target: e,
				idPrefix: `gl-style-editor-${++Eg}`,
				onclosed: () => {
					let e = this.component;
					this.component = void 0, e && hi(e), this.options.onClose?.();
				}
			}
		});
	}
	close() {
		this.component?.close();
	}
	contains(e) {
		return this.component?.contains(e) ?? !1;
	}
}, Og = class e {
	store;
	constructor(e = /* @__PURE__ */ new Map()) {
		this.store = e;
	}
	static from(t) {
		return t instanceof e ? t : new e(t.store);
	}
	memo(e, t) {
		let n = this.store.get(e);
		if (n) return n;
		let r = t();
		return this.store.set(e, r), r;
	}
};
function kg() {
	return new Og();
}
function Ag(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n < 32 || n === 127) return !1;
	}
	return !0;
}
var jg = 1024;
function Mg(e) {
	let { data: t } = e, n = Math.max(1, Math.floor(t.length / jg)), r = 2166136261;
	for (let e = 0; e < t.length; e += n) r = Math.imul(r ^ t[e], 16777619);
	let i = e.sdf ? "sdf" : "rgba";
	return `${e.width}x${e.height}@${e.pixelRatio}/${i}/${t.length}/${(r >>> 0).toString(36)}`;
}
var Ng = (e) => typeof e == "string" && Ag(e) && (e.startsWith("data:image/") || e.startsWith("blob:"));
function Pg(e, t, n, r, i) {
	return e.memo(n, async () => {
		try {
			let e = await t(i(), r.width, r.height);
			return Ng(e) ? e : void 0;
		} catch {
			return;
		}
	});
}
function Fg(e, t, n, r, i = () => new Uint8ClampedArray(r.data), a = r) {
	return Pg(e, t, `image|${n.id}|${Mg(r)}|${n.variant}|${a.width}x${a.height}`, a, i);
}
function Ig(e) {
	return e.toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length >= 3);
}
function Lg(e, t, n = "") {
	let r = e.split(/{[^{}]+}/), i = RegExp(`^${r.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`), a = [...t].sort().filter((e) => i.test(e)), o = new Set(Ig(n));
	return a.find((e) => Ig(e).some((e) => o.has(e))) ?? a[0];
}
function Rg(e) {
	if (!e || !e.data) return !1;
	let { width: t, height: n } = e;
	return Number.isInteger(t) && Number.isInteger(n) && t > 0 && n > 0 && e.data.length >= t * n * 4;
}
function zg(e, t) {
	if (typeof t == "string" && t !== "" && e.getImage) try {
		let n = e.getImage(t);
		if (!Rg(n)) return;
		let r = n.pixelRatio > 0 ? n.pixelRatio : 1;
		return {
			id: t,
			image: {
				...n,
				pixelRatio: r,
				sdf: n.sdf === !0
			}
		};
	} catch {
		return;
	}
}
function Bg(e) {
	try {
		let t = e.listImages?.();
		return Array.isArray(t) ? t.filter((e) => typeof e == "string") : [];
	} catch {
		return [];
	}
}
function Vg(e, t, n = "") {
	let r = Lg(t, Bg(e).filter((t) => zg(e, t)), n);
	return r === void 0 ? void 0 : zg(e, r);
}
var Hg = (e) => ({
	width: e.width / e.pixelRatio,
	height: e.height / e.pixelRatio
}), Ug = class {
	getImage;
	listImages;
	encode;
	cache;
	constructor(e) {
		this.getImage = e.getImage, this.listImages = e.listImages, this.encode = e.encode, this.cache = e.cache;
	}
	find(e) {
		return zg(this, e);
	}
	findByTemplate(e, t = "") {
		return Vg(this, e, t);
	}
	url(e, t = "plain", n, r) {
		return Fg(this.cache, this.encode, {
			id: e.id,
			variant: t
		}, e.image, n, r);
	}
	encoded(e, t, n) {
		return Pg(this.cache, this.encode, e, t, n);
	}
}, Wg = "http://www.w3.org/2000/svg";
function Gg(e) {
	let t = Math.round(e * 100) / 100;
	return Object.is(t, -0) ? "0" : String(t);
}
function Kg(e, t) {
	for (let [n, r] of Object.entries(t)) {
		if (r === void 0) continue;
		let t = typeof r == "number" ? Gg(r) : r;
		e.setAttribute(n, t);
	}
}
function qg(e, t, n = {}, r = []) {
	let i = e.createElementNS(Wg, t);
	Kg(i, n);
	for (let e of r) i.appendChild(e);
	return i;
}
function Jg(e, t, n, r = []) {
	return qg(e, "svg", {
		xmlns: Wg,
		width: t,
		height: n,
		viewBox: `0 0 ${Gg(t)} ${Gg(n)}`
	}, r);
}
var Yg = 0, Xg = Math.random().toString(36).slice(2, 7);
function Zg(e) {
	return Yg += 1, `m2s-${Xg}-${e}-${Yg}`;
}
var Qg = class {
	document;
	constructor(e) {
		this.document = e;
	}
	el(e, t = {}, n = []) {
		return qg(this.document, e, t, n);
	}
	svg(e, t, n = []) {
		return Jg(this.document, e, t, n);
	}
	defs(e) {
		return e.length > 0 ? [this.el("defs", {}, e)] : [];
	}
};
function $g(e, t, n, r, i = 0, a = 0) {
	let o = Zg("pattern"), s = qg(e, "image", {
		href: t,
		width: n,
		height: r,
		preserveAspectRatio: "none"
	}), c = qg(e, "pattern", {
		id: o,
		patternUnits: "userSpaceOnUse",
		x: i,
		y: a,
		width: n,
		height: r
	}, [s]);
	return {
		paint: `url(#${o})`,
		element: c
	};
}
var e_ = (e, t, n) => {
	let r = Math.min(e.width - 1, Math.max(0, t)), i = Math.min(e.height - 1, Math.max(0, n));
	return e.data[(i * e.width + r) * e.stride + e.channel];
};
function t_(e, t, n) {
	let r = t - .5, i = n - .5, a = Math.floor(r), o = Math.floor(i), s = r - a, c = i - o, l = e_(e, a, o) * (1 - s) + e_(e, a + 1, o) * s, u = e_(e, a, o + 1) * (1 - s) + e_(e, a + 1, o + 1) * s;
	return (l * (1 - c) + u * c) / 255;
}
function n_(e, t, n, r) {
	let i = e.width / r.width, a = e.height / r.height, o = t.length / n, s = Math.max(0, Math.floor(r.left)), c = Math.max(0, Math.floor(r.top)), l = Math.min(n, Math.ceil(r.left + r.width)), u = Math.min(o, Math.ceil(r.top + r.height));
	for (let o = c; o < u; o++) for (let c = s; c < l; c++) {
		let s = t_(e, (c + .5 - r.left) * i, (o + .5 - r.top) * a), l = o * n + c;
		s > t[l] && (t[l] = s);
	}
}
var r_ = .105, i_ = .75;
function a_(e, t) {
	let n = Math.max(e.scale, .001), r = r_ / Math.max(t, .001);
	return {
		fill: {
			buff: i_,
			gamma: r / n
		},
		halo: {
			buff: (6 - e.haloWidth / n) / 8,
			gamma: (e.haloBlur * 1.19 / 8 + r) / n
		}
	};
}
var o_ = (e, t, n) => {
	if (t <= e) return n < e ? 0 : 1;
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
};
function s_(e, t, n) {
	let { fill: r, halo: i } = a_(t, n), a = t.haloWidth > 0 && t.haloColor[3] > 0, o = new Uint8ClampedArray(e.length * 4);
	for (let n = 0; n < e.length; n++) {
		let s = e[n], c = o_(r.buff - r.gamma, r.buff + r.gamma, s) * t.color[3], l = a ? o_(i.buff - i.gamma, i.buff + i.gamma, s) * t.haloColor[3] : 0, u = c + l * (1 - c);
		if (u <= 0) continue;
		let d = n * 4;
		for (let e = 0; e < 3; e++) o[d + e] = (t.color[e] * c + t.haloColor[e] * l * (1 - c)) / u * 255;
		o[d + 3] = u * 255;
	}
	return o;
}
function c_(e) {
	let t = e ?? globalThis.devicePixelRatio ?? 1;
	return Number.isFinite(t) ? Math.min(3, Math.max(1, t)) : 1;
}
var l_ = 256;
function u_(e, t, n) {
	let r = Math.min(n, l_ / Math.max(e, t, .001));
	return {
		width: Math.max(1, Math.round(e * r)),
		height: Math.max(1, Math.round(t * r)),
		pixelRatio: r
	};
}
function d_(e, t, n = {
	width: e.width,
	height: e.height,
	pixelRatio: e.pixelRatio
}) {
	let r = new Float32Array(n.width * n.height);
	return n_({
		data: e.data,
		width: e.width,
		height: e.height,
		stride: 4,
		channel: 3
	}, r, n.width, {
		left: 0,
		top: 0,
		width: n.width,
		height: n.height
	}), s_(r, t, n.pixelRatio);
}
var f_ = class {
	width;
	height;
	#e;
	#t = [];
	#n = [];
	constructor(e, t, n) {
		this.#e = e, this.width = t, this.height = n;
	}
	get framed() {
		return this.#e.swatch.frame;
	}
	define(...e) {
		for (let t of e) t && this.#t.push(t);
		return this;
	}
	add(...e) {
		for (let t of e) t && this.#n.push(t);
		return this;
	}
	addFrame() {
		return this.framed && this.add(this.insetRect({
			fill: "none",
			stroke: "rgba(128,128,128,0.45)",
			"stroke-width": 1
		})), this;
	}
	el(e, t = {}, n = []) {
		return this.#e.svg.el(e, t, n);
	}
	insetRect(e) {
		return this.el("rect", {
			x: .5,
			y: .5,
			width: this.width - 1,
			height: this.height - 1,
			...e
		});
	}
	build() {
		let e = Math.ceil(this.width), t = Math.ceil(this.height), n = [...this.#e.svg.defs(this.#t), ...this.#n];
		return {
			svg: this.#e.svg.svg(e, t, n),
			width: e,
			height: t
		};
	}
	static widen(e, t) {
		if (e.width >= t) return e;
		let n = (t - e.width) / 2;
		return e.svg.setAttribute("width", Gg(t)), e.svg.setAttribute("viewBox", `${Gg(-n)} 0 ${Gg(t)} ${Gg(e.height)}`), {
			...e,
			width: t
		};
	}
}, p_ = class e {
	svg;
	swatch;
	images;
	pixelRatio;
	text;
	raster;
	siblings;
	constructor(e) {
		this.svg = new Qg(e.document), this.swatch = e.swatch, this.images = e.images, this.pixelRatio = e.pixelRatio, this.text = e.text, this.raster = e.raster, this.siblings = e.siblings ?? [];
	}
	get document() {
		return this.svg.document;
	}
	withSiblings(t) {
		return new e({
			...this,
			document: this.document,
			siblings: t
		});
	}
	createSwatch(e, t) {
		return new f_(this, e, t);
	}
	async pattern(e, t) {
		let n = this.images.find(e);
		if (!n) return;
		let r = await this.images.url(n);
		if (!r) return;
		let i = Hg(n.image), a = t ? t(i) : i, o = $g(this.document, r, a.width, a.height, a.x, a.y);
		return {
			paint: o.paint,
			defs: o.element
		};
	}
}, m_ = {
	$version: 8,
	$root: {
		version: {
			required: !0,
			type: "enum",
			values: [8]
		},
		name: { type: "string" },
		metadata: { type: "*" },
		center: {
			type: "array",
			value: "number",
			length: 2
		},
		centerAltitude: { type: "number" },
		zoom: { type: "number" },
		bearing: {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees"
		},
		pitch: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		roll: {
			type: "number",
			default: 0,
			units: "degrees"
		},
		state: {
			type: "state",
			default: {}
		},
		light: { type: "light" },
		sky: { type: "sky" },
		projection: { type: "projection" },
		terrain: { type: "terrain" },
		sources: {
			required: !0,
			type: "sources"
		},
		sprite: { type: "sprite" },
		glyphs: { type: "string" },
		"font-faces": { type: "fontFaces" },
		transition: { type: "transition" },
		layers: {
			required: !0,
			type: "array",
			value: "layer"
		}
	},
	sources: { "*": { type: "source" } },
	source: [
		"source_vector",
		"source_raster",
		"source_raster_dem",
		"source_geojson",
		"source_video",
		"source_image"
	],
	source_vector: {
		type: {
			required: !0,
			type: "enum",
			values: { vector: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		attribution: { type: "string" },
		promoteId: { type: "promoteId" },
		volatile: {
			type: "boolean",
			default: !1
		},
		encoding: {
			type: "enum",
			values: {
				mvt: {},
				mlt: {}
			},
			default: "mvt"
		},
		"*": { type: "*" }
	},
	source_raster: {
		type: {
			required: !0,
			type: "enum",
			values: { raster: {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		scheme: {
			type: "enum",
			values: {
				xyz: {},
				tms: {}
			},
			default: "xyz"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		attribution: { type: "string" },
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_raster_dem: {
		type: {
			required: !0,
			type: "enum",
			values: { "raster-dem": {} }
		},
		url: { type: "string" },
		tiles: {
			type: "array",
			value: "string"
		},
		bounds: {
			type: "array",
			value: "number",
			length: 4,
			default: [
				-180,
				-85.051129,
				180,
				85.051129
			]
		},
		minzoom: {
			type: "number",
			default: 0
		},
		maxzoom: {
			type: "number",
			default: 22
		},
		tileSize: {
			type: "number",
			default: 512,
			units: "pixels"
		},
		emptyResponse: {
			type: "enum",
			values: {
				blank: {},
				missing: {}
			},
			default: "blank"
		},
		attribution: { type: "string" },
		encoding: {
			type: "enum",
			values: {
				terrarium: {},
				mapbox: {},
				custom: {}
			},
			default: "mapbox"
		},
		redFactor: {
			type: "number",
			default: 1
		},
		blueFactor: {
			type: "number",
			default: 1
		},
		greenFactor: {
			type: "number",
			default: 1
		},
		baseShift: {
			type: "number",
			default: 0
		},
		volatile: {
			type: "boolean",
			default: !1
		},
		"*": { type: "*" }
	},
	source_geojson: {
		type: {
			required: !0,
			type: "enum",
			values: { geojson: {} }
		},
		data: {
			required: !0,
			type: "*"
		},
		maxzoom: {
			type: "number",
			default: 18
		},
		attribution: { type: "string" },
		buffer: {
			type: "number",
			default: 128,
			maximum: 512,
			minimum: 0
		},
		filter: { type: "filter" },
		tolerance: {
			type: "number",
			default: .375
		},
		cluster: {
			type: "boolean",
			default: !1
		},
		clusterRadius: {
			type: "number",
			default: 50,
			minimum: 0
		},
		clusterMaxZoom: { type: "number" },
		clusterMinPoints: { type: "number" },
		clusterProperties: { type: "*" },
		lineMetrics: {
			type: "boolean",
			default: !1
		},
		generateId: {
			type: "boolean",
			default: !1
		},
		promoteId: { type: "promoteId" }
	},
	source_video: {
		type: {
			required: !0,
			type: "enum",
			values: { video: {} }
		},
		urls: {
			required: !0,
			type: "array",
			value: "string"
		},
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	source_image: {
		type: {
			required: !0,
			type: "enum",
			values: { image: {} }
		},
		url: { type: "string" },
		coordinates: {
			required: !0,
			type: "array",
			length: 4,
			value: {
				type: "array",
				length: 2,
				value: "number"
			}
		}
	},
	layer: {
		id: {
			type: "string",
			required: !0
		},
		type: {
			type: "enum",
			values: {
				fill: {},
				line: {},
				symbol: {},
				circle: {},
				heatmap: {},
				"fill-extrusion": {},
				raster: {},
				hillshade: {},
				"color-relief": {},
				background: {}
			},
			required: !0
		},
		metadata: { type: "*" },
		source: { type: "string" },
		"source-layer": { type: "string" },
		minzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		maxzoom: {
			type: "number",
			minimum: 0,
			maximum: 24
		},
		filter: { type: "filter" },
		layout: { type: "layout" },
		paint: { type: "paint" }
	},
	layout: [
		"layout_fill",
		"layout_line",
		"layout_circle",
		"layout_heatmap",
		"layout_fill-extrusion",
		"layout_symbol",
		"layout_raster",
		"layout_hillshade",
		"layout_color-relief",
		"layout_background"
	],
	layout_background: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_fill: {
		"fill-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_circle: {
		"circle-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_heatmap: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_fill-extrusion": {
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-rounded-corner-distance": {
			type: "number",
			default: 0,
			minimum: 0,
			units: "meters",
			"property-type": "constant"
		}
	},
	layout_line: {
		"line-cap": {
			type: "enum",
			values: {
				butt: {},
				round: {},
				square: {}
			},
			default: "butt",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-join": {
			type: "enum",
			values: {
				bevel: {},
				round: {},
				miter: {}
			},
			default: "miter",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-miter-limit": {
			type: "number",
			default: 2,
			requires: [{ "line-join": "miter" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-round-limit": {
			type: "number",
			default: 1.05,
			requires: [{ "line-join": "round" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"line-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_symbol: {
		"symbol-placement": {
			type: "enum",
			values: {
				point: {},
				line: {},
				"line-center": {}
			},
			default: "point",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-spacing": {
			type: "number",
			default: 250,
			minimum: 1,
			units: "pixels",
			requires: [{ "symbol-placement": "line" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-avoid-edges": {
			type: "boolean",
			default: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-sort-key": {
			type: "number",
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-z-order": {
			type: "enum",
			values: {
				auto: {},
				"viewport-y": {},
				source: {}
			},
			default: "auto",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", { "!": "icon-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-optional": {
			type: "boolean",
			default: !1,
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-size": {
			type: "number",
			default: 1,
			minimum: 0,
			units: "factor of the original icon size",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-text-fit": {
			type: "enum",
			values: {
				none: {},
				width: {},
				height: {},
				both: {}
			},
			default: "none",
			requires: ["icon-image", "text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-text-fit-padding": {
			type: "array",
			value: "number",
			length: 4,
			default: [
				0,
				0,
				0,
				0
			],
			units: "pixels",
			requires: [
				"icon-image",
				"text-field",
				{ "icon-text-fit": [
					"both",
					"width",
					"height"
				] }
			],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-image": {
			type: "resolvedImage",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-padding": {
			type: "padding",
			default: [2],
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-keep-upright": {
			type: "boolean",
			default: !1,
			requires: [
				"icon-image",
				{ "icon-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-offset": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"icon-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotation-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {},
				"viewport-glyph": {},
				auto: {}
			},
			default: "auto",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-field": {
			type: "formatted",
			default: "",
			tokens: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-font": {
			type: "array",
			value: "string",
			default: ["Open Sans Regular", "Arial Unicode MS Regular"],
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-size": {
			type: "number",
			default: 16,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-width": {
			type: "number",
			default: 10,
			minimum: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-line-height": {
			type: "number",
			default: 1.2,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-letter-spacing": {
			type: "number",
			default: 0,
			units: "ems",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-justify": {
			type: "enum",
			values: {
				auto: {},
				left: {},
				center: {},
				right: {}
			},
			default: "center",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-radial-offset": {
			type: "number",
			units: "ems",
			default: 0,
			requires: ["text-field"],
			"property-type": "data-driven",
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			}
		},
		"text-variable-anchor": {
			type: "array",
			value: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-variable-anchor-offset": {
			type: "variableAnchorOffsetCollection",
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-anchor": {
			type: "enum",
			values: {
				center: {},
				left: {},
				right: {},
				top: {},
				bottom: {},
				"top-left": {},
				"top-right": {},
				"bottom-left": {},
				"bottom-right": {}
			},
			default: "center",
			requires: ["text-field", { "!": "text-variable-anchor" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-max-angle": {
			type: "number",
			default: 45,
			units: "degrees",
			requires: ["text-field", { "symbol-placement": ["line", "line-center"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-writing-mode": {
			type: "array",
			value: "enum",
			values: {
				horizontal: {},
				vertical: {}
			},
			requires: ["text-field", { "symbol-placement": ["point"] }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-rotate": {
			type: "number",
			default: 0,
			period: 360,
			units: "degrees",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-padding": {
			type: "number",
			default: 2,
			minimum: 0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-keep-upright": {
			type: "boolean",
			default: !0,
			requires: [
				"text-field",
				{ "text-rotation-alignment": "map" },
				{ "symbol-placement": ["line", "line-center"] }
			],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-transform": {
			type: "enum",
			values: {
				none: {},
				uppercase: {},
				lowercase: {}
			},
			default: "none",
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-offset": {
			type: "array",
			value: "number",
			units: "ems",
			length: 2,
			default: [0, 0],
			requires: ["text-field", { "!": "text-radial-offset" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"text-allow-overlap": {
			type: "boolean",
			default: !1,
			requires: ["text-field", { "!": "text-overlap" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-overlap": {
			type: "enum",
			values: {
				never: {},
				always: {},
				cooperative: {}
			},
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-ignore-placement": {
			type: "boolean",
			default: !1,
			requires: ["text-field"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-optional": {
			type: "boolean",
			default: !1,
			requires: ["text-field", "icon-image"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"symbol-height-offset": {
			type: "number",
			default: 0,
			units: "meters",
			requires: [{ "symbol-placement": ["point"] }],
			expression: {
				interpolated: !0,
				parameters: ["zoom", "feature"]
			},
			"property-type": "data-driven"
		},
		"symbol-height-anchor": {
			type: "enum",
			values: {
				ground: {},
				absolute: {}
			},
			default: "ground",
			requires: ["symbol-height-offset"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		visibility: {
			type: "enum",
			values: {
				visible: {},
				none: {}
			},
			default: "visible",
			expression: {
				interpolated: !1,
				parameters: ["global-state"]
			},
			"property-type": "data-constant"
		}
	},
	layout_raster: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	layout_hillshade: { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	"layout_color-relief": { visibility: {
		type: "enum",
		values: {
			visible: {},
			none: {}
		},
		default: "visible",
		expression: {
			interpolated: !1,
			parameters: ["global-state"]
		},
		"property-type": "data-constant"
	} },
	filter: {
		type: "boolean",
		expression: {
			interpolated: !1,
			parameters: ["zoom", "feature"]
		},
		"property-type": "data-driven"
	},
	filter_operator: {
		type: "enum",
		values: {
			"==": {},
			"!=": {},
			">": {},
			">=": {},
			"<": {},
			"<=": {},
			in: {},
			"!in": {},
			all: {},
			any: {},
			none: {},
			has: {},
			"!has": {}
		}
	},
	geometry_type: {
		type: "enum",
		values: {
			Point: {},
			LineString: {},
			Polygon: {}
		}
	},
	function: {
		expression: { type: "expression" },
		stops: {
			type: "array",
			value: "function_stop"
		},
		base: {
			type: "number",
			default: 1,
			minimum: 0
		},
		property: {
			type: "string",
			default: "$zoom"
		},
		type: {
			type: "enum",
			values: {
				identity: {},
				exponential: {},
				interval: {},
				categorical: {}
			},
			default: "exponential"
		},
		colorSpace: {
			type: "enum",
			values: {
				rgb: {},
				lab: {},
				hcl: {}
			},
			default: "rgb"
		},
		default: {
			type: "*",
			required: !1
		}
	},
	function_stop: {
		type: "array",
		minimum: 0,
		maximum: 24,
		value: ["number", "color"],
		length: 2
	},
	expression: {
		type: "array",
		value: "expression_name",
		minimum: 1
	},
	light: {
		anchor: {
			type: "enum",
			default: "viewport",
			values: {
				map: {},
				viewport: {}
			},
			"property-type": "data-constant",
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			}
		},
		position: {
			type: "array",
			default: [
				1.15,
				210,
				30
			],
			length: 3,
			value: "number",
			"property-type": "data-constant",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			}
		},
		color: {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		intensity: {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	sky: {
		"sky-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#88C6FC",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-color": {
			type: "color",
			"property-type": "data-constant",
			default: "#ffffff",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"fog-ground-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .5,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"horizon-fog-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"sky-horizon-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		},
		"atmosphere-blend": {
			type: "number",
			"property-type": "data-constant",
			default: .8,
			minimum: 0,
			maximum: 1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			transition: !0
		}
	},
	terrain: {
		source: {
			type: "string",
			required: !0
		},
		exaggeration: {
			type: "number",
			minimum: 0,
			default: 1
		}
	},
	projection: { type: {
		type: "projectionDefinition",
		default: "mercator",
		"property-type": "data-constant",
		transition: !1,
		expression: {
			interpolated: !0,
			parameters: ["zoom"]
		}
	} },
	paint: [
		"paint_fill",
		"paint_line",
		"paint_circle",
		"paint_heatmap",
		"paint_fill-extrusion",
		"paint_symbol",
		"paint_raster",
		"paint_hillshade",
		"paint_color-relief",
		"paint_background"
	],
	paint_fill: {
		"fill-antialias": {
			type: "boolean",
			default: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"fill-layer-blend": {
			type: "enum",
			values: {
				normal: {},
				multiply: {},
				color: {},
				luminosity: {},
				"plus-lighter": {},
				screen: {},
				overlay: {}
			},
			default: "normal",
			"property-type": "constant",
			transition: !1
		},
		"fill-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-outline-color": {
			type: "color",
			transition: !0,
			requires: [{ "!": "fill-pattern" }, { "fill-antialias": !0 }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		}
	},
	"paint_fill-extrusion": {
		"fill-extrusion-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "fill-extrusion-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state",
					"elevation"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["fill-extrusion-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"fill-extrusion-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"fill-extrusion-height": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-base": {
			type: "number",
			default: 0,
			units: "meters",
			transition: !0,
			requires: ["fill-extrusion-height"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"fill-extrusion-vertical-gradient": {
			type: "boolean",
			default: !0,
			transition: !1,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_line: {
		"line-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-layer-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom", "global-state"]
			},
			"property-type": "data-constant"
		},
		"line-layer-blend": {
			type: "enum",
			values: {
				normal: {},
				multiply: {},
				color: {},
				luminosity: {},
				"plus-lighter": {},
				screen: {},
				overlay: {}
			},
			default: "normal",
			"property-type": "constant",
			transition: !1
		},
		"line-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["line-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"line-width": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-gap-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-offset": {
			type: "number",
			default: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"line-dasharray": {
			type: "array",
			value: "number",
			minimum: 0,
			transition: !0,
			units: "line widths",
			requires: [{ "!": "line-pattern" }],
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom", "feature"]
			},
			"property-type": "cross-faded-data-driven"
		},
		"line-gradient": {
			type: "color",
			transition: !1,
			requires: [
				{ "!": "line-dasharray" },
				{ "!": "line-pattern" },
				{
					source: "geojson",
					has: { lineMetrics: !0 }
				}
			],
			expression: {
				interpolated: !0,
				parameters: ["line-progress"]
			},
			"property-type": "color-ramp"
		}
	},
	paint_circle: {
		"circle-radius": {
			type: "number",
			default: 5,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-blur": {
			type: "number",
			default: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["circle-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-scale": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-pitch-alignment": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"circle-stroke-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"circle-stroke-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		}
	},
	paint_heatmap: {
		"heatmap-radius": {
			type: "number",
			default: 30,
			minimum: 1,
			transition: !0,
			units: "pixels",
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-weight": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"heatmap-intensity": {
			type: "number",
			default: 1,
			minimum: 0,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"heatmap-color": {
			type: "color",
			default: [
				"interpolate",
				["linear"],
				["heatmap-density"],
				0,
				"rgba(0, 0, 255, 0)",
				.1,
				"royalblue",
				.3,
				"cyan",
				.5,
				"lime",
				.7,
				"yellow",
				1,
				"red"
			],
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["heatmap-density"]
			},
			"property-type": "color-ramp"
		},
		"heatmap-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_symbol: {
		"icon-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"icon-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["icon-image"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"icon-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["icon-image", "icon-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			overridable: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-color": {
			type: "color",
			default: "rgba(0, 0, 0, 0)",
			transition: !0,
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-width": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-halo-blur": {
			type: "number",
			default: 0,
			minimum: 0,
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: [
					"zoom",
					"feature",
					"feature-state"
				]
			},
			"property-type": "data-driven"
		},
		"text-translate": {
			type: "array",
			value: "number",
			length: 2,
			default: [0, 0],
			transition: !0,
			units: "pixels",
			requires: ["text-field"],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"text-translate-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "map",
			requires: ["text-field", "text-translate"],
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_raster: {
		"raster-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-hue-rotate": {
			type: "number",
			default: 0,
			period: 360,
			transition: !0,
			units: "degrees",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-min": {
			type: "number",
			default: 0,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-brightness-max": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-saturation": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-contrast": {
			type: "number",
			default: 0,
			minimum: -1,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-resampling": {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"raster-fade-duration": {
			type: "number",
			default: 300,
			minimum: 0,
			transition: !1,
			units: "milliseconds",
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_hillshade: {
		"hillshade-illumination-direction": {
			type: "numberArray",
			default: 335,
			minimum: 0,
			maximum: 359,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-altitude": {
			type: "numberArray",
			default: 45,
			minimum: 0,
			maximum: 90,
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-illumination-anchor": {
			type: "enum",
			values: {
				map: {},
				viewport: {}
			},
			default: "viewport",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-exaggeration": {
			type: "number",
			default: .5,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-shadow-color": {
			type: "colorArray",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-highlight-color": {
			type: "colorArray",
			default: "#FFFFFF",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-accent-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"hillshade-method": {
			type: "enum",
			values: {
				standard: {},
				basic: {},
				combined: {},
				igor: {},
				multidirectional: {}
			},
			default: "standard",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	"paint_color-relief": {
		"color-relief-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"color-relief-color": {
			type: "color",
			transition: !1,
			expression: {
				interpolated: !0,
				parameters: ["elevation"]
			},
			"property-type": "color-ramp"
		},
		resampling: {
			type: "enum",
			values: {
				linear: {},
				nearest: {}
			},
			default: "linear",
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	paint_background: {
		"background-color": {
			type: "color",
			default: "#000000",
			transition: !0,
			requires: [{ "!": "background-pattern" }],
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		},
		"background-pattern": {
			type: "resolvedImage",
			transition: !0,
			expression: {
				interpolated: !1,
				parameters: ["zoom"]
			},
			"property-type": "cross-faded"
		},
		"background-opacity": {
			type: "number",
			default: 1,
			minimum: 0,
			maximum: 1,
			transition: !0,
			expression: {
				interpolated: !0,
				parameters: ["zoom"]
			},
			"property-type": "data-constant"
		}
	},
	transition: {
		duration: {
			type: "number",
			default: 300,
			minimum: 0,
			units: "milliseconds"
		},
		delay: {
			type: "number",
			default: 0,
			minimum: 0,
			units: "milliseconds"
		}
	},
	"property-type": {
		"data-driven": { type: "property-type" },
		"cross-faded": { type: "property-type" },
		"cross-faded-data-driven": { type: "property-type" },
		"color-ramp": { type: "property-type" },
		"data-constant": { type: "property-type" },
		constant: { type: "property-type" }
	},
	promoteId: { "*": { type: "string" } },
	interpolation: {
		type: "array",
		value: "interpolation_name",
		minimum: 1
	},
	interpolation_name: {
		type: "enum",
		values: {
			linear: { syntax: {
				overloads: [{
					parameters: [],
					"output-type": "interpolation"
				}],
				parameters: []
			} },
			exponential: { syntax: {
				overloads: [{
					parameters: ["base"],
					"output-type": "interpolation"
				}],
				parameters: [{
					name: "base",
					type: "number literal"
				}]
			} },
			"cubic-bezier": { syntax: {
				overloads: [{
					parameters: [
						"x1",
						"y1",
						"x2",
						"y2"
					],
					"output-type": "interpolation"
				}],
				parameters: [
					{
						name: "x1",
						type: "number literal"
					},
					{
						name: "y1",
						type: "number literal"
					},
					{
						name: "x2",
						type: "number literal"
					},
					{
						name: "y2",
						type: "number literal"
					}
				]
			} }
		}
	}
}, h_ = { kind: "null" }, X = { kind: "number" }, Z = { kind: "string" }, Q = { kind: "boolean" }, g_ = { kind: "color" }, __ = { kind: "projectionDefinition" }, v_ = { kind: "object" }, $ = { kind: "value" }, y_ = { kind: "error" }, b_ = { kind: "collator" }, x_ = { kind: "formatted" }, S_ = { kind: "padding" }, C_ = { kind: "colorArray" }, w_ = { kind: "numberArray" }, T_ = { kind: "resolvedImage" }, E_ = { kind: "variableAnchorOffsetCollection" };
function D_(e, t) {
	return {
		kind: "array",
		itemType: e,
		N: t
	};
}
function O_(e) {
	if (e.kind === "array") {
		let t = O_(e.itemType);
		return typeof e.N == "number" ? `array<${t}, ${e.N}>` : e.itemType.kind === "value" ? "array" : `array<${t}>`;
	}
	return e.kind;
}
var k_ = [
	h_,
	X,
	Z,
	Q,
	g_,
	__,
	x_,
	v_,
	D_($),
	S_,
	w_,
	C_,
	T_,
	E_
];
function A_(e, t) {
	if (t.kind === "error") return null;
	if (e.kind === "array") {
		if (t.kind === "array" && (t.N === 0 && t.itemType.kind === "value" || !A_(e.itemType, t.itemType)) && (typeof e.N != "number" || e.N === t.N)) return null;
	} else if (e.kind === t.kind) return null;
	else if (e.kind === "value") {
		for (let e of k_) if (!A_(e, t)) return null;
	}
	return `Expected ${O_(e)} but found ${O_(t)} instead.`;
}
function j_(e, t) {
	return t.some((t) => t.kind === e.kind);
}
function M_(e, t) {
	return t.some((t) => t === "null" ? e === null : t === "array" ? Array.isArray(e) : t === "object" ? e && !Array.isArray(e) && typeof e == "object" : t === typeof e);
}
function N_(e, t) {
	return e.kind === "array" && t.kind === "array" ? e.itemType.kind === t.itemType.kind && typeof e.N == "number" : e.kind === t.kind;
}
var P_ = .96422, F_ = 1, I_ = .82521, L_ = 4 / 29, R_ = 6 / 29, z_ = 3 * R_ * R_, B_ = R_ * R_ * R_, V_ = Math.PI / 180, H_ = 180 / Math.PI;
function U_(e) {
	return e %= 360, e < 0 && (e += 360), e;
}
function W_([e, t, n, r]) {
	e = G_(e), t = G_(t), n = G_(n);
	let i, a, o = K_((.2225045 * e + .7168786 * t + .0606169 * n) / F_);
	e === t && t === n ? i = a = o : (i = K_((.4360747 * e + .3850649 * t + .1430804 * n) / P_), a = K_((.0139322 * e + .0971045 * t + .7141733 * n) / I_));
	let s = 116 * o - 16;
	return [
		s < 0 ? 0 : s,
		500 * (i - o),
		200 * (o - a),
		r
	];
}
function G_(e) {
	return e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function K_(e) {
	return e > B_ ? e ** (1 / 3) : e / z_ + L_;
}
function q_([e, t, n, r]) {
	let i = (e + 16) / 116, a = isNaN(t) ? i : i + t / 500, o = isNaN(n) ? i : i - n / 200;
	return i = F_ * Y_(i), a = P_ * Y_(a), o = I_ * Y_(o), [
		J_(3.1338561 * a - 1.6168667 * i - .4906146 * o),
		J_(-.9787684 * a + 1.9161415 * i + .033454 * o),
		J_(.0719453 * a - .2289914 * i + 1.4052427 * o),
		r
	];
}
function J_(e) {
	return e = e <= .00304 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055, e < 0 ? 0 : e > 1 ? 1 : e;
}
function Y_(e) {
	return e > R_ ? e * e * e : z_ * (e - L_);
}
function X_(e) {
	let [t, n, r, i] = W_(e), a = Math.sqrt(n * n + r * r);
	return [
		Math.round(a * 1e4) ? U_(Math.atan2(r, n) * H_) : NaN,
		a,
		t,
		i
	];
}
function Z_([e, t, n, r]) {
	return e = isNaN(e) ? 0 : e * V_, q_([
		n,
		Math.cos(e) * t,
		Math.sin(e) * t,
		r
	]);
}
function Q_([e, t, n, r]) {
	e = U_(e), t /= 100, n /= 100;
	function i(r) {
		let i = (r + e / 30) % 12, a = t * Math.min(n, 1 - n);
		return n - a * Math.max(-1, Math.min(i - 3, 9 - i, 1));
	}
	return [
		i(0),
		i(8),
		i(4),
		r
	];
}
var $_ = Object.hasOwn || function(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
};
function ev(e, t) {
	return $_(e, t) ? e[t] : void 0;
}
function tv(e) {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t = ev(ov, e);
	if (t) {
		let [e, n, r] = t;
		return [
			e / 255,
			n / 255,
			r / 255,
			1
		];
	}
	if (e.startsWith("#") && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e)) {
		let t = e.length < 6 ? 1 : 2, n = 1;
		return [
			nv(e.slice(n, n += t)),
			nv(e.slice(n, n += t)),
			nv(e.slice(n, n += t)),
			nv(e.slice(n, n + t) || "ff")
		];
	}
	if (e.startsWith("rgb")) {
		let t = e.match(/^rgba?\(\s*([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
		if (t) {
			let [e, n, r, i, a, o, s, c, l, u, d, f] = t, p = [
				i || " ",
				s || " ",
				u
			].join("");
			if (p === "  " || p === "  /" || p === ",," || p === ",,,") {
				let e = [
					r,
					o,
					l
				].join(""), t = e === "%%%" ? 100 : e === "" ? 255 : 0;
				if (t) {
					let e = [
						iv(+n / t, 0, 1),
						iv(+a / t, 0, 1),
						iv(+c / t, 0, 1),
						d ? rv(+d, f) : 1
					];
					if (av(e)) return e;
				}
			}
			return;
		}
	}
	let n = e.match(/^hsla?\(\s*([\de.+-]+)(?:deg)?(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
	if (n) {
		let [e, t, r, i, a, o, s, c, l] = n, u = [
			r || " ",
			a || " ",
			s
		].join("");
		if (u === "  " || u === "  /" || u === ",," || u === ",,,") {
			let e = [
				+t,
				iv(+i, 0, 100),
				iv(+o, 0, 100),
				c ? rv(+c, l) : 1
			];
			if (av(e)) return Q_(e);
		}
	}
}
function nv(e) {
	return parseInt(e.padEnd(2, e), 16) / 255;
}
function rv(e, t) {
	return iv(t ? e / 100 : e, 0, 1);
}
function iv(e, t, n) {
	return Math.min(Math.max(t, e), n);
}
function av(e) {
	return !e.some(Number.isNaN);
}
var ov = {
	aliceblue: [
		240,
		248,
		255
	],
	antiquewhite: [
		250,
		235,
		215
	],
	aqua: [
		0,
		255,
		255
	],
	aquamarine: [
		127,
		255,
		212
	],
	azure: [
		240,
		255,
		255
	],
	beige: [
		245,
		245,
		220
	],
	bisque: [
		255,
		228,
		196
	],
	black: [
		0,
		0,
		0
	],
	blanchedalmond: [
		255,
		235,
		205
	],
	blue: [
		0,
		0,
		255
	],
	blueviolet: [
		138,
		43,
		226
	],
	brown: [
		165,
		42,
		42
	],
	burlywood: [
		222,
		184,
		135
	],
	cadetblue: [
		95,
		158,
		160
	],
	chartreuse: [
		127,
		255,
		0
	],
	chocolate: [
		210,
		105,
		30
	],
	coral: [
		255,
		127,
		80
	],
	cornflowerblue: [
		100,
		149,
		237
	],
	cornsilk: [
		255,
		248,
		220
	],
	crimson: [
		220,
		20,
		60
	],
	cyan: [
		0,
		255,
		255
	],
	darkblue: [
		0,
		0,
		139
	],
	darkcyan: [
		0,
		139,
		139
	],
	darkgoldenrod: [
		184,
		134,
		11
	],
	darkgray: [
		169,
		169,
		169
	],
	darkgreen: [
		0,
		100,
		0
	],
	darkgrey: [
		169,
		169,
		169
	],
	darkkhaki: [
		189,
		183,
		107
	],
	darkmagenta: [
		139,
		0,
		139
	],
	darkolivegreen: [
		85,
		107,
		47
	],
	darkorange: [
		255,
		140,
		0
	],
	darkorchid: [
		153,
		50,
		204
	],
	darkred: [
		139,
		0,
		0
	],
	darksalmon: [
		233,
		150,
		122
	],
	darkseagreen: [
		143,
		188,
		143
	],
	darkslateblue: [
		72,
		61,
		139
	],
	darkslategray: [
		47,
		79,
		79
	],
	darkslategrey: [
		47,
		79,
		79
	],
	darkturquoise: [
		0,
		206,
		209
	],
	darkviolet: [
		148,
		0,
		211
	],
	deeppink: [
		255,
		20,
		147
	],
	deepskyblue: [
		0,
		191,
		255
	],
	dimgray: [
		105,
		105,
		105
	],
	dimgrey: [
		105,
		105,
		105
	],
	dodgerblue: [
		30,
		144,
		255
	],
	firebrick: [
		178,
		34,
		34
	],
	floralwhite: [
		255,
		250,
		240
	],
	forestgreen: [
		34,
		139,
		34
	],
	fuchsia: [
		255,
		0,
		255
	],
	gainsboro: [
		220,
		220,
		220
	],
	ghostwhite: [
		248,
		248,
		255
	],
	gold: [
		255,
		215,
		0
	],
	goldenrod: [
		218,
		165,
		32
	],
	gray: [
		128,
		128,
		128
	],
	green: [
		0,
		128,
		0
	],
	greenyellow: [
		173,
		255,
		47
	],
	grey: [
		128,
		128,
		128
	],
	honeydew: [
		240,
		255,
		240
	],
	hotpink: [
		255,
		105,
		180
	],
	indianred: [
		205,
		92,
		92
	],
	indigo: [
		75,
		0,
		130
	],
	ivory: [
		255,
		255,
		240
	],
	khaki: [
		240,
		230,
		140
	],
	lavender: [
		230,
		230,
		250
	],
	lavenderblush: [
		255,
		240,
		245
	],
	lawngreen: [
		124,
		252,
		0
	],
	lemonchiffon: [
		255,
		250,
		205
	],
	lightblue: [
		173,
		216,
		230
	],
	lightcoral: [
		240,
		128,
		128
	],
	lightcyan: [
		224,
		255,
		255
	],
	lightgoldenrodyellow: [
		250,
		250,
		210
	],
	lightgray: [
		211,
		211,
		211
	],
	lightgreen: [
		144,
		238,
		144
	],
	lightgrey: [
		211,
		211,
		211
	],
	lightpink: [
		255,
		182,
		193
	],
	lightsalmon: [
		255,
		160,
		122
	],
	lightseagreen: [
		32,
		178,
		170
	],
	lightskyblue: [
		135,
		206,
		250
	],
	lightslategray: [
		119,
		136,
		153
	],
	lightslategrey: [
		119,
		136,
		153
	],
	lightsteelblue: [
		176,
		196,
		222
	],
	lightyellow: [
		255,
		255,
		224
	],
	lime: [
		0,
		255,
		0
	],
	limegreen: [
		50,
		205,
		50
	],
	linen: [
		250,
		240,
		230
	],
	magenta: [
		255,
		0,
		255
	],
	maroon: [
		128,
		0,
		0
	],
	mediumaquamarine: [
		102,
		205,
		170
	],
	mediumblue: [
		0,
		0,
		205
	],
	mediumorchid: [
		186,
		85,
		211
	],
	mediumpurple: [
		147,
		112,
		219
	],
	mediumseagreen: [
		60,
		179,
		113
	],
	mediumslateblue: [
		123,
		104,
		238
	],
	mediumspringgreen: [
		0,
		250,
		154
	],
	mediumturquoise: [
		72,
		209,
		204
	],
	mediumvioletred: [
		199,
		21,
		133
	],
	midnightblue: [
		25,
		25,
		112
	],
	mintcream: [
		245,
		255,
		250
	],
	mistyrose: [
		255,
		228,
		225
	],
	moccasin: [
		255,
		228,
		181
	],
	navajowhite: [
		255,
		222,
		173
	],
	navy: [
		0,
		0,
		128
	],
	oldlace: [
		253,
		245,
		230
	],
	olive: [
		128,
		128,
		0
	],
	olivedrab: [
		107,
		142,
		35
	],
	orange: [
		255,
		165,
		0
	],
	orangered: [
		255,
		69,
		0
	],
	orchid: [
		218,
		112,
		214
	],
	palegoldenrod: [
		238,
		232,
		170
	],
	palegreen: [
		152,
		251,
		152
	],
	paleturquoise: [
		175,
		238,
		238
	],
	palevioletred: [
		219,
		112,
		147
	],
	papayawhip: [
		255,
		239,
		213
	],
	peachpuff: [
		255,
		218,
		185
	],
	peru: [
		205,
		133,
		63
	],
	pink: [
		255,
		192,
		203
	],
	plum: [
		221,
		160,
		221
	],
	powderblue: [
		176,
		224,
		230
	],
	purple: [
		128,
		0,
		128
	],
	rebeccapurple: [
		102,
		51,
		153
	],
	red: [
		255,
		0,
		0
	],
	rosybrown: [
		188,
		143,
		143
	],
	royalblue: [
		65,
		105,
		225
	],
	saddlebrown: [
		139,
		69,
		19
	],
	salmon: [
		250,
		128,
		114
	],
	sandybrown: [
		244,
		164,
		96
	],
	seagreen: [
		46,
		139,
		87
	],
	seashell: [
		255,
		245,
		238
	],
	sienna: [
		160,
		82,
		45
	],
	silver: [
		192,
		192,
		192
	],
	skyblue: [
		135,
		206,
		235
	],
	slateblue: [
		106,
		90,
		205
	],
	slategray: [
		112,
		128,
		144
	],
	slategrey: [
		112,
		128,
		144
	],
	snow: [
		255,
		250,
		250
	],
	springgreen: [
		0,
		255,
		127
	],
	steelblue: [
		70,
		130,
		180
	],
	tan: [
		210,
		180,
		140
	],
	teal: [
		0,
		128,
		128
	],
	thistle: [
		216,
		191,
		216
	],
	tomato: [
		255,
		99,
		71
	],
	turquoise: [
		64,
		224,
		208
	],
	violet: [
		238,
		130,
		238
	],
	wheat: [
		245,
		222,
		179
	],
	white: [
		255,
		255,
		255
	],
	whitesmoke: [
		245,
		245,
		245
	],
	yellow: [
		255,
		255,
		0
	],
	yellowgreen: [
		154,
		205,
		50
	]
};
function sv(e, t, n) {
	return e + n * (t - e);
}
function cv(e, t, n) {
	return e.map((e, r) => sv(e, t[r], n));
}
function lv(e) {
	return e === "rgb" || e === "hcl" || e === "lab";
}
var uv = class e {
	constructor(e, t, n, r = 1, i = !0) {
		this.r = e, this.g = t, this.b = n, this.a = r, i || (this.r *= r, this.g *= r, this.b *= r, r || this.overwriteGetter("rgb", [
			e,
			t,
			n,
			r
		]));
	}
	static {
		this.black = new e(0, 0, 0, 1);
	}
	static {
		this.white = new e(1, 1, 1, 1);
	}
	static {
		this.transparent = new e(0, 0, 0, 0);
	}
	static {
		this.red = new e(1, 0, 0, 1);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t != "string") return;
		let n = tv(t);
		if (n) return new e(...n, !1);
	}
	get rgb() {
		let { r: e, g: t, b: n, a: r } = this, i = r || Infinity;
		return this.overwriteGetter("rgb", [
			e / i,
			t / i,
			n / i,
			r
		]);
	}
	get hcl() {
		return this.overwriteGetter("hcl", X_(this.rgb));
	}
	get lab() {
		return this.overwriteGetter("lab", W_(this.rgb));
	}
	overwriteGetter(e, t) {
		return Object.defineProperty(this, e, { value: t }), t;
	}
	toString() {
		let [e, t, n, r] = this.rgb;
		return `rgba(${[
			e,
			t,
			n
		].map((e) => Math.round(e * 255)).join(",")},${r})`;
	}
	static interpolate(t, n, r, i = "rgb") {
		switch (i) {
			case "rgb": {
				let [i, a, o, s] = cv(t.rgb, n.rgb, r);
				return new e(i, a, o, s, !1);
			}
			case "hcl": {
				let [i, a, o, s] = t.hcl, [c, l, u, d] = n.hcl, f, p;
				if (!isNaN(i) && !isNaN(c)) {
					let e = c - i;
					c > i && e > 180 ? e -= 360 : c < i && i - c > 180 && (e += 360), f = i + r * e;
				} else isNaN(i) ? isNaN(c) ? f = NaN : (f = c, (o === 1 || o === 0) && (p = l)) : (f = i, (u === 1 || u === 0) && (p = a));
				let [m, h, g, _] = Z_([
					f,
					p ?? sv(a, l, r),
					sv(o, u, r),
					sv(s, d, r)
				]);
				return new e(m, h, g, _, !1);
			}
			case "lab": {
				let [i, a, o, s] = q_(cv(t.lab, n.lab, r));
				return new e(i, a, o, s, !1);
			}
		}
	}
}, dv = [
	"bottom",
	"center",
	"top"
], fv = class {
	constructor(e, t, n, r, i, a) {
		this.text = e, this.image = t, this.scale = n, this.fontStack = r, this.textColor = i, this.verticalAlign = a;
	}
}, pv = class e {
	constructor(e) {
		this.sections = e;
	}
	static fromString(t) {
		return new e([new fv(t, null, null, null, null, null)]);
	}
	isEmpty() {
		return this.sections.length === 0 || !this.sections.some((e) => e.text.length !== 0 || e.image && e.image.name.length !== 0);
	}
	static factory(t) {
		return t instanceof e ? t : e.fromString(t);
	}
	toString() {
		return this.sections.length === 0 ? "" : this.sections.map((e) => e.text).join("");
	}
}, mv = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([
			t,
			t,
			t,
			t
		]);
		if (Array.isArray(t) && !(t.length < 1 || t.length > 4)) {
			for (let e of t) if (typeof e != "number") return;
			switch (t.length) {
				case 1:
					t = [
						t[0],
						t[0],
						t[0],
						t[0]
					];
					break;
				case 2:
					t = [
						t[0],
						t[1],
						t[0],
						t[1]
					];
					break;
				case 3: t = [
					t[0],
					t[1],
					t[2],
					t[1]
				];
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(cv(t.values, n.values, r));
	}
}, hv = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "number") return new e([t]);
		if (Array.isArray(t)) {
			for (let e of t) if (typeof e != "number") return;
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r) {
		return new e(cv(t.values, n.values, r));
	}
}, gv = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (typeof t == "string") {
			let n = uv.parse(t);
			return n ? new e([n]) : void 0;
		}
		if (!Array.isArray(t)) return;
		let n = [];
		for (let e of t) {
			if (typeof e != "string") return;
			let t = uv.parse(e);
			if (!t) return;
			n.push(t);
		}
		return new e(n);
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i = "rgb") {
		let a = [];
		if (t.values.length != n.values.length) throw Error(`colorArray: Arrays have mismatched length (${t.values.length} vs. ${n.values.length}), cannot interpolate.`);
		for (let e = 0; e < t.values.length; e++) a.push(uv.interpolate(t.values[e], n.values[e], r, i));
		return new e(a);
	}
}, _v = class extends Error {
	constructor(e, t) {
		super(e), this.name = "RuntimeError", this.path = t;
	}
	toJSON() {
		return this.message;
	}
}, vv = /* @__PURE__ */ new Set([
	"center",
	"left",
	"right",
	"top",
	"bottom",
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
]), yv = class e {
	constructor(e) {
		this.values = e.slice();
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (!(!Array.isArray(t) || t.length < 1 || t.length % 2 != 0)) {
			for (let e = 0; e < t.length; e += 2) {
				let n = t[e], r = t[e + 1];
				if (typeof n != "string" || !vv.has(n) || !Array.isArray(r) || r.length !== 2 || typeof r[0] != "number" || typeof r[1] != "number") return;
			}
			return new e(t);
		}
	}
	toString() {
		return JSON.stringify(this.values);
	}
	static interpolate(t, n, r, i) {
		let a = t.values, o = n.values;
		if (a.length !== o.length) throw new _v(`Cannot interpolate values of different length. from: ${t.toString()}, to: ${n.toString()}`, i);
		let s = [];
		for (let e = 0; e < a.length; e += 2) {
			if (a[e] !== o[e]) throw new _v(`Cannot interpolate values containing mismatched anchors. from[${e}]: ${a[e]}, to[${e}]: ${o[e]}`, i);
			s.push(a[e]);
			let [t, n] = a[e + 1], [c, l] = o[e + 1];
			s.push([sv(t, c, r), sv(n, l, r)]);
		}
		return new e(s);
	}
}, bv = class e {
	constructor(e) {
		this.name = e.name, this.available = e.available;
	}
	toString() {
		return this.name;
	}
	static fromString(t) {
		return t ? new e({
			name: t,
			available: !1
		}) : null;
	}
}, xv = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.transition = n;
	}
	toString() {
		return this.from === this.to && this.transition === 1 ? this.from : JSON.stringify([
			this.from,
			this.to,
			this.transition
		]);
	}
	static interpolate(t, n, r) {
		return new e(t, n, r);
	}
	static parse(t) {
		if (t instanceof e) return t;
		if (Array.isArray(t) && t.length === 3 && typeof t[0] == "string" && typeof t[1] == "string" && typeof t[2] == "number") return new e(t[0], t[1], t[2]);
		if (typeof t == "object" && typeof t.from == "string" && typeof t.to == "string" && typeof t.transition == "number") return new e(t.from, t.to, t.transition);
		if (typeof t == "string") return new e(t, t, 1);
	}
}, Sv = class {
	constructor(e, t, n) {
		this.sensitivity = e ? t ? "variant" : "case" : t ? "accent" : "base", this.locale = n, this.collator = new Intl.Collator(this.locale ? this.locale : [], {
			sensitivity: this.sensitivity,
			usage: "search"
		});
	}
	compare(e, t) {
		return this.collator.compare(e, t);
	}
	resolvedLocale() {
		return new Intl.Collator(this.locale ? this.locale : []).resolvedOptions().locale;
	}
};
function Cv(e, t, n, r) {
	return typeof e == "number" && e >= 0 && e <= 255 && typeof t == "number" && t >= 0 && t <= 255 && typeof n == "number" && n >= 0 && n <= 255 ? r === void 0 || typeof r == "number" && r >= 0 && r <= 1 ? null : `Invalid rgba value [${[
		e,
		t,
		n,
		r
	].join(", ")}]: 'a' must be between 0 and 1.` : `Invalid rgba value [${(typeof r == "number" ? [
		e,
		t,
		n,
		r
	] : [
		e,
		t,
		n
	]).join(", ")}]: 'r', 'g', and 'b' must be between 0 and 255.`;
}
function wv(e) {
	if (e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e instanceof xv || e instanceof uv || e instanceof Sv || e instanceof pv || e instanceof mv || e instanceof hv || e instanceof gv || e instanceof yv || e instanceof bv) return !0;
	if (Array.isArray(e)) {
		for (let t of e) if (!wv(t)) return !1;
		return !0;
	}
	if (typeof e == "object") {
		for (let t in e) if (!wv(e[t])) return !1;
		return !0;
	}
	return !1;
}
function Tv(e) {
	if (e === null) return h_;
	if (typeof e == "string") return Z;
	if (typeof e == "boolean") return Q;
	if (typeof e == "number") return X;
	if (e instanceof uv) return g_;
	if (e instanceof xv) return __;
	if (e instanceof Sv) return b_;
	if (e instanceof pv) return x_;
	if (e instanceof mv) return S_;
	if (e instanceof hv) return w_;
	if (e instanceof gv) return C_;
	if (e instanceof yv) return E_;
	if (e instanceof bv) return T_;
	if (Array.isArray(e)) {
		let t = e.length, n;
		for (let t of e) {
			let e = Tv(t);
			if (!n) n = e;
			else if (n === e) continue;
			else {
				n = $;
				break;
			}
		}
		return D_(n || $, t);
	}
	return v_;
}
function Ev(e) {
	let t = typeof e;
	return e === null ? "" : t === "string" || t === "number" || t === "boolean" ? String(e) : e instanceof uv || e instanceof xv || e instanceof pv || e instanceof mv || e instanceof hv || e instanceof gv || e instanceof yv || e instanceof bv ? e.toString() : JSON.stringify(e);
}
var Dv = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'literal' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!wv(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = Tv(r), a = n.expectedType;
		return i.kind === "array" && i.N === 0 && a && a.kind === "array" && (typeof a.N != "number" || a.N === 0) && (i = a), new e(i, r);
	}
	evaluate() {
		return this.value;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, Ov = [
	"Unknown",
	"Point",
	"LineString",
	"Polygon"
], kv = class {
	constructor() {
		this.globals = null, this.feature = null, this.featureState = null, this.formattedSection = null, this._parseColorCache = /* @__PURE__ */ new Map(), this.availableImages = null, this.canonical = null;
	}
	id() {
		return this.feature && "id" in this.feature ? this.feature.id : null;
	}
	geometryType() {
		return this.feature ? typeof this.feature.type == "number" ? Ov[this.feature.type] : this.feature.type : null;
	}
	geometry() {
		return this.feature && "geometry" in this.feature ? this.feature.geometry : null;
	}
	canonicalID() {
		return this.canonical;
	}
	properties() {
		return this.feature && this.feature.properties || {};
	}
	parseColor(e) {
		let t = this._parseColorCache.get(e);
		return t || (t = uv.parse(e), this._parseColorCache.set(e, t)), t;
	}
};
function Av(e, t, n) {
	let r = e.length - 1, i = 0, a = r, o = 0, s, c;
	for (; i <= a;) if (o = Math.floor((i + a) / 2), s = e[o], c = e[o + 1], s <= t) {
		if (o === r || t < c) return o;
		i = o + 1;
	} else if (s > t) a = o - 1;
	else throw new _v("Input is not a number.", n);
	return 0;
}
var jv = class e {
	constructor(e, t, n, r) {
		this.type = e, this.input = t, this.key = r, this.labels = [], this.outputs = [];
		for (let [e, t] of n) this.labels.push(e), this.outputs.push(t);
	}
	static parse(t, n) {
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		let r = n.parse(t[1], 1, X);
		if (!r) return null;
		let i = [], a = null;
		n.expectedType && n.expectedType.kind !== "value" && (a = n.expectedType);
		for (let e = 1; e < t.length; e += 2) {
			let r = e === 1 ? -Infinity : t[e], o = t[e + 1], s = e, c = e + 1;
			if (typeof r != "number") return n.error("Input/output pairs for \"step\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", s);
			if (i.length && i[i.length - 1][0] >= r) return n.error("Input/output pairs for \"step\" expressions must be arranged with input values in strictly ascending order.", s);
			let l = n.parse(o, c, a);
			if (!l) return null;
			a ||= l.type, i.push([r, l]);
		}
		return new e(a, r, i, n.key);
	}
	evaluate(e) {
		let t = this.labels, n = this.outputs;
		if (t.length === 1) return n[0].evaluate(e);
		let r = this.input.evaluate(e);
		if (r <= t[0]) return n[0].evaluate(e);
		let i = t.length;
		return r >= t[i - 1] ? n[i - 1].evaluate(e) : n[Av(t, r, this.key)].evaluate(e);
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
function Mv(e, t, n, r) {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c;
	return function(e, t = 1e-6) {
		if (e <= 0) return 0;
		if (e >= 1) return 1;
		let n = e;
		for (let r = 0; r < 8; r++) {
			let r = ((o * n + a) * n + i) * n - e;
			if (Math.abs(r) < t) return ((l * n + c) * n + s) * n;
			let u = (3 * o * n + 2 * a) * n + i;
			if (Math.abs(u) < 1e-6) break;
			n -= r / u;
		}
		let r = 0, u = 1;
		n = e;
		for (let s = 0; s < 20; s++) {
			let s = ((o * n + a) * n + i) * n;
			if (Math.abs(s - e) < t) break;
			e > s ? r = n : u = n, n = (r + u) * .5;
		}
		return ((l * n + c) * n + s) * n;
	};
}
var Nv = class e {
	constructor(e, t, n, r, i, a) {
		this.type = e, this.operator = t, this.interpolation = n, this.input = r, this.key = a, this.labels = [], this.outputs = [];
		for (let [e, t] of i) this.labels.push(e), this.outputs.push(t);
	}
	static interpolationFactor(e, t, n, r) {
		let i = 0;
		if (e.name === "exponential") i = Pv(t, e.base, n, r);
		else if (e.name === "linear") i = Pv(t, 1, n, r);
		else if (e.name === "cubic-bezier") {
			let a = e.controlPoints;
			i = Mv(a[0], a[1], a[2], a[3])(Pv(t, 1, n, r));
		}
		return i;
	}
	static parse(t, n) {
		let [r, i, a, ...o] = t;
		if (!Array.isArray(i) || i.length === 0) return n.error("Expected an interpolation type expression.", 1);
		if (i[0] === "linear") i = { name: "linear" };
		else if (i[0] === "exponential") {
			let e = i[1];
			if (typeof e != "number") return n.error("Exponential interpolation requires a numeric base.", 1, 1);
			i = {
				name: "exponential",
				base: e
			};
		} else if (i[0] === "cubic-bezier") {
			let e = i.slice(1);
			if (e.length !== 4 || e.some((e) => typeof e != "number" || e < 0 || e > 1)) return n.error("Cubic bezier interpolation requires four numeric arguments with values between 0 and 1.", 1);
			i = {
				name: "cubic-bezier",
				controlPoints: e
			};
		} else return n.error(`Unknown interpolation type ${String(i[0])}`, 1, 0);
		if (t.length - 1 < 4) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if ((t.length - 1) % 2 != 0) return n.error("Expected an even number of arguments.");
		if (a = n.parse(a, 2, X), !a) return null;
		let s = [], c = null;
		(r === "interpolate-hcl" || r === "interpolate-lab") && n.expectedType != C_ ? c = g_ : n.expectedType && n.expectedType.kind !== "value" && (c = n.expectedType);
		for (let e = 0; e < o.length; e += 2) {
			let t = o[e], r = o[e + 1], i = e + 3, a = e + 4;
			if (typeof t != "number") return n.error("Input/output pairs for \"interpolate\" expressions must be defined using literal numeric values (not computed expressions) for the input values.", i);
			if (s.length && s[s.length - 1][0] >= t) return n.error("Input/output pairs for \"interpolate\" expressions must be arranged with input values in strictly ascending order.", i);
			let l = n.parse(r, a, c);
			if (!l) return null;
			c ||= l.type, s.push([t, l]);
		}
		return !N_(c, X) && !N_(c, __) && !N_(c, g_) && !N_(c, S_) && !N_(c, w_) && !N_(c, C_) && !N_(c, E_) && !N_(c, D_(X)) ? n.error(`Type ${O_(c)} is not interpolatable.`) : new e(c, r, i, a, s, n.key);
	}
	evaluate(t) {
		let n = this.labels, r = this.outputs;
		if (n.length === 1) return r[0].evaluate(t);
		let i = this.input.evaluate(t);
		if (i <= n[0]) return r[0].evaluate(t);
		let a = n.length;
		if (i >= n[a - 1]) return r[a - 1].evaluate(t);
		let o = Av(n, i, this.key), s = n[o], c = n[o + 1], l = e.interpolationFactor(this.interpolation, i, s, c), u = r[o].evaluate(t), d = r[o + 1].evaluate(t);
		switch (this.operator) {
			case "interpolate": switch (this.type.kind) {
				case "number": return sv(u, d, l);
				case "color": return uv.interpolate(u, d, l);
				case "padding": return mv.interpolate(u, d, l);
				case "colorArray": return gv.interpolate(u, d, l);
				case "numberArray": return hv.interpolate(u, d, l);
				case "variableAnchorOffsetCollection": return yv.interpolate(u, d, l, this.key);
				case "array": return cv(u, d, l);
				case "projectionDefinition": return xv.interpolate(u, d, l);
			}
			case "interpolate-hcl": switch (this.type.kind) {
				case "color": return uv.interpolate(u, d, l, "hcl");
				case "colorArray": return gv.interpolate(u, d, l, "hcl");
			}
			case "interpolate-lab": switch (this.type.kind) {
				case "color": return uv.interpolate(u, d, l, "lab");
				case "colorArray": return gv.interpolate(u, d, l, "lab");
			}
		}
	}
	eachChild(e) {
		e(this.input);
		for (let t of this.outputs) e(t);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined());
	}
};
function Pv(e, t, n, r) {
	let i = r - n, a = e - n;
	return i === 0 ? 0 : t === 1 ? a / i : (t ** +a - 1) / (t ** +i - 1);
}
var Fv = {
	color: uv.interpolate,
	number: sv,
	padding: mv.interpolate,
	numberArray: hv.interpolate,
	colorArray: gv.interpolate,
	variableAnchorOffsetCollection: yv.interpolate,
	array: cv
}, Iv = class e {
	constructor(e) {
		this.type = x_, this.sections = e;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[1];
		if (!Array.isArray(r) && typeof r == "object") return n.error("First argument must be an image or text section.");
		let i = [], a = !1;
		for (let e = 1; e <= t.length - 1; ++e) {
			let r = t[e];
			if (a && typeof r == "object" && !Array.isArray(r)) {
				a = !1;
				let e = null;
				if (r["font-scale"] && (e = n.parse(r["font-scale"], 1, X), !e)) return null;
				let t = null;
				if (r["text-font"] && (t = n.parse(r["text-font"], 1, D_(Z)), !t)) return null;
				let o = null;
				if (r["text-color"] && (o = n.parse(r["text-color"], 1, g_), !o)) return null;
				let s = null;
				if (r["vertical-align"]) {
					if (typeof r["vertical-align"] == "string" && !dv.includes(r["vertical-align"])) return n.error(`'vertical-align' must be one of: 'bottom', 'center', 'top' but found '${r["vertical-align"]}' instead.`);
					if (s = n.parse(r["vertical-align"], 1, Z), !s) return null;
				}
				let c = i[i.length - 1];
				c.scale = e, c.font = t, c.textColor = o, c.verticalAlign = s;
			} else {
				let r = n.parse(t[e], 1, $);
				if (!r) return null;
				let o = r.type.kind;
				if (o !== "string" && o !== "value" && o !== "null" && o !== "resolvedImage") return n.error("Formatted text type must be 'string', 'value', 'image' or 'null'.");
				a = !0, i.push({
					content: r,
					scale: null,
					font: null,
					textColor: null,
					verticalAlign: null
				});
			}
		}
		return new e(i);
	}
	evaluate(e) {
		return new pv(this.sections.map((t) => {
			let n = t.content.evaluate(e);
			return Tv(n) === T_ ? new fv("", n, null, null, null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null) : new fv(Ev(n), null, t.scale ? t.scale.evaluate(e) : null, t.font ? t.font.evaluate(e).join(",") : null, t.textColor ? t.textColor.evaluate(e) : null, t.verticalAlign ? t.verticalAlign.evaluate(e) : null);
		}));
	}
	eachChild(e) {
		for (let t of this.sections) e(t.content), t.scale && e(t.scale), t.font && e(t.font), t.textColor && e(t.textColor), t.verticalAlign && e(t.verticalAlign);
	}
	outputDefined() {
		return !1;
	}
};
function Lv(e, t, n = 0, r = e.length - 1, i = zv) {
	for (; r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
			Lv(e, t, Math.max(n, Math.floor(t - o * c / a + l)), Math.min(r, Math.floor(t + (a - o) * c / a + l)), i);
		}
		let a = e[t], o = n, s = r;
		for (Rv(e, n, t), i(e[r], a) > 0 && Rv(e, n, r); o < s;) {
			for (Rv(e, o, s), o++, s--; i(e[o], a) < 0;) o++;
			for (; i(e[s], a) > 0;) s--;
		}
		i(e[n], a) === 0 ? Rv(e, n, s) : (s++, Rv(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
}
function Rv(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
function zv(e, t) {
	return e < t ? -1 : +(e > t);
}
function Bv(e, t) {
	if (e.length <= 1) return [e];
	let n = [], r, i;
	for (let t of e) {
		let e = Hv(t);
		e !== 0 && (t.area = Math.abs(e), i === void 0 && (i = e < 0), i === e < 0 ? (r && n.push(r), r = [t]) : r.push(t));
	}
	if (r && n.push(r), t > 1) for (let e = 0; e < n.length; e++) n[e].length <= t || (Lv(n[e], t, 1, n[e].length - 1, Vv), n[e] = n[e].slice(0, t));
	return n;
}
function Vv(e, t) {
	return t.area - e.area;
}
function Hv(e) {
	let t = 0;
	for (let n = 0, r = e.length, i = r - 1, a, o; n < r; i = n++) a = e[n], o = e[i], t += (o.x - a.x) * (a.y + o.y);
	return t;
}
var Uv = {
	string: Z,
	number: X,
	boolean: Q,
	object: v_
}, Wv = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = 1, i, a = t[0];
		if (a === "array") {
			let e;
			if (t.length > 2) {
				let i = t[1];
				if (typeof i != "string" || !(i in Uv) || i === "object") return n.error("The item type argument of \"array\" must be one of string, number, boolean", 1);
				e = Uv[i], r++;
			} else e = $;
			let a;
			if (t.length > 3) {
				if (t[2] !== null && (typeof t[2] != "number" || t[2] < 0 || t[2] !== Math.floor(t[2]))) return n.error("The length argument to \"array\" must be a positive integer literal", 2);
				a = t[2], r++;
			}
			i = D_(e, a);
		} else {
			if (!Uv[a]) throw Error(`Types doesn't contain name = ${a}`);
			i = Uv[a];
		}
		let o = [];
		for (; r < t.length; r++) {
			let e = n.parse(t[r], r, $);
			if (!e) return null;
			o.push(e);
		}
		return new e(i, o, n.key);
	}
	evaluate(e) {
		for (let t = 0; t < this.args.length; t++) {
			let n = this.args[t].evaluate(e);
			if (!A_(this.type, Tv(n))) return n;
			if (t === this.args.length - 1) throw new _v(`Expected value to be of type ${O_(this.type)}, but found ${O_(Tv(n))} instead.`, this.key);
		}
		throw Error();
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, Gv = {
	"to-boolean": Q,
	"to-color": g_,
	"to-number": X,
	"to-string": Z
}, Kv = class e {
	constructor(e, t, n) {
		this.type = e, this.args = t, this.key = n;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = t[0];
		if (!Gv[r]) throw Error(`Can't parse ${r} as it is not part of the known types`);
		if ((r === "to-boolean" || r === "to-string") && t.length !== 2) return n.error("Expected one argument.");
		let i = Gv[r], a = [];
		for (let e = 1; e < t.length; e++) {
			let r = n.parse(t[e], e, $);
			if (!r) return null;
			a.push(r);
		}
		return new e(i, a, n.key);
	}
	evaluate(e) {
		switch (this.type.kind) {
			case "boolean": return !!this.args[0].evaluate(e);
			case "color": {
				let t, n;
				for (let r of this.args) {
					if (t = r.evaluate(e), n = null, t instanceof uv) return t;
					if (typeof t == "string") {
						let n = e.parseColor(t);
						if (n) return n;
					} else if (Array.isArray(t) && (n = t.length < 3 || t.length > 4 ? `Invalid rgba value ${JSON.stringify(t)}: expected an array containing either three or four numeric values.` : Cv(t[0], t[1], t[2], t[3]), !n)) return new uv(t[0] / 255, t[1] / 255, t[2] / 255, t[3]);
				}
				throw new _v(n || `Could not parse color from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "padding": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = mv.parse(t);
					if (r) return r;
				}
				throw new _v(`Could not parse padding from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "numberArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = hv.parse(t);
					if (r) return r;
				}
				throw new _v(`Could not parse numberArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "colorArray": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = gv.parse(t);
					if (r) return r;
				}
				throw new _v(`Could not parse colorArray from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "variableAnchorOffsetCollection": {
				let t;
				for (let n of this.args) {
					t = n.evaluate(e);
					let r = yv.parse(t);
					if (r) return r;
				}
				throw new _v(`Could not parse variableAnchorOffsetCollection from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			case "number": {
				let t = null;
				for (let n of this.args) {
					if (t = n.evaluate(e), t === null) return 0;
					let r = Number(t);
					if (!isNaN(r)) return r;
				}
				throw new _v(`Could not convert ${JSON.stringify(t)} to number.`, this.key);
			}
			case "formatted": return pv.fromString(Ev(this.args[0].evaluate(e)));
			case "resolvedImage": return bv.fromString(Ev(this.args[0].evaluate(e)));
			case "projectionDefinition": {
				let t = this.args[0].evaluate(e);
				if (xv.parse(t)) return t;
				throw new _v(`Could not parse projectionDefinition from value '${typeof t == "string" ? t : JSON.stringify(t)}'`, this.key);
			}
			default: return Ev(this.args[0].evaluate(e));
		}
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
}, qv = class e {
	constructor(e, t) {
		this.type = t.type, this.bindings = [].concat(e), this.result = t;
	}
	evaluate(e) {
		return this.result.evaluate(e);
	}
	eachChild(e) {
		for (let t of this.bindings) e(t[1]);
		e(this.result);
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found ${t.length - 1} instead.`);
		let r = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let i = t[e];
			if (typeof i != "string") return n.error(`Expected string, but found ${typeof i} instead.`, e);
			if (/[^a-zA-Z0-9_]/.test(i)) return n.error("Variable names must contain only alphanumeric characters or '_'.", e);
			let a = n.parse(t[e + 1], e + 1);
			if (!a) return null;
			r.push([i, a]);
		}
		let i = n.parse(t[t.length - 1], t.length - 1, n.expectedType, r);
		return i ? new e(r, i) : null;
	}
	outputDefined() {
		return this.result.outputDefined();
	}
}, Jv = class e {
	constructor(e, t) {
		this.type = t.type, this.name = e, this.boundExpression = t;
	}
	static parse(t, n) {
		if (t.length !== 2 || typeof t[1] != "string") return n.error("'var' expression requires exactly one string literal argument.");
		let r = t[1];
		return n.scope.has(r) ? new e(r, n.scope.get(r)) : n.error(`Unknown variable "${r}". Make sure "${r}" has been bound in an enclosing "let" expression before using it.`, 1);
	}
	evaluate(e) {
		return this.boundExpression.evaluate(e);
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, Yv = class e {
	constructor(e, t, n, r) {
		this.type = e, this.index = t, this.input = n, this.key = r;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, X), i = n.parse(t[2], 2, D_(n.expectedType || $));
		if (!r || !i) return null;
		let a = i.type;
		return new e(a.itemType, r, i, n.key);
	}
	evaluate(e) {
		let t = this.index.evaluate(e), n = this.input.evaluate(e);
		if (t < 0) throw new _v(`Array index out of bounds: ${t} < 0.`, this.key);
		if (t >= n.length) throw new _v(`Array index out of bounds: ${t} > ${n.length - 1}.`, this.key);
		if (t !== Math.floor(t)) throw new _v(`Array index must be an integer, but found ${t} instead.`, this.key);
		return n[t];
	}
	eachChild(e) {
		e(this.index), e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, Xv = class e {
	constructor(e, t, n) {
		this.needle = e, this.haystack = t, this.key = n, this.type = Q;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error(`Expected 2 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, $), i = n.parse(t[2], 2, $);
		return !r || !i ? null : j_(r.type, [
			Q,
			Z,
			X,
			h_,
			$
		]) ? new e(r, i, n.key) : n.error(`Expected first argument to be of type boolean, string, number or null, but found ${O_(r.type)} instead`);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!n) return !1;
		if (!M_(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new _v(`Expected first argument to be of type boolean, string, number or null, but found ${O_(Tv(t))} instead.`, this.key);
		if (!M_(n, ["string", "array"])) throw new _v(`Expected second argument to be of type array or string, but found ${O_(Tv(n))} instead.`, this.key);
		return n.indexOf(t) >= 0;
	}
	eachChild(e) {
		e(this.needle), e(this.haystack);
	}
	outputDefined() {
		return !0;
	}
}, Zv = class e {
	constructor(e, t, n, r) {
		this.needle = e, this.haystack = t, this.key = n, this.fromIndex = r, this.type = X;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, $), i = n.parse(t[2], 2, $);
		if (!r || !i) return null;
		if (!j_(r.type, [
			Q,
			Z,
			X,
			h_,
			$
		])) return n.error(`Expected first argument to be of type boolean, string, number or null, but found ${O_(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, X);
			return a ? new e(r, i, n.key, a) : null;
		}
		return new e(r, i, n.key);
	}
	evaluate(e) {
		let t = this.needle.evaluate(e), n = this.haystack.evaluate(e);
		if (!M_(t, [
			"boolean",
			"string",
			"number",
			"null"
		])) throw new _v(`Expected first argument to be of type boolean, string, number or null, but found ${O_(Tv(t))} instead.`, this.key);
		let r;
		if (this.fromIndex && (r = this.fromIndex.evaluate(e)), M_(n, ["string"])) {
			let e = n.indexOf(t, r);
			return e === -1 ? -1 : [...n.slice(0, e)].length;
		}
		if (M_(n, ["array"])) return n.indexOf(t, r);
		throw new _v(`Expected second argument to be of type array or string, but found ${O_(Tv(n))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.needle), e(this.haystack), this.fromIndex && e(this.fromIndex);
	}
	outputDefined() {
		return !1;
	}
}, Qv = class e {
	constructor(e, t, n, r, i, a) {
		this.inputType = e, this.type = t, this.input = n, this.cases = r, this.outputs = i, this.otherwise = a;
	}
	static parse(t, n) {
		if (t.length < 5) return n.error(`Expected at least 4 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 1) return n.error("Expected an even number of arguments.");
		let r, i;
		n.expectedType && n.expectedType.kind !== "value" && (i = n.expectedType);
		let a = {}, o = [];
		for (let e = 2; e < t.length - 1; e += 2) {
			let s = t[e], c = t[e + 1];
			Array.isArray(s) || (s = [s]);
			let l = n.concat(e);
			if (s.length === 0) return l.error("Expected at least one branch label.");
			for (let e of s) {
				if (typeof e != "number" && typeof e != "string") return l.error("Branch labels must be numbers or strings.");
				if (typeof e == "number" && Math.abs(e) > 2 ** 53 - 1) return l.error(`Branch labels must be integers no larger than ${2 ** 53 - 1}.`);
				if (typeof e == "number" && Math.floor(e) !== e) return l.error("Numeric branch labels must be integer values.");
				if (!r) r = Tv(e);
				else if (l.checkSubtype(r, Tv(e))) return null;
				if (a[String(e)] !== void 0) return l.error("Branch labels must be unique.");
				a[String(e)] = o.length;
			}
			let u = n.parse(c, e, i);
			if (!u) return null;
			i ||= u.type, o.push(u);
		}
		let s = n.parse(t[1], 1, $);
		if (!s) return null;
		let c = n.parse(t[t.length - 1], t.length - 1, i);
		return !c || s.type.kind !== "value" && n.concat(1).checkSubtype(r, s.type) ? null : new e(r, i, s, a, o, c);
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		return (Tv(t) === this.inputType && this.outputs[this.cases[t]] || this.otherwise).evaluate(e);
	}
	eachChild(e) {
		e(this.input), this.outputs.forEach(e), e(this.otherwise);
	}
	outputDefined() {
		return this.outputs.every((e) => e.outputDefined()) && this.otherwise.outputDefined();
	}
}, $v = class e {
	constructor(e, t, n) {
		this.type = e, this.branches = t, this.otherwise = n;
	}
	static parse(t, n) {
		if (t.length < 4) return n.error(`Expected at least 3 arguments, but found only ${t.length - 1}.`);
		if (t.length % 2 != 0) return n.error("Expected an odd number of arguments.");
		let r;
		n.expectedType && n.expectedType.kind !== "value" && (r = n.expectedType);
		let i = [];
		for (let e = 1; e < t.length - 1; e += 2) {
			let a = n.parse(t[e], e, Q);
			if (!a) return null;
			let o = n.parse(t[e + 1], e + 1, r);
			if (!o) return null;
			i.push([a, o]), r ||= o.type;
		}
		let a = n.parse(t[t.length - 1], t.length - 1, r);
		if (!a) return null;
		if (!r) throw Error("Can't infer output type");
		return new e(r, i, a);
	}
	evaluate(e) {
		for (let [t, n] of this.branches) if (t.evaluate(e)) return n.evaluate(e);
		return this.otherwise.evaluate(e);
	}
	eachChild(e) {
		for (let [t, n] of this.branches) e(t), e(n);
		e(this.otherwise);
	}
	outputDefined() {
		return this.branches.every(([e, t]) => t.outputDefined()) && this.otherwise.outputDefined();
	}
}, ey = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.input = t, this.beginIndex = n, this.key = r, this.endIndex = i;
	}
	static parse(t, n) {
		if (t.length <= 2 || t.length >= 5) return n.error(`Expected 2 or 3 arguments, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1, $), i = n.parse(t[2], 2, X);
		if (!r || !i) return null;
		if (!j_(r.type, [
			D_($),
			Z,
			$
		])) return n.error(`Expected first argument to be of type array or string, but found ${O_(r.type)} instead`);
		if (t.length === 4) {
			let a = n.parse(t[3], 3, X);
			return a ? new e(r.type, r, i, n.key, a) : null;
		}
		return new e(r.type, r, i, n.key);
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = this.beginIndex.evaluate(e), r;
		if (this.endIndex && (r = this.endIndex.evaluate(e)), M_(t, ["string"])) return [...t].slice(n, r).join("");
		if (M_(t, ["array"])) return t.slice(n, r);
		throw new _v(`Expected first argument to be of type array or string, but found ${O_(Tv(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input), e(this.beginIndex), this.endIndex && e(this.endIndex);
	}
	outputDefined() {
		return !1;
	}
}, ty = class e {
	constructor(e, t) {
		this.type = e, this.args = t;
	}
	static parse(t, n) {
		if (t.length < 2) return n.error("Expected at least one argument.");
		let r = null, i = n.expectedType;
		i && i.kind !== "value" && (r = i);
		let a = [];
		for (let e of t.slice(1)) {
			let t = n.parse(e, 1 + a.length, r, void 0, { typeAnnotation: "omit" });
			if (!t) return null;
			r ||= t.type, a.push(t);
		}
		if (!r) throw Error("No output type");
		return i && a.some((e) => A_(i, e.type)) ? new e($, a) : new e(r, a);
	}
	evaluate(e) {
		let t = null, n = 0, r;
		for (let i of this.args) if (n++, t = i.evaluate(e), t && t instanceof bv && !t.available && (r ||= t.name, t = null, n === this.args.length && (t = r)), t !== null) break;
		return t;
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return this.args.every((e) => e.outputDefined());
	}
};
function ny(e, t) {
	return e === "==" || e === "!=" ? t.kind === "boolean" || t.kind === "string" || t.kind === "number" || t.kind === "null" || t.kind === "value" : t.kind === "string" || t.kind === "number" || t.kind === "value";
}
function ry(e, t, n) {
	return t === n;
}
function iy(e, t, n) {
	return t !== n;
}
function ay(e, t, n) {
	return t < n;
}
function oy(e, t, n) {
	return t > n;
}
function sy(e, t, n) {
	return t <= n;
}
function cy(e, t, n) {
	return t >= n;
}
function ly(e, t, n, r) {
	return r.compare(t, n) === 0;
}
function uy(e, t, n, r) {
	return !ly(e, t, n, r);
}
function dy(e, t, n, r) {
	return r.compare(t, n) < 0;
}
function fy(e, t, n, r) {
	return r.compare(t, n) > 0;
}
function py(e, t, n, r) {
	return r.compare(t, n) <= 0;
}
function my(e, t, n, r) {
	return r.compare(t, n) >= 0;
}
function hy(e, t, n) {
	let r = e !== "==" && e !== "!=";
	return class i {
		constructor(e, t, n, r) {
			this.lhs = e, this.rhs = t, this.key = n, this.collator = r, this.type = Q, this.hasUntypedArgument = e.type.kind === "value" || t.type.kind === "value";
		}
		static parse(e, t) {
			if (e.length !== 3 && e.length !== 4) return t.error("Expected two or three arguments.");
			let n = e[0], a = t.parse(e[1], 1, $);
			if (!a) return null;
			if (!ny(n, a.type)) return t.concat(1).error(`"${n}" comparisons are not supported for type '${O_(a.type)}'.`);
			let o = t.parse(e[2], 2, $);
			if (!o) return null;
			if (!ny(n, o.type)) return t.concat(2).error(`"${n}" comparisons are not supported for type '${O_(o.type)}'.`);
			if (a.type.kind !== o.type.kind && a.type.kind !== "value" && o.type.kind !== "value") return t.error(`Cannot compare types '${O_(a.type)}' and '${O_(o.type)}'.`);
			r && (a.type.kind === "value" && o.type.kind !== "value" ? a = new Wv(o.type, [a], t.key) : a.type.kind !== "value" && o.type.kind === "value" && (o = new Wv(a.type, [o], t.key)));
			let s = null;
			if (e.length === 4) {
				if (a.type.kind !== "string" && o.type.kind !== "string" && a.type.kind !== "value" && o.type.kind !== "value") return t.error("Cannot use collator to compare non-string types.");
				if (s = t.parse(e[3], 3, b_), !s) return null;
			}
			return new i(a, o, t.key, s);
		}
		evaluate(i) {
			let a = this.lhs.evaluate(i), o = this.rhs.evaluate(i);
			if (r && this.hasUntypedArgument) {
				let t = Tv(a), n = Tv(o);
				if (t.kind !== n.kind || t.kind !== "string" && t.kind !== "number") throw new _v(`Expected arguments for "${e}" to be (string, string) or (number, number), but found (${t.kind}, ${n.kind}) instead.`, this.key);
			}
			if (this.collator && !r && this.hasUntypedArgument) {
				let e = Tv(a), n = Tv(o);
				if (e.kind !== "string" || n.kind !== "string") return t(i, a, o);
			}
			return this.collator ? n(i, a, o, this.collator.evaluate(i)) : t(i, a, o);
		}
		eachChild(e) {
			e(this.lhs), e(this.rhs), this.collator && e(this.collator);
		}
		outputDefined() {
			return !0;
		}
	};
}
var gy = hy("==", ry, ly), _y = hy("!=", iy, uy), vy = hy("<", ay, dy), yy = hy(">", oy, fy), by = hy("<=", sy, py), xy = hy(">=", cy, my), Sy = class e {
	constructor(e, t, n) {
		this.type = b_, this.locale = n, this.caseSensitive = e, this.diacriticSensitive = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected one argument.");
		let r = t[1];
		if (typeof r != "object" || Array.isArray(r)) return n.error("Collator options argument must be an object.");
		let i = n.parse(r["case-sensitive"] !== void 0 && r["case-sensitive"], 1, Q);
		if (!i) return null;
		let a = n.parse(r["diacritic-sensitive"] !== void 0 && r["diacritic-sensitive"], 1, Q);
		if (!a) return null;
		let o = null;
		return r.locale && (o = n.parse(r.locale, 1, Z), !o) ? null : new e(i, a, o);
	}
	evaluate(e) {
		return new Sv(this.caseSensitive.evaluate(e), this.diacriticSensitive.evaluate(e), this.locale ? this.locale.evaluate(e) : null);
	}
	eachChild(e) {
		e(this.caseSensitive), e(this.diacriticSensitive), this.locale && e(this.locale);
	}
	outputDefined() {
		return !1;
	}
}, Cy = class e {
	constructor(e, t, n, r, i, a) {
		this.type = Z, this.number = e, this.locale = t, this.currency = n, this.unit = r, this.minFractionDigits = i, this.maxFractionDigits = a;
	}
	static parse(t, n) {
		if (t.length !== 3) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, X);
		if (!r) return null;
		let i = t[2];
		if (typeof i != "object" || Array.isArray(i)) return n.error("NumberFormat options argument must be an object.");
		let a = null;
		if (i.locale && (a = n.parse(i.locale, 1, Z), !a)) return null;
		let o = null;
		if (i.currency && (o = n.parse(i.currency, 1, Z), !o)) return null;
		let s = null;
		if (i.unit && (s = n.parse(i.unit, 1, Z), !s)) return null;
		if (o && s) return n.error("NumberFormat options `currency` and `unit` are mutually exclusive");
		let c = null;
		if (i["min-fraction-digits"] && (c = n.parse(i["min-fraction-digits"], 1, X), !c)) return null;
		let l = null;
		return i["max-fraction-digits"] && (l = n.parse(i["max-fraction-digits"], 1, X), !l) ? null : new e(r, a, o, s, c, l);
	}
	evaluate(e) {
		return new Intl.NumberFormat(this.locale ? this.locale.evaluate(e) : [], {
			style: this.currency ? "currency" : this.unit ? "unit" : "decimal",
			currency: this.currency ? this.currency.evaluate(e) : void 0,
			unit: this.unit ? this.unit.evaluate(e) : void 0,
			minimumFractionDigits: this.minFractionDigits ? this.minFractionDigits.evaluate(e) : void 0,
			maximumFractionDigits: this.maxFractionDigits ? this.maxFractionDigits.evaluate(e) : void 0
		}).format(this.number.evaluate(e));
	}
	eachChild(e) {
		e(this.number), this.locale && e(this.locale), this.currency && e(this.currency), this.unit && e(this.unit), this.minFractionDigits && e(this.minFractionDigits), this.maxFractionDigits && e(this.maxFractionDigits);
	}
	outputDefined() {
		return !1;
	}
}, wy = class e {
	constructor(e) {
		this.type = T_, this.input = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error("Expected two arguments.");
		let r = n.parse(t[1], 1, Z);
		return r ? new e(r) : n.error("No image name provided.");
	}
	evaluate(e) {
		let t = this.input.evaluate(e), n = bv.fromString(t);
		return n && e.availableImages && (n.available = e.availableImages.indexOf(t) > -1), n;
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, Ty = class e {
	constructor(e, t) {
		this.input = e, this.key = t, this.type = X;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = n.parse(t[1], 1);
		return r ? r.type.kind !== "array" && r.type.kind !== "string" && r.type.kind !== "value" ? n.error(`Expected argument of type string or array, but found ${O_(r.type)} instead.`) : new e(r, n.key) : null;
	}
	evaluate(e) {
		let t = this.input.evaluate(e);
		if (typeof t == "string") return [...t].length;
		if (Array.isArray(t)) return t.length;
		throw new _v(`Expected value to be of type string or array, but found ${O_(Tv(t))} instead.`, this.key);
	}
	eachChild(e) {
		e(this.input);
	}
	outputDefined() {
		return !1;
	}
}, Ey = 8192;
function Dy(e, t) {
	let n = ky(e[0]), r = jy(e[1]), i = 2 ** t.z;
	return [Math.round(n * i * Ey), Math.round(r * i * Ey)];
}
function Oy(e, t) {
	let n = 2 ** t.z, r = (e[0] / Ey + t.x) / n, i = (e[1] / Ey + t.y) / n;
	return [Ay(r), My(i)];
}
function ky(e) {
	return (180 + e) / 360;
}
function Ay(e) {
	return e * 360 - 180;
}
function jy(e) {
	return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360;
}
function My(e) {
	return 360 / Math.PI * Math.atan(Math.exp((180 - e * 360) * Math.PI / 180)) - 90;
}
function Ny(e, t) {
	e[0] = Math.min(e[0], t[0]), e[1] = Math.min(e[1], t[1]), e[2] = Math.max(e[2], t[0]), e[3] = Math.max(e[3], t[1]);
}
function Py(e, t) {
	return !(e[0] <= t[0] || e[2] >= t[2] || e[1] <= t[1] || e[3] >= t[3]);
}
function Fy(e, t, n) {
	return t[1] > e[1] != n[1] > e[1] && e[0] < (n[0] - t[0]) * (e[1] - t[1]) / (n[1] - t[1]) + t[0];
}
function Iy(e, t, n) {
	let r = e[0] - t[0], i = e[1] - t[1], a = e[0] - n[0], o = e[1] - n[1];
	return r * o - a * i === 0 && r * a <= 0 && i * o <= 0;
}
function Ly(e, t, n, r) {
	let i = [t[0] - e[0], t[1] - e[1]];
	return Uy([r[0] - n[0], r[1] - n[1]], i) !== 0 && !!(Wy(e, t, n, r) && Wy(n, r, e, t));
}
function Ry(e, t, n) {
	for (let r of n) for (let n = 0; n < r.length - 1; ++n) if (Ly(e, t, r[n], r[n + 1])) return !0;
	return !1;
}
function zy(e, t, n = !1) {
	let r = !1;
	for (let i of t) for (let t = 0; t < i.length - 1; t++) {
		if (Iy(e, i[t], i[t + 1])) return n;
		Fy(e, i[t], i[t + 1]) && (r = !r);
	}
	return r;
}
function By(e, t) {
	for (let n of t) if (zy(e, n)) return !0;
	return !1;
}
function Vy(e, t) {
	for (let n of e) if (!zy(n, t)) return !1;
	for (let n = 0; n < e.length - 1; ++n) if (Ry(e[n], e[n + 1], t)) return !1;
	return !0;
}
function Hy(e, t) {
	for (let n of t) if (Vy(e, n)) return !0;
	return !1;
}
function Uy(e, t) {
	return e[0] * t[1] - e[1] * t[0];
}
function Wy(e, t, n, r) {
	let i = e[0] - n[0], a = e[1] - n[1], o = t[0] - n[0], s = t[1] - n[1], c = r[0] - n[0], l = r[1] - n[1], u = i * l - c * a, d = o * l - c * s;
	return u > 0 && d < 0 || u < 0 && d > 0;
}
function Gy(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = [];
		for (let r = 0; r < e[i].length; r++) {
			let o = Dy(e[i][r], n);
			Ny(t, o), a.push(o);
		}
		r.push(a);
	}
	return r;
}
function Ky(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) {
		let a = Gy(e[i], t, n);
		r.push(a);
	}
	return r;
}
function qy(e, t, n, r) {
	if (e[0] < n[0] || e[0] > n[2]) {
		let t = r * .5, i = e[0] - n[0] > t ? -r : n[0] - e[0] > t ? r : 0;
		i === 0 && (i = e[0] - n[2] > t ? -r : n[2] - e[0] > t ? r : 0), e[0] += i;
	}
	Ny(t, e);
}
function Jy(e) {
	e[0] = e[1] = Infinity, e[2] = e[3] = -Infinity;
}
function Yy(e, t, n, r) {
	let i = 2 ** r.z * Ey, a = [r.x * Ey, r.y * Ey], o = [];
	for (let r of e) for (let e of r) {
		let r = [e.x + a[0], e.y + a[1]];
		qy(r, t, n, i), o.push(r);
	}
	return o;
}
function Xy(e, t, n, r) {
	let i = 2 ** r.z * Ey, a = [r.x * Ey, r.y * Ey], o = [];
	for (let n of e) {
		let e = [];
		for (let r of n) {
			let n = [r.x + a[0], r.y + a[1]];
			Ny(t, n), e.push(n);
		}
		o.push(e);
	}
	if (t[2] - t[0] <= i / 2) {
		Jy(t);
		for (let e of o) for (let r of e) qy(r, t, n, i);
	}
	return o;
}
function Zy(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = Gy(t.coordinates, r, i), o = Yy(e.geometry(), n, r, i);
		if (!Py(n, r)) return !1;
		for (let e of o) if (!zy(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = Ky(t.coordinates, r, i), o = Yy(e.geometry(), n, r, i);
		if (!Py(n, r)) return !1;
		for (let e of o) if (!By(e, a)) return !1;
	}
	return !0;
}
function Qy(e, t) {
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], r = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	], i = e.canonicalID();
	if (t.type === "Polygon") {
		let a = Gy(t.coordinates, r, i), o = Xy(e.geometry(), n, r, i);
		if (!Py(n, r)) return !1;
		for (let e of o) if (!Vy(e, a)) return !1;
	}
	if (t.type === "MultiPolygon") {
		let a = Ky(t.coordinates, r, i), o = Xy(e.geometry(), n, r, i);
		if (!Py(n, r)) return !1;
		for (let e of o) if (!Hy(e, a)) return !1;
	}
	return !0;
}
var $y = class e {
	constructor(e, t) {
		this.type = Q, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'within' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (wv(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") {
				let t = [];
				for (let e of n.features) {
					let { type: n, coordinates: r } = e.geometry;
					n === "Polygon" && t.push(r), n === "MultiPolygon" && t.push(...r);
				}
				if (t.length) return new e(n, {
					type: "MultiPolygon",
					coordinates: t
				});
			} else if (n.type === "Feature") {
				let t = n.geometry.type;
				if (t === "Polygon" || t === "MultiPolygon") return new e(n, n.geometry);
			} else if (n.type === "Polygon" || n.type === "MultiPolygon") return new e(n, n);
		}
		return n.error("'within' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return Zy(e, this.geometries);
			if (e.geometryType() === "LineString") return Qy(e, this.geometries);
		}
		return !1;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, eb = class {
	constructor(e = [], t = (e, t) => e < t ? -1 : +(e > t)) {
		if (this.data = e, this.length = this.data.length, this.compare = t, this.length > 0) for (let e = (this.length >> 1) - 1; e >= 0; e--) this._down(e);
	}
	push(e) {
		this.data.push(e), this._up(this.length++);
	}
	pop() {
		if (this.length === 0) return;
		let e = this.data[0], t = this.data.pop();
		return --this.length > 0 && (this.data[0] = t, this._down(0)), e;
	}
	peek() {
		return this.data[0];
	}
	_up(e) {
		let { data: t, compare: n } = this, r = t[e];
		for (; e > 0;) {
			let i = e - 1 >> 1, a = t[i];
			if (n(r, a) >= 0) break;
			t[e] = a, e = i;
		}
		t[e] = r;
	}
	_down(e) {
		let { data: t, compare: n } = this, r = this.length >> 1, i = t[e];
		for (; e < r;) {
			let r = (e << 1) + 1, a = r + 1;
			if (a < this.length && n(t[a], t[r]) < 0 && (r = a), n(t[r], i) >= 0) break;
			t[e] = t[r], e = r;
		}
		t[e] = i;
	}
}, tb = 6378.137, nb = .0066943799901413165, rb = Math.PI / 180, ib = class {
	constructor(e) {
		let t = rb * tb * 1e3, n = Math.cos(e * rb), r = 1 / (1 - nb * (1 - n * n)), i = Math.sqrt(r);
		this.kx = t * i * n, this.ky = t * i * r * .9933056200098587;
	}
	distance(e, t) {
		let n = this.wrap(e[0] - t[0]) * this.kx, r = (e[1] - t[1]) * this.ky;
		return Math.sqrt(n * n + r * r);
	}
	pointOnLine(e, t) {
		let n = Infinity, r, i, a, o;
		for (let s = 0; s < e.length - 1; s++) {
			let c = e[s][0], l = e[s][1], u = this.wrap(e[s + 1][0] - c) * this.kx, d = (e[s + 1][1] - l) * this.ky, f = 0;
			(u !== 0 || d !== 0) && (f = (this.wrap(t[0] - c) * this.kx * u + (t[1] - l) * this.ky * d) / (u * u + d * d), f > 1 ? (c = e[s + 1][0], l = e[s + 1][1]) : f > 0 && (c += u / this.kx * f, l += d / this.ky * f)), u = this.wrap(t[0] - c) * this.kx, d = (t[1] - l) * this.ky;
			let p = u * u + d * d;
			p < n && (n = p, r = c, i = l, a = s, o = f);
		}
		return {
			point: [r, i],
			index: a,
			t: Math.max(0, Math.min(1, o))
		};
	}
	wrap(e) {
		for (; e < -180;) e += 360;
		for (; e > 180;) e -= 360;
		return e;
	}
}, ab = 100, ob = 50;
function sb(e, t) {
	return t[0] - e[0];
}
function cb(e) {
	return e[1] - e[0] + 1;
}
function lb(e, t) {
	return e[1] >= e[0] && e[1] < t;
}
function ub(e, t) {
	if (e[0] > e[1]) return [null, null];
	let n = cb(e);
	if (t) {
		if (n === 2) return [e, null];
		let t = Math.floor(n / 2);
		return [[e[0], e[0] + t], [e[0] + t, e[1]]];
	}
	if (n === 1) return [e, null];
	let r = Math.floor(n / 2) - 1;
	return [[e[0], e[0] + r], [e[0] + r + 1, e[1]]];
}
function db(e, t) {
	if (!lb(t, e.length)) return [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	let n = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let r = t[0]; r <= t[1]; ++r) Ny(n, e[r]);
	return n;
}
function fb(e) {
	let t = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (let n of e) for (let e of n) Ny(t, e);
	return t;
}
function pb(e) {
	return e[0] !== -Infinity && e[1] !== -Infinity && e[2] !== Infinity && e[3] !== Infinity;
}
function mb(e, t, n) {
	if (!pb(e) || !pb(t)) return NaN;
	let r = 0, i = 0;
	return e[2] < t[0] && (r = t[0] - e[2]), e[0] > t[2] && (r = e[0] - t[2]), e[1] > t[3] && (i = e[1] - t[3]), e[3] < t[1] && (i = t[1] - e[3]), n.distance([0, 0], [r, i]);
}
function hb(e, t, n) {
	let r = n.pointOnLine(t, e);
	return n.distance(e, r.point);
}
function gb(e, t, n, r, i) {
	let a = Math.min(hb(e, [n, r], i), hb(t, [n, r], i)), o = Math.min(hb(n, [e, t], i), hb(r, [e, t], i));
	return Math.min(a, o);
}
function _b(e, t, n, r, i) {
	if (!(lb(t, e.length) && lb(r, n.length))) return Infinity;
	let a = Infinity;
	for (let o = t[0]; o < t[1]; ++o) {
		let t = e[o], s = e[o + 1];
		for (let e = r[0]; e < r[1]; ++e) {
			let r = n[e], o = n[e + 1];
			if (Ly(t, s, r, o)) return 0;
			a = Math.min(a, gb(t, s, r, o, i));
		}
	}
	return a;
}
function vb(e, t, n, r, i) {
	if (!(lb(t, e.length) && lb(r, n.length))) return NaN;
	let a = Infinity;
	for (let o = t[0]; o <= t[1]; ++o) for (let t = r[0]; t <= r[1]; ++t) if (a = Math.min(a, i.distance(e[o], n[t])), a === 0) return a;
	return a;
}
function yb(e, t, n) {
	if (zy(e, t, !0)) return 0;
	let r = Infinity;
	for (let i of t) {
		let t = i[0], a = i[i.length - 1];
		if (t !== a && (r = Math.min(r, hb(e, [a, t], n)), r === 0)) return r;
		let o = n.pointOnLine(i, e);
		if (r = Math.min(r, n.distance(e, o.point)), r === 0) return r;
	}
	return r;
}
function bb(e, t, n, r) {
	if (!lb(t, e.length)) return NaN;
	for (let r = t[0]; r <= t[1]; ++r) if (zy(e[r], n, !0)) return 0;
	let i = Infinity;
	for (let a = t[0]; a < t[1]; ++a) {
		let t = e[a], o = e[a + 1];
		for (let e of n) for (let n = 0, a = e.length, s = a - 1; n < a; s = n++) {
			let a = e[s], c = e[n];
			if (Ly(t, o, a, c)) return 0;
			i = Math.min(i, gb(t, o, a, c, r));
		}
	}
	return i;
}
function xb(e, t) {
	for (let n of e) for (let e of n) if (zy(e, t, !0)) return !0;
	return !1;
}
function Sb(e, t, n, r = Infinity) {
	let i = fb(e), a = fb(t);
	if (r !== Infinity && mb(i, a, n) >= r) return r;
	if (Py(i, a)) {
		if (xb(e, t)) return 0;
	} else if (xb(t, e)) return 0;
	let o = Infinity;
	for (let r of e) for (let e = 0, i = r.length, a = i - 1; e < i; a = e++) {
		let i = r[a], s = r[e];
		for (let e of t) for (let t = 0, r = e.length, a = r - 1; t < r; a = t++) {
			let r = e[a], c = e[t];
			if (Ly(i, s, r, c)) return 0;
			o = Math.min(o, gb(i, s, r, c, n));
		}
	}
	return o;
}
function Cb(e, t, n, r, i, a) {
	if (!a) return;
	let o = mb(db(r, a), i, n);
	o < t && e.push([
		o,
		a,
		[0, 0]
	]);
}
function wb(e, t, n, r, i, a, o) {
	if (!a || !o) return;
	let s = mb(db(r, a), db(i, o), n);
	s < t && e.push([
		s,
		a,
		o
	]);
}
function Tb(e, t, n, r, i = Infinity) {
	let a = Math.min(r.distance(e[0], n[0][0]), i);
	if (a === 0) return a;
	let o = new eb([[
		0,
		[0, e.length - 1],
		[0, 0]
	]], sb), s = fb(n);
	for (; o.length > 0;) {
		let i = o.pop();
		if (i[0] >= a) continue;
		let c = i[1], l = t ? ob : ab;
		if (cb(c) <= l) {
			if (!lb(c, e.length)) return NaN;
			if (t) {
				let t = bb(e, c, n, r);
				if (isNaN(t) || t === 0) return t;
				a = Math.min(a, t);
			} else for (let t = c[0]; t <= c[1]; ++t) {
				let i = yb(e[t], n, r);
				if (a = Math.min(a, i), a === 0) return 0;
			}
		} else {
			let n = ub(c, t);
			Cb(o, a, r, e, s, n[0]), Cb(o, a, r, e, s, n[1]);
		}
	}
	return a;
}
function Eb(e, t, n, r, i, a = Infinity) {
	let o = Math.min(a, i.distance(e[0], n[0]));
	if (o === 0) return o;
	let s = new eb([[
		0,
		[0, e.length - 1],
		[0, n.length - 1]
	]], sb);
	for (; s.length > 0;) {
		let a = s.pop();
		if (a[0] >= o) continue;
		let c = a[1], l = a[2], u = t ? ob : ab, d = r ? ob : ab;
		if (cb(c) <= u && cb(l) <= d) {
			if (!lb(c, e.length) && lb(l, n.length)) return NaN;
			let a;
			if (t && r) a = _b(e, c, n, l, i), o = Math.min(o, a);
			else if (t && !r) {
				let t = e.slice(c[0], c[1] + 1);
				for (let e = l[0]; e <= l[1]; ++e) if (a = hb(n[e], t, i), o = Math.min(o, a), o === 0) return o;
			} else if (!t && r) {
				let t = n.slice(l[0], l[1] + 1);
				for (let n = c[0]; n <= c[1]; ++n) if (a = hb(e[n], t, i), o = Math.min(o, a), o === 0) return o;
			} else a = vb(e, c, n, l, i), o = Math.min(o, a);
		} else {
			let a = ub(c, t), u = ub(l, r);
			wb(s, o, i, e, n, a[0], u[0]), wb(s, o, i, e, n, a[0], u[1]), wb(s, o, i, e, n, a[1], u[0]), wb(s, o, i, e, n, a[1], u[1]);
		}
	}
	return o;
}
function Db(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => Oy([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new ib(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, Eb(r, !1, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, Eb(r, !1, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, Tb(r, !1, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function Ob(e, t) {
	let n = e.geometry(), r = n.flat().map((t) => Oy([t.x, t.y], e.canonical));
	if (n.length === 0) return NaN;
	let i = new ib(r[0][1]), a = Infinity;
	for (let e of t) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, Eb(r, !0, [e.coordinates], !1, i, a));
				break;
			case "LineString":
				a = Math.min(a, Eb(r, !0, e.coordinates, !0, i, a));
				break;
			case "Polygon": a = Math.min(a, Tb(r, !0, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function kb(e, t) {
	let n = e.geometry();
	if (n.length === 0 || n[0].length === 0) return NaN;
	let r = Bv(n, 0).map((t) => t.map((t) => t.map((t) => Oy([t.x, t.y], e.canonical)))), i = new ib(r[0][0][0][1]), a = Infinity;
	for (let e of t) for (let t of r) {
		switch (e.type) {
			case "Point":
				a = Math.min(a, Tb([e.coordinates], !1, t, i, a));
				break;
			case "LineString":
				a = Math.min(a, Tb(e.coordinates, !0, t, i, a));
				break;
			case "Polygon": a = Math.min(a, Sb(t, e.coordinates, i, a));
		}
		if (a === 0) return a;
	}
	return a;
}
function Ab(e) {
	return e.type === "MultiPolygon" ? e.coordinates.map((e) => ({
		type: "Polygon",
		coordinates: e
	})) : e.type === "MultiLineString" ? e.coordinates.map((e) => ({
		type: "LineString",
		coordinates: e
	})) : e.type === "MultiPoint" ? e.coordinates.map((e) => ({
		type: "Point",
		coordinates: e
	})) : [e];
}
var jb = class e {
	constructor(e, t) {
		this.type = X, this.geojson = e, this.geometries = t;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'distance' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (wv(t[1])) {
			let n = t[1];
			if (n.type === "FeatureCollection") return new e(n, n.features.map((e) => Ab(e.geometry)).flat());
			if (n.type === "Feature") return new e(n, Ab(n.geometry));
			if ("type" in n && "coordinates" in n) return new e(n, Ab(n));
		}
		return n.error("'distance' expression requires valid geojson object that contains polygon geometry type.");
	}
	evaluate(e) {
		if (e.geometry() != null && e.canonicalID() != null) {
			if (e.geometryType() === "Point") return Db(e, this.geometries);
			if (e.geometryType() === "LineString") return Ob(e, this.geometries);
			if (e.geometryType() === "Polygon") return kb(e, this.geometries);
		}
		return NaN;
	}
	eachChild() {}
	outputDefined() {
		return !0;
	}
}, Mb = class e {
	constructor(e) {
		let t = null;
		for (let n of e) if (!t) t = n.type;
		else if (t === n.type) continue;
		else {
			t = $;
			break;
		}
		this.type = D_(t ?? $, e.length), this.arr = e;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`'semiliteral' expression requires exactly one argument, but found ${t.length - 1} instead.`);
		if (!wv(t[1])) return n.error(`invalid value of type "${typeof t[1]}"`);
		let r = t[1], i = Tv(r);
		if (i.kind === "array") {
			let t = r, i = n.concat(1), a = [];
			for (let e = 0; e < t.length; e++) {
				let n = i.parse(t[e], e, $);
				if (!n) return null;
				a.push(n);
			}
			return new e(a);
		}
		return new Dv(i, r);
	}
	evaluate(e) {
		return this.arr.map((t) => t.evaluate(e));
	}
	eachChild(e) {
		this.arr.forEach(e);
	}
	outputDefined() {
		return this.arr.every((e) => e.outputDefined());
	}
}, Nb = class e {
	constructor(e) {
		this.key = e, this.type = $;
	}
	static parse(t, n) {
		if (t.length !== 2) return n.error(`Expected 1 argument, but found ${t.length - 1} instead.`);
		let r = t[1];
		return r == null ? n.error("Global state property must be defined.") : typeof r == "string" ? new e(r) : n.error(`Global state property must be string, but found ${typeof t[1]} instead.`);
	}
	evaluate(e) {
		let t = e.globals?.globalState;
		return !t || Object.keys(t).length === 0 ? null : ev(t, this.key) ?? null;
	}
	eachChild() {}
	outputDefined() {
		return !1;
	}
}, Pb = {
	"==": gy,
	"!=": _y,
	">": yy,
	"<": vy,
	">=": xy,
	"<=": by,
	array: Wv,
	at: Yv,
	boolean: Wv,
	case: $v,
	coalesce: ty,
	collator: Sy,
	format: Iv,
	image: wy,
	in: Xv,
	"index-of": Zv,
	interpolate: Nv,
	"interpolate-hcl": Nv,
	"interpolate-lab": Nv,
	length: Ty,
	let: qv,
	literal: Dv,
	match: Qv,
	number: Wv,
	"number-format": Cy,
	object: Wv,
	semiliteral: Mb,
	slice: ey,
	step: jv,
	string: Wv,
	"to-boolean": Kv,
	"to-color": Kv,
	"to-number": Kv,
	"to-string": Kv,
	var: Jv,
	within: $y,
	distance: jb,
	"global-state": Nb
}, Fb = class extends Error {
	constructor(e, t) {
		super(t), this.message = t, this.key = e;
	}
}, Ib = class e {
	constructor(e, t = []) {
		this.parent = e, this.bindings = {};
		for (let [e, n] of t) this.bindings[e] = n;
	}
	concat(t) {
		return new e(this, t);
	}
	get(e) {
		if (this.bindings[e]) return this.bindings[e];
		if (this.parent) return this.parent.get(e);
		throw Error(`${e} not found in scope.`);
	}
	has(e) {
		return this.bindings[e] ? !0 : this.parent ? this.parent.has(e) : !1;
	}
}, Lb = class e {
	constructor(e, t, n = [], r, i = new Ib(), a = []) {
		this.registry = e, this.path = n, this.key = n.map((e) => `[${e}]`).join(""), this.scope = i, this.errors = a, this.expectedType = r, this._isConstant = t;
	}
	parse(e, t, n, r, i = {}) {
		return t == null ? this._parse(e, i) : this.concat(t, n, r)._parse(e, i);
	}
	_parse(e, t) {
		(e === null || typeof e == "string" || typeof e == "boolean" || typeof e == "number") && (e = ["literal", e]);
		let n = this.key;
		function r(e, t, r) {
			return r === "assert" ? new Wv(t, [e], n) : r === "coerce" ? new Kv(t, [e], n) : e;
		}
		if (Array.isArray(e)) {
			if (e.length === 0) return this.error("Expected an array with at least one element. If you wanted a literal array, use [\"literal\", []].");
			let n = e[0];
			if (typeof n != "string") return this.error(`Expression name must be a string, but found ${typeof n} instead. If you wanted a literal array, use ["literal", [...]].`, 0), null;
			let i = this.registry[n];
			if (i) {
				let n = i.parse(e, this);
				if (!n) return null;
				if (this.expectedType) {
					let e = this.expectedType, i = n.type;
					if ((e.kind === "string" || e.kind === "number" || e.kind === "boolean" || e.kind === "object" || e.kind === "array") && i.kind === "value") n = r(n, e, t.typeAnnotation || "assert");
					else if (e.kind === "projectionDefinition" && [
						"string",
						"array",
						"value"
					].includes(i.kind) || [
						"color",
						"formatted",
						"resolvedImage"
					].includes(e.kind) && ["value", "string"].includes(i.kind) || ["padding", "numberArray"].includes(e.kind) && [
						"value",
						"number",
						"array"
					].includes(i.kind) || e.kind === "colorArray" && [
						"value",
						"string",
						"array"
					].includes(i.kind) || e.kind === "variableAnchorOffsetCollection" && ["value", "array"].includes(i.kind)) n = r(n, e, t.typeAnnotation || "coerce");
					else if (this.checkSubtype(e, i)) return null;
				}
				if (!(n instanceof Dv) && n.type.kind !== "resolvedImage" && this._isConstant(n)) {
					let e = new kv();
					try {
						n = new Dv(n.type, n.evaluate(e));
					} catch (e) {
						return this.error(e.message), null;
					}
				}
				return n;
			}
			return this.error(`Unknown expression "${n}". If you wanted a literal array, use ["literal", [...]].`, 0);
		}
		return e === void 0 ? this.error("'undefined' value invalid. Use null instead.") : typeof e == "object" ? this.error("Bare objects invalid. Use [\"literal\", {...}] instead.") : this.error(`Expected an array, but found ${typeof e} instead.`);
	}
	concat(t, n, r) {
		let i = typeof t == "number" ? this.path.concat(t) : this.path, a = r ? this.scope.concat(r) : this.scope;
		return new e(this.registry, this._isConstant, i, n || null, a, this.errors);
	}
	error(e, ...t) {
		let n = `${this.key}${t.map((e) => `[${e}]`).join("")}`;
		this.errors.push(new Fb(n, e));
	}
	checkSubtype(e, t) {
		let n = A_(e, t);
		return n && this.error(n), n;
	}
}, Rb = class e {
	constructor(e, t, n, r, i) {
		this.name = e, this.type = t, this._evaluate = n, this.args = r, this.key = i;
	}
	evaluate(e) {
		return this._evaluate(e, this.args, this.key);
	}
	eachChild(e) {
		this.args.forEach(e);
	}
	outputDefined() {
		return !1;
	}
	static parse(t, n) {
		let r = t[0], i = e.definitions[r];
		if (!i) return n.error(`Unknown expression "${r}". If you wanted a literal array, use ["literal", [...]].`, 0);
		let a = Array.isArray(i) ? i[0] : i.type, o = Array.isArray(i) ? [[i[1], i[2]]] : i.overloads, s = o.filter(([e]) => !Array.isArray(e) || e.length === t.length - 1), c = null;
		for (let [i, o] of s) {
			c = new Lb(n.registry, Gb, n.path, null, n.scope);
			let s = [], l = !1;
			for (let e = 1; e < t.length; e++) {
				let n = t[e], r = Array.isArray(i) ? i[e - 1] : i.type, a = c.parse(n, 1 + s.length, r);
				if (!a) {
					l = !0;
					break;
				}
				s.push(a);
			}
			if (!l) {
				if (Array.isArray(i) && i.length !== s.length) c.error(`Expected ${i.length} arguments, but found ${s.length} instead.`);
				else {
					for (let e = 0; e < s.length; e++) {
						let t = Array.isArray(i) ? i[e] : i.type, n = s[e];
						c.concat(e + 1).checkSubtype(t, n.type);
					}
					if (c.errors.length === 0) return new e(r, a, o, s, n.key);
				}
			}
		}
		if (s.length === 1) n.errors.push(...c.errors);
		else {
			let e = (s.length ? s : o).map(([e]) => Wb(e)).join(" | "), r = [];
			for (let e = 1; e < t.length; e++) {
				let i = n.parse(t[e], 1 + r.length);
				if (!i) return null;
				r.push(O_(i.type));
			}
			n.error(`Expected arguments of type ${e}, but found (${r.join(", ")}) instead.`);
		}
		return null;
	}
	static register(t, n) {
		e.definitions = n;
		for (let r in n) t[r] = e;
	}
};
function zb(e, [t, n, r, i], a) {
	t = t.evaluate(e), n = n.evaluate(e), r = r.evaluate(e);
	let o = i ? i.evaluate(e) : 1, s = Cv(t, n, r, o);
	if (s) throw new _v(s, a);
	return new uv(t / 255, n / 255, r / 255, o, !1);
}
function Bb(e, t) {
	return e in t && t[e] !== void 0;
}
function Vb(e, t) {
	let n = t[e];
	return n === void 0 ? null : n;
}
function Hb(e, t, n, r) {
	for (; n <= r;) {
		let i = n + r >> 1;
		if (t[i] === e) return !0;
		t[i] > e ? r = i - 1 : n = i + 1;
	}
	return !1;
}
function Ub(e) {
	return { type: e };
}
Rb.register(Pb, {
	error: [
		y_,
		[Z],
		(e, [t], n) => {
			throw new _v(t.evaluate(e), n);
		}
	],
	typeof: [
		Z,
		[$],
		(e, [t]) => O_(Tv(t.evaluate(e)))
	],
	"to-rgba": [
		D_(X, 4),
		[g_],
		(e, [t]) => {
			let [n, r, i, a] = t.evaluate(e).rgb;
			return [
				n * 255,
				r * 255,
				i * 255,
				a
			];
		}
	],
	rgb: [
		g_,
		[
			X,
			X,
			X
		],
		zb
	],
	rgba: [
		g_,
		[
			X,
			X,
			X,
			X
		],
		zb
	],
	has: {
		type: Q,
		overloads: [[[Z], (e, [t]) => Bb(t.evaluate(e), e.properties())], [[Z, v_], (e, [t, n]) => Bb(t.evaluate(e), n.evaluate(e))]]
	},
	get: {
		type: $,
		overloads: [[[Z], (e, [t]) => Vb(t.evaluate(e), e.properties())], [[Z, v_], (e, [t, n]) => Vb(t.evaluate(e), n.evaluate(e))]]
	},
	"feature-state": [
		$,
		[Z],
		(e, [t]) => Vb(t.evaluate(e), e.featureState || {})
	],
	properties: [
		v_,
		[],
		(e) => e.properties()
	],
	"geometry-type": [
		Z,
		[],
		(e) => e.geometryType()
	],
	id: [
		$,
		[],
		(e) => e.id()
	],
	zoom: [
		X,
		[],
		(e) => e.globals.zoom
	],
	"heatmap-density": [
		X,
		[],
		(e) => e.globals.heatmapDensity || 0
	],
	elevation: [
		X,
		[],
		(e) => e.globals.elevation || 0
	],
	"line-progress": [
		X,
		[],
		(e) => e.globals.lineProgress || 0
	],
	accumulated: [
		$,
		[],
		(e) => e.globals.accumulated === void 0 ? null : e.globals.accumulated
	],
	"+": [
		X,
		Ub(X),
		(e, t) => {
			let n = 0;
			for (let r of t) n += r.evaluate(e);
			return n;
		}
	],
	"*": [
		X,
		Ub(X),
		(e, t) => {
			let n = 1;
			for (let r of t) n *= r.evaluate(e);
			return n;
		}
	],
	"-": {
		type: X,
		overloads: [[[X, X], (e, [t, n]) => t.evaluate(e) - n.evaluate(e)], [[X], (e, [t]) => -t.evaluate(e)]]
	},
	"/": [
		X,
		[X, X],
		(e, [t, n]) => t.evaluate(e) / n.evaluate(e)
	],
	"%": [
		X,
		[X, X],
		(e, [t, n]) => t.evaluate(e) % n.evaluate(e)
	],
	ln2: [
		X,
		[],
		() => Math.LN2
	],
	pi: [
		X,
		[],
		() => Math.PI
	],
	e: [
		X,
		[],
		() => Math.E
	],
	"^": [
		X,
		[X, X],
		(e, [t, n]) => t.evaluate(e) ** +n.evaluate(e)
	],
	sqrt: [
		X,
		[X],
		(e, [t]) => Math.sqrt(t.evaluate(e))
	],
	log10: [
		X,
		[X],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN10
	],
	ln: [
		X,
		[X],
		(e, [t]) => Math.log(t.evaluate(e))
	],
	log2: [
		X,
		[X],
		(e, [t]) => Math.log(t.evaluate(e)) / Math.LN2
	],
	sin: [
		X,
		[X],
		(e, [t]) => Math.sin(t.evaluate(e))
	],
	cos: [
		X,
		[X],
		(e, [t]) => Math.cos(t.evaluate(e))
	],
	tan: [
		X,
		[X],
		(e, [t]) => Math.tan(t.evaluate(e))
	],
	asin: [
		X,
		[X],
		(e, [t]) => Math.asin(t.evaluate(e))
	],
	acos: [
		X,
		[X],
		(e, [t]) => Math.acos(t.evaluate(e))
	],
	atan: [
		X,
		[X],
		(e, [t]) => Math.atan(t.evaluate(e))
	],
	min: [
		X,
		Ub(X),
		(e, t) => Math.min(...t.map((t) => t.evaluate(e)))
	],
	max: [
		X,
		Ub(X),
		(e, t) => Math.max(...t.map((t) => t.evaluate(e)))
	],
	abs: [
		X,
		[X],
		(e, [t]) => Math.abs(t.evaluate(e))
	],
	round: [
		X,
		[X],
		(e, [t]) => {
			let n = t.evaluate(e);
			return n < 0 ? -Math.round(-n) : Math.round(n);
		}
	],
	floor: [
		X,
		[X],
		(e, [t]) => Math.floor(t.evaluate(e))
	],
	ceil: [
		X,
		[X],
		(e, [t]) => Math.ceil(t.evaluate(e))
	],
	"filter-==": [
		Q,
		[Z, $],
		(e, [t, n]) => e.properties()[t.value] === n.value
	],
	"filter-id-==": [
		Q,
		[$],
		(e, [t]) => e.id() === t.value
	],
	"filter-type-==": [
		Q,
		[Z],
		(e, [t]) => e.geometryType() === t.value
	],
	"filter-<": [
		Q,
		[Z, $],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r < i;
		}
	],
	"filter-id-<": [
		Q,
		[$],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n < r;
		}
	],
	"filter->": [
		Q,
		[Z, $],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r > i;
		}
	],
	"filter-id->": [
		Q,
		[$],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n > r;
		}
	],
	"filter-<=": [
		Q,
		[Z, $],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r <= i;
		}
	],
	"filter-id-<=": [
		Q,
		[$],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n <= r;
		}
	],
	"filter->=": [
		Q,
		[Z, $],
		(e, [t, n]) => {
			let r = e.properties()[t.value], i = n.value;
			return typeof r == typeof i && r >= i;
		}
	],
	"filter-id->=": [
		Q,
		[$],
		(e, [t]) => {
			let n = e.id(), r = t.value;
			return typeof n == typeof r && n >= r;
		}
	],
	"filter-has": [
		Q,
		[$],
		(e, [t]) => {
			let n = t.value, r = e.properties();
			return n in r && r[n] !== void 0;
		}
	],
	"filter-has-id": [
		Q,
		[],
		(e) => e.id() !== null && e.id() !== void 0
	],
	"filter-type-in": [
		Q,
		[D_(Z)],
		(e, [t]) => t.value.indexOf(e.geometryType()) >= 0
	],
	"filter-id-in": [
		Q,
		[D_($)],
		(e, [t]) => t.value.indexOf(e.id()) >= 0
	],
	"filter-in-small": [
		Q,
		[Z, D_($)],
		(e, [t, n]) => n.value.indexOf(e.properties()[t.value]) >= 0
	],
	"filter-in-large": [
		Q,
		[Z, D_($)],
		(e, [t, n]) => Hb(e.properties()[t.value], n.value, 0, n.value.length - 1)
	],
	all: {
		type: Q,
		overloads: [[[Q, Q], (e, [t, n]) => t.evaluate(e) && n.evaluate(e)], [Ub(Q), (e, t) => {
			for (let n of t) if (!n.evaluate(e)) return !1;
			return !0;
		}]]
	},
	any: {
		type: Q,
		overloads: [[[Q, Q], (e, [t, n]) => t.evaluate(e) || n.evaluate(e)], [Ub(Q), (e, t) => {
			for (let n of t) if (n.evaluate(e)) return !0;
			return !1;
		}]]
	},
	"!": [
		Q,
		[Q],
		(e, [t]) => !t.evaluate(e)
	],
	"is-supported-script": [
		Q,
		[Z],
		(e, [t]) => {
			let n = e.globals && e.globals.isSupportedScript;
			return !n || n(t.evaluate(e));
		}
	],
	upcase: [
		Z,
		[Z],
		(e, [t]) => t.evaluate(e).toUpperCase()
	],
	downcase: [
		Z,
		[Z],
		(e, [t]) => t.evaluate(e).toLowerCase()
	],
	concat: [
		Z,
		Ub($),
		(e, t) => t.map((t) => Ev(t.evaluate(e))).join("")
	],
	split: [
		D_(Z),
		[Z, Z],
		(e, [t, n]) => t.evaluate(e).split(n.evaluate(e))
	],
	join: [
		Z,
		[D_(Z), Z],
		(e, [t, n]) => t.evaluate(e).join(n.evaluate(e))
	],
	"resolved-locale": [
		Z,
		[b_],
		(e, [t]) => t.evaluate(e).resolvedLocale()
	]
});
function Wb(e) {
	return Array.isArray(e) ? `(${e.map(O_).join(", ")})` : `(${O_(e.type)}...)`;
}
function Gb(e) {
	if (e instanceof Jv) return Gb(e.boundExpression);
	if (e instanceof Rb && e.name === "error" || e instanceof Sy || e instanceof $y || e instanceof jb || e instanceof Nb) return !1;
	let t = e instanceof Kv || e instanceof Wv, n = !0;
	return e.eachChild((e) => {
		n &&= t ? Gb(e) : e instanceof Dv;
	}), n ? Kb(e) && Jb(e, [
		"zoom",
		"heatmap-density",
		"elevation",
		"line-progress",
		"accumulated",
		"is-supported-script"
	]) : !1;
}
function Kb(e) {
	if (e instanceof Rb && (e.name === "get" && e.args.length === 1 || e.name === "feature-state" || e.name === "has" && e.args.length === 1 || e.name === "properties" || e.name === "geometry-type" || e.name === "id" || /^filter-/.test(e.name)) || e instanceof $y || e instanceof jb) return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !Kb(e) && (t = !1);
	}), t;
}
function qb(e) {
	if (e instanceof Rb && e.name === "feature-state") return !1;
	let t = !0;
	return e.eachChild((e) => {
		t && !qb(e) && (t = !1);
	}), t;
}
function Jb(e, t) {
	if (e instanceof Rb && t.indexOf(e.name) >= 0) return !1;
	let n = !0;
	return e.eachChild((e) => {
		n && !Jb(e, t) && (n = !1);
	}), n;
}
function Yb(e) {
	return e["property-type"] === "data-driven" || e["property-type"] === "cross-faded-data-driven";
}
function Xb(e) {
	return !!e.expression && e.expression.parameters.indexOf("zoom") > -1;
}
function Zb(e) {
	return !!e.expression && e.expression.interpolated;
}
function Qb(e, ...t) {
	for (let n of t) for (let t in n) e[t] = n[t];
	return e;
}
function $b(e) {
	return e instanceof Number ? "number" : e instanceof String ? "string" : e instanceof Boolean ? "boolean" : Array.isArray(e) ? "array" : e === null ? "null" : typeof e;
}
function ex(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && Tv(e) === v_;
}
function tx(e) {
	return e;
}
function nx(e) {
	switch (e.type) {
		case "color": return uv.parse;
		case "padding": return mv.parse;
		case "numberArray": return hv.parse;
		case "colorArray": return gv.parse;
		default: return null;
	}
}
function rx(e) {
	switch (e) {
		case "exponential": return cx;
		case "interval": return sx;
		case "categorical": return ox;
		case "identity": return lx;
		default: throw Error(`Unknown function type "${e}"`);
	}
}
function ix(e, t) {
	let n = e.stops && typeof e.stops[0][0] == "object", r = n || e.property !== void 0, i = n || !r, a = e.type || (Zb(t) ? "exponential" : "interval"), o = nx(t);
	if (o && (e = Qb({}, e), e.stops && (e.stops = e.stops.map((e) => [e[0], o(e[1])])), e.default ? e.default = o(e.default) : e.default = o(t.default)), e.colorSpace && !lv(e.colorSpace)) throw Error(`Unknown color space: "${e.colorSpace}"`);
	let s = rx(a), c, l;
	if (a === "categorical") {
		c = Object.create(null);
		for (let t of e.stops) c[t[0]] = t[1];
		l = typeof e.stops[0][0];
	}
	if (n) {
		let n = {}, r = [];
		for (let t = 0; t < e.stops.length; t++) {
			let i = e.stops[t], a = i[0].zoom;
			n[a] === void 0 && (n[a] = {
				zoom: a,
				type: e.type,
				property: e.property,
				default: e.default,
				stops: []
			}, r.push(a)), n[a].stops.push([i[0].value, i[1]]);
		}
		let i = [];
		for (let e of r) i.push([n[e].zoom, ix(n[e], t)]);
		let a = { name: "linear" };
		return {
			kind: "composite",
			interpolationType: a,
			interpolationFactor: Nv.interpolationFactor.bind(void 0, a),
			zoomStops: i.map((e) => e[0]),
			evaluate({ zoom: n }, r) {
				return cx({
					stops: i,
					base: e.base
				}, t, n).evaluate(n, r);
			}
		};
	}
	if (i) {
		let n = a === "exponential" ? {
			name: "exponential",
			base: e.base === void 0 ? 1 : e.base
		} : null;
		return {
			kind: "camera",
			interpolationType: n,
			interpolationFactor: Nv.interpolationFactor.bind(void 0, n),
			zoomStops: e.stops.map((e) => e[0]),
			evaluate: ({ zoom: n }) => s(e, t, n, c, l)
		};
	}
	return {
		kind: "source",
		evaluate(n, r) {
			let i = r && r.properties ? r.properties[e.property] : void 0;
			return i === void 0 ? ax(e.default, t.default) : s(e, t, i, c, l);
		}
	};
}
function ax(e, t, n) {
	if (e !== void 0) return e;
	if (t !== void 0) return t;
	if (n !== void 0) return n;
}
function ox(e, t, n, r, i) {
	return ax(typeof n === i ? r[n] : void 0, e.default, t.default);
}
function sx(e, t, n) {
	if ($b(n) !== "number") return ax(e.default, t.default);
	let r = e.stops.length;
	if (r === 1 || n <= e.stops[0][0]) return e.stops[0][1];
	if (n >= e.stops[r - 1][0]) return e.stops[r - 1][1];
	let i = Av(e.stops.map((e) => e[0]), n, "");
	return e.stops[i][1];
}
function cx(e, t, n) {
	let r = e.base === void 0 ? 1 : e.base;
	if ($b(n) !== "number") return ax(e.default, t.default);
	let i = e.stops.length;
	if (i === 1 || n <= e.stops[0][0]) return e.stops[0][1];
	if (n >= e.stops[i - 1][0]) return e.stops[i - 1][1];
	let a = Av(e.stops.map((e) => e[0]), n, ""), o = ux(n, r, e.stops[a][0], e.stops[a + 1][0]), s = e.stops[a][1], c = e.stops[a + 1][1], l = Fv[t.type] || tx;
	return typeof s.evaluate == "function" ? { evaluate(...t) {
		let n = s.evaluate.apply(void 0, t), r = c.evaluate.apply(void 0, t);
		if (n !== void 0 && r !== void 0) return l(n, r, o, e.colorSpace);
	} } : l(s, c, o, e.colorSpace);
}
function lx(e, t, n) {
	switch (t.type) {
		case "color":
			n = uv.parse(n);
			break;
		case "formatted":
			n = pv.fromString(n.toString());
			break;
		case "resolvedImage":
			n = bv.fromString(n.toString());
			break;
		case "padding":
			n = mv.parse(n);
			break;
		case "colorArray":
			n = gv.parse(n);
			break;
		case "numberArray":
			n = hv.parse(n);
			break;
		default: $b(n) === t.type || t.type === "enum" && t.values[n] || (n = void 0);
	}
	return ax(n, e.default, t.default);
}
function ux(e, t, n, r) {
	let i = r - n, a = e - n;
	return i === 0 ? 0 : t === 1 ? a / i : (t ** +a - 1) / (t ** +i - 1);
}
function dx(e) {
	return {
		result: "success",
		value: e
	};
}
function fx(e) {
	return {
		result: "error",
		value: e
	};
}
var px = class {
	constructor(e, t, n, r) {
		this.expression = e, this._warningHistory = {}, this._evaluator = new kv(), this._defaultValue = n ? Dx(n) : null, this._enumValues = n && n.type === "enum" ? n.values : null, this._globalState = r, this._rootKey = t;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Ox(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t, this._evaluator.featureState = n, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a, this.expression.evaluate(this._evaluator);
	}
	evaluate(e, t, n, r, i, a) {
		this._globalState && (e = Ox(e, this._globalState)), this._evaluator.globals = e, this._evaluator.feature = t || null, this._evaluator.featureState = n || null, this._evaluator.canonical = r, this._evaluator.availableImages = i || null, this._evaluator.formattedSection = a || null;
		try {
			let e = this.expression.evaluate(this._evaluator);
			if (e == null || typeof e == "number" && e !== e) return this._defaultValue;
			if (this._enumValues && !(e in this._enumValues)) throw new _v(`Expected value to be one of ${Object.keys(this._enumValues).map((e) => JSON.stringify(e)).join(", ")}, but found ${JSON.stringify(e)} instead.`, "");
			return e;
		} catch (e) {
			let t = e instanceof _v ? e.path : "", n = `${t}|${e.message}`;
			return this._warningHistory[n] || (this._warningHistory[n] = !0, typeof console < "u" && console.warn(mx(this._rootKey, t, e.message, this._defaultValue))), this._defaultValue;
		}
	}
};
function mx(e, t, n, r) {
	return `${e}${t}: ${n}${r == null ? "" : ` Falling back to ${String(r)}.`}`;
}
function hx(e) {
	if (!e) throw Error("rootKey must identify the location of the expression in the style JSON, e.g. \"layers[3].paint.line-width\".");
}
function gx(e) {
	return Array.isArray(e) && e.length > 0 && typeof e[0] == "string" && e[0] in Pb;
}
function _x(e, t, n, r) {
	hx(t);
	let i = new Lb(Pb, Gb, [], n ? Ex(n) : void 0), a = i.parse(e, void 0, void 0, void 0, n && n.type === "string" ? { typeAnnotation: "coerce" } : void 0);
	return a ? dx(new px(a, t, n, r)) : fx(i.errors);
}
var vx = class {
	constructor(e, t, n) {
		this.kind = e, this._styleExpression = t, this.isStateDependent = e !== "constant" && !qb(t.expression), this.globalStateRefs = Tx(t.expression), this._globalState = n;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Ox(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = Ox(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
}, yx = class {
	constructor(e, t, n, r, i) {
		this.kind = e, this.zoomStops = n, this._styleExpression = t, this.isStateDependent = e !== "camera" && !qb(t.expression), this.globalStateRefs = Tx(t.expression), this.interpolationType = r, this._globalState = i;
	}
	evaluateWithoutErrorHandling(e, t, n, r, i, a) {
		return this._globalState && (e = Ox(e, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e, t, n, r, i, a);
	}
	evaluate(e, t, n, r, i, a) {
		return this._globalState && (e = Ox(e, this._globalState)), this._styleExpression.evaluate(e, t, n, r, i, a);
	}
	interpolationFactor(e, t, n) {
		return this.interpolationType ? Nv.interpolationFactor(this.interpolationType, e, t, n) : 0;
	}
};
function bx(e) {
	return e._styleExpression !== void 0;
}
function xx(e, t, n, r) {
	let i = _x(e, t, n, r);
	if (i.result === "error") return i;
	let a = i.value.expression, o = Kb(a);
	if (!o && !Yb(n)) return fx([new Fb("", "data expressions not supported")]);
	let s = Jb(a, ["zoom"]);
	if (!s && !Xb(n)) return fx([new Fb("", "zoom expressions not supported")]);
	let c = wx(a);
	if (!c && !s) return fx([new Fb("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.")]);
	if (c instanceof Fb) return fx([c]);
	if (c instanceof Nv && !Zb(n)) return fx([new Fb("", "\"interpolate\" expressions cannot be used with this property")]);
	if (!c) return dx(o ? new vx("constant", i.value, r) : new vx("source", i.value, r));
	let l = c instanceof Nv ? c.interpolation : void 0;
	return dx(o ? new yx("camera", i.value, c.labels, l, r) : new yx("composite", i.value, c.labels, l, r));
}
var Sx = class e {
	constructor(e, t, n) {
		this.isStateDependent = !1, this.globalStateRefs = /* @__PURE__ */ new Set(), this._globalState = null, hx(t), this._parameters = e, this._specification = n, this._rootKey = t, this._defaultValue = Dx(n), this._warningHistory = {};
		let r = ix(this._parameters, this._specification);
		this.kind = r.kind, this.interpolationFactor = r.interpolationFactor, this.zoomStops = r.zoomStops, this.interpolationType = r.interpolationType, this._innerEvaluate = r.evaluate;
	}
	evaluate(e, t) {
		try {
			return this._innerEvaluate(e, t);
		} catch (e) {
			let t = e instanceof Error ? e.message : String(e), n = `|${t}`;
			return this._warningHistory[n] || (this._warningHistory[n] = !0, typeof console < "u" && console.warn(mx(this._rootKey, "", t, this._defaultValue))), this._defaultValue;
		}
	}
	static deserialize(t) {
		return new e(t._parameters, t._rootKey, t._specification);
	}
	static serialize(e) {
		return {
			_parameters: e._parameters,
			_specification: e._specification,
			_rootKey: e._rootKey
		};
	}
};
function Cx(e, t, n, r) {
	if (ex(e)) return new Sx(e, t, n);
	if (gx(e)) {
		let i = xx(e, t, n, r);
		if (i.result === "error") throw Error(i.value.map((e) => `${e.key}: ${e.message}`).join(", "));
		return i.value;
	}
	{
		let t = e;
		return n.type === "color" && typeof e == "string" ? t = uv.parse(e) : n.type === "padding" && (typeof e == "number" || Array.isArray(e)) ? t = mv.parse(e) : n.type === "numberArray" && (typeof e == "number" || Array.isArray(e)) ? t = hv.parse(e) : n.type === "colorArray" && (typeof e == "string" || Array.isArray(e)) ? t = gv.parse(e) : n.type === "variableAnchorOffsetCollection" && Array.isArray(e) ? t = yv.parse(e) : n.type === "projectionDefinition" && typeof e == "string" && (t = xv.parse(e)), {
			globalStateRefs: /* @__PURE__ */ new Set(),
			_globalState: null,
			kind: "constant",
			evaluate: () => t
		};
	}
}
function wx(e, t = /* @__PURE__ */ new Map()) {
	if (t.has(e)) return t.get(e);
	let n = null;
	if (e instanceof qv) n = wx(e.result, t);
	else if (e instanceof ty) {
		for (let r of e.args) if (n = wx(r, t), n) break;
	} else (e instanceof jv || e instanceof Nv) && e.input instanceof Rb && e.input.name === "zoom" && (n = e);
	return n instanceof Fb ? (t.set(e, n), n) : (e.eachChild((e) => {
		let r = wx(e, t);
		r instanceof Fb ? n = r : !n && r ? n = new Fb("", "\"zoom\" expression may only be used as input to a top-level \"step\" or \"interpolate\" expression.") : n && r && n !== r && (n = new Fb("", "Only one zoom-based \"step\" or \"interpolate\" subexpression may be used in an expression."));
	}), t.set(e, n), n);
}
function Tx(e, t = /* @__PURE__ */ new Set()) {
	return e instanceof Nb && t.add(e.key), e.eachChild((e) => {
		Tx(e, t);
	}), t;
}
function Ex(e) {
	let t = {
		color: g_,
		string: Z,
		number: X,
		enum: Z,
		boolean: Q,
		formatted: x_,
		padding: S_,
		numberArray: w_,
		colorArray: C_,
		projectionDefinition: __,
		resolvedImage: T_,
		variableAnchorOffsetCollection: E_
	};
	return e.type === "array" ? D_(t[e.value] || $, e.length) : t[e.type];
}
function Dx(e) {
	if (e.type === "color" && ex(e.default)) return new uv(0, 0, 0, 0);
	switch (e.type) {
		case "color": return uv.parse(e.default) || null;
		case "padding": return mv.parse(e.default) || null;
		case "numberArray": return hv.parse(e.default) || null;
		case "colorArray": return gv.parse(e.default) || null;
		case "variableAnchorOffsetCollection": return yv.parse(e.default) || null;
		case "projectionDefinition": return xv.parse(e.default) || null;
		default: return e.default === void 0 ? null : e.default;
	}
}
function Ox(e, t) {
	let { zoom: n, heatmapDensity: r, elevation: i, lineProgress: a, isSupportedScript: o, accumulated: s } = e ?? {};
	return {
		zoom: n,
		heatmapDensity: r,
		elevation: i,
		lineProgress: a,
		isSupportedScript: o,
		accumulated: s,
		globalState: t
	};
}
function kx(e) {
	let t = !1;
	for (let n of e) {
		let e = Ax(n);
		if (e === "expression") return "expression";
		e === "legacy" && (t = !0);
	}
	return t ? "legacy" : "neutral";
}
function Ax(e) {
	if (typeof e == "boolean") return "neutral";
	if (!Array.isArray(e) || e.length === 0) return "legacy";
	switch (e[0]) {
		case "has": return e.length < 2 || e[1] === "$id" || e[1] === "$type" ? "legacy" : e.length === 2 ? "neutral" : "expression";
		case "in": return e.length >= 3 && (typeof e[1] != "string" || Array.isArray(e[2])) ? "expression" : "legacy";
		case "!in":
		case "!has": return "legacy";
		case "==":
		case "!=":
		case ">":
		case ">=":
		case "<":
		case "<=": return e.length !== 3 || Array.isArray(e[1]) || Array.isArray(e[2]) ? "expression" : "legacy";
		case "none": return "legacy";
		case "any":
		case "all": return kx(e.slice(1));
		default: return "expression";
	}
}
function jx(e) {
	return Ax(e) !== "legacy";
}
function Mx(e) {
	return typeof e == "object" ? ["literal", e] : e;
}
function Nx(e, t) {
	let n = e.stops;
	if (!n) return Px(e, t);
	let r = n && typeof n[0][0] == "object", i = r || e.property !== void 0, a = r || !i;
	return n = n.map((e) => !i && t.tokens && typeof e[1] == "string" ? [e[0], Wx(e[1])] : [e[0], Mx(e[1])]), r ? Ix(e, t, n) : a ? Bx(e, t, n) : zx(e, t, n);
}
function Px(e, t) {
	let n = ["get", e.property];
	if (e.default === void 0) return t.type === "string" ? ["string", n] : n;
	if (t.type === "enum") return [
		"match",
		n,
		Object.keys(t.values),
		n,
		e.default
	];
	{
		let r = [
			t.type === "color" ? "to-color" : t.type,
			n,
			Mx(e.default)
		];
		return t.type === "array" && r.splice(1, 0, t.value, t.length || null), r;
	}
}
function Fx(e) {
	switch (e.colorSpace) {
		case "hcl": return "interpolate-hcl";
		case "lab": return "interpolate-lab";
		default: return "interpolate";
	}
}
function Ix(e, t, n) {
	let r = {}, i = {}, a = [];
	for (let t = 0; t < n.length; t++) {
		let o = n[t], s = o[0].zoom;
		r[s] === void 0 && (r[s] = {
			zoom: s,
			type: e.type,
			property: e.property,
			default: e.default
		}, i[s] = [], a.push(s)), i[s].push([o[0].value, o[1]]);
	}
	if (Ux({}, t) === "exponential") {
		let n = [
			Fx(e),
			["linear"],
			["zoom"]
		];
		for (let e of a) Hx(n, e, zx(r[e], t, i[e]), !1);
		return n;
	}
	{
		let e = ["step", ["zoom"]];
		for (let n of a) Hx(e, n, zx(r[n], t, i[n]), !0);
		return Vx(e), e;
	}
}
function Lx(e, t) {
	if (e !== void 0) return e;
	if (t !== void 0) return t;
}
function Rx(e, t) {
	let n = Mx(Lx(e.default, t.default));
	return n === void 0 && t.type === "resolvedImage" ? "" : n;
}
function zx(e, t, n) {
	let r = Ux(e, t), i = ["get", e.property];
	if (r === "categorical" && typeof n[0][0] == "boolean") {
		let r = ["case"];
		for (let e of n) r.push([
			"==",
			i,
			e[0]
		], e[1]);
		return r.push(Rx(e, t)), r;
	}
	if (r === "categorical") {
		let r = ["match", i];
		for (let e of n) Hx(r, e[0], e[1], !1);
		return r.push(Rx(e, t)), r;
	}
	if (r === "interval") {
		let t = ["step", ["number", i]];
		for (let e of n) Hx(t, e[0], e[1], !0);
		return Vx(t), e.default === void 0 ? t : [
			"case",
			[
				"==",
				["typeof", i],
				"number"
			],
			t,
			Mx(e.default)
		];
	}
	if (r === "exponential") {
		let t = e.base === void 0 ? 1 : e.base, r = [
			Fx(e),
			t === 1 ? ["linear"] : ["exponential", t],
			["number", i]
		];
		for (let e of n) Hx(r, e[0], e[1], !1);
		return e.default === void 0 ? r : [
			"case",
			[
				"==",
				["typeof", i],
				"number"
			],
			r,
			Mx(e.default)
		];
	}
	throw Error(`Unknown property function type ${r}`);
}
function Bx(e, t, n, r = ["zoom"]) {
	let i = Ux(e, t), a, o = !1;
	if (i === "interval") a = ["step", r], o = !0;
	else if (i === "exponential") {
		let t = e.base === void 0 ? 1 : e.base;
		a = [
			Fx(e),
			t === 1 ? ["linear"] : ["exponential", t],
			r
		];
	} else throw Error(`Unknown zoom function type "${i}"`);
	for (let e of n) Hx(a, e[0], e[1], o);
	return Vx(a), a;
}
function Vx(e) {
	e[0] === "step" && e.length === 3 && (e.push(0), e.push(e[3]));
}
function Hx(e, t, n, r) {
	e.length > 3 && t === e[e.length - 2] || (r && e.length === 2 || e.push(t), e.push(n));
}
function Ux(e, t) {
	return e.type ? e.type : t.expression.interpolated ? "exponential" : "interval";
}
function Wx(e) {
	let t = ["concat"], n = /{([^{}]+)}/g, r = 0;
	for (let i = n.exec(e); i !== null; i = n.exec(e)) {
		let a = e.slice(r, n.lastIndex - i[0].length);
		r = n.lastIndex, a.length > 0 && t.push(a), t.push(["get", i[1]]);
	}
	if (t.length === 1) return e;
	if (r < e.length) t.push(e.slice(r));
	else if (t.length === 2) return ["to-string", t[1]];
	return t;
}
var Gx = {
	StyleExpression: px,
	StylePropertyFunction: Sx,
	ZoomConstantExpression: vx,
	ZoomDependentExpression: yx,
	createExpression: _x,
	createPropertyExpression: xx,
	isExpression: gx,
	isExpressionFilter: jx,
	isZoomExpression: bx,
	normalizePropertyExpression: Cx
}, Kx = {
	convertFunction: Nx,
	createFunction: ix,
	isFunction: ex
}, qx = (e) => Math.max(0, Math.min(255, Math.round(e * 255))).toString(16).padStart(2, "0");
function Jx(e) {
	if (e instanceof uv) return e;
	if (typeof e == "string") return uv.parse(e);
	if (e && typeof e == "object" && "r" in e && "g" in e && "b" in e) {
		let { r: t, g: n, b: r, a: i = 1 } = e;
		return new uv(t, n, r, i);
	}
}
function Yx(e, t = "#000000") {
	let [n, r, i, a] = (Jx(e) ?? Jx(t) ?? uv.black).rgb;
	return a <= 0 ? {
		color: "#000000",
		opacity: 0
	} : {
		color: `#${qx(n)}${qx(r)}${qx(i)}`,
		opacity: a
	};
}
function Xx(e, t) {
	let [n, r, i] = (uv.parse(e) ?? uv.black).rgb, a = (e) => qx(Math.min(1, e * t));
	return `#${a(n)}${a(r)}${a(i)}`;
}
function Zx(e) {
	let { color: t, opacity: n } = Yx(e), [r, i, a] = (uv.parse(t) ?? uv.black).rgb;
	return [
		r,
		i,
		a,
		n
	];
}
var Qx = (e, t, n) => Math.min(n, Math.max(t, e));
function $x(e, t) {
	return typeof e == "number" && Number.isFinite(e) ? e : t;
}
var eS = (e, t, n) => $x(e.paint[t], n);
function tS(...e) {
	return e.reduce((e, t) => e * Qx($x(t, 1), 0, 1), 1);
}
var nS = (e) => tS(e.paint[`${e.type}-layer-opacity`]);
function rS(e, ...t) {
	let n = Yx(e);
	return {
		color: n.color,
		opacity: tS(n.opacity, ...t)
	};
}
function iS(e, t) {
	return Math.round(t) % 2 == 1 && Math.abs(t - Math.round(t)) < 1e-6 ? Math.floor(e) + .5 : Math.round(e);
}
var aS = class {
	geometryType = "Unknown";
	classificationAxes = [];
	classifyingInputs;
}, oS = class extends aS {
	patternProperty;
	alpha(e) {
		return tS(e.paint[this.opacityProperty]) * nS(e);
	}
	async paint(e, t, n) {
		let r = this.patternProperty ? await t.pattern(e.paint[this.patternProperty]) : void 0;
		if (r) return {
			attrs: {
				fill: r.paint,
				"fill-opacity": n
			},
			defs: r.defs
		};
		let i = rS(e.paint[this.colorProperty], n);
		return { attrs: {
			fill: i.color,
			"fill-opacity": i.opacity
		} };
	}
	shape(e, t, n) {
		return t.insetRect(n);
	}
	framed(e) {
		return !0;
	}
	async render(e, t) {
		let n = t.createSwatch(t.swatch.width, t.swatch.height), r = await this.paint(e, t, this.alpha(e));
		return n.define(r.defs).add(this.shape(e, n, r.attrs)), this.framed(e) && n.addFrame(), n.build();
	}
}, sS = class extends oS {
	type = "background";
	colorProperty = "background-color";
	opacityProperty = "background-opacity";
	patternProperty = "background-pattern";
	shape(e, t, n) {
		return t.el("rect", {
			x: 0,
			y: 0,
			width: t.width,
			height: t.height,
			...n
		});
	}
};
function cS(e, t) {
	let n = Math.max(0, eS(e, "circle-radius", 5)), r = Math.max(0, eS(e, "circle-stroke-width", 0)), i = n + r;
	if (i > t / 2) {
		let e = t / 2 / i;
		n *= e, r *= e;
	}
	return {
		radius: n,
		stroke: r,
		outer: n + r
	};
}
var lS = class extends aS {
	type = "circle";
	geometryType = "Point";
	classificationAxes = [
		["paint", "circle-color"],
		["paint", "circle-radius"],
		["paint", "circle-stroke-color"]
	];
	render(e, t) {
		let n = t.swatch, { radius: r, stroke: i, outer: a } = cS(e, n.maxSize), o = Math.max(n.width, Math.ceil(2 * a) + 2), s = Math.max(n.height, Math.ceil(2 * a) + 2), [c, l] = [o / 2, s / 2], u = t.createSwatch(o, s), d = rS(e.paint["circle-color"], e.paint["circle-opacity"], nS(e));
		if (u.add(u.el("circle", {
			cx: c,
			cy: l,
			r,
			fill: d.color,
			"fill-opacity": d.opacity
		})), i > 0) {
			let t = rS(e.paint["circle-stroke-color"], e.paint["circle-stroke-opacity"], nS(e));
			u.add(u.el("circle", {
				cx: c,
				cy: l,
				r: r + i / 2,
				fill: "none",
				stroke: t.color,
				"stroke-opacity": t.opacity,
				"stroke-width": i
			}));
		}
		return u.build();
	}
};
function uS(e) {
	let { width: t, height: n } = e.swatch, r = e.createSwatch(t, n);
	return r.add(r.insetRect({
		fill: "#cccccc",
		stroke: "#999999",
		"stroke-width": 1
	})).build();
}
var dS = class extends aS {
	type;
	constructor(e = "*") {
		super(), this.type = e;
	}
	render(e, t) {
		return uS(t);
	}
}, fS = class extends oS {
	type = "color-relief";
	classificationAxes = [["paint", "color-relief-color"]];
	classifyingInputs = /* @__PURE__ */ new Set(["elevation"]);
	colorProperty = "color-relief-color";
	opacityProperty = "color-relief-opacity";
	async render(e, t) {
		return e.paint[this.colorProperty] === void 0 ? uS(t) : super.render(e, t);
	}
}, pS = 1;
function mS(e, t) {
	if (e.paint["fill-antialias"] === !1) return;
	let n = rS(e.paint["fill-color"], t), r = e.paint["fill-outline-color"];
	if (r === void 0) return {
		...n,
		distinct: !1
	};
	let i = rS(r, t), a = i.color !== n.color || i.opacity !== n.opacity;
	return {
		...i,
		distinct: a
	};
}
var hS = class extends oS {
	type = "fill";
	geometryType = "Polygon";
	classificationAxes = [
		["paint", "fill-color"],
		["paint", "fill-pattern"],
		["paint", "fill-outline-color"],
		["paint", "fill-opacity"]
	];
	colorProperty = "fill-color";
	opacityProperty = "fill-opacity";
	patternProperty = "fill-pattern";
	framed(e) {
		return !mS(e, this.alpha(e))?.distinct;
	}
	shape(e, t, n) {
		let r = mS(e, this.alpha(e)), i = t.framed && !r?.distinct, a = r && (r.distinct || !i) ? r : void 0;
		return t.insetRect({
			...n,
			stroke: a?.color,
			"stroke-opacity": a?.opacity,
			"stroke-width": a ? pS : void 0
		});
	}
}, gS = 11, _S = 5.5, vS = 10, yS = 3, bS = {
	left: .8,
	right: .6
}, xS = (e) => Math.max(0, eS(e, "fill-extrusion-height", 0) - eS(e, "fill-extrusion-base", 0));
function SS(e, t) {
	let n = t.map(xS), r = Math.max(0, ...n);
	return t.length < 2 || r === 0 || n.every((e) => e === n[0]) ? vS : yS + 17 * xS(e) / r;
}
var CS = (e) => e.map(([e, t]) => `${Gg(e)},${Gg(t)}`).join(" "), wS = class extends aS {
	type = "fill-extrusion";
	geometryType = "Polygon";
	classificationAxes = [["paint", "fill-extrusion-color"]];
	async render(e, t) {
		let n = t.swatch, r = SS(e, t.siblings), i = 2 * _S + r, a = Math.max(n.width, 24), o = Math.max(n.height, Math.ceil(i) + 2), s = a / 2, c = (o - i) / 2, l = [s, c], u = [s + gS, c + _S], d = [s, c + 2 * _S], f = [s - gS, c + _S], p = ([e, t]) => [e, t + r], m = rS(e.paint["fill-extrusion-color"]), h = await t.pattern(e.paint["fill-extrusion-pattern"]), g = t.createSwatch(a, o), _ = (e, t, n = t) => g.el("polygon", {
			points: CS(e),
			fill: t,
			stroke: n,
			"stroke-width": .5,
			"stroke-linejoin": "round"
		}), v = tS(m.opacity, e.paint["fill-extrusion-opacity"], nS(e));
		return g.define(h?.defs).add(g.el("g", { opacity: v }, [
			_([
				f,
				d,
				p(d),
				p(f)
			], Xx(m.color, bS.left)),
			_([
				d,
				u,
				p(u),
				p(d)
			], Xx(m.color, bS.right)),
			_([
				l,
				u,
				d,
				f
			], h ? h.paint : m.color, m.color)
		])).build();
	}
};
function TS(e, t) {
	return Kx.isFunction(e) ? Kx.convertFunction(e, t) : e;
}
function ES(e) {
	return {
		type: e.geometryType ?? "Unknown",
		properties: e.properties ?? {}
	};
}
function DS(e, t, n, r) {
	let i = Gx.normalizePropertyExpression(TS(e, t), r, t), a = {
		...n.globals,
		zoom: n.zoom
	};
	return Gx.isZoomExpression(i) ? i.evaluateWithoutErrorHandling(a, ES(n)) : i.evaluate(a, ES(n));
}
function OS(e, t) {
	try {
		let n = Gx.createExpression(e, "legend.part");
		return n.result === "success" ? { value: n.value.evaluateWithoutErrorHandling({
			...t.globals,
			zoom: t.zoom
		}, ES(t)) } : void 0;
	} catch {
		return;
	}
}
function kS(e, t) {
	try {
		return Gx.normalizePropertyExpression(TS(e, t), "legend.check", t), !0;
	} catch {
		return !1;
	}
}
function AS(e, t) {
	switch (t.type) {
		case "color": return e instanceof uv;
		case "number": return typeof e == "number" && Number.isFinite(e);
		case "boolean": return typeof e == "boolean";
		case "string": return typeof e == "string";
		case "enum": return typeof e == "string" && Object.prototype.hasOwnProperty.call(t.values, e);
		case "array": return Array.isArray(e) && e.every((e) => typeof e === t.value);
		case "padding": return e instanceof mv;
		case "numberArray": return e instanceof hv;
		case "colorArray": return e instanceof gv;
		case "variableAnchorOffsetCollection": return e instanceof yv;
	}
	let n = t.type;
	return n === "resolvedImage" ? e instanceof bv || typeof e == "string" : n !== "formatted" || e instanceof pv || typeof e == "string";
}
function jS(e) {
	return e instanceof uv ? e.toString() : e instanceof bv ? e.name : e instanceof pv ? e.toString() : e instanceof gv ? e.values.map((e) => e.toString()) : e instanceof mv || e instanceof hv || e instanceof yv ? e.values.map(jS) : Array.isArray(e) ? e.map(jS) : e;
}
var MS = m_;
function NS(e, t) {
	return MS[`${t}_${e}`] ?? {};
}
function PS(e, t, n) {
	let r = NS(e, t);
	return Object.prototype.hasOwnProperty.call(r, n) ? r[n] : void 0;
}
function FS(e) {
	return e["property-type"] === "color-ramp";
}
var IS = /{([^{}]+)}/g;
function LS(e, t) {
	return t.tokens === !0 && typeof e == "string" && new RegExp(IS.source).test(e);
}
function RS(e, t) {
	let n = [], r = (e) => Object.prototype.hasOwnProperty.call(t, e);
	return {
		text: e.replace(IS, (e, i) => r(i) ? String(t[i]) : (n.includes(i) || n.push(i), "")),
		missing: n,
		partial: e.replace(IS, (e, n) => r(n) ? String(t[n]) : e)
	};
}
function zS(e, t, n) {
	return e[t]?.[n];
}
function BS(e, t, n) {
	if (e.default !== void 0) try {
		return jS(DS(e.default, e, t, n));
	} catch {
		return;
	}
}
var VS = class {
	#e;
	constructor(e = () => "Unknown") {
		this.#e = e;
	}
	geometryTypeOf(e) {
		return this.#e(e);
	}
	evaluate(e, t) {
		let n = {
			tokens: {},
			values: []
		};
		return {
			id: e.id,
			type: e.type,
			paint: this.#t(e, "paint", t, n),
			layout: this.#t(e, "layout", t, n),
			zoom: t.zoom,
			properties: t.properties ?? {},
			unresolvedTokens: n.tokens,
			unresolvedValues: n.values,
			original: e
		};
	}
	property(e, t, n, r, i) {
		return HS(e, t, n, {
			...r,
			geometryType: r.geometryType ?? this.geometryTypeOf(e.type)
		}, i);
	}
	#t(e, t, n, r) {
		let i = {}, a = n.properties ?? {}, o = {
			zoom: n.zoom,
			properties: a,
			geometryType: n.geometryType
		};
		for (let [s, c] of Object.entries(NS(e.type, t))) {
			let l = n.overrides?.[t]?.[s];
			if (FS(c) && l === void 0) continue;
			let u = l === void 0 ? zS(e, t, s) : l;
			if (LS(u, c)) {
				let { missing: e, partial: t } = RS(u, a);
				e.length > 0 && (r.tokens[s] = {
					template: t,
					fields: e
				});
			}
			let d = this.property(e, t, s, o, l);
			d === void 0 ? u !== void 0 && u !== "" && !r.tokens[s] && r.values.push(s) : i[s] = d;
		}
		return i;
	}
};
function HS(e, t, n, r, i) {
	let a = PS(e.type, t, n);
	if (!a) return;
	let o = {
		...r,
		geometryType: r.geometryType ?? "Unknown"
	}, s = `layers.${e.id}.${t}.${n}`, c = i === void 0 ? zS(e, t, n) : i;
	if (LS(c, a) && (c = RS(c, r.properties ?? {}).text), c === void 0) return BS(a, o, s);
	try {
		let e = DS(c, a, o, s);
		return AS(e, a) ? jS(e) : BS(a, o, s);
	} catch {
		return BS(a, o, s);
	}
}
var US = 48, WS = 1e-6, GS = /* @__PURE__ */ new Set([
	"interpolate",
	"interpolate-hcl",
	"interpolate-lab"
]);
function KS(e, t) {
	if (!Array.isArray(e) || e[0] === "literal") return;
	let n = e[0], r = n === "step" ? 1 : GS.has(n) ? 2 : -1;
	if (r > 0 && Array.isArray(e[r]) && e[r][0] === t) {
		let t = [];
		for (let i = r + (n === "step" ? 2 : 1); i < e.length; i += 2) typeof e[i] == "number" && t.push(e[i]);
		return t;
	}
	for (let n of e.slice(1)) {
		let e = KS(n, t);
		if (e) return e;
	}
}
function qS(e, t) {
	let n = PS(e.type, "paint", t), r = e.original.paint?.[t] ?? n?.default;
	return n && r !== void 0 ? TS(r, n) : void 0;
}
function JS(e, t, n = "Unknown") {
	let r = qS(e, t.name);
	if (r === void 0) return;
	let i = (KS(r, t.input) ?? []).filter((e) => Number.isFinite(e) && Math.abs(e) < 0x38d7ea4c68000), [a, o] = t.domain ?? [Math.min(...i), Math.max(...i)], s = o - a;
	if (!Number.isFinite(a) || !Number.isFinite(o) || !Number.isFinite(s)) return;
	let c = new Set(i.filter((e) => e >= a && e <= o));
	for (let e = 0; e <= US; e++) c.add(a + s * e / US);
	for (let e of i) e - WS * (s || 1) > a && c.add(e - WS * (s || 1));
	return {
		min: a,
		max: o,
		stops: [...c].sort((e, t) => e - t).map((r) => {
			let i = HS(e.original, "paint", t.name, {
				zoom: e.zoom,
				properties: e.properties,
				geometryType: n,
				globals: { [t.global]: r }
			});
			return {
				value: r,
				color: typeof i == "string" ? i : "rgba(0,0,0,0)"
			};
		})
	};
}
function YS(e, t) {
	let n = t.max - t.min || 1, r = Zg("ramp"), i = t.stops.map(({ value: r, color: i }) => {
		let a = rS(i);
		return qg(e, "stop", {
			offset: Math.min(1, Math.max(0, (r - t.min) / n)),
			"stop-color": a.color,
			"stop-opacity": a.opacity
		});
	});
	return {
		id: r,
		element: qg(e, "linearGradient", {
			id: r,
			x1: 0,
			y1: 0,
			x2: 1,
			y2: 0
		}, i)
	};
}
var XS = class extends aS {
	render(e, t) {
		let n = JS(e, this.ramp, this.geometryType);
		if (!n) return uS(t);
		let r = t.createSwatch(t.swatch.width * 2, t.swatch.height), i = YS(t.document, n);
		return {
			...r.define(i.element).addFrame().add(r.insetRect({
				fill: `url(#${i.id})`,
				"fill-opacity": tS(e.paint[this.opacityProperty], nS(e))
			})).build(),
			ramp: n
		};
	}
}, ZS = class extends XS {
	type = "heatmap";
	geometryType = "Point";
	ramp = {
		name: "heatmap-color",
		input: "heatmap-density",
		global: "heatmapDensity",
		domain: [0, 1]
	};
	opacityProperty = "heatmap-opacity";
}, QS = [
	{
		x: 19,
		y: 8,
		sx: 5.5,
		sy: 4.5,
		height: 1
	},
	{
		x: 8.5,
		y: 11.5,
		sx: 4.5,
		sy: 3.8,
		height: .72
	},
	{
		x: 14,
		y: 10,
		sx: 7,
		sy: 2.2,
		height: .38
	},
	{
		x: 26,
		y: 15.5,
		sx: 3.2,
		sy: 2.8,
		height: .42
	},
	{
		x: 4,
		y: 3.5,
		sx: 2.8,
		sy: 2.4,
		height: .35
	},
	{
		x: 22,
		y: 17,
		sx: 6,
		sy: 1.6,
		height: .2
	}
];
function $S(e, t) {
	let n = [], r = e;
	for (let e = 0; e < t; e++) r = (r * 1664525 + 1013904223) % 4294967296, n.push(r / 4294967296);
	return n;
}
var eC = (() => {
	let e = $S(7, 72);
	return Array.from({ length: 18 }, (t, n) => ({
		x: e[n * 4] * 30,
		y: e[n * 4 + 1] * 20,
		sx: 1 + e[n * 4 + 2] * 1.6,
		sy: .8 + e[n * 4 + 3] * 1.4,
		height: .05 + e[n * 4 + 2] * .1
	}));
})(), tC = [
	{
		x: 19,
		y: 8,
		angle: 200,
		length: 7
	},
	{
		x: 19,
		y: 8,
		angle: 120,
		length: 6
	},
	{
		x: 19,
		y: 8,
		angle: 330,
		length: 5
	},
	{
		x: 8.5,
		y: 11.5,
		angle: 150,
		length: 5
	},
	{
		x: 8.5,
		y: 11.5,
		angle: 250,
		length: 4.5
	}
];
function nC(e, t) {
	let n = 0;
	for (let r of tC) {
		let i = r.angle * Math.PI / 180, [a, o] = [Math.sin(i), -Math.cos(i)], s = (e - r.x) * a + (t - r.y) * o, c = -(e - r.x) * o + (t - r.y) * a;
		if (s <= 0) continue;
		let l = 1 - Math.exp(-(s * s) / 2), u = s / r.length;
		n += .1 * l * Math.exp(-(c * c) / 1.6) * Math.exp(-((u - .5) ** 2) / .18);
	}
	return n;
}
function rC(e, t) {
	let n = 0;
	for (let r of QS) {
		let i = (e - r.x) / r.sx, a = (t - r.y) / r.sy;
		n += r.height * Math.exp(-(i * i + a * a) / 2);
	}
	for (let r of eC) {
		let i = (e - r.x) / r.sx, a = (t - r.y) / r.sy;
		n += r.height * Math.exp(-(i * i + a * a) / 2);
	}
	return n - nC(e, t);
}
var iC = 7;
function aC(e, t) {
	let n = .25;
	return [(rC(e + n, t) - rC(e - n, t)) / (2 * n) * iC, (rC(e, t + n) - rC(e, t - n)) / (2 * n) * iC];
}
function oC(e, t) {
	let n = t.direction * Math.PI / 180 + Math.PI, r = Math.atan(.625 * Math.hypot(e[0], e[1])), i = e[0] === 0 ? Math.PI / 2 * (e[1] > 0 ? 1 : -1) : Math.atan2(e[1], -e[0]), a = t.exaggeration, o = 1.875 - a * 1.75, s = .5 * Math.PI, c = a === .5 ? r : (o ** r - 1) / (o ** s - 1) * s, l = Math.min(1, Math.max(0, a * 2)), u = (1 - Math.cos(c)) * l, d = Math.abs(((e, t) => e - t * Math.floor(e / t))((i + n) / Math.PI + .5, 2) - 1), f = Math.sin(c) * l, p = t.shadow.map((e, n) => (e + (t.highlight[n] - e) * d) * f);
	return p.map((e, n) => t.accent[n] * u * (1 - p[3]) + e);
}
function sC(e, t, n, r, i) {
	let a = new Uint8ClampedArray(e * t * 4), [o, s] = [30 / e, 20 / t], c = Math.sqrt(30 / n * (20 / r));
	for (let n = 0; n < t; n++) for (let t = 0; t < e; t++) {
		let [r, l] = aC((t + .5) * o, (n + .5) * s), [u, d, f, p] = oC([r * c, l * c], i), m = (n * e + t) * 4;
		p <= 0 || (a[m] = u / p * 255, a[m + 1] = d / p * 255, a[m + 2] = f / p * 255, a[m + 3] = p * 255);
	}
	return a;
}
var cC = 335, lC = 1, uC = .85, dC = [
	{
		crest: [
			[.04, .82],
			[.3, .42],
			[.52, .26],
			[.96, .5]
		],
		reach: .42
	},
	{
		crest: [
			[.52, .26],
			[.6, .62],
			[.66, 1.02]
		],
		reach: .3
	},
	{
		crest: [[.02, .18], [.2, .06]],
		reach: .22
	}
], fC = [
	[.42, 1.02],
	[.47, .66],
	[.5, .4]
], pC = (e) => Array.isArray(e) ? e[0] : e;
function mC(e, t) {
	return Math.cos((e - t) * Math.PI / 180);
}
function hC(e, t, n, r, i) {
	let [a, o] = [n[0] - t[0], n[1] - t[1]], s = Math.hypot(a, o) || 1, [c, l] = [-o / s * r * i, a / s * r * i], u = (e) => [e[0] + c, e[1] + l], d = Math.atan2(c, -l) * 180 / Math.PI, f = mC(d, e.direction), p = f >= 0 ? e.light : e.dark, m = p.opacity * Math.abs(f) * (f >= 0 ? lC : uC) * e.strength, h = Zg("slope"), [g, _] = [(t[0] + n[0]) / 2, (t[1] + n[1]) / 2];
	return {
		gradient: qg(e.doc, "linearGradient", {
			id: h,
			gradientUnits: "userSpaceOnUse",
			x1: g,
			y1: _,
			x2: g + c,
			y2: _ + l
		}, [
			qg(e.doc, "stop", {
				offset: 0,
				"stop-color": p.color,
				"stop-opacity": m
			}),
			qg(e.doc, "stop", {
				offset: .45,
				"stop-color": p.color,
				"stop-opacity": m * .55
			}),
			qg(e.doc, "stop", {
				offset: 1,
				"stop-color": p.color,
				"stop-opacity": 0
			})
		]),
		polygon: qg(e.doc, "polygon", {
			points: [
				t,
				n,
				u(n),
				u(t)
			].map(([e, t]) => `${Gg(e)},${Gg(t)}`).join(" "),
			fill: `url(#${h})`,
			"data-aspect": Math.round((d + 360) % 360),
			"data-light": Math.round(f * 100) / 100
		})
	};
}
var gC = (e, t, n) => e.map(([e, r]) => [e * t, r * n]);
function _C(e, t) {
	let { width: n, height: r } = t.swatch, i = t.document, a = {
		doc: i,
		width: n,
		height: r,
		direction: $x(pC(e.paint["hillshade-illumination-direction"]), cC),
		strength: Qx($x(e.paint["hillshade-exaggeration"], .5) * 1.6, 0, 1),
		light: rS(pC(e.paint["hillshade-highlight-color"]) ?? "#ffffff"),
		dark: rS(pC(e.paint["hillshade-shadow-color"]) ?? "#000000")
	}, o = rS(e.paint["hillshade-accent-color"] ?? "#000000"), s = [], c = [];
	for (let e of dC) {
		let t = gC(e.crest, n, r);
		for (let n = 0; n < t.length - 1; n++) for (let i of [1, -1]) {
			let o = hC(a, t[n], t[n + 1], i, e.reach * r);
			s.push(o.gradient), c.push(o.polygon);
		}
	}
	let [l, u] = [Zg("clip"), Zg("soften")], d = qg(i, "path", {
		d: `M${gC(fC, n, r).map(([e, t]) => `${Gg(e)},${Gg(t)}`).join(" L")}`,
		fill: "none",
		stroke: o.color,
		"stroke-opacity": o.opacity * .5 * a.strength,
		"stroke-width": Math.max(.5, r / 24),
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	}), f = qg(i, "g", { filter: `url(#${u})` }, [...c, d]);
	return t.createSwatch(n, r).define(qg(i, "clipPath", { id: l }, [qg(i, "rect", {
		width: n,
		height: r
	})]), qg(i, "filter", {
		id: u,
		x: "-10%",
		y: "-10%",
		width: "120%",
		height: "120%"
	}, [qg(i, "feGaussianBlur", { stdDeviation: Math.max(.25, r / 50) })]), ...s).add(qg(i, "rect", {
		x: 0,
		y: 0,
		width: n,
		height: r,
		fill: "rgba(128,128,128,0.22)"
	})).add(qg(i, "g", { "clip-path": `url(#${l})` }, [f])).addFrame().build();
}
var vC = 335, yC = "rgba(128,128,128,0.22)", bC = (e) => Array.isArray(e) ? e[0] : e, xC = (e, t) => {
	let [n, r, i, a] = Zx(e ?? t);
	return [
		n * a,
		r * a,
		i * a,
		a
	];
};
function SC(e) {
	return {
		direction: $x(bC(e.paint["hillshade-illumination-direction"]), vC),
		exaggeration: Qx($x(e.paint["hillshade-exaggeration"], .5), 0, 1),
		highlight: xC(bC(e.paint["hillshade-highlight-color"]), "#ffffff"),
		shadow: xC(bC(e.paint["hillshade-shadow-color"]), "#000000"),
		accent: xC(e.paint["hillshade-accent-color"], "#000000")
	};
}
var CC = class extends aS {
	type = "hillshade";
	async render(e, t) {
		let { width: n, height: r } = t.swatch, i = SC(e), [a, o] = [Math.round(n * t.pixelRatio), Math.round(r * t.pixelRatio)], s = `hillshade|${JSON.stringify(i)}|${a}x${o}|${n}x${r}`, c = await t.images.encoded(s, {
			width: a,
			height: o
		}, () => sC(a, o, n, r, i));
		if (!c) return _C(e, t);
		let l = t.createSwatch(n, r);
		return l.add(l.el("rect", {
			x: 0,
			y: 0,
			width: n,
			height: r,
			fill: yC
		})).add(l.el("image", {
			href: c,
			x: 0,
			y: 0,
			width: n,
			height: r,
			preserveAspectRatio: "none"
		})).addFrame().build();
	}
};
function wC(e, t) {
	if (!Array.isArray(e) || e.length === 0) return;
	let n = e.map((e) => Math.max(0, $x(e, 0)) * t), r = 0;
	if (n.length % 2 == 1) {
		if (n.length === 1) return;
		let e = n[n.length - 1];
		n = [e + n[0], ...n.slice(1, -1)], r = e;
	}
	if (!n.every((e) => e === 0) && !n.every((e, t) => t % 2 == 0 || e === 0)) return {
		dashes: n,
		offset: r
	};
}
var TC = (e) => e.dashes.reduce((e, t) => e + t, 0);
function EC(e, t, n, r) {
	let i = 2 * TC(e) + r, a = Math.min(Math.max(t, i), n), o = i > a ? (a - r) / (i - r) : 1;
	return {
		width: a,
		pattern: o === 1 ? e : {
			dashes: e.dashes.map((e) => e * o),
			offset: e.offset * o
		}
	};
}
var DC = 11;
function OC(e, t, n, r, i = "LineString") {
	if (t.original.paint?.["line-gradient"] === void 0) return;
	let a = [];
	for (let n = 0; n < DC; n++) {
		let r = n / 10, o = HS(t.original, "paint", "line-gradient", {
			zoom: t.zoom,
			properties: t.properties,
			geometryType: i,
			globals: { lineProgress: r }
		});
		if (o === void 0) return;
		let s = rS(o);
		a.push(qg(e, "stop", {
			offset: r,
			"stop-color": s.color,
			"stop-opacity": s.opacity
		}));
	}
	let o = Zg("line-gradient");
	return {
		id: o,
		element: qg(e, "linearGradient", {
			id: o,
			gradientUnits: "userSpaceOnUse",
			x1: n,
			y1: 0,
			x2: r,
			y2: 0
		}, a)
	};
}
function kC(e, t) {
	let n = Qx(eS(e, "line-width", 1), .5, t), r = Math.max(0, eS(e, "line-gap-width", 0));
	if (r > 0 && 2 * n + r > t) {
		let e = t / (2 * n + r);
		n = Math.max(.5, n * e), r = Math.max(0, t - 2 * n);
	}
	let i = (r > 0 ? [-(r + n) / 2, (r + n) / 2] : [0]).map((e) => Qx(iS(t / 2 + e, n), n / 2, t - n / 2));
	return {
		width: n,
		gap: r,
		centers: i
	};
}
var AC = class extends aS {
	type = "line";
	geometryType = "LineString";
	classificationAxes = [
		["paint", "line-color"],
		["paint", "line-pattern"],
		["paint", "line-width"],
		["paint", "line-dasharray"]
	];
	async render(e, t) {
		let n = t.swatch, { width: r, centers: i } = kC(e, n.height), a = await this.patternLines(e, t, r, i);
		if (a) return a;
		let o = String(e.layout["line-cap"] ?? "butt"), s = o === "butt" ? 0 : r, c = wC(e.paint["line-dasharray"], r), l = n.width;
		if (c) {
			let e = EC(c, n.width, Math.max(n.width, n.maxSize * 2), s);
			l = e.width, c = e.pattern;
		}
		let [u, d] = [s / 2, l - s / 2], f = t.createSwatch(l, n.height), p = this.stroke(e, t, u, d);
		f.define(p.defs);
		for (let t of i) f.add(f.el("line", {
			x1: u,
			y1: t,
			x2: d,
			y2: t,
			...p.attrs,
			"stroke-width": r,
			"stroke-linecap": o,
			"stroke-linejoin": String(e.layout["line-join"] ?? "miter"),
			"stroke-dasharray": c?.dashes.map(Gg).join(" "),
			"stroke-dashoffset": c && c.offset > 0 ? c.offset : void 0
		}));
		return f.build();
	}
	alpha(e) {
		return tS(e.paint["line-opacity"], nS(e));
	}
	stroke(e, t, n, r) {
		let i = this.alpha(e), a = OC(t.document, e, n, r, this.geometryType);
		if (a) return {
			attrs: {
				stroke: `url(#${a.id})`,
				"stroke-opacity": i
			},
			defs: a.element
		};
		let o = rS(e.paint["line-color"], i);
		return {
			attrs: {
				stroke: o.color,
				"stroke-opacity": o.opacity
			},
			defs: void 0
		};
	}
	async patternLines(e, t, n, r) {
		let i = t.createSwatch(t.swatch.width, t.swatch.height);
		for (let a of r) {
			let r = await t.pattern(e.paint["line-pattern"], (e) => ({
				width: e.width * n / e.height,
				height: n,
				y: a - n / 2
			}));
			if (!r) return;
			i.define(r.defs).add(i.el("rect", {
				x: 0,
				y: a - n / 2,
				width: t.swatch.width,
				height: n,
				fill: r.paint,
				"fill-opacity": this.alpha(e)
			}));
		}
		return i.build();
	}
}, jC = (e, t, n) => Math.min(n, Math.max(t, e));
function MC(e) {
	let t = $x(e["raster-hue-rotate"], 0) * Math.PI / 180, [n, r] = [Math.sin(t), Math.cos(t)], i = jC($x(e["raster-saturation"], 0), -1, 1), a = jC($x(e["raster-contrast"], 0), -1, 1);
	return {
		spin: [
			(2 * r + 1) / 3,
			(-Math.sqrt(3) * n - r + 1) / 3,
			(Math.sqrt(3) * n - r + 1) / 3
		],
		saturation: i > 0 ? 1 - 1 / (1.001 - i) : -i,
		contrast: a > 0 ? 1 / (1 - Math.min(a, .999)) : 1 + a,
		brightnessLow: jC($x(e["raster-brightness-min"], 0), 0, 1),
		brightnessHigh: jC($x(e["raster-brightness-max"], 1), 0, 1)
	};
}
function NC(e) {
	let t = MC(e), [n, r, i] = t.spin, a = [
		[
			n,
			r,
			i
		],
		[
			i,
			n,
			r
		],
		[
			r,
			i,
			n
		]
	], o = (t.brightnessHigh - t.brightnessLow) * t.contrast, s = (t.brightnessHigh - t.brightnessLow) * .5 * (1 - t.contrast) + t.brightnessLow, c = [];
	for (let e = 0; e < 3; e++) {
		for (let n = 0; n < 3; n++) c.push(o * ((1 - t.saturation) * a[e][n] + t.saturation / 3));
		c.push(0, s);
	}
	c.push(0, 0, 0, 1, 0);
	let l = [
		1,
		0,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		1,
		0
	];
	return c.every((e, t) => Math.abs(e - l[t]) < 1e-9) ? void 0 : c;
}
var PC = [
	"#8fb3c9",
	"#a7c49a",
	"#c9b48f",
	"#b9c7a3",
	"#9fb5a0",
	"#c4bfa9"
];
function FC(e, t, n) {
	let r = [];
	for (let i = 0; i < 2; i++) for (let a = 0; a < 3; a++) r.push(qg(e, "rect", {
		x: a * t / 3,
		y: i * n / 2,
		width: t / 3,
		height: n / 2,
		fill: PC[(i * 3 + a) % PC.length]
	}));
	return qg(e, "g", { "data-placeholder": "raster" }, r);
}
var IC = 4e3;
function LC(e) {
	let t = e.defaultView?.Image;
	if (typeof t == "function") return (e) => new Promise((n) => {
		let r = new t(), i = setTimeout(() => n(!1), IC);
		r.onload = () => {
			clearTimeout(i), n(!0);
		}, r.onerror = () => {
			clearTimeout(i), n(!1);
		}, r.src = e;
	});
}
function RC(e, t, n) {
	return t ? e.memo(`image-loads|${n}`, () => t(n).then((e) => e === !0, () => !1)) : Promise.resolve(void 0);
}
function zC(e) {
	if (typeof e != "string" || e.trim() === "" || !Ag(e)) return !1;
	let t = /^\s*([a-z][a-z0-9+.-]*):/i.exec(e)?.[1]?.toLowerCase();
	return t === void 0 ? !/^\s*[^/?#]*:/.test(e) : t === "http" || t === "https" || t === "blob" || t === "data" && /^\s*data:image\//i.test(e);
}
var BC = 85.051129, VC = 20037508.342789244, HC = (e, t, n) => Math.min(n, Math.max(t, e));
function UC(e, t, n) {
	let r = 2 ** n, i = ((e + 180) % 360 + 360) % 360 - 180, a = HC(t, -85.051129, BC) * Math.PI / 180, o = Math.floor((i + 180) / 360 * r), s = Math.floor((1 - Math.log(Math.tan(a) + 1 / Math.cos(a)) / Math.PI) / 2 * r);
	return {
		x: HC(o, 0, r - 1),
		y: HC(s, 0, r - 1)
	};
}
function WC(e, t) {
	if (!t || t.length !== 4 || !t.every(Number.isFinite)) return e;
	let [n, r, i, a] = t, [o, s] = e;
	return o >= n && o <= i && s >= r && s <= a ? e : [(n + i) / 2, (r + a) / 2];
}
function GC(e, t, n = {}) {
	let r = n.tileSize && n.tileSize > 0 ? n.tileSize : 512, i = HC(n.minzoom ?? 0, 0, 22), a = HC(n.maxzoom ?? 22, i, 22), o = HC(Math.round((Number.isFinite(t) ? t : 0) + Math.log2(512 / r)), i, a), [s, c] = WC(e, n.bounds);
	return {
		z: o,
		...UC(s, c, o)
	};
}
function KC({ z: e, x: t, y: n }) {
	let r = "";
	for (let i = e; i > 0; i--) {
		let e = 1 << i - 1;
		r += (t & e ? 1 : 0) + (n & e ? 2 : 0);
	}
	return r;
}
function qC({ z: e, x: t, y: n }) {
	let r = 2 * VC / 2 ** e, i = 2 ** e - n - 1;
	return [
		-20037508.342789244 + t * r,
		-20037508.342789244 + i * r,
		-20037508.342789244 + (t + 1) * r,
		-20037508.342789244 + (i + 1) * r
	].join(",");
}
function JC(e, t, n, r) {
	let i = r === "tms" ? 2 ** t.z - t.y - 1 : t.y;
	return e.replace(/{prefix}/g, (t.x % 16).toString(16) + (t.y % 16).toString(16)).replace(/{z}/g, String(t.z)).replace(/{x}/g, String(t.x)).replace(/{y}/g, String(i)).replace(/{ratio}/g, n > 1 ? "@2x" : "").replace(/{quadkey}/g, KC(t)).replace(/{bbox-epsg-3857}/g, () => qC(t)).replace(/{bbox}/g, () => qC(t));
}
function YC(e, t) {
	if (!e || typeof e != "object") return;
	let n = e;
	if (n.type === "image") return typeof n.url == "string" ? n.url : void 0;
	if (n.type !== "raster") return;
	let r = Array.isArray(n.tiles) ? n.tiles[0] : void 0;
	if (typeof r == "string") return JC(r, GC(t.center, t.zoom, n), t.pixelRatio, n.scheme);
}
async function XC(e, t) {
	if (typeof e != "string") return;
	let n = t.sources[e], r = YC(n, t);
	if (r === void 0) return;
	let i;
	try {
		i = (t.resolveUrl ? await t.resolveUrl(r, n) : void 0) ?? r;
	} catch {
		return;
	}
	return zC(i) ? i : void 0;
}
var ZC = class {
	context;
	constructor(e) {
		this.context = e;
	}
	imageUrl(e) {
		return XC(e, this.context);
	}
	loads(e) {
		return RC(this.context.cache, this.context.loadImage, e);
	}
}, QC = "rgba(128,128,128,0.12)";
function $C(e, t) {
	let n = NC(t);
	if (!n) return;
	let r = Zg("raster-filter");
	return {
		id: r,
		element: e.el("filter", {
			id: r,
			"color-interpolation-filters": "sRGB"
		}, [e.el("feColorMatrix", {
			type: "matrix",
			values: n.map((e) => +e.toFixed(6)).join(" ")
		})])
	};
}
var ew = class extends aS {
	type = "raster";
	async render(e, t) {
		let { width: n, height: r } = t.swatch, i = t.createSwatch(n, r), a = e.original.source, o = await t.raster.imageUrl(a), s = o ? await t.raster.loads(o) : !1;
		if (!o || s === !1) return i.add(FC(t.document, n, r)).addFrame().build();
		let c = Zg("clip"), l = $C(t.svg, e.paint);
		return i.define(i.el("clipPath", { id: c }, [i.el("rect", {
			width: n,
			height: r
		})])).define(l?.element).add(i.el("rect", {
			x: 0,
			y: 0,
			width: n,
			height: r,
			fill: QC
		})).add(i.el("image", {
			href: o,
			x: 0,
			y: 0,
			width: n,
			height: r,
			preserveAspectRatio: "xMidYMid slice",
			"clip-path": `url(#${c})`,
			opacity: tS(e.paint["raster-opacity"], nS(e)),
			filter: l ? `url(#${l.id})` : void 0
		})).addFrame().build();
	}
}, tw = "maplibre2svg-missing-icon", nw = "#888888", rw = "http://www.w3.org/1999/xhtml", iw = [
	"display: block",
	"width: 100%",
	"height: 100%",
	`background-color: var(--maplibre2svg-missing-icon-color, ${nw})`,
	"-webkit-mask: var(--maplibre2svg-missing-icon) center / contain no-repeat",
	"mask: var(--maplibre2svg-missing-icon) center / contain no-repeat"
].join("; ");
function aw(e, t, n) {
	let r = Math.min(t, n), i = Math.max(1, r / 9), a = t / 2, o = n / 2, s = i / 2, c = qg(e, "g", {
		class: `${tw}-default`,
		fill: "none",
		stroke: nw,
		"stroke-width": i,
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		style: `stroke: var(--maplibre2svg-missing-icon-color, ${nw}); fill: var(--maplibre2svg-missing-icon-fill, none)`
	}, [
		qg(e, "rect", {
			x: s,
			y: s,
			width: Math.max(1, t - i),
			height: Math.max(1, n - i),
			rx: Math.min(2 * i, r / 4)
		}),
		qg(e, "line", {
			x1: a,
			x2: a,
			y1: o - .22 * r,
			y2: o + .05 * r
		}),
		qg(e, "line", {
			x1: a,
			x2: a + .01,
			y1: o + .24 * r,
			y2: o + .24 * r
		})
	]), l = e.createElementNS(rw, "div");
	l.setAttribute("xmlns", rw), l.setAttribute("style", iw);
	let u = qg(e, "foreignObject", {
		class: `${tw}-custom`,
		x: 0,
		y: 0,
		width: t,
		height: n,
		display: "none"
	}, [l]);
	return {
		nodes: [qg(e, "g", { class: tw }, [c, u])],
		defs: [],
		width: t,
		height: n
	};
}
var ow = 14;
function sw(e, t) {
	let n = e.unresolvedTokens["icon-image"]?.template;
	return n === void 0 ? t.images.find(e.layout["icon-image"]) : t.images.findByTemplate(n, e.id);
}
function cw(e) {
	let t = e.layout["icon-image"];
	return e.unresolvedTokens["icon-image"] !== void 0 || e.unresolvedValues.includes("icon-image") || typeof t == "string" && t !== "";
}
function lw(e, t, n, r) {
	let i = e * n, a = t * n, o = Math.max(i, a) > r ? r / Math.max(i, a) : 1;
	return {
		width: i * o,
		height: a * o
	};
}
function uw(e, t, n) {
	let r = n * Math.PI / 180, [i, a] = [Math.abs(Math.cos(r)), Math.abs(Math.sin(r))];
	return {
		width: e * i + t * a,
		height: e * a + t * i
	};
}
function dw(e, t, n, r, i) {
	if (!n.image.sdf) return t.images.url(n);
	let a = {
		color: Zx(e.paint["icon-color"]),
		haloColor: Zx(e.paint["icon-halo-color"]),
		haloWidth: Math.max(0, $x(e.paint["icon-halo-width"], 0)),
		haloBlur: Math.max(0, $x(e.paint["icon-halo-blur"], 0)),
		scale: r
	}, o = u_(i.width, i.height, t.pixelRatio), s = `sdf|${JSON.stringify(a)}|${o.pixelRatio}`;
	return t.images.url(n, s, () => d_(n.image, a, o), o);
}
var fw = class {
	async draw(e, t) {
		return cw(e) ? pw(e, t) : void 0;
	}
};
async function pw(e, t) {
	let n = t.document, r = Math.max(0, $x(e.layout["icon-size"], 1)), i = sw(e, t), a = i ? Hg(i.image) : {
		width: ow,
		height: ow
	}, o = lw(a.width, a.height, r, t.swatch.maxSize), s = i ? await dw(e, t, i, r, o) : void 0, c = s ? [qg(n, "image", {
		href: s,
		x: 0,
		y: 0,
		width: o.width,
		height: o.height,
		preserveAspectRatio: "none"
	})] : aw(n, o.width, o.height).nodes, l = $x(e.layout["icon-rotate"], 0) % 360, u = uw(o.width, o.height, l);
	return {
		nodes: [qg(n, "g", {
			transform: `translate(${u.width / 2} ${u.height / 2})` + (l ? ` rotate(${l})` : "") + ` translate(${-o.width / 2} ${-o.height / 2})`,
			opacity: tS(e.paint["icon-opacity"], nS(e))
		}, c)],
		defs: [],
		width: u.width,
		height: u.height
	};
}
function mw(e) {
	let t = Array.isArray(e) && typeof e[0] == "string" ? e[0] : "", n = /\b(bold|black|heavy)\b/i.test(t), r = /\b(italic|oblique)\b/i.test(t), i = t.replace(/\b(regular|semi|bold|black|heavy|medium|light|italic|oblique|semibold|book)\b/gi, "").replace(/\s+/g, " ").trim();
	return {
		family: i ? `'${i}', sans-serif` : "sans-serif",
		weight: n ? "bold" : void 0,
		style: r ? "italic" : void 0
	};
}
var hw = class {
	buf;
	pos = 0;
	end;
	constructor(e) {
		this.buf = e, this.end = e.length;
	}
	get done() {
		return this.pos >= this.end;
	}
	readVarint() {
		let e = 0, t = 1;
		for (let n = 0; n < 10; n++) {
			if (this.pos >= this.end) throw Error("pbf: truncated varint");
			let n = this.buf[this.pos++];
			if (e += (n & 127) * t, n < 128) return e;
			t *= 128;
		}
		throw Error("pbf: varint too long");
	}
	readSVarint() {
		let e = this.readVarint();
		return e % 2 == 1 ? (e + 1) / -2 : e / 2;
	}
	readBytes() {
		let e = this.readVarint(), t = this.pos;
		if (this.pos += e, this.pos > this.end) throw Error("pbf: truncated bytes");
		return this.buf.subarray(t, this.pos);
	}
	readTag() {
		let e = this.readVarint();
		return {
			field: Math.floor(e / 8),
			type: e % 8
		};
	}
	skip(e) {
		if (e === 0) this.readVarint();
		else if (e === 2) this.readBytes();
		else if (e === 1) this.pos += 8;
		else if (e === 5) this.pos += 4;
		else throw Error(`pbf: unknown wire type ${e}`);
	}
};
function gw(e) {
	let t = {
		id: 0,
		bitmap: /* @__PURE__ */ new Uint8Array(),
		width: 0,
		height: 0,
		left: 0,
		top: 0,
		advance: 0
	};
	for (; !e.done;) {
		let { field: n, type: r } = e.readTag();
		n === 1 && r === 0 ? t.id = e.readVarint() : n === 2 && r === 2 ? t.bitmap = e.readBytes() : n === 3 && r === 0 ? t.width = e.readVarint() : n === 4 && r === 0 ? t.height = e.readVarint() : n === 5 && r === 0 ? t.left = e.readSVarint() : n === 6 && r === 0 ? t.top = e.readSVarint() : n === 7 && r === 0 ? t.advance = e.readVarint() : e.skip(r);
	}
	return t;
}
function _w(e, t) {
	for (; !e.done;) {
		let { field: n, type: r } = e.readTag();
		if (n === 3 && r === 2) {
			let n = gw(new hw(e.readBytes())), r = n.width > 0 ? (n.width + 6) * (n.height + 6) : 0;
			n.bitmap.length === r && t.set(n.id, n);
		} else e.skip(r);
	}
}
function vw(e) {
	let t = new hw(e instanceof Uint8Array ? e : new Uint8Array(e)), n = /* @__PURE__ */ new Map();
	for (; !t.done;) {
		let { field: e, type: r } = t.readTag();
		e === 1 && r === 2 ? _w(new hw(t.readBytes()), n) : t.skip(r);
	}
	return n;
}
function yw(e, t, n = 0) {
	let r = [], i = 0;
	for (let a of e) {
		let e = t.get(a);
		if (!e) return;
		e.width > 0 && e.height > 0 && r.push({
			glyph: e,
			x: i + e.left - 3,
			y: -e.top - 3
		}), i += e.advance + n * 24;
	}
	if (r.length === 0) return;
	let a = {
		left: Infinity,
		top: Infinity,
		right: -Infinity,
		bottom: -Infinity
	};
	for (let { glyph: e, x: t, y: n } of r) a.left = Math.min(a.left, t), a.top = Math.min(a.top, n), a.right = Math.max(a.right, t + e.width + 6), a.bottom = Math.max(a.bottom, n + e.height + 6);
	return {
		glyphs: r,
		...a
	};
}
var bw = async (e) => {
	let t = await fetch(e);
	if (!t.ok) throw Error(`glyphs: ${t.status} ${e}`);
	return t.arrayBuffer();
};
function xw(e, t, n) {
	return e.memo(`glyphs|${n}`, async () => {
		try {
			return vw(await t(n));
		} catch {
			return;
		}
	});
}
function Sw(e, t) {
	let n = t / 24;
	return {
		width: (e.right - e.left) * n,
		height: (e.bottom - e.top) * n
	};
}
function Cw(e, t, n) {
	let r = t / 24 * n;
	return {
		width: Math.max(1, Math.ceil((e.right - e.left) * r)),
		height: Math.max(1, Math.ceil((e.bottom - e.top) * r))
	};
}
function ww(e, t, n, r) {
	let i = t / 24 * n, { width: a, height: o } = Cw(e, t, n), s = new Float32Array(a * o);
	for (let { glyph: t, x: n, y: r } of e.glyphs) {
		let o = {
			data: t.bitmap,
			width: t.width + 6,
			height: t.height + 6,
			stride: 1,
			channel: 0
		};
		n_(o, s, a, {
			left: (n - e.left) * i,
			top: (r - e.top) * i,
			width: o.width * i,
			height: o.height * i
		});
	}
	return {
		pixels: s_(s, {
			...r,
			scale: t / 24
		}, n),
		width: a,
		height: o
	};
}
function Tw(e) {
	let t = Math.floor(e / 256) * 256;
	return `${t}-${t + 255}`;
}
function Ew(e, t, n) {
	let r = t.map((e) => encodeURIComponent(e)).join(",");
	return e.replace("{fontstack}", r).replace("{range}", Tw(n));
}
async function Dw(e, t) {
	let n = await Ow(e, e.fontStack, t);
	return n || e.fontStack.length < 2 ? n : Ow(e, e.fontStack.slice(0, 1), t);
}
async function Ow(e, t, n) {
	let r = [...new Set(n.map((n) => Ew(e.template, t, n)))], i = await Promise.all(r.map((t) => xw(e.cache, e.fetchGlyphs, t)));
	if (i.some((e) => e === void 0)) return;
	let a = /* @__PURE__ */ new Map();
	for (let e of i) for (let [t, n] of e ?? []) a.set(t, n);
	return a;
}
function kw(e, t, n) {
	for (let r = e.length; r > 0; r--) {
		let i = yw(e.slice(0, r), t, n.letterSpacing);
		if (!i) return;
		let a = Math.min(n.textSize, n.maxSize * 24 / (i.bottom - i.top));
		if (Sw(i, a).width <= n.maxSize * 4 || r === 1) return {
			layout: i,
			size: a
		};
	}
}
async function Aw(e) {
	try {
		let t = [...e.text].map((e) => e.codePointAt(0)), n = await Dw(e, t);
		if (!n) return;
		let r = kw(t, n, e);
		return r ? await jw(e, r.layout, r.size) : void 0;
	} catch {
		return;
	}
}
async function jw(e, t, n) {
	let r = [
		"text",
		e.template,
		e.fontStack.join(","),
		JSON.stringify(t.glyphs.map((e) => [e.glyph.id, e.x])),
		n,
		e.pixelRatio,
		JSON.stringify(e.style)
	].join("|"), i = Cw(t, n, e.pixelRatio), a = await Pg(e.cache, e.encode, r, i, () => ww(t, n, e.pixelRatio, e.style).pixels);
	if (!a) return;
	let o = Sw(t, n);
	return {
		href: a,
		width: o.width,
		height: o.height
	};
}
var Mw = class {
	#e;
	constructor(e) {
		this.#e = e;
	}
	render(e) {
		return Aw({
			...e,
			...this.#e
		});
	}
};
function Nw(e, t) {
	return t === "uppercase" ? e.toUpperCase() : t === "lowercase" ? e.toLowerCase() : e;
}
function Pw(e, t) {
	let n = Intl.Segmenter;
	return n ? [...new n(void 0, { granularity: "grapheme" }).segment(e)].slice(0, t).map((e) => e.segment).join("") : [...e].slice(0, t).join("");
}
function Fw(e, t, n = "Aa") {
	let r = (typeof e == "string" ? e : "").split(/\r?\n/).map((e) => e.trim()).find((e) => e !== "");
	return Nw((r ? Pw(r, 12).trim() : "") || n, t);
}
function Iw(e, t) {
	return [
		e.style,
		e.weight,
		`${t}px`,
		e.family
	].filter(Boolean).join(" ");
}
function Lw(e) {
	let t = /* @__PURE__ */ new Map(), n;
	return (r, i) => {
		let a = `${i}|${r}`;
		if (t.has(a)) return t.get(a);
		let o;
		try {
			if (n ??= e.createElement("canvas").getContext?.("2d") ?? null, n) {
				n.font = i;
				let e = n.measureText(r).width;
				o = Number.isFinite(e) && e > 0 ? e : void 0;
			}
		} catch {
			n = null;
		}
		return t.set(a, o), o;
	};
}
function Rw(e) {
	let t = e.codePointAt(0) ?? 0;
	return t >= 4352 && (t <= 4447 || t >= 11904 && t <= 42191 || t >= 44032 && t <= 55203 || t >= 63744 && t <= 64255 || t >= 65280 && t <= 65376 || t >= 131072) ? 1 : /[\s.,:;'|!il]/.test(e) ? .3 : /[A-Z0-9mwMW]/.test(e) ? .68 : .56;
}
function zw(e) {
	return (t, n) => {
		try {
			let r = e?.(t, n);
			return typeof r == "number" && Number.isFinite(r) && r >= 0 ? r : void 0;
		} catch {
			return;
		}
	};
}
var Bw = 1.25, Vw = .95;
function Hw(e, t) {
	let n = [...e.text], r = e.letterSpacing * e.size * Math.max(0, n.length - 1), i = t?.(e.text, Iw(mw(e.fontStack), e.size));
	if (i !== void 0) return {
		width: i + r,
		estimated: !1
	};
	let a = n.reduce((e, t) => e + Rw(t), 0);
	return {
		width: e.size * a + r,
		estimated: !0
	};
}
function Uw(e, t, n) {
	let r = mw(t.fontStack), i = Math.max(0, t.halo.width), a = Hw(t, n), o = a.width + 2 * i, s = t.size * Bw + 2 * i, c = qg(e, "text", {
		x: i,
		y: i + t.size * Vw,
		textLength: a.estimated && a.width > 0 ? a.width : void 0,
		lengthAdjust: a.estimated ? "spacing" : void 0,
		"font-family": r.family,
		"font-weight": r.weight,
		"font-style": r.style,
		"font-size": t.size,
		"letter-spacing": t.letterSpacing ? `${t.letterSpacing}em` : void 0,
		fill: t.color.color,
		"fill-opacity": t.color.opacity,
		stroke: i > 0 ? t.halo.color : void 0,
		"stroke-opacity": i > 0 ? t.halo.opacity : void 0,
		"stroke-width": i > 0 ? 2 * i : void 0,
		"stroke-linejoin": i > 0 ? "round" : void 0,
		"paint-order": i > 0 ? "stroke" : void 0
	});
	return c.textContent = t.text, {
		nodes: [c],
		defs: [],
		width: o,
		height: s
	};
}
function Ww(e) {
	let t = e.original.layout?.["text-field"];
	return t != null && t !== "";
}
var Gw = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
function Kw(e, t) {
	let n = Math.max(0, $x(e.paint["text-halo-width"], 0));
	return {
		text: Fw(e.layout["text-field"], e.layout["text-transform"], t.text.sampleText),
		fontStack: Gw(e.layout["text-font"]),
		size: Qx($x(e.layout["text-size"], 16), 1, t.swatch.maxSize),
		letterSpacing: $x(e.layout["text-letter-spacing"], 0),
		color: rS(e.paint["text-color"]),
		halo: {
			...rS(e.paint["text-halo-color"]),
			width: n
		}
	};
}
async function qw(e, t, n) {
	let r = t.text.glyphs, i = n.fontStack;
	if (!r || i.length === 0) return;
	let a = await r.render({
		text: n.text,
		fontStack: i,
		textSize: n.size,
		letterSpacing: n.letterSpacing,
		style: {
			color: Zx(e.paint["text-color"]),
			haloColor: Zx(e.paint["text-halo-color"]),
			haloWidth: n.halo.width,
			haloBlur: Math.max(0, $x(e.paint["text-halo-blur"], 0))
		},
		maxSize: t.swatch.maxSize
	});
	if (a) return {
		nodes: [qg(t.document, "image", {
			href: a.href,
			x: 0,
			y: 0,
			width: a.width,
			height: a.height,
			preserveAspectRatio: "none"
		})],
		defs: [],
		width: a.width,
		height: a.height
	};
}
var Jw = class {
	async draw(e, t) {
		return Ww(e) ? Yw(e, t) : void 0;
	}
};
async function Yw(e, t) {
	let n = Kw(e, t), r = await qw(e, t, n) ?? Uw(t.document, n, t.text.measure), i = qg(t.document, "g", { opacity: tS(e.paint["text-opacity"], nS(e)) }, r.nodes);
	return {
		...r,
		nodes: [i]
	};
}
var Xw = 4, Zw = class extends aS {
	type = "symbol";
	geometryType = "Point";
	classificationAxes = [
		["layout", "icon-image"],
		["paint", "icon-color"],
		["paint", "text-color"],
		["layout", "icon-size"],
		["layout", "text-size"]
	];
	parts = [new fw(), new Jw()];
	async render(e, t) {
		let n = [];
		for (let r of this.parts) {
			let i = await r.draw(e, t);
			if (i) {
				n.push(i);
				break;
			}
		}
		if (n.length === 0) return uS(t);
		let r = n.reduce((e, t) => e + t.width, 0) + Xw * (n.length - 1), i = Math.max(...n.map((e) => e.height)), a = Math.max(t.swatch.width, Math.ceil(r) + 2), o = Math.max(t.swatch.height, Math.ceil(i) + 2), s = t.createSwatch(a, o), c = (a - r) / 2;
		for (let e of n) {
			let t = (o - e.height) / 2;
			s.define(...e.defs), s.add(s.el("g", { transform: `translate(${Gg(c)} ${Gg(t)})` }, e.nodes)), c += e.width + Xw;
		}
		return s.build();
	}
};
function Qw() {
	return [
		new hS(),
		new AC(),
		new lS(),
		new wS(),
		new sS(),
		new Zw(),
		new ew(),
		new CC(),
		new ZS(),
		new fS()
	];
}
var $w = class e {
	#e = /* @__PURE__ */ new Map();
	#t;
	constructor(e = [], t = new dS()) {
		this.#t = t;
		for (let t of e) this.register(t);
	}
	static withDefaults(t = []) {
		return new e([...Qw(), ...t]);
	}
	register(e) {
		return this.#e.set(e.type, e), this;
	}
	get(e) {
		return this.#e.get(e) ?? this.#t;
	}
	has(e) {
		return this.#e.has(e);
	}
	get types() {
		return [...this.#e.keys()];
	}
	geometryTypeOf = (e) => this.get(e).geometryType;
}, eT = /* @__PURE__ */ new Set([
	"to-string",
	"to-number",
	"to-boolean",
	"number",
	"string",
	"boolean",
	"downcase",
	"upcase"
]), tT = /* @__PURE__ */ new Set([
	"geometry-type",
	"id",
	"properties"
]), nT = (e, t) => Array.isArray(e) && typeof e[0] == "string" && (t === void 0 || e[0] === t);
function rT(e) {
	return nT(e, "literal") ? e[1] : e;
}
var iT = (e) => e.length === 2;
function aT(e) {
	let t = e;
	for (; nT(t) && eT.has(t[0]);) t = t[1];
	if (nT(t, "get") && iT(t) && typeof t[1] == "string") return t[1];
}
var oT = /* @__PURE__ */ new Set();
function sT(e, t = /* @__PURE__ */ new Map(), n = oT) {
	if (!nT(e) || e[0] === "literal") return !1;
	let r = e[0];
	return n.has(r) ? !0 : r === "var" ? sT(t.get(e[1]), t, n) : (r === "get" || r === "has") && iT(e) || tT.has(r) ? !0 : e.slice(1).some((e) => sT(e, t, n));
}
function cT(e, t) {
	return !nT(e) || e[0] === "literal" || t.size === 0 ? e : e[0] === "var" && t.has(e[1]) ? t.get(e[1]) : e.map((e, n) => n === 0 ? e : cT(e, t));
}
function lT(e, t, n) {
	if (t.length === 0) return n;
	if (!Array.isArray(e)) return e;
	let [r, ...i] = t;
	return e.map((e, t) => t === r ? lT(e, i, n) : e);
}
function uT(e, t = /* @__PURE__ */ new Set()) {
	if (!nT(e) || e[0] === "literal") return t;
	(e[0] === "get" || e[0] === "has") && e.length === 2 && typeof e[1] == "string" && t.add(e[1]);
	for (let n of e.slice(1)) uT(n, t);
	return t;
}
var dT = {
	Point: "Point",
	MultiPoint: "Point",
	LineString: "LineString",
	MultiLineString: "LineString",
	Polygon: "Polygon",
	MultiPolygon: "Polygon"
}, fT = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean", pT = {
	number: "number",
	string: "string",
	boolean: "boolean"
};
function mT(e, t) {
	if (nT(e, "get") && e.length === 2 && typeof e[1] == "string") return e[1];
	if (nT(e) && pT[e[0]] === typeof t) return mT(e[1], t);
}
var hT = /* @__PURE__ */ new Set(["$id", "$type"]);
function gT(e, t, n, r) {
	if (fT(n)) {
		if (r) {
			let t = dT[String(n)];
			t && (e.geometryType = t);
		} else t !== void 0 && (e.properties[t] = n);
	}
}
function _T(e, [, t, n]) {
	if (typeof t == "string" && !Array.isArray(n)) t === "$type" ? gT(e, void 0, n, !0) : hT.has(t) || gT(e, t, n, !1);
	else for (let [r, i] of [[t, n], [n, t]]) {
		if (nT(r, "geometry-type")) return gT(e, void 0, rT(i), !0);
		let t = rT(i), n = mT(r, t);
		if (n !== void 0 && !Array.isArray(t)) return gT(e, n, t, !1);
	}
}
function vT(e, t) {
	let [, n, ...r] = t;
	if (typeof n == "string") {
		n === "$type" ? gT(e, void 0, r[0], !0) : hT.has(n) || gT(e, n, r[0], !1);
		return;
	}
	let i = rT(r[0]);
	if (Array.isArray(i)) {
		if (nT(n, "geometry-type")) return gT(e, void 0, i[0], !0);
		gT(e, mT(n, i[0]), i[0], !1);
	}
}
function yT(e, t) {
	for (let n = 2; n < t.length - 1; n += 2) {
		if (t[n + 1] !== !0) continue;
		let r = Array.isArray(t[n]) ? t[n][0] : t[n];
		return nT(t[1], "geometry-type") ? gT(e, void 0, r, !0) : gT(e, mT(t[1], r), r, !1);
	}
}
function bT(e, t) {
	if (nT(t)) switch (t[0]) {
		case "all":
			for (let n of t.slice(1)) bT(e, n);
			return;
		case "==":
			t.length === 3 && _T(e, t);
			return;
		case "in":
			t.length >= 3 && vT(e, t);
			return;
		case "match":
			yT(e, t);
			return;
		default: return;
	}
}
function xT(e) {
	let t = { properties: {} };
	try {
		bT(t, e);
	} catch {}
	return t;
}
var ST = /* @__PURE__ */ new Set([
	"interpolate",
	"interpolate-hcl",
	"interpolate-lab"
]);
function CT(e, t) {
	let n = e[0];
	if (n === "step" && nT(e[1], "zoom")) {
		let n = 2;
		for (let r = 3; r < e.length - 1; r += 2) t >= Number(e[r]) && (n = r + 1);
		return [{
			index: n,
			distance: 0
		}];
	}
	if (ST.has(n) && nT(e[2], "zoom")) {
		let n = [];
		for (let t = 3; t < e.length - 1; t += 2) n.push({
			index: t + 1,
			zoom: Number(e[t])
		});
		if (n.length === 0) return;
		let r = (e) => ({
			index: e.index,
			distance: Math.abs(t - e.zoom)
		}), i = n.find((e) => e.zoom === t);
		if (i) return [r(i)];
		if (t <= n[0].zoom) return [r(n[0])];
		let a = n[n.length - 1];
		if (t >= a.zoom) return [r(a)];
		let o = n.findIndex((e) => e.zoom > t);
		return [r(n[o - 1]), r(n[o])];
	}
}
var wT = /* @__PURE__ */ new Set([
	"interpolate",
	"interpolate-hcl",
	"interpolate-lab"
]);
function TT(e) {
	if (e === "match" || e === "step") return 1;
	if (wT.has(e)) return 2;
}
function ET(e) {
	return nT(e, "==") && e.length === 3 && (nT(e[1], "typeof") || nT(e[2], "typeof"));
}
function DT(e) {
	let t = [];
	for (let n = 1; n < e.length - 1; n += 2) t.push(e[n]);
	return t;
}
function OT(e, t, n) {
	let r = e[0], i = TT(r);
	if (i !== void 0) return sT(e[i], t, n) ? r === "match" ? "match" : r === "step" ? "step" : "interpolate" : void 0;
	if (r === "case") {
		let r = DT(e).filter((e) => sT(e, t, n));
		if (r.length > 0 && !r.every(ET)) return "case";
	}
}
function kT(e, t, n, r) {
	let i = new Map(n);
	for (let n = 1; n < e.length - 1; n += 2) {
		let a = r(e[n + 1], [...t, n + 1], i);
		if (a.length > 0) return a;
		i.set(e[n], cT(e[n + 1], i));
	}
	return r(e[e.length - 1], [...t, e.length - 1], i);
}
function AT(e, t, n = /* @__PURE__ */ new Set()) {
	let r = (e, i, a) => {
		if (!nT(e) || e[0] === "literal") return [];
		let o = OT(e, a, n);
		if (o) return [{
			kind: o,
			node: e,
			resolved: cT(e, a),
			path: i
		}];
		if (e[0] === "let") return kT(e, i, a, r);
		let s = CT(e, t);
		if (s) return MT(s.map((t) => ({
			...t,
			nodes: r(e[t.index], [...i, t.index], a)
		})));
		for (let t = 1; t < e.length; t++) {
			let n = r(e[t], [...i, t], a);
			if (n.length > 0) return n;
		}
		return [];
	};
	return r(e, [], /* @__PURE__ */ new Map());
}
function jT(e) {
	let t = TT(e.resolved[0]), n = t === void 0 ? DT(e.resolved) : e.resolved[t];
	return `${e.kind}:${JSON.stringify(n)}`;
}
function MT(e) {
	let t = e.filter((e) => e.nodes.length > 0);
	if (t.length < 2) return t[0]?.nodes ?? [];
	let [n, r] = t;
	return n.nodes.length === 1 && r.nodes.length === 1 && jT(n.nodes[0]) === jT(r.nodes[0]) ? [{
		...n.nodes[0],
		distance: n.distance
	}, {
		...r.nodes[0],
		distance: r.distance
	}] : r.distance < n.distance ? r.nodes : n.nodes;
}
function NT(e) {
	return typeof e == "number" ? e + 1 : typeof e == "boolean" ? !e : typeof e == "string" ? `${e}_` : 0;
}
function PT(e) {
	let t = e[0] ?? 0;
	for (let n = 0; n < e.length + 1 && e.includes(t); n++) t = NT(t);
	return t;
}
function FT(e) {
	let [, t, n] = e;
	if (e.length !== 3) return;
	let r = aT(t);
	if (r !== void 0 && !Array.isArray(rT(n))) return {
		field: r,
		value: rT(n),
		swapped: !1
	};
	let i = aT(n);
	if (i !== void 0 && !Array.isArray(rT(t))) return {
		field: i,
		value: rT(t),
		swapped: !0
	};
}
var IT = {
	"<": ">",
	"<=": ">=",
	">": "<",
	">=": "<="
}, LT = {
	"<": ">=",
	"<=": ">",
	">": "<=",
	">=": "<"
};
function RT(e, t) {
	if (typeof t == "number") return e === "<" ? t - 1 : e === ">" ? t + 1 : t;
	if (typeof t == "string") return e === "<" ? "" : e === ">" ? `${t}~` : t;
}
function zT(e, t) {
	let n = FT(e);
	if (n) return { [n.field]: t ? n.value : NT(n.value) };
}
function BT(e, t) {
	let n = FT(e);
	if (!n) return;
	let r = e[0];
	n.swapped && (r = IT[r]), t && (r = LT[r]);
	let i = RT(r, n.value);
	return i === void 0 ? void 0 : { [n.field]: i };
}
function VT(e, t) {
	let n = aT(e[1]), r = rT(e[2]);
	if (n !== void 0) {
		if (Array.isArray(r)) return r.length === 0 ? t ? { [n]: 0 } : void 0 : { [n]: t ? PT(r) : r[0] };
		if (typeof r == "string") return { [n]: t ? `${r}_` : r };
	}
}
function HT(e) {
	if (!e.some((e) => e === void 0)) return Object.assign({}, ...e);
}
var UT = (e) => e.find((e) => e !== void 0);
function WT(e, t = !1) {
	if (typeof e == "boolean") return e === t ? void 0 : {};
	let n = aT(e);
	if (n !== void 0) return { [n]: !t };
	if (!nT(e)) return;
	let r = e.slice(1);
	switch (e[0]) {
		case "==": return zT(e, !t);
		case "!=": return zT(e, t);
		case "<":
		case "<=":
		case ">":
		case ">=": return BT(e, t);
		case "in": return VT(e, t);
		case "has": return e.length !== 2 || typeof e[1] != "string" ? void 0 : { [e[1]]: !t || void 0 };
		case "!": return WT(e[1], !t);
		case "all": return t ? UT(r.map((e) => WT(e, !0))) : HT(r.map((e) => WT(e)));
		case "any": return t ? HT(r.map((e) => WT(e, !0))) : UT(r.map((e) => WT(e)));
		default: return;
	}
}
function GT(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function KT(e, t, n) {
	return OS(e, {
		zoom: n.zoom,
		properties: GT({
			...n.base,
			...t
		}),
		geometryType: n.geometryType
	});
}
function qT(e, t, n, r) {
	if (!t) return !1;
	let i = KT(e, t, n);
	return i !== void 0 && r(i.value);
}
function JT(e, t, n) {
	for (let r = 0; r < e.length; r++) {
		let i = KT(e[r], t, n);
		if (i === void 0 || typeof i.value != "boolean") return;
		if (i.value) return r;
	}
	return -1;
}
function YT(e, t) {
	let n = t === -1 ? {} : WT(e[t]);
	if (n === void 0) return [];
	let r = (t === -1 ? e : e.slice(0, t)).map((e) => WT(e, !0)).filter((e) => e !== void 0), i = (e) => Object.assign({}, ...e, n);
	return [
		i(r),
		i([...r].reverse()),
		...r.map((e) => i([e])),
		n
	];
}
function XT(e, t, n) {
	return YT(e, t).find((r) => JT(e, r, n) === t);
}
function ZT(e, t) {
	let n = e.resolved, r = [];
	for (let e = 1; e < n.length - 1; e += 2) r.push(n[e]);
	let i = r.map((n, i) => {
		let a = XT(r, i, t);
		return {
			kind: "category",
			label: {
				kind: "condition",
				condition: n,
				index: i
			},
			properties: a ?? {},
			substitute: a ? void 0 : { output: e.node[2 + 2 * i] }
		};
	}), a = XT(r, -1, t);
	return i.push({
		kind: "default",
		label: { kind: "default" },
		properties: a ?? {},
		substitute: a ? void 0 : { output: e.node[e.node.length - 1] }
	}), i;
}
function QT(e, t) {
	let n = aT(e);
	return n === void 0 ? void 0 : { [n]: t };
}
function $T(e, t) {
	let n = e.resolved, r = n[1], i = e.node[e.node.length - 1], a = [], o = [];
	for (let i = 2; i < n.length - 1; i += 2) {
		let s = Array.isArray(n[i]) ? n[i] : [n[i]];
		o.push(...s);
		let c = QT(r, s[0]), l = qT(r, c, t, (e) => s.includes(e));
		a.push({
			kind: "category",
			label: {
				kind: "category",
				values: s
			},
			properties: l && c ? c : {},
			substitute: l ? void 0 : { output: e.node[i + 1] }
		});
	}
	let s = qT(r, {}, t, (e) => !o.includes(e));
	return a.push({
		kind: "default",
		label: { kind: "default" },
		properties: {},
		substitute: s ? void 0 : { output: i }
	}), a;
}
function eE(e, t) {
	let n = e.resolved, r = n[2], i = [];
	for (let a = 3; a < n.length - 1; a += 2) {
		let o = n[a], s = QT(r, o), c = qT(r, s, t, (e) => typeof e == "number" && Math.abs(e - Number(o)) < 1e-9);
		i.push({
			kind: "stop",
			label: {
				kind: "stop",
				value: o
			},
			properties: c && s ? s : {},
			substitute: c ? void 0 : { output: e.node[a + 1] }
		});
	}
	return i;
}
function tE(e, t, n) {
	return e !== void 0 && t !== void 0 ? (e + t) / 2 : t === void 0 ? e + n / 2 : t - n / 2;
}
function nE(e, t) {
	let n = e.resolved, r = n[1], i = [];
	for (let e = 3; e < n.length; e += 2) i.push(Number(n[e]));
	if (i.length === 0 || i.some((e) => !Number.isFinite(e))) return [];
	let a = i.length > 1 ? Math.min(...i.slice(1).map((e, t) => e - i[t])) : Math.abs(i[0]) || 1;
	return [void 0, ...i].map((n, o) => {
		let s = i[o], c = QT(r, tE(n, s, a)), l = qT(r, c, t, (e) => typeof e == "number" && (n === void 0 || e >= n) && (s === void 0 || e < s));
		return {
			kind: "range",
			label: {
				kind: "range",
				min: n,
				max: s
			},
			properties: l && c ? c : {},
			substitute: l ? void 0 : { output: e.node[2 + 2 * o] }
		};
	});
}
var rE = class {
	kind = "match";
	classify(e, t) {
		return $T(e, t);
	}
}, iE = class {
	kind = "case";
	classify(e, t) {
		return ZT(e, t);
	}
}, aE = class {
	kind = "step";
	classify(e, t) {
		return nE(e, t);
	}
}, oE = class {
	kind = "interpolate";
	classify(e, t) {
		return eE(e, t);
	}
};
function sE() {
	return {
		match: new rE(),
		case: new iE(),
		step: new aE(),
		interpolate: new oE()
	};
}
function cE(e, t, n) {
	if (!n.substitute) return;
	let r = lT(e.expression, t.path, n.substitute.output);
	return { [e.group]: { [e.name]: r } };
}
var lE = (e) => JSON.stringify(e.label);
function uE(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r;
	for (let i of e) for (let e of i) e.kind === "default" ? r ??= e : t.has(lE(e)) || (t.add(lE(e)), n.push(e));
	return dE(r ? [...n, r] : n);
}
function dE(e) {
	let t = e.flatMap((e) => e.label.kind === "stop" && typeof e.label.value == "number" ? [e.label.value] : []);
	if (t.length < 2) return e;
	let [n, r] = [Math.min(...t), Math.max(...t)];
	return e.map((e) => e.label.kind !== "stop" || e.label.value !== n && e.label.value !== r ? e : {
		...e,
		label: {
			...e.label,
			bound: e.label.value === n ? "lower" : "upper"
		}
	});
}
var fE = (e) => [...new Set(e.filter((e) => Number.isFinite(e)))].sort((e, t) => e - t);
function pE(e) {
	let t = [];
	for (let n = 3; n < e.length - 1; n += 2) t.push(Number(e[n]));
	return t;
}
function mE(e, t) {
	let [n] = e.resolved;
	if (e.kind === "step") {
		let r = fE([...pE(e.resolved), ...pE(t.resolved)]), i = [
			n,
			e.resolved[1],
			0,
			...r.flatMap((e) => [e, 0])
		];
		return {
			kind: "step",
			node: i,
			resolved: i,
			path: e.path
		};
	}
	let r = fE([...pE(e.resolved), ...pE(t.resolved)]), i = [
		n,
		e.resolved[1],
		e.resolved[2],
		...r.flatMap((e) => [e, 0])
	];
	return {
		kind: "interpolate",
		node: i,
		resolved: i,
		path: e.path
	};
}
var hE = (e, t) => e.map((e) => ({
	...e,
	found: t
}));
function gE(e, t, n) {
	let r = (e) => hE(n[e.kind].classify(e, t), e);
	if (e.length < 2) return uE(e.map(r));
	let [i, a] = e;
	if (i.kind === "match") return uE([r(i), r(a)]);
	if (i.kind === "step" || i.kind === "interpolate") {
		let e = mE(i, a), r = n[i.kind].classify(e, t);
		if (r.every((e) => !e.substitute)) return uE([hE(r, i)]);
	}
	return uE([r((a.distance ?? 0) < (i.distance ?? 0) ? a : i)]);
}
function _E(e, t, n) {
	return e[t]?.[n];
}
function vE(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = TT(e.resolved[0]), r = t === void 0 ? e.resolved.slice(1, -1).filter((e, t) => t % 2 == 0) : [e.resolved[t]];
		for (let e of r) uT(e, n);
	}
	let r = Object.fromEntries(Object.entries(e.properties).filter(([e]) => !n.has(e)));
	return {
		...e,
		properties: r
	};
}
var yE = class {
	#e;
	#t;
	#n;
	constructor(e, t, n = sE()) {
		this.#e = e, this.#t = t, this.#n = n;
	}
	classify(e, t) {
		let { zoom: n } = t, r = xT(e.filter), { geometryType: i } = r, a = this.#r(e, n), o = a ? vE(r, a.nodes) : r, s = a ? this.#i(e, n, a, o) : void 0;
		if (!s) {
			let t = { ...o.properties };
			return [{
				kind: "single",
				properties: t,
				label: { kind: "single" },
				layer: this.#t.evaluate(e, {
					zoom: n,
					properties: t,
					geometryType: i
				})
			}];
		}
		return s.candidates.map((t) => {
			let r = GT({
				...o.properties,
				...t.properties
			});
			return {
				kind: t.kind,
				properties: r,
				label: t.label,
				layer: this.#t.evaluate(e, {
					zoom: n,
					properties: r,
					geometryType: i,
					overrides: cE(s.axis, t.found, t)
				})
			};
		});
	}
	#r(e, t) {
		let n = this.#e.get(e.type);
		for (let [r, i] of n.classificationAxes) {
			let a = _E(e, r, i), o = PS(e.type, r, i);
			if (a !== void 0 && o && kS(a, o)) try {
				let e = TS(a, o), s = AT(e, t, n.classifyingInputs);
				if (s.length > 0) return {
					axis: {
						group: r,
						name: i,
						expression: e
					},
					nodes: s
				};
			} catch {}
		}
	}
	#i(e, t, n, r) {
		let i = {
			zoom: t,
			geometryType: r.geometryType ?? this.#e.get(e.type).geometryType,
			base: r.properties
		};
		try {
			let e = gE(n.nodes, i, this.#n);
			return e.length > 0 ? {
				axis: n.axis,
				candidates: e
			} : void 0;
		} catch {
			return;
		}
	}
};
function bE(e) {
	return typeof e == "string" ? e : typeof e == "number" ? String(!Number.isFinite(e) || Math.abs(e) >= 0x38d7ea4c68000 ? e : Math.round(e * 1e6) / 1e6) : typeof e == "boolean" || e === null ? String(e) : JSON.stringify(e) ?? String(e);
}
function xE(e) {
	return e.map(bE).join(", ");
}
var SE = {
	"==": "=",
	"!=": "≠",
	"<": "<",
	"<=": "≤",
	">": ">",
	">=": "≥"
}, CE = {
	"<": ">",
	"<=": ">=",
	">": "<",
	">=": "<="
};
function wE(e, t, n) {
	let r = aT(t);
	if (r !== void 0 && !Array.isArray(rT(n))) return `${r} ${SE[e]} ${bE(rT(n))}`;
	let i = aT(n);
	if (i !== void 0 && !Array.isArray(rT(t))) return `${i} ${SE[CE[e] ?? e]} ${bE(rT(t))}`;
}
function TE(e, t) {
	let n = e.map((e) => EE(e));
	if (!(n.length === 0 || n.some((e) => e === void 0))) return n.length === 1 ? n[0] : n.map((e) => `(${e})`).join(t);
}
function EE(e) {
	let t = aT(e);
	if (t !== void 0) return t;
	if (!nT(e)) return;
	let [n, ...r] = e;
	if (n in SE) return r.length === 2 ? wE(n, r[0], r[1]) : void 0;
	switch (n) {
		case "in": {
			let e = aT(r[0]), t = rT(r[1]);
			return e === void 0 ? void 0 : Array.isArray(t) ? `${e} = ${xE(t)}` : typeof t == "string" ? `${e} in ${t}` : void 0;
		}
		case "has": return r.length === 1 && typeof r[0] == "string" ? `has ${r[0]}` : void 0;
		case "!": {
			let e = EE(r[0]);
			return e === void 0 ? void 0 : `not (${e})`;
		}
		case "all": return TE(r, " and ");
		case "any": return TE(r, " or ");
		default: return;
	}
}
var DE = (e) => typeof e == "string" || typeof e == "number" ? String(e) : void 0;
function OE(e) {
	if (Array.isArray(e)) return e.map((e) => DE(e) ?? "");
	if (e && typeof e == "object") {
		let t = Object.entries(e).map(([e, t]) => [e, DE(t)]);
		return Object.fromEntries(t.filter(([, e]) => e !== void 0));
	}
}
function kE(e) {
	let t = e.metadata, n = t && typeof t == "object" ? t.legend : void 0;
	if (!n || typeof n != "object") return {};
	let r = n, i = r["show-default"];
	return {
		label: DE(r.label),
		default: DE(r.default),
		customLabels: OE(r["custom-labels"]),
		showDefault: typeof i == "boolean" ? i : void 0
	};
}
function AE(e, t, n) {
	switch (e.kind) {
		case "single": return t;
		case "default": return n;
		case "category": return xE(e.values);
		case "stop": return e.bound === "lower" ? `≤ ${bE(e.value)}` : e.bound === "upper" ? `≥ ${bE(e.value)}` : bE(e.value);
		case "range": return e.min === void 0 ? `< ${bE(e.max)}` : e.max === void 0 ? `≥ ${bE(e.min)}` : `${bE(e.min)} – ${bE(e.max)}`;
		case "condition": return EE(e.condition) ?? `Class ${e.index + 1}`;
	}
}
function jE(e, t, n) {
	let r = e.customLabels;
	return Array.isArray(r) ? r[t] || n : r?.[n] ?? n;
}
function ME(e) {
	return kE(e).label ?? e.id;
}
function NE(e, t, n = {}) {
	let r = kE(e), i = r.label ?? e.id, a = r.default ?? n.defaultLabel ?? "Other", o = [], s = 0;
	for (let e of t) {
		let t = AE(e.label, i, a);
		if (e.label.kind === "default") {
			if (r.showDefault === !1) continue;
			o.push({
				...e,
				text: t
			});
		} else e.label.kind === "single" ? o.push({
			...e,
			text: t
		}) : o.push({
			...e,
			text: jE(r, s++, t)
		});
	}
	return o;
}
var PE = class {
	#e;
	constructor(e = {}) {
		this.#e = e;
	}
	layerLabel(e) {
		return ME(e);
	}
	label(e, t) {
		return NE(e, t, this.#e);
	}
};
function FE(e, t, n, r) {
	return !e || typeof ImageData > "u" ? !1 : (e.putImageData(new ImageData(new Uint8ClampedArray(t), n, r), 0, 0), !0);
}
function IE(e) {
	return new Promise((t) => {
		let n = new FileReader();
		n.onload = () => t(typeof n.result == "string" ? n.result : void 0), n.onerror = () => t(void 0), n.readAsDataURL(e);
	});
}
function LE(e) {
	return async (t, n, r) => {
		if (!(n <= 0 || r <= 0)) {
			try {
				let i = e.createElement("canvas");
				if (i.width = n, i.height = r, typeof i.getContext == "function" && FE(i.getContext("2d"), t, n, r)) {
					let e = i.toDataURL("image/png");
					if (e.startsWith("data:image/png")) return e;
				}
			} catch {}
			try {
				if (typeof OffscreenCanvas > "u" || typeof FileReader > "u") return;
				let e = new OffscreenCanvas(n, r);
				return FE(e.getContext("2d"), t, n, r) ? await IE(await e.convertToBlob({ type: "image/png" })) : void 0;
			} catch {
				return;
			}
		}
	};
}
var RE = {
	width: 30,
	height: 20,
	maxSize: 40,
	frame: !0
};
function zE(e = {}) {
	let t = e.document ?? globalThis.document;
	if (!t) throw Error("maplibre2svg: no document to create the SVG with");
	return {
		...e,
		zoom: e.zoom ?? 0,
		defaultLabel: e.defaultLabel ?? "Other",
		swatch: {
			...RE,
			...e.swatch
		},
		glyphs: e.glyphs ?? !0,
		cache: e.cache ? Og.from(e.cache) : new Og(),
		imageEncoder: e.imageEncoder ?? LE(t),
		fetchGlyphs: e.fetchGlyphs ?? bw,
		measureText: zw(e.measureText ?? Lw(t)),
		loadImage: e.loadImage ?? LC(t),
		pixelRatio: c_(e.pixelRatio),
		document: t
	};
}
var BE = class {
	options;
	adapters;
	#e;
	#t;
	constructor(e = {}) {
		this.options = zE(e), this.adapters = $w.withDefaults(e.adapters);
		let t = new VS(this.adapters.geometryTypeOf);
		this.#e = new yE(this.adapters, t), this.#t = new PE({ defaultLabel: this.options.defaultLabel });
	}
	async createLayerLegend(e, t) {
		let n = this.#e.classify(e, { zoom: this.options.zoom }), r = this.#t.label(e, n), i = await this.renderClasses(r.map((e) => e.layer), this.createRenderContext(t)), a = r.map((e, t) => {
			let n = i[t];
			return {
				label: e.text,
				kind: n.ramp ? "ramp" : e.kind,
				...n
			};
		});
		return {
			layerId: e.id,
			type: e.type,
			label: this.#t.layerLabel(e),
			entries: a
		};
	}
	createLegend(e) {
		return Promise.all(e.layers.map((t) => this.createLayerLegend(t, e)));
	}
	async renderClasses(e, t) {
		let n = t.withSiblings(e), r = await Promise.all(e.map((e) => this.adapters.get(e.type).render(e, n))), i = Math.max(0, ...r.map((e) => e.width));
		return r.map((e) => f_.widen(e, i));
	}
	createRenderContext(e) {
		let t = this.options, n = t.glyphs && typeof e.glyphs == "string" ? new Mw({
			template: e.glyphs,
			fetchGlyphs: t.fetchGlyphs,
			cache: t.cache,
			encode: t.imageEncoder,
			pixelRatio: t.pixelRatio
		}) : void 0;
		return new p_({
			document: t.document,
			swatch: t.swatch,
			images: new Ug({
				getImage: t.getImage,
				listImages: t.listImages,
				encode: t.imageEncoder,
				cache: t.cache
			}),
			pixelRatio: t.pixelRatio,
			text: {
				glyphs: n,
				sampleText: t.sampleText ?? "Aa",
				measure: t.measureText
			},
			raster: new ZC({
				sources: {
					...e.sources,
					...t.sources
				},
				center: t.center ?? [0, 0],
				zoom: t.zoom,
				pixelRatio: t.pixelRatio,
				resolveUrl: t.resolveRasterUrl,
				loadImage: t.loadImage,
				cache: t.cache
			})
		});
	}
};
function VE(e, t, n = {}) {
	return new BE(n).createLayerLegend(e, t);
}
// src/lib/maplibre-legend-source.ts
var HE = class {
	cache = kg();
	map;
	options;
	constructor(e, t = {}) {
		this.map = e, this.options = t;
	}
	getLayers() {
		return this.map.getStyle()?.layers ?? [];
	}
	getRenderedLayerIds() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.map.queryRenderedFeatures()) e.add(t.layer.id);
		return e;
	}
	isLayerVisible(e) {
		return this.map.getLayoutProperty(e, "visibility") !== "none";
	}
	setLayersVisibility(e, t) {
		for (let n of e) this.map.getLayer(n) && this.map.setLayoutProperty(n, "visibility", t ? "visible" : "none");
		this.options.onVisibilityChange?.();
	}
	async createSymbol(e) {
		let t = this.map, n = await VE(e, t.getStyle(), {
			zoom: t.getZoom(),
			center: t.getCenter().toArray(),
			getImage: (e) => {
				let n = t.getImage(e), r = n?.data;
				if (r && "data" in r) return {
					data: r.data,
					width: r.width,
					height: r.height,
					pixelRatio: n.pixelRatio,
					sdf: n.sdf
				};
			},
			listImages: () => t.listImages(),
			cache: this.cache
		});
		return n.entries.length === 0 ? { type: "none" } : n.entries.length === 1 ? {
			type: "single",
			svg: n.entries[0].svg
		} : {
			type: "classes",
			classes: n.entries.map((e) => ({
				svg: e.svg,
				label: e.label
			}))
		};
	}
	openStyleEditor(e, t) {
		this.options.openStyleEditor?.(e, t);
	}
}, UE = class {
	controlContainer;
	map;
	legendButton;
	panel;
	targets;
	options = {
		showDefault: !0,
		showCheckbox: !0,
		reverseOrder: !0,
		onlyRendered: !0,
		title: void 0,
		onlyRenderedLabel: void 0,
		groups: void 0,
		groupBySourceLayer: !1,
		collapseGroups: !1,
		showStyleEditor: !1
	};
	redrawScheduled = !1;
	styleEditor;
	constructor(e, t) {
		this.targets = e, t && (this.options = Object.assign(this.options, t)), this.onDocumentClick = this.onDocumentClick.bind(this), this.updateLegendControl = this.updateLegendControl.bind(this);
	}
	getDefaultPosition() {
		return "top-right";
	}
	onAdd(e) {
		this.map = e, this.controlContainer = document.createElement("div"), this.controlContainer.classList.add("maplibregl-ctrl"), this.controlContainer.classList.add("maplibregl-ctrl-group"), this.legendButton = document.createElement("button"), this.legendButton.type = "button", this.legendButton.setAttribute("aria-label", "Open legend"), this.legendButton.title = "Legend", this.legendButton.classList.add("maplibregl-ctrl-icon"), this.legendButton.classList.add("maplibregl-legend-switcher"), this.legendButton.addEventListener("click", () => this.setPanelOpen(!0)), this.controlContainer.appendChild(this.legendButton), document.addEventListener("click", this.onDocumentClick);
		let t = new HE(e, {
			onVisibilityChange: () => this.redrawWhenIdle(),
			openStyleEditor: (e, t) => this.openStyleEditor(e, t)
		});
		this.panel = new ho({
			target: this.controlContainer,
			source: t,
			targets: this.targets,
			options: this.options,
			open: !1,
			onClose: () => this.setPanelOpen(!1)
		}), this.setPanelOpen(this.options.showDefault === !0), e.on("moveend", this.updateLegendControl), e.on("styledata", this.updateLegendControl);
		let n = () => {
			e.loaded() && (this.updateLegendControl(), e.off("idle", n));
		};
		return e.loaded() ? this.updateLegendControl() : e.on("idle", n), this.controlContainer;
	}
	onRemove() {
		this.controlContainer && this.controlContainer.parentNode && this.map && (this.map.off("moveend", this.updateLegendControl), this.map.off("styledata", this.updateLegendControl), document.removeEventListener("click", this.onDocumentClick), this.panel?.destroy(), this.panel = void 0, this.controlContainer.parentNode.removeChild(this.controlContainer), this.styleEditor?.close(), this.styleEditor = void 0, this.map = void 0);
	}
	redraw() {
		this.updateLegendControl();
	}
	updateLegendControl() {
		this.map?.getStyle() && this.panel?.refresh();
	}
	setPanelOpen(e) {
		this.panel?.setOpen(e), this.legendButton.style.display = e ? "none" : "block";
	}
	redrawWhenIdle() {
		let e = this.map;
		e && !this.redrawScheduled && (this.redrawScheduled = !0, e.once("idle", () => {
			this.redrawScheduled = !1, this.updateLegendControl();
		}));
	}
	openStyleEditor(e, t) {
		let n = this.map;
		if (n) {
			if (!this.styleEditor) {
				let e = n.getContainer().getBoundingClientRect(), t = this.controlContainer.getBoundingClientRect(), r = t.left + t.width / 2 > e.left + e.width / 2 ? "top-left" : "top-right";
				this.styleEditor = new Dg({
					map: n,
					position: r,
					container: n.getContainer()
				});
			}
			this.styleEditor.open({
				layerId: e,
				title: t
			});
		}
	}
	onDocumentClick(e) {
		if (this.options.showDefault === !0 || !this.controlContainer) return;
		let t = e.target;
		this.controlContainer.contains(t) || this.styleEditor?.contains(t) || this.setPanelOpen(!1);
	}
};
export { UE as MaplibreLegendControl };

//# sourceMappingURL=maplibre-gl-legend.es.js.map