(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [98260], {
        406916: e => {
            e.exports = {
                xxxsmall: "xxxsmall-napy2vLF",
                xxsmall: "xxsmall-napy2vLF",
                xsmall: "xsmall-napy2vLF",
                small: "small-napy2vLF",
                medium: "medium-napy2vLF",
                large: "large-napy2vLF",
                xlarge: "xlarge-napy2vLF",
                counter: "counter-napy2vLF",
                "color-danger": "color-danger-napy2vLF",
                "color-accent": "color-accent-napy2vLF",
                "color-accent-light": "color-accent-light-napy2vLF",
                "color-neutral-bold": "color-neutral-bold-napy2vLF",
                "color-neutral": "color-neutral-napy2vLF",
                "borderColor-primary": "borderColor-primary-napy2vLF",
                "borderColor-secondary": "borderColor-secondary-napy2vLF",
                "borderColor-tertiary": "borderColor-tertiary-napy2vLF",
                disabled: "disabled-napy2vLF"
            }
        },
        205808: e => {
            e.exports = {
                menuWrap: "menuWrap-Kq3ruQo8",
                isMeasuring: "isMeasuring-Kq3ruQo8",
                scrollWrap: "scrollWrap-Kq3ruQo8",
                momentumBased: "momentumBased-Kq3ruQo8",
                menuBox: "menuBox-Kq3ruQo8",
                isHidden: "isHidden-Kq3ruQo8"
            }
        },
        558590: e => {
            e.exports = {
                "tablet-small-breakpoint": "(max-width: 440px)",
                item: "item-jFqVJoPk",
                hovered: "hovered-jFqVJoPk",
                isDisabled: "isDisabled-jFqVJoPk",
                isActive: "isActive-jFqVJoPk",
                shortcut: "shortcut-jFqVJoPk",
                toolbox: "toolbox-jFqVJoPk",
                withIcon: "withIcon-jFqVJoPk",
                "round-icon": "round-icon-jFqVJoPk",
                icon: "icon-jFqVJoPk",
                startSlot: "startSlot-jFqVJoPk",
                labelRow: "labelRow-jFqVJoPk",
                label: "label-jFqVJoPk",
                showOnHover: "showOnHover-jFqVJoPk",
                "disclosure-item-circle-logo": "disclosure-item-circle-logo-jFqVJoPk",
                showOnFocus: "showOnFocus-jFqVJoPk"
            }
        },
        57173: e => {
            e.exports = {
                arrowIcon: "arrowIcon-nV6fm1zO",
                dropped: "dropped-nV6fm1zO"
            }
        },
        153666: e => {
            e.exports = {
                "css-value-square-tabs-xsmall-gap": "4px",
                "css-value-square-tabs-small-gap": "8px",
                "css-value-square-tabs-medium-gap": "12px",
                "css-value-square-tabs-xlarge-gap": "12px"
            }
        },
        764250: (e, t, n) => {
            "use strict";
            n.d(t, {
                ActionGroup: () => r
            });
            class o {
                constructor(e, t) {
                    this._group = e;
                    const {
                        hotkey: n,
                        handler: o,
                        desc: r,
                        isDisabled: s,
                        element: i = null,
                        isRepeatAccepted: a = !1
                    } = t;
                    this.hotkey = n, this.handler = o, this.desc = r, this.element = i, this.isRepeatAccepted = a, this.isDisabled = s ? "function" == typeof s ? s : () => !0 : () => !1
                }
                destroy() {
                    this._group && (this._group.remove(this), this._group = null)
                }
            }
            class r {
                constructor(e, t) {
                    this._actions = new Map, this._manager = e, this.order = t ? .order ? ? 0, this.modal = !(!t || !t.modal), t && (this.desc = t.desc), t && t.isDisabled ? "function" == typeof t.isDisabled ? this.isDisabled = t.isDisabled : this.isDisabled = () => !0 : this.isDisabled = () => !1, this._manager.registerGroup(this)
                }
                add(e) {
                    let t = this._actions.get(e.hotkey);
                    t || (t = [], this._actions.set(e.hotkey, t));
                    const n = new o(this, e);
                    return t.push(n), n
                }
                remove(e) {
                    const t = this._actions.get(e.hotkey);
                    if (!t) return;
                    const n = t.findIndex((t => t === e));
                    n >= 0 && (1 === t.length ? this._actions.delete(e.hotkey) : t.splice(n, 1))
                }
                handleHotkey(e, t) {
                    const n = this._actions.get(e);
                    if (!n) return !1;
                    for (const o of n)
                        if ((!o.element || t.target && o.element.contains(t.target)) && !o.isDisabled(t)) return t.repeat && !o.isRepeatAccepted || (o.handler(t), this._callMatchedHotkeyHandler(e)), t.preventDefault(), !0;
                    return !1
                }
                promote() {
                    this._manager.promoteGroup(this)
                }
                destroy() {
                    for (const [, e] of this._actions)
                        for (const t of e) t.destroy();
                    this._actions.clear(), this._manager.unregisterGroup(this)
                }
                static setMatchedHotkeyHandler(e) {
                    r._matchedHotkeyHandler = e
                }
                _callMatchedHotkeyHandler(e) {
                    r._matchedHotkeyHandler && r._matchedHotkeyHandler(e)
                }
            }
        },
        163586: (e, t, n) => {
            "use strict";
            n.d(t, {
                ActionManager: () => l
            });
            var o = n(158942),
                r = n(591800),
                s = n(607423);
            class i {
                constructor(e, t) {
                    this.modifiers = e, this.code = t
                }
                altOrOptionCode() {
                    return "AltLeft" === this.code || "AltRight" === this.code
                }
                controlOrMetaCode() {
                    return r.isMacKeyboard ? "MetaLeft" === this.code || "MetaRight" === this.code || "OSLeft" === this.code || "OSRight" === this.code : "ControlLeft" === this.code || "ControlRight" === this.code
                }
            }
            class a extends o.WatchedValue {
                setValue(e, t) {
                    const n = this.value();
                    (t || void 0 === n || n.code !== e.code || n.modifiers !== e.modifiers) && super.setValue(e)
                }
            }
            class l {
                constructor() {
                    this._groups = [], this._pressedKeys = new o.WatchedValue(0), this._keyboardPressedKeysState = new a(new i(0)), this._keyDownListener = e => {
                        if (e.defaultPrevented) return;
                        const t = (0, r.hashFromEvent)(e);
                        if (this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new i((0, r.modifiersFromEvent)(e), e.code)), !(0, s.isNativeUIInteraction)(t, e.target))
                            for (let n = this._groups.length; n-- > 0;) {
                                const o = this._groups[n];
                                if (!o.isDisabled()) {
                                    if (o.handleHotkey(t, e)) return;
                                    if (o.modal) return
                                }
                            }
                    }, this._keyUpListener = e => {
                        const t = (0, r.hashFromEvent)(e);
                        this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new i((0, r.modifiersFromEvent)(e), ""))
                    }, this._blurEvent = () => {
                        this._pressedKeys.setValue(0), this._keyboardPressedKeysState.setValue(new i(0, ""))
                    }, this._mouseEvent = e => {
                        const t = (0, r.modifiersFromEvent)(e),
                            n = 255 & (this._pressedKeys.value() ? ? 0);
                        this._pressedKeys.setValue(t | n)
                    }
                }
                listen(e) {
                    e.addEventListener("keydown", this._keyDownListener), e.addEventListener("keyup", this._keyUpListener), e.addEventListener("blur", this._blurEvent), e.addEventListener("mousemove", this._mouseEvent)
                }
                unlisten(e) {
                    e.removeEventListener("keydown", this._keyDownListener), e.removeEventListener("keyup", this._keyUpListener), e.removeEventListener("blur", this._blurEvent), e.removeEventListener("mousemove", this._mouseEvent)
                }
                registerGroup(e) {
                    this._groups.push(e), this.sortGroups()
                }
                unregisterGroup(e) {
                    for (let t = this._groups.length; t--;) this._groups[t] === e && this._groups.splice(t, 1)
                }
                promoteGroup(e) {
                    const t = this._getModalOrderEpoch(),
                        n = c(e, t);
                    let o = this._groups.findIndex((e => c(e, t) === n)),
                        r = 0;
                    for (; o < this._groups.length && c(this._groups[o], t) === n;) {
                        const s = this._groups[o];
                        s === e ? r = 1 : c(s, t) === n && (this._groups[o - r] = s), o++
                    }
                    this._groups[o - r] = e
                }
                pressedKeys() {
                    return this._pressedKeys.readonly()
                }
                keyboardPressedKeysState() {
                    return this._keyboardPressedKeysState.readonly()
                }
                sortGroups() {
                    const e = this._getModalOrderEpoch();
                    this._groups.sort(((t, n) => c(n, e) - c(t, e)))
                }
                _getMinOrder() {
                    return this._groups.reduce(((e, t) => Math.min(e, t.order)), 0)
                }
                _getModalOrderEpoch() {
                    return -2 * (Math.abs(this._getMinOrder()) - 1)
                }
            }

            function c(e, t) {
                return e.order + (e.modal ? t : 0)
            }
        },
        129592: (e, t, n) => {
            "use strict";
            n.d(t, {
                createGroup: () => l,
                keyboardPressedKeysState: () => a,
                pressedKeys: () => i,
                registerWindow: () => c
            });
            var o = n(163586),
                r = n(764250);
            n(591800);
            const s = new o.ActionManager,
                i = s.pressedKeys(),
                a = s.keyboardPressedKeysState();

            function l(e) {
                return new r.ActionGroup(s, e)
            }

            function c(e) {
                s.listen(e)
            }
        },
        591800: (e, t, n) => {
            "use strict";
            n.d(t, {
                Modifiers: () => s,
                hashFromEvent: () => a,
                hotkeyHashToAriaKeyshortcuts: () => p,
                humanReadableHash: () => u,
                humanReadableModifiers: () => l,
                isMacKeyboard: () => r,
                modifiersFromEvent: () => i
            });
            var o = n(23482);
            const r = o.isMac || o.isIOS;
            var s;

            function i(e) {
                let t = 0;
                return e.shiftKey && (t += 1024), e.altKey && (t += 512), e.ctrlKey && (t += 256), e.metaKey && (t += 2048), t
            }

            function a(e) {
                return i(e) | e.keyCode
            }! function(e) {
                e[e.None = 0] = "None", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Mod = r ? 2048 : 256] = "Mod", e[e.Control = 256] = "Control", e[e.Meta = 2048] = "Meta"
            }(s || (s = {}));

            function l(e, t = !r) {
                let n = "";
                return 256 & e && (n += h(r ? "^" : "Ctrl", t)), 512 & e && (n += h(r ? "⌥" : "Alt", t)), 1024 & e && (n += h(r ? "⇧" : "Shift", t)), 2048 & e && (n += h(r ? "⌘" : "Win", t)), n
            }
            const c = {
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
                d = {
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
            for (let e = 1; e <= 16; e++) c[e + 111] = `F${e}`, d[e + 111] = `F${e}`;

            function u(e) {
                let t = l(e);
                const n = 255 & e;
                return t += n in c ? c[n] : String.fromCharCode(n), t
            }

            function h(e, t) {
                return `${e}${t?" + ":r?" ":""}`
            }

            function p(e) {
                const t = [];
                256 & e && t.push("Ctrl"), 512 & e && t.push("Alt"), 1024 & e && t.push("Shift"), 2048 & e && t.push("Meta");
                const n = 255 & e;
                return n in c ? t.push(c[n]) : t.push(String.fromCharCode(n)), t.join("+")
            }
        },
        607423: (e, t, n) => {
            "use strict";
            n.d(t, {
                isNativeUIInteraction: () => s,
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

            function s(e, t) {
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
        884566: (e, t, n) => {
            "use strict";
            n.d(t, {
                CircleLogo: () => a,
                hiddenCircleLogoClass: () => i
            });
            var o = n(50959),
                r = n(842060),
                s = n(757554);
            const i = n.n(s)().hidden;

            function a(e) {
                const t = (0, r.isCircleLogoWithUrlProps)(e),
                    [n, s] = (0, o.useState)(0),
                    i = (0, o.useRef)(null),
                    a = (0,
                        r.getStyleClasses)(e.size, n, e.className),
                    l = e.alt ? ? e.title ? ? "",
                    c = t ? l[0] : e.placeholderLetter;
                return (0, o.useEffect)((() => s(i.current ? .complete ? ? !t ? 2 : 1)), [t]), t && 3 !== n ? o.createElement("img", {
                    ref: i,
                    className: a,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: l,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => s(2),
                    onError: () => s(3),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : o.createElement("span", {
                    className: a,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }, c)
            }
        },
        264013: (e, t, n) => {
            "use strict";
            n.d(t, {
                Counter: () => l
            });
            var o = n(497754),
                r = n.n(o),
                s = n(50959),
                i = n(406916),
                a = n.n(i);

            function l(e) {
                const {
                    className: t,
                    count: n,
                    compact: o = !0,
                    size: i = "xlarge",
                    color: l = "danger",
                    sign: c,
                    borderColor: d = "none",
                    "aria-label": u,
                    "aria-hidden": h,
                    disabled: p,
                    ...m
                } = e, f = m;
                let g;
                g = !("xxsmall" === i || "xxxsmall" === i) && n ? o && n >= 100 ? "99+" : c && n > 0 ? `+${n}` : n : "";
                const b = r()(t, a().counter, a()[i], a()[`color-${l}`], "none" !== d && a()[`borderColor-${d}`], p && a().disabled);
                return s.createElement("span", { ...f,
                    className: b,
                    "aria-label": u,
                    "aria-hidden": h
                }, g)
            }
        },
        941777: (e, t, n) => {
            "use strict";
            n.d(t, {
                Counter: () => o.Counter
            });
            var o = n(264013)
        },
        745269: (e, t, n) => {
            "use strict";
            n.d(t, {
                CubicBezier: () => s,
                color: () => i,
                dur: () => o,
                easingFunc: () => r
            });
            const o = 350,
                r = {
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
            class s {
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
            const i = {
                black70: "#4A4A4A",
                black80: "#535353"
            }
        },
        909358: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsFirstRender: () => r,
                useIsNonFirstRender: () => s
            });
            var o = n(50959);

            function r() {
                const [e, t] = (0, o.useState)(!0);
                return (0, o.useEffect)((() => {
                    t(!1)
                }), []), e
            }

            function s() {
                return !r()
            }
        },
        405964: (e, t, n) => {
            "use strict";
            n.d(t, {
                useFocus: () => r
            });
            var o = n(50959);

            function r(e, t) {
                const [n, r] = (0, o.useState)(!1);
                (0, o.useEffect)((() => {
                    t && n && r(!1)
                }), [t, n]);
                const s = {
                    onFocus: (0, o.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || r(!0)
                    }), [e]),
                    onBlur: (0, o.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || r(!1)
                    }), [e])
                };
                return [n, s]
            }
        },
        267521: (e, t, n) => {
            "use strict";
            n.d(t, {
                useFunctionalRefObject: () => s
            });
            var o = n(50959),
                r = n(774218);

            function s(e) {
                const t = (0, o.useMemo)((() => function(e) {
                        const t = n => {
                            e(n), t.current = n
                        };
                        return t.current = null, t
                    }((e => {
                        a.current(e)
                    }))), []),
                    n = (0,
                        o.useRef)(null),
                    s = t => {
                        if (null === t) return i(n.current, t), void(n.current = null);
                        n.current !== e && (n.current = e, i(n.current, t))
                    },
                    a = (0, o.useRef)(s);
                return a.current = s, (0, r.useIsomorphicLayoutEffect)((() => {
                    if (null !== t.current) return a.current(t.current), () => a.current(null)
                }), [e]), t
            }

            function i(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        774218: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsomorphicLayoutEffect: () => r
            });
            var o = n(50959);

            function r(e, t) {
                ("undefined" == typeof window ? o.useEffect : o.useLayoutEffect)(e, t)
            }
        },
        222463: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMatchMedia: () => s,
                useSafeMatchMedia: () => r
            });
            var o = n(50959);

            function r(e, t = !1) {
                const [n, r] = (0, o.useState)(t);
                return (0, o.useEffect)((() => {
                    const t = window.matchMedia(e);

                    function n() {
                        r(t.matches)
                    }
                    return n(), t.addEventListener("change", n), () => {
                        t.removeEventListener("change", n)
                    }
                }), [e]), n
            }

            function s(e) {
                const t = (0, o.useMemo)((() => window.matchMedia(e).matches), []);
                return r(e, t)
            }
        },
        662929: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMergedRefs: () => s
            });
            var o = n(50959),
                r = n(551080);

            function s(e) {
                return (0, o.useCallback)((0, r.mergeRefs)(e), e)
            }
        },
        940194: (e, t, n) => {
            "use strict";

            function o(e, t, n, o, r) {
                function s(r) {
                    if (e > r.timeStamp) return;
                    const s = r.target;
                    void 0 !== n && null !== t && null !== s && s.ownerDocument === o && (t.contains(s) || n(r))
                }
                return r.click && o.addEventListener("click", s, !1), r.mouseDown && o.addEventListener("mousedown", s, !1), r.touchEnd && o.addEventListener("touchend", s, !1), r.touchStart && o.addEventListener("touchstart", s, !1), () => {
                    o.removeEventListener("click", s, !1), o.removeEventListener("mousedown", s, !1), o.removeEventListener("touchend", s, !1), o.removeEventListener("touchstart", s, !1)
                }
            }
            n.d(t, {
                addOutsideEventListener: () => o
            })
        },
        853970: (e, t, n) => {
            "use strict";
            n.d(t, {
                useOutsideEvent: () => o.useOutsideEvent
            });
            var o = n(31241)
        },
        31241: (e, t, n) => {
            "use strict";
            n.d(t, {
                useOutsideEvent: () => i
            });
            var o = n(50959),
                r = n(774218),
                s = n(940194);

            function i(e) {
                const {
                    click: t,
                    mouseDown: n,
                    touchEnd: i,
                    touchStart: a,
                    handler: l,
                    reference: c
                } = e, d = (0, o.useRef)(null), u = (0, o.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, r.useIsomorphicLayoutEffect)((() => {
                    const e = {
                            click: t,
                            mouseDown: n,
                            touchEnd: i,
                            touchStart: a
                        },
                        o = c ? c.current : d.current;
                    return (0, s.addOutsideEventListener)(u.current, o, l, document, e)
                }), [t, n, i, a, l]), c || d
            }
        },
        444530: (e, t, n) => {
            "use strict";
            n.d(t, {
                useResizeObserver: () => i
            });
            var o = n(50959),
                r = n(774218),
                s = n(267521);

            function i(e, t = []) {
                const {
                    callback: n,
                    ref: i = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), a = (0, o.useRef)(null), l = (0, o.useRef)(n);
                l.current = n;
                const c = (0, s.useFunctionalRefObject)(i),
                    d = (0, o.useCallback)((e => {
                        c(e), null !== a.current && (a.current.disconnect(), null !== e && a.current.observe(e))
                    }), [c, a]);
                return (0, r.useIsomorphicLayoutEffect)((() => (a.current = new ResizeObserver(((e, t) => {
                    l.current(e, t)
                })), c.current && d(c.current), () => {
                    a.current ? .disconnect()
                })), [c, ...t]), d
            }
        },
        600586: (e, t, n) => {
            "use strict";
            n.d(t, {
                MenuWidthContext: () => o
            });
            const o = n(50959).createContext({
                setMenuMaxWidth: !1
            })
        },
        906481: (e, t, n) => {
            "use strict";
            n.d(t, {
                SubmenuContext: () => r,
                SubmenuHandler: () => s
            });
            var o = n(50959);
            const r = o.createContext(null);

            function s(e) {
                const [t, n] = (0, o.useState)(null), s = (0, o.useRef)(null), i = (0, o.useRef)(new Map);
                return (0, o.useEffect)((() => () => {
                    null !== s.current && clearTimeout(s.current)
                }), []), o.createElement(r.Provider, {
                    value: {
                        current: t,
                        setCurrent: function(e) {
                            null !== s.current && (clearTimeout(s.current), s.current = null);
                            null === t ? n(e) : s.current = setTimeout((() => {
                                s.current = null, n(e)
                            }), 100)
                        },
                        registerSubmenu: function(e, t) {
                            return i.current.set(e, t), () => {
                                i.current.delete(e)
                            }
                        },
                        isSubmenuNode: function(e) {
                            return Array.from(i.current.values()).some((t => t(e)))
                        }
                    }
                }, e.children)
            }
        },
        910958: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => o.Portal,
                PortalContext: () => o.PortalContext
            });
            var o = n(74446)
        },
        74446: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => c,
                PortalContext: () => d
            });
            var o = n(50959),
                r = n(632227),
                s = n(925931),
                i = n(351290),
                a = n(593110),
                l = n(474647);
            class c extends o.PureComponent {
                constructor() {
                    super(...arguments), this._uuid = (0, s.nanoid)()
                }
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "", e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), r.createPortal(o.createElement(d.Provider, {
                        value: this
                    }, this.props.children), e)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, i.getRootOverlapManager)() : this.context
                }
            }
            c.contextType = l.SlotContext;
            const d = o.createContext(null)
        },
        474647: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => o.Slot,
                SlotContext: () => o.SlotContext
            });
            var o = n(581585)
        },
        581585: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => r,
                SlotContext: () => s
            });
            var o = n(50959);
            class r extends o.Component {
                shouldComponentUpdate() {
                    return !1
                }
                render() {
                    return o.createElement("div", {
                        style: {
                            position: "fixed",
                            zIndex: 150,
                            left: 0,
                            top: 0
                        },
                        ref: this.props.reference
                    })
                }
            }
            const s = o.createContext(null)
        },
        246002: (e, t, n) => {
            "use strict";
            n.d(t, {
                getTabCounter: () => s,
                transformTabsWithCounters: () => i
            });
            var o = n(50959),
                r = n(941777);

            function s({
                count: e,
                color: t = "danger",
                size: n = "xsmall",
                disabled: s
            }) {
                return o.createElement(r.Counter, {
                    "aria-label": "Tab counter",
                    count: e,
                    size: n,
                    color: t,
                    borderColor: "primary",
                    disabled: s
                })
            }

            function i(e, t, n) {
                return e.map((e => {
                    const o = e.counter;
                    return o ? { ...e,
                        endUpperSlot: s({
                            count: o.count,
                            color: o.color,
                            size: n,
                            disabled: t
                        }),
                        counter: void 0
                    } : e
                }))
            }
        },
        89317: (e, t, n) => {
            "use strict";
            n.d(t, {
                dataQaIds: () => r
            });
            var o = n(147975);

            function r(e, t) {
                return [e, t].filter(o.isExistent).join(" ")
            }
        },
        746326: (e, t, n) => {
            "use strict";

            function o(e) {
                const {
                    paddingTop: t,
                    paddingBottom: n
                } = window.getComputedStyle(e);
                return [t, n].reduce(((e, t) => e - Number((t || "").replace("px", ""))), e.clientHeight)
            }

            function r(e, t = !1) {
                const n = getComputedStyle(e),
                    o = [n.height];
                return "border-box" !== n.boxSizing && o.push(n.paddingTop, n.paddingBottom, n.borderTopWidth, n.borderBottomWidth), t && o.push(n.marginTop, n.marginBottom), o.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }

            function s(e, t = !1) {
                const n = getComputedStyle(e),
                    o = [n.width];
                return "border-box" !== n.boxSizing && o.push(n.paddingLeft, n.paddingRight, n.borderLeftWidth, n.borderRightWidth), t && o.push(n.marginLeft, n.marginRight), o.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }
            n.d(t, {
                contentHeight: () => o,
                outerHeight: () => r,
                outerWidth: () => s
            })
        },
        593110: (e, t, n) => {
            "use strict";
            n.d(t, {
                FOCUS_TRAP_DATA_ATTRIBUTE: () => o
            });
            const o = "data-focus-trap"
        },
        184277: (e, t, n) => {
            "use strict";

            function o(e) {
                return 0 === e.detail
            }
            n.d(t, {
                isKeyboardClick: () => o
            })
        },
        351290: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlapManager: () => i,
                getRootOverlapManager: () => l
            });
            var o = n(650151),
                r = n(593110);
            class s {
                constructor() {
                    this._storage = []
                }
                add(e) {
                    this._storage.push(e)
                }
                remove(e) {
                    this._storage = this._storage.filter((t => e !== t))
                }
                has(e) {
                    return this._storage.includes(e)
                }
                getItems() {
                    return this._storage
                }
            }
            class i {
                constructor(e = document) {
                    this._storage = new s, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
                }
                setContainer(e) {
                    const t = this._container,
                        n = null === e ? this._document.createDocumentFragment() : e;
                    ! function(e, t) {
                        Array.from(e.childNodes).forEach((e => {
                            e.nodeType === Node.ELEMENT_NODE && t.appendChild(e)
                        }))
                    }(t, n), this._container = n
                }
                registerWindow(e) {
                    this._storage.has(e) || this._storage.add(e)
                }
                ensureWindow(e, t = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const n = this._windows.get(e);
                    if (void 0 !== n) return n;
                    this.registerWindow(e);
                    const o = this._document.createElement("div");
                    if (o.style.position = t.position, o.style.zIndex = this._index.toString(), o.dataset.id = e, void 0 !== t.index) {
                        const e = this._container.childNodes.length;
                        if (t.index >= e) this._container.appendChild(o);
                        else if (t.index <= 0) this._container.insertBefore(o, this._container.firstChild);
                        else {
                            const e = this._container.childNodes[t.index];
                            this._container.insertBefore(o, e)
                        }
                    } else "reverse" === t.direction ? this._container.insertBefore(o, this._container.firstChild) : this._container.appendChild(o);
                    return this._windows.set(e, o), ++this._index, o
                }
                unregisterWindow(e) {
                    this._storage.remove(e);
                    const t = this._windows.get(e);
                    void 0 !== t && (null !== t.parentElement && t.parentElement.removeChild(t), this._windows.delete(e))
                }
                getZindex(e) {
                    const t = this.ensureWindow(e);
                    return parseInt(t.style.zIndex || "0")
                }
                moveLastWindowToTop() {
                    const e = this._storage.getItems(),
                        t = e[e.length - 1];
                    t && this.moveToTop(t)
                }
                moveToTop(e) {
                    if (this.getZindex(e) !== this._index) {
                        const t = this.ensureWindow(e);
                        this._windows.forEach(((e, n) => {
                            e.hasAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE, e === t ? "true" : "false")
                        })), t.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(e) {
                    this.unregisterWindow(e)
                }
            }
            const a = new WeakMap;

            function l(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, o.ensureDefined)(a.get(t)); {
                    const t = new i(e),
                        n = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px",
                                t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return a.set(n, t), t.setContainer(n), e.body.appendChild(n), t
                }
            }
        },
        763341: (e, t, n) => {
            "use strict";

            function o(...e) {
                return t => {
                    for (const n of e) void 0 !== n && n(t)
                }
            }
            n.d(t, {
                createSafeMulticastEventHandler: () => o
            })
        },
        147975: (e, t, n) => {
            "use strict";

            function o(e) {
                return null != e
            }
            n.d(t, {
                isExistent: () => o
            })
        },
        251954: (e, t, n) => {
            "use strict";
            n.d(t, {
                emit: () => c,
                emitOnce: () => d,
                subscribe: () => l,
                unsubscribe: () => a
            });
            var o = n(547465);
            const r = {},
                s = [],
                i = {};

            function a(e, t, n) {
                r[e].unsubscribe(n, t)
            }

            function l(e, t, n, s) {
                r.hasOwnProperty(e) || (r[e] = new o.Delegate), i[e] ? t.call(n) : r[e].subscribe(n, t, s)
            }

            function c(e, ...t) {
                const n = [e].concat(t);
                s.forEach((e => {
                    e.apply(null, n)
                })), r.hasOwnProperty(e) && r[e].fire.apply(r[e], t)
            }

            function d(e) {
                i[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), i[e] = !0, c.apply(null, arguments)
            }
        },
        799786: (e, t, n) => {
            "use strict";
            n.d(t, {
                Modifiers: () => s.Modifiers,
                createGroup: () => o.createGroup,
                keyboardPressedKeysState: () => o.keyboardPressedKeysState,
                pressedKeys: () => o.pressedKeys
            });
            var o = n(129592),
                r = n(764250),
                s = n(591800),
                i = n(345848);
            (0, o.registerWindow)(window), r.ActionGroup.setMatchedHotkeyHandler((e => {
                (0, i.trackEvent)("Keyboard Shortcuts", (0, s.humanReadableHash)(e))
            }))
        },
        345848: (e, t, n) => {
            "use strict";
            n.d(t, {
                trackEvent: () => i
            });
            n(251954);
            var o = n(931924);
            const r = (0, n(735566).getLogger)("Common.TrackEvent");
            let s = !1;
            const i = (e, t, n) => {
                if (s) return;
                let i = (e ? e + ":" : "") + t;
                n && (i += " " + n), r.logNormal(i), o.enabled("widget") || !window._UNIT_TESTS && window.gtag && window.gtag("event", t, {
                    event_category: e,
                    event_label: n
                })
            };
            "undefined" != typeof window && (window.TradingView = window.TradingView || {}, window.TradingView.trackEvent = i)
        },
        495217: (e, t, n) => {
            "use strict";
            n.d(t, {
                CircleLogo: () => o.CircleLogo,
                hiddenCircleLogoClass: () => o.hiddenCircleLogoClass
            });
            var o = n(884566)
        },
        127500: (e, t, n) => {
            "use strict";
            n.d(t, {
                useGetPopupMenuPosition: () => i
            });
            var o = n(50959),
                r = n(650151);
            const s = {
                x: 0,
                y: 0
            };

            function i(e, t, n) {
                return (0, o.useCallback)((() => function(e, t, {
                    x: n = s.x,
                    y: o = s.y
                } = s) {
                    const i = (0, r.ensureNotNull)(e).getBoundingClientRect(),
                        a = {
                            x: i.left + n,
                            y: i.top + i.height + o,
                            indentFromWindow: {
                                top: 4,
                                bottom: 4,
                                left: 4,
                                right: 4
                            }
                        };
                    return t && (a.overrideWidth = i.width), a
                }(e.current, t, n)), [e, t])
            }
        },
        435697: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMatchMedia: () => o.useMatchMedia,
                useSafeMatchMedia: () => o.useSafeMatchMedia
            });
            var o = n(222463)
        },
        224743: (e, t, n) => {
            "use strict";
            n.d(t, {
                globalCloseDelegate: () => o,
                globalCloseMenu: () => r
            });
            const o = new(n(547465).Delegate);

            function r() {
                o.fire()
            }
        },
        377318: (e, t, n) => {
            "use strict";
            n.d(t, {
                MenuContext: () => o
            });
            const o = n(50959).createContext(null)
        },
        175071: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_MENU_THEME: () => g,
                Menu: () => b
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(650151),
                a = n(982367),
                l = n(982528),
                c = n(670797),
                d = n(224743),
                u = n(351290),
                h = n(799786),
                p = n(906481),
                m = n(377318),
                f = n(205808);
            const g = f;
            class b extends o.PureComponent {
                constructor(e) {
                    super(e), this._containerRef = null, this._scrollWrapRef = null, this._raf = null, this._scrollRaf = null, this._scrollTimeout = void 0,
                        this._manager = new u.OverlapManager, this._hotkeys = null, this._scroll = 0, this._handleContainerRef = e => {
                            this._containerRef = e, this.props.reference && ("function" == typeof this.props.reference && this.props.reference(e), "object" == typeof this.props.reference && (this.props.reference.current = e))
                        }, this._handleScrollWrapRef = e => {
                            this._scrollWrapRef = e, "function" == typeof this.props.scrollWrapReference && this.props.scrollWrapReference(e), "object" == typeof this.props.scrollWrapReference && (this.props.scrollWrapReference.current = e)
                        }, this._handleCustomRemeasureDelegate = () => {
                            this._resizeForced(), this._handleMeasure()
                        }, this._handleMeasure = ({
                            callback: e,
                            forceRecalcPosition: t
                        } = {}) => {
                            if (this.state.isMeasureValid && !t) return;
                            const {
                                position: n
                            } = this.props, o = (0, i.ensureNotNull)(this._containerRef);
                            let r = o.getBoundingClientRect();
                            const s = document.documentElement.clientHeight,
                                l = document.documentElement.clientWidth,
                                c = this.props.closeOnScrollOutsideOffset ? ? 0;
                            let d = s - 0 - c;
                            const u = r.height > d;
                            if (u) {
                                (0, i.ensureNotNull)(this._scrollWrapRef).style.overflowY = "scroll", r = o.getBoundingClientRect()
                            }
                            const {
                                width: h,
                                height: p
                            } = r, m = "function" == typeof n ? n({
                                contentWidth: h,
                                contentHeight: p,
                                availableWidth: l,
                                availableHeight: s
                            }) : n, f = m ? .indentFromWindow ? .left ? ? 0, g = l - (m.overrideWidth ? ? h) - (m ? .indentFromWindow ? .right ? ? 0), b = (0, a.clamp)(m.x, f, Math.max(f, g)), v = (m ? .indentFromWindow ? .top ? ? 0) + c, _ = s - (m.overrideHeight ? ? p) - (m ? .indentFromWindow ? .bottom ? ? 0);
                            let x = (0, a.clamp)(m.y, v, Math.max(v, _));
                            if (m.forbidCorrectYCoord && x < m.y && (d -= m.y - x, x = m.y), t && void 0 !== this.props.closeOnScrollOutsideOffset && m.y <= this.props.closeOnScrollOutsideOffset) return void this._handleGlobalClose(!0);
                            const y = m.overrideHeight ? ? (u ? d : void 0);
                            this.setState({
                                appearingMenuHeight: t ? this.state.appearingMenuHeight : y,
                                appearingMenuWidth: t ? this.state.appearingMenuWidth : m.overrideWidth,
                                appearingPosition: {
                                    x: b,
                                    y: x
                                },
                                isMeasureValid: !0
                            }, (() => {
                                this.props.doNotRestorePosition || this._restoreScrollPosition(), e && e()
                            }))
                        }, this._restoreScrollPosition = () => {
                            const e = document.activeElement,
                                t = (0, i.ensureNotNull)(this._containerRef);
                            if (null !== e && t.contains(e)) try {
                                e.scrollIntoView()
                            } catch (e) {} else(0, i.ensureNotNull)(this._scrollWrapRef).scrollTop = this._scroll
                        }, this._resizeForced = () => {
                            this.setState({
                                appearingMenuHeight: void 0,
                                appearingMenuWidth: void 0,
                                appearingPosition: void 0,
                                isMeasureValid: void 0
                            })
                        }, this._resize = () => {
                            null === this._raf && (this._raf = requestAnimationFrame((() => {
                                this.setState({
                                    appearingMenuHeight: void 0,
                                    appearingMenuWidth: void 0,
                                    appearingPosition: void 0,
                                    isMeasureValid: void 0
                                }), this._raf = null
                            })))
                        }, this._handleGlobalClose = e => {
                            this.props.onClose(e)
                        }, this._handleSlot = e => {
                            this._manager.setContainer(e)
                        }, this._handleScroll = () => {
                            this._scroll = (0, i.ensureNotNull)(this._scrollWrapRef).scrollTop
                        }, this._handleScrollOutsideEnd = () => {
                            clearTimeout(this._scrollTimeout), this._scrollTimeout = setTimeout((() => {
                                this._handleMeasure({
                                    forceRecalcPosition: !0
                                })
                            }), 80)
                        }, this._handleScrollOutside = e => {
                            e.target !== this._scrollWrapRef && (this._handleScrollOutsideEnd(), null === this._scrollRaf && (this._scrollRaf = requestAnimationFrame((() => {
                                this._handleMeasure({
                                        forceRecalcPosition: !0
                                    }),
                                    this._scrollRaf = null
                            }))))
                        }, this.state = {}
                }
                componentDidMount() {
                    this._handleMeasure({
                        callback: this.props.onOpen
                    });
                    const {
                        customCloseDelegate: e = d.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.subscribe(this, this._handleGlobalClose), t ? .subscribe(null, this._handleCustomRemeasureDelegate), window.addEventListener("resize", this._resize);
                    const n = null !== this.context;
                    this._hotkeys || n || (this._hotkeys = h.createGroup({
                        desc: "Popup menu"
                    }), this._hotkeys.add({
                        desc: "Close",
                        hotkey: 27,
                        handler: () => {
                            this.props.onKeyboardClose && this.props.onKeyboardClose(), this._handleGlobalClose()
                        }
                    })), this.props.repositionOnScroll && window.addEventListener("scroll", this._handleScrollOutside, {
                        capture: !0
                    })
                }
                componentDidUpdate() {
                    this._handleMeasure()
                }
                componentWillUnmount() {
                    const {
                        customCloseDelegate: e = d.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.unsubscribe(this, this._handleGlobalClose), t ? .unsubscribe(null, this._handleCustomRemeasureDelegate), window.removeEventListener("resize", this._resize), window.removeEventListener("scroll", this._handleScrollOutside, {
                        capture: !0
                    }), this._hotkeys && (this._hotkeys.destroy(), this._hotkeys = null), null !== this._raf && (cancelAnimationFrame(this._raf), this._raf = null), null !== this._scrollRaf && (cancelAnimationFrame(this._scrollRaf), this._scrollRaf = null), this._scrollTimeout && clearTimeout(this._scrollTimeout)
                }
                render() {
                    const {
                        id: e,
                        role: t,
                        "aria-label": n,
                        "aria-labelledby": r,
                        "aria-activedescendant": i,
                        "aria-hidden": a,
                        "aria-describedby": d,
                        "aria-invalid": u,
                        children: h,
                        minWidth: g,
                        theme: b = f,
                        className: _,
                        maxHeight: x,
                        onMouseOver: y,
                        onMouseOut: w,
                        onKeyDown: C,
                        onFocus: S,
                        onBlur: E
                    } = this.props, {
                        appearingMenuHeight: k,
                        appearingMenuWidth: M,
                        appearingPosition: T,
                        isMeasureValid: O
                    } = this.state, R = {
                        "--ui-kit-menu-max-width": `${T&&T.x}px`,
                        maxWidth: "calc(100vw - var(--ui-kit-menu-max-width) - 6px)"
                    };
                    return o.createElement(m.MenuContext.Provider, {
                        value: this
                    }, o.createElement(p.SubmenuHandler, null, o.createElement(c.SlotContext.Provider, {
                        value: this._manager
                    }, o.createElement("div", {
                        id: e,
                        role: t,
                        "aria-label": n,
                        "aria-labelledby": r,
                        "aria-activedescendant": i,
                        "aria-hidden": a,
                        "aria-describedby": d,
                        "aria-invalid": u,
                        className: s()(_, b.menuWrap, !O && b.isMeasuring),
                        style: {
                            height: k,
                            left: T && T.x,
                            minWidth: g,
                            position: "fixed",
                            top: T && T.y,
                            width: M,
                            ...this.props.limitMaxWidth && R
                        },
                        "data-name": this.props["data-name"],
                        "data-qa-id": this.props.dataQaId,
                        "data-tooltip-show-on-focus": this.props["data-tooltip-show-on-focus"],
                        ref: this._handleContainerRef,
                        onScrollCapture: this.props.onScroll,
                        onContextMenu: l.preventDefaultForContextMenu,
                        tabIndex: this.props.tabIndex,
                        onMouseOver: y,
                        onMouseOut: w,
                        onKeyDown: C,
                        onFocus: S,
                        onBlur: E
                    }, o.createElement("div", {
                        className: s()(b.scrollWrap, !this.props.noMomentumBasedScroll && b.momentumBased),
                        style: {
                            overflowY: void 0 !== k ? "scroll" : "auto",
                            maxHeight: x
                        },
                        onScrollCapture: this._handleScroll,
                        ref: this._handleScrollWrapRef
                    }, o.createElement(v, {
                        className: b.menuBox
                    }, h)))), o.createElement(c.Slot, {
                        reference: this._handleSlot
                    })))
                }
                update(e) {
                    e ? this._resizeForced() : this._resize()
                }
                focus(e) {
                    this._containerRef ? .focus(e)
                }
                blur() {
                    this._containerRef ? .blur()
                }
            }

            function v(e) {
                const t = (0,
                        i.ensureNotNull)((0, o.useContext)(p.SubmenuContext)),
                    n = o.useRef(null);
                return o.createElement("div", {
                    ref: n,
                    className: e.className,
                    onMouseOver: function(e) {
                        if (!(null !== t.current && e.target instanceof Node && (o = e.target, n.current ? .contains(o)))) return;
                        var o;
                        t.isSubmenuNode(e.target) || t.setCurrent(null)
                    },
                    "data-name": "menu-inner"
                }, e.children)
            }
            b.contextType = p.SubmenuContext
        },
        634993: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_POPUP_MENU_ITEM_THEME: () => d,
                PopupMenuItem: () => h
            });
            var o = n(50959),
                r = n(497754),
                s = n(345848),
                i = n(224743),
                a = n(495217),
                l = n(184277),
                c = n(558590);
            const d = c;

            function u(e) {
                e.stopPropagation()
            }

            function h(e) {
                const {
                    id: t,
                    role: n,
                    className: d,
                    title: h,
                    labelRowClassName: p,
                    labelClassName: m,
                    toolboxClassName: f,
                    shortcut: g,
                    forceShowShortcuts: b,
                    icon: v,
                    iconClassname: _,
                    isActive: x,
                    isDisabled: y,
                    isHovered: w,
                    appearAsDisabled: C,
                    label: S,
                    link: E,
                    showToolboxOnHover: k,
                    showToolboxOnFocus: M,
                    target: T,
                    rel: O,
                    toolbox: R,
                    toolboxRole: L,
                    reference: A,
                    onMouseOut: F,
                    onMouseOver: N,
                    onKeyDown: D,
                    suppressToolboxClick: P = !0,
                    theme: W = c,
                    tabIndex: I,
                    tagName: z,
                    renderComponent: q,
                    roundedIcon: H,
                    iconAriaProps: B,
                    circleLogo: K,
                    dontClosePopup: V,
                    onClick: U,
                    onClickArg: G,
                    trackEventObject: j,
                    trackMouseWheelClick: J,
                    trackRightClick: Q,
                    startSlot: $,
                    ...X
                } = e, Y = (0, o.useRef)(null), Z = (0, o.useMemo)((() => function(e) {
                    function t(t) {
                        const {
                            reference: n,
                            ...r
                        } = t, s = e ? ? (r.href ? "a" : "div"), i = "a" === s ? r : function(e) {
                            const {
                                download: t,
                                href: n,
                                hrefLang: o,
                                media: r,
                                ping: s,
                                rel: i,
                                target: a,
                                type: l,
                                referrerPolicy: c,
                                ...d
                            } = e;
                            return d
                        }(r);
                        return o.createElement(s, { ...i,
                            ref: n
                        })
                    }
                    return t.displayName = `DefaultComponent(${e})`, t
                }(z)), [z]), ee = q ? ? Z;
                return o.createElement(ee, { ...X,
                    id: t,
                    role: n,
                    className: r(d, W.item, v && W.withIcon, {
                        [W.isActive]: x,
                        [W.isDisabled]: y || C,
                        [W.hovered]: w
                    }),
                    title: h,
                    href: E,
                    target: T,
                    rel: O,
                    reference: function(e) {
                        Y.current = e, "function" == typeof A && A(e);
                        "object" == typeof A && (A.current = e)
                    },
                    onClick: function(e) {
                        if (y) return;
                        j && (0, s.trackEvent)(j.category, j.event, j.label);
                        U && U(G, e);
                        V || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: (0, l.isKeyboardClick)(e) ? "keyboard" : "mouse"
                            }
                        })), (0, i.globalCloseMenu)())
                    },
                    onContextMenu: function(e) {
                        j && Q && (0, s.trackEvent)(j.category, j.event, `${j.label}_rightClick`)
                    },
                    onMouseUp: function(e) {
                        if (1 === e.button && E && j) {
                            let e = j.label;
                            J && (e += "_mouseWheelClick"), (0, s.trackEvent)(j.category, j.event, e)
                        }
                    },
                    onMouseOver: N,
                    onMouseOut: F,
                    onKeyDown: D,
                    tabIndex: I
                }, K && o.createElement(a.CircleLogo, { ...B,
                    className: c["disclosure-item-circle-logo"],
                    size: "xxxsmall",
                    logoUrl: K.logoUrl,
                    placeholderLetter: "placeholderLetter" in K ? K.placeholderLetter : void 0
                }), $ && o.createElement("span", {
                    className: W.startSlot
                }, $), v && o.createElement("span", {
                    "aria-label": B && B["aria-label"],
                    "aria-hidden": B && Boolean(B["aria-hidden"]),
                    className: r(W.icon, H && c["round-icon"], _),
                    dangerouslySetInnerHTML: {
                        __html: v
                    }
                }), o.createElement("span", {
                    className: r(W.labelRow, p)
                }, o.createElement("span", {
                    className: r(W.label, m)
                }, S)), (void 0 !== g || b) && o.createElement("span", {
                    className: W.shortcut
                }, (te = g) && te.split("+").join(" + ")), void 0 !== R && o.createElement("span", {
                    role: L,
                    onClick: P ? u : void 0,
                    className: r(f, W.toolbox, {
                        [W.showOnHover]: k,
                        [W.showOnFocus]: M
                    })
                }, R));
                var te
            }
        },
        320116: (e, t, n) => {
            "use strict";
            n.d(t, {
                CloseDelegateContext: () => s
            });
            var o = n(50959),
                r = n(224743);
            const s = o.createContext(r.globalCloseDelegate)
        },
        45968: (e, t, n) => {
            "use strict";
            n.d(t, {
                PopupMenu: () => h
            });
            var o = n(50959),
                r = n(632227),
                s = n(688987),
                i = n(707533),
                a = n(175071),
                l = n(320116),
                c = n(685715),
                d = n(853970),
                u = n(600586);

            function h(e) {
                const {
                    controller: t,
                    children: n,
                    isOpened: h,
                    closeOnClickOutside: p = !0,
                    doNotCloseOn: m,
                    onClickOutside: f,
                    onClose: g,
                    onKeyboardClose: b,
                    "data-name": v = "popup-menu-container",
                    closeOnScrollOutsideOffset: _,
                    ...x
                } = e, y = (0, o.useContext)(l.CloseDelegateContext), w = o.useContext(u.MenuWidthContext), C = (0, o.useContext)(c.RemeasureDelegateContext), S = (0, d.useOutsideEvent)({
                    handler: function(e) {
                        f && f(e);
                        if (!p) return;
                        const t = (0, s.default)(m) ? m() : null == m ? [] : [m];
                        if (t.length > 0 && e.target instanceof Node)
                            for (const n of t) {
                                const t = r.findDOMNode(n);
                                if (t instanceof Node && t.contains(e.target)) return
                            }
                        g()
                    },
                    mouseDown: !0,
                    touchStart: !0
                });
                return h ? o.createElement(i.Portal, {
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    pointerEvents: "none"
                }, o.createElement("span", {
                    ref: S,
                    style: {
                        pointerEvents: "auto"
                    }
                }, o.createElement(a.Menu, { ...x,
                    onClose: g,
                    onKeyboardClose: b,
                    onScroll: function(t) {
                        const {
                            onScroll: n
                        } = e;
                        n && n(t)
                    },
                    customCloseDelegate: y,
                    customRemeasureDelegate: C,
                    ref: t,
                    "data-name": v,
                    limitMaxWidth: w.setMenuMaxWidth,
                    "data-tooltip-show-on-focus": "true",
                    closeOnScrollOutsideOffset: _
                }, n))) : null
            }
        },
        685715: (e, t, n) => {
            "use strict";
            n.d(t, {
                RemeasureDelegateContext: () => o
            });
            const o = n(50959).createContext(void 0)
        },
        707533: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => o.Portal,
                PortalContext: () => o.PortalContext
            });
            var o = n(910958)
        },
        670797: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => o.Slot,
                SlotContext: () => o.SlotContext
            });
            var o = n(474647)
        },
        818594: (e, t, n) => {
            "use strict";
            n.d(t, {
                CollapsedSquareTabsDisclosure: () => p
            });
            var o = n(50959),
                r = n(662929),
                s = n(217802),
                i = n(634993),
                a = n(390247),
                l = n(497754),
                c = n(79205),
                d = n(602948),
                u = n(57173);

            function h(e) {
                const {
                    isDropped: t = !1
                } = e;
                return o.createElement(c.Icon, {
                    icon: d,
                    className: l(u.arrowIcon, t && u.dropped)
                })
            }

            function p(e) {
                const {
                    disabled: t,
                    isOpened: n,
                    hideFocusOutline: l,
                    fake: c,
                    items: d,
                    buttonContent: u,
                    buttonRef: p,
                    buttonTheme: m,
                    isHighlighted: f,
                    onButtonClick: g,
                    onItemClick: b,
                    onClose: v
                } = e, _ = (0, o.useRef)(null), x = (0, r.useMergedRefs)([p, _]);
                return o.createElement(s.PopupMenuDisclosureView, {
                    buttonRef: _,
                    listboxTabIndex: -1,
                    isOpened: n,
                    onClose: v,
                    listboxAria: {
                        "aria-hidden": !0
                    },
                    button: o.createElement(a.SquareTabButton, {
                        "aria-hidden": !0,
                        disabled: t,
                        active: n,
                        onClick: g,
                        ref: x,
                        tabIndex: -1,
                        theme: m,
                        hideFocusOutline: l,
                        fake: c
                    }, u, o.createElement(h, {
                        isDropped: n
                    })),
                    popupChildren: d.map((e => o.createElement(i.PopupMenuItem, {
                        key: e.id,
                        onClick: b,
                        onClickArg: e,
                        isActive: f(e),
                        label: e.label,
                        isDisabled: e.disabled || t,
                        startSlot: e.startSlot,
                        toolbox: e.endUpperSlot ? o.createElement("span", {
                            className: m.endSlotInDisclosure
                        }, e.endUpperSlot) : e.endSlot,
                        dontClosePopup: !0
                    })))
                })
            }
        },
        909659: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabs: () => o.SquareTabs
            });
            var o = n(365847);
            n(270441), n(549138)
        },
        364917: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabsSizeContext: () => o
            });
            const o = (0,
                n(50959).createContext)("small")
        },
        270441: (e, t, n) => {
            "use strict";
            n(50959), n(908148)
        },
        390247: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabButton: () => c
            });
            var o = n(50959),
                r = n(497754),
                s = n(169986),
                i = n(364917),
                a = n(549138),
                l = n(950485);
            const c = (0, o.forwardRef)(((e, t) => {
                const n = o.useContext(i.SquareTabsSizeContext),
                    c = (0, o.useContext)(s.CustomBehaviourContext),
                    {
                        id: d,
                        active: u,
                        fake: h,
                        theme: p = l,
                        enableActiveStateStyles: m = c.enableActiveStateStyles,
                        hideFocusOutline: f = !1,
                        endSlot: g,
                        startSlot: b,
                        children: v,
                        isVertical: _,
                        disabled: x,
                        highlighted: y,
                        endUpperSlot: w,
                        iconOnlyOnAdaptive: C,
                        overflowAdaptive: S,
                        ...E
                    } = e,
                    k = e => o.createElement(a.SquareTabContent, {
                        "aria-hidden": e,
                        endSlot: g,
                        startSlot: b,
                        endUpperSlot: w,
                        className: e ? l.tabHiddenContent : l.tabContent,
                        isVertical: _,
                        disabled: x,
                        iconOnlyOnAdaptive: C,
                        overflowAdaptive: S,
                        size: n
                    }, v);
                return o.createElement("button", { ...E,
                    id: d,
                    ref: t,
                    className: r(p.squareTabButton, u && p.selected, p[n], h && p.fake, !m && p.disableActiveStateStyles, f && p.disableFocusOutline, _ && p.verticalButton, x && p.disabled)
                }, k(!1), k(!0))
            }));
            c.displayName = "SquareTabButton"
        },
        798923: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTab: () => i
            });
            var o = n(50959),
                r = n(551080),
                s = n(390247);
            const i = (0, o.forwardRef)(((e, t) => {
                const {
                    item: n,
                    handleItemRef: i,
                    onClick: a,
                    ...l
                } = e, c = (0, o.useCallback)((() => {
                    a && a(n)
                }), [a, n]), d = (0, o.useCallback)((e => {
                    i && i(n, e), (0, r.isomorphicRef)(t)(e)
                }), [n, i, t]);
                return o.createElement(s.SquareTabButton, { ...l,
                    id: n.id,
                    onClick: c,
                    ref: d,
                    endSlot: n.endSlot,
                    startSlot: n.startSlot,
                    endUpperSlot: n.endUpperSlot,
                    "aria-label": "radio" === l.role ? n.label : void 0
                }, n.label)
            }));
            i.displayName = "SquareTab"
        },
        549138: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabContent: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(586240),
                a = n(435697),
                l = n(246002),
                c = n(843085),
                d = n(661067);

            function u({
                startSlot: e,
                endSlot: t,
                children: n,
                className: r,
                "aria-hidden": u,
                isVertical: h,
                endUpperSlot: p,
                iconOnlyOnAdaptive: m,
                overflowAdaptive: f = "media-mf-phone-landscape",
                size: g
            }) {
                const b = !!f && !(0, a.useSafeMatchMedia)(i[f]),
                    v = e && o.createElement("span", {
                        className: s()(d.startSlotWrap, b && d.startSlotWrapIconOnly)
                    }, e),
                    _ = n && !(m && h && b) && o.createElement("span", {
                        className: s()(d.content, h && d.verticalContent)
                    }, n),
                    x = (0, o.useMemo)((() => {
                        if (m && h && b && o.isValidElement(t)) {
                            const e = t.props ? .count;
                            return e ? o.createElement("span", {
                                className: d.endUpperSlot
                            }, (0, l.getTabCounter)({
                                count: e,
                                size: g
                            })) : null
                        }
                        return o.createElement(o.Fragment, null, t && o.createElement("span", {
                            className: d.endSlotWrap
                        }, t), p && o.createElement("span", {
                            className: d.endUpperSlot
                        }, p))
                    }), [m, h, b, t, p, g]);
                return o.createElement("span", {
                    "aria-hidden": u,
                    className: s()(r, "apply-overflow-tooltip", "apply-overflow-tooltip--allow-text", "apply-overflow-tooltip--check-children"),
                    "data-overflow-tooltip-text": (0, c.getTextForTooltip)(n)
                }, v, _, x)
            }
        },
        908148: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabsImpl: () => m
            });
            var o = n(50959),
                r = n(497754),
                s = n(444372),
                i = n(608636),
                a = n(596157),
                l = n(798923),
                c = n(818594),
                d = n(364917),
                u = n(557505),
                h = n(969680),
                p = n(153666);

            function m(e) {
                const {
                    disabled: t,
                    moreButtonContent: m = () => s.t(null, void 0, n(437117)),
                    size: f = "small",
                    theme: g = u.defaultTheme,
                    className: b,
                    style: v,
                    "data-name": _,
                    "aria-controls": x,
                    isRadioGroup: y
                } = e, w = parseInt(p[`css-value-square-tabs-${f}-gap`]), {
                    enableActiveStateStyles: C,
                    moreButtonRef: S,
                    setItemRef: E,
                    getBindings: k,
                    handleMoreButtonClick: M,
                    handleCollapsedItemClick: T,
                    scrollWrapBinding: O,
                    overflowBehaviour: R,
                    tablistBinding: L,
                    visibleTabs: A,
                    hiddenTabs: F,
                    handleActivate: N,
                    isMobileTouch: D,
                    getItemId: P,
                    isDisclosureOpened: W,
                    isHighlighted: I,
                    closeDisclosure: z
                } = (0, a.useTabsMainHandlers)(i.TabNames.SquareButtonTabs, e, {
                    isRtl: h.isRtl,
                    scrollIntoViewOptions: {
                        additionalScroll: w
                    },
                    isRadioGroup: y
                });
                return o.createElement(d.SquareTabsSizeContext.Provider, {
                    value: f
                }, o.createElement("div", { ...O,
                    className: r(g.scrollWrap, "scroll" === R && g.overflowScroll, "wrap" === R && g.overflowWrap, b),
                    style: { ...v,
                        "--ui-lib-square-tabs-gap": `${w}px`
                    },
                    "data-name": _
                }, o.createElement("div", { ...L,
                    className: r(g.squareTabs, g[f])
                }, A.map((e => o.createElement(l.SquareTab, { ...k(e) ? ? {},
                    key : e.id,
                    item : e,
                    onClick: () => N(e),
                    theme: g,
                    enableActiveStateStyles: C,
                    hideFocusOutline: D,
                    ref: E(P(e)),
                    ...e.dataId && {
                        "data-id": e.dataId
                    },
                    "aria-controls": x
                }))), F.map((e => o.createElement(l.SquareTab, { ...k(e) ? ? {},
                    key : e.id,
                    item : e,
                    theme: g,
                    enableActiveStateStyles: C,
                    fake: !0,
                    "aria-controls": x
                }))), o.createElement(c.CollapsedSquareTabsDisclosure, {
                    disabled: t,
                    isOpened: W,
                    items: F,
                    buttonContent: m({
                        hiddenTabs: F
                    }),
                    buttonRef: S,
                    buttonTheme: g,
                    isHighlighted: I,
                    onButtonClick: M,
                    onItemClick: T,
                    onClose: z,
                    hideFocusOutline: D,
                    fake: 0 === F.length
                }))))
            }
        },
        365847: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareTabs: () => s
            });
            var o = n(50959),
                r = n(908148);

            function s(e) {
                const {
                    "data-name": t = "square-tabs-buttons",
                    ...n
                } = e;
                return o.createElement(r.SquareTabsImpl, { ...n,
                    "data-name": t
                })
            }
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
        588215: e => {
            e.exports = {
                squareTabs: "squareTabs-dL8epJRR",
                squareTabButton: "squareTabButton-dL8epJRR"
            }
        },
        318521: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                renderWidgetTabs: () => d
            });
            var o = n(50959),
                r = n(632227),
                s = n(995683),
                i = n(909659),
                a = n(557505),
                l = n(588215);

            function c(e) {
                const t = e.items[0],
                    [n, r] = o.useState(t),
                    c = (0, s.mergeThemes)((0, s.mergeThemes)(a.defaultTheme, e.theme ? ? {}), l),
                    d = (0, o.useCallback)((e => n === e), [n]),
                    u = (0, o.useCallback)((t => {
                        r(t), e.onActivate(t)
                    }), [r, e.onActivate]);
                return o.createElement(i.SquareTabs, { ...e,
                    theme: c,
                    isActive: d,
                    onActivate: u
                })
            }
            async function d(e, t, n, s, i) {
                const a = i && await i();
                r.render(o.createElement(c, {
                    id: e,
                    items: t,
                    onActivate: e => n(e.id),
                    theme: a,
                    size: "xsmall"
                }), s)
            }
        },
        982528: (e, t, n) => {
            "use strict";

            function o(e) {
                e.preventDefault()
            }
            n.d(t, {
                preventDefault: () => o,
                preventDefaultForContextMenu: () => s
            });
            const r = ["input:not([type])", 'input[type="text"]', 'input[type="email"]', 'input[type="password"]', 'input[type="search"]', 'input[type="number"]', 'input[type="url"]', "textarea", "a[href]", '*[contenteditable="true"]', "[data-allow-context-menu]"];

            function s(e) {
                const t = e.target;
                t && !t.closest(r.join(", ")) && e.preventDefault()
            }
        },
        925931: (e, t, n) => {
            "use strict";
            n.d(t, {
                nanoid: () => o
            });
            let o = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce(((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_"), "")
        },
        586240: e => {
            "use strict";
            e.exports = JSON.parse('{"dur":"350ms","dur-fast":"60ms","ease-in-like":"cubic-bezier(0.33, 0, 0.11, 1)","ease-out-like":"cubic-bezier(0.89, 0, 0.67, 1)","size-feed-item-width":"480px","size-feed-hident":"20px","size-feed-vident":"20px","size-base-indent":"4px","size-layout-small-horzpadding":"12px","size-layout-horzpadding":"20px","size-drawings-toolbar-item-height":"38px","size-header-linkindent":"15px","size-header-height":"64px","size-nav-header-height":"58px","size-sticky-symbol-header-height":"64px","size-dialog-fixed-header-height":"72px","size-site-widget-padding":"20px","size-site-widget-padding-tablet":"12px","size-collapse-tabs-height":"56px","size-no-scroll-choicer-height":"56px","size-main-chart-area-indent":"4px","size-main-chart-area-radius":"0","radius-embed-widget-wrapper":"3px","typography-platform-regular-16px-line-height":"24px","typography-platform-regular-18px-line-height":"28px","media-notebook":"all and (max-width: 1530px)","media-tablet":"all and (max-width: 1019px)","media-phone":"all and (max-width: 767px)","media-phone-vertical":"all and (max-width: 479px)","media-extreme-thin":"all and (max-width: 329px)","media-show-drawer":"all and (max-width: 567px)","media-mf-legacy-phone-vertical":"all and (min-width: 330px)","media-mf-legacy-phone":"all and (min-width: 480px)","media-mf-legacy-notebook":"all and (min-width: 1020px)","media-mf-legacy-desktop-medium":"all and (min-width: 1480px)","media-mf-legacy-desktop":"all and (min-width: 1531px)","media-mf-phone-vertical":"all and (min-width: 320px)","media-mf-phone-landscape":"all and (min-width: 568px)","media-mf-tablet-vertical":"all and (min-width: 768px)","media-mf-tablet-landscape":"all and (min-width: 1024px)","media-mf-laptop":"all and (min-width: 1280px)","media-mf-desktop-medium":"all and (min-width: 1440px)","media-mf-desktop-large":"all and (min-width: 1920px)","media-mf-desktop-extra-large":"all and (min-width: 2560px)","container-phone":"(max-width: 767px)","container-phone-vertical":"(max-width: 479px)","container-mf-phone-vertical":"(min-width: 320px)","container-mf-phone-landscape":"(min-width: 568px)","container-mf-tablet-vertical":"(min-width: 768px)","container-mf-tablet-landscape":"(min-width: 1024px)","container-mf-laptop":"(min-width: 1280px)","container-mf-desktop-medium":"(min-width: 1440px)","container-mf-desktop-large":"(min-width: 1920px)","container-mf-desktop-extra-large":"(min-width: 2560px)","media-laptop":"all and (min-width: 1280px) and (max-width: 1439px)","media-laptop-and-desktop-medium":"all and (min-width: 1280px) and (max-width: 1919px)","media-landscape":"all and (min-device-width: 375px) and (max-device-height: 812px) and (orientation: landscape)","media-phone-landscape":"all and (max-height: 440px) and (orientation: landscape)","media-widgetbar-breakpoint":"all and (max-width: 1064px)","z-index-content-page":1,"z-index-chart-legend":6,"z-index-chart-right-corner-controls":7,"z-index-loading-screen":8,"z-index-dropdown":99,"z-index-toolbar-popup-menu":100,"z-index-tooltip":1000,"z-index-user-link-popup":900,"z-index-sticky-search-bar":101,"z-index-resizable-drawer":800,"disabled-state-opacity":0.5}')
        }
    }
]);