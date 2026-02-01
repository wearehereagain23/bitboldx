"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [48466], {
        129592: (e, t, n) => {
            n.d(t, {
                createGroup: () => d,
                keyboardPressedKeysState: () => s,
                pressedKeys: () => a,
                registerWindow: () => l
            });
            var o = n(163586),
                r = n(764250);
            n(591800);
            const i = new o.ActionManager,
                a = i.pressedKeys(),
                s = i.keyboardPressedKeysState();

            function d(e) {
                return new r.ActionGroup(i, e)
            }

            function l(e) {
                i.listen(e)
            }
        },
        591800: (e, t, n) => {
            n.d(t, {
                Modifiers: () => i,
                hashFromEvent: () => s,
                hotkeyHashToAriaKeyshortcuts: () => h,
                humanReadableHash: () => u,
                humanReadableModifiers: () => d,
                isMacKeyboard: () => r,
                modifiersFromEvent: () => a
            });
            var o = n(23482);
            const r = o.isMac || o.isIOS;
            var i;

            function a(e) {
                let t = 0;
                return e.shiftKey && (t += 1024), e.altKey && (t += 512), e.ctrlKey && (t += 256), e.metaKey && (t += 2048), t
            }

            function s(e) {
                return a(e) | e.keyCode
            }! function(e) {
                e[e.None = 0] = "None", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Mod = r ? 2048 : 256] = "Mod", e[e.Control = 256] = "Control", e[e.Meta = 2048] = "Meta"
            }(i || (i = {}));

            function d(e, t = !r) {
                let n = "";
                return 256 & e && (n += m(r ? "^" : "Ctrl", t)), 512 & e && (n += m(r ? "⌥" : "Alt", t)), 1024 & e && (n += m(r ? "⇧" : "Shift", t)), 2048 & e && (n += m(r ? "⌘" : "Win", t)), n
            }
            const l = {
                    9: "⇥",
                    13: "↵",
                    27: "Esc",
                    8: r ? "⌫" : "Backspace",
                    32: "Space",
                    35: "End",
                    36: "Home",
                    37: "←",
                    38: "↑",
                    39: "→",
                    40: "↓",
                    45: "Ins",
                    46: "Del",
                    188: ",",
                    191: "/"
                },
                c = {
                    9: "Tab",
                    13: "Enter",
                    27: "Esc",
                    8: "Backspace",
                    32: "Space",
                    35: "End",
                    36: "Home",
                    37: "ArrowLeft",
                    38: "ArrowUp",
                    39: "ArrowRight",
                    40: "ArrowDown",
                    45: "Ins",
                    46: "Del",
                    188: ",",
                    191: "/"
                };
            for (let e = 1; e <= 16; e++) l[e + 111] = `F${e}`, c[e + 111] = `F${e}`;

            function u(e) {
                let t = d(e);
                const n = 255 & e;
                return t += n in l ? l[n] : String.fromCharCode(n), t
            }

            function m(e, t) {
                return `${e}${t?" + ":r?" ":""}`
            }

            function h(e) {
                const t = [];
                256 & e && t.push("Ctrl"), 512 & e && t.push("Alt"), 1024 & e && t.push("Shift"), 2048 & e && t.push("Meta");
                const n = 255 & e;
                return n in l ? t.push(l[n]) : t.push(String.fromCharCode(n)), t.join("+")
            }
        },
        607423: (e, t, n) => {
            n.d(t, {
                isNativeUIInteraction: () => i,
                isTextEditingField: () => r
            });
            var o = n(591800);

            function r(e) {
                if ("INPUT" === e.tagName) {
                    const t = e.type;
                    return "text" === t || "email" === t || "number" === t || "password" === t || "search" === t || "tel" === t || "url" === t
                }
                return "TEXTAREA" === e.tagName || e.isContentEditable
            }

            function i(e, t) {
                if (!t) return !1;
                const n = 255 & e;
                if (27 === n || n >>> 4 == 7) return !1;
                switch (e ^ n) {
                    case o.Modifiers.Alt:
                        return (38 === n || 40 === n) && "SELECT" === t.tagName || r(t);
                    case o.Modifiers.Alt + o.Modifiers.Shift:
                        return r(t);
                    case o.Modifiers.Mod:
                        if (67 === n || !o.isMacKeyboard && 45 === n) {
                            const e = t.ownerDocument && t.ownerDocument.getSelection();
                            if (e && !e.isCollapsed) return !0
                        }
                        return r(t);
                    case o.Modifiers.Mod + o.Modifiers.Shift:
                        return n >= 33 && n <= 40 && r(t);
                    case o.Modifiers.Shift:
                    case 0:
                        return 9 === n ? !(!t.ownerDocument || t === t.ownerDocument.body || t === t.ownerDocument.documentElement) : (! function(e) {
                            if ("BUTTON" === e.tagName) return !0;
                            if ("INPUT" === e.tagName) {
                                const t = e.type;
                                if ("submit" === t || "button" === t || "reset" === t || "checkbox" === t || "radio" === t) return !0
                            }
                            return !1
                        }(t) || 13 === n || 32 === n || 9 === n) && ("form" in t || t.isContentEditable)
                }
                return !1
            }
        },
        604286: (e, t, n) => {
            n.d(t, {
                hotKeyDeserialize: () => i,
                hotKeySerialize: () => r
            });
            var o = n(927301);

            function r(e) {
                return (0, o.htmlEscape)(JSON.stringify(e))
            }

            function i(e) {
                return JSON.parse((0, o.decodeHTMLEntities)(e))
            }
        },
        673747: (e, t, n) => {
            n.r(t), n.d(t, {
                hide: () => E,
                show: () => p,
                showOnElement: () => h,
                tempForceHide: () => b,
                tooltipClickHandler: () => y,
                updateTooltipText: () => v
            });
            var o = n(778785),
                r = n(650151),
                i = n(799786),
                a = n(112539),
                s = n(630112),
                d = n(471802);
            let l = !1,
                c = null,
                u = null;
            o.mobiletouch || (document.addEventListener("mouseover", f, !0), document.addEventListener("focus", (function(e) {
                const t = e.target;
                if (!(t instanceof HTMLElement && t.closest('[data-tooltip-show-on-focus="true"]') && t.matches(":focus-visible"))) return;
                f(e, !0)
            }), {
                capture: !0
            }), document.addEventListener("active-descendant-focus", (function(e) {
                e.target instanceof HTMLElement && f(e, !0)
            }), {
                capture: !0
            }));
            const m = new MutationObserver((() => {
                    if (c && c.options.target) {
                        let e;
                        e = "isConnected" in c.options.target ? c.options.target.isConnected : document.body.contains(c.options.target), e || E()
                    }
                })),
                h = (e, t = {}) => {
                    const {
                        content: n,
                        ...o
                    } = L(t), r = d.getDataFromTarget(e), i = Object.assign(r, o);
                    return "none" !== n.type && (i.content = n), !("none" === i.content.type && !i.hotkey) && (i.target = e, p(i), !0)
                },
                p = e => {
                    const t = L(e),
                        n = d.getTooltip(t);
                    if (c = {
                            options: t,
                            element: n
                        }, (0, s.setTooltip)(n), (0, a.clearSchedule)(), !l) return d.hideTooltip(n), void(0, a.scheduleRender)((() => w(n)), function(e) {
                        return "number" != typeof e.tooltipDelay || isNaN(e.tooltipDelay) ? 500 : e.tooltipDelay
                    }(t));
                    const {
                        tooltipDebounce: o
                    } = e;
                    "number" != typeof o || isNaN(o) ? w(n) : (0, a.scheduleRender)((() => w(n)), o)
                },
                v = e => d.updateTooltipTextFromTarget(e);

            function f(e, t) {
                if ("sourceCapabilities" in e && e.sourceCapabilities ? .firesTouchEvents) return;
                const n = function(e, t, n) {
                    const o = [];
                    for (; e && e !== t;) e.classList && e.classList.contains(n) && o.push(e), e = e.parentElement || T(e.parentNode);
                    return o
                }(e.target, e.currentTarget, "apply-common-tooltip");
                for (const o of n) {
                    if (e instanceof MouseEvent)
                        if ("buttons" in e) {
                            if (1 & e.buttons) continue
                        } else if (1 === e.which) continue;
                    const n = () => h(o);
                    if (n()) {
                        const e = e => r(null, !0),
                            r = (i, a = !1) => {
                                o.removeEventListener("common-tooltip-update", n), o.removeEventListener("mouseleave", r), o.removeEventListener("mousedown", r), document.removeEventListener("scroll", e, {
                                    capture: !0
                                }), t && (o.removeEventListener("blur", r), o.removeEventListener("active-descendant-blur", r)), u && (u.destroy(), u = null), E(a)
                            };
                        o.addEventListener("common-tooltip-update", n), o.addEventListener("mouseleave", r), o.addEventListener("mousedown", r), document.addEventListener("scroll", e, {
                            capture: !0
                        }), t && (o.addEventListener("blur", r), o.addEventListener("active-descendant-blur", r)), null === u && (u = (0, i.createGroup)({
                            desc: "Tooltip"
                        }), u.add({
                            desc: "Hide",
                            hotkey: 27,
                            handler: r
                        }));
                        break
                    }
                }
            }

            function y(e) {
                o.mobiletouch && (h(e.currentTarget, {
                    tooltipDelay: 0
                }), document.addEventListener("scroll", _), document.addEventListener("touchstart", _), window.addEventListener("orientationchange", _), window.screen.orientation ? .addEventListener("change", _))
            }

            function _() {
                document.removeEventListener("scroll", _), document.removeEventListener("touchstart", _), window.removeEventListener("orientationchange", _), window.screen.orientation ? .removeEventListener("change", _), E()
            }

            function g() {
                (0, s.empty)(), l = !1, c = null
            }
            const b = () => {
                    if ((0,
                            a.clearSchedule)(), (0, r.ensureNotNull)(m).disconnect(), !c || !l) return;
                    const {
                        element: e
                    } = c;
                    d.hideTooltip(e), g()
                },
                E = (e, t) => {
                    if ((0, a.clearSchedule)(), (0, r.ensureNotNull)(m).disconnect(), !c) return;
                    if (!e && !l) return;
                    const {
                        element: n,
                        options: o
                    } = c, i = () => {
                        n.removeEventListener("mouseleave", i), d.hideTooltip(n), e ? g() : (0, a.scheduleRemove)((() => {
                            g()
                        }), 250), t ? .()
                    };
                    o.tooltipHideDelay ? (0, a.scheduleHide)((() => {
                        n.querySelector(":hover") ? n.addEventListener("mouseleave", i) : i()
                    }), o.tooltipHideDelay) : i()
                };

            function w(e) {
                const {
                    options: t
                } = (0, r.ensureNotNull)(c);
                if (d.setStyle(e, t), d.showTooltip(e), (0, r.ensureNotNull)(m).observe(document, {
                        childList: !0,
                        subtree: !0
                    }), l = !0, t.forceHideOnMove) {
                    const e = () => {
                        document.removeEventListener("mousemove", e), document.removeEventListener("touchmove", e), E()
                    };
                    document.addEventListener("mousemove", e), document.addEventListener("touchmove", e)
                }
            }

            function T(e) {
                return e && (e.nodeType === Node.ELEMENT_NODE ? e : null)
            }

            function L(e) {
                if (function(e) {
                        return "content" in e
                    }(e)) return e;
                const {
                    inner: t,
                    html: n,
                    text: o,
                    ...r
                } = e;
                let i = {
                    type: "none"
                };
                return t && (i = {
                    type: "element",
                    data: t
                }), o && (i = {
                    type: n ? "html" : "text",
                    data: o
                }), {
                    content: i,
                    ...r
                }
            }
        },
        719240: (e, t, n) => {
            n.r(t), n.d(t, {
                DataModeIndicator: () => d
            });
            var o = n(444372),
                r = (n(142492), n(429341), n(780792));
            const i = {
                connecting: "tv-data-mode--connecting",
                delayed: "tv-data-mode--delayed",
                delayed_streaming: "tv-data-mode--delayed",
                endofday: "tv-data-mode--endofday",
                forbidden: "tv-data-mode--forbidden",
                realtime: "tv-data-mode--realtime",
                snapshot: "tv-data-mode--snapshot",
                loading: "tv-data-mode--loading",
                replay: "tv-data-mode--replay"
            };

            function a() {
                return {
                    connecting: o.t(null, {
                        context: "data_mode_connecting_letter"
                    }, n(167040)),
                    delayed: o.t(null, {
                        context: "data_mode_delayed_letter"
                    }, n(800919)),
                    delayed_streaming: o.t(null, {
                        context: "data_mode_delayed_streaming_letter"
                    }, n(933088)),
                    endofday: o.t(null, {
                        context: "data_mode_end_of_day_letter"
                    }, n(918400)),
                    forbidden: o.t(null, {
                        context: "data_mode_forbidden_letter"
                    }, n(514149)),
                    realtime: o.t(null, {
                        context: "data_mode_realtime_letter"
                    }, n(650940)),
                    snapshot: o.t(null, {
                        context: "data_mode_snapshot_letter"
                    }, n(756757)),
                    loading: "",
                    replay: o.t(null, {
                        context: "data_mode_replay_letter"
                    }, n(745540))
                }
            }
            const s = {
                streaming: "realtime"
            };
            class d extends r.AbstractIndicator {
                constructor(e) {
                    super(e), this._quoteSessionPrefix = "data-mode-indicator", this._componentClass = "tv-data-mode", this._init(e)
                }
                getLabel() {
                    return !0 === this._shortMode ? this._shortLabelMap[this._value] || "" : super.getLabel()
                }
                setMode(e, t) {
                    this.update({
                        values: {
                            update_mode: e,
                            update_mode_seconds: t
                        }
                    })
                }
                hide() {
                    this._el.classList.add("i-hidden")
                }
                show() {
                    this._el.classList.remove("i-hidden")
                }
                getTooltipText() {
                    let e = "";
                    const t = this.getValue();
                    if ("" === t) return e;
                    switch (t) {
                        case "delayed":
                            e = o.t(null, void 0, n(369539));
                            break;
                        case "delayed_streaming":
                            e = o.t(null, void 0, n(167476));
                            break;
                        default:
                            e = this._labelMap[t] || e
                    }
                    return ["delayed", "delayed_streaming"].includes(t) && (e = e.format({
                        number: String(Math.round(this._modeInterval / 60))
                    })), e
                }
                _init(e = {}) {
                    const t = Object.assign({}, {
                        classMap: i,
                        classSuffix: "",
                        data: {
                            values: {
                                update_mode: "connecting"
                            }
                        },
                        labelMap: {
                            connecting: o.t(null, void 0, n(366891)),
                            delayed: o.t(null, void 0, n(739688)),
                            delayed_streaming: o.t(null, void 0, n(739688)),
                            endofday: o.t(null, void 0, n(328304)),
                            forbidden: o.t(null, void 0, n(909161)),
                            realtime: o.t(null, void 0, n(303058)),
                            snapshot: o.t(null, void 0, n(988408)),
                            loading: "",
                            replay: o.t(null, void 0, n(38822))
                        },
                        modeInterval: 600,
                        short: !1,
                        shortLabelMap: a(),
                        showTooltip: !0,
                        tooltipType: "custom"
                    }, e);
                    this._modeInterval = t.modeInterval || 600, this._shortLabelMap = t.shortLabelMap || a(), super._init(t), this._render()
                }
                _getValueFromData(e) {
                    let t;
                    return t = void 0 !== e.values && void 0 !== e.values.update_mode ? e.values.update_mode : this.getValue(), s[t] || t
                }
                _updateValue(e, t) {
                    void 0 !== e.values && void 0 !== e.values.update_mode_seconds && (this._modeInterval = e.values.update_mode_seconds), super._updateValue(e, t)
                }
            }
        },
        251954: (e, t, n) => {
            n.d(t, {
                emit: () => l,
                emitOnce: () => c,
                subscribe: () => d,
                unsubscribe: () => s
            });
            var o = n(547465);
            const r = {},
                i = [],
                a = {};

            function s(e, t, n) {
                r[e].unsubscribe(n, t)
            }

            function d(e, t, n, i) {
                r.hasOwnProperty(e) || (r[e] = new o.Delegate), a[e] ? t.call(n) : r[e].subscribe(n, t, i)
            }

            function l(e, ...t) {
                const n = [e].concat(t);
                i.forEach((e => {
                    e.apply(null, n)
                })), r.hasOwnProperty(e) && r[e].fire.apply(r[e], t)
            }

            function c(e) {
                a[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), a[e] = !0, l.apply(null, arguments)
            }
        },
        799786: (e, t, n) => {
            n.d(t, {
                Modifiers: () => i.Modifiers,
                createGroup: () => o.createGroup,
                keyboardPressedKeysState: () => o.keyboardPressedKeysState,
                pressedKeys: () => o.pressedKeys
            });
            var o = n(129592),
                r = n(764250),
                i = n(591800),
                a = n(345848);
            (0, o.registerWindow)(window), r.ActionGroup.setMatchedHotkeyHandler((e => {
                (0, a.trackEvent)("Keyboard Shortcuts", (0, i.humanReadableHash)(e))
            }))
        },
        345848: (e, t, n) => {
            n.d(t, {
                trackEvent: () => a
            });
            n(251954);
            var o = n(931924);
            const r = (0, n(735566).getLogger)("Common.TrackEvent");
            let i = !1;
            const a = (e, t, n) => {
                if (i) return;
                let a = (e ? e + ":" : "") + t;
                n && (a += " " + n), r.logNormal(a), o.enabled("widget") || !window._UNIT_TESTS && window.gtag && window.gtag("event", t, {
                    event_category: e,
                    event_label: n
                })
            };
            "undefined" != typeof window && (window.TradingView = window.TradingView || {}, window.TradingView.trackEvent = a)
        },
        176006: (e, t, n) => {
            function o(e, t) {
                null === e.firstChild ? e.textContent = t : e.firstChild.nodeValue = t
            }
            n.d(t, {
                updateTextNode: () => o
            })
        },
        442978: (e, t, n) => {
            n.r(t), n.d(t, {
                MediumWidgetQuoteTickerRenderer: () => d
            });
            var o = n(650151),
                r = n(176006),
                i = n(190209),
                a = n(280355),
                s = n(360984);
            class d {
                constructor(e) {
                    this._quoteTicker = null;
                    const t = (0, o.ensureNotNull)(e.querySelector("#symbol-delta")),
                        n = (0, o.ensureNotNull)(e.querySelector("#quotes-container"));
                    this._symbolDeltaElems = {
                        rootElem: t,
                        deltaElem: t.querySelector("#delta"),
                        deltaPtElem: t.querySelector("#delta-pt"),
                        deltaRangeElem: t.querySelector("#delta-range")
                    }, n.classList.add(s.quoteTickerContainer), this._root = e, this._container = n
                }
                destroy() {
                    this._container.classList.remove(s.quoteTickerContainer, s.quoteTickerContainer_show), this._quoteTicker && this._quoteTicker.disable()
                }
                show() {
                    this._container.classList.add(s.quoteTickerContainer_show)
                }
                hide() {
                    this._container.classList.remove(s.quoteTickerContainer_show)
                }
                createQuoteTicker(e, t) {
                    this._quoteTicker = new i.QuoteTicker(e, this._root, t)
                }
                updateQuoteDelta(e) {
                    e ? this._renderQuoteDelta(...e) : this._renderQuoteDelta()
                }
                _renderQuoteDelta(e = "", t = "", n = "", o = 0) {
                    const {
                        rootElem: i,
                        deltaElem: s,
                        deltaPtElem: d,
                        deltaRangeElem: l
                    } = this._symbolDeltaElems;
                    i.style.color = a.PriceColorer.formatSign(o), null !== s && (0, r.updateTextNode)(s, e), null !== d && (0, r.updateTextNode)(d, t), null !== l && (0, r.updateTextNode)(l, n)
                }
            }
        }
    }
]);