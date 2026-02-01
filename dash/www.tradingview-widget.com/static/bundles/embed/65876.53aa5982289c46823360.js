(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [65876, 88741, 80349, 67653], {
        515312: (e, t, s) => {
            "use strict";
            s.d(t, {
                isNativeUIInteraction: () => i.isNativeUIInteraction,
                isTextEditingField: () => i.isTextEditingField
            });
            var i = s(607423)
        },
        167653: (e, t, s) => {
            "use strict";
            s.d(t, {
                linking: () => b
            });
            var i = s(290484),
                n = s(650151),
                o = s(820028),
                r = (s(931924), s(477786)),
                a = s(388741),
                h = s(735566),
                l = s(62802),
                c = s(588948),
                u = s(17957),
                d = s(388130),
                _ = s(776734);
            var p = s(296538),
                m = s(912445);
            const S = (0, h.getLogger)("Linking");
            class g {
                constructor(e, t, s) {
                    this.watchedSymbol = new o.WatchedValue, this.seriesShortSymbol = new o.WatchedValue, this.proSymbol = new o.WatchedValue, this.ensuredProSymbol = new o.WatchedValue, this.watchedInterval = new o.WatchedValue, this.watchedIntraday = new o.WatchedValue, this.watchedSeconds = new o.WatchedValue, this.watchedTicks = new o.WatchedValue, this.watchedDataFrequencyResolution = new o.WatchedValue, this.watchedRange = new o.WatchedValue, this.watchedSupportedResolutions = new o.WatchedValue, this.watchedSupportedChartStyles = new o.WatchedValue, this.symbolNamesList = new o.WatchedValue, this._chartWidgetCollection = null, this._chartWidgetBindingState = 0, this._activeChartWidget = null, this._linkingGroupCharts = null, this._boundChartWidget = null, this._watchedSymbolListenerBound = this._watchedSymbolListener.bind(this), this._watchedIntervalListenerBound = this._watchedIntervalListener.bind(this), this._setGroupSymbolCancellationToken = {
                        cancelled: !1
                    }, this._muted = !1, this.updateBoundChartWidget = () => {
                        const e = this._chartToBind();
                        e !== this._boundChartWidget && (null === e ? this.unbindFromChartWidget() : this.bindToChartWidget(e))
                    }, this._updateAllGroupChartWidgets = () => {
                        this._destroySymbolIntervalPropertySubscriptions ? .();
                        const e = (0, n.ensureNotNull)(this._linkingGroupCharts).value(),
                            t = [],
                            s = [];
                        for (const i of e) {
                            const e = i.symbolWV().spawn(),
                                n = i.resolutionWV().spawn();
                            e.subscribe(this._updateSymbolByProperty.bind(this, i)), n.subscribe(this._updateIntervalByProperty.bind(this, i)), t.push(e), s.push(n)
                        }
                        this._destroySymbolIntervalPropertySubscriptions = () => {
                            t.forEach((e => e.destroy())), s.forEach((e => e.destroy())), this._destroySymbolIntervalPropertySubscriptions = void 0
                        };
                        const i = this.watchedSymbol.value();
                        e.length > 1 && this._needApplySymbol(i) && !this._muted && this._setGroupSymbol(i);
                        const o = this.watchedInterval.value();
                        e.length > 1 && this._needApplyInterval(o) && !this._muted && this._setGroupInterval(o), this.updateBoundChartWidget()
                    }, this._groupIndex = e;
                    const i = (e, t) => {
                        e.subscribe((e => {
                            s() === this && t.setValue(e)
                        }), {
                            callWithLast: !0
                        })
                    };
                    i(this.watchedSymbol, t.watchedSymbol), i(this.seriesShortSymbol, t.seriesShortSymbol), i(this.proSymbol, t.proSymbol), i(this.ensuredProSymbol, t.ensuredProSymbol), i(this.watchedInterval, t.watchedInterval), i(this.watchedIntraday, t.watchedIntraday), i(this.watchedSeconds, t.watchedSeconds), i(this.watchedTicks, t.watchedTicks), i(this.watchedDataFrequencyResolution, t.watchedDataFrequencyResolution), i(this.watchedRange, t.watchedRange), i(this.watchedSupportedResolutions, t.watchedSupportedResolutions), i(this.watchedSupportedChartStyles, t.watchedSupportedChartStyles),
                        i(this.symbolNamesList, t.symbolNamesList), this.watchedSymbol.subscribe((e => {
                            this._boundChartWidget && this._boundChartWidget.hasModel() && this.mainSeries().symbolSameAsCurrent(e) || this.proSymbol.setValue(e)
                        }), {
                            callWithLast: !0
                        })
                }
                mute(e) {
                    this._muted = e
                }
                bindToChartWidgetCollection(e) {
                    this.unbindFromChartWidgetCollection(), this._chartWidgetCollection = e, this._activeChartWidget = e.activeChartWidget.spawn(), this._activeChartWidget.subscribe(this.updateBoundChartWidget), this._linkingGroupCharts = e.linkingGroupsCharts(this._groupIndex).spawn(), this._linkingGroupCharts.subscribe(this._updateAllGroupChartWidgets), this.updateBoundChartWidget(), this._updateAllGroupChartWidgets()
                }
                unbindFromChartWidgetCollection() {
                    this.unbindFromChartWidget(), this._chartWidgetCollection = null, this._activeChartWidget ? .destroy(), this._activeChartWidget = null, this._linkingGroupCharts ? .destroy(), this._linkingGroupCharts = null, this._destroySymbolIntervalPropertySubscriptions ? .()
                }
                bindToChartWidget(e) {
                    if (this.unbindFromChartWidget(), this._boundChartWidget = e, e.hasModel()) return void this._onChartModelCreated(e.model());
                    e.modelCreated().subscribe(this, this._onChartModelCreated, !0), this._chartWidgetBindingState = 1;
                    const t = e.mainSeriesProperties().childs();
                    this.watchedSymbol.setValue(t.symbol.value()), this.watchedInterval.setValue(t.interval.value()), this._boundChartWidget.linkingGroupIndex().subscribe(this.updateBoundChartWidget)
                }
                unbindFromChartWidget() {
                    const e = this._boundChartWidget;
                    if (null !== e) {
                        switch (this._chartWidgetBindingState) {
                            case 1:
                                e.modelCreated().unsubscribeAll(this);
                                break;
                            case 2:
                                this.watchedSymbol.unsubscribe(this._watchedSymbolListenerBound);
                                const t = this.mainSeries().dataEvents();
                                t.symbolResolved().unsubscribeAll(this), t.symbolError().unsubscribeAll(this), this.mainSeries().onIntervalChanged().unsubscribeAll(this), this.watchedInterval.unsubscribe(this._watchedIntervalListenerBound), delete this.watchedSymbol.writeLock
                        }
                        e.linkingGroupIndex().unsubscribe(this.updateBoundChartWidget), this._boundChartWidget = null, this._chartWidgetBindingState = 0
                    }
                }
                boundChartWidget() {
                    return this._boundChartWidget
                }
                mainSeries() {
                    if (!this._boundChartWidget) throw new Error("ChartWidget is undefined");
                    return this._boundChartWidget.model().mainSeries()
                }
                _watchedSymbolListener(e) {
                    this._needApplySymbol(e) && !this._muted && this._setGroupSymbol(e)
                }
                _updateSymbolByProperty(e, t) {
                    const s = this._symbolLock();
                    s && this._needApplySymbol(t) && !this._muted && this._setGroupSymbol(t), (s || e === this._boundChartWidget) && this.watchedSymbol.setValue(t)
                }
                _watchedIntervalListener(e) {
                    const t = r.Interval.normalize(e);
                    t && this._needApplyInterval(t) && !this._muted && this._setGroupInterval(t)
                }
                _updateIntervalByProperty(e, t) {
                    const s = this._intervalLock(),
                        i = r.Interval.normalize(t);
                    s && i && this._needApplyInterval(i) && !this._muted && this._setGroupInterval(i), (s || e === this._boundChartWidget) && this.watchedInterval.setValue(i ? ? t)
                }
                _updateSeriesSymbolInfo() {
                    this.seriesShortSymbol.setValue((0, n.ensureNotNull)(this._boundChartWidget).getSymbol(!0));
                    const e = this.mainSeries().symbolInfo();
                    if (e) {
                        const t = e.pro_name || !1;
                        this.proSymbol.setValue(t || this.watchedSymbol.value()), this.ensuredProSymbol.setValue(this.proSymbol.value()), e.aliases && this.symbolNamesList.setValue(e.aliases);
                        let s = (0, p.allChartStyles)();
                        ((0, a.isCloseBasedSymbol)(e) || this.mainSeries().intervalObj().value().is1Tick()) && (s = s.filter((e => (0, a.isSingleValueBasedStyle)(e)))), this.watchedSupportedChartStyles.setValue(s), this.watchedIntraday.setValue(!!e.has_intraday), this.watchedSeconds.setValue(!!e.has_seconds), this.watchedTicks.setValue(!(0, a.isCloseBasedSymbol)(e) && !!e["is-tickbars-available"]), this.watchedRange.setValue(!(0, a.isCloseBasedSymbol)(e));
                        const i = e.data_frequency ? e.data_frequency : void 0;
                        this.watchedDataFrequencyResolution.setValue(i)
                    } else this.watchedIntraday.setValue(!1), this.watchedSeconds.setValue(!1), this.watchedTicks.setValue(!1), this.watchedRange.setValue(!1), this.mainSeries().isFailed() && this.ensuredProSymbol.setValue(this.proSymbol.value())
                }
                _onChartModelCreated(e) {
                    if (!this._boundChartWidget) throw new Error("ChartWidget is undefined");
                    this._chartWidgetBindingState = 2, this.watchedSymbol.setValue(this._boundChartWidget.symbolWV().value()), this.watchedSymbol.subscribe(this._watchedSymbolListenerBound);
                    const t = e.mainSeries().dataEvents();
                    t.symbolResolved().subscribe(this, this._updateSeriesSymbolInfo), t.symbolError().subscribe(this, this._updateSeriesSymbolInfo), e.mainSeries().onIntervalChanged().subscribe(this, this._updateSeriesSymbolInfo), this._updateSeriesSymbolInfo(), this.watchedInterval.setValue(this._boundChartWidget.resolutionWV().value()), this.watchedInterval.subscribe(this._watchedIntervalListenerBound), this._boundChartWidget.readOnly() && (this.watchedSymbol.writeLock = !0)
                }
                _chartToBind() {
                    const e = this._chartWidgetCollection;
                    return null === e ? null : e.activeChartWidget.value().linkingGroupIndex().value() === this._groupIndex ? e.activeChartWidget.value() : null !== this._boundChartWidget && this._boundChartWidget.linkingGroupIndex().value() === this._groupIndex ? this._boundChartWidget : e.getAll().find((e => e.linkingGroupIndex().value() === this._groupIndex)) ? ? null
                }
                _symbolLock() {
                    return !!this._chartWidgetCollection ? .lock.symbol.value()
                }
                _intervalLock() {
                    return !!this._chartWidgetCollection ? .lock.interval.value()
                }
                _chartsForLock(e) {
                    return (0 === e ? this._symbolLock() : this._intervalLock()) ? (0, n.ensureNotNull)(this._linkingGroupCharts).value() : this._boundChartWidget ? [this._boundChartWidget] : []
                }
                _setGroupSymbol(e) {
                    this.mute(!0), this._setGroupSymbolCancellationToken.cancelled = !0;
                    const t = this._setGroupSymbolCancellationToken = {
                        cancelled: !1
                    };
                    (0, n.ensureNotNull)(this._chartWidgetCollection).setSymbol(e, this._groupIndex, (0, n.ensureNotNull)(this._boundChartWidget)).finally((() => {
                        if (this._boundChartWidget && !t.cancelled) {
                            const t = this._boundChartWidget.model().mainSeries();
                            t.symbolSameAsCurrent(e) || (this.watchedSymbol.setValue(t.symbol()), this.proSymbol.setValue(t.proSymbol()))
                        }
                    })), this.mute(!1)
                }
                _needApplySymbol(e) {
                    const t = this._chartsForLock(0),
                        s = t.find((t => t.hasModel() && t.model().mainSeries().symbolInfo() && t.model().mainSeries().symbolSameAsResolved(e)));
                    if (s) {
                        const e = s.model().mainSeries();
                        if (t.every((t => e.symbolSameAsResolved(t.symbolWV().value())))) return !1
                    }
                    return t.some((t => t.symbolWV().value() !== e))
                }
                _setGroupInterval(e) {
                    this.mute(!0), (0, n.ensureNotNull)(this._chartWidgetCollection).setResolution(e, this._groupIndex).finally((() => {
                        if (this._boundChartWidget) {
                            const t = this._boundChartWidget.resolutionWV().value();
                            r.Interval.isEqual(t, e) || this.watchedInterval.setValue(t)
                        }
                    })), this.mute(!1)
                }
                _needApplyInterval(e) {
                    return this._chartsForLock(1).some((t => !r.Interval.isEqual(t.resolutionWV().value(), e)))
                }
            }
            const b = new class {
                constructor() {
                    this._watchedSymbol = new o.WatchedValue, this._seriesShortSymbol = new o.WatchedValue, this._proSymbol = new o.WatchedValue, this._ensuredProSymbol = new o.WatchedValue, this._watchedInterval = new o.WatchedValue, this._watchedIntraday = new o.WatchedValue, this._watchedSeconds = new o.WatchedValue, this._watchedTicks = new o.WatchedValue, this._watchedDataFrequencyResolution = new o.WatchedValue, this._watchedRange = new o.WatchedValue, this._watchedSupportedResolutions = new o.WatchedValue, this._watchedSupportedChartStyles = new o.WatchedValue([]), this._symbolNamesList = new o.WatchedValue, this._chartWidgetCollection = null, this._onSymbolLinkBound = this._onSymbolLink.bind(this), this._searchCharts = null, this._searchChartsLoadDebounced = null, this._selfEmit = !1, this._preventFeedBySymbol = !1, this._feedBySymbolDebounceCounter = 0, this._linkingGroups = new Map, this._activeLinkingGroup = new o.WatchedValue, this._activeLinkingGroupIndex = null, this._updateLinkingGroups = () => {
                        (0, n.ensureNotNull)(this._chartWidgetCollection).allLinkingGroups().value().forEach((e => this._linkingGroup(e))), this._linkingGroups.forEach((e => e.updateBoundChartWidget()))
                    }, this._activeLinkingGroup.setValue(this._linkingGroup(null));
                    const e = (e, t) => {
                        e.subscribe((e => t().setValue(e)), {
                            callWithLast: !0
                        })
                    };
                    e(this._watchedSymbol, (() => this._activeLinkingGroup.value().watchedSymbol)), e(this._seriesShortSymbol, (() => this._activeLinkingGroup.value().seriesShortSymbol)), e(this._proSymbol, (() => this._activeLinkingGroup.value().proSymbol)), e(this._ensuredProSymbol, (() => this._activeLinkingGroup.value().ensuredProSymbol)), e(this._watchedInterval, (() => this._activeLinkingGroup.value().watchedInterval)), e(this._watchedIntraday, (() => this._activeLinkingGroup.value().watchedIntraday)), e(this._watchedSeconds, (() => this._activeLinkingGroup.value().watchedSeconds)), e(this._watchedTicks, (() => this._activeLinkingGroup.value().watchedTicks)), e(this._watchedDataFrequencyResolution, (() => this._activeLinkingGroup.value().watchedDataFrequencyResolution)), e(this._watchedRange, (() => this._activeLinkingGroup.value().watchedRange)), e(this._watchedSupportedResolutions, (() => this._activeLinkingGroup.value().watchedSupportedResolutions)), e(this._watchedSupportedChartStyles, (() => this._activeLinkingGroup.value().watchedSupportedChartStyles)), e(this._symbolNamesList, (() => this._activeLinkingGroup.value().symbolNamesList));
                    const t = e => {
                        this._watchedSymbol.setValue(e.watchedSymbol.value()), this._seriesShortSymbol.setValue(e.seriesShortSymbol.value()), this._proSymbol.setValue(e.proSymbol.value()),
                            this._ensuredProSymbol.setValue(e.ensuredProSymbol.value()), this._watchedInterval.setValue(e.watchedInterval.value()), this._watchedIntraday.setValue(e.watchedIntraday.value()), this._watchedSeconds.setValue(e.watchedSeconds.value()), this._watchedTicks.setValue(e.watchedTicks.value()), this._watchedDataFrequencyResolution.setValue(e.watchedDataFrequencyResolution.value()), this._watchedRange.setValue(e.watchedRange.value()), this._watchedSupportedResolutions.setValue(e.watchedSupportedResolutions.value()), this._watchedSupportedChartStyles.setValue(e.watchedSupportedChartStyles.value()), this._symbolNamesList.setValue(e.symbolNamesList.value())
                    };
                    this._activeLinkingGroup.subscribe(t), t(this._activeLinkingGroup.value()), (0, m.setMuteLinkingGroup)(((e, t) => {
                        this._linkingGroup(e).mute(t)
                    }))
                }
                get symbol() {
                    return this._watchedSymbol
                }
                get proSymbol() {
                    return this._proSymbol.readonly()
                }
                get ensuredProSymbol() {
                    return this._ensuredProSymbol.readonly()
                }
                get symbolNamesList() {
                    return this._symbolNamesList.readonly()
                }
                get seriesShortSymbol() {
                    return this._seriesShortSymbol.readonly()
                }
                get interval() {
                    return this._watchedInterval
                }
                get intraday() {
                    return this._watchedIntraday.readonly()
                }
                get seconds() {
                    return this._watchedSeconds.readonly()
                }
                get ticks() {
                    return this._watchedTicks.readonly()
                }
                get range() {
                    return this._watchedRange.readonly()
                }
                get supportedResolutions() {
                    return this._watchedSupportedResolutions.readonly()
                }
                get supportedChartStyles() {
                    return this._watchedSupportedChartStyles.readonly()
                }
                get preventFeedBySymbol() {
                    return this._preventFeedBySymbol
                }
                get dataFrequencyResolution() {
                    return this._watchedDataFrequencyResolution.readonly()
                }
                activeLinkingGroup() {
                    return this._activeLinkingGroup.readonly()
                }
                getChartWidget() {
                    return this.activeLinkingGroup().value().boundChartWidget()
                }
                bindToChartWidgetCollection(e) {
                    this._chartWidgetCollection ? .onAboutToBeDestroyed.unsubscribeAll(this), this._unbindFromChartWidgetCollection(), this._chartWidgetCollection = e, this._chartWidgetCollection.onAboutToBeDestroyed.subscribe(this, this._unbindFromChartWidgetCollection), this._chartWidgetCollection.allLinkingGroups().subscribe(this._updateLinkingGroups), this._updateLinkingGroups(), this._activeLinkingGroupIndex = e.activeLinkingGroup().spawn(), this._activeLinkingGroupIndex.subscribe((e => {
                        this._activeLinkingGroup.setValue(this._linkingGroup(e))
                    }), {
                        callWithLast: !0
                    }), this._linkingGroups.forEach((t => t.bindToChartWidgetCollection(e)))
                }
                bindToSearchCharts(e) {
                    this.unbindFromSearchCharts(), this._searchCharts = e, e.onSearchBySymbol.subscribe(this, this._onSearchBySymbol), e.loadingSymbol.subscribe((e => {
                        !1 === e && (this._feedBySymbolDebounceCounter = 0)
                    })), this._watchedSymbol.subscribe(this._onSymbolLinkBound)
                }
                unbindFromSearchCharts() {
                    this._searchCharts && (this._searchCharts.onSearchBySymbol.unsubscribe(this, this._onSearchBySymbol), this._watchedSymbol.unsubscribe(this._onSymbolLinkBound), this._searchCharts = null)
                }
                setPreventFeedBySymbol(e) {
                    this._preventFeedBySymbol = e
                }
                setSymbolAndLogInitiator(e, t, s, i = !1) {
                    var n, o, r, a;
                    (this.symbol.value() !== e || s) && (S.logInfo(`Change linking symbol to ${e}, initiator: ${t}`),
                        this.symbol.setValue(e, s), i || null === this._chartWidgetCollection || (n = this.activeLinkingGroup().value().mainSeries(), o = this._chartWidgetCollection.layout.value(), r = this._chartWidgetCollection.metaInfo.uid.value() || "", a = t, window.user.do_not_track || n.symbolResolvingActive().subscribe((e => {
                            if (e) return;
                            const t = n.symbolInfo();
                            t && (0, _.getTracker)().then((e => {
                                null !== e && e.trackChartSymbols({
                                    symbolName: t.pro_name,
                                    symbolType: t.type,
                                    layoutType: o,
                                    chartId: r,
                                    openSource: a,
                                    platform: (0, u.getPlatform)(),
                                    isExpert: window.user.declared_status === d.UserStatus.Pro
                                })
                            }))
                        }), {
                            once: !0
                        })))
                }
                _onSearchBySymbol(e) {
                    if (!e.resolved_symbol) throw new Error("no resolved_symbol");
                    this._selfEmit = !0, this._watchedSymbol.setValue(e.resolved_symbol), this._selfEmit = !1
                }
                _onSymbolLink(e) {
                    if (!this._selfEmit) {
                        if (!this._searchCharts) {
                            const e = "No search charts defined";
                            throw S.logError(e), new Error(e)
                        }
                        this._preventFeedBySymbol || this._loadSearchCharts(e)
                    }
                }
                _loadSearchCharts(e) {
                    if (!this._searchCharts) {
                        const e = "No search charts defined";
                        throw S.logError(e), new Error(e)
                    }
                    if (this._searchChartsLoadDebounced) return void(this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced(e)));
                    const t = e => this._searchCharts ? (!0 === this._searchCharts.loadingSymbol.value() ? this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced = (0, i.default)(t, 2e3), this._searchChartsLoadDebounced(e)) : this._searchChartsLoadDebounced = null, this._searchCharts.feedBySymbol.call(this._searchCharts, e)) : () => {};
                    !0 === this._searchCharts.loadingSymbol.value() ? this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced = (0, i.default)(t, 2e3), this._searchChartsLoadDebounced(e)) : this._searchCharts.feedBySymbol(e)
                }
                _linkingGroup(e) {
                    let t = this._linkingGroups.get(e);
                    if (void 0 === t) {
                        const s = {
                            watchedSymbol: this._watchedSymbol,
                            seriesShortSymbol: this._seriesShortSymbol,
                            proSymbol: this._proSymbol,
                            ensuredProSymbol: this._ensuredProSymbol,
                            watchedInterval: this._watchedInterval,
                            watchedIntraday: this._watchedIntraday,
                            watchedSeconds: this._watchedSeconds,
                            watchedTicks: this._watchedTicks,
                            watchedDataFrequencyResolution: this._watchedDataFrequencyResolution,
                            watchedRange: this._watchedRange,
                            watchedSupportedResolutions: this._watchedSupportedResolutions,
                            watchedSupportedChartStyles: this._watchedSupportedChartStyles,
                            symbolNamesList: this._symbolNamesList
                        };
                        t = new g(e, s, (() => this._activeLinkingGroup.value())), this._linkingGroups.set(e, t), this._chartWidgetCollection && t.bindToChartWidgetCollection(this._chartWidgetCollection)
                    }
                    return t
                }
                _unbindFromChartWidgetCollection() {
                    null !== this._chartWidgetCollection && (this._activeLinkingGroupIndex ? .destroy(), this._activeLinkingGroupIndex = null, this._linkingGroups.forEach((e => e.unbindFromChartWidgetCollection())), this._chartWidgetCollection.allLinkingGroups().unsubscribe(this._updateLinkingGroups), this._chartWidgetCollection = null)
                }
            }; {
                const e = (0, c.getFreshInitData)().symbolInfo,
                    t = e ? e.pro_symbol : l.getValue("editchart.model.symbol", window.DEFAULT_SYMBOL);
                b.setSymbolAndLogInitiator(t, "initial data", !1, !0)
            }
            window.TradingViewApi || (window.TradingViewApi = {
                linking: b
            })
        },
        912445: (e, t, s) => {
            "use strict";
            let i;

            function n(e, t) {
                i ? .(e, t)
            }

            function o(e) {
                i = e
            }
            s.d(t, {
                muteLinkingGroup: () => n,
                setMuteLinkingGroup: () => o
            })
        },
        180349: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                pushStreamMultiplexer: () => A
            });
            var i = s(226722),
                n = s(345848),
                o = s(49437),
                r = s(556466),
                a = s(175203),
                h = s(735566),
                l = s(650151),
                c = s(680039),
                u = s(171789);
            const d = (0, h.getLogger)("PersistentWebsocketTransport");
            class _ extends u.PersistentTransport {
                constructor(e, t) {
                    super(e, d, t)
                }
                sendMessage(e) {
                    this._connectionStatus.value() === r.ConnectionStatus.Open ? this._socket ? this._socket.send(e) : d.logError("Something went wrong - code 0x3") : d.logWarn("Attempt to send message but connection is not opened")
                }
                _createNativeTransport(e) {
                    const t = new WebSocket(e);
                    return t.binaryType = "arraybuffer", t.addEventListener("error", this._socketErrorHandler), t.addEventListener("close", this._socketCloseHandler), t.addEventListener("open", this._socketOpenHandler), t.addEventListener("message", this._socketMessageHandler), t
                }
                _disconnectTransport() {
                    if (null === this._socket) return;
                    this._socket.removeEventListener("error", this._socketErrorHandler), this._socket.removeEventListener("close", this._socketCloseHandler), this._socket.removeEventListener("open", this._socketOpenHandler), this._socket.removeEventListener("message", this._socketMessageHandler), this._removeOnOfflineListener();
                    const e = this._socket;
                    this._socket = null, this._connectionStatus.setValue(r.ConnectionStatus.Closed), e.readyState !== WebSocket.CLOSED && e.close()
                }
            }
            class p {
                constructor(e) {
                    this._queue = [], this._isWorking = !1, this._onResolve = () => {
                        this._queue.length > 0 && this._createPromise(this._queue[0])
                    }, this._logger = e
                }
                enqueue(e) {
                    this._logger.logNormal(`Adding channel in stack. Queue size: ${this._queue.length}`), this._isWorking || this._createPromise(e), this._queue.push(e)
                }
                _createPromise(e) {
                    this._isWorking = !0, this._wrap(e).then(this._onResolve)
                }
                _wrap(e) {
                    return new Promise((t => {
                        e().catch((e => this._logger.logNormal(`Error when trying handling channel: ${e.message}`))).finally((() => {
                            this._isWorking = !1, this._queue.shift(), t()
                        }))
                    }))
                }
            }
            const m = "PushStream",
                S = (0, h.getLogger)(m);
            var g;
            ! function(e) {
                e[e.EventSource = 0] = "EventSource", e[e.WebSocket = 1] = "WebSocket"
            }(g || (g = {}));
            class b {
                constructor(e, t) {
                    this._channels = [], this._queue = new p(S), this._transport = t.transportType === g.EventSource ? new c.PersistentEventSourceTransport(this._onPushStreamMessage.bind(this)) : new _(this._onPushStreamMessage.bind(this), this._onPushStreamClose.bind(this)), this._settings = t, this._messageHandler = e
                }
                addChannel(e) {
                    this._queue.enqueue((() => this._addChannel(e)))
                }
                removeChannel(e) {
                    this._queue.enqueue((() => this._removeChannel(e)))
                }
                getChannels() {
                    return this._channels
                }
                hasChannel(e) {
                    return -1 !== this._channels.indexOf(e)
                }
                connectionStatus() {
                    return this._transport.connectionStatus()
                }
                reconnectEvent() {
                    return this._transport.successReconnectReachedEvent()
                }
                connect() {
                    (0, l.assert)(0 !== this._channels.length, "There is no channels"), this._transport.connect()
                }
                disconnect() {
                    this._transport.disconnect()
                }
                getLogs(e) {
                    return (0, h.getRawLogHistory)(e, m)
                }
                async _addChannel(e) {
                    (0, l.assert)(!this.hasChannel(e), `Channel with name ${e} has already been subscribed`), S.logNormal(`Adding channel ${e}`), this._channels.push(e);
                    const {
                        maxSize: t
                    } = this._settings;
                    return void 0 !== t && this._channels.length > t && (this._channels = this._channels.slice(this._channels.length - t)), this._transport.setUrl(this._generateUrl())
                }
                async _removeChannel(e) {
                    const t = this._channels.indexOf(e);
                    return (0, l.assert)(-1 !== t, `There is no channel with name ${e}`), S.logNormal(`Removing channel ${e}`), this._channels.splice(t, 1), this._transport.setUrl(this._generateUrl())
                }
                _onPushStreamMessage(e) {
                    if ("string" != typeof e) throw new Error("Wrong message type, expected string");
                    const t = JSON.parse(e),
                        s = t.id,
                        i = t.channel; - 2 === s ? S.logWarn("Received unexpected message: about removed the channel") : s > 0 && (S.logDebug(`Received message: id="${s}" channel="${i}"`), this._messageHandler(t.text, s, i))
                }
                _onPushStreamClose(e) {
                    1005 === e.code && a.telemetry.sendChartReport("websocket_code_1005")
                }
                _generateUrl() {
                    const e = this._channels.join("/");
                    return S.logNormal(`Generate pushstream url - ${e}`), `${this._settings.url}/${this._settings.urlPath}/${e}`
                }
            }
            s(659863);
            class y {
                constructor() {
                    this._handlers = {}, this._specialHandlers = {}
                }
                on(e, t) {
                    const s = this._isSpecialChannel(e) ? this._specialHandlers : this._handlers;
                    s[e] || (s[e] = []), s[e].push(t)
                }
                off(e, t) {
                    const s = this._isSpecialChannel(e) ? this._specialHandlers : this._handlers;
                    if (!(e in s)) return;
                    if (void 0 === t) return void delete s[e];
                    const i = s[e].indexOf(t);
                    i >= 0 && s[e].splice(i, 1)
                }
                emit(e, t, s, i) {
                    this._handlers[s] && this._handlers[s].forEach((n => {
                        n(e, t, s, i)
                    }));
                    for (const n of Object.keys(this._specialHandlers)) {
                        const o = "^" + n.replace(/\*/g, ".*?") + "$";
                        new RegExp(o).test(s) && this._specialHandlers[n].forEach((n => {
                            n(e, t, s, i)
                        }))
                    }
                }
                _isSpecialChannel(e) {
                    return /\*/.test(e)
                }
            }
            var v = s(125226),
                f = s(623213),
                C = s(314802),
                w = s(547465),
                k = s(925049),
                E = s(23482);

            function P() {
                return !E.isIOS && !E.isIPad && void 0 !== navigator.locks
            }
            class T {
                constructor() {
                    this._id = (0, f.guid)(), this._state = {
                        [this._id]: {}
                    }, this._xEventPrefix = "multiplexer-state-", this._xEventCreateTab = this._xEventPrefix + "create-new-tab", this._xEventShareState = this._xEventPrefix + "share-state", this._lockName = "tab_destruction", this._stateChangeDelegate = new w.Delegate, this._createdLocks = {}, this._lockEnabled = P(), this._lockPromise = (0, k.createDeferredPromise)(), this._lockCreated = (0, k.createDeferredPromise)(), this._onTabCreateCb = null, this._onTabCreate = e => {
                        this._onTabCreateCb && this._onTabCreateCb();
                        const t = JSON.parse(e);
                        this._state[t] = {}, this._shareState(), this._requestTabRemoveLock(t)
                    }, this._shareState = async () => {
                        await this._lockCreated.promise;
                        const e = JSON.stringify([this._id, this._state[this._id]]);
                        i.TVXWindowEvents.emit(this._xEventShareState, e)
                    }, this._requestTabRemoveLock = e => {
                        !this._createdLocks[e] && this._lockEnabled && (this._createdLocks[e] = 1, navigator.locks.request(`${this._lockName}_${e}`, (async () => {
                            const t = this._state[e] || {};
                            this._compareTabState(e, {}, t, "add"), this._compareTabState(e, t, {}, "remove"), delete this._state[e],
                                delete this._createdLocks[e]
                        })))
                    }, this._onShareStateFromOther = e => {
                        const [t, s] = JSON.parse(e), i = this._state[t] || {};
                        this._compareTabState(t, s, i, "add"), this._compareTabState(t, i, s, "remove"), this._state[t] = s, this._requestTabRemoveLock(t)
                    }, this._removeChannel = (e, t) => {
                        delete this._state[this._id][e][t], this._isListenByAnotherTab(e, t) || this._stateChangeDelegate.fire("remove", e, t);
                        0 === Object.keys(this._state[this._id][e]).length && delete this._state[this._id][e]
                    }, i.TVXWindowEvents.on(this._xEventCreateTab, this._onTabCreate), i.TVXWindowEvents.on(this._xEventShareState, this._onShareStateFromOther), this._lockEnabled ? navigator.locks.request(`${this._lockName}_${this._id}`, (async () => (i.TVXWindowEvents.emit(this._xEventCreateTab, JSON.stringify(this._id)), window.addEventListener("beforeunload", (() => this._lockPromise.resolve())), this._lockCreated.resolve(), this._lockPromise.promise))) : this._lockCreated.resolve()
                }
                addChannel(e, t) {
                    this._isNotEmpty(e, t) ? this._state[this._id][e][t]++ : (this._state[this._id][e] || (this._state[this._id][e] = {}), this._state[this._id][e][t] = 1), this._isListenByAnotherTab(e, t) || this._stateChangeDelegate.fire("add", e, t), this._shareState()
                }
                removeChannel(e, t) {
                    this._isExist(e, t) && (this._state[this._id][e][t]--, this._isNotEmpty(e, t) || this._removeChannel(e, t), this._shareState())
                }
                collectPushStreamChannels(e) {
                    const t = new Set;
                    return Object.keys(this._state).forEach((s => {
                        const i = this._state[s][e];
                        this._state[s][e] && Object.keys(i).forEach((e => t.add(e)))
                    })), Array.from(t)
                }
                onStateChange(e) {
                    this._stateChangeDelegate.subscribe(null, e)
                }
                offStateChange(e) {
                    this._stateChangeDelegate.unsubscribe(null, e)
                }
                onTabCreate(e) {
                    this._onTabCreateCb = e
                }
                _isExist(e, t, s = this._id) {
                    return void 0 !== this._state[s] && void 0 !== this._state[s][e] && void 0 !== this._state[s][e][t]
                }
                _isNotEmpty(e, t, s = this._id) {
                    return this._isExist(e, t, s) && this._state[s][e][t] > 0
                }
                _compareTabState(e, t, s, i) {
                    Object.keys(t).forEach((n => {
                        Object.keys(t[n]).forEach((t => {
                            this._isListenByAnotherTab(n, t, e) || s[n] && s[n][t] || this._stateChangeDelegate.fire(i, n, t)
                        }))
                    }))
                }
                _isListenByAnotherTab(e, t, s = this._id) {
                    return Object.keys(this._state).some((i => i !== s && this._isNotEmpty(e, t, i)))
                }
            }
            const L = (0, h.getLogger)(m),
                R = {
                    url: window.PUSHSTREAM_URL,
                    urlPath: "message-pipe-ws",
                    transportType: g.WebSocket
                },
                W = {
                    url: window.PUSHSTREAM_URL.replace("wss://", "https://"),
                    urlPath: "message-pipe-es",
                    transportType: g.EventSource
                };
            class I {
                constructor() {
                    var e;
                    this.guid = (0, f.guid)(), this._pushStreamPublic = null, this._pushStreamPrivate = null, this._statusHandlers = [], this._reconnectHandlers = [], this._userPrivateChannel = null, this._channelMultiplexer = new y, this._xEventPrefix = "multiplexer-bc-", this._storagePrefix = "pushStreamMultiplexerState.", this._userChannelPrefix = "private_", this._statusPublic = r.ConnectionStatus.Closed, this._statusPrivate = r.ConnectionStatus.Closed, this._xEventSend = this._xEventPrefix + "send", this._xEventConnectionStatus = this._xEventPrefix + "connectionStatus", this._xEventReconnectCommand = this._xEventPrefix + "reconnectCommand", this._xEventReconnectSuccess = this._xEventPrefix + "reconnectSuccess",
                        this._xEventRequestLogs = this._xEventPrefix + "requestLogs", this._xEventShareLogs = this._xEventPrefix + "shareLogs", this._state = new T, this._shareLogsKey = this._storagePrefix + "shareLogs", this._lockName = "pushstream", this._lockPromise = (0, k.createDeferredPromise)(), this._dispatchReconnectSuccessCommandFromOther = e => {
                            if (this.ownPushStream()) return;
                            const [t] = this._decodeParams(e);
                            this._callReconnectHandlers(t)
                        }, this._dispatchMessage = (e, t, s) => {
                            this._dispatchMessageToOthers(e, t, s), this._dispatchMessageToSelf(e, t, s, !1)
                        }, this._dispatchMessageFromOther = e => {
                            if (this.ownPushStream()) return;
                            const [t, s, i] = this._decodeParams(e);
                            this._dispatchMessageToSelf(t, s, i, !0)
                        }, this._dispatchStatusChangeFromOther = e => {
                            const t = this._decodeConnectionStatus(e),
                                s = t[0],
                                i = t[1];
                            this.ownPushStream() || this._dispatchStatusChangeToSelf(s, i)
                        }, this._dispatchReconnectCommandFromOther = () => {
                            this.ownPushStream() && this.forceConnect()
                        }, this._onRequestLogs = () => {
                            if (this.ownPushStream()) {
                                const e = this._getOwnLogs();
                                let t = "";
                                try {
                                    t = JSON.stringify(e)
                                } catch (e) {
                                    L.logError("Failed to stringify own pushstream logs")
                                }
                                o.TVLocalStorage.setItem(this._shareLogsKey, t), i.TVXWindowEvents.emit(this._xEventShareLogs, t)
                            }
                        }, this._onStateChange = (e, t, s) => {
                            const i = "private" === t ? this._pushStreamPrivate : this._pushStreamPublic;
                            "add" === e ? i ? .addChannel(s) : i ? .removeChannel(s)
                        }, this._onNewTabCreate = () => {
                            this._dispatchStatusChangeToOthers(this._statusPublic, this._statusPrivate)
                        }, P() ? navigator.locks.request(this._lockName, (async () => (this._state.onStateChange(this._onStateChange), this._state.onTabCreate(this._onNewTabCreate), this._instantiatePushStream(), window.addEventListener("beforeunload", (() => this._lockPromise.resolve())), this._lockPromise.promise))) : (this._state.onStateChange(this._onStateChange), this._instantiatePushStream()), i.TVXWindowEvents.on(this._xEventSend, this._dispatchMessageFromOther), i.TVXWindowEvents.on(this._xEventConnectionStatus, this._dispatchStatusChangeFromOther), i.TVXWindowEvents.on(this._xEventReconnectCommand, this._dispatchReconnectCommandFromOther), i.TVXWindowEvents.on(this._xEventReconnectSuccess, this._dispatchReconnectSuccessCommandFromOther), i.TVXWindowEvents.on(this._xEventRequestLogs, this._onRequestLogs), e = () => {
                            window.loginStateChange && window.loginStateChange.subscribe(this, this._changeLoginState)
                        }, "loading" !== document.readyState ? e() : document.addEventListener("DOMContentLoaded", e)
                }
                on(e, t) {
                    this._channelMultiplexer.on(e, t)
                }
                off(e, t) {
                    this._channelMultiplexer.off(e, t)
                }
                onStatus(e) {
                    this._statusHandlers.push({
                        handler: e,
                        isPrivate: !1
                    }), setTimeout((() => e(this._statusPublic)), 0)
                }
                onPrivateStatus(e) {
                    this._statusHandlers.push({
                        handler: e,
                        isPrivate: !0
                    }), setTimeout((() => e(this._statusPrivate)), 0)
                }
                onReconnect(e, t = !1) {
                    this._reconnectHandlers.push({
                        handler: e,
                        isPrivate: t
                    })
                }
                offReconnect(e) {
                    this._reconnectHandlers = this._reconnectHandlers.filter((t => t.handler !== e))
                }
                offStatus(e) {
                    this._statusHandlers = this._statusHandlers.filter((t => t.handler !== e))
                }
                forceConnect() {
                    L.logNormal(`Creating pushstream connection after force connect. Main tab: ${this.ownPushStream()}`),
                        this.ownPushStream() ? (this._pushStreamPublic ? .disconnect(), this._pushStreamPrivate ? .disconnect(), this._instantiatePushStream()) : i.TVXWindowEvents.emit(this._xEventReconnectCommand)
                }
                disconnect() {
                    this.ownPushStream() && this._destructPushStream()
                }
                getLogs(e) {
                    return new Promise((t => {
                        const s = setTimeout((() => {
                                const e = o.TVLocalStorage.getItem(this._shareLogsKey);
                                t(null !== e ? JSON.parse(e) : [])
                            }), 1e3),
                            n = e => {
                                let o;
                                i.TVXWindowEvents.off(this._xEventShareLogs, n), i.TVXWindowEvents.emit(this._xEventShareLogs, ""), clearTimeout(s);
                                try {
                                    o = JSON.parse(e)
                                } catch (e) {
                                    o = [], L.logError("Failed to parse logs received from master tab")
                                }
                                t(o)
                            };
                        this.ownPushStream() ? t(this._getOwnLogs(e)) : (i.TVXWindowEvents.on(this._xEventShareLogs, n), i.TVXWindowEvents.emit(this._xEventRequestLogs))
                    }))
                }
                ownPushStream() {
                    return !!this._pushStreamPublic || !!this._pushStreamPrivate
                }
                pushStream() {
                    if (!this.ownPushStream()) throw new Error("Not own PushStream");
                    return this._pushStreamPublic
                }
                isConnected() {
                    return this._statusPublic > 0
                }
                status() {
                    return this._statusPublic ? ? r.ConnectionStatus.Closed
                }
                statusPrivate() {
                    return this._statusPrivate ? ? r.ConnectionStatus.Closed
                }
                userChannel() {
                    if (!this._userPrivateChannel) throw new Error("No user channel");
                    return this._userChannel(this._userPrivateChannel)
                }
                addChannel(e) {
                    this._state.addChannel(e.startsWith(this._userChannelPrefix) ? "private" : "public", e)
                }
                removeChannel(e) {
                    this._state.removeChannel(e.startsWith(this._userChannelPrefix) ? "private" : "public", e)
                }
                static getInstance() {
                    return null === this._instance && (this._instance = new I), this._instance
                }
                _userChannel(e) {
                    return this._userChannelPrefix + e
                }
                _codeParams(e) {
                    const t = [...e];
                    return t.push((new Date).getTime()), JSON.stringify(t)
                }
                _decodeParams(e) {
                    const t = JSON.parse(e);
                    return t.pop(), t
                }
                _instantiatePushStream() {
                    this._pushStreamPublic && ((0, n.trackEvent)("PushstreamDoublePublic", window.user && window.user.username || "Guest", navigator.userAgent), this._pushStreamPublic.disconnect());
                    const e = this._getPushStreamSettings();
                    this._pushStreamPublic = new b(this._dispatchMessage, e), this._pushStreamPublic.connectionStatus().subscribe((e => {
                        this._dispatchStatusChange(e, this._statusPrivate)
                    })), this._pushStreamPublic.reconnectEvent().subscribe(null, (() => {
                        this._dispatchReconnectSuccessCommand()
                    })), this._pushStreamPrivate && ((0, n.trackEvent)("PushstreamDoublePrivate", window.user && window.user.username || "Guest", navigator.userAgent), this._pushStreamPrivate.disconnect()), this._pushStreamPrivate = new b(this._dispatchMessage, { ...e,
                        maxSize: 1
                    }), this._pushStreamPrivate.connectionStatus().subscribe((e => {
                        this._dispatchStatusChange(this._statusPublic, e)
                    })), this._pushStreamPrivate.reconnectEvent().subscribe(null, (() => {
                        this._dispatchReconnectSuccessCommand(!0)
                    })), this.on("pushstream_set_user_channel", (e => {
                        this._setUserChannel(e)
                    })), this._connectChannels()
                }
                _destructPushStream() {
                    const e = this._pushStreamPublic;
                    this._pushStreamPublic = null, e ? .disconnect();
                    const t = this._pushStreamPrivate;
                    this._pushStreamPrivate = null, t ? .disconnect(), this._dispatchStatusChangeFromOther(this._codeParams([r.ConnectionStatus.Closed, r.ConnectionStatus.Closed]))
                }
                _connectChannels() {
                    this._pushStreamPublic ? .addChannel("public");
                    const e = this._state.collectPushStreamChannels("public");
                    void 0 !== e && e.length > 0 && e.map((e => this._pushStreamPublic ? .addChannel(e))), "is_authenticated" in window ? this._connectUserChannelInitial(!0) : window.loginStateChange && window.loginStateChange.subscribe(this, this._connectUserChannelInitial), this._isPublicPushstreamEnabled() && this._pushStreamPublic ? .connect()
                }
                _getPushStreamSettings() {
                    return (0, C.isOnMobileAppPage)("any") ? (0, v.isFeatureEnabled)("enable_eventsource_pushstream_mobile") ? W : R : (0, v.isFeatureEnabled)("enable_eventsource_pushstream_transport") ? W : R
                }
                _isPublicPushstreamEnabled() {
                    return (0, C.isOnMobileAppPage)("any") || !(0, v.isFeatureEnabled)("disable_pushstream_connections_for_anonymous_users") || window.is_authenticated || window.TradingView ? .onChartPage
                }
                _connectUserChannelInitial(e) {
                    e && (window.is_authenticated ? (this._userPrivateChannel = window.user.private_channel ? ? null, this._pushStreamPrivate ? .addChannel(this.userChannel()), this._pushStreamPrivate ? .connect()) : this._userPrivateChannel = null)
                }
                _changeLoginState(e) {
                    e || (this._isPublicPushstreamEnabled() && this._pushStreamPublic ? .connect(), window.is_authenticated ? (this._userPrivateChannel = window.user.private_channel ? ? null, this.ownPushStream() && (this._pushStreamPrivate ? .addChannel(this.userChannel()), this._pushStreamPrivate ? .connect())) : (this.ownPushStream() && (this._pushStreamPrivate ? .removeChannel(this.userChannel()), this._pushStreamPrivate ? .disconnect()), this._userPrivateChannel = null))
                }
                _setUserChannel(e) {
                    L.logNormal("Set user channel " + e), e !== this._userPrivateChannel && (this.ownPushStream() && this._userPrivateChannel && this._pushStreamPrivate ? .removeChannel(this.userChannel()), this._userPrivateChannel = e, this.ownPushStream() && this._userPrivateChannel && this._pushStreamPrivate ? .addChannel(this.userChannel()))
                }
                _dispatchStatusChange(e, t) {
                    this._dispatchStatusChangeToOthers(e, t), this._dispatchStatusChangeToSelf(e, t)
                }
                _dispatchStatusChangeToSelf(e, t) {
                    e !== this._statusPublic && (this._statusPublic = e, this._callStatusHandlers(e, !1)), t !== this._statusPrivate && (this._statusPrivate = t, this._callStatusHandlers(t, !0))
                }
                _callStatusHandlers(e, t) {
                    L.logNormal("Connection status change: " + e + ", private " + t + ", is main tab " + this.ownPushStream()), a.telemetry.sendReport("site", "pushstream_status_change"), this._statusHandlers.forEach((s => {
                        s.isPrivate === t && s.handler(e)
                    }))
                }
                _callReconnectHandlers(e) {
                    L.logNormal("Reconnection has been made"), this._reconnectHandlers.forEach((t => {
                        t.isPrivate === e && t.handler()
                    }))
                }
                _dispatchReconnectSuccessCommand(e = !1) {
                    if (this.ownPushStream()) {
                        this._callReconnectHandlers(e);
                        const t = this._codeParams([e]);
                        i.TVXWindowEvents.emit(this._xEventReconnectSuccess, t)
                    }
                }
                _decodeConnectionStatus(e) {
                    const t = parseInt(e, 10);
                    return isNaN(t) ? this._decodeParams(e) : [t, t]
                }
                _dispatchStatusChangeToOthers(e, t) {
                    if (this.ownPushStream()) {
                        const s = this._codeParams([e, t]);
                        i.TVXWindowEvents.emit(this._xEventConnectionStatus, s)
                    }
                }
                _dispatchMessageToSelf(e, t, s, i) {
                    const n = e.channel,
                        o = e.content;
                    this._emit(o, t, n, i)
                }
                _dispatchMessageToOthers(e, t, s) {
                    const n = [e, t, s];
                    i.TVXWindowEvents.emit(this._xEventSend, this._codeParams(n))
                }
                _emit(e, t, s, i) {
                    this._channelMultiplexer.emit(e, t, s, i)
                }
                _getOwnLogs(e) {
                    if (this.ownPushStream()) {
                        const t = (0, h.getRawLogHistory)(e, m),
                            s = this.pushStream() ? .getLogs();
                        return [].concat(t, s ? ? [])
                    }
                    return []
                }
            }
            I._instance = null;
            const A = I.getInstance()
        },
        687341: (e, t, s) => {
            "use strict";
            s.d(t, {
                createReactRoot: () => u
            });
            var i = s(50959),
                n = s(632227),
                o = s(904237),
                r = s(883522),
                a = s(314802),
                h = s(969680);
            const l = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function c(e) {
                const [t] = (0, i.useState)({
                    isOnMobileAppPage: e => (0, a.isOnMobileAppPage)(l[e]),
                    isRtl: (0, h.isRtl)(),
                    locale: window.locale
                });
                return i.createElement(r.AppContext.Provider, {
                    value: t
                }, e.children)
            }

            function u(e, t, s = "legacy") {
                const r = i.createElement(c, null, e);
                if ("modern" === s) {
                    const e = (0, o.createRoot)(t);
                    return e.render(r), {
                        render(t) {
                            e.render(i.createElement(c, null, t))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return n.render(r, t), {
                    render(e) {
                        n.render(i.createElement(c, null, e), t)
                    },
                    unmount() {
                        n.unmountComponentAtNode(t)
                    }
                }
            }
        },
        564894: (e, t, s) => {
            "use strict";
            s.d(t, {
                hasService: () => h,
                registerService: () => r,
                service: () => l,
                unregisterService: () => a,
                waitServiceRegistered: () => c
            });
            var i = s(925049);
            const n = {},
                o = new Map;

            function r(e, t) {
                if (h(e)) throw new Error("Service already registered");
                n[e.id] = t;
                const s = o.get(e.id);
                void 0 !== s && (o.delete(e.id), s.resolve(t))
            }

            function a(e) {
                if (!h(e)) throw new Error("Service not found");
                n[e.id] = void 0
            }

            function h(e) {
                return void 0 !== n[e.id]
            }

            function l(e) {
                const t = n[e.id];
                if (void 0 === t) throw new Error("ServiceLocator: Service " + e.id + " not found");
                return t
            }

            function c(e) {
                if (h(e)) return Promise.resolve(l(e));
                let t = o.get(e.id);
                return void 0 === t && (t = (0, i.createDeferredPromise)(), o.set(e.id, t)), t.promise
            }
        },
        72368: (e, t, s) => {
            "use strict";
            s.d(t, {
                canShowNewSymbolSearch: () => h,
                getCurrentLocaleInfoCountry: () => l,
                isMobile: () => r,
                isPlatformMobile: () => a
            });
            var i = s(314802),
                n = s(931924),
                o = s(638456);

            function r() {
                const e = window.matchMedia("(min-width: 602px) and (min-height: 445px)").matches;
                return o.CheckMobile.any() && !e
            }

            function a() {
                return !(0, i.isOnMobileAppPage)("any") && r()
            }

            function h() {
                return !n.enabled("widget") && !(0, i.isOnMobileAppPage)("any")
            }

            function l() {
                return window.initData ? .currentLocaleInfo ? .flag.toUpperCase()
            }
        },
        831350: (e, t, s) => {
            "use strict";
            s.d(t, {
                showSymbolSearchItemsDialog: () => l
            });
            var i = s(50959),
                n = s(670797),
                o = s(322654),
                r = s(678708),
                a = s(995489),
                h = s(687341);

            function l(e) {
                const {
                    symbolTypeFilter: t,
                    initialMode: s = "symbolSearch",
                    autofocus: l = !0,
                    defaultValue: c,
                    showSpreadActions: u,
                    selectSearchOnInit: d,
                    onSearchComplete: _,
                    dialogTitle: p,
                    placeholder: m,
                    fullscreen: S,
                    initialScreen: g,
                    wrapper: b,
                    dialog: y,
                    contentItem: v,
                    onClose: f,
                    onOpen: C,
                    footer: w,
                    symbolTypes: k,
                    searchInput: E,
                    emptyState: P,
                    hideMarkedListFlag: T,
                    dialogWidth: L = "auto",
                    manager: R,
                    shouldReturnFocus: W,
                    onSymbolFiltersParamsChange: I,
                    onEmptyResults: A,
                    customSearchSymbols: x,
                    enableOptionsChain: O,
                    disableRecents: N,
                    overrideQueryParams: V,
                    hiddenFilterIds: M,
                    showRecents: D,
                    selectedSymbolSettingsKey: F,
                    filterValuesSettingsKey: B
                } = e
                ;
                if (o.dialogsOpenerManager.isOpened("SymbolSearch") || o.dialogsOpenerManager.isOpened("ChangeIntervalDialog") || (0, r.isSignModalOpen)()) return;
                const G = document.createElement("div"),
                    H = i.createElement(n.SlotContext.Provider, {
                        value: R ? ? null
                    }, i.createElement(a.SymbolSearchItemsDialog, {
                        symbolTypeFilter: t,
                        onClose: q,
                        initialMode: s,
                        defaultValue: c,
                        showSpreadActions: u,
                        hideMarkedListFlag: T,
                        selectSearchOnInit: d,
                        onSearchComplete: _,
                        dialogTitle: p,
                        placeholder: m,
                        fullscreen: S,
                        initialScreen: g,
                        wrapper: b,
                        dialog: y,
                        contentItem: v,
                        footer: w,
                        symbolTypes: k,
                        searchInput: E,
                        emptyState: P,
                        autofocus: l,
                        dialogWidth: L,
                        shouldReturnFocus: W,
                        onSymbolFiltersParamsChange: I,
                        onEmptyResults: A,
                        customSearchSymbols: x,
                        enableOptionsChain: O,
                        disableRecents: N,
                        overrideQueryParams: V,
                        hiddenFilterIds: M,
                        showRecents: D,
                        selectedSymbolSettingsKey: F,
                        filterValuesSettingsKey: B
                    })),
                    U = (0, h.createReactRoot)(H, G);

                function q() {
                    U.unmount(), o.dialogsOpenerManager.setAsClosed("SymbolSearch"), f && f()
                }
                return o.dialogsOpenerManager.setAsOpened("SymbolSearch"), C && C(), {
                    close: q
                }
            }
        },
        83871: (e, t, s) => {
            "use strict";
            s.d(t, {
                SYMBOL_LIST_SERVICE: () => i
            });
            const i = {
                id: "SymbolListService"
            }
        },
        543469: (e, t, s) => {
            "use strict";

            function i(e) {
                return {
                    type: "custom",
                    id: e.id,
                    name: e.name,
                    description: e.description,
                    symbols: e.symbols,
                    shared: e.shared,
                    persistedState: e.persistedState
                }
            }

            function n(e) {
                return "custom" === e.type
            }

            function o(e) {
                return "custom" === e.type
            }
            s.d(t, {
                isCustomList: () => o,
                isCustomListResponse: () => n,
                makeCustomListFromRecord: () => i
            })
        },
        494966: (e, t, s) => {
            "use strict";
            s.d(t, {
                safeShortName: () => n
            });
            var i = s(212363);

            function n(e) {
                try {
                    return (0, i.shortName)(e)
                } catch (t) {
                    return e
                }
            }
        },
        324997: (e, t, s) => {
            "use strict";
            s.d(t, {
                useResizeObserver: () => i.useResizeObserver
            });
            var i = s(444530)
        },
        803155: (e, t, s) => {
            e.exports = [{
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(398361)),
                value: "",
                search_type: "undefined"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(965331)),
                value: "stocks",
                search_type: "stocks"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(589740)),
                value: "funds",
                search_type: "funds"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(141504)),
                value: "futures",
                search_type: "futures"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(570135)),
                value: "forex",
                search_type: "forex"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(869328)),
                value: "cfd",
                search_type: "cfd"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(125354)),
                value: "bitcoin,crypto",
                search_type: "crypto"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(875313)),
                value: "index",
                search_type: "index"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(207586)),
                value: "bond",
                search_type: "bond"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(2380)),
                value: "economic",
                search_type: "economic"
            }, {
                name: s.i18next(null, {
                    context: "symbols_type"
                }, s(703374)),
                value: "options",
                search_type: "options"
            }]
        },
        68777: (e, t, s) => {
            "use strict";
            s.d(t, {
                accumulate: () => a,
                combine: () => r,
                combineWithFilteredUpdate: () => o
            });
            var i = s(820028);

            function n(e, t, ...s) {
                let n = null;
                const o = (...t) => e(...t.map((e => e.value())), n ? .value()),
                    r = n = new i.WatchedValue(o(...s)),
                    a = () => {
                        const e = s.map(((e, t) => e.value()));
                        t(...e) && r.setValue(o(...s))
                    },
                    h = s.map((e => e.spawn()));
                for (const e of h) e.subscribe(a);
                return r.readonly().spawn((() => {
                    h.forEach((e => e.destroy())), s.forEach((e => e.release()))
                }))
            }

            function o(e, t, ...s) {
                return n(e, t, ...s)
            }

            function r(e, ...t) {
                return n(e, (() => !0), ...t)
            }

            function a(e, t, ...s) {
                let n = null;
                const o = r(((...e) => (e.splice(-1), e)), ...s),
                    a = t.spawn(),
                    h = (t, ...s) => {
                        const i = t.map((e => e.value()));
                        return e(i, ...s, n ? .value())
                    },
                    l = n = new i.WatchedValue(h(a.value(), ...o.value()));
                let c = [];
                const u = () => {
                        l.setValue(h(c, ...o.value()))
                    },
                    d = e => {
                        c.forEach((e => e.destroy())), c = e.map((e => e.spawn())), c.forEach((e => e.subscribe(u))), u()
                    };
                d(a.value()), a.subscribe(d), o.subscribe(u);
                return l.readonly().spawn((() => {
                    c.forEach((e => e.destroy())), a.destroy(), o.destroy(), t.release()
                }))
            }
        },
        862150: (e, t, s) => {
            "use strict";

            function i(e) {
                const t = Object.create(e);
                return t.release = () => {}, t.ownership = () => t, t
            }

            function n(e) {
                const t = e;
                return t.release = () => t.destroy(), t.ownership = () => t, t
            }
            s.d(t, {
                ownership: () => n,
                weakReference: () => i
            })
        },
        291066: (e, t, s) => {
            "use strict";
            s.d(t, {
                isCFDSymbol: () => i,
                isStockSymbol: () => n
            });

            function i(e, t) {
                return !!t ? .includes("cfd") && ["commodity", "futures", "index", "stock", "fund"].includes(e)
            }

            function n(e, t) {
                return "stock" === e && void 0 !== t && !t.includes("cfd") && !t.includes("ndf")
            }
        },
        172073: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                Action: () => a,
                Loader: () => l,
                Separator: () => h
            });
            var i = s(650151),
                n = s(470316),
                o = s(623213),
                r = s(581393);
            class a {
                constructor(e) {
                    this.type = "action", this._destroyed = !1, this._loadOptionsPromise = null, this._customAction = null;
                    const {
                        actionId: t,
                        options: s,
                        optionsLoader: n,
                        customActionOptions: h,
                        customActionOptionsLoader: l,
                        id: c = o.guid(),
                        onStartListening: u
                    } = e;
                    (0, i.assert)(void 0 !== t, "actionId must be defined"), this.id = c, this._onUpdate = new r.ActionDelegate(u), this._options = {
                        actionId: t,
                        ...s
                    }, this.update(s), this._loadOptionsGetter = n ? ? null, this._loadOptionsGetter && (this._options.loading = !0), h && (this._customAction = new a({
                        actionId: t,
                        options: h,
                        optionsLoader: l,
                        id: c
                    }))
                }
                custom() {
                    return this._customAction
                }
                execute() {
                    this._options.checkable && this.update({
                        checked: !this._options.checked
                    }), this._options.onExecute && this._options.onExecute(this)
                }
                getLabel() {
                    return this._options.label || ""
                }
                getSubItems() {
                    return this._options.subItems || []
                }
                isDisabled() {
                    return !0 === this._options.disabled
                }
                isActive() {
                    return !0 === this._options.active
                }
                isCheckable() {
                    return !0 === this._options.checkable
                }
                isChecked() {
                    return !0 === this._options.checked
                }
                isLoading() {
                    return !0 === this._options.loading
                }
                loadOptions() {
                    return this._loadOptionsPromise ? this._loadOptionsPromise : this._loadOptionsGetter ? (this._loadOptionsPromise = this._loadOptionsGetter().then((e => this.update({ ...e,
                        loading: !1
                    }))), this._loadOptionsPromise) : null
                }
                getSize() {
                    return this._options.size ? ? "normal"
                }
                getPayload() {
                    return this._options.payload
                }
                update(e) {
                    this._destroyed || (this._unbindShortcut(), e.hotkeyHash && (this._options.shortcutHint = (0, n.humanReadableHash)(e.hotkeyHash)), this._options = Object.assign(this._options, e), this._bindShortcut(), this._onUpdate.fire(this))
                }
                onUpdate() {
                    return this._onUpdate
                }
                getState() {
                    return this.loadOptions(), {
                        actionId: this._options.actionId,
                        label: this.getLabel(),
                        styledLabel: this._options.styledLabel,
                        disabled: this.isDisabled(),
                        active: this.isActive(),
                        subItems: this.getSubItems(),
                        checkable: this.isCheckable(),
                        checked: this.isChecked(),
                        loading: this.isLoading(),
                        size: this.getSize(),
                        doNotCloseOnClick: this._options.doNotCloseOnClick || !1,
                        shortcutHint: this._options.shortcutHint,
                        hint: this._options.hint,
                        icon: this._options.icon,
                        iconId: this._options.iconId,
                        iconChecked: this._options.iconChecked,
                        toolbox: this._options.toolbox,
                        showToolboxOnHover: this._options.showToolboxOnHover || !1,
                        statName: this._options.statName,
                        name: this._options.name,
                        invisibleHotkey: this._options.invisibleHotkey,
                        noInteractive: this._options.noInteractive,
                        jsxLabel: "jsxLabel" in this._options ? this._options.jsxLabel : void 0,
                        isRepeatAccepted: this._options.isRepeatAccepted
                    }
                }
                destroy() {
                    this._destroyed = !0, this._onUpdate.destroy(), this._unbindShortcut(), this._options.onDestroy ? .(), this._customAction ? .destroy()
                }
                options() {
                    return this._options
                }
                _bindShortcut() {
                    if (!this._options.hotkeyGroup || !this._options.hotkeyHash) return;
                    const e = "string" == typeof this._options.label ? this._options.label : this._options.name;
                    this._hotkeyAction = this._options.hotkeyGroup.add({
                        hotkey: this._options.hotkeyHash,
                        isRepeatAccepted: this._options.isRepeatAccepted,
                        desc: e,
                        handler: () => this.execute(),
                        isDisabled: () => this.isDisabled()
                    })
                }
                _unbindShortcut() {
                    this._hotkeyAction && (this._hotkeyAction.destroy(), delete this._hotkeyAction)
                }
            }
            class h {
                constructor(e) {
                    this.type = "separator", this.id = o.guid(), this._hint = e
                }
                getHint() {
                    return this._hint
                }
            }
            class l extends a {
                constructor(e) {
                    super({
                        actionId: e,
                        options: {}
                    })
                }
                isLoading() {
                    return !0
                }
                getSize() {
                    return "big"
                }
            }
        },
        412275: (e, t, s) => {
            "use strict";
            s.d(t, {
                KineticAnimation: () => r
            });
            var i = s(650151);

            function n(e, t) {
                return e.position - t.position
            }

            function o(e, t, s) {
                const i = (e.position - t.position) / (e.time - t.time);
                return Math.sign(i) * Math.min(Math.abs(i), s)
            }
            class r {
                constructor(e, t, s, i) {
                    this._position1 = null, this._position2 = null, this._position3 = null, this._position4 = null, this._animationStartPosition = null, this._durationMsecs = 0, this._speedPxPerMsec = 0, this._minSpeed = e, this._maxSpeed = t, this._dumpingCoeff = s, this._minMove = i
                }
                addPosition(e, t) {
                    if (null !== this._position1) {
                        if (this._position1.time === t) return void(this._position1.position = e);
                        if (Math.abs(this._position1.position - e) < this._minMove) return
                    }
                    this._position4 = this._position3, this._position3 = this._position2, this._position2 = this._position1, this._position1 = {
                        time: t,
                        position: e
                    }
                }
                start(e, t) {
                    if (null === this._position1 || null === this._position2) return;
                    if (t - this._position1.time > 50) return;
                    let s = 0;
                    const i = o(this._position1, this._position2, this._maxSpeed),
                        r = n(this._position1, this._position2),
                        a = [i],
                        h = [r];
                    if (s += r, null !== this._position3) {
                        const e = o(this._position2, this._position3, this._maxSpeed);
                        if (Math.sign(e) === Math.sign(i)) {
                            const t = n(this._position2, this._position3);
                            if (a.push(e), h.push(t), s += t, null !== this._position4) {
                                const e = o(this._position3, this._position4, this._maxSpeed);
                                if (Math.sign(e) === Math.sign(i)) {
                                    const t = n(this._position3, this._position4);
                                    a.push(e), h.push(t), s += t
                                }
                            }
                        }
                    }
                    let l = 0;
                    for (let e = 0; e < a.length; ++e) l += h[e] / s * a[e];
                    Math.abs(l) < this._minSpeed || (this._animationStartPosition = {
                        position: e,
                        time: t
                    }, this._speedPxPerMsec = l, this._durationMsecs = function(e, t) {
                        const s = Math.log(t);
                        return Math.log(1 * s / -e) / s
                    }(Math.abs(l), this._dumpingCoeff))
                }
                getStartPosition() {
                    return (0, i.ensureNotNull)(this._animationStartPosition).position
                }
                getPosition(e) {
                    const t = (0, i.ensureNotNull)(this._animationStartPosition),
                        s = e - t.time;
                    return t.position + this._speedPxPerMsec * (Math.pow(this._dumpingCoeff, s) - 1) / Math.log(this._dumpingCoeff)
                }
                finished(e) {
                    return null === this._animationStartPosition || this._progressDuration(e) === this._durationMsecs
                }
                _progressDuration(e) {
                    const t = e - (0, i.ensureNotNull)(this._animationStartPosition).time;
                    return Math.min(t, this._durationMsecs)
                }
            }
        },
        699576: (e, t, s) => {
            "use strict";
            s.d(t, {
                tradingService: () => o,
                waitTradingService: () => r
            });
            var i = s(564894);
            const n = {
                id: "TradingService"
            };

            function o() {
                return (0, i.hasService)(n) ? (0, i.service)(n) : null
            }

            function r() {
                return (0, i.waitServiceRegistered)(n)
            }
        },
        296538: (e, t, s) => {
            "use strict";
            s.d(t, {
                allChartStyles: () => o
            });
            var i = s(931924);
            const n = (0, s(638456).onWidget)();

            function o() {
                return function() {
                    const e = [0, 1, 9, 13, 2, 14, 15, 3, 16, 10];
                    return e.push(12), n || e.push(17), n || e.push(18), n || e.push(20), n || e.push(19), e
                }().concat(function() {
                    const e = [8];
                    return i.enabled("japanese_chart_styles") && (e.push(4, 7, 5, 6), e.push(11)), e
                }())
            }
        },
        477786: (e, t, s) => {
            "use strict";
            s.d(t, {
                Interval: () => c,
                ResolutionKind: () => o,
                SpecialResolutionKind: () => r,
                isHour: () => d
            });
            const i = /^(\d*)([TSHDWMR])$/,
                n = /^(\d+)$/;
            var o, r;
            ! function(e) {
                e.Ticks = "ticks", e.Seconds = "seconds", e.Minutes = "minutes", e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Range = "range", e.Invalid = "invalid"
            }(o || (o = {})),
            function(e) {
                e.Hours = "hours"
            }(r || (r = {}));
            const a = {};
            a[o.Ticks] = 1e3, a[o.Seconds] = 1e3, a[o.Minutes] = 60 * a[o.Seconds], a[o.Days] = 1440 * a[o.Minutes], a[o.Weeks] = 7 * a[o.Days];
            const h = {
                    T: o.Ticks,
                    S: o.Seconds,
                    D: o.Days,
                    W: o.Weeks,
                    M: o.Months,
                    R: o.Range
                },
                l = new Set([o.Ticks, o.Seconds, o.Minutes]);
            class c {
                constructor(e, t) {
                    this._kind = o.Invalid, this._multiplier = 0, e !== o.Invalid && t > 0 && (this._kind = e, this._multiplier = t)
                }
                kind() {
                    return this._kind
                }
                guiKind() {
                    return this.isMinuteHours() ? r.Hours : this._kind
                }
                multiplier() {
                    return this._multiplier
                }
                isValid() {
                    return this.kind() !== o.Invalid && this.multiplier() > 0
                }
                isDWM() {
                    return this.isValid() && !this.isRange() && !this.isIntraday() && !this.isTicks()
                }
                isIntraday() {
                    const e = l.has(this.kind());
                    return this.isValid() && e
                }
                isSeconds() {
                    return this.kind() === o.Seconds
                }
                isMinutes() {
                    return this.kind() === o.Minutes
                }
                isMinuteHours() {
                    return this.kind() === o.Minutes && d(this.multiplier())
                }
                isDays() {
                    return this.kind() === o.Days
                }
                isWeeks() {
                    return this.kind() === o.Weeks
                }
                isMonths() {
                    return this.kind() === o.Months
                }
                isRange() {
                    return this.kind() === o.Range
                }
                isTicks() {
                    return this.kind() === o.Ticks
                }
                is1Tick() {
                    return this.isTicks() && 1 === this.multiplier()
                }
                isTimeBased() {
                    return !this.isRange()
                }
                letter() {
                    return this.isValid() && this.kind() !== o.Minutes ? this.kind()[0].toUpperCase() : ""
                }
                value() {
                    return this.isValid() ? this.kind() === o.Minutes ? this.multiplier() + "" : this.multiplier() + this.letter() : ""
                }
                isEqualTo(e) {
                    if (!(e instanceof c)) throw new Error("Argument is not an Interval");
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
                    return e === t || c.parse(e).isEqualTo(c.parse(t))
                }
                static parseExt(e) {
                    e = (e + "").toUpperCase().split(",")[0];
                    let t = i.exec(e);
                    return null !== t ? "H" === t[2] ? {
                        interval: new c(o.Minutes, 60 * u(t[1])),
                        guiResolutionKind: r.Hours
                    } : {
                        interval: new c(h[t[2]], u(t[1])),
                        guiResolutionKind: h[t[2]]
                    } : (t = n.exec(e), null !== t ? {
                        interval: new c(o.Minutes, u(t[1])),
                        guiResolutionKind: o.Minutes
                    } : {
                        interval: new c(o.Invalid, 0),
                        guiResolutionKind: o.Invalid
                    })
                }
                static parse(e) {
                    return c.parseExt(e).interval
                }
                static kind(e) {
                    return c.parse(e).kind()
                }
                static isValid(e) {
                    return c.parse(e).isValid()
                }
                static isDWM(e) {
                    return c.parse(e).isDWM()
                }
                static isIntraday(e) {
                    return c.parse(e).isIntraday()
                }
                static isSeconds(e) {
                    return c.parse(e).isSeconds()
                }
                static isMinutes(e) {
                    return c.parse(e).isMinutes()
                }
                static isMinuteHours(e) {
                    return c.parse(e).isMinuteHours()
                }
                static isDays(e) {
                    return c.parse(e).isDays()
                }
                static isWeeks(e) {
                    return c.parse(e).isWeeks()
                }
                static isMonths(e) {
                    return c.parse(e).isMonths()
                }
                static isRange(e) {
                    return c.parse(e).isRange()
                }
                static isTicks(e) {
                    return c.parse(e).isTicks()
                }
                static isTimeBased(e) {
                    return c.parse(e).isTimeBased()
                }
                static normalize(e) {
                    const t = c.parse(e);
                    return t.isValid() ? t.value() : null
                }
            }

            function u(e) {
                return 0 === e.length ? 1 : parseInt(e, 10)
            }

            function d(e) {
                return e >= 60 && !(e % 60)
            }
        },
        781567: (e, t, s) => {
            "use strict";
            s.d(t, {
                createPrimitiveProperty: () => n
            });
            var i = s(905520);

            function n(e) {
                return new i.Property(e)
            }
        },
        421566: (e, t, s) => {
            "use strict";
            s.d(t, {
                PropertyBase: () => o
            });
            var i = s(650151),
                n = s(547465);
            class o {
                constructor() {
                    this._listeners = new n.Delegate, this._muteChildChanges = !1, this._owner = null, this._name = ""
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
            "use strict";
            s.d(t, {
                DataTypes: () => i,
                createPropertySchema: () => _,
                dataType: () => c,
                extractStateWithSchema: () => p,
                isArraySchema: () => d,
                validateSchema: () => u
            });
            var i, n = s(569708),
                o = s(283873),
                r = s(683350),
                a = s(456052),
                h = s(182433),
                l = s(936714);

            function c(e) {
                return (0, n.default)(e) ? i.NUMBER : (0, o.default)(e) ? i.STRING : (0, r.default)(e) ? i.BOOLEAN : (0, a.default)(e) ? i.ARRAY : null === e ? i.UNKNOWN : "object" == typeof e ? i.OBJECT : i.UNKNOWN
            }

            function u(e, t) {
                const s = c(e);
                switch (t.type) {
                    case i.ARRAY:
                        return s === i.ARRAY && e.every((e => u(e, t.subschema)));
                    case i.OBJECT:
                        {
                            if (s !== i.OBJECT) return !1;
                            const n = Object.entries(t.subschema);
                            for (const t of n)
                                if (!u(e[t[0]], t[1])) return !1;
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
                const n = c(e);
                switch (n) {
                    case i.NUMBER:
                    case i.STRING:
                    case i.BOOLEAN:
                        s = {
                            type: n,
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
                            const n = {};
                            for (const [s, i] of Object.entries(e)) n[s] = _(i, t);s = {
                                type: i.OBJECT,
                                saveFlags: t,
                                subschema: n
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
                    }(t) || !(0, h.default)(e)) return e;
                const n = Object.keys(e);
                for (const i of n) {
                    const n = t.subschema[i];
                    void 0 === t.saveFlags || n || (0, l.default)(e, i);
                    const o = n ? .saveFlags;
                    void 0 === o || o & s || (0, l.default)(e, i), n && p(e[i], n, s)
                }
                return e
            }! function(e) {
                e.STRING = "string", e.NUMBER = "number", e.BOOLEAN = "boolean", e.OBJECT = "object", e.ARRAY = "array", e.UNKNOWN = "unknown"
            }(i || (i = {}))
        },
        506649: (e, t, s) => {
            "use strict";
            s.d(t, {
                combineProperty: () => n
            });
            var i = s(781567);

            function n(e, ...t) {
                const s = () => e(...t.map((e => e.value()))),
                    n = (0, i.createPrimitiveProperty)(s()),
                    o = () => n.setValue(s()),
                    r = {};
                for (const e of t) e.subscribe(r, o);
                return n.destroy = () => {
                    t.forEach((e => e.unsubscribeAll(r))), t.forEach((e => e.release()))
                }, n
            }
        },
        288789: (e, t, s) => {
            "use strict";
            s.d(t, {
                combineProperty: () => r.combineProperty,
                createWVFromGetterAndSubscription: () => i.createWVFromGetterAndSubscription,
                createWVFromGetterAndSubscriptions: () => n.createWVFromGetterAndSubscriptions,
                createWVFromProperty: () => o.createWVFromProperty
            });
            var i = s(900210),
                n = s(582441),
                o = s(720727);
            s(781567);
            var r = s(506649)
        },
        900210: (e, t, s) => {
            "use strict";
            s.d(t, {
                createWVFromGetterAndSubscription: () => n
            });
            var i = s(820028);

            function n(e, t) {
                const s = new i.WatchedValue(e()),
                    n = {};
                t.subscribe(n, (() => {
                    s.setValue(e())
                }));
                return s.readonly().spawn((() => t.unsubscribeAll(n)))
            }
        },
        582441: (e, t, s) => {
            "use strict";
            s.d(t, {
                createWVFromGetterAndSubscriptions: () => n
            });
            var i = s(820028);

            function n(e, t) {
                const s = new i.WatchedValue(e()),
                    n = {};
                t.forEach((t => t.subscribe(n, (() => {
                    s.setValue(e())
                }))));
                return s.readonly().spawn((() => t.forEach((e => e.unsubscribeAll(n)))))
            }
        },
        720727: (e, t, s) => {
            "use strict";
            s.d(t, {
                createWVFromProperty: () => n
            });
            var i = s(900210);

            function n(e) {
                return (0, i.createWVFromGetterAndSubscription)((() => e.value()), e)
            }
        },
        905520: (e, t, s) => {
            "use strict";
            s.d(t, {
                Property: () => m,
                isPrimitiveType: () => p
            });
            var i = s(569708),
                n = s(283873),
                o = s(683350),
                r = s(688987),
                a = s(456052),
                h = s(650151),
                l = s(735566),
                c = s(862150),
                u = s(421566),
                d = s(690370);
            const _ = (0, l.getLogger)("Property");

            function p(e) {
                return null === e || (0, i.default)(e) && Number.isFinite(e) || (0, n.default)(e) || (0, o.default)(e)
            }
            class m extends u.PropertyBase {
                constructor(e, t) {
                    if (super(), this._childs = [], this._dependents = [], this._schema = t || (0, d.createPropertySchema)(e), void 0 !== e)
                        if ((0, d.validateSchema)(e, this._schema) || _.logWarn(`The state with a data type: ${(0,d.dataType)(e)} does not match a schema`), p(e)) this._value = e;
                        else {
                            let t = Object.entries(e);
                            (0, d.isArraySchema)(this._schema) && (t = t.filter((([e]) => !Number.isNaN(+e))));
                            for (const [e, s] of t) this.addProperty(e, s)
                        }
                }
                destroy() {
                    this.listeners().destroy();
                    for (const e of this._childs) this.child(e) ? .destroy ? .()
                }
                merge(e, t) {
                    let s = null,
                        i = 0;
                    if (t && (s = [], i = s.length), void 0 === e) return s;
                    if (p(e)) return this._value !== e && s ? .push(this), this._value = e, s;
                    if ((0, a.default)(e)) {
                        (0, d.isArraySchema)(this._schema) || _.logWarn("Property is not an array");
                        for (let i = 0; i < e.length; i++) {
                            const n = this.childs()[i];
                            if (n) {
                                const o = n.merge(e[i], t);
                                s ? .push(...o)
                            } else {
                                const t = this.addProperty(`${i}`, e[i]);
                                s ? .push(t)
                            }
                        }
                    } else {
                        let i = Object.entries(e);
                        (0, d.isArraySchema)(this._schema) && (i = i.filter((([e]) => !Number.isNaN(+e))));
                        for (const [e, n] of i) {
                            const i = this.childs()[e];
                            if (i) {
                                const e = i.merge(n, t);
                                s ? .push(...e)
                            } else {
                                const t = this.addProperty(e, n);
                                s ? .push(t)
                            }
                        }
                    }
                    return s && s.length > i && s.push(this), s
                }
                mergeAndFire(e) {
                    const t = (0, h.ensureNotNull)(this.merge(e, !0));
                    this._fireMergeAndFireChangedProps(t)
                }
                state(e, t) {
                    const s = (0, r.default)(this.value) ? this.value() : void 0;
                    if (void 0 !== s) return s;
                    const i = (0, d.isArraySchema)(this._schema) ? [] : {};
                    for (const s of this._childs) {
                        if (e && -1 !== e.indexOf(s)) continue;
                        if ((0, d.isArraySchema)(this._schema) && Number.isNaN(+s)) continue;
                        if (void 0 !== t && "subschema" in this._schema) {
                            const e = (0, d.isArraySchema)(this._schema) ? this._schema.subschema : this._schema.subschema[s];
                            if (void 0 !== this._schema.saveFlags && !e) continue;
                            if (void 0 !== e ? .saveFlags && !(e.saveFlags & t)) continue
                        }
                        const n = this.childs()[s];
                        let o;
                        if (e) {
                            const i = [];
                            for (const t of e) t.startsWith(s + ".") && i.push(t.substring(s.length + 1));
                            o = n ? .state(i, t)
                        } else o = n ? .state();
                        (void 0 !== o || n ? .storeStateIfUndefined()) && ((0, a.default)(i) ? i[+s] = o : i[s] = o)
                    }
                    return i
                }
                clone() {
                    return new m(this.state())
                }
                value() {
                    return this._value
                }
                childCount() {
                    return this._childs.length
                }
                childNames() {
                    return this._childs
                }
                childByPath(e) {
                    let t = this;
                    for (const s of e.split(".")) {
                        if (void 0 === t) break;
                        t = t.child(s)
                    }
                    return t
                }
                hasChild(e) {
                    return this._childs.includes(e)
                }
                setValue(e, t) {
                    (this._value !== e || t) && (this._value = e, this.fireChanged())
                }
                setValueSilently(e) {
                    this._value = e
                }
                addProperty(e, t) {
                    let s;
                    (0, d.isArraySchema)(this._schema) && Number.isNaN(+e) && _.logWarn("Property is an array"), this.removeProperty(e), this._schema.type === d.DataTypes.OBJECT ? s = this._schema.subschema[e] : this._schema.type === d.DataTypes.ARRAY && (s = this._schema.subschema);
                    const i = new m(t, s);
                    return this[e] = i, this._childs.push(e),
                        i.subscribe(this, ((e, t) => {
                            this._childChanged(e, t)
                        })), i.setOwner(this), i.setNameInOwner(e), i
                }
                removeProperty(e) {
                    const t = this.child(e);
                    t && (t.setNameInOwner(""), t.setOwner(null), t.unsubscribeAll(this), delete this[e], this._childs = this._childs.filter((t => t !== e)))
                }
                addChild(e, t) {
                    if ((0, d.isArraySchema)(this._schema) && Number.isNaN(+e)) throw new Error("Property is an array");
                    this[e] && this.removeProperty(e), this[e] = t, -1 === this._childs.indexOf(e) && this._childs.push(e), t.subscribe(this, ((e, t) => this._childChanged(e, t))), t.setOwner(this), t.setNameInOwner(e)
                }
                childs() {
                    return this
                }
                storeStateIfUndefined() {
                    return !0
                }
                ownership() {
                    return (0, c.ownership)(this)
                }
                weakReference() {
                    return (0, c.weakReference)(this)
                }
                addDependent(e) {
                    this._dependents.push(e)
                }
                removeDependent(e) {
                    const t = this._dependents.indexOf(e);
                    t >= 0 && this._dependents.splice(t, 1)
                }
                dependents() {
                    return this._dependents
                }
                _childChanged(e, t) {
                    this._muteChildChanges || this._listeners.fire(this, t)
                }
                _fireMergeAndFireChangedProps(e) {
                    this.muteChildChanges(!0);
                    for (const t of e) t.muteChildChanges(!0);
                    for (const t of e) t.muteChildChanges(!1), t.fireChanged();
                    this.muteChildChanges(!1)
                }
            }
        },
        218778: (e, t, s) => {
            "use strict";

            function i(e) {
                if (!e) return "";
                if (["NYSE ARCA & MKT", "AMEX"].includes(e)) return "NYSE Arca";
                if (["Cboe BZX"].includes(e)) return "Cboe One";
                if (["FTSEST"].includes(e)) return "FTSE ST";
                const t = /^(CME|COMEX|CBOT|NYMEX)_MINI$/.exec(e);
                return null !== t ? t[1] : e
            }
            s.d(t, {
                redefineExchangeName: () => i
            })
        },
        870855: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                SERIES_STATUS_TEXT: () => v,
                STATUS_CALCULATION_ERROR: () => S,
                STATUS_DELAYED: () => u,
                STATUS_DELAYED_STREAMING: () => d,
                STATUS_EOD: () => l,
                STATUS_ERROR: () => m,
                STATUS_INVALID_SYMBOL: () => a,
                STATUS_LOADING: () => o,
                STATUS_NO_BARS: () => _,
                STATUS_OFFLINE: () => i,
                STATUS_PULSE: () => c,
                STATUS_READY: () => r,
                STATUS_REPLAY: () => p,
                STATUS_RESOLVING: () => n,
                STATUS_SNAPSHOT: () => h,
                STATUS_UNSUPPORTED_RESOLUTION: () => g,
                STYLE_AREA: () => k,
                STYLE_BARS: () => f,
                STYLE_BASELINE: () => I,
                STYLE_CANDLES: () => C,
                STYLE_COLUMNS: () => O,
                STYLE_HEIKEN_ASHI: () => R,
                STYLE_HILO: () => x,
                STYLE_HLC_AREA: () => M,
                STYLE_HLC_BARS: () => D,
                STYLE_HOLLOW_CANDLES: () => W,
                STYLE_KAGI: () => P,
                STYLE_LINE: () => w,
                STYLE_LINE_WITH_MARKERS: () => N,
                STYLE_PB: () => L,
                STYLE_PNF: () => T,
                STYLE_RANGE: () => A,
                STYLE_RENKO: () => E,
                STYLE_SHORT_NAMES: () => F,
                STYLE_STEPLINE: () => V,
                SYMBOL_STRING_DATA: () => B,
                chartStylesWithAttachedStudies: () => G,
                seriesLoadingStatuses: () => y,
                seriesReadyStatuses: () => b
            });
            const i = 0,
                n = 1,
                o = 2,
                r = 3,
                a = 4,
                h = 5,
                l = 6,
                c = 7,
                u = 8,
                d = 9,
                _ = 10,
                p = 11,
                m = 12,
                S = 13,
                g = 14,
                b = new Set([3, 6, 7, 8, 9, 11]),
                y = new Set([1, 2]),
                v = {
                    [i]: "connecting",
                    [n]: "loading",
                    [o]: "loading",
                    [r]: "realtime",
                    [a]: "invalid",
                    [h]: "snapshot",
                    [l]: "endofday",
                    [c]: "endofday",
                    [u]: "delayed",
                    [d]: "delayed_streaming",
                    [_]: "forbidden",
                    [p]: "replay",
                    [m]: "error",
                    [S]: "calculation_error",
                    [g]: "unsupported_resolution"
                },
                f = 0,
                C = 1,
                w = 2,
                k = 3,
                E = 4,
                P = 5,
                T = 6,
                L = 7,
                R = 8,
                W = 9,
                I = 10,
                A = 11,
                x = 12,
                O = 13,
                N = 14,
                V = 15,
                M = 16,
                D = 21,
                F = {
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
                B = {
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
                G = [17, 18, 20]
        },
        388741: (e, t, s) => {
            "use strict";
            s.d(t, {
                actualSymbol: () => Se,
                chartStyleStudyId: () => U,
                createSeriesFormatter: () => K,
                displayedSymbolExchange: () => me,
                displayedSymbolName: () => pe,
                extractLineToolSymbolFromSymbolInfo: () => le,
                extractSymbolNameFromSymbolInfo: () => he,
                getChartStyleByResolution: () => H,
                getDefaultStyle: () => G,
                getLastUsedRawDataStyle: () => B,
                getLastUsedSingleValueBasedStyle: () => F,
                getLastUsedStyle: () => D,
                getSeriesDisplayErrorWV: () => Le,
                getSeriesPriceFormattingState: () => Y,
                getSourceForEconomySymbol: () => de,
                getSymbolDelaySeconds: () => Re,
                getSymbolExchange: () => Ee,
                getTranslatedChartStyleName: () => P,
                hasVolume: () => Ce,
                isCloseBasedSymbol: () => ye,
                isConvertedToOtherCurrency: () => Q,
                isConvertedToOtherUnit: () => se,
                isEconomicSymbol: () => we,
                isFutureContinuousSymbolWithBackajustment: () => Pe,
                isFuturesContractSymbol: () => Te,
                isMeasureUnitSymbol: () => ve,
                isPriceSourceStyle: () => $,
                isRangeBasedStyle: () => L,
                isRangeStyle: () => W,
                isRawDataStyle: () => N,
                isRegularSessionId: () => be,
                isSingleValueBasedStyle: () => O,
                isSpreadSymbolWithManyLegs: () => ke,
                isStyleSupportedForReplay: () => A,
                isTimeBasedStyle: () => I,
                isValidStyle: () => x,
                measureUnitId: () => fe,
                preparePriceAxisProperties: () => q,
                proSymbol: () => ge,
                setLastUsedRawDataStyle: () => M,
                setLastUsedStyle: () => V,
                styleChangeRequiresRestart: () => R,
                symbolBaseCurrency: () => J,
                symbolCurrency: () => z,
                symbolCurrencyConvertible: () => j,
                symbolHasEconomicEvents: () => ae,
                symbolHasElectronicSession: () => oe,
                symbolHasPreOrPostMarket: () => ne,
                symbolHasSeveralSessions: () => re,
                symbolOriginalCurrency: () => X,
                symbolOriginalUnit: () => te,
                symbolTitle: () => _e,
                symbolTitleSeparator: () => ue,
                symbolToSaveInState: () => ce,
                symbolUnit: () => ee,
                symbolUnitConvertibleGroupsIfExist: () => ie
            });
            var i = s(444372),
                n = s(62802),
                o = s(638456),
                r = s(519073),
                a = s(870855),
                h = s(477786),
                l = s(89831),
                c = s(931924),
                u = s(51196),
                d = s(722652),
                _ = s(291066),
                p = s(68777),
                m = s(288789),
                S = s(218778);
            const g = c.enabled("pay_attention_to_ticker_not_symbol"),
                b = c.enabled("uppercase_instrument_names"),
                y = c.enabled("charting_library_single_symbol_request"),
                v = c.enabled("use_ticker_on_symbol_info_update"),
                f = c.enabled("hide_object_tree_and_price_scale_exchange_label"),
                C = [4, 5, 6, 7, 8],
                w = [4, 5, 6, 7, 11],
                k = [0, 1, 9, 19, 2, 14, 15, 3, 16, 10, 8, 12, 13, 18, 17, 20],
                E = [2, 14, 15, 10, 3, 13, 18];

            function P(e) {
                return {
                    0: i.t(null, void 0, s(527377)),
                    1: i.t(null, void 0, s(745054)),
                    2: i.t(null, void 0, s(903554)),
                    14: i.t(null, void 0, s(409394)),
                    15: i.t(null, void 0, s(869217)),
                    3: i.t(null, void 0, s(534456)),
                    16: i.t(null, void 0, s(99906)),
                    9: i.t(null, void 0, s(913459)),
                    10: i.t(null, void 0, s(259213)),
                    12: i.t(null, void 0, s(498236)),
                    13: i.t(null, void 0, s(655761)),
                    4: i.t(null, void 0, s(188130)),
                    7: i.t(null, void 0, s(743588)),
                    5: i.t(null, void 0, s(383490)),
                    6: i.t(null, void 0, s(276519)),
                    11: i.t(null, void 0, s(855169)),
                    8: i.t(null, void 0, s(863876)),
                    17: i.t(null, void 0, s(292763)),
                    18: i.t(null, void 0, s(617809)),
                    19: i.t(null, void 0, s(193722)),
                    20: i.t(null, void 0, s(383298)),
                    21: i.t(null, void 0, s(800886))
                }[e]
            }

            function T(e) {
                return -1 !== C.indexOf(e)
            }

            function L(e) {
                return -1 !== w.indexOf(e)
            }

            function R(e, t) {
                return !W(e) && !W(t) && !(e === t || !T(e) && !T(t))
            }

            function W(e) {
                return 11 === e
            }

            function I(e) {
                return -1 !== k.indexOf(e)
            }

            function A(e) {
                return 8 !== e && 17 !== e && 18 !== e && 20 !== e && I(e)
            }

            function x(e) {
                return L(e) || I(e)
            }

            function O(e) {
                switch (e) {
                    case 3:
                    case 10:
                    case 2:
                    case 14:
                    case 15:
                    case 13:
                        return !0;
                    default:
                        return !1
                }
            }

            function N(e) {
                return !a.SYMBOL_STRING_DATA[e]
            }

            function V(e, t) {
                x(e) && (11 !== e && n.setValue("chart.lastUsedStyle", e), N(e) && M(e), ye(t) && O(e) && n.setValue("chart.lastUsedSingleValueBasedStyle", e))
            }

            function M(e) {
                n.setValue("chart.rawDataStyle", e)
            }

            function D() {
                const e = n.getInt("chart.lastUsedStyle");
                return void 0 === e ? 1 : e
            }

            function F() {
                const e = n.getInt("chart.lastUsedSingleValueBasedStyle");
                return void 0 === e ? 14 : e
            }

            function B() {
                return n.getInt("chart.rawDataStyle", 1)
            }

            function G(e) {
                return e ? 11 : 1
            }

            function H(e, t) {
                const s = W(t),
                    i = h.Interval.isRange(e);
                return !s && i ? G(!0) : s && !i ? G(!1) : t
            }

            function U(e, t) {
                const s = a.SYMBOL_STRING_DATA[e];
                return void 0 === s ? null : t ? `${s.type}-${s.basicStudyVersion}` : s.type
            }

            function q(e) {
                const t = e.priceAxisProperties,
                    s = t.lockScale.value(),
                    i = 6 === e.style.value();
                (i || s) && (t.log.setValue(!1), t.percentage.setValue(!1)), t.logDisabled.setValue(!(!i && !s)), t.percentageDisabled.setValue(!(!i && !s))
            }

            function $(e) {
                return E.includes(e)
            }

            function Y(e, t = "default", s = !1) {
                let i, n, o, r = 100,
                    a = 1;
                if ("default" === t) null != e && (({
                    pricescale: r,
                    minmov: a,
                    minmove2: n,
                    fractional: i
                } = e), o = e.variable_tick_size || void 0);
                else {
                    let e = t.split(",");
                    3 !== e.length && (e = ["100", "1", "false"]), r = parseInt(e[0]), a = parseInt(e[1]), i = "true" === e[2]
                }
                return s && (a = 1), {
                    priceScale: r,
                    minMove: a,
                    fractional: i,
                    minMove2: n,
                    variableMinTick: o,
                    ignoreMinMove: s
                }
            }

            function K(e, t, s = !1) {
                const {
                    priceScale: i,
                    minMove: n,
                    fractional: o,
                    minMove2: r,
                    variableMinTick: a
                } = Y(e, t, s);
                if (null != e) {
                    const h = e.format;
                    if ("default" === t && "volume" === h) return new u.VolumeFormatter({
                        precision: 2
                    });
                    if ("percent" === h) return new d.PercentageFormatter({
                        priceScale: i,
                        minMove: n,
                        fractional: o,
                        minMove2: r,
                        variableMinTick: a,
                        ignoreMinMove: s
                    })
                }
                return new l.PriceFormatter({
                    priceScale: i,
                    minMove: n,
                    fractional: o,
                    minMove2: r,
                    variableMinTick: a,
                    ignoreMinMove: s
                })
            }

            function j(e) {
                return null !== e && !(0, r.isSpread)(e.type)
            }

            function z(e, t, s) {
                if (null === e) return null;
                const i = !t || s ? e.currency_id : e.currency_code;
                return void 0 === i || "" === i || "pct" === i ? null : i
            }

            function X(e, t) {
                const s = t ? e.original_currency_code : e.original_currency_id;
                return "pct" === s ? null : s ? ? z(e, t)
            }

            function J(e) {
                return e.base_currency_id || null
            }

            function Q(e) {
                if (null === e || !j(e)) return !1;
                const t = X(e);
                return null !== t && t !== z(e)
            }

            function Z(e, t) {
                return t && null !== e && !(0, r.isSpread)(e.type)
            }

            function ee(e, t) {
                if (null === e || !t) return null;
                const s = e.unit_id;
                return void 0 === s || "" === s ? null : s
            }

            function te(e, t) {
                return t ? e.original_unit_id || ee(e, t) : null
            }

            function se(e, t) {
                return !(null === e || !Z(e, t)) && (void 0 !== e.original_unit_id && e.original_unit_id !== e.unit_id)
            }

            function ie(e, t) {
                return null !== e && Z(e, t) ? e.unit_conversion_types || null : []
            }

            function ne(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.some((e => "premarket" === e.id || "postmarket" === e.id))
            }

            function oe(e) {
                return null !== e && void 0 !== e.subsessions && (e.subsessions.some((e => "regular" === e.id)) && e.subsessions.some((e => "us_regular" === e.id)))
            }

            function re(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.filter((e => !e.private)).length > 1
            }

            function ae(e) {
                return null !== e && ((0, r.isForexSymbol)(e.type) || (0, _.isCFDSymbol)(e.type, e.typespecs) || (0, r.hasCryptoTypespec)(e.typespecs || []))
            }

            function he(e, t, s, i) {
                let n = e && (s && e.pro_name || e.full_name || e.name);
                return y && t ? n = t : (v || !i && g) && e && e.ticker && (n = e.ticker), b && n && (n = n.toUpperCase()), n
            }

            function le(e, t) {
                return he(e, null, !0, !0) || t
            }

            function ce(e, t) {
                return e ? e.ticker ? ? e.pro_name ? ? t : t
            }
            const ue = "·";

            function de(e, t) {
                return we(e) ? e.source2 ? .description ? ? null : null
            }

            function _e(e, t, s = "exchange") {
                const i = de(e) ? ? e[s];
                return t || f ? e.name : `${e.name} ${ue} ${i}`
            }

            function pe(e) {
                let t = e && (function(e) {
                    return (0, r.isFutures)(e.type) && e.front_contract || null
                }(e) || e.name) || "";
                return t.length > 40 && (t = t.substring(0, 37) + "..."), t.trim()
            }

            function me(e) {
                const t = e ? e.exchange : "";
                return b ? t.toUpperCase() : t
            }

            function Se(e, t) {
                return null !== e ? e.full_name : t
            }

            function ge(e, t) {
                return e ? .pro_name ? ? t
            }

            function be(e, t) {
                return ["stock", "fund", "index", "dr"].includes(t.type) && "regular" === e || (0, r.isFutures)(t.type) && "us_regular" === e
            }

            function ye(e) {
                return "c" === e ? .visible_plots_set
            }

            function ve(e) {
                return null !== e && ("unit" === e.measure && null !== fe(e))
            }

            function fe(e) {
                return e ? .value_unit_id ? ? null
            }

            function Ce(e) {
                return "ohlcv" === e.visible_plots_set
            }

            function we(e) {
                return null !== e && (0, r.isEconomicSymbol)(e.type)
            }

            function ke(e) {
                return function(e) {
                    return null !== e && (0, r.isSpread)(e.type)
                }(e) && (e ? .legs ? ? []).length > 1
            }

            function Ee(e) {
                const t = de(e);
                if (null !== t) return t;
                return (0, o.onWidget)() || (0, r.isForexSymbol)(e.type) ? e.exchange : (0, S.redefineExchangeName)(e.listed_exchange)
            }

            function Pe(e) {
                return null !== e && (0, r.isFutures)(e.type) && Boolean(e.has_backadjustment && e.typespecs ? .includes("continuous"))
            }

            function Te(e) {
                return null !== e && (0, r.isFutures)(e.type) && !Boolean(e.typespecs ? .includes("continuous"))
            }

            function Le(e) {
                return (0, p.combine)(((t, s) => {
                    switch (t) {
                        case 4:
                            {
                                const t = e.seriesErrorMessage();
                                return null !== t && ("resolution_not_entitled" === t || "custom_resolution" === t || "seconds_not_entitled" === t || "ticks_not_entitled" === t || t.startsWith("study_not_auth:")) ? null : {
                                    type: "invalid_symbol"
                                }
                            }
                        case 13:
                            {
                                const t = e.seriesErrorMessage();
                                return null === t ? null : {
                                    type: "calculations_error",
                                    errorMessage: t
                                }
                            }
                        case 14:
                            {
                                const t = e.unsupportedResolutionState().value();
                                return null === t ? null : {
                                    type: "unsupported_resolution",
                                    reason: t.reason
                                }
                            }
                        case 1:
                        case 2:
                            return null;
                        default:
                            if (s) return {
                                type: "no_data"
                            }
                    }
                    return null
                }), e.statusWV().weakReference(), (0,
                    m.createWVFromGetterAndSubscription)((() => !e.bars().size() && !e.isInReplay().value()), e.dataEvents().dataUpdated()).ownership())
            }

            function Re(e) {
                return Math.max(0, e ? .delay ? ? 0)
            }
        },
        680039: (e, t, s) => {
            "use strict";
            s.d(t, {
                PersistentEventSourceTransport: () => a
            });
            var i = s(735566),
                n = s(556466),
                o = s(171789);
            const r = (0, i.getLogger)("PersistentWebsocketTransport");
            class a extends o.PersistentTransport {
                constructor(e) {
                    super(e, r), this._specializedErrorHandlerBound = this._specializedErrorHandler.bind(this)
                }
                _createNativeTransport(e) {
                    const t = new EventSource(e, {
                        withCredentials: !0
                    });
                    return t.addEventListener("error", this._specializedErrorHandlerBound), t.addEventListener("open", this._socketOpenHandler), t.addEventListener("message", this._socketMessageHandler), t
                }
                _disconnectTransport() {
                    if (null === this._socket) return;
                    this._socket.removeEventListener("error", this._specializedErrorHandlerBound), this._socket.removeEventListener("open", this._socketOpenHandler), this._socket.removeEventListener("message", this._socketMessageHandler), this._removeOnOfflineListener();
                    const e = this._socket;
                    this._socket = null, this._connectionStatus.setValue(n.ConnectionStatus.Closed), e.readyState !== WebSocket.CLOSED && e.close()
                }
                _specializedErrorHandler(e) {
                    e.eventPhase === EventSource.CLOSED ? this._socketCloseHandler(e) : this._socketErrorHandler()
                }
            }
        },
        171789: (e, t, s) => {
            "use strict";
            s.d(t, {
                PersistentTransport: () => h
            });
            var i = s(556466),
                n = s(258986),
                o = s(820028),
                r = s(547465),
                a = s(904653);
            class h {
                constructor(e, t, s) {
                    this._url = "", this._socket = null, this._reconnectCount = 0, this._onlineCancellationToken = null, this._connectionStatus = new o.WatchedValue(i.ConnectionStatus.Closed), this._socketCloseHandler = this._onCloseCallback.bind(this), this._socketErrorHandler = this._onErrorCallback.bind(this), this._socketOpenHandler = this._onOpenCallback.bind(this), this._socketMessageHandler = this._onMessageCallback.bind(this), this._maxReconnectReachedEventDelegate = new r.Delegate, this._successReconnectReachedEventDelegate = new r.Delegate, this._shouldReconnect = !0, this._maxReconnectCount = null, this._reconnectTimeoutId = 0, this._connectAbortController = null, this._tryReconnect = () => {
                        if (this._disconnect(), this._shouldReconnect) {
                            const e = this._getReconnectTimeout();
                            this._logger.logNormal(`Sleeping some time before reconnect ${e}ms`), this._reconnectTimeoutId = setTimeout(this._tryReconnectImpl.bind(this), e)
                        } else this._logger.logNormal("Skip reconnecting because of shouldReconnect state")
                    }, this._onOfflineHandler = () => {
                        this._removeOnOfflineListener(), this._logger.logInfo("Network status changed to offline - trying to reconnect"), this._tryReconnect()
                    }, this._logger = t, this._messageHandler = e, this._closeHandler = s, window.addEventListener("unload", (() => {
                        t.logNormal("Unload event comes - disconnecting without reconnect after that..."), this._shouldReconnect = !1, this._disconnect()
                    }), !1)
                }
                setUrl(e) {
                    if (this._url === e) return Promise.resolve();
                    const t = this._connectionStatus.value() !== i.ConnectionStatus.Closed;
                    return t && this._disconnect(), this._url = e, t ? this.connect() : Promise.resolve()
                }
                url() {
                    return this._url
                }
                connect() {
                    return this._connectImpl()
                }
                setMaxReconnectCount(e) {
                    this._maxReconnectCount = e
                }
                connectionStatus() {
                    return this._connectionStatus.readonly()
                }
                disconnect() {
                    this._shouldReconnect = !1, this._disconnect()
                }
                maxReconnectReachedEvent() {
                    return this._maxReconnectReachedEventDelegate
                }
                successReconnectReachedEvent() {
                    return this._successReconnectReachedEventDelegate
                }
                async _prepareParamsForConnection(e) {}
                _disconnect() {
                    this._connectAbortController ? .abort(), this._connectAbortController = null, clearTimeout(this._reconnectTimeoutId), this._reconnectTimeoutId = 0, this._connectionStatus.value() !== i.ConnectionStatus.Closed ? this._socket ? (this._logger.logNormal(`Closing connection to: ${this._socket.url}, currentStatus: ${i.ConnectionStatus[this._connectionStatus.value()]}`), this._disconnectTransport()) : this._logger.logNormal("Disconnecting without socket - probably within preparing, it should be already scheduled for aborting") : this._logger.logNormal("Attempt to close connection but it is closed already")
                }
                _onErrorCallback() {
                    this._logger.logInfo("Connection is closed by error"), this._tryReconnect()
                }
                _onCloseCallback(e) {
                    this._logger.logInfo(`Connection is closed - code=${e.code} msg=${e.reason}`), this._closeHandler ? .(e), this._tryReconnect()
                }
                _tryReconnectImpl() {
                    return null !== this._maxReconnectCount && this._reconnectCount === this._maxReconnectCount ? (this._logger.logWarn("Maximum attempts to reconnect to websocket reached"), void this._maxReconnectReachedEventDelegate.fire()) : (this._reconnectCount += 1, this._logger.logInfo(`Reconnecting count: ${this._reconnectCount}`), navigator.onLine ? (this._logger.logInfo("Network status: online - trying to connect"), void this.connect()) : (this._logger.logInfo("Network status: offline - wait until online"), void(this._onlineCancellationToken = (0, n.callWhenOnline)((() => {
                        this._logger.logInfo("Network status changed to online - trying to connect"), this.connect()
                    })))))
                }
                _onOpenCallback() {
                    this._logger.logNormal("Connection opened"), this._reconnectCount > 0 && this._successReconnectReachedEventDelegate.fire(), this._reconnectCount = 0, this._connectionStatus.setValue(i.ConnectionStatus.Open)
                }
                _onMessageCallback(e) {
                    this._messageHandler(e.data)
                }
                _getReconnectTimeout() {
                    return this._reconnectCount < 5 ? 300 : 5e3
                }
                _setOnOfflineListener() {
                    window.addEventListener("offline", this._onOfflineHandler)
                }
                _removeOnOfflineListener() {
                    window.removeEventListener("offline", this._onOfflineHandler)
                }
                async _connectImpl() {
                    if (this._connectionStatus.value() !== i.ConnectionStatus.Closed) return void this._logger.logNormal("Attempt to open connection but it is not closed");
                    this._socket && (this._logger.logError("Something went wrong - code 0x2"), this.disconnect()), this._onlineCancellationToken && (this._onlineCancellationToken(), this._onlineCancellationToken = null), this._logger.logNormal(`Connecting to ${this._url}`), this._shouldReconnect = !0, this._connectAbortController = new AbortController;
                    const e = this._connectAbortController.signal;
                    try {
                        if (this._connectionStatus.setValue(i.ConnectionStatus.Connecting), await this._prepareParamsForConnection(e), e.aborted) throw (0, a.createAbortError)();
                        this._socket = this._createNativeTransport(this._url), this._setOnOfflineListener()
                    } catch (e) {
                        this._connectionStatus.setValue(i.ConnectionStatus.Closed), (0, a.skipAbortError)(e)
                    } finally {
                        this._connectAbortController = null
                    }
                }
            }
        },
        388130: (e, t, s) => {
            "use strict";
            s.d(t, {
                DAYS_UNTIL_BLOCK: () => o,
                UserStatus: () => i,
                getDaysUntilBlock: () => r,
                isUserLockedOut: () => a
            });
            var i, n = s(336669);
            ! function(e) {
                e.NonPro = "non_pro", e.Pro = "pro"
            }(i || (i = {}));
            const o = 7,
                r = (0, n.memoize)((() => {
                    const e = window.user.declared_status_timestamp;
                    if (!e) return null;
                    const t = ((new Date).getTime() - new Date(1e3 * e).getTime()) / 1e3 / 24 / 60 / 60;
                    return o - Math.floor(t)
                })),
                a = (0, n.memoize)((e => {
                    const t = e ? ? r();
                    return Boolean(null !== t && t <= 0)
                }))
        },
        17957: (e, t, s) => {
            "use strict";
            s.d(t, {
                getPlatform: () => o
            });
            var i = s(314802),
                n = s(638456);

            function o() {
                return (0, n.isDesktopApp)() ? "desktop" : (0, i.isOnMobileAppPage)("old") ? "ios" : (0, i.isOnMobileAppPage)("new") ? "android" : "web"
            }
        },
        258986: (e, t, s) => {
            "use strict";
            s.d(t, {
                callWhenOnline: () => n,
                waitForOnline: () => o
            });
            var i = s(904653);

            function n(e) {
                let t = e;
                const s = () => {
                    window.removeEventListener("online", s), t && t()
                };
                return window.addEventListener("online", s), () => {
                    t = null
                }
            }
            async function o(e = null) {
                return !0 === navigator.onLine || void 0 === navigator.onLine ? Promise.resolve() : (0, i.respectAbort)(e, new Promise((e => {
                    const t = () => {
                        window.removeEventListener("online", t), e()
                    };
                    window.addEventListener("online", t)
                })))
            }
        },
        336669: (e, t, s) => {
            "use strict";

            function i(e, t) {
                const s = new Map;
                return function(...i) {
                    const n = "" + (t ? t.apply(null, i) : i[0]);
                    if (!s.has(n)) {
                        const t = e.apply(this, i);
                        return s.set(n, t), t
                    }
                    return s.get(n)
                }
            }
            s.d(t, {
                memoize: () => i
            })
        },
        177042: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M14 9.5a.5.5 0 0 0 1 0V7.02A6.5 6.5 0 0 1 20.98 13H18.5a.5.5 0 0 0 0 1h2.48A6.5 6.5 0 0 1 15 19.98V17.5a.5.5 0 0 0-1 0v2.48A6.5 6.5 0 0 1 8.02 14h2.48a.5.5 0 0 0 0-1H8.02A6.5 6.5 0 0 1 14 7.02V9.5zm1-3.48V4.5a.5.5 0 0 0-1 0v1.52A7.5 7.5 0 0 0 7.02 13H5.5a.5.5 0 0 0 0 1h1.52A7.5 7.5 0 0 0 14 20.98v1.52a.5.5 0 0 0 1 0v-1.52A7.5 7.5 0 0 0 21.98 14h1.52a.5.5 0 0 0 0-1h-1.52A7.5 7.5 0 0 0 15 6.02z"/></svg>'
        }
    }
]);