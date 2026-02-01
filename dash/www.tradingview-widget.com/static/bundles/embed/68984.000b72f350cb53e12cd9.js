(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [68984], {
        646021: t => {
            t.exports = {
                "common-tooltip": "common-tooltip-EJBD96zX",
                "common-tooltip--hidden": "common-tooltip--hidden-EJBD96zX",
                "common-tooltip--horizontal": "common-tooltip--horizontal-EJBD96zX",
                "common-tooltip--farther": "common-tooltip--farther-EJBD96zX",
                "common-tooltip--vertical": "common-tooltip--vertical-EJBD96zX",
                "common-tooltip-farther": "common-tooltip-farther-EJBD96zX",
                "common-tooltip--direction_normal": "common-tooltip--direction_normal-EJBD96zX",
                "common-tooltip__body": "common-tooltip__body-EJBD96zX",
                "common-tooltip__button-container": "common-tooltip__button-container-EJBD96zX",
                "common-tooltip__body--no-buttons": "common-tooltip__body--no-buttons-EJBD96zX",
                "common-tooltip__button": "common-tooltip__button-EJBD96zX",
                "common-tooltip--direction_reversed": "common-tooltip--direction_reversed-EJBD96zX",
                "common-tooltip__ear-holder": "common-tooltip__ear-holder-EJBD96zX",
                "common-tooltip__ear-holder--below": "common-tooltip__ear-holder--below-EJBD96zX",
                "common-tooltip__ear-holder--above": "common-tooltip__ear-holder--above-EJBD96zX",
                "common-tooltip__ear-holder--before": "common-tooltip__ear-holder--before-EJBD96zX",
                "common-tooltip__ear-holder--after": "common-tooltip__ear-holder--after-EJBD96zX",
                "common-tooltip__body--with-hotkey": "common-tooltip__body--with-hotkey-EJBD96zX",
                "common-tooltip__body--width_wide": "common-tooltip__body--width_wide-EJBD96zX",
                "common-tooltip__body--width_narrow": "common-tooltip__body--width_narrow-EJBD96zX",
                "common-tooltip__body--no-padding": "common-tooltip__body--no-padding-EJBD96zX",
                "common-tooltip__hotkey-block": "common-tooltip__hotkey-block-EJBD96zX",
                "common-tooltip__hotkey-block--divider": "common-tooltip__hotkey-block--divider-EJBD96zX",
                "common-tooltip__hotkey-text": "common-tooltip__hotkey-text-EJBD96zX",
                "common-tooltip__hotkey-button": "common-tooltip__hotkey-button-EJBD96zX",
                "common-tooltip__plus-sign": "common-tooltip__plus-sign-EJBD96zX"
            }
        },
        764250: (t, o, e) => {
            "use strict";
            e.d(o, {
                ActionGroup: () => i
            });
            class n {
                constructor(t, o) {
                    this._group = t;
                    const {
                        hotkey: e,
                        handler: n,
                        desc: i,
                        isDisabled: s,
                        element: r = null,
                        isRepeatAccepted: l = !1
                    } = o;
                    this.hotkey = e, this.handler = n, this.desc = i, this.element = r, this.isRepeatAccepted = l, this.isDisabled = s ? "function" == typeof s ? s : () => !0 : () => !1
                }
                destroy() {
                    this._group && (this._group.remove(this), this._group = null)
                }
            }
            class i {
                constructor(t, o) {
                    this._actions = new Map, this._manager = t, this.order = o ? .order ? ? 0, this.modal = !(!o || !o.modal), o && (this.desc = o.desc), o && o.isDisabled ? "function" == typeof o.isDisabled ? this.isDisabled = o.isDisabled : this.isDisabled = () => !0 : this.isDisabled = () => !1, this._manager.registerGroup(this)
                }
                add(t) {
                    let o = this._actions.get(t.hotkey);
                    o || (o = [], this._actions.set(t.hotkey, o));
                    const e = new n(this, t);
                    return o.push(e), e
                }
                remove(t) {
                    const o = this._actions.get(t.hotkey);
                    if (!o) return;
                    const e = o.findIndex((o => o === t));
                    e >= 0 && (1 === o.length ? this._actions.delete(t.hotkey) : o.splice(e, 1))
                }
                handleHotkey(t, o) {
                    const e = this._actions.get(t);
                    if (!e) return !1;
                    for (const n of e)
                        if ((!n.element || o.target && n.element.contains(o.target)) && !n.isDisabled(o)) return o.repeat && !n.isRepeatAccepted || (n.handler(o), this._callMatchedHotkeyHandler(t)), o.preventDefault(), !0;
                    return !1
                }
                promote() {
                    this._manager.promoteGroup(this)
                }
                destroy() {
                    for (const [, t] of this._actions)
                        for (const o of t) o.destroy();
                    this._actions.clear(), this._manager.unregisterGroup(this)
                }
                static setMatchedHotkeyHandler(t) {
                    i._matchedHotkeyHandler = t
                }
                _callMatchedHotkeyHandler(t) {
                    i._matchedHotkeyHandler && i._matchedHotkeyHandler(t)
                }
            }
        },
        163586: (t, o, e) => {
            "use strict";
            e.d(o, {
                ActionManager: () => c
            });
            var n = e(158942),
                i = e(591800),
                s = e(607423);
            class r {
                constructor(t, o) {
                    this.modifiers = t, this.code = o
                }
                altOrOptionCode() {
                    return "AltLeft" === this.code || "AltRight" === this.code
                }
                controlOrMetaCode() {
                    return i.isMacKeyboard ? "MetaLeft" === this.code || "MetaRight" === this.code || "OSLeft" === this.code || "OSRight" === this.code : "ControlLeft" === this.code || "ControlRight" === this.code
                }
            }
            class l extends n.WatchedValue {
                setValue(t, o) {
                    const e = this.value();
                    (o || void 0 === e || e.code !== t.code || e.modifiers !== t.modifiers) && super.setValue(t)
                }
            }
            class c {
                constructor() {
                    this._groups = [], this._pressedKeys = new n.WatchedValue(0), this._keyboardPressedKeysState = new l(new r(0)), this._keyDownListener = t => {
                        if (t.defaultPrevented) return;
                        const o = (0, i.hashFromEvent)(t);
                        if (this._pressedKeys.setValue(o), this._keyboardPressedKeysState.setValue(new r((0, i.modifiersFromEvent)(t), t.code)), !(0, s.isNativeUIInteraction)(o, t.target))
                            for (let e = this._groups.length; e-- > 0;) {
                                const n = this._groups[e];
                                if (!n.isDisabled()) {
                                    if (n.handleHotkey(o, t)) return;
                                    if (n.modal) return
                                }
                            }
                    }, this._keyUpListener = t => {
                        const o = (0, i.hashFromEvent)(t);
                        this._pressedKeys.setValue(o), this._keyboardPressedKeysState.setValue(new r((0, i.modifiersFromEvent)(t), ""))
                    }, this._blurEvent = () => {
                        this._pressedKeys.setValue(0), this._keyboardPressedKeysState.setValue(new r(0, ""))
                    }, this._mouseEvent = t => {
                        const o = (0, i.modifiersFromEvent)(t),
                            e = 255 & (this._pressedKeys.value() ? ? 0);
                        this._pressedKeys.setValue(o | e)
                    }
                }
                listen(t) {
                    t.addEventListener("keydown", this._keyDownListener), t.addEventListener("keyup", this._keyUpListener), t.addEventListener("blur", this._blurEvent), t.addEventListener("mousemove", this._mouseEvent)
                }
                unlisten(t) {
                    t.removeEventListener("keydown", this._keyDownListener), t.removeEventListener("keyup", this._keyUpListener), t.removeEventListener("blur", this._blurEvent), t.removeEventListener("mousemove", this._mouseEvent)
                }
                registerGroup(t) {
                    this._groups.push(t), this.sortGroups()
                }
                unregisterGroup(t) {
                    for (let o = this._groups.length; o--;) this._groups[o] === t && this._groups.splice(o, 1)
                }
                promoteGroup(t) {
                    const o = this._getModalOrderEpoch(),
                        e = a(t, o);
                    let n = this._groups.findIndex((t => a(t, o) === e)),
                        i = 0;
                    for (; n < this._groups.length && a(this._groups[n], o) === e;) {
                        const s = this._groups[n];
                        s === t ? i = 1 : a(s, o) === e && (this._groups[n - i] = s), n++
                    }
                    this._groups[n - i] = t
                }
                pressedKeys() {
                    return this._pressedKeys.readonly()
                }
                keyboardPressedKeysState() {
                    return this._keyboardPressedKeysState.readonly()
                }
                sortGroups() {
                    const t = this._getModalOrderEpoch();
                    this._groups.sort(((o, e) => a(e, t) - a(o, t)))
                }
                _getMinOrder() {
                    return this._groups.reduce(((t, o) => Math.min(t, o.order)), 0)
                }
                _getModalOrderEpoch() {
                    return -2 * (Math.abs(this._getMinOrder()) - 1)
                }
            }

            function a(t, o) {
                return t.order + (t.modal ? o : 0)
            }
        },
        499994: (t, o, e) => {
            "use strict";
            e.d(o, {
                getTooltipData: () => i,
                setTooltipData: () => s
            });
            const n = new WeakMap;

            function i(t, o) {
                const e = n.get(t);
                return e instanceof Function ? e(o) : e && e[o]
            }

            function s(t, o, e) {
                if (e instanceof Function) return void n.set(t, e);
                const i = n.get(t),
                    s = void 0 === i || i instanceof Function ? {} : i;
                s[o] = e, n.set(t, s)
            }
        },
        471802: (t, o, e) => {
            "use strict";
            e.d(o, {
                getDataFromTarget: () => _,
                getTooltip: () => y,
                hideTooltip: () => b,
                setStyle: () => f,
                showTooltip: () => g,
                updateTooltipTextFromTarget: () => u
            });
            var n = e(650151),
                i = e(760863),
                s = e(969680),
                r = (e(142492), e(982528)),
                l = e(982367),
                c = e(638456);
            const a = {
                    default: "",
                    white: "theme-white",
                    chart: "theme-chart",
                    "round-shadow": "theme-round-shadow"
                },
                d = Object.keys(a);
            var m = e(499994),
                h = e(604286),
                p = e(646021);

            function u(t) {
                const o = t.hasAttribute("data-tooltip") ? t.getAttribute("data-tooltip") : t.getAttribute("title");
                return o && ((0, m.setTooltipData)(t, "text", o), t.removeAttribute("title")), (0, m.getTooltipData)(t, "text") || ""
            }

            function _(t) {
                const o = u(t),
                    e = t.getBoundingClientRect(),
                    n = {
                        h: e.height,
                        w: e.width,
                        x: e.left,
                        y: e.top
                    },
                    i = t.getAttribute("data-color-theme") || "",
                    s = t.classList.contains("common-tooltip-html"),
                    r = parseInt(t.getAttribute("data-tooltip-delay") || ""),
                    l = parseInt(t.getAttribute("data-tooltip-debounce") || "");
                let c = {
                    type: "none"
                };
                return o && (c = {
                    type: s ? "html" : "text",
                    data: o
                }), {
                    above: t.classList.contains("common-tooltip-above"),
                    below: t.classList.contains("common-tooltip-below"),
                    otl: t.classList.contains("common-tooltip-otl"),
                    otr: t.classList.contains("common-tooltip-otr"),
                    vertical: t.classList.contains("common-tooltip-vertical"),
                    hotkey: t.getAttribute("data-tooltip-hotkey"),
                    narrow: t.classList.contains("common-tooltip-narrow"),
                    wide: t.classList.contains("common-tooltip-wide"),
                    colorTheme: i,
                    tooltipDelay: r,
                    tooltipDebounce: l,
                    rect: n,
                    content: c,
                    target: t
                }
            }

            function y(t) {
                const o = (0, n.ensureNotNull)(L).cloneNode(!0),
                    e = M(o),
                    {
                        content: i
                    } = t;
                switch (i.type) {
                    case "element":
                        e.innerHTML = "", e.appendChild(i.data);
                        break;
                    case "html":
                        e.innerHTML = i.data;
                        break;
                    case "text":
                        if (t.hotkey) {
                            const t = (0, n.ensureNotNull)(B).cloneNode(!0);
                            t.innerText = i.data, e.appendChild(t)
                        } else e.innerText = i.data
                }
                if (t.hotkey) {
                    const o = "none" !== i.type,
                        s = (0, n.ensureNotNull)(D).cloneNode(!0),
                        r = (0, h.hotKeyDeserialize)(t.hotkey),
                        l = r.keys.map((t => `<span class="${p["common-tooltip__hotkey-button"]}">${t}</span>`));
                    s.innerHTML = function(t, o) {
                        const e = /{\d}|{hotkey_\d}/gi;
                        return t.replace(e, (t => {
                            const e = Number(t.match(/\d/));
                            return o[e]
                        }))
                    }(r.text, l).replace(/\s\+\s/g, `<span class="${p["common-tooltip__plus-sign"]}">+</span>`), e.classList.add(p["common-tooltip__body--with-hotkey"]), o && s.classList.add(p["common-tooltip__hotkey-block--divider"]), e.appendChild(s)
                }
                return o.addEventListener("contextmenu", r.preventDefault), o
            }

            function f(t, o) {
                const e = o.rect;
                if (!e) return;
                ! function(t, o) {
                    const e = d.includes(o) ? a[o] : "";
                    t.classList.remove(...d.map((t => a[t])).filter((t => !!t))), e && !t.classList.contains(e) && t.classList.add(e)
                }(t, o.colorTheme || "default"), o.addClass && t.classList.add(o.addClass);
                const n = M(t),
                    i = t.querySelector(`.${p["common-tooltip__button-container"]}`);
                n.classList.toggle(p["common-tooltip__body--width_wide"], Boolean(o.wide)), n.classList.toggle(p["common-tooltip__body--no-padding"], Boolean(o.noPadding)), n.classList.toggle(p["common-tooltip__body--width_narrow"], Boolean(o.narrow)), n.classList.toggle(p["common-tooltip__body--no-buttons"], !0), n.style.left = v(0), n.style.width = v(n.clientWidth + (Boolean(o.noPadding) ? 0 : 2));
                const r = document.body.clientWidth,
                    m = c.CheckMobile.iOS() || c.CheckMobile.Android() || (0, c.supportTouch)() && (0, c.isMac)() ? window.innerHeight : document.body.clientHeight,
                    h = o.vertical,
                    u = o.extendMargin || h && e.w < 20 || !h && e.h < 20;
                t.classList.toggle(p["common-tooltip--farther"], u), t.classList.toggle(p["common-tooltip--vertical"], h), t.classList.toggle(p["common-tooltip--horizontal"], !h);
                const _ = function(t) {
                        return t.querySelector(`.${p["common-tooltip__ear-holder"]}`)
                    }(t),
                    y = t.offsetHeight;
                if (h) {
                    const c = 10,
                        a = m - 10,
                        d = 12,
                        h = c + d,
                        u = a - d,
                        f = (0, l.clamp)(e.y + e.h / 2, h, u) - y / 2,
                        g = f + y;
                    t.style.left = v(e.x + e.w), t.style.top = v(f), f < c ? n.style.top = i.style.top = v(c - f) : g > a && (n.style.top = i.style.top = v(a - g));
                    const {
                        right: b
                    } = (t.querySelector(":last-child") || n).getBoundingClientRect(), k = b + 10 > r;
                    t.classList.toggle(p["common-tooltip--direction_reversed"], k), t.classList.toggle(p["common-tooltip--direction_normal"], !k);
                    let w = k ? "after" : "before";
                    (0, s.isRtl)() ? (w = o.otr ? "after" : w, w = o.otl ? "before" : w) : (w = o.otr ? "before" : w, w = o.otl ? "after" : w), _.classList.toggle(p["common-tooltip__ear-holder--before"], "before" === w), _.classList.toggle(p["common-tooltip__ear-holder--after"], "after" === w), "after" === w && (t.style.left = "auto", t.style.right = v(r - e.x))
                } else {
                    const s = e.x - (n.offsetWidth - e.w) / 2,
                        l = r - t.offsetWidth - 20 <= 0 ? (r - t.offsetWidth) / 2 : 10,
                        c = r - l - t.offsetWidth,
                        a = Math.max(l, Math.min(s, c));
                    t.style.left = v(a);
                    const d = c < s;
                    t.classList.toggle(p["common-tooltip--direction_reversed"], d), t.classList.toggle(p["common-tooltip--direction_normal"], !d);
                    const h = function(t, o, e, n) {
                        if (t.above) return z(o, n) ? "above" : "below";
                        if (t.below) return function(t, o, e) {
                            return e.y + e.h + o + 10 < t
                        }(o, e, n) ? "below" : "above";
                        return z(e, n) ? "above" : "below"
                    }(o, m, y, e);
                    "above" === h ? t.style.bottom = v(m - e.y) : t.style.top = v(e.y + e.h), _.classList.add("above" === h ? p["common-tooltip__ear-holder--above"] : p["common-tooltip__ear-holder--below"]);
                    const {
                        left: u
                    } = n.getBoundingClientRect();
                    let f = Math.trunc(e.x + e.w / 2 - (u + n.clientWidth / 2));
                    t.style.left = v(a + f), t.style.width = v(n.clientWidth + i.clientWidth), f = d ? Math.max(0, f) : Math.min(0, f), i.style.left = v(-f), n.style.left = v(-f)
                }
            }

            function g(t) {
                t.classList.toggle(p["common-tooltip--hidden"], !1)
            }

            function b(t) {
                t.classList.toggle(p["common-tooltip--hidden"], !0)
            }

            function v(t) {
                return `${Math.floor(t)}px`
            }
            const k = `\n\t<div id="common-tooltip-wrapper" class="${p["common-tooltip"]}">\n\t\t<div class="${p["common-tooltip__ear-holder"]}" >\n\t\t\t<div class="${p["common-tooltip__body"]} js-tooltip-body"></div>\n\t\t</div>\n\t\t<div class="${p["common-tooltip__button-container"]}"></div>\n\t</div>\n`,
                w = `\n\t<div class="${p["common-tooltip__hotkey-block"]}"></div>\n`,
                E = `\n\t<div class="${p["common-tooltip__hotkey-text"]}"></div>\n`,
                L = (0, i.parseHtmlElement)(k),
                D = (0, i.parseHtmlElement)(w),
                B = (0, i.parseHtmlElement)(E);

            function M(t) {
                return t.querySelector(`.${p["common-tooltip__body"]}`)
            }

            function z(t, o) {
                return 10 + t < o.y
            }
        },
        630112: (t, o, e) => {
            "use strict";
            e.d(o, {
                empty: () => r,
                setTooltip: () => l
            });
            const n = "tooltip-root-element";
            let i;

            function s() {
                const t = document.getElementById(n);
                t ? i = t : (i = document.createElement("div"), i.id = n, document.body.appendChild(i))
            }

            function r() {
                i && (i.innerHTML = "")
            }

            function l(t) {
                r(), i || s(), i.appendChild(t)
            }
            "interactive" === document.readyState ? s() : document.addEventListener("DOMContentLoaded", s)
        },
        112539: (t, o, e) => {
            "use strict";
            e.d(o, {
                clearSchedule: () => r,
                scheduleHide: () => c,
                scheduleRemove: () => l,
                scheduleRender: () => a
            });
            let n = 0,
                i = 0,
                s = 0;

            function r() {
                clearTimeout(n), clearTimeout(i), clearTimeout(s)
            }

            function l(t, o) {
                s = setTimeout(t, o)
            }

            function c(t, o) {
                i = setTimeout(t, o)
            }

            function a(t, o) {
                n = setTimeout(t, o)
            }
        },
        982528: (t, o, e) => {
            "use strict";

            function n(t) {
                t.preventDefault()
            }
            e.d(o, {
                preventDefault: () => n,
                preventDefaultForContextMenu: () => s
            });
            const i = ["input:not([type])", 'input[type="text"]', 'input[type="email"]', 'input[type="password"]', 'input[type="search"]', 'input[type="number"]', 'input[type="url"]', "textarea", "a[href]", '*[contenteditable="true"]', "[data-allow-context-menu]"];

            function s(t) {
                const o = t.target;
                o && !o.closest(i.join(", ")) && t.preventDefault()
            }
        }
    }
]);