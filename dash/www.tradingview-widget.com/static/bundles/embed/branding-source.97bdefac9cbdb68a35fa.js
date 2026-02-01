(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [30187], {
        759449: t => {
            t.exports = {}
        },
        650401: (t, e, i) => {
            "use strict";
            i.d(e, {
                getWidgetSheriffActions: () => h
            });
            var n = i(735566),
                o = i(803912),
                s = i(952598);
            const a = window.WIDGET_SHERIFF_HOST || "https://widget-sheriff.xstaging-widget.tv",
                r = (0, n.getLogger)("WidgetSheriff.Widget");
            let l = null;
            async function h() {
                return null === l && (l = await async function() {
                    const t = function() {
                        if (document.location.ancestorOrigins && document.location.ancestorOrigins.length) return document.location.ancestorOrigins[document.location.ancestorOrigins.length - 1];
                        try {
                            return new URL(document.referrer).origin
                        } catch (t) {
                            return document.location.origin || null
                        }
                    }();
                    if (null === t) return r.logWarn("ancestorOrigin is undefined"), Promise.resolve([]);
                    const e = new URL("/sheriff/api/v1/rules/search", a);
                    e.searchParams.append("origin", t);
                    return (await (0, o.fetch)(e.toJSON()).then((t => {
                        if (!t.ok) throw new Error("Guard request error occured");
                        return 204 === t.status ? Promise.resolve({
                            actions: []
                        }) : t.json()
                    })).catch((t => (r.logWarn(t.message), Promise.resolve({
                        actions: []
                    }))))).actions.filter((t => s.widgetSheriffActions.has(t)))
                }()), Promise.resolve(l)
            }
        },
        952598: (t, e, i) => {
            "use strict";
            var n;
            i.d(e, {
                    KnownAction: () => n,
                    widgetSheriffActions: () => o
                }),
                function(t) {
                    t.Expand = "expand-logo", t.LargeTradeLogo = "large-trade-logo"
                }(n || (n = {}));
            const o = new Set([n.Expand, n.LargeTradeLogo])
        },
        439563: (t, e, i) => {
            "use strict";
            async function n() {
                const t = (await Promise.all([i.e(73034), i.e(3567), i.e(36683)]).then(i.bind(i, 469449))).getTrackerInstance();
                return t || null
            }
            i.d(e, {
                getEmbedWidgetTracker: () => n
            })
        },
        257145: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                LINESTYLE_DASHED: () => s,
                LINESTYLE_DOTTED: () => o,
                LINESTYLE_LARGE_DASHED: () => a,
                LINESTYLE_SMALL_DASHED: () => l,
                LINESTYLE_SOLID: () => n,
                LINESTYLE_SPARSE_DOTTED: () => r
            });
            const n = 0,
                o = 1,
                s = 2,
                a = 3,
                r = 4,
                l = 5
        },
        850117: (t, e, i) => {
            "use strict";
            i.d(e, {
                CircularCacheBuffer: () => s
            });
            var n = i(650151);

            function o(t) {
                const {
                    prevItem: e,
                    nextItem: i
                } = t;
                null !== e && (e.nextItem = i), null !== i && (i.prevItem = e)
            }
            class s {
                constructor(t = 0, e = 1.3) {
                    this._cache = new Map, this._lastItem = null, this._firstItem = null, this._size = t, this._sizeLimited = t > 0, this._capacityFactor = e
                }
                set(t, e) {
                    const i = {
                        key: t,
                        value: e,
                        prevItem: this._lastItem,
                        nextItem: null
                    };
                    null !== this._lastItem && (this._lastItem.nextItem = i);
                    const n = this._cache.get(t);
                    return void 0 !== n && (o(n), n === this._firstItem && (this._firstItem = n.nextItem)), this._cache.set(t, i), this._lastItem = i, null === this._firstItem && (this._firstItem = i), this._sizeLimited && this._cache.size > this._size * this._capacityFactor && this._removeExtraItems(), this
                }
                has(t) {
                    return this._cache.has(t)
                }
                get(t) {
                    const e = this._cache.get(t);
                    if (void 0 === e) return e;
                    if (e === this._firstItem && (this._firstItem = e.nextItem ? ? e), e !== this._lastItem) {
                        o(e);
                        const t = (0, n.ensureNotNull)(this._lastItem);
                        t.nextItem = e, e.prevItem = t, e.nextItem = null, this._lastItem = e
                    }
                    return e.value
                }
                clear() {
                    this._cache.clear(), this._firstItem = null, this._lastItem = null
                }
                delete(t) {
                    const e = this._cache.get(t);
                    return void 0 !== e && (o(e), e === this._lastItem && (this._lastItem = e.prevItem), e === this._firstItem && (this._firstItem = e.nextItem)),
                        this._cache.delete(t)
                }* entries() {
                    if (null !== this._firstItem)
                        for (let t = this._firstItem; null !== t; t = t.nextItem) yield [t.key, t.value]
                }
                state() {
                    const t = [];
                    for (const [e, i] of this.entries()) t.push([e, i]);
                    return t
                }
                restoreState(t) {
                    for (const e of t) this.set(e[0], e[1])
                }
                _removeExtraItems() {
                    const t = this._cache.size - this._size;
                    let e = (0, n.ensureNotNull)(this._firstItem);
                    for (let i = 0; i < t; i += 1) this._cache.delete(e.key), e = (0, n.ensureNotNull)(e.nextItem);
                    e.prevItem = null, this._firstItem = e
                }
            }
        },
        68777: (t, e, i) => {
            "use strict";
            i.d(e, {
                accumulate: () => r,
                combine: () => a,
                combineWithFilteredUpdate: () => s
            });
            var n = i(820028);

            function o(t, e, ...i) {
                let o = null;
                const s = (...e) => t(...e.map((t => t.value())), o ? .value()),
                    a = o = new n.WatchedValue(s(...i)),
                    r = () => {
                        const t = i.map(((t, e) => t.value()));
                        e(...t) && a.setValue(s(...i))
                    },
                    l = i.map((t => t.spawn()));
                for (const t of l) t.subscribe(r);
                return a.readonly().spawn((() => {
                    l.forEach((t => t.destroy())), i.forEach((t => t.release()))
                }))
            }

            function s(t, e, ...i) {
                return o(t, e, ...i)
            }

            function a(t, ...e) {
                return o(t, (() => !0), ...e)
            }

            function r(t, e, ...i) {
                let o = null;
                const s = a(((...t) => (t.splice(-1), t)), ...i),
                    r = e.spawn(),
                    l = (e, ...i) => {
                        const n = e.map((t => t.value()));
                        return t(n, ...i, o ? .value())
                    },
                    h = o = new n.WatchedValue(l(r.value(), ...s.value()));
                let c = [];
                const d = () => {
                        h.setValue(l(c, ...s.value()))
                    },
                    u = t => {
                        c.forEach((t => t.destroy())), c = t.map((t => t.spawn())), c.forEach((t => t.subscribe(d))), d()
                    };
                u(r.value()), r.subscribe(u), s.subscribe(d);
                return h.readonly().spawn((() => {
                    c.forEach((t => t.destroy())), r.destroy(), s.destroy(), e.release()
                }))
            }
        },
        417252: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                addBrandingSource: () => ft
            });
            var n = i(68777),
                o = i(272938),
                s = i(871934),
                a = i(290484),
                r = i(86441),
                l = i(934026),
                h = i(790188),
                c = i(650151),
                d = i(444372),
                u = i(638456),
                g = i(931924),
                _ = i(840514),
                m = i(731974),
                p = i(335048),
                f = i(534328),
                w = i(913950),
                v = i(688857),
                b = i(964401),
                y = i(133887),
                x = i(109101),
                S = i(437861),
                z = i(650401),
                C = i(952598),
                B = i(778016),
                P = i(338242),
                L = i(960433),
                A = i(278688),
                T = i(910282),
                M = i(765935),
                R = i(89378),
                k = i(594696),
                E = i(580840),
                I = i(770093),
                D = i(664739),
                W = i(520990),
                O = i(761119);
            i(759449);
            const V = {
                    customBrandingTradingViewText: h.colorsPalette["color-brand"],
                    customBrandingText: h.colorsPalette["color-cold-gray-850"],
                    background: h.colorsPalette["color-cold-gray-900"],
                    shadow: h.colorsPalette["color-cold-gray-700"],
                    text: h.colorsPalette["color-white"],
                    staticTextBackground: (0, f.generateColor)(h.colorsPalette["color-cold-gray-800"], 20),
                    logo: h.colorsPalette["color-white"],
                    platformBgColor: h.colorsPalette["color-cold-gray-900"],
                    platformFgColor: h.colorsPalette["color-cold-gray-200"]
                },
                H = {
                    customBrandingTradingViewText: h.colorsPalette["color-brand"],
                    customBrandingText: h.colorsPalette["color-cold-gray-850"],
                    background: h.colorsPalette["color-white"],
                    shadow: h.colorsPalette["color-cold-gray-150"],
                    text: h.colorsPalette["color-cold-gray-900"],
                    staticTextBackground: (0, f.generateColor)(h.colorsPalette["color-white"], 20),
                    logo: h.colorsPalette["color-cold-gray-900"],
                    platformBgColor: h.colorsPalette["color-white"],
                    platformFgColor: h.colorsPalette["color-cold-gray-900"]
                };

            function F(t, e) {
                return t.replace(/black/g, e.platformBgColor).replace(/lightgray/g, e.platformFgColor)
            }
            const N = [
                    ["logo-light", F(E, H)],
                    ["logo-dark", F(E, V)],
                    ["pro-badge-light", F(I, H)],
                    ["pro-badge-dark", F(I, V)],
                    ["tradingview-light", F(D, H)],
                    ["tradingview-dark", F(D, V)],
                    ["logo-old-style", R],
                    ["tradingview-old-style", k],
                    ["logo-trade-with", W],
                    ["tradingview-trade-with", O]
                ],
                Z = new Map(N),
                U = "site_branding",
                q = "widget_branding",
                $ = "widget_referral_branding",
                j = "widget_custom_branding",
                G = "widget_custom_no_powered_branding",
                Y = "fundamental_branding",
                Q = "fundamental_custom_branding",
                K = "fundamental_custom_no_powered_branding",
                J = "library_branding",
                X = "library_custom_branding",
                tt = "library_custom_no_powered_branding",
                et = navigator.userAgent.toLowerCase().indexOf("chrome") > -1 && -1 === navigator.userAgent.toLowerCase().indexOf("edge"),
                it = window.urlParams || {},
                nt = window.initData || {};

            function ot(t) {
                return it[t] || nt.hashSettings[t] || ""
            }(it.referral_id || it.no_referral_id) && (0, x.enable)(it.referral_id || "", "aggressive");
            d.t(null, void 0, i(698856)), d.t(null, void 0, i(492800));
            const st = d.t(null, void 0, i(146768)),
                at = d.t(null, void 0, i(283470)),
                rt = d.t(null, void 0, i(772159)) + " ",
                lt = (0, u.onWidget)(),
                ht = lt;
            class ct extends _.CustomSourceBase {
                constructor(t, e, i) {
                    super(t, e), this._canvasWidth = 0, this._paneHeight = 0, this._left = 13, this._bottom = 36, this._layout = U, this._needToShow = !0, this._showBranding = !1, this._customLogoSrc = "", this._customLogoLink = "", this._tradingviewLogoLinkToPath = "", this._cubicBezier = new p.CubicBezier(.4, .01, .22, 1), this._openAnimation = null, this._closeAnimation = null, this._powBy = null, this._custom = null, this._destroyed = !1, this._mainSeries = this._model.mainSeries(), this._visible = i, this._showForPro = !e.onWidget();
                    const n = () => this._model.updateSource(this);
                    this._visible.subscribe(n), this._dark = e.dark().spawn(), this._dark.subscribe(n), this._checkLayout(), this._layout !== j && this._layout !== Q || (this._left = 8, this._bottom = 5);
                    const o = () => {
                        this._needToShow ? this._showBranding = !0 : this._showBranding = !1
                    };
                    this._resizeHandlerDelayed = (0, a.default)(o, 200), o(), window.addEventListener("resize", this._resizeHandlerDelayed), this._model.isSnapshot() ? this._init() : (this._mainSeries.dataEvents().symbolResolved().subscribe(this, this._init), null !== this._mainSeries.symbolInfo() && this._init()), this._renderer = {
                        draw: this.draw.bind(this),
                        hitTest: this.hitTest.bind(this)
                    }, e.onWidget() || window.loginStateChange.subscribe(this, this._init)
                }
                destroy() {
                    window.removeEventListener("resize", this._resizeHandlerDelayed), this._mainSeries.dataEvents().symbolResolved().unsubscribeAll(this), this._powBy && this._powBy.destroy(), this._model.onWidget() || window.loginStateChange.unsubscribeAll(this), this._visible.release(), this._dark.destroy(), this._destroyed = !0
                }
                paneViews(t) {
                    if (window.TradingView.printing && this._layout !== G && this._layout !== K) return [];
                    if (!this._visible.value()) return [];
                    if (this._layout === U && !this._showForPro && window.user && window.user.is_pro) return [];
                    const e = this._model.mainPane();
                    if (!e) return [];
                    const i = g.enabled("move_logo_to_main_pane");
                    let n = !1;
                    if (t.maximized().value()) n = !0;
                    else if (i) n = e.collapsed().value() ? t === this._model.panes().find((t => !t.collapsed().value())) : t.isMainPane().value();
                    else if (this._model.lastPane().collapsed().value()) {
                        const e = this._model.panes();
                        for (let i = e.length - 1; i >= 0; --i) {
                            const o = e[i];
                            if (!o.collapsed().value()) {
                                n = o === t;
                                break
                            }
                        }
                    } else n = t.isLast();
                    return n ? [{
                        renderer: this.renderer.bind(this)
                    }] : []
                }
                labelPaneViews(t) {
                    return []
                }
                priceAxisViews(t, e) {
                    return []
                }
                updateAllViews() {}
                updateViewsForPane(t) {}
                priceScale() {
                    return null
                }
                renderer(t) {
                    return this._paneHeight = t.mediaSize.height, this._canvasWidth = t.mediaSize.width, this._renderer
                }
                hasContextMenu() {
                    return !1
                }
                onClickOutside() {
                    this._hasAnimation() && this._startCloseAnimation()
                }
                hitTest(t) {
                    if (!this._showBranding || g.enabled("logo_without_link")) return null;
                    if (this._powBy && this._layout !== G && this._layout !== K && (this._powBy.hitTest(t) || this._custom && this._custom.hitTest(t))) {
                        const t = this._layout !== U || !this._model.isSnapshot() && (!window.is_authenticated || (0, B.canUpgradePlan)());
                        return new m.HitTestResult(m.HitTarget.Custom, {
                            hideCrosshairLinesOnHover: !0,
                            cursorType: t ? M.PaneCursorType.Pointer : M.PaneCursorType.Default,
                            clickHandler: () => {
                                this._openLink(), this._powBy && (this._powBy.active = !1)
                            },
                            tapHandler: () => {
                                this._hasAnimation() ? this._toggleOpenAnimatedOrOpenLink() : this._openLink()
                            },
                            mouseEnterHandler: () => {
                                this._powBy && (this._powBy.hovered = !0), this._hasAnimation() && this._startOpenAnimation()
                            },
                            mouseLeaveHandler: () => {
                                this._powBy && (this._powBy.hovered = !1, this._powBy.active = !1), this._hasAnimation() && this._startCloseAnimation()
                            },
                            mouseDownHandler: () => {
                                this._powBy && (this._powBy.active = !0)
                            },
                            mouseUpHandler: () => {
                                this._powBy && (this._powBy.active = !1)
                            }
                        })
                    }
                    return null
                }
                tvUrl() {
                    const t = nt.querySettings ? .locale ? ? nt.currentLocaleInfo ? .language,
                        e = "https://" + (0, y.getTVHostFromLocale)(t || "en");
                    let i = new URL(e); {
                        const t = this._mainSeries.proSymbol(),
                            e = nt.customer ? ? nt.widgetDefaults ? .customer;
                        if (g.enabled("referral_program_for_widget_owners")) {
                            const t = (0, x.referenceToTradingView)(),
                                e = t.indexOf("utm_source"); - 1 !== e && (i = new URL(t.slice(0, e)))
                        } else if (e) {
                            if ("twitter" === e && "/twitter-chart/" === window.location.pathname) return i.pathname = "chart", i.searchParams.append("symbol", t), i.searchParams.append("utm_source", "www.twitter.com"), i.searchParams.append("utm_campaign", "twitter-chart"), i.toString();
                            if ("telegram" === e && "/telegram/chart/" === window.location.pathname) return i.pathname = "chart", i.searchParams.append("symbol", t), i.searchParams.append("utm_source", "telegram.org"), i.searchParams.append("utm_medium", "telegram-mini-app"), i.searchParams.append("utm_campaign", "telegram-mini-app-logo"), i.toString()
                        } else i.pathname = "chart", i.searchParams.append("symbol", t);
                        const n = ot("utm_campaign");
                        i.searchParams.append("utm_source", ot("utm_source")), i.searchParams.append("utm_medium", ot("utm_medium")), i.searchParams.append("utm_campaign", n ? `${n}-logo` : ""), i.searchParams.append("utm_term", t)
                    }
                    return i.toString()
                }
                draw(t, e) {
                    if (!this._showBranding) return;
                    let i = 0;
                    it.utm = !0, (0, v.drawScaled)(t, e.horizontalPixelRatio, e.verticalPixelRatio, (() => {
                        if (this._powBy && this._powBy.show) {
                            i = this._powBy.height, t.save();
                            const n = new r.Point(this._left, this._paneHeight - this._bottom - i);
                            this._powBy.draw(n, t, e, this._canvasWidth), t.restore()
                        }
                        if (this._custom && this._custom.show) {
                            t.save();
                            const n = new r.Point(this._left, this._paneHeight - this._bottom - i - this._custom.height);
                            this._custom.draw(n, t, e), t.restore()
                        }
                    }))
                }
                _init() {
                    this._checkLayout();
                    const t = this._mainSeries.symbolInfo();
                    this._powBy && this._powBy.destroy(), this._powBy = new mt(this._layout, t ? .name || "", this._model, (() => this._model.fullUpdate())), this._custom = new pt(this._layout, this._customLogoSrc, (() => this._model.fullUpdate())), this._openAnimation = null, this._closeAnimation = null, (0, u.onWidget)() && (0, z.getWidgetSheriffActions)().then((t => {
                        t.includes(C.KnownAction.LargeTradeLogo) && this._powBy && this._powBy.showTradeWithLogo(!0), (t.includes(C.KnownAction.Expand) || t.includes(C.KnownAction.LargeTradeLogo)) && (this._startOpenAnimation(), this._closeAnimation = {
                            stop: () => {},
                            completed: () => !1
                        })
                    })), this._model.lightUpdate()
                }
                _checkLayout() {
                    if (g.enabled("widget")) {
                        const t = nt.widgetDefaults.logo || {},
                            e = g.enabled("fundamental_widget");
                        this._needToShow = !t.whitelabel, t.image ? (this._customLogoSrc = "/static/images/widget-embed-logo/" + t.image, t.no_powered_by ? this._layout = e ? K : G : this._layout = e ? Q : j) : it.referral_id || it.no_referral_id ? this._layout = $ : this._layout = e ? Y : q
                    } else this._layout = U
                }
                _startOpenAnimation() {
                    if (null !== this._openAnimation) return;
                    null !== this._closeAnimation && (this._closeAnimation.stop(), this._closeAnimation = null);
                    const t = (0, c.ensureNotNull)(this._powBy).animationStep();
                    this._openAnimation = (0, w.doAnimate)({
                        from: t,
                        to: 1,
                        duration: 200 * (1 - t),
                        easing: this._cubicBezier.easingFunc,
                        onStep: this._animatedDrawStep.bind(this)
                    })
                }
                _startCloseAnimation() {
                    if (null !== this._closeAnimation) return;
                    null !== this._openAnimation && (this._openAnimation.stop(), this._openAnimation = null);
                    const t = (0, c.ensureNotNull)(this._powBy).animationStep();
                    this._closeAnimation = (0, w.doAnimate)({
                        from: t,
                        to: 0,
                        duration: 200 * t,
                        easing: this._cubicBezier.easingFunc,
                        onStep: this._animatedDrawStep.bind(this)
                    })
                }
                _animatedDrawStep(t, e) {
                    (0, c.ensureNotNull)(this._powBy).animatedDrawStep(e), this._model.lightUpdate()
                }
                _hasAnimation() {
                    return null !== this._powBy && this._powBy.hasAnimation()
                }
                _openGoPro() {
                    window.runOrSignIn((async () => {
                        if (!(0, B.canUpgradePlan)()) return;
                        const {
                            openGoPro: t
                        } = await Promise.all([i.e(83962), i.e(88974), i.e(18883), i.e(92537), i.e(19190), i.e(39759), i.e(52186), i.e(67131), i.e(82332), i.e(59546), i.e(65161), i.e(94036), i.e(7276), i.e(29396), i.e(6796), i.e(17725), i.e(39190), i.e(82321), i.e(59844), i.e(35302), i.e(7160), i.e(98230), i.e(5246)]).then(i.bind(i, 959844));
                        this._destroyed || t({
                            goproSource: "brading"
                        }, (() => {}))
                    }), {
                        source: "branding"
                    })
                }
                _openLink() {
                    if ((0, u.isSymphonyEmbed)()) return !1;
                    if (this._layout === U) return this._model.isSnapshot() || this._openGoPro(), !1;
                    g.enabled("widget") && (0, S.sendWidgetTrackData)(this.tvUrl(), "copyright");
                    return (0, c.ensureNotNull)(window.open(this.tvUrl(), "_blank")).opener = null, !0
                }
                _toggleOpenAnimatedOrOpenLink() {
                    null !== this._openAnimation && this._openAnimation.completed() ? this._openLink() || this._startCloseAnimation() : this._startOpenAnimation()
                }
            }
            let dt = {},
                ut = {};

            function gt(t, e, i, n, o) {
                const s = ht ? ut : dt,
                    a = [e, ht && i, o && "tradeWith"].filter(Boolean).join("-"),
                    r = s[a];
                if (void 0 !== r) return r;
                const [l, h, d] = function(t, e, i) {
                    return i ? ["logo-trade-with", "tradingview-trade-with"] : [ht ? "logo-old-style" : `logo-${t}`, ht ? "tradingview-old-style" : `tradingview-${t}`, ht || !e ? void 0 : `pro-badge-${t}`]
                }(e, n, o), u = t => ht ? t.replace(/fill="#[\da-f]{6}"/gi, `fill="${i}"`) : t, g = {
                    logoImage: t(u((0, c.ensureDefined)(Z.get(l)))),
                    textImage: t(u((0, c.ensureDefined)(Z.get(h)))),
                    proBadgeImage: d ? t(u((0, c.ensureDefined)(Z.get(d)))) : void 0
                };
                return s[a] = g, g
            }
            class _t {
                constructor() {
                    this._topLeftPoint = null, this._hitTestHeight = null
                }
                hitTest(t) {
                    const e = this._getHitTestBox();
                    if (e) return (0, l.pointInBox)(t, e)
                }
                _getHitTestBox() {
                    const t = this._topLeftPoint;
                    if (t) {
                        const {
                            x: e,
                            y: i
                        } = t;
                        return (0, r.box)(t, new r.Point(e + this.width, i + (this._hitTestHeight ? ? this.height)))
                    }
                }
            }
            class mt extends _t {
                constructor(t, e, i, n) {
                    super(), this.show = !0, this.hovered = !1, this.active = !1, this._needDisplayImage = !1, this._textAnimatedAlpha = 1, this._textAnimatedAlphaStart = 1, this._textAdditionalCropWidth = 0, this._textAnimatedAlphaEnd = 1, this._badgeData = {
                        logoMargin: 0,
                        textMargin: 0,
                        width: 0
                    }, this._invertTextCropDirection = !1, this._font = `px ${T.CHART_FONT_FAMILY}`, this._txt = "TradingView", this._maximizedAnimationTextWidth = 0, this._logoWidth = 0, this._textWidthCache = new L.TextWidthCache, this._pixelRatio = {
                        horizontalPixelRatio: NaN,
                        verticalPixelRatio: NaN
                    }, this._model = i, this._layout = t, this._symbol = e, this._showTradeWithLogo = !1, this._showAnimatedBranding = g.enabled("show_animated_logo") || t === q, this._alwaysMaximized = g.enabled("logo_always_maximized") || this._model.isSnapshot() && !u.CheckMobile.any() || !u.CheckMobile.any() && !this._model.onWidget() && (!window.user || !window.user.is_pro), this._fontSize = this._showAnimatedBranding || this._layout === $ ? 11 : 14, this._showAnimatedBranding || this._layout !== j && this._layout !== Q || (this._fontSize = 12), this._sizeConstants = function(t) {
                        {
                            if (lt) return {
                                brandCircleSize: 32,
                                textAsImageWidthCompensation: 2,
                                leftOffset: 1,
                                bottomOffset: -20,
                                logoLeftOffset: 1,
                                logoTextOffset: 4
                            };
                            const e = {
                                brandCircleSize: 48,
                                textAsImageWidthCompensation: 0,
                                leftOffset: -17,
                                bottomOffset: -14,
                                logoLeftOffset: 8,
                                logoTextOffset: 1
                            };
                            return t ? u.CheckMobile.any() ? { ...e,
                                leftOffset: -21,
                                bottomOffset: -20
                            } : { ...e,
                                leftOffset: -17,
                                bottomOffset: -16
                            } : e
                        }
                    }(this._model.isSnapshot()), this.width = this._minimizedAnimationWidth(), this._animatedWidth = this.width, this.height = this._fontSize + 2, this._requestRepaint = n, this._init(), this._checkFontLoaded(), this._recalculateMetrics()
                }
                destroy() {
                    this._model.properties().childs().paneProperties.childs().background.unsubscribeAll(this), this._model.onChartThemeLoaded().unsubscribeAll(this)
                }
                hasAnimation() {
                    return this._showAnimatedBranding && !this._alwaysMaximized
                }
                animationStep() {
                    const t = this._minimizedAnimationWidth(),
                        e = this._maximizedAnimationWidth();
                    return (this._animatedWidth - t) / (e - t)
                }
                animatedDrawStep(t) {
                    const e = this._minimizedAnimationWidth(),
                        i = this._maximizedAnimationWidth();
                    this._animatedWidth = e + t * (i - e), this._textAnimatedAlpha = this._textAnimatedAlphaStart + t * (this._textAnimatedAlphaEnd - this._textAnimatedAlphaStart)
                }
                draw(t, e, i, n) {
                    const {
                        brandCircleSize: o,
                        logoLeftOffset: s,
                        leftOffset: a,
                        bottomOffset: l
                    } = this._sizeConstants;
                    this._needDisplayImage && (t = new r.Point(t.x + a, t.y - l)), this._topLeftPoint = t, e.translate(t.x, t.y);
                    const {
                        horizontalPixelRatio: h,
                        verticalPixelRatio: c
                    } = i;
                    (0, A.equalPixelRatios)(i, this._pixelRatio) || (this._textWidthCache.reset(), this._pixelRatio = {
                        horizontalPixelRatio: h,
                        verticalPixelRatio: c
                    });
                    const d = this._colors;
                    if (this._showTradeWithLogo) {
                        const t = this._getLogoImage(d.logo),
                            i = this._maximizedAnimationWidth();
                        this._drawTradeWithLogo(e, t, i)
                    } else if (this._showAnimatedBranding) {
                        if (this._needDisplayImage) {
                            const t = this._getLogoImage(d.logo);
                            this.width = this._animatedWidth, this._drawLogo(e, t, this._animatedWidth, this._animatedWidth, this._animatedWidth > (ht ? this._sizeConstants.brandCircleSize : t.logoImage.viewBox().width + this._sizeConstants.logoTextOffset + this._badgeData.logoMargin + this._badgeData.width + this._badgeData.textMargin))
                        }
                    } else if (this._layout === j || this._layout === Q) {
                        e.font = this._fontSize + this._font;
                        const t = e.measureText(this._txt).width + 2;
                        this.width = t + e.measureText("TradingView").width + 2, e.save(), e.globalAlpha = .7, e.fillStyle = this._colors.customBrandingText, e.fillText(this._txt, 0, 12), e.fillStyle = this._colors.customBrandingTradingViewText, e.fillText("TradingView", t, 12), e.restore()
                    } else if (this._layout === $) {
                        const t = this._getLogoImage(d.logo),
                            i = this._maximizedAnimationWidth();
                        this._drawLogo(e, t, i, i, !0)
                    } else if (this._needDisplayImage) {
                        const t = this._getLogoImage(d.logo);
                        e.save(), ht && this._drawBgCircle(e, o / 2);
                        const {
                            width: i,
                            height: n
                        } = t.logoImage.viewBox(), a = new r.Point(Math.round((o - i) / 2) - 1 + s, Math.floor((o - n) / 2) + 1);
                        this._drawLogoImage(e, a, t.logoImage);
                        const l = !0;
                        l && (e.translate(o + 5, Math.round(this._fontSize * ("px EuclidCircular" === this._font ? .1 : 0))), this._drawTextStroke(e), this._drawTextFill(e)), e.restore(), this.width = o, l && (this.width += this._maximizedAnimationTextWidth)
                    } else {
                        const t = !0;
                        t && (e.save(), e.translate(et ? -.5 : 0, -.5), this._drawTextStroke(e), this._drawTextFill(e), e.restore()), t && (this.width = this._maximizedAnimationTextWidth)
                    }
                }
                showTradeWithLogo(t) {
                    this._showTradeWithLogo = t
                }
                _minimizedAnimationWidth() {
                    return (ht ? this._sizeConstants.brandCircleSize : this._logoWidth) + this._badgeData.logoMargin + this._badgeData.width
                }
                _maximizedAnimationWidth() {
                    return (ht ? this._sizeConstants.brandCircleSize : this._logoWidth) + this._sizeConstants.logoTextOffset + this._maximizedAnimationTextWidth + this._badgeData.width + this._badgeData.textMargin
                }
                _drawTradeWithLogo(t, e, i) {
                    {
                        t.save(), this._drawFillRectWithRoundedCorner(t, -5, 1, 141, 38, 8, 7);
                        const {
                            width: n,
                            height: o
                        } = e.logoImage.viewBox(), s = new r.Point(Math.round(n / 2) - 19, Math.floor(o / 2) - 12);
                        this._drawLogoImage(t, s, e.logoImage);
                        const a = new r.Point(s.x + n, s.y);
                        this._drawImageCropWidth(t, a, e.textImage, i), this.width = n + Math.min(e.textImage.viewBox().width, i), t.restore()
                    }
                }
                _drawLogo(t, e, i, n, o) {
                    const {
                        brandCircleSize: s,
                        logoLeftOffset: a,
                        logoTextOffset: l
                    } = this._sizeConstants;
                    t.save(), ht && this._drawFillRectWithRoundedCorner(t, -.5, 0, i, s, s / 2);
                    const {
                        logoImage: h,
                        textImage: c,
                        proBadgeImage: d
                    } = e, {
                        width: u,
                        height: g
                    } = h.viewBox(), _ = new r.Point(Math.round((s - u) / 2) - 1 + a, Math.floor((s - g) / 2) + 1);
                    if (o) {
                        const e = new r.Point(_.x + u + l, _.y),
                            i = t.globalAlpha;
                        t.globalAlpha *= this._textAnimatedAlpha;
                        const o = n - (ht ? this._sizeConstants.brandCircleSize : this._logoWidth) - l - this._badgeData.logoMargin - this._badgeData.width;
                        this._drawImageCropWidth(t, e, c, o), t.globalAlpha = i
                    }
                    if (d) {
                        const {
                            width: e,
                            height: i
                        } = d.viewBox();
                        d.render(t, {
                            targetViewBox: {
                                x: _.x + this.width - e,
                                y: Math.floor((s - i) / 2) + 1,
                                width: e,
                                height: i
                            }
                        })
                    }
                    this._drawLogoImage(t, _, h), t.restore()
                }
                _init() {
                    ut = {}, dt = {}, this._checkLayout(), this.show && (this._updateColors(), this._updateHeight(), this._model.properties().childs().paneProperties.childs().background.subscribe(this, this._updateColors), this._model.onChartThemeLoaded().subscribe(this, this._updateColors))
                }
                _updateHeight() {
                    if (this._needDisplayImage)
                        if (ht) this.height = this._sizeConstants.brandCircleSize;
                        else {
                            const t = this._getLogoImage(this._colors.logo);
                            if (null !== t) {
                                const e = t.logoImage.viewBox().height;
                                this.height = Math.max(e, t.textImage.viewBox().height), this._hitTestHeight = e
                            }
                        }
                    else this.height = this._fontSize + 2
                }
                _checkFontLoaded() {
                    if (!this._showAnimatedBranding && document.fonts && document.fonts.check && document.fonts.load) {
                        document.fonts.check(`${this._fontSize}px EuclidCircular`) ? this._font = "px EuclidCircular" : document.fonts.load(`${this._fontSize}px EuclidCircular`, this._txt).then((() => {
                            this._font = "px EuclidCircular", this._recalculateMetrics(), this._requestRepaint()
                        }))
                    }
                }
                _recalculateMetrics() {
                    const t = (0, v.createDisconnectedCanvas)(document, (0, s.size)({
                            width: 0,
                            height: 0
                        })),
                        e = (0, v.getPrescaledContext2D)(t);
                    e.font = this._fontSize + this._font;
                    const i = this._needDisplayImage ? this._getLogoImage(this._colors.logo) : null;
                    let n = i ? i.textImage.viewBox().width + this._sizeConstants.textAsImageWidthCompensation : Math.ceil(e.measureText(this._txt).width) + 2 + 8;
                    n % 2 == 0 && (n += 1), this._maximizedAnimationTextWidth = n, this._textWidthCache.reset(), this._logoWidth = i ? .logoImage.viewBox().width ? ? 0, this._animatedWidth = this._alwaysMaximized ? this._maximizedAnimationWidth() : this._minimizedAnimationWidth()
                }
                _updateColors() {
                    this._colors = this._model.dark().value() ? V : H
                }
                _getLogoImage(t) {
                    return gt(b.svgRenderer, this._model.dark().value() ? "dark" : "light", t, !this._model.isSnapshot() && Boolean(window.user ? .is_expert), this._showTradeWithLogo)
                }
                _checkLayout() {
                    switch (this._layout) {
                        case q:
                        case $:
                        case j:
                        case Y:
                        case Q:
                        case X:
                        case J:
                        case U:
                            this.show = !0;
                            break;
                        case G:
                        case K:
                        case tt:
                            this.show = !1
                    }
                    switch (this._layout) {
                        case q:
                            this._needDisplayImage = !0, this._txt = st;
                            break;
                        case Y:
                            this._txt = at.format({
                                symbol: this._symbol
                            });
                            break;
                        case $:
                            this._needDisplayImage = !0;
                            break;
                        case j:
                        case Q:
                            this._txt = rt;
                            break;
                        case U:
                            this._needDisplayImage = !0;
                            const t = this._getLogoImage("").proBadgeImage;
                            t && !this._model.isSnapshot() && (this._badgeData = {
                                    logoMargin: -11,
                                    textMargin: -8,
                                    width: t.viewBox().width
                                }), this._invertTextCropDirection = !0,
                                this._textAdditionalCropWidth = 11, this._textAnimatedAlphaStart = .3, this._textAnimatedAlphaEnd = 1
                    }
                }
                _drawTextStroke(t) {
                    t.save(), t.textBaseline = "middle", t.textAlign = "start", t.font = this._fontSize + this._font, t.strokeStyle = this._colors.staticTextBackground, t.lineWidth = 4, t.lineJoin = "round", t.strokeText(this._txt, 0, this._sizeConstants.brandCircleSize / 2 + this._textWidthCache.yMidCorrection(t, this._txt)), t.restore()
                }
                _drawTextFill(t) {
                    t.save(), t.textBaseline = "middle", t.textAlign = "start", t.font = this._fontSize + this._font, t.fillStyle = this._colors.text, t.fillText(this._txt, 0, this._sizeConstants.brandCircleSize / 2 + this._textWidthCache.yMidCorrection(t, this._txt)), t.restore()
                }
                _drawImageCropWidth(t, e, i, n) {
                    t.save();
                    const {
                        logoMargin: o,
                        textMargin: s
                    } = this._badgeData;
                    t.beginPath();
                    const {
                        width: a,
                        height: r
                    } = i.viewBox();
                    t.rect(e.x - this._textAdditionalCropWidth, e.y, n + this._textAdditionalCropWidth, r), t.clip(), i.render(t, {
                        targetViewBox: {
                            x: e.x - (this._invertTextCropDirection ? a - n - o + s : 0),
                            y: e.y,
                            width: a,
                            height: r
                        }
                    }), t.restore()
                }
                _drawBgCircle(t, e) {
                    const i = 2 * Math.PI;
                    t.save(), t.beginPath(), t.fillStyle = this._colors.shadow, t.arc(e, e, e + 1, 0, i), t.fill(), t.closePath(), t.restore(), t.save(), t.beginPath(), t.fillStyle = this._colors.background, t.arc(e, e, e, 0, i, !1), t.fill(), t.closePath(), t.restore()
                }
                _drawFillRectWithRoundedCorner(t, e, i, n, o, s, a) {
                    t.save(), (0, P.drawRoundRect)(t, e - 1, i - 1, n + 2, o + 2, s), t.fillStyle = this._backgroundShadowFillStyle(), t.fill(), t.closePath(), t.restore(), t.save(), (0, P.drawRoundRect)(t, e, i, n, o, a ? ? s), t.fillStyle = this._backgroundFillStyle(), t.fill(), t.closePath(), t.restore()
                }
                _tradeWithLogoBackgroundColor() {
                    return this.active ? this._model.dark().value() ? "rgba(54, 58, 69)" : "rgba(224, 227, 235)" : this._model.dark().value() ? "rgb(42, 46, 57)" : "rgb(240, 243, 250)"
                }
                _backgroundShadowFillStyle() {
                    return this._showTradeWithLogo && (this.active || this.hovered) ? this._tradeWithLogoBackgroundColor() : this._colors.shadow
                }
                _backgroundFillStyle() {
                    return this._showTradeWithLogo && (this.active || this.hovered) ? this._tradeWithLogoBackgroundColor() : this._colors.background
                }
                _drawLogoImage(t, e, i) {
                    ht || (this._topLeftPoint = (0, c.ensureNotNull)(this._topLeftPoint).add(e));
                    const {
                        width: n,
                        height: o
                    } = i.viewBox();
                    i.render(t, {
                        targetViewBox: {
                            x: e.x,
                            y: e.y,
                            width: n,
                            height: o
                        }
                    })
                }
            }
            class pt extends _t {
                constructor(t, e, i) {
                    super(), this.show = !1, this.width = 0, this.height = 0, this._ready = !1, this._layout = t, this._src = e, this._onReadyCallback = i, this._checkLayout();
                    const n = new Image;
                    this._img = n, this.show && (n.addEventListener("load", (() => {
                        this.width = Math.round(n.width), this.height = Math.round(n.height), this._ready = !0, this._onReadyCallback && this._onReadyCallback()
                    })), n.crossOrigin = "anonymous", n.src = this._src)
                }
                draw(t, e, i) {
                    this._topLeftPoint = t, this._ready && (e.translate(t.x, t.y), e.drawImage(this._img, -.5, -.5, this.width, this.height))
                }
                _checkLayout() {
                    switch (this._layout) {
                        case j:
                        case G:
                        case Q:
                        case K:
                        case X:
                        case tt:
                            this.show = !0;
                            break;
                        case U:
                        case q:
                        case $:
                        case Y:
                        case J:
                            this.show = !1
                    }
                }
            }

            function ft(t) {
                t.addCustomSource("branding", ((e, i) => {
                    const o = (0, n.combine)(((t, e) => {
                        const n = t ? ? e;
                        return null !== n && n.hasModel() && n.model().model() === i
                    }), t.maximizedChartWidget().weakReference(), t.leftBottomChartWidget().weakReference());
                    return new ct(e, i, o.ownership())
                }), o.CustomSourceLayer.Topmost)
            }
        },
        688857: (t, e, i) => {
            "use strict";
            i.d(e, {
                addExclusionArea: () => z,
                addExclusionAreaByScope: () => S,
                calcTextHorizontalShift: () => y,
                clearRect: () => _,
                createBoundCanvas: () => v,
                createDisconnectedCanvas: () => p,
                createDisconnectedCanvasByRenderingInfo: () => f,
                disableSelection: () => x,
                drawScaled: () => m,
                drawWithExclusionAreaByScope: () => C,
                fillRect: () => g,
                getBindingRenderingInfo: () => c,
                getContext2D: () => d,
                getPrescaledContext2D: () => u,
                measureText: () => P,
                tryApplySuggestedCanvasBitmapSize: () => b
            });
            var n = i(871934),
                o = i(650151),
                s = i(9525),
                a = i(960433),
                r = i(969680),
                l = i(638456);

            function h(t) {
                return {
                    horizontalPixelRatio: Math.max(1, t.bitmapSize.width / t.canvasElementClientSize.width),
                    verticalPixelRatio: Math.max(1, t.bitmapSize.height / t.canvasElementClientSize.height)
                }
            }

            function c(t) {
                return { ...h(t),
                    bitmapSize: t.bitmapSize,
                    mediaSize: t.canvasElementClientSize
                }
            }

            function d(t) {
                const e = (0, o.ensureNotNull)(t.getContext("2d"));
                return e.setTransform(1, 0, 0, 1, 0, 0), e
            }

            function u(t) {
                const e = (0, o.ensureNotNull)(t.getContext("2d")),
                    i = (0, s.getCanvasDevicePixelRatio)(t);
                return e.setTransform(i, 0, 0, i, 0, 0), e
            }

            function g(t, e, i, n, o, s) {
                t.save(), t.fillStyle = s, t.fillRect(e, i, n, o), t.restore()
            }

            function _(t, e, i, n, o, s) {
                t.save(), t.globalCompositeOperation = "copy", t.fillStyle = s, t.fillRect(e, i, n, o), t.restore()
            }

            function m(t, e, i, n) {
                t.save(), t.scale(e, i), n(), t.restore()
            }

            function p(t, e, i) {
                const n = w(t);
                return void 0 === i && (i = (0, s.getCanvasDevicePixelRatio)(n)), n.width = e.width * i, n.height = e.height * i, n
            }

            function f(t, e) {
                const {
                    bitmapSize: i,
                    mediaSize: n
                } = e, o = w(t);
                return o.style.width = `${n.width}px`, o.style.height = `${n.height}px`, o.width = i.width, o.height = i.height, o
            }

            function w(t) {
                const e = t.createElement("canvas");
                return x(e), e
            }

            function v(t, e) {
                const i = w((0, o.ensureNotNull)(t.ownerDocument));
                t.appendChild(i);
                const s = (0, n.bindCanvasElementBitmapSizeTo)(i, {
                    type: "device-pixel-content-box",
                    transform: (t, e) => 0 === t.width || 0 === t.height ? t : {
                        width: Math.max(t.width, e.width),
                        height: Math.max(t.height, e.height)
                    }
                });
                return s.resizeCanvasElement(e), s
            }

            function b(t) {
                const e = t.suggestedBitmapSize;
                return null !== e && e.width > 0 && e.height > 0 && (t.applySuggestedBitmapSize(), !0)
            }

            function y(t, e) {
                return "center" === t.textAlign ? 0 : (0, r.isRtl)() ? "start" === t.textAlign || "right" === t.textAlign ? e : 0 : "start" === t.textAlign || "left" === t.textAlign ? 0 : e
            }

            function x(t) {
                t.style.userSelect = "none", t.style.webkitUserSelect = "none", t.style.msUserSelect = "none", t.style.MozUserSelect = "none", t.style.webkitTapHighlightColor = "transparent"
            }

            function S(t, e) {
                const {
                    context: i,
                    horizontalPixelRatio: n,
                    verticalPixelRatio: o,
                    bitmapSize: s
                } = t;
                i.beginPath(), i.rect(0, 0, s.width, s.height);
                for (let t = 0; t < e.length; t++) {
                    let {
                        x: s,
                        y: a
                    } = e[t];
                    s *= n, a *= o, 0 !== t ? i.lineTo(s, a) : i.moveTo(s, a)
                }
                i.closePath(), i.clip("evenodd")
            }

            function z(t, e, i) {
                S({
                    context: t,
                    ...e
                }, i)
            }

            function C(t, e, i) {
                t.context.save(), S(t, e), i(), t.context.restore()
            }
            let B;

            function P(t, e, i) {
                return B || function() {
                    const t = document.createElement("canvas");
                    t.width = 0, t.height = 0, (0,
                        l.isMac)() && (t.style.display = "none", document.body.append(t)), B = (0, o.ensureNotNull)(t.getContext("2d")), B.textBaseline = "alphabetic", B.textAlign = "center"
                }(), e && B.font !== e && (B.font = e), i ? i.getMetrics(B, t) : (0, a.getMinTextMetrics)(B.measureText(t))
            }
        },
        910282: (t, e, i) => {
            "use strict";
            i.d(e, {
                CHART_FONT_FAMILY: () => a,
                CHART_MONOSPACE_FONT_FAMILY: () => r
            });
            var n = i(314802);
            const o = "'Trebuchet MS', Roboto, Ubuntu, sans-serif",
                s = `-apple-system, BlinkMacSystemFont, ${o}`;
            let a = ((0, n.isOnMobileAppPage)("old"), o);
            const r = "monospace"; {
                const t = ["U+2E80-2FD5", "U+3040-309F", "U+1B100-1B12F", "U+1AFF0-1AFFF", "U+1B000-1B0FF", "U+1B130-1B16F", "U+3190-319F", "U+30A0-30FF", "U+31F0-31FF", "U+3400-4DBF", "U+4E00-9FFF", "U+0E00-0E7F"],
                    e = a;
                (async () => {
                    if (!/iPhone OS 15_\d+?/.test(navigator.userAgent)) return s; {
                        if (["kr", "zh_CN", "zh_TW"].includes(window.locale)) return a;
                        const e = new FontFace("ChartIosFont", "local(Helvetica), local(Arial)", {
                            unicodeRange: t.join(", ")
                        });
                        try {
                            return document.fonts.add(await e.load()), `ChartIosFont, ${s}`
                        } catch (t) {
                            return a
                        }
                    }
                })().then((t => {
                    e === a && (a = t)
                }))
            }
        },
        9525: (t, e, i) => {
            "use strict";

            function n(t) {
                return Math.max(1, t.ownerDocument ? .defaultView ? .devicePixelRatio || 1)
            }
            i.d(e, {
                getCanvasDevicePixelRatio: () => n
            })
        },
        840514: (t, e, i) => {
            "use strict";
            i.d(e, {
                CustomSourceBase: () => n
            });
            class n {
                constructor(t, e) {
                    this._id = t, this._model = e
                }
                id() {
                    return this._id
                }
                isHoveredEnabled() {
                    return !0
                }
                isSelectionEnabled() {
                    return !1
                }
                priceScale() {
                    return null
                }
                paneViews(t) {
                    return []
                }
                labelPaneViews(t) {
                    return []
                }
                priceAxisViews(t, e) {
                    return []
                }
                updateViewsForPane(t, e) {
                    t.containsMainSeries() && this.updateAllViews(e)
                }
            }
        },
        731974: (t, e, i) => {
            "use strict";
            i.d(e, {
                AreaName: () => n,
                HitTarget: () => o,
                HitTestResult: () => c,
                hitTestResultDataAreEqual: () => h,
                shouldDefaultActionBeExecuted: () => l,
                tryCallHandler: () => r
            });
            var n, o, s = i(650279),
                a = i(650151);

            function r(t, e, i, n) {
                if (t.isTouch) {
                    if (void 0 !== n) return n(t, e), !0
                } else if (void 0 !== i) return i(t, e), !0;
                return !1
            }

            function l(t, e, i, n) {
                return void 0 !== e.executeDefaultAction && (t.isTouch ? Boolean(e.executeDefaultAction[n]) : Boolean(e.executeDefaultAction[i]))
            }

            function h(t, e) {
                return t && e && t.equals && e.equals ? t.equals(e) : (0, s.default)(t, e)
            }! function(t) {
                t.Style = "Style", t.Text = "Text", t.Line = "Line", t.Tooltip = "Tooltip", t.Button = "Button", t.SourceItemMove = "SourceItemMove", t.AnchorPoint = "AnchorPoint"
            }(n || (n = {})),
            function(t) {
                t[t.MovePointBackground = 1] = "MovePointBackground", t[t.Regular = 2] = "Regular", t[t.MovePoint = 3] = "MovePoint", t[t.ChangePoint = 4] = "ChangePoint", t[t.Custom = 5] = "Custom"
            }(o || (o = {}));
            class c {
                constructor(t, e, i) {
                    this._target = t, this._data = e || null, this._eraseMarker = i
                }
                target() {
                    return this._target
                }
                data() {
                    return this._data
                }
                mergeData(t) {
                    this._data = { ...(0, a.ensureNotNull)(this._data),
                        ...t
                    }
                }
                hasPressedMoveHandler(t) {
                    return null !== this._data && function(t, e, i) {
                        if (t.isTouch) {
                            if (void 0 !== i) return !0
                        } else if (void 0 !== e) return !0;
                        return !1
                    }(t, this._data.pressedMouseMoveHandler, this._data.touchMoveHandler)
                }
                tryCallMouseDownOrTouchStartHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.mouseDownHandler, this._data.touchStartHandler)
                }
                tryCallMouseUpOrTouchEndHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.mouseUpHandler, this._data.touchEndHandler)
                }
                tryCallMouseEnterHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.mouseEnterHandler)
                }
                tryCallMouseLeaveHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.mouseLeaveHandler)
                }
                tryCallMouseMoveHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.mouseMoveHandler)
                }
                tryCallClickOrTapHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.clickHandler, this._data.tapHandler)
                }
                tryCallDblClickOrDblTapHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.doubleClickHandler, this._data.doubleTapHandler)
                }
                tryCallContextMenuHandler(t, e) {
                    return null !== this._data && r(t, e, this._data.contextMenuHandler, this._data.touchContextMenuHandler)
                }
                eraseMarker() {
                    return this._eraseMarker
                }
            }
        },
        272938: (t, e, i) => {
            "use strict";
            var n, o;
            i.d(e, {
                    CustomSourceLayer: () => a,
                    PlDisplay: () => n,
                    RecalcVisibleRangeStudiesReason: () => r,
                    TradedGroupHorizontalAlignment: () => o,
                    tradingPreferencesDefault: () => s
                }),
                function(t) {
                    t[t.Money = 0] = "Money", t[t.Pips = 1] = "Pips", t[t.Percentage = 2] = "Percentage"
                }(n || (n = {})),
                function(t) {
                    t[t.Left = 0] = "Left", t[t.Center = 1] = "Center", t[t.Right = 2] = "Right"
                }(o || (o = {}));
            const s = {
                showPositions: !1,
                positionPL: {
                    visibility: !1,
                    display: n.Money
                },
                bracketsPL: {
                    visibility: !1,
                    display: n.Money
                },
                showOrders: !1,
                showExecutions: !1,
                showExecutionsLabels: !1,
                showReverse: !1,
                extendLeft: !1,
                lineLength: 0,
                horizontalAlignment: o.Right,
                lineWidth: 0,
                lineStyle: 0
            };
            var a, r;
            ! function(t) {
                t[t.Background = 0] = "Background", t[t.Foreground = 1] = "Foreground", t[t.Topmost = 2] = "Topmost"
            }(a || (a = {})),
            function(t) {
                t[t.ViewportChangeUserAction = 0] = "ViewportChangeUserAction", t[t.DataUpdate = 1] = "DataUpdate", t[t.SeriesRestart = 2] = "SeriesRestart", t[t.SeriesCompleted = 3] = "SeriesCompleted", t[t.StudyCreation = 4] = "StudyCreation"
            }(r || (r = {}))
        },
        765935: (t, e, i) => {
            "use strict";
            var n;
            i.d(e, {
                    PaneCursorType: () => n
                }),
                function(t) {
                    t[t.Default = 0] = "Default", t[t.Pointer = 1] = "Pointer", t[t.Eraser = 2] = "Eraser", t[t.Dot = 3] = "Dot", t[t.Grabbing = 4] = "Grabbing", t[t.ZoomIn = 5] = "ZoomIn", t[t.VerticalResize = 6] = "VerticalResize", t[t.HorizontalResize = 7] = "HorizontalResize", t[t.DiagonalNeSwResize = 8] = "DiagonalNeSwResize", t[t.DiagonalNwSeResize = 9] = "DiagonalNwSeResize", t[t.Text = 10] = "Text", t[t.None = 11] = "None"
                }(n || (n = {}))
        },
        338242: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                addHorizontalLineToPath: () => d,
                addLineToPath: () => C,
                addPixelPerfectLineToPath: () => P,
                addVerticalLineToPath: () => g,
                clearRectWithGradient: () => h,
                clipPolygonByEdge: () => A,
                computeDashPattern: () => z,
                createCircle: () => y,
                drawHorizontalLine: () => u,
                drawLine: () => B,
                drawPixelPerfectLine: () => L,
                drawPoly: () => x,
                drawRoundRect: () => f,
                drawRoundRectWithInnerBorder: () => w,
                drawVerticalLine: () => _,
                fillRectInnerBorder: () => c,
                fillRectWithBorder: () => b,
                scaleDrawRoundRectRadii: () => m,
                scaledDashPattern: () => v,
                setLineStyle: () => S
            });
            var n = i(86441),
                o = i(5531),
                s = i(257145),
                a = i(770885),
                r = i(688857),
                l = i(278688);

            function h(t, e, i, n, o, s, a) {
                t.save(), t.globalCompositeOperation = "copy";
                const r = t.createLinearGradient(0, 0, 0, o);
                r.addColorStop(0, s), r.addColorStop(1, a), t.fillStyle = r, t.fillRect(e, i, n, o), t.restore()
            }

            function c(t, e, i, n, o, s) {
                t.fillRect(e + s, i, n - 2 * s, s),
                    t.fillRect(e + s, i + o - s, n - 2 * s, s), t.fillRect(e, i, s, o), t.fillRect(e + n - s, i, s, o)
            }

            function d(t, e, i, n) {
                const o = t.lineWidth % 2 ? .5 : 0;
                t.moveTo(i, e + o), t.lineTo(n, e + o)
            }

            function u(t, e, i, n) {
                t.beginPath(), d(t, e, i, n), t.stroke()
            }

            function g(t, e, i, n) {
                const o = t.lineWidth % 2 ? .5 : 0;
                t.moveTo(e + o, i), t.lineTo(e + o, n)
            }

            function _(t, e, i, n) {
                t.beginPath(), g(t, e, i, n), t.stroke()
            }

            function m(t, e) {
                return Array.isArray(t) ? t.map((t => Math.round(t * e))) : Math.round(t * e)
            }

            function p(t, e) {
                return Array.isArray(t) ? t.map((t => 0 === t ? t : t + e)) : t + e
            }

            function f(t, e, i, n, o, s, a) {
                let r, l, h, c;
                if (Array.isArray(s))
                    if (2 === s.length) {
                        const t = Math.max(0, s[0]),
                            e = Math.max(0, s[1]);
                        r = t, l = t, h = e, c = e
                    } else {
                        if (4 !== s.length) throw new Error("Wrong border radius - it should be like css border radius");
                        r = Math.max(0, s[0]), l = Math.max(0, s[1]), h = Math.max(0, s[2]), c = Math.max(0, s[3])
                    }
                else {
                    const t = Math.max(0, s);
                    r = t, l = t, h = t, c = t
                }
                a || t.beginPath(), t.moveTo(e + r, i), t.lineTo(e + n - l, i), 0 !== l && t.arcTo(e + n, i, e + n, i + l, l), t.lineTo(e + n, i + o - h), 0 !== h && t.arcTo(e + n, i + o, e + n - h, i + o, h), t.lineTo(e + c, i + o), 0 !== c && t.arcTo(e, i + o, e, i + o - c, c), t.lineTo(e, i + r), 0 !== r && t.arcTo(e, i, e + r, i, r)
            }

            function w(t, e, i, n, o, s, r = 0, l = 0, h = "", c = a.LineStyle.Solid) {
                if (t.save(), !l || !h || h === s) return f(t, e, i, n, o, r), t.fillStyle = s, t.fill(), void t.restore();
                const d = l / 2;
                if ("transparent" !== s) {
                    const d = "transparent" !== h && c !== a.LineStyle.Solid;
                    f(t, d ? e : e + l, d ? i : i + l, d ? n : n - 2 * l, d ? o : o - 2 * l, d ? r : p(r, -l)), t.fillStyle = s, t.fill()
                }
                if ("transparent" !== h) {
                    f(t, e + d, i + d, n - l, o - l, p(r, -d)), t.lineWidth = l, t.strokeStyle = h, S(t, c), t.closePath(), t.stroke()
                }
                t.restore()
            }

            function v(t, e) {
                return e = Math.max(1, e), t.map((t => t * e))
            }

            function b(t, e, i, n, o, l, h, c, d) {
                const {
                    context: g
                } = t, _ = l % 2 / 2, m = e + _, p = n + _;
                let f, w;
                if (c) {
                    const {
                        borderMode: t,
                        borderWidth: a,
                        color: r,
                        dashPattern: h,
                        lineStyle: d
                    } = c;
                    switch (t) {
                        case "outer":
                            {
                                const t = -l / 2 - a / 2,
                                    e = -a / 2;w = {
                                    left: m + t,
                                    right: p - t,
                                    top: i + e,
                                    bottom: o - e
                                };
                                break
                            }
                        case "center":
                            {
                                const t = a % 2 / 2;w = {
                                    left: e + t,
                                    right: n + t,
                                    top: i + t,
                                    bottom: o + t
                                };
                                break
                            }
                        case "inner":
                            {
                                const t = -l / 2 + a / 2,
                                    e = a / 2;w = {
                                    left: m + t,
                                    right: p - t,
                                    top: i + e,
                                    bottom: o - e
                                }
                            }
                    }
                    g.strokeStyle = r, g.lineWidth = a;
                    let u = -1;
                    h ? g.setLineDash(v(h, a)) : void 0 !== d && (S(g, d), d === s.LINESTYLE_SOLID && (u = 1)), f = {
                        left: w.left + u * a / 2,
                        top: w.top + u * a / 2,
                        right: w.right - u * a / 2,
                        bottom: w.bottom - u * a / 2
                    }
                }
                if (h && (g.fillStyle = h.color, f || (f = {
                        left: m - l / 2,
                        right: p + l / 2,
                        top: i,
                        bottom: o
                    }), g.fillRect(f.left, f.top, f.right - f.left, f.bottom - f.top)), d) {
                    const {
                        lineWidth: s,
                        lineColor: a,
                        lineStyle: l,
                        excludeBoundaries: h
                    } = d;
                    g.save(), g.lineCap = "butt", g.lineWidth = s, g.strokeStyle = a, S(g, l);
                    const _ = () => u(g, Math.floor((i + o) / 2), c ? .rightToLeftStroke ? n : e, c ? .rightToLeftStroke ? e : n);
                    h ? (0, r.drawWithExclusionAreaByScope)(t, h, _) : _(), g.restore()
                }
                if (w) {
                    if ((c ? .lineStyle ? ? a.LineStyle.Solid) === a.LineStyle.Solid) g.strokeRect(w.left, w.top, w.right - w.left, w.bottom - w.top);
                    else {
                        const t = c ? .rightToLeftStroke ? w.right : w.left,
                            e = c ? .rightToLeftStroke ? w.left : w.right,
                            i = w.top,
                            n = w.bottom;
                        g.lineCap = "butt", [
                            [t, i, e, i],
                            [t, n, e, n],
                            [t, i, t, n],
                            [e, i, e, n]
                        ].forEach((([t, e, i, n]) => {
                            g.beginPath(), g.moveTo(t, e), g.lineTo(i, n), g.stroke()
                        }))
                    }
                }
            }

            function y(t, e, i, n) {
                t.beginPath(), t.arc(e, i, n, 0, 2 * Math.PI, !1), t.closePath()
            }

            function x(t, e, i) {
                t.beginPath(), t.moveTo(e[0].x, e[0].y);
                for (const i of e) t.lineTo(i.x, i.y);
                t.closePath(), t.stroke(), i && t.fill()
            }

            function S(t, e) {
                let i = [];
                e !== s.LINESTYLE_SOLID && (i = z(t.lineWidth, e)), t.setLineDash(i)
            }

            function z(t, e) {
                return [
                    [t, 2 * t],
                    [5 * t, 6 * t],
                    [6 * t, 6 * t],
                    [t, 4 * t],
                    [2 * t, t]
                ][e - 1]
            }

            function C(t, e, i, n, o) {
                t.moveTo(e, i), t.lineTo(n, o)
            }

            function B(t, e, i, n, o) {
                isFinite(e) && isFinite(n) && isFinite(i) && isFinite(o) && (t.beginPath(), C(t, e, i, n, o), t.stroke())
            }

            function P(t, e, i, n, o, s) {
                const {
                    horizontalPixelRatio: a,
                    verticalPixelRatio: r
                } = s;
                let l;
                return e === n ? (l = [Math.round(e * a), i * r, Math.round(e * a), o * r], g(t, l[0], l[1], l[3])) : i === o ? (l = [e * a, Math.round(i * r), n * a, Math.round(i * r)], d(t, l[1], l[0], l[2])) : (l = [e * a, i * r, n * a, o * r], C(t, l[0], l[1], l[2], l[3])), l
            }

            function L(t, e, i, n, o, s = l.dpr1PixelRatioInfo) {
                t.beginPath(), P(t, e, i, n, o, s), t.stroke()
            }

            function A(t, e, i, s) {
                const a = (0, n.equalPoints)(i, s[0]) ? (0, n.equalPoints)(i, s[1]) ? null : s[1] : s[0];
                return null !== t && null !== a ? (0, o.intersectPolygonAndHalfplane)(t, (0, n.halfplaneThroughPoint)((0, n.lineThroughPoints)(e, i), a)) : null
            }
        },
        964401: (t, e, i) => {
            "use strict";
            i.d(e, {
                svgRenderer: () => B
            });
            var n = i(650151),
                o = i(735566);
            const s = (0, o.getLogger)("Chart.SvgParser");

            function a(t, e) {
                const i = t.split(/[,\s]/).map((t => parseFloat(t.trim())));
                let n = 0;
                for (const t of i) {
                    if (!Number.isFinite(t) && n < e) return null;
                    n += 1
                }
                return i
            }
            const r = /([a-zA-Z]+)\((.*)\)/g;

            function l(t, e) {
                const i = t.getAttribute("transform") ? .toLowerCase();
                if (void 0 === i) return null;
                const n = [];
                let o;
                r.lastIndex = 0;
                do {
                    if (o = r.exec(i), null !== o) {
                        const t = o[1],
                            i = o[2];
                        switch (t) {
                            case "matrix":
                                const o = a(i, 6);
                                null !== o && n.push({
                                    type: t,
                                    a: o[0],
                                    b: o[1],
                                    c: o[2],
                                    d: o[3],
                                    e: o[4],
                                    f: o[5]
                                });
                                break;
                            case "rotate":
                                const r = a(i, 1);
                                null !== r && n.push({
                                    type: t,
                                    a: r[0],
                                    x: r[1] ? ? (e ? e.width / 2 : void 0),
                                    y: r[2] ? ? (e ? e.height / 2 : void 0)
                                });
                                break;
                            case "translate":
                                const l = a(i, 1);
                                null !== l && n.push({
                                    type: t,
                                    x: l[0],
                                    y: l[1]
                                });
                                break;
                            case "scale":
                                const h = a(i, 1);
                                null !== h && n.push({
                                    type: t,
                                    x: h[0],
                                    y: h[1]
                                });
                                break;
                            default:
                                s.logWarn(`Unsupported transform operation: ${t}`)
                        }
                    }
                } while (null !== o);
                return 0 === n.length ? null : n
            }

            function h(t, e) {
                for (const i of e) switch (i.type) {
                    case "matrix":
                        t.transform(i.a, i.b, i.c, i.d, i.e, i.f);
                        break;
                    case "rotate":
                        void 0 !== i.x && void 0 !== i.y && t.translate(i.x, i.y), t.rotate(i.a * Math.PI / 180), void 0 !== i.x && void 0 !== i.y && t.translate(-i.x, -i.y);
                        break;
                    case "scale":
                        t.scale(i.x, i.y ? ? i.x);
                        break;
                    case "translate":
                        t.translate(i.x, i.y ? ? 0)
                }
            }

            function c(t, e) {
                return parseFloat(t.getAttribute(e) ? ? "")
            }
            const d = /^url\(#(.*)\)/;

            function u(t) {
                return d.exec(t) ? .[1] ? ? null
            }

            function g(t, e, i) {
                const o = {},
                    s = t.getAttribute("fill");
                if (null !== s) {
                    const t = u(s);
                    o.getFillStyle = null !== t ? i => (0, n.ensureDefined)(e.getStyle(t, i)) : t => s
                }
                const a = t.getAttribute("stroke");
                if (null !== a) {
                    const t = u(a);
                    o.getStrokeStyle = null !== t ? i => (0, n.ensureDefined)(e.getStyle(t, i)) : t => a
                }
                const r = c(t, "stroke-width");
                Number.isFinite(r) && (o.strokeWidth = r);
                const h = c(t, "opacity");
                Number.isFinite(h) && (o.fillOpacity = h, o.strokeOpacity = h);
                const d = c(t, "stroke-opacity");
                Number.isFinite(d) && (o.strokeOpacity = d);
                const g = c(t, "fill-opacity");
                if (Number.isFinite(g) && (o.fillOpacity = g), i) {
                    const e = l(t);
                    null !== e && (o.transform = e)
                }
                return o
            }
            class _ {
                constructor(t) {
                    this._transformOperations = t
                }
                apply(t, e) {
                    null !== this._transformOperations ? (t.save(), h(t, this._transformOperations)) : t.restore()
                }
            }
            class m {
                constructor(t, e, i) {
                    this._styleData = { ...i,
                        ...g(t, e, !0)
                    }
                }
                apply(t, e) {
                    if (!this._isValid()) return;
                    const {
                        getFillStyle: i,
                        getStrokeStyle: n,
                        strokeWidth: o,
                        transform: s,
                        strokeOpacity: a,
                        fillOpacity: r
                    } = this._styleData, l = void 0 !== s || void 0 !== a || void 0 !== r;
                    l && (t.save(), void 0 !== s && h(t, s)), this._render(t);
                    const c = i ? .(t);
                    "none" !== c && (e.doNotApplyColors || (void 0 !== r && (t.globalAlpha = r), t.fillStyle = c ? ? "black"), this._fill(t));
                    const d = n ? .(t);
                    void 0 !== d && "none" !== d && (void 0 !== o && (t.lineWidth = o), e.doNotApplyColors || (void 0 !== r && (t.globalAlpha = r), t.strokeStyle = d), this._stroke(t)), l && t.restore()
                }
                _fill(t) {
                    t.fill()
                }
                _stroke(t) {
                    t.stroke()
                }
            }
            class p extends m {
                constructor(t, e, i) {
                    super(t, e, i);
                    const n = t.getAttribute("d");
                    this._path = null !== n ? new Path2D(n) : null, this._fillRule = t.getAttribute("fill-rule") ? ? void 0
                }
                _fill(t) {
                    t.fill((0, n.ensureNotNull)(this._path), this._fillRule)
                }
                _stroke(t) {
                    t.stroke((0, n.ensureNotNull)(this._path))
                }
                _render(t) {}
                _isValid() {
                    return null !== this._path
                }
            }
            class f extends m {
                constructor(t, e, i) {
                    super(t, e, i), this._cx = c(t, "cx"), this._cy = c(t, "cy"), this._r = c(t, "r")
                }
                _render(t) {
                    t.beginPath(), t.arc(this._cx, this._cy, this._r, 0, 2 * Math.PI)
                }
                _isValid() {
                    return Number.isFinite(this._cx) && Number.isFinite(this._cy) && Number.isFinite(this._r)
                }
            }
            class w extends m {
                constructor(t, e, i) {
                    super(t, e, i), this._cx = c(t, "cx"), this._cy = c(t, "cy"), this._rx = c(t, "rx"), this._ry = c(t, "ry")
                }
                _render(t) {
                    t.beginPath(), t.ellipse(this._cx, this._cy, this._rx, this._ry, 0, 0, 2 * Math.PI)
                }
                _isValid() {
                    return Number.isFinite(this._cx) && Number.isFinite(this._cy) && Number.isFinite(this._rx) && Number.isFinite(this._ry)
                }
            }
            class v {
                constructor(t) {
                    this._originalViewBox = t
                }
                apply(t, e) {
                    const i = e.targetViewBox;
                    t.translate(i.x, i.y), t.scale(i.width / this._originalViewBox.width, i.height / this._originalViewBox.height), t.beginPath(), t.rect(0, 0, this._originalViewBox.width, this._originalViewBox.height), t.clip(), t.translate(-this._originalViewBox.x, -this._originalViewBox.y)
                }
            }
            const b = (0, o.getLogger)("Chart.SvgParser");

            function y(t) {
                const e = t.getAttribute("gradientUnits");
                if ("objectBoundingBox" === e) return void b.logWarn(`Unsupported linearGradient gradientUnits: ${e}`);
                const i = [],
                    n = t.getElementsByTagName("stop");
                for (let t = 0; t < n.length; ++t) {
                    const e = n[t],
                        o = c(e, "offset"),
                        s = e.getAttribute("stop-color");
                    null !== s && i.push([Number.isFinite(o) ? o : 0, s])
                }
                const o = c(t, "x1"),
                    s = c(t, "y1"),
                    a = c(t, "x2"),
                    r = c(t, "y2");
                return t => {
                    const e = t.createLinearGradient(o, s, a, r);
                    for (const t of i) e.addColorStop(t[0], t[1]);
                    return e
                }
            }
            const x = (0, o.getLogger)("Chart.SvgParser");
            const S = new DOMParser,
                z = (0, o.getLogger)("Chart.SvgParser");

            function C(t, e, i, n, o, s) {
                const a = t.children;
                let r, h = s;
                "g" !== t.tagName && "svg" !== t.tagName || (h = { ...h,
                    ...g(t, o, !1)
                }, r = l(t, {
                    width: i,
                    height: n
                }) ? ? void 0), void 0 !== r && e.push(new _(r));
                for (let t = 0; t < a.length; ++t) {
                    const s = a[t];
                    "defs" !== s.tagName && C(s, e, i, n, o, h)
                }
                switch (void 0 !== r && e.push(new _(null)), t.tagName) {
                    case "g":
                    case "svg":
                    case "defs":
                        break;
                    case "path":
                        e.push(new p(t, o, s));
                        break;
                    case "circle":
                        e.push(new f(t, o, s));
                        break;
                    case "ellipse":
                        e.push(new w(t, o, s));
                        break;
                    default:
                        z.logWarn(`Unsupported tag name: ${t.tagName}`)
                }
            }

            function B(t) {
                const e = S.parseFromString(t, "application/xml"),
                    i = [],
                    o = e.getElementsByTagName("svg")[0],
                    s = (0, n.ensureNotNull)(o.getAttribute("viewBox")).split(" ").map(parseFloat),
                    a = s[2],
                    r = s[3],
                    l = {
                        x: s[0],
                        y: s[1],
                        width: a,
                        height: r
                    };
                i.push(new v(l));
                let h = {
                    getStyle: () => {}
                };
                const c = o.getElementsByTagName("defs");
                return c.length > 0 && (h = function(t) {
                    const e = {},
                        i = t.children;
                    for (let t = 0; t < i.length; ++t) {
                        const n = i[t],
                            o = n.getAttribute("id");
                        o && ("linearGradient" === n.tagName ? e[o] = y(n) : x.logWarn(`Unsupported defs tag: ${n.tagName}`))
                    }
                    const n = new WeakMap;
                    return {
                        getStyle: (t, i) => {
                            const o = e[t];
                            if (!o) return;
                            let s = n.get(i);
                            void 0 === s && (s = new Map, n.set(i, s));
                            const a = s.get(t);
                            if (void 0 !== a) return a;
                            const r = o(i);
                            return s.set(t, r), r
                        }
                    }
                }(c[0])), C(o, i, a, r, h), {
                    viewBox: () => l,
                    render: (t, e) => {
                        t.save();
                        for (const n of i) n.apply(t, e);
                        t.restore()
                    }
                }
            }
        },
        278688: (t, e, i) => {
            "use strict";
            i.d(e, {
                dpr1PixelRatioInfo: () => o,
                equalPixelRatios: () => a,
                equalRenderingInfos: () => s
            });
            var n = i(871934);
            const o = {
                horizontalPixelRatio: 1,
                verticalPixelRatio: 1
            };

            function s(t, e) {
                return (0, n.equalSizes)(t.mediaSize, e.mediaSize) && (0, n.equalSizes)(t.bitmapSize, e.bitmapSize) && a(t, e)
            }

            function a(t, e) {
                return t.horizontalPixelRatio === e.horizontalPixelRatio && t.verticalPixelRatio === e.verticalPixelRatio
            }
        },
        770885: (t, e, i) => {
            "use strict";
            var n, o, s, a;
            i.d(e, {
                    HAlign: () => o,
                    LineStyle: () => a,
                    MarkLocation: () => n
                }),
                function(t) {
                    t.AboveBar = "AboveBar", t.BelowBar = "BelowBar", t.Top = "Top", t.Bottom = "Bottom", t.Right = "Right", t.Left = "Left", t.Absolute = "Absolute", t.AbsoluteUp = "AbsoluteUp", t.AbsoluteDown = "AbsoluteDown"
                }(n || (n = {})),
                function(t) {
                    t.Left = "left", t.Center = "center", t.Right = "right"
                }(o || (o = {})),
                function(t) {
                    t.Top = "top", t.Middle = "middle", t.Bottom = "bottom"
                }(s || (s = {})),
                function(t) {
                    t[t.Solid = 0] = "Solid", t[t.Dotted = 1] = "Dotted", t[t.Dashed = 2] = "Dashed"
                }(a || (a = {}))
        },
        960433: (t, e, i) => {
            "use strict";
            i.d(e, {
                TextWidthCache: () => s,
                getMinTextMetrics: () => o
            });
            var n = i(850117);

            function o(t) {
                return {
                    width: t.width,
                    actualBoundingBoxAscent: t.actualBoundingBoxAscent,
                    actualBoundingBoxDescent: t.actualBoundingBoxDescent,
                    fontBoundingBoxAscent: t.fontBoundingBoxAscent,
                    fontBoundingBoxDescent: t.fontBoundingBoxDescent
                }
            }
            class s {
                constructor(t = 150) {
                    this._fontStyle = "", this._cache = new n.CircularCacheBuffer(t, 1.5)
                }
                reset() {
                    this._cache.clear()
                }
                measureText(t, e) {
                    return this.getMetrics(t, e).width
                }
                yMidCorrection(t, e) {
                    const i = this.getMetrics(t, e);
                    return void 0 !== i.actualBoundingBoxAscent && void 0 !== i.actualBoundingBoxDescent ? (i.actualBoundingBoxAscent - i.actualBoundingBoxDescent) / 2 : 0
                }
                getMetrics(t, e) {
                    t.font !== this._fontStyle && (this.reset(), this._fontStyle = t.font);
                    const i = this._cache.get(e);
                    if (void 0 !== i) return i;
                    const n = t.textBaseline;
                    t.textBaseline = "middle";
                    const s = o(t.measureText(e));
                    return t.textBaseline = n, 0 === s.width && e.length || this._cache.set(e, s), s
                }
            }
        },
        534328: (t, e, i) => {
            "use strict";
            i.r(e), i.d(e, {
                alphaToTransparency: () => a,
                applyAlpha: () => s,
                applyTransparency: () => l,
                colorFromBackground: () => u,
                colorToInteger: () => f,
                generateColor: () => o,
                getLuminance: () => c,
                gradientColorAtPercent: () => g,
                isColorDark: () => _,
                isHexColor: () => d,
                resetTransparency: () => h,
                rgbaFromInteger: () => m,
                rgbaToInteger: () => p,
                transparencyToAlpha: () => r
            });
            var n = i(724377);

            function o(t, e, i) {
                if (e = e || 0, !d(t)) return i ? (0, n.rgbaToString)((0, n.rgba)((0, n.parseRgb)(t), (0, n.normalizeAlphaComponent)(r(e)))) : t;
                const [o, s, a] = (0, n.parseRgb)(t), l = (0, n.normalizeAlphaComponent)(r(e));
                return (0, n.rgbaToString)([o, s, a, l])
            }

            function s(t, e, i) {
                const o = (0, n.tryParseRgba)(t);
                if (null === o) throw new Error(`Invalid color: ${t}`);
                const [s, a, r, l] = o, h = (0, n.normalizeAlphaComponent)(e * (i ? l : 1));
                return (0, n.rgbaToString)((0, n.rgba)([s, a, r], h))
            }

            function a(t) {
                return 100 * (1 - t)
            }

            function r(t) {
                if (t < 0 || t > 100) throw new Error("invalid transparency");
                return 1 - t / 100
            }

            function l(t, e) {
                if ("transparent" === t) return t;
                const i = (0, n.parseRgba)(t),
                    o = i[3];
                return (0, n.rgbaToString)((0, n.rgba)(i[0], i[1], i[2], r(e) * o))
            }

            function h(t) {
                return "transparent" === t ? t : d(t) ? t.slice(0, 7) : (0, n.rgbaToString)((0, n.rgba)((0, n.parseRgb)(t), (0, n.normalizeAlphaComponent)(1)))
            }

            function c(t) {
                const e = (0, n.parseRgb)(t).map((t => (t /= 255) <= .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4)));
                return Number((.2126 * e[0] + .7152 * e[1] + .0722 * e[2]).toFixed(3))
            }

            function d(t) {
                return 0 === t.indexOf("#")
            }

            function u(t) {
                return "black" === (0, n.rgbToBlackWhiteString)((0, n.parseRgb)(t), 150) ? "#ffffff" : "#000000"
            }

            function g(t, e, i) {
                const [o, s, a, r] = (0, n.parseRgba)(t), [l, h, c, d] = (0, n.parseRgba)(e), u = (0, n.rgba)(Math.round(o + i * (l - o)), Math.round(s + i * (h - s)), Math.round(a + i * (c - a)), r + i * (d - r));
                return (0, n.rgbaToString)(u)
            }

            function _(t) {
                return c(h(t)) < .5
            }

            function m(t) {
                const e = (t = Math.round(t)) % 256;
                t -= e;
                const i = (t /= 256) % 256;
                t -= i;
                const n = (t /= 256) % 256;
                t -= n;
                return `rgba(${e},${i},${n},${(t/=256)/255})`
            }

            function p(t) {
                const e = Math.round(255 * t[3]);
                return t[0] + 256 * t[1] + 65536 * t[2] + 16777216 * e
            }

            function f(t) {
                const e = (0, n.tryParseRgba)(t);
                return null === e ? 0 : p(e)
            }
        },
        913950: (t, e, i) => {
            "use strict";

            function n(t, e, i) {
                return t * (1 - i) + e * i
            }
            i.d(e, {
                doAnimate: () => a,
                lerp: () => n
            });
            const o = {
                from: 0,
                duration: 250,
                easing: i(335048).easingFunc.easeOutCubic
            };
            class s {
                constructor(t) {
                    this._doing = !0, this._completed = !1, this._options = { ...o,
                        ...t
                    };
                    const e = performance.now();
                    window.requestAnimationFrame((t => {
                        this._animation(e, this._options.from, t)
                    }))
                }
                stop() {
                    this._doing = !1
                }
                completed() {
                    return this._completed
                }
                _animation(t, e, i) {
                    if (!this._doing) return void this._finishAnimation();
                    const o = (i = !i || i < 1e12 ? performance.now() : i) - t,
                        s = o >= this._options.duration || e === this._options.to,
                        a = n(this._options.from, this._options.to, this._options.easing(o / this._options.duration)),
                        r = s ? this._options.to : a,
                        l = r - e;
                    this._options.onStep(l, r), s ? this._finishAnimation() : window.requestAnimationFrame((e => {
                        this._animation(t, r, e)
                    }))
                }
                _finishAnimation() {
                    this._options.onComplete && this._options.onComplete(), this._completed = !0
                }
            }

            function a(t) {
                return new s(t)
            }
        },
        335048: (t, e, i) => {
            "use strict";
            i.d(e, {
                CubicBezier: () => n.CubicBezier,
                color: () => n.color,
                dur: () => n.dur,
                easingFunc: () => n.easingFunc
            });
            var n = i(745269)
        },
        109101: (t, e, i) => {
            "use strict";
            i.d(e, {
                enable: () => r,
                referenceToTradingView: () => l
            });
            var n = i(345848),
                o = i(283834),
                s = i(931924);
            let a;

            function r(t, e) {
                a = t, e = e || "aggressive", s.enable("referral_program_for_widget_owners"), s.enable("referral_program_policy_" + e), (0, n.trackEvent)("Referral program enabled", e)
            }

            function l() {
                const t = "https://www.tradingview.com";
                return a ? t + "?aff_id=" + a + "&" + (0, o.buildUtmQueryStringFromUrlParams)(!1) : t + (0, o.buildUtmQueryStringFromUrlParams)(!0)
            }
        },
        728104: (t, e, i) => {
            "use strict";

            function n(t) {
                return decodeURIComponent(t.replace(/\+/g, " ")).replace(/<\/?[^>]+(>|$)/g, "")
            }

            function o(t) {
                const e = /([^&=]+)=?([^&]*)/g,
                    i = {};
                if (!t) return i;
                let o = e.exec(t);
                for (; o;) i[n(o[1])] = n(o[2]), o = e.exec(t);
                return i
            }

            function s() {
                return o(window.location.search.substring(1))
            }

            function a() {
                const t = window.location.href.split("#")[0];
                window.history.replaceState("", document.title, t)
            }

            function r(t) {
                const e = [];
                for (const i in t) t.hasOwnProperty(i) && null != t[i] && e.push({
                    key: i,
                    pair: encodeURIComponent(i) + "=" + encodeURIComponent(t[i])
                });
                return e.sort(((t, e) => t.key > e.key ? 1 : t.key < e.key ? -1 : 0)).map((t => t.pair)).join("&")
            }
            i.d(e, {
                createUrlParams: () => r,
                getUrlParams: () => s,
                removeHashFromUrl: () => a
            })
        },
        133887: (t, e, i) => {
            "use strict";

            function n(t) {
                return ({
                    ar_AE: "ar",
                    de_DE: "de",
                    en: "www",
                    es: "es",
                    ca_ES: "es",
                    fr: "fr",
                    he_IL: "il",
                    id: "id",
                    in: "in",
                    it: "it",
                    ja: "jp",
                    kr: "kr",
                    ms_MY: "my",
                    pl: "pl",
                    br: "br",
                    ru: "ru",
                    th_TH: "th",
                    tr: "tr",
                    uk: "uk",
                    vi_VN: "vn",
                    zh_CN: "cn",
                    zh_TW: "tw"
                }[t] || "www") + ".tradingview.com"
            }
            i.d(e, {
                getTVHostFromLocale: () => n
            })
        },
        283834: (t, e, i) => {
            "use strict";
            i.d(e, {
                buildUtmQueryString: () => r,
                buildUtmQueryStringFromUrlParams: () => l,
                filterUtmInfo: () => a
            });
            var n = i(728104),
                o = i(927301);
            const s = ["utm_source", "utm_medium", "utm_campaign"];

            function a(t) {
                const e = {};
                return s.forEach((i => {
                    const n = t[i];
                    "string" == typeof n && "" !== n && (e[i] = (0, o.htmlEscape)(n))
                })), e
            }

            function r(t, e = !1) {
                const i = (0, n.createUrlParams)(t);
                return i && e ? "?" + i : i
            }

            function l(t) {
                return r(a((0, n.getUrlParams)()), t)
            }
        },
        437861: (t, e, i) => {
            "use strict";
            i.d(e, {
                handleTVLinksClick: () => a,
                sendWidgetTrackData: () => r
            });
            var n = i(439563),
                o = i(283834);
            if (!/^(25242|32026|48718)$/.test(i.j)) var s = i(974629);

            function a() {
                document.addEventListener("click", (t => {
                    const e = t.target.closest(":link");
                    if (!e ? .hostname || !(0, s.isInternalHost)(e.hostname, "tradingview.com")) return;
                    const i = e.dataset.targetType || null;
                    r(e.href, i)
                }))
            }

            function r(t, e) {
                const i = function() {
                        const t = window.initData.hashSettings;
                        if (Object.keys(t).length > 0) return (0, o.filterUtmInfo)(t);
                        const e = new URLSearchParams(location.href);
                        return {
                            utm_campaign: e.get("utm_campaign") || void 0,
                            utm_source: e.get("utm_source") || void 0
                        }
                    }(),
                    s = function(t) {
                        const e = location.ancestorOrigins ? .[0] || document.referrer;
                        return t.utm_source || function(t) {
                            try {
                                return new URL(t).host
                            } catch (t) {
                                return ""
                            }
                        }(e)
                    }(i);
                !async function(t) {
                    (await (0, n.getEmbedWidgetTracker)()) ? .trackWidgetTVLinkClick(t)
                }({
                    widget_type: l(i),
                    domain: s,
                    link: t,
                    target_type: e
                })
            }

            function l(t) {
                if (t.utm_campaign) return t.utm_campaign;
                const e = location.pathname;
                return e.includes("embed-widget") ? e.split("/")[2] : e
            }
        },
        89378: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 19" width="22" height="19"><path fill="#131722" d="M9 4H0v4h5v7h4V4Zm8 11h-5l4.5-11h5L17 15Zm-5-7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>'
        },
        580840: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 19" width="35" height="19"><path fill="black" d="M0 0h16v1a4.98 4.98 0 0 1 6.9.87L23.65 0h11.3l-7.6 19H6v-9H0V0Z"/><path fill="lightgray" d="M14 2H2v6h6v9h6V2ZM26 17h-7l6-15h7l-6 15ZM19 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        770093: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 19" width="50" height="19"><path fill="black" d="M10.65 0h39.3l-7.6 19H.05L6 4h3.05l1.6-4Z"/><path fill="lightgray" d="m6 17 6-15h35l-6 15H6Z"/><path fill="black" d="M19.15 5.9c1.44 0 2.49 1.04 2.49 2.39s-1.05 2.39-2.49 2.39h-.91V13h-1.45V5.9h2.36Zm-.02 3.42c.66 0 1.1-.45 1.1-1.03 0-.58-.44-1.03-1.1-1.03h-.89v2.06h.89ZM23.4 13V5.9h2.72c1.33 0 2.18.92 2.18 2.1 0 .95-.52 1.55-1.46 1.85L29.39 13h-1.75l-2.43-2.99h-.36V13H23.4Zm1.45-4.23h1.1c.54 0 .9-.29.9-.77 0-.49-.36-.77-.9-.77h-1.1v1.54Zm12.5.68a3.67 3.67 0 1 1-7.34 0 3.67 3.67 0 0 1 7.34 0Zm-5.88 0c0 1.24.97 2.27 2.2 2.27a2.24 2.24 0 0 0 2.22-2.27c0-1.24-.97-2.27-2.21-2.27a2.24 2.24 0 0 0-2.21 2.27Z"/></svg>'
        },
        594696: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 89 19" width="89" height="19"><path fill="#131722" d="M67.25 4.9c0 .73-.6 1.32-1.37 1.32-.73 0-1.36-.59-1.36-1.31 0-.72.63-1.31 1.36-1.31.76 0 1.37.59 1.37 1.3ZM66.98 15h-2.2V6.96h2.2V15ZM33.52 6.24c.77 0 1.37-.59 1.37-1.3 0-.73-.6-1.32-1.37-1.32-.73 0-1.35.59-1.35 1.31 0 .72.62 1.31 1.35 1.31ZM32.39 15h2.2V6.96h-2.2V15ZM5.15 15h-2.2V6.22H0v-2.2h8.1v2.2H5.15V15ZM10.3 15l-2.2.01V6.96h2.2v1.39c.27-.74 1-1.3 1.86-1.3h.03c.22 0 .44 0 .7.07v2.1c-.34-.1-.62-.15-.98-.15-1 0-1.6.74-1.6 1.99V15ZM38.27 15h-2.2V6.97l2.2-.01v.73c.43-.6 1.13-.89 2.14-.89 1.89 0 3.01 1.33 3.01 3.28V15h-2.2v-4.36c0-1.09-.42-1.96-1.3-1.96-1 0-1.65.68-1.65 2.13V15ZM59.47 15l4.57-10.99h-2.58l-2.94 7.73-3.32-7.73h-2.57L57.26 15h2.21ZM86.45 15h-2.16l-1.48-4.54L81.33 15h-2.15l-2.63-8.04h2.31l1.5 5.18 1.6-5.18h1.67l1.62 5.18 1.48-5.18h2.33L86.45 15ZM16.87 15.23c1.12 0 1.9-.56 2.27-1.08v.9h2.2v-8.1h-2.2v.92a2.78 2.78 0 0 0-2.27-1.09c-2.15 0-3.8 1.94-3.8 4.23 0 2.28 1.65 4.22 3.8 4.22Zm.47-2.02c-1.23 0-2.04-.92-2.04-2.2 0-1.28.8-2.2 2.04-2.2 1.23 0 2.04.92 2.04 2.2 0 1.28-.81 2.2-2.04 2.2ZM28.7 14.15a2.78 2.78 0 0 1-2.26 1.08c-2.16 0-3.8-1.94-3.8-4.22 0-2.29 1.64-4.23 3.8-4.23 1.11 0 1.9.57 2.27 1.09V4.02h2.2v11.03h-2.2v-.9ZM24.88 11c0 1.28.8 2.2 2.04 2.2 1.23 0 2.04-.92 2.04-2.2 0-1.28-.81-2.2-2.04-2.2s-2.04.92-2.04 2.2ZM48.75 18.6c2.47 0 4.25-1.26 4.25-4.18V6.96h-2.21v.9a2.65 2.65 0 0 0-2.25-1.08c-2.13 0-3.83 1.81-3.83 4.1 0 2.26 1.7 4.17 3.83 4.17a2.8 2.8 0 0 0 2.25-1.16v.55c0 1.3-.76 2.22-2.08 2.22-.9 0-1.81-.31-2.52-1l-1.22 1.64c.93.9 2.37 1.3 3.78 1.3Zm.26-5.65a2.02 2.02 0 0 1-2.06-2.07c0-1.25.94-2.08 2.05-2.08 1.12 0 2.06.83 2.06 2.08 0 1.23-.94 2.07-2.05 2.07ZM76.39 13.38a4.4 4.4 0 0 1-3.76 1.81c-2.41 0-4.29-1.67-4.29-4.22 0-2.4 1.8-4.23 4.26-4.23 2.12 0 3.98 1.34 3.98 3.98v.12c0 .19.01.44-.03.72H70.5c.13 1.08 1.09 1.6 2.16 1.6a2.4 2.4 0 0 0 2.09-1.01l1.65 1.23Zm-3.86-4.8c-.82 0-1.74.41-1.95 1.4h3.78c-.19-.97-1-1.4-1.83-1.4Z"/></svg>'
        },
        664739: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 1 126 24" width="126" height="24"><path fill="black" d="M76 13.8v3.34c0 2.4-.74 4.42-2.28 5.8a8.02 8.02 0 0 1-5.5 1.88c-2.21 0-4.75-.63-6.5-2.32l-1.27-1.22.95-1.28H39.64A6.77 6.77 0 0 1 33 18.14V20h-6.36c-.52.15-1.1.24-1.72.24-3.52 0-6.13-2.58-6.92-5.72V20H4V8H0V1h15v4h3v.16c.17-.02.35-.03.52-.03h.08c.3 0 .83 0 1.45.17l1.4.4a6.7 6.7 0 0 1 5.2-.7H33v1.86a6.77 6.77 0 0 1 6-2V1h6.59a3.88 3.88 0 0 1 1.95-.53A3.82 3.82 0 0 1 51.33 5l3.8-.01c.57-.15 1.17-.21 1.78-.21a5.88 5.88 0 0 1 5.26 3A7.01 7.01 0 0 1 69.7 5h2.5l-1.74-4h7.87l3.07 7.17L84.12 1h5.38c.6-.36 1.29-.56 2-.56a3.82 3.82 0 0 1 3.87 3.77A3.7 3.7 0 0 1 95 5.83v1.18a7.76 7.76 0 0 1 5.63-2.3c.9 0 1.8.13 2.66.43l-.04-.14h7.4l.6 2.07.63-2.07h5.21l.65 2.07.59-2.07h7.42l-4.84 15h-5.84l-.56-1.72-.55 1.72h-5.84l-.92-2.83a8 8 0 0 1-6.52 3.02A7.92 7.92 0 0 1 95 17.92V20h-7v-9.12L84.35 20H78.7L76 13.8Z"/><path fill="lightgray" d="M93.37 4.21c0 .99-.83 1.78-1.87 1.78-1 0-1.84-.8-1.84-1.78s.85-1.77 1.84-1.77c1.04 0 1.87.8 1.87 1.77ZM93 18h-3V7h3v11ZM47.54 6.02c1.04 0 1.87-.8 1.87-1.77 0-.99-.83-1.78-1.87-1.78-1 0-1.84.8-1.84 1.78s.85 1.77 1.84 1.77ZM46 18h3V7h-3v11ZM9 18H6V6H2V3h11v3H9v12ZM16 18l-3 .02V7h3v1.89c.36-1 1.34-1.76 2.53-1.76h.03c.3 0 .6 0 .94.1v2.84a4 4 0 0 0-1.31-.2c-1.38 0-2.19 1-2.19 2.7V18ZM54 18h-3V7.01L54 7v1c.57-.82 1.53-1.21 2.9-1.21 2.57 0 4.1 1.8 4.1 4.45V18h-3v-6c0-1.47-.56-2.66-1.77-2.66-1.36 0-2.23.93-2.23 2.89V18ZM83 18l6-15h-3.5l-4 10.5L77 3h-3.5L80 18h3ZM119.45 18h-2.93l-2.02-6.25-2 6.25h-2.93L106 7h3.14l2.05 7.04L113.36 7h2.26l2.2 7.04L119.83 7H123l-3.55 11ZM24.92 18.24c1.52 0 2.57-.77 3.08-1.47V18h3V7h-3v1.23a3.78 3.78 0 0 0-3.08-1.47c-2.93 0-5.17 2.64-5.17 5.74s2.24 5.74 5.17 5.74Zm.64-2.75c-1.68 0-2.78-1.25-2.78-2.99 0-1.74 1.1-3 2.78-3 1.67 0 2.77 1.26 2.77 3s-1.1 3-2.77 3ZM41 16.77c-.5.7-1.56 1.47-3.08 1.47-2.93 0-5.17-2.64-5.17-5.74s2.24-5.74 5.17-5.74c1.52 0 2.57.77 3.08 1.47V3h3v15h-3v-1.23Zm-5.22-4.27c0 1.74 1.1 3 2.78 3 1.67 0 2.77-1.26 2.77-3s-1.1-3-2.77-3c-1.68 0-2.78 1.26-2.78 3ZM68.23 22.82c3.36 0 5.77-1.72 5.77-5.68V7h-3v1.23a3.6 3.6 0 0 0-3.06-1.47c-2.88 0-5.2 2.46-5.2 5.56 0 3.08 2.32 5.68 5.2 5.68A3.8 3.8 0 0 0 71 16.42v.74c0 1.76-1.04 3.02-2.82 3.02a4.84 4.84 0 0 1-3.43-1.37l-1.65 2.25c1.25 1.2 3.21 1.76 5.13 1.76Zm.35-7.68a2.75 2.75 0 0 1-2.8-2.82c0-1.69 1.28-2.81 2.8-2.81 1.52 0 2.8 1.12 2.8 2.81a2.75 2.75 0 0 1-2.8 2.82ZM105.78 15.72a5.96 5.96 0 0 1-5.1 2.47c-3.28 0-5.83-2.27-5.83-5.74a5.62 5.62 0 0 1 5.78-5.75c2.89 0 5.42 1.83 5.42 5.42a6.01 6.01 0 0 1-.04 1.13h-8.24c.18 1.47 1.48 2.19 2.93 2.19 1.39 0 2.33-.62 2.84-1.39l2.24 1.67Zm-5.23-6.53c-1.13 0-2.38.57-2.67 1.91h5.15c-.26-1.32-1.36-1.91-2.48-1.91Z"/></svg>'
        },
        520990: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32" width="40" height="32" fill="none"><path fill="#131722" fill-rule="evenodd" clip-rule="evenodd" d="M16 25H9V14H2V7h14v18ZM37.5 7 30 25h-8l7.5-18h8ZM22 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/></svg>'
        },
        761119: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 89 32" width="89" height="32" fill="none"><g fill="#131722" clip-path="url(#a)"><path d="M7.485 25.947H9.4v-7.505h2.506v-1.81H5.005v1.81h2.48v7.505ZM11.91 25.947h1.797v-3.136c0-1.089.564-1.745 1.417-1.745.302 0 .538.053.813.145v-1.824a2.011 2.011 0 0 0-.603-.079c-.735 0-1.404.486-1.627 1.129v-1.05h-1.798v6.56ZM19.388 26.092c.905 0 1.587-.46 1.889-.88v.735h1.798v-6.56h-1.798v.735c-.302-.42-.984-.88-1.89-.88-1.745 0-3.083 1.575-3.083 3.425 0 1.85 1.338 3.425 3.084 3.425Zm.38-1.64c-.997 0-1.653-.748-1.653-1.785 0-1.036.656-1.784 1.653-1.784s1.653.748 1.653 1.784c0 1.037-.656 1.785-1.653 1.785ZM27.354 26.092c.906 0 1.588-.46 1.89-.88v.735h1.797v-9.84h-1.797v4.015c-.302-.42-.984-.88-1.89-.88-1.745 0-3.083 1.575-3.083 3.425 0 1.85 1.338 3.425 3.083 3.425Zm.38-1.64c-.996 0-1.652-.748-1.652-1.785 0-1.036.656-1.784 1.653-1.784s1.653.748 1.653 1.784c0 1.037-.656 1.785-1.653 1.785ZM33.55 18.311c.643 0 1.155-.512 1.155-1.142 0-.63-.512-1.141-1.155-1.141a1.15 1.15 0 0 0-1.142 1.142c0 .63.525 1.141 1.142 1.141Zm-.892 7.636h1.797v-6.56h-1.797v6.56ZM36.05 25.947h1.798v-3.201c0-1.26.617-1.863 1.456-1.863.748 0 1.155.577 1.155 1.522v3.542h1.797v-3.844c0-1.706-.944-2.86-2.532-2.86-.853 0-1.522.367-1.876.892v-.748H36.05v6.56ZM46.83 24.242c-.904 0-1.666-.683-1.666-1.68 0-1.01.761-1.68 1.667-1.68.905 0 1.666.67 1.666 1.68 0 .997-.76 1.68-1.666 1.68Zm-.21 4.579c2.008 0 3.53-1.024 3.53-3.385v-6.05h-1.797v.736c-.354-.512-1.063-.88-1.903-.88-1.719 0-3.096 1.47-3.096 3.32 0 1.837 1.377 3.307 3.096 3.307.84 0 1.549-.38 1.903-.866v.446c0 1.05-.696 1.797-1.758 1.797-.735 0-1.47-.249-2.047-.813l-.984 1.338c.748.722 1.915 1.05 3.057 1.05ZM53.951 25.947h1.693l3.857-9.316h-2.1l-2.597 6.47-2.637-6.47h-2.06l3.844 9.316ZM61.15 18.311c.644 0 1.155-.512 1.155-1.142 0-.63-.511-1.141-1.154-1.141a1.15 1.15 0 0 0-1.142 1.142c0 .63.525 1.141 1.142 1.141Zm-.892 7.636h1.798v-6.56h-1.798v6.56ZM66.708 26.092c1.378 0 2.427-.578 3.044-1.47l-1.338-.997c-.302.46-.866.827-1.693.827-.866 0-1.64-.486-1.745-1.365h4.907c.04-.276.026-.46.026-.617 0-2.138-1.508-3.227-3.227-3.227-1.995 0-3.451 1.482-3.451 3.424 0 2.073 1.522 3.425 3.477 3.425Zm-1.666-4.225c.17-.8.918-1.142 1.587-1.142.67 0 1.325.354 1.483 1.142h-3.07ZM76.644 25.947h1.784l2.165-6.56h-1.928l-1.234 4.199-1.338-4.2h-1.378l-1.325 4.2-1.246-4.2h-1.916l2.178 6.561h1.784l1.22-3.726 1.234 3.726ZM6.924 12V6.886H5.162v-.958h4.533v.958h-1.77V12h-1Zm3.33 0V5.928h2.19c1.129 0 1.839.727 1.839 1.727 0 .856-.505 1.412-1.377 1.617L15.164 12h-1.232l-2.224-2.668h-.453V12h-1Zm1.001-3.54h1.07c.59 0 .957-.283.957-.805 0-.521-.368-.804-.958-.804h-1.069V8.46Zm3.46 3.54 2.651-6.072h.872L20.89 12h-1.044l-.692-1.59h-2.72L15.75 12h-1.035Zm2.104-2.48h1.95l-.975-2.25-.975 2.25Zm4.51 2.48V5.928h1.865c1.805 0 3.182 1.317 3.182 3.036S24.999 12 23.194 12H21.33Zm1.002-.932h.863c1.3 0 2.164-.915 2.164-2.104s-.864-2.104-2.164-2.104h-.863v4.208Zm4.804.932V5.928h3.652v.958h-2.652v1.556h2.138V9.4h-2.138v1.642h2.652V12h-3.652Zm12.023-3.036a3.124 3.124 0 0 1-3.138 3.139 3.12 3.12 0 0 1-3.139-3.14 3.12 3.12 0 0 1 3.139-3.138 3.124 3.124 0 0 1 3.138 3.139Zm-5.268 0c0 1.206.924 2.172 2.13 2.172 1.197 0 2.12-.966 2.12-2.172 0-1.206-.923-2.172-2.12-2.172-1.206 0-2.13.966-2.13 2.172ZM45.208 12h-.872l-3.421-4.37V12h-1V5.928h.872l3.412 4.353V5.928h1.01V12Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h89v32H0z"/></clipPath></defs></svg>'
        },
        340159: (t, e, i) => {
            "use strict";
            i.d(e, {
                createObservable: () => o
            });
            var n = function() {
                function t(t) {
                    var e = this;
                    this._resolutionListener = function() {
                        return e._onResolutionChanged()
                    }, this._resolutionMediaQueryList = null, this._observers = [], this._window = t, this._installResolutionListener()
                }
                return t.prototype.dispose = function() {
                    this._uninstallResolutionListener(), this._window = null
                }, Object.defineProperty(t.prototype, "value", {
                    get: function() {
                        return this._window.devicePixelRatio
                    },
                    enumerable: !1,
                    configurable: !0
                }), t.prototype.subscribe = function(t) {
                    var e = this,
                        i = {
                            next: t
                        };
                    return this._observers.push(i), {
                        unsubscribe: function() {
                            e._observers = e._observers.filter((function(t) {
                                return t !== i
                            }))
                        }
                    }
                }, t.prototype._installResolutionListener = function() {
                    if (null !== this._resolutionMediaQueryList) throw new Error("Resolution listener is already installed");
                    var t = this._window.devicePixelRatio;
                    this._resolutionMediaQueryList = this._window.matchMedia("all and (resolution: ".concat(t, "dppx)")), this._resolutionMediaQueryList.addListener(this._resolutionListener)
                }, t.prototype._uninstallResolutionListener = function() {
                    null !== this._resolutionMediaQueryList && (this._resolutionMediaQueryList.removeListener(this._resolutionListener), this._resolutionMediaQueryList = null)
                }, t.prototype._reinstallResolutionListener = function() {
                    this._uninstallResolutionListener(), this._installResolutionListener()
                }, t.prototype._onResolutionChanged = function() {
                    var t = this;
                    this._observers.forEach((function(e) {
                        return e.next(t._window.devicePixelRatio)
                    })), this._reinstallResolutionListener()
                }, t
            }();

            function o(t) {
                return new n(t)
            }
        },
        871934: (t, e, i) => {
            "use strict";
            i.d(e, {
                CanvasRenderingTarget2D: () => l,
                bindCanvasElementBitmapSizeTo: () => a,
                equalSizes: () => n.equalSizes,
                size: () => n.size,
                tryCreateCanvasRenderingTarget2D: () => h
            });
            var n = i(341161),
                o = i(340159),
                s = function() {
                    function t(t, e, i) {
                        var o;
                        this._canvasElement = null, this._bitmapSizeChangedListeners = [], this._suggestedBitmapSize = null, this._suggestedBitmapSizeChangedListeners = [], this._devicePixelRatioObservable = null, this._canvasElementResizeObserver = null, this._canvasElement = t, this._canvasElementClientSize = (0, n.size)({
                            width: this._canvasElement.clientWidth,
                            height: this._canvasElement.clientHeight
                        }), this._transformBitmapSize = null != e ? e : function(t) {
                            return t
                        }, this._allowResizeObserver = null === (o = null == i ? void 0 : i.allowResizeObserver) || void 0 === o || o, this._chooseAndInitObserver()
                    }
                    return t.prototype.dispose = function() {
                        var t, e;
                        if (null === this._canvasElement) throw new Error("Object is disposed");
                        null === (t = this._canvasElementResizeObserver) || void 0 === t || t.disconnect(), this._canvasElementResizeObserver = null, null === (e = this._devicePixelRatioObservable) || void 0 === e || e.dispose(), this._devicePixelRatioObservable = null, this._suggestedBitmapSizeChangedListeners.length = 0, this._bitmapSizeChangedListeners.length = 0, this._canvasElement = null
                    }, Object.defineProperty(t.prototype, "canvasElement", {
                        get: function() {
                            if (null === this._canvasElement) throw new Error("Object is disposed");
                            return this._canvasElement
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "canvasElementClientSize", {
                        get: function() {
                            return this._canvasElementClientSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "bitmapSize", {
                        get: function() {
                            return (0, n.size)({
                                width: this.canvasElement.width,
                                height: this.canvasElement.height
                            })
                        },
                        enumerable: !1,
                        configurable: !0
                    }), t.prototype.resizeCanvasElement = function(t) {
                        this._canvasElementClientSize = (0, n.size)(t), this.canvasElement.style.width = "".concat(this._canvasElementClientSize.width, "px"), this.canvasElement.style.height = "".concat(this._canvasElementClientSize.height, "px"), this._invalidateBitmapSize()
                    }, t.prototype.subscribeBitmapSizeChanged = function(t) {
                        this._bitmapSizeChangedListeners.push(t)
                    }, t.prototype.unsubscribeBitmapSizeChanged = function(t) {
                        this._bitmapSizeChangedListeners = this._bitmapSizeChangedListeners.filter((function(e) {
                            return e !== t
                        }))
                    }, Object.defineProperty(t.prototype, "suggestedBitmapSize", {
                        get: function() {
                            return this._suggestedBitmapSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), t.prototype.subscribeSuggestedBitmapSizeChanged = function(t) {
                        this._suggestedBitmapSizeChangedListeners.push(t)
                    }, t.prototype.unsubscribeSuggestedBitmapSizeChanged = function(t) {
                        this._suggestedBitmapSizeChangedListeners = this._suggestedBitmapSizeChangedListeners.filter((function(e) {
                            return e !== t
                        }))
                    }, t.prototype.applySuggestedBitmapSize = function() {
                        if (null !== this._suggestedBitmapSize) {
                            var t = this._suggestedBitmapSize;
                            this._suggestedBitmapSize = null, this._resizeBitmap(t), this._emitSuggestedBitmapSizeChanged(t, this._suggestedBitmapSize)
                        }
                    }, t.prototype._resizeBitmap = function(t) {
                        var e = this.bitmapSize;
                        (0, n.equalSizes)(e, t) || (this.canvasElement.width = t.width, this.canvasElement.height = t.height, this._emitBitmapSizeChanged(e, t))
                    }, t.prototype._emitBitmapSizeChanged = function(t, e) {
                        var i = this;
                        this._bitmapSizeChangedListeners.forEach((function(n) {
                            return n.call(i, t, e)
                        }))
                    }, t.prototype._suggestNewBitmapSize = function(t) {
                        var e = this._suggestedBitmapSize,
                            i = (0, n.size)(this._transformBitmapSize(t, this._canvasElementClientSize)),
                            o = (0, n.equalSizes)(this.bitmapSize, i) ? null : i;
                        null === e && null === o || null !== e && null !== o && (0, n.equalSizes)(e, o) || (this._suggestedBitmapSize = o, this._emitSuggestedBitmapSizeChanged(e, o))
                    }, t.prototype._emitSuggestedBitmapSizeChanged = function(t, e) {
                        var i = this;
                        this._suggestedBitmapSizeChangedListeners.forEach((function(n) {
                            return n.call(i, t, e)
                        }))
                    }, t.prototype._chooseAndInitObserver = function() {
                        var t = this;
                        this._allowResizeObserver ? new Promise((function(t) {
                            var e = new ResizeObserver((function(i) {
                                t(i.every((function(t) {
                                    return "devicePixelContentBoxSize" in t
                                }))), e.disconnect()
                            }));
                            e.observe(document.body, {
                                box: "device-pixel-content-box"
                            })
                        })).catch((function() {
                            return !1
                        })).then((function(e) {
                            return e ? t._initResizeObserver() : t._initDevicePixelRatioObservable()
                        })) : this._initDevicePixelRatioObservable()
                    }, t.prototype._initDevicePixelRatioObservable = function() {
                        var t = this;
                        if (null !== this._canvasElement) {
                            var e = r(this._canvasElement);
                            if (null === e) throw new Error("No window is associated with the canvas");
                            this._devicePixelRatioObservable = (0, o.createObservable)(e), this._devicePixelRatioObservable.subscribe((function() {
                                return t._invalidateBitmapSize()
                            })), this._invalidateBitmapSize()
                        }
                    }, t.prototype._invalidateBitmapSize = function() {
                        var t, e;
                        if (null !== this._canvasElement) {
                            var i = r(this._canvasElement);
                            if (null !== i) {
                                var o = null !== (e = null === (t = this._devicePixelRatioObservable) || void 0 === t ? void 0 : t.value) && void 0 !== e ? e : i.devicePixelRatio,
                                    s = this._canvasElement.getClientRects(),
                                    a = void 0 !== s[0] ? function(t, e) {
                                        return (0, n.size)({
                                            width: Math.round(t.left * e + t.width * e) - Math.round(t.left * e),
                                            height: Math.round(t.top * e + t.height * e) - Math.round(t.top * e)
                                        })
                                    }(s[0], o) : (0, n.size)({
                                        width: this._canvasElementClientSize.width * o,
                                        height: this._canvasElementClientSize.height * o
                                    });
                                this._suggestNewBitmapSize(a)
                            }
                        }
                    }, t.prototype._initResizeObserver = function() {
                        var t = this;
                        null !== this._canvasElement && (this._canvasElementResizeObserver = new ResizeObserver((function(e) {
                            var i = e.find((function(e) {
                                return e.target === t._canvasElement
                            }));
                            if (i && i.devicePixelContentBoxSize && i.devicePixelContentBoxSize[0]) {
                                var o = i.devicePixelContentBoxSize[0],
                                    s = (0, n.size)({
                                        width: o.inlineSize,
                                        height: o.blockSize
                                    });
                                t._suggestNewBitmapSize(s)
                            }
                        })), this._canvasElementResizeObserver.observe(this._canvasElement, {
                            box: "device-pixel-content-box"
                        }))
                    }, t
                }();

            function a(t, e) {
                if ("device-pixel-content-box" === e.type) return new s(t, e.transform, e.options);
                throw new Error("Unsupported binding target")
            }

            function r(t) {
                return t.ownerDocument.defaultView
            }
            var l = function() {
                function t(t, e, i) {
                    if (0 === e.width || 0 === e.height) throw new TypeError("Rendering target could only be created on a media with positive width and height");
                    if (this._mediaSize = e, 0 === i.width || 0 === i.height) throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
                    this._bitmapSize = i, this._context = t
                }
                return t.prototype.useMediaCoordinateSpace = function(t) {
                    try {
                        return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), this._context.scale(this._horizontalPixelRatio, this._verticalPixelRatio), t({
                            context: this._context,
                            mediaSize: this._mediaSize
                        })
                    } finally {
                        this._context.restore()
                    }
                }, t.prototype.useBitmapCoordinateSpace = function(t) {
                    try {
                        return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), t({
                            context: this._context,
                            mediaSize: this._mediaSize,
                            bitmapSize: this._bitmapSize,
                            horizontalPixelRatio: this._horizontalPixelRatio,
                            verticalPixelRatio: this._verticalPixelRatio
                        })
                    } finally {
                        this._context.restore()
                    }
                }, Object.defineProperty(t.prototype, "_horizontalPixelRatio", {
                    get: function() {
                        return this._bitmapSize.width / this._mediaSize.width
                    },
                    enumerable: !1,
                    configurable: !0
                }), Object.defineProperty(t.prototype, "_verticalPixelRatio", {
                    get: function() {
                        return this._bitmapSize.height / this._mediaSize.height
                    },
                    enumerable: !1,
                    configurable: !0
                }), t
            }();

            function h(t, e) {
                var i = t.canvasElementClientSize;
                if (0 === i.width || 0 === i.height) return null;
                var n = t.bitmapSize;
                if (0 === n.width || 0 === n.height) return null;
                var o = t.canvasElement.getContext("2d", e);
                return null === o ? null : new l(o, i, n)
            }
        },
        341161: (t, e, i) => {
            "use strict";

            function n(t) {
                var e = t.width,
                    i = t.height;
                if (e < 0) throw new Error("Negative width is not allowed for Size");
                if (i < 0) throw new Error("Negative height is not allowed for Size");
                return {
                    width: e,
                    height: i
                }
            }

            function o(t, e) {
                return t.width === e.width && t.height === e.height
            }
            i.d(e, {
                equalSizes: () => o,
                size: () => n
            })
        }
    }
]);