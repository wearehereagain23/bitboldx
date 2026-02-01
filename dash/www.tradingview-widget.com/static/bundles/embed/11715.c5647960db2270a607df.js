(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [11715, 62526], {
        138672: e => {
            e.exports = {
                "nav-button": "nav-button-znwuaSC1",
                link: "link-znwuaSC1",
                background: "background-znwuaSC1",
                icon: "icon-znwuaSC1",
                "flip-icon": "flip-icon-znwuaSC1",
                "size-large": "size-large-znwuaSC1",
                "preserve-paddings": "preserve-paddings-znwuaSC1",
                "size-medium": "size-medium-znwuaSC1",
                "size-small": "size-small-znwuaSC1",
                "size-xsmall": "size-xsmall-znwuaSC1",
                "size-xxsmall": "size-xxsmall-znwuaSC1",
                "visually-hidden": "visually-hidden-znwuaSC1"
            }
        },
        241427: e => {
            e.exports = {
                dialog: "dialog-aRAWUDhF",
                rounded: "rounded-aRAWUDhF",
                shadowed: "shadowed-aRAWUDhF",
                fullscreen: "fullscreen-aRAWUDhF",
                darker: "darker-aRAWUDhF",
                backdrop: "backdrop-aRAWUDhF"
            }
        },
        772908: e => {
            e.exports = {
                dialog: "dialog-b8SxMnzX",
                wrapper: "wrapper-b8SxMnzX",
                separator: "separator-b8SxMnzX",
                bounded: "bounded-b8SxMnzX"
            }
        },
        174714: e => {
            e.exports = {
                "small-height-breakpoint": "(max-height: 360px)",
                container: "container-BZKENkhT",
                unsetAlign: "unsetAlign-BZKENkhT",
                title: "title-BZKENkhT",
                subtitle: "subtitle-BZKENkhT",
                textWrap: "textWrap-BZKENkhT",
                ellipsis: "ellipsis-BZKENkhT",
                close: "close-BZKENkhT",
                icon: "icon-BZKENkhT"
            }
        },
        90871: e => {
            e.exports = {
                scrollWrap: "scrollWrap-FaOvTD2r"
            }
        },
        817921: e => {
            e.exports = {
                container: "container-Tv7LSjUz",
                overlayScrollWrap: "overlayScrollWrap-Tv7LSjUz",
                wrapper: "wrapper-Tv7LSjUz"
            }
        },
        467701: e => {
            e.exports = {
                wrap: "wrap-vSb6C0Bj",
                "wrap--horizontal": "wrap--horizontal-vSb6C0Bj",
                bar: "bar-vSb6C0Bj",
                barInner: "barInner-vSb6C0Bj",
                "barInner--horizontal": "barInner--horizontal-vSb6C0Bj",
                "bar--horizontal": "bar--horizontal-vSb6C0Bj"
            }
        },
        947156: e => {
            e.exports = {
                "tablet-normal-breakpoint": "(max-width: 768px)",
                "tooltip-offset": "20px",
                dialog: "dialog-qyCw0PaN",
                dragging: "dragging-qyCw0PaN",
                mobile: "mobile-qyCw0PaN",
                fullscreen: "fullscreen-qyCw0PaN",
                dialogAnimatedAppearance: "dialogAnimatedAppearance-qyCw0PaN",
                dialogAnimation: "dialogAnimation-qyCw0PaN",
                dialogTooltip: "dialogTooltip-qyCw0PaN"
            }
        },
        315015: e => {
            e.exports = {
                separator: "separator-Pf4rIzEt"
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
        4908: (e, t, n) => {
            "use strict";
            n.d(t, {
                CloseButton: () => d
            });
            var o = n(50959),
                r = n(897782),
                s = n(117105),
                i = n(315130),
                a = n(238822),
                l = n(663346),
                c = n(534983);

            function u(e = "large") {
                switch (e) {
                    case "large":
                        return s;
                    case "medium":
                    default:
                        return i;
                    case "small":
                        return a;
                    case "xsmall":
                        return l;
                    case "xxsmall":
                        return c
                }
            }
            const d = o.forwardRef(((e, t) => o.createElement(r.NavButton, { ...e,
                ref: t,
                icon: u(e.size)
            })))
        },
        897782: (e, t, n) => {
            "use strict";
            n.d(t, {
                NavButton: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(79205),
                a = n(138672);

            function l(e) {
                const {
                    size: t = "large",
                    preservePaddings: n,
                    isLink: o,
                    flipIconOnRtl: r,
                    className: i
                } = e;
                return s()(a["nav-button"], a[`size-${t}`], n && a["preserve-paddings"], r && a["flip-icon"], o && a.link, i)
            }

            function c(e) {
                const {
                    children: t,
                    icon: n
                } = e;
                return o.createElement(o.Fragment, null, o.createElement("span", {
                    className: a.background
                }), o.createElement(i.Icon, {
                    icon: n,
                    className: a.icon,
                    "aria-hidden": !0
                }), t && o.createElement("span", {
                    className: a["visually-hidden"]
                }, t))
            }
            const u = (0, o.forwardRef)(((e, t) => {
                const {
                    icon: n,
                    type: r = "button",
                    preservePaddings: s,
                    flipIconOnRtl: i,
                    size: a,
                    "aria-label": u,
                    ...d
                } = e;
                return o.createElement("button", { ...d,
                    className: l({ ...e,
                        children: u
                    }),
                    ref: t,
                    type: r
                }, o.createElement(c, {
                    icon: n
                }, u))
            }));
            u.displayName = "NavButton";
            var d = n(14388),
                h = n(551080);
            (0, o.forwardRef)(((e, t) => {
                const {
                    icon: n,
                    renderComponent: r,
                    "aria-label": s,
                    ...i
                } = e, a = r ? ? d.CustomComponentDefaultLink;
                return o.createElement(a, { ...i,
                    className: l({ ...e,
                        children: s,
                        isLink: !0
                    }),
                    reference: (0, h.isomorphicRef)(t)
                }, o.createElement(c, {
                    icon: n
                }, s))
            })).displayName = "NavAnchorButton"
        },
        600234: (e, t, n) => {
            "use strict";
            n.d(t, {
                Dialog: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(474647),
                a = n(351290),
                l = n(8626),
                c = n(241427);
            class u extends o.PureComponent {
                constructor() {
                    super(...arguments), this._manager = new a.OverlapManager, this._handleSlot = e => {
                        this._manager.setContainer(e)
                    }
                }
                render() {
                    const {
                        rounded: e = !0,
                        shadowed: t = !0,
                        fullscreen: n = !1,
                        darker: r = !1,
                        className: a,
                        backdrop: u,
                        containerTabIndex: d = -1
                    } = this.props, h = s()(a, c.dialog, e && c.rounded, t && c.shadowed, n && c.fullscreen, r && c.darker), p = (0, l.filterDataProps)(this.props), m = this.props.style ? { ...this._createStyles(),
                        ...this.props.style
                    } : this._createStyles();
                    return o.createElement(o.Fragment, null, o.createElement(i.SlotContext.Provider, {
                        value: this._manager
                    }, u && o.createElement("div", {
                        onClick: this.props.onClickBackdrop,
                        className: c.backdrop
                    }), o.createElement("div", { ...p,
                        className: h,
                        style: m,
                        ref: this.props.reference,
                        onFocus: this.props.onFocus,
                        onMouseDown: this.props.onMouseDown,
                        onMouseUp: this.props.onMouseUp,
                        onClick: this.props.onClick,
                        onKeyDown: this.props.onKeyDown,
                        tabIndex: d,
                        "aria-label": this.props.containerAriaLabel
                    }, this.props.children)), o.createElement(i.Slot, {
                        reference: this._handleSlot
                    }))
                }
                _createStyles() {
                    const {
                        bottom: e,
                        left: t,
                        width: n,
                        right: o,
                        top: r,
                        zIndex: s,
                        height: i
                    } = this.props;
                    return {
                        bottom: e,
                        left: t,
                        right: o,
                        top: r,
                        zIndex: s,
                        maxWidth: n,
                        height: i
                    }
                }
            }
        },
        619027: (e, t, n) => {
            "use strict";
            n.d(t, {
                AdaptivePopupDialog: () => x
            });
            var o = n(50959),
                r = n(650151),
                s = n(497754),
                i = n.n(s),
                a = n(470316),
                l = n(969680),
                c = n(991336),
                u = n(515312),
                d = n(62526),
                h = n(221155),
                p = n(642709),
                m = n(18182),
                g = n(8629),
                f = n(744359),
                v = n(332450),
                _ = n(251954),
                w = n(772626),
                b = n(551080),
                E = n(8626),
                C = n(623213),
                S = n(931924),
                y = n(772908);
            const D = {
                    vertical: 20
                },
                N = {
                    vertical: 0
                };
            class x extends o.PureComponent {
                constructor() {
                    super(...arguments), this._controller = null, this._reference = null, this._orientationMediaQuery = null, this._embedResizerOverridesEnabled = S.enabled("embed_resizer_overrides"), this._titleId = `title_${(0,C.randomHash)()}`, this._renderChildren = (e, t) => (this._controller = e, this.props.render({
                        requestResize: this._requestResize,
                        centerAndFit: this._centerAndFit,
                        isSmallWidth: t
                    })), this._handleReference = e => this._reference = e, this._handleCloseBtnClick = () => {
                        this.props.onKeyboardClose && this.props.onKeyboardClose(), this._handleClose()
                    }, this._handleClose = () => {
                        this.props.onClose()
                    }, this._handleOpen = () => {
                        void 0 !== this.props.onOpen && this.props.isOpened && this.props.onOpen(this.props.fullScreen || window.matchMedia(p.DialogBreakpoints.TabletSmall).matches)
                    }, this._handleKeyDown = e => {
                        if (!e.defaultPrevented) {
                            if (this.props.onKeyDown && this.props.onKeyDown(e), 27 === (0, a.hashFromEvent)(e)) {
                                if (e.defaultPrevented) return;
                                if (this.props.forceCloseOnEsc && this.props.forceCloseOnEsc()) return this.props.onKeyboardClose && this.props.onKeyboardClose(), void this._handleClose();
                                const {
                                    activeElement: n
                                } = document;
                                if (null !== n) {
                                    if (e.preventDefault(), "true" === (t = n).getAttribute("data-haspopup") && "true" !== t.getAttribute("data-expanded")) return void this._handleClose();
                                    const o = this._reference;
                                    if (null !== o && (0, u.isTextEditingField)(n)) return void o.focus();
                                    if (o ? .contains(n)) return this.props.onKeyboardClose && this.props.onKeyboardClose(), void this._handleClose()
                                }
                            }
                            var t;
                            (function(e) {
                                if ("function" == typeof e) return e();
                                return Boolean(e)
                            })(this.props.disableTabNavigationContainment) || (0, f.containTabNavigation)(e)
                        }
                    }, this._requestResize = () => {
                        null !== this._controller && this._controller.recalculateBounds()
                    }, this._centerAndFit = () => {
                        null !== this._controller && this._controller.centerAndFit()
                    }, this._calculatePositionWithOffsets = (e, t) => {
                        const n = (0, r.ensureDefined)(this.props.fullScreenViewOffsets).value();
                        if (this._embedResizerOverridesEnabled) {
                            const e = c.EmbedViewportDimensionsProvider.getInstance().data();
                            e && (n.top = e.top, n.bottom = t.clientHeight - e.height)
                        }
                        return {
                            top: n.top,
                            left: (0, l.isRtl)() ? -n.right : n.left,
                            width: t.clientWidth - n.left - n.right,
                            height: t.clientHeight - n.top - n.bottom
                        }
                    }
                }
                componentDidMount() {
                    this.props.ignoreClosePopupsAndDialog || _.subscribe(v.CLOSE_POPUPS_AND_DIALOGS_COMMAND, this._handleClose, null), this._handleOpen(), void 0 !== this.props.onOpen && (this._orientationMediaQuery = window.matchMedia("(orientation: portrait)"), this._orientationMediaQuery.addEventListener("change", this._handleOpen)), this.props.fullScreenViewOffsets && this.props.fullScreen && this.props.fullScreenViewOffsets.subscribe(this._requestResize);
                    const {
                        backdrop: e,
                        draggable: t = !e,
                        centerOnResize: n = !t
                    } = this.props;
                    n && window.addEventListener("resize", this._centerAndFit)
                }
                componentWillUnmount() {
                    this.props.ignoreClosePopupsAndDialog || _.unsubscribe(v.CLOSE_POPUPS_AND_DIALOGS_COMMAND, this._handleClose, null), null !== this._orientationMediaQuery && this._orientationMediaQuery.removeEventListener("change", this._handleOpen), this.props.fullScreenViewOffsets && this.props.fullScreen && this.props.fullScreenViewOffsets.unsubscribe(this._requestResize), window.removeEventListener("resize", this._centerAndFit)
                }
                focus() {
                    (0, r.ensureNotNull)(this._reference).focus()
                }
                getElement() {
                    return this._reference
                }
                contains(e) {
                    return this._reference ? .contains(e) ? ? !1
                }
                render() {
                    const {
                        className: e,
                        wrapperClassName: t,
                        headerClassName: n,
                        isOpened: r,
                        title: s,
                        titleTextWrap: a,
                        titleClassName: l,
                        dataName: c,
                        dataQaId: u,
                        onClickOutside: f,
                        onClickBackdrop: v,
                        additionalElementPos: _,
                        additionalHeaderElement: C,
                        backdrop: S,
                        shouldForceFocus: x = !0,
                        shouldReturnFocus: P,
                        onForceFocus: z,
                        showSeparator: T,
                        subtitle: B,
                        draggable: M = !S,
                        fullScreen: F = !1,
                        showCloseIcon: A = !0,
                        rounded: L = !0,
                        isAnimationEnabled: H,
                        growPoint: k,
                        dialogTooltip: O,
                        unsetHeaderAlign: R,
                        onDragStart: W,
                        dataDialogName: I,
                        closeAriaLabel: V,
                        containerAriaLabel: q,
                        reference: K,
                        containerTabIndex: $,
                        closeButtonReference: X,
                        onCloseButtonKeyDown: U,
                        shadowed: Y,
                        fullScreenViewOffsets: Q,
                        fixedBody: j,
                        onClick: Z
                    } = this.props, G = "after" !== _ ? C : void 0, J = "after" === _ ? C : void 0, ee = "string" == typeof s ? s : I || "", te = (0, E.filterDataProps)(this.props), ne = (0, b.mergeRefs)([this._handleReference, K]);
                    return o.createElement(m.MatchMedia, {
                        rule: p.DialogBreakpoints.SmallHeight
                    }, (_ => o.createElement(m.MatchMedia, {
                        rule: p.DialogBreakpoints.TabletSmall
                    }, (p => o.createElement(d.PopupDialog, {
                        rounded: !(p || F) && L,
                        className: i()(y.dialog, F && Q && y.bounded, e),
                        isOpened: r,
                        reference: ne,
                        onKeyDown: this._handleKeyDown,
                        onClickOutside: f,
                        onClickBackdrop: v ? ? f,
                        fullscreen: p || F,
                        guard: _ ? N : D,
                        boundByScreen: p || F,
                        shouldForceFocus: x,
                        onForceFocus: z,
                        shouldReturnFocus: P,
                        backdrop: S,
                        draggable: M,
                        isAnimationEnabled: H,
                        growPoint: k,
                        name: this.props.dataName,
                        dialogTooltip: O,
                        onDragStart: W,
                        containerAriaLabel: q,
                        containerTabIndex: $,
                        calculateDialogPosition: F && Q ? this._calculatePositionWithOffsets : void 0,
                        shadowed: Y,
                        fixedBody: j,
                        onClick: Z,
                        ...te
                    }, o.createElement("div", {
                        role: "dialog",
                        "aria-labelledby": void 0 !== s ? this._titleId : void 0,
                        className: i()(y.wrapper, t),
                        "data-name": c,
                        "data-qa-id": u,
                        "data-dialog-name": ee
                    }, void 0 !== s && o.createElement(w.DialogHeader, {
                        draggable: M && !(p || F),
                        onClose: this._handleCloseBtnClick,
                        renderAfter: J,
                        renderBefore: G,
                        subtitle: B,
                        title: s,
                        titleId: this._titleId,
                        titleTextWrap: a,
                        showCloseIcon: A,
                        className: n,
                        titleClassName: l,
                        unsetAlign: R,
                        closeAriaLabel: V,
                        closeButtonReference: X,
                        onCloseButtonKeyDown: U
                    }), T && o.createElement(h.Separator, {
                        className: y.separator
                    }), o.createElement(g.PopupContext.Consumer, null, (e => this._renderChildren(e, p || F)))))))))
                }
            }
        },
        909591: (e, t, n) => {
            "use strict";
            n.d(t, {
                DialogHeaderContext: () => o
            });
            const o = n(50959).createContext({
                setHideClose: () => {}
            })
        },
        772626: (e, t, n) => {
            "use strict";
            n.d(t, {
                DialogHeader: () => u
            });
            var o = n(444372),
                r = n(50959),
                s = n(497754),
                i = n.n(s),
                a = n(4908),
                l = n(909591),
                c = n(174714);

            function u(e) {
                const {
                    titleId: t,
                    title: s,
                    titleTextWrap: u = !1,
                    titleClassName: d,
                    subtitle: h,
                    showCloseIcon: p = !0,
                    onClose: m,
                    onCloseButtonKeyDown: g,
                    renderBefore: f,
                    renderAfter: v,
                    draggable: _,
                    className: w,
                    unsetAlign: b,
                    closeAriaLabel: E = o.t(null, void 0, n(47742)),
                    closeButtonReference: C
                } = e, [S, y] = (0, r.useState)(!1);
                return r.createElement(l.DialogHeaderContext.Provider, {
                    value: {
                        setHideClose: y
                    }
                }, r.createElement("div", {
                    className: i()(c.container, w, (h || b) && c.unsetAlign)
                }, f, r.createElement("div", {
                    id: t,
                    className: c.title,
                    "data-dragg-area": _
                }, r.createElement("div", {
                    className: i()(u ? c.textWrap : c.ellipsis, d)
                }, s), h && r.createElement("div", {
                    className: i()(c.ellipsis, c.subtitle)
                }, h)), v, p && !S && r.createElement(a.CloseButton, {
                    className: c.close,
                    "data-name": "close",
                    "aria-label": E,
                    onClick: m,
                    onKeyDown: g,
                    ref: C,
                    size: "medium",
                    preservePaddings: !0
                })))
            }
        },
        646357: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlayScrollContainer: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n(969680),
                i = n(341077),
                a = n(962624),
                l = n(90871);
            const c = 8;

            function u(e) {
                const {
                    reference: t,
                    className: n,
                    containerHeight: u = 0,
                    containerWidth: d = 0,
                    contentHeight: h = 0,
                    contentWidth: p = 0,
                    scrollPosTop: m = 0,
                    scrollPosLeft: g = 0,
                    onVerticalChange: f,
                    onHorizontalChange: v,
                    visible: _
                } = e, [w, b] = (0, a.useHover)(), [E, C] = (0, o.useState)(!1), S = u < h, y = d < p, D = S && y ? c : 0;
                return o.createElement("div", { ...b,
                    ref: t,
                    className: r(n, l.scrollWrap),
                    style: {
                        visibility: _ || w || E ? "visible" : "hidden"
                    }
                }, S && o.createElement(i.OverlayScroll, {
                    size: u - D,
                    scrollSize: h - D,
                    clientSize: u - D,
                    scrollProgress: m,
                    onScrollProgressChange: function(e) {
                        f && f(e)
                    },
                    onDragStart: N,
                    onDragEnd: x,
                    scrollMode: 0
                }), y && o.createElement(i.OverlayScroll, {
                    size: d - D,
                    scrollSize: p - D,
                    clientSize: d - D,
                    scrollProgress: g,
                    onScrollProgressChange: function(e) {
                        v && v(e)
                    },
                    onDragStart: N,
                    onDragEnd: x,
                    scrollMode: (0, s.isRtl)() ? 2 : 1
                }));

                function N() {
                    C(!0)
                }

                function x() {
                    C(!1)
                }
            }
        },
        331430: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlayScrollWrapper: () => u
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(646357),
                a = n(445343),
                l = n(936570),
                c = n(817921);

            function u(e) {
                const {
                    children: t,
                    className: n,
                    wrapperClassName: r,
                    reference: u,
                    hasCustomTouchScrollAnimation: d,
                    scrollContainerRef: h,
                    isForceVisible: p,
                    tabIndex: m,
                    ...g
                } = e, [f, v, _, w] = (0, a.useOverlayScroll)(h, d);
                return (0, l.useCustomTouchScrollAnimation)({
                    scrollContainerRef: d ? _ : void 0
                }), (0, o.useImperativeHandle)(u, (() => ({
                    updateScrollState: w
                }))), o.createElement("div", { ...g,
                    ...v,
                    className: s()(c.container, n)
                }, o.createElement(i.OverlayScrollContainer, { ...f,
                    visible: p ? ? f.visible,
                    className: c.overlayScrollWrap
                }), o.createElement("div", {
                    className: s()(c.wrapper, r),
                    tabIndex: m,
                    ref: _,
                    onScroll: w
                }, t))
            }
        },
        341077: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlayScroll: () => h
            });
            var o = n(50959),
                r = n(497754),
                s = n.n(r),
                i = n(650151),
                a = n(982367),
                l = n(467701);
            const c = l,
                u = {
                    0: {
                        isHorizontal: !1,
                        isNegative: !1,
                        sizePropName: "height",
                        minSizePropName: "minHeight",
                        startPointPropName: "top",
                        currentMousePointPropName: "clientY",
                        progressBarTransform: "translateY"
                    },
                    1: {
                        isHorizontal: !0,
                        isNegative: !1,
                        sizePropName: "width",
                        minSizePropName: "minWidth",
                        startPointPropName: "left",
                        currentMousePointPropName: "clientX",
                        progressBarTransform: "translateX"
                    },
                    2: {
                        isHorizontal: !0,
                        isNegative: !0,
                        sizePropName: "width",
                        minSizePropName: "minWidth",
                        startPointPropName: "right",
                        currentMousePointPropName: "clientX",
                        progressBarTransform: "translateX"
                    }
                },
                d = 40;

            function h(e) {
                const {
                    size: t,
                    scrollSize: n,
                    clientSize: r,
                    scrollProgress: l,
                    onScrollProgressChange: h,
                    scrollMode: p,
                    theme: m = c,
                    onDragStart: g,
                    onDragEnd: f,
                    minBarSize: v = d
                } = e, _ = (0, o.useRef)(null), w = (0, o.useRef)(null), [b, E] = (0, o.useState)(!1), C = (0, o.useRef)(0), {
                    isHorizontal: S,
                    isNegative: y,
                    sizePropName: D,
                    minSizePropName: N,
                    startPointPropName: x,
                    currentMousePointPropName: P,
                    progressBarTransform: z
                } = u[p];
                (0, o.useEffect)((() => {
                    const e = (0, i.ensureNotNull)(_.current).ownerDocument;
                    return b ? (g && g(), e && (e.addEventListener("mousemove", O),
                        e.addEventListener("mouseup", R))) : f && f(), () => {
                        e && (e.removeEventListener("mousemove", O), e.removeEventListener("mouseup", R))
                    }
                }), [b]);
                const T = t / n || 0,
                    B = r * T || 0,
                    M = Math.max(B, v),
                    F = (t - M) / (t - B),
                    A = n - t,
                    L = y ? -A : 0,
                    H = y ? 0 : A,
                    k = I((0, a.clamp)(l, L, H)) || 0;
                return o.createElement("div", {
                    ref: _,
                    className: s()(m.wrap, S && m["wrap--horizontal"]),
                    style: {
                        [D]: t
                    },
                    onMouseDown: function(e) {
                        if (e.isDefaultPrevented()) return;
                        e.preventDefault();
                        const t = W(e.nativeEvent, (0, i.ensureNotNull)(_.current)),
                            n = Math.sign(t),
                            o = (0, i.ensureNotNull)(w.current).getBoundingClientRect();
                        C.current = n * o[D] / 2;
                        let r = Math.abs(t) - Math.abs(C.current);
                        const s = I(A);
                        r < 0 ? (r = 0, C.current = t) : r > s && (r = s, C.current = t - n * s);
                        h(V(n * r)), E(!0)
                    }
                }, o.createElement("div", {
                    ref: w,
                    className: s()(m.bar, S && m["bar--horizontal"]),
                    style: {
                        [N]: v,
                        [D]: M,
                        transform: `${z}(${k}px)`
                    },
                    onMouseDown: function(e) {
                        e.preventDefault(), C.current = W(e.nativeEvent, (0, i.ensureNotNull)(w.current)), E(!0)
                    }
                }, o.createElement("div", {
                    className: s()(m.barInner, S && m["barInner--horizontal"])
                })));

                function O(e) {
                    const t = W(e, (0, i.ensureNotNull)(_.current)) - C.current;
                    h(V(t))
                }

                function R() {
                    E(!1)
                }

                function W(e, t) {
                    const n = t.getBoundingClientRect()[x];
                    return e[P] - n
                }

                function I(e) {
                    return e * T * F
                }

                function V(e) {
                    return e / T / F
                }
            }
        },
        488653: (e, t, n) => {
            "use strict";
            n.d(t, {
                DragHandler: () => r
            });
            var o = n(686668);
            class r {
                constructor(e, t, n = {
                    boundByScreen: !0
                }) {
                    this._drag = null, this._canBeTouchClick = !1, this._frame = null, this._onMouseDragStart = e => {
                        if (0 !== e.button || this._isTargetNoDraggable(e)) return;
                        e.preventDefault(), document.addEventListener("mousemove", this._onMouseDragMove), document.addEventListener("mouseup", this._onMouseDragEnd);
                        const t = (0, o.clampPosition)((0, o.positionFromMouseEvent)(e));
                        this._dragStart(t)
                    }, this._onTouchDragStart = e => {
                        if (this._isTargetNoDraggable(e)) return;
                        this._canBeTouchClick = !0, e.preventDefault(), this._header.addEventListener("touchmove", this._onTouchDragMove, {
                            passive: !1
                        });
                        const t = (0, o.clampPosition)((0, o.positionFromTouchEvent)(e));
                        this._dragStart(t)
                    }, this._onMouseDragEnd = e => {
                        e.target instanceof Node && this._header.contains(e.target) && e.preventDefault(), document.removeEventListener("mousemove", this._onMouseDragMove), document.removeEventListener("mouseup", this._onMouseDragEnd), this._onDragStop()
                    }, this._onTouchDragEnd = e => {
                        this._header.removeEventListener("touchmove", this._onTouchDragMove), this._onDragStop(), this._canBeTouchClick && (this._canBeTouchClick = !1, (0, o.simulateClick)(e.target))
                    }, this._onMouseDragMove = e => {
                        const t = (0, o.clampPosition)((0, o.positionFromMouseEvent)(e));
                        this._dragMove(t)
                    }, this._onTouchDragMove = e => {
                        this._canBeTouchClick = !1, e.preventDefault();
                        const t = (0, o.clampPosition)((0, o.positionFromTouchEvent)(e));
                        this._dragMove(t)
                    }, this._onDragStop = () => {
                        this._drag = null, this._header.classList.remove("dragging"), this._options.onDragEnd && this._options.onDragEnd()
                    }, this._dialog = e, this._header = t, this._options = n, this._header.addEventListener("mousedown", this._onMouseDragStart), this._header.addEventListener("touchstart", this._onTouchDragStart), this._header.addEventListener("touchend", this._onTouchDragEnd)
                }
                destroy() {
                    null !== this._frame && cancelAnimationFrame(this._frame), this._header.removeEventListener("mousedown", this._onMouseDragStart), document.removeEventListener("mouseup", this._onMouseDragEnd), this._header.removeEventListener("touchstart", this._onTouchDragStart), this._header.removeEventListener("touchend", this._onTouchDragEnd), document.removeEventListener("mouseleave", this._onMouseDragEnd)
                }
                updateOptions(e) {
                    this._options = e
                }
                _dragStart(e) {
                    const t = this._dialog.getBoundingClientRect();
                    this._drag = {
                        startX: e.x,
                        startY: e.y,
                        finishX: e.x,
                        finishY: e.y,
                        dialogX: t.left,
                        dialogY: t.top
                    };
                    const n = Math.round(t.left),
                        o = Math.round(t.top);
                    this._dialog.style.transform = `translate(${n}px, ${o}px)`, this._header.classList.add("dragging"), this._options.onDragStart && this._options.onDragStart()
                }
                _dragMove(e) {
                    if (this._drag) {
                        if (this._drag.finishX = e.x, this._drag.finishY = e.y, null !== this._frame) return;
                        this._frame = requestAnimationFrame((() => {
                            if (this._drag) {
                                const t = e.x - this._drag.startX,
                                    n = e.y - this._drag.startY;
                                this._moveDialog(this._drag.dialogX + t, this._drag.dialogY + n)
                            }
                            this._frame = null
                        }))
                    }
                }
                _moveDialog(e, t) {
                    const n = this._dialog.getBoundingClientRect(),
                        {
                            boundByScreen: r
                        } = this._options,
                        s = (0, o.clampSegment)(e, n.width, r ? 0 : -1 / 0, r ? window.innerWidth : 1 / 0),
                        i = (0, o.clampSegment)(t, n.height, r ? 0 : -1 / 0, r ? window.innerHeight : 1 / 0);
                    this._dialog.style.transform = `translate(${Math.round(s)}px, ${Math.round(i)}px)`
                }
                _isTargetNoDraggable(e) {
                    return e.target instanceof Element && null !== e.target.closest("[data-disable-drag]")
                }
            }
        },
        8629: (e, t, n) => {
            "use strict";
            n.d(t, {
                PopupContext: () => o
            });
            const o = n(50959).createContext(null)
        },
        62526: (e, t, n) => {
            "use strict";
            n.d(t, {
                PopupDialog: () => N
            });
            var o = n(50959),
                r = n(497754),
                s = n(650151),
                i = n(600234),
                a = n(368337),
                l = n(58407),
                c = n(488653),
                u = n(686668);
            const d = {
                vertical: 0
            };
            class h {
                constructor(e, t) {
                    this._frame = null, this._isFullscreen = !1, this._handleResize = () => {
                        null === this._frame && (this._frame = requestAnimationFrame((() => {
                            this.recalculateBounds(), this._frame = null
                        })))
                    }, this._dialog = e, this._guard = t.guard || d, this._calculateDialogPosition = t.calculateDialogPosition, this._initialHeight = e.style.height, window.addEventListener("resize", this._handleResize)
                }
                updateOptions(e) {
                    this._guard = e.guard || d, this._calculateDialogPosition = e.calculateDialogPosition
                }
                setFullscreen(e) {
                    this._isFullscreen !== e && (this._isFullscreen = e, this.recalculateBounds())
                }
                centerAndFit() {
                    const {
                        x: e,
                        y: t
                    } = this.getDialogsTopLeftCoordinates(), n = this._calcAvailableHeight(), o = this._calcDialogHeight();
                    if (n === o)
                        if (this._calculateDialogPosition) {
                            const {
                                left: e,
                                top: t
                            } = this._calculateDialogPosition(this._dialog, document.documentElement, this._guard);
                            this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`
                        } else this._dialog.style.height = o + "px";
                    this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${e}px, ${t}px)`
                }
                getDialogsTopLeftCoordinates() {
                    const {
                        clientWidth: e,
                        clientHeight: t
                    } = this._getClientDimensions(), n = this._calcDialogHeight(), o = e / 2 - this._dialog.clientWidth / 2, r = t / 2 - n / 2 + this._getTopOffset();
                    return {
                        x: Math.round(o),
                        y: Math.round(r)
                    }
                }
                recalculateBounds() {
                    const {
                        clientWidth: e,
                        clientHeight: t
                    } = this._getClientDimensions(), {
                        vertical: n
                    } = this._guard, o = this._calculateDialogPosition ? .(this._dialog, {
                        clientWidth: e,
                        clientHeight: t
                    }, {
                        vertical: n
                    });
                    if (this._isFullscreen) {
                        if (this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.width = "100%", this._dialog.style.height = "100%", this._dialog.style.transform = "none", o) {
                            const {
                                left: e,
                                top: t,
                                width: n,
                                height: r
                            } = o;
                            this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`, n && (this._dialog.style.width = `${n}px`, this._dialog.style.minWidth = "unset"), r && (this._dialog.style.height = `${r}px`, this._dialog.style.minHeight = "unset")
                        }
                    } else if (o) {
                        const {
                            left: e,
                            top: t
                        } = o;
                        this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`
                    } else {
                        this._dialog.style.width = "", this._dialog.style.height = "";
                        const o = this._dialog.getBoundingClientRect(),
                            r = t - 2 * n,
                            s = (0, u.clampSegment)(o.left, o.width, 0, e),
                            i = (0, u.clampSegment)(o.top, o.height, n, t);
                        this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${Math.round(s)}px, ${Math.round(i)}px)`, this._dialog.style.height = r < o.height ? r + "px" : this._initialHeight
                    }
                }
                destroy() {
                    window.removeEventListener("resize", this._handleResize), null !== this._frame && (cancelAnimationFrame(this._frame), this._frame = null)
                }
                _getClientDimensions() {
                    return {
                        clientHeight: document.documentElement.clientHeight,
                        clientWidth: document.documentElement.clientWidth
                    }
                }
                _getTopOffset() {
                    return 0
                }
                _calcDialogHeight() {
                    const e = this._calcAvailableHeight();
                    return e < this._dialog.clientHeight ? e : this._dialog.clientHeight
                }
                _calcAvailableHeight() {
                    return this._getClientDimensions().clientHeight - 2 * this._guard.vertical
                }
            }
            var p = n(707533),
                m = n(8629),
                g = n(575658),
                f = n(113658),
                v = n(314802),
                _ = n(991336),
                w = n(931924);
            var b = n(12173),
                E = n(89317),
                C = n(947156);
            const S = C["tooltip-offset"],
                y = w.enabled("embed_resizer_overrides") ? class extends h {
                    constructor(e, t) {
                        super(e, t), this._enabled = w.enabled("embed_resizer_overrides")
                    }
                    _getClientDimensions() {
                        const e = super._getClientDimensions();
                        if (this._enabled) {
                            const t = _.EmbedViewportDimensionsProvider.getInstance().data();
                            t && (e.clientHeight = t.height)
                        }
                        return e
                    }
                    _getTopOffset() {
                        if (this._enabled) {
                            const e = _.EmbedViewportDimensionsProvider.getInstance().data();
                            if (e) return e.top
                        }
                        return super._getTopOffset()
                    }
                } : h;
            class D extends o.PureComponent {
                constructor(e) {
                    super(e), this._dialog = null, this._cleanUpFunctions = [], this._prevActiveElement = null, this._eventDispatcher = new f.DialogEventDispatcher, this._handleDialogRef = e => {
                        const {
                            reference: t
                        } = this.props;
                        this._dialog = e, "function" == typeof t ? t(e) : null != t && (t.current = e)
                    }, this._handleFocus = () => {
                        this._moveToTop()
                    }, this._handleMouseDown = e => {
                        this._moveToTop()
                    }, this._handleTouchStart = e => {
                        this._moveToTop()
                    }, this.state = {
                        canFitTooltip: !1
                    }, this._prevActiveElement = document.activeElement
                }
                render() {
                    return o.createElement(m.PopupContext.Provider, {
                        value: this
                    }, o.createElement(l.OutsideEvent, {
                        mouseDown: !0,
                        touchStart: !0,
                        handler: this.props.onClickOutside
                    }, (e => o.createElement("div", {
                        ref: e,
                        "data-outside-boundary-for": this.props.name,
                        onFocus: this._handleFocus,
                        onMouseDown: this._handleMouseDown,
                        onTouchStart: this._handleTouchStart,
                        "data-dialog-name": this.props["data-dialog-name"],
                        "data-tooltip-show-on-focus": "true",
                        "data-qa-id": (0, E.dataQaIds)("ui-lib-PopupDialog", this.props.dataQaId)
                    }, o.createElement(i.Dialog, {
                        style: this._applyAnimationCSSVariables(),
                        ...this.props,
                        reference: this._handleDialogRef,
                        className: r(C.dialog, (0, v.isOnMobileAppPage)("any") && !this.props.noMobileAppShadows && C.mobile, this.props.fullscreen && C.fullscreen, this.props.className)
                    }, this.props.dialogTooltip && this.state.canFitTooltip && o.createElement(b.TooltipWidget, {
                        className: C.dialogTooltip
                    }, this.props.dialogTooltip), this.props.children)))))
                }
                componentDidMount() {
                    const {
                        draggable: e,
                        boundByScreen: t,
                        onDragStart: n
                    } = this.props, o = (0, s.ensureNotNull)(this._dialog);
                    if (this._eventDispatcher.dispatch("dialog-open"), e) {
                        const e = o.querySelector("[data-dragg-area]");
                        if (e && e instanceof HTMLElement) {
                            const r = new c.DragHandler(o, e, {
                                boundByScreen: Boolean(t),
                                onDragStart: n
                            });
                            this._cleanUpFunctions.push((() => r.destroy())), this._drag = r
                        }
                    }
                    this.props.autofocus && !o.contains(document.activeElement) && o.focus(), (this._isFullScreen() || this.props.fixedBody) && (0, g.setFixedBodyState)(!0);
                    const {
                        guard: r,
                        calculateDialogPosition: i
                    } = this.props;
                    if (this.props.resizeHandler) this._resize = this.props.resizeHandler;
                    else {
                        const e = new y(o, {
                            guard: r,
                            calculateDialogPosition: i
                        });
                        this._cleanUpFunctions.push((() => e.destroy())), this._resize = e
                    }
                    if (this._isFullScreen() && this._eventDispatcher.dispatch("dialog-fullscreen-on"), this.props.isAnimationEnabled && this.props.growPoint && this._applyAppearanceAnimation(this.props.growPoint), this.props.centeredOnMount && this._resize.centerAndFit(), this._resize.setFullscreen(this._isFullScreen()), this.props.dialogTooltip && this._handleTooltipFit(), this.props.shouldForceFocus) {
                        if (this.props.onForceFocus) return void this.props.onForceFocus(o);
                        o.focus()
                    }
                    if (!o.contains(document.activeElement)) {
                        const e = (0, u.findDefaultFocusableElement)(o);
                        e instanceof HTMLElement && e.focus()
                    }
                }
                componentDidUpdate(e) {
                    const t = e.fullscreen;
                    if (this._resize) {
                        const {
                            guard: e,
                            calculateDialogPosition: t
                        } = this.props;
                        this._resize.updateOptions({
                            guard: e,
                            calculateDialogPosition: t
                        }), this._resize.setFullscreen(this._isFullScreen())
                    }
                    if (this._drag && this._drag.updateOptions({
                            boundByScreen: Boolean(this.props.boundByScreen),
                            onDragStart: this.props.onDragStart
                        }), e.fullscreen !== this.props.fullscreen) {
                        const e = this.props.fullscreen;
                        e && !t ? this._eventDispatcher.dispatch("dialog-fullscreen-on") : !e && t && this._eventDispatcher.dispatch("dialog-fullscreen-off")
                    }
                }
                componentWillUnmount() {
                    if (this.props.shouldReturnFocus && this._prevActiveElement && document.body.contains(this._prevActiveElement) && (null === document.activeElement || document.activeElement === document.body || this._dialog ? .contains(document.activeElement))) try {
                        setTimeout((() => {
                            this._prevActiveElement.focus({
                                preventScroll: !0
                            })
                        }))
                    } catch {}
                    for (const e of this._cleanUpFunctions) e();
                    (this._isFullScreen() || this.props.fixedBody) && (0, g.setFixedBodyState)(!1), this._isFullScreen() && this._eventDispatcher.dispatch("dialog-fullscreen-off"),
                        this._eventDispatcher.dispatch("dialog-close")
                }
                focus() {
                    this._dialog && this._dialog.focus()
                }
                centerAndFit() {
                    this._resize && this._resize.centerAndFit()
                }
                recalculateBounds() {
                    this._resize && this._resize.recalculateBounds()
                }
                _moveToTop() {
                    this.props.isZIndexFixed || null !== this.context && this.context.moveToTop()
                }
                _applyAnimationCSSVariables() {
                    return {
                        "--animationTranslateStartX": null,
                        "--animationTranslateStartY": null,
                        "--animationTranslateEndX": null,
                        "--animationTranslateEndY": null
                    }
                }
                _applyAppearanceAnimation(e) {
                    if (this._resize && this._dialog) {
                        const {
                            x: t,
                            y: n
                        } = e, {
                            x: o,
                            y: r
                        } = this._resize.getDialogsTopLeftCoordinates();
                        this._dialog.style.setProperty("--animationTranslateStartX", `${t}px`), this._dialog.style.setProperty("--animationTranslateStartY", `${n}px`), this._dialog.style.setProperty("--animationTranslateEndX", `${o}px`), this._dialog.style.setProperty("--animationTranslateEndY", `${r}px`), this._dialog.classList.add(C.dialogAnimatedAppearance)
                    }
                }
                _handleTooltipFit() {
                    if (this._resize) {
                        const e = this._resize.getDialogsTopLeftCoordinates().y - parseInt(S) >= 0;
                        this.setState({
                            canFitTooltip: e
                        })
                    }
                }
                _isFullScreen() {
                    return Boolean(this.props.fullscreen)
                }
            }
            D.contextType = p.PortalContext, D.defaultProps = {
                boundByScreen: !0,
                draggable: !0,
                centeredOnMount: !0,
                shouldReturnFocus: !0
            };
            const N = (0, a.makeOverlapable)(D, !0)
        },
        686668: (e, t, n) => {
            "use strict";
            n.d(t, {
                clampPosition: () => i,
                clampSegment: () => s,
                findDefaultFocusableElement: () => u,
                positionFromMouseEvent: () => l,
                positionFromTouchEvent: () => c,
                simulateClick: () => a
            });
            var o = n(982367),
                r = n(355734);

            function s(e, t, n, o) {
                return e + t > o && (e = o - t), e < n && (e = n), e
            }

            function i(e) {
                return {
                    x: (0, o.clamp)(e.x, 20, document.documentElement.clientWidth - 20),
                    y: (0, o.clamp)(e.y, 20, window.innerHeight - 20)
                }
            }

            function a(e) {
                if (e instanceof SVGElement) {
                    const t = document.createEvent("SVGEvents");
                    t.initEvent("click", !0, !0), e.dispatchEvent(t)
                }
                e instanceof HTMLElement && e.click()
            }

            function l(e) {
                return {
                    x: e.clientX,
                    y: e.clientY
                }
            }

            function c(e) {
                return {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY
                }
            }

            function u(e) {
                const t = e.querySelector("[autofocus]:not([disabled])");
                if (t) return t;
                if (e.tabIndex >= 0) return e;
                const n = (0, r.getActiveElementSelectors)(),
                    o = Array.from(e.querySelectorAll(n)).filter((0, r.createScopedVisibleElementFilter)(e));
                let s = Number.NEGATIVE_INFINITY,
                    i = null;
                for (let e = 0; e < o.length; e++) {
                    const t = o[e],
                        n = t.getAttribute("tabindex");
                    if (null !== n) {
                        const e = parseInt(n, 10);
                        !isNaN(e) && e > s && (s = e, i = t)
                    }
                }
                return i
            }
        },
        936570: (e, t, n) => {
            "use strict";
            n.d(t, {
                useCustomTouchScrollAnimation: () => i
            });
            var o = n(50959),
                r = n(650151),
                s = n(412275);

            function i(e) {
                const {
                    scrollContainerRef: t
                } = e;
                a({
                    scrollContainerRef: t,
                    direction: 0
                }), a({
                    scrollContainerRef: t,
                    direction: 1
                })
            }

            function a(e) {
                const {
                    scrollContainerRef: t,
                    direction: n
                } = e, s = (0, o.useRef)(null), i = (0, o.useRef)(null), a = (0, o.useRef)(l()), c = (0, o.useRef)(!1), u = (0, o.useRef)({
                    x: 0,
                    y: 0
                });

                function d(e) {
                    return 0 === n ? e.touches[0].clientY : e.touches[0].clientX
                }

                function h(e) {
                    return 0 === n ? e.scrollTop : e.scrollLeft
                }

                function p(e, t) {
                    0 === n ? e.scrollTop = t : e.scrollLeft = t
                }

                function m(e) {
                    return 0 === n ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth
                }

                function g(e) {
                    const n = (0,
                        r.ensureNotNull)((0, r.ensureDefined)(t).current);
                    c.current = 0 === m(n), c.current || (s.current = d(e), u.current = {
                        x: e.touches[0].clientX,
                        y: e.touches[0].clientY
                    }, a.current = l())
                }

                function f(e) {
                    if (c.current) return;
                    if (function(e) {
                            const t = Math.atan2(e.touches[0].clientY - u.current.y, e.touches[0].clientX - u.current.x),
                                n = Math.abs(t);
                            return n > Math.PI / 4 && n < 3 * Math.PI / 4 ? 0 : 1
                        }(e) !== n) return void(c.current = !0);
                    e.preventDefault();
                    const o = (0, r.ensureNotNull)((0, r.ensureDefined)(t).current),
                        i = d(e),
                        l = i - (0, r.ensureNotNull)(s.current);
                    p(o, h(o) - l), s.current = i;
                    const m = performance.now();
                    (0, r.ensureNotNull)(a.current).addPosition(h(o), m)
                }

                function v() {
                    if (c.current) return;
                    const e = performance.now(),
                        n = (0, r.ensureNotNull)((0, r.ensureDefined)(t).current);
                    a.current.start(h(n), e), a.current.finished(e) || (i.current = requestAnimationFrame(_)), s.current = null
                }

                function _(e) {
                    if (a.current.finished(e)) return void w();
                    const n = (0, r.ensureNotNull)((0, r.ensureDefined)(t).current),
                        o = a.current.getPosition(e);
                    p(n, o), o <= 0 || m(n) <= o ? w() : i.current = requestAnimationFrame(_)
                }

                function w() {
                    i.current && cancelAnimationFrame(i.current)
                }(0, o.useEffect)((() => {
                    const e = t ? .current;
                    return e ? .addEventListener("touchstart", g), e ? .addEventListener("touchmove", f), e ? .addEventListener("touchend", v), e ? .addEventListener("touchcancel", v), () => {
                        e ? .removeEventListener("touchstart", g), e ? .removeEventListener("touchmove", f), e ? .removeEventListener("touchend", v), e ? .removeEventListener("touchcancel", v)
                    }
                }), [t, n]), (0, o.useEffect)((() => () => w()), [])
            }

            function l() {
                return new s.KineticAnimation(.2, 7, .997, 15)
            }
        },
        445343: (e, t, n) => {
            "use strict";
            n.d(t, {
                useOverlayScroll: () => l
            });
            var o = n(50959),
                r = n(650151),
                s = n(962624),
                i = n(638456);
            const a = {
                onMouseOver: () => {},
                onMouseOut: () => {}
            };

            function l(e, t = i.CheckMobile.any()) {
                const n = (0, o.useRef)(null),
                    l = e || (0, o.useRef)(null),
                    [c, u] = (0, s.useHover)(),
                    [d, h] = (0, o.useState)({
                        reference: n,
                        containerHeight: 0,
                        containerWidth: 0,
                        contentHeight: 0,
                        contentWidth: 0,
                        scrollPosTop: 0,
                        scrollPosLeft: 0,
                        onVerticalChange: function(e) {
                            h((t => ({ ...t,
                                scrollPosTop: e
                            }))), (0, r.ensureNotNull)(l.current).scrollTop = e
                        },
                        onHorizontalChange: function(e) {
                            h((t => ({ ...t,
                                scrollPosLeft: e
                            }))), (0, r.ensureNotNull)(l.current).scrollLeft = e
                        },
                        visible: c
                    }),
                    p = (0, o.useCallback)((() => {
                        if (!l.current) return;
                        const {
                            clientHeight: e,
                            scrollHeight: t,
                            scrollTop: o,
                            clientWidth: r,
                            scrollWidth: s,
                            scrollLeft: i
                        } = l.current, a = n.current ? n.current.offsetTop : 0;
                        h((n => ({ ...n,
                            containerHeight: e - a,
                            contentHeight: t - a,
                            scrollPosTop: o,
                            containerWidth: r,
                            contentWidth: s,
                            scrollPosLeft: i
                        })))
                    }), []);

                function m() {
                    h((e => ({ ...e,
                        scrollPosTop: (0, r.ensureNotNull)(l.current).scrollTop,
                        scrollPosLeft: (0, r.ensureNotNull)(l.current).scrollLeft
                    })))
                }
                return (0, o.useEffect)((() => {
                    c && p(), h((e => ({ ...e,
                        visible: c
                    })))
                }), [c]), (0, o.useEffect)((() => {
                    const e = l.current;
                    return e && e.addEventListener("scroll", m), () => {
                        e && e.removeEventListener("scroll", m)
                    }
                }), [l]), [d, t ? a : u, l, p]
            }
        },
        180019: (e, t, n) => {
            "use strict";
            n.d(t, {
                useSymbolQuotes: () => s
            });
            var o = n(50959),
                r = n(534197);

            function s(e, t = !0) {
                const [n, s] = (0, o.useState)(null === e ? {
                    completed: !0,
                    invalid: !0,
                    quotes: null,
                    symbol: e
                } : {
                    completed: !1,
                    invalid: !1,
                    quotes: null,
                    symbol: e
                });
                return (0,
                    o.useEffect)((() => {
                    if (null === e) return void s({
                        completed: !0,
                        invalid: !0,
                        quotes: null,
                        symbol: e
                    });
                    s({
                        completed: !1,
                        invalid: !1,
                        quotes: null,
                        symbol: e
                    });
                    const n = (0, r.getQuoteSessionInstance)("full"),
                        o = () => {
                            n.unsubscribe("useSymbolQuotes", e, i)
                        },
                        i = n => {
                            const {
                                values: r,
                                complete: i,
                                status: a
                            } = n;
                            s({
                                invalid: "error" === a,
                                quotes: { ...r
                                },
                                completed: void 0 !== i || "error" === a,
                                symbol: e
                            }), void 0 === i && "error" !== a || t && o()
                        };
                    return n.subscribe("useSymbolQuotes", e, i), () => {
                        o()
                    }
                }), [e]), n
            }
        },
        50430: (e, t, n) => {
            "use strict";
            n.d(t, {
                useTheme: () => s
            });
            var o = n(631078),
                r = n(331633);

            function s() {
                return (0, o.useWatchedValueReadonly)({
                    watchedValue: r.watchedTheme
                })
            }
        },
        221155: (e, t, n) => {
            "use strict";
            n.d(t, {
                Separator: () => i
            });
            var o = n(50959),
                r = n(497754),
                s = n(315015);

            function i(e) {
                return o.createElement("div", {
                    className: r(s.separator, e.className)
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
                    arrowStyle: g,
                    children: f,
                    role: v,
                    ..._
                } = e;
                return o.createElement("div", { ..._,
                    className: t,
                    ref: c,
                    style: u,
                    "data-role": v
                }, d && o.createElement("div", {
                    className: h,
                    ref: p,
                    style: g
                }), o.createElement("div", {
                    className: r(l.container, n)
                }, o.createElement("div", {
                    className: r(l.content, i)
                }, f), m && o.createElement(s.Icon, {
                    className: l.closeButton,
                    icon: a,
                    onClick: m
                })))
            }
        },
        744359: (e, t, n) => {
            "use strict";
            n.d(t, {
                containTabNavigation: () => r
            });
            var o = n(470316);

            function r(e) {
                [9, o.Modifiers.Shift + 9].includes((0, o.hashFromEvent)(e)) && e.stopPropagation()
            }
        },
        117105: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 21 21m0-21-21 21"/></svg>'
        },
        315130: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 15 15m0-15-15 15"/></svg>'
        },
        238822: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="14" height="14"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 11 11m0-11-11 11"/></svg>'
        },
        663346: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="12" height="12"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 9 9m0-9-9 9"/></svg>'
        },
        534983: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 7 7m0-7-7 7"/></svg>'
        },
        333765: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><path fill="currentColor" d="M9.707 9l4.647-4.646-.707-.708L9 8.293 4.354 3.646l-.708.708L8.293 9l-4.647 4.646.708.708L9 9.707l4.646 4.647.708-.707L9.707 9z"/></svg>'
        }
    }
]);