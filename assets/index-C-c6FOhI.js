var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => { if (i && typeof i == `object` || typeof i == `function`)
    for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        d = c[l], !a.call(e, d) && d !== o && t(e, d, { get: (e => i[e]).bind(null, d), enumerable: !(s = n(i, d)) || s.enumerable }); return e; }, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, `default`) ? t(o, `default`, { value: n, enumerable: !0 }) : o, n));
(function () { let e = document.createElement(`link`).relList; if (e && e.supports && e.supports(`modulepreload`))
    return; for (let e of document.querySelectorAll(`link[rel="modulepreload"]`))
    n(e); new MutationObserver(e => { for (let t of e)
    if (t.type === `childList`)
        for (let e of t.addedNodes)
            e.tagName === `LINK` && e.rel === `modulepreload` && n(e); }).observe(document, { childList: !0, subtree: !0 }); function t(e) { let t = {}; return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t; } function n(e) { if (e.ep)
    return; e.ep = !0; let n = t(e); fetch(e.href, n); } })();
var l = o((e => { var t = Symbol.for(`react.transitional.element`), n = Symbol.for(`react.portal`), r = Symbol.for(`react.fragment`), i = Symbol.for(`react.strict_mode`), a = Symbol.for(`react.profiler`), o = Symbol.for(`react.consumer`), s = Symbol.for(`react.context`), c = Symbol.for(`react.forward_ref`), l = Symbol.for(`react.suspense`), u = Symbol.for(`react.memo`), d = Symbol.for(`react.lazy`), f = Symbol.for(`react.activity`), p = Symbol.iterator; function m(e) { return typeof e != `object` || !e ? null : (e = p && e[p] || e[`@@iterator`], typeof e == `function` ? e : null); } var h = { isMounted: function () { return !1; }, enqueueForceUpdate: function () { }, enqueueReplaceState: function () { }, enqueueSetState: function () { } }, g = Object.assign, _ = {}; function v(e, t, n) { this.props = e, this.context = t, this.refs = _, this.updater = n || h; } v.prototype.isReactComponent = {}, v.prototype.setState = function (e, t) { if (typeof e != `object` && typeof e != `function` && e != null)
    throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`); this.updater.enqueueSetState(this, e, t, `setState`); }, v.prototype.forceUpdate = function (e) { this.updater.enqueueForceUpdate(this, e, `forceUpdate`); }; function y() { } y.prototype = v.prototype; function b(e, t, n) { this.props = e, this.context = t, this.refs = _, this.updater = n || h; } var x = b.prototype = new y; x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0; var S = Array.isArray; function C() { } var w = { H: null, A: null, T: null, S: null }, T = Object.prototype.hasOwnProperty; function E(e, n, r) { var i = r.ref; return { $$typeof: t, type: e, key: n, ref: i === void 0 ? null : i, props: r }; } function D(e, t) { return E(e.type, t, e.props); } function O(e) { return typeof e == `object` && !!e && e.$$typeof === t; } function k(e) { var t = { "=": `=0`, ":": `=2` }; return `$` + e.replace(/[=:]/g, function (e) { return t[e]; }); } var A = /\/+/g; function ee(e, t) { return typeof e == `object` && e && e.key != null ? k(`` + e.key) : t.toString(36); } function j(e) { switch (e.status) {
    case `fulfilled`: return e.value;
    case `rejected`: throw e.reason;
    default: switch (typeof e.status == `string` ? e.then(C, C) : (e.status = `pending`, e.then(function (t) { e.status === `pending` && (e.status = `fulfilled`, e.value = t); }, function (t) { e.status === `pending` && (e.status = `rejected`, e.reason = t); })), e.status) {
        case `fulfilled`: return e.value;
        case `rejected`: throw e.reason;
    }
} throw e; } function te(e, r, i, a, o) { var s = typeof e; (s === `undefined` || s === `boolean`) && (e = null); var c = !1; if (e === null)
    c = !0;
else
    switch (s) {
        case `bigint`:
        case `string`:
        case `number`:
            c = !0;
            break;
        case `object`: switch (e.$$typeof) {
            case t:
            case n:
                c = !0;
                break;
            case d: return c = e._init, te(c(e._payload), r, i, a, o);
        }
    } if (c)
    return o = o(e), c = a === `` ? `.` + ee(e, 0) : a, S(o) ? (i = ``, c != null && (i = c.replace(A, `$&/`) + `/`), te(o, r, i, ``, function (e) { return e; })) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(A, `$&/`) + `/`) + c)), r.push(o)), 1; c = 0; var l = a === `` ? `.` : a + `:`; if (S(e))
    for (var u = 0; u < e.length; u++)
        a = e[u], s = l + ee(a, u), c += te(a, r, i, s, o);
else if (u = m(e), typeof u == `function`)
    for (e = u.call(e), u = 0; !(a = e.next()).done;)
        a = a.value, s = l + ee(a, u++), c += te(a, r, i, s, o);
else if (s === `object`) {
    if (typeof e.then == `function`)
        return te(j(e), r, i, a, o);
    throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
} return c; } function ne(e, t, n) { if (e == null)
    return e; var r = [], i = 0; return te(e, r, ``, ``, function (e) { return t.call(n, e, i++); }), r; } function M(e) { if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function (t) { (e._status === 0 || e._status === -1) && (e._status = 1, e._result = t); }, function (t) { (e._status === 0 || e._status === -1) && (e._status = 2, e._result = t); }), e._status === -1 && (e._status = 0, e._result = t);
} if (e._status === 1)
    return e._result.default; throw e._result; } var N = typeof reportError == `function` ? reportError : function (e) { if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
    var t = new window.ErrorEvent(`error`, { bubbles: !0, cancelable: !0, message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e), error: e });
    if (!window.dispatchEvent(t))
        return;
}
else if (typeof process == `object` && typeof process.emit == `function`) {
    process.emit(`uncaughtException`, e);
    return;
} console.error(e); }, P = { map: ne, forEach: function (e, t, n) { ne(e, function () { t.apply(this, arguments); }, n); }, count: function (e) { var t = 0; return ne(e, function () { t++; }), t; }, toArray: function (e) { return ne(e, function (e) { return e; }) || []; }, only: function (e) { if (!O(e))
        throw Error(`React.Children.only expected to receive a single React element child.`); return e; } }; e.Activity = f, e.Children = P, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = { __proto__: null, c: function (e) { return w.H.useMemoCache(e); } }, e.cache = function (e) { return function () { return e.apply(null, arguments); }; }, e.cacheSignal = function () { return null; }, e.cloneElement = function (e, t, n) { if (e == null)
    throw Error(`The argument must be a React element, but you passed ` + e + `.`); var r = g({}, e.props), i = e.key; if (t != null)
    for (a in t.key !== void 0 && (i = `` + t.key), t)
        !T.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]); var a = arguments.length - 2; if (a === 1)
    r.children = n;
else if (1 < a) {
    for (var o = Array(a), s = 0; s < a; s++)
        o[s] = arguments[s + 2];
    r.children = o;
} return E(e.type, i, r); }, e.createContext = function (e) { return e = { $$typeof: s, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null }, e.Provider = e, e.Consumer = { $$typeof: o, _context: e }, e; }, e.createElement = function (e, t, n) { var r, i = {}, a = null; if (t != null)
    for (r in t.key !== void 0 && (a = `` + t.key), t)
        T.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]); var o = arguments.length - 2; if (o === 1)
    i.children = n;
else if (1 < o) {
    for (var s = Array(o), c = 0; c < o; c++)
        s[c] = arguments[c + 2];
    i.children = s;
} if (e && e.defaultProps)
    for (r in o = e.defaultProps, o)
        i[r] === void 0 && (i[r] = o[r]); return E(e, a, i); }, e.createRef = function () { return { current: null }; }, e.forwardRef = function (e) { return { $$typeof: c, render: e }; }, e.isValidElement = O, e.lazy = function (e) { return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: M }; }, e.memo = function (e, t) { return { $$typeof: u, type: e, compare: t === void 0 ? null : t }; }, e.startTransition = function (e) { var t = w.T, n = {}; w.T = n; try {
    var r = e(), i = w.S;
    i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(C, N);
}
catch (e) {
    N(e);
}
finally {
    t !== null && n.types !== null && (t.types = n.types), w.T = t;
} }, e.unstable_useCacheRefresh = function () { return w.H.useCacheRefresh(); }, e.use = function (e) { return w.H.use(e); }, e.useActionState = function (e, t, n) { return w.H.useActionState(e, t, n); }, e.useCallback = function (e, t) { return w.H.useCallback(e, t); }, e.useContext = function (e) { return w.H.useContext(e); }, e.useDebugValue = function () { }, e.useDeferredValue = function (e, t) { return w.H.useDeferredValue(e, t); }, e.useEffect = function (e, t) { return w.H.useEffect(e, t); }, e.useEffectEvent = function (e) { return w.H.useEffectEvent(e); }, e.useId = function () { return w.H.useId(); }, e.useImperativeHandle = function (e, t, n) { return w.H.useImperativeHandle(e, t, n); }, e.useInsertionEffect = function (e, t) { return w.H.useInsertionEffect(e, t); }, e.useLayoutEffect = function (e, t) { return w.H.useLayoutEffect(e, t); }, e.useMemo = function (e, t) { return w.H.useMemo(e, t); }, e.useOptimistic = function (e, t) { return w.H.useOptimistic(e, t); }, e.useReducer = function (e, t, n) { return w.H.useReducer(e, t, n); }, e.useRef = function (e) { return w.H.useRef(e); }, e.useState = function (e) { return w.H.useState(e); }, e.useSyncExternalStore = function (e, t, n) { return w.H.useSyncExternalStore(e, t, n); }, e.useTransition = function () { return w.H.useTransition(); }, e.version = `19.2.8`; })), u = o(((e, t) => { t.exports = l(); })), d = o((e => { function t(e, t) { var n = e.length; e.push(t); a: for (; 0 < n;) {
    var r = n - 1 >>> 1, a = e[r];
    if (0 < i(a, t))
        e[r] = t, e[n] = a, n = r;
    else
        break a;
} } function n(e) { return e.length === 0 ? null : e[0]; } function r(e) { if (e.length === 0)
    return null; var t = e[0], n = e.pop(); if (n !== t) {
    e[0] = n;
    a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
        var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
        if (0 > i(c, n))
            l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
        else if (l < a && 0 > i(u, n))
            e[r] = u, e[l] = n, r = l;
        else
            break a;
    }
} return t; } function i(e, t) { var n = e.sortIndex - t.sortIndex; return n === 0 ? e.id - t.id : n; } if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
    var a = performance;
    e.unstable_now = function () { return a.now(); };
}
else {
    var o = Date, s = o.now();
    e.unstable_now = function () { return o.now() - s; };
} var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null; function b(e) { for (var i = n(l); i !== null;) {
    if (i.callback === null)
        r(l);
    else if (i.startTime <= e)
        r(l), i.sortIndex = i.expirationTime, t(c, i);
    else
        break;
    i = n(l);
} } function x(e) { if (h = !1, b(e), !m) {
    if (n(c) !== null)
        m = !0, S || (S = !0, O());
    else {
        var t = n(l);
        t !== null && ee(x, t.startTime - e);
    }
} } var S = !1, C = -1, w = 5, T = -1; function E() { return g ? !0 : !(e.unstable_now() - T < w); } function D() { if (g = !1, S) {
    var t = e.unstable_now();
    T = t;
    var i = !0;
    try {
        a: {
            m = !1, h && (h = !1, v(C), C = -1), p = !0;
            var a = f;
            try {
                b: {
                    for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
                        var o = d.callback;
                        if (typeof o == `function`) {
                            d.callback = null, f = d.priorityLevel;
                            var s = o(d.expirationTime <= t);
                            if (t = e.unstable_now(), typeof s == `function`) {
                                d.callback = s, b(t), i = !0;
                                break b;
                            }
                            d === n(c) && r(c), b(t);
                        }
                        else
                            r(c);
                        d = n(c);
                    }
                    if (d !== null)
                        i = !0;
                    else {
                        var u = n(l);
                        u !== null && ee(x, u.startTime - t), i = !1;
                    }
                }
                break a;
            }
            finally {
                d = null, f = a, p = !1;
            }
        }
    }
    finally {
        i ? O() : S = !1;
    }
} } var O; if (typeof y == `function`)
    O = function () { y(D); };
else if (typeof MessageChannel < `u`) {
    var k = new MessageChannel, A = k.port2;
    k.port1.onmessage = D, O = function () { A.postMessage(null); };
}
else
    O = function () { _(D, 0); }; function ee(t, n) { C = _(function () { t(e.unstable_now()); }, n); } e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function (e) { e.callback = null; }, e.unstable_forceFrameRate = function (e) { 0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : w = 0 < e ? Math.floor(1e3 / e) : 5; }, e.unstable_getCurrentPriorityLevel = function () { return f; }, e.unstable_next = function (e) { switch (f) {
    case 1:
    case 2:
    case 3:
        var t = 3;
        break;
    default: t = f;
} var n = f; f = t; try {
    return e();
}
finally {
    f = n;
} }, e.unstable_requestPaint = function () { g = !0; }, e.unstable_runWithPriority = function (e, t) { switch (e) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5: break;
    default: e = 3;
} var n = f; f = e; try {
    return t();
}
finally {
    f = n;
} }, e.unstable_scheduleCallback = function (r, i, a) { var o = e.unstable_now(); switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
    case 1:
        var s = -1;
        break;
    case 2:
        s = 250;
        break;
    case 5:
        s = 1073741823;
        break;
    case 4:
        s = 1e4;
        break;
    default: s = 5e3;
} return s = a + s, r = { id: u++, callback: i, priorityLevel: r, startTime: a, expirationTime: s, sortIndex: -1 }, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ee(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r; }, e.unstable_shouldYield = E, e.unstable_wrapCallback = function (e) { var t = f; return function () { var n = f; f = t; try {
    return e.apply(this, arguments);
}
finally {
    f = n;
} }; }; })), f = o(((e, t) => { t.exports = d(); })), p = o((e => { var t = u(); function n(e) { var t = `https://react.dev/errors/` + e; if (1 < arguments.length) {
    t += `?args[]=` + encodeURIComponent(arguments[1]);
    for (var n = 2; n < arguments.length; n++)
        t += `&args[]=` + encodeURIComponent(arguments[n]);
} return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`; } function r() { } var i = { d: { f: r, r: function () { throw Error(n(522)); }, D: r, C: r, L: r, m: r, X: r, S: r, M: r }, p: 0, findDOMNode: null }, a = Symbol.for(`react.portal`); function o(e, t, n) { var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null; return { $$typeof: a, key: r == null ? null : `` + r, children: e, containerInfo: t, implementation: n }; } var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE; function c(e, t) { if (e === `font`)
    return ``; if (typeof t == `string`)
    return t === `use-credentials` ? t : ``; } e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function (e, t) { var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null; if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    throw Error(n(299)); return o(e, t, null, r); }, e.flushSync = function (e) { var t = s.T, n = i.p; try {
    if (s.T = null, i.p = 2, e)
        return e();
}
finally {
    s.T = t, i.p = n, i.d.f();
} }, e.preconnect = function (e, t) { typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, i.d.C(e, t)); }, e.prefetchDNS = function (e) { typeof e == `string` && i.d.D(e); }, e.preinit = function (e, t) { if (typeof e == `string` && t && typeof t.as == `string`) {
    var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == `string` ? t.integrity : void 0, o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
    n === `style` ? i.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, { crossOrigin: r, integrity: a, fetchPriority: o }) : n === `script` && i.d.X(e, { crossOrigin: r, integrity: a, fetchPriority: o, nonce: typeof t.nonce == `string` ? t.nonce : void 0 });
} }, e.preinitModule = function (e, t) { if (typeof e == `string`) {
    if (typeof t == `object` && t) {
        if (t.as == null || t.as === `script`) {
            var n = c(t.as, t.crossOrigin);
            i.d.M(e, { crossOrigin: n, integrity: typeof t.integrity == `string` ? t.integrity : void 0, nonce: typeof t.nonce == `string` ? t.nonce : void 0 });
        }
    }
    else
        t ?? i.d.M(e);
} }, e.preload = function (e, t) { if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
    var n = t.as, r = c(n, t.crossOrigin);
    i.d.L(e, n, { crossOrigin: r, integrity: typeof t.integrity == `string` ? t.integrity : void 0, nonce: typeof t.nonce == `string` ? t.nonce : void 0, type: typeof t.type == `string` ? t.type : void 0, fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0, referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0, imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0, imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0, media: typeof t.media == `string` ? t.media : void 0 });
} }, e.preloadModule = function (e, t) { if (typeof e == `string`) {
    if (t) {
        var n = c(t.as, t.crossOrigin);
        i.d.m(e, { as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0, crossOrigin: n, integrity: typeof t.integrity == `string` ? t.integrity : void 0 });
    }
    else
        i.d.m(e);
} }, e.requestFormReset = function (e) { i.d.r(e); }, e.unstable_batchedUpdates = function (e, t) { return e(t); }, e.useFormState = function (e, t, n) { return s.H.useFormState(e, t, n); }, e.useFormStatus = function () { return s.H.useHostTransitionStatus(); }, e.version = `19.2.8`; })), m = o(((e, t) => { function n() { if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`))
    try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
    }
    catch (e) {
        console.error(e);
    } } n(), t.exports = p(); })), h = o((e => {
    var t = f(), n = u(), r = m();
    function i(e) { var t = `https://react.dev/errors/` + e; if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
            t += `&args[]=` + encodeURIComponent(arguments[n]);
    } return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`; }
    function a(e) { return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11); }
    function o(e) { var t = e, n = e; if (e.alternate)
        for (; t.return;)
            t = t.return;
    else {
        e = t;
        do
            t = e, t.flags & 4098 && (n = t.return), e = t.return;
        while (e);
    } return t.tag === 3 ? n : null; }
    function s(e) { if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null)
            return t.dehydrated;
    } return null; }
    function c(e) { if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null)
            return t.dehydrated;
    } return null; }
    function l(e) { if (o(e) !== e)
        throw Error(i(188)); }
    function d(e) { var t = e.alternate; if (!t) {
        if (t = o(e), t === null)
            throw Error(i(188));
        return t === e ? e : null;
    } for (var n = e, r = t;;) {
        var a = n.return;
        if (a === null)
            break;
        var s = a.alternate;
        if (s === null) {
            if (r = a.return, r !== null) {
                n = r;
                continue;
            }
            break;
        }
        if (a.child === s.child) {
            for (s = a.child; s;) {
                if (s === n)
                    return l(a), e;
                if (s === r)
                    return l(a), t;
                s = s.sibling;
            }
            throw Error(i(188));
        }
        if (n.return !== r.return)
            n = a, r = s;
        else {
            for (var c = !1, u = a.child; u;) {
                if (u === n) {
                    c = !0, n = a, r = s;
                    break;
                }
                if (u === r) {
                    c = !0, r = a, n = s;
                    break;
                }
                u = u.sibling;
            }
            if (!c) {
                for (u = s.child; u;) {
                    if (u === n) {
                        c = !0, n = s, r = a;
                        break;
                    }
                    if (u === r) {
                        c = !0, r = s, n = a;
                        break;
                    }
                    u = u.sibling;
                }
                if (!c)
                    throw Error(i(189));
            }
        }
        if (n.alternate !== r)
            throw Error(i(190));
    } if (n.tag !== 3)
        throw Error(i(188)); return n.stateNode.current === n ? e : t; }
    function p(e) { var t = e.tag; if (t === 5 || t === 26 || t === 27 || t === 6)
        return e; for (e = e.child; e !== null;) {
        if (t = p(e), t !== null)
            return t;
        e = e.sibling;
    } return null; }
    var h = Object.assign, g = Symbol.for(`react.element`), _ = Symbol.for(`react.transitional.element`), v = Symbol.for(`react.portal`), y = Symbol.for(`react.fragment`), b = Symbol.for(`react.strict_mode`), x = Symbol.for(`react.profiler`), S = Symbol.for(`react.consumer`), C = Symbol.for(`react.context`), w = Symbol.for(`react.forward_ref`), T = Symbol.for(`react.suspense`), E = Symbol.for(`react.suspense_list`), D = Symbol.for(`react.memo`), O = Symbol.for(`react.lazy`), k = Symbol.for(`react.activity`), A = Symbol.for(`react.memo_cache_sentinel`), ee = Symbol.iterator;
    function j(e) { return typeof e != `object` || !e ? null : (e = ee && e[ee] || e[`@@iterator`], typeof e == `function` ? e : null); }
    var te = Symbol.for(`react.client.reference`);
    function ne(e) { if (e == null)
        return null; if (typeof e == `function`)
        return e.$$typeof === te ? null : e.displayName || e.name || null; if (typeof e == `string`)
        return e; switch (e) {
        case y: return `Fragment`;
        case x: return `Profiler`;
        case b: return `StrictMode`;
        case T: return `Suspense`;
        case E: return `SuspenseList`;
        case k: return `Activity`;
    } if (typeof e == `object`)
        switch (e.$$typeof) {
            case v: return `Portal`;
            case C: return e.displayName || `Context`;
            case S: return (e._context.displayName || `Context`) + `.Consumer`;
            case w:
                var t = e.render;
                return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
            case D: return t = e.displayName || null, t === null ? ne(e.type) || `Memo` : t;
            case O:
                t = e._payload, e = e._init;
                try {
                    return ne(e(t));
                }
                catch { }
        } return null; }
    var M = Array.isArray, N = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = { pending: !1, data: null, method: null, action: null }, ie = [], ae = -1;
    function F(e) { return { current: e }; }
    function I(e) { 0 > ae || (e.current = ie[ae], ie[ae] = null, ae--); }
    function L(e, t) { ae++, ie[ae] = e.current, e.current = t; }
    var oe = F(null), se = F(null), ce = F(null), le = F(null);
    function ue(e, t) { switch (L(ce, t), L(se, e), L(oe, null), t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? Gd(e) : 0;
            break;
        default: if (e = t.tagName, t = t.namespaceURI)
            t = Gd(t), e = X(t, e);
        else
            switch (e) {
                case `svg`:
                    e = 1;
                    break;
                case `math`:
                    e = 2;
                    break;
                default: e = 0;
            }
    } I(oe), L(oe, e); }
    function de() { I(oe), I(se), I(ce); }
    function fe(e) { e.memoizedState !== null && L(le, e); var t = oe.current, n = X(t, e.type); t !== n && (L(se, e), L(oe, n)); }
    function pe(e) { se.current === e && (I(oe), I(se)), le.current === e && (I(le), $f._currentValue = re); }
    var me, he;
    function ge(e) {
        if (me === void 0)
            try {
                throw Error();
            }
            catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                me = t && t[1] || ``, he = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
            }
        return `
` + me + e + he;
    }
    var _e = !1;
    function ve(e, t) {
        if (!e || _e)
            return ``;
        _e = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var r = { DetermineComponentFrameRoot: function () { try {
                    if (t) {
                        var n = function () { throw Error(); };
                        if (Object.defineProperty(n.prototype, "props", { set: function () { throw Error(); } }), typeof Reflect == `object` && Reflect.construct) {
                            try {
                                Reflect.construct(n, []);
                            }
                            catch (e) {
                                var r = e;
                            }
                            Reflect.construct(e, [], n);
                        }
                        else {
                            try {
                                n.call();
                            }
                            catch (e) {
                                r = e;
                            }
                            e.call(n.prototype);
                        }
                    }
                    else {
                        try {
                            throw Error();
                        }
                        catch (e) {
                            r = e;
                        }
                        (n = e()) && typeof n.catch == `function` && n.catch(function () { });
                    }
                }
                catch (e) {
                    if (e && r && typeof e.stack == `string`)
                        return [e.stack, r.stack];
                } return [null, null]; } };
            r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
            var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
            i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
            var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
            if (o && s) {
                var c = o.split(`
`), l = s.split(`
`);
                for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);)
                    r++;
                for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)
                    i++;
                if (r === c.length || i === l.length)
                    for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];)
                        i--;
                for (; 1 <= r && 0 <= i; r--, i--)
                    if (c[r] !== l[i]) {
                        if (r !== 1 || i !== 1)
                            do
                                if (r--, i--, 0 > i || c[r] !== l[i]) {
                                    var u = `
` + c[r].replace(` at new `, ` at `);
                                    return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u;
                                }
                            while (1 <= r && 0 <= i);
                        break;
                    }
            }
        }
        finally {
            _e = !1, Error.prepareStackTrace = n;
        }
        return (n = e ? e.displayName || e.name : ``) ? ge(n) : ``;
    }
    function ye(e, t) { switch (e.tag) {
        case 26:
        case 27:
        case 5: return ge(e.type);
        case 16: return ge(`Lazy`);
        case 13: return e.child !== t && t !== null ? ge(`Suspense Fallback`) : ge(`Suspense`);
        case 19: return ge(`SuspenseList`);
        case 0:
        case 15: return ve(e.type, !1);
        case 11: return ve(e.type.render, !1);
        case 1: return ve(e.type, !0);
        case 31: return ge(`Activity`);
        default: return ``;
    } }
    function be(e) {
        try {
            var t = ``, n = null;
            do
                t += ye(e, n), n = e, e = e.return;
            while (e);
            return t;
        }
        catch (e) {
            return `
Error generating stack: ` + e.message + `
` + e.stack;
        }
    }
    var xe = Object.prototype.hasOwnProperty, Se = t.unstable_scheduleCallback, Ce = t.unstable_cancelCallback, we = t.unstable_shouldYield, Te = t.unstable_requestPaint, Ee = t.unstable_now, De = t.unstable_getCurrentPriorityLevel, Oe = t.unstable_ImmediatePriority, ke = t.unstable_UserBlockingPriority, Ae = t.unstable_NormalPriority, je = t.unstable_LowPriority, Me = t.unstable_IdlePriority, Ne = t.log, Pe = t.unstable_setDisableYieldValue, Fe = null, Ie = null;
    function Le(e) { if (typeof Ne == `function` && Pe(e), Ie && typeof Ie.setStrictMode == `function`)
        try {
            Ie.setStrictMode(Fe, e);
        }
        catch { } }
    var Re = Math.clz32 ? Math.clz32 : Ve, ze = Math.log, Be = Math.LN2;
    function Ve(e) { return e >>>= 0, e === 0 ? 32 : 31 - (ze(e) / Be | 0) | 0; }
    var He = 256, Ue = 262144, We = 4194304;
    function Ge(e) { var t = e & 42; if (t !== 0)
        return t; switch (e & -e) {
        case 1: return 1;
        case 2: return 2;
        case 4: return 4;
        case 8: return 8;
        case 16: return 16;
        case 32: return 32;
        case 64: return 64;
        case 128: return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072: return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152: return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432: return e & 62914560;
        case 67108864: return 67108864;
        case 134217728: return 134217728;
        case 268435456: return 268435456;
        case 536870912: return 536870912;
        case 1073741824: return 0;
        default: return e;
    } }
    function Ke(e, t, n) { var r = e.pendingLanes; if (r === 0)
        return 0; var i = 0, a = e.suspendedLanes, o = e.pingedLanes; e = e.warmLanes; var s = r & 134217727; return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o) : i = Ge(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o)) : i = Ge(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i; }
    function qe(e, t) { return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0; }
    function Je(e, t) { switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64: return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152: return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432: return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824: return -1;
        default: return -1;
    } }
    function Ye() { var e = We; return We <<= 1, !(We & 62914560) && (We = 4194304), e; }
    function Xe(e) { for (var t = [], n = 0; 31 > n; n++)
        t.push(e); return t; }
    function Ze(e, t) { e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0); }
    function Qe(e, t, n, r, i, a) { var o = e.pendingLanes; e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0; var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates; for (n = o & ~n; 0 < n;) {
        var u = 31 - Re(n), d = 1 << u;
        s[u] = 0, c[u] = -1;
        var f = l[u];
        if (f !== null)
            for (l[u] = null, u = 0; u < f.length; u++) {
                var p = f[u];
                p !== null && (p.lane &= -536870913);
            }
        n &= ~d;
    } r !== 0 && $e(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t)); }
    function $e(e, t, n) { e.pendingLanes |= t, e.suspendedLanes &= ~t; var r = 31 - Re(t); e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930; }
    function et(e, t) { var n = e.entangledLanes |= t; for (e = e.entanglements; n;) {
        var r = 31 - Re(n), i = 1 << r;
        i & t | e[r] & t && (e[r] |= t), n &= ~i;
    } }
    function tt(e, t) { var n = t & -t; return n = n & 42 ? 1 : nt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0; }
    function nt(e) { switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default: e = 0;
    } return e; }
    function rt(e) { return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2; }
    function it() { var e = P.p; return e === 0 ? (e = window.event, e === void 0 ? 32 : hp(e.type)) : e; }
    function at(e, t) { var n = P.p; try {
        return P.p = e, t();
    }
    finally {
        P.p = n;
    } }
    var ot = Math.random().toString(36).slice(2), st = `__reactFiber$` + ot, ct = `__reactProps$` + ot, lt = `__reactContainer$` + ot, ut = `__reactEvents$` + ot, dt = `__reactListeners$` + ot, ft = `__reactHandles$` + ot, pt = `__reactResources$` + ot, mt = `__reactMarker$` + ot;
    function ht(e) { delete e[st], delete e[ct], delete e[ut], delete e[dt], delete e[ft]; }
    function gt(e) { var t = e[st]; if (t)
        return t; for (var n = e.parentNode; n;) {
        if (t = n[lt] || n[st]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = pf(e); e !== null;) {
                    if (n = e[st])
                        return n;
                    e = pf(e);
                }
            return t;
        }
        e = n, n = e.parentNode;
    } return null; }
    function _t(e) { if (e = e[st] || e[lt]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
            return e;
    } return null; }
    function vt(e) { var t = e.tag; if (t === 5 || t === 26 || t === 27 || t === 6)
        return e.stateNode; throw Error(i(33)); }
    function yt(e) { var t = e[pt]; return t ||= e[pt] = { hoistableStyles: new Map, hoistableScripts: new Map }, t; }
    function bt(e) { e[mt] = !0; }
    var xt = new Set, St = {};
    function Ct(e, t) { wt(e, t), wt(e + `Capture`, t); }
    function wt(e, t) { for (St[e] = t, e = 0; e < t.length; e++)
        xt.add(t[e]); }
    var Tt = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Et = {}, Dt = {};
    function Ot(e) { return xe.call(Dt, e) ? !0 : xe.call(Et, e) ? !1 : Tt.test(e) ? Dt[e] = !0 : (Et[e] = !0, !1); }
    function kt(e, t, n) { if (Ot(t)) {
        if (n === null)
            e.removeAttribute(t);
        else {
            switch (typeof n) {
                case `undefined`:
                case `function`:
                case `symbol`:
                    e.removeAttribute(t);
                    return;
                case `boolean`:
                    var r = t.toLowerCase().slice(0, 5);
                    if (r !== `data-` && r !== `aria-`) {
                        e.removeAttribute(t);
                        return;
                    }
            }
            e.setAttribute(t, `` + n);
        }
    } }
    function At(e, t, n) { if (n === null)
        e.removeAttribute(t);
    else {
        switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
            case `boolean`:
                e.removeAttribute(t);
                return;
        }
        e.setAttribute(t, `` + n);
    } }
    function jt(e, t, n, r) { if (r === null)
        e.removeAttribute(n);
    else {
        switch (typeof r) {
            case `undefined`:
            case `function`:
            case `symbol`:
            case `boolean`:
                e.removeAttribute(n);
                return;
        }
        e.setAttributeNS(t, n, `` + r);
    } }
    function Mt(e) { switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`: return e;
        case `object`: return e;
        default: return ``;
    } }
    function Nt(e) { var t = e.type; return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`); }
    function Pt(e, t, n) { var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t); if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
        var i = r.get, a = r.set;
        return Object.defineProperty(e, t, { configurable: !0, get: function () { return i.call(this); }, set: function (e) { n = `` + e, a.call(this, e); } }), Object.defineProperty(e, t, { enumerable: r.enumerable }), { getValue: function () { return n; }, setValue: function (e) { n = `` + e; }, stopTracking: function () { e._valueTracker = null, delete e[t]; } };
    } }
    function Ft(e) { if (!e._valueTracker) {
        var t = Nt(e) ? `checked` : `value`;
        e._valueTracker = Pt(e, t, `` + e[t]);
    } }
    function It(e) { if (!e)
        return !1; var t = e._valueTracker; if (!t)
        return !0; var n = t.getValue(), r = ``; return e && (r = Nt(e) ? e.checked ? `true` : `false` : e.value), e = r, e !== n && (t.setValue(e), !0); }
    function Lt(e) { if (e ||= typeof document < `u` ? document : void 0, e === void 0)
        return null; try {
        return e.activeElement || e.body;
    }
    catch {
        return e.body;
    } }
    var Rt = /[\n"\\]/g;
    function zt(e) { return e.replace(Rt, function (e) { return `\\` + e.charCodeAt(0).toString(16) + ` `; }); }
    function Bt(e, t, n, r, i, a, o, s) { e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + Mt(t)) : e.value !== `` + Mt(t) && (e.value = `` + Mt(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : Ht(e, o, Mt(n)) : Ht(e, o, Mt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + Mt(s) : e.removeAttribute(`name`); }
    function Vt(e, t, n, r, i, a, o, s) { if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
        if (!(a !== `submit` && a !== `reset` || t != null)) {
            Ft(e);
            return;
        }
        n = n == null ? `` : `` + Mt(n), t = t == null ? n : `` + Mt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
    } r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), Ft(e); }
    function Ht(e, t, n) { t === `number` && Lt(e.ownerDocument) === e || e.defaultValue === `` + n || (e.defaultValue = `` + n); }
    function Ut(e, t, n, r) { if (e = e.options, t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    }
    else {
        for (n = `` + Mt(n), t = null, i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0, r && (e[i].defaultSelected = !0);
                return;
            }
            t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
    } }
    function Wt(e, t, n) { if (t != null && (t = `` + Mt(t), t !== e.value && (e.value = t), n == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
    } e.defaultValue = n == null ? `` : `` + Mt(n); }
    function Gt(e, t, n, r) { if (t == null) {
        if (r != null) {
            if (n != null)
                throw Error(i(92));
            if (M(r)) {
                if (1 < r.length)
                    throw Error(i(93));
                r = r[0];
            }
            n = r;
        }
        n ??= ``, t = n;
    } n = Mt(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), Ft(e); }
    function Kt(e, t) { if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return;
        }
    } e.textContent = t; }
    var qt = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
    function Jt(e, t, n) { var r = t.indexOf(`--`) === 0; n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || qt.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`; }
    function Yt(e, t, n) { if (t != null && typeof t != `object`)
        throw Error(i(62)); if (e = e.style, n != null) {
        for (var r in n)
            !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``);
        for (var a in t)
            r = t[a], t.hasOwnProperty(a) && n[a] !== r && Jt(e, a, r);
    }
    else
        for (var o in t)
            t.hasOwnProperty(o) && Jt(e, o, t[o]); }
    function Xt(e) { if (e.indexOf(`-`) === -1)
        return !1; switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`: return !1;
        default: return !0;
    } }
    var Zt = new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), Qt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function $t(e) { return Qt.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e; }
    function en() { }
    var tn = null;
    function nn(e) { return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e; }
    var rn = null, an = null;
    function on(e) { var t = _t(e); if (t && (e = t.stateNode)) {
        var n = e[ct] || null;
        a: switch (e = t.stateNode, t.type) {
            case `input`:
                if (Bt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
                    for (n = e; n.parentNode;)
                        n = n.parentNode;
                    for (n = n.querySelectorAll(`input[name="` + zt(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++) {
                        var r = n[t];
                        if (r !== e && r.form === e.form) {
                            var a = r[ct] || null;
                            if (!a)
                                throw Error(i(90));
                            Bt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
                        }
                    }
                    for (t = 0; t < n.length; t++)
                        r = n[t], r.form === e.form && It(r);
                }
                break a;
            case `textarea`:
                Wt(e, n.value, n.defaultValue);
                break a;
            case `select`: t = n.value, t != null && Ut(e, !!n.multiple, t, !1);
        }
    } }
    var sn = !1;
    function cn(e, t, n) { if (sn)
        return e(t, n); sn = !0; try {
        return e(t);
    }
    finally {
        if (sn = !1, (rn !== null || an !== null) && (Cu(), rn && (t = rn, e = an, an = rn = null, on(t), e)))
            for (t = 0; t < e.length; t++)
                on(e[t]);
    } }
    function ln(e, t) { var n = e.stateNode; if (n === null)
        return null; var r = n[ct] || null; if (r === null)
        return null; n = r[t]; a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
            (r = !r.disabled) || (e = e.type, r = e !== `button` && e !== `input` && e !== `select` && e !== `textarea`), e = !r;
            break a;
        default: e = !1;
    } if (e)
        return null; if (n && typeof n != `function`)
        throw Error(i(231, t, typeof n)); return n; }
    var un = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0), dn = !1;
    if (un)
        try {
            var fn = {};
            Object.defineProperty(fn, "passive", { get: function () { dn = !0; } }), window.addEventListener(`test`, fn, fn), window.removeEventListener(`test`, fn, fn);
        }
        catch {
            dn = !1;
        }
    var pn = null, mn = null, hn = null;
    function gn() { if (hn)
        return hn; var e, t = mn, n = t.length, r, i = `value` in pn ? pn.value : pn.textContent, a = i.length; for (e = 0; e < n && t[e] === i[e]; e++)
        ; var o = n - e; for (r = 1; r <= o && t[n - r] === i[a - r]; r++)
        ; return hn = i.slice(e, 1 < r ? 1 - r : void 0); }
    function R(e) { var t = e.keyCode; return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0; }
    function _n() { return !0; }
    function vn() { return !1; }
    function z(e) { function t(t, n, r, i, a) { for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e)
        e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]); return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? _n : vn, this.isPropagationStopped = vn, this; } return h(t.prototype, { preventDefault: function () { this.defaultPrevented = !0; var e = this.nativeEvent; e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = _n); }, stopPropagation: function () { var e = this.nativeEvent; e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = _n); }, persist: function () { }, isPersistent: _n }), t; }
    var yn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function (e) { return e.timeStamp || Date.now(); }, defaultPrevented: 0, isTrusted: 0 }, bn = z(yn), xn = h({}, yn, { view: 0, detail: 0 }), Sn = z(xn), Cn, wn, Tn, En = h({}, xn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ln, button: 0, buttons: 0, relatedTarget: function (e) { return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget; }, movementX: function (e) { return `movementX` in e ? e.movementX : (e !== Tn && (Tn && e.type === `mousemove` ? (Cn = e.screenX - Tn.screenX, wn = e.screenY - Tn.screenY) : wn = Cn = 0, Tn = e), Cn); }, movementY: function (e) { return `movementY` in e ? e.movementY : wn; } }), Dn = z(En), On = z(h({}, En, { dataTransfer: 0 })), kn = z(h({}, xn, { relatedTarget: 0 })), An = z(h({}, yn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), jn = z(h({}, yn, { clipboardData: function (e) { return `clipboardData` in e ? e.clipboardData : window.clipboardData; } })), Mn = z(h({}, yn, { data: 0 })), Nn = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, Pn = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, Fn = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
    function In(e) { var t = this.nativeEvent; return t.getModifierState ? t.getModifierState(e) : (e = Fn[e]) ? !!t[e] : !1; }
    function Ln() { return In; }
    var Rn = z(h({}, xn, { key: function (e) { if (e.key) {
            var t = Nn[e.key] || e.key;
            if (t !== `Unidentified`)
                return t;
        } return e.type === `keypress` ? (e = R(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Pn[e.keyCode] || `Unidentified` : ``; }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ln, charCode: function (e) { return e.type === `keypress` ? R(e) : 0; }, keyCode: function (e) { return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0; }, which: function (e) { return e.type === `keypress` ? R(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0; } })), zn = z(h({}, En, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), Bn = z(h({}, xn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ln })), Vn = z(h({}, yn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), Hn = z(h({}, En, { deltaX: function (e) { return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0; }, deltaY: function (e) { return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0; }, deltaZ: 0, deltaMode: 0 })), Un = z(h({}, yn, { newState: 0, oldState: 0 })), Wn = [9, 13, 27, 32], Gn = un && `CompositionEvent` in window, Kn = null;
    un && `documentMode` in document && (Kn = document.documentMode);
    var qn = un && `TextEvent` in window && !Kn, Jn = un && (!Gn || Kn && 8 < Kn && 11 >= Kn), Yn = ` `, Xn = !1;
    function Zn(e, t) { switch (e) {
        case `keyup`: return Wn.indexOf(t.keyCode) !== -1;
        case `keydown`: return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`: return !0;
        default: return !1;
    } }
    function Qn(e) { return e = e.detail, typeof e == `object` && `data` in e ? e.data : null; }
    var $n = !1;
    function er(e, t) { switch (e) {
        case `compositionend`: return Qn(t);
        case `keypress`: return t.which === 32 ? (Xn = !0, Yn) : null;
        case `textInput`: return e = t.data, e === Yn && Xn ? null : e;
        default: return null;
    } }
    function tr(e, t) { if ($n)
        return e === `compositionend` || !Gn && Zn(e, t) ? (e = gn(), hn = mn = pn = null, $n = !1, e) : null; switch (e) {
        case `paste`: return null;
        case `keypress`:
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which);
            }
            return null;
        case `compositionend`: return Jn && t.locale !== `ko` ? null : t.data;
        default: return null;
    } }
    var nr = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
    function rr(e) { var t = e && e.nodeName && e.nodeName.toLowerCase(); return t === `input` ? !!nr[e.type] : t === `textarea`; }
    function ir(e, t, n, r) { rn ? an ? an.push(r) : an = [r] : rn = r, t = Ad(t, `onChange`), 0 < t.length && (n = new bn(`onChange`, `change`, null, n, r), e.push({ event: n, listeners: t })); }
    var ar = null, or = null;
    function sr(e) { Cd(e, 0); }
    function cr(e) { if (It(vt(e)))
        return e; }
    function lr(e, t) { if (e === `change`)
        return t; }
    var ur = !1;
    if (un) {
        var dr;
        if (un) {
            var fr = `oninput` in document;
            if (!fr) {
                var pr = document.createElement(`div`);
                pr.setAttribute(`oninput`, `return;`), fr = typeof pr.oninput == `function`;
            }
            dr = fr;
        }
        else
            dr = !1;
        ur = dr && (!document.documentMode || 9 < document.documentMode);
    }
    function mr() { ar && (ar.detachEvent(`onpropertychange`, hr), or = ar = null); }
    function hr(e) { if (e.propertyName === `value` && cr(or)) {
        var t = [];
        ir(t, or, e, nn(e)), cn(sr, t);
    } }
    function gr(e, t, n) { e === `focusin` ? (mr(), ar = t, or = n, ar.attachEvent(`onpropertychange`, hr)) : e === `focusout` && mr(); }
    function _r(e) { if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return cr(or); }
    function vr(e, t) { if (e === `click`)
        return cr(t); }
    function yr(e, t) { if (e === `input` || e === `change`)
        return cr(t); }
    function br(e, t) { return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t; }
    var xr = typeof Object.is == `function` ? Object.is : br;
    function Sr(e, t) { if (xr(e, t))
        return !0; if (typeof e != `object` || !e || typeof t != `object` || !t)
        return !1; var n = Object.keys(e), r = Object.keys(t); if (n.length !== r.length)
        return !1; for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!xe.call(t, i) || !xr(e[i], t[i]))
            return !1;
    } return !0; }
    function Cr(e) { for (; e && e.firstChild;)
        e = e.firstChild; return e; }
    function wr(e, t) { var n = Cr(e); e = 0; for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t)
                return { node: n, offset: t - e };
            e = r;
        }
        a: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break a;
                }
                n = n.parentNode;
            }
            n = void 0;
        }
        n = Cr(n);
    } }
    function Tr(e, t) { return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tr(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1; }
    function Er(e) { e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window; for (var t = Lt(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == `string`;
        }
        catch {
            n = !1;
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = Lt(e.document);
    } return t; }
    function Dr(e) { var t = e && e.nodeName && e.nodeName.toLowerCase(); return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`); }
    var Or = un && `documentMode` in document && 11 >= document.documentMode, kr = null, Ar = null, jr = null, Mr = !1;
    function Nr(e, t, n) { var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument; Mr || kr == null || kr !== Lt(r) || (r = kr, `selectionStart` in r && Dr(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), jr && Sr(jr, r) || (jr = r, r = Ad(Ar, `onSelect`), 0 < r.length && (t = new bn(`onSelect`, `select`, null, t, n), e.push({ event: t, listeners: r }), t.target = kr))); }
    function Pr(e, t) { var n = {}; return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n; }
    var Fr = { animationend: Pr(`Animation`, `AnimationEnd`), animationiteration: Pr(`Animation`, `AnimationIteration`), animationstart: Pr(`Animation`, `AnimationStart`), transitionrun: Pr(`Transition`, `TransitionRun`), transitionstart: Pr(`Transition`, `TransitionStart`), transitioncancel: Pr(`Transition`, `TransitionCancel`), transitionend: Pr(`Transition`, `TransitionEnd`) }, Ir = {}, Lr = {};
    un && (Lr = document.createElement(`div`).style, `AnimationEvent` in window || (delete Fr.animationend.animation, delete Fr.animationiteration.animation, delete Fr.animationstart.animation), `TransitionEvent` in window || delete Fr.transitionend.transition);
    function Rr(e) { if (Ir[e])
        return Ir[e]; if (!Fr[e])
        return e; var t = Fr[e], n; for (n in t)
        if (t.hasOwnProperty(n) && n in Lr)
            return Ir[e] = t[n]; return e; }
    var zr = Rr(`animationend`), Br = Rr(`animationiteration`), Vr = Rr(`animationstart`), Hr = Rr(`transitionrun`), Ur = Rr(`transitionstart`), Wr = Rr(`transitioncancel`), Gr = Rr(`transitionend`), Kr = new Map, qr = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
    qr.push(`scrollEnd`);
    function Jr(e, t) { Kr.set(e, t), Ct(t, [e]); }
    var Yr = typeof reportError == `function` ? reportError : function (e) { if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
        var t = new window.ErrorEvent(`error`, { bubbles: !0, cancelable: !0, message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e), error: e });
        if (!window.dispatchEvent(t))
            return;
    }
    else if (typeof process == `object` && typeof process.emit == `function`) {
        process.emit(`uncaughtException`, e);
        return;
    } console.error(e); }, B = [], Xr = 0, Zr = 0;
    function Qr() { for (var e = Xr, t = Zr = Xr = 0; t < e;) {
        var n = B[t];
        B[t++] = null;
        var r = B[t];
        B[t++] = null;
        var i = B[t];
        B[t++] = null;
        var a = B[t];
        if (B[t++] = null, r !== null && i !== null) {
            var o = r.pending;
            o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
        }
        a !== 0 && ni(n, i, a);
    } }
    function $r(e, t, n, r) { B[Xr++] = e, B[Xr++] = t, B[Xr++] = n, B[Xr++] = r, Zr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r); }
    function ei(e, t, n, r) { return $r(e, t, n, r), ri(e); }
    function ti(e, t) { return $r(e, null, null, t), ri(e); }
    function ni(e, t, n) { e.lanes |= n; var r = e.alternate; r !== null && (r.lanes |= n); for (var i = !1, a = e.return; a !== null;)
        a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return; return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Re(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null; }
    function ri(e) { if (50 < mu)
        throw mu = 0, hu = null, Error(i(185)); for (var t = e.return; t !== null;)
        e = t, t = e.return; return e.tag === 3 ? e.stateNode : null; }
    var ii = {};
    function ai(e, t, n, r) { this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null; }
    function oi(e, t, n, r) { return new ai(e, t, n, r); }
    function si(e) { return e = e.prototype, !(!e || !e.isReactComponent); }
    function ci(e, t) { var n = e.alternate; return n === null ? (n = oi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n; }
    function li(e, t) { e.flags &= 65011714; var n = e.alternate; return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), e; }
    function ui(e, t, n, r, a, o) { var s = 0; if (r = e, typeof e == `function`)
        si(e) && (s = 1);
    else if (typeof e == `string`)
        s = Wf(e, n, oe.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
    else
        a: switch (e) {
            case k: return e = oi(31, n, t, a), e.elementType = k, e.lanes = o, e;
            case y: return di(n.children, a, o, t);
            case b:
                s = 8, a |= 24;
                break;
            case x: return e = oi(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
            case T: return e = oi(13, n, t, a), e.elementType = T, e.lanes = o, e;
            case E: return e = oi(19, n, t, a), e.elementType = E, e.lanes = o, e;
            default:
                if (typeof e == `object` && e)
                    switch (e.$$typeof) {
                        case C:
                            s = 10;
                            break a;
                        case S:
                            s = 9;
                            break a;
                        case w:
                            s = 11;
                            break a;
                        case D:
                            s = 14;
                            break a;
                        case O:
                            s = 16, r = null;
                            break a;
                    }
                s = 29, n = Error(i(130, e === null ? `null` : typeof e, ``)), r = null;
        } return t = oi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t; }
    function di(e, t, n, r) { return e = oi(7, e, r, t), e.lanes = n, e; }
    function fi(e, t, n) { return e = oi(6, e, null, t), e.lanes = n, e; }
    function pi(e) { var t = oi(18, null, null, 0); return t.stateNode = e, t; }
    function mi(e, t, n) { return t = oi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t; }
    var hi = new WeakMap;
    function gi(e, t) { if (typeof e == `object` && e) {
        var n = hi.get(e);
        return n === void 0 ? (t = { value: e, source: t, stack: be(t) }, hi.set(e, t), t) : n;
    } return { value: e, source: t, stack: be(t) }; }
    var _i = [], vi = 0, yi = null, bi = 0, xi = [], Si = 0, Ci = null, wi = 1, Ti = ``;
    function Ei(e, t) { _i[vi++] = bi, _i[vi++] = yi, yi = e, bi = t; }
    function Di(e, t, n) { xi[Si++] = wi, xi[Si++] = Ti, xi[Si++] = Ci, Ci = e; var r = wi; e = Ti; var i = 32 - Re(r) - 1; r &= ~(1 << i), n += 1; var a = 32 - Re(t) + i; if (30 < a) {
        var o = i - i % 5;
        a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, wi = 1 << 32 - Re(t) + i | n << i | r, Ti = a + e;
    }
    else
        wi = 1 << a | n << i | r, Ti = e; }
    function Oi(e) { e.return !== null && (Ei(e, 1), Di(e, 1, 0)); }
    function ki(e) { for (; e === yi;)
        yi = _i[--vi], _i[vi] = null, bi = _i[--vi], _i[vi] = null; for (; e === Ci;)
        Ci = xi[--Si], xi[Si] = null, Ti = xi[--Si], xi[Si] = null, wi = xi[--Si], xi[Si] = null; }
    function Ai(e, t) { xi[Si++] = wi, xi[Si++] = Ti, xi[Si++] = Ci, wi = t.id, Ti = t.overflow, Ci = e; }
    var ji = null, Mi = null, V = !1, Ni = null, Pi = !1, Fi = Error(i(519));
    function Ii(e) { throw Hi(gi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), Fi; }
    function Li(e) { var t = e.stateNode, n = e.type, r = e.memoizedProps; switch (t[st] = e, t[ct] = r, n) {
        case `dialog`:
            J(`cancel`, t), J(`close`, t);
            break;
        case `iframe`:
        case `object`:
        case `embed`:
            J(`load`, t);
            break;
        case `video`:
        case `audio`:
            for (n = 0; n < xd.length; n++)
                J(xd[n], t);
            break;
        case `source`:
            J(`error`, t);
            break;
        case `img`:
        case `image`:
        case `link`:
            J(`error`, t), J(`load`, t);
            break;
        case `details`:
            J(`toggle`, t);
            break;
        case `input`:
            J(`invalid`, t), Vt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
            break;
        case `select`:
            J(`invalid`, t);
            break;
        case `textarea`: J(`invalid`, t), Gt(t, r.value, r.defaultValue, r.children);
    } n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || Fd(t.textContent, n) ? (r.popover != null && (J(`beforetoggle`, t), J(`toggle`, t)), r.onScroll != null && J(`scroll`, t), r.onScrollEnd != null && J(`scrollend`, t), r.onClick != null && (t.onclick = en), t = !0) : t = !1, t || Ii(e, !0); }
    function Ri(e) { for (ji = e.return; ji;)
        switch (ji.tag) {
            case 5:
            case 31:
            case 13:
                Pi = !1;
                return;
            case 27:
            case 3:
                Pi = !0;
                return;
            default: ji = ji.return;
        } }
    function zi(e) { if (e !== ji)
        return !1; if (!V)
        return Ri(e), V = !0, !1; var t = e.tag, n; if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === `form` || n === `button` || Kd(e.type, e.memoizedProps)), n = !n), n && Mi && Ii(e), Ri(e), t === 13) {
        if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e)
            throw Error(i(317));
        Mi = ff(e);
    }
    else if (t === 31) {
        if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e)
            throw Error(i(317));
        Mi = ff(e);
    }
    else
        t === 27 ? (t = Mi, $d(e.type) ? (e = df, df = null, Mi = e) : Mi = t) : Mi = ji ? uf(e.stateNode.nextSibling) : null; return !0; }
    function Bi() { Mi = ji = null, V = !1; }
    function Vi() { var e = Ni; return e !== null && (eu === null ? eu = e : eu.push.apply(eu, e), Ni = null), e; }
    function Hi(e) { Ni === null ? Ni = [e] : Ni.push(e); }
    var Ui = F(null), Wi = null, Gi = null;
    function Ki(e, t, n) { L(Ui, t._currentValue), t._currentValue = n; }
    function qi(e) { e._currentValue = Ui.current, I(Ui); }
    function Ji(e, t, n) { for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n)
            break;
        e = e.return;
    } }
    function Yi(e, t, n, r) { var a = e.child; for (a !== null && (a.return = e); a !== null;) {
        var o = a.dependencies;
        if (o !== null) {
            var s = a.child;
            o = o.firstContext;
            a: for (; o !== null;) {
                var c = o;
                o = a;
                for (var l = 0; l < t.length; l++)
                    if (c.context === t[l]) {
                        o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Ji(o.return, n, e), r || (s = null);
                        break a;
                    }
                o = c.next;
            }
        }
        else if (a.tag === 18) {
            if (s = a.return, s === null)
                throw Error(i(341));
            s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Ji(s, n, e), s = null;
        }
        else
            s = a.child;
        if (s !== null)
            s.return = a;
        else
            for (s = a; s !== null;) {
                if (s === e) {
                    s = null;
                    break;
                }
                if (a = s.sibling, a !== null) {
                    a.return = s.return, s = a;
                    break;
                }
                s = s.return;
            }
        a = s;
    } }
    function Xi(e, t, n, r) { e = null; for (var a = t, o = !1; a !== null;) {
        if (!o) {
            if (a.flags & 524288)
                o = !0;
            else if (a.flags & 262144)
                break;
        }
        if (a.tag === 10) {
            var s = a.alternate;
            if (s === null)
                throw Error(i(387));
            if (s = s.memoizedProps, s !== null) {
                var c = a.type;
                xr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
            }
        }
        else if (a === le.current) {
            if (s = a.alternate, s === null)
                throw Error(i(387));
            s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [$f] : e.push($f));
        }
        a = a.return;
    } e !== null && Yi(t, e, n, r), t.flags |= 262144; }
    function Zi(e) { for (e = e.firstContext; e !== null;) {
        if (!xr(e.context._currentValue, e.memoizedValue))
            return !0;
        e = e.next;
    } return !1; }
    function Qi(e) { Wi = e, Gi = null, e = e.dependencies, e !== null && (e.firstContext = null); }
    function $i(e) { return ta(Wi, e); }
    function ea(e, t) { return Wi === null && Qi(e), ta(e, t); }
    function ta(e, t) { var n = t._currentValue; if (t = { context: t, memoizedValue: n, next: null }, Gi === null) {
        if (e === null)
            throw Error(i(308));
        Gi = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    }
    else
        Gi = Gi.next = t; return n; }
    var na = typeof AbortController < `u` ? AbortController : function () { var e = [], t = this.signal = { aborted: !1, addEventListener: function (t, n) { e.push(n); } }; this.abort = function () { t.aborted = !0, e.forEach(function (e) { return e(); }); }; }, ra = t.unstable_scheduleCallback, ia = t.unstable_NormalPriority, aa = { $$typeof: C, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function oa() { return { controller: new na, data: new Map, refCount: 0 }; }
    function sa(e) { e.refCount--, e.refCount === 0 && ra(ia, function () { e.controller.abort(); }); }
    var ca = null, la = 0, ua = 0, da = null;
    function fa(e, t) { if (ca === null) {
        var n = ca = [];
        la = 0, ua = hd(), da = { status: `pending`, value: void 0, then: function (e) { n.push(e); } };
    } return la++, t.then(pa, pa), t; }
    function pa() { if (--la === 0 && ca !== null) {
        da !== null && (da.status = `fulfilled`);
        var e = ca;
        ca = null, ua = 0, da = null;
        for (var t = 0; t < e.length; t++)
            (0, e[t])();
    } }
    function ma(e, t) { var n = [], r = { status: `pending`, value: null, reason: null, then: function (e) { n.push(e); } }; return e.then(function () { r.status = `fulfilled`, r.value = t; for (var e = 0; e < n.length; e++)
        (0, n[e])(t); }, function (e) { for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
        (0, n[e])(void 0); }), r; }
    var ha = N.S;
    N.S = function (e, t) { ru = Ee(), typeof t == `object` && t && typeof t.then == `function` && fa(e, t), ha !== null && ha(e, t); };
    var ga = F(null);
    function _a() { var e = ga.current; return e === null ? G.pooledCache : e; }
    function va(e, t) { t === null ? L(ga, ga.current) : L(ga, t.pool); }
    function ya() { var e = _a(); return e === null ? null : { parent: aa._currentValue, pool: e }; }
    var ba = Error(i(460)), xa = Error(i(474)), Sa = Error(i(542)), Ca = { then: function () { } };
    function wa(e) { return e = e.status, e === `fulfilled` || e === `rejected`; }
    function Ta(e, t, n) { switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(en, en), t = n), t.status) {
        case `fulfilled`: return t.value;
        case `rejected`: throw e = t.reason, ka(e), e;
        default:
            if (typeof t.status == `string`)
                t.then(en, en);
            else {
                if (e = G, e !== null && 100 < e.shellSuspendCounter)
                    throw Error(i(482));
                e = t, e.status = `pending`, e.then(function (e) { if (t.status === `pending`) {
                    var n = t;
                    n.status = `fulfilled`, n.value = e;
                } }, function (e) { if (t.status === `pending`) {
                    var n = t;
                    n.status = `rejected`, n.reason = e;
                } });
            }
            switch (t.status) {
                case `fulfilled`: return t.value;
                case `rejected`: throw e = t.reason, ka(e), e;
            }
            throw Da = t, ba;
    } }
    function Ea(e) { try {
        var t = e._init;
        return t(e._payload);
    }
    catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function` ? (Da = e, ba) : e;
    } }
    var Da = null;
    function Oa() { if (Da === null)
        throw Error(i(459)); var e = Da; return Da = null, e; }
    function ka(e) { if (e === ba || e === Sa)
        throw Error(i(483)); }
    var Aa = null, ja = 0;
    function Ma(e) { var t = ja; return ja += 1, Aa === null && (Aa = []), Ta(Aa, e, t); }
    function Na(e, t) { t = t.props.ref, e.ref = t === void 0 ? null : t; }
    function Pa(e, t) { throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e))); }
    function Fa(e) { function t(t, n) { if (e) {
        var r = t.deletions;
        r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
    } } function n(n, r) { if (!e)
        return null; for (; r !== null;)
        t(n, r), r = r.sibling; return null; } function r(e) { for (var t = new Map; e !== null;)
        e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling; return t; } function a(e, t) { return e = ci(e, t), e.index = 0, e.sibling = null, e; } function o(t, n, r) { return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n); } function s(t) { return e && t.alternate === null && (t.flags |= 67108866), t; } function c(e, t, n, r) { return t === null || t.tag !== 6 ? (t = fi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t); } function l(e, t, n, r) { var i = n.type; return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == `object` && i && i.$$typeof === O && Ea(i) === t.type) ? (t = a(t, n.props), Na(t, n), t.return = e, t) : (t = ui(n.type, n.key, n.props, null, e.mode, r), Na(t, n), t.return = e, t); } function u(e, t, n, r) { return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = mi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t); } function d(e, t, n, r, i) { return t === null || t.tag !== 7 ? (t = di(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t); } function f(e, t, n) { if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`)
        return t = fi(`` + t, e.mode, n), t.return = e, t; if (typeof t == `object` && t) {
        switch (t.$$typeof) {
            case _: return n = ui(t.type, t.key, t.props, null, e.mode, n), Na(n, t), n.return = e, n;
            case v: return t = mi(t, e.mode, n), t.return = e, t;
            case O: return t = Ea(t), f(e, t, n);
        }
        if (M(t) || j(t))
            return t = di(t, e.mode, n, null), t.return = e, t;
        if (typeof t.then == `function`)
            return f(e, Ma(t), n);
        if (t.$$typeof === C)
            return f(e, ea(e, t), n);
        Pa(e, t);
    } return null; } function p(e, t, n, r) { var i = t === null ? null : t.key; if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`)
        return i === null ? c(e, t, `` + n, r) : null; if (typeof n == `object` && n) {
        switch (n.$$typeof) {
            case _: return n.key === i ? l(e, t, n, r) : null;
            case v: return n.key === i ? u(e, t, n, r) : null;
            case O: return n = Ea(n), p(e, t, n, r);
        }
        if (M(n) || j(n))
            return i === null ? d(e, t, n, r, null) : null;
        if (typeof n.then == `function`)
            return p(e, t, Ma(n), r);
        if (n.$$typeof === C)
            return p(e, t, ea(e, n), r);
        Pa(e, n);
    } return null; } function m(e, t, n, r, i) { if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`)
        return e = e.get(n) || null, c(t, e, `` + r, i); if (typeof r == `object` && r) {
        switch (r.$$typeof) {
            case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
            case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
            case O: return r = Ea(r), m(e, t, n, r, i);
        }
        if (M(r) || j(r))
            return e = e.get(n) || null, d(t, e, r, i, null);
        if (typeof r.then == `function`)
            return m(e, t, n, Ma(r), i);
        if (r.$$typeof === C)
            return m(e, t, n, ea(t, r), i);
        Pa(t, r);
    } return null; } function h(i, a, s, c) { for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
        d.index > h ? (g = d, d = null) : g = d.sibling;
        var _ = p(i, d, s[h], c);
        if (_ === null) {
            d === null && (d = g);
            break;
        }
        e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
    } if (h === s.length)
        return n(i, d), V && Ei(i, h), l; if (d === null) {
        for (; h < s.length; h++)
            d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
        return V && Ei(i, h), l;
    } for (d = r(d); h < s.length; h++)
        g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g); return e && d.forEach(function (e) { return t(i, e); }), V && Ei(i, h), l; } function g(a, s, c, l) { if (c == null)
        throw Error(i(151)); for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
        h.index > g ? (_ = h, h = null) : _ = h.sibling;
        var y = p(a, h, v.value, l);
        if (y === null) {
            h === null && (h = _);
            break;
        }
        e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
    } if (v.done)
        return n(a, h), V && Ei(a, g), u; if (h === null) {
        for (; !v.done; g++, v = c.next())
            v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
        return V && Ei(a, g), u;
    } for (h = r(h); !v.done; g++, v = c.next())
        v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v); return e && h.forEach(function (e) { return t(a, e); }), V && Ei(a, g), u; } function b(e, r, o, c) { if (typeof o == `object` && o && o.type === y && o.key === null && (o = o.props.children), typeof o == `object` && o) {
        switch (o.$$typeof) {
            case _:
                a: {
                    for (var l = o.key; r !== null;) {
                        if (r.key === l) {
                            if (l = o.type, l === y) {
                                if (r.tag === 7) {
                                    n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
                                    break a;
                                }
                            }
                            else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === O && Ea(l) === r.type) {
                                n(e, r.sibling), c = a(r, o.props), Na(c, o), c.return = e, e = c;
                                break a;
                            }
                            n(e, r);
                            break;
                        }
                        t(e, r), r = r.sibling;
                    }
                    o.type === y ? (c = di(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ui(o.type, o.key, o.props, null, e.mode, c), Na(c, o), c.return = e, e = c);
                }
                return s(e);
            case v:
                a: {
                    for (l = o.key; r !== null;) {
                        if (r.key === l) {
                            if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
                                n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
                                break a;
                            }
                            n(e, r);
                            break;
                        }
                        t(e, r), r = r.sibling;
                    }
                    c = mi(o, e.mode, c), c.return = e, e = c;
                }
                return s(e);
            case O: return o = Ea(o), b(e, r, o, c);
        }
        if (M(o))
            return h(e, r, o, c);
        if (j(o)) {
            if (l = j(o), typeof l != `function`)
                throw Error(i(150));
            return o = l.call(o), g(e, r, o, c);
        }
        if (typeof o.then == `function`)
            return b(e, r, Ma(o), c);
        if (o.$$typeof === C)
            return b(e, r, ea(e, o), c);
        Pa(e, o);
    } return typeof o == `string` && o !== `` || typeof o == `number` || typeof o == `bigint` ? (o = `` + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = fi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r); } return function (e, t, n, r) { try {
        ja = 0;
        var i = b(e, t, n, r);
        return Aa = null, i;
    }
    catch (t) {
        if (t === ba || t === Sa)
            throw t;
        var a = oi(29, t, null, e.mode);
        return a.lanes = r, a.return = e, a;
    } }; }
    var Ia = Fa(!0), La = Fa(!1), Ra = !1;
    function za(e) { e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null }; }
    function Ba(e, t) { e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, callbacks: null }); }
    function Va(e) { return { lane: e, tag: 0, payload: null, callback: null, next: null }; }
    function Ha(e, t, n) { var r = e.updateQueue; if (r === null)
        return null; if (r = r.shared, Bl & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ri(e), ni(e, null, n), t;
    } return $r(e, r, t, n), ri(e); }
    function Ua(e, t, n) { if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, et(e, n);
    } }
    function Wa(e, t) { var n = e.updateQueue, r = e.alternate; if (r !== null && (r = r.updateQueue, n === r)) {
        var i = null, a = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var o = { lane: n.lane, tag: n.tag, payload: n.payload, callback: null, next: null };
                a === null ? i = a = o : a = a.next = o, n = n.next;
            } while (n !== null);
            a === null ? i = a = t : a = a.next = t;
        }
        else
            i = a = t;
        n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: a, shared: r.shared, callbacks: r.callbacks }, e.updateQueue = n;
        return;
    } e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t; }
    var Ga = !1;
    function Ka() { if (Ga) {
        var e = da;
        if (e !== null)
            throw e;
    } }
    function qa(e, t, n, r) { Ga = !1; var i = e.updateQueue; Ra = !1; var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending; if (s !== null) {
        i.shared.pending = null;
        var c = s, l = c.next;
        c.next = null, o === null ? a = l : o.next = l, o = c;
        var u = e.alternate;
        u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
    } if (a !== null) {
        var d = i.baseState;
        o = 0, u = l = c = null, s = a;
        do {
            var f = s.lane & -536870913, p = f !== s.lane;
            if (p ? (q & f) === f : (r & f) === f) {
                f !== 0 && f === ua && (Ga = !0), u !== null && (u = u.next = { lane: 0, tag: s.tag, payload: s.payload, callback: null, next: null });
                a: {
                    var m = e, g = s;
                    f = t;
                    var _ = n;
                    switch (g.tag) {
                        case 1:
                            if (m = g.payload, typeof m == `function`) {
                                d = m.call(_, d, f);
                                break a;
                            }
                            d = m;
                            break a;
                        case 3: m.flags = m.flags & -65537 | 128;
                        case 0:
                            if (m = g.payload, f = typeof m == `function` ? m.call(_, d, f) : m, f == null)
                                break a;
                            d = h({}, d, f);
                            break a;
                        case 2: Ra = !0;
                    }
                }
                f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
            }
            else
                p = { lane: f, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
            if (s = s.next, s === null) {
                if (s = i.shared.pending, s === null)
                    break;
                p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
            }
        } while (1);
        u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Jl |= o, e.lanes = o, e.memoizedState = d;
    } }
    function Ja(e, t) { if (typeof e != `function`)
        throw Error(i(191, e)); e.call(t); }
    function Ya(e, t) { var n = e.callbacks; if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++)
            Ja(n[e], t); }
    var Xa = F(null), Za = F(0);
    function Qa(e, t) { e = Kl, L(Za, e), L(Xa, t), Kl = e | t.baseLanes; }
    function $a() { L(Za, Kl), L(Xa, Xa.current); }
    function eo() { Kl = Za.current, I(Xa), I(Za); }
    var to = F(null), no = null;
    function ro(e) { var t = e.alternate; L(co, co.current & 1), L(to, e), no === null && (t === null || Xa.current !== null || t.memoizedState !== null) && (no = e); }
    function io(e) { L(co, co.current), L(to, e), no === null && (no = e); }
    function ao(e) { e.tag === 22 ? (L(co, co.current), L(to, e), no === null && (no = e)) : oo(e); }
    function oo() { L(co, co.current), L(to, to.current); }
    function so(e) { I(to), no === e && (no = null), I(co); }
    var co = F(0);
    function lo(e) { for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || sf(n) || cf(n)))
                return t;
        }
        else if (t.tag === 19 && (t.memoizedProps.revealOrder === `forwards` || t.memoizedProps.revealOrder === `backwards` || t.memoizedProps.revealOrder === `unstable_legacy-backwards` || t.memoizedProps.revealOrder === `together`)) {
            if (t.flags & 128)
                return t;
        }
        else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue;
        }
        if (t === e)
            break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
    } return null; }
    var uo = 0, H = null, fo = null, po = null, mo = !1, ho = !1, go = !1, _o = 0, vo = 0, yo = null, bo = 0;
    function xo() { throw Error(i(321)); }
    function So(e, t) { if (t === null)
        return !1; for (var n = 0; n < t.length && n < e.length; n++)
        if (!xr(e[n], t[n]))
            return !1; return !0; }
    function Co(e, t, n, r, i, a) { return uo = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? Bs : Vs, go = !1, a = n(r, i), go = !1, ho && (a = To(t, n, r, i)), wo(e), a; }
    function wo(e) { N.H = zs; var t = fo !== null && fo.next !== null; if (uo = 0, po = fo = H = null, mo = !1, vo = 0, yo = null, t)
        throw Error(i(300)); e === null || ic || (e = e.dependencies, e !== null && Zi(e) && (ic = !0)); }
    function To(e, t, n, r) { H = e; var a = 0; do {
        if (ho && (yo = null), vo = 0, ho = !1, 25 <= a)
            throw Error(i(301));
        if (a += 1, po = fo = null, e.updateQueue != null) {
            var o = e.updateQueue;
            o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
        }
        N.H = Hs, o = t(n, r);
    } while (ho); return o; }
    function Eo() { var e = N.H, t = e.useState()[0]; return t = typeof t.then == `function` ? No(t) : t, e = e.useState()[0], (fo === null ? null : fo.memoizedState) !== e && (H.flags |= 1024), t; }
    function Do() { var e = _o !== 0; return _o = 0, e; }
    function Oo(e, t, n) { t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n; }
    function ko(e) { if (mo) {
        for (e = e.memoizedState; e !== null;) {
            var t = e.queue;
            t !== null && (t.pending = null), e = e.next;
        }
        mo = !1;
    } uo = 0, po = fo = H = null, ho = !1, vo = _o = 0, yo = null; }
    function Ao() { var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null }; return po === null ? H.memoizedState = po = e : po = po.next = e, po; }
    function jo() { if (fo === null) {
        var e = H.alternate;
        e = e === null ? null : e.memoizedState;
    }
    else
        e = fo.next; var t = po === null ? H.memoizedState : po.next; if (t !== null)
        po = t, fo = e;
    else {
        if (e === null)
            throw H.alternate === null ? Error(i(467)) : Error(i(310));
        fo = e, e = { memoizedState: fo.memoizedState, baseState: fo.baseState, baseQueue: fo.baseQueue, queue: fo.queue, next: null }, po === null ? H.memoizedState = po = e : po = po.next = e;
    } return po; }
    function Mo() { return { lastEffect: null, events: null, stores: null, memoCache: null }; }
    function No(e) { var t = vo; return vo += 1, yo === null && (yo = []), e = Ta(yo, e, t), t = H, (po === null ? t.memoizedState : po.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? Bs : Vs), e; }
    function Po(e) { if (typeof e == `object` && e) {
        if (typeof e.then == `function`)
            return No(e);
        if (e.$$typeof === C)
            return $i(e);
    } throw Error(i(438, String(e))); }
    function Fo(e) { var t = null, n = H.updateQueue; if (n !== null && (t = n.memoCache), t == null) {
        var r = H.alternate;
        r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = { data: r.data.map(function (e) { return e.slice(); }), index: 0 })));
    } if (t ??= { data: [], index: 0 }, n === null && (n = Mo(), H.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++)
            n[r] = A; return t.index++, n; }
    function Io(e, t) { return typeof t == `function` ? t(e) : t; }
    function Lo(e) { return Ro(jo(), fo, e); }
    function Ro(e, t, n) { var r = e.queue; if (r === null)
        throw Error(i(311)); r.lastRenderedReducer = n; var a = e.baseQueue, o = r.pending; if (o !== null) {
        if (a !== null) {
            var s = a.next;
            a.next = o.next, o.next = s;
        }
        t.baseQueue = a = o, r.pending = null;
    } if (o = e.baseState, a === null)
        e.memoizedState = o;
    else {
        t = a.next;
        var c = s = null, l = null, u = t, d = !1;
        do {
            var f = u.lane & -536870913;
            if (f === u.lane ? (uo & f) === f : (q & f) === f) {
                var p = u.revertLane;
                if (p === 0)
                    l !== null && (l = l.next = { lane: 0, revertLane: 0, gesture: null, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), f === ua && (d = !0);
                else if ((uo & p) === p) {
                    u = u.next, p === ua && (d = !0);
                    continue;
                }
                else
                    f = { lane: 0, revertLane: u.revertLane, gesture: null, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }, l === null ? (c = l = f, s = o) : l = l.next = f, H.lanes |= p, Jl |= p;
                f = u.action, go && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
            }
            else
                p = { lane: f, revertLane: u.revertLane, gesture: u.gesture, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }, l === null ? (c = l = p, s = o) : l = l.next = p, H.lanes |= f, Jl |= f;
            u = u.next;
        } while (u !== null && u !== t);
        if (l === null ? s = o : l.next = c, !xr(o, e.memoizedState) && (ic = !0, d && (n = da, n !== null)))
            throw n;
        e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
    } return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]; }
    function zo(e) { var t = jo(), n = t.queue; if (n === null)
        throw Error(i(311)); n.lastRenderedReducer = e; var r = n.dispatch, a = n.pending, o = t.memoizedState; if (a !== null) {
        n.pending = null;
        var s = a = a.next;
        do
            o = e(o, s.action), s = s.next;
        while (s !== a);
        xr(o, t.memoizedState) || (ic = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    } return [o, r]; }
    function Bo(e, t, n) { var r = H, a = jo(), o = V; if (o) {
        if (n === void 0)
            throw Error(i(407));
        n = n();
    }
    else
        n = t(); var s = !xr((fo || a).memoizedState, n); if (s && (a.memoizedState = n, ic = !0), a = a.queue, ds(Uo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || po !== null && po.memoizedState.tag & 1) {
        if (r.flags |= 2048, os(9, { destroy: void 0 }, Ho.bind(null, r, a, n, t), null), G === null)
            throw Error(i(349));
        o || uo & 127 || Vo(r, t, n);
    } return n; }
    function Vo(e, t, n) { e.flags |= 16384, e = { getSnapshot: t, value: n }, t = H.updateQueue, t === null ? (t = Mo(), H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e)); }
    function Ho(e, t, n, r) { t.value = n, t.getSnapshot = r, Wo(t) && Go(e); }
    function Uo(e, t, n) { return n(function () { Wo(t) && Go(e); }); }
    function Wo(e) { var t = e.getSnapshot; e = e.value; try {
        var n = t();
        return !xr(e, n);
    }
    catch {
        return !0;
    } }
    function Go(e) { var t = ti(e, 2); t !== null && vu(t, e, 2); }
    function Ko(e) { var t = Ao(); if (typeof e == `function`) {
        var n = e;
        if (e = n(), go) {
            Le(!0);
            try {
                n();
            }
            finally {
                Le(!1);
            }
        }
    } return t.memoizedState = t.baseState = e, t.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Io, lastRenderedState: e }, t; }
    function qo(e, t, n, r) { return e.baseState = n, Ro(e, fo, typeof r == `function` ? r : Io); }
    function Jo(e, t, n, r, a) { if (Is(e))
        throw Error(i(485)); if (e = t.action, e !== null) {
        var o = { payload: a, action: e, next: null, isTransition: !0, status: `pending`, value: null, reason: null, listeners: [], then: function (e) { o.listeners.push(e); } };
        N.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Yo(t, o)) : (o.next = n.next, t.pending = n.next = o);
    } }
    function Yo(e, t) { var n = t.action, r = t.payload, i = e.state; if (t.isTransition) {
        var a = N.T, o = {};
        N.T = o;
        try {
            var s = n(i, r), c = N.S;
            c !== null && c(o, s), Xo(e, t, s);
        }
        catch (n) {
            Qo(e, t, n);
        }
        finally {
            a !== null && o.types !== null && (a.types = o.types), N.T = a;
        }
    }
    else
        try {
            a = n(i, r), Xo(e, t, a);
        }
        catch (n) {
            Qo(e, t, n);
        } }
    function Xo(e, t, n) { typeof n == `object` && n && typeof n.then == `function` ? n.then(function (n) { Zo(e, t, n); }, function (n) { return Qo(e, t, n); }) : Zo(e, t, n); }
    function Zo(e, t, n) { t.status = `fulfilled`, t.value = n, $o(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yo(e, n))); }
    function Qo(e, t, n) { var r = e.pending; if (e.pending = null, r !== null) {
        r = r.next;
        do
            t.status = `rejected`, t.reason = n, $o(t), t = t.next;
        while (t !== r);
    } e.action = null; }
    function $o(e) { e = e.listeners; for (var t = 0; t < e.length; t++)
        (0, e[t])(); }
    function es(e, t) { return t; }
    function ts(e, t) { if (V) {
        var n = G.formState;
        if (n !== null) {
            a: {
                var r = H;
                if (V) {
                    if (Mi) {
                        b: {
                            for (var i = Mi, a = Pi; i.nodeType !== 8;) {
                                if (!a) {
                                    i = null;
                                    break b;
                                }
                                if (i = uf(i.nextSibling), i === null) {
                                    i = null;
                                    break b;
                                }
                            }
                            a = i.data, i = a === `F!` || a === `F` ? i : null;
                        }
                        if (i) {
                            Mi = uf(i.nextSibling), r = i.data === `F!`;
                            break a;
                        }
                    }
                    Ii(r);
                }
                r = !1;
            }
            r && (t = n[0]);
        }
    } return n = Ao(), n.memoizedState = n.baseState = t, r = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: es, lastRenderedState: t }, n.queue = r, n = Ns.bind(null, H, r), r.dispatch = n, r = Ko(!1), a = Fs.bind(null, H, !1, r.queue), r = Ao(), i = { state: t, dispatch: null, action: e, pending: null }, r.queue = i, n = Jo.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [t, n, !1]; }
    function ns(e) { return rs(jo(), fo, e); }
    function rs(e, t, n) { if (t = Ro(e, t, es)[0], e = Lo(Io)[0], typeof t == `object` && t && typeof t.then == `function`)
        try {
            var r = No(t);
        }
        catch (e) {
            throw e === ba ? Sa : e;
        }
    else
        r = t; t = jo(); var i = t.queue, a = i.dispatch; return n !== t.memoizedState && (H.flags |= 2048, os(9, { destroy: void 0 }, is.bind(null, i, n), null)), [r, a, e]; }
    function is(e, t) { e.action = t; }
    function as(e) { var t = jo(), n = fo; if (n !== null)
        return rs(t, n, e); jo(), t = t.memoizedState, n = jo(); var r = n.queue.dispatch; return n.memoizedState = e, [t, r, !1]; }
    function os(e, t, n, r) { return e = { tag: e, create: n, deps: r, inst: t, next: null }, t = H.updateQueue, t === null && (t = Mo(), H.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e; }
    function ss() { return jo().memoizedState; }
    function cs(e, t, n, r) { var i = Ao(); H.flags |= e, i.memoizedState = os(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r); }
    function ls(e, t, n, r) { var i = jo(); r = r === void 0 ? null : r; var a = i.memoizedState.inst; fo !== null && r !== null && So(r, fo.memoizedState.deps) ? i.memoizedState = os(t, a, n, r) : (H.flags |= e, i.memoizedState = os(1 | t, a, n, r)); }
    function us(e, t) { cs(8390656, 8, e, t); }
    function ds(e, t) { ls(2048, 8, e, t); }
    function fs(e) { H.flags |= 4; var t = H.updateQueue; if (t === null)
        t = Mo(), H.updateQueue = t, t.events = [e];
    else {
        var n = t.events;
        n === null ? t.events = [e] : n.push(e);
    } }
    function ps(e) { var t = jo().memoizedState; return fs({ ref: t, nextImpl: e }), function () { if (Bl & 2)
        throw Error(i(440)); return t.impl.apply(void 0, arguments); }; }
    function ms(e, t) { return ls(4, 2, e, t); }
    function hs(e, t) { return ls(4, 4, e, t); }
    function gs(e, t) { if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () { typeof n == `function` ? n() : t(null); };
    } if (t != null)
        return e = e(), t.current = e, function () { t.current = null; }; }
    function _s(e, t, n) { n = n == null ? null : n.concat([e]), ls(4, 4, gs.bind(null, t, e), n); }
    function vs() { }
    function ys(e, t) { var n = jo(); t = t === void 0 ? null : t; var r = n.memoizedState; return t !== null && So(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e); }
    function bs(e, t) { var n = jo(); t = t === void 0 ? null : t; var r = n.memoizedState; if (t !== null && So(t, r[1]))
        return r[0]; if (r = e(), go) {
        Le(!0);
        try {
            e();
        }
        finally {
            Le(!1);
        }
    } return n.memoizedState = [r, t], r; }
    function xs(e, t, n) { return n === void 0 || uo & 1073741824 && !(q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = _u(), H.lanes |= e, Jl |= e, n); }
    function Ss(e, t, n, r) { return xr(n, t) ? n : Xa.current === null ? !(uo & 42) || uo & 1073741824 && !(q & 261930) ? (ic = !0, e.memoizedState = n) : (e = _u(), H.lanes |= e, Jl |= e, t) : (e = xs(e, n, r), xr(e, t) || (ic = !0), e); }
    function Cs(e, t, n, r, i) { var a = P.p; P.p = a !== 0 && 8 > a ? a : 8; var o = N.T, s = {}; N.T = s, Fs(e, !1, t, n); try {
        var c = i(), l = N.S;
        l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? Ps(e, t, ma(c, r), gu(e)) : Ps(e, t, r, gu(e));
    }
    catch (n) {
        Ps(e, t, { then: function () { }, status: `rejected`, reason: n }, gu());
    }
    finally {
        P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
    } }
    function ws() { }
    function Ts(e, t, n, r) { if (e.tag !== 5)
        throw Error(i(476)); var a = Es(e).queue; Cs(e, a, t, re, n === null ? ws : function () { return Ds(e), n(r); }); }
    function Es(e) { var t = e.memoizedState; if (t !== null)
        return t; t = { memoizedState: re, baseState: re, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Io, lastRenderedState: re }, next: null }; var n = {}; return t.next = { memoizedState: n, baseState: n, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Io, lastRenderedState: n }, next: null }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t; }
    function Ds(e) { var t = Es(e); t.next === null && (t = e.alternate.memoizedState), Ps(e, t.next.queue, {}, gu()); }
    function Os() { return $i($f); }
    function ks() { return jo().memoizedState; }
    function As() { return jo().memoizedState; }
    function js(e) { for (var t = e.return; t !== null;) {
        switch (t.tag) {
            case 24:
            case 3:
                var n = gu();
                e = Va(n);
                var r = Ha(t, e, n);
                r !== null && (vu(r, t, n), Ua(r, t, n)), t = { cache: oa() }, e.payload = t;
                return;
        }
        t = t.return;
    } }
    function Ms(e, t, n) { var r = gu(); n = { lane: r, revertLane: 0, gesture: null, action: n, hasEagerState: !1, eagerState: null, next: null }, Is(e) ? Ls(t, n) : (n = ei(e, t, n, r), n !== null && (vu(n, e, r), Rs(n, t, r))); }
    function Ns(e, t, n) { Ps(e, t, n, gu()); }
    function Ps(e, t, n, r) { var i = { lane: r, revertLane: 0, gesture: null, action: n, hasEagerState: !1, eagerState: null, next: null }; if (Is(e))
        Ls(t, i);
    else {
        var a = e.alternate;
        if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null))
            try {
                var o = t.lastRenderedState, s = a(o, n);
                if (i.hasEagerState = !0, i.eagerState = s, xr(s, o))
                    return $r(e, t, i, 0), G === null && Qr(), !1;
            }
            catch { }
        if (n = ei(e, t, i, r), n !== null)
            return vu(n, e, r), Rs(n, t, r), !0;
    } return !1; }
    function Fs(e, t, n, r) { if (r = { lane: 2, revertLane: hd(), gesture: null, action: r, hasEagerState: !1, eagerState: null, next: null }, Is(e)) {
        if (t)
            throw Error(i(479));
    }
    else
        t = ei(e, n, r, 2), t !== null && vu(t, e, 2); }
    function Is(e) { var t = e.alternate; return e === H || t !== null && t === H; }
    function Ls(e, t) { ho = mo = !0; var n = e.pending; n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t; }
    function Rs(e, t, n) { if (n & 4194048) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, et(e, n);
    } }
    var zs = { readContext: $i, use: Po, useCallback: xo, useContext: xo, useEffect: xo, useImperativeHandle: xo, useLayoutEffect: xo, useInsertionEffect: xo, useMemo: xo, useReducer: xo, useRef: xo, useState: xo, useDebugValue: xo, useDeferredValue: xo, useTransition: xo, useSyncExternalStore: xo, useId: xo, useHostTransitionStatus: xo, useFormState: xo, useActionState: xo, useOptimistic: xo, useMemoCache: xo, useCacheRefresh: xo };
    zs.useEffectEvent = xo;
    var Bs = { readContext: $i, use: Po, useCallback: function (e, t) { return Ao().memoizedState = [e, t === void 0 ? null : t], e; }, useContext: $i, useEffect: us, useImperativeHandle: function (e, t, n) { n = n == null ? null : n.concat([e]), cs(4194308, 4, gs.bind(null, t, e), n); }, useLayoutEffect: function (e, t) { return cs(4194308, 4, e, t); }, useInsertionEffect: function (e, t) { cs(4, 2, e, t); }, useMemo: function (e, t) { var n = Ao(); t = t === void 0 ? null : t; var r = e(); if (go) {
            Le(!0);
            try {
                e();
            }
            finally {
                Le(!1);
            }
        } return n.memoizedState = [r, t], r; }, useReducer: function (e, t, n) { var r = Ao(); if (n !== void 0) {
            var i = n(t);
            if (go) {
                Le(!0);
                try {
                    n(t);
                }
                finally {
                    Le(!1);
                }
            }
        }
        else
            i = t; return r.memoizedState = r.baseState = i, e = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: i }, r.queue = e, e = e.dispatch = Ms.bind(null, H, e), [r.memoizedState, e]; }, useRef: function (e) { var t = Ao(); return e = { current: e }, t.memoizedState = e; }, useState: function (e) { e = Ko(e); var t = e.queue, n = Ns.bind(null, H, t); return t.dispatch = n, [e.memoizedState, n]; }, useDebugValue: vs, useDeferredValue: function (e, t) { return xs(Ao(), e, t); }, useTransition: function () { var e = Ko(!1); return e = Cs.bind(null, H, e.queue, !0, !1), Ao().memoizedState = e, [!1, e]; }, useSyncExternalStore: function (e, t, n) { var r = H, a = Ao(); if (V) {
            if (n === void 0)
                throw Error(i(407));
            n = n();
        }
        else {
            if (n = t(), G === null)
                throw Error(i(349));
            q & 127 || Vo(r, t, n);
        } a.memoizedState = n; var o = { value: n, getSnapshot: t }; return a.queue = o, us(Uo.bind(null, r, o, e), [e]), r.flags |= 2048, os(9, { destroy: void 0 }, Ho.bind(null, r, o, n, t), null), n; }, useId: function () { var e = Ao(), t = G.identifierPrefix; if (V) {
            var n = Ti, r = wi;
            n = (r & ~(1 << 32 - Re(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = _o++, 0 < n && (t += `H` + n.toString(32)), t += `_`;
        }
        else
            n = bo++, t = `_` + t + `r_` + n.toString(32) + `_`; return e.memoizedState = t; }, useHostTransitionStatus: Os, useFormState: ts, useActionState: ts, useOptimistic: function (e) { var t = Ao(); t.memoizedState = t.baseState = e; var n = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null }; return t.queue = n, t = Fs.bind(null, H, !0, n), n.dispatch = t, [e, t]; }, useMemoCache: Fo, useCacheRefresh: function () { return Ao().memoizedState = js.bind(null, H); }, useEffectEvent: function (e) { var t = Ao(), n = { impl: e }; return t.memoizedState = n, function () { if (Bl & 2)
            throw Error(i(440)); return n.impl.apply(void 0, arguments); }; } }, Vs = { readContext: $i, use: Po, useCallback: ys, useContext: $i, useEffect: ds, useImperativeHandle: _s, useInsertionEffect: ms, useLayoutEffect: hs, useMemo: bs, useReducer: Lo, useRef: ss, useState: function () { return Lo(Io); }, useDebugValue: vs, useDeferredValue: function (e, t) { return Ss(jo(), fo.memoizedState, e, t); }, useTransition: function () { var e = Lo(Io)[0], t = jo().memoizedState; return [typeof e == `boolean` ? e : No(e), t]; }, useSyncExternalStore: Bo, useId: ks, useHostTransitionStatus: Os, useFormState: ns, useActionState: ns, useOptimistic: function (e, t) { return qo(jo(), fo, e, t); }, useMemoCache: Fo, useCacheRefresh: As };
    Vs.useEffectEvent = ps;
    var Hs = { readContext: $i, use: Po, useCallback: ys, useContext: $i, useEffect: ds, useImperativeHandle: _s, useInsertionEffect: ms, useLayoutEffect: hs, useMemo: bs, useReducer: zo, useRef: ss, useState: function () { return zo(Io); }, useDebugValue: vs, useDeferredValue: function (e, t) { var n = jo(); return fo === null ? xs(n, e, t) : Ss(n, fo.memoizedState, e, t); }, useTransition: function () { var e = zo(Io)[0], t = jo().memoizedState; return [typeof e == `boolean` ? e : No(e), t]; }, useSyncExternalStore: Bo, useId: ks, useHostTransitionStatus: Os, useFormState: as, useActionState: as, useOptimistic: function (e, t) { var n = jo(); return fo === null ? (n.baseState = e, [e, n.queue.dispatch]) : qo(n, fo, e, t); }, useMemoCache: Fo, useCacheRefresh: As };
    Hs.useEffectEvent = ps;
    function Us(e, t, n, r) { t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n); }
    var Ws = { enqueueSetState: function (e, t, n) { e = e._reactInternals; var r = gu(), i = Va(r); i.payload = t, n != null && (i.callback = n), t = Ha(e, i, r), t !== null && (vu(t, e, r), Ua(t, e, r)); }, enqueueReplaceState: function (e, t, n) { e = e._reactInternals; var r = gu(), i = Va(r); i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Ha(e, i, r), t !== null && (vu(t, e, r), Ua(t, e, r)); }, enqueueForceUpdate: function (e, t) { e = e._reactInternals; var n = gu(), r = Va(n); r.tag = 2, t != null && (r.callback = t), t = Ha(e, r, n), t !== null && (vu(t, e, n), Ua(t, e, n)); } };
    function Gs(e, t, n, r, i, a, o) { return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Sr(n, r) || !Sr(i, a) : !0; }
    function Ks(e, t, n, r) { e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ws.enqueueReplaceState(t, t.state, null); }
    function qs(e, t) { var n = t; if (`ref` in t)
        for (var r in n = {}, t)
            r !== `ref` && (n[r] = t[r]); if (e = e.defaultProps)
        for (var i in n === t && (n = h({}, n)), e)
            n[i] === void 0 && (n[i] = e[i]); return n; }
    function Js(e) { Yr(e); }
    function Ys(e) { console.error(e); }
    function Xs(e) { Yr(e); }
    function Zs(e, t) { try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
    }
    catch (e) {
        setTimeout(function () { throw e; });
    } }
    function Qs(e, t, n) { try {
        var r = e.onCaughtError;
        r(n.value, { componentStack: n.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
    }
    catch (e) {
        setTimeout(function () { throw e; });
    } }
    function $s(e, t, n) { return n = Va(n), n.tag = 3, n.payload = { element: null }, n.callback = function () { Zs(e, t); }, n; }
    function ec(e) { return e = Va(e), e.tag = 3, e; }
    function tc(e, t, n, r) { var i = n.type.getDerivedStateFromError; if (typeof i == `function`) {
        var a = r.value;
        e.payload = function () { return i(a); }, e.callback = function () { Qs(t, n, r); };
    } var o = n.stateNode; o !== null && typeof o.componentDidCatch == `function` && (e.callback = function () { Qs(t, n, r), typeof i != `function` && (ou === null ? ou = new Set([this]) : ou.add(this)); var e = r.stack; this.componentDidCatch(r.value, { componentStack: e === null ? `` : e }); }); }
    function nc(e, t, n, r, a) { if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
        if (t = n.alternate, t !== null && Xi(t, n, a, !0), n = to.current, n !== null) {
            switch (n.tag) {
                case 31:
                case 13: return no === null ? Au() : n.alternate === null && ql === 0 && (ql = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ca ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Yu(e, r, a)), !1;
                case 22: return n.flags |= 65536, r === Ca ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = { transitions: null, markerInstances: null, retryQueue: new Set([r]) }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Yu(e, r, a)), !1;
            }
            throw Error(i(435, n.tag));
        }
        return Yu(e, r, a), Au(), !1;
    } if (V)
        return t = to.current, t === null ? (r !== Fi && (t = Error(i(423), { cause: r }), Hi(gi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = gi(r, n), a = $s(e.stateNode, r, a), Wa(e, a), ql !== 4 && (ql = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Fi && (e = Error(i(422), { cause: r }), Hi(gi(e, n)))), !1; var o = Error(i(520), { cause: r }); if (o = gi(o, n), $l === null ? $l = [o] : $l.push(o), ql !== 4 && (ql = 2), t === null)
        return !0; r = gi(r, n), n = t; do {
        switch (n.tag) {
            case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = $s(n.stateNode, r, e), Wa(n, e), !1;
            case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || o !== null && typeof o.componentDidCatch == `function` && (ou === null || !ou.has(o))))
                return n.flags |= 65536, a &= -a, n.lanes |= a, a = ec(a), tc(a, e, n, r), Wa(n, a), !1;
        }
        n = n.return;
    } while (n !== null); return !1; }
    var rc = Error(i(461)), ic = !1;
    function ac(e, t, n, r) { t.child = e === null ? La(t, null, n, r) : Ia(t, e.child, n, r); }
    function oc(e, t, n, r, i) { n = n.render; var a = t.ref; if (`ref` in r) {
        var o = {};
        for (var s in r)
            s !== `ref` && (o[s] = r[s]);
    }
    else
        o = r; return Qi(t), r = Co(e, t, n, o, a, i), s = Do(), e !== null && !ic ? (Oo(e, t, i), Ac(e, t, i)) : (V && s && Oi(t), t.flags |= 1, ac(e, t, r, i), t.child); }
    function sc(e, t, n, r, i) { if (e === null) {
        var a = n.type;
        return typeof a == `function` && !si(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, cc(e, t, a, r, i)) : (e = ui(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    } if (a = e.child, !jc(e, i)) {
        var o = a.memoizedProps;
        if (n = n.compare, n = n === null ? Sr : n, n(o, r) && e.ref === t.ref)
            return Ac(e, t, i);
    } return t.flags |= 1, e = ci(a, r), e.ref = t.ref, e.return = t, t.child = e; }
    function cc(e, t, n, r, i) { if (e !== null) {
        var a = e.memoizedProps;
        if (Sr(a, r) && e.ref === t.ref) {
            if (ic = !1, t.pendingProps = r = a, jc(e, i))
                e.flags & 131072 && (ic = !0);
            else
                return t.lanes = e.lanes, Ac(e, t, i);
        }
    } return gc(e, t, n, r, i); }
    function lc(e, t, n, r) { var i = r.children, a = e === null ? null : e.memoizedState; if (e === null && t.stateNode === null && (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r.mode === `hidden`) {
        if (t.flags & 128) {
            if (a = a === null ? n : a.baseLanes | n, e !== null) {
                for (r = t.child = e.child, i = 0; r !== null;)
                    i = i | r.lanes | r.childLanes, r = r.sibling;
                r = i & ~a;
            }
            else
                r = 0, t.child = null;
            return dc(e, t, a, n, r);
        }
        if (n & 536870912)
            t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && va(t, a === null ? null : a.cachePool), a === null ? $a() : Qa(t, a), ao(t);
        else
            return r = t.lanes = 536870912, dc(e, t, a === null ? n : a.baseLanes | n, n, r);
    }
    else
        a === null ? (e !== null && va(t, null), $a(), oo(t)) : (va(t, a.cachePool), Qa(t, a), oo(t), t.memoizedState = null); return ac(e, t, i, n), t.child; }
    function uc(e, t) { return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t.sibling; }
    function dc(e, t, n, r, i) { var a = _a(); return a = a === null ? null : { parent: aa._currentValue, pool: a }, t.memoizedState = { baseLanes: n, cachePool: a }, e !== null && va(t, null), $a(), ao(t), e !== null && Xi(e, t, r, !0), t.childLanes = i, null; }
    function fc(e, t) { return t = Tc({ mode: t.mode, children: t.children }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t; }
    function pc(e, t, n) { return Ia(t, e.child, null, n), e = fc(t, t.pendingProps), e.flags |= 2, so(t), t.memoizedState = null, e; }
    function mc(e, t, n) { var r = t.pendingProps, a = !!(t.flags & 128); if (t.flags &= -129, e === null) {
        if (V) {
            if (r.mode === `hidden`)
                return e = fc(t, r), t.lanes = 536870912, uc(null, e);
            if (io(t), (e = Mi) ? (e = of(e, Pi), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = { dehydrated: e, treeContext: Ci === null ? null : { id: wi, overflow: Ti }, retryLane: 536870912, hydrationErrors: null }, n = pi(e), n.return = t, t.child = n, ji = t, Mi = null)) : e = null, e === null)
                throw Ii(t);
            return t.lanes = 536870912, null;
        }
        return fc(t, r);
    } var o = e.memoizedState; if (o !== null) {
        var s = o.dehydrated;
        if (io(t), a) {
            if (t.flags & 256)
                t.flags &= -257, t = pc(e, t, n);
            else if (t.memoizedState !== null)
                t.child = e.child, t.flags |= 128, t = null;
            else
                throw Error(i(558));
        }
        else if (ic || Xi(e, t, n, !1), a = (n & e.childLanes) !== 0, ic || a) {
            if (r = G, r !== null && (s = tt(r, n), s !== 0 && s !== o.retryLane))
                throw o.retryLane = s, ti(e, s), vu(r, e, s), rc;
            Au(), t = pc(e, t, n);
        }
        else
            e = o.treeContext, Mi = uf(s.nextSibling), ji = t, V = !0, Ni = null, Pi = !1, e !== null && Ai(t, e), t = fc(t, r), t.flags |= 4096;
        return t;
    } return e = ci(e.child, { mode: r.mode, children: r.children }), e.ref = t.ref, t.child = e, e.return = t, e; }
    function hc(e, t) { var n = t.ref; if (n === null)
        e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
        if (typeof n != `function` && typeof n != `object`)
            throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
    } }
    function gc(e, t, n, r, i) { return Qi(t), n = Co(e, t, n, r, void 0, i), r = Do(), e !== null && !ic ? (Oo(e, t, i), Ac(e, t, i)) : (V && r && Oi(t), t.flags |= 1, ac(e, t, n, i), t.child); }
    function _c(e, t, n, r, i, a) { return Qi(t), t.updateQueue = null, n = To(t, r, n, i), wo(e), r = Do(), e !== null && !ic ? (Oo(e, t, a), Ac(e, t, a)) : (V && r && Oi(t), t.flags |= 1, ac(e, t, n, a), t.child); }
    function vc(e, t, n, r, i) { if (Qi(t), t.stateNode === null) {
        var a = ii, o = n.contextType;
        typeof o == `object` && o && (a = $i(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ws, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, za(t), o = n.contextType, a.context = typeof o == `object` && o ? $i(o) : ii, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (Us(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && Ws.enqueueReplaceState(a, a.state, null), qa(t, r, a, i), Ka(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0;
    }
    else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps, c = qs(n, s);
        a.props = c;
        var l = a.context, u = n.contextType;
        o = ii, typeof u == `object` && u && (o = $i(u));
        var d = n.getDerivedStateFromProps;
        u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && Ks(t, a, r, o), Ra = !1;
        var f = t.memoizedState;
        a.state = f, qa(t, r, a, i), Ka(), l = t.memoizedState, s || f !== l || Ra ? (typeof d == `function` && (Us(t, n, d, r), l = t.memoizedState), (c = Ra || Gs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1);
    }
    else {
        a = t.stateNode, Ba(e, t), o = t.memoizedProps, u = qs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ii, typeof l == `object` && l && (c = $i(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && Ks(t, a, r, c), Ra = !1, f = t.memoizedState, a.state = f, qa(t, r, a, i), Ka();
        var p = t.memoizedState;
        o !== d || f !== p || Ra || e !== null && e.dependencies !== null && Zi(e.dependencies) ? (typeof s == `function` && (Us(t, n, s, r), p = t.memoizedState), (u = Ra || Gs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Zi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
    } return a = r, hc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ia(t, e.child, null, i), t.child = Ia(t, null, n, i)) : ac(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ac(e, t, i), e; }
    function yc(e, t, n, r) { return Bi(), t.flags |= 256, ac(e, t, n, r), t.child; }
    var bc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function xc(e) { return { baseLanes: e, cachePool: ya() }; }
    function Sc(e, t, n) { return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Zl), e; }
    function Cc(e, t, n) { var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s; if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(co.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
        if (V) {
            if (a ? ro(t) : oo(t), (e = Mi) ? (e = of(e, Pi), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = { dehydrated: e, treeContext: Ci === null ? null : { id: wi, overflow: Ti }, retryLane: 536870912, hydrationErrors: null }, n = pi(e), n.return = t, t.child = n, ji = t, Mi = null)) : e = null, e === null)
                throw Ii(t);
            return cf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        var c = r.children;
        return r = r.fallback, a ? (oo(t), a = t.mode, c = Tc({ mode: `hidden`, children: c }, a), r = di(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(null, r)) : (ro(t), wc(t, c));
    } var l = e.memoizedState; if (l !== null && (c = l.dehydrated, c !== null)) {
        if (o)
            t.flags & 256 ? (ro(t), t.flags &= -257, t = Ec(e, t, n)) : t.memoizedState === null ? (oo(t), c = r.fallback, a = t.mode, r = Tc({ mode: `visible`, children: r.children }, a), c = di(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ia(t, e.child, null, n), r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, t = uc(null, r)) : (oo(t), t.child = e.child, t.flags |= 128, t = null);
        else if (ro(t), cf(c)) {
            if (s = c.nextSibling && c.nextSibling.dataset, s)
                var u = s.dgst;
            s = u, r = Error(i(419)), r.stack = ``, r.digest = s, Hi({ value: r, source: null, stack: null }), t = Ec(e, t, n);
        }
        else if (ic || Xi(e, t, n, !1), s = (n & e.childLanes) !== 0, ic || s) {
            if (s = G, s !== null && (r = tt(s, n), r !== 0 && r !== l.retryLane))
                throw l.retryLane = r, ti(e, r), vu(s, e, r), rc;
            sf(c) || Au(), t = Ec(e, t, n);
        }
        else
            sf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Mi = uf(c.nextSibling), ji = t, V = !0, Ni = null, Pi = !1, e !== null && Ai(t, e), t = wc(t, r.children), t.flags |= 4096);
        return t;
    } return a ? (oo(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ci(l, { mode: `hidden`, children: r.children }), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = di(c, a, n, null), c.flags |= 2) : c = ci(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, uc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = xc(n) : (a = c.cachePool, a === null ? a = ya() : (l = aa._currentValue, a = a.parent === l ? a : { parent: l, pool: l }), c = { baseLanes: c.baseLanes | n, cachePool: a }), r.memoizedState = c, r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(e.child, r)) : (ro(t), n = e.child, e = n.sibling, n = ci(n, { mode: `visible`, children: r.children }), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n); }
    function wc(e, t) { return t = Tc({ mode: `visible`, children: t }, e.mode), t.return = e, e.child = t; }
    function Tc(e, t) { return e = oi(22, e, null, t), e.lanes = 0, e; }
    function Ec(e, t, n) { return Ia(t, e.child, null, n), e = wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e; }
    function Dc(e, t, n) { e.lanes |= t; var r = e.alternate; r !== null && (r.lanes |= t), Ji(e.return, t, n); }
    function Oc(e, t, n, r, i, a) { var o = e.memoizedState; o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i, treeForkCount: a } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a); }
    function kc(e, t, n) { var r = t.pendingProps, i = r.revealOrder, a = r.tail; r = r.children; var o = co.current, s = !!(o & 2); if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, L(co, o), ac(e, t, r, n), r = V ? bi : 0, !s && e !== null && e.flags & 128)
        a: for (e = t.child; e !== null;) {
            if (e.tag === 13)
                e.memoizedState !== null && Dc(e, n, t);
            else if (e.tag === 19)
                Dc(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue;
            }
            if (e === t)
                break a;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t)
                    break a;
                e = e.return;
            }
            e.sibling.return = e.return, e = e.sibling;
        } switch (i) {
        case `forwards`:
            for (n = t.child, i = null; n !== null;)
                e = n.alternate, e !== null && lo(e) === null && (i = n), n = n.sibling;
            n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Oc(t, !1, i, n, a, r);
            break;
        case `backwards`:
        case `unstable_legacy-backwards`:
            for (n = null, i = t.child, t.child = null; i !== null;) {
                if (e = i.alternate, e !== null && lo(e) === null) {
                    t.child = i;
                    break;
                }
                e = i.sibling, i.sibling = n, n = i, i = e;
            }
            Oc(t, !0, n, null, a, r);
            break;
        case `together`:
            Oc(t, !1, null, null, void 0, r);
            break;
        default: t.memoizedState = null;
    } return t.child; }
    function Ac(e, t, n) { if (e !== null && (t.dependencies = e.dependencies), Jl |= t.lanes, (n & t.childLanes) === 0) {
        if (e !== null) {
            if (Xi(e, t, n, !1), (n & t.childLanes) === 0)
                return null;
        }
        else
            return null;
    } if (e !== null && t.child !== e.child)
        throw Error(i(153)); if (t.child !== null) {
        for (e = t.child, n = ci(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;)
            e = e.sibling, n = n.sibling = ci(e, e.pendingProps), n.return = t;
        n.sibling = null;
    } return t.child; }
    function jc(e, t) { return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Zi(e))); }
    function Mc(e, t, n) { switch (t.tag) {
        case 3:
            ue(t, t.stateNode.containerInfo), Ki(t, aa, e.memoizedState.cache), Bi();
            break;
        case 27:
        case 5:
            fe(t);
            break;
        case 4:
            ue(t, t.stateNode.containerInfo);
            break;
        case 10:
            Ki(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128, io(t), null;
            break;
        case 13:
            var r = t.memoizedState;
            if (r !== null)
                return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (ro(t), e = Ac(e, t, n), e === null ? null : e.sibling) : Cc(e, t, n) : (ro(t), t.flags |= 128, null);
            ro(t);
            break;
        case 19:
            var i = !!(e.flags & 128);
            if (r = (n & t.childLanes) !== 0, r ||= (Xi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
                if (r)
                    return kc(e, t, n);
                t.flags |= 128;
            }
            if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), L(co, co.current), r)
                break;
            return null;
        case 22: return t.lanes = 0, lc(e, t, n, t.pendingProps);
        case 24: Ki(t, aa, e.memoizedState.cache);
    } return Ac(e, t, n); }
    function Nc(e, t, n) { if (e !== null) {
        if (e.memoizedProps !== t.pendingProps)
            ic = !0;
        else {
            if (!jc(e, n) && !(t.flags & 128))
                return ic = !1, Mc(e, t, n);
            ic = !!(e.flags & 131072);
        }
    }
    else
        ic = !1, V && t.flags & 1048576 && Di(t, bi, t.index); switch (t.lanes = 0, t.tag) {
        case 16:
            a: {
                var r = t.pendingProps;
                if (e = Ea(t.elementType), t.type = e, typeof e == `function`)
                    si(e) ? (r = qs(e, r), t.tag = 1, t = vc(null, t, e, r, n)) : (t.tag = 0, t = gc(null, t, e, r, n));
                else {
                    if (e != null) {
                        var a = e.$$typeof;
                        if (a === w) {
                            t.tag = 11, t = oc(null, t, e, r, n);
                            break a;
                        }
                        if (a === D) {
                            t.tag = 14, t = sc(null, t, e, r, n);
                            break a;
                        }
                    }
                    throw t = ne(e) || e, Error(i(306, t, ``));
                }
            }
            return t;
        case 0: return gc(e, t, t.type, t.pendingProps, n);
        case 1: return r = t.type, a = qs(r, t.pendingProps), vc(e, t, r, a, n);
        case 3:
            a: {
                if (ue(t, t.stateNode.containerInfo), e === null)
                    throw Error(i(387));
                r = t.pendingProps;
                var o = t.memoizedState;
                a = o.element, Ba(e, t), qa(t, r, null, n);
                var s = t.memoizedState;
                if (r = s.cache, Ki(t, aa, r), r !== o.cache && Yi(t, [aa], n, !0), Ka(), r = s.element, o.isDehydrated) {
                    if (o = { element: r, isDehydrated: !1, cache: s.cache }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                        t = yc(e, t, r, n);
                        break a;
                    }
                    if (r !== a) {
                        a = gi(Error(i(424)), t), Hi(a), t = yc(e, t, r, n);
                        break a;
                    }
                    switch (e = t.stateNode.containerInfo, e.nodeType) {
                        case 9:
                            e = e.body;
                            break;
                        default: e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                    }
                    for (Mi = uf(e.firstChild), ji = t, V = !0, Ni = null, Pi = !0, n = La(t, null, r, n), t.child = n; n;)
                        n.flags = n.flags & -3 | 4096, n = n.sibling;
                }
                else {
                    if (Bi(), r === a) {
                        t = Ac(e, t, n);
                        break a;
                    }
                    ac(e, t, r, n);
                }
                t = t.child;
            }
            return t;
        case 26: return hc(e, t), e === null ? (n = jf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (n = t.type, e = t.pendingProps, r = Wd(ce.current).createElement(n), r[st] = t, r[ct] = e, Rd(r, n, e), bt(r), t.stateNode = r) : t.memoizedState = jf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
        case 27: return fe(t), e === null && V && (r = t.stateNode = mf(t.type, t.pendingProps, ce.current), ji = t, Pi = !0, a = Mi, $d(t.type) ? (df = a, Mi = uf(r.firstChild)) : Mi = a), ac(e, t, t.pendingProps.children, n), hc(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5: return e === null && V && ((a = r = Mi) && (r = rf(r, t.type, t.pendingProps, Pi), r === null ? a = !1 : (t.stateNode = r, ji = t, Mi = uf(r.firstChild), Pi = !1, a = !0)), a || Ii(t)), fe(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Kd(a, o) ? r = null : s !== null && Kd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Co(e, t, Eo, null, null, n), $f._currentValue = a), hc(e, t), ac(e, t, r, n), t.child;
        case 6: return e === null && V && ((e = n = Mi) && (n = af(n, t.pendingProps, Pi), n === null ? e = !1 : (t.stateNode = n, ji = t, Mi = null, e = !0)), e || Ii(t)), null;
        case 13: return Cc(e, t, n);
        case 4: return ue(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ia(t, null, r, n) : ac(e, t, r, n), t.child;
        case 11: return oc(e, t, t.type, t.pendingProps, n);
        case 7: return ac(e, t, t.pendingProps, n), t.child;
        case 8: return ac(e, t, t.pendingProps.children, n), t.child;
        case 12: return ac(e, t, t.pendingProps.children, n), t.child;
        case 10: return r = t.pendingProps, Ki(t, t.type, r.value), ac(e, t, r.children, n), t.child;
        case 9: return a = t.type._context, r = t.pendingProps.children, Qi(t), a = $i(a), r = r(a), t.flags |= 1, ac(e, t, r, n), t.child;
        case 14: return sc(e, t, t.type, t.pendingProps, n);
        case 15: return cc(e, t, t.type, t.pendingProps, n);
        case 19: return kc(e, t, n);
        case 31: return mc(e, t, n);
        case 22: return lc(e, t, n, t.pendingProps);
        case 24: return Qi(t), r = $i(aa), e === null ? (a = _a(), a === null && (a = G, o = oa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = { parent: r, cache: a }, za(t), Ki(t, aa, a)) : ((e.lanes & n) !== 0 && (Ba(e, t), qa(t, null, null, n), Ka()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ki(t, aa, r), r !== a.cache && Yi(t, [aa], n, !0)) : (a = { parent: r, cache: r }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ki(t, aa, r))), ac(e, t, t.pendingProps.children, n), t.child;
        case 29: throw t.pendingProps;
    } throw Error(i(156, t.tag)); }
    function Pc(e) { e.flags |= 4; }
    function Fc(e, t, n, r, i) { if ((t = !!(e.mode & 32)) && (t = !1), t) {
        if (e.flags |= 16777216, (i & 335544128) === i) {
            if (e.stateNode.complete)
                e.flags |= 8192;
            else if (Du())
                e.flags |= 8192;
            else
                throw Da = Ca, xa;
        }
    }
    else
        e.flags &= -16777217; }
    function U(e, t) { if (t.type !== `stylesheet` || t.state.loading & 4)
        e.flags &= -16777217;
    else if (e.flags |= 16777216, !Gf(t)) {
        if (Du())
            e.flags |= 8192;
        else
            throw Da = Ca, xa;
    } }
    function Ic(e, t) { t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ye(), e.lanes |= t, Ql |= t); }
    function Lc(e, t) { if (!V)
        switch (e.tailMode) {
            case `hidden`:
                t = e.tail;
                for (var n = null; t !== null;)
                    t.alternate !== null && (n = t), t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case `collapsed`:
                n = e.tail;
                for (var r = null; n !== null;)
                    n.alternate !== null && (r = n), n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
        } }
    function Rc(e) { var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0; if (t)
        for (var i = e.child; i !== null;)
            n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
    else
        for (i = e.child; i !== null;)
            n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling; return e.subtreeFlags |= r, e.childLanes = n, t; }
    function zc(e, t, n) { var r = t.pendingProps; switch (ki(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14: return Rc(t), null;
        case 1: return Rc(t), null;
        case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), qi(aa), de(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (zi(t) ? Pc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Vi())), Rc(t), null;
        case 26:
            var a = t.type, o = t.memoizedState;
            return e === null ? (Pc(t), o === null ? (Rc(t), Fc(t, a, null, r, n)) : (Rc(t), U(t, o))) : o ? o === e.memoizedState ? (Rc(t), t.flags &= -16777217) : (Pc(t), Rc(t), U(t, o)) : (e = e.memoizedProps, e !== r && Pc(t), Rc(t), Fc(t, a, e, r, n)), null;
        case 27:
            if (pe(t), n = ce.current, a = t.type, e !== null && t.stateNode != null)
                e.memoizedProps !== r && Pc(t);
            else {
                if (!r) {
                    if (t.stateNode === null)
                        throw Error(i(166));
                    return Rc(t), null;
                }
                e = oe.current, zi(t) ? Li(t, e) : (e = mf(a, r, n), t.stateNode = e, Pc(t));
            }
            return Rc(t), null;
        case 5:
            if (pe(t), a = t.type, e !== null && t.stateNode != null)
                e.memoizedProps !== r && Pc(t);
            else {
                if (!r) {
                    if (t.stateNode === null)
                        throw Error(i(166));
                    return Rc(t), null;
                }
                if (o = oe.current, zi(t))
                    Li(t, o);
                else {
                    var s = Wd(ce.current);
                    switch (o) {
                        case 1:
                            o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                            break;
                        case 2:
                            o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, a);
                            break;
                        default: switch (a) {
                            case `svg`:
                                o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                                break;
                            case `math`:
                                o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, a);
                                break;
                            case `script`:
                                o = s.createElement(`div`), o.innerHTML = `<script><\/script>`, o = o.removeChild(o.firstChild);
                                break;
                            case `select`:
                                o = typeof r.is == `string` ? s.createElement(`select`, { is: r.is }) : s.createElement(`select`), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
                                break;
                            default: o = typeof r.is == `string` ? s.createElement(a, { is: r.is }) : s.createElement(a);
                        }
                    }
                    o[st] = t, o[ct] = r;
                    a: for (s = t.child; s !== null;) {
                        if (s.tag === 5 || s.tag === 6)
                            o.appendChild(s.stateNode);
                        else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                            s.child.return = s, s = s.child;
                            continue;
                        }
                        if (s === t)
                            break a;
                        for (; s.sibling === null;) {
                            if (s.return === null || s.return === t)
                                break a;
                            s = s.return;
                        }
                        s.sibling.return = s.return, s = s.sibling;
                    }
                    t.stateNode = o;
                    a: switch (Rd(o, a, r), a) {
                        case `button`:
                        case `input`:
                        case `select`:
                        case `textarea`:
                            r = !!r.autoFocus;
                            break a;
                        case `img`:
                            r = !0;
                            break a;
                        default: r = !1;
                    }
                    r && Pc(t);
                }
            }
            return Rc(t), Fc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== r && Pc(t);
            else {
                if (typeof r != `string` && t.stateNode === null)
                    throw Error(i(166));
                if (e = ce.current, zi(t)) {
                    if (e = t.stateNode, n = t.memoizedProps, r = null, a = ji, a !== null)
                        switch (a.tag) {
                            case 27:
                            case 5: r = a.memoizedProps;
                        }
                    e[st] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Fd(e.nodeValue, n)), e || Ii(t, !0);
                }
                else
                    e = Wd(e).createTextNode(r), e[st] = t, t.stateNode = e;
            }
            return Rc(t), null;
        case 31:
            if (n = t.memoizedState, e === null || e.memoizedState !== null) {
                if (r = zi(t), n !== null) {
                    if (e === null) {
                        if (!r)
                            throw Error(i(318));
                        if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e)
                            throw Error(i(557));
                        e[st] = t;
                    }
                    else
                        Bi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    Rc(t), e = !1;
                }
                else
                    n = Vi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
                if (!e)
                    return t.flags & 256 ? (so(t), t) : (so(t), null);
                if (t.flags & 128)
                    throw Error(i(558));
            }
            return Rc(t), null;
        case 13:
            if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (a = zi(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!a)
                            throw Error(i(318));
                        if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a)
                            throw Error(i(317));
                        a[st] = t;
                    }
                    else
                        Bi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    Rc(t), a = !1;
                }
                else
                    a = Vi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
                if (!a)
                    return t.flags & 256 ? (so(t), t) : (so(t), null);
            }
            return so(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ic(t, t.updateQueue), Rc(t), null);
        case 4: return de(), e === null && Ed(t.stateNode.containerInfo), Rc(t), null;
        case 10: return qi(t.type), Rc(t), null;
        case 19:
            if (I(co), r = t.memoizedState, r === null)
                return Rc(t), null;
            if (a = !!(t.flags & 128), o = r.rendering, o === null) {
                if (a)
                    Lc(r, !1);
                else {
                    if (ql !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (o = lo(e), o !== null) {
                                for (t.flags |= 128, Lc(r, !1), e = o.updateQueue, t.updateQueue = e, Ic(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;)
                                    li(n, e), n = n.sibling;
                                return L(co, co.current & 1 | 2), V && Ei(t, r.treeForkCount), t.child;
                            }
                            e = e.sibling;
                        }
                    r.tail !== null && Ee() > iu && (t.flags |= 128, a = !0, Lc(r, !1), t.lanes = 4194304);
                }
            }
            else {
                if (!a) {
                    if (e = lo(o), e !== null) {
                        if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Ic(t, e), Lc(r, !0), r.tail === null && r.tailMode === `hidden` && !o.alternate && !V)
                            return Rc(t), null;
                    }
                    else
                        2 * Ee() - r.renderingStartTime > iu && n !== 536870912 && (t.flags |= 128, a = !0, Lc(r, !1), t.lanes = 4194304);
                }
                r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
            }
            return r.tail === null ? (Rc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ee(), e.sibling = null, n = co.current, L(co, a ? n & 1 | 2 : n & 1), V && Ei(t, r.treeForkCount), e);
        case 22:
        case 23: return so(t), eo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Rc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Rc(t), n = t.updateQueue, n !== null && Ic(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && I(ga), null;
        case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), qi(aa), Rc(t), null;
        case 25: return null;
        case 30: return null;
    } throw Error(i(156, t.tag)); }
    function Bc(e, t) { switch (ki(t), t.tag) {
        case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3: return qi(aa), de(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5: return pe(t), null;
        case 31:
            if (t.memoizedState !== null) {
                if (so(t), t.alternate === null)
                    throw Error(i(340));
                Bi();
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 13:
            if (so(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(i(340));
                Bi();
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19: return I(co), null;
        case 4: return de(), null;
        case 10: return qi(t.type), null;
        case 22:
        case 23: return so(t), eo(), e !== null && I(ga), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 24: return qi(aa), null;
        case 25: return null;
        default: return null;
    } }
    function Vc(e, t) { switch (ki(t), t.tag) {
        case 3:
            qi(aa), de();
            break;
        case 26:
        case 27:
        case 5:
            pe(t);
            break;
        case 4:
            de();
            break;
        case 31:
            t.memoizedState !== null && so(t);
            break;
        case 13:
            so(t);
            break;
        case 19:
            I(co);
            break;
        case 10:
            qi(t.type);
            break;
        case 22:
        case 23:
            so(t), eo(), e !== null && I(ga);
            break;
        case 24: qi(aa);
    } }
    function Hc(e, t) { try {
        var n = t.updateQueue, r = n === null ? null : n.lastEffect;
        if (r !== null) {
            var i = r.next;
            n = i;
            do {
                if ((n.tag & e) === e) {
                    r = void 0;
                    var a = n.create, o = n.inst;
                    r = a(), o.destroy = r;
                }
                n = n.next;
            } while (n !== i);
        }
    }
    catch (e) {
        Ju(t, t.return, e);
    } }
    function Uc(e, t, n) { try {
        var r = t.updateQueue, i = r === null ? null : r.lastEffect;
        if (i !== null) {
            var a = i.next;
            r = a;
            do {
                if ((r.tag & e) === e) {
                    var o = r.inst, s = o.destroy;
                    if (s !== void 0) {
                        o.destroy = void 0, i = t;
                        var c = n, l = s;
                        try {
                            l();
                        }
                        catch (e) {
                            Ju(i, c, e);
                        }
                    }
                }
                r = r.next;
            } while (r !== a);
        }
    }
    catch (e) {
        Ju(t, t.return, e);
    } }
    function Wc(e) { var t = e.updateQueue; if (t !== null) {
        var n = e.stateNode;
        try {
            Ya(t, n);
        }
        catch (t) {
            Ju(e, e.return, t);
        }
    } }
    function Gc(e, t, n) { n.props = qs(e.type, e.memoizedProps), n.state = e.memoizedState; try {
        n.componentWillUnmount();
    }
    catch (n) {
        Ju(e, t, n);
    } }
    function Kc(e, t) { try {
        var n = e.ref;
        if (n !== null) {
            switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var r = e.stateNode;
                    break;
                case 30:
                    r = e.stateNode;
                    break;
                default: r = e.stateNode;
            }
            typeof n == `function` ? e.refCleanup = n(r) : n.current = r;
        }
    }
    catch (n) {
        Ju(e, t, n);
    } }
    function qc(e, t) { var n = e.ref, r = e.refCleanup; if (n !== null) {
        if (typeof r == `function`)
            try {
                r();
            }
            catch (n) {
                Ju(e, t, n);
            }
            finally {
                e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
            }
        else if (typeof n == `function`)
            try {
                n(null);
            }
            catch (n) {
                Ju(e, t, n);
            }
        else
            n.current = null;
    } }
    function Jc(e) { var t = e.type, n = e.memoizedProps, r = e.stateNode; try {
        a: switch (t) {
            case `button`:
            case `input`:
            case `select`:
            case `textarea`:
                n.autoFocus && r.focus();
                break a;
            case `img`: n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
        }
    }
    catch (t) {
        Ju(e, e.return, t);
    } }
    function Yc(e, t, n) { try {
        var r = e.stateNode;
        zd(r, e.type, n, t), r[ct] = t;
    }
    catch (t) {
        Ju(e, e.return, t);
    } }
    function Xc(e) { return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && $d(e.type) || e.tag === 4; }
    function Zc(e) { a: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || Xc(e.return))
                return null;
            e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.tag === 27 && $d(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                continue a;
            e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2))
            return e.stateNode;
    } }
    function Qc(e, t, n) { var r = e.tag; if (r === 5 || r === 6)
        e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = en));
    else if (r !== 4 && (r === 27 && $d(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
        for (Qc(e, t, n), e = e.sibling; e !== null;)
            Qc(e, t, n), e = e.sibling; }
    function $c(e, t, n) { var r = e.tag; if (r === 5 || r === 6)
        e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (r === 27 && $d(e.type) && (n = e.stateNode), e = e.child, e !== null))
        for ($c(e, t, n), e = e.sibling; e !== null;)
            $c(e, t, n), e = e.sibling; }
    function el(e) { var t = e.stateNode, n = e.memoizedProps; try {
        for (var r = e.type, i = t.attributes; i.length;)
            t.removeAttributeNode(i[0]);
        Rd(t, r, n), t[st] = e, t[ct] = n;
    }
    catch (t) {
        Ju(e, e.return, t);
    } }
    var tl = !1, nl = !1, rl = !1, il = typeof WeakSet == `function` ? WeakSet : Set, al = null;
    function ol(e, t) { if (e = e.containerInfo, Hd = cp, e = Er(e), Dr(e)) {
        if (`selectionStart` in e)
            var n = { start: e.selectionStart, end: e.selectionEnd };
        else
            a: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var a = r.anchorOffset, o = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType, o.nodeType;
                    }
                    catch {
                        n = null;
                        break a;
                    }
                    var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
                    b: for (;;) {
                        for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;)
                            p = f, f = m;
                        for (;;) {
                            if (f === e)
                                break b;
                            if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null)
                                break;
                            f = p, p = f.parentNode;
                        }
                        f = m;
                    }
                    n = c === -1 || l === -1 ? null : { start: c, end: l };
                }
                else
                    n = null;
            }
        n ||= { start: 0, end: 0 };
    }
    else
        n = null; for (Ud = { focusedElem: e, selectionRange: n }, cp = !1, al = t; al !== null;)
        if (t = al, e = t.child, t.subtreeFlags & 1028 && e !== null)
            e.return = t, al = e;
        else
            for (; al !== null;) {
                switch (t = al, o = t.alternate, e = t.flags, t.tag) {
                    case 0:
                        if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null))
                            for (n = 0; n < e.length; n++)
                                a = e[n], a.ref.impl = a.nextImpl;
                        break;
                    case 11:
                    case 15: break;
                    case 1:
                        if (e & 1024 && o !== null) {
                            e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
                            try {
                                var h = qs(n.type, a);
                                e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
                            }
                            catch (e) {
                                Ju(n, n.return, e);
                            }
                        }
                        break;
                    case 3:
                        if (e & 1024) {
                            if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9)
                                nf(e);
                            else if (n === 1)
                                switch (e.nodeName) {
                                    case `HEAD`:
                                    case `HTML`:
                                    case `BODY`:
                                        nf(e);
                                        break;
                                    default: e.textContent = ``;
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17: break;
                    default: if (e & 1024)
                        throw Error(i(163));
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, al = e;
                    break;
                }
                al = t.return;
            } }
    function sl(e, t, n) { var r = n.flags; switch (n.tag) {
        case 0:
        case 11:
        case 15:
            Sl(e, n), r & 4 && Hc(5, n);
            break;
        case 1:
            if (Sl(e, n), r & 4) {
                if (e = n.stateNode, t === null)
                    try {
                        e.componentDidMount();
                    }
                    catch (e) {
                        Ju(n, n.return, e);
                    }
                else {
                    var i = qs(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
                    }
                    catch (e) {
                        Ju(n, n.return, e);
                    }
                }
            }
            r & 64 && Wc(n), r & 512 && Kc(n, n.return);
            break;
        case 3:
            if (Sl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
                if (t = null, n.child !== null)
                    switch (n.child.tag) {
                        case 27:
                        case 5:
                            t = n.child.stateNode;
                            break;
                        case 1: t = n.child.stateNode;
                    }
                try {
                    Ya(e, t);
                }
                catch (e) {
                    Ju(n, n.return, e);
                }
            }
            break;
        case 27: t === null && r & 4 && el(n);
        case 26:
        case 5:
            Sl(e, n), t === null && r & 4 && Jc(n), r & 512 && Kc(n, n.return);
            break;
        case 12:
            Sl(e, n);
            break;
        case 31:
            Sl(e, n), r & 4 && pl(e, n);
            break;
        case 13:
            Sl(e, n), r & 4 && ml(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Qu.bind(null, n), lf(e, n))));
            break;
        case 22:
            if (r = n.memoizedState !== null || tl, !r) {
                t = t !== null && t.memoizedState !== null || nl, i = tl;
                var a = nl;
                tl = r, (nl = t) && !a ? wl(e, n, !!(n.subtreeFlags & 8772)) : Sl(e, n), tl = i, nl = a;
            }
            break;
        case 30: break;
        default: Sl(e, n);
    } }
    function cl(e) { var t = e.alternate; t !== null && (e.alternate = null, cl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ht(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null; }
    var ll = null, ul = !1;
    function dl(e, t, n) { for (n = n.child; n !== null;)
        fl(e, t, n), n = n.sibling; }
    function fl(e, t, n) { if (Ie && typeof Ie.onCommitFiberUnmount == `function`)
        try {
            Ie.onCommitFiberUnmount(Fe, n);
        }
        catch { } switch (n.tag) {
        case 26:
            nl || qc(n, t), dl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
            break;
        case 27:
            nl || qc(n, t);
            var r = ll, i = ul;
            $d(n.type) && (ll = n.stateNode, ul = !1), dl(e, t, n), hf(n.stateNode), ll = r, ul = i;
            break;
        case 5: nl || qc(n, t);
        case 6:
            if (r = ll, i = ul, ll = null, dl(e, t, n), ll = r, ul = i, ll !== null) {
                if (ul)
                    try {
                        (ll.nodeType === 9 ? ll.body : ll.nodeName === `HTML` ? ll.ownerDocument.body : ll).removeChild(n.stateNode);
                    }
                    catch (e) {
                        Ju(n, t, e);
                    }
                else
                    try {
                        ll.removeChild(n.stateNode);
                    }
                    catch (e) {
                        Ju(n, t, e);
                    }
            }
            break;
        case 18:
            ll !== null && (ul ? (e = ll, ef(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Np(e)) : ef(ll, n.stateNode));
            break;
        case 4:
            r = ll, i = ul, ll = n.stateNode.containerInfo, ul = !0, dl(e, t, n), ll = r, ul = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Uc(2, n, t), nl || Uc(4, n, t), dl(e, t, n);
            break;
        case 1:
            nl || (qc(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && Gc(n, t, r)), dl(e, t, n);
            break;
        case 21:
            dl(e, t, n);
            break;
        case 22:
            nl = (r = nl) || n.memoizedState !== null, dl(e, t, n), nl = r;
            break;
        default: dl(e, t, n);
    } }
    function pl(e, t) { if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
            Np(e);
        }
        catch (e) {
            Ju(t, t.return, e);
        }
    } }
    function ml(e, t) { if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
            Np(e);
        }
        catch (e) {
            Ju(t, t.return, e);
        } }
    function hl(e) { switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new il), t;
        case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new il), t;
        default: throw Error(i(435, e.tag));
    } }
    function gl(e, t) { var n = hl(e); t.forEach(function (t) { if (!n.has(t)) {
        n.add(t);
        var r = $u.bind(null, e, t);
        t.then(r, r);
    } }); }
    function _l(e, t) { var n = t.deletions; if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var a = n[r], o = e, s = t, c = s;
            a: for (; c !== null;) {
                switch (c.tag) {
                    case 27:
                        if ($d(c.type)) {
                            ll = c.stateNode, ul = !1;
                            break a;
                        }
                        break;
                    case 5:
                        ll = c.stateNode, ul = !1;
                        break a;
                    case 3:
                    case 4:
                        ll = c.stateNode.containerInfo, ul = !0;
                        break a;
                }
                c = c.return;
            }
            if (ll === null)
                throw Error(i(160));
            fl(o, s, a), ll = null, ul = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
        } if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;)
            yl(t, e), t = t.sibling; }
    var vl = null;
    function yl(e, t) { var n = e.alternate, r = e.flags; switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            _l(t, e), bl(e), r & 4 && (Uc(3, e, e.return), Hc(3, e), Uc(5, e, e.return));
            break;
        case 1:
            _l(t, e), bl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 64 && tl && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
            break;
        case 26:
            var a = vl;
            if (_l(t, e), bl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 4) {
                var o = n === null ? null : n.memoizedState;
                if (r = e.memoizedState, n === null) {
                    if (r === null) {
                        if (e.stateNode === null) {
                            a: {
                                r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
                                b: switch (r) {
                                    case `title`:
                                        o = a.getElementsByTagName(`title`)[0], (!o || o[mt] || o[st] || o.namespaceURI === `http://www.w3.org/2000/svg` || o.hasAttribute(`itemprop`)) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector(`head > title`))), Rd(o, r, n), o[st] = e, bt(o), r = o;
                                        break a;
                                    case `link`:
                                        var s = Uf(`link`, `href`, a).get(r + (n.href || ``));
                                        if (s) {
                                            for (var c = 0; c < s.length; c++)
                                                if (o = s[c], o.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && o.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && o.getAttribute(`title`) === (n.title == null ? null : n.title) && o.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                    s.splice(c, 1);
                                                    break b;
                                                }
                                        }
                                        o = a.createElement(r), Rd(o, r, n), a.head.appendChild(o);
                                        break;
                                    case `meta`:
                                        if (s = Uf(`meta`, `content`, a).get(r + (n.content || ``))) {
                                            for (c = 0; c < s.length; c++)
                                                if (o = s[c], o.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && o.getAttribute(`name`) === (n.name == null ? null : n.name) && o.getAttribute(`property`) === (n.property == null ? null : n.property) && o.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
                                                    s.splice(c, 1);
                                                    break b;
                                                }
                                        }
                                        o = a.createElement(r), Rd(o, r, n), a.head.appendChild(o);
                                        break;
                                    default: throw Error(i(468, r));
                                }
                                o[st] = e, bt(o), r = o;
                            }
                            e.stateNode = r;
                        }
                        else
                            Q(a, e.type, e.stateNode);
                    }
                    else
                        e.stateNode = Rf(a, r, e.memoizedProps);
                }
                else
                    o === r ? r === null && e.stateNode !== null && Yc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Q(a, e.type, e.stateNode) : Rf(a, r, e.memoizedProps));
            }
            break;
        case 27:
            _l(t, e), bl(e), r & 512 && (nl || n === null || qc(n, n.return)), n !== null && r & 4 && Yc(e, e.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (_l(t, e), bl(e), r & 512 && (nl || n === null || qc(n, n.return)), e.flags & 32) {
                a = e.stateNode;
                try {
                    Kt(a, ``);
                }
                catch (t) {
                    Ju(e, e.return, t);
                }
            }
            r & 4 && e.stateNode != null && (a = e.memoizedProps, Yc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (rl = !0);
            break;
        case 6:
            if (_l(t, e), bl(e), r & 4) {
                if (e.stateNode === null)
                    throw Error(i(162));
                r = e.memoizedProps, n = e.stateNode;
                try {
                    n.nodeValue = r;
                }
                catch (t) {
                    Ju(e, e.return, t);
                }
            }
            break;
        case 3:
            if (Hf = null, a = vl, vl = vf(t.containerInfo), _l(t, e), vl = a, bl(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    Np(t.containerInfo);
                }
                catch (t) {
                    Ju(e, e.return, t);
                }
            rl && (rl = !1, xl(e));
            break;
        case 4:
            r = vl, vl = vf(e.stateNode.containerInfo), _l(t, e), bl(e), vl = r;
            break;
        case 12:
            _l(t, e), bl(e);
            break;
        case 31:
            _l(t, e), bl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, gl(e, r)));
            break;
        case 13:
            _l(t, e), bl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (nu = Ee()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, gl(e, r)));
            break;
        case 22:
            a = e.memoizedState !== null;
            var l = n !== null && n.memoizedState !== null, u = tl, d = nl;
            if (tl = u || a, nl = d || l, _l(t, e), nl = d, tl = u, bl(e), r & 8192)
                a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || tl || nl || Cl(e)), n = null, t = e;;) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (n === null) {
                            l = n = t;
                            try {
                                if (o = l.stateNode, a)
                                    s = o.style, typeof s.setProperty == `function` ? s.setProperty(`display`, `none`, `important`) : s.display = `none`;
                                else {
                                    c = l.stateNode;
                                    var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty(`display`) ? f.display : null;
                                    c.style.display = p == null || typeof p == `boolean` ? `` : (`` + p).trim();
                                }
                            }
                            catch (e) {
                                Ju(l, l.return, e);
                            }
                        }
                    }
                    else if (t.tag === 6) {
                        if (n === null) {
                            l = t;
                            try {
                                l.stateNode.nodeValue = a ? `` : l.memoizedProps;
                            }
                            catch (e) {
                                Ju(l, l.return, e);
                            }
                        }
                    }
                    else if (t.tag === 18) {
                        if (n === null) {
                            l = t;
                            try {
                                var m = l.stateNode;
                                a ? tf(m, !0) : tf(l.stateNode, !1);
                            }
                            catch (e) {
                                Ju(l, l.return, e);
                            }
                        }
                    }
                    else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t, t = t.child;
                        continue;
                    }
                    if (t === e)
                        break a;
                    for (; t.sibling === null;) {
                        if (t.return === null || t.return === e)
                            break a;
                        n === t && (n = null), t = t.return;
                    }
                    n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
                }
            r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, gl(e, n))));
            break;
        case 19:
            _l(t, e), bl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, gl(e, r)));
            break;
        case 30: break;
        case 21: break;
        default: _l(t, e), bl(e);
    } }
    function bl(e) { var t = e.flags; if (t & 2) {
        try {
            for (var n, r = e.return; r !== null;) {
                if (Xc(r)) {
                    n = r;
                    break;
                }
                r = r.return;
            }
            if (n == null)
                throw Error(i(160));
            switch (n.tag) {
                case 27:
                    var a = n.stateNode;
                    $c(e, Zc(e), a);
                    break;
                case 5:
                    var o = n.stateNode;
                    n.flags & 32 && (Kt(o, ``), n.flags &= -33), $c(e, Zc(e), o);
                    break;
                case 3:
                case 4:
                    var s = n.stateNode.containerInfo;
                    Qc(e, Zc(e), s);
                    break;
                default: throw Error(i(161));
            }
        }
        catch (t) {
            Ju(e, e.return, t);
        }
        e.flags &= -3;
    } t & 4096 && (e.flags &= -4097); }
    function xl(e) { if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
            var t = e;
            xl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
        } }
    function Sl(e, t) { if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;)
            sl(e, t.alternate, t), t = t.sibling; }
    function Cl(e) { for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Uc(4, t, t.return), Cl(t);
                break;
            case 1:
                qc(t, t.return);
                var n = t.stateNode;
                typeof n.componentWillUnmount == `function` && Gc(t, t.return, n), Cl(t);
                break;
            case 27: hf(t.stateNode);
            case 26:
            case 5:
                qc(t, t.return), Cl(t);
                break;
            case 22:
                t.memoizedState === null && Cl(t);
                break;
            case 30:
                Cl(t);
                break;
            default: Cl(t);
        }
        e = e.sibling;
    } }
    function wl(e, t, n) { for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
        var r = t.alternate, i = e, a = t, o = a.flags;
        switch (a.tag) {
            case 0:
            case 11:
            case 15:
                wl(i, a, n), Hc(4, a);
                break;
            case 1:
                if (wl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`)
                    try {
                        i.componentDidMount();
                    }
                    catch (e) {
                        Ju(r, r.return, e);
                    }
                if (r = a, i = r.updateQueue, i !== null) {
                    var s = r.stateNode;
                    try {
                        var c = i.shared.hiddenCallbacks;
                        if (c !== null)
                            for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++)
                                Ja(c[i], s);
                    }
                    catch (e) {
                        Ju(r, r.return, e);
                    }
                }
                n && o & 64 && Wc(a), Kc(a, a.return);
                break;
            case 27: el(a);
            case 26:
            case 5:
                wl(i, a, n), n && r === null && o & 4 && Jc(a), Kc(a, a.return);
                break;
            case 12:
                wl(i, a, n);
                break;
            case 31:
                wl(i, a, n), n && o & 4 && pl(i, a);
                break;
            case 13:
                wl(i, a, n), n && o & 4 && ml(i, a);
                break;
            case 22:
                a.memoizedState === null && wl(i, a, n), Kc(a, a.return);
                break;
            case 30: break;
            default: wl(i, a, n);
        }
        t = t.sibling;
    } }
    function Tl(e, t) { var n = null; e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && sa(n)); }
    function El(e, t) { e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && sa(e)); }
    function W(e, t, n, r) { if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;)
            Dl(e, t, n, r), t = t.sibling; }
    function Dl(e, t, n, r) { var i = t.flags; switch (t.tag) {
        case 0:
        case 11:
        case 15:
            W(e, t, n, r), i & 2048 && Hc(9, t);
            break;
        case 1:
            W(e, t, n, r);
            break;
        case 3:
            W(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && sa(e)));
            break;
        case 12:
            if (i & 2048) {
                W(e, t, n, r), e = t.stateNode;
                try {
                    var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
                    typeof s == `function` && s(o, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0);
                }
                catch (e) {
                    Ju(t, t.return, e);
                }
            }
            else
                W(e, t, n, r);
            break;
        case 31:
            W(e, t, n, r);
            break;
        case 13:
            W(e, t, n, r);
            break;
        case 23: break;
        case 22:
            a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? W(e, t, n, r) : (a._visibility |= 2, Ol(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? W(e, t, n, r) : kl(e, t), i & 2048 && Tl(o, t);
            break;
        case 24:
            W(e, t, n, r), i & 2048 && El(t.alternate, t);
            break;
        default: W(e, t, n, r);
    } }
    function Ol(e, t, n, r, i) { for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
        var a = e, o = t, s = n, c = r, l = o.flags;
        switch (o.tag) {
            case 0:
            case 11:
            case 15:
                Ol(a, o, s, c, i), Hc(8, o);
                break;
            case 23: break;
            case 22:
                var u = o.stateNode;
                o.memoizedState === null ? (u._visibility |= 2, Ol(a, o, s, c, i)) : u._visibility & 2 ? Ol(a, o, s, c, i) : kl(a, o), i && l & 2048 && Tl(o.alternate, o);
                break;
            case 24:
                Ol(a, o, s, c, i), i && l & 2048 && El(o.alternate, o);
                break;
            default: Ol(a, o, s, c, i);
        }
        t = t.sibling;
    } }
    function kl(e, t) { if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
            var n = e, r = t, i = r.flags;
            switch (r.tag) {
                case 22:
                    kl(n, r), i & 2048 && Tl(r.alternate, r);
                    break;
                case 24:
                    kl(n, r), i & 2048 && El(r.alternate, r);
                    break;
                default: kl(n, r);
            }
            t = t.sibling;
        } }
    var Al = 8192;
    function jl(e, t, n) { if (e.subtreeFlags & Al)
        for (e = e.child; e !== null;)
            Ml(e, t, n), e = e.sibling; }
    function Ml(e, t, n) { switch (e.tag) {
        case 26:
            jl(e, t, n), e.flags & Al && e.memoizedState !== null && Kf(n, vl, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            jl(e, t, n);
            break;
        case 3:
        case 4:
            var r = vl;
            vl = vf(e.stateNode.containerInfo), jl(e, t, n), vl = r;
            break;
        case 22:
            e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Al, Al = 16777216, jl(e, t, n), Al = r) : jl(e, t, n));
            break;
        default: jl(e, t, n);
    } }
    function Nl(e) { var t = e.alternate; if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do
            t = e.sibling, e.sibling = null, e = t;
        while (e !== null);
    } }
    function Pl(e) { var t = e.deletions; if (e.flags & 16) {
        if (t !== null)
            for (var n = 0; n < t.length; n++) {
                var r = t[n];
                al = r, Ll(r, e);
            }
        Nl(e);
    } if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;)
            Fl(e), e = e.sibling; }
    function Fl(e) { switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Pl(e), e.flags & 2048 && Uc(9, e, e.return);
            break;
        case 3:
            Pl(e);
            break;
        case 12:
            Pl(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Il(e)) : Pl(e);
            break;
        default: Pl(e);
    } }
    function Il(e) { var t = e.deletions; if (e.flags & 16) {
        if (t !== null)
            for (var n = 0; n < t.length; n++) {
                var r = t[n];
                al = r, Ll(r, e);
            }
        Nl(e);
    } for (e = e.child; e !== null;) {
        switch (t = e, t.tag) {
            case 0:
            case 11:
            case 15:
                Uc(8, t, t.return), Il(t);
                break;
            case 22:
                n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Il(t));
                break;
            default: Il(t);
        }
        e = e.sibling;
    } }
    function Ll(e, t) { for (; al !== null;) {
        var n = al;
        switch (n.tag) {
            case 0:
            case 11:
            case 15:
                Uc(8, n, t);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var r = n.memoizedState.cachePool.pool;
                    r != null && r.refCount++;
                }
                break;
            case 24: sa(n.memoizedState.cache);
        }
        if (r = n.child, r !== null)
            r.return = n, al = r;
        else
            a: for (n = e; al !== null;) {
                r = al;
                var i = r.sibling, a = r.return;
                if (cl(r), r === n) {
                    al = null;
                    break a;
                }
                if (i !== null) {
                    i.return = a, al = i;
                    break a;
                }
                al = a;
            }
    } }
    var Rl = { getCacheForType: function (e) { var t = $i(aa), n = t.data.get(e); return n === void 0 && (n = e(), t.data.set(e, n)), n; }, cacheSignal: function () { return $i(aa).controller.signal; } }, zl = typeof WeakMap == `function` ? WeakMap : Map, Bl = 0, G = null, K = null, q = 0, Vl = 0, Hl = null, Ul = !1, Wl = !1, Gl = !1, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = 0, Ql = 0, $l = null, eu = null, tu = !1, nu = 0, ru = 0, iu = 1 / 0, au = null, ou = null, su = 0, cu = null, lu = null, uu = 0, du = 0, fu = null, pu = null, mu = 0, hu = null;
    function gu() { return Bl & 2 && q !== 0 ? q & -q : N.T === null ? it() : hd(); }
    function _u() { if (Zl === 0) {
        if (!(q & 536870912) || V) {
            var e = Ue;
            Ue <<= 1, !(Ue & 3932160) && (Ue = 262144), Zl = e;
        }
        else
            Zl = 536870912;
    } return e = to.current, e !== null && (e.flags |= 32), Zl; }
    function vu(e, t, n) { (e === G && (Vl === 2 || Vl === 9) || e.cancelPendingCommit !== null) && (Tu(e, 0), Su(e, q, Zl, !1)), Ze(e, n), (!(Bl & 2) || e !== G) && (e === G && (!(Bl & 2) && (Yl |= n), ql === 4 && Su(e, q, Zl, !1)), sd(e)); }
    function yu(e, t, n) { if (Bl & 6)
        throw Error(i(327)); var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || qe(e, t), a = r ? Nu(e, t) : ju(e, t, !0), o = r; do {
        if (a === 0) {
            Wl && !r && Su(e, t, 0, !1);
            break;
        }
        if (n = e.current.alternate, o && !xu(n)) {
            a = ju(e, t, !1), o = !1;
            continue;
        }
        if (a === 2) {
            if (o = t, e.errorRecoveryDisabledLanes & o)
                var s = 0;
            else
                s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
            if (s !== 0) {
                t = s;
                a: {
                    var c = e;
                    a = $l;
                    var l = c.current.memoizedState.isDehydrated;
                    if (l && (Tu(c, s).flags |= 256), s = ju(c, s, !1), s !== 2) {
                        if (Gl && !l) {
                            c.errorRecoveryDisabledLanes |= o, Yl |= o, a = 4;
                            break a;
                        }
                        o = eu, eu = a, o !== null && (eu === null ? eu = o : eu.push.apply(eu, o));
                    }
                    a = s;
                }
                if (o = !1, a !== 2)
                    continue;
            }
        }
        if (a === 1) {
            Tu(e, 0), Su(e, t, 0, !0);
            break;
        }
        a: {
            switch (r = e, o = a, o) {
                case 0:
                case 1: throw Error(i(345));
                case 4: if ((t & 4194048) !== t)
                    break;
                case 6:
                    Su(r, t, Zl, !Ul);
                    break a;
                case 2:
                    eu = null;
                    break;
                case 3:
                case 5: break;
                default: throw Error(i(329));
            }
            if ((t & 62914560) === t && (a = nu + 300 - Ee(), 10 < a)) {
                if (Su(r, t, Zl, !Ul), Ke(r, 0, !0) !== 0)
                    break a;
                uu = t, r.timeoutHandle = Yd(bu.bind(null, r, n, eu, au, tu, t, Zl, Yl, Ql, Ul, o, `Throttled`, -0, 0), a);
                break a;
            }
            bu(r, n, eu, au, tu, t, Zl, Yl, Ql, Ul, o, null, -0, 0);
        }
        break;
    } while (1); sd(e); }
    function bu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) { if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
        d = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: !0, waitingForViewTransition: !1, unsuspend: en }, Ml(t, a, d);
        var m = (a & 62914560) === a ? nu - Ee() : (a & 4194048) === a ? ru - Ee() : 0;
        if (m = Jf(d, m), m !== null) {
            uu = a, e.cancelPendingCommit = m(Bu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Su(e, a, o, !l);
            return;
        }
    } Bu(e, t, a, n, r, i, o, s, c); }
    function xu(e) { for (var t = e;;) {
        var n = t.tag;
        if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
            for (var r = 0; r < n.length; r++) {
                var i = n[r], a = i.getSnapshot;
                i = i.value;
                try {
                    if (!xr(a(), i))
                        return !1;
                }
                catch {
                    return !1;
                }
            }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null)
            n.return = t, t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return;
            }
            t.sibling.return = t.return, t = t.sibling;
        }
    } return !0; }
    function Su(e, t, n, r) { t &= ~Xl, t &= ~Yl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes; for (var i = t; 0 < i;) {
        var a = 31 - Re(i), o = 1 << a;
        r[a] = -1, i &= ~o;
    } n !== 0 && $e(e, n, t); }
    function Cu() { return Bl & 6 ? !0 : (cd(0, !1), !1); }
    function wu() { if (K !== null) {
        if (Vl === 0)
            var e = K.return;
        else
            e = K, Gi = Wi = null, ko(e), Aa = null, ja = 0, e = K;
        for (; e !== null;)
            Vc(e.alternate, e), e = e.return;
        K = null;
    } }
    function Tu(e, t) { var n = e.timeoutHandle; n !== -1 && (e.timeoutHandle = -1, Xd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), uu = 0, wu(), G = e, K = n = ci(e.current, null), q = t, Vl = 0, Hl = null, Ul = !1, Wl = qe(e, t), Gl = !1, Ql = Zl = Xl = Yl = Jl = ql = 0, eu = $l = null, tu = !1, t & 8 && (t |= t & 32); var r = e.entangledLanes; if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r;) {
            var i = 31 - Re(r), a = 1 << i;
            t |= e[i], r &= ~a;
        } return Kl = t, Qr(), n; }
    function Eu(e, t) { H = null, N.H = zs, t === ba || t === Sa ? (t = Oa(), Vl = 3) : t === xa ? (t = Oa(), Vl = 4) : Vl = t === rc ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, Hl = t, K === null && (ql = 1, Zs(e, gi(t, e.current))); }
    function Du() { var e = to.current; return e === null ? !0 : (q & 4194048) === q ? no === null : (q & 62914560) === q || q & 536870912 ? e === no : !1; }
    function Ou() { var e = N.H; return N.H = zs, e === null ? zs : e; }
    function ku() { var e = N.A; return N.A = Rl, e; }
    function Au() { ql = 4, Ul || (q & 4194048) !== q && to.current !== null || (Wl = !0), !(Jl & 134217727) && !(Yl & 134217727) || G === null || Su(G, q, Zl, !1); }
    function ju(e, t, n) { var r = Bl; Bl |= 2; var i = Ou(), a = ku(); (G !== e || q !== t) && (au = null, Tu(e, t)), t = !1; var o = ql; a: do
        try {
            if (Vl !== 0 && K !== null) {
                var s = K, c = Hl;
                switch (Vl) {
                    case 8:
                        wu(), o = 6;
                        break a;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        to.current === null && (t = !0);
                        var l = Vl;
                        if (Vl = 0, Hl = null, Lu(e, s, c, l), n && Wl) {
                            o = 0;
                            break a;
                        }
                        break;
                    default: l = Vl, Vl = 0, Hl = null, Lu(e, s, c, l);
                }
            }
            Mu(), o = ql;
            break;
        }
        catch (t) {
            Eu(e, t);
        }
    while (1); return t && e.shellSuspendCounter++, Gi = Wi = null, Bl = r, N.H = i, N.A = a, K === null && (G = null, q = 0, Qr()), o; }
    function Mu() { for (; K !== null;)
        Fu(K); }
    function Nu(e, t) { var n = Bl; Bl |= 2; var r = Ou(), a = ku(); G !== e || q !== t ? (au = null, iu = Ee() + 500, Tu(e, t)) : Wl = qe(e, t); a: do
        try {
            if (Vl !== 0 && K !== null) {
                t = K;
                var o = Hl;
                b: switch (Vl) {
                    case 1:
                        Vl = 0, Hl = null, Lu(e, t, o, 1);
                        break;
                    case 2:
                    case 9:
                        if (wa(o)) {
                            Vl = 0, Hl = null, Iu(t);
                            break;
                        }
                        t = function () { Vl !== 2 && Vl !== 9 || G !== e || (Vl = 7), sd(e); }, o.then(t, t);
                        break a;
                    case 3:
                        Vl = 7;
                        break a;
                    case 4:
                        Vl = 5;
                        break a;
                    case 7:
                        wa(o) ? (Vl = 0, Hl = null, Iu(t)) : (Vl = 0, Hl = null, Lu(e, t, o, 7));
                        break;
                    case 5:
                        var s = null;
                        switch (K.tag) {
                            case 26: s = K.memoizedState;
                            case 5:
                            case 27:
                                var c = K;
                                if (s ? Gf(s) : c.stateNode.complete) {
                                    Vl = 0, Hl = null;
                                    var l = c.sibling;
                                    if (l !== null)
                                        K = l;
                                    else {
                                        var u = c.return;
                                        u === null ? K = null : (K = u, Ru(u));
                                    }
                                    break b;
                                }
                        }
                        Vl = 0, Hl = null, Lu(e, t, o, 5);
                        break;
                    case 6:
                        Vl = 0, Hl = null, Lu(e, t, o, 6);
                        break;
                    case 8:
                        wu(), ql = 6;
                        break a;
                    default: throw Error(i(462));
                }
            }
            Pu();
            break;
        }
        catch (t) {
            Eu(e, t);
        }
    while (1); return Gi = Wi = null, N.H = r, N.A = a, Bl = n, K === null ? (G = null, q = 0, Qr(), ql) : 0; }
    function Pu() { for (; K !== null && !we();)
        Fu(K); }
    function Fu(e) { var t = Nc(e.alternate, e, Kl); e.memoizedProps = e.pendingProps, t === null ? Ru(e) : K = t; }
    function Iu(e) { var t = e, n = t.alternate; switch (t.tag) {
        case 15:
        case 0:
            t = _c(n, t, t.pendingProps, t.type, void 0, q);
            break;
        case 11:
            t = _c(n, t, t.pendingProps, t.type.render, t.ref, q);
            break;
        case 5: ko(t);
        default: Vc(n, t), t = K = li(t, Kl), t = Nc(n, t, Kl);
    } e.memoizedProps = e.pendingProps, t === null ? Ru(e) : K = t; }
    function Lu(e, t, n, r) { Gi = Wi = null, ko(t), Aa = null, ja = 0; var i = t.return; try {
        if (nc(e, i, t, n, q)) {
            ql = 1, Zs(e, gi(n, e.current)), K = null;
            return;
        }
    }
    catch (t) {
        if (i !== null)
            throw K = i, t;
        ql = 1, Zs(e, gi(n, e.current)), K = null;
        return;
    } t.flags & 32768 ? (V || r === 1 ? e = !0 : Wl || q & 536870912 ? e = !1 : (Ul = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = to.current, r !== null && r.tag === 13 && (r.flags |= 16384))), zu(t, e)) : Ru(t); }
    function Ru(e) { var t = e; do {
        if (t.flags & 32768) {
            zu(t, Ul);
            return;
        }
        e = t.return;
        var n = zc(t.alternate, t, Kl);
        if (n !== null) {
            K = n;
            return;
        }
        if (t = t.sibling, t !== null) {
            K = t;
            return;
        }
        K = t = e;
    } while (t !== null); ql === 0 && (ql = 5); }
    function zu(e, t) { do {
        var n = Bc(e.alternate, e);
        if (n !== null) {
            n.flags &= 32767, K = n;
            return;
        }
        if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
            K = e;
            return;
        }
        K = e = n;
    } while (e !== null); ql = 6, K = null; }
    function Bu(e, t, n, r, a, o, s, c, l) { e.cancelPendingCommit = null; do
        Gu();
    while (su !== 0); if (Bl & 6)
        throw Error(i(327)); if (t !== null) {
        if (t === e.current)
            throw Error(i(177));
        if (o = t.lanes | t.childLanes, o |= Zr, Qe(e, n, o, s, c, l), e === G && (K = G = null, q = 0), lu = t, cu = e, uu = n, du = o, fu = a, pu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, ed(Ae, function () { return Ku(), null; })) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
            r = N.T, N.T = null, a = P.p, P.p = 2, s = Bl, Bl |= 4;
            try {
                ol(e, t, n);
            }
            finally {
                Bl = s, P.p = a, N.T = r;
            }
        }
        su = 1, Vu(), Hu(), Uu();
    } }
    function Vu() { if (su === 1) {
        su = 0;
        var e = cu, t = lu, n = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || n) {
            n = N.T, N.T = null;
            var r = P.p;
            P.p = 2;
            var i = Bl;
            Bl |= 4;
            try {
                yl(t, e);
                var a = Ud, o = Er(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
                if (o !== s && s && s.ownerDocument && Tr(s.ownerDocument.documentElement, s)) {
                    if (c !== null && Dr(s)) {
                        var l = c.start, u = c.end;
                        if (u === void 0 && (u = l), `selectionStart` in s)
                            s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
                        else {
                            var d = s.ownerDocument || document, f = d && d.defaultView || window;
                            if (f.getSelection) {
                                var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
                                !p.extend && h > g && (o = g, g = h, h = o);
                                var _ = wr(s, h), v = wr(s, g);
                                if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
                                    var y = d.createRange();
                                    y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
                                }
                            }
                        }
                    }
                    for (d = [], p = s; p = p.parentNode;)
                        p.nodeType === 1 && d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
                    for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
                        var b = d[s];
                        b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
                    }
                }
                cp = !!Hd, Ud = Hd = null;
            }
            finally {
                Bl = i, P.p = r, N.T = n;
            }
        }
        e.current = t, su = 2;
    } }
    function Hu() { if (su === 2) {
        su = 0;
        var e = cu, t = lu, n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
            n = N.T, N.T = null;
            var r = P.p;
            P.p = 2;
            var i = Bl;
            Bl |= 4;
            try {
                sl(e, t.alternate, t);
            }
            finally {
                Bl = i, P.p = r, N.T = n;
            }
        }
        su = 3;
    } }
    function Uu() { if (su === 4 || su === 3) {
        su = 0, Te();
        var e = cu, t = lu, n = uu, r = pu;
        t.subtreeFlags & 10256 || t.flags & 10256 ? su = 5 : (su = 0, lu = cu = null, Wu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (i === 0 && (ou = null), rt(n), t = t.stateNode, Ie && typeof Ie.onCommitFiberRoot == `function`)
            try {
                Ie.onCommitFiberRoot(Fe, t, void 0, (t.current.flags & 128) == 128);
            }
            catch { }
        if (r !== null) {
            t = N.T, i = P.p, P.p = 2, N.T = null;
            try {
                for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
                    var s = r[o];
                    a(s.value, { componentStack: s.stack });
                }
            }
            finally {
                N.T = t, P.p = i;
            }
        }
        uu & 3 && Gu(), sd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === hu ? mu++ : (mu = 0, hu = e) : mu = 0, cd(0, !1);
    } }
    function Wu(e, t) { (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, sa(t))); }
    function Gu() { return Vu(), Hu(), Uu(), Ku(); }
    function Ku() { if (su !== 5)
        return !1; var e = cu, t = du; du = 0; var n = rt(uu), r = N.T, a = P.p; try {
        P.p = 32 > n ? 32 : n, N.T = null, n = fu, fu = null;
        var o = cu, s = uu;
        if (su = 0, lu = cu = null, uu = 0, Bl & 6)
            throw Error(i(331));
        var c = Bl;
        if (Bl |= 4, Fl(o.current), Dl(o, o.current, s, n), Bl = c, cd(0, !1), Ie && typeof Ie.onPostCommitFiberRoot == `function`)
            try {
                Ie.onPostCommitFiberRoot(Fe, o);
            }
            catch { }
        return !0;
    }
    finally {
        P.p = a, N.T = r, Wu(e, t);
    } }
    function qu(e, t, n) { t = gi(n, t), t = $s(e.stateNode, t, 2), e = Ha(e, t, 2), e !== null && (Ze(e, 2), sd(e)); }
    function Ju(e, t, n) { if (e.tag === 3)
        qu(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                qu(t, e, n);
                break;
            }
            if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (ou === null || !ou.has(r))) {
                    e = gi(n, e), n = ec(2), r = Ha(t, n, 2), r !== null && (tc(n, r, t, e), Ze(r, 2), sd(r));
                    break;
                }
            }
            t = t.return;
        } }
    function Yu(e, t, n) { var r = e.pingCache; if (r === null) {
        r = e.pingCache = new zl;
        var i = new Set;
        r.set(t, i);
    }
    else
        i = r.get(t), i === void 0 && (i = new Set, r.set(t, i)); i.has(n) || (Gl = !0, i.add(n), e = Xu.bind(null, e, t, n), t.then(e, e)); }
    function Xu(e, t, n) { var r = e.pingCache; r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, G === e && (q & n) === n && (ql === 4 || ql === 3 && (q & 62914560) === q && 300 > Ee() - nu ? !(Bl & 2) && Tu(e, 0) : Xl |= n, Ql === q && (Ql = 0)), sd(e); }
    function Zu(e, t) { t === 0 && (t = Ye()), e = ti(e, t), e !== null && (Ze(e, t), sd(e)); }
    function Qu(e) { var t = e.memoizedState, n = 0; t !== null && (n = t.retryLane), Zu(e, n); }
    function $u(e, t) { var n = 0; switch (e.tag) {
        case 31:
        case 13:
            var r = e.stateNode, a = e.memoizedState;
            a !== null && (n = a.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        case 22:
            r = e.stateNode._retryCache;
            break;
        default: throw Error(i(314));
    } r !== null && r.delete(t), Zu(e, n); }
    function ed(e, t) { return Se(e, t); }
    var td = null, nd = null, rd = !1, id = !1, ad = !1, od = 0;
    function sd(e) { e !== nd && e.next === null && (nd === null ? td = nd = e : nd = nd.next = e), id = !0, rd || (rd = !0, md()); }
    function cd(e, t) { if (!ad && id) {
        ad = !0;
        do
            for (var n = !1, r = td; r !== null;) {
                if (!t) {
                    if (e !== 0) {
                        var i = r.pendingLanes;
                        if (i === 0)
                            var a = 0;
                        else {
                            var o = r.suspendedLanes, s = r.pingedLanes;
                            a = (1 << 31 - Re(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
                        }
                        a !== 0 && (n = !0, pd(r, a));
                    }
                    else
                        a = q, a = Ke(r, r === G ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || qe(r, a) || (n = !0, pd(r, a));
                }
                r = r.next;
            }
        while (n);
        ad = !1;
    } }
    function ld() { ud(); }
    function ud() { id = rd = !1; var e = 0; od !== 0 && Jd() && (e = od); for (var t = Ee(), n = null, r = td; r !== null;) {
        var i = r.next, a = dd(r, t);
        a === 0 ? (r.next = null, n === null ? td = i : n.next = i, i === null && (nd = n)) : (n = r, (e !== 0 || a & 3) && (id = !0)), r = i;
    } su !== 0 && su !== 5 || cd(e, !1), od !== 0 && (od = 0); }
    function dd(e, t) { for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
        var o = 31 - Re(a), s = 1 << o, c = i[o];
        c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Je(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
    } if (t = G, n = q, n = Ke(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Vl === 2 || Vl === 9) || e.cancelPendingCommit !== null)
        return r !== null && r !== null && Ce(r), e.callbackNode = null, e.callbackPriority = 0; if (!(n & 3) || qe(e, n)) {
        if (t = n & -n, t === e.callbackPriority)
            return t;
        switch (r !== null && Ce(r), rt(n)) {
            case 2:
            case 8:
                n = ke;
                break;
            case 32:
                n = Ae;
                break;
            case 268435456:
                n = Me;
                break;
            default: n = Ae;
        }
        return r = fd.bind(null, e), n = Se(n, r), e.callbackPriority = t, e.callbackNode = n, t;
    } return r !== null && r !== null && Ce(r), e.callbackPriority = 2, e.callbackNode = null, 2; }
    function fd(e, t) { if (su !== 0 && su !== 5)
        return e.callbackNode = null, e.callbackPriority = 0, null; var n = e.callbackNode; if (Gu() && e.callbackNode !== n)
        return null; var r = q; return r = Ke(e, e === G ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (yu(e, r, t), dd(e, Ee()), e.callbackNode != null && e.callbackNode === n ? fd.bind(null, e) : null); }
    function pd(e, t) { if (Gu())
        return null; yu(e, t, !0); }
    function md() { Qd(function () { Bl & 6 ? Se(Oe, ld) : ud(); }); }
    function hd() { if (od === 0) {
        var e = ua;
        e === 0 && (e = He, He <<= 1, !(He & 261888) && (He = 256)), od = e;
    } return od; }
    function gd(e) { return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : $t(`` + e); }
    function _d(e, t) { var n = t.ownerDocument.createElement(`input`); return n.name = t.name, n.value = t.value, e.id && n.setAttribute(`form`, e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e; }
    function vd(e, t, n, r, i) { if (t === `submit` && n && n.stateNode === i) {
        var a = gd((i[ct] || null).action), o = r.submitter;
        o && (t = (t = o[ct] || null) ? gd(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
        var s = new bn(`action`, `action`, null, r, i);
        e.push({ event: s, listeners: [{ instance: null, listener: function () { if (r.defaultPrevented) {
                        if (od !== 0) {
                            var e = o ? _d(i, o) : new FormData(i);
                            Ts(n, { pending: !0, data: e, method: i.method, action: a }, null, e);
                        }
                    }
                    else
                        typeof a == `function` && (s.preventDefault(), e = o ? _d(i, o) : new FormData(i), Ts(n, { pending: !0, data: e, method: i.method, action: a }, a, e)); }, currentTarget: i }] });
    } }
    for (var yd = 0; yd < qr.length; yd++) {
        var bd = qr[yd];
        Jr(bd.toLowerCase(), `on` + (bd[0].toUpperCase() + bd.slice(1)));
    }
    Jr(zr, `onAnimationEnd`), Jr(Br, `onAnimationIteration`), Jr(Vr, `onAnimationStart`), Jr(`dblclick`, `onDoubleClick`), Jr(`focusin`, `onFocus`), Jr(`focusout`, `onBlur`), Jr(Hr, `onTransitionRun`), Jr(Ur, `onTransitionStart`), Jr(Wr, `onTransitionCancel`), Jr(Gr, `onTransitionEnd`), wt(`onMouseEnter`, [`mouseout`, `mouseover`]), wt(`onMouseLeave`, [`mouseout`, `mouseover`]), wt(`onPointerEnter`, [`pointerout`, `pointerover`]), wt(`onPointerLeave`, [`pointerout`, `pointerover`]), Ct(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Ct(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Ct(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), Ct(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Ct(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Ct(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
    var xd = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), Sd = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(xd));
    function Cd(e, t) { t = !!(t & 4); for (var n = 0; n < e.length; n++) {
        var r = e[n], i = r.event;
        r = r.listeners;
        a: {
            var a = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var s = r[o], c = s.instance, l = s.currentTarget;
                    if (s = s.listener, c !== a && i.isPropagationStopped())
                        break a;
                    a = s, i.currentTarget = l;
                    try {
                        a(i);
                    }
                    catch (e) {
                        Yr(e);
                    }
                    i.currentTarget = null, a = c;
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped())
                        break a;
                    a = s, i.currentTarget = l;
                    try {
                        a(i);
                    }
                    catch (e) {
                        Yr(e);
                    }
                    i.currentTarget = null, a = c;
                }
        }
    } }
    function J(e, t) { var n = t[ut]; n === void 0 && (n = t[ut] = new Set); var r = e + `__bubble`; n.has(r) || (Dd(t, e, 2, !1), n.add(r)); }
    function wd(e, t, n) { var r = 0; t && (r |= 4), Dd(n, e, r, t); }
    var Td = `_reactListening` + Math.random().toString(36).slice(2);
    function Ed(e) { if (!e[Td]) {
        e[Td] = !0, xt.forEach(function (t) { t !== `selectionchange` && (Sd.has(t) || wd(t, !1, e), wd(t, !0, e)); });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Td] || (t[Td] = !0, wd(`selectionchange`, !1, t));
    } }
    function Dd(e, t, n, r) { switch (hp(t)) {
        case 2:
            var i = lp;
            break;
        case 8:
            i = up;
            break;
        default: i = dp;
    } n = i.bind(null, t, n, e), i = void 0, !dn || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, { capture: !0, passive: i }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i }); }
    function Od(e, t, n, r, i) { var a = r; if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var c = r.stateNode.containerInfo;
                if (c === i)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null;) {
                        var l = s.tag;
                        if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                            return;
                        s = s.return;
                    }
                for (; c !== null;) {
                    if (s = gt(c), s === null)
                        return;
                    if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
                        r = a = s;
                        continue a;
                    }
                    c = c.parentNode;
                }
            }
            r = r.return;
        } cn(function () { var r = a, i = nn(n), s = []; a: {
        var c = Kr.get(e);
        if (c !== void 0) {
            var l = bn, u = e;
            switch (e) {
                case `keypress`: if (R(n) === 0)
                    break a;
                case `keydown`:
                case `keyup`:
                    l = Rn;
                    break;
                case `focusin`:
                    u = `focus`, l = kn;
                    break;
                case `focusout`:
                    u = `blur`, l = kn;
                    break;
                case `beforeblur`:
                case `afterblur`:
                    l = kn;
                    break;
                case `click`: if (n.button === 2)
                    break a;
                case `auxclick`:
                case `dblclick`:
                case `mousedown`:
                case `mousemove`:
                case `mouseup`:
                case `mouseout`:
                case `mouseover`:
                case `contextmenu`:
                    l = Dn;
                    break;
                case `drag`:
                case `dragend`:
                case `dragenter`:
                case `dragexit`:
                case `dragleave`:
                case `dragover`:
                case `dragstart`:
                case `drop`:
                    l = On;
                    break;
                case `touchcancel`:
                case `touchend`:
                case `touchmove`:
                case `touchstart`:
                    l = Bn;
                    break;
                case zr:
                case Br:
                case Vr:
                    l = An;
                    break;
                case Gr:
                    l = Vn;
                    break;
                case `scroll`:
                case `scrollend`:
                    l = Sn;
                    break;
                case `wheel`:
                    l = Hn;
                    break;
                case `copy`:
                case `cut`:
                case `paste`:
                    l = jn;
                    break;
                case `gotpointercapture`:
                case `lostpointercapture`:
                case `pointercancel`:
                case `pointerdown`:
                case `pointermove`:
                case `pointerout`:
                case `pointerover`:
                case `pointerup`:
                    l = zn;
                    break;
                case `toggle`:
                case `beforetoggle`: l = Un;
            }
            var d = !!(t & 4), f = !d && (e === `scroll` || e === `scrollend`), p = d ? c === null ? null : c + `Capture` : c;
            d = [];
            for (var m = r, h; m !== null;) {
                var g = m;
                if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = ln(m, p), g != null && d.push(kd(m, g, h))), f)
                    break;
                m = m.return;
            }
            0 < d.length && (c = new l(c, u, null, n, i), s.push({ event: c, listeners: d }));
        }
    } if (!(t & 7)) {
        a: {
            if (c = e === `mouseover` || e === `pointerover`, l = e === `mouseout` || e === `pointerout`, c && n !== tn && (u = n.relatedTarget || n.fromElement) && (gt(u) || u[lt]))
                break a;
            if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? gt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
                if (d = Dn, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = zn, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = l == null ? c : vt(l), h = u == null ? c : vt(u), c = new d(g, m + `leave`, l, n, i), c.target = f, c.relatedTarget = h, g = null, gt(i) === r && (d = new d(p, m + `enter`, u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u)
                    b: {
                        for (d = jd, p = l, m = u, h = 0, g = p; g; g = d(g))
                            h++;
                        g = 0;
                        for (var _ = m; _; _ = d(_))
                            g++;
                        for (; 0 < h - g;)
                            p = d(p), h--;
                        for (; 0 < g - h;)
                            m = d(m), g--;
                        for (; h--;) {
                            if (p === m || m !== null && p === m.alternate) {
                                d = p;
                                break b;
                            }
                            p = d(p), m = d(m);
                        }
                        d = null;
                    }
                else
                    d = null;
                l !== null && Md(s, c, l, d, !1), u !== null && f !== null && Md(s, f, u, d, !0);
            }
        }
        a: {
            if (c = r ? vt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === `select` || l === `input` && c.type === `file`)
                var v = lr;
            else if (rr(c)) {
                if (ur)
                    v = yr;
                else {
                    v = _r;
                    var y = gr;
                }
            }
            else
                l = c.nodeName, !l || l.toLowerCase() !== `input` || c.type !== `checkbox` && c.type !== `radio` ? r && Xt(r.elementType) && (v = lr) : v = vr;
            if (v &&= v(e, r)) {
                ir(s, v, n, i);
                break a;
            }
            y && y(e, c, r), e === `focusout` && r && c.type === `number` && r.memoizedProps.value != null && Ht(c, `number`, c.value);
        }
        switch (y = r ? vt(r) : window, e) {
            case `focusin`:
                (rr(y) || y.contentEditable === `true`) && (kr = y, Ar = r, jr = null);
                break;
            case `focusout`:
                jr = Ar = kr = null;
                break;
            case `mousedown`:
                Mr = !0;
                break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
                Mr = !1, Nr(s, n, i);
                break;
            case `selectionchange`: if (Or)
                break;
            case `keydown`:
            case `keyup`: Nr(s, n, i);
        }
        var b;
        if (Gn)
            b: {
                switch (e) {
                    case `compositionstart`:
                        var x = `onCompositionStart`;
                        break b;
                    case `compositionend`:
                        x = `onCompositionEnd`;
                        break b;
                    case `compositionupdate`:
                        x = `onCompositionUpdate`;
                        break b;
                }
                x = void 0;
            }
        else
            $n ? Zn(e, n) && (x = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (x = `onCompositionStart`);
        x && (Jn && n.locale !== `ko` && ($n || x !== `onCompositionStart` ? x === `onCompositionEnd` && $n && (b = gn()) : (pn = i, mn = `value` in pn ? pn.value : pn.textContent, $n = !0)), y = Ad(r, x), 0 < y.length && (x = new Mn(x, e, null, n, i), s.push({ event: x, listeners: y }), b ? x.data = b : (b = Qn(n), b !== null && (x.data = b)))), (b = qn ? er(e, n) : tr(e, n)) && (x = Ad(r, `onBeforeInput`), 0 < x.length && (y = new Mn(`onBeforeInput`, `beforeinput`, null, n, i), s.push({ event: y, listeners: x }), y.data = b)), vd(s, e, r, n, i);
    } Cd(s, t); }); }
    function kd(e, t, n) { return { instance: e, listener: t, currentTarget: n }; }
    function Ad(e, t) { for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e, a = i.stateNode;
        if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = ln(e, n), i != null && r.unshift(kd(e, i, a)), i = ln(e, t), i != null && r.push(kd(e, i, a))), e.tag === 3)
            return r;
        e = e.return;
    } return []; }
    function jd(e) { if (e === null)
        return null; do
        e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27); return e || null; }
    function Md(e, t, n, r, i) { for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n, c = s.alternate, l = s.stateNode;
        if (s = s.tag, c !== null && c === r)
            break;
        s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = ln(n, a), l != null && o.unshift(kd(n, l, c))) : i || (l = ln(n, a), l != null && o.push(kd(n, l, c)))), n = n.return;
    } o.length !== 0 && e.push({ event: t, listeners: o }); }
    var Nd = /\r\n?/g, Pd = /\u0000|\uFFFD/g;
    function Y(e) {
        return (typeof e == `string` ? e : `` + e).replace(Nd, `
`).replace(Pd, ``);
    }
    function Fd(e, t) { return t = Y(t), Y(e) === t; }
    function Id(e, t, n, r, a, o) { switch (n) {
        case `children`:
            typeof r == `string` ? t === `body` || t === `textarea` && r === `` || Kt(e, r) : (typeof r == `number` || typeof r == `bigint`) && t !== `body` && Kt(e, `` + r);
            break;
        case `className`:
            At(e, `class`, r);
            break;
        case `tabIndex`:
            At(e, `tabindex`, r);
            break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
            At(e, n, r);
            break;
        case `style`:
            Yt(e, r, o);
            break;
        case `data`: if (t !== `object`) {
            At(e, `data`, r);
            break;
        }
        case `src`:
        case `href`:
            if (r === `` && (t !== `a` || n !== `href`)) {
                e.removeAttribute(n);
                break;
            }
            if (r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
                e.removeAttribute(n);
                break;
            }
            r = $t(`` + r), e.setAttribute(n, r);
            break;
        case `action`:
        case `formAction`:
            if (typeof r == `function`) {
                e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
                break;
            }
            if (typeof o == `function` && (n === `formAction` ? (t !== `input` && Id(e, t, `name`, a.name, a, null), Id(e, t, `formEncType`, a.formEncType, a, null), Id(e, t, `formMethod`, a.formMethod, a, null), Id(e, t, `formTarget`, a.formTarget, a, null)) : (Id(e, t, `encType`, a.encType, a, null), Id(e, t, `method`, a.method, a, null), Id(e, t, `target`, a.target, a, null))), r == null || typeof r == `symbol` || typeof r == `boolean`) {
                e.removeAttribute(n);
                break;
            }
            r = $t(`` + r), e.setAttribute(n, r);
            break;
        case `onClick`:
            r != null && (e.onclick = en);
            break;
        case `onScroll`:
            r != null && J(`scroll`, e);
            break;
        case `onScrollEnd`:
            r != null && J(`scrollend`, e);
            break;
        case `dangerouslySetInnerHTML`:
            if (r != null) {
                if (typeof r != `object` || !(`__html` in r))
                    throw Error(i(61));
                if (n = r.__html, n != null) {
                    if (a.children != null)
                        throw Error(i(60));
                    e.innerHTML = n;
                }
            }
            break;
        case `multiple`:
            e.multiple = r && typeof r != `function` && typeof r != `symbol`;
            break;
        case `muted`:
            e.muted = r && typeof r != `function` && typeof r != `symbol`;
            break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`: break;
        case `autoFocus`: break;
        case `xlinkHref`:
            if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
                e.removeAttribute(`xlink:href`);
                break;
            }
            n = $t(`` + r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
            break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
            r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, `` + r) : e.removeAttribute(n);
            break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
            r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
            break;
        case `capture`:
        case `download`:
            !0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
            break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
            r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
            break;
        case `rowSpan`:
        case `start`:
            r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
            break;
        case `popover`:
            J(`beforetoggle`, e), J(`toggle`, e), kt(e, `popover`, r);
            break;
        case `xlinkActuate`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
            break;
        case `xlinkArcrole`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
            break;
        case `xlinkRole`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
            break;
        case `xlinkShow`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
            break;
        case `xlinkTitle`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
            break;
        case `xlinkType`:
            jt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
            break;
        case `xmlBase`:
            jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
            break;
        case `xmlLang`:
            jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
            break;
        case `xmlSpace`:
            jt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
            break;
        case `is`:
            kt(e, `is`, r);
            break;
        case `innerText`:
        case `textContent`: break;
        default: (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) && (n = Zt.get(n) || n, kt(e, n, r));
    } }
    function Ld(e, t, n, r, a, o) { switch (n) {
        case `style`:
            Yt(e, r, o);
            break;
        case `dangerouslySetInnerHTML`:
            if (r != null) {
                if (typeof r != `object` || !(`__html` in r))
                    throw Error(i(61));
                if (n = r.__html, n != null) {
                    if (a.children != null)
                        throw Error(i(60));
                    e.innerHTML = n;
                }
            }
            break;
        case `children`:
            typeof r == `string` ? Kt(e, r) : (typeof r == `number` || typeof r == `bigint`) && Kt(e, `` + r);
            break;
        case `onScroll`:
            r != null && J(`scroll`, e);
            break;
        case `onScrollEnd`:
            r != null && J(`scrollend`, e);
            break;
        case `onClick`:
            r != null && (e.onclick = en);
            break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`: break;
        case `innerText`:
        case `textContent`: break;
        default: if (!St.hasOwnProperty(n))
            a: {
                if (n[0] === `o` && n[1] === `n` && (a = n.endsWith(`Capture`), t = n.slice(2, a ? n.length - 7 : void 0), o = e[ct] || null, o = o == null ? null : o[n], typeof o == `function` && e.removeEventListener(t, o, a), typeof r == `function`)) {
                    typeof o != `function` && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
                    break a;
                }
                n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : kt(e, n, r);
            }
    } }
    function Rd(e, t, n) { switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`: break;
        case `img`:
            J(`error`, e), J(`load`, e);
            var r = !1, a = !1, o;
            for (o in n)
                if (n.hasOwnProperty(o)) {
                    var s = n[o];
                    if (s != null)
                        switch (o) {
                            case `src`:
                                r = !0;
                                break;
                            case `srcSet`:
                                a = !0;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`: throw Error(i(137, t));
                            default: Id(e, t, o, s, n, null);
                        }
                }
            a && Id(e, t, `srcSet`, n.srcSet, n, null), r && Id(e, t, `src`, n.src, n, null);
            return;
        case `input`:
            J(`invalid`, e);
            var c = o = s = a = null, l = null, u = null;
            for (r in n)
                if (n.hasOwnProperty(r)) {
                    var d = n[r];
                    if (d != null)
                        switch (r) {
                            case `name`:
                                a = d;
                                break;
                            case `type`:
                                s = d;
                                break;
                            case `checked`:
                                l = d;
                                break;
                            case `defaultChecked`:
                                u = d;
                                break;
                            case `value`:
                                o = d;
                                break;
                            case `defaultValue`:
                                c = d;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                if (d != null)
                                    throw Error(i(137, t));
                                break;
                            default: Id(e, t, r, d, n, null);
                        }
                }
            Vt(e, o, c, l, u, s, a, !1);
            return;
        case `select`:
            for (a in J(`invalid`, e), r = s = o = null, n)
                if (n.hasOwnProperty(a) && (c = n[a], c != null))
                    switch (a) {
                        case `value`:
                            o = c;
                            break;
                        case `defaultValue`:
                            s = c;
                            break;
                        case `multiple`: r = c;
                        default: Id(e, t, a, c, n, null);
                    }
            t = o, n = s, e.multiple = !!r, t == null ? n != null && Ut(e, !!r, n, !0) : Ut(e, !!r, t, !1);
            return;
        case `textarea`:
            for (s in J(`invalid`, e), o = a = r = null, n)
                if (n.hasOwnProperty(s) && (c = n[s], c != null))
                    switch (s) {
                        case `value`:
                            r = c;
                            break;
                        case `defaultValue`:
                            a = c;
                            break;
                        case `children`:
                            o = c;
                            break;
                        case `dangerouslySetInnerHTML`:
                            if (c != null)
                                throw Error(i(91));
                            break;
                        default: Id(e, t, s, c, n, null);
                    }
            Gt(e, r, a, o);
            return;
        case `option`:
            for (l in n)
                if (n.hasOwnProperty(l) && (r = n[l], r != null))
                    switch (l) {
                        case `selected`:
                            e.selected = r && typeof r != `function` && typeof r != `symbol`;
                            break;
                        default: Id(e, t, l, r, n, null);
                    }
            return;
        case `dialog`:
            J(`beforetoggle`, e), J(`toggle`, e), J(`cancel`, e), J(`close`, e);
            break;
        case `iframe`:
        case `object`:
            J(`load`, e);
            break;
        case `video`:
        case `audio`:
            for (r = 0; r < xd.length; r++)
                J(xd[r], e);
            break;
        case `image`:
            J(`error`, e), J(`load`, e);
            break;
        case `details`:
            J(`toggle`, e);
            break;
        case `embed`:
        case `source`:
        case `link`: J(`error`, e), J(`load`, e);
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
            for (u in n)
                if (n.hasOwnProperty(u) && (r = n[u], r != null))
                    switch (u) {
                        case `children`:
                        case `dangerouslySetInnerHTML`: throw Error(i(137, t));
                        default: Id(e, t, u, r, n, null);
                    }
            return;
        default: if (Xt(t)) {
            for (d in n)
                n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Ld(e, t, d, r, n, void 0));
            return;
        }
    } for (c in n)
        n.hasOwnProperty(c) && (r = n[c], r != null && Id(e, t, c, r, n, null)); }
    function zd(e, t, n, r) { switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`: break;
        case `input`:
            var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
            for (m in n) {
                var f = n[m];
                if (n.hasOwnProperty(m) && f != null)
                    switch (m) {
                        case `checked`: break;
                        case `value`: break;
                        case `defaultValue`: l = f;
                        default: r.hasOwnProperty(m) || Id(e, t, m, null, r, f);
                    }
            }
            for (var p in r) {
                var m = r[p];
                if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null))
                    switch (p) {
                        case `type`:
                            o = m;
                            break;
                        case `name`:
                            a = m;
                            break;
                        case `checked`:
                            u = m;
                            break;
                        case `defaultChecked`:
                            d = m;
                            break;
                        case `value`:
                            s = m;
                            break;
                        case `defaultValue`:
                            c = m;
                            break;
                        case `children`:
                        case `dangerouslySetInnerHTML`:
                            if (m != null)
                                throw Error(i(137, t));
                            break;
                        default: m !== f && Id(e, t, p, m, r, f);
                    }
            }
            Bt(e, s, c, l, u, d, o, a);
            return;
        case `select`:
            for (o in m = s = c = p = null, n)
                if (l = n[o], n.hasOwnProperty(o) && l != null)
                    switch (o) {
                        case `value`: break;
                        case `multiple`: m = l;
                        default: r.hasOwnProperty(o) || Id(e, t, o, null, r, l);
                    }
            for (a in r)
                if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null))
                    switch (a) {
                        case `value`:
                            p = o;
                            break;
                        case `defaultValue`:
                            c = o;
                            break;
                        case `multiple`: s = o;
                        default: o !== l && Id(e, t, a, o, r, l);
                    }
            t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Ut(e, !!n, n ? [] : ``, !1) : Ut(e, !!n, t, !0)) : Ut(e, !!n, p, !1);
            return;
        case `textarea`:
            for (c in m = p = null, n)
                if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
                    switch (c) {
                        case `value`: break;
                        case `children`: break;
                        default: Id(e, t, c, null, r, a);
                    }
            for (s in r)
                if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null))
                    switch (s) {
                        case `value`:
                            p = a;
                            break;
                        case `defaultValue`:
                            m = a;
                            break;
                        case `children`: break;
                        case `dangerouslySetInnerHTML`:
                            if (a != null)
                                throw Error(i(91));
                            break;
                        default: a !== o && Id(e, t, s, a, r, o);
                    }
            Wt(e, p, m);
            return;
        case `option`:
            for (var h in n)
                if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
                    switch (h) {
                        case `selected`:
                            e.selected = !1;
                            break;
                        default: Id(e, t, h, null, r, p);
                    }
            for (l in r)
                if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null))
                    switch (l) {
                        case `selected`:
                            e.selected = p && typeof p != `function` && typeof p != `symbol`;
                            break;
                        default: Id(e, t, l, p, r, m);
                    }
            return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
            for (var g in n)
                p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Id(e, t, g, null, r, p);
            for (u in r)
                if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null))
                    switch (u) {
                        case `children`:
                        case `dangerouslySetInnerHTML`:
                            if (p != null)
                                throw Error(i(137, t));
                            break;
                        default: Id(e, t, u, p, r, m);
                    }
            return;
        default: if (Xt(t)) {
            for (var _ in n)
                p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Ld(e, t, _, void 0, r, p);
            for (d in r)
                p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Ld(e, t, d, p, r, m);
            return;
        }
    } for (var v in n)
        p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Id(e, t, v, null, r, p); for (f in r)
        p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Id(e, t, f, p, r, m); }
    function Bd(e) { switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`: return !0;
        default: return !1;
    } }
    function Vd() { if (typeof performance.getEntriesByType == `function`) {
        for (var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++) {
            var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
            if (a && s && Bd(o)) {
                for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
                    var c = n[r], l = c.startTime;
                    if (l > s)
                        break;
                    var u = c.transferSize, d = c.initiatorType;
                    u && Bd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
                }
                if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e)
                    break;
            }
        }
        if (0 < e)
            return t / e / 1e6;
    } return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5; }
    var Hd = null, Ud = null;
    function Wd(e) { return e.nodeType === 9 ? e : e.ownerDocument; }
    function Gd(e) { switch (e) {
        case `http://www.w3.org/2000/svg`: return 1;
        case `http://www.w3.org/1998/Math/MathML`: return 2;
        default: return 0;
    } }
    function X(e, t) { if (e === 0)
        switch (t) {
            case `svg`: return 1;
            case `math`: return 2;
            default: return 0;
        } return e === 1 && t === `foreignObject` ? 0 : e; }
    function Kd(e, t) { return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null; }
    var qd = null;
    function Jd() { var e = window.event; return e && e.type === `popstate` ? e !== qd && (qd = e, !0) : (qd = null, !1); }
    var Yd = typeof setTimeout == `function` ? setTimeout : void 0, Xd = typeof clearTimeout == `function` ? clearTimeout : void 0, Zd = typeof Promise == `function` ? Promise : void 0, Qd = typeof queueMicrotask == `function` ? queueMicrotask : Zd === void 0 ? Yd : function (e) { return Zd.resolve(null).then(e).catch(Z); };
    function Z(e) { setTimeout(function () { throw e; }); }
    function $d(e) { return e === `head`; }
    function ef(e, t) { var n = t, r = 0; do {
        var i = n.nextSibling;
        if (e.removeChild(n), i && i.nodeType === 8) {
            if (n = i.data, n === `/$` || n === `/&`) {
                if (r === 0) {
                    e.removeChild(i), Np(t);
                    return;
                }
                r--;
            }
            else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`)
                r++;
            else if (n === `html`)
                hf(e.ownerDocument.documentElement);
            else if (n === `head`) {
                n = e.ownerDocument.head, hf(n);
                for (var a = n.firstChild; a;) {
                    var o = a.nextSibling, s = a.nodeName;
                    a[mt] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o;
                }
            }
            else
                n === `body` && hf(e.ownerDocument.body);
        }
        n = i;
    } while (n); Np(t); }
    function tf(e, t) { var n = e; e = 0; do {
        var r = n.nextSibling;
        if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8) {
            if (n = r.data, n === `/$`) {
                if (e === 0)
                    break;
                e--;
            }
            else
                n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
        }
        n = r;
    } while (n); }
    function nf(e) { var t = e.firstChild; for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (t = t.nextSibling, n.nodeName) {
            case `HTML`:
            case `HEAD`:
            case `BODY`:
                nf(n), ht(n);
                continue;
            case `SCRIPT`:
            case `STYLE`: continue;
            case `LINK`: if (n.rel.toLowerCase() === `stylesheet`)
                continue;
        }
        e.removeChild(n);
    } }
    function rf(e, t, n, r) { for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
            if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`))
                break;
        }
        else if (!r) {
            if (t === `input` && e.type === `hidden`) {
                var a = i.name == null ? null : `` + i.name;
                if (i.type === `hidden` && e.getAttribute(`name`) === a)
                    return e;
            }
            else
                return e;
        }
        else if (!e[mt])
            switch (t) {
                case `meta`:
                    if (!e.hasAttribute(`itemprop`))
                        break;
                    return e;
                case `link`:
                    if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title))
                        break;
                    return e;
                case `style`:
                    if (e.hasAttribute(`data-precedence`))
                        break;
                    return e;
                case `script`:
                    if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`))
                        break;
                    return e;
                default: return e;
            }
        if (e = uf(e.nextSibling), e === null)
            break;
    } return null; }
    function af(e, t, n) { if (t === ``)
        return null; for (; e.nodeType !== 3;)
        if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = uf(e.nextSibling), e === null))
            return null; return e; }
    function of(e, t) { for (; e.nodeType !== 8;)
        if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = uf(e.nextSibling), e === null))
            return null; return e; }
    function sf(e) { return e.data === `$?` || e.data === `$~`; }
    function cf(e) { return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`; }
    function lf(e, t) { var n = e.ownerDocument; if (e.data === `$~`)
        e._reactRetry = t;
    else if (e.data !== `$?` || n.readyState !== `loading`)
        t();
    else {
        var r = function () { t(), n.removeEventListener(`DOMContentLoaded`, r); };
        n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r;
    } }
    function uf(e) { for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`)
                break;
            if (t === `/$` || t === `/&`)
                return null;
        }
    } return e; }
    var df = null;
    function ff(e) { e = e.nextSibling; for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === `/$` || n === `/&`) {
                if (t === 0)
                    return uf(e.nextSibling);
                t--;
            }
            else
                n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++;
        }
        e = e.nextSibling;
    } return null; }
    function pf(e) { e = e.previousSibling; for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
                if (t === 0)
                    return e;
                t--;
            }
            else
                n !== `/$` && n !== `/&` || t++;
        }
        e = e.previousSibling;
    } return null; }
    function mf(e, t, n) { switch (t = Wd(n), e) {
        case `html`:
            if (e = t.documentElement, !e)
                throw Error(i(452));
            return e;
        case `head`:
            if (e = t.head, !e)
                throw Error(i(453));
            return e;
        case `body`:
            if (e = t.body, !e)
                throw Error(i(454));
            return e;
        default: throw Error(i(451));
    } }
    function hf(e) { for (var t = e.attributes; t.length;)
        e.removeAttributeNode(t[0]); ht(e); }
    var gf = new Map, _f = new Set;
    function vf(e) { return typeof e.getRootNode == `function` ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument; }
    var yf = P.d;
    P.d = { f: bf, r: xf, D: wf, C: Tf, L: Ef, m: Df, X: kf, S: Of, M: Af };
    function bf() { var e = yf.f(), t = Cu(); return e || t; }
    function xf(e) { var t = _t(e); t !== null && t.tag === 5 && t.type === `form` ? Ds(t) : yf.r(e); }
    var Sf = typeof document > `u` ? null : document;
    function Cf(e, t, n) { var r = Sf; if (r && typeof t == `string` && t) {
        var i = zt(t);
        i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), _f.has(i) || (_f.add(i), e = { rel: e, crossOrigin: n, href: t }, r.querySelector(i) === null && (t = r.createElement(`link`), Rd(t, `link`, e), bt(t), r.head.appendChild(t)));
    } }
    function wf(e) { yf.D(e), Cf(`dns-prefetch`, e, null); }
    function Tf(e, t) { yf.C(e, t), Cf(`preconnect`, e, t); }
    function Ef(e, t, n) { yf.L(e, t, n); var r = Sf; if (r && e && t) {
        var i = `link[rel="preload"][as="` + zt(t) + `"]`;
        t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + zt(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + zt(n.imageSizes) + `"]`)) : i += `[href="` + zt(e) + `"]`;
        var a = i;
        switch (t) {
            case `style`:
                a = Mf(e);
                break;
            case `script`: a = If(e);
        }
        gf.has(a) || (e = h({ rel: `preload`, href: t === `image` && n && n.imageSrcSet ? void 0 : e, as: t }, n), gf.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(Nf(a)) || t === `script` && r.querySelector(Lf(a)) || (t = r.createElement(`link`), Rd(t, `link`, e), bt(t), r.head.appendChild(t)));
    } }
    function Df(e, t) { yf.m(e, t); var n = Sf; if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`, i = `link[rel="modulepreload"][as="` + zt(r) + `"][href="` + zt(e) + `"]`, a = i;
        switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`: a = If(e);
        }
        if (!gf.has(a) && (e = h({ rel: `modulepreload`, href: e }, t), gf.set(a, e), n.querySelector(i) === null)) {
            switch (r) {
                case `audioworklet`:
                case `paintworklet`:
                case `serviceworker`:
                case `sharedworker`:
                case `worker`:
                case `script`: if (n.querySelector(Lf(a)))
                    return;
            }
            r = n.createElement(`link`), Rd(r, `link`, e), bt(r), n.head.appendChild(r);
        }
    } }
    function Of(e, t, n) { yf.S(e, t, n); var r = Sf; if (r && e) {
        var i = yt(r).hoistableStyles, a = Mf(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
            var s = { loading: 0, preload: null };
            if (o = r.querySelector(Nf(a)))
                s.loading = 5;
            else {
                e = h({ rel: `stylesheet`, href: e, "data-precedence": t }, n), (n = gf.get(a)) && Bf(e, n);
                var c = o = r.createElement(`link`);
                bt(c), Rd(c, `link`, e), c._p = new Promise(function (e, t) { c.onload = e, c.onerror = t; }), c.addEventListener(`load`, function () { s.loading |= 1; }), c.addEventListener(`error`, function () { s.loading |= 2; }), s.loading |= 4, zf(o, t, r);
            }
            o = { type: `stylesheet`, instance: o, count: 1, state: s }, i.set(a, o);
        }
    } }
    function kf(e, t) { yf.X(e, t); var n = Sf; if (n && e) {
        var r = yt(n).hoistableScripts, i = If(e), a = r.get(i);
        a || (a = n.querySelector(Lf(i)), a || (e = h({ src: e, async: !0 }, t), (t = gf.get(i)) && Vf(e, t), a = n.createElement(`script`), bt(a), Rd(a, `link`, e), n.head.appendChild(a)), a = { type: `script`, instance: a, count: 1, state: null }, r.set(i, a));
    } }
    function Af(e, t) { yf.M(e, t); var n = Sf; if (n && e) {
        var r = yt(n).hoistableScripts, i = If(e), a = r.get(i);
        a || (a = n.querySelector(Lf(i)), a || (e = h({ src: e, async: !0, type: `module` }, t), (t = gf.get(i)) && Vf(e, t), a = n.createElement(`script`), bt(a), Rd(a, `link`, e), n.head.appendChild(a)), a = { type: `script`, instance: a, count: 1, state: null }, r.set(i, a));
    } }
    function jf(e, t, n, r) { var a = (a = ce.current) ? vf(a) : null; if (!a)
        throw Error(i(446)); switch (e) {
        case `meta`:
        case `title`: return null;
        case `style`: return typeof n.precedence == `string` && typeof n.href == `string` ? (t = Mf(n.href), n = yt(a).hoistableStyles, r = n.get(t), r || (r = { type: `style`, instance: null, count: 0, state: null }, n.set(t, r)), r) : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
            if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
                e = Mf(n.href);
                var o = yt(a).hoistableStyles, s = o.get(e);
                if (s || (a = a.ownerDocument || a, s = { type: `stylesheet`, instance: null, count: 0, state: { loading: 0, preload: null } }, o.set(e, s), (o = a.querySelector(Nf(e))) && !o._p && (s.instance = o, s.state.loading = 5), gf.has(e) || (n = { rel: `preload`, as: `style`, href: n.href, crossOrigin: n.crossOrigin, integrity: n.integrity, media: n.media, hrefLang: n.hrefLang, referrerPolicy: n.referrerPolicy }, gf.set(e, n), o || Ff(a, e, n, s.state))), t && r === null)
                    throw Error(i(528, ``));
                return s;
            }
            if (t && r !== null)
                throw Error(i(529, ``));
            return null;
        case `script`: return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (t = If(n), n = yt(a).hoistableScripts, r = n.get(t), r || (r = { type: `script`, instance: null, count: 0, state: null }, n.set(t, r)), r) : { type: `void`, instance: null, count: 0, state: null };
        default: throw Error(i(444, e));
    } }
    function Mf(e) { return `href="` + zt(e) + `"`; }
    function Nf(e) { return `link[rel="stylesheet"][` + e + `]`; }
    function Pf(e) { return h({}, e, { "data-precedence": e.precedence, precedence: null }); }
    function Ff(e, t, n, r) { e.querySelector(`link[rel="preload"][as="style"][` + t + `]`) ? r.loading = 1 : (t = e.createElement(`link`), r.preload = t, t.addEventListener(`load`, function () { return r.loading |= 1; }), t.addEventListener(`error`, function () { return r.loading |= 2; }), Rd(t, `link`, n), bt(t), e.head.appendChild(t)); }
    function If(e) { return `[src="` + zt(e) + `"]`; }
    function Lf(e) { return `script[async]` + e; }
    function Rf(e, t, n) { if (t.count++, t.instance === null)
        switch (t.type) {
            case `style`:
                var r = e.querySelector(`style[data-href~="` + zt(n.href) + `"]`);
                if (r)
                    return t.instance = r, bt(r), r;
                var a = h({}, n, { "data-href": n.href, "data-precedence": n.precedence, href: null, precedence: null });
                return r = (e.ownerDocument || e).createElement(`style`), bt(r), Rd(r, `style`, a), zf(r, n.precedence, e), t.instance = r;
            case `stylesheet`:
                a = Mf(n.href);
                var o = e.querySelector(Nf(a));
                if (o)
                    return t.state.loading |= 4, t.instance = o, bt(o), o;
                r = Pf(n), (a = gf.get(a)) && Bf(r, a), o = (e.ownerDocument || e).createElement(`link`), bt(o);
                var s = o;
                return s._p = new Promise(function (e, t) { s.onload = e, s.onerror = t; }), Rd(o, `link`, r), t.state.loading |= 4, zf(o, n.precedence, e), t.instance = o;
            case `script`: return o = If(n.src), (a = e.querySelector(Lf(o))) ? (t.instance = a, bt(a), a) : (r = n, (a = gf.get(o)) && (r = h({}, n), Vf(r, a)), e = e.ownerDocument || e, a = e.createElement(`script`), bt(a), Rd(a, `link`, r), e.head.appendChild(a), t.instance = a);
            case `void`: return null;
            default: throw Error(i(443, t.type));
        }
    else
        t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, zf(r, n.precedence, e)); return t.instance; }
    function zf(e, t, n) { for (var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
        var s = r[o];
        if (s.dataset.precedence === t)
            a = s;
        else if (a !== i)
            break;
    } a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild)); }
    function Bf(e, t) { e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title; }
    function Vf(e, t) { e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity; }
    var Hf = null;
    function Uf(e, t, n) { if (Hf === null) {
        var r = new Map, i = Hf = new Map;
        i.set(n, r);
    }
    else
        i = Hf, r = i.get(n), r || (r = new Map, i.set(n, r)); if (r.has(e))
        return r; for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
        var a = n[i];
        if (!(a[mt] || a[st] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
            var o = a.getAttribute(t) || ``;
            o = e + o;
            var s = r.get(o);
            s ? s.push(a) : r.set(o, [a]);
        }
    } return r; }
    function Q(e, t, n) { e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null); }
    function Wf(e, t, n) { if (n === 1 || t.itemProp != null)
        return !1; switch (e) {
        case `meta`:
        case `title`: return !0;
        case `style`:
            if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``)
                break;
            return !0;
        case `link`:
            if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError)
                break;
            switch (t.rel) {
                case `stylesheet`: return e = t.disabled, typeof t.precedence == `string` && e == null;
                default: return !0;
            }
        case `script`: if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`)
            return !0;
    } return !1; }
    function Gf(e) { return !(e.type === `stylesheet` && !(e.state.loading & 3)); }
    function Kf(e, t, n, r) { if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
        if (n.instance === null) {
            var i = Mf(r.href), a = t.querySelector(Nf(i));
            if (a) {
                t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = Yf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, bt(a);
                return;
            }
            a = t.ownerDocument || t, r = Pf(r), (i = gf.get(i)) && Bf(r, i), a = a.createElement(`link`), bt(a);
            var o = a;
            o._p = new Promise(function (e, t) { o.onload = e, o.onerror = t; }), Rd(a, `link`, r), n.instance = a;
        }
        e.stylesheets === null && (e.stylesheets = new Map), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Yf.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n));
    } }
    var qf = 0;
    function Jf(e, t) { return e.stylesheets && e.count === 0 && Zf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function (n) { var r = setTimeout(function () { if (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
    } }, 6e4 + t); 0 < e.imgBytes && qf === 0 && (qf = 62500 * Vd()); var i = setTimeout(function () { if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend)) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
    } }, (e.imgBytes > qf ? 50 : 800) + t); return e.unsuspend = n, function () { e.unsuspend = null, clearTimeout(r), clearTimeout(i); }; } : null; }
    function Yf() { if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets)
            Zf(this, this.stylesheets);
        else if (this.unsuspend) {
            var e = this.unsuspend;
            this.unsuspend = null, e();
        }
    } }
    var Xf = null;
    function Zf(e, t) { e.stylesheets = null, e.unsuspend !== null && (e.count++, Xf = new Map, t.forEach(Qf, e), Xf = null, Yf.call(e)); }
    function Qf(e, t) { if (!(t.state.loading & 4)) {
        var n = Xf.get(e);
        if (n)
            var r = n.get(null);
        else {
            n = new Map, Xf.set(e, n);
            for (var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++) {
                var o = i[a];
                (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o);
            }
            r && n.set(null, r);
        }
        i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Yf.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    } }
    var $f = { $$typeof: C, Provider: null, Consumer: null, _currentValue: re, _currentValue2: re, _threadCount: 0 };
    function ep(e, t, n, r, i, a, o, s, c) { this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Xe(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xe(0), this.hiddenUpdates = Xe(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map; }
    function tp(e, t, n, r, i, a, o, s, c, l, u, d) { return e = new ep(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = oi(3, null, null, t), e.current = a, a.stateNode = e, t = oa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = { element: r, isDehydrated: n, cache: t }, za(a), e; }
    function np(e) { return e ? (e = ii, e) : ii; }
    function rp(e, t, n, r, i, a) { i = np(i), r.context === null ? r.context = i : r.pendingContext = i, r = Va(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Ha(e, r, t), n !== null && (vu(n, e, t), Ua(n, e, t)); }
    function ip(e, t) { if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
    } }
    function ap(e, t) { ip(e, t), (e = e.alternate) && ip(e, t); }
    function op(e) { if (e.tag === 13 || e.tag === 31) {
        var t = ti(e, 67108864);
        t !== null && vu(t, e, 67108864), ap(e, 67108864);
    } }
    function sp(e) { if (e.tag === 13 || e.tag === 31) {
        var t = gu();
        t = nt(t);
        var n = ti(e, t);
        n !== null && vu(n, e, t), ap(e, t);
    } }
    var cp = !0;
    function lp(e, t, n, r) { var i = N.T; N.T = null; var a = P.p; try {
        P.p = 2, dp(e, t, n, r);
    }
    finally {
        P.p = a, N.T = i;
    } }
    function up(e, t, n, r) { var i = N.T; N.T = null; var a = P.p; try {
        P.p = 8, dp(e, t, n, r);
    }
    finally {
        P.p = a, N.T = i;
    } }
    function dp(e, t, n, r) { if (cp) {
        var i = fp(r);
        if (i === null)
            Od(e, t, r, pp, n), Cp(e, r);
        else if (Tp(i, e, t, n, r))
            r.stopPropagation();
        else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
            for (; i !== null;) {
                var a = _t(i);
                if (a !== null)
                    switch (a.tag) {
                        case 3:
                            if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
                                var o = Ge(a.pendingLanes);
                                if (o !== 0) {
                                    var s = a;
                                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                                        var c = 1 << 31 - Re(o);
                                        s.entanglements[1] |= c, o &= ~c;
                                    }
                                    sd(a), !(Bl & 6) && (iu = Ee() + 500, cd(0, !1));
                                }
                            }
                            break;
                        case 31:
                        case 13: s = ti(a, 2), s !== null && vu(s, a, 2), Cu(), ap(a, 2);
                    }
                if (a = fp(r), a === null && Od(e, t, r, pp, n), a === i)
                    break;
                i = a;
            }
            i !== null && r.stopPropagation();
        }
        else
            Od(e, t, r, null, n);
    } }
    function fp(e) { return e = nn(e), mp(e); }
    var pp = null;
    function mp(e) { if (pp = null, e = gt(e), e !== null) {
        var t = o(e);
        if (t === null)
            e = null;
        else {
            var n = t.tag;
            if (n === 13) {
                if (e = s(t), e !== null)
                    return e;
                e = null;
            }
            else if (n === 31) {
                if (e = c(t), e !== null)
                    return e;
                e = null;
            }
            else if (n === 3) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                    return t.tag === 3 ? t.stateNode.containerInfo : null;
                e = null;
            }
            else
                t !== e && (e = null);
        }
    } return pp = e, null; }
    function hp(e) { switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`: return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`: return 8;
        case `message`: switch (De()) {
            case Oe: return 2;
            case ke: return 8;
            case Ae:
            case je: return 32;
            case Me: return 268435456;
            default: return 32;
        }
        default: return 32;
    } }
    var gp = !1, _p = null, vp = null, $ = null, yp = new Map, bp = new Map, xp = [], Sp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
    function Cp(e, t) { switch (e) {
        case `focusin`:
        case `focusout`:
            _p = null;
            break;
        case `dragenter`:
        case `dragleave`:
            vp = null;
            break;
        case `mouseover`:
        case `mouseout`:
            $ = null;
            break;
        case `pointerover`:
        case `pointerout`:
            yp.delete(t.pointerId);
            break;
        case `gotpointercapture`:
        case `lostpointercapture`: bp.delete(t.pointerId);
    } }
    function wp(e, t, n, r, i, a) { return e === null || e.nativeEvent !== a ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: a, targetContainers: [i] }, t !== null && (t = _t(t), t !== null && op(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e); }
    function Tp(e, t, n, r, i) { switch (t) {
        case `focusin`: return _p = wp(_p, e, t, n, r, i), !0;
        case `dragenter`: return vp = wp(vp, e, t, n, r, i), !0;
        case `mouseover`: return $ = wp($, e, t, n, r, i), !0;
        case `pointerover`:
            var a = i.pointerId;
            return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
        case `gotpointercapture`: return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
    } return !1; }
    function Ep(e) { var t = gt(e.target); if (t !== null) {
        var n = o(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = s(n), t !== null) {
                    e.blockedOn = t, at(e.priority, function () { sp(n); });
                    return;
                }
            }
            else if (t === 31) {
                if (t = c(n), t !== null) {
                    e.blockedOn = t, at(e.priority, function () { sp(n); });
                    return;
                }
            }
            else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return;
            }
        }
    } e.blockedOn = null; }
    function Dp(e) { if (e.blockedOn !== null)
        return !1; for (var t = e.targetContainers; 0 < t.length;) {
        var n = fp(e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            tn = r, n.target.dispatchEvent(r), tn = null;
        }
        else
            return t = _t(n), t !== null && op(t), e.blockedOn = n, !1;
        t.shift();
    } return !0; }
    function Op(e, t, n) { Dp(e) && n.delete(t); }
    function kp() { gp = !1, _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), $ !== null && Dp($) && ($ = null), yp.forEach(Op), bp.forEach(Op); }
    function Ap(e, n) { e.blockedOn === n && (e.blockedOn = null, gp || (gp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp))); }
    var jp = null;
    function Mp(e) { jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function () { jp === e && (jp = null); for (var t = 0; t < e.length; t += 3) {
        var n = e[t], r = e[t + 1], i = e[t + 2];
        if (typeof r != `function`) {
            if (mp(r || n) === null)
                continue;
            break;
        }
        var a = _t(n);
        a !== null && (e.splice(t, 3), t -= 3, Ts(a, { pending: !0, data: i, method: n.method, action: r }, r, i));
    } })); }
    function Np(e) { function t(t) { return Ap(t, e); } _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), $ !== null && Ap($, e), yp.forEach(t), bp.forEach(t); for (var n = 0; n < xp.length; n++) {
        var r = xp[n];
        r.blockedOn === e && (r.blockedOn = null);
    } for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);)
        Ep(n), n.blockedOn === null && xp.shift(); if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
        for (r = 0; r < n.length; r += 3) {
            var i = n[r], a = n[r + 1], o = i[ct] || null;
            if (typeof a == `function`)
                o || Mp(n);
            else if (o) {
                var s = null;
                if (a && a.hasAttribute(`formAction`)) {
                    if (i = a, o = a[ct] || null)
                        s = o.formAction;
                    else if (mp(i) !== null)
                        continue;
                }
                else
                    s = o.action;
                typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
            }
        } }
    function Pp() { function e(e) { e.canIntercept && e.info === `react-transition` && e.intercept({ handler: function () { return new Promise(function (e) { return i = e; }); }, focusReset: `manual`, scroll: `manual` }); } function t() { i !== null && (i(), i = null), r || setTimeout(n, 20); } function n() { if (!r && !navigation.transition) {
        var e = navigation.currentEntry;
        e && e.url != null && navigation.navigate(e.url, { state: e.getState(), info: `react-transition`, history: `replace` });
    } } if (typeof navigation == `object`) {
        var r = !1, i = null;
        return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100), function () { r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null); };
    } }
    function Fp(e) { this._internalRoot = e; }
    Ip.prototype.render = Fp.prototype.render = function (e) { var t = this._internalRoot; if (t === null)
        throw Error(i(409)); var n = t.current; rp(n, gu(), e, t, null, null); }, Ip.prototype.unmount = Fp.prototype.unmount = function () { var e = this._internalRoot; if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        rp(e.current, 2, null, e, null, null), Cu(), t[lt] = null;
    } };
    function Ip(e) { this._internalRoot = e; }
    Ip.prototype.unstable_scheduleHydration = function (e) { if (e) {
        var t = it();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++)
            ;
        xp.splice(n, 0, e), n === 0 && Ep(e);
    } };
    var Lp = n.version;
    if (Lp !== `19.2.8`)
        throw Error(i(527, Lp, `19.2.8`));
    P.findDOMNode = function (e) { var t = e._reactInternals; if (t === void 0)
        throw typeof e.render == `function` ? Error(i(188)) : (e = Object.keys(e).join(`,`), Error(i(268, e))); return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e; };
    var Rp = { bundleType: 0, version: `19.2.8`, rendererPackageName: `react-dom`, currentDispatcherRef: N, reconcilerVersion: `19.2.8` };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
        var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!zp.isDisabled && zp.supportsFiber)
            try {
                Fe = zp.inject(Rp), Ie = zp;
            }
            catch { }
    }
    e.createRoot = function (e, t) { if (!a(e))
        throw Error(i(299)); var n = !1, r = ``, o = Js, s = Ys, c = Xs; return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = tp(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[lt] = t.current, Ed(e), new Fp(t); };
})), g = o(((e, t) => { function n() { if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`))
    try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
    }
    catch (e) {
        console.error(e);
    } } n(), t.exports = h(); })), _ = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim(), v = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(), y = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), b = e => { let t = y(e); return t.charAt(0).toUpperCase() + t.slice(1); }, x = { xmlns: `http://www.w3.org/2000/svg`, width: 24, height: 24, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: 2, strokeLinecap: `round`, strokeLinejoin: `round` }, S = e => { for (let t in e)
    if (t.startsWith(`aria-`) || t === `role` || t === `title`)
        return !0; return !1; }, C = c(u(), 1), w = (0, C.createContext)({}), T = () => (0, C.useContext)(w), E = (0, C.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = ``, children: a, iconNode: o, ...s }, c) => { let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: f = `currentColor`, className: p = `` } = T() ?? {}, m = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u; return (0, C.createElement)(`svg`, { ref: c, ...x, width: t ?? l ?? x.width, height: t ?? l ?? x.height, stroke: e ?? f, strokeWidth: m, className: _(`lucide`, p, i), ...!a && !S(s) && { "aria-hidden": `true` }, ...s }, [...o.map(([e, t]) => (0, C.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]); }), D = (e, t) => { let n = (0, C.forwardRef)(({ className: n, ...r }, i) => (0, C.createElement)(E, { ref: i, iconNode: t, className: _(`lucide-${v(b(e))}`, `lucide-${e}`, n), ...r })); return n.displayName = b(e), n; }, O = D(`arrow-left`, [[`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }], [`path`, { d: `M19 12H5`, key: `x3x0zl` }]]), k = D(`arrow-right`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }], [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }]]), A = D(`bot`, [[`path`, { d: `M12 8V4H8`, key: `hb8ula` }], [`rect`, { width: `16`, height: `12`, x: `4`, y: `8`, rx: `2`, key: `enze0r` }], [`path`, { d: `M2 14h2`, key: `vft8re` }], [`path`, { d: `M20 14h2`, key: `4cs60a` }], [`path`, { d: `M15 13v2`, key: `1xurst` }], [`path`, { d: `M9 13v2`, key: `rq6x2g` }]]), ee = D(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]), j = D(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]), te = D(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]), ne = D(`chevron-up`, [[`path`, { d: `m18 15-6-6-6 6`, key: `153udz` }]]), M = D(`circle-check`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }]]), N = D(`circle-x`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `m15 9-6 6`, key: `1uzhvr` }], [`path`, { d: `m9 9 6 6`, key: `z0biqf` }]]), P = D(`clock`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }]]), re = D(`copy`, [[`rect`, { width: `14`, height: `14`, x: `8`, y: `8`, rx: `2`, ry: `2`, key: `17jyea` }], [`path`, { d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`, key: `zix9uf` }]]), ie = D(`cpu`, [[`path`, { d: `M12 20v2`, key: `1lh1kg` }], [`path`, { d: `M12 2v2`, key: `tus03m` }], [`path`, { d: `M17 20v2`, key: `1rnc9c` }], [`path`, { d: `M17 2v2`, key: `11trls` }], [`path`, { d: `M2 12h2`, key: `1t8f8n` }], [`path`, { d: `M2 17h2`, key: `7oei6x` }], [`path`, { d: `M2 7h2`, key: `asdhe0` }], [`path`, { d: `M20 12h2`, key: `1q8mjw` }], [`path`, { d: `M20 17h2`, key: `1fpfkl` }], [`path`, { d: `M20 7h2`, key: `1o8tra` }], [`path`, { d: `M7 20v2`, key: `4gnj0m` }], [`path`, { d: `M7 2v2`, key: `1i4yhu` }], [`rect`, { x: `4`, y: `4`, width: `16`, height: `16`, rx: `2`, key: `1vbyd7` }], [`rect`, { x: `8`, y: `8`, width: `8`, height: `8`, rx: `1`, key: `z9xiuo` }]]), ae = D(`download`, [[`path`, { d: `M12 15V3`, key: `m9g1x1` }], [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }], [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }]]), F = D(`external-link`, [[`path`, { d: `M15 3h6v6`, key: `1q9fwt` }], [`path`, { d: `M10 14 21 3`, key: `gplh6r` }], [`path`, { d: `M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`, key: `a6xqqp` }]]), I = D(`file-code-corner`, [[`path`, { d: `M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35`, key: `1wthlu` }], [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }], [`path`, { d: `m5 16-3 3 3 3`, key: `331omg` }], [`path`, { d: `m9 22 3-3-3-3`, key: `lsp7cz` }]]), L = D(`info`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`path`, { d: `M12 16v-4`, key: `1dtifu` }], [`path`, { d: `M12 8h.01`, key: `e9boi3` }]]), oe = D(`layers`, [[`path`, { d: `M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`, key: `zw3jo` }], [`path`, { d: `M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`, key: `1wduqc` }], [`path`, { d: `M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`, key: `kqbvx6` }]]), se = D(`loader-circle`, [[`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }]]), ce = D(`lock`, [[`rect`, { width: `18`, height: `11`, x: `3`, y: `11`, rx: `2`, ry: `2`, key: `1w4ew1` }], [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }]]), le = D(`menu`, [[`path`, { d: `M4 5h16`, key: `1tepv9` }], [`path`, { d: `M4 12h16`, key: `1lakjw` }], [`path`, { d: `M4 19h16`, key: `1djgab` }]]), ue = D(`octagon-x`, [[`path`, { d: `m15 9-6 6`, key: `1uzhvr` }], [`path`, { d: `M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z`, key: `2d38gg` }], [`path`, { d: `m9 9 6 6`, key: `z0biqf` }]]), de = D(`play`, [[`path`, { d: `M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`, key: `10ikf1` }]]), fe = D(`rotate-ccw`, [[`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }], [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }]]), pe = D(`share-2`, [[`circle`, { cx: `18`, cy: `5`, r: `3`, key: `gq8acd` }], [`circle`, { cx: `6`, cy: `12`, r: `3`, key: `w7nqdw` }], [`circle`, { cx: `18`, cy: `19`, r: `3`, key: `1xt0gg` }], [`line`, { x1: `8.59`, x2: `15.42`, y1: `13.51`, y2: `17.49`, key: `47mynk` }], [`line`, { x1: `15.41`, x2: `8.59`, y1: `6.51`, y2: `10.49`, key: `1n3mei` }]]), me = D(`shield`, [[`path`, { d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`, key: `oel41y` }]]), he = D(`sparkles`, [[`path`, { d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`, key: `1s2grr` }], [`path`, { d: `M20 2v4`, key: `1rf3ol` }], [`path`, { d: `M22 4h-4`, key: `gwowj6` }], [`circle`, { cx: `4`, cy: `20`, r: `2`, key: `6kqj1y` }]]), ge = D(`square`, [[`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2`, key: `afitv7` }]]), _e = D(`terminal`, [[`path`, { d: `M12 19h8`, key: `baeox8` }], [`path`, { d: `m4 17 6-6-6-6`, key: `1yngyt` }]]), ve = D(`triangle-alert`, [[`path`, { d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`, key: `wmoenq` }], [`path`, { d: `M12 9v4`, key: `juzpu7` }], [`path`, { d: `M12 17h.01`, key: `p32p05` }]]), ye = D(`x`, [[`path`, { d: `M18 6 6 18`, key: `1bl5f8` }], [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]]), be = D(`zap`, [[`path`, { d: `M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`, key: `1v7up4` }]]), xe = g(), Se = c(m(), 1);
function Ce(e) { if (!e || typeof document > `u`)
    return; let t = document.head || document.getElementsByTagName(`head`)[0], n = document.createElement(`style`); n.type = `text/css`, t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e)); }
var we = e => { switch (e) {
    case `success`: return De;
    case `info`: return ke;
    case `warning`: return Oe;
    case `error`: return Ae;
    default: return null;
} }, Te = Array(12).fill(0), Ee = ({ visible: e, className: t }) => C.createElement(`div`, { className: [`sonner-loading-wrapper`, t].filter(Boolean).join(` `), "data-visible": e }, C.createElement(`div`, { className: `sonner-spinner` }, Te.map((e, t) => C.createElement(`div`, { className: `sonner-loading-bar`, key: `spinner-bar-${t}` })))), De = C.createElement(`svg`, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 20 20`, fill: `currentColor`, height: `20`, width: `20`, "aria-hidden": `true` }, C.createElement(`path`, { fillRule: `evenodd`, d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`, clipRule: `evenodd` })), Oe = C.createElement(`svg`, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 24 24`, fill: `currentColor`, height: `20`, width: `20`, "aria-hidden": `true` }, C.createElement(`path`, { fillRule: `evenodd`, d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`, clipRule: `evenodd` })), ke = C.createElement(`svg`, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 20 20`, fill: `currentColor`, height: `20`, width: `20`, "aria-hidden": `true` }, C.createElement(`path`, { fillRule: `evenodd`, d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`, clipRule: `evenodd` })), Ae = C.createElement(`svg`, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 20 20`, fill: `currentColor`, height: `20`, width: `20`, "aria-hidden": `true` }, C.createElement(`path`, { fillRule: `evenodd`, d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`, clipRule: `evenodd` })), je = C.createElement(`svg`, { xmlns: `http://www.w3.org/2000/svg`, width: `12`, height: `12`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.5`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true` }, C.createElement(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }), C.createElement(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` })), Me = () => { let [e, t] = C.useState(document.hidden); return C.useEffect(() => { let e = () => { t(document.hidden); }; return document.addEventListener(`visibilitychange`, e), () => document.removeEventListener(`visibilitychange`, e); }, []), e; }, Ne = 1, Pe = 100, Fe = e => typeof e?.id == `number` || e?.id?.length > 0 ? e.id : Ne++, Ie = new class {
    constructor() { this.subscribe = e => (this.subscribers.push(e), this.getActiveToasts().forEach(t => e(t)), () => { let t = this.subscribers.indexOf(e); this.subscribers.splice(t, 1); }), this.publish = e => { this.subscribers.forEach(t => t(e)); }, this.addToast = e => { this.publish(e), this.toasts = [...this.toasts, e], this.trimHistory(); }, this.trimHistory = () => { let e = this.toasts.length - Pe; e <= 0 || (this.toasts = this.toasts.filter(t => e > 0 && this.dismissedToasts.has(t.id) ? (this.dismissedToasts.delete(t.id), e--, !1) : !0)); }, this.create = e => { let { message: t, ...n } = e, r = Fe(e), i = this.pendingDismissals.get(r); i !== void 0 && (cancelAnimationFrame(i), this.pendingDismissals.delete(r), this.dismissedToasts.delete(r)); let a = this.dismissedToasts.has(r), o = e.dismissible === void 0 || e.dismissible; return a && (this.dismissedToasts.delete(r), this.toasts = this.toasts.filter(e => e.id !== r)), !a && this.toasts.find(e => e.id === r) ? this.toasts = this.toasts.map(n => n.id === r ? (this.publish({ ...n, ...e, id: r, title: t }), { ...n, ...e, id: r, dismissible: o, title: t }) : n) : this.addToast({ title: t, ...n, dismissible: o, id: r }), r; }, this.dismiss = e => { if (e == null)
        return this.getActiveToasts().forEach(e => { this.dismissedToasts.add(e.id), this.subscribers.forEach(t => t({ id: e.id, dismiss: !0 })); }), e; this.dismissedToasts.add(e); let t = this.pendingDismissals.get(e); return t !== void 0 && cancelAnimationFrame(t), this.pendingDismissals.set(e, requestAnimationFrame(() => { this.pendingDismissals.delete(e), this.subscribers.forEach(t => t({ id: e, dismiss: !0 })); })), e; }, this.message = (e, t) => this.create({ ...t, message: e, type: void 0 }), this.error = (e, t) => this.create({ ...t, message: e, type: `error` }), this.success = (e, t) => this.create({ ...t, type: `success`, message: e }), this.info = (e, t) => this.create({ ...t, type: `info`, message: e }), this.warning = (e, t) => this.create({ ...t, type: `warning`, message: e }), this.loading = (e, t) => this.create({ ...t, type: `loading`, message: e }), this.promise = (e, t) => { if (!t)
        return; let n; t.loading !== void 0 && (n = this.create({ ...t, promise: e, type: `loading`, message: t.loading, description: typeof t.description == `function` ? void 0 : t.description })); let r = Promise.resolve(e instanceof Function ? e() : e), i = n !== void 0, a, o = r.then(async (e) => { if (a = [`resolve`, e], C.isValidElement(e))
        i = !1, this.create({ id: n, type: `default`, message: e });
    else if (Re(e) && !e.ok) {
        i = !1;
        let r = typeof t.error == `function` ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == `function` ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == `object` && !C.isValidElement(r) ? r : { message: r };
        this.create({ id: n, type: `error`, description: a, ...o });
    }
    else if (e instanceof Error) {
        i = !1;
        let r = typeof t.error == `function` ? await t.error(e) : t.error, a = typeof t.description == `function` ? await t.description(e) : t.description, o = typeof r == `object` && !C.isValidElement(r) ? r : { message: r };
        this.create({ id: n, type: `error`, description: a, ...o });
    }
    else if (t.success !== void 0) {
        i = !1;
        let r = typeof t.success == `function` ? await t.success(e) : t.success, a = typeof t.description == `function` ? await t.description(e) : t.description, o = typeof r == `object` && !C.isValidElement(r) ? r : { message: r };
        this.create({ id: n, type: `success`, description: a, ...o });
    } }).catch(async (e) => { if (a = [`reject`, e], t.error !== void 0) {
        i = !1;
        let r = typeof t.error == `function` ? await t.error(e) : t.error, a = typeof t.description == `function` ? await t.description(e) : t.description, o = typeof r == `object` && !C.isValidElement(r) ? r : { message: r };
        this.create({ id: n, type: `error`, description: a, ...o });
    } }).finally(() => { i && (this.dismiss(n), n = void 0), t.finally == null || t.finally.call(t); }), s = () => new Promise((e, t) => o.then(() => a[0] === `reject` ? t(a[1]) : e(a[1])).catch(t)); return typeof n != `string` && typeof n != `number` ? { unwrap: s } : Object.assign(n, { unwrap: s }); }, this.custom = (e, t) => { let n = Fe(t); return this.create({ ...t, jsx: e(n), id: n, type: void 0 }), n; }, this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set, this.pendingDismissals = new Map; }
}, Le = (e, t) => Ie.message(e, t), Re = e => e && typeof e == `object` && `ok` in e && typeof e.ok == `boolean` && `status` in e && typeof e.status == `number`, ze = Object.assign(Le, { success: Ie.success, info: Ie.info, warning: Ie.warning, error: Ie.error, custom: Ie.custom, message: Ie.message, promise: Ie.promise, dismiss: Ie.dismiss, loading: Ie.loading }, { getHistory: () => Ie.toasts, getToasts: () => Ie.getActiveToasts() });
Ce(`[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`);
function Be(e) { return e.label !== void 0; }
var Ve = 3, He = `24px`, Ue = `16px`, We = 4e3, Ge = 356, Ke = 14, qe = 45, Je = 200;
function Ye(...e) { return e.filter(Boolean).join(` `); }
function Xe(e) { let [t, n] = e.split(`-`), r = []; return t && r.push(t), n && r.push(n), r; }
var Ze = e => { let { invert: t, toast: n, unstyled: r, interacting: i, setHeights: a, visibleToasts: o, heights: s, index: c, toasts: l, expanded: u, removeToast: d, defaultRichColors: f, closeButton: p, style: m, cancelButtonStyle: h, actionButtonStyle: g, className: _ = ``, descriptionClassName: v = ``, duration: y, position: b, gap: x, expandByDefault: S, classNames: w, icons: T, closeButtonAriaLabel: E = `Close toast` } = e, [D, O] = C.useState(null), [k, A] = C.useState(null), [ee, j] = C.useState(!1), [te, ne] = C.useState(!1), [M, N] = C.useState(!1), [P, re] = C.useState(!1), [ie, ae] = C.useState(!1), [F, I] = C.useState(0), [L, oe] = C.useState(0), se = C.useRef(n.duration || y || We), ce = C.useRef(null), le = C.useRef(null), ue = c === 0, de = c + 1 <= o, fe = n.type, pe = fe ?? `default`, me = n.dismissible !== !1, he = n.className || ``, ge = n.descriptionClassName || ``, _e = C.useMemo(() => s.findIndex(e => e.toastId === n.id) || 0, [s, n.id]), ve = C.useMemo(() => n.closeButton ?? p, [n.closeButton, p]), ye = C.useMemo(() => n.duration || y || We, [n.duration, y]), be = C.useRef(0), xe = C.useRef(0), Se = C.useRef(0), Ce = C.useRef(null), [Te, De] = b.split(`-`), Oe = C.useMemo(() => s.reduce((e, t, n) => n >= _e ? e : e + t.height, 0), [s, _e]), ke = Me(), Ae = C.useMemo(() => e.swipeDirections ?? Xe(b), [e.swipeDirections, b]), Ne = n.invert || t, Pe = fe === `loading`; xe.current = C.useMemo(() => _e * x + Oe, [_e, Oe]), C.useEffect(() => { se.current = ye; }, [ye]), C.useEffect(() => { j(!0); }, []), C.useEffect(() => { let e = le.current; if (e) {
    let t = e.getBoundingClientRect().height;
    return oe(t), a(e => [{ toastId: n.id, height: t, position: n.position }, ...e]), () => a(e => e.filter(e => e.toastId !== n.id));
} }, [a, n.id]), C.useLayoutEffect(() => { if (!ee)
    return; let e = le.current, t = e.style.height; e.style.height = `auto`; let r = e.getBoundingClientRect().height; e.style.height = t, oe(r), a(e => e.find(e => e.toastId === n.id) ? e.map(e => e.toastId === n.id ? { ...e, height: r } : e) : [{ toastId: n.id, height: r, position: n.position }, ...e]); }, [ee, n.title, n.description, a, n.id, n.jsx, n.action, n.cancel]); let Fe = C.useCallback(() => { ne(!0), I(xe.current), a(e => e.filter(e => e.toastId !== n.id)), setTimeout(() => { d(n); }, Je); }, [n, d, a, xe]); C.useEffect(() => { if (n.promise && fe === `loading` || n.duration === 1 / 0 || n.type === `loading`)
    return; let e; return u || i || ke ? (() => { if (Se.current < be.current) {
    let e = new Date().getTime() - be.current;
    se.current -= e;
} Se.current = new Date().getTime(); })() : se.current !== 1 / 0 && (be.current = new Date().getTime(), e = setTimeout(() => { n.onAutoClose == null || n.onAutoClose.call(n, n), Fe(); }, se.current)), () => clearTimeout(e); }, [u, i, n, fe, ke, Fe]), C.useEffect(() => { n.delete && (Fe(), n.onDismiss == null || n.onDismiss.call(n, n)); }, [Fe, n.delete]); function Ie() { return T?.loading ? C.createElement(`div`, { className: Ye(w?.loader, n?.classNames?.loader, `sonner-loader`), "data-visible": fe === `loading` }, T.loading) : C.createElement(Ee, { className: Ye(w?.loader, n?.classNames?.loader), visible: fe === `loading` }); } let Le = n.icon || T?.[fe] || we(fe); return C.createElement(`li`, { tabIndex: 0, ref: le, className: Ye(_, he, w?.toast, n?.classNames?.toast, w?.[pe], n?.classNames?.[pe]), "data-sonner-toast": ``, "data-rich-colors": n.richColors ?? f, "data-styled": !(n.jsx || n.unstyled || r), "data-mounted": ee, "data-promise": !!n.promise, "data-swiped": ie, "data-removed": te, "data-visible": de, "data-y-position": Te, "data-x-position": De, "data-index": c, "data-front": ue, "data-swiping": M, "data-dismissible": me, "data-type": fe, "data-invert": Ne, "data-swipe-out": P, "data-swipe-direction": k, "data-expanded": !!(u || S && ee), "data-testid": n.testId, style: { "--index": c, "--toasts-before": c, "--z-index": l.length - c, "--offset": `${te ? F : xe.current}px`, "--initial-height": S ? `auto` : `${L}px`, ...m, ...n.style }, onDragEnd: () => { N(!1), O(null), Ce.current = null; }, onPointerDown: e => { e.button !== 2 && (Pe || !me || (ce.current = new Date, I(xe.current), e.target.setPointerCapture(e.pointerId), e.target.tagName !== `BUTTON` && (N(!0), Ce.current = { x: e.clientX, y: e.clientY }))); }, onPointerUp: () => { if (P || !me)
        return; Ce.current = null; let e = Number(le.current?.style.getPropertyValue(`--swipe-amount-x`).replace(`px`, ``) || 0), t = Number(le.current?.style.getPropertyValue(`--swipe-amount-y`).replace(`px`, ``) || 0), r = new Date().getTime() - ce.current?.getTime(), i = D === `x` ? e : t, a = Math.abs(i) / r; if ((D === `x` ? Ae.includes(e > 0 ? `right` : `left`) : Ae.includes(t > 0 ? `bottom` : `top`)) && (Math.abs(i) >= qe || a > .11)) {
        I(xe.current), n.onDismiss == null || n.onDismiss.call(n, n), A(D === `x` ? e > 0 ? `right` : `left` : t > 0 ? `down` : `up`), Fe(), re(!0);
        return;
    } var o, s; (o = le.current) == null || o.style.setProperty(`--swipe-amount-x`, `0px`), (s = le.current) == null || s.style.setProperty(`--swipe-amount-y`, `0px`), ae(!1), N(!1), O(null); }, onPointerMove: e => { var t, n; if (!Ce.current || !me || window.getSelection()?.toString().length > 0)
        return; let r = e.clientY - Ce.current.y, i = e.clientX - Ce.current.x; !D && (Math.abs(i) > 1 || Math.abs(r) > 1) && O(Math.abs(i) > Math.abs(r) ? `x` : `y`); let a = { x: 0, y: 0 }, o = e => 1 / (1.5 + Math.abs(e) / 20); if (D === `y`) {
        if (Ae.includes(`top`) || Ae.includes(`bottom`)) {
            if (Ae.includes(`top`) && r < 0 || Ae.includes(`bottom`) && r > 0)
                a.y = r;
            else {
                let e = r * o(r);
                a.y = Math.abs(e) < Math.abs(r) ? e : r;
            }
        }
    }
    else if (D === `x` && (Ae.includes(`left`) || Ae.includes(`right`))) {
        if (Ae.includes(`left`) && i < 0 || Ae.includes(`right`) && i > 0)
            a.x = i;
        else {
            let e = i * o(i);
            a.x = Math.abs(e) < Math.abs(i) ? e : i;
        }
    } (Math.abs(a.x) > 0 || Math.abs(a.y) > 0) && ae(!0), (t = le.current) == null || t.style.setProperty(`--swipe-amount-x`, `${a.x}px`), (n = le.current) == null || n.style.setProperty(`--swipe-amount-y`, `${a.y}px`); } }, ve && !n.jsx && fe !== `loading` ? C.createElement(`button`, { "aria-label": E, "data-disabled": Pe, "data-close-button": !0, onClick: Pe || !me ? () => { } : () => { Fe(), n.onDismiss == null || n.onDismiss.call(n, n); }, className: Ye(w?.closeButton, n?.classNames?.closeButton) }, T?.close ?? je) : null, (fe || n.icon || n.promise) && n.icon !== null && (T?.[fe] !== null || n.icon) ? C.createElement(`div`, { "data-icon": ``, className: Ye(w?.icon, n?.classNames?.icon) }, fe === `loading` ? n.icon || Ie() : n.promise ? Ie() : null, fe === `loading` ? null : Le) : null, C.createElement(`div`, { "data-content": ``, className: Ye(w?.content, n?.classNames?.content) }, C.createElement(`div`, { "data-title": ``, className: Ye(w?.title, n?.classNames?.title) }, n.jsx ? n.jsx : typeof n.title == `function` ? n.title() : n.title), n.description ? C.createElement(`div`, { "data-description": ``, className: Ye(v, ge, w?.description, n?.classNames?.description) }, typeof n.description == `function` ? n.description() : n.description) : null), C.isValidElement(n.cancel) ? n.cancel : n.cancel && Be(n.cancel) ? C.createElement(`button`, { "data-button": !0, "data-cancel": !0, style: n.cancelButtonStyle || h, onClick: e => { Be(n.cancel) && me && (n.cancel.onClick == null || n.cancel.onClick.call(n.cancel, e), Fe()); }, className: Ye(w?.cancelButton, n?.classNames?.cancelButton) }, n.cancel.label) : null, C.isValidElement(n.action) ? n.action : n.action && Be(n.action) ? C.createElement(`button`, { "data-button": !0, "data-action": !0, style: n.actionButtonStyle || g, onClick: e => { Be(n.action) && (n.action.onClick == null || n.action.onClick.call(n.action, e), !e.defaultPrevented && Fe()); }, className: Ye(w?.actionButton, n?.classNames?.actionButton) }, n.action.label) : null); };
function Qe() { if (typeof window > `u` || typeof document > `u`)
    return `ltr`; let e = document.documentElement.getAttribute(`dir`); return e === `auto` || !e ? window.getComputedStyle(document.documentElement).direction : e; }
function $e(e, t) { let n = {}; return [e, t].forEach((e, t) => { let r = t === 1, i = r ? `--mobile-offset` : `--offset`, a = r ? Ue : He; function o(e) { [`top`, `right`, `bottom`, `left`].forEach(t => { n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e; }); } typeof e == `number` || typeof e == `string` ? o(e) : typeof e == `object` ? [`top`, `right`, `bottom`, `left`].forEach(t => { e[t] === void 0 ? n[`${i}-${t}`] = a : n[`${i}-${t}`] = typeof e[t] == `number` ? `${e[t]}px` : e[t]; }) : o(a); }), n; }
var et = C.forwardRef(function (e, t) { let { id: n, invert: r, position: i = `bottom-right`, hotkey: a = [`altKey`, `KeyT`], expand: o, closeButton: s, className: c, offset: l, mobileOffset: u, theme: d = `light`, richColors: f, duration: p, style: m, visibleToasts: h = Ve, toastOptions: g, dir: _ = Qe(), gap: v = Ke, icons: y, customAriaLabel: b, containerAriaLabel: x = `Notifications` } = e, [S, w] = C.useState([]), T = C.useMemo(() => n ? S.filter(e => e.toasterId === n) : S.filter(e => !e.toasterId), [S, n]), E = C.useMemo(() => Array.from(new Set([i].concat(T.filter(e => e.position).map(e => e.position)))), [T, i]), [D, O] = C.useState([]), [k, A] = C.useState(!1), [ee, j] = C.useState(!1), [te, ne] = C.useState(d === `system` ? typeof window < `u` && window.matchMedia && window.matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light` : d), M = C.useRef(null), N = a.join(`+`).replace(/Key/g, ``).replace(/Digit/g, ``), P = C.useRef(null), re = C.useRef(!1), ie = C.useCallback(e => { w(t => (t.find(t => t.id === e.id)?.delete || Ie.dismiss(e.id), t.filter(({ id: t }) => t !== e.id))); }, []); return C.useEffect(() => Ie.subscribe(e => { if (e.dismiss) {
    requestAnimationFrame(() => { w(t => t.map(t => t.id === e.id ? { ...t, delete: !0 } : t)); });
    return;
} setTimeout(() => { Se.flushSync(() => { w(t => { let n = t.findIndex(t => t.id === e.id); return n === -1 ? [e, ...t] : [...t.slice(0, n), { ...t[n], ...e }, ...t.slice(n + 1)]; }); }); }); }), []), C.useEffect(() => { if (d !== `system`) {
    ne(d);
    return;
} if (d === `system` && (window.matchMedia && window.matchMedia(`(prefers-color-scheme: dark)`).matches ? ne(`dark`) : ne(`light`)), typeof window > `u`)
    return; let e = window.matchMedia(`(prefers-color-scheme: dark)`); try {
    e.addEventListener(`change`, ({ matches: e }) => { ne(e ? `dark` : `light`); });
}
catch {
    e.addListener(({ matches: e }) => { try {
        ne(e ? `dark` : `light`);
    }
    catch (e) {
        console.error(e);
    } });
} }, [d]), C.useEffect(() => { S.length <= 1 && A(!1); }, [S]), C.useEffect(() => { let e = e => { if (a.length > 0 && a.every(t => e[t] || e.code === t)) {
    var t;
    A(!0), (t = M.current) == null || t.focus();
} e.code === `Escape` && (document.activeElement === M.current || M.current?.contains(document.activeElement)) && A(!1); }; return document.addEventListener(`keydown`, e), () => document.removeEventListener(`keydown`, e); }, [a]), C.useEffect(() => { if (M.current)
    return () => { P.current && (P.current.focus({ preventScroll: !0 }), P.current = null, re.current = !1); }; }, [M.current]), C.createElement(`section`, { ref: t, "aria-label": b ?? `${x} ${N}`, tabIndex: -1, "aria-live": `polite`, "aria-relevant": `additions text`, "aria-atomic": `false`, suppressHydrationWarning: !0, "data-react-aria-top-layer": !0 }, E.map((t, n) => { let [i, a] = t.split(`-`); return T.length ? C.createElement(`ol`, { key: t, dir: _ === `auto` ? Qe() : _, tabIndex: -1, ref: M, className: c, "data-sonner-toaster": !0, "data-sonner-theme": te, "data-y-position": i, "data-x-position": a, style: { "--front-toast-height": `${D[0]?.height || 0}px`, "--width": `${Ge}px`, "--gap": `${v}px`, ...m, ...$e(l, u) }, onBlur: e => { re.current && !e.currentTarget.contains(e.relatedTarget) && (re.current = !1, P.current &&= (P.current.focus({ preventScroll: !0 }), null)); }, onFocus: e => { e.target instanceof HTMLElement && e.target.dataset.dismissible === `false` || re.current || (re.current = !0, P.current = e.relatedTarget); }, onMouseEnter: () => A(!0), onMouseMove: () => A(!0), onMouseLeave: () => { ee || A(!1); }, onDragEnd: () => A(!1), onPointerDown: e => { e.target instanceof HTMLElement && e.target.dataset.dismissible === `false` || j(!0); }, onPointerUp: () => j(!1) }, T.filter(e => !e.position && n === 0 || e.position === t).map((n, i) => C.createElement(Ze, { key: n.id, icons: y, index: i, toast: n, defaultRichColors: f, duration: g?.duration ?? p, className: g?.className, descriptionClassName: g?.descriptionClassName, invert: r, visibleToasts: h, closeButton: g?.closeButton ?? s, interacting: ee, position: t, style: g?.style, unstyled: g?.unstyled, classNames: g?.classNames, cancelButtonStyle: g?.cancelButtonStyle, actionButtonStyle: g?.actionButtonStyle, closeButtonAriaLabel: g?.closeButtonAriaLabel, removeToast: ie, toasts: T.filter(e => e.position == n.position), heights: D.filter(e => e.position == n.position), setHeights: O, expandByDefault: o, gap: v, expanded: k, swipeDirections: e.swipeDirections }))) : null; })); }), tt = 1024, nt = 0, rt = class {
    constructor(e, t) { this.from = e, this.to = t; }
}, it = class {
    constructor(e = {}) { this.id = nt++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => { throw Error(`This node type doesn't define a deserialize function`); }), this.combine = e.combine || null; }
    add(e) { if (this.perNode)
        throw RangeError(`Can't add per-node props to node types`); return typeof e != `function` && (e = st.match(e)), t => { let n = e(t); return n === void 0 ? null : [this, n]; }; }
};
it.closedBy = new it({ deserialize: e => e.split(` `) }), it.openedBy = new it({ deserialize: e => e.split(` `) }), it.group = new it({ deserialize: e => e.split(` `) }), it.isolate = new it({ deserialize: e => { if (e && e != `rtl` && e != `ltr` && e != `auto`)
        throw RangeError(`Invalid value for isolate: ` + e); return e || `auto`; } }), it.contextHash = new it({ perNode: !0 }), it.lookAhead = new it({ perNode: !0 }), it.mounted = new it({ perNode: !0 });
var at = class {
    constructor(e, t, n, r = !1) { this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r; }
    static get(e) { return e && e.props && e.props[it.mounted.id]; }
}, ot = Object.create(null), st = class e {
    constructor(e, t, n, r = 0) { this.name = e, this.props = t, this.id = n, this.flags = r; }
    static define(t) { let n = t.props && t.props.length ? Object.create(null) : ot, r = !!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || ``, n, t.id, r); if (t.props) {
        for (let e of t.props)
            if (Array.isArray(e) || (e = e(i)), e) {
                if (e[0].perNode)
                    throw RangeError(`Can't store a per-node prop on a node type`);
                n[e[0].id] = e[1];
            }
    } return i; }
    prop(e) { return this.props[e.id]; }
    get isTop() { return (this.flags & 1) > 0; }
    get isSkipped() { return (this.flags & 2) > 0; }
    get isError() { return (this.flags & 4) > 0; }
    get isAnonymous() { return (this.flags & 8) > 0; }
    is(e) { if (typeof e == `string`) {
        if (this.name == e)
            return !0;
        let t = this.prop(it.group);
        return t ? t.indexOf(e) > -1 : !1;
    } return this.id == e; }
    static match(e) { let t = Object.create(null); for (let n in e)
        for (let r of n.split(` `))
            t[r] = e[n]; return e => { for (let n = e.prop(it.group), r = -1; r < (n ? n.length : 0); r++) {
        let i = t[r < 0 ? e.name : n[r]];
        if (i)
            return i;
    } }; }
};
st.none = new st(``, Object.create(null), 0, 8);
var ct = class e {
    constructor(e) { this.types = e; for (let t = 0; t < e.length; t++)
        if (e[t].id != t)
            throw RangeError(`Node type ids should correspond to array positions when creating a node set`); }
    extend(...t) { let n = []; for (let e of this.types) {
        let r = null;
        for (let n of t) {
            let t = n(e);
            if (t) {
                r ||= Object.assign({}, e.props);
                let n = t[1], i = t[0];
                i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n;
            }
        }
        n.push(r ? new st(e.name, r, e.id, e.flags) : e);
    } return new e(n); }
}, lt = new WeakMap, ut = new WeakMap, dt;
(function (e) { e[e.ExcludeBuffers = 1] = `ExcludeBuffers`, e[e.IncludeAnonymous = 2] = `IncludeAnonymous`, e[e.IgnoreMounts = 4] = `IgnoreMounts`, e[e.IgnoreOverlays = 8] = `IgnoreOverlays`, e[e.EnterBracketed = 16] = `EnterBracketed`; })(dt ||= {});
var ft = class e {
    constructor(e, t, n, r, i) { if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
        this.props = Object.create(null);
        for (let [e, t] of i)
            this.props[typeof e == `number` ? e : e.id] = t;
    } }
    toString() { let e = at.get(this); if (e && !e.overlay)
        return e.tree.toString(); let t = ``; for (let e of this.children) {
        let n = e.toString();
        n && (t && (t += `,`), t += n);
    } return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? `(` + t + `)` : ``) : t; }
    cursor(e = 0) { return new Et(this.topNode, e); }
    cursorAt(e, t = 0, n = 0) { let r = new Et(lt.get(this) || this.topNode); return r.moveTo(e, t), lt.set(this, r._tree), r; }
    get topNode() { return new vt(this, 0, 0, null); }
    resolve(e, t = 0) { let n = gt(lt.get(this) || this.topNode, e, t, !1); return lt.set(this, n), n; }
    resolveInner(e, t = 0) { let n = gt(ut.get(this) || this.topNode, e, t, !0); return ut.set(this, n), n; }
    resolveStack(e, t = 0) { return Tt(this, e, t); }
    iterate(e) { let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & dt.IncludeAnonymous) > 0; for (let e = this.cursor(a | dt.IncludeAnonymous);;) {
        let a = !1;
        if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
            if (e.firstChild())
                continue;
            a = !0;
        }
        for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
            if (!e.parent())
                return;
            a = !0;
        }
    } }
    prop(e) { return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e); }
    get propValues() { let e = []; if (this.props)
        for (let t in this.props)
            e.push([+t, this.props[t]]); return e; }
    balance(t = {}) { return this.children.length <= 8 ? this : jt(st.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(st.none, t, n, r))); }
    static build(e) { return Ot(e); }
};
ft.empty = new ft(st.none, [], [], 0);
var pt = class e {
    constructor(e, t) { this.buffer = e, this.index = t; }
    get id() { return this.buffer[this.index - 4]; }
    get start() { return this.buffer[this.index - 3]; }
    get end() { return this.buffer[this.index - 2]; }
    get size() { return this.buffer[this.index - 1]; }
    get pos() { return this.index; }
    next() { this.index -= 4; }
    fork() { return new e(this.buffer, this.index); }
}, mt = class e {
    constructor(e, t, n) { this.buffer = e, this.length = t, this.set = n; }
    get type() { return st.none; }
    toString() { let e = []; for (let t = 0; t < this.buffer.length;)
        e.push(this.childString(t)), t = this.buffer[t + 3]; return e.join(`,`); }
    childString(e) { let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name; if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e)
        return i; let a = []; for (; e < n;)
        a.push(this.childString(e)), e = this.buffer[e + 3]; return i + `(` + a.join(`,`) + `)`; }
    findChild(e, t, n, r, i) { let { buffer: a } = this, o = -1; for (let s = e; s != t && !(ht(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3])
        ; return o; }
    slice(t, n, r) { let i = this.buffer, a = new Uint16Array(n - t), o = 0; for (let e = t, s = 0; e < n;) {
        a[s++] = i[e++], a[s++] = i[e++] - r;
        let n = a[s++] = i[e++] - r;
        a[s++] = i[e++] - t, o = Math.max(o, n);
    } return new e(a, o, this.set); }
};
function ht(e, t, n, r) { switch (e) {
    case -2: return n < t;
    case -1: return r >= t && n < t;
    case 0: return n < t && r > t;
    case 1: return n <= t && r > t;
    case 2: return r > t;
    case 4: return !0;
} }
function gt(e, t, n, r) { for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
    let t = !r && e instanceof vt && e.index < 0 ? null : e.parent;
    if (!t)
        return e;
    e = t;
} let i = r ? 0 : dt.IgnoreOverlays; if (r)
    for (let r = e, a = r.parent; a; r = a, a = r.parent)
        r instanceof vt && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a); for (;;) {
    let r = e.enter(t, n, i);
    if (!r)
        return e;
    e = r;
} }
var _t = class {
    cursor(e = 0) { return new Et(this, e); }
    getChild(e, t = null, n = null) { let r = yt(this, e, t, n); return r.length ? r[0] : null; }
    getChildren(e, t = null, n = null) { return yt(this, e, t, n); }
    resolve(e, t = 0) { return gt(this, e, t, !1); }
    resolveInner(e, t = 0) { return gt(this, e, t, !0); }
    matchContext(e) { return bt(this.parent, e); }
    enterUnfinishedNodesBefore(e) { let t = this.childBefore(e), n = this; for (; t;) {
        let e = t.lastChild;
        if (!e || e.to != t.to)
            break;
        e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e;
    } return n; }
    get node() { return this; }
    get next() { return this.parent; }
}, vt = class e extends _t {
    constructor(e, t, n, r) { super(), this._tree = e, this.from = t, this.index = n, this._parent = r; }
    get type() { return this._tree.type; }
    get name() { return this._tree.type.name; }
    get to() { return this.from + this._tree.length; }
    nextChild(t, n, r, i, a = 0) { for (let o = this;;) {
        for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
            let l = s[t], u = c[t] + o.from, d;
            if (!(!(a & dt.EnterBracketed && l instanceof ft && (d = at.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length) && !ht(i, r, u, u + l.length))) {
                if (l instanceof mt) {
                    if (a & dt.ExcludeBuffers)
                        continue;
                    let e = l.findChild(0, l.buffer.length, n, r - u, i);
                    if (e > -1)
                        return new St(new xt(o, l, t, u), null, e);
                }
                else if (a & dt.IncludeAnonymous || !l.type.isAnonymous || Dt(l)) {
                    let s;
                    if (!(a & dt.IgnoreMounts) && (s = at.get(l)) && !s.overlay)
                        return new e(s.tree, u, t, o);
                    let c = new e(l, u, t, o);
                    return a & dt.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
                }
            }
        }
        if (a & dt.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, o = o._parent, !o))
            return null;
    } }
    get firstChild() { return this.nextChild(0, 1, 0, 4); }
    get lastChild() { return this.nextChild(this._tree.children.length - 1, -1, 0, 4); }
    childAfter(e) { return this.nextChild(0, 1, e, 2); }
    childBefore(e) { return this.nextChild(this._tree.children.length - 1, -1, e, -2); }
    prop(e) { return this._tree.prop(e); }
    enter(t, n, r = 0) { let i; if (!(r & dt.IgnoreOverlays) && (i = at.get(this._tree)) && i.overlay) {
        let a = t - this.from, o = r & dt.EnterBracketed && i.bracketed;
        for (let { from: t, to: r } of i.overlay)
            if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a))
                return new e(i.tree, i.overlay[0].from + this.from, -1, this);
    } return this.nextChild(0, 1, t, n, r); }
    nextSignificantParent() { let e = this; for (; e.type.isAnonymous && e._parent;)
        e = e._parent; return e; }
    get parent() { return this._parent ? this._parent.nextSignificantParent() : null; }
    get nextSibling() { return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null; }
    get prevSibling() { return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null; }
    get tree() { return this._tree; }
    toTree() { return this._tree; }
    toString() { return this._tree.toString(); }
};
function yt(e, t, n, r) { let i = e.cursor(), a = []; if (!i.firstChild())
    return a; if (n != null) {
    for (let e = !1; !e;)
        if (e = i.type.is(n), !i.nextSibling())
            return a;
} for (;;) {
    if (r != null && i.type.is(r))
        return a;
    if (i.type.is(t) && a.push(i.node), !i.nextSibling())
        return r == null ? a : [];
} }
function bt(e, t, n = t.length - 1) { for (let r = e; n >= 0; r = r.parent) {
    if (!r)
        return !1;
    if (!r.type.isAnonymous) {
        if (t[n] && t[n] != r.name)
            return !1;
        n--;
    }
} return !0; }
var xt = class {
    constructor(e, t, n, r) { this.parent = e, this.buffer = t, this.index = n, this.start = r; }
}, St = class e extends _t {
    get name() { return this.type.name; }
    get from() { return this.context.start + this.context.buffer.buffer[this.index + 1]; }
    get to() { return this.context.start + this.context.buffer.buffer[this.index + 2]; }
    constructor(e, t, n) { super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]]; }
    child(t, n, r) { let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r); return a < 0 ? null : new e(this.context, this, a); }
    get firstChild() { return this.child(1, 0, 4); }
    get lastChild() { return this.child(-1, 0, 4); }
    childAfter(e) { return this.child(1, e, 2); }
    childBefore(e) { return this.child(-1, e, -2); }
    prop(e) { return this.type.prop(e); }
    enter(t, n, r = 0) { if (r & dt.ExcludeBuffers)
        return null; let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n); return a < 0 ? null : new e(this.context, this, a); }
    get parent() { return this._parent || this.context.parent.nextSignificantParent(); }
    externalSibling(e) { return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4); }
    get nextSibling() { let { buffer: t } = this.context, n = t.buffer[this.index + 3]; return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1); }
    get prevSibling() { let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0; return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4)); }
    get tree() { return null; }
    toTree() { let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3]; if (i > r) {
        let a = n.buffer[this.index + 1];
        e.push(n.slice(r, i, a)), t.push(0);
    } return new ft(this.type, e, t, this.to - this.from); }
    toString() { return this.context.buffer.childString(this.index); }
};
function Ct(e) { if (!e.length)
    return null; let t = 0, n = e[0]; for (let r = 1; r < e.length; r++) {
    let i = e[r];
    (i.from > n.from || i.to < n.to) && (n = i, t = r);
} let r = n instanceof vt && n.index < 0 ? null : n.parent, i = e.slice(); return r ? i[t] = r : i.splice(t, 1), new wt(i, n); }
var wt = class {
    constructor(e, t) { this.heads = e, this.node = t; }
    get next() { return Ct(this.heads); }
};
function Tt(e, t, n) { let r = e.resolveInner(t, n), i = null; for (let e = r instanceof vt ? r : r.context.parent; e; e = e.parent)
    if (e.index < 0) {
        let a = e.parent;
        (i ||= [r]).push(a.resolve(t, n)), e = a;
    }
    else {
        let a = at.get(e.tree);
        if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
            let o = new vt(a.tree, a.overlay[0].from + e.from, -1, e);
            (i ||= [r]).push(gt(o, t, n, !1));
        }
    } return i ? Ct(i) : r; }
var Et = class {
    get name() { return this.type.name; }
    constructor(e, t = 0) { if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~dt.EnterBracketed, e instanceof vt)
        this.yieldNode(e);
    else {
        this._tree = e.context.parent, this.buffer = e.context;
        for (let t = e._parent; t; t = t._parent)
            this.stack.unshift(t.index);
        this.bufferNode = e, this.yieldBuf(e.index);
    } }
    yieldNode(e) { return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1; }
    yieldBuf(e, t) { this.index = e; let { start: n, buffer: r } = this.buffer; return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0; }
    yield(e) { return e ? e instanceof vt ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1; }
    toString() { return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString(); }
    enterChild(e, t, n) { if (!this.buffer)
        return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode)); let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n); return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i)); }
    firstChild() { return this.enterChild(1, 0, 4); }
    lastChild() { return this.enterChild(-1, 0, 4); }
    childAfter(e) { return this.enterChild(1, e, 2); }
    childBefore(e) { return this.enterChild(-1, e, -2); }
    enter(e, t, n = this.mode) { return this.buffer ? n & dt.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n)); }
    parent() { if (!this.buffer)
        return this.yieldNode(this.mode & dt.IncludeAnonymous ? this._tree._parent : this._tree.parent); if (this.stack.length)
        return this.yieldBuf(this.stack.pop()); let e = this.mode & dt.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent(); return this.buffer = null, this.yieldNode(e); }
    sibling(e) { if (!this.buffer)
        return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1; let { buffer: t } = this.buffer, n = this.stack.length - 1; if (e < 0) {
        let e = n < 0 ? 0 : this.stack[n] + 4;
        if (this.index != e)
            return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
    }
    else {
        let e = t.buffer[this.index + 3];
        if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3]))
            return this.yieldBuf(e);
    } return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode)); }
    nextSibling() { return this.sibling(1); }
    prevSibling() { return this.sibling(-1); }
    atLastNode(e) { let t, n, { buffer: r } = this; if (r) {
        if (e > 0) {
            if (this.index < r.buffer.buffer.length)
                return !1;
        }
        else
            for (let e = 0; e < this.index; e++)
                if (r.buffer.buffer[e + 3] < this.index)
                    return !1;
        ({ index: t, parent: n } = r);
    }
    else
        ({ index: t, _parent: n } = this._tree); for (; n; { index: t, _parent: n } = n)
        if (t > -1)
            for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
                let e = n._tree.children[r];
                if (this.mode & dt.IncludeAnonymous || e instanceof mt || !e.type.isAnonymous || Dt(e))
                    return !1;
            } return !0; }
    move(e, t) { if (t && this.enterChild(e, 0, 4))
        return !0; for (;;) {
        if (this.sibling(e))
            return !0;
        if (this.atLastNode(e) || !this.parent())
            return !1;
    } }
    next(e = !0) { return this.move(1, e); }
    prev(e = !0) { return this.move(-1, e); }
    moveTo(e, t = 0) { for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent();)
        ; for (; this.enterChild(1, e, t);)
        ; return this; }
    get node() { if (!this.buffer)
        return this._tree; let e = this.bufferNode, t = null, n = 0; if (e && e.context == this.buffer)
        scan: for (let r = this.index, i = this.stack.length; i >= 0;) {
            for (let a = e; a; a = a._parent)
                if (a.index == r) {
                    if (r == this.index)
                        return a;
                    t = a, n = i + 1;
                    break scan;
                }
            r = this.stack[--i];
        } for (let e = n; e < this.stack.length; e++)
        t = new St(this.buffer, t, this.stack[e]); return this.bufferNode = new St(this.buffer, t, this.index); }
    get tree() { return this.buffer ? null : this._tree._tree; }
    iterate(e, t) { for (let n = 0;;) {
        let r = !1;
        if (this.type.isAnonymous || e(this) !== !1) {
            if (this.firstChild()) {
                n++;
                continue;
            }
            this.type.isAnonymous || (r = !0);
        }
        for (;;) {
            if (r && t && t(this), r = this.type.isAnonymous, !n)
                return;
            if (this.nextSibling())
                break;
            this.parent(), n--, r = !0;
        }
    } }
    matchContext(e) { if (!this.buffer)
        return bt(this.node.parent, e); let { buffer: t } = this.buffer, { types: n } = t.set; for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
        if (i < 0)
            return bt(this._tree, e, r);
        let a = n[t.buffer[this.stack[i]]];
        if (!a.isAnonymous) {
            if (e[r] && e[r] != a.name)
                return !1;
            r--;
        }
    } return !0; }
};
function Dt(e) { return e.children.some(e => e instanceof mt || !e.type.isAnonymous || Dt(e)); }
function Ot(e) { let { buffer: t, nodeSet: n, maxBufferLength: r = tt, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new pt(t, t.length) : t, s = n.types, c = 0, l = 0; function u(e, t, _, v, y, b) { let { id: x, start: S, end: C, size: w } = o, T = l, E = c; if (w < 0) {
    if (o.next(), w == -1) {
        let t = i[x];
        _.push(t), v.push(S - e);
        return;
    }
    if (w == -3) {
        c = x;
        return;
    }
    if (w == -4) {
        l = x;
        return;
    }
    throw RangeError(`Unrecognized record size: ${w}`);
} let D = s[x], O, k, A = S - e; if (C - S <= r && (k = h(o.pos - t, y))) {
    let t = new Uint16Array(k.size - k.skip), r = o.pos - k.size, i = t.length;
    for (; o.pos > r;)
        i = g(k.start, t, i);
    O = new mt(t, C - k.start, n), A = k.start - e;
}
else {
    let e = o.pos - w;
    o.next();
    let t = [], n = [], i = x >= a ? x : -1, s = 0, c = C;
    for (; o.pos > e;)
        i >= 0 && o.id == i && o.size >= 0 ? (o.end <= c - r && (p(t, n, S, s, o.end, c, i, T, E), s = t.length, c = o.end), o.next()) : b > 2500 ? d(S, e, t, n) : u(S, e, t, n, i, b + 1);
    if (i >= 0 && s > 0 && s < t.length && p(t, n, S, s, S, c, i, T, E), t.reverse(), n.reverse(), i > -1 && s > 0) {
        let e = f(D, E);
        O = jt(D, t, n, 0, t.length, 0, C - S, e, e);
    }
    else
        O = m(D, t, n, C - S, T - C, E);
} _.push(O), v.push(A); } function d(e, t, i, a) { let s = [], c = 0, l = -1; for (; o.pos > t;) {
    let { id: e, start: t, end: n, size: i } = o;
    if (i > 4)
        o.next();
    else if (l > -1 && t < l)
        break;
    else
        l < 0 && (l = n - r), s.push(e, t, n), c++, o.next();
} if (c) {
    let t = new Uint16Array(c * 4), r = s[s.length - 2];
    for (let e = s.length - 3, n = 0; e >= 0; e -= 3)
        t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n;
    i.push(new mt(t, s[2] - r, n)), a.push(r - e);
} } function f(e, t) { return (n, r, i) => { let a = 0, o = n.length - 1, s, c; if (o >= 0 && (s = n[o]) instanceof ft) {
    if (!o && s.type == e && s.length == i)
        return s;
    (c = s.prop(it.lookAhead)) && (a = r[o] + s.length + c);
} return m(e, n, r, i, a, t); }; } function p(e, t, r, i, a, o, s, c, l) { let u = [], d = []; for (; e.length > i;)
    u.push(e.pop()), d.push(t.pop() + r - a); e.push(m(n.types[s], u, d, o - a, c - o, l)), t.push(a - r); } function m(e, t, n, r, i, a, o) { if (a) {
    let e = [it.contextHash, a];
    o = o ? [e].concat(o) : [e];
} if (i > 25) {
    let e = [it.lookAhead, i];
    o = o ? [e].concat(o) : [e];
} return new ft(e, t, n, r, o); } function h(e, t) { let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = { size: 0, start: 0, skip: 0 }; scan: for (let r = n.pos - e; n.pos > r;) {
    let e = n.size;
    if (n.id == t && e >= 0) {
        u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next();
        continue;
    }
    let o = n.pos - e;
    if (e < 0 || o < r || n.start < l)
        break;
    let d = n.id >= a ? 4 : 0, f = n.start;
    for (n.next(); n.pos > o;) {
        if (n.size < 0) {
            if (n.size == -3 || n.size == -4)
                d += 4;
            else
                break scan;
        }
        else
            n.id >= a && (d += 4);
        n.next();
    }
    s = f, i += e, c += d;
} return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0; } function g(e, t, n) { let { id: r, start: i, end: s, size: u } = o; if (o.next(), u >= 0 && r < a) {
    let a = n;
    if (u > 4) {
        let r = o.pos - (u - 4);
        for (; o.pos > r;)
            n = g(e, t, n);
    }
    t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r;
}
else
    u == -3 ? c = r : u == -4 && (l = r); return n; } let _ = [], v = []; for (; o.pos > 0;)
    u(e.start || 0, e.bufferStart || 0, _, v, -1, 0); let y = e.length ?? (_.length ? v[0] + _[0].length : 0); return new ft(s[e.topID], _.reverse(), v.reverse(), y); }
var kt = new WeakMap;
function At(e, t) { if (!e.isAnonymous || t instanceof mt || t.type != e)
    return 1; let n = kt.get(t); if (n == null) {
    n = 1;
    for (let r of t.children) {
        if (r.type != e || !(r instanceof ft)) {
            n = 1;
            break;
        }
        n += At(e, r);
    }
    kt.set(t, n);
} return n; }
function jt(e, t, n, r, i, a, o, s, c) { let l = 0; for (let n = r; n < i; n++)
    l += At(e, t[n]); let u = Math.ceil(l * 1.5 / 8), d = [], f = []; function p(t, n, r, i, o) { for (let s = r; s < i;) {
    let r = s, l = n[s], m = At(e, t[s]);
    for (s++; s < i; s++) {
        let n = At(e, t[s]);
        if (m + n >= u)
            break;
        m += n;
    }
    if (s == r + 1) {
        if (m > u) {
            let e = t[r];
            p(e.children, e.positions, 0, e.children.length, n[r] + o);
            continue;
        }
        d.push(t[r]);
    }
    else {
        let i = n[s - 1] + t[s - 1].length - l;
        d.push(jt(e, t, n, r, s, l, i, null, c));
    }
    f.push(l + o - a);
} } return p(t, n, r, i, 0), (s || c)(d, f, o); }
var Mt = class e {
    constructor(e, t, n, r, i = !1, a = !1) { this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0); }
    get openStart() { return (this.open & 1) > 0; }
    get openEnd() { return (this.open & 2) > 0; }
    static addTree(t, n = [], r = !1) { let i = [new e(0, t.length, t, 0, !1, r)]; for (let e of n)
        e.to > t.length && i.push(e); return i; }
    static applyChanges(t, n, r = 128) { if (!n.length)
        return t; let i = [], a = 1, o = t.length ? t[0] : null; for (let s = 0, c = 0, l = 0;; s++) {
        let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9;
        if (d - c >= r)
            for (; o && o.from < d;) {
                let n = o;
                if (c >= n.from || d <= n.to || l) {
                    let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l;
                    n = t >= r ? null : new e(t, r, n.tree, n.offset + l, s > 0, !!u);
                }
                if (n && i.push(n), o.to > d)
                    break;
                o = a < t.length ? t[a++] : null;
            }
        if (!u)
            break;
        c = u.toA, l = u.toA - u.toB;
    } return i; }
}, Nt = class {
    startParse(e, t, n) { return typeof e == `string` && (e = new Pt(e)), n = n ? n.length ? n.map(e => new rt(e.from, e.to)) : [new rt(0, 0)] : [new rt(0, e.length)], this.createParse(e, t || [], n); }
    parse(e, t, n) { let r = this.startParse(e, t, n); for (;;) {
        let e = r.advance();
        if (e)
            return e;
    } }
}, Pt = class {
    constructor(e) { this.string = e; }
    get length() { return this.string.length; }
    chunk(e) { return this.string.slice(e); }
    get lineChunks() { return !1; }
    read(e, t) { return this.string.slice(e, t); }
};
new it({ perNode: !0 });
var Ft = [], It = [];
(() => { let e = `lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o`.split(`,`).map(e => e ? parseInt(e, 36) : 1); for (let t = 0, n = 0; t < e.length; t++)
    (t % 2 ? It : Ft).push(n += e[t]); })();
function Lt(e) { if (e < 768)
    return !1; for (let t = 0, n = Ft.length;;) {
    let r = t + n >> 1;
    if (e < Ft[r])
        n = r;
    else if (e >= It[r])
        t = r + 1;
    else
        return !0;
    if (t == n)
        return !1;
} }
function Rt(e) { return e >= 127462 && e <= 127487; }
var zt = 8205;
function Bt(e, t, n = !0, r = !0) { return (n ? Vt : Ht)(e, t, r); }
function Vt(e, t, n) { if (t == e.length)
    return t; t && Wt(e.charCodeAt(t)) && Gt(e.charCodeAt(t - 1)) && t--; let r = Ut(e, t); for (t += Kt(r); t < e.length;) {
    let i = Ut(e, t);
    if (r == zt || i == zt || n && Lt(i))
        t += Kt(i), r = i;
    else if (Rt(i)) {
        let n = 0, r = t - 2;
        for (; r >= 0 && Rt(Ut(e, r));)
            n++, r -= 2;
        if (n % 2 == 0)
            break;
        t += 2;
    }
    else
        break;
} return t; }
function Ht(e, t, n) { for (; t > 1;) {
    let r = Vt(e, t - 2, n);
    if (r < t)
        return r;
    t--;
} return 0; }
function Ut(e, t) { let n = e.charCodeAt(t); if (!Gt(n) || t + 1 == e.length)
    return n; let r = e.charCodeAt(t + 1); return Wt(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n; }
function Wt(e) { return e >= 56320 && e < 57344; }
function Gt(e) { return e >= 55296 && e < 56320; }
function Kt(e) { return e < 65536 ? 1 : 2; }
var qt = class e {
    lineAt(e) { if (e < 0 || e > this.length)
        throw RangeError(`Invalid position ${e} in document of length ${this.length}`); return this.lineInner(e, !1, 1, 0); }
    line(e) { if (e < 1 || e > this.lines)
        throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`); return this.lineInner(e, !0, 1, 0); }
    replace(e, t, n) { [e, t] = rn(this, e, t); let r = []; return this.decompose(0, e, r, 2), n.length && n.decompose(0, n.length, r, 3), this.decompose(t, this.length, r, 1), Yt.from(r, this.length - (t - e) + n.length); }
    append(e) { return this.replace(this.length, this.length, e); }
    slice(e, t = this.length) { [e, t] = rn(this, e, t); let n = []; return this.decompose(e, t, n, 0), Yt.from(n, t - e); }
    eq(e) { if (e == this)
        return !0; if (e.length != this.length || e.lines != this.lines)
        return !1; let t = this.scanIdentical(e, 1), n = this.length - this.scanIdentical(e, -1), r = new $t(this), i = new $t(e); for (let e = t, a = t;;) {
        if (r.next(e), i.next(e), e = 0, r.lineBreak != i.lineBreak || r.done != i.done || r.value != i.value)
            return !1;
        if (a += r.value.length, r.done || a >= n)
            return !0;
    } }
    iter(e = 1) { return new $t(this, e); }
    iterRange(e, t = this.length) { return new en(this, e, t); }
    iterLines(e, t) { let n; if (e == null)
        n = this.iter();
    else {
        t ??= this.lines + 1;
        let r = this.line(e).from;
        n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to));
    } return new tn(n); }
    toString() { return this.sliceString(0); }
    toJSON() { let e = []; return this.flatten(e), e; }
    constructor() { }
    static of(t) { if (t.length == 0)
        throw RangeError(`A document must have at least one line`); return t.length == 1 && !t[0] ? e.empty : t.length <= 32 ? new Jt(t) : Yt.from(Jt.split(t, [])); }
}, Jt = class e extends qt {
    constructor(e, t = Xt(e)) { super(), this.text = e, this.length = t; }
    get lines() { return this.text.length; }
    get children() { return null; }
    lineInner(e, t, n, r) { for (let i = 0;; i++) {
        let a = this.text[i], o = r + a.length;
        if ((t ? n : o) >= e)
            return new nn(r, o, n, a);
        r = o + 1, n++;
    } }
    decompose(t, n, r, i) { let a = t <= 0 && n >= this.length ? this : new e(Qt(this.text, t, n), Math.min(n, this.length) - Math.max(0, t)); if (i & 1) {
        let t = r.pop(), n = Zt(a.text, t.text.slice(), 0, a.length);
        if (n.length <= 32)
            r.push(new e(n, t.length + a.length));
        else {
            let t = n.length >> 1;
            r.push(new e(n.slice(0, t)), new e(n.slice(t)));
        }
    }
    else
        r.push(a); }
    replace(t, n, r) { if (!(r instanceof e))
        return super.replace(t, n, r); [t, n] = rn(this, t, n); let i = Zt(this.text, Zt(r.text, Qt(this.text, 0, t)), n), a = this.length + r.length - (n - t); return i.length <= 32 ? new e(i, a) : Yt.from(e.split(i, []), a); }
    sliceString(e, t = this.length, n = `
`) { [e, t] = rn(this, e, t); let r = ``; for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
        let o = this.text[a], s = i + o.length;
        i > e && a && (r += n), e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)), i = s + 1;
    } return r; }
    flatten(e) { for (let t of this.text)
        e.push(t); }
    scanIdentical() { return 0; }
    static split(t, n) { let r = [], i = -1; for (let a of t)
        r.push(a), i += a.length + 1, r.length == 32 && (n.push(new e(r, i)), r = [], i = -1); return i > -1 && n.push(new e(r, i)), n; }
}, Yt = class e extends qt {
    constructor(e, t) { super(), this.children = e, this.length = t, this.lines = 0; for (let t of e)
        this.lines += t.lines; }
    lineInner(e, t, n, r) { for (let i = 0;; i++) {
        let a = this.children[i], o = r + a.length, s = n + a.lines - 1;
        if ((t ? s : o) >= e)
            return a.lineInner(e, t, n, r);
        r = o + 1, n = s + 1;
    } }
    decompose(e, t, n, r) { for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
        let o = this.children[i], s = a + o.length;
        if (e <= s && t >= a) {
            let i = r & (a <= e | (s >= t ? 2 : 0));
            a >= e && s <= t && !i ? n.push(o) : o.decompose(e - a, t - a, n, i);
        }
        a = s + 1;
    } }
    replace(t, n, r) { if ([t, n] = rn(this, t, n), r.lines < this.lines)
        for (let i = 0, a = 0; i < this.children.length; i++) {
            let o = this.children[i], s = a + o.length;
            if (t >= a && n <= s) {
                let c = o.replace(t - a, n - a, r), l = this.lines - o.lines + c.lines;
                if (c.lines < l >> 4 && c.lines > l >> 6) {
                    let a = this.children.slice();
                    return a[i] = c, new e(a, this.length - (n - t) + r.length);
                }
                return super.replace(a, s, c);
            }
            a = s + 1;
        } return super.replace(t, n, r); }
    sliceString(e, t = this.length, n = `
`) { [e, t] = rn(this, e, t); let r = ``; for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
        let o = this.children[i], s = a + o.length;
        a > e && i && (r += n), e < s && t > a && (r += o.sliceString(e - a, t - a, n)), a = s + 1;
    } return r; }
    flatten(e) { for (let t of this.children)
        t.flatten(e); }
    scanIdentical(t, n) { if (!(t instanceof e))
        return 0; let r = 0, [i, a, o, s] = n > 0 ? [0, 0, this.children.length, t.children.length] : [this.children.length - 1, t.children.length - 1, -1, -1]; for (;; i += n, a += n) {
        if (i == o || a == s)
            return r;
        let e = this.children[i], c = t.children[a];
        if (e != c)
            return r + e.scanIdentical(c, n);
        r += e.length + 1;
    } }
    static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) { let r = 0; for (let e of t)
        r += e.lines; if (r < 32) {
        let e = [];
        for (let n of t)
            n.flatten(e);
        return new Jt(e, n);
    } let i = Math.max(32, r >> 5), a = i << 1, o = i >> 1, s = [], c = 0, l = -1, u = []; function d(t) { let n; if (t.lines > a && t instanceof e)
        for (let e of t.children)
            d(e);
    else
        t.lines > o && (c > o || !c) ? (f(), s.push(t)) : t instanceof Jt && c && (n = u[u.length - 1]) instanceof Jt && t.lines + n.lines <= 32 ? (c += t.lines, l += t.length + 1, u[u.length - 1] = new Jt(n.text.concat(t.text), n.length + 1 + t.length)) : (c + t.lines > i && f(), c += t.lines, l += t.length + 1, u.push(t)); } function f() { c != 0 && (s.push(u.length == 1 ? u[0] : e.from(u, l)), l = -1, c = u.length = 0); } for (let e of t)
        d(e); return f(), s.length == 1 ? s[0] : new e(s, n); }
};
qt.empty = new Jt([``], 0);
function Xt(e) { let t = -1; for (let n of e)
    t += n.length + 1; return t; }
function Zt(e, t, n = 0, r = 1e9) { for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
    let s = e[a], c = i + s.length;
    c >= n && (c > r && (s = s.slice(0, r - i)), i < n && (s = s.slice(n - i)), o ? (t[t.length - 1] += s, o = !1) : t.push(s)), i = c + 1;
} return t; }
function Qt(e, t, n) { return Zt(e, [``], t, n); }
var $t = class {
    constructor(e, t = 1) { this.dir = t, this.done = !1, this.lineBreak = !1, this.value = ``, this.nodes = [e], this.offsets = [t > 0 ? 1 : (e instanceof Jt ? e.text.length : e.children.length) << 1]; }
    nextInner(e, t) {
        for (this.done = this.lineBreak = !1;;) {
            let n = this.nodes.length - 1, r = this.nodes[n], i = this.offsets[n], a = i >> 1, o = r instanceof Jt ? r.text.length : r.children.length;
            if (a == (t > 0 ? o : 0)) {
                if (n == 0)
                    return this.done = !0, this.value = ``, this;
                t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop();
            }
            else if ((i & 1) == (t > 0 ? 0 : 1)) {
                if (this.offsets[n] += t, e == 0)
                    return this.lineBreak = !0, this.value = `
`, this;
                e--;
            }
            else if (r instanceof Jt) {
                let i = r.text[a + (t < 0 ? -1 : 0)];
                if (this.offsets[n] += t, i.length > Math.max(0, e))
                    return this.value = e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e), this;
                e -= i.length;
            }
            else {
                let i = r.children[a + (t < 0 ? -1 : 0)];
                e > i.length ? (e -= i.length, this.offsets[n] += t) : (t < 0 && this.offsets[n]--, this.nodes.push(i), this.offsets.push(t > 0 ? 1 : (i instanceof Jt ? i.text.length : i.children.length) << 1));
            }
        }
    }
    next(e = 0) { return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir); }
}, en = class {
    constructor(e, t, n) { this.value = ``, this.done = !1, this.cursor = new $t(e, t > n ? -1 : 1), this.pos = t > n ? e.length : 0, this.from = Math.min(t, n), this.to = Math.max(t, n); }
    nextInner(e, t) { if (t < 0 ? this.pos <= this.from : this.pos >= this.to)
        return this.value = ``, this.done = !0, this; e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos); let n = t < 0 ? this.pos - this.from : this.to - this.pos; e > n && (e = n), n -= e; let { value: r } = this.cursor.next(e); return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this; }
    next(e = 0) { return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir); }
    get lineBreak() { return this.cursor.lineBreak && this.value != ``; }
}, tn = class {
    constructor(e) { this.inner = e, this.afterBreak = !0, this.value = ``, this.done = !1; }
    next(e = 0) { let { done: t, lineBreak: n, value: r } = this.inner.next(e); return t && this.afterBreak ? (this.value = ``, this.afterBreak = !1) : t ? (this.done = !0, this.value = ``) : n ? this.afterBreak ? this.value = `` : (this.afterBreak = !0, this.next()) : (this.value = r, this.afterBreak = !1), this; }
    get lineBreak() { return !1; }
};
typeof Symbol < `u` && (qt.prototype[Symbol.iterator] = function () { return this.iter(); }, $t.prototype[Symbol.iterator] = en.prototype[Symbol.iterator] = tn.prototype[Symbol.iterator] = function () { return this; });
var nn = class {
    constructor(e, t, n, r) { this.from = e, this.to = t, this.number = n, this.text = r; }
    get length() { return this.to - this.from; }
};
function rn(e, t, n) { return t = Math.max(0, Math.min(e.length, t)), [t, Math.max(t, Math.min(e.length, n))]; }
function an(e, t, n = !0, r = !0) { return Bt(e, t, n, r); }
var on = /\r\n?|\n/, sn = (function (e) { return e[e.Simple = 0] = `Simple`, e[e.TrackDel = 1] = `TrackDel`, e[e.TrackBefore = 2] = `TrackBefore`, e[e.TrackAfter = 3] = `TrackAfter`, e; })(sn ||= {}), cn = class e {
    constructor(e) { this.sections = e; }
    get length() { let e = 0; for (let t = 0; t < this.sections.length; t += 2)
        e += this.sections[t]; return e; }
    get newLength() { let e = 0; for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t + 1];
        e += n < 0 ? this.sections[t] : n;
    } return e; }
    get empty() { return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0; }
    iterGaps(e) { for (let t = 0, n = 0, r = 0; t < this.sections.length;) {
        let i = this.sections[t++], a = this.sections[t++];
        a < 0 ? (e(n, r, i), r += i) : r += a, n += i;
    } }
    iterChangedRanges(e, t = !1) { fn(this, e, t); }
    get invertedDesc() { let t = []; for (let e = 0; e < this.sections.length;) {
        let n = this.sections[e++], r = this.sections[e++];
        r < 0 ? t.push(n, r) : t.push(r, n);
    } return new e(t); }
    composeDesc(e) { return this.empty ? e : e.empty ? this : mn(this, e); }
    mapDesc(e, t = !1) { return e.empty ? this : pn(this, e, t); }
    mapPos(e, t = -1, n = sn.Simple) { let r = 0, i = 0; for (let a = 0; a < this.sections.length;) {
        let o = this.sections[a++], s = this.sections[a++], c = r + o;
        if (s < 0) {
            if (c > e)
                return i + (e - r);
            i += o;
        }
        else {
            if (n != sn.Simple && c >= e && (n == sn.TrackDel && r < e && c > e || n == sn.TrackBefore && r < e || n == sn.TrackAfter && c > e))
                return null;
            if (c > e || c == e && t < 0 && !o)
                return e == r || t < 0 ? i : i + s;
            i += s;
        }
        r = c;
    } if (e > r)
        throw RangeError(`Position ${e} is out of range for changeset of length ${r}`); return i; }
    touchesRange(e, t = e) { for (let n = 0, r = 0; n < this.sections.length && r <= t;) {
        let i = this.sections[n++], a = this.sections[n++], o = r + i;
        if (a >= 0 && r <= t && o >= e)
            return r < e && o > t ? `cover` : !0;
        r = o;
    } return !1; }
    toString() { let e = ``; for (let t = 0; t < this.sections.length;) {
        let n = this.sections[t++], r = this.sections[t++];
        e += (e ? ` ` : ``) + n + (r >= 0 ? `:` + r : ``);
    } return e; }
    toJSON() { return this.sections; }
    static fromJSON(t) { if (!Array.isArray(t) || t.length % 2 || t.some(e => typeof e != `number`))
        throw RangeError(`Invalid JSON representation of ChangeDesc`); return new e(t); }
    static create(t) { return new e(t); }
}, ln = class e extends cn {
    constructor(e, t) { super(e), this.inserted = t; }
    apply(e) { if (this.length != e.length)
        throw RangeError(`Applying change set to a document with the wrong length`); return fn(this, (t, n, r, i, a) => e = e.replace(r, r + (n - t), a), !1), e; }
    mapDesc(e, t = !1) { return pn(this, e, t, !0); }
    invert(t) { let n = this.sections.slice(), r = []; for (let e = 0, i = 0; e < n.length; e += 2) {
        let a = n[e], o = n[e + 1];
        if (o >= 0) {
            n[e] = o, n[e + 1] = a;
            let s = e >> 1;
            for (; r.length < s;)
                r.push(qt.empty);
            r.push(a ? t.slice(i, i + a) : qt.empty);
        }
        i += a;
    } return new e(n, r); }
    compose(e) { return this.empty ? e : e.empty ? this : mn(this, e, !0); }
    map(e, t = !1) { return e.empty ? this : pn(this, e, t, !0); }
    iterChanges(e, t = !1) { fn(this, e, t); }
    get desc() { return cn.create(this.sections); }
    filter(t) { let n = [], r = [], i = [], a = new hn(this); done: for (let e = 0, o = 0;;) {
        let s = e == t.length ? 1e9 : t[e++];
        for (; o < s || o == s && a.len == 0;) {
            if (a.done)
                break done;
            let e = Math.min(a.len, s - o);
            un(i, e, -1);
            let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
            un(n, e, t), t > 0 && dn(r, n, a.text), a.forward(e), o += e;
        }
        let c = t[e++];
        for (; o < c;) {
            if (a.done)
                break done;
            let e = Math.min(a.len, c - o);
            un(n, e, -1), un(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(e), o += e;
        }
    } return { changes: new e(n, r), filtered: cn.create(i) }; }
    toJSON() { let e = []; for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t], r = this.sections[t + 1];
        r < 0 ? e.push(n) : r == 0 ? e.push([n]) : e.push([n].concat(this.inserted[t >> 1].toJSON()));
    } return e; }
    static of(t, n, r) { let i = [], a = [], o = 0, s = null; function c(t = !1) { if (!t && !i.length)
        return; o < n && un(i, n - o, -1); let r = new e(i, a); s = s ? s.compose(r.map(s)) : r, i = [], a = [], o = 0; } function l(t) { if (Array.isArray(t))
        for (let e of t)
            l(e);
    else if (t instanceof e) {
        if (t.length != n)
            throw RangeError(`Mismatched change set length (got ${t.length}, expected ${n})`);
        c(), s = s ? s.compose(t.map(s)) : t;
    }
    else {
        let { from: e, to: s = e, insert: l } = t;
        if (e > s || e < 0 || s > n)
            throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${n})`);
        let u = l ? typeof l == `string` ? qt.of(l.split(r || on)) : l : qt.empty, d = u.length;
        if (e == s && d == 0)
            return;
        e < o && c(), e > o && un(i, e - o, -1), un(i, s - e, d), dn(a, i, u), o = s;
    } } return l(t), c(!s), s; }
    static empty(t) { return new e(t ? [t, -1] : [], []); }
    static fromJSON(t) { if (!Array.isArray(t))
        throw RangeError(`Invalid JSON representation of ChangeSet`); let n = [], r = []; for (let e = 0; e < t.length; e++) {
        let i = t[e];
        if (typeof i == `number`)
            n.push(i, -1);
        else if (!Array.isArray(i) || typeof i[0] != `number` || i.some((e, t) => t && typeof e != `string`))
            throw RangeError(`Invalid JSON representation of ChangeSet`);
        else if (i.length == 1)
            n.push(i[0], 0);
        else {
            for (; r.length < e;)
                r.push(qt.empty);
            r[e] = qt.of(i.slice(1)), n.push(i[0], r[e].length);
        }
    } return new e(n, r); }
    static createSet(t, n) { return new e(t, n); }
};
function un(e, t, n, r = !1) { if (t == 0 && n <= 0)
    return; let i = e.length - 2; i >= 0 && n <= 0 && n == e[i + 1] ? e[i] += t : i >= 0 && t == 0 && e[i] == 0 ? e[i + 1] += n : r ? (e[i] += t, e[i + 1] += n) : e.push(t, n); }
function dn(e, t, n) { if (n.length == 0)
    return; let r = t.length - 2 >> 1; if (r < e.length)
    e[e.length - 1] = e[e.length - 1].append(n);
else {
    for (; e.length < r;)
        e.push(qt.empty);
    e.push(n);
} }
function fn(e, t, n) { let r = e.inserted; for (let i = 0, a = 0, o = 0; o < e.sections.length;) {
    let s = e.sections[o++], c = e.sections[o++];
    if (c < 0)
        i += s, a += s;
    else {
        let l = i, u = a, d = qt.empty;
        for (; l += s, u += c, c && r && (d = d.append(r[o - 2 >> 1])), !(n || o == e.sections.length || e.sections[o + 1] < 0);)
            s = e.sections[o++], c = e.sections[o++];
        t(i, l, a, u, d), i = l, a = u;
    }
} }
function pn(e, t, n, r = !1) { let i = [], a = r ? [] : null, o = new hn(e), s = new hn(t); for (let e = -1;;)
    if (o.done && s.len || s.done && o.len)
        throw Error(`Mismatched change set lengths`);
    else if (o.ins == -1 && s.ins == -1) {
        let e = Math.min(o.len, s.len);
        un(i, e, -1), o.forward(e), s.forward(e);
    }
    else if (s.ins >= 0 && (o.ins < 0 || e == o.i || o.off == 0 && (s.len < o.len || s.len == o.len && !n))) {
        let t = s.len;
        for (un(i, s.ins, -1); t;) {
            let n = Math.min(o.len, t);
            o.ins >= 0 && e < o.i && o.len <= n && (un(i, 0, o.ins), a && dn(a, i, o.text), e = o.i), o.forward(n), t -= n;
        }
        s.next();
    }
    else if (o.ins >= 0) {
        let t = 0, n = o.len;
        for (; n;)
            if (s.ins == -1) {
                let e = Math.min(n, s.len);
                t += e, n -= e, s.forward(e);
            }
            else if (s.ins == 0 && s.len < n)
                n -= s.len, s.next();
            else
                break;
        un(i, t, e < o.i ? o.ins : 0), a && e < o.i && dn(a, i, o.text), e = o.i, o.forward(o.len - n);
    }
    else if (o.done && s.done)
        return a ? ln.createSet(i, a) : cn.create(i);
    else
        throw Error(`Mismatched change set lengths`); }
function mn(e, t, n = !1) { let r = [], i = n ? [] : null, a = new hn(e), o = new hn(t); for (let e = !1;;)
    if (a.done && o.done)
        return i ? ln.createSet(r, i) : cn.create(r);
    else if (a.ins == 0)
        un(r, a.len, 0, e), a.next();
    else if (o.len == 0 && !o.done)
        un(r, 0, o.ins, e), i && dn(i, r, o.text), o.next();
    else if (a.done || o.done)
        throw Error(`Mismatched change set lengths`);
    else {
        let t = Math.min(a.len2, o.len), n = r.length;
        if (a.ins == -1) {
            let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins;
            un(r, t, n, e), i && n && dn(i, r, o.text);
        }
        else
            o.ins == -1 ? (un(r, a.off ? 0 : a.len, t, e), i && dn(i, r, a.textBit(t))) : (un(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e), i && !o.off && dn(i, r, o.text));
        e = (a.ins > t || o.ins >= 0 && o.len > t) && (e || r.length > n), a.forward2(t), o.forward(t);
    } }
var hn = class {
    constructor(e) { this.set = e, this.i = 0, this.next(); }
    next() { let { sections: e } = this.set; this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0; }
    get done() { return this.ins == -2; }
    get len2() { return this.ins < 0 ? this.len : this.ins; }
    get text() { let { inserted: e } = this.set, t = this.i - 2 >> 1; return t >= e.length ? qt.empty : e[t]; }
    textBit(e) { let { inserted: t } = this.set, n = this.i - 2 >> 1; return n >= t.length && !e ? qt.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e); }
    forward(e) { e == this.len ? this.next() : (this.len -= e, this.off += e); }
    forward2(e) { this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e); }
}, gn = class e {
    constructor(e, t, n, r) { this.from = e, this.to = t, this.flags = n, this.goalColumn = r; }
    get anchor() { return this.flags & 32 ? this.to : this.from; }
    get head() { return this.flags & 32 ? this.from : this.to; }
    get empty() { return this.from == this.to; }
    get assoc() { return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0; }
    get undirectional() { return (this.flags & 64) > 0; }
    get bidiLevel() { let e = this.flags & 7; return e == 7 ? null : e; }
    map(t, n = -1) { let r, i; return this.empty ? r = i = t.mapPos(this.from, n) : (r = t.mapPos(this.from, 1), i = t.mapPos(this.to, -1)), r == this.from && i == this.to ? this : new e(r, i, this.flags, this.goalColumn); }
    extend(e, t = e, n = 0) { if (e <= this.anchor && t >= this.anchor)
        return R.range(e, t, void 0, void 0, n); let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t; return R.range(this.anchor, r, void 0, void 0, n); }
    eq(e, t = !1) { return this.anchor == e.anchor && this.head == e.head && this.goalColumn == e.goalColumn && (!t || !this.empty || this.assoc == e.assoc); }
    toJSON() { return { anchor: this.anchor, head: this.head }; }
    static fromJSON(e) { if (!e || typeof e.anchor != `number` || typeof e.head != `number`)
        throw RangeError(`Invalid JSON representation for SelectionRange`); return R.range(e.anchor, e.head); }
    static create(t, n, r, i) { return new e(t, n, r, i); }
}, R = class e {
    constructor(e, t) { this.ranges = e, this.mainIndex = t; }
    map(t, n = -1) { return t.empty ? this : e.create(this.ranges.map(e => e.map(t, n)), this.mainIndex); }
    eq(e, t = !1) { if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex)
        return !1; for (let n = 0; n < this.ranges.length; n++)
        if (!this.ranges[n].eq(e.ranges[n], t))
            return !1; return !0; }
    get main() { return this.ranges[this.mainIndex]; }
    asSingle() { return this.ranges.length == 1 ? this : new e([this.main], 0); }
    addRange(t, n = !0) { return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1); }
    replaceRange(t, n = this.mainIndex) { let r = this.ranges.slice(); return r[n] = t, e.create(r, this.mainIndex); }
    toJSON() { return { ranges: this.ranges.map(e => e.toJSON()), main: this.mainIndex }; }
    static fromJSON(t) { if (!t || !Array.isArray(t.ranges) || typeof t.main != `number` || t.main >= t.ranges.length)
        throw RangeError(`Invalid JSON representation for EditorSelection`); return new e(t.ranges.map(e => gn.fromJSON(e)), t.main); }
    static single(t, n = t) { return new e([e.range(t, n)], 0); }
    static create(t, n = 0) { if (t.length == 0)
        throw RangeError(`A selection needs at least one range`); for (let r = 0, i = 0; i < t.length; i++) {
        let a = t[i];
        if (a.empty ? a.from <= r : a.from < r)
            return e.normalized(t.slice(), n);
        r = a.to;
    } return new e(t, n); }
    static cursor(e, t = 0, n, r) { return gn.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)), r); }
    static range(e, t, n, r, i) { let a = r == null ? 7 : Math.min(6, r); return !i && e != t && (i = t < e ? 1 : -1), i && (a |= i < 0 ? 8 : 16), t < e ? gn.create(t, e, a | 32, n) : gn.create(e, t, a, n); }
    static undirectionalRange(e, t) { return gn.create(e, t, 64, void 0); }
    static normalized(t, n = 0) { let r = t[n]; t.sort((e, t) => e.from - t.from), n = t.indexOf(r); for (let r = 1; r < t.length; r++) {
        let i = t[r], a = t[r - 1];
        if (i.empty ? i.from <= a.to : i.from < a.to) {
            let o = a.from, s = Math.max(i.to, a.to);
            r <= n && n--, t.splice(--r, 2, i.anchor > i.head ? e.range(s, o) : e.range(o, s));
        }
    } return new e(t, n); }
};
function _n(e, t) { for (let n of e.ranges)
    if (n.to > t)
        throw RangeError(`Selection points outside of document`); }
var vn = 0, z = class e {
    constructor(e, t, n, r, i) { this.combine = e, this.compareInput = t, this.compare = n, this.isStatic = r, this.id = vn++, this.default = e([]), this.extensions = typeof i == `function` ? i(this) : i; }
    get reader() { return this; }
    static define(t = {}) { return new e(t.combine || (e => e), t.compareInput || ((e, t) => e === t), t.compare || (t.combine ? (e, t) => e === t : yn), !!t.static, t.enables); }
    of(e) { return new bn([], this, 0, e); }
    compute(e, t) { if (this.isStatic)
        throw Error(`Can't compute a static facet`); return new bn(e, this, 1, t); }
    computeN(e, t) { if (this.isStatic)
        throw Error(`Can't compute a static facet`); return new bn(e, this, 2, t); }
    from(e, t) { return t ||= e => e, this.compute([e], n => t(n.field(e))); }
};
function yn(e, t) { return e == t || e.length == t.length && e.every((e, n) => e === t[n]); }
var bn = class {
    constructor(e, t, n, r) { this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = vn++; }
    dynamicSlot(e) { let t = this.value, n = this.facet.compareInput, r = this.id, i = e[r] >> 1, a = this.type == 2, o = !1, s = !1, c = []; for (let t of this.dependencies)
        t == `doc` ? o = !0 : t == `selection` ? s = !0 : (e[t.id] ?? 1) & 1 || c.push(e[t.id]); return { create(e) { return e.values[i] = t(e), 1; }, update(e, r) { if (o && r.docChanged || s && (r.docChanged || r.selection) || Sn(e, c)) {
            let r = t(e);
            if (a ? !xn(r, e.values[i], n) : !n(r, e.values[i]))
                return e.values[i] = r, 1;
        } return 0; }, reconfigure: (e, o) => { let s, c = o.config.address[r]; if (c != null) {
            let r = Fn(o, c);
            if (this.dependencies.every(t => t instanceof z ? o.facet(t) === e.facet(t) : t instanceof Tn ? o.field(t, !1) == e.field(t, !1) : !0) || (a ? xn(s = t(e), r, n) : n(s = t(e), r)))
                return e.values[i] = r, 0;
        }
        else
            s = t(e); return e.values[i] = s, 1; } }; }
    get extension() { return this; }
};
function xn(e, t, n) { if (e.length != t.length)
    return !1; for (let r = 0; r < e.length; r++)
    if (!n(e[r], t[r]))
        return !1; return !0; }
function Sn(e, t) { let n = !1; for (let r of t)
    Pn(e, r) & 1 && (n = !0); return n; }
function Cn(e, t, n) { let r = n.map(t => e[t.id]), i = n.map(e => e.type), a = r.filter(e => !(e & 1)), o = e[t.id] >> 1; function s(e) { let n = []; for (let t = 0; t < r.length; t++) {
    let a = Fn(e, r[t]);
    if (i[t] == 2)
        for (let e of a)
            n.push(e);
    else
        n.push(a);
} return t.combine(n); } return { create(e) { for (let t of r)
        Pn(e, t); return e.values[o] = s(e), 1; }, update(e, n) { if (!Sn(e, a))
        return 0; let r = s(e); return t.compare(r, e.values[o]) ? 0 : (e.values[o] = r, 1); }, reconfigure(e, i) { let a = Sn(e, r), c = i.config.facets[t.id], l = i.facet(t); if (c && !a && yn(n, c))
        return e.values[o] = l, 0; let u = s(e); return t.compare(u, l) ? (e.values[o] = l, 0) : (e.values[o] = u, 1); } }; }
var wn = z.define({ static: !0 }), Tn = class e {
    constructor(e, t, n, r, i) { this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = i, this.provides = void 0; }
    static define(t) { let n = new e(vn++, t.create, t.update, t.compare || ((e, t) => e === t), t); return t.provide && (n.provides = t.provide(n)), n; }
    create(e) { return (e.facet(wn).find(e => e.field == this)?.create || this.createF)(e); }
    slot(e) { let t = e[this.id] >> 1; return { create: e => (e.values[t] = this.create(e), 1), update: (e, n) => { let r = e.values[t], i = this.updateF(r, n); return this.compareF(r, i) ? 0 : (e.values[t] = i, 1); }, reconfigure: (e, n) => { let r = e.facet(wn), i = n.facet(wn), a; return (a = r.find(e => e.field == this)) && a != i.find(e => e.field == this) ? (e.values[t] = a.create(e), 1) : n.config.address[this.id] == null ? (e.values[t] = this.create(e), 1) : (e.values[t] = n.field(this), 0); } }; }
    init(e) { return [this, wn.of({ field: this, create: e })]; }
    get extension() { return this; }
}, En = { lowest: 4, low: 3, default: 2, high: 1, highest: 0 };
function Dn(e) { return t => new kn(t, e); }
var On = { highest: Dn(En.highest), high: Dn(En.high), default: Dn(En.default), low: Dn(En.low), lowest: Dn(En.lowest) }, kn = class {
    constructor(e, t) { this.inner = e, this.prec = t; }
    get extension() { return this; }
}, An = class e {
    of(e) { return new jn(this, e); }
    reconfigure(t) { return e.reconfigure.of({ compartment: this, extension: t }); }
    get(e) { return e.config.compartments.get(this); }
}, jn = class {
    constructor(e, t) { this.compartment = e, this.inner = t; }
    get extension() { return this; }
}, Mn = class e {
    constructor(e, t, n, r, i, a) { for (this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = i, this.facets = a, this.statusTemplate = []; this.statusTemplate.length < n.length;)
        this.statusTemplate.push(0); }
    staticFacet(e) { let t = this.address[e.id]; return t == null ? e.default : this.staticValues[t >> 1]; }
    static resolve(t, n, r) { let i = [], a = Object.create(null), o = new Map; for (let e of Nn(t, n, o))
        e instanceof Tn ? i.push(e) : (a[e.facet.id] || (a[e.facet.id] = [])).push(e); let s = Object.create(null), c = [], l = []; for (let e of i)
        s[e.id] = l.length << 1, l.push(t => e.slot(t)); let u = r?.config.facets; for (let e in a) {
        let t = a[e], n = t[0].facet, i = u && u[e] || [];
        if (t.every(e => e.type == 0)) {
            if (s[n.id] = c.length << 1 | 1, yn(i, t))
                c.push(r.facet(n));
            else {
                let e = n.combine(t.map(e => e.value));
                c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e);
            }
        }
        else {
            for (let e of t)
                e.type == 0 ? (s[e.id] = c.length << 1 | 1, c.push(e.value)) : (s[e.id] = l.length << 1, l.push(t => e.dynamicSlot(t)));
            s[n.id] = l.length << 1, l.push(e => Cn(e, n, t));
        }
    } let d = l.map(e => e(s)); return new e(t, o, d, s, c, a); }
};
function Nn(e, t, n) { let r = [[], [], [], [], []], i = new Map; function a(e, o) { let s = i.get(e); if (s != null) {
    if (s <= o)
        return;
    let t = r[s].indexOf(e);
    t > -1 && r[s].splice(t, 1), e instanceof jn && n.delete(e.compartment);
} if (i.set(e, o), Array.isArray(e))
    for (let t of e)
        a(t, o);
else if (e instanceof jn) {
    if (n.has(e.compartment))
        throw RangeError(`Duplicate use of compartment in extensions`);
    let r = t.get(e.compartment) || e.inner;
    n.set(e.compartment, r), a(r, o);
}
else if (e instanceof kn)
    a(e.inner, e.prec);
else if (e instanceof Tn)
    r[o].push(e), e.provides && a(e.provides, o);
else if (e instanceof bn)
    r[o].push(e), e.facet.extensions && a(e.facet.extensions, En.default);
else {
    let t = e.extension;
    if (!t)
        throw Error(`Unrecognized extension value in extension set (${e}).`);
    if (t == e)
        throw Error(`Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
    a(t, o);
} } return a(e, En.default), r.reduce((e, t) => e.concat(t)); }
function Pn(e, t) { if (t & 1)
    return 2; let n = t >> 1, r = e.status[n]; if (r == 4)
    throw Error(`Cyclic dependency between fields and/or facets`); if (r & 2)
    return r; e.status[n] = 4; let i = e.computeSlot(e, e.config.dynamicSlots[n]); return e.status[n] = 2 | i; }
function Fn(e, t) { return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1]; }
var In = z.define(), Ln = z.define({ combine: e => e.some(e => e), static: !0 }), Rn = z.define({ combine: e => e.length ? e[0] : void 0, static: !0 }), zn = z.define(), Bn = z.define(), Vn = z.define(), Hn = z.define({ combine: e => e.length ? e[0] : !1 }), Un = class {
    constructor(e, t) { this.type = e, this.value = t; }
    static define() { return new Wn; }
}, Wn = class {
    of(e) { return new Un(this, e); }
}, Gn = class {
    constructor(e) { this.map = e; }
    of(e) { return new Kn(this, e); }
}, Kn = class e {
    constructor(e, t) { this.type = e, this.value = t; }
    map(t) { let n = this.type.map(this.value, t); return n === void 0 ? void 0 : n == this.value ? this : new e(this.type, n); }
    is(e) { return this.type == e; }
    static define(e = {}) { return new Gn(e.map || (e => e)); }
    static mapEffects(e, t) { if (!e.length)
        return e; let n = []; for (let r of e) {
        let e = r.map(t);
        e && n.push(e);
    } return n; }
};
Kn.reconfigure = Kn.define(), Kn.appendConfig = Kn.define();
var qn = class e {
    constructor(t, n, r, i, a, o) { this.startState = t, this.changes = n, this.selection = r, this.effects = i, this.annotations = a, this.scrollIntoView = o, this._doc = null, this._state = null, r && _n(r, n.newLength), a.some(t => t.type == e.time) || (this.annotations = a.concat(e.time.of(Date.now()))); }
    static create(t, n, r, i, a, o) { return new e(t, n, r, i, a, o); }
    get newDoc() { return this._doc ||= this.changes.apply(this.startState.doc); }
    get newSelection() { return this.selection || this.startState.selection.map(this.changes); }
    get state() { return this._state || this.startState.applyTransaction(this), this._state; }
    annotation(e) { for (let t of this.annotations)
        if (t.type == e)
            return t.value; }
    get docChanged() { return !this.changes.empty; }
    get reconfigured() { return this.startState.config != this.state.config; }
    isUserEvent(t) { let n = this.annotation(e.userEvent); return !!(n && (n == t || n.length > t.length && n.slice(0, t.length) == t && n[t.length] == `.`)); }
};
qn.time = Un.define(), qn.userEvent = Un.define(), qn.addToHistory = Un.define(), qn.remote = Un.define();
function Jn(e, t) { let n = []; for (let r = 0, i = 0;;) {
    let a, o;
    if (r < e.length && (i == t.length || t[i] >= e[r]))
        a = e[r++], o = e[r++];
    else if (i < t.length)
        a = t[i++], o = t[i++];
    else
        return n;
    !n.length || n[n.length - 1] < a ? n.push(a, o) : n[n.length - 1] < o && (n[n.length - 1] = o);
} }
function Yn(e, t, n) { let r, i, a; return n ? (r = t.changes, i = ln.empty(t.changes.length), a = e.changes.compose(t.changes)) : (r = t.changes.map(e.changes), i = e.changes.mapDesc(t.changes, !0), a = e.changes.compose(r)), { changes: a, selection: t.selection ? t.selection.map(i) : e.selection?.map(r), effects: Kn.mapEffects(e.effects, r).concat(Kn.mapEffects(t.effects, i)), annotations: e.annotations.length ? e.annotations.concat(t.annotations) : t.annotations, scrollIntoView: e.scrollIntoView || t.scrollIntoView }; }
function Xn(e, t, n) { let r = t.selection, i = tr(t.annotations); return t.userEvent && (i = i.concat(qn.userEvent.of(t.userEvent))), { changes: t.changes instanceof ln ? t.changes : ln.of(t.changes || [], n, e.facet(Rn)), selection: r && (r instanceof R ? r : R.single(r.anchor, r.head)), effects: tr(t.effects), annotations: i, scrollIntoView: !!t.scrollIntoView }; }
function Zn(e, t, n) { let r = Xn(e, t.length ? t[0] : {}, e.doc.length); t.length && t[0].filter === !1 && (n = !1); for (let i = 1; i < t.length; i++) {
    t[i].filter === !1 && (n = !1);
    let a = !!t[i].sequential;
    r = Yn(r, Xn(e, t[i], a ? r.changes.newLength : e.doc.length), a);
} let i = qn.create(e, r.changes, r.selection, r.effects, r.annotations, r.scrollIntoView); return $n(n ? Qn(i) : i); }
function Qn(e) { let t = e.startState, n = !0; for (let r of t.facet(zn)) {
    let t = r(e);
    if (t === !1) {
        n = !1;
        break;
    }
    Array.isArray(t) && (n = n === !0 ? t : Jn(n, t));
} if (n !== !0) {
    let r, i;
    if (n === !1)
        i = e.changes.invertedDesc, r = ln.empty(t.doc.length);
    else {
        let t = e.changes.filter(n);
        r = t.changes, i = t.filtered.mapDesc(t.changes).invertedDesc;
    }
    e = qn.create(t, r, e.selection && e.selection.map(i), Kn.mapEffects(e.effects, i), e.annotations, e.scrollIntoView);
} let r = t.facet(Bn); for (let n = r.length - 1; n >= 0; n--) {
    let i = r[n](e);
    e = i instanceof qn ? i : Array.isArray(i) && i.length == 1 && i[0] instanceof qn ? i[0] : Zn(t, tr(i), !1);
} return e; }
function $n(e) { let t = e.startState, n = t.facet(Vn), r = e; for (let i = n.length - 1; i >= 0; i--) {
    let a = n[i](e);
    a && Object.keys(a).length && (r = Yn(r, Xn(t, a, e.changes.newLength), !0));
} return r == e ? e : qn.create(t, e.changes, e.selection, r.effects, r.annotations, r.scrollIntoView); }
var er = [];
function tr(e) { return e == null ? er : Array.isArray(e) ? e : [e]; }
var nr = (function (e) { return e[e.Word = 0] = `Word`, e[e.Space = 1] = `Space`, e[e.Other = 2] = `Other`, e; })(nr ||= {}), rr = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/, ir;
try {
    ir = RegExp(`[\\p{Alphabetic}\\p{Number}_]`, `u`);
}
catch { }
function ar(e) { if (ir)
    return ir.test(e); for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (/\w/.test(n) || n > `Â€` && (n.toUpperCase() != n.toLowerCase() || rr.test(n)))
        return !0;
} return !1; }
function or(e) { return t => { if (!/\S/.test(t))
    return nr.Space; if (ar(t))
    return nr.Word; for (let n = 0; n < e.length; n++)
    if (t.indexOf(e[n]) > -1)
        return nr.Word; return nr.Other; }; }
var sr = class e {
    constructor(e, t, n, r, i, a) { this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = i, a && (a._state = this); for (let e = 0; e < this.config.dynamicSlots.length; e++)
        Pn(this, e << 1); this.computeSlot = null; }
    field(e, t = !0) { let n = this.config.address[e.id]; if (n == null) {
        if (t)
            throw RangeError(`Field is not present in this state`);
        return;
    } return Pn(this, n), Fn(this, n); }
    update(...e) { return Zn(this, e, !0); }
    applyTransaction(t) { let n = this.config, { base: r, compartments: i } = n; for (let e of t.effects)
        e.is(An.reconfigure) ? (n &&= (i = new Map, n.compartments.forEach((e, t) => i.set(t, e)), null), i.set(e.value.compartment, e.value.extension)) : e.is(Kn.reconfigure) ? (n = null, r = e.value) : e.is(Kn.appendConfig) && (n = null, r = tr(r).concat(e.value)); let a; n ? a = t.startState.values.slice() : (n = Mn.resolve(r, i, this), a = new e(n, this.doc, this.selection, n.dynamicSlots.map(() => null), (e, t) => t.reconfigure(e, this), null).values); let o = t.startState.facet(Ln) ? t.newSelection : t.newSelection.asSingle(); new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t); }
    replaceSelection(e) { return typeof e == `string` && (e = this.toText(e)), this.changeByRange(t => ({ changes: { from: t.from, to: t.to, insert: e }, range: R.cursor(t.from + e.length) })); }
    changeByRange(e) { let t = this.selection, n = e(t.ranges[0]), r = this.changes(n.changes), i = [n.range], a = tr(n.effects); for (let n = 1; n < t.ranges.length; n++) {
        let o = e(t.ranges[n]), s = this.changes(o.changes), c = s.map(r);
        for (let e = 0; e < n; e++)
            i[e] = i[e].map(c);
        let l = r.mapDesc(s, !0);
        i.push(o.range.map(l)), r = r.compose(c), a = Kn.mapEffects(a, c).concat(Kn.mapEffects(tr(o.effects), l));
    } return { changes: r, selection: R.create(i, t.mainIndex), effects: a }; }
    changes(t = []) { return t instanceof ln ? t : ln.of(t, this.doc.length, this.facet(e.lineSeparator)); }
    toText(t) { return qt.of(t.split(this.facet(e.lineSeparator) || on)); }
    sliceDoc(e = 0, t = this.doc.length) { return this.doc.sliceString(e, t, this.lineBreak); }
    facet(e) { let t = this.config.address[e.id]; return t == null ? e.default : (Pn(this, t), Fn(this, t)); }
    toJSON(e) { let t = { doc: this.sliceDoc(), selection: this.selection.toJSON() }; if (e)
        for (let n in e) {
            let r = e[n];
            r instanceof Tn && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this));
        } return t; }
    static fromJSON(t, n = {}, r) { if (!t || typeof t.doc != `string`)
        throw RangeError(`Invalid JSON representation for EditorState`); let i = []; if (r) {
        for (let e in r)
            if (Object.prototype.hasOwnProperty.call(t, e)) {
                let n = r[e], a = t[e];
                i.push(n.init(e => n.spec.fromJSON(a, e)));
            }
    } return e.create({ doc: t.doc, selection: R.fromJSON(t.selection), extensions: n.extensions ? i.concat([n.extensions]) : i }); }
    static create(t = {}) { let n = Mn.resolve(t.extensions || [], new Map), r = t.doc instanceof qt ? t.doc : qt.of((t.doc || ``).split(n.staticFacet(e.lineSeparator) || on)), i = t.selection ? t.selection instanceof R ? t.selection : R.single(t.selection.anchor, t.selection.head) : R.single(0); return _n(i, r.length), n.staticFacet(Ln) || (i = i.asSingle()), new e(n, r, i, n.dynamicSlots.map(() => null), (e, t) => t.create(e), null); }
    get tabSize() { return this.facet(e.tabSize); }
    get lineBreak() {
        return this.facet(e.lineSeparator) || `
`;
    }
    get readOnly() { return this.facet(Hn); }
    phrase(t, ...n) { for (let n of this.facet(e.phrases))
        if (Object.prototype.hasOwnProperty.call(n, t)) {
            t = n[t];
            break;
        } return n.length && (t = t.replace(/\$(\$|\d*)/g, (e, t) => { if (t == `$`)
        return `$`; let r = +(t || 1); return !r || r > n.length ? e : n[r - 1]; })), t; }
    languageDataAt(e, t, n = -1) { let r = []; for (let i of this.facet(In))
        for (let a of i(this, t, n))
            Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e]); return r; }
    charCategorizer(e) { let t = this.languageDataAt(`wordChars`, e); return or(t.length ? t[0] : ``); }
    wordAt(e) { let { text: t, from: n, length: r } = this.doc.lineAt(e), i = this.charCategorizer(e), a = e - n, o = e - n; for (; a > 0;) {
        let e = an(t, a, !1);
        if (i(t.slice(e, a)) != nr.Word)
            break;
        a = e;
    } for (; o < r;) {
        let e = an(t, o);
        if (i(t.slice(o, e)) != nr.Word)
            break;
        o = e;
    } return a == o ? null : R.range(a + n, o + n); }
};
sr.allowMultipleSelections = Ln, sr.tabSize = z.define({ combine: e => e.length ? e[0] : 4 }), sr.lineSeparator = Rn, sr.readOnly = Hn, sr.phrases = z.define({ compare(e, t) { let n = Object.keys(e), r = Object.keys(t); return n.length == r.length && n.every(n => e[n] == t[n]); } }), sr.languageData = In, sr.changeFilter = zn, sr.transactionFilter = Bn, sr.transactionExtender = Vn, An.reconfigure = Kn.define();
function cr(e, t, n = {}) { let r = {}; for (let t of e)
    for (let e of Object.keys(t)) {
        let i = t[e], a = r[e];
        if (a === void 0)
            r[e] = i;
        else if (a !== i && i !== void 0) {
            if (Object.hasOwnProperty.call(n, e))
                r[e] = n[e](a, i);
            else
                throw Error(`Config merge conflict for field ` + e);
        }
    } for (let e in t)
    r[e] === void 0 && (r[e] = t[e]); return r; }
var lr = class {
    eq(e) { return this == e; }
    range(e, t = e) { return dr.create(e, t, this); }
};
lr.prototype.startSide = lr.prototype.endSide = 0, lr.prototype.point = !1, lr.prototype.mapMode = sn.TrackDel;
function ur(e, t) { return e == t || e.constructor == t.constructor && e.eq(t); }
var dr = class e {
    constructor(e, t, n) { this.from = e, this.to = t, this.value = n; }
    static create(t, n, r) { return new e(t, n, r); }
};
function fr(e, t) { return e.from - t.from || e.value.startSide - t.value.startSide; }
var pr = class e {
    constructor(e, t, n, r) { this.from = e, this.to = t, this.value = n, this.maxPoint = r; }
    get length() { return this.to[this.to.length - 1]; }
    findIndex(e, t, n, r = 0) { let i = n ? this.to : this.from; for (let a = r, o = i.length;;) {
        if (a == o)
            return a;
        let r = a + o >> 1, s = i[r] - e || (n ? this.value[r].endSide : this.value[r].startSide) - t;
        if (r == a)
            return s >= 0 ? a : o;
        s >= 0 ? o = r : a = r + 1;
    } }
    between(e, t, n, r) { for (let i = this.findIndex(t, -1e9, !0), a = this.findIndex(n, 1e9, !1, i); i < a; i++)
        if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1)
            return !1; }
    map(t, n) { let r = [], i = [], a = [], o = -1, s = -1; for (let e = 0; e < this.value.length; e++) {
        let c = this.value[e], l = this.from[e] + t, u = this.to[e] + t, d, f;
        if (l == u) {
            let e = n.mapPos(l, c.startSide, c.mapMode);
            if (e == null || (d = f = e, c.startSide != c.endSide && (f = n.mapPos(l, c.endSide), f < d)))
                continue;
        }
        else if (d = n.mapPos(l, c.startSide), f = n.mapPos(u, c.endSide), d > f || d == f && c.startSide > 0 && c.endSide <= 0)
            continue;
        (f - d || c.endSide - c.startSide) < 0 || (o < 0 && (o = d), c.point && (s = Math.max(s, f - d)), r.push(c), i.push(d - o), a.push(f - o));
    } return { mapped: r.length ? new e(i, a, r, s) : null, pos: o }; }
}, mr = class e {
    constructor(e, t, n, r) { this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r; }
    static create(t, n, r, i) { return new e(t, n, r, i); }
    get length() { let e = this.chunk.length - 1; return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length); }
    get size() { if (this.isEmpty)
        return 0; let e = this.nextLayer.size; for (let t of this.chunk)
        e += t.value.length; return e; }
    chunkEnd(e) { return this.chunkPos[e] + this.chunk[e].length; }
    update(t) { let { add: n = [], sort: r = !1, filterFrom: i = 0, filterTo: a = this.length } = t, o = t.filter; if (n.length == 0 && !o)
        return this; if (r && (n = n.slice().sort(fr)), this.isEmpty)
        return n.length ? e.of(n) : this; let s = new vr(this, null, -1).goto(0), c = 0, l = [], u = new gr; for (; s.value || c < n.length;)
        if (c < n.length && (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0) {
            let e = n[c++];
            u.addInner(e.from, e.to, e.value) || l.push(e);
        }
        else
            s.rangeIndex == 1 && s.chunkIndex < this.chunk.length && (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) && (!o || i > this.chunkEnd(s.chunkIndex) || a < this.chunkPos[s.chunkIndex]) && u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex]) ? s.nextChunk() : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) && (u.addInner(s.from, s.to, s.value) || l.push(dr.create(s.from, s.to, s.value))), s.next()); return u.finishInner(this.nextLayer.isEmpty && !l.length ? e.empty : this.nextLayer.update({ add: l, filter: o, filterFrom: i, filterTo: a })); }
    map(t) { if (t.empty || this.isEmpty)
        return this; let n = [], r = [], i = -1; for (let e = 0; e < this.chunk.length; e++) {
        let a = this.chunkPos[e], o = this.chunk[e], s = t.touchesRange(a, a + o.length);
        if (s === !1)
            i = Math.max(i, o.maxPoint), n.push(o), r.push(t.mapPos(a));
        else if (s === !0) {
            let { mapped: e, pos: s } = o.map(a, t);
            e && (i = Math.max(i, e.maxPoint), n.push(e), r.push(s));
        }
    } let a = this.nextLayer.map(t); return n.length == 0 ? a : new e(r, n, a || e.empty, i); }
    between(e, t, n) { if (!this.isEmpty) {
        for (let r = 0; r < this.chunk.length; r++) {
            let i = this.chunkPos[r], a = this.chunk[r];
            if (t >= i && e <= i + a.length && a.between(i, e - i, t - i, n) === !1)
                return;
        }
        this.nextLayer.between(e, t, n);
    } }
    iter(e = 0) { return yr.from([this]).goto(e); }
    get isEmpty() { return this.nextLayer == this; }
    static iter(e, t = 0) { return yr.from(e).goto(t); }
    static compare(e, t, n, r, i = -1) { let a = e.filter(e => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), o = t.filter(e => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), s = _r(a, o, n), c = new xr(a, s, i), l = new xr(o, s, i); n.iterGaps((e, t, n) => Sr(c, e, l, t, n, r)), n.empty && n.length == 0 && Sr(c, 0, l, 0, 0, r); }
    static eq(e, t, n = 0, r) { r ??= 1e9 - 1; let i = e.filter(e => !e.isEmpty && t.indexOf(e) < 0), a = t.filter(t => !t.isEmpty && e.indexOf(t) < 0); if (i.length != a.length)
        return !1; if (!i.length)
        return !0; let o = _r(i, a), s = new xr(i, o, 0).goto(n), c = new xr(a, o, 0).goto(n); for (;;) {
        if (s.to != c.to || !Cr(s.active, c.active) || s.point && (!c.point || !ur(s.point, c.point)))
            return !1;
        if (s.to > r)
            return !0;
        s.next(), c.next();
    } }
    static spans(e, t, n, r, i = -1) { let a = new xr(e, null, i).goto(t), o = t, s = a.openStart; for (;;) {
        let e = Math.min(a.to, n);
        if (a.point) {
            let n = a.activeForPoint(a.to), i = a.pointFrom < t ? n.length + 1 : a.point.startSide < 0 ? n.length : Math.min(n.length, s);
            r.point(o, e, a.point, n, i, a.pointRank), s = Math.min(a.openEnd(e), n.length);
        }
        else
            e > o && (r.span(o, e, a.active, s), s = a.openEnd(e));
        if (a.to > n)
            return s + (a.point && a.to > n ? 1 : 0);
        o = a.to, a.next();
    } }
    static of(e, t = !1) { let n = new gr; for (let r of e instanceof dr ? [e] : t ? hr(e) : e)
        n.add(r.from, r.to, r.value); return n.finish(); }
    static join(t) { if (!t.length)
        return e.empty; let n = t[t.length - 1]; for (let r = t.length - 2; r >= 0; r--)
        for (let i = t[r]; i != e.empty; i = i.nextLayer)
            n = new e(i.chunkPos, i.chunk, n, Math.max(i.maxPoint, n.maxPoint)); return n; }
};
mr.empty = new mr([], [], null, -1);
function hr(e) { if (e.length > 1)
    for (let t = e[0], n = 1; n < e.length; n++) {
        let r = e[n];
        if (fr(t, r) > 0)
            return e.slice().sort(fr);
        t = r;
    } return e; }
mr.empty.nextLayer = mr.empty;
var gr = class e {
    finishChunk(e) { this.chunks.push(new pr(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, e && (this.from = [], this.to = [], this.value = []); }
    constructor() { this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null; }
    add(t, n, r) { this.addInner(t, n, r) || (this.nextLayer ||= new e).add(t, n, r); }
    addInner(e, t, n) { let r = e - this.lastTo || n.startSide - this.last.endSide; if (r <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0)
        throw Error("Ranges must be added sorted by `from` position and `startSide`"); return r < 0 ? !1 : (this.from.length == 250 && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = e), this.from.push(e - this.chunkStart), this.to.push(t - this.chunkStart), this.last = n, this.lastFrom = e, this.lastTo = t, this.value.push(n), n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)), !0); }
    addChunk(e, t) { if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0)
        return !1; this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e); let n = t.value.length - 1; return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, !0; }
    finish() { return this.finishInner(mr.empty); }
    finishInner(e) { if (this.from.length && this.finishChunk(!1), this.chunks.length == 0)
        return e; let t = mr.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint); return this.from = null, t; }
};
function _r(e, t, n) { let r = new Map; for (let t of e)
    for (let e = 0; e < t.chunk.length; e++)
        t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e]); let i = new Set; for (let e of t)
    for (let t = 0; t < e.chunk.length; t++) {
        let a = r.get(e.chunk[t]);
        a != null && (n ? n.mapPos(a) : a) == e.chunkPos[t] && !n?.touchesRange(a, a + e.chunk[t].length) && i.add(e.chunk[t]);
    } return i; }
var vr = class {
    constructor(e, t, n, r = 0) { this.layer = e, this.skip = t, this.minPoint = n, this.rank = r; }
    get startSide() { return this.value ? this.value.startSide : 0; }
    get endSide() { return this.value ? this.value.endSide : 0; }
    goto(e, t = -1e9) { return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, !1), this; }
    gotoInner(e, t, n) { for (; this.chunkIndex < this.layer.chunk.length;) {
        let t = this.layer.chunk[this.chunkIndex];
        if (!(this.skip && this.skip.has(t) || this.layer.chunkEnd(this.chunkIndex) < e || t.maxPoint < this.minPoint))
            break;
        this.chunkIndex++, n = !1;
    } if (this.chunkIndex < this.layer.chunk.length) {
        let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, !0);
        (!n || this.rangeIndex < r) && this.setRangeIndex(r);
    } this.next(); }
    forward(e, t) { (this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0); }
    next() { for (;;)
        if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break;
        }
        else {
            let e = this.layer.chunkPos[this.chunkIndex], t = this.layer.chunk[this.chunkIndex], n = e + t.from[this.rangeIndex];
            if (this.from = n, this.to = e + t.to[this.rangeIndex], this.value = t.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint)
                break;
        } }
    setRangeIndex(e) { if (e == this.layer.chunk[this.chunkIndex].value.length) {
        if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);)
                this.chunkIndex++;
        this.rangeIndex = 0;
    }
    else
        this.rangeIndex = e; }
    nextChunk() { this.chunkIndex++, this.rangeIndex = 0, this.next(); }
    compare(e) { return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide; }
}, yr = class e {
    constructor(e) { this.heap = e; }
    static from(t, n = null, r = -1) { let i = []; for (let e = 0; e < t.length; e++)
        for (let a = t[e]; !a.isEmpty; a = a.nextLayer)
            a.maxPoint >= r && i.push(new vr(a, n, r, e)); return i.length == 1 ? i[0] : new e(i); }
    get startSide() { return this.value ? this.value.startSide : 0; }
    goto(e, t = -1e9) { for (let n of this.heap)
        n.goto(e, t); for (let e = this.heap.length >> 1; e >= 0; e--)
        br(this.heap, e); return this.next(), this; }
    forward(e, t) { for (let n of this.heap)
        n.forward(e, t); for (let e = this.heap.length >> 1; e >= 0; e--)
        br(this.heap, e); (this.to - e || this.value.endSide - t) < 0 && this.next(); }
    next() { if (this.heap.length == 0)
        this.from = this.to = 1e9, this.value = null, this.rank = -1;
    else {
        let e = this.heap[0];
        this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), br(this.heap, 0);
    } }
};
function br(e, t) { for (let n = e[t];;) {
    let r = (t << 1) + 1;
    if (r >= e.length)
        break;
    let i = e[r];
    if (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && (i = e[r + 1], r++), n.compare(i) < 0)
        break;
    e[r] = n, e[t] = i, t = r;
} }
var xr = class {
    constructor(e, t, n) { this.minPoint = n, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = yr.from(e, t, n); }
    goto(e, t = -1e9) { return this.cursor.goto(e, t), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = e, this.endSide = t, this.openStart = -1, this.next(), this; }
    forward(e, t) { for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0;)
        this.removeActive(this.minActive); this.cursor.forward(e, t); }
    removeActive(e) { wr(this.active, e), wr(this.activeTo, e), wr(this.activeRank, e), this.minActive = Er(this.active, this.activeTo); }
    addActive(e) { let t = 0, { value: n, to: r, rank: i } = this.cursor; for (; t < this.activeRank.length && (i - this.activeRank[t] || r - this.activeTo[t]) > 0;)
        t++; Tr(this.active, t, n), Tr(this.activeTo, t, r), Tr(this.activeRank, t, i), e && Tr(e, t, this.cursor.from), this.minActive = Er(this.active, this.activeTo); }
    next() { let e = this.to, t = this.point; this.point = null; let n = this.openStart < 0 ? [] : null; for (;;) {
        let r = this.minActive;
        if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[r] > e) {
                this.to = this.activeTo[r], this.endSide = this.active[r].endSide;
                break;
            }
            this.removeActive(r), n && wr(n, r);
        }
        else if (!this.cursor.value) {
            this.to = this.endSide = 1e9;
            break;
        }
        else if (this.cursor.from > e) {
            this.to = this.cursor.from, this.endSide = this.cursor.startSide;
            break;
        }
        else {
            let e = this.cursor.value;
            if (!e.point)
                this.addActive(n), this.cursor.next();
            else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to)
                this.cursor.next();
            else {
                this.point = e, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = e.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                break;
            }
        }
    } if (n) {
        this.openStart = 0;
        for (let t = n.length - 1; t >= 0 && n[t] < e; t--)
            this.openStart++;
    } }
    activeForPoint(e) { if (!this.active.length)
        return this.active; let t = []; for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--)
        (this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n]); return t.reverse(); }
    openEnd(e) { let t = 0; for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--)
        t++; return t; }
};
function Sr(e, t, n, r, i, a) { e.goto(t), n.goto(r); let o = r + i, s = r, c = r - t, l = !!a.boundChange; for (let t = !1;;) {
    let r = e.to + c - n.to, i = r || e.endSide - n.endSide, u = i < 0 ? e.to + c : n.to, d = Math.min(u, o);
    if (e.point || n.point ? (e.point && n.point && ur(e.point, n.point) && Cr(e.activeForPoint(e.to), n.activeForPoint(n.to)) || a.comparePoint(s, d, e.point, n.point), t = !1) : (t && a.boundChange(s), d > s && !Cr(e.active, n.active) && a.compareRange(s, d, e.active, n.active), l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)), u > o)
        break;
    s = u, i <= 0 && e.next(), i >= 0 && n.next();
} }
function Cr(e, t) { if (e.length != t.length)
    return !1; for (let n = 0; n < e.length; n++)
    if (e[n] != t[n] && !ur(e[n], t[n]))
        return !1; return !0; }
function wr(e, t) { for (let n = t, r = e.length - 1; n < r; n++)
    e[n] = e[n + 1]; e.pop(); }
function Tr(e, t, n) { for (let n = e.length - 1; n >= t; n--)
    e[n + 1] = e[n]; e[t] = n; }
function Er(e, t) { let n = -1, r = 1e9; for (let i = 0; i < t.length; i++)
    (t[i] - r || e[i].endSide - e[n].endSide) < 0 && (n = i, r = t[i]); return n; }
function Dr(e, t, n, r) { for (let r = 0, i = 0;;) {
    if (i >= t)
        return r;
    if (r == e.length)
        break;
    i += e.charCodeAt(r) == 9 ? n - i % n : 1, r = an(e, r);
} return r === !0 ? -1 : e.length; }
var Or = `Í¼`, kr = typeof Symbol > `u` ? `__Í¼` : Symbol.for(Or), Ar = typeof Symbol > `u` ? `__styleSet` + Math.floor(Math.random() * 1e8) : Symbol(`styleSet`), jr = typeof globalThis < `u` ? globalThis : typeof window < `u` ? window : {}, Mr = class {
    constructor(e, t) { this.rules = []; let { finish: n } = t || {}; function r(e) { return /^@/.test(e) ? [e] : e.split(/,\s*/); } function i(e, t, a, o) { let s = [], c = /^@(\w+)\b/.exec(e[0]), l = c && c[1] == `keyframes`; if (c && t == null)
        return a.push(e[0] + `;`); for (let n in t) {
        let o = t[n];
        if (/&/.test(n))
            i(n.split(/,\s*/).map(t => e.map(e => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), o, a);
        else if (o && typeof o == `object`) {
            if (!c)
                throw RangeError(`The value of a property (` + n + `) should be a primitive value.`);
            i(r(n), o, s, l);
        }
        else
            o != null && s.push(n.replace(/_.*/, ``).replace(/[A-Z]/g, e => `-` + e.toLowerCase()) + `: ` + o + `;`);
    } (s.length || l) && a.push((n && !c && !o ? e.map(n) : e).join(`, `) + ` {` + s.join(` `) + `}`); } for (let t in e)
        i(r(t), e[t], this.rules); }
    getRules() {
        return this.rules.join(`
`);
    }
    static newName() { let e = jr[kr] || 1; return jr[kr] = e + 1, Or + e.toString(36); }
    static mount(e, t, n) { let r = e[Ar], i = n && n.nonce; r ? i && r.setNonce(i) : r = new Pr(e, i), r.mount(Array.isArray(t) ? t : [t], e); }
}, Nr = new Map, Pr = class {
    constructor(e, t) { let n = e.ownerDocument || e, r = n.defaultView; if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
        let t = Nr.get(n);
        if (t)
            return e[Ar] = t;
        this.sheet = new r.CSSStyleSheet, Nr.set(n, this);
    }
    else
        this.styleTag = n.createElement(`style`), t && this.styleTag.setAttribute(`nonce`, t); this.modules = [], e[Ar] = this; }
    mount(e, t) {
        let n = this.sheet, r = 0, i = 0;
        for (let t = 0; t < e.length; t++) {
            let a = e[t], o = this.modules.indexOf(a);
            if (o < i && o > -1 && (this.modules.splice(o, 1), i--, o = -1), o == -1) {
                if (this.modules.splice(i++, 0, a), n)
                    for (let e = 0; e < a.rules.length; e++)
                        n.insertRule(a.rules[e], r++);
            }
            else {
                for (; i < o;)
                    r += this.modules[i++].rules.length;
                r += a.rules.length, i++;
            }
        }
        if (n)
            t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
        else {
            let e = ``;
            for (let t = 0; t < this.modules.length; t++)
                e += this.modules[t].getRules() + `
`;
            this.styleTag.textContent = e;
            let n = t.head || t;
            this.styleTag.parentNode != n && n.insertBefore(this.styleTag, n.firstChild);
        }
    }
    setNonce(e) { this.styleTag && this.styleTag.getAttribute(`nonce`) != e && this.styleTag.setAttribute(`nonce`, e); }
}, Fr = { 8: `Backspace`, 9: `Tab`, 10: `Enter`, 12: `NumLock`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 44: `PrintScreen`, 45: `Insert`, 46: `Delete`, 59: `;`, 61: `=`, 91: `Meta`, 92: `Meta`, 106: `*`, 107: `+`, 108: `,`, 109: `-`, 110: `.`, 111: `/`, 144: `NumLock`, 145: `ScrollLock`, 160: `Shift`, 161: `Shift`, 162: `Control`, 163: `Control`, 164: `Alt`, 165: `Alt`, 173: `-`, 186: `;`, 187: `=`, 188: `,`, 189: `-`, 190: `.`, 191: `/`, 192: "`", 219: `[`, 220: `\\`, 221: `]`, 222: `'` }, Ir = { 48: `)`, 49: `!`, 50: `@`, 51: `#`, 52: `$`, 53: `%`, 54: `^`, 55: `&`, 56: `*`, 57: `(`, 59: `:`, 61: `+`, 173: `_`, 186: `:`, 187: `+`, 188: `<`, 189: `_`, 190: `>`, 191: `?`, 192: `~`, 219: `{`, 220: `|`, 221: `}`, 222: `"` };
typeof navigator < `u` && /Mac/.test(navigator.platform), typeof navigator < `u` && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Lr = 0; Lr < 10; Lr++)
    Fr[48 + Lr] = Fr[96 + Lr] = String(Lr);
for (var Lr = 1; Lr <= 24; Lr++)
    Fr[Lr + 111] = `F` + Lr;
for (var Lr = 65; Lr <= 90; Lr++)
    Fr[Lr] = String.fromCharCode(Lr + 32), Ir[Lr] = String.fromCharCode(Lr);
for (var Rr in Fr)
    Ir.hasOwnProperty(Rr) || (Ir[Rr] = Fr[Rr]);
var zr = typeof navigator < `u` ? navigator : { userAgent: ``, vendor: ``, platform: `` }, Br = typeof document < `u` ? document : { documentElement: { style: {} } }, Vr = /Edge\/(\d+)/.exec(zr.userAgent), Hr = /MSIE \d/.test(zr.userAgent), Ur = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(zr.userAgent), Wr = !!(Hr || Ur || Vr), Gr = !Wr && /gecko\/(\d+)/i.test(zr.userAgent), Kr = !Wr && /Chrome\/(\d+)/.exec(zr.userAgent), qr = `webkitFontSmoothing` in Br.documentElement.style, Jr = !Wr && /Apple Computer/.test(zr.vendor), Yr = Jr && (/Mobile\/\w+/.test(zr.userAgent) || zr.maxTouchPoints > 2), B = { mac: Yr || /Mac/.test(zr.platform), windows: /Win/.test(zr.platform), linux: /Linux|X11/.test(zr.platform), ie: Wr, ie_version: Hr ? Br.documentMode || 6 : Ur ? +Ur[1] : Vr ? +Vr[1] : 0, gecko: Gr, gecko_version: Gr ? +(/Firefox\/(\d+)/.exec(zr.userAgent) || [0, 0])[1] : 0, chrome: !!Kr, chrome_version: Kr ? +Kr[1] : 0, ios: Yr, android: /Android\b/.test(zr.userAgent), webkit: qr, webkit_version: qr ? +(/\bAppleWebKit\/(\d+)/.exec(zr.userAgent) || [0, 0])[1] : 0, safari: Jr, safari_version: Jr ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(zr.userAgent) || [0, 0])[1] : 0, tabSize: Br.documentElement.style.tabSize == null ? `-moz-tab-size` : `tab-size` };
function Xr(e, t) { for (let n in e)
    n == `class` && t.class ? t.class += ` ` + e.class : n == `style` && t.style ? t.style += `;` + e.style : t[n] = e[n]; return t; }
var Zr = Object.create(null);
function Qr(e, t, n) { if (e == t)
    return !0; e ||= Zr, t ||= Zr; let r = Object.keys(e), i = Object.keys(t); if (r.length - (n && r.indexOf(n) > -1 ? 1 : 0) != i.length - (n && i.indexOf(n) > -1 ? 1 : 0))
    return !1; for (let a of r)
    if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a]))
        return !1; return !0; }
function $r(e, t) { for (let n = e.attributes.length - 1; n >= 0; n--) {
    let r = e.attributes[n].name;
    t[r] ?? e.removeAttribute(r);
} for (let n in t) {
    let r = t[n];
    n == `style` ? e.style.cssText = r : e.getAttribute(n) != r && e.setAttribute(n, r);
} }
function ei(e, t, n) { let r = !1; if (t)
    for (let i in t)
        n && i in n || (r = !0, i == `style` ? e.style.cssText = `` : e.removeAttribute(i)); if (n)
    for (let i in n)
        t && t[i] == n[i] || (r = !0, i == `style` ? e.style.cssText = n[i] : e.setAttribute(i, n[i])); return r; }
function ti(e) { let t = Object.create(null); for (let n = 0; n < e.attributes.length; n++) {
    let r = e.attributes[n];
    t[r.name] = r.value;
} return t; }
var ni = class {
    eq(e) { return !1; }
    updateDOM(e, t, n) { return !1; }
    compare(e) { return this == e || this.constructor == e.constructor && this.eq(e); }
    get estimatedHeight() { return -1; }
    get lineBreaks() { return 0; }
    ignoreEvent(e) { return !0; }
    coordsAt(e, t, n) { return null; }
    get isHidden() { return !1; }
    get editable() { return !1; }
    destroy(e) { }
}, ri = (function (e) { return e[e.Text = 0] = `Text`, e[e.WidgetBefore = 1] = `WidgetBefore`, e[e.WidgetAfter = 2] = `WidgetAfter`, e[e.WidgetRange = 3] = `WidgetRange`, e; })(ri ||= {}), ii = class extends lr {
    constructor(e, t, n, r) { super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r; }
    get heightRelevant() { return !1; }
    static mark(e) { return new ai(e); }
    static widget(e) { let t = Math.max(-1e4, Math.min(1e4, e.side || 0)), n = !!e.block; return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new si(e, t, t, n, e.widget || null, !1); }
    static replace(e) { let t = !!e.block, n, r; if (e.isBlockGap)
        n = -5e8, r = 4e8;
    else {
        let { start: i, end: a } = ci(e, t);
        n = (i ? t ? -3e8 : -1 : 5e8) - 1, r = (a ? t ? 2e8 : 1 : -6e8) + 1;
    } return new si(e, n, r, t, e.widget || null, !0); }
    static line(e) { return new oi(e); }
    static set(e, t = !1) { return mr.of(e, t); }
    hasHeight() { return this.widget ? this.widget.estimatedHeight > -1 : !1; }
};
ii.none = mr.empty;
var ai = class e extends ii {
    constructor(e) { let { start: t, end: n } = ci(e); super(t ? -1 : 5e8, n ? 1 : -6e8, null, e), this.tagName = e.tagName || `span`, this.attrs = e.class && e.attributes ? Xr(e.attributes, { class: e.class }) : e.class ? { class: e.class } : e.attributes || Zr; }
    eq(t) { return this == t || t instanceof e && this.tagName == t.tagName && Qr(this.attrs, t.attrs); }
    range(e, t = e) { if (e >= t)
        throw RangeError(`Mark decorations may not be empty`); return super.range(e, t); }
};
ai.prototype.point = !1;
var oi = class e extends ii {
    constructor(e) { super(-2e8, -2e8, null, e); }
    eq(t) { return t instanceof e && this.spec.class == t.spec.class && Qr(this.spec.attributes, t.spec.attributes); }
    range(e, t = e) { if (t != e)
        throw RangeError(`Line decoration ranges must be zero-length`); return super.range(e, t); }
};
oi.prototype.mapMode = sn.TrackBefore, oi.prototype.point = !0;
var si = class e extends ii {
    constructor(e, t, n, r, i, a) { super(t, n, i, e), this.block = r, this.isReplace = a, this.mapMode = r ? t <= 0 ? sn.TrackBefore : sn.TrackAfter : sn.TrackDel; }
    get type() { return this.startSide == this.endSide ? this.startSide <= 0 ? ri.WidgetBefore : ri.WidgetAfter : ri.WidgetRange; }
    get heightRelevant() { return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0); }
    eq(t) { return t instanceof e && li(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide; }
    range(e, t = e) { if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0))
        throw RangeError(`Invalid range for replacement decoration`); if (!this.isReplace && t != e)
        throw RangeError(`Widget decorations can only have zero-length ranges`); return super.range(e, t); }
};
si.prototype.point = !0;
function ci(e, t = !1) { let { inclusiveStart: n, inclusiveEnd: r } = e; return n ??= e.inclusive, r ??= e.inclusive, { start: n ?? t, end: r ?? t }; }
function li(e, t) { return e == t || !!(e && t && e.compare(t)); }
function ui(e, t, n, r = 0) { let i = n.length - 1; i >= 0 && n[i] + r >= e ? n[i] = Math.max(n[i], t) : n.push(e, t); }
var di = class e extends lr {
    constructor(e, t, n) { super(), this.tagName = e, this.attributes = t, this.rank = n; }
    eq(t) { return t == this || t instanceof e && this.tagName == t.tagName && Qr(this.attributes, t.attributes); }
    static create(t) { return new e(t.tagName, t.attributes || Zr, t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100))); }
    static set(e, t = !1) { return mr.of(e, t); }
};
di.prototype.startSide = di.prototype.endSide = -1;
function fi(e) { let t; return t = e.nodeType == 11 ? e.getSelection ? e : e.ownerDocument : e, t.getSelection(); }
function pi(e, t) { return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1; }
function mi(e, t) { if (!t.anchorNode)
    return !1; try {
    return pi(e, t.anchorNode);
}
catch {
    return !1;
} }
function hi(e) { return e.nodeType == 3 ? Mi(e, 0, e.nodeValue.length).getClientRects() : e.nodeType == 1 ? e.getClientRects() : []; }
function gi(e, t, n, r) { return n ? yi(e, t, n, r, -1) || yi(e, t, n, r, 1) : !1; }
function _i(e) { for (var t = 0;; t++)
    if (e = e.previousSibling, !e)
        return t; }
function vi(e) { return e.nodeType == 1 && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName); }
function yi(e, t, n, r, i) { for (;;) {
    if (e == n && t == r)
        return !0;
    if (t == (i < 0 ? 0 : bi(e))) {
        if (e.nodeName == `DIV`)
            return !1;
        let n = e.parentNode;
        if (!n || n.nodeType != 1)
            return !1;
        t = _i(e) + (i < 0 ? 0 : 1), e = n;
    }
    else if (e.nodeType == 1) {
        if (e = e.childNodes[t + (i < 0 ? -1 : 0)], e.nodeType == 1 && e.contentEditable == `false`)
            return !1;
        t = i < 0 ? bi(e) : 0;
    }
    else
        return !1;
} }
function bi(e) { return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length; }
function xi(e, t) { let { left: n, right: r } = e; if (n == r)
    return e; let i = t ? n : r; return { left: i, right: i, top: e.top, bottom: e.bottom }; }
function Si(e) { let t = e.visualViewport; return t ? { left: 0, right: t.width, top: 0, bottom: t.height } : { left: 0, right: e.innerWidth, top: 0, bottom: e.innerHeight }; }
function Ci(e, t) { let n = t.width / e.offsetWidth, r = t.height / e.offsetHeight; return (n > .995 && n < 1.005 || !isFinite(n) || Math.abs(t.width - e.offsetWidth) < 1) && (n = 1), (r > .995 && r < 1.005 || !isFinite(r) || Math.abs(t.height - e.offsetHeight) < 1) && (r = 1), { scaleX: n, scaleY: r }; }
function wi(e, t, n, r, i, a, o, s) { let c = e.ownerDocument, l = c.defaultView || window; for (let u = e, d = !1; u && !d;)
    if (u.nodeType == 1) {
        let e, f = u == c.body, p = 1, m = 1;
        if (f)
            e = Si(l);
        else {
            if (/^(fixed|sticky)$/.test(getComputedStyle(u).position) && (d = !0), u.scrollHeight <= u.clientHeight && u.scrollWidth <= u.clientWidth) {
                u = u.assignedSlot || u.parentNode;
                continue;
            }
            let t = u.getBoundingClientRect();
            ({ scaleX: p, scaleY: m } = Ci(u, t)), e = { left: t.left, right: t.left + u.clientWidth * p, top: t.top, bottom: t.top + u.clientHeight * m };
        }
        let h = 0, g = 0;
        if (i == `nearest`)
            t.top < e.top + o ? (g = t.top - (e.top + o), n > 0 && t.bottom > e.bottom + g && (g = t.bottom - e.bottom + o)) : t.bottom > e.bottom - o && (g = t.bottom - e.bottom + o, n < 0 && t.top - g < e.top && (g = t.top - (e.top + o)));
        else {
            let r = t.bottom - t.top, a = e.bottom - e.top;
            g = (i == `center` && r <= a ? t.top + r / 2 - a / 2 : i == `start` || i == `center` && n < 0 ? t.top - o : t.bottom - a + o) - e.top;
        }
        if (r == `nearest` ? t.left < e.left + a ? (h = t.left - (e.left + a), n > 0 && t.right > e.right + h && (h = t.right - e.right + a)) : t.right > e.right - a && (h = t.right - e.right + a, n < 0 && t.left < e.left + h && (h = t.left - (e.left + a))) : h = (r == `center` ? t.left + (t.right - t.left) / 2 - (e.right - e.left) / 2 : r == `start` == s ? t.left - a : t.right - (e.right - e.left) + a) - e.left, h || g) {
            if (f)
                l.scrollBy(h, g);
            else {
                let e = 0, n = 0;
                if (g) {
                    let e = u.scrollTop;
                    u.scrollTop += g / m, n = (u.scrollTop - e) * m;
                }
                if (h) {
                    let t = u.scrollLeft;
                    u.scrollLeft += h / p, e = (u.scrollLeft - t) * p;
                }
                t = { left: t.left - e, top: t.top - n, right: t.right - e, bottom: t.bottom - n }, e && Math.abs(e - h) < 1 && (r = `nearest`), n && Math.abs(n - g) < 1 && (i = `nearest`);
            }
        }
        if (f)
            break;
        (t.top < e.top || t.bottom > e.bottom || t.left < e.left || t.right > e.right) && (t = { left: Math.max(t.left, e.left), right: Math.min(t.right, e.right), top: Math.max(t.top, e.top), bottom: Math.min(t.bottom, e.bottom) }), u = u.assignedSlot || u.parentNode;
    }
    else if (u.nodeType == 11)
        u = u.host;
    else
        break; }
function Ti(e, t = !0) { let n = e.ownerDocument, r = null, i = null; for (let a = e.parentNode; a && !(a == n.body || (!t || r) && i);)
    if (a.nodeType == 1)
        !i && a.scrollHeight > a.clientHeight && (i = a), t && !r && a.scrollWidth > a.clientWidth && (r = a), a = a.assignedSlot || a.parentNode;
    else if (a.nodeType == 11)
        a = a.host;
    else
        break; return { x: r, y: i }; }
var Ei = class {
    constructor() { this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0; }
    eq(e) { return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset; }
    setRange(e) { let { anchorNode: t, focusNode: n } = e; this.set(t, Math.min(e.anchorOffset, t ? bi(t) : 0), n, Math.min(e.focusOffset, n ? bi(n) : 0)); }
    set(e, t, n, r) { this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r; }
};
function Di(e) { let t = []; for (let n = e; n; n = n.nodeType == 11 ? n.host : n.parentNode)
    n.nodeType == 1 && t.push({ node: n, left: n.scrollLeft, top: n.scrollTop }); return t; }
function Oi(e, t = !0) { for (let { node: n, left: r, top: i } of e)
    t && n.scrollTop != i && (n.scrollTop = i), n.scrollLeft != r && (n.scrollLeft = r); }
var ki = null;
B.safari && B.safari_version >= 26 && (ki = !1);
function Ai(e) { if (e.setActive)
    return e.setActive(); if (ki)
    return e.focus(ki); let t = Di(e); e.focus(ki == null ? { get preventScroll() { return ki = { preventScroll: !0 }, !0; } } : void 0), ki || (ki = !1, Oi(t)); }
var ji;
function Mi(e, t, n = t) { let r = ji ||= document.createRange(); return r.setEnd(e, n), r.setStart(e, t), r; }
function V(e, t, n, r) { let i = { key: t, code: t, keyCode: n, which: n, cancelable: !0 }; r && ({ altKey: i.altKey, ctrlKey: i.ctrlKey, shiftKey: i.shiftKey, metaKey: i.metaKey } = r); let a = new KeyboardEvent(`keydown`, i); a.synthetic = !0, e.dispatchEvent(a); let o = new KeyboardEvent(`keyup`, i); return o.synthetic = !0, e.dispatchEvent(o), a.defaultPrevented || o.defaultPrevented; }
function Ni(e) { for (; e;) {
    if (e && (e.nodeType == 9 || e.nodeType == 11 && e.host))
        return e;
    e = e.assignedSlot || e.parentNode;
} return null; }
function Pi(e, t) { let n = t.focusNode, r = t.focusOffset; if (!n || t.anchorNode != n || t.anchorOffset != r)
    return !1; for (r = Math.min(r, bi(n));;)
    if (r) {
        if (n.nodeType != 1)
            return !1;
        let e = n.childNodes[r - 1];
        e.contentEditable == `false` ? r-- : (n = e, r = bi(n));
    }
    else if (n == e)
        return !0;
    else
        r = _i(n), n = n.parentNode; }
function Fi(e) { return e instanceof Window ? e.pageYOffset > Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4) : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4); }
function Ii(e, t) { for (let n = e, r = t;;)
    if (n.nodeType == 3 && r > 0)
        return { node: n, offset: r };
    else if (n.nodeType == 1 && r > 0) {
        if (n.contentEditable == `false`)
            return null;
        n = n.childNodes[r - 1], r = bi(n);
    }
    else if (n.parentNode && !vi(n))
        r = _i(n), n = n.parentNode;
    else
        return null; }
function Li(e, t) { for (let n = e, r = t;;)
    if (n.nodeType == 3 && r < n.nodeValue.length)
        return { node: n, offset: r };
    else if (n.nodeType == 1 && r < n.childNodes.length) {
        if (n.contentEditable == `false`)
            return null;
        n = n.childNodes[r], r = 0;
    }
    else if (n.parentNode && !vi(n))
        r = _i(n) + 1, n = n.parentNode;
    else
        return null; }
var Ri = class e {
    constructor(e, t, n = !0) { this.node = e, this.offset = t, this.precise = n; }
    static before(t, n) { return new e(t.parentNode, _i(t), n); }
    static after(t, n) { return new e(t.parentNode, _i(t) + 1, n); }
}, zi = (function (e) { return e[e.LTR = 0] = `LTR`, e[e.RTL = 1] = `RTL`, e; })(zi ||= {}), Bi = zi.LTR, Vi = zi.RTL;
function Hi(e) { let t = []; for (let n = 0; n < e.length; n++)
    t.push(1 << e[n]); return t; }
var Ui = Hi(`88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008`), Wi = Hi(`4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333`), Gi = Object.create(null), Ki = [];
for (let e of [`()`, `[]`, `{}`]) {
    let t = e.charCodeAt(0), n = e.charCodeAt(1);
    Gi[t] = n, Gi[n] = -t;
}
function qi(e) { return e <= 247 ? Ui[e] : 1424 <= e && e <= 1524 ? 2 : 1536 <= e && e <= 1785 ? Wi[e - 1536] : 1774 <= e && e <= 2220 ? 4 : 8192 <= e && e <= 8204 ? 256 : 64336 <= e && e <= 65023 ? 4 : 1; }
var Ji = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/, Yi = class {
    get dir() { return this.level % 2 ? Vi : Bi; }
    constructor(e, t, n) { this.from = e, this.to = t, this.level = n; }
    side(e, t) { return this.dir == t == e ? this.to : this.from; }
    forward(e, t) { return e == (this.dir == t); }
    static find(e, t, n, r) { let i = -1; for (let a = 0; a < e.length; a++) {
        let o = e[a];
        if (o.from <= t && o.to >= t) {
            if (o.level == n)
                return a;
            (i < 0 || (r == 0 ? e[i].level > o.level : r < 0 ? o.from < t : o.to > t)) && (i = a);
        }
    } if (i < 0)
        throw RangeError(`Index out of range`); return i; }
};
function Xi(e, t) { if (e.length != t.length)
    return !1; for (let n = 0; n < e.length; n++) {
    let r = e[n], i = t[n];
    if (r.from != i.from || r.to != i.to || r.direction != i.direction || !Xi(r.inner, i.inner))
        return !1;
} return !0; }
var Zi = [];
function Qi(e, t, n, r, i) { for (let a = 0; a <= r.length; a++) {
    let o = a ? r[a - 1].to : t, s = a < r.length ? r[a].from : n, c = a ? 256 : i;
    for (let t = o, n = c, r = c; t < s; t++) {
        let i = qi(e.charCodeAt(t));
        i == 512 ? i = n : i == 8 && r == 4 && (i = 16), Zi[t] = i == 4 ? 2 : i, i & 7 && (r = i), n = i;
    }
    for (let e = o, t = c, r = c; e < s; e++) {
        let i = Zi[e];
        if (i == 128)
            e < s - 1 && t == Zi[e + 1] && t & 24 ? i = Zi[e] = t : Zi[e] = 256;
        else if (i == 64) {
            let i = e + 1;
            for (; i < s && Zi[i] == 64;)
                i++;
            let a = e && t == 8 || i < n && Zi[i] == 8 ? r == 1 ? 1 : 8 : 256;
            for (let t = e; t < i; t++)
                Zi[t] = a;
            e = i - 1;
        }
        else
            i == 8 && r == 1 && (Zi[e] = 1);
        t = i, i & 7 && (r = i);
    }
} }
function $i(e, t, n, r, i) { let a = i == 1 ? 2 : 1; for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
    let l = o ? r[o - 1].to : t, u = o < r.length ? r[o].from : n;
    for (let t = l, n, r, o; t < u; t++)
        if (r = Gi[n = e.charCodeAt(t)]) {
            if (r < 0) {
                for (let e = s - 3; e >= 0; e -= 3)
                    if (Ki[e + 1] == -r) {
                        let n = Ki[e + 2], r = n & 2 ? i : n & 4 ? n & 1 ? a : i : 0;
                        r && (Zi[t] = Zi[Ki[e]] = r), s = e;
                        break;
                    }
            }
            else if (Ki.length == 189)
                break;
            else
                Ki[s++] = t, Ki[s++] = n, Ki[s++] = c;
        }
        else if ((o = Zi[t]) == 2 || o == 1) {
            let e = o == i;
            c = +!e;
            for (let t = s - 3; t >= 0; t -= 3) {
                let n = Ki[t + 2];
                if (n & 2)
                    break;
                if (e)
                    Ki[t + 2] |= 2;
                else {
                    if (n & 4)
                        break;
                    Ki[t + 2] |= 4;
                }
            }
        }
} }
function ea(e, t, n, r) { for (let i = 0, a = r; i <= n.length; i++) {
    let o = i ? n[i - 1].to : e, s = i < n.length ? n[i].from : t;
    for (let c = o; c < s;) {
        let o = Zi[c];
        if (o == 256) {
            let o = c + 1;
            for (;;)
                if (o == s) {
                    if (i == n.length)
                        break;
                    o = n[i++].to, s = i < n.length ? n[i].from : t;
                }
                else if (Zi[o] == 256)
                    o++;
                else
                    break;
            let l = a == 1, u = l == ((o < t ? Zi[o] : r) == 1) ? l ? 1 : 2 : r;
            for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c;)
                t == a && (t = n[--r].from, a = r ? n[r - 1].to : e), Zi[--t] = u;
            c = o;
        }
        else
            a = o, c++;
    }
} }
function ta(e, t, n, r, i, a, o) { let s = r % 2 ? 2 : 1; if (r % 2 == i % 2)
    for (let c = t, l = 0; c < n;) {
        let t = !0, u = !1;
        if (l == a.length || c < a[l].from) {
            let e = Zi[c];
            e != s && (t = !1, u = e == 16);
        }
        let d = !t && s == 1 ? [] : null, f = t ? r : r + 1, p = c;
        run: for (;;)
            if (l < a.length && p == a[l].from) {
                if (u)
                    break run;
                let m = a[l];
                if (!t)
                    for (let e = m.to, t = l + 1;;) {
                        if (e == n)
                            break run;
                        if (t < a.length && a[t].from == e)
                            e = a[t++].to;
                        else if (Zi[e] == s)
                            break run;
                        else
                            break;
                    }
                l++, d ? d.push(m) : (m.from > c && o.push(new Yi(c, m.from, f)), na(e, m.direction == Bi == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.to), p = m.to;
            }
            else if (p == n || (t ? Zi[p] != s : Zi[p] == s))
                break;
            else
                p++;
        d ? ta(e, c, p, r + 1, i, d, o) : c < p && o.push(new Yi(c, p, f)), c = p;
    }
else
    for (let c = n, l = a.length; c > t;) {
        let n = !0, u = !1;
        if (!l || c > a[l - 1].to) {
            let e = Zi[c - 1];
            e != s && (n = !1, u = e == 16);
        }
        let d = !n && s == 1 ? [] : null, f = n ? r : r + 1, p = c;
        run: for (;;)
            if (l && p == a[l - 1].to) {
                if (u)
                    break run;
                let m = a[--l];
                if (!n)
                    for (let e = m.from, n = l;;) {
                        if (e == t)
                            break run;
                        if (n && a[n - 1].to == e)
                            e = a[--n].from;
                        else if (Zi[e - 1] == s)
                            break run;
                        else
                            break;
                    }
                d ? d.push(m) : (m.to < c && o.push(new Yi(m.to, c, f)), na(e, m.direction == Bi == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.from), p = m.from;
            }
            else if (p == t || (n ? Zi[p - 1] != s : Zi[p - 1] == s))
                break;
            else
                p--;
        d ? ta(e, p, c, r + 1, i, d, o) : p < c && o.push(new Yi(p, c, f)), c = p;
    } }
function na(e, t, n, r, i, a, o) { let s = t % 2 ? 2 : 1; Qi(e, i, a, r, s), $i(e, i, a, r, s), ea(i, a, r, s), ta(e, i, a, t, n, r, o); }
function ra(e, t, n) { if (!e)
    return [new Yi(0, 0, +(t == Vi))]; if (t == Bi && !n.length && !Ji.test(e))
    return ia(e.length); if (n.length)
    for (; e.length > Zi.length;)
        Zi[Zi.length] = 256; let r = [], i = t == Bi ? 0 : 1; return na(e, i, i, n, 0, e.length, r), r; }
function ia(e) { return [new Yi(0, e, 0)]; }
var aa = ``;
function oa(e, t, n, r, i) { let a = r.head - e.from, o = Yi.find(t, a, r.bidiLevel ?? -1, r.assoc), s = t[o], c = s.side(i, n); if (a == c) {
    let e = o += i ? 1 : -1;
    if (e < 0 || e >= t.length)
        return null;
    s = t[o = e], a = s.side(!i, n), c = s.side(i, n);
} let l = an(e.text, a, s.forward(i, n)); (l < s.from || l > s.to) && (l = c), aa = e.text.slice(Math.min(a, l), Math.max(a, l)); let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)]; return u && l == c && u.level + +!i < s.level ? R.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level) : R.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level); }
function sa(e, t, n) { for (let r = t; r < n; r++) {
    let t = qi(e.charCodeAt(r));
    if (t == 1)
        return Bi;
    if (t == 2 || t == 4)
        return Vi;
} return Bi; }
var ca = z.define(), la = z.define(), ua = z.define(), da = z.define(), fa = z.define(), pa = z.define(), ma = z.define(), ha = z.define(), ga = z.define(), _a = z.define({ combine: e => e.some(e => e) }), va = z.define({ combine: e => e.some(e => e) }), ya = z.define(), ba = class e {
    constructor(e, t, n, r, i, a = !1) { this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = i, this.isSnapshot = a; }
    map(t) { return t.empty ? this : new e(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot); }
    clip(t) { return this.range.to <= t.doc.length ? this : new e(R.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot); }
}, xa = Kn.define({ map: (e, t) => e.map(t) }), Sa = Kn.define();
function Ca(e, t, n) { let r = e.facet(da); r.length ? r[0](t) : window.onerror && window.onerror(String(t), n, void 0, void 0, t) || (n ? console.error(n + `:`, t) : console.error(t)); }
var wa = z.define({ combine: e => !e.length || e[0] }), Ta = 0, Ea = z.define({ combine(e) { return e.filter((t, n) => { for (let r = 0; r < n; r++)
        if (e[r].plugin == t.plugin)
            return !1; return !0; }); } }), Da = class e {
    constructor(e, t, n, r, i) { this.id = e, this.create = t, this.domEventHandlers = n, this.domEventObservers = r, this.baseExtensions = i(this), this.extension = this.baseExtensions.concat(Ea.of({ plugin: this, arg: void 0 })); }
    of(e) { return this.baseExtensions.concat(Ea.of({ plugin: this, arg: e })); }
    static define(t, n) { let { eventHandlers: r, eventObservers: i, provide: a, decorations: o } = n || {}; return new e(Ta++, t, r, i, e => { let t = []; return o && t.push(ja.of(t => { let n = t.plugin(e); return n ? o(n) : ii.none; })), a && t.push(a(e)), t; }); }
    static fromClass(t, n) { return e.define((e, n) => new t(e, n), n); }
}, Oa = class {
    constructor(e) { this.spec = e, this.mustUpdate = null, this.value = null; }
    get plugin() { return this.spec && this.spec.plugin; }
    update(e) { if (!this.value) {
        if (this.spec)
            try {
                this.value = this.spec.plugin.create(e, this.spec.arg);
            }
            catch (t) {
                Ca(e.state, t, `CodeMirror plugin crashed`), this.deactivate();
            }
    }
    else if (this.mustUpdate) {
        let e = this.mustUpdate;
        if (this.mustUpdate = null, this.value.update)
            try {
                this.value.update(e);
            }
            catch (t) {
                if (Ca(e.state, t, `CodeMirror plugin crashed`), this.value.destroy)
                    try {
                        this.value.destroy();
                    }
                    catch { }
                this.deactivate();
            }
    } return this; }
    destroy(e) { if (this.value?.destroy)
        try {
            this.value.destroy();
        }
        catch (t) {
            Ca(e.state, t, `CodeMirror plugin crashed`);
        } }
    deactivate() { this.spec = this.value = null; }
}, ka = z.define(), Aa = z.define(), ja = z.define(), Ma = z.define(), Na = z.define(), Pa = z.define(), Fa = z.define();
function Ia(e, t) { let n = e.state.facet(Fa); if (!n.length)
    return n; let r = n.map(t => t instanceof Function ? t(e) : t), i = []; return mr.spans(r, t.from, t.to, { point() { }, span(e, n, r, a) { let o = e - t.from, s = n - t.from, c = i; for (let e = r.length - 1; e >= 0; e--, a--) {
        let n = r[e].spec.bidiIsolate, i;
        if (n ??= sa(t.text, o, s), a > 0 && c.length && (i = c[c.length - 1]).to == o && i.direction == n)
            i.to = s, c = i.inner;
        else {
            let e = { from: o, to: s, direction: n, inner: [] };
            c.push(e), c = e.inner;
        }
    } } }), i; }
var La = z.define();
function Ra(e) { let t = 0, n = 0, r = 0, i = 0; for (let a of e.state.facet(La)) {
    let o = a(e);
    o && (o.left != null && (t = Math.max(t, o.left)), o.right != null && (n = Math.max(n, o.right)), o.top != null && (r = Math.max(r, o.top)), o.bottom != null && (i = Math.max(i, o.bottom)));
} return { left: t, right: n, top: r, bottom: i }; }
var za = z.define(), Ba = class e {
    constructor(e, t, n, r) { this.fromA = e, this.toA = t, this.fromB = n, this.toB = r; }
    join(t) { return new e(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB)); }
    addToSet(e) { let t = e.length, n = this; for (; t > 0; t--) {
        let r = e[t - 1];
        if (!(r.fromA > n.toA)) {
            if (r.toA < n.fromA)
                break;
            n = n.join(r), e.splice(t - 1, 1);
        }
    } return e.splice(t, 0, n), e; }
    static extendWithRanges(t, n) { if (n.length == 0)
        return t; let r = []; for (let i = 0, a = 0, o = 0;;) {
        let s = i < t.length ? t[i].fromB : 1e9, c = a < n.length ? n[a] : 1e9, l = Math.min(s, c);
        if (l == 1e9)
            break;
        let u = l + o, d = l, f = u;
        for (;;)
            if (a < n.length && n[a] <= d) {
                let e = n[a + 1];
                a += 2, d = Math.max(d, e);
                for (let e = i; e < t.length && t[e].fromB <= d; e++)
                    o = t[e].toA - t[e].toB;
                f = Math.max(f, e + o);
            }
            else if (i < t.length && t[i].fromB <= d) {
                let e = t[i++];
                d = Math.max(d, e.toB), f = Math.max(f, e.toA), o = e.toA - e.toB;
            }
            else
                break;
        r.push(new e(u, f, l, d));
    } return r; }
}, Va = class e {
    constructor(e, t, n) { this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = ln.empty(this.startState.doc.length); for (let e of n)
        this.changes = this.changes.compose(e.changes); let r = []; this.changes.iterChangedRanges((e, t, n, i) => r.push(new Ba(e, t, n, i))), this.changedRanges = r; }
    static create(t, n, r) { return new e(t, n, r); }
    get viewportChanged() { return (this.flags & 4) > 0; }
    get viewportMoved() { return (this.flags & 8) > 0; }
    get heightChanged() { return (this.flags & 2) > 0; }
    get geometryChanged() { return this.docChanged || (this.flags & 18) > 0; }
    get focusChanged() { return (this.flags & 1) > 0; }
    get docChanged() { return !this.changes.empty; }
    get selectionSet() { return this.transactions.some(e => e.selection); }
    get empty() { return this.flags == 0 && this.transactions.length == 0; }
}, Ha = [], Ua = class {
    constructor(e, t, n = 0) { this.dom = e, this.length = t, this.flags = n, this.parent = null, e.cmTile = this; }
    get breakAfter() { return this.flags & 1; }
    get children() { return Ha; }
    isWidget() { return !1; }
    get isHidden() { return !1; }
    isComposite() { return !1; }
    isLine() { return !1; }
    isText() { return !1; }
    isBlock() { return !1; }
    get domAttrs() { return null; }
    sync(e) { if (this.flags |= 2, this.flags & 4) {
        this.flags &= -5;
        let e = this.domAttrs;
        e && $r(this.dom, e);
    } }
    toString() { return this.constructor.name + (this.children.length ? `(${this.children})` : ``) + (this.breakAfter ? `#` : ``); }
    destroy() { this.parent = null; }
    setDOM(e) { this.dom = e, e.cmTile = this; }
    get posAtStart() { return this.parent ? this.parent.posBefore(this) : 0; }
    get posAtEnd() { return this.posAtStart + this.length; }
    posBefore(e, t = this.posAtStart) { let n = t; for (let t of this.children) {
        if (t == e)
            return n;
        n += t.length + t.breakAfter;
    } throw RangeError(`Invalid child in posBefore`); }
    posAfter(e) { return this.posBefore(e) + e.length; }
    covers(e) { return !0; }
    coordsIn(e, t, n) { return null; }
    domPosFor(e, t) { let n = _i(this.dom), r = this.length ? e > 0 : t > 0; return new Ri(this.parent.dom, n + +!!r, e == 0 || e == this.length); }
    markDirty(e) { this.flags &= -3, e && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1); }
    get overrideDOMText() { return null; }
    get root() { for (let e = this; e; e = e.parent)
        if (e instanceof Ka)
            return e; return null; }
    static get(e) { return e.cmTile; }
}, Wa = class extends Ua {
    constructor(e) { super(e, 0), this._children = []; }
    isComposite() { return !0; }
    get children() { return this._children; }
    get lastChild() { return this.children.length ? this.children[this.children.length - 1] : null; }
    append(e) { this.children.push(e), e.parent = this; }
    sync(e) { if (this.flags & 2)
        return; super.sync(e); let t = this.dom, n = null, r, i = e?.node == t ? e : null, a = 0; for (let o of this.children) {
        if (o.sync(e), a += o.length + o.breakAfter, r = n ? n.nextSibling : t.firstChild, i && r != o.dom && (i.written = !0), o.dom.parentNode == t)
            for (; r && r != o.dom;)
                r = Ga(r);
        else
            t.insertBefore(o.dom, r);
        n = o.dom;
    } for (r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0); r;)
        r = Ga(r); this.length = a; }
};
function Ga(e) { let t = e.nextSibling; return e.parentNode.removeChild(e), t; }
var Ka = class extends Wa {
    constructor(e, t) { super(t), this.view = e; }
    owns(e) { for (; e; e = e.parent)
        if (e == this)
            return !0; return !1; }
    isBlock() { return !0; }
    nearest(e) { for (;;) {
        if (!e)
            return null;
        let t = Ua.get(e);
        if (t && this.owns(t))
            return t;
        e = e.parentNode;
    } }
    blockTiles(e) { for (let t = [], n = this, r = 0, i = 0;;)
        if (r == n.children.length) {
            if (!t.length)
                return;
            n = n.parent, n.breakAfter && i++, r = t.pop();
        }
        else {
            let a = n.children[r++];
            if (a instanceof qa)
                t.push(r), n = a, r = 0;
            else {
                let t = i + a.length, n = e(a, i);
                if (n !== void 0)
                    return n;
                i = t + a.breakAfter;
            }
        } }
    resolveBlock(e, t) { let n, r = -1, i, a = -1; if (this.blockTiles((o, s) => { let c = s + o.length; if (e >= s && e <= c) {
        if (o.isWidget() && t >= -1 && t <= 1) {
            if (o.flags & 32)
                return !0;
            o.flags & 16 && (n = void 0);
        }
        (s < e || e == c && (t < -1 ? o.length : o.covers(1))) && (!n || !o.isWidget() && n.isWidget()) && (n = o, r = e - s), (c > e || e == s && (t > 1 ? o.length : o.covers(-1))) && (!i || !o.isWidget() && i.isWidget()) && (i = o, a = e - s);
    } }), !n && !i)
        throw Error(`No tile at position ` + e); return n && t < 0 || !i ? { tile: n, offset: r } : { tile: i, offset: a }; }
}, qa = class e extends Wa {
    constructor(e, t) { super(e), this.wrapper = t; }
    isBlock() { return !0; }
    covers(e) { return this.children.length ? e < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1; }
    get domAttrs() { return this.wrapper.attributes; }
    static of(t, n) { let r = new e(n || document.createElement(t.tagName), t); return n || (r.flags |= 4), r; }
}, Ja = class e extends Wa {
    constructor(e, t) { super(e), this.attrs = t; }
    isLine() { return !0; }
    static start(t, n, r) { let i = new e(n || document.createElement(`div`), t); return (!n || !r) && (i.flags |= 4), i; }
    get domAttrs() { return this.attrs; }
    resolveInline(e, t, n) { let r = null, i = -1, a = null, o = -1; function s(e, c) { for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
        let d = e.children[l], f = u + d.length;
        f >= c && (d.isComposite() ? s(d, c - u) : (!a || a.isHidden && (t > 0 && !(a.flags & 32) || n && Xa(a, d))) && (f > c || d.flags & 32 && t <= 1) ? (a = d, o = c - u) : (u < c || d.flags & 16 && !d.isHidden && t >= -1) && (r = d, i = c - u)), u = f;
    } } s(this, e); let c = (t < 0 ? r : a) || r || a; return c ? { tile: c, offset: c == r ? i : o } : null; }
    coordsIn(e, t, n) { let r = this.resolveInline(e, t, !0); return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : Ya(this); }
    domIn(e, t) { let n = this.resolveInline(e, t); if (n) {
        let { tile: e, offset: r } = n;
        if (this.dom.contains(e.dom))
            return e.isText() ? new Ri(e.dom, Math.min(e.dom.nodeValue.length, r)) : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t);
        let i = n.tile.parent, a = !1;
        for (let e of i.children) {
            if (a)
                return new Ri(e.dom, 0);
            e == n.tile && (a = !0);
        }
    } return new Ri(this.dom, 0); }
};
function Ya(e) { let t = e.dom.lastChild; if (!t)
    return e.dom.getBoundingClientRect(); let n = hi(t); return n[n.length - 1] || null; }
function Xa(e, t) { let n = e.coordsIn(0, 1), r = t.coordsIn(0, 1); return n && r && r.top < n.bottom; }
var Za = class e extends Wa {
    constructor(e, t) { super(e), this.mark = t; }
    get domAttrs() { return this.mark.attrs; }
    static of(t, n) { let r = new e(n || document.createElement(t.tagName), t); return n || (r.flags |= 4), r; }
}, Qa = class e extends Ua {
    constructor(e, t) { super(e, t.length), this.text = t; }
    sync(e) { this.flags & 2 || (super.sync(e), this.dom.nodeValue != this.text && (e && e.node == this.dom && (e.written = !0), this.dom.nodeValue = this.text)); }
    isText() { return !0; }
    toString() { return JSON.stringify(this.text); }
    coordsIn(e, t, n) { let r = this.dom.nodeValue.length; e > r && (e = r); let i = e, a = e, o = 0; e == 0 && t < 0 || e == r && t >= 0 ? B.chrome || B.gecko || (e ? (i--, o = 1) : a < r && (a++, o = -1)) : t < 0 ? i-- : a < r && a++; let s = Mi(this.dom, i, a).getClientRects(); if (!s.length)
        return null; let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1]; return B.safari && !o && c.width == 0 && (c = Array.prototype.find.call(s, e => e.width) || c), n == null ? c : xi(c, (o ? o > 0 : t < 0) == n); }
    static of(t, n) { let r = new e(n || document.createTextNode(t), t); return n || (r.flags |= 2), r; }
}, $a = class e extends Ua {
    constructor(e, t, n, r) { super(e, t, r), this.widget = n; }
    isWidget() { return !0; }
    get isHidden() { return this.widget.isHidden; }
    covers(e) { return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0; }
    coordsIn(e, t) { return this.coordsInWidget(e, t, !1); }
    coordsInWidget(e, t, n) { let r = this.widget.coordsAt(this.dom, e, t); if (r)
        return r; if (n)
        return xi(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0); {
        let t = this.dom.getClientRects(), n = null;
        if (!t.length)
            return null;
        let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0;
        for (let i = r ? t.length - 1 : 0; n = t[i], !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom); i += r ? -1 : 1)
            ;
        return xi(n, !r);
    } }
    get overrideDOMText() { if (!this.length)
        return qt.empty; let { root: e } = this; if (!e)
        return qt.empty; let t = this.posAtStart; return e.view.state.doc.slice(t, t + this.length); }
    destroy() { super.destroy(), this.widget.destroy(this.dom); }
    static of(t, n, r, i, a) { return a || (a = t.toDOM(n), t.editable || (a.contentEditable = `false`)), new e(a, r, t, i); }
}, eo = class extends Ua {
    constructor(e) { let t = document.createElement(`img`); t.className = `cm-widgetBuffer`, t.setAttribute(`aria-hidden`, `true`), super(t, 0, e); }
    get isHidden() { return !0; }
    get overrideDOMText() { return qt.empty; }
    coordsIn(e, t, n) { let r = this.dom.getBoundingClientRect(); return n == null ? r : xi(r, t > 0 == n); }
}, to = class {
    constructor(e) { this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = e; }
    advance(e, t, n) { let { tile: r, index: i, beforeBreak: a, parents: o } = this; for (; e || t > 0;)
        if (!r.isComposite()) {
            let t = r.length;
            if (i < t && e) {
                let a = Math.min(e, t - i);
                n && n.skip(r, i, i + a), e -= a, i += a;
            }
            if (i == t)
                a = !!r.breakAfter, { tile: r, index: i } = o.pop(), i++;
            else if (!e)
                break;
        }
        else if (a) {
            if (!e)
                break;
            n && n.break(), e--, a = !1;
        }
        else if (i == r.children.length) {
            if (!e && !o.length)
                break;
            n && n.leave(r), a = !!r.breakAfter, { tile: r, index: i } = o.pop(), i++;
        }
        else {
            let s = r.children[i], c = s.breakAfter;
            (t > 0 ? s.length <= e : s.length < e) && (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite) ? (a = !!c, i++, e -= s.length) : (o.push({ tile: r, index: i }), r = s, i = 0, n && s.isComposite() && n.enter(s));
        } return this.tile = r, this.index = i, this.beforeBreak = a, this; }
    get root() { return this.parents.length ? this.parents[0].tile : this.tile; }
}, no = class {
    constructor(e, t, n, r) { this.from = e, this.to = t, this.wrapper = n, this.rank = r; }
}, ro = class {
    constructor(e, t, n) { this.cache = e, this.root = t, this.blockWrappers = n, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0; }
    addText(e, t, n, r) { this.flushBuffer(); let i = this.ensureMarks(t, n), a = i.lastChild; if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
        this.cache.reused.set(a, 2);
        let t = i.children[i.children.length - 1] = new Qa(a.dom, a.text + e);
        t.parent = i;
    }
    else
        i.append(r || Qa.of(e, this.cache.find(Qa)?.dom)); this.pos += e.length, this.afterWidget = null; }
    addComposition(e, t) { let n = this.curLine; n.dom != t.line.dom && (n.setDOM(this.cache.reused.has(t.line) ? po(t.line.dom) : t.line.dom), this.cache.reused.set(t.line, 2)); let r = n; for (let e = t.marks.length - 1; e >= 0; e--) {
        let n = t.marks[e], i = r.lastChild;
        if (i instanceof Za && i.mark.eq(n.mark))
            i.dom != n.dom && i.setDOM(po(n.dom)), r = i;
        else {
            if (this.cache.reused.get(n)) {
                let e = Ua.get(n.dom);
                e && e.setDOM(po(n.dom));
            }
            let e = Za.of(n.mark, n.dom);
            r.append(e), r = e;
        }
        this.cache.reused.set(n, 2);
    } let i = Ua.get(e.text); i && this.cache.reused.set(i, 2); let a = new Qa(e.text, e.text.nodeValue); a.flags |= 8, this.pos = e.range.toB, r.append(a); }
    addInlineWidget(e, t, n) { let r = this.afterWidget && e.flags & 48 && (this.afterWidget.flags & 48) == (e.flags & 48); r || this.flushBuffer(); let i = this.ensureMarks(t, n); !r && !(e.flags & 16) && i.append(this.getBuffer(1)), i.append(e), this.pos += e.length, this.afterWidget = e; }
    addMark(e, t, n) { this.flushBuffer(), this.ensureMarks(t, n).append(e), this.pos += e.length, this.afterWidget = null; }
    addBlockWidget(e) { this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine(); }
    continueWidget(e) { let t = this.afterWidget || this.lastBlock; t.length += e, this.pos += e; }
    addLineStart(e, t) { e ||= uo; let n = Ja.start(e, t || this.cache.find(Ja)?.dom, !!t); this.getBlockPos().append(this.lastBlock = this.curLine = n); }
    addLine(e) { this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine(); }
    addBreak() { this.lastBlock.flags |= 1, this.endLine(), this.pos++; }
    addLineStartIfNotCovered(e) { this.blockPosCovered() || this.addLineStart(e); }
    ensureLine(e) { this.curLine || this.addLineStart(e); }
    ensureMarks(e, t) { let n = this.curLine; for (let r = e.length - 1; r >= 0; r--) {
        let i = e[r], a;
        if (t > 0 && (a = n.lastChild) && a instanceof Za && a.mark.eq(i))
            n = a, t--;
        else {
            let e = Za.of(i, this.cache.find(Za, e => e.mark.eq(i))?.dom);
            n.append(e), n = e, t = 0;
        }
    } return n; }
    endLine() { if (this.curLine) {
        this.flushBuffer();
        let e = this.curLine.lastChild;
        (!e || !co(this.curLine, !1) || e.dom.nodeName != `BR` && e.isWidget() && !(B.ios && co(this.curLine, !0))) && this.curLine.append(this.cache.findWidget(ho, 0, 32) || new $a(ho.toDOM(), 0, ho, 32)), this.curLine = this.afterWidget = null;
    } }
    updateBlockWrappers() { this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0); for (let e = this.wrappers.length - 1; e >= 0; e--)
        this.wrappers[e].to < this.pos && this.wrappers.splice(e, 1); for (let e = this.blockWrappers; e.value && e.from <= this.pos; e.next())
        if (e.to >= this.pos) {
            let t = e.rank * 102 + e.value.rank, n = new no(e.from, e.to, e.value, t), r = this.wrappers.length;
            for (; r > 0 && (this.wrappers[r - 1].rank - n.rank || this.wrappers[r - 1].to - n.to) < 0;)
                r--;
            this.wrappers.splice(r, 0, n);
        } this.wrapperPos = this.pos; }
    getBlockPos() { this.updateBlockWrappers(); let e = this.root; for (let t of this.wrappers) {
        let n = e.lastChild;
        if (t.from < this.pos && n instanceof qa && n.wrapper.eq(t.wrapper))
            e = n;
        else {
            let n = qa.of(t.wrapper, this.cache.find(qa, e => e.wrapper.eq(t.wrapper))?.dom);
            e.append(n), e = n;
        }
    } return e; }
    blockPosCovered() { let e = this.lastBlock; return e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0); }
    getBuffer(e) { let t = 2 | (e < 0 ? 16 : 32), n = this.cache.find(eo, void 0, 1); return n && (n.flags = t), n || new eo(t); }
    flushBuffer() { this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null); }
}, io = class {
    constructor(e) { this.skipCount = 0, this.text = ``, this.textOff = 0, this.cursor = e.iter(); }
    skip(e) { this.textOff + e <= this.text.length ? this.textOff += e : (this.skipCount += e - (this.text.length - this.textOff), this.text = ``, this.textOff = 0); }
    next(e) { if (this.textOff == this.text.length) {
        let { value: t, lineBreak: n, done: r } = this.cursor.next(this.skipCount);
        if (this.skipCount = 0, r)
            throw Error(`Ran out of text content when drawing inline views`);
        this.text = t;
        let i = this.textOff = Math.min(e, t.length);
        return n ? null : t.slice(0, i);
    } let t = Math.min(this.text.length, this.textOff + e), n = this.text.slice(this.textOff, t); return this.textOff = t, n; }
}, ao = [$a, Ja, Qa, Za, eo, qa, Ka];
for (let e = 0; e < ao.length; e++)
    ao[e].bucket = e;
var oo = class {
    constructor(e) { this.view = e, this.buckets = ao.map(() => []), this.index = ao.map(() => 0), this.reused = new Map; }
    add(e) { let t = e.constructor.bucket, n = this.buckets[t]; n.length < 6 ? n.push(e) : n[this.index[t] = (this.index[t] + 1) % 6] = e; }
    find(e, t, n = 2) { let r = e.bucket, i = this.buckets[r], a = this.index[r]; for (let e = 0; e < i.length; e++) {
        let o = (e + a) % i.length, s = i[o];
        if ((!t || t(s)) && !this.reused.has(s))
            return i.splice(o, 1), o < a && this.index[r]--, this.reused.set(s, n), s;
    } return null; }
    findWidget(e, t, n) { let r = this.buckets[0]; if (r.length)
        for (let i = 0, a = 0;; i++) {
            if (i == r.length) {
                if (a)
                    return null;
                a = 1, i = 0;
            }
            let o = r[i];
            if (!this.reused.has(o) && (a == 0 ? o.widget.compare(e) : o.widget.constructor == e.constructor && e.updateDOM(o.dom, this.view, o.widget)))
                return r.splice(i, 1), i < this.index[0] && this.index[0]--, o.widget == e && o.length == t && (o.flags & 497) == n ? (this.reused.set(o, 1), o) : (this.reused.set(o, 2), new $a(o.dom, t, e, o.flags & -498 | n));
        } }
    reuse(e) { return this.reused.set(e, 1), e; }
    maybeReuse(e, t = 2) { if (!this.reused.has(e))
        return this.reused.set(e, t), e.dom; }
    clear() { for (let e = 0; e < this.buckets.length; e++)
        this.buckets[e].length = this.index[e] = 0; }
}, so = class {
    constructor(e, t, n, r, i) { this.view = e, this.decorations = r, this.disallowBlockEffectsFor = i, this.openWidget = !1, this.openMarks = 0, this.cache = new oo(e), this.text = new io(e.state.doc), this.builder = new ro(this.cache, new Ka(e, e.contentDOM), mr.iter(n)), this.cache.reused.set(t, 2), this.old = new to(t), this.reuseWalker = { skip: (e, t, n) => { if (this.cache.add(e), e.isComposite())
            return !1; }, enter: e => this.cache.add(e), leave: () => { }, break: () => { } }; }
    run(e, t) { let n = t && this.getCompositionContext(t.text); for (let r = 0, i = 0, a = 0;;) {
        let o = a < e.length ? e[a++] : null, s = o ? o.fromA : this.old.root.length;
        if (s > r) {
            let e = s - r;
            this.preserve(e, !a, !o), r = s, i += e;
        }
        if (!o)
            break;
        t && o.fromA <= t.range.fromA && o.toA >= t.range.toA ? (this.forward(o.fromA, t.range.fromA, t.range.fromA < t.range.toA ? 1 : -1), this.emit(i, t.range.fromB), this.builder.flushBuffer(), this.cache.clear(), this.builder.addComposition(t, n), this.text.skip(t.range.toB - t.range.fromB), this.forward(t.range.fromA, o.toA), this.emit(t.range.toB, o.toB)) : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)), i = o.toB, r = o.toA;
    } return this.builder.curLine && this.builder.endLine(), this.builder.root; }
    preserve(e, t, n) { let r = fo(this.old), i = this.openMarks; this.old.advance(e, n ? 1 : -1, { skip: (e, t, n) => { if (e.isWidget()) {
            if (this.openWidget)
                this.builder.continueWidget(n - t);
            else {
                let a = n > 0 || t < e.length ? $a.of(e.widget, this.view, n - t, e.flags & 496, this.cache.maybeReuse(e)) : this.cache.reuse(e);
                a.flags & 256 ? (a.flags &= -2, this.builder.addBlockWidget(a)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(a, r, i), i = r.length);
            }
        }
        else if (e.isText())
            this.builder.ensureLine(null), !t && n == e.length && !this.cache.reused.has(e) ? this.builder.addText(e.text, r, i, this.cache.reuse(e)) : (this.cache.add(e), this.builder.addText(e.text.slice(t, n), r, i)), i = r.length;
        else if (e.isLine())
            e.flags &= -2, this.cache.reused.set(e, 1), this.builder.addLine(e);
        else if (e instanceof eo)
            this.cache.add(e);
        else if (e instanceof Za)
            this.builder.ensureLine(null), this.builder.addMark(e, r, i), this.cache.reused.set(e, 1), i = r.length;
        else
            return !1; this.openWidget = !1; }, enter: e => { e.isLine() ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e)) : (this.cache.add(e), e instanceof Za && r.unshift(e.mark)), this.openWidget = !1; }, leave: e => { e.isLine() ? r.length &&= i = 0 : e instanceof Za && (r.shift(), i = Math.min(i, r.length)); }, break: () => { this.builder.addBreak(), this.openWidget = !1; } }), this.text.skip(e); }
    emit(e, t) { let n = null, r = this.builder, i = -1, a = mr.spans(this.decorations, e, t, { point: (e, t, a, o, s, c) => { if (a instanceof si) {
            if (this.disallowBlockEffectsFor[c]) {
                if (a.block)
                    throw RangeError(`Block decorations may not be specified via plugins`);
                if (t > this.view.state.doc.lineAt(e).to)
                    throw RangeError(`Decorations that replace line breaks may not be specified via plugins`);
            }
            if (i = o.length, s > o.length)
                r.continueWidget(t - e);
            else {
                let i = a.widget || (a.block ? mo.block : mo.inline), c = lo(a), l = this.cache.findWidget(i, t - e, c) || $a.of(i, this.view, t - e, c);
                a.block ? (a.startSide > 0 && r.addLineStartIfNotCovered(n), r.addBlockWidget(l)) : (r.ensureLine(n), r.addInlineWidget(l, o, s));
            }
            n = null;
        }
        else
            n = H(n, a); t > e && this.text.skip(t - e); }, span: (e, t, a, o) => { for (let i = e; i < t;) {
            let s = this.text.next(Math.min(512, t - i));
            s == null ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++) : (r.ensureLine(n), r.addText(s, a, i == e ? o : a.length), i += s.length), n = null;
        } i = a.length; } }); i > -1 && (this.openWidget = a > i), this.openWidget || r.addLineStartIfNotCovered(n), this.openMarks = a; }
    forward(e, t, n = 1) { t - e <= 10 ? this.old.advance(t - e, n, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(t - e - 10, -1), this.old.advance(5, n, this.reuseWalker)); }
    getCompositionContext(e) { let t = [], n = null; for (let r = e.parentNode;; r = r.parentNode) {
        let e = Ua.get(r);
        if (r == this.view.contentDOM)
            break;
        e instanceof Za ? t.push(e) : e?.isLine() ? n = e : e instanceof qa || (r.nodeName == `DIV` && !n && r != this.view.contentDOM ? n = new Ja(r, uo) : n || t.push(Za.of(new ai({ tagName: r.nodeName.toLowerCase(), attributes: ti(r) }), r)));
    } return { line: n, marks: t }; }
};
function co(e, t) { let n = e => { for (let r of e.children)
    if ((t ? r.isText() : r.length) || n(r))
        return !0; return !1; }; return n(e); }
function lo(e) { let t = e.isReplace ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0) : e.startSide > 0 ? 32 : 16; return e.block && (t |= 256), t; }
var uo = { class: `cm-line` };
function H(e, t) { let n = t.spec.attributes, r = t.spec.class; return !n && !r ? e : (e ||= { class: `cm-line` }, n && Xr(n, e), r && (e.class += ` ` + r), e); }
function fo(e) { let t = []; for (let n = e.parents.length; n > 1; n--) {
    let r = n == e.parents.length ? e.tile : e.parents[n].tile;
    r instanceof Za && t.push(r.mark);
} return t; }
function po(e) { let t = Ua.get(e); return t && t.setDOM(e.cloneNode()), e; }
var mo = class extends ni {
    constructor(e) { super(), this.tag = e; }
    eq(e) { return e.tag == this.tag; }
    toDOM() { return document.createElement(this.tag); }
    updateDOM(e) { return e.nodeName.toLowerCase() == this.tag; }
    get isHidden() { return !0; }
};
mo.inline = new mo(`span`), mo.block = new mo(`div`);
var ho = new class extends ni {
    toDOM() { return document.createElement(`br`); }
    get isHidden() { return !0; }
    get editable() { return !0; }
}, go = class {
    constructor(e) { this.view = e, this.decorations = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ii.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Ka(e, e.contentDOM), this.updateInner([new Ba(0, 0, 0, e.state.doc.length)], null); }
    update(e) { let t = e.changedRanges; this.minWidth > 0 && t.length && (t.every(({ fromA: e, toA: t }) => t < this.minWidthFrom || e > this.minWidthTo) ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e); let n = -1; this.view.inputState.composing >= 0 && !this.view.observer.editContext && (this.domChanged?.newSel ? n = this.domChanged.newSel.head : !Do(e.changes, this.hasComposition) && !e.selectionSet && (n = e.state.selection.main.head)); let r = n > -1 ? bo(this.view, e.changes, n) : null; if (this.domChanged = null, this.hasComposition) {
        let { from: n, to: r } = this.hasComposition;
        t = new Ba(n, r, e.changes.mapPos(n, -1), e.changes.mapPos(r, 1)).addToSet(t.slice());
    } this.hasComposition = r ? { from: r.range.fromB, to: r.range.toB } : null, (B.ie || B.chrome) && !r && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = !0); let i = this.decorations, a = this.blockWrappers; this.updateDeco(); let o = Co(i, this.decorations, e.changes); o.length && (t = Ba.extendWithRanges(t, o)); let s = To(a, this.blockWrappers, e.changes); return s.length && (t = Ba.extendWithRanges(t, s)), r && !t.some(e => e.fromA <= r.range.fromA && e.toA >= r.range.toA) && (t = r.range.addToSet(t.slice())), this.tile.flags & 2 && t.length == 0 ? !1 : (this.updateInner(t, r), e.transactions.length && (this.lastUpdate = Date.now()), !0); }
    updateInner(e, t) { this.view.viewState.mustMeasureContent = !0; let { observer: n } = this.view; n.ignore(() => { if (t || e.length) {
        let n = this.tile, r = new so(this.view, n, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
        t && Ua.get(t.text) && r.cache.reused.set(Ua.get(t.text), 2), this.tile = r.run(e, t), _o(n, r.cache.reused);
    } this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + `px`, this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + `px` : ``; let r = B.chrome || B.ios ? { node: n.selectionRange.focusNode, written: !1 } : void 0; this.tile.sync(r), r && (r.written || n.selectionRange.focusNode != r.node || !this.tile.dom.contains(r.node)) && (this.forceSelection = !0), this.tile.dom.style.height = ``; }); let r = []; if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
        for (let e of this.tile.children)
            e.isWidget() && e.widget instanceof Oo && r.push(e.dom); n.updateGaps(r); }
    updateEditContextFormatting(e) { this.editContextFormatting = this.editContextFormatting.map(e.changes); for (let t of e.transactions)
        for (let e of t.effects)
            e.is(Sa) && (this.editContextFormatting = e.value); }
    updateSelection(e = !1, t = !1) { (e || !this.view.observer.selectionRange.focusNode) && this.view.observer.readSelectionRange(); let { dom: n } = this.tile, r = this.view.root.activeElement, i = r == n, a = !i && !(this.view.state.facet(wa) || n.tabIndex > -1) && mi(n, this.view.observer.selectionRange) && !(r && n.contains(r)); if (!(i || t || a))
        return; let o = this.forceSelection; this.forceSelection = !1; let s = this.view.state.selection.main, c, l; if (s.empty ? l = c = this.inlineDOMNearPos(s.anchor, s.assoc || 1) : (l = this.inlineDOMNearPos(s.head, s.head == s.from ? 1 : -1), c = this.inlineDOMNearPos(s.anchor, s.anchor == s.from ? 1 : -1)), B.gecko && s.empty && !this.hasComposition && vo(c)) {
        let e = document.createTextNode(``);
        this.view.observer.ignore(() => c.node.insertBefore(e, c.node.childNodes[c.offset] || null)), c = l = new Ri(e, 0), o = !0;
    } let u = this.view.observer.selectionRange; (o || !u.focusNode || (!gi(c.node, c.offset, u.anchorNode, u.anchorOffset) || !gi(l.node, l.offset, u.focusNode, u.focusOffset)) && !this.suppressWidgetCursorChange(u, s)) && (this.view.observer.ignore(() => { B.android && B.chrome && n.contains(u.focusNode) && Eo(u.focusNode, n) && (n.blur(), n.focus({ preventScroll: !0 })); let e = fi(this.view.root); if (e) {
        if (s.empty) {
            if (B.gecko) {
                let e = xo(c.node, c.offset);
                if (e && e != 3) {
                    let t = (e == 1 ? Ii : Li)(c.node, c.offset);
                    t && (c = new Ri(t.node, t.offset));
                }
            }
            e.collapse(c.node, c.offset), s.bidiLevel != null && e.caretBidiLevel !== void 0 && (e.caretBidiLevel = s.bidiLevel);
        }
        else if (e.extend) {
            e.collapse(c.node, c.offset);
            try {
                e.extend(l.node, l.offset);
            }
            catch { }
        }
        else {
            let t = document.createRange();
            s.anchor > s.head && ([c, l] = [l, c]), t.setEnd(l.node, l.offset), t.setStart(c.node, c.offset), e.removeAllRanges(), e.addRange(t);
        }
    } a && this.view.root.activeElement == n && (n.blur(), r && r.focus()); }), this.view.observer.setSelectionRange(c, l)), this.impreciseAnchor = c.precise ? null : new Ri(u.anchorNode, u.anchorOffset), this.impreciseHead = l.precise ? null : new Ri(u.focusNode, u.focusOffset); }
    suppressWidgetCursorChange(e, t) { return this.hasComposition && t.empty && gi(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) && this.posFromDOM(e.focusNode, e.focusOffset) == t.head; }
    enforceCursorAssoc() { if (this.hasComposition)
        return; let { view: e } = this, t = e.state.selection.main, n = fi(e.root), { anchorNode: r, anchorOffset: i } = e.observer.selectionRange; if (!n || !t.empty || !t.assoc || !n.modify)
        return; let a = this.lineAt(t.head, t.assoc); if (!a)
        return; let o = a.posAtStart; if (t.head == o || t.head == o + a.length)
        return; let s = this.coordsAt(t.head, -1), c = this.coordsAt(t.head, 1); if (!s || !c || s.bottom > c.top)
        return; let l = this.domAtPos(t.head + t.assoc, t.assoc); n.collapse(l.node, l.offset), n.modify(`move`, t.assoc < 0 ? `forward` : `backward`, `lineboundary`), e.observer.readSelectionRange(); let u = e.observer.selectionRange; e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from && n.collapse(r, i); }
    posFromDOM(e, t) { let n = this.tile.nearest(e); if (!n)
        return this.tile.dom.compareDocumentPosition(e) & 2 ? 0 : this.view.state.doc.length; let r = n.posAtStart; if (n.isComposite()) {
        let i;
        if (e == n.dom)
            i = n.dom.childNodes[t];
        else {
            let r = bi(e) == 0 ? 0 : t == 0 ? -1 : 1;
            for (;;) {
                let t = e.parentNode;
                if (t == n.dom)
                    break;
                r == 0 && t.firstChild != t.lastChild && (r = e == t.firstChild ? -1 : 1), e = t;
            }
            i = r < 0 ? e : e.nextSibling;
        }
        if (i == n.dom.firstChild)
            return r;
        for (; i && !Ua.get(i);)
            i = i.nextSibling;
        if (!i)
            return r + n.length;
        for (let e = 0, t = r;; e++) {
            let r = n.children[e];
            if (r.dom == i)
                return t;
            t += r.length + r.breakAfter;
        }
    }
    else if (n.isText())
        return e == n.dom ? r + t : r + (t ? n.length : 0);
    else
        return r; }
    domAtPos(e, t) { let { tile: n, offset: r } = this.tile.resolveBlock(e, t); return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t); }
    inlineDOMNearPos(e, t) { let n, r = -1, i = !1, a, o = -1, s = !1; return this.tile.blockTiles((t, c) => { if (t.isWidget()) {
        if (t.flags & 32 && c >= e)
            return !0;
        t.flags & 16 && (i = !0);
    }
    else {
        let l = c + t.length;
        if (c <= e && (n = t, r = e - c, i = l < e), l >= e && !a && (a = t, o = e - c, s = c > e), c > e && a)
            return !0;
    } }), !n && !a ? this.domAtPos(e, t) : (i && a ? n = null : s && n && (a = null), n && t < 0 || !a ? n.domIn(r, t) : a.domIn(o, t)); }
    coordsAt(e, t, n) { let { tile: r, offset: i } = this.tile.resolveBlock(e, t); return r.isWidget() ? r.widget instanceof Oo ? null : r.coordsInWidget(i, t, !0) : r.coordsIn(i, t, n); }
    lineAt(e, t) { let { tile: n } = this.tile.resolveBlock(e, t); return n.isLine() ? n : null; }
    coordsForChar(e) { let { tile: t, offset: n } = this.tile.resolveBlock(e, 1); if (!t.isLine())
        return null; function r(e, t) { if (e.isComposite())
        for (let n of e.children) {
            if (n.length >= t) {
                let e = r(n, t);
                if (e)
                    return e;
            }
            if (t -= n.length, t < 0)
                break;
        }
    else if (e.isText() && t < e.length) {
        let n = an(e.text, t);
        if (n == t)
            return null;
        let r = Mi(e.dom, t, n).getClientRects();
        for (let e = 0; e < r.length; e++) {
            let t = r[e];
            if (e == r.length - 1 || t.top < t.bottom && t.left < t.right)
                return t;
        }
    } return null; } return r(t, n); }
    measureVisibleLineHeights(e) { let t = [], { from: n, to: r } = e, i = this.view.contentDOM.clientWidth, a = i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1, o = -1, s = this.view.textDirection == zi.LTR, c = 0, l = (e, u, d) => { for (let f = 0; f < e.children.length && !(u > r); f++) {
        let r = e.children[f], p = u + r.length, m = r.dom.getBoundingClientRect(), { height: h } = m;
        if (d && !f && (c += m.top - d.top), r instanceof qa)
            p > n && l(r, u, m);
        else if (u >= n && (c > 0 && t.push(-c), t.push(h + c), c = 0, a)) {
            let e = r.dom.lastChild, t = e ? hi(e) : [];
            if (t.length) {
                let e = t[t.length - 1], n = s ? e.right - m.left : m.right - e.left;
                n > o && (o = n, this.minWidth = i, this.minWidthFrom = u, this.minWidthTo = p);
            }
        }
        d && f == e.children.length - 1 && (c += d.bottom - m.bottom), u = p + r.breakAfter;
    } }; return l(this.tile, 0, null), t; }
    textDirectionAt(e) { let { tile: t } = this.tile.resolveBlock(e, 1); return getComputedStyle(t.dom).direction == `rtl` ? zi.RTL : zi.LTR; }
    measureTextSize() { let e = this.tile.blockTiles(e => { if (e.isLine() && e.children.length && e.length <= 20) {
        let t = 0, n;
        for (let r of e.children) {
            if (!r.isText() || /[^ -~]/.test(r.text))
                return;
            let e = hi(r.dom);
            if (e.length != 1)
                return;
            t += e[0].width, n = e[0].height;
        }
        if (t)
            return { lineHeight: e.dom.getBoundingClientRect().height, charWidth: t / e.length, textHeight: n };
    } }); if (e)
        return e; let t = document.createElement(`div`), n, r, i; return t.className = `cm-line`, t.style.width = `99999px`, t.style.position = `absolute`, t.textContent = `abc def ghi jkl mno pqr stu`, this.view.observer.ignore(() => { this.tile.dom.appendChild(t); let e = hi(t.firstChild)[0]; n = t.getBoundingClientRect().height, r = e && e.width ? e.width / 27 : 7, i = e && e.height ? e.height : n, t.remove(); }), { lineHeight: n, charWidth: r, textHeight: i }; }
    computeBlockGapDeco() { let e = [], t = this.view.viewState; for (let n = 0, r = 0;; r++) {
        let i = r == t.viewports.length ? null : t.viewports[r], a = i ? i.from - 1 : this.view.state.doc.length;
        if (a > n) {
            let r = (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) / this.view.scaleY;
            e.push(ii.replace({ widget: new Oo(r), block: !0, inclusive: !0, isBlockGap: !0 }).range(n, a));
        }
        if (!i)
            break;
        n = i.to + 1;
    } return ii.set(e); }
    updateDeco() { let e = 1, t = this.view.state.facet(ja).map(t => (this.dynamicDecorationMap[e++] = typeof t == `function`) ? t(this.view) : t), n = !1, r = this.view.state.facet(Na).map((e, t) => { let r = typeof e == `function`; return r && (n = !0), r ? e(this.view) : e; }); for (r.length && (this.dynamicDecorationMap[e++] = n, t.push(mr.join(r))), this.decorations = [this.editContextFormatting, ...t, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; e < this.decorations.length;)
        this.dynamicDecorationMap[e++] = !1; this.blockWrappers = this.view.state.facet(Ma).map(e => typeof e == `function` ? e(this.view) : e); }
    scrollIntoView(e) { if (e.isSnapshot) {
        let t = this.view.viewState.lineBlockAt(e.range.head);
        this.view.scrollDOM.scrollTop = t.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin;
        return;
    } for (let t of this.view.state.facet(ya))
        try {
            if (t(this.view, e.range, e))
                return !0;
        }
        catch (e) {
            Ca(this.view.state, e, `scroll handler`);
        } let { range: t } = e, n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)), r; if (!n)
        return; !t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) && (n = { left: Math.min(n.left, r.left), top: Math.min(n.top, r.top), right: Math.max(n.right, r.right), bottom: Math.max(n.bottom, r.bottom) }); let i = Ra(this.view), a = { left: n.left - i.left, top: n.top - i.top, right: n.right + i.right, bottom: n.bottom + i.bottom }, { offsetWidth: o, offsetHeight: s } = this.view.scrollDOM; if (wi(this.view.scrollDOM, a, t.head < t.anchor ? -1 : 1, e.x, e.y, Math.max(Math.min(e.xMargin, o), -o), Math.max(Math.min(e.yMargin, s), -s), this.view.textDirection == zi.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (n.top > window.visualViewport.offsetTop + window.visualViewport.height || n.bottom < window.visualViewport.offsetTop)) {
        let e = this.view.docView.lineAt(t.head, 1);
        if (e) {
            let t = Di(e.dom);
            e.dom.scrollIntoView({ block: `nearest` }), Oi(t, !1);
        }
    } }
    lineHasWidget(e) { let t = e => e.isWidget() || e.children.some(t); return t(this.tile.resolveBlock(e, 1).tile); }
    destroy() { _o(this.tile); }
};
function _o(e, t) { let n = t?.get(e); if (n != 1) {
    n ?? e.destroy();
    for (let n of e.children)
        _o(n, t);
} }
function vo(e) { return e.node.nodeType == 1 && e.node.firstChild && (e.offset == 0 || e.node.childNodes[e.offset - 1].contentEditable == `false`) && (e.offset == e.node.childNodes.length || e.node.childNodes[e.offset].contentEditable == `false`); }
function yo(e, t) { let n = e.observer.selectionRange; if (!n.focusNode)
    return null; let r = Ii(n.focusNode, n.focusOffset), i = Li(n.focusNode, n.focusOffset), a = r || i; if (i && r && i.node != r.node) {
    let t = Ua.get(i.node);
    if (!t || t.isText() && t.text != i.node.nodeValue)
        a = i;
    else if (e.docView.lastCompositionAfterCursor) {
        let e = Ua.get(r.node);
        !e || e.isText() && e.text != r.node.nodeValue || (a = i);
    }
} if (e.docView.lastCompositionAfterCursor = a != r, !a)
    return null; let o = t - a.offset; return { from: o, to: o + a.node.nodeValue.length, node: a.node }; }
function bo(e, t, n) { let r = yo(e, n); if (!r)
    return null; let { node: i, from: a, to: o } = r, s = i.nodeValue; if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s)
    return null; let c = t.invertedDesc; return { range: new Ba(c.mapPos(a), c.mapPos(o), a, o), text: i }; }
function xo(e, t) { return e.nodeType == 1 ? (t && e.childNodes[t - 1].contentEditable == `false` ? 1 : 0) | (t < e.childNodes.length && e.childNodes[t].contentEditable == `false` ? 2 : 0) : 0; }
var So = class {
    constructor() { this.changes = []; }
    compareRange(e, t) { ui(e, t, this.changes); }
    comparePoint(e, t) { ui(e, t, this.changes); }
    boundChange(e) { ui(e, e, this.changes); }
};
function Co(e, t, n) { let r = new So; return mr.compare(e, t, n, r), r.changes; }
var wo = class {
    constructor() { this.changes = []; }
    compareRange(e, t) { ui(e, t, this.changes); }
    comparePoint() { }
    boundChange(e) { ui(e, e, this.changes); }
};
function To(e, t, n) { let r = new wo; return mr.compare(e, t, n, r), r.changes; }
function Eo(e, t) { for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode)
    if (n.nodeType == 1 && n.contentEditable == `false`)
        return !0; return !1; }
function Do(e, t) { let n = !1; return t && e.iterChangedRanges((e, r) => { e < t.to && r > t.from && (n = !0); }), n; }
var Oo = class extends ni {
    constructor(e) { super(), this.height = e; }
    toDOM() { let e = document.createElement(`div`); return e.className = `cm-gap`, this.updateDOM(e), e; }
    eq(e) { return e.height == this.height; }
    updateDOM(e) { return e.style.height = this.height + `px`, !0; }
    get editable() { return !0; }
    get estimatedHeight() { return this.height; }
    ignoreEvent() { return !1; }
};
function ko(e, t, n = 1) { let r = e.charCategorizer(t), i = e.doc.lineAt(t), a = t - i.from; if (i.length == 0)
    return R.cursor(t); a == 0 ? n = 1 : a == i.length && (n = -1); let o = a, s = a; n < 0 ? o = an(i.text, a, !1) : s = an(i.text, a); let c = r(i.text.slice(o, s)); for (; o > 0;) {
    let e = an(i.text, o, !1);
    if (r(i.text.slice(e, o)) != c)
        break;
    o = e;
} for (; s < i.length;) {
    let e = an(i.text, s);
    if (r(i.text.slice(s, e)) != c)
        break;
    s = e;
} return R.undirectionalRange(o + i.from, s + i.from); }
function Ao(e, t, n, r, i) { let a = Math.round((r - t.left) * e.defaultCharacterWidth); if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
    let t = e.viewState.heightOracle.textHeight, r = Math.floor((i - n.top - (e.defaultLineHeight - t) * .5) / t);
    a += r * e.viewState.heightOracle.lineLength;
} let o = e.state.sliceDoc(n.from, n.to); return n.from + Dr(o, a, e.state.tabSize); }
function jo(e, t, n) { let r = e.lineBlockAt(t); if (Array.isArray(r.type)) {
    let e;
    for (let i of r.type) {
        if (i.from > t)
            break;
        if (!(i.to < t)) {
            if (i.from < t && i.to > t)
                return i;
            (!e || i.type == ri.Text && (e.type != i.type || (n < 0 ? i.from < t : i.to > t))) && (e = i);
        }
    }
    return e || r;
} return r; }
function Mo(e, t, n, r) { let i = jo(e, t.head, t.assoc || -1), a = !r || i.type != ri.Text || !(e.lineWrapping || i.widgetLineBreaks) ? null : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head); if (a) {
    let t = e.dom.getBoundingClientRect(), r = e.textDirectionAt(i.from), o = e.posAtCoords({ x: n == (r == zi.LTR) ? t.right - 1 : t.left + 1, y: (a.top + a.bottom) / 2 });
    if (o != null)
        return R.cursor(o, n ? -1 : 1);
} return R.cursor(n ? i.to : i.from, n ? -1 : 1); }
function No(e, t, n, r) {
    let i = e.state.doc.lineAt(t.head), a = e.bidiSpans(i), o = e.textDirectionAt(i.from);
    for (let s = t, c = null;;) {
        let t = oa(i, a, o, s, n), l = aa;
        if (!t) {
            if (i.number == (n ? e.state.doc.lines : 1))
                return s;
            l = `
`, i = e.state.doc.line(i.number + (n ? 1 : -1)), a = e.bidiSpans(i), t = e.visualLineSide(i, !n);
        }
        if (!c) {
            if (!r)
                return t;
            c = r(l);
        }
        else if (!c(l))
            return s;
        s = t;
    }
}
function Po(e, t, n) { let r = e.state.charCategorizer(t), i = r(n); return e => { let t = r(e); return i == nr.Space && (i = t), i == t; }; }
function Fo(e, t, n, r) { let i = t.head, a = n ? 1 : -1; if (i == (n ? e.state.doc.length : 0))
    return R.cursor(i, t.assoc); let o = t.goalColumn, s, c = e.contentDOM.getBoundingClientRect(), l = e.coordsAtPos(i, t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1)), u = e.documentTop; if (l)
    o ??= l.left - c.left, s = a < 0 ? l.top : l.bottom;
else {
    let t = e.viewState.lineBlockAt(i);
    o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from)), s = (a < 0 ? t.top : t.bottom) + u;
} let d = c.left + o, f = e.viewState.heightOracle.textHeight >> 1, p = r ?? f; for (let t = 0;; t += f) {
    let r = s + (p + t) * a, i = Bo(e, { x: d, y: r }, !1, a);
    if (n ? r > c.bottom : r < c.top)
        return R.cursor(i.pos, i.assoc);
    let l = e.coordsAtPos(i.pos, i.assoc), u = l ? (l.top + l.bottom) / 2 : 0;
    if (!l || (n ? u > s : u < s))
        return R.cursor(i.pos, i.assoc, void 0, o);
} }
function Io(e, t, n) { for (;;) {
    let r = 0;
    for (let i of e)
        i.between(t - 1, t + 1, (e, i, a) => { if (t > e && t < i) {
            let a = r || n || (t - e < i - t ? -1 : 1);
            t = a < 0 ? e : i, r = a;
        } });
    if (!r)
        return t;
} }
function Lo(e, t) { let n = null; for (let r = 0; r < t.ranges.length; r++) {
    let i = t.ranges[r], a = null;
    if (i.empty) {
        let t = Io(e, i.from, 0);
        t != i.from && (a = R.cursor(t, -1));
    }
    else {
        let t = Io(e, i.from, -1), n = Io(e, i.to, 1);
        (t != i.from || n != i.to) && (a = i.undirectional ? R.undirectionalRange(i.from, i.to) : R.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n));
    }
    a && (n ||= t.ranges.slice(), n[r] = a);
} return n ? R.create(n, t.mainIndex) : t; }
function Ro(e, t, n) { let r = Io(e.state.facet(Pa).map(t => t(e)), n.from, t.head > n.from ? -1 : 1); return r == n.from ? n : R.cursor(r, r < n.from ? 1 : -1); }
var zo = class {
    constructor(e, t) { this.pos = e, this.assoc = t; }
};
function Bo(e, t, n, r) { let i = e.contentDOM.getBoundingClientRect(), a = i.top + e.viewState.paddingTop, { x: o, y: s } = t, c = s - a, l; for (;;) {
    if (c < 0)
        return new zo(0, 1);
    if (c > e.viewState.docHeight)
        return new zo(e.state.doc.length, -1);
    if (l = e.elementAtHeight(c), r == null)
        break;
    if (l.type == ri.Text) {
        if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to)
            break;
        let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1);
        if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a))
            break;
    }
    let t = e.viewState.heightOracle.textHeight / 2;
    c = r > 0 ? l.bottom + t : l.top - t;
} if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
    if (n)
        return null;
    if (l.type == ri.Text) {
        let t = Ao(e, i, l, o, s);
        return new zo(t, t == l.from ? 1 : -1);
    }
} if (l.type != ri.Text)
    return c < (l.top + l.bottom) / 2 ? new zo(l.from, 1) : new zo(l.to, -1); let u = e.docView.lineAt(l.from, 2); return (!u || u.length != l.length) && (u = e.docView.lineAt(l.from, -2)), new Vo(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from); }
var Vo = class {
    constructor(e, t, n, r) { this.view = e, this.x = t, this.y = n, this.baseDir = r, this.line = null, this.spans = null; }
    bidiSpansAt(e) { return (!this.line || this.line.from > e || this.line.to < e) && (this.line = this.view.state.doc.lineAt(e), this.spans = this.view.bidiSpans(this.line)), this; }
    baseDirAt(e, t) { let { line: n, spans: r } = this.bidiSpansAt(e); return r[Yi.find(r, e - n.from, -1, t)].level == this.baseDir; }
    dirAt(e, t) { let { line: n, spans: r } = this.bidiSpansAt(e); return r[Yi.find(r, e - n.from, -1, t)].dir; }
    bidiIn(e, t) { let { spans: n, line: r } = this.bidiSpansAt(e); return n.length > 1 || n.length && (n[0].level != this.baseDir || n[0].to + r.from < t); }
    scan(e, t, n = !1) { let r = 0, i = e.length - 1, a = new Set, o = this.bidiIn(e[0], e[i]), s, c, l = -1, u = 1e9, d; search: for (; r < i;) {
        let n = i - r, f = r + i >> 1;
        adjust: if (a.has(f)) {
            for (let e = 1; e < n; e++) {
                let t = f + e;
                if (t >= i && (t -= n), !a.has(t)) {
                    f = t;
                    break adjust;
                }
            }
            break search;
        }
        a.add(f);
        let p = t(f), m = 0;
        if (p)
            for (let e = 0; e < p.length; e++) {
                let t = p[e];
                if (!(t.width == 0 && p.length > 1)) {
                    if (t.bottom < this.y)
                        (!s || s.bottom < t.bottom) && (s = t), m = 1;
                    else if (t.top > this.y)
                        (!c || c.top > t.top) && (c = t), m = -1;
                    else {
                        let e = t.left > this.x ? this.x - t.left : t.right < this.x ? this.x - t.right : 0, n = Math.abs(e);
                        n < u && (l = f, u = n, d = t), e && (m = e < 0 == (this.baseDir == zi.LTR) ? -1 : 1);
                    }
                }
            }
        m == -1 && (!o || this.baseDirAt(e[f], 1)) ? i = f : m == 1 && (!o || this.baseDirAt(e[f + 1], -1)) && (r = f + 1);
    } if (!d) {
        if (!c && !s)
            return { i: e[0], after: !1 };
        let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c;
        return this.y = (n.top + n.bottom) / 2, this.scan(e, t, !0);
    } if (u && !n) {
        let { top: n, bottom: r } = d;
        if (s && s.bottom > (n + n + r) / 3)
            return this.y = s.bottom - 1, this.scan(e, t, !0);
        if (c && c.top < (n + r + r) / 3)
            return this.y = c.top + 1, this.scan(e, t, !0);
    } let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == zi.LTR; return { i: l, after: this.x > (d.left + d.right) / 2 == f }; }
    scanText(e, t) { let n = []; for (let r = 0; r < e.length; r = an(e.text, r))
        n.push(t + r); n.push(t + e.length); let r = this.scan(n, r => { let i = n[r] - t, a = n[r + 1] - t; return Mi(e.dom, i, a).getClientRects(); }); return r.after ? new zo(n[r.i + 1], -1) : new zo(n[r.i], 1); }
    scanTile(e, t) { if (!e.length)
        return new zo(t, 1); if (e.children.length == 1) {
        let n = e.children[0];
        if (n.isText())
            return this.scanText(n, t);
        if (n.isComposite())
            return this.scanTile(n, t);
    } let n = [t]; for (let r = 0, i = t; r < e.children.length; r++)
        n.push(i += e.children[r].length); let r = this.scan(n, t => { let n = e.children[t]; return n.flags & 48 ? null : (n.dom.nodeType == 1 ? n.dom : Mi(n.dom, 0, n.length)).getClientRects(); }), i = e.children[r.i], a = n[r.i]; return i.isText() ? this.scanText(i, a) : i.isComposite() ? this.scanTile(i, a) : r.after ? new zo(n[r.i + 1], -1) : new zo(a, 1); }
}, Ho = `ï¿¿`, Uo = class {
    constructor(e, t) { this.points = e, this.view = t, this.text = ``, this.lineSeparator = t.state.facet(sr.lineSeparator); }
    append(e) { this.text += e; }
    lineBreak() { this.text += Ho; }
    readRange(e, t) { if (!e)
        return this; let n = e.parentNode; for (let r = e;;) {
        this.findPointBefore(n, r);
        let e = this.text.length;
        this.readNode(r);
        let i = Ua.get(r), a = r.nextSibling;
        if (a == t) {
            i?.breakAfter && !a && n != this.view.contentDOM && this.lineBreak();
            break;
        }
        let o = Ua.get(a);
        (i && o ? i.breakAfter : (i ? i.breakAfter : vi(r)) || vi(a) && (r.nodeName != `BR` || i?.isWidget()) && this.text.length > e) && !Go(a, t) && this.lineBreak(), r = a;
    } return this.findPointBefore(n, t), this; }
    readTextNode(e) { let t = e.nodeValue; for (let n of this.points)
        n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length)); for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g;;) {
        let i = -1, a = 1, o;
        if (this.lineSeparator ? (i = t.indexOf(this.lineSeparator, n), a = this.lineSeparator.length) : (o = r.exec(t)) && (i = o.index, a = o[0].length), this.append(t.slice(n, i < 0 ? t.length : i)), i < 0)
            break;
        if (this.lineBreak(), a > 1)
            for (let t of this.points)
                t.node == e && t.pos > this.text.length && (t.pos -= a - 1);
        n = i + a;
    } }
    readNode(e) { let t = Ua.get(e), n = t && t.overrideDOMText; if (n != null) {
        this.findPointInside(e, n.length);
        for (let e = n.iter(); !e.next().done;)
            e.lineBreak ? this.lineBreak() : this.append(e.value);
    }
    else
        e.nodeType == 3 ? this.readTextNode(e) : e.nodeName == `BR` ? e.nextSibling && this.lineBreak() : e.nodeType == 1 && this.readRange(e.firstChild, null); }
    findPointBefore(e, t) { for (let n of this.points)
        n.node == e && e.childNodes[n.offset] == t && (n.pos = this.text.length); }
    findPointInside(e, t) { for (let n of this.points)
        (e.nodeType == 3 ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (Wo(e, n.node, n.offset) ? t : 0)); }
};
function Wo(e, t, n) { for (;;) {
    if (!t || n < bi(t))
        return !1;
    if (t == e)
        return !0;
    n = _i(t) + 1, t = t.parentNode;
} }
function Go(e, t) { let n; for (; !(e == t || !e); e = e.nextSibling) {
    let t = Ua.get(e);
    if (!t?.isWidget())
        return !1;
    t && (n ||= []).push(t);
} if (n) {
    for (let e of n)
        if (e.overrideDOMText?.length)
            return !1;
} return !0; }
var Ko = class {
    constructor(e, t) { this.node = e, this.offset = t, this.pos = -1; }
}, qo = class {
    constructor(e, t, n, r) { this.typeOver = r, this.bounds = null, this.text = ``, this.domChanged = t > -1; let { impreciseHead: i, impreciseAnchor: a } = e.docView, o = e.state.selection; if (e.state.readOnly && t > -1)
        this.newSel = null;
    else if (t > -1 && (this.bounds = Jo(e.docView.tile, t, n, 0))) {
        let t = i || a ? [] : $o(e), n = new Uo(t, e);
        n.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = n.text, this.newSel = es(t, this.bounds.from);
    }
    else {
        let t = e.observer.selectionRange, n = i && i.node == t.focusNode && i.offset == t.focusOffset || !pi(e.contentDOM, t.focusNode) ? o.main.head : e.docView.posFromDOM(t.focusNode, t.focusOffset), r = a && a.node == t.anchorNode && a.offset == t.anchorOffset || !pi(e.contentDOM, t.anchorNode) ? o.main.anchor : e.docView.posFromDOM(t.anchorNode, t.anchorOffset), s = e.viewport;
        if ((B.ios || B.chrome) && n != r && Math.min(n, r) <= o.main.from && Math.max(n, r) >= o.main.to && (s.from > 0 || s.to < e.state.doc.length)) {
            let t = Math.min(n, r), i = Math.max(n, r), a = s.from - t, o = s.to - i;
            (a == 0 || a == 1 || t == 0) && (o == 0 || o == -1 || i == e.state.doc.length) && (n = 0, r = e.state.doc.length);
        }
        if (e.inputState.composing > -1 && o.ranges.length > 1)
            this.newSel = o.replaceRange(R.range(r, n));
        else if (e.lineWrapping && r == n && !(o.main.empty && o.main.head == n) && e.inputState.lastTouchTime > Date.now() - 100) {
            let t = e.coordsAtPos(n, -1), r = 0;
            t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1), this.newSel = R.create([R.cursor(n, r)]);
        }
        else
            this.newSel = R.single(r, n);
    } }
};
function Jo(e, t, n, r) { if (e.isComposite()) {
    let i = -1, a = -1, o = -1, s = -1;
    for (let c = 0, l = r, u = r; c < e.children.length; c++) {
        let r = e.children[c], d = l + r.length;
        if (l < t && d > n)
            return Jo(r, t, n, l);
        if (d >= t && i == -1 && (i = c, a = l), l > n && r.dom.parentNode == e.dom) {
            o = c, s = u;
            break;
        }
        u = d, l = d + r.breakAfter;
    }
    return { from: a, to: s < 0 ? r + e.length : s, startDOM: (i ? e.children[i - 1].dom.nextSibling : null) || e.dom.firstChild, endDOM: o < e.children.length && o >= 0 ? e.children[o].dom : null };
} return e.isText() ? { from: r, to: r + e.length, startDOM: e.dom, endDOM: e.dom.nextSibling } : null; }
function Yo(e, t) {
    let n, { newSel: r } = t, { state: i } = e, a = i.selection.main, o = e.inputState.lastKeyTime > Date.now() - 100 ? e.inputState.lastKeyCode : -1;
    if (t.bounds) {
        let { from: e, to: r } = t.bounds, s = a.from, c = null;
        (o === 8 || B.android && t.text.length < r - e) && (s = a.to, c = `end`);
        let l = i.doc.sliceString(e, r, Ho), u, d;
        !a.empty && a.from >= e && a.to <= r && (t.typeOver || l != t.text) && l.slice(0, a.from - e) == t.text.slice(0, a.from - e) && l.slice(a.to - e) == t.text.slice(u = t.text.length - (l.length - (a.to - e))) ? n = { from: a.from, to: a.to, insert: qt.of(t.text.slice(a.from - e, u).split(Ho)) } : (d = Qo(l, t.text, s - e, c)) && (B.chrome && o == 13 && d.toB == d.from + 2 && t.text.slice(d.from, d.toB) == `ï¿¿ï¿¿` && d.toB--, n = { from: e + d.from, to: e + d.toA, insert: qt.of(t.text.slice(d.from, d.toB).split(Ho)) });
    }
    else
        r && (!e.hasFocus && i.facet(wa) || ts(r, a)) && (r = null);
    if (!n && !r)
        return !1;
    if ((B.mac || B.android) && n && n.from == n.to && n.from == a.head - 1 && /^\. ?$/.test(n.insert.toString()) && e.contentDOM.getAttribute(`autocorrect`) == `off` ? (r && n.insert.length == 2 && (r = R.single(r.main.anchor - 1, r.main.head - 1)), n = { from: n.from, to: n.to, insert: qt.of([n.insert.toString().replace(`.`, ` `)]) }) : i.doc.lineAt(a.from).to < a.to && e.docView.lineHasWidget(a.to) && e.inputState.insertingTextAt > Date.now() - 50 ? n = { from: a.from, to: a.to, insert: i.toText(e.inputState.insertingText) } : B.chrome && n && n.from == n.to && n.from == a.head && n.insert.toString() == `
 ` && e.lineWrapping && (r &&= R.single(r.main.anchor - 1, r.main.head - 1), n = { from: a.from, to: a.to, insert: qt.of([` `]) }), n)
        return Xo(e, n, r, o);
    if (r && !ts(r, a)) {
        let t = !1, n = `select`;
        return e.inputState.lastSelectionTime > Date.now() - 50 && (e.inputState.lastSelectionOrigin == `select` && (t = !0), n = e.inputState.lastSelectionOrigin, n == `select.pointer` && (r = Lo(i.facet(Pa).map(t => t(e)), r))), e.dispatch({ selection: r, scrollIntoView: t, userEvent: n }), !0;
    }
    return !1;
}
function Xo(e, t, n, r = -1) { if (B.ios && e.inputState.flushIOSKey(t))
    return !0; let i = e.state.selection.main; if (B.android && (t.to == i.to && (t.from == i.from || t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == ` `) && t.insert.length == 1 && t.insert.lines == 2 && V(e.contentDOM, `Enter`, 13) || (t.from == i.from - 1 && t.to == i.to && t.insert.length == 0 || r == 8 && t.insert.length < t.to - t.from && t.to > i.head) && V(e.contentDOM, `Backspace`, 8) || t.from == i.from && t.to == i.to + 1 && t.insert.length == 0 && V(e.contentDOM, `Delete`, 46)))
    return !0; let a = t.insert.toString(); e.inputState.composing >= 0 && e.inputState.composing++; let o, s = () => o ||= Zo(e, t, n); return e.state.facet(pa).some(n => n(e, t.from, t.to, a, s)) || e.dispatch(s()), !0; }
function Zo(e, t, n) { let r, i = e.state, a = i.selection.main, o = -1; if (t.from == t.to && t.from < a.from || t.from > a.to) {
    let n = t.from < a.from ? -1 : 1, r = n < 0 ? a.from : a.to, s = Io(i.facet(Pa).map(t => t(e)), r, n);
    t.from == s && (o = s);
} if (o > -1)
    r = { changes: t, selection: R.cursor(t.from + t.insert.length, -1) };
else if (t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!n || n.main.empty && n.main.from == t.from + t.insert.length) && e.inputState.composing < 0) {
    let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : ``, o = a.to > t.to ? i.sliceDoc(t.to, a.to) : ``;
    r = i.replaceSelection(e.state.toText(n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o));
}
else {
    let o = i.changes(t), s = n && n.main.to <= o.newLength ? n.main : void 0;
    if (i.selection.ranges.length > 1 && (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
        let c = e.state.sliceDoc(t.from, t.to), l, u = n && yo(e, n.main.head);
        if (u) {
            let e = t.insert.length - (t.to - t.from);
            l = { from: u.from, to: u.to - e };
        }
        else
            l = e.state.doc.lineAt(a.head);
        let d = a.to - t.to;
        r = i.changeByRange(n => { if (n.from == a.from && n.to == a.to)
            return { changes: o, range: s || n.map(o) }; let r = n.to - d, u = r - c.length; if (e.state.sliceDoc(u, r) != c || r >= l.from && u <= l.to)
            return { range: n }; let f = i.changes({ from: u, to: r, insert: t.insert }), p = n.to - a.to; return { changes: f, range: s ? R.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p)) : n.map(f) }; });
    }
    else
        r = { changes: o, selection: s && i.selection.replaceRange(s) };
} let s = `input.type`; return (e.composing || e.inputState.compositionPendingChange && e.inputState.compositionEndedAt > Date.now() - 50) && (e.inputState.compositionPendingChange = !1, s += `.compose`, e.inputState.compositionFirstChange && (s += `.start`, e.inputState.compositionFirstChange = !1)), i.update(r, { userEvent: s, scrollIntoView: !0 }); }
function Qo(e, t, n, r) { let i = Math.min(e.length, t.length), a = 0; for (; a < i && e.charCodeAt(a) == t.charCodeAt(a);)
    a++; if (a == i && e.length == t.length)
    return null; let o = e.length, s = t.length; for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1);)
    o--, s--; if (r == `end`) {
    let e = Math.max(0, a - Math.min(o, s));
    n -= o + e - a;
} if (o < a && e.length < t.length) {
    let e = n <= a && n >= o ? a - n : 0;
    a -= e, s = a + (s - o), o = a;
}
else if (s < a) {
    let e = n <= a && n >= s ? a - n : 0;
    a -= e, o = a + (o - s), s = a;
} return { from: a, toA: o, toB: s }; }
function $o(e) { let t = []; if (e.root.activeElement != e.contentDOM)
    return t; let { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a } = e.observer.selectionRange; return n && (t.push(new Ko(n, r)), (i != n || a != r) && t.push(new Ko(i, a))), t; }
function es(e, t) { if (e.length == 0)
    return null; let n = e[0].pos, r = e.length == 2 ? e[1].pos : n; return n > -1 && r > -1 ? R.single(n + t, r + t) : null; }
function ts(e, t) { return t.head == e.main.head && t.anchor == e.main.anchor; }
var ns = class {
    setSelectionOrigin(e) { this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now(); }
    constructor(e) { this.view = e, this.lastKeyCode = 0, this.lastKeyTime = 0, this.touchActive = !1, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.lastIOSMomentumScroll = 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = ``, this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = e.hasFocus, B.safari && e.contentDOM.addEventListener(`input`, () => null), B.gecko && zs(e.contentDOM.ownerDocument); }
    handleEvent(e) { !gs(this.view, e) || this.ignoreDuringComposition(e) || e.type == `keydown` && this.keydown(e) || (this.view.updateState == 0 ? this.runHandlers(e.type, e) : Promise.resolve().then(() => this.runHandlers(e.type, e))); }
    runHandlers(e, t) { let n = this.handlers[e]; if (n) {
        for (let e of n.observers)
            e(this.view, t);
        for (let e of n.handlers) {
            if (t.defaultPrevented)
                break;
            if (e(this.view, t)) {
                t.preventDefault();
                break;
            }
        }
    } }
    ensureHandlers(e) { let t = as(e), n = this.handlers, r = this.view.contentDOM; for (let e in t)
        if (e != `scroll`) {
            let i = !t[e].handlers.length, a = n[e];
            a && i != !a.handlers.length && (r.removeEventListener(e, this.handleEvent), a = null), a || r.addEventListener(e, this.handleEvent, { passive: i });
        } for (let e in n)
        e != `scroll` && !t[e] && r.removeEventListener(e, this.handleEvent); this.handlers = t; }
    keydown(e) { if (this.lastKeyCode = e.keyCode, this.lastKeyTime = Date.now(), e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode))
        return !0; if (this.tabFocusMode > 0 && e.keyCode != 27 && cs.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1), B.android && B.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8))
        return this.view.observer.delayAndroidKey(e.key, e.keyCode), !0; if (B.ios && !e.synthetic && !e.altKey && !e.metaKey && (os.some(t => t.keyCode == e.keyCode) && !e.ctrlKey || ss.indexOf(e.key) > -1 && e.ctrlKey)) {
        let t = { ctrlKey: e.ctrlKey, altKey: e.altKey, metaKey: e.metaKey, shiftKey: e.shiftKey };
        return t.shiftKey && B.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && rs(this.view.win) && (t.shiftKey = !1), this.pendingIOSKey = { key: e.key, keyCode: e.keyCode, mods: t }, setTimeout(() => this.flushIOSKey(), 250), !0;
    } return e.keyCode != 229 && this.view.observer.forceFlush(), !1; }
    flushIOSKey(e) { let t = this.pendingIOSKey; return !t || t.key == `Enter` && e && e.from < e.to && /^\S+$/.test(e.insert.toString()) ? !1 : (this.pendingIOSKey = void 0, V(this.view.contentDOM, t.key, t.keyCode, t.mods)); }
    ignoreDuringComposition(e) { return !/^key/.test(e.type) || e.synthetic ? !1 : this.composing > 0 ? !0 : B.safari && !B.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = !1, !0) : !1; }
    startMouseSelection(e) { this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e; }
    update(e) { this.view.observer.update(e), this.mouseSelection && this.mouseSelection.update(e), this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)), e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0); }
    destroy() { this.mouseSelection && this.mouseSelection.destroy(); }
};
function rs(e) { return e.visualViewport ? e.visualViewport.height * e.visualViewport.scale / e.document.documentElement.clientHeight < .85 : !1; }
function is(e, t) { return (n, r) => { try {
    return t.call(e, r, n);
}
catch (e) {
    Ca(n.state, e);
} }; }
function as(e) { let t = Object.create(null); function n(e) { return t[e] || (t[e] = { observers: [], handlers: [] }); } for (let t of e) {
    let e = t.spec, r = e && e.plugin.domEventHandlers, i = e && e.plugin.domEventObservers;
    if (r)
        for (let e in r) {
            let i = r[e];
            i && n(e).handlers.push(is(t.value, i));
        }
    if (i)
        for (let e in i) {
            let r = i[e];
            r && n(e).observers.push(is(t.value, r));
        }
} for (let e in _s)
    n(e).handlers.push(_s[e]); for (let e in vs)
    n(e).observers.push(vs[e]); return t; }
var os = [{ key: `Backspace`, keyCode: 8, inputType: `deleteContentBackward` }, { key: `Enter`, keyCode: 13, inputType: `insertParagraph` }, { key: `Enter`, keyCode: 13, inputType: `insertLineBreak` }, { key: `Delete`, keyCode: 46, inputType: `deleteContentForward` }], ss = `dthko`, cs = [16, 17, 18, 20, 91, 92, 224, 225], ls = 6;
function us(e) { return Math.max(0, e) * .7 + 8; }
function ds(e, t) { return Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY)); }
var fs = class {
    constructor(e, t, n, r) { this.view = e, this.startEvent = t, this.style = n, this.mustSelect = r, this.scrollSpeed = { x: 0, y: 0 }, this.scrolling = -1, this.lastEvent = t, this.scrollParents = Ti(e.contentDOM), this.atoms = e.state.facet(Pa).map(t => t(e)); let i = e.contentDOM.ownerDocument; i.addEventListener(`mousemove`, this.move = this.move.bind(this)), i.addEventListener(`mouseup`, this.up = this.up.bind(this)), this.extend = t.shiftKey, this.multiple = e.state.facet(sr.allowMultipleSelections) && ps(e, t), this.dragging = hs(e, t) && Os(t) == 1 ? null : !1; }
    start(e) { this.dragging === !1 && this.select(e); }
    move(e) { if (e.buttons == 0)
        return this.destroy(); if (this.dragging || this.dragging == null && ds(this.startEvent, e) < 10)
        return; this.select(this.lastEvent = e); let t = 0, n = 0, r = 0, i = 0, a = this.view.win.innerWidth, o = this.view.win.innerHeight; this.scrollParents.x && ({ left: r, right: a } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({ top: i, bottom: o } = this.scrollParents.y.getBoundingClientRect()); let s = Ra(this.view); e.clientX - s.left <= r + ls ? t = -us(r - e.clientX) : e.clientX + s.right >= a - ls && (t = us(e.clientX - a)), e.clientY - s.top <= i + ls ? n = -us(i - e.clientY) : e.clientY + s.bottom >= o - ls && (n = us(e.clientY - o)), this.setScrollSpeed(t, n); }
    up(e) { this.dragging ?? this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy(); }
    destroy() { this.setScrollSpeed(0, 0); let e = this.view.contentDOM.ownerDocument; e.removeEventListener(`mousemove`, this.move), e.removeEventListener(`mouseup`, this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null; }
    setScrollSpeed(e, t) { this.scrollSpeed = { x: e, y: t }, e || t ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1); }
    scroll() { let { x: e, y: t } = this.scrollSpeed; e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0), t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0), (e || t) && this.view.win.scrollBy(e, t), this.dragging === !1 && this.select(this.lastEvent); }
    select(e) { let { view: t } = this, n = Lo(this.atoms, this.style.get(e, this.extend, this.multiple)); (this.mustSelect || !n.eq(t.state.selection, this.dragging === !1)) && this.view.dispatch({ selection: n, userEvent: `select.pointer` }), this.mustSelect = !1; }
    update(e) { e.transactions.some(e => e.isUserEvent(`input.type`)) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20); }
};
function ps(e, t) { let n = e.state.facet(ca); return n.length ? n[0](t) : B.mac ? t.metaKey : t.ctrlKey; }
function ms(e, t) { let n = e.state.facet(la); return n.length ? n[0](t) : B.mac ? !t.altKey : !t.ctrlKey; }
function hs(e, t) { let { main: n } = e.state.selection; if (n.empty)
    return !1; let r = fi(e.root); if (!r || r.rangeCount == 0)
    return !0; let i = r.getRangeAt(0).getClientRects(); for (let e = 0; e < i.length; e++) {
    let n = i[e];
    if (n.left <= t.clientX && n.right >= t.clientX && n.top <= t.clientY && n.bottom >= t.clientY)
        return !0;
} return !1; }
function gs(e, t) { if (!t.bubbles)
    return !0; if (t.defaultPrevented)
    return !1; for (let n = t.target, r; n != e.contentDOM; n = n.parentNode)
    if (!n || n.nodeType == 11 || (r = Ua.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t))
        return !1; return !0; }
var _s = Object.create(null), vs = Object.create(null), ys = B.ie && B.ie_version < 15 || B.ios && B.webkit_version < 604;
function bs(e) { let t = e.dom.parentNode; if (!t)
    return; let n = t.appendChild(document.createElement(`textarea`)); n.style.cssText = `position: fixed; left: -10000px; top: 10px`, n.focus(), setTimeout(() => { e.focus(), n.remove(), Ss(e, n.value); }, 50); }
function xs(e, t, n) { for (let r of e.facet(t))
    n = r(n, e); return n; }
function Ss(e, t) { t = xs(e.state, ha, t); let { state: n } = e, r, i = 1, a = n.toText(t), o = a.lines == n.selection.ranges.length; if (Ps != null && n.selection.ranges.every(e => e.empty) && Ps == a.toString()) {
    let e = -1;
    r = n.changeByRange(r => { let s = n.doc.lineAt(r.from); if (s.from == e)
        return { range: r }; e = s.from; let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak); return { changes: { from: s.from, insert: c }, range: R.cursor(r.from + c.length) }; });
}
else
    r = o ? n.changeByRange(e => { let t = a.line(i++); return { changes: { from: e.from, to: e.to, insert: t.text }, range: R.cursor(e.from + t.length) }; }) : n.replaceSelection(a); e.dispatch(r, { userEvent: `input.paste`, scrollIntoView: !0 }); }
vs.scroll = e => { let t = e.inputState; t.lastScrollTop = e.scrollDOM.scrollTop, t.lastScrollLeft = e.scrollDOM.scrollLeft, B.ios && !t.touchActive && (t.lastIOSMomentumScroll = Date.now()); }, vs.wheel = vs.mousewheel = e => { e.inputState.lastWheelEvent = Date.now(); }, _s.keydown = (e, t) => (e.inputState.setSelectionOrigin(`select`), t.keyCode == 27 && e.inputState.tabFocusMode != 0 && (e.inputState.tabFocusMode = Date.now() + 2e3), !1), vs.touchstart = (e, t) => { let n = e.inputState, r = t.targetTouches[0]; n.touchActive = !0, n.lastTouchTime = Date.now(), r && (n.lastTouchX = r.clientX, n.lastTouchY = r.clientY), n.setSelectionOrigin(`select.pointer`); }, vs.touchmove = e => { e.inputState.setSelectionOrigin(`select.pointer`); }, vs.touchend = (e, t) => { e.inputState.touchActive = !1; }, _s.mousedown = (e, t) => { if (e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3)
    return !1; let n = null; for (let r of e.state.facet(ua))
    if (n = r(e, t), n)
        break; if (!n && t.button == 0 && (n = ks(e, t)), n) {
    let r = !e.hasFocus;
    e.inputState.startMouseSelection(new fs(e, t, n, r)), r && e.observer.ignore(() => { Ai(e.contentDOM); let t = e.root.activeElement; t && !t.contains(e.contentDOM) && t.blur(); });
    let i = e.inputState.mouseSelection;
    if (i)
        return i.start(t), i.dragging === !1;
}
else
    e.inputState.setSelectionOrigin(`select.pointer`); return !1; };
function Cs(e, t, n, r) { if (r == 1)
    return R.cursor(t, n); if (r == 2)
    return ko(e.state, t, n); {
    let r = e.docView.lineAt(t, n), i = e.state.doc.lineAt(r ? r.posAtEnd : t), a = r ? r.posAtStart : i.from, o = r ? r.posAtEnd : i.to;
    return o < e.state.doc.length && o == i.to && o++, R.undirectionalRange(a, o);
} }
var ws = B.ie && B.ie_version <= 11, Ts = null, Es = 0, Ds = 0;
function Os(e) { if (!ws)
    return e.detail; let t = Ts, n = Ds; return Ts = e, Ds = Date.now(), Es = !t || n > Date.now() - 400 && Math.abs(t.clientX - e.clientX) < 2 && Math.abs(t.clientY - e.clientY) < 2 ? (Es + 1) % 3 : 1; }
function ks(e, t) { let n = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1), r = Os(t), i = e.state.selection; return { update(e) { e.docChanged && (n.pos = e.changes.mapPos(n.pos), i = i.map(e.changes)); }, get(t, a, o) { let s = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1), c, l = Cs(e, s.pos, s.assoc, r); if (n.pos != s.pos && !a) {
        let t = Cs(e, n.pos, n.assoc, r), i = Math.min(t.from, l.from), a = Math.max(t.to, l.to);
        l = i < l.from ? R.range(i, a, l.assoc) : R.range(a, i, l.assoc);
    } return a ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc)) : o && r == 1 && i.ranges.length > 1 && (c = As(i, s.pos)) ? c : o ? i.addRange(l) : R.create([l]); } }; }
function As(e, t) { for (let n = 0; n < e.ranges.length; n++) {
    let { from: r, to: i } = e.ranges[n];
    if (r <= t && i >= t)
        return R.create(e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)), e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n));
} return null; }
_s.dragstart = (e, t) => { let { selection: { main: n } } = e.state; if (t.target.draggable) {
    let r = e.docView.tile.nearest(t.target);
    if (r && r.isWidget()) {
        let e = r.posAtStart, t = e + r.length;
        (e >= n.to || t <= n.from) && (n = R.undirectionalRange(e, t));
    }
} let { inputState: r } = e; return r.mouseSelection && (r.mouseSelection.dragging = !0), r.draggedContent = n, t.dataTransfer && (t.dataTransfer.setData(`Text`, xs(e.state, ga, e.state.sliceDoc(n.from, n.to))), t.dataTransfer.effectAllowed = `copyMove`), !1; }, _s.dragend = e => (e.inputState.draggedContent = null, !1);
function js(e, t, n, r) { if (n = xs(e.state, ha, n), !n)
    return; let i = e.posAtCoords({ x: t.clientX, y: t.clientY }, !1), { draggedContent: a } = e.inputState, o = r && a && ms(e, t) ? { from: a.from, to: a.to } : null, s = { from: i, insert: n }, c = e.state.changes(o ? [o, s] : s); e.focus(), e.dispatch({ changes: c, selection: { anchor: c.mapPos(i, -1), head: c.mapPos(i, 1) }, userEvent: o ? `move.drop` : `input.drop` }), e.inputState.draggedContent = null; }
_s.drop = (e, t) => { if (!t.dataTransfer)
    return !1; if (e.state.readOnly)
    return !0; let n = t.dataTransfer.files; if (n && n.length) {
    let r = Array(n.length), i = 0, a = () => { ++i == n.length && js(e, t, r.filter(e => e != null).join(e.state.lineBreak), !1); };
    for (let e = 0; e < n.length; e++) {
        let t = new FileReader;
        t.onerror = a, t.onload = () => { /[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result), a(); }, t.readAsText(n[e]);
    }
    return !0;
} {
    let n = t.dataTransfer.getData(`Text`);
    if (n)
        return js(e, t, n, !0), !0;
} return !1; }, _s.paste = (e, t) => { if (e.state.readOnly)
    return !0; e.observer.flush(); let n = ys ? null : t.clipboardData; return n ? (Ss(e, n.getData(`text/plain`) || n.getData(`text/uri-list`)), !0) : (bs(e), !1); };
function Ms(e, t) { let n = e.dom.parentNode; if (!n)
    return; let r = n.appendChild(document.createElement(`textarea`)); r.style.cssText = `position: fixed; left: -10000px; top: 10px`, r.value = t, r.focus(), r.selectionEnd = t.length, r.selectionStart = 0, setTimeout(() => { r.remove(), e.focus(); }, 50); }
function Ns(e) { let t = [], n = [], r = !1; for (let r of e.selection.ranges)
    r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r)); if (!t.length) {
    let i = -1;
    for (let { from: r } of e.selection.ranges) {
        let a = e.doc.lineAt(r);
        a.number > i && (t.push(a.text), n.push({ from: a.from, to: Math.min(e.doc.length, a.to + 1) })), i = a.number;
    }
    r = !0;
} return { text: xs(e, ga, t.join(e.lineBreak)), ranges: n, linewise: r }; }
var Ps = null;
_s.copy = _s.cut = (e, t) => { if (!mi(e.contentDOM, e.observer.selectionRange))
    return !1; let { text: n, ranges: r, linewise: i } = Ns(e.state); if (!n && !i)
    return !1; Ps = i ? n : null, t.type == `cut` && !e.state.readOnly && e.dispatch({ changes: r, scrollIntoView: !0, userEvent: `delete.cut` }); let a = ys ? null : t.clipboardData; return a ? (a.clearData(), a.setData(`text/plain`, n), !0) : (Ms(e, n), !1); };
var Fs = Un.define();
function Is(e, t) { let n = []; for (let r of e.facet(ma)) {
    let i = r(e, t);
    i && n.push(i);
} return n.length ? e.update({ effects: n, annotations: Fs.of(!0) }) : null; }
function Ls(e) { setTimeout(() => { let t = e.hasFocus; if (t != e.inputState.notifiedFocused) {
    let n = Is(e.state, t);
    n ? e.dispatch(n) : e.update([]);
} }, 10); }
vs.focus = e => { e.inputState.lastFocusTime = Date.now(), !e.scrollDOM.scrollTop && (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) && (e.scrollDOM.scrollTop = e.inputState.lastScrollTop, e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft), Ls(e); }, vs.blur = e => { e.observer.clearSelectionRange(), Ls(e); }, vs.compositionstart = vs.compositionupdate = e => { e.observer.editContext || (e.inputState.compositionFirstChange ?? (e.inputState.compositionFirstChange = !0), e.inputState.composing < 0 && (e.inputState.composing = 0)); }, vs.compositionend = e => { e.observer.editContext || (e.inputState.composing = -1, e.inputState.compositionEndedAt = Date.now(), e.inputState.compositionPendingKey = !0, e.inputState.compositionPendingChange = e.observer.pendingRecords().length > 0, e.inputState.compositionFirstChange = null, B.chrome && B.android ? e.observer.flushSoon() : e.inputState.compositionPendingChange ? Promise.resolve().then(() => e.observer.flush()) : setTimeout(() => { e.inputState.composing < 0 && e.docView.hasComposition && e.update([]); }, 50)); }, vs.contextmenu = e => { e.inputState.lastContextMenu = Date.now(); }, _s.beforeinput = (e, t) => { if ((t.inputType == `insertText` || t.inputType == `insertCompositionText`) && (e.inputState.insertingText = t.data, e.inputState.insertingTextAt = Date.now()), t.inputType == `insertReplacementText` && e.observer.editContext) {
    let n = t.dataTransfer?.getData(`text/plain`), r = t.getTargetRanges();
    if (n && r.length) {
        let t = r[0];
        return Xo(e, { from: e.posAtDOM(t.startContainer, t.startOffset), to: e.posAtDOM(t.endContainer, t.endOffset), insert: e.state.toText(n) }, null), !0;
    }
} let n; if (B.chrome && B.android && (n = os.find(e => e.inputType == t.inputType)) && (e.observer.delayAndroidKey(n.key, n.keyCode), n.key == `Backspace` || n.key == `Delete`)) {
    let t = window.visualViewport?.height || 0;
    setTimeout(() => { (window.visualViewport?.height || 0) > t + 10 && e.hasFocus && (e.contentDOM.blur(), e.focus()); }, 100);
} return B.ios && t.inputType == `deleteContentForward` && e.observer.flushSoon(), B.safari && t.inputType == `insertText` && e.inputState.composing >= 0 && setTimeout(() => vs.compositionend(e, t), 20), !1; };
var Rs = new Set;
function zs(e) { Rs.has(e) || (Rs.add(e), e.addEventListener(`copy`, () => { }), e.addEventListener(`cut`, () => { })); }
var Bs = [`pre-wrap`, `normal`, `pre-line`, `break-spaces`], Vs = !1;
function Hs() { Vs = !1; }
var Us = class {
    constructor(e) { this.lineWrapping = e, this.doc = qt.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30; }
    heightForGap(e, t) { let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1; return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * .5) / this.lineLength))), this.lineHeight * n; }
    heightForLine(e) { return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight; }
    setDoc(e) { return this.doc = e, this; }
    mustRefreshForWrapping(e) { return Bs.indexOf(e) > -1 != this.lineWrapping; }
    mustRefreshForHeights(e) { let t = !1; for (let n = 0; n < e.length; n++) {
        let r = e[n];
        r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = !0, this.heightSamples[Math.floor(r * 10)] = !0);
    } return t; }
    refresh(e, t, n, r, i, a) { let o = Bs.indexOf(e) > -1, s = Math.abs(t - this.lineHeight) > .3 || this.lineWrapping != o; if (this.lineWrapping = o, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = i, s) {
        this.heightSamples = {};
        for (let e = 0; e < a.length; e++) {
            let t = a[e];
            t < 0 ? e++ : this.heightSamples[Math.floor(t * 10)] = !0;
        }
    } return s; }
}, Ws = class {
    constructor(e, t) { this.from = e, this.heights = t, this.index = 0; }
    get more() { return this.index < this.heights.length; }
}, Gs = class e {
    constructor(e, t, n, r, i) { this.from = e, this.length = t, this.top = n, this.height = r, this._content = i; }
    get type() { return typeof this._content == `number` ? ri.Text : Array.isArray(this._content) ? this._content : this._content.type; }
    get to() { return this.from + this.length; }
    get bottom() { return this.top + this.height; }
    get widget() { return this._content instanceof si ? this._content.widget : null; }
    get widgetLineBreaks() { return typeof this._content == `number` ? this._content : 0; }
    join(t) { let n = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t]); return new e(this.from, this.length + t.length, this.top, this.height + t.height, n); }
}, Ks = (function (e) { return e[e.ByPos = 0] = `ByPos`, e[e.ByHeight = 1] = `ByHeight`, e[e.ByPosNoHeight = 2] = `ByPosNoHeight`, e; })(Ks ||= {}), qs = .001, Js = class e {
    constructor(e, t, n = 2) { this.length = e, this.height = t, this.flags = n; }
    get outdated() { return (this.flags & 2) > 0; }
    set outdated(e) { this.flags = (e ? 2 : 0) | this.flags & -3; }
    setHeight(e) { this.height != e && (Math.abs(this.height - e) > qs && (Vs = !0), this.height = e); }
    replace(t, n, r) { return e.of(r); }
    decomposeLeft(e, t) { t.push(this); }
    decomposeRight(e, t) { t.push(this); }
    applyChanges(e, t, n, r) { let i = this, a = n.doc; for (let o = r.length - 1; o >= 0; o--) {
        let { fromA: s, toA: c, fromB: l, toB: u } = r[o], d = i.lineAt(s, Ks.ByPosNoHeight, n.setDoc(t), 0, 0), f = d.to >= c ? d : i.lineAt(c, Ks.ByPosNoHeight, n, 0, 0);
        for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA;)
            s = r[o - 1].fromA, l = r[o - 1].fromB, o--, s < d.from && (d = i.lineAt(s, Ks.ByPosNoHeight, n, 0, 0));
        l += d.from - s, s = d.from;
        let p = rc.build(n.setDoc(a), e, l, u);
        i = Ys(i, i.replace(s, c, p));
    } return i.updateHeight(n, 0); }
    static empty() { return new Qs(0, 0, 0); }
    static of(t) { if (t.length == 1)
        return t[0]; let n = 0, r = t.length, i = 0, a = 0; for (;;)
        if (n == r) {
            if (i > a * 2) {
                let e = t[n - 1];
                e.break ? t.splice(--n, 1, e.left, null, e.right) : t.splice(--n, 1, e.left, e.right), r += 1 + e.break, i -= e.size;
            }
            else if (a > i * 2) {
                let e = t[r];
                e.break ? t.splice(r, 1, e.left, null, e.right) : t.splice(r, 1, e.left, e.right), r += 2 + e.break, a -= e.size;
            }
            else
                break;
        }
        else if (i < a) {
            let e = t[n++];
            e && (i += e.size);
        }
        else {
            let e = t[--r];
            e && (a += e.size);
        } let o = 0; return t[n - 1] == null ? (o = 1, n--) : t[n] ?? (o = 1, r++), new ec(e.of(t.slice(0, n)), o, e.of(t.slice(r))); }
};
function Ys(e, t) { return e == t ? e : (e.constructor != t.constructor && (Vs = !0), t); }
Js.prototype.size = 1;
var Xs = ii.replace({}), Zs = class extends Js {
    constructor(e, t, n) { super(e, t), this.deco = n, this.spaceAbove = 0; }
    mainBlock(e, t) { return new Gs(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0); }
    blockAt(e, t, n, r) { return this.spaceAbove && e < n + this.spaceAbove ? new Gs(r, 0, n, this.spaceAbove, Xs) : this.mainBlock(n, r); }
    lineAt(e, t, n, r, i) { let a = this.mainBlock(r, i); return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a; }
    forEachLine(e, t, n, r, i, a) { e <= i + this.length && t >= i && a(this.lineAt(0, Ks.ByPos, n, r, i)); }
    setMeasuredHeight(e) { let t = e.heights[e.index++]; t < 0 ? (this.spaceAbove = -t, t = e.heights[e.index++]) : this.spaceAbove = 0, this.setHeight(t); }
    updateHeight(e, t = 0, n = !1, r) { return r && r.from <= t && r.more && this.setMeasuredHeight(r), this.outdated = !1, this; }
    toString() { return `block(${this.length})`; }
}, Qs = class e extends Zs {
    constructor(e, t, n) { super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = n; }
    mainBlock(e, t) { return new Gs(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.breaks); }
    replace(t, n, r) { let i = r[0]; return r.length == 1 && (i instanceof e || i instanceof $s && i.flags & 4) && Math.abs(this.length - i.length) < 10 ? (i instanceof $s ? i = new e(i.length, this.height, this.spaceAbove) : i.height = this.height, this.outdated || (i.outdated = !1), i) : Js.of(r); }
    updateHeight(e, t = 0, n = !1, r) { return r && r.from <= t && r.more ? this.setMeasuredHeight(r) : (n || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight)), this.outdated = !1, this; }
    toString() { return `line(${this.length}${this.collapsed ? -this.collapsed : ``}${this.widgetHeight ? `:` + this.widgetHeight : ``})`; }
}, $s = class e extends Js {
    constructor(e) { super(e, 0); }
    heightMetrics(e, t) { let n = e.doc.lineAt(t).number, r = e.doc.lineAt(t + this.length).number, i = r - n + 1, a, o = 0; if (e.lineWrapping) {
        let t = Math.min(this.height, e.lineHeight * i);
        a = t / i, this.length > i + 1 && (o = (this.height - t) / (this.length - i - 1));
    }
    else
        a = this.height / i; return { firstLine: n, lastLine: r, perLine: a, perChar: o }; }
    blockAt(e, t, n, r) { let { firstLine: i, lastLine: a, perLine: o, perChar: s } = this.heightMetrics(t, r); if (t.lineWrapping) {
        let i = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)), a = t.doc.lineAt(i), c = o + a.length * s, l = Math.max(n, e - c / 2);
        return new Gs(a.from, a.length, l, c, 0);
    } {
        let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))), { from: s, length: c } = t.doc.line(i + r);
        return new Gs(s, c, n + o * r, o, 0);
    } }
    lineAt(e, t, n, r, i) { if (t == Ks.ByHeight)
        return this.blockAt(e, n, r, i); if (t == Ks.ByPosNoHeight) {
        let { from: t, to: r } = n.doc.lineAt(e);
        return new Gs(t, r - t, 0, 0, 0);
    } let { firstLine: a, perLine: o, perChar: s } = this.heightMetrics(n, i), c = n.doc.lineAt(e), l = o + c.length * s, u = c.number - a, d = r + o * u + s * (c.from - i - u); return new Gs(c.from, c.length, Math.max(r, Math.min(d, r + this.height - l)), l, 0); }
    forEachLine(e, t, n, r, i, a) { e = Math.max(e, i), t = Math.min(t, i + this.length); let { firstLine: o, perLine: s, perChar: c } = this.heightMetrics(n, i); for (let l = e, u = r; l <= t;) {
        let t = n.doc.lineAt(l);
        if (l == e) {
            let n = t.number - o;
            u += s * n + c * (e - i - n);
        }
        let r = s + c * t.length;
        a(new Gs(t.from, t.length, u, r, 0)), u += r, l = t.to + 1;
    } }
    replace(t, n, r) { let i = this.length - n; if (i > 0) {
        let t = r[r.length - 1];
        t instanceof e ? r[r.length - 1] = new e(t.length + i) : r.push(null, new e(i - 1));
    } if (t > 0) {
        let n = r[0];
        n instanceof e ? r[0] = new e(t + n.length) : r.unshift(new e(t - 1), null);
    } return Js.of(r); }
    decomposeLeft(t, n) { n.push(new e(t - 1), null); }
    decomposeRight(t, n) { n.push(null, new e(this.length - t - 1)); }
    updateHeight(t, n = 0, r = !1, i) { let a = n + this.length; if (i && i.from <= n + this.length && i.more) {
        let r = [], o = Math.max(n, i.from), s = -1;
        for (i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n)); o <= a && i.more;) {
            let e = t.doc.lineAt(o).length;
            r.length && r.push(null);
            let n = i.heights[i.index++], a = 0;
            n < 0 && (a = -n, n = i.heights[i.index++]), s == -1 ? s = n : Math.abs(n - s) >= qs && (s = -2);
            let c = new Qs(e, n, a);
            c.outdated = !1, r.push(c), o += e + 1;
        }
        o <= a && r.push(null, new e(a - o).updateHeight(t, o));
        let c = Js.of(r);
        return (s < 0 || Math.abs(c.height - this.height) >= qs || Math.abs(s - this.heightMetrics(t, n).perLine) >= qs) && (Vs = !0), Ys(this, c);
    } return (r || this.outdated) && (this.setHeight(t.heightForGap(n, n + this.length)), this.outdated = !1), this; }
    toString() { return `gap(${this.length})`; }
}, ec = class extends Js {
    constructor(e, t, n) { super(e.length + t + n.length, e.height + n.height, t | (e.outdated || n.outdated ? 2 : 0)), this.left = e, this.right = n, this.size = e.size + n.size; }
    get break() { return this.flags & 1; }
    blockAt(e, t, n, r) { let i = n + this.left.height; return e < i ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, i, r + this.left.length + this.break); }
    lineAt(e, t, n, r, i) { let a = r + this.left.height, o = i + this.left.length + this.break, s = t == Ks.ByHeight ? e < a : e < o, c = s ? this.left.lineAt(e, t, n, r, i) : this.right.lineAt(e, t, n, a, o); if (this.break || (s ? c.to < o : c.from > o))
        return c; let l = t == Ks.ByPosNoHeight ? Ks.ByPosNoHeight : Ks.ByPos; return s ? c.join(this.right.lineAt(o, l, n, a, o)) : this.left.lineAt(o, l, n, r, i).join(c); }
    forEachLine(e, t, n, r, i, a) { let o = r + this.left.height, s = i + this.left.length + this.break; if (this.break)
        e < s && this.left.forEachLine(e, t, n, r, i, a), t >= s && this.right.forEachLine(e, t, n, o, s, a);
    else {
        let c = this.lineAt(s, Ks.ByPos, n, r, i);
        e < c.from && this.left.forEachLine(e, c.from - 1, n, r, i, a), c.to >= e && c.from <= t && a(c), t > c.to && this.right.forEachLine(c.to + 1, t, n, o, s, a);
    } }
    replace(e, t, n) { let r = this.left.length + this.break; if (t < r)
        return this.balanced(this.left.replace(e, t, n), this.right); if (e > this.left.length)
        return this.balanced(this.left, this.right.replace(e - r, t - r, n)); let i = []; e > 0 && this.decomposeLeft(e, i); let a = i.length; for (let e of n)
        i.push(e); if (e > 0 && tc(i, a - 1), t < this.length) {
        let e = i.length;
        this.decomposeRight(t, i), tc(i, e);
    } return Js.of(i); }
    decomposeLeft(e, t) { let n = this.left.length; if (e <= n)
        return this.left.decomposeLeft(e, t); t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t); }
    decomposeRight(e, t) { let n = this.left.length, r = n + this.break; if (e >= r)
        return this.right.decomposeRight(e - r, t); e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right); }
    balanced(e, t) { return e.size > 2 * t.size || t.size > 2 * e.size ? Js.of(this.break ? [e, null, t] : [e, t]) : (this.left = Ys(this.left, e), this.right = Ys(this.right, t), this.setHeight(e.height + t.height), this.outdated = e.outdated || t.outdated, this.size = e.size + t.size, this.length = e.length + this.break + t.length, this); }
    updateHeight(e, t = 0, n = !1, r) { let { left: i, right: a } = this, o = t + i.length + this.break, s = null; return r && r.from <= t + i.length && r.more ? s = i = i.updateHeight(e, t, n, r) : i.updateHeight(e, t, n), r && r.from <= o + a.length && r.more ? s = a = a.updateHeight(e, o, n, r) : a.updateHeight(e, o, n), s ? this.balanced(i, a) : (this.height = this.left.height + this.right.height, this.outdated = !1, this); }
    toString() { return this.left + (this.break ? ` ` : `-`) + this.right; }
};
function tc(e, t) { let n, r; e[t] == null && (n = e[t - 1]) instanceof $s && (r = e[t + 1]) instanceof $s && e.splice(t - 1, 3, new $s(n.length + 1 + r.length)); }
var nc = 5, rc = class e {
    constructor(e, t) { this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e; }
    get isCovered() { return this.covering && this.nodes[this.nodes.length - 1] == this.covering; }
    span(e, t) { if (this.lineStart > -1) {
        let e = Math.min(t, this.lineEnd), n = this.nodes[this.nodes.length - 1];
        n instanceof Qs ? n.length += e - this.pos : (e > this.pos || !this.isCovered) && this.nodes.push(new Qs(e - this.pos, -1, 0)), this.writtenTo = e, t > e && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1);
    } this.pos = t; }
    point(e, t, n) { if (e < t || n.heightRelevant) {
        let r = n.widget ? n.widget.estimatedHeight : 0, i = n.widget ? n.widget.lineBreaks : 0;
        r < 0 && (r = this.oracle.lineHeight);
        let a = t - e;
        n.block ? this.addBlock(new Zs(a, r, n)) : (a || i || r >= nc) && this.addLineDeco(r, i, a);
    }
    else
        t > e && this.span(e, t); this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to); }
    enterLine() { if (this.lineStart > -1)
        return; let { from: e, to: t } = this.oracle.doc.lineAt(this.pos); this.lineStart = e, this.lineEnd = t, this.writtenTo < e && ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)), this.nodes.push(null)), this.pos > e && this.nodes.push(new Qs(this.pos - e, -1, 0)), this.writtenTo = this.pos; }
    blankContent(e, t) { let n = new $s(t - e); return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n; }
    ensureLine() { this.enterLine(); let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null; if (e instanceof Qs)
        return e; let t = new Qs(0, -1, 0); return this.nodes.push(t), t; }
    addBlock(e) { this.enterLine(); let t = e.deco; t && t.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(e), this.writtenTo = this.pos += e.length, t && t.endSide > 0 && (this.covering = e); }
    addLineDeco(e, t, n) { let r = this.ensureLine(); r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos += n; }
    finish(e) { let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1]; this.lineStart > -1 && !(t instanceof Qs) && !this.isCovered ? this.nodes.push(new Qs(0, -1, 0)) : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)); let n = e; for (let e of this.nodes)
        e instanceof Qs && e.updateHeight(this.oracle, n), n += e ? e.length : 1; return this.nodes; }
    static build(t, n, r, i) { let a = new e(r, t); return mr.spans(n, r, i, a, 0), a.finish(r); }
};
function ic(e, t, n) { let r = new ac; return mr.compare(e, t, n, r, 0), r.changes; }
var ac = class {
    constructor() { this.changes = []; }
    compareRange() { }
    comparePoint(e, t, n, r) { (e < t || n && n.heightRelevant || r && r.heightRelevant) && ui(e, t, this.changes, 5); }
};
function oc(e, t) { let n = e.getBoundingClientRect(), r = e.ownerDocument, i = r.defaultView || window, a = Math.max(0, n.left), o = Math.min(i.innerWidth, n.right), s = Math.max(0, n.top), c = Math.min(i.innerHeight, n.bottom); for (let t = e.parentNode; t && t != r.body;)
    if (t.nodeType == 1) {
        let n = t, r = window.getComputedStyle(n);
        if ((n.scrollHeight > n.clientHeight || n.scrollWidth > n.clientWidth) && r.overflow != `visible`) {
            let r = n.getBoundingClientRect();
            a = Math.max(a, r.left), o = Math.min(o, r.right), s = Math.max(s, r.top), c = Math.min(t == e.parentNode ? i.innerHeight : c, r.bottom);
        }
        t = r.position == `absolute` || r.position == `fixed` ? n.offsetParent : n.parentNode;
    }
    else if (t.nodeType == 11)
        t = t.host;
    else
        break; return { left: a - n.left, right: Math.max(a, o) - n.left, top: s - (n.top + t), bottom: Math.max(s, c) - (n.top + t) }; }
function sc(e) { let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView || window; return t.left < n.innerWidth && t.right > 0 && t.top < n.innerHeight && t.bottom > 0; }
function cc(e, t) { let n = e.getBoundingClientRect(); return { left: 0, right: n.right - n.left, top: t, bottom: n.bottom - (n.top + t) }; }
var lc = class {
    constructor(e, t, n, r) { this.from = e, this.to = t, this.size = n, this.displaySize = r; }
    static same(e, t) { if (e.length != t.length)
        return !1; for (let n = 0; n < e.length; n++) {
        let r = e[n], i = t[n];
        if (r.from != i.from || r.to != i.to || r.size != i.size)
            return !1;
    } return !0; }
    draw(e, t) { return ii.replace({ widget: new uc(this.displaySize * (t ? e.scaleY : e.scaleX), t) }).range(this.from, this.to); }
}, uc = class extends ni {
    constructor(e, t) { super(), this.size = e, this.vertical = t; }
    eq(e) { return e.size == this.size && e.vertical == this.vertical; }
    toDOM() { let e = document.createElement(`div`); return this.vertical ? e.style.height = this.size + `px` : (e.style.width = this.size + `px`, e.style.height = `2px`, e.style.display = `inline-block`), e; }
    get estimatedHeight() { return this.vertical ? this.size : -1; }
}, dc = class {
    constructor(e, t) { this.view = e, this.state = t, this.pixelViewport = { left: 0, right: window.innerWidth, top: 0, bottom: 0 }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = _c, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = zi.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1; let n = t.facet(Aa).some(e => typeof e != `function` && e.class == `cm-lineWrapping`); this.heightOracle = new Us(n), this.stateDeco = vc(t), this.heightMap = Js.empty().applyChanges(this.stateDeco, qt.empty, this.heightOracle.setDoc(t.doc), [new Ba(0, 0, 0, t.doc.length)]); for (let e = 0; e < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); e++)
        ; this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ii.set(this.lineGaps.map(e => e.draw(this, !1))), this.scrollParent = e.scrollDOM, this.computeVisibleRanges(); }
    updateForViewport() { let e = [this.viewport], { main: t } = this.state.selection; for (let n = 0; n <= 1; n++) {
        let r = n ? t.head : t.anchor;
        if (!e.some(({ from: e, to: t }) => r >= e && r <= t)) {
            let { from: t, to: n } = this.lineBlockAt(r);
            e.push(new fc(t, n));
        }
    } return this.viewports = e.sort((e, t) => e.from - t.from), this.updateScaler(); }
    updateScaler() { let e = this.scaler; return this.scaler = this.heightMap.height <= 7e6 ? _c : new yc(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2; }
    updateViewportLines() { this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, e => { this.viewportLines.push(bc(e, this.scaler)); }); }
    update(e, t = null) { this.state = e.state; let n = this.stateDeco; this.stateDeco = vc(this.state); let r = e.changedRanges, i = Ba.extendWithRanges(r, ic(n, this.stateDeco, e ? e.changes : ln.empty(this.state.doc.length))), a = this.heightMap.height, o = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset); Hs(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), i), (this.heightMap.height != a || Vs) && (e.flags |= 2), o ? (this.scrollAnchorPos = e.changes.mapPos(o.from, -1), this.scrollAnchorHeight = o.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = a); let s = i.length ? this.mapViewport(this.viewport, e.changes) : this.viewport; (t && (t.range.head < s.from || t.range.head > s.to) || !this.viewportIsAppropriate(s)) && (s = this.getViewport(0, t)); let c = s.from != this.viewport.from || s.to != this.viewport.to; this.viewport = s, e.flags |= this.updateForViewport(), (c || !e.changes.empty || e.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))), e.flags |= this.computeVisibleRanges(e.changes), t && (this.scrollTarget = t), !this.mustEnforceCursorAssoc && (e.selectionSet || e.focusChanged) && e.view.lineWrapping && e.state.selection.main.empty && e.state.selection.main.assoc && !e.state.facet(va) && (this.mustEnforceCursorAssoc = !0); }
    measure() { let { view: e } = this, t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, i = n.whiteSpace; this.defaultTextDirection = n.direction == `rtl` ? zi.RTL : zi.LTR; let a = this.heightOracle.mustRefreshForWrapping(i) || this.mustMeasureContent === `refresh`, o = t.getBoundingClientRect(), s = a || this.mustMeasureContent || this.contentDOMHeight != o.height; this.contentDOMHeight = o.height, this.mustMeasureContent = !1; let c = 0, l = 0; if (o.width && o.height) {
        let { scaleX: e, scaleY: n } = Ci(t, o);
        (e > .005 && Math.abs(this.scaleX - e) > .005 || n > .005 && Math.abs(this.scaleY - n) > .005) && (this.scaleX = e, this.scaleY = n, c |= 16, a = s = !0);
    } let u = (parseInt(n.paddingTop) || 0) * this.scaleY, d = (parseInt(n.paddingBottom) || 0) * this.scaleY; (this.paddingTop != u || this.paddingBottom != d) && (this.paddingTop = u, this.paddingBottom = d, c |= 18), this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (s = !0), this.editorWidth = e.scrollDOM.clientWidth, c |= 16); let f = Ti(this.view.contentDOM, !1).y; f != this.scrollParent && (this.scrollParent = f, this.scrollAnchorHeight = -1, this.scrollOffset = 0); let p = this.getScrollOffset(); this.scrollOffset != p && (this.scrollAnchorHeight = -1, this.scrollOffset = p), this.scrolledToBottom = Fi(this.scrollParent || e.win); let m = (this.printing ? cc : oc)(t, this.paddingTop), h = m.top - this.pixelViewport.top, g = m.bottom - this.pixelViewport.bottom; this.pixelViewport = m; let _ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left; if (_ != this.inView && (this.inView = _, _ && (s = !0)), !this.inView && !this.scrollTarget && !sc(e.dom))
        return 0; let v = o.width; if ((this.contentDOMWidth != v || this.editorHeight != e.scrollDOM.clientHeight) && (this.contentDOMWidth = o.width, this.editorHeight = e.scrollDOM.clientHeight, c |= 16), s) {
        let t = e.docView.measureVisibleLineHeights(this.viewport);
        if (r.mustRefreshForHeights(t) && (a = !0), a || r.lineWrapping && Math.abs(v - this.contentDOMWidth) > r.charWidth) {
            let { lineHeight: n, charWidth: o, textHeight: s } = e.docView.measureTextSize();
            a = n > 0 && r.refresh(i, n, o, s, Math.max(5, v / o), t), a && (e.docView.minWidth = 0, c |= 16);
        }
        h > 0 && g > 0 ? l = Math.max(h, g) : h < 0 && g < 0 && (l = Math.min(h, g)), Hs();
        for (let n of this.viewports) {
            let i = n.from == this.viewport.from ? t : e.docView.measureVisibleLineHeights(n);
            this.heightMap = (a ? Js.empty().applyChanges(this.stateDeco, qt.empty, this.heightOracle, [new Ba(0, 0, 0, e.state.doc.length)]) : this.heightMap).updateHeight(r, 0, a, new Ws(n.from, i));
        }
        Vs && (c |= 2);
    } let y = !this.viewportIsAppropriate(this.viewport, l) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to); return y && (c & 2 && (c |= this.updateScaler()), this.viewport = this.getViewport(l, this.scrollTarget), c |= this.updateForViewport()), (c & 2 || y) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(a ? [] : this.lineGaps, e)), c |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, e.docView.enforceCursorAssoc()), c; }
    get visibleTop() { return this.scaler.fromDOM(this.pixelViewport.top); }
    get visibleBottom() { return this.scaler.fromDOM(this.pixelViewport.bottom); }
    getViewport(e, t) { let n = .5 - Math.max(-.5, Math.min(.5, e / 1e3 / 2)), r = this.heightMap, i = this.heightOracle, { visibleTop: a, visibleBottom: o } = this, s = new fc(r.lineAt(a - n * 1e3, Ks.ByHeight, i, 0, 0).from, r.lineAt(o + (1 - n) * 1e3, Ks.ByHeight, i, 0, 0).to); if (t) {
        let { head: e } = t.range;
        if (e < s.from || e > s.to) {
            let n = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), a = r.lineAt(e, Ks.ByPos, i, 0, 0), o;
            o = t.y == `center` ? (a.top + a.bottom) / 2 - n / 2 : t.y == `start` || t.y == `nearest` && e < s.from ? a.top : a.bottom - n, s = new fc(r.lineAt(o - 500, Ks.ByHeight, i, 0, 0).from, r.lineAt(o + n + 500, Ks.ByHeight, i, 0, 0).to);
        }
    } return s; }
    mapViewport(e, t) { let n = t.mapPos(e.from, -1), r = t.mapPos(e.to, 1); return new fc(this.heightMap.lineAt(n, Ks.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, Ks.ByPos, this.heightOracle, 0, 0).to); }
    viewportIsAppropriate({ from: e, to: t }, n = 0) { if (!this.inView)
        return !0; let { top: r } = this.heightMap.lineAt(e, Ks.ByPos, this.heightOracle, 0, 0), { bottom: i } = this.heightMap.lineAt(t, Ks.ByPos, this.heightOracle, 0, 0), { visibleTop: a, visibleBottom: o } = this; return (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || i >= o + Math.max(10, Math.min(n, 250))) && r > a - 2e3 && i < o + 2e3; }
    mapLineGaps(e, t) { if (!e.length || t.empty)
        return e; let n = []; for (let r of e)
        t.touchesRange(r.from, r.to) || n.push(new lc(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize)); return n; }
    ensureLineGaps(e, t) { let n = this.heightOracle.lineWrapping, r = n ? 1e4 : 2e3, i = r >> 1, a = r << 1; if (this.defaultTextDirection != zi.LTR && !n)
        return []; let o = [], s = (r, a, c, l) => { if (a - r < i)
        return; let u = this.state.selection.main, d = [u.from]; u.empty || d.push(u.to); for (let e of d)
        if (e > r && e < a) {
            s(r, e - 10, c, l), s(e + 10, a, c, l);
            return;
        } let f = gc(e, e => e.from >= c.from && e.to <= c.to && Math.abs(e.from - r) < i && Math.abs(e.to - a) < i && !d.some(t => e.from < t && e.to > t)); if (!f) {
        if (a < c.to && t && n && t.visibleRanges.some(e => e.from <= a && e.to >= a)) {
            let e = t.moveToLineBoundary(R.cursor(a), !1, !0).head;
            e > r && (a = e);
        }
        let e = this.gapSize(c, r, a, l);
        f = new lc(r, a, e, n || e < 2e6 ? e : 2e6);
    } o.push(f); }, c = t => { if (t.length < a || t.type != ri.Text)
        return; let i = pc(t.from, t.to, this.stateDeco); if (i.total < a)
        return; let o = this.scrollTarget ? this.scrollTarget.range.head : null, c, l; if (n) {
        let e = r / this.heightOracle.lineLength * this.heightOracle.lineHeight, n, a;
        if (o != null) {
            let r = hc(i, o), s = ((this.visibleBottom - this.visibleTop) / 2 + e) / t.height;
            n = r - s, a = r + s;
        }
        else
            n = (this.visibleTop - t.top - e) / t.height, a = (this.visibleBottom - t.top + e) / t.height;
        c = mc(i, n), l = mc(i, a);
    }
    else {
        let n = i.total * this.heightOracle.charWidth, a = r * this.heightOracle.charWidth, s = 0;
        if (n > 2e6)
            for (let n of e)
                n.from >= t.from && n.from < t.to && n.size != n.displaySize && n.from * this.heightOracle.charWidth + s < this.pixelViewport.left && (s = n.size - n.displaySize);
        let u = this.pixelViewport.left + s, d = this.pixelViewport.right + s, f, p;
        if (o != null) {
            let e = hc(i, o), t = ((d - u) / 2 + a) / n;
            f = e - t, p = e + t;
        }
        else
            f = (u - a) / n, p = (d + a) / n;
        c = mc(i, f), l = mc(i, p);
    } c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i); }; for (let e of this.viewportLines)
        Array.isArray(e.type) ? e.type.forEach(c) : c(e); return o; }
    gapSize(e, t, n, r) { let i = hc(r, n) - hc(r, t); return this.heightOracle.lineWrapping ? e.height * i : r.total * this.heightOracle.charWidth * i; }
    updateLineGaps(e) { lc.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = ii.set(e.map(e => e.draw(this, this.heightOracle.lineWrapping)))); }
    computeVisibleRanges(e) { let t = this.stateDeco; this.lineGaps.length && (t = t.concat(this.lineGapDeco)); let n = []; mr.spans(t, this.viewport.from, this.viewport.to, { span(e, t) { n.push({ from: e, to: t }); }, point() { } }, 20); let r = 0; if (n.length != this.visibleRanges.length)
        r = 12;
    else
        for (let t = 0; t < n.length && !(r & 8); t++) {
            let i = this.visibleRanges[t], a = n[t];
            (i.from != a.from || i.to != a.to) && (r |= 4, e && e.mapPos(i.from, -1) == a.from && e.mapPos(i.to, 1) == a.to || (r |= 8));
        } return this.visibleRanges = n, r; }
    lineBlockAt(e) { return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find(t => t.from <= e && t.to >= e) || bc(this.heightMap.lineAt(e, Ks.ByPos, this.heightOracle, 0, 0), this.scaler); }
    lineBlockAtHeight(e) { return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find(t => t.top <= e && t.bottom >= e) || bc(this.heightMap.lineAt(this.scaler.fromDOM(e), Ks.ByHeight, this.heightOracle, 0, 0), this.scaler); }
    getScrollOffset() { return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY; }
    scrollAnchorAt(e) { let t = this.lineBlockAtHeight(e + 8); return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0]; }
    elementAtHeight(e) { return bc(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler); }
    get docHeight() { return this.scaler.toDOM(this.heightMap.height); }
    get contentHeight() { return this.docHeight + this.paddingTop + this.paddingBottom; }
}, fc = class {
    constructor(e, t) { this.from = e, this.to = t; }
};
function pc(e, t, n) { let r = [], i = e, a = 0; return mr.spans(n, e, t, { span() { }, point(e, t) { e > i && (r.push({ from: i, to: e }), a += e - i), i = t; } }, 20), i < t && (r.push({ from: i, to: t }), a += t - i), { total: a, ranges: r }; }
function mc({ total: e, ranges: t }, n) { if (n <= 0)
    return t[0].from; if (n >= 1)
    return t[t.length - 1].to; let r = Math.floor(e * n); for (let e = 0;; e++) {
    let { from: n, to: i } = t[e], a = i - n;
    if (r <= a)
        return n + r;
    r -= a;
} }
function hc(e, t) { let n = 0; for (let { from: r, to: i } of e.ranges) {
    if (t <= i) {
        n += t - r;
        break;
    }
    n += i - r;
} return n / e.total; }
function gc(e, t) { for (let n of e)
    if (t(n))
        return n; }
var _c = { toDOM(e) { return e; }, fromDOM(e) { return e; }, scale: 1, eq(e) { return e == this; } };
function vc(e) { let t = e.facet(ja).filter(e => typeof e != `function`), n = e.facet(Na).filter(e => typeof e != `function`); return n.length && t.push(mr.join(n)), t; }
var yc = class e {
    constructor(e, t, n) { let r = 0, i = 0, a = 0; this.viewports = n.map(({ from: n, to: i }) => { let a = t.lineAt(n, Ks.ByPos, e, 0, 0).top, o = t.lineAt(i, Ks.ByPos, e, 0, 0).bottom; return r += o - a, { from: n, to: i, top: a, bottom: o, domTop: 0, domBottom: 0 }; }), this.scale = (7e6 - r) / (t.height - r); for (let e of this.viewports)
        e.domTop = a + (e.top - i) * this.scale, a = e.domBottom = e.domTop + (e.bottom - e.top), i = e.bottom; }
    toDOM(e) { for (let t = 0, n = 0, r = 0;; t++) {
        let i = t < this.viewports.length ? this.viewports[t] : null;
        if (!i || e < i.top)
            return r + (e - n) * this.scale;
        if (e <= i.bottom)
            return i.domTop + (e - i.top);
        n = i.bottom, r = i.domBottom;
    } }
    fromDOM(e) { for (let t = 0, n = 0, r = 0;; t++) {
        let i = t < this.viewports.length ? this.viewports[t] : null;
        if (!i || e < i.domTop)
            return n + (e - r) / this.scale;
        if (e <= i.domBottom)
            return i.top + (e - i.domTop);
        n = i.bottom, r = i.domBottom;
    } }
    eq(t) { return t instanceof e && this.scale == t.scale && this.viewports.length == t.viewports.length && this.viewports.every((e, n) => e.from == t.viewports[n].from && e.to == t.viewports[n].to); }
};
function bc(e, t) { if (t.scale == 1)
    return e; let n = t.toDOM(e.top), r = t.toDOM(e.bottom); return new Gs(e.from, e.length, n, r - n, Array.isArray(e._content) ? e._content.map(e => bc(e, t)) : e._content); }
var xc = z.define({ combine: e => e.join(` `) }), Sc = z.define({ combine: e => e.indexOf(!0) > -1 }), Cc = Mr.newName(), wc = Mr.newName(), Tc = Mr.newName(), Ec = { "&light": `.` + wc, "&dark": `.` + Tc };
function Dc(e, t, n) { return new Mr(t, { finish(t) { return /&/.test(t) ? t.replace(/&\w*/, t => { if (t == `&`)
        return e; if (!n || !n[t])
        throw RangeError(`Unsupported selector: ${t}`); return n[t]; }) : e + ` ` + t; } }); }
var Oc = Dc(`.` + Cc, { "&": { position: `relative !important`, boxSizing: `border-box`, "&.cm-focused": { outline: `1px dotted #212121` }, display: `flex !important`, flexDirection: `column` }, ".cm-scroller": { display: `flex !important`, alignItems: `flex-start !important`, fontFamily: `monospace`, lineHeight: 1.4, height: `100%`, overflowX: `auto`, position: `relative`, zIndex: 0, overflowAnchor: `none` }, ".cm-content": { margin: 0, flexGrow: 2, flexShrink: 0, display: `block`, whiteSpace: `pre`, wordWrap: `normal`, boxSizing: `border-box`, minHeight: `100%`, padding: `4px 0`, outline: `none`, "&[contenteditable=true]": { WebkitUserModify: `read-write-plaintext-only` } }, ".cm-lineWrapping": { whiteSpace_fallback: `pre-wrap`, whiteSpace: `break-spaces`, wordBreak: `break-word`, overflowWrap: `anywhere`, flexShrink: 1 }, "&light .cm-content": { caretColor: `black` }, "&dark .cm-content": { caretColor: `white` }, ".cm-line": { display: `block`, padding: `0 2px 0 6px` }, ".cm-layer": { userSelect: `none`, position: `absolute`, left: 0, top: 0, contain: `size style`, "& > *": { position: `absolute` } }, "&light .cm-selectionBackground": { background: `#d9d9d9` }, "&dark .cm-selectionBackground": { background: `#222` }, "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: `#d7d4f0` }, "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: `#233` }, ".cm-cursorLayer": { pointerEvents: `none` }, "&.cm-focused > .cm-scroller > .cm-cursorLayer": { animation: `steps(1) cm-blink 1.2s infinite` }, "@keyframes cm-blink": { "0%": {}, "50%": { opacity: 0 }, "100%": {} }, "@keyframes cm-blink2": { "0%": {}, "50%": { opacity: 0 }, "100%": {} }, ".cm-cursor, .cm-dropCursor": { borderLeft: `1.2px solid black`, marginLeft: `-0.6px`, pointerEvents: `none` }, ".cm-cursor": { display: `none` }, "&dark .cm-cursor": { borderLeftColor: `#ddd` }, ".cm-selectionHandle": { backgroundColor: `currentColor`, width: `1.5px` }, ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": { content: `""`, backgroundColor: `inherit`, borderRadius: `50%`, width: `8px`, height: `8px`, position: `absolute`, left: `-3.25px` }, ".cm-selectionHandle-start::before": { top: `-8px` }, ".cm-selectionHandle-end::before": { bottom: `-8px` }, ".cm-dropCursor": { position: `absolute` }, "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": { display: `block` }, ".cm-iso": { unicodeBidi: `isolate` }, ".cm-announced": { position: `fixed`, top: `-10000px` }, "@media print": { ".cm-announced": { display: `none` } }, "&light .cm-activeLine": { backgroundColor: `#cceeff44` }, "&dark .cm-activeLine": { backgroundColor: `#99eeff33` }, "&light .cm-specialChar": { color: `red` }, "&dark .cm-specialChar": { color: `#f78` }, ".cm-gutters": { flexShrink: 0, display: `flex`, height: `100%`, boxSizing: `border-box`, zIndex: 200 }, ".cm-gutters-before": { insetInlineStart: 0 }, ".cm-gutters-after": { insetInlineEnd: 0 }, "&light .cm-gutters": { backgroundColor: `#f5f5f5`, color: `#6c6c6c`, border: `0px solid #ddd`, "&.cm-gutters-before": { borderRightWidth: `1px` }, "&.cm-gutters-after": { borderLeftWidth: `1px` } }, "&dark .cm-gutters": { backgroundColor: `#333338`, color: `#ccc` }, ".cm-gutter": { display: `flex !important`, flexDirection: `column`, flexShrink: 0, boxSizing: `border-box`, minHeight: `100%`, overflow: `hidden` }, ".cm-gutterElement": { boxSizing: `border-box` }, ".cm-lineNumbers .cm-gutterElement": { padding: `0 3px 0 5px`, minWidth: `20px`, textAlign: `right`, whiteSpace: `nowrap` }, "&light .cm-activeLineGutter": { backgroundColor: `#e2f2ff` }, "&dark .cm-activeLineGutter": { backgroundColor: `#222227` }, ".cm-panels": { boxSizing: `border-box`, position: `sticky`, left: 0, right: 0, zIndex: 300 }, "&light .cm-panels": { backgroundColor: `#f5f5f5`, color: `black` }, ".cm-panels-top": { top: `0` }, ".cm-panels-bottom": { bottom: `0` }, "&light .cm-panels-top": { borderBottom: `1px solid #ddd` }, "&light .cm-panels-bottom": { borderTop: `1px solid #ddd` }, "&dark .cm-panels": { backgroundColor: `#333338`, color: `white` }, ".cm-dialog": { padding: `2px 19px 4px 6px`, position: `relative`, "& label": { fontSize: `80%` } }, ".cm-dialog-close": { position: `absolute`, top: `3px`, right: `4px`, backgroundColor: `inherit`, border: `none`, font: `inherit`, fontSize: `14px`, padding: `0` }, ".cm-tab": { display: `inline-block`, overflow: `hidden`, verticalAlign: `bottom` }, ".cm-widgetBuffer": { verticalAlign: `text-top`, height: `1em`, width: 0, display: `inline` }, ".cm-placeholder": { color: `#888`, display: `inline-block`, verticalAlign: `top`, userSelect: `none` }, ".cm-highlightSpace": { backgroundImage: `radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)`, backgroundPosition: `center` }, ".cm-highlightTab": { backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`, backgroundSize: `auto 100%`, backgroundPosition: `right 90%`, backgroundRepeat: `no-repeat` }, ".cm-trailingSpace": { backgroundColor: `#ff332255` }, ".cm-button": { verticalAlign: `middle`, color: `inherit`, fontSize: `70%`, padding: `.2em 1em`, borderRadius: `1px` }, "&light .cm-button": { backgroundImage: `linear-gradient(#eff1f5, #d9d9df)`, border: `1px solid #888`, "&:active": { backgroundImage: `linear-gradient(#b4b4b4, #d0d3d6)` } }, "&dark .cm-button": { backgroundImage: `linear-gradient(#393939, #111)`, border: `1px solid #888`, "&:active": { backgroundImage: `linear-gradient(#111, #333)` } }, ".cm-textfield": { verticalAlign: `middle`, color: `inherit`, fontSize: `70%`, border: `1px solid silver`, padding: `.2em .5em` }, "&light .cm-textfield": { backgroundColor: `white` }, "&dark .cm-textfield": { border: `1px solid #555`, backgroundColor: `inherit` } }, Ec), kc = { childList: !0, characterData: !0, subtree: !0, attributes: !0, characterDataOldValue: !0 }, Ac = B.ie && B.ie_version <= 11, jc = class {
    constructor(e) { this.view = e, this.active = !1, this.editContext = null, this.selectionRange = new Ei, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = e.contentDOM, this.observer = new MutationObserver(t => { for (let e of t)
        this.queue.push(e); (B.ie && B.ie_version <= 11 || B.ios && e.composing) && t.some(e => e.type == `childList` && e.removedNodes.length || e.type == `characterData` && e.oldValue.length > e.target.nodeValue.length) ? this.flushSoon() : this.flush(); }), window.EditContext && B.android && e.constructor.EDIT_CONTEXT !== !1 && !(B.chrome && B.chrome_version < 126) && (this.editContext = new Fc(e), e.state.facet(wa) && (e.contentDOM.editContext = this.editContext.editContext)), Ac && (this.onCharData = e => { this.queue.push({ target: e.target, type: `characterData`, oldValue: e.prevValue }), this.flushSoon(); }), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia(`print`)), typeof ResizeObserver == `function` && (this.resizeScroll = new ResizeObserver(() => { this.view.docView?.lastUpdate < Date.now() - 75 && this.onResize(); }), this.resizeScroll.observe(e.scrollDOM)), this.addWindowListeners(this.win = e.win), this.start(), typeof IntersectionObserver == `function` && (this.intersection = new IntersectionObserver(e => { this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent(`Event`))); }, { threshold: [0, .001] }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver(e => { e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent(`Event`)); }, {})), this.listenForScroll(), this.readSelectionRange(); }
    onScrollChanged(e) { this.view.inputState.runHandlers(`scroll`, e), this.intersecting && this.view.measure(); }
    onScroll(e) { this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(e); }
    onResize() { this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => { this.resizeTimeout = -1, this.view.requestMeasure(); }, 50)); }
    onPrint(e) { (e.type == `change` || !e.type) && !e.matches || (this.view.viewState.printing = !0, this.view.measure(), setTimeout(() => { this.view.viewState.printing = !1, this.view.requestMeasure(); }, 500)); }
    updateGaps(e) { if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
        this.gapIntersection.disconnect();
        for (let t of e)
            this.gapIntersection.observe(t);
        this.gaps = e;
    } }
    onSelectionChange(e) { let t = this.selectionChanged; if (!this.readSelectionRange() || this.delayedAndroidKey)
        return; let { view: n } = this, r = this.selectionRange; if (n.state.facet(wa) ? n.root.activeElement != this.dom : !mi(this.dom, r))
        return; let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode); if (i && i.isWidget() && i.widget.ignoreEvent(e)) {
        t || (this.selectionChanged = !1);
        return;
    } (B.ie && B.ie_version <= 11 || B.android && B.chrome) && !n.state.selection.main.empty && r.focusNode && gi(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset) ? this.flushSoon() : this.flush(!1); }
    readSelectionRange() { let { view: e } = this, t = fi(e.root); if (!t)
        return !1; let n = B.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && Pc(this.view, t) || t; if (!n || this.selectionRange.eq(n))
        return !1; let r = mi(this.dom, n); return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && Pi(this.dom, n) ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), !1) : (this.selectionRange.setRange(n), r && (this.selectionChanged = !0), !0); }
    setSelectionRange(e, t) { this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = !1; }
    clearSelectionRange() { this.selectionRange.set(null, 0, null, 0); }
    listenForScroll() { this.parentCheck = -1; let e = 0, t = null; for (let n = this.dom; n;)
        if (n.nodeType == 1)
            !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t ||= this.scrollTargets.slice(0, e), t && t.push(n), n = n.assignedSlot || n.parentNode;
        else if (n.nodeType == 11)
            n = n.host;
        else
            break; if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
        for (let e of this.scrollTargets)
            e.removeEventListener(`scroll`, this.onScroll);
        for (let e of this.scrollTargets = t)
            e.addEventListener(`scroll`, this.onScroll);
    } }
    ignore(e) { if (!this.active)
        return e(); try {
        return this.stop(), e();
    }
    finally {
        this.start(), this.clear();
    } }
    start() { this.active ||= (this.observer.observe(this.dom, kc), Ac && this.dom.addEventListener(`DOMCharacterDataModified`, this.onCharData), !0); }
    stop() { this.active && (this.active = !1, this.observer.disconnect(), Ac && this.dom.removeEventListener(`DOMCharacterDataModified`, this.onCharData)); }
    clear() { this.processRecords(), this.queue.length = 0, this.selectionChanged = !1; }
    delayAndroidKey(e, t) { if (!this.delayedAndroidKey) {
        let e = () => { let e = this.delayedAndroidKey; e && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = e.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && e.force && V(this.dom, e.key, e.keyCode)); };
        this.flushingAndroidKey = this.view.win.requestAnimationFrame(e);
    } (!this.delayedAndroidKey || e == `Enter`) && (this.delayedAndroidKey = { key: e, keyCode: t, force: this.lastChange < Date.now() - 50 || !!this.delayedAndroidKey?.force }); }
    clearDelayedAndroidKey() { this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1; }
    flushSoon() { this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => { this.delayedFlush = -1, this.flush(); })); }
    forceFlush() { this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush(); }
    pendingRecords() { for (let e of this.observer.takeRecords())
        this.queue.push(e); return this.queue; }
    processRecords() { let e = this.pendingRecords(); e.length && (this.queue = []); let t = -1, n = -1, r = !1; for (let i of e) {
        let e = this.readMutation(i);
        e && (e.typeOver && (r = !0), t == -1 ? { from: t, to: n } = e : (t = Math.min(e.from, t), n = Math.max(e.to, n)));
    } return { from: t, to: n, typeOver: r }; }
    readChange() { let { from: e, to: t, typeOver: n } = this.processRecords(), r = this.selectionChanged && mi(this.dom, this.selectionRange); if (e < 0 && !r)
        return null; e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1; let i = new qo(this.view, e, t, n); return this.view.docView.domChanged = { newSel: i.newSel ? i.newSel.main : null }, i; }
    flush(e = !0) { if (this.delayedFlush >= 0 || this.delayedAndroidKey)
        return !1; e && this.readSelectionRange(); let t = this.readChange(); if (!t)
        return this.view.requestMeasure(), !1; let n = this.view.state, r = Yo(this.view, t); return this.view.state == n && (t.domChanged || t.newSel && !ts(this.view.state.selection, t.newSel.main)) && this.view.update([]), r; }
    readMutation(e) { let t = this.view.docView.tile.nearest(e.target); if (!t || t.isWidget())
        return null; if (t.markDirty(e.type == `attributes`), e.type == `childList`) {
        let n = Mc(t, e.previousSibling || e.target.previousSibling, -1), r = Mc(t, e.nextSibling || e.target.nextSibling, 1);
        return { from: n ? t.posAfter(n) : t.posAtStart, to: r ? t.posBefore(r) : t.posAtEnd, typeOver: !1 };
    } return e.type == `characterData` ? { from: t.posAtStart, to: t.posAtEnd, typeOver: e.target.nodeValue == e.oldValue } : null; }
    setWindow(e) { e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win)); }
    addWindowListeners(e) { e.addEventListener(`resize`, this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener(`change`, this.onPrint) : this.printQuery.addListener(this.onPrint) : e.addEventListener(`beforeprint`, this.onPrint), e.addEventListener(`scroll`, this.onScroll), e.document.addEventListener(`selectionchange`, this.onSelectionChange); }
    removeWindowListeners(e) { e.removeEventListener(`scroll`, this.onScroll), e.removeEventListener(`resize`, this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener(`change`, this.onPrint) : this.printQuery.removeListener(this.onPrint) : e.removeEventListener(`beforeprint`, this.onPrint), e.document.removeEventListener(`selectionchange`, this.onSelectionChange); }
    update(e) { this.editContext && (this.editContext.update(e), e.startState.facet(wa) != e.state.facet(wa) && (e.view.contentDOM.editContext = e.state.facet(wa) ? this.editContext.editContext : null)); }
    destroy() { var e, t, n; this.stop(), (e = this.intersection) == null || e.disconnect(), (t = this.gapIntersection) == null || t.disconnect(), (n = this.resizeScroll) == null || n.disconnect(); for (let e of this.scrollTargets)
        e.removeEventListener(`scroll`, this.onScroll); this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy()); }
};
function Mc(e, t, n) { for (; t;) {
    let r = Ua.get(t);
    if (r && r.parent == e)
        return r;
    let i = t.parentNode;
    t = i == e.dom ? n > 0 ? t.nextSibling : t.previousSibling : i;
} return null; }
function Nc(e, t) { let n = t.startContainer, r = t.startOffset, i = t.endContainer, a = t.endOffset, o = e.docView.domAtPos(e.state.selection.main.anchor, 1); return gi(o.node, o.offset, i, a) && ([n, r, i, a] = [i, a, n, r]), { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a }; }
function Pc(e, t) { if (t.getComposedRanges) {
    let n = t.getComposedRanges(e.root)[0];
    if (n)
        return Nc(e, n);
} let n = null; function r(e) { e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0]; } return e.contentDOM.addEventListener(`beforeinput`, r, !0), e.dom.ownerDocument.execCommand(`indent`), e.contentDOM.removeEventListener(`beforeinput`, r, !0), n ? Nc(e, n) : null; }
var Fc = class {
    constructor(e) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(e.state);
        let t = this.editContext = new window.EditContext({ text: e.state.doc.sliceString(this.from, this.to), selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))), selectionEnd: this.toContextPos(e.state.selection.main.head) });
        this.handlers.textupdate = n => {
            let r = e.state.selection.main, { anchor: i, head: a } = r, o = this.toEditorPos(n.updateRangeStart), s = this.toEditorPos(n.updateRangeEnd);
            e.inputState.composing >= 0 && !this.composing && (this.composing = { contextBase: n.updateRangeStart, editorBase: o, drifted: !1 });
            let c = s - o > n.text.length;
            o == this.from && i < this.from ? o = i : s == this.to && i > this.to && (s = i);
            let l = Qo(e.state.sliceDoc(o, s), n.text, (c ? r.from : r.to) - o, c ? `end` : null);
            if (!l) {
                let t = R.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd));
                ts(t, r) || e.dispatch({ selection: t, userEvent: `select` });
                return;
            }
            let u = { from: l.from + o, to: l.toA + o, insert: qt.of(n.text.slice(l.from, l.toB).split(`
`)) };
            if ((B.mac || B.android) && u.from == a - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute(`autocorrect`) == `off` && (u = { from: o, to: s, insert: qt.of([n.text.replace(`.`, ` `)]) }), this.pendingContextChange = u, !e.state.readOnly) {
                let t = this.to - this.from + (u.to - u.from + u.insert.length);
                Xo(e, u, R.single(this.toEditorPos(n.selectionStart, t), this.toEditorPos(n.selectionEnd, t)));
            }
            this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)), u.from < u.to && !u.insert.length && e.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) && this.handlers.compositionend(n);
        }, this.handlers.characterboundsupdate = n => { let r = [], i = null; for (let t = this.toEditorPos(n.rangeStart), a = this.toEditorPos(n.rangeEnd); t < a; t++) {
            let n = e.coordsForChar(t);
            i = n && new DOMRect(n.left, n.top, n.right - n.left, n.bottom - n.top) || i || new DOMRect, r.push(i);
        } t.updateCharacterBounds(n.rangeStart, r); }, this.handlers.textformatupdate = t => { let n = []; for (let e of t.getTextFormats()) {
            let t = e.underlineStyle, r = e.underlineThickness;
            if (!/none/i.test(t) && !/none/i.test(r)) {
                let i = this.toEditorPos(e.rangeStart), a = this.toEditorPos(e.rangeEnd);
                if (i < a) {
                    let e = `text-decoration: underline ${/^[a-z]/.test(t) ? t + ` ` : t == `Dashed` ? `dashed ` : t == `Squiggle` ? `wavy ` : ``}${/thin/i.test(r) ? 1 : 2}px`;
                    n.push(ii.mark({ attributes: { style: e } }).range(i, a));
                }
            }
        } e.dispatch({ effects: Sa.of(ii.set(n)) }); }, this.handlers.compositionstart = () => { e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = !0); }, this.handlers.compositionend = () => { if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
            let { drifted: t } = this.composing;
            this.composing = null, t && this.reset(e.state);
        } };
        for (let e in this.handlers)
            t.addEventListener(e, this.handlers[e]);
        this.measureReq = { read: e => { let t = fi(e.root); t && t.rangeCount && this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect()); } };
    }
    applyEdits(e) { let t = 0, n = !1, r = this.pendingContextChange; return e.changes.iterChanges((i, a, o, s, c) => { if (n)
        return; let l = c.length - (a - i); if (r && a >= r.to) {
        if (r.from == i && r.to == a && r.insert.eq(c)) {
            r = this.pendingContextChange = null, t += l, this.to += l;
            return;
        }
        r = null, this.revertPending(e.state);
    } if (i += t, a += t, a <= this.from)
        this.from += l, this.to += l;
    else if (i < this.to) {
        if (i < this.from || a > this.to || this.to - this.from + c.length > 3e4) {
            n = !0;
            return;
        }
        this.editContext.updateText(this.toContextPos(i), this.toContextPos(a), c.toString()), this.to += l;
    } t += l; }), r && !n && this.revertPending(e.state), !n; }
    update(e) { let t = this.pendingContextChange, n = e.startState.selection.main; this.composing && (this.composing.drifted || !e.changes.touchesRange(n.from, n.to) && e.transactions.some(e => !e.isUserEvent(`input.type`) && e.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = !0, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(e) || !this.rangeIsValid(e.state) ? (this.pendingContextChange = null, this.reset(e.state)) : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state), (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq); }
    resetRange(e) { let { head: t } = e.selection.main; this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4); }
    reset(e) { this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e); }
    revertPending(e) { let t = this.pendingContextChange; this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to)); }
    setSelection(e) { let { main: t } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head); (this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r); }
    rangeIsValid(e) { let { head: t } = e.selection.main; return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 3e4); }
    toEditorPos(e, t = this.to - this.from) { e = Math.min(e, t); let n = this.composing; return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from; }
    toContextPos(e) { let t = this.composing; return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from; }
    destroy() { for (let e in this.handlers)
        this.editContext.removeEventListener(e, this.handlers[e]); }
}, U = class e {
    get state() { return this.viewState.state; }
    get viewport() { return this.viewState.viewport; }
    get visibleRanges() { return this.viewState.visibleRanges; }
    get inView() { return this.viewState.inView; }
    get composing() { return !!this.inputState && this.inputState.composing > 0; }
    get compositionStarted() { return !!this.inputState && this.inputState.composing >= 0; }
    get root() { return this._root; }
    get win() { return this.dom.ownerDocument.defaultView || window; }
    constructor(e = {}) { this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement(`div`), this.scrollDOM = document.createElement(`div`), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = `cm-scroller`, this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement(`div`), this.announceDOM.className = `cm-announced`, this.announceDOM.setAttribute(`aria-live`, `polite`), this.dom = document.createElement(`div`), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), e.parent && e.parent.appendChild(this.dom); let { dispatch: t } = e; this.dispatchTransactions = e.dispatchTransactions || t && (e => e.forEach(e => t(e, this))) || (e => this.update(e)), this.dispatch = this.dispatch.bind(this), this._root = e.root || Ni(e.parent) || document, this.viewState = new dc(this, e.state || sr.create(e)), e.scrollTo && e.scrollTo.is(xa) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ea).map(e => new Oa(e)); for (let e of this.plugins)
        e.update(this); this.observer = new jc(this), this.inputState = new ns(this), this.inputState.ensureHandlers(this.plugins), this.docView = new go(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), document.fonts?.ready && document.fonts.ready.then(() => { this.viewState.mustMeasureContent = `refresh`, this.requestMeasure(); }); }
    dispatch(...e) { let t = e.length == 1 && e[0] instanceof qn ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [this.state.update(...e)]; this.dispatchTransactions(t, this); }
    update(t) { if (this.updateState != 0)
        throw Error(`Calls to EditorView.update are not allowed while an update is in progress`); let n = !1, r = !1, i, a = this.state; for (let e of t) {
        if (e.startState != a)
            throw RangeError(`Trying to update state with a transaction that doesn't start from the previous state.`);
        a = e.state;
    } if (this.destroyed) {
        this.viewState.state = a;
        return;
    } let o = this.hasFocus, s = 0, c = null; t.some(e => e.annotation(Fs)) ? (this.inputState.notifiedFocused = o, s = 1) : o != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = o, c = Is(a, o), c || (s = 1)); let l = this.observer.delayedAndroidKey, u = null; if (l ? (this.observer.clearDelayedAndroidKey(), u = this.observer.readChange(), (u && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (u = null)) : this.observer.clear(), a.facet(sr.phrases) != this.state.facet(sr.phrases))
        return this.setState(a); i = Va.create(this, a, t), i.flags |= s; let d = this.viewState.scrollTarget; try {
        this.updateState = 2;
        for (let n of t) {
            if (d &&= d.map(n.changes), n.scrollIntoView) {
                let { main: t } = n.state.selection, { x: r, y: i } = this.state.facet(e.cursorScrollMargin);
                d = new ba(t.empty ? t : R.cursor(t.head, t.head > t.anchor ? -1 : 1), `nearest`, `nearest`, i, r);
            }
            for (let e of n.effects)
                e.is(xa) && (d = e.value.clip(this.state));
        }
        this.viewState.update(i, d), this.bidiCache = Rc.update(this.bidiCache, i.changes), i.empty || (this.updatePlugins(i), this.inputState.update(i)), n = this.docView.update(i), this.state.facet(za) != this.styleModules && this.mountStyles(), r = this.updateAttrs(), this.showAnnouncements(t), this.docView.updateSelection(n, t.some(e => e.isUserEvent(`select.pointer`)));
    }
    finally {
        this.updateState = 0;
    } if (i.startState.facet(xc) != i.state.facet(xc) && (this.viewState.mustMeasureContent = !0), (n || r || d || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), n && this.docViewUpdate(), !i.empty)
        for (let e of this.state.facet(fa))
            try {
                e(i);
            }
            catch (e) {
                Ca(this.state, e, `update listener`);
            } (c || u) && Promise.resolve().then(() => { c && this.state == c.startState && this.dispatch(c), u && !Yo(this, u) && l.force && V(this.contentDOM, l.key, l.keyCode); }); }
    setState(e) { if (this.updateState != 0)
        throw Error(`Calls to EditorView.setState are not allowed while an update is in progress`); if (this.destroyed) {
        this.viewState.state = e;
        return;
    } this.updateState = 2; let t = this.hasFocus; try {
        for (let e of this.plugins)
            e.destroy(this);
        this.viewState = new dc(this, e), this.plugins = e.facet(Ea).map(e => new Oa(e)), this.pluginMap.clear();
        for (let e of this.plugins)
            e.update(this);
        this.docView.destroy(), this.docView = new go(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = [];
    }
    finally {
        this.updateState = 0;
    } t && this.focus(), this.requestMeasure(); }
    updatePlugins(e) { let t = e.startState.facet(Ea), n = e.state.facet(Ea); if (t != n) {
        let r = [];
        for (let i of n) {
            let n = t.indexOf(i);
            if (n < 0)
                r.push(new Oa(i));
            else {
                let t = this.plugins[n];
                t.mustUpdate = e, r.push(t);
            }
        }
        for (let t of this.plugins)
            t.mustUpdate != e && t.destroy(this);
        this.plugins = r, this.pluginMap.clear();
    }
    else
        for (let t of this.plugins)
            t.mustUpdate = e; for (let e = 0; e < this.plugins.length; e++)
        this.plugins[e].update(this); t != n && this.inputState.ensureHandlers(this.plugins); }
    docViewUpdate() { for (let e of this.plugins) {
        let t = e.value;
        if (t && t.docViewUpdate)
            try {
                t.docViewUpdate(this);
            }
            catch (e) {
                Ca(this.state, e, `doc view update listener`);
            }
    } }
    measure(e = !0) { if (this.destroyed)
        return; if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
        this.measureScheduled = -1, this.requestMeasure();
        return;
    } this.measureScheduled = 0, e && this.observer.forceFlush(); let t = null, n = this.viewState.scrollParent, r = this.viewState.getScrollOffset(), { scrollAnchorPos: i, scrollAnchorHeight: a } = this.viewState; Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1), this.viewState.scrollAnchorHeight = -1; try {
        for (let e = 0;; e++) {
            if (a < 0) {
                if (Fi(n || this.win))
                    i = -1, a = this.viewState.heightMap.height;
                else {
                    let e = this.viewState.scrollAnchorAt(r);
                    i = e.from, a = e.top;
                }
            }
            this.updateState = 1;
            let o = this.viewState.measure();
            if (!o && !this.measureRequests.length && this.viewState.scrollTarget == null)
                break;
            if (e > 5) {
                console.warn(this.measureRequests.length ? `Measure loop restarted more than 5 times` : `Viewport failed to stabilize`);
                break;
            }
            let s = [];
            o & 4 || ([this.measureRequests, s] = [s, this.measureRequests]);
            let c = s.map(e => { try {
                return e.read(this);
            }
            catch (e) {
                return Ca(this.state, e), Lc;
            } }), l = Va.create(this, this.state, []), u = !1;
            l.flags |= o, t ? t.flags |= o : t = l, this.updateState = 2, l.empty || (this.updatePlugins(l), this.inputState.update(l), this.updateAttrs(), u = this.docView.update(l), u && this.docViewUpdate());
            for (let e = 0; e < s.length; e++)
                if (c[e] != Lc)
                    try {
                        let t = s[e];
                        t.write && t.write(c[e], this);
                    }
                    catch (e) {
                        Ca(this.state, e);
                    }
            if (u && this.docView.updateSelection(!0), !l.viewportChanged && this.measureRequests.length == 0) {
                if (this.viewState.editorHeight) {
                    if (this.viewState.scrollTarget) {
                        this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, a = -1;
                        continue;
                    }
                    {
                        let e = ((i < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(i).top) - a) / this.scaleY;
                        if ((e > 1 || e < -1) && !(B.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100) && (n == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                            r += e, n ? n.scrollTop += e : this.win.scrollBy(0, e), a = -1;
                            continue;
                        }
                    }
                }
                break;
            }
        }
    }
    finally {
        this.updateState = 0, this.measureScheduled = -1;
    } if (t && !t.empty)
        for (let e of this.state.facet(fa))
            e(t); }
    get themeClasses() { return Cc + ` ` + (this.state.facet(Sc) ? Tc : wc) + ` ` + this.state.facet(xc); }
    updateAttrs() { let e = zc(this, ka, { class: `cm-editor` + (this.hasFocus ? ` cm-focused ` : ` `) + this.themeClasses }), t = { spellcheck: `false`, autocorrect: `off`, autocapitalize: `off`, writingsuggestions: `false`, translate: `no`, contenteditable: this.state.facet(wa) ? `true` : `false`, class: `cm-content`, style: `${B.tabSize}: ${this.state.tabSize}`, role: `textbox`, "aria-multiline": `true` }; this.state.readOnly && (t[`aria-readonly`] = `true`), zc(this, Aa, t); let n = this.observer.ignore(() => { let n = ei(this.contentDOM, this.contentAttrs, t), r = ei(this.dom, this.editorAttrs, e); return n || r; }); return this.editorAttrs = e, this.contentAttrs = t, n; }
    showAnnouncements(t) { let n = !0; for (let r of t)
        for (let t of r.effects)
            if (t.is(e.announce)) {
                n && (this.announceDOM.textContent = ``), n = !1;
                let e = this.announceDOM.appendChild(document.createElement(`div`));
                e.textContent = t.value;
            } }
    mountStyles() { this.styleModules = this.state.facet(za); let t = this.state.facet(e.cspNonce); Mr.mount(this.root, this.styleModules.concat(Oc).reverse(), t ? { nonce: t } : void 0); }
    readMeasured() { if (this.updateState == 2)
        throw Error(`Reading the editor layout isn't allowed during an update`); this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1); }
    requestMeasure(e) { if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
        if (this.measureRequests.indexOf(e) > -1)
            return;
        if (e.key != null) {
            for (let t = 0; t < this.measureRequests.length; t++)
                if (this.measureRequests[t].key === e.key) {
                    this.measureRequests[t] = e;
                    return;
                }
        }
        this.measureRequests.push(e);
    } }
    plugin(e) { let t = this.pluginMap.get(e); return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find(t => t.plugin == e) || null), t && t.update(this).value; }
    get documentTop() { return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop; }
    get documentPadding() { return { top: this.viewState.paddingTop, bottom: this.viewState.paddingBottom }; }
    get scaleX() { return this.viewState.scaleX; }
    get scaleY() { return this.viewState.scaleY; }
    elementAtHeight(e) { return this.readMeasured(), this.viewState.elementAtHeight(e); }
    lineBlockAtHeight(e) { return this.readMeasured(), this.viewState.lineBlockAtHeight(e); }
    get viewportLineBlocks() { return this.viewState.viewportLines; }
    lineBlockAt(e) { return this.viewState.lineBlockAt(e); }
    get contentHeight() { return this.viewState.contentHeight; }
    moveByChar(e, t, n) { return Ro(this, e, No(this, e, t, n)); }
    moveByGroup(e, t) { return Ro(this, e, No(this, e, t, t => Po(this, e.head, t))); }
    visualLineSide(e, t) { let n = this.bidiSpans(e), r = this.textDirectionAt(e.from), i = n[t ? n.length - 1 : 0]; return R.cursor(i.side(t, r) + e.from, i.forward(!t, r) ? 1 : -1); }
    moveToLineBoundary(e, t, n = !0) { return Mo(this, e, t, n); }
    moveVertically(e, t, n) { return Ro(this, e, Fo(this, e, t, n)); }
    domAtPos(e, t = 1) { return this.docView.domAtPos(e, t); }
    posAtDOM(e, t = 0) { return this.docView.posFromDOM(e, t); }
    posAtCoords(e, t = !0) { this.readMeasured(); let n = Bo(this, e, t); return n && n.pos; }
    posAndSideAtCoords(e, t = !0) { return this.readMeasured(), Bo(this, e, t); }
    coordsAtPos(e, t = 1) { this.readMeasured(); let n = this.state.doc.lineAt(e), r = this.bidiSpans(n), i = r[Yi.find(r, e - n.from, -1, t)]; return this.docView.coordsAt(e, t, i.dir == zi.RTL); }
    coordsForChar(e) { return this.readMeasured(), this.docView.coordsForChar(e); }
    get defaultCharacterWidth() { return this.viewState.heightOracle.charWidth; }
    get defaultLineHeight() { return this.viewState.heightOracle.lineHeight; }
    get textDirection() { return this.viewState.defaultTextDirection; }
    textDirectionAt(e) { return !this.state.facet(_a) || e < this.viewport.from || e > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(e)); }
    get lineWrapping() { return this.viewState.heightOracle.lineWrapping; }
    bidiSpans(e) { if (e.length > Ic)
        return ia(e.length); let t = this.textDirectionAt(e.from), n; for (let r of this.bidiCache)
        if (r.from == e.from && r.dir == t && (r.fresh || Xi(r.isolates, n = Ia(this, e))))
            return r.order; n ||= Ia(this, e); let r = ra(e.text, t, n); return this.bidiCache.push(new Rc(e.from, e.to, t, n, !0, r)), r; }
    get hasFocus() { return (this.dom.ownerDocument.hasFocus() || B.safari && this.inputState?.lastContextMenu > Date.now() - 3e4) && this.root.activeElement == this.contentDOM; }
    focus() { this.observer.ignore(() => { Ai(this.contentDOM), this.docView.updateSelection(); }); }
    setRoot(e) { this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles()); }
    destroy() { this.root.activeElement == this.contentDOM && this.contentDOM.blur(); for (let e of this.plugins)
        e.destroy(this); this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0; }
    static scrollIntoView(e, t = {}) { return xa.of(new ba(typeof e == `number` ? R.cursor(e) : e, t.y ?? `nearest`, t.x ?? `nearest`, t.yMargin ?? 5, t.xMargin ?? 5)); }
    scrollSnapshot() { let { scrollTop: e, scrollLeft: t } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e); return xa.of(new ba(R.cursor(n.from), `start`, `start`, n.top - e, t, !0)); }
    setTabFocusMode(e) { e == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof e == `boolean` ? this.inputState.tabFocusMode = e ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e); }
    static domEventHandlers(e) { return Da.define(() => ({}), { eventHandlers: e }); }
    static domEventObservers(e) { return Da.define(() => ({}), { eventObservers: e }); }
    static theme(e, t) { let n = Mr.newName(), r = [xc.of(n), za.of(Dc(`.${n}`, e))]; return t && t.dark && r.push(Sc.of(!0)), r; }
    static baseTheme(e) { return On.lowest(za.of(Dc(`.` + Cc, e, Ec))); }
    static findFromDOM(e) { let t = e.querySelector(`.cm-content`); return (t && Ua.get(t) || Ua.get(e))?.root?.view || null; }
};
U.styleModule = za, U.inputHandler = pa, U.clipboardInputFilter = ha, U.clipboardOutputFilter = ga, U.scrollHandler = ya, U.focusChangeEffect = ma, U.perLineTextDirection = _a, U.exceptionSink = da, U.updateListener = fa, U.editable = wa, U.mouseSelectionStyle = ua, U.dragMovesSelection = la, U.clickAddsSelectionRange = ca, U.decorations = ja, U.blockWrappers = Ma, U.outerDecorations = Na, U.atomicRanges = Pa, U.bidiIsolatedRanges = Fa, U.cursorScrollMargin = z.define({ combine: e => { let t = 5, n = 5; for (let r of e)
        typeof r == `number` ? t = n = r : { x: t, y: n } = r; return { x: t, y: n }; } }), U.scrollMargins = La, U.darkTheme = Sc, U.cspNonce = z.define({ combine: e => e.length ? e[0] : `` }), U.contentAttributes = Aa, U.editorAttributes = ka, U.lineWrapping = U.contentAttributes.of({ class: `cm-lineWrapping` }), U.announce = Kn.define();
var Ic = 4096, Lc = {}, Rc = class e {
    constructor(e, t, n, r, i, a) { this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = i, this.order = a; }
    static update(t, n) { if (n.empty && !t.some(e => e.fresh))
        return t; let r = [], i = t.length ? t[t.length - 1].dir : zi.LTR; for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
        let o = t[a];
        o.dir == i && !n.touchesRange(o.from, o.to) && r.push(new e(n.mapPos(o.from, 1), n.mapPos(o.to, -1), o.dir, o.isolates, !1, o.order));
    } return r; }
};
function zc(e, t, n) { for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
    let t = r[i], a = typeof t == `function` ? t(e) : t;
    a && Xr(a, n);
} return n; }
B.mac || B.windows || B.linux, B.gecko && B.gecko_version, /x/.unicode;
function Bc() { return Hc; }
var Vc = ii.line({ class: `cm-activeLine` }), Hc = Da.fromClass(class {
    constructor(e) { this.decorations = this.getDeco(e); }
    update(e) { (e.docChanged || e.selectionSet) && (this.decorations = this.getDeco(e.view)); }
    getDeco(e) { let t = -1, n = []; for (let r of e.state.selection.ranges) {
        let i = e.lineBlockAt(r.head);
        i.from > t && (n.push(Vc.range(i.from)), t = i.from);
    } return ii.set(n); }
}, { decorations: e => e.decorations }), Uc = class extends lr {
    compare(e) { return this == e || this.constructor == e.constructor && this.eq(e); }
    eq(e) { return !1; }
    destroy(e) { }
};
Uc.prototype.elementClass = ``, Uc.prototype.toDOM = void 0, Uc.prototype.mapMode = sn.TrackBefore, Uc.prototype.startSide = Uc.prototype.endSide = -1, Uc.prototype.point = !0;
var Wc = z.define(), Gc = z.define(), Kc = z.define(), qc = z.define({ combine: e => e.some(e => e) });
function Jc(e) { let t = [Yc]; return e && e.fixed === !1 && t.push(qc.of(!0)), t; }
var Yc = Da.fromClass(class {
    constructor(e) { this.view = e, this.domAfter = null, this.prevViewport = e.viewport, this.dom = document.createElement(`div`), this.dom.className = `cm-gutters cm-gutters-before`, this.dom.setAttribute(`aria-hidden`, `true`), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`, this.gutters = e.state.facet(Kc).map(t => new $c(e, t)), this.fixed = !e.state.facet(qc); for (let e of this.gutters)
        e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom); this.fixed && (this.dom.style.position = `sticky`), this.syncGutters(!1), e.scrollDOM.insertBefore(this.dom, e.contentDOM); }
    getDOMAfter() { return this.domAfter || (this.domAfter = document.createElement(`div`), this.domAfter.className = `cm-gutters cm-gutters-after`, this.domAfter.setAttribute(`aria-hidden`, `true`), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`, this.domAfter.style.position = this.fixed ? `sticky` : ``, this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter; }
    update(e) { if (this.updateGutters(e)) {
        let t = this.prevViewport, n = e.view.viewport, r = Math.min(t.to, n.to) - Math.max(t.from, n.from);
        this.syncGutters(r < (n.to - n.from) * .8);
    } if (e.geometryChanged) {
        let e = this.view.contentHeight / this.view.scaleY + `px`;
        this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e);
    } this.view.state.facet(qc) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? `sticky` : ``, this.domAfter && (this.domAfter.style.position = this.fixed ? `sticky` : ``)), this.prevViewport = e.view.viewport; }
    syncGutters(e) { let t = this.dom.nextSibling; e && (this.dom.remove(), this.domAfter && this.domAfter.remove()); let n = mr.iter(this.view.state.facet(Wc), this.view.viewport.from), r = [], i = this.gutters.map(e => new Qc(e, this.view.viewport, -this.view.documentPadding.top)); for (let e of this.view.viewportLineBlocks)
        if (r.length && (r = []), Array.isArray(e.type)) {
            let t = !0;
            for (let a of e.type)
                if (a.type == ri.Text && t) {
                    Zc(n, r, a.from);
                    for (let e of i)
                        e.line(this.view, a, r);
                    t = !1;
                }
                else if (a.widget)
                    for (let e of i)
                        e.widget(this.view, a);
        }
        else if (e.type == ri.Text) {
            Zc(n, r, e.from);
            for (let t of i)
                t.line(this.view, e, r);
        }
        else if (e.widget)
            for (let t of i)
                t.widget(this.view, e); for (let e of i)
        e.finish(); e && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter)); }
    updateGutters(e) { let t = e.startState.facet(Kc), n = e.state.facet(Kc), r = e.docChanged || e.heightChanged || e.viewportChanged || !mr.eq(e.startState.facet(Wc), e.state.facet(Wc), e.view.viewport.from, e.view.viewport.to); if (t == n)
        for (let t of this.gutters)
            t.update(e) && (r = !0);
    else {
        r = !0;
        let i = [];
        for (let r of n) {
            let n = t.indexOf(r);
            n < 0 ? i.push(new $c(this.view, r)) : (this.gutters[n].update(e), i.push(this.gutters[n]));
        }
        for (let e of this.gutters)
            e.dom.remove(), i.indexOf(e) < 0 && e.destroy();
        for (let e of i)
            e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
        this.gutters = i;
    } return r; }
    destroy() { for (let e of this.gutters)
        e.destroy(); this.dom.remove(), this.domAfter && this.domAfter.remove(); }
}, { provide: e => U.scrollMargins.of(t => { let n = t.plugin(e); if (!n || n.gutters.length == 0 || !n.fixed)
        return null; let r = n.dom.offsetWidth * t.scaleX, i = n.domAfter ? n.domAfter.offsetWidth * t.scaleX : 0; return t.textDirection == zi.LTR ? { left: r, right: i } : { right: r, left: i }; }) });
function Xc(e) { return Array.isArray(e) ? e : [e]; }
function Zc(e, t, n) { for (; e.value && e.from <= n;)
    e.from == n && t.push(e.value), e.next(); }
var Qc = class {
    constructor(e, t, n) { this.gutter = e, this.height = n, this.i = 0, this.cursor = mr.iter(e.markers, t.from); }
    addElement(e, t, n) { let { gutter: r } = this, i = (t.top - this.height) / e.scaleY, a = t.height / e.scaleY; if (this.i == r.elements.length) {
        let t = new el(e, a, i, n);
        r.elements.push(t), r.dom.appendChild(t.dom);
    }
    else
        r.elements[this.i].update(e, a, i, n); this.height = t.bottom, this.i++; }
    line(e, t, n) { let r = []; Zc(this.cursor, r, t.from), n.length && (r = r.concat(n)); let i = this.gutter.config.lineMarker(e, t, r); i && r.unshift(i); let a = this.gutter; r.length == 0 && !a.config.renderEmptyElements || this.addElement(e, t, r); }
    widget(e, t) { let n = this.gutter.config.widgetMarker(e, t.widget, t), r = n ? [n] : null; for (let n of e.state.facet(Gc)) {
        let i = n(e, t.widget, t);
        i && (r ||= []).push(i);
    } r && this.addElement(e, t, r); }
    finish() { let e = this.gutter; for (; e.elements.length > this.i;) {
        let t = e.elements.pop();
        e.dom.removeChild(t.dom), t.destroy();
    } }
}, $c = class {
    constructor(e, t) { this.view = e, this.config = t, this.elements = [], this.spacer = null, this.dom = document.createElement(`div`), this.dom.className = `cm-gutter` + (this.config.class ? ` ` + this.config.class : ``); for (let n in t.domEventHandlers)
        this.dom.addEventListener(n, r => { let i = r.target, a; if (i != this.dom && this.dom.contains(i)) {
            for (; i.parentNode != this.dom;)
                i = i.parentNode;
            let e = i.getBoundingClientRect();
            a = (e.top + e.bottom) / 2;
        }
        else
            a = r.clientY; let o = e.lineBlockAtHeight(a - e.documentTop); t.domEventHandlers[n](e, o, r) && r.preventDefault(); }); this.markers = Xc(t.markers(e)), t.initialSpacer && (this.spacer = new el(e, 0, 0, [t.initialSpacer(e)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += `visibility: hidden; pointer-events: none`); }
    update(e) { let t = this.markers; if (this.markers = Xc(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
        let t = this.config.updateSpacer(this.spacer.markers[0], e);
        t != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [t]);
    } let n = e.view.viewport; return !mr.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : !1); }
    destroy() { for (let e of this.elements)
        e.destroy(); }
}, el = class {
    constructor(e, t, n, r) { this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement(`div`), this.dom.className = `cm-gutterElement`, this.update(e, t, n, r); }
    update(e, t, n, r) { this.height != t && (this.height = t, this.dom.style.height = t + `px`), this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + `px` : ``), tl(this.markers, r) || this.setMarkers(e, r); }
    setMarkers(e, t) { let n = `cm-gutterElement`, r = this.dom.firstChild; for (let i = 0, a = 0;;) {
        let o = a, s = i < t.length ? t[i++] : null, c = !1;
        if (s) {
            let e = s.elementClass;
            e && (n += ` ` + e);
            for (let e = a; e < this.markers.length; e++)
                if (this.markers[e].compare(s)) {
                    o = e, c = !0;
                    break;
                }
        }
        else
            o = this.markers.length;
        for (; a < o;) {
            let e = this.markers[a++];
            if (e.toDOM) {
                e.destroy(r);
                let t = r.nextSibling;
                r.remove(), r = t;
            }
        }
        if (!s)
            break;
        s.toDOM && (c ? r = r.nextSibling : this.dom.insertBefore(s.toDOM(e), r)), c && a++;
    } this.dom.className = n, this.markers = t; }
    destroy() { this.setMarkers(null, []); }
};
function tl(e, t) { if (e.length != t.length)
    return !1; for (let n = 0; n < e.length; n++)
    if (!e[n].compare(t[n]))
        return !1; return !0; }
var nl = z.define(), rl = z.define(), il = z.define({ combine(e) { return cr(e, { formatNumber: String, domEventHandlers: {} }, { domEventHandlers(e, t) { let n = Object.assign({}, e); for (let e in t) {
            let r = n[e], i = t[e];
            n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i;
        } return n; } }); } }), al = class extends Uc {
    constructor(e) { super(), this.number = e; }
    eq(e) { return this.number == e.number; }
    toDOM() { return document.createTextNode(this.number); }
};
function ol(e, t) { return e.state.facet(il).formatNumber(t, e.state); }
var sl = Kc.compute([il], e => ({ class: `cm-lineNumbers`, renderEmptyElements: !1, markers(e) { return e.state.facet(nl); }, lineMarker(e, t, n) { return n.some(e => e.toDOM) ? null : new al(ol(e, e.state.doc.lineAt(t.from).number)); }, widgetMarker: (e, t, n) => { for (let r of e.state.facet(rl)) {
        let i = r(e, t, n);
        if (i)
            return i;
    } return null; }, lineMarkerChange: e => e.startState.facet(il) != e.state.facet(il), initialSpacer(e) { return new al(ol(e, ll(e.state.doc.lines))); }, updateSpacer(e, t) { let n = ol(t.view, ll(t.view.state.doc.lines)); return n == e.number ? e : new al(n); }, domEventHandlers: e.facet(il).domEventHandlers, side: `before` }));
function cl(e = {}) { return [il.of(e), Jc(), sl]; }
function ll(e) { let t = 9; for (; t < e;)
    t = t * 10 + 9; return t; }
var ul = new class extends Uc {
    constructor() { super(...arguments), this.elementClass = `cm-activeLineGutter`; }
}, dl = Wc.compute([`selection`], e => { let t = [], n = -1; for (let r of e.selection.ranges) {
    let i = e.doc.lineAt(r.head).from;
    i > n && (n = i, t.push(ul.range(i)));
} return mr.of(t); });
function fl() { return dl; }
var pl = 0, ml = class e {
    constructor(e, t, n, r) { this.name = e, this.set = t, this.base = n, this.modified = r, this.id = pl++; }
    toString() { let { name: e } = this; for (let t of this.modified)
        t.name && (e = `${t.name}(${e})`); return e; }
    static define(t, n) { let r = typeof t == `string` ? t : `?`; if (t instanceof e && (n = t), n?.base)
        throw Error(`Can not derive from a modified tag`); let i = new e(r, [], null, []); if (i.set.push(i), n)
        for (let e of n.set)
            i.set.push(e); return i; }
    static defineModifier(e) { let t = new gl(e); return e => e.modified.indexOf(t) > -1 ? e : gl.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id)); }
}, hl = 0, gl = class e {
    constructor(e) { this.name = e, this.instances = [], this.id = hl++; }
    static get(t, n) { if (!n.length)
        return t; let r = n[0].instances.find(e => e.base == t && _l(n, e.modified)); if (r)
        return r; let i = [], a = new ml(t.name, i, t, n); for (let e of n)
        e.instances.push(a); let o = vl(n); for (let n of t.set)
        if (!n.modified.length)
            for (let t of o)
                i.push(e.get(n, t)); return a; }
};
function _l(e, t) { return e.length == t.length && e.every((e, n) => e == t[n]); }
function vl(e) { let t = [[]]; for (let n = 0; n < e.length; n++)
    for (let r = 0, i = t.length; r < i; r++)
        t.push(t[r].concat(e[n])); return t.sort((e, t) => t.length - e.length); }
function yl(e) { let t = Object.create(null); for (let n in e) {
    let r = e[n];
    Array.isArray(r) || (r = [r]);
    for (let e of n.split(` `))
        if (e) {
            let n = [], i = 2, a = e;
            for (let t = 0;;) {
                if (a == `...` && t > 0 && t + 3 == e.length) {
                    i = 1;
                    break;
                }
                let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a);
                if (!r)
                    throw RangeError(`Invalid path: ` + e);
                if (n.push(r[0] == `*` ? `` : r[0][0] == `"` ? JSON.parse(r[0]) : r[0]), t += r[0].length, t == e.length)
                    break;
                let o = e[t++];
                if (t == e.length && o == `!`) {
                    i = 0;
                    break;
                }
                if (o != `/`)
                    throw RangeError(`Invalid path: ` + e);
                a = e.slice(t);
            }
            let o = n.length - 1, s = n[o];
            if (!s)
                throw RangeError(`Invalid path: ` + e);
            t[s] = new xl(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
        }
} return bl.add(t); }
var bl = new it({ combine(e, t) { let n, r, i; for (; e || t;) {
        if (!e || t && e.depth >= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context)
            continue;
        let a = new xl(i.tags, i.mode, i.context);
        n ? n.next = a : r = a, n = a;
    } return r; } }), xl = class {
    constructor(e, t, n, r) { this.tags = e, this.mode = t, this.context = n, this.next = r; }
    get opaque() { return this.mode == 0; }
    get inherit() { return this.mode == 1; }
    sort(e) { return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e); }
    get depth() { return this.context ? this.context.length : 0; }
};
xl.empty = new xl([], 2, null);
function Sl(e, t) { let n = Object.create(null); for (let t of e)
    if (!Array.isArray(t.tag))
        n[t.tag.id] = t.class;
    else
        for (let e of t.tag)
            n[e.id] = t.class; let { scope: r, all: i = null } = t || {}; return { style: e => { let t = i; for (let r of e)
        for (let e of r.set) {
            let r = n[e.id];
            if (r) {
                t = t ? t + ` ` + r : r;
                break;
            }
        } return t; }, scope: r }; }
function Cl(e, t) { let n = null; for (let r of e) {
    let e = r.style(t);
    e && (n = n ? n + ` ` + e : e);
} return n; }
function wl(e, t, n, r = 0, i = e.length) { let a = new Tl(r, Array.isArray(t) ? t : [t], n); a.highlightRange(e.cursor(), r, i, ``, a.highlighters), a.flush(i); }
var Tl = class {
    constructor(e, t, n) { this.at = e, this.highlighters = t, this.span = n, this.class = ``; }
    startSpan(e, t) { t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t); }
    flush(e) { e > this.at && this.class && this.span(this.at, e, this.class); }
    highlightRange(e, t, n, r, i) { let { type: a, from: o, to: s } = e; if (o >= n || s <= t)
        return; a.isTop && (i = this.highlighters.filter(e => !e.scope || e.scope(a))); let c = r, l = El(e) || xl.empty, u = Cl(i, l.tags); if (u && (c && (c += ` `), c += u, l.mode == 1 && (r += (r ? ` ` : ``) + u)), this.startSpan(Math.max(t, o), c), l.opaque)
        return; let d = e.tree && e.tree.prop(it.mounted); if (d && d.overlay) {
        let a = e.node.enter(d.overlay[0].from + o, 1), l = this.highlighters.filter(e => !e.scope || e.scope(d.tree.type)), u = e.firstChild();
        for (let f = 0, p = o;; f++) {
            let m = f < d.overlay.length ? d.overlay[f] : null, h = m ? m.from + o : s, g = Math.max(t, p), _ = Math.min(n, h);
            if (g < _ && u)
                for (; e.from < _ && (this.highlightRange(e, g, _, r, i), this.startSpan(Math.min(_, e.to), c), !(e.to >= h || !e.nextSibling()));)
                    ;
            if (!m || h > n)
                break;
            p = m.to + o, p > t && (this.highlightRange(a.cursor(), Math.max(t, m.from + o), Math.min(n, p), ``, l), this.startSpan(Math.min(n, p), c));
        }
        u && e.parent();
    }
    else if (e.firstChild()) {
        d && (r = ``);
        do
            if (!(e.to <= t)) {
                if (e.from >= n)
                    break;
                this.highlightRange(e, t, n, r, i), this.startSpan(Math.min(n, e.to), c);
            }
        while (e.nextSibling());
        e.parent();
    } }
};
function El(e) { let t = e.type.prop(bl); for (; t && t.context && !e.matchContext(t.context);)
    t = t.next; return t || null; }
var W = ml.define, Dl = W(), Ol = W(), kl = W(Ol), Al = W(Ol), jl = W(), Ml = W(jl), Nl = W(jl), Pl = W(), Fl = W(Pl), Il = W(), Ll = W(), Rl = W(), zl = W(Rl), Bl = W(), G = { comment: Dl, lineComment: W(Dl), blockComment: W(Dl), docComment: W(Dl), name: Ol, variableName: W(Ol), typeName: kl, tagName: W(kl), propertyName: Al, attributeName: W(Al), className: W(Ol), labelName: W(Ol), namespace: W(Ol), macroName: W(Ol), literal: jl, string: Ml, docString: W(Ml), character: W(Ml), attributeValue: W(Ml), number: Nl, integer: W(Nl), float: W(Nl), bool: W(jl), regexp: W(jl), escape: W(jl), color: W(jl), url: W(jl), keyword: Il, self: W(Il), null: W(Il), atom: W(Il), unit: W(Il), modifier: W(Il), operatorKeyword: W(Il), controlKeyword: W(Il), definitionKeyword: W(Il), moduleKeyword: W(Il), operator: Ll, derefOperator: W(Ll), arithmeticOperator: W(Ll), logicOperator: W(Ll), bitwiseOperator: W(Ll), compareOperator: W(Ll), updateOperator: W(Ll), definitionOperator: W(Ll), typeOperator: W(Ll), controlOperator: W(Ll), punctuation: Rl, separator: W(Rl), bracket: zl, angleBracket: W(zl), squareBracket: W(zl), paren: W(zl), brace: W(zl), content: Pl, heading: Fl, heading1: W(Fl), heading2: W(Fl), heading3: W(Fl), heading4: W(Fl), heading5: W(Fl), heading6: W(Fl), contentSeparator: W(Pl), list: W(Pl), quote: W(Pl), emphasis: W(Pl), strong: W(Pl), link: W(Pl), monospace: W(Pl), strikethrough: W(Pl), inserted: W(), deleted: W(), changed: W(), invalid: W(), meta: Bl, documentMeta: W(Bl), annotation: W(Bl), processingInstruction: W(Bl), definition: ml.defineModifier(`definition`), constant: ml.defineModifier(`constant`), function: ml.defineModifier(`function`), standard: ml.defineModifier(`standard`), local: ml.defineModifier(`local`), special: ml.defineModifier(`special`) };
for (let e in G) {
    let t = G[e];
    t instanceof ml && (t.name = e);
}
Sl([{ tag: G.link, class: `tok-link` }, { tag: G.heading, class: `tok-heading` }, { tag: G.emphasis, class: `tok-emphasis` }, { tag: G.strong, class: `tok-strong` }, { tag: G.keyword, class: `tok-keyword` }, { tag: G.atom, class: `tok-atom` }, { tag: G.bool, class: `tok-bool` }, { tag: G.url, class: `tok-url` }, { tag: G.labelName, class: `tok-labelName` }, { tag: G.inserted, class: `tok-inserted` }, { tag: G.deleted, class: `tok-deleted` }, { tag: G.literal, class: `tok-literal` }, { tag: G.string, class: `tok-string` }, { tag: G.number, class: `tok-number` }, { tag: [G.regexp, G.escape, G.special(G.string)], class: `tok-string2` }, { tag: G.variableName, class: `tok-variableName` }, { tag: G.local(G.variableName), class: `tok-variableName tok-local` }, { tag: G.definition(G.variableName), class: `tok-variableName tok-definition` }, { tag: G.special(G.variableName), class: `tok-variableName2` }, { tag: G.definition(G.propertyName), class: `tok-propertyName tok-definition` }, { tag: G.typeName, class: `tok-typeName` }, { tag: G.namespace, class: `tok-namespace` }, { tag: G.className, class: `tok-className` }, { tag: G.macroName, class: `tok-macroName` }, { tag: G.propertyName, class: `tok-propertyName` }, { tag: G.operator, class: `tok-operator` }, { tag: G.comment, class: `tok-comment` }, { tag: G.meta, class: `tok-meta` }, { tag: G.invalid, class: `tok-invalid` }, { tag: G.punctuation, class: `tok-punctuation` }]);
var K = new it;
function q(e) { return z.define({ combine: e ? t => t.concat(e) : void 0 }); }
var Vl = new it, Hl = class {
    constructor(e, t, n = [], r = ``) { this.data = e, this.name = r, sr.prototype.hasOwnProperty(`tree`) || Object.defineProperty(sr.prototype, "tree", { get() { return Wl(this); } }), this.parser = t, this.extension = [$l.of(this), sr.languageData.of((e, t, n) => { let r = Ul(e, t, n), i = r.type.prop(K); if (!i)
            return []; let a = e.facet(i), o = r.type.prop(Vl); if (o) {
            let i = r.resolve(t - r.from, n);
            for (let t of o)
                if (t.test(i, e)) {
                    let n = e.facet(t.facet);
                    return t.type == `replace` ? n : n.concat(a);
                }
        } return a; })].concat(n); }
    isActiveAt(e, t, n = -1) { return Ul(e, t, n).type.prop(K) == this.data; }
    findRegions(e) { let t = e.facet($l); if (t?.data == this.data)
        return [{ from: 0, to: e.doc.length }]; if (!t || !t.allowsNesting)
        return []; let n = [], r = (e, t) => { if (e.prop(K) == this.data) {
        n.push({ from: t, to: t + e.length });
        return;
    } let i = e.prop(it.mounted); if (i) {
        if (i.tree.prop(K) == this.data) {
            if (i.overlay)
                for (let e of i.overlay)
                    n.push({ from: e.from + t, to: e.to + t });
            else
                n.push({ from: t, to: t + e.length });
            return;
        }
        if (i.overlay) {
            let e = n.length;
            if (r(i.tree, i.overlay[0].from + t), n.length > e)
                return;
        }
    } for (let n = 0; n < e.children.length; n++) {
        let i = e.children[n];
        i instanceof ft && r(i, e.positions[n] + t);
    } }; return r(Wl(e), 0), n; }
    get allowsNesting() { return !0; }
};
Hl.setState = Kn.define();
function Ul(e, t, n) { let r = e.facet($l), i = Wl(e).topNode; if (!r || r.allowsNesting)
    for (let e = i; e; e = e.enter(t, n, dt.ExcludeBuffers | dt.EnterBracketed))
        e.type.isTop && (i = e); return i; }
function Wl(e) { let t = e.field(Hl.state, !1); return t ? t.tree : ft.empty; }
var Gl = class {
    constructor(e) { this.doc = e, this.cursorPos = 0, this.string = ``, this.cursor = e.iter(); }
    get length() { return this.doc.length; }
    syncTo(e) { return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length; }
    chunk(e) { return this.syncTo(e), this.string; }
    get lineChunks() { return !0; }
    read(e, t) { let n = this.cursorPos - this.string.length; return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n); }
}, Kl = null, ql = class e {
    constructor(e, t, n = [], r, i, a, o, s) { this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = []; }
    static create(t, n, r) { return new e(t, n, [], ft.empty, 0, r, [], null); }
    startParse() { return this.parser.startParse(new Gl(this.state.doc), this.fragments); }
    work(e, t) { return t != null && t >= this.state.doc.length && (t = void 0), this.tree != ft.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => { if (typeof e == `number`) {
        let t = Date.now() + e;
        e = () => Date.now() > t;
    } for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
        let n = this.parse.advance();
        if (n) {
            if (this.fragments = this.withoutTempSkipped(Mt.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length))
                this.parse = this.startParse();
            else
                return !0;
        }
        if (e())
            return !1;
    } }); }
    takeTree() { let e, t; this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => { for (; !(t = this.parse.advance());)
        ; }), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(Mt.addTree(this.tree, this.fragments, !0)), this.parse = null); }
    withContext(e) { let t = Kl; Kl = this; try {
        return e();
    }
    finally {
        Kl = t;
    } }
    withoutTempSkipped(e) { for (let t; t = this.tempSkipped.pop();)
        e = Jl(e, t.from, t.to); return e; }
    changes(t, n) { let { fragments: r, tree: i, treeLen: a, viewport: o, skipped: s } = this; if (this.takeTree(), !t.empty) {
        let e = [];
        if (t.iterChangedRanges((t, n, r, i) => e.push({ fromA: t, toA: n, fromB: r, toB: i })), r = Mt.applyChanges(r, e), i = ft.empty, a = 0, o = { from: t.mapPos(o.from, -1), to: t.mapPos(o.to, 1) }, this.skipped.length) {
            s = [];
            for (let e of this.skipped) {
                let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
                n < r && s.push({ from: n, to: r });
            }
        }
    } return new e(this.parser, n, r, i, a, o, s, this.scheduleOn); }
    updateViewport(e) { if (this.viewport.from == e.from && this.viewport.to == e.to)
        return !1; this.viewport = e; let t = this.skipped.length; for (let t = 0; t < this.skipped.length; t++) {
        let { from: n, to: r } = this.skipped[t];
        n < e.to && r > e.from && (this.fragments = Jl(this.fragments, n, r), this.skipped.splice(t--, 1));
    } return this.skipped.length >= t ? !1 : (this.reset(), !0); }
    reset() { this.parse &&= (this.takeTree(), null); }
    skipUntilInView(e, t) { this.skipped.push({ from: e, to: t }); }
    static getSkippingParser(e) { return new class extends Nt {
        createParse(t, n, r) { let i = r[0].from, a = r[r.length - 1].to; return { parsedPos: i, advance() { let t = Kl; if (t) {
                for (let e of r)
                    t.tempSkipped.push(e);
                e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e);
            } return this.parsedPos = a, new ft(st.none, [], [], a - i); }, stoppedAt: null, stopAt() { } }; }
    }; }
    isDone(e) { e = Math.min(e, this.state.doc.length); let t = this.fragments; return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e; }
    static get() { return Kl; }
};
function Jl(e, t, n) { return Mt.applyChanges(e, [{ fromA: t, toA: n, fromB: t, toB: n }]); }
var Yl = class e {
    constructor(e) { this.context = e, this.tree = e.tree; }
    apply(t) { if (!t.docChanged && this.tree == this.context.tree)
        return this; let n = this.context.changes(t.changes, t.state), r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to); return n.work(20, r) || n.takeTree(), new e(n); }
    static init(t) { let n = Math.min(3e3, t.doc.length), r = ql.create(t.facet($l).parser, t, { from: 0, to: n }); return r.work(20, n) || r.takeTree(), new e(r); }
};
Hl.state = Tn.define({ create: Yl.init, update(e, t) { for (let e of t.effects)
        if (e.is(Hl.setState))
            return e.value; return t.startState.facet($l) == t.state.facet($l) ? e.apply(t) : Yl.init(t.state); } });
var Xl = e => { let t = setTimeout(() => e(), 500); return () => clearTimeout(t); };
typeof requestIdleCallback < `u` && (Xl = e => { let t = -1, n = setTimeout(() => { t = requestIdleCallback(e, { timeout: 400 }); }, 100); return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t); });
var Zl = typeof navigator < `u` && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null, Ql = Da.fromClass(class {
    constructor(e) { this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork(); }
    update(e) { let t = this.view.state.field(Hl.state).context; (t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t); }
    scheduleWork() { if (this.working)
        return; let { state: e } = this.view, t = e.field(Hl.state); (t.tree != t.context.tree || !t.context.isDone(e.doc.length)) && (this.working = Xl(this.work)); }
    work(e) { this.working = null; let t = Date.now(); if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0)
        return; let { state: n, viewport: { to: r } } = this.view, i = n.field(Hl.state); if (i.tree == i.context.tree && i.context.isDone(r + 1e5))
        return; let a = Date.now() + Math.min(this.chunkBudget, 100, e && !Zl ? Math.max(25, e.timeRemaining() - 5) : 1e9), o = i.context.treeLen < r && n.doc.length > r + 1e3, s = i.context.work(() => Zl && Zl() || Date.now() > a, r + (o ? 0 : 1e5)); this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: Hl.setState.of(new Yl(i.context)) })), this.chunkBudget > 0 && !(s && !o) && this.scheduleWork(), this.checkAsyncSchedule(i.context); }
    checkAsyncSchedule(e) { e.scheduleOn &&= (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch(e => Ca(this.view.state, e)).then(() => this.workScheduled--), null); }
    destroy() { this.working && this.working(); }
    isWorking() { return !!(this.working || this.workScheduled > 0); }
}, { eventHandlers: { focus() { this.scheduleWork(); } } }), $l = z.define({ combine(e) { return e.length ? e[0] : null; }, enables: e => [Hl.state, Ql, U.contentAttributes.compute([e], t => { let n = t.facet(e); return n && n.name ? { "data-language": n.name } : {}; })] }), eu = z.define({ combine: e => { if (!e.length)
        return `  `; let t = e[0]; if (!t || /\S/.test(t) || Array.from(t).some(e => e != t[0]))
        throw Error(`Invalid indent unit: ` + JSON.stringify(e[0])); return t; } });
function tu(e) { let t = e.facet(eu); return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length; }
var nu = new it, ru = class e {
    constructor(e, t) { this.specs = e; let n; function r(e) { let t = Mr.newName(); return (n ||= Object.create(null))[`.` + t] = e, t; } let i = typeof t.all == `string` ? t.all : t.all ? r(t.all) : void 0, a = t.scope; this.scope = a instanceof Hl ? e => e.prop(K) == a.data : a ? e => e == a : void 0, this.style = Sl(e.map(e => ({ tag: e.tag, class: e.class || r(Object.assign({}, e, { tag: null })) })), { all: i }).style, this.module = n ? new Mr(n) : null, this.themeType = t.themeType; }
    static define(t, n) { return new e(t, n || {}); }
}, iu = z.define(), au = z.define({ combine(e) { return e.length ? [e[0]] : null; } });
function ou(e) { let t = e.facet(iu); return t.length ? t : e.facet(au); }
function su(e, t) { let n = [lu], r; return e instanceof ru && (e.module && n.push(U.styleModule.of(e.module)), r = e.themeType), t?.fallback ? n.push(au.of(e)) : r ? n.push(iu.computeN([U.darkTheme], t => t.facet(U.darkTheme) == (r == `dark`) ? [e] : [])) : n.push(iu.of(e)), n; }
var cu = class {
    constructor(e) { this.markCache = Object.create(null), this.tree = Wl(e.state), this.decorations = this.buildDeco(e, ou(e.state)), this.decoratedTo = e.viewport.to; }
    update(e) { let t = Wl(e.state), n = ou(e.state), r = n != ou(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1); t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to); }
    buildDeco(e, t) { if (!t || !this.tree.length)
        return ii.none; let n = new gr; for (let { from: r, to: i } of e.visibleRanges)
        wl(this.tree, t, (e, t, r) => { n.add(e, t, this.markCache[r] || (this.markCache[r] = ii.mark({ class: r }))); }, r, i); return n.finish(); }
}, lu = On.high(Da.fromClass(cu, { decorations: e => e.decorations })), uu = ru.define([{ tag: G.meta, color: `#404740` }, { tag: G.link, textDecoration: `underline` }, { tag: G.heading, textDecoration: `underline`, fontWeight: `bold` }, { tag: G.emphasis, fontStyle: `italic` }, { tag: G.strong, fontWeight: `bold` }, { tag: G.strikethrough, textDecoration: `line-through` }, { tag: G.keyword, color: `#708` }, { tag: [G.atom, G.bool, G.url, G.contentSeparator, G.labelName], color: `#219` }, { tag: [G.literal, G.inserted], color: `#164` }, { tag: [G.string, G.deleted], color: `#a11` }, { tag: [G.regexp, G.escape, G.special(G.string)], color: `#e40` }, { tag: G.definition(G.variableName), color: `#00f` }, { tag: G.local(G.variableName), color: `#30a` }, { tag: [G.typeName, G.namespace], color: `#085` }, { tag: G.className, color: `#167` }, { tag: [G.special(G.variableName), G.macroName], color: `#256` }, { tag: G.definition(G.propertyName), color: `#00c` }, { tag: G.comment, color: `#940` }, { tag: G.invalid, color: `#f00` }]);
function du(e, t, n, r = 0, i = 0) { t ?? (t = e.search(/[^\s\u00a0]/), t == -1 && (t = e.length)); let a = i; for (let i = r; i < t; i++)
    e.charCodeAt(i) == 9 ? a += n - a % n : a++; return a; }
var fu = class {
    constructor(e, t, n, r) { this.string = e, this.tabSize = t, this.indentUnit = n, this.overrideIndent = r, this.pos = 0, this.start = 0, this.lastColumnPos = 0, this.lastColumnValue = 0; }
    eol() { return this.pos >= this.string.length; }
    sol() { return this.pos == 0; }
    peek() { return this.string.charAt(this.pos) || void 0; }
    next() { if (this.pos < this.string.length)
        return this.string.charAt(this.pos++); }
    eat(e) { let t = this.string.charAt(this.pos), n; if (n = typeof e == `string` ? t == e : t && (e instanceof RegExp ? e.test(t) : e(t)), n)
        return ++this.pos, t; }
    eatWhile(e) { let t = this.pos; for (; this.eat(e);)
        ; return this.pos > t; }
    eatSpace() { let e = this.pos; for (; /[\s\u00a0]/.test(this.string.charAt(this.pos));)
        ++this.pos; return this.pos > e; }
    skipToEnd() { this.pos = this.string.length; }
    skipTo(e) { let t = this.string.indexOf(e, this.pos); if (t > -1)
        return this.pos = t, !0; }
    backUp(e) { this.pos -= e; }
    column() { return this.lastColumnPos < this.start && (this.lastColumnValue = du(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue), this.lastColumnPos = this.start), this.lastColumnValue; }
    indentation() { return this.overrideIndent ?? du(this.string, null, this.tabSize); }
    match(e, t, n) { if (typeof e == `string`) {
        let r = e => n ? e.toLowerCase() : e;
        return r(this.string.substr(this.pos, e.length)) == r(e) ? (t !== !1 && (this.pos += e.length), !0) : null;
    } {
        let n = this.string.slice(this.pos).match(e);
        return n && n.index > 0 ? null : (n && t !== !1 && (this.pos += n[0].length), n);
    } }
    current() { return this.string.slice(this.start, this.pos); }
};
function pu(e) { return { name: e.name || ``, token: e.token, blankLine: e.blankLine || (() => { }), startState: e.startState || (() => !0), copyState: e.copyState || mu, indent: e.indent || (() => null), languageData: e.languageData || {}, tokenTable: e.tokenTable || Su, mergeTokens: e.mergeTokens !== !1 }; }
function mu(e) { if (typeof e != `object`)
    return e; let t = {}; for (let n in e) {
    let r = e[n];
    t[n] = r instanceof Array ? r.slice() : r;
} return t; }
var hu = new WeakMap, gu = class e extends Hl {
    constructor(e) { let t = q(e.languageData), n = pu(e), r, i = new class extends Nt {
        createParse(e, t, n) { return new bu(r, e, t, n); }
    }; super(t, i, [], e.name), this.topNode = Mu(t, this), r = this, this.streamParser = n, this.stateAfter = new it({ perNode: !0 }), this.tokenTable = e.tokenTable ? new Ou(n.tokenTable) : ku; }
    static define(t) { return new e(t); }
    getIndent(e) { let t, { overrideIndentation: n } = e.options; n && (t = hu.get(e.state), t != null && t < e.pos - 1e4 && (t = void 0)); let r = _u(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos), i, a; if (r ? (a = r.state, i = r.pos + 1) : (a = this.streamParser.startState(e.unit), i = e.node.from), e.pos - i > 1e4)
        return null; for (; i < e.pos;) {
        let t = e.state.doc.lineAt(i), r = Math.min(e.pos, t.to);
        if (t.length) {
            let i = n ? n(t.from) : -1, o = new fu(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i);
            for (; o.pos < r - t.from;)
                xu(this.streamParser.token, o, a);
        }
        else
            this.streamParser.blankLine(a, e.unit);
        if (r == e.pos)
            break;
        i = t.to + 1;
    } let o = e.lineAt(e.pos); return n && t == null && hu.set(e.state, o.from), this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e); }
    get allowsNesting() { return !1; }
};
function _u(e, t, n, r, i) { let a = n >= r && n + t.length <= i && t.prop(e.stateAfter); if (a)
    return { state: e.streamParser.copyState(a), pos: n + t.length }; for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.children[a], s = n + t.positions[a], c = o instanceof ft && s < i && _u(e, o, s, r, i);
    if (c)
        return c;
} return null; }
function vu(e, t, n, r, i) { if (i && n <= 0 && r >= t.length)
    return t; !i && n == 0 && t.type == e.topNode && (i = !0); for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.positions[a], s = t.children[a], c;
    if (o < r && s instanceof ft) {
        if (!(c = vu(e, s, n - o, r - o, i)))
            break;
        return i ? new ft(t.type, t.children.slice(0, a).concat(c), t.positions.slice(0, a + 1), o + c.length) : c;
    }
} return null; }
function yu(e, t, n, r, i) { for (let i of t) {
    let t = i.from + (i.openStart ? 25 : 0), a = i.to - (i.openEnd ? 25 : 0), o = t <= n && a > n && _u(e, i.tree, 0 - i.offset, n, a), s;
    if (o && o.pos <= r && (s = vu(e, i.tree, n + i.offset, o.pos + i.offset, !1)))
        return { state: o.state, tree: s };
} return { state: e.streamParser.startState(i ? tu(i) : 4), tree: ft.empty }; }
var bu = class {
    constructor(e, t, n, r) { this.lang = e, this.input = t, this.fragments = n, this.ranges = r, this.stoppedAt = null, this.chunks = [], this.chunkPos = [], this.chunk = [], this.chunkReused = void 0, this.rangeIndex = 0, this.to = r[r.length - 1].to; let i = ql.get(), a = r[0].from, { state: o, tree: s } = yu(e, n, a, this.to, i?.state); this.state = o, this.parsedPos = this.chunkStart = a + s.length; for (let e = 0; e < s.children.length; e++)
        this.chunks.push(s.children[e]), this.chunkPos.push(s.positions[e]); i && this.parsedPos < i.viewport.from - 1e5 && r.some(e => e.from <= i.viewport.from && e.to >= i.viewport.from) && (this.state = this.lang.streamParser.startState(tu(i.state)), i.skipUntilInView(this.parsedPos, i.viewport.from), this.parsedPos = i.viewport.from), this.moveRangeIndex(); }
    advance() { let e = ql.get(), t = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt), n = Math.min(t, this.chunkStart + 512); for (e && (n = Math.min(n, e.viewport.to)); this.parsedPos < n;)
        this.parseLine(e); return this.chunkStart < this.parsedPos && this.finishChunk(), this.parsedPos >= t ? this.finish() : e && this.parsedPos >= e.viewport.to ? (e.skipUntilInView(this.parsedPos, t), this.finish()) : null; }
    stopAt(e) { this.stoppedAt = e; }
    lineAfter(e) {
        let t = this.input.chunk(e);
        if (this.input.lineChunks)
            t == `
` && (t = ``);
        else {
            let e = t.indexOf(`
`);
            e > -1 && (t = t.slice(0, e));
        }
        return e + t.length <= this.to ? t : t.slice(0, this.to - e);
    }
    nextLine() { let e = this.parsedPos, t = this.lineAfter(e), n = e + t.length; for (let e = this.rangeIndex;;) {
        let r = this.ranges[e].to;
        if (r >= n || (t = t.slice(0, r - (n - t.length)), e++, e == this.ranges.length))
            break;
        let i = this.ranges[e].from, a = this.lineAfter(i);
        t += a, n = i + a.length;
    } return { line: t, end: n }; }
    skipGapsTo(e, t, n) { for (;;) {
        let r = this.ranges[this.rangeIndex].to, i = e + t;
        if (n > 0 ? r > i : r >= i)
            break;
        let a = this.ranges[++this.rangeIndex].from;
        t += a - r;
    } return t; }
    moveRangeIndex() { for (; this.ranges[this.rangeIndex].to < this.parsedPos;)
        this.rangeIndex++; }
    emitToken(e, t, n, r) { let i = 4; if (this.ranges.length > 1) {
        r = this.skipGapsTo(t, r, 1), t += r;
        let e = this.chunk.length;
        r = this.skipGapsTo(n, r, -1), n += r, i += this.chunk.length - e;
    } let a = this.chunk.length - 4; return this.lang.streamParser.mergeTokens && i == 4 && a >= 0 && this.chunk[a] == e && this.chunk[a + 2] == t ? this.chunk[a + 2] = n : this.chunk.push(e, t, n, i), r; }
    parseLine(e) { let { line: t, end: n } = this.nextLine(), r = 0, { streamParser: i } = this.lang, a = new fu(t, e ? e.state.tabSize : 4, e ? tu(e.state) : 2); if (a.eol())
        i.blankLine(this.state, a.indentUnit);
    else
        for (; !a.eol();) {
            let e = xu(i.token, a, this.state);
            if (e && (r = this.emitToken(this.lang.tokenTable.resolve(e), this.parsedPos + a.start, this.parsedPos + a.pos, r)), a.start > 1e4)
                break;
        } this.parsedPos = n, this.moveRangeIndex(), this.parsedPos < this.to && this.parsedPos++; }
    finishChunk() { let e = ft.build({ buffer: this.chunk, start: this.chunkStart, length: this.parsedPos - this.chunkStart, nodeSet: wu, topID: 0, maxBufferLength: 512, reused: this.chunkReused }); e = new ft(e.type, e.children, e.positions, e.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]), this.chunks.push(e), this.chunkPos.push(this.chunkStart - this.ranges[0].from), this.chunk = [], this.chunkReused = void 0, this.chunkStart = this.parsedPos; }
    finish() { return new ft(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance(); }
};
function xu(e, t, n) { t.start = t.pos; for (let r = 0; r < 10; r++) {
    let r = e(t, n);
    if (t.pos > t.start)
        return r;
} throw Error(`Stream parser failed to advance stream.`); }
var Su = Object.create(null), Cu = [st.none], wu = new ct(Cu), Tu = [], Eu = Object.create(null), Du = Object.create(null);
for (let [e, t] of [[`variable`, `variableName`], [`variable-2`, `variableName.special`], [`string-2`, `string.special`], [`def`, `variableName.definition`], [`tag`, `tagName`], [`attribute`, `attributeName`], [`type`, `typeName`], [`builtin`, `variableName.standard`], [`qualifier`, `modifier`], [`error`, `invalid`], [`header`, `heading`], [`property`, `propertyName`]])
    Du[e] = ju(Su, t);
var Ou = class {
    constructor(e) { this.extra = e, this.table = Object.assign(Object.create(null), Du); }
    resolve(e) { return e ? this.table[e] || (this.table[e] = ju(this.extra, e)) : 0; }
}, ku = new Ou(Su);
function Au(e, t) { Tu.indexOf(e) > -1 || (Tu.push(e), console.warn(t)); }
function ju(e, t) { let n = []; for (let r of t.split(` `)) {
    let t = [];
    for (let n of r.split(`.`)) {
        let r = e[n] || G[n];
        r ? typeof r == `function` ? t.length ? t = t.map(r) : Au(n, `Modifier ${n} used at start of tag`) : t.length ? Au(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : Au(n, `Unknown highlighting tag ${n}`);
    }
    for (let e of t)
        n.push(e);
} if (!n.length)
    return 0; let r = t.replace(/ /g, `_`), i = r + ` ` + n.map(e => e.id), a = Eu[i]; if (a)
    return a.id; let o = Eu[i] = st.define({ id: Cu.length, name: r, props: [yl({ [r]: n })] }); return Cu.push(o), o.id; }
function Mu(e, t) { let n = st.define({ id: Cu.length, name: `Document`, props: [K.add(() => e), nu.add(() => e => t.getIndent(e))], top: !0 }); return Cu.push(n), n; }
zi.RTL, zi.LTR;
function Nu(e) { return RegExp(`^(?:` + e.join(`|`) + `)`, `i`); }
function Pu(e) { return RegExp(`^(?:` + e.join(`|`) + `)$`, `i`); }
var Fu = Pu(`_G,_VERSION,assert,collectgarbage,dofile,error,getfenv,getmetatable,ipairs,load,loadfile,loadstring,module,next,pairs,pcall,print,rawequal,rawget,rawset,require,select,setfenv,setmetatable,tonumber,tostring,type,unpack,xpcall,coroutine.create,coroutine.resume,coroutine.running,coroutine.status,coroutine.wrap,coroutine.yield,debug.debug,debug.getfenv,debug.gethook,debug.getinfo,debug.getlocal,debug.getmetatable,debug.getregistry,debug.getupvalue,debug.setfenv,debug.sethook,debug.setlocal,debug.setmetatable,debug.setupvalue,debug.traceback,close,flush,lines,read,seek,setvbuf,write,io.close,io.flush,io.input,io.lines,io.open,io.output,io.popen,io.read,io.stderr,io.stdin,io.stdout,io.tmpfile,io.type,io.write,math.abs,math.acos,math.asin,math.atan,math.atan2,math.ceil,math.cos,math.cosh,math.deg,math.exp,math.floor,math.fmod,math.frexp,math.huge,math.ldexp,math.log,math.log10,math.max,math.min,math.modf,math.pi,math.pow,math.rad,math.random,math.randomseed,math.sin,math.sinh,math.sqrt,math.tan,math.tanh,os.clock,os.date,os.difftime,os.execute,os.exit,os.getenv,os.remove,os.rename,os.setlocale,os.time,os.tmpname,package.cpath,package.loaded,package.loaders,package.loadlib,package.path,package.preload,package.seeall,string.byte,string.char,string.dump,string.find,string.format,string.gmatch,string.gsub,string.len,string.lower,string.match,string.rep,string.reverse,string.sub,string.upper,table.concat,table.insert,table.maxn,table.remove,table.sort`.split(`,`)), Iu = Pu([`and`, `break`, `elseif`, `false`, `nil`, `not`, `or`, `return`, `true`, `function`, `end`, `if`, `then`, `else`, `do`, `while`, `repeat`, `until`, `for`, `in`, `local`]), Lu = Pu([`function`, `if`, `repeat`, `do`, `\\(`, `{`]), Ru = Pu([`end`, `until`, `\\)`, `}`]), zu = Nu([`end`, `until`, `\\)`, `}`, `else`, `elseif`]);
function Bu(e) { for (var t = 0; e.eat(`=`);)
    ++t; return e.eat(`[`), t; }
function Vu(e, t) { var n = e.next(); return n == `-` && e.eat(`-`) ? e.eat(`[`) && /[\[=]/.test(e.peek()) ? (t.cur = Hu(Bu(e), `comment`))(e, t) : (e.skipToEnd(), `comment`) : n == `"` || n == `'` ? (t.cur = Uu(n))(e, t) : n == `[` && /[\[=]/.test(e.peek()) ? (t.cur = Hu(Bu(e), `string`))(e, t) : /\d/.test(n) ? (e.eatWhile(/[\w.%]/), `number`) : /[\w_]/.test(n) ? (e.eatWhile(/[\w\\\-_.]/), `variable`) : null; }
function Hu(e, t) { return function (n, r) { for (var i = null, a; (a = n.next()) != null;)
    if (i == null)
        a == `]` && (i = 0);
    else if (a == `=`)
        ++i;
    else if (a == `]` && i == e) {
        r.cur = Vu;
        break;
    }
    else
        i = null; return t; }; }
function Uu(e) { return function (t, n) { for (var r = !1, i; (i = t.next()) != null && !(i == e && !r);)
    r = !r && i == `\\`; return r || (n.cur = Vu), `string`; }; }
var Wu = { name: `lua`, startState: function () { return { basecol: 0, indentDepth: 0, cur: Vu }; }, token: function (e, t) { if (e.eatSpace())
        return null; var n = t.cur(e, t), r = e.current(); return n == `variable` && (Iu.test(r) ? n = `keyword` : Fu.test(r) && (n = `builtin`)), n != `comment` && n != `string` && (Lu.test(r) ? ++t.indentDepth : Ru.test(r) && --t.indentDepth), n; }, indent: function (e, t, n) { var r = zu.test(t); return e.basecol + n.unit * (e.indentDepth - +!!r); }, languageData: { indentOnInput: /^\s*(?:end|until|else|\)|\})$/, commentTokens: { line: `--`, block: { open: `--[[`, close: `]]--` } } } };
function Gu(e) { var t, n, r = ``; if (typeof e == `string` || typeof e == `number`)
    r += e;
else if (typeof e == `object`) {
    if (Array.isArray(e)) {
        var i = e.length;
        for (t = 0; t < i; t++)
            e[t] && (n = Gu(e[t])) && (r && (r += ` `), r += n);
    }
    else
        for (n in e)
            e[n] && (r && (r += ` `), r += n);
} return r; }
function Ku() { for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = Gu(e)) && (r && (r += ` `), r += t); return r; }
var qu = (e, t) => { let n = Array(e.length + t.length); for (let t = 0; t < e.length; t++)
    n[t] = e[t]; for (let r = 0; r < t.length; r++)
    n[e.length + r] = t[r]; return n; }, Ju = (e, t) => ({ classGroupId: e, validator: t }), Yu = (e = new Map, t = null, n) => ({ nextPart: e, validators: t, classGroupId: n }), Xu = `-`, Zu = [], Qu = `arbitrary..`, $u = e => { let t = nd(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e; return { getClassGroupId: e => { if (e.startsWith(`[`) && e.endsWith(`]`))
        return td(e); let n = e.split(Xu); return ed(n, +(n[0] === `` && n.length > 1), t); }, getConflictingClassGroupIds: (e, t) => { if (t) {
        let t = r[e], i = n[e];
        return t ? i ? qu(i, t) : t : i || Zu;
    } return n[e] || Zu; } }; }, ed = (e, t, n) => { if (e.length - t === 0)
    return n.classGroupId; let r = e[t], i = n.nextPart.get(r); if (i) {
    let n = ed(e, t + 1, i);
    if (n)
        return n;
} let a = n.validators; if (a === null)
    return; let o = t === 0 ? e.join(Xu) : e.slice(t).join(Xu), s = a.length; for (let e = 0; e < s; e++) {
    let t = a[e];
    if (t.validator(o))
        return t.classGroupId;
} }, td = e => e.slice(1, -1).indexOf(`:`) === -1 ? void 0 : (() => { let t = e.slice(1, -1), n = t.indexOf(`:`), r = t.slice(0, n); return r ? Qu + r : void 0; })(), nd = e => { let { theme: t, classGroups: n } = e; return rd(n, t); }, rd = (e, t) => { let n = Yu(); for (let r in e) {
    let i = e[r];
    id(i, n, r, t);
} return n; }, id = (e, t, n, r) => { let i = e.length; for (let a = 0; a < i; a++) {
    let i = e[a];
    ad(i, t, n, r);
} }, ad = (e, t, n, r) => { if (typeof e == `string`) {
    od(e, t, n);
    return;
} if (typeof e == `function`) {
    sd(e, t, n, r);
    return;
} cd(e, t, n, r); }, od = (e, t, n) => { let r = e === `` ? t : ld(t, e); r.classGroupId = n; }, sd = (e, t, n, r) => { if (ud(e)) {
    id(e(r), t, n, r);
    return;
} t.validators === null && (t.validators = []), t.validators.push(Ju(n, e)); }, cd = (e, t, n, r) => { let i = Object.entries(e), a = i.length; for (let e = 0; e < a; e++) {
    let [a, o] = i[e];
    id(o, ld(t, a), n, r);
} }, ld = (e, t) => { let n = e, r = t.split(Xu), i = r.length; for (let e = 0; e < i; e++) {
    let t = r[e], i = n.nextPart.get(t);
    i || (i = Yu(), n.nextPart.set(t, i)), n = i;
} return n; }, ud = e => `isThemeGetter` in e && e.isThemeGetter === !0, dd = e => { if (e < 1)
    return { get: () => void 0, set: () => { } }; let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => { n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null)); }; return { get(e) { let t = n[e]; if (t !== void 0)
        return t; if ((t = r[e]) !== void 0)
        return i(e, t), t; }, set(e, t) { e in n ? n[e] = t : i(e, t); } }; }, fd = `!`, pd = `:`, md = [], hd = (e, t, n, r, i) => ({ modifiers: e, hasImportantModifier: t, baseClassName: n, maybePostfixModifierPosition: r, isExternal: i }), gd = e => { let { prefix: t, experimentalParseClassName: n } = e, r = e => { let t = [], n = 0, r = 0, i = 0, a, o = e.length; for (let s = 0; s < o; s++) {
    let o = e[s];
    if (n === 0 && r === 0) {
        if (o === pd) {
            t.push(e.slice(i, s)), i = s + 1;
            continue;
        }
        if (o === `/`) {
            a = s;
            continue;
        }
    }
    o === `[` ? n++ : o === `]` ? n-- : o === `(` ? r++ : o === `)` && r--;
} let s = t.length === 0 ? e : e.slice(i), c = s, l = !1; s.endsWith(fd) ? (c = s.slice(0, -1), l = !0) : s.startsWith(fd) && (c = s.slice(1), l = !0); let u = a && a > i ? a - i : void 0; return hd(t, l, c, u); }; if (t) {
    let e = t + pd, n = r;
    r = t => t.startsWith(e) ? n(t.slice(e.length)) : hd(md, !1, t, void 0, !0);
} if (n) {
    let e = r;
    r = t => n({ className: t, parseClassName: e });
} return r; }, _d = e => { let t = new Map; return e.orderSensitiveModifiers.forEach((e, n) => { t.set(e, 1e6 + n); }), e => { let n = [], r = []; for (let i = 0; i < e.length; i++) {
    let a = e[i], o = a[0] === `[`, s = t.has(a);
    o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
} return r.length > 0 && (r.sort(), n.push(...r)), n; }; }, vd = e => ({ cache: dd(e.cacheSize), parseClassName: gd(e), sortModifiers: _d(e), postfixLookupClassGroupIds: yd(e), ...$u(e) }), yd = e => { let t = Object.create(null), n = e.postfixLookupClassGroups; if (n)
    for (let e = 0; e < n.length; e++)
        t[n[e]] = !0; return t; }, bd = /\s+/, xd = (e, t) => { let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(bd), l = ``; for (let e = c.length - 1; e >= 0; --e) {
    let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
    if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
    }
    let h = !!m, g;
    if (h) {
        g = r(p.substring(0, m));
        let e = g && o[g] ? r(p) : void 0;
        e && e !== g && (g = e, h = !1);
    }
    else
        g = r(p);
    if (!g) {
        if (!h) {
            l = t + (l.length > 0 ? ` ` + l : l);
            continue;
        }
        if (g = r(p), !g) {
            l = t + (l.length > 0 ? ` ` + l : l);
            continue;
        }
        h = !1;
    }
    let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`), v = f ? _ + fd : _, y = v + g;
    if (s.indexOf(y) > -1)
        continue;
    s.push(y);
    let b = i(g, h);
    for (let e = 0; e < b.length; ++e) {
        let t = b[e];
        s.push(v + t);
    }
    l = t + (l.length > 0 ? ` ` + l : l);
} return l; }, Sd = (...e) => { let t = 0, n, r, i = ``; for (; t < e.length;)
    (n = e[t++]) && (r = Cd(n)) && (i && (i += ` `), i += r); return i; }, Cd = e => { if (typeof e == `string`)
    return e; let t, n = ``; for (let r = 0; r < e.length; r++)
    e[r] && (t = Cd(e[r])) && (n && (n += ` `), n += t); return n; }, J = (e, ...t) => { let n, r, i, a, o = o => (n = vd(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = e => { let t = r(e); if (t)
    return t; let a = xd(e, n); return i(e, a), a; }; return a = o, (...e) => a(Sd(...e)); }, wd = [], Td = e => { let t = t => t[e] || wd; return t.isThemeGetter = !0, t; }, Ed = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Dd = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Od = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, kd = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ad = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, jd = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Md = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Nd = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Pd = e => Od.test(e), Y = e => !!e && !Number.isNaN(Number(e)), Fd = e => !!e && Number.isInteger(Number(e)), Id = e => e.endsWith(`%`) && Y(e.slice(0, -1)), Ld = e => kd.test(e), Rd = () => !0, zd = e => Ad.test(e) && !jd.test(e), Bd = () => !1, Vd = e => Md.test(e), Hd = e => Nd.test(e), Ud = e => !X(e) && !Z(e), Wd = e => e.startsWith(`@container`) && (e[10] === `/` && e[11] !== void 0 || e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10) || e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10)), Gd = e => sf(e, df, Bd), X = e => Ed.test(e), Kd = e => sf(e, ff, zd), qd = e => sf(e, pf, Y), Jd = e => sf(e, hf, Rd), Yd = e => sf(e, mf, Bd), Xd = e => sf(e, lf, Bd), Zd = e => sf(e, uf, Hd), Qd = e => sf(e, gf, Vd), Z = e => Dd.test(e), $d = e => cf(e, ff), ef = e => cf(e, mf), tf = e => cf(e, lf), nf = e => cf(e, df), rf = e => cf(e, uf), af = e => cf(e, gf, !0), of = e => cf(e, hf, !0), sf = (e, t, n) => { let r = Ed.exec(e); return r ? r[1] ? t(r[1]) : n(r[2]) : !1; }, cf = (e, t, n = !1) => { let r = Dd.exec(e); return r ? r[1] ? t(r[1]) : n : !1; }, lf = e => e === `position` || e === `percentage`, uf = e => e === `image` || e === `url`, df = e => e === `length` || e === `size` || e === `bg-size`, ff = e => e === `length`, pf = e => e === `number`, mf = e => e === `family-name`, hf = e => e === `number` || e === `weight`, gf = e => e === `shadow`, _f = J(() => { let e = Td(`color`), t = Td(`font`), n = Td(`text`), r = Td(`font-weight`), i = Td(`tracking`), a = Td(`leading`), o = Td(`breakpoint`), s = Td(`container`), c = Td(`spacing`), l = Td(`radius`), u = Td(`shadow`), d = Td(`inset-shadow`), f = Td(`text-shadow`), p = Td(`drop-shadow`), m = Td(`blur`), h = Td(`perspective`), g = Td(`aspect`), _ = Td(`ease`), v = Td(`animate`), y = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`], b = () => [`center`, `top`, `bottom`, `left`, `right`, `top-left`, `left-top`, `top-right`, `right-top`, `bottom-right`, `right-bottom`, `bottom-left`, `left-bottom`], x = () => [...b(), Z, X], S = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`], C = () => [`auto`, `contain`, `none`], w = () => [Z, X, c], T = () => [Pd, `full`, `auto`, ...w()], E = () => [Fd, `none`, `subgrid`, Z, X], D = () => [`auto`, { span: [`full`, Fd, Z, X] }, Fd, Z, X], O = () => [Fd, `auto`, Z, X], k = () => [`auto`, `min`, `max`, `fr`, Z, X], A = () => [`start`, `end`, `center`, `between`, `around`, `evenly`, `stretch`, `baseline`, `center-safe`, `end-safe`], ee = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`], j = () => [`auto`, ...w()], te = () => [Pd, `auto`, `full`, `dvw`, `dvh`, `lvw`, `lvh`, `svw`, `svh`, `min`, `max`, `fit`, ...w()], ne = () => [Pd, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...w()], M = () => [Pd, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...w()], N = () => [e, Z, X], P = () => [...b(), tf, Xd, { position: [Z, X] }], re = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }], ie = () => [`auto`, `cover`, `contain`, nf, Gd, { size: [Z, X] }], ae = () => [Id, $d, Kd], F = () => [``, `none`, `full`, l, Z, X], I = () => [``, Y, $d, Kd], L = () => [`solid`, `dashed`, `dotted`, `double`], oe = () => [`normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`], se = () => [Y, Id, tf, Xd], ce = () => [``, `none`, m, Z, X], le = () => [`none`, Y, Z, X], ue = () => [`none`, Y, Z, X], de = () => [Y, Z, X], fe = () => [Pd, `full`, ...w()]; return { cacheSize: 500, theme: { animate: [`spin`, `ping`, `pulse`, `bounce`], aspect: [`video`], blur: [Ld], breakpoint: [Ld], color: [Rd], container: [Ld], "drop-shadow": [Ld], ease: [`in`, `out`, `in-out`], font: [Ud], "font-weight": [`thin`, `extralight`, `light`, `normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`], "inset-shadow": [Ld], leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`], perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`], radius: [Ld], shadow: [Ld], spacing: [`px`, Y], text: [Ld], "text-shadow": [Ld], tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`] }, classGroups: { aspect: [{ aspect: [`auto`, `square`, Pd, X, Z, g] }], container: [`container`], "container-type": [{ "@container": [``, `normal`, `size`, Z, X] }], "container-named": [Wd], columns: [{ columns: [Y, X, Z, s] }], "break-after": [{ "break-after": y() }], "break-before": [{ "break-before": y() }], "break-inside": [{ "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] }], "box-decoration": [{ "box-decoration": [`slice`, `clone`] }], box: [{ box: [`border`, `content`] }], display: [`block`, `inline-block`, `inline`, `flex`, `inline-flex`, `table`, `inline-table`, `table-caption`, `table-cell`, `table-column`, `table-column-group`, `table-footer-group`, `table-header-group`, `table-row-group`, `table-row`, `flow-root`, `grid`, `inline-grid`, `contents`, `list-item`, `hidden`], sr: [`sr-only`, `not-sr-only`], float: [{ float: [`right`, `left`, `none`, `start`, `end`] }], clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }], isolation: [`isolate`, `isolation-auto`], "object-fit": [{ object: [`contain`, `cover`, `fill`, `none`, `scale-down`] }], "object-position": [{ object: x() }], overflow: [{ overflow: S() }], "overflow-x": [{ "overflow-x": S() }], "overflow-y": [{ "overflow-y": S() }], overscroll: [{ overscroll: C() }], "overscroll-x": [{ "overscroll-x": C() }], "overscroll-y": [{ "overscroll-y": C() }], position: [`static`, `fixed`, `absolute`, `relative`, `sticky`], inset: [{ inset: T() }], "inset-x": [{ "inset-x": T() }], "inset-y": [{ "inset-y": T() }], start: [{ "inset-s": T(), start: T() }], end: [{ "inset-e": T(), end: T() }], "inset-bs": [{ "inset-bs": T() }], "inset-be": [{ "inset-be": T() }], top: [{ top: T() }], right: [{ right: T() }], bottom: [{ bottom: T() }], left: [{ left: T() }], visibility: [`visible`, `invisible`, `collapse`], z: [{ z: [Fd, `auto`, Z, X] }], basis: [{ basis: [Pd, `full`, `auto`, s, ...w()] }], "flex-direction": [{ flex: [`row`, `row-reverse`, `col`, `col-reverse`] }], "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }], flex: [{ flex: [Y, Pd, `auto`, `initial`, `none`, X] }], grow: [{ grow: [``, Y, Z, X] }], shrink: [{ shrink: [``, Y, Z, X] }], order: [{ order: [Fd, `first`, `last`, `none`, Z, X] }], "grid-cols": [{ "grid-cols": E() }], "col-start-end": [{ col: D() }], "col-start": [{ "col-start": O() }], "col-end": [{ "col-end": O() }], "grid-rows": [{ "grid-rows": E() }], "row-start-end": [{ row: D() }], "row-start": [{ "row-start": O() }], "row-end": [{ "row-end": O() }], "grid-flow": [{ "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] }], "auto-cols": [{ "auto-cols": k() }], "auto-rows": [{ "auto-rows": k() }], gap: [{ gap: w() }], "gap-x": [{ "gap-x": w() }], "gap-y": [{ "gap-y": w() }], "justify-content": [{ justify: [...A(), `normal`] }], "justify-items": [{ "justify-items": [...ee(), `normal`] }], "justify-self": [{ "justify-self": [`auto`, ...ee()] }], "align-content": [{ content: [`normal`, ...A()] }], "align-items": [{ items: [...ee(), { baseline: [``, `last`] }] }], "align-self": [{ self: [`auto`, ...ee(), { baseline: [``, `last`] }] }], "place-content": [{ "place-content": A() }], "place-items": [{ "place-items": [...ee(), `baseline`] }], "place-self": [{ "place-self": [`auto`, ...ee()] }], p: [{ p: w() }], px: [{ px: w() }], py: [{ py: w() }], ps: [{ ps: w() }], pe: [{ pe: w() }], pbs: [{ pbs: w() }], pbe: [{ pbe: w() }], pt: [{ pt: w() }], pr: [{ pr: w() }], pb: [{ pb: w() }], pl: [{ pl: w() }], m: [{ m: j() }], mx: [{ mx: j() }], my: [{ my: j() }], ms: [{ ms: j() }], me: [{ me: j() }], mbs: [{ mbs: j() }], mbe: [{ mbe: j() }], mt: [{ mt: j() }], mr: [{ mr: j() }], mb: [{ mb: j() }], ml: [{ ml: j() }], "space-x": [{ "space-x": w() }], "space-x-reverse": [`space-x-reverse`], "space-y": [{ "space-y": w() }], "space-y-reverse": [`space-y-reverse`], size: [{ size: te() }], "inline-size": [{ inline: [`auto`, ...ne()] }], "min-inline-size": [{ "min-inline": [`auto`, ...ne()] }], "max-inline-size": [{ "max-inline": [`none`, ...ne()] }], "block-size": [{ block: [`auto`, ...M()] }], "min-block-size": [{ "min-block": [`auto`, ...M()] }], "max-block-size": [{ "max-block": [`none`, ...M()] }], w: [{ w: [s, `screen`, ...te()] }], "min-w": [{ "min-w": [s, `screen`, `none`, ...te()] }], "max-w": [{ "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...te()] }], h: [{ h: [`screen`, `lh`, ...te()] }], "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...te()] }], "max-h": [{ "max-h": [`screen`, `lh`, ...te()] }], "font-size": [{ text: [`base`, n, $d, Kd] }], "font-smoothing": [`antialiased`, `subpixel-antialiased`], "font-style": [`italic`, `not-italic`], "font-weight": [{ font: [r, of, Jd] }], "font-stretch": [{ "font-stretch": [`ultra-condensed`, `extra-condensed`, `condensed`, `semi-condensed`, `normal`, `semi-expanded`, `expanded`, `extra-expanded`, `ultra-expanded`, Id, X] }], "font-family": [{ font: [ef, Yd, t] }], "font-features": [{ "font-features": [X] }], "fvn-normal": [`normal-nums`], "fvn-ordinal": [`ordinal`], "fvn-slashed-zero": [`slashed-zero`], "fvn-figure": [`lining-nums`, `oldstyle-nums`], "fvn-spacing": [`proportional-nums`, `tabular-nums`], "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`], tracking: [{ tracking: [i, Z, X] }], "line-clamp": [{ "line-clamp": [Y, `none`, Z, qd] }], leading: [{ leading: [a, ...w()] }], "list-image": [{ "list-image": [`none`, Z, X] }], "list-style-position": [{ list: [`inside`, `outside`] }], "list-style-type": [{ list: [`disc`, `decimal`, `none`, Z, X] }], "text-alignment": [{ text: [`left`, `center`, `right`, `justify`, `start`, `end`] }], "placeholder-color": [{ placeholder: N() }], "text-color": [{ text: N() }], "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`], "text-decoration-style": [{ decoration: [...L(), `wavy`] }], "text-decoration-thickness": [{ decoration: [Y, `from-font`, `auto`, Z, Kd] }], "text-decoration-color": [{ decoration: N() }], "underline-offset": [{ "underline-offset": [Y, `auto`, Z, X] }], "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`], "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`], "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }], indent: [{ indent: w() }], "tab-size": [{ tab: [Fd, Z, X] }], "vertical-align": [{ align: [`baseline`, `top`, `middle`, `bottom`, `text-top`, `text-bottom`, `sub`, `super`, Z, X] }], whitespace: [{ whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`] }], break: [{ break: [`normal`, `words`, `all`, `keep`] }], wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }], hyphens: [{ hyphens: [`none`, `manual`, `auto`] }], content: [{ content: [`none`, Z, X] }], "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }], "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }], "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }], "bg-position": [{ bg: P() }], "bg-repeat": [{ bg: re() }], "bg-size": [{ bg: ie() }], "bg-image": [{ bg: [`none`, { linear: [{ to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] }, Fd, Z, X], radial: [``, Z, X], conic: [Fd, Z, X] }, rf, Zd] }], "bg-color": [{ bg: N() }], "gradient-from-pos": [{ from: ae() }], "gradient-via-pos": [{ via: ae() }], "gradient-to-pos": [{ to: ae() }], "gradient-from": [{ from: N() }], "gradient-via": [{ via: N() }], "gradient-to": [{ to: N() }], rounded: [{ rounded: F() }], "rounded-s": [{ "rounded-s": F() }], "rounded-e": [{ "rounded-e": F() }], "rounded-t": [{ "rounded-t": F() }], "rounded-r": [{ "rounded-r": F() }], "rounded-b": [{ "rounded-b": F() }], "rounded-l": [{ "rounded-l": F() }], "rounded-ss": [{ "rounded-ss": F() }], "rounded-se": [{ "rounded-se": F() }], "rounded-ee": [{ "rounded-ee": F() }], "rounded-es": [{ "rounded-es": F() }], "rounded-tl": [{ "rounded-tl": F() }], "rounded-tr": [{ "rounded-tr": F() }], "rounded-br": [{ "rounded-br": F() }], "rounded-bl": [{ "rounded-bl": F() }], "border-w": [{ border: I() }], "border-w-x": [{ "border-x": I() }], "border-w-y": [{ "border-y": I() }], "border-w-s": [{ "border-s": I() }], "border-w-e": [{ "border-e": I() }], "border-w-bs": [{ "border-bs": I() }], "border-w-be": [{ "border-be": I() }], "border-w-t": [{ "border-t": I() }], "border-w-r": [{ "border-r": I() }], "border-w-b": [{ "border-b": I() }], "border-w-l": [{ "border-l": I() }], "divide-x": [{ "divide-x": I() }], "divide-x-reverse": [`divide-x-reverse`], "divide-y": [{ "divide-y": I() }], "divide-y-reverse": [`divide-y-reverse`], "border-style": [{ border: [...L(), `hidden`, `none`] }], "divide-style": [{ divide: [...L(), `hidden`, `none`] }], "border-color": [{ border: N() }], "border-color-x": [{ "border-x": N() }], "border-color-y": [{ "border-y": N() }], "border-color-s": [{ "border-s": N() }], "border-color-e": [{ "border-e": N() }], "border-color-bs": [{ "border-bs": N() }], "border-color-be": [{ "border-be": N() }], "border-color-t": [{ "border-t": N() }], "border-color-r": [{ "border-r": N() }], "border-color-b": [{ "border-b": N() }], "border-color-l": [{ "border-l": N() }], "divide-color": [{ divide: N() }], "outline-style": [{ outline: [...L(), `none`, `hidden`] }], "outline-offset": [{ "outline-offset": [Y, Z, X] }], "outline-w": [{ outline: [``, Y, $d, Kd] }], "outline-color": [{ outline: N() }], shadow: [{ shadow: [``, `none`, u, af, Qd] }], "shadow-color": [{ shadow: N() }], "inset-shadow": [{ "inset-shadow": [`none`, d, af, Qd] }], "inset-shadow-color": [{ "inset-shadow": N() }], "ring-w": [{ ring: I() }], "ring-w-inset": [`ring-inset`], "ring-color": [{ ring: N() }], "ring-offset-w": [{ "ring-offset": [Y, Kd] }], "ring-offset-color": [{ "ring-offset": N() }], "inset-ring-w": [{ "inset-ring": I() }], "inset-ring-color": [{ "inset-ring": N() }], "text-shadow": [{ "text-shadow": [`none`, f, af, Qd] }], "text-shadow-color": [{ "text-shadow": N() }], opacity: [{ opacity: [Y, Z, X] }], "mix-blend": [{ "mix-blend": [...oe(), `plus-darker`, `plus-lighter`] }], "bg-blend": [{ "bg-blend": oe() }], "mask-clip": [{ "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] }, `mask-no-clip`], "mask-composite": [{ mask: [`add`, `subtract`, `intersect`, `exclude`] }], "mask-image-linear-pos": [{ "mask-linear": [Y] }], "mask-image-linear-from-pos": [{ "mask-linear-from": se() }], "mask-image-linear-to-pos": [{ "mask-linear-to": se() }], "mask-image-linear-from-color": [{ "mask-linear-from": N() }], "mask-image-linear-to-color": [{ "mask-linear-to": N() }], "mask-image-t-from-pos": [{ "mask-t-from": se() }], "mask-image-t-to-pos": [{ "mask-t-to": se() }], "mask-image-t-from-color": [{ "mask-t-from": N() }], "mask-image-t-to-color": [{ "mask-t-to": N() }], "mask-image-r-from-pos": [{ "mask-r-from": se() }], "mask-image-r-to-pos": [{ "mask-r-to": se() }], "mask-image-r-from-color": [{ "mask-r-from": N() }], "mask-image-r-to-color": [{ "mask-r-to": N() }], "mask-image-b-from-pos": [{ "mask-b-from": se() }], "mask-image-b-to-pos": [{ "mask-b-to": se() }], "mask-image-b-from-color": [{ "mask-b-from": N() }], "mask-image-b-to-color": [{ "mask-b-to": N() }], "mask-image-l-from-pos": [{ "mask-l-from": se() }], "mask-image-l-to-pos": [{ "mask-l-to": se() }], "mask-image-l-from-color": [{ "mask-l-from": N() }], "mask-image-l-to-color": [{ "mask-l-to": N() }], "mask-image-x-from-pos": [{ "mask-x-from": se() }], "mask-image-x-to-pos": [{ "mask-x-to": se() }], "mask-image-x-from-color": [{ "mask-x-from": N() }], "mask-image-x-to-color": [{ "mask-x-to": N() }], "mask-image-y-from-pos": [{ "mask-y-from": se() }], "mask-image-y-to-pos": [{ "mask-y-to": se() }], "mask-image-y-from-color": [{ "mask-y-from": N() }], "mask-image-y-to-color": [{ "mask-y-to": N() }], "mask-image-radial": [{ "mask-radial": [Z, X] }], "mask-image-radial-from-pos": [{ "mask-radial-from": se() }], "mask-image-radial-to-pos": [{ "mask-radial-to": se() }], "mask-image-radial-from-color": [{ "mask-radial-from": N() }], "mask-image-radial-to-color": [{ "mask-radial-to": N() }], "mask-image-radial-shape": [{ "mask-radial": [`circle`, `ellipse`] }], "mask-image-radial-size": [{ "mask-radial": [{ closest: [`side`, `corner`], farthest: [`side`, `corner`] }] }], "mask-image-radial-pos": [{ "mask-radial-at": b() }], "mask-image-conic-pos": [{ "mask-conic": [Y] }], "mask-image-conic-from-pos": [{ "mask-conic-from": se() }], "mask-image-conic-to-pos": [{ "mask-conic-to": se() }], "mask-image-conic-from-color": [{ "mask-conic-from": N() }], "mask-image-conic-to-color": [{ "mask-conic-to": N() }], "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }], "mask-origin": [{ "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`] }], "mask-position": [{ mask: P() }], "mask-repeat": [{ mask: re() }], "mask-size": [{ mask: ie() }], "mask-type": [{ "mask-type": [`alpha`, `luminance`] }], "mask-image": [{ mask: [`none`, Z, X] }], filter: [{ filter: [``, `none`, Z, X] }], blur: [{ blur: ce() }], brightness: [{ brightness: [Y, Z, X] }], contrast: [{ contrast: [Y, Z, X] }], "drop-shadow": [{ "drop-shadow": [``, `none`, p, af, Qd] }], "drop-shadow-color": [{ "drop-shadow": N() }], grayscale: [{ grayscale: [``, Y, Z, X] }], "hue-rotate": [{ "hue-rotate": [Y, Z, X] }], invert: [{ invert: [``, Y, Z, X] }], saturate: [{ saturate: [Y, Z, X] }], sepia: [{ sepia: [``, Y, Z, X] }], "backdrop-filter": [{ "backdrop-filter": [``, `none`, Z, X] }], "backdrop-blur": [{ "backdrop-blur": ce() }], "backdrop-brightness": [{ "backdrop-brightness": [Y, Z, X] }], "backdrop-contrast": [{ "backdrop-contrast": [Y, Z, X] }], "backdrop-grayscale": [{ "backdrop-grayscale": [``, Y, Z, X] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [Y, Z, X] }], "backdrop-invert": [{ "backdrop-invert": [``, Y, Z, X] }], "backdrop-opacity": [{ "backdrop-opacity": [Y, Z, X] }], "backdrop-saturate": [{ "backdrop-saturate": [Y, Z, X] }], "backdrop-sepia": [{ "backdrop-sepia": [``, Y, Z, X] }], "border-collapse": [{ border: [`collapse`, `separate`] }], "border-spacing": [{ "border-spacing": w() }], "border-spacing-x": [{ "border-spacing-x": w() }], "border-spacing-y": [{ "border-spacing-y": w() }], "table-layout": [{ table: [`auto`, `fixed`] }], caption: [{ caption: [`top`, `bottom`] }], transition: [{ transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, Z, X] }], "transition-behavior": [{ transition: [`normal`, `discrete`] }], duration: [{ duration: [Y, `initial`, Z, X] }], ease: [{ ease: [`linear`, `initial`, _, Z, X] }], delay: [{ delay: [Y, Z, X] }], animate: [{ animate: [`none`, v, Z, X] }], backface: [{ backface: [`hidden`, `visible`] }], perspective: [{ perspective: [h, Z, X] }], "perspective-origin": [{ "perspective-origin": x() }], rotate: [{ rotate: le() }], "rotate-x": [{ "rotate-x": le() }], "rotate-y": [{ "rotate-y": le() }], "rotate-z": [{ "rotate-z": le() }], scale: [{ scale: ue() }], "scale-x": [{ "scale-x": ue() }], "scale-y": [{ "scale-y": ue() }], "scale-z": [{ "scale-z": ue() }], "scale-3d": [`scale-3d`], skew: [{ skew: de() }], "skew-x": [{ "skew-x": de() }], "skew-y": [{ "skew-y": de() }], transform: [{ transform: [Z, X, ``, `none`, `gpu`, `cpu`] }], "transform-origin": [{ origin: x() }], "transform-style": [{ transform: [`3d`, `flat`] }], translate: [{ translate: fe() }], "translate-x": [{ "translate-x": fe() }], "translate-y": [{ "translate-y": fe() }], "translate-z": [{ "translate-z": fe() }], "translate-none": [`translate-none`], zoom: [{ zoom: [Fd, Z, X] }], accent: [{ accent: N() }], appearance: [{ appearance: [`none`, `auto`] }], "caret-color": [{ caret: N() }], "color-scheme": [{ scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`] }], cursor: [{ cursor: [`auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `not-allowed`, `none`, `context-menu`, `progress`, `cell`, `crosshair`, `vertical-text`, `alias`, `copy`, `no-drop`, `grab`, `grabbing`, `all-scroll`, `col-resize`, `row-resize`, `n-resize`, `e-resize`, `s-resize`, `w-resize`, `ne-resize`, `nw-resize`, `se-resize`, `sw-resize`, `ew-resize`, `ns-resize`, `nesw-resize`, `nwse-resize`, `zoom-in`, `zoom-out`, Z, X] }], "field-sizing": [{ "field-sizing": [`fixed`, `content`] }], "pointer-events": [{ "pointer-events": [`auto`, `none`] }], resize: [{ resize: [`none`, ``, `y`, `x`] }], "scroll-behavior": [{ scroll: [`auto`, `smooth`] }], "scrollbar-thumb-color": [{ "scrollbar-thumb": N() }], "scrollbar-track-color": [{ "scrollbar-track": N() }], "scrollbar-gutter": [{ "scrollbar-gutter": [`auto`, `stable`, `both`] }], "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }], "scroll-m": [{ "scroll-m": w() }], "scroll-mx": [{ "scroll-mx": w() }], "scroll-my": [{ "scroll-my": w() }], "scroll-ms": [{ "scroll-ms": w() }], "scroll-me": [{ "scroll-me": w() }], "scroll-mbs": [{ "scroll-mbs": w() }], "scroll-mbe": [{ "scroll-mbe": w() }], "scroll-mt": [{ "scroll-mt": w() }], "scroll-mr": [{ "scroll-mr": w() }], "scroll-mb": [{ "scroll-mb": w() }], "scroll-ml": [{ "scroll-ml": w() }], "scroll-p": [{ "scroll-p": w() }], "scroll-px": [{ "scroll-px": w() }], "scroll-py": [{ "scroll-py": w() }], "scroll-ps": [{ "scroll-ps": w() }], "scroll-pe": [{ "scroll-pe": w() }], "scroll-pbs": [{ "scroll-pbs": w() }], "scroll-pbe": [{ "scroll-pbe": w() }], "scroll-pt": [{ "scroll-pt": w() }], "scroll-pr": [{ "scroll-pr": w() }], "scroll-pb": [{ "scroll-pb": w() }], "scroll-pl": [{ "scroll-pl": w() }], "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }], "snap-stop": [{ snap: [`normal`, `always`] }], "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }], "snap-strictness": [{ snap: [`mandatory`, `proximity`] }], touch: [{ touch: [`auto`, `none`, `manipulation`] }], "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }], "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }], "touch-pz": [`touch-pinch-zoom`], select: [{ select: [`none`, `text`, `all`, `auto`] }], "will-change": [{ "will-change": [`auto`, `scroll`, `contents`, `transform`, Z, X] }], fill: [{ fill: [`none`, ...N()] }], "stroke-w": [{ stroke: [Y, $d, Kd, qd] }], stroke: [{ stroke: [`none`, ...N()] }], "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }] }, conflictingClassGroups: { "container-named": [`container-type`], overflow: [`overflow-x`, `overflow-y`], overscroll: [`overscroll-x`, `overscroll-y`], inset: [`inset-x`, `inset-y`, `inset-bs`, `inset-be`, `start`, `end`, `top`, `right`, `bottom`, `left`], "inset-x": [`right`, `left`], "inset-y": [`top`, `bottom`], flex: [`basis`, `grow`, `shrink`], gap: [`gap-x`, `gap-y`], p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`], px: [`pr`, `pl`], py: [`pt`, `pb`], m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`], mx: [`mr`, `ml`], my: [`mt`, `mb`], size: [`w`, `h`], "font-size": [`leading`], "fvn-normal": [`fvn-ordinal`, `fvn-slashed-zero`, `fvn-figure`, `fvn-spacing`, `fvn-fraction`], "fvn-ordinal": [`fvn-normal`], "fvn-slashed-zero": [`fvn-normal`], "fvn-figure": [`fvn-normal`], "fvn-spacing": [`fvn-normal`], "fvn-fraction": [`fvn-normal`], "line-clamp": [`display`, `overflow`], rounded: [`rounded-s`, `rounded-e`, `rounded-t`, `rounded-r`, `rounded-b`, `rounded-l`, `rounded-ss`, `rounded-se`, `rounded-ee`, `rounded-es`, `rounded-tl`, `rounded-tr`, `rounded-br`, `rounded-bl`], "rounded-s": [`rounded-ss`, `rounded-es`], "rounded-e": [`rounded-se`, `rounded-ee`], "rounded-t": [`rounded-tl`, `rounded-tr`], "rounded-r": [`rounded-tr`, `rounded-br`], "rounded-b": [`rounded-br`, `rounded-bl`], "rounded-l": [`rounded-tl`, `rounded-bl`], "border-spacing": [`border-spacing-x`, `border-spacing-y`], "border-w": [`border-w-x`, `border-w-y`, `border-w-s`, `border-w-e`, `border-w-bs`, `border-w-be`, `border-w-t`, `border-w-r`, `border-w-b`, `border-w-l`], "border-w-x": [`border-w-r`, `border-w-l`], "border-w-y": [`border-w-t`, `border-w-b`], "border-color": [`border-color-x`, `border-color-y`, `border-color-s`, `border-color-e`, `border-color-bs`, `border-color-be`, `border-color-t`, `border-color-r`, `border-color-b`, `border-color-l`], "border-color-x": [`border-color-r`, `border-color-l`], "border-color-y": [`border-color-t`, `border-color-b`], translate: [`translate-x`, `translate-y`, `translate-none`], "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`], "scroll-m": [`scroll-mx`, `scroll-my`, `scroll-ms`, `scroll-me`, `scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mr`, `scroll-mb`, `scroll-ml`], "scroll-mx": [`scroll-mr`, `scroll-ml`], "scroll-my": [`scroll-mt`, `scroll-mb`], "scroll-p": [`scroll-px`, `scroll-py`, `scroll-ps`, `scroll-pe`, `scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pr`, `scroll-pb`, `scroll-pl`], "scroll-px": [`scroll-pr`, `scroll-pl`], "scroll-py": [`scroll-pt`, `scroll-pb`], touch: [`touch-x`, `touch-y`, `touch-pz`], "touch-x": [`touch`], "touch-y": [`touch`], "touch-pz": [`touch`] }, conflictingClassGroupModifiers: { "font-size": [`leading`] }, postfixLookupClassGroups: [`container-type`], orderSensitiveModifiers: [`*`, `**`, `after`, `backdrop`, `before`, `details-content`, `file`, `first-letter`, `first-line`, `marker`, `placeholder`, `selection`] }; });
function vf(...e) { return _f(Ku(e)); }
var yf = e => typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e, bf = Ku, xf = (e, t) => n => { if (t?.variants == null)
    return bf(e, n?.class, n?.className); let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map(e => { let t = n?.[e], a = i?.[e]; if (t === null)
    return null; let o = yf(t) || yf(a); return r[e][o]; }), o = n && Object.entries(n).reduce((e, t) => { let [n, r] = t; return r === void 0 || (e[n] = r), e; }, {}); return bf(e, a, t?.compoundVariants?.reduce((e, t) => { let { class: n, className: r, ...a } = t; return Object.entries(a).every(e => { let [t, n] = e; return Array.isArray(n) ? n.includes({ ...i, ...o }[t]) : { ...i, ...o }[t] === n; }) ? [...e, n, r] : e; }, []), n?.class, n?.className); }, Sf = Object.defineProperty, Cf = (e, t) => Sf(e, `name`, { value: t, configurable: !0 });
function wf(e, t) { if (typeof e == `function`)
    return e(t); e != null && (e.current = t); }
Cf(wf, `setRef`);
function Tf(...e) { return t => { let n = !1, r = e.map(e => { let r = wf(e, t); return !n && typeof r == `function` && (n = !0), r; }); if (n)
    return () => { for (let t = 0; t < r.length; t++) {
        let n = r[t];
        typeof n == `function` ? n() : wf(e[t], null);
    } }; }; }
Cf(Tf, `composeRefs`);
function Ef(...e) { return C.useCallback(Tf(...e), e); }
Cf(Ef, `useComposedRefs`);
var Df = Object.defineProperty, Of = (e, t) => Df(e, `name`, { value: t, configurable: !0 });
function kf(e) { let t = C.forwardRef((t, n) => { let { children: r, ...i } = t, a = null, o = !1, s = []; Rf(r) && typeof Hf == `function` && (r = Hf(r._payload)), C.Children.forEach(r, e => { if (If(e)) {
    o = !0;
    let t = e, n = `child` in t.props ? t.props.child : t.props.children;
    Rf(n) && typeof Hf == `function` && (n = Hf(n._payload)), a = Nf(t, n), s.push(a?.props?.children);
}
else
    s.push(e); }), a ? a = C.cloneElement(a, void 0, s) : !o && C.Children.count(r) === 1 && C.isValidElement(r) && (a = r); let c = a ? Ff(a) : void 0, l = Ef(n, c); if (!a) {
    if (r || r === 0)
        throw Error(o ? Vf(e) : Bf(e));
    return r;
} let u = Pf(i, a.props ?? {}); return a.type !== C.Fragment && (u.ref = n ? l : c), C.cloneElement(a, u); }); return t.displayName = `${e}.Slot`, t; }
Of(kf, `createSlot`);
var Af = kf(`Slot`), jf = Symbol.for(`radix.slottable`);
function Mf(e) { let t = Of(e => `child` in e ? e.children(e.child) : e.children, `Slottable`); return t.displayName = `${e}.Slottable`, t.__radixId = jf, t; }
Of(Mf, `createSlottable`);
var Nf = Of((e, t) => { if (`child` in e.props) {
    let t = e.props.child;
    return C.isValidElement(t) ? C.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
} return C.isValidElement(t) ? t : null; }, `getSlottableElementFromSlottable`);
function Pf(e, t) { let n = { ...t }; for (let r in t) {
    let i = e[r], a = t[r];
    /^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => { let t = a(...e); return i(...e), t; } : i && (n[r] = i) : r === `style` ? n[r] = { ...i, ...a } : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `));
} return { ...e, ...n }; }
Of(Pf, `mergeProps`);
function Ff(e) { let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get, n = t && `isReactWarning` in t && t.isReactWarning; return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, `ref`)?.get, n = t && `isReactWarning` in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref); }
Of(Ff, `getElementRef`);
function If(e) { return C.isValidElement(e) && typeof e.type == `function` && `__radixId` in e.type && e.type.__radixId === jf; }
Of(If, `isSlottable`);
var Lf = Symbol.for(`react.lazy`);
function Rf(e) { return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === Lf && `_payload` in e && zf(e._payload); }
Of(Rf, `isLazyComponent`);
function zf(e) { return typeof e == `object` && !!e && `then` in e; }
Of(zf, `isPromiseLike`);
var Bf = Of(e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, `createSlotError`), Vf = Of(e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, `createSlottableError`), Hf = C.use, Uf = o((e => { var t = Symbol.for(`react.transitional.element`), n = Symbol.for(`react.fragment`); function r(e, n, r) { var i = null; if (r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n)
    for (var a in r = {}, n)
        a !== `key` && (r[a] = n[a]);
else
    r = n; return n = r.ref, { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }; } e.Fragment = n, e.jsx = r, e.jsxs = r; })), Q = o(((e, t) => { t.exports = Uf(); }))(), Wf = Object.defineProperty, Gf = (e, t) => Wf(e, `name`, { value: t, configurable: !0 }), Kf = [`a`, `button`, `div`, `form`, `h2`, `h3`, `img`, `input`, `label`, `li`, `nav`, `ol`, `p`, `select`, `span`, `svg`, `ul`].reduce((e, t) => { let n = kf(`Primitive.${t}`), r = C.forwardRef((e, r) => { let { asChild: i, ...a } = e, o = i ? n : t; return typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0), (0, Q.jsx)(o, { ...a, ref: r }); }); return r.displayName = `Primitive.${t}`, { ...e, [t]: r }; }, {});
function qf(e, t) { e && Se.flushSync(() => e.dispatchEvent(t)); }
Gf(qf, `dispatchDiscreteCustomEvent`);
var Jf = Object.defineProperty, Yf = (e, t) => Jf(e, `name`, { value: t, configurable: !0 }), Xf = Object.freeze({ position: `absolute`, border: 0, width: 1, height: 1, padding: 0, margin: -1, overflow: `hidden`, clip: `rect(0, 0, 0, 0)`, whiteSpace: `nowrap`, wordWrap: `normal` }), Zf = C.forwardRef(Yf(function (e, t) { return (0, Q.jsx)(Kf.span, { ...e, ref: t, style: { ...Xf, ...e.style } }); }, `VisuallyHidden`)), Qf = Object.defineProperty, $f = (e, t) => Qf(e, `name`, { value: t, configurable: !0 });
function ep(e, t) { let n = C.createContext(t); n.displayName = e + `Context`; let r = $f(e => { let { children: t, ...r } = e, i = C.useMemo(() => r, Object.values(r)); return (0, Q.jsx)(n.Provider, { value: i, children: t }); }, `Provider`); r.displayName = e + `Provider`; function i(r, i = {}) { let { optional: a = !1 } = i, o = C.useContext(n); if (o)
    return o; if (t !== void 0)
    return t; if (!a)
    throw Error(`\`${r}\` must be used within \`${e}\``); } return $f(i, `useContext`), [r, i]; }
$f(ep, `createContext`);
function tp(e, t = []) { let n = []; function r(t, r) { let i = C.createContext(r); i.displayName = t + `Context`; let a = n.length; n = [...n, r]; let o = $f(t => { let { scope: n, children: r, ...o } = t, s = n?.[e]?.[a] || i, c = C.useMemo(() => o, Object.values(o)); return (0, Q.jsx)(s.Provider, { value: c, children: r }); }, `Provider`); o.displayName = t + `Provider`; function s(n, o, s = {}) { let { optional: c = !1 } = s, l = o?.[e]?.[a] || i, u = C.useContext(l); if (u)
    return u; if (r !== void 0)
    return r; if (!c)
    throw Error(`\`${n}\` must be used within \`${t}\``); } return $f(s, `useContext`), [o, s]; } $f(r, `createContext`); let i = $f(() => { let t = n.map(e => C.createContext(e)); return $f(function (n) { let r = n?.[e] || t; return C.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]); }, `useScope`); }, `createScope`); return i.scopeName = e, [r, np(i, ...t)]; }
$f(tp, `createContextScope`);
function np(...e) { let t = e[0]; if (e.length === 1)
    return t; let n = $f(() => { let n = e.map(e => ({ useScope: e(), scopeName: e.scopeName })); return $f(function (e) { let r = n.reduce((t, { useScope: n, scopeName: r }) => { let i = n(e)[`__scope${r}`]; return { ...t, ...i }; }, {}); return C.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]); }, `useComposedScopes`); }, `createScope`); return n.scopeName = t.scopeName, n; }
$f(np, `composeContextScopes`);
var rp = Object.defineProperty, ip = (e, t) => rp(e, `name`, { value: t, configurable: !0 });
function ap(e) { let t = e + `CollectionProvider`, [n, r] = tp(t), [i, a] = n(t, { collectionRef: { current: null }, itemMap: new Map }), o = ip(e => { let { scope: t, children: n } = e, r = C.useRef(null), a = C.useRef(new Map).current; return (0, Q.jsx)(i, { scope: t, itemMap: a, collectionRef: r, children: n }); }, `CollectionProvider`); o.displayName = t; let s = e + `CollectionSlot`, c = kf(s), l = C.forwardRef((e, t) => { let { scope: n, children: r } = e, i = Ef(t, a(s, n).collectionRef); return (0, Q.jsx)(c, { ref: i, children: r }); }); l.displayName = s; let u = e + `CollectionItemSlot`, d = `data-radix-collection-item`, f = kf(u), p = C.forwardRef((e, t) => { let { scope: n, children: r, ...i } = e, o = C.useRef(null), s = Ef(t, o), c = a(u, n); return C.useEffect(() => (c.itemMap.set(o, { ref: o, ...i }), () => void c.itemMap.delete(o))), (0, Q.jsx)(f, { [d]: ``, ref: s, children: r }); }); p.displayName = u; function m(t) { let n = a(e + `CollectionConsumer`, t); return C.useCallback(() => { let e = n.collectionRef.current; if (!e)
    return []; let t = Array.from(e.querySelectorAll(`[${d}]`)); return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current)); }, [n.collectionRef, n.itemMap]); } return ip(m, `useCollection`), [{ Provider: o, Slot: l, ItemSlot: p }, m, r]; }
ip(ap, `createCollection`);
var op = new WeakMap, sp = class e extends Map {
    static { ip(this, `OrderedDict`); }
    #e;
    constructor(e) { super(e), this.#e = [...super.keys()], op.set(this, !0); }
    set(e, t) { return op.get(this) && (this.has(e) ? this.#e[this.#e.indexOf(e)] = e : this.#e.push(e)), super.set(e, t), this; }
    insert(e, t, n) { let r = this.has(t), i = this.#e.length, a = up(e), o = a >= 0 ? a : i + a, s = o < 0 || o >= i ? -1 : o; if (s === this.size || r && s === this.size - 1 || s === -1)
        return this.set(t, n), this; let c = this.size + +!r; a < 0 && o++; let l = [...this.#e], u, d = !1; for (let e = o; e < c; e++)
        if (o === e) {
            let i = l[e];
            l[e] === t && (i = l[e + 1]), r && this.delete(t), u = this.get(i), this.set(t, n);
        }
        else {
            !d && l[e - 1] === t && (d = !0);
            let n = l[d ? e : e - 1], r = u;
            u = this.get(n), this.delete(n), this.set(n, r);
        } return this; }
    with(t, n, r) { let i = new e(this); return i.insert(t, n, r), i; }
    before(e) { let t = this.#e.indexOf(e) - 1; if (!(t < 0))
        return this.entryAt(t); }
    setBefore(e, t, n) { let r = this.#e.indexOf(e); return r === -1 ? this : this.insert(r, t, n); }
    after(e) { let t = this.#e.indexOf(e); if (t = t === -1 || t === this.size - 1 ? -1 : t + 1, t !== -1)
        return this.entryAt(t); }
    setAfter(e, t, n) { let r = this.#e.indexOf(e); return r === -1 ? this : this.insert(r + 1, t, n); }
    first() { return this.entryAt(0); }
    last() { return this.entryAt(-1); }
    clear() { return this.#e = [], super.clear(); }
    delete(e) { let t = super.delete(e); return t && this.#e.splice(this.#e.indexOf(e), 1), t; }
    deleteAt(e) { let t = this.keyAt(e); return t !== void 0 && this.delete(t); }
    at(e) { let t = cp(this.#e, e); if (t !== void 0)
        return this.get(t); }
    entryAt(e) { let t = cp(this.#e, e); if (t !== void 0)
        return [t, this.get(t)]; }
    indexOf(e) { return this.#e.indexOf(e); }
    keyAt(e) { return cp(this.#e, e); }
    from(e, t) { let n = this.indexOf(e); if (n === -1)
        return; let r = n + t; return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.at(r); }
    keyFrom(e, t) { let n = this.indexOf(e); if (n === -1)
        return; let r = n + t; return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.keyAt(r); }
    find(e, t) { let n = 0; for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this]))
            return r;
        n++;
    } }
    findIndex(e, t) { let n = 0; for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this]))
            return n;
        n++;
    } return -1; }
    filter(t, n) { let r = [], i = 0; for (let e of this)
        Reflect.apply(t, n, [e, i, this]) && r.push(e), i++; return new e(r); }
    map(t, n) { let r = [], i = 0; for (let e of this)
        r.push([e[0], Reflect.apply(t, n, [e, i, this])]), i++; return new e(r); }
    reduce(...e) { let [t, n] = e, r = 0, i = n ?? this.at(0); for (let n of this)
        i = r === 0 && e.length === 1 ? n : Reflect.apply(t, this, [i, n, r, this]), r++; return i; }
    reduceRight(...e) { let [t, n] = e, r = n ?? this.at(-1); for (let n = this.size - 1; n >= 0; n--) {
        let i = this.at(n);
        r = n === this.size - 1 && e.length === 1 ? i : Reflect.apply(t, this, [r, i, n, this]);
    } return r; }
    toSorted(t) { let n = [...this.entries()].sort(t); return new e(n); }
    toReversed() { let t = new e; for (let e = this.size - 1; e >= 0; e--) {
        let n = this.keyAt(e), r = this.get(n);
        t.set(n, r);
    } return t; }
    toSpliced(...t) { let n = [...this.entries()]; return n.splice(...t), new e(n); }
    slice(t, n) { let r = new e, i = this.size - 1; if (t === void 0)
        return r; t < 0 && (t += this.size), n !== void 0 && n > 0 && (i = n - 1); for (let e = t; e <= i; e++) {
        let t = this.keyAt(e), n = this.get(t);
        r.set(t, n);
    } return r; }
    every(e, t) { let n = 0; for (let r of this) {
        if (!Reflect.apply(e, t, [r, n, this]))
            return !1;
        n++;
    } return !0; }
    some(e, t) { let n = 0; for (let r of this) {
        if (Reflect.apply(e, t, [r, n, this]))
            return !0;
        n++;
    } return !1; }
};
function cp(e, t) { if (`at` in Array.prototype)
    return Array.prototype.at.call(e, t); let n = lp(e, t); return n === -1 ? void 0 : e[n]; }
ip(cp, `at`);
function lp(e, t) { let n = e.length, r = up(t), i = r >= 0 ? r : n + r; return i < 0 || i >= n ? -1 : i; }
ip(lp, `toSafeIndex`);
function up(e) { return e !== e || e === 0 ? 0 : Math.trunc(e); }
ip(up, `toSafeInteger`);
function dp(e) { let t = e + `CollectionProvider`, [n, r] = tp(t), [i, a] = n(t, { collectionElement: null, collectionRef: { current: null }, collectionRefObject: { current: null }, itemMap: new sp, setItemMap: ip(() => void 0, `setItemMap`) }), o = ip(({ state: e, ...t }) => e ? (0, Q.jsx)(c, { ...t, state: e }) : (0, Q.jsx)(s, { ...t }), `CollectionProvider`); o.displayName = t; let s = ip(e => { let t = h(); return (0, Q.jsx)(c, { ...e, state: t }); }, `CollectionInit`); s.displayName = t + `Init`; let c = ip(e => { let { scope: t, children: n, state: r } = e, a = C.useRef(null), [o, s] = C.useState(null), c = Ef(a, s), [l, u] = r; return C.useEffect(() => { if (!o)
    return; let e = hp(() => { }); return e.observe(o, { childList: !0, subtree: !0 }), () => { e.disconnect(); }; }, [o]), (0, Q.jsx)(i, { scope: t, itemMap: l, setItemMap: u, collectionRef: c, collectionRefObject: a, collectionElement: o, children: n }); }, `CollectionProviderImpl`); c.displayName = t + `Impl`; let l = e + `CollectionSlot`, u = kf(l), d = C.forwardRef((e, t) => { let { scope: n, children: r } = e, i = Ef(t, a(l, n).collectionRef); return (0, Q.jsx)(u, { ref: i, children: r }); }); d.displayName = l; let f = e + `CollectionItemSlot`, p = kf(f), m = C.forwardRef((e, t) => { let { scope: n, children: r, ...i } = e, o = C.useRef(null), [s, c] = C.useState(null), l = Ef(t, o, c), { setItemMap: u } = a(f, n), d = C.useRef(i); fp(d.current, i) || (d.current = i); let m = d.current; return C.useEffect(() => { let e = m; return u(t => s ? t.has(s) ? t.set(s, { ...e, element: s }).toSorted(mp) : (t.set(s, { ...e, element: s }), t.toSorted(mp)) : t), () => { u(e => !s || !e.has(s) ? e : (e.delete(s), new sp(e))); }; }, [s, m, u]), (0, Q.jsx)(p, { "data-radix-collection-item": ``, ref: l, children: r }); }); m.displayName = f; function h() { return C.useState(new sp); } ip(h, `useInitCollection`); function g(t) { let { itemMap: n } = a(e + `CollectionConsumer`, t); return n; } return ip(g, `useCollection`), [{ Provider: o, Slot: d, ItemSlot: m }, { createCollectionScope: r, useCollection: g, useInitCollection: h }]; }
ip(dp, `createCollection`);
function fp(e, t) { if (e === t)
    return !0; if (typeof e != `object` || typeof t != `object` || e == null || t == null)
    return !1; let n = Object.keys(e), r = Object.keys(t); if (n.length !== r.length)
    return !1; for (let r of n)
    if (!Object.prototype.hasOwnProperty.call(t, r) || e[r] !== t[r])
        return !1; return !0; }
ip(fp, `shallowEqual`);
function pp(e, t) { return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING); }
ip(pp, `isElementPreceding`);
function mp(e, t) { return !e[1].element || !t[1].element ? 0 : pp(e[1].element, t[1].element) ? -1 : 1; }
ip(mp, `sortByDocumentPosition`);
function hp(e) { return new MutationObserver(t => { for (let n of t)
    if (n.type === `childList`) {
        e();
        return;
    } }); }
ip(hp, `getChildListObserver`);
var gp = Object.defineProperty, _p = (e, t) => gp(e, `name`, { value: t, configurable: !0 }), vp = !!(typeof window < `u` && window.document && window.document.createElement);
function $(e, t, { checkForDefaultPrevented: n = !0 } = {}) { return _p(function (r) { if (e?.(r), n === !1 || !r || !r.defaultPrevented)
    return t?.(r); }, `handleEvent`); }
_p($, `composeEventHandlers`);
function yp(e) { if (!vp)
    throw Error(`Cannot access window outside of the DOM`); return e?.ownerDocument?.defaultView ?? window; }
_p(yp, `getOwnerWindow`);
function bp(e) { if (!vp)
    throw Error(`Cannot access document outside of the DOM`); return e?.ownerDocument ?? document; }
_p(bp, `getOwnerDocument`);
function xp(e, t = !1) { let { activeElement: n } = bp(e); if (!n?.nodeName)
    return null; if (Sp(n) && n.contentDocument)
    return xp(n.contentDocument.body, t); if (t) {
    let e = n.getAttribute(`aria-activedescendant`);
    if (e) {
        let t = bp(n).getElementById(e);
        if (t)
            return t;
    }
} return n; }
_p(xp, `getActiveElement`);
function Sp(e) { return e.tagName === `IFRAME`; }
_p(Sp, `isFrame`);
var Cp = globalThis?.document ? C.useLayoutEffect : () => { }, wp = Object.defineProperty, Tp = (e, t) => wp(e, `name`, { value: t, configurable: !0 }), Ep = C.useEffectEvent, Dp = C.useInsertionEffect;
function Op(e) { if (typeof Ep == `function`)
    return Ep(e); let t = C.useRef(() => { throw Error(`Cannot call an event handler while rendering.`); }); return typeof Dp == `function` ? Dp(() => { t.current = e; }) : Cp(() => { t.current = e; }), C.useMemo(() => ((...e) => t.current?.(...e)), []); }
Tp(Op, `useEffectEvent`);
var kp = Object.defineProperty, Ap = (e, t) => kp(e, `name`, { value: t, configurable: !0 }), jp = C.useInsertionEffect || Cp;
function Mp({ prop: e, defaultProp: t, onChange: n = Ap(() => { }, `onChange`), caller: r }) { let [i, a, o] = Np({ defaultProp: t, onChange: n }), s = e !== void 0; return [s ? e : i, C.useCallback(t => { if (s) {
        let n = Pp(t) ? t(e) : t;
        n !== e && o.current?.(n);
    }
    else
        a(t); }, [s, e, a, o])]; }
Ap(Mp, `useControllableState`);
function Np({ defaultProp: e, onChange: t }) { let [n, r] = C.useState(e), i = C.useRef(n), a = C.useRef(t); return jp(() => { a.current = t; }, [t]), C.useEffect(() => { i.current !== n && (a.current?.(n), i.current = n); }, [n, i]), [n, r, a]; }
Ap(Np, `useUncontrolledState`);
function Pp(e) { return typeof e == `function`; }
Ap(Pp, `isFunction`);
var Fp = Symbol(`RADIX:SYNC_STATE`);
function Ip(e, t, n, r) { let { prop: i, defaultProp: a, onChange: o, caller: s } = t, c = i !== void 0, l = Op(o), u = [{ ...n, state: a }]; r && u.push(r); let [d, f] = C.useReducer((t, n) => { if (n.type === Fp)
    return { ...t, state: n.state }; let r = e(t, n); return c && !Object.is(r.state, t.state) && l(r.state), r; }, ...u), p = d.state, m = C.useRef(p); C.useEffect(() => { m.current !== p && (m.current = p, c || l(p)); }, [p, m, c]); let h = C.useMemo(() => i === void 0 ? d : { ...d, state: i }, [d, i]); return C.useEffect(() => { c && !Object.is(i, d.state) && f({ type: Fp, state: i }); }, [i, d.state, c]), [h, f]; }
Ap(Ip, `useControllableStateReducer`);
var Lp = Object.defineProperty, Rp = (e, t) => Lp(e, `name`, { value: t, configurable: !0 });
function zp(e, t) { return C.useReducer((e, n) => t[e][n] ?? e, e); }
Rp(zp, `useStateMachine`);
var Bp = Rp(e => { let { present: t, children: n } = e, r = Vp(t), i = typeof n == `function` ? n({ present: r.isPresent }) : C.Children.only(n), a = Up(r.ref, Gp(i)); return typeof n == `function` || r.isPresent ? C.cloneElement(i, { ref: a }) : null; }, `Presence`);
function Vp(e) { let [t, n] = C.useState(), r = C.useRef(null), i = C.useRef(e), a = C.useRef(`none`), o = C.useRef(void 0), [s, c] = zp(e ? `mounted` : `unmounted`, { mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` }, unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` }, unmounted: { MOUNT: `mounted` } }); return C.useEffect(() => { s === `mounted` ? (a.current = o.current ?? Wp(r.current), o.current = void 0) : a.current = `none`; }, [s]), Cp(() => { let t = r.current, n = i.current; if (n !== e) {
    let r = a.current, s = Wp(t);
    e ? (o.current = s, c(`MOUNT`)) : s === `none` || t?.display === `none` ? c(`UNMOUNT`) : c(n && r !== s ? `ANIMATION_OUT` : `UNMOUNT`), i.current = e;
} }, [e, c]), Cp(() => { if (t) {
    let e, n = t.ownerDocument.defaultView ?? window, o = Rp(a => { let o = Wp(r.current).includes(CSS.escape(a.animationName)); if (a.target === t && o && (c(`ANIMATION_END`), !i.current)) {
        let r = t.style.animationFillMode;
        t.style.animationFillMode = `forwards`, e = n.setTimeout(() => { t.style.animationFillMode === `forwards` && (t.style.animationFillMode = r); });
    } }, `handleAnimationEnd`), s = Rp(e => { e.target === t && (a.current = Wp(r.current)); }, `handleAnimationStart`);
    return t.addEventListener(`animationstart`, s), t.addEventListener(`animationcancel`, o), t.addEventListener(`animationend`, o), () => { n.clearTimeout(e), t.removeEventListener(`animationstart`, s), t.removeEventListener(`animationcancel`, o), t.removeEventListener(`animationend`, o); };
} c(`ANIMATION_END`); }, [t, c]), { isPresent: [`mounted`, `unmountSuspended`].includes(s), ref: C.useCallback(e => { if (e) {
        let t = getComputedStyle(e);
        r.current = t, o.current = Wp(t);
    }
    else
        r.current = null; n(e); }, []) }; }
Rp(Vp, `usePresence`);
function Hp(e, t) { if (typeof e == `function`)
    return e(t); e != null && (e.current = t); }
Rp(Hp, `setRef`);
function Up(...e) { let t = C.useRef(e); return t.current = e, C.useCallback(e => { let n = t.current, r = !1, i = n.map(t => { let n = Hp(t, e); return !r && typeof n == `function` && (r = !0), n; }); if (r)
    return () => { for (let e = 0; e < i.length; e++) {
        let t = i[e];
        typeof t == `function` ? t() : Hp(n[e], null);
    } }; }, []); }
Rp(Up, `useStableComposedRefs`);
function Wp(e) { return e?.animationName || `none`; }
Rp(Wp, `getAnimationName`);
function Gp(e) { let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get, n = t && `isReactWarning` in t && t.isReactWarning; return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, `ref`)?.get, n = t && `isReactWarning` in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref); }
Rp(Gp, `getElementRef`);
var Kp = Object.defineProperty, qp = (e, t) => Kp(e, `name`, { value: t, configurable: !0 }), Jp = C.useId || (() => void 0), Yp = 0;
function Xp(e) { let [t, n] = C.useState(Jp()); return Cp(() => { e || n(e => e ?? String(Yp++)); }, [e]), e || (t ? `radix-${t}` : ``); }
qp(Xp, `useId`);
var Zp = Object.defineProperty, Qp = (e, t) => Zp(e, `name`, { value: t, configurable: !0 }), $p = C.createContext(void 0);
function em(e) { let t = C.useContext($p); return e || t || `ltr`; }
Qp(em, `useDirection`);
var tm = Object.defineProperty, nm = (e, t) => tm(e, `name`, { value: t, configurable: !0 });
function rm(e) { let t = C.useRef(e); return C.useEffect(() => { t.current = e; }), C.useMemo(() => ((...e) => t.current?.(...e)), []); }
nm(rm, `useCallbackRef`);
var im = Object.defineProperty, am = (e, t) => im(e, `name`, { value: t, configurable: !0 }), om = `dismissableLayer.update`, sm = `dismissableLayer.pointerDownOutside`, cm = `dismissableLayer.focusOutside`, lm, um = C.createContext({ layers: new Set, layersWithOutsidePointerEventsDisabled: new Set, branches: new Set, dismissableSurfaces: new Set }), dm = C.forwardRef(am(function (e, t) { let { disableOutsidePointerEvents: n = !1, deferPointerDownOutside: r = !1, onEscapeKeyDown: i, onPointerDownOutside: a, onFocusOutside: o, onInteractOutside: s, onDismiss: c, ...l } = e, u = C.useContext(um), [d, f] = C.useState(null), p = d?.ownerDocument ?? globalThis?.document, [, m] = C.useState({}), h = Ef(t, f), g = Array.from(u.layers), [_] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), v = _ ? g.indexOf(_) : -1, y = d ? g.indexOf(d) : -1, b = u.layersWithOutsidePointerEventsDisabled.size > 0, x = y >= v, S = C.useRef(!1), w = mm(e => { a?.(e), s?.(e), e.defaultPrevented || c?.(); }, { ownerDocument: p, deferPointerDownOutside: r, isDeferredPointerDownOutsideRef: S, dismissableSurfaces: u.dismissableSurfaces, shouldHandlePointerDownOutside: C.useCallback(e => { if (!(e instanceof Node))
        return !1; let t = [...u.branches].some(t => t.contains(e)); return x && !t; }, [u.branches, x]) }), T = hm(e => { if (r && S.current)
    return; let t = e.target; [...u.branches].some(e => e.contains(t)) || (o?.(e), s?.(e), e.defaultPrevented || c?.()); }, p), E = d ? y === g.length - 1 : !1, D = rm(e => { e.key === `Escape` && (i?.(e), !e.defaultPrevented && c && (e.preventDefault(), c())); }); return C.useEffect(() => { if (E)
    return p.addEventListener(`keydown`, D, { capture: !0 }), () => p.removeEventListener(`keydown`, D, { capture: !0 }); }, [p, E, D]), C.useEffect(() => { if (d)
    return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (lm = p.body.style.pointerEvents, p.body.style.pointerEvents = `none`), u.layersWithOutsidePointerEventsDisabled.add(d)), u.layers.add(d), gm(), () => { n && (u.layersWithOutsidePointerEventsDisabled.delete(d), u.layersWithOutsidePointerEventsDisabled.size === 0 && (p.body.style.pointerEvents = lm)); }; }, [d, p, n, u]), C.useEffect(() => () => { d && (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), gm()); }, [d, u]), C.useEffect(() => { let e = am(() => m({}), `handleUpdate`); return document.addEventListener(om, e), () => document.removeEventListener(om, e); }, []), (0, Q.jsx)(Kf.div, { ...l, ref: h, style: { pointerEvents: b ? x ? `auto` : `none` : void 0, ...e.style }, onFocusCapture: $(e.onFocusCapture, T.onFocusCapture), onBlurCapture: $(e.onBlurCapture, T.onBlurCapture), onPointerDownCapture: $(e.onPointerDownCapture, w.onPointerDownCapture) }); }, `DismissableLayer`));
function fm() { let e = C.useContext(um), [t, n] = C.useState(null); return C.useEffect(() => { if (t)
    return e.dismissableSurfaces.add(t), () => { e.dismissableSurfaces.delete(t); }; }, [t, e.dismissableSurfaces]), n; }
am(fm, `useDismissableLayerSurface`);
var pm = am(() => !0, `IS_TRUE`);
function mm(e, t) { let { ownerDocument: n = globalThis?.document, deferPointerDownOutside: r = !1, isDeferredPointerDownOutsideRef: i, dismissableSurfaces: a, shouldHandlePointerDownOutside: o = pm } = t, s = rm(e), c = C.useRef(!1), l = C.useRef(!1), u = C.useRef(new Map), d = C.useRef(() => { }); return C.useEffect(() => { function e() { l.current = !1, i.current = !1, u.current.clear(); } am(e, `resetOutsideInteraction`); function t() { return Array.from(u.current.values()).some(Boolean); } am(t, `isOutsideInteractionIntercepted`); function f(e) { if (!l.current)
    return; let t = e.target; t instanceof Node && [...a].some(e => e.contains(t)) || u.current.set(e.type, !0), e.type === `click` && window.setTimeout(() => { l.current && d.current(); }, 0); } am(f, `handleInteractionCapture`); function p(e) { l.current && u.current.set(e.type, !1); } am(p, `handleInteractionBubble`); let m = am(a => { if (a.target && !c.current) {
    let f = function () { n.removeEventListener(`click`, d.current); let r = t(); e(), r || _m(sm, s, p, { discrete: !0 }); };
    if (am(f, `handleAndDispatchPointerDownOutsideEvent`), !o(a.target)) {
        n.removeEventListener(`click`, d.current), e(), c.current = !1;
        return;
    }
    let p = { originalEvent: a };
    l.current = !0, i.current = r && a.button === 0, u.current.clear(), !r || a.button !== 0 ? f() : (n.removeEventListener(`click`, d.current), d.current = f, n.addEventListener(`click`, d.current, { once: !0 }));
}
else
    n.removeEventListener(`click`, d.current), e(); c.current = !1; }, `handlePointerDown`), h = [`pointerup`, `mousedown`, `mouseup`, `touchstart`, `touchend`, `click`]; for (let e of h)
    n.addEventListener(e, f, !0), n.addEventListener(e, p); let g = window.setTimeout(() => { n.addEventListener(`pointerdown`, m); }, 0); return () => { window.clearTimeout(g), n.removeEventListener(`pointerdown`, m), n.removeEventListener(`click`, d.current); for (let e of h)
    n.removeEventListener(e, f, !0), n.removeEventListener(e, p); }; }, [n, s, r, i, a, o]), { onPointerDownCapture: am(() => c.current = !0, `onPointerDownCapture`) }; }
am(mm, `usePointerDownOutside`);
function hm(e, t = globalThis?.document) { let n = rm(e), r = C.useRef(!1); return C.useEffect(() => { let e = am(e => { e.target && !r.current && _m(cm, n, { originalEvent: e }, { discrete: !1 }); }, `handleFocus`); return t.addEventListener(`focusin`, e), () => t.removeEventListener(`focusin`, e); }, [t, n]), { onFocusCapture: am(() => r.current = !0, `onFocusCapture`), onBlurCapture: am(() => r.current = !1, `onBlurCapture`) }; }
am(hm, `useFocusOutside`);
function gm() { let e = new CustomEvent(om); document.dispatchEvent(e); }
am(gm, `dispatchUpdate`);
function _m(e, t, n, { discrete: r }) { let i = n.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n }); t && i.addEventListener(e, t, { once: !0 }), r ? qf(i, a) : i.dispatchEvent(a); }
am(_m, `handleAndDispatchCustomEvent`);
var vm = Object.defineProperty, ym = (e, t) => vm(e, `name`, { value: t, configurable: !0 }), bm = `focusScope.autoFocusOnMount`, xm = `focusScope.autoFocusOnUnmount`, Sm = { bubbles: !1, cancelable: !0 }, Cm = C.forwardRef(ym(function (e, t) { let { loop: n = !1, trapped: r = !1, onMountAutoFocus: i, onUnmountAutoFocus: a, ...o } = e, [s, c] = C.useState(null), l = rm(i), u = rm(a), d = C.useRef(null), f = Ef(t, c), p = C.useRef({ paused: !1, pause() { this.paused = !0; }, resume() { this.paused = !1; } }).current; C.useEffect(() => { if (r) {
    let e = function (e) { if (p.paused || !s)
        return; let t = e.target; s.contains(t) ? d.current = t : Am(d.current, { select: !0 }); }, t = function (e) { if (p.paused || !s)
        return; let t = e.relatedTarget; t !== null && (s.contains(t) || Am(d.current, { select: !0 })); }, n = function (e) { if (document.activeElement === document.body)
        for (let t of e)
            t.removedNodes.length > 0 && Am(s); };
    ym(e, `handleFocusIn`), ym(t, `handleFocusOut`), ym(n, `handleMutations`), document.addEventListener(`focusin`, e), document.addEventListener(`focusout`, t);
    let r = new MutationObserver(n);
    return s && r.observe(s, { childList: !0, subtree: !0 }), () => { document.removeEventListener(`focusin`, e), document.removeEventListener(`focusout`, t), r.disconnect(); };
} }, [r, s, p.paused]), C.useEffect(() => { if (s) {
    jm.add(p);
    let e = document.activeElement;
    if (!s.contains(e)) {
        let t = new CustomEvent(bm, Sm);
        s.addEventListener(bm, l), s.dispatchEvent(t), t.defaultPrevented || (wm(Pm(Em(s)), { select: !0 }), document.activeElement === e && Am(s));
    }
    return () => { s.removeEventListener(bm, l), setTimeout(() => { let t = new CustomEvent(xm, Sm); s.addEventListener(xm, u), s.dispatchEvent(t), t.defaultPrevented || Am(e ?? document.body, { select: !0 }), s.removeEventListener(xm, u), jm.remove(p); }, 0); };
} }, [s, l, u, p]); let m = C.useCallback(e => { if (!n && !r || p.paused)
    return; let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey, i = document.activeElement; if (t && i) {
    let t = e.currentTarget, [r, a] = Tm(t);
    r && a ? !e.shiftKey && i === a ? (e.preventDefault(), n && Am(r, { select: !0 })) : e.shiftKey && i === r && (e.preventDefault(), n && Am(a, { select: !0 })) : i === t && e.preventDefault();
} }, [n, r, p.paused]); return (0, Q.jsx)(Kf.div, { tabIndex: -1, ...o, ref: f, onKeyDown: m }); }, `FocusScope`));
function wm(e, { select: t = !1 } = {}) { let n = document.activeElement; for (let r of e)
    if (Am(r, { select: t }), document.activeElement !== n)
        return; }
ym(wm, `focusFirst`);
function Tm(e) { let t = Em(e); return [Dm(t, e), Dm(t.reverse(), e)]; }
ym(Tm, `getTabbableEdges`);
function Em(e) { let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: ym(e => { let t = e.tagName === `INPUT` && e.type === `hidden`; return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }, `acceptNode`) }); for (; n.nextNode();)
    t.push(n.currentNode); return t; }
ym(Em, `getTabbableCandidates`);
function Dm(e, t) { let n = typeof t.checkVisibility == `function` && t.checkVisibility({ checkVisibilityCSS: !0 }); for (let r of e)
    if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : Om(r, { upTo: t })))
        return r; }
ym(Dm, `findVisible`);
function Om(e, { upTo: t }) { if (getComputedStyle(e).visibility === `hidden`)
    return !0; for (; e;) {
    if (t !== void 0 && e === t)
        return !1;
    if (getComputedStyle(e).display === `none`)
        return !0;
    e = e.parentElement;
} return !1; }
ym(Om, `isHidden`);
function km(e) { return e instanceof HTMLInputElement && `select` in e; }
ym(km, `isSelectableInput`);
function Am(e, { select: t = !1 } = {}) { if (e && e.focus) {
    let n = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== n && km(e) && t && e.select();
} }
ym(Am, `focus`);
var jm = Mm();
function Mm() { let e = []; return { add(t) { let n = e[0]; t !== n && n?.pause(), e = Nm(e, t), e.unshift(t); }, remove(t) { e = Nm(e, t), e[0]?.resume(); } }; }
ym(Mm, `createFocusScopesStack`);
function Nm(e, t) { let n = [...e], r = n.indexOf(t); return r !== -1 && n.splice(r, 1), n; }
ym(Nm, `arrayRemove`);
function Pm(e) { return e.filter(e => e.tagName !== `A`); }
ym(Pm, `removeLinks`);
var Fm = Object.defineProperty, Im = C.forwardRef(((e, t) => Fm(e, `name`, { value: t, configurable: !0 }))(function (e, t) { let { container: n, ...r } = e, [i, a] = C.useState(!1); Cp(() => a(!0), []); let o = n || i && globalThis?.document?.body; return o ? Se.createPortal((0, Q.jsx)(Kf.div, { ...r, ref: t }), o) : null; }, `Portal`)), Lm = Object.defineProperty, Rm = (e, t) => Lm(e, `name`, { value: t, configurable: !0 }), zm = 0, Bm = null;
function Vm(e) { return Hm(), e.children; }
Rm(Vm, `FocusGuards`);
function Hm() { C.useEffect(() => { Bm ||= { start: Um(), end: Um() }; let { start: e, end: t } = Bm; return document.body.firstElementChild !== e && document.body.insertAdjacentElement(`afterbegin`, e), document.body.lastElementChild !== t && document.body.insertAdjacentElement(`beforeend`, t), zm++, () => { zm === 1 && (Bm?.start.remove(), Bm?.end.remove(), Bm = null), zm = Math.max(0, zm - 1); }; }, []); }
Rm(Hm, `useFocusGuards`);
function Um() { let e = document.createElement(`span`); return e.setAttribute(`data-radix-focus-guard`, ``), e.tabIndex = 0, e.style.outline = `none`, e.style.opacity = `0`, e.style.position = `fixed`, e.style.pointerEvents = `none`, e; }
Rm(Um, `createFocusGuard`);
var Wm = function () { return Wm = Object.assign || function (e) { for (var t, n = 1, r = arguments.length; n < r; n++)
    for (var i in t = arguments[n], t)
        Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]); return e; }, Wm.apply(this, arguments); };
function Gm(e, t) { var n = {}; for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]); if (e != null && typeof Object.getOwnPropertySymbols == `function`)
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
        t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]); return n; }
function Km(e, t, n) { if (n || arguments.length === 2)
    for (var r = 0, i = t.length, a; r < i; r++)
        (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]); return e.concat(a || Array.prototype.slice.call(t)); }
var qm = `right-scroll-bar-position`, Jm = `width-before-scroll-bar`, Ym = `with-scroll-bars-hidden`, Xm = `--removed-body-scroll-bar-size`;
function Zm(e, t) { return typeof e == `function` ? e(t) : e && (e.current = t), e; }
function Qm(e, t) { var n = (0, C.useState)(function () { return { value: e, callback: t, facade: { get current() { return n.value; }, set current(e) { var t = n.value; t !== e && (n.value = e, n.callback(e, t)); } } }; })[0]; return n.callback = t, n.facade; }
var $m = typeof window < `u` ? C.useLayoutEffect : C.useEffect, eh = new WeakMap;
function th(e, t) { var n = Qm(t || null, function (t) { return e.forEach(function (e) { return Zm(e, t); }); }); return $m(function () { var t = eh.get(n); if (t) {
    var r = new Set(t), i = new Set(e), a = n.current;
    r.forEach(function (e) { i.has(e) || Zm(e, null); }), i.forEach(function (e) { r.has(e) || Zm(e, a); });
} eh.set(n, e); }, [e]), n; }
function nh(e) { return e; }
function rh(e, t) { t === void 0 && (t = nh); var n = [], r = !1; return { read: function () { if (r)
        throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`."); return n.length ? n[n.length - 1] : e; }, useMedium: function (e) { var i = t(e, r); return n.push(i), function () { n = n.filter(function (e) { return e !== i; }); }; }, assignSyncMedium: function (e) { for (r = !0; n.length;) {
        var t = n;
        n = [], t.forEach(e);
    } n = { push: function (t) { return e(t); }, filter: function () { return n; } }; }, assignMedium: function (e) { r = !0; var t = []; if (n.length) {
        var i = n;
        n = [], i.forEach(e), t = n;
    } var a = function () { var n = t; t = [], n.forEach(e); }, o = function () { return Promise.resolve().then(a); }; o(), n = { push: function (e) { t.push(e), o(); }, filter: function (e) { return t = t.filter(e), n; } }; } }; }
function ih(e) { e === void 0 && (e = {}); var t = rh(null); return t.options = Wm({ async: !0, ssr: !1 }, e), t; }
var ah = function (e) { var t = e.sideCar, n = Gm(e, [`sideCar`]); if (!t)
    throw Error("Sidecar: please provide `sideCar` property to import the right car"); var r = t.read(); if (!r)
    throw Error(`Sidecar medium not found`); return C.createElement(r, Wm({}, n)); };
ah.isSideCarExport = !0;
function oh(e, t) { return e.useMedium(t), ah; }
var sh = ih(), ch = function () { }, lh = C.forwardRef(function (e, t) { var n = C.useRef(null), r = C.useState({ onScrollCapture: ch, onWheelCapture: ch, onTouchMoveCapture: ch }), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, f = e.sideCar, p = e.noRelative, m = e.noIsolation, h = e.inert, g = e.allowPinchZoom, _ = e.as, v = _ === void 0 ? `div` : _, y = e.gapMode, b = Gm(e, [`forwardProps`, `children`, `className`, `removeScrollBar`, `enabled`, `shards`, `sideCar`, `noRelative`, `noIsolation`, `inert`, `allowPinchZoom`, `as`, `gapMode`]), x = f, S = th([n, t]), w = Wm(Wm({}, b), i); return C.createElement(C.Fragment, null, u && C.createElement(x, { sideCar: sh, removeScrollBar: l, shards: d, noRelative: p, noIsolation: m, inert: h, setCallbacks: a, allowPinchZoom: !!g, lockRef: n, gapMode: y }), o ? C.cloneElement(C.Children.only(s), Wm(Wm({}, w), { ref: S })) : C.createElement(v, Wm({}, w, { className: c, ref: S }), s)); });
lh.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }, lh.classNames = { fullWidth: Jm, zeroRight: qm };
var uh, dh = function () { if (uh)
    return uh; if (typeof __webpack_nonce__ < `u`)
    return __webpack_nonce__; };
function fh() { if (!document)
    return null; var e = document.createElement(`style`); e.type = `text/css`; var t = dh(); return t && e.setAttribute(`nonce`, t), e; }
function ph(e, t) { e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t)); }
function mh(e) { (document.head || document.getElementsByTagName(`head`)[0]).appendChild(e); }
var hh = function () { var e = 0, t = null; return { add: function (n) { e == 0 && (t = fh()) && (ph(t, n), mh(t)), e++; }, remove: function () { e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null); } }; }, gh = function () { var e = hh(); return function (t, n) { C.useEffect(function () { return e.add(t), function () { e.remove(); }; }, [t && n]); }; }, _h = function () { var e = gh(); return function (t) { var n = t.styles, r = t.dynamic; return e(n, r), null; }; }, vh = { left: 0, top: 0, right: 0, gap: 0 }, yh = function (e) { return parseInt(e || ``, 10) || 0; }, bh = function (e) { var t = window.getComputedStyle(document.body), n = t[e === `padding` ? `paddingLeft` : `marginLeft`], r = t[e === `padding` ? `paddingTop` : `marginTop`], i = t[e === `padding` ? `paddingRight` : `marginRight`]; return [yh(n), yh(r), yh(i)]; }, xh = function (e) { if (e === void 0 && (e = `margin`), typeof window > `u`)
    return vh; var t = bh(e), n = document.documentElement.clientWidth, r = window.innerWidth; return { left: t[0], top: t[1], right: t[2], gap: Math.max(0, r - n + t[2] - t[0]) }; }, Sh = _h(), Ch = `data-scroll-locked`, wh = function (e, t, n, r) {
    var i = e.left, a = e.top, o = e.right, s = e.gap;
    return n === void 0 && (n = `margin`), `
  .${Ym} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${Ch}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[t && `position: relative ${r};`, n === `margin` && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `, n === `padding` && `padding-right: ${s}px ${r};`].filter(Boolean).join(``)}
  }
  
  .${qm} {
    right: ${s}px ${r};
  }
  
  .${Jm} {
    margin-right: ${s}px ${r};
  }
  
  .${qm} .${qm} {
    right: 0 ${r};
  }
  
  .${Jm} .${Jm} {
    margin-right: 0 ${r};
  }
  
  body[${Ch}] {
    ${Xm}: ${s}px;
  }
`;
}, Th = function () { var e = parseInt(document.body.getAttribute(`data-scroll-locked`) || `0`, 10); return isFinite(e) ? e : 0; }, Eh = function () { C.useEffect(function () { return document.body.setAttribute(Ch, (Th() + 1).toString()), function () { var e = Th() - 1; e <= 0 ? document.body.removeAttribute(Ch) : document.body.setAttribute(Ch, e.toString()); }; }, []); }, Dh = function (e) { var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? `margin` : r; Eh(); var a = C.useMemo(function () { return xh(i); }, [i]); return C.createElement(Sh, { styles: wh(a, !t, i, n ? `` : `!important`) }); }, Oh = !1;
if (typeof window < `u`)
    try {
        var kh = Object.defineProperty({}, "passive", { get: function () { return Oh = !0, !0; } });
        window.addEventListener(`test`, kh, kh), window.removeEventListener(`test`, kh, kh);
    }
    catch {
        Oh = !1;
    }
var Ah = Oh ? { passive: !1 } : !1, jh = function (e) { return e.tagName === `TEXTAREA`; }, Mh = function (e, t) { if (!(e instanceof Element))
    return !1; var n = window.getComputedStyle(e); return n[t] !== `hidden` && !(n.overflowY === n.overflowX && !jh(e) && n[t] === `visible`); }, Nh = function (e) { return Mh(e, `overflowY`); }, Ph = function (e) { return Mh(e, `overflowX`); }, Fh = function (e, t) { var n = t.ownerDocument, r = t; do {
    if (typeof ShadowRoot < `u` && r instanceof ShadowRoot && (r = r.host), Rh(e, r)) {
        var i = zh(e, r);
        if (i[1] > i[2])
            return !0;
    }
    r = r.parentNode;
} while (r && r !== n.body); return !1; }, Ih = function (e) { return [e.scrollTop, e.scrollHeight, e.clientHeight]; }, Lh = function (e) { return [e.scrollLeft, e.scrollWidth, e.clientWidth]; }, Rh = function (e, t) { return e === `v` ? Nh(t) : Ph(t); }, zh = function (e, t) { return e === `v` ? Ih(t) : Lh(t); }, Bh = function (e, t) { return e === `h` && t === `rtl` ? -1 : 1; }, Vh = function (e, t, n, r, i) { var a = Bh(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0; do {
    if (!s)
        break;
    var p = zh(e, s), m = p[0], h = p[1] - p[2] - a * m;
    (m || h) && Rh(e, s) && (d += h, f += m);
    var g = s.parentNode;
    s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
} while (!c && s !== document.body || c && (t.contains(s) || t === s)); return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l; }, Hh = function (e) { return `changedTouches` in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]; }, Uh = function (e) { return [e.deltaX, e.deltaY]; }, Wh = function (e) { return e && `current` in e ? e.current : e; }, Gh = function (e, t) { return e[0] === t[0] && e[1] === t[1]; }, Kh = function (e) {
    return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, qh = 0, Jh = [];
function Yh(e) { var t = C.useRef([]), n = C.useRef([0, 0]), r = C.useRef(), i = C.useState(qh++)[0], a = C.useState(_h)[0], o = C.useRef(e); C.useEffect(function () { o.current = e; }, [e]), C.useEffect(function () { if (e.inert) {
    document.body.classList.add(`block-interactivity-${i}`);
    var t = Km([e.lockRef.current], (e.shards || []).map(Wh), !0).filter(Boolean);
    return t.forEach(function (e) { return e.classList.add(`allow-interactivity-${i}`); }), function () { document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function (e) { return e.classList.remove(`allow-interactivity-${i}`); }); };
} }, [e.inert, e.lockRef.current, e.shards]); var s = C.useCallback(function (e, t) { if (`touches` in e && e.touches.length === 2 || e.type === `wheel` && e.ctrlKey)
    return !o.current.allowPinchZoom; var i = Hh(e), a = n.current, s = `deltaX` in e ? e.deltaX : a[0] - i[0], c = `deltaY` in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? `h` : `v`; if (`touches` in e && d === `h` && u.type === `range`)
    return !1; var f = window.getSelection(), p = f && f.anchorNode; if (p && (p === u || p.contains(u)))
    return !1; var m = Fh(d, u); if (!m)
    return !0; if (m ? l = d : (l = d === `v` ? `h` : `v`, m = Fh(d, u)), !m)
    return !1; if (!r.current && `changedTouches` in e && (s || c) && (r.current = l), !l)
    return !0; var h = r.current || l; return Vh(h, t, e, h === `h` ? s : c, !0); }, []), c = C.useCallback(function (e) { var n = e; if (!(!Jh.length || Jh[Jh.length - 1] !== a)) {
    var r = `deltaY` in n ? Uh(n) : Hh(n), i = t.current.filter(function (e) { return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && Gh(e.delta, r); })[0];
    if (i && i.should) {
        n.cancelable && n.preventDefault();
        return;
    }
    if (!i) {
        var c = (o.current.shards || []).map(Wh).filter(Boolean).filter(function (e) { return e.contains(n.target); });
        (c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
    }
} }, []), l = C.useCallback(function (e, n, r, i) { var a = { name: e, delta: n, target: r, should: i, shadowParent: Xh(r) }; t.current.push(a), setTimeout(function () { t.current = t.current.filter(function (e) { return e !== a; }); }, 1); }, []), u = C.useCallback(function (e) { n.current = Hh(e), r.current = void 0; }, []), d = C.useCallback(function (t) { l(t.type, Uh(t), t.target, s(t, e.lockRef.current)); }, []), f = C.useCallback(function (t) { l(t.type, Hh(t), t.target, s(t, e.lockRef.current)); }, []); C.useEffect(function () { return Jh.push(a), e.setCallbacks({ onScrollCapture: d, onWheelCapture: d, onTouchMoveCapture: f }), document.addEventListener(`wheel`, c, Ah), document.addEventListener(`touchmove`, c, Ah), document.addEventListener(`touchstart`, u, Ah), function () { Jh = Jh.filter(function (e) { return e !== a; }), document.removeEventListener(`wheel`, c, Ah), document.removeEventListener(`touchmove`, c, Ah), document.removeEventListener(`touchstart`, u, Ah); }; }, []); var p = e.removeScrollBar, m = e.inert; return C.createElement(C.Fragment, null, m ? C.createElement(a, { styles: Kh(i) }) : null, p ? C.createElement(Dh, { noRelative: e.noRelative, gapMode: e.gapMode }) : null); }
function Xh(e) { for (var t = null; e !== null;)
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode; return t; }
var Zh = oh(sh, Yh), Qh = C.forwardRef(function (e, t) { return C.createElement(lh, Wm({}, e, { ref: t, sideCar: Zh })); });
Qh.classNames = lh.classNames;
var $h = function (e) { return typeof document > `u` ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body; }, eg = new WeakMap, tg = new WeakMap, ng = {}, rg = 0, ig = function (e) { return e && (e.host || ig(e.parentNode)); }, ag = function (e, t) { return t.map(function (t) { if (e.contains(t))
    return t; var n = ig(t); return n && e.contains(n) ? n : (console.error(`aria-hidden`, t, `in not contained inside`, e, `. Doing nothing`), null); }).filter(function (e) { return !!e; }); }, og = function (e, t, n, r) { var i = ag(t, Array.isArray(e) ? e : [e]); ng[n] || (ng[n] = new WeakMap); var a = ng[n], o = [], s = new Set, c = new Set(i), l = function (e) { !e || s.has(e) || (s.add(e), l(e.parentNode)); }; i.forEach(l); var u = function (e) { !e || c.has(e) || Array.prototype.forEach.call(e.children, function (e) { if (s.has(e))
    u(e);
else
    try {
        var t = e.getAttribute(r), i = t !== null && t !== `false`, c = (eg.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
        eg.set(e, c), a.set(e, l), o.push(e), c === 1 && i && tg.set(e, !0), l === 1 && e.setAttribute(n, `true`), i || e.setAttribute(r, `true`);
    }
    catch (t) {
        console.error(`aria-hidden: cannot operate on `, e, t);
    } }); }; return u(t), s.clear(), rg++, function () { o.forEach(function (e) { var t = eg.get(e) - 1, i = a.get(e) - 1; eg.set(e, t), a.set(e, i), t || (tg.has(e) || e.removeAttribute(r), tg.delete(e)), i || e.removeAttribute(n); }), rg--, rg || (eg = new WeakMap, eg = new WeakMap, tg = new WeakMap, ng = {}); }; }, sg = function (e, t, n) { n === void 0 && (n = `data-aria-hidden`); var r = Array.from(Array.isArray(e) ? e : [e]), i = t || $h(e); return i ? (r.push.apply(r, Array.from(i.querySelectorAll(`[aria-live], script`))), og(r, i, n, `aria-hidden`)) : function () { return null; }; }, cg = Object.defineProperty, lg = (e, t) => cg(e, `name`, { value: t, configurable: !0 });
function ug(e) { let [t, n] = C.useState(void 0); return Cp(() => { if (e) {
    n({ width: e.offsetWidth, height: e.offsetHeight });
    let t = new ResizeObserver(t => { if (!Array.isArray(t) || !t.length)
        return; let r = t[0], i, a; if (`borderBoxSize` in r) {
        let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
        i = t.inlineSize, a = t.blockSize;
    }
    else
        i = e.offsetWidth, a = e.offsetHeight; n({ width: i, height: a }); });
    return t.observe(e, { box: `border-box` }), () => t.unobserve(e);
} n(void 0); }, [e]), t; }
lg(ug, `useSize`);
var dg = [`top`, `right`, `bottom`, `left`], fg = Math.min, pg = Math.max, mg = Math.round, hg = Math.floor, gg = e => ({ x: e, y: e }), _g = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
function vg(e, t, n) { return pg(e, fg(t, n)); }
function yg(e, t) { return typeof e == `function` ? e(t) : e; }
function bg(e) { return e.split(`-`)[0]; }
function xg(e) { return e.split(`-`)[1]; }
function Sg(e) { return e === `x` ? `y` : `x`; }
function Cg(e) { return e === `y` ? `height` : `width`; }
function wg(e) { let t = e[0]; return t === `t` || t === `b` ? `y` : `x`; }
function Tg(e) { return Sg(wg(e)); }
function Eg(e, t, n) { n === void 0 && (n = !1); let r = xg(e), i = Tg(e), a = Cg(i), o = i === `x` ? r === (n ? `end` : `start`) ? `right` : `left` : r === `start` ? `bottom` : `top`; return t.reference[a] > t.floating[a] && (o = Fg(o)), [o, Fg(o)]; }
function Dg(e) { let t = Fg(e); return [Og(e), t, Og(t)]; }
function Og(e) { return e.includes(`start`) ? e.replace(`start`, `end`) : e.replace(`end`, `start`); }
var kg = [`left`, `right`], Ag = [`right`, `left`], jg = [`top`, `bottom`], Mg = [`bottom`, `top`];
function Ng(e, t, n) { switch (e) {
    case `top`:
    case `bottom`: return n ? t ? Ag : kg : t ? kg : Ag;
    case `left`:
    case `right`: return t ? jg : Mg;
    default: return [];
} }
function Pg(e, t, n, r) { let i = xg(e), a = Ng(bg(e), n === `start`, r); return i && (a = a.map(e => e + `-` + i), t && (a = a.concat(a.map(Og)))), a; }
function Fg(e) { let t = bg(e); return _g[t] + e.slice(t.length); }
function Ig(e) { return { top: e.top ?? 0, right: e.right ?? 0, bottom: e.bottom ?? 0, left: e.left ?? 0 }; }
function Lg(e) { return typeof e == `number` ? { top: e, right: e, bottom: e, left: e } : Ig(e); }
function Rg(e) { let { x: t, y: n, width: r, height: i } = e; return { width: r, height: i, top: n, left: t, right: t + r, bottom: n + i, x: t, y: n }; }
function zg(e, t, n) { let { reference: r, floating: i } = e, a = wg(t), o = Tg(t), s = Cg(o), c = bg(t), l = a === `y`, u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p; switch (c) {
    case `top`:
        p = { x: u, y: r.y - i.height };
        break;
    case `bottom`:
        p = { x: u, y: r.y + r.height };
        break;
    case `right`:
        p = { x: r.x + r.width, y: d };
        break;
    case `left`:
        p = { x: r.x - i.width, y: d };
        break;
    default: p = { x: r.x, y: r.y };
} let m = xg(t); return m && (p[o] += f * (m === `end` ? 1 : -1) * (n && l ? -1 : 1)), p; }
async function Bg(e, t) { t === void 0 && (t = {}); let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = `clippingAncestors`, rootBoundary: l = `viewport`, elementContext: u = `floating`, altBoundary: d = !1, padding: f = 0 } = yg(t, e), p = Lg(f), m = o[d ? u === `floating` ? `reference` : `floating` : u], h = Rg(await i.getClippingRect({ element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)), boundary: c, rootBoundary: l, strategy: s })), g = u === `floating` ? { x: n, y: r, width: a.floating.width, height: a.floating.height } : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || { x: 1, y: 1 }, y = Rg(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: o, rect: g, offsetParent: _, strategy: s }) : g); return { top: (h.top - y.top + p.top) / v.y, bottom: (y.bottom - h.bottom + p.bottom) / v.y, left: (h.left - y.left + p.left) / v.x, right: (y.right - h.right + p.right) / v.x }; }
var Vg = 50, Hg = async (e, t, n) => { let { placement: r = `bottom`, strategy: i = `absolute`, middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : { ...o, detectOverflow: Bg }, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({ reference: e, floating: t, strategy: i }), { x: u, y: d } = zg(l, r, c), f = r, p = 0, m = {}; for (let n = 0; n < a.length; n++) {
    let h = a[n];
    if (!h)
        continue;
    let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({ x: u, y: d, initialPlacement: r, placement: f, strategy: i, middlewareData: m, rects: l, platform: s, elements: { reference: e, floating: t } });
    u = v ?? u, d = y ?? d, m[g] = { ...m[g], ...b }, x && p < Vg && (p++, typeof x == `object` && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({ reference: e, floating: t, strategy: i }) : x.rects), { x: u, y: d } = zg(l, f, c)), n = -1);
} return { x: u, y: d, placement: f, strategy: i, middlewareData: m }; }, Ug = e => ({ name: `arrow`, options: e, async fn(t) { let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = yg(e, t) || {}; if (l == null)
        return {}; let d = Lg(u), f = { x: n, y: r }, p = Tg(i), m = Cg(p), h = await o.getDimensions(l), g = p === `y`, _ = g ? `top` : `left`, v = g ? `bottom` : `right`, y = g ? `clientHeight` : `clientWidth`, b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0; (!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]); let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = fg(d[_], T), D = fg(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = vg(E, k, O), ee = !c.arrow && xg(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, j = ee ? k < E ? k - E : k - O : 0; return { [p]: f[p] + j, data: { [p]: A, centerOffset: k - A - j, ...ee && { alignmentOffset: j } }, reset: ee }; } }), Wg = function (e) { return e === void 0 && (e = {}), { name: `flip`, options: e, async fn(t) { var n; let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = `bestFit`, fallbackAxisSideDirection: p = `none`, flipAlignment: m = !0, ...h } = yg(e, t); if ((n = i.arrow) != null && n.alignmentOffset)
        return {}; let g = bg(r), _ = wg(o), v = bg(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Fg(o)] : Dg(o)), x = p !== `none`; !d && x && b.push(...Pg(o, m, p, y)); let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || []; if (l && w.push(C[g]), u) {
        let e = Eg(r, a, y);
        w.push(C[e[0]], C[e[1]]);
    } if (T = [...T, { placement: r, overflows: w }], !w.every(e => e <= 0)) {
        let e = (i.flip?.index || 0) + 1, t = S[e];
        if (t && (u !== `alignment` || _ === wg(t) || T.every(e => wg(e.placement) !== _ || e.overflows[0] > 0)))
            return { data: { index: e, overflows: T }, reset: { placement: t } };
        let n = T.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
        if (!n)
            switch (f) {
                case `bestFit`: {
                    let e = T.filter(e => { if (x) {
                        let t = wg(e.placement);
                        return t === _ || t === `y`;
                    } return !0; }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
                    e && (n = e);
                    break;
                }
                case `initialPlacement`: n = o;
            }
        if (r !== n)
            return { reset: { placement: n } };
    } return {}; } }; };
function Gg(e, t) { return { top: e.top - t.height, right: e.right - t.width, bottom: e.bottom - t.height, left: e.left - t.width }; }
function Kg(e) { return dg.some(t => e[t] >= 0); }
var qg = function (e) { return e === void 0 && (e = {}), { name: `hide`, options: e, async fn(t) { let { rects: n, platform: r } = t, { strategy: i = `referenceHidden`, ...a } = yg(e, t); switch (i) {
        case `referenceHidden`: {
            let e = Gg(await r.detectOverflow(t, { ...a, elementContext: `reference` }), n.reference);
            return { data: { referenceHiddenOffsets: e, referenceHidden: Kg(e) } };
        }
        case `escaped`: {
            let e = Gg(await r.detectOverflow(t, { ...a, altBoundary: !0 }), n.floating);
            return { data: { escapedOffsets: e, escaped: Kg(e) } };
        }
        default: return {};
    } } }; }, Jg = new Set([`left`, `top`]);
async function Yg(e, t) { let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = bg(n), s = xg(n), c = wg(n) === `y`, l = Jg.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = yg(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == `number` ? { mainAxis: d, crossAxis: 0, alignmentAxis: null } : { mainAxis: d.mainAxis || 0, crossAxis: d.crossAxis || 0, alignmentAxis: d.alignmentAxis }; return s && typeof m == `number` && (p = s === `end` ? m * -1 : m), c ? { x: p * u, y: f * l } : { x: f * l, y: p * u }; }
var Xg = function (e) { return e === void 0 && (e = 0), { name: `offset`, options: e, async fn(t) { var n; let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Yg(t, e); return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : { x: r + s.x, y: i + s.y, data: { ...s, placement: a } }; } }; }, Zg = function (e) { return e === void 0 && (e = {}), { name: `shift`, options: e, async fn(t) { let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: e => { let { x: t, y: n } = e; return { x: t, y: n }; } }, ...l } = yg(e, t), u = { x: n, y: r }, d = await a.detectOverflow(t, l), f = wg(i), p = Sg(f), m = u[p], h = u[f], g = (e, t) => vg(t + d[e === `y` ? `top` : `left`], t, t - d[e === `y` ? `bottom` : `right`]); o && (m = g(p, m)), s && (h = g(f, h)); let _ = c.fn({ ...t, [p]: m, [f]: h }); return { ..._, data: { x: _.x - n, y: _.y - r, enabled: { [p]: o, [f]: s } } }; } }; }, Qg = function (e) { return e === void 0 && (e = {}), { options: e, fn(t) { let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = yg(e, t), u = { x: n, y: r }, d = wg(i), f = Sg(d), p = u[f], m = u[d], h = yg(s, t), g = typeof h == `number` ? { mainAxis: h, crossAxis: 0 } : { mainAxis: h.mainAxis ?? 0, crossAxis: h.crossAxis ?? 0 }; if (c) {
        let e = f === `y` ? `height` : `width`, t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
        p < t ? p = t : p > n && (p = n);
    } if (l) {
        let e = f === `y` ? `width` : `height`, t = Jg.has(bg(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
        m < n ? m = n : m > r && (m = r);
    } return { [f]: p, [d]: m }; } }; }, $g = function (e) { return e === void 0 && (e = {}), { name: `size`, options: e, async fn(t) { let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => { }, ...s } = yg(e, t), c = await i.detectOverflow(t, s), l = bg(n), u = xg(n), d = wg(n) === `y`, { width: f, height: p } = r.floating, m, h; l === `top` || l === `bottom` ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? `start` : `end`) ? `left` : `right`) : (h = l, m = u === `end` ? `top` : `bottom`); let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = fg(p - c[m], g), y = fg(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y; b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * pg(c.left, c.right) : S = p - 2 * pg(c.top, c.bottom)), await o({ ...t, availableWidth: C, availableHeight: S }); let w = await i.getDimensions(a.floating); return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {}; } }; };
function e_() { return typeof window < `u`; }
function t_(e) { return i_(e) ? (e.nodeName || ``).toLowerCase() : `#document`; }
function n_(e) { var t; return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window; }
function r_(e) { return ((i_(e) ? e.ownerDocument : e.document) || window.document)?.documentElement; }
function i_(e) { return e_() ? e instanceof Node || e instanceof n_(e).Node : !1; }
function a_(e) { return e_() ? e instanceof Element || e instanceof n_(e).Element : !1; }
function o_(e) { return e_() ? e instanceof HTMLElement || e instanceof n_(e).HTMLElement : !1; }
function s_(e) { return !e_() || typeof ShadowRoot > `u` ? !1 : e instanceof ShadowRoot || e instanceof n_(e).ShadowRoot; }
function c_(e) { let { overflow: t, overflowX: n, overflowY: r, display: i } = y_(e); return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== `inline` && i !== `contents`; }
function l_(e) { return /^(table|td|th)$/.test(t_(e)); }
function u_(e) { try {
    if (e.matches(`:popover-open`))
        return !0;
}
catch { } try {
    return e.matches(`:modal`);
}
catch {
    return !1;
} }
var d_ = /transform|translate|scale|rotate|perspective|filter/, f_ = /paint|layout|strict|content/, p_ = e => !!e && e !== `none`, m_;
function h_(e) { let t = a_(e) ? y_(e) : e; return p_(t.transform) || p_(t.translate) || p_(t.scale) || p_(t.rotate) || p_(t.perspective) || !__() && (p_(t.backdropFilter) || p_(t.filter)) || d_.test(t.willChange || ``) || f_.test(t.contain || ``); }
function g_(e) { let t = x_(e); for (; o_(t) && !v_(t);) {
    if (h_(t))
        return t;
    if (u_(t))
        return null;
    t = x_(t);
} return null; }
function __() { return m_ ??= typeof CSS < `u` && CSS.supports && CSS.supports(`-webkit-backdrop-filter`, `none`), m_; }
function v_(e) { return /^(html|body|#document)$/.test(t_(e)); }
function y_(e) { return n_(e).getComputedStyle(e); }
function b_(e) { return a_(e) ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop } : { scrollLeft: e.scrollX, scrollTop: e.scrollY }; }
function x_(e) { if (t_(e) === `html`)
    return e; let t = e.assignedSlot || e.parentNode || s_(e) && e.host || r_(e); return s_(t) ? t.host : t; }
function S_(e) { let t = x_(e); return v_(t) ? (e.ownerDocument || e).body : o_(t) && c_(t) ? t : S_(t); }
function C_(e, t, n) { t === void 0 && (t = []), n === void 0 && (n = !0); let r = S_(e), i = r === e.ownerDocument?.body, a = n_(r); if (i) {
    let e = w_(a);
    return t.concat(a, a.visualViewport || [], c_(r) ? r : [], e && n ? C_(e) : []);
} return t.concat(r, C_(r, [], n)); }
function w_(e) { return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null; }
function T_(e) { let t = y_(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = o_(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = mg(n) !== a || mg(r) !== o; return s && (n = a, r = o), { width: n, height: r, $: s }; }
function E_(e) { return a_(e) ? e : e.contextElement; }
function D_(e) { let t = E_(e); if (!o_(t))
    return gg(1); let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = T_(t), o = (a ? mg(n.width) : n.width) / r, s = (a ? mg(n.height) : n.height) / i; return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), { x: o, y: s }; }
var O_ = gg(0);
function k_(e) { let t = n_(e); return !__() || !t.visualViewport ? O_ : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }; }
function A_(e, t, n) { return t === void 0 && (t = !1), !!n && t && n === n_(e); }
function j_(e, t, n, r) { t === void 0 && (t = !1), n === void 0 && (n = !1); let i = e.getBoundingClientRect(), a = E_(e), o = gg(1); t && (r ? a_(r) && (o = D_(r)) : o = D_(e)); let s = A_(a, n, r) ? k_(a) : gg(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y; if (a && r) {
    let e = n_(a), t = a_(r) ? n_(r) : r, n = e, i = w_(n);
    for (; i && t !== n;) {
        let e = D_(i), t = i.getBoundingClientRect(), r = y_(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
        c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = n_(i), i = w_(n);
    }
} return Rg({ width: u, height: d, x: c, y: l }); }
function M_(e, t) { let n = b_(e).scrollLeft; return t ? t.left + n : j_(r_(e)).left + n; }
function N_(e, t) { let n = e.getBoundingClientRect(); return { x: n.left + t.scrollLeft - M_(e, n), y: n.top + t.scrollTop }; }
function P_(e) { let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === `fixed`, o = r_(r), s = t ? u_(t.floating) : !1; if (r === o || s && a)
    return n; let c = { scrollLeft: 0, scrollTop: 0 }, l = gg(1), u = gg(0), d = o_(r); if ((d || !a) && ((t_(r) !== `body` || c_(o)) && (c = b_(r)), d)) {
    let e = j_(r);
    l = D_(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
} let f = o && !d && !a ? N_(o, c) : gg(0); return { width: n.width * l.x, height: n.height * l.y, x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x, y: n.y * l.y - c.scrollTop * l.y + u.y + f.y }; }
function F_(e) { return e.getClientRects ? Array.from(e.getClientRects()) : []; }
function I_(e) { let t = b_(e), n = e.ownerDocument.body, r = pg(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = pg(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + M_(e), o = -t.scrollTop; return y_(n).direction === `rtl` && (a += pg(e.clientWidth, n.clientWidth) - r), { width: r, height: i, x: a, y: o }; }
var L_ = 25;
function R_(e, t, n) { n === void 0 && (n = `viewport`); let r = n === `layoutViewport`, i = n_(e), a = r_(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0; if (o) {
    let e = !__() || t === `fixed`;
    r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
} if (M_(a) <= 0) {
    let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === `CSS1Compat` && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === `stable both-edges` ? i / 2 : i;
    o <= L_ && (s -= o);
} return { width: s, height: c, x: l, y: u }; }
function z_(e, t) { let n = j_(e, !0, t === `fixed`), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = D_(e); return { width: e.clientWidth * a.x, height: e.clientHeight * a.y, x: i * a.x, y: r * a.y }; }
function B_(e, t, n) { let r; if (t === `viewport` || t === `layoutViewport`)
    r = R_(e, n, t);
else if (t === `document`)
    r = I_(r_(e));
else if (a_(t))
    r = z_(t, n);
else {
    let n = k_(e);
    r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
} return Rg(r); }
function V_(e, t) { let n = t.get(e); if (n)
    return n; let r = C_(e, [], !1).filter(e => a_(e) && t_(e) !== `body`), i = null, a = y_(e).position === `fixed`, o = a ? x_(e) : e; for (; a_(o) && !v_(o);) {
    let e = y_(o), t = h_(o), n = i ? i.position : a ? `fixed` : ``;
    !t && (n === `fixed` || n === `absolute` && e.position === `static`) ? r = r.filter(e => e !== o) : i = e, o = x_(o);
} return t.set(e, r), r; }
function H_(e) { let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === `clippingAncestors` ? u_(t) ? [] : V_(t, this._c) : [].concat(n), r], o = B_(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left; for (let e = 1; e < a.length; e++) {
    let n = B_(t, a[e], i);
    s = pg(n.top, s), c = fg(n.right, c), l = fg(n.bottom, l), u = pg(n.left, u);
} return { width: c - u, height: l - s, x: u, y: s }; }
function U_(e) { let { width: t, height: n } = T_(e); return { width: t, height: n }; }
function W_(e, t, n) { let r = o_(t), i = r_(t), a = n === `fixed`, o = j_(e, !0, a, t), s = { scrollLeft: 0, scrollTop: 0 }, c = gg(0); if ((r || !a) && ((t_(t) !== `body` || c_(i)) && (s = b_(t)), r)) {
    let e = j_(t, !0, a, t);
    c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
} !r && i && (c.x = M_(i)); let l = i && !r && !a ? N_(i, s) : gg(0); return { x: o.left + s.scrollLeft - c.x - l.x, y: o.top + s.scrollTop - c.y - l.y, width: o.width, height: o.height }; }
function G_(e) { return y_(e).position === `static`; }
function K_(e, t) { if (!o_(e) || y_(e).position === `fixed`)
    return null; if (t)
    return t(e); let n = e.offsetParent; return r_(e) === n && (n = n.ownerDocument.body), n; }
function q_(e, t) { let n = n_(e); if (u_(e))
    return n; if (!o_(e)) {
    let t = x_(e);
    for (; t && !v_(t);) {
        if (a_(t) && !G_(t))
            return t;
        t = x_(t);
    }
    return n;
} let r = K_(e, t); for (; r && l_(r) && G_(r);)
    r = K_(r, t); return r && v_(r) && G_(r) && !h_(r) ? n : r || g_(e) || n; }
var J_ = async function (e) { let t = this.getOffsetParent || q_, n = this.getDimensions, r = await n(e.floating); return { reference: W_(e.reference, await t(e.floating), e.strategy), floating: { x: 0, y: 0, width: r.width, height: r.height } }; };
function Y_(e) { return y_(e).direction === `rtl`; }
var X_ = { convertOffsetParentRelativeRectToViewportRelativeRect: P_, getDocumentElement: r_, getClippingRect: H_, getOffsetParent: q_, getElementRects: J_, getClientRects: F_, getDimensions: U_, getScale: D_, isElement: a_, isRTL: Y_ };
function Z_(e, t) { return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height; }
function Q_(e, t, n) { let r = null, i, a = r_(e); function o() { var e; clearTimeout(i), (e = r) == null || e.disconnect(), r = null; } function s(n, c) { n === void 0 && (n = !1), c === void 0 && (c = 1), o(); let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l; if (n || t(), !f || !p)
    return; let m = hg(d), h = hg(a.clientWidth - (u + f)), g = hg(a.clientHeight - (d + p)), _ = hg(u), v = { rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`, threshold: pg(0, fg(1, c)) || 1 }, y = !0; function b(t) { let n = t[0].intersectionRatio; if (!Z_(l, e.getBoundingClientRect()))
    return s(); if (n !== c) {
    if (!y)
        return s();
    n ? s(!1, n) : i = setTimeout(() => { s(!1, 1e-7); }, 1e3);
} y = !1; } try {
    r = new IntersectionObserver(b, { ...v, root: a.ownerDocument });
}
catch {
    r = new IntersectionObserver(b, v);
} r.observe(e); } let c = n_(e), l = () => s(n); return c.addEventListener(`resize`, l), s(!0), () => { c.removeEventListener(`resize`, l), o(); }; }
function $_(e, t, n, r) { r === void 0 && (r = {}); let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == `function`, layoutShift: s = typeof IntersectionObserver == `function`, animationFrame: c = !1 } = r, l = E_(e), u = i || a ? [...l ? C_(l) : [], ...t ? C_(t) : []] : []; u.forEach(e => { i && e.addEventListener(`scroll`, n), a && e.addEventListener(`resize`, n); }); let d = l && s ? Q_(l, n, a) : null, f = -1, p = null; o && (p = new ResizeObserver(e => { let [r] = e; r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => { var e; (e = p) == null || e.observe(t); })), n(); }), l && !c && p.observe(l), t && p.observe(t)); let m, h = c ? j_(e) : null; c && g(); function g() { let t = j_(e); h && !Z_(h, t) && n(), h = t, m = requestAnimationFrame(g); } return n(), () => { var e; u.forEach(e => { i && e.removeEventListener(`scroll`, n), a && e.removeEventListener(`resize`, n); }), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m); }; }
var ev = Xg, tv = Zg, nv = Wg, rv = $g, iv = qg, av = Ug, ov = Qg, sv = (e, t, n) => { let r = new Map, i = n ?? {}, a = { ...X_, ...i.platform, _c: r }; return Hg(e, t, { ...i, platform: a }); }, cv = typeof document < `u` ? C.useLayoutEffect : function () { };
function lv(e, t) { if (e === t)
    return !0; if (typeof e != typeof t)
    return !1; if (typeof e == `function` && e.toString() === t.toString())
    return !0; let n, r, i; if (e && t && typeof e == `object`) {
    if (Array.isArray(e)) {
        if (n = e.length, n !== t.length)
            return !1;
        for (r = n; r-- !== 0;)
            if (!lv(e[r], t[r]))
                return !1;
        return !0;
    }
    if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length)
        return !1;
    for (r = n; r-- !== 0;)
        if (!{}.hasOwnProperty.call(t, i[r]))
            return !1;
    for (r = n; r-- !== 0;) {
        let n = i[r];
        if (!(n === `_owner` && e.$$typeof) && !lv(e[n], t[n]))
            return !1;
    }
    return !0;
} return e !== e && t !== t; }
function uv(e) { return typeof window > `u` ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1; }
function dv(e, t) { let n = uv(e); return Math.round(t * n) / n; }
function fv(e) { let t = C.useRef(e); return cv(() => { t.current = e; }), t; }
function pv(e) { e === void 0 && (e = {}); let { placement: t = `bottom`, strategy: n = `absolute`, middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = C.useState({ x: 0, y: 0, strategy: n, placement: t, middlewareData: {}, isPositioned: !1 }), [f, p] = C.useState(r); lv(f, r) || p(r); let [m, h] = C.useState(null), [g, _] = C.useState(null), v = C.useCallback(e => { e !== S.current && (S.current = e, h(e)); }, []), y = C.useCallback(e => { e !== w.current && (w.current = e, _(e)); }, []), b = a || m, x = o || g, S = C.useRef(null), w = C.useRef(null), T = C.useRef(u), E = c != null, D = fv(c), O = fv(i), k = fv(l), A = C.useCallback(() => { if (!S.current || !w.current)
    return; let e = { placement: t, strategy: n, middleware: f }; O.current && (e.platform = O.current), sv(S.current, w.current, e).then(e => { let t = { ...e, isPositioned: k.current !== !1 }; ee.current && !lv(T.current, t) && (T.current = t, Se.flushSync(() => { d(t); })); }); }, [f, t, n, O, k]); cv(() => { l === !1 && T.current.isPositioned && (T.current.isPositioned = !1, d(e => ({ ...e, isPositioned: !1 }))); }, [l]); let ee = C.useRef(!1); cv(() => (ee.current = !0, () => { ee.current = !1; }), []), cv(() => { if (b && (S.current = b), x && (w.current = x), b && x) {
    if (D.current)
        return D.current(b, x, A);
    A();
} }, [b, x, A, D, E]); let j = C.useMemo(() => ({ reference: S, floating: w, setReference: v, setFloating: y }), [v, y]), te = C.useMemo(() => ({ reference: b, floating: x }), [b, x]), ne = C.useMemo(() => { let e = { position: n, left: 0, top: 0 }; if (!te.floating)
    return e; let t = dv(te.floating, u.x), r = dv(te.floating, u.y); return s ? { ...e, transform: `translate(` + t + `px, ` + r + `px)`, ...uv(te.floating) >= 1.5 && { willChange: `transform` } } : { position: n, left: t, top: r }; }, [n, s, te.floating, u.x, u.y]); return C.useMemo(() => ({ ...u, update: A, refs: j, elements: te, floatingStyles: ne }), [u, A, j, te, ne]); }
var mv = e => { function t(e) { return {}.hasOwnProperty.call(e, `current`); } return { name: `arrow`, options: e, fn(n) { let { element: r, padding: i } = typeof e == `function` ? e(n) : e; return r && t(r) ? r.current == null ? {} : av({ element: r.current, padding: i }).fn(n) : r ? av({ element: r, padding: i }).fn(n) : {}; } }; }, hv = (e, t) => { let n = ev(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, gv = (e, t) => { let n = tv(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, _v = (e, t) => ({ fn: ov(e).fn, options: [e, t] }), vv = (e, t) => { let n = nv(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, yv = (e, t) => { let n = rv(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, bv = (e, t) => { let n = iv(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, xv = (e, t) => { let n = mv(e); return { name: n.name, fn: n.fn, options: [e, t] }; }, Sv = Object.defineProperty, Cv = C.forwardRef(((e, t) => Sv(e, `name`, { value: t, configurable: !0 }))(function (e, t) { let { children: n, width: r = 10, height: i = 5, ...a } = e; return (0, Q.jsx)(Kf.svg, { ...a, ref: t, width: r, height: i, viewBox: `0 0 30 10`, preserveAspectRatio: `none`, children: e.asChild ? n : (0, Q.jsx)(`polygon`, { points: `0,0 30,0 15,10` }) }); }, `Arrow`)), wv = Object.defineProperty, Tv = (e, t) => wv(e, `name`, { value: t, configurable: !0 }), Ev = `Popper`, [Dv, Ov] = tp(Ev), [kv, Av] = Dv(Ev), jv = Tv(e => { let { __scopePopper: t, children: n } = e, [r, i] = C.useState(null), [a, o] = C.useState(void 0); return (0, Q.jsx)(kv, { scope: t, anchor: r, onAnchorChange: i, placementState: a, setPlacementState: o, children: n }); }, `Popper`), Mv = `PopperAnchor`, Nv = C.forwardRef(Tv(function (e, t) { let { __scopePopper: n, virtualRef: r, ...i } = e, a = Av(Mv, n), o = C.useRef(null), s = a.onAnchorChange, c = Ef(t, C.useCallback(e => { o.current = e, e && s(e); }, [s])), l = C.useRef(null); C.useEffect(() => { if (!r)
    return; let e = l.current; l.current = r.current, e !== l.current && s(l.current); }); let u = a.placementState && Uv(a.placementState), d = u?.[0], f = u?.[1]; return r ? null : (0, Q.jsx)(Kf.div, { "data-radix-popper-side": d, "data-radix-popper-align": f, ...i, ref: c }); }, `PopperAnchor`)), Pv = `PopperContent`, [Fv, Iv] = Dv(Pv), Lv = C.forwardRef(Tv(function (e, t) { let { __scopePopper: n, side: r = `bottom`, sideOffset: i = 0, align: a = `center`, alignOffset: o = 0, arrowPadding: s = 0, avoidCollisions: c = !0, collisionBoundary: l = [], collisionPadding: u = 0, sticky: d = `partial`, hideWhenDetached: f = !1, updatePositionStrategy: p = `optimized`, onPlaced: m, ...h } = e, g = Av(Pv, n), [_, v] = C.useState(null), y = Ef(t, v), [b, x] = C.useState(null), S = ug(b), w = S?.width ?? 0, T = S?.height ?? 0, E = r + (a === `center` ? `` : `-` + a), D = typeof u == `number` ? u : { top: 0, right: 0, bottom: 0, left: 0, ...u }, O = Array.isArray(l) ? l : [l], k = O.length > 0, A = { padding: D, boundary: O.filter(Vv), altBoundary: k }, { refs: ee, floatingStyles: j, placement: te, isPositioned: ne, middlewareData: M } = pv({ strategy: `fixed`, placement: E, whileElementsMounted: Tv((...e) => $_(...e, { animationFrame: p === `always` }), `whileElementsMounted`), elements: { reference: g.anchor }, middleware: [hv({ mainAxis: i + T, alignmentAxis: o }), c && gv({ mainAxis: !0, crossAxis: !1, limiter: d === `partial` ? _v() : void 0, ...A }), c && vv({ ...A }), yv({ ...A, apply: Tv(({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => { let { width: i, height: a } = t.reference, o = e.floating.style; o.setProperty(`--radix-popper-available-width`, `${n}px`), o.setProperty(`--radix-popper-available-height`, `${r}px`), o.setProperty(`--radix-popper-anchor-width`, `${i}px`), o.setProperty(`--radix-popper-anchor-height`, `${a}px`); }, `apply`) }), b && xv({ element: b, padding: s }), Hv({ arrowWidth: w, arrowHeight: T }), f && bv({ strategy: `referenceHidden`, ...A, boundary: k ? A.boundary : void 0 })] }), N = g.setPlacementState; Cp(() => (N(te), () => { N(void 0); }), [te, N]); let [P, re] = Uv(te), ie = rm(m); Cp(() => { ne && ie?.(); }, [ne, ie]); let ae = M.arrow?.x, F = M.arrow?.y, I = M.arrow?.centerOffset !== 0, [L, oe] = C.useState(); return Cp(() => { _ && oe(window.getComputedStyle(_).zIndex); }, [_]), (0, Q.jsx)(`div`, { ref: ee.setFloating, "data-radix-popper-content-wrapper": ``, style: { ...j, transform: ne ? j.transform : `translate(0, -200%)`, minWidth: `max-content`, zIndex: L, "--radix-popper-transform-origin": [M.transformOrigin?.x, M.transformOrigin?.y].join(` `), ...M.hide?.referenceHidden && { visibility: `hidden`, pointerEvents: `none` } }, dir: e.dir, children: (0, Q.jsx)(Fv, { scope: n, placedSide: P, placedAlign: re, onArrowChange: x, arrowX: ae, arrowY: F, shouldHideArrow: I, children: (0, Q.jsx)(Kf.div, { "data-side": P, "data-align": re, ...h, ref: y, style: { ...h.style, animation: ne ? h.style?.animation : `none` } }) }) }); }, `PopperContent`)), Rv = `PopperArrow`, zv = { top: `bottom`, right: `left`, bottom: `top`, left: `right` }, Bv = C.forwardRef(Tv(function (e, t) { let { __scopePopper: n, ...r } = e, i = Iv(Rv, n), a = zv[i.placedSide]; return (0, Q.jsx)(`span`, { ref: i.onArrowChange, style: { position: `absolute`, left: i.arrowX, top: i.arrowY, [a]: 0, transformOrigin: { top: ``, right: `0 0`, bottom: `center 0`, left: `100% 0` }[i.placedSide], transform: { top: `translateY(100%)`, right: `translateY(50%) rotate(90deg) translateX(-50%)`, bottom: `rotate(180deg)`, left: `translateY(50%) rotate(-90deg) translateX(50%)` }[i.placedSide], visibility: i.shouldHideArrow ? `hidden` : void 0 }, children: (0, Q.jsx)(Cv, { ...r, ref: t, style: { ...r.style, display: `block` } }) }); }, `PopperArrow`));
function Vv(e) { return e !== null; }
Tv(Vv, `isNotNull`);
var Hv = Tv(e => ({ name: `transformOrigin`, options: e, fn(t) { let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Uv(n), u = { start: `0%`, center: `50%`, end: `100%` }[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = ``, m = ``; return c === `bottom` ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === `top` ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === `right` ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === `left` && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: { x: p, y: m } }; } }), `transformOrigin`);
function Uv(e) { let [t, n = `center`] = e.split(`-`); return [t, n]; }
Tv(Uv, `getSideAndAlignFromPlacement`);
var Wv = jv, Gv = Nv, Kv = Lv, qv = Bv, Jv = Object.defineProperty, Yv = C.forwardRef(((e, t) => Jv(e, `name`, { value: t, configurable: !0 }))(function (e, t) { return (0, Q.jsx)(Kf.label, { ...e, ref: t, onMouseDown: t => { t.target.closest(`button, input, select, textarea`) || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault()); } }); }, `Label`)), Xv = Object.defineProperty, Zv = (e, t) => Xv(e, `name`, { value: t, configurable: !0 });
function Qv(e) { let t = C.useRef({ value: e, previous: e }); return C.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]); }
Zv(Qv, `usePrevious`);
var $v = Object.defineProperty, ey = (e, t) => $v(e, `name`, { value: t, configurable: !0 });
function ty(e, [t, n]) { return Math.min(n, Math.max(t, e)); }
ey(ty, `clamp`);
var ny = Object.defineProperty, ry = (e, t) => ny(e, `name`, { value: t, configurable: !0 }), iy = [` `, `Enter`, `ArrowUp`, `ArrowDown`], ay = [` `, `Enter`], oy = `Select`, [sy, cy, ly] = ap(oy), [uy, dy] = tp(oy, [ly, Ov]), fy = Ov(), [py, my] = uy(oy), [hy, gy] = uy(oy);
function _y(e) { let { __scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: o, defaultValue: s, onValueChange: c, dir: l, name: u, autoComplete: d, disabled: f, required: p, form: m, internal_do_not_use_render: h } = e, g = fy(t), [_, v] = C.useState(null), [y, b] = C.useState(null), [x, S] = C.useState(!1), w = em(l), [T, E] = Mp({ prop: r, defaultProp: i ?? !1, onChange: a, caller: oy }), [D, O] = Mp({ prop: o, defaultProp: s, onChange: c, caller: oy }), k = C.useRef(null), A = C.useRef(D); C.useEffect(() => { let e = m ? _?.ownerDocument.getElementById(m) : _?.form; if (e instanceof HTMLFormElement) {
    let t = ry(() => O(A.current), `reset`);
    return e.addEventListener(`reset`, t), () => e.removeEventListener(`reset`, t);
} }, [m, _, O]); let ee = !_ || !!m || !!_.closest(`form`), [j, te] = C.useState(new Set), ne = Xp(), M = Array.from(j).map(e => e.props.value).join(`;`), N = C.useCallback(e => { te(t => new Set(t).add(e)); }, []), P = C.useCallback(e => { te(t => { let n = new Set(t); return n.delete(e), n; }); }, []), re = { required: p, trigger: _, onTriggerChange: v, valueNode: y, onValueNodeChange: b, valueNodeHasChildren: x, onValueNodeHasChildrenChange: S, contentId: ne, value: D, onValueChange: O, open: T, onOpenChange: E, dir: w, triggerPointerDownPosRef: k, disabled: f, name: u, autoComplete: d, form: m, nativeOptions: j, nativeSelectKey: M, isFormControl: ee }; return (0, Q.jsx)(Wv, { ...g, children: (0, Q.jsx)(py, { scope: t, ...re, children: (0, Q.jsx)(sy.Provider, { scope: t, children: (0, Q.jsx)(hy, { scope: t, onNativeOptionAdd: N, onNativeOptionRemove: P, children: ib(h) ? h(re) : n }) }) }) }); }
ry(_y, `SelectProvider`);
var vy = ry(e => { let { __scopeSelect: t, children: n, ...r } = e; return (0, Q.jsx)(_y, { __scopeSelect: t, ...r, internal_do_not_use_render: ({ isFormControl: e }) => (0, Q.jsxs)(Q.Fragment, { children: [n, e ? (0, Q.jsx)(rb, { __scopeSelect: t }) : null] }) }); }, `Select`), yy = `SelectTrigger`, by = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, disabled: r = !1, ...i } = e, a = fy(n), o = my(yy, n), s = o.disabled || r, c = Ef(t, o.onTriggerChange), l = cy(n), u = C.useRef(`touch`), [d, f, p] = ob(e => { let t = l().filter(e => !e.disabled), n = sb(t, e, t.find(e => e.value === o.value)); n !== void 0 && o.onValueChange(n.value); }), m = ry(e => { s || (o.onOpenChange(!0), p()), e && (o.triggerPointerDownPosRef.current = { x: Math.round(e.pageX), y: Math.round(e.pageY) }); }, `handleOpen`); return (0, Q.jsx)(Gv, { asChild: !0, ...a, children: (0, Q.jsx)(Kf.button, { type: `button`, role: `combobox`, "aria-controls": o.open ? o.contentId : void 0, "aria-expanded": o.open, "aria-required": o.required, "aria-autocomplete": `none`, dir: o.dir, "data-state": o.open ? `open` : `closed`, disabled: s, "data-disabled": s ? `` : void 0, "data-placeholder": ab(o.value) ? `` : void 0, ...i, ref: c, onClick: $(i.onClick, e => { e.currentTarget.focus(), u.current !== `mouse` && m(e); }), onPointerDown: $(i.onPointerDown, e => { u.current = e.pointerType; let t = e.target; t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === `mouse` && (m(e), e.preventDefault()); }), onKeyDown: $(i.onKeyDown, e => { let t = d.current !== ``; !(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && f(e.key), !(t && e.key === ` `) && iy.includes(e.key) && (m(), e.preventDefault()); }) }) }); }, `SelectTrigger`)), xy = `SelectValue`, Sy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = ``, ...s } = e, c = my(xy, n), { onValueNodeHasChildrenChange: l } = c, u = a !== void 0, d = Ef(t, c.onValueNodeChange); Cp(() => { l(u); }, [l, u]); let f = ab(c.value); return (0, Q.jsx)(Kf.span, { ...s, asChild: !f && s.asChild, ref: d, style: { pointerEvents: `none` }, children: (0, Q.jsx)(C.Fragment, { children: f ? o : a }, f ? `placeholder` : `value`) }); }, `SelectValue`)), Cy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, children: r, ...i } = e; return (0, Q.jsx)(Kf.span, { "aria-hidden": !0, ...i, ref: t, children: r || `â–¼` }); }, `SelectIcon`)), [wy, Ty] = uy(`SelectPortal`, { forceMount: void 0 }), Ey = ry(e => { let { __scopeSelect: t, forceMount: n, ...r } = e; return (0, Q.jsx)(wy, { scope: e.__scopeSelect, forceMount: n, children: (0, Q.jsx)(Im, { asChild: !0, ...r }) }); }, `SelectPortal`), Dy = `SelectContent`, Oy = C.forwardRef(ry(function (e, t) { let n = Ty(Dy, e.__scopeSelect), { forceMount: r = n.forceMount, ...i } = e, a = my(Dy, e.__scopeSelect), [o, s] = C.useState(); return Cp(() => { s(new DocumentFragment); }, []), (0, Q.jsx)(Bp, { present: r || a.open, children: ({ present: e }) => e ? (0, Q.jsx)(Py, { ...i, ref: t }) : (0, Q.jsx)(ky, { ...i, fragment: o }) }); }, `SelectContent`)), ky = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, children: r, fragment: i } = e; return i ? Se.createPortal((0, Q.jsx)(jy, { scope: n, children: (0, Q.jsx)(sy.Slot, { scope: n, children: (0, Q.jsx)(`div`, { ref: t, children: r }) }) }), i) : null; }, `SelectContentFragment`)), Ay = 10, [jy, My] = uy(Dy), Ny = kf(`SelectContent.RemoveScroll`), Py = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n } = e, { position: r = `item-aligned`, onCloseAutoFocus: i, onEscapeKeyDown: a, onPointerDownOutside: o, side: s, sideOffset: c, align: l, alignOffset: u, arrowPadding: d, collisionBoundary: f, collisionPadding: p, sticky: m, hideWhenDetached: h, avoidCollisions: g, ..._ } = e, v = my(Dy, n), [y, b] = C.useState(null), [x, S] = C.useState(null), w = Ef(t, b), [T, E] = C.useState(null), [D, O] = C.useState(null), k = cy(n), [A, ee] = C.useState(!1), j = C.useRef(!1); C.useEffect(() => { if (y)
    return sg(y); }, [y]), Hm(); let te = C.useCallback(e => { let [t, ...n] = k().map(e => e.ref.current), [r] = n.slice(-1), i = document.activeElement; for (let n of e)
    if (n === i || (n?.scrollIntoView({ block: `nearest` }), n === t && x && (x.scrollTop = 0), n === r && x && (x.scrollTop = x.scrollHeight), n?.focus(), document.activeElement !== i))
        return; }, [k, x]), ne = C.useCallback(() => te([T, y]), [te, T, y]); C.useEffect(() => { A && ne(); }, [A, ne]); let { onOpenChange: M, triggerPointerDownPosRef: N } = v; C.useEffect(() => { if (y) {
    let e = { x: 0, y: 0 }, t = ry(t => { e = { x: Math.abs(Math.round(t.pageX) - (N.current?.x ?? 0)), y: Math.abs(Math.round(t.pageY) - (N.current?.y ?? 0)) }; }, `handlePointerMove`), n = ry(n => { e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(y) || M(!1), document.removeEventListener(`pointermove`, t), N.current = null; }, `handlePointerUp`);
    return N.current !== null && (document.addEventListener(`pointermove`, t), document.addEventListener(`pointerup`, n, { capture: !0, once: !0 })), () => { document.removeEventListener(`pointermove`, t), document.removeEventListener(`pointerup`, n, { capture: !0 }); };
} }, [y, M, N]), C.useEffect(() => { let e = ry(() => M(!1), `close`); return window.addEventListener(`blur`, e), window.addEventListener(`resize`, e), () => { window.removeEventListener(`blur`, e), window.removeEventListener(`resize`, e); }; }, [M]); let [P, re] = ob(e => { let t = k().filter(e => !e.disabled), n = sb(t, e, t.find(e => e.ref.current === document.activeElement)); n && setTimeout(() => n.ref.current?.focus()); }), ie = C.useCallback((e, t, n) => { let r = !j.current && !n; (v.value !== void 0 && v.value === t || r) && (E(e), r && (j.current = !0)); }, [v.value]), ae = C.useCallback(() => y?.focus(), [y]), F = C.useCallback((e, t, n) => { let r = !j.current && !n; (v.value !== void 0 && v.value === t || r) && O(e); }, [v.value]), I = r === `popper` ? Iy : Fy, L = I === Iy ? { side: s, sideOffset: c, align: l, alignOffset: u, arrowPadding: d, collisionBoundary: f, collisionPadding: p, sticky: m, hideWhenDetached: h, avoidCollisions: g } : {}; return (0, Q.jsx)(jy, { scope: n, content: y, viewport: x, onViewportChange: S, itemRefCallback: ie, selectedItem: T, onItemLeave: ae, itemTextRefCallback: F, focusSelectedItem: ne, selectedItemText: D, position: r, isPositioned: A, searchRef: P, children: (0, Q.jsx)(Qh, { as: Ny, allowPinchZoom: !0, children: (0, Q.jsx)(Cm, { asChild: !0, trapped: v.open, onMountAutoFocus: e => { e.preventDefault(); }, onUnmountAutoFocus: $(i, e => { v.trigger?.focus({ preventScroll: !0 }), e.preventDefault(); }), children: (0, Q.jsx)(dm, { asChild: !0, disableOutsidePointerEvents: !0, onEscapeKeyDown: a, onPointerDownOutside: o, onFocusOutside: e => e.preventDefault(), onDismiss: () => v.onOpenChange(!1), children: (0, Q.jsx)(I, { role: `listbox`, id: v.contentId, "data-state": v.open ? `open` : `closed`, dir: v.dir, onContextMenu: e => e.preventDefault(), ..._, ...L, onPlaced: () => ee(!0), ref: w, style: { display: `flex`, flexDirection: `column`, outline: `none`, ..._.style }, onKeyDown: $(_.onKeyDown, e => { let t = e.ctrlKey || e.altKey || e.metaKey; if (e.key === `Tab` && e.preventDefault(), !t && e.key.length === 1 && re(e.key), [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key)) {
                        let t = k().filter(e => !e.disabled).map(e => e.ref.current);
                        if ([`ArrowUp`, `End`].includes(e.key) && (t = t.slice().reverse()), [`ArrowUp`, `ArrowDown`].includes(e.key)) {
                            let n = e.target, r = t.indexOf(n);
                            t = t.slice(r + 1);
                        }
                        setTimeout(() => te(t)), e.preventDefault();
                    } }) }) }) }) }) }); }, `SelectContentImpl`)), Fy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, onPlaced: r, ...i } = e, a = my(Dy, n), o = My(Dy, n), [s, c] = C.useState(null), [l, u] = C.useState(null), d = Ef(t, u), f = cy(n), p = C.useRef(!1), m = C.useRef(!0), { viewport: h, selectedItem: g, selectedItemText: _, focusSelectedItem: v } = o, y = C.useCallback(() => { if (a.trigger && a.valueNode && s && l && h && g && _) {
    let e = a.trigger.getBoundingClientRect(), t = l.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = _.getBoundingClientRect();
    if (a.dir !== `rtl`) {
        let r = i.left - t.left, a = n.left - r, o = e.left - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - Ay, d = ty(a, [Ay, Math.max(Ay, u - l)]);
        s.style.minWidth = c + `px`, s.style.left = d + `px`;
    }
    else {
        let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - Ay, d = ty(a, [Ay, Math.max(Ay, u - l)]);
        s.style.minWidth = c + `px`, s.style.right = d + `px`;
    }
    let o = f(), c = window.innerHeight - Ay * 2, u = h.scrollHeight, d = window.getComputedStyle(l), m = parseInt(d.borderTopWidth, 10), v = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = m + v + u + b + y, S = Math.min(g.offsetHeight * 5, x), C = window.getComputedStyle(h), w = parseInt(C.paddingTop, 10), T = parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - Ay, D = c - E, O = g.offsetHeight / 2, k = g.offsetTop + O, A = m + v + k, ee = x - A;
    if (A <= E) {
        let e = o.length > 0 && g === o[o.length - 1].ref.current;
        s.style.bottom = `0px`;
        let t = l.clientHeight - h.offsetTop - h.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
        s.style.height = n + `px`;
    }
    else {
        let e = o.length > 0 && g === o[0].ref.current;
        s.style.top = `0px`;
        let t = Math.max(E, m + h.offsetTop + (e ? w : 0) + O) + ee;
        s.style.height = t + `px`, h.scrollTop = A - E + h.offsetTop;
    }
    s.style.margin = `${Ay}px 0`, s.style.minHeight = S + `px`, s.style.maxHeight = c + `px`, r?.(), requestAnimationFrame(() => p.current = !0);
} }, [f, a.trigger, a.valueNode, s, l, h, g, _, a.dir, r]); Cp(() => y(), [y]); let [b, x] = C.useState(); Cp(() => { l && x(window.getComputedStyle(l).zIndex); }, [l]); let S = C.useCallback(e => { e && m.current === !0 && (y(), v?.(), m.current = !1); }, [y, v]); return (0, Q.jsx)(Ly, { scope: n, contentWrapper: s, shouldExpandOnScrollRef: p, onScrollButtonChange: S, children: (0, Q.jsx)(`div`, { ref: c, style: { display: `flex`, flexDirection: `column`, position: `fixed`, zIndex: b }, children: (0, Q.jsx)(Kf.div, { ...i, ref: d, style: { boxSizing: `border-box`, maxHeight: `100%`, ...i.style } }) }) }); }, `SelectItemAlignedPosition`)), Iy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, align: r = `start`, collisionPadding: i = Ay, ...a } = e, o = fy(n); return (0, Q.jsx)(Kv, { ...o, ...a, ref: t, align: r, collisionPadding: i, style: { boxSizing: `border-box`, ...a.style, "--radix-select-content-transform-origin": `var(--radix-popper-transform-origin)`, "--radix-select-content-available-width": `var(--radix-popper-available-width)`, "--radix-select-content-available-height": `var(--radix-popper-available-height)`, "--radix-select-trigger-width": `var(--radix-popper-anchor-width)`, "--radix-select-trigger-height": `var(--radix-popper-anchor-height)` } }); }, `SelectPopperPosition`)), [Ly, Ry] = uy(Dy, {}), zy = `SelectViewport`, By = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, nonce: r, ...i } = e, a = My(zy, n), o = Ry(zy, n), s = Ef(t, a.onViewportChange), c = C.useRef(0); return (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(`style`, { dangerouslySetInnerHTML: { __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}` }, nonce: r }), (0, Q.jsx)(sy.Slot, { scope: n, children: (0, Q.jsx)(Kf.div, { "data-radix-select-viewport": ``, role: `presentation`, ...i, ref: s, style: { position: `relative`, flex: 1, overflow: `hidden auto`, ...i.style }, onScroll: $(i.onScroll, e => { let t = e.currentTarget, { contentWrapper: n, shouldExpandOnScrollRef: r } = o; if (r?.current && n) {
                    let e = Math.abs(c.current - t.scrollTop);
                    if (e > 0) {
                        let r = window.innerHeight - Ay * 2, i = parseFloat(n.style.minHeight), a = parseFloat(n.style.height), o = Math.max(i, a);
                        if (o < r) {
                            let i = o + e, a = Math.min(r, i), s = i - a;
                            n.style.height = a + `px`, n.style.bottom === `0px` && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = `flex-end`);
                        }
                    }
                } c.current = t.scrollTop; }) }) })] }); }, `SelectViewport`)), [Vy, Hy] = uy(`SelectGroup`), Uy = `SelectItem`, [Wy, Gy] = uy(Uy), Ky = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e, s = my(Uy, n), c = My(Uy, n), l = s.value === r, [u, d] = C.useState(a ?? ``), [f, p] = C.useState(!1), m = Ef(t, rm(e => c.itemRefCallback?.(e, r, i))), h = Xp(), g = C.useRef(`touch`), _ = ry(() => { i || (s.onValueChange(r), s.onOpenChange(!1)); }, `handleSelect`); return (0, Q.jsx)(Wy, { scope: n, value: r, disabled: i, textId: h, isSelected: l, onItemTextChange: C.useCallback(e => { d(t => t || (e?.textContent ?? ``).trim()); }, []), children: (0, Q.jsx)(sy.ItemSlot, { scope: n, value: r, disabled: i, textValue: u, children: (0, Q.jsx)(Kf.div, { role: `option`, "aria-labelledby": h, "data-highlighted": f ? `` : void 0, "aria-selected": l && f, "data-state": l ? `checked` : `unchecked`, "aria-disabled": i || void 0, "data-disabled": i ? `` : void 0, tabIndex: i ? void 0 : -1, ...o, ref: m, onFocus: $(o.onFocus, () => p(!0)), onBlur: $(o.onBlur, () => p(!1)), onClick: $(o.onClick, () => { g.current !== `mouse` && _(); }), onPointerUp: $(o.onPointerUp, () => { g.current === `mouse` && _(); }), onPointerDown: $(o.onPointerDown, e => { g.current = e.pointerType; }), onPointerMove: $(o.onPointerMove, e => { g.current = e.pointerType, i ? c.onItemLeave?.() : g.current === `mouse` && e.currentTarget.focus({ preventScroll: !0 }); }), onPointerLeave: $(o.onPointerLeave, e => { e.currentTarget === document.activeElement && c.onItemLeave?.(); }), onKeyDown: $(o.onKeyDown, e => { i || e.target !== e.currentTarget || (c.searchRef?.current === `` || e.key !== ` `) && (ay.includes(e.key) && _(), e.key === ` ` && e.preventDefault()); }) }) }) }); }, `SelectItem`)), qy = `SelectItemText`, Jy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, className: r, style: i, ...a } = e, o = my(qy, n), s = My(qy, n), c = Gy(qy, n), l = gy(qy, n), [u, d] = C.useState(null), f = rm(e => s.itemTextRefCallback?.(e, c.value, c.disabled)), p = Ef(t, d, c.onItemTextChange, f), m = u?.textContent, h = C.useMemo(() => (0, Q.jsx)(`option`, { value: c.value, disabled: c.disabled, children: m }, c.value), [c.disabled, c.value, m]), { onNativeOptionAdd: g, onNativeOptionRemove: _ } = l; return Cp(() => (g(h), () => _(h)), [g, _, h]), (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(Kf.span, { id: c.textId, ...a, ref: p }), c.isSelected && o.valueNode && !o.valueNodeHasChildren && !ab(o.value) ? Se.createPortal(a.children, o.valueNode) : null] }); }, `SelectItemText`)), Yy = `SelectItemIndicator`, Xy = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, ...r } = e; return Gy(Yy, n).isSelected ? (0, Q.jsx)(Kf.span, { "aria-hidden": !0, ...r, ref: t }) : null; }, `SelectItemIndicator`)), Zy = `SelectScrollUpButton`, Qy = C.forwardRef(ry(function (e, t) { let n = My(Zy, e.__scopeSelect), r = Ry(Zy, e.__scopeSelect), [i, a] = C.useState(!1), o = Ef(t, r.onScrollButtonChange); return Cp(() => { if (n.viewport && n.isPositioned) {
    let e = function () { let e = t.scrollTop > 0; a(e); };
    ry(e, `handleScroll`);
    let t = n.viewport;
    return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e);
} }, [n.viewport, n.isPositioned]), i ? (0, Q.jsx)(tb, { ...e, ref: o, onAutoScroll: () => { let { viewport: e, selectedItem: t } = n; e && t && (e.scrollTop -= t.offsetHeight); } }) : null; }, `SelectScrollUpButton`)), $y = `SelectScrollDownButton`, eb = C.forwardRef(ry(function (e, t) { let n = My($y, e.__scopeSelect), r = Ry($y, e.__scopeSelect), [i, a] = C.useState(!1), o = Ef(t, r.onScrollButtonChange); return Cp(() => { if (n.viewport && n.isPositioned) {
    let e = function () { let e = t.scrollHeight - t.clientHeight, n = Math.ceil(t.scrollTop) < e; a(n); };
    ry(e, `handleScroll`);
    let t = n.viewport;
    return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e);
} }, [n.viewport, n.isPositioned]), i ? (0, Q.jsx)(tb, { ...e, ref: o, onAutoScroll: () => { let { viewport: e, selectedItem: t } = n; e && t && (e.scrollTop += t.offsetHeight); } }) : null; }, `SelectScrollDownButton`)), tb = C.forwardRef(ry(function (e, t) { let { __scopeSelect: n, onAutoScroll: r, ...i } = e, a = My(`SelectScrollButton`, n), o = C.useRef(null), s = cy(n), c = C.useCallback(() => { o.current !== null && (window.clearInterval(o.current), o.current = null); }, []); return C.useEffect(() => () => c(), [c]), Cp(() => { s().find(e => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: `nearest` }); }, [s]), (0, Q.jsx)(Kf.div, { "aria-hidden": !0, ...i, ref: t, style: { flexShrink: 0, ...i.style }, onPointerDown: $(i.onPointerDown, () => { o.current === null && (o.current = window.setInterval(r, 50)); }), onPointerMove: $(i.onPointerMove, () => { a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50)); }), onPointerLeave: $(i.onPointerLeave, () => { c(); }) }); }, `SelectScrollButtonImpl`)), nb = `SelectBubbleInput`, rb = C.forwardRef(ry(function ({ __scopeSelect: e, ...t }, n) { let r = my(nb, e), { value: i, onValueChange: a, required: o, disabled: s, name: c, autoComplete: l, form: u } = r, { nativeOptions: d, nativeSelectKey: f } = r, p = C.useRef(null), m = Ef(n, p), h = i ?? ``, g = Qv(h), _ = Array.from(d).some(e => (e.props.value ?? ``) === ``); return C.useEffect(() => { let e = p.current; if (!e)
    return; let t = window.HTMLSelectElement.prototype, n = Object.getOwnPropertyDescriptor(t, `value`).set; if (g !== h && n) {
    let t = new Event(`change`, { bubbles: !0 });
    n.call(e, h), e.dispatchEvent(t);
} }, [g, h]), (0, Q.jsxs)(Kf.select, { "aria-hidden": !0, required: o, tabIndex: -1, name: c, autoComplete: l, disabled: s, form: u, onChange: e => a(e.target.value), ...t, style: { ...Xf, ...t.style }, ref: m, defaultValue: h, children: [ab(i) && !_ ? (0, Q.jsx)(`option`, { value: `` }) : null, Array.from(d)] }, f); }, `SelectBubbleInput`));
function ib(e) { return typeof e == `function`; }
ry(ib, `isFunction`);
function ab(e) { return e === `` || e === void 0; }
ry(ab, `shouldShowPlaceholder`);
function ob(e) { let t = rm(e), n = C.useRef(``), r = C.useRef(0), i = C.useCallback(e => { let i = n.current + e; t(i), ry((function e(t) { n.current = t, window.clearTimeout(r.current), t !== `` && (r.current = window.setTimeout(() => e(``), 1e3)); }), `updateSearch`)(i); }, [t]), a = C.useCallback(() => { n.current = ``, window.clearTimeout(r.current); }, []); return C.useEffect(() => () => window.clearTimeout(r.current), []), [n, i, a]; }
ry(ob, `useTypeaheadSearch`);
function sb(e, t, n) { let r = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = cb(e, Math.max(i, 0)); r.length === 1 && (a = a.filter(e => e !== n)); let o = a.find(e => e.textValue.toLowerCase().startsWith(r.toLowerCase())); return o === n ? void 0 : o; }
ry(sb, `findNextItem`);
function cb(e, t) { return e.map((n, r) => e[(t + r) % e.length]); }
ry(cb, `wrapArray`);
var lb = Object.defineProperty, ub = (e, t) => lb(e, `name`, { value: t, configurable: !0 }), db = `Switch`, [fb, pb] = tp(db), [mb, hb] = fb(db);
function gb(e) { let { __scopeSwitch: t, checked: n, children: r, defaultChecked: i, disabled: a, form: o, name: s, onCheckedChange: c, required: l, value: u = `on`, internal_do_not_use_render: d } = e, [f, p] = Mp({ prop: n, defaultProp: i ?? !1, onChange: c, caller: db }), [m, h] = C.useState(null), [g, _] = C.useState(null), v = C.useRef(!1), [y, b] = C.useReducer(e => e + 1, 0), x = { checked: f, setChecked: p, disabled: a, control: m, setControl: h, name: s, form: o, value: u, hasConsumerStoppedPropagationRef: v, userInteractionCount: y, onUserInteraction: b, required: l, defaultChecked: i, isFormControl: !m || !!o || !!m.closest(`form`), bubbleInput: g, setBubbleInput: _ }; return (0, Q.jsx)(mb, { scope: t, ...x, children: wb(d) ? d(x) : r }); }
ub(gb, `SwitchProvider`);
var _b = `SwitchTrigger`, vb = C.forwardRef(ub(function ({ __scopeSwitch: e, onClick: t, ...n }, r) { let { control: i, form: a, value: o, disabled: s, checked: c, required: l, setControl: u, setChecked: d, hasConsumerStoppedPropagationRef: f, onUserInteraction: p, isFormControl: m, bubbleInput: h } = hb(_b, e), g = Ef(r, u), _ = C.useRef(c); return C.useEffect(() => { let e = a ? i?.ownerDocument.getElementById(a) : i?.form; if (e instanceof HTMLFormElement) {
    let t = ub(() => d(_.current), `reset`);
    return e.addEventListener(`reset`, t), () => e.removeEventListener(`reset`, t);
} }, [i, a, d]), (0, Q.jsx)(Kf.button, { type: `button`, role: `switch`, "aria-checked": c, "aria-required": l, "data-state": Tb(c), "data-disabled": s ? `` : void 0, disabled: s, value: o, ...n, ref: g, onClick: $(t, e => { p(), d(e => !e), h && m && (f.current = e.isPropagationStopped(), f.current || e.stopPropagation()); }) }); }, `SwitchTrigger`)), yb = C.forwardRef(ub(function (e, t) { let { __scopeSwitch: n, name: r, checked: i, defaultChecked: a, required: o, disabled: s, value: c, onCheckedChange: l, form: u, ...d } = e; return (0, Q.jsx)(gb, { __scopeSwitch: n, checked: i, defaultChecked: a, disabled: s, required: o, onCheckedChange: l, name: r, form: u, value: c, internal_do_not_use_render: ({ isFormControl: e }) => (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsx)(vb, { ...d, ref: t, __scopeSwitch: n }), e && (0, Q.jsx)(Cb, { __scopeSwitch: n })] }) }); }, `Switch`)), bb = `SwitchThumb`, xb = C.forwardRef(ub(function (e, t) { let { __scopeSwitch: n, ...r } = e, i = hb(bb, n); return (0, Q.jsx)(Kf.span, { "data-state": Tb(i.checked), "data-disabled": i.disabled ? `` : void 0, ...r, ref: t }); }, `SwitchThumb`)), Sb = `SwitchBubbleInput`, Cb = C.forwardRef(ub(function ({ __scopeSwitch: e, onClick: t, ...n }, r) { let { control: i, hasConsumerStoppedPropagationRef: a, userInteractionCount: o, checked: s, defaultChecked: c, required: l, disabled: u, name: d, value: f, form: p, bubbleInput: m, setBubbleInput: h } = hb(Sb, e), g = Ef(r, h), _ = ug(i), v = C.useRef(!1), y = C.useRef(s), b = C.useRef(o); C.useEffect(() => { let e = m; if (!e)
    return; let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, `checked`).set, r = o !== b.current; b.current = o; let i = y.current !== s; y.current = s; let c = !(r && a.current); if (i && n) {
    v.current = !r;
    let t = new Event(`click`, { bubbles: c });
    n.call(e, s), e.dispatchEvent(t), v.current = !1;
} }, [m, s, a, o]); let x = C.useRef(s); return (0, Q.jsx)(Kf.input, { type: `checkbox`, "aria-hidden": !0, defaultChecked: c ?? x.current, required: l, disabled: u, name: d, value: f, form: p, ...n, tabIndex: -1, ref: g, onClick: $(t, e => { v.current && e.stopPropagation(); }), style: { ...n.style, ..._, position: `absolute`, pointerEvents: `none`, opacity: 0, margin: 0, transform: `translateX(-100%)` } }); }, `SwitchBubbleInput`));
function wb(e) { return typeof e == `function`; }
ub(wb, `isFunction`);
function Tb(e) { return e ? `checked` : `unchecked`; }
ub(Tb, `getState`);
var Eb = Object.defineProperty, Db = (e, t) => Eb(e, `name`, { value: t, configurable: !0 }), [Ob, kb] = tp(`Tooltip`, [Ov]), Ab = Ov(), jb = `TooltipProvider`, Mb = 700, Nb = `tooltip.open`, [Pb, Fb] = Ob(jb), Ib = Db(e => { let { __scopeTooltip: t, delayDuration: n = Mb, skipDelayDuration: r = 300, disableHoverableContent: i = !1, children: a } = e, o = C.useRef(!0), s = C.useRef(!1), c = C.useRef(0); return C.useEffect(() => { let e = c.current; return () => window.clearTimeout(e); }, []), (0, Q.jsx)(Pb, { scope: t, isOpenDelayedRef: o, delayDuration: n, onOpen: C.useCallback(() => { r <= 0 || (window.clearTimeout(c.current), o.current = !1); }, [r]), onClose: C.useCallback(() => { r <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(() => o.current = !0, r)); }, [r]), isPointerInTransitRef: s, onPointerInTransitChange: C.useCallback(e => { s.current = e; }, []), disableHoverableContent: i, children: a }); }, `TooltipProvider`), Lb = `Tooltip`, [Rb, zb] = Ob(Lb), Bb = Db(e => { let { __scopeTooltip: t, children: n, open: r, defaultOpen: i, onOpenChange: a, disableHoverableContent: o, delayDuration: s } = e, c = Fb(Lb, e.__scopeTooltip), l = Ab(t), [u, d] = C.useState(null), [f, p] = C.useState(void 0), m = Xp(), h = C.useRef(0), g = o ?? c.disableHoverableContent, _ = s ?? c.delayDuration, v = C.useRef(!1), [y, b] = Mp({ prop: r, defaultProp: i ?? !1, onChange: Db(e => { e ? (c.onOpen(), document.dispatchEvent(new CustomEvent(Nb))) : c.onClose(), a?.(e); }, `onChange`), caller: Lb }), x = C.useMemo(() => y ? v.current ? `delayed-open` : `instant-open` : `closed`, [y]), S = C.useCallback(() => { window.clearTimeout(h.current), h.current = 0, v.current = !1, b(!0); }, [b]), w = C.useCallback(() => { window.clearTimeout(h.current), h.current = 0, b(!1); }, [b]), T = C.useCallback(() => { window.clearTimeout(h.current), h.current = window.setTimeout(() => { v.current = !0, b(!0), h.current = 0; }, _); }, [_, b]); C.useEffect(() => () => { h.current &&= (window.clearTimeout(h.current), 0); }, []); let E = f ?? m; return (0, Q.jsx)(Wv, { ...l, children: (0, Q.jsx)(Rb, { scope: t, contentId: E, setContentId: p, open: y, stateAttribute: x, trigger: u, onTriggerChange: d, onTriggerEnter: C.useCallback(() => { c.isOpenDelayedRef.current ? T() : S(); }, [c.isOpenDelayedRef, T, S]), onTriggerLeave: C.useCallback(() => { g ? w() : (window.clearTimeout(h.current), h.current = 0); }, [w, g]), onOpen: S, onClose: w, disableHoverableContent: g, children: n }) }); }, `Tooltip`), Vb = `TooltipTrigger`, Hb = C.forwardRef(Db(function (e, t) { let { __scopeTooltip: n, ...r } = e, i = zb(Vb, n), a = Fb(Vb, n), o = Ab(n), s = Ef(t, C.useRef(null), i.onTriggerChange), c = C.useRef(!1), l = C.useRef(!1), u = C.useCallback(() => c.current = !1, []); return C.useEffect(() => () => document.removeEventListener(`pointerup`, u), [u]), (0, Q.jsx)(Gv, { asChild: !0, ...o, children: (0, Q.jsx)(Kf.button, { "aria-describedby": i.open ? i.contentId : void 0, "data-state": i.stateAttribute, ...r, ref: s, onPointerMove: $(e.onPointerMove, e => { e.pointerType !== `touch` && !l.current && !a.isPointerInTransitRef.current && (i.onTriggerEnter(), l.current = !0); }), onPointerLeave: $(e.onPointerLeave, () => { i.onTriggerLeave(), l.current = !1; }), onPointerDown: $(e.onPointerDown, () => { i.open && i.onClose(), c.current = !0, document.addEventListener(`pointerup`, u, { once: !0 }); }), onFocus: $(e.onFocus, () => { c.current || i.onOpen(); }), onBlur: $(e.onBlur, i.onClose), onClick: $(e.onClick, i.onClose) }) }); }, `TooltipTrigger`)), Ub = `TooltipPortal`, [Wb, Gb] = Ob(Ub, { forceMount: void 0 }), Kb = Db(e => { let { __scopeTooltip: t, forceMount: n, children: r, container: i } = e, a = zb(Ub, t); return (0, Q.jsx)(Wb, { scope: t, forceMount: n, children: (0, Q.jsx)(Bp, { present: n || a.open, children: (0, Q.jsx)(Im, { asChild: !0, container: i, children: r }) }) }); }, `TooltipPortal`), qb = `TooltipContent`, Jb = C.forwardRef(Db(function (e, t) { let n = Gb(qb, e.__scopeTooltip), { forceMount: r = n.forceMount, side: i = `top`, ...a } = e, o = zb(qb, e.__scopeTooltip); return (0, Q.jsx)(Bp, { present: r || o.open, children: o.disableHoverableContent ? (0, Q.jsx)(Zb, { side: i, ...a, ref: t }) : (0, Q.jsx)(Yb, { side: i, ...a, ref: t }) }); }, `TooltipContent`)), Yb = C.forwardRef(Db(function (e, t) { let n = zb(qb, e.__scopeTooltip), r = Fb(qb, e.__scopeTooltip), i = C.useRef(null), a = Ef(t, i), [o, s] = C.useState(null), { trigger: c, onClose: l } = n, u = i.current, { onPointerInTransitChange: d } = r, f = C.useCallback(() => { s(null), d(!1); }, [d]), p = C.useCallback((e, t) => { let n = e.currentTarget, r = { x: e.clientX, y: e.clientY }, i = ex(r, $b(r, n.getBoundingClientRect())), a = tx(t.getBoundingClientRect()), o = rx([...i, ...a]); s(o), d(!0); }, [d]); return C.useEffect(() => () => f(), [f]), C.useEffect(() => { if (c && u) {
    let e = Db(e => p(e, u), `handleTriggerLeave`), t = Db(e => p(e, c), `handleContentLeave`);
    return c.addEventListener(`pointerleave`, e), u.addEventListener(`pointerleave`, t), () => { c.removeEventListener(`pointerleave`, e), u.removeEventListener(`pointerleave`, t); };
} }, [c, u, p, f]), C.useEffect(() => { if (o) {
    let e = Db(e => { let t = e.target, n = { x: e.clientX, y: e.clientY }, r = c?.contains(t) || u?.contains(t), i = !nx(n, o); r ? f() : i && (f(), l()); }, `handleTrackPointerGrace`);
    return document.addEventListener(`pointermove`, e), () => document.removeEventListener(`pointermove`, e);
} }, [c, u, o, l, f]), (0, Q.jsx)(Zb, { ...e, ref: a }); }, `TooltipContentHoverable`)), Xb = Mf(`TooltipContent`), Zb = C.forwardRef(Db(function (e, t) { let { __scopeTooltip: n, children: r, "aria-label": i, id: a, onEscapeKeyDown: o, onPointerDownOutside: s, ...c } = e, l = zb(qb, n), u = Ab(n), { onClose: d } = l; C.useEffect(() => (document.addEventListener(Nb, d), () => document.removeEventListener(Nb, d)), [d]), C.useEffect(() => { if (l.trigger) {
    let e = Db(e => { e.target instanceof Node && e.target.contains(l.trigger) && d(); }, `handleScroll`);
    return window.addEventListener(`scroll`, e, { capture: !0 }), () => window.removeEventListener(`scroll`, e, { capture: !0 });
} }, [l.trigger, d]); let { setContentId: f } = l; return Cp(() => (f(a), () => { f(void 0); }), [a, f]), (0, Q.jsx)(dm, { asChild: !0, disableOutsidePointerEvents: !1, onEscapeKeyDown: o, onPointerDownOutside: s, onFocusOutside: e => e.preventDefault(), onDismiss: d, children: (0, Q.jsxs)(Kv, { "data-state": l.stateAttribute, role: i ? void 0 : `tooltip`, id: i ? void 0 : l.contentId, ...u, ...c, ref: t, style: { ...c.style, "--radix-tooltip-content-transform-origin": `var(--radix-popper-transform-origin)`, "--radix-tooltip-content-available-width": `var(--radix-popper-available-width)`, "--radix-tooltip-content-available-height": `var(--radix-popper-available-height)`, "--radix-tooltip-trigger-width": `var(--radix-popper-anchor-width)`, "--radix-tooltip-trigger-height": `var(--radix-popper-anchor-height)` }, children: [(0, Q.jsx)(Xb, { children: r }), i ? (0, Q.jsx)(Zf, { id: l.contentId, role: `tooltip`, children: i }) : null] }) }); }, `TooltipContentImpl`)), Qb = C.forwardRef(Db(function (e, t) { let { __scopeTooltip: n, ...r } = e, i = Ab(n); return (0, Q.jsx)(qv, { ...i, ...r, ref: t }); }, `TooltipArrow`));
function $b(e, t) { let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x); switch (Math.min(n, r, i, a)) {
    case a: return `left`;
    case i: return `right`;
    case n: return `top`;
    case r: return `bottom`;
    default: throw Error(`unreachable`);
} }
Db($b, `getExitSideFromRect`);
function ex(e, t, n = 5) { let r = []; switch (t) {
    case `top`:
        r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
        break;
    case `bottom`:
        r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
        break;
    case `left`:
        r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
        break;
    case `right`: r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
} return r; }
Db(ex, `getPaddedExitPoints`);
function tx(e) { let { top: t, right: n, bottom: r, left: i } = e; return [{ x: i, y: t }, { x: n, y: t }, { x: n, y: r }, { x: i, y: r }]; }
Db(tx, `getPointsFromRect`);
function nx(e, t) { let { x: n, y: r } = e, i = !1; for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
    let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
    l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
} return i; }
Db(nx, `isPointInPolygon`);
function rx(e) { let t = e.slice(); return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), ix(t); }
Db(rx, `getHull`);
function ix(e) { if (e.length <= 1)
    return e.slice(); let t = []; for (let n = 0; n < e.length; n++) {
    let r = e[n];
    for (; t.length >= 2;) {
        let e = t[t.length - 1], n = t[t.length - 2];
        if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x))
            t.pop();
        else
            break;
    }
    t.push(r);
} t.pop(); let n = []; for (let t = e.length - 1; t >= 0; t--) {
    let r = e[t];
    for (; n.length >= 2;) {
        let e = n[n.length - 1], t = n[n.length - 2];
        if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x))
            n.pop();
        else
            break;
    }
    n.push(r);
} return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n); }
Db(ix, `getHullPresorted`);
var ax = Ib, ox = Bb, sx = Hb, cx = Kb, lx = Jb, ux = Qb, dx = xf(`inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`, { variants: { variant: { default: `bg-primary text-primary-foreground hover:bg-primary/90`, destructive: `bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40`, outline: `border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50`, secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/80`, ghost: `hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50`, link: `text-primary underline-offset-4 hover:underline` }, size: { default: `h-9 px-4 py-2 has-[>svg]:px-3`, xs: `h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3`, sm: `h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5`, lg: `h-10 rounded-md px-6 has-[>svg]:px-4`, icon: `size-9`, "icon-xs": `size-6 rounded-md [&_svg:not([class*='size-'])]:size-3`, "icon-sm": `size-8`, "icon-lg": `size-10` } }, defaultVariants: { variant: `default`, size: `default` } });
function fx({ className: e, variant: t = `default`, size: n = `default`, asChild: r = !1, ...i }) { let a = r ? Af : `button`; return (0, Q.jsx)(a, { "data-slot": `button`, "data-variant": t, "data-size": n, className: vf(dx({ variant: t, size: n, className: e })), ...i }); }
function px({ value: e, onChange: t, readOnly: n = !1, label: r, className: i, actionButton: a }) { let o = (0, C.useRef)(null), s = (0, C.useRef)(null), c = (0, C.useRef)(e); return c.current = e, (0, C.useEffect)(() => { if (!o.current)
    return; let e = new U({ parent: o.current, state: sr.create({ doc: c.current, extensions: [cl(), fl(), Bc(), gu.define(Wu), su(uu, { fallback: !0 }), U.lineWrapping, U.editable.of(!n), sr.readOnly.of(n), U.updateListener.of(e => { e.docChanged && t?.(e.state.doc.toString()); }), U.theme({ "&": { color: `var(--foreground)` }, ".cm-content": { padding: `12px 0` }, ".cm-gutters": { backgroundColor: `transparent`, borderRight: `1px solid var(--border)`, color: `var(--muted-foreground)` }, ".cm-activeLine": { backgroundColor: `color-mix(in oklch, var(--accent) 35%, transparent)` }, ".cm-activeLineGutter": { backgroundColor: `color-mix(in oklch, var(--accent) 45%, transparent)` } })] }) }); return s.current = e, () => { e.destroy(), s.current = null; }; }, [t, n]), (0, C.useEffect)(() => { let t = s.current; !t || t.state.doc.toString() === e || t.dispatch({ changes: { from: 0, to: t.state.doc.length, insert: e } }); }, [e]), (0, Q.jsxs)(`div`, { className: vf(`flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-md border bg-card`, i), "aria-label": r, children: [(0, Q.jsxs)(`div`, { className: `flex items-center justify-between gap-2 border-b px-3 py-2 text-xs font-medium text-muted-foreground`, children: [(0, Q.jsx)(`span`, { children: r }), a ? (0, Q.jsxs)(fx, { size: `sm`, onClick: a.onClick, disabled: a.disabled, className: `h-7 px-2 text-xs`, children: [a.icon, a.label] }) : null] }), (0, Q.jsx)(`div`, { ref: o, className: `min-h-0 flex-1 overflow-hidden` })] }); }
function mx({ onNavigate: e }) { let [t, n] = (0, C.useState)(!1); return (0, Q.jsxs)(`main`, { className: `min-h-screen bg-background text-foreground flex flex-col`, children: [(0, Q.jsxs)(`section`, { className: `border-b border-border/40 bg-card/20 backdrop-blur-md relative overflow-hidden py-12 sm:py-16`, children: [(0, Q.jsx)(`div`, { className: `absolute inset-0 bg-radial-gradient from-emerald-500/5 via-transparent to-transparent pointer-events-none` }), (0, Q.jsxs)(`div`, { className: `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center justify-between gap-4 mb-6`, children: [(0, Q.jsxs)(`button`, { onClick: () => e(`/`), className: `inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors glow-card px-3.5 py-1.5 rounded-lg border border-border/60`, children: [(0, Q.jsx)(O, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { children: `Back to Home` })] }), (0, Q.jsx)(`div`, { className: `flex items-center gap-2`, children: (0, Q.jsx)(`span`, { className: `text-xs font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full`, children: `Active: v10.1` }) })] }), (0, Q.jsxs)(`div`, { className: `text-center sm:text-left`, children: [(0, Q.jsx)(`h1`, { className: `text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground`, children: `Release Notes & Changelog` }), (0, Q.jsx)(`p`, { className: `mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl`, children: `Chronological security milestones, virtualization upgrades, and architectural evolution of the Zero Impact Platform.` })] })] })] }), (0, Q.jsx)(`section`, { className: `py-12 sm:py-16 flex-1`, children: (0, Q.jsxs)(`div`, { className: `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8`, children: [(0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-emerald-500/40 bg-card p-6 sm:p-8 shadow-sm relative overflow-hidden`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-6`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-xl font-extrabold text-foreground`, children: `Version v10.1` }), (0, Q.jsxs)(`span`, { className: `text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5`, children: [(0, Q.jsx)(he, { className: `h-3.5 w-3.5` }), `Latest Release â€¢ Enterprise Hardening`] })] }), (0, Q.jsxs)(`div`, { className: `flex items-center gap-1.5 text-xs text-muted-foreground font-medium`, children: [(0, Q.jsx)(P, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { children: `October 2026` })] })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Adaptive Scope Virtualization & Extended Local Register Scalability:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Upgraded lexical boundary handling and transparent register federation. Large-scale scripts with arbitrary variable density and dense code paths execute with optimal memory mapping and zero frame degradation.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Ultra-Low Latency Execution Pipeline & Loop Optimization:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Refined micro-instruction scheduling and expanded regional lookup caches. Eliminates frame stuttering and execution spikes during heavy iterative computations and intense event callbacks.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Robust Asynchronous Context & Multi-Tier Lexical Binding:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Reinforced lexical environment decoupling across nested closures and asynchronous scheduling routines (task.spawn, task.delay). Preserves execution integrity across concurrent runtime tasks.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Silent Defensive Invariant & Fail-Closed Integrity Shield:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Enhanced runtime integrity guards now operate with completely opaque, silent fail-closed responses. Eradicates telemetry leakage and diagnostic surface vectors against automated instrumentation.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Polymorphic State Dispersion & Dynamic Encodings:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Comprehensive modernization of data representation and mathematical state transformations per build. Defeats static pattern scanners, heuristics, and automated extraction tools with zero static signatures.` })] })] })] })] }), (0, Q.jsxs)(`div`, { className: `space-y-6`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center justify-between border-b border-border/40 pb-2`, children: [(0, Q.jsx)(`h2`, { className: `text-sm font-bold uppercase tracking-wider text-muted-foreground`, children: `Previous Architecture Milestones` }), (0, Q.jsxs)(`button`, { onClick: () => n(!t), className: `inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold transition-colors`, children: [(0, Q.jsx)(`span`, { children: t ? `Collapse Previous Versions` : `View Previous Versions (v1.0 â€“ v10.0)` }), t ? (0, Q.jsx)(ne, { className: `h-3.5 w-3.5` }) : (0, Q.jsx)(j, { className: `h-3.5 w-3.5` })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version v10.0` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Previous Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `September 2026` })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Runtime Memory Optimization & Zero GC Thrashing:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Major enhancements to internal memory scheduling and instruction execution paths. Eliminates heap churn and memory allocations during routine operations, providing buttery smooth 60 FPS performance.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Decentralized Execution Flow:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Virtualization pipeline with non-linear execution mapping and dynamic modulo verification, completely eradicating centralized choke points.` })] })] })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version 5.6` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Previous Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Adaptive Execution Stream Encryption:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Upgraded core data serialization with dynamic per-build entropy mapping and non-linear mathematical stream reconstruction.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Multi-Tier Dynamic Virtualization Engine:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Decompiles high-level logical instructions into multi-stage state transitions and distributed execution pathways.` })] })] })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version 3.1` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Previous Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `State-Machine Graph Synthesis:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Compiles logical operations into structurally distinct execution state graphs per build to prevent static pattern matching.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Decentralized Prototype Profiles:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Function closures receive independent randomized dispatch vocabularies and isolated state domains.` })] })] })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version 3.0` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Previous Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Structural Execution Polymorphism:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Synthesizes randomized virtual machine topologies per compilation pass, raising the cost of automated semantic reconstruction.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Ephemeral In-Flight Asset Decoding:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Sensitive values are decoded strictly on-demand in-flight during active execution without centralized cache tables.` })] })] })] })] }), t && (0, Q.jsxs)(Q.Fragment, { children: [(0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version 2.0` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Previous Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsxs)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Variable-Width Stream Processing:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Instruction streams utilize variable execution widths and dynamic pointer progression, disrupting linear disassemblers.` })] })] }), (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Opaque State Register Encapsulation:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Local storage and variable references share polymorphic encapsulation structures to prevent shadow memory tracking.` })] })] })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm`, children: [(0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4 mb-5`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`span`, { className: `text-lg font-bold text-foreground`, children: `Version 1.0` }), (0, Q.jsx)(`span`, { className: `text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border`, children: `Initial Release` })] }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsx)(`div`, { className: `grid gap-4 text-xs sm:text-sm`, children: (0, Q.jsxs)(`div`, { className: `flex items-start gap-3`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-muted-foreground mt-1.5 shrink-0` }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsx)(`strong`, { className: `text-foreground`, children: `Zero Lua Virtual Machine Core:` }), (0, Q.jsx)(`span`, { className: `text-muted-foreground ml-1`, children: `Initial deployment of Zero Lua's client-side virtualization engine with multi-layer runtime defense.` })] })] }) })] })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-emerald-500/30 bg-card/60 p-8 text-center space-y-4`, children: [(0, Q.jsx)(`h3`, { className: `text-xl font-bold text-foreground`, children: `Ready to Protect Your Lua & Luau Scripts?` }), (0, Q.jsx)(`p`, { className: `text-sm text-muted-foreground max-w-xl mx-auto`, children: `Experience next-gen virtualization and anti-analysis shielding with 0% runtime lag.` }), (0, Q.jsxs)(`div`, { className: `flex flex-wrap items-center justify-center gap-3 pt-2`, children: [(0, Q.jsxs)(`button`, { onClick: () => e(`/obfuscator`), className: `glow-btn-emerald inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold text-black shadow-md shadow-emerald-500/20`, children: [(0, Q.jsx)(_e, { className: `h-4 w-4` }), (0, Q.jsx)(`span`, { children: `Open Obfuscator Compiler` })] }), (0, Q.jsxs)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `glow-card inline-flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted`, children: [(0, Q.jsx)(`span`, { children: `Join Discord Community` }), (0, Q.jsx)(F, { className: `h-3.5 w-3.5 text-muted-foreground` })] })] })] })] }) }), (0, Q.jsx)(`footer`, { className: `border-t border-border/40 py-8 bg-background/50 text-center text-xs text-muted-foreground`, children: (0, Q.jsxs)(`div`, { className: `max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, Q.jsx)(me, { className: `h-4 w-4 text-emerald-400` }), (0, Q.jsx)(`span`, { className: `font-bold text-foreground`, children: `Zero Lua` }), (0, Q.jsx)(`span`, { children: `â€¢ Ultra Security Virtualization` })] }), (0, Q.jsx)(`div`, { children: (0, Q.jsx)(`span`, { children: `Â© 2026 Zero Lua. All rights reserved.` }) })] }) })] }); }
function hx() { return null; }
function gx() { return null; }
function _x({ onNavigate: e }) {
    let [t, n] = (0, C.useState)(`protected`), [r, i] = (0, C.useState)(null);
    return (0, Q.jsxs)(`div`, { className: `min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500/20 selection:text-emerald-300`, children: [(0, Q.jsxs)(`section`, { className: `relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-border/40`, children: [(0, Q.jsx)(`div`, { className: `absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -z-10` }), (0, Q.jsxs)(`div`, { className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center`, children: [(0, Q.jsxs)(`div`, { className: `glow-pill inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400 mb-6 shadow-sm cursor-default`, children: [(0, Q.jsx)(he, { className: `h-3.5 w-3.5 animate-pulse` }), (0, Q.jsx)(`span`, { children: `Zero Lua VM Engine â€¢ Next-Gen Virtualization` })] }), (0, Q.jsxs)(`h1`, { className: `text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto text-balance leading-[1.15]`, children: [`Next-Generation `, (0, Q.jsx)(`span`, { className: `text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]`, children: `Lua & Luau` }), ` Virtualization Engine`] }), (0, Q.jsx)(`p`, { className: `mt-5 text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed`, children: `Protect proprietary Roblox and Lua 5.1 scripts against dynamic metatable dumpers, AST emulators, and reverse engineering with an adaptive performance profile.` }), (0, Q.jsxs)(`div`, { className: `mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto sm:max-w-none`, children: [(0, Q.jsxs)(`button`, { onClick: () => e(`/obfuscator`), className: `glow-btn-emerald w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-black shadow-lg`, children: [(0, Q.jsx)(_e, { className: `h-4 w-4` }), (0, Q.jsx)(`span`, { children: `Start Obfuscating` }), (0, Q.jsx)(k, { className: `h-4 w-4` })] }), (0, Q.jsxs)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `glow-card w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-card/60 px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-muted`, children: [(0, Q.jsx)(`span`, { children: `Join Discord Community` }), (0, Q.jsx)(F, { className: `h-4 w-4 text-muted-foreground` })] })] }), (0, Q.jsxs)(`div`, { className: `mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 max-w-3xl mx-auto pt-6 border-t border-border/40 text-left`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2.5`, children: [(0, Q.jsx)(M, { className: `h-4 w-4 text-emerald-400 shrink-0` }), (0, Q.jsx)(`span`, { className: `text-xs sm:text-sm text-muted-foreground font-medium`, children: `100% Client-Side Privacy` })] }), (0, Q.jsxs)(`div`, { className: `flex items-center gap-2.5`, children: [(0, Q.jsx)(M, { className: `h-4 w-4 text-emerald-400 shrink-0` }), (0, Q.jsx)(`span`, { className: `text-xs sm:text-sm text-muted-foreground font-medium`, children: `Adaptive Runtime Profile` })] }), (0, Q.jsxs)(`div`, { className: `flex items-center gap-2.5 col-span-2 sm:col-span-1`, children: [(0, Q.jsx)(M, { className: `h-4 w-4 text-emerald-400 shrink-0` }), (0, Q.jsx)(`span`, { className: `text-xs sm:text-sm text-muted-foreground font-medium`, children: `Active Dumper Defense` })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card mt-14 max-w-4xl mx-auto text-left rounded-2xl border border-border/60 bg-card shadow-2xl overflow-hidden`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center justify-between border-b border-border/40 px-4 py-3 bg-muted/40`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, Q.jsx)(`div`, { className: `h-3 w-3 rounded-full bg-red-500/80` }), (0, Q.jsx)(`div`, { className: `h-3 w-3 rounded-full bg-yellow-500/80` }), (0, Q.jsx)(`div`, { className: `h-3 w-3 rounded-full bg-green-500/80` }), (0, Q.jsx)(`span`, { className: `ml-2 text-xs font-mono text-muted-foreground hidden sm:inline`, children: `preview_demo.lua` })] }), (0, Q.jsxs)(`div`, { className: `flex items-center rounded-lg border border-border/60 bg-background p-0.5 text-xs font-medium`, children: [(0, Q.jsx)(`button`, { onClick: () => n(`source`), className: `px-3 py-1 rounded-md transition-colors ${t === `source` ? `bg-muted text-foreground font-semibold` : `text-muted-foreground hover:text-foreground`}`, children: `Raw Source` }), (0, Q.jsxs)(`button`, { onClick: () => n(`protected`), className: `px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${t === `protected` ? `bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20` : `text-muted-foreground hover:text-foreground`}`, children: [(0, Q.jsx)(me, { className: `h-3 w-3 text-emerald-400` }), (0, Q.jsx)(`span`, { children: `Zero Lua VM` })] })] })] }), (0, Q.jsx)(`div`, { className: `p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#0d1117] text-zinc-300`, children: (0, Q.jsx)(`pre`, { children: (0, Q.jsx)(`code`, { children: t === `source` ? `-- Original Source Code
local Players = game:GetService("Players")
local LocalPlayer = Players.LocalPlayer
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local function initializeHub()
    local config = {
        name = "Premium Hub",
        version = "2.4.0",
        enabled = true
    }
    
    print("Welcome " .. LocalPlayer.Name)
    return config
end

return initializeHub()` : `--[[
 ________  _______   ________  ________     ___       ___  ___  ________    
|\\_____  \\|\\  ___ \\ |\\   __  \\|\\   __  \\   |\\  \\     |\\  \\|\\  \\|\\   __  \\   
 \\|___/  /\\ \\   __/|\\ \\  |\\  \\ \\  |\\  \\  \\ \\  \\    \\ \\  \\\\\\  \\ \\  |\\  \\  
     /  / /\\ \\  \\_|/_\\ \\   _  _\\ \\  \\\\\\  \\  \\ \\  \\    \\ \\  \\\\\\  \\ \\   __  \\ 
    /  /_/__\\ \\  \\_|\\ \\ \\  \\\\  \\\\ \\  \\\\\\  \\  \\ \\  \\____\\ \\  \\\\\\  \\ \\  \\ \\  \\ 
   |\\________\\ \\_______\\ \\__\\\\ _\\\\ \\_______\\  \\ \\_______\\ \\_______\\ \\__\\ \\__\\
    \\|_______|\\|_______|\\|__|\\|__|\\|_______|   \\|_______|\\|_______|\\|__|\\|__|

               [ ZERO LUA v10.1 ]  â€”  https://zerolua.pages.dev
--]]

return((function(...)local va=type or(_G and _G.type) or function(va)return"table";end;local vb=(getgenv and(((va(getgenv)=="function" and getgenv()) or(va(getgenv)=="table" and getgenv)))) or(getfenv and(((va(getfenv)=="function" and((pcall(getfenv,0) and getfenv(0) or pcall(getfenv) and getfenv()))) or(va(getfenv)=="table" and getfenv)))) or _ENV or _G or{};local function vc(va,vb,vd)if not va then return;end;vb=vb or 1;vd=vd or(va and((va.n or#va))) or 0;if vb>vd then return;end;local ve=unpack or(table and table.unpack) or(_G and((_G.unpack or(_G.table and _G.table.unpack))));if ve then return ve(va,vb,vd);end;...return vv(vx,vw,vb,{},nil,...);end))(...)` }) }) })] })] })] }), (0, Q.jsx)(`section`, { id: `features`, className: `py-16 sm:py-24 border-b border-border/40`, children: (0, Q.jsxs)(`div`, { className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`, children: [(0, Q.jsxs)(`div`, { className: `text-center max-w-3xl mx-auto mb-12 sm:mb-16`, children: [(0, Q.jsx)(`h2`, { className: `text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2`, children: `Security Architecture` }), (0, Q.jsx)(`p`, { className: `text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground`, children: `Multi-Layered Armor Against Modern Exploits` }), (0, Q.jsx)(`p`, { className: `mt-3 text-sm sm:text-base text-muted-foreground text-balance`, children: `Zero Lua replaces vulnerable plaintext structures with dynamic virtual execution, environment guards, and intelligent anti-analysis defenses.` })] }), (0, Q.jsxs)(`div`, { className: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`, children: [(0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(be, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `Dynamic Anti-Dumper Defense` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `Actively detects runtime metatable proxies and hook trackers, neutralizing reverse-engineering attempts with automated decoy mitigation.` })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(ie, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `Custom VM Virtualization` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `Compiles AST logic into an encrypted rolling binary stream. Features randomized opcode instruction sets and encrypted string pools, leaving zero readable structures in the output file.` })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(me, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `Anti-Tamper & Hook Integrity` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `Validates the execution environment in real time, detecting modified globals, debugger attachments, and injected wrapper functions to prevent runtime tampering.` })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(A, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `Steganographic AI Prompt Shields` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `Embeds invisible zero-width security directives designed to deter automated AI deobfuscation and LLM-assisted reverse-engineering prompts.` })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(oe, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `Roblox & Luau Optimized` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `Tuned for Roblox and complex UI libraries with adaptive handling for loop-heavy functions. Compatibility and frame-time behavior should be verified against each production script.` })] }), (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-border/60 bg-card p-6 shadow-sm`, children: [(0, Q.jsx)(`div`, { className: `flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-5 shadow-sm`, children: (0, Q.jsx)(ce, { className: `h-5 w-5` }) }), (0, Q.jsx)(`h3`, { className: `text-base font-bold text-foreground`, children: `100% Client-Side Privacy` }), (0, Q.jsx)(`p`, { className: `mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed`, children: `All compilation is performed locally in your browser through WebAssembly workers. Your private algorithms and tokens are never sent to or stored on any server.` })] })] })] }) }), (0, Q.jsx)(`section`, { id: `why-zero`, className: `py-16 sm:py-24 border-b border-border/40 bg-muted/20`, children: (0, Q.jsxs)(`div`, { className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`, children: [(0, Q.jsxs)(`div`, { className: `text-center max-w-3xl mx-auto mb-12 sm:mb-16`, children: [(0, Q.jsx)(`h2`, { className: `text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2`, children: `Why Zero Lua` }), (0, Q.jsx)(`p`, { className: `text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground`, children: `How Zero Lua Compares` }), (0, Q.jsx)(`p`, { className: `mt-3 text-sm sm:text-base text-muted-foreground`, children: `See why script developers rely on Zero Lua over outdated minifiers and generic obfuscators.` })] }), (0, Q.jsx)(`div`, { className: `glow-card max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-sm`, children: (0, Q.jsxs)(`table`, { className: `w-full text-left text-xs sm:text-sm`, children: [(0, Q.jsx)(`thead`, { className: `border-b border-border/40 bg-muted/50 text-muted-foreground font-semibold`, children: (0, Q.jsxs)(`tr`, { children: [(0, Q.jsx)(`th`, { className: `p-4 sm:p-5`, children: `Protection Capability` }), (0, Q.jsx)(`th`, { className: `p-4 sm:p-5 text-emerald-400 font-bold`, children: `Zero Lua` }), (0, Q.jsx)(`th`, { className: `p-4 sm:p-5`, children: `Generic Obfuscators` }), (0, Q.jsx)(`th`, { className: `p-4 sm:p-5`, children: `Basic Minifiers` })] }) }), (0, Q.jsxs)(`tbody`, { className: `divide-y divide-border/40`, children: [(0, Q.jsxs)(`tr`, { className: `hover:bg-muted/30 transition-colors`, children: [(0, Q.jsx)(`td`, { className: `p-4 sm:p-5 font-medium text-foreground`, children: `Dynamic Anti-Dumper Defense (Runtime Hook Neutralizer)` }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-emerald-400 font-semibold`, children: [(0, Q.jsx)(M, { className: `inline h-4 w-4 mr-1 text-emerald-400` }), ` Active Trap`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` Easily Traced`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` None`] })] }), (0, Q.jsxs)(`tr`, { className: `hover:bg-muted/30 transition-colors`, children: [(0, Q.jsx)(`td`, { className: `p-4 sm:p-5 font-medium text-foreground`, children: `VM Rolling Cipher Stream` }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-emerald-400 font-semibold`, children: [(0, Q.jsx)(M, { className: `inline h-4 w-4 mr-1 text-emerald-400` }), ` Full Encryption`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` Plain Bytecode Array`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` None`] })] }), (0, Q.jsxs)(`tr`, { className: `hover:bg-muted/30 transition-colors`, children: [(0, Q.jsx)(`td`, { className: `p-4 sm:p-5 font-medium text-foreground`, children: `Randomized Opcode Instruction Sets` }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-emerald-400 font-semibold`, children: [(0, Q.jsx)(M, { className: `inline h-4 w-4 mr-1 text-emerald-400` }), ` Per-Build Unique`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` Static Numbers`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` None`] })] }), (0, Q.jsxs)(`tr`, { className: `hover:bg-muted/30 transition-colors`, children: [(0, Q.jsx)(`td`, { className: `p-4 sm:p-5 font-medium text-foreground`, children: `Steganographic AI Prompt Shields` }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-emerald-400 font-semibold`, children: [(0, Q.jsx)(M, { className: `inline h-4 w-4 mr-1 text-emerald-400` }), ` Included`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` None`] }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: [(0, Q.jsx)(N, { className: `inline h-4 w-4 mr-1 text-rose-500/70` }), ` None`] })] }), (0, Q.jsxs)(`tr`, { className: `hover:bg-muted/30 transition-colors`, children: [(0, Q.jsx)(`td`, { className: `p-4 sm:p-5 font-medium text-foreground`, children: `Client-Side Privacy (No Server Upload)` }), (0, Q.jsxs)(`td`, { className: `p-4 sm:p-5 text-emerald-400 font-semibold`, children: [(0, Q.jsx)(M, { className: `inline h-4 w-4 mr-1 text-emerald-400` }), ` 100% In-Browser`] }), (0, Q.jsx)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: `Server Dependent` }), (0, Q.jsx)(`td`, { className: `p-4 sm:p-5 text-muted-foreground`, children: `Varies` })] })] })] }) })] }) }), (0, Q.jsx)(`section`, { className: `py-16 sm:py-20 border-b border-border/40 bg-card/10`, children: (0, Q.jsx)(`div`, { className: `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8`, children: (0, Q.jsxs)(`div`, { className: `glow-card rounded-2xl border border-emerald-500/30 bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6`, children: [(0, Q.jsxs)(`div`, { className: `space-y-2`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2.5`, children: [(0, Q.jsx)(`span`, { className: `text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full`, children: `Latest Release: v5.2` }), (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground font-medium`, children: `August 2026` })] }), (0, Q.jsx)(`h3`, { className: `text-xl sm:text-2xl font-bold text-foreground`, children: `Advanced Virtualization & Execution Armor` }), (0, Q.jsx)(`p`, { className: `text-xs sm:text-sm text-muted-foreground max-w-xl`, children: `Zero Lua uses adaptive execution stream encryption, decentralized volatile state, and anti-analysis checks while managing the runtime cost of virtualization.` })] }), (0, Q.jsxs)(`button`, { onClick: () => e(`/changelog`), className: `glow-card inline-flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted shrink-0 transition-colors`, children: [(0, Q.jsx)(`span`, { children: `Explore Changelog` }), (0, Q.jsx)(te, { className: `h-3.5 w-3.5 text-emerald-400` })] })] }) }) }), (0, Q.jsx)(`section`, { id: `faq`, className: `py-16 sm:py-24 border-b border-border/40`, children: (0, Q.jsxs)(`div`, { className: `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8`, children: [(0, Q.jsxs)(`div`, { className: `text-center mb-12 sm:mb-16`, children: [(0, Q.jsx)(`h2`, { className: `text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2`, children: `Frequently Asked Questions` }), (0, Q.jsx)(`p`, { className: `text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground`, children: `Everything You Need to Know` })] }), (0, Q.jsx)(`div`, { className: `space-y-4`, children: [{ q: `Does Zero Lua cause any frame drops or execution lag in games?`, a: `Virtualization adds runtime cost. Zero Lua detects larger loop-heavy programs and applies a lower-overhead protected path, but frame callbacks and frequent polling loops should still be profiled in Roblox before release.` }, { q: `Is my script uploaded or stored on any external server?`, a: `Never. 100% of the obfuscation and compilation process occurs locally in your browser via isolated WebAssembly and Web Workers. Your source code and IP never leave your local device.` }, { q: `Does it support modern GUI frameworks like Fluent, Rayfield, and Maclib?`, a: `Yes. Zero Lua provides 100% semantics preservation, fully supporting method calling with self (:), nested multi-tier closure upvalues, metatables, buffer operations, and Luau compound assignments.` }, { q: `How does the Anti-Dumper defense handle automated reverse engineering tools?`, a: `Zero Lua actively inspects the execution environment for metatable proxies, function wrappers, and dynamic tracing hooks. If an unauthorized tracer or hook logger is detected, the tracer's output buffer is instantly neutralized with adaptive decoy mitigation.` }].map((e, t) => (0, Q.jsxs)(`div`, { className: `glow-card rounded-xl border border-border/60 bg-card overflow-hidden`, children: [(0, Q.jsxs)(`button`, { onClick: () => i(r === t ? null : t), className: `flex w-full items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-foreground focus:outline-none`, children: [(0, Q.jsx)(`span`, { children: e.q }), (0, Q.jsx)(te, { className: `h-4 w-4 text-muted-foreground transition-transform duration-200 ${r === t ? `rotate-90 text-emerald-400` : ``}` })] }), r === t && (0, Q.jsx)(`div`, { className: `px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-3`, children: e.a })] }, t)) })] }) }), (0, Q.jsx)(`section`, { className: `py-16 sm:py-20 relative overflow-hidden`, children: (0, Q.jsx)(`div`, { className: `max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center`, children: (0, Q.jsxs)(`div`, { className: `glow-card rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-8 sm:p-14 relative overflow-hidden`, children: [(0, Q.jsx)(`div`, { className: `absolute -top-24 -right-24 w-60 h-60 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none` }), (0, Q.jsx)(`h2`, { className: `text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground`, children: `Ready to Protect Your Lua & Luau Scripts?` }), (0, Q.jsx)(`p`, { className: `mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto`, children: `Obfuscate your code instantly in your browser with zero setup, zero tracking, and maximum security.` }), (0, Q.jsxs)(`div`, { className: `mt-8 flex flex-col sm:flex-row items-center justify-center gap-3`, children: [(0, Q.jsxs)(`button`, { onClick: () => e(`/obfuscator`), className: `glow-btn-emerald w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-black shadow-lg`, children: [(0, Q.jsx)(_e, { className: `h-4 w-4` }), (0, Q.jsx)(`span`, { children: `Start Obfuscating` })] }), (0, Q.jsxs)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `glow-card w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-muted`, children: [(0, Q.jsx)(`span`, { children: `Join Official Discord` }), (0, Q.jsx)(F, { className: `h-4 w-4 text-muted-foreground` })] })] })] }) }) }), (0, Q.jsx)(hx, {}), (0, Q.jsx)(gx, {}), (0, Q.jsx)(`footer`, { className: `border-t border-border/40 py-8 bg-muted/10`, children: (0, Q.jsxs)(`div`, { className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, Q.jsx)(me, { className: `h-4 w-4 text-emerald-400` }), (0, Q.jsx)(`span`, { className: `font-semibold text-foreground`, children: `Zero Lua` }), (0, Q.jsx)(`span`, { children: `â€¢ Ultra Security Lua & Luau Virtualization` })] }), (0, Q.jsxs)(`div`, { className: `flex items-center gap-6`, children: [(0, Q.jsx)(`button`, { onClick: () => e(`/obfuscator`), className: `hover:text-foreground transition-colors`, children: `Obfuscator` }), (0, Q.jsx)(`button`, { onClick: () => e(`/changelog`), className: `hover:text-foreground transition-colors`, children: `Changelog` }), (0, Q.jsx)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `hover:text-emerald-400 transition-colors`, children: `Discord` })] })] }) })] });
}
function vx({ currentPath: e, onNavigate: t }) { let [n, r] = (0, C.useState)(!1), i = (e, n) => { n && n.preventDefault(), t(e), r(!1); }, a = (n, i) => { if (i.preventDefault(), e !== `/`)
    t(`/`), setTimeout(() => { let e = document.getElementById(n); e && e.scrollIntoView({ behavior: `smooth` }); }, 100);
else {
    let e = document.getElementById(n);
    e && e.scrollIntoView({ behavior: `smooth` });
} r(!1); }; return (0, Q.jsxs)(`header`, { className: `sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md`, children: [(0, Q.jsxs)(`div`, { className: `max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8`, children: [(0, Q.jsxs)(`button`, { onClick: () => t(`/`), className: `flex items-center gap-2.5 transition-opacity hover:opacity-90 text-left focus:outline-none`, children: [(0, Q.jsx)(`div`, { className: `flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shadow-sm`, children: (0, Q.jsx)(me, { className: `h-5 w-5 text-emerald-400` }) }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-1.5 font-bold tracking-tight text-foreground text-base`, children: [(0, Q.jsx)(`span`, { children: `Zero` }), (0, Q.jsx)(`span`, { className: `text-emerald-400`, children: `Lua` }), (0, Q.jsx)(`span`, { className: `text-[10px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full`, children: `v10.1` })] }), (0, Q.jsx)(`p`, { className: `text-[11px] text-muted-foreground hidden sm:block`, children: `Ultra Security Virtualization` })] })] }), (0, Q.jsxs)(`nav`, { className: `hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground`, children: [(0, Q.jsx)(`a`, { href: `#features`, onClick: e => a(`features`, e), className: `hover:text-foreground transition-colors`, children: `Features` }), (0, Q.jsx)(`a`, { href: `#security`, onClick: e => a(`security`, e), className: `hover:text-foreground transition-colors`, children: `Security` }), (0, Q.jsx)(`a`, { href: `#why-zero`, onClick: e => a(`why-zero`, e), className: `hover:text-foreground transition-colors`, children: `Why Zero Lua` }), (0, Q.jsxs)(`button`, { onClick: () => i(`/changelog`), className: `hover:text-foreground transition-colors flex items-center gap-1.5 focus:outline-none`, children: [(0, Q.jsx)(`span`, { children: `Changelog` }), (0, Q.jsx)(`span`, { className: `text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30`, children: `v10.1` })] }), (0, Q.jsx)(`a`, { href: `#faq`, onClick: e => a(`faq`, e), className: `hover:text-foreground transition-colors`, children: `FAQ` }), (0, Q.jsxs)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `flex items-center gap-1 hover:text-emerald-400 transition-colors`, children: [`Discord`, (0, Q.jsx)(F, { className: `h-3 w-3` })] })] }), (0, Q.jsxs)(`div`, { className: `hidden sm:flex items-center gap-3`, children: [e === `/` ? null : (0, Q.jsx)(`button`, { onClick: () => t(`/`), className: `glow-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground rounded-lg border border-border/40`, children: `Back to Home` }), (0, Q.jsxs)(`button`, { onClick: () => t(`/obfuscator`), className: `glow-btn-emerald inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-black shadow-sm`, children: [(0, Q.jsx)(_e, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { children: `Start Obfuscating` })] })] }), (0, Q.jsxs)(`div`, { className: `flex sm:hidden items-center gap-2`, children: [(0, Q.jsxs)(`button`, { onClick: () => t(`/obfuscator`), className: `glow-btn-emerald inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-bold text-black`, children: [(0, Q.jsx)(he, { className: `h-3 w-3` }), (0, Q.jsx)(`span`, { children: `Start` })] }), (0, Q.jsx)(`button`, { onClick: () => r(!n), className: `p-2 text-muted-foreground hover:text-foreground rounded-lg border border-border/40 focus:outline-none glow-card`, "aria-label": `Toggle Menu`, children: n ? (0, Q.jsx)(ye, { className: `h-5 w-5` }) : (0, Q.jsx)(le, { className: `h-5 w-5` }) })] })] }), n && (0, Q.jsxs)(`div`, { className: `sm:hidden border-b border-border/60 bg-background/95 backdrop-blur-lg px-4 pt-3 pb-5 space-y-3`, children: [(0, Q.jsxs)(`nav`, { className: `flex flex-col space-y-2 text-sm font-medium`, children: [(0, Q.jsx)(`a`, { href: `#features`, onClick: e => a(`features`, e), className: `px-2 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors`, children: `Features` }), (0, Q.jsx)(`a`, { href: `#security`, onClick: e => a(`security`, e), className: `px-2 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors`, children: `Security` }), (0, Q.jsx)(`a`, { href: `#why-zero`, onClick: e => a(`why-zero`, e), className: `px-2 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors`, children: `Why Zero Lua` }), (0, Q.jsxs)(`button`, { onClick: () => i(`/changelog`), className: `px-2 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex items-center justify-between w-full text-left`, children: [(0, Q.jsx)(`span`, { children: `Changelog` }), (0, Q.jsx)(`span`, { className: `text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30`, children: `v10.1` })] }), (0, Q.jsx)(`a`, { href: `#faq`, onClick: e => a(`faq`, e), className: `px-2 py-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors`, children: `FAQ` }), (0, Q.jsxs)(`a`, { href: `https://dsc.gg/zeroimpact`, target: `_blank`, rel: `noopener noreferrer`, className: `px-2 py-2 rounded-md hover:bg-muted flex items-center justify-between text-emerald-400 font-semibold`, children: [(0, Q.jsx)(`span`, { children: `Join Discord Community` }), (0, Q.jsx)(F, { className: `h-4 w-4` })] })] }), (0, Q.jsx)(`div`, { className: `pt-2 border-t border-border/40`, children: (0, Q.jsxs)(`button`, { onClick: () => i(`/obfuscator`), className: `glow-btn-emerald w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-500 py-2.5 text-xs font-bold text-black shadow`, children: [(0, Q.jsx)(_e, { className: `h-4 w-4` }), (0, Q.jsx)(`span`, { children: `Start Obfuscating` })] }) })] })] }); }
function yx({ className: e, type: t, ...n }) { return (0, Q.jsx)(`input`, { type: t, "data-slot": `input`, className: vf(`h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30`, `focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`, `aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40`, e), ...n }); }
function bx({ className: e, ...t }) { return (0, Q.jsx)(Yv, { "data-slot": `label`, className: vf(`flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50`, e), ...t }); }
function xx({ ...e }) { return (0, Q.jsx)(vy, { "data-slot": `select`, ...e }); }
function Sx({ ...e }) { return (0, Q.jsx)(Sy, { "data-slot": `select-value`, ...e }); }
function Cx({ className: e, size: t = `default`, children: n, ...r }) { return (0, Q.jsxs)(by, { "data-slot": `select-trigger`, "data-size": t, className: vf(`flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground`, e), ...r, children: [n, (0, Q.jsx)(Cy, { asChild: !0, children: (0, Q.jsx)(j, { className: `size-4 opacity-50` }) })] }); }
function wx({ className: e, children: t, position: n = `item-aligned`, align: r = `center`, ...i }) { return (0, Q.jsx)(Ey, { children: (0, Q.jsxs)(Oy, { "data-slot": `select-content`, className: vf(`relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95`, n === `popper` && `data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1`, e), position: n, align: r, ...i, children: [(0, Q.jsx)(Ex, {}), (0, Q.jsx)(By, { className: vf(`p-1`, n === `popper` && `h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1`), children: t }), (0, Q.jsx)(Dx, {})] }) }); }
function Tx({ className: e, children: t, ...n }) { return (0, Q.jsxs)(Ky, { "data-slot": `select-item`, className: vf(`relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2`, e), ...n, children: [(0, Q.jsx)(`span`, { "data-slot": `select-item-indicator`, className: `absolute right-2 flex size-3.5 items-center justify-center`, children: (0, Q.jsx)(Xy, { children: (0, Q.jsx)(ee, { className: `size-4` }) }) }), (0, Q.jsx)(Jy, { children: t })] }); }
function Ex({ className: e, ...t }) { return (0, Q.jsx)(Qy, { "data-slot": `select-scroll-up-button`, className: vf(`flex cursor-default items-center justify-center py-1`, e), ...t, children: (0, Q.jsx)(ne, { className: `size-4` }) }); }
function Dx({ className: e, ...t }) { return (0, Q.jsx)(eb, { "data-slot": `select-scroll-down-button`, className: vf(`flex cursor-default items-center justify-center py-1`, e), ...t, children: (0, Q.jsx)(j, { className: `size-4` }) }); }
var Ox = (e, t, n, r, i, a, o, s) => { let c = document.documentElement, l = [`light`, `dark`]; function u(t) { (Array.isArray(e) ? e : [e]).forEach(e => { let n = e === `class`, r = n && a ? i.map(e => a[e] || e) : i; n ? (c.classList.remove(...r), c.classList.add(a && a[t] ? a[t] : t)) : c.setAttribute(e, t); }), d(t); } function d(e) { s && l.includes(e) && (c.style.colorScheme = e); } function f() { return window.matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`; } if (r)
    u(r);
else
    try {
        let e = localStorage.getItem(t) || n;
        u(o && e === `system` ? f() : e);
    }
    catch { } }, kx = C.createContext(void 0), Ax = { setTheme: e => { }, themes: [] }, jx = () => C.useContext(kx) ?? Ax;
C.memo(({ forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: i, defaultTheme: a, value: o, themes: s, nonce: c, scriptProps: l }) => { let u = JSON.stringify([n, t, a, e, s, o, r, i]).slice(1, -1); return C.createElement(`script`, { ...l, suppressHydrationWarning: !0, nonce: typeof window > `u` ? c : ``, dangerouslySetInnerHTML: { __html: `(${Ox.toString()})(${u})` } }); });
var Mx = ({ ...e }) => { let { theme: t = `system` } = jx(); return (0, Q.jsx)(et, { theme: t, className: `toaster group`, icons: { success: (0, Q.jsx)(M, { className: `size-4` }), info: (0, Q.jsx)(L, { className: `size-4` }), warning: (0, Q.jsx)(ve, { className: `size-4` }), error: (0, Q.jsx)(ue, { className: `size-4` }), loading: (0, Q.jsx)(se, { className: `size-4 animate-spin` }) }, style: { "--normal-bg": `var(--popover)`, "--normal-text": `var(--popover-foreground)`, "--normal-border": `var(--border)`, "--border-radius": `var(--radius)` }, ...e }); };
function Nx({ className: e, size: t = `default`, ...n }) { return (0, Q.jsx)(yb, { "data-slot": `switch`, "data-size": t, className: vf(`peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80`, e), ...n, children: (0, Q.jsx)(xb, { "data-slot": `switch-thumb`, className: vf(`pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground`) }) }); }
function Px({ delayDuration: e = 0, ...t }) { return (0, Q.jsx)(ax, { "data-slot": `tooltip-provider`, delayDuration: e, ...t }); }
function Fx({ ...e }) { return (0, Q.jsx)(ox, { "data-slot": `tooltip`, ...e }); }
function Ix({ ...e }) { return (0, Q.jsx)(sx, { "data-slot": `tooltip-trigger`, ...e }); }
function Lx({ className: e, sideOffset: t = 0, children: n, ...r }) { return (0, Q.jsx)(cx, { children: (0, Q.jsxs)(lx, { "data-slot": `tooltip-content`, sideOffset: t, className: vf(`z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95`, e), ...r, children: [n, (0, Q.jsx)(ux, { className: `z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground` })] }) }); }
var Rx = [`Zero Lua`], zx = [`Lua51`, `LuaU`], Bx = `local message = "Hello, World!"
print(message)
`, Vx = 9e4;
function Hx() { let e = new Uint8Array(32); return crypto.getRandomValues(e), Array.from(e, e => e.toString(16).padStart(2, `0`)).join(``); }
function Ux(e) { let t = new Blob([e], { type: `text/x-lua;charset=utf-8` }), n = URL.createObjectURL(t), r = document.createElement(`a`); r.href = n, r.download = `zerolua.obfuscated.lua`, r.click(), URL.revokeObjectURL(n); }
function Wx(e) { let t = e.filename && e.lineno ? ` (${e.filename}:${e.lineno}:${e.colno})` : ``; return `${e.error instanceof Error ? `${e.error.name}: ${e.error.message}${e.error.stack ? `\n${e.error.stack}` : ``}` : e.message || `Worker crashed while processing the request.`}${t}`; }
function Gx(e) { let t = new TextEncoder().encode(e), n = ``; for (let e of t)
    n += String.fromCharCode(e); return btoa(n).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/g, ``); }
function Kx(e) { let t = e.replace(/-/g, `+`).replace(/_/g, `/`), n = `=`.repeat((4 - t.length % 4) % 4), r = atob(t + n), i = Uint8Array.from(r, e => e.charCodeAt(0)); return new TextDecoder().decode(i); }
function qx(e) { let t = 2166136261; for (let n = 0; n < e.length; n += 1)
    t ^= e.charCodeAt(n), t = Math.imul(t, 16777619); return `fnv1a32:${(t >>> 0).toString(16).padStart(8, `0`)}`; }
async function Jx(e) { if (!crypto.subtle)
    return qx(e); let t = new TextEncoder().encode(e), n = await crypto.subtle.digest(`SHA-256`, t); return Array.from(new Uint8Array(n), e => e.toString(16).padStart(2, `0`)).join(``); }
function Yx() { let [e, t] = (0, C.useState)(() => { if (typeof window < `u`) {
    let e = window.location.hash.slice(1) || `/obfuscator`;
    if (e === `/changelog` || e === `/changelog/`)
        return `/changelog`;
    if (e === `/obfuscator` || e === `/obfuscator/` || window.location.search.includes(`share=`))
        return `/obfuscator`;
} return `/`; }), [n, r] = (0, C.useState)(`input`), i = e => { t(e), typeof window < `u` && (window.history.pushState({}, ``, `#` + e), window.scrollTo({ top: 0, behavior: `smooth` })); }; (0, C.useEffect)(() => { let e = () => { let e = window.location.hash.slice(1) || `/obfuscator`; e === `/changelog` || e === `/changelog/` ? t(`/changelog`) : e === `/obfuscator` || e === `/obfuscator/` || window.location.search.includes(`share=`) ? t(`/obfuscator`) : t(`/`); }; return window.addEventListener(`popstate`, e), () => window.removeEventListener(`popstate`, e); }, []); let [a, o] = (0, C.useState)(Bx), [s, c] = (0, C.useState)(``), [l, u] = (0, C.useState)(`Zero Lua`), [d, f] = (0, C.useState)(`LuaU`), [p, m] = (0, C.useState)(!1), [h, g] = (0, C.useState)(Hx), [_, v] = (0, C.useState)([]), [y, b] = (0, C.useState)(`idle`), [x, S] = (0, C.useState)(!1), [w, T] = (0, C.useState)(null), E = (0, C.useRef)(null), D = (0, C.useRef)(0), O = (0, C.useRef)(``), k = (0, C.useRef)(!1), A = (0, C.useRef)(new Set); function j(e) { for (let t of A.current)
    t(Error(e)); A.current.clear(); } function te(e) { e.addEventListener(`error`, e => { let t = Wx(e); console.error(`Prometheus worker error event:`, e), console.error(`Prometheus worker detail:`, t), j(t), b(`idle`), v(e => [...e, { level: `error`, message: t }]), ze.error(`Worker error`), E.current?.terminate(), E.current = null; }), e.addEventListener(`messageerror`, e => { console.error(`Prometheus worker message error:`, e), j(`Worker message decode failed.`), b(`idle`), v(e => [...e, { level: `error`, message: `Worker message decode failed.` }]), ze.error(`Worker message error`), E.current?.terminate(), E.current = null; }); } function ne() { let e = new Worker(globalThis.__embeddedWorkerURL, { type: "module" }); return E.current = e, te(e), e; } function M() { y !== `idle` && (j(`Execution stopped by user.`), E.current?.terminate(), E.current = null, ne(), b(`idle`), v(e => [...e, { level: `warn`, message: `Execution stopped by user.` }]), ze(`Execution stopped`)); } (0, C.useEffect)(() => { let e = globalThis.__embeddedWorkerURL; return O.current = e, ne(), () => { E.current?.terminate(), E.current = null; }; }, []); let N = s.trim().length > 0, P = y !== `idle`, ie = y === `obfuscate`, F = y === `run-input`, L = y === `run-output`; async function oe(e) { try {
    let t = E.current;
    return (t ||= ne(), new Promise((n, r) => { let i = !1, a = e => { i || (i = !0, window.clearTimeout(s), t?.removeEventListener(`message`, c), A.current.delete(o), e()); }, o = e => a(() => r(e)), s = window.setTimeout(() => { o(Error(`Worker timed out before returning a result.`)); }, Vx), c = t => { let r = t.data; if (r.id === e.id) {
        if (r.type === `log`) {
            v(e => [...e, r.log]);
            return;
        }
        r.type === `result` && a(() => n(r.result));
    } }; A.current.add(o), t?.addEventListener(`message`, c), t?.postMessage(e); }).catch(e => ({ ok: !1, error: e instanceof Error ? e.message : String(e), logs: [] })));
}
catch (e) {
    return { ok: !1, error: e instanceof Error ? e.message : String(e), logs: [] };
} } async function ce(e) { if (!(P && !e)) {
    b(`obfuscate`);
    try {
        v([]);
        let t = ++D.current, n = e?.options ?? { source: a, preset: l, luaVersion: d, prettyPrint: p, seed: h }, r = await oe({ id: t, action: `obfuscate`, options: { source: n.source, filename: `browser-input.lua`, preset: n.preset, luaVersion: n.luaVersion, prettyPrint: n.prettyPrint, seed: n.seed } });
        if (v(r.logs), r.ok) {
            let t = await Jx(r.output);
            if (T({ source: n.source, preset: n.preset, luaVersion: n.luaVersion, prettyPrint: n.prettyPrint, seed: n.seed, outputHash: t }), c(r.output), g(Hx()), typeof e?.sharedOutputHash == `string`) {
                if (t !== e.sharedOutputHash) {
                    c(``), v(e => [...e, { level: `error`, message: `This shared link was generated using an older version of Zero Lua and no longer produces the intended obfuscated result.` }]), ze.error(`Shared link hash mismatch`);
                    return;
                }
                ze.success(`Shared link loaded`);
                return;
            }
            ze.success(`Obfuscation complete`);
            return;
        }
        T({ source: n.source, preset: n.preset, luaVersion: n.luaVersion, prettyPrint: n.prettyPrint, seed: n.seed, outputHash: null }), c(``), v([...r.logs, { level: `error`, message: r.error }]), ze.error(`Obfuscation failed`);
    }
    catch (e) {
        let t = e instanceof Error ? e.message : String(e);
        c(``), v(e => [...e, { level: `error`, message: t }]), ze.error(`Obfuscation failed`);
    }
    finally {
        b(`idle`);
    }
} } async function le() { if (!w)
    return; let e = { version: 1, source: w.source, preset: w.preset, luaVersion: w.luaVersion, prettyPrint: w.prettyPrint, seed: w.seed, outputHash: w.outputHash }, t = Gx(JSON.stringify(e)), n = new URL(window.location.href); n.searchParams.set(`share`, t), window.history.replaceState({}, ``, n), await navigator.clipboard.writeText(n.toString()), ze.success(`Share link copied`); } async function ue(e) { if (P)
    return; let t = e === `input` ? a : s; if (!t.trim()) {
    v([{ level: `warn`, message: `No ${e} script to run.` }]);
    return;
} b(e === `input` ? `run-input` : `run-output`), v([]); let n = await oe({ id: ++D.current, action: `runScript`, source: t, filename: e === `input` ? `browser-input.lua` : `browser-output.lua` }); if (b(`idle`), n.ok) {
    v(e => e.length > 0 ? e : n.logs.length > 0 ? n.logs : [{ level: `info`, message: `Script finished without output.` }]), ze.success(`Script execution complete`);
    return;
} v([...n.logs, { level: `error`, message: n.error }]), ze.error(`Script execution failed`); } async function me() { N && (await navigator.clipboard.writeText(s), S(!0), window.setTimeout(() => S(!1), 1200)); } return (0, C.useEffect)(() => { if (k.current || P)
    return; let e = new URL(window.location.href).searchParams.get(`share`); if (!e)
    return; let t = window.setTimeout(() => { k.current = !0; let t = null; try {
    t = JSON.parse(Kx(e));
}
catch {
    v([{ level: `error`, message: `Invalid shared link payload.` }]), ze.error(`Invalid shared link`);
    return;
} if (t.version !== 1 || !Rx.includes(t.preset) || !zx.includes(t.luaVersion) || typeof t.source != `string` || typeof t.prettyPrint != `boolean` || typeof t.seed != `number` || typeof t.outputHash != `string` && t.outputHash !== null) {
    v([{ level: `error`, message: `Invalid shared link payload.` }]), ze.error(`Invalid shared link`);
    return;
} o(t.source), u(t.preset), f(t.luaVersion), m(t.prettyPrint), g(String(t.seed)), ce({ sharedOutputHash: t.outputHash, options: { source: t.source, preset: t.preset, luaVersion: t.luaVersion, prettyPrint: t.prettyPrint, seed: t.seed } }); }, 0); return () => window.clearTimeout(t); }, [P]), e === `/changelog` ? (0, Q.jsxs)(Px, { children: [(0, Q.jsx)(vx, { currentPath: e, onNavigate: i }), (0, Q.jsx)(mx, { onNavigate: i }), (0, Q.jsx)(Mx, {})] }) : e === `/` ? (0, Q.jsxs)(Px, { children: [(0, Q.jsx)(vx, { currentPath: e, onNavigate: i }), (0, Q.jsx)(_x, { onNavigate: i }), (0, Q.jsx)(Mx, {})] }) : (0, Q.jsxs)(Px, { children: [(0, Q.jsxs)(`main`, { className: `flex min-h-screen flex-col bg-background text-foreground`, children: [(0, Q.jsx)(vx, { currentPath: e, onNavigate: i }), (0, Q.jsx)(`section`, { className: `border-b border-border/60 bg-card/30 backdrop-blur-md`, children: (0, Q.jsxs)(`div`, { className: `mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, Q.jsx)(`div`, { className: `flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400`, children: (0, Q.jsx)(I, { className: `size-4.5` }) }), (0, Q.jsxs)(`div`, { children: [(0, Q.jsxs)(`h1`, { className: `text-sm sm:text-base font-bold leading-tight flex items-center gap-2`, children: [(0, Q.jsx)(`span`, { children: `Zero Lua VM Compiler` }), (0, Q.jsx)(`span`, { className: `text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`, children: `Client-Side` })] }), (0, Q.jsx)(`p`, { className: `text-[11px] text-muted-foreground hidden sm:block`, children: `Compiles directly in browser â€¢ Zero server upload` })] })] }), (0, Q.jsx)(`div`, { className: `flex items-center gap-2.5`, children: (0, Q.jsxs)(fx, { onClick: ie ? M : () => void ce(), disabled: P && !ie, className: `glow-btn-emerald w-full sm:w-auto min-w-36 bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-md shadow-emerald-500/20 border-none`, children: [ie ? (0, Q.jsx)(se, { className: `h-4 w-4 animate-spin` }) : (0, Q.jsx)(de, { className: `h-4 w-4 fill-current` }), ie ? `Stop Processing` : `Obfuscate Code`] }) })] }) }), (0, Q.jsx)(`section`, { className: `border-b border-border/40 bg-background/90`, children: (0, Q.jsxs)(`div`, { className: `mx-auto grid w-full max-w-[1600px] gap-3 px-4 py-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[180px_160px_150px_200px_auto] xl:items-end`, children: [(0, Q.jsxs)(`div`, { className: `space-y-1.5`, children: [(0, Q.jsx)(bx, { className: `text-xs`, children: `Preset` }), (0, Q.jsx)(`div`, { className: `glow-card flex h-9 items-center rounded-md border bg-card px-3 text-xs font-semibold text-emerald-400`, children: `Zero Lua` })] }), (0, Q.jsxs)(`div`, { className: `space-y-1.5`, children: [(0, Q.jsx)(bx, { className: `text-xs`, children: `Lua Version` }), (0, Q.jsxs)(xx, { value: d, onValueChange: e => f(e), children: [(0, Q.jsx)(Cx, { disabled: P, className: `h-9 text-xs glow-card`, children: (0, Q.jsx)(Sx, {}) }), (0, Q.jsx)(wx, { children: zx.map(e => (0, Q.jsx)(Tx, { value: e, className: `text-xs`, children: e }, e)) })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card flex h-9 items-center gap-2 self-end rounded-md border bg-card px-3`, children: [(0, Q.jsx)(Nx, { checked: p, onCheckedChange: m, id: `pretty-print`, disabled: P }), (0, Q.jsx)(bx, { htmlFor: `pretty-print`, className: `text-xs cursor-pointer`, children: `Pretty print` })] }), (0, Q.jsxs)(`div`, { className: `space-y-1.5`, children: [(0, Q.jsx)(bx, { htmlFor: `seed`, className: `text-xs`, children: `Seed` }), (0, Q.jsxs)(`div`, { className: `flex gap-2`, children: [(0, Q.jsx)(yx, { id: `seed`, type: `text`, value: h, disabled: P, className: `h-9 text-xs glow-card`, onChange: e => g(e.target.value) }), (0, Q.jsxs)(Fx, { children: [(0, Q.jsx)(Ix, { asChild: !0, children: (0, Q.jsx)(fx, { variant: `outline`, size: `icon`, className: `h-9 w-9 shrink-0 glow-card`, onClick: () => g(Hx()), disabled: P, "aria-label": `Generate seed`, children: (0, Q.jsx)(fe, { className: `h-3.5 w-3.5` }) }) }), (0, Q.jsx)(Lx, { children: `Randomize Seed` })] })] })] }), (0, Q.jsxs)(`div`, { className: `flex gap-2 self-end`, children: [(0, Q.jsxs)(Fx, { children: [(0, Q.jsx)(Ix, { asChild: !0, children: (0, Q.jsxs)(fx, { variant: `outline`, size: `sm`, className: `h-9 px-3 text-xs gap-1.5 glow-card`, onClick: me, disabled: !N, "aria-label": `Copy output`, children: [x ? (0, Q.jsx)(ee, { className: `h-3.5 w-3.5 text-emerald-400` }) : (0, Q.jsx)(re, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { className: `hidden sm:inline`, children: `Copy` })] }) }), (0, Q.jsx)(Lx, { children: `Copy output` })] }), (0, Q.jsxs)(Fx, { children: [(0, Q.jsx)(Ix, { asChild: !0, children: (0, Q.jsxs)(fx, { variant: `outline`, size: `sm`, className: `h-9 px-3 text-xs gap-1.5 glow-card`, onClick: () => Ux(s), disabled: !N, "aria-label": `Download output`, children: [(0, Q.jsx)(ae, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { className: `hidden sm:inline`, children: `Download` })] }) }), (0, Q.jsx)(Lx, { children: `Download .lua` })] }), (0, Q.jsxs)(Fx, { children: [(0, Q.jsx)(Ix, { asChild: !0, children: (0, Q.jsxs)(fx, { variant: `outline`, size: `sm`, className: `h-9 px-3 text-xs gap-1.5 glow-card`, onClick: le, disabled: !w, "aria-label": `Share link`, children: [(0, Q.jsx)(pe, { className: `h-3.5 w-3.5` }), (0, Q.jsx)(`span`, { className: `hidden sm:inline`, children: `Share` })] }) }), (0, Q.jsx)(Lx, { children: `Share Configuration` })] })] }), (0, Q.jsxs)(`div`, { className: `glow-card flex items-start gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs leading-snug text-emerald-300 col-span-full`, children: [(0, Q.jsx)(ve, { className: `mt-0.5 size-3.5 shrink-0 text-emerald-400`, "aria-hidden": `true` }), (0, Q.jsx)(`p`, { children: `Zero Lua uses adaptive VM lowering: loop-heavy functions use a lower-overhead protected path while cold code retains stronger per-instruction transformations.` })] })] }) }), (0, Q.jsx)(`div`, { className: `xl:hidden border-b border-border/40 bg-muted/30 p-2`, children: (0, Q.jsxs)(`div`, { className: `mx-auto flex max-w-md items-center gap-1.5 rounded-lg border border-border/60 bg-background/80 p-1 shadow-sm`, children: [(0, Q.jsx)(`button`, { onClick: () => r(`input`), className: `flex-1 py-1.5 px-3 rounded-md text-xs font-semibold transition-all ${n === `input` ? `bg-muted text-foreground shadow-sm border border-border/40` : `text-muted-foreground hover:text-foreground`}`, children: `Input Lua` }), (0, Q.jsxs)(`button`, { onClick: () => r(`output`), className: `flex-1 py-1.5 px-3 rounded-md text-xs font-semibold transition-all ${n === `output` ? `bg-emerald-500/10 text-emerald-400 shadow-sm border border-emerald-500/20` : `text-muted-foreground hover:text-foreground`}`, children: [`Output `, s ? `âœ“` : ``] }), (0, Q.jsxs)(`button`, { onClick: () => r(`logs`), className: `flex-1 py-1.5 px-3 rounded-md text-xs font-semibold transition-all ${n === `logs` ? `bg-muted text-foreground shadow-sm border border-border/40` : `text-muted-foreground hover:text-foreground`}`, children: [`Logs `, _.length > 0 ? `(${_.length})` : ``] })] }) }), (0, Q.jsxs)(`section`, { className: `mx-auto grid w-full max-w-[1600px] flex-1 gap-3 px-4 py-4 xl:h-[calc(100vh-175px)] xl:min-h-[500px] xl:max-h-[920px] xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_340px]`, children: [(0, Q.jsx)(`div`, { className: `${n === `input` ? `block` : `hidden`} xl:block h-[calc(100vh-235px)] min-h-[420px] xl:h-full`, children: (0, Q.jsx)(px, { label: `Lua Input (Source)`, value: a, onChange: o, className: `glow-card h-full`, actionButton: { label: F ? `Stop` : `Run`, icon: F ? (0, Q.jsx)(ge, {}) : (0, Q.jsx)(de, {}), onClick: F ? M : () => ue(`input`), disabled: P && !F } }) }), (0, Q.jsx)(`div`, { className: `${n === `output` ? `block` : `hidden`} xl:block h-[calc(100vh-235px)] min-h-[420px] xl:h-full`, children: (0, Q.jsx)(px, { label: `Obfuscated Output (VM)`, value: s, readOnly: !0, className: `glow-card h-full`, actionButton: { label: L ? `Stop` : `Run`, icon: L ? (0, Q.jsx)(ge, {}) : (0, Q.jsx)(de, {}), onClick: L ? M : () => ue(`output`), disabled: P && !L } }) }), (0, Q.jsxs)(`aside`, { className: `${n === `logs` ? `flex` : `hidden`} xl:flex h-[calc(100vh-235px)] min-h-[420px] xl:h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm glow-card`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-muted-foreground border-b border-border/40 bg-muted/20 shrink-0`, children: [(0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, Q.jsx)(`div`, { className: `h-2 w-2 rounded-full bg-emerald-400 animate-pulse` }), (0, Q.jsx)(`span`, { children: `Compiler Logs` })] }), (0, Q.jsxs)(`span`, { className: `text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`, children: [_.length, ` events`] })] }), (0, Q.jsx)(`div`, { className: `min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-2 text-xs font-mono select-text`, children: _.length === 0 ? (0, Q.jsxs)(`div`, { className: `flex flex-col items-center justify-center h-full py-12 text-center text-muted-foreground`, children: [(0, Q.jsx)(_e, { className: `h-8 w-8 mb-2 opacity-30 text-emerald-400` }), (0, Q.jsx)(`p`, { className: `text-xs font-sans`, children: `No compiler events yet.` }), (0, Q.jsx)(`p`, { className: `text-[11px] text-muted-foreground/60 mt-1 font-sans`, children: `Click "Obfuscate Code" to begin compilation.` })] }) : _.map((e, t) => (0, Q.jsx)(`div`, { className: `rounded-lg border border-border/40 bg-background/90 p-2.5 transition-colors hover:border-emerald-500/30`, children: (0, Q.jsxs)(`div`, { className: `flex items-start gap-2`, children: [(0, Q.jsx)(`span`, { className: `text-[9px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${e.level === `error` ? `bg-rose-500/15 text-rose-400 border border-rose-500/30` : e.level === `warn` ? `bg-amber-500/15 text-amber-400 border border-amber-500/30` : `bg-emerald-500/15 text-emerald-400 border border-emerald-500/30`}`, children: e.level }), (0, Q.jsx)(`span`, { className: `text-[11px] leading-relaxed break-words font-mono ${e.level === `error` ? `text-rose-300` : `text-muted-foreground`}`, children: e.message })] }) }, `${e.level}-${t}`)) })] })] }), (0, Q.jsx)(hx, {}), (0, Q.jsx)(gx, {})] }), (0, Q.jsx)(Mx, {})] }); }
(0, xe.createRoot)(document.getElementById(`root`)).render((0, Q.jsx)(C.StrictMode, { children: (0, Q.jsx)(Yx, {}) }));
