(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [23555, 75514], {
        497754: (e, t) => {
            var r;
            ! function() {
                "use strict";
                var n = {}.hasOwnProperty;

                function o() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var r = arguments[t];
                        if (r) {
                            var u = typeof r;
                            if ("string" === u || "number" === u) e.push(r);
                            else if (Array.isArray(r) && r.length) {
                                var a = o.apply(null, r);
                                a && e.push(a)
                            } else if ("object" === u)
                                for (var i in r) n.call(r, i) && r[i] && e.push(i)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (o.default = o, e.exports = o) : void 0 === (r = function() {
                    return o
                }.apply(t, [])) || (e.exports = r)
            }()
        },
        165455: e => {
            e.exports = {
                priceScaleModeButton: "priceScaleModeButton-okRV4Kjm",
                priceScaleModeButton_activated: "priceScaleModeButton_activated-okRV4Kjm"
            }
        },
        883522: (e, t, r) => {
            "use strict";
            r.d(t, {
                AppContext: () => n
            });
            const n = (0, r(50959).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en"
            })
        },
        687341: (e, t, r) => {
            "use strict";
            r.d(t, {
                createReactRoot: () => f
            });
            var n = r(50959),
                o = r(632227),
                u = r(904237),
                a = r(883522),
                i = r(314802),
                c = r(969680);
            const s = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function l(e) {
                const [t] = (0, n.useState)({
                    isOnMobileAppPage: e => (0, i.isOnMobileAppPage)(s[e]),
                    isRtl: (0, c.isRtl)(),
                    locale: window.locale
                });
                return n.createElement(a.AppContext.Provider, {
                    value: t
                }, e.children)
            }

            function f(e, t, r = "legacy") {
                const a = n.createElement(l, null, e);
                if ("modern" === r) {
                    const e = (0, u.createRoot)(t);
                    return e.render(a), {
                        render(t) {
                            e.render(n.createElement(l, null, t))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return o.render(a, t), {
                    render(e) {
                        o.render(n.createElement(l, null, e), t)
                    },
                    unmount() {
                        o.unmountComponentAtNode(t)
                    }
                }
            }
        },
        904237: (e, t, r) => {
            "use strict";
            var n = r(632227);
            t.createRoot = n.createRoot, n.hydrateRoot
        },
        632227: (e, t, r) => {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = r(882321)
        },
        695257: (e, t) => {
            "use strict";
            var r = Symbol.for("react.element"),
                n = Symbol.for("react.portal"),
                o = Symbol.for("react.fragment"),
                u = Symbol.for("react.strict_mode"),
                a = Symbol.for("react.profiler"),
                i = Symbol.for("react.provider"),
                c = Symbol.for("react.context"),
                s = Symbol.for("react.forward_ref"),
                l = Symbol.for("react.suspense"),
                f = Symbol.for("react.memo"),
                p = Symbol.for("react.lazy"),
                d = Symbol.iterator;
            var _ = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                y = Object.assign,
                h = {};

            function v(e, t, r) {
                this.props = e, this.context = t, this.refs = h, this.updater = r || _
            }

            function m() {}

            function b(e, t, r) {
                this.props = e, this.context = t, this.refs = h, this.updater = r || _
            }
            v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, v.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, m.prototype = v.prototype;
            var S = b.prototype = new m;
            S.constructor = b, y(S, v.prototype),
                S.isPureReactComponent = !0;
            var E = Array.isArray,
                R = Object.prototype.hasOwnProperty,
                w = {
                    current: null
                },
                g = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function M(e, t, n) {
                var o, u = {},
                    a = null,
                    i = null;
                if (null != t)
                    for (o in void 0 !== t.ref && (i = t.ref), void 0 !== t.key && (a = "" + t.key), t) R.call(t, o) && !g.hasOwnProperty(o) && (u[o] = t[o]);
                var c = arguments.length - 2;
                if (1 === c) u.children = n;
                else if (1 < c) {
                    for (var s = Array(c), l = 0; l < c; l++) s[l] = arguments[l + 2];
                    u.children = s
                }
                if (e && e.defaultProps)
                    for (o in c = e.defaultProps) void 0 === u[o] && (u[o] = c[o]);
                return {
                    $$typeof: r,
                    type: e,
                    key: a,
                    ref: i,
                    props: u,
                    _owner: w.current
                }
            }

            function k(e) {
                return "object" == typeof e && null !== e && e.$$typeof === r
            }
            var C = /\/+/g;

            function O(e, t) {
                return "object" == typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, (function(e) {
                        return t[e]
                    }))
                }("" + e.key) : t.toString(36)
            }

            function P(e, t, o, u, a) {
                var i = typeof e;
                "undefined" !== i && "boolean" !== i || (e = null);
                var c = !1;
                if (null === e) c = !0;
                else switch (i) {
                    case "string":
                    case "number":
                        c = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case r:
                            case n:
                                c = !0
                        }
                }
                if (c) return a = a(c = e), e = "" === u ? "." + O(c, 0) : u, E(a) ? (o = "", null != e && (o = e.replace(C, "$&/") + "/"), P(a, t, o, "", (function(e) {
                    return e
                }))) : null != a && (k(a) && (a = function(e, t) {
                    return {
                        $$typeof: r,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(a, o + (!a.key || c && c.key === a.key ? "" : ("" + a.key).replace(C, "$&/") + "/") + e)), t.push(a)), 1;
                if (c = 0, u = "" === u ? "." : u + ":", E(e))
                    for (var s = 0; s < e.length; s++) {
                        var l = u + O(i = e[s], s);
                        c += P(i, t, o, l, a)
                    } else if (l = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = d && e[d] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof l)
                        for (e = l.call(e), s = 0; !(i = e.next()).done;) c += P(i = i.value, t, o, l = u + O(i, s++), a);
                    else if ("object" === i) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return c
            }

            function B(e, t, r) {
                if (null == e) return e;
                var n = [],
                    o = 0;
                return P(e, n, "", "", (function(e) {
                    return t.call(r, e, o++)
                })), n
            }

            function L(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then((function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t)
                    }), (function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t)
                    })), -1 === e._status && (e._status = 0, e._result = t)
                }
                if (1 === e._status) return e._result.default;
                throw e._result
            }
            var x = {
                    current: null
                },
                A = {
                    transition: null
                },
                $ = {
                    ReactCurrentDispatcher: x,
                    ReactCurrentBatchConfig: A,
                    ReactCurrentOwner: w
                };
            t.Children = {
                map: B,
                forEach: function(e, t, r) {
                    B(e, (function() {
                        t.apply(this, arguments)
                    }), r)
                },
                count: function(e) {
                    var t = 0;
                    return B(e, (function() {
                        t++
                    })), t
                },
                toArray: function(e) {
                    return B(e, (function(e) {
                        return e
                    })) || []
                },
                only: function(e) {
                    if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = v, t.Fragment = o, t.Profiler = a, t.PureComponent = b, t.StrictMode = u, t.Suspense = l, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $, t.cloneElement = function(e, t, n) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var o = y({}, e.props),
                    u = e.key,
                    a = e.ref,
                    i = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (a = t.ref, i = w.current), void 0 !== t.key && (u = "" + t.key), e.type && e.type.defaultProps) var c = e.type.defaultProps;
                    for (s in t) R.call(t, s) && !g.hasOwnProperty(s) && (o[s] = void 0 === t[s] && void 0 !== c ? c[s] : t[s])
                }
                var s = arguments.length - 2;
                if (1 === s) o.children = n;
                else if (1 < s) {
                    c = Array(s);
                    for (var l = 0; l < s; l++) c[l] = arguments[l + 2];
                    o.children = c
                }
                return {
                    $$typeof: r,
                    type: e.type,
                    key: u,
                    ref: a,
                    props: o,
                    _owner: i
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: c,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: i,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = M, t.createFactory = function(e) {
                var t = M.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: s,
                    render: e
                }
            }, t.isValidElement = k, t.lazy = function(e) {
                return {
                    $$typeof: p,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: L
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: f,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = A.transition;
                A.transition = {};
                try {
                    e()
                } finally {
                    A.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return x.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return x.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return x.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return x.current.useEffect(e, t)
            }, t.useId = function() {
                return x.current.useId()
            }, t.useImperativeHandle = function(e, t, r) {
                return x.current.useImperativeHandle(e, t, r)
            }, t.useInsertionEffect = function(e, t) {
                return x.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return x.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return x.current.useMemo(e, t)
            }, t.useReducer = function(e, t, r) {
                return x.current.useReducer(e, t, r)
            }, t.useRef = function(e) {
                return x.current.useRef(e)
            }, t.useState = function(e) {
                return x.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, r) {
                return x.current.useSyncExternalStore(e, t, r)
            }, t.useTransition = function() {
                return x.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, r) => {
            "use strict";
            e.exports = r(695257)
        },
        893880: e => {
            e.exports = {
                priceScaleModeButtons: "priceScaleModeButtons-PEm49B2T",
                priceScaleModeButtons__buttonWrapper: "priceScaleModeButtons__buttonWrapper-PEm49B2T",
                priceScaleModeButtons__button: "priceScaleModeButtons__button-PEm49B2T"
            }
        },
        587393: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                PriceScaleModeButtonsRenderer: () => p
            });
            var n = r(50959),
                o = r(444372),
                u = r(638456),
                a = r(687341),
                i = r(497754),
                c = r.n(i),
                s = r(165455);

            function l(e) {
                const {
                    activated: t,
                    onClick: r,
                    content: o,
                    tooltip: u,
                    ariaLabel: a,
                    className: i
                } = e;
                return n.createElement("button", {
                    className: c()(s.priceScaleModeButton, t && s.priceScaleModeButton_activated, i, u && "apply-common-tooltip"),
                    onClick: r,
                    "data-tooltip": u,
                    "aria-label": a
                }, o)
            }
            var f = r(893880);
            class p {
                constructor({
                    setMode: e,
                    getMode: t,
                    className: r = ""
                }) {
                    this._reactRoot = null, this._setAutoMode = () => this._setModeFunction("auto"),
                        this._setLogarithmMode = () => this._setModeFunction("log"), this._setModeFunction = e, this._getModeFunction = t;
                    const n = this._wrapper = document.createElement("div");
                    n.classList.add(r), n.addEventListener("dblclick", this._stopPropagation, {
                        capture: !0
                    }), n.addEventListener("touchstart", this._stopPropagation, {
                        capture: !0
                    }), this._render()
                }
                destroy() {
                    this._reactRoot ? .unmount(), this._wrapper.removeEventListener("dblclick", this._stopPropagation), this._wrapper.removeEventListener("touchstart", this._stopPropagation), this._wrapper.remove()
                }
                element() {
                    return this._wrapper
                }
                width() {
                    return 52
                }
                update() {
                    this._render()
                }
                _render() {
                    const e = u.CheckMobile.any(),
                        {
                            autoScale: t = !1,
                            log: i = !1
                        } = this._getModeFunction() || {},
                        c = n.createElement("div", {
                            className: f.priceScaleModeButtons
                        }, n.createElement("div", {
                            className: f.priceScaleModeButtons__buttonWrapper,
                            onClick: e ? this._setAutoMode : void 0,
                            "aria-label": e ? o.t(null, void 0, r(694465)) : void 0
                        }, n.createElement(l, {
                            activated: t,
                            content: o.t(null, {
                                context: 'The first letter of the "auto" word'
                            }, r(694073)),
                            tooltip: o.t(null, void 0, r(224157)),
                            onClick: e ? void 0 : this._setAutoMode,
                            ariaLabel: e ? void 0 : o.t(null, void 0, r(694465)),
                            className: f.priceScaleModeButtons__button
                        })), n.createElement("div", {
                            className: f.priceScaleModeButtons__buttonWrapper,
                            onClick: e ? this._setLogarithmMode : void 0,
                            "aria-label": e ? o.t(null, void 0, r(146992)) : void 0
                        }, n.createElement(l, {
                            activated: i,
                            content: o.t(null, {
                                context: 'The first letter of the "logarithmic" word'
                            }, r(466384)),
                            tooltip: o.t(null, void 0, r(116170)),
                            onClick: e ? void 0 : this._setLogarithmMode,
                            ariaLabel: e ? void 0 : o.t(null, void 0, r(146992)),
                            className: f.priceScaleModeButtons__button
                        })));
                    this._reactRoot ? this._reactRoot.render(c) : this._reactRoot = (0, a.createReactRoot)(c, this._wrapper, "modern")
                }
                _stopPropagation(e) {
                    e.stopPropagation()
                }
            }
        }
    }
]);