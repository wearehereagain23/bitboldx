"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [88741], {
        291066: (e, n, t) => {
            t.d(n, {
                isCFDSymbol: () => r,
                isStockSymbol: () => i
            });

            function r(e, n) {
                return !!n ? .includes("cfd") && ["commodity", "futures", "index", "stock", "fund"].includes(e)
            }

            function i(e, n) {
                return "stock" === e && void 0 !== n && !n.includes("cfd") && !n.includes("ndf")
            }
        },
        506649: (e, n, t) => {
            t.d(n, {
                combineProperty: () => i
            });
            var r = t(781567);

            function i(e, ...n) {
                const t = () => e(...n.map((e => e.value()))),
                    i = (0, r.createPrimitiveProperty)(t()),
                    u = () => i.setValue(t()),
                    o = {};
                for (const e of n) e.subscribe(o, u);
                return i.destroy = () => {
                    n.forEach((e => e.unsubscribeAll(o))), n.forEach((e => e.release()))
                }, i
            }
        },
        288789: (e, n, t) => {
            t.d(n, {
                combineProperty: () => o.combineProperty,
                createWVFromGetterAndSubscription: () => r.createWVFromGetterAndSubscription,
                createWVFromGetterAndSubscriptions: () => i.createWVFromGetterAndSubscriptions,
                createWVFromProperty: () => u.createWVFromProperty
            });
            var r = t(900210),
                i = t(582441),
                u = t(720727);
            t(781567);
            var o = t(506649)
        },
        900210: (e, n, t) => {
            t.d(n, {
                createWVFromGetterAndSubscription: () => i
            });
            var r = t(820028);

            function i(e, n) {
                const t = new r.WatchedValue(e()),
                    i = {};
                n.subscribe(i, (() => {
                    t.setValue(e())
                }));
                return t.readonly().spawn((() => n.unsubscribeAll(i)))
            }
        },
        720727: (e, n, t) => {
            t.d(n, {
                createWVFromProperty: () => i
            });
            var r = t(900210);

            function i(e) {
                return (0, r.createWVFromGetterAndSubscription)((() => e.value()), e)
            }
        },
        218778: (e, n, t) => {
            function r(e) {
                if (!e) return "";
                if (["NYSE ARCA & MKT", "AMEX"].includes(e)) return "NYSE Arca";
                if (["Cboe BZX"].includes(e)) return "Cboe One";
                if (["FTSEST"].includes(e)) return "FTSE ST";
                const n = /^(CME|COMEX|CBOT|NYMEX)_MINI$/.exec(e);
                return null !== n ? n[1] : e
            }
            t.d(n, {
                redefineExchangeName: () => r
            })
        },
        388741: (e, n, t) => {
            t.d(n, {
                actualSymbol: () => be,
                chartStyleStudyId: () => $,
                createSeriesFormatter: () => j,
                displayedSymbolExchange: () => pe,
                displayedSymbolName: () => me,
                extractLineToolSymbolFromSymbolInfo: () => ae,
                extractSymbolNameFromSymbolInfo: () => se,
                getChartStyleByResolution: () => L,
                getDefaultStyle: () => G,
                getLastUsedRawDataStyle: () => N,
                getLastUsedSingleValueBasedStyle: () => O,
                getLastUsedStyle: () => D,
                getSeriesDisplayErrorWV: () => xe,
                getSeriesPriceFormattingState: () => X,
                getSourceForEconomySymbol: () => ye,
                getSymbolDelaySeconds: () => Te,
                getSymbolExchange: () => Ce,
                getTranslatedChartStyleName: () => k,
                hasVolume: () => Me,
                isCloseBasedSymbol: () => _e,
                isConvertedToOtherCurrency: () => J,
                isConvertedToOtherUnit: () => te,
                isEconomicSymbol: () => Fe,
                isFutureContinuousSymbolWithBackajustment: () => ke,
                isFuturesContractSymbol: () => Ee,
                isMeasureUnitSymbol: () => ge,
                isPriceSourceStyle: () => H,
                isRangeBasedStyle: () => x,
                isRangeStyle: () => A,
                isRawDataStyle: () => R,
                isRegularSessionId: () => ve,
                isSingleValueBasedStyle: () => P,
                isSpreadSymbolWithManyLegs: () => Ve,
                isStyleSupportedForReplay: () => I,
                isTimeBasedStyle: () => w,
                isValidStyle: () => U,
                measureUnitId: () => he,
                preparePriceAxisProperties: () => Y,
                proSymbol: () => Se,
                setLastUsedRawDataStyle: () => B,
                setLastUsedStyle: () => W,
                styleChangeRequiresRestart: () => T,
                symbolBaseCurrency: () => Z,
                symbolCurrency: () => z,
                symbolCurrencyConvertible: () => q,
                symbolHasEconomicEvents: () => le,
                symbolHasElectronicSession: () => ue,
                symbolHasPreOrPostMarket: () => ie,
                symbolHasSeveralSessions: () => oe,
                symbolOriginalCurrency: () => K,
                symbolOriginalUnit: () => ne,
                symbolTitle: () => fe,
                symbolTitleSeparator: () => de,
                symbolToSaveInState: () => ce,
                symbolUnit: () => ee,
                symbolUnitConvertibleGroupsIfExist: () => re
            });
            var r = t(444372),
                i = t(62802),
                u = t(638456),
                o = t(519073),
                l = t(870855),
                s = t(477786),
                a = t(89831),
                c = t(931924),
                d = t(51196),
                y = t(722652),
                f = t(291066),
                m = t(68777),
                p = t(288789),
                b = t(218778);
            const S = c.enabled("pay_attention_to_ticker_not_symbol"),
                v = c.enabled("uppercase_instrument_names"),
                _ = c.enabled("charting_library_single_symbol_request"),
                g = c.enabled("use_ticker_on_symbol_info_update"),
                h = c.enabled("hide_object_tree_and_price_scale_exchange_label"),
                M = [4, 5, 6, 7, 8],
                F = [4, 5, 6, 7, 11],
                V = [0, 1, 9, 19, 2, 14, 15, 3, 16, 10, 8, 12, 13, 18, 17, 20],
                C = [2, 14, 15, 10, 3, 13, 18];

            function k(e) {
                return {
                    0: r.t(null, void 0, t(527377)),
                    1: r.t(null, void 0, t(745054)),
                    2: r.t(null, void 0, t(903554)),
                    14: r.t(null, void 0, t(409394)),
                    15: r.t(null, void 0, t(869217)),
                    3: r.t(null, void 0, t(534456)),
                    16: r.t(null, void 0, t(99906)),
                    9: r.t(null, void 0, t(913459)),
                    10: r.t(null, void 0, t(259213)),
                    12: r.t(null, void 0, t(498236)),
                    13: r.t(null, void 0, t(655761)),
                    4: r.t(null, void 0, t(188130)),
                    7: r.t(null, void 0, t(743588)),
                    5: r.t(null, void 0, t(383490)),
                    6: r.t(null, void 0, t(276519)),
                    11: r.t(null, void 0, t(855169)),
                    8: r.t(null, void 0, t(863876)),
                    17: r.t(null, void 0, t(292763)),
                    18: r.t(null, void 0, t(617809)),
                    19: r.t(null, void 0, t(193722)),
                    20: r.t(null, void 0, t(383298)),
                    21: r.t(null, void 0, t(800886))
                }[e]
            }

            function E(e) {
                return -1 !== M.indexOf(e)
            }

            function x(e) {
                return -1 !== F.indexOf(e)
            }

            function T(e, n) {
                return !A(e) && !A(n) && !(e === n || !E(e) && !E(n))
            }

            function A(e) {
                return 11 === e
            }

            function w(e) {
                return -1 !== V.indexOf(e)
            }

            function I(e) {
                return 8 !== e && 17 !== e && 18 !== e && 20 !== e && w(e)
            }

            function U(e) {
                return x(e) || w(e)
            }

            function P(e) {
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

            function R(e) {
                return !l.SYMBOL_STRING_DATA[e]
            }

            function W(e, n) {
                U(e) && (11 !== e && i.setValue("chart.lastUsedStyle", e), R(e) && B(e), _e(n) && P(e) && i.setValue("chart.lastUsedSingleValueBasedStyle", e))
            }

            function B(e) {
                i.setValue("chart.rawDataStyle", e)
            }

            function D() {
                const e = i.getInt("chart.lastUsedStyle");
                return void 0 === e ? 1 : e
            }

            function O() {
                const e = i.getInt("chart.lastUsedSingleValueBasedStyle");
                return void 0 === e ? 14 : e
            }

            function N() {
                return i.getInt("chart.rawDataStyle", 1)
            }

            function G(e) {
                return e ? 11 : 1
            }

            function L(e, n) {
                const t = A(n),
                    r = s.Interval.isRange(e);
                return !t && r ? G(!0) : t && !r ? G(!1) : n
            }

            function $(e, n) {
                const t = l.SYMBOL_STRING_DATA[e];
                return void 0 === t ? null : n ? `${t.type}-${t.basicStudyVersion}` : t.type
            }

            function Y(e) {
                const n = e.priceAxisProperties,
                    t = n.lockScale.value(),
                    r = 6 === e.style.value();
                (r || t) && (n.log.setValue(!1), n.percentage.setValue(!1)), n.logDisabled.setValue(!(!r && !t)), n.percentageDisabled.setValue(!(!r && !t))
            }

            function H(e) {
                return C.includes(e)
            }

            function X(e, n = "default", t = !1) {
                let r, i, u, o = 100,
                    l = 1;
                if ("default" === n) null != e && (({
                    pricescale: o,
                    minmov: l,
                    minmove2: i,
                    fractional: r
                } = e), u = e.variable_tick_size || void 0);
                else {
                    let e = n.split(",");
                    3 !== e.length && (e = ["100", "1", "false"]), o = parseInt(e[0]), l = parseInt(e[1]), r = "true" === e[2]
                }
                return t && (l = 1), {
                    priceScale: o,
                    minMove: l,
                    fractional: r,
                    minMove2: i,
                    variableMinTick: u,
                    ignoreMinMove: t
                }
            }

            function j(e, n, t = !1) {
                const {
                    priceScale: r,
                    minMove: i,
                    fractional: u,
                    minMove2: o,
                    variableMinTick: l
                } = X(e, n, t);
                if (null != e) {
                    const s = e.format;
                    if ("default" === n && "volume" === s) return new d.VolumeFormatter({
                        precision: 2
                    });
                    if ("percent" === s) return new y.PercentageFormatter({
                        priceScale: r,
                        minMove: i,
                        fractional: u,
                        minMove2: o,
                        variableMinTick: l,
                        ignoreMinMove: t
                    })
                }
                return new a.PriceFormatter({
                    priceScale: r,
                    minMove: i,
                    fractional: u,
                    minMove2: o,
                    variableMinTick: l,
                    ignoreMinMove: t
                })
            }

            function q(e) {
                return null !== e && !(0, o.isSpread)(e.type)
            }

            function z(e, n, t) {
                if (null === e) return null;
                const r = !n || t ? e.currency_id : e.currency_code;
                return void 0 === r || "" === r || "pct" === r ? null : r
            }

            function K(e, n) {
                const t = n ? e.original_currency_code : e.original_currency_id;
                return "pct" === t ? null : t ? ? z(e, n)
            }

            function Z(e) {
                return e.base_currency_id || null
            }

            function J(e) {
                if (null === e || !q(e)) return !1;
                const n = K(e);
                return null !== n && n !== z(e)
            }

            function Q(e, n) {
                return n && null !== e && !(0, o.isSpread)(e.type)
            }

            function ee(e, n) {
                if (null === e || !n) return null;
                const t = e.unit_id;
                return void 0 === t || "" === t ? null : t
            }

            function ne(e, n) {
                return n ? e.original_unit_id || ee(e, n) : null
            }

            function te(e, n) {
                return !(null === e || !Q(e, n)) && (void 0 !== e.original_unit_id && e.original_unit_id !== e.unit_id)
            }

            function re(e, n) {
                return null !== e && Q(e, n) ? e.unit_conversion_types || null : []
            }

            function ie(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.some((e => "premarket" === e.id || "postmarket" === e.id))
            }

            function ue(e) {
                return null !== e && void 0 !== e.subsessions && (e.subsessions.some((e => "regular" === e.id)) && e.subsessions.some((e => "us_regular" === e.id)))
            }

            function oe(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.filter((e => !e.private)).length > 1
            }

            function le(e) {
                return null !== e && ((0, o.isForexSymbol)(e.type) || (0, f.isCFDSymbol)(e.type, e.typespecs) || (0, o.hasCryptoTypespec)(e.typespecs || []))
            }

            function se(e, n, t, r) {
                let i = e && (t && e.pro_name || e.full_name || e.name);
                return _ && n ? i = n : (g || !r && S) && e && e.ticker && (i = e.ticker), v && i && (i = i.toUpperCase()), i
            }

            function ae(e, n) {
                return se(e, null, !0, !0) || n
            }

            function ce(e, n) {
                return e ? e.ticker ? ? e.pro_name ? ? n : n
            }
            const de = "·";

            function ye(e, n) {
                return Fe(e) ? e.source2 ? .description ? ? null : null
            }

            function fe(e, n, t = "exchange") {
                const r = ye(e) ? ? e[t];
                return n || h ? e.name : `${e.name} ${de} ${r}`
            }

            function me(e) {
                let n = e && (function(e) {
                    return (0, o.isFutures)(e.type) && e.front_contract || null
                }(e) || e.name) || "";
                return n.length > 40 && (n = n.substring(0, 37) + "..."), n.trim()
            }

            function pe(e) {
                const n = e ? e.exchange : "";
                return v ? n.toUpperCase() : n
            }

            function be(e, n) {
                return null !== e ? e.full_name : n
            }

            function Se(e, n) {
                return e ? .pro_name ? ? n
            }

            function ve(e, n) {
                return ["stock", "fund", "index", "dr"].includes(n.type) && "regular" === e || (0, o.isFutures)(n.type) && "us_regular" === e
            }

            function _e(e) {
                return "c" === e ? .visible_plots_set
            }

            function ge(e) {
                return null !== e && ("unit" === e.measure && null !== he(e))
            }

            function he(e) {
                return e ? .value_unit_id ? ? null
            }

            function Me(e) {
                return "ohlcv" === e.visible_plots_set
            }

            function Fe(e) {
                return null !== e && (0, o.isEconomicSymbol)(e.type)
            }

            function Ve(e) {
                return function(e) {
                    return null !== e && (0, o.isSpread)(e.type)
                }(e) && (e ? .legs ? ? []).length > 1
            }

            function Ce(e) {
                const n = ye(e);
                if (null !== n) return n;
                return (0, u.onWidget)() || (0, o.isForexSymbol)(e.type) ? e.exchange : (0, b.redefineExchangeName)(e.listed_exchange)
            }

            function ke(e) {
                return null !== e && (0, o.isFutures)(e.type) && Boolean(e.has_backadjustment && e.typespecs ? .includes("continuous"))
            }

            function Ee(e) {
                return null !== e && (0, o.isFutures)(e.type) && !Boolean(e.typespecs ? .includes("continuous"))
            }

            function xe(e) {
                return (0, m.combine)(((n, t) => {
                    switch (n) {
                        case 4:
                            {
                                const n = e.seriesErrorMessage();
                                return null !== n && ("resolution_not_entitled" === n || "custom_resolution" === n || "seconds_not_entitled" === n || "ticks_not_entitled" === n || n.startsWith("study_not_auth:")) ? null : {
                                    type: "invalid_symbol"
                                }
                            }
                        case 13:
                            {
                                const n = e.seriesErrorMessage();
                                return null === n ? null : {
                                    type: "calculations_error",
                                    errorMessage: n
                                }
                            }
                        case 14:
                            {
                                const n = e.unsupportedResolutionState().value();
                                return null === n ? null : {
                                    type: "unsupported_resolution",
                                    reason: n.reason
                                }
                            }
                        case 1:
                        case 2:
                            return null;
                        default:
                            if (t) return {
                                type: "no_data"
                            }
                    }
                    return null
                }), e.statusWV().weakReference(), (0, p.createWVFromGetterAndSubscription)((() => !e.bars().size() && !e.isInReplay().value()), e.dataEvents().dataUpdated()).ownership())
            }

            function Te(e) {
                return Math.max(0, e ? .delay ? ? 0)
            }
        }
    }
]);