(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [8385, 47661], {
        847282: e => {
            e.exports = {
                small: "small-CtnpmPzP",
                medium: "medium-CtnpmPzP",
                large: "large-CtnpmPzP",
                switchView: "switchView-CtnpmPzP",
                checked: "checked-CtnpmPzP",
                disabled: "disabled-CtnpmPzP",
                track: "track-CtnpmPzP",
                thumb: "thumb-CtnpmPzP"
            }
        },
        670330: e => {
            e.exports = {
                switcher: "switcher-fwE97QDf",
                input: "input-fwE97QDf",
                thumbWrapper: "thumbWrapper-fwE97QDf",
                disabled: "disabled-fwE97QDf",
                checked: "checked-fwE97QDf"
            }
        },
        916499: e => {
            e.exports = {
                favorite: "favorite-_FRQhM5Y",
                hovered: "hovered-_FRQhM5Y",
                disabled: "disabled-_FRQhM5Y",
                focused: "focused-_FRQhM5Y",
                active: "active-_FRQhM5Y",
                checked: "checked-_FRQhM5Y"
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
        540359: e => {
            e.exports = {
                separator: "separator-QjUlCDId",
                small: "small-QjUlCDId",
                normal: "normal-QjUlCDId",
                large: "large-QjUlCDId"
            }
        },
        192657: e => {
            e.exports = {
                button: "button-iLKiGOdQ",
                hovered: "hovered-iLKiGOdQ",
                disabled: "disabled-iLKiGOdQ",
                focused: "focused-iLKiGOdQ",
                active: "active-iLKiGOdQ",
                hidden: "hidden-iLKiGOdQ"
            }
        },
        686186: e => {
            e.exports = {
                icon: "icon-WB2y0EnP",
                dropped: "dropped-WB2y0EnP"
            }
        },
        743970: e => {
            e.exports = {
                container: "container-zLVm6B4t",
                content: "content-zLVm6B4t",
                arrowHolder: "arrowHolder-zLVm6B4t",
                "arrowHolder--below": "arrowHolder--below-zLVm6B4t",
                "arrowHolder--above": "arrowHolder--above-zLVm6B4t",
                "arrowHolder--before": "arrowHolder--before-zLVm6B4t",
                "arrowHolder--after": "arrowHolder--after-zLVm6B4t",
                "arrowHolder--above-fix": "arrowHolder--above-fix-zLVm6B4t",
                "arrowHolder--before-rtl-fix": "arrowHolder--before-rtl-fix-zLVm6B4t",
                "arrowHolder--after-ltr-fix": "arrowHolder--after-ltr-fix-zLVm6B4t",
                label: "label-zLVm6B4t",
                closeButton: "closeButton-zLVm6B4t"
            }
        },
        173777: (e, t, n) => {
            "use strict";
            n.d(t, {
                SEPARATOR_PREFIX: () => o,
                isSeparatorItem: () => r
            });
            const o = "###";

            function r(e) {
                return e.startsWith(o)
            }
        },
        87745: (e, t, n) => {
            "use strict";

            function o(e, t) {
                return t || null == e || ("string" == typeof e || Array.isArray(e)) && 0 === e.length
            }
            n.d(t, {
                isIconOnly: () => o
            })
        },
        729926: (e, t, n) => {
            "use strict";
            n.d(t, {
                ButtonGroupContext: () => o
            });
            const o = n(50959).createContext({
                isInButtonGroup: !1,
                isGroupPrimary: !1
            })
        },
        235432: (e, t, n) => {
            "use strict";
            n.d(t, {
                ButtonGroupContext: () => o.ButtonGroupContext
            });
            var o = n(729926)
        },
        634139: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightAnchorButton: () => r.LightAnchorButton,
                LightButton: () => o.LightButton
            });
            n(275148);
            var o = n(25e3),
                r = n(417504)
        },
        275148: (e, t, n) => {
            "use strict";
            n.d(t, {
                useLightButtonClasses: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(169986),
                a = n(87745),
                l = n(301792),
                c = n(235432);
            const u = (e, t, n) => {
                const r = (0, o.useContext)(i.CustomBehaviourContext),
                    {
                        className: u,
                        isSelected: d,
                        children: h,
                        showCaret: p,
                        forceDirection: m,
                        iconOnly: f,
                        color: v = "gray",
                        variant: b = "primary",
                        size: g = "medium",
                        enableActiveStateStyles: w = r.enableActiveStateStyles,
                        typography: _,
                        isLink: y = !1,
                        textWrap: C,
                        isPills: x,
                        isActive: E,
                        startSlot: S,
                        endSlot: k
                    } = t,
                    M = e[`typography-${((e,t,n)=>{if(n){const e=n.replace(/^\D+/g,"");return t?`semibold${e}`:n}switch(e){case"xsmall":return t?"semibold14px":"regular14px";case"small":case"medium":return t?"semibold16px":"regular16px";default:return""}})(g,d||x,_||void 0)}`],
                    R = (0, o.useContext)(l.ControlGroupContext),
                    {
                        isInButtonGroup: T,
                        isGroupPrimary: O
                    } = (0, o.useContext)(c.ButtonGroupContext);
                return s()(u, e.lightButton, y && e.link, E && e.active, d && e.selected, (0, a.isIconOnly)(h, f) && e.noContent, !!S && e.withStartSlot, (p || !!k) && e.withEndSlot, n && e.withGrouped, m && e[m], e[O ? "primary" : b], e[O ? "gray" : v], e[g], M, !w && e.disableActiveStateStyles, R.isGrouped && e.grouped, C && e.wrap, T && e.disableActiveOnTouch, x && e.pills)
            }
        },
        25e3: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightButton: () => d
            });
            var o = n(50959),
                r = n(301792),
                s = n(275148),
                i = n(203323),
                a = n(778457),
                l = n.n(a),
                c = n(411985),
                u = n.n(c);

            function d(e) {
                const {
                    isGrouped: t
                } = o.useContext(r.ControlGroupContext), {
                    reference: n,
                    className: a,
                    isSelected: c,
                    children: d,
                    iconOnly: h,
                    ellipsis: p,
                    showCaret: m,
                    forceDirection: f,
                    endSlot: v,
                    startSlot: b,
                    color: g,
                    variant: w,
                    size: _,
                    enableActiveStateStyles: y,
                    typography: C,
                    textWrap: x = !1,
                    maxLines: E,
                    style: S = {},
                    isPills: k,
                    isActive: M,
                    tooltipText: R,
                    role: T,
                    ...O
                } = e, D = x ? E ? ? 2 : 1, P = D > 0 ? { ...S,
                    "--ui-lib-light-button-content-max-lines": D
                } : S;
                return o.createElement("button", { ...O,
                    className: (0, s.useLightButtonClasses)({ ...u(),
                        ...l()
                    }, {
                        className: a,
                        isSelected: c,
                        children: d,
                        iconOnly: h,
                        showCaret: m,
                        forceDirection: f,
                        endSlot: v,
                        startSlot: b,
                        color: g,
                        variant: w,
                        size: _,
                        enableActiveStateStyles: y,
                        typography: C,
                        textWrap: x,
                        isPills: k,
                        isActive: M
                    }, t),
                    ref: n,
                    style: P,
                    role: T
                }, o.createElement(i.LightButtonContent, {
                    showCaret: m,
                    isActiveCaret: m && (k || M || c),
                    iconOnly: h,
                    ellipsis: p,
                    textWrap: x,
                    tooltipText: R,
                    endSlot: v,
                    startSlot: b
                }, d))
            }
        },
        834995: (e, t, n) => {
            "use strict";

            function o(e) {
                const {
                    reference: t,
                    ...n
                } = e;
                return { ...n,
                    ref: t
                }
            }
            n.d(t, {
                renameRef: () => o
            })
        },
        14388: (e, t, n) => {
            "use strict";
            n.d(t, {
                CustomComponentDefaultLink: () => s
            });
            var o = n(50959),
                r = n(834995);

            function s(e) {
                return o.createElement("a", { ...(0, r.renameRef)(e)
                })
            }
            o.PureComponent
        },
        465201: (e, t, n) => {
            "use strict";
            n.d(t, {
                CustomBehaviourContext: () => o
            });
            const o = (0, n(50959).createContext)({
                enableActiveStateStyles: !0
            });
            o.displayName = "CustomBehaviourContext"
        },
        169986: (e, t, n) => {
            "use strict";
            n.d(t, {
                CustomBehaviourContext: () => o.CustomBehaviourContext,
                presetDefault: () => r.presetDefault,
                presetPlatform: () => r.presetPlatform
            });
            var o = n(465201),
                r = n(741083)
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
        662464: (e, t, n) => {
            "use strict";
            n.d(t, {
                hoverMouseEventFilter: () => s,
                useAccurateHover: () => i,
                useHover: () => r
            });
            var o = n(50959);

            function r() {
                const [e, t] = (0, o.useState)(!1);
                return [e, {
                    onMouseOver: function(e) {
                        s(e) && t(!0)
                    },
                    onMouseOut: function(e) {
                        s(e) && t(!1)
                    }
                }]
            }

            function s(e) {
                return !e.currentTarget.contains(e.relatedTarget)
            }

            function i(e) {
                const [t, n] = (0, o.useState)(!1);
                return (0, o.useEffect)((() => {
                    const t = t => {
                        if (null === e.current) return;
                        const o = e.current.contains(t.target);
                        n(o)
                    };
                    return document.addEventListener("mouseover", t), () => document.removeEventListener("mouseover", t)
                }), []), t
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
        132734: (e, t, n) => {
            "use strict";
            n.d(t, {
                Icon: () => r
            });
            var o = n(50959);
            const r = o.forwardRef(((e, t) => {
                const {
                    icon: n = "",
                    title: r,
                    ariaLabel: s,
                    ariaLabelledby: i,
                    ariaHidden: a,
                    ...l
                } = e, c = !!(r || s || i);
                return o.createElement("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": s,
                    "aria-labelledby": i,
                    "aria-hidden": a || !c,
                    title: r,
                    dangerouslySetInnerHTML: {
                        __html: n
                    }
                })
            }))
        },
        79205: (e, t, n) => {
            "use strict";
            n.d(t, {
                Icon: () => o.Icon
            });
            var o = n(132734)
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
        74446: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => c,
                PortalContext: () => u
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
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)),
                        this.props.shouldTrapFocus && !e.hasAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), r.createPortal(o.createElement(u.Provider, {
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
            const u = o.createContext(null)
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
        45554: (e, t, n) => {
            "use strict";
            n.d(t, {
                Switch: () => h,
                SwitchView: () => l
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(169986),
                a = n(847282);

            function l(e) {
                const {
                    size: t = "small",
                    checked: n,
                    disabled: r
                } = e;
                return o.createElement("span", {
                    className: s()(a.switchView, a[t], r && a.disabled, n && a.checked)
                }, o.createElement("span", {
                    className: a.track
                }), o.createElement("span", {
                    className: a.thumb
                }))
            }
            var c = n(591800),
                u = n(670330),
                d = n.n(u);

            function h(e) {
                const t = (0, o.useContext)(i.CustomBehaviourContext),
                    {
                        size: n,
                        intent: r = "default",
                        checked: a,
                        className: u,
                        enableActiveStateStyles: h = t.enableActiveStateStyles,
                        disabled: p,
                        onChange: m,
                        title: f,
                        id: v,
                        name: b,
                        value: g,
                        tabIndex: w,
                        role: _ = "switch",
                        ariaDisabled: y,
                        reference: C,
                        ariaLabelledBy: x,
                        ariaLabel: E,
                        ...S
                    } = e;
                return o.createElement("span", {
                    className: s()(u, d().switcher)
                }, o.createElement("input", { ...S,
                    type: "checkbox",
                    className: s()(d().input, h && d().activeStylesEnabled, a && d().checked, p && d().disabled),
                    role: _,
                    "aria-checked": a,
                    checked: a,
                    onKeyDown: e => {
                        13 === (0, c.hashFromEvent)(e) && e.currentTarget ? .click()
                    },
                    onChange: m,
                    disabled: p,
                    "aria-disabled": y,
                    tabIndex: w,
                    title: f,
                    id: v,
                    name: b,
                    value: g,
                    ref: C,
                    "aria-label": E,
                    "aria-labelledby": x
                }), o.createElement("span", {
                    className: s()(d().thumbWrapper, d()[r])
                }, o.createElement(l, {
                    checked: a,
                    size: n,
                    disabled: p
                })))
            }
        },
        8626: (e, t, n) => {
            "use strict";

            function o(e) {
                return s(e, i)
            }

            function r(e) {
                return s(e, a)
            }

            function s(e, t) {
                const n = Object.entries(e).filter(t),
                    o = {};
                for (const [e, t] of n) o[e] = t;
                return o
            }

            function i(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function a(e) {
                return 0 === e[0].indexOf("aria-")
            }
            n.d(t, {
                filterAriaProps: () => r,
                filterDataProps: () => o,
                filterProps: () => s,
                isAriaAttribute: () => a,
                isDataAttribute: () => i
            })
        },
        551080: (e, t, n) => {
            "use strict";

            function o(e) {
                return t => {
                    e.forEach((e => {
                        "function" == typeof e ? e(t) : null != e && (e.current = t)
                    }))
                }
            }

            function r(e) {
                return o([e])
            }
            n.d(t, {
                isomorphicRef: () => r,
                mergeRefs: () => o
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
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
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
        656130: (e, t, n) => {
            "use strict";
            n.d(t, {
                generateChartUrl: () => r
            });
            var o = n(314802);

            function r(e) {
                const t = e.chartId ? `/chart/${e.chartId}/` : "/chart/",
                    n = new URL(t, location.href);
                return e.symbol && n.searchParams.append("symbol", e.symbol), e.interval && n.searchParams.append("interval", e.interval), e.style && n.searchParams.append("style", e.style), (0, o.urlWithMobileAppParams)(n.href)
            }
        },
        675128: (e, t, n) => {
            "use strict";

            function o(e) {
                let t = null;
                return () => (null === t && (t = e()), t)
            }
            n.d(t, {
                lazyValue: () => o
            })
        },
        190119: (e, t, n) => {
            "use strict";
            n.d(t, {
                useActiveDescendant: () => s
            });
            var o = n(50959),
                r = n(267521);

            function s(e, t = []) {
                const [n, s] = (0, o.useState)(!1), i = (0, r.useFunctionalRefObject)(e);
                return (0, o.useLayoutEffect)((() => {
                    const e = i.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case "active-descendant-focus":
                                s(!0);
                                break;
                            case "active-descendant-blur":
                                s(!1)
                        }
                    };
                    return e.addEventListener("active-descendant-focus", t), e.addEventListener("active-descendant-blur", t), () => {
                        e.removeEventListener("active-descendant-focus", t), e.removeEventListener("active-descendant-blur", t)
                    }
                }), t), [i, n]
            }
        },
        263361: (e, t, n) => {
            "use strict";
            n.d(t, {
                useRovingTabindexElement: () => s
            });
            var o = n(50959),
                r = n(267521);

            function s(e, t = []) {
                const [n, s] = (0, o.useState)(!1), i = (0, r.useFunctionalRefObject)(e);
                return (0, o.useLayoutEffect)((() => {
                    const e = i.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case "roving-tabindex:main-element":
                                s(!0);
                                break;
                            case "roving-tabindex:secondary-element":
                                s(!1)
                        }
                    };
                    return e.addEventListener("roving-tabindex:main-element", t), e.addEventListener("roving-tabindex:secondary-element", t), () => {
                        e.removeEventListener("roving-tabindex:main-element", t), e.removeEventListener("roving-tabindex:secondary-element", t)
                    }
                }), t), [i, n ? 0 : -1]
            }
        },
        795394: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                resolveSymbolName: () => c,
                resolveSymbolNameForAll: () => u,
                resolveSymbolNameForAllDistinct: () => d,
                snapshoter: () => a
            });
            var o = n(862170),
                r = n(675128),
                s = n(837657);
            const i = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol"]),
                a = (0, r.lazyValue)((() => new o.QuoteSessionSnapshoter({
                    name: "basic-symbol-quotes",
                    fields: [...i]
                }))),
                l = new Set(["pro_name"]);
            async function c(e) {
                return (0, s.isSeparatorItem)(e) ? e : a().getSnapshot(e, l).then((e => "error" === e.status ? e.symbolname : e.values.pro_name))
            }

            function u(e) {
                return Promise.all(e.map(c))
            }

            function d(e) {
                return u(e).then((e => [...new Set(e)]))
            }
        },
        889267: (e, t, n) => {
            "use strict";
            n.d(t, {
                factorOutBraces: () => p,
                getTokenAtPos: () => h,
                isBinaryOperator: () => u,
                isSpread: () => d,
                parseToken: () => f,
                shortName: () => m,
                symbolTokenEscapeRe: () => i,
                tokenize: () => c
            });
            var o = n(173777),
                r = n(125226);
            const s = /(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF])(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&])*|'.+?'/,
                i = /[+\-/*]/,
                a = (e = (0, r.isFeatureEnabled)("allow_trailing_whitespace_in_number_token")) => ({
                    number: e ? /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))(?:\s*(?=\s*$))?|\.\d+(?:\s*(?=\s*$))?/ : /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                    incompleteNumber: /\./,
                    symbol: s,
                    incompleteSymbol: /'[^']*/,
                    separatorPrefix: o.SEPARATOR_PREFIX,
                    openBrace: "(",
                    closeBrace: ")",
                    plus: "+",
                    minus: "-",
                    multiply: "*",
                    divide: "/",
                    power: "^",
                    whitespace: /[\0-\x20\s]+/,
                    unparsed: null
                }),
                l = (e = a()) => new RegExp(Object.values(e).map((e => {
                    return null === e ? "" : `(${"string"==typeof e?(t=e,t.replace(/[\^$()[\]{}*+?|\\]/g,"\\$&")):e.source})`;
                    var t
                })).filter((e => "" !== e)).concat(".").join("|"), "g");

            function c(e, t = a()) {
                if (!e) return [];
                const n = [],
                    o = Object.keys(t);
                let r;
                const s = l(t);
                for (; r = s.exec(e);) {
                    let e = !1;
                    for (let t = o.length; t--;)
                        if (r[t + 1]) {
                            o[t] && n.push({
                                value: r[t + 1],
                                type: o[t],
                                precedence: 0,
                                offset: r.index
                            }), e = !0;
                            break
                        }
                    e || n.push({
                        value: r[0],
                        type: "unparsed",
                        precedence: 0,
                        offset: r.index
                    })
                }
                return n
            }

            function u(e) {
                return "plus" === e || "minus" === e || "multiply" === e || "divide" === e || "power" === e
            }

            function d(e) {
                return e.length > 1 && e.some((e => u(e.type)))
            }

            function h(e, t) {
                for (let n = 0; n < e.length; n++) {
                    const o = e[n],
                        r = "symbol" === o.type || "incompleteSymbol" === o.type || "number" === o.type;
                    if (o.offset <= t && t <= o.offset + o.value.length && r) return o
                }
                return null
            }

            function p(e) {
                e = function(e) {
                    const t = [];
                    for (const n of e) "whitespace" !== n.type && t.push(n);
                    return t
                }(e);
                const t = [],
                    n = [];
                let o;
                for (let r = 0; r < e.length; r++) {
                    const s = e[r];
                    switch (s.type) {
                        case "plus":
                        case "minus":
                        case "multiply":
                        case "divide":
                        case "power":
                            n.length && n[n.length - 1].minPrecedence > s.precedence && (n[n.length - 1].minPrecedence = s.precedence);
                            break;
                        case "openBrace":
                            o = {
                                minPrecedence: 1 / 0,
                                openBraceIndex: r
                            }, n.push(o);
                            break;
                        case "closeBrace":
                            {
                                if (o = n.pop(), !o) break;
                                const s = e[o.openBraceIndex - 1],
                                    i = e[r + 1],
                                    a = s && ("plus" === s.type || "multiply" === s.type);
                                (!u(i ? .type) || i ? .precedence <= o.minPrecedence) && (!u(s ? .type) || s ? .precedence < o ? .minPrecedence || s ? .precedence === o ? .minPrecedence && a) && (t.unshift(o.openBraceIndex), t.push(r), n.length && n[n.length - 1].minPrecedence > o.minPrecedence && (n[n.length - 1].minPrecedence = o.minPrecedence))
                            }
                    }
                }
                for (let n = t.length; n--;) e.splice(t[n], 1);
                return e
            }

            function m(e) {
                return p(c(e)).reduce(((e, t) => {
                    if ("symbol" !== t.type) return e + t.value;
                    const [, n] = f(t);
                    return n ? e + n : e
                }), "")
            }

            function f(e) {
                const t = /^'?(?:([A-Z0-9_]+):)?(.*?)'?$/i.exec(e.value);
                return null === t ? [void 0, void 0] : [t[1], t[2]]
            }
        },
        495217: (e, t, n) => {
            "use strict";
            n.d(t, {
                CircleLogo: () => o.CircleLogo,
                hiddenCircleLogoClass: () => o.hiddenCircleLogoClass
            });
            var o = n(884566)
        },
        589379: (e, t, n) => {
            "use strict";
            n.d(t, {
                RemoveTitleType: () => o,
                removeTitlesMap: () => s
            });
            var o, r = n(444372);
            ! function(e) {
                e.Add = "add", e.Remove = "remove"
            }(o || (o = {}));
            const s = {
                [o.Add]: r.t(null, void 0, n(869207)),
                [o.Remove]: r.t(null, void 0, n(685106))
            }
        },
        852668: (e, t, n) => {
            "use strict";
            n.d(t, {
                FavoriteButton: () => h
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(79205),
                a = n(589379),
                l = n(190119),
                c = n(239146),
                u = n(648010),
                d = n(916499);

            function h(e) {
                const {
                    className: t,
                    isFilled: n,
                    isActive: r,
                    onClick: h,
                    title: p,
                    ...m
                } = e, [f, v] = (0, l.useActiveDescendant)(null), b = p ? ? (n ? a.removeTitlesMap[a.RemoveTitleType.Remove] : a.removeTitlesMap[a.RemoveTitleType.Add]);
                return (0, o.useLayoutEffect)((() => {
                    const e = f.current;
                    e instanceof HTMLElement && b && e.dispatchEvent(new CustomEvent("common-tooltip-update"))
                }), [b, f]), o.createElement(i.Icon, { ...m,
                    className: s()(d.favorite, "apply-common-tooltip", n && d.checked, r && d.active, v && d.focused, t),
                    onClick: h,
                    icon: n ? c : u,
                    title: b,
                    ariaLabel: b,
                    ref: f
                })
            }
        },
        962624: (e, t, n) => {
            "use strict";
            n.d(t, {
                hoverMouseEventFilter: () => o.hoverMouseEventFilter,
                useAccurateHover: () => o.useAccurateHover,
                useHover: () => o.useHover
            });
            var o = n(662464)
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
                DEFAULT_MENU_THEME: () => v,
                Menu: () => b
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(650151),
                a = n(982367),
                l = n(982528),
                c = n(670797),
                u = n(224743),
                d = n(351290),
                h = n(799786),
                p = n(906481),
                m = n(377318),
                f = n(205808);
            const v = f;
            class b extends o.PureComponent {
                constructor(e) {
                    super(e), this._containerRef = null, this._scrollWrapRef = null, this._raf = null, this._scrollRaf = null, this._scrollTimeout = void 0, this._manager = new d.OverlapManager, this._hotkeys = null, this._scroll = 0, this._handleContainerRef = e => {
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
                            let u = s - 0 - c;
                            const d = r.height > u;
                            if (d) {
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
                            }) : n, f = m ? .indentFromWindow ? .left ? ? 0, v = l - (m.overrideWidth ? ? h) - (m ? .indentFromWindow ? .right ? ? 0), b = (0, a.clamp)(m.x, f, Math.max(f, v)), g = (m ? .indentFromWindow ? .top ? ? 0) + c, w = s - (m.overrideHeight ? ? p) - (m ? .indentFromWindow ? .bottom ? ? 0);
                            let _ = (0, a.clamp)(m.y, g, Math.max(g, w));
                            if (m.forbidCorrectYCoord && _ < m.y && (u -= m.y - _, _ = m.y), t && void 0 !== this.props.closeOnScrollOutsideOffset && m.y <= this.props.closeOnScrollOutsideOffset) return void this._handleGlobalClose(!0);
                            const y = m.overrideHeight ? ? (d ? u : void 0);
                            this.setState({
                                appearingMenuHeight: t ? this.state.appearingMenuHeight : y,
                                appearingMenuWidth: t ? this.state.appearingMenuWidth : m.overrideWidth,
                                appearingPosition: {
                                    x: b,
                                    y: _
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
                        },
                        this._handleScrollOutsideEnd = () => {
                            clearTimeout(this._scrollTimeout), this._scrollTimeout = setTimeout((() => {
                                this._handleMeasure({
                                    forceRecalcPosition: !0
                                })
                            }), 80)
                        }, this._handleScrollOutside = e => {
                            e.target !== this._scrollWrapRef && (this._handleScrollOutsideEnd(), null === this._scrollRaf && (this._scrollRaf = requestAnimationFrame((() => {
                                this._handleMeasure({
                                    forceRecalcPosition: !0
                                }), this._scrollRaf = null
                            }))))
                        }, this.state = {}
                }
                componentDidMount() {
                    this._handleMeasure({
                        callback: this.props.onOpen
                    });
                    const {
                        customCloseDelegate: e = u.globalCloseDelegate,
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
                        customCloseDelegate: e = u.globalCloseDelegate,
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
                        "aria-describedby": u,
                        "aria-invalid": d,
                        children: h,
                        minWidth: v,
                        theme: b = f,
                        className: w,
                        maxHeight: _,
                        onMouseOver: y,
                        onMouseOut: C,
                        onKeyDown: x,
                        onFocus: E,
                        onBlur: S
                    } = this.props, {
                        appearingMenuHeight: k,
                        appearingMenuWidth: M,
                        appearingPosition: R,
                        isMeasureValid: T
                    } = this.state, O = {
                        "--ui-kit-menu-max-width": `${R&&R.x}px`,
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
                        "aria-describedby": u,
                        "aria-invalid": d,
                        className: s()(w, b.menuWrap, !T && b.isMeasuring),
                        style: {
                            height: k,
                            left: R && R.x,
                            minWidth: v,
                            position: "fixed",
                            top: R && R.y,
                            width: M,
                            ...this.props.limitMaxWidth && O
                        },
                        "data-name": this.props["data-name"],
                        "data-qa-id": this.props.dataQaId,
                        "data-tooltip-show-on-focus": this.props["data-tooltip-show-on-focus"],
                        ref: this._handleContainerRef,
                        onScrollCapture: this.props.onScroll,
                        onContextMenu: l.preventDefaultForContextMenu,
                        tabIndex: this.props.tabIndex,
                        onMouseOver: y,
                        onMouseOut: C,
                        onKeyDown: x,
                        onFocus: E,
                        onBlur: S
                    }, o.createElement("div", {
                        className: s()(b.scrollWrap, !this.props.noMomentumBasedScroll && b.momentumBased),
                        style: {
                            overflowY: void 0 !== k ? "scroll" : "auto",
                            maxHeight: _
                        },
                        onScrollCapture: this._handleScroll,
                        ref: this._handleScrollWrapRef
                    }, o.createElement(g, {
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

            function g(e) {
                const t = (0, i.ensureNotNull)((0, o.useContext)(p.SubmenuContext)),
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
                DEFAULT_POPUP_MENU_ITEM_THEME: () => u,
                PopupMenuItem: () => h
            });
            var o = n(50959),
                r = n(497754),
                s = n(345848),
                i = n(224743),
                a = n(495217),
                l = n(184277),
                c = n(558590);
            const u = c;

            function d(e) {
                e.stopPropagation()
            }

            function h(e) {
                const {
                    id: t,
                    role: n,
                    className: u,
                    title: h,
                    labelRowClassName: p,
                    labelClassName: m,
                    toolboxClassName: f,
                    shortcut: v,
                    forceShowShortcuts: b,
                    icon: g,
                    iconClassname: w,
                    isActive: _,
                    isDisabled: y,
                    isHovered: C,
                    appearAsDisabled: x,
                    label: E,
                    link: S,
                    showToolboxOnHover: k,
                    showToolboxOnFocus: M,
                    target: R,
                    rel: T,
                    toolbox: O,
                    toolboxRole: D,
                    reference: P,
                    onMouseOut: N,
                    onMouseOver: A,
                    onKeyDown: F,
                    suppressToolboxClick: B = !0,
                    theme: L = c,
                    tabIndex: I,
                    tagName: W,
                    renderComponent: H,
                    roundedIcon: z,
                    iconAriaProps: Q,
                    circleLogo: G,
                    dontClosePopup: U,
                    onClick: V,
                    onClickArg: q,
                    trackEventObject: j,
                    trackMouseWheelClick: K,
                    trackRightClick: J,
                    startSlot: $,
                    ...Y
                } = e, Z = (0, o.useRef)(null), X = (0, o.useMemo)((() => function(e) {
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
                                ...u
                            } = e;
                            return u
                        }(r);
                        return o.createElement(s, { ...i,
                            ref: n
                        })
                    }
                    return t.displayName = `DefaultComponent(${e})`, t
                }(W)), [W]), ee = H ? ? X;
                return o.createElement(ee, { ...Y,
                    id: t,
                    role: n,
                    className: r(u, L.item, g && L.withIcon, {
                        [L.isActive]: _,
                        [L.isDisabled]: y || x,
                        [L.hovered]: C
                    }),
                    title: h,
                    href: S,
                    target: R,
                    rel: T,
                    reference: function(e) {
                        Z.current = e, "function" == typeof P && P(e);
                        "object" == typeof P && (P.current = e)
                    },
                    onClick: function(e) {
                        if (y) return;
                        j && (0, s.trackEvent)(j.category, j.event, j.label);
                        V && V(q, e);
                        U || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: (0, l.isKeyboardClick)(e) ? "keyboard" : "mouse"
                            }
                        })), (0, i.globalCloseMenu)())
                    },
                    onContextMenu: function(e) {
                        j && J && (0, s.trackEvent)(j.category, j.event, `${j.label}_rightClick`)
                    },
                    onMouseUp: function(e) {
                        if (1 === e.button && S && j) {
                            let e = j.label;
                            K && (e += "_mouseWheelClick"), (0, s.trackEvent)(j.category, j.event, e)
                        }
                    },
                    onMouseOver: A,
                    onMouseOut: N,
                    onKeyDown: F,
                    tabIndex: I
                }, G && o.createElement(a.CircleLogo, { ...Q,
                    className: c["disclosure-item-circle-logo"],
                    size: "xxxsmall",
                    logoUrl: G.logoUrl,
                    placeholderLetter: "placeholderLetter" in G ? G.placeholderLetter : void 0
                }), $ && o.createElement("span", {
                    className: L.startSlot
                }, $), g && o.createElement("span", {
                    "aria-label": Q && Q["aria-label"],
                    "aria-hidden": Q && Boolean(Q["aria-hidden"]),
                    className: r(L.icon, z && c["round-icon"], w),
                    dangerouslySetInnerHTML: {
                        __html: g
                    }
                }), o.createElement("span", {
                    className: r(L.labelRow, p)
                }, o.createElement("span", {
                    className: r(L.label, m)
                }, E)), (void 0 !== v || b) && o.createElement("span", {
                    className: L.shortcut
                }, (te = v) && te.split("+").join(" + ")), void 0 !== O && o.createElement("span", {
                    role: D,
                    onClick: B ? d : void 0,
                    className: r(f, L.toolbox, {
                        [L.showOnHover]: k,
                        [L.showOnFocus]: M
                    })
                }, O));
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
                u = n(853970),
                d = n(600586);

            function h(e) {
                const {
                    controller: t,
                    children: n,
                    isOpened: h,
                    closeOnClickOutside: p = !0,
                    doNotCloseOn: m,
                    onClickOutside: f,
                    onClose: v,
                    onKeyboardClose: b,
                    "data-name": g = "popup-menu-container",
                    closeOnScrollOutsideOffset: w,
                    ..._
                } = e, y = (0, o.useContext)(l.CloseDelegateContext), C = o.useContext(d.MenuWidthContext), x = (0, o.useContext)(c.RemeasureDelegateContext), E = (0, u.useOutsideEvent)({
                    handler: function(e) {
                        f && f(e);
                        if (!p) return;
                        const t = (0, s.default)(m) ? m() : null == m ? [] : [m];
                        if (t.length > 0 && e.target instanceof Node)
                            for (const n of t) {
                                const t = r.findDOMNode(n);
                                if (t instanceof Node && t.contains(e.target)) return
                            }
                        v()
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
                    ref: E,
                    style: {
                        pointerEvents: "auto"
                    }
                }, o.createElement(a.Menu, { ..._,
                    onClose: v,
                    onKeyboardClose: b,
                    onScroll: function(t) {
                        const {
                            onScroll: n
                        } = e;
                        n && n(t)
                    },
                    customCloseDelegate: y,
                    customRemeasureDelegate: x,
                    ref: t,
                    "data-name": g,
                    limitMaxWidth: C.setMenuMaxWidth,
                    "data-tooltip-show-on-focus": "true",
                    closeOnScrollOutsideOffset: w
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
        636268: (e, t, n) => {
            "use strict";
            n.d(t, {
                RemoveButton: () => d
            });
            var o = n(444372),
                r = n(50959),
                s = n(497754),
                i = n.n(s),
                a = n(79205),
                l = n(190119),
                c = n(333765),
                u = n(192657);

            function d(e) {
                const {
                    className: t,
                    isActive: s,
                    onClick: d,
                    onMouseDown: h,
                    title: p,
                    hidden: m,
                    "data-name": f = "remove-button",
                    icon: v,
                    ...b
                } = e, [g, w] = (0, l.useActiveDescendant)(null);
                return r.createElement(a.Icon, { ...b,
                    "data-name": f,
                    className: i()(u.button, "apply-common-tooltip", s && u.active, m && u.hidden, w && u.focused, t),
                    icon: v || c,
                    onClick: d,
                    onMouseDown: h,
                    title: p ? ? o.t(null, void 0, n(767410)),
                    ariaLabel: p ? ? o.t(null, void 0, n(767410)),
                    ref: g
                })
            }
        },
        670797: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => o.Slot,
                SlotContext: () => o.SlotContext
            });
            var o = n(474647)
        },
        416293: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetCaret: () => l
            });
            var o = n(50959),
                r = n(497754),
                s = n(79205),
                i = n(686186),
                a = n(100578);

            function l(e) {
                const {
                    dropped: t,
                    className: n
                } = e;
                return o.createElement(s.Icon, {
                    className: r(n, i.icon, {
                        [i.dropped]: t
                    }),
                    icon: a
                })
            }
        },
        12173: (e, t, n) => {
            "use strict";
            n.d(t, {
                TooltipWidget: () => u,
                TooltipWizard: () => c
            });
            var o = n(50959),
                r = n(497754),
                s = n(79205),
                i = n(707533),
                a = n(333765),
                l = n(743970);
            class c extends o.PureComponent {
                render() {
                    const {
                        children: e,
                        popperChildrenProps: t,
                        onClose: n,
                        reference: s,
                        containerClassName: a,
                        arrowClassName: c,
                        role: d
                    } = this.props;
                    return o.createElement(i.Portal, null, o.createElement("div", {
                        ref: s
                    }, o.createElement(u, {
                        reference: t.ref,
                        style: t.style,
                        arrowClassName: r(l.arrowHolder, this._getArrowDirectionClass(), c),
                        arrowReference: t.arrowProps.ref,
                        arrowStyle: t.arrowProps.style,
                        "data-placement": t.placement,
                        onClose: n,
                        containerClassName: a,
                        role: d
                    }, e)))
                }
                _getArrowDirectionClass() {
                    const {
                        popperChildrenProps: e
                    } = this.props;
                    switch (e.placement) {
                        case "left":
                        case "left-start":
                            return r(l["arrowHolder--after"], l["arrowHolder--after-ltr-fix"]);
                        case "top":
                            return r(l["arrowHolder--above"], l["arrowHolder--above-fix"]);
                        case "bottom":
                        case "bottom-start":
                        case "bottom-end":
                            return l["arrowHolder--below"];
                        default:
                            return r(l["arrowHolder--before"], l["arrowHolder--before-rtl-fix"])
                    }
                }
            }

            function u(e) {
                const {
                    className: t,
                    containerClassName: n,
                    contentClassName: i,
                    reference: c,
                    style: u,
                    arrow: d = !0,
                    arrowClassName: h,
                    arrowReference: p,
                    onClose: m,
                    arrowStyle: f,
                    children: v,
                    role: b,
                    ...g
                } = e;
                return o.createElement("div", { ...g,
                    className: t,
                    ref: c,
                    style: u,
                    "data-role": b
                }, d && o.createElement("div", {
                    className: h,
                    ref: p,
                    style: f
                }), o.createElement("div", {
                    className: r(l.container, n)
                }, o.createElement("div", {
                    className: r(l.content, i)
                }, v), m && o.createElement(s.Icon, {
                    className: l.closeButton,
                    icon: a,
                    onClick: m
                })))
            }
        },
        611098: e => {
            e.exports = {
                accessible: "accessible-NQERJsv9",
                active: "active-NQERJsv9"
            }
        },
        759703: e => {
            e.exports = {
                button: "button-LkmyTVRc",
                active: "active-LkmyTVRc"
            }
        },
        757213: e => {
            e.exports = {
                wrapper: "wrapper-bl9AR3Gv",
                hovered: "hovered-bl9AR3Gv",
                switchWrap: "switchWrap-bl9AR3Gv",
                withIcon: "withIcon-bl9AR3Gv",
                labelRow: "labelRow-bl9AR3Gv",
                label: "label-bl9AR3Gv",
                icon: "icon-bl9AR3Gv",
                label_disabled: "label_disabled-bl9AR3Gv",
                labelHint: "labelHint-bl9AR3Gv",
                labelOn: "labelOn-bl9AR3Gv",
                accessible: "accessible-bl9AR3Gv"
            }
        },
        699343: e => {
            e.exports = {
                button: "button-GwQQdU8S",
                pressed: "pressed-GwQQdU8S",
                hover: "hover-GwQQdU8S",
                clicked: "clicked-GwQQdU8S",
                isInteractive: "isInteractive-GwQQdU8S",
                accessible: "accessible-GwQQdU8S",
                isGrouped: "isGrouped-GwQQdU8S",
                isActive: "isActive-GwQQdU8S",
                isOpened: "isOpened-GwQQdU8S",
                isDisabled: "isDisabled-GwQQdU8S",
                text: "text-GwQQdU8S",
                icon: "icon-GwQQdU8S",
                endIcon: "endIcon-GwQQdU8S"
            }
        },
        480204: e => {
            e.exports = {
                button: "button-xNqEcuN2"
            }
        },
        879619: e => {
            e.exports = {
                title: "title-u3QJgF_p"
            }
        },
        163024: e => {
            e.exports = {
                button: "button-merBkM5y",
                hover: "hover-merBkM5y",
                clicked: "clicked-merBkM5y",
                accessible: "accessible-merBkM5y",
                arrow: "arrow-merBkM5y",
                arrowWrap: "arrowWrap-merBkM5y",
                isOpened: "isOpened-merBkM5y"
            }
        },
        862170: (e, t, n) => {
            "use strict";
            n.d(t, {
                QuoteSessionSnapshoter: () => u
            });
            var o = n(547465),
                r = n(904653),
                s = n(623213),
                i = n(778003),
                a = n(235267),
                l = n(207815);
            const c = new Map([
                ["change", "ch"],
                ["last_price", "lp"],
                ["change_percent", "chp"],
                ["update_mode_seconds", null]
            ]);
            new Map([
                ["ch", "change"],
                ["lp", "last_price"],
                ["chp", "change_percent"]
            ]);
            class u {
                constructor(e) {
                    if (this._onSymbolData = new o.Delegate, this._incomplete = new Set,
                        this._connected = !1, this._batcher = null, this._handler = e => {
                            switch (e.method) {
                                case "connected":
                                    this._connected || (this._connected = !0, this._handleConnected());
                                    break;
                                case "quote_symbol_data":
                                    this._connected && this._handleSymbolData(e.params[0]);
                                    break;
                                case "quote_completed":
                                    this._connected && this._handleCompleteData(e.params[0]);
                                    break;
                                case "disconnected":
                                    this._connected && (this._connected = !1, this._batcher = null)
                            }
                        }, 0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = a.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(window.ChartApiInstance, ["snapshoter", e.name, (0, s.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
                getSnapshotSync(e, t) {
                    const n = u.cache.get(e);
                    return n && this._isSnapshotReady(n, t) ? n : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map((e => this.getSnapshotSync(e, t)))
                }
                getSnapshot(e, t, n) {
                    const o = n ? .signal ? ? null;
                    return new Promise(((n, s) => {
                        if (o && o.aborted) throw (0, r.createAbortError)();
                        const i = () => {
                                this._onSymbolData.unsubscribe(this, a), s((0, r.createAbortError)())
                            },
                            a = (r = e) => {
                                if (r !== e) return !1;
                                const s = u.cache.get(e);
                                return !(!s || !this._isSnapshotReady(s, t)) && (this._onSymbolData.unsubscribe(this, a), o ? .removeEventListener("abort", i), n(s), !0)
                            };
                        if (!a() && (o ? .addEventListener("abort", i, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, a), !this._incomplete.has(e))) {
                            if (this._incomplete.add(e), !this._connected) return;
                            if (null === this._batcher) {
                                const t = this._batcher = {
                                    symbols: new Set([e]),
                                    promise: Promise.resolve().then((() => {
                                        this._batcher === t && (this._session.quoteAddSymbols([...t.symbols]), this._batcher = null)
                                    }))
                                }
                            } else this._batcher.symbols.add(e)
                        }
                    }))
                }
                getSnapshotsForAll(e, t, n) {
                    return Promise.all(e.map((e => this.getSnapshot(e, t, n))))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, t) {
                    for (const n of Array.from(t))
                        if (!e.hasOwnProperty(n)) return !1;
                    return !0
                }
                _isSnapshotReady(e, t) {
                    return "error" === e.status || this._hasAllFields(e, t)
                }
                _hasAllFields(e, t) {
                    return u.hasAllFields(e.values, Array.from(t))
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap((e => {
                            const t = c.get(e);
                            return null !== t ? t ? ? e : []
                        }));
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const t = u.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    u.cache.update(t, this._fields, !0), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, i.normalizeUpdateMode)(e.values);
                    const t = e.symbolname;
                    u.cache.update(e, this._fields, !1), "error" === e.status ? this._handleCompleteData(t) : this._onSymbolData.fire(t)
                }
            }
            u.cache = l.QUOTE_FIELDS_CACHE
        },
        914579: (e, t, n) => {
            "use strict";
            n.d(t, {
                focusFirstMenuItem: () => u,
                handleAccessibleMenuFocus: () => l,
                handleAccessibleMenuKeyDown: () => c,
                queryMenuElements: () => p
            });
            var o = n(887208),
                r = n(432438),
                s = n(470316),
                i = n(355734);
            const a = [37, 39, 38, 40];

            function l(e, t) {
                if (!e.target) return;
                const n = e.relatedTarget ? .getAttribute("aria-activedescendant");
                if (e.relatedTarget !== t.current) {
                    const e = n && document.getElementById(n);
                    if (!e || e !== t.current) return
                }
                u(e.target)
            }

            function c(e) {
                if (e.defaultPrevented) return;
                const t = (0, s.hashFromEvent)(e);
                if (!a.includes(t)) return;
                const n = document.activeElement;
                if (!(document.activeElement instanceof HTMLElement)) return;
                const i = p(e.currentTarget).sort(o.navigationOrderComparator);
                if (0 === i.length) return;
                const l = document.activeElement.closest('[data-role="menuitem"]') || document.activeElement.parentElement ? .querySelector('[data-role="menuitem"]');
                if (!(l instanceof HTMLElement)) return;
                const c = i.indexOf(l);
                if (-1 === c) return;
                const u = m(l),
                    f = u.indexOf(document.activeElement),
                    v = -1 !== f,
                    b = e => {
                        n && (0, r.becomeSecondaryElement)(n), (0, r.becomeMainElement)(e), e.focus()
                    };
                switch ((0, o.mapKeyCodeToDirection)(t)) {
                    case "inlinePrev":
                        if (!u.length) return;
                        e.preventDefault(), b(0 === f ? i[c] : v ? d(u, f, -1) : u[u.length - 1]);
                        break;
                    case "inlineNext":
                        if (!u.length) return;
                        e.preventDefault(), f === u.length - 1 ? b(i[c]) : b(v ? d(u, f, 1) : u[0]);
                        break;
                    case "blockPrev":
                        {
                            e.preventDefault();
                            const t = d(i, c, -1);
                            if (v) {
                                const e = h(t, f);
                                b(e || t);
                                break
                            }
                            b(t);
                            break
                        }
                    case "blockNext":
                        {
                            e.preventDefault();
                            const t = d(i, c, 1);
                            if (v) {
                                const e = h(t, f);
                                b(e || t);
                                break
                            }
                            b(t)
                        }
                }
            }

            function u(e) {
                const [t] = p(e);
                t && ((0, r.becomeMainElement)(t), t.focus())
            }

            function d(e, t, n) {
                return e[(t + e.length + n) % e.length]
            }

            function h(e, t) {
                const n = m(e);
                return n.length ? n[(t + n.length) % n.length] : null
            }

            function p(e) {
                return Array.from(e.querySelectorAll('[data-role="menuitem"]:not([disabled]):not([aria-disabled])')).filter((0, i.createScopedVisibleElementFilter)(e))
            }

            function m(e) {
                return Array.from(e.querySelectorAll("[tabindex]:not([disabled]):not([aria-disabled])")).filter((0, i.createScopedVisibleElementFilter)(e))
            }
        },
        432438: (e, t, n) => {
            "use strict";

            function o(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:main-element"))
            }

            function r(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:secondary-element"))
            }
            n.d(t, {
                becomeMainElement: () => o,
                becomeSecondaryElement: () => r
            })
        },
        887208: (e, t, n) => {
            "use strict";
            n.d(t, {
                mapKeyCodeToDirection: () => c,
                navigationOrderComparator: () => s,
                queryFocusableElements: () => a,
                queryTabbableElements: () => i,
                updateTabIndexes: () => l
            });
            var o = n(969680),
                r = n(355734);

            function s(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function i(e) {
                return Array.from(e.querySelectorAll('button:not([disabled]):not([aria-disabled]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled]):not([tabindex="-1"])')).filter((0, r.createScopedVisibleElementFilter)(e))
            }

            function a(e) {
                return Array.from(e.querySelectorAll('button:not([disabled]):not([aria-disabled="true"]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true"]):not([aria-disabled=""])')).filter((0, r.createScopedVisibleElementFilter)(e))
            }

            function l() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }

            function c(e) {
                const t = (0, o.isRtl)();
                switch (e) {
                    case 38:
                        return "blockPrev";
                    case 40:
                        return "blockNext";
                    case 37:
                        return t ? "inlineNext" : "inlinePrev";
                    case 39:
                        return t ? "inlinePrev" : "inlineNext";
                    default:
                        return null
                }
            }
        },
        184981: (e, t, n) => {
            "use strict";
            n.d(t, {
                AccessibleMenuItem: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(591800),
                a = n(263361),
                l = n(634993),
                c = n(611098);

            function u(e) {
                const {
                    className: t,
                    ...n
                } = e, [r, u] = (0, a.useRovingTabindexElement)(null);
                return o.createElement(l.PopupMenuItem, { ...n,
                    className: s()(c.accessible, e.isActive && c.active, t),
                    reference: r,
                    tabIndex: u,
                    onKeyDown: function(e) {
                        if (e.target !== e.currentTarget) return;
                        const t = (0, i.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), r.current instanceof HTMLElement && r.current.click())
                    },
                    "data-role": "menuitem",
                    "aria-disabled": e.isDisabled || void 0,
                    toolboxRole: "toolbar"
                })
            }
        },
        383738: (e, t, n) => {
            "use strict";
            n.d(t, {
                MenuFavoriteButton: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(263361),
                a = n(852668),
                l = n(589379),
                c = n(759703);

            function u(e) {
                const {
                    onClick: t,
                    isFilled: n,
                    isActive: r,
                    ...u
                } = e, [d, h] = (0, i.useRovingTabindexElement)(null), p = n ? l.removeTitlesMap[l.RemoveTitleType.Remove] : l.removeTitlesMap[l.RemoveTitleType.Add];
                return (0, o.useLayoutEffect)((() => {
                    const e = d.current;
                    e instanceof HTMLElement && e.dispatchEvent(new CustomEvent("common-tooltip-update"))
                }), [p, d]), o.createElement("button", {
                    ref: d,
                    tabIndex: h,
                    onClick: t,
                    className: s()(c.button, r && c.active, "apply-common-tooltip"),
                    type: "button",
                    "aria-label": p,
                    "data-tooltip": p
                }, o.createElement(a.FavoriteButton, { ...u,
                    isFilled: n,
                    isActive: r,
                    title: ""
                }))
            }
        },
        239070: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_MENU_ITEM_SWITCHER_THEME: () => h,
                MenuItemSwitcher: () => p
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(45554),
                a = n(79205),
                l = n(591800),
                c = n(263361),
                u = n(8626),
                d = n(757213);
            const h = d;

            function p(e) {
                const {
                    role: t,
                    checked: n,
                    onChange: r,
                    className: h,
                    id: p,
                    label: m,
                    labelDescription: f,
                    preventLabelHighlight: v,
                    value: b,
                    reference: g,
                    switchReference: w,
                    theme: _ = d,
                    disabled: y,
                    switchRole: C,
                    icon: x
                } = e, [E, S] = (0, c.useRovingTabindexElement)(null), k = s()(_.label, n && !v && _.labelOn, y && d.label_disabled), M = s()(h, _.wrapper, n && _.wrapperWithOnLabel, f && _.wrapperWithDescription);
                return o.createElement("label", {
                    role: t,
                    className: s()(M, x && _.withIcon, d.accessible),
                    htmlFor: p,
                    ref: g,
                    onKeyDown: function(e) {
                        if (e.target !== e.currentTarget) return;
                        const t = (0, l.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), E.current instanceof HTMLElement && E.current.click())
                    },
                    tabIndex: S,
                    "data-role": "menuitem",
                    "aria-disabled": y || void 0,
                    "aria-selected": n
                }, void 0 !== x && o.createElement(a.Icon, {
                    className: _.icon,
                    icon: x
                }), o.createElement("div", {
                    className: _.labelRow
                }, o.createElement("div", {
                    className: k
                }, m), f && o.createElement("div", {
                    className: _.labelHint
                }, f)), o.createElement("div", {
                    className: d.switchWrap
                }, o.createElement(i.Switch, {
                    disabled: y,
                    className: _.switch,
                    reference: function(e) {
                        E(e), w ? .(e)
                    },
                    checked: n,
                    onChange: function(e) {
                        const t = e.target.checked;
                        void 0 !== r && r(t)
                    },
                    value: b,
                    tabIndex: -1,
                    id: p,
                    role: C,
                    ariaDisabled: !0,
                    ...(0, u.filterDataProps)(e)
                })))
            }
        },
        305014: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_TOOL_WIDGET_BUTTON_THEME: () => a,
                ToolWidgetButton: () => l
            });
            var o = n(50959),
                r = n(497754),
                s = n(79205),
                i = n(699343);
            const a = i,
                l = o.forwardRef(((e, t) => {
                    const {
                        tag: n = "div",
                        icon: a,
                        endIcon: l,
                        isActive: c,
                        isOpened: u,
                        isDisabled: d,
                        isDisabledAppearance: h,
                        isGrouped: p,
                        isHovered: m,
                        isClicked: f,
                        onClick: v,
                        text: b,
                        textBeforeIcon: g,
                        title: w,
                        theme: _ = i,
                        className: y,
                        forceInteractive: C,
                        "data-name": x,
                        "data-tooltip": E,
                        tooltipPosition: S,
                        children: k,
                        isPressed: M,
                        ...R
                    } = e, T = r(y, _.button, {
                        "apply-common-tooltip": Boolean(w || E),
                        "common-tooltip-vertical": Boolean(E) && "vertical" === S,
                        [_.isActive]: c,
                        [_.isOpened]: u,
                        [_.isInteractive]: (C || Boolean(v)) && !d && !h,
                        [_.isDisabled]: Boolean(d || h),
                        [_.isGrouped]: p,
                        [_.hover]: m,
                        [_.clicked]: f,
                        [_.pressed]: M
                    }), O = a && ("string" == typeof a ? o.createElement(s.Icon, {
                        className: _.icon,
                        icon: a
                    }) : o.cloneElement(a, {
                        className: r(_.icon, a.props.className)
                    }));
                    return "button" === n ? o.createElement("button", { ...R,
                        ref: t,
                        type: "button",
                        className: r(T, _.accessible),
                        disabled: d && !h,
                        onClick: v,
                        title: w,
                        "data-name": x,
                        "data-tooltip": E
                    }, g && b && o.createElement("div", {
                        className: r("js-button-text", _.text)
                    }, b), O, !g && b && o.createElement("div", {
                        className: r("js-button-text", _.text)
                    }, b), k) : o.createElement("div", { ...R,
                        ref: t,
                        "data-role": "button",
                        className: T,
                        onClick: d ? void 0 : v,
                        title: w,
                        "data-name": x,
                        "data-tooltip": E
                    }, g && b && o.createElement("div", {
                        className: r("js-button-text", _.text)
                    }, b), O, !g && b && o.createElement("div", {
                        className: r("js-button-text", _.text)
                    }, b), l && o.createElement(s.Icon, {
                        icon: l,
                        className: i.endIcon
                    }), k)
                }))
        },
        801036: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetIconButton: () => a
            });
            var o = n(50959),
                r = n(497754),
                s = n(305014),
                i = n(480204);
            const a = o.forwardRef((function(e, t) {
                const {
                    className: n,
                    id: a,
                    ...l
                } = e;
                return o.createElement(s.ToolWidgetButton, {
                    id: a,
                    "data-name": a,
                    ...l,
                    ref: t,
                    className: r(n, i.button)
                })
            }))
        },
        676864: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetMenuSummary: () => i
            });
            var o = n(50959),
                r = n(497754),
                s = n(879619);

            function i(e) {
                return o.createElement("div", {
                    className: r(e.className, s.title)
                }, e.children)
            }
        },
        327711: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_TOOL_WIDGET_MENU_THEME: () => v,
                ToolWidgetMenu: () => b
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(591800),
                a = n(45968),
                l = n(416293),
                c = n(8626),
                u = n(332585),
                d = n(762852),
                h = n(283336),
                p = n(18182),
                m = n(184277),
                f = n(163024);
            const v = f;
            class b extends o.PureComponent {
                constructor(e) {
                    super(e), this._wrapperRef = null, this._controller = o.createRef(), this._onPopupCloseOnClick = e => {
                        "keyboard" === e.detail.clickType && this.focus()
                    }, this._handleMenuFocus = e => {
                        e.relatedTarget === this._wrapperRef && this.setState((e => ({ ...e,
                            isOpenedByButton: !0
                        }))), this.props.onMenuFocus ? .(e)
                    }, this._handleWrapperRef = e => {
                        this._wrapperRef = e, this.props.reference && this.props.reference(e)
                    }, this._handleOpen = () => {
                        "div" !== this.props.tag && (this.setState((e => ({ ...e,
                            isOpenedByButton: !1
                        }))), this.props.menuReference ? .current ? .addEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._controller.current ? .focus())
                    }, this._handleClick = e => {
                        e.target instanceof Node && e.currentTarget.contains(e.target) && (this._handleToggleDropdown(void 0, (0, m.isKeyboardClick)(e)), this.props.onClick && this.props.onClick(e, !this.state.isOpened))
                    }, this._handleToggleDropdown = (e, t = !1) => {
                        const {
                            onClose: n,
                            onOpen: o
                        } = this.props, {
                            isOpened: r
                        } = this.state, s = "boolean" == typeof e ? e : !r;
                        this.setState({
                            isOpened: s,
                            shouldReturnFocus: !!s && t
                        }), s && o && o(), !s && n && n()
                    }, this._handleClose = () => {
                        this.close()
                    }, this._handleKeyDown = e => {
                        const {
                            orientation: t = "horizontal"
                        } = this.props;
                        if (e.defaultPrevented) return;
                        if (!(e.target instanceof Node)) return;
                        const n = (0, i.hashFromEvent)(e);
                        if (e.currentTarget.contains(e.target)) switch (n) {
                            case 40:
                                if ("div" === this.props.tag || "horizontal" !== t) return;
                                if (this.state.isOpened) return;
                                e.preventDefault(), this._handleToggleDropdown(!0, !0);
                                break;
                            case 27:
                                if (!this.state.isOpened || !this.props.closeOnEsc) return;
                                e.preventDefault(), e.stopPropagation(), this._handleToggleDropdown(!1)
                        } else {
                            if ("div" === this.props.tag) return;
                            switch (n) {
                                case 27:
                                    {
                                        e.preventDefault();
                                        const {
                                            shouldReturnFocus: t,
                                            isOpenedByButton: n
                                        } = this.state;this._handleToggleDropdown(!1),
                                        t && n && this._wrapperRef ? .focus();
                                        break
                                    }
                            }
                        }
                    }, this.state = {
                        isOpened: !1,
                        shouldReturnFocus: !1,
                        isOpenedByButton: !1
                    }
                }
                render() {
                    const {
                        tag: e = "div",
                        id: t,
                        arrow: n,
                        content: r,
                        isDisabled: i,
                        isDrawer: a,
                        isShowTooltip: u,
                        title: d,
                        className: h,
                        hotKey: m,
                        theme: f,
                        drawerBreakpoint: v,
                        tabIndex: b,
                        isClicked: w
                    } = this.props, {
                        isOpened: _
                    } = this.state, y = s()(h, f.button, {
                        "apply-common-tooltip": u || !i,
                        [f.isDisabled]: i,
                        [f.isOpened]: _,
                        [f.clicked]: w
                    }), C = g(r) ? r({
                        isOpened: _
                    }) : r;
                    return "button" === e ? o.createElement("button", {
                        type: "button",
                        id: t,
                        className: s()(y, f.accessible),
                        disabled: i,
                        onClick: this._handleClick,
                        title: d,
                        "data-tooltip-hotkey": m,
                        ref: this._handleWrapperRef,
                        onKeyDown: this._handleKeyDown,
                        tabIndex: b,
                        ...(0, c.filterDataProps)(this.props),
                        ...(0, c.filterAriaProps)(this.props)
                    }, C, n && o.createElement("div", {
                        className: f.arrow
                    }, o.createElement("div", {
                        className: f.arrowWrap
                    }, o.createElement(l.ToolWidgetCaret, {
                        dropped: _
                    }))), this.state.isOpened && (v ? o.createElement(p.MatchMedia, {
                        rule: v
                    }, (e => this._renderContent(e))) : this._renderContent(a))) : o.createElement("div", {
                        id: t,
                        className: y,
                        onClick: i ? void 0 : this._handleClick,
                        title: d,
                        "data-tooltip-hotkey": m,
                        ref: this._handleWrapperRef,
                        "data-role": "button",
                        tabIndex: b,
                        onKeyDown: this._handleKeyDown,
                        "aria-haspopup": this.props["aria-haspopup"],
                        ...(0, c.filterDataProps)(this.props)
                    }, C, n && o.createElement("div", {
                        className: f.arrow
                    }, o.createElement("div", {
                        className: f.arrowWrap
                    }, o.createElement(l.ToolWidgetCaret, {
                        dropped: _
                    }))), this.state.isOpened && (v ? o.createElement(p.MatchMedia, {
                        rule: v
                    }, (e => this._renderContent(e))) : this._renderContent(a)))
                }
                close() {
                    this.props.menuReference ? .current ? .removeEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._handleToggleDropdown(!1)
                }
                focus() {
                    this._wrapperRef ? .focus()
                }
                update() {
                    null !== this._controller.current && this._controller.current.update()
                }
                _renderContent(e) {
                    const {
                        menuDataName: t,
                        minWidth: n,
                        menuClassName: r,
                        menuRole: s,
                        maxHeight: i,
                        drawerPosition: l = "Bottom",
                        children: c,
                        noMomentumBasedScroll: p
                    } = this.props, {
                        isOpened: m
                    } = this.state, f = {
                        horizontalMargin: this.props.horizontalMargin || 0,
                        verticalMargin: this.props.verticalMargin || 2,
                        verticalAttachEdge: this.props.verticalAttachEdge,
                        horizontalAttachEdge: this.props.horizontalAttachEdge,
                        verticalDropDirection: this.props.verticalDropDirection,
                        horizontalDropDirection: this.props.horizontalDropDirection,
                        matchButtonAndListboxWidths: this.props.matchButtonAndListboxWidths
                    }, v = Boolean(m && e && l), b = g(c) ? c({
                        isDrawer: v
                    }) : c;
                    return v ? o.createElement(u.DrawerManager, null, o.createElement(d.Drawer, {
                        reference: this.props.drawerReference,
                        onClose: this._handleClose,
                        position: l,
                        "data-name": t
                    }, b)) : o.createElement(a.PopupMenu, {
                        reference: this.props.menuReference,
                        role: s,
                        controller: this._controller,
                        closeOnClickOutside: this.props.closeOnClickOutside,
                        doNotCloseOn: this,
                        isOpened: m,
                        minWidth: n,
                        onClose: this._handleClose,
                        position: (0, h.getPopupPositioner)(this._wrapperRef, f),
                        className: r,
                        maxHeight: i,
                        "data-name": t,
                        tabIndex: "div" !== this.props.tag ? -1 : void 0,
                        onOpen: this._handleOpen,
                        onKeyDown: this.props.onMenuKeyDown,
                        onFocus: this._handleMenuFocus,
                        noMomentumBasedScroll: p
                    }, b)
                }
            }

            function g(e) {
                return "function" == typeof e
            }
            b.defaultProps = {
                arrow: !0,
                closeOnClickOutside: !0,
                theme: f
            }
        },
        912465: (e, t, n) => {
            "use strict";

            function o(e, t) {
                const n = t || window.locale || "en";
                let o = e[n] ? e[n] : e.en;
                return o = "tradingview.com" === o ? "www.tradingview.com" : o, o ? document.location.protocol + "//" + o : ""
            }
            n.d(t, {
                determineBaseUrl: () => o
            })
        },
        728104: (e, t, n) => {
            "use strict";

            function o(e) {
                return decodeURIComponent(e.replace(/\+/g, " ")).replace(/<\/?[^>]+(>|$)/g, "")
            }

            function r(e) {
                const t = /([^&=]+)=?([^&]*)/g,
                    n = {};
                if (!e) return n;
                let r = t.exec(e);
                for (; r;) n[o(r[1])] = o(r[2]), r = t.exec(e);
                return n
            }

            function s() {
                return r(window.location.search.substring(1))
            }

            function i() {
                const e = window.location.href.split("#")[0];
                window.history.replaceState("", document.title, e)
            }

            function a(e) {
                const t = [];
                for (const n in e) e.hasOwnProperty(n) && null != e[n] && t.push({
                    key: n,
                    pair: encodeURIComponent(n) + "=" + encodeURIComponent(e[n])
                });
                return t.sort(((e, t) => e.key > t.key ? 1 : e.key < t.key ? -1 : 0)).map((e => e.pair)).join("&")
            }
            n.d(t, {
                createUrlParams: () => a,
                getUrlParams: () => s,
                removeHashFromUrl: () => i
            })
        },
        602948: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.92 7.83 9 12.29l5.08-4.46-1-1.13L9 10.29l-4.09-3.6-.99 1.14Z"/></svg>'
        },
        100578: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 8" width="16" height="8"><path fill="currentColor" d="M0 1.475l7.396 6.04.596.485.593-.49L16 1.39 14.807 0 7.393 6.122 8.58 6.12 1.186.08z"/></svg>'
        },
        333765: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><path fill="currentColor" d="M9.707 9l4.647-4.646-.707-.708L9 8.293 4.354 3.646l-.708.708L8.293 9l-4.647 4.646.708.708L9 9.707l4.646 4.647.708-.707L9.707 9z"/></svg>'
        },
        636296: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path stroke="currentColor" d="M8 9.5H6.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V20m-8-1.5h11a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1z"/></svg>'
        },
        323595: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path stroke="currentColor" d="M6.5 16v4.5a1 1 0 001 1h14a1 1 0 001-1V16M14.5 5V17m-4-3.5l4 4l4-4"/></svg>'
        },
        239146: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M9 1l2.35 4.76 5.26.77-3.8 3.7.9 5.24L9 13l-4.7 2.47.9-5.23-3.8-3.71 5.25-.77L9 1z"/></svg>'
        },
        648010: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M9 2.13l1.903 3.855.116.236.26.038 4.255.618-3.079 3.001-.188.184.044.259.727 4.237-3.805-2L9 12.434l-.233.122-3.805 2.001.727-4.237.044-.26-.188-.183-3.079-3.001 4.255-.618.26-.038.116-.236L9 2.13z"/></svg>'
        }
    }
]);