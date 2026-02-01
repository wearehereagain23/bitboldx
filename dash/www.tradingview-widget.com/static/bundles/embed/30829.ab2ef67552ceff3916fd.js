"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [30829, 93390], {
        129586: (e, o, l) => {
            function r(e) {
                return "object" == typeof e && "metaInfo" in e
            }

            function t(e) {
                return null == e
            }
            var i;
            l.d(o, {
                    TelemetryGroup: () => i,
                    hasMetaInfo: () => r,
                    isAbsentParam: () => t
                }),
                function(e) {
                    e.Fast = "fast", e.Medium = "medium", e.Slow = "slow"
                }(i || (i = {}))
        },
        603774: (e, o, l) => {
            l.d(o, {
                logPineMetaInfoIssues: () => n
            });
            var r = l(735566),
                t = l(136734);

            function i(e, o, l) {
                (0, t.getPersistentLogger)() ? .addPersistentLogEntry(`Detected meta info (id: ${e.id}) issue: ${o}. Source: ${l}`, r.LOGLEVEL.ERROR, "PineMetaInfoValidation")
            }

            function n(e, o) {
                o && o.defaults && o.defaults.inputs && !o.defaults.inputs.text && i(o, 'no "defaults.inputs.text" value', e), o && o.inputs && (o.inputs.find((e => "text" === e.id)) || i(o, 'no input with id "text"', e))
            }
        },
        791488: (e, o, l) => {
            l.d(o, {
                RE_MESSAGE_LINE_WITH_DIGITS: () => c,
                TV_SCRIPT_DELETED: () => n,
                TV_SCRIPT_LEGACY_PINE_PROCESSED: () => s,
                TV_SCRIPT_MODIFICATION_ACTIVE: () => t,
                TV_SCRIPT_MODIFIED: () => i,
                TV_SCRIPT_RENAMED: () => a,
                pineTelemetryGroups: () => d
            });
            var r = l(129586);
            const t = "TVScriptModificationActive",
                i = "TVScriptModified",
                n = "TVScriptDeleted",
                a = "TVScriptRenamed",
                s = "TVScriptLegacyPineProcessed",
                c = /[l|L]ines? (\d*)/,
                d = new Map([
                    ["delete", r.TelemetryGroup.Fast],
                    ["get", r.TelemetryGroup.Fast],
                    ["is_auth_to_get", r.TelemetryGroup.Fast],
                    ["is_auth_to_write", r.TelemetryGroup.Fast],
                    ["parse_title", r.TelemetryGroup.Fast],
                    ["rename", r.TelemetryGroup.Fast],
                    ["lib_list", r.TelemetryGroup.Fast],
                    ["list", r.TelemetryGroup.Medium],
                    ["eval_pine_ex", r.TelemetryGroup.Medium],
                    ["translate_light", r.TelemetryGroup.Medium],
                    ["process_legacy", r.TelemetryGroup.Slow],
                    ["publish", r.TelemetryGroup.Slow],
                    ["save", r.TelemetryGroup.Slow],
                    ["translate", r.TelemetryGroup.Slow],
                    ["translate_source", r.TelemetryGroup.Slow],
                    ["gen_alert", r.TelemetryGroup.Slow]
                ])
        },
        197677: (e, o, l) => {
            l.d(o, {
                pineFacadeFetch: () => h
            });
            var r = l(735566),
                t = l(444372),
                i = l(803912),
                n = l(881992),
                a = l(129586),
                s = l(175203),
                c = l(791488);
            const d = (0, r.getLogger)("Chart.Study.Versioning");

            function u(e, o) {
                const l = new URL(function(e) {
                    return e.split("/").map((e => encodeURIComponent(e))).join("/")
                }(e), (0, n.getPineFacadeUrl)());
                for (const e in o) {
                    const r = o[e];
                    (0, a.isAbsentParam)(r) || l.searchParams.set(e, String(r))
                }
                return l.toString()
            }

            function g(e, o) {
                const l = {
                    method: e,
                    mode: "cors",
                    credentials: "include"
                };
                return "POST" === e && o && (l.body = function(e) {
                    const o = new FormData;
                    for (const l of Object.keys(e)) o.append(l, e[l]);
                    return o
                }(o)), l
            }
            async function h({
                urlPath: e,
                urlParams: o,
                data: r,
                method: n = "GET"
            }) {
                const a = u(e, o),
                    h = g(n, r),
                    p = function(e) {
                        d.logNormal(`Requesting pine facade scripts, url: ${e}`);
                        const o = e.split("/")[0],
                            l = c.pineTelemetryGroups.get(o),
                            r = Date.now();
                        return o => {
                            const t = Date.now() - r;
                            if (s.telemetry.sendReport("pine", `${l}_group_time_frame`, {
                                    value: t
                                }), o) return s.telemetry.sendReport("pine", `${l}_group_ok`), void d.logNormal(`Requesting pine facade scripts finished, url: ${e}`);
                            s.telemetry.sendReport("pine", `${l}_group_error`), d.logError(`Requesting pine facade scripts failed, url: ${e}`)
                        }
                    }(e);
                try {
                    const e = await (0, i.fetch)(a, h);
                    if (!e.ok) throw function(e) {
                        return e.status >= 500 ? t.t(null, void 0, l(638449)) : 413 === e.status ? t.t(null, void 0, l(450240)) : 420 === e.status ? t.t(null, void 0, l(915141)) : e.status >= 400 ? t.t(null, void 0, l(982137)) : t.t(null, void 0, l(201007))
                    }(e);
                    const o = await e.json();
                    return p(!0), o
                } catch (e) {
                    throw p(!1), e
                }
            }
        },
        401843: (e, o, l) => {
            l.d(o, {
                PineCompileFailErrorImpl: () => r
            });
            class r extends Error {
                constructor(e, o) {
                    super("Pine translation failed"), this.reason = e, this.metaInfo = o
                }
            }
        },
        427233: (e, o, l) => {
            l.d(o, {
                RequestCache: () => t,
                SingleRequestCache: () => i
            });
            var r = l(623213);
            class t {
                constructor() {
                    this._cache = new Map, window.loginStateChange && window.loginStateChange.subscribe(this, this.clear)
                }
                get(e) {
                    return this._cache.get(e)
                }
                set(e, o) {
                    this._cache.set(e, o)
                }
                delete(e) {
                    return this._cache.delete(e)
                }
                clear() {
                    this._cache.clear()
                }
            }
            class i extends t {
                constructor() {
                    super(), this._key = (0, r.guid)()
                }
                reset(e) {
                    super.set(this._key, e)
                }
                get() {
                    return super.get(this._key)
                }
                clear() {
                    super.clear()
                }
            }
        },
        484400: (e, o, l) => {
            l.d(o, {
                DEFAULT_THEME: () => r
            });
            const r = "light"
        },
        267858: (e, o, l) => {
            l.d(o, {
                provider: () => r
            });
            const r = l(787703)
        },
        913934: (e, o, l) => {
            l.d(o, {
                themes: () => s
            });
            var r = l(61499),
                t = l(444372);
            const i = JSON.parse('{"color-header-bg":"color-black","color-body-bg":"color-black","color-body-secondary-bg":"color-cold-gray-900","color-bg-primary":"color-cold-gray-850","color-bg-primary-hover":"color-cold-gray-800","color-bg-secondary":"color-cold-gray-900","color-bg-highlight":"color-cold-gray-900","color-bg-scroll-buttons":"color-cold-gray-800","color-legacy-bg-scroll-buttons":"color-cold-gray-550","color-legacy-bg-widget":"color-cold-gray-900","color-text-primary":"color-cold-gray-200","color-text-secondary":"color-cold-gray-450","color-text-tertiary":"color-cold-gray-400","color-text-disabled":"color-cold-gray-650","color-accent-content":"color-white","color-divider":"color-cold-gray-700","color-divider-hover":"color-cold-gray-800","color-divider-secondary":"color-cold-gray-800","color-box-shadow":"color-cold-gray-900","color-active-hover-text":"color-cold-gray-200","color-alert-text":"color-cold-gray-200","color-border":"color-cold-gray-750","color-border-chat-fields":"color-cold-gray-750","color-border-hover":"color-cold-gray-650","color-border-table":"color-cold-gray-800","color-brand":"color-tv-blue-500","color-brand-hover":"color-tv-blue-600","color-brand-active":"color-tv-blue-700","color-button-hover-bg":"color-cold-gray-850","color-chart-page-bg":"color-cold-gray-800","color-common-tooltip-bg":"color-cold-gray-750","color-danger":"color-ripe-red-600","color-danger-hover":"color-ripe-red-500","color-danger-active":"color-ripe-red-400","color-depthrenderer-fill-style":"color-cold-gray-150","color-depthrenderer-stroke-style":"color-cold-gray-650","color-disabled-border-and-color":"color-cold-gray-800","color-disabled-input":"color-cold-gray-750","color-empty-container-message":"color-cold-gray-450","color-halal":"color-iguana-green-400","color-continuous":"color-cold-gray-500","color-highlight-new":"color-tv-blue-a800","color-icons":"color-cold-gray-450","color-input-bg":"color-cold-gray-800","color-input-textarea-readonly":"color-cold-gray-650","color-input-placeholder-text":"color-cold-gray-700","color-input-publish-bg":"color-cold-gray-900","color-item-active-blue":"color-tv-blue-a900","color-item-hover-active-bg":"color-cold-gray-800","color-item-hover-bg":"color-cold-gray-800","color-item-hover-blue":"color-tv-blue-a800","color-item-selected-blue":"color-tv-blue-a800","color-item-active-text":"color-cold-gray-200","color-item-active-bg":"color-tv-blue-500","color-link":"color-tv-blue-500","color-link-hover":"color-tv-blue-600","color-link-active":"color-tv-blue-700","color-list-item":"color-cold-gray-450","color-list-nth-child-bg":"color-cold-gray-850","color-news-highlight":"color-cold-gray-800","color-pane-bg":"color-cold-gray-900","color-pane-secondary-bg":"color-cold-gray-850","color-placeholder":"color-cold-gray-650","color-popup-menu-item-hover-bg":"color-cold-gray-800","color-popup-menu-separator":"color-cold-gray-700","color-primary-symbol":"color-sky-blue-500","color-row-hover-active-bg":"color-cold-gray-800","color-sb-scrollbar-body-bg":"color-cold-gray-650","color-screener-description":"color-cold-gray-200","color-section-separator-border":"color-cold-gray-750","color-search-button-hover":"color-cold-gray-700","color-separator-table-chat":"color-cold-gray-750","color-success":"color-minty-green-700","color-success-hover":"color-minty-green-600","color-success-active":"color-minty-green-500","color-tag-active-bg":"color-cold-gray-750","color-tag-hover-bg":"color-cold-gray-800","color-text-regular":"color-cold-gray-200","color-toolbar-button-text":"color-cold-gray-200","color-toolbar-button-text-hover":"color-cold-gray-200","color-toolbar-button-text-active":"color-tv-blue-500","color-toolbar-button-text-active-hover":"color-tv-blue-600","color-toolbar-button-background-hover":"color-cold-gray-800","color-toolbar-button-background-secondary-hover":"color-cold-gray-750","color-toolbar-button-background-active":"color-tv-blue-a900","color-toolbar-button-background-active-hover":"color-tv-blue-a800","color-toolbar-toggle-button-background-active":"color-tv-blue-500","color-toolbar-toggle-button-background-active-hover":"color-tv-blue-600","color-toolbar-toggle-button-icon":"color-cold-gray-650","color-toolbar-interactive-element-text-normal":"color-cold-gray-200","color-toolbar-opened-element-bg":"color-cold-gray-800","color-toolbar-divider-background":"color-cold-gray-700","color-popup-background":"color-cold-gray-850","color-popup-element-text":"color-cold-gray-200","color-popup-element-text-hover":"color-cold-gray-250","color-popup-element-background-hover":"color-cold-gray-800","color-popup-element-secondary-text":"color-cold-gray-500","color-popup-element-hint-text":"color-cold-gray-600","color-popup-element-text-active":"color-cold-gray-200","color-popup-element-background-active":"color-tv-blue-500","color-popup-element-toolbox-text":"color-cold-gray-500","color-popup-element-toolbox-text-hover":"color-cold-gray-200","color-popup-element-toolbox-text-active-hover":"color-tv-blue-200","color-popup-element-toolbox-background-hover":"color-cold-gray-750","color-popup-element-toolbox-background-active-hover":"color-tv-blue-700","color-tooltip-bg":"color-cold-gray-750","color-tv-button-checked":"color-cold-gray-450","color-tv-dialog-caption":"color-cold-gray-50","color-tv-dropdown-item-hover-bg":"color-cold-gray-800","color-underlined-text":"color-cold-gray-450","color-widget-pages-bg":"color-cold-gray-900","color-warning":"color-tan-orange-700","color-forex-icon":"color-white","color-list-item-active-bg":"color-tv-blue-500","color-list-item-hover-bg":"color-cold-gray-800","color-list-item-text":"color-cold-gray-200","color-price-axis-label-back":"color-cold-gray-800","color-price-axis-label-text":"color-cold-gray-500","color-price-axis-gear":"color-cold-gray-200","color-price-axis-gear-hover":"color-cold-gray-400","color-price-axis-highlight":"color-cold-gray-800","color-bid":"color-tv-blue-500","color-scroll-bg":"color-cold-gray-750","color-scroll-border":"color-cold-gray-850","color-widget-border":"color-cold-gray-800","color-scroll-buttons-arrow":"color-white","color-control-intent-default":"color-cold-gray-650","color-control-intent-success":"color-minty-green-500","color-control-intent-primary":"color-tv-blue-500","color-control-intent-warning":"color-tan-orange-500","color-control-intent-danger":"color-ripe-red-500","color-growing":"color-minty-green-500","color-falling":"color-ripe-red-500","color-goto-label-background":"color-cold-gray-650","color-pre-market":"color-tan-orange-600","color-pre-market-bg":"color-tan-orange-400","color-post-market":"color-tv-blue-500","color-post-market-bg":"color-tv-blue-400","color-market-open":"color-minty-green-500","color-market-open-bg":"color-minty-green-400","color-market-closed":"color-cold-gray-400","color-market-holiday":"color-cold-gray-400","color-market-expired":"color-ripe-red-500","color-invalid-symbol":"color-ripe-red-400","color-invalid-symbol-hover":"color-ripe-red-500","color-delisted-symbol":"color-ripe-red-600","color-delisted-symbol-hover":"color-ripe-red-800","color-replay-mode":"color-tv-blue-500","color-replay-mode-point-select":"color-cold-gray-250","color-replay-mode-icon":"color-tv-blue-50","color-replay-mode-hover":"color-tv-blue-600","color-notaccurate-mode":"color-berry-pink-600","color-delay-mode":"color-tan-orange-700","color-delay-mode-bg":"color-tan-orange-400","color-eod-mode":"color-grapes-purple-700","color-eod-mode-bg":"color-grapes-purple-400","color-data-problem":"color-ripe-red-600","color-data-problem-bg":"color-ripe-red-400","color-data-problem-hover":"color-ripe-red-500","color-list-item-bg-highlighted":"color-tv-blue-a900","color-list-item-bg-selected":"color-tv-blue-a800","color-list-item-bg-highlighted-hover":"color-tv-blue-a800","color-list-item-bg-selected-hover":"color-tv-blue-a700","color-screener-header-bg":"color-cold-gray-850","color-screener-header-bg-hover":"color-cold-gray-800","color-overlay":"color-cold-gray-950","color-boost-button-content-selected":"color-tv-blue-100","color-boost-button-content-hover":"color-white","color-boost-button-bg-hover":"color-cold-gray-750","color-boost-button-border-hover":"color-cold-gray-750","color-boost-button-border-default":"color-cold-gray-700","color-x-twitter-content":"color-white","color-card-border":"color-cold-gray-700","color-card-border-hover":"color-cold-gray-600","color-background-special-primary":"color-black","color-stroke-special-primary":"color-cold-gray-800","color-selection-bg":"color-tv-blue-a700","color-default-gray":"color-cold-gray-450","color-featured-broker-badge-bg":"color-white","color-featured-broker-badge-bg-hover":"color-cold-gray-100","color-featured-broker-badge-text":"color-cold-gray-900"}'),
                n = JSON.parse('{"color-toolbar-button-text-active":"color-seeking-alpha-brand"}');
            var a = l(790188);
            const s = {
                [r.StdTheme.Light]: {
                    name: r.StdTheme.Light,
                    label: () => t.t(null, {
                        context: "colorThemeName"
                    }, l(696870)),
                    order: 2,
                    getThemedColor: e => (0, a.getHexColorByName)(e)
                },
                [r.StdTheme.Dark]: {
                    name: r.StdTheme.Dark,
                    label: () => t.t(null, {
                        context: "colorThemeName"
                    }, l(185119)),
                    order: 1,
                    getThemedColor: e => {
                        const o = i[e] || e;
                        return (0, a.getHexColorByName)(o)
                    }
                }
            };
            s.sa = {
                isPrivate: !0,
                noChartTheme: !0,
                name: "sa",
                getThemedColor: e => {
                    const o = n[e] || e;
                    return (0, a.getHexColorByName)(o)
                }
            }
        },
        86746: (e, o, l) => {
            l.r(o), l.d(o, {
                darkTheme: () => c,
                getStdChartTheme: () => h,
                getStdThemeNames: () => g,
                lightTheme: () => s,
                overrideStdTheme: () => d,
                restoreStdThemes: () => u,
                translateThemeName: () => p
            });
            var r = l(444372),
                t = l(536794),
                i = l(753460),
                n = l(674131),
                a = l(61499);
            let s = (0, t.clone)(i.light),
                c = (0, t.clone)(n.dark);

            function d(e, o) {
                switch (e) {
                    case a.StdTheme.Light:
                        s = (0, t.merge)((0, t.clone)(s), o);
                        break;
                    case a.StdTheme.Dark:
                        c = (0, t.merge)((0, t.clone)(c), o)
                }
            }

            function u() {
                s = (0, t.clone)(i.light), c = (0, t.clone)(n.dark)
            }

            function g() {
                return [a.StdTheme.Light, a.StdTheme.Dark]
            }

            function h(e) {
                return (0, t.clone)(e === a.StdTheme.Light ? s : e === a.StdTheme.Dark ? c : void 0)
            }

            function p(e) {
                return {
                    [a.StdTheme.Light]: r.t(null, {
                        context: "colorThemeName"
                    }, l(696870)),
                    [a.StdTheme.Dark]: r.t(null, {
                        context: "colorThemeName"
                    }, l(185119))
                }[e] || e
            }
        },
        304986: (e, o, l) => {
            l.d(o, {
                getThemeFromUserSettings: () => i,
                saveThemeInUserSettings: () => n
            });
            var r = l(62802),
                t = l(278855);

            function i() {
                return (0, t.getThemeFromCookie)() || (0, r.getValue)("current_theme.name") || null
            }

            function n(e) {
                (0, t.setThemeToCookie)(e), (0, r.setValue)("current_theme.name", e, {
                    forceFlush: !0
                })
            }
        },
        257145: (e, o, l) => {
            l.r(o), l.d(o, {
                LINESTYLE_DASHED: () => i,
                LINESTYLE_DOTTED: () => t,
                LINESTYLE_LARGE_DASHED: () => n,
                LINESTYLE_SMALL_DASHED: () => s,
                LINESTYLE_SOLID: () => r,
                LINESTYLE_SPARSE_DOTTED: () => a
            });
            const r = 0,
                t = 1,
                i = 2,
                n = 3,
                a = 4,
                s = 5
        },
        846604: (e, o, l) => {
            l.d(o, {
                axisLabelBackgroundColor: () => t
            });
            var r = l(790188);
            const t = {
                common: r.colorsPalette["color-tv-blue-500"],
                active: r.colorsPalette["color-tv-blue-800"]
            }
        },
        85858: (e, o, l) => {
            var {
                clone: r,
                merge: t
            } = l(536794), i = l(272938).PlDisplay;
            const {
                generateColor: n
            } = l(534328), {
                getStdChartTheme: a
            } = l(86746), {
                DEFAULT_THEME: s
            } = l(518594), c = l(553407).colors;
            var d = l(272938).TradedGroupHorizontalAlignment,
                u = l(870855),
                g = l(959563).LineToolPitchforkStyle,
                h = l(107096).LineToolBarsPatternMode,
                p = l(974145),
                y = p.LineStudyPlotStyle,
                v = p.STUDYPLOTDISPLAYTARGET,
                b = l(381448),
                w = l(980057).PriceAxisLastValueMode,
                f = l(590729).MagnetMode,
                S = l(346272).LineEnd,
                m = l(660603).ColorType;
            const C = l(920553).DEFAULT_LINE_TOOL_LINE_WIDTH;
            var P = l(398853).StatsPosition,
                L = l(403525).sessionsPreferencesDefault,
                T = l(846604).axisLabelBackgroundColor,
                B = l(173855).mainSeriesProperties;
            const {
                LINESTYLE_SOLID: k,
                LINESTYLE_DASHED: A
            } = l(257145);
            var x = l(735566).getLogger("Chart.Defaults");
            const {
                colorWhite: D,
                colorWhiteAlpha25: V,
                colorTvBlue50: I,
                colorTvBlue500: _,
                colorTvBlue500Alpha30: R,
                colorTvBlue500Alpha25: E,
                colorTvBlue500Alpha20: O,
                colorTvBlue600: N,
                colorDeepBlue200: z,
                colorDeepBlue300: M,
                colorDeepBlue500: F,
                colorDeepBlue500Alpha20: W,
                colorSkyBlue500: G,
                colorSkyBlue500Alpha20: H,
                colorSkyBlue500Alpha25: U,
                colorSkyBlue700: q,
                colorSkyBlue700Alpha70: j,
                colorDefaultRed: Y,
                colorRipeRed200: $,
                colorRipeRed300: J,
                colorRipeRed400: Z,
                colorRipeRed400Alpha5: K,
                colorRipeRed500: X,
                colorRipeRed500Alpha30: Q,
                colorRipeRed500Alpha20: ee,
                colorRipeRed600: oe,
                colorGrapesPurple500: le,
                colorGrapesPurple500Alpha0: re,
                colorGrapesPurple500Alpha20: te,
                colorGrapesPurple500Alpha70: ie,
                colorBerryPink400: ne,
                colorBerryPink500: ae,
                colorBerryPink500Alpha20: se,
                colorBerryPink500Alpha25: ce,
                colorMintyGreen100: de,
                colorMintyGreen400: ue,
                colorMintyGreen500: ge,
                colorMintyGreen500Alpha20: he,
                colorIguanaGreen300: pe,
                colorIguanaGreen500: ye,
                colorIguanaGreen500Alpha20: ve,
                colorTanOrange300: be,
                colorTanOrange500: we,
                colorTanOrange500Alpha20: fe,
                colorTanOrange600: Se,
                colorTanOrange700: me,
                colorColdGray150: Ce,
                colorColdGray400: Pe,
                colorColdGray450: Le,
                colorColdGray500: Te,
                colorColdGray550: Be,
                colorColdGray900: ke,
                colorColdGray750: Ae,
                colorForestGreen300: xe,
                colorForestGreen300Alpha5: De
            } = c;
            var Ve = function(e) {
                var o = function(e, o) {
                        return {
                            color: e,
                            visible: o
                        }
                    },
                    l = function(e, o, l, r) {
                        const t = {
                            coeff: e,
                            color: o,
                            visible: l
                        };
                        return r && (t.text = ""), t
                    },
                    p = function(e, o, l, r, t) {
                        return {
                            coeff: e,
                            color: o,
                            visible: l,
                            linestyle: void 0 === r ? k : r,
                            linewidth: void 0 === t ? C : t
                        }
                    },
                    x = function(e, o, l) {
                        return {
                            color: e,
                            width: void 0 === l ? C : l,
                            visible: o
                        }
                    },
                    Ve = function(e, o, l, r, t) {
                        return {
                            color: e,
                            visible: o,
                            width: l,
                            x: r,
                            y: t
                        }
                    },
                    Ie = function(e, o, l, r, t, i) {
                        return {
                            coeff1: e,
                            coeff2: o,
                            color: l,
                            visible: r,
                            linestyle: void 0 === t ? k : t,
                            linewidth: void 0 === i ? C : i
                        }
                    };
                if (void 0 === TradingView.defaultProperties) {
                    var Re;
                    switch (window.locale) {
                        case "ar_AE":
                            Re = "Asia/Dubai";
                            break;
                        case "au":
                            Re = "Australia/Sydney";
                            break;
                        case "br":
                            Re = "America/Sao_Paulo";
                            break;
                        case "ca":
                            Re = "America/Toronto";
                            break;
                        case "de_DE":
                        case "it":
                            Re = "Europe/Berlin";
                            break;
                        case "es":
                            Re = "Europe/Madrid";
                            break;
                        case "he_IL":
                        case "tr":
                            Re = "Europe/Athens";
                            break;
                        case "hu_HU":
                        case "pl":
                            Re = "Europe/Warsaw";
                            break;
                        case "id":
                        case "th_TH":
                        case "vi_VN":
                            Re = "Asia/Bangkok";
                            break;
                        case "in":
                            Re = "Asia/Kolkata";
                            break;
                        case "ja":
                        case "kr":
                            Re = "Asia/Tokyo";
                            break;
                        case "ms_MY":
                            Re = "Asia/Singapore";
                            break;
                        case "ru":
                            Re = "Europe/Moscow";
                            break;
                        case "uk":
                            Re = "Europe/London";
                            break;
                        case "zh_CN":
                        case "zh_TW":
                            Re = "Asia/Shanghai";
                            break;
                        default:
                            Re = "Etc/UTC"
                    }
                    const e = a(s);
                    TradingView.defaultProperties = {
                        chartproperties: t({
                            timezone: Re,
                            priceScaleSelectionStrategyName: "auto",
                            paneProperties: {
                                backgroundType: m.Solid,
                                gridLinesMode: "both",
                                vertGridProperties: {
                                    style: k
                                },
                                horzGridProperties: {
                                    style: k
                                },
                                crossHairProperties: {
                                    style: A,
                                    transparency: 0,
                                    width: 1
                                },
                                topMargin: 10,
                                bottomMargin: 8,
                                axisProperties: {
                                    autoScale: !0,
                                    autoScaleDisabled: !1,
                                    lockScale: !1,
                                    percentage: !1,
                                    percentageDisabled: !1,
                                    indexedTo100: !1,
                                    log: !1,
                                    logDisabled: !1,
                                    alignLabels: !0,
                                    isInverted: !1
                                },
                                legendProperties: {
                                    showStudyArguments: !0,
                                    showStudyTitles: !0,
                                    showStudyValues: !0,
                                    showSeriesTitle: !0,
                                    showSeriesOHLC: !0,
                                    showLegend: !0,
                                    showLastDayChange: !1,
                                    showBarChange: !0,
                                    showVolume: !1,
                                    showBackground: !0,
                                    showPriceSource: !0,
                                    backgroundTransparency: 50,
                                    showLogo: !0,
                                    showTradingButtons: !0,
                                    showTradingButtonsMobile: !0
                                },
                                separatorColor: Ce
                            },
                            scalesProperties: {
                                fontSize: 12,
                                scaleSeriesOnly: !1,
                                showSeriesLastValue: !0,
                                seriesLastValueMode: w.LastValueAccordingToScale,
                                showSeriesPrevCloseValue: !1,
                                showStudyLastValue: !0,
                                showSymbolLabels: !1,
                                showStudyPlotLabels: !1,
                                showBidAskLabels: !1,
                                showPrePostMarketPriceLabel: !0,
                                showFundamentalNameLabel: !1,
                                showFundamentalLastValue: !0,
                                barSpacing: b.DEFAULT_BAR_SPACING,
                                axisHighlightColor: E,
                                axisLineToolLabelBackgroundColorCommon: T.common,
                                axisLineToolLabelBackgroundColorActive: T.active,
                                showPriceScaleCrosshairLabel: !0,
                                showTimeScaleCrosshairLabel: !0,
                                crosshairLabelBgColorLight: ke,
                                crosshairLabelBgColorDark: Ae,
                                saveLeftEdge: !1
                            },
                            mainSeriesProperties: t(B, e.content.mainSourceProperties),
                            chartEventsSourceProperties: {
                                visible: !0,
                                futureOnly: !0,
                                breaks: {
                                    color: "#555555",
                                    visible: !1,
                                    style: A,
                                    width: 1
                                }
                            },
                            tradingProperties: {
                                showPositions: !0,
                                positionPL: {
                                    visibility: !0,
                                    display: i.Money
                                },
                                bracketsPL: {
                                    visibility: !0,
                                    display: i.Money
                                },
                                showOrders: !0,
                                showExecutions: !0,
                                showExecutionsLabels: !1,
                                showReverse: !0,
                                horizontalAlignment: d.Right,
                                extendLeft: !0,
                                lineLength: 5,
                                lineWidth: 1,
                                lineStyle: k
                            },
                            volumePaneSize: "large"
                        }, e.content.chartProperties),
                        sessions: t(L, e.content.sessions),
                        drawings: {
                            magnet: !1,
                            magnetSnapsToIndicators: !1,
                            magnetMode: f.WeakMagnet,
                            stayInDrawingMode: !1,
                            drawOnAllCharts: !0,
                            drawOnAllChartsMode: 1
                        },
                        linetoolorder: {
                            extendLeft: "inherit",
                            lineLength: "inherit",
                            lineLengthUnit: "percentage",
                            lineColor: Y,
                            lineActiveBuyColor: "#4094e8",
                            lineInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            lineActiveSellColor: "#e75656",
                            lineInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            lineStyle: "inherit",
                            lineWidth: "inherit",
                            bodyBorderActiveBuyColor: "#4094e8",
                            bodyBorderInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            bodyBorderActiveSellColor: "#e75656",
                            bodyBorderInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            bodyBackgroundColor: V,
                            bodyBackgroundTransparency: 25,
                            bodyTextInactiveLimitColor: "rgba(38, 140, 2, 0.5)",
                            bodyTextActiveLimitColor: "#268c02",
                            bodyTextInactiveStopColor: "rgba(231, 86, 86, 0.5)",
                            bodyTextActiveStopColor: "#e75656",
                            bodyTextInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            bodyTextActiveBuyColor: "#4094e8",
                            bodyTextInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            bodyTextActiveSellColor: "#e75656",
                            bodyFontFamily: "Verdana",
                            bodyFontSize: 9,
                            bodyFontBold: !0,
                            bodyFontItalic: !1,
                            quantityBorderActiveBuyColor: "#4094e8",
                            quantityBorderInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            quantityBorderActiveSellColor: "#e75656",
                            quantityBorderInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            quantityBackgroundInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            quantityBackgroundActiveBuyColor: "#4094e8",
                            quantityBackgroundInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            quantityBackgroundActiveSellColor: "#e75656",
                            quantityTextColor: D,
                            quantityTextTransparency: 0,
                            quantityFontFamily: "Verdana",
                            quantityFontSize: 9,
                            quantityFontBold: !0,
                            quantityFontItalic: !1,
                            cancelButtonBorderActiveBuyColor: "#4094e8",
                            cancelButtonBorderInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            cancelButtonBorderActiveSellColor: "#e75656",
                            cancelButtonBorderInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            cancelButtonBackgroundColor: V,
                            cancelButtonBackgroundTransparency: 25,
                            cancelButtonIconActiveBuyColor: "#4094e8",
                            cancelButtonIconInactiveBuyColor: "rgba(64, 148, 232, 0.5)",
                            cancelButtonIconActiveSellColor: "#e75656",
                            cancelButtonIconInactiveSellColor: "rgba(231, 86, 86, 0.5)",
                            tooltip: "",
                            modifyTooltip: "",
                            cancelTooltip: ""
                        },
                        linetoolposition: {
                            extendLeft: "inherit",
                            lineLength: "inherit",
                            lineLengthUnit: "percentage",
                            lineBuyColor: "#4094e8",
                            lineSellColor: "#e75656",
                            lineStyle: "inherit",
                            lineWidth: "inherit",
                            bodyBorderBuyColor: "#4094e8",
                            bodyBorderSellColor: "#e75656",
                            bodyBackgroundColor: V,
                            bodyBackgroundTransparency: 25,
                            bodyTextPositiveColor: "#268c02",
                            bodyTextNeutralColor: "#646464",
                            bodyTextNegativeColor: "#e75656",
                            bodyFontFamily: "Verdana",
                            bodyFontSize: 9,
                            bodyFontBold: !0,
                            bodyFontItalic: !1,
                            quantityBorderBuyColor: "#4094e8",
                            quantityBorderSellColor: "#e75656",
                            quantityBackgroundBuyColor: "#4094e8",
                            quantityBackgroundSellColor: "#e75656",
                            quantityTextColor: D,
                            quantityTextTransparency: 0,
                            quantityFontFamily: "Verdana",
                            quantityFontSize: 9,
                            quantityFontBold: !0,
                            quantityFontItalic: !1,
                            reverseButtonBorderBuyColor: "#4094e8",
                            reverseButtonBorderSellColor: "#e75656",
                            reverseButtonBackgroundColor: V,
                            reverseButtonBackgroundTransparency: 25,
                            reverseButtonIconBuyColor: "#4094e8",
                            reverseButtonIconSellColor: "#e75656",
                            closeButtonBorderBuyColor: "#4094e8",
                            closeButtonBorderSellColor: "#e75656",
                            closeButtonBackgroundColor: V,
                            closeButtonBackgroundTransparency: 25,
                            closeButtonIconBuyColor: "#4094e8",
                            closeButtonIconSellColor: "#e75656",
                            tooltip: "",
                            protectTooltip: "",
                            closeTooltip: "",
                            reverseTooltip: ""
                        },
                        linetoolexecution: {
                            direction: "buy",
                            arrowHeight: 8,
                            arrowSpacing: 1,
                            arrowBuyColor: "#4094e8",
                            arrowSellColor: "#e75656",
                            text: "",
                            textColor: c.colorBlack,
                            textTransparency: 0,
                            fontFamily: "Verdana",
                            fontSize: 10,
                            fontBold: !1,
                            fontItalic: !1,
                            tooltip: ""
                        },
                        linetoolimage: {
                            transparency: 0,
                            cssWidth: 0,
                            cssHeight: 0,
                            angle: 0
                        },
                        linetoolbezierquadro: {
                            linecolor: _,
                            linewidth: C,
                            fillBackground: !1,
                            backgroundColor: O,
                            transparency: 50,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal
                        },
                        linetoolbeziercubic: {
                            linecolor: F,
                            linewidth: C,
                            fillBackground: !1,
                            backgroundColor: W,
                            transparency: 80,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal
                        },
                        linetooltrendline: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "bottom",
                            textcolor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !1,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !1,
                            showPercentPriceRange: !1,
                            showPipsPriceRange: !1,
                            showBarsRange: !1,
                            showDateTimeRange: !1,
                            showDistance: !1,
                            showAngle: !1,
                            statsPosition: P.Right
                        },
                        linetoolinfoline: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "bottom",
                            textcolor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !0,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !0,
                            showPercentPriceRange: !0,
                            showPipsPriceRange: !0,
                            showBarsRange: !0,
                            showDateTimeRange: !0,
                            showDistance: !0,
                            showAngle: !0,
                            statsPosition: P.Center
                        },
                        linetooltimecycles: {
                            linecolor: "#159980",
                            linewidth: C,
                            fillBackground: !0,
                            backgroundColor: "rgba(106, 168, 79, 0.5)",
                            transparency: 50,
                            linestyle: k
                        },
                        linetoolsineline: {
                            linecolor: "#159980",
                            linewidth: C,
                            linestyle: k
                        },
                        linetooltrendangle: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !1,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !1,
                            showPercentPriceRange: !1,
                            showPipsPriceRange: !1,
                            showBarsRange: !1,
                            extendRight: !1,
                            extendLeft: !1,
                            statsPosition: P.Right
                        },
                        linetooldisjointangle: {
                            linecolor: ge,
                            linewidth: C,
                            linestyle: k,
                            fillBackground: !0,
                            backgroundColor: he,
                            transparency: 20,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            textcolor: ge,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            showPrices: !1,
                            showPriceRange: !1,
                            showDateTimeRange: !1,
                            showBarsRange: !1,
                            labelVisible: !1,
                            labelHorzAlign: "left",
                            labelVertAlign: "bottom",
                            labelTextColor: ge,
                            labelFontSize: 14,
                            labelBold: !1,
                            labelItalic: !1
                        },
                        linetoolflatbottom: {
                            linecolor: we,
                            linewidth: C,
                            linestyle: k,
                            fillBackground: !0,
                            backgroundColor: fe,
                            transparency: 20,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            textcolor: we,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            showPrices: !1,
                            showPriceRange: !1,
                            showDateTimeRange: !1,
                            showBarsRange: !1,
                            labelVisible: !1,
                            labelHorzAlign: "left",
                            labelVertAlign: "bottom",
                            labelTextColor: we,
                            labelFontSize: 14,
                            labelBold: !1,
                            labelItalic: !1
                        },
                        linetoolriskrewardshort: {
                            linecolor: Te,
                            linewidth: 1,
                            textcolor: D,
                            fontsize: 12,
                            fillLabelBackground: !0,
                            labelBackgroundColor: "#585858",
                            fillBackground: !0,
                            stopBackground: ee,
                            profitBackground: he,
                            stopBackgroundTransparency: 80,
                            profitBackgroundTransparency: 80,
                            drawBorder: !1,
                            borderColor: "#667b8b",
                            compact: !1,
                            riskDisplayMode: "percents",
                            accountSize: 1e3,
                            lotSize: 1,
                            risk: 25,
                            alwaysShowStats: !1,
                            showPriceLabels: !0,
                            currency: "NONE"
                        },
                        linetoolriskrewardlong: {
                            linecolor: Te,
                            linewidth: 1,
                            textcolor: D,
                            fontsize: 12,
                            fillLabelBackground: !0,
                            labelBackgroundColor: "#585858",
                            fillBackground: !0,
                            stopBackground: ee,
                            profitBackground: he,
                            stopBackgroundTransparency: 80,
                            profitBackgroundTransparency: 80,
                            drawBorder: !1,
                            borderColor: "#667b8b",
                            compact: !1,
                            riskDisplayMode: "percents",
                            accountSize: 1e3,
                            lotSize: 1,
                            risk: 25,
                            alwaysShowStats: !1,
                            showPriceLabels: !0,
                            currency: "NONE"
                        },
                        linetoolarrow: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            leftEnd: S.Normal,
                            rightEnd: S.Arrow,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "bottom",
                            textcolor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !1,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !1,
                            showPercentPriceRange: !1,
                            showPipsPriceRange: !1,
                            showBarsRange: !1,
                            showDateTimeRange: !1,
                            showDistance: !1,
                            showAngle: !1,
                            statsPosition: P.Right
                        },
                        linetoolray: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !0,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "bottom",
                            textcolor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !1,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !1,
                            showPercentPriceRange: !1,
                            showPipsPriceRange: !1,
                            showBarsRange: !1,
                            showDateTimeRange: !1,
                            showDistance: !1,
                            showAngle: !1,
                            statsPosition: P.Right
                        },
                        linetoolextended: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !0,
                            extendRight: !0,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "bottom",
                            textcolor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            alwaysShowStats: !1,
                            showMiddlePoint: !1,
                            showPriceLabels: !1,
                            showPriceRange: !1,
                            showPercentPriceRange: !1,
                            showPipsPriceRange: !1,
                            showBarsRange: !1,
                            showDateTimeRange: !1,
                            showDistance: !1,
                            showAngle: !1,
                            statsPosition: P.Right
                        },
                        linetoolhorzline: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            showPrice: !0,
                            showLabel: !1,
                            textcolor: _,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "middle"
                        },
                        linetoolhorzray: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            showPrice: !0,
                            showLabel: !1,
                            textcolor: _,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "top"
                        },
                        linetoolvertline: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLine: !0,
                            showTime: !0,
                            showLabel: !1,
                            horzLabelsAlign: "center",
                            vertLabelsAlign: "middle",
                            textcolor: _,
                            textOrientation: "vertical",
                            fontsize: 14,
                            bold: !1,
                            italic: !1
                        },
                        linetoolcrossline: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            showPrice: !0,
                            showTime: !0
                        },
                        linetoolfibtimezone: {
                            horzLabelsAlign: "right",
                            vertLabelsAlign: "bottom",
                            showLabels: !0,
                            fillBackground: !1,
                            transparency: 80,
                            trendline: {
                                visible: !0,
                                color: "#808080",
                                linewidth: 1,
                                linestyle: A
                            },
                            level1: p(0, Te, !0),
                            level2: p(1, _, !0),
                            level3: p(2, _, !0),
                            level4: p(3, _, !0),
                            level5: p(5, _, !0),
                            level6: p(8, _, !0),
                            level7: p(13, _, !0),
                            level8: p(21, _, !0),
                            level9: p(34, _, !0),
                            level10: p(55, _, !0),
                            level11: p(89, _, !0)
                        },
                        linetooltext: {
                            color: _,
                            fontsize: 14,
                            fillBackground: !1,
                            backgroundColor: E,
                            backgroundTransparency: 70,
                            drawBorder: !1,
                            borderColor: Be,
                            bold: !1,
                            italic: !1,
                            fixedSize: !0,
                            wordWrap: !1,
                            wordWrapWidth: 200
                        },
                        linetooltextabsolute: {
                            color: _,
                            fontsize: 14,
                            fillBackground: !1,
                            backgroundColor: E,
                            backgroundTransparency: 70,
                            drawBorder: !1,
                            borderColor: Be,
                            bold: !1,
                            italic: !1,
                            fixedSize: !1,
                            wordWrap: !1,
                            wordWrapWidth: 200
                        },
                        linetoolballoon: {
                            color: D,
                            backgroundColor: ie,
                            borderColor: re,
                            fontsize: 14,
                            transparency: 30
                        },
                        linetoolcomment: {
                            color: D,
                            backgroundColor: _,
                            borderColor: _,
                            fontsize: 16,
                            transparency: 0
                        },
                        linetoolbrush: {
                            linecolor: G,
                            linewidth: C,
                            smooth: 5,
                            fillBackground: !1,
                            backgroundColor: G,
                            transparency: 50,
                            leftEnd: S.Normal,
                            rightEnd: S.Normal
                        },
                        linetoolhighlighter: {
                            linecolor: ee,
                            smooth: 5,
                            transparency: 80,
                            width: 20
                        },
                        linetoolpolyline: {
                            linecolor: G,
                            linewidth: C,
                            linestyle: k,
                            fillBackground: !0,
                            backgroundColor: H,
                            transparency: 80,
                            filled: !1
                        },
                        linetoolsignpost: {
                            emoji: "🙂",
                            showImage: !1,
                            plateColor: _,
                            fontSize: 12,
                            bold: !1,
                            italic: !1
                        },
                        linetoolpath: {
                            lineColor: _,
                            lineWidth: C,
                            lineStyle: k,
                            leftEnd: S.Normal,
                            rightEnd: S.Arrow
                        },
                        linetoolarrowmarkleft: {
                            color: _,
                            arrowColor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            showLabel: !0
                        },
                        linetoolarrowmarkup: {
                            color: ge,
                            arrowColor: ge,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            showLabel: !0
                        },
                        linetoolarrowmarkright: {
                            color: _,
                            arrowColor: _,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            showLabel: !0
                        },
                        linetoolarrowmarkdown: {
                            color: oe,
                            arrowColor: oe,
                            fontsize: 14,
                            bold: !1,
                            italic: !1,
                            showLabel: !0
                        },
                        linetoolflagmark: {
                            flagColor: _
                        },
                        linetoolpricelabel: {
                            color: D,
                            backgroundColor: _,
                            borderColor: _,
                            fontWeight: "bold",
                            fontsize: 14,
                            transparency: 0
                        },
                        linetoolarrowmarker: {
                            backgroundColor: N,
                            textColor: N,
                            bold: !0,
                            italic: !1,
                            fontsize: 16,
                            showLabel: !0
                        },
                        linetoolrotatedrectangle: {
                            color: ye,
                            fillBackground: !0,
                            backgroundColor: ve,
                            transparency: 50,
                            linewidth: C
                        },
                        linetoolcircle: {
                            color: we,
                            backgroundColor: fe,
                            fillBackground: !0,
                            linewidth: C,
                            showLabel: !1,
                            textColor: we,
                            fontSize: 14,
                            bold: !1,
                            italic: !1
                        },
                        linetoolellipse: {
                            color: X,
                            fillBackground: !0,
                            backgroundColor: ee,
                            transparency: 50,
                            linewidth: C,
                            showLabel: !1,
                            textColor: X,
                            fontSize: 14,
                            bold: !1,
                            italic: !1
                        },
                        linetoolarc: {
                            color: ae,
                            fillBackground: !0,
                            backgroundColor: se,
                            transparency: 80,
                            linewidth: C
                        },
                        linetoolprediction: {
                            linecolor: _,
                            linewidth: C,
                            sourceBackColor: _,
                            sourceTextColor: D,
                            sourceStrokeColor: _,
                            targetStrokeColor: _,
                            targetBackColor: _,
                            targetTextColor: D,
                            successBackground: ye,
                            successTextColor: D,
                            failureBackground: X,
                            failureTextColor: D,
                            intermediateBackColor: "#ead289",
                            intermediateTextColor: "#6d4d22",
                            transparency: 10,
                            centersColor: "#202020"
                        },
                        linetooltriangle: {
                            color: ge,
                            fillBackground: !0,
                            backgroundColor: he,
                            transparency: 80,
                            linewidth: C
                        },
                        linetoolcallout: {
                            color: D,
                            backgroundColor: j,
                            transparency: 50,
                            linewidth: C,
                            fontsize: 14,
                            bordercolor: q,
                            bold: !1,
                            italic: !1,
                            wordWrap: !1,
                            wordWrapWidth: 200
                        },
                        linetoolparallelchannel: {
                            linecolor: _,
                            linewidth: C,
                            linestyle: k,
                            extendLeft: !1,
                            extendRight: !1,
                            fillBackground: !0,
                            backgroundColor: O,
                            transparency: 20,
                            showMidline: !0,
                            midlinecolor: _,
                            midlinewidth: 1,
                            midlinestyle: A,
                            labelVisible: !1,
                            labelHorzAlign: "left",
                            labelVertAlign: "bottom",
                            labelTextColor: _,
                            labelFontSize: 14,
                            labelBold: !1,
                            labelItalic: !1
                        },
                        linetoolelliottimpulse: {
                            degree: 7,
                            showWave: !0,
                            color: "#3d85c6",
                            linewidth: C
                        },
                        linetoolelliotttriangle: {
                            degree: 7,
                            showWave: !0,
                            color: we,
                            linewidth: C
                        },
                        linetoolelliotttriplecombo: {
                            degree: 7,
                            showWave: !0,
                            color: "#6aa84f",
                            linewidth: C
                        },
                        linetoolelliottcorrection: {
                            degree: 7,
                            showWave: !0,
                            color: "#3d85c6",
                            linewidth: C
                        },
                        linetoolelliottdoublecombo: {
                            degree: 7,
                            showWave: !0,
                            color: "#6aa84f",
                            linewidth: C
                        },
                        linetoolbarspattern: {
                            color: _,
                            mode: h.Bars,
                            mirrored: !1,
                            flipped: !1
                        },
                        linetoolghostfeed: {
                            averageHL: 20,
                            variance: 50,
                            candleStyle: {
                                upColor: de,
                                downColor: $,
                                drawWick: !0,
                                drawBorder: !0,
                                borderColor: "#378658",
                                borderUpColor: ge,
                                borderDownColor: X,
                                wickColor: Te
                            },
                            transparency: 50
                        },
                        study: {
                            inputs: {},
                            styles: {},
                            bands: {},
                            graphics: {},
                            ohlcPlots: {},
                            palettes: {},
                            filledAreasStyle: {},
                            filledAreas: {},
                            visible: !0,
                            showLegendValues: !0,
                            showLegendInputs: !0,
                            showLabelsOnPriceScale: !0,
                            precision: "default"
                        },
                        linetoolpitchfork: {
                            fillBackground: !0,
                            transparency: 80,
                            style: g.Original,
                            median: {
                                visible: !0,
                                color: X,
                                linewidth: C,
                                linestyle: k
                            },
                            extendLines: !1,
                            level0: p(.25, be, !1),
                            level1: p(.382, pe, !1),
                            level2: p(.5, ge, !0),
                            level3: p(.618, ge, !1),
                            level4: p(.75, G, !1),
                            level5: p(1, _, !0),
                            level6: p(1.5, le, !1),
                            level7: p(1.75, ae, !1),
                            level8: p(2, J, !1)
                        },
                        linetoolpitchfan: {
                            fillBackground: !0,
                            transparency: 80,
                            median: {
                                visible: !0,
                                color: X,
                                linewidth: C,
                                linestyle: k
                            },
                            level0: p(.25, be, !1),
                            level1: p(.382, pe, !1),
                            level2: p(.5, G, !0),
                            level3: p(.618, ge, !1),
                            level4: p(.75, G, !1),
                            level5: p(1, _, !0),
                            level6: p(1.5, le, !1),
                            level7: p(1.75, ae, !1),
                            level8: p(2, J, !1)
                        },
                        linetoolgannfan: {
                            linewidth: C,
                            showLabels: !0,
                            fillBackground: !0,
                            transparency: 80,
                            level1: Ie(1, 8, we, !0),
                            level2: Ie(1, 4, ge, !0),
                            level3: Ie(1, 3, ye, !0),
                            level4: Ie(1, 2, ge, !0),
                            level5: Ie(1, 1, G, !0),
                            level6: Ie(2, 1, _, !0),
                            level7: Ie(3, 1, le, !0),
                            level8: Ie(4, 1, ae, !0),
                            level9: Ie(8, 1, X, !0)
                        },
                        linetoolganncomplex: {
                            fillBackground: !1,
                            arcsBackground: {
                                fillBackground: !0,
                                transparency: 80
                            },
                            reverse: !1,
                            scaleRatio: "",
                            showLabels: !0,
                            labelsStyle: {
                                fontSize: 12,
                                bold: !1,
                                italic: !1
                            },
                            levels: [x(Te, !0), x(we, !0), x(G, !0), x(ye, !0), x(ge, !0), x(Te, !0)],
                            fanlines: [Ve(z, !1, C, 8, 1), Ve(X, !1, C, 5, 1), Ve(Te, !1, C, 4, 1), Ve(we, !1, C, 3, 1), Ve(G, !0, C, 2, 1), Ve(ye, !0, C, 1, 1), Ve(ge, !0, C, 1, 2), Ve(ge, !1, C, 1, 3), Ve(_, !1, C, 1, 4), Ve(M, !1, C, 1, 5), Ve(z, !1, C, 1, 8)],
                            arcs: [Ve(we, !0, C, 1, 0), Ve(we, !0, C, 1, 1), Ve(we, !0, C, 1.5, 0), Ve(G, !0, C, 2, 0), Ve(G, !0, C, 2, 1), Ve(ye, !0, C, 3, 0), Ve(ye, !0, C, 3, 1), Ve(ge, !0, C, 4, 0), Ve(ge, !0, C, 4, 1), Ve(_, !0, C, 5, 0), Ve(_, !0, C, 5, 1)]
                        },
                        linetoolgannfixed: {
                            fillBackground: !1,
                            arcsBackground: {
                                fillBackground: !0,
                                transparency: 80
                            },
                            reverse: !1,
                            levels: [x(Te, !0), x(we, !0), x(G, !0), x(ye, !0), x(ge, !0), x(Te, !0)],
                            fanlines: [Ve(z, !1, C, 8, 1), Ve(X, !1, C, 5, 1), Ve(Te, !1, C, 4, 1), Ve(we, !1, C, 3, 1), Ve(G, !0, C, 2, 1), Ve(ye, !0, C, 1, 1), Ve(ge, !0, C, 1, 2), Ve(ge, !1, C, 1, 3), Ve(_, !1, C, 1, 4), Ve(M, !1, C, 1, 5), Ve(z, !1, C, 1, 8)],
                            arcs: [Ve(we, !0, C, 1, 0), Ve(we, !0, C, 1, 1), Ve(we, !0, C, 1.5, 0), Ve(G, !0, C, 2, 0), Ve(G, !0, C, 2, 1), Ve(ye, !0, C, 3, 0), Ve(ye, !0, C, 3, 1), Ve(ge, !0, C, 4, 0), Ve(ge, !0, C, 4, 1), Ve(_, !0, C, 5, 0), Ve(_, !0, C, 5, 1)]
                        },
                        linetoolgannsquare: {
                            color: "rgba(21, 56, 153, 0.8)",
                            linewidth: C,
                            linestyle: k,
                            showTopLabels: !0,
                            showBottomLabels: !0,
                            showLeftLabels: !0,
                            showRightLabels: !0,
                            fillHorzBackground: !0,
                            horzTransparency: 80,
                            fillVertBackground: !0,
                            vertTransparency: 80,
                            reverse: !1,
                            fans: o(Pe, !1),
                            hlevel1: l(0, Te, !0),
                            hlevel2: l(.25, we, !0),
                            hlevel3: l(.382, G, !0),
                            hlevel4: l(.5, ye, !0),
                            hlevel5: l(.618, ge, !0),
                            hlevel6: l(.75, _, !0),
                            hlevel7: l(1, Te, !0),
                            vlevel1: l(0, Te, !0),
                            vlevel2: l(.25, we, !0),
                            vlevel3: l(.382, G, !0),
                            vlevel4: l(.5, ye, !0),
                            vlevel5: l(.618, ge, !0),
                            vlevel6: l(.75, _, !0),
                            vlevel7: l(1, Te, !0)
                        },
                        linetoolfibspeedresistancefan: {
                            fillBackground: !0,
                            transparency: 80,
                            grid: {
                                color: "rgba(21, 56, 153, 0.8)",
                                linewidth: 1,
                                linestyle: k,
                                visible: !0
                            },
                            linewidth: C,
                            linestyle: k,
                            showTopLabels: !0,
                            showBottomLabels: !0,
                            showLeftLabels: !0,
                            showRightLabels: !0,
                            reverse: !1,
                            hlevel1: l(0, Te, !0),
                            hlevel2: l(.25, we, !0),
                            hlevel3: l(.382, G, !0),
                            hlevel4: l(.5, ye, !0),
                            hlevel5: l(.618, ge, !0),
                            hlevel6: l(.75, _, !0),
                            hlevel7: l(1, Te, !0),
                            vlevel1: l(0, Te, !0),
                            vlevel2: l(.25, we, !0),
                            vlevel3: l(.382, G, !0),
                            vlevel4: l(.5, ye, !0),
                            vlevel5: l(.618, ge, !0),
                            vlevel6: l(.75, _, !0),
                            vlevel7: l(1, Te, !0)
                        },
                        linetoolfibretracement: {
                            showCoeffs: !0,
                            showPrices: !0,
                            fillBackground: !0,
                            transparency: 80,
                            extendLines: !1,
                            extendLinesLeft: !1,
                            horzLabelsAlign: "left",
                            vertLabelsAlign: "middle",
                            showText: !0,
                            horzTextAlign: "center",
                            vertTextAlign: "middle",
                            reverse: !1,
                            coeffsAsPercents: !1,
                            fibLevelsBasedOnLogScale: !1,
                            labelFontSize: 12,
                            trendline: {
                                visible: !0,
                                color: Te,
                                linewidth: C,
                                linestyle: A
                            },
                            levelsStyle: {
                                linewidth: C,
                                linestyle: k
                            },
                            level1: l(0, Te, !0, !0),
                            level2: l(.236, X, !0, !0),
                            level3: l(.382, we, !0, !0),
                            level4: l(.5, ye, !0, !0),
                            level5: l(.618, ge, !0, !0),
                            level6: l(.786, G, !0, !0),
                            level7: l(1, Te, !0, !0),
                            level8: l(1.618, _, !0, !0),
                            level9: l(2.618, X, !0, !0),
                            level10: l(3.618, le, !0, !0),
                            level11: l(4.236, ae, !0, !0),
                            level12: l(1.272, we, !1, !0),
                            level13: l(1.414, X, !1, !0),
                            level16: l(2, ge, !1, !0),
                            level14: l(2.272, we, !1, !0),
                            level15: l(2.414, ye, !1, !0),
                            level17: l(3, G, !1, !0),
                            level18: l(3.272, Te, !1, !0),
                            level19: l(3.414, _, !1, !0),
                            level20: l(4, X, !1, !0),
                            level21: l(4.272, le, !1, !0),
                            level22: l(4.414, ae, !1, !0),
                            level23: l(4.618, we, !1, !0),
                            level24: l(4.764, ge, !1, !0)
                        },
                        linetoolfibchannel: {
                            showCoeffs: !0,
                            showPrices: !0,
                            fillBackground: !0,
                            transparency: 80,
                            extendLeft: !1,
                            extendRight: !1,
                            horzLabelsAlign: "left",
                            vertLabelsAlign: "middle",
                            coeffsAsPercents: !1,
                            labelFontSize: 12,
                            levelsStyle: {
                                linewidth: C,
                                linestyle: k
                            },
                            level1: l(0, Te, !0),
                            level2: l(.236, X, !0),
                            level3: l(.382, we, !0),
                            level4: l(.5, ye, !0),
                            level5: l(.618, ge, !0),
                            level6: l(.786, G, !0),
                            level7: l(1, Te, !0),
                            level8: l(1.618, _, !0),
                            level9: l(2.618, X, !0),
                            level10: l(3.618, le, !0),
                            level11: l(4.236, ae, !0),
                            level12: l(1.272, we, !1),
                            level13: l(1.414, X, !1),
                            level16: l(2, ge, !1),
                            level14: l(2.272, we, !1),
                            level15: l(2.414, ye, !1),
                            level17: l(3, G, !1),
                            level18: l(3.272, Te, !1),
                            level19: l(3.414, _, !1),
                            level20: l(4, X, !1),
                            level21: l(4.272, le, !1),
                            level22: l(4.414, ae, !1),
                            level23: l(4.618, we, !1),
                            level24: l(4.764, ge, !1)
                        },
                        linetoolprojection: {
                            showCoeffs: !0,
                            fillBackground: !0,
                            transparency: 80,
                            color1: O,
                            color2: te,
                            linewidth: C,
                            trendline: {
                                visible: !0,
                                color: Pe,
                                linestyle: k
                            },
                            level1: p(1, "#808080", !0)
                        },
                        linetool5pointspattern: {
                            color: _,
                            textcolor: D,
                            fillBackground: !0,
                            backgroundColor: _,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            transparency: 85,
                            linewidth: C
                        },
                        linetoolcypherpattern: {
                            color: _,
                            textcolor: D,
                            fillBackground: !0,
                            backgroundColor: _,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            transparency: 85,
                            linewidth: C
                        },
                        linetooltrianglepattern: {
                            color: F,
                            textcolor: D,
                            fillBackground: !0,
                            backgroundColor: F,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            transparency: 85,
                            linewidth: C
                        },
                        linetoolabcd: {
                            color: ge,
                            textcolor: D,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            linewidth: C
                        },
                        linetoolthreedrivers: {
                            color: F,
                            textcolor: D,
                            fillBackground: !0,
                            backgroundColor: "rgba(149, 40, 204, 0.5)",
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            transparency: 50,
                            linewidth: C
                        },
                        linetoolheadandshoulders: {
                            color: ge,
                            textcolor: D,
                            fillBackground: !0,
                            backgroundColor: ge,
                            fontsize: 12,
                            bold: !1,
                            italic: !1,
                            transparency: 85,
                            linewidth: C
                        },
                        linetoolfibwedge: {
                            showCoeffs: !0,
                            fillBackground: !0,
                            transparency: 80,
                            trendline: {
                                visible: !0,
                                color: "#808080",
                                linewidth: C,
                                linestyle: k
                            },
                            level1: p(.236, X, !0),
                            level2: p(.382, we, !0),
                            level3: p(.5, ye, !0),
                            level4: p(.618, ge, !0),
                            level5: p(.786, G, !0),
                            level6: p(1, Te, !0),
                            level7: p(1.618, _, !1),
                            level8: p(2.618, X, !1),
                            level9: p(3.618, F, !1),
                            level10: p(4.236, ae, !1),
                            level11: p(4.618, ae, !1)
                        },
                        linetoolfibcircles: {
                            showCoeffs: !0,
                            fillBackground: !0,
                            transparency: 80,
                            coeffsAsPercents: !1,
                            trendline: {
                                visible: !0,
                                color: Te,
                                linewidth: C,
                                linestyle: A
                            },
                            level1: p(.236, X, !0),
                            level2: p(.382, we, !0),
                            level3: p(.5, ge, !0),
                            level4: p(.618, ye, !0),
                            level5: p(.786, G, !0),
                            level6: p(1, Te, !0),
                            level7: p(1.618, _, !0),
                            level8: p(2.618, ae, !0),
                            level9: p(3.618, _, !0),
                            level10: p(4.236, ae, !0),
                            level11: p(4.618, X, !0)
                        },
                        linetoolfibspeedresistancearcs: {
                            showCoeffs: !0,
                            fillBackground: !0,
                            transparency: 80,
                            fullCircles: !1,
                            trendline: {
                                visible: !0,
                                color: Te,
                                linewidth: C,
                                linestyle: A
                            },
                            level1: p(.236, X, !0),
                            level2: p(.382, we, !0),
                            level3: p(.5, ge, !0),
                            level4: p(.618, ye, !0),
                            level5: p(.786, G, !0),
                            level6: p(1, Te, !0),
                            level7: p(1.618, _, !0),
                            level8: p(2.618, ae, !0),
                            level9: p(3.618, _, !0),
                            level10: p(4.236, ae, !0),
                            level11: p(4.618, X, !0)
                        },
                        linetooltrendbasedfibextension: {
                            showCoeffs: !0,
                            showPrices: !0,
                            fillBackground: !0,
                            transparency: 80,
                            extendLines: !1,
                            extendLinesLeft: !1,
                            horzLabelsAlign: "left",
                            vertLabelsAlign: "middle",
                            showText: !0,
                            horzTextAlign: "center",
                            vertTextAlign: "middle",
                            reverse: !1,
                            coeffsAsPercents: !1,
                            fibLevelsBasedOnLogScale: !1,
                            labelFontSize: 12,
                            trendline: {
                                visible: !0,
                                color: Te,
                                linewidth: C,
                                linestyle: A
                            },
                            levelsStyle: {
                                linewidth: C,
                                linestyle: k
                            },
                            level1: l(0, Te, !0, !0),
                            level2: l(.236, X, !0, !0),
                            level3: l(.382, we, !0, !0),
                            level4: l(.5, ye, !0, !0),
                            level5: l(.618, ge, !0, !0),
                            level6: l(.786, G, !0, !0),
                            level7: l(1, Te, !0, !0),
                            level8: l(1.618, _, !0, !0),
                            level9: l(2.618, X, !0, !0),
                            level10: l(3.618, le, !0, !0),
                            level11: l(4.236, ae, !0, !0),
                            level12: l(1.272, we, !1, !0),
                            level13: l(1.414, X, !1, !0),
                            level16: l(2, ge, !1, !0),
                            level14: l(2.272, we, !1, !0),
                            level15: l(2.414, ye, !1, !0),
                            level17: l(3, G, !1, !0),
                            level18: l(3.272, Te, !1, !0),
                            level19: l(3.414, _, !1, !0),
                            level20: l(4, X, !1, !0),
                            level21: l(4.272, le, !1, !0),
                            level22: l(4.414, ae, !1, !0),
                            level23: l(4.618, we, !1, !0),
                            level24: l(4.764, ge, !1, !0)
                        },
                        linetooltrendbasedfibtime: {
                            showCoeffs: !0,
                            fillBackground: !0,
                            transparency: 80,
                            horzLabelsAlign: "right",
                            vertLabelsAlign: "bottom",
                            trendline: {
                                visible: !0,
                                color: Te,
                                linewidth: C,
                                linestyle: A
                            },
                            level1: p(0, Te, !0),
                            level2: p(.382, X, !0),
                            level3: p(.5, pe, !1),
                            level4: p(.618, ye, !0),
                            level5: p(1, ge, !0),
                            level6: p(1.382, G, !0),
                            level7: p(1.618, Te, !0),
                            level8: p(2, _, !0),
                            level9: p(2.382, ae, !0),
                            level10: p(2.618, le, !0),
                            level11: p(3, F, !0)
                        },
                        linetoolschiffpitchfork: {
                            fillBackground: !0,
                            transparency: 80,
                            style: g.Schiff,
                            median: {
                                visible: !0,
                                color: X,
                                linewidth: C,
                                linestyle: k
                            },
                            extendLines: !1,
                            level0: p(.25, be, !1),
                            level1: p(.382, pe, !1),
                            level2: p(.5, ge, !0),
                            level3: p(.618, ge, !1),
                            level4: p(.75, G, !1),
                            level5: p(1, _, !0),
                            level6: p(1.5, le, !1),
                            level7: p(1.75, ae, !1),
                            level8: p(2, J, !1)
                        },
                        linetoolschiffpitchfork2: {
                            fillBackground: !0,
                            transparency: 80,
                            style: g.Schiff2,
                            median: {
                                visible: !0,
                                color: X,
                                linewidth: C,
                                linestyle: k
                            },
                            extendLines: !1,
                            level0: p(.25, be, !1),
                            level1: p(.382, pe, !1),
                            level2: p(.5, ge, !0),
                            level3: p(.618, ge, !1),
                            level4: p(.75, G, !1),
                            level5: p(1, _, !0),
                            level6: p(1.5, le, !1),
                            level7: p(1.75, ae, !1),
                            level8: p(2, J, !1)
                        },
                        linetoolinsidepitchfork: {
                            fillBackground: !0,
                            transparency: 80,
                            style: g.Inside,
                            median: {
                                visible: !0,
                                color: X,
                                linewidth: C,
                                linestyle: k
                            },
                            extendLines: !1,
                            level0: p(.25, be, !1),
                            level1: p(.382, pe, !1),
                            level2: p(.5, ge, !0),
                            level3: p(.618, ge, !1),
                            level4: p(.75, G, !1),
                            level5: p(1, _, !0),
                            level6: p(1.5, le, !1),
                            level7: p(1.75, ae, !1),
                            level8: p(2, J, !1)
                        },
                        linetoolregressiontrend: {
                            linewidth: 1,
                            linestyle: k,
                            styles: {
                                upLine: {
                                    display: v.All,
                                    color: R,
                                    linestyle: k,
                                    linewidth: C
                                },
                                downLine: {
                                    display: v.All,
                                    color: R,
                                    linestyle: k,
                                    linewidth: C
                                },
                                baseLine: {
                                    display: v.All,
                                    color: Q,
                                    linestyle: A,
                                    linewidth: 1
                                },
                                extendLines: !1,
                                showPearsons: !0,
                                transparency: 70
                            }
                        }
                    }, _e(TradingView.defaultProperties.chartproperties), Ee()
                }
                if (void 0 === TradingView.defaultProperties["study_MA@tv-basicstudies"] && (TradingView.defaultProperties["study_MA@tv-basicstudies"] = {
                        description: "Moving Average",
                        shortDescription: "MA",
                        inputs: {
                            length: 9,
                            source: "close"
                        },
                        styles: {
                            MovAvg: {
                                display: v.All,
                                color: _,
                                linestyle: k,
                                linewidth: 1,
                                plottype: y.Line,
                                histogramBase: 0,
                                title: "MA"
                            }
                        }
                    }), void 0 === TradingView.defaultProperties["study_PivotPointsHighLow@tv-basicstudies"] && (TradingView.defaultProperties["study_PivotPointsHighLow@tv-basicstudies"] = {
                        fontsize: 10,
                        borderColor: _,
                        backColor: I,
                        textColor: ke
                    }), void 0 === TradingView.defaultProperties["study_PivotPointsStandard@tv-basicstudies"]) {
                    var Oe = !0;
                    TradingView.defaultProperties["study_PivotPointsStandard@tv-basicstudies"] = {
                        _hardCodedDefaultsVersion: 1,
                        fontsize: 11,
                        levelsStyle: {
                            showLabels: !0,
                            visibility: {
                                P: Oe,
                                "S1/R1": Oe,
                                "S2/R2": Oe,
                                "S3/R3": Oe,
                                "S4/R4": Oe,
                                "S5/R5": Oe
                            },
                            colors: {
                                P: Se,
                                "S1/R1": Se,
                                "S2/R2": Se,
                                "S3/R3": Se,
                                "S4/R4": Se,
                                "S5/R5": Se
                            },
                            widths: {
                                P: 1,
                                "S1/R1": 1,
                                "S2/R2": 1,
                                "S3/R3": 1,
                                "S4/R4": 1,
                                "S5/R5": 1
                            }
                        }
                    }
                }
                void 0 === TradingView.defaultProperties["study_ZigZag@tv-basicstudies"] && (TradingView.defaultProperties["study_ZigZag@tv-basicstudies"] = {
                    color: _,
                    linewidth: 2
                });
                const Ne = {
                    styles: {
                        splitByBlocks: !1
                    },
                    graphics: {
                        tpoLevels: {
                            tpo: {
                                tpoPoc: {
                                    color: ""
                                },
                                tpoPoorHigh: {
                                    color: ""
                                },
                                tpoPoorLow: {
                                    color: ""
                                },
                                tpoSingleprints: {
                                    color: ""
                                },
                                tpoVah: {
                                    color: ""
                                },
                                tpoVal: {
                                    color: ""
                                },
                                volumePoc: {
                                    color: ""
                                },
                                volumeVah: {
                                    color: ""
                                },
                                volumeVal: {
                                    color: ""
                                }
                            }
                        },
                        tpoVolumeRows: {
                            tpo: {
                                valuesColor: "",
                                colors: {
                                    nonVa: "",
                                    va: ""
                                }
                            }
                        }
                    }
                };

                function ze(e) {
                    const o = {
                        styles: {
                            developingPoc: {
                                color: ""
                            },
                            developingVAHigh: {
                                color: ""
                            },
                            developingVALow: {
                                color: ""
                            }
                        },
                        graphics: {
                            horizlines: {
                                pocLines: {
                                    color: ""
                                },
                                vahLines: {
                                    color: ""
                                },
                                valLines: {
                                    color: ""
                                }
                            },
                            hhists: {
                                histBars2: {
                                    colors: ["", ""],
                                    valuesColor: ""
                                },
                                histBarsVA: {
                                    colors: ["", ""],
                                    valuesColor: ""
                                }
                            }
                        }
                    };
                    return e && (o.graphics.polygons = {
                        histBoxBg: {
                            color: ""
                        }
                    }), o
                }
                void 0 === TradingView.defaultProperties["study_TPOPeriodic@tv-volumebyprice"] && (TradingView.defaultProperties["study_TPOPeriodic@tv-volumebyprice"] = Ne), void 0 === TradingView.defaultProperties["study_TPOSessions@tv-volumebyprice"] && (TradingView.defaultProperties["study_TPOSessions@tv-volumebyprice"] = Ne), void 0 === TradingView.defaultProperties["study_VbPSessions@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPSessions@tv-volumebyprice"] = ze(!0)), void 0 === TradingView.defaultProperties["study_VbPSessionsRoughDetailed@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPSessionsRoughDetailed@tv-volumebyprice"] = ze(!0)), void 0 === TradingView.defaultProperties["study_VbPPeriodic@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPPeriodic@tv-volumebyprice"] = ze(!0)), void 0 === TradingView.defaultProperties["study_VbPVisible@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPVisible@tv-volumebyprice"] = ze(!1));
                const Me = {
                    styles: {
                        developingPoc: {
                            color: ""
                        },
                        developingVAHigh: {
                            color: ""
                        },
                        developingVALow: {
                            color: ""
                        }
                    },
                    graphics: {
                        hhists: {
                            histBars2: {
                                colors: ["", ""],
                                valuesColor: ""
                            },
                            histBarsVA: {
                                colors: ["", ""],
                                valuesColor: ""
                            }
                        },
                        horizlines: {
                            pocLines: {
                                color: ""
                            },
                            vahLines: {
                                color: ""
                            },
                            valLines: {
                                color: ""
                            }
                        },
                        polygons: {
                            histBoxBg: {
                                color: ""
                            }
                        }
                    }
                };
                if (void 0 === TradingView.defaultProperties["study_VbPFixed@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPFixed@tv-volumebyprice"] = Me), void 0 === TradingView.defaultProperties["study_VbPFixed@tv-basicstudies"] && (TradingView.defaultProperties["study_VbPFixed@tv-basicstudies"] = Me), void 0 === TradingView.defaultProperties.linetoolanchoredvp && (TradingView.defaultProperties.linetoolanchoredvp = ze(!0)),
                    void 0 === TradingView.defaultProperties["study_VbPAutoAnchored@tv-volumebyprice"] && (TradingView.defaultProperties["study_VbPAutoAnchored@tv-volumebyprice"] = ze(!0)), void 0 === TradingView.defaultProperties["study_ElliottWave@tv-basicstudies"] && (TradingView.defaultProperties["study_ElliottWave@tv-basicstudies"] = {
                        inputs: {},
                        level0: o(Y, !1),
                        level1: o("#008000", !1),
                        level2: o("#0000ff", !1),
                        level3: o("#ff00ff", !1),
                        level4: o("#0080ff", !0),
                        level5: o(Y, !0),
                        level6: o("#008000", !0),
                        level7: o("#0000ff", !0),
                        level8: o("#ff00ff", !0)
                    }), void 0 === TradingView.defaultProperties["study_LinearRegression@tv-basicstudies"] && (TradingView.defaultProperties["study_LinearRegression@tv-basicstudies"] = {
                        styles: {
                            upLine: {
                                display: v.All,
                                color: R,
                                linestyle: k,
                                linewidth: 1
                            },
                            downLine: {
                                display: v.All,
                                color: R,
                                linestyle: k,
                                linewidth: 1
                            },
                            baseLine: {
                                display: v.All,
                                color: Q,
                                linestyle: k,
                                linewidth: 1
                            },
                            extendLines: !0,
                            showPearsons: !0,
                            backgroundColor: "rgba(153, 21, 21, 0.3)",
                            transparency: 70
                        }
                    }), void 0 === TradingView.defaultProperties["study_Compare@tv-basicstudies"] && (TradingView.defaultProperties["study_Compare@tv-basicstudies"] = {
                        minTick: "default"
                    }), void 0 === TradingView.defaultProperties["study_Overlay@tv-basicstudies"]) {
                    TradingView.defaultProperties["study_Overlay@tv-basicstudies"] = {
                        style: u.STYLE_LINE,
                        allowExtendTimeScale: !1,
                        showPriceLine: !1,
                        minTick: "default",
                        candleStyle: {
                            upColor: ue,
                            downColor: ne,
                            drawWick: !0,
                            drawBorder: !0,
                            drawBody: !0,
                            borderColor: "#378658",
                            borderUpColor: ue,
                            borderDownColor: ne,
                            wickColor: "#737375",
                            wickUpColor: ue,
                            wickDownColor: ne,
                            barColorsOnPrevClose: !1
                        },
                        hollowCandleStyle: {
                            upColor: ue,
                            downColor: ne,
                            drawWick: !0,
                            drawBorder: !0,
                            drawBody: !0,
                            borderColor: "#378658",
                            borderUpColor: ue,
                            borderDownColor: ne,
                            wickColor: "#737375",
                            wickUpColor: ue,
                            wickDownColor: ne,
                            barColorsOnPrevClose: !1
                        },
                        barStyle: {
                            upColor: ue,
                            downColor: ne,
                            barColorsOnPrevClose: !1,
                            dontDrawOpen: !1,
                            thinBars: !0
                        },
                        lineStyle: {
                            color: me,
                            linestyle: k,
                            linewidth: 2,
                            priceSource: "close"
                        },
                        lineWithMarkersStyle: {
                            color: me,
                            linestyle: k,
                            linewidth: 2,
                            priceSource: "close"
                        },
                        steplineStyle: {
                            color: me,
                            linestyle: k,
                            linewidth: 2,
                            priceSource: "close"
                        },
                        areaStyle: {
                            color1: _,
                            color2: _,
                            linecolor: _,
                            linestyle: k,
                            linewidth: 2,
                            priceSource: "close",
                            transparency: 95
                        },
                        baselineStyle: {
                            baselineColor: Le,
                            topFillColor1: De,
                            topFillColor2: De,
                            bottomFillColor1: K,
                            bottomFillColor2: K,
                            topLineColor: xe,
                            bottomLineColor: Z,
                            topLineWidth: 2,
                            bottomLineWidth: 2,
                            priceSource: "close",
                            transparency: 50,
                            baseLevelPercentage: 50
                        },
                        hiloStyle: {
                            color: _,
                            showBorders: !0,
                            borderColor: _,
                            showLabels: !0,
                            labelColor: _,
                            drawBody: !0
                        },
                        columnStyle: {
                            upColor: n(ge, 50),
                            downColor: n(X, 50),
                            barColorsOnPrevClose: !0,
                            priceSource: "close",
                            baselinePosition: "bottom"
                        },
                        hlcAreaStyle: {
                            highLineVisible: !0,
                            highLineColor: G,
                            highLineStyle: k,
                            highLineWidth: 2,
                            lowLineVisible: !0,
                            lowLineColor: ae,
                            lowLineStyle: k,
                            lowLineWidth: 2,
                            closeLineColor: _,
                            closeLineStyle: k,
                            closeLineWidth: 2,
                            highCloseFillColor: U,
                            closeLowFillColor: ce
                        },
                        hlcBarsStyle: {
                            color: _,
                            barColorsOnPrevClose: !1,
                            thinBars: !0
                        },
                        styles: {
                            open: {
                                display: v.All,
                                color: Y,
                                linestyle: k,
                                linewidth: 1,
                                plottype: y.Line,
                                histogramBase: 0
                            },
                            high: {
                                display: v.All,
                                color: Y,
                                linestyle: k,
                                linewidth: 1,
                                plottype: y.Line,
                                histogramBase: 0
                            },
                            low: {
                                display: v.All,
                                color: Y,
                                linestyle: k,
                                linewidth: 1,
                                plottype: y.Line,
                                histogramBase: 0
                            },
                            close: {
                                display: v.All,
                                color: Y,
                                linestyle: k,
                                linewidth: 1,
                                plottype: y.Line,
                                histogramBase: 0
                            }
                        }
                    }
                }
                for (var Fe = e.split("."), We = TradingView.defaultProperties, Ge = 0; Ge < Fe.length; Ge++) We && (We = We[Fe[Ge]]);
                return null != We ? r(We) : {}
            };

            function Ie(e, o, l, r, t) {
                if (r)
                    for (var i in r) {
                        var n = i.split("."),
                            a = c(n[0]),
                            s = void 0 !== t && t === n[0];
                        0 !== n.length && s && (a = c((n = n.slice(1))[0])), 0 !== n.length && e.hasOwnProperty(a) ? d(e, n, r[i]) || u(i) : s && u(i)
                    }

                function c(e) {
                    return o && o[e] ? o[e] : e
                }

                function d(e, o, l, r) {
                    var t = c(o[0]);
                    return !!e.hasOwnProperty(t) && (o.length > 1 ? d(e[t], o.slice(1), l) : (e[t] && e[t].setValue ? e[t].setValue(l) : e[t] = l, !0))
                }

                function u(e) {
                    l || x.logWarn("Path `" + e + "` does not exist.")
                }
            }

            function _e(e, o, l, r) {
                window.__defaultsOverrides && Ie(e, o, l, window.__defaultsOverrides, r)
            }

            function Re(e, o) {
                window.__settingsOverrides && Ie(e, null, !1, window.__settingsOverrides, o)
            }

            function Ee() {
                var e = /^linetool.+/;
                Object.keys(TradingView.defaultProperties).forEach((function(o) {
                    e.test(o) && _e(TradingView.defaultProperties[o], null, !1, o)
                }))
            }

            function Oe(e, o) {
                return o ? function(e, o) {
                    var l = Ve(e);
                    if (!window._UNIT_TESTS) {
                        var i = r(TVSettings.getJSON(e, null));
                        if (function(e) {
                                var o = new Set(["linetoolregressiontrend"]);
                                return e.startsWith("study_") || o.has(e)
                            }(e) && i && function(e) {
                                if (!e) return !1;
                                e = e.toString();
                                var o = new RegExp("\\d+").exec(e),
                                    l = null !== o && o[0] === e;
                                return l
                            }(i.version)) {
                            var n = i.inputs,
                                a = o.updateStudyInputs(i.id, i.version, "last", n, null);
                            i.inputs = a, i = o.updateStudyState(i, i)
                        }
                        t(l, i), Re(l, e)
                    }
                    return l
                }(e, o) : function(e) {
                    var o = Ve(e);
                    if (!window._UNIT_TESTS) {
                        var l = r(TVSettings.getJSON(e, null));
                        if (l) {
                            t(o, l);
                            const r = e.split(".");
                            Re(o, void 0 === r[1] ? e : r[1])
                        }
                    }
                    return o
                }(e)
            }
            Oe.create = function(e, o) {
                if (o) {
                    var l = Ve(e);
                    TradingView.defaultProperties[e] = t(o, l)
                }
            }, Oe.remove = function(e) {
                TradingView.defaultProperties[e] = void 0
            }, TradingView.saveDefaults = function(e, o) {
                void 0 === o ? TVSettings.remove(e) : TVSettings.setJSON(e, o)
            }, TradingView.factoryDefaults = Ve, window.applyDefaultOverridesToLinetools = Ee, window.applyDefaultsOverrides = _e, window.applyPropertiesOverrides = Ie, window.defaults = Oe, o.applyDefaultsOverrides = _e, o.applyPropertiesOverrides = Ie, o.defaults = Oe, o.factoryDefaults = Ve, o.saveDefaults = TradingView.saveDefaults, o.createDefaults = Oe.create, o.removeDefaults = Oe.remove
        },
        272938: (e, o, l) => {
            var r, t;
            l.d(o, {
                    CustomSourceLayer: () => n,
                    PlDisplay: () => r,
                    RecalcVisibleRangeStudiesReason: () => a,
                    TradedGroupHorizontalAlignment: () => t,
                    tradingPreferencesDefault: () => i
                }),
                function(e) {
                    e[e.Money = 0] = "Money", e[e.Pips = 1] = "Pips", e[e.Percentage = 2] = "Percentage"
                }(r || (r = {})),
                function(e) {
                    e[e.Left = 0] = "Left", e[e.Center = 1] = "Center", e[e.Right = 2] = "Right"
                }(t || (t = {}));
            const i = {
                showPositions: !1,
                positionPL: {
                    visibility: !1,
                    display: r.Money
                },
                bracketsPL: {
                    visibility: !1,
                    display: r.Money
                },
                showOrders: !1,
                showExecutions: !1,
                showExecutionsLabels: !1,
                showReverse: !1,
                extendLeft: !1,
                lineLength: 0,
                horizontalAlignment: t.Right,
                lineWidth: 0,
                lineStyle: 0
            };
            var n, a;
            ! function(e) {
                e[e.Background = 0] = "Background", e[e.Foreground = 1] = "Foreground", e[e.Topmost = 2] = "Topmost"
            }(n || (n = {})),
            function(e) {
                e[e.ViewportChangeUserAction = 0] = "ViewportChangeUserAction", e[e.DataUpdate = 1] = "DataUpdate", e[e.SeriesRestart = 2] = "SeriesRestart", e[e.SeriesCompleted = 3] = "SeriesCompleted", e[e.StudyCreation = 4] = "StudyCreation"
            }(a || (a = {}))
        },
        107096: (e, o, l) => {
            var r;
            l.d(o, {
                    LineToolBarsPatternMode: () => r
                }),
                function(e) {
                    e[e.Bars = 0] = "Bars", e[e.Line = 1] = "Line", e[e.OpenClose = 2] = "OpenClose", e[e.LineOpen = 3] = "LineOpen", e[e.LineHigh = 4] = "LineHigh", e[e.LineLow = 5] = "LineLow", e[e.LineHL2 = 6] = "LineHL2"
                }(r || (r = {}))
        },
        920553: (e, o, l) => {
            l.d(o, {
                DEFAULT_LINE_TOOL_LINE_WIDTH: () => r
            });
            const r = 2
        },
        959563: (e, o, l) => {
            var r;
            l.d(o, {
                    LineToolPitchforkStyle: () => r
                }),
                function(e) {
                    e[e.Original = 0] = "Original", e[e.Schiff = 1] = "Schiff", e[e.Inside = 2] = "Inside", e[e.Schiff2 = 3] = "Schiff2"
                }(r || (r = {}))
        },
        590729: (e, o, l) => {
            var r;
            l.d(o, {
                    MagnetMode: () => r
                }),
                function(e) {
                    e[e.WeakMagnet = 0] = "WeakMagnet", e[e.StrongMagnet = 1] = "StrongMagnet"
                }(r || (r = {}))
        },
        346272: (e, o, l) => {
            var r;
            l.d(o, {
                    LineEnd: () => r
                }),
                function(e) {
                    e[e.Normal = 0] = "Normal", e[e.Arrow = 1] = "Arrow", e[e.Circle = 2] = "Circle"
                }(r || (r = {}))
        },
        398853: (e, o, l) => {
            var r;
            l.d(o, {
                    StatsPosition: () => r
                }),
                function(e) {
                    e[e.Left = 0] = "Left", e[e.Center = 1] = "Center", e[e.Right = 2] = "Right", e[e.Auto = 3] = "Auto"
                }(r || (r = {}))
        },
        980057: (e, o, l) => {
            var r;
            l.d(o, {
                    PriceAxisLastValueMode: () => r
                }),
                function(e) {
                    e[e.LastPriceAndPercentageValue = 0] = "LastPriceAndPercentageValue", e[e.LastValueAccordingToScale = 1] = "LastValueAccordingToScale"
                }(r || (r = {}))
        },
        173855: (e, o, l) => {
            l.d(o, {
                mainSeriesProperties: () => a
            });
            var r = l(257145),
                t = l(770885),
                i = l(866546),
                n = l(170562);
            const a = {
                style: 1,
                esdShowDividends: !0,
                esdShowSplits: !0,
                esdShowEarnings: !0,
                esdShowBreaks: !1,
                esdFlagSize: 2,
                showContinuousContractSwitches: !0,
                showContinuousContractSwitchesBreaks: !1,
                showFuturesContractExpiration: !0,
                showLastNews: !0,
                showCountdown: !0,
                bidAsk: {
                    visible: !1,
                    lineStyle: r.LINESTYLE_DOTTED,
                    lineWidth: 1
                },
                prePostMarket: {
                    visible: !0,
                    lineStyle: r.LINESTYLE_DOTTED,
                    lineWidth: 1
                },
                highLowAvgPrice: {
                    highLowPriceLinesVisible: !1,
                    highLowPriceLabelsVisible: !1,
                    averageClosePriceLineVisible: !1,
                    averageClosePriceLabelVisible: !1,
                    highLowPriceLinesWidth: 1,
                    averagePriceLineWidth: 1
                },
                visible: !0,
                showPriceLine: !0,
                priceLineWidth: 1,
                showPrevClosePriceLine: !1,
                prevClosePriceLineWidth: 1,
                minTick: "default",
                dividendsAdjustment: !1,
                backAdjustment: !1,
                settlementAsClose: !0,
                sessionId: "regular",
                sessVis: !1,
                statusViewStyle: {
                    fontSize: 16,
                    showExchange: !0,
                    showInterval: !0,
                    symbolTextSource: "description"
                },
                candleStyle: {
                    drawWick: !0,
                    drawBorder: !0,
                    barColorsOnPrevClose: !1,
                    drawBody: !0
                },
                volCandlesStyle: {
                    drawWick: !0,
                    drawBorder: !0,
                    barColorsOnPrevClose: !1,
                    drawBody: !0
                },
                hollowCandleStyle: {
                    drawWick: !0,
                    drawBorder: !0,
                    drawBody: !0
                },
                haStyle: {
                    drawWick: !0,
                    drawBorder: !0,
                    showRealLastPrice: !1,
                    barColorsOnPrevClose: !1,
                    inputs: {},
                    inputInfo: {},
                    drawBody: !0
                },
                barStyle: {
                    barColorsOnPrevClose: !1,
                    dontDrawOpen: !1,
                    thinBars: !0
                },
                hiloStyle: {
                    showBorders: !0,
                    showLabels: !0,
                    drawBody: !0
                },
                columnStyle: {
                    barColorsOnPrevClose: !0,
                    priceSource: "close",
                    baselinePosition: "bottom"
                },
                lineStyle: {
                    linestyle: r.LINESTYLE_SOLID,
                    linewidth: 2,
                    priceSource: "close"
                },
                tpoStyle: {
                    linestyle: r.LINESTYLE_SOLID,
                    linewidth: 2,
                    priceSource: "close",
                    styles: {
                        splitByBlocks: !1,
                        splitByBlocksMode: 0
                    },
                    tpo: {
                        showBlocks: !0,
                        showLetters: !0,
                        nonVaOpacity: 30
                    },
                    levels: {
                        showPOC: !0,
                        showPoorHigh: !1,
                        showPoorLow: !1,
                        showSingleprints: !1,
                        showVAH: !0,
                        showVAL: !0,
                        showMidpoint: !1,
                        showOpenPrice: !1,
                        showClosePrice: !1,
                        initialBalanceRange: {
                            levels: 2,
                            visible: !0
                        }
                    },
                    volumeProfile: {
                        visible: !0,
                        showValues: !1,
                        vah: {
                            visible: !1,
                            linestyle: t.LineStyle.Solid,
                            linewidth: 2
                        },
                        val: {
                            visible: !1,
                            linestyle: t.LineStyle.Solid,
                            linewidth: 2
                        },
                        poc: {
                            visible: !1,
                            linestyle: t.LineStyle.Solid,
                            linewidth: 2
                        },
                        placement: "left_to_right"
                    },
                    inputs: {
                        periodsNum: 1,
                        period: "Day",
                        blockSize: "30m",
                        rowSize: "Auto",
                        ticksPerRow: 10,
                        vaPercent: 70,
                        extendPoorHigh: !1,
                        extendPoorLow: !1,
                        extendPOC: !1,
                        extendTpoVah: !1,
                        extendTpoVal: !1,
                        extendVolumePoc: !1,
                        extendVolumeVah: !1,
                        extendVolumeVal: !1,
                        extendSingleprints: !1,
                        mergePoints: "[]"
                    },
                    summary: {
                        visible: !1,
                        belowSeries: !0,
                        infoBlocks: {
                            hlRange: {
                                visible: !1
                            },
                            pocPrice: {
                                visible: !0
                            },
                            rotationFactor: {
                                visible: !1
                            },
                            totalVolume: {
                                visible: !1
                            },
                            tpoCountAbovePoc: {
                                visible: !1
                            },
                            tpoCountBelowPoc: {
                                visible: !1
                            },
                            tpoCountTotal: {
                                visible: !1
                            },
                            vaRange: {
                                visible: !1
                            },
                            vahPrice: {
                                visible: !0
                            },
                            valPrice: {
                                visible: !0
                            },
                            initialBalanceHigh: {
                                visible: !0
                            },
                            initialBalanceLow: {
                                visible: !0
                            },
                            initialBalanceRange: {
                                visible: !0
                            }
                        }
                    }
                },
                svpStyle: {
                    inputs: {
                        profilesSessions: "All",
                        customSession: "0930-1600",
                        customSessionTZ: "Exchange",
                        volume: "Up/Down",
                        vaVolume: 70,
                        extendPocRight: !1,
                        extendVAHRight: !1,
                        extendVALRight: !1,
                        rowsLayout: "Number Of Rows",
                        rows: 24
                    },
                    volumeProfile: {
                        visible: !0,
                        showValues: !1,
                        placement: "left_to_right",
                        percentWidth: 100
                    },
                    vah: {
                        visible: !1,
                        linestyle: t.LineStyle.Solid,
                        linewidth: 2
                    },
                    val: {
                        visible: !1,
                        linestyle: t.LineStyle.Solid,
                        linewidth: 2
                    },
                    poc: {
                        visible: !0,
                        linestyle: t.LineStyle.Solid,
                        linewidth: 2
                    },
                    developingPoc: {
                        visible: !1,
                        linestyle: t.LineStyle.Solid,
                        linewidth: 1
                    },
                    developingVA: {
                        visible: !1,
                        linestyle: t.LineStyle.Solid,
                        linewidth: 1
                    }
                },
                lineWithMarkersStyle: {
                    linestyle: r.LINESTYLE_SOLID,
                    linewidth: 2,
                    priceSource: "close"
                },
                steplineStyle: {
                    linestyle: r.LINESTYLE_SOLID,
                    linewidth: 2,
                    priceSource: "close"
                },
                areaStyle: {
                    linestyle: r.LINESTYLE_SOLID,
                    linewidth: 2,
                    priceSource: "close"
                },
                hlcAreaStyle: {
                    highLineVisible: !0,
                    highLineStyle: r.LINESTYLE_SOLID,
                    highLineWidth: 2,
                    lowLineVisible: !0,
                    lowLineStyle: r.LINESTYLE_SOLID,
                    lowLineWidth: 2,
                    closeLineStyle: r.LINESTYLE_SOLID,
                    closeLineWidth: 2
                },
                priceAxisProperties: {
                    autoScale: !0,
                    autoScaleDisabled: !1,
                    lockScale: !1,
                    percentage: !1,
                    percentageDisabled: !1,
                    indexedTo100: !1,
                    log: !1,
                    logDisabled: !1,
                    isInverted: !1,
                    alignLabels: !0
                },
                renkoStyle: {
                    inputs: {
                        source: "close",
                        sources: "Close",
                        boxSize: 3,
                        style: "ATR",
                        atrLength: 14,
                        percentageLTP: 1,
                        wicks: !0
                    },
                    inputInfo: {
                        source: {
                            name: "Source"
                        },
                        sources: {
                            name: "Source"
                        },
                        boxSize: {
                            name: "Box size"
                        },
                        style: {
                            name: "Style"
                        },
                        atrLength: {
                            name: "ATR length"
                        },
                        percentageLTP: {
                            name: "Percentage"
                        },
                        wicks: {
                            name: "Wicks"
                        }
                    }
                },
                pbStyle: {
                    inputs: {
                        source: "close",
                        lb: 3
                    },
                    inputInfo: {
                        source: {
                            name: "Source"
                        },
                        lb: {
                            name: "Number of line"
                        }
                    }
                },
                kagiStyle: {
                    inputs: {
                        source: "close",
                        style: "ATR",
                        atrLength: 14,
                        percentageLTP: 1,
                        reversalAmount: 1
                    },
                    inputInfo: {
                        source: {
                            name: "Source"
                        },
                        style: {
                            name: "Style"
                        },
                        atrLength: {
                            name: "ATR length"
                        },
                        percentageLTP: {
                            name: "Percentage"
                        },
                        reversalAmount: {
                            name: "Reversal amount"
                        }
                    }
                },
                pnfStyle: {
                    inputs: {
                        sources: "Close",
                        reversalAmount: 3,
                        boxSize: 1,
                        style: "ATR",
                        atrLength: 14,
                        percentageLTP: 1,
                        oneStepBackBuilding: !1
                    },
                    inputInfo: {
                        sources: {
                            name: "Source"
                        },
                        boxSize: {
                            name: "Box size"
                        },
                        reversalAmount: {
                            name: "Reversal amount"
                        },
                        style: {
                            name: "Style"
                        },
                        atrLength: {
                            name: "ATR length"
                        },
                        percentageLTP: {
                            name: "Percentage"
                        },
                        oneStepBackBuilding: {
                            name: "One step back building"
                        }
                    }
                },
                baselineStyle: {
                    topLineWidth: 2,
                    bottomLineWidth: 2,
                    priceSource: "close",
                    transparency: 50,
                    baseLevelPercentage: 50
                },
                rangeStyle: {
                    barStyle: n.RangeBarStyle.Bars,
                    thinBars: !0,
                    inputs: {
                        range: 10,
                        phantomBars: !1
                    },
                    inputInfo: {
                        range: {
                            name: "Range"
                        },
                        phantomBars: {
                            name: "Phantom bars"
                        }
                    }
                },
                volFootprintStyle: {
                    drawWick: !0,
                    drawBorder: !0,
                    barColorsOnPrevClose: !1,
                    drawBody: !0,
                    deltaAdjust: !0,
                    showSummary: !0,
                    type: i.VolumeFootprintTypeValues.BuyAndSell,
                    displayMode: 0,
                    pointOfControl: !0,
                    imbalanceHighlight: {
                        visible: !0
                    },
                    inputs: {
                        rowSize: "Auto",
                        atrLength: 14,
                        imbalancePercent: 300,
                        ticksPerRow: 100,
                        showVA: !0,
                        vaPercent: 70,
                        calcStackedImbalance: !1,
                        stackedImbalanceCount: 3
                    }
                },
                hlcBarsStyle: {
                    barColorsOnPrevClose: !1,
                    thinBars: !0
                }
            }
        },
        170562: (e, o, l) => {
            l.d(o, {
                RangeBarStyle: () => w,
                areaStylePreferencesDefault: () => c,
                barStylePreferencesDefault: () => n,
                baselineStylePreferencesDefault: () => u,
                candleStylePreferencesDefault: () => t,
                columnStylePreferencesDefault: () => S,
                haStylePreferencesDefault: () => h,
                hiloStylePreferencesDefault: () => g,
                hlcAreaStylePreferencesDefault: () => d,
                hlcBarsStylePreferencesDefault: () => a,
                hollowCandlePreferencesStyleDefault: () => i,
                kagiStylePreferencesDefault: () => v,
                lineStyleDefault: () => s,
                pbStylePreferencesDefault: () => y,
                pnfStylePreferencesDefault: () => b,
                rangeStylePreferencesDefault: () => f,
                renkoStylePreferencesDefault: () => p
            });
            var r = l(660603);
            const t = {
                    upColor: "",
                    downColor: "",
                    drawWick: !1,
                    drawBorder: !1,
                    drawBody: !0,
                    borderColor: "",
                    borderUpColor: "",
                    borderDownColor: "",
                    wickColor: "",
                    wickUpColor: "",
                    wickDownColor: "",
                    barColorsOnPrevClose: !1
                },
                i = {
                    upColor: "",
                    downColor: "",
                    drawWick: !1,
                    drawBorder: !1,
                    drawBody: !0,
                    borderColor: "",
                    borderUpColor: "",
                    borderDownColor: "",
                    wickColor: "",
                    wickUpColor: "",
                    wickDownColor: ""
                },
                n = {
                    upColor: "",
                    downColor: "",
                    barColorsOnPrevClose: !1,
                    dontDrawOpen: !1,
                    thinBars: !0
                },
                a = {
                    color: "",
                    thinBars: !0
                },
                s = {
                    color: "",
                    linestyle: 0,
                    linewidth: 0,
                    colorType: r.ColorType.Gradient,
                    gradientStartColor: "",
                    gradientEndColor: ""
                },
                c = {
                    color1: "",
                    color2: "",
                    linecolor: "",
                    linestyle: 0,
                    linewidth: 0,
                    transparency: 0
                },
                d = {
                    highLineVisible: !0,
                    highLineColor: "",
                    highLineStyle: 0,
                    highLineWidth: 0,
                    lowLineVisible: !0,
                    lowLineColor: "",
                    lowLineStyle: 0,
                    lowLineWidth: 0,
                    closeLineColor: "",
                    closeLineStyle: 0,
                    closeLineWidth: 0,
                    highCloseFillColor: "",
                    closeLowFillColor: ""
                },
                u = {
                    topFillColor1: "",
                    topFillColor2: "",
                    bottomFillColor1: "",
                    bottomFillColor2: "",
                    topLineColor: "",
                    bottomLineColor: "",
                    baselineColor: "",
                    topLineWidth: 0,
                    bottomLineWidth: 0,
                    transparency: 0,
                    baseLevelPercentage: 0
                },
                g = {
                    color: "",
                    showBorders: !1,
                    borderColor: "",
                    showLabels: !1,
                    labelColor: "",
                    drawBody: !0
                },
                h = {
                    upColor: "",
                    downColor: "",
                    drawWick: !1,
                    drawBorder: !1,
                    drawBody: !0,
                    borderColor: "",
                    borderUpColor: "",
                    borderDownColor: "",
                    wickColor: "",
                    wickUpColor: "",
                    wickDownColor: "",
                    showRealLastPrice: !1,
                    barColorsOnPrevClose: !1,
                    inputs: {}
                },
                p = {
                    upColor: "",
                    downColor: "",
                    borderUpColor: "",
                    borderDownColor: "",
                    upColorProjection: "",
                    downColorProjection: "",
                    borderUpColorProjection: "",
                    borderDownColorProjection: "",
                    wickUpColor: "",
                    wickDownColor: "",
                    inputs: {
                        boxSize: 0,
                        style: "",
                        atrLength: 0,
                        percentageLTP: 0,
                        wicks: !1,
                        sources: "",
                        source: ""
                    }
                },
                y = {
                    upColor: "",
                    downColor: "",
                    borderUpColor: "",
                    borderDownColor: "",
                    upColorProjection: "",
                    downColorProjection: "",
                    borderUpColorProjection: "",
                    borderDownColorProjection: "",
                    inputs: {
                        source: "",
                        lb: 0
                    }
                },
                v = {
                    upColor: "",
                    downColor: "",
                    upColorProjection: "",
                    downColorProjection: "",
                    inputs: {
                        style: "",
                        atrLength: 0,
                        percentageLTP: 0,
                        reversalAmount: 0
                    }
                },
                b = {
                    upColor: "",
                    downColor: "",
                    upColorProjection: "",
                    downColorProjection: "",
                    inputs: {
                        reversalAmount: 0,
                        boxSize: 0,
                        style: "",
                        atrLength: 0,
                        percentageLTP: 0,
                        oneStepBackBuilding: !1,
                        sources: "Close"
                    }
                };
            var w;
            ! function(e) {
                e[e.Bars = 0] = "Bars", e[e.Candles = 1] = "Candles"
            }(w || (w = {}));
            const f = {
                    barStyle: 0,
                    upColor: "",
                    downColor: "",
                    upColorProjection: "",
                    downColorProjection: "",
                    thinBars: !1,
                    candlesUpColor: "",
                    candlesDownColor: "",
                    candlesBorderUpColor: "",
                    candlesBorderDownColor: "",
                    candlesWickUpColor: "",
                    candlesWickDownColor: "",
                    inputs: {
                        range: 0,
                        phantomBars: !1
                    }
                },
                S = {
                    upColor: "",
                    downColor: "",
                    barColorsOnPrevClose: !1,
                    baselinePosition: "bottom"
                }
        },
        403525: (e, o, l) => {
            l.d(o, {
                sessionsPreferencesDefault: () => t
            });
            var r = l(790188);
            const t = {
                sessionHighlight: {
                    backgrounds: {
                        preMarket: {
                            color: "#FF9800",
                            transparency: 92
                        },
                        postMarket: {
                            color: r.colorsPalette["color-tv-blue-500"],
                            transparency: 92
                        },
                        electronic: {
                            color: r.colorsPalette["color-tv-blue-500"],
                            transparency: 92
                        },
                        outOfSession: {
                            color: r.colorsPalette["color-tv-blue-500"],
                            transparency: 92
                        }
                    },
                    vertlines: {
                        sessBreaks: {
                            color: "#4985e7",
                            style: 2,
                            visible: !1,
                            width: 1
                        }
                    }
                }
            }
        },
        171048: (e, o, l) => {
            function r(e) {
                if (e < 0) throw new Error("TimePointIndexIndex should be non-negative integer");
                return e
            }
            l.d(o, {
                ensureTimePointIndexIndex: () => r
            })
        },
        770885: (e, o, l) => {
            var r, t, i, n;
            l.d(o, {
                    HAlign: () => t,
                    LineStyle: () => n,
                    MarkLocation: () => r
                }),
                function(e) {
                    e.AboveBar = "AboveBar", e.BelowBar = "BelowBar", e.Top = "Top", e.Bottom = "Bottom", e.Right = "Right", e.Left = "Left", e.Absolute = "Absolute", e.AbsoluteUp = "AbsoluteUp", e.AbsoluteDown = "AbsoluteDown"
                }(r || (r = {})),
                function(e) {
                    e.Left = "left", e.Center = "center", e.Right = "right"
                }(t || (t = {})),
                function(e) {
                    e.Top = "top", e.Middle = "middle", e.Bottom = "bottom"
                }(i || (i = {})),
                function(e) {
                    e[e.Solid = 0] = "Solid", e[e.Dotted = 1] = "Dotted", e[e.Dashed = 2] = "Dashed"
                }(n || (n = {}))
        },
        866546: (e, o, l) => {
            l.d(o, {
                VolumeFootprintTypeValues: () => r,
                containsFootprintTimePointIndexes: () => n,
                dematerializeVolumeFootprint: () => s,
                isVolumeFootprintInBarsRange: () => c,
                materializeVolumeFootprint: () => a
            });
            var r, t = l(707771),
                i = l(171048);
            ! function(e) {
                e.BuyAndSell = "Buy and sell", e.Delta = "Delta", e.Total = "Total", e.Ladder = "Ladder"
            }(r || (r = {}));
            const n = !0;

            function a(e, o) {
                if (e.index >= o.length) return null;
                let l = o[e.index];
                return l === t.INVALID_TIME_POINT_INDEX && (l = null), null === l ? null : {
                    id: e.id,
                    index: l,
                    poc: e.poc,
                    val: e.val,
                    vah: e.vah,
                    levels: e.levels
                }
            }

            function s(e, o, l) {
                return {
                    id: o,
                    index: (0, i.ensureTimePointIndexIndex)(l.indexOf(e.index ? ? t.INVALID_TIME_POINT_INDEX)),
                    poc: e.poc,
                    val: e.val,
                    vah: e.vah,
                    levels: e.levels
                }
            }

            function c(e, o) {
                return o.contains(e.index)
            }
        },
        974145: (e, o, l) => {
            var r, t, i;

            function n(e) {
                return "line" === e.type
            }

            function a(e) {
                return "shapes" === e.type
            }

            function s(e) {
                return "chars" === e.type
            }

            function c(e) {
                return "arrows" === e.type
            }

            function d(e) {
                return "data" === e.type
            }

            function u(e) {
                return "dataoffset" === e.type
            }

            function g(e) {
                return "ohlc_open" === e.type
            }

            function h(e) {
                return "ohlc_high" === e.type
            }

            function p(e) {
                return "ohlc_low" === e.type
            }

            function y(e) {
                return "ohlc_close" === e.type
            }

            function v(e) {
                return g(e) || h(e) || p(e) || y(e)
            }

            function b(e) {
                return "colorer" === e.type && "palette" in e
            }

            function w(e) {
                return "colorer" === e.type && !("palette" in e)
            }

            function f(e) {
                return "colorer" === e.type
            }

            function S(e) {
                return "bar_colorer" === e.type
            }

            function m(e) {
                return "bg_colorer" === e.type
            }

            function C(e) {
                return "text_colorer" === e.type
            }

            function P(e) {
                return "ohlc_colorer" === e.type
            }

            function L(e) {
                return "wick_colorer" === e.type
            }

            function T(e) {
                return "border_colorer" === e.type
            }

            function B(e) {
                return "up_colorer" === e.type
            }

            function k(e) {
                return "down_colorer" === e.type
            }

            function A(e) {
                return "alertcondition" === e.type
            }

            function x(e) {
                return n(e) || a(e) || s(e) || c(e)
            }

            function D(e) {
                return "Plot" !== e
            }

            function V(e) {
                return "ohlc_bars" === e.plottype
            }

            function I(e) {
                return "ohlc_candles" === e.plottype
            }

            function _(e) {
                return f(e) || S(e) || m(e) || d(e) || u(e) || P(e) || A(e) || B(e) || k(e) || T(e) || L(e) || C(e)
            }

            function R(e) {
                return f(e) || C(e) || S(e) || d(e) || u(e) || P(e) || L(e) || T(e) || B(e) || k(e) || A(e)
            }
            l.r(o), l.d(o, {
                    LineStudyPlotStyle: () => r,
                    PlotSymbolSize: () => i,
                    STUDYPLOTDISPLAYTARGET: () => t,
                    isAlertConditionPlot: () => A,
                    isArrowsPlot: () => c,
                    isBarColorerPlot: () => S,
                    isBgColorerPlot: () => m,
                    isCandleBorderColorerPlot: () => T,
                    isCandleWickColorerPlot: () => L,
                    isCharsPlot: () => s,
                    isColorerPlot: () => f,
                    isDataOffsetPlot: () => u,
                    isDataPlot: () => d,
                    isDownColorerPlot: () => k,
                    isLinePlot: () => n,
                    isNonVisualPlot: () => R,
                    isOhlcClosePlot: () => y,
                    isOhlcColorerPlot: () => P,
                    isOhlcHighPlot: () => h,
                    isOhlcLowPlot: () => p,
                    isOhlcOpenPlot: () => g,
                    isOhlcPlot: () => v,
                    isOhlcPlotStyleBars: () => V,
                    isOhlcPlotStyleCandles: () => I,
                    isPaletteColorerPlot: () => b,
                    isPlotSupportDisplay: () => x,
                    isPlotTitleDefined: () => D,
                    isPlotWithTechnicalValues: () => _,
                    isRgbaColorerPlot: () => w,
                    isShapesPlot: () => a,
                    isTextColorerPlot: () => C,
                    isUpColorerPlot: () => B
                }),
                function(e) {
                    e[e.Line = 0] = "Line", e[e.Histogram = 1] = "Histogram", e[e.Cross = 3] = "Cross", e[e.Area = 4] = "Area", e[e.Columns = 5] = "Columns", e[e.Circles = 6] = "Circles", e[e.LineWithBreaks = 7] = "LineWithBreaks", e[e.AreaWithBreaks = 8] = "AreaWithBreaks", e[e.StepLine = 9] = "StepLine", e[e.StepLineWithDiamonds = 10] = "StepLineWithDiamonds", e[e.StepLineWithBreaks = 11] = "StepLineWithBreaks"
                }(r || (r = {})),
                function(e) {
                    e[e.None = 0] = "None", e[e.Pane = 1] = "Pane", e[e.DataWindow = 2] = "DataWindow", e[e.PriceScale = 4] = "PriceScale", e[e.StatusLine = 8] = "StatusLine", e[e.All = 15] = "All"
                }(t || (t = {})),
                function(e) {
                    e.Auto = "auto", e.Tiny = "tiny", e.Small = "small", e.Normal = "normal", e.Large = "large", e.Huge = "huge"
                }(i || (i = {}))
        },
        381448: (e, o, l) => {
            l.r(o), l.d(o, {
                DAY_SPAN: () => a,
                DEFAULT_BAR_SPACING: () => u,
                HOUR_SPAN: () => n,
                MILLISECOND_SPAN: () => r,
                MINUTE_SPAN: () => i,
                MONTH_SPAN: () => c,
                SECOND_SPAN: () => t,
                WEEK_SPAN: () => s,
                YEAR_SPAN: () => d
            });
            const r = 5,
                t = 10,
                i = 20,
                n = 30,
                a = 40,
                s = 50,
                c = 60,
                d = 70,
                u = 6
        },
        807958: (e, o, l) => {
            l.d(o, {
                StudyMetaInfo: () => L,
                getStudyIdWithVersion: () => C,
                replayStrategyStudyId: () => P
            });
            var r = l(283873),
                t = l(154834),
                i = l(536794),
                n = l(650151),
                a = l(735566),
                s = l(136734),
                c = l(974145),
                d = l(479483),
                u = l(85858),
                g = l(498889),
                h = l(646244),
                p = l(240448);
            const y = (0, a.getLogger)("Chart.Study.MetaInfo"),
                v = new Set(["CorrelationCoefficient@tv-basicstudies", "Correlation - Log@tv-basicstudies-1"]),
                b = new Set([]),
                w = new Set(["line", "shapes", "chars", "arrows", "alertcondition"]),
                f = new Map([
                    ["AnchoredVWAP@tv-basicstudies", "linetoolanchoredvwap"],
                    ["RegressionTrend@tv-basicstudies", "linetoolregressiontrend"],
                    ["VbPAnchored@tv-basicstudies", "linetoolanchoredvp"]
                ]),
                S = /^([^\$]+)\$\d+$/,
                m = ["bool", "color", "time", "text_area"];

            function C(e) {
                return L.cutDollarHash(e.id) + "-" + e.version
            }
            const P = "ReplayStrategy@tv-scripting";
            class L {
                constructor(e, o = !1) {
                    (0, i.merge)(this, {
                        palettes: {},
                        inputs: [],
                        plots: [],
                        graphics: {},
                        defaults: {}
                    }), (0, i.merge)(this, e);
                    const l = e.fullId || e.id;
                    (0, i.merge)(this, L.parseIdString(l)), this._updateInputDisplayDefaults(), this.useVersionFromMetaInfo = o
                }
                defaultInputs() {
                    return this.inputs.map((e => e.defval)).filter(i.isExistent)
                }
                state() {
                    const e = {};
                    for (const [o, l] of Object.entries(this)) "useVersionFromMetaInfo" !== o && this.hasOwnProperty(o) && (e[o] = (0, t.default)(l), "id" === o && (e[o] += "-" + this.version));
                    return e
                }
                symbolInputId() {
                    return this.inputs.find((e => "symbol" === e.type)) ? .id || null
                }
                createDefaults() {
                    if (this.defaults) {
                        const e = (0, i.clone)(this.defaults);
                        e.precision = "default";
                        const o = L.getStudyPropertyRootName(this);
                        (0, u.createDefaults)(o, e)
                    }
                }
                removeDefaults() {
                    (0, u.removeDefaults)(L.getStudyPropertyRootName(this))
                }
                isPlotForceOverlay(e) {
                    const o = this.styles ? .[e],
                        l = this.plots.find((o => o.id === e));
                    return !!o ? .forceOverlay || l && (0, c.isOhlcPlot)(l) && this.ohlcPlots ? .[l.target] ? .forceOverlay || !!this.ohlcPlots ? .[e] ? .forceOverlay
                }
                hasForceOverlayPlots() {
                    return this.plots.some((e => this.isPlotForceOverlay(e.id))) || Object.values(this.ohlcPlots ? ? {}).some((e => !!e ? .forceOverlay))
                }
                static getSourceIdsByInputs(e, o) {
                    if (!Array.isArray(e) || !o) return [];
                    const l = [];
                    for (const t of e)
                        if (L.isSourceInput(t) && (0, r.default)(o[t.id])) {
                            const e = o[t.id];
                            e.includes("$") && l.push(e.split("$")[0])
                        }
                    return l
                }
                static isSourceInput(e) {
                    return Boolean(e.id && (("source" === e.id || "src" === e.id) && ("text" === e.type || "source" === e.type) || "source" === e.type))
                }
                static getSourceInputIds(e) {
                    const o = [];
                    for (const l of e.inputs) L.isSourceInput(l) && o.push(l.id);
                    return o
                }
                static setChildStudyMetaInfoPropertiesSourceId(e, o, l) {
                    for (const r of e.inputs) {
                        if (!L.isSourceInput(r)) continue;
                        const e = l.childs().inputs && l.childs().inputs.childs()[r.id];
                        if (e) {
                            const l = e.value(),
                                r = S.exec(l);
                            if (2 === r ? .length) {
                                if ("{pid}" === r[1]) {
                                    const r = l.replace(/^[^\$]+/, o);
                                    e.setValue(r)
                                }
                            }
                        }
                    }
                }
                static patchSoSInputs(e, o) {
                    const l = e => {
                        const l = S.exec(e);
                        if (2 === l ? .length) {
                            const r = l[1],
                                t = `${(0,n.ensureNotNull)(o(r))}`;
                            return e.replace(/^[^\$]+/, t)
                        }
                        return e
                    };
                    for (const o in e)
                        if (/in_[\d+]/.test(o) || "source" === o) {
                            const t = e[o];
                            (0, r.default)(t) ? e[o] = l(t): (0, d.isExtendedInput)(t) && (0, d.isExtendedInputSource)(t) && (t.v = l(t.v))
                        }
                }
                static canBeChild(e) {
                    if ((0, r.default)(e)) return !0;
                    if (!e) return !1;
                    if (e.extra && !L.isAllowedSourceInputsCount(e.extra.sourceInputsCount) || !0 === e.canNotBeChild || !1 === e.canBeChild || v.has(e.id)) return !1;
                    let o = 0;
                    for (const l of e.inputs) L.isSourceInput(l) && (o += 1);
                    return L.isAllowedSourceInputsCount(o)
                }
                static isAllowedSourceInputsCount(e) {
                    return e > 0 || 1 === e
                }
                static canHaveChildren(e) {
                    if (e) {
                        if (e.isTVScriptStrategy || e.TVScriptSourceCode && (0, p.isStrategy)(e.TVScriptSourceCode)) return !1;
                        if (e.id && !b.has(e.id) && Array.isArray(e.plots))
                            for (const o of e.plots)
                                if (w.has(o.type)) return !0
                    }
                    return !1
                }
                static getChildSourceInputTitles(e, o, l) {
                    const r = {};
                    if (o.plots && o.plots.length && e.options && e.options.length)
                        for (const t of e.options) {
                            const e = t ? +t.split("$")[1] : NaN,
                                i = isFinite(e) && o.plots[e];
                            i && w.has(i.type) && (r[t] = o.styles && o.styles[i.id] && o.styles[i.id] ? .title || i.id, l && (r[t] = l + ": " + r[t]))
                        }
                    return r
                }
                static canPlotBeSourceOfChildStudy(e) {
                    return w.has(e)
                }
                static getStudyPropertyRootName(e) {
                    const o = f.get(e.id);
                    if (void 0 !== o) return o;
                    let l = "study_" + e.id;
                    return e.pine && e.pine.version && (l += "_" + e.pine.version.replace(".", "_")), l
                }
                static getStudyPropertyRootNameById(e) {
                    const o = f.get(e);
                    return void 0 !== o ? o : "study_" + e
                }
                static isScriptStrategy(e) {
                    if (e.extra && e.extra.kind) return "strategy" === e.extra.kind;
                    if (!0 === e.isTVScriptStrategy) return !0;
                    const o = e.TVScriptSourceCode || e.scriptSource;
                    return !!o && (0, p.isStrategy)(o)
                }
                static isReplayStrategy(e) {
                    return e.id === P
                }
                static parseIdString(e) {
                    return (0, h.parseIdString)(e)
                }
                static versionOf(e) {
                    const o = "_metainfoVersion" in e && (0, i.isNumber)(e._metainfoVersion) ? e._metainfoVersion : 0;
                    return o < 0 && y.logError("Metainfo format version cannot be negative: " + o), o
                }
                static getPackageName(e) {
                    const o = /^[^@]+@([^-]+-[^-]+)/.exec(e || "");
                    o ? .[1] || (0, s.getPersistentLogger)() ? .addPersistentLogEntry(`getStudyPackageName: study id ${e} with stack ${(new Error).stack}`, a.LOGLEVEL.INFO, "chart.StudyMetaInfo");
                    const [, l = "tv-basicstudies"] = o || [];
                    return l
                }
                static cutDollarHash(e) {
                    const o = e.indexOf("$");
                    if (-1 === o) return e;
                    const l = e.indexOf("@"),
                        r = l >= 0 ? e.substring(l) : "";
                    return e.substring(0, o) + r
                }
                static hasPubSuffix(e) {
                    return /^PUB;.+$/.test(e)
                }
                static hasStdSuffix(e) {
                    return /^STD;.+$/.test(e)
                }
                static isStandardPine(e) {
                    return /^(Strategy)?Script\$STD;.*@tv-scripting$/.test(e)
                }
                static getStudyIdWithLatestVersion(e, o) {
                    const l = L.cutDollarHash(e.id);
                    let r = l;
                    return l.indexOf("Portfolio@tv-scripting") >= 0 ? r += o ? "!" : "" : "ReplayStrategy@tv-scripting" === r ? r += "-581!" : l.indexOf("@tv-scripting") >= 0 ? r += "-101!" : l.endsWith("CP@tv-basicstudies") ? r += "-" + Math.min(e.version, 207) : l.endsWith("CP@tv-chartpatterns") ? r += "-" + Math.min(e.version, 9) : l.endsWith("@tv-volumebyprice") || o ? r += "-" + e.version + "!" : r += "-" + e.version, r
                }
                static overrideDefaults(e) {
                    0 !== e.length && (0, g.applyOverridesToStudyDefaults)(this.savedStudiesOverrides, e, (e => window.TradingView.defaultProperties[L.getStudyPropertyRootName(e)] || null))
                }
                static mergeDefaultsOverrides(e) {
                    (0, i.merge)(this.savedStudiesOverrides, e)
                }
                static findStudyMetaInfoByDescription(e, o) {
                    if (e) {
                        const l = o.toLowerCase();
                        for (const o of e)
                            if (o.description.toLowerCase() === l) return o;
                        throw new Error("unexpected study id:" + o)
                    }
                    throw new Error("There is no studies metainfo")
                }
                _updateInputDisplayDefaults() {
                    this.inputs.filter((e => void 0 === e.display)).forEach((e => {
                        m.includes(e.type) ? e.display = d.InputDisplayFlags.None : e.display = d.InputDisplayFlags.All
                    }))
                }
            }
            L.savedStudiesOverrides = {}, window.TradingView.StudyMetaInfo = L
        },
        136734: (e, o, l) => {
            l.d(o, {
                getPersistentLogger: () => t,
                setPersistentLogger: () => i
            });
            let r = null;

            function t() {
                return r
            }

            function i(e) {
                r = e
            }
        }
    }
]);