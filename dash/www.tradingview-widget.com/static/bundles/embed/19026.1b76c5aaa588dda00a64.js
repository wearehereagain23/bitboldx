(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [19026, 75514, 79685, 95937, 53093], {
        259142: function(e, t) {
            var n, i, a;
            i = [t], n = function(e) {
                "use strict";

                function t(e) {
                    if (Array.isArray(e)) {
                        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
                        return n
                    }
                    return Array.from(e)
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                });
                var n = !1;
                if ("undefined" != typeof window) {
                    var i = {
                        get passive() {
                            n = !0
                        }
                    };
                    window.addEventListener("testPassive", null, i), window.removeEventListener("testPassive", null, i)
                }
                var a = "undefined" != typeof window && window.navigator && window.navigator.platform && /iP(ad|hone|od)/.test(window.navigator.platform),
                    o = [],
                    s = !1,
                    r = -1,
                    l = void 0,
                    d = void 0,
                    u = function(e) {
                        return o.some((function(t) {
                            return !(!t.options.allowTouchMove || !t.options.allowTouchMove(e))
                        }))
                    },
                    c = function(e) {
                        var t = e || window.event;
                        return !!u(t.target) || 1 < t.touches.length || (t.preventDefault && t.preventDefault(), !1)
                    },
                    h = function() {
                        setTimeout((function() {
                            void 0 !== d && (document.body.style.paddingRight = d, d = void 0), void 0 !== l && (document.body.style.overflow = l, l = void 0)
                        }))
                    };
                e.disableBodyScroll = function(e, i) {
                    if (a) {
                        if (!e) return void console.error("disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices.");
                        if (e && !o.some((function(t) {
                                return t.targetElement === e
                            }))) {
                            var h = {
                                targetElement: e,
                                options: i || {}
                            };
                            o = [].concat(t(o), [h]), e.ontouchstart = function(e) {
                                1 === e.targetTouches.length && (r = e.targetTouches[0].clientY)
                            }, e.ontouchmove = function(t) {
                                var n, i, a, o;
                                1 === t.targetTouches.length && (i = e, o = (n = t).targetTouches[0].clientY - r, !u(n.target) && (i && 0 === i.scrollTop && 0 < o || (a = i) && a.scrollHeight - a.scrollTop <= a.clientHeight && o < 0 ? c(n) : n.stopPropagation()))
                            }, s || (document.addEventListener("touchmove", c, n ? {
                                passive: !1
                            } : void 0), s = !0)
                        }
                    } else {
                        m = i, setTimeout((function() {
                            if (void 0 === d) {
                                var e = !!m && !0 === m.reserveScrollBarGap,
                                    t = window.innerWidth - document.documentElement.clientWidth;
                                e && 0 < t && (d = document.body.style.paddingRight, document.body.style.paddingRight = t + "px")
                            }
                            void 0 === l && (l = document.body.style.overflow, document.body.style.overflow = "hidden")
                        }));
                        var v = {
                            targetElement: e,
                            options: i || {}
                        };
                        o = [].concat(t(o), [v])
                    }
                    var m
                }, e.clearAllBodyScrollLocks = function() {
                    a ? (o.forEach((function(e) {
                        e.targetElement.ontouchstart = null, e.targetElement.ontouchmove = null
                    })), s && (document.removeEventListener("touchmove", c, n ? {
                        passive: !1
                    } : void 0), s = !1), o = [], r = -1) : (h(), o = [])
                }, e.enableBodyScroll = function(e) {
                    if (a) {
                        if (!e) return void console.error("enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices.");
                        e.ontouchstart = null, e.ontouchmove = null, o = o.filter((function(t) {
                            return t.targetElement !== e
                        })), s && 0 === o.length && (document.removeEventListener("touchmove", c, n ? {
                            passive: !1
                        } : void 0), s = !1)
                    } else 1 === o.length && o[0].targetElement === e ? (h(), o = []) : o = o.filter((function(t) {
                        return t.targetElement !== e
                    }))
                }
            }, void 0 === (a = "function" == typeof n ? n.apply(t, i) : n) || (e.exports = a)
        },
        497754: (e, t) => {
            var n;
            ! function() {
                "use strict";
                var i = {}.hasOwnProperty;

                function a() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var o = typeof n;
                            if ("string" === o || "number" === o) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var s = a.apply(null, n);
                                s && e.push(s)
                            } else if ("object" === o)
                                for (var r in n) i.call(n, r) && n[r] && e.push(r)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (a.default = a, e.exports = a) : void 0 === (n = function() {
                    return a
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        477579: e => {
            e.exports = {
                labelRow: "labelRow-_uXjSSQ5",
                toolbox: "toolbox-_uXjSSQ5",
                description: "description-_uXjSSQ5",
                descriptionTabletSmall: "descriptionTabletSmall-_uXjSSQ5",
                item: "item-_uXjSSQ5",
                titleItem: "titleItem-_uXjSSQ5",
                remove: "remove-_uXjSSQ5",
                active: "active-_uXjSSQ5",
                titleItemTabletSmall: "titleItemTabletSmall-_uXjSSQ5",
                itemTabletSmall: "itemTabletSmall-_uXjSSQ5",
                itemLabelTabletSmall: "itemLabelTabletSmall-_uXjSSQ5",
                wrap: "wrap-_uXjSSQ5",
                hovered: "hovered-_uXjSSQ5"
            }
        },
        801560: e => {
            e.exports = {
                footer: "footer-dwINHZFL"
            }
        },
        59181: e => {
            e.exports = {
                emojiWrap: "emojiWrap-R2CTpmHr",
                emoji: "emoji-R2CTpmHr",
                tooltipEmoji: "tooltipEmoji-R2CTpmHr",
                tooltipEmojiWrap: "tooltipEmojiWrap-R2CTpmHr"
            }
        },
        418428: (e, t, n) => {
            "use strict";
            n.d(t, {
                useForceUpdate: () => a
            });
            var i = n(50959);
            const a = () => {
                const [, e] = (0, i.useReducer)((e => e + 1), 0);
                return e
            }
        },
        10172: (e, t, n) => {
            "use strict";
            n.d(t, {
                regexpEscape: () => i
            });

            function i(e) {
                return e.replace(/[!-/[-^{-}?]/g, "\\$&")
            }
        },
        61570: (e, t, n) => {
            "use strict";
            n.d(t, {
                SymbolSearchDialogFooter: () => r
            });
            var i = n(50959),
                a = n(497754),
                o = n.n(a),
                s = n(801560);

            function r(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return i.createElement("div", {
                    className: o()(s.footer, t)
                }, n)
            }
        },
        182124: (e, t, n) => {
            "use strict";
            n.d(t, {
                resolveUnderlyingSymbol: () => a
            });
            var i = n(795394);
            async function a(e) {
                const t = await (0, i.snapshoter)().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === t.status) return null;
                const n = t.values["underlying-symbol"];
                return n || null
            }
        },
        424408: (e, t, n) => {
            "use strict";
            n.d(t, {
                applyStudyWithCheckPermission: () => s
            });
            var i = n(86409),
                a = n(31214),
                o = n(810978);

            function s(e, t) {
                switch ((0, i.getStudyPackageName)(e)) {
                    case "tv-volumebyprice":
                        {
                            let n = "TV_VOLUMEBYPRICE",
                                i = "volumeProfile";
                            const [o] = e.split("@");
                            ["TPOPeriodic", "TPOSessions"].includes(o) && (n = "TPO_PERIODIC", i = "TPOPeriodic"),
                            (0, a.runOrGoPro)(t, n, {
                                feature: i
                            });
                            break
                        }
                    case "tv-chartpatterns":
                        (0, a.runOrGoPro)(t, "TV_PROSTUDIES", {
                            feature: "chartPatterns"
                        });
                        break;
                    case "tv-chart_patterns":
                        (0, a.runOrGoPro)(t, "CHART_PATTERNS", {
                            feature: "chartPatterns"
                        });
                        break;
                    default:
                        (0, o.runOrSigninWithFeature)(t, {
                            source: "study-market-apply-study",
                            feature: "indicators"
                        })
                }
            }
        },
        86409: (e, t, n) => {
            "use strict";
            n.d(t, {
                getFlattenedContent: () => w,
                getSolutionId: () => p,
                getStudyPackageName: () => g,
                hasFilteredContent: () => C,
                isActiveFilterId: () => M,
                isContentItem: () => y,
                isPublicLibrary: () => T,
                mapFinancialItemToIndicatorItem: () => x,
                mapPineStudy: () => h,
                mapPublicStudies: () => v,
                prepareAddons: () => _,
                prepareSearch: () => b,
                sortBuiltinAndUserScripts: () => f
            });
            var i = n(553235),
                a = n(240448),
                o = n(807958),
                s = n(886338),
                r = n(822817),
                l = n(870408),
                d = n(971417),
                u = n(676006),
                c = n(742231);

            function h(e) {
                const {
                    extra: t,
                    scriptIdPart: n,
                    version: a
                } = e, o = t.isAuto ? "auto-standard" : g(n);
                return {
                    id: n,
                    title: e.scriptName,
                    shortDescription: e.scriptName,
                    shortTitle: t.shortDescription,
                    isStrategy: (0, l.isScriptStrategy)(t),
                    isHidden: t ? .is_hidden_study,
                    isNew: t.isNew,
                    isUpdated: t.isUpdated,
                    isBeta: t.isBeta,
                    isPro: t.isPro,
                    proBadgeTitle: i.PRO_TOOLTIP,
                    studyData: {
                        id: n,
                        version: a || -1,
                        packageName: o,
                        descriptor: {
                            type: "pine",
                            pineId: n,
                            pineVersion: s.Version.parse(e.version).toString()
                        }
                    },
                    isFundamental: !1,
                    tags: t.tags
                }
            }

            function v(e, t = !1) {
                const {
                    extra: n,
                    scriptIdPart: o,
                    version: d,
                    author: u,
                    userHaveAccess: c,
                    access: h,
                    editorsPick: v
                } = e, m = a.Access.MAP_ID_TO_NAME[h] === a.Access.ACCESS_CLOSED_NEEDS_AUTH ? !c : void 0, p = a.Access.MAP_ID_TO_NAME[h] === a.Access.ACCESS_OPEN_NO_AUTH;
                return {
                    id: o,
                    title: e.scriptName,
                    shortDescription: e.scriptName,
                    shortTitle: n.shortDescription,
                    isStrategy: (0, l.isScriptStrategy)(n),
                    isHidden: n ? .is_hidden_study || t && (0, l.isScriptLibrary)(n),
                    isNew: n.isNew,
                    isUpdated: n.isUpdated,
                    isBeta: n.isBeta,
                    isPro: n.isPro,
                    proBadgeTitle: i.PRO_TOOLTIP,
                    public: {
                        authorName: u.username,
                        authorLink: (0, r.getUserProfilePath)(u),
                        likesCount: e.agreeCount,
                        imageUrl: e.imageUrl
                    },
                    studyData: {
                        id: o,
                        packageName: g(o),
                        version: d || -1,
                        descriptor: {
                            type: "pine",
                            pineId: o,
                            pineVersion: s.Version.parse(e.version).toString()
                        }
                    },
                    isSourceVisible: p,
                    isLocked: m,
                    editorsPick: v,
                    isFundamental: !1,
                    tags: n.tags
                }
            }
            const m = u;

            function p(e) {
                return m[e]
            }

            function f(e) {
                const t = {
                    pineBuiltInStudies: [],
                    userStudies: []
                };
                return e.forEach((e => {
                    (0, l.isPubPineInfo)(e) && t.pineBuiltInStudies.push(e), (0, l.isSavedPineInfo)(e) && t.userStudies.push(e)
                })), t
            }

            function g(e) {
                if (!(0, d.isPineIdString)(e)) return o.StudyMetaInfo.getPackageName(e);
                const t = (0, d.extractPineId)(e);
                if (t && (0, d.isCustomPineId)(t)) return "Script$USER";
                if (t && (0, d.isPublishedPineId)(t)) return "Script$PUB";
                if (t && (0, d.isCandleStickId)(t)) return "candlestick-patterns";
                if (t && (0, d.isStandardPineId)(t)) return "Script$STD";
                const [n] = e.split("@");
                if (n.includes("_")) {
                    const e = "Script$",
                        [t] = n.split("_"),
                        i = t.includes(e) ? t : e + t;
                    return window.pro ? .getSuperProduct(i) || i
                }
                return n
            }

            function b(e, t, n) {
                const i = new Set(["favorites", "financials"]),
                    a = [];
                for (const r of e) {
                    const e = T(r) ? w(r).filter(y) : (o = w(r).filter(y), s = !1, (0, c.rankedSearch)({
                        data: o,
                        rules: t,
                        queryString: n,
                        primaryKey: "shortDescription",
                        secondaryKey: "title",
                        optionalPrimaryKey: "shortTitle",
                        tertiaryKey: "tags",
                        isPreventedFromFiltering: s
                    }));
                    if (e.length) {
                        const t = i.has(r.id) ? e.map((e => ({ ...e,
                            isNested: !1
                        }))) : e;
                        a.push(...S({ ...r,
                            content: t
                        }))
                    }
                }
                var o, s;
                return a
            }

            function S(e) {
                const t = [];
                return t.push({
                    type: "Title",
                    item: {
                        title: e.title
                    }
                }), t.push(...e.content.map((t => ({
                    type: "Item",
                    tabId: e.id,
                    item: t
                })))), t
            }

            function w(e, t) {
                return C(e) ? t ? e.filteredContent[t] ? ? [] : (n = e.filteredContent, Array.from(Object.values(n)).reduce(((e, t) => (e.push(...t), e)), [])) : e.content;
                var n
            }

            function y(e) {
                return e.hasOwnProperty("id")
            }

            function C(e) {
                return !("content" in e) && "filteredContent" in e
            }

            function _(e) {
                let t = [];
                const n = {};
                return e.forEach((e => {
                    if (!y(e)) return;
                    const {
                        studyData: t
                    } = e;
                    if (!t) return;
                    const i = g(t.id);
                    i in n ? n[i].push(e) : n[i] = [e]
                })), Object.entries(n).forEach((([e, n]) => {
                    t.push({
                        type: "Title",
                        item: {
                            title: e
                        }
                    }), t = [...t, ...n.map((e => ({
                        type: "Item",
                        item: e
                    })))]
                })), t
            }

            function T(e) {
                return "public-library" === e.id
            }

            function x(e) {
                return { ...e,
                    title: e.name,
                    isFundamental: !0,
                    isStrategy: !1
                }
            }

            function M(e) {
                return ["built-ins", "public-library", "financials"].includes(e)
            }
        },
        553235: (e, t, n) => {
            "use strict";
            n.d(t, {
                PRO_TOOLTIP: () => i,
                availableFilters: () => a
            });
            const i = n(444372).t(null, void 0, n(669644)),
                a = {
                    "built-ins": ["indicators", "strategies", "patterns", "profiles"],
                    "public-library": ["top", "editorsPicks", "trending"],
                    financials: ["statistics", "income statements", "cash flow", "balance sheet"]
                }
        },
        220274: (e, t, n) => {
            "use strict";
            n.d(t, {
                LeadingEmojiText: () => r
            });
            var i = n(50959),
                a = n(641078),
                o = n(182251),
                s = n(59181);

            function r(e) {
                const {
                    text: t,
                    textRender: n,
                    firstSegmentOnly: r = !1,
                    spaceAfterEmoji: l = !0
                } = e, {
                    leadingEmoji: d,
                    processedText: u
                } = (0, i.useMemo)((() => (0, a.processTextWithLeadingEmoji)({
                    text: t,
                    textRender: n,
                    firstSegmentOnly: r
                })), [t, n, r]);
                return d ? i.createElement(i.Fragment, null, i.createElement("span", {
                    className: s.emojiWrap
                }, " ", i.createElement(o.EmojiItem, {
                    className: s.emoji,
                    emoji: d
                })), "" !== u && i.createElement(i.Fragment, null, l && i.createElement(i.Fragment, null, " "), u)) : i.createElement(i.Fragment, null, u)
            }
        },
        641078: (e, t, n) => {
            "use strict";
            n.d(t, {
                getLeadingEmojiHtml: () => c,
                processTextWithLeadingEmoji: () => u
            });
            var i = n(927301),
                a = n(91160),
                o = n(847139),
                s = n(931924),
                r = n(787540),
                l = n(59181);
            const d = s.enabled("advanced_emoji_in_titles");

            function u(e) {
                const {
                    text: t,
                    textRender: n = e => e,
                    firstSegmentOnly: s = !1
                } = e, r = (0, i.getFirstSegmentOrCodePointString)(t), l = null !== r && (0, a.isSupportedEmoji)(r) ? r : o.EMPTY_EMOJI, u = s ? r || "" : t;
                if (!d || l === o.EMPTY_EMOJI) return {
                    leadingEmoji: "",
                    processedText: n(u)
                };
                return {
                    leadingEmoji: l,
                    processedText: n(u.replace(l, ""))
                }
            }

            function c(e) {
                const {
                    processedText: t,
                    leadingEmoji: n
                } = u({
                    text: e
                }), a = (0, i.htmlEscape)(t);
                if (!n) return a;
                return `${function(e){const t=(0,r.getTwemojiUrl)(e,"png");return`<span class=${l.tooltipEmojiWrap}>&nbsp<img class=${l.tooltipEmoji} src=${t} decoding="async" width="12" height="12" alt="" draggable="false"/></span>`}(n)}&nbsp;${a}`
            }
        },
        742231: (e, t, n) => {
            "use strict";
            n.d(t, {
                createRegExpList: () => s,
                getHighlightedChars: () => r,
                rankedSearch: () => o
            });
            var i = n(536794),
                a = n(10172);

            function o(e) {
                const {
                    data: t,
                    rules: n,
                    queryString: a,
                    isPreventedFromFiltering: o,
                    primaryKey: s,
                    secondaryKey: r = s,
                    optionalPrimaryKey: l,
                    tertiaryKey: d
                } = e;
                return t.map((e => {
                    const t = l && e[l] ? e[l] : e[s],
                        o = e[r],
                        u = d && e[d];
                    let c, h = 0;
                    return n.forEach((e => {
                        const {
                            re: n,
                            fullMatch: s
                        } = e;
                        if (n.lastIndex = 0, (0, i.isString)(t) && t && t.toLowerCase() === a.toLowerCase()) return h = 4, void(c = t.match(s) ? .index);
                        if ((0, i.isString)(t) && s.test(t)) return h = 3, void(c = t.match(s) ? .index);
                        if ((0, i.isString)(o) && s.test(o)) return h = 2, void(c = o.match(s) ? .index);
                        if ((0, i.isString)(o) && n.test(o)) return h = 2, void(c = o.match(n) ? .index);
                        if (Array.isArray(u))
                            for (const e of u)
                                if (s.test(e)) return h = 1, void(c = e.match(s) ? .index)
                    })), {
                        matchPriority: h,
                        matchIndex: c,
                        item: e
                    }
                })).filter((e => o || e.matchPriority)).sort(((e, t) => {
                    if (e.matchPriority < t.matchPriority) return 1;
                    if (e.matchPriority > t.matchPriority) return -1;
                    if (e.matchPriority === t.matchPriority) {
                        if (void 0 === e.matchIndex || void 0 === t.matchIndex) return 0;
                        if (e.matchIndex > t.matchIndex) return 1;
                        if (e.matchIndex < t.matchIndex) return -1
                    }
                    return 0
                })).map((({
                    item: e
                }) => e))
            }

            function s(e, t) {
                const n = [],
                    i = e.toLowerCase(),
                    o = e.split("").map(((e, t) => `(${0!==t?`[/\\s-]${(0,a.regexpEscape)(e)}`:(0,a.regexpEscape)(e)})`)).join("(.*?)") + "(.*)";
                return n.push({
                    fullMatch: new RegExp(`(${(0,a.regexpEscape)(e)})`, "i"),
                    re: new RegExp(`^${o}`, "i"),
                    reserveRe: new RegExp(o, "i"),
                    fuzzyHighlight: !0
                }), t && t.hasOwnProperty(i) && n.push({
                    fullMatch: t[i],
                    re: t[i],
                    fuzzyHighlight: !1
                }), n
            }

            function r(e, t, n) {
                const i = [];
                return e && n ? (n.forEach((e => {
                    const {
                        fullMatch: n,
                        re: a,
                        reserveRe: o
                    } = e;
                    n.lastIndex = 0, a.lastIndex = 0;
                    const s = n.exec(t),
                        r = s || a.exec(t) || o && o.exec(t);
                    if (e.fuzzyHighlight = !s, r)
                        if (e.fuzzyHighlight) {
                            let e = r.index;
                            for (let t = 1; t < r.length; t++) {
                                const n = r[t],
                                    a = r[t].length;
                                if (t % 2) {
                                    const t = n.startsWith(" ") || n.startsWith("/") || n.startsWith("-");
                                    i[t ? e + 1 : e] = !0
                                }
                                e += a
                            }
                        } else
                            for (let e = 0; e < r[0].length; e++) i[r.index + e] = !0
                })), i) : i
            }
        },
        56537: (e, t, n) => {
            "use strict";
            n.d(t, {
                useForceUpdate: () => i.useForceUpdate
            });
            var i = n(418428)
        },
        906132: (e, t, n) => {
            "use strict";
            var i = n(522134);

            function a() {}

            function o() {}
            o.resetWarningCache = a, e.exports = function() {
                function e(e, t, n, a, o, s) {
                    if (s !== i) {
                        var r = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw r.name = "Invariant Violation", r
                    }
                }

                function t() {
                    return e
                }
                e.isRequired = e;
                var n = {
                    array: e,
                    bool: e,
                    func: e,
                    number: e,
                    object: e,
                    string: e,
                    symbol: e,
                    any: e,
                    arrayOf: t,
                    element: e,
                    elementType: e,
                    instanceOf: t,
                    node: e,
                    objectOf: t,
                    oneOf: t,
                    oneOfType: t,
                    shape: t,
                    exact: t,
                    checkPropTypes: o,
                    resetWarningCache: a
                };
                return n.PropTypes = n, n
            }
        },
        719036: (e, t, n) => {
            e.exports = n(906132)()
        },
        522134: e => {
            "use strict";
            e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        632227: (e, t, n) => {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = n(882321)
        },
        695257: (e, t) => {
            "use strict";
            var n = Symbol.for("react.element"),
                i = Symbol.for("react.portal"),
                a = Symbol.for("react.fragment"),
                o = Symbol.for("react.strict_mode"),
                s = Symbol.for("react.profiler"),
                r = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                d = Symbol.for("react.forward_ref"),
                u = Symbol.for("react.suspense"),
                c = Symbol.for("react.memo"),
                h = Symbol.for("react.lazy"),
                v = Symbol.iterator;
            var m = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                p = Object.assign,
                f = {};

            function g(e, t, n) {
                this.props = e, this.context = t, this.refs = f, this.updater = n || m
            }

            function b() {}

            function S(e, t, n) {
                this.props = e, this.context = t, this.refs = f, this.updater = n || m
            }
            g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, g.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, b.prototype = g.prototype;
            var w = S.prototype = new b;
            w.constructor = S, p(w, g.prototype), w.isPureReactComponent = !0;
            var y = Array.isArray,
                C = Object.prototype.hasOwnProperty,
                _ = {
                    current: null
                },
                T = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function x(e, t, i) {
                var a, o = {},
                    s = null,
                    r = null;
                if (null != t)
                    for (a in void 0 !== t.ref && (r = t.ref), void 0 !== t.key && (s = "" + t.key), t) C.call(t, a) && !T.hasOwnProperty(a) && (o[a] = t[a]);
                var l = arguments.length - 2;
                if (1 === l) o.children = i;
                else if (1 < l) {
                    for (var d = Array(l), u = 0; u < l; u++) d[u] = arguments[u + 2];
                    o.children = d
                }
                if (e && e.defaultProps)
                    for (a in l = e.defaultProps) void 0 === o[a] && (o[a] = l[a]);
                return {
                    $$typeof: n,
                    type: e,
                    key: s,
                    ref: r,
                    props: o,
                    _owner: _.current
                }
            }

            function M(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var E = /\/+/g;

            function k(e, t) {
                return "object" == typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, (function(e) {
                        return t[e]
                    }))
                }("" + e.key) : t.toString(36)
            }

            function A(e, t, a, o, s) {
                var r = typeof e;
                "undefined" !== r && "boolean" !== r || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (r) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case i:
                                l = !0
                        }
                }
                if (l) return s = s(l = e), e = "" === o ? "." + k(l, 0) : o, y(s) ? (a = "", null != e && (a = e.replace(E, "$&/") + "/"), A(s, t, a, "", (function(e) {
                    return e
                }))) : null != s && (M(s) && (s = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(s, a + (!s.key || l && l.key === s.key ? "" : ("" + s.key).replace(E, "$&/") + "/") + e)), t.push(s)), 1;
                if (l = 0, o = "" === o ? "." : o + ":", y(e))
                    for (var d = 0; d < e.length; d++) {
                        var u = o + k(r = e[d], d);
                        l += A(r, t, a, u, s)
                    } else if (u = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = v && e[v] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof u)
                        for (e = u.call(e), d = 0; !(r = e.next()).done;) l += A(r = r.value, t, a, u = o + k(r, d++), s);
                    else if ("object" === r) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function I(e, t, n) {
                if (null == e) return e;
                var i = [],
                    a = 0;
                return A(e, i, "", "", (function(e) {
                    return t.call(n, e, a++)
                })), i
            }

            function H(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then((function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t)
                    }), (function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t)
                    })), -1 === e._status && (e._status = 0, e._result = t)
                }
                if (1 === e._status) return e._result.default;
                throw e._result
            }
            var D = {
                    current: null
                },
                R = {
                    transition: null
                },
                P = {
                    ReactCurrentDispatcher: D,
                    ReactCurrentBatchConfig: R,
                    ReactCurrentOwner: _
                };
            t.Children = {
                map: I,
                forEach: function(e, t, n) {
                    I(e, (function() {
                        t.apply(this, arguments)
                    }), n)
                },
                count: function(e) {
                    var t = 0;
                    return I(e, (function() {
                        t++
                    })), t
                },
                toArray: function(e) {
                    return I(e, (function(e) {
                        return e
                    })) || []
                },
                only: function(e) {
                    if (!M(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = g, t.Fragment = a, t.Profiler = s, t.PureComponent = S, t.StrictMode = o, t.Suspense = u, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = P, t.cloneElement = function(e, t, i) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var a = p({}, e.props),
                    o = e.key,
                    s = e.ref,
                    r = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (s = t.ref, r = _.current), void 0 !== t.key && (o = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (d in t) C.call(t, d) && !T.hasOwnProperty(d) && (a[d] = void 0 === t[d] && void 0 !== l ? l[d] : t[d])
                }
                var d = arguments.length - 2;
                if (1 === d) a.children = i;
                else if (1 < d) {
                    l = Array(d);
                    for (var u = 0; u < d; u++) l[u] = arguments[u + 2];
                    a.children = l
                }
                return {
                    $$typeof: n,
                    type: e.type,
                    key: o,
                    ref: s,
                    props: a,
                    _owner: r
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: l,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: r,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = x, t.createFactory = function(e) {
                var t = x.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: d,
                    render: e
                }
            }, t.isValidElement = M, t.lazy = function(e) {
                return {
                    $$typeof: h,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: H
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: c,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = R.transition;
                R.transition = {};
                try {
                    e()
                } finally {
                    R.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return D.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return D.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return D.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return D.current.useEffect(e, t)
            }, t.useId = function() {
                return D.current.useId()
            }, t.useImperativeHandle = function(e, t, n) {
                return D.current.useImperativeHandle(e, t, n)
            }, t.useInsertionEffect = function(e, t) {
                return D.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return D.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return D.current.useMemo(e, t)
            }, t.useReducer = function(e, t, n) {
                return D.current.useReducer(e, t, n)
            }, t.useRef = function(e) {
                return D.current.useRef(e)
            }, t.useState = function(e) {
                return D.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, n) {
                return D.current.useSyncExternalStore(e, t, n)
            }, t.useTransition = function() {
                return D.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, n) => {
            "use strict";
            e.exports = n(695257)
        },
        870596: e => {
            e.exports = {
                summary: "summary-ynHBVe1n",
                hovered: "hovered-ynHBVe1n",
                caret: "caret-ynHBVe1n"
            }
        },
        993265: e => {
            e.exports = {
                copyLink: "copyLink-ue0pvX52",
                copyLinkMobile: "copyLinkMobile-ue0pvX52",
                accessibleLabel: "accessibleLabel-ue0pvX52"
            }
        },
        426978: e => {
            e.exports = {
                item: "item-KMkDzD5K",
                accessible: "accessible-KMkDzD5K",
                round: "round-KMkDzD5K",
                active: "active-KMkDzD5K"
            }
        },
        341110: e => {
            e.exports = {
                accessible: "accessible-raQdxQp0"
            }
        },
        11064: e => {
            e.exports = {
                button: "button-Y1TCZogJ",
                active: "active-Y1TCZogJ"
            }
        },
        882852: e => {
            e.exports = {
                title: "title-dYizlxEN"
            }
        },
        83157: e => {
            e.exports = {
                button: "button-ptpAHg8E",
                withText: "withText-ptpAHg8E",
                withoutText: "withoutText-ptpAHg8E"
            }
        },
        308645: e => {
            e.exports = {
                spinnerWrap: "spinnerWrap-cZT0OZe0"
            }
        },
        335765: e => {
            e.exports = {
                wrap: "wrap-n5bmFxyX"
            }
        },
        942020: e => {
            e.exports = {
                button: "button-b3Cgff6l",
                group: "group-b3Cgff6l",
                menu: "menu-b3Cgff6l",
                betaBadge: "betaBadge-b3Cgff6l",
                newBadge: "newBadge-b3Cgff6l",
                label: "label-b3Cgff6l"
            }
        },
        332597: e => {
            e.exports = {
                customTradingViewStyleButton: "customTradingViewStyleButton-zigjK1n2",
                withoutIcon: "withoutIcon-zigjK1n2"
            }
        },
        944404: e => {
            e.exports = {
                dropdown: "dropdown-l0nf43ai",
                label: "label-l0nf43ai",
                smallWidthTitle: "smallWidthTitle-l0nf43ai",
                smallWidthMenuItem: "smallWidthMenuItem-l0nf43ai",
                smallWidthWrapper: "smallWidthWrapper-l0nf43ai"
            }
        },
        133759: e => {
            e.exports = {
                value: "value-gwXludjS",
                selected: "selected-gwXludjS"
            }
        },
        958839: e => {
            e.exports = {
                smallWidthMenuItem: "smallWidthMenuItem-RmqZNwwp",
                menuItem: "menuItem-RmqZNwwp",
                remove: "remove-RmqZNwwp",
                signal: "signal-RmqZNwwp",
                "highlight-animation": "highlight-animation-RmqZNwwp"
            }
        },
        209899: e => {
            e.exports = {
                button: "button-S_1OCXUK",
                menu: "menu-S_1OCXUK",
                dropdown: "dropdown-S_1OCXUK",
                menuContent: "menuContent-S_1OCXUK",
                section: "section-S_1OCXUK",
                smallTabletSectionTitle: "smallTabletSectionTitle-S_1OCXUK",
                addCustomInterval: "addCustomInterval-S_1OCXUK",
                desktop: "desktop-S_1OCXUK",
                group: "group-S_1OCXUK"
            }
        },
        205910: e => {
            e.exports = {
                row: "row-IFnWgzyS",
                rowInner: "rowInner-IFnWgzyS",
                smallRow: "smallRow-IFnWgzyS",
                rowLabel: "rowLabel-IFnWgzyS",
                smallRowLabel: "smallRowLabel-IFnWgzyS",
                rowButtons: "rowButtons-IFnWgzyS",
                layoutButtonWrap: "layoutButtonWrap-IFnWgzyS",
                accessible: "accessible-IFnWgzyS",
                smallWidth: "smallWidth-IFnWgzyS",
                layoutButton: "layoutButton-IFnWgzyS",
                hovered: "hovered-IFnWgzyS",
                isActive: "isActive-IFnWgzyS",
                smallWidthLayoutButton: "smallWidthLayoutButton-IFnWgzyS",
                layoutButtons: "layoutButtons-IFnWgzyS"
            }
        },
        58663: e => {
            e.exports = {
                toggler: "toggler-WlD4m0Iu",
                hovered: "hovered-WlD4m0Iu",
                label: "label-WlD4m0Iu",
                centered: "centered-WlD4m0Iu",
                checked: "checked-WlD4m0Iu",
                switcherLabel: "switcherLabel-WlD4m0Iu"
            }
        },
        886901: e => {
            e.exports = {
                button: "button-aGeQPIIx",
                dropdown: "dropdown-aGeQPIIx",
                layoutType: "layoutType-aGeQPIIx",
                title: "title-aGeQPIIx",
                syncCharts: "syncCharts-aGeQPIIx",
                mobile: "mobile-aGeQPIIx",
                tabletWrapper: "tabletWrapper-aGeQPIIx",
                icon: "icon-aGeQPIIx",
                syncListWrapper: "syncListWrapper-aGeQPIIx",
                switcher: "switcher-aGeQPIIx",
                switchLabelWrap: "switchLabelWrap-aGeQPIIx",
                switchLabel: "switchLabel-aGeQPIIx",
                iconWrap: "iconWrap-aGeQPIIx",
                infoIcon: "infoIcon-aGeQPIIx",
                accessibleLabel: "accessibleLabel-aGeQPIIx"
            }
        },
        341111: e => {
            e.exports = {
                button: "button-gn9HMufu"
            }
        },
        504957: e => {
            e.exports = {
                full: "full-BrS3b3RQ",
                last: "last-BrS3b3RQ",
                medium: "medium-BrS3b3RQ"
            }
        },
        732707: e => {
            e.exports = {
                button: "button-ZuDkGGhF",
                isDisabled: "isDisabled-ZuDkGGhF"
            }
        },
        123568: e => {
            e.exports = {
                saveString: "saveString-XVd1Kfjg",
                hidden: "hidden-XVd1Kfjg",
                loader: "loader-XVd1Kfjg"
            }
        },
        671837: e => {
            e.exports = {
                menuBtnWrap: "menuBtnWrap-yyMUOAN9",
                menu: "menu-yyMUOAN9",
                hintPlaceholder: "hintPlaceholder-yyMUOAN9",
                hintWrapper: "hintWrapper-yyMUOAN9",
                hintText: "hintText-yyMUOAN9",
                hintButton: "hintButton-yyMUOAN9",
                hintButtons: "hintButtons-yyMUOAN9",
                hintAdditionalButton: "hintAdditionalButton-yyMUOAN9",
                opened: "opened-yyMUOAN9",
                hover: "hover-yyMUOAN9",
                clicked: "clicked-yyMUOAN9",
                autoSaveWrapper: "autoSaveWrapper-yyMUOAN9",
                sharingWrapper: "sharingWrapper-yyMUOAN9",
                button: "button-yyMUOAN9",
                buttonSmallPadding: "buttonSmallPadding-yyMUOAN9",
                hintPlaceHolder: "hintPlaceHolder-yyMUOAN9",
                smallHintPlaceHolder: "smallHintPlaceHolder-yyMUOAN9",
                popupItemRowTabletSmall: "popupItemRowTabletSmall-yyMUOAN9",
                shortcut: "shortcut-yyMUOAN9",
                toolTitle: "toolTitle-yyMUOAN9",
                toolTitleMobile: "toolTitleMobile-yyMUOAN9",
                layoutItem: "layoutItem-yyMUOAN9",
                layoutMeta: "layoutMeta-yyMUOAN9",
                toolbox: "toolbox-yyMUOAN9",
                toolboxSmall: "toolboxSmall-yyMUOAN9",
                layoutTitle: "layoutTitle-yyMUOAN9",
                layoutItemWrap: "layoutItemWrap-yyMUOAN9",
                layoutItemWrapSmall: "layoutItemWrapSmall-yyMUOAN9",
                layoutTitleSmall: "layoutTitleSmall-yyMUOAN9",
                textWrap: "textWrap-yyMUOAN9",
                text: "text-yyMUOAN9",
                withIcon: "withIcon-yyMUOAN9",
                sharingLabelWrap: "sharingLabelWrap-yyMUOAN9",
                titleSharingLabel: "titleSharingLabel-yyMUOAN9",
                switcherLabel: "switcherLabel-yyMUOAN9",
                iconWrap: "iconWrap-yyMUOAN9",
                infoIcon: "infoIcon-yyMUOAN9",
                accessibleLabel: "accessibleLabel-yyMUOAN9"
            }
        },
        381890: e => {
            e.exports = {
                button: "button-cq__ntSC",
                smallLeftPadding: "smallLeftPadding-cq__ntSC",
                text: "text-cq__ntSC",
                uppercase: "uppercase-cq__ntSC"
            }
        },
        154914: e => {
            e.exports = {
                description: "description-jgoQcEnP"
            }
        },
        990470: e => {
            e.exports = {
                wrap: "wrap-HXSqojvq",
                titleWrap: "titleWrap-HXSqojvq",
                indicators: "indicators-HXSqojvq",
                title: "title-HXSqojvq",
                icon: "icon-HXSqojvq",
                text: "text-HXSqojvq",
                titleTabletSmall: "titleTabletSmall-HXSqojvq",
                labelRow: "labelRow-HXSqojvq",
                label: "label-HXSqojvq"
            }
        },
        763591: e => {
            e.exports = {
                menu: "menu-hcofKPms",
                menuSmallTablet: "menuSmallTablet-hcofKPms",
                menuItemHeaderTabletSmall: "menuItemHeaderTabletSmall-hcofKPms",
                menuItemHeader: "menuItemHeader-hcofKPms"
            }
        },
        809952: e => {
            e.exports = {
                wrap: "wrap-jiC5bgmi",
                full: "full-jiC5bgmi",
                first: "first-jiC5bgmi",
                last: "last-jiC5bgmi",
                medium: "medium-jiC5bgmi",
                buttonWithFavorites: "buttonWithFavorites-jiC5bgmi"
            }
        },
        697045: e => {
            e.exports = {
                icon: "icon-uMfL97K2"
            }
        },
        93935: (e, t, n) => {
            "use strict";
            n.d(t, {
                AccessibleIconButton: () => o
            });
            var i = n(50959),
                a = n(801036);
            const o = (0, i.forwardRef)((function(e, t) {
                const {
                    tooltip: n,
                    ...o
                } = e;
                return i.createElement(a.ToolWidgetIconButton, {
                    "aria-label": n,
                    ...o,
                    tag: "button",
                    ref: t,
                    "data-tooltip": n,
                    "data-tooltip-show-on-focus": "true"
                })
            }))
        },
        884557: (e, t, n) => {
            "use strict";
            n.d(t, {
                AccessibleMenuButton: () => r
            });
            var i = n(50959),
                a = n(267521),
                o = n(327711),
                s = n(914579);
            const r = (0, i.forwardRef)((function(e, t) {
                const {
                    tooltip: n,
                    tag: r,
                    buttonRef: l,
                    reference: d,
                    ...u
                } = e, c = (0, a.useFunctionalRefObject)(d ? ? null);
                return i.createElement(o.ToolWidgetMenu, {
                    "aria-label": n,
                    ...u,
                    ref: t,
                    tag: r ? ? "button",
                    reference: l ? ? c,
                    "data-tooltip": n,
                    onMenuKeyDown: s.handleAccessibleMenuKeyDown,
                    onMenuFocus: e => (0, s.handleAccessibleMenuFocus)(e, l ? ? c)
                })
            }))
        },
        931101: (e, t, n) => {
            "use strict";
            n.d(t, {
                CollapsibleSection: () => l
            });
            var i = n(50959),
                a = n(497754),
                o = n.n(a),
                s = n(416293),
                r = n(870596);
            const l = (0, i.forwardRef)((function(e, t) {
                const {
                    open: n,
                    summary: a,
                    children: l,
                    onStateChange: d,
                    tabIndex: u,
                    className: c,
                    ...h
                } = e;
                return i.createElement(i.Fragment, null, i.createElement("div", { ...h,
                    className: o()(c, r.summary),
                    onClick: function() {
                        d && d(!n)
                    },
                    "data-open": n,
                    "aria-expanded": n,
                    ref: t,
                    tabIndex: u
                }, a, i.createElement(s.ToolWidgetCaret, {
                    className: r.caret,
                    dropped: Boolean(n)
                })), n && l)
            }))
        },
        26759: (e, t, n) => {
            "use strict";
            n.d(t, {
                CopyLabel: () => d
            });
            var i = n(50959),
                a = n(497754),
                o = n(378338),
                s = n(263361),
                r = n(591800),
                l = n(993265);
            const d = (0, i.forwardRef)(((e, t) => {
                const {
                    role: d,
                    isSmall: u,
                    onClick: c
                } = e, [h, v] = (0, s.useRovingTabindexElement)(t);
                return i.createElement("div", {
                    ref: h,
                    role: d,
                    className: a(l.copyLink, u && l.copyLinkMobile, l.accessibleLabel),
                    onClick: c,
                    tabIndex: v,
                    onKeyDown: function(e) {
                        if (e.target !== e.currentTarget) return;
                        const t = (0, r.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), h.current instanceof HTMLElement && h.current.click())
                    },
                    "data-role": "menuitem"
                }, o.t(null, void 0, n(181939)))
            }))
        },
        762801: (e, t, n) => {
            "use strict";
            n.d(t, {
                FavoriteItem: () => u
            });
            var i = n(50959),
                a = n(497754),
                o = n(591800),
                s = n(263361),
                r = n(641078),
                l = n(220274),
                d = n(426978);

            function u(e) {
                const {
                    className: t,
                    children: n,
                    item: u,
                    onApply: c,
                    isActive: h,
                    href: v,
                    target: m
                } = e, p = u.name ? .trim() ? ? " ", [f, g] = (0, s.useRovingTabindexElement)(null), b = v ? "a" : c ? "button" : "div", S = u.tooltip ? ? p, w = (0, r.getLeadingEmojiHtml)(S);
                return i.createElement(b, {
                    ref: f,
                    type: c && !v ? "button" : void 0,
                    className: a(t, d.item, d.accessible, "apply-common-tooltip", "common-tooltip-html"),
                    onClick: function(e) {
                        if (e.stopPropagation(), c && v) {
                            if ((0, o.modifiersFromEvent)(e) !== o.Modifiers.None || 1 === e.button) return;
                            e.preventDefault()
                        }
                        c ? .(u)
                    },
                    onKeyDown: "a" === b ? function(e) {
                        32 === (0, o.hashFromEvent)(e) && (e.preventDefault(), f.current ? .click())
                    } : void 0,
                    "data-tooltip": w,
                    "aria-label": S,
                    tabIndex: g,
                    href: "a" === b ? v : void 0,
                    target: "a" === b ? m : void 0
                }, i.createElement("div", {
                    className: a(d.round, h && d.active)
                }, n || i.createElement(l.LeadingEmojiText, {
                    text: p,
                    firstSegmentOnly: !0
                })))
            }
        },
        198338: (e, t, n) => {
            "use strict";
            n.d(t, {
                MenuRemoveButton: () => c
            });
            var i = n(50959),
                a = n(497754),
                o = n.n(a),
                s = n(444372),
                r = n(263361),
                l = n(636268),
                d = n(460925),
                u = n(11064);

            function c(e) {
                const {
                    onClick: t,
                    isActive: a,
                    onKeyDown: c,
                    ...h
                } = e, [v, m] = (0, r.useRovingTabindexElement)(null);
                return i.createElement("button", {
                    ref: v,
                    tabIndex: m,
                    onClick: t,
                    onKeyDown: c,
                    className: o()(u.button, a && u.active, "apply-common-tooltip"),
                    "aria-label": s.t(null, void 0, n(767410)),
                    "data-tooltip": s.t(null, void 0, n(767410)),
                    type: "button"
                }, i.createElement(l.RemoveButton, { ...h,
                    isActive: a,
                    title: "",
                    icon: d
                }))
            }
        },
        614931: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolTitle: () => r
            });
            var i = n(50959),
                a = n(497754),
                o = n.n(a),
                s = n(882852);

            function r(e) {
                const {
                    className: t,
                    text: n,
                    id: a,
                    role: r,
                    ariaHidden: l
                } = e;
                return i.createElement("div", {
                    className: o()(s.title, t),
                    id: a,
                    role: r,
                    "aria-hidden": l
                }, n)
            }
        },
        50117: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetCollapsibleButton: () => l
            });
            var i = n(50959),
                a = n(497754),
                o = n(305014),
                s = n(83157);
            const r = ["medium", "small"],
                l = (0, i.forwardRef)((function(e, t) {
                    const {
                        text: n,
                        className: l,
                        displayMode: d,
                        collapseWhen: u = r,
                        ...c
                    } = e, h = !u.includes(d);
                    return i.createElement(o.ToolWidgetButton, { ...c,
                        ref: t,
                        text: h ? n : void 0,
                        className: a(l, s.button, h ? s.withText : s.withoutText)
                    })
                }))
        },
        645355: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetMenuSpinner: () => l
            });
            var i = n(50959),
                a = n(497754),
                o = n.n(a),
                s = n(265005),
                r = n(308645);

            function l(e) {
                const {
                    className: t
                } = e;
                return i.createElement("div", {
                    className: o()(r.spinnerWrap, t)
                }, i.createElement(s.Loader, null))
            }
        },
        886331: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetRowWrap: () => s
            });
            var i = n(50959),
                a = n(497754),
                o = n(335765);
            const s = i.forwardRef(((e, t) => {
                const {
                    children: n,
                    className: s,
                    ...r
                } = e;
                return i.createElement("div", {
                    className: a(s, o.wrap),
                    ref: t,
                    ...r
                }, n)
            }))
        },
        895587: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_TOOLBAR_BUTTON_THEME: () => s,
                ToolbarButton: () => r
            });
            var i = n(50959),
                a = n(305014),
                o = n(263361);
            const s = a.DEFAULT_TOOL_WIDGET_BUTTON_THEME,
                r = (0, i.forwardRef)((function(e, t) {
                    const {
                        tooltip: n,
                        ...s
                    } = e, [r, l] = (0, o.useRovingTabindexElement)(t);
                    return i.createElement(a.ToolWidgetButton, {
                        "aria-label": n,
                        ...s,
                        tag: "button",
                        ref: r,
                        tabIndex: l,
                        "data-tooltip": n
                    })
                }))
        },
        55629: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolbarCollapsibleButton: () => s
            });
            var i = n(50959),
                a = n(263361),
                o = n(50117);

            function s(e) {
                const {
                    tooltip: t,
                    ...n
                } = e, [s, r] = (0, a.useRovingTabindexElement)(null);
                return i.createElement(o.ToolWidgetCollapsibleButton, {
                    "aria-label": t,
                    ...n,
                    tag: "button",
                    tabIndex: r,
                    ref: s,
                    "data-tooltip": t
                })
            }
        },
        375948: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolbarIconButton: () => s
            });
            var i = n(50959),
                a = n(263361),
                o = n(93935);
            const s = (0, i.forwardRef)((function(e, t) {
                const [n, s] = (0, a.useRovingTabindexElement)(t);
                return i.createElement(o.AccessibleIconButton, { ...e,
                    ref: n,
                    tabIndex: s
                })
            }))
        },
        721270: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolbarMenuButton: () => l
            });
            var i = n(50959),
                a = n(267521),
                o = n(263361),
                s = n(375185),
                r = n(884557);
            const l = (0, i.forwardRef)((function(e, t) {
                const {
                    tooltip: n,
                    menuReference: l = null,
                    ...d
                } = e, [u, c] = (0, o.useRovingTabindexElement)(null), h = (0, a.useFunctionalRefObject)(l);
                return i.createElement(r.AccessibleMenuButton, {
                    "aria-label": n,
                    "aria-haspopup": "menu",
                    ...s.MouseClickAutoBlurHandler.attributes(),
                    ...d,
                    ref: t,
                    tag: "button",
                    buttonRef: u,
                    tabIndex: c,
                    menuReference: h,
                    tooltip: n
                })
            }))
        },
        794618: (e, t, n) => {
            "use strict";
            n.d(t, {
                getRestrictedToolSet: () => ji
            });
            var i = n(931924),
                a = n(50959),
                o = n(719036),
                s = n(79205),
                r = n(444372),
                l = n(167653),
                d = n(870855),
                u = n(14283),
                c = n(721270),
                h = n(886331),
                v = n(895587);
            class m extends a.PureComponent {
                constructor() {
                    super(...arguments), this._handleClick = () => {
                        const {
                            onClick: e,
                            onClickArg: t
                        } = this.props;
                        e && e(t)
                    }
                }
                render() {
                    const {
                        className: e,
                        icon: t,
                        hint: n,
                        text: i,
                        isDisabled: o,
                        isActive: s,
                        onClick: r,
                        onClickArg: l,
                        ...d
                    } = this.props;
                    return a.createElement(v.ToolbarButton, { ...d,
                        icon: t,
                        text: i,
                        tooltip: n,
                        isDisabled: o,
                        isActive: s,
                        isGrouped: !0,
                        onClick: this._handleClick,
                        className: e
                    })
                }
            }
            var p = n(93916),
                f = n(18182),
                g = n(642709),
                b = n(62804),
                S = n(371830),
                w = n(296538),
                y = n(388741),
                C = n(763341),
                _ = n(591800),
                T = n(887208),
                x = n(355734);

            function M(e) {
                const {
                    orientation: t,
                    onKeyDown: n,
                    ...i
                } = e;
                return a.createElement("div", { ...i,
                    role: "radiogroup",
                    "aria-orientation": t,
                    onKeyDown: (0, C.createSafeMulticastEventHandler)((function(e) {
                        if (e.defaultPrevented) return;
                        if (!(document.activeElement instanceof HTMLElement)) return;
                        const n = (0, _.hashFromEvent)(e);
                        if ("vertical" !== t && 38 !== n && 40 !== n) return;
                        if ("vertical" === t && 37 !== n && 39 !== n) return;
                        const i = (a = e.currentTarget, Array.from(a.querySelectorAll('[role="radio"]:not([disabled]):not([aria-disabled])')).filter((0,
                            x.createScopedVisibleElementFilter)(a))).sort(T.navigationOrderComparator);
                        var a;
                        if (0 === i.length) return;
                        const o = i.indexOf(document.activeElement);
                        if (-1 === o) return;
                        e.preventDefault();
                        const s = () => {
                                const e = (o + i.length - 1) % i.length;
                                i[o].dispatchEvent(new CustomEvent("roving-tabindex:secondary-element")), i[e].dispatchEvent(new CustomEvent("roving-tabindex:main-element")), i[e].focus()
                            },
                            r = () => {
                                const e = (o + i.length + 1) % i.length;
                                i[o].dispatchEvent(new CustomEvent("roving-tabindex:secondary-element")), i[e].dispatchEvent(new CustomEvent("roving-tabindex:main-element")), i[e].focus()
                            };
                        switch (n) {
                            case 38:
                                "vertical" !== t && s();
                                break;
                            case 40:
                                "vertical" !== t && r();
                                break;
                            case 37:
                                "vertical" === t && s();
                                break;
                            case 39:
                                "vertical" === t && r()
                        }
                    }), n)
                })
            }
            var E = n(184981),
                k = n(383738),
                A = n(377454),
                I = n(399578),
                H = n(356943),
                D = n(942020);
            const R = (0, S.registryContextType)();

            function P(e) {
                return !l.linking.supportedChartStyles.value() ? .includes(e)
            }
            const V = "ITEMS_DIVIDER",
                B = [
                    [0, 1, 9, 19, 21],
                    [2, 14, 15],
                    [3, 16, 10],
                    [13, 12],
                    [17, 18, 20],
                    [8, 4, 7, 5, 6, 11]
                ],
                Z = new Set([]),
                F = new Set([]);
            class O extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._handleChangeStyle = e => {
                        const {
                            favorites: t,
                            lastSelectedNotFavorite: n,
                            activeStyle: i
                        } = this.state;
                        this.setState({
                            activeStyle: e,
                            lastSelectedNotFavorite: t.includes(i) ? n : i
                        })
                    }, this._handleSelectStyle = e => {
                        const {
                            chartWidgetCollection: t
                        } = this.context;
                        e !== t.activeChartStyle.value() && t.setChartStyleToWidget(e)
                    }, this._handleClickFavorite = e => {
                        this._isStyleFavorited(e) ? this._handleRemoveFavorite(e) : this._handleAddFavorite(e)
                    }, this._boundForceUpdate = () => {
                        this.forceUpdate()
                    }, this._handleQuickClick = e => {
                        this._handleSelectStyle(e), this._trackClick()
                    }, (0, S.validateRegistry)(t, {
                        chartWidgetCollection: o.any.isRequired,
                        favoriteChartStylesService: o.any.isRequired
                    });
                    const {
                        chartWidgetCollection: n,
                        favoriteChartStylesService: i
                    } = t, a = n.activeChartStyle.value(), s = i.get(), r = new Set((0, w.allChartStyles)());
                    this.state = {
                        activeStyle: a,
                        favorites: s,
                        styles: B.reduce(((e, t) => {
                            const n = t.filter((e => r.has(e)));
                            return n.length && (e.length && n.unshift(V), e.push(...n)), e
                        }), [])
                    }
                }
                componentDidMount() {
                    const {
                        chartWidgetCollection: e,
                        favoriteChartStylesService: t
                    } = this.context;
                    e.activeChartStyle.subscribe(this._handleChangeStyle), t.getOnChange().subscribe(this, this._handleChangeSettings), l.linking.supportedChartStyles.subscribe(this._boundForceUpdate)
                }
                componentWillUnmount() {
                    const {
                        chartWidgetCollection: e,
                        favoriteChartStylesService: t
                    } = this.context;
                    e.activeChartStyle.unsubscribe(this._handleChangeStyle), t.getOnChange().unsubscribe(this, this._handleChangeSettings), l.linking.supportedChartStyles.unsubscribe(this._boundForceUpdate)
                }
                render() {
                    const {
                        isShownQuicks: e,
                        displayMode: t = "full",
                        id: i
                    } = this.props, {
                        activeStyle: o,
                        favorites: l,
                        styles: v,
                        lastSelectedNotFavorite: b
                    } = this.state, S = "small" !== t && e && 0 !== l.length, w = [...l];
                    w.includes(o) ? void 0 !== b && w.push(b) : w.push(o);
                    const C = S && w.length > 1;
                    return a.createElement(f.MatchMedia, {
                        rule: g.DialogBreakpoints.TabletSmall
                    }, (e => {
                        const t = v.map(((t, n) => t === V ? a.createElement(p.PopupMenuSeparator, {
                            key: `separator-${n}`
                        }) : this._renderPopupMenuItem(t, t === o, e)));
                        return a.createElement(h.ToolWidgetRowWrap, {
                            id: i
                        }, C && a.createElement(M, {
                            orientation: "horizontal",
                            className: D.group
                        }, w.map(((e, t) => a.createElement(m, {
                            role: "radio",
                            className: D.button,
                            icon: u.SERIES_ICONS[e],
                            "aria-checked": S && o === e,
                            isActive: S && o === e,
                            isDisabled: P(e),
                            key: t,
                            hint: (0, y.getTranslatedChartStyleName)(e),
                            onClick: S ? this._handleQuickClick : void 0,
                            onClickArg: e,
                            "data-value": d.STYLE_SHORT_NAMES[e]
                        })))), a.createElement(c.ToolbarMenuButton, {
                            arrow: Boolean(C),
                            content: C ? void 0 : a.createElement(h.ToolWidgetRowWrap, null, a.createElement(s.Icon, {
                                icon: u.SERIES_ICONS[o]
                            })),
                            tooltip: C ? r.t(null, void 0, n(127246)) : (0, y.getTranslatedChartStyleName)(o),
                            className: D.menu,
                            isDrawer: e,
                            onClick: this._trackClick,
                            menuRole: "treegrid"
                        }, t))
                    }))
                }
                _renderPopupMenuItem(e, t, n) {
                    const {
                        isFavoritingAllowed: i
                    } = this.props, o = this._isStyleFavorited(e);
                    return a.createElement(E.AccessibleMenuItem, {
                        key: `chart-type-${e}`,
                        role: "row",
                        theme: n ? b.multilineLabelWithIconAndToolboxTheme : void 0,
                        icon: u.SERIES_ICONS[e],
                        isActive: t,
                        "aria-selected": t,
                        isDisabled: P(e),
                        label: a.createElement("div", {
                            className: D.label
                        }, (0, y.getTranslatedChartStyleName)(e) || "", F.has(e) && a.createElement(A.Badge, {
                            className: D.betaBadge,
                            size: A.BadgeSize.XSmall
                        }, "BETA"), Z.has(e) && a.createElement(I.BadgeNew, {
                            className: D.newBadge
                        })),
                        onClick: this._handleSelectStyle,
                        onClickArg: e,
                        showToolboxOnHover: !o,
                        showToolboxOnFocus: !0,
                        toolbox: i && a.createElement(k.MenuFavoriteButton, {
                            isActive: t,
                            isFilled: o,
                            onClick: () => this._handleClickFavorite(e)
                        }),
                        "data-value": d.STYLE_SHORT_NAMES[e]
                    })
                }
                _handleChangeSettings(e) {
                    this.setState({
                        lastSelectedNotFavorite: void 0,
                        favorites: e
                    })
                }
                _isStyleFavorited(e) {
                    return -1 !== this.state.favorites.indexOf(e)
                }
                _handleAddFavorite(e) {
                    const {
                        favorites: t
                    } = this.state, {
                        favoriteChartStylesService: n
                    } = this.context;
                    n.set([...t, e])
                }
                _handleRemoveFavorite(e) {
                    const {
                        favorites: t
                    } = this.state, {
                        favoriteChartStylesService: n
                    } = this.context;
                    n.set(t.filter((t => t !== e)))
                }
                _trackClick() {
                    (0, H.trackButtonClick)("top toolbar", "chart style")
                }
            }
            O.contextType = R;
            var N = n(55629),
                W = n(345848),
                z = n(184277),
                L = n(301393);
            const U = (0, S.registryContextType)();
            class j extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({
                            isActive: e
                        })
                    }, this._handleClick = e => {
                        (0, W.trackEvent)("GUI", "Chart Header Toolbar", "compare"), (0, H.trackButtonClick)("top toolbar", "compare"), this._compareDialogRenderer ? .show({
                            shouldReturnFocus: (0, z.isKeyboardClick)(e)
                        })
                    }, (0, S.validateRegistry)(t, {
                        chartWidgetCollection: o.any.isRequired
                    }), this.state = {
                        isActive: !1
                    }, this._compareDialogRenderer = this.context.chartWidgetCollection.getCompareDialogRenderer()
                }
                componentDidMount() {
                    this._compareDialogRenderer ? .visible().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this._compareDialogRenderer ? .visible().unsubscribe(this._updateState)
                }
                render() {
                    const {
                        isActive: e
                    } = this.state;
                    return a.createElement(N.ToolbarCollapsibleButton, { ...this.props,
                        icon: L,
                        isOpened: e,
                        onClick: this._handleClick,
                        collapseWhen: ["full", "medium", "small"],
                        tooltip: r.t(null, void 0, n(253942)),
                        "aria-haspopup": "dialog"
                    })
                }
            }
            j.contextType = U;
            var K = n(851995),
                q = n(497754),
                $ = n.n(q),
                G = n(650151),
                Q = n(634993),
                X = n(914579),
                Y = n(604286),
                J = n(87347),
                ee = n(640646),
                te = n(111332),
                ne = n(971417);
            const ie = (0, n(735566).getLogger)("FavoritesInfo");

            function ae(e) {
                if (0 === e.length) return Promise.resolve([]);
                ie.logNormal("Requesting favorites info");
                const t = [],
                    n = new Map,
                    i = new Map,
                    a = new Map;
                return e.forEach((e => {
                    switch (e.type) {
                        case "java":
                            a.set(e.studyId, e);
                            break;
                        case "pine":
                            (0, ne.isPublishedPineId)(e.pineId) ? n.set(e.pineId, e): i.set(e.pineId, e);
                            break;
                        default:
                            (0, G.assert)(!1, `unknown favorite type ${JSON.stringify(e)}`)
                    }
                })), 0 !== a.size && t.push((0, J.studyMetaInfoRepository)().findAllJavaStudies().then((e => {
                    const t = new Map;
                    for (const n of e) !n.is_hidden_study && a.has(n.id) && t.set(n.id, {
                        name: n.description,
                        localizedName: n.description_localized,
                        studyMarketShittyObject: n
                    });
                    return t
                })).then((e => {
                    const t = oe(a, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map((e => e.studyId));
                        ie.logWarn(`Cannot find java scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                }))), t.push(function(e) {
                    const t = new Map;
                    if (0 === e.length) return Promise.resolve(t);
                    return Promise.resolve(ee.info(e).promise()).then((e => {
                        if (void 0 !== e)
                            for (const n of e) t.set(n.scriptIdPart, {
                                name: n.scriptName,
                                agreeCount: n.agreeCount,
                                authorUsername: n.author.username,
                                studyMarketShittyObject: n
                            });
                        return t
                    }))
                }(Array.from(n.keys())).then((e => {
                    const t = oe(n, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map((e => e.pineId));
                        ie.logWarn(`Cannot find pub scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                }))), t.push(function(e) {
                    const t = new Map;
                    return new Promise((n => {
                        (function(e) {
                            if (0 === e.length) return Promise.resolve(e);
                            return Promise.resolve(function(e) {
                                return e.filter((e => (0, ne.isStandardPineId)(e) || (0, ne.isCustomPineId)(e)))
                            }(e))
                        })(e).then((e => {
                            if (0 === e.length) return n(t);
                            (0, te.requestInfoForScripts)(e).then((i => {
                                const a = new Set(e);
                                for (const e of i) a.has(e.scriptIdPart) && t.set(e.scriptIdPart, {
                                    name: e.scriptName,
                                    studyMarketShittyObject: e
                                });
                                n(t)
                            }))
                        }))
                    }))
                }(Array.from(i.keys())).then((e => {
                    const t = oe(i, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map((e => e.pineId));
                        ie.logWarn(`Cannot find pine scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                }))), Promise.all(t).then((e => (ie.logNormal("Requesting favorites info finished"), e.reduce(((e, t) => e.concat(t)), []))))
            }

            function oe(e, t) {
                const n = {
                    items: [],
                    notFoundItems: []
                };
                return e.forEach(((e, i) => {
                    const a = t.get(i);
                    void 0 !== a ? n.items.push({
                        item: e,
                        info: a
                    }) : n.notFoundItems.push(e)
                })), n
            }
            var se = n(545372),
                re = n(87913),
                le = n(645355),
                de = n(676864),
                ue = n(251954),
                ce = n(424408),
                he = n(400349),
                ve = n(203723);

            function me(e) {
                let t = r.t(e.scriptName || "", {
                    context: "study"
                }, n(783477));
                const i = e.extra.financialPeriod;
                return i && (t += ` · ${(0,ve.financialPeriodToString)(i)}`), t
            }
            n(139681);
            var pe = n(563481),
                fe = n(944404);
            const ge = (0, Y.hotKeySerialize)({
                    keys: ["/"],
                    text: "{0}"
                }),
                be = (0, S.registryContextType)();
            class Se extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._promise = null, this._menu = a.createRef(), this._menuItemsContainer = a.createRef(), this._favoriteFundamentalsModel = he.FavoriteFundamentals.getInstance(),
                        this._setActiveState = e => {
                            this.setState({
                                isActive: e
                            })
                        }, this._handleClick = e => {
                            const {
                                studyMarket: t
                            } = this.props;
                            this.setState({
                                isActive: !0
                            }, (() => {
                                t.visible().value() ? t.hide() : t.show({
                                    shouldReturnFocus: (0, z.isKeyboardClick)(e)
                                })
                            })), this._trackClick()
                        }, this._handleSelectIndicator = e => {
                            e = (0, G.ensureDefined)(e), this._trackFavoriteAction("Favorite indicator from toolbar");
                            const t = "java" === e.type ? e.studyId : e.pineId;
                            (0, ce.applyStudyWithCheckPermission)(t, (async () => {
                                e = (0, G.ensureDefined)(e);
                                const {
                                    chartWidgetCollection: t
                                } = this.context;
                                if ("java" === e.type) {
                                    const t = (0, se.tryFindStudyLineToolNameByStudyId)(e.studyId);
                                    if (null !== t) return await (0, se.initLineTool)(t), void re.tool.setValue(t)
                                }
                                t.activeChartWidget.value().insertStudy(e, [])
                            }))
                        }, this._handleFavoriteIndicatorsChange = () => {
                            const {
                                favoriteScriptsModel: e
                            } = this.context, t = [...(0, G.ensureDefined)(e).favorites()];
                            this.setState({
                                favorites: t
                            }), this._clearCache()
                        }, this._handleFavoriteFundamentalsChange = () => {
                            const e = new Set(this._favoriteFundamentalsModel ? .favorites() || []);
                            this.setState({
                                favoriteFundamentals: e
                            }), this._clearCache()
                        }, this._handleMouseEnter = () => {
                            this._prefetchFavorites()
                        }, this._handleWrapClick = () => {
                            this._prefetchFavorites()
                        }, this._handleChangeActiveWidget = () => {
                            this._clearCache()
                        }, this._clearCache = () => {
                            this._promise = null, this.setState({
                                infos: []
                            })
                        }, this._handleScriptRenamed = e => {
                            const {
                                favoriteScriptsModel: t
                            } = this.context;
                            void 0 !== t && t.isFav(e.scriptIdPart) && this._clearCache()
                        }, this._handleFavoriteMenuClick = () => {
                            this._trackClick(), this._trackFavoriteAction("Select favorite indicators dropdown")
                        }, (0, S.validateRegistry)(t, {
                            favoriteScriptsModel: o.any,
                            chartWidgetCollection: o.any.isRequired
                        });
                    const {
                        favoriteScriptsModel: n
                    } = t, i = void 0 !== n ? n.favorites() : [];
                    this.state = {
                        isActive: !1,
                        isLoading: !1,
                        favorites: i,
                        favoriteFundamentals: new Set(this._favoriteFundamentalsModel ? .favorites()),
                        infos: []
                    }
                }
                componentDidMount() {
                    const {
                        studyMarket: e
                    } = this.props, {
                        favoriteScriptsModel: t,
                        chartWidgetCollection: n
                    } = this.context;
                    e.visible().subscribe(this._setActiveState), void 0 !== t && (t.favoritesChanged().subscribe(this, this._handleFavoriteIndicatorsChange), n.activeChartWidget.subscribe(this._handleChangeActiveWidget)), this._favoriteFundamentalsModel ? .favoritesChanged().subscribe(this, this._handleFavoriteFundamentalsChange), ue.on("TVScriptRenamed", this._handleScriptRenamed, null)
                }
                componentWillUnmount() {
                    const {
                        studyMarket: e
                    } = this.props, {
                        favoriteScriptsModel: t,
                        chartWidgetCollection: n
                    } = this.context;
                    e.visible().unsubscribe(this._setActiveState), void 0 !== t && (t.favoritesChanged().unsubscribe(this, this._handleFavoriteIndicatorsChange), n.activeChartWidget.unsubscribe(this._handleChangeActiveWidget)), this._favoriteFundamentalsModel ? .favoritesChanged().unsubscribe(this, this._handleFavoriteFundamentalsChange), ue.unsubscribe("TVScriptRenamed", this._handleScriptRenamed, null), this._promise = null
                }
                render() {
                    const {
                        isActive: e,
                        favorites: t,
                        favoriteFundamentals: o,
                        isLoading: s
                    } = this.state, {
                        className: l,
                        displayMode: d,
                        id: u
                    } = this.props, {
                        chartWidgetCollection: v
                    } = this.context;
                    return a.createElement(a.Fragment, null, a.createElement(h.ToolWidgetRowWrap, {
                        id: u,
                        onMouseEnter: this._handleMouseEnter,
                        onClick: this._handleWrapClick
                    }, a.createElement(N.ToolbarCollapsibleButton, {
                        displayMode: d,
                        className: l,
                        icon: pe,
                        isOpened: e,
                        onClick: this._handleClick,
                        text: r.t(null, void 0, n(184549)),
                        "data-role": "button",
                        "data-name": "open-indicators-dialog",
                        tooltip: r.t(null, void 0, n(894228)),
                        "data-tooltip-hotkey": ge,
                        collapseWhen: i.enabled("header_indicators_icon_only") ? ["full"] : void 0
                    }), Boolean(t.length > 0 || o ? .size) && a.createElement(f.MatchMedia, {
                        rule: "(max-width: 440px)"
                    }, (e => a.createElement(c.ToolbarMenuButton, {
                        key: v.activeChartWidget.value().id(),
                        arrow: !0,
                        closeOnClickOutside: !0,
                        isDrawer: e,
                        drawerPosition: "Bottom",
                        ref: this._menu,
                        menuReference: this._menuItemsContainer,
                        onClick: this._handleFavoriteMenuClick,
                        "data-name": "show-favorite-indicators",
                        tooltip: r.t(null, void 0, n(570234)),
                        menuRole: "menu"
                    }, a.createElement("div", {
                        className: $()(fe.dropdown, e && fe.smallWidthWrapper)
                    }, a.createElement(de.ToolWidgetMenuSummary, {
                        className: e && fe.smallWidthTitle
                    }, r.t(null, void 0, n(952530))), s && a.createElement(le.ToolWidgetMenuSpinner, null), !s && a.createElement(a.Fragment, null, this.state.infos.length > 0 ? this.state.infos.map((t => a.createElement(E.AccessibleMenuItem, {
                        role: "menuitem",
                        className: $()(e && fe.smallWidthMenuItem),
                        theme: e ? b.multilineLabelWithIconAndToolboxTheme : void 0,
                        key: "java" === t.item.type ? t.item.studyId : t.item.pineId,
                        onClick: this._handleSelectIndicator,
                        onClickArg: t.item,
                        label: a.createElement("span", {
                            className: $()(!e && fe.label, e && fe.smallWidthLabel, "apply-overflow-tooltip")
                        }, we(t))
                    }))) : null !== this._promise && a.createElement(Q.PopupMenuItem, {
                        isDisabled: !0,
                        label: r.t(null, void 0, n(318448))
                    }))))))))
                }
                _prefetchFavorites() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    if (null !== this._promise || !window.is_authenticated) return;
                    if (!e.activeChartWidget.value().hasModel()) return;
                    this.setState({
                        isLoading: !0
                    });
                    const t = this.state.favoriteFundamentals,
                        n = this._promise = Promise.all([ae(this.state.favorites), t ? Promise.resolve((0, te.requestFundamentalScripts)()) : void 0]).then((e => {
                            if (n !== this._promise) return;
                            const [t, i] = e;
                            let a = [...t];
                            if (i) {
                                const e = i.filter((e => this.state.favoriteFundamentals ? .has(e.scriptIdPart))).map(this._mapFundamentalToFavoriteItemInfo);
                                a.push(...e)
                            }
                            a = [...a].sort(((e, t) => we(e).localeCompare(we(t)))), this.setState({
                                infos: a,
                                isLoading: !1
                            }, (() => {
                                this._menu.current ? .update(), this._menuItemsContainer.current && document.activeElement === this._menuItemsContainer.current && (0, X.focusFirstMenuItem)(this._menuItemsContainer.current)
                            }))
                        }))
                }
                _trackClick() {
                    (0, H.trackButtonClick)("top toolbar", "indicators", void 0, !0)
                }
                _trackFavoriteAction(e) {
                    (0, W.trackEvent)("GUI", "Chart Header Toolbar", e)
                }
                _mapFundamentalToFavoriteItemInfo(e) {
                    return {
                        item: {
                            type: "pine",
                            pineId: e.scriptIdPart
                        },
                        info: {
                            name: e.scriptName,
                            localizedName: me(e),
                            studyMarketShittyObject: void 0
                        }
                    }
                }
            }

            function we(e) {
                return e.info.localizedName || r.t(e.info.name, {
                    context: "study"
                }, n(783477))
            }
            Se.contextType = be;
            var ye = n(64262),
                Ce = n(477786),
                _e = n(133759);

            function Te(e) {
                return a.createElement("div", {
                    className: q(_e.value, {
                        [_e.selected]: e.isSelected
                    })
                }, e.value, e.metric)
            }
            var xe = n(962624),
                Me = n(778785),
                Ee = n(198338),
                ke = n(958839);

            function Ae(e) {
                const {
                    role: t,
                    interval: n,
                    hint: i,
                    isActive: o,
                    isDisabled: s,
                    isFavorite: r,
                    isRemovable: l,
                    isFavoritingAllowed: d,
                    isSignaling: u,
                    onClick: c,
                    onClickRemove: h,
                    onClickFavorite: v,
                    isSmallTablet: m,
                    scrollContainerRef: p,
                    ...f
                } = e, [g, S] = (0, xe.useHover)(), w = a.useCallback((e => h(n, e)), [h, n]), y = a.useCallback((() => v(n)), [v, n]), C = (0, a.useRef)(null);
                return (0, a.useEffect)((() => {
                    if (u) {
                        const e = C.current;
                        if (e && p.current) {
                            const t = e.getBoundingClientRect(),
                                n = p.current.getBoundingClientRect();
                            (n.top > t.top || n.bottom < t.bottom) && e.scrollIntoView()
                        }
                    }
                }), [u, p]), a.createElement("div", { ...S,
                    ref: C
                }, a.createElement(E.AccessibleMenuItem, { ...f,
                    role: t,
                    className: $()(ke.menuItem, m && ke.smallWidthMenuItem, u && ke.signal),
                    theme: m ? b.multilineLabelWithIconAndToolboxTheme : void 0,
                    isActive: o,
                    isDisabled: s,
                    onClick: c,
                    onClickArg: n,
                    toolbox: function() {
                        const e = a.createElement(Ee.MenuRemoveButton, {
                                key: "remove",
                                isActive: o,
                                hidden: !Me.touch && !g,
                                onClick: w,
                                className: ke.remove
                            }),
                            t = a.createElement(k.MenuFavoriteButton, {
                                key: "favorite",
                                isActive: o,
                                isFilled: r,
                                onClick: y
                            });
                        return [l && e, d && t]
                    }(),
                    showToolboxOnHover: !r,
                    showToolboxOnFocus: !0,
                    label: i
                }))
            }
            var Ie = n(388467),
                He = n(547465),
                De = n(320116),
                Re = n(224743),
                Pe = n(263361),
                Ve = n(931101),
                Be = n(341110);

            function Ze(e) {
                const {
                    className: t,
                    ...n
                } = e, [i, o] = (0, Pe.useRovingTabindexElement)(null);
                return a.createElement(Ve.CollapsibleSection, { ...n,
                    ref: i,
                    tabIndex: o,
                    "data-role": "menuitem",
                    className: $()(Be.accessible, t),
                    onKeyDown: function(e) {
                        const t = (0, _.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), i.current instanceof HTMLElement && i.current.click())
                    }
                })
            }
            var Fe = n(16241),
                Oe = n(209899),
                Ne = n(6198);
            const We = {
                    timeInterval: r.t(null, void 0, n(461187))
                },
                ze = (0, Y.hotKeySerialize)({
                    keys: [","],
                    text: r.t(null, void 0, n(892969))
                }),
                Le = (0, S.registryContextType)(),
                Ue = new He.Delegate,
                je = a.lazy((async () => ({
                    default: (await Promise.all([n.e(18768), n.e(18883), n.e(92537), n.e(15371), n.e(32937), n.e(25563), n.e(97540), n.e(72232), n.e(78894), n.e(65743), n.e(14391), n.e(43329), n.e(13485), n.e(69965), n.e(79487), n.e(3460), n.e(62526), n.e(93035), n.e(74013)]).then(n.bind(n, 26717))).ToolWidgetIntervalsAddDialog
                })));
            class Ke extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._menu = a.createRef(), this._menuItemsContainerRef = a.createRef(), this._drawerContainerRef = a.createRef(), this._renderChildren = (e, t) => {
                        const n = this._customIntervals ? 1 : 0,
                            i = (0, Ie.sortResolutionsByCategories)(e),
                            a = i.length + n;
                        return [...this._createIntervalItem(t, a), ...this._createMenuItems(i, t, n, a)]
                    }, this._handleChangeInterval = () => {
                        const e = l.linking.interval.value(),
                            {
                                activeInterval: t,
                                lastNotQuicked: n
                            } = this.state,
                            i = this._getQuicks();
                        this.setState({
                            activeInterval: (0, ye.normalizeIntervalString)(e),
                            lastNotQuicked: void 0 === t || i.includes(t) ? n : t
                        })
                    }, this._bindedForceUpdate = () => {
                        this.forceUpdate()
                    }, this._handleSelectInterval = e => {
                        void 0 !== e && e !== l.linking.interval.value() && this.context.chartWidgetCollection.setResolution(e), e && (0, W.trackEvent)("GUI", "Time Interval", e)
                    }, this._handleClickFavorite = e => {
                        e = (0, G.ensureDefined)(e),
                            this._isIntervalFavorite(e) ? this._handleRemoveFavorite(e) : this._handleAddFavorite(e)
                    }, this._handleAddFavorite = e => {
                        const {
                            favorites: t
                        } = this.state;
                        this.context.favoriteIntervalsService.set([...t, e])
                    }, this._handleRemoveFavorite = e => {
                        const {
                            favorites: t
                        } = this.state;
                        this.context.favoriteIntervalsService.set(t.filter((t => t !== e)))
                    }, this._handleAddInterval = (e, t) => {
                        const {
                            intervalService: n,
                            intervalsMenuViewStateService: i
                        } = this.context, {
                            menuViewState: a
                        } = this.state, o = n.add(e, t);
                        if (o) {
                            this.setState({
                                lastAddedInterval: o
                            });
                            const e = Ce.Interval.parseExt(o);
                            if (e.interval.isMinuteHours()) return void i.set({ ...a,
                                [Ce.SpecialResolutionKind.Hours]: !1
                            });
                            const t = e.guiResolutionKind;
                            if (t === Ce.ResolutionKind.Days || t === Ce.ResolutionKind.Weeks || t === Ce.ResolutionKind.Months) return void i.set({ ...a,
                                [Ce.ResolutionKind.Days]: !1
                            });
                            i.set({ ...a,
                                [t]: !1
                            })
                        }
                    }, this._handleRemoveInterval = (e, t) => {
                        const {
                            intervalService: n
                        } = this.context;
                        if (e) {
                            if (t && (0, z.isKeyboardClick)(t) && this._menuItemsContainerRef.current) {
                                const t = (0, X.queryMenuElements)(this._menuItemsContainerRef.current),
                                    n = t.findIndex((t => t.matches(`[data-value="${e}"]`)));
                                if (-1 !== n) {
                                    const e = t[n + 1] ? ? t[n - 1];
                                    e ? e.focus() : (0, X.focusFirstMenuItem)(this._menuItemsContainerRef.current)
                                }
                            }
                            n.remove(e), this._handleRemoveFavorite(e)
                        }
                    }, this._getHandleSectionStateChange = e => t => {
                        const {
                            menuViewState: n
                        } = this.state, {
                            intervalsMenuViewStateService: i
                        } = this.context;
                        i.set({ ...n,
                            [e]: !t
                        })
                    }, this._handleOpenAddIntervalDialog = () => {
                        this.setState({
                            isAddIntervalDialogOpened: !0
                        })
                    }, this._handleCloseAddIntervalDialog = () => {
                        this.setState({
                            isAddIntervalDialogOpened: !1
                        })
                    }, this._handleGlobalClose = () => {
                        const {
                            isFake: e
                        } = this.props, {
                            isAddIntervalDialogOpened: t
                        } = this.state;
                        e || t || Ue.fire()
                    }, this._handeQuickClick = e => {
                        this._handleSelectInterval(e), this._trackClick()
                    }, (0, S.validateRegistry)(t, {
                        chartApiInstance: o.any.isRequired,
                        favoriteIntervalsService: o.any.isRequired,
                        intervalService: o.any.isRequired,
                        intervalsMenuViewStateService: o.any.isRequired
                    });
                    const {
                        chartApiInstance: n,
                        favoriteIntervalsService: s,
                        intervalService: r,
                        intervalsMenuViewStateService: d
                    } = t;
                    this._customIntervals = i.enabled("custom_resolutions");
                    const u = l.linking.interval.value(),
                        c = u && (0, ye.normalizeIntervalString)(u),
                        h = s.get(),
                        v = r.getCustomIntervals(),
                        m = d.get();
                    this._defaultIntervals = n.defaultResolutions().filter(ye.isIntervalEnabled).map(ye.normalizeIntervalString), this.state = {
                        isOpenedFormMenu: !1,
                        activeInterval: c,
                        favorites: h,
                        customs: v,
                        menuViewState: m,
                        isAddIntervalDialogOpened: !1
                    }
                }
                componentDidMount() {
                    const {
                        favoriteIntervalsService: e,
                        intervalService: t,
                        intervalsMenuViewStateService: n
                    } = this.context;
                    e.getOnChange().subscribe(this, this._handleChangeFavorites), n.getOnChange().subscribe(this, this._handleChangeMenuViewState), t.getOnChange().subscribe(this, this._handleChangeCustoms), l.linking.interval.subscribe(this._handleChangeInterval), l.linking.intraday.subscribe(this._bindedForceUpdate), l.linking.seconds.subscribe(this._bindedForceUpdate), l.linking.ticks.subscribe(this._bindedForceUpdate), l.linking.range.subscribe(this._bindedForceUpdate),
                        l.linking.supportedResolutions.subscribe(this._bindedForceUpdate), l.linking.dataFrequencyResolution.subscribe(this._bindedForceUpdate), Re.globalCloseDelegate.subscribe(this, this._handleGlobalClose)
                }
                componentWillUnmount() {
                    const {
                        favoriteIntervalsService: e,
                        intervalService: t,
                        intervalsMenuViewStateService: n
                    } = this.context;
                    e.getOnChange().unsubscribe(this, this._handleChangeFavorites), n.getOnChange().unsubscribe(this, this._handleChangeMenuViewState), t.getOnChange().unsubscribe(this, this._handleChangeCustoms), l.linking.interval.unsubscribe(this._handleChangeInterval), l.linking.intraday.unsubscribe(this._bindedForceUpdate), l.linking.seconds.unsubscribe(this._bindedForceUpdate), l.linking.ticks.unsubscribe(this._bindedForceUpdate), l.linking.range.unsubscribe(this._bindedForceUpdate), l.linking.supportedResolutions.unsubscribe(this._bindedForceUpdate), l.linking.dataFrequencyResolution.unsubscribe(this._bindedForceUpdate), Re.globalCloseDelegate.unsubscribe(this, this._handleGlobalClose)
                }
                componentDidUpdate(e, t) {
                    this.state.lastAddedInterval && setTimeout((() => this.setState({
                        lastAddedInterval: void 0
                    })), 1600)
                }
                render() {
                    const {
                        isShownQuicks: e,
                        id: t
                    } = this.props, {
                        activeInterval: n,
                        customs: i,
                        lastNotQuicked: o,
                        isAddIntervalDialogOpened: s
                    } = this.state, r = this._getQuicks(), l = (0, ye.sortResolutions)([...r]);
                    void 0 !== n && l.includes(n) ? void 0 !== o && l.push(o) : void 0 !== n && l.push(n);
                    const d = (!(!e || 0 === r.length) || void 0) && l.length > 1,
                        u = {},
                        v = (0, ye.mergeResolutions)(this._defaultIntervals, i);
                    (void 0 !== n ? v.concat(n) : v).filter(ye.isAvailable).forEach((e => u[e] = !0));
                    const p = void 0 !== n ? (0, ye.getTranslatedResolutionModel)(n) : null;
                    return a.createElement(h.ToolWidgetRowWrap, {
                        id: t
                    }, d && a.createElement(M, {
                        className: Oe.group,
                        orientation: "horizontal"
                    }, l.map(((e, t) => {
                        const i = (0, ye.getTranslatedResolutionModel)(e);
                        return a.createElement(m, {
                            key: t,
                            role: "radio",
                            className: Oe.button,
                            text: a.createElement(Te, {
                                value: i.mayOmitMultiplier ? void 0 : i.multiplier,
                                metric: i.shortKind
                            }),
                            hint: i.hint,
                            "aria-checked": n === e,
                            isActive: n === e,
                            isDisabled: !u[e],
                            onClick: this._handeQuickClick,
                            onClickArg: e,
                            "data-value": e
                        })
                    }))), a.createElement(f.MatchMedia, {
                        rule: g.DialogBreakpoints.TabletSmall
                    }, (e => a.createElement(a.Fragment, null, a.createElement(De.CloseDelegateContext.Provider, {
                        value: Ue
                    }, a.createElement(c.ToolbarMenuButton, {
                        arrow: Boolean(d),
                        closeOnClickOutside: !s,
                        content: d || null === p ? void 0 : a.createElement(h.ToolWidgetRowWrap, {
                            className: Oe.menuContent
                        }, a.createElement(Te, {
                            value: p.mayOmitMultiplier ? void 0 : p.multiplier,
                            metric: p.shortKind
                        })),
                        hotKey: d ? ze : void 0,
                        className: Oe.menu,
                        ref: this._menu,
                        isDrawer: e,
                        onClick: this._trackClick,
                        tooltip: d || null === p ? We.timeInterval : p.hint,
                        menuReference: this._menuItemsContainerRef,
                        menuRole: "treegrid",
                        drawerReference: this._drawerContainerRef
                    }, a.createElement("div", {
                        className: Oe.dropdown
                    }, this._renderChildren(v, e)))), s && a.createElement(a.Suspense, {
                        fallback: null
                    }, a.createElement(je, {
                        onAdd: this._handleAddInterval,
                        onClose: this._handleCloseAddIntervalDialog,
                        onUnmount: this._handleCloseAddIntervalDialog,
                        intervalService: this.context.intervalService,
                        isSmallTablet: e
                    }))))))
                }
                _createMenuItems(e, t, n, i) {
                    const a = e.map(((e, a, o) => this._renderResolutionsGroup(e, 1 === o.length, t, a + 1 + n, i))),
                        o = [].concat(...a);
                    return (0, Ie.collapseSeparators)(o)
                }
                _createIntervalItem(e, t) {
                    return this._customIntervals ? [a.createElement(qe, {
                        key: "add-dialog",
                        "aria-level": 1,
                        "aria-posinset": 1,
                        "aria-setsize": t,
                        isSmallTablet: e,
                        onClick: this._handleOpenAddIntervalDialog
                    }), a.createElement(p.PopupMenuSeparator, {
                        key: "custom-interval-separator"
                    })] : []
                }
                _renderResolutionsGroup(e, t = !1, n, i, o) {
                    const s = [],
                        r = t ? 1 : 2,
                        l = e.items.map(((t, i) => this._renderPopupMenuItem(t, n, i + 1, e.items.length, r)));
                    if (t) s.push(...l);
                    else if (n) {
                        const t = a.createElement($e, {
                            key: e.id,
                            title: e.name
                        }, l);
                        s.push(t)
                    } else {
                        const {
                            intervalsMenuViewStateService: t
                        } = this.context, {
                            menuViewState: n
                        } = this.state;
                        if (!t.isAllowed(e.id)) return [];
                        const r = a.createElement(Ze, {
                            key: e.id,
                            role: "row",
                            "aria-posinset": i,
                            "aria-setsize": o,
                            "aria-level": 1,
                            className: Oe.section,
                            summary: e.name,
                            open: !n[e.id],
                            onStateChange: this._getHandleSectionStateChange(e.id)
                        }, l);
                        s.push(r)
                    }
                    return (!e.mayOmitSeparator || e.items.length > 1) && (s.unshift(a.createElement(p.PopupMenuSeparator, {
                        key: `begin-${e.name}`
                    })), s.push(a.createElement(p.PopupMenuSeparator, {
                        key: `end-${e.name}`
                    }))), s
                }
                _handleChangeFavorites(e) {
                    this.setState({
                        lastNotQuicked: void 0,
                        favorites: e
                    })
                }
                _handleChangeCustoms(e) {
                    this.setState({
                        customs: e
                    })
                }
                _handleChangeMenuViewState(e) {
                    this.setState({
                        menuViewState: e
                    }, (() => {
                        this._menu.current && this._menu.current.update()
                    }))
                }
                _renderPopupMenuItem(e, t, n, i, o) {
                    const {
                        isFavoritingAllowed: s
                    } = this.props, {
                        activeInterval: r,
                        lastAddedInterval: l
                    } = this.state, d = e === r, u = (0, ye.isAvailable)(e), c = this._isIntervalFavorite(e), h = this._isIntervalDefault(e), v = (0, ye.getTranslatedResolutionModel)(e);
                    return a.createElement(Ae, {
                        key: e,
                        role: "row",
                        "aria-level": o,
                        "aria-posinset": n,
                        "aria-setsize": i,
                        "aria-selected": d,
                        isSmallTablet: t,
                        interval: e,
                        hint: v.hint,
                        isSignaling: l === e,
                        isFavoritingAllowed: s,
                        isDisabled: !u,
                        isFavorite: c,
                        isRemovable: !h,
                        isActive: d,
                        onClick: this._handleSelectInterval,
                        onClickRemove: this._handleRemoveInterval,
                        onClickFavorite: this._handleClickFavorite,
                        scrollContainerRef: t ? this._drawerContainerRef : this._menuItemsContainerRef,
                        "data-value": e
                    })
                }
                _isIntervalDefault(e) {
                    return this._defaultIntervals.includes(e)
                }
                _isIntervalFavorite(e) {
                    return this.state.favorites.includes(e)
                }
                _getQuicks(e) {
                    return this.props.isShownQuicks && "small" !== this.props.displayMode ? void 0 === e ? this.state.favorites : e : []
                }
                _trackClick() {
                    (0, H.trackButtonClick)("top toolbar", "interval")
                }
            }

            function qe(e) {
                const {
                    onClick: t,
                    className: i,
                    isSmallTablet: o,
                    ...s
                } = e;
                return a.createElement(E.AccessibleMenuItem, { ...s,
                    key: "add-dialog",
                    role: "row",
                    "aria-haspopup": "dialog",
                    className: q(Oe.addCustomInterval, !o && Oe.desktop, i),
                    onClick: t,
                    label: (0, Fe.appendEllipsis)(r.t(null, void 0, n(780335))),
                    icon: Ne,
                    dontClosePopup: !0
                })
            }

            function $e(e) {
                const {
                    children: t,
                    title: n,
                    className: i
                } = e;
                return a.createElement("div", {
                    className: i
                }, a.createElement("div", {
                    className: Oe.smallTabletSectionTitle
                }, n), t)
            }
            Ke.contextType = Le;
            var Ge = n(375948),
                Qe = n(341111),
                Xe = n(282436);
            const Ye = (0, S.registryContextType)();
            class Je extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._handleClick = () => {
                        const {
                            chartWidgetCollection: e,
                            windowMessageService: t,
                            isFundamental: n
                        } = this.context, i = e.activeChartWidget.value();
                        const a = function() {
                            const e = new URL(window.location.href),
                                t = JSON.parse(decodeURIComponent(e.hash.slice(1)));
                            return delete t.show_popup_button, e.hash = `#${encodeURIComponent(JSON.stringify(t))}`, e.toString()
                        }();
                        i.withModel(null, (() => {
                            t.post(parent, "openChartInPopup", {
                                symbol: i.model().mainSeries().actualSymbol(),
                                interval: i.model().mainSeries().interval(),
                                fundamental: n,
                                url: a
                            })
                        }))
                    }, (0, S.validateRegistry)(t, {
                        isFundamental: o.any,
                        chartWidgetCollection: o.any.isRequired,
                        windowMessageService: o.any.isRequired
                    })
                }
                render() {
                    const {
                        className: e
                    } = this.props;
                    return a.createElement(Ge.ToolbarIconButton, {
                        className: q(e, Qe.button),
                        icon: Xe,
                        onClick: this._handleClick,
                        tooltip: r.t(null, void 0, n(834770))
                    })
                }
            }
            Je.contextType = Ye;
            var et = n(634369);
            const tt = (0, S.registryContextType)();
            class nt extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({
                            isOpened: e
                        })
                    }, this._handleClick = e => {
                        const {
                            chartWidgetCollection: t
                        } = this.context, n = t.activeChartWidget.value();
                        (0, W.trackEvent)("GUI", "Chart Header Toolbar", "chart properties"), (0, H.trackButtonClick)("top toolbar", "chart settings"), n.showGeneralChartProperties(void 0, {
                            shouldReturnFocus: (0, z.isKeyboardClick)(e)
                        })
                    }, (0, S.validateRegistry)(t, {
                        chartWidgetCollection: o.any.isRequired
                    }), this.state = {
                        isOpened: !1
                    }, this._propertiesDialogRenderer = this.context.chartWidgetCollection.getChartPropertiesDialogRenderer()
                }
                componentDidMount() {
                    this._propertiesDialogRenderer ? .visible().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this._propertiesDialogRenderer ? .visible().unsubscribe(this._updateState)
                }
                render() {
                    const {
                        isOpened: e
                    } = this.state;
                    return a.createElement(Ge.ToolbarIconButton, { ...this.props,
                        icon: et,
                        isOpened: e,
                        onClick: this._handleClick,
                        tooltip: r.t(null, void 0, n(232514))
                    })
                }
            }
            nt.contextType = tt;
            var it = n(638456),
                at = n(799786),
                ot = n(856536),
                st = n(792075);
            const rt = (0, S.registryContextType)();
            class lt extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._exportDialogPromise = null, this._recentLayoutsAbortController = null, this._requestRecentLayouts = () => {
                            if (this._recentLayoutsAbortController ? .abort(), !this.state.isAuthenticated) return;
                            const {
                                loadChartService: e
                            } = this.context;
                            this._recentLayoutsAbortController = new AbortController, e.getRecentCharts(this._recentLayoutsAbortController.signal)
                        }, this._updateState = e => {
                            this.setState((t => ({ ...t,
                                ...e
                            })))
                        }, this._handleExportData = () => {
                            {
                                const e = this._exportDialogPromise = Promise.all([n.e(7478), n.e(18883), n.e(92537), n.e(15371), n.e(32937), n.e(25563), n.e(97540), n.e(72232), n.e(78894), n.e(79317), n.e(14391), n.e(13485), n.e(69965), n.e(79487), n.e(22481), n.e(62526), n.e(93035), n.e(69623)]).then(n.bind(n, 360954)).then((t => {
                                    this._exportDialogPromise === e && (t.isChartExportNotAllowed(this.context.chartWidgetCollection) ? t.showNotAllowedChartExportDialog(this.context.chartWidgetCollection) : (t.showChartExportDialog(this.context.chartWidgetCollection), this._trackEvent("Export chart data")))
                                }))
                            }
                        },
                        this._onSaveDialogVisibleChange = e => {
                            this.setState({
                                isSaveDialogOpened: e
                            })
                        }, this._syncState = e => {
                            this.setState(e)
                        }, this._handleAdditionalButton = () => {
                            const {
                                loadChartService: e
                            } = this.context;
                            e.deleteAllFavorites()
                        }, this._onChangeHasChanges = e => {
                            this.state.wasChanges !== e && this.setState({
                                wasChanges: e
                            })
                        }, this._onChangeAutoSaveEnabled = e => {
                            this.setState({
                                isAutoSaveEnabled: e
                            })
                        }, this._onChangeSharingEnabled = e => {
                            this.setState({
                                isSharingEnabled: e
                            })
                        }, this._onChangeTitle = e => {
                            this.setState({
                                title: e
                            })
                        }, this._onChangeId = e => {
                            this.setState({
                                id: e
                            })
                        }, this._onChartAboutToBeSaved = () => {
                            this.setState({
                                isProcessing: !0
                            })
                        }, this._onChartSaved = () => {
                            this.setState({
                                isProcessing: !1
                            })
                        }, this._handleAutoSaveEnabled = e => {
                            (0, W.trackEvent)("Autosave", e ? "On" : "Off"), this.context.saveChartService.setAutoSaveEnabled(e)
                        }, this._handleSharingEnabled = e => {
                            if (this.context.sharingChartService) {
                                const t = e ? "on" : "off";
                                (0, W.trackEvent)("GUI", `Turn sharing chart ${t}`), this.context.sharingChartService.setSharingEnabled(e)
                            }
                        }, this._handleClickSave = () => {
                            this.context.saveChartService.saveChartOrShowTitleDialog(), this._trackEvent("Save click")
                        }, this._handleOpenMenu = () => {
                            this._requestRecentLayouts()
                        }, this._handleClickSaveFromMenu = () => {
                            this.context.saveChartService.saveChartOrShowTitleDialog(), this._trackEvent("Save From Menu")
                        }, this._handleClickClone = () => {
                            this.context.saveChartService.cloneChart()
                        }, this._handleClickSaveAs = () => {
                            this.context.saveChartService.saveChartAs(), this._trackEvent("Make a copy")
                        }, this._handleClickNew = () => {
                            window.runOrSignIn((() => {
                                this.context.saveChartService.createEmptyChart()
                            }), {
                                source: "create_empty_chart"
                            }), this._trackEvent("New chart layout")
                        }, this._handleClickLoad = () => {
                            this.context.loadChartService.showLoadDialog(), this._trackEvent("Load chart layout")
                        }, this._handleHotkey = () => {
                            this.context.loadChartService.showLoadDialog()
                        }, this._handleClickRename = () => {
                            this.context.saveChartService.renameChart(), this._trackEvent("Rename")
                        }, (0, S.validateRegistry)(t, {
                            chartWidgetCollection: o.any.isRequired,
                            chartChangesWatcher: o.any.isRequired,
                            saveChartService: o.any.isRequired,
                            sharingChartService: (0, it.isSymphonyEmbed)() ? o.any : o.any.isRequired,
                            loadChartService: o.any.isRequired
                        });
                    const {
                        chartWidgetCollection: i,
                        chartChangesWatcher: a,
                        saveChartService: s,
                        sharingChartService: r,
                        loadChartService: l
                    } = t;
                    this._loadChartServiceState = l.state(), this.state = {
                        isAuthenticated: window.is_authenticated,
                        isProcessing: !1,
                        id: i.metaInfo.id.value(),
                        title: i.metaInfo.name.value(),
                        wasChanges: a.hasChanges(),
                        isAutoSaveEnabled: s.autoSaveEnabled().value(),
                        isSharingEnabled: !!r && r.sharingEnabled().value(),
                        recentLayouts: [],
                        iconHovered: !1,
                        isSaveDialogOpened: !1,
                        ...this._loadChartServiceState.value()
                    }
                }
                componentDidMount() {
                    const {
                        chartSaver: e,
                        isFake: t,
                        stateSyncEmitter: i
                    } = this.props, {
                        chartWidgetCollection: a,
                        chartChangesWatcher: o,
                        saveChartService: s,
                        sharingChartService: l,
                        loadChartService: d
                    } = this.context;
                    t ? i.on("change", this._syncState) : (o.getOnChange().subscribe(this, this._onChangeHasChanges), s.autoSaveEnabled().subscribe(this._onChangeAutoSaveEnabled), l ? .sharingEnabled().subscribe(this._onChangeSharingEnabled),
                        a.metaInfo.name.subscribe(this._onChangeTitle), a.metaInfo.id.subscribe(this._onChangeId), this._hotkeys = (0, at.createGroup)({
                            desc: "Save/Load"
                        }), this._hotkeys.add({
                            desc: r.t(null, void 0, n(929517)),
                            handler: this._handleHotkey,
                            hotkey: 190
                        }), e.chartSaved().subscribe(this, this._onChartSaved), e.chartAboutToBeSaved().subscribe(this, this._onChartAboutToBeSaved), window.loginStateChange.subscribe(this, this._onLoginStateChange), this.context.saveChartService.getCreateController().visible().subscribe(this._onSaveDialogVisibleChange), this._loadChartServiceState.subscribe(this._updateState), st.showFavoriteLayouts && d.refreshChartList())
                }
                componentDidUpdate(e, t) {
                    this.props.isFake || t !== this.state && this.props.stateSyncEmitter.emit("change", this.state)
                }
                componentWillUnmount() {
                    const {
                        chartSaver: e,
                        isFake: t,
                        stateSyncEmitter: n
                    } = this.props, {
                        chartWidgetCollection: i,
                        chartChangesWatcher: a,
                        saveChartService: o,
                        sharingChartService: s
                    } = this.context;
                    t ? n.off("change", this._syncState) : (a.getOnChange().unsubscribe(this, this._onChangeHasChanges), o.autoSaveEnabled().unsubscribe(this._onChangeAutoSaveEnabled), s ? .sharingEnabled().unsubscribe(this._onChangeSharingEnabled), i.metaInfo.name.unsubscribe(this._onChangeTitle), i.metaInfo.id.unsubscribe(this._onChangeId), (0, G.ensureDefined)(this._hotkeys).destroy(), e.chartSaved().unsubscribe(this, this._onChartSaved), e.chartAboutToBeSaved().unsubscribe(this, this._onChartAboutToBeSaved), window.loginStateChange.unsubscribe(this, this._onLoginStateChange), this._recentLayoutsAbortController ? .abort(), this.context.saveChartService.getCreateController().visible().unsubscribe(this._onSaveDialogVisibleChange), this._loadChartServiceState.unsubscribe(this._updateState))
                }
                render() {
                    const {
                        isReadOnly: e,
                        displayMode: t,
                        id: n,
                        isFake: i
                    } = this.props, {
                        isProcessing: o,
                        isAuthenticated: s,
                        title: r,
                        id: l,
                        wasChanges: d,
                        isAutoSaveEnabled: u,
                        isSharingEnabled: c,
                        isSaveDialogOpened: h,
                        favorites: v,
                        chartList: m,
                        recents: p
                    } = this.state, b = {
                        displayMode: t,
                        isReadOnly: e,
                        isAuthenticated: s,
                        isProcessing: o,
                        wasChanges: d,
                        title: r,
                        id: n,
                        isSaveDialogOpened: h,
                        favorites: v,
                        chartList: m,
                        chartId: null !== l ? l : void 0,
                        dataNameSaveMenu: i ? void 0 : "save-load-menu",
                        showRemoveFavoriteHint: !i,
                        onCloneChart: this._handleClickClone,
                        onSaveChart: this._handleClickSave,
                        onSaveChartFromMenu: this._handleClickSaveFromMenu,
                        onRenameChart: this._handleClickRename,
                        onSaveAsChart: this._handleClickSaveAs,
                        onLoadChart: this._handleClickLoad,
                        onButtonClick: this._handleClickLoad,
                        onAdditionalButtonClick: this._handleAdditionalButton
                    };
                    return b.onNewChart = this._handleClickNew, b.onExportData = this._handleExportData, b.onAutoSaveChanged = this._handleAutoSaveEnabled, b.onSharingChanged = this._handleSharingEnabled, b.isAutoSaveEnabled = u, b.isSharingEnabled = c, b.recentItems = p, b.onOpenMenu = this._handleOpenMenu, b.autoSaveId = i ? void 0 : "chart-auto-save", a.createElement(f.MatchMedia, {
                        rule: g.DialogBreakpoints.TabletSmall
                    }, (e => a.createElement(ot.ToolWidgetSaveLoadView, { ...b,
                        isTabletSmall: e
                    })))
                }
                _onLoginStateChange() {
                    const e = window.is_authenticated;
                    this.setState({
                        isAuthenticated: e
                    }), st.showFavoriteLayouts && this.context.loadChartService.refreshChartList()
                }
                _trackEvent(e) {
                    (0, W.trackEvent)("GUI", "Manage chart layout", e)
                }
            }
            lt.contextType = rt;
            var dt = n(841945),
                ut = n(71353),
                ct = n(305014),
                ht = n(314802),
                vt = n(640027);

            function mt(e) {
                const [t, n] = (0, a.useState)(!1), i = (0, vt.useIsMounted)(), o = (0, a.useCallback)((async () => {
                    n(!0), await e.serverSnapshot(), i.current && n(!1)
                }), [e.serverSnapshot]);
                return a.createElement(ct.ToolWidgetButton, {
                    id: e.id,
                    className: e.className,
                    isDisabled: t,
                    onClick: o,
                    title: e.tooltip,
                    icon: e.icon
                })
            }
            var pt = n(272644);
            const ft = (0, dt.bindScreenshot)((function(e) {
                return (0, ht.isOnMobileAppPage)("any") ? a.createElement(mt, { ...e,
                    icon: pt
                }) : a.createElement(c.ToolbarMenuButton, {
                    content: a.createElement(ct.ToolWidgetButton, {
                        tag: "div",
                        id: e.id,
                        className: e.className,
                        icon: pt
                    }),
                    drawerPosition: "Bottom",
                    drawerBreakpoint: g.DialogBreakpoints.TabletSmall,
                    arrow: !1,
                    onClick: function() {
                        (0, H.trackButtonClick)("top toolbar", "snapshot")
                    },
                    tooltip: e.tooltip,
                    menuRole: "grid"
                }, a.createElement(ut.ToolWidgetScreenshotContent, { ...e
                }))
            }));
            var gt = n(470316),
                bt = n(507458),
                St = n(995683),
                wt = n(925684),
                yt = n(61570),
                Ct = n(186335);
            class _t {
                async show(e) {
                    if (null !== _t._provider) {
                        const e = await _t._provider.getSymbol();
                        return l.linking.setSymbolAndLogInitiator(e.symbol, "symbol search UI"), e
                    }
                    if (_t._currentShowingInstance) throw new DOMException("SymbolSearchUI is already shown", "InvalidStateError");
                    try {
                        _t._currentShowingInstance = this, _t.preload();
                        const t = await _t._implementation;
                        return (0, G.assert)(null !== t), new Promise((n => {
                            t.showDefaultSearchDialog({ ...e,
                                onSearchComplete: e => {
                                    n({
                                        symbol: e
                                    })
                                }
                            })
                        }))
                    } finally {
                        _t._currentShowingInstance = null
                    }
                }
                static setProvider(e) {
                    this._provider = e
                }
                static preload() {
                    null === this._provider && null === this._implementation && (this._implementation = (0, Ct.loadNewSymbolSearch)())
                }
            }
            _t._currentShowingInstance = null, _t._provider = null, _t._implementation = null;
            n(643008);
            var Tt = n(889267),
                xt = n(795394),
                Mt = n(494966),
                Et = n(182124),
                kt = n(529142),
                At = n(381890);
            const It = (0, St.mergeThemes)(v.DEFAULT_TOOLBAR_BUTTON_THEME, At),
                Ht = (0, S.registryContextType)();
            class Dt extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._openSymbolSearchDialog = async e => {
                        if ((0, gt.modifiersFromEvent)(e) === gt.Modifiers.Alt) return void(0, bt.getClipboard)().writeText(this.state.symbol);
                        if (this.state.isOpened) return;
                        const {
                            chartWidgetCollection: t
                        } = this.context, o = t ? .activeChartWidget.value().model().model(), s = o ? .mainSeries().symbolInfo(), l = "option" === s ? .type;
                        try {
                            (0, W.trackEvent)("GUI", "SS", "main search"), (0, H.trackButtonClick)("top toolbar", "symbol search");
                            let t = this._isSpread(this.state.symbol) ? this.state.symbol : this.state.shortName;
                            if (i.enabled("symbol_search_option_chain_selector") && l) {
                                const e = await (0, Et.resolveUnderlyingSymbol)(this.state.symbol);
                                e && (t = {
                                    type: "option",
                                    value: this.state.symbol,
                                    underlying: e
                                })
                            }
                            await (new _t).show({
                                trackResultsOptions: {
                                    trackResults: !i.enabled("widget"),
                                    emptySearchType: "empty_result__supercharts"
                                },
                                onClose: () => {
                                    this.setState({
                                        isOpened: !1
                                    })
                                },
                                onOpen: () => {
                                    this.setState({
                                        isOpened: !0
                                    })
                                },
                                shouldReturnFocus: (0, z.isKeyboardClick)(e),
                                defaultValue: t,
                                showSpreadActions: (0, wt.canShowSpreadActions)() && this.props.isActionsVisible,
                                source: "searchBar",
                                enableOptionsChain: i.enabled("symbol_search_option_chain_selector"),
                                footer: Me.mobiletouch ? void 0 : a.createElement(yt.SymbolSearchDialogFooter, null, r.t(null, void 0, n(250021)))
                            })
                        } catch (e) {}
                    }, this._isSpread = e => {
                        const t = (0, Tt.tokenize)(e);
                        return (0, Tt.isSpread)(t)
                    }, this._onSymbolInfoResolved = () => {
                        const e = l.linking.proSymbol.value();
                        this.setState({
                            symbol: e,
                            shortName: Rt()
                        })
                    }, this._onSymbolChanged = () => {
                        const e = l.linking.proSymbol.value();
                        e === this.state.symbol ? this.setState({
                            symbol: e,
                            shortName: Rt()
                        }) : this._updateQuotes(e)
                    }, (0, S.validateRegistry)(t, {
                        chartWidgetCollection: o.any.isRequired
                    }), this.state = {
                        symbol: l.linking.proSymbol.value(),
                        shortName: Rt(),
                        isOpened: !1
                    }
                }
                componentDidMount() {
                    l.linking.proSymbol.subscribe(this._onSymbolChanged), i.enabled("use_symbol_name_for_header_toolbar") && l.linking.getChartWidget() ? .model().mainSeries().symbolResolved().subscribe(null, this._onSymbolInfoResolved, !1), _t.preload(), this._updateQuotes(l.linking.proSymbol.value())
                }
                componentWillUnmount() {
                    l.linking.proSymbol.unsubscribe(this._onSymbolChanged), i.enabled("use_symbol_name_for_header_toolbar") && l.linking.getChartWidget() ? .model().mainSeries().symbolResolved().unsubscribe(null, this._onSymbolInfoResolved)
                }
                render() {
                    const {
                        id: e,
                        className: t
                    } = this.props;
                    return a.createElement(v.ToolbarButton, {
                        id: e,
                        className: $()(t, i.enabled("uppercase_instrument_names") && At.uppercase, !1),
                        theme: It,
                        icon: kt,
                        isOpened: this.state.isOpened,
                        text: this.state.shortName,
                        onClick: this._openSymbolSearchDialog,
                        tooltip: r.t(null, void 0, n(751165))
                    })
                }
                async _updateQuotes(e) {
                    if (!e) return;
                    const t = await (0, xt.snapshoter)().getSnapshot(e, new Set(["short_name"]));
                    if (e === l.linking.proSymbol.value())
                        if ("error" === t.status) this.setState({
                            symbol: e,
                            shortName: Rt()
                        });
                        else {
                            const {
                                values: n
                            } = t;
                            this.setState({
                                symbol: e,
                                shortName: n.short_name || Rt()
                            })
                        }
                }
            }

            function Rt() {
                const e = l.linking.proSymbol.value();
                return (0, Mt.safeShortName)(e)
            }
            Dt.contextType = Ht;
            var Pt = n(50117),
                Vt = n(154914);

            function Bt(e) {
                return a.createElement("div", {
                    className: q(Vt.description, e.className)
                }, e.children)
            }
            var Zt = n(220274),
                Ft = n(477579);
            const Ot = (0, St.mergeThemes)(Q.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    labelRow: Ft.labelRow,
                    toolbox: Ft.toolbox,
                    item: Ft.titleItem
                }),
                Nt = (0, St.mergeThemes)(Q.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    labelRow: Ft.labelRow,
                    toolbox: Ft.toolbox,
                    item: Ft.titleItemTabletSmall
                }),
                Wt = (0, St.mergeThemes)(Q.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    item: Ft.item
                }),
                zt = (0, St.mergeThemes)(Q.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    item: Ft.itemTabletSmall
                });

            function Lt(e) {
                const {
                    role: t,
                    className: n,
                    item: i,
                    description: o,
                    favorite: s,
                    isFavoritingAllowed: r,
                    isTabletSmall: l,
                    onApply: d,
                    onRemove: u,
                    onFavor: c,
                    isActive: h,
                    descriptionDataName: v,
                    ...m
                } = e, p = m, [f, g] = (0, xe.useHover)(), b = l ? Nt : Ot, S = l ? zt : Wt, w = (0, a.useCallback)((() => d(i)), [d, i]), y = (0, a.useCallback)((e => u(i, e)), [u, i]), C = (0, a.useCallback)((() => {
                    c && c(i)
                }), [c, i]);
                return a.createElement("div", { ...g,
                    ...p,
                    className: $()(n, Ft.wrap)
                }, a.createElement(E.AccessibleMenuItem, {
                    role: t,
                    theme: b,
                    label: a.createElement(Zt.LeadingEmojiText, {
                        text: i.name
                    }),
                    labelRowClassName: $()(l && Ft.itemLabelTabletSmall),
                    isHovered: f,
                    showToolboxOnHover: !s && !f,
                    showToolboxOnFocus: !0,
                    onClick: w,
                    isActive: h,
                    toolbox: a.createElement(a.Fragment, null, !i.isDefault && a.createElement(Ee.MenuRemoveButton, {
                        key: "remove",
                        hidden: !Me.touch && !f,
                        onClick: y,
                        className: $()(Ft.remove, h && Ft.active)
                    }), Boolean(c) && r && a.createElement(k.MenuFavoriteButton, {
                        key: "favorite",
                        isFilled: Boolean(s),
                        onClick: C
                    }))
                }), o && a.createElement(Q.PopupMenuItem, {
                    theme: S,
                    label: a.createElement(Bt, {
                        className: $()(Ft.description, l && Ft.descriptionTabletSmall)
                    }, o),
                    onClick: w,
                    isHovered: f,
                    isActive: h,
                    "data-name": v
                }))
            }
            var Ut = n(378435);

            function jt(e) {
                const {
                    item: t
                } = e, n = { ...t,
                    isDefault: t.is_default
                }, i = {
                    "data-name": t.name,
                    "data-id": t.id,
                    "data-is-default": Boolean(t.is_default)
                }, o = t.meta_info, s = o ? (0, Ut.getStudyTemplateDescString)(o.indicators) : void 0;
                return a.createElement(Lt, { ...e,
                    ...i,
                    description: s,
                    item: n
                })
            }
            var Kt = n(990470);
            const qt = (0, St.mergeThemes)(Q.DEFAULT_POPUP_MENU_ITEM_THEME, Kt);

            function $t(e) {
                const {
                    onClick: t,
                    isTabletSmall: n,
                    className: i,
                    icon: o,
                    title: r,
                    ...l
                } = e;
                return a.createElement(E.AccessibleMenuItem, { ...l,
                    theme: qt,
                    className: $()(i, Kt.wrap),
                    label: a.createElement("div", {
                        className: Kt.titleWrap
                    }, a.createElement("div", {
                        className: $()(Kt.title, n && Kt.titleTabletSmall)
                    }, a.createElement(s.Icon, {
                        className: Kt.icon,
                        icon: o
                    }), a.createElement("div", {
                        className: Kt.text
                    }, r))),
                    onClick: t
                })
            }
            var Gt = n(56537),
                Qt = n(377318);
            const Xt = a.createContext(null);
            var Yt = n(125226);
            const Jt = (0, Yt.isFeatureEnabled)("enable_new_indicators_templates_view");
            var en = n(53707),
                tn = n(13090),
                nn = n(763591);

            function an(e) {
                const {
                    templates: t,
                    recents: i,
                    onTemplateSave: o,
                    onTemplateRemove: s,
                    onTemplateSelect: l,
                    onTemplateFavorite: d,
                    isTabletSmall: u,
                    isLoading: c,
                    onOpenTemplatesDialog: h
                } = e, v = (0, a.useMemo)((() => t.filter((e => e.is_default))), [t]), m = (0, a.useMemo)((() => t.filter((e => !e.is_default))), [t]), f = (0, a.useContext)(Xt), g = (0, a.useContext)(Qt.MenuContext), b = (0, Gt.useForceUpdate)();
                (0, a.useEffect)((() => {
                    if (null !== f) {
                        const e = {};
                        return f.getOnChange().subscribe(e, (() => {
                            b(), g && g.update()
                        })), () => f.getOnChange().unsubscribeAll(e)
                    }
                    return () => {}
                }), []);
                const S = (e, t) => a.createElement(jt, {
                    key: e.name,
                    role: "row",
                    item: e,
                    isFavoritingAllowed: Boolean(d),
                    favorite: null !== e.favorite_date,
                    onApply: l,
                    onFavor: d,
                    onRemove: s,
                    isTabletSmall: u,
                    "data-group-name": t
                });
                return a.createElement("div", {
                    role: "treegrid",
                    className: $()(nn.menu, u && nn.menuSmallTablet)
                }, a.createElement($t, {
                    role: "row",
                    onClick: o,
                    isTabletSmall: u,
                    icon: en,
                    title: (0, Fe.appendEllipsis)(r.t(null, void 0, n(226869))),
                    "aria-haspopup": "dialog"
                }), c && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(le.ToolWidgetMenuSpinner, null)), !c && (u ? a.createElement(on, {
                    defaults: v,
                    customs: m,
                    recents: i,
                    render: S
                }) : a.createElement(sn, {
                    defaults: v,
                    customs: m,
                    recents: i,
                    render: S,
                    state: f
                })), Jt && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement($t, {
                    role: "row",
                    onClick: h,
                    isTabletSmall: u,
                    icon: tn,
                    title: (0, Fe.appendEllipsis)(r.t(null, void 0, n(744271))),
                    "aria-haspopup": "dialog"
                })))
            }

            function on(e) {
                const {
                    defaults: t,
                    customs: i,
                    recents: o,
                    render: s
                } = e
                ;
                return Jt ? a.createElement(a.Fragment, null, o.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeaderTabletSmall
                }, r.t(null, void 0, n(907448))), o.map((e => s(e, "recent"))))) : a.createElement(a.Fragment, null, i.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeaderTabletSmall
                }, r.t(null, void 0, n(183300))), i.map((e => s(e)))), t.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeaderTabletSmall
                }, r.t(null, void 0, n(846838))), t.map((e => s(e)))))
            }

            function sn(e) {
                const {
                    defaults: t,
                    customs: i,
                    recents: o,
                    render: s,
                    state: l
                } = e;
                return Jt ? a.createElement(a.Fragment, null, o.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeader
                }, r.t(null, void 0, n(907448))), o.map((e => s(e, "recent"))))) : a.createElement(a.Fragment, null, i.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeader
                }, r.t(null, void 0, n(183300))), i.map((e => s(e)))), i.length > 0 && t.length > 0 && l && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(Ze, {
                    role: "row",
                    summary: r.t(null, void 0, n(846838)),
                    open: !l.get().defaultsCollapsed,
                    onStateChange: e => l.set({
                        defaultsCollapsed: !e
                    })
                }, t.map((e => s(e))))), 0 === i.length && t.length > 0 && a.createElement(a.Fragment, null, a.createElement(p.PopupMenuSeparator, null), a.createElement(de.ToolWidgetMenuSummary, {
                    className: nn.menuItemHeader
                }, r.t(null, void 0, n(846838))), t.map((e => s(e)))))
            }
            var rn = n(820028),
                ln = n(507778);
            class dn {
                constructor(e, t) {
                    this._isFavoriteEnabled = i.enabled("items_favoriting"), this.handleFavorTemplate = e => {
                        if (!this._isFavoriteEnabled) return;
                        const {
                            id: t,
                            is_default: n,
                            favorite_date: i
                        } = e;
                        null !== i ? this._removeFavoriteTemplate(t, n) : this._addFavoriteTemplate(t, n)
                    }, this.handleDropdownOpen = () => {
                        window.is_authenticated && (this._setState({
                            isLoading: !0
                        }), this._studyTemplates.invalidate(), this._studyTemplates.refreshStudyTemplateList((() => this._setState({
                            isLoading: !1
                        }))))
                    }, this.handleApplyTemplate = e => {
                        this._studyTemplates.applyTemplate(e.name), this._recentStudyTemplatesService && this._recentStudyTemplatesService.add(e.id)
                    }, this.handleRemoveTemplate = (e, t, n) => {
                        this._studyTemplates.deleteStudyTemplate(e.name, t, n)
                    }, this.handleSaveTemplate = e => {
                        this._studyTemplates.showSaveAsDialog(e)
                    }, this._studyTemplates = e, this._recentStudyTemplatesService = t;
                    const n = this._recentStudyTemplatesService ? .get() || [],
                        a = this._studyTemplates.list();
                    this._state = new rn.WatchedValue({
                        isLoading: !1,
                        studyTemplatesList: a,
                        recents: n
                    }), this._studyTemplates.getOnChange().subscribe(this, this._handleTemplatesChange), this._recentStudyTemplatesService ? .getOnChange().subscribe(this, this._handleRecentsChange), this._studyTemplates.refreshStudyTemplateList()
                }
                destroy() {
                    this._studyTemplates.getOnChange().unsubscribe(this, this._handleTemplatesChange), this._recentStudyTemplatesService ? .getOnChange().unsubscribe(this, this._handleRecentsChange)
                }
                state() {
                    return this._state.readonly()
                }
                getSortedFavoritesStudyTemplates(e) {
                    return e.filter((e => null !== e.favorite_date)).sort(((e, t) => null !== e.favorite_date && null !== t.favorite_date && e.favorite_date > t.favorite_date ? 1 : -1))
                }
                getValidRecents(e) {
                    const t = e.reduce(((e, t) => (e[t.id] = t, e)), {});
                    return this._state.value().recents.map((e => t[e])).filter((e => void 0 !== e))
                }
                _setState(e) {
                    this._state.setValue({ ...this._state.value(),
                        ...e
                    })
                }
                _handleTemplatesChange() {
                    this._setState({
                        studyTemplatesList: this._studyTemplates.list()
                    })
                }
                _handleRecentsChange() {
                    this._setState({
                        recents: this._recentStudyTemplatesService ? .get() || []
                    })
                }
                _removeFavoriteTemplate(e, t) {
                    const n = t ? ln.backend.favorStandardStudyTemplate : ln.backend.favorStudyTemplate;
                    this._replaceOldFavoriteStudyTemplate(e, null, t), window.is_authenticated && n(e, !1)
                }
                _addFavoriteTemplate(e, t) {
                    const n = this.getSortedFavoritesStudyTemplates(this._state.value().studyTemplatesList),
                        i = n.length ? n[n.length - 1].favorite_date : 0,
                        a = window.is_authenticated ? Date.now() : i + 1,
                        o = t ? ln.backend.favorStandardStudyTemplate : ln.backend.favorStudyTemplate;
                    this._replaceOldFavoriteStudyTemplate(e, a, t), window.is_authenticated && o(e, !0)
                }
                _replaceOldFavoriteStudyTemplate(e, t, n) {
                    const i = this._state.value().studyTemplatesList.map((i => i.id === e && i.is_default === n ? { ...i,
                        favorite_date: t
                    } : i));
                    this._setState({
                        studyTemplatesList: i
                    })
                }
            }
            var un = n(762801);
            var cn = n(221233),
                hn = n(809952);
            const vn = (0, S.registryContextType)();
            class mn extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({ ...e,
                            isActive: this.state.isActive
                        })
                    }, this._handleApplyTemplate = e => {
                        this._handleClose(), this._model.handleApplyTemplate(e)
                    }, this._handleRemoveTemplate = (e, t, n) => {
                        this._handleClose(), this._model.handleRemoveTemplate(e, t, n)
                    }, this._handleClose = () => {
                        this._handleToggleDropdown(!1)
                    }, this._handleToggleDropdown = e => {
                        const {
                            isActive: t
                        } = this.state, n = "boolean" == typeof e ? e : !t;
                        this.setState({
                            isActive: n
                        })
                    }, this._handleOpenTemplatesDialog = () => {
                        Jt && async function(e) {
                            (await Promise.all([n.e(53458), n.e(18883), n.e(92537), n.e(15371), n.e(32937), n.e(25563), n.e(97540), n.e(72232), n.e(87833), n.e(20563), n.e(93015), n.e(44535), n.e(91152), n.e(37141), n.e(62526), n.e(24339)]).then(n.bind(n, 585011))).IndicatorTemplatesDialogRenderer.getInstance().show({
                                model: e
                            })
                        }(this._model)
                    }, (0, S.validateRegistry)(t, {
                        studyTemplates: o.any.isRequired,
                        templatesMenuViewStateService: o.any,
                        recentStudyTemplatesService: o.any
                    });
                    const {
                        recentStudyTemplatesService: i,
                        studyTemplates: a
                    } = t;
                    this._model = new dn(a, i), this.state = { ...this._model.state().value(),
                        isActive: !1
                    }
                }
                componentDidMount() {
                    this._model.state().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this._model.state().unsubscribe(this._updateState), this._model.destroy()
                }
                render() {
                    const {
                        studyTemplatesList: e
                    } = this.state, {
                        isShownQuicks: t,
                        className: n,
                        displayMode: i,
                        id: o
                    } = this.props, s = this._model.getSortedFavoritesStudyTemplates(e), r = this._model.getValidRecents(e);
                    return a.createElement(Xt.Provider, {
                        value: this.context.templatesMenuViewStateService || null
                    }, a.createElement(pn, {
                        id: o,
                        className: n,
                        mode: i,
                        templates: e,
                        favorites: s,
                        recents: r,
                        onMenuOpen: this._model.handleDropdownOpen,
                        onTemplateFavorite: t ? this._model.handleFavorTemplate : void 0,
                        onTemplateSelect: this._handleApplyTemplate,
                        onTemplateRemove: this._handleRemoveTemplate,
                        onTemplateSave: this._model.handleSaveTemplate,
                        onOpenTemplatesDialog: this._handleOpenTemplatesDialog
                    }))
                }
            }

            function pn(e) {
                const {
                    id: t,
                    className: i,
                    mode: o,
                    templates: s,
                    favorites: l,
                    recents: d,
                    isMenuOpen: u,
                    onTemplateSelect: v,
                    onTemplateSave: m,
                    onTemplateFavorite: p,
                    onTemplateRemove: b,
                    onOpenTemplatesDialog: S
                } = e, w = (0, a.useRef)(null), y = (0, a.useRef)(null), C = $()(i, hn.wrap, {
                    [hn.full]: "full" === o,
                    [hn.medium]: "medium" === o
                }), _ = "small" !== o && p && l.length > 0;
                return a.createElement(h.ToolWidgetRowWrap, {
                    id: t,
                    className: C
                }, a.createElement(f.MatchMedia, {
                    rule: g.DialogBreakpoints.TabletSmall
                }, (t => a.createElement(c.ToolbarMenuButton, {
                    ref: w,
                    menuReference: y,
                    onOpen: e.onMenuOpen,
                    isDrawer: t,
                    drawerPosition: "Bottom",
                    arrow: !1,
                    content: a.createElement(Pt.ToolWidgetCollapsibleButton, {
                        tag: "div",
                        className: $()(_ && hn.buttonWithFavorites),
                        displayMode: o,
                        isOpened: u,
                        icon: cn,
                        forceInteractive: !0,
                        collapseWhen: ["full", "medium", "small"]
                    }),
                    onClick: x,
                    tooltip: r.t(null, void 0, n(176443)),
                    menuDataName: "indicator-templates-menu"
                }, a.createElement(an, {
                    onTemplateSave: m,
                    onTemplateSelect: v,
                    onTemplateRemove: T,
                    onTemplateFavorite: p,
                    templates: s,
                    recents: d,
                    isTabletSmall: t,
                    onOpenTemplatesDialog: S
                })))), _ && a.createElement(fn, {
                    favorites: l,
                    onTemplateSelect: function(e) {
                        v(e), x()
                    }
                }));

                function T(e, t) {
                    if (t && (0, z.isKeyboardClick)(t) && y.current) {
                        const t = (0, X.queryMenuElements)(y.current),
                            n = t.findIndex((t => null !== t.closest(`[data-id="${e.id}"]`)));
                        b(e, null, (() => {
                            if (-1 !== n && y.current) {
                                const e = t[n + 1] ? ? t[n - 1];
                                e ? e.focus() : (0, X.focusFirstMenuItem)(y.current), w.current ? .update()
                            }
                        }))
                    } else b(e)
                }

                function x() {
                    (0, H.trackButtonClick)("top toolbar", "indicator templates")
                }
            }

            function fn(e) {
                return a.createElement(a.Fragment, null, e.favorites.map(((t, n, i) => a.createElement(un.FavoriteItem, {
                    key: t.name,
                    item: t,
                    onApply: e.onTemplateSelect,
                    className: $()({
                        [hn.first]: 0 === n,
                        [hn.last]: n === i.length - 1
                    })
                }))))
            }
            mn.contextType = vn;
            n(142492);
            var gn = n(377665),
                bn = n(796052),
                Sn = n(697045);
            const wn = {
                    undoHotKey: (0, Y.hotKeySerialize)({
                        keys: [(0, gt.humanReadableModifiers)(gt.Modifiers.Mod, !1), "Z"],
                        text: "{0} + {1}"
                    }),
                    redoHotKey: (0, Y.hotKeySerialize)({
                        keys: [(0, gt.humanReadableModifiers)(gt.Modifiers.Mod, !1), "Y"],
                        text: "{0} + {1}"
                    })
                },
                yn = (0, St.mergeThemes)(v.DEFAULT_TOOLBAR_BUTTON_THEME, Sn),
                Cn = (0, S.registryContextType)();
            class _n extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._batched = null, this._handleClickUndo = () => {
                            (0, W.trackEvent)("GUI", "Undo"), (0, H.trackButtonClick)("top toolbar", "undo");
                            const {
                                chartWidgetCollection: e
                            } = this.context;
                            e.undoHistory.undo()
                        }, this._handleClickRedo = () => {
                            (0, W.trackEvent)("GUI", "Redo"), (0, H.trackButtonClick)("top toolbar", "redo");
                            const {
                                chartWidgetCollection: e
                            } = this.context;
                            e.undoHistory.redo()
                        }, (0, S.validateRegistry)(t, {
                            chartWidgetCollection: o.any.isRequired
                        }),
                        this.state = this._getStateFromUndoHistory()
                }
                componentDidMount() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    e.undoHistory.redoStack().onChange().subscribe(this, this._onChangeStack), e.undoHistory.undoStack().onChange().subscribe(this, this._onChangeStack)
                }
                componentWillUnmount() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    e.undoHistory.redoStack().onChange().unsubscribe(this, this._onChangeStack), e.undoHistory.undoStack().onChange().unsubscribe(this, this._onChangeStack), this._batched = null
                }
                render() {
                    const {
                        id: e
                    } = this.props, {
                        isEnabledRedo: t,
                        isEnabledUndo: i,
                        redoStack: o,
                        undoStack: s
                    } = this.state;
                    return a.createElement(h.ToolWidgetRowWrap, {
                        id: e
                    }, a.createElement(v.ToolbarButton, {
                        icon: gn,
                        isDisabled: !i,
                        onClick: this._handleClickUndo,
                        theme: yn,
                        tooltip: i ? r.t(null, {
                            replace: {
                                hint: s
                            }
                        }, n(466020)) : void 0,
                        "data-tooltip-hotkey": i ? wn.undoHotKey : void 0
                    }), a.createElement(v.ToolbarButton, {
                        icon: bn,
                        isDisabled: !t,
                        onClick: this._handleClickRedo,
                        theme: yn,
                        tooltip: t ? r.t(null, {
                            replace: {
                                hint: o
                            }
                        }, n(911304)) : void 0,
                        "data-tooltip-hotkey": t ? wn.redoHotKey : void 0
                    }))
                }
                _onChangeStack() {
                    null === this._batched && (this._batched = Promise.resolve().then((() => {
                        if (null === this._batched) return;
                        this._batched = null;
                        const e = this._getStateFromUndoHistory();
                        this.setState(e)
                    })))
                }
                _getStateFromUndoHistory() {
                    const {
                        chartWidgetCollection: e
                    } = this.context, t = e.undoHistory.undoStack(), n = e.undoHistory.redoStack(), i = n.head(), a = t.head();
                    return {
                        isEnabledRedo: !n.isEmpty(),
                        isEnabledUndo: !t.isEmpty(),
                        redoStack: i ? i.text().translatedText() : "",
                        undoStack: a ? a.text().translatedText() : ""
                    }
                }
            }
            _n.contextType = Cn;
            var Tn = n(673747),
                xn = n(614931),
                Mn = n(205910);

            function En(e) {
                const {
                    title: t,
                    children: n,
                    isSmallWidth: i,
                    separator: o,
                    className: s
                } = e;
                return a.createElement("div", {
                    role: "group",
                    className: q(s, Mn.row, i && Mn.smallRow)
                }, a.createElement("div", {
                    className: Mn.rowInner
                }, a.createElement("div", {
                    className: q(Mn.rowLabel, i && Mn.smallRowLabel)
                }, t), a.createElement("div", {
                    className: Mn.rowButtons,
                    "data-role": "row"
                }, n)), o)
            }

            function kn(e) {
                const {
                    isActive: t,
                    icon: n,
                    isSmallWidth: i,
                    className: o,
                    layout: r,
                    onClick: l,
                    isFirstItemInRow: d,
                    ...u
                } = e, c = u, [h, v] = (0, Pe.useRovingTabindexElement)(null);
                return a.createElement("button", {
                    role: "menuitemradio",
                    className: q(o, Mn.layoutButtonWrap, i && Mn.smallWidth, Mn.accessible),
                    type: "button",
                    "aria-checked": t,
                    "aria-label": r,
                    "data-role": d ? "menuitem" : void 0,
                    ref: h,
                    tabIndex: v,
                    onClick: function() {
                        l(r)
                    },
                    ...c
                }, a.createElement("div", {
                    className: q(Mn.layoutButton, t && Mn.isActive, i && Mn.smallWidthLayoutButton)
                }, a.createElement(s.Icon, {
                    icon: n
                })))
            }
            var An = n(841785),
                In = n(272279),
                Hn = n(135106),
                Dn = n(758180),
                Rn = n(687037),
                Pn = n(910997),
                Vn = n(710757),
                Bn = n(112466),
                Zn = n(652100),
                Fn = n(330273),
                On = n(236421),
                Nn = n(49011),
                Wn = n(663962),
                zn = n(521176),
                Ln = n(232217),
                Un = n(576370),
                jn = n(451754),
                Kn = n(937980),
                qn = n(938926),
                $n = n(989959),
                Gn = n(570309),
                Qn = n(73257),
                Xn = n(978222),
                Yn = n(827546),
                Jn = n(259806),
                ei = n(459702),
                ti = n(782056),
                ni = n(357694),
                ii = n(443283),
                ai = n(280088),
                oi = n(502992),
                si = n(44836),
                ri = n(328649),
                li = n(121331),
                di = n(498567),
                ui = n(114950),
                ci = n(605018),
                hi = n(2043),
                vi = n(415906),
                mi = n(994598),
                pi = n(686963),
                fi = n(535956),
                gi = n(359473),
                bi = n(134273),
                Si = n(652632),
                wi = n(534557);
            const yi = {
                s: An,
                "2h": In,
                "2v": Hn,
                "3h": Dn,
                "3v": Rn,
                "3s": Pn,
                "3r": Vn,
                "2-1": Bn,
                "1-2": Zn,
                4: Fn,
                "4v": On,
                "4h": Nn,
                "4s": Wn,
                "4s-l": zn,
                "1-3": Ln,
                "3-1": Un,
                "2-2-l": jn,
                "2-2-r": Kn,
                "2-2": qn,
                "1-4": $n,
                "5h": Gn,
                "5v": Qn,
                "5s": Xn,
                "5s-l": Yn,
                "2-3": Jn,
                "3-2": ei,
                "4-1": ti,
                "2-3-l": ni,
                "2-3-r": ii,
                6: ai,
                "6h": oi,
                "6v": bi,
                "6c": si,
                "2-4": ri,
                "4-2": li,
                "4-3": di,
                "7h": Si,
                "7s": n(882196),
                8: ui,
                "8c": ci,
                "8h": Si,
                "8v": bi,
                "9s": hi,
                "5-4": vi,
                "9h": Si,
                "9v": bi,
                "10c5": mi,
                "10h": Si,
                "10v": bi,
                "12c6": pi,
                "12c4": fi,
                "12h": Si,
                "14c7": wi,
                "16c8": wi,
                "16c4": gi
            };
            var Ci = n(239070),
                _i = n(463509),
                Ti = n(58663);
            const xi = (0, St.mergeThemes)(_i.menuItemSwitcherMobileTheme, {
                label: Ti.switcherLabel
            });
            class Mi extends a.PureComponent {
                constructor(e) {
                    super(e), this._onChange = () => {
                        this.setState({
                            isChecked: this.props.watchedValue.value()
                        })
                    }, this._handleClick = () => {
                        const {
                            onClick: e,
                            watchedValue: t
                        } = this.props;
                        e(t)
                    }, this.state = {
                        isChecked: this.props.watchedValue.value()
                    }
                }
                componentDidMount() {
                    this.props.watchedValue.subscribe(this._onChange)
                }
                componentWillUnmount() {
                    this.props.watchedValue.unsubscribe(this._onChange)
                }
                render() {
                    const {
                        role: e,
                        label: t,
                        value: n,
                        className: i
                    } = this.props, {
                        isChecked: o
                    } = this.state;
                    return a.createElement(Ci.MenuItemSwitcher, {
                        role: e,
                        theme: xi,
                        label: t,
                        checked: o,
                        value: n,
                        onChange: this._handleClick,
                        className: i
                    })
                }
            }
            var Ei = n(561923),
                ki = n(527941),
                Ai = n(886901);
            let Ii = [{
                layouts: ["s"],
                title: "1"
            }, {
                layouts: ["2h", "2v"],
                title: "2"
            }, {
                layouts: ["3h", "3v", "3s", "3r", "2-1", "1-2"],
                title: "3"
            }, {
                layouts: ["4", "4v", "4h", "4s", "4s-l", "1-3", "3-1", "2-2-l", "2-2-r", "2-2"],
                title: "4"
            }, {
                layouts: ["1-4", "5h", "5v", "5s", "5s-l", "2-3", "3-2", "4-1", "2-3-l", "2-3-r"],
                title: "5"
            }, {
                layouts: ["6", "6h", "6v", "6c", "2-4", "4-2"],
                title: "6"
            }, {
                layouts: ["4-3", "7h", "7s"],
                title: "7"
            }, {
                layouts: ["8", "8c", "8h", "8v"],
                title: "8"
            }];
            Ii = [...Ii, {
                layouts: ["9s", "5-4", "9h", "9v"],
                title: "9"
            }, {
                layouts: ["10c5", "10h", "10v"],
                title: "10"
            }, {
                layouts: ["12c6", "12c4", "12h"],
                title: "12"
            }, {
                layouts: ["14c7"],
                title: "14"
            }, {
                layouts: ["16c8", "16c4"],
                title: "16"
            }];
            const Hi = {
                layoutType: r.t(null, void 0, n(567884)),
                syncGroupTitle: r.t(null, void 0, n(846607)),
                syncCrosshairLabel: r.t(null, void 0, n(374622)),
                syncCrosshairHint: r.t(null, void 0, n(900061)),
                syncIntervalLabel: r.t(null, void 0, n(317854)),
                syncIntervalHint: r.t(null, void 0, n(975715)),
                syncDateRangeLabel: r.t(null, void 0, n(151125)),
                syncDateRangeHint: r.t(null, void 0, n(467900)),
                syncSymbolLabel: r.t(null, void 0, n(595481)),
                syncSymbolHint: r.t(null, void 0, n(548211)),
                syncTrackLabel: r.t(null, void 0, n(312806)),
                syncTrackHint: r.t(null, void 0, n(907940))
            };

            function Di(e) {
                const {
                    chartWidgetCollection: t,
                    isSmallWidth: n
                } = e, [i, o] = (0, a.useState)("s"), [s, r] = (0, Ei.useRowsNavigation)(!0);
                return (0, a.useEffect)((() => {
                    function e(e) {
                        o(e || t.layout.value())
                    }
                    return t.layout.subscribe(e, {
                        callWithLast: !0
                    }), () => t.layout.unsubscribe(e)
                }), [t]), a.createElement("div", {
                    className: Ai.dropdown
                }, a.createElement("div", null, a.createElement("div", {
                    ref: s,
                    role: "menu",
                    onKeyDown: r,
                    "data-name": "layouts-list"
                }, n && a.createElement(xn.ToolTitle, {
                    text: Hi.layoutType
                }), Ii.map(((e, t) => a.createElement(En, {
                    key: e.title,
                    isSmallWidth: n,
                    title: e.title,
                    separator: t !== Ii.length - 1 && a.createElement(p.PopupMenuSeparator, null)
                }, e.layouts.map(((e, t) => a.createElement(kn, {
                    key: e,
                    layout: e,
                    icon: yi[e],
                    onClick: d,
                    isActive: e === i,
                    isSmallWidth: n,
                    isFirstItemInRow: 0 === t,
                    "data-qa-id": `layouts-list-item-${e}`
                })))))))), a.createElement("div", null, n && a.createElement(p.PopupMenuSeparator, {
                    size: "normal"
                })), a.createElement("div", null, a.createElement(xn.ToolTitle, {
                    text: Hi.syncGroupTitle,
                    className: q(Ai.syncCharts, n && Ai.mobile)
                }), function() {
                    const e = q(Ai.switcher, n && Ai.mobile);
                    return a.createElement("div", {
                        role: "grid",
                        "aria-multiselectable": !0,
                        className: Ai.syncListWrapper
                    }, a.createElement(Mi, {
                        role: "row",
                        label: a.createElement(Ri, {
                            title: Hi.syncSymbolLabel,
                            hint: Hi.syncSymbolHint,
                            isSmallWidth: n
                        }),
                        onClick: l,
                        value: "syncSymbolLabel",
                        watchedValue: t.lock.symbol,
                        className: e
                    }), a.createElement(Mi, {
                        role: "row",
                        label: a.createElement(Ri, {
                            title: Hi.syncIntervalLabel,
                            hint: Hi.syncIntervalHint,
                            isSmallWidth: n
                        }),
                        onClick: l,
                        value: "syncIntervalLabel",
                        watchedValue: t.lock.interval,
                        className: e
                    }), a.createElement(Mi, {
                        role: "row",
                        label: a.createElement(Ri, {
                            title: Hi.syncCrosshairLabel,
                            hint: Hi.syncCrosshairHint,
                            isSmallWidth: n
                        }),
                        watchedValue: t.lock.crosshair,
                        value: "syncCrosshairLabel",
                        onClick: l,
                        className: e
                    }), a.createElement(Mi, {
                        role: "row",
                        label: a.createElement(Ri, {
                            title: Hi.syncTrackLabel,
                            hint: Hi.syncTrackHint,
                            isSmallWidth: n
                        }),
                        watchedValue: t.lock.trackTime,
                        value: "syncTrackLabel",
                        onClick: l,
                        className: e
                    }), a.createElement(Mi, {
                        role: "row",
                        label: a.createElement(Ri, {
                            title: Hi.syncDateRangeLabel,
                            hint: Hi.syncDateRangeHint,
                            isSmallWidth: n
                        }),
                        onClick: l,
                        value: "syncDateRangeLabel",
                        watchedValue: t.lock.dateRange,
                        className: e
                    }))
                }()));

                function l(e) {
                    const t = !e.value();
                    e.setValue(t)
                }

                function d(e) {
                    (0, Re.globalCloseMenu)(), t.layout.value() === e ? t.revertToInline() : t.setChartLayoutWithUndo(e)
                }
            }

            function Ri(e) {
                const {
                    title: t,
                    hint: n,
                    isSmallWidth: i
                } = e, [o, r] = (0, Pe.useRovingTabindexElement)(null);
                return a.createElement("div", {
                    className: Ai.switchLabelWrap
                }, a.createElement("span", {
                    role: "rowheader",
                    className: Ai.switchLabel
                }, t), !i && a.createElement("span", {
                    role: "cell",
                    className: q(Ai.iconWrap, "apply-common-tooltip", Ai.accessibleLabel),
                    title: n,
                    "aria-label": n,
                    onFocus: () => (0, Tn.showOnElement)((0, G.ensureNotNull)(o.current)),
                    onBlur: () => (0, Tn.hide)(),
                    tabIndex: r,
                    ref: o
                }, a.createElement(s.Icon, {
                    className: Ai.infoIcon,
                    icon: ki
                })))
            }
            const Pi = (0, S.registryContextType)();
            class Vi extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._onUpdateLayout = e => {
                        const {
                            chartWidgetCollection: t
                        } = this.context;
                        this.setState({
                            currentId: e || t.layout.value()
                        })
                    }, this._handleOpenLayout = () => {
                        (0, W.trackEvent)("GUI", "Chart Header Toolbar", "select layout"), (0, H.trackButtonClick)("top toolbar", "layout type")
                    }, (0, S.validateRegistry)(t, {
                        chartWidgetCollection: o.any.isRequired
                    }), this.state = {
                        currentId: "s"
                    }
                }
                componentDidMount() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    e.layout.subscribe(this._onUpdateLayout, {
                        callWithLast: !0
                    })
                }
                componentWillUnmount() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    e.layout.unsubscribe(this._onUpdateLayout)
                }
                render() {
                    const {
                        chartWidgetCollection: e
                    } = this.context, {
                        className: t,
                        id: i
                    } = this.props, {
                        currentId: o
                    } = this.state;
                    return a.createElement(f.MatchMedia, {
                        rule: g.DialogBreakpoints.TabletSmall
                    }, (l => a.createElement(c.ToolbarMenuButton, {
                        id: i,
                        arrow: !1,
                        content: a.createElement(s.Icon, {
                            className: Ai.icon,
                            icon: yi[o]
                        }),
                        className: q(t, Ai.button),
                        isDrawer: l,
                        drawerPosition: "Bottom",
                        onOpen: this._handleOpenLayout,
                        tooltip: r.t(null, void 0, n(269010)),
                        "data-qa-id": "string" == typeof i ? "layouts-menu-button" : void 0
                    }, a.createElement(Di, {
                        chartWidgetCollection: e,
                        isSmallWidth: l
                    }))))
                }
            }
            Vi.contextType = Pi;
            const Bi = e => {
                if ((e => "http://www.w3.org/1999/xhtml" === e ? .namespaceURI)(e) && "true" !== e.dataset.internalAllowKeyboardNavigation) {
                    e.tabIndex = -1, e.ariaDisabled = "true";
                    for (let t = 0; t < e.children.length; t++) Bi(e.children.item(t))
                }
            };
            class Zi extends a.PureComponent {
                constructor() {
                    super(...arguments), this._wrapperElement = null, this._resizeObserver = null, this._mutationObserver = null, this._update = () => {
                        this.forceUpdate()
                    }, this._setRef = e => {
                        this._wrapperElement = e
                    }, this._handleMeasure = ([e]) => {
                        this.props.width.setValue(e.contentRect.width)
                    }, this._handleMutation = ([e]) => {
                        "childList" === e.type && Bi(this.props.element)
                    }
                }
                componentDidMount() {
                    const {
                        element: e,
                        isFake: t,
                        width: n
                    } = this.props;
                    !t && this._wrapperElement ? (this._resizeObserver = new ResizeObserver(this._handleMeasure), this._mutationObserver = new MutationObserver(this._handleMutation), this._wrapperElement.appendChild(e), this._resizeObserver.observe(this._wrapperElement), this._mutationObserver.observe(e, {
                        subtree: !0,
                        childList: !0
                    })) : n.subscribe(this._update)
                }
                componentWillUnmount() {
                    const {
                        width: e,
                        isFake: t
                    } = this.props;
                    t && e.unsubscribe(this._update), this._resizeObserver && this._wrapperElement && this._resizeObserver.unobserve(this._wrapperElement), this._mutationObserver && (this._mutationObserver.disconnect(), this._mutationObserver = null)
                }
                render() {
                    const {
                        isFake: e = !1,
                        width: t
                    } = this.props;
                    return a.createElement(h.ToolWidgetRowWrap, {
                        ref: this._setRef,
                        style: e ? {
                            width: t.value()
                        } : void 0,
                        "data-is-custom-header-element": !0
                    })
                }
            }

            function Fi(e) {
                const {
                    displayMode: t,
                    params: n
                } = e;
                return a.createElement(c.ToolbarMenuButton, {
                    content: a.createElement(Pt.ToolWidgetCollapsibleButton, {
                        collapseWhen: void 0 !== n.icon ? void 0 : [],
                        displayMode: t,
                        icon: n.icon,
                        text: n.title,
                        "data-name": "dropdown",
                        "data-is-custom-header-element": !0
                    }),
                    drawerPosition: "Bottom",
                    drawerBreakpoint: g.DialogBreakpoints.TabletSmall,
                    arrow: !1,
                    tooltip: n.tooltip
                }, n.items.map(((e, t) => a.createElement(Q.PopupMenuItem, {
                    key: t,
                    label: e.title,
                    icon: e.icon,
                    onClick: () => e.onSelect(),
                    "data-name": "dropdown-item"
                }))))
            }
            var Oi = n(332597);

            function Ni(e) {
                const {
                    className: t,
                    title: n,
                    ...i
                } = e;
                return a.createElement(N.ToolbarCollapsibleButton, { ...i,
                    className: q(t, Oi.customTradingViewStyleButton, Oi.withoutIcon),
                    collapseWhen: [],
                    "data-name": "custom-tradingview-styled-button",
                    tooltip: n
                })
            }
            var Wi = n(160448);
            const zi = (0, Y.hotKeySerialize)({
                    keys: [(0, gt.humanReadableModifiers)(gt.Modifiers.Mod, !1), "K"],
                    text: "{0} + {1}"
                }),
                Li = (0, S.registryContextType)();
            class Ui extends a.PureComponent {
                constructor(e, t) {
                    super(e), this._dialog = null, this._updateState = e => {
                        this.setState({
                            isOpened: e
                        })
                    }, this._handleClick = e => {
                        const {
                            openGlobalSearch: t
                        } = this.context;
                        t({
                            shouldReturnFocus: (0, z.isKeyboardClick)(e)
                        }).then((e => {
                            this._dialog ? .visible().unsubscribe(this._updateState), this._dialog = e, e.visible().subscribe(this._updateState)
                        }))
                    }, (0, S.validateRegistry)(t, {
                        openGlobalSearch: o.any.isRequired
                    }), this.state = {
                        isOpened: !1
                    }
                }
                componentWillUnmount() {
                    this._dialog ? .visible().unsubscribe(this._updateState)
                }
                render() {
                    return a.createElement(Ge.ToolbarIconButton, { ...this.props,
                        icon: Wi,
                        isOpened: this.state.isOpened,
                        onClick: this._handleClick,
                        "data-tooltip-hotkey": zi,
                        tooltip: r.t(null, void 0, n(918243))
                    })
                }
            }

            function ji() {
                let e;
                return e = i.enabled("header_layouttoggle") ? Vi : void 0, {
                    Bars: i.enabled("header_chart_type") ? O : void 0,
                    Compare: i.enabled("header_compare") ? j : void 0,
                    Custom: Zi,
                    CustomTradingViewStyledButton: Ni,
                    Fullscreen: i.enabled("header_fullscreen_button") && (it.CheckMobile.any() && !(0, Yt.isFeatureEnabled)("hide_fullscreen_mode_on_mobile") || !it.CheckMobile.any()) ? K.ToolWidgetFullscreen : void 0,
                    Indicators: i.enabled("header_indicators") ? Se : void 0,
                    Intervals: i.enabled("header_resolutions") ? Ke : void 0,
                    OpenPopup: Je,
                    Properties: i.enabled("header_settings") && i.enabled("show_chart_property_page") ? nt : void 0,
                    SaveLoad: i.enabled("header_saveload") ? lt : void 0,
                    Screenshot: i.enabled("header_screenshot") ? ft : void 0,
                    SymbolSearch: i.enabled("header_symbol_search") ? Dt : void 0,
                    Templates: i.enabled("study_templates") ? mn : void 0,
                    Dropdown: Fi,
                    UndoRedo: i.enabled("header_undo_redo") ? _n : void 0,
                    Layout: e,
                    QuickSearch: it.CheckMobile.any() || (0, ht.isOnMobileAppPage)("any") || i.enabled("widget") || !i.enabled("header_quick_search") ? void 0 : Ui
                }
            }
            Ui.contextType = Li
        },
        851995: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetFullscreen: () => f
            });
            var i = n(50959),
                a = n(719036),
                o = n(497754),
                s = n(444372),
                r = n(375948),
                l = n(371830),
                d = n(604286),
                u = n(470316),
                c = n(356943),
                h = n(597268),
                v = n(236992);
            const m = (0, d.hotKeySerialize)({
                    keys: [(0, u.humanReadableModifiers)(u.Modifiers.Shift, !1), "F"],
                    text: "{0} + {1}"
                }),
                p = (0, l.registryContextType)();
            class f extends i.PureComponent {
                constructor(e, t) {
                    super(e, t), this._updateState = () => {
                        this.setState({
                            isFullscreen: this.context.chartWidgetCollection.fullscreen().value()
                        })
                    }, this._handleClick = () => {
                        const {
                            chartWidgetCollection: e
                        } = this.context, {
                            clickArea: t
                        } = this.props;
                        e.fullscreen().value() ? e.exitFullscreen() : e.startFullscreen(), t && (0, c.trackButtonClick)(t, "fullscreen mode")
                    }, (0, l.validateRegistry)(t, {
                        chartWidgetCollection: a.any.isRequired
                    }), this.state = {
                        isFullscreen: this.context.chartWidgetCollection.fullscreen().value()
                    }, this._subscribe()
                }
                render() {
                    const {
                        className: e,
                        id: t,
                        isActive: a
                    } = this.props, {
                        isFullscreen: l
                    } = this.state;
                    return i.createElement(r.ToolbarIconButton, {
                        id: t,
                        icon: l ? v : h,
                        onClick: this._handleClick,
                        className: o(e),
                        tooltip: s.t(null, void 0, n(967092)),
                        "data-tooltip-hotkey": m,
                        isActive: a
                    })
                }
                componentWillUnmount() {
                    this._unsubscribe()
                }
                _subscribe() {
                    this.context.chartWidgetCollection.fullscreen().subscribe(this._updateState)
                }
                _unsubscribe() {
                    this.context.chartWidgetCollection.fullscreen().unsubscribe(this._updateState)
                }
            }
            f.contextType = p
        },
        388467: (e, t, n) => {
            "use strict";
            n.d(t, {
                collapseSeparators: () => d,
                sortResolutionsByCategories: () => r
            });
            var i = n(444372),
                a = n(477786),
                o = n(93916);
            const s = {
                [a.ResolutionKind.Ticks]: i.t(null, {
                    context: "interval_group_name"
                }, n(570784)),
                [a.ResolutionKind.Seconds]: i.t(null, {
                    context: "interval_group_name"
                }, n(432116)),
                [a.ResolutionKind.Minutes]: i.t(null, {
                    context: "interval_group_name"
                }, n(921551)),
                [a.SpecialResolutionKind.Hours]: i.t(null, {
                    context: "interval_group_name"
                }, n(418817)),
                [a.ResolutionKind.Days]: i.t(null, {
                    context: "interval_group_name"
                }, n(957252)),
                [a.ResolutionKind.Weeks]: i.t(null, {
                    context: "interval_group_name"
                }, n(241815)),
                [a.ResolutionKind.Months]: i.t(null, {
                    context: "interval_group_name"
                }, n(289506)),
                [a.ResolutionKind.Range]: i.t(null, {
                    context: "interval_group_name"
                }, n(27514)),
                [a.ResolutionKind.Invalid]: ""
            };

            function r(e) {
                const t = l(a.ResolutionKind.Ticks),
                    n = l(a.ResolutionKind.Seconds),
                    i = l(a.ResolutionKind.Minutes),
                    o = l(a.SpecialResolutionKind.Hours),
                    s = l(a.ResolutionKind.Days),
                    r = l(a.ResolutionKind.Range);
                e.forEach((e => {
                    const l = a.Interval.parse(e);
                    l.isMinuteHours() ? o.items.push(e) : l.isMinutes() ? (0, a.isHour)(Number(l.multiplier())) ? o.items.push(e) : i.items.push(e) : l.isSeconds() ? n.items.push(e) : l.isDWM() ? s.items.push(e) : l.isRange() ? r.items.push(e) : l.isTicks() && t.items.push(e)
                }));
                return [t, n, i, o, s, r].filter((e => 0 !== e.items.length))
            }

            function l(e, t = !1) {
                return {
                    id: e,
                    name: s[e],
                    items: [],
                    mayOmitSeparator: t
                }
            }

            function d(e) {
                let t = !1;
                return e.filter(((e, n, i) => {
                    let a = !0;
                    return e.type === o.PopupMenuSeparator && (0 !== n && n !== i.length - 1 || (a = !1), t && (a = !1)), t = e.type === o.PopupMenuSeparator, a
                }))
            }
        },
        856536: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetSaveLoadView: () => pe
            });
            var i = n(444372),
                a = n(50959),
                o = n(497754),
                s = n(650151),
                r = n(470316),
                l = n(507458),
                d = n(638456),
                u = n(634993),
                c = n(184981),
                h = n(93916),
                v = n(886331),
                m = n(55629),
                p = n(721270),
                f = n(995683),
                g = n(220274),
                b = n(239070),
                S = (n(142492), n(719036)),
                w = n(371830),
                y = n(762801),
                C = n(656130);
            const _ = (0, w.registryContextType)();
            class T extends a.PureComponent {
                constructor(e, t) {
                    super(e, t), this._handleActive = e => {
                        this.setState({
                            isActive: this.props.item.id === e
                        })
                    }, this._handleApply = () => {
                        this.props.item.openAction(!1)
                    }, (0, w.validateRegistry)(t, {
                        chartWidgetCollection: S.any.isRequired
                    }), this.state = {
                        isActive: e.item.active()
                    }
                }
                componentDidMount() {
                    this.context.chartWidgetCollection ? .metaInfo.id.subscribe(this._handleActive)
                }
                componentWillUnmount() {
                    this.context.chartWidgetCollection ? .metaInfo.id.unsubscribe(this._handleActive)
                }
                render() {
                    const {
                        isActive: e
                    } = this.state, {
                        item: t,
                        className: n
                    } = this.props, i = t.url ? (0, C.generateChartUrl)({
                        chartId: t.url
                    }) : void 0;
                    return a.createElement(y.FavoriteItem, {
                        item: t,
                        isActive: e,
                        target: "_self",
                        href: i,
                        onApply: this._handleApply,
                        className: n
                    })
                }
            }
            T.contextType = _;
            var x = n(889110);
            const M = x.defaultHintStateHandler;
            var E = n(504957);

            function k(e) {
                const {
                    favorites: t,
                    displayMode: n
                } = e, i = M.getHintState("hint.favoriteLayouts") ? t.slice(0, 20) : t;
                return a.createElement(a.Fragment, null, i.map(((e, t, i) => a.createElement(T, {
                    key: e.id,
                    item: e,
                    className: o({
                        [E.full]: "full" === n,
                        [E.medium]: "medium" === n,
                        [E.first]: 0 === t,
                        [E.last]: t === i.length - 1
                    })
                }))))
            }
            var A = n(673747),
                I = n(604286),
                H = n(931924),
                D = n(79205),
                R = n(305014),
                P = n(463509),
                V = n(62804),
                B = n(16241),
                Z = n(265005),
                F = n(123568);

            function O(e) {
                const {
                    wasChanges: t,
                    isSaving: s,
                    className: r
                } = e
                ;
                return a.createElement("span", {
                    className: o(F.saveString, !t && !s && F.hidden, r)
                }, s ? a.createElement(Z.Loader, {
                    className: F.loader,
                    size: "small",
                    staticPosition: !0
                }) : i.t(null, void 0, n(664e3)))
            }
            var N = n(263361),
                W = n(792075),
                z = n(356943),
                L = n(314802),
                U = n(383738),
                j = n(614931),
                K = n(716408),
                q = n(748040),
                $ = n(808757),
                G = n(192867),
                Q = n(398120),
                X = n(399749),
                Y = n(26759),
                J = n(636296),
                ee = n(13090),
                te = n(671837),
                ne = n(732707),
                ie = n(757213);
            const ae = H.enabled("widget"),
                oe = (H.enabled("save_shortcut"), (0, f.mergeThemes)(R.DEFAULT_TOOL_WIDGET_BUTTON_THEME, ne)),
                se = (0, f.mergeThemes)(u.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    shortcut: te.shortcut,
                    withIcon: te.withIcon
                }),
                re = (0, f.mergeThemes)(u.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    toolbox: te.toolbox
                }),
                le = (0, f.mergeThemes)(u.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    toolbox: te.toolboxSmall
                }),
                de = (0, f.mergeThemes)(X.DEFAULT_HINT_THEME, {
                    wrapper: te.hintWrapper,
                    text: te.hintText,
                    button: te.hintButton,
                    buttons: te.hintButtons,
                    additionalButton: te.hintAdditionalButton
                }),
                ue = i.t(null, void 0, n(340115)),
                ce = i.t(null, void 0, n(826276)),
                he = [],
                ve = (0, I.hotKeySerialize)({
                    keys: [(0, r.humanReadableModifiers)(r.Modifiers.Mod, !1), "S"],
                    text: "{0} + {1}"
                }),
                me = a.lazy((async () => ({
                    default: (await Promise.all([n.e(72457), n.e(35209)]).then(n.bind(n, 24154))).HintReferenceable
                })));
            class pe extends a.PureComponent {
                constructor(e) {
                    super(e), this._copyElRef = a.createRef(), this._menuRef = a.createRef(), this._handleCopyLinkClick = () => {
                        const e = window.location.href;
                        return (0, l.getClipboard)().writeText(e).then((() => {
                            this._copyElRef.current && ((0, K.showTooltip)(this._copyElRef.current, {
                                initialDelay: 0,
                                leaveOnMouseOut: !0
                            }), (0, K.debounceHideTooltip)())
                        }))
                    }, this._handleCloneClick = () => {
                        this.props.onCloneChart ? .(), (0, z.trackButtonClick)("top toolbar", "copy", void 0, !0)
                    }, this._handleSaveClick = () => {
                        this.props.onSaveChart ? .(), this._trackClick()
                    }, this._handleSaveAsClick = () => {
                        this.props.onSaveAsChart ? .(), (0, z.trackButtonClick)("manage layout", "make a copy", void 0, !0)
                    }, this.state = {
                        isSaving: !1
                    }
                }
                componentDidUpdate(e, t) {
                    e.isProcessing && !this.props.isProcessing && (clearTimeout(this._timeout), this._timeout = void 0, this.setState({
                        isSaving: !1
                    })), !e.recentItems ? .length && this.props.recentItems ? .length && this._menuRef.current ? .update(), !e.isProcessing && this.props.isProcessing && (this._timeout = setTimeout((() => {
                        this.setState({
                            isSaving: !0
                        })
                    }), 1e3))
                }
                componentWillUnmount() {
                    this._timeout && clearTimeout(this._timeout)
                }
                render() {
                    const {
                        id: e,
                        isReadOnly: t,
                        displayMode: s,
                        isProcessing: r,
                        title: l,
                        wasChanges: d,
                        hideMenu: u,
                        isTabletSmall: c,
                        onOpenMenu: h,
                        dataNameSaveMenu: f,
                        isSaveDialogOpened: b,
                        chartList: S,
                        favorites: w,
                        showRemoveFavoriteHint: y,
                        onButtonClick: C,
                        onAdditionalButtonClick: _
                    } = this.props, T = !t && !u;
                    let x = [];
                    W.showFavoriteLayouts && S && w && (x = S.filter((e => w[e.id])).sort(((e, t) => e.name.localeCompare(t.name))));
                    const E = !(d || !l || this.state.isSaving),
                        A = a.createElement("div", {
                            className: te.textWrap
                        }, a.createElement("span", {
                            className: te.text
                        }, a.createElement(g.LeadingEmojiText, {
                            text: l || i.t(null, void 0, n(664e3))
                        })), a.createElement(O, {
                            isSaving: this.state.isSaving,
                            wasChanges: d
                        }));
                    return a.createElement(v.ToolWidgetRowWrap, null, t ? a.createElement(v.ToolWidgetRowWrap, null, a.createElement(m.ToolbarCollapsibleButton, {
                        id: e,
                        displayMode: s,
                        icon: a.createElement(D.Icon, {
                            icon: J
                        }),
                        isDisabled: r,
                        onClick: this._handleCloneClick,
                        text: i.t(null, void 0, n(249680)),
                        collapseWhen: he,
                        tooltip: ue
                    })) : a.createElement(v.ToolWidgetRowWrap, null, a.createElement(m.ToolbarCollapsibleButton, {
                        id: e,
                        className: o(te.button, T && te.buttonSmallPadding),
                        displayMode: s,
                        "aria-disabled": !!E || void 0,
                        isDisabled: r,
                        onClick: E ? void 0 : this._handleSaveClick,
                        text: A,
                        theme: oe,
                        collapseWhen: he,
                        isOpened: b,
                        tooltip: E ? i.t(null, void 0, n(289771)) : i.t(null, void 0, n(415356)),
                        "data-tooltip-hotkey": ae || E ? "" : ve
                    }), T && a.createElement("div", {
                        className: te.menuBtnWrap
                    }, a.createElement(p.ToolbarMenuButton, {
                        "data-name": f,
                        arrow: !0,
                        ref: this._menuRef,
                        isDrawer: c,
                        drawerPosition: "Bottom",
                        onClick: this._trackClick,
                        onOpen: h,
                        tooltip: i.t(null, void 0, n(638973)),
                        menuClassName: o(!c && te.menu),
                        menuRole: "grid"
                    }, this._renderMenuItems(Boolean(c))), W.showFavoriteLayouts && y && x.length > 20 && a.createElement(a.Suspense, {
                        fallback: null
                    }, a.createElement(me, {
                        onClick: C,
                        onAdditionalClick: _,
                        placement: "auto",
                        theme: de,
                        buttonSize: "small",
                        saveHintStateByClick: !1,
                        text: i.t(null, {
                            count: x.length,
                            plural: "Your favorite layouts have moved to the top toolbar. You currently have {count} favorites. You can reduce the number to find them easier — unfavorite all in just one click or set up your choice manually.",
                            replace: {
                                count: x.length.toString()
                            }
                        }, n(206094)),
                        buttonText: i.t(null, void 0, n(766418)),
                        additionalButtonText: i.t(null, void 0, n(336291)),
                        settingsHintKey: "hint.favoriteLayouts",
                        placeHolderClassName: te.hintPlaceholder,
                        hideWithReference: !0,
                        hintStateHandler: M
                    }))), x.length > 0 && a.createElement(k, {
                        displayMode: s,
                        favorites: x
                    })))
                }
                _renderMenuItems(e) {
                    const {
                        wasChanges: t,
                        isProcessing: s,
                        chartId: l,
                        onSaveChartFromMenu: u,
                        onRenameChart: v,
                        onLoadChart: m,
                        onNewChart: p,
                        isAutoSaveEnabled: g,
                        autoSaveId: S,
                        sharingId: w,
                        onAutoSaveChanged: y,
                        isSharingEnabled: C,
                        onSharingChanged: _,
                        recentItems: T,
                        onExportData: x,
                        isAuthenticated: M,
                        favorites: E
                    } = this.props, k = e ? V.multilineLabelWithIconAndToolboxTheme : se, A = e ? P.menuItemSwitcherMobileTheme : ie, I = e ? void 0 : (0, r.humanReadableHash)(r.Modifiers.Mod + 83), H = e ? void 0 : i.t(null, {
                        context: "hotkey"
                    }, n(23821)), D = [], R = M && T && T.length > 0 ? [a.createElement(j.ToolTitle, {
                        key: "recently-used",
                        className: o(te.toolTitle, e && te.toolTitleMobile),
                        text: i.t(null, void 0, n(907448))
                    }), ...T.map((t => a.createElement(ge, {
                        key: t.id,
                        layout: t,
                        chartId: l,
                        favorites: E,
                        isTabletSmall: e
                    })))] : null; {
                        const r = l,
                            d = a.createElement(c.AccessibleMenuItem, {
                                key: "save",
                                role: "row",
                                isDisabled: Boolean(s || !t && l),
                                label: ce,
                                onClick: u,
                                shortcut: I,
                                labelRowClassName: o(e && te.popupItemRowTabletSmall),
                                theme: k
                            }),
                            h = () => void 0 !== g && void 0 !== y && r ? a.createElement(b.MenuItemSwitcher, {
                                key: "auto-save",
                                role: "row",
                                checked: g,
                                onChange: y,
                                className: o(!e && te.autoSaveWrapper),
                                id: S,
                                theme: A,
                                label: i.t(null, void 0, n(967810)),
                                value: "autoSaveSwitcher"
                            }) : null;
                        D.push(d), D.push(h())
                    }
                    if (void 0 !== l) {
                        if (void 0 !== C && void 0 !== _ && !(0, d.isSymphonyEmbed)()) {
                            const t = (0, f.mergeThemes)(e ? P.menuItemSwitcherMobileTheme : ie, {
                                    label: te.switcherLabel
                                }),
                                n = a.createElement(fe, {
                                    isTabletSmall: e
                                });
                            D.push(a.createElement(a.Fragment, {
                                key: "sharing"
                            }, a.createElement(b.MenuItemSwitcher, {
                                role: "row",
                                checked: C,
                                onChange: _,
                                className: o(!e && te.sharingWrapper),
                                id: w,
                                theme: t,
                                label: n,
                                value: "sharingSwitcher"
                            }), C && a.createElement(Y.CopyLabel, {
                                role: "row",
                                isSmall: e,
                                onClick: this._handleCopyLinkClick,
                                ref: this._copyElRef
                            })))
                        }
                        D.push(a.createElement(c.AccessibleMenuItem, {
                            key: "save-as",
                            role: "row",
                            icon: J,
                            label: (0, B.appendEllipsis)(ue),
                            onClick: this._handleSaveAsClick,
                            labelRowClassName: o(e && te.popupItemRowTabletSmall),
                            theme: k,
                            "data-name": "save-load-menu-item-clone",
                            "aria-haspopup": "dialog"
                        }), a.createElement(c.AccessibleMenuItem, {
                            key: "rename",
                            role: "row",
                            icon: q,
                            label: (0, B.appendEllipsis)(i.t(null, void 0, n(606321))),
                            onClick: v,
                            labelRowClassName: o(e && te.popupItemRowTabletSmall),
                            theme: k,
                            "data-name": "save-load-menu-item-rename",
                            "aria-haspopup": "dialog"
                        }))
                    }
                    return (0, L.isOnMobileAppPage)("any") || D.push(a.createElement(c.AccessibleMenuItem, {
                        key: "export-chart-data",
                        role: "row",
                        icon: $,
                        label: (0, B.appendEllipsis)(i.t(null, void 0, n(831e3))),
                        onClick: x,
                        labelRowClassName: o(e && te.popupItemRowTabletSmall),
                        theme: k,
                        "aria-haspopup": "dialog"
                    })), D.push(a.createElement(h.PopupMenuSeparator, {
                        key: "new-chart-separator"
                    }), a.createElement(c.AccessibleMenuItem, {
                        key: "new-chart",
                        role: "row",
                        icon: Q,
                        label: (0, B.appendEllipsis)(i.t(null, void 0, n(766448))),
                        onClick: p,
                        labelRowClassName: o(e && te.popupItemRowTabletSmall),
                        theme: k,
                        "aria-haspopup": "dialog"
                    })), R && D.push(a.createElement(h.PopupMenuSeparator, {
                        key: "recent-layouts"
                    }), ...R), D.push(a.createElement(h.PopupMenuSeparator, {
                        key: "all-layouts-separator"
                    }), a.createElement(c.AccessibleMenuItem, {
                        key: "all-layouts",
                        role: "row",
                        className: "js-save-load-menu-item-load-chart",
                        label: (0, B.appendEllipsis)(i.t(null, void 0, n(965433))),
                        onClick: m,
                        icon: ee,
                        labelRowClassName: o(e && te.popupItemRowTabletSmall),
                        theme: k,
                        shortcut: H,
                        "data-name": "save-load-menu-item-load",
                        "aria-haspopup": "dialog"
                    })), D
                }
                _trackClick() {
                    (0, z.trackButtonClick)("top toolbar", "manage layouts")
                }
            }

            function fe({
                isTabletSmall: e
            }) {
                const [t, r] = (0, N.useRovingTabindexElement)(null), l = i.t(null, void 0, n(6571));
                return a.createElement("div", {
                    className: te.sharingLabelWrap
                }, a.createElement("span", {
                    role: "rowheader",
                    className: te.titleSharingLabel
                }, i.t(null, void 0, n(881265))), !e && !(0, L.isOnMobileAppPage)("any") && a.createElement("span", {
                    role: "cell",
                    className: o(te.iconWrap, "apply-common-tooltip", te.accessibleLabel),
                    title: l,
                    "aria-label": l,
                    onFocus: () => (0, A.showOnElement)((0, s.ensureNotNull)(t.current)),
                    onBlur: () => (0, A.hide)(),
                    tabIndex: r,
                    ref: t
                }, a.createElement(D.Icon, {
                    className: te.infoIcon,
                    icon: G
                })))
            }

            function ge(e) {
                const {
                    layout: t,
                    chartId: n,
                    favorites: i,
                    isTabletSmall: s
                } = e, l = Number(t.id) === n, d = Boolean(i ? .[t.id]), u = `/chart/${t.url}${window.location.search}`;
                return a.createElement(c.AccessibleMenuItem, {
                    key: t.id,
                    role: "row",
                    className: o(te.layoutItemWrap, s && te.layoutItemWrapSmall, l && te.active),
                    isActive: l,
                    labelRowClassName: o(te.labelRow, s && te.popupItemRowTabletSmall),
                    link: l ? void 0 : u,
                    onClick: function(e, n) {
                        if (l) return;
                        if ((0,
                                r.modifiersFromEvent)(n) !== r.Modifiers.None || 1 === n.button) return;
                        n.preventDefault(), t.openAction(!1)
                    },
                    onClickArg: l,
                    label: a.createElement("div", {
                        className: te.layoutItem
                    }, a.createElement("div", {
                        className: o(te.layoutTitle, s && te.layoutTitleSmall)
                    }, a.createElement(g.LeadingEmojiText, {
                        text: t.name
                    })), a.createElement("div", {
                        className: te.layoutMeta
                    }, t.symbol, ", ", t.interval)),
                    toolbox: W.showFavoriteLayouts && i ? a.createElement(U.MenuFavoriteButton, {
                        isActive: l,
                        isFilled: d,
                        onClick: function(e) {
                            e.preventDefault(), t.favoriteAction()
                        }
                    }) : void 0,
                    theme: s ? le : re,
                    showToolboxOnFocus: !0,
                    showToolboxOnHover: !d
                })
            }
        },
        792075: (e, t, n) => {
            "use strict";
            n.d(t, {
                showFavoriteLayouts: () => i
            });
            const i = (0, n(125226).isFeatureEnabled)("show_favorite_layouts")
        },
        14283: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                SERIES_ICONS: () => T
            });
            var i = n(149387),
                a = n(893316),
                o = n(173149),
                s = n(943031),
                r = n(283617),
                l = n(647323),
                d = n(756698),
                u = n(524678),
                c = n(652575),
                h = n(94670),
                v = n(187778),
                m = n(539956),
                p = n(14083),
                f = n(45504),
                g = n(352867),
                b = n(840663),
                S = n(831246),
                w = n(715726),
                y = n(724464),
                C = n(671705),
                _ = n(309450);
            const T = {
                3: h,
                16: v,
                0: m,
                1: p,
                8: f,
                9: g,
                2: b,
                14: S,
                15: w,
                10: y,
                12: C,
                13: _
            };
            T[4] = i, T[6] = a, T[7] = o, T[5] = s, T[19] = r, T[11] = l, T[17] = d, T[18] = u, T[20] = c
        },
        378435: (e, t, n) => {
            "use strict";
            n.d(t, {
                getStudyTemplateDescString: () => i
            });
            n(816433), n(128090);

            function i(e) {
                const t = new Map;
                return e.forEach((e => {
                    const [n, i] = t.get(e.id) || [e.description, 0];
                    t.set(e.id, [n, i + 1])
                })), Array.from(t.values()).map((([e, t]) => `${e}${t>1?` x ${t}`:""}`)).join(", ")
            }
        },
        203723: (e, t, n) => {
            "use strict";
            n.d(t, {
                financialPeriodToShortString: () => s,
                financialPeriodToString: () => o
            });
            var i = n(650151),
                a = n(444372);

            function o(e) {
                switch (e) {
                    case "FQ":
                        return a.t(null, void 0, n(934673));
                    case "FY":
                        return a.t(null, void 0, n(984847));
                    case "FH":
                        return a.t(null, void 0, n(228727));
                    case "TTM":
                        return a.t(null, void 0, n(284634))
                }(0, i.ensureNever)(e)
            }

            function s(e) {
                switch (e) {
                    case "FQ":
                        return a.t(null, void 0, n(505581));
                    case "FY":
                        return a.t(null, void 0, n(560729));
                    case "FH":
                        return a.t(null, void 0, n(422740));
                    case "TTM":
                        return a.t(null, void 0, n(284634))
                }(0, i.ensureNever)(e)
            }
        },
        716408: (e, t, n) => {
            "use strict";
            n.d(t, {
                debounceHideTooltip: () => r,
                showTooltip: () => u
            });
            var i = n(290484),
                a = n(673747),
                o = n(183358),
                s = n(444372);
            const r = (0, i.default)(l, 1500);

            function l() {
                document.removeEventListener("scroll", l), document.removeEventListener("touchstart", l), document.removeEventListener("mouseout", l), (0, a.hide)()
            }
            const d = 400;

            function u(e, t = {}) {
                const {
                    initialDelay: i = d,
                    leaveOnMouseOut: r,
                    withoutThumbsupIcon: u,
                    text: c = s.t(null, void 0, n(223339))
                } = t;
                (0, a.showOnElement)(e, {
                    below: !0,
                    tooltipDelay: i,
                    content: {
                        type: "html",
                        data: `${c}${u?"":` <span style="vertical-align: middle;">${o}</span>`}`
                    }
                }), document.addEventListener("scroll", l), document.addEventListener("touchstart", l), r || document.addEventListener("mouseout", l)
            }
        },
        400349: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                FavoriteFundamentals: () => l
            });
            var i = n(62802),
                a = n(226722),
                o = n(547465);
            const s = "fundamentals.favorites";
            let r = null;
            class l {
                constructor() {
                    this._favorites = [], this._favoritesChanged = new o.Delegate, a.TVXWindowEvents.on("FundFavoritesChanged", (e => {
                        const t = JSON.parse(e);
                        this._loadFromState(t || [])
                    })), i.onSync.subscribe(this, this._loadFavs), this._loadFavs()
                }
                isFav(e) {
                    return -1 !== this._findFavIndex(e)
                }
                toggleFavorite(e) {
                    this.isFav(e) ? this.removeFavorite(e) : this.addFavorite(e)
                }
                toggleFavoriteArray(e) {
                    const t = e.some((e => this.isFav(e)));
                    e.forEach((e => {
                        if (t) {
                            const t = this._findFavIndex(e); - 1 !== t && this._favorites.splice(t, 1)
                        } else this._favorites.push(e)
                    })), this._favoritesChanged.fire(), this._saveFavs()
                }
                addFavorite(e) {
                    this._favorites.push(e), this._favoritesChanged.fire(), this._saveFavs()
                }
                removeFavorite(e) {
                    const t = this._findFavIndex(e); - 1 !== t && (this._favorites.splice(t, 1), this._favoritesChanged.fire()), this._saveFavs()
                }
                favorites() {
                    return this._favorites
                }
                favoritesChanged() {
                    return this._favoritesChanged
                }
                static getInstance() {
                    return null === r && (r = new l), r
                }
                _loadFavs() {
                    const e = i.getJSON(s, []);
                    this._loadFromState(e)
                }
                _saveFavs() {
                    i.setJSON(s, this._favorites, {
                        forceFlush: !0
                    }), a.TVXWindowEvents.emit("FundFavoritesChanged", JSON.stringify(this._favorites))
                }
                _loadFromState(e) {
                    this._favorites = e, this._favoritesChanged.fire()
                }
                _findFavIndex(e) {
                    return this._favorites.indexOf(e)
                }
            }
        },
        640646: (e, t, n) => {
            "use strict";
            var i, a = n(779893),
                {
                    clone: o
                } = n(536794),
                s = (i = {}, {
                    suggest: function(e, t) {
                        var n = a.ajax({
                            url: t || "/pubscripts-suggest-json/",
                            type: "GET",
                            data: {
                                search: e
                            },
                            dataType: "json"
                        });
                        return n.done((function(e) {
                            if (e && e.results)
                                for (var t = 0; t < e.results.length; t++) i[e.results[t].scriptIdPart] || (i[e.results[t].scriptIdPart] = o(e.results[t]))
                        })), n
                    },
                    info: function(e, t = !1) {
                        for (var n = a.Deferred(), s = [], r = [], l = 0; l < e.length; l++) {
                            var d = e[l];
                            i[d] ? s.push(o(i[d])) : r.length < 3e3 && r.push(d)
                        }
                        if (!r.length) return n.resolve(s).promise();
                        var u = {
                            scriptIdPart: r.join(","),
                            show_hidden: t
                        };
                        return a.ajax({
                            url: "/pubscripts-get/",
                            type: "POST",
                            data: u,
                            dataType: "json"
                        }).done((function(e) {
                            for (var t in e = e || []) {
                                var a = e[t];
                                i[a.scriptIdPart] = o(a), s.push(a)
                            }
                            n.resolve(s)
                        })).fail((function() {
                            n.reject()
                        })), n
                    },
                    invalidateCache: function(e) {
                        e.forEach((function(e) {
                            delete i[e]
                        }))
                    },
                    cleanCache: function() {
                        i = []
                    }
                });
            e.exports = s
        },
        822817: (e, t, n) => {
            "use strict";
            var i;

            function a(e, t = {}) {
                const {
                    page: n,
                    query: a
                } = t;
                let o = "/u/",
                    s = !1,
                    r = null;
                if (function(e) {
                        return e.is_broker || 1 === e.account_type
                    }(e)) switch (o = "/broker/", n) {
                    case i.PublishedCharts:
                        r = "ideas/";
                        break;
                    case i.FollowingPeople:
                        r = "following/";
                        break;
                    case i.Followers:
                        r = "followers/";
                        break;
                    case i.Reviews:
                        r = "reviews/";
                        break;
                    case i.Settings:
                    case i.SettingsProfile:
                    case i.Notifications:
                    case i.Billing:
                        o = "/u/", s = !0
                } else s = !0;
                return "Guest" !== e.username && (o += `${e.username}/`), a && (o += `?${a}`), void 0 !== n && (s ? o += `#${n}` : null !== r && (o += `${r}`)), o
            }
            n.d(t, {
                    ProfilePages: () => i,
                    getUserProfilePath: () => a
                }),
                function(e) {
                    e.Settings = "settings", e.SettingsProfile = "settings-profile", e.Notifications = "notifications", e.Billing = "billing", e.PublishedCharts = "published-charts", e.FollowingPeople = "following-people", e.Followers = "followers", e.Reviews = "reviews", e.Security = "security"
                }(i || (i = {}))
        },
        529142: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.5 8a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM8 2a6 6 0 1 0 3.65 10.76l3.58 3.58 1.06-1.06-3.57-3.57A6 6 0 0 0 8 2Z"/></svg>'
        },
        527941: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        597268: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M8.5 6A2.5 2.5 0 0 0 6 8.5V11h1V8.5C7 7.67 7.67 7 8.5 7H11V6H8.5zM6 17v2.5A2.5 2.5 0 0 0 8.5 22H11v-1H8.5A1.5 1.5 0 0 1 7 19.5V17H6zM19.5 7H17V6h2.5A2.5 2.5 0 0 1 22 8.5V11h-1V8.5c0-.83-.67-1.5-1.5-1.5zM22 19.5V17h-1v2.5c0 .83-.67 1.5-1.5 1.5H17v1h2.5a2.5 2.5 0 0 0 2.5-2.5z"/></svg>'
        },
        236992: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M17 6v2.5a2.5 2.5 0 0 0 2.5 2.5H22v-1h-2.5A1.5 1.5 0 0 1 18 8.5V6h-1zm2.5 11a2.5 2.5 0 0 0-2.5 2.5V22h1v-2.5c0-.83.67-1.5 1.5-1.5H22v-1h-2.5zm-11 1H6v-1h2.5a2.5 2.5 0 0 1 2.5 2.5V22h-1v-2.5c0-.83-.67-1.5-1.5-1.5zM11 8.5V6h-1v2.5c0 .83-.67 1.5-1.5 1.5H6v1h2.5A2.5 2.5 0 0 0 11 8.5z"/></svg>'
        },
        187778: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M22 5h1v1h-1zm-1 2V6h1v1zm-1 1V7h1v1zm-1 1V8h1v1zm-1 1V9h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm-1 0h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1 0V7h1v1zM9 9V8h1v1zm-1 1V9h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm0 0v1H4v-1z"/><path d="M23.34 10.37 15.5 17.7l-5-5-5.15 4.67-.68-.74 5.86-5.32 5 5 7.14-6.67zM6 21H5v1h1zm1-1v1H6v-1zm1-1H7v1h1zm1-1v1H8v-1z"/><path d="M10 17H9v1h1zm1 0h-1v-1h1zm1 1h-1v-1h1zm1 1v-1h-1v1zm1 1h-1v-1h1zm1 1v-1h-1v1zm1 0v1h-1v-1zm1-1v1h-1v-1zm1-1v1h-1v-1zm1-1h-1v1h1zm1-1v1h-1v-1zm1-1h-1v1h1zm1-1v1h-1v-1zm1-1h-1v1h1zm0 0h1v-1h-1z"/></svg>'
        },
        13090: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M5 7.5C5 6.67 5.67 6 6.5 6h4.2l2 2h8.8c.83 0 1.5.67 1.5 1.5v10c0 .83-.67 1.5-1.5 1.5h-15A1.5 1.5 0 0 1 5 19.5v-12ZM6.5 7a.5.5 0 0 0-.5.5V11h16V9.5a.5.5 0 0 0-.5-.5h-9.2l-2-2H6.5ZM22 12H6v7.5c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V12Z"/></svg>'
        },
        6198: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M13.9 14.1V22h1.2v-7.9H23v-1.2h-7.9V5h-1.2v7.9H6v1.2h7.9Z"/></svg>'
        },
        160448: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 4v4h2a1 1 0 0 1 .83 1.55l-4 6A1 1 0 0 1 14 15v-4h-2a1 1 0 0 1-.83-1.55l4-6A1 1 0 0 1 17 4m-2 11 4-6h-3V4l-4 6h3z"/><path d="M5 13.5a7.5 7.5 0 0 1 6-7.35v1.02A6.5 6.5 0 1 0 18.98 13h1l.02.5a7.47 7.47 0 0 1-1.85 4.94L23 23.29l-.71.7-4.85-4.84A7.5 7.5 0 0 1 5 13.5"/></svg>'
        },
        221233: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M8 7h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM6 8c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8zm11-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm-2 1c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8zm-4 8H8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zm-3-1a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H8zm9 1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zm-2 1c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3z"/></svg>'
        },
        94670: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="m25.35 5.35-9.5 9.5-.35.36-.35-.36-4.65-4.64-8.15 8.14-.7-.7 8.5-8.5.35-.36.35.36 4.65 4.64 9.15-9.14.7.7ZM2 21h1v1H2v-1Zm2-1H3v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1V9h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1Zm1 0v1H4v-1h1Zm1 0H5v-1h1v1Zm1 0v1H6v-1h1Zm0-1H6v-1h1v1Zm1 0H7v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1H8v1H7v1h1v1Zm1 0v1H8v-1h1Zm0-1H8v-1h1v1Zm1 0H9v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1h1v1Zm1 0v1h-1v-1h1Zm0-1v-1h-1v1h1Zm0 0v1h1v1h1v-1h-1v-1h-1Zm6 2v-1h1v1h-1Zm2 0v1h-1v-1h1Zm0-1h-1v-1h1v1Zm1 0h-1v1h1v1h1v-1h1v1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v1h-1v1h-1v1h-1v1h1v1Zm1 0h-1v1h1v-1Zm0-1h1v1h-1v-1Zm0-1h1v-1h-1v1Zm0 0v1h-1v-1h1Zm-4 3v1h-1v-1h1Z"/></svg>'
        },
        539956: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19 6h-1v7h-3v1h3v8h1v-3h3v-1h-3V6ZM11 7h-1v13H7v1h3v2h1V10h3V9h-3V7Z"/></svg>'
        },
        724464: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="m10.49 7.55-.42.7-2.1 3.5.86.5 1.68-2.8 1.8 2.82.84-.54-2.23-3.5-.43-.68Zm12.32 4.72-.84-.54 2.61-4 .84.54-2.61 4Zm-5.3 6.3 1.2-1.84.84.54-1.63 2.5-.43.65-.41-.65-1.6-2.5.85-.54 1.17 1.85ZM4.96 16.75l.86.52-2.4 4-.86-.52 2.4-4ZM3 14v1h1v-1H3Zm2 0h1v1H5v-1Zm2 0v1h1v-1H7Zm2 0h1v1H9v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Z"/></svg>'
        },
        14083: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 11v6h3v-6h-3zm-.5-1h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z"/><path d="M18 7h1v3.5h-1zm0 10.5h1V21h-1z"/><path d="M9 8v12h3V8H9zm-.5-1h4a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 .5-.5z"/><path d="M10 4h1v3.5h-1zm0 16.5h1V24h-1z"/></svg>'
        },
        647323: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><g fill="none" stroke="currentColor"><path d="M10.5 9v12M7 18.5h3.5M14 9.5h-3.5M19.5 3v12M16 6.5h3.5M23 14.5h-3.5M18.5 19.5h2a1 1 0 1 0 0-2h-2V22v-2.5zM21.5 22L20 19.5"/></g></svg>'
        },
        53707: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><g fill="none"><path stroke="currentColor" d="M11 20.5H7.5a5 5 0 1 1 .42-9.98 7.5 7.5 0 0 1 14.57 2.1 4 4 0 0 1-1 7.877H18"/><path stroke="currentColor" d="M14.5 24V12.5M11 16l3.5-3.5L18 16"/></g></svg>'
        },
        309450: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12 7v14h5V7h-5Zm4 1h-3v12h3V8ZM19 15v6h5v-6h-5Zm4 1h-3v4h3v-4ZM5 12h5v9H5v-9Zm1 1h3v7H6v-7Z"/></svg>'
        },
        301393: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M13.5 6a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM4 14.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="currentColor" d="M9 14h4v-4h1v4h4v1h-4v4h-1v-4H9v-1z"/></svg>'
        },
        45504: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M9 8v12h3V8H9zm-1-.502C8 7.223 8.215 7 8.498 7h4.004c.275 0 .498.22.498.498v13.004a.493.493 0 0 1-.498.498H8.498A.496.496 0 0 1 8 20.502V7.498z"/><path d="M10 4h1v3.5h-1z"/><path d="M17 6v6h3V6h-3zm-1-.5c0-.276.215-.5.498-.5h4.004c.275 0 .498.23.498.5v7c0 .276-.215.5-.498.5h-4.004a.503.503 0 0 1-.498-.5v-7z"/><path d="M18 2h1v3.5h-1z"/></svg>'
        },
        671705: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M7.5 7H7v14h5V7H7.5zM8 20V8h3v12H8zm7.5-11H15v10h5V9h-4.5zm.5 9v-8h3v8h-3z"/></svg>'
        },
        352867: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 11v6h3v-6h-3zm-.5-1h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z"/><path d="M18 7h1v3.5h-1zm0 10.5h1V21h-1z"/><path d="M9 8v11h3V8H9zm-.5-1h4a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5z"/><path d="M10 4h1v5h-1zm0 14h1v5h-1zM8.5 9H10v1H8.5zM11 9h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11z"/></svg>'
        },
        563481: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M6 12l4.8-4.8a1 1 0 0 1 1.4 0l2.7 2.7a1 1 0 0 0 1.3.1L23 5"/><path fill="currentColor" fill-rule="evenodd" d="M19 12a1 1 0 0 0-1 1v4h-3v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v2H7a1 1 0 0 0-1 1v4h17V13a1 1 0 0 0-1-1h-3zm0 10h3v-9h-3v9zm-1 0v-4h-3v4h3zm-4-4.5V22h-3v-6h3v1.5zM10 22v-3H7v3h3z"/></svg>'
        },
        139681: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M20 17l-5 5M15 17l5 5M9 11.5h7M17.5 8a2.5 2.5 0 0 0-5 0v11a2.5 2.5 0 0 1-5 0"/></svg>'
        },
        943031: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M11 5h3v12h5V8h3v13h1V7h-5v9h-3V4h-5v18H7v-5H6v6h5z"/></svg>'
        },
        652100: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        232217: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        989959: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        994598: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5H4v-7H2Zm3 7h3v-7H5v7Zm4 0h3v-7H9v7Zm4 0h3v-7h-3v7Zm4 0h.5c.83 0 1.5-.67 1.5-1.5V10h-2v7Zm2-8V3.5c0-.83-.67-1.5-1.5-1.5H17v7h2Zm-3-7h-3v7h3V2Zm-4 0H9v7h3V2ZM8 2H5v7h3V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        535956: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H7v3H2v1h5v3H2v1h5v3H2v1h5v3H3.5A1.5 1.5 0 0 1 2 15.5v-12ZM8 14v3h5v-3H8Zm6 0v3h3.5c.83 0 1.5-.67 1.5-1.5V14h-5Zm5-1h-5v-3h5v3Zm-6 0H8v-3h5v3ZM8 9h5V6H8v3Zm6 0h5V6h-5v3Zm-1-4H8V2h5v3Zm1 13H3.5A2.5 2.5 0 0 1 1 15.5v-12A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5H14Zm0-13V2h3.5c.83 0 1.5.67 1.5 1.5V5h-5Z"/></svg>'
        },
        686963: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5H4v-7H2Zm3 7h2v-7H5v7Zm3 0h2v-7H8v7Zm3 0h2v-7h-2v7Zm3 0h2v-7h-2v7Zm3 0h.5c.83 0 1.5-.67 1.5-1.5V10h-2v7Zm2-8V3.5c0-.83-.67-1.5-1.5-1.5H17v7h2Zm-3-7h-2v7h2V2Zm-3 0h-2v7h2V2Zm-3 0H8v7h2V2ZM7 2H5v7h2V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        359473: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M3.5 2C2.67 2 2 2.67 2 3.5v12c0 .83.67 1.5 1.5 1.5H5v-3H2v-1h3v-3H2V9h3V6H2V5h3V2H3.5ZM6 14v3h4v-3H6Zm4-1H6v-3h4v3Zm1 1v3h4v-3h-4Zm4-1h-4v-3h4v3Zm1 1v3h1.5c.83 0 1.5-.67 1.5-1.5V14h-3Zm3-1h-3v-3h3v3Zm-8-4h4V6h-4v3Zm5-3v3h3V6h-3ZM6 9h4V6H6v3Zm0-4h4V2H6v3Zm10 13H3.5A2.5 2.5 0 0 1 1 15.5v-12A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5H16Zm0-13V2h1.5c.83 0 1.5.67 1.5 1.5V5h-3Zm-1-3h-4v3h4V2Z"/></svg>'
        },
        112466: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V9H1Zm17-1V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        451754: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M2.5 1C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5H5V1zM10 16H6V1h4v15m1 0h5.5c.83 0 1.5-.67 1.5-1.5V9h-7zm7-8V2.5c0-.83-.67-1.5-1.5-1.5H11v7zM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5z"/></svg>'
        },
        937980: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M16.5 1H14v15h2.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5M9 1h4v15H9V1M8 1H2.5C1.67 1 1 1.67 1 2.5V8h7zM1 9v5.5c0 .83.67 1.5 1.5 1.5H8V9zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        938926: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v3h17V9H1Zm17-1V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8Zm0 5H1v1.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        357694: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M10 1H6v15h4V1m1 0v4h7V2.5c0-.83-.67-1.5-1.5-1.5zm7 5h-7v5h7zm0 6h-7v4h5.5c.83 0 1.5-.67 1.5-1.5zM2.5 1H5v15H2.5A1.5 1.5 0 0 1 1 14.5v-12C1 1.67 1.67 1 2.5 1m0-1A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        443283: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M16.5 1H14v15h2.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5M9 1h4v15H9V1M8 1H2.5C1.67 1 1 1.67 1 2.5V5h7zM1 6v5h7V6zm0 6v2.5c0 .83.67 1.5 1.5 1.5H8v-4zM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        259806: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7Zm5-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        328649: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 3.5A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12ZM11 2h6.5c.83 0 1.5.67 1.5 1.5V9h-8V2Zm-1 0H3.5C2.67 2 2 2.67 2 3.5V9h8V2Zm-8 8v5.5c0 .83.67 1.5 1.5 1.5H5v-7H2Zm4 7h4v-7H6v7Zm5 0h4v-7h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V10h-3v7Z"/></svg>'
        },
        272279: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H10v15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        135106: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V9H1Zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        576370: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        459702: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H7v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V10h-8v7h-1v-7H2Zm17-1V3.5c0-.83-.67-1.5-1.5-1.5H14v7h5Zm-6-7H8v7h5V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        758180: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H6v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM7 16h5V1H7v15Zm6-15v15h3.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        710757: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H10v15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        910997: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7Zm8-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        687037: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V5H1V2.5ZM1 6v5h17V6H1Zm17 6H1v2.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V12ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        782056: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(-1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        121331: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M15 1h1.5c.83 0 1.5.67 1.5 1.5v5h-3zm-1 0h-4v6.5h4zM9 1H5v6.5h4zM4 1H2.5C1.67 1 1 1.67 1 2.5v5h3zM1 8.5v6c0 .83.67 1.5 1.5 1.5H9V8.5H1m9 7.5h6.5c.83 0 1.5-.67 1.5-1.5v-6h-8zM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5z"/></svg>'
        },
        498567: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M14 1h-4v7h4zm1 8h-2v7h3.5c.83 0 1.5-.67 1.5-1.5V9zm-3 7V9H7v7zM5 9h1v7H2.5A1.5 1.5 0 0 1 1 14.5V9h4m13-1V2.5c0-.83-.67-1.5-1.5-1.5H15v7zM1 8h3V1H2.5C1.67 1 1 1.67 1 2.5zm4 0h4V1H5zM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        330273: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7Zm8-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        49011: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H4v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM5 16h4V1H5v15Zm5-15v15h4V1h-4Zm5 0v15h1.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        521176: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H11v4H2V3.5ZM2 7v5h9V7H2Zm0 6v2.5c0 .83.67 1.5 1.5 1.5H11v-4H2Zm10 4h5.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H12v15ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        663962: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V12h-8v4Zm8-5V6h-8v5h8Zm0-6V2.5c0-.83-.67-1.5-1.5-1.5H10v4h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        236421: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V4H1V2.5ZM1 5v3h17V5H1Zm17 4H1v3h17V9Zm0 4H1v1.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        415906: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M7 1H4v7h3zm1 0v7h3V1zm4 0v7h3V1zm0 8h-2v7h4V9zm3 0h3v5.5c0 .83-.67 1.5-1.5 1.5H15zm1-8v7h2V2.5c0-.83-.67-1.5-1.5-1.5zM8 9H5v7h4V9zM2.5 1H3v7H1V2.5C1 1.67 1.67 1 2.5 1M1 9h3v7H2.5A1.5 1.5 0 0 1 1 14.5zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        570309: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M19 3.5c0-.83-.67-1.5-1.5-1.5H17v15h.5c.83 0 1.5-.67 1.5-1.5v-12Zm-17 12c0 .83.67 1.5 1.5 1.5H4V2h-.5C2.67 2 2 2.67 2 3.5v12ZM1.01 3.24A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12l.01-.26ZM5 17h3V2H5v15Zm11 0h-3V2h3v15ZM12 2v15H9V2h3Z"/></svg>'
        },
        827546: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(-1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        978222: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        73257: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 3.5A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12ZM3.5 2h14c.83 0 1.5.67 1.5 1.5V4H2v-.5C2 2.67 2.67 2 3.5 2ZM2 5v2h17V5H2Zm17 3H2v3h17V8Zm0 4H2v2h17v-2Zm0 3H2v.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V15Z"/></svg>'
        },
        280088: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H6v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7Zm5-8V2.5c0-.83-.67-1.5-1.5-1.5H13v7h5Zm-6-7H7v7h5V1ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        44836: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v4H1V2.5ZM1 6v5h8V6H1Zm0 6v2.5c0 .83.67 1.5 1.5 1.5H9v-4H1Zm9 4h6.5c.83 0 1.5-.67 1.5-1.5V12h-8v4Zm8-5V6h-8v5h8Zm0-6V2.5c0-.83-.67-1.5-1.5-1.5H10v4h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        502992: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v15h-.5A1.5 1.5 0 0 1 2 15.5v-12ZM5 17h2V2H5v15ZM8 2v15h2V2H8Zm3 0v15h2V2h-2Zm3 0v15h2V2h-2Zm3 0v15h.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H17ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        114950: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H4v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7Zm3-8V2.5c0-.83-.67-1.5-1.5-1.5H15v7h3Zm-4-7h-4v7h4V1ZM9 1H5v7h4V1ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        605018: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v3H1V2.5ZM1 5v3h8V5H1Zm0 4v3h8V9H1Zm0 4v1.5c0 .83.67 1.5 1.5 1.5H9v-3H1Zm9 3h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        2043: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14ZM7 2H3.5C2.67 2 2 2.67 2 3.5V6h5V2Zm1 0v4h5V2H8Zm0 5h5v5H8V7Zm-1 5V7H2v5h5Zm-5 1h5v4H3.5A1.5 1.5 0 0 1 2 15.5V13Zm6 0h5v4H8v-4Zm6 0v4h3.5c.83 0 1.5-.67 1.5-1.5V13h-5Zm5-1V7h-5v5h5ZM14 2v4h5V3.5c0-.83-.67-1.5-1.5-1.5H14Z"/></svg>'
        },
        534557: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M19 10H2V9h17v1Z"/><path fill="currentColor" d="M4 17V2h1v15H4Z"/><path fill="currentColor" d="M7 17V2h1v15H7Z" opacity=".85"/><path fill="currentColor" d="M10 17V2h1v15h-1Z" opacity=".65"/><path fill="currentColor" d="M13 17V2h1v15h-1Z" opacity=".25"/><path fill="currentColor" d="M16 18V2h1v16h-1Z" opacity=".05"/></svg>'
        },
        652632: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M4 17V2h1v15H4Z"/><path fill="currentColor" d="M7 17V2h1v15H7Z" opacity=".85"/><path fill="currentColor" d="M10 17V2h1v15h-1Z" opacity=".65"/><path fill="currentColor" d="M13 17V2h1v15h-1Z" opacity=".25"/><path fill="currentColor" d="M16 17V2h1v15h-1Z" opacity=".05"/></svg>'
        },
        134273: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M1.5 4h18v1h-18V4Z"/><path fill="currentColor" d="M2 7h18v1H2V7Z" opacity=".65"/><path fill="currentColor" d="M1.5 10h18v1h-18v-1Z" opacity=".25"/><path fill="currentColor" d="M1.5 13h18v1h-18v-1Z" opacity=".05"/></svg>'
        },
        882196: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17" fill="currentColor"><path fill-rule="evenodd" d="M16.5 1h-14C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5m-14-1A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/><path d="M9 3h9v1H9z"/><path d="M9 17V1h1v16z"/><path d="M9 6h9v1H9z" opacity=".65"/><path d="M9 9h9v1H9z" opacity=".25"/><path d="M9 12h9v1H9z" opacity=".05"/></svg>'
        },
        841785: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" d="M2.5 1C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5h-14ZM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5v-12Z"/></svg>'
        },
        831246: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path fill-rule="evenodd" d="m18.43 15.91 6.96-8.6-.78-.62-6.96 8.6a2.49 2.49 0 0 0-2.63.2l-2.21-2.02A2.5 2.5 0 0 0 10.5 10a2.5 2.5 0 1 0 1.73 4.3l2.12 1.92a2.5 2.5 0 1 0 4.08-.31ZM10.5 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm7.5 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/><path d="M8.37 13.8c.17.3.4.54.68.74l-5.67 6.78-.76-.64 5.75-6.88Z"/></svg>'
        },
        840663: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="m25.39 7.31-8.83 10.92-6.02-5.47-7.16 8.56-.76-.64 7.82-9.36 6 5.45L24.61 6.7l.78.62Z"/></svg>'
        },
        173149: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 24h3V12h-3v12zm-1-13h5v14h-5V11zm-4-8v7h3V3h-3zm-1-1h5v9h-5V2zM8 19h3v-7H8v7zm-1-8h5v9H7v-9z"/></svg>'
        },
        282436: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" width="21" height="21"><g fill="none" stroke="currentColor"><path d="M18.5 11v5.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2H9"/><path stroke-linecap="square" d="M18 2l-8.5 8.5m4-9h5v5"/></g></svg>'
        },
        893316: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M14.5 16a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0-1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm0 7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0-1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm3.293-15.5l4.707 4.707.707-.707L18.5 4.793z"/><path d="M18.5 10.207L23.207 5.5l-.707-.707L17.793 9.5zm-.707 1.293l4.707 4.707.707-.707-4.707-4.707z"/><path d="M18.5 16.207l4.707-4.707-.707-.707-4.707 4.707zM5.793 17.5l4.707 4.707.707-.707L6.5 16.793z"/><path d="M6.5 22.207l4.707-4.707-.707-.707L5.793 21.5zM5.793 5.5l4.707 4.707.707-.707L6.5 4.793z"/><path d="M6.5 10.207L11.207 5.5l-.707-.707L5.793 9.5zM5.793 11.5l4.707 4.707.707-.707L6.5 10.793z"/><path d="M6.5 16.207l4.707-4.707-.707-.707L5.793 15.5z"/></svg>'
        },
        796052: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18.293 13l-2.647 2.646.707.708 3.854-3.854-3.854-3.854-.707.708L18.293 12H12.5A5.5 5.5 0 0 0 7 17.5V19h1v-1.5a4.5 4.5 0 0 1 4.5-4.5h5.793z"/></svg>'
        },
        149387: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 5v5h3V5h-3zm-1-1h5v7h-5V4zm-4 13h3v-5h-3v5zm-1-6h5v7h-5v-7zM8 24h3v-5H8v5zm-1-6h5v7H7v-7z"/></svg>'
        },
        715726: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M19 5h5v1h-4v13h-6v-7h-4v12H5v-1h4V11h6v7h4V5Z"/></svg>'
        },
        652575: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M6 5h6v4h4v4h7v5h-5v4H6V5Zm1 1h4v3H7V6Zm0 4v3h8v-3H7Zm15 4v3H7v-3h15Zm-5 7v-3H7v3h10Z"/></svg>'
        },
        524678: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M11 9h8v4h4v5h-4v4H6V5h5v4Zm-1-3H7v3h3V6Zm8 12v3h-3v-3h3Zm1-4v3h3v-3h-3Zm-1-1v-3h-3v3h3Zm-3 1h3v3h-3v-3Zm-1 0v3h-3v-3h3Zm0 4v3h-3v-3h3Zm0-5h-3v-3h3v3Zm-4 8v-3H7v3h3Zm0-4H7v-3h3v3Zm0-7v3H7v-3h3Z"/></svg>'
        },
        377665: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M8.707 13l2.647 2.646-.707.708L6.792 12.5l3.853-3.854.708.708L8.707 12H14.5a5.5 5.5 0 0 1 5.5 5.5V19h-1v-1.5a4.5 4.5 0 0 0-4.5-4.5H8.707z"/></svg>'
        },
        283617: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M18 4h1v3h3.5c.28 0 .5.22.5.5v13a.5.5 0 0 1-.5.5H19v3h-1v-3h-3.5a.5.5 0 0 1-.5-.5v-13c0-.28.22-.5.5-.5H18V4Zm-3 16h7V8h-7v12ZM10 7H9v3H7.5a.5.5 0 0 0-.5.5v8c0 .28.22.5.5.5H9v3h1v-3h1.5a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5H10V7Zm-1 4H8v7h3v-7H9Z"/></svg>'
        },
        756698: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M9 4H8v3H6.5a.5.5 0 0 0-.5.5v12a.5.5 0 0 0 .5.5H8v3h1v-3h1.5a.5.5 0 0 0 .5-.5v-12a.5.5 0 0 0-.5-.5H9V4ZM7 8v11h3V8H7Zm7-1h9v1h-9V7Zm9 4h-9v1h9v-1Zm-9 4h9v1h-9v-1Zm9 4h-9v1h9v-1Z"/></svg>'
        },
        183358: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"><g clip-path="url(#clip0)"><path fill="#FFDB5E" d="M13.651 7.972c0-.168-.04-.325-.107-.468-.447-1.442-2.54-1.337-5.516-1.407-.498-.012-.213-.6-.038-1.89.113-.838-.428-2.127-1.337-2.127-1.5 0-.057 1.183-1.383 4.108-.708 1.562-2.291.687-2.291 2.257v3.573c0 .61.06 1.198.919 1.295.833.093.646.687 1.847.687h6.015a1.112 1.112 0 0 0 1.11-1.111c0-.254-.088-.486-.232-.673.34-.19.573-.55.573-.966a1.1 1.1 0 0 0-.232-.672c.341-.19.576-.55.576-.967 0-.303-.123-.578-.32-.779a1.105 1.105 0 0 0 .416-.86z"/><path fill="#EE9547" d="M9.673 9.083h2.867c.39 0 .757-.209.956-.544a.292.292 0 0 0-.502-.298.53.53 0 0 1-.454.259H9.604a.528.528 0 0 1 0-1.056h1.962a.292.292 0 0 0 0-.583H9.603a1.112 1.112 0 0 0-1.11 1.111c0 .342.158.644.4.848a1.107 1.107 0 0 0-.332.791c0 .343.16.646.404.85a1.105 1.105 0 0 0 .14 1.693 1.102 1.102 0 0 0 .042 1.52c.208.208.49.325.785.326h1.828a1.117 1.117 0 0 0 .956-.544.292.292 0 0 0-.502-.298.531.531 0 0 1-.454.258H9.932a.528.528 0 0 1 0-1.055H12.1a1.117 1.117 0 0 0 .956-.544.292.292 0 1 0-.501-.298.526.526 0 0 1-.454.259H9.745a.529.529 0 0 1 0-1.056h2.697a1.116 1.116 0 0 0 .956-.544.292.292 0 0 0-.501-.298.525.525 0 0 1-.455.259h-2.77a.529.529 0 0 1 0-1.056z"/></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h12v12H0z" transform="translate(2 2)"/></clipPath></defs></svg>'
        },
        192867: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM8 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm1 2c.49 0 1 .59 1 1v3.01c0 .42-.51.99-1 .99s-1-.57-1-.99V9c0-.41.51-1 1-1Z"/></svg>'
        },
        398120: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M13.9 14.1V22h1.2v-7.9H23v-1.2h-7.9V5h-1.2v7.9H6v1.2h7.9z"/></svg>'
        },
        818438: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function() {
                var e = {
                        base: "https://twemoji.maxcdn.com/v/13.0.1/",
                        ext: ".png",
                        size: "72x72",
                        className: "emoji",
                        convert: {
                            fromCodePoint: function(e) {
                                var t = "string" == typeof e ? parseInt(e, 16) : e;
                                if (t < 65536) return r(t);
                                return r(55296 + ((t -= 65536) >> 10), 56320 + (1023 & t))
                            },
                            toCodePoint: b
                        },
                        onerror: function() {
                            this.parentNode && this.parentNode.replaceChild(l(this.alt, !1), this)
                        },
                        parse: function(t, n) {
                            n && "function" != typeof n || (n = {
                                callback: n
                            });
                            return ("string" == typeof t ? m : v)(t, {
                                callback: n.callback || u,
                                attributes: "function" == typeof n.attributes ? n.attributes : f,
                                base: "string" == typeof n.base ? n.base : e.base,
                                ext: n.ext || e.ext,
                                size: n.folder || (i = n.size || e.size, "number" == typeof i ? i + "x" + i : i),
                                className: n.className || e.className,
                                onerror: n.onerror || e.onerror
                            });
                            var i
                        },
                        replace: g,
                        test: function(e) {
                            n.lastIndex = 0;
                            var t = n.test(e);
                            return n.lastIndex = 0, t
                        }
                    },
                    t = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        "'": "&#39;",
                        '"': "&quot;"
                    },
                    n = /(?:\ud83d\udc68\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc68\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc68\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\u200d\ud83e\udd1d\u200d\ud83e\uddd1|\ud83d\udc6b\ud83c[\udffb-\udfff]|\ud83d\udc6c\ud83c[\udffb-\udfff]|\ud83d\udc6d\ud83c[\udffb-\udfff]|\ud83d[\udc6b-\udc6d])|(?:\ud83d[\udc68\udc69]|\ud83e\uddd1)(?:\ud83c[\udffb-\udfff])?\u200d(?:\u2695\ufe0f|\u2696\ufe0f|\u2708\ufe0f|\ud83c[\udf3e\udf73\udf7c\udf84\udf93\udfa4\udfa8\udfeb\udfed]|\ud83d[\udcbb\udcbc\udd27\udd2c\ude80\ude92]|\ud83e[\uddaf-\uddb3\uddbc\uddbd])|(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75]|\u26f9)((?:\ud83c[\udffb-\udfff]|\ufe0f)\u200d[\u2640\u2642]\ufe0f)|(?:\ud83c[\udfc3\udfc4\udfca]|\ud83d[\udc6e\udc70\udc71\udc73\udc77\udc81\udc82\udc86\udc87\ude45-\ude47\ude4b\ude4d\ude4e\udea3\udeb4-\udeb6]|\ud83e[\udd26\udd35\udd37-\udd39\udd3d\udd3e\uddb8\uddb9\uddcd-\uddcf\uddd6-\udddd])(?:\ud83c[\udffb-\udfff])?\u200d[\u2640\u2642]\ufe0f|(?:\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f|\ud83c\udff3\ufe0f\u200d\ud83c\udf08|\ud83c\udff4\u200d\u2620\ufe0f|\ud83d\udc15\u200d\ud83e\uddba|\ud83d\udc3b\u200d\u2744\ufe0f|\ud83d\udc41\u200d\ud83d\udde8|\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc6f\u200d\u2640\ufe0f|\ud83d\udc6f\u200d\u2642\ufe0f|\ud83e\udd3c\u200d\u2640\ufe0f|\ud83e\udd3c\u200d\u2642\ufe0f|\ud83e\uddde\u200d\u2640\ufe0f|\ud83e\uddde\u200d\u2642\ufe0f|\ud83e\udddf\u200d\u2640\ufe0f|\ud83e\udddf\u200d\u2642\ufe0f|\ud83d\udc08\u200d\u2b1b)|[#*0-9]\ufe0f?\u20e3|(?:[©®\u2122\u265f]\ufe0f)|(?:\ud83c[\udc04\udd70\udd71\udd7e\udd7f\ude02\ude1a\ude2f\ude37\udf21\udf24-\udf2c\udf36\udf7d\udf96\udf97\udf99-\udf9b\udf9e\udf9f\udfcd\udfce\udfd4-\udfdf\udff3\udff5\udff7]|\ud83d[\udc3f\udc41\udcfd\udd49\udd4a\udd6f\udd70\udd73\udd76-\udd79\udd87\udd8a-\udd8d\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa\udecb\udecd-\udecf\udee0-\udee5\udee9\udef0\udef3]|[\u203c\u2049\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23ed-\u23ef\u23f1\u23f2\u23f8-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267b\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f8\u26fa\u26fd\u2702\u2708\u2709\u270f\u2712\u2714\u2716\u271d\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u2764\u27a1\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u303d\u3297\u3299])(?:\ufe0f|(?!\ufe0e))|(?:(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75\udd90]|[\u261d\u26f7\u26f9\u270c\u270d])(?:\ufe0f|(?!\ufe0e))|(?:\ud83c[\udf85\udfc2-\udfc4\udfc7\udfca]|\ud83d[\udc42\udc43\udc46-\udc50\udc66-\udc69\udc6e\udc70-\udc78\udc7c\udc81-\udc83\udc85-\udc87\udcaa\udd7a\udd95\udd96\ude45-\ude47\ude4b-\ude4f\udea3\udeb4-\udeb6\udec0\udecc]|\ud83e[\udd0c\udd0f\udd18-\udd1c\udd1e\udd1f\udd26\udd30-\udd39\udd3d\udd3e\udd77\uddb5\uddb6\uddb8\uddb9\uddbb\uddcd-\uddcf\uddd1-\udddd]|[\u270a\u270b]))(?:\ud83c[\udffb-\udfff])?|(?:\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc77\udb40\udc6c\udb40\udc73\udb40\udc7f|\ud83c\udde6\ud83c[\udde8-\uddec\uddee\uddf1\uddf2\uddf4\uddf6-\uddfa\uddfc\uddfd\uddff]|\ud83c\udde7\ud83c[\udde6\udde7\udde9-\uddef\uddf1-\uddf4\uddf6-\uddf9\uddfb\uddfc\uddfe\uddff]|\ud83c\udde8\ud83c[\udde6\udde8\udde9\uddeb-\uddee\uddf0-\uddf5\uddf7\uddfa-\uddff]|\ud83c\udde9\ud83c[\uddea\uddec\uddef\uddf0\uddf2\uddf4\uddff]|\ud83c\uddea\ud83c[\udde6\udde8\uddea\uddec\udded\uddf7-\uddfa]|\ud83c\uddeb\ud83c[\uddee-\uddf0\uddf2\uddf4\uddf7]|\ud83c\uddec\ud83c[\udde6\udde7\udde9-\uddee\uddf1-\uddf3\uddf5-\uddfa\uddfc\uddfe]|\ud83c\udded\ud83c[\uddf0\uddf2\uddf3\uddf7\uddf9\uddfa]|\ud83c\uddee\ud83c[\udde8-\uddea\uddf1-\uddf4\uddf6-\uddf9]|\ud83c\uddef\ud83c[\uddea\uddf2\uddf4\uddf5]|\ud83c\uddf0\ud83c[\uddea\uddec-\uddee\uddf2\uddf3\uddf5\uddf7\uddfc\uddfe\uddff]|\ud83c\uddf1\ud83c[\udde6-\udde8\uddee\uddf0\uddf7-\uddfb\uddfe]|\ud83c\uddf2\ud83c[\udde6\udde8-\udded\uddf0-\uddff]|\ud83c\uddf3\ud83c[\udde6\udde8\uddea-\uddec\uddee\uddf1\uddf4\uddf5\uddf7\uddfa\uddff]|\ud83c\uddf4\ud83c\uddf2|\ud83c\uddf5\ud83c[\udde6\uddea-\udded\uddf0-\uddf3\uddf7-\uddf9\uddfc\uddfe]|\ud83c\uddf6\ud83c\udde6|\ud83c\uddf7\ud83c[\uddea\uddf4\uddf8\uddfa\uddfc]|\ud83c\uddf8\ud83c[\udde6-\uddea\uddec-\uddf4\uddf7-\uddf9\uddfb\uddfd-\uddff]|\ud83c\uddf9\ud83c[\udde6\udde8\udde9\uddeb-\udded\uddef-\uddf4\uddf7\uddf9\uddfb\uddfc\uddff]|\ud83c\uddfa\ud83c[\udde6\uddec\uddf2\uddf3\uddf8\uddfe\uddff]|\ud83c\uddfb\ud83c[\udde6\udde8\uddea\uddec\uddee\uddf3\uddfa]|\ud83c\uddfc\ud83c[\uddeb\uddf8]|\ud83c\uddfd\ud83c\uddf0|\ud83c\uddfe\ud83c[\uddea\uddf9]|\ud83c\uddff\ud83c[\udde6\uddf2\uddfc]|\ud83c[\udccf\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude32-\ude36\ude38-\ude3a\ude50\ude51\udf00-\udf20\udf2d-\udf35\udf37-\udf7c\udf7e-\udf84\udf86-\udf93\udfa0-\udfc1\udfc5\udfc6\udfc8\udfc9\udfcf-\udfd3\udfe0-\udff0\udff4\udff8-\udfff]|\ud83d[\udc00-\udc3e\udc40\udc44\udc45\udc51-\udc65\udc6a\udc6f\udc79-\udc7b\udc7d-\udc80\udc84\udc88-\udca9\udcab-\udcfc\udcff-\udd3d\udd4b-\udd4e\udd50-\udd67\udda4\uddfb-\ude44\ude48-\ude4a\ude80-\udea2\udea4-\udeb3\udeb7-\udebf\udec1-\udec5\uded0-\uded2\uded5-\uded7\udeeb\udeec\udef4-\udefc\udfe0-\udfeb]|\ud83e[\udd0d\udd0e\udd10-\udd17\udd1d\udd20-\udd25\udd27-\udd2f\udd3a\udd3c\udd3f-\udd45\udd47-\udd76\udd78\udd7a-\uddb4\uddb7\uddba\uddbc-\uddcb\uddd0\uddde-\uddff\ude70-\ude74\ude78-\ude7a\ude80-\ude86\ude90-\udea8\udeb0-\udeb6\udec0-\udec2\uded0-\uded6]|[\u23e9-\u23ec\u23f0\u23f3\u267e\u26ce\u2705\u2728\u274c\u274e\u2753-\u2755\u2795-\u2797\u27b0\u27bf\ue50a])|\ufe0f/g,
                    i = /\uFE0F/g,
                    a = String.fromCharCode(8205),
                    o = /[&<>'"]/g,
                    s = /^(?:iframe|noframes|noscript|script|select|style|textarea)$/,
                    r = String.fromCharCode;
                return e;

                function l(e, t) {
                    return document.createTextNode(t ? e.replace(i, "") : e)
                }

                function d(e) {
                    return e.replace(o, p)
                }

                function u(e, t) {
                    return "".concat(t.base, t.size, "/", e, t.ext)
                }

                function c(e, t) {
                    for (var n, i, a = e.childNodes, o = a.length; o--;) 3 === (i = (n = a[o]).nodeType) ? t.push(n) : 1 !== i || "ownerSVGElement" in n || s.test(n.nodeName.toLowerCase()) || c(n, t);
                    return t
                }

                function h(e) {
                    return b(e.indexOf(a) < 0 ? e.replace(i, "") : e)
                }

                function v(e, t) {
                    for (var i, a, o, s, r, d, u, v, m, p, f, g, b, S = c(e, []), w = S.length; w--;) {
                        for (o = !1, s = document.createDocumentFragment(), d = (r = S[w]).nodeValue, v = 0; u = n.exec(d);) {
                            if ((m = u.index) !== v && s.appendChild(l(d.slice(v, m), !0)), g = h(f = u[0]), v = m + f.length, b = t.callback(g, t), g && b) {
                                for (a in (p = new Image).onerror = t.onerror, p.setAttribute("draggable", "false"), i = t.attributes(f, g)) i.hasOwnProperty(a) && 0 !== a.indexOf("on") && !p.hasAttribute(a) && p.setAttribute(a, i[a]);
                                p.className = t.className, p.alt = f, p.src = b, o = !0, s.appendChild(p)
                            }
                            p || s.appendChild(l(f, !1)), p = null
                        }
                        o && (v < d.length && s.appendChild(l(d.slice(v), !0)), r.parentNode.replaceChild(s, r))
                    }
                    return e
                }

                function m(e, t) {
                    return g(e, (function(e) {
                        var n, i, a = e,
                            o = h(e),
                            s = t.callback(o, t);
                        if (o && s) {
                            for (i in a = "<img ".concat('class="', t.className, '" ', 'draggable="false" ', 'alt="', e, '"', ' src="', s, '"'), n = t.attributes(e, o)) n.hasOwnProperty(i) && 0 !== i.indexOf("on") && -1 === a.indexOf(" " + i + "=") && (a = a.concat(" ", i, '="', d(n[i]), '"'));
                            a = a.concat("/>")
                        }
                        return a
                    }))
                }

                function p(e) {
                    return t[e]
                }

                function f() {
                    return null
                }

                function g(e, t) {
                    return String(e).replace(n, t)
                }

                function b(e, t) {
                    for (var n = [], i = 0, a = 0, o = 0; o < e.length;) i = e.charCodeAt(o++), a ? (n.push((65536 + (a - 55296 << 10) + (i - 56320)).toString(16)), a = 0) : 55296 <= i && i <= 56319 ? a = i : n.push(i.toString(16));
                    return n.join(t || "-")
                }
            }()
        },
        925931: (e, t, n) => {
            "use strict";
            n.d(t, {
                nanoid: () => i
            });
            let i = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce(((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_"), "")
        },
        676006: e => {
            "use strict";
            e.exports = JSON.parse('{"ACCD@tv-basicstudies":43000501770,"AROON@tv-basicstudies":43000501801,"ATR@tv-basicstudies":43000501823,"AwesomeOscillator@tv-basicstudies":43000501826,"BB@tv-basicstudies":43000501840,"BollingerBandsR@tv-basicstudies":43000501971,"BollingerBandsWidth@tv-basicstudies":43000501972,"CMF@tv-basicstudies":43000501974,"ChaikinOscillator@tv-basicstudies":43000501979,"ChoppinessIndex@tv-basicstudies":43000501980,"WilliamR@tv-basicstudies":43000501985,"CCI@tv-basicstudies":43000502001,"CRSI@tv-basicstudies":43000502017,"STD;VWAP":43000502018,"STD;Correlation_Coeff":43000502022,"DetrendedPriceOscillator@tv-basicstudies":43000502246,"DM@tv-basicstudies":43000502250,"DONCH@tv-basicstudies":43000502253,"EaseOfMovement@tv-basicstudies":43000502256,"EFI@tv-basicstudies":43000502259,"ENV@tv-basicstudies":43000502260,"KLTNR@tv-basicstudies":43000502266,"UltimateOsc@tv-basicstudies":43000502328,"KST@tv-basicstudies":43000502329,"Trix@tv-basicstudies":43000502331,"Stochastic@tv-basicstudies":43000502332,"StochasticRSI@tv-basicstudies":43000502333,"RSI@tv-basicstudies":43000502338,"ROC@tv-basicstudies":43000502343,"STD;MACD":43000502344,"STD;Price_Volume_Trend":43000502345,"PriceOsc@tv-basicstudies":43000502346,"MF@tv-basicstudies":43000502348,"MASimple@tv-basicstudies":43000502589,"STD;Multi-Time%Period%Charts":43000502591,"OBV@tv-basicstudies":43000502593,"PSAR@tv-basicstudies":43000502597,"PivotPointsStandard@tv-basicstudies":43000521824,"STD;Pivot%1Points%1Standard":43000521824,"VbPFixed@tv-volumebyprice":43000480324,"VbPVisible@tv-volumebyprice":43000703076,"VbPSessions@tv-volumebyprice":43000703072,"VbPSessionsRoughDetailed@tv-volumebyprice":43000557450,"VbPPeriodic@tv-volumebyprice":43000703071,"STD;Accumulation_Distribution":43000501770,"STD;Aroon":43000501801,"STD;Average_True_Range":43000501823,"STD;Awesome_Oscillator":43000501826,"STD;Bollinger_Bands":43000501840,"STD;Bollinger_Bands_B":43000501971,"STD;Bollinger_Bands_Width":43000501972,"STD;Chaikin_Money_Flow":43000501974,"STD;Chaikin_Oscillator":43000501979,"STD;Choppiness_Index":43000501980,"STD;Willams_R":43000501985,"STD;CCI":43000502001,"STD;Connors_RSI":43000502017,"STD;DPO":43000502246,"STD;DMI":43000502250,"STD;Donchian_Channels":43000502253,"STD;EOM":43000502256,"STD;EFI":43000502259,"STD;ENV":43000502260,"STD;Keltner_Channels":43000502266,"STD;Ultimate_Oscillator":43000502328,"STD;TRIX":43000502331,"STD;Stochastic":43000502332,"STD;Stochastic_RSI":43000502333,"STD;RSI":43000502338,"STD;ROC":43000502343,"STD;Price_Oscillator":43000502346,"STD;Money_Flow":43000502348,"STD;SMA":43000696841,"STD;On_Balance_Volume":43000502593,"STD;PSAR":43000502597,"STD;Candlestick%1Pattern%1Bearish%1Abandoned%1Baby":43000583765,"STD;Candlestick%1Pattern%1Bullish%1Abandoned%1Baby":43000583766,"STD;Candlestick%1Pattern%1Doji":43000583767,"STD;Candlestick%1Pattern%1Bullish%1Dragonfly%1Doji":43000583768,"STD;Candlestick%1Pattern%1Bearish%1Engulfing":43000583769,"STD;Candlestick%1Pattern%1Bullish%1Engulfing":43000583771,"STD;Candlestick%1Pattern%1Bearish%1Evening%1Star":43000583772,"STD;Candlestick%1Pattern%1Bearish%1Gravestone%1Doji":43000583773,"STD;Candlestick%1Pattern%1Bullish%1Hammer":43000583775,"STD;Candlestick%1Pattern%1Bearish%1Hanging%1Man":43000583776,"STD;Candlestick%1Pattern%1Bearish%1Harami":43000583777,"STD;Candlestick%1Pattern%1Bullish%1Harami":43000583778,"STD;Candlestick%1Pattern%1Bullish%1Inverted%1Hammer":43000583780,"STD;Candlestick%1Pattern%1Bearish%1Kicking":43000583781,"STD;Candlestick%1Pattern%1Bullish%1Kicking":43000583782,"STD;Candlestick%1Pattern%1Bullish%1Long%1Lower%1Shadow":43000583783,"STD;Candlestick%1Pattern%1Bearish%1Long%1Upper%1Shadow":43000583784,"STD;Candlestick%1Pattern%1Bearish%1Marubozu%1Black":43000583785,"STD;Candlestick%1Pattern%1Bullish%1Marubozu%1White":43000583786,"STD;Candlestick%1Pattern%1Bullish%1Morning%1Star":43000583787,"STD;Candlestick%1Pattern%1Bearish%1Shooting%1Star":43000583789,"STD;Candlestick%1Pattern%1Spinning%1Top%1Black":43000583791,"STD;Candlestick%1Pattern%1Spinning%1Top%1White":43000583790,"STD;Candlestick%1Pattern%1Bearish%1Three%1Black%1Crows":43000583792,"STD;Candlestick%1Pattern%1Bullish%1Three%1White%1Soldiers":43000583793,"STD;Candlestick%1Pattern%1Bearish%1Tri-Star":43000583794,"STD;Candlestick%1Pattern%1Bullish%1Tri-Star":43000583796,"STD;Auto%1Fib%1Retracement%1":43000585089,"STD;Advance%1Decline%1Line":43000589092,"STD;Advance%1Decline%1Ratio":43000589093,"STD;Average%1Directional%1Index":43000589099,"STD;Balance%1of%1Power":43000589100,"STD;Bollinger%1Bands%1Strategy":43000589104,"STD;Chande%1Kroll%1Stop":43000589105,"STD;Chande_Momentum_Oscillator":43000589109,"STD;Chop%1Zone":43000589111,"STD;Coppock%1Curve":43000589114,"STD;Cumulative%1Volume%1Index":43000589126,"STD;Divergence%1Indicator":43000589127,"STD;DividendYield":43000589129,"STD;DEMA":43000589132,"STD;Fisher_Transform":43000589141,"STD;Historical_Volatility":43000589145,"STD;Hull%1MA":43000589149,"STD;Ichimoku%1Cloud":43000589152,"STD;Klinger%1Oscillator":43000589157,"STD;Mass%1Index":43000589169,"STD;McGinley%1Dynamic":43000589175,"STD;Momentum":43000589187,"STD;EMA":43000592270,"STD;Net%1Volume":43000589192,"PivotPointsHighLow@tv-basicstudies":43000589195,"STD;Pivot%1Points%1High%1Low":43000589195,"STD;Relative_Vigor_Index":43000591593,"STD;Rob%1Booker%1ADX%1Breakout%1Strategy":43000591333,"BookerKnoxvilleDivergence@tv-basicstudies":43000591336,"STD;Smoothed%1Moving%1Average":43000591343,"STD;Stochastic%1Slow%1Strategy":43000592285,"STD;TEMA":43000591346,"STD;True%1Strength%1Indicator":43000592290,"Volume@tv-basicstudies":43000591617,"STD;Volume%1Oscillator":43000591350,"STD;Vortex%1Indicator":43000591352,"STD;VWMA":43000592293,"STD;Williams_Alligator":43000592305,"STD;Whilliams_Fractals":43000591663,"ZigZag@tv-basicstudies":43000591664,"STD;Zig_Zag":43000591664,"STD;InSide%1Bar%1Strategy":43000591665,"STD;Candlestick%1Pattern%1Bearish%1Dark%1Cloud%1Cover":43000592563,"STD;Candlestick%1Pattern%1Bearish%1Doji%1Star":43000592727,"STD;Candlestick%1Pattern%1Bullish%1Doji%1Star":43000592726,"STD;Candlestick%1Pattern%1Bearish%1Downside%1Tasuki%1Gap":43000592723,"STD;Candlestick%1Pattern%1Bearish%1Evening%1Doji%1Star":43000592705,"STD;Candlestick%1Pattern%1Bearish%1Falling%1Three%1Methods":43000592712,"STD;Candlestick%1Pattern%1Bearish%1Falling%1Window":43000592713,"STD;Candlestick%1Pattern%1Bearish%1Harami%1Cross":43000592707,"STD;Candlestick%1Pattern%1Bullish%1Harami%1Cross":43000592708,"STD;Candlestick%1Pattern%1Bullish%1Morning%1Doji%1Star":43000592704,"STD;Candlestick%1Pattern%1Bearish%1On%1Neck":43000592722,"STD;Candlestick%1Pattern%1Bullish%1Piercing":43000592558,"STD;Candlestick%1Pattern%1Bullish%1Rising%1Three%1Methods":43000592711,"STD;Candlestick%1Pattern%1Bullish%1Rising%1Window":43000592721,"STD;Candlestick%1Pattern%1Bullish%1Tweezer%1Bottom":43000592709,"STD;Candlestick%1Pattern%1Bearish%1Tweezer%1Top":43000592710,"STD;Candlestick%1Pattern%1Bullish%1Upside%1Tasuki%1Gap":43000592725,"STD;Auto%1Fib%1Extension%1":43000612397,"STD;Technical%1Ratings":43000614331,"STD;Technical%1Ratings%1Strategy":43000628415,"STD;Arnaud%1Legoux%1Moving%1Average":43000594683,"STD;Bars%1Up%1Dn%1Strategy":43000599823,"STD;Bollinger%1Band%1Directed%1Strategy":43000599826,"STD;Channel%1BreakOut%1Strategy":43000599828,"STD;Consecutive%1Ups%1Downs%1Strategy":43000599836,"STD;Greedy%1Strategy":43000599876,"STD;Know_Sure_Thing":43000502329,"STD;Least%1Squares%1Moving%1Average":43000599877,"STD;MA%1Cross":43000599879,"STD;Momentum%1Strategy":43000599883,"STD;Moon%1Phases":43000599884,"STD;WMA":43000594680,"STD;MovingAvg%1Cross%1Strategy":43000599885,"STD;MovingAvg%1Cross2%1Strategy":43000599886,"STD;OutSide%1Bar%1Strategy":43000599887,"STD;Pivot%1Extension%1Strategy":43000599888,"STD;Pivot%1Reversal%1Strategy":43000594526,"STD;Price%1Channel%1Strategy":43000601862,"STD;Relative_Volatility_Index":43000594684,"BookerIntradayPivots@tv-basicstudies":43000594546,"BookerMissedPivots@tv-basicstudies":43000594678,"BookerReversal@tv-basicstudies":43000599840,"STD;Rob%1Booker%1Ghost%1Pivots%1v2":43000594679,"STD;Supertrend":43000634738,"STD;Volatility_Stop":43000594676,"STD;Volty%1Expan%1Close%1Strategy":43000599890,"STD;Woodies%1CCI":43000594673,"STD;Median":43000644897,"STD;MA%Ribbon":43000644913,"STD;Advance_Decline_Ratio_Bars":43000644914,"STD;Keltner%1Channel%1Strategy":43000644929,"STD;Linear_Regression":43000644936,"STD;MACD%1Strategy":43000644943,"STD;Parabolic%1SAR%1Strategy":43000645065,"STD;RSI%1Strategy":43000645066,"STD;Supertrend%Strategy":43000645068,"VWAPAA@tv-basicstudies":43000652199,"STD;Auto%1Pitchfork":43000657911,"STD;UP_DOWN_Volume":43000672561,"STD;24h%Volume":43000668584,"STD;Gaps":43000675999,"STD;Visible%1Average%1Price":43000678766,"VbPAutoAnchored@tv-volumebyprice":43000703077,"STD;Time%1Weighted%1Average%1Price":43000692939,"DoubleTopCP@tv-chart_patterns":43000653211,"DoubleBottomCP@tv-chart_patterns":43000690659,"TripleTopCP@tv-chart_patterns":43000653218,"TripleBottomCP@tv-chart_patterns":43000690660,"HeadAndShouldersCP@tv-chart_patterns":43000653213,"HeadAndShouldersInverseCP@tv-chart_patterns":43000690666,"CupAndHandleCP@tv-chart_patterns":43000732556,"CupAndHandleInverseCP@tv-chart_patterns":43000732559,"BearishFlagCP@tv-chart_patterns":43000697936,"PennantBearishCP@tv-chart_patterns":43000697937,"BullishFlagCP@tv-chart_patterns":43000653209,"PennantBullishCP@tv-chart_patterns":43000653215,"ElliottWaveCP@tv-chart_patterns":43000653212,"WedgeFallingCP@tv-chart_patterns":43000697938,"RectangleCP@tv-chart_patterns":43000653216,"WedgeRisingCP@tv-chart_patterns":43000653219,"TriangleCP@tv-chart_patterns":43000653217,"AllInOneCP@tv-chart_patterns":43000706927,"AutoTrendlinesCP@tv-chart_patterns":43000741165,"STD;Average%Day%Range":43000695003,"STD;SMI_Ergodic_Indicator_Oscillator":43000594669,"STD;SMI_Ergodic_Oscillator":43000594671,"STD;SMI":43000707882,"STD;Relative%1Volume%1at%1Time":43000705489,"TPOPeriodic@tv-volumebyprice":43000713306,"TPOSessions@tv-volumebyprice":43000719900,"STD;Bull%Bear%Power":43000717955,"STD;Bollinger%1Bars":43000742575,"STD;Seasonality":43000723025,"STD;Volume%1Delta":43000725057,"STD;Cumulative%1Volume%1Delta":43000725058,"STD;BBTrend":43000726749,"STD;Trading%1Sessions":43000729030,"STD;Trend%1Strength%1Index":43000730926,"STD;Price%1Target":43000730980,"STD;Performance":43000736064,"STD;Open%Interest":43000685269}')
        }
    }
]);