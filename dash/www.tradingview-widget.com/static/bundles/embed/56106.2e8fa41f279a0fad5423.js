(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [56106], {
        105332: e => {
            e.exports = {}
        },
        593110: (e, t, s) => {
            "use strict";
            s.d(t, {
                FOCUS_TRAP_DATA_ATTRIBUTE: () => i
            });
            const i = "data-focus-trap"
        },
        355734: (e, t, s) => {
            "use strict";
            s.d(t, {
                FOCUSABLE_SELECTOR: () => n,
                createScopedVisibleElementFilter: () => d,
                getActiveElementSelectors: () => c,
                isHTMLOrSVGElement: () => u,
                isInertRoot: () => a,
                isVisibilityVisible: () => o
            });
            const i = ["button", "fieldset", "optgroup", "option", "select", "textarea", "input"],
                n = ["button", "input", "select", "textarea", "a[href]", "audio[controls]", "video[controls]", '[tabindex="0"]', '[contenteditable="true"]'].map((e => i.includes(e) ? `${e}:not(:disabled)` : e)).map((e => `${e}:not([tabindex="-1"])`)).join(",");

            function o(e) {
                return "visible" === getComputedStyle(e).visibility
            }

            function r(e, t) {
                if (e.matches("[inert],[inert] *")) return !0;
                let s = e;
                for (; s !== t && null !== s;) {
                    if (l(s)) return !0;
                    s = s.parentElement
                }
                return !1
            }

            function a(e) {
                return e.matches("[inert]") || l(e)
            }

            function l(e) {
                return "none" === getComputedStyle(e).display
            }

            function c() {
                return n
            }

            function d(e) {
                return t => o(t) && !r(t, e)
            }

            function u(e) {
                return e instanceof HTMLElement || e instanceof SVGElement
            }
        },
        184277: (e, t, s) => {
            "use strict";

            function i(e) {
                return 0 === e.detail
            }
            s.d(t, {
                isKeyboardClick: () => i
            })
        },
        873509: (e, t, s) => {
            "use strict";
            s.d(t, {
                getFirstDescendant: () => o,
                getLastDescendant: () => r,
                getPreviousNonParent: () => a,
                getSelectorTreeWalker: () => n
            });
            var i = s(355734);
            const n = (e = document.documentElement, t) => document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, (e => t => {
                if (1 !== t.nodeType) return NodeFilter.FILTER_SKIP;
                const s = t;
                return (0, i.isInertRoot)(s) ? NodeFilter.FILTER_REJECT : (0, i.isVisibilityVisible)(s) && s.matches(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            })(t));

            function o(e) {
                return e.currentNode = e.root, e.nextNode()
            }

            function r(e) {
                for (e.currentNode = e.root; null !== e.lastChild(););
                return e.currentNode === e.root ? null : e.currentNode
            }

            function a(e) {
                const t = e.currentNode;
                let s = e.previousNode();
                for (; s && s.contains(t);) s = e.previousNode();
                return s
            }
        },
        572570: (e, t, s) => {
            "use strict";

            function i(e) {
                if (null != e && "boolean" != typeof e && !isNaN(Number(e))) return Number(e)
            }

            function n(e) {
                if (null != e && "number" != typeof e && "boolean" != typeof e) return String(e)
            }
            s.d(t, {
                toNumberOrUndefined: () => i,
                toStringOrUndefined: () => n
            })
        },
        600303: (e, t, s) => {
            "use strict";
            s.d(t, {
                MarketStatusIndicator: () => a
            });
            var i = s(444372),
                n = (s(105332), s(780792));
            const o = {
                    invalid: "tv-market-status--invalid",
                    market: "tv-market-status--market",
                    out_of_session: "tv-market-status--out-of-session",
                    post_market: "tv-market-status--post-market",
                    pre_market: "tv-market-status--pre-market",
                    loading: "tv-market-status--loading",
                    holiday: "tv-market-status--holiday",
                    replay: "tv-market-status--replay",
                    delisted: "tv-market-status--delisted"
                },
                r = {
                    invalid: "tv-market-status__icon--invalid",
                    market: "tv-market-status__icon--market",
                    out_of_session: "tv-market-status__icon--out-of-session",
                    post_market: "tv-market-status__icon--post-market",
                    pre_market: "tv-market-status__icon--pre-market",
                    loading: "tv-market-status__icon--loading",
                    holiday: "tv-market-status__icon--holiday",
                    replay: "tv-market-status__icon--replay",
                    delisted: "tv-market-status__icon--delisted"
                };
            class a extends n.AbstractIndicator {
                constructor(e) {
                    super(e), this._quoteSessionPrefix = "market-status-indicator", this._componentClass = "tv-market-status", this._extraTitle = "", this._init(e)
                }
                setStatus(e, t) {
                    const s = {
                        values: {
                            current_session: "delisted" === this.getValue() ? "delisted" : e
                        }
                    };
                    this.update(s, t)
                }
                getTooltipText() {
                    let e = super.getTooltipText();
                    return "" === e || "" !== this._extraTitle && (e = `${e}, ${this._extraTitle}`), e
                }
                setExtraTitle(e) {
                    this._extraTitle = e
                }
                reset() {
                    this._clearClasses(), this._labelEl.textContent = "", this._extraTitle = "", this._el.setAttribute("title", ""), this._value = ""
                }
                enableShortMode(e = !0) {
                    void 0 !== this._labelEl && this._labelEl.classList.add("i-hidden"), super.enableShortMode()
                }
                disableShortMode() {
                    void 0 !== this._labelEl && this._labelEl.classList.remove("i-hidden"), super.disableShortMode()
                }
                _renderLabel() {
                    this._labelEl.textContent = this.getLabel()
                }
                _getValueFromData(e) {
                    return e.values ? .typespecs ? .includes("discontinued") ? "delisted" : void 0 !== e.values ? .current_session ? e.values.current_session : this.getValue()
                }
                _render() {
                    this._renderLabelElement(), this._sessionStatusIcon ? this._renderIconElement() : this._renderDotElement(), super._render()
                }
                _init(e) {
                    const t = Object.assign({}, function() {
                        const e = {
                            invalid: i.t(null, void 0, s(652969)),
                            market: i.t(null, void 0, s(241410)),
                            out_of_session: i.t(null, void 0, s(762464)),
                            post_market: i.t(null, void 0, s(673897)),
                            pre_market: i.t(null, void 0, s(236018)),
                            loading: i.t(null, void 0, s(786726)),
                            holiday: i.t(null, void 0, s(987845)),
                            delisted: i.t(null, void 0, s(254602)),
                            replay: ""
                        };
                        return {
                            classMap: o,
                            iconClassMap: r,
                            classSuffix: "",
                            data: {},
                            extraTitle: "",
                            labelMap: e,
                            short: !1,
                            showTooltip: !0,
                            tooltipType: "custom"
                        }
                    }(), e);
                    super._init(t), this.setExtraTitle(t.extraTitle), this._render()
                }
                _renderLabelElement() {
                    void 0 === this._labelEl && (this._labelEl = document.createElement("span"), this._labelEl.classList.add(`${this._componentClass}__label`), this._labelEl.classList.add(`${this._componentClass}__label${this._classSuffix}`), this._el.appendChild(this._labelEl))
                }
                _renderDotElement() {
                    this._el.contains(this._iconEl) && this._el.removeChild(this._iconEl), void 0 === this._dotEl && (this._dotEl = document.createElement("span"), this._dotEl.classList.add(`${this._componentClass}__dot`), this._dotEl.classList.add(`${this._componentClass}__dot${this._classSuffix}`), this._el.appendChild(this._dotEl))
                }
                _renderIconElement() {
                    this._el.contains(this._dotEl) && this._el.removeChild(this._dotEl), void 0 === this._iconEl && this._value && (this._iconEl = document.createElement("span"), this._iconEl.classList.add(`${this._componentClass}__icon`), this._iconEl.classList.add(`${this._componentClass}__icon${this._classSuffix}`), this._el.appendChild(this._iconEl))
                }
            }
        },
        5368: (e, t, s) => {
            "use strict";
            s.r(t);
            var i = s(735566),
                n = s(49437);
            const o = "tv.logger.loglevel",
                r = "tv.logger.logHighRate",
                a = (0, i.getLogger)("logger");

            function l() {
                try {
                    n.TVLocalStorage.setItem(r, String((0, i.isHighRateEnabled)())), n.TVLocalStorage.setItem(o, String((0, i.getLogLevel)()))
                } catch (e) {
                    a.logWarn(`Cannot save logger state (level: ${(0,
i.getLogLevel)()}, high-rate: ${(0,i.isHighRateEnabled)()}) to localStorage: ${e.message}`)
                }
            }
            window.lget = i.getLogHistory, window.lon = (e, t) => {
                    a.logNormal("Debug logging enabled"), (0, i.loggingOn)(e, t), l()
                }, window.loff = () => {
                    a.logInfo("Debug logging disabled"), (0, i.loggingOff)(), l()
                }, window.llevel = e => {
                    a.logInfo("Changed logging level"), (0, i.setLogLevel)(e), l()
                },
                function() {
                    const e = "true" === n.TVLocalStorage.getItem(r);
                    (0, i.setHighRateStatus)(e);
                    let t = parseInt(n.TVLocalStorage.getItem(o) || "");
                    Number.isNaN(t) && (t = i.LOGLEVEL.WARNING), (0, i.setLogLevel)(t), a.logNormal(`Init with settings - level: ${(0,i.getLogLevel)()}, high-rate: ${(0,i.isHighRateEnabled)()}`)
                }(), a.logNormal(`Sync logger and perf times, now is ${performance.now()}`)
        },
        719718: (e, t, s) => {
            "use strict";
            s.d(t, {
                adwordsAnalyticsEnabled: () => r,
                createImage: () => n,
                marketingAnalyticsEnabled: () => o
            });
            var i = s(125226);

            function n(e) {
                const t = document.createElement("img");
                return t.src = e, t
            }

            function o() {
                return (0, i.isFeatureEnabled)("marketing-analytics")
            }

            function r() {
                return (0, i.isFeatureEnabled)("adwords-analytics")
            }
        },
        384295: (e, t, s) => {
            "use strict";
            s.d(t, {
                CmEvent: () => i,
                trackCmEvent: () => r
            });
            var i, n = s(719718);
            ! function(e) {
                e.PageView = "visit", e.RegistrationCompleted = "signup", e.TrialSignUp = "trial", e.PaidPlanAcquired = "psub"
            }(i || (i = {}));
            const o = (e, t) => `https://ad.doubleclick.net/ddm/activity/src=13919399;type=${e===i.PaidPlanAcquired?"wsales":"wcount"};cat=${e};${t?`cost=${t};`:""}u27=${function(e="_sp_"){const t=new RegExp(e+"id\\.[a-f0-9]+=([^;]+);?"),s=document.cookie.match(t);return s&&s[1]?s[1].split(".")[0]:""}()};u28=${window.user.id};dc_lat=;dc_rdid=;tag_for_child_directed_treatment=;tfua=;npa=;ord=${1e3*Math.random()}?`;

            function r(e, t) {
                (0, n.createImage)(o(e, t))
            }
        },
        641261: (e, t, s) => {
            "use strict";
            s.d(t, {
                GTagEvent: () => h,
                trackGTagAdsEvent: () => m
            });
            var i = s(251954),
                n = s(261030),
                o = s(314802),
                r = s(638456),
                a = s(588948),
                l = s(691805),
                c = s(719718);
            const d = () => `https://www.googletagmanager.com/gtag/js?id=${(0,a.getInitData)().gadwId}`;
            let u = !1;
            var h;

            function m(e, t = {}) {
                if (u || !(0, c.adwordsAnalyticsEnabled)() || (0, o.isOnMobileAppPage)("any") || r.CheckMobile.iOS() || (0, r.isSymphonyEmbed)() || ((0, a.updateInitData)(), (0, a.getInitData)().gadwId && (u = !0, (0, l.appendScript)(d()), window.dataLayer = window.dataLayer || [], window.gtag = function() {
                        window.dataLayer.push(arguments)
                    }, window.gtag("js", new Date), window.gtag("consent", "default", {
                        ad_storage: (0, n.getCookieSetting)(n.CookieSettings.Advertising) ? "granted" : "denied"
                    }), window.gtag("config", (0, a.getInitData)().gadwId), i.subscribe(n.cookieSettingsChangeEvent, ((e, t) => {
                        e === n.CookieSettings.Advertising && window.gtag("consent", "update", {
                            ad_storage: t ? "granted" : "denied"
                        })
                    }), null))), !u) return;
                const s = (0, a.getInitData)().gadwId;
                window.gtag("event", "conversion", {
                    send_to: `${s}/${e}`,
                    user_id: window.user.id,
                    ...t
                })
            }! function(e) {
                e.PageView = "kwnRCP6AwqsBEOTvvuED", e.TrialSignUp = "6_gCCOyejsACEK3sq6gB", e.RegistrationCompleted = "JzYhCIOr578CEK3sq6gB", e.PaidPlanAcquired = "ca8iCNrG578CEK3sq6gB"
            }(h || (h = {}))
        },
        665343: (e, t, s) => {
            "use strict";
            s.d(t, {
                TwitterEvent: () => i,
                trackTwitterEvent: () => a
            });
            var i, n = s(719718),
                o = s(261030);
            ! function(e) {
                e.SiteVisit = "o2eg2", e.TrialSignUp = "o1wjo", e.RegistrationCompleted = "o1wjq", e.PaidPlanAcquired = "o1wjr"
            }(i || (i = {}));
            const r = e => [`https://analytics.twitter.com/i/adsct?txn_id=${e}&p_id=Twitter&tw_sale_amount=0&tw_order_quantity=0`, `https://t.co/i/adsct?txn_id=${e}&p_id=Twitter&tw_sale_amount=0&tw_order_quantity=0"`];

            function a(e) {
                (0, n.marketingAnalyticsEnabled)() && (0, o.getCookieSetting)(o.CookieSettings.Analytics) && r(e).map(n.createImage)
            }
        },
        66974: (e, t, s) => {
            "use strict";
            s.d(t, {
                environment: () => n,
                isDebug: () => a,
                isLocal: () => o,
                isProd: () => r
            });
            const i = new Set(["battle", "staging", "test", "local"]);

            function n() {
                const e = self.environment;
                return function(e) {
                    i.has(e) || console.warn("Invalid environment " + e)
                }(e), e
            }

            function o() {
                return "local" === n()
            }

            function r() {
                return "battle" === n()
            }

            function a() {
                return !r()
            }
        },
        40763: (e, t, s) => {
            "use strict";

            function i(e) {
                return e.endsWith("_dly")
            }

            function n(e) {
                return !!e && (!(void 0 === e.symbolname || !i(e.symbolname)) || Boolean("permission_denied" === e.status && e.values && void 0 !== e.values.alternative && i(e.values.alternative)))
            }
            s.d(t, {
                isSfQuoteData: () => n
            })
        },
        125226: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                FeatureToggle: () => c,
                isFeatureEnabled: () => u,
                onFeaturesStateChanged: () => a
            });
            var i = s(49437),
                n = s(547465),
                o = s(584878);
            s(638456);
            const r = new n.Delegate,
                a = () => r,
                l = "forcefeaturetoggle.";
            const c = new class {
                enableFeature(e) {
                    i.TVLocalStorage.setItem(l + e, "true"), r.fire(e)
                }
                disableFeature(e) {
                    i.TVLocalStorage.setItem(l + e, "false"), r.fire(e)
                }
                resetFeature(e) {
                    i.TVLocalStorage.removeItem(l + e), r.fire(e)
                }
                onFeaturesStateChanged() {
                    return r
                }
            };

            function d(e, t) {
                return (!e[t] || -1 !== e[t]) && (!!("true" === i.TVLocalStorage.getItem(l + t) || window.is_authenticated && "true" === window.user ? .settings ? .[l + t]) || !("false" === i.TVLocalStorage.getItem(l + t) || window.is_authenticated && "false" === window.user ? .settings ? .[l + t]) && (!!e[t] && (1 === e[t] || (0, o.shouldAffectUser)(t, e[t]))))
            }
            window.TradingView = window.TradingView || {}, window.TradingView.FeatureToggle = c;
            const u = (h = window.featureToggleState || {}, window.TradingView.onWidget ? .() || Promise.all([s.e(80349), s.e(34604)]).then(s.bind(s, 180349)).then((e => {
                e.pushStreamMultiplexer.on("featuretoggle", (e => {
                    const t = d(h, e.name);
                    h[e.name] = e.state, t !== d(h, e.name) && r.fire(e.name)
                }))
            })), d.bind(null, h));
            var h;
            window.TradingView.isFeatureEnabled = u
        },
        128327: (e, t, s) => {
            "use strict";

            function i(e) {
                if (e instanceof Error) return e.stack || e.message;
                try {
                    return e.outerHTML.slice(0, 1024)
                } catch {}
                try {
                    if (void 0 !== e) return JSON.stringify(e).slice(0, 1024)
                } catch {}
                return String(e)
            }

            function n() {
                window.__tv_js_errors || (window.__tv_js_errors = []), window.addEventListener("error", (e => {
                    const t = (new Date).toISOString();
                    window.__tv_js_errors.push(`${t} ${e.message||"JS error"}. ${e.filename||"<unknown url>"}, line ${e.lineno}, col ${e.colno}.\nError: ${i(e.error)}`)
                }), !1), window.addEventListener("unhandledrejection", (e => {
                    const t = (new Date).toISOString();
                    window.__tv_js_errors.push(`${t} Unhandled rejection.\nReason: ${i(e.reason)}`)
                }), !1), document.addEventListener("securitypolicyviolation", (e => {
                    if (String(e.sourceFile).startsWith("https://securepubads.g.doubleclick.net") && String(e.blockedURI).startsWith("https://adservice.google.")) return;
                    const t = (new Date).toISOString(),
                        s = "report" === e.disposition ? "CSP report-only" : "CSP violation";
                    window.__tv_js_errors.push(`${t} ${s}: ${e.violatedDirective||e.effectiveDirective}. ${e.sourceFile||"<unknown url>"}, line ${e.lineNumber}, col ${e.columnNumber}.\nBlocked URI: ${e.blockedURI}\nSample: ${e.sample}\nTarget: ${i(e.target)}`)
                }), !1)
            }
            s.d(t, {
                install: () => n
            })
        },
        416234: (e, t, s) => {
            "use strict";
            s.d(t, {
                SymbolGroup: () => i,
                getSymbolGroupData: () => o
            });
            s(142492);
            var i, n = s(444372);

            function o(e) {
                const t = {
                    [i.NseFlag]: {
                        title: n.t(null, void 0, s(418926)),
                        description: n.t(null, void 0, s(206416))
                    }
                };
                return t[e] ? t[e] : null
            }! function(e) {
                e.NseFlag = "nse_free", e.McxFlag = "mcx_free"
            }(i || (i = {}))
        },
        175203: (e, t, s) => {
            "use strict";
            s.d(t, {
                telemetry: () => d
            });
            var i = s(547465),
                n = s(803912),
                o = s(638456),
                r = s(314802);
            s(659863);
            const a = (0, s(735566).getLogger)("Common.Telemetry"),
                l = {
                    default: 15e3,
                    site: 3e5
                },
                c = ["before_websocket_connection_time_frame", "websocket_connection_time_frame", "first_series_full_time_frame", "page_full_load_time_frame", "page_load_time_frame"];
            const d = new class {
                constructor() {
                    this.reportSent = new i.Delegate, this.timeCounters = {
                        series: {
                            marks: []
                        },
                        study: {},
                        pine: {}
                    }, this._timeoutIds = {}, this._commonAdditionalData = {
                        cluster: null,
                        userId: "0"
                    }, this._reportStash = {}
                }
                setSessionInfo(e) {
                    const t = this._parseCluster(e);
                    null !== t && (this._commonAdditionalData.cluster = t)
                }
                sendReport(e, t, s) {
                    if (!this._isAbleToSendReport(t)) return;
                    const i = this._getSubserviceType(e),
                        n = this._getHost(e, i);
                    if (null !== n) {
                        if (s = void 0 === s ? {
                                count: 1
                            } : s, this._addReportToStash(s, t, n), !this._timeoutIds[e]) {
                            const t = l[e] ? ? l.default;
                            this._timeoutIds[e] = setTimeout(this._sendTelemetryToService.bind(this, e, n), t)
                        }
                    } else a.logError(`Unable to get host for counter: ${t}, metric type: ${e}, serivce type: ${i}`)
                }
                sendChartReport(e, t, s = !0) {
                    this._sendServiceSpecifiedReport("charts", e, t, s)
                }
                sendLineToolsStorageReport(e, t, s = !0) {
                    this._sendServiceSpecifiedReport("line_tools_storage", e, t, s)
                }
                _sendServiceSpecifiedReport(e, t, s, i = !0) {
                    this._updateUserInfo(), s = void 0 === s ? {
                        count: 1
                    } : s, i && (s = this._appendCommonAdditionalInfo(s, ["cluster", "userId"])), this.sendReport(e, t, s)
                }
                _updateUserInfo() {
                    const e = "user" in window && "id" in window.user ? window.user.id : "0";
                    this._commonAdditionalData.userId = String(e)
                }
                _isAbleToSendReport(e) {
                    const t = window.TELEMETRY_HOSTS,
                        s = c.includes(e),
                        i = Boolean(window.TradingView ? .onChartPage || (0, o.onWidget)());
                    return t && (!s || i)
                }
                _sendTelemetryToService(e, t) {
                    if (this._reportStash.hasOwnProperty(t)) {
                        const e = this._cropParams(this._reportStash[t]),
                            s = this._renameAllParams(e),
                            i = {
                                event: "report_stash",
                                params: this._cleanAllParams(s)
                            };
                        a.logDebug(`Report to host: ${t}; stash: ${JSON.stringify(this._reportStash[t])}`), this.reportSent.fire(this._reportStash[t]), delete this._reportStash[t], (0, n.fetch)(`${t}/report`, {
                            method: "POST",
                            body: JSON.stringify(i)
                        })
                    }
                    this._timeoutIds[e] = null
                }
                _getHost(e, t) {
                    const s = window.TELEMETRY_HOSTS,
                        i = s[e] && s[e][t];
                    return Boolean(i) ? i : null
                }
                _getSubserviceType(e) {
                    if (!["charts", "site"].includes(e)) return "all";
                    let t = "free";
                    const s = window.user.is_pro;
                    return "charts" === e && (0, r.isOnMobileAppPage)("old") ? t = s ? "ios_pro" : "ios_free" : "charts" === e && (0, r.isOnMobileAppPage)("new") ? t = s ? "android_pro" : "android_free" : (0, o.onWidget)() ? t = "widget" : s && (t = "pro"), t
                }
                _parseCluster(e) {
                    let t;
                    try {
                        t = JSON.parse(e).session_id
                    } catch (e) {
                        return a.logError("Could not parse cluster id (session id)"), null
                    }
                    const s = /(.*@)(.*)/gi.exec(t);
                    return null !== s && s.length >= 3 ? s[2] : null
                }
                _appendCommonAdditionalInfo(e, t) {
                    return t.forEach((t => {
                        t in this._commonAdditionalData && (e.additional = e.additional || {}, e.additional[t] = this._commonAdditionalData[t])
                    })), e
                }
                _cropParams(e) {
                    for (const t in e) e.hasOwnProperty(t) && e[t].length > 1e3 && (e.too_much_metrics_frame = e.too_much_metrics_frame ? ? [], e.too_much_metrics_frame.push({
                        value: e[t].length,
                        additional: {
                            event: t
                        }
                    }), delete e[t]);
                    return e
                }
                _renameAllParams(e) {
                    const t = {};
                    for (const s in e) e.hasOwnProperty(s) && (t[s] = [], e[s].forEach((e => {
                        t[s].push(this._renameEntryParams(e))
                    })));
                    return t
                }
                _renameEntryParams(e) {
                    const t = {
                        count: "c",
                        value: "v",
                        text: "t",
                        additional: "a"
                    };
                    return Object.keys(e).reduce(((s, i) => (s[t[i]] = e[i], s)), {})
                }
                _cleanAllParams(e) {
                    const t = {};
                    for (const s in e)
                        if (e.hasOwnProperty(s)) {
                            t[s] = [];
                            const i = {
                                c: 0
                            };
                            e[s].forEach((e => {
                                const n = this._cleanEntryParams(e),
                                    o = Object.keys(n).length;
                                1 === o && void 0 !== n.c ? i.c += n.c : o > 0 && t[s].push(n)
                            })), i.c > 0 && t[s].push(i), 0 === t[s].length && delete t[s]
                        }
                    return t
                }
                _cleanEntryParams(e) {
                    const t = Object.keys(e).reduce(((t, s) => "c" !== s && "t" !== s || e[s] ? (t[s] = e[s], t) : t), {});
                    return "c" in t || "v" in t || "t" in t ? t : {}
                }
                _addReportToStash(e, t, s) {
                    s in this._reportStash || (this._reportStash[s] = {}), t in this._reportStash[s] || (this._reportStash[s][t] = []), Object.keys(e).length > 0 && this._reportStash[s][t].push(e)
                }
            }
        },
        547465: (e, t, s) => {
            "use strict";
            s.d(t, {
                Delegate: () => o
            });
            const i = (0, s(735566).getLogger)("Common.Delegate");

            function n(e) {
                return !e.singleShot
            }
            class o {
                constructor() {
                    this.fire = this._fireImpl.bind(this), this._listeners = []
                }
                subscribe(e, t, s) {
                    this._listeners.push({
                        object: e,
                        member: t,
                        singleShot: !!s,
                        skip: !1
                    })
                }
                unsubscribe(e, t) {
                    for (let s = 0; s < this._listeners.length; ++s) {
                        const i = this._listeners[s];
                        if (i.object === e && i.member === t) {
                            i.skip = !0, this._listeners.splice(s, 1);
                            break
                        }
                    }
                }
                unsubscribeAll(e) {
                    for (let t = this._listeners.length - 1; t >= 0; --t) {
                        const s = this._listeners[t];
                        s.object === e && (s.skip = !0, this._listeners.splice(t, 1))
                    }
                }
                destroy() {
                    this._listeners = []
                }
                _fireImpl(...e) {
                    const t = this._listeners;
                    this._listeners = this._listeners.filter(n);
                    const s = t.length;
                    for (let n = 0; n < s; ++n) {
                        const s = t[n];
                        if (!s.skip) try {
                            s.member.apply(s.object || null, e)
                        } catch (e) {
                            i.logError(`${e&&(e.stack||e.message)}`)
                        }
                    }
                }
            }
        },
        375185: (e, t, s) => {
            "use strict";
            s.d(t, {
                MouseClickAutoBlurHandler: () => r,
                initMouseClickAutoBlurHandler: () => a
            });
            var i = s(481251),
                n = s(184277);
            const o = "data-mouse-click-auto-blur";
            class r {
                constructor() {
                    this._handler = e => {
                            document.activeElement instanceof HTMLElement && ((0, n.isKeyboardClick)(e) || e.target instanceof Element && "INPUT" !== document.activeElement.tagName && null !== document.activeElement.closest(`[${o}]`) && document.activeElement.blur())
                        },
                        window.addEventListener("click", this._handler, !0)
                }
                static attributes(e = !0) {
                    return e ? {
                        [o]: !0
                    } : {}
                }
            }
            const a = (0, i.default)((() => new r))
        },
        280355: (e, t, s) => {
            "use strict";
            s.d(t, {
                PriceColorer: () => i
            });
            var i, n = s(335048),
                o = s(790188);
            ! function(e) {
                function t(e, t) {
                    return 0 === e ? t && void 0 !== t.neutral ? t.neutral : n.color.black70 : e > 0 ? t && void 0 !== t.up ? t.up : o.colorsPalette["color-success"] : t && void 0 !== t.down ? t.down : o.colorsPalette["color-danger"]
                }
                e.formatSign = t, e.formatDiff = function(e, s) {
                    return t(s - e)
                }, e.domDifference = function(e, t, s = 0, i = "", n = "") {
                    function o(e) {
                        const t = document.createElement("span");
                        return t.innerHTML = e, t
                    }
                    const r = document.createElement("div");
                    if (!s) return r.appendChild(o(e)), r;
                    const a = e + "",
                        l = t + "";
                    let c = null;
                    if (a.length === l.length) {
                        for (let e = 0; e < a.length; e++)
                            if (a.charAt(e) !== l.charAt(e)) {
                                c = e;
                                break
                            }
                    } else c = Number("0");
                    if (null === c) return r.appendChild(o(a)), r;
                    const d = o(a.substring(0, c)),
                        u = document.createElement("span");
                    return u.className = s < 0 ? i : n, u.appendChild(o(a.substring(c))), r.appendChild(d), r.appendChild(u), r
                }
            }(i || (i = {}))
        },
        558199: (e, t, s) => {
            "use strict";
            s.r(t);
            var i = s(226722),
                n = s(345848),
                o = s(803912);
            async function r(e) {
                if (!(e.target && e.target instanceof Element)) return;
                const t = e.target.closest(".js-follow-user");
                if (!t) return;
                const {
                    followUserHandler: i
                } = await Promise.all([s.e(3445), s.e(87104), s.e(45607)]).then(s.bind(s, 15383));
                await i(t)
            }
            var a = s(623213),
                l = s(66974),
                c = s(49437),
                d = s(735566);
            const u = (0, d.getLogger)("Common.Evercookie");
            s(106395);
            const h = new window.evercookie({
                    domain: (0, l.isProd)() ? ".tradingview.com" : location.hostname,
                    lso: !1
                }),
                m = (0, d.getLogger)("Common.Evercookie");
            window.TradingView = window.TradingView || {};
            const _ = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
            class g {
                constructor() {
                    this._cookieName = "tv_ecuid", this._env = null, this.check = () => {
                        if (this._isEcNotAvailable() || c.TVLocalStorage.getItem("_tv_ec_ignore_username") === window.user.username) return;
                        const e = window.user.id;
                        this._getEcUids().catch((e => {
                            m.logWarn(`Error thrown inside getEcUids(). Leave evercookie data untouched. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                        })).then((t => {
                            if (void 0 === t) return void m.logWarn(`getEcUids() returned no data. Leave evercookie data untouched. User: ${window.user.username} (${window.user.id})`);
                            let i = t.localEcUid;
                            const n = t.remoteEcUids;
                            i && _.test(i) || (i = (0, a.guid)(), h.set(this._cookieName, i));
                            const r = t => {
                                t.subscription_canceled && Promise.all([s.e(81191), s.e(18883), s.e(92537), s.e(67131), s.e(34330), s.e(53848), s.e(82321), s.e(18932)]).then(s.bind(s, 23030)).then((e => e.createTrialCanceledDialog())), e === window.user.id && t.is_suspicious ? c.TVLocalStorage.setItem("is_suspicious", "1") : c.TVLocalStorage.removeItem("is_suspicious")
                            };
                            n && 0 !== n.length && -1 !== n.indexOf(i) || e !== window.user.id || function(e) {
                                const t = new FormData;
                                return t.append("ecuid", e), (0, o.fetch)("/accounts/set-ecuid/", {
                                    body: t,
                                    credentials: "include",
                                    method: "POST"
                                }).then((e => {
                                    if (e.ok) return e.json().catch((e => {
                                        u.logWarn(`Error in reponse.json() of /accounts/set-ecuid/. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                                    }));
                                    throw new Error("Unable to set remote ecuids. Response was not OK")
                                }))
                            }(i).then(r)
                        })).catch((e => {
                            m.logError(e.message + ` User: ${window.user.username} (${window.user.id})`)
                        }))
                    }, this._isEcNotAvailable() || (this._env = (0, l.environment)(), (0, l.isDebug)() && (this._cookieName += "_" + this._env))
                }
                _isEcNotAvailable() {
                    return window.TradingView.onWidget ? .() || !window.user
                }
                _getLocalEcUid() {
                    return new Promise((e => {
                        h.get(this._cookieName, (t => {
                            e(t)
                        }))
                    }))
                }
                _getEcUids() {
                    return new Promise(((e, t) => {
                        let s;
                        this._getLocalEcUid().then((e => (s = e, function(e) {
                            return new Promise(((t, s) => {
                                const i = new FormData;
                                e && i.append("local_ecuid", e), (0, o.fetch)("/accounts/get-ecuid/", {
                                    body: i,
                                    credentials: "include",
                                    method: "POST"
                                }).then((e => {
                                    if (e.ok) return e.json().catch((e => {
                                        u.logWarn(`Error in reponse.json() of /accounts/get-ecuid/. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                                    }));
                                    throw new Error("Unable to get remote ecuids. Response was not OK")
                                })).then((e => {
                                    t(e)
                                })).catch((e => {
                                    s(e)
                                }))
                            }))
                        }(e)))).then((t => {
                            if (void 0 === t) throw new Error(`getRemoteEcUids() returned no response. User: ${window.user.username} (${window.user.id})`);
                            e({
                                localEcUid: s,
                                remoteEcUids: t.ecuids
                            })
                        })).catch((e => {
                            t(e)
                        }))
                    }))
                }
            }
            var p = s(758514);
            document.addEventListener("DOMContentLoaded", (() => {
                document.addEventListener("click", (e => {
                    const t = e.target.closest(".js-profile-message");
                    t instanceof HTMLElement && (e.preventDefault(), function(e) {
                        const t = e.dataset.username;
                        window.runOrSignIn((() => (0, p.openPMDialog)(t)), {
                            source: "Private message from broker popup",
                            verifiedPhoneRequired: !0
                        })
                    }(t))
                }))
            }));
            var f = s(678708),
                w = s(638456),
                v = s(314802),
                b = s(799786),
                y = s(825957);
            var S = s(251954),
                E = s(673747),
                C = s(709903);

            function T(e, t = "x") {
                let s = !1;
                return "x" !== t && "both" !== t || (s = s || e.offsetWidth < e.scrollWidth), "y" !== t && "both" !== t || (s = s || e.offsetHeight < e.scrollHeight), s
            }

            function N(e, t = "x") {
                for (const s of Array.from(e.children))
                    if (s instanceof HTMLElement && (T(s, t) || N(s, t))) return !0;
                return !1
            }

            function k(e) {
                let t = "x";
                return e.matches(".apply-overflow-tooltip--direction_both") ? t = "both" : e.matches(".apply-overflow-tooltip--direction_y") && (t = "y"), t
            }

            function P(e) {
                const t = e.getAttribute("data-overflow-tooltip-html");
                if (t) return {
                    type: "html",
                    data: t
                };
                const s = e.getAttribute("data-overflow-tooltip-text");
                if (s) return {
                    type: "text",
                    data: s
                };
                if (e.matches ? .(".apply-overflow-tooltip--allow-text")) {
                    return {
                        type: "text",
                        data: e.textContent || ""
                    }
                }
                const i = Array.from(e.childNodes).reduce(((e, t) => (t.nodeType === Node.TEXT_NODE && e.push(t.textContent || ""), e)), []).join("").trim();
                return i ? {
                    type: "text",
                    data: i
                } : {
                    type: "none"
                }
            }

            function x(e, t) {
                let s = !1;
                const i = e.children;
                for (let e = 0; e < i.length; e++) {
                    const n = i[e];
                    if (n instanceof HTMLElement && T(n, t)) {
                        s = !0;
                        break
                    }
                }
                return s
            }

            function L(e) {
                const t = e.target;
                if (t instanceof HTMLElement && (t.matches(".apply-overflow-tooltip-focus") || t.querySelector(".apply-overflow-tooltip-focus"))) {
                    const e = t.matches(".apply-overflow-tooltip") ? t : t.querySelector(".apply-overflow-tooltip"),
                        s = k(e);
                    if (e.matches(".apply-overflow-tooltip--check-children-recursively")) {
                        if (!N(e, s)) return
                    } else if (e.matches(".apply-overflow-tooltip--check-children")) {
                        if (!x(e, s)) return
                    } else if (!T(e, s)) return;
                    (0, E.showOnElement)(t, {
                        content: P(e)
                    });
                    const i = () => {
                        (0, E.hide)(), t.removeEventListener("blur", i), t.removeEventListener("active-descendant-blur", i)
                    };
                    t.addEventListener("blur", i), t.addEventListener("active-descendant-blur", i)
                }
            }(0, C.whenDocumentReady)((() => {
                document.addEventListener("mouseenter", (e => {
                    const t = e.target;
                    if (t instanceof HTMLElement && t.matches(".apply-overflow-tooltip")) {
                        const e = k(t);
                        if (t.matches(".apply-overflow-tooltip--check-children-recursively")) {
                            if (!N(t, e)) return
                        } else if (t.matches(".apply-overflow-tooltip--check-children")) {
                            if (!x(t, e)) return
                        } else if (!T(t, e)) return;
                        (0, E.showOnElement)(t, {
                            content: P(t)
                        });
                        const s = () => {
                            (0, E.hide)(), ["mouseleave", "mousedown"].forEach((e => t.removeEventListener(e, s)))
                        };
                        ["mouseleave", "mousedown"].forEach((e => t.addEventListener(e, s)))
                    }
                }), !0), document.addEventListener("focus", L, !0), document.addEventListener("active-descendant-focus", L, !0)
            }));
            var D = s(547465),
                O = s(812265),
                I = s(144731);

            function A(e) {
                return () => {
                    e()
                }
            }
            var F = s(591800),
                V = s(593110),
                R = s(355734),
                M = s(873509);
            const H = (e = document.documentElement) => (0, M.getSelectorTreeWalker)(e, R.FOCUSABLE_SELECTOR);
            const $ = `[${V.FOCUS_TRAP_DATA_ATTRIBUTE}="true"]`;
            class U {
                constructor() {
                    this._handleMouseDown = () => {
                        this._forwardTab = void 0
                    }, this._handleKeyDown = e => {
                        this._forwardTab = void 0, [9, F.Modifiers.Shift + 9].includes((0, F.hashFromEvent)(e)) && (this._forwardTab = !e.shiftKey)
                    }, this._handleFocus = e => {
                        const t = e.target;
                        if (void 0 === this._forwardTab || !(t instanceof HTMLElement)) return;
                        const s = this._findDeepestFocusTrapElement(document.documentElement);
                        if (!(s instanceof HTMLElement) || !s || s.contains(t)) return;
                        e.preventDefault(), e.stopPropagation(), t.blur();
                        const i = s.compareDocumentPosition(t);
                        if (i & Node.DOCUMENT_POSITION_PRECEDING || i & Node.DOCUMENT_POSITION_FOLLOWING) {
                            const e = this._forwardTab ? B(s) : B(s, !0);
                            e instanceof HTMLElement && e.focus()
                        }
                    }, document.documentElement.addEventListener("focus", this._handleFocus, {
                        capture: !0
                    }), document.documentElement.addEventListener("keydown", this._handleKeyDown, {
                        capture: !0
                    }), document.documentElement.addEventListener("mousedown", this._handleMouseDown, {
                        capture: !0
                    })
                }
                destroy() {
                    document.documentElement.removeEventListener("focus", this._handleFocus, {
                        capture: !0
                    }), document.documentElement.removeEventListener("keydown", this._handleKeyDown, {
                        capture: !0
                    }), document.documentElement.removeEventListener("mousedown", this._handleMouseDown, {
                        capture: !0
                    })
                }
                _findDeepestFocusTrapElement(e) {
                    const t = e.querySelectorAll($);
                    let s = null,
                        i = -1;
                    return t.forEach((t => {
                        const n = this._calculateParentCount(t, e);
                        n > i && (i = n, s = t)
                    })), s
                }
                _calculateParentCount(e, t) {
                    let s = 0,
                        i = e.parentElement;
                    for (; i && i !== t;) "true" === i.getAttribute(V.FOCUS_TRAP_DATA_ATTRIBUTE) && s++, i = i.parentElement;
                    return s
                }
            }
            const j = A((() => new U));

            function B(e, t) {
                return t ? function(e) {
                    const t = H(e);
                    return (0, M.getLastDescendant)(t)
                }(e) : function(e) {
                    const t = H(e);
                    return (0, M.getFirstDescendant)(t)
                }(e)
            }
            const G = A((() => {
                j()
            }));
            var W = s(375185),
                q = s(859758);
            var K = s(120296),
                J = s(641261),
                X = s(665343),
                Q = s(384295),
                Y = s(383913),
                z = s(327920);
            let Z, ee;

            function te() {
                if (window.initData.lfs) {
                    const e = document.getElementsByClassName("js-admin-warning")[0];
                    document.body.removeChild(e)
                }
                let e = !0;
                [/^\/chart\//, /^\/share-your-love\//, /^\/pine\//].forEach((t => {
                    t.test(window.location.pathname) && (e = !1)
                })), e && window.location.reload()
            }

            function se(e) {
                window.user = (0, I.deepExtend)({}, e), window.TradingView.changeLoginState(!0)
            }

            function ie(e) {
                {
                    const e = document.documentElement;
                    e.classList.toggle("is-authenticated", window.is_authenticated), e.classList.toggle("is-not-authenticated", !window.is_authenticated)
                }
                window.TVSettings && window.TVSettings.sync(window.user.settings), window.is_authenticated ? (e && !1 !== window.user.profile_data_filled || void 0 === ee || ee.check(), e || (Promise.all([s.e(24032), s.e(97130), s.e(82321), s.e(19158)]).then(s.bind(s, 931666)).then((e => e.offerButtonLoginStateChangeInit())), (0, w.onGoPro)() && window.location.reload()), !1 === window.user.profile_data_filled && ((0, w.checkPageType)("mobile") || (0, v.isOnMobileAppPage)("any") || window.location.pathname.startsWith("/privacy-policy") || window.location.pathname.startsWith("/policies") || (0, C.whenDocumentReady)((() => {
                    (0, f.showSignModal)({
                        mode: "create-account",
                        onUnmountEvent: () => {
                            window.user.social_registration ? (s.e(22947).then(s.bind(s, 113452)).then((({
                                registrationEvent: e
                            }) => {
                                e("Social")
                            })), (0, J.trackGTagAdsEvent)(J.GTagEvent.RegistrationCompleted), (0, X.trackTwitterEvent)(X.TwitterEvent.RegistrationCompleted), (0, Q.trackCmEvent)(Q.CmEvent.RegistrationCompleted), delete window.user.social_registration) : i.TVXWindowEvents.emit("loginStateChange", JSON.stringify({
                                is_authenticated: window.is_authenticated,
                                user: window.user
                            }))
                        }
                    })
                }), !0), (0, n.trackEvent)("Conversion", "First login"), delete window.user.profile_data_filled), Y.availableOffers.runOrUpdate((() => {
                    window.TradingView.setTrialAvailiable((0, z.isTrialAvailableForUser)(window.user, window.is_authenticated))
                }))) : Y.availableOffers.runOrUpdate((e => {
                    Object.keys(e).forEach((t => {
                        const s = t;
                        e[s].available_for_anons || delete e[s]
                    })), window.user = {
                        username: "Guest",
                        following: "0",
                        followers: "0",
                        ignore_list: [],
                        available_offers: e
                    }, c.TVLocalStorage.removeItem("trial_availiable")
                }))
            }
            Z = window.loginStateChange ? window.loginStateChange : window.loginStateChange = new D.Delegate, Z.subscribe(null, ie), (0, b.createGroup)({
                    desc: "Support"
                }).add({
                    desc: "Open",
                    hotkey: b.Modifiers.Mod + 191,
                    handler: () => (0, y.showSupportDialog)({
                        initialState: "shortcuts"
                    })
                }), i.TVXWindowEvents.on("loginStateChange", (e => {
                    const t = JSON.parse(e);
                    window.user = t.user, window.is_authenticated = !!t.is_authenticated, Z.fire()
                })), i.TVXWindowEvents.on("signOut", (() => {
                    te()
                })), (() => {
                    const e = "user-obj-changed",
                        t = {};
                    window.crossTabSyncUserAttr = t => {
                        const s = {};
                        t instanceof Array ? t.forEach((e => {
                            s[e] = window.user[e]
                        })) : s[t] = window.user[t], i.TVXWindowEvents.emit(e, JSON.stringify(s))
                    }, i.TVXWindowEvents.on(e, (e => {
                        const s = JSON.parse(e);
                        let i;
                        for (i in s)
                            if (s.hasOwnProperty(i)) {
                                window.user[i] = s[i];
                                (t[i] || []).forEach((e => {
                                    e.fire(s[i])
                                }))
                            }
                    }))
                })(),
                window.TradingView.changeLoginState = e => {
                    window.is_authenticated = !!e, i.TVXWindowEvents.emit("loginStateChange", JSON.stringify({
                        is_authenticated: window.is_authenticated,
                        user: window.user
                    })), window.is_authenticated && S.emit(O.GLOBAL_EVENT_SIGN_IN_SUCCESS), Z.fire()
                }, window.loginUser = se, window.addEventListener("storage", (e => {
                    "login_user" === e.key && null !== e.newValue && se(JSON.parse(e.newValue))
                })), window.TradingView.signOut = () => {
                    const e = { ...window.user
                    };
                    (0, o.fetch)("/accounts/logout/", {
                        method: "POST",
                        headers: {
                            accept: "html"
                        },
                        credentials: "same-origin"
                    }).then((() => {
                        window.TradingView.changeLoginState(!1), i.TVXWindowEvents.emit("signOut"), te()
                    })).catch((() => {
                        window.user = e, window.TradingView.changeLoginState(!0)
                    }))
                }, ee = new g, window.loginRequiredDelegate = new D.Delegate, window.runOrSignIn = (e, t) => {
                    t || (t = {});
                    const s = [];
                    if (t.paidAccountCheck && s.push((() => (0, K.paidAccountCheck)({
                            successButtonText: t.paidAccountSuccessButtonText
                        }))), t.verifiedPhoneRequired) {
                        const e = () => Promise.resolve((0, q.whenVerified)({
                            showDialog: !0,
                            source: t.source,
                            doNotCheckSuspicious: t.doNotCheckSuspicious,
                            doNotCheckSocialActivity: t.doNotCheckSocialActivity,
                            customPhoneCheck: t.customPhoneCheck,
                            doNotShowConfirmation: t.doNotShowConfirmation,
                            isSuspiciousCountry: t.isSuspiciousCountry,
                            afterAllCb: t.afterAllCb
                        }));
                        s.push(e)
                    }
                    window.is_authenticated ? s.reduce(((e, t) => e.then(t)), Promise.resolve()).then(e).catch((() => {})) : (0, f.showSignModal)({
                        source: t.source,
                        sourceMeta: t.sourceMeta,
                        feature: t.feature,
                        mode: t.mode,
                        signinSuccess: e,
                        startTrial: t.startTrial,
                        onUnmountEvent: t.onUnmountEvent
                    })
                }, window.is_authenticated && i.TVXWindowEvents.on("user-status-declared", (e => {
                    window.user.declared_status = e
                })), window.onLoginStateChange = ie, window.TradingView.setTrialAvailiable = e => {
                    c.TVLocalStorage.setItem("trial_availiable", e ? "1" : "0")
                }, window.TradingView.notificationsChanged = new D.Delegate, document.body.addEventListener("click", r), G(), (0, W.initMouseClickAutoBlurHandler)()
        },
        383913: (e, t, s) => {
            "use strict";
            s.d(t, {
                availableOffers: () => n
            });
            var i = s(803912);
            const n = new class {
                constructor() {
                    this._isInvalid = !0, this._offers = {}
                }
                runOrUpdate(e) {
                    this._isInvalid ? window.requestIdleCallback ? window.requestIdleCallback((() => this._updateOffers().then(e))) : setTimeout((() => this._updateOffers().then(e)), 0) : e(this._offers)
                }
                getData() {
                    return this._offers
                }
                invalidate(e) {
                    this._isInvalid = !0, this.runOrUpdate(e ? ? (() => {}))
                }
                setInitial(e) {
                    this._isInvalid = !1, this._offers = e
                }
                async _updateOffers() {
                    return window.user.available_offers || (window.user.available_offers = {}), this._updateOffersPromise || (this._updateOffersPromise = (0, i.fetch)("/api/v1/offers/", {
                        method: "GET",
                        credentials: "include"
                    }).then((async e => {
                        const t = await e.json();
                        return delete this._updateOffersPromise, this._isInvalid = !1, this._offers = Object.entries(t).reduce(((e, [t, s]) => (s && (e[t] = s), e)), {}), window.user.available_offers = this._offers, t
                    })).catch((() => ({})))), this._updateOffersPromise
                }
            }
        },
        152745: (e, t, s) => {
            "use strict";
            s.d(t, {
                LastChanceType: () => o,
                OFFERS: () => i,
                OfferKind: () => n
            });
            const i = {
                    trial: "trial",
                    early_access: "early_access",
                    black_friday: "black_friday",
                    cyber_monday: "cyber_monday",
                    custom_discount: "custom_discount",
                    longer_cycle: "longer_cycle",
                    upgrade: "upgrade",
                    extend: "extend",
                    last_chance: "last_chance",
                    one_usd: "one_usd",
                    one_usd_yearly: "one_usd_yearly",
                    three_months: "three_months",
                    unsubscribe: "unsubscribe",
                    six_months: "six_months",
                    coupon: "coupon"
                },
                n = {
                    early_access: "early_access",
                    black_friday: "black_friday",
                    last_chance: "last_chance",
                    one_usd: "1 usd offer",
                    three_months: "3 months offer",
                    six_months: "six_months",
                    unsubscribe: "unsubscribe",
                    custom_discount: "custom_discount"
                };
            var o;
            ! function(e) {
                e.TwoWeeks = "LastChance_2w", e.TwoDays = "LastChance_2d", e.Hours = "LastChance_24h"
            }(o || (o = {}))
        },
        758514: (e, t, s) => {
            "use strict";

            function i() {
                return Promise.all([s.e(21288), s.e(83439), s.e(61171), s.e(19190), s.e(38752), s.e(38452), s.e(93240), s.e(82332), s.e(41392), s.e(85014), s.e(38110), s.e(3016), s.e(95542), s.e(67799), s.e(3491), s.e(82321), s.e(47793), s.e(24951), s.e(49009), s.e(88741), s.e(80349), s.e(67653), s.e(88536), s.e(6534), s.e(43385), s.e(46832), s.e(27800), s.e(25269), s.e(24025)]).then(s.t.bind(s, 115571, 19))
            }

            function n(e, t) {
                i().then((s => s.openPMDialog(e, t)))
            }

            function o() {
                i().then((e => e.newPrivateChatDialog()))
            }
            s.d(t, {
                newPrivateChatDialog: () => o,
                openPMDialog: () => n
            })
        },
        812265: (e, t, s) => {
            "use strict";
            s.d(t, {
                GLOBAL_EVENT_SIGN_IN_SUCCESS: () => i,
                showEmailKey: () => r,
                signupSource: () => n,
                signupSourceMeta: () => o
            });
            const i = "GLOBAL_EVENT_SIGN_IN_SUCCESS";
            const n = "signupSource",
                o = "signupSourceMeta",
                r = "auto-show-email-for-signin"
        },
        825957: (e, t, s) => {
            "use strict";
            s.d(t, {
                showSupportDialog: () => n
            });
            s(659863);
            var i = s(383913);

            function n(e) {
                return Promise.all([s.e(31935), s.e(98185), s.e(92537), s.e(15371), s.e(83439), s.e(61171), s.e(61681), s.e(98933), s.e(67780), s.e(78894), s.e(87833), s.e(98158), s.e(90579), s.e(50874), s.e(65743), s.e(67691), s.e(98681), s.e(84587), s.e(87265), s.e(43329), s.e(38452), s.e(84712), s.e(40887), s.e(16990), s.e(19175), s.e(27702), s.e(11069), s.e(41392), s.e(19715), s.e(59546), s.e(71761), s.e(66534), s.e(11194), s.e(63585), s.e(26070), s.e(65161), s.e(38490), s.e(95542), s.e(64175), s.e(52165), s.e(91961), s.e(34709), s.e(90386), s.e(82321), s.e(47793), s.e(12831), s.e(25977), s.e(24951), s.e(18276), s.e(96170), s.e(37556), s.e(94924), s.e(88536), s.e(57084), s.e(6207), s.e(47225), s.e(55576), s.e(57274)]).then(s.bind(s, 474870)).then((t => i.availableOffers.runOrUpdate((() => new t.SupportDialog(e).open()))))
            }
        },
        918943: (e, t, s) => {
            "use strict";
            async function i(e) {
                return (await Promise.all([s.e(11100), s.e(92537), s.e(15371), s.e(67780), s.e(78894), s.e(87833), s.e(90579), s.e(65743), s.e(14391), s.e(43329), s.e(38452), s.e(41392), s.e(71761), s.e(66534), s.e(11194), s.e(34330), s.e(38490), s.e(10330), s.e(49932), s.e(82321), s.e(24377), s.e(25977), s.e(86887), s.e(94231), s.e(30938), s.e(68606)]).then(s.bind(s, 980049))).createPhoneDialog(e)
            }
            async function n(e) {
                return (await Promise.all([s.e(11100), s.e(92537), s.e(15371), s.e(67780), s.e(78894), s.e(87833), s.e(90579), s.e(65743), s.e(14391), s.e(43329), s.e(38452), s.e(41392), s.e(71761), s.e(66534), s.e(11194), s.e(34330), s.e(38490), s.e(10330), s.e(49932), s.e(82321), s.e(24377), s.e(25977), s.e(86887), s.e(94231), s.e(30938), s.e(68606)]).then(s.bind(s, 980049))).createEmailDialog(e)
            }
            s.d(t, {
                createPhoneDialog: () => i,
                createSMSEmailDialog: () => n
            })
        },
        327920: (e, t, s) => {
            "use strict";
            s.d(t, {
                isTrialAvailableForUser: () => n
            });
            var i = s(152745);

            function n(e, t) {
                const s = e.available_offers || {};
                return t && void 0 !== s[i.OFFERS.trial]
            }
        },
        779893: (e, t, s) => {
            const i = s(647793);
            e.exports = i, i(document).ajaxSend(((e, t, s) => {
                s.crossDomain && !s.forceLanguageHeader || (window.locale ? t.setRequestHeader("X-Language", window.locale) : console.warn("window.locale is not defined"))
            }))
        },
        859758: (e, t, s) => {
            "use strict";
            s.d(t, {
                whenVerified: () => m
            });
            var i = s(444372),
                n = s(345848),
                o = s(918943),
                r = s(49437),
                a = s(931924),
                l = s(779893);
            let c = l.Deferred();

            function d(e, t) {
                var s = TVSettings.getBool("_phone_verif_dlg_initial", !0);
                TVSettings.setValue("_phone_verif_dlg_initial", !1), (0, n.trackEvent)("Phone verification", e + (s ? " initial" : ""), t)
            }

            function u(e) {
                const t = l.Deferred();
                return (0, o.createPhoneDialog)({
                    featureSource: e.source,
                    doNotShowConfirmation: e.doNotShowConfirmation
                }).then((s => {
                    s.on("afterOpen", (() => d("Show dialog", e.source))).on("verification:success", (s => {
                        t.resolve(s), d("Verified", e.source)
                    })).on("verification:cancel", (() => {
                        t.reject("cancelled"), d("Cancelled", e.source)
                    })).on("verification:codeExpired", (() => d("Show dialog", e.source))).open()
                })), t
            }

            function h(e = {}) {
                return new Promise((t => {
                    !window.is_authenticated || user.is_staff || user.is_superuser || user.is_pro || user.is_moderator ? t([!1]) : e.customPhoneCheck ? e.customPhoneCheck() ? t([!0, "date-joined"]) : t([!1]) : a.enabled("phone_verification") && !user.has_phone ? e.isSuspiciousCountry ? t([!0]) : !0 !== e.doNotCheckSocialActivity ? t([!0, "date-joined"]) : (!0 !== e.doNotCheckSuspicious && t([Boolean(r.TVLocalStorage.getItem("is_suspicious")), "suspicious"]), t([!0, "default"])) : t([!1])
                }))
            }

            function m(e = {}) {
                const t = l.Deferred();
                return h({
                    doNotCheckSuspicious: e.doNotCheckSuspicious,
                    doNotCheckSocialActivity: e.doNotCheckSocialActivity,
                    customPhoneCheck: e.customPhoneCheck,
                    isSuspiciousCountry: e.isSuspiciousCountry
                }).then((([n, o]) => {
                    if (!n) return c.resolve(), t.resolve();
                    if (n && e.silentPhoneVerification) return t.reject("phone_verification_required");
                    if (!e.showDialog) return c.done((() => t.resolve()));
                    const r = {
                        source: e.source,
                        doNotShowConfirmation: e.doNotShowConfirmation
                    };
                    "suspicious" !== o && (r.topMessage = i.t(null, void 0, s(220913))), u(r).done((() => t.resolve())).always((() => {
                        t.reject("phone_verification_declined"), e.afterAllCb && e.afterAllCb()
                    }))
                })).catch((e => e)), t.promise()
            }
            window.loginStateChange && loginStateChange.subscribe(null, (() => {
                window.is_authenticated && (c = l.Deferred(), h().then((([e, t]) => {
                    e || c.resolve()
                })))
            }))
        },
        190209: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                QuoteTicker: () => T
            });
            var i = s(144731),
                n = s(735566),
                o = s(536794),
                r = s(722652),
                a = s(280355),
                l = s(89831),
                c = s(51196),
                d = s(600303),
                u = s(719240),
                h = s(904207),
                m = s(927435),
                _ = s(534197);
            var g = s(572570);

            function p(e, t, s) {
                const i = (0, g.toNumberOrUndefined)(e);
                if ("economic" === t ? .type && 0 === i || void 0 === i) return;
                const n = s ? .customPriceFormatter || "volume" === t.format && new c.VolumeFormatter({
                        precision: 2
                    }) || new l.PriceFormatter({
                        priceScale: t.pricescale || 100,
                        minMove: t.minmov || 1,
                        fractional: t.fractional,
                        minMove2: t.minmove2
                    }),
                    o = void 0 !== s ? .signPositiveChange ? s.signPositiveChange : s ? .signPositive;
                return ((e, t = !0) => t ? `(${e})` : e)(n.format(i, {
                    signPositive: o,
                    signNegative: s ? .signNegative
                }), s ? .changeInBrackets)
            }
            var f = s(444372);

            function w(e) {
                switch (e) {
                    case "PCTDY":
                        return f.t(null, {
                            context: "_max_len_9"
                        }, s(291500));
                    case "PCTPAR":
                        return f.t(null, {
                            context: "_max_len_9"
                        }, s(46374));
                    default:
                        return e
                }
            }
            var v = s(416234);

            function b(e) {
                return e === v.SymbolGroup.McxFlag
            }
            var y = s(40763);
            const S = (0, n.getLogger)("QuoteTicker"),
                E = {
                    addDescriptionTitle: !0,
                    changeDirectionDownClass: "down",
                    changeDirectionUpClass: "up",
                    changeDirectionNeutralClass: "neutral",
                    changeInBrackets: !1,
                    changePercentInBrackets: !1,
                    lastPriceTimeInBrackets: !0,
                    lastReleaseDateTimeInBrackets: !0,
                    rtcTimeInBrackets: !0,
                    clientName: "quote-ticker",
                    dontDyePrice: !1,
                    fallingBg: null,
                    growingBg: null,
                    lastFallingClass: "falling",
                    lastGrowingClass: "growing",
                    quoteSession: null,
                    signNegative: !0,
                    signPositive: !1,
                    customPriceFormatter: null,
                    customTimeFormatter: null,
                    sessionStatusClassSuffix: "--for-ticker",
                    dataModeClassSuffix: "--for-ticker",
                    showInvalidSymbolStatus: !1,
                    indicatorsTooltipType: "custom",
                    lastPriceLastCharSup: !1,
                    lastPriceHighlightDiffOnly: !1,
                    initedHook: void 0,
                    setStateHook: void 0,
                    permissionDeniedHook: void 0,
                    noSuchSymbolHook: void 0
                },
                C = /[KMBT]/;

            function T(e, t, s = {}) {
                this.enabled = !0, this._symbol = e, this._symbolOriginal = null, this._options = (0, i.deepExtend)({}, E, s), !1 !== this._options.signNegative && !0 !== this._options.signNegative && delete this._options.signNegative, s.customPriceFormatter && (this._customPriceFormatter = s.customPriceFormatter), s.customTimeFormatter && (void 0 !== s.customTimeFormatter.lastPrice || void 0 !== s.customTimeFormatter.rtc ? this._timeFormatter = s.customTimeFormatter : this._timeFormatter = {
                    lastPrice: s.customPriceFormatter,
                    rtc: s.customPriceFormatter
                }), this._percentFormatter = new r.PercentageFormatter, this._defaultPriceFormatter = new l.PriceFormatter({
                    priceScale: 100
                }), this._priceFormatter = this._customPriceFormatter || this._defaultPriceFormatter, this._volumeFormatter = new c.VolumeFormatter({
                    precision: 2
                }), this._cache = {}, this._lastPrice = null, this._lastPriceFormatted = "", this._lastMinMove = 0, this._elements = {}, this._textNodes = {}, this._changeVolumeLetter = this._getChangeVolumeLetterCallback(), this._setElements(t), this._highlighters = {}, this._initHighlighters(), this._options.setStateHook && this.setStateHook(this._options.setStateHook), this.quoteSession = this._options.quoteSession || (0, _.getQuoteSessionInstance)("simple"), this._quoteSessionEventHandler = this.onData.bind(this), this._connectTimeoutId = setTimeout(this.connect.bind(this), 0)
            }

            function N(e) {
                const t = e.search(C),
                    s = t >= 0 ? e.slice(t) : "";
                return [t > 0 ? e.substring(t, 0) : 0 === t ? "" : e, s]
            }

            function k(e, t, s, i, n) {
                var o, r = null;

                function a() {
                    if (o && (clearTimeout(o), o = void 0), s || t)
                        for (var r = 0; r < e.length; r++) e[r].style.background = "";
                    if (!s || !t)
                        for (r = 0; r < e.length; r++) i && e[r].classList.remove(i), n && e[r].classList.remove(n)
                }
                return {
                    show: function(l) {
                        var c = 0;
                        if (l !== r) {
                            if (null !== r && null !== l && (c = l - r), a(), o = setTimeout(a, 750), 0 < c) {
                                if (t)
                                    for (var d = 0; d < e.length; d++) e[d].style.background = t;
                                else if (i)
                                    for (d = 0; d < e.length; d++) e[d].classList.add(i)
                            } else if (c < 0)
                                if (s)
                                    for (d = 0; d < e.length; d++) e[d].style.background = s;
                                else if (n)
                                for (d = 0; d < e.length; d++) e[d].classList.add(n);
                            null !== l && (r = l)
                        }
                    },
                    hide: a
                }
            }
            T.prototype._setElements = function(e) {
                this._container = e, this._elements.change = this._findElements(e, ["js-symbol-change", "symbol-change"]), this._elements.changeDirection = this._findElements(e, ["js-symbol-change-direction", "symbol-change-direction"]), this._elements.extHrsChangeDirection = this._findElements(e, ["js-symbol-ext-hrs-change-direction"]), this._elements.changePercent = this._findElements(e, ["js-symbol-change-pt", "symbol-change-pt"]), this._elements.description = this._findElements(e, ["js-symbol-description-name", "symbol-description-name"]), this._elements.extHrsChange = this._findElements(e, "js-symbol-ext-hrs-change"), this._elements.extHrsChangePercent = this._findElements(e, "js-symbol-ext-hrs-change-pt"), this._elements.extHrsClose = this._findElements(e, "js-symbol-ext-hrs-close"), this._elements.industry = this._findElements(e, ["js-symbol-industry", "symbol-industry"]), this._elements.last = this._findElements(e, ["js-symbol-last", "symbol-last"]), this._elements.sector = this._findElements(e, ["js-symbol-sector", "symbol-sector"]), this._elements.sessionStatus = this._findElements(e, "js-symbol-session-status"), this._elements.shortName = this._findElements(e, ["js-symbol-short-name", "symbol-short-name"]), this._elements.updateMode = this._findElements(e, "js-data-mode"), this._elements.lastPeriod = this._findElements(e, "js-symbol-last-period"), this._elements.updateMode.forEach((e => e.classList.add("i-hidden"))), this._textNodes.change = this._getOrCreateTextNodes(this._elements.change), this._textNodes.changePercent = this._getOrCreateTextNodes(this._elements.changePercent), this._textNodes.extHrsChange = this._getOrCreateTextNodes(this._elements.extHrsChange), this._textNodes.extHrsChangePercent = this._getOrCreateTextNodes(this._elements.extHrsChangePercent), this._textNodes.extHrsClose = this._getOrCreateTextNodes(this._elements.extHrsClose), this._textNodes.last = this._getOrCreateTextNodes(this._elements.last), this._textNodes.open = this._findTextNodes(e, "js-symbol-open"), this._textNodes.eps = this._findTextNodes(e, "js-symbol-eps"), this._textNodes.marketCap = this._findTextNodes(e, "js-symbol-market-cap"), this._textNodes.prevClose = this._findTextNodes(e, "js-symbol-prev-close"), this._textNodes.dividends = this._findTextNodes(e, "js-symbol-dividends"), this._textNodes.priceEarnings = this._findTextNodes(e, "js-symbol-pe"), this._textNodes.volume = this._findTextNodes(e, "js-symbol-volume"), this._textNodes.high = this._findTextNodes(e, "js-symbol-high"), this._textNodes.low = this._findTextNodes(e, "js-symbol-low"), this._textNodes.currency = this._findTextNodes(e, "js-symbol-currency"), this._textNodes.lastPriceTime = this._findTextNodes(e, "js-symbol-lp-time"), this._textNodes.lastReleaseDate = this._findTextNodes(e, "js-symbol-last-release-date"), this._textNodes.rtcTime = this._findTextNodes(e, "js-symbol-rtc-time"),
                    this._elements.lastHighlight = this._options.lastPriceHighlightDiffOnly ? this._elements.last.map((e => this._appendAndGetNewElement(e, "span"))) : this._elements.last, this._textNodes.lastHighlight = this._getOrCreateTextNodes(this._elements.lastHighlight), this._elements.lastSup = this._options.lastPriceLastCharSup ? this._elements.lastHighlight.map((e => this._appendAndGetNewElement(e, "sup"))) : [], this._textNodes.lastSup = this._getOrCreateTextNodes(this._elements.lastSup)
            }, T.prototype._findElements = function(e, t) {
                var s = (0, o.isArray)(t) ? t : [t];
                return Array.prototype.concat.apply([], s.map((t => Array.prototype.slice.call(e.getElementsByClassName(t)))))
            }, T.prototype._findTextNodes = function(e, t) {
                return this._getOrCreateTextNodes(this._findElements(e, t))
            }, T.prototype._getOrCreateTextNodes = function(e) {
                return e.map((e => {
                    var t = this._getFirstTextNode(e);
                    return t || (t = e.ownerDocument.createTextNode(""), e.appendChild(t)), t
                }))
            }, T.prototype._appendAndGetNewElement = function(e, t) {
                const s = document.createElement(t);
                return e.appendChild(s), s
            }, T.prototype._getFirstTextNode = function(e) {
                for (var t = e.childNodes, s = t.length - 1; s >= 0; s--)
                    if (3 === t.item(s).nodeType) return t.item(s);
                return null
            }, T.prototype.connect = function(e) {
                this._subscribed || (this._subscribedSymbol = e || this._symbol, this.quoteSession.subscribe(this._options.clientName, this._subscribedSymbol, this._quoteSessionEventHandler), this._subscribed = !0)
            }, T.prototype.disconnect = function() {
                clearTimeout(this._connectTimeoutId), this._subscribed && (this.quoteSession.unsubscribe(this._options.clientName, this._subscribedSymbol, this._quoteSessionEventHandler), this._subscribed = !1)
            }, T.prototype.onData = function(e, t) {
                this.enabled && ("ok" === e.status ? this.successData(e, t) : "permission_denied" === e.status ? this.onPermissionDenied(e) : "error" === e.status && this.errorData(e))
            }, T.prototype.successData = function(e, t) {
                e.values && this.setState(e.values, e, t)
            }, T.prototype.onPermissionDenied = function(e) {
                (0, y.isSfQuoteData)(e) || function(e) {
                    return !!e && (b(e.symbolname) || "permission_denied" === e.status && b(e.values ? .alternative))
                }(e) ? this._options.permissionDeniedHook ? this._options.permissionDeniedHook(e, this._symbolOriginal || this._symbol) : this.errorData(e): this.downgradeData(e)
            }, T.prototype.errorData = function(e) {
                this._options.showInvalidSymbolStatus && (this.setShortName(this._symbol), this._elements.sessionStatus.map((e => new d.MarketStatusIndicator({
                    classSuffix: this._options.sessionStatusClassSuffix,
                    el: e,
                    data: {
                        values: {
                            current_session: "invalid"
                        }
                    },
                    tooltipType: this._options.indicatorsTooltipType
                })))), this._options.noSuchSymbolHook ? (this._symbolOriginal && this.setShortName(this._symbolOriginal), this._options.noSuchSymbolHook.call(this, e, this._symbolOriginal || this._symbol)) : S.logWarn("No data for: " + this._symbol)
            }, T.prototype.downgradeData = function(e) {
                {
                    const t = e && e.values && e.values.alternative,
                        s = this._symbol === t;
                    if (!(t && -1 !== t.indexOf(":")) || s) return void this.errorData(e);
                    this._symbolOriginal = this._symbol, this._symbol = t, this._subscribed = !1, this.connect()
                }
            }, T.prototype.setState = function(e, t, i) {
                const n = i.values;
                this._isVolumeFormat = "volume" === e.format,
                    null == n.pricescale && null == n.minmov && null == n.fractional && null == n.minmove2 || (this._priceFormatter = this._customPriceFormatter || this._isVolumeFormat && this._volumeFormatter || new l.PriceFormatter({
                        priceScale: e.pricescale || 100,
                        minMove: e.minmov || 1,
                        fractional: e.fractional,
                        minMove2: e.minmove2
                    }));
                const o = this._options,
                    r = this._percentFormatter,
                    a = this._priceFormatter,
                    _ = this._defaultPriceFormatter,
                    g = this._volumeFormatter,
                    f = (e, t = !0) => t ? `(${e})` : e,
                    v = void 0 !== o.signPositiveChange ? o.signPositiveChange : o.signPositive,
                    b = e => p(e, n, o),
                    y = e => {
                        const t = r.format(e, {
                            signPositive: v,
                            signNegative: o.signNegative
                        });
                        return f(t, o.changePercentInBrackets)
                    },
                    E = a.format.bind(a),
                    C = _.format.bind(_),
                    T = g.format.bind(g),
                    N = e => null == e ? c.PLACE_HOLDER : C(e);
                o.disableChange || (this._setNodesValue(this._textNodes.change, n.change, b), this._setNodesValue(this._textNodes.changePercent, n.change_percent, y), null != n.change && (o.dontDyePrice || this._setChangeFontColor([].concat(this._elements.change, this._elements.changePercent), n.change, o.changeUpFontColor, o.changeDownFontColor, o.changeNeutralFontColor), this._setChangeDirection(this._elements.changeDirection, n.change)), this._setNodesValue(this._textNodes.extHrsChange, n.rch, b), this._setNodesValue(this._textNodes.extHrsChangePercent, n.rchp, y), null != n.rch && (o.dontDyePrice || this._setChangeFontColor([].concat(this._elements.extHrsChange, this._elements.extHrsChangePercent), n.rch, o.changeUpFontColor, o.changeDownFontColor, o.changeNeutralFontColor), this._setChangeDirection(this._elements.extHrsChangeDirection, n.rch))), this._setNodesValue(this._textNodes.prevClose, n.prev_close_price, E), this._setNodesValue(this._textNodes.dividends, e.dividends_yield, (e => null == e ? c.PLACE_HOLDER : r.format(e, {
                    signPositive: o.signPositive,
                    signNegative: o.signNegative
                })), !0);
                let k = (0, h.getTranslatedSymbolDescription)(n);
                if (k && (k = this._prepareSymbolDescription(k), this._setTextsContent(this._elements.description, k), this._options.addDescriptionTitle))
                    for (var P = 0; P < this._elements.description.length; P++) this._elements.description[P].setAttribute("title", k);
                if ((null != n.short_name || null != n.exchange) && e.short_name) {
                    var x = e.short_name;
                    "QUANDL" === e.exchange && void 0 !== e.short_name.split("/")[1] && (x = e.short_name.split("/")[1] + ", " + e.short_name.split("/")[0]), this.setShortName(x)
                }
                e["reference-last-period"] && this._elements.lastPeriod.length && Promise.all([s.e(43878), s.e(3844)]).then(s.bind(s, 800620)).then((t => {
                        this._setTextsContent(this._elements.lastPeriod, t.periodFormatter(e["reference-last-period"]))
                    })), this._elements.lastPeriod.length && void 0 === e["reference-last-period"] && this._setTextsContent(this._elements.lastPeriod, "—"), this._setLastValue(n.last_price, n.minmove2, E), this._setNodesValue(this._textNodes.extHrsClose, n.rtc, E), n.rtc && this._highlighters.extHrsClose.show(n.rtc), n.industry && this._setTextsContent(this._elements.industry, e.industry, (e => e)), n.sector && this._setTextsContent(this._elements.sector, e.sector),
                    this._elements.sessionStatus && n.current_session && (this._sessionStatusInstances ? this._sessionStatusInstances.forEach((e => e.setStatus(n.current_session))) : this._sessionStatusInstances = this._elements.sessionStatus.map((t => new d.MarketStatusIndicator({
                        classSuffix: this._options.sessionStatusClassSuffix,
                        el: t,
                        short: !0,
                        data: {
                            values: n
                        },
                        quoteSession: this.quoteSession,
                        symbol: e.original_name,
                        manualUpdate: !0,
                        tooltipType: this._options.indicatorsTooltipType,
                        sessionStatusIcon: this._options.sessionStatusIcon
                    })))), this._setNodesValue(this._textNodes.open, n.open_price, E), this._setNodesValue(this._textNodes.high, n.high_price, E), this._setNodesValue(this._textNodes.low, n.low_price, E), this._setNodesValue(this._textNodes.eps, e.earnings_per_share_basic_ttm, N, !0), this._setNodesValue(this._textNodes.priceEarnings, e.price_earnings_ttm, N, !0), this._setNodesValue(this._textNodes.marketCap, e.market_cap_basic, T, !0), this._setNodesValue(this._textNodes.volume, e.volume, T, !0);
                const L = (0, m.prepareCurrencyValue)(n);
                if (L && this._setNodesValue(this._textNodes.currency, L, w, !0), (n.lp_time || e.lp_time) && this._textNodes.lastPriceTime.length && (this._timeFormatter && this._timeFormatter.lastPrice ? this._setNodesValue(this._textNodes.lastPriceTime, f(this._timeFormatter.lastPrice(e.lp_time, e.current_session), this._options.lastPriceTimeInBrackets)) : S.logError("last price time field requested with no formatter provided")), (n.last_release_date || e.last_release_date) && this._textNodes.lastReleaseDate.length && (this._timeFormatter && this._timeFormatter.lastReleaseDate ? this._setNodesValue(this._textNodes.lastReleaseDate, f(this._timeFormatter.lastReleaseDate(e.last_release_date, e.current_session), this._options.lastReleaseDateTimeInBrackets)) : S.logError("lastReleaseDate time field requested with no formatter provided")), (n.rtc_time || e.rtc_time) && this._textNodes.rtcTime.length && (this._timeFormatter && this._timeFormatter.rtc ? this._setNodesValue(this._textNodes.rtcTime, f(this._timeFormatter.rtc(e.rtc_time, e.current_session), this._options.rtcTimeInBrackets)) : S.logError("rtc time field requested with no formatter provided")), null != n.last_price)
                    for (P = 0; P < this._elements.updateMode.length; P++) this._elements.updateMode[P].classList.remove("i-hidden");
                this._elements.updateMode && (n.update_mode || n.update_mode_seconds) && (this._updateModeInstances ? this._updateModeInstances.forEach((t => t.update({
                    values: e
                }))) : this._updateModeInstances = this._elements.updateMode.map((t => new u.DataModeIndicator({
                    classSuffix: this._options.dataModeClassSuffix,
                    el: t,
                    data: {
                        values: e
                    },
                    modeInterval: e.update_mode_seconds,
                    short: !0,
                    tooltipType: this._options.indicatorsTooltipType
                })))), this._setStateHook && this._setStateHook(t.values, i.values, t.complete, this.getOptions()), this._lastPrice ? this._highlighters.last.show(e.last_price) : null === this._lastPrice && (this._container.classList.add("quote-ticker-inited"), "function" == typeof this._options.initedHook && this._options.initedHook("last_price" in e)), this._lastPrice = e.last_price
            }, T.prototype._setNodesValue = function(e, t, s, i) {
                if (null != t || i)
                    for (var n = "function" == typeof s ? s(t) : t, o = 0; o < e.length; o++) e[o].nodeValue = n
            }, T.prototype._setTextsContent = function(e, t, s) {
                if (e && e.length && t)
                    for (var i = "function" == typeof s ? s(t) : t, n = 0; n < e.length; n++) e[n].textContent = i
            }, T.prototype._setLastValue = function(e, t, s) {
                if (null == e) return;
                const i = "function" == typeof s ? s(e) : String(e);
                if (i === this._lastPriceFormatted) return;
                const [n, o, r] = this._options.lastPriceHighlightDiffOnly ? this._getLastValueStringDiff(this._lastPriceFormatted, i) : ["", i, ""], a = n, l = this._calculatePipetteDigits(t), [c, d] = this._options.lastPriceLastCharSup && l ? [o.slice(0, -l), o.slice(-l)] : [o, ""];
                this._options.lastPriceHighlightDiffOnly && (this._isVolumeFormat && this._changeVolumeLetter.call(this, r), this._setNodesValue(this._textNodes.last, a)), this._setNodesValue(this._textNodes.lastHighlight, c), this._setNodesValue(this._textNodes.lastSup, d), this._lastPriceFormatted = i
            }, T.prototype._getChangeVolumeLetterCallback = function() {
                let e;
                return function(t) {
                    t !== e && (e = t, this._elements.last.forEach((t => {
                        3 !== t.childNodes.length ? t.appendChild(document.createTextNode(e)) : t.childNodes[2].nodeValue = e
                    })))
                }
            }, T.prototype._getLastValueStringDiff = function(e, t) {
                if (e === t) {
                    const [e, s] = N(t);
                    return [e, "", s]
                }
                let s = 0;
                for (; e[s] === t[s];) s++;
                const [i, n] = N(t.slice(s));
                return [t.slice(0, s), i, n]
            }, T.prototype._calculatePipetteDigits = function(e) {
                return e && e !== this._lastMinMove && (this._lastMinMove = e), this._lastMinMove ? ("" + this._lastMinMove).length - 1 : 0
            }, T.prototype._setChangeFontColor = function(e, t, s, i, n) {
                for (var o = a.PriceColorer.formatSign(t, {
                        up: s,
                        down: i,
                        neutral: n
                    }), r = 0; r < e.length; r++) e[r].style.color = o
            }, T.prototype._setChangeDirection = function(e, t) {
                for (var s = 0; s < e.length; s++) {
                    var i = e[s].classList;
                    i.toggle(this._options.changeDirectionUpClass, t > 0), i.toggle(this._options.changeDirectionDownClass, t < 0), i.toggle(this._options.changeDirectionNeutralClass, 0 === t)
                }
            }, T.prototype.setShortName = function(e = "") {
                this._setTextsContent(this._elements.shortName, e)
            }, T.prototype._prepareSymbolDescription = function(e) {
                var t = this._getCache("symbol-description:" + e);
                return t || (t = e, this._setCache("symbol-description:" + e, t), t)
            }, T.prototype._initHighlighters = function() {
                this._highlighters.last = new k(this._elements.lastHighlight, this._options.growingBg, this._options.fallingBg, this._options.lastGrowingClass, this._options.lastFallingClass), this._highlighters.extHrsClose = new k(this._elements.extHrsClose, this._options.growingBg, this._options.fallingBg, this._options.lastGrowingClass, this._options.lastFallingClass)
            }, T.prototype.disable = function() {
                this.enabled = !1, this.disconnect()
            }, T.prototype.enable = function() {
                this.enabled = !0, this.connect()
            }, T.prototype.setStateHook = function(e) {
                null === e && this._setStateHook ? delete this._setStateHook : "function" == typeof e && (this._setStateHook = e)
            }, T.prototype._setCache = function(e, t) {
                null == t ? delete this._cache[e] : this._cache[e] = t
            }, T.prototype._getCache = function(e) {
                return this._cache && this._cache[e]
            }, T.prototype.getOptions = function() {
                return this._options
            }
        },
        819982: (e, t, s) => {
            "use strict";
            var i = s(707934).createGoProDialog,
                n = s(678708).showSignModal;
            window.TVDialogs = {
                showSignInDialog: function(e) {
                    return n(e)
                },
                showGoProDialog: function(e) {
                    i(e)
                }
            }
        },
        904653: (e, t, s) => {
            "use strict";

            function i(e) {
                let t = null;
                return (s, ...i) => (t ? .abort(), t = new AbortController, s ? .aborted ? t.abort() : s ? .addEventListener("error", (() => t ? .abort()), {
                    once: !0
                }), e(t.signal, ...i))
            }

            function n(e) {
                if (!l(e)) throw e
            }

            function o(e) {
                if (l(e)) throw e
            }

            function r(e) {
                return e ? .aborted ? Promise.reject(a()) : new Promise(((t, s) => {
                    e ? .addEventListener("abort", (() => s(a())), {
                        once: !0
                    })
                }))
            }

            function a() {
                return new DOMException("Aborted", "AbortError")
            }

            function l(e) {
                return e instanceof Error && "AbortError" === e.name
            }

            function c(e, t) {
                return Promise.race([r(e), t])
            }
            async function d(e, t) {
                let s;
                try {
                    await c(e, new Promise((e => {
                        s = setTimeout(e, t)
                    })))
                } finally {
                    clearTimeout(s)
                }
            }
            s.d(t, {
                createAbortError: () => a,
                delay: () => d,
                isAbortError: () => l,
                respectAbort: () => c,
                respectLatest: () => i,
                rethrowAbortError: () => o,
                skipAbortError: () => n
            })
        },
        925049: (e, t, s) => {
            "use strict";

            function i() {
                let e, t;
                return {
                    promise: new Promise(((s, i) => {
                        e = s, t = i
                    })),
                    reject: t,
                    resolve: e
                }
            }
            s.d(t, {
                createDeferredPromise: () => i
            })
        },
        490778: (e, t, s) => {
            "use strict";
            e.exports = s.p + "desktop.48bb0acc31aeb2422416.webp"
        },
        901896: (e, t, s) => {
            "use strict";
            e.exports = s.p + "tablet.5ed26c209de7e1b5845d.webp"
        },
        735566: (e, t, s) => {
            "use strict";
            var i;
            s.r(t), s.d(t, {
                    LOGLEVEL: () => i,
                    getLogHistory: () => w,
                    getLogLevel: () => h,
                    getLogger: () => b,
                    getRawLogHistory: () => p,
                    isHighRateEnabled: () => m,
                    loggingOff: () => S,
                    loggingOn: () => y,
                    serializeLogHistoryEntry: () => f,
                    setHighRateStatus: () => g,
                    setLogLevel: () => _
                }),
                function(e) {
                    e[e.ERROR = 1] = "ERROR", e[e.WARNING = 2] = "WARNING", e[e.INFO = 3] = "INFO", e[e.NORMAL = 4] = "NORMAL", e[e.DEBUG = 5] = "DEBUG"
                }(i || (i = {}));
            let n = 0;
            const o = [];
            let r = null,
                a = null,
                l = null,
                c = null,
                d = i.WARNING,
                u = !1;

            function h() {
                return d
            }

            function m() {
                return u
            }

            function _(e) {
                e = Math.max(i.ERROR, Math.min(i.DEBUG, e)), d = e
            }

            function g(e) {
                u = e
            }

            function p(e, t) {
                let s = o.reduce(((e, t) => e.concat(t)), []);
                return s.sort(((e, t) => e.id - t.id)), void 0 !== t && (s = s.filter((e => e.subSystemId === t))), "number" == typeof e && (s = s.slice(-e)), s
            }

            function f(e) {
                return new Date(e.timestamp).toISOString() + ":" + e.subSystemId + ":" + e.message.replace(/"/g, "'")
            }
            const w = (e, t) => function(e, t) {
                let s, i = 0,
                    n = 0;
                for (s = e.length - 1; s >= 1 && (i += 8 * (1 + encodeURIComponent(e[s]).length), !(s - 1 > 0 && (n = 8 * (1 + encodeURIComponent(e[s - 1]).length), i + n > t))); s--);
                return e.slice(s)
            }(p(e, t).map(f), 75497472);

            function v(e, t, s, o) {
                if (t === a && o.id === l) return;
                const u = new Date;
                if (e <= i.NORMAL && function(e, t, s, i, o) {
                        "function" == typeof structuredClone && (t = structuredClone(t));
                        const r = {
                            id: n,
                            message: t,
                            subSystemId: i,
                            timestamp: Number(e)
                        };
                        n += 1, s.push(r), void 0 !== o && s.length > o && s.splice(0, 1)
                    }(u, t, s, o.id, o.maxCount), e <= d && (!o.highRate || m()) && (!r || o.id.match(r))) {
                    const s = u.toISOString() + ":" + o.id + ":" + t;
                    switch (e) {
                        case i.DEBUG:
                            console.debug(s);
                            break;
                        case i.INFO:
                        case i.NORMAL:
                            o.color ? console.log("%c" + s, "color: " + o.color) : console.log(s);
                            break;
                        case i.WARNING:
                            console.warn(s);
                            break;
                        case i.ERROR:
                            console.error(s)
                    }
                    a = t, l = o.id, null !== c && clearTimeout(c), c = setTimeout((() => {
                        a = null, l = null, c = null
                    }), 1e3)
                }
            }

            function b(e, t = {}) {
                const s = [];
                o.push(s);
                const n = Object.assign(t, {
                    id: e
                });

                function r(e) {
                    return t => v(e, String(t), s, n)
                }
                return {
                    logDebug: r(i.DEBUG),
                    logError: r(i.ERROR),
                    logInfo: r(i.INFO),
                    logNormal: r(i.NORMAL),
                    logWarn: r(i.WARNING)
                }
            }
            const y = (e, t) => {
                    _(i.DEBUG), u = Boolean(e), r = t || null
                },
                S = () => {
                    _(i.INFO)
                }
        },
        23482: (e, t, s) => {
            "use strict";
            s.d(t, {
                isAndroid: () => _,
                isAnyMobile: () => v,
                isBlackBerry: () => g,
                isChrome: () => a,
                isEdge: () => c,
                isFF: () => l,
                isIOS: () => p,
                isIPad: () => w,
                isLinux: () => m,
                isMac: () => u,
                isOperaMini: () => f,
                isSafari: () => d,
                isWindows: () => h,
                mobiletouch: () => o,
                touch: () => r
            });
            const i = "undefined" != typeof window && "undefined" != typeof navigator,
                n = i && "ontouchstart" in window,
                o = i && n && "onorientationchange" in window,
                r = i && (n || !!navigator.maxTouchPoints),
                a = i && window.chrome && window.chrome.runtime,
                l = i && window.navigator.userAgent.toLowerCase().indexOf("firefox") > -1,
                c = i && /\sEdge\/\d\d\b/.test(navigator.userAgent),
                d = i && Boolean(navigator.vendor) && navigator.vendor.indexOf("Apple") > -1 && -1 === navigator.userAgent.indexOf("CriOS") && -1 === navigator.userAgent.indexOf("FxiOS"),
                u = i && /mac/i.test(navigator.platform),
                h = i && /Win32|Win64/i.test(navigator.platform),
                m = i && /Linux/i.test(navigator.platform),
                _ = i && /Android/i.test(navigator.userAgent),
                g = i && /BlackBerry/i.test(navigator.userAgent),
                p = i && /iPhone|iPad|iPod/.test(navigator.platform),
                f = i && /Opera Mini/i.test(navigator.userAgent),
                w = i && ("MacIntel" === navigator.platform && navigator.maxTouchPoints > 1 || /iPad/.test(navigator.platform)),
                v = _ || g || p || f
        }
    }
]);