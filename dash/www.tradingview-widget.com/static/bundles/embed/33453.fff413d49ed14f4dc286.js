"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [33453], {
        700571: (t, e, i) => {
            function s(t, e, i) {
                const s = t.get(e);
                return void 0 !== s ? s : (t.set(e, i), i)
            }

            function r(t, e, i) {
                const s = t.get(e);
                if (void 0 !== s) return s;
                const r = i();
                return t.set(e, r), r
            }

            function n(t, e, i, r) {
                const n = s(t, e, new Map);
                return s(n, i, r)
            }

            function o(t, e, i, n) {
                return r(s(t, e, new Map), i, n)
            }

            function l(t, e, i, r, n) {
                const o = s(t, e, new Map),
                    l = s(o, i, new Map);
                return s(l, r, n)
            }
            i.d(e, {
                AbstractMapContainer: () => a,
                getDefault2: () => n,
                getDefault2Lazy: () => o,
                getDefault3: () => l
            });
            class a {
                constructor() {
                    this._map = new Map, this._size = 0
                }
                size() {
                    return this._size
                }
                clear() {
                    this._map.clear(), this._size = 0
                }
            }
        },
        522109: (t, e, i) => {
            i.d(e, {
                AbstractBarColorer: () => s
            });
            class s {
                constructor() {
                    this._backColorers = []
                }
                barStyle(t, e, i) {
                    const s = {};
                    for (const r of this._backColorers) r.applyBarStyle(t, e, s, i);
                    return this.applyBarStyle(t, e, s, i), s
                }
                pushBackBarColorer(t) {
                    this._backColorers.unshift(t)
                }
                firstColoredBar(t) {
                    return null
                }
            }
        },
        756163: (t, e, i) => {
            i.d(e, {
                actualCurrencyUnitVisibility: () => a,
                currencyUnitVisibilityOptions: () => o,
                currencyUnitVisibilityProperty: () => n,
                migrateShowCurrencyAndShowUnitProperties: () => h,
                restoreCurrencyUnitVisibilitySettingsValue: () => l
            });
            var s = i(843162),
                r = i(62802);
            const {
                property: n,
                availableValues: o,
                restoreDefaultValue: l,
                actualBehavior: a
            } = (0, s.createVisibilityController)("PriceAxisCurrencyAndUnit.visibility");
            let u = !1;

            function h(t, e) {
                u || (u = !0, void 0 === r.default.getValue("PriceAxisCurrencyAndUnit.visibility") && n().setValue(t || e ? "alwaysOn" : "alwaysOff"))
            }
        },
        880865: (t, e, i) => {
            i.d(e, {
                DataWindowItem: () => s,
                DataWindowView: () => r
            });
            class s {
                constructor(t, e, i, s = !1) {
                    this._visible = !0, this._id = t, this._title = e, this._value = i, this._unimportant = s
                }
                id() {
                    return this._id
                }
                title() {
                    return this._title
                }
                setTitle(t) {
                    this._title = t
                }
                text() {
                    return this._value
                }
                value() {
                    return this._value
                }
                setValue(t) {
                    this._value = t
                }
                visible() {
                    return this._visible
                }
                setVisible(t) {
                    this._visible = t
                }
                color() {
                    return this._color
                }
                setColor(t) {
                    this._color = t
                }
                unimportant() {
                    return this._unimportant
                }
            }
            class r {
                constructor() {
                    this._items = [], this._header = "", this._title = ""
                }
                header() {
                    return this._header
                }
                title() {
                    return this._title
                }
                items() {
                    return this._items
                }
                canShowItems() {
                    return !0
                }
                update(t) {}
            }
        },
        955722: (t, e, i) => {
            i.d(e, {
                DEFAULT_ADJUSTMENT: () => r,
                DEFAULT_SESSION: () => s,
                DEFAULT_SETTLEMENT_AS_CLOSE: () => n,
                compareSymbols: () => m,
                decodeExtendedSymbol: () => _,
                encodeExtendedSymbolOrGetSimpleSymbolString: () => h,
                getExtendedSymbol: () => d,
                isEncodedExtendedSymbol: () => c,
                isReplaySymbol: () => u,
                isStudySymbol: () => a,
                unwrapSimpleSymbol: () => f
            });
            const s = "regular",
                r = "splits",
                n = !0;

            function o(t) {
                return "=" + JSON.stringify(l(t))
            }

            function l(t) {
                return Object.keys(t).sort().reduce(((e, i) => ("[object Object]" === Object.prototype.toString.call(t[i]) ? e[i] = l(t[i]) : e[i] = t[i], e)), {})
            }

            function a(t) {
                return Boolean(t.inputs)
            }

            function u(t) {
                return Boolean(t.replay)
            }

            function h(t) {
                return a(t) || u(t) || t.session || t.adjustment || t["currency-id"] || t["unit-id"] ? o(t) : t.symbol
            }

            function c(t) {
                return "=" === t[0]
            }

            function d(t) {
                return "string" == typeof t ? _(t) : t
            }

            function _(t) {
                if (!c(t)) return {
                    symbol: t
                };
                try {
                    return JSON.parse(t.slice(1))
                } catch (e) {
                    return {
                        symbol: t
                    }
                }
            }

            function f(t) {
                return "string" == typeof t ? t : f(t.symbol)
            }
            const p = ["symbol", "session", "unit-id", "currency-id", "adjustment", "backadjustment", "settlement-as-close"];

            function m(t, e) {
                return p.every((i => t[i] === e[i]))
            }
        },
        618095: (t, e, i) => {
            i.d(e, {
                FormattersSerializer: () => u
            });
            var s = i(650151),
                r = i(89831),
                n = i(51196),
                o = i(722652),
                l = i(415305);
            const a = {
                price: r.PriceFormatter,
                volume: n.VolumeFormatter,
                percentage: o.PercentageFormatter,
                quoteSessionPrice: l.QuoteSessionPriceFormatter
            };
            var u;
            ! function(t) {
                function e(t) {
                    return (0, s.ensureDefined)(a[t.type]).deserialize(t.state)
                }
                t.serialize = function(t) {
                    const e = (0, s.ensureDefined)(a[t.type]);
                    return {
                        type: t.type,
                        state: e.serialize(t)
                    }
                }, t.isSerializable = function(t) {
                    return "string" == typeof t.type && t.type in a
                }, t.deserialize = e, t.safeDeserialize = function(t) {
                    try {
                        return e(t)
                    } catch (t) {
                        return null
                    }
                }
            }(u || (u = {}))
        },
        415305: (t, e, i) => {
            i.d(e, {
                QuoteSessionPriceFormatter: () => r
            });
            var s = i(89831);
            class r {
                constructor(t) {
                    this.type = "quoteSessionPrice", this.reset(t)
                }
                state() {
                    return this._priceFormatter.state()
                }
                reset(t) {
                    this._priceFormatter = t || new s.PriceFormatter({
                        priceScale: 100,
                        minMove: 1,
                        fractional: !1
                    })
                }
                update(t, e) {
                    const i = null != e.pricescale || null != e.minmov || null != e.fractional || null != e.minmove2,
                        r = null != t.pricescale && null != t.minmov && null != t.fractional && null != t.minmove2;
                    i && r && (this._priceFormatter = new s.PriceFormatter({
                        priceScale: t.pricescale,
                        minMove: t.minmov,
                        fractional: t.fractional || !1,
                        minMove2: t.minmove2
                    }))
                }
                format(t, e) {
                    return this._priceFormatter.format(t, e)
                }
                hasForexAdditionalPrecision() {
                    return this._priceFormatter.hasForexAdditionalPrecision()
                }
                static serialize(t) {
                    return t.state()
                }
                static deserialize(t) {
                    const e = new s.PriceFormatter(t);
                    return new r(e)
                }
            }
        },
        909954: (t, e, i) => {
            i.d(e, {
                getPriceValueFormatterForSource: () => a,
                getPriceValueFormatterForStudy: () => u,
                shouldBeFormattedAsIndexedTo100: () => o,
                shouldBeFormattedAsPercent: () => n
            });
            var s = i(388741),
                r = i(678949);

            function n(t) {
                const e = t.priceScale();
                return !(null === e || !e.isPercentage()) && (!(0, r.isActingAsSymbolSource)(t) || (0, s.isPriceSourceStyle)(t.style()))
            }

            function o(t) {
                const e = t.priceScale();
                return !(null === e || !e.isIndexedTo100()) && (!(0, r.isActingAsSymbolSource)(t) || (0, s.isPriceSourceStyle)(t.style()))
            }

            function l(t) {
                const e = t.priceScale();
                return o(t) && null !== e ? (i, s) => e.formatPriceIndexedTo100(i, t.firstValue() ? ? 100, s) : n(t) && null !== e ? (i, s) => e.formatPricePercentage(i, t.firstValue() ? ? 100, s) : null
            }

            function a(t) {
                const e = l(t);
                if (e) return e;
                const i = t.formatter();
                return i.format.bind(i)
            }

            function u(t, e) {
                const i = l(t);
                if (i) return i;
                const s = t.plotFormatter(e);
                return s.format.bind(s)
            }
        },
        121181: (t, e, i) => {
            i.d(e, {
                HorizontalLinePaneView: () => n
            });
            var s = i(654397),
                r = i(257145);
            class n {
                constructor() {
                    this._lineRendererData = {
                        y: 0,
                        color: "rgba(0, 0, 0, 0)",
                        linewidth: 1,
                        linestyle: r.LINESTYLE_SOLID,
                        visible: !1
                    }, this._lineRenderer = new s.HorizontalLineRenderer, this._invalidated = !0, this._lineRenderer.setData(this._lineRendererData)
                }
                update(t) {
                    this._invalidated = !0
                }
                renderer() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._lineRenderer
                }
            }
        },
        634969: (t, e, i) => {
            i.d(e, {
                notAvailable: () => s
            });
            i(444372), i(931924);
            const s = "∅"
        },
        276780: (t, e, i) => {
            i.d(e, {
                AreaBackgroundItem: () => a,
                AreaBackgroundItemsGroup: () => o,
                AreaBackgroundRenderer: () => u,
                CachedMap: () => l
            });
            var s = i(650151),
                r = i(320994),
                n = i(886367);
            class o extends n.CachedContainer {
                constructor(t) {
                    super(), this.color = t
                }
            }
            class l {
                constructor() {
                    this._map = new Map, this._usedKeys = new Set, this._invalidations = 0
                }
                invalidateCache() {
                    this._invalidations += 1, 50 === this._invalidations && (this._deleteUnused(), this._invalidations = 0), this._usedKeys.clear(), this._map.forEach(((t, e) => t.invalidateCache()))
                }
                get(t) {
                    const e = this._map.get(t);
                    return void 0 !== e && this._usedKeys.add(t), e
                }
                set(t, e) {
                    this._usedKeys.add(t), this._map.set(t, e)
                }[Symbol.iterator]() {
                    const t = Array.from(this._usedKeys)[Symbol.iterator]();
                    return {
                        [Symbol.iterator]() {
                            return this
                        },
                        next: () => {
                            const e = t.next();
                            return e.value ? {
                                value: [e.value, (0, s.ensureDefined)(this._map.get(e.value))],
                                done: !1
                            } : {
                                value: void 0,
                                done: !0
                            }
                        }
                    }
                }
                forEach(t) {
                    this._map.forEach(((e, i) => {
                        this._usedKeys.has(i) && t(e, i)
                    }))
                }
                delete(t) {
                    const e = this._map.get(t);
                    void 0 !== e && e.invalidateCache(), this._usedKeys.delete(t)
                }
                _deleteUnused() {
                    const t = [];
                    this._map.forEach(((e, i) => {
                        this._usedKeys.has(i) || t.push(i)
                    }));
                    for (const e of t) this._map.delete(e)
                }
            }
            class a extends n.CachedContainer {
                constructor() {
                    super(), this.points1 = new n.CachedContainer, this.points2 = new n.CachedContainer, this.push(this.points1), this.push(this.points2)
                }
                addPoints1Point(t, e) {
                    let i = this.points1.newItem();
                    null !== i ? (i.x = t, i.y = e) : i = {
                        x: t,
                        y: e
                    }, this.points1.push(i)
                }
                addPoints2Point(t, e) {
                    let i = this.points2.newItem();
                    null !== i ? (i.x = t, i.y = e) : i = {
                        x: t,
                        y: e
                    }, this.points2.push(i)
                }
                invalidateCache() {
                    this.points1.invalidateCache(), this.points2.invalidateCache()
                }
            }
            class u extends r.BitmapCoordinatesPaneRenderer {
                constructor(t) {
                    super(), this._data = null, this._data = t ? ? null
                }
                setData(t) {
                    this._data = t
                }
                hitTest(t) {
                    return null
                }
                _drawImpl(t) {
                    if (null === this._data) return;
                    const {
                        context: e,
                        horizontalPixelRatio: i,
                        verticalPixelRatio: s
                    } = t, r = .25 * this._data.barSpacing;
                    for (const [, t] of this._data.colorAreas) {
                        e.beginPath();
                        for (let n = 0; n < t.length(); n++) {
                            const o = t.at(n);
                            if (o.points1.isEmpty() || o.points2.isEmpty()) continue;
                            const l = o.points1.at(0).x,
                                a = o.points1.at(0).y;
                            if (e.moveTo(Math.round(l * i), a * s), 1 !== o.points1.length() && 1 !== o.points2.length()) {
                                for (const t of o.points1.iterator(1)) e.lineTo(Math.round(t.x * i), t.y * s);
                                for (const t of o.points2.iterator(o.points2.length() - 1, !0)) e.lineTo(Math.round(t.x * i), t.y * s)
                            } else {
                                const t = o.points2.at(0).x,
                                    n = o.points2.at(0).y;
                                e.lineTo(Math.round((l + r) * i), a * s), e.lineTo(Math.round((t + r) * i), n * s), e.lineTo(Math.round((t - r) * i), n * s), e.lineTo(Math.round((l - r) * i), a * s)
                            }
                        }
                        if (e.closePath(), 0 === t.color.type) e.fillStyle = t.color.color;
                        else {
                            const i = e.createLinearGradient(0, t.color.coordinate1 * s, 0, t.color.coordinate2 * s);
                            i.addColorStop(0, t.color.color1 ? ? "transparent"), i.addColorStop(1, t.color.color2 ? ? "transparent"), e.fillStyle = i
                        }
                        e.fill()
                    }
                }
            }
        },
        654397: (t, e, i) => {
            i.d(e, {
                HorizontalLineRenderer: () => a
            });
            var s = i(731974),
                r = i(338242),
                n = i(65840),
                o = i(320994),
                l = i(688857);
            class a extends o.BitmapCoordinatesPaneRenderer {
                constructor() {
                    super(...arguments), this._data = null, this._hitTest = new s.HitTestResult(s.HitTarget.Regular)
                }
                setData(t) {
                    this._data = t
                }
                setHitTest(t) {
                    this._hitTest = t
                }
                hitTest(t) {
                    if (null === this._data || !1 === this._data.visible || null === this._hitTest) return null;
                    const e = (0, n.interactionTolerance)().line,
                        i = Math.abs(t.y - this._data.y) <= e + this._data.linewidth / 2,
                        s = void 0 === this._data.left || this._data.left - t.x <= e,
                        r = void 0 === this._data.right || t.x - this._data.right <= e;
                    return i && s && r ? this._hitTest : null
                }
                _drawImpl(t) {
                    if (null === this._data || !1 === this._data.visible) return;
                    const {
                        context: e,
                        horizontalPixelRatio: i,
                        verticalPixelRatio: s,
                        mediaSize: n
                    } = t;
                    if (this._data.y < -this._data.linewidth / 2 || this._data.y > n.height + this._data.linewidth / 2) return;
                    e.lineCap = "butt", e.strokeStyle = this._data.color, e.lineWidth = Math.max(1, Math.floor(this._data.linewidth * i)), void 0 !== this._data.linestyle && (0, r.setLineStyle)(e, this._data.linestyle);
                    const o = void 0 !== this._data.left ? Math.max(this._data.left, 0) : 0,
                        a = void 0 !== this._data.right ? Math.min(this._data.right, n.width) : n.width,
                        u = Math.round(this._data.y * s),
                        h = Math.round(o * i),
                        c = Math.round(a * i),
                        d = this._data.excludeBoundaries;
                    void 0 !== d && (0, l.addExclusionAreaByScope)(t, d), (0, r.drawHorizontalLine)(e, u, h, c)
                }
            }
        },
        886367: (t, e, i) => {
            i.d(e, {
                CachedContainer: () => r,
                ObjectValuesCache: () => n
            });
            class s {
                constructor(t, e, i, s) {
                    this._items = t, this._actualLength = e, this._step = s ? -1 : 1, this._currentIndex = i - this._step
                }[Symbol.iterator]() {
                    return this
                }
                next() {
                    return this._currentIndex += this._step, this._currentIndex >= this._actualLength || this._currentIndex < 0 ? {
                        value: void 0,
                        done: !0
                    } : {
                        done: !1,
                        value: this._items[this._currentIndex]
                    }
                }
            }
            class r {
                constructor() {
                    this._items = [], this._actualLength = 0, this._invalidations = 0
                }
                push(t) {
                    this._items.length === this._actualLength ? this._items.push(t) : this._items[this._actualLength] !== t && (this._items[this._actualLength] = t), this._actualLength += 1
                }
                newItem() {
                    const t = this._items.length > this._actualLength ? this._items[this._actualLength] : null;
                    return null !== t && Boolean(t.invalidateCache) && t.invalidateCache(), t
                }
                invalidateCache() {
                    this._invalidations += 1, 3e3 === this._invalidations && (this._items.splice(this._actualLength), this._invalidations = 0), this._actualLength = 0
                }
                at(t) {
                    return this._items[t]
                }
                data() {
                    return this._items
                }
                length() {
                    return this._actualLength
                }
                isEmpty() {
                    return 0 === this._actualLength
                }
                iterator(t, e) {
                    return new s(this._items, this._actualLength, t, e)
                }
            }
            class n extends r {
                constructor() {
                    super(...arguments), this._startIndex = 0
                }
                setStartIndex(t) {
                    this._startIndex = t
                }
                isValidIndex(t) {
                    return t >= this._startIndex
                }
                at(t) {
                    const e = t - this._startIndex;
                    for (; e >= this._actualLength;) this._items.length <= e ? this._items.push(this._newObject()) : this._clearObject(this._items[this._actualLength]), this._actualLength += 1;
                    return this._items[e]
                }
            }
        },
        514294: (t, e, i) => {
            i.d(e, {
                PriceLineAxisView: () => a,
                SeriesPriceLineAxisView: () => u,
                StudyPriceLineAxisView: () => h
            });
            var s = i(597331),
                r = i(650151),
                n = i(257145),
                o = i(338242);
            class l {
                constructor(t, e) {
                    this.setData(t, e)
                }
                setData(t, e) {
                    this._data = t, this._commonData = e
                }
                draw(t, e, i, s, l) {
                    if (!this._data.visible) return;
                    const {
                        bitmapSize: a,
                        verticalPixelRatio: u
                    } = e, h = this._commonData.fixedCoordinate ? ? this._commonData.coordinate;
                    t.lineWidth = Math.max(1, Math.floor((0, r.ensureDefined)(this._data.linewidth) * u)), t.lineCap = "butt", (0, o.setLineStyle)(t, void 0 === this._data.linestyle ? n.LINESTYLE_DOTTED : this._data.linestyle), t.strokeStyle = this._commonData.textColor, (0, o.drawHorizontalLine)(t, Math.round(h * u), 0, a.width)
                }
                topBottomTotalHeight(t) {
                    return {
                        top: 0,
                        bottom: 0,
                        total: 0
                    }
                }
            }
            class a extends s.PriceAxisView {
                constructor(t) {
                    super(t || l)
                }
                ignoreAlignment() {
                    return !0
                }
                _updateRendererData(t, e, i) {
                    if (e.visible = !1, t.visible = !1, !this._isVisible()) return;
                    const s = this._value();
                    s.noData || (i.background = "", i.textColor = this._priceLineColor(s.color), i.coordinate = s.coordinate, i.floatCoordinate = s.floatCoordinate, t.linewidth = this._lineWidth(), t.linestyle = this._lineStyle(), t.backgroundAreaVisible = this._backgroundAreaVisible(), t.backgroundAreaColor = this._backgroundAreaColor(), t.backgroundAreaHeight = this._backgroundAreaHeight(), t.visible = !0)
                }
                _lineStyle() {
                    return n.LINESTYLE_DOTTED
                }
                _backgroundAreaVisible() {
                    return !1
                }
                _backgroundAreaColor() {
                    return ""
                }
                _backgroundAreaHeight() {
                    return 0
                }
            }
            class u extends a {
                constructor(t) {
                    super(), this._series = t
                }
                _value() {
                    return this._series.lastValueData(void 0, !0)
                }
                _priceLineColor(t) {
                    return this._series.priceLineColor(t)
                }
                _lineWidth() {
                    return this._series.properties().childs().priceLineWidth.value()
                }
                _isVisible() {
                    const t = this._series.model().properties().childs().scalesProperties.childs().showSeriesLastValue.value();
                    return this._series.properties().childs().showPriceLine.value() && t
                }
            }
            class h extends a {
                constructor(t, e) {
                    super(), this._study = t, this._plotname = e
                }
                update(t) {
                    "hover-change" !== t.type && super.update(t)
                }
                _value() {
                    return this._study.lastValueData(this._plotname, !0)
                }
                _lineWidth() {
                    return this._study.properties().childs().styles.childs()[this._plotname].childs().linewidth.value()
                }
                _lineStyle() {
                    return n.LINESTYLE_DOTTED
                }
                _priceLineColor(t) {
                    return t
                }
                _isVisible() {
                    const t = this._study.model().properties().childs().scalesProperties.childs().showStudyLastValue.value(),
                        e = this._study.isPlotVisibleAt(this._plotname, 1);
                    return this._study.properties().childs().styles.childs()[this._plotname].childs().trackPrice.value() && t && e
                }
            }
        },
        652695: (t, e, i) => {
            i.d(e, {
                PaneRendererBars: () => n
            });
            var s = i(65840),
                r = i(841993);
            class n extends r.PaneRendererSeriesBase {
                constructor(t) {
                    super(), this._bars = t.bars, this._dontDrawOpen = t.dontDrawOpen, this._thinBars = t.thinBars
                }
                _drawImpl(t) {
                    const {
                        context: e,
                        horizontalPixelRatio: i,
                        verticalPixelRatio: s
                    } = t;
                    e.save();
                    let r = null;
                    for (const t of this._bars) {
                        let n = this._calcRealBarWidth(t.right - t.left, i);
                        if (n >= 2) {
                            Math.max(1, Math.floor(i)) % 2 != n % 2 && n--
                        }
                        const o = this._thinBars ? Math.min(n, Math.floor(i)) : n,
                            l = o <= n && t.right - t.left >= Math.floor(1.5 * i);
                        r !== t.color && (e.fillStyle = t.color, r = t.color);
                        const a = Math.floor(.5 * o),
                            u = Math.round(t.center * i),
                            h = u - a,
                            c = o,
                            d = h + c - 1,
                            _ = Math.min(t.high, t.low),
                            f = Math.max(t.high, t.low),
                            p = Math.round(_ * s) - a,
                            m = Math.round(f * s) + a,
                            y = Math.max(m - p, o);
                        e.fillRect(h, p, c, y);
                        const v = Math.ceil(1.5 * n);
                        if (l) {
                            const i = u - v,
                                r = u + v,
                                n = Math.min(h - i, r - d);
                            if (!this._dontDrawOpen) {
                                let r = Math.max(p, Math.round(t.open * s) - a),
                                    o = r + c - 1;
                                o > p + y - 1 && (o = p + y - 1, r = o - c + 1), e.fillRect(i, r, n, o - r + 1)
                            }
                            let o = Math.max(p, Math.round(t.close * s) - a),
                                l = o + c - 1;
                            l > p + y - 1 && (l = p + y - 1, o = l - c + 1), e.fillRect(d + 1, o, n, l - o + 1)
                        }
                    }
                    e.restore()
                }
                _getTolerance() {
                    return (0, s.interactionTolerance)().series
                }
                _calcRealBarWidth(t, e) {
                    const i = Math.floor(e);
                    return Math.max(i, Math.floor((0, s.optimalBarWidth)(t, e)))
                }
            }
        },
        841993: (t, e, i) => {
            i.d(e, {
                PaneRendererSeriesBase: () => n
            });
            var s = i(731974),
                r = i(320994);
            class n extends r.BitmapCoordinatesPaneRenderer {
                constructor() {
                    super(...arguments), this._bars = []
                }
                hitTest(t) {
                    const e = this._bars;
                    if (0 === e.length) return null;
                    const i = this._getTolerance(),
                        s = e[0],
                        r = e[e.length - 1];
                    if (t.x < s.left - i) return null;
                    if (t.x > r.right + i) return null;
                    let n = 0,
                        o = e.length - 1,
                        l = -1;
                    for (; n <= o;) {
                        const i = Math.floor((n + o) / 2),
                            s = e[i];
                        if (t.x >= s.left && t.x <= s.right) {
                            l = i;
                            break
                        }
                        t.x > s.right ? n = i + 1 : o = i - 1
                    }
                    if (-1 === l) return null;
                    if (this._isPointAtBar(e[l], t.y, i)) return this._getHitTest();
                    let a = l;
                    for (; a >= 1 && t.x - e[a - 1].right < i;) a--;
                    let u = l;
                    for (; u <= e.length - 2 && e[u + 1].left - t.x < i;) u++;
                    const h = Math.max(0, a),
                        c = Math.min(e.length - 1, u);
                    for (let s = h; s <= c; s++)
                        if (s !== l && this._isPointAtBar(e[s], t.y, i)) return this._getHitTest();
                    return null
                }
                _getHitTest() {
                    return new s.HitTestResult(s.HitTarget.Regular)
                }
                _isPointAtBar(t, e, i) {
                    const s = Math.min(t.high, t.low),
                        r = Math.max(t.high, t.low);
                    return s - i <= e && e <= r + i
                }
            }
        },
        149836: (t, e, i) => {
            i.d(e, {
                PaneRendererCandles: () => u
            });
            var s = i(650151),
                r = i(731974),
                n = i(338242),
                o = i(65840),
                l = i(841993);

            function a(t, e, i, s) {
                const r = Math.floor(e);
                return t.map((t => {
                    let n = (0, o.optimalCandlestickWidth)((t.right - t.left) * s, e);
                    n >= 2 && r % 2 != n % 2 && n--;
                    const l = Math.floor(.5 * n),
                        a = function(t, e) {
                            let i = Math.floor(1 * e);
                            t <= 2 * i && (i = Math.floor(.5 * (t - 1)));
                            const s = Math.max(Math.floor(e), i);
                            if (t <= 2 * s) return Math.max(Math.floor(e), Math.floor(1 * e));
                            return s
                        }(n, e),
                        u = Math.round(t.center * e),
                        h = u - l,
                        c = h + n - 1,
                        d = Math.abs(Math.max(t.open, t.close) - Math.min(t.open, t.close)) * i,
                        _ = Math.round(Math.min(t.open, t.close) * i),
                        f = Math.round(Math.max(t.open, t.close) * i);
                    let p = Math.min(Math.floor(e), Math.floor(n * e));
                    p = Math.max(Math.floor(e), Math.min(p, n));
                    const m = Math.floor(.5 * p);
                    return {
                        rawBodyHeight: d,
                        top: _,
                        bottom: f,
                        center: u,
                        left: h,
                        right: c,
                        candleWidth: n,
                        high: Math.round(t.high * i),
                        low: Math.round(t.low * i),
                        wickWidth: p,
                        wickOffset: m,
                        borderWidth: a
                    }
                }))
            }
            class u extends l.PaneRendererSeriesBase {
                constructor(t) {
                    super(), this._scaleCoeff = 1, this._borderVisible = !1, this._wickVisible = !1, this._bodyVisible = !0, this._borderColor = void 0, this._wickColor = void 0, this._hittest = void 0, this._isPriceScaleInverted = !1, t && this.setData(t)
                }
                setData(t) {
                    this._bars = t.bars, this._scaleCoeff = t.scaleCoeff ? ? 1, this._borderVisible = t.borderVisible, this._bodyVisible = t.bodyVisible, this._wickVisible = t.wickVisible, this._borderColor = t.borderColor, this._wickColor = t.wickColor, this._hittest = t.hittest, this._isPriceScaleInverted = t.isPriceScaleInverted
                }
                hitTest(t) {
                    return this._wickVisible || this._borderVisible || this._bodyVisible ? super.hitTest(t) : null
                }
                _drawImpl(t) {
                    const {
                        context: e,
                        horizontalPixelRatio: i,
                        verticalPixelRatio: s
                    } = t;
                    if (0 === this._bars.length) return;
                    const r = a(this._bars, i, s, this._scaleCoeff);
                    this._wickVisible && this._drawWicks(e, r), this._borderVisible && this._drawBorder(e, r), this._bodyVisible && this._drawCandles(e, r)
                }
                _getTolerance() {
                    return (0, o.interactionTolerance)().series
                }
                _getHitTest() {
                    return this._hittest || new r.HitTestResult(r.HitTarget.Regular)
                }
                _isPointAtBar(t, e, i) {
                    const s = this._bodyVisible || this._borderVisible,
                        r = this._wickVisible;
                    if (!s && !r) return !1;
                    if (s) {
                        const s = r ? Math.min(t.high, t.low) : Math.min(t.open, t.close),
                            n = r ? Math.max(t.high, t.low) : Math.max(t.open, t.close);
                        return s - i <= e && e <= n + i
                    } {
                        const s = Math.min(t.open, t.close),
                            r = Math.max(t.open, t.close);
                        return t.high - i <= e && e <= s + i || r - i <= e && e <= t.low + i
                    }
                }
                _drawWicks(t, e) {
                    let i = "",
                        r = null;
                    this._bars.forEach(((n, o) => {
                        const l = n.wickColor ? n.wickColor : (0, s.ensureDefined)(this._wickColor);
                        l !== i && (t.fillStyle = l, i = l);
                        let {
                            top: a,
                            bottom: u
                        } = e[o];
                        const {
                            rawBodyHeight: h,
                            borderWidth: c,
                            center: d,
                            high: _,
                            low: f,
                            wickWidth: p,
                            wickOffset: m
                        } = e[o];
                        this._isPriceScaleInverted && ([u, a] = [a, u]);
                        let y = d - m;
                        const v = y + p - 1;
                        null !== r && (y = Math.max(r + 1, y), y = Math.min(y, v));
                        const g = v - y + 1;
                        h <= c && (a !== _ && (a = Math.round(a - .5 * c)), u = u !== f ? Math.round(a - .5 * c) + c - 1 : f - 1), a !== _ && t.fillRect(y, _, g, a - _), f - u - 1 && t.fillRect(y, u + 1, g, f - u - 1), r = v
                    }))
                }
                _drawBorder(t, e) {
                    let i = "",
                        r = null;
                    this._bars.forEach(((o, l) => {
                        if (o.borderColor !== i && (t.fillStyle = o.borderColor ? o.borderColor : (0, s.ensureDefined)(this._borderColor), i = o.borderColor), this._bodyVisible && o.hollow) return;
                        let {
                            left: a
                        } = e[l];
                        const {
                            rawBodyHeight: u,
                            top: h,
                            bottom: c,
                            right: d,
                            borderWidth: _
                        } = e[l];
                        null !== r && (a = Math.max(r + 1, a), a = Math.min(a, d));
                        const f = d - a + 1;
                        u <= _ ? t.fillRect(a, Math.round(h - .5 * _), f, _) : f > 2 * _ ? (0, n.fillRectInnerBorder)(t, a, h, d - a + 1, c - h + 1, _) : t.fillRect(a, h, f, c - h + 1), r = d
                    }))
                }
                _drawCandles(t, e) {
                    let i = "";
                    this._bars.forEach(((s, r) => {
                        let {
                            top: o,
                            bottom: l,
                            left: a,
                            right: u
                        } = e[r];
                        const {
                            rawBodyHeight: h,
                            borderWidth: c,
                            candleWidth: d
                        } = e[r];
                        if (!(this._borderVisible && d <= 2 * c) || s.hollow) {
                            if (s.color !== i) {
                                const e = s.color;
                                t.fillStyle = e, i = e
                            }
                            if (s.hollow) t.fillStyle = s.color, h <= c ? t.fillRect(a, Math.round(o - .5 * c), d, c) : (0, n.fillRectInnerBorder)(t, a, o, u - a + 1, l - o + 1, c);
                            else {
                                if (!this._borderVisible && h <= c) return void t.fillRect(a, Math.round(o - .5 * c), d, c);
                                if (this._borderVisible && (a += c, o += c, u -= c, l -= c), o > l) return;
                                t.fillRect(a, o, u - a + 1, l - o + 1)
                            }
                        }
                    }))
                }
            }
        },
        630970: (t, e, i) => {
            i.d(e, {
                HHistBasedValuesProvider: () => p
            });
            var s = i(150335),
                r = i(650151),
                n = i(638456),
                o = i(584785),
                l = i(87913),
                a = i(951827),
                u = i(60266),
                h = i(529751),
                c = i(634969);

            function d(t, e = "", i = "") {
                return {
                    id: e,
                    index: t,
                    title: i,
                    value: "",
                    visible: !1
                }
            }
            const _ = n.CheckMobile.any(),
                f = (0, a.getVolumeFormatter)();
            class p {
                constructor(t, e, i = !1) {
                    this._emptyValues = [], this._study = t, this._model = e, this._emptyTitles = i, void 0 !== this._study.metaInfo().graphics.hhists && this._emptyValues.push(d(0), d(1), d(2))
                }
                getItems() {
                    return this._emptyValues
                }
                getValues(t) {
                    const e = this._emptyValues.map((t => ({ ...t
                    })));
                    e.forEach((t => {
                        t.visible = this._study.isVisible(), t.value = c.notAvailable
                    }));
                    const i = this._study.properties().childs().inputs.childs().volume.value();
                    switch (i) {
                        case u.HHistVolumeMode.UpDown:
                            this._emptyTitles || (e[0].title = "Up", e[1].title = "Down", e[2].title = "Total");
                            break;
                        case u.HHistVolumeMode.Total:
                            this._emptyTitles || (e[0].title = "Total"), e[1].visible = !1, e[2].visible = !1;
                            break;
                        case u.HHistVolumeMode.Delta:
                            this._emptyTitles || (e[0].title = "Delta", e[1].title = "Max(Up, Down)", e[2].title = "Total")
                    }
                    const n = this._study.priceScale(),
                        l = this._model.timeScale();
                    if (null === n || n.isEmpty() || l.isEmpty() || this._hideValues()) return e;
                    if (null === t || !isFinite(t)) {
                        const i = this._study.data().last();
                        if (null === i) return e;
                        t = i.index
                    }
                    const a = this._model.crosshairSource(),
                        h = a.price;
                    if (!isFinite(a.y) && null === (t = function(t, e) {
                            const i = t.visibleBarsStrictRange() ? .lastBar();
                            if (!i) return null;
                            const s = e.data().search(i, o.PlotRowSearchMode.NearestLeft);
                            return s ? s.index : null
                        }(this._model.timeScale(), this._model.mainSeries()))) return e;
                    const d = function(t, e, i, s) {
                        if (0 === t.size) return null;
                        if (!i) {
                            const t = (0, r.ensureNotNull)(s.data().valueAt(e));
                            i = s.barFunction()(t)
                        }
                        const n = function(t, e) {
                            let i = null;
                            return t.forEach(((t, s) => {
                                null !== s && s <= e && (null === i || s > i) && (i = s)
                            })), i
                        }(t, e);
                        if (null === n) return null;
                        const o = t.get(n);
                        if (!o || 0 === o.size) return null;
                        return function(t, e) {
                            let i = null;
                            return t.forEach((t => {
                                t.priceLow <= e && e < t.priceHigh && (i = t)
                            })), i
                        }(o, i)
                    }(this._study.graphics().hhistsByTimePointIndex(), t, h, this._model.mainSeries());
                    if (null === d) return e.forEach((t => {
                        t.value = "0"
                    })), e;
                    const _ = this._study.metaInfo().graphics.hhists;
                    if (void 0 === _) return e;
                    if (void 0 === _[d.styleId]) return e;
                    const p = this._study.properties().childs().graphics.childs().hhists ? .childs()[d.styleId] ? .childs(),
                        m = t => (0, s.isNumber)(t) ? f.format(t) : "";
                    if (i !== u.HHistVolumeMode.Delta) {
                        if (d.rate.forEach(((t, i) => {
                                e[i].value = m(t), e[i].color = (0, r.ensureDefined)(p).colors[i].value()
                            })), i === u.HHistVolumeMode.UpDown) {
                            const t = d.rate[0] + d.rate[1];
                            e[2].value = m(t), e[2].color = (0, r.ensureDefined)(p).valuesColor.value()
                        }
                    } else {
                        const t = d.rate[0] > d.rate[1] ? 0 : 1,
                            i = (0, r.ensureDefined)(p).colors[t].value(),
                            s = d.rate[0] + d.rate[1];
                        [2 * d.rate[t] - s, d.rate[t], s].forEach(((t, s) => {
                            e[s].value = m(t), e[s].color = i
                        }))
                    }
                    return e
                }
                _hideValues() {
                    return _ && (null === this._model.crosshairSource().pane || (0, h.isLineToolName)(l.tool.value()) || null !== this._model.lineBeingEdited())
                }
            }
        },
        504101: (t, e, i) => {
            i.d(e, {
                StudyDataWindowValuesProvider: () => n
            });
            var s = i(75618),
                r = i(630970);
            class n {
                constructor(t, e) {
                    this._study = t, this._model = e, this._hhistBasedStudy = void 0 !== t.metaInfo().graphics.hhists, this._valuesProvider = this._createValuesProvider(t, e)
                }
                getItems() {
                    return this._valuesProvider.getItems()
                }
                getValues(t) {
                    const e = this._valuesProvider.getValues(t),
                        i = t => !!this._hhistBasedStudy || this._study.isPlotVisibleAt(t, 2);
                    for (const t of e) t.visible = t.visible && i(t.id);
                    return e
                }
                _createValuesProvider(t, e) {
                    return this._hhistBasedStudy ? new r.HHistBasedValuesProvider(t, e) : new s.StudyValuesProvider(t, e)
                }
            }
        },
        522769: (t, e, i) => {
            i.d(e, {
                StudyLegendValuesProvider: () => n
            });
            var s = i(75618),
                r = i(630970);
            class n {
                constructor(t, e, i, s) {
                    this._study = t, this._model = e, this._showStudyValues = s ? ? e.properties().childs().paneProperties.childs().legendProperties.childs().showStudyValues, this._hhistBasedStudy = void 0 !== t.metaInfo().graphics.hhists,
                        this._valuesProvider = this._createValuesProvider(t, e, i)
                }
                getItems() {
                    return this._valuesProvider.getItems()
                }
                getValues(t) {
                    const e = this._valuesProvider.getValues(t),
                        i = this._study.properties(),
                        s = this._showStudyValues.value() && i.childs().showLegendValues.value(),
                        r = t => !!this._hhistBasedStudy || this._study.isPlotVisibleAt(t, 8);
                    for (const t of e) t.visible = t.visible && s && r(t.id);
                    return e
                }
                _createValuesProvider(t, e, i) {
                    return this._hhistBasedStudy ? new r.HHistBasedValuesProvider(t, e, i) : new s.StudyValuesProvider(t, e, i)
                }
            }
        },
        290192: (t, e, i) => {
            i.d(e, {
                studyAvailablePriceSources: () => s
            });
            const s = ["open", "high", "low", "close", "hl2", "hlc3", "ohlc4", "hlcc4"]
        },
        75618: (t, e, i) => {
            i.d(e, {
                StudyValuesProvider: () => b
            });
            var s = i(150335),
                r = i(638456),
                n = i(534328),
                o = i(931924),
                l = i(584785),
                a = i(529751),
                u = i(87913),
                h = i(974145),
                c = i(723655),
                d = i(79428),
                _ = i(909954),
                f = i(650151),
                p = i(634969),
                m = i(816433);
            const y = r.CheckMobile.any(),
                v = o.enabled("hide_last_na_study_output"),
                g = o.enabled("always_show_legend_values_on_mobile");
            class b {
                constructor(t, e, i) {
                    this._emptyValues = [], this._colorProviders = new Map, this._study = t, this._model = e, this._studyMetaInfo = this._study.metaInfo(), this._studyProperties = this._study.properties().childs(), this._isFundamental = (0, d.isFundamentalStudyMetaInfo)(this._studyMetaInfo);
                    const s = this._studyMetaInfo.plots;
                    s && s.forEach(((t, e) => {
                        if ((0, h.isPlotWithTechnicalValues)(t)) return;
                        const s = t.id;
                        this._emptyValues.push(function(t, e = "", i = "") {
                            return {
                                id: e,
                                index: t,
                                title: i,
                                value: "",
                                visible: !1
                            }
                        }(e, s, i ? "" : this._study.guiPlotName(m.TitleDisplayTarget.StatusLine, s)));
                        const r = (0, h.isOhlcPlot)(t) ? t.target : s;
                        this._colorProviders.set(r, (0, c.createStudyPlotColorProvider)(this._studyMetaInfo, this._study.properties(), r))
                    }))
                }
                getItems() {
                    return this._emptyValues
                }
                getPlotColor(t, e) {
                    const i = e[t + 1];
                    if (!(0, s.isNumber)(i)) return "";
                    const r = i > 0;
                    let n;
                    const o = this._studyMetaInfo.plots[t];
                    let l = o.id;
                    const a = this._studyProperties;
                    if ((0, h.isOhlcPlot)(o)) l = o.target || l, n = (0, f.ensureDefined)(a.ohlcPlots.childs()[l].childs().color).value();
                    else if ((0, h.isArrowsPlot)(o)) {
                        const t = (0, f.ensureDefined)(a.styles.childs()[l]);
                        n = r ? t.childs().colorup.value() : t.childs().colordown.value()
                    } else n = (0, f.ensureDefined)(a.styles.childs()[l] ? .child("color")).value();
                    let u = n;
                    const c = this._colorProviders.get(l),
                        d = c && c.getPlotPointStyle(e);
                    return d && ((0, h.isArrowsPlot)(o) ? (r && void 0 !== d.colors[5] && (u = d.colors[5]), r || void 0 === d.colors[6] || (u = d.colors[6])) : void 0 !== d.colors[0] && (u = d.colors[0])), "transparent" === u && (u = n), u
                }
                getValues(t) {
                    const e = this._emptyValues.map((t => ({ ...t
                    })));
                    let i = null;
                    const r = this._study.data().lastIndex(),
                        o = this._studyProperties;
                    if (null !== r)
                        for (const t of e) {
                            const e = o.styles.childs()[t.id] ? .childs().display.value();
                            if (0 === e) continue;
                            const s = this._study.nearestIndex(r, l.PlotRowSearchMode.NearestLeft, t.index + 1);
                            if (void 0 === s) continue;
                            const n = s + this._study.offset(t.id);
                            i = null !== i ? Math.max(n, i) : n
                        }(null === t || null !== i && t > i) && (t = i);
                    const a = this._hideValues(),
                        u = this._study.isVisible() && !a ? p.notAvailable : "";
                    for (const t of e) t.value = u;
                    if (a) return e;
                    v && e.length && (e[e.length - 1].value = "");
                    const c = this._study.priceScale();
                    if (!this._study.isVisible() || null === t || null === c || c.isEmpty() || this._model.timeScale().isEmpty()) return e;
                    const d = {};
                    for (const i of e) {
                        const e = i.id,
                            a = (0, _.getPriceValueFormatterForStudy)(this._study, e),
                            u = (0, f.ensureDefined)(o.styles.childs()[e]),
                            c = u.childs().display.value();
                        if (i.visible = 0 !== c, !i.visible) continue;
                        const p = u.hasChild("plottype") ? u.child("plottype") ? .value() : null,
                            m = this._isFundamental && (p === h.LineStudyPlotStyle.StepLine || p === h.LineStudyPlotStyle.StepLineWithDiamonds),
                            y = i.index,
                            v = t - this._study.offset(e),
                            g = m || null !== r && v > r ? l.PlotRowSearchMode.NearestLeft : l.PlotRowSearchMode.Exact,
                            b = this._study.nearestIndex(v, g);
                        if (void 0 === b) continue;
                        let S = d[e];
                        if (void 0 === S && (S = this._study.getMinFirstBarIndexForPlot(e), Number.isFinite(S) && (d[e] = S)), S > b) continue;
                        const w = this._study.data().last(),
                            P = this._study.data().valueAt(b) || (null !== w ? w.value : null);
                        if (null === P) continue;
                        const M = P[y + 1];
                        (0, s.isNumber)(M) && (i.value = a(M), i.color = (0, n.resetTransparency)(this.getPlotColor(y, P)))
                    }
                    return e
                }
                _hideValues() {
                    return g ? (0, a.isLineToolName)(u.tool.value()) || null !== this._model.lineBeingEdited() : y && (null === this._model.crosshairSource().pane || (0, a.isLineToolName)(u.tool.value()) || null !== this._model.lineBeingEdited())
                }
            }
        },
        646853: (t, e, i) => {
            i.d(e, {
                EXCLUDED_FOR_ALERT_ID_INPUTS: () => y,
                collectDepsForAlert: () => b,
                plotsForAlert: () => g
            });
            var s = i(802564),
                r = i(650151),
                n = i(290192),
                o = i(479483),
                l = i(735566),
                a = i(657619),
                u = i(807958),
                h = i(545369),
                c = i(974145);
            const d = (0, l.getLogger)("Chart.Study"),
                _ = "$";

            function f(t, e, i) {
                void 0 !== i && i.forEach((i => {
                    const s = t[i];
                    "string" == typeof s ? t[i] = p(s, e) : (0, o.isExtendedInput)(s) && (0, o.isExtendedInputSource)(s) ? s.v = p((0, o.getInputValue)(s), e) : d.logError(`Cannot patch source input, its type is not source: ${JSON.stringify(s)}`)
                }))
            }

            function p(t, e) {
                const [i, s] = m(t), r = e.get(i);
                return r ? r + (void 0 === s ? "" : _ + s) : t
            }

            function m(t) {
                return t.split(_)
            }
            const y = ["text", "pineFeatures"];

            function v(t) {
                return (0, s.default)(t, y)
            }

            function g(t, e) {
                const i = [c.isLinePlot, c.isShapesPlot, c.isCharsPlot, c.isArrowsPlot, c.isOhlcPlot, c.isAlertConditionPlot];
                return t.plots.map(((t, e) => ({ ...t,
                    pinePlotIndex: e
                }))).filter((t => i.some((e => e(t))))).map((i => {
                    const s = {
                        id: i.id,
                        type: i.type,
                        pinePlotIndex: i.pinePlotIndex,
                        offset: e(i.id)
                    };
                    if (t.styles && void 0 !== t.styles[i.id]) {
                        const e = (0, r.ensureDefined)((0, r.ensureDefined)(t.styles)[i.id]);
                        s.title = e.title || "", s.text = e.text || ""
                    }
                    return (0, c.isOhlcPlot)(i) && i.target && t.ohlcPlots && t.ohlcPlots[i.target] && (s.ohlcTitle = (0, r.ensureDefined)((0, r.ensureDefined)(t.ohlcPlots)[i.target]).title), s
                }))
            }

            function b(t, e) {
                try {
                    t = function(t) {
                        const e = new Map;
                        for (const i of t) e.set(i.id(), S(i));
                        const i = new Map;

                        function s(t, r = new Set) {
                            const n = i.get(t);
                            if (void 0 !== n) return n;
                            if (r.has(t)) throw new Error(`Dependency cycle detected at source id ${t}`);
                            r.add(t);
                            const o = e.get(t) ? ? [],
                                l = 0 === o.length ? 0 : 1 + Math.max(...o.map((t => s(t, r))));
                            return r.delete(t), i.set(t, l), l
                        }
                        for (const t of e.keys()) s(t);
                        return [...t].sort(((t, e) => (i.get(e.id()) ? ? 0) - (i.get(t.id()) ? ? 0)))
                    }(t)
                } catch (t) {
                    d.logError(`Failed to normalize the owner sources array: ${t}`)
                }
                const i = [],
                    s = new Map;
                let n;
                for (let r = t.length - 1; r >= 0; r--) {
                    const o = t[r],
                        l = (0, a.extractStudyId)(o.metaInfo().id),
                        c = u.StudyMetaInfo.getStudyIdWithLatestVersion(o.metaInfo());
                    n = o.inputsForAlertState();
                    f(n, s, o.metaInfo().inputs.filter((t => "source" === t.type)).map((t => t.id)));
                    const d = o.metaInfo().isTVScript ? v(n) : n,
                        _ = (0, h.getStudyIdForAlert)(l, d, e);
                    i.push({
                        id: _,
                        study: c,
                        inputs: n
                    }), s.set(o.id(), _)
                }
                const o = i.reverse();
                return {
                    idForAlert: (0, r.ensureDefined)(o[0].id),
                    inputsForAlert: (0, r.ensureDefined)(n),
                    studyDependencies: o
                }
            }

            function S(t) {
                const e = t.inputsForAlertState(),
                    i = [];
                for (const t of Object.values(e)) {
                    if (!(0, o.isExtendedInput)(t) || !(0, o.isExtendedInputSource)(t)) continue;
                    const e = t.v;
                    if (!!n.studyAvailablePriceSources.includes(e)) continue;
                    const [s] = m(e);
                    i.push(s)
                }
                return i
            }
        },
        843162: (t, e, i) => {
            i.d(e, {
                createVisibilityController: () => u
            });
            var s = i(444372),
                r = i(778785),
                n = i(781567),
                o = i(62802);
            const l = "visibleOnMouseOver";

            function a(t) {
                return "alwaysOn" === t || "alwaysOff" === t ? t : l
            }

            function u(t, e) {
                let u, h;

                function c() {
                    if (!u) {
                        u = (0, n.createPrimitiveProperty)();
                        let i = o.getValue(t);
                        void 0 === i && void 0 !== e && (i = o.getValue(e)), u.setValue(a(i)), u.subscribe(u, (e => {
                            o.setValue(t, a(e.value()))
                        }))
                    }
                    return u
                }
                return {
                    property: c,
                    availableValues: function() {
                        return [{
                            id: "visibleOnMouseOver",
                            value: "visibleOnMouseOver",
                            title: r.mobiletouch ? s.t(null, void 0, i(458302)) : s.t(null, void 0, i(10309))
                        }, {
                            id: "alwaysOn",
                            value: "alwaysOn",
                            title: s.t(null, void 0, i(336299))
                        }, {
                            id: "alwaysOff",
                            value: "alwaysOff",
                            title: s.t(null, void 0, i(840452))
                        }]
                    },
                    actualBehavior: function() {
                        if (!h) {
                            h = (0, n.createPrimitiveProperty)();
                            const t = c(),
                                e = () => {
                                    const e = function(t) {
                                        switch (t) {
                                            case "alwaysOn":
                                                return "alwaysOn";
                                            case "alwaysOff":
                                                return "alwaysOff";
                                            case "visibleOnMouseOver":
                                                return r.mobiletouch ? "visibleOnTapSelection" : "visibleOnMouseOver";
                                            default:
                                                throw new Error(`Unknown visibility type: ${t}`)
                                        }
                                    }(t.value());
                                    h && h.setValue(e)
                                };
                            t.subscribe(h, e), e()
                        }
                        return h
                    },
                    restoreDefaultValue: function() {
                        c().setValue(l), o.remove(t)
                    }
                }
            }
        },
        545369: (t, e, i) => {
            i.d(e, {
                getSeriesIdForAlert: () => o,
                getStudyIdForAlert: () => l
            });
            var s = i(509419),
                r = i(482354),
                n = i(477786);

            function o(t, e) {
                return (0, s.hash)(t + n.Interval.normalize(e)).toString()
            }

            function l(t, e, i) {
                return (0, s.hash)(t + (0, r.sortedStringify)(e) + (i ? ? "")).toString()
            }
        },
        458724: (t, e, i) => {
            var s;
            i.d(e, {
                    DataSourceDangerReason: () => s
                }),
                function(t) {
                    t.Spread = "spread", t.PineRepainting = "pine-repainting", t.CryptoCap = "cryptocap"
                }(s || (s = {}))
        },
        242651: (t, e, i) => {
            function s(t, e) {
                return r(t, e, e ? ["&amp;"] : ["&"])
            }

            function r(t, e, i) {
                const s = [
                    ["&", "&amp;"],
                    ["<", "&lt;"],
                    [">", "&gt;"],
                    ['"', "&quot;"],
                    ["'", "&#039;"],
                    ["'", "&#39;"]
                ];
                e && s.forEach((t => t.reverse()));
                let r = t;
                if (!t || !t.replace) return r;
                for (const t of s) {
                    const [e, s] = t;
                    i && -1 !== i.indexOf(e) || (r = r.replace(new RegExp(e, "g"), s))
                }
                return r
            }
            i.d(e, {
                clean: () => r,
                cleanButAmpersand: () => s
            })
        },
        867823: (t, e, i) => {
            i.d(e, {
                ActionButtonsLayout: () => n,
                ContentAlign: () => r,
                DialogTheme: () => o,
                PredefinedAction: () => s
            });
            var s, r, n, o;
            i(61499);
            ! function(t) {
                t.Close = "close", t.OpenGopro = "openGopro"
            }(s || (s = {})),
            function(t) {
                t.Center = "center",
                    t.Left = "left"
            }(r || (r = {})),
            function(t) {
                t.Row = "row", t.Column = "column"
            }(n || (n = {})),
            function(t) {
                t.Offer = "offer", t.Gopro = "gopro"
            }(o || (o = {}))
        },
        659923: (t, e, i) => {
            i.d(e, {
                showTooManyStudiesNotice: () => n
            });
            var s = i(444372),
                r = i(779923);

            function n(t) {
                (0, r.showWarning)({
                    title: s.t(null, void 0, i(966719)),
                    text: s.t(null, {
                        replace: {
                            number: `${t}`
                        }
                    }, i(586146))
                })
            }
        },
        509419: (t, e, i) => {
            function s(t) {
                let e, i = 0;
                if (0 === t.length) return i;
                for (var s = 0; s < t.length; s++) e = t.charCodeAt(s), i = (i << 5) - i + e, i |= 0;
                return i
            }
            i.d(e, {
                hash: () => s
            })
        }
    }
]);