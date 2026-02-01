(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [37556], {
        519954: e => {
            e.exports = {
                hidden: "hidden-DgcIT6Uz",
                fadeInWrapper: "fadeInWrapper-DgcIT6Uz",
                isAnimated: "isAnimated-DgcIT6Uz"
            }
        },
        747903: (e, t, n) => {
            "use strict";
            var i;
            n.d(t, {
                    CollapseDirection: () => i,
                    useCollapsible: () => f
                }),
                function(e) {
                    e.StartFirst = "start-first", e.EndFirst = "end-first"
                }(i || (i = {}));
            var o = n(50959),
                r = n(444530),
                s = n(746326),
                a = n(238718),
                l = n(774218),
                u = n(551080);

            function c(e) {
                const {
                    itemsList: t,
                    getItemId: n,
                    calcVisibleAndHiddenItems: i,
                    shouldKeepItemVisible: c,
                    onMeasureCallback: f,
                    forceUpdate: b = !1
                } = e, [h, p] = (0, a.useRefsMap)(), m = (0, o.useRef)(null), g = (0, o.useRef)({
                    widthsMap: new Map,
                    containerWidth: 0,
                    moreButtonWidth: 0
                }), [v, I] = (0, o.useState)({
                    visible: t,
                    hidden: []
                }), C = (0, o.useMemo)((() => t.reduce(((e, t, n) => (c(t) && e.push(n), e)), [])), [t, c]), R = (0, o.useCallback)((() => {
                    if (g.current.containerWidth) {
                        const e = i(g.current, C);
                        (function(e, t) {
                            return !d(e.visible, t.visible) || !d(e.hidden, t.hidden)
                        })(v, e) && I(e)
                    }
                }), [g, I, v, C, i]), y = (0, o.useCallback)((() => {
                    g.current.moreButtonWidth = m.current ? (0, s.outerWidth)(m.current, !0) : 0;
                    const e = new Map(g.current.widthsMap);
                    for (const i of t) {
                        const t = n(i),
                            o = h.current.get(t);
                        if (o) {
                            const n = (0, s.outerWidth)(o, !0);
                            e.set(t, n)
                        }
                    }
                    g.current.widthsMap = e, f && f()
                }), [g, t, n, h, f]), k = (0, o.useRef)(null), S = (0, o.useCallback)((([e]) => {
                    e.contentRect.width !== g.current.containerWidth && (k.current && cancelAnimationFrame(k.current), g.current.containerWidth = e.contentRect.width, k.current = requestAnimationFrame((() => {
                        R()
                    })))
                }), [g, R]), A = (0, o.useRef)(null), H = (0, o.useCallback)((([e]) => {
                    A.current && cancelAnimationFrame(A.current), y(), A.current = requestAnimationFrame((() => {
                        R()
                    }))
                }), [y, R]), M = (0, r.useResizeObserver)(H), w = (0, r.useResizeObserver)(S), T = (0, o.useRef)(null), E = (0, u.mergeRefs)([w, T]), x = (0, o.useRef)(t), B = (0, o.useRef)(!0), K = (0, o.useRef)([]);
                return (0, l.useIsomorphicLayoutEffect)((() => {
                    !b && !B.current && d(x.current, t) && d(C, K.current) || (R(), B.current = !1, x.current = t, K.current = C)
                }), [t, R, C, b]), {
                    containerRefCallback: E,
                    moreButtonRef: m,
                    innerContainerRefCallback: M,
                    itemsRefs: h,
                    setItemRef: p,
                    hiddenItems: v.hidden,
                    visibleItems: v.visible,
                    itemsMeasurements: g
                }
            }

            function d(e, t) {
                return e.length === t.length && e.reduce(((e, n, i) => e && n === t[i]), !0)
            }

            function f(e, t, n, r = i.EndFirst) {
                const s = (0, o.useCallback)(((n, o) => {
                    const s = e.map((e => n.widthsMap.get(t(e)) ? ? 0));
                    return function({
                        items: e,
                        containerWidth: t,
                        elementsWidths: n,
                        menuItemWidth: o,
                        keepVisible: r,
                        direction: s
                    }) {
                        const a = [...e],
                            l = [],
                            u = [];
                        let c = 0;
                        for (const e of n) c += e;
                        if (c <= t) return {
                            visible: a,
                            hidden: u
                        };
                        const d = [...n];
                        if (c = r.map((e => d[e])).reduce(((e, t) => e + t), 0) + o, s === i.EndFirst)
                            for (let e = 0; e < a.length; e++) r.includes(e) ? l.push(a[e]) : (c += d[e], c <= t ? l.push(a[e]) : u.push(a[e]));
                        else
                            for (let e = a.length - 1; e >= 0; e--) r.includes(e) ? l.unshift(a[e]) : (c += d[e], c <= t ? l.unshift(a[e]) : u.unshift(a[e]));
                        return {
                            visible: l,
                            hidden: u
                        }
                    }({
                        items: e,
                        containerWidth: n.containerWidth,
                        elementsWidths: s,
                        menuItemWidth: n.moreButtonWidth,
                        keepVisible: o,
                        direction: r
                    })
                }), [e]);
                return c({
                    itemsList: e,
                    getItemId: t,
                    calcVisibleAndHiddenItems: s,
                    shouldKeepItemVisible: n
                })
            }
        },
        283657: (e, t, n) => {
            "use strict";
            n.d(t, {
                useComposedKeyboardActionHandlers: () => a,
                useKeyboardActionHandler: () => s,
                useKeyboardClose: () => c,
                useKeyboardEventHandler: () => l,
                useKeyboardOpen: () => d,
                useKeyboardToggle: () => u
            });
            var i = n(50959),
                o = n(591800);
            const r = () => !0;

            function s(e, t, n = r, o) {
                return (0, i.useCallback)((i => {
                    if (o) {
                        if ("horizontal" === o && (40 === i || 38 === i)) return;
                        if ("vertical" === o && (37 === i || 39 === i)) return
                    }
                    const r = e.map((e => "function" == typeof e ? e() : e));
                    return !(!n(i) || !r.includes(i)) && (t(i), !0)
                }), [...e, t, n])
            }

            function a(...e) {
                return (0, i.useCallback)((t => {
                    for (const n of e)
                        if (n(t)) return !0;
                    return !1
                }), [...e])
            }

            function l(e, t = !0, n = !1) {
                const r = a(...e);
                return (0, i.useCallback)((e => {
                    const i = r((0, o.hashFromEvent)(e));
                    i && t && e.preventDefault(), i && n && e.stopPropagation()
                }), [r])
            }

            function u(e, t = !0) {
                return s([13, 32], e, (function(e) {
                    if (13 === e) return t;
                    return !0
                }))
            }

            function c(e, t) {
                return s([9, (0, i.useCallback)((() => o.Modifiers.Shift + 9), []), 27], t, (0, i.useCallback)((() => e), [e]))
            }

            function d(e, t) {
                return s([40, 38], t, (0, i.useCallback)((() => !e), [e]))
            }
        },
        718083: (e, t, n) => {
            "use strict";
            n.d(t, {
                useDisclosure: () => u
            });
            var i = n(50959),
                o = n(650151),
                r = n(607423),
                s = n(405964),
                a = n(763341),
                l = n(481058);

            function u(e) {
                const {
                    id: t,
                    listboxId: n,
                    disabled: u,
                    buttonTabIndex: c = 0,
                    onFocus: d,
                    onBlur: f,
                    onClick: b
                } = e, [h, p] = (0, i.useState)(!1), [m, g] = (0, s.useFocus)(), v = m || h, I = n ? ? void 0 !== t ? (0, l.createDomId)(t, "listbox") : void 0, C = (0, i.useRef)(null), R = (0, i.useCallback)((e => C.current ? .focus(e)), [C]), y = (0, i.useRef)(null), k = (0, i.useCallback)((() => (0, o.ensureNotNull)(y.current).focus()), [y]), S = (0, i.useCallback)((() => p(!0)), [p]), A = (0, i.useCallback)(((e = !1, t = !1) => {
                    p(!1);
                    const {
                        activeElement: n
                    } = document;
                    n && (0, r.isTextEditingField)(n) || t || R({
                        preventScroll: e
                    })
                }), [p, R]), H = (0, i.useCallback)((() => {
                    h ? A() : S()
                }), [h, A, S]), M = u ? [] : [d, g.onFocus], w = u ? [] : [f, g.onBlur], T = u ? [] : [b, H], E = (0, a.createSafeMulticastEventHandler)(...M), x = (0, a.createSafeMulticastEventHandler)(...w), B = (0, a.createSafeMulticastEventHandler)(...T);
                return {
                    listboxId: I,
                    isOpened: h,
                    isFocused: v,
                    buttonTabIndex: u ? -1 : c,
                    listboxTabIndex: -1,
                    open: S,
                    close: A,
                    toggle: H,
                    onOpen: k,
                    buttonFocusBindings: {
                        onFocus: E,
                        onBlur: x
                    },
                    onButtonClick: B,
                    buttonRef: C,
                    listboxRef: y,
                    buttonAria: {
                        "aria-controls": h ? I : void 0,
                        "aria-expanded": h,
                        "aria-disabled": u
                    }
                }
            }
        },
        507017: (e, t, n) => {
            "use strict";
            n.d(t, {
                useItemsKeyboardNavigation: () => a
            });
            var i = n(50959),
                o = n(283657);

            function r(e, t) {
                return e >= 0 ? e % t : (t - Math.abs(e) % t) % t
            }
            const s = e => ({
                next: [40, () => e() ? 37 : 39],
                previous: [38, () => e() ? 39 : 37],
                first: [33, () => e() ? 35 : 36],
                last: [34, () => e() ? 36 : 35]
            });

            function a(e, t, n, a, l, u, c = {}, d, f) {
                const b = (0, i.useCallback)((e => {
                        const t = n.findIndex(a);
                        if (t === n.length - 1 && !u) return void(d ? .onFailNext && d.onFailNext(e));
                        const i = r(t + 1, n.length);
                        l && l(n[i], "next")
                    }), [n, a, l, u]),
                    h = (0, i.useCallback)((e => {
                        const t = n.findIndex(a);
                        if (0 === t && !u) return void(d ? .onFailPrev && d.onFailPrev(e));
                        const i = r(t - 1, n.length);
                        l && l(n[i], "previous")
                    }), [n, a, l, u]),
                    p = (0, i.useCallback)((() => {
                        l && l(n[0], "first")
                    }), [l, n]),
                    m = (0, i.useCallback)((() => {
                        l && l(n[n.length - 1], "last")
                    }), [l, n]),
                    g = (0, i.useMemo)((() => s(t)), [t]),
                    {
                        next: v = g.next,
                        previous: I = g.previous,
                        first: C = g.first,
                        last: R = g.last
                    } = c;
                return (0,
                    o.useComposedKeyboardActionHandlers)((0, o.useKeyboardActionHandler)(v, b, f ? .next ? ? (() => !0), e), (0, o.useKeyboardActionHandler)(I, h, f ? .previous ? ? (() => !0), e), (0, o.useKeyboardActionHandler)(C, p, (() => !0), e), (0, o.useKeyboardActionHandler)(R, m, (() => !0), e))
            }
        },
        499408: (e, t, n) => {
            "use strict";
            n.d(t, {
                useKeepActiveItemIntoView: () => s
            });
            var i = n(50959),
                o = n(650151),
                r = n(165038);

            function s(e = {}) {
                const {
                    activeItem: t,
                    getKey: n,
                    ...s
                } = e, a = (0, i.useRef)(null), l = (0, i.useRef)(new Map), u = (0, r.useScrollIntoViewHelper)(a.current), c = (0, i.useCallback)((() => {
                    null !== u.current && null !== a.current && u.current.getContainer() !== a.current && u.current.setContainer(a.current)
                }), [u, a]), d = (0, i.useCallback)((e => {
                    a.current = e
                }), [a]), f = (0, i.useCallback)(((e, t) => {
                    const i = n ? n(e) : e;
                    t ? l.current.set(i, t) : l.current.delete(i)
                }), [l, n]), b = (0, i.useCallback)(((e, t) => {
                    if (!e) return;
                    const i = n ? n(e) : e,
                        r = l.current.get(i);
                    r && (c(), (0, o.ensureNotNull)(u.current).scrollTo(r, t))
                }), [l, u, n]);
                return (0, i.useEffect)((() => b(t, s)), [b, t]), [d, f, b]
            }
        },
        846503: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMobileTouchState: () => r
            });
            var i = n(50959),
                o = n(23482);

            function r() {
                const [e, t] = (0, i.useState)(!1);
                return (0, i.useEffect)((() => {
                    t(o.mobiletouch)
                }), []), e
            }
        },
        199090: (e, t, n) => {
            "use strict";
            n.d(t, {
                usePrevious: () => o
            });
            var i = n(50959);

            function o(e) {
                const t = (0, i.useRef)(null);
                return (0, i.useEffect)((() => {
                    t.current = e
                }), [e]), t.current
            }
        },
        238718: (e, t, n) => {
            "use strict";
            n.d(t, {
                useRefsMap: () => o
            });
            var i = n(50959);

            function o() {
                const e = (0, i.useRef)(new Map),
                    t = (0, i.useCallback)((t => n => {
                        null !== n ? e.current.set(t, n) : e.current.delete(t)
                    }), [e]);
                return [e, t]
            }
        },
        165038: (e, t, n) => {
            "use strict";
            n.d(t, {
                useScrollIntoViewHelper: () => s
            });
            var i = n(50959),
                o = n(650151),
                r = n(199714);

            function s(e) {
                const t = (0, i.useRef)(null);
                return (0, i.useEffect)((() => (t.current = new r.ScrollIntoViewHelper(e), () => (0, o.ensureNotNull)(t.current).destroy())), []), t
            }
        },
        325520: (e, t, n) => {
            "use strict";
            n.d(t, {
                useTabs: () => m
            });
            var i = n(50959),
                o = n(608636),
                r = n(763341),
                s = n(405964),
                a = n(499408),
                l = n(650151),
                u = n(283657),
                c = n(507017);

            function d() {
                return !1
            }

            function f(e, t) {
                return {
                    next: () => t !== e.length - 1,
                    previous: () => 0 !== t
                }
            }

            function b(e) {
                const {
                    activationType: t = "manual"
                } = e, n = (0, i.useMemo)((() => t), []);
                return (0, l.assert)(t === n, "Activation type must be invariant."), "automatic" === t ? function(e) {
                    const {
                        isRtl: t,
                        items: n,
                        preventDefaultIfHandled: o = !0,
                        stopPropagationIfHandled: r = !1,
                        loop: s = !0,
                        isHighlighted: a,
                        onHighlight: l,
                        onActivate: b,
                        isCollapsed: h = d,
                        orientation: p
                    } = e, m = (0, i.useCallback)((e => {
                        l(e), h(e) || b(e)
                    }), [l, b, h]), g = !s && r ? f(n, n.findIndex(a)) : void 0;
                    return (0, u.useKeyboardEventHandler)([(0, c.useItemsKeyboardNavigation)(p, t, n, a, m, s, {}, void 0, g)], o, r)
                }(e) : function(e) {
                    const {
                        isRtl: t,
                        items: n,
                        preventDefaultIfHandled: o = !0,
                        stopPropagationIfHandled: r = !1,
                        loop: s = !0,
                        isHighlighted: a,
                        onHighlight: l,
                        onActivate: d,
                        orientation: b
                    } = e, h = n.findIndex(a), p = n[h], m = (0, i.useCallback)((() => {
                        void 0 !== p && d(p)
                    }), [p, d]), g = !s && r ? f(n, h) : void 0, v = (0, i.useCallback)((e => l(e)), [l]), I = (0, c.useItemsKeyboardNavigation)(b, t, n, a, v, s, {}, void 0, g), C = (0, u.useKeyboardActionHandler)([13, 32], m);
                    return (0, u.useKeyboardEventHandler)([I, C], o, r)
                }(e)
            }
            var h = n(846503);
            const p = 24;

            function m(e) {
                const {
                    id: t,
                    items: n,
                    orientation: l,
                    activationType: u = "manual",
                    disabled: c,
                    tablistLabelId: d,
                    tablistLabel: f,
                    focusOnHighlight: m = !0,
                    preventDefaultIfKeyboardActionHandled: g = !0,
                    stopPropagationIfKeyboardActionHandled: v = !1,
                    keyboardNavigationLoop: I = !0,
                    scrollIntoViewOptions: C,
                    isActive: R,
                    onActivate: y,
                    isCollapsed: k,
                    isRtl: S,
                    isDisclosureOpened: A,
                    isRadioGroup: H,
                    defaultKeyboardFocus: M,
                    focusableItemAttributes: w = {}
                } = e, T = (0, h.useMobileTouchState)(), E = A ? null : l || "horizontal", x = (0, i.useRef)(e.itemsRefs ? .current ? ? new Map), [B, K] = (0, i.useState)(), [z, F] = (0, s.useFocus)(), _ = n.find(R), O = (0, i.useCallback)((e => e === B), [B]), W = (0, i.useCallback)((e => {
                    const t = x.current.get(e);
                    m && void 0 !== t && t !== document.activeElement && t.focus()
                }), [m]), D = (0, i.useRef)(), V = (0, i.useCallback)(((e, t) => {
                    K(e), "number" == typeof t ? (clearTimeout(D.current), D.current = setTimeout((() => W(e)), t)) : W(e)
                }), [K, W]), L = (0, i.useCallback)((e => {
                    c || e.disabled || (y(e), O(e) || V(e))
                }), [c, y, O, V]), N = b({
                    isRtl: S,
                    items: n,
                    activationType: u,
                    preventDefaultIfHandled: g,
                    stopPropagationIfHandled: v,
                    loop: I,
                    onActivate: L,
                    isHighlighted: O,
                    onHighlight: V,
                    isCollapsed: k,
                    orientation: E
                }), P = (0, i.useCallback)((e => {
                    let t = null;
                    for (const [n, i] of x.current.entries())
                        if (e.target === i) {
                            t = n;
                            break
                        }
                    t && !O(t) && ("automatic" === u && k && !k(t) ? L(t) : V(t))
                }), [u, O, V, L, k]);
                (0, i.useEffect)((() => {
                    T || void 0 !== _ && K(_)
                }), [_, T]), (0, i.useEffect)((() => {
                    z || K(void 0)
                }), [z]), (0, i.useEffect)((() => () => clearTimeout(D.current)), []);
                const q = C ? .additionalScroll ? ? 0,
                    [U, j] = (0, a.useKeepActiveItemIntoView)({ ...C,
                        visibilityDetectionOffsetInline: q + p,
                        snapToMiddle: !0,
                        activeItem: B ? ? _,
                        getKey: (0, i.useCallback)((e => e.id), [])
                    }),
                    G = (0, i.useCallback)(((e, t) => {
                        j(e, t), null !== t ? x.current.set(e, t) : x.current.delete(e)
                    }), [j]),
                    {
                        firstEdgeItemIndex: Q,
                        lastEdgeItemIndex: J
                    } = (0, o.findEdgesTab)(n, k);
                return {
                    tabsBindings: n.map(((e, t) => {
                        const n = O(e),
                            i = R(e),
                            r = e.disabled ? ? c ? ? !1,
                            s = 1 === M ? z ? n : t === Q || t === J : z ? n : i;
                        return { ...(0, o.getTabAttributes)(e.id, s, i, e.tabpanelId, r, H, "", w),
                            highlighted: n,
                            active: i,
                            handleItemRef: G
                        }
                    })),
                    tablistBinding: { ...(0, o.getTabListAttributes)(t, l, c, d, f, H),
                        onBlur: F.onBlur,
                        onFocus: (0, r.createSafeMulticastEventHandler)(F.onFocus, P),
                        onKeyDown: N
                    },
                    scrollWrapBinding: {
                        ref: U
                    },
                    onActivate: L,
                    onHighlight: V,
                    isHighlighted: O
                }
            }
        },
        596157: (e, t, n) => {
            "use strict";
            n.d(t, {
                useTabsMainHandlers: () => v
            });
            var i = n(50959),
                o = n(763341),
                r = n(846503),
                s = n(586240),
                a = n(222463);
            var l = n(747903),
                u = n(325520),
                c = n(718083),
                d = n(662929),
                f = n(283657);
            n(497754), n(519954);
            const b = i.createContext({
                children: {},
                setIsReady: () => {}
            });
            var h = n(909358),
                p = n(444530),
                m = n(199090);
            var g = n(246002);

            function v(e, t, n) {
                const {
                    id: v,
                    items: I,
                    activationType: C,
                    orientation: R = "horizontal",
                    disabled: y,
                    onActivate: k,
                    isActive: S,
                    overflowBehaviour: A,
                    enableActiveStateStyles: H,
                    tablistLabelId: M,
                    tablistLabel: w,
                    preventDefaultIfKeyboardActionHandled: T,
                    size: E,
                    stopPropagationIfKeyboardActionHandled: x,
                    keyboardNavigationLoop: B,
                    defaultKeyboardFocus: K,
                    focusableItemAttributes: z
                } = t, F = (0, i.useMemo)((() => (0, g.transformTabsWithCounters)(I, y, E)), [I, y, E]), _ = (0, r.useMobileTouchState)(), O = function(e) {
                    const t = (0, a.useSafeMatchMedia)(s["media-mf-phone-landscape"], !0),
                        n = (0,
                            r.useMobileTouchState)();
                    return e ? ? (n || !t ? "scroll" : "collapse")
                }(A), W = (0, i.useRef)(!1), D = (0, i.useCallback)((e => e.id), []), V = H ? ? !_, L = function() {
                    const {
                        setIsReady: e,
                        children: t
                    } = (0, i.useContext)(b), n = (0, i.useRef)((0, i.useId)());
                    return t[n.current] || (t[n.current] = {
                        isReady: !1
                    }), (0, i.useCallback)((() => {
                        t[n.current].isReady = !0, e(Object.values(t).every((e => e.isReady)))
                    }), [t, e])
                }(), {
                    visibleItems: N,
                    hiddenItems: P,
                    containerRefCallback: q,
                    innerContainerRefCallback: U,
                    moreButtonRef: j,
                    setItemRef: G,
                    itemsMeasurements: Q
                } = (0, l.useCollapsible)(F, D, S), J = (0, m.usePrevious)(Q.current ? .containerWidth) ? ? 0, X = (0, h.useIsNonFirstRender)(), Y = Q.current ? .containerWidth ? ? 0;
                let Z = !1;
                Q.current && X && (Z = function(e, t, n, i, o) {
                    if ("collapse" !== i) return !0;
                    const r = function(e, t, n) {
                            const i = e.filter((e => t.find((t => t.id === e[0]))));
                            return t.length > 0 ? i[0][1] + n : 0
                        }(Array.from(e.widthsMap.entries()), t, o),
                        s = e.moreButtonWidth ? ? 0;
                    let a = function(e, t) {
                        return e.reduce(((e, n) => e + (t.get(n.id) ? ? 0)), 0)
                    }(n, e.widthsMap);
                    return a += t.length > 0 ? s : 0,
                        function(e, t, n, i) {
                            return 0 !== e ? t - n < e && t - n > i : n < t
                        }(r, e.containerWidth, a, o)
                }(Q.current, P, N, O, n.gap ? ? 0) || 0 === Y);
                const $ = (0, p.useResizeObserver)((([e]) => {
                        requestAnimationFrame((() => {
                            X && Z && e.contentRect.width === J && L()
                        }))
                    })),
                    ee = "collapse" === O ? N : F,
                    te = (0, i.useMemo)((() => "collapse" === O ? P : []), [O, P]),
                    ne = (0, i.useCallback)((e => te.includes(e)), [te]),
                    {
                        isOpened: ie,
                        open: oe,
                        close: re,
                        onButtonClick: se
                    } = (0, c.useDisclosure)({
                        id: v,
                        disabled: y
                    }),
                    {
                        tabsBindings: ae,
                        tablistBinding: le,
                        scrollWrapBinding: ue,
                        onActivate: ce,
                        onHighlight: de,
                        isHighlighted: fe
                    } = (0, u.useTabs)({
                        id: v,
                        items: [...ee, ...te],
                        activationType: C,
                        orientation: R,
                        disabled: y,
                        tablistLabelId: M,
                        tablistLabel: w,
                        preventDefaultIfKeyboardActionHandled: T,
                        scrollIntoViewOptions: n.scrollIntoViewOptions,
                        onActivate: k,
                        isActive: S,
                        isCollapsed: ne,
                        isRtl: n.isRtl,
                        isDisclosureOpened: ie,
                        isRadioGroup: n.isRadioGroup,
                        stopPropagationIfKeyboardActionHandled: x,
                        keyboardNavigationLoop: B,
                        defaultKeyboardFocus: K,
                        focusableItemAttributes: z
                    }),
                    be = te.find(fe),
                    he = (0, i.useCallback)((() => {
                        const e = F.find(S);
                        e && de(e)
                    }), [de, S, F]),
                    pe = (0, i.useCallback)((() => {
                        re(), he(), W.current = !0
                    }), [re, he]),
                    me = (0, i.useCallback)((() => {
                        be && (ce(be), de(be, 250))
                    }), [ce, de, be]);
                ue.ref = (0, d.useMergedRefs)([$, ue.ref, q]), le.ref = (0, d.useMergedRefs)([le.ref, U]), le.onKeyDown = (0, o.createSafeMulticastEventHandler)((0, f.useKeyboardEventHandler)([(0, f.useKeyboardClose)(ie, pe), (0, f.useKeyboardActionHandler)([13, 32], me, (0, i.useCallback)((() => Boolean(be)), [be]))], T), le.onKeyDown);
                const ge = (0, i.useCallback)((e => {
                        W.current = !0, se(e)
                    }), [W, se]),
                    ve = (0, i.useCallback)((e => {
                        e && ce(e)
                    }), [ce]);
                return (0, i.useEffect)((() => {
                    W.current ? W.current = !1 : be && !ie ? oe() : !be && ie && re()
                }), [be, ie, oe, re]), {
                    enableActiveStateStyles: V,
                    moreButtonRef: j,
                    setItemRef: G,
                    getBindings: e => ae.find((t => t.id === e.id)),
                    handleMoreButtonClick: ge,
                    handleCollapsedItemClick: ve,
                    scrollWrapBinding: ue,
                    overflowBehaviour: O,
                    tablistBinding: le,
                    visibleTabs: ee,
                    hiddenTabs: te,
                    handleActivate: ce,
                    isMobileTouch: _,
                    getItemId: D,
                    isDisclosureOpened: ie,
                    isHighlighted: fe,
                    closeDisclosure: re
                }
            }
        },
        608636: (e, t, n) => {
            "use strict";

            function i(e, t = "horizontal", n, i, o, r) {
                return {
                    id: e,
                    role: r ? "radiogroup" : "tablist",
                    "aria-orientation": t,
                    "aria-label": o,
                    "aria-labelledby": i,
                    "aria-disabled": n
                }
            }

            function o(e, t, n, i, o, r, s, a) {
                return {
                    id: e,
                    role: r ? "radio" : "tab",
                    tabIndex: t ? a ? .tabIndex ? ? 0 : -1,
                    disabled: o,
                    "aria-selected": r ? void 0 : n,
                    "aria-checked": r ? n : void 0,
                    "aria-controls": i,
                    "aria-disabled": o,
                    "aria-label": s,
                    "data-focus-manager": void 0 !== a ? a["data-focus-manager"] : void 0
                }
            }

            function r(e, t) {
                let n, i;
                for (let o = 0; o < e.length; o++) {
                    const r = e.length - (o + 1),
                        s = void 0 !== t && t(e[r]);
                    if (!e[o].disabled && void 0 === n && (n = o), !e[r].disabled && !s && void 0 === i && (i = r), void 0 !== n && void 0 !== i) break
                }
                return {
                    firstEdgeItemIndex: n,
                    lastEdgeItemIndex: i
                }
            }
            var s;
            n.d(t, {
                    TabNames: () => s,
                    findEdgesTab: () => r,
                    getTabAttributes: () => o,
                    getTabListAttributes: () => i
                }),
                function(e) {
                    e.SquareButtonTabs = "square-button-tabs", e.UnderlineButtonTabs = "underline-button-tabs", e.UnderlineAnchorTabs = "underline-anchor-tabs", e.RoundAnchorTabs = "round-anchor-tabs", e.RoundButtonTabs = "round-button-tabs", e.LightButtonTabs = "light-button-tabs"
                }(s || (s = {}))
        },
        481058: (e, t, n) => {
            "use strict";
            n.d(t, {
                createDomId: () => f,
                joinDomIds: () => b
            });
            const i = "id",
                o = /\s/g,
                r = "-",
                s = "_",
                a = " ";

            function l(e) {
                return "string" == typeof e
            }

            function u(e) {
                switch (typeof e) {
                    case "string":
                        return e;
                    case "number":
                    case "bigint":
                        return e.toString(10);
                    case "boolean":
                    case "symbol":
                        return e.toString();
                    default:
                        return null
                }
            }

            function c(e) {
                return e.trim().length > 0
            }

            function d(e) {
                return e.replace(o, r)
            }

            function f(...e) {
                const t = e.map(u).filter(l).filter(c).map(d);
                return (t.length > 0 && t[0].startsWith(i + s) ? t : [i, ...t]).join(s)
            }

            function b(...e) {
                return e.map(u).filter(l).filter(c).join(a)
            }
        },
        12143: (e, t, n) => {
            "use strict";

            function i(e, t, n = 0) {
                const i = e.getBoundingClientRect(),
                    o = t.getBoundingClientRect();
                return i.top - o.top >= 0 && o.bottom - i.bottom >= 0 && i.left - o.left >= n && o.right - i.right >= n
            }
            n.d(t, {
                isElementInView: () => i
            })
        },
        199714: (e, t, n) => {
            "use strict";
            n.d(t, {
                ScrollIntoViewHelper: () => u
            });
            var i = n(315949),
                o = n(12143);
            const r = {
                    duration: 200,
                    additionalScroll: 0
                },
                s = {
                    vertical: {
                        scrollSize: "scrollHeight",
                        clientSize: "clientHeight",
                        start: "top",
                        end: "bottom",
                        size: "height"
                    },
                    horizontal: {
                        scrollSize: "scrollWidth",
                        clientSize: "clientWidth",
                        start: "left",
                        end: "right",
                        size: "width"
                    }
                };

            function a(e, t) {
                const n = s[e];
                return t[n.scrollSize] > t[n.clientSize]
            }

            function l(e, t, n, o, r, a) {
                const l = function(e, t, n, i = 0) {
                    const o = s[e];
                    return {
                        start: -1 * i,
                        middle: -1 * (Math.floor(n[o.size] / 2) - Math.floor(t[o.size] / 2)),
                        end: -1 * (n[o.size] - t[o.size]) + i
                    }
                }(e, o, r, a.additionalScroll);
                let u = 0;
                if (a.snapToMiddle || function(e, t, n) {
                        const i = s[e];
                        return t[i.start] < n[i.start] - n[i.size] / 2 || t[i.end] > n[i.end] + n[i.size] / 2
                    }(e, o, r)) u = l.middle;
                else {
                    const t = function(e, t, n, i = 0) {
                            const o = s[e],
                                r = t[o.start] + Math.floor(t[o.size] / 2),
                                a = n[o.start] + Math.floor(n[o.size] / 2);
                            return {
                                start: t[o.start] - n[o.start] - i,
                                middle: r - a,
                                end: t[o.end] - n[o.end] + i
                            }
                        }(e, o, r, a.additionalScroll),
                        n = function(e) {
                            const {
                                start: t,
                                middle: n,
                                end: i
                            } = e, o = new Map([
                                [Math.abs(t), {
                                    key: "start",
                                    value: Math.sign(t)
                                }],
                                [Math.abs(n), {
                                    key: "middle",
                                    value: Math.sign(n)
                                }],
                                [Math.abs(i), {
                                    key: "end",
                                    value: Math.sign(i)
                                }]
                            ]), r = Math.min(...o.keys());
                            return o.get(r)
                        }(t);
                    u = void 0 !== n ? l[n.key] : 0
                }
                return a.align && (u = l[a.align]), (0, i.scrollTo)({ ...a,
                    target: t,
                    targetRect: o,
                    wrap: n,
                    wrapRect: r,
                    additionalScroll: u,
                    direction: e
                })
            }
            class u {
                constructor(e = null) {
                    this._container = null, this._lastScrolledElement = null, this._stopVerticalScroll = null, this._stopHorizontalScroll = null, this._container = e
                }
                scrollTo(e, t = r) {
                    if (null !== this._container && null !== e && !(0, o.isElementInView)(e, this._container, t.visibilityDetectionOffsetInline)) {
                        const n = e.getBoundingClientRect(),
                            i = this._container.getBoundingClientRect();
                        this.stopScroll(), a("vertical", this._container) && (this._stopVerticalScroll = l("vertical", e, this._container, n, i, this._modifyOptions("vertical", t))), a("horizontal", this._container) && (this._stopHorizontalScroll = l("horizontal", e, this._container, n, i, this._modifyOptions("horizontal", t)))
                    }
                    this._lastScrolledElement = e
                }
                scrollToLastElement(e) {
                    this.scrollTo(this._lastScrolledElement, e)
                }
                stopScroll() {
                    null !== this._stopVerticalScroll && this._stopVerticalScroll(), null !== this._stopHorizontalScroll && this._stopHorizontalScroll()
                }
                getContainer() {
                    return this._container
                }
                setContainer(e) {
                    this._container = e, this._container ? .contains(this._lastScrolledElement) || (this._lastScrolledElement = null)
                }
                destroy() {
                    this.stopScroll(), this._container = null, this._lastScrolledElement = null
                }
                _handleScrollEnd(e) {
                    "vertical" === e ? this._stopVerticalScroll = null : this._stopHorizontalScroll = null
                }
                _modifyOptions(e, t) {
                    return Object.assign({}, t, {
                        onScrollEnd: () => {
                            this._handleScrollEnd(e), void 0 !== t.onScrollEnd && t.onScrollEnd()
                        }
                    })
                }
            }
        },
        315949: (e, t, n) => {
            "use strict";
            n.d(t, {
                scrollTo: () => o
            });
            var i = n(745269);

            function o(e) {
                const {
                    additionalScroll: t = 0,
                    duration: n = i.dur,
                    func: o = i.easingFunc.easeInOutCubic,
                    onScrollEnd: r,
                    target: s,
                    wrap: a,
                    direction: l = "vertical"
                } = e;
                let {
                    targetRect: u,
                    wrapRect: c
                } = e;
                u = u ? ? s.getBoundingClientRect(), c = c ? ? a.getBoundingClientRect();
                const d = ("vertical" === l ? u.top - c.top : u.left - c.left) + t,
                    f = "vertical" === l ? "scrollTop" : "scrollLeft",
                    b = a ? a[f] : 0;
                let h, p = 0;
                return p = window.requestAnimationFrame((function e(t) {
                        let i;
                        if (h ? i = t - h : (i = 0, h = t), i >= n) return a[f] = b + d, void(r && r());
                        const s = b + d * o(i / n);
                        a[f] = Math.floor(s), p = window.requestAnimationFrame(e)
                    })),
                    function() {
                        window.cancelAnimationFrame(p), r && r()
                    }
            }
        },
        217802: (e, t, n) => {
            "use strict";
            n.d(t, {
                PopupMenuDisclosureView: () => u
            });
            var i = n(50959),
                o = n(89317),
                r = n(45968),
                s = n(127500),
                a = n(586240);
            const l = parseInt(a["size-header-height"]);

            function u(e) {
                const {
                    button: t,
                    popupChildren: n,
                    buttonRef: a,
                    listboxId: u,
                    listboxClassName: c,
                    listboxTabIndex: d,
                    matchButtonAndListboxWidths: f,
                    isOpened: b,
                    scrollWrapReference: h,
                    listboxReference: p,
                    onClose: m,
                    onOpen: g,
                    onListboxFocus: v,
                    onListboxBlur: I,
                    onListboxKeyDown: C,
                    listboxAria: R,
                    repositionOnScroll: y = !0,
                    closeOnHeaderOverlap: k = !1,
                    popupPositionCorrection: S = {
                        x: 0,
                        y: 0
                    },
                    popupPosition: A,
                    dataQaId: H
                } = e, M = (0, s.useGetPopupMenuPosition)(a, f, S), w = k ? l : 0;
                return i.createElement(i.Fragment, null, t, i.createElement(r.PopupMenu, { ...R,
                    dataQaId: (0, o.dataQaIds)("ui-kit-disclosure-popup", H),
                    id: u,
                    className: c,
                    tabIndex: d,
                    isOpened: b,
                    position: A || M,
                    repositionOnScroll: y,
                    onClose: m,
                    onOpen: g,
                    doNotCloseOn: a.current,
                    reference: p,
                    scrollWrapReference: h,
                    onFocus: v,
                    onBlur: I,
                    onKeyDown: C,
                    closeOnScrollOutsideOffset: w
                }, n))
            }
        }
    }
]);