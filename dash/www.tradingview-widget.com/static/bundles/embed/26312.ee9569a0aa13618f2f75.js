"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [26312, 74293], {
        74293: (e, t, r) => {
            r.d(t, {
                configureStore: () => S,
                createAsyncThunk: () => q,
                createSlice: () => k,
                nanoid: () => x
            });
            var n, o = r(438253),
                i = (r(377145), r(406047)),
                a = r(454558),
                u = (n = function(e, t) {
                    return n = Object.setPrototypeOf || {
                        __proto__: []
                    }
                    instanceof Array && function(e, t) {
                        e.__proto__ = t
                    } || function(e, t) {
                        for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
                    }, n(e, t)
                }, function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

                    function r() {
                        this.constructor = e
                    }
                    n(e, t), e.prototype = null === t ? Object.create(t) : (r.prototype = t.prototype, new r)
                }),
                c = function(e, t) {
                    var r, n, o, i, a = {
                        label: 0,
                        sent: function() {
                            if (1 & o[0]) throw o[1];
                            return o[1]
                        },
                        trys: [],
                        ops: []
                    };
                    return i = {
                        next: u(0),
                        throw: u(1),
                        return: u(2)
                    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
                        return this
                    }), i;

                    function u(i) {
                        return function(u) {
                            return function(i) {
                                if (r) throw new TypeError("Generator is already executing.");
                                for (; a;) try {
                                    if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
                                    switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
                                        case 0:
                                        case 1:
                                            o = i;
                                            break;
                                        case 4:
                                            return a.label++, {
                                                value: i[1],
                                                done: !1
                                            };
                                        case 5:
                                            a.label++, n = i[1], i = [0];
                                            continue;
                                        case 7:
                                            i = a.ops.pop(), a.trys.pop();
                                            continue;
                                        default:
                                            if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                                                a = 0;
                                                continue
                                            }
                                            if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                                                a.label = i[1];
                                                break
                                            }
                                            if (6 === i[0] && a.label < o[1]) {
                                                a.label = o[1], o = i;
                                                break
                                            }
                                            if (o && a.label < o[2]) {
                                                a.label = o[2], a.ops.push(i);
                                                break
                                            }
                                            o[2] && a.ops.pop(), a.trys.pop();
                                            continue
                                    }
                                    i = t.call(e, a)
                                } catch (e) {
                                    i = [6, e], n = 0
                                } finally {
                                    r = o = 0
                                }
                                if (5 & i[0]) throw i[1];
                                return {
                                    value: i[0] ? i[1] : void 0,
                                    done: !0
                                }
                            }([i, u])
                        }
                    }
                },
                f = function(e, t) {
                    for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
                    return e
                },
                l = Object.defineProperty,
                d = Object.defineProperties,
                s = Object.getOwnPropertyDescriptors,
                p = Object.getOwnPropertySymbols,
                y = Object.prototype.hasOwnProperty,
                v = Object.prototype.propertyIsEnumerable,
                h = function(e, t, r) {
                    return t in e ? l(e, t, {
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                        value: r
                    }) : e[t] = r
                },
                b = function(e, t) {
                    for (var r in t || (t = {})) y.call(t, r) && h(e, r, t[r]);
                    if (p)
                        for (var n = 0, o = p(t); n < o.length; n++) {
                            r = o[n];
                            v.call(t, r) && h(e, r, t[r])
                        }
                    return e
                },
                w = function(e, t) {
                    return d(e, s(t))
                },
                m = function(e, t, r) {
                    return new Promise((function(n, o) {
                        var i = function(e) {
                                try {
                                    u(r.next(e))
                                } catch (e) {
                                    o(e)
                                }
                            },
                            a = function(e) {
                                try {
                                    u(r.throw(e))
                                } catch (e) {
                                    o(e)
                                }
                            },
                            u = function(e) {
                                return e.done ? n(e.value) : Promise.resolve(e.value).then(i, a)
                            };
                        u((r = r.apply(e, t)).next())
                    }))
                },
                g = "undefined" != typeof window && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
                    if (0 !== arguments.length) return "object" == typeof arguments[0] ? i.compose : i.compose.apply(null, arguments)
                };
            "undefined" != typeof window && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;

            function O(e) {
                if ("object" != typeof e || null === e) return !1;
                for (var t = e; null !== Object.getPrototypeOf(t);) t = Object.getPrototypeOf(t);
                return Object.getPrototypeOf(e) === t
            }
            var E = function(e) {
                function t() {
                    for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
                    var o = e.apply(this, r) || this;
                    return Object.setPrototypeOf(o, t.prototype), o
                }
                return u(t, e), Object.defineProperty(t, Symbol.species, {
                    get: function() {
                        return t
                    },
                    enumerable: !1,
                    configurable: !0
                }), t.prototype.concat = function() {
                    for (var t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                    return e.prototype.concat.apply(this, t)
                }, t.prototype.prepend = function() {
                    for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
                    return 1 === e.length && Array.isArray(e[0]) ? new(t.bind.apply(t, f([void 0], e[0].concat(this)))) : new(t.bind.apply(t, f([void 0], e.concat(this))))
                }, t
            }(Array);

            function _() {
                return function(e) {
                    return function(e) {
                        void 0 === e && (e = {});
                        var t = e.thunk,
                            r = void 0 === t || t,
                            n = (e.immutableCheck, e.serializableCheck, new E);
                        r && ("boolean" == typeof r ? n.push(a.default) : n.push(a.default.withExtraArgument(r.extraArgument)));
                        0;
                        return n
                    }(e)
                }
            }
            var j = !0;

            function S(e) {
                var t, r = _(),
                    n = e || {},
                    o = n.reducer,
                    a = void 0 === o ? void 0 : o,
                    u = n.middleware,
                    c = void 0 === u ? r() : u,
                    l = n.devTools,
                    d = void 0 === l || l,
                    s = n.preloadedState,
                    p = void 0 === s ? void 0 : s,
                    y = n.enhancers,
                    v = void 0 === y ? void 0 : y;
                if ("function" == typeof a) t = a;
                else {
                    if (!O(a)) throw new Error('"reducer" is a required argument, and must be a function or an object of functions that can be passed to combineReducers');
                    t = (0, i.combineReducers)(a)
                }
                var h = c;
                if ("function" == typeof h && (h = h(r), !j && !Array.isArray(h))) throw new Error("when using a middleware builder function, an array of middleware must be returned");
                if (!j && h.some((function(e) {
                        return "function" != typeof e
                    }))) throw new Error("each middleware provided to configureStore must be a function");
                var w = i.applyMiddleware.apply(void 0, h),
                    m = i.compose;
                d && (m = g(b({
                    trace: !j
                }, "object" == typeof d && d)));
                var E = [w];
                Array.isArray(v) ? E = f([w], v) : "function" == typeof v && (E = v(E));
                var S = m.apply(void 0, E);
                return (0, i.createStore)(t, p, S)
            }

            function P(e, t) {
                function r() {
                    for (var r = [], n = 0; n < arguments.length; n++) r[n] = arguments[n];
                    if (t) {
                        var o = t.apply(void 0, r);
                        if (!o) throw new Error("prepareAction did not return an object");
                        return b(b({
                            type: e,
                            payload: o.payload
                        }, "meta" in o && {
                            meta: o.meta
                        }), "error" in o && {
                            error: o.error
                        })
                    }
                    return {
                        type: e,
                        payload: r[0]
                    }
                }
                return r.toString = function() {
                    return "" + e
                }, r.type = e, r.match = function(t) {
                    return t.type === e
                }, r
            }

            function A(e) {
                var t, r = {},
                    n = [],
                    o = {
                        addCase: function(e, t) {
                            var n = "string" == typeof e ? e : e.type;
                            if (n in r) throw new Error("addCase cannot be called with two reducers for the same action type");
                            return r[n] = t, o
                        },
                        addMatcher: function(e, t) {
                            return n.push({
                                matcher: e,
                                reducer: t
                            }), o
                        },
                        addDefaultCase: function(e) {
                            return t = e, o
                        }
                    };
                return e(o), [r, n, t]
            }

            function k(e) {
                var t = e.name,
                    r = e.initialState;
                if (!t) throw new Error("`name` is a required option for createSlice");
                var n = e.reducers || {},
                    i = "function" == typeof e.extraReducers ? A(e.extraReducers) : [e.extraReducers],
                    a = i[0],
                    u = void 0 === a ? {} : a,
                    c = i[1],
                    l = void 0 === c ? [] : c,
                    d = i[2],
                    s = void 0 === d ? void 0 : d,
                    p = Object.keys(n),
                    y = {},
                    v = {},
                    h = {};
                p.forEach((function(e) {
                    var r, o, i = n[e],
                        a = t + "/" + e;
                    "reducer" in i ? (r = i.reducer, o = i.prepare) : r = i, y[e] = r, v[a] = r, h[e] = o ? P(a, o) : P(a)
                }));
                var w = function(e, t, r, n) {
                    void 0 === r && (r = []);
                    var i = "function" == typeof t ? A(t) : [t, r, n],
                        a = i[0],
                        u = i[1],
                        c = i[2],
                        l = (0, o.default)(e, (function() {}));
                    return function(e, t) {
                        void 0 === e && (e = l);
                        var r = f([a[t.type]], u.filter((function(e) {
                            return (0, e.matcher)(t)
                        })).map((function(e) {
                            return e.reducer
                        })));
                        return 0 === r.filter((function(e) {
                            return !!e
                        })).length && (r = [c]), r.reduce((function(e, r) {
                            if (r) {
                                var n;
                                if ((0, o.isDraft)(e)) return void 0 === (n = r(e, t)) ? e : n;
                                if ((0, o.isDraftable)(e)) return (0, o.default)(e, (function(e) {
                                    return r(e, t)
                                }));
                                if (void 0 === (n = r(e, t))) {
                                    if (null === e) return e;
                                    throw Error("A case reducer on a non-draftable value must not return undefined")
                                }
                                return n
                            }
                            return e
                        }), e)
                    }
                }(r, b(b({}, u), v), l, s);
                return {
                    name: t,
                    reducer: w,
                    actions: h,
                    caseReducers: y
                }
            }
            var x = function(e) {
                    void 0 === e && (e = 21);
                    for (var t = "", r = e; r--;) t += "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW" [64 * Math.random() | 0];
                    return t
                },
                C = ["name", "message", "stack", "code"],
                D = function(e, t) {
                    this.payload = e, this.meta = t
                },
                R = function(e, t) {
                    this.payload = e, this.meta = t
                },
                T = function(e) {
                    if ("object" == typeof e && null !== e) {
                        for (var t = {}, r = 0, n = C; r < n.length; r++) {
                            var o = n[r];
                            "string" == typeof e[o] && (t[o] = e[o])
                        }
                        return t
                    }
                    return {
                        message: String(e)
                    }
                };

            function q(e, t, r) {
                var n = P(e + "/fulfilled", (function(e, t, r, n) {
                        return {
                            payload: e,
                            meta: w(b({}, n || {}), {
                                arg: r,
                                requestId: t,
                                requestStatus: "fulfilled"
                            })
                        }
                    })),
                    o = P(e + "/pending", (function(e, t, r) {
                        return {
                            payload: void 0,
                            meta: w(b({}, r || {}), {
                                arg: t,
                                requestId: e,
                                requestStatus: "pending"
                            })
                        }
                    })),
                    i = P(e + "/rejected", (function(e, t, n, o, i) {
                        return {
                            payload: o,
                            error: (r && r.serializeError || T)(e || "Rejected"),
                            meta: w(b({}, i || {}), {
                                arg: n,
                                requestId: t,
                                rejectedWithValue: !!o,
                                requestStatus: "rejected",
                                aborted: "AbortError" === (null == e ? void 0 : e.name),
                                condition: "ConditionError" === (null == e ? void 0 : e.name)
                            })
                        }
                    })),
                    a = "undefined" != typeof AbortController ? AbortController : function() {
                        function e() {
                            this.signal = {
                                aborted: !1,
                                addEventListener: function() {},
                                dispatchEvent: function() {
                                    return !1
                                },
                                onabort: function() {},
                                removeEventListener: function() {}
                            }
                        }
                        return e.prototype.abort = function() {
                            0
                        }, e
                    }();
                return Object.assign((function(e) {
                    return function(u, f, l) {
                        var d, s, p = (null != (d = null == r ? void 0 : r.idGenerator) ? d : x)(),
                            y = new a,
                            v = new Promise((function(e, t) {
                                return y.signal.addEventListener("abort", (function() {
                                    return t({
                                        name: "AbortError",
                                        message: s || "Aborted"
                                    })
                                }))
                            })),
                            h = !1;
                        var b = function() {
                            return m(this, null, (function() {
                                var a, d, s;
                                return c(this, (function(c) {
                                    switch (c.label) {
                                        case 0:
                                            if (c.trys.push([0, 2, , 3]), r && r.condition && !1 === r.condition(e, {
                                                    getState: f,
                                                    extra: l
                                                })) throw {
                                                name: "ConditionError",
                                                message: "Aborted due to condition callback returning false."
                                            };
                                            return h = !0, u(o(p, e, null == (a = null == r ? void 0 : r.getPendingMeta) ? void 0 : a.call(r, {
                                                requestId: p,
                                                arg: e
                                            }, {
                                                getState: f,
                                                extra: l
                                            }))), [4, Promise.race([v, Promise.resolve(t(e, {
                                                dispatch: u,
                                                getState: f,
                                                extra: l,
                                                requestId: p,
                                                signal: y.signal,
                                                rejectWithValue: function(e, t) {
                                                    return new D(e, t)
                                                },
                                                fulfillWithValue: function(e, t) {
                                                    return new R(e, t)
                                                }
                                            })).then((function(t) {
                                                if (t instanceof D) throw t;
                                                return t instanceof R ? n(t.payload, p, e, t.meta) : n(t, p, e)
                                            }))])];
                                        case 1:
                                            return d = c.sent(), [3, 3];
                                        case 2:
                                            return s = c.sent(), d = s instanceof D ? i(null, p, e, s.payload, s.meta) : i(s, p, e), [3, 3];
                                        case 3:
                                            return r && !r.dispatchConditionRejection && i.match(d) && d.meta.condition || u(d), [2, d]
                                    }
                                }))
                            }))
                        }();
                        return Object.assign(b, {
                            abort: function(e) {
                                h && (s = e, y.abort())
                            },
                            requestId: p,
                            arg: e,
                            unwrap: function() {
                                return b.then(I)
                            }
                        })
                    }
                }), {
                    pending: o,
                    rejected: i,
                    fulfilled: n,
                    typePrefix: e
                })
            }

            function I(e) {
                if (e.meta && e.meta.rejectedWithValue) throw e.payload;
                if (e.error) throw e.error;
                return e.payload
            }(0, o.enableES5)()
        }
    }
]);