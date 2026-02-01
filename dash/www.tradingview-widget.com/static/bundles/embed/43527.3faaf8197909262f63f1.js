"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [43527, 75947], {
        687795: e => {
            const t = 55296,
                i = 127995,
                n = 127999,
                r = [776, 2359, 2359, 2367, 2367, 2984, 3007, 3021, 3633, 3635, 3648, 3657, 4352, 4449, 4520];

            function o(e) {
                if ("string" != typeof e) throw new Error("string cannot be undefined or null");
                const t = [];
                let i = 0,
                    n = 0;
                for (; i < e.length;) n += a(i + n, e), c(e[i + n]) && n++, u(e[i + n]) && n++, l(e[i + n]) && n++, h(e[i + n]) ? n++ : (t.push(e.substring(i, i + n)), i += n, n = 0);
                return t
            }

            function a(e, r) {
                const o = r[e];
                if (! function(e) {
                        return e && f(e[0].charCodeAt(0), t, 56319)
                    }(o) || e === r.length - 1) return 1;
                const a = o + r[e + 1];
                let u = r.substring(e + 2, e + 5);
                return s(a) && s(u) || function(e) {
                    return f(d(e), i, n)
                }(u) ? 4 : 2
            }

            function s(e) {
                return f(d(e), 127462, 127487)
            }

            function u(e) {
                return "string" == typeof e && f(e.charCodeAt(0), 65024, 65039)
            }

            function l(e) {
                return "string" == typeof e && f(e.charCodeAt(0), 8400, 8447)
            }

            function c(e) {
                return "string" == typeof e && -1 !== r.indexOf(e.charCodeAt(0))
            }

            function h(e) {
                return "string" == typeof e && 8205 === e.charCodeAt(0)
            }

            function d(e) {
                return (e.charCodeAt(0) - t << 10) + (e.charCodeAt(1) - 56320) + 65536
            }

            function f(e, t, i) {
                return e >= t && e <= i
            }
            e.exports = o, e.exports.substr = function(e, t, i) {
                const n = o(e);
                if (void 0 === t) return e;
                if (t >= n.length) return "";
                const r = n.length - t;
                let a = t + (void 0 === i ? r : i);
                return a > t + r && (a = void 0), n.slice(t, a).join("")
            }
        },
        179658: (e, t, i) => {
            i.d(t, {
                default: () => u
            });
            const n = e => e instanceof Date,
                r = e => null != e && "object" == typeof e,
                o = (e, ...t) => Object.prototype.hasOwnProperty.call(e, ...t),
                a = e => r(e) && (e => 0 === Object.keys(e).length)(e),
                s = (e, t) => {
                    if (e === t) return {};
                    if (!r(e) || !r(t)) return t;
                    const i = Object.keys(e).reduce(((e, i) => (o(t, i) || (e[i] = void 0), e)), Object.create(null));
                    return n(e) || n(t) ? e.valueOf() == t.valueOf() ? {} : t : Object.keys(t).reduce(((i, r) => {
                        if (!o(e, r)) return i[r] = t[r], i;
                        const u = s(e[r], t[r]);
                        return !a(u) || n(u) || !a(e[r]) && a(t[r]) ? (i[r] = u, i) : i
                    }), i)
                },
                u = s
        },
        340159: (e, t, i) => {
            i.d(t, {
                createObservable: () => r
            });
            var n = function() {
                function e(e) {
                    var t = this;
                    this._resolutionListener = function() {
                        return t._onResolutionChanged()
                    }, this._resolutionMediaQueryList = null, this._observers = [], this._window = e, this._installResolutionListener()
                }
                return e.prototype.dispose = function() {
                        this._uninstallResolutionListener(), this._window = null
                    }, Object.defineProperty(e.prototype, "value", {
                        get: function() {
                            return this._window.devicePixelRatio
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.subscribe = function(e) {
                        var t = this,
                            i = {
                                next: e
                            };
                        return this._observers.push(i), {
                            unsubscribe: function() {
                                t._observers = t._observers.filter((function(e) {
                                    return e !== i
                                }))
                            }
                        }
                    }, e.prototype._installResolutionListener = function() {
                        if (null !== this._resolutionMediaQueryList) throw new Error("Resolution listener is already installed");
                        var e = this._window.devicePixelRatio;
                        this._resolutionMediaQueryList = this._window.matchMedia("all and (resolution: ".concat(e, "dppx)")), this._resolutionMediaQueryList.addListener(this._resolutionListener)
                    }, e.prototype._uninstallResolutionListener = function() {
                        null !== this._resolutionMediaQueryList && (this._resolutionMediaQueryList.removeListener(this._resolutionListener), this._resolutionMediaQueryList = null)
                    },
                    e.prototype._reinstallResolutionListener = function() {
                        this._uninstallResolutionListener(), this._installResolutionListener()
                    }, e.prototype._onResolutionChanged = function() {
                        var e = this;
                        this._observers.forEach((function(t) {
                            return t.next(e._window.devicePixelRatio)
                        })), this._reinstallResolutionListener()
                    }, e
            }();

            function r(e) {
                return new n(e)
            }
        },
        871934: (e, t, i) => {
            i.d(t, {
                CanvasRenderingTarget2D: () => u,
                bindCanvasElementBitmapSizeTo: () => a,
                equalSizes: () => n.equalSizes,
                size: () => n.size,
                tryCreateCanvasRenderingTarget2D: () => l
            });
            var n = i(341161),
                r = i(340159),
                o = function() {
                    function e(e, t, i) {
                        var r;
                        this._canvasElement = null, this._bitmapSizeChangedListeners = [], this._suggestedBitmapSize = null, this._suggestedBitmapSizeChangedListeners = [], this._devicePixelRatioObservable = null, this._canvasElementResizeObserver = null, this._canvasElement = e, this._canvasElementClientSize = (0, n.size)({
                            width: this._canvasElement.clientWidth,
                            height: this._canvasElement.clientHeight
                        }), this._transformBitmapSize = null != t ? t : function(e) {
                            return e
                        }, this._allowResizeObserver = null === (r = null == i ? void 0 : i.allowResizeObserver) || void 0 === r || r, this._chooseAndInitObserver()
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
                                return (0, n.size)({
                                    width: this.canvasElement.width,
                                    height: this.canvasElement.height
                                })
                            },
                            enumerable: !1,
                            configurable: !0
                        }), e.prototype.resizeCanvasElement = function(e) {
                            this._canvasElementClientSize = (0, n.size)(e), this.canvasElement.style.width = "".concat(this._canvasElementClientSize.width, "px"), this.canvasElement.style.height = "".concat(this._canvasElementClientSize.height, "px"), this._invalidateBitmapSize()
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
                        },
                        e.prototype.applySuggestedBitmapSize = function() {
                            if (null !== this._suggestedBitmapSize) {
                                var e = this._suggestedBitmapSize;
                                this._suggestedBitmapSize = null, this._resizeBitmap(e), this._emitSuggestedBitmapSizeChanged(e, this._suggestedBitmapSize)
                            }
                        }, e.prototype._resizeBitmap = function(e) {
                            var t = this.bitmapSize;
                            (0, n.equalSizes)(t, e) || (this.canvasElement.width = e.width, this.canvasElement.height = e.height, this._emitBitmapSizeChanged(t, e))
                        }, e.prototype._emitBitmapSizeChanged = function(e, t) {
                            var i = this;
                            this._bitmapSizeChangedListeners.forEach((function(n) {
                                return n.call(i, e, t)
                            }))
                        }, e.prototype._suggestNewBitmapSize = function(e) {
                            var t = this._suggestedBitmapSize,
                                i = (0, n.size)(this._transformBitmapSize(e, this._canvasElementClientSize)),
                                r = (0, n.equalSizes)(this.bitmapSize, i) ? null : i;
                            null === t && null === r || null !== t && null !== r && (0, n.equalSizes)(t, r) || (this._suggestedBitmapSize = r, this._emitSuggestedBitmapSizeChanged(t, r))
                        }, e.prototype._emitSuggestedBitmapSizeChanged = function(e, t) {
                            var i = this;
                            this._suggestedBitmapSizeChangedListeners.forEach((function(n) {
                                return n.call(i, e, t)
                            }))
                        }, e.prototype._chooseAndInitObserver = function() {
                            var e = this;
                            this._allowResizeObserver ? new Promise((function(e) {
                                var t = new ResizeObserver((function(i) {
                                    e(i.every((function(e) {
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
                                var i = s(this._canvasElement);
                                if (null !== i) {
                                    var r = null !== (t = null === (e = this._devicePixelRatioObservable) || void 0 === e ? void 0 : e.value) && void 0 !== t ? t : i.devicePixelRatio,
                                        o = this._canvasElement.getClientRects(),
                                        a = void 0 !== o[0] ? function(e, t) {
                                            return (0, n.size)({
                                                width: Math.round(e.left * t + e.width * t) - Math.round(e.left * t),
                                                height: Math.round(e.top * t + e.height * t) - Math.round(e.top * t)
                                            })
                                        }(o[0], r) : (0, n.size)({
                                            width: this._canvasElementClientSize.width * r,
                                            height: this._canvasElementClientSize.height * r
                                        });
                                    this._suggestNewBitmapSize(a)
                                }
                            }
                        }, e.prototype._initResizeObserver = function() {
                            var e = this;
                            null !== this._canvasElement && (this._canvasElementResizeObserver = new ResizeObserver((function(t) {
                                var i = t.find((function(t) {
                                    return t.target === e._canvasElement
                                }));
                                if (i && i.devicePixelContentBoxSize && i.devicePixelContentBoxSize[0]) {
                                    var r = i.devicePixelContentBoxSize[0],
                                        o = (0, n.size)({
                                            width: r.inlineSize,
                                            height: r.blockSize
                                        });
                                    e._suggestNewBitmapSize(o)
                                }
                            })), this._canvasElementResizeObserver.observe(this._canvasElement, {
                                box: "device-pixel-content-box"
                            }))
                        }, e
                }();

            function a(e, t) {
                if ("device-pixel-content-box" === t.type) return new o(e, t.transform, t.options);
                throw new Error("Unsupported binding target")
            }

            function s(e) {
                return e.ownerDocument.defaultView
            }
            var u = function() {
                function e(e, t, i) {
                    if (0 === t.width || 0 === t.height) throw new TypeError("Rendering target could only be created on a media with positive width and height");
                    if (this._mediaSize = t, 0 === i.width || 0 === i.height) throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
                    this._bitmapSize = i, this._context = e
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
                var i = e.canvasElementClientSize;
                if (0 === i.width || 0 === i.height) return null;
                var n = e.bitmapSize;
                if (0 === n.width || 0 === n.height) return null;
                var r = e.canvasElement.getContext("2d", t);
                return null === r ? null : new u(r, i, n)
            }
        },
        341161: (e, t, i) => {
            function n(e) {
                var t = e.width,
                    i = e.height;
                if (t < 0) throw new Error("Negative width is not allowed for Size");
                if (i < 0) throw new Error("Negative height is not allowed for Size");
                return {
                    width: t,
                    height: i
                }
            }

            function r(e, t) {
                return e.width === t.width && e.height === t.height
            }
            i.d(t, {
                equalSizes: () => r,
                size: () => n
            })
        },
        813691: (e, t, i) => {
            i.d(t, {
                default: () => s
            });
            var n = i(876507),
                r = i(377251);
            const o = function(e, t) {
                return e && (0, n.default)(e, t, r.default)
            };
            var a = i(649634);
            const s = function(e, t) {
                return function(i, n) {
                    if (null == i) return i;
                    if (!(0, a.default)(i)) return e(i, n);
                    for (var r = i.length, o = t ? r : -1, s = Object(i);
                        (t ? o-- : ++o < r) && !1 !== n(s[o], o, s););
                    return i
                }
            }(o)
        },
        898341: (e, t, i) => {
            i.d(t, {
                default: () => l
            });
            var n = i(218573),
                r = i(366711),
                o = i(154404),
                a = i(456052),
                s = r.default ? r.default.isConcatSpreadable : void 0;
            const u = function(e) {
                return (0, a.default)(e) || (0, o.default)(e) || !!(s && e && e[s])
            };
            const l = function e(t, i, r, o, a) {
                var s = -1,
                    l = t.length;
                for (r || (r = u), a || (a = []); ++s < l;) {
                    var c = t[s];
                    i > 0 && r(c) ? i > 1 ? e(c, i - 1, r, o, a) : (0, n.default)(a, c) : o || (a[a.length] = c)
                }
                return a
            }
        },
        648980: (e, t, i) => {
            i.d(t, {
                default: () => y
            });
            var n = i(87593),
                r = i(412189);
            const o = function(e, t, i, o) {
                var a = i.length,
                    s = a,
                    u = !o;
                if (null == e) return !s;
                for (e = Object(e); a--;) {
                    var l = i[a];
                    if (u && l[2] ? l[1] !== e[l[0]] : !(l[0] in e)) return !1
                }
                for (; ++a < s;) {
                    var c = (l = i[a])[0],
                        h = e[c],
                        d = l[1];
                    if (u && l[2]) {
                        if (void 0 === h && !(c in e)) return !1
                    } else {
                        var f = new n.default;
                        if (o) var v = o(h, d, c, e, t, f);
                        if (!(void 0 === v ? (0, r.default)(d, h, 3, o, f) : v)) return !1
                    }
                }
                return !0
            };
            var a = i(182433);
            const s = function(e) {
                return e == e && !(0, a.default)(e)
            };
            var u = i(377251);
            const l = function(e) {
                for (var t = (0, u.default)(e), i = t.length; i--;) {
                    var n = t[i],
                        r = e[n];
                    t[i] = [n, r, s(r)]
                }
                return t
            };
            const c = function(e, t) {
                return function(i) {
                    return null != i && (i[e] === t && (void 0 !== t || e in Object(i)))
                }
            };
            const h = function(e) {
                var t = l(e);
                return 1 == t.length && t[0][2] ? c(t[0][0], t[0][1]) : function(i) {
                    return i === e || o(i, e, t)
                }
            };
            var d = i(954029),
                f = i(424720),
                v = i(261070),
                p = i(213383);
            const g = function(e, t) {
                return (0, v.default)(e) && s(t) ? c((0, p.default)(e), t) : function(i) {
                    var n = (0, d.default)(i, e);
                    return void 0 === n && n === t ? (0, f.default)(i, e) : (0, r.default)(t, n, 3)
                }
            };
            var _ = i(876402),
                b = i(456052);
            const m = function(e) {
                return function(t) {
                    return null == t ? void 0 : t[e]
                }
            };
            var z = i(549084);
            const S = function(e) {
                return function(t) {
                    return (0, z.default)(t, e)
                }
            };
            const w = function(e) {
                return (0, v.default)(e) ? m((0, p.default)(e)) : S(e)
            };
            const y = function(e) {
                return "function" == typeof e ? e : null == e ? _.default : "object" == typeof e ? (0, b.default)(e) ? g(e[0], e[1]) : h(e) : w(e)
            }
        },
        123188: (e, t, i) => {
            i.d(t, {
                default: () => u
            });
            var n = i(161572),
                r = i(355762),
                o = i(399313),
                a = i(182433),
                s = i(213383);
            const u = function(e, t, i, u) {
                if (!(0, a.default)(e)) return e;
                for (var l = -1, c = (t = (0, r.default)(t, e)).length, h = c - 1, d = e; null != d && ++l < c;) {
                    var f = (0, s.default)(t[l]),
                        v = i;
                    if ("__proto__" === f || "constructor" === f || "prototype" === f) return e;
                    if (l != h) {
                        var p = d[f];
                        void 0 === (v = u ? u(p, f, d) : void 0) && (v = (0, a.default)(p) ? p : (0, o.default)(t[l + 1]) ? [] : {})
                    }(0, n.default)(d, f, v), d = d[f]
                }
                return e
            }
        },
        724982: (e, t, i) => {
            i.d(t, {
                default: () => a
            });
            var n = i(523351),
                r = i(175933),
                o = i(634451);
            const a = function(e) {
                return (0, o.default)((0, r.default)(e, void 0, n.default), e + "")
            }
        },
        523351: (e, t, i) => {
            i.d(t, {
                default: () => r
            });
            var n = i(898341);
            const r = function(e) {
                return (null == e ? 0 : e.length) ? (0, n.default)(e, 1) : []
            }
        },
        954029: (e, t, i) => {
            i.d(t, {
                default: () => r
            });
            var n = i(549084);
            const r = function(e, t, i) {
                var r = null == e ? void 0 : (0, n.default)(e, t);
                return void 0 === r ? i : r
            }
        },
        424720: (e, t, i) => {
            i.d(t, {
                default: () => h
            });
            const n = function(e, t) {
                return null != e && t in Object(e)
            };
            var r = i(355762),
                o = i(154404),
                a = i(456052),
                s = i(399313),
                u = i(965743),
                l = i(213383);
            const c = function(e, t, i) {
                for (var n = -1, c = (t = (0, r.default)(t, e)).length, h = !1; ++n < c;) {
                    var d = (0, l.default)(t[n]);
                    if (!(h = null != e && i(e, d))) break;
                    e = e[d]
                }
                return h || ++n != c ? h : !!(c = null == e ? 0 : e.length) && (0, u.default)(c) && (0, s.default)(d, c) && ((0, a.default)(e) || (0, o.default)(e))
            };
            const h = function(e, t) {
                return null != e && c(e, t, n)
            }
        },
        715943: (e, t, i) => {
            i.d(t, {
                default: () => d
            });
            var n = i(589815),
                r = i(726617),
                o = i(154404),
                a = i(456052),
                s = i(649634),
                u = i(232437),
                l = i(5196),
                c = i(109125),
                h = Object.prototype.hasOwnProperty;
            const d = function(e) {
                if (null == e) return !0;
                if ((0, s.default)(e) && ((0, a.default)(e) || "string" == typeof e || "function" == typeof e.splice || (0, u.default)(e) || (0, c.default)(e) || (0, o.default)(e))) return !e.length;
                var t = (0, r.default)(e);
                if ("[object Map]" == t || "[object Set]" == t) return !e.size;
                if ((0, l.default)(e)) return !(0, n.default)(e).length;
                for (var i in e)
                    if (h.call(e, i)) return !1;
                return !0
            }
        },
        802564: (e, t, i) => {
            i.d(t, {
                default: () => d
            });
            var n = i(728019),
                r = i(732016),
                o = i(130440),
                a = i(355762),
                s = i(652949),
                u = i(554098);
            const l = function(e) {
                return (0, u.default)(e) ? void 0 : e
            };
            var c = i(724982),
                h = i(596842);
            const d = (0, c.default)((function(e, t) {
                var i = {};
                if (null == e) return i;
                var u = !1;
                t = (0, n.default)(t, (function(t) {
                    return t = (0, a.default)(t, e), u || (u = t.length > 1), t
                })), (0, s.default)(e, (0, h.default)(e), i), u && (i = (0, r.default)(i, 7, l));
                for (var c = t.length; c--;)(0, o.default)(i, t[c]);
                return i
            }))
        },
        352315: (e, t, i) => {
            i.d(t, {
                default: () => u
            });
            const n = function(e, t, i, n) {
                var r = -1,
                    o = null == e ? 0 : e.length;
                for (n && o && (i = e[++r]); ++r < o;) i = t(i, e[r], r, e);
                return i
            };
            var r = i(813691),
                o = i(648980);
            const a = function(e, t, i, n, r) {
                return r(e, (function(e, r, o) {
                    i = n ? (n = !1, e) : t(i, e, r, o)
                })), i
            };
            var s = i(456052);
            const u = function(e, t, i) {
                var u = (0, s.default)(e) ? n : a,
                    l = arguments.length < 3;
                return u(e, (0, o.default)(t, 4), i, l, r.default)
            }
        },
        219780: (e, t, i) => {
            i.d(t, {
                default: () => r
            });
            var n = i(123188);
            const r = function(e, t, i) {
                return null == e ? e : (0, n.default)(e, t, i)
            }
        }
    }
]);