(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [32077, 75514], {
        497754: (e, t) => {
            var n;
            ! function() {
                "use strict";
                var r = {}.hasOwnProperty;

                function o() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var s = typeof n;
                            if ("string" === s || "number" === s) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var i = o.apply(null, n);
                                i && e.push(i)
                            } else if ("object" === s)
                                for (var a in n) r.call(n, a) && n[a] && e.push(a)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (o.default = o, e.exports = o) : void 0 === (n = function() {
                    return o
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        310553: e => {
            e.exports = {
                container: "container-WDZ0PRNh",
                "container-xxsmall": "container-xxsmall-WDZ0PRNh",
                "container-xsmall": "container-xsmall-WDZ0PRNh",
                "container-small": "container-small-WDZ0PRNh",
                "container-medium": "container-medium-WDZ0PRNh",
                "container-large": "container-large-WDZ0PRNh",
                "intent-default": "intent-default-WDZ0PRNh",
                focused: "focused-WDZ0PRNh",
                readonly: "readonly-WDZ0PRNh",
                disabled: "disabled-WDZ0PRNh",
                "with-highlight": "with-highlight-WDZ0PRNh",
                grouped: "grouped-WDZ0PRNh",
                "adjust-position": "adjust-position-WDZ0PRNh",
                "first-row": "first-row-WDZ0PRNh",
                "first-col": "first-col-WDZ0PRNh",
                stretch: "stretch-WDZ0PRNh",
                "font-size-medium": "font-size-medium-WDZ0PRNh",
                "font-size-large": "font-size-large-WDZ0PRNh",
                "no-corner-top-left": "no-corner-top-left-WDZ0PRNh",
                "no-corner-top-right": "no-corner-top-right-WDZ0PRNh",
                "no-corner-bottom-right": "no-corner-bottom-right-WDZ0PRNh",
                "no-corner-bottom-left": "no-corner-bottom-left-WDZ0PRNh",
                "size-xxsmall": "size-xxsmall-WDZ0PRNh",
                "size-xsmall": "size-xsmall-WDZ0PRNh",
                "size-small": "size-small-WDZ0PRNh",
                "size-medium": "size-medium-WDZ0PRNh",
                "size-large": "size-large-WDZ0PRNh",
                "intent-success": "intent-success-WDZ0PRNh",
                "intent-warning": "intent-warning-WDZ0PRNh",
                "intent-danger": "intent-danger-WDZ0PRNh",
                "intent-primary": "intent-primary-WDZ0PRNh",
                "border-none": "border-none-WDZ0PRNh",
                "border-thin": "border-thin-WDZ0PRNh",
                "border-thick": "border-thick-WDZ0PRNh",
                highlight: "highlight-WDZ0PRNh",
                shown: "shown-WDZ0PRNh"
            }
        },
        442130: e => {
            e.exports = {
                "inner-slot": "inner-slot-W53jtLjw",
                interactive: "interactive-W53jtLjw",
                icon: "icon-W53jtLjw",
                "inner-middle-slot": "inner-middle-slot-W53jtLjw",
                "before-slot": "before-slot-W53jtLjw",
                "after-slot": "after-slot-W53jtLjw"
            }
        },
        894288: e => {
            e.exports = {
                input: "input-RUSovanF",
                "size-xxsmall": "size-xxsmall-RUSovanF",
                "size-xsmall": "size-xsmall-RUSovanF",
                "size-small": "size-small-RUSovanF",
                "size-medium": "size-medium-RUSovanF",
                "size-large": "size-large-RUSovanF",
                "with-start-slot": "with-start-slot-RUSovanF",
                "with-end-slot": "with-end-slot-RUSovanF"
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
        883522: (e, t, n) => {
            "use strict";
            n.d(t, {
                AppContext: () => r
            });
            const r = (0, n(50959).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en"
            })
        },
        301792: (e, t, n) => {
            "use strict";
            n.d(t, {
                ControlGroupContext: () => s,
                defaultCellState: () => o
            });
            var r = n(50959);
            const o = {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                },
                s = r.createContext({
                    isGrouped: !1,
                    cellState: o
                })
        },
        307754: (e, t, n) => {
            "use strict";

            function r(e) {
                let t = 0;
                return e.isTop && e.isLeft || (t += 1), e.isTop && e.isRight || (t += 2), e.isBottom && e.isLeft || (t += 8), e.isBottom && e.isRight || (t += 4), t
            }
            n.d(t, {
                getGroupCellRemoveRoundBorders: () => r
            })
        },
        325308: (e, t, n) => {
            "use strict";
            n.d(t, {
                ControlSkeleton: () => _,
                InputClasses: () => v
            });
            var r = n(50959),
                o = n(497754),
                s = n.n(o),
                i = n(650151),
                a = n(662929),
                l = n(8626),
                u = n(301792),
                c = n(307754),
                d = n(297606),
                f = n(310553),
                p = n.n(f);

            function h(e) {
                let t = "";
                return 0 !== e && (1 & e && (t = s()(t, p()["no-corner-top-left"])), 2 & e && (t = s()(t, p()["no-corner-top-right"])), 4 & e && (t = s()(t, p()["no-corner-bottom-right"])), 8 & e && (t = s()(t, p()["no-corner-bottom-left"]))), t
            }

            function m(e, t, n, r) {
                const {
                    removeRoundBorder: o,
                    className: i,
                    intent: a = "default",
                    borderStyle: l = "thin",
                    size: u,
                    highlight: d,
                    disabled: f,
                    readonly: m,
                    stretch: g,
                    noReadonlyStyles: v,
                    isFocused: w
                } = e, y = h(o ? ? (0, c.getGroupCellRemoveRoundBorders)(n));
                return s()(p().container, p()[`container-${u}`], p()[`intent-${a}`], p()[`border-${l}`], u && p()[`size-${u}`], y, d && p()["with-highlight"], f && p().disabled, m && !v && p().readonly, w && p().focused, g && p().stretch, t && p().grouped, !r && p()["adjust-position"], n.isTop && p()["first-row"], n.isLeft && p()["first-col"], i)
            }

            function g(e, t, n) {
                const {
                    highlight: r,
                    highlightRemoveRoundBorder: o
                } = e;
                if (!r) return p().highlight;
                const i = h(o ? ? (0, c.getGroupCellRemoveRoundBorders)(t));
                return s()(p().highlight, p().shown, p()[`size-${n}`], i)
            }
            const v = {
                    FontSizeMedium: (0, i.ensureDefined)(p()["font-size-medium"]),
                    FontSizeLarge: (0, i.ensureDefined)(p()["font-size-large"])
                },
                w = {
                    passive: !1
                };

            function y(e, t) {
                const {
                    style: n,
                    id: o,
                    role: s,
                    onFocus: i,
                    onBlur: c,
                    onMouseOver: f,
                    onMouseOut: p,
                    onMouseDown: h,
                    onMouseUp: v,
                    onKeyDown: y,
                    onClick: _,
                    tabIndex: C,
                    startSlot: b,
                    middleSlot: E,
                    endSlot: R,
                    onWheel: S,
                    onWheelNoPassive: x = null,
                    size: D,
                    tag: P = "span",
                    type: N
                } = e, {
                    isGrouped: L,
                    cellState: I,
                    disablePositionAdjustment: O = !1
                } = (0, r.useContext)(u.ControlGroupContext), W = (0, d.useNativeEventListener)("wheel", x, w), M = P;
                return r.createElement(M, {
                    type: N,
                    style: n,
                    id: o,
                    role: s,
                    className: m(e, L, I, O),
                    tabIndex: C,
                    ref: (0, a.useMergedRefs)([t, W]),
                    onFocus: i,
                    onBlur: c,
                    onMouseOver: f,
                    onMouseOut: p,
                    onMouseDown: h,
                    onMouseUp: v,
                    onKeyDown: y,
                    onClick: _,
                    onWheel: S,
                    ...(0, l.filterDataProps)(e),
                    ...(0, l.filterAriaProps)(e)
                }, b, E, R, r.createElement("span", {
                    className: g(e, I, D)
                }))
            }
            y.displayName = "ControlSkeleton";
            const _ = r.forwardRef(y)
        },
        582976: (e, t, n) => {
            "use strict";
            n.d(t, {
                ControlSkeleton: () => r.ControlSkeleton,
                InputClasses: () => r.InputClasses
            });
            var r = n(325308)
        },
        514420: (e, t, n) => {
            "use strict";
            n.d(t, {
                AfterSlot: () => f,
                BeforeSlot: () => l,
                EndSlot: () => d,
                MiddleSlot: () => c,
                StartSlot: () => u
            });
            var r = n(50959),
                o = n(497754),
                s = n.n(o),
                i = n(442130),
                a = n.n(i);

            function l(e) {
                const {
                    className: t,
                    children: n
                } = e
                ;
                return r.createElement("span", {
                    className: s()(a()["before-slot"], t)
                }, n)
            }

            function u(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: o = !1,
                    children: i
                } = e;
                return r.createElement("span", {
                    className: s()(a()["inner-slot"], n && a().interactive, o && a().icon, t)
                }, i)
            }

            function c(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return r.createElement("span", {
                    className: s()(a()["inner-slot"], a()["inner-middle-slot"], t)
                }, n)
            }

            function d(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: o = !1,
                    children: i
                } = e;
                return r.createElement("span", {
                    className: s()(a()["inner-slot"], n && a().interactive, o && a().icon, t)
                }, i)
            }

            function f(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return r.createElement("span", {
                    className: s()(a()["after-slot"], t)
                }, n)
            }
        },
        297606: (e, t, n) => {
            "use strict";
            n.d(t, {
                useNativeEventListener: () => o
            });
            var r = n(50959);

            function o(e, t = null, n) {
                const o = (0, r.useRef)(null),
                    s = (0, r.useRef)(null),
                    i = (0, r.useCallback)((() => {
                        if (null === o.current || null === s.current) return;
                        const [e, t, n] = s.current;
                        null !== t && o.current.addEventListener(e, t, n)
                    }), []),
                    a = (0, r.useCallback)((() => {
                        if (null === o.current || null === s.current) return;
                        const [e, t, n] = s.current;
                        null !== t && o.current.removeEventListener(e, t, n)
                    }), []),
                    l = (0, r.useCallback)((e => {
                        a(), o.current = e, i()
                    }), []);
                return (0, r.useEffect)((() => (s.current = [e, t, n], i(), a)), [e, t, n]), l
            }
        },
        521040: (e, t, n) => {
            "use strict";
            n.d(t, {
                Input: () => y,
                InputControl: () => _
            });
            var r = n(50959),
                o = n(497754),
                s = n.n(o),
                i = n(89317),
                a = n(8626),
                l = n(763341),
                u = n(151057),
                c = n(662929),
                d = n(207357),
                f = n(405964),
                p = n(633750),
                h = n(582976),
                m = n(514420),
                g = n(894288),
                v = n.n(g);

            function w(e) {
                return !(0, a.isAriaAttribute)(e) && !(0, a.isDataAttribute)(e)
            }

            function y(e) {
                const {
                    id: t,
                    title: n,
                    role: o,
                    tabIndex: l,
                    placeholder: u,
                    name: c,
                    type: d,
                    value: f,
                    defaultValue: p,
                    draggable: g,
                    autoComplete: y,
                    autoFocus: _,
                    autoCapitalize: C,
                    autoCorrect: b,
                    maxLength: E,
                    min: R,
                    max: S,
                    step: x,
                    pattern: D,
                    inputMode: P,
                    onSelect: N,
                    onFocus: L,
                    onBlur: I,
                    onKeyDown: O,
                    onKeyUp: W,
                    onKeyPress: M,
                    onChange: z,
                    onDragStart: A,
                    size: k = "small",
                    className: T,
                    inputClassName: B,
                    disabled: F,
                    readonly: U,
                    containerTabIndex: H,
                    startSlot: Z,
                    endSlot: j,
                    reference: V,
                    containerReference: $,
                    onContainerFocus: G,
                    dataQaId: K,
                    ...q
                } = e, Q = (0, a.filterProps)(q, w), J = { ...(0, a.filterAriaProps)(q),
                    ...(0, a.filterDataProps)(q),
                    id: t,
                    title: n,
                    role: o,
                    tabIndex: l,
                    placeholder: u,
                    name: c,
                    type: d,
                    value: f,
                    defaultValue: p,
                    draggable: g,
                    autoComplete: y,
                    autoFocus: _,
                    autoCapitalize: C,
                    autoCorrect: b,
                    maxLength: E,
                    min: R,
                    max: S,
                    step: x,
                    pattern: D,
                    inputMode: P,
                    onSelect: N,
                    onFocus: L,
                    onBlur: I,
                    onKeyDown: O,
                    onKeyUp: W,
                    onKeyPress: M,
                    onChange: z,
                    onDragStart: A
                };
                return r.createElement(h.ControlSkeleton, { ...Q,
                    disabled: F,
                    readonly: U,
                    tabIndex: H,
                    className: s()(v().container, T),
                    size: k,
                    ref: $,
                    onFocus: G,
                    startSlot: Z,
                    middleSlot: r.createElement(m.MiddleSlot, null, r.createElement("input", { ...J,
                        className: s()(v().input, v()[`size-${k}`], B, Z && v()["with-start-slot"], j && v()["with-end-slot"]),
                        disabled: F,
                        readOnly: U,
                        ref: V,
                        "data-qa-id": (0, i.dataQaIds)("ui-lib-Input-input", K)
                    })),
                    endSlot: j,
                    "data-qa-id": "ui-lib-Input"
                })
            }

            function _(e) {
                e = (0, d.useControl)(e);
                const {
                    disabled: t,
                    autoSelectOnFocus: n,
                    tabIndex: o = 0,
                    onFocus: s,
                    onBlur: i,
                    reference: a,
                    containerReference: h = null,
                    dataQaId: m
                } = e, g = (0, r.useRef)(null), v = (0,
                    r.useRef)(null), [w, _] = (0, f.useFocus)(), C = t ? void 0 : w ? -1 : o, b = t ? void 0 : w ? o : -1, {
                    isMouseDown: E,
                    handleMouseDown: R,
                    handleMouseUp: S
                } = (0, p.useIsMouseDown)(), x = (0, l.createSafeMulticastEventHandler)(_.onFocus, (function(e) {
                    n && !E.current && (0, u.selectAllContent)(e.currentTarget)
                }), s), D = (0, l.createSafeMulticastEventHandler)(_.onBlur, i), P = (0, r.useCallback)((e => {
                    g.current = e, a && ("function" == typeof a && a(e), "object" == typeof a && (a.current = e))
                }), [g, a]);
                return r.createElement(y, { ...e,
                    isFocused: w,
                    containerTabIndex: C,
                    tabIndex: b,
                    onContainerFocus: function(e) {
                        v.current === e.target && null !== g.current && g.current.focus()
                    },
                    onFocus: x,
                    onBlur: D,
                    reference: P,
                    containerReference: (0, c.useMergedRefs)([v, h]),
                    onMouseDown: R,
                    onMouseUp: S,
                    dataQaId: m
                })
            }
        },
        207357: (e, t, n) => {
            "use strict";
            n.d(t, {
                useControl: () => s
            });
            var r = n(763341),
                o = n(405964);

            function s(e) {
                const {
                    onFocus: t,
                    onBlur: n,
                    intent: s,
                    highlight: i,
                    disabled: a
                } = e, [l, u] = (0, o.useFocus)(void 0, a), c = (0, r.createSafeMulticastEventHandler)(a ? void 0 : u.onFocus, t), d = (0, r.createSafeMulticastEventHandler)(a ? void 0 : u.onBlur, n);
                return { ...e,
                    intent: s || (l ? "primary" : "default"),
                    highlight: i ? ? l,
                    onFocus: c,
                    onBlur: d
                }
            }
        },
        405964: (e, t, n) => {
            "use strict";
            n.d(t, {
                useFocus: () => o
            });
            var r = n(50959);

            function o(e, t) {
                const [n, o] = (0, r.useState)(!1);
                (0, r.useEffect)((() => {
                    t && n && o(!1)
                }), [t, n]);
                const s = {
                    onFocus: (0, r.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || o(!0)
                    }), [e]),
                    onBlur: (0, r.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || o(!1)
                    }), [e])
                };
                return [n, s]
            }
        },
        633750: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsMouseDown: () => o
            });
            var r = n(50959);

            function o() {
                const e = (0, r.useRef)(!1),
                    t = (0, r.useCallback)((() => {
                        e.current = !0
                    }), [e]),
                    n = (0, r.useCallback)((() => {
                        e.current = !1
                    }), [e]);
                return {
                    isMouseDown: e,
                    handleMouseDown: t,
                    handleMouseUp: n
                }
            }
        },
        774218: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsomorphicLayoutEffect: () => o
            });
            var r = n(50959);

            function o(e, t) {
                ("undefined" == typeof window ? r.useEffect : r.useLayoutEffect)(e, t)
            }
        },
        662929: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMergedRefs: () => s
            });
            var r = n(50959),
                o = n(551080);

            function s(e) {
                return (0, r.useCallback)((0, o.mergeRefs)(e), e)
            }
        },
        940194: (e, t, n) => {
            "use strict";

            function r(e, t, n, r, o) {
                function s(o) {
                    if (e > o.timeStamp) return;
                    const s = o.target;
                    void 0 !== n && null !== t && null !== s && s.ownerDocument === r && (t.contains(s) || n(o))
                }
                return o.click && r.addEventListener("click", s, !1), o.mouseDown && r.addEventListener("mousedown", s, !1), o.touchEnd && r.addEventListener("touchend", s, !1), o.touchStart && r.addEventListener("touchstart", s, !1), () => {
                    r.removeEventListener("click", s, !1), r.removeEventListener("mousedown", s, !1), r.removeEventListener("touchend", s, !1), r.removeEventListener("touchstart", s, !1)
                }
            }
            n.d(t, {
                addOutsideEventListener: () => r
            })
        },
        853970: (e, t, n) => {
            "use strict";
            n.d(t, {
                useOutsideEvent: () => r.useOutsideEvent
            });
            var r = n(31241)
        },
        31241: (e, t, n) => {
            "use strict";
            n.d(t, {
                useOutsideEvent: () => i
            });
            var r = n(50959),
                o = n(774218),
                s = n(940194);

            function i(e) {
                const {
                    click: t,
                    mouseDown: n,
                    touchEnd: i,
                    touchStart: a,
                    handler: l,
                    reference: u
                } = e, c = (0, r.useRef)(null), d = (0, r.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, o.useIsomorphicLayoutEffect)((() => {
                    const e = {
                            click: t,
                            mouseDown: n,
                            touchEnd: i,
                            touchStart: a
                        },
                        r = u ? u.current : c.current;
                    return (0, s.addOutsideEventListener)(d.current, r, l, document, e)
                }), [t, n, i, a, l]), u || c
            }
        },
        132734: (e, t, n) => {
            "use strict";
            n.d(t, {
                Icon: () => o
            });
            var r = n(50959);
            const o = r.forwardRef(((e, t) => {
                const {
                    icon: n = "",
                    title: o,
                    ariaLabel: s,
                    ariaLabelledby: i,
                    ariaHidden: a,
                    ...l
                } = e, u = !!(o || s || i);
                return r.createElement("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": s,
                    "aria-labelledby": i,
                    "aria-hidden": a || !u,
                    title: o,
                    dangerouslySetInnerHTML: {
                        __html: n
                    }
                })
            }))
        },
        79205: (e, t, n) => {
            "use strict";
            n.d(t, {
                Icon: () => r.Icon
            });
            var r = n(132734)
        },
        910958: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => r.Portal,
                PortalContext: () => r.PortalContext
            });
            var r = n(74446)
        },
        74446: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => u,
                PortalContext: () => c
            });
            var r = n(50959),
                o = n(632227),
                s = n(925931),
                i = n(351290),
                a = n(593110),
                l = n(474647);
            class u extends r.PureComponent {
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
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), o.createPortal(r.createElement(c.Provider, {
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
            u.contextType = l.SlotContext;
            const c = r.createContext(null)
        },
        474647: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => r.Slot,
                SlotContext: () => r.SlotContext
            });
            var r = n(581585)
        },
        581585: (e, t, n) => {
            "use strict";
            n.d(t, {
                Slot: () => o,
                SlotContext: () => s
            });
            var r = n(50959);
            class o extends r.Component {
                shouldComponentUpdate() {
                    return !1
                }
                render() {
                    return r.createElement("div", {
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
            const s = r.createContext(null)
        },
        8626: (e, t, n) => {
            "use strict";

            function r(e) {
                return s(e, i)
            }

            function o(e) {
                return s(e, a)
            }

            function s(e, t) {
                const n = Object.entries(e).filter(t),
                    r = {};
                for (const [e, t] of n) r[e] = t;
                return r
            }

            function i(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function a(e) {
                return 0 === e[0].indexOf("aria-")
            }
            n.d(t, {
                filterAriaProps: () => o,
                filterDataProps: () => r,
                filterProps: () => s,
                isAriaAttribute: () => a,
                isDataAttribute: () => i
            })
        },
        89317: (e, t, n) => {
            "use strict";
            n.d(t, {
                dataQaIds: () => o
            });
            var r = n(147975);

            function o(e, t) {
                return [e, t].filter(r.isExistent).join(" ")
            }
        },
        151057: (e, t, n) => {
            "use strict";

            function r(e) {
                null !== e && e.setSelectionRange(0, e.value.length)
            }
            n.d(t, {
                selectAllContent: () => r
            })
        },
        551080: (e, t, n) => {
            "use strict";

            function r(e) {
                return t => {
                    e.forEach((e => {
                        "function" == typeof e ? e(t) : null != e && (e.current = t)
                    }))
                }
            }

            function o(e) {
                return r([e])
            }
            n.d(t, {
                isomorphicRef: () => o,
                mergeRefs: () => r
            })
        },
        58407: (e, t, n) => {
            "use strict";
            n.d(t, {
                OutsideEvent: () => o
            });
            var r = n(853970);

            function o(e) {
                const {
                    children: t,
                    ...n
                } = e;
                return t((0, r.useOutsideEvent)(n))
            }
        },
        351290: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlapManager: () => i,
                getRootOverlapManager: () => l
            });
            var r = n(650151),
                o = n(593110);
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
                    const r = this._document.createElement("div");
                    if (r.style.position = t.position, r.style.zIndex = this._index.toString(), r.dataset.id = e, void 0 !== t.index) {
                        const e = this._container.childNodes.length;
                        if (t.index >= e) this._container.appendChild(r);
                        else if (t.index <= 0) this._container.insertBefore(r, this._container.firstChild);
                        else {
                            const e = this._container.childNodes[t.index];
                            this._container.insertBefore(r, e)
                        }
                    } else "reverse" === t.direction ? this._container.insertBefore(r, this._container.firstChild) : this._container.appendChild(r);
                    return this._windows.set(e, r), ++this._index, r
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
                            e.hasAttribute(o.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(o.FOCUS_TRAP_DATA_ATTRIBUTE, e === t ? "true" : "false")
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
                if (null !== t) return (0, r.ensureDefined)(a.get(t)); {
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

            function r(...e) {
                return t => {
                    for (const n of e) void 0 !== n && n(t)
                }
            }
            n.d(t, {
                createSafeMulticastEventHandler: () => r
            })
        },
        147975: (e, t, n) => {
            "use strict";

            function r(e) {
                return null != e
            }
            n.d(t, {
                isExistent: () => r
            })
        },
        531327: (e, t, n) => {
            "use strict";

            function r(e) {
                return o() ? 0 : s() ? 45 : Math.min(Math.max(e, 45), 450)
            }
            n.d(t, {
                getWidgetBarPadding: () => r
            });
            const o = () => !window.matchMedia("(min-width: 768px)").matches,
                s = () => !window.matchMedia("(min-width: 1280px)").matches
        },
        575658: (e, t, n) => {
            "use strict";
            n.d(t, {
                setFixedBodyState: () => a
            });
            var r = n(76107),
                o = n(531327);
            let s = 0,
                i = !1;

            function a(e) {
                const {
                    body: t
                } = document, n = t.querySelector(".widgetbar-wrap");
                if (e && 1 == ++s) {
                    const e = (0, r.getCSSProperty)(t, "overflow"),
                        o = (0, r.getCSSPropertyNumericValue)(t, "padding-right");
                    "hidden" !== e.toLowerCase() && t.scrollHeight > t.offsetHeight && ((0, r.setStyle)(n, "right", `${(0,r.getScrollbarWidth)()}px`), t.style.paddingRight = `${o+(0,r.getScrollbarWidth)()}px`, i = !0), t.classList.add("i-no-scroll")
                } else if (!e && s > 0 && 0 == --s && (t.classList.remove("i-no-scroll"), i)) {
                    (0, r.setStyle)(n, "right", "0px");
                    let e = 0;
                    e = n ? (0, o.getWidgetBarPadding)((0, r.getContentWidth)(n)) : 0, t.scrollHeight <= t.clientHeight && (e -= (0, r.getScrollbarWidth)()), t.style.paddingRight = (e < 0 ? 0 : e) + "px", i = !1
                }
            }
        },
        687341: (e, t, n) => {
            "use strict";
            n.d(t, {
                createReactRoot: () => d
            });
            var r = n(50959),
                o = n(632227),
                s = n(904237),
                i = n(883522),
                a = n(314802),
                l = n(969680);
            const u = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function c(e) {
                const [t] = (0, r.useState)({
                    isOnMobileAppPage: e => (0, a.isOnMobileAppPage)(u[e]),
                    isRtl: (0, l.isRtl)(),
                    locale: window.locale
                });
                return r.createElement(i.AppContext.Provider, {
                    value: t
                }, e.children)
            }

            function d(e, t, n = "legacy") {
                const i = r.createElement(c, null, e);
                if ("modern" === n) {
                    const e = (0, s.createRoot)(t);
                    return e.render(i), {
                        render(t) {
                            e.render(r.createElement(c, null, t))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return o.render(i, t), {
                    render(e) {
                        o.render(r.createElement(c, null, e), t)
                    },
                    unmount() {
                        o.unmountComponentAtNode(t)
                    }
                }
            }
        },
        322654: (e, t, n) => {
            "use strict";
            n.d(t, {
                DialogsOpenerManager: () => r,
                dialogsOpenerManager: () => o
            });
            class r {
                constructor() {
                    this._storage = new Map
                }
                setAsOpened(e, t) {
                    this._storage.set(e, t)
                }
                setAsClosed(e) {
                    this._storage.delete(e)
                }
                isOpened(e) {
                    return this._storage.has(e)
                }
                getDialogPayload(e) {
                    return this._storage.get(e)
                }
            }
            const o = new r
        },
        368337: (e, t, n) => {
            "use strict";
            n.d(t, {
                makeOverlapable: () => s
            });
            var r = n(50959),
                o = n(707533);

            function s(e, t) {
                return class extends r.PureComponent {
                    render() {
                        const {
                            isOpened: n,
                            root: s
                        } = this.props;
                        if (!n) return null;
                        const i = r.createElement(e, { ...this.props,
                            ref: this.props.componentRef,
                            zIndex: 150
                        });
                        return "parent" === s ? i : r.createElement(o.Portal, {
                            shouldTrapFocus: t
                        }, i)
                    }
                }
            }
        },
        707533: (e, t, n) => {
            "use strict";
            n.d(t, {
                Portal: () => r.Portal,
                PortalContext: () => r.PortalContext
            });
            var r = n(910958)
        },
        12173: (e, t, n) => {
            "use strict";
            n.d(t, {
                TooltipWidget: () => c,
                TooltipWizard: () => u
            });
            var r = n(50959),
                o = n(497754),
                s = n(79205),
                i = n(707533),
                a = n(333765),
                l = n(743970);
            class u extends r.PureComponent {
                render() {
                    const {
                        children: e,
                        popperChildrenProps: t,
                        onClose: n,
                        reference: s,
                        containerClassName: a,
                        arrowClassName: u,
                        role: d
                    } = this.props;
                    return r.createElement(i.Portal, null, r.createElement("div", {
                        ref: s
                    }, r.createElement(c, {
                        reference: t.ref,
                        style: t.style,
                        arrowClassName: o(l.arrowHolder, this._getArrowDirectionClass(), u),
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
                            return o(l["arrowHolder--after"], l["arrowHolder--after-ltr-fix"]);
                        case "top":
                            return o(l["arrowHolder--above"], l["arrowHolder--above-fix"]);
                        case "bottom":
                        case "bottom-start":
                        case "bottom-end":
                            return l["arrowHolder--below"];
                        default:
                            return o(l["arrowHolder--before"], l["arrowHolder--before-rtl-fix"])
                    }
                }
            }

            function c(e) {
                const {
                    className: t,
                    containerClassName: n,
                    contentClassName: i,
                    reference: u,
                    style: c,
                    arrow: d = !0,
                    arrowClassName: f,
                    arrowReference: p,
                    onClose: h,
                    arrowStyle: m,
                    children: g,
                    role: v,
                    ...w
                } = e;
                return r.createElement("div", { ...w,
                    className: t,
                    ref: u,
                    style: c,
                    "data-role": v
                }, d && r.createElement("div", {
                    className: f,
                    ref: p,
                    style: m
                }), r.createElement("div", {
                    className: o(l.container, n)
                }, r.createElement("div", {
                    className: o(l.content, i)
                }, g), h && r.createElement(s.Icon, {
                    className: l.closeButton,
                    icon: a,
                    onClick: h
                })))
            }
        },
        904237: (e, t, n) => {
            "use strict";
            var r = n(632227);
            t.createRoot = r.createRoot, r.hydrateRoot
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
                r = Symbol.for("react.portal"),
                o = Symbol.for("react.fragment"),
                s = Symbol.for("react.strict_mode"),
                i = Symbol.for("react.profiler"),
                a = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                u = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                f = Symbol.for("react.lazy"),
                p = Symbol.iterator;
            var h = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                m = Object.assign,
                g = {};

            function v(e, t, n) {
                this.props = e, this.context = t, this.refs = g, this.updater = n || h
            }

            function w() {}

            function y(e, t, n) {
                this.props = e, this.context = t, this.refs = g, this.updater = n || h
            }
            v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, v.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, w.prototype = v.prototype;
            var _ = y.prototype = new w;
            _.constructor = y, m(_, v.prototype), _.isPureReactComponent = !0;
            var C = Array.isArray,
                b = Object.prototype.hasOwnProperty,
                E = {
                    current: null
                },
                R = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function S(e, t, r) {
                var o, s = {},
                    i = null,
                    a = null;
                if (null != t)
                    for (o in void 0 !== t.ref && (a = t.ref), void 0 !== t.key && (i = "" + t.key), t) b.call(t, o) && !R.hasOwnProperty(o) && (s[o] = t[o]);
                var l = arguments.length - 2;
                if (1 === l) s.children = r;
                else if (1 < l) {
                    for (var u = Array(l), c = 0; c < l; c++) u[c] = arguments[c + 2];
                    s.children = u
                }
                if (e && e.defaultProps)
                    for (o in l = e.defaultProps) void 0 === s[o] && (s[o] = l[o]);
                return {
                    $$typeof: n,
                    type: e,
                    key: i,
                    ref: a,
                    props: s,
                    _owner: E.current
                }
            }

            function x(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var D = /\/+/g;

            function P(e, t) {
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

            function N(e, t, o, s, i) {
                var a = typeof e;
                "undefined" !== a && "boolean" !== a || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (a) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case r:
                                l = !0
                        }
                }
                if (l) return i = i(l = e), e = "" === s ? "." + P(l, 0) : s, C(i) ? (o = "", null != e && (o = e.replace(D, "$&/") + "/"), N(i, t, o, "", (function(e) {
                    return e
                }))) : null != i && (x(i) && (i = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(i, o + (!i.key || l && l.key === i.key ? "" : ("" + i.key).replace(D, "$&/") + "/") + e)), t.push(i)), 1;
                if (l = 0, s = "" === s ? "." : s + ":", C(e))
                    for (var u = 0; u < e.length; u++) {
                        var c = s + P(a = e[u], u);
                        l += N(a, t, o, c, i)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = p && e[p] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e), u = 0; !(a = e.next()).done;) l += N(a = a.value, t, o, c = s + P(a, u++), i);
                    else if ("object" === a) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function L(e, t, n) {
                if (null == e) return e;
                var r = [],
                    o = 0;
                return N(e, r, "", "", (function(e) {
                    return t.call(n, e, o++)
                })), r
            }

            function I(e) {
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
            var O = {
                    current: null
                },
                W = {
                    transition: null
                },
                M = {
                    ReactCurrentDispatcher: O,
                    ReactCurrentBatchConfig: W,
                    ReactCurrentOwner: E
                };
            t.Children = {
                map: L,
                forEach: function(e, t, n) {
                    L(e, (function() {
                        t.apply(this, arguments)
                    }), n)
                },
                count: function(e) {
                    var t = 0;
                    return L(e, (function() {
                        t++
                    })), t
                },
                toArray: function(e) {
                    return L(e, (function(e) {
                        return e
                    })) || []
                },
                only: function(e) {
                    if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = v, t.Fragment = o, t.Profiler = i, t.PureComponent = y, t.StrictMode = s, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = M, t.cloneElement = function(e, t, r) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var o = m({}, e.props),
                    s = e.key,
                    i = e.ref,
                    a = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (i = t.ref, a = E.current), void 0 !== t.key && (s = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (u in t) b.call(t, u) && !R.hasOwnProperty(u) && (o[u] = void 0 === t[u] && void 0 !== l ? l[u] : t[u])
                }
                var u = arguments.length - 2;
                if (1 === u) o.children = r;
                else if (1 < u) {
                    l = Array(u);
                    for (var c = 0; c < u; c++) l[c] = arguments[c + 2];
                    o.children = l
                }
                return {
                    $$typeof: n,
                    type: e.type,
                    key: s,
                    ref: i,
                    props: o,
                    _owner: a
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
                        $$typeof: a,
                        _context: e
                    },
                    e.Consumer = e
            }, t.createElement = S, t.createFactory = function(e) {
                var t = S.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: u,
                    render: e
                }
            }, t.isValidElement = x, t.lazy = function(e) {
                return {
                    $$typeof: f,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: I
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: d,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = W.transition;
                W.transition = {};
                try {
                    e()
                } finally {
                    W.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return O.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return O.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return O.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return O.current.useEffect(e, t)
            }, t.useId = function() {
                return O.current.useId()
            }, t.useImperativeHandle = function(e, t, n) {
                return O.current.useImperativeHandle(e, t, n)
            }, t.useInsertionEffect = function(e, t) {
                return O.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return O.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return O.current.useMemo(e, t)
            }, t.useReducer = function(e, t, n) {
                return O.current.useReducer(e, t, n)
            }, t.useRef = function(e) {
                return O.current.useRef(e)
            }, t.useState = function(e) {
                return O.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, n) {
                return O.current.useSyncExternalStore(e, t, n)
            }, t.useTransition = function() {
                return O.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, n) => {
            "use strict";
            e.exports = n(695257)
        },
        320990: e => {
            e.exports = {
                dialog: "dialog-UGdC69sw",
                dialogInner: "dialogInner-UGdC69sw",
                titleWrapper: "titleWrapper-UGdC69sw",
                title: "title-UGdC69sw",
                infoHint: "infoHint-UGdC69sw",
                form: "form-UGdC69sw",
                inputWrapper: "inputWrapper-UGdC69sw",
                input: "input-UGdC69sw",
                hint: "hint-UGdC69sw",
                error: "error-UGdC69sw"
            }
        },
        116158: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                showChangeIntervalDialog: () => E
            });
            var r = n(50959),
                o = n(497754),
                s = n.n(o),
                i = n(444372),
                a = n(521040),
                l = n(582976),
                u = n(167653),
                c = n(62526),
                d = n(79205),
                f = n(785508);
            const p = i.t(null, void 0, n(279290)),
                h = i.t(null, void 0, n(696941));

            function m(e) {
                const {
                    className: t,
                    isSecondsEnabled: n
                } = e;
                return r.createElement(d.Icon, {
                    icon: f,
                    className: s()("apply-common-tooltip", t),
                    title: n ? h : p
                })
            }
            var g = n(64262),
                v = n(477786);
            var w = n(320990);
            const y = 8;

            function _(e) {
                const {
                    initVal: t,
                    selectOnInit: o,
                    onClose: d
                } = e, f = (0, r.useRef)(null), [p, h] = (0, r.useState)(t.toUpperCase()), _ = (0, r.useMemo)((() => v.Interval.parse(p)), [p]), C = function(e, t) {
                    return (0, r.useMemo)((() => {
                        if (!t.isValid() || !(0, g.intervalIsSupported)(e)) return !1;
                        const n = v.Interval.normalize(e);
                        return null !== n && (0, g.isResolutionMultiplierValid)(n)
                    }), [e, t])
                }(p, _), b = (0, r.useMemo)((() => {
                    if (!C) return null;
                    return (0, g.getTranslatedResolutionModel)(_.value()).hint
                }), [C, _]);
                return (0, r.useLayoutEffect)((() => {
                    o ? f.current ? .select() : f.current ? .focus()
                }), [o]), r.createElement(c.PopupDialog, {
                    className: w.dialog,
                    "data-dialog-name": "change-interval-dialog",
                    isOpened: !0,
                    onClickOutside: d,
                    onFocus: function() {
                        f.current ? .focus()
                    },
                    onKeyDown: function(e) {
                        27 === e.keyCode && d ? .()
                    }
                }, r.createElement("div", {
                    className: w.dialogInner
                }, r.createElement("div", {
                    className: w.titleWrapper
                }, r.createElement("div", {
                    className: w.title
                }, i.t(null, void 0, n(102569))), r.createElement(m, {
                    className: w.infoHint,
                    isSecondsEnabled: (0, g.isSecondsEnabled)()
                })), r.createElement("form", {
                    className: w.form,
                    onSubmit: function(e) {
                        e.preventDefault();
                        const t = u.linking.interval.value(),
                            n = v.Interval.normalize(p);
                        n && t !== n && C && u.linking.interval.setValue(n);
                        d ? .()
                    }
                }, r.createElement(a.InputControl, {
                    className: s()(w.inputWrapper, l.InputClasses.FontSizeLarge),
                    inputClassName: w.input,
                    type: "text",
                    size: "large",
                    reference: f,
                    value: p,
                    maxLength: y,
                    intent: C ? void 0 : "danger",
                    onChange: function(e) {
                        const {
                            value: t
                        } = e.target;
                        h(t.toUpperCase())
                    }
                })), C ? r.createElement("div", {
                    className: w.hint
                }, b) : r.createElement("div", {
                    className: s()(w.hint, w.error)
                }, i.t(null, void 0, n(787859)))))
            }
            var C = n(322654),
                b = n(687341);

            function E(e) {
                if (C.dialogsOpenerManager.isOpened("ChangeIntervalDialog") || C.dialogsOpenerManager.isOpened("SymbolSearch")) return;
                const t = document.createElement("div"),
                    {
                        initVal: n,
                        selectOnInit: o,
                        onClose: s
                    } = e,
                    i = r.createElement(_, {
                        initVal: n,
                        selectOnInit: o,
                        onClose: function() {
                            a.unmount(), C.dialogsOpenerManager.setAsClosed("ChangeIntervalDialog"), s ? .()
                        }
                    }),
                    a = (0, b.createReactRoot)(i, t);
                C.dialogsOpenerManager.setAsOpened("ChangeIntervalDialog")
            }
        },
        113658: (e, t, n) => {
            "use strict";
            n.d(t, {
                DialogEventDispatcher: () => i
            });
            var r = n(735566),
                o = n(623213);
            const s = (0, r.getLogger)("DialogEventDispatcher");
            class i {
                constructor() {
                    this._openSessionId = null
                }
                dispatch(e) {
                    if ("dialog-open" === e) {
                        if (null !== this._openSessionId) return void s.logError("Multiple calls to open dialog");
                        this._openSessionId = (0, o.randomHash)()
                    }
                    null !== this._openSessionId ? (window.dispatchEvent(new CustomEvent(e, {
                        bubbles: !0,
                        detail: {
                            dialogSessionId: this._openSessionId
                        }
                    })), "dialog-close" === e && (this._openSessionId = null)) : s.logError("Empty open dialog session id")
                }
            }
        },
        991336: (e, t, n) => {
            "use strict";
            n.d(t, {
                EmbedViewportDimensionsProvider: () => o
            });
            var r = n(931924);
            class o {
                constructor() {
                    this._data = null, this._messageReceiver = null
                }
                startListening() {
                    this._messageReceiver || (this._messageReceiver = e => {
                        if (e.data) try {
                            const t = JSON.parse(e.data);
                            "set-embed-resizer-overrides" === t.event && (this._data = t.edges)
                        } catch {}
                    }, this._addMessageListener())
                }
                destroy() {
                    this._removeMessageListener()
                }
                data() {
                    return this._data
                }
                static getInstance() {
                    return this._instance || (this._instance = new o), this._instance
                }
                _addMessageListener() {
                    this._messageReceiver && window.addEventListener("message", this._messageReceiver)
                }
                _removeMessageListener() {
                    this._messageReceiver && window.removeEventListener("message", this._messageReceiver), this._messageReceiver = null
                }
            }
            r.enabled("embed_resizer_overrides") && o.getInstance().startListening()
        },
        333765: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><path fill="currentColor" d="M9.707 9l4.647-4.646-.707-.708L9 8.293 4.354 3.646l-.708.708L8.293 9l-4.647 4.646.708.708L9 9.707l4.646 4.647.708-.707L9.707 9z"/></svg>'
        },
        785508: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M8 8.5h1.5V14"/><circle fill="currentColor" cx="9" cy="5" r="1"/><path stroke="currentColor" d="M16.5 9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z"/></svg>'
        },
        925931: (e, t, n) => {
            "use strict";
            n.d(t, {
                nanoid: () => r
            });
            let r = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce(((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_"), "")
        }
    }
]);