(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [82869], {
        429341: e => {
            e.exports = {}
        },
        129592: (e, t, o) => {
            "use strict";
            o.d(t, {
                createGroup: () => l,
                keyboardPressedKeysState: () => r,
                pressedKeys: () => a,
                registerWindow: () => d
            });
            var s = o(163586),
                n = o(764250);
            o(591800);
            const i = new s.ActionManager,
                a = i.pressedKeys(),
                r = i.keyboardPressedKeysState();

            function l(e) {
                return new n.ActionGroup(i, e)
            }

            function d(e) {
                i.listen(e)
            }
        },
        591800: (e, t, o) => {
            "use strict";
            o.d(t, {
                Modifiers: () => i,
                hashFromEvent: () => r,
                hotkeyHashToAriaKeyshortcuts: () => m,
                humanReadableHash: () => c,
                humanReadableModifiers: () => l,
                isMacKeyboard: () => n,
                modifiersFromEvent: () => a
            });
            var s = o(23482);
            const n = s.isMac || s.isIOS;
            var i;

            function a(e) {
                let t = 0;
                return e.shiftKey && (t += 1024), e.altKey && (t += 512), e.ctrlKey && (t += 256), e.metaKey && (t += 2048), t
            }

            function r(e) {
                return a(e) | e.keyCode
            }! function(e) {
                e[e.None = 0] = "None", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Mod = n ? 2048 : 256] = "Mod", e[e.Control = 256] = "Control", e[e.Meta = 2048] = "Meta"
            }(i || (i = {}));

            function l(e, t = !n) {
                let o = "";
                return 256 & e && (o += h(n ? "^" : "Ctrl", t)), 512 & e && (o += h(n ? "⌥" : "Alt", t)), 1024 & e && (o += h(n ? "⇧" : "Shift", t)), 2048 & e && (o += h(n ? "⌘" : "Win", t)), o
            }
            const d = {
                    9: "⇥",
                    13: "↵",
                    27: "Esc",
                    8: n ? "⌫" : "Backspace",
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
                u = {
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
            for (let e = 1; e <= 16; e++) d[e + 111] = `F${e}`, u[e + 111] = `F${e}`;

            function c(e) {
                let t = l(e);
                const o = 255 & e;
                return t += o in d ? d[o] : String.fromCharCode(o), t
            }

            function h(e, t) {
                return `${e}${t?" + ":n?" ":""}`
            }

            function m(e) {
                const t = [];
                256 & e && t.push("Ctrl"), 512 & e && t.push("Alt"), 1024 & e && t.push("Shift"), 2048 & e && t.push("Meta");
                const o = 255 & e;
                return o in d ? t.push(d[o]) : t.push(String.fromCharCode(o)), t.join("+")
            }
        },
        607423: (e, t, o) => {
            "use strict";
            o.d(t, {
                isNativeUIInteraction: () => i,
                isTextEditingField: () => n
            });
            var s = o(591800);

            function n(e) {
                if ("INPUT" === e.tagName) {
                    const t = e.type;
                    return "text" === t || "email" === t || "number" === t || "password" === t || "search" === t || "tel" === t || "url" === t
                }
                return "TEXTAREA" === e.tagName || e.isContentEditable
            }

            function i(e, t) {
                if (!t) return !1;
                const o = 255 & e;
                if (27 === o || o >>> 4 == 7) return !1;
                switch (e ^ o) {
                    case s.Modifiers.Alt:
                        return (38 === o || 40 === o) && "SELECT" === t.tagName || n(t);
                    case s.Modifiers.Alt + s.Modifiers.Shift:
                        return n(t);
                    case s.Modifiers.Mod:
                        if (67 === o || !s.isMacKeyboard && 45 === o) {
                            const e = t.ownerDocument && t.ownerDocument.getSelection();
                            if (e && !e.isCollapsed) return !0
                        }
                        return n(t);
                    case s.Modifiers.Mod + s.Modifiers.Shift:
                        return o >= 33 && o <= 40 && n(t);
                    case s.Modifiers.Shift:
                    case 0:
                        return 9 === o ? !(!t.ownerDocument || t === t.ownerDocument.body || t === t.ownerDocument.documentElement) : (! function(e) {
                            if ("BUTTON" === e.tagName) return !0;
                            if ("INPUT" === e.tagName) {
                                const t = e.type;
                                if ("submit" === t || "button" === t || "reset" === t || "checkbox" === t || "radio" === t) return !0
                            }
                            return !1
                        }(t) || 13 === o || 32 === o || 9 === o) && ("form" in t || t.isContentEditable)
                }
                return !1
            }
        },
        604286: (e, t, o) => {
            "use strict";
            o.d(t, {
                hotKeyDeserialize: () => i,
                hotKeySerialize: () => n
            });
            var s = o(927301);

            function n(e) {
                return (0, s.htmlEscape)(JSON.stringify(e))
            }

            function i(e) {
                return JSON.parse((0, s.decodeHTMLEntities)(e))
            }
        },
        673747: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                hide: () => w,
                show: () => p,
                showOnElement: () => m,
                tempForceHide: () => y,
                tooltipClickHandler: () => f,
                updateTooltipText: () => _
            });
            var s = o(778785),
                n = o(650151),
                i = o(799786),
                a = o(112539),
                r = o(630112),
                l = o(471802);
            let d = !1,
                u = null,
                c = null;
            s.mobiletouch || (document.addEventListener("mouseover", v, !0), document.addEventListener("focus", (function(e) {
                const t = e.target;
                if (!(t instanceof HTMLElement && t.closest('[data-tooltip-show-on-focus="true"]') && t.matches(":focus-visible"))) return;
                v(e, !0)
            }), {
                capture: !0
            }), document.addEventListener("active-descendant-focus", (function(e) {
                e.target instanceof HTMLElement && v(e, !0)
            }), {
                capture: !0
            }));
            const h = new MutationObserver((() => {
                    if (u && u.options.target) {
                        let e;
                        e = "isConnected" in u.options.target ? u.options.target.isConnected : document.body.contains(u.options.target), e || w()
                    }
                })),
                m = (e, t = {}) => {
                    const {
                        content: o,
                        ...s
                    } = E(t), n = l.getDataFromTarget(e), i = Object.assign(n, s);
                    return "none" !== o.type && (i.content = o), !("none" === i.content.type && !i.hotkey) && (i.target = e, p(i), !0)
                },
                p = e => {
                    const t = E(e),
                        o = l.getTooltip(t);
                    if (u = {
                            options: t,
                            element: o
                        }, (0, r.setTooltip)(o), (0, a.clearSchedule)(), !d) return l.hideTooltip(o), void(0, a.scheduleRender)((() => T(o)), function(e) {
                        return "number" != typeof e.tooltipDelay || isNaN(e.tooltipDelay) ? 500 : e.tooltipDelay
                    }(t));
                    const {
                        tooltipDebounce: s
                    } = e;
                    "number" != typeof s || isNaN(s) ? T(o) : (0, a.scheduleRender)((() => T(o)), s)
                },
                _ = e => l.updateTooltipTextFromTarget(e);

            function v(e, t) {
                if ("sourceCapabilities" in e && e.sourceCapabilities ? .firesTouchEvents) return;
                const o = function(e, t, o) {
                    const s = [];
                    for (; e && e !== t;) e.classList && e.classList.contains(o) && s.push(e), e = e.parentElement || S(e.parentNode);
                    return s
                }(e.target, e.currentTarget, "apply-common-tooltip");
                for (const s of o) {
                    if (e instanceof MouseEvent)
                        if ("buttons" in e) {
                            if (1 & e.buttons) continue
                        } else if (1 === e.which) continue;
                    const o = () => m(s);
                    if (o()) {
                        const e = e => n(null, !0),
                            n = (i, a = !1) => {
                                s.removeEventListener("common-tooltip-update", o), s.removeEventListener("mouseleave", n), s.removeEventListener("mousedown", n), document.removeEventListener("scroll", e, {
                                    capture: !0
                                }), t && (s.removeEventListener("blur", n), s.removeEventListener("active-descendant-blur", n)), c && (c.destroy(), c = null), w(a)
                            };
                        s.addEventListener("common-tooltip-update", o), s.addEventListener("mouseleave", n), s.addEventListener("mousedown", n), document.addEventListener("scroll", e, {
                            capture: !0
                        }), t && (s.addEventListener("blur", n), s.addEventListener("active-descendant-blur", n)), null === c && (c = (0, i.createGroup)({
                            desc: "Tooltip"
                        }), c.add({
                            desc: "Hide",
                            hotkey: 27,
                            handler: n
                        }));
                        break
                    }
                }
            }

            function f(e) {
                s.mobiletouch && (m(e.currentTarget, {
                    tooltipDelay: 0
                }), document.addEventListener("scroll", b), document.addEventListener("touchstart", b), window.addEventListener("orientationchange", b), window.screen.orientation ? .addEventListener("change", b))
            }

            function b() {
                document.removeEventListener("scroll", b), document.removeEventListener("touchstart", b), window.removeEventListener("orientationchange", b),
                    window.screen.orientation ? .removeEventListener("change", b), w()
            }

            function g() {
                (0, r.empty)(), d = !1, u = null
            }
            const y = () => {
                    if ((0, a.clearSchedule)(), (0, n.ensureNotNull)(h).disconnect(), !u || !d) return;
                    const {
                        element: e
                    } = u;
                    l.hideTooltip(e), g()
                },
                w = (e, t) => {
                    if ((0, a.clearSchedule)(), (0, n.ensureNotNull)(h).disconnect(), !u) return;
                    if (!e && !d) return;
                    const {
                        element: o,
                        options: s
                    } = u, i = () => {
                        o.removeEventListener("mouseleave", i), l.hideTooltip(o), e ? g() : (0, a.scheduleRemove)((() => {
                            g()
                        }), 250), t ? .()
                    };
                    s.tooltipHideDelay ? (0, a.scheduleHide)((() => {
                        o.querySelector(":hover") ? o.addEventListener("mouseleave", i) : i()
                    }), s.tooltipHideDelay) : i()
                };

            function T(e) {
                const {
                    options: t
                } = (0, n.ensureNotNull)(u);
                if (l.setStyle(e, t), l.showTooltip(e), (0, n.ensureNotNull)(h).observe(document, {
                        childList: !0,
                        subtree: !0
                    }), d = !0, t.forceHideOnMove) {
                    const e = () => {
                        document.removeEventListener("mousemove", e), document.removeEventListener("touchmove", e), w()
                    };
                    document.addEventListener("mousemove", e), document.addEventListener("touchmove", e)
                }
            }

            function S(e) {
                return e && (e.nodeType === Node.ELEMENT_NODE ? e : null)
            }

            function E(e) {
                if (function(e) {
                        return "content" in e
                    }(e)) return e;
                const {
                    inner: t,
                    html: o,
                    text: s,
                    ...n
                } = e;
                let i = {
                    type: "none"
                };
                return t && (i = {
                    type: "element",
                    data: t
                }), s && (i = {
                    type: o ? "html" : "text",
                    data: s
                }), {
                    content: i,
                    ...n
                }
            }
        },
        780792: (e, t, o) => {
            "use strict";
            o.d(t, {
                AbstractIndicator: () => r
            });
            var s = o(735566),
                n = o(623213),
                i = o(534197);
            o(673747);
            const a = (0, s.getLogger)("GUI.Blocks.AbstractIndicator");
            class r {
                constructor(e) {
                    this._classSuffix = "", this._quoteSessionPrefix = "abstract-indicator", this._shortMode = !1, this._showTooltip = !0, this._subscribed = !1, this._tooltipType = "custom", this._lastTooltipText = "", this._quoteSession = e.quoteSession
                }
                getValue() {
                    return this._value
                }
                getTooltipText() {
                    return this._labelMap[this._value] || ""
                }
                getLabel() {
                    return this._labelMap[this._value] || ""
                }
                getElement() {
                    return this._el
                }
                update(e, t) {
                    this._updateValue(e, t), this._render()
                }
                setTooltipEnabled(e = !1) {
                    this._showTooltip !== e && (this._showTooltip = e, this._renderTooltip())
                }
                enableShortMode() {
                    !0 !== this._shortMode && (this._shortMode = !0, this._render())
                }
                disableShortMode() {
                    !1 !== this._shortMode && (this._shortMode = !1, this._render())
                }
                isShortModeEnabled() {
                    return this._shortMode
                }
                start() {
                    !this._subscribed && this._symbolName && (this._quoteSession || (this._quoteSession = (0, i.getQuoteSessionInstance)("simple")), this._quoteSession.subscribe(this._getQuoteSessionId(), this._symbolName, this.update.bind(this)), this._subscribed = !0)
                }
                stop() {
                    this._subscribed && this._quoteSession && this._symbolName && (this._quoteSession.unsubscribe(this._getQuoteSessionId(), this._symbolName), this._subscribed = !1)
                }
                setSessionStatusIcon(e) {
                    this._sessionStatusIcon !== e && (this._sessionStatusIcon = e, this._render())
                }
                _init(e) {
                    this._el = e.el ? e.el : document.createElement("span"), this._el.innerHTML = "", this._classMap = e.classMap, this._iconClassMap = e.iconClassMap, this._labelMap = e.labelMap, this._showTooltip = e.showTooltip, this._classSuffix = e.classSuffix, this._symbolName = e.symbol, this._sessionStatusIcon = e.sessionStatusIcon, this._onValueChange = e.onValueChange, e.tooltipType && (this._tooltipType = e.tooltipType),
                        this._quoteSessionGUID = (0, n.guid)(), !0 === e.short && this.enableShortMode(), e.data && this._updateValue(e.data)
                }
                _clearClasses() {
                    Object.values(this._classMap).map((e => {
                        this._el.classList.remove(`${e}`), this._el.classList.remove(`${e}${this._classSuffix}`)
                    }))
                }
                _render() {
                    this._renderClasses(), this._renderTooltip(), this._renderLabel()
                }
                _renderLabel() {
                    this._el.textContent = this.getLabel()
                }
                _updateValue(e, t) {
                    const o = this._getValueFromData(e);
                    (t || o !== this._value) && (this._value = o, this._onValueChange ? .(this._value))
                }
                _renderClasses() {
                    const e = this._el.classList;
                    e.add(this._componentClass, this._componentClass + this._classSuffix);
                    const t = this._classMap[this._value];
                    for (const o in this._classMap) {
                        const s = this._classMap[o];
                        s && (s === t ? (e.add(s, s + this._classSuffix), this._sessionStatusIcon && e.add(s + "__withIcon")) : (e.remove(s, s + this._classSuffix), this._sessionStatusIcon && e.remove(s + "__withIcon")))
                    }!t && this._value && a.logWarn(`no className for status ${this._value}`)
                }
                _renderTooltip() {
                    const e = this._showTooltip ? this.getTooltipText() : "";
                    e !== this._lastTooltipText && (this._lastTooltipText = e, this._el.setAttribute("title", e), "custom" === this._tooltipType && this._el.classList.toggle("apply-common-tooltip", this._showTooltip))
                }
                _getQuoteSessionId() {
                    return `${this._quoteSessionPrefix}.${this._quoteSessionGUID}`
                }
            }
        },
        719240: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                DataModeIndicator: () => l
            });
            var s = o(444372),
                n = (o(142492), o(429341), o(780792));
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
                    connecting: s.t(null, {
                        context: "data_mode_connecting_letter"
                    }, o(167040)),
                    delayed: s.t(null, {
                        context: "data_mode_delayed_letter"
                    }, o(800919)),
                    delayed_streaming: s.t(null, {
                        context: "data_mode_delayed_streaming_letter"
                    }, o(933088)),
                    endofday: s.t(null, {
                        context: "data_mode_end_of_day_letter"
                    }, o(918400)),
                    forbidden: s.t(null, {
                        context: "data_mode_forbidden_letter"
                    }, o(514149)),
                    realtime: s.t(null, {
                        context: "data_mode_realtime_letter"
                    }, o(650940)),
                    snapshot: s.t(null, {
                        context: "data_mode_snapshot_letter"
                    }, o(756757)),
                    loading: "",
                    replay: s.t(null, {
                        context: "data_mode_replay_letter"
                    }, o(745540))
                }
            }
            const r = {
                streaming: "realtime"
            };
            class l extends n.AbstractIndicator {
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
                            e = s.t(null, void 0, o(369539));
                            break;
                        case "delayed_streaming":
                            e = s.t(null, void 0, o(167476));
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
                            connecting: s.t(null, void 0, o(366891)),
                            delayed: s.t(null, void 0, o(739688)),
                            delayed_streaming: s.t(null, void 0, o(739688)),
                            endofday: s.t(null, void 0, o(328304)),
                            forbidden: s.t(null, void 0, o(909161)),
                            realtime: s.t(null, void 0, o(303058)),
                            snapshot: s.t(null, void 0, o(988408)),
                            loading: "",
                            replay: s.t(null, void 0, o(38822))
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
                    return t = void 0 !== e.values && void 0 !== e.values.update_mode ? e.values.update_mode : this.getValue(), r[t] || t
                }
                _updateValue(e, t) {
                    void 0 !== e.values && void 0 !== e.values.update_mode_seconds && (this._modeInterval = e.values.update_mode_seconds), super._updateValue(e, t)
                }
            }
        },
        251954: (e, t, o) => {
            "use strict";
            o.d(t, {
                emit: () => d,
                emitOnce: () => u,
                subscribe: () => l,
                unsubscribe: () => r
            });
            var s = o(547465);
            const n = {},
                i = [],
                a = {};

            function r(e, t, o) {
                n[e].unsubscribe(o, t)
            }

            function l(e, t, o, i) {
                n.hasOwnProperty(e) || (n[e] = new s.Delegate), a[e] ? t.call(o) : n[e].subscribe(o, t, i)
            }

            function d(e, ...t) {
                const o = [e].concat(t);
                i.forEach((e => {
                    e.apply(null, o)
                })), n.hasOwnProperty(e) && n[e].fire.apply(n[e], t)
            }

            function u(e) {
                a[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), a[e] = !0, d.apply(null, arguments)
            }
        },
        799786: (e, t, o) => {
            "use strict";
            o.d(t, {
                Modifiers: () => i.Modifiers,
                createGroup: () => s.createGroup,
                keyboardPressedKeysState: () => s.keyboardPressedKeysState,
                pressedKeys: () => s.pressedKeys
            });
            var s = o(129592),
                n = o(764250),
                i = o(591800),
                a = o(345848);
            (0, s.registerWindow)(window), n.ActionGroup.setMatchedHotkeyHandler((e => {
                (0, a.trackEvent)("Keyboard Shortcuts", (0, i.humanReadableHash)(e))
            }))
        },
        345848: (e, t, o) => {
            "use strict";
            o.d(t, {
                trackEvent: () => a
            });
            o(251954);
            var s = o(931924);
            const n = (0, o(735566).getLogger)("Common.TrackEvent");
            let i = !1;
            const a = (e, t, o) => {
                if (i) return;
                let a = (e ? e + ":" : "") + t;
                o && (a += " " + o), n.logNormal(a), s.enabled("widget") || !window._UNIT_TESTS && window.gtag && window.gtag("event", t, {
                    event_category: e,
                    event_label: o
                })
            };
            "undefined" != typeof window && (window.TradingView = window.TradingView || {}, window.TradingView.trackEvent = a)
        }
    }
]);