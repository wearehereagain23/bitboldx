(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [52068, 15483], {
        649107: e => {
            e.exports = {
                loader: "loader-UL6iwcBa",
                static: "static-UL6iwcBa",
                item: "item-UL6iwcBa",
                "tv-button-loader": "tv-button-loader-UL6iwcBa",
                medium: "medium-UL6iwcBa",
                small: "small-UL6iwcBa",
                black: "black-UL6iwcBa",
                white: "white-UL6iwcBa",
                gray: "gray-UL6iwcBa",
                primary: "primary-UL6iwcBa"
            }
        },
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
        534426: e => {
            e.exports = {
                wrapper: "wrapper-xPNB6vOB",
                selector: "selector-xPNB6vOB",
                arrowLeft: "arrowLeft-xPNB6vOB",
                colorSelectButton: "colorSelectButton-xPNB6vOB",
                popup: "popup-xPNB6vOB"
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
        230725: (e, t, s) => {
            "use strict";
            s.d(t, {
                ColorSelector: () => k
            });
            var o = s(50959),
                n = s(604e3),
                r = s(591800),
                i = s(364511),
                l = s(887208),
                c = s(432438),
                a = s(497754),
                h = s.n(a),
                d = s(79205),
                u = s(444372),
                m = s(948019),
                v = s(263361),
                g = s(676809),
                p = s(24122),
                _ = s(648692);
            const w = (0, i.makeSwitchGroupItem)((function(e) {
                    const {
                        className: t,
                        value: r = n.ListColor.Red,
                        name: i,
                        checked: l
                    } = e, [c, a] = (0, v.useRovingTabindexElement)(null), w = (0, o.useContext)(m.ContextMenuContext), f = w ? .type ? ? "menu", k = r;
                    return o.createElement("label", {
                        ref: c,
                        tabIndex: a,
                        className: h()(t, _.wrap, "drawer" === f && _.large),
                        "data-color": k,
                        role: "menuitem",
                        "aria-label": u.t(null, {
                            replace: {
                                color: k
                            }
                        }, s(958673)),
                        "aria-checked": l
                    }, o.createElement("input", {
                        className: _.input,
                        type: "radio",
                        name: i,
                        value: r,
                        checked: l,
                        onChange: function() {
                            e.onChange && e.onChange(r)
                        },
                        onClick: l ? function() {
                            e.onClickIfChecked && e.onClickIfChecked(r)
                        } : void 0
                    }), o.createElement("div", {
                        className: h()(_.box, _[k], "drawer" === f && _.large)
                    }, l ? o.createElement(d.Icon, {
                        icon: g
                    }) : o.createElement("div", {
                        className: _.pickerDot
                    }, o.createElement(d.Icon, {
                        className: _.hoverDot,
                        icon: p
                    }))))
                })),
                f = [39, 37, 13, 32, 27];

            function k(e) {
                const {
                    buttonClassName: t,
                    value: s,
                    onSelectedClick: a,
                    fromKeyboard: h
                } = e, d = (0, o.useRef)(null), u = (0, o.useCallback)((e => {
                    if (!d.current || e.defaultPrevented) return;
                    const t = (0, r.hashFromEvent)(e);
                    if (!f.includes(t)) return;
                    e.preventDefault();
                    const o = (0, l.queryFocusableElements)(d.current).sort(l.navigationOrderComparator),
                        i = o.findIndex((e => e === document.activeElement));
                    if (-1 === i) return;
                    const a = o[i];
                    let h;
                    switch (t) {
                        case 13:
                        case 32:
                            v(a.dataset.color || n.ListColor.Red);
                            break;
                        case 27:
                            v(s)
                    }
                    switch ((0, l.mapKeyCodeToDirection)(t)) {
                        case "inlineNext":
                            h = o[i + 1] || o[0];
                            break;
                        case "inlinePrev":
                            h = o[i - 1] || o[o.length - 1]
                    }
                    h instanceof HTMLLabelElement && ((0, c.becomeSecondaryElement)(a), (0, c.becomeMainElement)(h), h.focus())
                }), []);
                (0, o.useLayoutEffect)((() => {
                    if (!h) return;
                    const e = document.activeElement,
                        t = d.current;
                    if (!t) return;
                    const [s] = (0, l.queryFocusableElements)(t).sort(l.navigationOrderComparator);
                    return s ? ((0, c.becomeMainElement)(s), s.focus(), () => {
                        e instanceof HTMLElement && e.focus()
                    }) : void 0
                }), []);
                const m = n.LIST_COLORS.map(((e, s) => o.createElement(w, {
                    key: s,
                    className: t,
                    onClickIfChecked: a,
                    value: e
                })));
                return o.createElement("menu", {
                    ref: d,
                    onKeyDown: u
                }, o.createElement(i.SwitchGroup, {
                    name: "color-selector",
                    onChange: v,
                    values: void 0 !== s ? [s] : []
                }, m));

                function v(t) {
                    e.onChange && void 0 !== t && e.onChange(t)
                }
            }
        },
        857769: (e, t, s) => {
            "use strict";
            s.d(t, {
                PopupColorSelector: () => C
            });
            var o = s(50959),
                n = s(670797),
                r = s(642709),
                i = s(18182),
                l = s(332585),
                c = s(67812),
                a = s(762852),
                h = s(969680),
                d = s(707533),
                u = s(230725),
                m = s(778785),
                v = s(534426);
            class g extends o.PureComponent {
                constructor() {
                    super(...arguments), this._popUpElem = null, this._onChange = e => {
                        this.props.onSelectColor(e), this.props.hide()
                    }, this._onTargetMouseLeave = e => {
                        const t = !!e.relatedTarget.nodeName,
                            s = e.relatedTarget === this._popUpElem,
                            o = this._popUpElem && t && this._popUpElem.contains(e.relatedTarget);
                        s || o || this.props.hide()
                    }, this._onPopUpMouseLeave = e => {
                        const t = !!e.nativeEvent.relatedTarget.nodeName,
                            s = e.nativeEvent.relatedTarget === this.props.elem,
                            o = t && this.props.elem.contains(e.nativeEvent.relatedTarget);
                        s || o || this.props.hide()
                    }, this._onTouchStart = e => {
                        const t = !!e.target.nodeName,
                            s = e.target === this.props.elem,
                            o = e.target === this._popUpElem,
                            n = t && this.props.elem.contains(e.target),
                            r = this._popUpElem && t && this._popUpElem.contains(e.target);
                        s || n || o || r || this.props.hide()
                    }, this._setPopUpElem = e => {
                        this._popUpElem = e
                    }
                }
                componentDidMount() {
                    document.documentElement && (m.mobiletouch ? document.documentElement.addEventListener("touchstart", this._onTouchStart) : (this.props.elem.addEventListener("mouseleave", this._onTargetMouseLeave), document.body.addEventListener("scroll", this.props.hide)))
                }
                componentWillUnmount() {
                    document.documentElement && (m.mobiletouch ? document.documentElement.removeEventListener("touchstart", this._onTouchStart) : this.props.elem && (this.props.elem.removeEventListener("mouseleave", this._onTargetMouseLeave), document.documentElement.removeEventListener("scroll", this.props.hide)))
                }
                render() {
                    const e = {
                        top: 0,
                        left: 0
                    };
                    if (this.props.elem) {
                        const t = this.props.elem.getBoundingClientRect();
                        e.top = t.top + t.height / 2, e.left = t.left + ((0, h.isRtl)() ? 0 : t.width)
                    }
                    return o.createElement(d.Portal, null, o.createElement("div", {
                        style: e,
                        className: v.popup,
                        ref: this._setPopUpElem,
                        onMouseLeave: m.mobiletouch ? void 0 : this._onPopUpMouseLeave
                    }, o.createElement("div", {
                        className: v.wrapper
                    }, o.createElement("div", {
                        className: v.selector
                    }, o.createElement("div", {
                        className: v.arrowLeft
                    }), o.createElement(u.ColorSelector, {
                        buttonClassName: v.colorSelectButton,
                        value: this.props.currentColor,
                        fromKeyboard: this.props.fromKeyboard,
                        onChange: this._onChange
                    })))))
                }
            }
            var p = s(948019);

            function _(e) {
                const {
                    actions: t,
                    ...s
                } = e;
                return o.createElement(i.MatchMedia, {
                    rule: r.DialogBreakpoints.TabletSmall
                }, (e => e && t ? o.createElement(l.DrawerManager, null, o.createElement(p.ContextMenuContext.Provider, {
                    value: {
                        type: "drawer"
                    }
                }, o.createElement(a.Drawer, {
                    onClose: s.hide,
                    position: "Bottom"
                }, o.createElement(c.ContextMenuList, {
                    items: t
                })))) : o.createElement(g, { ...s
                })))
            }
            var w = s(687341);
            let f = null,
                k = null;
            var C;
            ! function(e) {
                function t() {
                    f && k ? .unmount()
                }
                e.show = function(e) {
                    f || (f = document.createElement("div")), t(), k = (0, w.createReactRoot)(o.createElement(n.SlotContext.Provider, {
                        value: e.manager || null
                    }, o.createElement(_, { ...e,
                        hide: t
                    })), f)
                }, e.hide = t
            }(C || (C = {}))
        },
        444530: (e, t, s) => {
            "use strict";
            s.d(t, {
                useResizeObserver: () => i
            });
            var o = s(50959),
                n = s(774218),
                r = s(267521);

            function i(e, t = []) {
                const {
                    callback: s,
                    ref: i = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), l = (0, o.useRef)(null), c = (0, o.useRef)(s);
                c.current = s;
                const a = (0, r.useFunctionalRefObject)(i),
                    h = (0, o.useCallback)((e => {
                        a(e), null !== l.current && (l.current.disconnect(), null !== e && l.current.observe(e))
                    }), [a, l]);
                return (0, n.useIsomorphicLayoutEffect)((() => (l.current = new ResizeObserver(((e, t) => {
                    c.current(e, t)
                })), a.current && h(a.current), () => {
                    l.current ? .disconnect()
                })), [a, ...t]), h
            }
        },
        265005: (e, t, s) => {
            "use strict";
            s.d(t, {
                Loader: () => o.Loader
            });
            var o = s(386290)
        },
        386290: (e, t, s) => {
            "use strict";
            s.d(t, {
                Loader: () => c
            });
            var o = s(50959),
                n = s(497754),
                r = s.n(n),
                i = s(649107),
                l = s.n(i);

            function c(e) {
                const {
                    className: t,
                    size: s = "medium",
                    staticPosition: n,
                    color: i = "black"
                } = e, c = r()(l().item, l()[i], l()[s]);
                return o.createElement("span", {
                    className: r()(l().loader, n && l().static, t)
                }, o.createElement("span", {
                    className: c
                }), o.createElement("span", {
                    className: c
                }), o.createElement("span", {
                    className: c
                }))
            }
        },
        746326: (e, t, s) => {
            "use strict";

            function o(e) {
                const {
                    paddingTop: t,
                    paddingBottom: s
                } = window.getComputedStyle(e);
                return [t, s].reduce(((e, t) => e - Number((t || "").replace("px", ""))), e.clientHeight)
            }

            function n(e, t = !1) {
                const s = getComputedStyle(e),
                    o = [s.height];
                return "border-box" !== s.boxSizing && o.push(s.paddingTop, s.paddingBottom, s.borderTopWidth, s.borderBottomWidth), t && o.push(s.marginTop, s.marginBottom), o.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }

            function r(e, t = !1) {
                const s = getComputedStyle(e),
                    o = [s.width];
                return "border-box" !== s.boxSizing && o.push(s.paddingLeft, s.paddingRight, s.borderLeftWidth, s.borderRightWidth), t && o.push(s.marginLeft, s.marginRight), o.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }
            s.d(t, {
                contentHeight: () => o,
                outerHeight: () => n,
                outerWidth: () => r
            })
        },
        740203: (e, t, s) => {
            "use strict";
            s.d(t, {
                createSelectableList: () => g
            });
            class o {
                constructor(e) {
                    this._coll = e
                }
                getItemByIdx(e) {
                    return this._coll.item(e)
                }
                getItems() {
                    return Array.from(this._coll)
                }
                getFirstItem() {
                    return this.getItemByIdx(0)
                }
                getLastItem() {
                    const e = this._coll.length;
                    return this.getItemByIdx(e - 1)
                }
                getItemIdx(e) {
                    return Array.prototype.findIndex.call(this._coll, (t => t === e))
                }
                getLength() {
                    return this._coll.length
                }
                contains(e) {
                    return -1 !== this.getItemIdx(e)
                }
            }
            var n, r = s(799786);
            ! function(e) {
                e[e.Prev = -1] = "Prev", e[e.Next = 1] = "Next"
            }(n || (n = {}));
            const i = "cursor";
            class l {
                constructor(e) {
                    this._list = e.list, this._items = new o(this._list.getElementsByClassName(e.listItemClass)), this._focused = new o(this._list.getElementsByClassName(e.focusedListItemClass)), this._selected = new o(this._list.getElementsByClassName(e.selectedListItemClass)), this._cursor = new o(this._list.getElementsByClassName(i)), this._selectedListItemClass = e.selectedListItemClass, this._focusedListItemClass = e.focusedListItemClass, this._onSelect = e.onSelect, this._onNavigate = e.onNavigate, this._onConfirm = e.onConfirm, this._onDelete = e.onDelete, this._mouseActions = new Map, this.hotkeys = (0, r.createGroup)({
                        desc: "Selectable list"
                    }), e.modes && e.modes.forEach((t => new t({
                        selection: this,
                        localHotkeyElement: this._list,
                        globalHotkeyElement: e.globalHotkeys ? null : this._list
                    })))
                }
                selectItem(e) {
                    e.classList.add(this._selectedListItemClass)
                }
                unselectItem(e) {
                    e.classList.remove(this._selectedListItemClass)
                }
                focusItem(e) {
                    this.removeFocus(), e.classList.add(this._focusedListItemClass), this.setCursor(e)
                }
                getFocusedItemIdx() {
                    const e = this._focused.getFirstItem();
                    return e ? this._items.getItemIdx(e) : -1
                }
                getFocusedItem() {
                    return this._focused.getFirstItem()
                }
                isSelected(e) {
                    return this._selected.contains(e)
                }
                isFocused(e) {
                    return this._focused.contains(e)
                }
                isListItem(e) {
                    return this._items.contains(e)
                }
                removeSelections() {
                    this._selected.getItems().forEach((e => e.classList.remove(this._selectedListItemClass)))
                }
                removeFocus() {
                    this._focused.getItems().forEach((e => e.classList.remove(this._focusedListItemClass)))
                }
                move(e, t, s) {
                    const o = e ? this._items.getItemIdx(e) : -1;
                    let n;
                    n = "number" == typeof t ? this._items.getItemByIdx(this._calcNextItemIdx(o, t)) : t, n && (s(n, e), this._scrollIfNotVisible(n))
                }
                getSelectedItems() {
                    return this._selected.getItems()
                }
                getList() {
                    return this._list
                }
                getItemsCollection() {
                    return this._items
                }
                getSelectedCollection() {
                    return this._selected
                }
                setCursor(e) {
                    this.removeCursor(), e.classList.add(i)
                }
                removeCursor() {
                    this._cursor.getItems().forEach((e => e.classList.remove(i)))
                }
                getCursorItem() {
                    return this._cursor.getFirstItem()
                }
                getCursorItemIdx() {
                    const e = this.getCursorItem();
                    return e ? this._items.getItemIdx(e) : -1
                }
                onSelect(e, t) {
                    this._onSelect && this._onSelect({
                        cursor: t,
                        items: this.getSelectedItems(),
                        action: e
                    })
                }
                onNavigate(e, t) {
                    this._onNavigate && this._onNavigate({
                        cursor: e,
                        cursorIdx: this.getCursorItemIdx(),
                        items: [e],
                        action: t
                    })
                }
                onConfirm(e, t) {
                    this._onConfirm && this._onConfirm({
                        cursor: e,
                        items: [e],
                        action: t
                    })
                }
                onDelete(e, t, s) {
                    this._onDelete && this._onDelete({
                        cursor: s,
                        items: e,
                        action: t
                    })
                }
                registerMouseAction(e, t) {
                    this._mouseActions.set(e, t)
                }
                dispatchMouseEvent(e, t) {
                    const s = this._mouseActions.get(e);
                    s && s(t)
                }
                delegateClick(e) {
                    return t => {
                        if (!t.defaultPrevented) {
                            const s = this._list.contains(t.target);
                            let o = t.target;
                            for (; s && o !== this._list;) {
                                if (o && this.isListItem(o)) return void e(o);
                                o = o && o.parentElement
                            }
                        }
                    }
                }
                clear() {
                    this.removeSelections(), this.removeFocus(), this.removeCursor()
                }
                destroy() {
                    this.hotkeys.destroy(), delete this._list, delete this._items, delete this._selected, delete this._focused, delete this._cursor, delete this._mouseActions
                }
                _scrollIfNotVisible(e) {
                    const t = this._list.getBoundingClientRect(),
                        s = e.getBoundingClientRect(),
                        o = t.top,
                        n = t.bottom,
                        r = s.top,
                        i = s.bottom;
                    r < o ? this._list.scrollTop -= o - r : i > n && (this._list.scrollTop += i - n)
                }
                _calcNextItemIdx(e, t) {
                    const s = this._items.getLength() - 1;
                    let o = e + t;
                    return o < 0 && (o = s), o > s && (o = 0), o
                }
            }
            class c {
                constructor(e) {
                    this._focusNext = () => {
                        if (!this._isValidNavigation()) return;
                        const e = this._selection.getCursorItem();
                        this._selection.move(e, n.Next, this._focusItem.bind(this, "down"))
                    }, this._focusPrev = () => {
                        if (!this._isValidNavigation()) return;
                        const e = this._selection.getCursorItem();
                        this._selection.move(e, n.Prev, this._focusItem.bind(this, "up"))
                    }, this._focusFirst = () => {
                        if (!this._isValidNavigation()) return;
                        const e = this._selection.getItemsCollection().getFirstItem(),
                            t = this._selection.getFocusedItem();
                        this._selection.move(t, e, this._focusItem.bind(this, "home"))
                    }, this._focusLast = () => {
                        if (!this._isValidNavigation()) return;
                        const e = this._selection.getItemsCollection().getLastItem(),
                            t = this._selection.getFocusedItem();
                        this._selection.move(t, e, this._focusItem.bind(this, "end"))
                    }, this._selection = e.selection, this._selection.registerMouseAction("click", this._selection.delegateClick(this._focusItem.bind(this, "click"))), this._selection.hotkeys.add({
                        desc: "Focus Previous",
                        hotkey: 38,
                        handler: this._focusPrev,
                        element: e.globalHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Focus Next",
                        hotkey: 40,
                        handler: this._focusNext,
                        element: e.globalHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Focus Previous",
                        hotkey: r.Modifiers.Shift + 32,
                        handler: this._focusPrev,
                        element: e.globalHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Focus Next",
                        hotkey: 32,
                        handler: this._focusNext,
                        element: e.globalHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Focus First",
                        hotkey: 36,
                        handler: this._focusFirst,
                        element: e.globalHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Focus Last",
                        hotkey: 35,
                        handler: this._focusLast,
                        element: e.globalHotkeyElement
                    })
                }
                _focusItem(e, t) {
                    this._selection.removeSelections(), this._selection.focusItem(t), this._selection.setCursor(t), this._selection.selectItem(t), this._selection.onNavigate(t, e)
                }
                _isValidNavigation() {
                    return document.activeElement === document.body || this._selection.getList().contains(document.activeElement)
                }
            }
            class a {
                constructor(e) {
                    this._selection = e.selection, this._selection.hotkeys.add({
                        hotkey: r.Modifiers.Alt + 13,
                        handler: this._onItemKeyDown.bind(this, "alt+return"),
                        element: e.localHotkeyElement
                    }), this._selection.hotkeys.add({
                        hotkey: r.Modifiers.Alt + r.Modifiers.Shift + 13,
                        handler: this._onItemKeyDown.bind(this, "alt+return"),
                        element: e.localHotkeyElement
                    })
                }
                _onItemKeyDown(e, t) {
                    const s = this._selection.getCursorItem();
                    s && this._selection.onConfirm(s, e)
                }
            }
            class h {
                constructor(e) {
                    this._selection = e.selection, this._selection.registerMouseAction("shift+click", this._selection.delegateClick(this._onItemClick.bind(this, "shift+click"))), this._selection.hotkeys.add({
                        desc: "Extend Selection Down",
                        hotkey: r.Modifiers.Shift + 40,
                        handler: this._nextRangeItem.bind(this, "shift+down"),
                        element: e.localHotkeyElement
                    }), this._selection.hotkeys.add({
                        desc: "Extend Selection Up",
                        hotkey: r.Modifiers.Shift + 38,
                        handler: this._prevRangeItem.bind(this, "shift+up"),
                        element: e.localHotkeyElement
                    })
                }
                _nextRangeItem(e) {
                    const t = this._selection.getItemsCollection(),
                        s = this._selection.getCursorItem();
                    this._selection.getCursorItemIdx() !== t.getLength() - 1 && this._selection.move(s, n.Next, this._addItemToRange(e, ((e, t) => e < t)))
                }
                _prevRangeItem(e) {
                    const t = this._selection.getCursorItem();
                    0 !== this._selection.getCursorItemIdx() && this._selection.move(t, n.Prev, this._addItemToRange(e, ((e, t) => e > t)))
                }
                _onItemClick(e, t) {
                    const s = this._selection.getItemsCollection().getItems(),
                        o = this._getRangeInfo(t);
                    this._selection.removeSelections();
                    for (let e = o.start; e <= o.end; e++) this._selection.isSelected(s[e]) || this._selection.selectItem(s[e]);
                    this._selection.setCursor(t), this._selection.onSelect(e, t)
                }
                _getRangeInfo(e) {
                    const t = this._selection.getItemsCollection().getItemIdx(e),
                        s = this._selection.getFocusedItemIdx(),
                        o = -1 !== s ? s : 0;
                    return t > o ? {
                        start: o,
                        end: t
                    } : {
                        start: t,
                        end: o
                    }
                }
                _addItemToRange(e, t) {
                    return (s, o) => {
                        const n = this._selection.getItemsCollection().getItemIdx(s),
                            r = this._selection.getFocusedItemIdx();
                        0 === this._selection.getSelectedCollection().getLength() && o && this._selection.selectItem(o), t(r, n) ? this._selection.selectItem(s) : o && this._selection.unselectItem(o), this._selection.setCursor(s), this._selection.onSelect(e, s)
                    }
                }
            }
            class d {
                constructor(e) {
                    this._selection = e.selection, this._selection.registerMouseAction("ctrl+click", this._selection.delegateClick(this._onItemClick.bind(this, "ctrl+click"))), this._selection.registerMouseAction("meta+click", this._selection.delegateClick(this._onItemClick.bind(this, "meta+click"))), this._selection.hotkeys.add({
                        hotkey: r.Modifiers.Mod + 65,
                        handler: this._selectAll.bind(this, "ctrl+a"),
                        element: e.localHotkeyElement
                    }), this._selection.hotkeys.add({
                        hotkey: 27,
                        handler: this._unselectAll.bind(this, "esc"),
                        element: e.localHotkeyElement
                    })
                }
                _onItemClick(e, t) {
                    const s = this._selection.getFocusedItem(),
                        o = this._selection.getSelectedCollection().getLength();
                    s && 0 === o && this._selection.selectItem(s), this._toggleSelection(t), this._selection.onSelect(e, t)
                }
                _toggleSelection(e) {
                    this._selection.isSelected(e) ? this._selection.unselectItem(e) : this._selection.selectItem(e), this._selection.setCursor(e)
                }
                _selectAll(e) {
                    this._selection.getItemsCollection().getItems().forEach((e => this._selection.selectItem(e))), this._selection.onSelect(e)
                }
                _unselectAll(e) {
                    this._selection.removeSelections();
                    const t = this._selection.getFocusedItem();
                    t && this._selection.setCursor(t), this._selection.onSelect(e)
                }
            }
            class u {
                constructor(e) {
                    this._selection = e.selection, this._selection.hotkeys.add({
                        desc: "Delete",
                        hotkey: 46,
                        handler: this._delete.bind(this, "del"),
                        element: e.globalHotkeyElement
                    })
                }
                _delete(e) {
                    const t = this._selection.getSelectedItems(),
                        s = this._selection.getCursorItem();
                    s && t.length > 0 ? this._selection.onDelete(t, e, s) : s && this._selection.onDelete([s], e, s)
                }
            }
            var m = s(638456);
            class v {
                constructor(e) {
                    this._dispatchClick = e => {
                        e.ctrlKey && !(0, m.isMac)() ? this._selection.dispatchMouseEvent("ctrl+click", e) : e.shiftKey ? this._selection.dispatchMouseEvent("shift+click", e) : e.metaKey && (0, m.isMac)() ? this._selection.dispatchMouseEvent("meta+click", e) : this._selection.dispatchMouseEvent("click", e)
                    }, this._onSelect = e => {
                        this._collectKeys(), this._opts.onSelect && this._opts.onSelect(e)
                    }, this._onNavigate = e => {
                        this._collectKeys(), this._opts.onNavigate && this._opts.onNavigate(e)
                    }, this._disableSelection = () => {
                        this._list.onselectstart = () => !1
                    }, this._enableSelection = () => {
                        this._list.onselectstart = () => null
                    }, this._opts = e, this._list = e.list, this._selection = new l({
                        list: e.list,
                        listItemClass: e.listItemClass,
                        selectedListItemClass: e.selectedListItemClass,
                        focusedListItemClass: e.focusedListItemClass,
                        onSelect: this._onSelect,
                        onNavigate: this._onNavigate,
                        onConfirm: e.onConfirm,
                        onDelete: e.onDelete,
                        modes: e.modes,
                        globalHotkeys: Boolean(e.globalHotkeys)
                    }), this._selectedKeys = [], this._focusedKey = null, this._cursorKey = null, this.activate(), this._collectKeys()
                }
                activate() {
                    this._list.addEventListener("click", this._dispatchClick), this._list.addEventListener("keydown", this._disableSelection), this._list.addEventListener("keyup", this._enableSelection), this._selection.hotkeys.promote()
                }
                deactivate() {
                    this._list.removeEventListener("click", this._dispatchClick), this._list.removeEventListener("keydown", this._disableSelection), this._list.removeEventListener("keyup", this._enableSelection)
                }
                focusItem(e) {
                    this._selection.isSelected(e) || this._selection.isFocused(e) || (this._selection.removeSelections(), this._selection.focusItem(e))
                }
                removeFocus() {
                    this._selection.removeFocus()
                }
                restore() {
                    if (this._opts.getNodeKey) {
                        const e = this._selection.getItemsCollection().getItems(),
                            t = this._opts.getNodeKey;
                        e.forEach((e => {
                            const s = t(e);
                            this._focusedKey === s && this._selection.focusItem(e), this._cursorKey === s && this._selection.setCursor(e), this._selectedKeys.includes(s) && this._selection.selectItem(e)
                        }))
                    }
                }
                getSelectedKeys() {
                    return this._collectKeys(), this._selectedKeys
                }
                getFocusedKey() {
                    return this._collectKeys(), this._focusedKey || null
                }
                clear() {
                    this._selection.clear()
                }
                destroy() {
                    this.deactivate(), this._selection.destroy(), delete this._selection, delete this._list, delete this._opts
                }
                _collectKeys() {
                    if (this._opts.getNodeKey) {
                        const e = this._opts.getNodeKey,
                            t = this._selection.getSelectedItems(),
                            s = this._selection.getFocusedItem(),
                            o = this._selection.getCursorItem();
                        this._selectedKeys = t.map((t => e(t))), this._focusedKey = s ? e(s) : null, this._cursorKey = o ? e(o) : null
                    }
                }
            }

            function g(e) {
                return new v(Object.assign({}, {
                    modes: [c, a, u, d, h]
                }, e))
            }
        },
        263361: (e, t, s) => {
            "use strict";
            s.d(t, {
                useRovingTabindexElement: () => r
            });
            var o = s(50959),
                n = s(267521);

            function r(e, t = []) {
                const [s, r] = (0, o.useState)(!1), i = (0, n.useFunctionalRefObject)(e);
                return (0, o.useLayoutEffect)((() => {
                    const e = i.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case "roving-tabindex:main-element":
                                r(!0);
                                break;
                            case "roving-tabindex:secondary-element":
                                r(!1)
                        }
                    };
                    return e.addEventListener("roving-tabindex:main-element", t), e.addEventListener("roving-tabindex:secondary-element", t), () => {
                        e.removeEventListener("roving-tabindex:main-element", t), e.removeEventListener("roving-tabindex:secondary-element", t)
                    }
                }), t), [i, s ? 0 : -1]
            }
        },
        948019: (e, t, s) => {
            "use strict";
            s.d(t, {
                ContextMenuContext: () => o
            });
            const o = s(50959).createContext(null)
        },
        582997: (e, t, s) => {
            "use strict";
            s.d(t, {
                Hint: () => l
            });
            var o = s(50959),
                n = s(497754),
                r = s.n(n),
                i = s(447429);

            function l(e) {
                const {
                    text: t = "",
                    className: s
                } = e;
                return o.createElement("span", {
                    className: r()(i.shortcut, s)
                }, t)
            }
        },
        886004: (e, t, s) => {
            "use strict";
            s.d(t, {
                ContextMenuItem: () => v
            });
            var o = s(50959),
                n = s(497754),
                r = s.n(n),
                i = s(79205),
                l = s(265005),
                c = s(302478),
                a = s(582997),
                h = s(339750),
                d = s(379978),
                u = s(460925),
                m = s(405264);

            function v(e) {
                const {
                    className: t,
                    isTitle: s,
                    isLoading: n,
                    isHovered: v,
                    active: g,
                    checkable: p,
                    disabled: _,
                    checked: w,
                    icon: f,
                    iconChecked: k,
                    hint: C,
                    subItems: x,
                    label: b,
                    styledLabel: I,
                    onClick: E,
                    children: y,
                    toolbox: M,
                    jsxLabel: L,
                    size: S = "normal"
                } = e, N = (0, o.useContext)(c.EmptyIconsContext), B = !!x.length;
                return n ? o.createElement("li", {
                    className: r()(t, m.item, m.loading, m[S])
                }, o.createElement(l.Loader, null)) : o.createElement("li", {
                    className: r()(t, m.item, m.interactive, s && m.title, _ && m.disabled, v && m.hovered, g && m.active, N && m.emptyIcons, m[S]),
                    onClick: E
                }, o.createElement(i.Icon, {
                    className: r()(m.icon),
                    icon: function() {
                        if (p && w) return k || f || h;
                        return f
                    }()
                }), o.createElement("span", {
                    className: r()(m.label)
                }, !L && I ? I.map((({
                    text: e,
                    ...t
                }, s) => o.createElement("span", {
                    key: s,
                    style: t
                }, e))) : L ? ? b), !!M && o.createElement(i.Icon, {
                    onClick: function() {
                        M && M.action()
                    },
                    className: m.remove,
                    icon: u
                }), !B && C && o.createElement(a.Hint, {
                    className: m.shortcut,
                    text: C
                }), B && o.createElement(i.Icon, {
                    className: m.nested,
                    icon: d
                }), y)
            }
        },
        67812: (e, t, s) => {
            "use strict";
            s.d(t, {
                ContextMenuList: () => v
            });
            var o = s(50959),
                n = s(868745);

            function r(e) {
                return o.createElement("li", {
                    className: n.separator
                })
            }
            var i = s(886004),
                l = s(125226),
                c = s(762852),
                a = s(224743);
            const h = (0, l.isFeatureEnabled)("force_disable_jsx_menu_items_rendering");

            function d(e) {
                const t = h ? e.action : e.action.custom() ? ? e.action,
                    [s, n] = (0, o.useState)((() => t.getState())),
                    [r, l] = (0, o.useState)(!1),
                    d = !!s.subItems.length,
                    u = d && r;
                return (0, o.useEffect)((() => {
                    const e = () => n(t.getState());
                    return t.onUpdate().subscribe(null, e), () => {
                        t.onUpdate().unsubscribe(null, e)
                    }
                }), []), o.createElement(i.ContextMenuItem, { ...s,
                    onClick: function(e) {
                        if (s.disabled || e.defaultPrevented) return;
                        if (d) return void l(!0);
                        s.doNotCloseOnClick || (0, a.globalCloseMenu)();
                        t.execute()
                    },
                    isLoading: s.loading,
                    isHovered: u
                }, u && o.createElement(c.Drawer, {
                    onClose: m
                }, o.createElement(v, {
                    items: s.subItems,
                    parentAction: t,
                    closeNested: m
                })));

                function m(e) {
                    e && e.preventDefault(), l(!1)
                }
            }
            var u = s(302478),
                m = s(366493);

            function v(e) {
                const {
                    items: t,
                    parentAction: s,
                    closeNested: n
                } = e, l = !Boolean(s) && t.every((e => !Boolean("separator" !== e.type && (e.getState().icon || e.getState().checkable))));
                return o.createElement(u.EmptyIconsContext.Provider, {
                    value: l
                }, o.createElement("ul", null, s && o.createElement(o.Fragment, null, o.createElement(i.ContextMenuItem, {
                    label: s.getState().label,
                    isTitle: !0,
                    active: !1,
                    disabled: !1,
                    subItems: [],
                    checkable: !1,
                    checked: !1,
                    doNotCloseOnClick: !1,
                    icon: m,
                    onClick: n
                }), o.createElement(r, null)), t.map((e => {
                    switch (e.type) {
                        case "action":
                            return o.createElement(d, {
                                key: e.id,
                                action: e
                            });
                        case "separator":
                            return o.createElement(r, {
                                key: e.id
                            })
                    }
                }))))
            }
        },
        302478: (e, t, s) => {
            "use strict";
            s.d(t, {
                EmptyIconsContext: () => o
            });
            const o = s(50959).createContext(!1)
        },
        332585: (e, t, s) => {
            "use strict";
            s.d(t, {
                DrawerContext: () => i,
                DrawerManager: () => r
            });
            var o = s(50959),
                n = s(575658);
            class r extends o.PureComponent {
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
                    !t.stack.length && this.state.stack.length && ((0, n.setFixedBodyState)(!0), this._isBodyFixed = !0), t.stack.length && !this.state.stack.length && this._isBodyFixed && ((0, n.setFixedBodyState)(!1), this._isBodyFixed = !1)
                }
                componentWillUnmount() {
                    this.state.stack.length && this._isBodyFixed && (0, n.setFixedBodyState)(!1)
                }
                render() {
                    return o.createElement(i.Provider, {
                        value: {
                            addDrawer: this._addDrawer,
                            removeDrawer: this._removeDrawer,
                            currentDrawer: this.state.stack.length ? this.state.stack[this.state.stack.length - 1] : null
                        }
                    }, this.props.children)
                }
            }
            const i = o.createContext(null)
        },
        762852: (e, t, s) => {
            "use strict";
            s.d(t, {
                Drawer: () => u
            });
            var o = s(50959),
                n = s(650151),
                r = s(497754),
                i = s(623213),
                l = s(707533),
                c = s(332585),
                a = s(320116),
                h = s(150881),
                d = s(276773);

            function u(e) {
                const {
                    position: t = "Bottom",
                    onClose: s,
                    children: h,
                    reference: u,
                    className: v,
                    theme: g = d
                } = e, p = (0, n.ensureNotNull)((0, o.useContext)(c.DrawerContext)), [_] = (0, o.useState)((() => (0, i.randomHash)())), w = (0, o.useRef)(null), f = (0, o.useContext)(a.CloseDelegateContext);
                return (0, o.useLayoutEffect)((() => ((0, n.ensureNotNull)(w.current).focus({
                    preventScroll: !0
                }), f.subscribe(p, s), p.addDrawer(_), () => {
                    p.removeDrawer(_), f.unsubscribe(p, s)
                })), []), o.createElement(l.Portal, null, o.createElement("div", {
                    ref: u,
                    className: r(d.wrap, d[`position${t}`])
                }, _ === p.currentDrawer && o.createElement("div", {
                    className: d.backdrop,
                    onClick: s
                }), o.createElement(m, {
                    className: r(g.drawer, d[`position${t}`], v),
                    ref: w,
                    "data-name": e["data-name"],
                    "data-qa-id": e["data-qa-id"]
                }, h)))
            }
            const m = (0, o.forwardRef)(((e, t) => {
                const {
                    className: s,
                    ...n
                } = e;
                return o.createElement(h.TouchScrollContainer, {
                    className: r(d.drawer, s),
                    tabIndex: -1,
                    ref: t,
                    ...n
                })
            }))
        },
        320116: (e, t, s) => {
            "use strict";
            s.d(t, {
                CloseDelegateContext: () => r
            });
            var o = s(50959),
                n = s(224743);
            const r = o.createContext(n.globalCloseDelegate)
        },
        670797: (e, t, s) => {
            "use strict";
            s.d(t, {
                Slot: () => o.Slot,
                SlotContext: () => o.SlotContext
            });
            var o = s(474647)
        },
        432438: (e, t, s) => {
            "use strict";

            function o(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:main-element"))
            }

            function n(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:secondary-element"))
            }
            s.d(t, {
                becomeMainElement: () => o,
                becomeSecondaryElement: () => n
            })
        },
        887208: (e, t, s) => {
            "use strict";
            s.d(t, {
                mapKeyCodeToDirection: () => a,
                navigationOrderComparator: () => r,
                queryFocusableElements: () => l,
                queryTabbableElements: () => i,
                updateTabIndexes: () => c
            });
            var o = s(969680),
                n = s(355734);

            function r(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function i(e) {
                return Array.from(e.querySelectorAll('button:not([disabled]):not([aria-disabled]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled]):not([tabindex="-1"])')).filter((0, n.createScopedVisibleElementFilter)(e))
            }

            function l(e) {
                return Array.from(e.querySelectorAll('button:not([disabled]):not([aria-disabled="true"]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true"]):not([aria-disabled=""])')).filter((0, n.createScopedVisibleElementFilter)(e))
            }

            function c() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }

            function a(e) {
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
        810978: (e, t, s) => {
            "use strict";
            s.d(t, {
                runOrSigninWithFeature: () => r
            });
            var o = s(120296);
            var n = s(314802);
            const r = (e, t) => {
                {
                    if ((0, n.isOnMobileAppPage)("any")) return void window.runOrSignIn(e, t);
                    const r = [];
                    if (t.paidAccountCheck && r.push((() => (0, o.paidAccountCheck)({
                            successButtonText: t.paidAccountSuccessButtonText
                        }))), window.is_authenticated) r.reduce(((e, t) => e.then(t)), Promise.resolve()).then(e).catch((() => {}));
                    else {
                        !async function(e) {
                            (await Promise.all([s.e(83962), s.e(72495), s.e(18883), s.e(92537), s.e(19190), s.e(39759), s.e(52186), s.e(67131), s.e(82332), s.e(59546), s.e(65161), s.e(94036), s.e(7276), s.e(29396), s.e(6796), s.e(17725), s.e(82321), s.e(59844), s.e(35302), s.e(7160), s.e(98230), s.e(94913)]).then(s.bind(s, 540719))).renderRunOrSigninWithFeatureDialog(e)
                        }({
                            signInSuccess: e,
                            options: {
                                source: t.source,
                                sourceMeta: t.sourceMeta,
                                feature: t.feature,
                                mode: t.mode,
                                startTrial: t.startTrial
                            }
                        })
                    }
                }
            };
            window.TradingView.runOrSigninWithFeature = r
        },
        120296: (e, t, s) => {
            "use strict";
            s.d(t, {
                paidAccountCheck: () => i
            });
            var o = s(49437),
                n = s(638456);
            const r = (0, s(735566).getLogger)("PaidAccountCheck");
            async function i(e) {
                const {
                    onlyCheck: t,
                    successButtonText: i,
                    isNeedCancelButton: l
                } = e, c = window.user, a = o.TVLocalStorage.getItem("previous_username");
                if (c && window.is_authenticated && !c.is_pro && a && !(0, n.isSymphonyEmbed)()) {
                    const {
                        getProfile: e
                    } = await Promise.all([s.e(35256), s.e(90254)]).then(s.bind(s, 824027));
                    try {
                        const o = await e(a);
                        if (Boolean(o.pro_plan)) {
                            if (t) return a; {
                                const {
                                    showWrongAccountDialog: e
                                } = await Promise.all([s.e(18607), s.e(85938), s.e(12019)]).then(s.bind(s, 723216));
                                return e({
                                    userName: a,
                                    isNeedCancelButton: l,
                                    successButtonText: i
                                })
                            }
                        }
                    } catch (e) {
                        r.logError(e.message)
                    }
                }
                return !1
            }
        },
        904207: (e, t, s) => {
            "use strict";
            s.r(t), s.d(t, {
                getTranslatedSymbolDescription: () => r
            });
            var o = s(444372);

            function n(e) {
                const t = `#${e}-symbol-description`,
                    n = o.t(t, void 0, s(956316));
                return n === t ? null : n
            }

            function r(e) {
                if (void 0 !== e.pro_name) {
                    const t = n(e.pro_name);
                    if (null !== t) return t;
                    if (void 0 !== e.short_name) {
                        const t = n(e.short_name);
                        if (null !== t) return t
                    }
                }
                return "en" !== e.language && void 0 !== e.local_description && e.language === window.language || "en" === e.language && void 0 !== e.local_description && e.language === window.language ? e.local_description : e.description || ""
            }
        },
        460925: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M12 4h3v1h-1.04l-.88 9.64a1.5 1.5 0 0 1-1.5 1.36H6.42a1.5 1.5 0 0 1-1.5-1.36L4.05 5H3V4h3v-.5C6 2.67 6.67 2 7.5 2h3c.83 0 1.5.67 1.5 1.5V4ZM7.5 3a.5.5 0 0 0-.5.5V4h4v-.5a.5.5 0 0 0-.5-.5h-3ZM5.05 5l.87 9.55a.5.5 0 0 0 .5.45h5.17a.5.5 0 0 0 .5-.45L12.94 5h-7.9Z"/></svg>'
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
        238739: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" d="M3.5 10.5h2v5h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M4.5 8.5v2m0 5v2"/><path fill="currentColor" d="M14 8h3v6h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M15.5 6.5v9m-7-11h4m-2-2v4"/></g></svg>'
        },
        554794: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" d="M14.5 4.5h2v6h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M15.5 2.5v2m0 6v2"/><path fill="currentColor" d="M3 4h3v6H3z"/><path stroke="currentColor" stroke-linecap="square" d="M4.5 2.5v9m4 4h4m-2-2v4"/></g></svg>'
        },
        48632: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="square" d="M14.5 10.5v7m-1-7h2m-5 1v-4m-3 2v-4m-3 2v-4"/></svg>'
        },
        502506: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="square" d="M14.5 2.5v7m-1 0h2m-5 2v-4m-3 7v-4m-3 6v-4"/></svg>'
        },
        162088: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="square" d="M10.5 6.5v7m-2-4h4"/></svg>'
        },
        601285: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M15 4h3v12h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M16.5 17.5v-15"/><path stroke="currentColor" d="M10.5 7.5h2v4h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 5.5v2m0 4v2m-4 2v-4m-3 5v-4m-3 5v-4"/></g></svg>'
        },
        383425: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M9 8h3v6H9z"/><path stroke="currentColor" stroke-linecap="square" d="M10.5 6.5v9"/><path stroke="currentColor" d="M14.5 4.5h2v11h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M15.5 2.5v2m-9 4v-4m-3 3v-4m12 12v2"/></g></svg>'
        },
        829016: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" d="M6.5 6.5h2v5h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M7.5 4.5v2m0 5v2"/><path fill="currentColor" d="M16 5h3v6h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M17.5 3.5v9"/><path fill="currentColor" d="M11 3h3v2h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M12.5 2.5v3m-8 11v-4m-2 6v-4"/></g></svg>'
        },
        14723: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M11.5 9.5v8m-4-8v-4m8 4v-4m-11 2v-4"/><path fill="currentColor" d="M10 9h3v4h-3z"/></g></svg>'
        },
        693505: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M11.5 4.5v10m-4-3v-4m-3 7v-4"/><path fill="currentColor" d="M10 4h3v3h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M15.5 11.5v-4"/></g></svg>'
        },
        159402: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" d="M10.5 5.5h2v7h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 3.5v2m0 7v2"/><path fill="currentColor" d="M15 5h3v3h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M16.5 3.5v6.07m-9 3.93v-4m-3 6v-4m-3 6v-4"/></g></svg>'
        },
        364697: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M10 7h3v8h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 5.5v11"/><path stroke="currentColor" d="M15.5 7.5h2v3h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M16.5 5.5v2m0 3v2m-9-2v-4m-3 2v-4m-3 2v-4"/></g></svg>'
        },
        110416: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path stroke-linecap="square" d="M11.5 6.5v7m-4 0v-4m8 4v-4m-11 2v-4"/><path d="M10.5 13.5h2v3h-2z"/></g></svg>'
        },
        623788: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M15 9h3v4h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 9.5v-2m0-5v2m5 3v7m0-5v2"/><path stroke="currentColor" d="M10.5 4.5h2v3h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M7.5 13.5v-2m0-5v2"/><path stroke="currentColor" d="M6.5 8.5h2v3h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M3.5 17.5v-2m0-5v2"/><path stroke="currentColor" d="M2.5 12.5h2v3h-2z"/></g></svg>'
        },
        492619: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M15 7h3v4h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 17.5v-2m0-5v2m5-7v7m0-3v2"/><path stroke="currentColor" d="M10.5 12.5h2v3h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M7.5 13.5v-2m0-5v2"/><path stroke="currentColor" d="M6.5 8.5h2v3h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M3.5 9.5v-2m0-5v2"/><path stroke="currentColor" d="M2.5 4.5h2v3h-2z"/></g></svg>'
        },
        11951: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M9.5 9.5v8m-4-9v-4m-3 2v-4"/><path fill="currentColor" d="M8 7h3v5H8z"/><path stroke="currentColor" stroke-linecap="square" d="M14.5 11.5v4"/><path stroke="currentColor" d="M13.5 7.5h2v4h-2z"/></g></svg>'
        },
        630410: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M9.5 11.5v2m-4 2v-4m-3 6v-4"/><path stroke="currentColor" d="M8.5 7.5h2v4h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M14.5 2.5v5"/><path fill="currentColor" d="M13 7h3v5h-3z"/></g></svg>'
        },
        672687: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M13 4h3v12h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M10.5 11.5v-4m-3 2v-4m-3 2v-4"/></g></svg>'
        },
        651316: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path d="M13.5 4.5h2v11h-2z"/><path stroke-linecap="square" d="M10.5 12.5v-4m-3 6v-4m-3 6v-4"/></g></svg>'
        },
        601354: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M4.5 2.5v11"/><path fill="currentColor" d="M3 4h3v8H3z"/><path stroke="currentColor" stroke-linecap="square" d="M14.5 4.5v2m0 7v2"/><path stroke="currentColor" d="M13.5 6.5h2v7h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M9.5 12.5v5"/><path fill="currentColor" d="M8 14h3v2H8z"/></g></svg>'
        },
        829605: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path d="M10.5 9.5h2v3h-2z"/><path stroke-linecap="square" d="M11.5 8.5v-6m-4 13v-4m8 4v-4m-11 6v-4"/></g></svg>'
        },
        488287: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path stroke="currentColor" stroke-linecap="square" d="M10.5 3.5v13"/><path fill="currentColor" d="M9 8h3v4H9z"/></g></svg>'
        },
        636627: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path stroke-linecap="square" d="M10.5 3.5v5m0 3v5"/><path d="M9.5 8.5h2v3h-2z"/></g></svg>'
        },
        775110: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M15 12h3v4h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M16.5 10.5v7"/><path fill="currentColor" d="M11 8h3v4h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M12.5 6.5v7"/><path fill="currentColor" d="M7 4h3v4H7z"/><path stroke="currentColor" stroke-linecap="square" d="M8.5 2.5v7m-4 1v-4m-2 6v-4"/></g></svg>'
        },
        923549: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd"><path fill="currentColor" d="M15 4h3v2h-3z"/><path stroke="currentColor" stroke-linecap="square" d="M11.5 11.5v-2m0-7v2m5-2v5"/><path stroke="currentColor" d="M10.5 4.5h2v5h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M7.5 14.5v-2m0-7v2"/><path stroke="currentColor" d="M6.5 7.5h2v5h-2z"/><path stroke="currentColor" stroke-linecap="square" d="M3.5 17.5v-2m0-7v2"/><path stroke="currentColor" d="M2.5 10.5h2v5h-2z"/></g></svg>'
        },
        837553: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="square" d="M14.5 8.5h4m-2-2v4m-7-6h4m-2-2v4m-6 2h4m-2-2v4m-3 5v-4m-2 6v-4"/></svg>'
        },
        249478: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="square" d="M14.5 11.5h4m-2-2v4m-7 2h4m-2-2v4m-6-6h4m-2-2v4m-3-5v-4m-2 2v-4"/></svg>'
        }
    }
]);