(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [20139, 75514], {
        497754: (e, t) => {
            var r;
            ! function() {
                "use strict";
                var o = {}.hasOwnProperty;

                function n() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var r = arguments[t];
                        if (r) {
                            var a = typeof r;
                            if ("string" === a || "number" === a) e.push(r);
                            else if (Array.isArray(r) && r.length) {
                                var i = n.apply(null, r);
                                i && e.push(i)
                            } else if ("object" === a)
                                for (var s in r) o.call(r, s) && r[s] && e.push(s)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (n.default = n, e.exports = n) : void 0 === (r = function() {
                    return n
                }.apply(t, [])) || (e.exports = r)
            }()
        },
        411985: e => {
            e.exports = {
                pills: "pills-PVWoXu5j",
                primary: "primary-PVWoXu5j",
                gray: "gray-PVWoXu5j",
                selected: "selected-PVWoXu5j",
                grouped: "grouped-PVWoXu5j",
                active: "active-PVWoXu5j",
                disableActiveOnTouch: "disableActiveOnTouch-PVWoXu5j",
                disableActiveStateStyles: "disableActiveStateStyles-PVWoXu5j",
                withGrouped: "withGrouped-PVWoXu5j",
                "quiet-primary": "quiet-primary-PVWoXu5j",
                green: "green-PVWoXu5j",
                red: "red-PVWoXu5j",
                blue: "blue-PVWoXu5j",
                secondary: "secondary-PVWoXu5j",
                ghost: "ghost-PVWoXu5j"
            }
        },
        778457: e => {
            e.exports = {
                lightButton: "lightButton-bYDQcOkp",
                link: "link-bYDQcOkp",
                ltr: "ltr-bYDQcOkp",
                rtl: "rtl-bYDQcOkp",
                "typography-regular16px": "typography-regular16px-bYDQcOkp",
                "typography-medium16px": "typography-medium16px-bYDQcOkp",
                "typography-regular14px": "typography-regular14px-bYDQcOkp",
                "typography-semibold14px": "typography-semibold14px-bYDQcOkp",
                "typography-semibold16px": "typography-semibold16px-bYDQcOkp",
                content: "content-bYDQcOkp",
                visuallyHidden: "visuallyHidden-bYDQcOkp",
                nowrap: "nowrap-bYDQcOkp",
                ellipsisContainer: "ellipsisContainer-bYDQcOkp",
                textWrapContainer: "textWrapContainer-bYDQcOkp",
                textWrapWithEllipsis: "textWrapWithEllipsis-bYDQcOkp",
                slot: "slot-bYDQcOkp",
                caret: "caret-bYDQcOkp",
                activeCaret: "activeCaret-bYDQcOkp",
                xsmall: "xsmall-bYDQcOkp",
                withStartSlot: "withStartSlot-bYDQcOkp",
                withEndSlot: "withEndSlot-bYDQcOkp",
                noContent: "noContent-bYDQcOkp",
                wrap: "wrap-bYDQcOkp",
                small: "small-bYDQcOkp",
                medium: "medium-bYDQcOkp"
            }
        },
        602385: e => {
            e.exports = {
                errorCard: "errorCard-S9sXvhAu",
                errorCard__icon: "errorCard__icon-S9sXvhAu",
                errorCard_size_big: "errorCard_size_big-S9sXvhAu",
                errorCard__message: "errorCard__message-S9sXvhAu",
                errorCard_limitWidth: "errorCard_limitWidth-S9sXvhAu",
                errorCard__link: "errorCard__link-S9sXvhAu",
                errorCard__buttons: "errorCard__buttons-S9sXvhAu",
                errorCardRendererContainer: "errorCardRendererContainer-S9sXvhAu",
                errorCardButton: "errorCardButton-S9sXvhAu"
            }
        },
        87745: (e, t, r) => {
            "use strict";

            function o(e, t) {
                return t || null == e || ("string" == typeof e || Array.isArray(e)) && 0 === e.length
            }
            r.d(t, {
                isIconOnly: () => o
            })
        },
        729926: (e, t, r) => {
            "use strict";
            r.d(t, {
                ButtonGroupContext: () => o
            });
            const o = r(50959).createContext({
                isInButtonGroup: !1,
                isGroupPrimary: !1
            })
        },
        235432: (e, t, r) => {
            "use strict";
            r.d(t, {
                ButtonGroupContext: () => o.ButtonGroupContext
            });
            var o = r(729926)
        },
        275148: (e, t, r) => {
            "use strict";
            r.d(t, {
                useLightButtonClasses: () => c
            });
            var o = r(50959),
                n = r(497754),
                a = r.n(n),
                i = r(169986),
                s = r(87745),
                l = r(301792),
                u = r(235432);
            const c = (e, t, r) => {
                const n = (0,
                        o.useContext)(i.CustomBehaviourContext),
                    {
                        className: c,
                        isSelected: p,
                        children: d,
                        showCaret: h,
                        forceDirection: f,
                        iconOnly: v,
                        color: m = "gray",
                        variant: y = "primary",
                        size: g = "medium",
                        enableActiveStateStyles: _ = n.enableActiveStateStyles,
                        typography: w,
                        isLink: C = !1,
                        textWrap: b,
                        isPills: x,
                        isActive: S,
                        startSlot: V,
                        endSlot: O
                    } = t,
                    E = e[`typography-${((e,t,r)=>{if(r){const e=r.replace(/^\D+/g,"");return t?`semibold${e}`:r}switch(e){case"xsmall":return t?"semibold14px":"regular14px";case"small":case"medium":return t?"semibold16px":"regular16px";default:return""}})(g,p||x,w||void 0)}`],
                    k = (0, o.useContext)(l.ControlGroupContext),
                    {
                        isInButtonGroup: A,
                        isGroupPrimary: L
                    } = (0, o.useContext)(u.ButtonGroupContext);
                return a()(c, e.lightButton, C && e.link, S && e.active, p && e.selected, (0, s.isIconOnly)(d, v) && e.noContent, !!V && e.withStartSlot, (h || !!O) && e.withEndSlot, r && e.withGrouped, f && e[f], e[L ? "primary" : y], e[L ? "gray" : m], e[g], E, !_ && e.disableActiveStateStyles, k.isGrouped && e.grouped, b && e.wrap, A && e.disableActiveOnTouch, x && e.pills)
            }
        },
        203323: (e, t, r) => {
            "use strict";
            r.d(t, {
                LightButtonContent: () => h
            });
            var o = r(50959),
                n = r(497754),
                a = r.n(n),
                i = r(843085),
                s = r(87745),
                l = r(79205),
                u = r(602948),
                c = r(778457),
                p = r.n(c);
            const d = e => o.createElement(l.Icon, {
                className: a()(p().caret, e && p().activeCaret),
                icon: u
            });

            function h(e) {
                const {
                    showCaret: t,
                    iconOnly: r,
                    ellipsis: n = !0,
                    textWrap: l,
                    tooltipText: u,
                    children: c,
                    endSlot: h,
                    startSlot: f,
                    isActiveCaret: v
                } = e;
                [h, t].filter((e => !!e));
                return o.createElement(o.Fragment, null, f && o.createElement("span", {
                    className: a()(p().slot, p().startSlot)
                }, f), !(0, s.isIconOnly)(c, r) && o.createElement("span", {
                    className: a()(p().content, !l && p().nowrap, "apply-overflow-tooltip", "apply-overflow-tooltip--check-children-recursively", "apply-overflow-tooltip--allow-text"),
                    "data-overflow-tooltip-text": u ? ? (0, i.getTextForTooltip)(c)
                }, l || n ? o.createElement(o.Fragment, null, o.createElement("span", {
                    className: a()(!l && n && p().ellipsisContainer, l && p().textWrapContainer, l && n && p().textWrapWithEllipsis)
                }, c), o.createElement("span", {
                    className: p().visuallyHidden,
                    "aria-hidden": !0
                }, c)) : o.createElement(o.Fragment, null, c, o.createElement("span", {
                    className: p().visuallyHidden,
                    "aria-hidden": !0
                }, c))), h && o.createElement("span", {
                    className: a()(p().slot, p().endSlot)
                }, h), t && d(v))
            }
        },
        25e3: (e, t, r) => {
            "use strict";
            r.d(t, {
                LightButton: () => p
            });
            var o = r(50959),
                n = r(301792),
                a = r(275148),
                i = r(203323),
                s = r(778457),
                l = r.n(s),
                u = r(411985),
                c = r.n(u);

            function p(e) {
                const {
                    isGrouped: t
                } = o.useContext(n.ControlGroupContext), {
                    reference: r,
                    className: s,
                    isSelected: u,
                    children: p,
                    iconOnly: d,
                    ellipsis: h,
                    showCaret: f,
                    forceDirection: v,
                    endSlot: m,
                    startSlot: y,
                    color: g,
                    variant: _,
                    size: w,
                    enableActiveStateStyles: C,
                    typography: b,
                    textWrap: x = !1,
                    maxLines: S,
                    style: V = {},
                    isPills: O,
                    isActive: E,
                    tooltipText: k,
                    role: A,
                    ...L
                } = e, D = x ? S ? ? 2 : 1, H = D > 0 ? { ...V,
                    "--ui-lib-light-button-content-max-lines": D
                } : V;
                return o.createElement("button", { ...L,
                    className: (0, a.useLightButtonClasses)({ ...c(),
                        ...l()
                    }, {
                        className: s,
                        isSelected: u,
                        children: p,
                        iconOnly: d,
                        showCaret: f,
                        forceDirection: v,
                        endSlot: m,
                        startSlot: y,
                        color: g,
                        variant: _,
                        size: w,
                        enableActiveStateStyles: C,
                        typography: b,
                        textWrap: x,
                        isPills: O,
                        isActive: E
                    }, t),
                    ref: r,
                    style: H,
                    role: A
                }, o.createElement(i.LightButtonContent, {
                    showCaret: f,
                    isActiveCaret: f && (O || E || u),
                    iconOnly: d,
                    ellipsis: h,
                    textWrap: x,
                    tooltipText: k,
                    endSlot: m,
                    startSlot: y
                }, p))
            }
        },
        301792: (e, t, r) => {
            "use strict";
            r.d(t, {
                ControlGroupContext: () => a,
                defaultCellState: () => n
            });
            var o = r(50959);
            const n = {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                },
                a = o.createContext({
                    isGrouped: !1,
                    cellState: n
                })
        },
        465201: (e, t, r) => {
            "use strict";
            r.d(t, {
                CustomBehaviourContext: () => o
            });
            const o = (0, r(50959).createContext)({
                enableActiveStateStyles: !0
            });
            o.displayName = "CustomBehaviourContext"
        },
        169986: (e, t, r) => {
            "use strict";
            r.d(t, {
                CustomBehaviourContext: () => o.CustomBehaviourContext,
                presetDefault: () => n.presetDefault,
                presetPlatform: () => n.presetPlatform
            });
            var o = r(465201),
                n = r(741083)
        },
        741083: (e, t, r) => {
            "use strict";
            r.d(t, {
                presetDefault: () => o,
                presetPlatform: () => n
            });
            const o = {
                    enableActiveStateStyles: !0
                },
                n = {
                    enableActiveStateStyles: !1
                }
        },
        132734: (e, t, r) => {
            "use strict";
            r.d(t, {
                Icon: () => n
            });
            var o = r(50959);
            const n = o.forwardRef(((e, t) => {
                const {
                    icon: r = "",
                    title: n,
                    ariaLabel: a,
                    ariaLabelledby: i,
                    ariaHidden: s,
                    ...l
                } = e, u = !!(n || a || i);
                return o.createElement("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": a,
                    "aria-labelledby": i,
                    "aria-hidden": s || !u,
                    title: n,
                    dangerouslySetInnerHTML: {
                        __html: r
                    }
                })
            }))
        },
        79205: (e, t, r) => {
            "use strict";
            r.d(t, {
                Icon: () => o.Icon
            });
            var o = r(132734)
        },
        843085: (e, t, r) => {
            "use strict";
            r.d(t, {
                getTextForTooltip: () => i
            });
            var o = r(50959);
            const n = e => (0, o.isValidElement)(e) && Boolean(e.props.children),
                a = (e, t = !0) => null == e || "boolean" == typeof e || "{}" === JSON.stringify(e) ? "" : e.toString() + (t ? " " : ""),
                i = e => Array.isArray(e) || (0, o.isValidElement)(e) ? o.Children.toArray(e).reduce(((e, t) => {
                    let r = "";
                    return r = (0, o.isValidElement)(t) && n(t) ? i(t.props.children) : (0, o.isValidElement)(t) && !n(t) ? "" : a(t), e.concat(r)
                }), "").trim() : a(e, !1)
        },
        254543: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                ErrorCard: () => k,
                ErrorCardRenderer: () => L,
                ResizableErrorCard: () => A
            });
            var o = r(50959),
                n = r(632227),
                a = r(920057),
                i = r(497754),
                s = r.n(i),
                l = r(79205),
                u = r(25e3),
                c = r(444372),
                p = r(931924),
                d = r(229540),
                h = r(911425),
                f = r(178080),
                v = r(779035),
                m = r(244645),
                y = r(177678),
                g = r(825957),
                _ = r(144329),
                w = r(225584),
                C = r(125226),
                b = r(342629),
                x = r(31221),
                S = r(602385);
            const V = {
                    ghost: {
                        1: (0, p.enabled)("hide_image_invalid_symbol") ? void 0 : d,
                        2: (0, p.enabled)("hide_image_invalid_symbol") ? void 0 : h
                    },
                    attention: {
                        1: f,
                        2: v
                    },
                    "stop-hand": {
                        1: _,
                        2: w
                    },
                    "unsupported-resolution": {
                        1: m,
                        2: y
                    }
                },
                O = (0, C.isFeatureEnabled)("new_error_card_icons"),
                E = new Set(["en", "gb", "de_DE", "fr", "es", "it", "pl", "ja"]);
            const k = o.forwardRef(((e, t) => {
                const {
                    icon: n,
                    message: a,
                    size: i = 1,
                    rawHtml: p = !1,
                    doNotLimitWidth: d,
                    solutionId: h,
                    buttons: f
                } = e, v = o.useMemo((() => n && function(e, t) {
                    if (0 !== t) return O && "ghost" === e && E.has(window.locale) ? 1 === t ? b : x : V[e][t]
                }(n, i)), [n, i]), m = 2 === i ? "medium" : "xsmall", y = f ? f.map((e => o.createElement(u.LightButton, {
                    onClick: e.onClick,
                    className: S.errorCardButton,
                    size: m,
                    key: e.name
                }, e.name))) : null;
                return o.createElement("div", {
                    ref: t,
                    className: s()(S.errorCard, 2 === i && S.errorCard_size_big, !d && S.errorCard_limitWidth),
                    "data-name": "error-card"
                }, v && o.createElement(l.Icon, {
                    icon: v,
                    className: S.errorCard__icon
                }), p ? o.createElement("div", {
                    className: S.errorCard__message,
                    dangerouslySetInnerHTML: {
                        __html: a
                    }
                }) : o.createElement("div", {
                    className: S.errorCard__message
                }, a), void 0 !== h ? o.createElement("span", {
                    className: S.errorCard__link,
                    onClick: e => {
                        e.preventDefault(), (0, g.showSupportDialog)({
                            solutionId: h
                        })
                    }
                }, c.t(null, void 0, r(327741))) : null, y && o.createElement("div", {
                    className: S.errorCard__buttons
                }, " ", y, " "))
            }));

            function A(e) {
                const {
                    icon: t,
                    message: r,
                    rawHtml: n,
                    doNotLimitWidth: i,
                    maxWidth: s = 200,
                    maxHeight: l = 200,
                    zeroHeight: u = 105,
                    offsetHeight: c = 0,
                    solutionId: p,
                    buttons: d
                } = e, h = o.useRef(null), [f, v] = o.useState(1);
                return o.useEffect((() => {
                    const e = h.current;
                    if (e) {
                        const t = new ResizeObserver((0, a.default)(m, 150));
                        return t.observe(e), () => t.disconnect()
                    }
                }), [s, l, c, u]), o.createElement(k, {
                    ref: h,
                    message: r,
                    icon: t,
                    size: f,
                    rawHtml: n,
                    doNotLimitWidth: i,
                    solutionId: p,
                    buttons: d
                });

                function m() {
                    const e = h.current;
                    if (!e) return;
                    const t = e.clientHeight + c;
                    t < u ? v(0) : e.clientWidth < s || t < l ? v(1) : v(2)
                }
            }
            class L {
                constructor() {
                    this._state = {
                        message: null,
                        rawHtml: !1,
                        doNotLimitWidth: !1,
                        icon: void 0,
                        backgroundColor: null,
                        textColor: null,
                        maxWidth: 200,
                        maxHeight: 200,
                        zeroHeight: 105,
                        offsetHeight: 0,
                        solutionId: void 0,
                        buttons: void 0
                    };
                    const e = document.createElement("div");
                    e.classList.add(S.errorCardRendererContainer), this.container = e
                }
                destroy() {
                    n.unmountComponentAtNode(this.container)
                }
                update(e) {
                    this._state = Object.assign({}, this._state, e), this._updateContainer(), this._render()
                }
                _updateContainer() {
                    const {
                        backgroundColor: e,
                        textColor: t
                    } = this._state;
                    this.container.style.setProperty("--backgroundColor", e), this.container.style.setProperty("--textColor", t)
                }
                _render() {
                    const {
                        message: e,
                        icon: t,
                        rawHtml: r,
                        doNotLimitWidth: a,
                        maxWidth: i,
                        maxHeight: s,
                        zeroHeight: l,
                        offsetHeight: u,
                        solutionId: c,
                        buttons: p
                    } = this._state;
                    n.render(e ? o.createElement(A, {
                        message: e,
                        icon: t,
                        rawHtml: r,
                        doNotLimitWidth: a,
                        maxWidth: i,
                        maxHeight: s,
                        zeroHeight: l,
                        offsetHeight: u,
                        solutionId: c,
                        buttons: p
                    }) : o.createElement(o.Fragment, null), this.container)
                }
            }
        },
        632227: (e, t, r) => {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = r(882321)
        },
        695257: (e, t) => {
            "use strict";
            var r = Symbol.for("react.element"),
                o = Symbol.for("react.portal"),
                n = Symbol.for("react.fragment"),
                a = Symbol.for("react.strict_mode"),
                i = Symbol.for("react.profiler"),
                s = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                u = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                p = Symbol.for("react.memo"),
                d = Symbol.for("react.lazy"),
                h = Symbol.iterator;
            var f = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                v = Object.assign,
                m = {};

            function y(e, t, r) {
                this.props = e, this.context = t, this.refs = m, this.updater = r || f
            }

            function g() {}

            function _(e, t, r) {
                this.props = e, this.context = t, this.refs = m, this.updater = r || f
            }
            y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, y.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, g.prototype = y.prototype;
            var w = _.prototype = new g;
            w.constructor = _, v(w, y.prototype), w.isPureReactComponent = !0;
            var C = Array.isArray,
                b = Object.prototype.hasOwnProperty,
                x = {
                    current: null
                },
                S = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function V(e, t, o) {
                var n, a = {},
                    i = null,
                    s = null;
                if (null != t)
                    for (n in void 0 !== t.ref && (s = t.ref), void 0 !== t.key && (i = "" + t.key), t) b.call(t, n) && !S.hasOwnProperty(n) && (a[n] = t[n]);
                var l = arguments.length - 2;
                if (1 === l) a.children = o;
                else if (1 < l) {
                    for (var u = Array(l), c = 0; c < l; c++) u[c] = arguments[c + 2];
                    a.children = u
                }
                if (e && e.defaultProps)
                    for (n in l = e.defaultProps) void 0 === a[n] && (a[n] = l[n]);
                return {
                    $$typeof: r,
                    type: e,
                    key: i,
                    ref: s,
                    props: a,
                    _owner: x.current
                }
            }

            function O(e) {
                return "object" == typeof e && null !== e && e.$$typeof === r
            }
            var E = /\/+/g;

            function k(e, t) {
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

            function A(e, t, n, a, i) {
                var s = typeof e;
                "undefined" !== s && "boolean" !== s || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (s) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case r:
                            case o:
                                l = !0
                        }
                }
                if (l) return i = i(l = e), e = "" === a ? "." + k(l, 0) : a, C(i) ? (n = "", null != e && (n = e.replace(E, "$&/") + "/"), A(i, t, n, "", (function(e) {
                    return e
                }))) : null != i && (O(i) && (i = function(e, t) {
                    return {
                        $$typeof: r,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(i, n + (!i.key || l && l.key === i.key ? "" : ("" + i.key).replace(E, "$&/") + "/") + e)), t.push(i)), 1;
                if (l = 0, a = "" === a ? "." : a + ":", C(e))
                    for (var u = 0; u < e.length; u++) {
                        var c = a + k(s = e[u], u);
                        l += A(s, t, n, c, i)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = h && e[h] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e), u = 0; !(s = e.next()).done;) l += A(s = s.value, t, n, c = a + k(s, u++), i);
                    else if ("object" === s) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function L(e, t, r) {
                if (null == e) return e;
                var o = [],
                    n = 0;
                return A(e, o, "", "", (function(e) {
                    return t.call(r, e, n++)
                })), o
            }

            function D(e) {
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
            var H = {
                    current: null
                },
                Z = {
                    transition: null
                },
                W = {
                    ReactCurrentDispatcher: H,
                    ReactCurrentBatchConfig: Z,
                    ReactCurrentOwner: x
                };
            t.Children = {
                map: L,
                forEach: function(e, t, r) {
                    L(e, (function() {
                        t.apply(this, arguments)
                    }), r)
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
                    if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = y, t.Fragment = n, t.Profiler = i, t.PureComponent = _, t.StrictMode = a, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W, t.cloneElement = function(e, t, o) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var n = v({}, e.props),
                    a = e.key,
                    i = e.ref,
                    s = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (i = t.ref, s = x.current), void 0 !== t.key && (a = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (u in t) b.call(t, u) && !S.hasOwnProperty(u) && (n[u] = void 0 === t[u] && void 0 !== l ? l[u] : t[u])
                }
                var u = arguments.length - 2;
                if (1 === u) n.children = o;
                else if (1 < u) {
                    l = Array(u);
                    for (var c = 0; c < u; c++) l[c] = arguments[c + 2];
                    n.children = l
                }
                return {
                    $$typeof: r,
                    type: e.type,
                    key: a,
                    ref: i,
                    props: n,
                    _owner: s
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
                    $$typeof: s,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = V, t.createFactory = function(e) {
                var t = V.bind(null, e);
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
            }, t.isValidElement = O, t.lazy = function(e) {
                return {
                    $$typeof: d,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: D
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: p,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = Z.transition;
                Z.transition = {};
                try {
                    e()
                } finally {
                    Z.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return H.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return H.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return H.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return H.current.useEffect(e, t)
            }, t.useId = function() {
                return H.current.useId()
            }, t.useImperativeHandle = function(e, t, r) {
                return H.current.useImperativeHandle(e, t, r)
            }, t.useInsertionEffect = function(e, t) {
                return H.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return H.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return H.current.useMemo(e, t)
            }, t.useReducer = function(e, t, r) {
                return H.current.useReducer(e, t, r)
            }, t.useRef = function(e) {
                return H.current.useRef(e)
            }, t.useState = function(e) {
                return H.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, r) {
                return H.current.useSyncExternalStore(e, t, r)
            }, t.useTransition = function() {
                return H.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, r) => {
            "use strict";
            e.exports = r(695257)
        },
        383913: (e, t, r) => {
            "use strict";
            r.d(t, {
                availableOffers: () => n
            });
            var o = r(803912);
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
                    return window.user.available_offers || (window.user.available_offers = {}), this._updateOffersPromise || (this._updateOffersPromise = (0, o.fetch)("/api/v1/offers/", {
                        method: "GET",
                        credentials: "include"
                    }).then((async e => {
                        const t = await e.json();
                        return delete this._updateOffersPromise, this._isInvalid = !1, this._offers = Object.entries(t).reduce(((e, [t, r]) => (r && (e[t] = r), e)), {}), window.user.available_offers = this._offers, t
                    })).catch((() => ({})))), this._updateOffersPromise
                }
            }
        },
        825957: (e, t, r) => {
            "use strict";
            r.d(t, {
                showSupportDialog: () => n
            });
            r(659863);
            var o = r(383913);

            function n(e) {
                return Promise.all([r.e(31935), r.e(98185), r.e(92537), r.e(15371), r.e(83439), r.e(61171), r.e(61681), r.e(98933), r.e(67780), r.e(78894), r.e(87833), r.e(98158), r.e(90579), r.e(50874), r.e(65743), r.e(67691), r.e(98681), r.e(84587), r.e(87265), r.e(43329), r.e(38452), r.e(84712), r.e(40887), r.e(16990), r.e(19175), r.e(27702), r.e(11069), r.e(41392), r.e(19715), r.e(59546), r.e(71761), r.e(66534), r.e(11194), r.e(63585), r.e(26070), r.e(65161), r.e(38490), r.e(95542), r.e(64175), r.e(52165), r.e(91961), r.e(34709), r.e(90386), r.e(82321), r.e(47793), r.e(12831), r.e(25977), r.e(24951), r.e(18276), r.e(96170), r.e(37556), r.e(94924), r.e(88536), r.e(57084), r.e(6207), r.e(47225), r.e(55576), r.e(57274)]).then(r.bind(r, 474870)).then((t => o.availableOffers.runOrUpdate((() => new t.SupportDialog(e).open()))))
            }
        },
        602948: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.92 7.83 9 12.29l5.08-4.46-1-1.13L9 10.29l-4.09-3.6-.99 1.14Z"/></svg>'
        },
        779035: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" d="m60 14-50 87h100L60 14Zm0 8.02L103.55 97h-87.1L60 22.02ZM58 75V51h4v24h-4Zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>'
        },
        178080: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72"><path fill="currentColor" d="M36 10 7 58h58L36 10Zm0 3.9L61.2 56H10.8L36 13.9ZM35 44V30h2v14h-2Zm2.5 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/></svg>'
        },
        911425: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" fill-rule="evenodd" d="M23 39a36 36 0 0 1 72 0v13.15l15.1 8.44 2.16 1.2-1.64 1.86-12.85 14.59 3.73 4.03L98.57 85 95 81.13V117H77v-12H67v9H50V95H40v22H23V81.28l-3.8 3.61-2.76-2.9 4.05-3.84-12.77-14.5-1.64-1.86 2.16-1.2L23 52.34V39Zm72 36.33 10.98-12.46L95 56.73v18.6ZM23 56.92v18.03L12.35 62.87 23 56.92ZM59 7a32 32 0 0 0-32 32v74h9V91h18v19h9v-9h18v12h10V39A32 32 0 0 0 59 7Zm-7 36a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm19 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        229540: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72"><path fill="currentColor" d="M15 24a21 21 0 1 1 42 0v7.41l8.97 5.01 1.08.6-.82.94-7.77 8.82 2.34 2.53-1.47 1.36L57 48.15V69H46v-7h-6v5h-9V56h-6v13H15V48.15l-2.33 2.52-1.47-1.36 2.35-2.53-7.78-8.82-.82-.93 1.08-.6L15 31.4V24Zm0 9.7-6.9 3.87L15 45.4V33.7Zm42 11.7 6.91-7.83-6.9-3.87v11.7ZM36 5a19 19 0 0 0-19 19v43h6V54h10v11h5v-5h10v7h7V24A19 19 0 0 0 36 5Zm-5 19.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM42.5 26a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>'
        },
        31221: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" fill-rule="evenodd" d="M55.14 13a25 25 0 0 1 34.22 3.97l9.52 11.41a10.45 10.45 0 0 0-3.34 4.9l-5.4-2.45a3 3 0 0 0-4.24 2.73v7.8c-.22-.12-.45-.22-.69-.31L41.06 23.57l14.08-10.58Zm37.29 1.4 10.05 12.06A10.45 10.45 0 0 1 116 36.67a10.41 10.41 0 0 1-.7 3.7 10.5 10.5 0 0 1-20.22-2.91L89.9 35.1v9.75A10.03 10.03 0 0 1 82 60.43v5.2L95.7 73.3 84.28 86.28l2.65 2.87L84 91.87l-2-2.16V116H67v-10h-7v8H46V98h-7v18H25V89.42l-2.5 2.39-2.76-2.9 2.86-2.72L11 73l14-7.4V55.59c0-5.61 1.63-10.84 4.43-15.25a10.05 10.05 0 0 1 7.02-18.3L52.74 9.8A28.92 28.92 0 0 1 70 4a28.9 28.9 0 0 1 22.43 10.4ZM33.46 42.18C30.83 46 29 50.6 29 55.57V112h6V94h15v16h6v-8h15v10h7V59.8a9.97 9.97 0 0 1-.19-.07L33.46 42.17ZM29.4 29.76a6.05 6.05 0 0 1 7.85-3.4l46.49 18.4a6.05 6.05 0 0 1-4.45 11.25l-46.5-18.4a6.05 6.05 0 0 1-3.39-7.85Zm78.53.7a6.5 6.5 0 1 0-4.79 12.09 6.5 6.5 0 0 0 4.79-12.09ZM82 82.81v-12.6l7.44 4.16L82 82.81ZM25 70.2l-7.49 4.18 7.49 8.5V70.19ZM46.5 62a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm16 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/></svg>'
        },
        342629: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72"><path fill="currentColor" fill-rule="evenodd" d="M22.65 9.7a26 26 0 0 1 36.37 4.02l.04.04a5.98 5.98 0 0 0-2.7 3.16l-2.9-1.31a2 2 0 0 0-2.83 1.82v4.77a6.1 6.1 0 0 0-.8-.38L21.5 10.6l1.15-.9Zm37.93 2.76.48.6a6.04 6.04 0 0 1 6.5 8.14A6 6 0 0 1 56 18.95l-3.36-1.52v6.63A6.07 6.07 0 0 1 49 33.37v1.83l9 5.3-7.28 8.77 2.04 2.21-1.47 1.36L49 50.36V69H39v-6h-5v5h-9V57h-5v12h-9V50.6l-2.3 2.19-1.38-1.45 2.22-2.11L2 40.49l9-5.12V30c0-3.67 1.04-7.1 2.84-10a6.07 6.07 0 0 1 5.38-10.15l2.18-1.73A27.95 27.95 0 0 1 38.94 2a28.01 28.01 0 0 1 21.64 10.46ZM49 48.2l6-7.17-6-3.54V48.2ZM11 37.77v10.1l-6.02-6.84L11 37.66v.11Zm4.44-16.55A16.92 16.92 0 0 0 13 30v37h5V55h9v11h5v-5h9v6h6V33.51a6.08 6.08 0 0 1-1.63-.4l-29.32-11.6a6.12 6.12 0 0 1-.61-.29Zm-.94-6.86a4.07 4.07 0 0 1 5.29-2.29l29.31 11.6a4.07 4.07 0 0 1-3 7.58L16.8 19.65a4.07 4.07 0 0 1-2.29-5.3Zm48.96.92a4 4 0 1 0-2.94 7.43 4 4 0 0 0 2.94-7.43ZM24.5 34a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>'
        },
        225584: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" fill-rule="evenodd" d="M60 6a9 9 0 0 0-9 9v.35a9 9 0 0 0-14 7.48v16.69A9 9 0 0 0 23 47v30a37 37 0 0 0 74 0V34.59a9 9 0 0 0-14-7.49v-4.27a9 9 0 0 0-14-7.48V15a9 9 0 0 0-9-9ZM27 76.53V77a33 33 0 1 0 66 0V34.59a5 5 0 0 0-10 0v29.36h-4V22.83a5 5 0 0 0-10 0v41.12h-4V15a5 5 0 0 0-10 0V63.95h-4V22.83a5 5 0 0 0-10 0v47.2a33.37 33.37 0 0 1 7.95 3.19c4.8 2.74 9.98 7.62 10.03 15.77l-4 .02c-.04-6.13-3.84-9.94-8.01-12.32a28.71 28.71 0 0 0-8.28-3.09h-.03L37 73.3V47a5 5 0 0 0-10 0v29.53Z"/></svg>'
        },
        144329: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72"><path fill="currentColor" fill-rule="evenodd" d="M37.5 3A5.5 5.5 0 0 0 32 8.26a5.5 5.5 0 0 0-9 4.24v11.75a5.5 5.5 0 0 0-9 4.24V46a23 23 0 1 0 46 0V21a5 5 0 0 0-8-4v-4.5a5.5 5.5 0 0 0-9-4.24A5.5 5.5 0 0 0 37.5 3zM16 45.29V46a21 21 0 1 0 42 0V21a3 3 0 0 0-6 0v15.98h-2V12.5a3.5 3.5 0 1 0-7 0V36.99h-2V8.5a3.5 3.5 0 1 0-7 0V36.99h-2V12.45a3.5 3.5 0 0 0-7 .05v28.94a21.73 21.73 0 0 1 5.28 2c3.05 1.66 6.33 4.6 6.36 9.55l-2 .01c-.02-3.89-2.56-6.3-5.32-7.8a19.4 19.4 0 0 0-5.46-1.95h-.02L23 43.1V28.49a3.5 3.5 0 1 0-7 0v16.8z"/></svg>'
        },
        177678: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" fill-rule="evenodd" d="M19 53a41.13 41.13 0 0 1 39-40.95V24h4V12.05A41.13 41.13 0 0 1 101 53H86v4h14.92c-.4 9.6-2.33 14.5-5.23 19.07-1.07 1.69-2.89 2.86-5.24 4.27l-.35.22c-2.12 1.26-4.64 2.77-6.34 5.07a20.08 20.08 0 0 0-2.46 4.78c-.3.81-.6 1.64-.86 2.42l-.01.03-.79 2.2a11.1 11.1 0 0 1-1.62 3.13c-.5.58-.96.81-1.59.81-1.02 0-1.42-.3-1.68-.6a8.03 8.03 0 0 1-1.11-2.25 9.58 9.58 0 0 0-2.06-3.45c-1.22-1.2-2.87-1.79-5.04-1.7a5.18 5.18 0 0 0-3.37 1.38 7.62 7.62 0 0 0-1.82 2.8 30.91 30.91 0 0 0-1.44 5.91l-.11.67c-.41 2.28-.81 4.2-1.51 5.55a3.5 3.5 0 0 1-1.03 1.3c-.33.22-.76.39-1.42.39a1.3 1.3 0 0 1-1.04-.46 5.71 5.71 0 0 1-1.08-2.15c-.68-2.13-1-5.03-1.35-8.26l-.02-.18c-.34-3.16-.73-6.64-1.66-9.35-.91-2.69-2.67-5.42-6.17-5.6-2.58-.13-4.56.41-6.15 1.42-1.53.97-2.54 2.3-3.3 3.36l-.33.45c-.66.92-1.12 1.56-1.7 2.05-.55.45-1.23.78-2.44.72-.29-.01-.74-.15-1.36-.67a10.78 10.78 0 0 1-2.05-2.46c-1.45-2.26-2.86-5.51-4.1-9.37A91.79 91.79 0 0 1 19.12 57H34v-4H19Zm-4 0C15 28.24 35.24 8 60 8s45 20.24 45 45c0 12.9-2.15 19.26-5.93 25.21-1.66 2.61-4.33 4.23-6.56 5.56l-.08.05c-2.35 1.41-4.24 2.55-5.45 4.2a16.23 16.23 0 0 0-1.94 3.82c-.29.75-.55 1.51-.82 2.3l-.02.06-.82 2.28a14.83 14.83 0 0 1-2.31 4.3 5.9 5.9 0 0 1-4.64 2.22 5.9 5.9 0 0 1-4.7-1.98c-.86-1-1.36-2.26-1.72-3.16l-.05-.13-.04-.1a5.95 5.95 0 0 0-1.13-2.07c-.29-.28-.8-.61-2.08-.56-.38.01-.62.13-.83.33-.25.23-.54.65-.82 1.35a27.9 27.9 0 0 0-1.22 5.17l-.05.28-.05.33c-.4 2.18-.88 4.7-1.9 6.69a7.45 7.45 0 0 1-2.28 2.72 6.32 6.32 0 0 1-3.72 1.13 5.29 5.29 0 0 1-3.97-1.73 9.55 9.55 0 0 1-1.97-3.66c-.8-2.53-1.15-5.78-1.48-8.8l-.04-.43c-.36-3.28-.72-6.28-1.47-8.48-.76-2.23-1.63-2.85-2.59-2.9-1.88-.1-3.02.3-3.8.8a8.33 8.33 0 0 0-2.21 2.32l-.28.38c-.62.89-1.42 2-2.44 2.86A7.23 7.23 0 0 1 30.42 95a6.33 6.33 0 0 1-3.73-1.59c-1.05-.87-2-2.04-2.86-3.37-1.72-2.68-3.26-6.3-4.55-10.32A93.67 93.67 0 0 1 15 53Zm43-12V66.16l1.23.51 12.86 5.38 1.54-3.69L62 63.5V41h-4Z"/></svg>'
        },
        244645: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72"><path fill="currentColor" fill-rule="evenodd" d="M21 31h-9A24.1 24.1 0 0 1 35 7.02V14h2V7.02A24.1 24.1 0 0 1 60 31h-9v2h8.97c-.13 4.05-.7 6.68-1.59 8.8-.88 2.09-2.77 3.67-4.91 5.47-2.05 1.72-4.35 3.64-5.35 6.32l-.3.82c-.37.98-.67 1.83-1.07 2.5-.47.8-.9 1.09-1.46 1.09-.62 0-.9-.2-1.09-.44-.26-.32-.43-.77-.68-1.45v-.02a5.85 5.85 0 0 0-1.15-2.07A3.52 3.52 0 0 0 39.53 53c-1.6.07-2.44 1.25-2.9 2.42a19.56 19.56 0 0 0-.87 3.56l-.08.4c-.25 1.4-.5 2.6-.95 3.47-.2.42-.44.7-.67.88-.23.16-.51.27-.92.27a.9.9 0 0 1-.72-.31 3.33 3.33 0 0 1-.64-1.29 26.49 26.49 0 0 1-.7-4.78l-.02-.12a26.01 26.01 0 0 0-.87-5.36c-.51-1.54-1.48-3.04-3.42-3.14a6.15 6.15 0 0 0-3.4.67 6.1 6.1 0 0 0-1.84 1.69l-.08.1-.1.12c-.35.46-.6.79-.93 1.03-.32.24-.75.43-1.54.39-.48-.02-1.23-.48-2.12-1.82a22.59 22.59 0 0 1-2.39-5.31A51.01 51.01 0 0 1 12.04 33H21v-2Zm-11 .18A26.1 26.1 0 0 1 36 5a26.1 26.1 0 0 1 26 26.18c0 5.27-.62 8.65-1.78 11.39-1.06 2.54-3.29 4.4-5.28 6.07l-.19.16c-2.13 1.79-3.97 3.39-4.76 5.5l-.26.7c-.37 1-.76 2.07-1.25 2.92-.64 1.1-1.62 2.08-3.2 2.08-1.2 0-2.04-.45-2.63-1.17a6.57 6.57 0 0 1-.96-1.9l-.05-.14a4.03 4.03 0 0 0-.71-1.39c-.22-.22-.56-.43-1.32-.4-.4.02-.77.25-1.13 1.16a18.04 18.04 0 0 0-.83 3.58 15.3 15.3 0 0 1-1.13 4.02c-.3.6-.71 1.16-1.28 1.58-.59.43-1.29.66-2.1.66a2.9 2.9 0 0 1-2.18-.95 5.25 5.25 0 0 1-1.09-2.07c-.44-1.44-.61-3.3-.78-5.05l-.02-.24c-.18-1.89-.36-3.63-.78-4.92-.43-1.3-.96-1.74-1.62-1.77a4.18 4.18 0 0 0-2.33.41 4.16 4.16 0 0 0-1.38 1.37 7.1 7.1 0 0 1-1.35 1.44 4.2 4.2 0 0 1-2.82.78c-1.52-.07-2.75-1.3-3.7-2.72-.99-1.49-1.88-3.51-2.62-5.79A52.32 52.32 0 0 1 10 31.2ZM35 23v13.81l.61.25 7.58 3.17.77-1.84L37 35.48V23h-2Z"/></svg>'
        }
    }
]);