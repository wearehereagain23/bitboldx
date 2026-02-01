(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [93579], {
        150335: (e, t) => {
            "use strict";

            function s(e) {
                return Math.round(1e10 * e) / 1e10
            }
            t.isNumber = void 0, t.isNumber = function(e) {
                return "number" == typeof e && isFinite(e)
            }
        },
        76983: e => {
            e.exports = {}
        },
        288194: e => {
            e.exports = {}
        },
        828133: e => {
            e.exports = {
                "css-value-copyright-transition-params": ".6s 0s cubic-bezier(.4, .01, .22, 1)",
                "css-value-copyright-transition-params-half-time": ".3s 0s cubic-bezier(.4, .01, .22, 1)",
                label: "label-dzbd7lyV",
                logoWrap: "logoWrap-dzbd7lyV",
                expandedWithTransition: "expandedWithTransition-dzbd7lyV",
                expandedByClick: "expandedByClick-dzbd7lyV",
                start: "start-dzbd7lyV",
                end: "end-dzbd7lyV",
                snap: "snap-dzbd7lyV",
                top: "top-dzbd7lyV",
                bottom: "bottom-dzbd7lyV",
                large: "large-dzbd7lyV",
                expanded: "expanded-dzbd7lyV",
                label__link: "label__link-dzbd7lyV"
            }
        },
        189710: e => {
            e.exports = {}
        },
        62889: (e, t, s) => {
            "use strict";
            s.d(t, {
                copyrightLabel: () => c
            });
            var a, n = s(444372),
                i = s(497754),
                o = s(536794),
                r = s(995683),
                l = s(828133);

            function c({
                svgText: e,
                icon: t,
                theme: c,
                url: d,
                mode: m,
                verticalPosition: h = a.Vertical.Bottom,
                horizontalPosition: p = a.Horizontal.End,
                snapToEdge: g = !0,
                isExpanded: u = !1,
                className: b
            }) {
                let _;
                switch (m) {
                    case "new":
                    case "with_border":
                    case "large_trade":
                        _ = (0, o.clone)(c);
                        break;
                    default:
                        _ = (0, r.mergeThemes)((0, o.clone)(l), c)
                }
                const y = document.createElement("span");
                let x;
                d && (x = document.createElement("a"), x.classList.add(..._.label__link.split(/\s/)), x.href = d, x.target = "_blank", x.rel = "noopener noreferrer", x.setAttribute("data-target-type", "copyright"), x.ariaLabel = n.t(null, void 0, s(15572)), y.append(x)), y.className = i(_.label, p === a.Horizontal.Start && _.start, p === a.Horizontal.End && _.end, h === a.Vertical.Top && _.top, h === a.Vertical.Bottom && _.bottom, g && "large_trade" !== m && _.snap, "large_old" === m && _.large, (u || "large_trade" === m) && _.expanded, b, "js-copyright-label"), y.addEventListener("click", (() => {
                    function e() {
                        y.classList.remove(_.expandedByClick), y.removeEventListener("mouseleave", e)
                    }
                    y.classList.contains(_.expandedWithTransition) || y.classList.contains(_.expanded) || (y.classList.contains(_.expandedByClick) ? d || e() : (y.classList.add(_.expandedByClick), y.addEventListener("mouseleave", e)))
                }));
                const w = document.createElement("span");
                w.className = _.logoWrap, w.innerHTML = t;
                const v = document.createElement("span");
                return v.className = _.svgTextWrap, v.innerHTML = e, y.append(w, v), [y, _]
            }! function(e) {
                let t, s;
                ! function(e) {
                    e[e.Bottom = 0] = "Bottom", e[e.Top = 1] = "Top"
                }(t = e.Vertical || (e.Vertical = {})),
                function(e) {
                    e[e.Start = 0] = "Start", e[e.End = 1] = "End"
                }(s = e.Horizontal || (e.Horizontal = {}))
            }(a || (a = {}))
        },
        351079: (e, t, s) => {
            "use strict";
            s.d(t, {
                createCopyrightLabel: () => o
            });
            var a = s(497754),
                n = s(62889),
                i = s(952598);

            function o({
                sheriffOptions: e,
                ...t
            }) {
                const [s, o] = (0, n.copyrightLabel)(t), r = e && e.includes(i.KnownAction.Expand), l = e && e.includes(i.KnownAction.LargeTradeLogo);
                return s.className = a(s.className, (r || l) && o.expandedWithTransition), s
            }
        },
        952598: (e, t, s) => {
            "use strict";
            var a;
            s.d(t, {
                    KnownAction: () => a,
                    widgetSheriffActions: () => n
                }),
                function(e) {
                    e.Expand = "expand-logo", e.LargeTradeLogo = "large-trade-logo"
                }(a || (a = {}));
            const n = new Set([a.Expand, a.LargeTradeLogo])
        },
        107739: (e, t, s) => {
            "use strict";
            s(256225), s(638456), s(957259);
            var a = s(331633),
                n = s(903972),
                i = s(283834),
                o = s(762553),
                r = s(35946),
                l = s(444372),
                c = (s(288194), s(920057)),
                d = s(820028),
                m = (s(189710), s(780237)),
                h = s(927301),
                p = s(607546),
                g = s(17966),
                u = s(909627);
            class b extends m.TickerItemAbstract {
                _getClass() {
                    return "tv-ticker-item-change"
                }
                _getView() {
                    const e = this._symbolData.title || this._symbolData.description || "",
                        t = this._symbolData.last || "",
                        s = this._symbolData.change || "",
                        a = this._symbolData.changePercent ? `(${this._symbolData.changePercent})` : "",
                        n = this._options.isEmbedWidget,
                        i = this._options.showSymbolLogo,
                        o = {
                            head: this._getElementClass("head"),
                            icon: this._getElementClass("icon"),
                            title: this._getElementClass("title"),
                            sessionStatus: this._getElementClass("session-status"),
                            last: this._getElementClass("last"),
                            updateMode: this._getElementClass("update-mode"),
                            body: this._getElementClass("body"),
                            changeDirection: this._getElementClass("change-direction"),
                            changePercent: this._getElementClass("change-percent"),
                            change: this._getElementClass("change")
                        };
                    return `<div class="${o.head}"><div class="js-header-icon">\n\t\t\t\t\t${i?(0,g.getCircleLogoAnyHtml)({logoUrls:[],size:"xxxsmall",className:o.icon}):""}\n\t\t\t\t</div><span class="${o.title}${e?"":" js-symbol-description-name"}${n?"":` ${o.title}--uppercase`} apply-overflow-tooltip"></span><span class="${o.sessionStatus}"><span class="js-symbol-session-status"></span></span><span class="${o.last} js-symbol-last apply-overflow-tooltip">${(0,h.htmlEscape)(t)}</span><span class="${o.updateMode}"><span class="js-data-mode"></span></span></div><div class="${o.body} js-symbol-change-direction"><span class="${o.changeDirection}">${u}</span><span class="${o.changePercent} js-symbol-change-pt">${(0,h.htmlEscape)(a)}</span><span class="${o.change} js-symbol-change">${(0,h.htmlEscape)(s)}</span></div>`
                }
                _getTickerOptions() {
                    return {
                        dontDyePrice: !0,
                        signPositive: !1,
                        signNegative: !1,
                        changeDirectionUpClass: `${this._getElementClass("body")}--up`,
                        changeDirectionDownClass: `${this._getElementClass("body")}--down`,
                        lastGrowingClass: `${this._getElementClass("last")}--growing`,
                        lastFallingClass: `${this._getElementClass("last")}--falling`,
                        setStateHook: this._options.showSymbolLogo ? (0, p.getLogoUrlsHook)((e => {
                            const t = this._getElementClass("with-icon");
                            this._el.classList.add(t), this._renderSymbolLogo(e, "xxxsmall")
                        })) : void 0
                    }
                }
            }
            const _ = l.t(null, void 0, s(381166));

            function y(e, t) {
                const s = e.length;
                let a;
                return a = t < 0 ? s + t % s : t % s, e[a]
            }
            var x = s(901107),
                w = s(158832),
                v = s(23203),
                f = (s(76983), s(631013));
            const k = window.initData.widgetDefaults,
                E = (0, o.extractWidgetSettingsFromInitData)(),
                C = (0, i.filterUtmInfo)(E);
            try {
                (0, f.trackWidgetLoadMetaInfo)({
                    widget_id: "tickers",
                    symbols: JSON.stringify(E.symbols.map((e => e.proName || ""))),
                    customer: E.customer
                })
            } catch {}
            const L = function(e) {
                if (!Array.isArray(e)) return console.error("`settings.symbols` should be an array"), !1;
                if (!e.every(n.validateSymbolData)) return console.warn("Every element of `settings.symbols` requires property `proName` or `shortName`"), !1;
                return !0
            }(E.symbols) ? E.symbols : k.symbols;
            L.forEach((function(e) {
                const t = e.proName || e.shortName;
                if (!e.linkPage)
                    if (E.linkPageTemplate) {
                        const t = e.proName || "",
                            s = e.shortName || "";
                        e.linkPage = (0, v.makeTemplateSymbolUrl)((0, w.replaceOldPlaceholders)(E.linkPageTemplate), {
                            proName: t,
                            shortName: s
                        })
                    } else e.linkPage = (0, r.makeWidgetSymbolLink)({
                        symbol: t,
                        customUrl: E.largeChartUrl,
                        utmInfo: C
                    })
            }));
            const T = E.colorTheme;
            T && (0, a.setTheme)(T);
            const S = E.isTransparent,
                I = E.showSymbolLogo,
                N = document.getElementById("widget-ticker-container"),
                V = (0, x.createEmbedWidgetWrapper)(N, "tickers", C, {
                    locale: window.locale || "en",
                    isWhiteLabel: E.whitelabel
                }),
                z = {
                    isEmbedWidget: !0,
                    isTransparent: S,
                    showSymbolLogo: I
                };
            new class {
                constructor(e, t, s) {
                    this._container = e, this._numberItemsCanBeShown = new d.WatchedValue(0), this._options = s || {}, this._symbols = t, this._tickerItems = [], this._tickerItemsVisible = [], this._removeResizeListener = this._init()
                }
                onResize() {
                    this._updateNumberItemsCanBeShown()
                }
                _init() {
                    this._stopLoader(), this._numberItemsCanBeShown.subscribe(this._update.bind(this)), setTimeout(this._updateNumberItemsCanBeShown.bind(this), 66), this._container.classList.toggle("tv-widget-ticker--transparent", Boolean(this._options.isTransparent));
                    const e = (0, c.default)(this.onResize.bind(this), 66, {
                        leading: !1,
                        trailing: !0
                    });
                    return window.addEventListener("resize", e, !1), () => {
                        window.removeEventListener("resize", e), this._numberItemsCanBeShown.unsubscribe(null)
                    }
                }
                _stopLoader() {
                    const e = this._container.querySelector(".tv-widget-ticker__loader");
                    e && e.classList.remove("i-loading")
                }
                _updateNumberItemsCanBeShown() {
                    let e = 0,
                        t = this._container.offsetWidth;
                    if (t) {
                        const e = window.getComputedStyle(this._container);
                        t = this._container.offsetWidth - parseFloat(e.getPropertyValue("padding-left")) - parseFloat(e.getPropertyValue("padding-right")) - parseFloat(e.getPropertyValue("border-left-width")) - parseFloat(e.getPropertyValue("border-right-width"))
                    }
                    t && (e = Math.floor(t / 200), e < 1 ? e = 1 : e > this._symbols.length && (e = this._symbols.length)), this._numberItemsCanBeShown.setValue(e)
                }
                _update() {
                    const e = this._tickerItemsVisible.length,
                        t = this._numberItemsCanBeShown.value();
                    e < t ? this._addTickerItems(e, t - 1) : t < e && this._removeTickerItems(t)
                }
                _addTickerItems(e, t) {
                    const s = [];
                    for (let a = e; a <= t; ++a) {
                        let e = this._tickerItems[a];
                        if (e) e.start();
                        else {
                            const t = y(this._symbols, a);
                            e = new b(t, void 0, this._options), s.push(e)
                        }
                        this._addItemToDOM(e), this._tickerItemsVisible[a] = e
                    }
                    this._tickerItems = this._tickerItems.concat(s)
                }
                _removeTickerItems(e) {
                    this._tickerItemsVisible.splice(e).forEach((e => {
                        e.stop(), this._removeItemFromDOM(e)
                    }))
                }
                _addItemToDOM(e) {
                    let t = this._container.querySelector(".tv-widget-ticker__row");
                    t || (t = document.createElement("div"), t.classList.add("tv-widget-ticker__row"), this._container.appendChild(t)), e.onError.subscribe(null, (() => {
                        this._removeResizeListener(), this._showSFWarning(e), e.stop(), e.displayPlaceholderLetter()
                    }), !0);
                    const s = e.getElement();
                    s.classList.add("tv-widget-ticker__item"), t.appendChild(s)
                }
                _removeItemFromDOM(e) {
                    const t = e.getElement();
                    t && t.parentNode && t.parentNode.removeChild(t)
                }
                _showSFWarning(e) {
                    const t = e.getElement();
                    if (t.getElementsByClassName("js-exclamationed-symbol").length) return;
                    const s = document.createElement("span");
                    s.classList.add("tv-widget-ticker__symbol-exclamation-mark", "js-exclamationed-symbol", "apply-common-tooltip"), s.setAttribute("title", _);
                    const a = t.getElementsByClassName("apply-overflow-tooltip").item(0);
                    a && a.appendChild(s)
                }
            }(V, L, z)
        },
        623213: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                guid: () => i,
                randomHash: () => o,
                randomHashN: () => r
            });
            const a = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx",
                n = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

            function i() {
                return a.replace(/[xy]/g, (e => {
                    const t = 16 * Math.random() | 0;
                    return ("x" === e ? t : 3 & t | 8).toString(16)
                }))
            }

            function o() {
                return r(12)
            }

            function r(e) {
                let t = "";
                for (let s = 0; s < e; ++s) {
                    const e = Math.floor(Math.random() * n.length);
                    t += n[e]
                }
                return t
            }
        },
        909627: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 8"><path fill="none" stroke="currentcolor" stroke-linecap="round" stroke-width="2" d="m1 6 5-4 5 4"/></svg>'
        }
    },
    e => {
        e.O(0, [56316, 37132, 83439, 38752, 98681, 80259, 3579, 55822, 44883, 46038, 68558, 69022, 45953, 61127, 63985, 36511, 42824, 33786, 78326, 84707], (() => {
            return t = 107739, e(e.s = t);
            var t
        }));
        e.O()
    }
]);