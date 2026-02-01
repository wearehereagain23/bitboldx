(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [36019, 75514], {
        130551: (e, t) => {
            "use strict";
            t.hasProperty = t.isObject = void 0, t.isObject = function(e) {
                var t = typeof e;
                return null !== e && ("object" === t || "function" === t)
            }, t.hasProperty = function(e, t) {
                return t in e
            }
        },
        497754: (e, t) => {
            var n;
            ! function() {
                "use strict";
                var i = {}.hasOwnProperty;

                function r() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var a = typeof n;
                            if ("string" === a || "number" === a) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var o = r.apply(null, n);
                                o && e.push(o)
                            } else if ("object" === a)
                                for (var s in n) i.call(n, s) && n[s] && e.push(s)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (r.default = r, e.exports = r) : void 0 === (n = function() {
                    return r
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        638456: (e, t, n) => {
            "use strict";
            n.d(t, {
                CheckMobile: () => c,
                desktopAppVersion: () => l,
                isChrome: () => p,
                isDesktopApp: () => s,
                isEdge: () => m,
                isFF: () => v,
                isLinux: () => o,
                isMac: () => a,
                isSafari: () => g,
                isSymphonyEmbed: () => u,
                onGoPro: () => b,
                onWidget: () => d,
                supportTouch: () => h
            });
            var i = n(23482);
            const r = window.TradingView = window.TradingView || {};

            function a() {
                return i.isMac
            }

            function o() {
                return i.isLinux
            }

            function s() {
                return /TVDesktop/i.test(navigator.userAgent)
            }

            function u() {
                return r.isSymphony || !1
            }

            function l() {
                const e = navigator.userAgent.match(/TVDesktop\/([^\s]+)/);
                return e && e[1]
            }
            const c = {
                Android: () => i.isAndroid,
                BlackBerry: () => i.isBlackBerry,
                iOS: () => i.isIOS,
                Opera: () => i.isOperaMini,
                isIPad: () => i.isIPad,
                any: () => i.isAnyMobile
            };
            r.isMobile = c;
            const f = new Map;

            function d() {
                const e = window.location.pathname;
                return f.has(e) || f.set(e, function(e) {
                    const t = ["^widgetembed/?$", "^cmewidgetembed/?$", "^([0-9a-zA-Z-]+)/widgetembed/?$", "^([0-9a-zA-Z-]+)/widgetstatic/?$", "^([0-9a-zA-Z-]+)?/?mediumwidgetembed/?$", "^twitter-chart/?$", "^telegram/chart/?$", "^embed/([0-9a-zA-Z]{8})/?$", "^widgetpopup/?$", "^extension/?$", "^idea-popup/?$", "^hotlistswidgetembed/?$", "^([0-9a-zA-Z-]+)/hotlistswidgetembed/?$", "^marketoverviewwidgetembed/?$", "^([0-9a-zA-Z-]+)/marketoverviewwidgetembed/?$", "^eventswidgetembed/?$", "^tickerswidgetembed/?$", "^forexcrossrateswidgetembed/?$", "^forexheatmapwidgetembed/?$", "^marketquoteswidgetembed/?$", "^screenerwidget/?$", "^cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/marketquoteswidgetembed/?$", "^technical-analysis-widget-embed/$", "^singlequotewidgetembed/?$", "^([0-9a-zA-Z-]+)/singlequotewidgetembed/?$", "^embed-widget/([0-9a-zA-Z-]+)/(([0-9a-zA-Z-]+)/)?$", "^widget-docs/([0-9a-zA-Z-]+)/([0-9a-zA-Z-/]+)?$"],
                        n = e.replace(/^\//, "");
                    let i;
                    for (let e = t.length - 1; e >= 0; e--)
                        if (i = new RegExp(t[e]), i.test(n)) return !0;
                    return !1
                }(e)), f.get(e) ? ? !1
            }

            function h() {
                return i.mobiletouch || i.touch || i.isAnyMobile
            }
            r.onWidget = d;
            const p = i.isChrome,
                v = i.isFF,
                m = i.isEdge,
                g = i.isSafari;

            function b() {
                return "/pricing/" === window.location.pathname
            }
        },
        39654: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                getIsoLanguageCodeFromLanguage: () => r
            });
            const i = {
                ar_AE: "ar",
                br: "pt",
                de_DE: "de",
                ca_ES: "ca",
                he_IL: "he",
                id_ID: "id",
                in: "en",
                kr: "ko",
                ms_MY: "ms",
                sv_SE: "sv",
                th_TH: "th",
                uk: "en",
                vi_VN: "vi",
                zh_CN: "zh-Hans",
                zh_TW: "zh-Hant",
                zh: "zh-Hans",
                hu_HU: "hu-HU"
            };

            function r(e) {
                return i[e] || e
            }
        },
        695257: (e, t) => {
            "use strict";
            var n = Symbol.for("react.element"),
                i = Symbol.for("react.portal"),
                r = Symbol.for("react.fragment"),
                a = Symbol.for("react.strict_mode"),
                o = Symbol.for("react.profiler"),
                s = Symbol.for("react.provider"),
                u = Symbol.for("react.context"),
                l = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                f = Symbol.for("react.memo"),
                d = Symbol.for("react.lazy"),
                h = Symbol.iterator;
            var p = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                v = Object.assign,
                m = {};

            function g(e, t, n) {
                this.props = e, this.context = t, this.refs = m, this.updater = n || p
            }

            function b() {}

            function _(e, t, n) {
                this.props = e, this.context = t, this.refs = m, this.updater = n || p
            }
            g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, g.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, b.prototype = g.prototype;
            var y = _.prototype = new b;
            y.constructor = _, v(y, g.prototype), y.isPureReactComponent = !0;
            var S = Array.isArray,
                z = Object.prototype.hasOwnProperty,
                w = {
                    current: null
                },
                E = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function C(e, t, i) {
                var r, a = {},
                    o = null,
                    s = null;
                if (null != t)
                    for (r in void 0 !== t.ref && (s = t.ref), void 0 !== t.key && (o = "" + t.key), t) z.call(t, r) && !E.hasOwnProperty(r) && (a[r] = t[r]);
                var u = arguments.length - 2;
                if (1 === u) a.children = i;
                else if (1 < u) {
                    for (var l = Array(u), c = 0; c < u; c++) l[c] = arguments[c + 2];
                    a.children = l
                }
                if (e && e.defaultProps)
                    for (r in u = e.defaultProps) void 0 === a[r] && (a[r] = u[r]);
                return {
                    $$typeof: n,
                    type: e,
                    key: o,
                    ref: s,
                    props: a,
                    _owner: w.current
                }
            }

            function x(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var O = /\/+/g;

            function R(e, t) {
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

            function $(e, t, r, a, o) {
                var s = typeof e;
                "undefined" !== s && "boolean" !== s || (e = null);
                var u = !1;
                if (null === e) u = !0;
                else switch (s) {
                    case "string":
                    case "number":
                        u = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case i:
                                u = !0
                        }
                }
                if (u) return o = o(u = e), e = "" === a ? "." + R(u, 0) : a, S(o) ? (r = "", null != e && (r = e.replace(O, "$&/") + "/"), $(o, t, r, "", (function(e) {
                    return e
                }))) : null != o && (x(o) && (o = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(o, r + (!o.key || u && u.key === o.key ? "" : ("" + o.key).replace(O, "$&/") + "/") + e)), t.push(o)), 1;
                if (u = 0, a = "" === a ? "." : a + ":", S(e))
                    for (var l = 0; l < e.length; l++) {
                        var c = a + R(s = e[l], l);
                        u += $(s, t, r, c, o)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = h && e[h] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e), l = 0; !(s = e.next()).done;) u += $(s = s.value, t, r, c = a + R(s, l++), o);
                    else if ("object" === s) throw t = String(e),
                    Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return u
            }

            function B(e, t, n) {
                if (null == e) return e;
                var i = [],
                    r = 0;
                return $(e, i, "", "", (function(e) {
                    return t.call(n, e, r++)
                })), i
            }

            function P(e) {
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
            var k = {
                    current: null
                },
                A = {
                    transition: null
                },
                j = {
                    ReactCurrentDispatcher: k,
                    ReactCurrentBatchConfig: A,
                    ReactCurrentOwner: w
                };
            t.Children = {
                    map: B,
                    forEach: function(e, t, n) {
                        B(e, (function() {
                            t.apply(this, arguments)
                        }), n)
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
                        if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
                        return e
                    }
                }, t.Component = g, t.Fragment = r, t.Profiler = o, t.PureComponent = _, t.StrictMode = a, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = j, t.cloneElement = function(e, t, i) {
                    if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                    var r = v({}, e.props),
                        a = e.key,
                        o = e.ref,
                        s = e._owner;
                    if (null != t) {
                        if (void 0 !== t.ref && (o = t.ref, s = w.current), void 0 !== t.key && (a = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
                        for (l in t) z.call(t, l) && !E.hasOwnProperty(l) && (r[l] = void 0 === t[l] && void 0 !== u ? u[l] : t[l])
                    }
                    var l = arguments.length - 2;
                    if (1 === l) r.children = i;
                    else if (1 < l) {
                        u = Array(l);
                        for (var c = 0; c < l; c++) u[c] = arguments[c + 2];
                        r.children = u
                    }
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: a,
                        ref: o,
                        props: r,
                        _owner: s
                    }
                }, t.createContext = function(e) {
                    return (e = {
                        $$typeof: u,
                        _currentValue: e,
                        _currentValue2: e,
                        _threadCount: 0,
                        Provider: null,
                        Consumer: null,
                        _defaultValue: null,
                        _globalName: null
                    }).Provider = {
                        $$typeof: s,
                        _context: e
                    }, e.Consumer = e
                }, t.createElement = C, t.createFactory = function(e) {
                    var t = C.bind(null, e);
                    return t.type = e, t
                }, t.createRef = function() {
                    return {
                        current: null
                    }
                }, t.forwardRef = function(e) {
                    return {
                        $$typeof: l,
                        render: e
                    }
                }, t.isValidElement = x, t.lazy = function(e) {
                    return {
                        $$typeof: d,
                        _payload: {
                            _status: -1,
                            _result: e
                        },
                        _init: P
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
                    return k.current.useCallback(e, t)
                }, t.useContext = function(e) {
                    return k.current.useContext(e)
                }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                    return k.current.useDeferredValue(e)
                }, t.useEffect = function(e, t) {
                    return k.current.useEffect(e, t)
                }, t.useId = function() {
                    return k.current.useId()
                }, t.useImperativeHandle = function(e, t, n) {
                    return k.current.useImperativeHandle(e, t, n)
                }, t.useInsertionEffect = function(e, t) {
                    return k.current.useInsertionEffect(e, t)
                },
                t.useLayoutEffect = function(e, t) {
                    return k.current.useLayoutEffect(e, t)
                }, t.useMemo = function(e, t) {
                    return k.current.useMemo(e, t)
                }, t.useReducer = function(e, t, n) {
                    return k.current.useReducer(e, t, n)
                }, t.useRef = function(e) {
                    return k.current.useRef(e)
                }, t.useState = function(e) {
                    return k.current.useState(e)
                }, t.useSyncExternalStore = function(e, t, n) {
                    return k.current.useSyncExternalStore(e, t, n)
                }, t.useTransition = function() {
                    return k.current.useTransition()
                }, t.version = "18.2.0"
        },
        50959: (e, t, n) => {
            "use strict";
            e.exports = n(695257)
        },
        931924: (e, t, n) => {
            "use strict";
            var i;
            n.r(t), n.d(t, {
                disable: () => f,
                enable: () => c,
                enabled: () => u,
                getAllFeatures: () => d,
                setEnabled: () => l
            });
            var r = n(6283);
            const a = new Map,
                o = new Map,
                s = new Set;

            function u(e) {
                const t = a.get(e);
                if (void 0 !== t) return t;
                const n = o.get(e);
                return !!n && n.some(u)
            }

            function l(e, t) {
                a.set(String(e), Boolean(t))
            }

            function c(e) {
                l(e, !0)
            }

            function f(e) {
                l(e, !1)
            }

            function d() {
                const e = Object.create(null);
                for (const t of s) e[t] = u(t);
                return e
            }! function() {
                for (const [e, t] of Object.entries(i || (i = n.t(r, 2))))
                    if (s.add(e), "subsets" in t)
                        for (const n of t.subsets) {
                            s.add(n);
                            let t = o.get(n);
                            void 0 === t && (t = [], o.set(n, t)), t.push(e)
                        }
                "object" == typeof __initialDisabledFeaturesets && Array.isArray(__initialDisabledFeaturesets) && __initialDisabledFeaturesets.forEach(f), "object" == typeof __initialEnabledFeaturesets && Array.isArray(__initialEnabledFeaturesets) && __initialEnabledFeaturesets.forEach(c)
            }()
        },
        871934: (e, t, n) => {
            "use strict";
            n.d(t, {
                CanvasRenderingTarget2D: () => u,
                bindCanvasElementBitmapSizeTo: () => o,
                equalSizes: () => i.equalSizes,
                size: () => i.size,
                tryCreateCanvasRenderingTarget2D: () => l
            });
            var i = n(341161),
                r = n(340159),
                a = function() {
                    function e(e, t, n) {
                        var r;
                        this._canvasElement = null, this._bitmapSizeChangedListeners = [], this._suggestedBitmapSize = null, this._suggestedBitmapSizeChangedListeners = [], this._devicePixelRatioObservable = null, this._canvasElementResizeObserver = null, this._canvasElement = e, this._canvasElementClientSize = (0, i.size)({
                            width: this._canvasElement.clientWidth,
                            height: this._canvasElement.clientHeight
                        }), this._transformBitmapSize = null != t ? t : function(e) {
                            return e
                        }, this._allowResizeObserver = null === (r = null == n ? void 0 : n.allowResizeObserver) || void 0 === r || r, this._chooseAndInitObserver()
                    }
                    return e.prototype.dispose = function() {
                        var e, t;
                        if (null === this._canvasElement) throw new Error("Object is disposed");
                        null === (e = this._canvasElementResizeObserver) || void 0 === e || e.disconnect(), this._canvasElementResizeObserver = null, null === (t = this._devicePixelRatioObservable) || void 0 === t || t.dispose(), this._devicePixelRatioObservable = null, this._suggestedBitmapSizeChangedListeners.length = 0, this._bitmapSizeChangedListeners.length = 0, this._canvasElement = null
                    }, Object.defineProperty(e.prototype, "canvasElement", {
                        get: function() {
                            if (null === this._canvasElement) throw new Error("Object is disposed");
                            return this._canvasElement
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "canvasElementClientSize", {
                        get: function() {
                            return this._canvasElementClientSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "bitmapSize", {
                        get: function() {
                            return (0, i.size)({
                                width: this.canvasElement.width,
                                height: this.canvasElement.height
                            })
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.resizeCanvasElement = function(e) {
                        this._canvasElementClientSize = (0, i.size)(e), this.canvasElement.style.width = "".concat(this._canvasElementClientSize.width, "px"), this.canvasElement.style.height = "".concat(this._canvasElementClientSize.height, "px"), this._invalidateBitmapSize()
                    }, e.prototype.subscribeBitmapSizeChanged = function(e) {
                        this._bitmapSizeChangedListeners.push(e)
                    }, e.prototype.unsubscribeBitmapSizeChanged = function(e) {
                        this._bitmapSizeChangedListeners = this._bitmapSizeChangedListeners.filter((function(t) {
                            return t !== e
                        }))
                    }, Object.defineProperty(e.prototype, "suggestedBitmapSize", {
                        get: function() {
                            return this._suggestedBitmapSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.subscribeSuggestedBitmapSizeChanged = function(e) {
                        this._suggestedBitmapSizeChangedListeners.push(e)
                    }, e.prototype.unsubscribeSuggestedBitmapSizeChanged = function(e) {
                        this._suggestedBitmapSizeChangedListeners = this._suggestedBitmapSizeChangedListeners.filter((function(t) {
                            return t !== e
                        }))
                    }, e.prototype.applySuggestedBitmapSize = function() {
                        if (null !== this._suggestedBitmapSize) {
                            var e = this._suggestedBitmapSize;
                            this._suggestedBitmapSize = null, this._resizeBitmap(e), this._emitSuggestedBitmapSizeChanged(e, this._suggestedBitmapSize)
                        }
                    }, e.prototype._resizeBitmap = function(e) {
                        var t = this.bitmapSize;
                        (0, i.equalSizes)(t, e) || (this.canvasElement.width = e.width, this.canvasElement.height = e.height, this._emitBitmapSizeChanged(t, e))
                    }, e.prototype._emitBitmapSizeChanged = function(e, t) {
                        var n = this;
                        this._bitmapSizeChangedListeners.forEach((function(i) {
                            return i.call(n, e, t)
                        }))
                    }, e.prototype._suggestNewBitmapSize = function(e) {
                        var t = this._suggestedBitmapSize,
                            n = (0, i.size)(this._transformBitmapSize(e, this._canvasElementClientSize)),
                            r = (0, i.equalSizes)(this.bitmapSize, n) ? null : n;
                        null === t && null === r || null !== t && null !== r && (0, i.equalSizes)(t, r) || (this._suggestedBitmapSize = r, this._emitSuggestedBitmapSizeChanged(t, r))
                    }, e.prototype._emitSuggestedBitmapSizeChanged = function(e, t) {
                        var n = this;
                        this._suggestedBitmapSizeChangedListeners.forEach((function(i) {
                            return i.call(n, e, t)
                        }))
                    }, e.prototype._chooseAndInitObserver = function() {
                        var e = this;
                        this._allowResizeObserver ? new Promise((function(e) {
                            var t = new ResizeObserver((function(n) {
                                e(n.every((function(e) {
                                    return "devicePixelContentBoxSize" in e
                                }))), t.disconnect()
                            }));
                            t.observe(document.body, {
                                box: "device-pixel-content-box"
                            })
                        })).catch((function() {
                            return !1
                        })).then((function(t) {
                            return t ? e._initResizeObserver() : e._initDevicePixelRatioObservable()
                        })) : this._initDevicePixelRatioObservable()
                    }, e.prototype._initDevicePixelRatioObservable = function() {
                        var e = this;
                        if (null !== this._canvasElement) {
                            var t = s(this._canvasElement);
                            if (null === t) throw new Error("No window is associated with the canvas");
                            this._devicePixelRatioObservable = (0, r.createObservable)(t), this._devicePixelRatioObservable.subscribe((function() {
                                return e._invalidateBitmapSize()
                            })), this._invalidateBitmapSize()
                        }
                    }, e.prototype._invalidateBitmapSize = function() {
                        var e, t;
                        if (null !== this._canvasElement) {
                            var n = s(this._canvasElement);
                            if (null !== n) {
                                var r = null !== (t = null === (e = this._devicePixelRatioObservable) || void 0 === e ? void 0 : e.value) && void 0 !== t ? t : n.devicePixelRatio,
                                    a = this._canvasElement.getClientRects(),
                                    o = void 0 !== a[0] ? function(e, t) {
                                        return (0, i.size)({
                                            width: Math.round(e.left * t + e.width * t) - Math.round(e.left * t),
                                            height: Math.round(e.top * t + e.height * t) - Math.round(e.top * t)
                                        })
                                    }(a[0], r) : (0, i.size)({
                                        width: this._canvasElementClientSize.width * r,
                                        height: this._canvasElementClientSize.height * r
                                    });
                                this._suggestNewBitmapSize(o)
                            }
                        }
                    }, e.prototype._initResizeObserver = function() {
                        var e = this;
                        null !== this._canvasElement && (this._canvasElementResizeObserver = new ResizeObserver((function(t) {
                            var n = t.find((function(t) {
                                return t.target === e._canvasElement
                            }));
                            if (n && n.devicePixelContentBoxSize && n.devicePixelContentBoxSize[0]) {
                                var r = n.devicePixelContentBoxSize[0],
                                    a = (0, i.size)({
                                        width: r.inlineSize,
                                        height: r.blockSize
                                    });
                                e._suggestNewBitmapSize(a)
                            }
                        })), this._canvasElementResizeObserver.observe(this._canvasElement, {
                            box: "device-pixel-content-box"
                        }))
                    }, e
                }();

            function o(e, t) {
                if ("device-pixel-content-box" === t.type) return new a(e, t.transform, t.options);
                throw new Error("Unsupported binding target")
            }

            function s(e) {
                return e.ownerDocument.defaultView
            }
            var u = function() {
                function e(e, t, n) {
                    if (0 === t.width || 0 === t.height) throw new TypeError("Rendering target could only be created on a media with positive width and height");
                    if (this._mediaSize = t, 0 === n.width || 0 === n.height) throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
                    this._bitmapSize = n, this._context = e
                }
                return e.prototype.useMediaCoordinateSpace = function(e) {
                    try {
                        return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), this._context.scale(this._horizontalPixelRatio, this._verticalPixelRatio), e({
                            context: this._context,
                            mediaSize: this._mediaSize
                        })
                    } finally {
                        this._context.restore()
                    }
                }, e.prototype.useBitmapCoordinateSpace = function(e) {
                    try {
                        return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), e({
                            context: this._context,
                            mediaSize: this._mediaSize,
                            bitmapSize: this._bitmapSize,
                            horizontalPixelRatio: this._horizontalPixelRatio,
                            verticalPixelRatio: this._verticalPixelRatio
                        })
                    } finally {
                        this._context.restore()
                    }
                }, Object.defineProperty(e.prototype, "_horizontalPixelRatio", {
                    get: function() {
                        return this._bitmapSize.width / this._mediaSize.width
                    },
                    enumerable: !1,
                    configurable: !0
                }), Object.defineProperty(e.prototype, "_verticalPixelRatio", {
                    get: function() {
                        return this._bitmapSize.height / this._mediaSize.height
                    },
                    enumerable: !1,
                    configurable: !0
                }), e
            }();

            function l(e, t) {
                var n = e.canvasElementClientSize;
                if (0 === n.width || 0 === n.height) return null;
                var i = e.bitmapSize;
                if (0 === i.width || 0 === i.height) return null;
                var r = e.canvasElement.getContext("2d", t);
                return null === r ? null : new u(r, n, i)
            }
        },
        728019: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function(e, t) {
                for (var n = -1, i = null == e ? 0 : e.length, r = Array(i); ++n < i;) r[n] = t(e[n], n, e);
                return r
            }
        },
        549084: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var i = n(355762),
                r = n(213383);
            const a = function(e, t) {
                for (var n = 0, a = (t = (0, i.default)(t, e)).length; null != e && n < a;) e = e[(0, r.default)(t[n++])];
                return n && n == a ? e : void 0
            }
        },
        638459: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function(e, t, n) {
                var i = -1,
                    r = e.length;
                t < 0 && (t = -t > r ? 0 : r + t), (n = n > r ? r : n) < 0 && (n += r), r = t > n ? 0 : n - t >>> 0, t >>>= 0;
                for (var a = Array(r); ++i < r;) a[i] = e[i + t];
                return a
            }
        },
        130440: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => l
            });
            var i = n(355762),
                r = n(82593),
                a = n(549084),
                o = n(638459);
            const s = function(e, t) {
                return t.length < 2 ? e : (0, a.default)(e, (0, o.default)(t, 0, -1))
            };
            var u = n(213383);
            const l = function(e, t) {
                return t = (0, i.default)(t, e), null == (e = s(e, t)) || delete e[(0, u.default)((0, r.default)(t))]
            }
        },
        355762: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => m
            });
            var i = n(456052),
                r = n(261070),
                a = n(259332);
            var o = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                s = /\\(\\)?/g;
            const u = function(e) {
                var t = (0, a.default)(e, (function(e) {
                        return 500 === n.size && n.clear(), e
                    })),
                    n = t.cache;
                return t
            }((function(e) {
                var t = [];
                return 46 === e.charCodeAt(0) && t.push(""), e.replace(o, (function(e, n, i, r) {
                    t.push(i ? r.replace(s, "$1") : n || e)
                })), t
            }));
            var l = n(366711),
                c = n(728019),
                f = n(898111),
                d = l.default ? l.default.prototype : void 0,
                h = d ? d.toString : void 0;
            const p = function e(t) {
                if ("string" == typeof t) return t;
                if ((0, i.default)(t)) return (0, c.default)(t, e) + "";
                if ((0, f.default)(t)) return h ? h.call(t) : "";
                var n = t + "";
                return "0" == n && 1 / t == -1 / 0 ? "-0" : n
            };
            const v = function(e) {
                return null == e ? "" : p(e)
            };
            const m = function(e, t) {
                return (0, i.default)(e) ? e : (0, r.default)(e, t) ? [e] : u(v(e))
            }
        },
        261070: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => s
            });
            var i = n(456052),
                r = n(898111),
                a = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                o = /^\w*$/;
            const s = function(e, t) {
                if ((0, i.default)(e)) return !1;
                var n = typeof e;
                return !("number" != n && "symbol" != n && "boolean" != n && null != e && !(0, r.default)(e)) || (o.test(e) || !a.test(e) || null != t && e in Object(t))
            }
        },
        213383: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(898111);
            const r = function(e) {
                if ("string" == typeof e || (0, i.default)(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t
            }
        },
        193880: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => c
            });
            var i = n(161572),
                r = n(652949),
                a = n(631543),
                o = n(649634),
                s = n(5196),
                u = n(377251),
                l = Object.prototype.hasOwnProperty;
            const c = (0, a.default)((function(e, t) {
                if ((0, s.default)(t) || (0, o.default)(t))(0, r.default)(t, (0, u.default)(t), e);
                else
                    for (var n in t) l.call(t, n) && (0, i.default)(e, n, t[n])
            }))
        },
        683350: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var i = n(194138),
                r = n(513795);
            const a = function(e) {
                return !0 === e || !1 === e || (0, r.default)(e) && "[object Boolean]" == (0, i.default)(e)
            }
        },
        715943: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => d
            });
            var i = n(589815),
                r = n(726617),
                a = n(154404),
                o = n(456052),
                s = n(649634),
                u = n(232437),
                l = n(5196),
                c = n(109125),
                f = Object.prototype.hasOwnProperty;
            const d = function(e) {
                if (null == e) return !0;
                if ((0, s.default)(e) && ((0, o.default)(e) || "string" == typeof e || "function" == typeof e.splice || (0, u.default)(e) || (0, c.default)(e) || (0, a.default)(e))) return !e.length;
                var t = (0, r.default)(e);
                if ("[object Map]" == t || "[object Set]" == t) return !e.size;
                if ((0, l.default)(e)) return !(0, i.default)(e).length;
                for (var n in e)
                    if (f.call(e, n)) return !1;
                return !0
            }
        },
        82593: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function(e) {
                var t = null == e ? 0 : e.length;
                return t ? e[t - 1] : void 0
            }
        },
        755883: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function() {}
        },
        936714: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(130440);
            const r = function(e, t) {
                return null == e || (0, i.default)(e, t)
            }
        }
    }
]);