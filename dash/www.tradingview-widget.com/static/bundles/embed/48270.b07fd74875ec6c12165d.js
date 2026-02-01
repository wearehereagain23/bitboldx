"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [48270], {
        625422: (e, t, i) => {
            t.transformPoint = t.translationMatrix = t.scalingMatrix = t.rotationMatrix = void 0;
            var n = i(86441);
            t.rotationMatrix = function(e) {
                var t = Math.cos(e),
                    i = Math.sin(e);
                return [
                    [t, -i, 0],
                    [i, t, 0],
                    [0, 0, 1]
                ]
            }, t.scalingMatrix = function(e, t) {
                return [
                    [e, 0, 0],
                    [0, t, 0],
                    [0, 0, 1]
                ]
            }, t.translationMatrix = function(e, t) {
                return [
                    [1, 0, e],
                    [0, 1, t],
                    [0, 0, 1]
                ]
            }, t.transformPoint = function(e, t) {
                for (var i = [t.x, t.y, 1], r = [0, 0, 0], s = 0; s < 3; s++)
                    for (var a = 0; a < 3; a++) r[s] += i[a] * e[s][a];
                return new n.Point(r[0], r[1])
            }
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
                }, e.prototype._reinstallResolutionListener = function() {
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
                CanvasRenderingTarget2D: () => l,
                bindCanvasElementBitmapSizeTo: () => a,
                equalSizes: () => n.equalSizes,
                size: () => n.size,
                tryCreateCanvasRenderingTarget2D: () => u
            });
            var n = i(341161),
                r = i(340159),
                s = function() {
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
                    }, e.prototype.applySuggestedBitmapSize = function() {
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
                            var t = o(this._canvasElement);
                            if (null === t) throw new Error("No window is associated with the canvas");
                            this._devicePixelRatioObservable = (0, r.createObservable)(t), this._devicePixelRatioObservable.subscribe((function() {
                                return e._invalidateBitmapSize()
                            })), this._invalidateBitmapSize()
                        }
                    }, e.prototype._invalidateBitmapSize = function() {
                        var e, t;
                        if (null !== this._canvasElement) {
                            var i = o(this._canvasElement);
                            if (null !== i) {
                                var r = null !== (t = null === (e = this._devicePixelRatioObservable) || void 0 === e ? void 0 : e.value) && void 0 !== t ? t : i.devicePixelRatio,
                                    s = this._canvasElement.getClientRects(),
                                    a = void 0 !== s[0] ? function(e, t) {
                                        return (0, n.size)({
                                            width: Math.round(e.left * t + e.width * t) - Math.round(e.left * t),
                                            height: Math.round(e.top * t + e.height * t) - Math.round(e.top * t)
                                        })
                                    }(s[0], r) : (0, n.size)({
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
                                    s = (0, n.size)({
                                        width: r.inlineSize,
                                        height: r.blockSize
                                    });
                                e._suggestNewBitmapSize(s)
                            }
                        })), this._canvasElementResizeObserver.observe(this._canvasElement, {
                            box: "device-pixel-content-box"
                        }))
                    }, e
                }();

            function a(e, t) {
                if ("device-pixel-content-box" === t.type) return new s(e, t.transform, t.options);
                throw new Error("Unsupported binding target")
            }

            function o(e) {
                return e.ownerDocument.defaultView
            }
            var l = function() {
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

            function u(e, t) {
                var i = e.canvasElementClientSize;
                if (0 === i.width || 0 === i.height) return null;
                var n = e.bitmapSize;
                if (0 === n.width || 0 === n.height) return null;
                var r = e.canvasElement.getContext("2d", t);
                return null === r ? null : new l(r, i, n)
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
        757394: (e, t, i) => {
            i.d(t, {
                default: () => n
            });
            const n = function(e, t, i, n) {
                for (var r = e.length, s = i + (n ? 1 : -1); n ? s-- : ++s < r;)
                    if (t(e[s], s, e)) return s;
                return -1
            }
        },
        898341: (e, t, i) => {
            i.d(t, {
                default: () => u
            });
            var n = i(218573),
                r = i(366711),
                s = i(154404),
                a = i(456052),
                o = r.default ? r.default.isConcatSpreadable : void 0;
            const l = function(e) {
                return (0, a.default)(e) || (0, s.default)(e) || !!(o && e && e[o])
            };
            const u = function e(t, i, r, s, a) {
                var o = -1,
                    u = t.length;
                for (r || (r = l), a || (a = []); ++o < u;) {
                    var h = t[o];
                    i > 0 && r(h) ? i > 1 ? e(h, i - 1, r, s, a) : (0, n.default)(a, h) : s || (a[a.length] = h)
                }
                return a
            }
        },
        724982: (e, t, i) => {
            i.d(t, {
                default: () => a
            });
            var n = i(523351),
                r = i(175933),
                s = i(634451);
            const a = function(e) {
                return (0, s.default)((0, r.default)(e, void 0, n.default), e + "")
            }
        },
        25043: (e, t, i) => {
            i.d(t, {
                default: () => r
            });
            var n = i(732016);
            const r = function(e) {
                return (0, n.default)(e, 4)
            }
        },
        84447: (e, t, i) => {
            i.d(t, {
                default: () => c
            });
            var n = i(648980),
                r = i(649634),
                s = i(377251);
            const a = function(e) {
                return function(t, i, a) {
                    var o = Object(t);
                    if (!(0, r.default)(t)) {
                        var l = (0, n.default)(i, 3);
                        t = (0, s.default)(t), i = function(e) {
                            return l(o[e], e, o)
                        }
                    }
                    var u = e(t, i, a);
                    return u > -1 ? o[l ? t[u] : u] : void 0
                }
            };
            var o = i(757394),
                l = i(256882),
                u = Math.max,
                h = Math.min;
            const c = a((function(e, t, i) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var s = r - 1;
                return void 0 !== i && (s = (0, l.default)(i), s = i < 0 ? u(r + s, 0) : h(s, r - 1)), (0, o.default)(e, (0, n.default)(t, 3), s, !0)
            }))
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
        802564: (e, t, i) => {
            i.d(t, {
                default: () => d
            });
            var n = i(728019),
                r = i(732016),
                s = i(130440),
                a = i(355762),
                o = i(652949),
                l = i(554098);
            const u = function(e) {
                return (0, l.default)(e) ? void 0 : e
            };
            var h = i(724982),
                c = i(596842);
            const d = (0, h.default)((function(e, t) {
                var i = {};
                if (null == e) return i;
                var l = !1;
                t = (0, n.default)(t, (function(t) {
                    return t = (0, a.default)(t, e), l || (l = t.length > 1), t
                })), (0, o.default)(e, (0, c.default)(e), i), l && (i = (0, r.default)(i, 7, u));
                for (var h = t.length; h--;)(0, s.default)(i, t[h]);
                return i
            }))
        }
    }
]);