(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [94924, 47661], {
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
        427692: e => {
            e.exports = {
                linkItem: "linkItem-zMVwkifW"
            }
        },
        755840: e => {
            e.exports = {
                roundTabButton: "roundTabButton-JbssaNvk",
                disableFocusOutline: "disableFocusOutline-JbssaNvk",
                enableCursorPointer: "enableCursorPointer-JbssaNvk",
                large: "large-JbssaNvk",
                withStartIcon: "withStartIcon-JbssaNvk",
                iconOnly: "iconOnly-JbssaNvk",
                withEndIcon: "withEndIcon-JbssaNvk",
                startIconWrap: "startIconWrap-JbssaNvk",
                endIconWrap: "endIconWrap-JbssaNvk",
                small: "small-JbssaNvk",
                xsmall: "xsmall-JbssaNvk",
                primary: "primary-JbssaNvk",
                disabled: "disabled-JbssaNvk",
                selected: "selected-JbssaNvk",
                disableActiveStateStyles: "disableActiveStateStyles-JbssaNvk",
                ghost: "ghost-JbssaNvk",
                fake: "fake-JbssaNvk",
                caret: "caret-JbssaNvk",
                visuallyHidden: "visuallyHidden-JbssaNvk"
            }
        },
        70408: e => {
            e.exports = {
                scrollWrap: "scrollWrap-vgCB17hK",
                overflowScroll: "overflowScroll-vgCB17hK",
                roundTabs: "roundTabs-vgCB17hK",
                center: "center-vgCB17hK",
                overflowWrap: "overflowWrap-vgCB17hK",
                start: "start-vgCB17hK"
            }
        },
        264013: (e, t, n) => {
            "use strict";
            n.d(t, {
                Counter: () => i
            });
            var o = n(497754),
                a = n.n(o),
                s = n(50959),
                r = n(406916),
                l = n.n(r);

            function i(e) {
                const {
                    className: t,
                    count: n,
                    compact: o = !0,
                    size: r = "xlarge",
                    color: i = "danger",
                    sign: c,
                    borderColor: u = "none",
                    "aria-label": d,
                    "aria-hidden": h,
                    disabled: m,
                    ...p
                } = e, b = p;
                let v;
                v = !("xxsmall" === r || "xxxsmall" === r) && n ? o && n >= 100 ? "99+" : c && n > 0 ? `+${n}` : n : "";
                const f = a()(t, l().counter, l()[r], l()[`color-${i}`], "none" !== u && l()[`borderColor-${u}`], m && l().disabled);
                return s.createElement("span", { ...b,
                    className: f,
                    "aria-label": d,
                    "aria-hidden": h
                }, v)
            }
        },
        941777: (e, t, n) => {
            "use strict";
            n.d(t, {
                Counter: () => o.Counter
            });
            var o = n(264013)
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
                presetDefault: () => a.presetDefault,
                presetPlatform: () => a.presetPlatform
            });
            var o = n(465201),
                a = n(741083)
        },
        909358: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsFirstRender: () => a,
                useIsNonFirstRender: () => s
            });
            var o = n(50959);

            function a() {
                const [e, t] = (0, o.useState)(!0);
                return (0, o.useEffect)((() => {
                    t(!1)
                }), []), e
            }

            function s() {
                return !a()
            }
        },
        405964: (e, t, n) => {
            "use strict";
            n.d(t, {
                useFocus: () => a
            });
            var o = n(50959);

            function a(e, t) {
                const [n, a] = (0, o.useState)(!1);
                (0, o.useEffect)((() => {
                    t && n && a(!1)
                }), [t, n]);
                const s = {
                    onFocus: (0, o.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || a(!0)
                    }), [e]),
                    onBlur: (0, o.useCallback)((function(t) {
                        void 0 !== e && e.current !== t.target || a(!1)
                    }), [e])
                };
                return [n, s]
            }
        },
        662929: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMergedRefs: () => s
            });
            var o = n(50959),
                a = n(551080);

            function s(e) {
                return (0, o.useCallback)((0, a.mergeRefs)(e), e)
            }
        },
        444530: (e, t, n) => {
            "use strict";
            n.d(t, {
                useResizeObserver: () => r
            });
            var o = n(50959),
                a = n(774218),
                s = n(267521);

            function r(e, t = []) {
                const {
                    callback: n,
                    ref: r = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), l = (0, o.useRef)(null), i = (0, o.useRef)(n);
                i.current = n;
                const c = (0, s.useFunctionalRefObject)(r),
                    u = (0, o.useCallback)((e => {
                        c(e), null !== l.current && (l.current.disconnect(), null !== e && l.current.observe(e))
                    }), [c, l]);
                return (0, a.useIsomorphicLayoutEffect)((() => (l.current = new ResizeObserver(((e, t) => {
                    i.current(e, t)
                })), c.current && u(c.current), () => {
                    l.current ? .disconnect()
                })), [c, ...t]), u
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
                SubmenuContext: () => a,
                SubmenuHandler: () => s
            });
            var o = n(50959);
            const a = o.createContext(null);

            function s(e) {
                const [t, n] = (0, o.useState)(null), s = (0, o.useRef)(null), r = (0, o.useRef)(new Map);
                return (0, o.useEffect)((() => () => {
                    null !== s.current && clearTimeout(s.current)
                }), []), o.createElement(a.Provider, {
                    value: {
                        current: t,
                        setCurrent: function(e) {
                            null !== s.current && (clearTimeout(s.current), s.current = null);
                            null === t ? n(e) : s.current = setTimeout((() => {
                                s.current = null, n(e)
                            }), 100)
                        },
                        registerSubmenu: function(e, t) {
                            return r.current.set(e, t), () => {
                                r.current.delete(e)
                            }
                        },
                        isSubmenuNode: function(e) {
                            return Array.from(r.current.values()).some((t => t(e)))
                        }
                    }
                }, e.children)
            }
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

            function a(e) {
                return o([e])
            }
            n.d(t, {
                isomorphicRef: () => a,
                mergeRefs: () => o
            })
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
        495217: (e, t, n) => {
            "use strict";
            n.d(t, {
                CircleLogo: () => o.CircleLogo,
                hiddenCircleLogoClass: () => o.hiddenCircleLogoClass
            });
            var o = n(884566)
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
                Menu: () => f
            });
            var o = n(50959),
                a = n(497754),
                s = n.n(a),
                r = n(650151),
                l = n(982367),
                i = n(982528),
                c = n(670797),
                u = n(224743),
                d = n(351290),
                h = n(799786),
                m = n(906481),
                p = n(377318),
                b = n(205808);
            const v = b;
            class f extends o.PureComponent {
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
                            } = this.props, o = (0, r.ensureNotNull)(this._containerRef);
                            let a = o.getBoundingClientRect();
                            const s = document.documentElement.clientHeight,
                                i = document.documentElement.clientWidth,
                                c = this.props.closeOnScrollOutsideOffset ? ? 0;
                            let u = s - 0 - c;
                            const d = a.height > u;
                            if (d) {
                                (0, r.ensureNotNull)(this._scrollWrapRef).style.overflowY = "scroll", a = o.getBoundingClientRect()
                            }
                            const {
                                width: h,
                                height: m
                            } = a, p = "function" == typeof n ? n({
                                contentWidth: h,
                                contentHeight: m,
                                availableWidth: i,
                                availableHeight: s
                            }) : n, b = p ? .indentFromWindow ? .left ? ? 0, v = i - (p.overrideWidth ? ? h) - (p ? .indentFromWindow ? .right ? ? 0), f = (0, l.clamp)(p.x, b, Math.max(b, v)), g = (p ? .indentFromWindow ? .top ? ? 0) + c, C = s - (p.overrideHeight ? ? m) - (p ? .indentFromWindow ? .bottom ? ? 0);
                            let x = (0, l.clamp)(p.y, g, Math.max(g, C));
                            if (p.forbidCorrectYCoord && x < p.y && (u -= p.y - x, x = p.y), t && void 0 !== this.props.closeOnScrollOutsideOffset && p.y <= this.props.closeOnScrollOutsideOffset) return void this._handleGlobalClose(!0);
                            const y = p.overrideHeight ? ? (d ? u : void 0);
                            this.setState({
                                appearingMenuHeight: t ? this.state.appearingMenuHeight : y,
                                appearingMenuWidth: t ? this.state.appearingMenuWidth : p.overrideWidth,
                                appearingPosition: {
                                    x: f,
                                    y: x
                                },
                                isMeasureValid: !0
                            }, (() => {
                                this.props.doNotRestorePosition || this._restoreScrollPosition(), e && e()
                            }))
                        }, this._restoreScrollPosition = () => {
                            const e = document.activeElement,
                                t = (0, r.ensureNotNull)(this._containerRef);
                            if (null !== e && t.contains(e)) try {
                                e.scrollIntoView()
                            } catch (e) {} else(0, r.ensureNotNull)(this._scrollWrapRef).scrollTop = this._scroll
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
                            this._scroll = (0, r.ensureNotNull)(this._scrollWrapRef).scrollTop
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
                        "aria-labelledby": a,
                        "aria-activedescendant": r,
                        "aria-hidden": l,
                        "aria-describedby": u,
                        "aria-invalid": d,
                        children: h,
                        minWidth: v,
                        theme: f = b,
                        className: C,
                        maxHeight: x,
                        onMouseOver: y,
                        onMouseOut: k,
                        onKeyDown: R,
                        onFocus: S,
                        onBlur: w
                    } = this.props, {
                        appearingMenuHeight: _,
                        appearingMenuWidth: E,
                        appearingPosition: N,
                        isMeasureValid: T
                    } = this.state, I = {
                        "--ui-kit-menu-max-width": `${N&&N.x}px`,
                        maxWidth: "calc(100vw - var(--ui-kit-menu-max-width) - 6px)"
                    };
                    return o.createElement(p.MenuContext.Provider, {
                        value: this
                    }, o.createElement(m.SubmenuHandler, null, o.createElement(c.SlotContext.Provider, {
                        value: this._manager
                    }, o.createElement("div", {
                        id: e,
                        role: t,
                        "aria-label": n,
                        "aria-labelledby": a,
                        "aria-activedescendant": r,
                        "aria-hidden": l,
                        "aria-describedby": u,
                        "aria-invalid": d,
                        className: s()(C, f.menuWrap, !T && f.isMeasuring),
                        style: {
                            height: _,
                            left: N && N.x,
                            minWidth: v,
                            position: "fixed",
                            top: N && N.y,
                            width: E,
                            ...this.props.limitMaxWidth && I
                        },
                        "data-name": this.props["data-name"],
                        "data-qa-id": this.props.dataQaId,
                        "data-tooltip-show-on-focus": this.props["data-tooltip-show-on-focus"],
                        ref: this._handleContainerRef,
                        onScrollCapture: this.props.onScroll,
                        onContextMenu: i.preventDefaultForContextMenu,
                        tabIndex: this.props.tabIndex,
                        onMouseOver: y,
                        onMouseOut: k,
                        onKeyDown: R,
                        onFocus: S,
                        onBlur: w
                    }, o.createElement("div", {
                        className: s()(f.scrollWrap, !this.props.noMomentumBasedScroll && f.momentumBased),
                        style: {
                            overflowY: void 0 !== _ ? "scroll" : "auto",
                            maxHeight: x
                        },
                        onScrollCapture: this._handleScroll,
                        ref: this._handleScrollWrapRef
                    }, o.createElement(g, {
                        className: f.menuBox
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
                const t = (0, r.ensureNotNull)((0, o.useContext)(m.SubmenuContext)),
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
            f.contextType = m.SubmenuContext
        },
        634993: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_POPUP_MENU_ITEM_THEME: () => u,
                PopupMenuItem: () => h
            });
            var o = n(50959),
                a = n(497754),
                s = n(345848),
                r = n(224743),
                l = n(495217),
                i = n(184277),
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
                    labelRowClassName: m,
                    labelClassName: p,
                    toolboxClassName: b,
                    shortcut: v,
                    forceShowShortcuts: f,
                    icon: g,
                    iconClassname: C,
                    isActive: x,
                    isDisabled: y,
                    isHovered: k,
                    appearAsDisabled: R,
                    label: S,
                    link: w,
                    showToolboxOnHover: _,
                    showToolboxOnFocus: E,
                    target: N,
                    rel: T,
                    toolbox: I,
                    toolboxRole: M,
                    reference: O,
                    onMouseOut: F,
                    onMouseOver: B,
                    onKeyDown: W,
                    suppressToolboxClick: P = !0,
                    theme: D = c,
                    tabIndex: z,
                    tagName: A,
                    renderComponent: H,
                    roundedIcon: L,
                    iconAriaProps: J,
                    circleLogo: V,
                    dontClosePopup: q,
                    onClick: j,
                    onClickArg: K,
                    trackEventObject: G,
                    trackMouseWheelClick: U,
                    trackRightClick: Q,
                    startSlot: $,
                    ...Y
                } = e, X = (0, o.useRef)(null), Z = (0, o.useMemo)((() => function(e) {
                    function t(t) {
                        const {
                            reference: n,
                            ...a
                        } = t, s = e ? ? (a.href ? "a" : "div"), r = "a" === s ? a : function(e) {
                            const {
                                download: t,
                                href: n,
                                hrefLang: o,
                                media: a,
                                ping: s,
                                rel: r,
                                target: l,
                                type: i,
                                referrerPolicy: c,
                                ...u
                            } = e;
                            return u
                        }(a);
                        return o.createElement(s, { ...r,
                            ref: n
                        })
                    }
                    return t.displayName = `DefaultComponent(${e})`, t
                }(A)), [A]), ee = H ? ? Z;
                return o.createElement(ee, { ...Y,
                    id: t,
                    role: n,
                    className: a(u, D.item, g && D.withIcon, {
                        [D.isActive]: x,
                        [D.isDisabled]: y || R,
                        [D.hovered]: k
                    }),
                    title: h,
                    href: w,
                    target: N,
                    rel: T,
                    reference: function(e) {
                        X.current = e, "function" == typeof O && O(e);
                        "object" == typeof O && (O.current = e)
                    },
                    onClick: function(e) {
                        if (y) return;
                        G && (0, s.trackEvent)(G.category, G.event, G.label);
                        j && j(K, e);
                        q || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: (0, i.isKeyboardClick)(e) ? "keyboard" : "mouse"
                            }
                        })), (0, r.globalCloseMenu)())
                    },
                    onContextMenu: function(e) {
                        G && Q && (0, s.trackEvent)(G.category, G.event, `${G.label}_rightClick`)
                    },
                    onMouseUp: function(e) {
                        if (1 === e.button && w && G) {
                            let e = G.label;
                            U && (e += "_mouseWheelClick"), (0, s.trackEvent)(G.category, G.event, e)
                        }
                    },
                    onMouseOver: B,
                    onMouseOut: F,
                    onKeyDown: W,
                    tabIndex: z
                }, V && o.createElement(l.CircleLogo, { ...J,
                    className: c["disclosure-item-circle-logo"],
                    size: "xxxsmall",
                    logoUrl: V.logoUrl,
                    placeholderLetter: "placeholderLetter" in V ? V.placeholderLetter : void 0
                }), $ && o.createElement("span", {
                    className: D.startSlot
                }, $), g && o.createElement("span", {
                    "aria-label": J && J["aria-label"],
                    "aria-hidden": J && Boolean(J["aria-hidden"]),
                    className: a(D.icon, L && c["round-icon"], C),
                    dangerouslySetInnerHTML: {
                        __html: g
                    }
                }), o.createElement("span", {
                    className: a(D.labelRow, m)
                }, o.createElement("span", {
                    className: a(D.label, p)
                }, S)), (void 0 !== v || f) && o.createElement("span", {
                    className: D.shortcut
                }, (te = v) && te.split("+").join(" + ")), void 0 !== I && o.createElement("span", {
                    role: M,
                    onClick: P ? d : void 0,
                    className: a(b, D.toolbox, {
                        [D.showOnHover]: _,
                        [D.showOnFocus]: E
                    })
                }, I));
                var te
            }
        },
        320116: (e, t, n) => {
            "use strict";
            n.d(t, {
                CloseDelegateContext: () => s
            });
            var o = n(50959),
                a = n(224743);
            const s = o.createContext(a.globalCloseDelegate)
        },
        45968: (e, t, n) => {
            "use strict";
            n.d(t, {
                PopupMenu: () => h
            });
            var o = n(50959),
                a = n(632227),
                s = n(688987),
                r = n(707533),
                l = n(175071),
                i = n(320116),
                c = n(685715),
                u = n(853970),
                d = n(600586);

            function h(e) {
                const {
                    controller: t,
                    children: n,
                    isOpened: h,
                    closeOnClickOutside: m = !0,
                    doNotCloseOn: p,
                    onClickOutside: b,
                    onClose: v,
                    onKeyboardClose: f,
                    "data-name": g = "popup-menu-container",
                    closeOnScrollOutsideOffset: C,
                    ...x
                } = e, y = (0, o.useContext)(i.CloseDelegateContext), k = o.useContext(d.MenuWidthContext), R = (0, o.useContext)(c.RemeasureDelegateContext), S = (0, u.useOutsideEvent)({
                    handler: function(e) {
                        b && b(e);
                        if (!m) return;
                        const t = (0, s.default)(p) ? p() : null == p ? [] : [p];
                        if (t.length > 0 && e.target instanceof Node)
                            for (const n of t) {
                                const t = a.findDOMNode(n);
                                if (t instanceof Node && t.contains(e.target)) return
                            }
                        v()
                    },
                    mouseDown: !0,
                    touchStart: !0
                });
                return h ? o.createElement(r.Portal, {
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
                }, o.createElement(l.Menu, { ...x,
                    onClose: v,
                    onKeyboardClose: f,
                    onScroll: function(t) {
                        const {
                            onScroll: n
                        } = e;
                        n && n(t)
                    },
                    customCloseDelegate: y,
                    customRemeasureDelegate: R,
                    ref: t,
                    "data-name": g,
                    limitMaxWidth: k.setMenuMaxWidth,
                    "data-tooltip-show-on-focus": "true",
                    closeOnScrollOutsideOffset: C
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
        599136: (e, t, n) => {
            "use strict";
            n.d(t, {
                CollapsedRoundTabsDisclosure: () => b
            });
            var o = n(50959),
                a = n(662929),
                s = n(79205),
                r = n(634993),
                l = n(217802),
                i = n(676864),
                c = n(694789),
                u = n(679293),
                d = n(56194),
                h = n(789882),
                m = n(602057),
                p = n(427692);

            function b(e) {
                const {
                    disabled: t,
                    isOpened: n,
                    enableActiveStateStyles: u,
                    disableFocusOutline: d,
                    fake: b,
                    items: f,
                    buttonText: g,
                    buttonPreset: C = "text",
                    buttonRef: x,
                    size: y,
                    variant: k,
                    isAnchorTabs: R,
                    isHighlighted: S,
                    onButtonClick: w,
                    onItemClick: _,
                    onClose: E
                } = e, N = (0, o.useRef)(null), T = (0, a.useMergedRefs)([x, N]), I = "text" === C ? void 0 : "xsmall" === y ? h : m;
                return o.createElement(l.PopupMenuDisclosureView, {
                    buttonRef: N,
                    listboxTabIndex: -1,
                    isOpened: n,
                    onClose: E,
                    listboxAria: {
                        "aria-hidden": !0
                    },
                    button: o.createElement(c.RoundTabsBaseButton, {
                        "aria-hidden": !0,
                        disabled: t,
                        active: n,
                        onClick: w,
                        ref: T,
                        tabIndex: -1,
                        size: y,
                        variant: k,
                        startIcon: I,
                        showCaret: "text" === C,
                        iconOnly: "meatballs" === C,
                        enableActiveStateStyles: u,
                        disableFocusOutline: d,
                        fake: b
                    }, g),
                    popupChildren: o.createElement(o.Fragment, null, "meatballs" === C && o.createElement(i.ToolWidgetMenuSummary, null, g), f.map((e => o.createElement(r.PopupMenuItem, {
                        key: e.id,
                        className: R ? p.linkItem : void 0,
                        onClick: _,
                        onClickArg: e,
                        isActive: S(e),
                        label: o.createElement(v, {
                            isHighlighted: S(e),
                            size: y,
                            variant: k,
                            disabled: e.disabled
                        }, e.children),
                        isDisabled: e.disabled,
                        link: "href" in e ? e.href : void 0,
                        rel: "rel" in e ? e.rel : void 0,
                        target: "target" in e ? e.target : void 0,
                        icon: e.startIcon,
                        toolbox: e.endIcon && o.createElement(s.Icon, {
                            icon: e.endIcon
                        }),
                        renderComponent: "renderComponent" in e ? e.renderComponent : void 0,
                        dontClosePopup: !0
                    }))))
                })
            }

            function v(e) {
                const {
                    isHighlighted: t,
                    size: n,
                    variant: a,
                    children: s,
                    disabled: r
                } = e, l = {
                    size: n ? ? u.defaultSize,
                    variant: a ? ? u.defaultVariant,
                    isHighlighted: t,
                    isCollapsed: !0,
                    disabled: r ? ? !1
                };
                return o.createElement(d.RoundTabContext.Provider, {
                    value: l
                }, s)
            }
        },
        506609: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundAnchorTabs: () => a.RoundAnchorTabs,
                RoundButtonTabs: () => o.RoundButtonTabs
            });
            var o = n(152382),
                a = n(590267);
            n(148307), n(50959), n(925033)
        },
        679293: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundTabContent: () => h,
                defaultSize: () => c,
                defaultVariant: () => u,
                useRoundTabClassNames: () => d
            });
            var o = n(50959),
                a = n(497754),
                s = n(169986),
                r = n(79205),
                l = n(602948),
                i = n(755840);
            const c = "xsmall",
                u = "primary";

            function d(e) {
                const t = (0, o.useContext)(s.CustomBehaviourContext),
                    {
                        size: n = "xsmall",
                        variant: r = "primary",
                        active: l,
                        fake: c,
                        startIcon: u,
                        endIcon: d,
                        showCaret: h,
                        iconOnly: m,
                        anchor: p,
                        enableActiveStateStyles: b = t.enableActiveStateStyles,
                        disableFocusOutline: v = !1,
                        tooltip: f,
                        disabled: g
                    } = e;
                return a(i.roundTabButton, i[n], i[r], u && i.withStartIcon, (d || h) && i.withEndIcon, m && i.iconOnly, l && i.selected, c && i.fake, p && i.enableCursorPointer, !b && i.disableActiveStateStyles, v && i.disableFocusOutline, f && "apply-common-tooltip", g && i.disabled)
            }

            function h(e) {
                const {
                    startIcon: t,
                    endIcon: n,
                    showCaret: s,
                    iconOnly: l,
                    children: c
                } = e;
                return o.createElement(o.Fragment, null, t && o.createElement(r.Icon, {
                    icon: t,
                    className: i.startIconWrap,
                    "aria-hidden": !0
                }), c && o.createElement("span", {
                    className: a(i.content, l && i.visuallyHidden)
                }, c), (!l && n || s) && o.createElement(m, {
                    icon: n,
                    showCaret: s
                }))
            }

            function m(e) {
                const {
                    icon: t,
                    showCaret: n
                } = e;
                return o.createElement(r.Icon, {
                    className: a(i.endIconWrap, n && i.caret),
                    icon: n ? l : t,
                    "aria-hidden": !0
                })
            }
        },
        56194: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundTabContext: () => o
            });
            const o = (0, n(50959).createContext)({
                size: "small",
                variant: "primary",
                isHighlighted: !1,
                isCollapsed: !1,
                disabled: !1
            })
        },
        694789: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundTabsBaseButton: () => s
            });
            var o = n(50959),
                a = n(679293);
            const s = (0, o.forwardRef)(((e, t) => {
                const {
                    id: n,
                    size: s,
                    variant: r,
                    active: l,
                    fake: i,
                    startIcon: c,
                    endIcon: u,
                    showCaret: d,
                    iconOnly: h,
                    children: m,
                    enableActiveStateStyles: p,
                    disableFocusOutline: b,
                    tooltip: v,
                    disabled: f,
                    ...g
                } = e;
                return o.createElement("button", { ...g,
                    id: n,
                    ref: t,
                    "data-tooltip": v,
                    className: (0, a.useRoundTabClassNames)({
                        size: s,
                        variant: r,
                        active: l,
                        fake: i,
                        startIcon: c,
                        endIcon: u,
                        showCaret: d,
                        iconOnly: h,
                        enableActiveStateStyles: p,
                        disableFocusOutline: b,
                        tooltip: v,
                        disabled: f
                    })
                }, o.createElement(a.RoundTabContent, {
                    startIcon: c,
                    endIcon: u,
                    showCaret: d,
                    iconOnly: h
                }, m))
            }));
            s.displayName = "RoundTabsBaseButton"
        },
        590267: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundAnchorTabs: () => b
            });
            var o = n(50959),
                a = n(444372),
                s = n(608636),
                r = n(14388),
                l = n(551080),
                i = n(679293),
                c = n(56194);

            function u(e) {
                const {
                    item: t,
                    highlighted: n,
                    handleItemRef: a,
                    reference: s,
                    onClick: u,
                    size: d,
                    variant: h,
                    active: m,
                    fake: p,
                    enableActiveStateStyles: b,
                    disableFocusOutline: v,
                    disabled: f,
                    ...g
                } = e, C = (0, o.useCallback)((e => {
                    f && e.preventDefault(), u && u(t)
                }), [u, t, f]), x = (0, o.useCallback)((e => {
                    a && a(t, e), (0, l.isomorphicRef)(s)(e)
                }), [t, a]), y = {
                    size: d ? ? i.defaultSize,
                    variant: h ? ? i.defaultVariant,
                    isHighlighted: Boolean(m),
                    isCollapsed: !1,
                    disabled: f ? ? !1
                }, k = t.renderComponent ? ? r.CustomComponentDefaultLink;
                return o.createElement(k, { ...g,
                    id: t.id,
                    onClick: C,
                    reference: x,
                    href: t.href,
                    rel: t.rel,
                    target: t.target,
                    className: (0, i.useRoundTabClassNames)({
                        size: d,
                        variant: h,
                        active: m,
                        fake: p,
                        startIcon: t.startIcon,
                        endIcon: t.endIcon,
                        anchor: !0,
                        enableActiveStateStyles: b,
                        disableFocusOutline: v,
                        disabled: f
                    })
                }, o.createElement(i.RoundTabContent, {
                    startIcon: t.startIcon,
                    endIcon: t.endIcon
                }, o.createElement(c.RoundTabContext.Provider, {
                    value: y
                }, t.children)))
            }
            var d = n(599136),
                h = n(148307),
                m = n(969680),
                p = n(596157);

            function b(e) {
                const {
                    disabled: t,
                    moreButtonText: r = a.t(null, void 0, n(437117)),
                    moreButtonPreset: l,
                    size: i,
                    variant: c,
                    align: b,
                    onActivate: v = () => {},
                    isActive: f,
                    style: g = {},
                    ariaCurrentValue: C,
                    "data-name": x = "round-tabs-anchors"
                } = e, y = (0, h.getRoundTabsGap)(i), {
                    enableActiveStateStyles: k,
                    moreButtonRef: R,
                    setItemRef: S,
                    getBindings: w,
                    handleMoreButtonClick: _,
                    handleCollapsedItemClick: E,
                    scrollWrapBinding: N,
                    overflowBehaviour: T,
                    tablistBinding: I,
                    visibleTabs: M,
                    hiddenTabs: O,
                    handleActivate: F,
                    isMobileTouch: B,
                    getItemId: W,
                    isDisclosureOpened: P,
                    isHighlighted: D,
                    closeDisclosure: z
                } = (0, p.useTabsMainHandlers)(s.TabNames.RoundButtonTabs, { ...e,
                    onActivate: v
                }, {
                    isRtl: m.isRtl,
                    scrollIntoViewOptions: {
                        additionalScroll: y
                    },
                    gap: y
                });
                return o.createElement("div", { ...N,
                    className: (0, h.getRoundTabsScrollWrapClassNames)({
                        overflowBehaviour: T
                    }),
                    style: { ...g,
                        "--ui-lib-roundTabs-gap": `${y}px`
                    },
                    "data-name": x
                }, o.createElement("div", { ...I,
                    className: (0, h.getRoundTabsInnerWrapClassNames)({
                        align: b,
                        overflowBehaviour: T
                    })
                }, M.map((e => o.createElement(u, { ...w(e),
                    key: e.id,
                    item: e,
                    onClick: () => F(e),
                    variant: c,
                    size: i,
                    enableActiveStateStyles: k,
                    disableFocusOutline: B,
                    "aria-current": f(e) ? C : void 0,
                    reference: S(W(e)),
                    ...e.dataId && {
                        "data-id": e.dataId
                    }
                }))), O.map((e => o.createElement(u, { ...w(e),
                    key: e.id,
                    item: e,
                    variant: c,
                    size: i,
                    reference: S(W(e)),
                    fake: !0
                }))), "collapse" === T && o.createElement(d.CollapsedRoundTabsDisclosure, {
                    disabled: t,
                    isOpened: P,
                    items: O,
                    buttonText: r,
                    buttonPreset: l,
                    buttonRef: R,
                    isHighlighted: D,
                    onButtonClick: _,
                    onItemClick: E,
                    onClose: z,
                    variant: c,
                    size: i,
                    enableActiveStateStyles: k,
                    disableFocusOutline: B,
                    fake: 0 === O.length,
                    isAnchorTabs: !0
                })))
            }
        },
        925033: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundButtonTabsImpl: () => v
            });
            var o = n(50959),
                a = n(497754),
                s = n(444372),
                r = n(969680),
                l = n(596157),
                i = n(608636),
                c = n(551080),
                u = n(679293),
                d = n(694789),
                h = n(56194);

            function m(e) {
                const {
                    item: t,
                    highlighted: n,
                    handleItemRef: a,
                    reference: s,
                    onClick: r,
                    ...l
                } = e, i = (0, o.useCallback)((e => {
                    l.disabled && e.preventDefault(), r && r(t)
                }), [r, t, l.disabled]), m = (0, o.useCallback)((e => {
                    a && a(t, e), (0, c.isomorphicRef)(s)(e)
                }), [t, a]), p = {
                    size: l.size ? ? u.defaultSize,
                    variant: l.variant ? ? u.defaultVariant,
                    isHighlighted: Boolean(l.active),
                    isCollapsed: !1,
                    disabled: l.disabled ? ? !1
                };
                return o.createElement(d.RoundTabsBaseButton, { ...l,
                    id: t.id,
                    onClick: i,
                    ref: m,
                    startIcon: t.startIcon,
                    endIcon: t.endIcon,
                    tooltip: t.tooltip,
                    "aria-label": "radio" === l.role ? t.children : void 0
                }, o.createElement(h.RoundTabContext.Provider, {
                    value: p
                }, t.children))
            }
            var p = n(599136),
                b = n(148307);

            function v(e) {
                const {
                    children: t,
                    disabled: c,
                    moreButtonText: u = s.t(null, void 0, n(437117)),
                    moreButtonPreset: d,
                    className: h,
                    size: v,
                    variant: f,
                    align: g,
                    style: C = {},
                    "data-name": x,
                    isRadioGroup: y,
                    "aria-controls": k
                } = e, R = (0, b.getRoundTabsGap)(v), {
                    enableActiveStateStyles: S,
                    moreButtonRef: w,
                    setItemRef: _,
                    getBindings: E,
                    handleMoreButtonClick: N,
                    handleCollapsedItemClick: T,
                    scrollWrapBinding: I,
                    overflowBehaviour: M,
                    tablistBinding: O,
                    visibleTabs: F,
                    hiddenTabs: B,
                    handleActivate: W,
                    isMobileTouch: P,
                    getItemId: D,
                    isDisclosureOpened: z,
                    isHighlighted: A,
                    closeDisclosure: H
                } = (0, l.useTabsMainHandlers)(i.TabNames.RoundButtonTabs, e, {
                    isRtl: r.isRtl,
                    scrollIntoViewOptions: {
                        additionalScroll: R
                    },
                    isRadioGroup: y,
                    gap: R
                });
                return o.createElement("div", { ...I,
                    className: a((0, b.getRoundTabsScrollWrapClassNames)({
                        overflowBehaviour: M
                    }), h),
                    style: { ...C,
                        "--ui-lib-roundTabs-gap": `${R}px`
                    },
                    "data-name": x
                }, o.createElement("div", { ...O,
                    className: (0, b.getRoundTabsInnerWrapClassNames)({
                        align: g,
                        overflowBehaviour: M
                    })
                }, F.map((e => o.createElement(m, { ...E(e),
                    key: e.id,
                    item: e,
                    onClick: () => W(e),
                    variant: f,
                    size: v,
                    enableActiveStateStyles: S,
                    disableFocusOutline: P,
                    reference: _(D(e)),
                    ...e.dataId && {
                        "data-id": e.dataId
                    },
                    "aria-controls": k
                }))), B.map((e => o.createElement(m, { ...E(e),
                    key: e.id,
                    item: e,
                    variant: f,
                    size: v,
                    reference: _(D(e)),
                    "aria-controls": k,
                    fake: !0
                }))), o.createElement(p.CollapsedRoundTabsDisclosure, {
                    disabled: c,
                    isOpened: z,
                    items: B,
                    buttonText: u,
                    buttonPreset: d,
                    buttonRef: w,
                    isHighlighted: A,
                    onButtonClick: N,
                    onItemClick: T,
                    onClose: H,
                    variant: f,
                    size: v,
                    enableActiveStateStyles: S,
                    disableFocusOutline: P,
                    fake: 0 === B.length
                }), t))
            }
        },
        152382: (e, t, n) => {
            "use strict";
            n.d(t, {
                RoundButtonTabs: () => s
            });
            var o = n(50959),
                a = n(925033);

            function s(e) {
                const {
                    "data-name": t = "round-tabs-buttons",
                    ...n
                } = e;
                return o.createElement(a.RoundButtonTabsImpl, { ...n,
                    "data-name": t
                })
            }
        },
        148307: (e, t, n) => {
            "use strict";
            n.d(t, {
                getRoundTabsGap: () => l,
                getRoundTabsInnerWrapClassNames: () => r,
                getRoundTabsScrollWrapClassNames: () => s
            });
            var o = n(497754),
                a = (n(222463), n(846503), n(586240), n(70408));

            function s(e) {
                const {
                    overflowBehaviour: t
                } = e;
                return o(a.scrollWrap, "scroll" === t && a.overflowScroll, "wrap" === t && a.overflowWrap)
            }

            function r(e) {
                const {
                    align: t = "start"
                } = e;
                return o(a.roundTabs, a[t])
            }

            function l(e = "xsmall") {
                switch (e) {
                    case "small":
                        return 8;
                    case "xsmall":
                        return 4;
                    default:
                        return 16
                }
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
        879619: e => {
            e.exports = {
                title: "title-u3QJgF_p"
            }
        },
        676864: (e, t, n) => {
            "use strict";
            n.d(t, {
                ToolWidgetMenuSummary: () => r
            });
            var o = n(50959),
                a = n(497754),
                s = n(879619);

            function r(e) {
                return o.createElement("div", {
                    className: a(e.className, s.title)
                }, e.children)
            }
        },
        789882: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm6 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>'
        },
        602057: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M9 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm8 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>'
        }
    }
]);