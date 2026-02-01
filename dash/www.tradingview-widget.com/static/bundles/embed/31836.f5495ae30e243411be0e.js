"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [31836], {
        606113: (t, e, s) => {
            s.r(e), s.d(e, {
                getListSymbolsByColor: () => l,
                getMarkedListByColor: () => c,
                getMarkedLists: () => n
            });
            var a = s(377145),
                o = s(604e3),
                i = s(502885),
                r = s(690153);
            const n = (0, a.createSelector)([i.getMarkedListsState], (t => {
                    const e = [];
                    if (null !== t)
                        for (const s of o.LIST_COLORS) {
                            const a = (0, o.getListByColor)(t, s);
                            null !== a && e.push((0, r.makeMarkedListFromRecord)(a))
                        }
                    return e
                })),
                c = (0, a.createSelector)([i.getMarkedListsState, (t, e) => e], ((t, e) => {
                    if (null === t) return null;
                    const s = (0, o.getListByColor)(t, e);
                    return null === s ? null : (0, r.makeMarkedListFromRecord)(s)
                })),
                l = (0, a.createSelector)([c], (t => t ? .symbols ? ? null))
        },
        776324: (t, e, s) => {
            s.d(e, {
                changeDescription: () => g,
                create: () => h,
                createCrossTabSyncMiddleware: () => I,
                exact: () => p,
                exclude: () => S,
                getListById: () => C,
                getListIds: () => v,
                getListsMap: () => E,
                insert: () => m,
                put: () => b,
                reducer: () => L,
                remove: () => y,
                rename: () => T,
                replace: () => u,
                setup: () => d,
                share: () => _,
                updatePersistedState: () => f
            });
            var a = s(74293),
                o = s(199669),
                i = s(340958),
                r = s(559986);
            const n = {
                lists: {
                    ids: [],
                    byId: {}
                },
                timestamp: null
            };

            function c(t, e) {
                t.lists.ids.push(e.id), t.lists.byId[e.id] = {
                    id: e.id,
                    name: e.name,
                    description: e.description,
                    symbols: [...e.symbols],
                    shared: e.shared,
                    timestamp: e.timestamp,
                    collapsedSeparators: e.collapsedSeparators,
                    persistedState: e.persistedState,
                    lastChangeTimestamp: e.lastChangeTimestamp
                }
            }
            const l = (0, a.createSlice)({
                    name: "custom-lists",
                    initialState: n,
                    reducers: {
                        setup: (t, e) => {
                            const {
                                lists: s,
                                timestamp: a
                            } = e.payload, o = new Set(s.map((t => t.id))), i = new Set(t.lists.ids.filter((t => !o.has(t))));
                            for (const e of i) delete t.lists.byId[e];
                            t.lists.ids = [...o];
                            for (const e of s) {
                                const s = C(t, e.id);
                                if (s) {
                                    if (s.lastChangeTimestamp >= e.lastChangeTimestamp) continue;
                                    s.name = e.name, s.description = e.description, s.symbols = [...e.symbols], s.shared = e.shared, s.timestamp = e.timestamp, s.collapsedSeparators = e.collapsedSeparators, s.persistedState = e.persistedState, void 0 !== e.lastChangeTimestamp && (s.lastChangeTimestamp = e.lastChangeTimestamp)
                                } else t.lists.byId[e.id] = {
                                    id: e.id,
                                    name: e.name,
                                    description: e.description,
                                    symbols: [...e.symbols],
                                    shared: e.shared,
                                    timestamp: e.timestamp,
                                    collapsedSeparators: e.collapsedSeparators,
                                    persistedState: e.persistedState,
                                    lastChangeTimestamp: e.lastChangeTimestamp
                                }
                            }
                            t.timestamp = a
                        },
                        insert: (t, e) => {
                            const {
                                id: s,
                                symbols: a,
                                before: o,
                                actionTimestamp: n
                            } = e.payload, {
                                lists: c
                            } = t, l = c.byId[s];
                            if (void 0 === l) return;
                            if (l.lastChangeTimestamp >= n) return;
                            const d = new Set(a);
                            let m;
                            if (void 0 !== o && d.has(o)) {
                                m = r.LIST_START;
                                for (let t = l.symbols.indexOf(o); t >= 0; --t)
                                    if (!d.has(l.symbols[t])) {
                                        m = l.symbols[t];
                                        break
                                    }
                            }
                            const u = l.symbols.filter((t => !d.has(t))),
                                p = (0, r.getTargetIndex)(u, o, m);
                            void 0 === p ? u.push(...d) : u.splice(p, 0, ...d), (0, i.equalArrays)(u, l.symbols) || (l.symbols = u, void 0 !== n && (l.lastChangeTimestamp = n))
                        },
                        replace: (t, e) => {
                            const {
                                id: s,
                                current: a,
                                next: o,
                                actionTimestamp: i
                            } = e.payload, {
                                lists: r
                            } = t, n = r.byId[s];
                            if (void 0 === n) return;
                            if (n.lastChangeTimestamp >= i) return;
                            if (a === o) return;
                            let c = !1,
                                l = !1;
                            const d = [];
                            for (const t of n.symbols) {
                                if (t === o) {
                                    l = !0;
                                    break
                                }
                                t === a ? (d.push(o), c = !0) : d.push(t)
                            }
                            c && !l && (n.symbols = d,
                                void 0 !== i && (n.lastChangeTimestamp = i))
                        },
                        exact: (t, e) => {
                            const {
                                id: s,
                                symbols: a,
                                actionTimestamp: o
                            } = e.payload, {
                                lists: r
                            } = t, n = r.byId[s];
                            if (void 0 === n) return;
                            if (n.lastChangeTimestamp >= o) return;
                            const c = [...new Set(a)];
                            (0, i.equalArrays)(c, n.symbols) || (n.symbols = c, void 0 !== o && (n.lastChangeTimestamp = o))
                        },
                        exclude: (t, e) => {
                            const {
                                id: s,
                                symbols: a,
                                actionTimestamp: o
                            } = e.payload, {
                                lists: r
                            } = t, n = r.byId[s];
                            if (void 0 === n) return;
                            if (n.lastChangeTimestamp >= o) return;
                            const c = new Set(a),
                                l = n.symbols.filter((t => !c.has(t)));
                            (0, i.equalArrays)(l, n.symbols) || (n.symbols = l, void 0 !== o && (n.lastChangeTimestamp = o))
                        },
                        remove: (t, e) => {
                            const {
                                id: s
                            } = e.payload, {
                                lists: a
                            } = t;
                            if (void 0 === a.byId[s]) return;
                            const o = a.ids.filter((t => t !== s));
                            a.ids = o, delete a.byId[s]
                        },
                        create: (t, e) => {
                            const {
                                id: s,
                                name: a,
                                symbols: o,
                                persistedState: i,
                                actionTimestamp: r
                            } = e.payload, {
                                lists: n
                            } = t;
                            void 0 === n.byId[s] && c(t, {
                                id: s,
                                name: a,
                                symbols: o,
                                shared: !1,
                                description: null,
                                timestamp: null,
                                persistedState: i,
                                lastChangeTimestamp: r
                            })
                        },
                        put: (t, e) => {
                            const {
                                id: s,
                                name: a,
                                description: o,
                                symbols: i,
                                shared: r,
                                timestamp: n,
                                collapsedSeparators: l,
                                persistedState: d,
                                actionTimestamp: m
                            } = e.payload, {
                                lists: u
                            } = t, p = u.byId[s];
                            if (void 0 === p) c(t, {
                                id: s,
                                name: a,
                                description: o,
                                symbols: i,
                                shared: r,
                                timestamp: n ? ? null,
                                persistedState: d,
                                lastChangeTimestamp: m
                            });
                            else {
                                if (p.lastChangeTimestamp >= m) return;
                                u.byId[s] = {
                                    id: s,
                                    name: a,
                                    description: o,
                                    shared: r,
                                    timestamp: n ? ? null,
                                    symbols: [...i],
                                    collapsedSeparators: l,
                                    persistedState: d,
                                    lastChangeTimestamp: m ? ? p.lastChangeTimestamp
                                }
                            }
                        },
                        rename: (t, e) => {
                            const {
                                id: s,
                                name: a,
                                actionTimestamp: o
                            } = e.payload, {
                                lists: i
                            } = t, r = i.byId[s];
                            void 0 !== r && (r.lastChangeTimestamp >= o || r.name !== a && (r.name = a, void 0 !== o && (r.lastChangeTimestamp = o)))
                        },
                        changeDescription: (t, e) => {
                            const {
                                id: s,
                                description: a,
                                actionTimestamp: o
                            } = e.payload, {
                                lists: i
                            } = t, r = i.byId[s];
                            void 0 !== r && (r.lastChangeTimestamp >= o || r.description !== a && (r.description = a, void 0 !== o && (r.lastChangeTimestamp = o)))
                        },
                        share: (t, e) => {
                            const {
                                id: s,
                                shared: a,
                                actionTimestamp: o
                            } = e.payload, {
                                lists: i
                            } = t, r = i.byId[s];
                            void 0 !== r && (r.lastChangeTimestamp >= o || r.shared !== a && (r.shared = a, void 0 !== o && (r.lastChangeTimestamp = o)))
                        },
                        updatePersistedState: (t, e) => {
                            const {
                                lists: s
                            } = t;
                            s.ids.forEach((t => {
                                const a = s.byId[t],
                                    o = e.payload[t];
                                void 0 !== a && a.persistedState && o && (a.persistedState = { ...a.persistedState,
                                    ...o
                                })
                            }))
                        }
                    }
                }),
                {
                    setup: d,
                    insert: m,
                    replace: u,
                    exact: p,
                    exclude: S,
                    remove: y,
                    create: h,
                    put: b,
                    rename: T,
                    changeDescription: g,
                    share: _,
                    updatePersistedState: f
                } = l.actions,
                {
                    reducer: L
                } = l;

            function I(t, e, s = l) {
                return (0, o.createCrossTabSyncMiddleware)({
                    id: t,
                    channel: e,
                    event: "custom-list-cross-tab-sync",
                    filter: t => function(t, e) {
                        return e.actions.setup.match(t) || e.actions.insert.match(t) || e.actions.exclude.match(t) || e.actions.exact.match(t) || e.actions.replace.match(t) || e.actions.remove.match(t) || e.actions.create.match(t) || e.actions.put.match(t) || e.actions.rename.match(t) || e.actions.changeDescription.match(t) || e.actions.share.match(t) || e.actions.updatePersistedState.match(t)
                    }(t, s)
                })
            }

            function E(t) {
                return t.lists.byId
            }

            function C(t, e) {
                return E(t)[e] ? ? null
            }

            function v(t) {
                return t.lists.ids
            }
        },
        406103: (t, e, s) => {
            s.d(e, {
                isIDCExchange: () => o
            });
            var a = s(184026);

            function o(t, e = !1) {
                if (t && t.startsWith("exchange-")) return function(t, e = !1) {
                    const s = window.pro ? .getProduct(t);
                    return !(void 0 === s || !(0, a.isProductDefined)(s) || (e ? !s.idc_service_codes_delay : !s.idc_service_codes))
                }(t, e);
                const s = (t || "").toLowerCase();
                return window.pro ? .getIDCExchanges(e) ? .includes(s) ? ? !1
            }
        },
        722840: (t, e, s) => {
            s.d(e, {
                quoteSessionAdapters: () => m
            });
            var a = s(650151),
                o = s(534197),
                i = s(212363),
                r = s(40763),
                n = s(406103),
                c = s(778016),
                l = s(837657);
            class d {
                constructor(t, e, s = "watchlist") {
                    this._symbolDataHandlers = new Map, this._fastSymbols = new Set, this._subscribedSymbols = new Set, this._subscriptionSet = new Set, this._cancelSubscriptionSet = new Set, this._quoteSessionDataHandler = t => {
                        const e = (0, a.ensureDefined)(t.symbolname),
                            {
                                filtered: s,
                                keepSubscription: o
                            } = this._applyDataFilters(t);
                        o || this._unsubscribeSymbols([e]), this._setSymbolDataCache(e, s);
                        const i = this._symbolDataHandlers.get(e);
                        i && i(s)
                    }, this._clientId = t, this._quoteSession = (0, o.getQuoteSessionInstance)(s), this._lastSymbolData = e || new Map
                }
                destroy() {
                    const t = Array.from(this._subscribedSymbols);
                    this._unsubscribeSymbols(t)
                }
                addFastSymbol(t) {
                    this._fastSymbols.has(t) || !this._subscribedSymbols.has(t) || (0, l.isSeparatorItem)(t) || (this._fastSymbols.add(t), this._quoteSession.setFastSymbols(this._clientId, Array.from(this._fastSymbols)))
                }
                removeFastSymbol(t) {
                    this._fastSymbols.has(t) && (this._fastSymbols.delete(t), this._quoteSession.setFastSymbols(this._clientId, Array.from(this._fastSymbols)))
                }
                addSymbolDataHandler(t, e) {
                    (0, l.isSeparatorItem)(t) || this._symbolDataHandlers.set(t, e)
                }
                removeSymbolDataHandler(t) {
                    this._symbolDataHandlers.delete(t)
                }
                addToSubscriptionSet(t) {
                    t.forEach((t => {
                        (0, l.isSeparatorItem)(t) || this._subscriptionSet.add(t)
                    }))
                }
                clearSubscriptionSet() {
                    this._subscriptionSet.clear()
                }
                addToCancelSubscriptionSet(t) {
                    t.forEach((t => {
                        (0, l.isSeparatorItem)(t) || this._cancelSubscriptionSet.add(t)
                    }))
                }
                commitSubscriptionChanges() {
                    Array.from(this._subscriptionSet).forEach((t => {
                        this._cancelSubscriptionSet.has(t) && (this._subscriptionSet.delete(t), this._cancelSubscriptionSet.delete(t))
                    })), this._subscribeSymbols(Array.from(this._subscriptionSet)), this._subscriptionSet.clear(), this._unsubscribeSymbols(Array.from(this._cancelSubscriptionSet)), this._cancelSubscriptionSet.clear(), this._quoteSession.setFastSymbols(this._clientId, Array.from(this._fastSymbols))
                }
                getLastSymbolData(t) {
                    return this._lastSymbolData.get(t)
                }
                _subscribeSymbols(t) {
                    this._quoteSession.subscribe(this._clientId, t, this._quoteSessionDataHandler), t.forEach((t => this._subscribedSymbols.add(t)))
                }
                _unsubscribeSymbols(t) {
                    this._quoteSession.unsubscribe(this._clientId, t, this._quoteSessionDataHandler), t.forEach((t => {
                        this._subscribedSymbols.delete(t)
                    }))
                }
                _setSymbolDataCache(t, e) {
                    const s = this._lastSymbolData.get(t) ? .values || {};
                    this._lastSymbolData.set(t, { ...e,
                        values: { ...s,
                            ...e.values
                        }
                    })
                }
                _applyDataFilters(t) {
                    {
                        const e = () => (0, c.enabled)("IDC_AVAILABLE_DELAY"),
                            s = t => ({ ...t,
                                status: "sf_data",
                                values: {}
                            });
                        if ((t => (0, r.isSfQuoteData)(t) || (0, n.isIDCExchange)((0, i.getExchange)((0, a.ensureDefined)(t.symbolname)), !0))(t) && !e()) return {
                            filtered: s(t),
                            keepSubscription: !1
                        }
                    }
                    return {
                        filtered: t,
                        keepSubscription: !0
                    }
                }
            }
            const m = new class {
                constructor() {
                    this._adaptersMap = new Map, this._lastSymbolData = new Map
                }
                destroy() {
                    this._adaptersMap.forEach((t => {
                        t.forEach((t => t.destroy()))
                    })), this._lastSymbolData.clear()
                }
                get(t, e = "watchlist") {
                    let s;
                    const a = this._adaptersMap.get(t);
                    if (a) {
                        const o = a.get(e);
                        o ? s = o : (s = new d(t, this._lastSymbolData, e), a.set(e, s))
                    } else {
                        s = new d(t, this._lastSymbolData, e);
                        const a = new Map;
                        a.set(e, s), this._adaptersMap.set(t, a)
                    }
                    return s
                }
            }
        },
        850935: (t, e, s) => {
            s.r(e), s.d(e, {
                addOrUpdateSymbolList: () => d,
                initWidget: () => r,
                removeSymbolList: () => m,
                selectAllSymbols: () => l,
                selectHotlist: () => p,
                selectNextAvailableSymbol: () => o,
                setSymbolLists: () => u,
                showContextMenu: () => i,
                updateActiveList: () => h,
                updateBulkPositions: () => y,
                updatePosition: () => S,
                updateWidget: () => n,
                updateWidgetOptions: () => c
            });
            var a = s(189086);
            const o = (t, e, s, o) => ({
                    type: a.SELECT_NEXT_AVAILABLE_SYMBOL,
                    widgetId: t,
                    currentSymbol: e,
                    keyboardAction: s,
                    cancelSetOnChart: o
                }),
                i = (t, e, s, o) => ({
                    type: a.SHOW_CONTEXT_MENU,
                    symbol: e,
                    position: b(s),
                    widgetId: t,
                    size: o
                }),
                r = (t, e, s, o) => ({
                    type: a.INIT_WIDGET,
                    options: o,
                    id: t,
                    columns: s,
                    tickerType: e
                }),
                n = (t, e) => ({
                    type: a.UPDATE_WIDGET,
                    widgetId: t,
                    widget: e
                }),
                c = (t, e) => ({
                    type: a.UPDATE_WIDGET_OPTIONS,
                    widgetId: t,
                    options: e
                }),
                l = t => ({
                    type: a.SELECT_ALL_SYMBOLS,
                    widgetId: t
                }),
                d = t => ({
                    type: a.ADD_OR_UPDATE_SYMBOL_LIST,
                    symbolList: t
                }),
                m = t => ({
                    type: a.REMOVE_SYMBOL_LIST,
                    id: t
                }),
                u = t => ({
                    type: a.SET_SYMBOL_LISTS,
                    symbolLists: t
                }),
                p = (t, e, s, o = !1, i = !1) => ({
                    type: a.SELECT_HOTLIST,
                    widgetId: t,
                    exchange: e,
                    group: s,
                    skipUpdateWidget: o,
                    skipAddOrUpdateList: i
                }),
                S = (t, e) => ({
                    type: a.UPDATE_POSITIONS,
                    symbol: t,
                    position: e
                }),
                y = t => ({
                    type: a.UPDATE_BULK_POSITIONS,
                    map: t
                }),
                h = t => ({
                    type: a.UPDATE_ACTIVE_LIST,
                    token: t
                });

            function b(t) {
                const e = t.touches ? .map((t => ({
                    clientX: t.clientX,
                    clientY: t.clientY
                })));
                return {
                    clientX: t.clientX,
                    clientY: t.clientY,
                    touches: e,
                    attachToXBy: t.attachToXBy,
                    attachToYBy: t.attachToYBy,
                    box: t.box
                }
            }
        },
        217525: (t, e, s) => {
            s.d(e, {
                SET_IS_AUTHENTICATED: () => r,
                authReducer: () => c,
                watchAuth: () => l
            });
            var a = s(746212),
                o = s(129885),
                i = s(776324);
            const r = "AUTH__SET_IS_AUTHENTICATED";

            function n(t) {
                return {
                    type: r,
                    isAuthenticated: t
                }
            }

            function c(t = Boolean(window.is_authenticated), e) {
                return e.type === r ? e.isAuthenticated : t
            }

            function* l() {
                const t = (0, a.eventChannel)((t => {
                    const e = {};
                    return window.loginStateChange.subscribe(e, (() => t(window.is_authenticated))), () => window.loginStateChange.unsubscribeAll(e)
                }));
                try {
                    for (;;) {
                        const e = yield(0, o.take)(t);
                        yield(0, o.put)((0, i.setup)({
                            lists: [],
                            timestamp: Date.now(),
                            silent: !0
                        })), yield(0, o.put)(n(e))
                    }
                } finally {
                    t.close()
                }
            }
        },
        452528: (t, e, s) => {
            s.d(e, {
                collapsedSeparatorsSelector: () => c,
                displaySymbolsSelector: () => u,
                displaySymbolsToActualSelector: () => p,
                getCurrentViewableCollapsedSeparatorsSelector: () => l,
                separatorIsCollapsedByListIdSelector: () => m,
                separatorIsCollapsedSelector: () => d,
                symbolsToSeparatorChildrenMap: () => y
            });
            var a = s(377145),
                o = s(650151),
                i = s(291676),
                r = s(456746);
            const n = (t, e, s) => s;

            function c(t) {
                return t.collapsedSeparators
            }
            const l = (0, a.createSelector)([c, i.getCurrentViewableListByWidgetId], ((t, e) => e && "hot" !== e.type ? { ...t[e.id]
                } : {})),
                d = (0, a.createSelector)([l, n], ((t, e) => b(t, e))),
                m = (0,
                    a.createSelector)([c, (t, e) => e, n], ((t, e, s) => b({ ...t[e]
                }, s))),
                u = ((0, a.createSelector)([c, i.getGlobalActiveSymbolList], ((t, e) => e ? S(e, { ...t[e.id]
                }) : [])), (0, a.createSelector)([i.getCurrentViewableListByWidgetId, l], S)),
                p = (0, a.createSelector)([i.getCurrentViewableListByWidgetId, l, n], ((t, e, s) => {
                    if (!t || "hot" === t.type) return [];
                    const {
                        symbols: a
                    } = t, o = y(a), i = [];
                    return s.forEach((t => {
                        i.push(t);
                        const s = o.get(t),
                            a = b(e, t);
                        s && a && i.push(...s)
                    })), i
                }));

            function S(t, e) {
                if (!t) return [];
                const {
                    symbols: s
                } = t, a = [];
                let o = !0;
                return s.forEach((t => {
                    const s = (0, r.isValidSeparatorItem)(t);
                    (o || s) && a.push(t), s && (o = !b(e, t))
                })), a
            }

            function y(t) {
                const e = new Map;
                let s = "";
                return t.forEach((t => {
                    (0, r.isValidSeparatorItem)(t) ? (s = t, e.set(s, [])) : s && (0, o.ensureDefined)(e.get(s)).push(t)
                })), e
            }
            const h = !1;

            function b(t, e) {
                return t.hasOwnProperty(e) ? t[e] : h
            }
        },
        934011: (t, e, s) => {
            s.d(e, {
                createCrossTabSyncMiddleware: () => u,
                reducer: () => m,
                setSeparatorsCollapse: () => d
            });
            var a = s(74293),
                o = s(199669),
                i = s(776324),
                r = s(604e3);
            const n = "collapsed-separators-state-extension",
                c = {
                    [n]: {}
                },
                l = (0, a.createSlice)({
                    name: "collapsed-separators",
                    initialState: c,
                    reducers: {
                        setSeparatorsCollapse: (t, e) => {
                            const {
                                listId: s,
                                values: a,
                                actionTimestamp: o
                            } = e.payload;
                            T(t, s), void 0 !== o && t[n][s].lastChangeTimestamp >= o || (Object.entries(a).forEach((([e, a]) => p(t, s, e, a))), void 0 !== o && (t[n][s].lastChangeTimestamp = o))
                        }
                    },
                    extraReducers: t => {
                        t.addCase(i.setup, S), t.addCase(r.setup, y), t.addCase(i.put, ((t, e) => {
                            const {
                                actionTimestamp: s,
                                collapsedSeparators: a,
                                id: o
                            } = e.payload;
                            h(t, {
                                id: o,
                                collapsedSeparators: a,
                                lastChangeTimestamp: s
                            }, s)
                        })), t.addCase(r.renameSeparator, ((t, e) => {
                            const {
                                color: s,
                                separator: a,
                                name: o
                            } = e.payload;
                            Boolean(t[s] ? .[a]) && p(t, s, o, !0)
                        }))
                    }
                }),
                {
                    setSeparatorsCollapse: d
                } = l.actions,
                {
                    reducer: m
                } = l;

            function u(t, e, s = l) {
                return (0, o.createCrossTabSyncMiddleware)({
                    id: t,
                    channel: e,
                    event: "collapsed-separators-cross-tab-sync",
                    filter: t => function(t, e) {
                        return e.actions.setSeparatorsCollapse.match(t)
                    }(t, s)
                })
            }

            function p(t, e, s, a) {
                ! function(t, e) {
                    t.hasOwnProperty(e) || (t[e] = {})
                }(t, e), a ? t[e][s] = a : delete t[e][s]
            }

            function S(t, e) {
                const {
                    lists: s
                } = e.payload;
                s.forEach((e => h(t, e, e.lastChangeTimestamp)))
            }

            function y(t, e) {
                const {
                    lists: s
                } = e.payload;
                s.forEach((e => b(t, e)))
            }

            function h(t, e, s) {
                b(t, e, s)
            }

            function b(t, e, s) {
                const a = function(t) {
                        return t.hasOwnProperty("color")
                    }(e) ? e.color : e.id,
                    {
                        collapsedSeparators: o
                    } = e;
                T(t, a), void 0 !== s && t[n][a].lastChangeTimestamp >= s || (t[a] = {}, o ? .forEach((e => {
                    t[a][e] = !0
                })), void 0 !== s && (t[n][a].lastChangeTimestamp = s))
            }

            function T(t, e) {
                t[n].hasOwnProperty(e) || (t[n][e] = {
                    lastChangeTimestamp: 0
                })
            }
        },
        189086: (t, e, s) => {
            s.d(e, {
                ADD_OR_UPDATE_SYMBOL_LIST: () => u,
                INIT_WIDGET: () => n,
                REMOVE_SYMBOL_LIST: () => S,
                SELECT_ALL_SYMBOLS: () => m,
                SELECT_HOTLIST: () => y,
                SELECT_NEXT_AVAILABLE_SYMBOL: () => o,
                SET_SYMBOL_LISTS: () => p,
                SHOW_CONTEXT_MENU: () => c,
                UPDATE_ACTIVE_LIST: () => h,
                UPDATE_BULK_POSITIONS: () => r,
                UPDATE_POSITIONS: () => i,
                UPDATE_WIDGET: () => l,
                UPDATE_WIDGET_OPTIONS: () => d
            });
            const a = (0,
                    s(66889).createActionTypeFactory)("WATCHLISTS"),
                o = a("SELECT_NEXT_AVAILABLE_SYMBOL"),
                i = a("UPDATE_POSITIONS"),
                r = a("UPDATE_BULK_POSITIONS"),
                n = a("INIT_WIDGET"),
                c = a("SHOW_CONTEXT_MENU"),
                l = a("UPDATE_WIDGET"),
                d = a("UPDATE_WIDGET_OPTIONS"),
                m = a("SELECT_ALL_SYMBOLS"),
                u = a("ADD_OR_UPDATE_SYMBOL_LIST"),
                p = a("SET_SYMBOL_LISTS"),
                S = a("REMOVE_SYMBOL_LIST"),
                y = a("SELECT_HOTLIST"),
                h = a("UPDATE_ACTIVE_LIST")
        },
        136885: (t, e, s) => {
            s.d(e, {
                crosstabMonotonicTimestamp: () => n
            });
            var a = s(735566),
                o = s(49437);
            const i = (0, a.getLogger)("CrosstabMonotonicClock");
            let r = !1;

            function n() {
                const t = Number(o.TVLocalStorage.getItem("last-crosstab-monotonic-timestamp")) || 0,
                    e = Date.now(),
                    s = t < e ? e : t + 1;
                return !r && t - e > 864e5 && (i.logError(`The last recorded timestamp ${t} occurred more than one day in the future.`), r = !0), o.TVLocalStorage.setItem("last-crosstab-monotonic-timestamp", String(s)), s
            }
        },
        958613: (t, e, s) => {
            s.d(e, {
                createSymbolListId: () => i,
                isHotListId: () => o
            });
            const a = "###HOT###";

            function o(t) {
                return "string" == typeof t && 0 === t.indexOf(a)
            }

            function i(t, e) {
                return a + `${t}.${e}`
            }
        },
        904582: (t, e, s) => {
            s.d(e, {
                getHotlistById: () => i,
                hotListsSelector: () => o
            });
            var a = s(377145);
            const o = t => t.hotLists ? .lists ? ? null,
                i = (0, a.createSelector)([o, (t, e) => e], ((t, e) => t ? t[e] : null))
        },
        575816: (t, e, s) => {
            var a;
            s.d(e, {
                    TickerType: () => a
                }),
                function(t) {
                    t.Ticker = "ticker", t.Description = "description"
                }(a || (a = {}))
        },
        38506: (t, e, s) => {
            s.r(e), s.d(e, {
                addWatchlistSymbolsThunk: () => Y,
                createWatchlistThunk: () => P,
                getActiveWatchlistThunk: () => q,
                getCustomWatchlistsThunk: () => k,
                putCustomWatchlistsThunk: () => R,
                removeWatchlistSymbolsThunk: () => x,
                removeWatchlistThunk: () => V,
                renameSeparatorThunk: () => F,
                renameWatchlistThunk: () => N,
                replaceWatchlistSymbolsThunk: () => W,
                setActiveWatchlistThunk: () => U,
                symbolListRepositorySaga: () => D,
                validateWatchListSymbols: () => O
            });
            var a = s(129885),
                o = s(776324),
                i = s(444372),
                r = s(564894),
                n = s(261309),
                c = s(850935),
                l = s(735566),
                d = s(779923),
                m = s(904653),
                u = s(291676),
                p = s(826939),
                S = s(214168);

            function* y() {
                for (yield(0, a.put)((0, S.asAction)(q(null)));;) {
                    yield(0, a.take)([o.remove, o.setup]);
                    const t = yield(0, a.select)();
                    null === (0, u.getCurrentViewableListByWidgetId)(t, p.WATCHLIST_WIDGET_ID) && (yield(0, a.put)((0, S.asAction)(q(null))))
                }
            }
            var h = s(931924),
                b = s(543469),
                T = s(136885),
                g = s(217525),
                _ = s(330074),
                f = s(795394),
                L = s(934011),
                I = s(778016),
                E = s(707934),
                C = s(440498),
                v = s(452528);
            const A = (0, l.getLogger)("Platform.Model.SymbolLists"),
                w = 1e3;

            function* D() {
                yield(0, a.fork)(g.watchAuth), h.enabled("widget") || (yield(0, a.fork)(y))
            }

            function O(t) {
                return new Promise((e => {
                    (0, f.resolveSymbolNameForAllDistinct)(t).then((t => {
                        e(t)
                    }))
                }))
            }

            function M(t) {
                const e = i.t(null, void 0, s(931425));
                B(i.t(null, {
                    replace: {
                        number: w.toString()
                    }
                }, s(918580)), e, t)
            }

            function B(t, e, a) {
                (0, d.showWarning)({
                    title: e || i.t(null, void 0, s(191056)),
                    text: t
                }, a)
            }

            function P(t) {
                const e = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (s, a) => {
                    try {
                        const a = (0, T.crosstabMonotonicTimestamp)(),
                            i = await e.createWatchList(t);
                        return null === i ? null : (s((0, o.create)({
                            id: i.id,
                            name: i.name,
                            symbols: i.symbols,
                            persistedState: i.persistedState,
                            actionTimestamp: a
                        })), i.id)
                    } catch (t) {
                        return B(t.message), null
                    }
                }
            }
            const k = (0,
                m.respectLatest)((function(t) {
                const e = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (s, a) => {
                    try {
                        const a = (0, T.crosstabMonotonicTimestamp)(),
                            i = await (0, m.respectAbort)(t, e.getCustomWatchLists()),
                            r = Date.now();
                        s((0, o.setup)({
                            lists: i.map((t => ({
                                id: t.id,
                                name: t.name,
                                description: t.description,
                                symbols: t.symbols,
                                shared: t.shared,
                                collapsedSeparators: t.collapsedSeparators,
                                timestamp: r,
                                persistedState: t.persistedState,
                                lastChangeTimestamp: a
                            }))),
                            timestamp: r
                        }))
                    } catch (t) {
                        (0, m.skipAbortError)(t)
                    }
                }
            }));

            function R(t, e) {
                const s = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (a, i) => {
                    try {
                        const i = (0, T.crosstabMonotonicTimestamp)(),
                            r = await (0, m.respectAbort)(t, s.putWatchList(e));
                        a((0, o.put)({
                            id: r.id,
                            name: r.name,
                            description: r.description,
                            symbols: r.symbols,
                            shared: r.shared,
                            collapsedSeparators: r.collapsedSeparators,
                            persistedState: r.persistedState,
                            actionTimestamp: i
                        }))
                    } catch (t) {
                        (0, m.rethrowAbortError)(t), B(t.message)
                    }
                }
            }

            function N(t, e, s) {
                const a = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (i, r) => {
                    i((0, o.rename)({
                        id: e.id,
                        name: s,
                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                    }));
                    const n = await (0, m.respectAbort)(t, a.renameWatchList(e, s));
                    n && n.persistedState && i((0, o.updatePersistedState)({
                        [e.id]: n.persistedState
                    }))
                }
            }

            function W(t, e, s, a) {
                const i = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (r, n) => {
                    if ("custom" !== e.type) return void A.logWarn("Trying to modify not a custom watchlist");
                    if (s.length > w) return void M(a); {
                        const t = (0, u.getCustomListById)(n(), e.id);
                        if (t ? .symbols.length !== s.length && !G(s.length)) return
                    }
                    r((0, o.exact)({
                        id: e.id,
                        symbols: s,
                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                    }));
                    const c = await (0, m.respectAbort)(t, i.replaceSymbols(e, s));
                    c && r((0, o.updatePersistedState)({
                        [e.id]: {
                            symbols: c
                        }
                    }))
                }
            }

            function Y(t, e, s, a) {
                const i = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (r, n) => {
                    if ("custom" === e.type)
                        if (e.symbols.length > w) M(a);
                        else {
                            {
                                const t = (0, u.getCustomListById)(n(), e.id);
                                if (!(0, C.isDeletedSymbolsList)(e.id) && t ? .symbols.length !== e.symbols.length && !G(e.symbols.length)) return
                            }
                            r((0, o.insert)({
                                id: e.id,
                                symbols: s,
                                actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                            }));
                            try {
                                const a = await (0, m.respectAbort)(t, i.addSymbols(e, s));
                                r((0, o.updatePersistedState)({
                                    [e.id]: {
                                        symbols: a
                                    }
                                }))
                            } catch (t) {
                                if ((0, m.isAbortError)(t)) throw t;
                                const i = e.symbols.filter((t => !s.includes(t)));
                                if (r((0, o.exact)({
                                        id: e.id,
                                        symbols: i,
                                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                                    })), "ApiError:plan_symbols_limit_reached" === t.name) return void(0, E.createGoProDialog)({
                                    feature: "watchlistSymbols"
                                });
                                B(t.message, void 0, a)
                            }
                        }
                    else A.logWarn("Trying to modify not a custom watchlist")
                }
            }

            function x(t, e, s) {
                const a = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (i, r) => {
                    i((0, o.exclude)({
                        id: e.id,
                        symbols: s,
                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                    }));
                    const n = await (0, m.respectAbort)(t, a.removeSymbols(e, s));
                    i((0, o.updatePersistedState)({
                        [e.id]: {
                            symbols: n
                        }
                    }))
                }
            }

            function V(t, e) {
                const s = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (a, i) => {
                    await (0,
                        m.respectAbort)(t, s.removeWatchList(e)), a((0, o.remove)({
                        id: e.id
                    }))
                }
            }

            function U(t, e) {
                const s = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (a, i) => {
                    const {
                        id: r
                    } = e;
                    a((0, c.updateActiveList)(e));
                    const n = await (0, m.respectAbort)(t, s.setActive(e));
                    n && (0, b.isCustomList)(n) && n.persistedState && a((0, o.updatePersistedState)({
                        [r]: n.persistedState
                    }))
                }
            }

            function H(t, e, s) {
                return async (a, i) => {
                    const r = (0, v.separatorIsCollapsedByListIdSelector)(i(), t, e);
                    a((0, o.replace)({
                        id: t,
                        current: e,
                        next: s,
                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                    })), r && a((0, L.setSeparatorsCollapse)({
                        listId: t,
                        values: {
                            [s]: !0,
                            [e]: !1
                        },
                        actionTimestamp: (0, T.crosstabMonotonicTimestamp)()
                    }))
                }
            }

            function F(t, e, s, a) {
                const i = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (r, n) => {
                    "custom" === e.type ? (r(H(e.id, s, a)), await (0, m.respectAbort)(t, i.renameSeparator(e.id, s, a).then((t => {
                        t && r((0, o.updatePersistedState)({
                            [e.id]: {
                                symbols: t
                            }
                        }))
                    })).catch(m.skipAbortError).catch((t => {
                        B(t.message), r(H(e.id, a, s))
                    })))) : A.logWarn("Trying to modify not a custom watchlist")
                }
            }
            const q = (0, m.respectLatest)((function(t) {
                const e = (0, r.service)(n.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE);
                return async (s, a) => {
                    try {
                        const a = (0, T.crosstabMonotonicTimestamp)(),
                            i = await (0, m.respectAbort)(t, e.getActive());
                        if ("colored" === i.type) {
                            const e = (0, _.getMarkedSymbolsListServiceInstance)();
                            e.isInited() || await (0, m.respectAbort)(t, new Promise((t => {
                                e.onInit(t)
                            }))), s((0, c.updateActiveList)({
                                type: "color",
                                id: i.color
                            }))
                        } else "custom" === i.type ? ("custom" === i.type && (i.symbols = await (0, m.respectAbort)(t, O(i.symbols))), s((0, o.put)({
                            id: i.id,
                            name: i.name,
                            description: i.description,
                            symbols: i.symbols,
                            shared: i.shared,
                            collapsedSeparators: i.collapsedSeparators,
                            persistedState: i.persistedState,
                            actionTimestamp: a
                        })), s((0, c.updateActiveList)({
                            type: "custom",
                            id: i.id
                        }))) : "hot" === i.type && (s((0, c.addOrUpdateSymbolList)(i)), i.exchange && i.group && s((0, c.updateActiveList)({
                            type: "hot",
                            exchange: i.exchange,
                            group: i.group,
                            id: i.id
                        })))
                    } catch (t) {
                        (0, m.skipAbortError)(t)
                    }
                }
            }));

            function G(t) {
                const e = (0, I.getConfig)("WATCHLIST_SYMBOLS") ? .limit;
                return !(e && t > e) || ((0, E.createGoProDialog)({
                    feature: "watchlistSymbols"
                }), !1)
            }
        },
        214168: (t, e, s) => {
            function a(t) {
                return t
            }
            s.d(e, {
                asAction: () => a
            })
        },
        291676: (t, e, s) => {
            s.r(e), s.d(e, {
                columnsSelector: () => L,
                currentHotListSelector: () => P,
                getCurrentViewableListByWidgetId: () => B,
                getCustomListById: () => D,
                getCustomLists: () => v,
                getCustomListsMap: () => w,
                getCustomListsState: () => u,
                getGlobalActiveID: () => h,
                getGlobalActiveSymbolList: () => M,
                getIsReadyCustomLists: () => A,
                getMarkedListsMap: () => O,
                highlightedSymbolsSelector: () => f,
                isAuthenticatedSelector: () => p,
                isLoadingSelector: () => k,
                makeGetIsContainedByMultiSelection: () => N,
                positionSelector: () => R,
                scrollToIdSelector: () => g,
                selectedSymbolsSelector: () => T,
                shouldDisplayPositionsSelector: () => C,
                sortingSelector: () => _,
                tickerTypeSelector: () => I,
                widgetOptionsSelector: () => E,
                widgetSelector: () => b
            });
            var a = s(377145),
                o = s(650151),
                i = s(776324),
                r = s(604e3),
                n = s(502885),
                c = s(690153),
                l = s(958613),
                d = s(904582),
                m = s(543469);

            function u(t) {
                return t.customLists
            }
            const p = t => t.isAuthenticated,
                S = t => t.widgets,
                y = (t, e) => e,
                h = t => t.activeSymbolList ? .id ? ? null,
                b = (0, a.createSelector)([S, y], ((t, e) => t[e] || {})),
                T = (0, a.createSelector)(b, (t => t.selectedSymbols || [])),
                g = (0, a.createSelector)(b, (t => t.scrollToId)),
                _ = (0, a.createSelector)(b, (t => t.sorting || null)),
                f = (0, a.createSelector)(b, (t => t.highlightedSymbols || null)),
                L = (0, a.createSelector)(b, (t => t.columns)),
                I = (0, a.createSelector)(b, (t => t.tickerType)),
                E = (0, a.createSelector)(b, (t => t.options || {})),
                C = (0, a.createSelector)([E, p], ((t, e) => t.shouldDisplayPositions && e)),
                v = (0, a.createSelector)(u, (t => (0, i.getListIds)(t).map((e => (0, m.makeCustomListFromRecord)((0, o.ensureNotNull)((0, i.getListById)(t, e))))))),
                A = (0, a.createSelector)([u], (t => null !== t.timestamp)),
                w = (0, a.createSelector)([u], i.getListsMap),
                D = (0, a.createSelector)([u, (t, e) => e], ((t, e) => {
                    const s = (0, i.getListById)(t, e);
                    return null === s ? null : (0, m.makeCustomListFromRecord)(s)
                })),
                O = (0, a.createSelector)([n.getMarkedListsState], (t => t ? t.lists.byColor : null)),
                M = (0, a.createSelector)([d.hotListsSelector, u, n.getMarkedListsState, h], ((t, e, s, a) => {
                    if (null === a) return null;
                    if (null !== s && (0, r.isListColor)(a)) {
                        const t = (0, r.getListByColor)(s, a);
                        return null === t ? null : (0, c.makeMarkedListFromRecord)(t)
                    }
                    if ((0, l.isHotListId)(a)) {
                        const e = t ? .[a];
                        return e ? {
                            id: e.id,
                            name: e.name,
                            type: e.type,
                            group: e.group,
                            exchange: e.exchange,
                            symbols: e.symbols
                        } : null
                    }
                    const o = (0, i.getListById)(e, a);
                    return null !== o ? (0, m.makeCustomListFromRecord)(o) : null
                })),
                B = (0, a.createSelector)([d.hotListsSelector, u, n.getMarkedListsState, S, y], ((t, e, s, a, o) => {
                    const n = a[o];
                    if (void 0 === n) return null;
                    const d = n.listId;
                    if (null === d) return null;
                    if (null !== s && (0, r.isListColor)(d)) {
                        const t = (0, r.getListByColor)(s, d);
                        return null === t ? null : (0, c.makeMarkedListFromRecord)(t)
                    }
                    if ((0, l.isHotListId)(d)) {
                        const e = t ? .[d];
                        return e ? {
                            id: e.id,
                            name: e.name,
                            type: e.type,
                            group: e.group,
                            exchange: e.exchange,
                            symbols: e.symbols
                        } : null
                    }
                    const u = (0, i.getListById)(e, d);
                    return null !== u ? (0, m.makeCustomListFromRecord)(u) : null
                }));

            function P(t, e) {
                const s = B(t, e);
                return "hot" !== s ? .type ? null : s
            }
            const k = (0, a.createSelector)([b, B], ((t, e) => null === e || t.isLoading || !1)),
                R = (0, a.createSelector)([t => t.positions, (t, e) => e], ((t, e) => t[e]));

            function N() {
                const t = (0, a.createSelector)([(t, e) => e.widgetId, t => t.widgets], ((t, e) => e[t])),
                    e = (0, a.createSelector)(t, (t => t.selectedSymbols || [])),
                    s = (0, a.createSelector)(e, (t => new Set(t)));
                return (0, a.createSelector)([s, (t, e) => e.symbol], ((t, e) => t.size > 1 && t.has(e)))
            }
        },
        456746: (t, e, s) => {
            s.d(e, {
                buildUniqueName: () => g,
                canUseMultipleLists: () => _,
                compareSymbols: () => A,
                convertToSeparatorName: () => T,
                createConfirmRemoveText: () => k,
                createConfirmUnflagText: () => R,
                createSaveRenameDialog: () => f,
                findNextAvailableSymbol: () => B,
                getSymbolFromList: () => M,
                getTranslatedListTitle: () => v,
                hasDuplicates: () => O,
                isEqualRecords: () => D,
                isValidSeparatorItem: () => h,
                separatorValToDisplayVal: () => b,
                sortSymbols: () => I,
                toPositionRecord: () => w,
                trackRemoveEvent: () => P
            });
            var a = s(650151),
                o = s(444372),
                i = s(931924),
                r = s(779923),
                n = s(575816),
                c = s(722840),
                l = s(904207),
                d = s(837657),
                m = s(173777),
                u = s(345848),
                p = s(494966),
                S = (s(23203), s(690153)),
                y = s(330074);
            s(795394);

            function h(t) {
                return (0, d.isSeparatorItem)(t)
            }

            function b(t) {
                return t.replace(m.SEPARATOR_PREFIX, "")
            }

            function T(t) {
                return m.SEPARATOR_PREFIX + t
            }

            function g(t, e, s = !0) {
                const a = new Set(t),
                    o = s ? " 1" : "";
                if (!a.has(e + o)) return e + o;
                let i = 2,
                    r = "";
                for (; i <= 2e3 && (r = `${e} ${i}`, a.has(r));) i += 1;
                return r
            }

            function _() {
                return i.enabled("multiple_watchlists") && window.user && Boolean(window.user.is_pro)
            }

            function f(t, e, a, i) {
                return () => new Promise(((n, c) => {
                    (0, r.showRename)({
                        title: t,
                        initValue: e,
                        text: o.t(null, void 0, s(46187)) + ":",
                        maxLength: 128,
                        emojiPicker: !0,
                        onRename: ({
                            newValue: t,
                            dialogClose: e
                        }) => {
                            n(t), e(), i ? .()
                        }
                    }, a)
                }))
            }

            function L(t) {
                return t.replace("−", "-")
            }

            function I(t, e, s, o, i) {
                const r = function(t) {
                    const e = [],
                        s = [];
                    t.forEach(((t, e) => {
                        (0, d.isSeparatorItem)(t) && s.push(e)
                    }));
                    let a = 0;
                    s.forEach((s => {
                        e.push({
                            values: t.slice(a, s),
                            separator: t[s]
                        }), a = s + 1
                    }));
                    const o = s[s.length - 1],
                        i = t.slice(o + 1);
                    return i.length > 0 && e.push({
                        values: i,
                        separator: null
                    }), e
                }(e);
                return r.forEach((e => {
                        e.values.sort(((e, r) => {
                            if ("flag" === s) {
                                const t = (0, y.getMarkedSymbolsListServiceInstance)().getSymbolColor(e),
                                    s = (0, y.getMarkedSymbolsListServiceInstance)().getSymbolColor(r);
                                return (0, S.getSortByColorComparator)(o)(t, s)
                            }
                            const d = c.quoteSessionAdapters.get(t).getLastSymbolData(e),
                                m = c.quoteSessionAdapters.get(t).getLastSymbolData(r),
                                u = E(d),
                                h = E(m),
                                b = (t, e) => {
                                    if (!t || "flag" === s) return;
                                    var a;
                                    return "error" === t.status ? void 0 : i === n.TickerType.Description && "short_name" === s ? (a = t.values, (0, l.getTranslatedSymbolDescription)(a) || (0, p.safeShortName)(e)) : t.values[s]
                                },
                                T = b(d, e),
                                g = b(m, r);
                            return function(t, e) {
                                const s = -1 === e ? -1 / 0 : 1 / 0;
                                return (o, i, r, n) => {
                                    if ("rchp" !== t) {
                                        if (void 0 === o && void 0 === i) return 0;
                                        if (void 0 === o) return -e;
                                        if (void 0 === i) return e
                                    }
                                    switch (t) {
                                        case "short_name":
                                            return e * (o === i ? 0 : (0, a.ensure)(o) < (0, a.ensure)(i) ? -1 : 1);
                                        case "rchp":
                                            return r !== n ? r > n ? -1 : 1 : (r || (o = void 0), n || (i = void 0), C(o, i, e, s));
                                        case "last_price":
                                        case "change":
                                        case "change_percent":
                                            return C(o, i, e, s);
                                        case "volume":
                                            {
                                                const t = (0, a.ensure)(o) >= 1e100 ? s : Number(o),
                                                    r = (0, a.ensure)(i) >= 1e100 ? s : Number(i);
                                                return e * (t - r)
                                            }
                                        default:
                                            return (0, a.ensure)(o) > (0, a.ensure)(i) ? -1 : 1
                                    }
                                }
                            }(s, o)(T, g, u, h)
                        }))
                    })),
                    function(t) {
                        const e = [];
                        return t.forEach((({
                            values: t,
                            separator: s
                        }) => {
                            e.push(...t), null !== s && e.push(s)
                        })), e
                    }(r)
            }

            function E(t) {
                if (!t) return !1;
                const e = "pre_market" === t.values.current_session,
                    s = "post_market" === t.values.current_session;
                return e || s
            }

            function C(t, e, s, a) {
                let o = parseFloat(L(String(t))),
                    i = parseFloat(L(String(e)));
                return o = isNaN(o) ? a : o, i = isNaN(i) ? a : i, s * (o - i)
            }

            function v(t) {
                return "colored" === t.type ? t.name || (0, S.getColoredListTitle)(t.color) : t.name
            }

            function A(t, e) {
                return t === e || (0, p.safeShortName)(t) === e
            }

            function w(t) {
                return {
                    symbol: t.symbol,
                    side: t.side,
                    qty: t.qty,
                    avgPrice: t.avgPrice
                }
            }

            function D(t, e) {
                return t === e || void 0 !== t && void 0 !== e && (t.side === e.side && t.qty === e.qty && t.avgPrice === e.avgPrice && t.symbol === e.symbol)
            }

            function O(t) {
                const e = new Map;
                for (let s = 0; s < t.length; s++) {
                    const o = t[s].toUpperCase(),
                        i = (0, p.safeShortName)(o);
                    if (e.has(i)) {
                        const t = (0, a.ensureDefined)(e.get(i));
                        if (t.has(o) || t.has(i) || o === i) return !0;
                        t.add(o), e.set(i, t)
                    } else e.set(i, new Set([o]))
                }
                return !1
            }

            function M(t, e) {
                if (e.includes(t)) return t
            }

            function B(t, e, s) {
                const a = "next" === s;
                for (let s = t; a ? s < e.length : s >= 0; a ? s++ : s--)
                    if (!(0, d.isSeparatorItem)(e[s]) && s !== t) return e[s];
                for (let s = a ? 0 : e.length - 1; a ? s < t : s > t; a ? s++ : s--)
                    if (!(0, d.isSeparatorItem)(e[s])) return e[s]
            }

            function P(t) {
                t ? (0, u.trackEvent)("Watchlist", "Multi select", "Remove") : (0, u.trackEvent)("Watchlist", "Remove")
            }

            function k(t) {
                return o.t(null, {
                    plural: "Do you really want to delete {count} selected symbols?",
                    context: "symbols_and_drawings_count",
                    count: t,
                    replace: {
                        count: t.toString()
                    }
                }, s(54105))
            }

            function R(t) {
                return o.t(null, {
                    plural: "Do you really want to unflag {count} selected symbol?",
                    context: "symbols_and_drawings_count",
                    count: t,
                    replace: {
                        count: t.toString()
                    }
                }, s(464788))
            }
        },
        66889: (t, e, s) => {
            function a(t) {
                return e => t + "__" + e
            }
            s.d(e, {
                createActionTypeFactory: () => a
            })
        }
    }
]);