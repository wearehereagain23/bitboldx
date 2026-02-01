(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [84716], {
        648692: e => {
            e.exports = {
                wrap: "wrap-HXzRntFl",
                input: "input-HXzRntFl",
                box: "box-HXzRntFl",
                hoverDot: "hoverDot-HXzRntFl",
                red: "red-HXzRntFl",
                blue: "blue-HXzRntFl",
                green: "green-HXzRntFl",
                orange: "orange-HXzRntFl",
                purple: "purple-HXzRntFl",
                cyan: "cyan-HXzRntFl",
                pink: "pink-HXzRntFl",
                large: "large-HXzRntFl",
                pickerDot: "pickerDot-HXzRntFl"
            }
        },
        916067: e => {
            e.exports = {
                wrapper: "wrapper-BZLCGWlx",
                buttons: "buttons-BZLCGWlx",
                colorSelectButton: "colorSelectButton-BZLCGWlx"
            }
        },
        534426: e => {
            e.exports = {
                wrapper: "wrapper-xPNB6vOB",
                selector: "selector-xPNB6vOB",
                arrowLeft: "arrowLeft-xPNB6vOB",
                colorSelectButton: "colorSelectButton-xPNB6vOB",
                popup: "popup-xPNB6vOB"
            }
        },
        986: e => {
            e.exports = {
                wrap: "wrap-erqqoDve",
                uiMarker: "uiMarker-erqqoDve",
                red: "red-erqqoDve",
                blue: "blue-erqqoDve",
                green: "green-erqqoDve",
                orange: "orange-erqqoDve",
                purple: "purple-erqqoDve",
                cyan: "cyan-erqqoDve",
                pink: "pink-erqqoDve",
                uiMarker__small: "uiMarker__small-erqqoDve"
            }
        },
        984436: e => {
            e.exports = {
                container: "container-hEv0no2M",
                visible: "visible-hEv0no2M",
                forceVisible: "forceVisible-hEv0no2M"
            }
        },
        447429: e => {
            e.exports = {
                item: "item-GJX1EXhk",
                interactive: "interactive-GJX1EXhk",
                hovered: "hovered-GJX1EXhk",
                disabled: "disabled-GJX1EXhk",
                active: "active-GJX1EXhk",
                shortcut: "shortcut-GJX1EXhk",
                normal: "normal-GJX1EXhk",
                big: "big-GJX1EXhk",
                iconCell: "iconCell-GJX1EXhk",
                icon: "icon-GJX1EXhk",
                content: "content-GJX1EXhk",
                label: "label-GJX1EXhk",
                checked: "checked-GJX1EXhk",
                toolbox: "toolbox-GJX1EXhk",
                showToolboxOnHover: "showToolboxOnHover-GJX1EXhk",
                arrowIcon: "arrowIcon-GJX1EXhk",
                subMenu: "subMenu-GJX1EXhk",
                invisibleHotkey: "invisibleHotkey-GJX1EXhk"
            }
        },
        405264: e => {
            e.exports = {
                item: "item-WJDah4zD",
                emptyIcons: "emptyIcons-WJDah4zD",
                loading: "loading-WJDah4zD",
                disabled: "disabled-WJDah4zD",
                interactive: "interactive-WJDah4zD",
                hovered: "hovered-WJDah4zD",
                normal: "normal-WJDah4zD",
                big: "big-WJDah4zD",
                icon: "icon-WJDah4zD",
                label: "label-WJDah4zD",
                title: "title-WJDah4zD",
                nested: "nested-WJDah4zD",
                shortcut: "shortcut-WJDah4zD",
                remove: "remove-WJDah4zD"
            }
        },
        868745: e => {
            e.exports = {
                separator: "separator-Ymxd0dt_"
            }
        },
        276773: e => {
            e.exports = {
                "default-drawer-min-top-distance": "100px",
                wrap: "wrap-_HnK0UIN",
                positionBottom: "positionBottom-_HnK0UIN",
                backdrop: "backdrop-_HnK0UIN",
                drawer: "drawer-_HnK0UIN",
                positionLeft: "positionLeft-_HnK0UIN"
            }
        },
        160794: (e, t, o) => {
            "use strict";
            o.d(t, {
                getActions: () => h
            });
            var n = o(50959),
                a = o(444372),
                i = o(604e3),
                r = o(547989),
                l = o(172073),
                s = o(779923),
                c = o(494966),
                u = o(345848),
                d = o(810978),
                m = o(24064);

            function h(e, t, h, v) {
                const p = function(e, t, s, h) {
                    const v = a.t(null, void 0, o(160589)).format({
                            symbol: (0, c.safeShortName)(t)
                        }),
                        p = e.getSymbolColor(t) || void 0,
                        g = {},
                        k = i.LIST_COLORS.map((e => {
                            const t = new l.Action({
                                actionId: "Watchlist.ChangeFlaggedGroupColor",
                                options: {
                                    label: (0, m.flaggedSymbolColorName)(e),
                                    onExecute: () => E(e),
                                    checkable: !0,
                                    checked: e === p
                                }
                            });
                            return g[e] = t, t
                        })),
                        E = o => {
                            h(), (0, d.runOrSigninWithFeature)((() => {
                                s.setColor(o), e.setSymbolsColor([t], s.getColor()), (0, u.trackEvent)("Watchlist", "Context menu", "Flag"), i.LIST_COLORS.forEach((e => {
                                    g[e].update({
                                        checked: e === s.getColor()
                                    })
                                }))
                            }), {
                                feature: "flaggedSymbolsColors",
                                source: "Set symbol color"
                            })
                        },
                        S = {
                            doNotCloseOnClick: !0
                        };
                    return [new l.Action({
                        actionId: "Watchlist.FlagSymbol",
                        options: {
                            label: v,
                            onExecute: () => E(s.getColor())
                        }
                    }), new l.Action({
                        actionId: "Watchlist.ChangeFlaggedGroupColor",
                        options: { ...S,
                            label: a.t(null, void 0, o(84151)),
                            subItems: k
                        },
                        customActionOptions: { ...S,
                            jsxLabel: n.createElement(r.LabelColorSelector, {
                                value: p,
                                onChange: E
                            })
                        }
                    })]
                }(e, t, h, v);
                return null !== e.getSymbolColor(t) && p.push(function(e, t) {
                    return new l.Action({
                        actionId: "Watchlist.UnflagSymbol",
                        options: {
                            label: a.t(null, void 0, o(967047)).format({
                                symbol: (0, c.safeShortName)(t)
                            }),
                            onExecute: () => {
                                e.setSymbolsColor([t], null), (0, u.trackEvent)("Watchlist", "Context menu", "Unflag")
                            }
                        }
                    })
                }(e, t)), p.push(function(e) {
                    return new l.Action({
                        actionId: "Watchlist.UnflagAllSymbols",
                        options: {
                            label: a.t(null, void 0, o(429678)),
                            onExecute: () => {
                                var t;
                                t = () => {
                                    e.clearAllSymbolsColor()
                                }, (0, s.showConfirm)({
                                    text: a.t(null, void 0, o(173837)),
                                    onConfirm: ({
                                        dialogClose: e
                                    }) => {
                                        t(), e()
                                    }
                                }), (0, u.trackEvent)("Watchlist", "Context menu", "Unflag all")
                            }
                        }
                    })
                }(e)), p
            }
        },
        230725: (e, t, o) => {
            "use strict";
            o.d(t, {
                ColorSelector: () => C
            });
            var n = o(50959),
                a = o(604e3),
                i = o(591800),
                r = o(364511),
                l = o(887208),
                s = o(432438),
                c = o(497754),
                u = o.n(c),
                d = o(79205),
                m = o(444372),
                h = o(948019),
                v = o(263361),
                p = o(676809),
                g = o(24122),
                k = o(648692);
            const E = (0, r.makeSwitchGroupItem)((function(e) {
                    const {
                        className: t,
                        value: i = a.ListColor.Red,
                        name: r,
                        checked: l
                    } = e, [s, c] = (0, v.useRovingTabindexElement)(null), E = (0, n.useContext)(h.ContextMenuContext), S = E ? .type ? ? "menu", C = i;
                    return n.createElement("label", {
                        ref: s,
                        tabIndex: c,
                        className: u()(t, k.wrap, "drawer" === S && k.large),
                        "data-color": C,
                        role: "menuitem",
                        "aria-label": m.t(null, {
                            replace: {
                                color: C
                            }
                        }, o(958673)),
                        "aria-checked": l
                    }, n.createElement("input", {
                        className: k.input,
                        type: "radio",
                        name: r,
                        value: i,
                        checked: l,
                        onChange: function() {
                            e.onChange && e.onChange(i)
                        },
                        onClick: l ? function() {
                            e.onClickIfChecked && e.onClickIfChecked(i)
                        } : void 0
                    }), n.createElement("div", {
                        className: u()(k.box, k[C], "drawer" === S && k.large)
                    }, l ? n.createElement(d.Icon, {
                        icon: p
                    }) : n.createElement("div", {
                        className: k.pickerDot
                    }, n.createElement(d.Icon, {
                        className: k.hoverDot,
                        icon: g
                    }))))
                })),
                S = [39, 37, 13, 32, 27];

            function C(e) {
                const {
                    buttonClassName: t,
                    value: o,
                    onSelectedClick: c,
                    fromKeyboard: u
                } = e, d = (0, n.useRef)(null), m = (0, n.useCallback)((e => {
                    if (!d.current || e.defaultPrevented) return;
                    const t = (0, i.hashFromEvent)(e);
                    if (!S.includes(t)) return;
                    e.preventDefault();
                    const n = (0, l.queryFocusableElements)(d.current).sort(l.navigationOrderComparator),
                        r = n.findIndex((e => e === document.activeElement));
                    if (-1 === r) return;
                    const c = n[r];
                    let u;
                    switch (t) {
                        case 13:
                        case 32:
                            v(c.dataset.color || a.ListColor.Red);
                            break;
                        case 27:
                            v(o)
                    }
                    switch ((0, l.mapKeyCodeToDirection)(t)) {
                        case "inlineNext":
                            u = n[r + 1] || n[0];
                            break;
                        case "inlinePrev":
                            u = n[r - 1] || n[n.length - 1]
                    }
                    u instanceof HTMLLabelElement && ((0, s.becomeSecondaryElement)(c), (0, s.becomeMainElement)(u), u.focus())
                }), []);
                (0, n.useLayoutEffect)((() => {
                    if (!u) return;
                    const e = document.activeElement,
                        t = d.current;
                    if (!t) return;
                    const [o] = (0, l.queryFocusableElements)(t).sort(l.navigationOrderComparator);
                    return o ? ((0, s.becomeMainElement)(o), o.focus(), () => {
                        e instanceof HTMLElement && e.focus()
                    }) : void 0
                }), []);
                const h = a.LIST_COLORS.map(((e, o) => n.createElement(E, {
                    key: o,
                    className: t,
                    onClickIfChecked: c,
                    value: e
                })));
                return n.createElement("menu", {
                    ref: d,
                    onKeyDown: m
                }, n.createElement(r.SwitchGroup, {
                    name: "color-selector",
                    onChange: v,
                    values: void 0 !== o ? [o] : []
                }, h));

                function v(t) {
                    e.onChange && void 0 !== t && e.onChange(t)
                }
            }
        },
        24064: (e, t, o) => {
            "use strict";
            o.d(t, {
                flaggedSymbolColorName: () => i
            });
            var n = o(604e3),
                a = o(444372);

            function i(e) {
                switch (e) {
                    case n.ListColor.Red:
                        return a.t(null, void 0, o(653893));
                    case n.ListColor.Green:
                        return a.t(null, void 0, o(831313));
                    case n.ListColor.Blue:
                        return a.t(null, void 0, o(747414));
                    case n.ListColor.Orange:
                        return a.t(null, void 0, o(721149));
                    case n.ListColor.Purple:
                        return a.t(null, void 0, o(321564));
                    case n.ListColor.Cyan:
                        return a.t(null, void 0, o(84535));
                    case n.ListColor.Pink:
                        return a.t(null, void 0, o(996355))
                }
            }
        },
        547989: (e, t, o) => {
            "use strict";
            o.d(t, {
                LabelColorSelector: () => l
            });
            var n = o(50959),
                a = o(230725),
                i = o(982528),
                r = o(916067);
            class l extends n.PureComponent {
                constructor() {
                    super(...arguments), this._onChange = e => {
                        this.props.onChange(e)
                    }
                }
                render() {
                    const {
                        value: e
                    } = this.props;
                    return n.createElement("span", {
                        className: r.wrapper
                    }, n.createElement("span", {
                        className: r.buttons,
                        onClick: i.preventDefault
                    }, n.createElement(a.ColorSelector, {
                        buttonClassName: r.colorSelectButton,
                        value: e,
                        onChange: this._onChange,
                        onSelectedClick: this._onChange
                    })))
                }
            }
        },
        857769: (e, t, o) => {
            "use strict";
            o.d(t, {
                PopupColorSelector: () => b
            });
            var n = o(50959),
                a = o(670797),
                i = o(642709),
                r = o(18182),
                l = o(332585),
                s = o(67812),
                c = o(762852),
                u = o(969680),
                d = o(707533),
                m = o(230725),
                h = o(778785),
                v = o(534426);
            class p extends n.PureComponent {
                constructor() {
                    super(...arguments), this._popUpElem = null, this._onChange = e => {
                        this.props.onSelectColor(e), this.props.hide()
                    }, this._onTargetMouseLeave = e => {
                        const t = !!e.relatedTarget.nodeName,
                            o = e.relatedTarget === this._popUpElem,
                            n = this._popUpElem && t && this._popUpElem.contains(e.relatedTarget);
                        o || n || this.props.hide()
                    }, this._onPopUpMouseLeave = e => {
                        const t = !!e.nativeEvent.relatedTarget.nodeName,
                            o = e.nativeEvent.relatedTarget === this.props.elem,
                            n = t && this.props.elem.contains(e.nativeEvent.relatedTarget);
                        o || n || this.props.hide()
                    }, this._onTouchStart = e => {
                        const t = !!e.target.nodeName,
                            o = e.target === this.props.elem,
                            n = e.target === this._popUpElem,
                            a = t && this.props.elem.contains(e.target),
                            i = this._popUpElem && t && this._popUpElem.contains(e.target);
                        o || a || n || i || this.props.hide()
                    }, this._setPopUpElem = e => {
                        this._popUpElem = e
                    }
                }
                componentDidMount() {
                    document.documentElement && (h.mobiletouch ? document.documentElement.addEventListener("touchstart", this._onTouchStart) : (this.props.elem.addEventListener("mouseleave", this._onTargetMouseLeave), document.body.addEventListener("scroll", this.props.hide)))
                }
                componentWillUnmount() {
                    document.documentElement && (h.mobiletouch ? document.documentElement.removeEventListener("touchstart", this._onTouchStart) : this.props.elem && (this.props.elem.removeEventListener("mouseleave", this._onTargetMouseLeave), document.documentElement.removeEventListener("scroll", this.props.hide)))
                }
                render() {
                    const e = {
                        top: 0,
                        left: 0
                    };
                    if (this.props.elem) {
                        const t = this.props.elem.getBoundingClientRect();
                        e.top = t.top + t.height / 2, e.left = t.left + ((0, u.isRtl)() ? 0 : t.width)
                    }
                    return n.createElement(d.Portal, null, n.createElement("div", {
                        style: e,
                        className: v.popup,
                        ref: this._setPopUpElem,
                        onMouseLeave: h.mobiletouch ? void 0 : this._onPopUpMouseLeave
                    }, n.createElement("div", {
                        className: v.wrapper
                    }, n.createElement("div", {
                        className: v.selector
                    }, n.createElement("div", {
                        className: v.arrowLeft
                    }), n.createElement(m.ColorSelector, {
                        buttonClassName: v.colorSelectButton,
                        value: this.props.currentColor,
                        fromKeyboard: this.props.fromKeyboard,
                        onChange: this._onChange
                    })))))
                }
            }
            var g = o(948019);

            function k(e) {
                const {
                    actions: t,
                    ...o
                } = e;
                return n.createElement(r.MatchMedia, {
                    rule: i.DialogBreakpoints.TabletSmall
                }, (e => e && t ? n.createElement(l.DrawerManager, null, n.createElement(g.ContextMenuContext.Provider, {
                    value: {
                        type: "drawer"
                    }
                }, n.createElement(c.Drawer, {
                    onClose: o.hide,
                    position: "Bottom"
                }, n.createElement(s.ContextMenuList, {
                    items: t
                })))) : n.createElement(p, { ...o
                })))
            }
            var E = o(687341);
            let S = null,
                C = null;
            var b;
            ! function(e) {
                function t() {
                    S && C ? .unmount()
                }
                e.show = function(e) {
                    S || (S = document.createElement("div")), t(), C = (0, E.createReactRoot)(n.createElement(a.SlotContext.Provider, {
                        value: e.manager || null
                    }, n.createElement(k, { ...e,
                        hide: t
                    })), S)
                }, e.hide = t
            }(b || (b = {}))
        },
        993110: (e, t, o) => {
            "use strict";
            o.d(t, {
                SymbolMarker: () => u,
                createSymbolMarkerStandalone: () => m
            });
            o(142492);
            var n = o(833367),
                a = o(330074),
                i = o(857769),
                r = o(60454),
                l = o(642709),
                s = o(160794),
                c = o(810978);
            class u {
                constructor(e) {
                    this._service = (0, a.getMarkedSymbolsListServiceInstance)(), this._colorManager = new r.ColorManager({
                        context: r.ColorContext.SymbolMarker
                    }), this._classes = [], this._onClick = e => {
                        e.preventDefault();
                        const t = () => {
                                const t = (0, s.getActions)(this._service, this._symbol, this._colorManager, i.PopupColorSelector.hide),
                                    o = this._colorManager.getColor(),
                                    n = {
                                        elem: this._uimarker.getElem(),
                                        currentColor: o,
                                        onSelectColor: this._onSelectColor,
                                        actions: t,
                                        manager: this._opts.manager,
                                        fromKeyboard: e instanceof KeyboardEvent
                                    };
                                window.matchMedia(l.DialogBreakpoints.TabletSmall).matches ? i.PopupColorSelector.show(n) : null === this._color ? (i.PopupColorSelector.show(n), this._service.setSymbolsColor([this._symbol], o)) : (i.PopupColorSelector.hide(), this._service.setSymbolsColor([this._symbol], null))
                            },
                            o = window.is_authenticated;
                        (0, c.runOrSigninWithFeature)((() => {
                            o && (this._opts.onClick ? this._opts.onClick(this._symbol, t) : t())
                        }), {
                            feature: "flaggedSymbolsColors",
                            source: "Set symbol color"
                        })
                    }, this._onSelectColor = e => {
                        this._colorManager.setColor(e), this._service.setSymbolsColor([this._symbol], this._colorManager.getColor())
                    }, this._onDblClick = e => {
                        e.preventDefault()
                    }, this._onChange = () => {
                        this._setState(this._service.getSymbolColor(this._symbol))
                    }, this._opts = e, this._symbol = e.symbol, this._color = e.color || this._service.getSymbolColor(this._symbol), this._uimarker = new n.UiMarker({
                        color: this._color,
                        container: e.container,
                        onClick: this._onClick,
                        onDblClick: this._onDblClick,
                        specialImage: e.specialImage
                    }), e.className && this.setClassName(e.className), null !== this._color && this._addActiveClassName(), this._service.onSymbolChange(this._symbol, this._onChange)
                }
                updateSubscription() {
                    this._setState(this._service.getSymbolColor(this._symbol))
                }
                bindTo(e, t) {
                    this._service.offSymbolChange(this._symbol, this._onChange), this._symbol = e, this._uimarker.appendTo(t), this._setState(this._service.getSymbolColor(e)), this._service.onSymbolChange(e, this._onChange)
                }
                unbind() {
                    this._service.offSymbolChange(this._symbol, this._onChange), this._uimarker.detach()
                }
                getElem() {
                    return this._uimarker.getElem()
                }
                isMarked() {
                    return null !== this._color
                }
                setClassName(e) {
                    this._uimarker.getElem().classList.remove(...this._classes), this._classes = e.split(" ").filter(Boolean), this._uimarker.getElem().classList.add(...this._classes)
                }
                destroy() {
                    this.unbind(), delete this._uimarker, delete this._opts
                }
                toggle(e) {
                    this._onClick(e)
                }
                _setState(e) {
                    const t = this.isMarked();
                    this._color = e, null !== this._color ? (this._uimarker.setColor(this._color), this._addActiveClassName()) : (this._uimarker.removeColor(), this._removeActiveClassName()), void 0 !== this._opts.onMarkedChanged && t !== this.isMarked() && this._opts.onMarkedChanged()
                }
                _addActiveClassName() {
                    this._opts.activeClassName && this._uimarker.addClass(this._opts.activeClassName)
                }
                _removeActiveClassName() {
                    this._opts.activeClassName && this._uimarker.removeClass(this._opts.activeClassName)
                }
            }
            class d extends u {
                constructor(e) {
                    super(e), this._onInit = () => {
                        this.updateSubscription()
                    }, this._service.onInit(this._onInit)
                }
                destroy() {
                    this._service.offInit(this._onInit), super.destroy()
                }
            }

            function m(e) {
                return new d(e)
            }
        },
        833367: (e, t, o) => {
            "use strict";
            o.d(t, {
                UiMarker: () => s
            });
            var n = o(604e3),
                a = o(778785),
                i = o(497754),
                r = o(904799),
                l = o(986);
            class s {
                constructor(e) {
                    this._onClick = e => {
                        this._opts.onClick && this._opts.onClick(e)
                    }, this._onDblClick = e => {
                        this._opts.onDblClick && this._opts.onDblClick(e)
                    }, this._container = e.container, this._opts = e, this._elem = this._render(e), this._addEventListeners()
                }
                setColor(e) {
                    this.removeColor(), this.addClass(l[e])
                }
                removeColor() {
                    this._elem.classList.remove(l[n.ListColor.Red], l[n.ListColor.Orange], l[n.ListColor.Purple], l[n.ListColor.Green], l[n.ListColor.Blue], l[n.ListColor.Cyan], l[n.ListColor.Pink])
                }
                addClass(e) {
                    this._elem.classList.add(e)
                }
                removeClass(e) {
                    this._elem.classList.remove(e)
                }
                getElem() {
                    return this._elem
                }
                appendTo(e) {
                    this.detach(), this._container = e, this._container.appendChild(this._elem), this._addEventListeners()
                }
                detach() {
                    this._removeEventListeners(), this._container && (this._container.removeChild(this._elem), delete this._container)
                }
                _render(e) {
                    const t = i(l.uiMarker, {
                            [e.className]: Boolean(e.className),
                            [l[e.color]]: Boolean(e.color)
                        }),
                        o = e.specialImage || r,
                        n = document.createElement("div");
                    return n.className = t, n.innerHTML = o, this._container && this._container.appendChild(n), n
                }
                _addEventListeners() {
                    if (this._opts.onClick) {
                        const e = a.mobiletouch ? "touchstart" : "click";
                        this._elem.addEventListener(e, this._onClick)
                    }
                    this._opts.onDblClick && this._elem.addEventListener("dblclick", this._onDblClick)
                }
                _removeEventListeners() {
                    if (this._opts.onClick) {
                        const e = a.mobiletouch ? "touchstart" : "click";
                        this._elem.removeEventListener(e, this._onClick)
                    }
                    this._opts.onDblClick && this._elem.removeEventListener("dblclick", this._onDblClick)
                }
            }
        },
        867023: (e, t, o) => {
            "use strict";
            o.d(t, {
                ErrorResponse: () => n
            });
            class n {
                constructor(e) {
                    this._status = e.status, this._statusText = e.statusText || ""
                }
                getInfo() {
                    return {
                        name: this.name,
                        status: this._status,
                        statusText: this._statusText,
                        message: this.message
                    }
                }
            }
        },
        685503: (e, t, o) => {
            "use strict";
            o.d(t, {
                HttpErrorResponse: () => a
            });
            var n = o(867023);
            class a extends n.ErrorResponse {
                constructor(e) {
                    super(e), this.name = "HttpErrorResponse", this._status >= 200 && this._status < 300 ? this.message = `Http failure during parsing for ${e.url||"(unknown url)"}` : this.message = `Http failure response for ${e.url||"(unknown url)"}: ${e.status} ${e.statusText}`
                }
            }
        },
        478710: (e, t, o) => {
            "use strict";
            o.d(t, {
                Flag: () => l
            });
            var n = o(50959),
                a = o(670797),
                i = o(993110),
                r = o(984436);
            class l extends n.Component {
                constructor() {
                    super(...arguments), this._symbolMarker = null, this._ref = null, this._handleRef = e => {
                        const {
                            symbol: t,
                            onClick: o,
                            className: n,
                            activeClassName: a,
                            forceVisible: l = !1
                        } = this.props;
                        null !== e && (this._symbolMarker = new i.SymbolMarker({
                            symbol: t,
                            className: n,
                            container: e,
                            activeClassName: a || (l ? r.forceVisible : r.visible),
                            onClick: (e, t) => {
                                o ? o(e, t) : t()
                            },
                            manager: this.context
                        })), this._ref = e
                    }
                }
                shouldComponentUpdate(e) {
                    return this.props.symbol !== e.symbol || this.props.className !== e.className
                }
                componentDidUpdate(e) {
                    const {
                        symbol: t,
                        className: o
                    } = this.props;
                    null !== this._ref && (t !== e.symbol && this._symbolMarker ? .bindTo(this.props.symbol, this._ref), o !== e.className && o && this._symbolMarker ? .setClassName(o))
                }
                componentWillUnmount() {
                    this._symbolMarker && this._symbolMarker.destroy()
                }
                render() {
                    return n.createElement("span", {
                        className: r.container,
                        ref: this._handleRef
                    })
                }
            }
            l.contextType = a.SlotContext
        },
        948019: (e, t, o) => {
            "use strict";
            o.d(t, {
                ContextMenuContext: () => n
            });
            const n = o(50959).createContext(null)
        },
        582997: (e, t, o) => {
            "use strict";
            o.d(t, {
                Hint: () => l
            });
            var n = o(50959),
                a = o(497754),
                i = o.n(a),
                r = o(447429);

            function l(e) {
                const {
                    text: t = "",
                    className: o
                } = e;
                return n.createElement("span", {
                    className: i()(r.shortcut, o)
                }, t)
            }
        },
        886004: (e, t, o) => {
            "use strict";
            o.d(t, {
                ContextMenuItem: () => v
            });
            var n = o(50959),
                a = o(497754),
                i = o.n(a),
                r = o(79205),
                l = o(265005),
                s = o(302478),
                c = o(582997),
                u = o(339750),
                d = o(379978),
                m = o(460925),
                h = o(405264);

            function v(e) {
                const {
                    className: t,
                    isTitle: o,
                    isLoading: a,
                    isHovered: v,
                    active: p,
                    checkable: g,
                    disabled: k,
                    checked: E,
                    icon: S,
                    iconChecked: C,
                    hint: b,
                    subItems: x,
                    label: N,
                    styledLabel: _,
                    onClick: f,
                    children: T,
                    toolbox: A,
                    jsxLabel: y,
                    size: M = "normal"
                } = e, R = (0, n.useContext)(s.EmptyIconsContext), w = !!x.length;
                return a ? n.createElement("li", {
                    className: i()(t, h.item, h.loading, h[M])
                }, n.createElement(l.Loader, null)) : n.createElement("li", {
                    className: i()(t, h.item, h.interactive, o && h.title, k && h.disabled, v && h.hovered, p && h.active, R && h.emptyIcons, h[M]),
                    onClick: f
                }, n.createElement(r.Icon, {
                    className: i()(h.icon),
                    icon: function() {
                        if (g && E) return C || S || u;
                        return S
                    }()
                }), n.createElement("span", {
                    className: i()(h.label)
                }, !y && _ ? _.map((({
                    text: e,
                    ...t
                }, o) => n.createElement("span", {
                    key: o,
                    style: t
                }, e))) : y ? ? N), !!A && n.createElement(r.Icon, {
                    onClick: function() {
                        A && A.action()
                    },
                    className: h.remove,
                    icon: m
                }), !w && b && n.createElement(c.Hint, {
                    className: h.shortcut,
                    text: b
                }), w && n.createElement(r.Icon, {
                    className: h.nested,
                    icon: d
                }), T)
            }
        },
        67812: (e, t, o) => {
            "use strict";
            o.d(t, {
                ContextMenuList: () => v
            });
            var n = o(50959),
                a = o(868745);

            function i(e) {
                return n.createElement("li", {
                    className: a.separator
                })
            }
            var r = o(886004),
                l = o(125226),
                s = o(762852),
                c = o(224743);
            const u = (0, l.isFeatureEnabled)("force_disable_jsx_menu_items_rendering");

            function d(e) {
                const t = u ? e.action : e.action.custom() ? ? e.action,
                    [o, a] = (0, n.useState)((() => t.getState())),
                    [i, l] = (0, n.useState)(!1),
                    d = !!o.subItems.length,
                    m = d && i;
                return (0, n.useEffect)((() => {
                    const e = () => a(t.getState());
                    return t.onUpdate().subscribe(null, e), () => {
                        t.onUpdate().unsubscribe(null, e)
                    }
                }), []), n.createElement(r.ContextMenuItem, { ...o,
                    onClick: function(e) {
                        if (o.disabled || e.defaultPrevented) return;
                        if (d) return void l(!0);
                        o.doNotCloseOnClick || (0, c.globalCloseMenu)();
                        t.execute()
                    },
                    isLoading: o.loading,
                    isHovered: m
                }, m && n.createElement(s.Drawer, {
                    onClose: h
                }, n.createElement(v, {
                    items: o.subItems,
                    parentAction: t,
                    closeNested: h
                })));

                function h(e) {
                    e && e.preventDefault(), l(!1)
                }
            }
            var m = o(302478),
                h = o(366493);

            function v(e) {
                const {
                    items: t,
                    parentAction: o,
                    closeNested: a
                } = e, l = !Boolean(o) && t.every((e => !Boolean("separator" !== e.type && (e.getState().icon || e.getState().checkable))));
                return n.createElement(m.EmptyIconsContext.Provider, {
                    value: l
                }, n.createElement("ul", null, o && n.createElement(n.Fragment, null, n.createElement(r.ContextMenuItem, {
                    label: o.getState().label,
                    isTitle: !0,
                    active: !1,
                    disabled: !1,
                    subItems: [],
                    checkable: !1,
                    checked: !1,
                    doNotCloseOnClick: !1,
                    icon: h,
                    onClick: a
                }), n.createElement(i, null)), t.map((e => {
                    switch (e.type) {
                        case "action":
                            return n.createElement(d, {
                                key: e.id,
                                action: e
                            });
                        case "separator":
                            return n.createElement(i, {
                                key: e.id
                            })
                    }
                }))))
            }
        },
        302478: (e, t, o) => {
            "use strict";
            o.d(t, {
                EmptyIconsContext: () => n
            });
            const n = o(50959).createContext(!1)
        },
        332585: (e, t, o) => {
            "use strict";
            o.d(t, {
                DrawerContext: () => r,
                DrawerManager: () => i
            });
            var n = o(50959),
                a = o(575658);
            class i extends n.PureComponent {
                constructor(e) {
                    super(e), this._isBodyFixed = !1, this._addDrawer = e => {
                        this.setState((t => ({
                            stack: [...t.stack, e]
                        })))
                    }, this._removeDrawer = e => {
                        this.setState((t => ({
                            stack: t.stack.filter((t => t !== e))
                        })))
                    }, this.state = {
                        stack: []
                    }
                }
                componentDidUpdate(e, t) {
                    !t.stack.length && this.state.stack.length && ((0, a.setFixedBodyState)(!0), this._isBodyFixed = !0), t.stack.length && !this.state.stack.length && this._isBodyFixed && ((0, a.setFixedBodyState)(!1), this._isBodyFixed = !1)
                }
                componentWillUnmount() {
                    this.state.stack.length && this._isBodyFixed && (0, a.setFixedBodyState)(!1)
                }
                render() {
                    return n.createElement(r.Provider, {
                        value: {
                            addDrawer: this._addDrawer,
                            removeDrawer: this._removeDrawer,
                            currentDrawer: this.state.stack.length ? this.state.stack[this.state.stack.length - 1] : null
                        }
                    }, this.props.children)
                }
            }
            const r = n.createContext(null)
        },
        762852: (e, t, o) => {
            "use strict";
            o.d(t, {
                Drawer: () => m
            });
            var n = o(50959),
                a = o(650151),
                i = o(497754),
                r = o(623213),
                l = o(707533),
                s = o(332585),
                c = o(320116),
                u = o(150881),
                d = o(276773);

            function m(e) {
                const {
                    position: t = "Bottom",
                    onClose: o,
                    children: u,
                    reference: m,
                    className: v,
                    theme: p = d
                } = e, g = (0, a.ensureNotNull)((0, n.useContext)(s.DrawerContext)), [k] = (0, n.useState)((() => (0, r.randomHash)())), E = (0, n.useRef)(null), S = (0, n.useContext)(c.CloseDelegateContext);
                return (0,
                    n.useLayoutEffect)((() => ((0, a.ensureNotNull)(E.current).focus({
                    preventScroll: !0
                }), S.subscribe(g, o), g.addDrawer(k), () => {
                    g.removeDrawer(k), S.unsubscribe(g, o)
                })), []), n.createElement(l.Portal, null, n.createElement("div", {
                    ref: m,
                    className: i(d.wrap, d[`position${t}`])
                }, k === g.currentDrawer && n.createElement("div", {
                    className: d.backdrop,
                    onClick: o
                }), n.createElement(h, {
                    className: i(p.drawer, d[`position${t}`], v),
                    ref: E,
                    "data-name": e["data-name"],
                    "data-qa-id": e["data-qa-id"]
                }, u)))
            }
            const h = (0, n.forwardRef)(((e, t) => {
                const {
                    className: o,
                    ...a
                } = e;
                return n.createElement(u.TouchScrollContainer, {
                    className: i(d.drawer, o),
                    tabIndex: -1,
                    ref: t,
                    ...a
                })
            }))
        },
        688706: (e, t, o) => {
            "use strict";
            o.d(t, {
                triesTranslateCountrieName: () => a
            });
            var n = o(444372);

            function a(e) {
                const t = i.get(e);
                return void 0 !== t ? t() : e
            }
            const i = new Map([
                ["Africa", () => n.t(null, void 0, o(578163))],
                ["Americas", () => n.t(null, void 0, o(615493))],
                ["Asia", () => n.t(null, void 0, o(360389))],
                ["Europe", () => n.t(null, void 0, o(546890))],
                ["Pacific", () => n.t(null, void 0, o(847081))],
                ["Middle East", () => n.t(null, void 0, o(64614))],
                ["Afghanistan", () => n.t(null, void 0, o(641527))],
                ["Åland Islands", () => n.t(null, void 0, o(831928))],
                ["Aland Islands", () => n.t(null, void 0, o(831928))],
                ["Albania", () => n.t(null, void 0, o(959086))],
                ["Algeria", () => n.t(null, void 0, o(856683))],
                ["American Samoa", () => n.t(null, void 0, o(61015))],
                ["Andorra", () => n.t(null, void 0, o(673791))],
                ["Angola", () => n.t(null, void 0, o(512563))],
                ["Anguilla", () => n.t(null, void 0, o(372813))],
                ["Antarctica", () => n.t(null, void 0, o(166557))],
                ["Antigua and Barbuda", () => n.t(null, void 0, o(817607))],
                ["Argentina", () => n.t(null, void 0, o(106226))],
                ["Armenia", () => n.t(null, void 0, o(533146))],
                ["Aruba", () => n.t(null, void 0, o(100499))],
                ["Australia", () => n.t(null, void 0, o(722157))],
                ["Austria", () => n.t(null, void 0, o(696600))],
                ["Azerbaijan", () => n.t(null, void 0, o(692604))],
                ["Bahamas", () => n.t(null, void 0, o(1096))],
                ["Bahrain", () => n.t(null, void 0, o(290594))],
                ["Bangladesh", () => n.t(null, void 0, o(225040))],
                ["Barbados", () => n.t(null, void 0, o(907853))],
                ["Belarus", () => n.t(null, void 0, o(58753))],
                ["Belgium", () => n.t(null, void 0, o(795521))],
                ["Belize", () => n.t(null, void 0, o(73958))],
                ["Benin", () => n.t(null, void 0, o(59986))],
                ["Bermuda", () => n.t(null, void 0, o(155340))],
                ["Bhutan", () => n.t(null, void 0, o(264708))],
                ["Bolivia", () => n.t(null, void 0, o(568977))],
                ["Bonaire, Sint Eustatius and Saba", () => n.t(null, void 0, o(717326))],
                ["Bosnia and Herzegovina", () => n.t(null, void 0, o(749972))],
                ["Botswana", () => n.t(null, void 0, o(682635))],
                ["Bouvet Island", () => n.t(null, void 0, o(987629))],
                ["Brazil", () => n.t(null, void 0, o(497100))],
                ["British Indian Ocean Territory", () => n.t(null, void 0, o(695239))],
                ["British Virgin Islands", () => n.t(null, void 0, o(179027))],
                ["Brunei", () => n.t(null, void 0, o(44542))],
                ["Bulgaria", () => n.t(null, void 0, o(734548))],
                ["Burkina Faso", () => n.t(null, void 0, o(691063))],
                ["Burundi", () => n.t(null, void 0, o(395606))],
                ["Cabo Verde", () => n.t(null, void 0, o(835641))],
                ["Cambodia", () => n.t(null, void 0, o(68997))],
                ["Cameroon", () => n.t(null, void 0, o(213250))],
                ["Canada", () => n.t(null, void 0, o(588590))],
                ["Cayman Islands", () => n.t(null, void 0, o(847135))],
                ["Central African Republic", () => n.t(null, void 0, o(907024))],
                ["Chad", () => n.t(null, void 0, o(556572))],
                ["Chile", () => n.t(null, void 0, o(887583))],
                ["China", () => n.t(null, void 0, o(226207))],
                ["Christmas Island", () => n.t(null, void 0, o(192739))],
                ["Cocos (Keeling) Islands", () => n.t(null, void 0, o(777344))],
                ["Colombia", () => n.t(null, void 0, o(882104))],
                ["Comoros", () => n.t(null, void 0, o(84472))],
                ["Congo", () => n.t(null, void 0, o(796825))],
                ["Congo (the Democratic Republic of the)", () => n.t(null, void 0, o(179502))],
                ["Cook Islands", () => n.t(null, void 0, o(366326))],
                ["Curacao", () => n.t(null, void 0, o(738609))],
                ["Costa Rica", () => n.t(null, void 0, o(153161))],
                ["Côte d'Ivoire", () => n.t(null, void 0, o(430952))],
                ["Croatia", () => n.t(null, void 0, o(96747))],
                ["Cuba", () => n.t(null, void 0, o(909463))],
                ["Curaçao", () => n.t(null, void 0, o(429420))],
                ["Cyprus", () => n.t(null, void 0, o(935415))],
                ["Czechia", () => n.t(null, void 0, o(659645))],
                ["Czech Republic", () => n.t(null, void 0, o(728962))],
                ["Denmark", () => n.t(null, void 0, o(877527))],
                ["Djibouti", () => n.t(null, void 0, o(44760))],
                ["Dominica", () => n.t(null, void 0, o(224496))],
                ["Dominican Republic", () => n.t(null, void 0, o(213047))],
                ["Ecuador", () => n.t(null, void 0, o(236580))],
                ["Egypt", () => n.t(null, void 0, o(324432))],
                ["El Salvador", () => n.t(null, void 0, o(561191))],
                ["Equatorial Guinea", () => n.t(null, void 0, o(161980))],
                ["Eritrea", () => n.t(null, void 0, o(429824))],
                ["Estonia", () => n.t(null, void 0, o(714153))],
                ["Falkland Islands", () => n.t(null, void 0, o(455450))],
                ["Eswatini", () => n.t(null, void 0, o(544127))],
                ["Ethiopia", () => n.t(null, void 0, o(634249))],
                ["European Union", () => n.t(null, void 0, o(256596))],
                ["Falkland Islands (Malvinas)", () => n.t(null, void 0, o(357436))],
                ["Faroe Islands", () => n.t(null, void 0, o(330249))],
                ["Fiji", () => n.t(null, void 0, o(883259))],
                ["Finland", () => n.t(null, void 0, o(223442))],
                ["France", () => n.t(null, void 0, o(891160))],
                ["French Guiana", () => n.t(null, void 0, o(438361))],
                ["French Polynesia", () => n.t(null, void 0, o(886670))],
                ["French Southern Territories", () => n.t(null, void 0, o(366930))],
                ["Gabon", () => n.t(null, void 0, o(226211))],
                ["Gambia", () => n.t(null, void 0, o(952020))],
                ["Georgia", () => n.t(null, void 0, o(43846))],
                ["Germany", () => n.t(null, void 0, o(403447))],
                ["Ghana", () => n.t(null, void 0, o(573817))],
                ["Gibraltar", () => n.t(null, void 0, o(656047))],
                ["Greece", () => n.t(null, void 0, o(327434))],
                ["Greenland", () => n.t(null, void 0, o(1235))],
                ["Grenada", () => n.t(null, void 0, o(881641))],
                ["Guadeloupe", () => n.t(null, void 0, o(473562))],
                ["Guam", () => n.t(null, void 0, o(567540))],
                ["Guatemala", () => n.t(null, void 0, o(961914))],
                ["Guernsey", () => n.t(null, void 0, o(681937))],
                ["Guinea", () => n.t(null, void 0, o(317252))],
                ["Guinea-Bissau", () => n.t(null, void 0, o(967090))],
                ["Guyana", () => n.t(null, void 0, o(855033))],
                ["Haiti", () => n.t(null, void 0, o(887765))],
                ["Heard Island and McDonald Islands", () => n.t(null, void 0, o(80508))],
                ["Holy See", () => n.t(null, void 0, o(99838))],
                ["Honduras", () => n.t(null, void 0, o(282792))],
                ["Hong Kong", () => n.t(null, void 0, o(357640))],
                ["Hungary", () => n.t(null, void 0, o(893317))],
                ["Iceland", () => n.t(null, void 0, o(217499))],
                ["India", () => n.t(null, void 0, o(719912))],
                ["Indonesia", () => n.t(null, void 0, o(532355))],
                ["Iraq", () => n.t(null, void 0, o(128295))],
                ["Ireland", () => n.t(null, void 0, o(501759))],
                ["Isle of Man", () => n.t(null, void 0, o(521579))],
                ["Israel", () => n.t(null, void 0, o(368291))],
                ["Italy", () => n.t(null, void 0, o(35146))],
                ["Jamaica", () => n.t(null, void 0, o(503861))],
                ["Japan", () => n.t(null, void 0, o(200186))],
                ["Jersey", () => n.t(null, void 0, o(645271))],
                ["Jordan", () => n.t(null, void 0, o(75447))],
                ["Kazakhstan", () => n.t(null, void 0, o(892613))],
                ["Kenya", () => n.t(null, void 0, o(981233))],
                ["Kiribati", () => n.t(null, void 0, o(184523))],
                ["Kosovo", () => n.t(null, void 0, o(757671))],
                ["Kuwait", () => n.t(null, void 0, o(76614))],
                ["Kyrgyzstan", () => n.t(null, void 0, o(35025))],
                ["Laos", () => n.t(null, void 0, o(185682))],
                ["Latvia", () => n.t(null, void 0, o(262063))],
                ["Lebanon", () => n.t(null, void 0, o(516210))],
                ["Lesotho", () => n.t(null, void 0, o(365317))],
                ["Liberia", () => n.t(null, void 0, o(710525))],
                ["Libya", () => n.t(null, void 0, o(301115))],
                ["Liechtenstein", () => n.t(null, void 0, o(813250))],
                ["Lithuania", () => n.t(null, void 0, o(868380))],
                ["Luxembourg", () => n.t(null, void 0, o(681038))],
                ["Macau", () => n.t(null, void 0, o(107872))],
                ["Macao", () => n.t(null, void 0, o(978374))],
                ["Macedonia", () => n.t(null, void 0, o(739008))],
                ["Madagascar", () => n.t(null, void 0, o(133712))],
                ["Malawi", () => n.t(null, void 0, o(546923))],
                ["Malaysia", () => n.t(null, void 0, o(910613))],
                ["Maldives", () => n.t(null, void 0, o(39656))],
                ["Mali", () => n.t(null, void 0, o(365226))],
                ["Malta", () => n.t(null, void 0, o(638365))],
                ["Marshall Islands", () => n.t(null, void 0, o(218866))],
                ["Martinique", () => n.t(null, void 0, o(933381))],
                ["Mauritania", () => n.t(null, void 0, o(579706))],
                ["Mauritius", () => n.t(null, void 0, o(635743))],
                ["Mayotte", () => n.t(null, void 0, o(213187))],
                ["Mexico", () => n.t(null, void 0, o(774951))],
                ["Micronesia (Federated States of)", () => n.t(null, void 0, o(56829))],
                ["Moldova", () => n.t(null, void 0, o(150883))],
                ["Monaco", () => n.t(null, void 0, o(440019))],
                ["Mongolia", () => n.t(null, void 0, o(770187))],
                ["Montenegro", () => n.t(null, void 0, o(641357))],
                ["Montserrat", () => n.t(null, void 0, o(498609))],
                ["Morocco", () => n.t(null, void 0, o(224794))],
                ["Mozambique", () => n.t(null, void 0, o(579468))],
                ["Myanmar", () => n.t(null, void 0, o(9877))],
                ["Namibia", () => n.t(null, void 0, o(12872))],
                ["Nauru", () => n.t(null, void 0, o(342666))],
                ["Nepal", () => n.t(null, void 0, o(512503))],
                ["Netherlands", () => n.t(null, void 0, o(376970))],
                ["New Caledonia", () => n.t(null, void 0, o(364389))],
                ["New Zealand", () => n.t(null, void 0, o(866103))],
                ["Nicaragua", () => n.t(null, void 0, o(227276))],
                ["Niger", () => n.t(null, void 0, o(966217))],
                ["Nigeria", () => n.t(null, void 0, o(591520))],
                ["Niue", () => n.t(null, void 0, o(304944))],
                ["Norfolk Island", () => n.t(null, void 0, o(467891))],
                ["North Macedonia", () => n.t(null, void 0, o(163654))],
                ["Northern Mariana Islands", () => n.t(null, void 0, o(201209))],
                ["Norway", () => n.t(null, void 0, o(723309))],
                ["Oman", () => n.t(null, void 0, o(349693))],
                ["Pakistan", () => n.t(null, void 0, o(917892))],
                ["Palau", () => n.t(null, void 0, o(399553))],
                ["Palestine, State of", () => n.t(null, void 0, o(997622))],
                ["Panama", () => n.t(null, void 0, o(614586))],
                ["Papua New Guinea", () => n.t(null, void 0, o(639272))],
                ["Paraguay", () => n.t(null, void 0, o(449486))],
                ["Peru", () => n.t(null, void 0, o(184677))],
                ["Philippines", () => n.t(null, void 0, o(728919))],
                ["Pitcairn", () => n.t(null, void 0, o(292752))],
                ["Poland", () => n.t(null, void 0, o(15112))],
                ["Portugal", () => n.t(null, void 0, o(958902))],
                ["Puerto Rico", () => n.t(null, void 0, o(162916))],
                ["Qatar", () => n.t(null, void 0, o(328756))],
                ["Réunion", () => n.t(null, void 0, o(907816))],
                ["La Reunion", () => n.t(null, void 0, o(907816))],
                ["Romania", () => n.t(null, void 0, o(700102))],
                ["Russia", () => n.t(null, void 0, o(859546))],
                ["Russian Federation", () => n.t(null, void 0, o(115446))],
                ["SINT MAARTEN (DUTCH PART)", () => n.t(null, void 0, o(404421))],
                ["Rwanda", () => n.t(null, void 0, o(260044))],
                ["Saint Barthélemy", () => n.t(null, void 0, o(19774))],
                ["Saint Helena, Ascension and Tristan da Cunha", () => n.t(null, void 0, o(936924))],
                ["Saint Kitts and Nevis", () => n.t(null, void 0, o(714742))],
                ["Saint Lucia", () => n.t(null, void 0, o(556268))],
                ["Saint Martin (French part)", () => n.t(null, void 0, o(653833))],
                ["Saint Pierre and Miquelon", () => n.t(null, void 0, o(438490))],
                ["Saint Vincent and the Grenadines", () => n.t(null, void 0, o(283190))],
                ["Samoa", () => n.t(null, void 0, o(552348))],
                ["San Marino", () => n.t(null, void 0, o(303407))],
                ["Sao Tome and Principe", () => n.t(null, void 0, o(890812))],
                ["Saudi Arabia", () => n.t(null, void 0, o(605991))],
                ["Senegal", () => n.t(null, void 0, o(444125))],
                ["Serbia", () => n.t(null, void 0, o(428819))],
                ["Seychelles", () => n.t(null, void 0, o(650985))],
                ["Sierra Leone", () => n.t(null, void 0, o(28461))],
                ["Singapore", () => n.t(null, void 0, o(977377))],
                ["Sint Maarten (Dutch part)", () => n.t(null, void 0, o(145578))],
                ["Slovakia", () => n.t(null, void 0, o(742494))],
                ["Slovenia", () => n.t(null, void 0, o(721687))],
                ["Solomon Islands", () => n.t(null, void 0, o(761110))],
                ["Somalia", () => n.t(null, void 0, o(34194))],
                ["South Africa", () => n.t(null, void 0, o(663647))],
                ["South Georgia and the South Sandwich Islands", () => n.t(null, void 0, o(826082))],
                ["South Korea", () => n.t(null, void 0, o(617661))],
                ["South Sudan", () => n.t(null, void 0, o(998037))],
                ["Spain", () => n.t(null, void 0, o(174897))],
                ["Sri Lanka", () => n.t(null, void 0, o(308201))],
                ["Sudan", () => n.t(null, void 0, o(18118))],
                ["Suriname", () => n.t(null, void 0, o(729068))],
                ["Svalbard and Jan Mayen", () => n.t(null, void 0, o(562457))],
                ["Sweden", () => n.t(null, void 0, o(73412))],
                ["Switzerland", () => n.t(null, void 0, o(508058))],
                ["Syria", () => n.t(null, void 0, o(717325))],
                ["Taiwan", () => n.t(null, void 0, o(470947))],
                ["Tajikistan", () => n.t(null, void 0, o(434058))],
                ["Tanzania", () => n.t(null, void 0, o(635623))],
                ["Thailand", () => n.t(null, void 0, o(215786))],
                ["Timor-Leste", () => n.t(null, void 0, o(367129))],
                ["Togo", () => n.t(null, void 0, o(631945))],
                ["Tokelau", () => n.t(null, void 0, o(298549))],
                ["Tonga", () => n.t(null, void 0, o(435125))],
                ["Trinidad and Tobago", () => n.t(null, void 0, o(390103))],
                ["Tunisia", () => n.t(null, void 0, o(420349))],
                ["Turkey", () => n.t(null, void 0, o(929826))],
                ["Turkmenistan", () => n.t(null, void 0, o(650800))],
                ["Turks and Caicos Islands", () => n.t(null, void 0, o(606372))],
                ["Tuvalu", () => n.t(null, void 0, o(747680))],
                ["U.S. Virgin Islands", () => n.t(null, void 0, o(2120))],
                ["UAE", () => n.t(null, void 0, o(879479))],
                ["USA", () => n.t(null, void 0, o(232240))],
                ["Uganda", () => n.t(null, void 0, o(87849))],
                ["Ukraine", () => n.t(null, void 0, o(364971))],
                ["United Arab Emirates", () => n.t(null, void 0, o(770695))],
                ["United Kingdom", () => n.t(null, void 0, o(460411))],
                ["United States", () => n.t(null, void 0, o(415459))],
                ["United States Minor Outlying Islands", () => n.t(null, void 0, o(266635))],
                ["Uruguay", () => n.t(null, void 0, o(931315))],
                ["USA", () => n.t(null, void 0, o(232240))],
                ["Uzbekistan", () => n.t(null, void 0, o(552979))],
                ["Vanuatu", () => n.t(null, void 0, o(105598))],
                ["Venezuela", () => n.t(null, void 0, o(250614))],
                ["Vietnam", () => n.t(null, void 0, o(403944))],
                ["Virgin Islands (British)", () => n.t(null, void 0, o(960580))],
                ["Virgin Islands (U.S.)", () => n.t(null, void 0, o(914315))],
                ["Wallis and Futuna", () => n.t(null, void 0, o(57056))],
                ["Western Sahara", () => n.t(null, void 0, o(75648))],
                ["Yemen", () => n.t(null, void 0, o(510588))],
                ["Zambia", () => n.t(null, void 0, o(652361))],
                ["Zimbabwe", () => n.t(null, void 0, o(42386))]
            ])
        },
        366493: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.5 20L11 14.5 16.5 9"/></svg>'
        },
        379978: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M8 5l3.5 3.5L8 12"/></svg>'
        },
        339750: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M7 15l5 5L23 9"/></svg>'
        },
        24122: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" d="M4 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/></svg>'
        },
        676809: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="currentColor" fill-rule="evenodd" d="M0 8a8 8 0 1 0 16 0A8 8 0 1 0 0 8zm2 0a6 6 0 1 0 12 0A6 6 0 1 0 2 8zm2 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/></svg>'
        },
        904799: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 12" width="14" height="12" fill="currentColor" focusable="false" preserveAspectRatio="none"><path d="M14 12l-4-6 4-6H0v12z"/></svg>'
        },
        158841: e => {
            "use strict";
            e.exports = JSON.parse('{"us":{"title":"USA","screenerName":"america","screenerTimezone":"America/New_York","defaultExchange":"US","exchangesForHotlist":["AMEX","NASDAQ","NYSE","OTC","US"],"exchangesStocks":["NASDAQ","NYSE","NYSE ARCA","OTC"],"group":"North America","marketRoute":"usa/"},"ae":{"title":"United Arab Emirates","screenerName":"uae","screenerTimezone":"Asia/Dubai","defaultExchange":"ADX","exchangesForHotlist":["DFM","ADX"],"exchangesStocks":["DFM","ADX","NASDAQDUBAI"],"group":"Middle East / Africa","marketRoute":"uae/"},"ar":{"title":"Argentina","screenerName":"argentina","screenerTimezone":"America/Argentina/Buenos_Aires","exchangesForHotlist":["BCBA"],"exchangesStocks":["BYMA","BCBA"],"defaultExchange":"BCBA","group":"Mexico and South America","marketRoute":"argentina/"},"at":{"title":"Austria","screenerName":"austria","screenerTimezone":"Europe/Vienna","exchangesForHotlist":["VIE"],"exchangesStocks":["VIE"],"defaultExchange":"VIE","group":"Europe","marketRoute":"austria/"},"au":{"title":"Australia","screenerName":"australia","screenerTimezone":"Australia/Sydney","exchangesStocks":["ASX"],"group":"Asia / Pacific","marketRoute":"australia/"},"bd":{"title":"Bangladesh","screenerName":"bangladesh","screenerTimezone":"Asia/Dhaka","exchangesStocks":["DSEBD"],"exchangesForHotlist":["DSEBD"],"group":"Asia / Pacific","marketRoute":"bangladesh/"},"be":{"title":"Belgium","screenerName":"belgium","screenerTimezone":"Europe/Brussels","exchangesForHotlist":["EURONEXT_BRU"],"exchangesStocks":["EURONEXTBRU"],"defaultExchange":"EURONEXT_BRU","group":"Europe","marketRoute":"belgium/"},"bh":{"title":"Bahrain","screenerName":"bahrain","screenerTimezone":"Asia/Bahrain","exchangesStocks":["BAHRAIN"],"group":"Middle East / Africa","marketRoute":"bahrain/"},"br":{"title":"Brazil","screenerName":"brazil","screenerTimezone":"America/Sao_Paulo","exchangesStocks":["BMFBOVESPA"],"group":"Mexico and South America","marketRoute":"brazil/"},"ca":{"title":"Canada","screenerName":"canada","screenerTimezone":"America/Toronto","exchangesStocks":["TSX","TSXV","CSE","NEO"],"group":"North America","marketRoute":"canada/"},"ch":{"title":"Switzerland","screenerName":"switzerland","screenerTimezone":"Europe/Zurich","exchangesStocks":["SIX","BX"],"group":"Europe","marketRoute":"switzerland/"},"cl":{"title":"Chile","screenerName":"chile","screenerTimezone":"America/Santiago","exchangesStocks":["BCS"],"group":"Mexico and South America","marketRoute":"chile/"},"cn":{"title":"Mainland China","tvLocale":"zh_CN","screenerName":"china","screenerTimezone":"Asia/Hong_Kong","exchangesForHotlist":["SSE","SZSE"],"exchangesStocks":["SSE","SZSE","SHFE","ZCE","CFFEX"],"group":"Asia / Pacific","marketRoute":"china/"},"co":{"title":"Colombia","screenerName":"colombia","screenerTimezone":"America/Bogota","exchangesStocks":["BVC"],"group":"Mexico and South America","marketRoute":"colombia/"},"cy":{"title":"Cyprus","screenerName":"cyprus","screenerTimezone":"Europe/Cyprus","exchangesStocks":["CSECY"],"exchangesForHotlist":["CSECY"],"group":"Europe","marketRoute":"cyprus/"},"cz":{"title":"Czech Republic","screenerName":"czech","screenerTimezone":"Europe/Czech","exchangesStocks":["PSECZ"],"exchangesForHotlist":["PSECZ"],"group":"Europe","marketRoute":"czech/"},"de":{"title":"Germany","tvLocale":"de_DE","screenerName":"germany","screenerTimezone":"Europe/Berlin","defaultExchange":"XETR","exchangesStocks":["FWB","SWB","XETR","BER","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX","GETTEX"],"exchangesForHotlist":["FWB","SWB","XETR","BER","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX"],"group":"Europe","marketRoute":"germany/"},"dk":{"title":"Denmark","screenerName":"denmark","screenerTimezone":"Europe/Copenhagen","exchangesStocks":["OMXCOP"],"group":"Europe","marketRoute":"denmark/"},"ee":{"title":"Estonia","screenerName":"estonia","screenerTimezone":"Europe/Tallinn","exchangesStocks":["OMXTSE"],"group":"Europe","marketRoute":"estonia/"},"eg":{"title":"Egypt","screenerName":"egypt","screenerTimezone":"Africa/Cairo","exchangesStocks":["EGX"],"group":"Middle East / Africa","marketRoute":"egypt/"},"es":{"title":"Spain","screenerName":"spain","screenerTimezone":"Europe/Madrid","exchangesStocks":["BME"],"group":"Europe","marketRoute":"spain/"},"eu":{"title":"European Union","screenerName":"euronext","screenerTimezone":"Europe/Paris","exchangesForHotlist":[],"exchangesStocks":["EURONEXT","EURONEXTCOMM"],"group":"Europe"},"fi":{"title":"Finland","screenerName":"finland","screenerTimezone":"Europe/Helsinki","exchangesStocks":["OMXHEX"],"group":"Europe","marketRoute":"finland/"},"fr":{"title":"France","screenerName":"france","screenerTimezone":"Europe/Paris","exchangesForHotlist":["EURONEXT_PAR"],"exchangesStocks":["EURONEXTPAR"],"defaultExchange":"EURONEXT_PAR","group":"Europe","marketRoute":"france/"},"ge":{"title":"Georgia"},"gr":{"title":"Greece","screenerName":"greece","screenerTimezone":"Europe/Athens","exchangesStocks":["ATHEX"],"group":"Europe","marketRoute":"greece/"},"hk":{"title":"Hong Kong, China","screenerName":"hongkong","screenerTimezone":"Asia/Hong_Kong","exchangesStocks":["HKEX"],"group":"Asia / Pacific","marketRoute":"hong-kong/"},"hu":{"title":"Hungary","screenerName":"hungary","screenerTimezone":"Europe/Budapest","exchangesStocks":["BET"],"exchangesForHotlist":["BET"],"defaultExchange":"BET","group":"Europe","marketRoute":"hungary/"},"id":{"title":"Indonesia","screenerName":"indonesia","screenerTimezone":"Asia/Jakarta","exchangesStocks":["IDX"],"group":"Asia / Pacific","marketRoute":"indonesia/"},"ie":{"title":"Ireland","screenerName":"ireland","screenerTimezone":"Europe/Dublin","exchangesStocks":["EURONEXTDUB"],"group":"Europe","marketRoute":"ireland/"},"il":{"title":"Israel","tvLocale":"he_IL","screenerName":"israel","screenerTimezone":"Asia/Jerusalem","exchangesStocks":["TASE"],"group":"Middle East / Africa","marketRoute":"israel/"},"in":{"title":"India","screenerName":"india","screenerTimezone":"Asia/Kolkata","exchangesStocks":["BSE","NSE"],"group":"Asia / Pacific","marketRoute":"india/"},"ir":{"title":"Iran"},"is":{"title":"Iceland","screenerName":"iceland","screenerTimezone":"Atlantic/Reykjavik","exchangesStocks":["OMXICE"],"group":"Europe","marketRoute":"iceland/"},"it":{"title":"Italy","screenerName":"italy","screenerTimezone":"Europe/Rome","exchangesForHotlist":["MIL","EUROTLX"],"exchangesStocks":["MIL","EUROTLX"],"group":"Europe","marketRoute":"italy/"},"jp":{"title":"Japan","tvLocale":"ja","screenerName":"japan","screenerTimezone":"Asia/Tokyo","defaultExchange":"TSE","exchangesForHotlist":["NAG","TSE"],"exchangesStocks":["TSE","NAG","FSE","SAPSE"],"group":"Asia / Pacific","marketRoute":"japan/"},"ke":{"title":"Kenya","screenerName":"kenya","screenerTimezone":"Africa/Nairobi","exchangesStocks":["NSEKE"],"group":"Middle East / Africa","marketRoute":"kenya/"},"kp":{"title":"North Korea"},"kr":{"title":"South Korea","tvLocale":"kr","screenerName":"korea","screenerTimezone":"Asia/Seoul","exchangesStocks":["KRX"],"group":"Asia / Pacific","marketRoute":"korea/"},"kw":{"title":"Kuwait","screenerName":"kuwait","screenerTimezone":"Asia/Kuwait","exchangesStocks":["KSE"],"group":"Middle East / Africa","marketRoute":"kuwait/"},"lk":{"title":"Sri Lanka","screenerName":"srilanka","screenerTimezone":"Asia/Colombo","exchangesStocks":["CSELK"],"group":"Asia / Pacific","marketRoute":"sri-lanka/"},"lt":{"title":"Lithuania","screenerName":"lithuania","screenerTimezone":"Europe/Vilnius","exchangesStocks":["OMXVSE"],"group":"Europe","marketRoute":"lithuania/"},"lv":{"title":"Latvia","screenerName":"latvia","screenerTimezone":"Europe/Riga","exchangesStocks":["OMXRSE"],"group":"Europe","marketRoute":"latvia/"},"lu":{"title":"Luxembourg","screenerName":"luxembourg","screenerTimezone":"Europe/Luxembourg","exchangesStocks":["LUXSE"],"exchangesForHotlist":["LUXSE"],"defaultExchange":"LUXSE","group":"Europe","marketRoute":"luxembourg/"},"mx":{"title":"Mexico","screenerName":"mexico","screenerTimezone":"America/Mexico_City","exchangesStocks":["BMV","BIVA"],"group":"Mexico and South America","marketRoute":"mexico/"},"ma":{"title":"Morocco","screenerName":"morocco","screenerTimezone":"Africa/Morocco","exchangesStocks":["CSEMA"],"exchangesForHotlist":["CSEMA"],"group":"Middle East / Africa","marketRoute":"morocco/"},"my":{"title":"Malaysia","tvLocale":"ms_MY","screenerName":"malaysia","screenerTimezone":"Asia/Singapore","exchangesStocks":["MYX"],"group":"Asia / Pacific","marketRoute":"malaysia/"},"ng":{"title":"Nigeria","screenerName":"nigeria","screenerTimezone":"Africa/Lagos","exchangesStocks":["NSENG"],"group":"Middle East / Africa","marketRoute":"nigeria/"},"nl":{"title":"Netherlands","screenerName":"netherlands","screenerTimezone":"Europe/Amsterdam","exchangesForHotlist":["EURONEXT_AMS"],"exchangesStocks":["EURONEXTAMS"],"defaultExchange":"EURONEXT_AMS","group":"Europe","marketRoute":"netherlands/"},"no":{"title":"Norway","screenerName":"norway","screenerTimezone":"Europe/Oslo","exchangesForHotlist":["OSL"],"exchangesStocks":["EURONEXTOSE"],"defaultExchange":"OSL","group":"Europe","marketRoute":"norway/"},"nz":{"title":"New Zealand","screenerName":"newzealand","screenerTimezone":"Pacific/Auckland","exchangesStocks":["NZX"],"group":"Asia / Pacific","marketRoute":"new-zealand/"},"pe":{"title":"Peru","screenerName":"peru","screenerTimezone":"America/Lima","exchangesStocks":["BVL"],"group":"Mexico and South America","marketRoute":"peru/"},"ph":{"title":"Philippines","screenerName":"philippines","screenerTimezone":"Philippines/Manila","exchangesStocks":["PSE"],"group":"Asia / Pacific","marketRoute":"philippines/"},"pk":{"title":"Pakistan","screenerName":"pakistan","screenerTimezone":"Asia/Karachi","exchangesForHotlist":["PSX"],"exchangesStocks":["PSX"],"defaultExchange":"PSX","group":"Asia / Pacific","marketRoute":"pakistan/"},"pl":{"title":"Poland","screenerName":"poland","screenerTimezone":"Europe/Warsaw","exchangesStocks":["GPW","NEWCONNECT"],"group":"Europe","marketRoute":"poland/"},"pt":{"title":"Portugal","screenerName":"portugal","screenerTimezone":"Europe/Lisbon","exchangesForHotlist":["EURONEXT_LIS"],"exchangesStocks":["EURONEXTLIS"],"defaultExchange":"EURONEXT_LIS","group":"Europe","marketRoute":"portugal/"},"qa":{"title":"Qatar","screenerName":"qatar","screenerTimezone":"Asia/Qatar","exchangesStocks":["QSE"],"group":"Middle East / Africa","marketRoute":"qatar/"},"ro":{"title":"Romania","screenerName":"romania","screenerTimezone":"Europe/Bucharest","exchangesStocks":["BVB"],"exchangesForHotlist":["BVB"],"defaultExchange":"BVB","group":"Europe","marketRoute":"romania/"},"rs":{"title":"Serbia","screenerName":"serbia","screenerTimezone":"Europe/Belgrade","exchangesStocks":["BELEX"],"group":"Europe","marketRoute":"serbia/"},"ru":{"title":"Russia","screenerName":"russia","screenerTimezone":"Europe/Moscow","exchangesStocks":["RUS"],"group":"Europe","marketRoute":"russia/"},"sa":{"title":"Saudi Arabia","tvLocale":"ar_AE","screenerName":"ksa","screenerTimezone":"Asia/Riyadh","exchangesStocks":["TADAWUL"],"group":"Middle East / Africa","marketRoute":"ksa/"},"se":{"title":"Sweden","screenerName":"sweden","screenerTimezone":"Europe/Stockholm","exchangesStocks":["NGM","OMXSTO"],"exchangesForHotlist":["NGM","OMXSTO"],"group":"Europe","marketRoute":"sweden/"},"sg":{"title":"Singapore","screenerName":"singapore","screenerTimezone":"Asia/Singapore","exchangesStocks":["SGX"],"group":"Asia / Pacific","marketRoute":"singapore/"},"sk":{"title":"Slovakia","screenerName":"slovakia","screenerTimezone":"Europe/Bratislava","exchangesStocks":["BSSE"],"group":"Europe","marketRoute":"slovakia/"},"th":{"title":"Thailand","tvLocale":"th_TH","screenerName":"thailand","screenerTimezone":"Asia/Bangkok","exchangesStocks":["SET"],"group":"Asia / Pacific","marketRoute":"thailand/"},"tn":{"title":"Tunisia","screenerName":"tunisia","screenerTimezone":"Africa/Tunis","exchangesStocks":["BVMT"],"group":"Middle East / Africa","marketRoute":"tunisia/"},"tr":{"title":"Turkey","screenerName":"turkey","screenerTimezone":"Europe/Istanbul","exchangesStocks":["BIST"],"group":"Europe","marketRoute":"turkey/"},"tw":{"title":"Taiwan, China","tvLocale":"zh_TW","screenerName":"taiwan","screenerTimezone":"Asia/Taipei","exchangesStocks":["TWSE","TPEX"],"group":"Asia / Pacific","marketRoute":"taiwan/"},"gb":{"title":"United Kingdom","screenerName":"uk","screenerTimezone":"Europe/London","defaultExchange":"LSE","exchangesStocks":["LSE","LSIN","AQUIS"],"group":"Europe","marketRoute":"united-kingdom/"},"ve":{"title":"Venezuela","screenerName":"venezuela","screenerTimezone":"America/Caracas","exchangesStocks":["BVCV"],"group":"Mexico and South America","marketRoute":"venezuela/"},"vn":{"title":"Vietnam","tvLocale":"vi_VN","screenerName":"vietnam","screenerTimezone":"Asia/Ho_Chi_Minh","exchangesStocks":["HOSE","HNX","UPCOM"],"group":"Asia / Pacific","marketRoute":"vietnam/"},"za":{"title":"South Africa","screenerName":"rsa","screenerTimezone":"Africa/Johannesburg","exchangesStocks":["JSE"],"group":"Middle East / Africa","marketRoute":"south-africa/"},"ww":{"title":"Worldwide","screenerName":"global","exchangesStocks":[]}}')
        }
    }
]);