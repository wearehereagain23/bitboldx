(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [19716, 78775], {
        140987: e => {
            e.exports = {
                "tv-spinner__container-rotate": "tv-spinner__container-rotate-aLqboHuu"
            }
        },
        429341: e => {
            e.exports = {}
        },
        536794: (e, t, n) => {
            "use strict";

            function o(e) {
                return "number" == typeof e && isFinite(e)
            }

            function s(e) {
                if (!e || "object" != typeof e) return e;
                let t;
                t = Array.isArray(e) ? [] : {};
                for (const n in e)
                    if (e.hasOwnProperty(n)) {
                        const o = e[n];
                        t[n] = o && "object" == typeof o ? s(o) : o
                    }
                return t
            }

            function i(e, t) {
                for (const n in t) null !== t[n] && "object" == typeof t[n] && e.hasOwnProperty(n) ? i(e[n], t[n]) : e[n] = t[n];
                return e
            }

            function r(e) {
                return "object" == typeof e && null !== e
            }

            function a(e) {
                return null != e && (e.constructor === Function || "[object Function]" === Object.prototype.toString.call(e))
            }

            function l(e, t, n = "") {
                if (e === t) return [!0, n];
                if (a(e) && (e = void 0), a(t) && (t = void 0), null == e || null == t) return [e === t, n];
                if ("object" != typeof e && "object" != typeof t) return [e === t, n];
                if (Array.isArray(e) && Array.isArray(t)) {
                    const o = e.length;
                    if (o !== t.length) return [!1, n];
                    for (let s = 0; s < o; s++) {
                        const o = l(e[s], t[s], n + "[" + s + "]");
                        if (!o[0]) return o
                    }
                    return [!0, n]
                }
                if (Array.isArray(e) || Array.isArray(t)) return [!1, n];
                if (Object.keys(e).length !== Object.keys(t).length) return [!1, n];
                for (const o in e) {
                    const s = l(e[o], t[o], n + "[" + o + "]");
                    if (!s[0]) return s
                }
                return [!0, n]
            }
            n.r(t), n.d(t, {
                clone: () => s,
                declareClassAsPureInterface: () => g,
                deepEquals: () => l,
                inherit: () => y,
                isAbsent: () => h,
                isArray: () => u,
                isExistent: () => m,
                isFunction: () => a,
                isHashObject: () => c,
                isInteger: () => _,
                isNaN: () => d,
                isNumber: () => o,
                isObject: () => r,
                isPromise: () => v,
                isSameType: () => p,
                isString: () => f,
                merge: () => i,
                notNull: () => M,
                notUndefined: () => w,
                requireFullInterfaceImplementation: () => b
            });
            const u = Array.isArray || function(e) {
                return "[object Array]" === Object.prototype.toString.call(e)
            };

            function c(e) {
                return r(e) && -1 !== e.constructor.toString().indexOf("function Object")
            }

            function d(e) {
                return !(e <= 0 || e > 0)
            }

            function h(e) {
                return null == e
            }

            function m(e) {
                return null != e
            }

            function p(e, t) {
                return Number.isNaN(e) || Number.isNaN(t) ? Number.isNaN(e) === Number.isNaN(t) : {}.toString.call(e) === {}.toString.call(t)
            }

            function _(e) {
                return "number" == typeof e && e % 1 == 0
            }

            function f(e) {
                return null != e && e.constructor === String
            }

            function v(e) {
                return r(e) && "then" in e && a(e.then)
            }

            function y(e, t) {
                e.prototype = Object.create(t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                })
            }

            function g(e, t) {
                for (const n in e.prototype) "function" == typeof e.prototype[n] && e.prototype.hasOwnProperty(n) && (e.prototype[n] = function() {
                    throw new Error(t + "::" + n + " is an interface member declaration and must be overloaded in order to be called")
                })
            }

            function b(e, t, n, o) {
                for (const s in n.prototype)
                    if ("function" == typeof n.prototype[s] && !e.prototype[s]) throw new Error("Interface implementation assertion failed: " + t + " does not implement " + o + "::" + s + " function")
            }

            function M(e) {
                return null !== e
            }

            function w(e) {
                return void 0 !== e
            }
            Number.isNaN = Number.isNaN || function(e) {
                return e != e
            }
        },
        129592: (e, t, n) => {
            "use strict";
            n.d(t, {
                createGroup: () => l,
                keyboardPressedKeysState: () => a,
                pressedKeys: () => r,
                registerWindow: () => u
            });
            var o = n(163586),
                s = n(764250);
            n(591800);
            const i = new o.ActionManager,
                r = i.pressedKeys(),
                a = i.keyboardPressedKeysState();

            function l(e) {
                return new s.ActionGroup(i, e)
            }

            function u(e) {
                i.listen(e)
            }
        },
        591800: (e, t, n) => {
            "use strict";
            n.d(t, {
                Modifiers: () => i,
                hashFromEvent: () => a,
                hotkeyHashToAriaKeyshortcuts: () => m,
                humanReadableHash: () => d,
                humanReadableModifiers: () => l,
                isMacKeyboard: () => s,
                modifiersFromEvent: () => r
            });
            var o = n(23482);
            const s = o.isMac || o.isIOS;
            var i;

            function r(e) {
                let t = 0;
                return e.shiftKey && (t += 1024), e.altKey && (t += 512), e.ctrlKey && (t += 256), e.metaKey && (t += 2048), t
            }

            function a(e) {
                return r(e) | e.keyCode
            }! function(e) {
                e[e.None = 0] = "None", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Mod = s ? 2048 : 256] = "Mod", e[e.Control = 256] = "Control", e[e.Meta = 2048] = "Meta"
            }(i || (i = {}));

            function l(e, t = !s) {
                let n = "";
                return 256 & e && (n += h(s ? "^" : "Ctrl", t)), 512 & e && (n += h(s ? "⌥" : "Alt", t)), 1024 & e && (n += h(s ? "⇧" : "Shift", t)), 2048 & e && (n += h(s ? "⌘" : "Win", t)), n
            }
            const u = {
                    9: "⇥",
                    13: "↵",
                    27: "Esc",
                    8: s ? "⌫" : "Backspace",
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
            for (let e = 1; e <= 16; e++) u[e + 111] = `F${e}`, c[e + 111] = `F${e}`;

            function d(e) {
                let t = l(e);
                const n = 255 & e;
                return t += n in u ? u[n] : String.fromCharCode(n), t
            }

            function h(e, t) {
                return `${e}${t?" + ":s?" ":""}`
            }

            function m(e) {
                const t = [];
                256 & e && t.push("Ctrl"), 512 & e && t.push("Alt"), 1024 & e && t.push("Shift"), 2048 & e && t.push("Meta");
                const n = 255 & e;
                return n in u ? t.push(u[n]) : t.push(String.fromCharCode(n)), t.join("+")
            }
        },
        607423: (e, t, n) => {
            "use strict";
            n.d(t, {
                isNativeUIInteraction: () => i,
                isTextEditingField: () => s
            });
            var o = n(591800);

            function s(e) {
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
                        return (38 === n || 40 === n) && "SELECT" === t.tagName || s(t);
                    case o.Modifiers.Alt + o.Modifiers.Shift:
                        return s(t);
                    case o.Modifiers.Mod:
                        if (67 === n || !o.isMacKeyboard && 45 === n) {
                            const e = t.ownerDocument && t.ownerDocument.getSelection();
                            if (e && !e.isCollapsed) return !0
                        }
                        return s(t);
                    case o.Modifiers.Mod + o.Modifiers.Shift:
                        return n >= 33 && n <= 40 && s(t);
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
        745269: (e, t, n) => {
            "use strict";
            n.d(t, {
                CubicBezier: () => i,
                color: () => r,
                dur: () => o,
                easingFunc: () => s
            });
            const o = 350,
                s = {
                    linear: e => e,
                    easeInQuad: e => e * e,
                    easeOutQuad: e => e * (2 - e),
                    easeInOutQuad: e => e < .5 ? 2 * e * e : (4 - 2 * e) * e - 1,
                    easeInCubic: e => e * e * e,
                    easeOutCubic: e => --e * e * e + 1,
                    easeInOutCubic: e => e < .5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1,
                    easeInQuart: e => e * e * e * e,
                    easeOutQuart: e => 1 - --e * e * e * e,
                    easeInOutQuart: e => e < .5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e,
                    easeInQuint: e => e * e * e * e * e,
                    easeOutQuint: e => 1 + --e * e * e * e * e,
                    easeInOutQuint: e => e < .5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e
                };
            class i {
                constructor(e, t, n, o) {
                    this._mX1 = e, this._mY1 = t, this._mX2 = n, this._mY2 = o
                }
                easingFunc(e) {
                    return this._mX1 === this._mY1 && this._mX2 === this._mY2 ? e : this._calcBezier(this._getTForX(e))
                }
                _a(e, t) {
                    return 1 - 3 * t + 3 * e
                }
                _b(e, t) {
                    return 3 * t - 6 * e
                }
                _c(e) {
                    return 3 * e
                }
                _calcBezier(e) {
                    return ((this._a(this._mY1, this._mY2) * e + this._b(this._mY1, this._mY2)) * e + this._c(this._mY1)) * e
                }
                _getSlope(e) {
                    return 3 * this._a(this._mX1, this._mX2) * e * e + 2 * this._b(this._mX1, this._mX2) * e + this._c(this._mX1)
                }
                _getTForX(e) {
                    let t = e;
                    for (let n = 0; n < 4; ++n) {
                        const n = this._getSlope(t);
                        if (0 === n) return t;
                        t -= (this._calcBezier(t) - e) / n
                    }
                    return t
                }
            }
            const r = {
                black70: "#4A4A4A",
                black80: "#535353"
            }
        },
        685023: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_SIZE: () => o,
                spinnerSizeMap: () => s
            });
            const o = "large",
                s = {
                    mini: "xsmall",
                    xxsmall: "xxsmall",
                    xsmall: "xsmall",
                    small: "small",
                    medium: "medium",
                    large: "large"
                }
        },
        604286: (e, t, n) => {
            "use strict";
            n.d(t, {
                hotKeyDeserialize: () => i,
                hotKeySerialize: () => s
            });
            var o = n(927301);

            function s(e) {
                return (0, o.htmlEscape)(JSON.stringify(e))
            }

            function i(e) {
                return JSON.parse((0, o.decodeHTMLEntities)(e))
            }
        },
        673747: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                hide: () => M,
                show: () => p,
                showOnElement: () => m,
                tempForceHide: () => b,
                tooltipClickHandler: () => v,
                updateTooltipText: () => _
            });
            var o = n(778785),
                s = n(650151),
                i = n(799786),
                r = n(112539),
                a = n(630112),
                l = n(471802);
            let u = !1,
                c = null,
                d = null;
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
            const h = new MutationObserver((() => {
                    if (c && c.options.target) {
                        let e;
                        e = "isConnected" in c.options.target ? c.options.target.isConnected : document.body.contains(c.options.target), e || M()
                    }
                })),
                m = (e, t = {}) => {
                    const {
                        content: n,
                        ...o
                    } = T(t), s = l.getDataFromTarget(e), i = Object.assign(s, o);
                    return "none" !== n.type && (i.content = n), !("none" === i.content.type && !i.hotkey) && (i.target = e, p(i), !0)
                },
                p = e => {
                    const t = T(e),
                        n = l.getTooltip(t);
                    if (c = {
                            options: t,
                            element: n
                        }, (0, a.setTooltip)(n), (0, r.clearSchedule)(), !u) return l.hideTooltip(n), void(0, r.scheduleRender)((() => w(n)), function(e) {
                        return "number" != typeof e.tooltipDelay || isNaN(e.tooltipDelay) ? 500 : e.tooltipDelay
                    }(t));
                    const {
                        tooltipDebounce: o
                    } = e;
                    "number" != typeof o || isNaN(o) ? w(n) : (0, r.scheduleRender)((() => w(n)), o)
                },
                _ = e => l.updateTooltipTextFromTarget(e);

            function f(e, t) {
                if ("sourceCapabilities" in e && e.sourceCapabilities ? .firesTouchEvents) return;
                const n = function(e, t, n) {
                    const o = [];
                    for (; e && e !== t;) e.classList && e.classList.contains(n) && o.push(e), e = e.parentElement || S(e.parentNode);
                    return o
                }(e.target, e.currentTarget, "apply-common-tooltip");
                for (const o of n) {
                    if (e instanceof MouseEvent)
                        if ("buttons" in e) {
                            if (1 & e.buttons) continue
                        } else if (1 === e.which) continue;
                    const n = () => m(o);
                    if (n()) {
                        const e = e => s(null, !0),
                            s = (i, r = !1) => {
                                o.removeEventListener("common-tooltip-update", n), o.removeEventListener("mouseleave", s), o.removeEventListener("mousedown", s), document.removeEventListener("scroll", e, {
                                    capture: !0
                                }), t && (o.removeEventListener("blur", s), o.removeEventListener("active-descendant-blur", s)), d && (d.destroy(), d = null), M(r)
                            };
                        o.addEventListener("common-tooltip-update", n), o.addEventListener("mouseleave", s), o.addEventListener("mousedown", s), document.addEventListener("scroll", e, {
                            capture: !0
                        }), t && (o.addEventListener("blur", s), o.addEventListener("active-descendant-blur", s)), null === d && (d = (0, i.createGroup)({
                            desc: "Tooltip"
                        }), d.add({
                            desc: "Hide",
                            hotkey: 27,
                            handler: s
                        }));
                        break
                    }
                }
            }

            function v(e) {
                o.mobiletouch && (m(e.currentTarget, {
                    tooltipDelay: 0
                }), document.addEventListener("scroll", y), document.addEventListener("touchstart", y), window.addEventListener("orientationchange", y), window.screen.orientation ? .addEventListener("change", y))
            }

            function y() {
                document.removeEventListener("scroll", y), document.removeEventListener("touchstart", y), window.removeEventListener("orientationchange", y), window.screen.orientation ? .removeEventListener("change", y), M()
            }

            function g() {
                (0, a.empty)(), u = !1, c = null
            }
            const b = () => {
                    if ((0, r.clearSchedule)(), (0, s.ensureNotNull)(h).disconnect(), !c || !u) return;
                    const {
                        element: e
                    } = c;
                    l.hideTooltip(e), g()
                },
                M = (e, t) => {
                    if ((0, r.clearSchedule)(), (0, s.ensureNotNull)(h).disconnect(), !c) return;
                    if (!e && !u) return;
                    const {
                        element: n,
                        options: o
                    } = c, i = () => {
                        n.removeEventListener("mouseleave", i), l.hideTooltip(n), e ? g() : (0, r.scheduleRemove)((() => {
                            g()
                        }), 250), t ? .()
                    };
                    o.tooltipHideDelay ? (0, r.scheduleHide)((() => {
                        n.querySelector(":hover") ? n.addEventListener("mouseleave", i) : i()
                    }), o.tooltipHideDelay) : i()
                };

            function w(e) {
                const {
                    options: t
                } = (0, s.ensureNotNull)(c);
                if (l.setStyle(e, t), l.showTooltip(e), (0, s.ensureNotNull)(h).observe(document, {
                        childList: !0,
                        subtree: !0
                    }), u = !0, t.forceHideOnMove) {
                    const e = () => {
                        document.removeEventListener("mousemove", e), document.removeEventListener("touchmove", e), M()
                    };
                    document.addEventListener("mousemove", e), document.addEventListener("touchmove", e)
                }
            }

            function S(e) {
                return e && (e.nodeType === Node.ELEMENT_NODE ? e : null)
            }

            function T(e) {
                if (function(e) {
                        return "content" in e
                    }(e)) return e;
                const {
                    inner: t,
                    html: n,
                    text: o,
                    ...s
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
                    ...s
                }
            }
        },
        941285: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                Spinner: () => r,
                renderSpinnerTemplate: () => i
            });
            n(140987);
            var o = n(760863),
                s = n(685023);

            function i(e = "") {
                return `<div class="tv-spinner ${e}" role="progressbar"></div>`
            }
            class r {
                constructor(e) {
                    this._shown = !1, this._el = (0, o.parseHtmlElement)(i()), this.setSize(s.spinnerSizeMap[e || s.DEFAULT_SIZE])
                }
                spin(e) {
                    return this._el.classList.add("tv-spinner--shown"), void 0 === this._container && (this._container = e, void 0 !== e && e.appendChild(this._el)), this._shown = !0, this
                }
                stop(e) {
                    return e && void 0 !== this._container && this._container.removeChild(this._el), this._el && this._el.classList.remove("tv-spinner--shown"), this._shown = !1, this
                }
                setStyle(e) {
                    return Object.keys(e).forEach((t => {
                        const n = e[t];
                        void 0 !== n && this._el.style.setProperty(t, n)
                    })), this
                }
                style() {
                    return this._el.style
                }
                setSize(e) {
                    const t = void 0 !== e ? `tv-spinner--size_${e}` : "";
                    return this._el.className = `tv-spinner ${t} ${this._shown?"tv-spinner--shown":""}`, this
                }
                getEl() {
                    return this._el
                }
                destroy() {
                    this.stop(), delete this._el, delete this._container
                }
            }
        },
        780792: (e, t, n) => {
            "use strict";
            n.d(t, {
                AbstractIndicator: () => a
            });
            var o = n(735566),
                s = n(623213),
                i = n(534197);
            n(673747);
            const r = (0, o.getLogger)("GUI.Blocks.AbstractIndicator");
            class a {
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
                    this._el = e.el ? e.el : document.createElement("span"), this._el.innerHTML = "", this._classMap = e.classMap, this._iconClassMap = e.iconClassMap, this._labelMap = e.labelMap, this._showTooltip = e.showTooltip, this._classSuffix = e.classSuffix, this._symbolName = e.symbol, this._sessionStatusIcon = e.sessionStatusIcon, this._onValueChange = e.onValueChange, e.tooltipType && (this._tooltipType = e.tooltipType), this._quoteSessionGUID = (0, s.guid)(), !0 === e.short && this.enableShortMode(), e.data && this._updateValue(e.data)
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
                    const n = this._getValueFromData(e);
                    (t || n !== this._value) && (this._value = n, this._onValueChange ? .(this._value))
                }
                _renderClasses() {
                    const e = this._el.classList;
                    e.add(this._componentClass, this._componentClass + this._classSuffix);
                    const t = this._classMap[this._value];
                    for (const n in this._classMap) {
                        const o = this._classMap[n];
                        o && (o === t ? (e.add(o, o + this._classSuffix), this._sessionStatusIcon && e.add(o + "__withIcon")) : (e.remove(o, o + this._classSuffix), this._sessionStatusIcon && e.remove(o + "__withIcon")))
                    }!t && this._value && r.logWarn(`no className for status ${this._value}`)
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
        719240: (e, t, n) => {
            "use strict";
            n.d(t, {
                DataModeIndicator: () => l
            });
            var o = n(444372),
                s = (n(142492), n(429341), n(780792));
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

            function r() {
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
            const a = {
                streaming: "realtime"
            };
            class l extends s.AbstractIndicator {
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
                        shortLabelMap: r(),
                        showTooltip: !0,
                        tooltipType: "custom"
                    }, e);
                    this._modeInterval = t.modeInterval || 600, this._shortLabelMap = t.shortLabelMap || r(), super._init(t), this._render()
                }
                _getValueFromData(e) {
                    let t;
                    return t = void 0 !== e.values && void 0 !== e.values.update_mode ? e.values.update_mode : this.getValue(), a[t] || t
                }
                _updateValue(e, t) {
                    void 0 !== e.values && void 0 !== e.values.update_mode_seconds && (this._modeInterval = e.values.update_mode_seconds), super._updateValue(e, t)
                }
            }
        },
        799786: (e, t, n) => {
            "use strict";
            n.d(t, {
                Modifiers: () => i.Modifiers,
                createGroup: () => o.createGroup,
                keyboardPressedKeysState: () => o.keyboardPressedKeysState,
                pressedKeys: () => o.pressedKeys
            });
            var o = n(129592),
                s = n(764250),
                i = n(591800),
                r = n(345848);
            (0, o.registerWindow)(window), s.ActionGroup.setMatchedHotkeyHandler((e => {
                (0, r.trackEvent)("Keyboard Shortcuts", (0, i.humanReadableHash)(e))
            }))
        },
        192784: (e, t, n) => {
            "use strict";
            n.d(t, {
                flushDelegate: () => o
            });
            const o = new(n(547465).Delegate)
        },
        626333: (e, t, n) => {
            "use strict";

            function o(e, t = window) {
                const n = "theme-" + e,
                    o = t.document.documentElement.classList;
                for (const e of Array.from(o)) e.startsWith("theme-") && e !== n && o.remove(e);
                o.add(n)
            }
            n.d(t, {
                applyTheme: () => o
            })
        },
        331633: (e, t, n) => {
            "use strict";
            n.d(t, {
                setTheme: () => r,
                watchedTheme: () => i
            });
            var o = n(820028),
                s = n(626333);
            const i = new o.WatchedValue;

            function r(e) {
                i.setValue(e)
            }
            i.subscribe((e => {
                (0, s.applyTheme)(e, window)
            }))
        },
        345848: (e, t, n) => {
            "use strict";
            n.d(t, {
                trackEvent: () => r
            });
            n(251954);
            var o = n(931924);
            const s = (0, n(735566).getLogger)("Common.TrackEvent");
            let i = !1;
            const r = (e, t, n) => {
                if (i) return;
                let r = (e ? e + ":" : "") + t;
                n && (r += " " + n), s.logNormal(r), o.enabled("widget") || !window._UNIT_TESTS && window.gtag && window.gtag("event", t, {
                    event_category: e,
                    event_label: n
                })
            };
            "undefined" != typeof window && (window.TradingView = window.TradingView || {}, window.TradingView.trackEvent = r)
        },
        226722: (e, t, n) => {
            "use strict";
            n.d(t, {
                TVXWindowEvents: () => r
            });
            n(142492);
            var o = n(735566),
                s = n(49437);
            const i = (0, o.getLogger)("XWindowEvents");
            var r;
            ! function(e) {
                const t = "tvxwevents.",
                    n = {};
                let o;
                window.BroadcastChannel ? (o = new BroadcastChannel("tvxwevents"), o.addEventListener("message", (function(e) {
                    const {
                        data: {
                            event: t,
                            value: o
                        }
                    } = e;
                    n[t] && n[t].forEach((e => {
                        e(o)
                    }))
                })), function() {
                    const e = [],
                        n = performance.now();
                    for (let n = 0; n < s.TVLocalStorage.length; n++) {
                        const o = s.TVLocalStorage.key(n);
                        o.startsWith(t) && e.push(o)
                    }
                    const o = s.TVLocalStorage.length;
                    for (const t of e) s.TVLocalStorage.removeItem(t);
                    const r = performance.now() - n;
                    i.logNormal(`Total keys amount in local storage on operation start: ${o}`), i.logNormal(`Keys amount in local storage to be deleted: ${e.length}`), i.logNormal(`Keys to be deleted from local storage: ${JSON.stringify(e)}`), i.logNormal(`Removing keys from local storage took ${r} ms`)
                }()) : window.addEventListener("storage", (function(e) {
                    const {
                        newValue: o,
                        key: i
                    } = e;
                    if (null === o || !i || !i.startsWith(t)) return;
                    const r = i.substring(11);
                    n[r] && n[r].forEach((t => {
                        t(e.newValue)
                    }));
                    s.TVLocalStorage.removeItem(i)
                })), e.on = function(e, t) {
                    n[e] || (n[e] = []), n[e].push(t)
                }, e.off = function(e, t) {
                    if (!n[e]) return;
                    const o = n[e].indexOf(t); - 1 !== o && (1 === n[e].length ? delete n[e] : n[e].splice(o, 1))
                }, e.emit = function(e, n = Date.now()) {
                    try {
                        o ? o.postMessage({
                            event: e,
                            value: n
                        }) : s.TVLocalStorage.setItem(t + e, n.toString())
                    } catch (e) {
                        i.logError(e.message)
                    }
                }
            }(r || (r = {}))
        },
        608571: (e, t, n) => {
            "use strict";
            n.d(t, {
                availableDateFormats: () => g,
                dateFormatFunctions: () => v,
                defaultDateFormat: () => b,
                getDateFormatWithWeekday: () => y
            });
            var o = n(444372),
                s = n(39654),
                i = n(909456);
            const r = {
                    1: () => o.t(null, void 0, n(562310)),
                    2: () => o.t(null, void 0, n(302507)),
                    3: () => o.t(null, void 0, n(92767)),
                    4: () => o.t(null, void 0, n(227072)),
                    5: () => o.t(null, {
                        context: "short"
                    }, n(13132)),
                    6: () => o.t(null, void 0, n(800429)),
                    7: () => o.t(null, void 0, n(853786)),
                    8: () => o.t(null, void 0, n(546450)),
                    9: () => o.t(null, void 0, n(806816)),
                    10: () => o.t(null, void 0, n(912179)),
                    11: () => o.t(null, void 0, n(526899)),
                    12: () => o.t(null, void 0, n(532084))
                },
                a = {
                    1: () => o.t(null, void 0, n(914568)),
                    2: () => o.t(null, void 0, n(913534)),
                    3: () => o.t(null, void 0, n(914530)),
                    4: () => o.t(null, void 0, n(903762))
                },
                l = (e, t) => (t ? e.getMonth() : e.getUTCMonth()) + 1,
                u = (e, t) => t ? e.getFullYear() : e.getUTCFullYear(),
                c = (e, t) => e.toLocaleDateString(window.language ? (0, s.getIsoLanguageCodeFromLanguage)(window.language) : void 0, {
                    weekday: "short",
                    timeZone: "local" === t ? void 0 : t
                }),
                d = (e, t) => a[((e, t) => Math.floor((l(e, t) - 1) / 3) + 1)(e, t)](),
                h = (e, t) => (0, i.numberToStringWithLeadingZero)(((e, t) => t ? e.getDate() : e.getUTCDate())(e, t), 2),
                m = (e, t) => r[l(e, t)](),
                p = (e, t) => (0, i.numberToStringWithLeadingZero)(l(e, t), 2),
                _ = (e, t) => (0, i.numberToStringWithLeadingZero)(u(e, t) % 100, 2),
                f = (e, t) => (0, i.numberToStringWithLeadingZero)(u(e, t), 4),
                v = {
                    "qq 'yy": (e, t) => `${d(e,t)} '${_(e,t)}`,
                    "qq yyyy": (e, t) => `${d(e,t)} ${f(e,t)}`,
                    "dd MMM 'yy": (e, t) => `${h(e,t)} ${m(e,t)} '${_(e,t)}`,
                    "MMM 'yy": (e, t) => `${m(e,t)} '${_(e,t)}`,
                    "MMM dd, yyyy": (e, t) => `${m(e,t)} ${h(e,t)}, ${f(e,t)}`,
                    "MMM yyyy": (e, t) => `${m(e,t)} ${f(e,t)}`,
                    "MMM dd": (e, t) => `${m(e,t)} ${h(e,t)}`,
                    "dd MMM": (e, t) => `${h(e,t)} ${m(e,t)}`,
                    "yyyy-MM-dd": (e, t) => `${f(e,t)}-${p(e,t)}-${h(e,t)}`,
                    "yy-MM-dd": (e, t) => `${_(e,t)}-${p(e,t)}-${h(e,t)}`,
                    "yy/MM/dd": (e, t) => `${_(e,t)}/${p(e,t)}/${h(e,t)}`,
                    "yyyy/MM/dd": (e, t) => `${f(e,t)}/${p(e,t)}/${h(e,t)}`,
                    "dd-MM-yyyy": (e, t) => `${h(e,t)}-${p(e,t)}-${f(e,t)}`,
                    "dd-MM-yy": (e, t) => `${h(e,t)}-${p(e,t)}-${_(e,t)}`,
                    "dd/MM/yy": (e, t) => `${h(e,t)}/${p(e,t)}/${_(e,t)}`,
                    "dd/MM/yyyy": (e, t) => `${h(e,t)}/${p(e,t)}/${f(e,t)}`,
                    "MM/dd/yy": (e, t) => `${p(e,t)}/${h(e,t)}/${_(e,t)}`,
                    "MM/dd/yyyy": (e, t) => `${p(e,t)}/${h(e,t)}/${f(e,t)}`
                };

            function y(e, t) {
                return "ja" === window.language ? (n, o) => `${v[e](n,o)} (${c(n,t)})` : (n, o) => `${c(n,t)} ${v[e](n,o)}`
            }
            const g = Object.keys(v),
                b = () => -1 !== ["ja", "ko", "zh", "zh_TW"].indexOf(window.language || "") ? "yyyy-MM-dd" : "dd MMM 'yy"
        },
        51196: (e, t, n) => {
            "use strict";
            n.d(t, {
                PLACE_HOLDER: () => r,
                VolumeFormatter: () => u
            });
            var o = n(444372),
                s = n(808708),
                i = n(536794);
            const r = "---",
                a = [{
                    value: 3,
                    letter: "K"
                }, {
                    value: 6,
                    letter: "M"
                }, {
                    value: 9,
                    letter: "B"
                }, {
                    value: 12,
                    letter: "T"
                }];

            function l(e, t) {
                const n = e - t;
                return a.find((e => e.value >= n)) ? ? a[a.length - 1]
            }
            class u {
                constructor(e = {}) {
                    this.type = "volume";
                    const {
                        precision: t = 0,
                        minPrecision: n = 0,
                        dimensionPrecision: o = 2,
                        dimensionMinPrecision: i = 0,
                        significantDigits: r = 3,
                        ignoreLocaleNumberFormat: a,
                        removeSpaceBeforeDimension: l
                    } = e;
                    this._precision = t, this._formatter = new s.NumericFormatter({
                        ignoreLocaleNumberFormat: a,
                        precision: this._precision,
                        minPrecision: n
                    }), this._dimensionPrecision = o, this._dimensionFormatter = new s.NumericFormatter({
                        ignoreLocaleNumberFormat: a,
                        precision: this._dimensionPrecision,
                        minPrecision: i
                    }), this._significantDigits = r, this._fractionalValues = void 0 !== t && t > 0, this._spaceBeforeDimension = l ? "" : " ", this._options = e
                }
                state() {
                    const {
                        ignoreLocaleNumberFormat: e,
                        ...t
                    } = this._options;
                    return t
                }
                format(e, t) {
                    if (!(0, i.isNumber)(e)) return r;
                    if (Math.abs(e) >= 1e100) return o.t(null, void 0, n(696935));
                    let s = "";
                    Math.abs(e) < 1 && (e = +e.toFixed(this._precision)), e < 0 ? s = "−" : e > 0 && t ? .signPositive && (s = "+"), e = Math.abs(e);
                    const a = !!(t ? .ignoreLocaleNumberFormat ? ? this._options.ignoreLocaleNumberFormat);
                    let u, c, d = Math.floor(Math.log10(e)) + 1;
                    if (d <= this._significantDigits && (e = +e.toFixed(this._precision), d = Math.floor(Math.log10(e)) + 1), d <= this._significantDigits) u = this._formatNumber(e, a, this._formatter);
                    else {
                        let t = l(d, this._significantDigits);
                        const n = Math.pow(10, t.value);
                        e = +(e / n).toFixed(this._dimensionPrecision) * n, t = l(Math.floor(Math.log10(e)) + 1, this._significantDigits), u = this._formatNumber(e / Math.pow(10, t.value), a, this._dimensionFormatter), c = t.letter
                    }
                    return c ? `${s}${u}${this._spaceBeforeDimension}${c}` : `${s}${u}`
                }
                parse(e, t) {
                    if ("---" === e) return {
                        error: "not a number",
                        res: !1,
                        value: NaN
                    };
                    const n = {
                            K: 1e3,
                            M: 1e6,
                            B: 1e9,
                            T: 1e12
                        },
                        o = (e = e.replace("−", "-")).slice(-1);
                    if (n.hasOwnProperty(o)) {
                        const s = this._formatter.parse(e.slice(0, -1).trim(), t),
                            r = s.res ? s.value : NaN;
                        return (0, i.isNumber)(r) ? {
                            res: !0,
                            value: r * n[o]
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    } {
                        const n = this._formatter.parse(e.trim(), t),
                            o = n.res ? n.value : NaN;
                        return (0, i.isNumber)(o) ? {
                            res: !0,
                            value: o
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    }
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new u(e)
                }
                _formatNumber(e, t, n) {
                    if (this._fractionalValues && 0 !== e) {
                        const t = 14 - Math.ceil(Math.log10(e)),
                            n = Math.pow(10, t);
                        e = Math.round(e * n) / n
                    }
                    return n.format(e, {
                        ignoreLocaleNumberFormat: t
                    })
                }
            }
        },
        482030: (e, t, n) => {
            "use strict";

            function o(e) {
                return e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")
            }
            n.d(t, {
                regExpEscape: () => o
            })
        }
    }
]);