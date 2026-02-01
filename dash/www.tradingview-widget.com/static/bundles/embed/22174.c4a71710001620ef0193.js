(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [22174, 54620], {
        757554: e => {
            e.exports = {
                logo: "logo-PsAlMQQF",
                hidden: "hidden-PsAlMQQF",
                xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-PsAlMQQF",
                xxxsmall: "xxxsmall-PsAlMQQF",
                xxsmall: "xxsmall-PsAlMQQF",
                xsmall: "xsmall-PsAlMQQF",
                small: "small-PsAlMQQF",
                medium: "medium-PsAlMQQF",
                large: "large-PsAlMQQF",
                xlarge: "xlarge-PsAlMQQF",
                xxlarge: "xxlarge-PsAlMQQF",
                xxxlarge: "xxxlarge-PsAlMQQF",
                skeleton: "skeleton-PsAlMQQF",
                letter: "letter-PsAlMQQF"
            }
        },
        116313: e => {
            e.exports = {
                wrapper: "wrapper-TJ9ObuLF",
                animated: "animated-TJ9ObuLF",
                pulsation: "pulsation-TJ9ObuLF"
            }
        },
        50198: e => {
            e.exports = {}
        },
        793418: e => {
            e.exports = {
                container: "container-u7Ufi_N7",
                leftSlot: "leftSlot-u7Ufi_N7",
                rightSlot: "rightSlot-u7Ufi_N7",
                rightSlotSeparator: "rightSlotSeparator-u7Ufi_N7"
            }
        },
        890599: e => {
            e.exports = {
                marketCount: "marketCount-uUQcLOHR",
                wrap: "wrap-uUQcLOHR",
                globeWrap: "globeWrap-uUQcLOHR",
                globe: "globe-uUQcLOHR",
                flagWrap: "flagWrap-uUQcLOHR",
                singleFlag: "singleFlag-uUQcLOHR",
                endIcon: "endIcon-uUQcLOHR"
            }
        },
        414911: e => {
            e.exports = {
                stack: "stack-L2E26Swf",
                "stack--xxxsmall": "stack--xxxsmall-L2E26Swf",
                "stack--xsmall": "stack--xsmall-L2E26Swf"
            }
        },
        173777: (e, a, t) => {
            "use strict";
            t.d(a, {
                SEPARATOR_PREFIX: () => n,
                isSeparatorItem: () => r
            });
            const n = "###";

            function r(e) {
                return e.startsWith(n)
            }
        },
        884566: (e, a, t) => {
            "use strict";
            t.d(a, {
                CircleLogo: () => l,
                hiddenCircleLogoClass: () => i
            });
            var n = t(50959),
                r = t(842060),
                o = t(757554);
            const i = t.n(o)().hidden;

            function l(e) {
                const a = (0, r.isCircleLogoWithUrlProps)(e),
                    [t, o] = (0, n.useState)(0),
                    i = (0, n.useRef)(null),
                    l = (0, r.getStyleClasses)(e.size, t, e.className),
                    s = e.alt ? ? e.title ? ? "",
                    u = a ? s[0] : e.placeholderLetter;
                return (0, n.useEffect)((() => o(i.current ? .complete ? ? !a ? 2 : 1)), [a]), a && 3 !== t ? n.createElement("img", {
                    ref: i,
                    className: l,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: s,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => o(2),
                    onError: () => o(3),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : n.createElement("span", {
                    className: l,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }, u)
            }
        },
        842060: (e, a, t) => {
            "use strict";
            t.d(a, {
                getStyleClasses: () => s,
                isCircleLogoWithUrlProps: () => u
            });
            var n = t(497754),
                r = t.n(n),
                o = t(548729),
                i = t(757554),
                l = t.n(i);

            function s(e, a = 2, t) {
                return r()(l().logo, l()[e], t, 0 === a || 1 === a ? r()(o.skeletonTheme.wrapper, l().skeleton) : l().letter, 1 === a && o.skeletonTheme.animated)
            }

            function u(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        548729: (e, a, t) => {
            "use strict";
            t.d(a, {
                skeletonTheme: () => r
            });
            var n = t(116313);
            const r = n
        },
        895584: (e, a, t) => {
            "use strict";
            t.d(a, {
                marketPresetIconMap: () => o
            });
            var n = t(19138),
                r = t(882441);
            const o = {
                entire_world: n,
                g20: r
            }
        },
        35387: (e, a, t) => {
            "use strict";
            t.d(a, {
                entireWorldMarketsPreset: () => i,
                g20MarketsPreset: () => l,
                getMarketGroupNameMap: () => o,
                isMarketsPreset: () => s
            });
            var n = t(444372),
                r = t(143517);
            const o = () => ({
                    [r.MarketGroup.Custom]: "",
                    [r.MarketGroup.EntireWorld]: "",
                    [r.MarketGroup.NorthAmerica]: n.t(null, void 0, t(325381)),
                    [r.MarketGroup.Europe]: n.t(null, void 0, t(546890)),
                    [r.MarketGroup.MiddleEastAfrica]: n.t(null, void 0, t(850434)),
                    [r.MarketGroup.MexicoSouthAmerica]: n.t(null, void 0, t(770306)),
                    [r.MarketGroup.AsiaPacific]: n.t(null, void 0, t(4825)),
                    [r.MarketGroup.Worldwide]: n.t(null, void 0, t(321684)),
                    [r.MarketGroup.G20]: n.t(null, void 0, t(815636))
                }),
                i = e => ({
                    value: "entire_world",
                    name: n.t(null, void 0, t(537396)),
                    desc: "",
                    group: r.MarketGroup.Custom,
                    countries: e ? ? []
                }),
                l = () => ({
                    value: "g20",
                    name: n.t(null, void 0, t(842790)),
                    desc: "",
                    group: r.MarketGroup.Custom,
                    countries: ["ar", "au", "br", "ca", "cn", "fr", "de", "in", "id", "it", "jp", "kr", "mx", "ru", "sa", "za", "tr", "gb", "us", "eu"]
                });

            function s(e) {
                return e.group === r.MarketGroup.Custom && e.hasOwnProperty("countries")
            }
        },
        143517: (e, a, t) => {
            "use strict";
            var n;
            t.d(a, {
                    MarketGroup: () => n
                }),
                function(e) {
                    e.Custom = "Custom", e.EntireWorld = "Entire World", e.NorthAmerica = "North America", e.Europe = "Europe", e.MiddleEastAfrica = "Middle East / Africa", e.MexicoSouthAmerica = "Mexico and South America", e.AsiaPacific = "Asia / Pacific", e.Worldwide = "Worldwide", e.G20 = "G20"
                }(n || (n = {}))
        },
        67905: (e, a, t) => {
            "use strict";

            function n(e) {
                const a = new Map;
                return e.forEach((e => {
                    a.has(e.group) ? a.get(e.group).push(e) : a.set(e.group, [e])
                })), a
            }

            function r(e, a) {
                return a.map((a => e.find((e => e.value === a)))).filter((e => Boolean(e)))
            }

            function o(e, a = 2) {
                if (0 === e.length) return [];
                if (1 === a) return [e];
                const t = Math.floor(e.length / 2) + e.length % 2;
                return [e.slice(0, t), e.slice(t)].filter((e => e.length > 0))
            }
            t.d(a, {
                createGroupColumns: () => o,
                getMarketsByNames: () => r,
                splitMarketsByGroup: () => n
            })
        },
        556306: (e, a, t) => {
            "use strict";
            t.d(a, {
                getLocaleToMarketMap: () => o
            });
            var n = t(696250);
            let r = null;

            function o() {
                return r || (r = Object.entries((0, n.getScreenerCountriesMap)()).reduce(((e, [a, t]) => {
                    if (!t.screenerName) return e;
                    return e[t.tvLocale || a] = t.screenerName, e
                }), {}), r)
            }
        },
        85436: (e, a, t) => {
            "use strict";
            t.d(a, {
                getMarketByLocale: () => o
            });
            var n = t(556306);
            const r = t(893125).StockMarket.America;

            function o(e) {
                const a = e || window.locale;
                return a && (0, n.getLocaleToMarketMap)()[a] || r
            }
        },
        696250: (e, a, t) => {
            "use strict";
            t.d(a, {
                getScreenerCountriesMap: () => i
            });
            var n = t(196048),
                r = t(320880);
            let o = null;

            function i() {
                if (o) return o;
                o = {};
                for (const e of r)
                    if (n.countries.hasOwnProperty(e)) {
                        const a = n.countries[e],
                            t = a.screenerName,
                            r = a.exchangesStocks || [];
                        o[e] = { ...a,
                            screenerName: t,
                            exchangesStocks: r,
                            group: a.group
                        }
                    }
                return o
            }
        },
        893125: (e, a, t) => {
            "use strict";
            var n, r, o;
            t.d(a, {
                    EU_MARKETS: () => i,
                    GlobalMarket: () => o,
                    NonStockMarket: () => r,
                    StockMarket: () => n,
                    getBondMarket: () => l
                }),
                function(e) {
                    e.America = "america", e.Argentina = "argentina", e.Australia = "australia", e.Austria = "austria", e.Bahrain = "bahrain", e.Bangladesh = "bangladesh", e.Belgium = "belgium", e.Brazil = "brazil", e.Canada = "canada", e.Chile = "chile", e.China = "china", e.Colombia = "colombia", e.Cyprus = "cyprus", e.Czech = "czech", e.Denmark = "denmark", e.Egypt = "egypt", e.Estonia = "estonia", e.Finland = "finland", e.France = "france", e.Germany = "germany", e.Greece = "greece", e.HongKong = "hongkong", e.Hungary = "hungary", e.Iceland = "iceland", e.India = "india", e.Indonesia = "indonesia", e.Ireland = "ireland", e.Israel = "israel", e.Italy = "italy", e.Japan = "japan", e.Kenya = "kenya", e.Kuwait = "kuwait", e.Latvia = "latvia", e.Lithuania = "lithuania", e.Luxembourg = "luxembourg",
                        e.Malaysia = "malaysia", e.Mexico = "mexico", e.Morocco = "morocco", e.Netherlands = "netherlands", e.NewZealand = "newzealand", e.Nigeria = "nigeria", e.Norway = "norway", e.Pakistan = "pakistan", e.Peru = "peru", e.Philippines = "philippines", e.Poland = "poland", e.Portugal = "portugal", e.Qatar = "qatar", e.Romania = "romania", e.Russia = "russia", e.SaudiArabia = "ksa", e.Serbia = "serbia", e.Singapore = "singapore", e.Slovakia = "slovakia", e.SouthAfrica = "rsa", e.SouthKorea = "korea", e.Spain = "spain", e.SriLanka = "srilanka", e.Sweden = "sweden", e.Switzerland = "switzerland", e.Taiwan = "taiwan", e.Thailand = "thailand", e.Tunisia = "tunisia", e.Turkey = "turkey", e.UAE = "uae", e.UK = "uk", e.Venezuela = "venezuela", e.Vietnam = "vietnam"
                }(n || (n = {})),
                function(e) {
                    e.Forex = "forex", e.Crypto = "crypto", e.Coin = "coin", e.CFD = "cfd", e.Bonds = "bonds", e.Bond = "bond", e.Futures = "futures", e.Options = "options"
                }(r || (r = {})),
                function(e) {
                    e.Global = "global"
                }(o || (o = {}));
            n.Belgium, n.Cyprus, n.Denmark, n.Estonia, n.Finland, n.France, n.Germany, n.Greece, n.Hungary, n.Iceland, n.Italy, n.Latvia, n.Lithuania, n.Luxembourg, n.Netherlands, n.Norway, n.Poland, n.Portugal, n.Romania, n.Russia, n.Serbia, n.Slovakia, n.Spain, n.Sweden, n.Switzerland, n.Turkey, n.UK;
            const i = [n.Belgium, n.Cyprus, n.Denmark, n.Estonia, n.Finland, n.France, n.Germany, n.Greece, n.Hungary, n.Italy, n.Latvia, n.Lithuania, n.Luxembourg, n.Netherlands, n.Poland, n.Portugal, n.Romania, n.Slovakia, n.Spain, n.Sweden];

            function l() {
                return [r.Bond]
            }
        },
        605324: (e, a, t) => {
            "use strict";
            t(713438)
        },
        713438: (e, a, t) => {
            "use strict";
            t.d(a, {
                flagUrl: () => s,
                getMockedFlag: () => u
            });
            var n = t(61499),
                r = t(849204),
                o = t(701131),
                i = t(899411);
            const l = {
                erl: "EU",
                uk: "GB",
                bitcoin: "BTC"
            };

            function s(e, a, t = r.LogoSize.Medium) {
                return e ? (e.toLowerCase() in l && (e = l[e]), (0, r.getLogoUrlResolver)().getCountryFlagUrl(e.toUpperCase(), t)) : u(a)
            }

            function u(e) {
                return e === n.StdTheme.Dark ? o : i
            }
        },
        196048: (e, a, t) => {
            "use strict";
            t.d(a, {
                countries: () => o,
                getCountry: () => i
            });
            var n = t(159681),
                r = t(158841);
            const o = r,
                i = e => (0, n.isCountryCodeLower)(e) && r[e] || null
        },
        159681: (e, a, t) => {
            "use strict";
            t.d(a, {
                isCountryCodeLower: () => r
            });
            const n = /^[a-z]{2}$/;

            function r(e) {
                return n.test(e)
            }
        },
        812352: (e, a, t) => {
            "use strict";
            t.d(a, {
                getLocale: () => i,
                getLocaleIso: () => l
            });
            var n = t(650151),
                r = t(829782);
            const o = function() {
                const e = document.querySelectorAll("link[rel~=link-locale][data-locale]");
                if (0 === e.length) return r;
                const a = {};
                return e.forEach((e => {
                    const t = (0, n.ensureNotNull)(e.getAttribute("data-locale"));
                    a[t] = { ...r[t],
                        href: e.href
                    }
                })), a
            }();

            function i(e) {
                return e = e || window.locale, o[e]
            }

            function l(e) {
                return e = e || window.locale, o[e] ? .iso
            }
        },
        18946: (e, a, t) => {
            "use strict";
            t.d(a, {
                WIDGETBAR_WIDGET_HEADER_DEFAULT_THEME: () => i,
                WidgetbarWidgetHeader: () => l
            });
            var n = t(50959),
                r = t(497754),
                o = t(793418);
            const i = o;

            function l(e) {
                const {
                    leftSlot: a,
                    rightSlot: t,
                    withRightSlotSeparator: o,
                    theme: l = i
                } = e;
                return n.createElement("div", {
                    className: l.container
                }, n.createElement("div", {
                    className: l.leftSlot
                }, a), n.createElement("div", {
                    className: r(l.rightSlot, o && l.rightSlotSeparator)
                }, t))
            }
        },
        287060: (e, a, t) => {
            "use strict";
            t.d(a, {
                MarketSelectButton: () => p
            });
            var n = t(50959),
                r = t(497754),
                o = (t(605324),
                    t(79205)),
                i = t(650151),
                l = t(305014),
                s = t(713438),
                u = t(465382),
                c = t(35387),
                g = t(895584),
                d = t(941777),
                m = t(890599);

            function p(e) {
                const {
                    markets: a,
                    onClick: t,
                    className: p,
                    title: h,
                    text: _,
                    theme: f,
                    endIcon: k,
                    logoSize: b = "xsmall"
                } = e;
                return n.createElement(l.ToolWidgetButton, {
                    className: r(m.wrap, p),
                    "data-name": "markets-button",
                    title: h,
                    onClick: t,
                    icon: function() {
                        const [e] = a;
                        if (e && (0, c.isMarketsPreset)(e)) return n.createElement(o.Icon, {
                            className: r("tv-flag-country", m.globe),
                            icon: g.marketPresetIconMap[e.value]
                        });
                        const t = a.map((e => ({
                                logoUrl: (0, s.flagUrl)((0, i.ensureDefined)(e.country))
                            }))),
                            l = t.slice(0, 3),
                            p = t.slice(3, t.length);
                        return n.createElement("div", {
                            className: r(m.flagWrap, 1 === t.length && m.singleFlag)
                        }, n.createElement(u.CircleLogoStack, {
                            logoUrlsOrSymbols: l,
                            size: b
                        }), p.length > 0 && n.createElement(d.Counter, {
                            sign: !0,
                            count: p.length,
                            color: "neutral-bold",
                            size: "xlarge",
                            className: m.marketCount
                        }))
                    }(),
                    text: _,
                    theme: f,
                    endIcon: k
                })
            }
        },
        837657: (e, a, t) => {
            "use strict";
            t.d(a, {
                isSeparatorItem: () => r
            });
            var n = t(173777);

            function r(e) {
                return (0, n.isSeparatorItem)(e)
            }
        },
        465382: (e, a, t) => {
            "use strict";
            t.d(a, {
                CircleLogoStack: () => s
            });
            var n = t(50959),
                r = t(497754),
                o = t(832827),
                i = t(495217),
                l = t(414911);

            function s(e) {
                const {
                    size: a = "xxxsmall",
                    reference: t,
                    showTooltip: s,
                    hideTooltip: u
                } = e, c = (0, o.getCircleLogoStackData)(e.logoUrlsOrSymbols);
                return n.createElement("ul", {
                    className: r(l.stack, l[`stack--${a}`], e.className, "apply-common-tooltip"),
                    ref: t,
                    onMouseEnter: s,
                    onMouseLeave: u
                }, c.map(((e, t) => n.createElement("li", {
                    key: t
                }, n.createElement(i.CircleLogo, { ...e,
                    size: a,
                    loading: "lazy"
                })))))
            }
        },
        832827: (e, a, t) => {
            "use strict";
            t.d(a, {
                getCircleLogoStackData: () => r
            });
            var n = t(643008);

            function r(e) {
                const a = [],
                    t = new Set,
                    r = e.slice();
                for (; 0 !== r.length;) {
                    const e = r.shift();
                    if (!e) break;
                    const i = o(e),
                        l = i ? e.logoUrl : e.symbol;
                    if (!t.has(l) && (t.add(l), i ? a.push(e) : a.push({
                            placeholderLetter: (0, n.splitSymbolName)(e.symbol)[1][0]
                        }), 4 === a.length)) break
                }
                return a
            }

            function o(e) {
                return "logoUrl" in e
            }
        },
        495217: (e, a, t) => {
            "use strict";
            t.d(a, {
                CircleLogo: () => n.CircleLogo,
                hiddenCircleLogoClass: () => n.hiddenCircleLogoClass
            });
            var n = t(884566)
        },
        274210: (e, a, t) => {
            "use strict";
            t.d(a, {
                addLocalTime: () => f,
                addOneDay: () => g,
                formatTimezoneOffset: () => C,
                getCloneDateWithOffset: () => S,
                getDateInTabOrder: () => x,
                getDecadesStart: () => k,
                getFirstEnabledDay: () => y,
                getFirstEnabledMonth: () => w,
                getFirstEnabledYear: () => M,
                getWeeks: () => b,
                isDayDisabled: () => v,
                isInRange: () => m,
                isInvalidDateObj: () => p,
                isSameDay: () => o,
                isSameMonth: () => l,
                isSameYear: () => s,
                isYesterday: () => i,
                subtractLocalTime: () => _,
                twoDigitsFormat: () => r
            });
            var n = t(708078);

            function r(e) {
                return ("0" + e).slice(-2)
            }

            function o(e, a) {
                return !!a && Number((0, n.resetToDayStart)(e)) === Number((0, n.resetToDayStart)(a))
            }

            function i(e) {
                return o(e, function(e) {
                    const a = new Date(e);
                    return a.setDate(a.getDate() - 1), a
                }(new Date))
            }

            function l(e, a) {
                return !!a && Number((0, n.resetToMonthStart)(e)) === Number((0, n.resetToMonthStart)(a))
            }

            function s(e, a) {
                return !!a && Number((0, n.resetToYearStart)(e)) === Number((0, n.resetToYearStart)(a))
            }

            function u(e) {
                const a = new Date(e.getFullYear(), 0, 1),
                    t = (Number(e) - Number(a)) / 864e5;
                return Math.ceil((t + a.getDay() + 1) / 7)
            }

            function c(e) {
                const a = new Date(e);
                return a.setDate(a.getDate() + 7), a
            }

            function g(e) {
                const a = new Date(e);
                return a.setDate(a.getDate() + 1), a
            }
            const d = {
                day: n.resetToDayStart,
                month: n.resetToMonthStart,
                year: n.resetToYearStart
            };

            function m(e, a, t, n = "day") {
                const r = d[n],
                    o = !a || Number(r(a)) - Number(r(e)) <= 0;
                return (!t || Number(r(t)) - Number(r(e)) >= 0) && o
            }

            function p(e) {
                return Number.isNaN(Number(e))
            }

            function h(e) {
                return new Date(e).getTimezoneOffset() / 60
            }

            function _(e) {
                const a = new Date(e);
                return a.setHours(a.getHours() + h(a)), a
            }

            function f(e) {
                const a = new Date(e);
                return a.setHours(a.getHours() - h(a)), a
            }

            function k(e) {
                const a = e.getFullYear() % 10 * -1,
                    t = new Date(e);
                return t.setFullYear(e.getFullYear() + a), t
            }

            function b(e, a) {
                const t = [];
                let r = (0, n.resetToWeekStart)((0, n.resetToMonthStart)(e), !0);
                for (let n = 0; n < 6; n++) {
                    const n = [];
                    for (let t = 0; t < 7; t++) {
                        const o = new Date(r);
                        o.setDate(o.getDate() + t), (l(o, e) || a) && n.push(o)
                    }
                    n.length && t.push({
                        week: u(r),
                        days: n
                    }), r = new Date(c(r))
                }
                return t
            }

            function v({
                day: e,
                minDate: a,
                maxDate: t,
                disableWeekends: n = !1
            }) {
                if (!m(e, a, t)) return !0;
                const r = [6, 0].includes(e.getDay());
                return !!n && r
            }

            function y(e, a) {
                return function t(n = 0, r = 0) {
                    if (!e[n] || !e[n].days[r]) return;
                    const o = e[n].days,
                        i = o[r];
                    return a(i) ? r + 1 < o.length ? t(n, r + 1) : t(n + 1, 0) : i
                }()
            }

            function w(e, a) {
                return function t(n = 0) {
                    if (!e[n]) return;
                    const r = e[n].date;
                    return a(r) ? t(n + 1) : r
                }()
            }

            function M(e, a) {
                return function t(n = 0) {
                    if (!e[n]) return;
                    const r = e[n];
                    return a(r) ? t(n + 1) : r
                }()
            }

            function S({
                dateFrom: e,
                offset: a,
                level: t = "day",
                maxIterations: n = 6,
                isDisabledDate: r = () => !1
            }) {
                return function e(o, i = 0) {
                    const l = new Date(o);
                    switch (t) {
                        case "day":
                            l.setDate(l.getDate() + a);
                            break;
                        case "month":
                            l.setMonth(l.getMonth() + a);
                            break;
                        case "year":
                            l.setFullYear(l.getFullYear() + a)
                    }
                    const s = r(l);
                    return i > n || !s ? s ? null : l : e(l, i + 1)
                }(e)
            }

            function x({
                selectedDate: e,
                dateToFocus: a,
                currentlyFocused: t,
                firstEnabledDate: n,
                getFirstDate: r,
                getLastDate: o,
                isDisabledDate: i
            }) {
                const l = m(e, r(), o(), "day") && !i(e) ? e : null,
                    s = a && m(a, r(), o(), "day") && !i(a) ? a : null;
                return (t && m(t, r(), o(), "day") && !i(t) ? t : null) || l || s || n
            }

            function C(e) {
                if (0 === e) return "UTC";
                const a = Math.abs(e / 6e4),
                    t = Math.floor(a / 60),
                    n = a - 60 * t;
                return `UTC${Math.sign(e)<=0?"-":"+"}${t}${n>0?`:${n}`:""}`
            }
        },
        995683: (e, a, t) => {
            "use strict";

            function n(e, a, t = {}) {
                return Object.assign({}, e, function(e, a, t = {}) {
                    const n = Object.assign({}, a);
                    for (const r of Object.keys(a)) {
                        const o = t[r] || r;
                        o in e && (n[r] = [e[o], a[r]].join(" "))
                    }
                    return n
                }(e, a, t))
            }
            t.d(a, {
                mergeThemes: () => n
            })
        },
        554620: (e, a, t) => {
            "use strict";
            t.d(a, {
                getDefaultMarketForLocale: () => h,
                getDefaultStockMarket: () => _,
                getMarketsByScreenerType: () => f
            });
            var n = t(688706),
                r = t(85436);
            const o = t(158841),
                i = t(320880),
                l = {},
                s = new Map([
                    ["uae", () => t.i18next(null, void 0, t(879479))]
                ]);
            for (const e of i) {
                const a = o[e];
                if (a && a.screenerName) {
                    const t = s.has(a.screenerName) ? s.get(a.screenerName) : () => (0, n.triesTranslateCountrieName)(a.title);
                    l[a.screenerName] = {
                        flag: e,
                        get title() {
                            return t()
                        },
                        stocks: a.exchangesStocks || [],
                        timezone: a.screenerTimezone,
                        group: a.group,
                        country: e
                    }
                }
            }
            const u = t(161379),
                c = {
                    forex: {
                        icon: `<span class="tv-screener-market-select__item-forex">${t(890756)}</span>`,
                        get title() {
                            return t.i18next(null, void 0, t(442370))
                        },
                        stocks: []
                    }
                },
                g = {
                    crypto: {
                        icon: `<span class="tv-screener-market-select__item-bitcoin">${u}</span>`,
                        get title() {
                            return t.i18next(null, void 0, t(322929))
                        },
                        stocks: []
                    }
                },
                d = "america",
                m = "forex",
                p = "crypto";

            function h(e, a = "stock") {
                return "forex" === a ? m : "crypto" === a ? p : (0, r.getMarketByLocale)(e)
            }

            function _() {
                return d
            }

            function f(e) {
                return "stock" === e ? l : "forex" === e ? c : "crypto" === e ? g : l
            }
        },
        659771: (e, a, t) => {
            "use strict";
            t.d(a, {
                markets: () => r
            });
            var n = t(554620);
            const r = (o = (0, n.getMarketsByScreenerType)("stock"), Object.entries(o).map((([e, a]) => {
                const t = a.group;
                return {
                    flag: a.flag,
                    get name() {
                        return a.title
                    },
                    desc: a.stocks.join(", "),
                    country: a.country,
                    group: t,
                    value: e
                }
            })));
            var o;
            r.find((e => e.value === (0, n.getDefaultStockMarket)()))
        },
        882441: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M11.88 4.23a10.04 10.04 0 0 1 4.24 0h-.02c.4.75.76 1.69 1.05 2.77h1.04c-.23-.9-.5-1.7-.81-2.42A10 10 0 0 1 21.14 7h1.35A10.98 10.98 0 0 0 5.5 7h1.35a10 10 0 0 1 3.76-2.42c-.3.72-.58 1.53-.8 2.42h1.03c.29-1.08.65-2.02 1.05-2.76l-.02-.01ZM11.9 23.76c-.4-.74-.76-1.68-1.05-2.76H9.8c.23.9.5 1.7.81 2.42A10 10 0 0 1 6.86 21H5.5a10.98 10.98 0 0 0 16.98 0h-1.35a10 10 0 0 1-3.76 2.42c.3-.72.58-1.53.8-2.42h-1.03c-.29 1.08-.65 2.02-1.05 2.76l.02.01a10.04 10.04 0 0 1-4.24 0h.02ZM11 17.61c-.86.94-2.35 1.39-3.82 1.39-3 0-5.18-2.18-5.18-5 0-2.8 2.13-5 5.02-5 1.56 0 2.82.53 3.71 1.46l-1.08 1.13a3.55 3.55 0 0 0-2.63-1.05A3.37 3.37 0 0 0 3.59 14c0 1.96 1.4 3.46 3.58 3.46.86 0 1.75-.18 2.3-.63v-2.15H7.05v-1.5H11v4.43ZM18 19v-1.5h-4.15c.18-.69.84-1.18 1.5-1.68l.56-.42c1.32-1.04 2-1.88 2-3.45C17.91 10 16.58 9 15.06 9 13.34 9 12 10.27 12 12.17h1.42c.01-1.04.72-1.67 1.63-1.67.9 0 1.44.62 1.44 1.5 0 .99-.58 1.54-1.52 2.28l-.52.4c-1.2.93-2.45 1.89-2.45 3.77V19h6ZM22.5 19c2.05 0 3.5-1.54 3.5-3.73v-2.54C26 10.54 24.55 9 22.5 9S19 10.54 19 12.73v2.54c0 2.19 1.45 3.73 3.5 3.73Zm0-1.48c-1.18 0-2-.83-2-2.25v-2.54c0-1.4.82-2.25 2-2.25 1.18 0 2 .84 2 2.25v2.54c0 1.42-.82 2.25-2 2.25Z"/></svg>'
        },
        19138: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M11.88 4.23a10.04 10.04 0 0 1 4.24 0h-.02a16.57 16.57 0 0 1 1.57 5.24A12.6 12.6 0 0 1 14 10c-1.3 0-2.55-.19-3.67-.53.33-2.15.89-3.97 1.57-5.23l-.02-.01Zm-1.26.35a10.01 10.01 0 0 0-4.08 2.76 9.02 9.02 0 0 0 2.83 1.79c.28-1.75.71-3.3 1.25-4.55Zm-1.4 5.57c-1.27-.5-2.4-1.18-3.3-2.03a9.95 9.95 0 0 0 0 11.77c.92-.84 2.04-1.52 3.31-2.02a31.8 31.8 0 0 1 0-7.72Zm.16 8.74a9.58 9.58 0 0 0-2.83 1.78c1.1 1.22 2.5 2.18 4.07 2.75a19.14 19.14 0 0 1-1.24-4.53Zm2.5 4.88h.02a16.55 16.55 0 0 1-1.57-5.22 12.34 12.34 0 0 1 7.34 0 16.55 16.55 0 0 1-1.57 5.21l.02.01a10.04 10.04 0 0 1-4.24 0Zm5.5-.35a10.01 10.01 0 0 0 4.07-2.75 9.58 9.58 0 0 0-2.83-1.78c-.28 1.74-.7 3.29-1.24 4.53Zm1.39-5.55c1.27.5 2.4 1.18 3.31 2.02a9.96 9.96 0 0 0 0-11.77c-.9.85-2.03 1.54-3.3 2.03a31.81 31.81 0 0 1-.01 7.72Zm-.97-7.4a13.66 13.66 0 0 1-7.6 0 30.98 30.98 0 0 0 0 7.07 13.38 13.38 0 0 1 7.6 0 30.96 30.96 0 0 0 0-7.07Zm.83-1.34a9.02 9.02 0 0 0 2.83-1.8 10.01 10.01 0 0 0-4.08-2.75c.54 1.25.97 2.8 1.25 4.55ZM14 3a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z"/></svg>'
        },
        161379: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><g fill="none" fill-rule="evenodd"><path d="M9.5 8.5c1.105 0 2-.395 2-1.5s-.895-1.5-2-1.5h-3v3h3zm.5 4c1.38 0 2.5-.62 2.5-2s-1.12-2-2.5-2H6.5v4H10z"/><path stroke-linecap="square" d="M9.5 3.5V5m0 8v1.5m-2-1.5v1.5m-2-2H6m-.5-7H6m1.5-2V5"/><circle cx="9" cy="9" r="8.5"/></g></svg>'
        },
        890756: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="100%" height="100%"><g fill="none" fill-rule="evenodd" stroke="currentColor"><circle cx="9" cy="9" r="8.5"/><path stroke-linecap="square" d="M5.5 13.5v-9h4m-2 4H6m3.5 1l3 4m0-4l-3 4"/></g></svg>'
        },
        701131: (e, a, t) => {
            "use strict";
            e.exports = t.p + "mock-dark.16b5f3a431f502b03ae3.svg"
        },
        899411: (e, a, t) => {
            "use strict";
            e.exports = t.p + "mock-light.d201313017eb2c1b989f.svg"
        },
        829782: e => {
            "use strict";
            e.exports = JSON.parse('{"en":{"language":"en","language_name":"English","flag":"us","geoip_code":"us","iso":"en","iso_639_3":"eng","global_name":"English","is_only_recommended_tw_autorepost":true},"in":{"language":"en","language_name":"English ‎(India)‎","flag":"in","geoip_code":"in","iso":"en","iso_639_3":"eng","global_name":"Indian"},"de_DE":{"language":"de","language_name":"Deutsch","flag":"de","geoip_code":"de","countries_with_this_language":["at","ch"],"iso":"de","iso_639_3":"deu","global_name":"German","is_in_european_union":true},"fr":{"language":"fr","language_name":"Français","flag":"fr","geoip_code":"fr","iso":"fr","iso_639_3":"fra","global_name":"French","is_in_european_union":true},"ca_ES":{"language":"ca_ES","language_name":"Català","flag":"es","geoip_code":"es","iso":"ca","iso_639_3":"cat","global_name":"Catalan"},"es":{"language":"es","language_name":"Español","flag":"es","geoip_code":"es","countries_with_this_language":["mx","ar","ve","cl","co","pe","uy","py","cr","gt","c","bo","pa","pr"],"iso":"es","iso_639_3":"spa","global_name":"Spanish","is_in_european_union":true},"it":{"language":"it","language_name":"Italiano","flag":"it","geoip_code":"it","iso":"it","iso_639_3":"ita","global_name":"Italian","is_in_european_union":true},"pl":{"language":"pl","language_name":"Polski","flag":"pl","geoip_code":"pl","iso":"pl","iso_639_3":"pol","global_name":"Polish","is_in_european_union":true},"hu_HU":{"language":"hu_HU","language_name":"Magyar","flag":"hu","geoip_code":"hu","iso":"hu","iso_639_3":"hun","global_name":"Hungarian","is_in_european_union":true},"sv_SE":{"language":"sv","language_name":"Svenska","flag":"se","geoip_code":"se","iso":"sv","iso_639_3":"swe","global_name":"Swedish","is_in_european_union":true},"tr":{"language":"tr","language_name":"Türkçe","flag":"tr","geoip_code":"tr","iso":"tr","iso_639_3":"tur","global_name":"Turkish","is_only_recommended_tw_autorepost":true},"ru":{"language":"ru","language_name":"Русский","flag":"ru","geoip_code":"ru","countries_with_this_language":["am","by","kg","kz","md","tj","tm","uz"],"iso":"ru","iso_639_3":"rus","global_name":"Russian","is_only_recommended_tw_autorepost":true},"br":{"language":"pt","language_name":"Português","flag":"br","geoip_code":"br","iso":"pt","iso_639_3":"por","global_name":"Portuguese"},"id":{"language":"id_ID","language_name":"Bahasa Indonesia","flag":"id","geoip_code":"id","iso":"id","iso_639_3":"ind","global_name":"Indonesian"},"ms_MY":{"language":"ms_MY","language_name":"Bahasa Melayu","flag":"my","geoip_code":"my","iso":"ms","iso_639_3":"zlm","global_name":"Malaysian"},"th_TH":{"language":"th","language_name":"ภาษาไทย","flag":"th","geoip_code":"th","iso":"th","iso_639_3":"tha","global_name":"Thai"},"vi_VN":{"language":"vi","language_name":"Tiếng Việt","flag":"vn","geoip_code":"vn","iso":"vi","iso_639_3":"vie","global_name":"Vietnamese"},"ja":{"language":"ja","language_name":"日本語","flag":"jp","geoip_code":"jp","iso":"ja","iso_639_3":"jpn","global_name":"Japanese"},"kr":{"language":"ko","language_name":"한국어","flag":"kr","geoip_code":"kr","iso":"ko","iso_639_3":"kor","global_name":"Korean"},"zh_CN":{"language":"zh","language_name":"简体中文","flag":"cn","geoip_code":"cn","countries_with_this_language":["zh"],"iso":"zh-Hans","iso_639_3":"cmn","global_name":"Chinese"},"zh_TW":{"language":"zh_TW","language_name":"繁體中文","flag":"tw","geoip_code":"tw","countries_with_this_language":["hk"],"iso":"zh-Hant","iso_639_3":"cmn","global_name":"Taiwanese"},"ar_AE":{"language":"ar","language_name":"العربية","flag":"sa","geoip_code":"sa","countries_with_this_language":["ae","bh","dj","dz","eg","er","iq","jo","km","kw","lb","ly","ma","mr","om","qa","sa","sd","so","sy","td","tn","ye"],"dir":"rtl","iso":"ar","iso_639_3":"arb","global_name":"Arabic"},"he_IL":{"language":"he_IL","language_name":"עברית","flag":"il","geoip_code":"il","dir":"rtl","iso":"he","iso_639_3":"heb","global_name":"Israeli"}}')
        },
        320880: e => {
            "use strict";
            e.exports = JSON.parse('["us","ae","ar","at","au","bd","be","bh","br","ca","ch","cl","cn","co","cy","cz","de","dk","ee","eg","es","fi","fr","gr","hk","hu","id","ie","il","in","is","it","jp","ke","kr","kw","lk","lt","lv","lu","mx","ma","my","ng","nl","no","nz","pe","ph","pk","pl","pt","qa","rs","ru","ro","sa","se","sg","sk","th","tn","tr","tw","gb","ve","vn","za"]')
        }
    }
]);