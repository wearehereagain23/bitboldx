"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [134], {
        273359: (e, i, s) => {
            s.d(i, {
                economyIndicatorDialogController: () => l
            });
            var t = s(481251),
                o = s(167653),
                n = s(584317);
            class r extends n.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                async show(e) {
                    const i = e ? .symbol ? e.symbol : o.linking.proSymbol.value(),
                        s = await this._loadModule();
                    this._getDialog(s, { ...e,
                        symbol: i
                    }).show()
                }
                hide() {
                    this._dialog ? .hide()
                }
                _getDialog(e, i) {
                    return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new e.EconomyIndicatorDialogRenderer(i), this._dialog.visible().subscribe(this._subscribe), this._dialog
                }
                _loadModule() {
                    return Promise.all([s.e(92832), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(38752), s.e(67780), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(98158), s.e(71450), s.e(73425), s.e(50874), s.e(65743), s.e(20563), s.e(19365), s.e(79317), s.e(84587), s.e(51513), s.e(93015), s.e(34943), s.e(27321), s.e(19175), s.e(32950), s.e(78412), s.e(72104), s.e(65786), s.e(74480), s.e(43334), s.e(36378), s.e(53871), s.e(82321), s.e(90345), s.e(26312), s.e(12831), s.e(91636), s.e(89327), s.e(37556), s.e(94924), s.e(95268), s.e(11715), s.e(72988), s.e(52023), s.e(22200), s.e(12087), s.e(11366)]).then(s.bind(s, 274170))
                }
            }
            const l = (0, t.default)((() => new r))
        },
        57761: (e, i, s) => {
            s.d(i, {
                OptionsDialogController: () => n
            });
            var t = s(584317);
            let o;
            class n extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return o || (o = new n), o
                }
                _load(e) {
                    return Promise.all([s.e(66020), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(38752), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(98158), s.e(71450), s.e(90579), s.e(73425), s.e(20563), s.e(19365), s.e(67691), s.e(76052), s.e(80259), s.e(14391), s.e(51513), s.e(34943), s.e(40887), s.e(66113), s.e(71803), s.e(27321), s.e(50575), s.e(98412), s.e(27702), s.e(55033), s.e(10299), s.e(72457), s.e(10844), s.e(78836), s.e(65970), s.e(78412), s.e(21639), s.e(97827), s.e(13556), s.e(14405), s.e(51727), s.e(26558), s.e(29416), s.e(82321), s.e(91636), s.e(16805), s.e(13889), s.e(11715), s.e(60346), s.e(15613), s.e(72988), s.e(58772), s.e(35624), s.e(64198)]).then(s.bind(s, 626785)).then((i => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.OptionsDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog)))
                }
            }
        },
        254526: (e, i, s) => {
            s.d(i, {
                SYMBOL_TYPE_BLACK_LIST: () => t
            });
            const t = new Set(["spread", "economic"])
        },
        250378: (e, i, s) => {
            s.d(i, {
                BadRequestErrorResponse: () => o
            });
            var t = s(867023);
            class o extends t.ErrorResponse {
                constructor(e) {
                    super(e), this.name = "BadRequestError", e.error ? this.message = e.error : this.message = "unknown error"
                }
            }
        },
        729030: (e, i, s) => {
            s.d(i, {
                getSymbolData: () => a
            });
            var t = s(803912),
                o = s(438874),
                n = s(250378),
                r = s(685503),
                l = s(159954);

            function a(e, i, s, a, d = !0, c = !1) {
                const h = s.join(","),
                    u = (0, o.getSymbolDataUrl)(i, h, a, d, c),
                    b = {
                        signal: e,
                        method: "GET",
                        credentials: "include",
                        headers: {
                            Accept: "application/json"
                        }
                    };
                return (0, t.fetch)(u, b, {
                    logOnErrorStatus: !1
                }).then((e => {
                    if (400 === e.status) {
                        const {
                            status: i,
                            statusText: s
                        } = e;
                        return e.json().then((e => {
                            const t = e.errmsg;
                            throw new n.BadRequestErrorResponse({
                                status: i,
                                statusText: s,
                                error: t
                            })
                        }))
                    }
                    if (404 === e.status) {
                        const {
                            status: i,
                            statusText: s
                        } = e;
                        return e.json().then((t => {
                            if ("symbol_not_exists" === t.code) {
                                const e = t.errmsg;
                                throw new l.SymbolDoesNotExistErrorResponse({
                                    status: i,
                                    statusText: s,
                                    error: e
                                })
                            }
                            throw new r.HttpErrorResponse(e)
                        }))
                    }
                    if (e.ok) return e.json().then((e => e));
                    throw new r.HttpErrorResponse(e)
                }))
            }
        },
        159954: (e, i, s) => {
            s.d(i, {
                SymbolDoesNotExistErrorResponse: () => o
            });
            var t = s(867023);
            class o extends t.ErrorResponse {
                constructor(e) {
                    super(e), this.name = "SymbolDoesNotExistError", this.message = e.error || "symbol does not exist"
                }
            }
        },
        438874: (e, i, s) => {
            function t() {
                return window.SCREENER_HOST || "https://scanner.tradingview.com"
            }

            function o(e, i) {
                const s = t();
                return i ? `${s}/${i}/` : 1 === e.length ? `${s}/${e[0]}/` : `${s}/global/`
            }

            function n(e, i, s, o, n) {
                const r = t(),
                    l = {
                        symbol: e,
                        fields: i
                    };
                o && (l.no_404 = "true"), n && (l.price_conversion = "disabled"), s && (l["label-product"] = s);
                const a = new URL(`${r}/symbol`);
                return Object.keys(l).forEach((e => {
                    a.searchParams.append(e, l[e])
                })), a.toString()
            }

            function r(e, i) {
                return `${t()}/enum?id=${e}&lang=${i||window.language||"en"}`
            }

            function l(e, i) {
                return `${t()}/enum/ordered?id=${e}&lang=${i||window.language||"en"}`
            }
            s.d(i, {
                getBackendUrl: () => o,
                getEnumOrderedRegistryUrl: () => l,
                getEnumRegistryUrl: () => r,
                getSymbolDataUrl: () => n
            })
        },
        163482: (e, i, s) => {
            s.d(i, {
                TECHNICALS_QS_FIELDS: () => t,
                TECHNICALS_SCREENER_COLUMNS: () => a,
                requiredMAColumns: () => r,
                requiredOscColumns: () => n,
                requiredPivotsColumns: () => l,
                requiredRecommendColumns: () => o
            });
            const t = ["type", "listed_exchange", "pricescale", "typespecs", "pro_name", "short_name"],
                o = ["Recommend.Other", "Recommend.All", "Recommend.MA"],
                n = ["RSI", "Stoch.K", "CCI20", "ADX", "AO", "Mom", "MACD.macd", "Stoch.RSI.K", "W.R", "BBPower", "UO"],
                r = ["EMA10", "SMA10", "EMA20", "SMA20", "EMA30", "SMA30", "EMA50", "SMA50", "EMA100", "SMA100", "EMA200", "SMA200", "Ichimoku.BLine", "VWMA", "HullMA9"],
                l = ["Pivot.M.Classic.R3", "Pivot.M.Classic.R2", "Pivot.M.Classic.R1", "Pivot.M.Classic.Middle", "Pivot.M.Classic.S1", "Pivot.M.Classic.S2", "Pivot.M.Classic.S3", "Pivot.M.Fibonacci.R3", "Pivot.M.Fibonacci.R2", "Pivot.M.Fibonacci.R1", "Pivot.M.Fibonacci.Middle", "Pivot.M.Fibonacci.S1", "Pivot.M.Fibonacci.S2", "Pivot.M.Fibonacci.S3", "Pivot.M.Camarilla.R3", "Pivot.M.Camarilla.R2", "Pivot.M.Camarilla.R1", "Pivot.M.Camarilla.Middle", "Pivot.M.Camarilla.S1", "Pivot.M.Camarilla.S2", "Pivot.M.Camarilla.S3", "Pivot.M.Woodie.R3", "Pivot.M.Woodie.R2", "Pivot.M.Woodie.R1", "Pivot.M.Woodie.Middle", "Pivot.M.Woodie.S1", "Pivot.M.Woodie.S2", "Pivot.M.Woodie.S3", "Pivot.M.Demark.R1", "Pivot.M.Demark.Middle", "Pivot.M.Demark.S1"],
                a = [...o, ...n, ...r, ...l]
        },
        719885: (e, i, s) => {
            s.d(i, {
                TechnicalsDialogController: () => d
            });
            var t = s(167653),
                o = s(584317),
                n = s(729030),
                r = s(254526),
                l = s(163482);
            let a;
            class d extends o.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                async show(e) {
                    const i = e ? .symbol ? e.symbol : t.linking.proSymbol.value();
                    if (e ? .snapshot) {
                        const {
                            snapshot: s
                        } = e, t = await this._loadModule();
                        this._getDialog(t, { ...e,
                            symbol: i,
                            ...s,
                            exchange: s.listed_exchange
                        }).show()
                    } else {
                        const t = async () => {
                                const {
                                    snapshoter: e
                                } = await s.e(51030).then(s.bind(s, 795394));
                                return e().getSnapshot(i, new Set(l.TECHNICALS_QS_FIELDS))
                            },
                            [o, n] = await Promise.all([this._loadModule(), t()]);
                        if ("error" === n.status) return void this._getDialog(o, { ...e,
                            symbol: i
                        }).show();
                        this._getDialog(o, { ...e,
                            symbol: i,
                            ...n.values,
                            exchange: n.values.listed_exchange
                        }).show()
                    }
                }
                async canBeShown(e) {
                    const i = e || t.linking.proSymbol.value();
                    if (!i) return !1;
                    const o = new Set([...l.TECHNICALS_QS_FIELDS, "description"]),
                        a = await (async () => {
                            const {
                                snapshoter: e
                            } = await s.e(51030).then(s.bind(s, 795394));
                            return e().getSnapshot(i, o)
                        })();
                    if ("error" === a.status) return !1;
                    const {
                        values: {
                            type: d,
                            listed_exchange: c,
                            description: h
                        }
                    } = a;
                    if (!r.SYMBOL_TYPE_BLACK_LIST.has(d)) try {
                        const e = await (0, n.getSymbolData)(null, i, ["Recommend.All"]);
                        return Boolean(e && 0 !== Object.keys(e).length && h && c && d)
                    } catch (e) {
                        return !1
                    }
                    return !1
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return a || (a = new d), a
                }
                _getDialog(e, i) {
                    return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new e.TechnicalsDialogRenderer(i), this._dialog.visible().subscribe(this._subscribe), this._dialog
                }
                _loadModule() {
                    return Promise.all([s.e(7056), s.e(18883), s.e(98185), s.e(46195), s.e(15371), s.e(32937), s.e(83439), s.e(61681), s.e(98933), s.e(38752), s.e(25563), s.e(97540), s.e(72232), s.e(98158), s.e(71450), s.e(39759), s.e(50874), s.e(20563), s.e(19365), s.e(51513), s.e(34943), s.e(27321), s.e(30869), s.e(88620), s.e(59546), s.e(78412), s.e(21639), s.e(76848), s.e(45512), s.e(23399), s.e(28828), s.e(5439), s.e(82321), s.e(37556), s.e(72988), s.e(92161), s.e(71138)]).then(s.bind(s, 502410))
                }
            }
        },
        589026: (e, i, s) => {
            s.d(i, {
                BondYieldCurveDialogController: () => n
            });
            var t = s(584317);
            let o;
            class n extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return o || (o = new n), o
                }
                _load(e) {
                    return Promise.all([s.e(86007), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(38752), s.e(25563), s.e(97540), s.e(72232), s.e(71450), s.e(39759), s.e(90579), s.e(52186), s.e(20563), s.e(19365), s.e(51513), s.e(34943), s.e(84712), s.e(27321), s.e(78412), s.e(80735), s.e(84030), s.e(21639), s.e(15169), s.e(53271), s.e(87535), s.e(34366), s.e(14673), s.e(82321), s.e(11715), s.e(72988), s.e(15678)]).then(s.bind(s, 296821)).then((i => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.BondYieldCurveDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog)))
                }
            }
        },
        770934: (e, i, s) => {
            s.d(i, {
                AnalysisDialogController: () => n
            });
            var t = s(584317);
            let o;
            class n extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return o || (o = new n), o
                }
                _load(e) {
                    return Promise.all([s.e(3963), s.e(78152), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(19190), s.e(38752), s.e(67780), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(98158), s.e(71450), s.e(39759), s.e(90579), s.e(52186), s.e(50874), s.e(65743), s.e(20563), s.e(19365), s.e(79317), s.e(67691), s.e(84587), s.e(51513), s.e(93015), s.e(34943), s.e(84712), s.e(40887), s.e(66113), s.e(71803), s.e(27321), s.e(19175), s.e(50575), s.e(30869), s.e(88620), s.e(19715), s.e(10299), s.e(96908), s.e(78412), s.e(80735), s.e(84030), s.e(21639), s.e(15377), s.e(83732), s.e(58875), s.e(72104), s.e(16570), s.e(65786), s.e(74480), s.e(53271), s.e(99796), s.e(28158), s.e(43334), s.e(72725), s.e(86432), s.e(21882), s.e(87535), s.e(46213), s.e(38883), s.e(82321), s.e(90345), s.e(26312), s.e(12831), s.e(39372), s.e(37556), s.e(13889), s.e(94924), s.e(95268), s.e(11715), s.e(72988), s.e(26508), s.e(35207), s.e(53237), s.e(13792), s.e(73902), s.e(52023), s.e(22200), s.e(58207)]).then(s.bind(s, 475073)).then((i => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.AnalysisDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog)))
                }
            }
        },
        713931: (e, i, s) => {
            s.d(i, {
                hideDetailsDialogs: () => u
            });
            var t = s(57761),
                o = s(719885),
                n = s(988534),
                r = s(316478),
                l = s(770934),
                a = s(589026),
                d = s(858554),
                c = s(273359),
                h = s(890223);

            function u(e) {
                "forecast" !== e && function() {
                    const e = r.ForecastDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "technicals" !== e && function() {
                    const e = o.TechnicalsDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "financials" !== e && function() {
                    const e = n.FinancialsDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "options" !== e && function() {
                    const e = t.OptionsDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "analysis" !== e && function() {
                    const e = l.AnalysisDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "bond-yield-curve" !== e && function() {
                    const e = a.BondYieldCurveDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "seasonals" !== e && function() {
                    const e = d.SeasonalsDialogController.getInstance();
                    e.visible() && e.hide()
                }(), "economy-indicator" !== e && function() {
                    const e = (0, c.economyIndicatorDialogController)();
                    e.visible() && e.hide()
                }(), "stock-bonds" !== e && function() {
                    const e = (0, h.stockBondsDialogController)();
                    e.visible() && e.hide()
                }()
            }
        },
        988534: (e, i, s) => {
            s.d(i, {
                FinancialsDialogController: () => n
            });
            var t = s(584317);
            let o;
            class n extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return o || (o = new n), o
                }
                _load(e) {
                    return Promise.all([s.e(3963), s.e(47977), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(19190), s.e(38752), s.e(67780), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(87833), s.e(98158), s.e(71450), s.e(39759), s.e(90579), s.e(52186), s.e(50874), s.e(65743), s.e(20563), s.e(19365), s.e(67691), s.e(84587), s.e(14391), s.e(51513), s.e(93015), s.e(34943), s.e(40887), s.e(44535), s.e(66113), s.e(71803), s.e(27321), s.e(19175), s.e(50575), s.e(13485), s.e(30869), s.e(88620), s.e(69965), s.e(11069), s.e(19715), s.e(10299), s.e(51979), s.e(96908), s.e(79487), s.e(78412), s.e(80735), s.e(84030), s.e(21639), s.e(15377), s.e(37463), s.e(83732), s.e(58875), s.e(16570), s.e(65786), s.e(15169), s.e(53271), s.e(99796), s.e(28158), s.e(93031), s.e(72725), s.e(64673), s.e(21882), s.e(8670), s.e(82321), s.e(12831), s.e(39372), s.e(37556), s.e(13889), s.e(94924), s.e(11715), s.e(72988), s.e(26508), s.e(35207), s.e(53237), s.e(73902), s.e(99235), s.e(24878)]).then(s.bind(s, 843618)).then((i => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.FinancialsDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog)))
                }
            }
        },
        700134: (e, i, s) => {
            s.d(i, {
                showFinancialsDialog: () => n
            });
            var t = s(988534),
                o = s(713931);

            function n(e) {
                t.FinancialsDialogController.getInstance().show({ ...e,
                    onOpen: () => {
                        (0, o.hideDetailsDialogs)("financials")
                    }
                })
            }
        },
        316478: (e, i, s) => {
            s.d(i, {
                ForecastDialogController: () => r
            });
            var t = s(584317),
                o = s(167653);
            let n;
            class r extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                async canBeShown(e) {
                    const i = e || o.linking.proSymbol.value(),
                        t = new Set(["recommendation_mark", "pro_name"]),
                        n = await (async () => {
                            const {
                                snapshoter: e
                            } = await s.e(62495).then(s.bind(s, 960669));
                            return e().getSnapshot(i, t)
                        })();
                    return !("error" === n.status || !n.values.recommendation_mark)
                }
                static getInstance() {
                    return n || (n = new r), n
                }
                _load(e) {
                    return Promise.all([s.e(3963), s.e(9866), s.e(18883), s.e(98185), s.e(46195), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(19190), s.e(38752), s.e(25563), s.e(97540), s.e(72232), s.e(98158), s.e(71450), s.e(39759), s.e(50874), s.e(20563), s.e(19365), s.e(67691), s.e(80259), s.e(51513), s.e(93015), s.e(34943), s.e(3579), s.e(40887), s.e(27321), s.e(30869), s.e(88620), s.e(19715), s.e(59546), s.e(10299), s.e(78412), s.e(80735), s.e(21639), s.e(15377), s.e(58875), s.e(76848), s.e(65786), s.e(28158), s.e(41941), s.e(72725), s.e(23399), s.e(2167), s.e(15150), s.e(82321), s.e(12831), s.e(37556), s.e(11715), s.e(72988), s.e(26508), s.e(35207), s.e(53237), s.e(92161), s.e(85080)]).then(s.bind(s, 113564)).then((i => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.ForecastDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog)))
                }
            }
        },
        858554: (e, i, s) => {
            s.d(i, {
                SeasonalsDialogController: () => n
            });
            var t = s(584317);
            let o;
            class n extends t.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                static getInstance() {
                    return o || (o = new n), o
                }
                async _load(e) {
                    const i = await Promise.all([s.e(98440), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(38752), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(71450), s.e(90579), s.e(20563), s.e(19365), s.e(67691), s.e(14391), s.e(51513), s.e(34943), s.e(66113), s.e(71803), s.e(27321), s.e(50575), s.e(55033), s.e(78836), s.e(78412), s.e(18639), s.e(21639), s.e(7500), s.e(34366), s.e(51354), s.e(82321), s.e(12831), s.e(91636), s.e(12210), s.e(13889), s.e(11715), s.e(60346), s.e(72988), s.e(38639)]).then(s.bind(s, 806210));
                    return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.SeasonalsDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog
                }
            }
        },
        890223: (e, i, s) => {
            s.d(i, {
                stockBondsDialogController: () => r
            });
            var t = s(481251),
                o = s(584317);
            class n extends o.DialogRenderer {
                constructor() {
                    super(...arguments), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
                show(e) {
                    this._load(e).then((e => e.show()))
                }
                hide() {
                    this._dialog ? .hide()
                }
                async _load(e) {
                    const i = await Promise.all([s.e(46996), s.e(74963), s.e(18883), s.e(98185), s.e(46195), s.e(92537), s.e(15371), s.e(32937), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(38752), s.e(67780), s.e(25563), s.e(97540), s.e(72232), s.e(78894), s.e(87833), s.e(98158), s.e(66032), s.e(39759), s.e(90579), s.e(50874), s.e(65743), s.e(20563), s.e(79317), s.e(51513), s.e(93015), s.e(34943), s.e(3579), s.e(71803), s.e(27321), s.e(61667), s.e(30869), s.e(99665), s.e(93853), s.e(88620), s.e(20610), s.e(91659), s.e(78412), s.e(21639), s.e(75674), s.e(61271), s.e(82321), s.e(90345), s.e(26312), s.e(37556), s.e(95268), s.e(72988), s.e(9887), s.e(18675), s.e(37644), s.e(52068), s.e(67884)]).then(s.bind(s, 89323));
                    return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new i.StockBondsDialogRenderer(e), this._dialog.visible().subscribe(this._subscribe), this._dialog
                }
            }
            const r = (0, t.default)((() => new n))
        }
    }
]);