"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [58002], {
        92326: (e, t, s) => {
            s.d(t, {
                LightweightMiniChartPlotWithSessions: () => c
            });
            var i, r = s(650151),
                n = s(195317),
                o = s(925049),
                a = s(707771),
                l = s(259710);
            ! function(e) {
                e[e.Stopped = 0] = "Stopped", e[e.Started = 1] = "Started"
            }(i || (i = {}));
            class u {
                constructor(e, t) {
                    this._turnaround = new h("st"), this._instanceID = null, this._sessionDeferredPromise = (0, o.createDeferredPromise)(), this._sessionsData = null, this._status = i.Stopped, this._onMessage = e => {
                        switch (e.method) {
                            case "data_update":
                                {
                                    const {
                                        customId: t,
                                        turnaround: s,
                                        nonseries: i
                                    } = e.params;
                                    if (t !== this._instanceID || !this._checkTurnaround(s) || !i) return;
                                    return void this._onDataUpdate(i)
                                }
                            case "study_completed":
                            case "study_error":
                                return void this._sessionDeferredPromise.resolve()
                        }
                    }, this._chartSession = e, this._seriesDataSource = t, this._isConnectedChartSession = this._chartSession.isConnected().spawn()
                }
                destroy() {
                    this.stop(), this._isConnectedChartSession.destroy()
                }
                start() {
                    this._status !== i.Stopped && this.stop(), this._sessionDeferredPromise = (0, o.createDeferredPromise)();
                    const e = this._seriesDataSource.instanceId();
                    null !== e ? this._createStudyForSeries(e) : this._seriesDataSource.dataEvents().created().subscribe(this, this._createStudyForSeries.bind(this), !0), this._status = i.Started
                }
                stop() {
                    null !== this._instanceID && (this._chartSession.isConnected().value() && this._chartSession.removeStudy(this._instanceID), this._instanceID = null, this._sessionDeferredPromise.resolve()), this._seriesDataSource.dataEvents().created().unsubscribeAll(this), this._isConnectedChartSession.unsubscribe(), this._status = i.Stopped
                }
                completed() {
                    return this._sessionDeferredPromise.promise
                }
                isPostMarket(e) {
                    return !!this._sessionsData ? .postMarket ? .has(e)
                }
                isPreMarket(e) {
                    return !!this._sessionsData ? .preMarket ? .has(e)
                }
                _createStudyForSeries(e) {
                    this._isConnectedChartSession && this._isConnectedChartSession.unsubscribe(), this._isConnectedChartSession.when((() => {
                        this._instanceID = (0, l.makeNextStudyId)(), this._chartSession.createStudy(this._instanceID, this._turnaround.next(), e, "Sessions@tv-basicstudies-187!", {}, this._onMessage, {
                            id: "Sessions@tv-basicstudies"
                        })
                    }))
                }
                _onDataUpdate(e) {
                    const {
                        indexes: t,
                        d: s
                    } = e;
                    if (!s) return;
                    const i = JSON.parse(s),
                        r = !0 === i.indexes_replace ? void 0 : i.graphicsCmds ? .create ? .backgrounds;
                    if (!r || "nochange" === t) return;
                    const n = e => {
                        const s = t[e];
                        return s > a.UNPLOTTABLE_TIME_POINT_INDEX ? s : null
                    };
                    this._sessionsData = r.reduce(((e, {
                        styleId: t,
                        data: s
                    }) => {
                        const i = new Set;
                        return s.forEach((({
                            start: e,
                            stop: t
                        }) => {
                            let s = n(e),
                                r = n(t);
                            if (null !== s || null !== r) {
                                null === s && (s = r + -300), null === r && (r = s + 300);
                                for (let e = s; e <= r; e++) i.add(e)
                            }
                        })), e[t] = i, e
                    }), {})
                }
                _checkTurnaround(e) {
                    return e === this._turnaround.current() || e === this._seriesDataSource.turnaround() || e === `${this._seriesDataSource.turnaround()}_${this._turnaround.current()}`
                }
            }
            class h {
                constructor(e) {
                    this._counter = 0, this._prefix = e
                }
                next() {
                    return this._counter++, this._value()
                }
                current() {
                    return this._value()
                }
                _value() {
                    return `${this._prefix}${this._counter}`
                }
            }
            class c extends n.MiniChartPlot {
                constructor() {
                    super(...arguments), this._sessionsStudyProvider = null
                }
                destroy() {
                    this._destroySessionStudyProvider(), super.destroy()
                }
                requestData() {
                    if (super.requestData(), this._destroySessionStudyProvider(), this._isLastSessionInterval.value()) {
                        const e = this._barBuilderLoader ? .get();
                        e || (this._sessionsStudyProvider = new u(this.chartSession(), this.seriesDataSource()), this._sessionsStudyProvider.start())
                    }
                }
                disconnect() {
                    this._destroySessionStudyProvider(), super.disconnect()
                }
                _onSymbolResolved(e) {
                    super._onSymbolResolved(e), this._isLastSessionInterval.value() && !this._barBuilderLoader && this._initBarBuilder(e)
                }
                async _onData(e, t) {
                    await this._waitForReadyToCalculateSession(), super._onData(e, t)
                }
                async _onDataCompleted() {
                    await this._waitForReadyToCalculateSession(), super._onDataCompleted()
                }
                _barIndexSession(e) {
                    if (!this._isLastSessionInterval.value()) return;
                    const t = this._barBuilderLoader ? .get();
                    if (t) {
                        const s = this._miniChart.indexToTime(e);
                        if (null !== s) return t.session(s)
                    }
                    return this._sessionsStudyProvider ? this._sessionsStudyProvider.isPreMarket(e) ? 0 : this._sessionsStudyProvider.isPostMarket(e) ? 1 : 2 : void 0
                }
                async _waitForReadyToCalculateSession() {
                    const e = this._barBuilderLoader ? .get();
                    if (!e && this._isLastSessionInterval.value()) {
                        await Promise.race([this._sessionsStudyProvider ? .completed(), this._initBarBuilder((0, r.ensureNotNull)(this.symbolInfo()))]) === this._barBuilderLoader ? .get() && this._destroySessionStudyProvider()
                    }
                }
                _destroySessionStudyProvider() {
                    this._sessionsStudyProvider ? .destroy(), this._sessionsStudyProvider = null
                }
            }
        },
        675644: (e, t, s) => {
            s.d(t, {
                LightweightMiniChartWithSessions: () => n
            });
            var i = s(254688),
                r = s(92326);
            class n extends i.LightweightMiniChart {
                _getChartPlotClass() {
                    return r.LightweightMiniChartPlotWithSessions
                }
            }
        },
        293659: (e, t, s) => {
            s.d(t, {
                MiniChartPlotBase: () => P,
                customPriceFormatBySymbolInfo: () => R,
                isTimePointIndex: () => k,
                seriesHorzMarginsDefaults: () => A
            });
            var i = s(259332),
                r = s(891636),
                n = s(998034),
                o = s(283873),
                a = s(650151),
                l = s(724377),
                u = s(735566),
                h = s(536794),
                c = s(444372),
                d = s(44049),
                _ = s(534328),
                p = s(623213),
                m = s(927435),
                S = s(68777),
                f = s(820028),
                y = s(547465),
                g = s(51196),
                v = s(707771),
                b = s(955722),
                T = s(388741),
                C = s(751094),
                w = s(133691);
            const I = (0, u.getLogger)("Chart.MiniChart"),
                O = new g.VolumeFormatter;

            function D(e, t, s) {
                return {
                    time: e,
                    color: s,
                    value: t[4]
                }
            }

            function E(e, t) {
                return {
                    time: e,
                    open: t[1],
                    high: t[2],
                    low: t[3],
                    close: t[4]
                }
            }

            function L(e, t, s, i, r) {
                return {
                    time: e,
                    topColor: i,
                    bottomColor: r,
                    lineColor: s,
                    value: t[4]
                }
            }

            function M(e) {
                const t = new Date(e);
                return Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds()) / 1e3
            }

            function k(e) {
                return (0, h.isInteger)(e)
            }
            const B = (0, i.default)(_.resetTransparency);

            function R(e) {
                const t = (0, T.createSeriesFormatter)(e, "default");
                return {
                    type: "custom",
                    minMove: e.minmov / e.pricescale,
                    formatter: e => t.format(e)
                }
            }
            const A = {
                leftLogical: -.5,
                rightLogical: -.5,
                leftPx: 0,
                rightPx: 4
            };

            function V(e) {
                if (0 === e.series.length) return null;
                const t = e.series[0],
                    s = t.value ? ? t.close,
                    i = e.series[e.series.length - 1],
                    r = i.value ? ? i.close;
                return {
                    first: {
                        value: s,
                        time: t.time
                    },
                    last: {
                        value: r,
                        time: i.time
                    }
                }
            }
            class P {
                constructor(e, t, s, i) {
                    this._symbolChanged = new y.Delegate, this._seriesChanged = new y.Delegate, this._whitespaces = null,
                        this._symbolResolved = new y.Delegate, this._originalScaleMode = null, this._customPriceFormatter = null, this._isDestroyed = new f.WatchedValue(!1), this._status = new f.WatchedValue(0), this._noData = new f.WatchedValue(null), this._directionBasedColor = new f.WatchedValue(null), this._dataLengthInfo = null, this._sessionId = new f.WatchedValue, this._barBuilderLoader = null, this._symbolInfo = null, this._symbol = {
                            symbol: ""
                        }, this._minBarIndex = null, this._maxBarIndex = null, this._lastValue = new f.WatchedValue(null), this._isVisible = new f.WatchedValue(!1), this._id = (0, p.randomHash)(), this._timeFrameInvalidated = new y.Delegate, this._firstValueCache = null, this._firstBarTime = new f.WatchedValue(null), this._historyUpdateReceived = !1, this._miniChart = e, this._originalSeriesOptions = t, this._currentSeriesOptions = (0, n.default)({}, t), this._options = i, this._series = this._createSeries(), this._originalVolumeOptions = s, this._volume = this._createVolume(), this._timeFrame = e.timeframe().spawn(), this._timeFrame.subscribe(this._updateSessionId.bind(this)), this._currentlyShownDataDescription = new C.WatchedObject({
                            timeframe: this._timeFrame.value(),
                            symbol: this.symbol()
                        }), this._isLastSessionInterval = (0, S.combine)((e => "LASTSESSION" === (0, w.convertTimeFrameToStr)(e)), this._miniChart.timeframe().weakReference()), this._isLastSessionInterval.subscribe(this._updateSessionId.bind(this)), this._miniChart.timeScaleSizeChanged().subscribe(null, this._timeScaleSizeChanged.bind(this)), this._status.subscribe((e => {
                            3 !== e && this._lastValue.setValue(null)
                        }))
                }
                destroy() {
                    this._status.unsubscribe(), this._timeFrame.destroy(), this._isDestroyed.setValue(!0), this._isLastSessionInterval.destroy(), this._barBuilderLoader ? .destroy()
                }
                id() {
                    return this._id
                }
                status() {
                    return this._status.readonly()
                }
                noData() {
                    return this._noData.readonly()
                }
                symbolInfo() {
                    return this._symbolInfo
                }
                symbol() {
                    return this._symbol.symbol
                }
                subSession() {
                    return this._sessionId.value()
                }
                setSymbol(e, t) {
                    (0, o.default)(e) && (e = { ...this._symbol,
                        symbol: e
                    }), void 0 !== t && this._updateSeriesOptions(t), (0, b.compareSymbols)(this._symbol, e) || (this._symbol = e, this._updateSessionId(), this._symbolChanged.fire())
                }
                extendedSymbol() {
                    return { ...this._symbol,
                        session: this._sessionId.value()
                    }
                }
                updateSeriesOptions(e) {
                    let t = !1;
                    void 0 !== e.chartType && this._originalSeriesOptions.chartType !== e.chartType ? t = !0 : "line" !== this._originalSeriesOptions.chartType && "area" !== this._originalSeriesOptions.chartType || (t = "postmarketLineColor" in e && this._originalSeriesOptions.postmarketLineColor !== e.postmarketLineColor || "premarketLineColor" in e && this._originalSeriesOptions.premarketLineColor !== e.premarketLineColor), this._updateSeriesOptions(e), t ? this._onChartStyleChanged() : this._series.applyOptions(e)
                }
                applyOptions(e) {
                    (0, n.default)(this._options, e)
                }
                symbolResolved() {
                    return this._symbolResolved
                }
                symbolChanged() {
                    return this._symbolChanged
                }
                seriesChanged() {
                    return this._seriesChanged
                }
                timeFrameInvalidated() {
                    return this._timeFrameInvalidated
                }
                restoreOriginalScaleMode() {
                    null !== this._originalScaleMode && this._series.priceScale().applyOptions({
                        mode: this._originalScaleMode
                    })
                }
                switchToPercentageScaleMode() {
                    null === this._originalScaleMode && (this._originalScaleMode = this._series.priceScale().options().mode), this._series.priceScale().applyOptions({
                        mode: r.PriceScaleMode.Percentage
                    })
                }
                chartSession() {
                    return this._miniChart.chartSession()
                }
                currentSeriesOptions() {
                    return this._currentSeriesOptions
                }
                volumeOptions() {
                    return this._originalVolumeOptions
                }
                series() {
                    return this._series
                }
                volume() {
                    return this._originalVolumeOptions.visible ? this._volume : null
                }
                updateData(e, t, s) {
                    e && this.clearSourceData();
                    const i = this._originalSeriesOptions,
                        r = this._buildViewData(s),
                        n = r.series.length;
                    this._historyUpdateReceived = this._historyUpdateReceived || void 0 === s, void 0 !== s || "area" !== i.chartType && "line" !== i.chartType || (this._firstValueCache = r.series[0] ? .value ? ? null);
                    const o = this._historyUpdateReceived && null === this._dataLengthInfo;
                    if (void 0 !== s && !o) {
                        const e = this._dataLengthInfo;
                        if (null === e) return;
                        const t = { ...e
                        };
                        e.lastBarSession = r.lastBarSession;
                        let s = null;
                        for (const t of r.series) this._series.update(t), (null === e.lastBarTime || e.lastBarTime < t.time) && (s = t.time, e.lastBarTime = s, e.realtime += 1, e.lastBarIndex = (e.lastBarIndex ? ? -1) + 1);
                        if (r.additionalSeries && this._updateAdditionalSeriesData(r.additionalSeries), r.volume)
                            for (const e of r.volume) this._volume.update(e);
                        if (void 0 !== this._whitespacesData && null !== s) {
                            const t = this._whitespacesData.findIndex((e => e.time > s)); - 1 === t ? (e.whitespaces = 0, this._updateWhitespaces([])) : 0 !== t && (e.whitespaces -= t, this._updateWhitespaces(this._whitespacesData.slice(t)))
                        }
                        null !== s && (void 0 !== e.fixLeftEdgeUntil ? (this._isMainPlot() && e.fixLeftEdgeUntil >= s && this._miniChart.fitContent(), s > e.fixLeftEdgeUntil && (e.history += e.realtime - 1, e.realtime = 0, e.fixLeftEdgeUntil = void 0, e.timeFrameInvalidated = !0, this._timeFrameInvalidated.fire())) : e.timeFrameInvalidated || (e.timeFrameInvalidated = !0, this._timeFrameInvalidated.fire())), this._updateSeriesColor(r.series[r.series.length - 1]), this._dataUpdated(r, e, t);
                        const i = V(r);
                        return void(null !== i && this._lastValue.setValue(i.last.value))
                    }
                    const a = r.whitespaces,
                        l = a ? .length ? ? 0;
                    this._dataLengthInfo = {
                        history: n,
                        realtime: 0,
                        lastBarIndex: 0 === n ? null : n - 1,
                        lastBarTime: 0 === n ? null : r.series[n - 1].time,
                        whitespaces: l,
                        fixLeftEdgeUntil: r.fixLeftEdgeUntil,
                        timeFrameInvalidated: !1,
                        lastBarSession: r.lastBarSession
                    }, this._updateSeriesColor(0 === n ? void 0 : r.series[n - 1]), this._series.applyOptions(this._currentSeriesOptions), this._applyPriceScaleFormatter(), t || this._beforeDataReady(), this._series.setData(r.series), r.additionalSeries && this._setAdditionalSeriesData(r.additionalSeries), r.volume && this._volume.setData(r.volume), this._updateWhitespaces(r.whitespaces), this._dataUpdated(r, this._dataLengthInfo);
                    const u = V(r);
                    if (null !== u) {
                        const {
                            first: e,
                            last: t
                        } = u;
                        this._lastValue.setValue(t.value), this._firstBarTime.setValue(e.time)
                    }
                }
                titles() {
                    return this._currentSeriesOptions.title ? [this._currentSeriesOptions.title] : []
                }
                deleteView() {
                    this._series.setData([]), this._whitespaces ? .setData([]), this._volume.setData([])
                }
                clearData() {
                    this._symbolInfo = null, this._historyUpdateReceived = !1, this._dataLengthInfo = null, this._firstValueCache = null, this._customPriceFormatter = null,
                        this._status.setValue(0), this._noData.setValue(null), this._directionBasedColor.setValue(null)
                }
                resolution() {
                    return this._miniChart.resolution()
                }
                minBarIndex() {
                    return this._minBarIndex
                }
                maxBarIndex() {
                    return this._maxBarIndex
                }
                forcePercentageMode() {
                    return !1
                }
                lastBarTime() {
                    return this._dataLengthInfo ? .lastBarTime ? ? void 0
                }
                getViewData(e) {
                    return this._buildViewData(e)
                }
                getLegendData(e) {
                    const {
                        point: t,
                        time: i,
                        seriesData: r
                    } = e, n = this.series(), o = this.volume();
                    if (void 0 === t || void 0 === i) return [];
                    const l = r.get(n);
                    if (void 0 === l) return [];
                    const u = [],
                        h = n.priceFormatter(),
                        d = this.currentSeriesOptions();
                    if (!1 === d.visible) return [];
                    if ("Area" === n.seriesType() || "Line" === n.seriesType() || "Baseline" === n.seriesType() || "legend" === d.tooltipType || "line" === d.tooltipType) {
                        const {
                            value: e
                        } = l;
                        let t;
                        t = "area" === d.chartType ? l.lineColor : l.color;
                        const s = this.symbolInfo(),
                            i = d.color || d.lineColor;
                        u.push({
                            title: d.tooltipTitle || s ? .name || "",
                            value: h.format(e),
                            color: t || i,
                            unit: d.showUnit ? (0, m.prepareCurrencyValue)({
                                currency_code: s ? .currency_code,
                                unit_id: s ? .unit_id,
                                value_unit_id: s ? .value_unit_id,
                                measure: s ? .measure
                            }) : void 0
                        })
                    } else {
                        const {
                            open: e,
                            high: t,
                            low: i,
                            close: r
                        } = l, o = function(e, t) {
                            const s = e ? t.up : t.down;
                            return B(s)
                        }(r >= e, (0, a.ensureDefined)(this._miniChart.upDownColors()[n.seriesType()]));
                        [
                            [c.t(null, {
                                context: "in_legend"
                            }, s(746728)), h.format(e)],
                            [c.t(null, {
                                context: "in_legend"
                            }, s(943253)), h.format(t)],
                            [c.t(null, {
                                context: "in_legend"
                            }, s(389923)), h.format(i)],
                            [c.t(null, {
                                context: "in_legend"
                            }, s(102696)), h.format(r)]
                        ].forEach((([e, t]) => {
                            u.push({
                                value: t,
                                title: e,
                                color: o
                            })
                        }))
                    }
                    const p = o && r.get(o),
                        S = this.volumeOptions();
                    if (p) {
                        const {
                            value: e,
                            color: t
                        } = p;
                        u.push({
                            title: S.tooltipTitle ? ? c.t(null, {
                                context: "in_legend"
                            }, s(971060)),
                            value: O.format(e),
                            color: S.ignoreColor ? void 0 : t && (0, _.resetTransparency)(t),
                            unit: S.showUnit ? this.symbolInfo() ? .currency_code : void 0
                        })
                    }
                    return u
                }
                lastValue() {
                    return this._lastValue.readonly()
                }
                firstBarTime() {
                    return this._firstBarTime.readonly()
                }
                isVisible() {
                    return this._isVisible.readonly()
                }
                symbolName() {
                    return this._symbol.symbol
                }
                lineColor() {
                    const e = this.currentSeriesOptions();
                    return "line" === e.chartType ? e.color ? ? "" : "area" === e.chartType ? e.lineColor ? ? "" : void(0, a.assert)(!1, `Unexpected chart type: ${e.chartType}`)
                }
                isDestroyed() {
                    return this._isDestroyed.readonly()
                }
                _isMainPlot() {
                    return !1
                }
                _onChartStyleChanged() {
                    this._recreateSeries(), 3 === this._status.value() && this.updateData(!1, !0)
                }
                _beforeDataReady() {
                    this._currentlyShownDataDescription.setValue({
                        timeframe: this._timeFrame.value(),
                        symbol: this.symbol()
                    })
                }
                _dataUpdated(e, t, s) {}
                _onSymbolResolved(e) {
                    this._barBuilderLoader ? .destroy(), this._barBuilderLoader = null, this._symbolInfo = e, this._symbolResolved.fire(this._symbolInfo)
                }
                _getViewData(e, t) {
                    const s = [],
                        i = {
                            series: [],
                            volume: s
                        };
                    let r = -1 / 0;
                    const n = this._bars();
                    if (n.isEmpty()) return i;
                    const o = this.minBarIndex(),
                        a = this.maxBarIndex();
                    if (null === o || null === a) return i;
                    const l = t ? ? (k(o) ? o : n.firstIndex()),
                        u = n.lastIndex();
                    if (null === l || null === u) return i;
                    let h;
                    const {
                        premarketLineColor: c,
                        postmarketLineColor: d,
                        premarketTopColor: _,
                        premarketBottomColor: p,
                        postmarketTopColor: m,
                        postmarketBottomColor: S
                    } = this._getPrePostMarketColors(), f = e => {
                        switch (e) {
                            case 0:
                                return [c, _, p];
                            case 1:
                                return [d, m, S];
                            default:
                                return []
                        }
                    };
                    for (const t of n.rangeIterator(l, u)) {
                        const {
                            value: n,
                            index: o
                        } = t;
                        if (o <= v.UNPLOTTABLE_TIME_POINT_INDEX) continue;
                        const a = this._miniChart.indexToTime(o);
                        if (null === a) {
                            I.logWarn(`Couldn't find time for index ${o}`);
                            continue
                        }
                        const l = M(1e3 * a);
                        if (l <= r) continue;
                        r = l, h = l;
                        const u = this._barIndexSession(o);
                        i.lastBarSession = u, i.series.push(e(l, n, ...f(u)));
                        const c = n[4] >= n[1] ? this._originalVolumeOptions.upColor : this._originalVolumeOptions.downColor;
                        s.push({
                            time: l,
                            value: n[5],
                            color: c
                        })
                    }
                    if (this._isMainPlot() && void 0 === t && void 0 !== h) switch ((0, w.convertTimeFrameToStr)(this._timeFrame.value())) {
                        case "1D":
                            i.fixLeftEdgeUntil = h + 86400 - 1;
                            break;
                        case "LASTSESSION":
                            {
                                let e = [],
                                    t = h + 87840 - 1;
                                const s = this._generateBarsToSessionEnd();s ? .length && null !== a && a > u && (e = s, t = s[s.length - 1].time),
                                i.fixLeftEdgeUntil = t,
                                i.whitespaces = e
                            }
                    }
                    return i
                }
                _buildViewData(e) {
                    switch (this._originalSeriesOptions.chartType) {
                        case "histogram":
                            {
                                const e = this._currentSeriesOptions;
                                return this._getViewData(((t, s) => function(e, t, s, i) {
                                    const r = t[4];
                                    return {
                                        time: e,
                                        color: r > 0 ? s : i,
                                        value: r
                                    }
                                }(t, s, e.upColor, e.downColor)))
                            }
                        case "line":
                            return this._getViewData(D, e);
                        case "area":
                        case "baseline":
                            return this._getViewData(L, e);
                        case "bars":
                        case "candlesticks":
                            return this._getViewData(E, e)
                    }
                }
                _setAdditionalSeriesData(e) {}
                _updateAdditionalSeriesData(e) {}
                _barIndexSession(e) {}
                _onSymbolError(e) {
                    I.logWarn((0, b.encodeExtendedSymbolOrGetSimpleSymbolString)(this._symbol) + " symbol resolving error: " + e), this.updateData(!0), this._status.setValue(1)
                }
                _onSymbolNotPermitted() {
                    this._noData.setValue(1)
                }
                _onIntradaySpreadNotPermitted() {
                    this._status.setValue(2), this._noData.setValue(4), this._isMainPlot() && this._miniChart.showMessage(c.t(null, void 0, s(753434)))
                }
                _onSymbolGroupNotPermitted() {
                    this._noData.setValue(1)
                }
                _onSymbolInvalid() {
                    this._noData.setValue(0)
                }
                _onResolutionOrExchangeNotPermittedError() {
                    I.logError((0, b.encodeExtendedSymbolOrGetSimpleSymbolString)(this._symbol) + " resolution or exchange permission error"), this.updateData(!0), this._isMainPlot() && this._miniChart.showMessage(c.t(null, void 0, s(284259))), setTimeout((() => this._miniChart.updateAvailableTimeframes()), 1e3)
                }
                _onDataError() {
                    1 !== this._status.value() && this._status.setValue(2), this._noData.setValue(3)
                }
                _onDataCompleted() {
                    this._status.setValue(3), this._noData.setValue(0 === this._bars().size() ? 2 : null), 2 === this._noData.value() && this._isMainPlot() && this._miniChart.showMessage(c.t(null, void 0, s(212938)))
                }
                async _onData(e, t) {
                    null !== this.minBarIndex() && null !== this.maxBarIndex() && this.updateData(!1, void 0, e)
                }
                _updateSeriesOptions(e) {
                    this._originalSeriesOptions = (0, n.default)(this._originalSeriesOptions, e), this._currentSeriesOptions = (0, n.default)(this._currentSeriesOptions, this._originalSeriesOptions), this._updateSeriesColor(), void 0 !== this._currentSeriesOptions.visible && this._isVisible.setValue(this._currentSeriesOptions.visible)
                }
                _recreateSeries() {
                    const e = this._miniChart.widget();
                    e.removeSeries(this._series), e.removeSeries(this._volume), this._whitespaces && (e.removeSeries(this._whitespaces), this._whitespaces = null), this._series = this._createSeries(), this._volume = this._createVolume(), this._seriesChanged.fire()
                }
                _initBarBuilder(e) {
                    return null === this._barBuilderLoader && (this._barBuilderLoader = new d.AsyncResourceWrapper(Promise.all([s.e(85182), s.e(13498), s.e(40309), s.e(96003)]).then(s.bind(s, 397796)).then((t => new t.LightweightMiniChartBarBuilder(e))))), this._barBuilderLoader.promise()
                }
                _firstAndLastValuesForSeriesColor(e, t) {
                    if (null === this._firstValueCache || !this._dataLengthInfo) return null;
                    if ("line" !== e && "area" !== e) return null;
                    const s = null === this._dataLengthInfo.lastBarIndex ? null : this._series.dataByIndex(this._dataLengthInfo.lastBarIndex);
                    return null !== s || t ? (t = t ? ? s, [this._firstValueCache, t.value]) : null
                }
                _updateSeriesColor(e) {
                    const t = this._originalSeriesOptions,
                        s = t.chartType,
                        i = this._firstAndLastValuesForSeriesColor(s, e);
                    if (null === i) return;
                    const [r, n] = i;
                    if ("line" === s || "area" === s) {
                        const e = "line" === s ? n >= r : n > r;
                        if ("area" === s) {
                            const s = this._currentSeriesOptions;
                            e ? (s.lineColor = t.growingLineColor || t.lineColor, s.topColor = t.growingTopColor || t.topColor, s.bottomColor = t.growingBottomColor || t.bottomColor) : (s.lineColor = t.fallingLineColor || t.lineColor, s.topColor = t.fallingTopColor || t.topColor, s.bottomColor = t.fallingBottomColor || t.bottomColor), s.lineColor || (s.lineColor = this._series.options().lineColor), this._series.applyOptions({
                                topColor: s.topColor,
                                bottomColor: s.bottomColor,
                                lineColor: s.lineColor
                            }), this._directionBasedColor.setValue(s.lineColor)
                        } else if ("line" === s) {
                            const {
                                color: s,
                                growingColor: i = s,
                                fallingColor: r = s
                            } = t, n = this._currentSeriesOptions;
                            n.color = e ? i : r, n.color || (n.color = this._series.options().color), this._series.applyOptions({
                                color: n.color
                            }), this._directionBasedColor.setValue(n.color)
                        }
                    }
                }
                _priceFormat() {
                    const e = this._symbolInfo ? ? this._miniChart.mainPlot().symbolInfo();
                    return null === e ? null : R(e)
                }
                _createSeries() {
                    const e = this._miniChart.widget();
                    let t;
                    switch (this._currentSeriesOptions.chartType) {
                        case "line":
                            t = e.addSeries(r.LineSeries, this._currentSeriesOptions);
                            break;
                        case "histogram":
                            t = e.addSeries(r.HistogramSeries, this._currentSeriesOptions);
                            break;
                        case "area":
                            t = e.addSeries(r.AreaSeries, this._currentSeriesOptions);
                            break;
                        case "bars":
                            t = e.addSeries(r.BarSeries, this._currentSeriesOptions);
                            break;
                        case "candlesticks":
                            t = e.addSeries(r.CandlestickSeries, this._currentSeriesOptions);
                            break;
                        case "baseline":
                            t = e.addSeries(r.BaselineSeries, this._currentSeriesOptions)
                    }
                    return null === this._originalScaleMode && (this._originalScaleMode = t.priceScale().options().mode), this._isVisible.setValue(t.options().visible), t.priceScale().applyOptions({
                        scaleMargins: this._currentSeriesOptions.scaleMargins
                    }), t
                }
                _createVolume() {
                    const e = this._miniChart.widget().addSeries(r.HistogramSeries, this._originalVolumeOptions);
                    return e.priceScale().applyOptions({
                        scaleMargins: this._originalVolumeOptions.scaleMargins
                    }), e
                }
                _applyPriceScaleFormatter() {
                    if ("priceFormat" in this._originalSeriesOptions) return;
                    const e = this._priceFormat();
                    e && (this._currentSeriesOptions.priceFormat = e, this._series.applyOptions(this._currentSeriesOptions))
                }
                _updateSessionId() {
                    this._sessionId.setValue(this._isLastSessionInterval.value() ? "extended" : this._symbol.session)
                }
                _updateWhitespaces(e) {
                    void 0 === e || 0 === e.length ? null !== this._whitespaces && (this._miniChart.widget().removeSeries(this._whitespaces), this._whitespaces = null) : (null === this._whitespaces && (this._whitespaces = this._miniChart.widget().addSeries(r.LineSeries)), this._whitespacesData = null === this._whitespaces ? void 0 : e, this._whitespaces.setData(e))
                }
                _generateBarsToSessionEnd() {
                    const e = this.symbolInfo(),
                        t = this._bars().lastIndex(),
                        s = this.maxBarIndex();
                    if (e && t && s && this._isLastSessionInterval.value()) {
                        let e = this._miniChart.indexToTime(t);
                        if (null === e) return;
                        const i = [];
                        for (let r = t + 1; r <= s; r += 1) {
                            const t = this._miniChart.indexToTime(r) ? ? e + 60;
                            i.push({
                                time: M(1e3 * t)
                            }), e = t
                        }
                        return i
                    }
                }
                _getPrePostMarketColors() {
                    if (!this._isMainPlot()) return {};
                    let e, t, s, i;
                    const r = this._originalSeriesOptions.premarketLineColor,
                        n = this._originalSeriesOptions.postmarketLineColor;
                    if ("area" === this._originalSeriesOptions.chartType && r && n) {
                        const o = this._currentSeriesOptions,
                            a = o.growingTopColor || o.fallingTopColor || o.topColor;
                        if (void 0 !== a) {
                            const t = (0, l.tryParseRgba)(a);
                            if (null !== t) {
                                const i = t[3];
                                e = (0, _.applyAlpha)(r, i), s = (0, _.applyAlpha)(n, i)
                            }
                        }
                        const u = o.growingBottomColor || o.fallingBottomColor || o.bottomColor;
                        if (void 0 !== u) {
                            const e = (0, l.tryParseRgba)(u);
                            if (null !== e) {
                                const s = e[3];
                                t = (0, _.applyAlpha)(r, s), i = (0, _.applyAlpha)(n, s)
                            }
                        }
                    }
                    return {
                        premarketLineColor: r,
                        postmarketLineColor: n,
                        premarketTopColor: e,
                        postmarketTopColor: s,
                        premarketBottomColor: t,
                        postmarketBottomColor: i
                    }
                }
                _timeScaleSizeChanged() {
                    this._isMainPlot() && Promise.resolve().then((() => this._miniChart.fitContent()))
                }
            }
        },
        660439: (e, t, s) => {
            s.d(t, {
                calculateMinMax: () => I,
                collectAllPaths: () => L,
                compareTwoCollectionsByIds: () => v,
                findFirst: () => y,
                indexOf: () => g,
                intersect: () => m,
                join: () => S,
                lowerbound: () => l,
                lowerboundExt: () => a,
                mapEntriesGenerator: () => T,
                minMax: () => w,
                moveAfter: () => _,
                moveBefore: () => p,
                moveToHead: () => d,
                nestedMapGenerator: () => C,
                removeEmptyObjectsFromRecordInplace: () => D,
                removeItemFromArray: () => f,
                revertRecord: () => M,
                subtract: () => c,
                sum: () => b,
                upperbound: () => h
            });
            var i = s(715943),
                r = s(182433),
                n = s(650151);

            function o(e, t) {
                return e < t
            }

            function a(e, t, s, i, r) {
                let n = r - i;
                for (; 0 < n;) {
                    const r = n >> 1,
                        o = i + r;
                    s(e(o), t) ? (i = o + 1, n -= r + 1) : n = r
                }
                return i
            }

            function l(e, t, s, i = 0, r = e.length) {
                return a((t => e[t]), t, s, i, r)
            }

            function u(e, t, s = 0, i = e.length) {
                return l(e, t, o, s, i)
            }

            function h(e, t, s, i = 0, r = e.length) {
                let n = r - i;
                for (; 0 < n;) {
                    const r = n >> 1,
                        o = i + r;
                    s(t, e[o]) ? n = r : (i = o + 1, n -= r + 1)
                }
                return i
            }

            function c(e, t) {
                return e.filter((e => !t.includes(e)))
            }

            function d(e, t) {
                const s = e.indexOf(t);
                return s < 0 ? e.slice() : [t].concat(e.slice(0, s)).concat(e.slice(s + 1))
            }

            function _(e, t, s) {
                const i = new Set(t),
                    r = [],
                    n = [],
                    o = [];
                return e.forEach(((e, t) => {
                    i.has(e) ? n.push(e) : (r.push(e), o.push(t))
                })), s = s < e.length - 1 ? u(o, s + 1) : r.length, r.splice(s, 0, ...n), {
                    newItems: r,
                    movedItemsStartIndex: s
                }
            }

            function p(e, t, s) {
                const i = new Set(t),
                    r = [],
                    n = [],
                    o = [];
                return e.forEach(((e, t) => {
                        i.has(e) ? n.push(e) : (r.push(e), o.push(t))
                    })),
                    s = s <= e.length - 1 ? u(o, s) : r.length, r.splice(s, 0, ...n), {
                        newItems: r,
                        movedItemsStartIndex: s
                    }
            }

            function m(e, t) {
                const s = new Set;
                return e.forEach((e => {
                    t.has(e) && s.add(e)
                })), s
            }

            function S(e, t) {
                const s = new Set(e);
                return t.forEach((e => s.add(e))), s
            }

            function f(e, t) {
                const s = e.indexOf(t);
                (0, n.assert)(-1 !== s, "Item is not found"), e.splice(s, 1)
            }

            function y(e, t) {
                for (const s of e)
                    if (t(s)) return s;
                return null
            }

            function g(e, t) {
                for (let s = 0; s < e.length; s++)
                    if (t(e[s])) return s;
                return -1
            }

            function v(e, t) {
                if (e.length !== t.length) return !1;
                for (let s = 0; s < e.length; ++s)
                    if (e[s].id() !== t[s].id()) return !1;
                return !0
            }

            function b(e) {
                return e.reduce(((e, t) => e + t), 0)
            }

            function* T(e) {
                for (const [t, s] of e) yield [t, s]
            }

            function* C(e, t) {
                for (const [s, i] of e)
                    if (void 0 === t)
                        for (const [, e] of i) yield [s, e];
                    else {
                        const e = i.get(t);
                        void 0 !== e && (yield [s, e])
                    }
            }

            function w(e) {
                return [Math.min(...e), Math.max(...e)]
            }

            function I(e, t) {
                return w(e.map(t))
            }

            function O(e) {
                for (let t = e.length - 1; t >= 0; t--) Array.isArray(e[t]) ? (O(e[t]), (0, i.default)(e[t]) && e.splice(t, 1)) : (0, r.default)(e[t]) && (D(e[t]), (0, i.default)(e[t]) && e.splice(t, 1))
            }

            function D(e) {
                const t = Object.keys(e);
                for (const s of t) Array.isArray(e[s]) ? (O(e[s]), (0, i.default)(e[s]) && delete e[s]) : (0, r.default)(e[s]) && (D(e[s]), (0, i.default)(e[s]) && delete e[s]);
                return e
            }

            function E(e, t, s) {
                const i = Object.keys(e);
                for (const n of i) {
                    const i = t ? `${t}.${n}` : n;
                    (0, r.default)(e[n]) ? E(e[n], i, s): s.push(i)
                }
            }

            function L(e) {
                const t = [];
                return E(e, "", t), t
            }

            function M(e) {
                return Object.entries(e).reduce(((e, [t, s]) => (e[s] = t, e)), {})
            }
        },
        68777: (e, t, s) => {
            s.d(t, {
                accumulate: () => a,
                combine: () => o,
                combineWithFilteredUpdate: () => n
            });
            var i = s(820028);

            function r(e, t, ...s) {
                let r = null;
                const n = (...t) => e(...t.map((e => e.value())), r ? .value()),
                    o = r = new i.WatchedValue(n(...s)),
                    a = () => {
                        const e = s.map(((e, t) => e.value()));
                        t(...e) && o.setValue(n(...s))
                    },
                    l = s.map((e => e.spawn()));
                for (const e of l) e.subscribe(a);
                return o.readonly().spawn((() => {
                    l.forEach((e => e.destroy())), s.forEach((e => e.release()))
                }))
            }

            function n(e, t, ...s) {
                return r(e, t, ...s)
            }

            function o(e, ...t) {
                return r(e, (() => !0), ...t)
            }

            function a(e, t, ...s) {
                let r = null;
                const n = o(((...e) => (e.splice(-1), e)), ...s),
                    a = t.spawn(),
                    l = (t, ...s) => {
                        const i = t.map((e => e.value()));
                        return e(i, ...s, r ? .value())
                    },
                    u = r = new i.WatchedValue(l(a.value(), ...n.value()));
                let h = [];
                const c = () => {
                        u.setValue(l(h, ...n.value()))
                    },
                    d = e => {
                        h.forEach((e => e.destroy())), h = e.map((e => e.spawn())), h.forEach((e => e.subscribe(c))), c()
                    };
                d(a.value()), a.subscribe(d), n.subscribe(c);
                return u.readonly().spawn((() => {
                    h.forEach((e => e.destroy())), a.destroy(), n.destroy(), t.release()
                }))
            }
        },
        862150: (e, t, s) => {
            function i(e) {
                const t = Object.create(e);
                return t.release = () => {}, t.ownership = () => t, t
            }

            function r(e) {
                const t = e;
                return t.release = () => t.destroy(), t.ownership = () => t, t
            }
            s.d(t, {
                ownership: () => r,
                weakReference: () => i
            })
        },
        955722: (e, t, s) => {
            s.d(t, {
                DEFAULT_ADJUSTMENT: () => r,
                DEFAULT_SESSION: () => i,
                DEFAULT_SETTLEMENT_AS_CLOSE: () => n,
                compareSymbols: () => S,
                decodeExtendedSymbol: () => _,
                encodeExtendedSymbolOrGetSimpleSymbolString: () => h,
                getExtendedSymbol: () => d,
                isEncodedExtendedSymbol: () => c,
                isReplaySymbol: () => u,
                isStudySymbol: () => l,
                unwrapSimpleSymbol: () => p
            });
            const i = "regular",
                r = "splits",
                n = !0;

            function o(e) {
                return "=" + JSON.stringify(a(e))
            }

            function a(e) {
                return Object.keys(e).sort().reduce(((t, s) => ("[object Object]" === Object.prototype.toString.call(e[s]) ? t[s] = a(e[s]) : t[s] = e[s], t)), {})
            }

            function l(e) {
                return Boolean(e.inputs)
            }

            function u(e) {
                return Boolean(e.replay)
            }

            function h(e) {
                return l(e) || u(e) || e.session || e.adjustment || e["currency-id"] || e["unit-id"] ? o(e) : e.symbol
            }

            function c(e) {
                return "=" === e[0]
            }

            function d(e) {
                return "string" == typeof e ? _(e) : e
            }

            function _(e) {
                if (!c(e)) return {
                    symbol: e
                };
                try {
                    return JSON.parse(e.slice(1))
                } catch (t) {
                    return {
                        symbol: e
                    }
                }
            }

            function p(e) {
                return "string" == typeof e ? e : p(e.symbol)
            }
            const m = ["symbol", "session", "unit-id", "currency-id", "adjustment", "backadjustment", "settlement-as-close"];

            function S(e, t) {
                return m.every((s => e[s] === t[s]))
            }
        },
        191914: (e, t, s) => {
            s.d(t, {
                customFormatters: () => i
            });
            const i = {
                dateFormatter: null,
                timeFormatter: null,
                tickMarkFormatter: null,
                priceFormatterFactory: null,
                studyFormatterFactory: null
            }
        },
        477786: (e, t, s) => {
            s.d(t, {
                Interval: () => h,
                ResolutionKind: () => n,
                SpecialResolutionKind: () => o,
                isHour: () => d
            });
            const i = /^(\d*)([TSHDWMR])$/,
                r = /^(\d+)$/;
            var n, o;
            ! function(e) {
                e.Ticks = "ticks", e.Seconds = "seconds", e.Minutes = "minutes", e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Range = "range", e.Invalid = "invalid"
            }(n || (n = {})),
            function(e) {
                e.Hours = "hours"
            }(o || (o = {}));
            const a = {};
            a[n.Ticks] = 1e3, a[n.Seconds] = 1e3, a[n.Minutes] = 60 * a[n.Seconds], a[n.Days] = 1440 * a[n.Minutes], a[n.Weeks] = 7 * a[n.Days];
            const l = {
                    T: n.Ticks,
                    S: n.Seconds,
                    D: n.Days,
                    W: n.Weeks,
                    M: n.Months,
                    R: n.Range
                },
                u = new Set([n.Ticks, n.Seconds, n.Minutes]);
            class h {
                constructor(e, t) {
                    this._kind = n.Invalid, this._multiplier = 0, e !== n.Invalid && t > 0 && (this._kind = e, this._multiplier = t)
                }
                kind() {
                    return this._kind
                }
                guiKind() {
                    return this.isMinuteHours() ? o.Hours : this._kind
                }
                multiplier() {
                    return this._multiplier
                }
                isValid() {
                    return this.kind() !== n.Invalid && this.multiplier() > 0
                }
                isDWM() {
                    return this.isValid() && !this.isRange() && !this.isIntraday() && !this.isTicks()
                }
                isIntraday() {
                    const e = u.has(this.kind());
                    return this.isValid() && e
                }
                isSeconds() {
                    return this.kind() === n.Seconds
                }
                isMinutes() {
                    return this.kind() === n.Minutes
                }
                isMinuteHours() {
                    return this.kind() === n.Minutes && d(this.multiplier())
                }
                isDays() {
                    return this.kind() === n.Days
                }
                isWeeks() {
                    return this.kind() === n.Weeks
                }
                isMonths() {
                    return this.kind() === n.Months
                }
                isRange() {
                    return this.kind() === n.Range
                }
                isTicks() {
                    return this.kind() === n.Ticks
                }
                is1Tick() {
                    return this.isTicks() && 1 === this.multiplier()
                }
                isTimeBased() {
                    return !this.isRange()
                }
                letter() {
                    return this.isValid() && this.kind() !== n.Minutes ? this.kind()[0].toUpperCase() : ""
                }
                value() {
                    return this.isValid() ? this.kind() === n.Minutes ? this.multiplier() + "" : this.multiplier() + this.letter() : ""
                }
                isEqualTo(e) {
                    if (!(e instanceof h)) throw new Error("Argument is not an Interval");
                    return !(!this.isValid() || !e.isValid()) && (this.kind() === e.kind() && this.multiplier() === e.multiplier())
                }
                inMilliseconds(e = Date.now()) {
                    if (!this.isValid() || this.isRange()) return NaN;
                    if (this.isMonths()) {
                        const t = new Date(e);
                        t.setUTCMonth(t.getUTCMonth() + (this.multiplier() || 1));
                        return +t - e
                    }
                    const t = this.multiplier();
                    return a[this.kind()] * t
                }
                static isEqual(e, t) {
                    return e === t || h.parse(e).isEqualTo(h.parse(t))
                }
                static parseExt(e) {
                    e = (e + "").toUpperCase().split(",")[0];
                    let t = i.exec(e);
                    return null !== t ? "H" === t[2] ? {
                        interval: new h(n.Minutes, 60 * c(t[1])),
                        guiResolutionKind: o.Hours
                    } : {
                        interval: new h(l[t[2]], c(t[1])),
                        guiResolutionKind: l[t[2]]
                    } : (t = r.exec(e), null !== t ? {
                        interval: new h(n.Minutes, c(t[1])),
                        guiResolutionKind: n.Minutes
                    } : {
                        interval: new h(n.Invalid, 0),
                        guiResolutionKind: n.Invalid
                    })
                }
                static parse(e) {
                    return h.parseExt(e).interval
                }
                static kind(e) {
                    return h.parse(e).kind()
                }
                static isValid(e) {
                    return h.parse(e).isValid()
                }
                static isDWM(e) {
                    return h.parse(e).isDWM()
                }
                static isIntraday(e) {
                    return h.parse(e).isIntraday()
                }
                static isSeconds(e) {
                    return h.parse(e).isSeconds()
                }
                static isMinutes(e) {
                    return h.parse(e).isMinutes()
                }
                static isMinuteHours(e) {
                    return h.parse(e).isMinuteHours()
                }
                static isDays(e) {
                    return h.parse(e).isDays()
                }
                static isWeeks(e) {
                    return h.parse(e).isWeeks()
                }
                static isMonths(e) {
                    return h.parse(e).isMonths()
                }
                static isRange(e) {
                    return h.parse(e).isRange()
                }
                static isTicks(e) {
                    return h.parse(e).isTicks()
                }
                static isTimeBased(e) {
                    return h.parse(e).isTimeBased()
                }
                static normalize(e) {
                    const t = h.parse(e);
                    return t.isValid() ? t.value() : null
                }
            }

            function c(e) {
                return 0 === e.length ? 1 : parseInt(e, 10)
            }

            function d(e) {
                return e >= 60 && !(e % 60)
            }
        },
        781567: (e, t, s) => {
            s.d(t, {
                createPrimitiveProperty: () => r
            });
            var i = s(905520);

            function r(e) {
                return new i.Property(e)
            }
        },
        421566: (e, t, s) => {
            s.d(t, {
                PropertyBase: () => n
            });
            var i = s(650151),
                r = s(547465);
            class n {
                constructor() {
                    this._listeners = new r.Delegate, this._muteChildChanges = !1, this._owner = null, this._name = ""
                }
                nameInOwner() {
                    return this._name
                }
                setNameInOwner(e) {
                    this._name = e
                }
                owner() {
                    return this._owner
                }
                setOwner(e) {
                    this._owner = e
                }
                pathToRoot() {
                    const e = this._owner ? .pathToRoot();
                    return e ? `${e}.${this._name}` : this._name
                }
                pathToRootProperty() {
                    if (!this._owner) return "";
                    const e = this._owner.pathToRootProperty ? .();
                    return e ? `${e}.${this._name}` : this._name
                }
                removeProperty(e) {
                    (0, i.assert)(!1, `Trying to call "removeProperty" on property ${this.pathToRoot()}`)
                }
                addChild(e, t) {
                    (0, i.assert)(!1, `Trying to call "addChild" on property ${this.pathToRoot()}`)
                }
                hasChild(e) {
                    return !1
                }
                childCount() {
                    return 0
                }
                childNames() {
                    return []
                }
                childs() {
                    (0, i.assert)(!1, `Trying to call "childs" on property ${this.pathToRoot()}`)
                }
                state(e, t) {
                    return this.value()
                }
                merge(e, t) {
                    (0, i.assert)(!1, `Trying to call "merge" on property ${this.pathToRoot()}`)
                }
                mergeAndFire(e) {
                    (0, i.assert)(!1, `Trying to call "mergeAndFire" on property ${this.pathToRoot()}`)
                }
                child(e) {
                    if (this.hasChild(e)) return this.childs()[e]
                }
                muteChildChanges(e) {
                    this._muteChildChanges = e
                }
                fireChanged() {
                    this._listeners.fire(this, this.pathToRootProperty())
                }
                listeners() {
                    return this._listeners
                }
                subscribe(e, t) {
                    this.listeners().subscribe(e, t, !1)
                }
                unsubscribe(e, t) {
                    this.listeners().unsubscribe(e, t)
                }
                unsubscribeAll(e) {
                    this.listeners().unsubscribeAll(e)
                }
            }
        },
        690370: (e, t, s) => {
            s.d(t, {
                DataTypes: () => i,
                createPropertySchema: () => _,
                dataType: () => h,
                extractStateWithSchema: () => p,
                isArraySchema: () => d,
                validateSchema: () => c
            });
            var i, r = s(569708),
                n = s(283873),
                o = s(683350),
                a = s(456052),
                l = s(182433),
                u = s(936714);

            function h(e) {
                return (0,
                    r.default)(e) ? i.NUMBER : (0, n.default)(e) ? i.STRING : (0, o.default)(e) ? i.BOOLEAN : (0, a.default)(e) ? i.ARRAY : null === e ? i.UNKNOWN : "object" == typeof e ? i.OBJECT : i.UNKNOWN
            }

            function c(e, t) {
                const s = h(e);
                switch (t.type) {
                    case i.ARRAY:
                        return s === i.ARRAY && e.every((e => c(e, t.subschema)));
                    case i.OBJECT:
                        {
                            if (s !== i.OBJECT) return !1;
                            const r = Object.entries(t.subschema);
                            for (const t of r)
                                if (!c(e[t[0]], t[1])) return !1;
                            return !0
                        }
                    default:
                        return s === t.type || t.type === i.UNKNOWN
                }
            }

            function d(e) {
                return e.type === i.ARRAY
            }

            function _(e, t) {
                let s;
                const r = h(e);
                switch (r) {
                    case i.NUMBER:
                    case i.STRING:
                    case i.BOOLEAN:
                        s = {
                            type: r,
                            saveFlags: t
                        };
                        break;
                    case i.ARRAY:
                        s = {
                            type: i.ARRAY,
                            saveFlags: t,
                            subschema: _(e[0], t)
                        };
                        break;
                    case i.OBJECT:
                        {
                            const r = {};
                            for (const [s, i] of Object.entries(e)) r[s] = _(i, t);s = {
                                type: i.OBJECT,
                                saveFlags: t,
                                subschema: r
                            };
                            break
                        }
                    default:
                        s = {
                            type: i.UNKNOWN,
                            saveFlags: t
                        }
                }
                return s
            }

            function p(e, t, s) {
                if (! function(e) {
                        return e.type === i.OBJECT
                    }(t) || !(0, l.default)(e)) return e;
                const r = Object.keys(e);
                for (const i of r) {
                    const r = t.subschema[i];
                    void 0 === t.saveFlags || r || (0, u.default)(e, i);
                    const n = r ? .saveFlags;
                    void 0 === n || n & s || (0, u.default)(e, i), r && p(e[i], r, s)
                }
                return e
            }! function(e) {
                e.STRING = "string", e.NUMBER = "number", e.BOOLEAN = "boolean", e.OBJECT = "object", e.ARRAY = "array", e.UNKNOWN = "unknown"
            }(i || (i = {}))
        },
        870855: (e, t, s) => {
            s.r(t), s.d(t, {
                SERIES_STATUS_TEXT: () => v,
                STATUS_CALCULATION_ERROR: () => S,
                STATUS_DELAYED: () => c,
                STATUS_DELAYED_STREAMING: () => d,
                STATUS_EOD: () => u,
                STATUS_ERROR: () => m,
                STATUS_INVALID_SYMBOL: () => a,
                STATUS_LOADING: () => n,
                STATUS_NO_BARS: () => _,
                STATUS_OFFLINE: () => i,
                STATUS_PULSE: () => h,
                STATUS_READY: () => o,
                STATUS_REPLAY: () => p,
                STATUS_RESOLVING: () => r,
                STATUS_SNAPSHOT: () => l,
                STATUS_UNSUPPORTED_RESOLUTION: () => f,
                STYLE_AREA: () => w,
                STYLE_BARS: () => b,
                STYLE_BASELINE: () => k,
                STYLE_CANDLES: () => T,
                STYLE_COLUMNS: () => A,
                STYLE_HEIKEN_ASHI: () => L,
                STYLE_HILO: () => R,
                STYLE_HLC_AREA: () => x,
                STYLE_HLC_BARS: () => F,
                STYLE_HOLLOW_CANDLES: () => M,
                STYLE_KAGI: () => O,
                STYLE_LINE: () => C,
                STYLE_LINE_WITH_MARKERS: () => V,
                STYLE_PB: () => E,
                STYLE_PNF: () => D,
                STYLE_RANGE: () => B,
                STYLE_RENKO: () => I,
                STYLE_SHORT_NAMES: () => N,
                STYLE_STEPLINE: () => P,
                SYMBOL_STRING_DATA: () => U,
                chartStylesWithAttachedStudies: () => W,
                seriesLoadingStatuses: () => g,
                seriesReadyStatuses: () => y
            });
            const i = 0,
                r = 1,
                n = 2,
                o = 3,
                a = 4,
                l = 5,
                u = 6,
                h = 7,
                c = 8,
                d = 9,
                _ = 10,
                p = 11,
                m = 12,
                S = 13,
                f = 14,
                y = new Set([3, 6, 7, 8, 9, 11]),
                g = new Set([1, 2]),
                v = {
                    [i]: "connecting",
                    [r]: "loading",
                    [n]: "loading",
                    [o]: "realtime",
                    [a]: "invalid",
                    [l]: "snapshot",
                    [u]: "endofday",
                    [h]: "endofday",
                    [c]: "delayed",
                    [d]: "delayed_streaming",
                    [_]: "forbidden",
                    [p]: "replay",
                    [m]: "error",
                    [S]: "calculation_error",
                    [f]: "unsupported_resolution"
                },
                b = 0,
                T = 1,
                C = 2,
                w = 3,
                I = 4,
                O = 5,
                D = 6,
                E = 7,
                L = 8,
                M = 9,
                k = 10,
                B = 11,
                R = 12,
                A = 13,
                V = 14,
                P = 15,
                x = 16,
                F = 21,
                N = {
                    0: "bar",
                    1: "candle",
                    9: "hollowCandle",
                    2: "line",
                    14: "lineWithMarkers",
                    15: "stepline",
                    3: "area",
                    16: "hlcArea",
                    4: "renko",
                    7: "pb",
                    5: "kagi",
                    6: "pnf",
                    8: "ha",
                    10: "baseline",
                    11: "range",
                    12: "hilo",
                    13: "column",
                    17: "volFootprint",
                    18: "tpo",
                    19: "volCandles",
                    20: "svp",
                    21: "hlcBars"
                },
                U = {
                    4: {
                        type: "BarSetRenko@tv-prostudies",
                        basicStudyVersion: 73
                    },
                    7: {
                        type: "BarSetPriceBreak@tv-prostudies",
                        basicStudyVersion: 34
                    },
                    5: {
                        type: "BarSetKagi@tv-prostudies",
                        basicStudyVersion: 73
                    },
                    6: {
                        type: "BarSetPnF@tv-prostudies",
                        basicStudyVersion: 73
                    },
                    8: {
                        type: "BarSetHeikenAshi@tv-basicstudies",
                        basicStudyVersion: 60
                    },
                    11: {
                        type: "BarSetRange@tv-basicstudies",
                        basicStudyVersion: 72
                    },
                    17: {
                        type: "Footprint@tv-volumebyprice",
                        basicStudyVersion: 104
                    },
                    18: {
                        type: "TPOPeriodic@tv-volumebyprice",
                        basicStudyVersion: 104
                    },
                    20: {
                        type: "VbPSessions@tv-volumebyprice",
                        basicStudyVersion: 126
                    }
                },
                W = [17, 18, 20]
        },
        259710: (e, t, s) => {
            s.d(t, {
                makeNextStudyId: () => o,
                makeNextSymbolId: () => r
            });
            let i = 0;

            function r() {
                return i++, "ss_" + i
            }
            let n = 0;

            function o() {
                return n++, "st" + n
            }
        },
        67231: (e, t, s) => {
            s.d(t, {
                getHourMinuteFormat: () => r,
                getHourMinuteSecondFormat: () => n,
                getTimeFormatForInterval: () => o
            });
            var i = s(74752);

            function r(e) {
                return "12-hours" === e ? i.twelveHourMinuteFormat : i.hourMinuteFormat
            }

            function n(e) {
                return "12-hours" === e ? i.twelveHourMinuteSecondFormat : i.hourMinuteSecondFormat
            }

            function o(e, t) {
                if (e.isRange()) return function(e) {
                    return "12-hours" === e ? i.twelveHourMinuteNonZeroSecondFormat : i.hourMinuteNonZeroSecondFormat
                }(t);
                if (e.isTicks()) return i.hourMinuteSecondMillisecFormat;
                return e.isSeconds() || e.isTicks() ? n(t) : r(t)
            }
        }
    }
]);