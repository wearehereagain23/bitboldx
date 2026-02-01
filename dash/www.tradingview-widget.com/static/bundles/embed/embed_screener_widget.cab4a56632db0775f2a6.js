(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [57565, 94231, 88741, 54620], {
        43681: e => {
            e.exports = {
                wrap: "wrap-Un5MtNUE",
                list: "list-Un5MtNUE",
                item: "item-Un5MtNUE",
                selected: "selected-Un5MtNUE",
                bluishItem: "bluishItem-Un5MtNUE",
                noPadding: "noPadding-Un5MtNUE"
            }
        },
        533659: e => {
            e.exports = {}
        },
        758804: e => {
            e.exports = {}
        },
        975351: e => {
            e.exports = {}
        },
        588978: e => {
            e.exports = {}
        },
        481316: e => {
            e.exports = {}
        },
        703002: e => {
            e.exports = {}
        },
        93807: e => {
            e.exports = {}
        },
        941924: e => {
            e.exports = {}
        },
        184121: e => {
            e.exports = {}
        },
        88895: e => {
            e.exports = {}
        },
        144669: e => {
            e.exports = {}
        },
        832517: e => {
            e.exports = {}
        },
        183928: e => {
            e.exports = {}
        },
        518108: e => {
            e.exports = {}
        },
        38280: e => {
            e.exports = {}
        },
        919239: e => {
            e.exports = {}
        },
        323066: e => {
            e.exports = {}
        },
        989767: e => {
            e.exports = {}
        },
        617525: e => {
            e.exports = {}
        },
        950107: e => {
            e.exports = {}
        },
        804840: e => {
            e.exports = {}
        },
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
        686962: e => {
            e.exports = {}
        },
        50198: e => {
            e.exports = {}
        },
        792404: e => {
            e.exports = {
                span: "span-KB961WD0"
            }
        },
        112513: e => {
            e.exports = {
                controls: "controls-MI_3SFEq",
                autosizeLabel: "autosizeLabel-MI_3SFEq",
                crossSign: "crossSign-MI_3SFEq",
                autosizeControl: "autosizeControl-MI_3SFEq",
                widthControl: "widthControl-MI_3SFEq",
                heightControl: "heightControl-MI_3SFEq"
            }
        },
        902532: e => {
            e.exports = {}
        },
        670431: e => {
            e.exports = {}
        },
        926724: e => {
            e.exports = {}
        },
        423777: e => {
            e.exports = {}
        },
        302539: e => {
            e.exports = {}
        },
        251284: e => {
            e.exports = {
                "tablet-normal-breakpoint": "(max-width: 768px)",
                "small-height-breakpoint": "(max-height: 360px)",
                "tablet-small-breakpoint": "(max-width: 440px)"
            }
        },
        209087: e => {
            e.exports = {
                container: "container-HTBJo9ba",
                top: "top-HTBJo9ba"
            }
        },
        737953: e => {
            e.exports = {
                list: "list-HGwPo2aR",
                item: "item-HGwPo2aR"
            }
        },
        118821: e => {
            e.exports = {
                elementWrap: "elementWrap-LeZwGiB6",
                itemsWrap: "itemsWrap-LeZwGiB6",
                item: "item-LeZwGiB6",
                active: "active-LeZwGiB6",
                itemContent: "itemContent-LeZwGiB6",
                dropdownItem: "dropdownItem-LeZwGiB6",
                dropdownIcon: "dropdownIcon-LeZwGiB6",
                dropdownListItem: "dropdownListItem-LeZwGiB6"
            }
        },
        604e3: (e, t, o) => {
            "use strict";
            o.d(t, {
                LIST_COLORS: () => h,
                ListColor: () => r,
                changeDescription: () => C,
                createCrossTabSyncMiddleware: () => A,
                getCommands: () => B,
                getListByColor: () => P,
                getSymbolColor: () => E,
                getSymbolsByColor: () => D,
                getTimestamp: () => $,
                isListColor: () => p,
                markMany: () => f,
                reducer: () => M,
                remove: () => S,
                rename: () => w,
                renameSeparator: () => k,
                reset: () => b,
                setup: () => y,
                share: () => T,
                shiftCommand: () => x,
                updatePersistedState: () => F
            });
            var r, i = o(74293),
                n = o(438253),
                l = o(650151),
                s = o(199669),
                a = o(50991),
                c = o(340958),
                d = o(173777),
                u = o(559986);
            ! function(e) {
                e.Red = "red", e.Blue = "blue", e.Green = "green", e.Orange = "orange", e.Purple = "purple", e.Cyan = "cyan", e.Pink = "pink"
            }(r || (r = {}));
            const h = [r.Red, r.Blue, r.Green, r.Orange, r.Purple, r.Cyan, r.Pink];

            function p(e) {
                return new Set(h).has(e)
            }
            const g = {
                lists: {
                    colors: [],
                    byColor: {},
                    bySymbol: {}
                },
                commands: [],
                timestamp: null
            };

            function _(e, t) {
                const {
                    lists: o
                } = e, r = o.byColor[t];
                r && 0 === r.symbols.length && (o.colors = o.colors.filter((e => e !== t)))
            }

            function m(e) {
                return (0, d.isSeparatorItem)(e)
            }
            const v = (0, i.createSlice)({
                    name: "marked-lists",
                    initialState: g,
                    reducers: {
                        setup: (e, t) => {
                            const {
                                lists: o,
                                timestamp: r
                            } = t.payload, i = {
                                lists: {
                                    colors: [],
                                    byColor: {},
                                    bySymbol: {}
                                },
                                commands: [],
                                timestamp: null
                            };
                            i.timestamp = r;
                            for (const e of function(e, t) {
                                    return [...e].sort(((e, o) => t.indexOf(e.color) - t.indexOf(o.color)))
                                }(o, h)) {
                                const t = e.symbols.filter((t => void 0 === i.lists.bySymbol[t] && (m(t) || (i.lists.bySymbol[t] = e.color), !0)));
                                i.lists.byColor[e.color] = {
                                    color: e.color,
                                    name: e.name,
                                    description: e.description,
                                    shared: e.shared,
                                    symbols: t,
                                    persistedState: e.persistedState
                                }, t.length > 0 && i.lists.colors.push(e.color)
                            }
                            return i
                        },
                        remove: (e, t) => {
                            const {
                                color: o,
                                symbols: r,
                                silent: i
                            } = t.payload, {
                                lists: s,
                                commands: a
                            } = e, d = s.byColor[o];
                            if (void 0 === d || 0 === d.symbols.length) return;
                            const u = new Set(r),
                                h = d.symbols.filter((e => !u.has(e)));
                            if (!(0, c.equalArrays)(h, d.symbols)) {
                                d.symbols = h;
                                for (const e of u) delete s.bySymbol[e];
                                i || a.push({
                                    type: "remove",
                                    color: o,
                                    symbols: [...u],
                                    prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                                }), _(e, o)
                            }
                        },
                        markMany: (e, t) => {
                            const {
                                color: o,
                                before: r,
                                silent: i
                            } = t.payload, {
                                lists: s,
                                commands: a
                            } = e, {
                                unique: d,
                                exclusions: h
                            } = function(e, t) {
                                const {
                                    color: o,
                                    symbols: r,
                                    separators: i
                                } = t.payload, {
                                    lists: n
                                } = e, s = {}, a = new Set, c = e => m(e) ? ((0, l.assert)(null !== o), o) : n.bySymbol[e];
                                for (let e = 0; e < r.length; ++e) {
                                    const t = r[e];
                                    if (a.has(t) || m(t) && !i) continue;
                                    a.add(t);
                                    const o = c(t);
                                    void 0 !== o && (s[o] = s[o] ? ? new Set).add(t)
                                }
                                return {
                                    exclusions: s,
                                    unique: a
                                }
                            }(e, t);
                            if (0 === d.size) return;
                            const p = function(e, t, o, r) {
                                const {
                                    color: i,
                                    before: n
                                } = t.payload, {
                                    lists: l
                                } = e;
                                let s;
                                if (null !== i && void 0 !== n && o.has(n)) {
                                    const e = l.byColor[i];
                                    if (void 0 !== e) {
                                        s = r;
                                        for (let t = e.symbols.indexOf(n); t >= 0; --t)
                                            if (!o.has(e.symbols[t])) {
                                                s = e.symbols[t];
                                                break
                                            }
                                    }
                                }
                                return s
                            }(e, t, d, u.LIST_START);
                            if (null !== o && void 0 !== h[o] && 1 === Object.keys(h).length) {
                                const t = s.byColor[o];
                                (0, l.assert)(void 0 !== t);
                                const g = t.symbols.filter((e => !d.has(e))),
                                    v = (0, u.getTargetIndex)(g, r, p);
                                if (void 0 === v ? g.push(...d) : g.splice(v, 0, ...d), (0, c.equalArrays)(g, t.symbols)) return; {
                                    const r = h[o];
                                    (0, l.assert)(void 0 !== r), t.symbols = g;
                                    for (const e of r) delete s.bySymbol[e];
                                    for (const e of d) m(e) || (s.bySymbol[e] = o);
                                    return _(e, o), void(i || a.push({
                                        type: "replace",
                                        color: o,
                                        symbols: [...t.symbols],
                                        prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                                    }))
                                }
                            }
                            for (const t in h) {
                                if (!h.hasOwnProperty(t)) continue;
                                const o = h[t];
                                (0, l.assert)(void 0 !== o);
                                const r = s.byColor[t];
                                (0, l.assert)(void 0 !== r), r.symbols = r.symbols.filter((e => !o.has(e) || (delete s.bySymbol[e], !1))), _(e, t)
                            }
                            if (null === o) return void(i || a.push({
                                type: "reset",
                                symbols: [...d],
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            }));
                            const g = s.byColor[o];
                            if (s.colors.includes(o)) {
                                (0, l.assert)(void 0 !== g);
                                const t = (0, u.getTargetIndex)(g.symbols, r, p);
                                void 0 === t ? (g.symbols.push(...d), i || (void 0 === h[o] ? a.push({
                                    type: "append",
                                    color: o,
                                    symbols: [...d],
                                    prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                                }) : a.push({
                                    type: "replace",
                                    color: o,
                                    symbols: [...g.symbols],
                                    prevLists: (0,
                                        l.ensureDefined)((0, n.original)(e)).lists
                                }))) : (g.symbols.splice(t, 0, ...d), i || a.push({
                                    type: "replace",
                                    color: o,
                                    symbols: [...g.symbols],
                                    prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                                }))
                            } else void 0 === g ? s.byColor[o] = {
                                color: o,
                                symbols: [...d],
                                name: null,
                                description: null,
                                shared: !1,
                                persistedState: null
                            } : g.symbols = [...d], s.colors.push(o), i || a.push({
                                type: "append",
                                color: o,
                                symbols: [...d],
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            });
                            for (const e of d) m(e) || (s.bySymbol[e] = o)
                        },
                        renameSeparator: (e, t) => {
                            const {
                                color: o,
                                separator: r,
                                name: i,
                                silent: s
                            } = t.payload;
                            if (r === i || !m(r) || !m(i)) return;
                            const a = e.lists.byColor[o];
                            (0, l.assert)(void 0 !== a);
                            const c = a.symbols.indexOf(r); - 1 !== c && -1 === a.symbols.indexOf(i) && (a.symbols.splice(c, 1, i), s || e.commands.push({
                                type: "rename-separator",
                                color: o,
                                separator: r,
                                name: i,
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            }))
                        },
                        rename: (e, t) => {
                            const {
                                name: o,
                                color: r,
                                silent: i
                            } = t.payload, s = e.lists.byColor[r];
                            (0, l.assert)(void 0 !== s), s.name !== o && (s.name = o, i || e.commands.push({
                                type: "rename",
                                color: r,
                                name: o,
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            }))
                        },
                        changeDescription: (e, t) => {
                            const {
                                color: o,
                                description: r,
                                silent: i
                            } = t.payload, s = e.lists.byColor[o];
                            (0, l.assert)(void 0 !== s), s.description !== r && (s.description = r, i || e.commands.push({
                                type: "change-description",
                                color: o,
                                description: r,
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            }))
                        },
                        reset: (e, t) => {
                            const {
                                silent: o
                            } = t.payload, {
                                lists: r
                            } = e;
                            for (const e of h) {
                                const t = r.byColor[e];
                                void 0 !== t && (t.symbols = [])
                            }
                            r.colors = [], r.bySymbol = {}, o || e.commands.push({
                                type: "reset-all",
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            })
                        },
                        share: (e, t) => {
                            const {
                                lists: o,
                                commands: r
                            } = e, {
                                shared: i,
                                color: s,
                                silent: a
                            } = t.payload, c = o.byColor[s];
                            void 0 !== c && c.shared !== i && (c.shared = i, a || r.push({
                                type: "share",
                                color: s,
                                shared: i,
                                prevLists: (0, l.ensureDefined)((0, n.original)(e)).lists
                            }))
                        },
                        updatePersistedState: (e, t) => {
                            const {
                                lists: o
                            } = e;
                            for (const e of h) {
                                const r = o.byColor[e],
                                    i = t.payload[e];
                                void 0 !== r && r.persistedState && i && (r.persistedState = { ...r.persistedState,
                                    ...i
                                })
                            }
                        },
                        shiftCommand: (e, t) => {
                            const {
                                count: o
                            } = t.payload;
                            e.commands.splice(0, o)
                        }
                    }
                }),
                {
                    markMany: f,
                    setup: y,
                    reset: b,
                    remove: S,
                    rename: w,
                    changeDescription: C,
                    renameSeparator: k,
                    shiftCommand: x,
                    share: T,
                    updatePersistedState: F
                } = v.actions,
                {
                    reducer: M
                } = v;

            function A(e, t, o = v) {
                return (0, s.createCrossTabSyncMiddleware)({
                    id: e,
                    channel: t,
                    event: "marked-list-cross-tab-sync",
                    filter: e => function(e, t) {
                        return t.actions.markMany.match(e) || t.actions.rename.match(e) || t.actions.changeDescription.match(e) || t.actions.remove.match(e) || t.actions.setup.match(e) || t.actions.renameSeparator.match(e) || t.actions.reset.match(e) || t.actions.share.match(e) || t.actions.updatePersistedState.match(e)
                    }(e, o)
                })
            }

            function E(e, t) {
                return e.lists.bySymbol[a.qualified.cast(t)] ? ? null
            }

            function P(e, t) {
                return e.lists.byColor[t] ? ? null
            }

            function D(e, t) {
                return P(e, t) ? .symbols ? ? null
            }

            function B(e) {
                return e.commands
            }

            function $(e) {
                return e.timestamp
            }
        },
        559986: (e, t, o) => {
            "use strict";
            o.d(t, {
                LIST_START: () => r,
                getTargetIndex: () => i
            });
            const r = Symbol();

            function i(e, t, o) {
                const i = void 0 === o ? void 0 !== t ? e.indexOf(t) : void 0 : o === r ? 0 : e.indexOf(o) + 1;
                return -1 !== i ? i : void 0
            }
        },
        199669: (e, t, o) => {
            "use strict";

            function r(e) {
                const {
                    id: t,
                    event: o,
                    channel: r,
                    filter: i
                } = e;
                return e => (r.on(o, (o => {
                    const {
                        action: r,
                        emitter: n
                    } = JSON.parse(o);
                    n !== t && i(r) && e.dispatch({ ...r,
                        payload: { ...r.payload,
                            silent: !0
                        }
                    })
                })), e => n => {
                    const l = e(n);
                    return i(n) && (n.payload.silent || r.emit(o, JSON.stringify({
                        action: n,
                        emitter: t
                    }))), l
                })
            }
            o.d(t, {
                createCrossTabSyncMiddleware: () => r
            })
        },
        50991: (e, t, o) => {
            "use strict";
            o.d(t, {
                qualified: () => r
            });
            const r = {
                cast: e => e,
                castMany: e => e.map(r.cast)
            }
        },
        340958: (e, t, o) => {
            "use strict";

            function r(e, t) {
                if (e.length !== t.length) return !1;
                for (let o = 0; o < e.length; ++o)
                    if (e[o] !== t[o]) return !1;
                return !0
            }
            o.d(t, {
                equalArrays: () => r
            })
        },
        883522: (e, t, o) => {
            "use strict";
            o.d(t, {
                AppContext: () => r
            });
            const r = (0, o(50959).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en"
            })
        },
        842060: (e, t, o) => {
            "use strict";
            o.d(t, {
                getStyleClasses: () => a,
                isCircleLogoWithUrlProps: () => c
            });
            var r = o(497754),
                i = o.n(r),
                n = o(548729),
                l = o(757554),
                s = o.n(l);

            function a(e, t = 2, o) {
                return i()(s().logo, s()[e], o, 0 === t || 1 === t ? i()(n.skeletonTheme.wrapper, s().skeleton) : s().letter, 1 === t && n.skeletonTheme.animated)
            }

            function c(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        741083: (e, t, o) => {
            "use strict";
            o.d(t, {
                presetDefault: () => r,
                presetPlatform: () => i
            });
            const r = {
                    enableActiveStateStyles: !0
                },
                i = {
                    enableActiveStateStyles: !1
                }
        },
        267521: (e, t, o) => {
            "use strict";
            o.d(t, {
                useFunctionalRefObject: () => n
            });
            var r = o(50959),
                i = o(774218);

            function n(e) {
                const t = (0, r.useMemo)((() => function(e) {
                        const t = o => {
                            e(o), t.current = o
                        };
                        return t.current = null, t
                    }((e => {
                        s.current(e)
                    }))), []),
                    o = (0, r.useRef)(null),
                    n = t => {
                        if (null === t) return l(o.current, t), void(o.current = null);
                        o.current !== e && (o.current = e, l(o.current, t))
                    },
                    s = (0, r.useRef)(n);
                return s.current = n, (0, i.useIsomorphicLayoutEffect)((() => {
                    if (null !== t.current) return s.current(t.current), () => s.current(null)
                }), [e]), t
            }

            function l(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        774218: (e, t, o) => {
            "use strict";
            o.d(t, {
                useIsomorphicLayoutEffect: () => i
            });
            var r = o(50959);

            function i(e, t) {
                ("undefined" == typeof window ? r.useEffect : r.useLayoutEffect)(e, t)
            }
        },
        940194: (e, t, o) => {
            "use strict";

            function r(e, t, o, r, i) {
                function n(i) {
                    if (e > i.timeStamp) return;
                    const n = i.target;
                    void 0 !== o && null !== t && null !== n && n.ownerDocument === r && (t.contains(n) || o(i))
                }
                return i.click && r.addEventListener("click", n, !1), i.mouseDown && r.addEventListener("mousedown", n, !1), i.touchEnd && r.addEventListener("touchend", n, !1), i.touchStart && r.addEventListener("touchstart", n, !1), () => {
                    r.removeEventListener("click", n, !1), r.removeEventListener("mousedown", n, !1), r.removeEventListener("touchend", n, !1), r.removeEventListener("touchstart", n, !1)
                }
            }
            o.d(t, {
                addOutsideEventListener: () => r
            })
        },
        853970: (e, t, o) => {
            "use strict";
            o.d(t, {
                useOutsideEvent: () => r.useOutsideEvent
            });
            var r = o(31241)
        },
        31241: (e, t, o) => {
            "use strict";
            o.d(t, {
                useOutsideEvent: () => l
            });
            var r = o(50959),
                i = o(774218),
                n = o(940194);

            function l(e) {
                const {
                    click: t,
                    mouseDown: o,
                    touchEnd: l,
                    touchStart: s,
                    handler: a,
                    reference: c
                } = e, d = (0, r.useRef)(null), u = (0,
                    r.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, i.useIsomorphicLayoutEffect)((() => {
                    const e = {
                            click: t,
                            mouseDown: o,
                            touchEnd: l,
                            touchStart: s
                        },
                        r = c ? c.current : d.current;
                    return (0, n.addOutsideEventListener)(u.current, r, a, document, e)
                }), [t, o, l, s, a]), c || d
            }
        },
        910958: (e, t, o) => {
            "use strict";
            o.d(t, {
                Portal: () => r.Portal,
                PortalContext: () => r.PortalContext
            });
            var r = o(74446)
        },
        74446: (e, t, o) => {
            "use strict";
            o.d(t, {
                Portal: () => c,
                PortalContext: () => d
            });
            var r = o(50959),
                i = o(632227),
                n = o(925931),
                l = o(351290),
                s = o(593110),
                a = o(474647);
            class c extends r.PureComponent {
                constructor() {
                    super(...arguments), this._uuid = (0, n.nanoid)()
                }
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "", e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(s.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(s.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), i.createPortal(r.createElement(d.Provider, {
                        value: this
                    }, this.props.children), e)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, l.getRootOverlapManager)() : this.context
                }
            }
            c.contextType = a.SlotContext;
            const d = r.createContext(null)
        },
        474647: (e, t, o) => {
            "use strict";
            o.d(t, {
                Slot: () => r.Slot,
                SlotContext: () => r.SlotContext
            });
            var r = o(581585)
        },
        581585: (e, t, o) => {
            "use strict";
            o.d(t, {
                Slot: () => i,
                SlotContext: () => n
            });
            var r = o(50959);
            class i extends r.Component {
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
            const n = r.createContext(null)
        },
        973920: (e, t, o) => {
            "use strict";
            o.d(t, {
                SwitchGroupContext: () => n
            });
            var r = o(50959),
                i = o(755883);
            const n = (0, r.createContext)({
                getName: () => "",
                getValues: () => [],
                getOnChange: () => i.default,
                subscribe: i.default,
                unsubscribe: i.default
            })
        },
        367254: (e, t, o) => {
            "use strict";
            o.d(t, {
                SwitchGroup: () => n
            });
            var r = o(50959),
                i = o(973920);
            class n extends r.PureComponent {
                constructor(e) {
                    super(e), this._subscriptions = new Set, this._getName = () => this.props.name, this._getValues = () => this.props.values, this._getOnChange = () => this.props.onChange, this._subscribe = e => {
                        this._subscriptions.add(e)
                    }, this._unsubscribe = e => {
                        this._subscriptions.delete(e)
                    }, this.state = {
                        switchGroupContext: {
                            getName: this._getName,
                            getValues: this._getValues,
                            getOnChange: this._getOnChange,
                            subscribe: this._subscribe,
                            unsubscribe: this._unsubscribe
                        }
                    }
                }
                render() {
                    return r.createElement(i.SwitchGroupContext.Provider, {
                        value: this.state.switchGroupContext
                    }, this.props.children)
                }
                componentDidUpdate(e) {
                    this._notify(this._getUpdates(this.props.values, e.values))
                }
                _notify(e) {
                    this._subscriptions.forEach((t => t(e)))
                }
                _getUpdates(e, t) {
                    return [...t, ...e].filter((o => t.includes(o) ? !e.includes(o) : e.includes(o)))
                }
            }
        },
        45554: (e, t, o) => {
            "use strict";
            o.d(t, {
                Switch: () => h,
                SwitchView: () => a
            });
            var r = o(50959),
                i = o(497754),
                n = o.n(i),
                l = o(169986),
                s = o(847282);

            function a(e) {
                const {
                    size: t = "small",
                    checked: o,
                    disabled: i
                } = e;
                return r.createElement("span", {
                    className: n()(s.switchView, s[t], i && s.disabled, o && s.checked)
                }, r.createElement("span", {
                    className: s.track
                }), r.createElement("span", {
                    className: s.thumb
                }))
            }
            var c = o(591800),
                d = o(670330),
                u = o.n(d);

            function h(e) {
                const t = (0, r.useContext)(l.CustomBehaviourContext),
                    {
                        size: o,
                        intent: i = "default",
                        checked: s,
                        className: d,
                        enableActiveStateStyles: h = t.enableActiveStateStyles,
                        disabled: p,
                        onChange: g,
                        title: _,
                        id: m,
                        name: v,
                        value: f,
                        tabIndex: y,
                        role: b = "switch",
                        ariaDisabled: S,
                        reference: w,
                        ariaLabelledBy: C,
                        ariaLabel: k,
                        ...x
                    } = e;
                return r.createElement("span", {
                    className: n()(d, u().switcher)
                }, r.createElement("input", { ...x,
                    type: "checkbox",
                    className: n()(u().input, h && u().activeStylesEnabled, s && u().checked, p && u().disabled),
                    role: b,
                    "aria-checked": s,
                    checked: s,
                    onKeyDown: e => {
                        13 === (0, c.hashFromEvent)(e) && e.currentTarget ? .click()
                    },
                    onChange: g,
                    disabled: p,
                    "aria-disabled": S,
                    tabIndex: y,
                    title: _,
                    id: m,
                    name: v,
                    value: f,
                    ref: w,
                    "aria-label": k,
                    "aria-labelledby": C
                }), r.createElement("span", {
                    className: n()(u().thumbWrapper, u()[i])
                }, r.createElement(a, {
                    checked: s,
                    size: o,
                    disabled: p
                })))
            }
        },
        593110: (e, t, o) => {
            "use strict";
            o.d(t, {
                FOCUS_TRAP_DATA_ATTRIBUTE: () => r
            });
            const r = "data-focus-trap"
        },
        355734: (e, t, o) => {
            "use strict";
            o.d(t, {
                createScopedVisibleElementFilter: () => d,
                getActiveElementSelectors: () => c,
                isHTMLOrSVGElement: () => u,
                isInertRoot: () => s,
                isVisibilityVisible: () => n
            });
            const r = ["button", "fieldset", "optgroup", "option", "select", "textarea", "input"],
                i = ["button", "input", "select", "textarea", "a[href]", "audio[controls]", "video[controls]", '[tabindex="0"]', '[contenteditable="true"]'].map((e => r.includes(e) ? `${e}:not(:disabled)` : e)).map((e => `${e}:not([tabindex="-1"])`)).join(",");

            function n(e) {
                return "visible" === getComputedStyle(e).visibility
            }

            function l(e, t) {
                if (e.matches("[inert],[inert] *")) return !0;
                let o = e;
                for (; o !== t && null !== o;) {
                    if (a(o)) return !0;
                    o = o.parentElement
                }
                return !1
            }

            function s(e) {
                return e.matches("[inert]") || a(e)
            }

            function a(e) {
                return "none" === getComputedStyle(e).display
            }

            function c() {
                return i
            }

            function d(e) {
                return t => n(t) && !l(t, e)
            }

            function u(e) {
                return e instanceof HTMLElement || e instanceof SVGElement
            }
        },
        58407: (e, t, o) => {
            "use strict";
            o.d(t, {
                OutsideEvent: () => i
            });
            var r = o(853970);

            function i(e) {
                const {
                    children: t,
                    ...o
                } = e;
                return t((0, r.useOutsideEvent)(o))
            }
        },
        351290: (e, t, o) => {
            "use strict";
            o.d(t, {
                OverlapManager: () => l,
                getRootOverlapManager: () => a
            });
            var r = o(650151),
                i = o(593110);
            class n {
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
            class l {
                constructor(e = document) {
                    this._storage = new n, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
                }
                setContainer(e) {
                    const t = this._container,
                        o = null === e ? this._document.createDocumentFragment() : e;
                    ! function(e, t) {
                        Array.from(e.childNodes).forEach((e => {
                            e.nodeType === Node.ELEMENT_NODE && t.appendChild(e)
                        }))
                    }(t, o),
                    this._container = o
                }
                registerWindow(e) {
                    this._storage.has(e) || this._storage.add(e)
                }
                ensureWindow(e, t = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const o = this._windows.get(e);
                    if (void 0 !== o) return o;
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
                        this._windows.forEach(((e, o) => {
                            e.hasAttribute(i.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(i.FOCUS_TRAP_DATA_ATTRIBUTE, e === t ? "true" : "false")
                        })), t.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(e) {
                    this.unregisterWindow(e)
                }
            }
            const s = new WeakMap;

            function a(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, r.ensureDefined)(s.get(t)); {
                    const t = new l(e),
                        o = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return s.set(o, t), t.setContainer(o), e.body.appendChild(o), t
                }
            }
        },
        793242: (e, t, o) => {
            "use strict";
            o.d(t, {
                MarketDialogContext: () => n,
                MarketDialogMode: () => r
            });
            var r, i = o(50959);
            ! function(e) {
                e.Single = "single", e.Multi = "multi"
            }(r || (r = {}));
            const n = (0, i.createContext)(null)
        },
        35387: (e, t, o) => {
            "use strict";
            o.d(t, {
                entireWorldMarketsPreset: () => l,
                getMarketGroupNameMap: () => n,
                isMarketsPreset: () => s
            });
            var r = o(444372),
                i = o(143517);
            const n = () => ({
                    [i.MarketGroup.Custom]: "",
                    [i.MarketGroup.EntireWorld]: "",
                    [i.MarketGroup.NorthAmerica]: r.t(null, void 0, o(325381)),
                    [i.MarketGroup.Europe]: r.t(null, void 0, o(546890)),
                    [i.MarketGroup.MiddleEastAfrica]: r.t(null, void 0, o(850434)),
                    [i.MarketGroup.MexicoSouthAmerica]: r.t(null, void 0, o(770306)),
                    [i.MarketGroup.AsiaPacific]: r.t(null, void 0, o(4825)),
                    [i.MarketGroup.Worldwide]: r.t(null, void 0, o(321684)),
                    [i.MarketGroup.G20]: r.t(null, void 0, o(815636))
                }),
                l = e => ({
                    value: "entire_world",
                    name: r.t(null, void 0, o(537396)),
                    desc: "",
                    group: i.MarketGroup.Custom,
                    countries: e ? ? []
                });

            function s(e) {
                return e.group === i.MarketGroup.Custom && e.hasOwnProperty("countries")
            }
        },
        143517: (e, t, o) => {
            "use strict";
            var r;
            o.d(t, {
                    MarketGroup: () => r
                }),
                function(e) {
                    e.Custom = "Custom", e.EntireWorld = "Entire World", e.NorthAmerica = "North America", e.Europe = "Europe", e.MiddleEastAfrica = "Middle East / Africa",
                        e.MexicoSouthAmerica = "Mexico and South America", e.AsiaPacific = "Asia / Pacific", e.Worldwide = "Worldwide", e.G20 = "G20"
                }(r || (r = {}))
        },
        67905: (e, t, o) => {
            "use strict";

            function r(e) {
                const t = new Map;
                return e.forEach((e => {
                    t.has(e.group) ? t.get(e.group).push(e) : t.set(e.group, [e])
                })), t
            }

            function i(e, t) {
                return t.map((t => e.find((e => e.value === t)))).filter((e => Boolean(e)))
            }

            function n(e, t = 2) {
                if (0 === e.length) return [];
                if (1 === t) return [e];
                const o = Math.floor(e.length / 2) + e.length % 2;
                return [e.slice(0, o), e.slice(o)].filter((e => e.length > 0))
            }
            o.d(t, {
                createGroupColumns: () => n,
                getMarketsByNames: () => i,
                splitMarketsByGroup: () => r
            })
        },
        556306: (e, t, o) => {
            "use strict";
            o.d(t, {
                getLocaleToMarketMap: () => n
            });
            var r = o(696250);
            let i = null;

            function n() {
                return i || (i = Object.entries((0, r.getScreenerCountriesMap)()).reduce(((e, [t, o]) => {
                    if (!o.screenerName) return e;
                    return e[o.tvLocale || t] = o.screenerName, e
                }), {}), i)
            }
        },
        85436: (e, t, o) => {
            "use strict";
            o.d(t, {
                getMarketByLocale: () => n
            });
            var r = o(556306);
            const i = o(893125).StockMarket.America;

            function n(e) {
                const t = e || window.locale;
                return t && (0, r.getLocaleToMarketMap)()[t] || i
            }
        },
        696250: (e, t, o) => {
            "use strict";
            o.d(t, {
                getScreenerCountriesMap: () => l
            });
            var r = o(196048),
                i = o(320880);
            let n = null;

            function l() {
                if (n) return n;
                n = {};
                for (const e of i)
                    if (r.countries.hasOwnProperty(e)) {
                        const t = r.countries[e],
                            o = t.screenerName,
                            i = t.exchangesStocks || [];
                        n[e] = { ...t,
                            screenerName: o,
                            exchangesStocks: i,
                            group: t.group
                        }
                    }
                return n
            }
        },
        893125: (e, t, o) => {
            "use strict";
            var r, i, n;
            o.d(t, {
                    GlobalMarket: () => n,
                    NonStockMarket: () => i,
                    StockMarket: () => r,
                    getBondMarket: () => c,
                    getCoinMarket: () => s,
                    getCryptoMarket: () => a,
                    getStockMarkets: () => l
                }),
                function(e) {
                    e.America = "america", e.Argentina = "argentina", e.Australia = "australia", e.Austria = "austria", e.Bahrain = "bahrain", e.Bangladesh = "bangladesh", e.Belgium = "belgium", e.Brazil = "brazil", e.Canada = "canada", e.Chile = "chile", e.China = "china", e.Colombia = "colombia", e.Cyprus = "cyprus", e.Czech = "czech", e.Denmark = "denmark", e.Egypt = "egypt", e.Estonia = "estonia", e.Finland = "finland", e.France = "france", e.Germany = "germany", e.Greece = "greece", e.HongKong = "hongkong", e.Hungary = "hungary", e.Iceland = "iceland", e.India = "india", e.Indonesia = "indonesia", e.Ireland = "ireland", e.Israel = "israel", e.Italy = "italy", e.Japan = "japan", e.Kenya = "kenya", e.Kuwait = "kuwait", e.Latvia = "latvia", e.Lithuania = "lithuania", e.Luxembourg = "luxembourg", e.Malaysia = "malaysia", e.Mexico = "mexico", e.Morocco = "morocco", e.Netherlands = "netherlands", e.NewZealand = "newzealand", e.Nigeria = "nigeria", e.Norway = "norway", e.Pakistan = "pakistan", e.Peru = "peru", e.Philippines = "philippines", e.Poland = "poland", e.Portugal = "portugal", e.Qatar = "qatar", e.Romania = "romania", e.Russia = "russia", e.SaudiArabia = "ksa", e.Serbia = "serbia", e.Singapore = "singapore", e.Slovakia = "slovakia", e.SouthAfrica = "rsa", e.SouthKorea = "korea", e.Spain = "spain", e.SriLanka = "srilanka", e.Sweden = "sweden", e.Switzerland = "switzerland", e.Taiwan = "taiwan", e.Thailand = "thailand", e.Tunisia = "tunisia", e.Turkey = "turkey", e.UAE = "uae", e.UK = "uk", e.Venezuela = "venezuela", e.Vietnam = "vietnam"
                }(r || (r = {})),
                function(e) {
                    e.Forex = "forex", e.Crypto = "crypto", e.Coin = "coin", e.CFD = "cfd", e.Bonds = "bonds", e.Bond = "bond",
                        e.Futures = "futures", e.Options = "options"
                }(i || (i = {})),
                function(e) {
                    e.Global = "global"
                }(n || (n = {}));
            r.Belgium, r.Cyprus, r.Denmark, r.Estonia, r.Finland, r.France, r.Germany, r.Greece, r.Hungary, r.Iceland, r.Italy, r.Latvia, r.Lithuania, r.Luxembourg, r.Netherlands, r.Norway, r.Poland, r.Portugal, r.Romania, r.Russia, r.Serbia, r.Slovakia, r.Spain, r.Sweden, r.Switzerland, r.Turkey, r.UK, r.Belgium, r.Cyprus, r.Denmark, r.Estonia, r.Finland, r.France, r.Germany, r.Greece, r.Hungary, r.Italy, r.Latvia, r.Lithuania, r.Luxembourg, r.Netherlands, r.Poland, r.Portugal, r.Romania, r.Slovakia, r.Spain, r.Sweden;

            function l() {
                return Object.values(r)
            }

            function s() {
                return [i.Coin]
            }

            function a() {
                return [i.Crypto]
            }

            function c() {
                return [i.Bond]
            }
        },
        162469: (e, t, o) => {
            "use strict";
            o.d(t, {
                getMarketDialogMode: () => a,
                saveMarketSelectModeSetting: () => s
            });
            var r = o(62802),
                i = o(793242),
                n = o(157234);
            const l = "screener-market-select-mode";

            function s(e) {
                r.default.setValue(l, e)
            }

            function a() {
                return (0, n.isGlobalScreenerAvailable)() ? r.default.getValue(l, i.MarketDialogMode.Single) : i.MarketDialogMode.Single
            }
        },
        157234: (e, t, o) => {
            "use strict";

            function r() {
                return window.is_authenticated
            }
            o.d(t, {
                isGlobalScreenerAvailable: () => r
            })
        },
        713438: (e, t, o) => {
            "use strict";
            o.d(t, {
                flagUrl: () => a,
                getMockedFlag: () => c
            });
            var r = o(61499),
                i = o(849204),
                n = o(701131),
                l = o(899411);
            const s = {
                erl: "EU",
                uk: "GB",
                bitcoin: "BTC"
            };

            function a(e, t, o = i.LogoSize.Medium) {
                return e ? (e.toLowerCase() in s && (e = s[e]), (0, i.getLogoUrlResolver)().getCountryFlagUrl(e.toUpperCase(), o)) : c(t)
            }

            function c(e) {
                return e === r.StdTheme.Dark ? n : l
            }
        },
        531327: (e, t, o) => {
            "use strict";

            function r(e) {
                return i() ? 0 : n() ? 45 : Math.min(Math.max(e, 45), 450)
            }
            o.d(t, {
                getWidgetBarPadding: () => r
            });
            const i = () => !window.matchMedia("(min-width: 768px)").matches,
                n = () => !window.matchMedia("(min-width: 1280px)").matches
        },
        196048: (e, t, o) => {
            "use strict";
            o.d(t, {
                countries: () => n,
                getCountry: () => l
            });
            var r = o(159681),
                i = o(158841);
            const n = i,
                l = e => (0, r.isCountryCodeLower)(e) && i[e] || null
        },
        159681: (e, t, o) => {
            "use strict";
            o.d(t, {
                isCountryCodeLower: () => i
            });
            const r = /^[a-z]{2}$/;

            function i(e) {
                return r.test(e)
            }
        },
        404573: (e, t, o) => {
            "use strict";
            o.d(t, {
                Draggable: () => n
            });
            var r = o(650151),
                i = o(318557);
            o(302539);
            class n {
                constructor(e) {
                    this._helper = null, this._handleDragStart = e => {
                        if (null !== this._helper) return;
                        const t = this._source;
                        t.classList.add("ui-draggable-dragging");
                        const [o, r] = [(0, i.outerWidth)(t), (0, i.outerHeight)(t)];
                        this._helper = {
                            startTop: parseFloat(t.style.top) || 0,
                            startLeft: parseFloat(t.style.left) || 0,
                            nextTop: null,
                            nextLeft: null,
                            raf: null,
                            size: [o, r],
                            containment: this._containment instanceof HTMLElement ? [parseInt(getComputedStyle(this._containment).borderLeftWidth) + parseInt(getComputedStyle(this._containment).paddingLeft), parseInt(getComputedStyle(this._containment).borderTopWidth) + parseInt(getComputedStyle(this._containment).paddingTop), this._containment.offsetWidth - parseInt(getComputedStyle(this._containment).borderRightWidth) - parseInt(getComputedStyle(this._containment).paddingRight) - parseInt(getComputedStyle(t).marginLeft) - parseInt(getComputedStyle(t).marginRight) - o, this._containment.offsetHeight - parseInt(getComputedStyle(this._containment).borderBottomWidth) - parseInt(getComputedStyle(this._containment).paddingBottom) - parseInt(getComputedStyle(t).marginTop) - parseInt(getComputedStyle(t).marginBottom) - r] : "window" === this._containment ? [window.scrollX, window.scrollY, window.scrollX + document.documentElement.offsetWidth - o, window.scrollY + document.documentElement.offsetHeight - r] : null
                        }, this._start ? .()
                    }, this._handleDragMove = e => {
                        if (null === this._helper) return;
                        const {
                            current: t,
                            initial: o
                        } = e.detail, r = this._source, i = this._helper.nextTop, n = this._helper.nextLeft, l = "y" === this._axis || !1 === this._axis || 0 !== t.movementY;
                        if (l) {
                            const e = this._helper.startTop;
                            isFinite(e) && (this._helper.nextTop = t.clientY - o.clientY + e)
                        }
                        const s = "x" === this._axis || !1 === this._axis || 0 !== t.movementY;
                        if (s) {
                            const e = this._helper.startLeft;
                            isFinite(e) && (this._helper.nextLeft = t.clientX - o.clientX + e)
                        }
                        if (null !== this._helper.containment) {
                            const [e, t, o, r] = this._helper.containment;
                            l && this._helper.nextTop && (this._helper.nextTop = Math.min(this._helper.nextTop, r), this._helper.nextTop = Math.max(this._helper.nextTop, t)), s && this._helper.nextLeft && (this._helper.nextLeft = Math.min(this._helper.nextLeft, o), this._helper.nextLeft = Math.max(this._helper.nextLeft, e))
                        }
                        null !== this._helper.raf || i === this._helper.nextTop && n === this._helper.nextLeft || (this._helper.raf = requestAnimationFrame((() => {
                            null !== this._helper && (null !== this._helper.nextTop && (r.style.top = this._helper.nextTop + "px", this._helper.nextTop = null), null !== this._helper.nextLeft && (r.style.left = this._helper.nextLeft + "px", this._helper.nextLeft = null), this._helper.raf = null)
                        }))), this._drag ? .()
                    }, this._handleDragStop = e => {
                        if (null === this._helper) return;
                        this._source.classList.remove("ui-draggable-dragging"), this._helper = null, this._stop ? .()
                    };
                    const t = this._source = e.source;
                    t.classList.add("ui-draggable");
                    const o = this._handle = (e.handle ? t.querySelector(e.handle) : null) ? ? t;
                    o.classList.add("ui-draggable-handle"), this._start = e.start, this._stop = e.stop, this._drag = e.drag, this._backend = new l({
                        handle: o,
                        onDragStart: this._handleDragStart,
                        onDragMove: this._handleDragMove,
                        onDragStop: this._handleDragStop
                    }), this._axis = e.axis ? ? !1, this._containment = e.containment
                }
                destroy() {
                    const e = this._source;
                    e.classList.remove("ui-draggable"), e.classList.remove("ui-draggable-dragging");
                    this._handle.classList.remove("ui-draggable-handle"), this._backend.destroy(), null !== this._helper && (this._helper.raf && cancelAnimationFrame(this._helper.raf), this._helper = null)
                }
            }
            class l {
                constructor(e) {
                    this._pointerStarted = !1, this._initial = null,
                        this._handlePointerDown = e => {
                            if (null !== this._initial || 0 !== e.button) return;
                            if (!(e.target instanceof Element && this._handle.contains(e.target))) return;
                            if (this._initial = e, !this._distance && (this._pointerStart(), !this._pointerStarted)) return;
                            e.preventDefault();
                            const t = this._getEventTarget();
                            t.addEventListener("pointermove", this._handlePointerMove), t.addEventListener("pointerup", this._handlePointerUp), t.addEventListener("pointercancel", this._handlePointerUp), t.addEventListener("lostpointercapture", this._handleLostPointerCapture)
                        }, this._handleLostPointerCapture = e => {
                            this._getEventTarget() === e.target && this._handlePointerUp(e)
                        }, this._handlePointerMove = e => {
                            if (null !== this._initial && this._initial.pointerId === e.pointerId)
                                if (this._pointerStarted) this._pointerDrag(e);
                                else if (this._pointerDistanceMet(e)) {
                                if (this._pointerStart(), this._pointerStarted) return void this._pointerDrag(e);
                                this._handlePointerUp(e)
                            }
                        }, this._handlePointerUp = e => {
                            if (null === this._initial || this._initial.pointerId !== e.pointerId) return;
                            e.preventDefault();
                            const t = this._getEventTarget();
                            t.removeEventListener("pointermove", this._handlePointerMove), t.removeEventListener("pointerup", this._handlePointerUp), t.removeEventListener("pointercancel", this._handlePointerUp), t.removeEventListener("lostpointercapture", this._handlePointerUp), this._pointerStarted && (this._pointerStarted = !1, t.releasePointerCapture(this._initial.pointerId), this._dispatchEvent(this._createEvent("pointer-drag-stop", e))), this._initial = null
                        };
                    const t = this._handle = e.handle;
                    this._onDragStart = e.onDragStart, this._onDragMove = e.onDragMove, this._onDragStop = e.onDragStop, this._distance = e.distance ? ? 0, this._rootElement = e.rootElement, t.style.touchAction = "none", t.addEventListener("pointerdown", this._handlePointerDown)
                }
                destroy() {
                    const e = this._handle;
                    e.style.touchAction = "", e.removeEventListener("pointerdown", this._handlePointerDown), e.removeEventListener("pointermove", this._handlePointerMove), e.removeEventListener("pointerup", this._handlePointerUp), e.removeEventListener("pointercancel", this._handlePointerUp), e.removeEventListener("lostpointercapture", this._handlePointerUp), null !== this._initial && (e.releasePointerCapture(this._initial.pointerId), this._initial = null), this._pointerStarted = !1
                }
                _pointerStart() {
                    if (!this._initial) return;
                    const e = this._getEventTarget();
                    this._dispatchEvent(this._createEvent("pointer-drag-start", this._initial)) ? (this._pointerStarted = !0, e.setPointerCapture(this._initial.pointerId)) : this._initial = null
                }
                _pointerDrag(e) {
                    e.preventDefault(), this._dispatchEvent(this._createEvent("pointer-drag-move", e))
                }
                _pointerDistanceMet(e) {
                    return !this._initial || !this._distance || Math.max(Math.abs(this._initial.clientX - e.clientX), Math.abs(this._initial.clientY - e.clientY)) >= this._distance
                }
                _getEventTarget() {
                    return this._rootElement ? ? this._handle
                }
                _dispatchEvent(e) {
                    switch (e.type) {
                        case "pointer-drag-start":
                            this._onDragStart(e);
                            break;
                        case "pointer-drag-move":
                            this._onDragMove(e);
                            break;
                        case "pointer-drag-stop":
                            this._onDragStop(e)
                    }
                    return !e.defaultPrevented
                }
                _createEvent(e, t) {
                    return (0, r.assert)(null !== this._initial), new CustomEvent(e, {
                        bubbles: !0,
                        cancelable: !0,
                        detail: {
                            backend: this,
                            initial: this._initial,
                            current: t
                        }
                    })
                }
            }
        },
        66974: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                environment: () => n,
                getEnvironmentByHost: () => i,
                isDebug: () => a,
                isLocal: () => l,
                isProd: () => s
            });
            const r = new Set(["battle", "staging", "test", "local"]);

            function i(e) {
                return -1 !== ["i18n.tradingview.com", "partial.tradingview.com", "www.tradingview.com", "wwwcn.tradingview.com"].indexOf(e) || -1 !== ["d33t3vvu2t2yu5.cloudfront.net", "dwq4do82y8xi7.cloudfront.net", "s.tradingview.com", "s3.tradingview.com"].indexOf(e) || e.match(/^[a-z]{2}\.tradingview\.com/) || e.match(/prod-[^.]+.tradingview.com/) ? "battle" : e.includes("tradingview.com") || e.includes("staging") ? "staging" : "local"
            }

            function n() {
                const e = self.environment;
                return function(e) {
                    r.has(e) || console.warn("Invalid environment " + e)
                }(e), e
            }

            function l() {
                return "local" === n()
            }

            function s() {
                return "battle" === n()
            }

            function a() {
                return !s()
            }
        },
        746849: (e, t, o) => {
            "use strict";
            o.d(t, {
                checkIfExchangeAvailable: () => n,
                isUserNeedSignAgreement: () => i
            });
            o(142492);
            var r = o(406103);

            function i(e) {
                if (!(0, r.isIDCExchange)(e)) return !1;
                e = l(e);
                const t = window.pro,
                    o = t.getProduct(e);
                return void 0 !== o.idc_service_codes_delay && ((!Array.isArray(o.included_exchanges) || !o.included_exchanges.some((e => t.hasPackage(l(e))))) && ! function(e) {
                    const t = window.pro;
                    return t.hasPackage(e) || t.hasPackage(e + "_dly")
                }(e))
            }

            function n(e) {
                const t = window.pro;
                return new Promise((o => {
                    window.is_authenticated ? !t.getIDCExchanges(!0).length || t.isInvalidShopConf() ? t.updateShopConf().then((() => {
                        o(!i(e))
                    })).catch((() => {
                        o(!0)
                    })) : o(!i(e)) : o(!0)
                }))
            }

            function l(e) {
                return e.startsWith("exchange-") ? e : "exchange-{0}".format(e.toLowerCase())
            }
        },
        456335: (e, t, o) => {
            "use strict";
            o.d(t, {
                featureCheck: () => n
            });
            var r = o(778016);

            function i(e, t, o) {
                return t.value || (0, r.enabled)(e, o)
            }

            function n(e, t, o) {
                switch (e) {
                    case "SCREENER_INTERVALS":
                        return function(e, t) {
                            const o = (0, r.getConfig)("SCREENER_INTERVALS", t);
                            return !(!o || !o.interval) && o.interval.includes(e.interval)
                        }(t, o);
                    case "SCREENER_AUTO_REFRESH":
                        return i("SCREENER_AUTO_REFRESH", t, o);
                    case "ALERTS_NO_EXPIRATION":
                        return i("ALERTS_NO_EXPIRATION", t, o);
                    default:
                        return (0, r.enabled)(e, o)
                }
            }
        },
        532442: (e, t, o) => {
            "use strict";

            function r(e) {
                const [t, o, r] = function(e) {
                    const t = e.toString();
                    return [Number(t.slice(0, 4)), Number(t.slice(4, 6)), Number(t.slice(6))]
                }(e);
                return new Date(t, o - 1, r)
            }
            o.d(t, {
                getDateFromYYYYMMDD: () => r
            })
        },
        251954: (e, t, o) => {
            "use strict";
            o.d(t, {
                emit: () => c,
                emitOnce: () => d,
                subscribe: () => a,
                unsubscribe: () => s
            });
            var r = o(547465);
            const i = {},
                n = [],
                l = {};

            function s(e, t, o) {
                i[e].unsubscribe(o, t)
            }

            function a(e, t, o, n) {
                i.hasOwnProperty(e) || (i[e] = new r.Delegate), l[e] ? t.call(o) : i[e].subscribe(o, t, n)
            }

            function c(e, ...t) {
                const o = [e].concat(t);
                n.forEach((e => {
                    e.apply(null, o)
                })), i.hasOwnProperty(e) && i[e].fire.apply(i[e], t)
            }

            function d(e) {
                l[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), l[e] = !0, c.apply(null, arguments)
            }
        },
        49437: (e, t, o) => {
            "use strict";
            const {
                getLogger: r
            } = o(735566), i = r("TVLocalStorage");
            var n = function() {
                try {
                    this.isAvailable = !0, this.localStorage = window.localStorage,
                        this.localStorage.setItem("tvlocalstorage.available", "true")
                } catch (e) {
                    delete this.isAvailable, delete this.localStorage
                }
                this._updateLength();
                try {
                    this._report()
                } catch (e) {}
            };
            n.prototype._report = function() {
                if (this.isAvailable) {
                    const e = 10,
                        t = [];
                    for (let e = 0; e < this.localStorage.length; e++) {
                        const o = this.key(e);
                        t.push({
                            key: o,
                            length: String(this.getItem(o)).length
                        })
                    }
                    t.sort(((e, t) => t.length - e.length));
                    const o = t.slice(0, e);
                    t.sort(((e, t) => t.key.length - e.key.length));
                    const r = t.slice(0, e);
                    i.logNormal(`Total amount of keys in Local Storage: ${this.length}`), i.logNormal(`Top ${e} keys with longest values: ${JSON.stringify(o)}`), i.logNormal(`Top ${e} longest key names: ${JSON.stringify(r)}`);
                    try {
                        navigator.storage.estimate().then((e => {
                            i.logNormal(`Storage estimate: ${JSON.stringify(e)}`)
                        }))
                    } catch (e) {}
                }
            }, n.prototype.length = 0, n.prototype.isAvailable = !1, n.prototype.localStorage = {
                "tvlocalstorage.available": "false"
            }, n.prototype._updateLength = function() {
                if (this.isAvailable) this.length = this.localStorage.length;
                else {
                    var e, t = 0;
                    for (e in this.localStorage) this.localStorage.hasOwnProperty(e) && t++;
                    this.length = t
                }
            }, n.prototype.key = function(e) {
                return this.isAvailable ? this.localStorage.key(e) : Object.keys(this.localStorage)[e]
            }, n.prototype.getItem = function(e) {
                return this.isAvailable ? this.localStorage.getItem(e) : void 0 === this.localStorage[e] ? null : this.localStorage[e]
            }, n.prototype.setItem = function(e, t) {
                this.isAvailable ? this.localStorage.setItem(e, t) : this.localStorage[e] = t, this._updateLength()
            }, n.prototype.removeItem = function(e) {
                this.isAvailable ? this.localStorage.removeItem(e) : delete this.localStorage[e], this._updateLength()
            }, n.prototype.clear = function() {
                this.isAvailable ? this.localStorage.clear() : this.localStorage = {}, this._updateLength()
            }, window.TVLocalStorage = new n, e.exports.TVLocalStorage = window.TVLocalStorage
        },
        207678: (e, t, o) => {
            "use strict";
            o.d(t, {
                breakpoints: () => r,
                mobileFirstBreakpoints: () => i,
                mobileFirstLegacyBreakpoints: () => n
            });
            const r = {
                    desktop: 1 / 0,
                    desktopHd: 1919,
                    phone: 767,
                    "phone-vertical": 479,
                    tablet: 1019
                },
                i = {
                    base: 0,
                    "media-mf-phone-vertical": 320,
                    "media-mf-phone-landscape": 568,
                    "media-mf-tablet-vertical": 768,
                    "media-mf-tablet-landscape": 1024,
                    "media-mf-laptop": 1280,
                    "media-mf-desktop-medium": 1440,
                    "media-mf-desktop-large": 1920,
                    "media-mf-desktop-extra-large": 2560
                },
                n = {
                    "media-mf-legacy-phone-vertical": 330,
                    "media-mf-legacy-phone": 480,
                    "media-mf-legacy-notebook": 1020,
                    "media-mf-legacy-desktop-medium": 1480,
                    "media-mf-legacy-desktop": 1531
                }
        },
        76107: (e, t, o) => {
            "use strict";
            o.d(t, {
                getCSSProperty: () => s,
                getCSSPropertyNumericValue: () => a,
                getContentWidth: () => n,
                getScrollbarWidth: () => r,
                matchMediaMinMax: () => i,
                setStyle: () => l
            });
            const r = (() => {
                let e;
                return () => {
                    if (void 0 === e) {
                        const t = document.createElement("div"),
                            o = t.style;
                        o.visibility = "hidden", o.width = "100px", o.msOverflowStyle = "scrollbar", document.body.appendChild(t);
                        const r = t.offsetWidth;
                        t.style.overflow = "scroll";
                        const i = document.createElement("div");
                        i.style.width = "100%", t.appendChild(i);
                        const n = i.offsetWidth;
                        t.parentNode ? .removeChild(t), e = r - n
                    }
                    return e
                }
            })();

            function i(e, t) {
                return t === 1 / 0 ? window.matchMedia(`(min-width: ${e}px)`) : window.matchMedia(`(min-width: ${e}px) and (max-width: ${t}px)`)
            }

            function n(e) {
                return a(e, "width") - a(e, "padding-left") - a(e, "padding-right")
            }

            function l(e, t, o) {
                null !== e && e.style.setProperty(t, o)
            }

            function s(e, t) {
                return getComputedStyle(e, null).getPropertyValue(t)
            }

            function a(e, t) {
                return parseInt(s(e, t))
            }
        },
        575658: (e, t, o) => {
            "use strict";
            o.d(t, {
                setFixedBodyState: () => s
            });
            var r = o(76107),
                i = o(531327);
            let n = 0,
                l = !1;

            function s(e) {
                const {
                    body: t
                } = document, o = t.querySelector(".widgetbar-wrap");
                if (e && 1 == ++n) {
                    const e = (0, r.getCSSProperty)(t, "overflow"),
                        i = (0, r.getCSSPropertyNumericValue)(t, "padding-right");
                    "hidden" !== e.toLowerCase() && t.scrollHeight > t.offsetHeight && ((0, r.setStyle)(o, "right", `${(0,r.getScrollbarWidth)()}px`), t.style.paddingRight = `${i+(0,r.getScrollbarWidth)()}px`, l = !0), t.classList.add("i-no-scroll")
                } else if (!e && n > 0 && 0 == --n && (t.classList.remove("i-no-scroll"), l)) {
                    (0, r.setStyle)(o, "right", "0px");
                    let e = 0;
                    e = o ? (0, i.getWidgetBarPadding)((0, r.getContentWidth)(o)) : 0, t.scrollHeight <= t.clientHeight && (e -= (0, r.getScrollbarWidth)()), t.style.paddingRight = (e < 0 ? 0 : e) + "px", l = !1
                }
            }
        },
        687341: (e, t, o) => {
            "use strict";
            o.d(t, {
                createReactRoot: () => u
            });
            var r = o(50959),
                i = o(632227),
                n = o(904237),
                l = o(883522),
                s = o(314802),
                a = o(969680);
            const c = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function d(e) {
                const [t] = (0, r.useState)({
                    isOnMobileAppPage: e => (0, s.isOnMobileAppPage)(c[e]),
                    isRtl: (0, a.isRtl)(),
                    locale: window.locale
                });
                return r.createElement(l.AppContext.Provider, {
                    value: t
                }, e.children)
            }

            function u(e, t, o = "legacy") {
                const l = r.createElement(d, null, e);
                if ("modern" === o) {
                    const e = (0, n.createRoot)(t);
                    return e.render(l), {
                        render(t) {
                            e.render(r.createElement(d, null, t))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return i.render(l, t), {
                    render(e) {
                        i.render(r.createElement(d, null, e), t)
                    },
                    unmount() {
                        i.unmountComponentAtNode(t)
                    }
                }
            }
        },
        318557: (e, t, o) => {
            "use strict";
            o.d(t, {
                contentHeight: () => i.contentHeight,
                outerHeight: () => i.outerHeight,
                outerWidth: () => i.outerWidth,
                position: () => l
            });
            var r = o(650151),
                i = o(746326);

            function n(e) {
                if (!e.getClientRects().length) return {
                    top: 0,
                    left: 0
                };
                const t = e.getBoundingClientRect(),
                    o = (0, r.ensureNotNull)(e.ownerDocument.defaultView);
                return {
                    top: t.top + o.pageYOffset,
                    left: t.left + o.pageXOffset
                }
            }

            function l(e) {
                const t = getComputedStyle(e);
                let o, r = {
                    top: 0,
                    left: 0
                };
                if ("fixed" === t.position) o = e.getBoundingClientRect();
                else {
                    o = n(e);
                    const t = e.ownerDocument;
                    let i = e.offsetParent || t.documentElement;
                    for (; i && (i === t.body || i === t.documentElement) && "static" === getComputedStyle(i).position;) i = i.parentElement;
                    i && i !== e && 1 === i.nodeType && (r = n(i), r.top += parseFloat(getComputedStyle(i).borderTopWidth), r.left += parseFloat(getComputedStyle(i).borderLeftWidth))
                }
                return {
                    top: o.top - r.top - parseFloat(t.marginTop),
                    left: o.left - r.left - parseFloat(t.marginLeft)
                }
            }
        },
        526225: (e, t, o) => {
            "use strict";
            o.d(t, {
                syncUserConversionData: () => u,
                syncUserData: () => d
            });
            var r = o(735566),
                i = o(345848),
                n = o(803912),
                l = o(357173);
            const s = (0, r.getLogger)("User.Sync");

            function a(e) {
                return `${e}_${window.user&&window.user.username||""}`
            }

            function c(e, t, o, r = !0) {
                o !== window.user.pro_plan && (window.user.pro_plan = o, window.user.is_pro = Boolean(o), (0, i.trackEvent)("Sync User Data", "Different Pro Plan", a(e))), t !== window.is_authenticated && (window.is_authenticated = t, r && window.loginStateChange.fire(), (0, i.trackEvent)("Sync User Data", "Different Auth", a(e)))
            }
            async function d(e) {
                try {
                    c(e, !0, (await (0, l.getProPlanDetailsForUser)()).pro_plan)
                } catch (t) {
                    ! function(e, t) {
                        403 === t.status && ["not_authenticated", "login_required"].includes(t.type || "") ? c(e, !1, void 0) : s.logError(t.message)
                    }(e, t)
                }
            }
            async function u(e, t = !0) {
                const o = new URL("/pricing/", window.location.origin),
                    r = new URLSearchParams(window.location.search);
                r.has("_test_country") && o.searchParams.append("_test_country", r.get("_test_country") ? ? "");
                const i = await (0, n.fetch)(o.href),
                    l = await i.json();
                return c(e, l.is_authenticated, l.user.pro_plan, t), l
            }
        },
        175203: (e, t, o) => {
            "use strict";
            o.d(t, {
                telemetry: () => d
            });
            var r = o(547465),
                i = o(803912),
                n = o(638456),
                l = o(314802);
            o(659863);
            const s = (0, o(735566).getLogger)("Common.Telemetry"),
                a = {
                    default: 15e3,
                    site: 3e5
                },
                c = ["before_websocket_connection_time_frame", "websocket_connection_time_frame", "first_series_full_time_frame", "page_full_load_time_frame", "page_load_time_frame"];
            const d = new class {
                constructor() {
                    this.reportSent = new r.Delegate, this.timeCounters = {
                        series: {
                            marks: []
                        },
                        study: {},
                        pine: {}
                    }, this._timeoutIds = {}, this._commonAdditionalData = {
                        cluster: null,
                        userId: "0"
                    }, this._reportStash = {}
                }
                setSessionInfo(e) {
                    const t = this._parseCluster(e);
                    null !== t && (this._commonAdditionalData.cluster = t)
                }
                sendReport(e, t, o) {
                    if (!this._isAbleToSendReport(t)) return;
                    const r = this._getSubserviceType(e),
                        i = this._getHost(e, r);
                    if (null !== i) {
                        if (o = void 0 === o ? {
                                count: 1
                            } : o, this._addReportToStash(o, t, i), !this._timeoutIds[e]) {
                            const t = a[e] ? ? a.default;
                            this._timeoutIds[e] = setTimeout(this._sendTelemetryToService.bind(this, e, i), t)
                        }
                    } else s.logError(`Unable to get host for counter: ${t}, metric type: ${e}, serivce type: ${r}`)
                }
                sendChartReport(e, t, o = !0) {
                    this._sendServiceSpecifiedReport("charts", e, t, o)
                }
                sendLineToolsStorageReport(e, t, o = !0) {
                    this._sendServiceSpecifiedReport("line_tools_storage", e, t, o)
                }
                _sendServiceSpecifiedReport(e, t, o, r = !0) {
                    this._updateUserInfo(), o = void 0 === o ? {
                        count: 1
                    } : o, r && (o = this._appendCommonAdditionalInfo(o, ["cluster", "userId"])), this.sendReport(e, t, o)
                }
                _updateUserInfo() {
                    const e = "user" in window && "id" in window.user ? window.user.id : "0";
                    this._commonAdditionalData.userId = String(e)
                }
                _isAbleToSendReport(e) {
                    const t = window.TELEMETRY_HOSTS,
                        o = c.includes(e),
                        r = Boolean(window.TradingView ? .onChartPage || (0, n.onWidget)());
                    return t && (!o || r)
                }
                _sendTelemetryToService(e, t) {
                    if (this._reportStash.hasOwnProperty(t)) {
                        const e = this._cropParams(this._reportStash[t]),
                            o = this._renameAllParams(e),
                            r = {
                                event: "report_stash",
                                params: this._cleanAllParams(o)
                            };
                        s.logDebug(`Report to host: ${t}; stash: ${JSON.stringify(this._reportStash[t])}`), this.reportSent.fire(this._reportStash[t]), delete this._reportStash[t], (0, i.fetch)(`${t}/report`, {
                            method: "POST",
                            body: JSON.stringify(r)
                        })
                    }
                    this._timeoutIds[e] = null
                }
                _getHost(e, t) {
                    const o = window.TELEMETRY_HOSTS,
                        r = o[e] && o[e][t];
                    return Boolean(r) ? r : null
                }
                _getSubserviceType(e) {
                    if (!["charts", "site"].includes(e)) return "all";
                    let t = "free";
                    const o = window.user.is_pro;
                    return "charts" === e && (0, l.isOnMobileAppPage)("old") ? t = o ? "ios_pro" : "ios_free" : "charts" === e && (0, l.isOnMobileAppPage)("new") ? t = o ? "android_pro" : "android_free" : (0, n.onWidget)() ? t = "widget" : o && (t = "pro"), t
                }
                _parseCluster(e) {
                    let t;
                    try {
                        t = JSON.parse(e).session_id
                    } catch (e) {
                        return s.logError("Could not parse cluster id (session id)"), null
                    }
                    const o = /(.*@)(.*)/gi.exec(t);
                    return null !== o && o.length >= 3 ? o[2] : null
                }
                _appendCommonAdditionalInfo(e, t) {
                    return t.forEach((t => {
                        t in this._commonAdditionalData && (e.additional = e.additional || {}, e.additional[t] = this._commonAdditionalData[t])
                    })), e
                }
                _cropParams(e) {
                    for (const t in e) e.hasOwnProperty(t) && e[t].length > 1e3 && (e.too_much_metrics_frame = e.too_much_metrics_frame ? ? [], e.too_much_metrics_frame.push({
                        value: e[t].length,
                        additional: {
                            event: t
                        }
                    }), delete e[t]);
                    return e
                }
                _renameAllParams(e) {
                    const t = {};
                    for (const o in e) e.hasOwnProperty(o) && (t[o] = [], e[o].forEach((e => {
                        t[o].push(this._renameEntryParams(e))
                    })));
                    return t
                }
                _renameEntryParams(e) {
                    const t = {
                        count: "c",
                        value: "v",
                        text: "t",
                        additional: "a"
                    };
                    return Object.keys(e).reduce(((o, r) => (o[t[r]] = e[r], o)), {})
                }
                _cleanAllParams(e) {
                    const t = {};
                    for (const o in e)
                        if (e.hasOwnProperty(o)) {
                            t[o] = [];
                            const r = {
                                c: 0
                            };
                            e[o].forEach((e => {
                                const i = this._cleanEntryParams(e),
                                    n = Object.keys(i).length;
                                1 === n && void 0 !== i.c ? r.c += i.c : n > 0 && t[o].push(i)
                            })), r.c > 0 && t[o].push(r), 0 === t[o].length && delete t[o]
                        }
                    return t
                }
                _cleanEntryParams(e) {
                    const t = Object.keys(e).reduce(((t, o) => "c" !== o && "t" !== o || e[o] ? (t[o] = e[o], t) : t), {});
                    return "c" in t || "v" in t || "t" in t ? t : {}
                }
                _addReportToStash(e, t, o) {
                    o in this._reportStash || (this._reportStash[o] = {}), t in this._reportStash[o] || (this._reportStash[o][t] = []), Object.keys(e).length > 0 && this._reportStash[o][t].push(e)
                }
            }
        },
        763532: (e, t, o) => {
            "use strict";
            o.d(t, {
                escapeCSVValue: () => a,
                saveTextFile: () => i
            });
            var r = o(638456);

            function i(e, t, o = "text/plain") {
                const i = new Blob([t], {
                    type: o
                });
                if (r.CheckMobile.iOS()) {
                    const t = new FileReader;
                    return t.onload = () => {
                        t.result && n(e, t.result.toString())
                    }, void t.readAsDataURL(i)
                }
                const l = window.URL.createObjectURL(i);
                navigator.msSaveOrOpenBlob ? navigator.msSaveOrOpenBlob(i, e) : window.navigator.msSaveBlob ? window.navigator.msSaveBlob(i, e) : (n(e, l), window.URL.revokeObjectURL(l))
            }

            function n(e, t) {
                const o = document.createElement("a");
                o.style.display = "none", document.body.appendChild(o), o.href = t, o.download = e, o.click(), document.body.removeChild(o)
            }
            const l = /[",\r\n]/,
                s = /"/g;

            function a(e) {
                return l.test(e) ? `"${e.replace(s,'""')}"` : e
            }
        },
        484400: (e, t, o) => {
            "use strict";
            o.d(t, {
                DEFAULT_THEME: () => r
            });
            const r = "light"
        },
        267858: (e, t, o) => {
            "use strict";
            o.d(t, {
                provider: () => r
            });
            const r = o(787703)
        },
        913934: (e, t, o) => {
            "use strict";
            o.d(t, {
                themes: () => a
            });
            var r = o(61499),
                i = o(444372);
            const n = JSON.parse('{"color-header-bg":"color-black","color-body-bg":"color-black","color-body-secondary-bg":"color-cold-gray-900","color-bg-primary":"color-cold-gray-850","color-bg-primary-hover":"color-cold-gray-800","color-bg-secondary":"color-cold-gray-900","color-bg-highlight":"color-cold-gray-900","color-bg-scroll-buttons":"color-cold-gray-800","color-legacy-bg-scroll-buttons":"color-cold-gray-550","color-legacy-bg-widget":"color-cold-gray-900","color-text-primary":"color-cold-gray-200","color-text-secondary":"color-cold-gray-450","color-text-tertiary":"color-cold-gray-400","color-text-disabled":"color-cold-gray-650","color-accent-content":"color-white","color-divider":"color-cold-gray-700","color-divider-hover":"color-cold-gray-800","color-divider-secondary":"color-cold-gray-800","color-box-shadow":"color-cold-gray-900","color-active-hover-text":"color-cold-gray-200","color-alert-text":"color-cold-gray-200","color-border":"color-cold-gray-750","color-border-chat-fields":"color-cold-gray-750","color-border-hover":"color-cold-gray-650","color-border-table":"color-cold-gray-800","color-brand":"color-tv-blue-500","color-brand-hover":"color-tv-blue-600","color-brand-active":"color-tv-blue-700","color-button-hover-bg":"color-cold-gray-850","color-chart-page-bg":"color-cold-gray-800","color-common-tooltip-bg":"color-cold-gray-750","color-danger":"color-ripe-red-600","color-danger-hover":"color-ripe-red-500","color-danger-active":"color-ripe-red-400","color-depthrenderer-fill-style":"color-cold-gray-150","color-depthrenderer-stroke-style":"color-cold-gray-650","color-disabled-border-and-color":"color-cold-gray-800","color-disabled-input":"color-cold-gray-750","color-empty-container-message":"color-cold-gray-450","color-halal":"color-iguana-green-400","color-continuous":"color-cold-gray-500","color-highlight-new":"color-tv-blue-a800","color-icons":"color-cold-gray-450","color-input-bg":"color-cold-gray-800","color-input-textarea-readonly":"color-cold-gray-650","color-input-placeholder-text":"color-cold-gray-700","color-input-publish-bg":"color-cold-gray-900","color-item-active-blue":"color-tv-blue-a900","color-item-hover-active-bg":"color-cold-gray-800","color-item-hover-bg":"color-cold-gray-800","color-item-hover-blue":"color-tv-blue-a800","color-item-selected-blue":"color-tv-blue-a800","color-item-active-text":"color-cold-gray-200","color-item-active-bg":"color-tv-blue-500","color-link":"color-tv-blue-500","color-link-hover":"color-tv-blue-600","color-link-active":"color-tv-blue-700","color-list-item":"color-cold-gray-450","color-list-nth-child-bg":"color-cold-gray-850","color-news-highlight":"color-cold-gray-800","color-pane-bg":"color-cold-gray-900","color-pane-secondary-bg":"color-cold-gray-850","color-placeholder":"color-cold-gray-650","color-popup-menu-item-hover-bg":"color-cold-gray-800","color-popup-menu-separator":"color-cold-gray-700","color-primary-symbol":"color-sky-blue-500","color-row-hover-active-bg":"color-cold-gray-800","color-sb-scrollbar-body-bg":"color-cold-gray-650","color-screener-description":"color-cold-gray-200","color-section-separator-border":"color-cold-gray-750","color-search-button-hover":"color-cold-gray-700","color-separator-table-chat":"color-cold-gray-750","color-success":"color-minty-green-700","color-success-hover":"color-minty-green-600","color-success-active":"color-minty-green-500","color-tag-active-bg":"color-cold-gray-750","color-tag-hover-bg":"color-cold-gray-800","color-text-regular":"color-cold-gray-200","color-toolbar-button-text":"color-cold-gray-200","color-toolbar-button-text-hover":"color-cold-gray-200","color-toolbar-button-text-active":"color-tv-blue-500","color-toolbar-button-text-active-hover":"color-tv-blue-600","color-toolbar-button-background-hover":"color-cold-gray-800","color-toolbar-button-background-secondary-hover":"color-cold-gray-750","color-toolbar-button-background-active":"color-tv-blue-a900","color-toolbar-button-background-active-hover":"color-tv-blue-a800","color-toolbar-toggle-button-background-active":"color-tv-blue-500","color-toolbar-toggle-button-background-active-hover":"color-tv-blue-600","color-toolbar-toggle-button-icon":"color-cold-gray-650","color-toolbar-interactive-element-text-normal":"color-cold-gray-200","color-toolbar-opened-element-bg":"color-cold-gray-800","color-toolbar-divider-background":"color-cold-gray-700","color-popup-background":"color-cold-gray-850","color-popup-element-text":"color-cold-gray-200","color-popup-element-text-hover":"color-cold-gray-250","color-popup-element-background-hover":"color-cold-gray-800","color-popup-element-secondary-text":"color-cold-gray-500","color-popup-element-hint-text":"color-cold-gray-600","color-popup-element-text-active":"color-cold-gray-200","color-popup-element-background-active":"color-tv-blue-500","color-popup-element-toolbox-text":"color-cold-gray-500","color-popup-element-toolbox-text-hover":"color-cold-gray-200","color-popup-element-toolbox-text-active-hover":"color-tv-blue-200","color-popup-element-toolbox-background-hover":"color-cold-gray-750","color-popup-element-toolbox-background-active-hover":"color-tv-blue-700","color-tooltip-bg":"color-cold-gray-750","color-tv-button-checked":"color-cold-gray-450","color-tv-dialog-caption":"color-cold-gray-50","color-tv-dropdown-item-hover-bg":"color-cold-gray-800","color-underlined-text":"color-cold-gray-450","color-widget-pages-bg":"color-cold-gray-900","color-warning":"color-tan-orange-700","color-forex-icon":"color-white","color-list-item-active-bg":"color-tv-blue-500","color-list-item-hover-bg":"color-cold-gray-800","color-list-item-text":"color-cold-gray-200","color-price-axis-label-back":"color-cold-gray-800","color-price-axis-label-text":"color-cold-gray-500","color-price-axis-gear":"color-cold-gray-200","color-price-axis-gear-hover":"color-cold-gray-400","color-price-axis-highlight":"color-cold-gray-800","color-bid":"color-tv-blue-500","color-scroll-bg":"color-cold-gray-750","color-scroll-border":"color-cold-gray-850","color-widget-border":"color-cold-gray-800","color-scroll-buttons-arrow":"color-white","color-control-intent-default":"color-cold-gray-650","color-control-intent-success":"color-minty-green-500","color-control-intent-primary":"color-tv-blue-500","color-control-intent-warning":"color-tan-orange-500","color-control-intent-danger":"color-ripe-red-500","color-growing":"color-minty-green-500","color-falling":"color-ripe-red-500","color-goto-label-background":"color-cold-gray-650","color-pre-market":"color-tan-orange-600","color-pre-market-bg":"color-tan-orange-400","color-post-market":"color-tv-blue-500","color-post-market-bg":"color-tv-blue-400","color-market-open":"color-minty-green-500","color-market-open-bg":"color-minty-green-400","color-market-closed":"color-cold-gray-400","color-market-holiday":"color-cold-gray-400","color-market-expired":"color-ripe-red-500","color-invalid-symbol":"color-ripe-red-400","color-invalid-symbol-hover":"color-ripe-red-500","color-delisted-symbol":"color-ripe-red-600","color-delisted-symbol-hover":"color-ripe-red-800","color-replay-mode":"color-tv-blue-500","color-replay-mode-point-select":"color-cold-gray-250","color-replay-mode-icon":"color-tv-blue-50","color-replay-mode-hover":"color-tv-blue-600","color-notaccurate-mode":"color-berry-pink-600","color-delay-mode":"color-tan-orange-700","color-delay-mode-bg":"color-tan-orange-400","color-eod-mode":"color-grapes-purple-700","color-eod-mode-bg":"color-grapes-purple-400","color-data-problem":"color-ripe-red-600","color-data-problem-bg":"color-ripe-red-400","color-data-problem-hover":"color-ripe-red-500","color-list-item-bg-highlighted":"color-tv-blue-a900","color-list-item-bg-selected":"color-tv-blue-a800","color-list-item-bg-highlighted-hover":"color-tv-blue-a800","color-list-item-bg-selected-hover":"color-tv-blue-a700","color-screener-header-bg":"color-cold-gray-850","color-screener-header-bg-hover":"color-cold-gray-800","color-overlay":"color-cold-gray-950","color-boost-button-content-selected":"color-tv-blue-100","color-boost-button-content-hover":"color-white","color-boost-button-bg-hover":"color-cold-gray-750","color-boost-button-border-hover":"color-cold-gray-750","color-boost-button-border-default":"color-cold-gray-700","color-x-twitter-content":"color-white","color-card-border":"color-cold-gray-700","color-card-border-hover":"color-cold-gray-600","color-background-special-primary":"color-black","color-stroke-special-primary":"color-cold-gray-800","color-selection-bg":"color-tv-blue-a700","color-default-gray":"color-cold-gray-450","color-featured-broker-badge-bg":"color-white","color-featured-broker-badge-bg-hover":"color-cold-gray-100","color-featured-broker-badge-text":"color-cold-gray-900"}'),
                l = JSON.parse('{"color-toolbar-button-text-active":"color-seeking-alpha-brand"}');
            var s = o(790188);
            const a = {
                [r.StdTheme.Light]: {
                    name: r.StdTheme.Light,
                    label: () => i.t(null, {
                        context: "colorThemeName"
                    }, o(696870)),
                    order: 2,
                    getThemedColor: e => (0, s.getHexColorByName)(e)
                },
                [r.StdTheme.Dark]: {
                    name: r.StdTheme.Dark,
                    label: () => i.t(null, {
                        context: "colorThemeName"
                    }, o(185119)),
                    order: 1,
                    getThemedColor: e => {
                        const t = n[e] || e;
                        return (0, s.getHexColorByName)(t)
                    }
                }
            };
            a.sa = {
                isPrivate: !0,
                noChartTheme: !0,
                name: "sa",
                getThemedColor: e => {
                    const t = l[e] || e;
                    return (0, s.getHexColorByName)(t)
                }
            }
        },
        787703: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                isThemeExist: () => d,
                loadTheme: () => l,
                loadThemes: () => s,
                removeTheme: () => c,
                saveTheme: () => a
            });
            var r = o(803912);
            const i = (0, o(735566).getLogger)("Themes.Provider");
            let n = null;

            function l(e) {
                return (0, r.fetch)("/theme/?themeName=" + encodeURIComponent(e), {
                    credentials: "include",
                    method: "GET"
                }).then((e => e.json())).then((e => {
                    const t = {};
                    return e.content && (t.content = JSON.parse(e.content)), t
                }))
            }

            function s() {
                return n || (0, r.fetch)("/themes/", {
                    credentials: "include",
                    method: "GET"
                }).then((e => (n = e.json(), n)))
            }

            function a(e, t) {
                const o = new FormData;
                return o.append("content", JSON.stringify(t)), o.append("name", e), n = null, (0, r.fetch)("/save-theme/", {
                    credentials: "include",
                    method: "POST",
                    body: o
                }).then((e => e.json()), (e => i.logError(e)))
            }

            function c(e) {
                const t = new FormData;
                return t.append("name", e), n = null, (0, r.fetch)("/remove-theme/", {
                    credentials: "include",
                    method: "POST",
                    body: t
                }).then((e => e.json()), (e => i.logError(e)))
            }

            function d(e) {
                return l(e).then((e => Boolean(e.content)))
            }
        },
        553407: (e, t, o) => {
            "use strict";
            o.d(t, {
                colors: () => s
            });
            var r = o(790188),
                i = o(534328);
            const n = {
                    colorBlack: (0, r.getHexColorByName)("color-black"),
                    colorWhite: (0, r.getHexColorByName)("color-white"),
                    colorTvBlue50: (0, r.getHexColorByName)("color-tv-blue-50"),
                    colorTvBlue200: (0, r.getHexColorByName)("color-tv-blue-200"),
                    colorTvBlue400: (0, r.getHexColorByName)("color-tv-blue-400"),
                    colorTvBlue500: (0, r.getHexColorByName)("color-tv-blue-500"),
                    colorTvBlue600: (0, r.getHexColorByName)("color-tv-blue-600"),
                    colorTvBlue800: (0, r.getHexColorByName)("color-tv-blue-800"),
                    colorTvBlueA800: (0, r.getHexColorByName)("color-tv-blue-a800"),
                    colorDeepBlue200: (0, r.getHexColorByName)("color-deep-blue-200"),
                    colorDeepBlue300: (0, r.getHexColorByName)("color-deep-blue-300"),
                    colorDeepBlue500: (0, r.getHexColorByName)("color-deep-blue-500"),
                    colorDeepBlueA200: (0, r.getHexColorByName)("color-deep-blue-a200"),
                    colorDeepBlueA400: (0, r.getHexColorByName)("color-deep-blue-a400"),
                    colorDeepBlueA700: (0, r.getHexColorByName)("color-deep-blue-a700"),
                    colorSkyBlue400: (0, r.getHexColorByName)("color-sky-blue-400"),
                    colorSkyBlue500: (0, r.getHexColorByName)("color-sky-blue-500"),
                    colorSkyBlue700: (0, r.getHexColorByName)("color-sky-blue-700"),
                    colorDefaultRed: (0, r.getHexColorByName)("color-youtube"),
                    colorRipeRed200: (0, r.getHexColorByName)("color-ripe-red-200"),
                    colorRipeRed300: (0, r.getHexColorByName)("color-ripe-red-300"),
                    colorRipeRed400: (0, r.getHexColorByName)("color-ripe-red-400"),
                    colorRipeRed500: (0, r.getHexColorByName)("color-ripe-red-500"),
                    colorRipeRed600: (0, r.getHexColorByName)("color-ripe-red-600"),
                    colorRipeRed800: (0,
                        r.getHexColorByName)("color-ripe-red-800"),
                    colorRipeRedA900: (0, r.getHexColorByName)("color-ripe-red-a900"),
                    colorRipeRedA700: (0, r.getHexColorByName)("color-ripe-red-a700"),
                    colorGrapesPurpleA200: (0, r.getHexColorByName)("color-grapes-purple-a200"),
                    colorGrapesPurpleA400: (0, r.getHexColorByName)("color-grapes-purple-a400"),
                    colorGrapesPurple500: (0, r.getHexColorByName)("color-grapes-purple-500"),
                    colorBerryPink400: (0, r.getHexColorByName)("color-berry-pink-400"),
                    colorBerryPink500: (0, r.getHexColorByName)("color-berry-pink-500"),
                    colorMintyGreen100: (0, r.getHexColorByName)("color-minty-green-100"),
                    colorMintyGreen200: (0, r.getHexColorByName)("color-minty-green-200"),
                    colorMintyGreen400: (0, r.getHexColorByName)("color-minty-green-400"),
                    colorMintyGreen500: (0, r.getHexColorByName)("color-minty-green-500"),
                    colorMintyGreen600: (0, r.getHexColorByName)("color-minty-green-600"),
                    colorMintyGreen800: (0, r.getHexColorByName)("color-minty-green-800"),
                    colorMintyGreenA900: (0, r.getHexColorByName)("color-minty-green-a900"),
                    colorIguanaGreen300: (0, r.getHexColorByName)("color-iguana-green-300"),
                    colorIguanaGreen500: (0, r.getHexColorByName)("color-iguana-green-500"),
                    colorIguanaGreenA700: (0, r.getHexColorByName)("color-iguana-green-a700"),
                    colorTanOrange300: (0, r.getHexColorByName)("color-tan-orange-300"),
                    colorTanOrange500: (0, r.getHexColorByName)("color-tan-orange-500"),
                    colorTanOrange600: (0, r.getHexColorByName)("color-tan-orange-600"),
                    colorTanOrange700: (0, r.getHexColorByName)("color-tan-orange-700"),
                    colorColdGray100: (0, r.getHexColorByName)("color-cold-gray-100"),
                    colorColdGray150: (0, r.getHexColorByName)("color-cold-gray-150"),
                    colorColdGray200: (0, r.getHexColorByName)("color-cold-gray-200"),
                    colorColdGray300: (0, r.getHexColorByName)("color-cold-gray-300"),
                    colorColdGray400: (0, r.getHexColorByName)("color-cold-gray-400"),
                    colorColdGray450: (0, r.getHexColorByName)("color-cold-gray-450"),
                    colorColdGray500: (0, r.getHexColorByName)("color-cold-gray-500"),
                    colorColdGray550: (0, r.getHexColorByName)("color-cold-gray-550"),
                    colorColdGray600: (0, r.getHexColorByName)("color-cold-gray-600"),
                    colorColdGray650: (0, r.getHexColorByName)("color-cold-gray-650"),
                    colorColdGray700: (0, r.getHexColorByName)("color-cold-gray-700"),
                    colorColdGray750: (0, r.getHexColorByName)("color-cold-gray-750"),
                    colorColdGray800: (0, r.getHexColorByName)("color-cold-gray-800"),
                    colorColdGray850: (0, r.getHexColorByName)("color-cold-gray-850"),
                    colorColdGray900: (0, r.getHexColorByName)("color-cold-gray-900"),
                    colorForestGreen300: (0, r.getHexColorByName)("color-forest-green-300")
                },
                l = {
                    colorWhiteAlpha25: (0, i.generateColor)(n.colorWhite, 75),
                    colorTvBlue500Alpha40: (0, i.generateColor)(n.colorTvBlue500, 60),
                    colorTvBlue500Alpha30: (0, i.generateColor)(n.colorTvBlue500, 70),
                    colorTvBlue500Alpha28: (0, i.generateColor)(n.colorTvBlue500, 72),
                    colorTvBlue500Alpha25: (0, i.generateColor)(n.colorTvBlue500, 75),
                    colorTvBlue500Alpha20: (0, i.generateColor)(n.colorTvBlue500, 80),
                    colorDeepBlue500Alpha20: (0, i.generateColor)(n.colorDeepBlue500, 80),
                    colorSkyBlue400Alpha5: (0, i.generateColor)(n.colorSkyBlue400, 95),
                    colorSkyBlue400Alpha50: (0,
                        i.generateColor)(n.colorSkyBlue400, 50),
                    colorSkyBlue400Alpha75: (0, i.generateColor)(n.colorSkyBlue400, 25),
                    colorSkyBlue500Alpha20: (0, i.generateColor)(n.colorSkyBlue500, 80),
                    colorSkyBlue500Alpha25: (0, i.generateColor)(n.colorSkyBlue500, 75),
                    colorSkyBlue700Alpha70: (0, i.generateColor)(n.colorSkyBlue700, 30),
                    colorRipeRed400Alpha5: (0, i.generateColor)(n.colorRipeRed400, 95),
                    colorRipeRed500Alpha5: (0, i.generateColor)(n.colorRipeRed500, 95),
                    colorRipeRed500Alpha20: (0, i.generateColor)(n.colorRipeRed500, 80),
                    colorRipeRed500Alpha28: (0, i.generateColor)(n.colorRipeRed500, 72),
                    colorRipeRed500Alpha30: (0, i.generateColor)(n.colorRipeRed500, 70),
                    colorRipeRed500Alpha50: (0, i.generateColor)(n.colorRipeRed500, 50),
                    colorGrapesPurpleA200Alpha15: (0, i.generateColor)(n.colorGrapesPurpleA200, 85),
                    colorGrapesPurple500Alpha0: (0, i.generateColor)(n.colorGrapesPurple500, 100),
                    colorGrapesPurple500Alpha20: (0, i.generateColor)(n.colorGrapesPurple500, 80),
                    colorGrapesPurple500Alpha70: (0, i.generateColor)(n.colorGrapesPurple500, 30),
                    colorBerryPink400Alpha50: (0, i.generateColor)(n.colorBerryPink400, 50),
                    colorBerryPink400Alpha75: (0, i.generateColor)(n.colorBerryPink400, 25),
                    colorBerryPink500Alpha20: (0, i.generateColor)(n.colorBerryPink500, 80),
                    colorBerryPink500Alpha25: (0, i.generateColor)(n.colorBerryPink500, 75),
                    colorMintyGreen500Alpha20: (0, i.generateColor)(n.colorMintyGreen500, 80),
                    colorMintyGreen500Alpha28: (0, i.generateColor)(n.colorMintyGreen500, 72),
                    colorMintyGreen500Alpha50: (0, i.generateColor)(n.colorMintyGreen500, 50),
                    colorMintyGreen500Alpha5: (0, i.generateColor)(n.colorMintyGreen500, 95),
                    colorIguanaGreen500Alpha20: (0, i.generateColor)(n.colorIguanaGreen500, 80),
                    colorTanOrange500Alpha20: (0, i.generateColor)(n.colorTanOrange500, 80),
                    colorForestGreen300Alpha5: (0, i.generateColor)(n.colorForestGreen300, 95),
                    colorColdGray100Alpha0: (0, i.generateColor)(n.colorColdGray100, 100),
                    colorColdGray100Alpha6: (0, i.generateColor)(n.colorColdGray100, 94),
                    colorColdGray800Alpha0: (0, i.generateColor)(n.colorColdGray800, 100),
                    colorColdGray800Alpha6: (0, i.generateColor)(n.colorColdGray800, 94)
                },
                s = { ...n,
                    ...l
                }
        },
        674131: (e, t, o) => {
            "use strict";
            o.d(t, {
                dark: () => re
            });
            var r = o(660603),
                i = o(553407);
            const {
                colorWhite: n,
                colorColdGray100Alpha0: l,
                colorColdGray100Alpha6: s,
                colorColdGray200: a,
                colorColdGray300: c,
                colorColdGray400: d,
                colorColdGray450: u,
                colorColdGray600: h,
                colorColdGray800: p,
                colorColdGray850: g,
                colorColdGray900: _,
                colorDeepBlueA200: m,
                colorGrapesPurpleA400: v,
                colorGrapesPurpleA200Alpha15: f,
                colorMintyGreen400: y,
                colorMintyGreen500: b,
                colorMintyGreen600: S,
                colorMintyGreen800: w,
                colorMintyGreen500Alpha5: C,
                colorMintyGreen500Alpha28: k,
                colorMintyGreen500Alpha50: x,
                colorMintyGreenA900: T,
                colorRipeRed400: F,
                colorRipeRed500: M,
                colorRipeRed600: A,
                colorRipeRed800: E,
                colorRipeRed500Alpha5: P,
                colorRipeRed500Alpha28: D,
                colorRipeRed500Alpha50: B,
                colorRipeRedA900: $,
                colorBerryPink500Alpha25: R,
                colorBerryPink400Alpha50: I,
                colorBerryPink400Alpha75: O,
                colorBerryPink500: L,
                colorIguanaGreenA700: N,
                colorSkyBlue400Alpha5: W,
                colorSkyBlue400Alpha50: j,
                colorSkyBlue400Alpha75: V,
                colorSkyBlue500: U,
                colorSkyBlue500Alpha25: q,
                colorDeepBlueA400: H,
                colorTvBlue400: z,
                colorTvBlue500: G,
                colorTvBlue500Alpha28: X,
                colorTvBlue600: K,
                colorTvBlue800: Y,
                colorTvBlueA800: J,
                colorTanOrange500: Z,
                colorTanOrange600: Q
            } = i.colors, ee = {
                color: G,
                tpo: {
                    colors: {
                        gradientColors: [L, N, U, H]
                    }
                },
                volumeProfile: {
                    valuesColor: a,
                    vah: {
                        color: a
                    },
                    val: {
                        color: a
                    },
                    poc: {
                        color: a
                    },
                    volumeColor: j,
                    valueAreaColor: V
                },
                levels: {
                    pocColor: a,
                    poorHighColor: m,
                    poorLowColor: m,
                    singleprintsColor: f,
                    vahColor: a,
                    valColor: a
                }
            }, te = {
                upColor: b,
                downColor: M,
                borderColor: "#378658",
                borderUpColor: b,
                borderDownColor: M,
                wickColor: "#737375",
                wickUpColor: b,
                wickDownColor: M,
                imbalanceHighlight: {
                    buyColor: b,
                    sellColor: M
                },
                bgColors: {
                    adjBuyBgColors: [T, w, S, y],
                    adjSellBgColors: [$, E, A, F],
                    adjTotalBgColors: [J, Y, K, z],
                    buyBgColor: w,
                    sellBgColor: E,
                    totalBgColor: Y,
                    pocColor: a
                }
            }, oe = {
                volumeProfile: {
                    valuesColor: a,
                    volumeColorUp: j,
                    volumeColorDown: I,
                    valueAreaColorUp: V,
                    valueAreaColorDown: O,
                    histogramBoxColor: W
                },
                vah: {
                    color: a
                },
                val: {
                    color: a
                },
                poc: {
                    color: a
                },
                developingPoc: {
                    color: a
                },
                developingVA: {
                    color: U
                }
            }, re = {
                content: {
                    chartProperties: {
                        scalesProperties: {
                            textColor: c,
                            lineColor: l,
                            backgroundColor: n
                        },
                        paneProperties: {
                            vertGridProperties: {
                                color: s
                            },
                            horzGridProperties: {
                                color: s
                            },
                            crossHairProperties: {
                                color: d
                            },
                            background: _,
                            backgroundGradientStartColor: g,
                            backgroundGradientEndColor: _,
                            backgroundType: "solid",
                            separatorColor: p
                        }
                    },
                    sessions: {
                        sessionHighlight: {
                            backgrounds: {
                                outOfSession: {
                                    color: G,
                                    transparency: 92
                                },
                                preMarket: {
                                    color: Z,
                                    transparency: 92
                                },
                                postMarket: {
                                    color: G,
                                    transparency: 92
                                },
                                electronic: {
                                    color: G,
                                    transparency: 92
                                }
                            },
                            vertlines: {
                                sessBreaks: {
                                    color: "#4985e7"
                                }
                            }
                        }
                    },
                    mainSourceProperties: {
                        baseLineColor: h,
                        prevClosePriceLineColor: "#555555",
                        priceLineColor: "",
                        highLowAvgPrice: {
                            highLowPriceLinesColor: "",
                            averagePriceLineColor: ""
                        },
                        bidAsk: {
                            bidLineColor: G,
                            askLineColor: F
                        },
                        prePostMarket: {
                            preMarketColor: Q,
                            postMarketColor: G
                        },
                        candleStyle: {
                            borderColor: "#378658",
                            upColor: b,
                            wickColor: "#737375",
                            wickUpColor: b,
                            wickDownColor: M,
                            downColor: M,
                            borderUpColor: b,
                            borderDownColor: M
                        },
                        volCandlesStyle: {
                            borderColor: "#378658",
                            upColor: b,
                            wickColor: "#737375",
                            wickUpColor: b,
                            wickDownColor: M,
                            downColor: M,
                            borderUpColor: b,
                            borderDownColor: M
                        },
                        haStyle: {
                            borderColor: "#378658",
                            upColor: b,
                            wickColor: "#737375",
                            wickUpColor: b,
                            wickDownColor: M,
                            downColor: M,
                            borderUpColor: b,
                            borderDownColor: M
                        },
                        hlcAreaStyle: {
                            highLineColor: U,
                            lowLineColor: L,
                            closeLineColor: G,
                            highCloseFillColor: q,
                            closeLowFillColor: R
                        },
                        hollowCandleStyle: {
                            upColor: b,
                            downColor: M,
                            borderColor: "#378658",
                            borderUpColor: b,
                            borderDownColor: M,
                            wickColor: "#737375",
                            wickUpColor: b,
                            wickDownColor: M
                        },
                        barStyle: {
                            downColor: M,
                            upColor: b
                        },
                        pnfStyle: {
                            downColor: M,
                            upColor: b,
                            upColorProjection: "#336854",
                            downColorProjection: "#7f323f"
                        },
                        baselineStyle: {
                            baselineColor: u,
                            topFillColor1: k,
                            topFillColor2: C,
                            bottomFillColor1: P,
                            bottomFillColor2: D,
                            topLineColor: b,
                            bottomLineColor: M
                        },
                        areaStyle: {
                            transparency: 100,
                            color1: X,
                            color2: G,
                            linecolor: G
                        },
                        hiloStyle: {
                            color: G,
                            borderColor: G,
                            labelColor: G
                        },
                        columnStyle: {
                            upColor: x,
                            downColor: B
                        },
                        renkoStyle: {
                            upColor: b,
                            downColor: M,
                            borderUpColor: b,
                            borderDownColor: M,
                            upColorProjection: "#336854",
                            downColorProjection: "#7f323f",
                            borderUpColorProjection: "#336854",
                            borderDownColorProjection: "#7f323f",
                            wickUpColor: b,
                            wickDownColor: M
                        },
                        lineStyle: {
                            colorType: r.ColorType.Gradient,
                            color: G,
                            gradientStartColor: v,
                            gradientEndColor: "#00BCE5"
                        },
                        lineWithMarkersStyle: {
                            colorType: r.ColorType.Gradient,
                            color: G,
                            gradientStartColor: v,
                            gradientEndColor: "#00BCE5"
                        },
                        steplineStyle: {
                            colorType: r.ColorType.Gradient,
                            color: G,
                            gradientStartColor: v,
                            gradientEndColor: "#00BCE5"
                        },
                        kagiStyle: {
                            downColor: M,
                            upColor: b,
                            upColorProjection: "#336854",
                            downColorProjection: "#7f323f"
                        },
                        pbStyle: {
                            upColor: b,
                            downColor: M,
                            borderUpColor: b,
                            borderDownColor: M,
                            upColorProjection: "#336854",
                            downColorProjection: "#7f323f",
                            borderUpColorProjection: "#336854",
                            borderDownColorProjection: "#7f323f"
                        },
                        rangeStyle: {
                            upColor: b,
                            downColor: M,
                            upColorProjection: "#336854",
                            downColorProjection: "#7f323f",
                            candlesUpColor: b,
                            candlesDownColor: M,
                            candlesBorderUpColor: b,
                            candlesBorderDownColor: M,
                            candlesWickUpColor: b,
                            candlesWickDownColor: M
                        },
                        tpoStyle: ee,
                        volFootprintStyle: te,
                        svpStyle: oe,
                        hlcBarsStyle: {
                            color: G
                        }
                    }
                }
            }
        },
        753460: (e, t, o) => {
            "use strict";
            o.d(t, {
                light: () => te
            });
            var r = o(553407),
                i = o(660603);
            const {
                colorWhite: n,
                colorBlack: l,
                colorColdGray150: s,
                colorColdGray300: a,
                colorColdGray400: c,
                colorColdGray450: d,
                colorColdGray800Alpha0: u,
                colorColdGray800Alpha6: h,
                colorColdGray900: p,
                colorGrapesPurpleA400: g,
                colorGrapesPurpleA200Alpha15: _,
                colorMintyGreen200: m,
                colorMintyGreen400: v,
                colorMintyGreen500: f,
                colorMintyGreen600: y,
                colorMintyGreen800: b,
                colorMintyGreen500Alpha5: S,
                colorMintyGreen500Alpha28: w,
                colorMintyGreen500Alpha50: C,
                colorRipeRed200: k,
                colorRipeRed400: x,
                colorRipeRed500: T,
                colorRipeRed600: F,
                colorRipeRedA700: M,
                colorRipeRed500Alpha5: A,
                colorRipeRed500Alpha28: E,
                colorRipeRed500Alpha50: P,
                colorDeepBlueA700: D,
                colorBerryPink500: B,
                colorBerryPink500Alpha25: $,
                colorBerryPink400Alpha50: R,
                colorBerryPink400Alpha75: I,
                colorIguanaGreenA700: O,
                colorSkyBlue400Alpha5: L,
                colorSkyBlue400Alpha50: N,
                colorSkyBlue400Alpha75: W,
                colorSkyBlue500: j,
                colorSkyBlue500Alpha25: V,
                colorDeepBlueA400: U,
                colorTvBlue200: q,
                colorTvBlue400: H,
                colorTvBlue500: z,
                colorTvBlue500Alpha28: G,
                colorTvBlue600: X,
                colorTvBlue800: K,
                colorTanOrange500: Y,
                colorTanOrange600: J
            } = r.colors, Z = {
                color: z,
                tpo: {
                    colors: {
                        gradientColors: [B, O, j, U]
                    }
                },
                volumeProfile: {
                    valuesColor: p,
                    vah: {
                        color: p
                    },
                    val: {
                        color: p
                    },
                    poc: {
                        color: p
                    },
                    volumeColor: N,
                    valueAreaColor: W
                },
                levels: {
                    pocColor: p,
                    poorHighColor: D,
                    poorLowColor: D,
                    singleprintsColor: _,
                    vahColor: p,
                    valColor: p
                }
            }, Q = {
                upColor: f,
                downColor: T,
                borderColor: "#378658",
                borderUpColor: f,
                borderDownColor: T,
                wickColor: "#737375",
                wickUpColor: f,
                wickDownColor: T,
                imbalanceHighlight: {
                    buyColor: f,
                    sellColor: T
                },
                bgColors: {
                    adjBuyBgColors: [m, v, y, b],
                    adjSellBgColors: [k, x, F, M],
                    adjTotalBgColors: [q, H, X, K],
                    buyBgColor: v,
                    sellBgColor: x,
                    totalBgColor: H,
                    pocColor: l
                }
            }, ee = {
                volumeProfile: {
                    valuesColor: p,
                    volumeColorUp: N,
                    volumeColorDown: R,
                    valueAreaColorUp: W,
                    valueAreaColorDown: I,
                    histogramBoxColor: L
                },
                vah: {
                    color: p
                },
                val: {
                    color: p
                },
                poc: {
                    color: p
                },
                developingPoc: {
                    color: p
                },
                developingVA: {
                    color: j
                }
            }, te = {
                content: {
                    chartProperties: {
                        scalesProperties: {
                            textColor: p,
                            lineColor: u,
                            backgroundColor: n
                        },
                        paneProperties: {
                            vertGridProperties: {
                                color: h
                            },
                            horzGridProperties: {
                                color: h
                            },
                            crossHairProperties: {
                                color: c
                            },
                            backgroundType: i.ColorType.Solid,
                            background: n,
                            backgroundGradientStartColor: n,
                            backgroundGradientEndColor: n,
                            separatorColor: s
                        }
                    },
                    sessions: {
                        sessionHighlight: {
                            backgrounds: {
                                outOfSession: {
                                    color: z,
                                    transparency: 92
                                },
                                preMarket: {
                                    color: Y,
                                    transparency: 92
                                },
                                postMarket: {
                                    color: z,
                                    transparency: 92
                                },
                                electronic: {
                                    color: z,
                                    transparency: 92
                                }
                            },
                            vertlines: {
                                sessBreaks: {
                                    color: "#4985e7"
                                }
                            }
                        }
                    },
                    mainSourceProperties: {
                        baseLineColor: a,
                        prevClosePriceLineColor: "#555555",
                        priceLineColor: "",
                        highLowAvgPrice: {
                            highLowPriceLinesColor: "",
                            averagePriceLineColor: ""
                        },
                        bidAsk: {
                            bidLineColor: z,
                            askLineColor: x
                        },
                        prePostMarket: {
                            preMarketColor: J,
                            postMarketColor: z
                        },
                        candleStyle: {
                            borderColor: "#378658",
                            upColor: f,
                            wickColor: "#737375",
                            wickUpColor: f,
                            wickDownColor: T,
                            downColor: T,
                            borderUpColor: f,
                            borderDownColor: T
                        },
                        volCandlesStyle: {
                            borderColor: "#378658",
                            upColor: f,
                            wickColor: "#737375",
                            wickUpColor: f,
                            wickDownColor: T,
                            downColor: T,
                            borderUpColor: f,
                            borderDownColor: T
                        },
                        haStyle: {
                            borderColor: "#378658",
                            upColor: f,
                            wickColor: "#737375",
                            wickUpColor: f,
                            wickDownColor: T,
                            downColor: T,
                            borderUpColor: f,
                            borderDownColor: T
                        },
                        hlcAreaStyle: {
                            highLineColor: j,
                            lowLineColor: B,
                            closeLineColor: z,
                            highCloseFillColor: V,
                            closeLowFillColor: $
                        },
                        hollowCandleStyle: {
                            upColor: f,
                            downColor: T,
                            borderColor: "#378658",
                            borderUpColor: f,
                            borderDownColor: T,
                            wickColor: "#737375",
                            wickUpColor: f,
                            wickDownColor: T
                        },
                        barStyle: {
                            downColor: T,
                            upColor: f
                        },
                        pnfStyle: {
                            downColor: T,
                            upColor: f,
                            upColorProjection: "#a9dcc3",
                            downColorProjection: "#f5a6ae"
                        },
                        baselineStyle: {
                            baselineColor: d,
                            topFillColor1: w,
                            topFillColor2: S,
                            bottomFillColor1: A,
                            bottomFillColor2: E,
                            topLineColor: f,
                            bottomLineColor: T
                        },
                        areaStyle: {
                            transparency: 100,
                            color1: G,
                            color2: z,
                            linecolor: z
                        },
                        hiloStyle: {
                            color: z,
                            borderColor: z,
                            labelColor: z
                        },
                        columnStyle: {
                            upColor: C,
                            downColor: P
                        },
                        renkoStyle: {
                            upColor: f,
                            downColor: T,
                            borderUpColor: f,
                            borderDownColor: T,
                            upColorProjection: "#a9dcc3",
                            downColorProjection: "#f5a6ae",
                            borderUpColorProjection: "#a9dcc3",
                            borderDownColorProjection: "#f5a6ae",
                            wickUpColor: f,
                            wickDownColor: T
                        },
                        lineStyle: {
                            colorType: i.ColorType.Gradient,
                            color: z,
                            gradientStartColor: g,
                            gradientEndColor: "#00BCE5"
                        },
                        lineWithMarkersStyle: {
                            colorType: i.ColorType.Gradient,
                            color: z,
                            gradientStartColor: g,
                            gradientEndColor: "#00BCE5"
                        },
                        steplineStyle: {
                            colorType: i.ColorType.Gradient,
                            color: z,
                            gradientStartColor: g,
                            gradientEndColor: "#00BCE5"
                        },
                        kagiStyle: {
                            downColor: T,
                            upColor: f,
                            upColorProjection: "#a9dcc3",
                            downColorProjection: "#f5a6ae"
                        },
                        pbStyle: {
                            upColor: f,
                            downColor: T,
                            borderUpColor: f,
                            borderDownColor: T,
                            upColorProjection: "#a9dcc3",
                            downColorProjection: "#f5a6ae",
                            borderUpColorProjection: "#a9dcc3",
                            borderDownColorProjection: "#f5a6ae"
                        },
                        rangeStyle: {
                            upColor: f,
                            downColor: T,
                            upColorProjection: "#a9dcc3",
                            downColorProjection: "#f5a6ae",
                            candlesUpColor: f,
                            candlesDownColor: T,
                            candlesBorderUpColor: f,
                            candlesBorderDownColor: T,
                            candlesWickUpColor: f,
                            candlesWickDownColor: T
                        },
                        tpoStyle: Z,
                        volFootprintStyle: Q,
                        svpStyle: ee,
                        hlcBarsStyle: {
                            color: z
                        }
                    }
                }
            }
        },
        86746: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                darkTheme: () => c,
                getStdChartTheme: () => p,
                getStdThemeNames: () => h,
                lightTheme: () => a,
                overrideStdTheme: () => d,
                restoreStdThemes: () => u,
                translateThemeName: () => g
            });
            var r = o(444372),
                i = o(536794),
                n = o(753460),
                l = o(674131),
                s = o(61499);
            let a = (0, i.clone)(n.light),
                c = (0, i.clone)(l.dark);

            function d(e, t) {
                switch (e) {
                    case s.StdTheme.Light:
                        a = (0, i.merge)((0, i.clone)(a), t);
                        break;
                    case s.StdTheme.Dark:
                        c = (0, i.merge)((0, i.clone)(c), t)
                }
            }

            function u() {
                a = (0, i.clone)(n.light), c = (0, i.clone)(l.dark)
            }

            function h() {
                return [s.StdTheme.Light, s.StdTheme.Dark]
            }

            function p(e) {
                return (0, i.clone)(e === s.StdTheme.Light ? a : e === s.StdTheme.Dark ? c : void 0)
            }

            function g(e) {
                return {
                    [s.StdTheme.Light]: r.t(null, {
                        context: "colorThemeName"
                    }, o(696870)),
                    [s.StdTheme.Dark]: r.t(null, {
                        context: "colorThemeName"
                    }, o(185119))
                }[e] || e
            }
        },
        278855: (e, t, o) => {
            "use strict";

            function r() {
                return /(?:^|;)\s*theme=(dark|light)(?:;|$)|$/.exec(document.cookie)[1]
            }

            function i(e) {
                const t = function() {
                        const e = location.hostname.split(".").filter(Boolean);
                        return e.every(isFinite) ? location.host : e.slice(-2).join(".")
                    }(),
                    o = void 0 === e ? -1 : 3e8;
                document.cookie = `theme=${e};path=/;domain=${t};max-age=${o}`
            }
            o.d(t, {
                getThemeFromCookie: () => r,
                setThemeToCookie: () => i
            })
        },
        304986: (e, t, o) => {
            "use strict";
            o.d(t, {
                getThemeFromUserSettings: () => n,
                saveThemeInUserSettings: () => l
            });
            var r = o(62802),
                i = o(278855);

            function n() {
                return (0, i.getThemeFromCookie)() || (0, r.getValue)("current_theme.name") || null
            }

            function l(e) {
                (0, i.setThemeToCookie)(e), (0, r.setValue)("current_theme.name", e, {
                    forceFlush: !0
                })
            }
        },
        518594: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                DEFAULT_THEME: () => c.DEFAULT_THEME,
                getCurrentTheme: () => h,
                getStdTheme: () => S,
                getStdThemeNames: () => y,
                getStdThemedValue: () => w,
                getTheme: () => v,
                getThemeNames: () => f,
                getThemedColor: () => p,
                isPublicTheme: () => u,
                isStdThemeName: () => b,
                isStdThemedDefaultValue: () => C,
                isThemeExist: () => T,
                removeTheme: () => x,
                restoreTheme: () => g,
                saveTheme: () => k,
                savedThemeName: () => _,
                syncTheme: () => m,
                themeListChanged: () => M,
                themes: () => d.themes,
                translateStdThemeName: () => F
            });
            var r = o(724377),
                i = o(547465),
                n = o(304986),
                l = o(267858),
                s = o(86746),
                a = o(331633),
                c = o(484400),
                d = o(913934);

            function u(e) {
                return !e.isPrivate
            }

            function h() {
                return d.themes[a.watchedTheme.value()] || d.themes[c.DEFAULT_THEME]
            }

            function p(e) {
                return h().getThemedColor(e)
            }

            function g() {
                (0, a.setTheme)((0, n.getThemeFromUserSettings)() || c.DEFAULT_THEME)
            }

            function _() {
                return (0, n.getThemeFromUserSettings)()
            }

            function m() {
                (0, n.saveThemeInUserSettings)(h().name)
            }

            function v(e) {
                return l.provider.loadTheme(e)
            }

            function f() {
                return l.provider.loadThemes()
            }

            function y() {
                return s.getStdThemeNames()
            }

            function b(e) {
                return y().includes(e)
            }

            function S(e) {
                return s.getStdChartTheme(e) || {
                    content: void 0
                }
            }

            function w(e, t) {
                const o = t || h().name,
                    r = s.getStdChartTheme(o),
                    i = 0 !== e.length && e.split(".");
                return r && r.content && i ? i.reduce(((e, t) => e[t]), r.content) : null
            }

            function C(e, t, o) {
                const i = w(e, o);
                return null !== i && (0, r.areEqualRgba)((0, r.parseRgba)(i), (0, r.parseRgba)(String(t)))
            }
            async function k(e, t) {
                try {
                    return await l.provider.saveTheme(e, t)
                } finally {
                    M.fire()
                }
            }
            async function x(e) {
                try {
                    return await l.provider.removeTheme(e)
                } finally {
                    M.fire()
                }
            }

            function T(e) {
                return l.provider.isThemeExist(e)
            }

            function F(e) {
                return s.translateThemeName(e)
            }
            const M = new i.Delegate
        },
        642709: (e, t, o) => {
            "use strict";
            o.d(t, {
                DialogBreakpoints: () => i
            });
            var r = o(251284);
            const i = {
                SmallHeight: r["small-height-breakpoint"],
                TabletSmall: r["tablet-small-breakpoint"],
                TabletNormal: r["tablet-normal-breakpoint"]
            }
        },
        389401: (e, t, o) => {
            "use strict";
            o.d(t, {
                Measure: () => i
            });
            var r = o(444530);

            function i(e) {
                const {
                    children: t,
                    onResize: o
                } = e;
                return t((0, r.useResizeObserver)(o || (() => {}), [null === o]))
            }
        },
        2606: (e, t, o) => {
            "use strict";
            o.d(t, {
                isDetailsReady: () => r
            });
            const r = new(o(820028).WatchedValue)(!1)
        },
        137674: (e, t, o) => {
            "use strict";
            o.d(t, {
                createSymbolNote: () => _,
                showMindsPage: () => g,
                showSymbolIdeas: () => p,
                showSymbolNews: () => h,
                showSymbolNotes: () => u
            });
            var r = o(2606),
                i = o(421219),
                n = o(777453);
            async function l(e) {
                Promise.all([o.e(79706), o.e(18883), o.e(98185), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(83439), o.e(98933), o.e(38752), o.e(25563), o.e(97540), o.e(72232), o.e(78894), o.e(87833), o.e(66032), o.e(87265), o.e(51513), o.e(43329), o.e(34943), o.e(3359), o.e(16990), o.e(95275), o.e(37463), o.e(95542), o.e(61031), o.e(4697), o.e(45073), o.e(82321), o.e(90345), o.e(26312), o.e(47793), o.e(12831), o.e(52772), o.e(88536), o.e(50996)]).then(o.bind(o, 768175)).then((t => {
                    t.renderNotesDialog(e)
                }))
            }
            var s = o(881607);
            var a = o(515828);
            let c = null;

            function d(e, t) {
                if (c && r.isDetailsReady.unsubscribe(c), c = () => {
                        const o = window ? .widgetbar ? .layout ? .getWidgetByType("detail") ? .widgetObject;
                        o.navigate(e, t)
                    }, r.isDetailsReady.value()) return c(), void(c = null);
                r.isDetailsReady.subscribe(c, {
                    once: !0
                })
            }

            function u(e = null, t) {
                const o = (0, i.pathToGroup)(e ? ? "");
                t ? l(o) : d(o)
            }

            function h(e, t) {
                const r = (0, n.newsPathToGroup)(e ? ? "");
                t ? async function(e) {
                    (await Promise.all([o.e(96005), o.e(18883), o.e(98185), o.e(46195), o.e(15371), o.e(32937), o.e(83439), o.e(61681), o.e(98933), o.e(19190), o.e(38752), o.e(25563), o.e(97540), o.e(72232), o.e(87833), o.e(66032), o.e(71450), o.e(19365), o.e(13672), o.e(51513), o.e(93240), o.e(34943), o.e(3359), o.e(11069), o.e(1462), o.e(95275), o.e(45868), o.e(40984), o.e(84030), o.e(27290), o.e(12781), o.e(72929), o.e(13284), o.e(82321), o.e(12831), o.e(80241), o.e(59582), o.e(84482)]).then(o.bind(o, 23154))).renderNewsDialog(e)
                }(r) : d(r)
            }

            function p(e, t) {
                const r = (0, s.ideasPathToGroup)(e ? ? "");
                t ? async function(e) {
                    (await Promise.all([o.e(3882), o.e(18883), o.e(98185), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(83439), o.e(61171), o.e(19190), o.e(38752), o.e(25563), o.e(97540), o.e(72232), o.e(87833), o.e(71450), o.e(20563), o.e(19365), o.e(51513), o.e(34943), o.e(3359), o.e(95275), o.e(45868), o.e(38110), o.e(48598), o.e(1508), o.e(26383), o.e(61031), o.e(4635), o.e(82321), o.e(47793), o.e(12831), o.e(24951), o.e(65067), o.e(94673)]).then(o.bind(o, 790348))).renderIdeasDialog(e)
                }(r) : d(r)
            }

            function g(e, t, o) {
                d((0, a.createMindsPath)(e ? ? "", t, o))
            }

            function _(e = null, t) {
                const o = (0, i.pathToGroup)(e ? ? "") + "?new=" + performance.now();
                t && l(o), d(o)
            }
        },
        881607: (e, t, o) => {
            "use strict";
            o.d(t, {
                IDEAS_GROUP_PATH_PATTERN: () => r,
                ideasPathToGroup: () => i
            });
            const r = "/ideas/groups/:symbol/";

            function i(e) {
                return r.replace(":symbol", encodeURIComponent(e))
            }
        },
        515828: (e, t, o) => {
            "use strict";
            o.d(t, {
                createMindsPath: () => i
            });
            const r = "/minds/groups/:symbol/";

            function i(e, t, o) {
                let i = r.replace(":symbol", encodeURIComponent(e));
                if (!t) return i;
                const n = new URLSearchParams;
                return n.set("mind", t), o && n.set("editable", "true"), i += `?${n.toString()}`, i
            }
        },
        777453: (e, t, o) => {
            "use strict";
            o.d(t, {
                NEWS_GROUP_PATH_PATTERN: () => r,
                newsPathToGroup: () => i
            });
            const r = "/news/groups/:symbol/";

            function i(e) {
                return r.replace(":symbol", encodeURIComponent(e))
            }
        },
        421219: (e, t, o) => {
            "use strict";
            o.d(t, {
                GROUP_PATH_PATTERN: () => i,
                NOTES_PATH_PATTERN: () => r,
                UNATTENDED_PATH_PATTERN: () => n,
                pathToGroup: () => l
            });
            const r = "/notes/",
                i = "/notes/groups/:symbol/",
                n = "/notes/unattended/";

            function l(e) {
                return e ? i.replace(":symbol", encodeURIComponent(e)) : n
            }
        },
        920389: (e, t, o) => {
            "use strict";
            o.d(t, {
                runOrSignIn: () => l,
                runOrSignInWithPromo: () => s
            });
            var r = o(931924),
                i = o(810978);
            const n = r.enabled("widget");

            function l(e, t) {
                n ? e() : window.runOrSignIn(e, t)
            }

            function s(e, t, o) {
                n ? o() : (0, i.runOrSigninWithFeature)(o, { ...t,
                    feature: e
                })
            }
        },
        735270: (e, t, o) => {
            "use strict";
            o.d(t, {
                anchors: () => i,
                makeAnchorable: () => n
            });
            var r = o(50959);
            const i = {
                bottom: {
                    attachment: {
                        horizontal: "left",
                        vertical: "top"
                    },
                    targetAttachment: {
                        horizontal: "left",
                        vertical: "bottom"
                    }
                },
                top: {
                    attachment: {
                        horizontal: "left",
                        vertical: "bottom"
                    },
                    targetAttachment: {
                        horizontal: "left",
                        vertical: "top"
                    }
                },
                topRight: {
                    attachment: {
                        horizontal: "right",
                        vertical: "bottom"
                    },
                    targetAttachment: {
                        horizontal: "right",
                        vertical: "top"
                    }
                },
                bottomRight: {
                    attachment: {
                        horizontal: "right",
                        vertical: "top"
                    },
                    targetAttachment: {
                        horizontal: "right",
                        vertical: "bottom"
                    }
                }
            };

            function n(e) {
                var t;
                return (t = class extends r.PureComponent {
                    render() {
                        const {
                            anchor: t = "bottom"
                        } = this.props;
                        return r.createElement(e, { ...this.props,
                            attachment: i[t].attachment,
                            targetAttachment: i[t].targetAttachment
                        })
                    }
                }).displayName = "Anchorable Component", t
            }
        },
        149368: (e, t, o) => {
            "use strict";
            o.d(t, {
                makeAttachable: () => n
            });
            var r = o(50959),
                i = o(632227);

            function n(e) {
                var t;
                return (t = class extends r.PureComponent {
                    constructor(e) {
                        super(e), this._getComponentInstance = e => {
                            this._instance = e
                        }, this._throttleCalcProps = () => {
                            requestAnimationFrame((() => this.setState(this._calcProps(this.props))))
                        }, this.state = this._getStateFromProps()
                    }
                    componentDidMount() {
                        this._instanceElem = i.findDOMNode(this._instance),
                            this.props.attachOnce || this._subscribe(), this.setState(this._calcProps(this.props))
                    }
                    componentDidUpdate(e) {
                        e.children === this.props.children && e.top === this.props.top && e.left === this.props.left && e.width === this.props.width || this.setState(this._getStateFromProps(), (() => this.setState(this._calcProps(this.props))))
                    }
                    render() {
                        return r.createElement("div", {
                            style: {
                                position: "absolute",
                                width: "100%",
                                top: 0,
                                left: 0
                            }
                        }, r.createElement(e, { ...this.props,
                            ref: this._getComponentInstance,
                            top: this.state.top,
                            bottom: void 0 !== this.state.bottom ? this.state.bottom : "auto",
                            right: void 0 !== this.state.right ? this.state.right : "auto",
                            left: this.state.left,
                            width: this.state.width,
                            maxWidth: this.state.maxWidth
                        }, this.props.children))
                    }
                    componentWillUnmount() {
                        this._unsubsribe()
                    }
                    _getStateFromProps() {
                        return {
                            bottom: this.props.bottom,
                            left: this.props.left,
                            right: this.props.right,
                            top: void 0 !== this.props.top ? this.props.top : -1e4,
                            width: this.props.inheritWidthFromTarget ? this.props.target && this.props.target.getBoundingClientRect().width : this.props.width,
                            maxWidth: this.props.inheritMaxWidthFromTarget && this.props.target && this.props.target.getBoundingClientRect().width
                        }
                    }
                    _calcProps(e) {
                        if (e.target && e.attachment && e.targetAttachment) {
                            const t = this._calcTargetProps(e.target, e.attachment, e.targetAttachment);
                            if (null === t) return {};
                            const {
                                width: o,
                                inheritWidthFromTarget: r = !0,
                                inheritMaxWidthFromTarget: i = !1
                            } = this.props, n = {
                                width: r ? t.width : o,
                                maxWidth: i ? t.width : void 0
                            };
                            switch (e.attachment.vertical) {
                                case "bottom":
                                case "middle":
                                    n.top = t.y;
                                    break;
                                default:
                                    n[e.attachment.vertical] = t.y
                            }
                            switch (e.attachment.horizontal) {
                                case "right":
                                case "center":
                                    n.left = t.x;
                                    break;
                                default:
                                    n[e.attachment.horizontal] = t.x
                            }
                            return n
                        }
                        return {}
                    }
                    _calcTargetProps(e, t, o) {
                        const r = e.getBoundingClientRect(),
                            i = this._instanceElem.getBoundingClientRect(),
                            n = "parent" === this.props.root ? this._getCoordsRelToParentEl(e, r) : this._getCoordsRelToDocument(r);
                        if (null === n) return null;
                        const l = this._getDimensions(i),
                            s = this._getDimensions(r).width;
                        let a = 0,
                            c = 0;
                        switch (t.vertical) {
                            case "top":
                                c = n[o.vertical];
                                break;
                            case "bottom":
                                c = n[o.vertical] - l.height;
                                break;
                            case "middle":
                                c = n[o.vertical] - l.height / 2
                        }
                        switch (t.horizontal) {
                            case "left":
                                a = n[o.horizontal];
                                break;
                            case "right":
                                a = n[o.horizontal] - l.width;
                                break;
                            case "center":
                                a = n[o.horizontal] - l.width / 2
                        }
                        return "number" == typeof this.props.attachmentOffsetY && (c += this.props.attachmentOffsetY), "number" == typeof this.props.attachmentOffsetX && (a += this.props.attachmentOffsetX), {
                            x: a,
                            y: c,
                            width: s
                        }
                    }
                    _getCoordsRelToDocument(e) {
                        const t = pageYOffset,
                            o = pageXOffset,
                            r = e.top + t,
                            i = e.bottom + t,
                            n = e.left + o;
                        return {
                            top: r,
                            bottom: i,
                            left: n,
                            right: e.right + o,
                            middle: (r + e.height) / 2,
                            center: n + e.width / 2
                        }
                    }
                    _getCoordsRelToParentEl(e, t) {
                        const o = e.offsetParent;
                        if (null === o) return null;
                        const r = o.scrollTop,
                            i = o.scrollLeft,
                            n = e.offsetTop + r,
                            l = e.offsetLeft + i,
                            s = t.width + l;
                        return {
                            top: n,
                            bottom: t.height + n,
                            left: l,
                            right: s,
                            middle: (n + t.height) / 2,
                            center: (l + t.width) / 2
                        }
                    }
                    _getDimensions(e) {
                        return {
                            height: e.height,
                            width: e.width
                        }
                    }
                    _subscribe() {
                        "document" === this.props.root && (window.addEventListener("scroll", this._throttleCalcProps, !0), window.addEventListener("resize", this._throttleCalcProps))
                    }
                    _unsubsribe() {
                        window.removeEventListener("scroll", this._throttleCalcProps, !0), window.removeEventListener("resize", this._throttleCalcProps)
                    }
                }).displayName = "Attachable Component", t
            }
        },
        623107: (e, t, o) => {
            "use strict";
            o.d(t, {
                DropdownContainer: () => s
            });
            var r = o(50959),
                i = o(209087),
                n = o(497754),
                l = o(650151);
            class s extends r.PureComponent {
                constructor() {
                    super(...arguments), this._container = null, this._setContainerRef = e => {
                        "function" == typeof this.props.reference && this.props.reference(e), "object" == typeof this.props.reference && (this.props.reference.current = e), this._container = e
                    }
                }
                componentDidMount() {
                    this.props.onDropdownWheelNoPassive && this._addPassiveListenerOnWheel(this.props.onDropdownWheelNoPassive)
                }
                componentDidUpdate(e) {
                    this.props.onDropdownWheelNoPassive !== e.onDropdownWheelNoPassive && this._updatePassiveListenerOnWheel(e.onDropdownWheelNoPassive)
                }
                componentWillUnmount() {
                    this.props.onDropdownWheelNoPassive && this._removePassiveListenerOnWheel(this.props.onDropdownWheelNoPassive)
                }
                render() {
                    const {
                        shadow: e = "bottom",
                        children: t,
                        className: o
                    } = this.props, l = n(i.container, i[e], o), s = {
                        maxHeight: this.props.maxHeight
                    };
                    return r.createElement("div", {
                        ref: this._setContainerRef,
                        style: s,
                        className: l,
                        onTouchStart: this.props.onDropdownTouchStart,
                        onTouchMove: this.props.onDropdownTouchMove,
                        onTouchEnd: this.props.onDropdownTouchEnd,
                        onWheel: this.props.onDropdownWheel
                    }, t)
                }
                _updatePassiveListenerOnWheel(e) {
                    e && this._removePassiveListenerOnWheel(e), this.props.onDropdownWheelNoPassive && this._addPassiveListenerOnWheel(this.props.onDropdownWheelNoPassive)
                }
                _addPassiveListenerOnWheel(e) {
                    (0, l.ensureNotNull)(this._container).addEventListener("wheel", e, {
                        passive: !1
                    })
                }
                _removePassiveListenerOnWheel(e) {
                    (0, l.ensureNotNull)(this._container).removeEventListener("wheel", e)
                }
            }
        },
        400236: (e, t, o) => {
            "use strict";
            o.d(t, {
                DropdownList: () => g
            });
            var r = o(50959),
                i = o(43681),
                n = o(497754),
                l = o(408317),
                s = o(100180),
                a = o(940014),
                c = o(623107),
                d = o(735270);
            const u = (0, s.makeNavigateable)(l.List),
                h = (0, d.makeAnchorable)(a.Dropdown),
                p = {
                    top: "top",
                    bottom: "bottom",
                    topRight: "top"
                };
            class g extends r.PureComponent {
                render() {
                    const {
                        anchor: e = "bottom",
                        fontSize: t = 14,
                        root: o = "parent"
                    } = this.props, l = n(i.list, i[e]), {
                        dropdownClassName: s,
                        height: a,
                        ...d
                    } = this.props;
                    return r.createElement(h, { ...d,
                        className: s,
                        root: o
                    }, r.createElement(c.DropdownContainer, {
                        className: this.props.dropdownContainerClassName,
                        shadow: p[e],
                        maxHeight: this.props.maxHeight,
                        onDropdownTouchStart: this.props.onDropdownTouchStart ? this.props.onDropdownTouchStart : void 0,
                        onDropdownTouchMove: this.props.onDropdownTouchMove ? this.props.onDropdownTouchMove : void 0,
                        onDropdownTouchEnd: this.props.onDropdownTouchEnd ? this.props.onDropdownTouchEnd : void 0,
                        onDropdownWheelNoPassive: this.props.onDropdownWheelNoPassive ? this.props.onDropdownWheelNoPassive : void 0
                    }, r.createElement(u, { ...d,
                        width: this.props.width,
                        height: a,
                        className: this.props.className || l,
                        itemsClassName: this.props.itemsClassName || i.item,
                        selectedClassName: this.props.selectedClassName || i.selected,
                        fontSize: t,
                        reference: this.props.reference
                    })))
                }
            }
        },
        940014: (e, t, o) => {
            "use strict";
            o.d(t, {
                Dropdown: () => s
            });
            var r = o(50959),
                i = o(149368),
                n = o(368337);
            class l extends r.PureComponent {
                render() {
                    const e = {
                        position: "absolute",
                        top: this.props.top,
                        width: this.props.width,
                        height: this.props.height,
                        bottom: this.props.bottom,
                        right: this.props.right,
                        left: this.props.left,
                        zIndex: this.props.zIndex
                    };
                    return r.createElement("div", {
                        className: this.props.className,
                        style: e,
                        ref: this.props.reference
                    }, this.props.children)
                }
            }
            l.displayName = "Dropdown Container";
            const s = (0, n.makeOverlapable)((0, i.makeAttachable)(l))
        },
        336231: (e, t, o) => {
            "use strict";
            o.d(t, {
                ListItemWrap: () => i
            });
            var r = o(50959);
            class i extends r.PureComponent {
                constructor(e) {
                    super(e)
                }
                render() {
                    return r.createElement("div", {
                        className: this.props.className,
                        onClick: this.props.onClick,
                        ref: this.props.reference
                    }, this.props.children)
                }
            }
        },
        408317: (e, t, o) => {
            "use strict";
            o.d(t, {
                List: () => c
            });
            var r = o(50959),
                i = o(551080),
                n = o(737953),
                l = o(497754),
                s = o(336231),
                a = o(389401);
            class c extends r.PureComponent {
                constructor(e) {
                    super(e), this._handleResize = ([e]) => {
                        this.props.onMeasure ? .(e.target.getBoundingClientRect())
                    }
                }
                render() {
                    const {
                        theme: e = n
                    } = this.props, t = l(e.list, {
                        [this.props.className]: Boolean(this.props.className)
                    }), {
                        fontSize: o = 13
                    } = this.props, s = {
                        bottom: this.props.bottom,
                        fontSize: o,
                        left: this.props.left,
                        height: this.props.height || "auto",
                        right: this.props.right,
                        top: this.props.top,
                        width: this.props.width,
                        zIndex: this.props.zIndex
                    };
                    return r.createElement(a.Measure, {
                        onResize: Boolean(this.props.onMeasure) ? this._handleResize : null
                    }, (e => r.createElement("div", {
                        className: t,
                        style: s,
                        ref: (0, i.mergeRefs)([this.props.reference, e])
                    }, this._wrapItems(this.props.items, this.props.selected))))
                }
                componentDidMount() {
                    if (void 0 !== this.props.selected && this.props.shouldScrollIfNotVisible) {
                        const e = this._items[this.props.selected];
                        e && this._scrollToItem(e)
                    }
                }
                componentDidUpdate() {
                    if (void 0 !== this.props.selected && this.props.shouldScrollIfNotVisible) {
                        const e = this._items[this.props.selected];
                        e && this._scrollToItem(e)
                    }
                }
                _wrapItems(e = [], t) {
                    this._items = [];
                    const {
                        itemWrap: o = s.ListItemWrap,
                        theme: i = n
                    } = this.props, a = o;
                    return e.map(((e, o) => {
                        const n = l(i.item, {
                            [this.props.itemsClassName]: Boolean(this.props.itemsClassName),
                            [this.props.selectedClassName]: t === o
                        });
                        return r.createElement(a, {
                            reference: t => {
                                t && this._items.push({
                                    elem: t,
                                    index: o,
                                    value: e
                                })
                            },
                            key: o,
                            onClick: () => this._onSelect(o),
                            className: n
                        }, e.elem)
                    }))
                }
                _onSelect(e) {
                    this.props.onSelect && this.props.onSelect(e, this._items[e].value)
                }
                _scrollToItem(e) {
                    e.elem.scrollIntoView({
                        block: "center"
                    })
                }
            }
            c.defaultProps = {
                shouldScrollIfNotVisible: !0
            }
        },
        18182: (e, t, o) => {
            "use strict";
            o.d(t, {
                MatchMedia: () => i
            });
            var r = o(50959);
            class i extends r.PureComponent {
                constructor(e) {
                    super(e), this._handleChange = () => {
                        this.forceUpdate()
                    }, this.state = {
                        query: window.matchMedia(this.props.rule)
                    }
                }
                componentDidMount() {
                    this._subscribe(this.state.query)
                }
                componentDidUpdate(e, t) {
                    this.state.query !== t.query && (this._unsubscribe(t.query), this._subscribe(this.state.query))
                }
                componentWillUnmount() {
                    this._unsubscribe(this.state.query)
                }
                render() {
                    return this.props.children(this.state.query.matches)
                }
                static getDerivedStateFromProps(e, t) {
                    return e.rule !== t.query.media ? {
                        query: window.matchMedia(e.rule)
                    } : null
                }
                _subscribe(e) {
                    e.addEventListener("change", this._handleChange)
                }
                _unsubscribe(e) {
                    e.removeEventListener("change", this._handleChange)
                }
            }
        },
        100180: (e, t, o) => {
            "use strict";
            o.d(t, {
                makeNavigateable: () => i
            });
            var r = o(50959);

            function i(e) {
                var t;
                return (t = class extends r.PureComponent {
                    constructor(e) {
                        super(e), this._items = this.props.items
                    }
                    componentDidUpdate(e) {
                        if (e.command !== this.props.command && this.props.command) switch (this.props.command.name) {
                            case "next":
                                this._next();
                                break;
                            case "prev":
                                this._prev()
                        }
                        e.items !== this.props.items && (this._items = this.props.items)
                    }
                    render() {
                        return r.createElement(e, { ...this.props
                        }, this.props.children)
                    }
                    _next() {
                        const {
                            selected: e = -1
                        } = this.props, t = e + 1;
                        this._items.length - 1 >= t ? this._navigateTo(t) : this._navigateTo(0)
                    }
                    _prev() {
                        const {
                            selected: e = -1
                        } = this.props, t = e - 1, o = this._items.length - 1;
                        0 <= t ? this._navigateTo(t) : this._navigateTo(o)
                    }
                    _navigateTo(e) {
                        this.props.onNavigate && this.props.onNavigate(e, this._items[e])
                    }
                }).displayName = "Navigateable Component", t
            }
        },
        368337: (e, t, o) => {
            "use strict";
            o.d(t, {
                makeOverlapable: () => n
            });
            var r = o(50959),
                i = o(707533);

            function n(e, t) {
                return class extends r.PureComponent {
                    render() {
                        const {
                            isOpened: o,
                            root: n
                        } = this.props;
                        if (!o) return null;
                        const l = r.createElement(e, { ...this.props,
                            ref: this.props.componentRef,
                            zIndex: 150
                        });
                        return "parent" === n ? l : r.createElement(i.Portal, {
                            shouldTrapFocus: t
                        }, l)
                    }
                }
            }
        },
        707533: (e, t, o) => {
            "use strict";
            o.d(t, {
                Portal: () => r.Portal,
                PortalContext: () => r.PortalContext
            });
            var r = o(910958)
        },
        150881: (e, t, o) => {
            "use strict";
            o.d(t, {
                TouchScrollContainer: () => c
            });
            var r = o(50959),
                i = o(259142),
                n = o(650151),
                l = o(638456);
            const s = CSS.supports("overscroll-behavior", "none");
            let a = 0;
            const c = (0, r.forwardRef)(((e, t) => {
                const {
                    children: o,
                    ...n
                } = e, c = (0, r.useRef)(null);
                return (0, r.useImperativeHandle)(t, (() => c.current)), (0, r.useLayoutEffect)((() => {
                    if (l.CheckMobile.iOS()) return a++, null !== c.current && (s ? 1 === a && (document.body.style.overscrollBehavior = "none") : (0, i.disableBodyScroll)(c.current, {
                        allowTouchMove: d(c)
                    })), () => {
                        a--, null !== c.current && (s ? 0 === a && (document.body.style.overscrollBehavior = "") : (0, i.enableBodyScroll)(c.current))
                    }
                }), []), r.createElement("div", {
                    ref: c,
                    ...n
                }, o)
            }));

            function d(e) {
                return t => {
                    const o = (0, n.ensureNotNull)(e.current),
                        r = document.activeElement;
                    return !o.contains(t) || null !== r && o.contains(r) && r.contains(t)
                }
            }
        },
        650133: e => {
            e.exports = {
                modeTitle: "modeTitle-jsT3S4MA",
                modeTitleActive: "modeTitleActive-jsT3S4MA",
                switcherContainer: "switcherContainer-jsT3S4MA"
            }
        },
        130969: e => {
            e.exports = {
                link: "link-UIQpLLNs"
            }
        },
        606550: (e, t, o) => {
            "use strict";
            t.operators = {
                less: o.i18next(null, void 0, o(351755)),
                eless: o.i18next(null, void 0, o(471751)),
                greater: o.i18next(null, void 0, o(24933)),
                egreater: o.i18next(null, void 0, o(159393)),
                crosses: o.i18next(null, void 0, o(137933)),
                crosses_above: o.i18next(null, void 0, o(4478)),
                crosses_below: o.i18next(null, void 0, o(314942)),
                in_range: o.i18next(null, void 0, o(583075)),
                not_in_range: o.i18next(null, void 0, o(591176)),
                equal: o.i18next(null, void 0, o(319011)),
                nequal: o.i18next(null, void 0, o(809621))
            }
        },
        343693: (e, t, o) => {
            "use strict";
            o.d(t, {
                getBackendUrl: () => i
            });
            const r = () => window.SCREENER_HOST || "https://scanner.tradingview.com";

            function i(e, t = e) {
                return Array.isArray(e) ? e.length > 1 ? `${r()}/global/` : `${r()}/${t[0]}/` : `${r()}/${t}/`
            }
        },
        95419: (e, t, o) => {
            "use strict";
            o.d(t, {
                getScreenerIntervals: () => i
            });
            var r = o(444372);

            function i() {
                return [{
                    id: "1m",
                    title: r.t(null, {
                        plural: "{number} minutes",
                        count: 1,
                        replace: {
                            number: String(1)
                        }
                    }, o(532547)),
                    shortTitle: `1<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(768430))}</sup>`,
                    value: 1
                }, {
                    id: "5m",
                    title: r.t(null, {
                        plural: "{number} minutes",
                        count: 5,
                        replace: {
                            number: String(5)
                        }
                    }, o(532547)),
                    shortTitle: `5<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(768430))}</sup>`,
                    value: 5
                }, {
                    id: "15m",
                    title: r.t(null, {
                        plural: "{number} minutes",
                        count: 15,
                        replace: {
                            number: String(15)
                        }
                    }, o(532547)),
                    shortTitle: `15<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(768430))}</sup>`,
                    value: 15
                }, {
                    id: "30m",
                    title: r.t(null, {
                        plural: "{number} minutes",
                        count: 30,
                        replace: {
                            number: String(30)
                        }
                    }, o(532547)),
                    shortTitle: `30<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(768430))}</sup>`,
                    value: 30
                }, {
                    id: "1h",
                    title: r.t(null, {
                        plural: "{number} hours",
                        count: 1,
                        replace: {
                            number: String(1)
                        }
                    }, o(844646)),
                    shortTitle: `1<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(438048))}</sup>`,
                    value: 60
                }, {
                    id: "2h",
                    title: r.t(null, {
                        plural: "{number} hours",
                        count: 2,
                        replace: {
                            number: String(2)
                        }
                    }, o(844646)),
                    shortTitle: `2<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(438048))}</sup>`,
                    value: 120
                }, {
                    id: "4h",
                    title: r.t(null, {
                        plural: "{number} hours",
                        count: 4,
                        replace: {
                            number: String(4)
                        }
                    }, o(844646)),
                    shortTitle: `4<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(438048))}</sup>`,
                    value: 240
                }, {
                    id: "1D",
                    title: r.t(null, {
                        plural: "{number} days",
                        count: 1,
                        replace: {
                            number: String(1)
                        }
                    }, o(839501)),
                    shortTitle: `1<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(38691))}</sup>`,
                    value: null
                }, {
                    id: "1W",
                    title: r.t(null, {
                        plural: "{number} weeks",
                        count: 1,
                        replace: {
                            number: String(1)
                        }
                    }, o(718396)),
                    shortTitle: `1<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(307408))}</sup>`,
                    value: "1W"
                }, {
                    id: "1M",
                    title: r.t(null, {
                        plural: "{number} months",
                        count: 1,
                        replace: {
                            number: String(1)
                        }
                    }, o(277186)),
                    shortTitle: `1<sup class="tv-screener-toolbar__interval-sup">${r.t(null,{context:"interval_short"},o(977995))}</sup>`,
                    value: "1M"
                }]
            }
        },
        368270: (e, t, o) => {
            "use strict";
            o.d(t, {
                mutateSimpleDate: () => l
            });
            var r = o(150335),
                i = o(608571),
                n = o(532442);

            function l(e) {
                return e && (0, r.isNumber)(e) ? i.dateFormatFunctions["yyyy-MM-dd"]((0, n.getDateFromYYYYMMDD)(e), !0) : "—"
            }
        },
        779e3: (e, t, o) => {
            "use strict";

            function r(e) {
                return {
                    standalone: Boolean(e.standalone),
                    originalStandalone: Boolean(e.originalStandalone),
                    onWidget: Boolean(e.onWidget)
                }
            }

            function i(e) {
                const t = r(e);
                return t.standalone && t.originalStandalone && !t.onWidget
            }

            function n(e) {
                const t = r(e);
                return t.standalone && !t.originalStandalone && !t.onWidget
            }

            function l(e) {
                const t = r(e);
                return !t.standalone && t.originalStandalone && !t.onWidget
            }

            function s(e) {
                return r(e).onWidget
            }

            function a(e) {
                return i(e) ? "screener" : n(e) ? "market" : l(e) ? "chart" : "widget"
            }
            o.d(t, {
                getScreenerPage: () => a,
                isChartPage: () => l,
                isExternalWidget: () => s,
                isMarketPage: () => n,
                isScreenerPage: () => i
            })
        },
        957931: (e, t, o) => {
            "use strict";
            var r;
            o.d(t, {
                    UserActionState: () => r
                }),
                function(e) {
                    e.Click = "clicked", e.ApplyFilters = "filters_applied", e.Type = "typed", e.Slide = "slided", e.Drag = "drag"
                }(r || (r = {}))
        },
        990266: (e, t, o) => {
            "use strict";
            o.d(t, {
                DispatchContextMenuActionEvent: () => i
            });
            var r = o(957931);
            class i {
                constructor(e, t, o) {
                    this.event = "context_menu_action", this.state = r.UserActionState.Click, this.source = e, this.value = o.toString(), this.location = t
                }
            }
        },
        508822: (e, t, o) => {
            "use strict";
            o.d(t, {
                ChangeMarketEvent: () => r,
                ChangeMarketSelectionModeEvent: () => i
            });
            class r {
                constructor(e) {
                    this.event = "change_market", this.source = "market_selector", this.location = "toolbar", this.state = "", this.value = e
                }
            }
            class i {
                constructor(e) {
                    this.event = "change_market_selection_mode", this.source = "market_selection_mode_switch", this.location = "market_dialog", this.state = "", this.value = e
                }
            }
        },
        518643: (e, t, o) => {
            "use strict";
            o.d(t, {
                getColumnSetNameForSnowPlow: () => c,
                getFilterSetNameForSnowPlow: () => d,
                getSnowPlowRefreshInterval: () => a,
                initScreenerInstance: () => l,
                sendSnowPlowData: () => s
            });
            var r = o(776734),
                i = o(779e3);
            let n;

            function l(e) {
                n = e
            }

            function s(e) {
                let t = "",
                    o = "";
                n && (t = (0, i.getScreenerPage)(n.screenerBridge), o = n.screenerType);
                (!n || !(0, i.isExternalWidget)(n.screenerBridge)) && (0, r.getTracker)().then((r => {
                    r && r.trackScreenerHighLevel(e, o, t)
                }))
            }

            function a(e) {
                return 1 === e ? "auto" : -1 === e ? "manual" : `${e}`
            }

            function c(e) {
                return n.defaultFieldSets.find((t => t.id === e)) ? e : "custom"
            }

            function d(e) {
                return n.defaultFilterSets.find((t => t.id === e)) ? e : "custom"
            }
        },
        554620: (e, t, o) => {
            "use strict";
            o.d(t, {
                getDefaultMarketForLocale: () => _,
                getDefaultStockMarket: () => m,
                getExchangesByMarkets: () => k,
                getMarketFieldValuesByScreenerType: () => w,
                getMarketsByScreenerType: () => v,
                getUnavailableWidgetExchangesMap: () => M,
                getUnavailableWidgetMarkets: () => T,
                marketFilterValues: () => C
            });
            var r = o(688706),
                i = o(85436);
            const n = o(158841),
                l = o(320880),
                s = {},
                a = new Map([
                    ["uae", () => o.i18next(null, void 0, o(879479))]
                ]);
            for (const e of l) {
                const t = n[e];
                if (t && t.screenerName) {
                    const o = a.has(t.screenerName) ? a.get(t.screenerName) : () => (0, r.triesTranslateCountrieName)(t.title);
                    s[t.screenerName] = {
                        flag: e,
                        get title() {
                            return o()
                        },
                        stocks: t.exchangesStocks || [],
                        timezone: t.screenerTimezone,
                        group: t.group,
                        country: e
                    }
                }
            }
            const c = o(161379),
                d = {
                    forex: {
                        icon: `<span class="tv-screener-market-select__item-forex">${o(890756)}</span>`,
                        get title() {
                            return o.i18next(null, void 0, o(442370))
                        },
                        stocks: []
                    }
                },
                u = {
                    crypto: {
                        icon: `<span class="tv-screener-market-select__item-bitcoin">${c}</span>`,
                        get title() {
                            return o.i18next(null, void 0, o(322929))
                        },
                        stocks: []
                    }
                },
                h = "america",
                p = "forex",
                g = "crypto";

            function _(e, t = "stock") {
                return "forex" === t ? p : "crypto" === t ? g : (0, i.getMarketByLocale)(e)
            }

            function m() {
                return h
            }

            function v(e) {
                return "stock" === e ? s : "forex" === e ? d : "crypto" === e ? u : s
            }
            const f = {
                    america: {
                        market_cap_basic: [5e7, 3e8, 2e9, 1e10, 5e10, 1e11, 2e12],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        average_volume_30d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        average_volume_60d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        average_volume_90d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        relative_volume_10d_calc: [0, 5, 10, 15, 20, 50, 75, 100],
                        premarket_volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        postmarket_volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        change_abs: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        change: [-50, -20, -10, 0, 10, 20, 50],
                        open: [10, 20, 50, 100],
                        close: [10, 20, 50, 100],
                        high: [10, 20, 50, 100],
                        low: [10, 20, 50, 100],
                        gap: [-50, -20, -10, 0, 10, 20, 50],
                        price_earnings_ttm: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
                        price_earnings_to_growth_ttm: [0, 1, 2, 3],
                        price_sales_ratio: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
                        return_on_assets: [-50, -30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30, 50],
                        return_on_equity: [-50, -30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30, 50],
                        debt_to_equity: [.1, .2, .3, .4, .5, .6, .7, .8, .9, 1],
                        current_ratio: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
                        quick_ratio: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
                        price_book_fq: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        price_book_ratio: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        price_free_cash_flow_ttm: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100],
                        beta_1_year: [-2, -1.5, -1, -.5, 0, .5, 1, 1.5, 2],
                        operating_margin: [-50, -20, -10, 0, 10, 20, 50],
                        earnings_per_share_basic_ttm: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        ebitda: [5e5, 1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 2e9, 5e9, 1e10, 25e9, 5e10],
                        change_from_open: [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.W": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.1M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.3M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.6M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.Y": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.YTD": [-50, -20, -10, 0, 10, 20, 50],
                        "Volatility.W": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.M": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.D": [0, 5, 10, 15, 20, 30, 50, 70],
                        ADX: [10, 20, 30, 40, 50, 60, 70, 80, 90],
                        ATR: [.25, .5, .75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                        Mom: [-30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30],
                        goodwill: [5e7, 3e8, 2e9, 1e10, 2e11],
                        net_debt: [-2e11, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        total_debt: [5e7, 3e8, 2e9, 1e10, 2e11],
                        revenue_per_employee: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        return_on_invested_capital: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        after_tax_margin: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        pre_tax_margin: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        gross_margin: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        dividends_paid: [-2e11, -1e10, -2e9, -3e8, -5e7, 0],
                        dividend_yield_recent: [0, 5, 10, 15, 20, 25, 50, 100],
                        basic_eps_net_income: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        net_income: [-5e10, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        gross_profit: [-2e11, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        gross_profit_fq: [-2e11, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        number_of_shareholders: [100, 500, 1e3, 1e4, 1e5, 1e6],
                        float_shares_outstanding: [5e7, 3e8, 2e9, 1e10, 2e11],
                        total_shares_outstanding_fundamental: [5e7, 3e8, 2e9, 1e10, 2e11],
                        total_assets: [5e7, 3e8, 2e9, 1e10, 2e11],
                        total_current_assets: [5e7, 3e8, 2e9, 1e10, 2e11],
                        total_revenue: [0, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11],
                        total_liabilities_fy: [5e7, 3e8, 2e9, 1e10, 2e11],
                        total_liabilities_fq: [5e7, 3e8, 2e9, 1e10, 2e11],
                        earnings_per_share_diluted_ttm: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        earnings_per_share_forecast_next_fq: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        earnings_per_share_fq: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        enterprise_value_ebitda_ttm: [-5e3, -1e3, 0, 1e3, 5e3],
                        enterprise_value_fq: [-2e11, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        eps_surprise_fq: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        eps_surprise_percent_fq: [-30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30],
                        price_revenue_ttm: [0, 5, 10, 50, 100, 1e3, 5e3, 1e4],
                        number_of_employees: [100, 500, 1e3, 1e4, 1e5, 1e6],
                        last_annual_eps: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        last_annual_revenue: [5e7, 3e8, 2e9, 1e10, 2e11],
                        CCI20: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        ChaikinMoneyFlow: [-1, -.9, -.8, -.7, -.6, -.5, -.4, -.3, -.2, -.1, 0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1],
                        MoneyFlow: [0, 5, 10, 15, 25, 50, 100],
                        "Value.Traded": [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 5e8, 75e7]
                    },
                    uk: {
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8],
                        open: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        close: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        high: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        low: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        current_ratio: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 75, 100],
                        total_shares_outstanding_fundamental: [5e6, 1e7, 5e7, 3e8, 2e9, 1e10, 5e10, 1e11],
                        dividends_paid: [-2e11, -15e10, -5e10, -1e10, -2e9, -3e8, -1e8, -5e7, 0],
                        gross_profit: [-1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11]
                    },
                    india: {
                        market_cap_basic: [1e7, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11, 1e12, 2e12],
                        open: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        close: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        high: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        low: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4],
                        quick_ratio: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 100, 500],
                        change_from_open: [-20, -10, 0, 10, 20, 50],
                        revenue_per_employee: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 3e8, 5e8],
                        dividends_paid: [-5e10, -1e10, -2e9, -3e8, -1e8, -5e7, 0],
                        gross_profit: [-1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        total_shares_outstanding_fundamental: [5e7, 3e8, 2e9, 5e9, 1e10],
                        number_of_employees: [100, 500, 1e3, 1e4, 1e5, 2e5]
                    },
                    spain: {
                        market_cap_basic: [1e7, 3e7, 5e7, 1e8, 3e8, 5e8, 1e9, 1e10, 5e10],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7],
                        relative_volume_10d_calc: [0, 1, 2, 3, 4, 5, 10],
                        change: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        gap: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        quick_ratio: [0, 1, 2, 3, 4, 5, 10],
                        ebitda: [5e5, 1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 2e9, 5e9, 1e10, 15e9],
                        "Volatility.W": [0, 5, 10, 15, 20],
                        "Volatility.M": [0, 5, 10, 15, 20],
                        "Volatility.D": [0, 5, 10, 15, 20],
                        Mom: [-15, -10, -5, 0, 5, 10, 15],
                        goodwill: [5e7, 3e8, 2e9, 1e10, 25e9],
                        revenue_per_employee: [1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7],
                        dividends_paid: [-5e9, -2e9, -3e8, -1e8, -5e7, 0],
                        gross_profit: [-2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e10],
                        price_revenue_ttm: [0, 5, 10, 50, 100]
                    },
                    russia: {
                        market_cap_basic: [1e7, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11, 1e12, 2e12],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 25e7, 5e8, 1e9],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 25e7, 5e8, 1e9],
                        relative_volume_10d_calc: [0, 1, 2, 3, 4, 5, 10, 15, 20, 50],
                        change: [-30, -20, -15, -10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        open: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        close: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        high: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        low: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        gap: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        quick_ratio: [0, 1, 2, 3, 4, 5, 10, 15, 20],
                        price_free_cash_flow_ttm: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
                        change_from_open: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        "Volatility.W": [0, 5, 10, 15, 20, 30, 50],
                        "Volatility.M": [0, 5, 10, 15, 20, 30, 50],
                        "Volatility.D": [0, 5, 10, 15, 20, 30, 50],
                        goodwill: [1e7, 5e7, 3e8, 2e9, 1e10, 1e11],
                        revenue_per_employee: [1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 3e7],
                        dividends_paid: [-15e10, -5e10, -1e10, -2e9, -3e8, -1e8, -5e7, 0],
                        gross_profit: [-1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e11],
                        price_revenue_ttm: [0, 5, 10, 50, 100],
                        number_of_employees: [100, 500, 1e3, 1e4, 1e5, 5e5],
                        last_annual_eps: [-100, -50, -20, -10, 0, 10, 20, 50, 100, 500, 1e3]
                    },
                    australia: {
                        market_cap_basic: [5e7, 3e8, 2e9, 1e10, 5e10, 1e11, 15e10],
                        earnings_per_share_basic_ttm: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        ebitda: [5e5, 1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 2e9, 5e9, 1e10, 2e10],
                        dividends_paid: [-5e9, -2e9, -3e8, -5e7, 0]
                    },
                    brazil: {
                        market_cap_basic: [1e7, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11, 1e12],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7],
                        relative_volume_10d_calc: [0, 1, 2, 3, 4, 5, 10, 15, 20, 50],
                        open: [10, 20, 50, 100, 200, 500, 1e3],
                        close: [10, 20, 50, 100, 200, 500, 1e3],
                        high: [10, 20, 50, 100, 200, 500, 1e3],
                        low: [10, 20, 50, 100, 200, 500, 1e3],
                        earnings_per_share_basic_ttm: [-50, -20, -10, 0, 10, 20, 50],
                        change_from_open: [-20, -10, 0, 10, 20],
                        "Volatility.W": [0, 5, 10, 15, 20],
                        "Volatility.M": [0, 5, 10, 15, 20],
                        goodwill: [5e7, 3e8, 2e9, 1e10],
                        revenue_per_employee: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6],
                        dividends_paid: [-1e10, -2e9, -3e8, -1e8, -5e7, 0],
                        net_income: [-2e10, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 1e10, 2e10],
                        gross_profit: [-1e8, -5e7, 5e7, 3e8, 2e9, 1e10, 1e11],
                        total_shares_outstanding_fundamental: [5e7, 3e8, 2e9, 5e9, 1e10],
                        total_current_assets: [5e7, 3e8, 2e9, 1e10, 1e11],
                        total_revenue: [0, 5e7, 3e8, 2e9, 1e10, 2e11],
                        price_revenue_ttm: [0, 5, 10, 50, 100, 1e3],
                        number_of_employees: [100, 500, 1e3, 1e4, 1e5],
                        last_annual_eps: [-100, -50, -20, -10, 0, 10, 20]
                    },
                    japan: {
                        market_cap_basic: [1e7, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11, 1e12, 2e12, 5e12],
                        price_revenue_ttm: [0, 5, 10, 50, 100],
                        relative_volume_10d_calc: [0, 5, 10, 15, 20, 50],
                        change: [-30, -20, -10, 0, 10, 20, 30],
                        open: [10, 20, 50, 100, 200, 500, 1e3, 1e4, 1e5],
                        close: [10, 20, 50, 100, 200, 500, 1e3, 1e4, 1e5],
                        high: [10, 20, 50, 100, 200, 500, 1e3, 1e4, 1e5],
                        low: [10, 20, 50, 100, 200, 500, 1e3, 1e4, 1e5],
                        gap: [-20, -10, 0, 10, 20],
                        ebitda: [5e5, 1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 2e9, 5e9, 1e10, 25e9, 5e10, 1e11, 2e11, 5e11],
                        change_from_open: [-20, -10, -5, 0, 5, 10, 20],
                        "Volatility.W": [0, 5, 10, 15, 20, 30],
                        "Volatility.M": [0, 5, 10, 15, 20, 30],
                        "Volatility.D": [0, 5, 10, 15, 20, 30],
                        revenue_per_employee: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 5e7]
                    },
                    newzealand: {
                        market_cap_basic: [5e7, 3e8, 2e9, 1e10, 5e10, 1e11],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7],
                        relative_volume_10d_calc: [0, 1, 2, 3, 4, 5, 10, 15],
                        open: [5, 10, 20, 50],
                        close: [5, 10, 20, 50],
                        high: [5, 10, 20, 50],
                        low: [5, 10, 20, 50],
                        current_ratio: [0, 5, 10, 15, 20, 25],
                        quick_ratio: [0, 5, 10, 15, 20, 25],
                        earnings_per_share_basic_ttm: [-10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10],
                        ebitda: [5e5, 1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 2e9, 5e9, 1e10, 2e10],
                        change_from_open: [-20, -15, -10, -5, 0, 5, 10, 15, 20],
                        "Volatility.W": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.M": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.D": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        ATR: [.25, .5, .75, 1, 1.5, 2],
                        Mom: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        goodwill: [25e6, 5e7, 1e8, 25e7, 5e8, 2e9],
                        revenue_per_employee: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6],
                        dividends_paid: [-5e9, -2e9, -3e8, -5e7, 0],
                        basic_eps_net_income: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        net_income: [-5e10, -1e10, -2e9, -3e8, -5e7, 5e7, 3e8, 2e9, 5e9],
                        gross_profit: [0, 25e6, 5e7, 25e7, 5e8, 2e9, 1e10],
                        total_shares_outstanding_fundamental: [5e7, 3e8, 2e9, 1e10],
                        total_current_assets: [5e7, 3e8, 2e9, 1e10],
                        total_revenue: [0, 5e7, 3e8, 2e9, 1e10, 25e9],
                        earnings_per_share_diluted_ttm: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        earnings_per_share_forecast_next_fq: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        earnings_per_share_fq: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        price_revenue_ttm: [0, 5, 10, 50, 100],
                        number_of_employees: [100, 500, 1e3, 1e4, 5e4],
                        last_annual_eps: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5],
                        "Value.Traded": [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7]
                    },
                    turkey: {
                        market_cap_basic: [5e6, 1e7, 5e7, 3e8, 2e9, 1e10, 3e10, 5e10],
                        relative_volume_10d_calc: [0, 1, 2, 3, 4, 5, 10, 15],
                        change: [-20, -15, -10, -5, 0, 5, 10, 15, 20],
                        gap: [-20, -10, -5, 0, 5, 10, 20],
                        "Volatility.W": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.M": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.D": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Value.Traded": [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7]
                    },
                    switzerland: {
                        volume: [5e4, 1e5, 25e4, 5e5, 75e4, 1e6, 2e6, 5e6],
                        average_volume_10d_calc: [5e4, 1e5, 25e4, 5e5, 75e4, 1e6, 2e6, 5e6],
                        change: [-20, -15, -10, -5, 0, 5, 10, 15, 20]
                    },
                    hongkong: {
                        market_cap_basic: [5e7, 3e8, 2e9, 1e10, 5e10, 1e11, 2e11, 25e10, 5e11, 75e10, 1e12],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 25e7],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8, 25e7]
                    },
                    taiwan: {
                        change: [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        "Volatility.W": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.M": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        "Volatility.D": [0, 1, 2, 3, 4, 5, 10, 15, 20, 30]
                    },
                    netherlands: {},
                    belgium: {},
                    portugal: {},
                    france: {},
                    mexico: {
                        market_cap_basic: [1e7, 5e7, 3e8, 2e9, 1e10, 2e11, 5e11, 1e12, 2e12],
                        change: [-30, -20, -15, -10, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 10, 15, 20, 30],
                        open: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        close: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        high: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3],
                        low: [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3]
                    },
                    canada: {
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7]
                    },
                    colombia: {},
                    uae: {},
                    nigeria: {},
                    singapore: {},
                    germany: {
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 25e6]
                    },
                    pakistan: {},
                    peru: {},
                    poland: {
                        volume: [5e4, 1e5, 2e5, 5e5, 75e4, 1e6, 2e6]
                    },
                    italy: {},
                    argentina: {
                        volume: [5e4, 1e5, 2e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7]
                    },
                    israel: {},
                    ireland: {},
                    egypt: {},
                    srilanka: {},
                    serbia: {},
                    chile: {},
                    china: {},
                    malaysia: {},
                    morocco: {},
                    ksa: {},
                    bahrain: {},
                    qatar: {},
                    indonesia: {},
                    finland: {},
                    iceland: {},
                    denmark: {},
                    romania: {},
                    hungary: {},
                    sweden: {},
                    slovakia: {},
                    lithuania: {},
                    luxembourg: {},
                    estonia: {},
                    latvia: {},
                    vietnam: {},
                    rsa: {},
                    thailand: {},
                    tunisia: {},
                    korea: {},
                    kenya: {},
                    kuwait: {},
                    norway: {},
                    philippines: {},
                    greece: {},
                    venezuela: {},
                    cyprus: {},
                    bangladesh: {},
                    austria: {},
                    czech: {}
                },
                y = {
                    forex: {
                        change_abs: [-50, -20, -10, 0, 10, 20, 50],
                        change: [-5, -1, -.5, -.4, -.3, -.2, -.1, 0, -.1, .2, .3, .4, .5, 1, 5],
                        bid: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        ask: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        open: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        close: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        high: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        low: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        change_from_open: [-5, -2.5, -1, -.5, -.4, -.3, -.2, -.1, 0, -.1, .2, .3, .4, .5, 1, 2.5, 5],
                        "Perf.W": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.1M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.3M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.6M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.Y": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.YTD": [-50, -20, -10, 0, 10, 20, 50],
                        "Volatility.W": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.M": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.D": [0, 5, 10, 15, 20, 30, 50, 70],
                        ADX: [10, 20, 30, 40, 50, 60, 70, 80, 90],
                        ATR: [.25, .5, .75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                        Mom: [-30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30],
                        CCI20: [-100, -50, -20, -10, 0, 10, 20, 50, 100]
                    }
                },
                b = {
                    crypto: {
                        market_cap_calc: [1e4, 1e5, 5e5, 1e6, 1e7, 3e8, 2e9, 1e10, 5e10, 1e11],
                        market_cap_diluted_calc: [1e4, 1e5, 5e5, 1e6, 1e7, 3e8, 2e9, 1e10, 5e10, 1e11],
                        total_shares_outstanding: [1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 5e9, 1e10, 5e10, 1e11],
                        total_shares_diluted: [1e6, 5e6, 1e7, 5e7, 1e8, 5e8, 1e9, 5e9, 1e10, 5e10, 1e11],
                        total_value_traded: [1e4, 1e5, 5e5, 1e6, 1e7, 3e8, 2e9, 1e10, 5e10],
                        volume: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7],
                        average_volume_10d_calc: [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 3e8, 5e8, 2e9],
                        relative_volume_10d_calc: [0, .5, 1, 1.5, 2, 2.5, 5],
                        change_abs: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        change: [-50, -20, -10, 0, 10, 20, 50],
                        bid: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        ask: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        open: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        close: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        high: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        low: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        change_from_open: [-10, -5, -4, -3, -2, -1, -.5, 0, .5, 1, 2, 3, 4, 5, 10],
                        "Perf.W": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.1M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.3M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.6M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.Y": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.YTD": [-50, -20, -10, 0, 10, 20, 50],
                        "Volatility.W": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.M": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.D": [0, 5, 10, 15, 20, 30, 50, 70],
                        ADX: [10, 20, 30, 40, 50, 60, 70, 80, 90],
                        ATR: [.25, .5, .75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                        Mom: [-30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30],
                        CCI20: [-100, -50, -20, -10, 0, 10, 20, 50, 100],
                        "24h_vol|5": [5e4, 1e5, 5e5, 75e4, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7]
                    }
                },
                S = {
                    cfd: {
                        volume: [1e3, 5e3, 1e4, 5e4, 1e5],
                        average_volume_10d_calc: [5e3, 1e4, 5e4, 1e5, 1e6, 1e7, 1e8, 1e9],
                        relative_volume_10d_calc: [0, .1, .2, .3, .4, .5, .6, .7, .8, .9, 1],
                        change_abs: [-50, -20, -10, 0, 10, 20, 50],
                        change: [-5, -1, -.5, -.4, -.3, -.2, -.1, 0, -.1, .2, .3, .4, .5, 1, 5],
                        bid: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        ask: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        open: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        close: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        high: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        low: [5, 10, 20, 50, 100, 500, 1e3, 5e3],
                        change_from_open: [-5, -4, -3, -2, -1, -.5, 0, .5, 1, 2, 3, 4, 5],
                        "Perf.W": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.1M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.3M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.6M": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.Y": [-50, -20, -10, 0, 10, 20, 50],
                        "Perf.YTD": [-50, -20, -10, 0, 10, 20, 50],
                        "Volatility.W": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.M": [0, 5, 10, 15, 20, 30, 50, 70],
                        "Volatility.D": [0, 5, 10, 15, 20, 30, 50, 70],
                        ADX: [10, 20, 30, 40, 50, 60, 70, 80, 90],
                        ATR: [.25, .5, .75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                        Mom: [-30, -20, -15, -10, -5, 0, 5, 10, 15, 20, 30],
                        CCI20: [-100, -50, -20, -10, 0, 10, 20, 50, 100]
                    }
                };

            function w(e) {
                switch (e) {
                    case "stock":
                    case "futures":
                        return f;
                    case "forex":
                        return y;
                    case "crypto":
                    case "crypto_mkt":
                        return b;
                    case "cfd":
                        return S
                }
                return f
            }
            const C = {
                america: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: 1
                        }
                    },
                    earnings_this_week: {
                        get earnings_release_next_date() {
                            return o.i18next(null, void 0, o(847228))
                        }
                    }
                },
                uk: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                india: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: 2
                        }
                    }
                },
                spain: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .1
                        }
                    }
                },
                russia: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                australia: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    }
                },
                brazil: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                japan: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                newzealand: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .2
                        }
                    }
                },
                turkey: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .2
                        }
                    }
                },
                switzerland: {
                    top_gainers: {
                        close: [.1, 1e4]
                    },
                    top_losers: {
                        close: [.1, 1e4]
                    }
                },
                hongkong: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                taiwan: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                netherlands: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                belgium: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                portugal: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                france: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                mexico: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                canada: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                singapore: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                germany: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    }
                },
                poland: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                israel: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                italy: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .5
                        }
                    }
                },
                argentina: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    },
                    unusual_volume: {
                        relative_volume_10d_calc: {
                            operator: "greater",
                            value: .2
                        }
                    }
                },
                forex: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    },
                    most_capitalized: null,
                    earnings_this_week: null,
                    volume_leaders: null,
                    most_volatile: {
                        "Volatility.D": {
                            operator: "greater",
                            value: 1
                        }
                    },
                    unusual_volume: null,
                    high_dividend: null
                },
                crypto: {
                    top_gainers: {
                        close: null
                    },
                    top_losers: {
                        close: null
                    },
                    most_capitalized: null,
                    earnings_this_week: null,
                    volume_leaders: null,
                    most_volatile: {
                        "Volatility.D": {
                            operator: "greater",
                            value: 1
                        }
                    },
                    unusual_volume: null,
                    high_dividend: null
                },
                china: {
                    top_gainers: {
                        close: [2, 1e4]
                    },
                    top_losers: {
                        close: [2, 1e4]
                    }
                },
                chile: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    }
                },
                bahrain: {
                    top_gainers: {
                        close: [.01, 1e4]
                    },
                    top_losers: {
                        close: [.01, 1e4]
                    }
                },
                malaysia: {
                    top_gainers: {
                        close: [.01, 1e4]
                    },
                    top_losers: {
                        close: [.01, 1e4]
                    }
                },
                serbia: {
                    top_gainers: {
                        close: [.1, 1e4]
                    },
                    top_losers: {
                        close: [.1, 1e4]
                    }
                },
                ksa: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    }
                },
                egypt: {
                    top_gainers: {
                        close: [1, 1e4]
                    },
                    top_losers: {
                        close: [1, 1e4]
                    }
                }
            };

            function k(e) {
                return e.reduce(((e, t) => e.concat(function(e) {
                    return s[e] && s[e].stocks || []
                }(t))), [])
            }
            const x = ["uk", "luxembourg", "norway", "slovakia", "sweden", "philippines", "korea"];

            function T() {
                return x
            }
            const F = {
                india: ["NSE"]
            };

            function M() {
                return F
            }
        },
        696788: (e, t, o) => {
            "use strict";
            o.d(t, {
                SIGNAL: () => n,
                generateRecommendsRequest: () => u,
                getRecommendsRange: () => c,
                signalComputationFunctions: () => s,
                signalDisplayFunctions: () => a
            });
            var r = o(536794),
                i = o(444372);
            const n = {
                    STRONG_BUY: {
                        key: "Strong Buy",
                        get title() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(632309))
                        },
                        get shortTitle() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(632309))
                        },
                        cssClass: "tv-screener-table__signal--strong-buy"
                    },
                    BUY: {
                        key: "Buy",
                        get title() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(280903))
                        },
                        get shortTitle() {
                            return i.t(null, {
                                context: "first_letter_of_Buy"
                            }, o(355777))
                        },
                        cssClass: "tv-screener-table__signal--buy"
                    },
                    STRONG_SELL: {
                        key: "Strong Sell",
                        get title() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(488234))
                        },
                        get shortTitle() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(488234))
                        },
                        cssClass: "tv-screener-table__signal--strong-sell"
                    },
                    SELL: {
                        key: "Sell",
                        get title() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(71780))
                        },
                        get shortTitle() {
                            return i.t(null, {
                                context: "first_letter_of_Sell"
                            }, o(992949))
                        },
                        cssClass: "tv-screener-table__signal--sell"
                    },
                    NEUTRAL: {
                        key: "Neutral",
                        get title() {
                            return i.t(null, {
                                context: "screener_rating"
                            }, o(147094))
                        },
                        get shortTitle() {
                            return i.t(null, {
                                context: "first_letter_of_Neutral"
                            }, o(695879))
                        },
                        cssClass: "tv-screener-table__signal--neutral"
                    }
                },
                l = (e, t = !1, o = !1) => {
                    const r = t ? "" : " i-hidden";
                    return o ? `<span title="${e.title}" class="tv-screener-table__signal apply-common-tooltip ${e.cssClass}${r}">${e.shortTitle}</span>` : `<span class="tv-screener-table__signal ${e.cssClass}${r}">${e.title}</span>`
                },
                s = {
                    computeMASignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e < t && (o = n.BUY), e > t && (o = n.SELL), o
                    },
                    computeRSISignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e < 30 && t < e && (o = n.BUY), e > 70 && t > e && (o = n.SELL), o
                    },
                    computeStochSignal: (e, t, o, r) => {
                        let i = n.NEUTRAL;
                        return e < 20 && t < 20 && e > t && o < r && (i = n.BUY), e > 80 && t > 80 && e < t && o > r && (i = n.SELL), i
                    },
                    computeCCI20Signal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e < -100 && e > t && (o = n.BUY), e > 100 && e < t && (o = n.SELL), o
                    },
                    computeADXSignal: (e, t, o, r, i) => {
                        let l = n.NEUTRAL;
                        return e > 20 && r < i && t > o && (l = n.BUY), e > 20 && r > i && t < o && (l = n.SELL), l
                    },
                    computeAOSignal: (e, t, o) => {
                        let r = n.NEUTRAL;
                        return (e > 0 && t < 0 || e > 0 && t > 0 && e > t && o > t) && (r = n.BUY), (e < 0 && t > 0 || e < 0 && t < 0 && e < t && o < t) && (r = n.SELL), r
                    },
                    computeMomSignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e > t && (o = n.BUY), e < t && (o = n.SELL), o
                    },
                    computeMACDSignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e > t && (o = n.BUY), e < t && (o = n.SELL), o
                    },
                    computeBBBuySignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e < t && (o = n.BUY), o
                    },
                    computeBBSellSignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e > t && (o = n.SELL), o
                    },
                    computePSARSignal: (e, t) => {
                        let o = n.NEUTRAL;
                        return e < t && (o = n.BUY), e > t && (o = n.SELL), o
                    },
                    computeRecommendSignal: e => {
                        let t;
                        return e >= -1 && e < -.5 && (t = n.STRONG_SELL), e >= -.5 && e < -.1 && (t = n.SELL), e >= -.1 && e <= .1 && (t = n.NEUTRAL), e > .1 && e <= .5 && (t = n.BUY), e > .5 && e <= 1 && (t = n.STRONG_BUY), t
                    },
                    computeSimpleSignal: e => {
                        let t = n.NEUTRAL;
                        return -1 === e && (t = n.SELL), 1 === e && (t = n.BUY), t
                    }
                },
                a = {
                    processMASignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeMASignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processRSISignal: (e, t, o, r) => {
                        if (null === t) return e;
                        const i = s.computeRSISignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processStochSignal: (e, t, o, r, i, n) => {
                        if (null === t || null === o) return e;
                        const a = s.computeStochSignal(t, o, r, i);
                        return `${e} ${l(a,n.displaySignal,!0)}`
                    },
                    processCCI20Signal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeCCI20Signal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processADXSignal: (e, t, o, r, i, n, a) => {
                        if (null === t || null === o || null === r) return e;
                        const c = s.computeADXSignal(t, o, r, i, n);
                        return `${e} ${l(c,a.displaySignal,!0)}`
                    },
                    processAOSignal: (e, t, o, r, i) => {
                        if (null === t || null === o || null === r) return e;
                        const n = s.computeAOSignal(t, o, r);
                        return `${e} ${l(n,i.displaySignal,!0)}`
                    },
                    processMomSignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeMomSignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processMACDSignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeMACDSignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processBBBuySignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeBBBuySignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processBBSellSignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computeBBSellSignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processPSARSignal: (e, t, o, r) => {
                        if (null === t || null === o) return e;
                        const i = s.computePSARSignal(t, o);
                        return `${e} ${l(i,r.displaySignal,!0)}`
                    },
                    processRecommendSignal: e => {
                        if (null === e || !(0, r.isNumber)(e)) return e;
                        const t = s.computeRecommendSignal(e);
                        return void 0 === t ? e : `${l(t,!0)}`
                    },
                    processSimpleSignal: (e, t, o) => {
                        if (null === t || "&mdash;" === e) return e;
                        const r = s.computeSimpleSignal(t);
                        return `${e} ${l(r,o.displaySignal,!0)}`
                    }
                },
                c = () => [n.STRONG_BUY.title, n.BUY.title, n.NEUTRAL.title, n.SELL.title, n.STRONG_SELL.title],
                d = e => {
                    let t, o;
                    return e === n.STRONG_SELL.title && (t = [-1, -.5], o = -.5), e === n.SELL.title && (t = [-.5, -.1], o = -.1), e === n.NEUTRAL.title && (t = [-.1, .1]), e === n.BUY.title && (t = [.1, .5], o = .1), e === n.STRONG_BUY.title && (t = [.5, 1], o = .5), {
                        right: t,
                        notEqual: o
                    }
                },
                u = (e, t) => {
                    if (Array.isArray(e)) {
                        const o = e.map((e => d(e))),
                            r = [],
                            i = [];
                        for (const e of o) {
                            if (void 0 !== e.notEqual) {
                                o.filter((t => t.notEqual !== e.notEqual && (t.equal === e.notEqual || t.right && (t.right[0] === e.notEqual || t.right[1] === e.notEqual)))).length || r.push({
                                    left: t,
                                    operation: "nequal",
                                    right: e.notEqual
                                })
                            }
                            e.right && i.push({
                                left: t,
                                operation: "in_range",
                                right: e.right
                            }), void 0 !== e.equal && i.push({
                                left: t,
                                operation: "equal",
                                right: e.equal
                            })
                        }
                        return {
                            filter: r,
                            filter2AndPart: i,
                            filter2Flag: !0
                        }
                    }
                    const o = d(e);
                    if (0 === o.equal) return {
                        left: t,
                        operation: "equal",
                        right: 0
                    };
                    const r = [{
                        left: t,
                        operation: "in_range",
                        right: o.right
                    }];
                    return void 0 !== o.notEqual && r.push({
                        left: t,
                        operation: "nequal",
                        right: o.notEqual
                    }), r
                }
        },
        104461: (e, t, o) => {
            "use strict";
            o.d(t, {
                getProductIdFromStockExchange: () => s,
                hasStockScannerExchange: () => l,
                isEmbedUnrestrictedExchange: () => a
            });
            var r = o(158841),
                i = o(772187);
            const n = [];
            for (const e in r) r.hasOwnProperty(e) && r[e].hasOwnProperty("exchangesStocks") && r[e].exchangesStocks.forEach((e => {
                n.push(e)
            }));
            const l = e => (e = {
                OSL: "EURONEXTOSE",
                BCBA: "BYMA",
                AMEX: "NYSE ARCA"
            }[e] || e, n.includes(e));

            function s(e) {
                return i[e] || null
            }

            function a(e) {
                return ["ASX", "ATHEX"].includes(e)
            }
        },
        659771: (e, t, o) => {
            "use strict";
            o.d(t, {
                defaultStockMarket: () => l,
                markets: () => i
            });
            var r = o(554620);
            const i = (n = (0, r.getMarketsByScreenerType)("stock"), Object.entries(n).map((([e, t]) => {
                const o = t.group;
                return {
                    flag: t.flag,
                    get name() {
                        return t.title
                    },
                    desc: t.stocks.join(", "),
                    country: t.country,
                    group: o,
                    value: e
                }
            })));
            var n;
            const l = i.find((e => e.value === (0, r.getDefaultStockMarket)()))
        },
        493239: (e, t, o) => {
            "use strict";
            o.d(t, {
                DECEMBER: () => S,
                FIRST_DAY_OF_WEEK: () => p,
                FRIDAY: () => u,
                JANUARY: () => _,
                JULY: () => f,
                LAST_DAY_OF_WEEK: () => g,
                MARCH: () => m,
                MAY: () => v,
                MONDAY: () => s,
                NOVEMBER: () => b,
                SATURDAY: () => h,
                SEPTEMBER: () => y,
                SUNDAY: () => l,
                THURSDAY: () => d,
                TUESDAY: () => a,
                WEDNESDAY: () => c,
                add_date: () => I,
                add_days_considering_dst: () => R,
                add_minutes: () => O,
                cal_to_utc: () => K,
                clone: () => N,
                days_per_year: () => j,
                get_cal: () => z,
                get_cal_from_unix_timestamp_ms: () => G,
                get_cal_utc: () => X,
                get_day_of_month: () => A,
                get_day_of_week: () => E,
                get_day_of_year: () => P,
                get_days_in_month: () => W,
                get_minutes: () => M,
                get_minutes_from_midnight: () => D,
                get_minutes_with_hours: () => B,
                get_month: () => T,
                get_timezone: () => Y,
                get_year: () => x,
                is_leap_year: () => V,
                millisecondsPerDay: () => k,
                minutesPerDay: () => w,
                minutesPerWeek: () => C,
                set_hms: () => $,
                set_seconds: () => L,
                time_seconds: () => U,
                time_seconds_diff: () => q,
                utc_to_cal: () => H
            });
            var r = o(685182);
            const i = {
                0: 0,
                1: 31,
                2: 59,
                3: 90,
                4: 120,
                5: 151,
                6: 181,
                7: 212,
                8: 243,
                9: 273,
                10: 304,
                11: 334
            };
            class n {
                constructor(e) {
                    this._invalid = !1, this._name = e;
                    let t = r.tzData[e];
                    t || (t = {
                        time: [],
                        offset: []
                    }, this._invalid = !0), t.time.length !== t.offset.length && (t = {
                        time: [],
                        offset: []
                    }, this._invalid = !0);
                    const o = t;
                    if (!o.time_utc) {
                        const e = t.time,
                            r = t.offset,
                            i = e.length,
                            n = new Array(i);
                        for (let t = 0; t < i; t++) e[t] *= 1e3, r[t] *= 1e3, n[t] = e[t] - r[t];
                        o.time_utc = n
                    }
                    this.tz = o
                }
                offset_utc(e) {
                    return n.offset(this.tz.time_utc, this.tz.offset, e)
                }
                offset_loc(e) {
                    return n.offset(this.tz.time, this.tz.offset, e)
                }
                name() {
                    return this._name
                }
                is_valid() {
                    return !this._invalid
                }
                correction_loc(e) {
                    const t = this.tz.time,
                        o = this.tz.offset,
                        r = J(t, e);
                    if (r < 1) return 0;
                    const i = o[r] - o[r - 1];
                    if (i > 0) {
                        if (e - t[r - 1] <= i) return i
                    }
                    return 0
                }
                static offset(e, t, o) {
                    const r = J(e, o);
                    return -1 === r ? 0 : t[r]
                }
            }
            const l = 1,
                s = 2,
                a = 3,
                c = 4,
                d = 5,
                u = 6,
                h = 7,
                p = l,
                g = h,
                _ = 0,
                m = 2,
                v = 4,
                f = 6,
                y = 8,
                b = 10,
                S = 11,
                w = 1440,
                C = 10080,
                k = 864e5;

            function x(e) {
                return e.getUTCFullYear()
            }

            function T(e) {
                return e.getUTCMonth()
            }

            function F(e) {
                return e.getUTCHours()
            }

            function M(e) {
                return e.getUTCMinutes()
            }

            function A(e) {
                return e.getUTCDate()
            }

            function E(e) {
                return e.getUTCDay() + 1
            }

            function P(e) {
                const t = e.getUTCMonth();
                let o = i[t];
                return t > _ + 1 && V(e.getUTCFullYear()) && (o += 1), o + e.getUTCDate()
            }

            function D(e) {
                return 60 * F(e) + M(e)
            }

            function B(e) {
                return D(e)
            }

            function $(e, t, o, r, i, n) {
                e.setUTCHours(t), e.setUTCMinutes(o), e.setUTCSeconds(r), e.setUTCMilliseconds(i), void 0 !== n && function(e, t) {
                    const o = e.getTime(),
                        r = t.correction_loc(o);
                    e.setTime(o + r)
                }(e, n)
            }

            function R(e, t, o) {
                const r = e.offset_utc(t.getTime()),
                    i = N(t);
                I(i, o);
                const n = e.offset_utc(i.getTime());
                return i.setTime(i.getTime() + r - n), i
            }

            function I(e, t) {
                e.setTime(e.getTime() + t * k)
            }

            function O(e, t) {
                e.setTime(e.getTime() + 60 * t * 1e3)
            }

            function L(e, t) {
                const o = 86400,
                    r = t % o < 0 ? -1 : 0,
                    i = Math.trunc(t / o) + r,
                    n = t - i * o,
                    l = Math.trunc(n / 3600),
                    s = Math.trunc(n % 3600 / 60);
                $(e, l, s, n - 3600 * l - 60 * s, 0), I(e, i)
            }

            function N(e) {
                return new Date(e.getTime())
            }

            function W(e, t) {
                let o;
                switch (e) {
                    case 0:
                    case 2:
                    case 4:
                    case 6:
                    case 7:
                    case 9:
                    case 11:
                        o = 31;
                        break;
                    case 1:
                        o = 28, V(t) && o++;
                        break;
                    default:
                        o = 30
                }
                return o
            }

            function j(e) {
                return V(e) ? 366 : 365
            }

            function V(e) {
                return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0)
            }

            function U(e) {
                return 1e3 * e
            }

            function q(e, t) {
                return Q(e) - Q(t)
            }

            function H(e, t) {
                return new Date(function(e, t) {
                    const o = e.offset_utc(t);
                    return t + o
                }(e, t))
            }

            function z(e, t, o, r, i, n, l) {
                const s = new Date(Date.UTC(t, o, r, i || 0, n || 0, l || 0)),
                    a = e.offset_utc(+s);
                return new Date(s.valueOf() - a)
            }

            function G(e, t) {
                return new Date(t + e.offset_utc(t))
            }

            function X(e, t, o, r = 0, i = 0, n = 0) {
                return new Date(Date.UTC(e, t, o, r, i, n))
            }

            function K(e, t, o) {
                let r = t.getTime();
                o && (r += e.correction_loc(r));
                return r - e.offset_loc(r)
            }

            function Y(e) {
                return new n(e)
            }

            function J(e, t) {
                const o = e.length;
                if (0 === o) return -1;
                if (isNaN(t)) throw Error("Key is NaN");
                let r = 0,
                    i = o - 1,
                    n = Z((r + i) / 2);
                for (;;) {
                    if (e[n] > t) {
                        if (i = n - 1, i < r) return n
                    } else if (r = n + 1, i < r) return n < o - 1 ? n + 1 : -1;
                    n = Z((r + i) / 2)
                }
            }

            function Z(e) {
                return 0 | e
            }

            function Q(e) {
                return e < 0 ? Z(e / 1e3) - (e % 1e3 != 0 ? 1 : 0) : Z(e / 1e3)
            }
        },
        547465: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                Delegate: () => n
            });
            const r = (0, o(735566).getLogger)("Common.Delegate");

            function i(e) {
                return !e.singleShot
            }
            class n {
                constructor() {
                    this.fire = this._fireImpl.bind(this), this._listeners = []
                }
                subscribe(e, t, o) {
                    this._listeners.push({
                        object: e,
                        member: t,
                        singleShot: !!o,
                        skip: !1
                    })
                }
                unsubscribe(e, t) {
                    for (let o = 0; o < this._listeners.length; ++o) {
                        const r = this._listeners[o];
                        if (r.object === e && r.member === t) {
                            r.skip = !0, this._listeners.splice(o, 1);
                            break
                        }
                    }
                }
                unsubscribeAll(e) {
                    for (let t = this._listeners.length - 1; t >= 0; --t) {
                        const o = this._listeners[t];
                        o.object === e && (o.skip = !0, this._listeners.splice(t, 1))
                    }
                }
                destroy() {
                    this._listeners = []
                }
                _fireImpl(...e) {
                    const t = this._listeners;
                    this._listeners = this._listeners.filter(i);
                    const o = t.length;
                    for (let i = 0; i < o; ++i) {
                        const o = t[i];
                        if (!o.skip) try {
                            o.member.apply(o.object || null, e)
                        } catch (e) {
                            r.logError(`${e&&(e.stack||e.message)}`)
                        }
                    }
                }
            }
        },
        688706: (e, t, o) => {
            "use strict";
            o.d(t, {
                triesTranslateCountrieName: () => i
            });
            var r = o(444372);

            function i(e) {
                const t = n.get(e);
                return void 0 !== t ? t() : e
            }
            const n = new Map([
                ["Africa", () => r.t(null, void 0, o(578163))],
                ["Americas", () => r.t(null, void 0, o(615493))],
                ["Asia", () => r.t(null, void 0, o(360389))],
                ["Europe", () => r.t(null, void 0, o(546890))],
                ["Pacific", () => r.t(null, void 0, o(847081))],
                ["Middle East", () => r.t(null, void 0, o(64614))],
                ["Afghanistan", () => r.t(null, void 0, o(641527))],
                ["Åland Islands", () => r.t(null, void 0, o(831928))],
                ["Aland Islands", () => r.t(null, void 0, o(831928))],
                ["Albania", () => r.t(null, void 0, o(959086))],
                ["Algeria", () => r.t(null, void 0, o(856683))],
                ["American Samoa", () => r.t(null, void 0, o(61015))],
                ["Andorra", () => r.t(null, void 0, o(673791))],
                ["Angola", () => r.t(null, void 0, o(512563))],
                ["Anguilla", () => r.t(null, void 0, o(372813))],
                ["Antarctica", () => r.t(null, void 0, o(166557))],
                ["Antigua and Barbuda", () => r.t(null, void 0, o(817607))],
                ["Argentina", () => r.t(null, void 0, o(106226))],
                ["Armenia", () => r.t(null, void 0, o(533146))],
                ["Aruba", () => r.t(null, void 0, o(100499))],
                ["Australia", () => r.t(null, void 0, o(722157))],
                ["Austria", () => r.t(null, void 0, o(696600))],
                ["Azerbaijan", () => r.t(null, void 0, o(692604))],
                ["Bahamas", () => r.t(null, void 0, o(1096))],
                ["Bahrain", () => r.t(null, void 0, o(290594))],
                ["Bangladesh", () => r.t(null, void 0, o(225040))],
                ["Barbados", () => r.t(null, void 0, o(907853))],
                ["Belarus", () => r.t(null, void 0, o(58753))],
                ["Belgium", () => r.t(null, void 0, o(795521))],
                ["Belize", () => r.t(null, void 0, o(73958))],
                ["Benin", () => r.t(null, void 0, o(59986))],
                ["Bermuda", () => r.t(null, void 0, o(155340))],
                ["Bhutan", () => r.t(null, void 0, o(264708))],
                ["Bolivia", () => r.t(null, void 0, o(568977))],
                ["Bonaire, Sint Eustatius and Saba", () => r.t(null, void 0, o(717326))],
                ["Bosnia and Herzegovina", () => r.t(null, void 0, o(749972))],
                ["Botswana", () => r.t(null, void 0, o(682635))],
                ["Bouvet Island", () => r.t(null, void 0, o(987629))],
                ["Brazil", () => r.t(null, void 0, o(497100))],
                ["British Indian Ocean Territory", () => r.t(null, void 0, o(695239))],
                ["British Virgin Islands", () => r.t(null, void 0, o(179027))],
                ["Brunei", () => r.t(null, void 0, o(44542))],
                ["Bulgaria", () => r.t(null, void 0, o(734548))],
                ["Burkina Faso", () => r.t(null, void 0, o(691063))],
                ["Burundi", () => r.t(null, void 0, o(395606))],
                ["Cabo Verde", () => r.t(null, void 0, o(835641))],
                ["Cambodia", () => r.t(null, void 0, o(68997))],
                ["Cameroon", () => r.t(null, void 0, o(213250))],
                ["Canada", () => r.t(null, void 0, o(588590))],
                ["Cayman Islands", () => r.t(null, void 0, o(847135))],
                ["Central African Republic", () => r.t(null, void 0, o(907024))],
                ["Chad", () => r.t(null, void 0, o(556572))],
                ["Chile", () => r.t(null, void 0, o(887583))],
                ["China", () => r.t(null, void 0, o(226207))],
                ["Christmas Island", () => r.t(null, void 0, o(192739))],
                ["Cocos (Keeling) Islands", () => r.t(null, void 0, o(777344))],
                ["Colombia", () => r.t(null, void 0, o(882104))],
                ["Comoros", () => r.t(null, void 0, o(84472))],
                ["Congo", () => r.t(null, void 0, o(796825))],
                ["Congo (the Democratic Republic of the)", () => r.t(null, void 0, o(179502))],
                ["Cook Islands", () => r.t(null, void 0, o(366326))],
                ["Curacao", () => r.t(null, void 0, o(738609))],
                ["Costa Rica", () => r.t(null, void 0, o(153161))],
                ["Côte d'Ivoire", () => r.t(null, void 0, o(430952))],
                ["Croatia", () => r.t(null, void 0, o(96747))],
                ["Cuba", () => r.t(null, void 0, o(909463))],
                ["Curaçao", () => r.t(null, void 0, o(429420))],
                ["Cyprus", () => r.t(null, void 0, o(935415))],
                ["Czechia", () => r.t(null, void 0, o(659645))],
                ["Czech Republic", () => r.t(null, void 0, o(728962))],
                ["Denmark", () => r.t(null, void 0, o(877527))],
                ["Djibouti", () => r.t(null, void 0, o(44760))],
                ["Dominica", () => r.t(null, void 0, o(224496))],
                ["Dominican Republic", () => r.t(null, void 0, o(213047))],
                ["Ecuador", () => r.t(null, void 0, o(236580))],
                ["Egypt", () => r.t(null, void 0, o(324432))],
                ["El Salvador", () => r.t(null, void 0, o(561191))],
                ["Equatorial Guinea", () => r.t(null, void 0, o(161980))],
                ["Eritrea", () => r.t(null, void 0, o(429824))],
                ["Estonia", () => r.t(null, void 0, o(714153))],
                ["Falkland Islands", () => r.t(null, void 0, o(455450))],
                ["Eswatini", () => r.t(null, void 0, o(544127))],
                ["Ethiopia", () => r.t(null, void 0, o(634249))],
                ["European Union", () => r.t(null, void 0, o(256596))],
                ["Falkland Islands (Malvinas)", () => r.t(null, void 0, o(357436))],
                ["Faroe Islands", () => r.t(null, void 0, o(330249))],
                ["Fiji", () => r.t(null, void 0, o(883259))],
                ["Finland", () => r.t(null, void 0, o(223442))],
                ["France", () => r.t(null, void 0, o(891160))],
                ["French Guiana", () => r.t(null, void 0, o(438361))],
                ["French Polynesia", () => r.t(null, void 0, o(886670))],
                ["French Southern Territories", () => r.t(null, void 0, o(366930))],
                ["Gabon", () => r.t(null, void 0, o(226211))],
                ["Gambia", () => r.t(null, void 0, o(952020))],
                ["Georgia", () => r.t(null, void 0, o(43846))],
                ["Germany", () => r.t(null, void 0, o(403447))],
                ["Ghana", () => r.t(null, void 0, o(573817))],
                ["Gibraltar", () => r.t(null, void 0, o(656047))],
                ["Greece", () => r.t(null, void 0, o(327434))],
                ["Greenland", () => r.t(null, void 0, o(1235))],
                ["Grenada", () => r.t(null, void 0, o(881641))],
                ["Guadeloupe", () => r.t(null, void 0, o(473562))],
                ["Guam", () => r.t(null, void 0, o(567540))],
                ["Guatemala", () => r.t(null, void 0, o(961914))],
                ["Guernsey", () => r.t(null, void 0, o(681937))],
                ["Guinea", () => r.t(null, void 0, o(317252))],
                ["Guinea-Bissau", () => r.t(null, void 0, o(967090))],
                ["Guyana", () => r.t(null, void 0, o(855033))],
                ["Haiti", () => r.t(null, void 0, o(887765))],
                ["Heard Island and McDonald Islands", () => r.t(null, void 0, o(80508))],
                ["Holy See", () => r.t(null, void 0, o(99838))],
                ["Honduras", () => r.t(null, void 0, o(282792))],
                ["Hong Kong", () => r.t(null, void 0, o(357640))],
                ["Hungary", () => r.t(null, void 0, o(893317))],
                ["Iceland", () => r.t(null, void 0, o(217499))],
                ["India", () => r.t(null, void 0, o(719912))],
                ["Indonesia", () => r.t(null, void 0, o(532355))],
                ["Iraq", () => r.t(null, void 0, o(128295))],
                ["Ireland", () => r.t(null, void 0, o(501759))],
                ["Isle of Man", () => r.t(null, void 0, o(521579))],
                ["Israel", () => r.t(null, void 0, o(368291))],
                ["Italy", () => r.t(null, void 0, o(35146))],
                ["Jamaica", () => r.t(null, void 0, o(503861))],
                ["Japan", () => r.t(null, void 0, o(200186))],
                ["Jersey", () => r.t(null, void 0, o(645271))],
                ["Jordan", () => r.t(null, void 0, o(75447))],
                ["Kazakhstan", () => r.t(null, void 0, o(892613))],
                ["Kenya", () => r.t(null, void 0, o(981233))],
                ["Kiribati", () => r.t(null, void 0, o(184523))],
                ["Kosovo", () => r.t(null, void 0, o(757671))],
                ["Kuwait", () => r.t(null, void 0, o(76614))],
                ["Kyrgyzstan", () => r.t(null, void 0, o(35025))],
                ["Laos", () => r.t(null, void 0, o(185682))],
                ["Latvia", () => r.t(null, void 0, o(262063))],
                ["Lebanon", () => r.t(null, void 0, o(516210))],
                ["Lesotho", () => r.t(null, void 0, o(365317))],
                ["Liberia", () => r.t(null, void 0, o(710525))],
                ["Libya", () => r.t(null, void 0, o(301115))],
                ["Liechtenstein", () => r.t(null, void 0, o(813250))],
                ["Lithuania", () => r.t(null, void 0, o(868380))],
                ["Luxembourg", () => r.t(null, void 0, o(681038))],
                ["Macau", () => r.t(null, void 0, o(107872))],
                ["Macao", () => r.t(null, void 0, o(978374))],
                ["Macedonia", () => r.t(null, void 0, o(739008))],
                ["Madagascar", () => r.t(null, void 0, o(133712))],
                ["Malawi", () => r.t(null, void 0, o(546923))],
                ["Malaysia", () => r.t(null, void 0, o(910613))],
                ["Maldives", () => r.t(null, void 0, o(39656))],
                ["Mali", () => r.t(null, void 0, o(365226))],
                ["Malta", () => r.t(null, void 0, o(638365))],
                ["Marshall Islands", () => r.t(null, void 0, o(218866))],
                ["Martinique", () => r.t(null, void 0, o(933381))],
                ["Mauritania", () => r.t(null, void 0, o(579706))],
                ["Mauritius", () => r.t(null, void 0, o(635743))],
                ["Mayotte", () => r.t(null, void 0, o(213187))],
                ["Mexico", () => r.t(null, void 0, o(774951))],
                ["Micronesia (Federated States of)", () => r.t(null, void 0, o(56829))],
                ["Moldova", () => r.t(null, void 0, o(150883))],
                ["Monaco", () => r.t(null, void 0, o(440019))],
                ["Mongolia", () => r.t(null, void 0, o(770187))],
                ["Montenegro", () => r.t(null, void 0, o(641357))],
                ["Montserrat", () => r.t(null, void 0, o(498609))],
                ["Morocco", () => r.t(null, void 0, o(224794))],
                ["Mozambique", () => r.t(null, void 0, o(579468))],
                ["Myanmar", () => r.t(null, void 0, o(9877))],
                ["Namibia", () => r.t(null, void 0, o(12872))],
                ["Nauru", () => r.t(null, void 0, o(342666))],
                ["Nepal", () => r.t(null, void 0, o(512503))],
                ["Netherlands", () => r.t(null, void 0, o(376970))],
                ["New Caledonia", () => r.t(null, void 0, o(364389))],
                ["New Zealand", () => r.t(null, void 0, o(866103))],
                ["Nicaragua", () => r.t(null, void 0, o(227276))],
                ["Niger", () => r.t(null, void 0, o(966217))],
                ["Nigeria", () => r.t(null, void 0, o(591520))],
                ["Niue", () => r.t(null, void 0, o(304944))],
                ["Norfolk Island", () => r.t(null, void 0, o(467891))],
                ["North Macedonia", () => r.t(null, void 0, o(163654))],
                ["Northern Mariana Islands", () => r.t(null, void 0, o(201209))],
                ["Norway", () => r.t(null, void 0, o(723309))],
                ["Oman", () => r.t(null, void 0, o(349693))],
                ["Pakistan", () => r.t(null, void 0, o(917892))],
                ["Palau", () => r.t(null, void 0, o(399553))],
                ["Palestine, State of", () => r.t(null, void 0, o(997622))],
                ["Panama", () => r.t(null, void 0, o(614586))],
                ["Papua New Guinea", () => r.t(null, void 0, o(639272))],
                ["Paraguay", () => r.t(null, void 0, o(449486))],
                ["Peru", () => r.t(null, void 0, o(184677))],
                ["Philippines", () => r.t(null, void 0, o(728919))],
                ["Pitcairn", () => r.t(null, void 0, o(292752))],
                ["Poland", () => r.t(null, void 0, o(15112))],
                ["Portugal", () => r.t(null, void 0, o(958902))],
                ["Puerto Rico", () => r.t(null, void 0, o(162916))],
                ["Qatar", () => r.t(null, void 0, o(328756))],
                ["Réunion", () => r.t(null, void 0, o(907816))],
                ["La Reunion", () => r.t(null, void 0, o(907816))],
                ["Romania", () => r.t(null, void 0, o(700102))],
                ["Russia", () => r.t(null, void 0, o(859546))],
                ["Russian Federation", () => r.t(null, void 0, o(115446))],
                ["SINT MAARTEN (DUTCH PART)", () => r.t(null, void 0, o(404421))],
                ["Rwanda", () => r.t(null, void 0, o(260044))],
                ["Saint Barthélemy", () => r.t(null, void 0, o(19774))],
                ["Saint Helena, Ascension and Tristan da Cunha", () => r.t(null, void 0, o(936924))],
                ["Saint Kitts and Nevis", () => r.t(null, void 0, o(714742))],
                ["Saint Lucia", () => r.t(null, void 0, o(556268))],
                ["Saint Martin (French part)", () => r.t(null, void 0, o(653833))],
                ["Saint Pierre and Miquelon", () => r.t(null, void 0, o(438490))],
                ["Saint Vincent and the Grenadines", () => r.t(null, void 0, o(283190))],
                ["Samoa", () => r.t(null, void 0, o(552348))],
                ["San Marino", () => r.t(null, void 0, o(303407))],
                ["Sao Tome and Principe", () => r.t(null, void 0, o(890812))],
                ["Saudi Arabia", () => r.t(null, void 0, o(605991))],
                ["Senegal", () => r.t(null, void 0, o(444125))],
                ["Serbia", () => r.t(null, void 0, o(428819))],
                ["Seychelles", () => r.t(null, void 0, o(650985))],
                ["Sierra Leone", () => r.t(null, void 0, o(28461))],
                ["Singapore", () => r.t(null, void 0, o(977377))],
                ["Sint Maarten (Dutch part)", () => r.t(null, void 0, o(145578))],
                ["Slovakia", () => r.t(null, void 0, o(742494))],
                ["Slovenia", () => r.t(null, void 0, o(721687))],
                ["Solomon Islands", () => r.t(null, void 0, o(761110))],
                ["Somalia", () => r.t(null, void 0, o(34194))],
                ["South Africa", () => r.t(null, void 0, o(663647))],
                ["South Georgia and the South Sandwich Islands", () => r.t(null, void 0, o(826082))],
                ["South Korea", () => r.t(null, void 0, o(617661))],
                ["South Sudan", () => r.t(null, void 0, o(998037))],
                ["Spain", () => r.t(null, void 0, o(174897))],
                ["Sri Lanka", () => r.t(null, void 0, o(308201))],
                ["Sudan", () => r.t(null, void 0, o(18118))],
                ["Suriname", () => r.t(null, void 0, o(729068))],
                ["Svalbard and Jan Mayen", () => r.t(null, void 0, o(562457))],
                ["Sweden", () => r.t(null, void 0, o(73412))],
                ["Switzerland", () => r.t(null, void 0, o(508058))],
                ["Syria", () => r.t(null, void 0, o(717325))],
                ["Taiwan", () => r.t(null, void 0, o(470947))],
                ["Tajikistan", () => r.t(null, void 0, o(434058))],
                ["Tanzania", () => r.t(null, void 0, o(635623))],
                ["Thailand", () => r.t(null, void 0, o(215786))],
                ["Timor-Leste", () => r.t(null, void 0, o(367129))],
                ["Togo", () => r.t(null, void 0, o(631945))],
                ["Tokelau", () => r.t(null, void 0, o(298549))],
                ["Tonga", () => r.t(null, void 0, o(435125))],
                ["Trinidad and Tobago", () => r.t(null, void 0, o(390103))],
                ["Tunisia", () => r.t(null, void 0, o(420349))],
                ["Turkey", () => r.t(null, void 0, o(929826))],
                ["Turkmenistan", () => r.t(null, void 0, o(650800))],
                ["Turks and Caicos Islands", () => r.t(null, void 0, o(606372))],
                ["Tuvalu", () => r.t(null, void 0, o(747680))],
                ["U.S. Virgin Islands", () => r.t(null, void 0, o(2120))],
                ["UAE", () => r.t(null, void 0, o(879479))],
                ["USA", () => r.t(null, void 0, o(232240))],
                ["Uganda", () => r.t(null, void 0, o(87849))],
                ["Ukraine", () => r.t(null, void 0, o(364971))],
                ["United Arab Emirates", () => r.t(null, void 0, o(770695))],
                ["United Kingdom", () => r.t(null, void 0, o(460411))],
                ["United States", () => r.t(null, void 0, o(415459))],
                ["United States Minor Outlying Islands", () => r.t(null, void 0, o(266635))],
                ["Uruguay", () => r.t(null, void 0, o(931315))],
                ["USA", () => r.t(null, void 0, o(232240))],
                ["Uzbekistan", () => r.t(null, void 0, o(552979))],
                ["Vanuatu", () => r.t(null, void 0, o(105598))],
                ["Venezuela", () => r.t(null, void 0, o(250614))],
                ["Vietnam", () => r.t(null, void 0, o(403944))],
                ["Virgin Islands (British)", () => r.t(null, void 0, o(960580))],
                ["Virgin Islands (U.S.)", () => r.t(null, void 0, o(914315))],
                ["Wallis and Futuna", () => r.t(null, void 0, o(57056))],
                ["Western Sahara", () => r.t(null, void 0, o(75648))],
                ["Yemen", () => r.t(null, void 0, o(510588))],
                ["Zambia", () => r.t(null, void 0, o(652361))],
                ["Zimbabwe", () => r.t(null, void 0, o(42386))]
            ])
        },
        291066: (e, t, o) => {
            "use strict";
            o.d(t, {
                isCFDSymbol: () => r,
                isStockSymbol: () => i
            });

            function r(e, t) {
                return !!t ? .includes("cfd") && ["commodity", "futures", "index", "stock", "fund"].includes(e)
            }

            function i(e, t) {
                return "stock" === e && void 0 !== t && !t.includes("cfd") && !t.includes("ndf")
            }
        },
        660603: (e, t, o) => {
            "use strict";
            var r;
            o.d(t, {
                    ColorType: () => r
                }),
                function(e) {
                    e.Solid = "solid", e.Gradient = "gradient"
                }(r || (r = {}))
        },
        477786: (e, t, o) => {
            "use strict";
            o.d(t, {
                Interval: () => d,
                ResolutionKind: () => n,
                SpecialResolutionKind: () => l,
                isHour: () => h
            });
            const r = /^(\d*)([TSHDWMR])$/,
                i = /^(\d+)$/;
            var n, l;
            ! function(e) {
                e.Ticks = "ticks", e.Seconds = "seconds", e.Minutes = "minutes", e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Range = "range", e.Invalid = "invalid"
            }(n || (n = {})),
            function(e) {
                e.Hours = "hours"
            }(l || (l = {}));
            const s = {};
            s[n.Ticks] = 1e3, s[n.Seconds] = 1e3, s[n.Minutes] = 60 * s[n.Seconds], s[n.Days] = 1440 * s[n.Minutes], s[n.Weeks] = 7 * s[n.Days];
            const a = {
                    T: n.Ticks,
                    S: n.Seconds,
                    D: n.Days,
                    W: n.Weeks,
                    M: n.Months,
                    R: n.Range
                },
                c = new Set([n.Ticks, n.Seconds, n.Minutes]);
            class d {
                constructor(e, t) {
                    this._kind = n.Invalid, this._multiplier = 0, e !== n.Invalid && t > 0 && (this._kind = e, this._multiplier = t)
                }
                kind() {
                    return this._kind
                }
                guiKind() {
                    return this.isMinuteHours() ? l.Hours : this._kind
                }
                multiplier() {
                    return this._multiplier
                }
                isValid() {
                    return this.kind() !== n.Invalid && this.multiplier() > 0
                }
                isDWM() {
                    return this.isValid() && !this.isRange() && !this.isIntraday() && !this.isTicks()
                }
                isIntraday() {
                    const e = c.has(this.kind());
                    return this.isValid() && e
                }
                isSeconds() {
                    return this.kind() === n.Seconds
                }
                isMinutes() {
                    return this.kind() === n.Minutes
                }
                isMinuteHours() {
                    return this.kind() === n.Minutes && h(this.multiplier())
                }
                isDays() {
                    return this.kind() === n.Days
                }
                isWeeks() {
                    return this.kind() === n.Weeks
                }
                isMonths() {
                    return this.kind() === n.Months
                }
                isRange() {
                    return this.kind() === n.Range
                }
                isTicks() {
                    return this.kind() === n.Ticks
                }
                is1Tick() {
                    return this.isTicks() && 1 === this.multiplier()
                }
                isTimeBased() {
                    return !this.isRange()
                }
                letter() {
                    return this.isValid() && this.kind() !== n.Minutes ? this.kind()[0].toUpperCase() : ""
                }
                value() {
                    return this.isValid() ? this.kind() === n.Minutes ? this.multiplier() + "" : this.multiplier() + this.letter() : ""
                }
                isEqualTo(e) {
                    if (!(e instanceof d)) throw new Error("Argument is not an Interval");
                    return !(!this.isValid() || !e.isValid()) && (this.kind() === e.kind() && this.multiplier() === e.multiplier())
                }
                inMilliseconds(e = Date.now()) {
                    if (!this.isValid() || this.isRange()) return NaN;
                    if (this.isMonths()) {
                        const t = new Date(e);
                        t.setUTCMonth(t.getUTCMonth() + (this.multiplier() || 1));
                        return +t - e
                    }
                    const t = this.multiplier();
                    return s[this.kind()] * t
                }
                static isEqual(e, t) {
                    return e === t || d.parse(e).isEqualTo(d.parse(t))
                }
                static parseExt(e) {
                    e = (e + "").toUpperCase().split(",")[0];
                    let t = r.exec(e);
                    return null !== t ? "H" === t[2] ? {
                        interval: new d(n.Minutes, 60 * u(t[1])),
                        guiResolutionKind: l.Hours
                    } : {
                        interval: new d(a[t[2]], u(t[1])),
                        guiResolutionKind: a[t[2]]
                    } : (t = i.exec(e), null !== t ? {
                        interval: new d(n.Minutes, u(t[1])),
                        guiResolutionKind: n.Minutes
                    } : {
                        interval: new d(n.Invalid, 0),
                        guiResolutionKind: n.Invalid
                    })
                }
                static parse(e) {
                    return d.parseExt(e).interval
                }
                static kind(e) {
                    return d.parse(e).kind()
                }
                static isValid(e) {
                    return d.parse(e).isValid()
                }
                static isDWM(e) {
                    return d.parse(e).isDWM()
                }
                static isIntraday(e) {
                    return d.parse(e).isIntraday()
                }
                static isSeconds(e) {
                    return d.parse(e).isSeconds()
                }
                static isMinutes(e) {
                    return d.parse(e).isMinutes()
                }
                static isMinuteHours(e) {
                    return d.parse(e).isMinuteHours()
                }
                static isDays(e) {
                    return d.parse(e).isDays()
                }
                static isWeeks(e) {
                    return d.parse(e).isWeeks()
                }
                static isMonths(e) {
                    return d.parse(e).isMonths()
                }
                static isRange(e) {
                    return d.parse(e).isRange()
                }
                static isTicks(e) {
                    return d.parse(e).isTicks()
                }
                static isTimeBased(e) {
                    return d.parse(e).isTimeBased()
                }
                static normalize(e) {
                    const t = d.parse(e);
                    return t.isValid() ? t.value() : null
                }
            }

            function u(e) {
                return 0 === e.length ? 1 : parseInt(e, 10)
            }

            function h(e) {
                return e >= 60 && !(e % 60)
            }
        },
        506649: (e, t, o) => {
            "use strict";
            o.d(t, {
                combineProperty: () => i
            });
            var r = o(781567);

            function i(e, ...t) {
                const o = () => e(...t.map((e => e.value()))),
                    i = (0, r.createPrimitiveProperty)(o()),
                    n = () => i.setValue(o()),
                    l = {};
                for (const e of t) e.subscribe(l, n);
                return i.destroy = () => {
                    t.forEach((e => e.unsubscribeAll(l))), t.forEach((e => e.release()))
                }, i
            }
        },
        288789: (e, t, o) => {
            "use strict";
            o.d(t, {
                combineProperty: () => l.combineProperty,
                createWVFromGetterAndSubscription: () => r.createWVFromGetterAndSubscription,
                createWVFromGetterAndSubscriptions: () => i.createWVFromGetterAndSubscriptions,
                createWVFromProperty: () => n.createWVFromProperty
            });
            var r = o(900210),
                i = o(582441),
                n = o(720727);
            o(781567);
            var l = o(506649)
        },
        900210: (e, t, o) => {
            "use strict";
            o.d(t, {
                createWVFromGetterAndSubscription: () => i
            });
            var r = o(820028);

            function i(e, t) {
                const o = new r.WatchedValue(e()),
                    i = {};
                t.subscribe(i, (() => {
                    o.setValue(e())
                }));
                return o.readonly().spawn((() => t.unsubscribeAll(i)))
            }
        },
        720727: (e, t, o) => {
            "use strict";
            o.d(t, {
                createWVFromProperty: () => i
            });
            var r = o(900210);

            function i(e) {
                return (0, r.createWVFromGetterAndSubscription)((() => e.value()), e)
            }
        },
        218778: (e, t, o) => {
            "use strict";

            function r(e) {
                if (!e) return "";
                if (["NYSE ARCA & MKT", "AMEX"].includes(e)) return "NYSE Arca";
                if (["Cboe BZX"].includes(e)) return "Cboe One";
                if (["FTSEST"].includes(e)) return "FTSE ST";
                const t = /^(CME|COMEX|CBOT|NYMEX)_MINI$/.exec(e);
                return null !== t ? t[1] : e
            }
            o.d(t, {
                redefineExchangeName: () => r
            })
        },
        388741: (e, t, o) => {
            "use strict";
            o.d(t, {
                actualSymbol: () => me,
                chartStyleStudyId: () => U,
                createSeriesFormatter: () => G,
                displayedSymbolExchange: () => _e,
                displayedSymbolName: () => ge,
                extractLineToolSymbolFromSymbolInfo: () => ce,
                extractSymbolNameFromSymbolInfo: () => ae,
                getChartStyleByResolution: () => V,
                getDefaultStyle: () => j,
                getLastUsedRawDataStyle: () => W,
                getLastUsedSingleValueBasedStyle: () => N,
                getLastUsedStyle: () => L,
                getSeriesDisplayErrorWV: () => Me,
                getSeriesPriceFormattingState: () => z,
                getSourceForEconomySymbol: () => he,
                getSymbolDelaySeconds: () => Ae,
                getSymbolExchange: () => xe,
                getTranslatedChartStyleName: () => T,
                hasVolume: () => we,
                isCloseBasedSymbol: () => ye,
                isConvertedToOtherCurrency: () => Z,
                isConvertedToOtherUnit: () => oe,
                isEconomicSymbol: () => Ce,
                isFutureContinuousSymbolWithBackajustment: () => Te,
                isFuturesContractSymbol: () => Fe,
                isMeasureUnitSymbol: () => be,
                isPriceSourceStyle: () => H,
                isRangeBasedStyle: () => M,
                isRangeStyle: () => E,
                isRawDataStyle: () => R,
                isRegularSessionId: () => fe,
                isSingleValueBasedStyle: () => $,
                isSpreadSymbolWithManyLegs: () => ke,
                isStyleSupportedForReplay: () => D,
                isTimeBasedStyle: () => P,
                isValidStyle: () => B,
                measureUnitId: () => Se,
                preparePriceAxisProperties: () => q,
                proSymbol: () => ve,
                setLastUsedRawDataStyle: () => O,
                setLastUsedStyle: () => I,
                styleChangeRequiresRestart: () => A,
                symbolBaseCurrency: () => J,
                symbolCurrency: () => K,
                symbolCurrencyConvertible: () => X,
                symbolHasEconomicEvents: () => se,
                symbolHasElectronicSession: () => ne,
                symbolHasPreOrPostMarket: () => ie,
                symbolHasSeveralSessions: () => le,
                symbolOriginalCurrency: () => Y,
                symbolOriginalUnit: () => te,
                symbolTitle: () => pe,
                symbolTitleSeparator: () => ue,
                symbolToSaveInState: () => de,
                symbolUnit: () => ee,
                symbolUnitConvertibleGroupsIfExist: () => re
            });
            var r = o(444372),
                i = o(62802),
                n = o(638456),
                l = o(519073),
                s = o(870855),
                a = o(477786),
                c = o(89831),
                d = o(931924),
                u = o(51196),
                h = o(722652),
                p = o(291066),
                g = o(68777),
                _ = o(288789),
                m = o(218778);
            const v = d.enabled("pay_attention_to_ticker_not_symbol"),
                f = d.enabled("uppercase_instrument_names"),
                y = d.enabled("charting_library_single_symbol_request"),
                b = d.enabled("use_ticker_on_symbol_info_update"),
                S = d.enabled("hide_object_tree_and_price_scale_exchange_label"),
                w = [4, 5, 6, 7, 8],
                C = [4, 5, 6, 7, 11],
                k = [0, 1, 9, 19, 2, 14, 15, 3, 16, 10, 8, 12, 13, 18, 17, 20],
                x = [2, 14, 15, 10, 3, 13, 18];

            function T(e) {
                return {
                    0: r.t(null, void 0, o(527377)),
                    1: r.t(null, void 0, o(745054)),
                    2: r.t(null, void 0, o(903554)),
                    14: r.t(null, void 0, o(409394)),
                    15: r.t(null, void 0, o(869217)),
                    3: r.t(null, void 0, o(534456)),
                    16: r.t(null, void 0, o(99906)),
                    9: r.t(null, void 0, o(913459)),
                    10: r.t(null, void 0, o(259213)),
                    12: r.t(null, void 0, o(498236)),
                    13: r.t(null, void 0, o(655761)),
                    4: r.t(null, void 0, o(188130)),
                    7: r.t(null, void 0, o(743588)),
                    5: r.t(null, void 0, o(383490)),
                    6: r.t(null, void 0, o(276519)),
                    11: r.t(null, void 0, o(855169)),
                    8: r.t(null, void 0, o(863876)),
                    17: r.t(null, void 0, o(292763)),
                    18: r.t(null, void 0, o(617809)),
                    19: r.t(null, void 0, o(193722)),
                    20: r.t(null, void 0, o(383298)),
                    21: r.t(null, void 0, o(800886))
                }[e]
            }

            function F(e) {
                return -1 !== w.indexOf(e)
            }

            function M(e) {
                return -1 !== C.indexOf(e)
            }

            function A(e, t) {
                return !E(e) && !E(t) && !(e === t || !F(e) && !F(t))
            }

            function E(e) {
                return 11 === e
            }

            function P(e) {
                return -1 !== k.indexOf(e)
            }

            function D(e) {
                return 8 !== e && 17 !== e && 18 !== e && 20 !== e && P(e)
            }

            function B(e) {
                return M(e) || P(e)
            }

            function $(e) {
                switch (e) {
                    case 3:
                    case 10:
                    case 2:
                    case 14:
                    case 15:
                    case 13:
                        return !0;
                    default:
                        return !1
                }
            }

            function R(e) {
                return !s.SYMBOL_STRING_DATA[e]
            }

            function I(e, t) {
                B(e) && (11 !== e && i.setValue("chart.lastUsedStyle", e), R(e) && O(e), ye(t) && $(e) && i.setValue("chart.lastUsedSingleValueBasedStyle", e))
            }

            function O(e) {
                i.setValue("chart.rawDataStyle", e)
            }

            function L() {
                const e = i.getInt("chart.lastUsedStyle");
                return void 0 === e ? 1 : e
            }

            function N() {
                const e = i.getInt("chart.lastUsedSingleValueBasedStyle");
                return void 0 === e ? 14 : e
            }

            function W() {
                return i.getInt("chart.rawDataStyle", 1)
            }

            function j(e) {
                return e ? 11 : 1
            }

            function V(e, t) {
                const o = E(t),
                    r = a.Interval.isRange(e);
                return !o && r ? j(!0) : o && !r ? j(!1) : t
            }

            function U(e, t) {
                const o = s.SYMBOL_STRING_DATA[e];
                return void 0 === o ? null : t ? `${o.type}-${o.basicStudyVersion}` : o.type
            }

            function q(e) {
                const t = e.priceAxisProperties,
                    o = t.lockScale.value(),
                    r = 6 === e.style.value();
                (r || o) && (t.log.setValue(!1),
                    t.percentage.setValue(!1)), t.logDisabled.setValue(!(!r && !o)), t.percentageDisabled.setValue(!(!r && !o))
            }

            function H(e) {
                return x.includes(e)
            }

            function z(e, t = "default", o = !1) {
                let r, i, n, l = 100,
                    s = 1;
                if ("default" === t) null != e && (({
                    pricescale: l,
                    minmov: s,
                    minmove2: i,
                    fractional: r
                } = e), n = e.variable_tick_size || void 0);
                else {
                    let e = t.split(",");
                    3 !== e.length && (e = ["100", "1", "false"]), l = parseInt(e[0]), s = parseInt(e[1]), r = "true" === e[2]
                }
                return o && (s = 1), {
                    priceScale: l,
                    minMove: s,
                    fractional: r,
                    minMove2: i,
                    variableMinTick: n,
                    ignoreMinMove: o
                }
            }

            function G(e, t, o = !1) {
                const {
                    priceScale: r,
                    minMove: i,
                    fractional: n,
                    minMove2: l,
                    variableMinTick: s
                } = z(e, t, o);
                if (null != e) {
                    const a = e.format;
                    if ("default" === t && "volume" === a) return new u.VolumeFormatter({
                        precision: 2
                    });
                    if ("percent" === a) return new h.PercentageFormatter({
                        priceScale: r,
                        minMove: i,
                        fractional: n,
                        minMove2: l,
                        variableMinTick: s,
                        ignoreMinMove: o
                    })
                }
                return new c.PriceFormatter({
                    priceScale: r,
                    minMove: i,
                    fractional: n,
                    minMove2: l,
                    variableMinTick: s,
                    ignoreMinMove: o
                })
            }

            function X(e) {
                return null !== e && !(0, l.isSpread)(e.type)
            }

            function K(e, t, o) {
                if (null === e) return null;
                const r = !t || o ? e.currency_id : e.currency_code;
                return void 0 === r || "" === r || "pct" === r ? null : r
            }

            function Y(e, t) {
                const o = t ? e.original_currency_code : e.original_currency_id;
                return "pct" === o ? null : o ? ? K(e, t)
            }

            function J(e) {
                return e.base_currency_id || null
            }

            function Z(e) {
                if (null === e || !X(e)) return !1;
                const t = Y(e);
                return null !== t && t !== K(e)
            }

            function Q(e, t) {
                return t && null !== e && !(0, l.isSpread)(e.type)
            }

            function ee(e, t) {
                if (null === e || !t) return null;
                const o = e.unit_id;
                return void 0 === o || "" === o ? null : o
            }

            function te(e, t) {
                return t ? e.original_unit_id || ee(e, t) : null
            }

            function oe(e, t) {
                return !(null === e || !Q(e, t)) && (void 0 !== e.original_unit_id && e.original_unit_id !== e.unit_id)
            }

            function re(e, t) {
                return null !== e && Q(e, t) ? e.unit_conversion_types || null : []
            }

            function ie(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.some((e => "premarket" === e.id || "postmarket" === e.id))
            }

            function ne(e) {
                return null !== e && void 0 !== e.subsessions && (e.subsessions.some((e => "regular" === e.id)) && e.subsessions.some((e => "us_regular" === e.id)))
            }

            function le(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.filter((e => !e.private)).length > 1
            }

            function se(e) {
                return null !== e && ((0, l.isForexSymbol)(e.type) || (0, p.isCFDSymbol)(e.type, e.typespecs) || (0, l.hasCryptoTypespec)(e.typespecs || []))
            }

            function ae(e, t, o, r) {
                let i = e && (o && e.pro_name || e.full_name || e.name);
                return y && t ? i = t : (b || !r && v) && e && e.ticker && (i = e.ticker), f && i && (i = i.toUpperCase()), i
            }

            function ce(e, t) {
                return ae(e, null, !0, !0) || t
            }

            function de(e, t) {
                return e ? e.ticker ? ? e.pro_name ? ? t : t
            }
            const ue = "·";

            function he(e, t) {
                return Ce(e) ? e.source2 ? .description ? ? null : null
            }

            function pe(e, t, o = "exchange") {
                const r = he(e) ? ? e[o];
                return t || S ? e.name : `${e.name} ${ue} ${r}`
            }

            function ge(e) {
                let t = e && (function(e) {
                    return (0, l.isFutures)(e.type) && e.front_contract || null
                }(e) || e.name) || "";
                return t.length > 40 && (t = t.substring(0, 37) + "..."), t.trim()
            }

            function _e(e) {
                const t = e ? e.exchange : "";
                return f ? t.toUpperCase() : t
            }

            function me(e, t) {
                return null !== e ? e.full_name : t
            }

            function ve(e, t) {
                return e ? .pro_name ? ? t
            }

            function fe(e, t) {
                return ["stock", "fund", "index", "dr"].includes(t.type) && "regular" === e || (0, l.isFutures)(t.type) && "us_regular" === e
            }

            function ye(e) {
                return "c" === e ? .visible_plots_set
            }

            function be(e) {
                return null !== e && ("unit" === e.measure && null !== Se(e))
            }

            function Se(e) {
                return e ? .value_unit_id ? ? null
            }

            function we(e) {
                return "ohlcv" === e.visible_plots_set
            }

            function Ce(e) {
                return null !== e && (0, l.isEconomicSymbol)(e.type)
            }

            function ke(e) {
                return function(e) {
                    return null !== e && (0, l.isSpread)(e.type)
                }(e) && (e ? .legs ? ? []).length > 1
            }

            function xe(e) {
                const t = he(e);
                if (null !== t) return t;
                return (0, n.onWidget)() || (0, l.isForexSymbol)(e.type) ? e.exchange : (0, m.redefineExchangeName)(e.listed_exchange)
            }

            function Te(e) {
                return null !== e && (0, l.isFutures)(e.type) && Boolean(e.has_backadjustment && e.typespecs ? .includes("continuous"))
            }

            function Fe(e) {
                return null !== e && (0, l.isFutures)(e.type) && !Boolean(e.typespecs ? .includes("continuous"))
            }

            function Me(e) {
                return (0, g.combine)(((t, o) => {
                    switch (t) {
                        case 4:
                            {
                                const t = e.seriesErrorMessage();
                                return null !== t && ("resolution_not_entitled" === t || "custom_resolution" === t || "seconds_not_entitled" === t || "ticks_not_entitled" === t || t.startsWith("study_not_auth:")) ? null : {
                                    type: "invalid_symbol"
                                }
                            }
                        case 13:
                            {
                                const t = e.seriesErrorMessage();
                                return null === t ? null : {
                                    type: "calculations_error",
                                    errorMessage: t
                                }
                            }
                        case 14:
                            {
                                const t = e.unsupportedResolutionState().value();
                                return null === t ? null : {
                                    type: "unsupported_resolution",
                                    reason: t.reason
                                }
                            }
                        case 1:
                        case 2:
                            return null;
                        default:
                            if (o) return {
                                type: "no_data"
                            }
                    }
                    return null
                }), e.statusWV().weakReference(), (0, _.createWVFromGetterAndSubscription)((() => !e.bars().size() && !e.isInReplay().value()), e.dataEvents().dataUpdated()).ownership())
            }

            function Ae(e) {
                return Math.max(0, e ? .delay ? ? 0)
            }
        },
        277025: (e, t, o) => {
            "use strict";
            o(256225), o(779893);
            var r = o(673747),
                i = o(62802),
                n = (o(142492), o(686962), o(650151)),
                l = o(650401),
                s = o(351079),
                a = o(23580),
                c = o(952598);
            var d = o(283834);
            o(902532), o(518108), o(792404);
            var u = o(778785);
            o(779893);
            var h = o(444372),
                p = o(554620);
            var g = o(536794),
                _ = o(778003),
                m = o(89831),
                v = o(51196),
                f = o(722652),
                y = o(909456);
            var b = o(976531);
            const S = new RegExp(/0+$/);
            class w extends m.PriceFormatter {
                constructor(e = {}) {
                    if (void 0 !== e.fractional) throw new Error("Fractional should not be used with this formatter");
                    super(e)
                }
                format(e, t = {}) {
                    const {
                        signPositive: o,
                        tailSize: r,
                        ignoreLocaleNumberFormat: i
                    } = t, n = e.toString(), l = (0, b.getNumberFormat)(this._ignoreLocaleNumberFormat || i);
                    if (-1 !== n.indexOf("e-")) {
                        const e = n.split("e-"),
                            t = Number(e[0]),
                            o = Number(e[1]);
                        return this._fractionalLength && o > this._fractionalLength + 1 ? `0${l.decimalSign}00` : `${t<0?"−":""}0${l.decimalSign}${"0".repeat(o-1)}${Math.abs(Math.round(t))}`
                    } {
                        let t = super.format(e, {
                            signPositive: o,
                            tailSize: r,
                            ignoreLocaleNumberFormat: i
                        });
                        t.includes("e") || (t = t.replace(S, ""));
                        const [n, s] = t.split(l.decimalSign);
                        return s && s.length >= 2 ? t : `${n}${l.decimalSign}${((s||"")+"00").substring(0,2)}`
                    }
                }
            }
            var C = o(719240),
                k = o(904207),
                x = o(696788),
                T = o(760863);
            const F = (0, o(95419).getScreenerIntervals)(),
                M = "1D";

            function A(e) {
                return F.find((t => t.id === e))
            }

            function E(e, t) {
                if (e = function(e) {
                        if (Xe[e] && Xe[e].alias) return Xe[e].alias;
                        return e
                    }(e),
                    /(change|change_abs).\d{1,3}/.test(e) || Xe[e] && Xe[e].useDefaultTimeIntervalFromFieldName) return e.replace(".", "|");
                if (!t || t === M || Xe[e] && Xe[e].useDefaultTimeInterval) return e;
                const o = A(t);
                if (o) {
                    const t = o.value || "";
                    if (Xe[e] && Xe[e].customResolutions) {
                        const o = Xe[e].customResolutions;
                        if (t && -1 !== o.indexOf(t.toString())) return `${e}|${t}`
                    }
                }
                return e
            }
            var P = o(368270),
                D = o(999102);
            const B = {
                    common: ["common", "foreign-issuer"],
                    stock: ["common"],
                    dr: ["", "foreign-issuer"],
                    preferred: ["preferred"],
                    fund: ["fund"],
                    structured: [""],
                    spot: ["spot"],
                    futures: ["futures"]
                },
                $ = {
                    closedend: ["closedend"],
                    etf: ["etf", "etf,odd", "etf,otc", "etf,cfd"],
                    etn: ["etn"],
                    mutual: ["mutual"],
                    reit: ["reit", "reit,cfd", "trust,reit"],
                    trust: ["trust"],
                    unit: ["unit"]
                },
                R = {
                    perpetual: ["perpetual"]
                };

            function I(e) {
                let t = [],
                    o = [];
                if (Array.isArray(e))
                    for (const r of e) {
                        const [e, i] = L(r);
                        t = [...t, ...e], o = [...o, ...i]
                    } else [t, o] = L(e);
                return o = [...new Set(o)], t.length && o.length ? [N("type", t), N("subtype", o)] : t.length ? [N("type", t)] : [N("subtype", o)]
            }

            function O(e) {
                const t = [],
                    o = [].concat(e);
                for (const e of o) W(e) && t.push({
                    left: "type",
                    operation: "in_range",
                    right: B[e]
                }), j(e) && t.push({
                    left: "typespecs",
                    operation: "has",
                    right: R[e]
                });
                return {
                    filter2Flag: !0,
                    filter2AndPart: t,
                    filter: []
                }
            }

            function L(e) {
                let t = [],
                    o = [];
                return "etn" === e ? [
                    ["structured"],
                    ["etn"]
                ] : (! function(e) {
                    return e in $
                }(e) ? ! function(e) {
                    return "common" === e || "preferred" === e || "stock" === e
                }(e) ? W(e) ? (t = [e], o = B[e]) : t = [e] : (t.push("stock"), o = B[e]) : (t.push("fund"), o = $[e]), [t, o])
            }

            function N(e, t) {
                const o = (0, D.uniq)(t),
                    r = 1 === o.length;
                return {
                    left: e,
                    operation: r ? "equal" : "in_range",
                    right: r ? o[0] : o
                }
            }

            function W(e) {
                return e in B
            }

            function j(e) {
                return e in R
            }
            var V = o(309887);
            const U = {
                name: [h.t(null, void 0, o(905791)), h.t(null, void 0, o(905791))],
                description: [h.t(null, void 0, o(178734)), h.t(null, void 0, o(178734))],
                country: [h.t(null, void 0, o(899937)), h.t(null, void 0, o(899937))],
                type: [h.t(null, void 0, o(356994)), h.t(null, void 0, o(356994))],
                after_tax_margin: [h.t(null, void 0, o(341051)), h.t(null, void 0, o(134673))],
                average_volume: [h.t(null, void 0, o(628963)), h.t(null, void 0, o(117230))],
                average_volume_30d_calc: [h.t(null, void 0, o(268637)), h.t(null, void 0, o(807239))],
                average_volume_60d_calc: [h.t(null, void 0, o(223169)), h.t(null, void 0, o(125190))],
                average_volume_90d_calc: [h.t(null, void 0, o(788255)), h.t(null, void 0, o(914334))],
                basic_eps_net_income: [h.t(null, void 0, o(489047)), h.t(null, void 0, o(736802))],
                beta_1_year: [h.t(null, void 0, o(169390)), h.t(null, void 0, o(36761))],
                beta_3_year: [h.t(null, void 0, o(851574)), h.t(null, void 0, o(671421))],
                beta_5_year: [h.t(null, void 0, o(89590)), h.t(null, void 0, o(395916))],
                candlestick: [h.t(null, {
                    context: "candlestick_pattern"
                }, o(928137)), h.t(null, {
                    context: "candlestick_pattern"
                }, o(928137))],
                current_ratio: [h.t(null, void 0, o(766730)), h.t(null, void 0, o(107179))],
                debt_to_assets: [h.t(null, void 0, o(163207)), h.t(null, void 0, o(163207))],
                debt_to_equity: [h.t(null, void 0, o(800007)), h.t(null, void 0, o(239308))],
                dividends_paid: [h.t(null, void 0, o(938878)), h.t(null, void 0, o(920332))],
                dividends_per_share_fq: [h.t(null, void 0, o(163627)), h.t(null, void 0, o(373181))],
                dividends_yield: [h.t(null, void 0, o(883408)), h.t(null, void 0, o(864771))],
                dividend_yield_recent: [h.t(null, void 0, o(883408)), h.t(null, void 0, o(864771))],
                dps_common_stock_prim_issue_fy: [h.t(null, void 0, o(712578)), h.t(null, void 0, o(411231))],
                earnings_per_share_basic_ttm: [h.t(null, void 0, o(519391)), h.t(null, void 0, o(986366))],
                earnings_per_share_diluted_ttm: [h.t(null, void 0, o(748754)), h.t(null, void 0, o(748754))],
                earnings_per_share_forecast_next_fq: [h.t(null, void 0, o(39889)), h.t(null, void 0, o(603058))],
                earnings_per_share_fq: [h.t(null, void 0, o(812577)), h.t(null, void 0, o(812577))],
                earnings_release_date: [h.t(null, void 0, o(352969)), h.t(null, void 0, o(352969))],
                earnings_release_next_date: [h.t(null, void 0, o(167826)), h.t(null, void 0, o(167826))],
                ebitda: [h.t(null, void 0, o(740969)), h.t(null, void 0, o(226413))],
                enterprise_value_ebitda_ttm: [h.t(null, void 0, o(288529)), h.t(null, void 0, o(501179))],
                enterprise_value_fq: [h.t(null, void 0, o(661975)), h.t(null, void 0, o(822893))],
                exchange: [h.t(null, void 0, o(786905)), h.t(null, void 0, o(786905))],
                free_cash_flow_margin_fy: [h.t(null, void 0, o(441415)), h.t(null, void 0, o(441415))],
                free_cash_flow_margin_ttm: [h.t(null, void 0, o(829593)), h.t(null, void 0, o(829593))],
                gross_margin: [h.t(null, void 0, o(411483)), h.t(null, void 0, o(821671))],
                gross_profit: [h.t(null, void 0, o(778480)), h.t(null, void 0, o(778480))],
                gross_profit_fq: [h.t(null, void 0, o(221872)), h.t(null, void 0, o(221872))],
                index: [h.t(null, void 0, o(223051)), h.t(null, void 0, o(223051))],
                industry: [h.t(null, void 0, o(407727)), h.t(null, void 0, o(407727))],
                last_annual_eps: [h.t(null, void 0, o(2650)), h.t(null, void 0, o(2650))],
                last_annual_revenue: [h.t(null, void 0, o(545657)), h.t(null, void 0, o(355630))],
                long_term_capital: [h.t(null, void 0, o(239426)), h.t(null, void 0, o(239426))],
                market_cap_basic: [h.t(null, void 0, o(361460)), h.t(null, void 0, o(217839))],
                market_cap_calc: [h.t(null, void 0, o(361460)), h.t(null, void 0, o(217839))],
                market_cap_diluted_calc: [h.t(null, void 0, o(769911)), h.t(null, void 0, o(317812))],
                net_debt: [h.t(null, void 0, o(76272)), h.t(null, void 0, o(27693))],
                net_income: [h.t(null, void 0, o(477692)), h.t(null, void 0, o(364491))],
                number_of_employees: [h.t(null, void 0, o(715223)), h.t(null, void 0, o(731116))],
                number_of_shareholders: [h.t(null, void 0, o(541984)), h.t(null, void 0, o(40908))],
                open_price: [h.t(null, void 0, o(351870)), h.t(null, void 0, o(16610))],
                operating_margin: [h.t(null, void 0, o(767772)), h.t(null, void 0, o(858851))],
                pre_tax_margin: [h.t(null, void 0, o(846426)), h.t(null, void 0, o(610956))],
                preferred_dividends: [h.t(null, void 0, o(709820)), h.t(null, void 0, o(329378))],
                prev_close_price: [h.t(null, void 0, o(764205)), h.t(null, void 0, o(363861))],
                price_52_week_high: [h.t(null, void 0, o(606619)), h.t(null, void 0, o(819159))],
                price_52_week_low: [h.t(null, void 0, o(65925)), h.t(null, void 0, o(357308))],
                price_book_ratio: [h.t(null, void 0, o(673639)), h.t(null, void 0, o(238173))],
                price_earnings_ttm: [h.t(null, void 0, o(809147)), h.t(null, void 0, o(371257))],
                price_percent_change_1_week: [h.t(null, void 0, o(794236)), h.t(null, void 0, o(421792))],
                price_percent_change_4_week: [h.t(null, void 0, o(994378)), h.t(null, void 0, o(250273))],
                price_percent_change_52_week: [h.t(null, void 0, o(918584)), h.t(null, void 0, o(979905))],
                price_revenue_ttm: [h.t(null, void 0, o(839605)), h.t(null, void 0, o(987202))],
                price_sales_ratio: [h.t(null, void 0, o(97257)), h.t(null, void 0, o(227203))],
                quick_ratio: [h.t(null, void 0, o(485571)), h.t(null, void 0, o(633399))],
                return_of_invested_capital_percent_ttm: [h.t(null, void 0, o(38840)), h.t(null, void 0, o(343773))],
                return_on_assets: [h.t(null, void 0, o(270789)), h.t(null, void 0, o(307859))],
                return_on_equity: [h.t(null, void 0, o(181306)), h.t(null, void 0, o(310165))],
                return_on_invested_capital: [h.t(null, void 0, o(156309)), h.t(null, void 0, o(343773))],
                revenue_per_employee: [h.t(null, void 0, o(674129)), h.t(null, void 0, o(137709))],
                sector: [h.t(null, void 0, o(99804)), h.t(null, void 0, o(99804))],
                submarket: [h.t(null, void 0, o(183913)), h.t(null, void 0, o(183913))],
                is_primary: [h.t(null, void 0, o(279362)), h.t(null, void 0, o(279362))],
                active_symbol: [h.t(null, void 0, o(597284)), h.t(null, void 0, o(597284))],
                eps_surprise_fq: [h.t(null, void 0, o(571858)), h.t(null, void 0, o(571858))],
                eps_surprise_percent_fq: [h.t(null, void 0, o(323939)), h.t(null, void 0, o(323939))],
                total_assets: [h.t(null, void 0, o(358964)), h.t(null, void 0, o(104760))],
                total_capital: [h.t(null, void 0, o(719353)), h.t(null, void 0, o(555440))],
                total_current_assets: [h.t(null, void 0, o(339010)), h.t(null, void 0, o(424391))],
                total_debt: [h.t(null, void 0, o(577126)), h.t(null, void 0, o(671507))],
                total_revenue: [h.t(null, void 0, o(307726)), h.t(null, void 0, o(278031))],
                total_liabilities_fy: [h.t(null, void 0, o(87517)), h.t(null, void 0, o(295707))],
                total_liabilities_fq: [h.t(null, void 0, o(220145)), h.t(null, void 0, o(532064))],
                total_shares_outstanding_fundamental: [h.t(null, void 0, o(96234)), h.t(null, void 0, o(288368))],
                volume: [h.t(null, void 0, o(937644)), h.t(null, {
                    context: "study"
                }, o(424261))],
                relative_volume: [h.t(null, void 0, o(963851)), h.t(null, void 0, o(297458))],
                relative_volume_at_time: [h.t(null, void 0, o(78742)), h.t(null, void 0, o(181743))],
                change_abs: [h.t(null, void 0, o(537276)), h.t(null, void 0, o(762888))],
                change: [h.t(null, void 0, o(923599)), h.t(null, void 0, o(335137))],
                "change.1": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(120468))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(120468))
                })],
                "change_abs.1": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(120468))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(120468))
                })],
                "change.5": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(576515))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(576515))
                })],
                "change_abs.5": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(576515))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(576515))
                })],
                "change.15": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(208608))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(208608))
                })],
                "change_abs.15": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(208608))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(208608))
                })],
                "change.60": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(336157))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(336157))
                })],
                "change_abs.60": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(336157))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(336157))
                })],
                "change.240": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(690755))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(690755))
                })],
                "change_abs.240": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(690755))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(690755))
                })],
                "change.1W": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(189696))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(189696))
                })],
                "change_abs.1W": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(189696))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(189696))
                })],
                "change.1M": [h.t(null, void 0, o(413045)).format({
                    resolution: h.t(null, void 0, o(333493))
                }), h.t(null, void 0, o(829761)).format({
                    resolution: h.t(null, void 0, o(333493))
                })],
                "change_abs.1M": [h.t(null, void 0, o(354557)).format({
                    resolution: h.t(null, void 0, o(333493))
                }), h.t(null, void 0, o(152555)).format({
                    resolution: h.t(null, void 0, o(333493))
                })],
                currency: [h.t(null, void 0, o(79899)), h.t(null, void 0, o(79899))],
                pre_change: [h.t(null, void 0, o(796768)), h.t(null, void 0, o(353211))],
                post_change: [h.t(null, void 0, o(287719)), h.t(null, void 0, o(427921))],
                bid: [h.t(null, void 0, o(395506)), h.t(null, void 0, o(395506))],
                ask: [h.t(null, void 0, o(535928)), h.t(null, void 0, o(535928))],
                close: [h.t(null, void 0, o(862578)), h.t(null, void 0, o(862578))],
                open: [h.t(null, void 0, o(16610)), h.t(null, void 0, o(16610))],
                high: [h.t(null, void 0, o(778254)), h.t(null, void 0, o(778254))],
                low: [h.t(null, void 0, o(165318)), h.t(null, void 0, o(165318))],
                gap: [h.t(null, void 0, o(907188)), h.t(null, void 0, o(907188))],
                price_earnings_to_growth_ttm: [h.t(null, void 0, o(6284)), h.t(null, void 0, o(955588))],
                price_sales: [h.t(null, void 0, o(10684)), h.t(null, void 0, o(10684))],
                price_book_fq: [h.t(null, void 0, o(126853)), h.t(null, void 0, o(368565))],
                price_free_cash_flow_ttm: [h.t(null, void 0, o(929758)), h.t(null, void 0, o(461751))],
                float_shares_outstanding: [h.t(null, void 0, o(99768)), h.t(null, void 0, o(620734))],
                free_cash_flow: [h.t(null, void 0, o(844667)), h.t(null, void 0, o(823980))],
                total_shares_outstanding: [h.t(null, void 0, o(600368)), h.t(null, void 0, o(600368))],
                total_shares_diluted: [h.t(null, void 0, o(788149)), h.t(null, void 0, o(788149))],
                total_value_traded: [h.t(null, void 0, o(525729)), h.t(null, void 0, o(660954))],
                change_from_open: [h.t(null, void 0, o(778676)), h.t(null, void 0, o(776021))],
                change_from_open_abs: [h.t(null, void 0, o(643878)), h.t(null, void 0, o(953086))],
                "Perf.W": [h.t(null, void 0, o(890996)), h.t(null, void 0, o(122577))],
                "Perf.1M": [h.t(null, void 0, o(585212)), h.t(null, void 0, o(802933))],
                "Perf.3M": [h.t(null, void 0, o(263886)), h.t(null, void 0, o(514469))],
                "Perf.6M": [h.t(null, void 0, o(143196)), h.t(null, void 0, o(319848))],
                "Perf.Y": [h.t(null, void 0, o(823446)), h.t(null, void 0, o(201989))],
                "Perf.YTD": [h.t(null, void 0, o(807134)), h.t(null, void 0, o(598739))],
                "Perf.5Y": [h.t(null, void 0, o(738333)), h.t(null, void 0, o(166710))],
                "Perf.All": [h.t(null, void 0, o(605881)), h.t(null, void 0, o(963837))],
                "Volatility.W": [h.t(null, void 0, o(130049)), h.t(null, void 0, o(70280))],
                "Volatility.M": [h.t(null, void 0, o(335961)), h.t(null, void 0, o(25711))],
                "Volatility.D": [h.t(null, void 0, o(339226)), h.t(null, void 0, o(339226))],
                RSI: [h.t(null, void 0, o(444554)), h.t(null, void 0, o(230537))],
                RSI7: [h.t(null, void 0, o(722241)), h.t(null, void 0, o(901578))],
                ADX: [h.t(null, void 0, o(500627)), h.t(null, void 0, o(431739))],
                "ADX+DI": [h.t(null, void 0, o(184381)), h.t(null, {
                    context: "Positive_Directional_Indicator_short_title"
                }, o(267618))],
                "ADX-DI": [h.t(null, void 0, o(474190)), h.t(null, {
                    context: "Negative_Directional_Indicator_short_title"
                }, o(371511))],
                ATR: [h.t(null, void 0, o(755882)), h.t(null, void 0, o(798268))],
                Mom: [h.t(null, void 0, o(468222)), h.t(null, void 0, o(126687))],
                "High.All": [h.t(null, void 0, o(176382)), h.t(null, void 0, o(176382))],
                "Low.All": [h.t(null, void 0, o(399900)), h.t(null, void 0, o(399900))],
                "High.6M": [h.t(null, void 0, o(203345)), h.t(null, void 0, o(203345))],
                "Low.6M": [h.t(null, void 0, o(248280)), h.t(null, void 0, o(248280))],
                "High.3M": [h.t(null, void 0, o(121250)), h.t(null, void 0, o(121250))],
                "Low.3M": [h.t(null, void 0, o(692070)), h.t(null, void 0, o(692070))],
                "High.1M": [h.t(null, void 0, o(220974)), h.t(null, void 0, o(220974))],
                "Low.1M": [h.t(null, void 0, o(352739)), h.t(null, void 0, o(352739))],
                EMA5: [h.t(null, void 0, o(513079)).format({
                    number: "5"
                }), h.t(null, void 0, o(755460))],
                EMA10: [h.t(null, void 0, o(513079)).format({
                    number: "10"
                }), h.t(null, void 0, o(775556))],
                EMA20: [h.t(null, void 0, o(513079)).format({
                    number: "20"
                }), h.t(null, void 0, o(559511))],
                EMA30: [h.t(null, void 0, o(513079)).format({
                    number: "30"
                }), h.t(null, void 0, o(727577))],
                EMA50: [h.t(null, void 0, o(513079)).format({
                    number: "50"
                }), h.t(null, void 0, o(30194))],
                EMA100: [h.t(null, void 0, o(513079)).format({
                    number: "100"
                }), h.t(null, void 0, o(790009))],
                EMA200: [h.t(null, void 0, o(513079)).format({
                    number: "200"
                }), h.t(null, void 0, o(302984))],
                SMA5: [h.t(null, void 0, o(141337)).format({
                    number: "5"
                }), h.t(null, void 0, o(646917))],
                SMA10: [h.t(null, void 0, o(141337)).format({
                    number: "10"
                }), h.t(null, void 0, o(524449))],
                SMA20: [h.t(null, void 0, o(141337)).format({
                    number: "20"
                }), h.t(null, void 0, o(860806))],
                SMA30: [h.t(null, void 0, o(141337)).format({
                    number: "30"
                }), h.t(null, void 0, o(869398))],
                SMA50: [h.t(null, void 0, o(141337)).format({
                    number: "50"
                }), h.t(null, void 0, o(552362))],
                SMA100: [h.t(null, void 0, o(141337)).format({
                    number: "100"
                }), h.t(null, void 0, o(769702))],
                SMA200: [h.t(null, void 0, o(141337)).format({
                    number: "200"
                }), h.t(null, void 0, o(346186))],
                "Stoch.K": [h.t(null, void 0, o(855483)), h.t(null, void 0, o(261017))],
                "Stoch.D": [h.t(null, void 0, o(41433)), h.t(null, void 0, o(742226))],
                "MACD.macd": [h.t(null, void 0, o(526469)), h.t(null, void 0, o(13668))],
                "MACD.signal": [h.t(null, void 0, o(723610)), h.t(null, void 0, o(696697))],
                "Aroon.Up": [h.t(null, void 0, o(225828)), h.t(null, void 0, o(89574))],
                "Aroon.Down": [h.t(null, void 0, o(787752)), h.t(null, void 0, o(512527))],
                "BB.upper": [h.t(null, void 0, o(94146)), h.t(null, void 0, o(318995))],
                "BB.lower": [h.t(null, void 0, o(623567)), h.t(null, void 0, o(626701))],
                goodwill: [h.t(null, void 0, o(577557)), h.t(null, void 0, o(577557))],
                debt_to_equity_fq: [h.t(null, void 0, o(379111)), h.t(null, void 0, o(206617))],
                CCI20: [h.t(null, void 0, o(893733)), h.t(null, void 0, o(892566))],
                "DonchCh20.Upper": [h.t(null, void 0, o(693480)), h.t(null, void 0, o(319815))],
                "DonchCh20.Lower": [h.t(null, void 0, o(4705)), h.t(null, void 0, o(239696))],
                HullMA9: [h.t(null, void 0, o(831572)), h.t(null, void 0, o(405681))],
                AO: [h.t(null, void 0, o(510206)), h.t(null, void 0, o(327665))],
                "Pivot.M.Classic.S3": [h.t(null, void 0, o(540685)), h.t(null, void 0, o(649248))],
                "Pivot.M.Classic.S2": [h.t(null, void 0, o(403135)), h.t(null, void 0, o(42913))],
                "Pivot.M.Classic.S1": [h.t(null, void 0, o(223647)), h.t(null, void 0, o(523814))],
                "Pivot.M.Classic.Middle": [h.t(null, void 0, o(654807)), h.t(null, void 0, o(82730))],
                "Pivot.M.Classic.R1": [h.t(null, void 0, o(232015)), h.t(null, void 0, o(985668))],
                "Pivot.M.Classic.R2": [h.t(null, void 0, o(974467)), h.t(null, void 0, o(610101))],
                "Pivot.M.Classic.R3": [h.t(null, void 0, o(903801)), h.t(null, void 0, o(622247))],
                "Pivot.M.Fibonacci.S3": [h.t(null, void 0, o(4937)), h.t(null, void 0, o(649248))],
                "Pivot.M.Fibonacci.S2": [h.t(null, void 0, o(79698)), h.t(null, void 0, o(42913))],
                "Pivot.M.Fibonacci.S1": [h.t(null, void 0, o(990180)), h.t(null, void 0, o(523814))],
                "Pivot.M.Fibonacci.Middle": [h.t(null, void 0, o(628462)), h.t(null, void 0, o(82730))],
                "Pivot.M.Fibonacci.R1": [h.t(null, void 0, o(992200)), h.t(null, void 0, o(985668))],
                "Pivot.M.Fibonacci.R2": [h.t(null, void 0, o(530871)), h.t(null, void 0, o(610101))],
                "Pivot.M.Fibonacci.R3": [h.t(null, void 0, o(693496)), h.t(null, void 0, o(622247))],
                "Pivot.M.Camarilla.S3": [h.t(null, void 0, o(142703)), h.t(null, void 0, o(649248))],
                "Pivot.M.Camarilla.S2": [h.t(null, void 0, o(128938)), h.t(null, void 0, o(42913))],
                "Pivot.M.Camarilla.S1": [h.t(null, void 0, o(28429)), h.t(null, void 0, o(523814))],
                "Pivot.M.Camarilla.Middle": [h.t(null, void 0, o(197758)), h.t(null, void 0, o(82730))],
                "Pivot.M.Camarilla.R1": [h.t(null, void 0, o(962748)), h.t(null, void 0, o(985668))],
                "Pivot.M.Camarilla.R2": [h.t(null, void 0, o(518732)), h.t(null, void 0, o(610101))],
                "Pivot.M.Camarilla.R3": [h.t(null, void 0, o(879438)), h.t(null, void 0, o(622247))],
                "Pivot.M.Woodie.S3": [h.t(null, void 0, o(891660)), h.t(null, void 0, o(649248))],
                "Pivot.M.Woodie.S2": [h.t(null, void 0, o(203566)), h.t(null, void 0, o(42913))],
                "Pivot.M.Woodie.S1": [h.t(null, void 0, o(536510)), h.t(null, void 0, o(523814))],
                "Pivot.M.Woodie.Middle": [h.t(null, void 0, o(357527)), h.t(null, void 0, o(82730))],
                "Pivot.M.Woodie.R1": [h.t(null, void 0, o(192732)), h.t(null, void 0, o(985668))],
                "Pivot.M.Woodie.R2": [h.t(null, void 0, o(574023)), h.t(null, void 0, o(610101))],
                "Pivot.M.Woodie.R3": [h.t(null, void 0, o(212993)), h.t(null, void 0, o(622247))],
                "Pivot.M.Demark.S1": [h.t(null, void 0, o(46685)), h.t(null, void 0, o(523814))],
                "Pivot.M.Demark.Middle": [h.t(null, void 0, o(695847)), h.t(null, void 0, o(82730))],
                "Pivot.M.Demark.R1": [h.t(null, void 0, o(742575)), h.t(null, void 0, o(985668))],
                "KltChnl.upper": [h.t(null, void 0, o(576828)), h.t(null, void 0, o(282330))],
                "KltChnl.lower": [h.t(null, void 0, o(621474)), h.t(null, void 0, o(865104))],
                "P.SAR": [h.t(null, void 0, o(32969)), h.t(null, void 0, o(971923))],
                "Value.Traded": [h.t(null, void 0, o(176126)), h.t(null, void 0, o(176126))],
                MoneyFlow: [h.t(null, void 0, o(484341)), h.t(null, {
                    context: "Money_Flow_short_title"
                }, o(114232))],
                ChaikinMoneyFlow: [h.t(null, void 0, o(467829)), h.t(null, {
                    context: "Chaikin_Money_Flow_short_title"
                }, o(732056))],
                "Recommend.All": [h.t(null, void 0, o(489415)), h.t(null, void 0, o(489415))],
                "Recommend.MA": [h.t(null, void 0, o(510759)), h.t(null, void 0, o(510759))],
                "Recommend.Other": [h.t(null, void 0, o(869945)), h.t(null, void 0, o(869945))],
                "Stoch.RSI.K": [h.t(null, void 0, o(209288)), h.t(null, void 0, o(146122))],
                "Stoch.RSI.D": [h.t(null, void 0, o(397008)), h.t(null, void 0, o(467469))],
                "W.R": [h.t(null, void 0, o(31110)), h.t(null, void 0, o(518711))],
                ROC: [h.t(null, void 0, o(686407)), h.t(null, void 0, o(476267))],
                BBPower: [h.t(null, {
                    context: "study"
                }, o(961333)), h.t(null, void 0, o(820736))],
                UO: [h.t(null, void 0, o(297506)), h.t(null, void 0, o(130541))],
                "Ichimoku.CLine": [h.t(null, void 0, o(252290)), h.t(null, void 0, o(158969))],
                "Ichimoku.BLine": [h.t(null, void 0, o(286153)), h.t(null, void 0, o(708109))],
                "Ichimoku.Lead1": [h.t(null, void 0, o(115742)), h.t(null, void 0, o(337063))],
                "Ichimoku.Lead2": [h.t(null, void 0, o(338775)), h.t(null, void 0, o(888233))],
                VWAP: [h.t(null, {
                    context: "study"
                }, o(363893)), h.t(null, void 0, o(705682))],
                VWMA: [h.t(null, void 0, o(991039)), h.t(null, void 0, o(529373))],
                ADR: [h.t(null, void 0, o(345336)), h.t(null, void 0, o(15769))],
                "24h_vol|5": [h.t(null, void 0, o(144117)), h.t(null, void 0, o(540224))],
                "24h_vol_change|5": [h.t(null, void 0, o(744492)), h.t(null, void 0, o(766382))],
                total_revenue_yoy_growth_fq: [h.t(null, void 0, o(659144)), h.t(null, void 0, o(659144))],
                total_revenue_qoq_growth_fq: [h.t(null, void 0, o(815831)), h.t(null, void 0, o(815831))],
                total_revenue_yoy_growth_fy: [h.t(null, void 0, o(733662)), h.t(null, void 0, o(733662))],
                total_revenue_yoy_growth_ttm: [h.t(null, void 0, o(699165)), h.t(null, void 0, o(699165))],
                gross_profit_yoy_growth_fq: [h.t(null, void 0, o(17233)), h.t(null, void 0, o(17233))],
                gross_profit_qoq_growth_fq: [h.t(null, void 0, o(697372)), h.t(null, void 0, o(697372))],
                gross_profit_yoy_growth_fy: [h.t(null, void 0, o(691522)), h.t(null, void 0, o(691522))],
                gross_profit_yoy_growth_ttm: [h.t(null, void 0, o(841564)), h.t(null, void 0, o(841564))],
                ebitda_yoy_growth_fq: [h.t(null, void 0, o(598271)), h.t(null, void 0, o(598271))],
                ebitda_qoq_growth_fq: [h.t(null, void 0, o(430668)), h.t(null, void 0, o(430668))],
                ebitda_yoy_growth_fy: [h.t(null, void 0, o(259569)), h.t(null, void 0, o(259569))],
                ebitda_yoy_growth_ttm: [h.t(null, void 0, o(570413)), h.t(null, void 0, o(570413))],
                net_income_yoy_growth_fq: [h.t(null, void 0, o(166047)), h.t(null, void 0, o(166047))],
                net_income_qoq_growth_fq: [h.t(null, void 0, o(274651)), h.t(null, void 0, o(274651))],
                net_income_yoy_growth_fy: [h.t(null, void 0, o(699836)), h.t(null, void 0, o(699836))],
                net_income_yoy_growth_ttm: [h.t(null, void 0, o(393811)), h.t(null, void 0, o(393811))],
                free_cash_flow_yoy_growth_fq: [h.t(null, void 0, o(930618)), h.t(null, void 0, o(930618))],
                free_cash_flow_qoq_growth_fq: [h.t(null, void 0, o(703584)), h.t(null, void 0, o(703584))],
                free_cash_flow_yoy_growth_fy: [h.t(null, void 0, o(951877)), h.t(null, void 0, o(951877))],
                free_cash_flow_yoy_growth_ttm: [h.t(null, void 0, o(511927)), h.t(null, void 0, o(511927))],
                earnings_per_share_diluted_yoy_growth_fq: [h.t(null, void 0, o(607493)), h.t(null, void 0, o(607493))],
                earnings_per_share_diluted_qoq_growth_fq: [h.t(null, void 0, o(4442)), h.t(null, void 0, o(4442))],
                earnings_per_share_diluted_yoy_growth_fy: [h.t(null, void 0, o(5344)), h.t(null, void 0, o(5344))],
                earnings_per_share_diluted_yoy_growth_ttm: [h.t(null, void 0, o(641613)), h.t(null, void 0, o(641613))],
                dps_common_stock_prim_issue_yoy_growth_fy: [h.t(null, void 0, o(529188)), h.t(null, void 0, o(529188))],
                total_assets_yoy_growth_fq: [h.t(null, void 0, o(799677)), h.t(null, void 0, o(799677))],
                total_assets_qoq_growth_fq: [h.t(null, void 0, o(417209)), h.t(null, void 0, o(417209))],
                total_assets_yoy_growth_fy: [h.t(null, void 0, o(666409)), h.t(null, void 0, o(666409))],
                total_debt_yoy_growth_fq: [h.t(null, void 0, o(419108)), h.t(null, void 0, o(419108))],
                total_debt_qoq_growth_fq: [h.t(null, void 0, o(847108)), h.t(null, void 0, o(847108))],
                total_debt_yoy_growth_fy: [h.t(null, void 0, o(178874)), h.t(null, void 0, o(178874))],
                sell_gen_admin_exp_other_ratio_fy: [h.t(null, void 0, o(59444)), h.t(null, void 0, o(643471))],
                sell_gen_admin_exp_other_ratio_ttm: [h.t(null, void 0, o(103374)), h.t(null, void 0, o(467336))],
                research_and_dev_ratio_fy: [h.t(null, void 0, o(818733)), h.t(null, void 0, o(239186))],
                research_and_dev_ratio_ttm: [h.t(null, void 0, o(231007)), h.t(null, void 0, o(775524))],
                gross_profit_margin_fy: [h.t(null, void 0, o(949976)), h.t(null, void 0, o(949976))],
                oper_income_margin_fy: [h.t(null, void 0, o(660525)), h.t(null, void 0, o(660525))],
                net_income_bef_disc_oper_margin_fy: [h.t(null, void 0, o(651951)), h.t(null, void 0, o(651951))],
                cash_n_equivalents_fq: [h.t(null, void 0, o(861516)), h.t(null, void 0, o(861516))],
                cash_n_equivalents_fy: [h.t(null, void 0, o(773575)), h.t(null, void 0, o(773575))],
                cash_n_short_term_invest_fq: [h.t(null, void 0, o(207792)), h.t(null, void 0, o(537521))],
                cash_n_short_term_invest_fy: [h.t(null, void 0, o(501717)), h.t(null, void 0, o(263143))],
                centralization: [h.t(null, void 0, o(975620)), h.t(null, void 0, o(975620))],
                fiscal_period_end_fy: [h.t(null, void 0, o(744569)), h.t(null, void 0, o(744569))],
                fiscal_period_fq: [h.t(null, void 0, o(295535)), h.t(null, void 0, o(295535))],
                fiscal_period_end_fq: [h.t(null, void 0, o(933919)), h.t(null, void 0, o(933919))],
                enterprise_value_current: [h.t(null, void 0, o(34654)), h.t(null, void 0, o(34654))],
                price_earnings_current: [h.t(null, void 0, o(111879)), h.t(null, void 0, o(111879))],
                price_sales_current: [h.t(null, void 0, o(977192)), h.t(null, void 0, o(977192))],
                price_book_current: [h.t(null, void 0, o(741611)), h.t(null, void 0, o(741611))],
                price_cash_flow_current: [h.t(null, void 0, o(789094)), h.t(null, void 0, o(789094))],
                price_free_cash_flow_current: [h.t(null, void 0, o(974614)), h.t(null, void 0, o(974614))],
                total_revenue_ttm: [h.t(null, void 0, o(346888)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(346888)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                revenue_per_share_ttm: [h.t(null, void 0, o(449828)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(449828)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                gross_profit_ttm: [h.t(null, void 0, o(917302)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(917302)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                oper_income_ttm: [h.t(null, void 0, o(133816)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(133816)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                net_income_ttm: [h.t(null, void 0, o(470246)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(470246)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                earnings_per_share_diluted_fq: [h.t(null, void 0, o(769635)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(769635)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                total_shares_outstanding_current: [h.t(null, void 0, o(207032)), h.t(null, void 0, o(207032))],
                float_shares_outstanding_current: [h.t(null, void 0, o(946055)), h.t(null, void 0, o(946055))],
                total_assets_fq: [h.t(null, void 0, o(351050)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(351050)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                total_equity_fq: [h.t(null, void 0, o(705705)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(705705)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                total_debt_fq: [h.t(null, void 0, o(20950)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(20950)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                book_per_share_fq: [h.t(null, void 0, o(913555)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(913555)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                current_ratio_fq: [h.t(null, void 0, o(931095)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(931095)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                asset_turnover_fq: [h.t(null, void 0, o(446121)).format({
                    period: h.t(null, void 0, o(505581))
                }), h.t(null, void 0, o(446121)).format({
                    period: h.t(null, void 0, o(505581))
                })],
                cash_f_operating_activities_ttm: [h.t(null, void 0, o(333853)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(333853)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                cash_f_investing_activities_ttm: [h.t(null, void 0, o(57807)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(57807)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                cash_f_financing_activities_ttm: [h.t(null, void 0, o(562034)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(562034)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                free_cash_flow_ttm: [h.t(null, void 0, o(141794)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(141794)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                capital_expenditures_ttm: [h.t(null, void 0, o(607389)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(607389)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                gross_margin_ttm: [h.t(null, void 0, o(924791)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(924791)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                operating_margin_ttm: [h.t(null, void 0, o(137439)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(137439)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                pre_tax_margin_ttm: [h.t(null, void 0, o(83161)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(83161)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                net_margin_ttm: [h.t(null, void 0, o(494365)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(494365)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                return_on_assets_fq: [h.t(null, void 0, o(572026)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(572026)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                return_on_equity_fq: [h.t(null, void 0, o(981813)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(981813)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                return_on_invested_capital_fq: [h.t(null, void 0, o(990148)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(990148)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                revenue_per_employee_fy: [h.t(null, void 0, o(712371)).format({
                    period: h.t(null, void 0, o(560729))
                }), h.t(null, void 0, o(712371)).format({
                    period: h.t(null, void 0, o(560729))
                })],
                net_income_per_employee_fy: [h.t(null, void 0, o(577783)).format({
                    period: h.t(null, void 0, o(560729))
                }), h.t(null, void 0, o(577783)).format({
                    period: h.t(null, void 0, o(560729))
                })],
                dividend_amount_recent: [h.t(null, void 0, o(339780)), h.t(null, void 0, o(339780))],
                dividend_amount_upcoming: [h.t(null, void 0, o(725722)), h.t(null, void 0, o(725722))],
                ex_dividend_date_recent: [h.t(null, void 0, o(422944)), h.t(null, void 0, o(422944))],
                ex_dividend_date_upcoming: [h.t(null, void 0, o(959815)), h.t(null, void 0, o(959815))],
                dividend_payout_ratio_ttm: [h.t(null, void 0, o(121099)).format({
                    period: h.t(null, void 0, o(284634))
                }), h.t(null, void 0, o(121099)).format({
                    period: h.t(null, void 0, o(284634))
                })],
                price_target_average: [h.t(null, void 0, o(651015)), h.t(null, void 0, o(651015))]
            };
            var q = o(493239);
            let H = null;
            const z = () => H;
            var G = o(775110),
                X = o(923549),
                K = o(238739),
                Y = o(554794),
                J = o(162088),
                Z = o(48632),
                Q = o(502506),
                ee = o(601285),
                te = o(383425),
                oe = o(829016),
                re = o(14723),
                ie = o(693505),
                ne = o(159402),
                le = o(364697),
                se = o(110416),
                ae = o(623788),
                ce = o(492619),
                de = o(11951),
                ue = o(630410),
                he = o(672687),
                pe = o(651316),
                ge = o(601354),
                _e = o(829605),
                me = o(488287),
                ve = o(636627),
                fe = o(837553),
                ye = o(249478);
            const be = [{
                    key: "Candle.3BlackCrows",
                    name: h.t(null, void 0, o(995436)),
                    svg: G
                }, {
                    key: "Candle.3WhiteSoldiers",
                    name: h.t(null, void 0, o(56386)),
                    svg: X
                }, {
                    key: "Candle.AbandonedBaby.Bearish",
                    name: h.t(null, void 0, o(164388)),
                    svg: K
                }, {
                    key: "Candle.AbandonedBaby.Bullish",
                    name: h.t(null, void 0, o(677668)),
                    svg: Y
                }, {
                    key: "Candle.Doji",
                    name: h.t(null, {
                        context: "study"
                    }, o(327517)),
                    svg: J
                }, {
                    key: "Candle.Doji.Dragonfly",
                    name: h.t(null, void 0, o(489930)),
                    svg: Z
                }, {
                    key: "Candle.Doji.Gravestone",
                    name: h.t(null, void 0, o(208006)),
                    svg: Q
                }, {
                    key: "Candle.Engulfing.Bearish",
                    name: h.t(null, void 0, o(405299)),
                    svg: ee
                }, {
                    key: "Candle.Engulfing.Bullish",
                    name: h.t(null, void 0, o(679832)),
                    svg: te
                }, {
                    key: "Candle.EveningStar",
                    name: h.t(null, void 0, o(894075)),
                    svg: oe
                }, {
                    key: "Candle.Hammer",
                    name: h.t(null, void 0, o(585085)),
                    svg: re
                }, {
                    key: "Candle.HangingMan",
                    name: h.t(null, void 0, o(519287)),
                    svg: ie
                }, {
                    key: "Candle.Harami.Bearish",
                    name: h.t(null, void 0, o(66503)),
                    svg: ne
                }, {
                    key: "Candle.Harami.Bullish",
                    name: h.t(null, void 0, o(84441)),
                    svg: le
                }, {
                    key: "Candle.InvertedHammer",
                    name: h.t(null, void 0, o(439801)),
                    svg: se
                }, {
                    key: "Candle.Kicking.Bearish",
                    name: h.t(null, void 0, o(604410)),
                    svg: ae
                }, {
                    key: "Candle.Kicking.Bullish",
                    name: h.t(null, void 0, o(789371)),
                    svg: ce
                }, {
                    key: "Candle.LongShadow.Lower",
                    name: h.t(null, void 0, o(947641)),
                    svg: de
                }, {
                    key: "Candle.LongShadow.Upper",
                    name: h.t(null, void 0, o(978880)),
                    svg: ue
                }, {
                    key: "Candle.Marubozu.Black",
                    name: h.t(null, void 0, o(810910)),
                    svg: he
                }, {
                    key: "Candle.Marubozu.White",
                    name: h.t(null, void 0, o(579285)),
                    svg: pe
                }, {
                    key: "Candle.MorningStar",
                    name: h.t(null, void 0, o(440490)),
                    svg: ge
                }, {
                    key: "Candle.ShootingStar",
                    name: h.t(null, void 0, o(956752)),
                    svg: _e
                }, {
                    key: "Candle.SpinningTop.Black",
                    name: h.t(null, {
                        context: "study"
                    }, o(271354)),
                    svg: me
                }, {
                    key: "Candle.SpinningTop.White",
                    name: h.t(null, {
                        context: "study"
                    }, o(397464)),
                    svg: ve
                }, {
                    key: "Candle.TriStar.Bearish",
                    name: h.t(null, void 0, o(863205)),
                    svg: fe
                }, {
                    key: "Candle.TriStar.Bullish",
                    name: h.t(null, void 0, o(512861)),
                    svg: ye
                }].sort(((e, t) => e.name.localeCompare(t.name))),
                Se = new w({
                    priceScale: 1e8,
                    minMove: 1
                }),
                we = new m.PriceFormatter({
                    priceScale: 100,
                    minMove: 1,
                    fractional: !1
                }),
                Ce = new m.PriceFormatter({
                    priceScale: 1,
                    minMove: 1,
                    fractional: !1
                }),
                ke = new v.VolumeFormatter,
                xe = new f.PercentageFormatter,
                Te = new f.PercentageFormatter({
                    priceScale: 1
                }),
                Fe = new class {
                    constructor(e) {
                        this._formatStr = e || "%y-%m-%d"
                    }
                    format(e) {
                        const t = new Date(1e3 * e);
                        return this._formatStr.replace("%y", (0, y.numberToStringWithLeadingZero)(t.getUTCFullYear(), 4)).replace("%m", (0, y.numberToStringWithLeadingZero)(t.getUTCMonth() + 1, 2)).replace("%d", (0, y.numberToStringWithLeadingZero)(t.getUTCDate(), 2))
                    }
                },
                Me = (0, x.getRecommendsRange)(),
                Ae = {
                    Any: h.t(null, void 0, o(882675)),
                    Exotic: h.t(null, void 0, o(257626)),
                    Major: h.t(null, void 0, o(67973)),
                    Minor: h.t(null, void 0, o(844650)),
                    Africa: h.t(null, void 0, o(578163)),
                    Americas: h.t(null, void 0, o(615493)),
                    Asia: h.t(null, void 0, o(360389)),
                    Europe: h.t(null, void 0, o(546890)),
                    Pacific: h.t(null, void 0, o(847081)),
                    "Middle East": h.t(null, void 0, o(64614))
                },
                Ee = [{
                    key: "today",
                    name: h.t(null, void 0, o(205935))
                }, {
                    key: "tomorrow",
                    name: h.t(null, void 0, o(315404))
                }, {
                    key: "yesterday",
                    name: h.t(null, void 0, o(943320))
                }, {
                    key: "next_five",
                    name: h.t(null, void 0, o(558570))
                }, {
                    key: "prev_five",
                    name: h.t(null, void 0, o(988701))
                }, {
                    key: "this_week",
                    name: h.t(null, void 0, o(847228))
                }, {
                    key: "next_week",
                    name: h.t(null, void 0, o(116468))
                }, {
                    key: "prev_week",
                    name: h.t(null, void 0, o(50121))
                }, {
                    key: "this_month",
                    name: h.t(null, void 0, o(405778))
                }],
                Pe = ["today", "yesterday", "prev_five", "prev_week", "this_week", "this_month"],
                De = ["today", "tomorrow", "next_five", "next_week", "this_week", "this_month"],
                Be = e => null == e || "" === e.toString().trim(),
                $e = e => t => {
                    const o = Le(t, Ee);
                    if (o) {
                        const t = Ne(o);
                        if (t) return ((e, t, o = "earnings_release_date,earnings_release_next_date") => [{
                            left: o,
                            operation: "in_range",
                            right: [e / 1e3, t / 1e3]
                        }, {
                            left: o,
                            operation: "nequal",
                            right: t / 1e3
                        }])(t[0], t[1], e)
                    }
                    return !1
                },
                Re = (e, t) => Object.keys(t).find((o => t[o] === e)) || e,
                Ie = (e, t, o, r) => {
                    const i = r.filter((t => t[e] === o));
                    return i.length > 0 ? i[0][t] : ""
                },
                Oe = (e, t) => Ie("key", "name", e, t),
                Le = (e, t) => Ie("name", "key", e, t),
                Ne = e => {
                    const t = q.get_timezone(z()),
                        o = (() => {
                            const e = q.get_timezone(z()),
                                t = new Date,
                                o = q.utc_to_cal(e, t.getTime());
                            return q.get_cal(e, o.getUTCFullYear(), o.getUTCMonth(), o.getUTCDate())
                        })();
                    let r, i;
                    if ("today" === e) r = o.getTime(), i = q.add_days_considering_dst(t, o, 1).getTime();
                    else if ("tomorrow" === e) r = q.add_days_considering_dst(t, o, 1).getTime(), i = q.add_days_considering_dst(t, o, 2).getTime();
                    else if ("yesterday" === e) {
                        const e = 6e4;
                        r = q.add_days_considering_dst(t, o, -1).getTime(), i = o.getTime() - e
                    } else if ("next_five" === e) r = q.add_days_considering_dst(t, o, 1).getTime(), i = q.add_days_considering_dst(t, o, 5).getTime();
                    else if ("prev_five" === e) r = q.add_days_considering_dst(t, o, -5).getTime(), i = o.getTime();
                    else if ("this_week" === e) {
                        const e = (o.getDay() + 6) % 7;
                        r = q.add_days_considering_dst(t, o, -e).getTime(), i = q.add_days_considering_dst(t, o, 7 - e).getTime()
                    } else if ("next_week" === e) {
                        const e = (o.getDay() + 6) % 7 - 7;
                        r = q.add_days_considering_dst(t, o, -e).getTime(), i = q.add_days_considering_dst(t, o, 7 - e).getTime()
                    } else if ("prev_week" === e) {
                        const e = (o.getDay() + 6) % 7 + 7;
                        r = q.add_days_considering_dst(t, o, -e).getTime(), i = q.add_days_considering_dst(t, o, 7 - e).getTime()
                    } else if ("this_month" === e) {
                        const e = o.getDate(),
                            n = new Date(o.getFullYear(), o.getMonth(), 0).getDate();
                        r = q.add_days_considering_dst(t, o, 1 - e).getTime(), i = q.add_days_considering_dst(t, o, n - e).getTime()
                    }
                    return !(!r || !i) && [r, i]
                },
                We = {
                    dr: [h.t(null, void 0, o(578677)), h.t(null, void 0, o(56908)), {
                        nowrap: !0
                    }],
                    etf: [h.t(null, void 0, o(988789)), h.t(null, void 0, o(988789))],
                    common: [h.t(null, void 0, o(677186)), ""],
                    preferred: [h.t(null, void 0, o(804067)), h.t(null, void 0, o(82730))],
                    closedend: [h.t(null, void 0, o(107008)), h.t(null, void 0, o(932964))],
                    etn: [h.t(null, void 0, o(971065)), h.t(null, void 0, o(971065))],
                    reit: [h.t(null, void 0, o(702612)), h.t(null, void 0, o(702612))],
                    unit: [h.t(null, void 0, o(742444)), h.t(null, void 0, o(742444))],
                    mutual: [h.t(null, void 0, o(475950)), h.t(null, void 0, o(141836))],
                    trust: [h.t(null, void 0, o(608665)), h.t(null, void 0, o(773581))],
                    structured: [h.t(null, void 0, o(524048)), h.t(null, void 0, o(273807))],
                    spot: [h.t(null, void 0, o(783013)), ""],
                    futures: [h.t(null, void 0, o(353539)), ""],
                    perpetual: [h.t(null, void 0, o(14738)), ""]
                },
                je = ["dr", "etf", "common", "preferred", "closedend", "etn", "reit", "unit", "mutual", "trust", "structured"],
                Ve = ["spot", "futures", "perpetual"],
                Ue = e => ["open", "high", "low", "close"].filter((t => t !== e)),
                qe = e => ["SMA5", "SMA10", "SMA20", "SMA30", "SMA50", "SMA100", "SMA200", "EMA5", "EMA10", "EMA20", "EMA30", "EMA50", "EMA100", "EMA200"].filter((t => t !== e)),
                He = e => ["Ichimoku.BLine", "Ichimoku.CLine", "Ichimoku.Lead1", "Ichimoku.Lead2"].filter((t => t !== e)),
                ze = ["crosses", "crosses_above", "crosses_below"];

            function Ge(e, ...t) {
                const o = t[t.length - 1];
                if (o.searchValue) {
                    const t = (0,
                        T.parseHtml)(e).childNodes;
                    let r = "";
                    for (let e = 0; e < t.length; e++) t[e].classList && (t[e].classList.contains("tv-screener__symbol") && (t[e].innerHTML = Ke(t[e].textContent.trim(), o.searchValue)), r += t[e].outerHTML);
                    return r + " "
                }
                return e
            }
            const Xe = {
                name: {
                    fixed: !0,
                    control: "select",
                    category: 1,
                    inplaceEditorLeftOffset: 10,
                    filterTitle: U.type[0],
                    rangeTitles: We,
                    additionalColumns: ["description", "name", "type", "subtype", "update_mode"],
                    additionalFormatter: (e, t, o, r, i, n = "") => {
                        const l = ((e, t) => Xe.type.disabled || !Xe.type.checked ? "" : `<span class="tv-screener__type" title="${Xe.type.mutateDisplayValue(e,t)}"><sup>${Xe.type.mutateDisplayValue(e,t,!0)}</sup></span>`)(o, r);
                        return ((e, t, o, r, i) => {
                            const n = new C.DataModeIndicator({
                                classSuffix: "--for-screener",
                                short: !0
                            });
                            if (null !== i && "string" == typeof i) {
                                const e = (0, _.parseUpdateMode)(i);
                                null === e ? n.setMode(i) : n.setMode(e.mode, e.interval)
                            }
                            if (Xe.description.disabled || !Xe.description.checked) return n.getElement().outerHTML;
                            const l = {
                                description: e,
                                pro_name: r,
                                short_name: o
                            };
                            let s = e ? (0, k.getTranslatedSymbolDescription)(l).toString().toUpperCase() : "";
                            Xe.name.searchValue && (s = Ke(s, Xe.name.searchValue));
                            const a = !Xe.description.disabled || Xe.description.checked ? `<span class="tv-screener__description">${s} ${t}</span>` : "";
                            return `${n.getElement().outerHTML}${a}`
                        })(e, l, t, n, i)
                    },
                    mutateDisplayValue: Ge,
                    tooltip: (e, t) => Xe.description.disabled || !Xe.description.checked ? t : e,
                    useDefaultRange: !0,
                    defaultRange: je,
                    customFilterCondition: e => Xe.type.customFilterCondition(e),
                    search: !0
                },
                description: {
                    hiddenColumn: !0,
                    hideSetupColumn: !0
                },
                logoid: {
                    hiddenColumn: !1,
                    hideSetupColumn: !0,
                    skipField: !0
                },
                currency_logoid: {
                    hiddenColumn: !1,
                    hideSetupColumn: !0,
                    skipField: !0
                },
                base_currency_logoid: {
                    hiddenColumn: !1,
                    hideSetupColumn: !0,
                    skipField: !0
                },
                exchange: {
                    control: "select",
                    category: 1,
                    mutateDisplayValue: e => "AMEX" === e ? "NYSE ARCA" : e,
                    rangeTitles: {
                        AMEX: ["NYSE ARCA", "NYSE ARCA", {
                            nowrap: !0
                        }]
                    }
                },
                centralization: {
                    control: "select",
                    category: 1,
                    hideSetupColumn: !0,
                    rangeTitles: {
                        cex: ["CEX", "CEX"],
                        dex: ["DEX", "DEX"]
                    }
                },
                submarket: {
                    control: "select",
                    category: 1
                },
                sector: {
                    category: 1,
                    filterCondition: "select",
                    sourceRange: ["Major", "Minor", "Exotic"],
                    mutateDisplayValue: (e, ...t) => {
                        const o = Ge(e, t);
                        return (0, V.triesTranslateScreenerData)(o)
                    }
                },
                index: {
                    control: "select",
                    isSingle: !0,
                    category: 1,
                    hideSetupColumn: !0,
                    groupFilter: !0,
                    customFilterCondition: e => {
                        const t = Xe.index.sourceRange ? Xe.index.sourceRange.find((t => t.name === e)) : null;
                        return !!t && {
                            type: "index",
                            values: [t.id]
                        }
                    }
                },
                industry: {
                    control: "select",
                    category: 1
                },
                country: {
                    control: "select",
                    category: 1
                },
                type: {
                    hiddenColumn: !0,
                    hideSetupColumn: !0,
                    filterCondition: "select",
                    category: 1,
                    rangeTitles: We,
                    sortableColumn: !1,
                    resettableFilter: !1,
                    useDefaultRange: !0,
                    defaultRange: je,
                    additionalColumns: ["subtype"],
                    mutateDisplayValue: (e, t, o = !1) => t && We[t] ? We[t][o ? 1 : 0] : We[e] ? We[e][o ? 1 : 0] : "",
                    customFilterCondition: I
                },
                market_cap_basic: {
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                market_cap_calc: {
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                market_cap_diluted_calc: {
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                volume: {
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                average_volume_10d_calc: {
                    title: U.average_volume[0],
                    shortTitle: U.average_volume[1],
                    control: "range",
                    formatter: ke,
                    category: 1,
                    useDefaultTimeInterval: !0
                },
                average_volume_30d_calc: {
                    control: "range",
                    formatter: ke,
                    category: 1,
                    useDefaultTimeInterval: !0
                },
                average_volume_60d_calc: {
                    control: "range",
                    formatter: ke,
                    category: 1,
                    useDefaultTimeInterval: !0
                },
                average_volume_90d_calc: {
                    control: "range",
                    formatter: ke,
                    category: 1,
                    useDefaultTimeInterval: !0
                },
                relative_volume_10d_calc: {
                    title: U.relative_volume[0],
                    shortTitle: U.relative_volume[1],
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                "relative_volume_intraday.5": {
                    title: U.relative_volume_at_time[0],
                    shortTitle: U.relative_volume_at_time[1],
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1,
                    useDefaultTimeIntervalFromFieldName: !0
                },
                change: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.1": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.5": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.15": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.60": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.240": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.1W": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                "change.1M": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: {
                        stock: ["change", "premarket_change", "postmarket_change"],
                        default: []
                    },
                    formatter: xe,
                    category: 3,
                    highlightChange: !0
                },
                change_abs: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.1": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.5": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.15": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.60": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.240": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.1W": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "change_abs.1M": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                bid: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    forexFormatter: Se,
                    category: 1,
                    mutateDisplayValue: e => `<span>${e}</span>`
                },
                ask: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    forexFormatter: Se,
                    category: 1,
                    mutateDisplayValue: e => `<span>${e}</span>`
                },
                open: {
                    control: "condition",
                    conditionFields: {
                        stock: Ue("open").concat("premarket_open", "postmarket_open", "premarket_close", "postmarket_close", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        forex: Ue("open").concat("bid", "ask", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        default: Ue("open").concat(qe(), "BB.upper", "BB.lower", "HullMA9", He())
                    },
                    formatter: Se,
                    forexFormatter: Se,
                    category: 1
                },
                close: {
                    title: h.t(null, void 0, o(7953)),
                    shortTitle: h.t(null, void 0, o(7953)),
                    control: "condition",
                    conditionFields: {
                        stock: Ue("close").concat("premarket_close", "postmarket_close", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        forex: Ue("close").concat("bid", "ask", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        default: Ue("close").concat(qe(), "BB.upper", "BB.lower", "HullMA9", He())
                    },
                    formatter: Se,
                    forexFormatter: Se,
                    category: 1,
                    mutateDisplayValue: e => `<span>${e}</span>`
                },
                high: {
                    control: "condition",
                    conditionFields: {
                        stock: Ue("high").concat("premarket_high", "postmarket_high", "premarket_close", "postmarket_close", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        forex: Ue("high").concat("bid", "ask", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        default: Ue("high").concat(qe(), "BB.upper", "BB.lower", "HullMA9", He())
                    },
                    formatter: Se,
                    forexFormatter: Se,
                    category: 1
                },
                low: {
                    control: "condition",
                    conditionFields: {
                        stock: Ue("low").concat("premarket_low", "postmarket_low", "premarket_close", "postmarket_close", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        forex: Ue("low").concat("bid", "ask", qe(), "HullMA9", "BB.upper", "BB.lower", He()),
                        default: Ue("low").concat(qe(), "BB.upper", "BB.lower", "HullMA9", He())
                    },
                    formatter: Se,
                    forexFormatter: Se,
                    category: 1
                },
                gap: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                price_earnings_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                price_sales_ratio: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                return_on_assets: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                return_on_equity: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                debt_to_equity: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    category: 2
                },
                current_ratio: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                quick_ratio: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                price_book_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                price_book_ratio: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                price_free_cash_flow_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                beta_1_year: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    category: 3
                },
                operating_margin: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                earnings_per_share_basic_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                ebitda: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                change_from_open: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                change_from_open_abs: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.W": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.1M": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.3M": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.6M": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.Y": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.YTD": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.5Y": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Perf.All": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                "Volatility.W": {
                    control: "condition",
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3
                },
                "Volatility.M": {
                    control: "condition",
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3
                },
                "Volatility.D": {
                    control: "condition",
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3
                },
                RSI: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["RSI", "RSI[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processRSISignal,
                    signalComputation: x.signalComputationFunctions.computeRSISignal
                },
                RSI7: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["RSI7", "RSI7[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processRSISignal,
                    signalComputation: x.signalComputationFunctions.computeRSISignal
                },
                ADX: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["ADX", "ADX+DI", "ADX-DI", "ADX+DI[1]", "ADX-DI[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processADXSignal,
                    signalComputation: x.signalComputationFunctions.computeADXSignal
                },
                "ADX+DI": {
                    control: "condition",
                    conditionFields: ["ADX-DI"],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 3
                },
                "ADX-DI": {
                    control: "condition",
                    conditionFields: ["ADX+DI"],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 3
                },
                ATR: {
                    control: "condition",
                    conditionFields: [],
                    formatter: Se,
                    category: 3
                },
                Mom: {
                    control: "condition",
                    conditionFields: [],
                    formatter: Se,
                    filterFormatter: Ce,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Mom", "Mom[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMomSignal,
                    signalComputation: x.signalComputationFunctions.computeMomSignal
                },
                "High.All": {
                    control: "toggle",
                    filter: {
                        operator: "eless",
                        value: "high"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "Low.All": {
                    control: "toggle",
                    filter: {
                        operator: "egreater",
                        value: "low"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                price_52_week_high: {
                    control: "toggle",
                    filter: {
                        operator: "eless",
                        value: "high"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                price_52_week_low: {
                    control: "toggle",
                    filter: {
                        operator: "egreater",
                        value: "low"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                is_primary: {
                    title: U.is_primary[0],
                    control: "toggle",
                    filter: {
                        operator: "equal",
                        value: !0
                    },
                    category: 1
                },
                active_symbol: {
                    hideSetupColumn: !0,
                    control: "toggle",
                    filter: {
                        operator: "equal",
                        value: !0
                    },
                    category: 1
                },
                "High.6M": {
                    control: "toggle",
                    filter: {
                        operator: "eless",
                        value: "high"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "Low.6M": {
                    control: "toggle",
                    filter: {
                        operator: "egreater",
                        value: "low"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "High.3M": {
                    control: "toggle",
                    filter: {
                        operator: "eless",
                        value: "high"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "Low.3M": {
                    control: "toggle",
                    filter: {
                        operator: "egreater",
                        value: "low"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "High.1M": {
                    control: "toggle",
                    filter: {
                        operator: "eless",
                        value: "high"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                "Low.1M": {
                    control: "toggle",
                    filter: {
                        operator: "egreater",
                        value: "low"
                    },
                    formatter: we,
                    forexFormatter: Se,
                    category: 3
                },
                EMA5: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA5")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA5", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA10: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA10")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA10", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA20: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA20")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA20", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA30: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA30")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA30", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA50: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA50")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA50", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA100: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA100")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA100", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                EMA200: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("EMA200")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["EMA200", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA5: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA5")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA5", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA10: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA10")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA10", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA20: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA20")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA20", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA30: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA30")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA30", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA50: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA50")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA50", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA100: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA100")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA100", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                SMA200: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("SMA200")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["SMA200", "close"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMASignal,
                    signalComputation: x.signalComputationFunctions.computeMASignal
                },
                "Stoch.K": {
                    control: "condition",
                    conditionFields: Ue().concat(["Stoch.D"]),
                    formatter: we,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Stoch.K", "Stoch.D", "Stoch.K[1]", "Stoch.D[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processStochSignal,
                    signalComputation: x.signalComputationFunctions.computeStochSignal
                },
                "Stoch.D": {
                    control: "condition",
                    conditionFields: Ue().concat(["Stoch.K"]),
                    formatter: we,
                    category: 3
                },
                "MACD.macd": {
                    control: "condition",
                    conditionFields: Ue().concat(["MACD.signal"]),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["MACD.macd", "MACD.signal"],
                    mutateDisplayValue: x.signalDisplayFunctions.processMACDSignal,
                    signalComputation: x.signalComputationFunctions.computeMACDSignal
                },
                "MACD.signal": {
                    control: "condition",
                    conditionFields: Ue().concat(["MACD.macd"]),
                    formatter: Se,
                    category: 3
                },
                "Aroon.Up": {
                    control: "condition",
                    conditionFields: ["Aroon.Down"],
                    formatter: we,
                    category: 3
                },
                "Aroon.Down": {
                    control: "condition",
                    conditionFields: ["Aroon.Up"],
                    formatter: we,
                    category: 3
                },
                "BB.upper": {
                    control: "condition",
                    conditionFields: Ue().concat(["BB.lower", "KltChnl.upper", "KltChnl.lower"]),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["close", "BB.upper"],
                    mutateDisplayValue: x.signalDisplayFunctions.processBBSellSignal,
                    signalComputation: x.signalComputationFunctions.computeBBSellSignal
                },
                "BB.lower": {
                    control: "condition",
                    conditionFields: Ue().concat(["BB.upper", "KltChnl.upper", "KltChnl.lower"]),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["close", "BB.lower"],
                    mutateDisplayValue: x.signalDisplayFunctions.processBBBuySignal,
                    signalComputation: x.signalComputationFunctions.computeBBBuySignal
                },
                "KltChnl.upper": {
                    control: "condition",
                    conditionFields: Ue().concat(["KltChnl.lower", "BB.upper", "BB.lower"]),
                    formatter: Se,
                    category: 3
                },
                "KltChnl.lower": {
                    control: "condition",
                    conditionFields: Ue().concat(["KltChnl.upper", "BB.upper", "BB.lower"]),
                    formatter: Se,
                    category: 3
                },
                "P.SAR": {
                    control: "condition",
                    conditionFields: Ue(),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["P.SAR", "open"],
                    mutateDisplayValue: x.signalDisplayFunctions.processPSARSignal,
                    signalComputation: x.signalComputationFunctions.computePSARSignal
                },
                "Value.Traded": {
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                MoneyFlow: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3
                },
                ChaikinMoneyFlow: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3
                },
                goodwill: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                net_debt: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_debt: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                revenue_per_employee: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                return_on_invested_capital: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                after_tax_margin: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                pre_tax_margin: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_margin: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_profit_margin_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                oper_income_margin_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                net_income_bef_disc_oper_margin_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_margin_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_margin_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                sell_gen_admin_exp_other_ratio_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2
                },
                sell_gen_admin_exp_other_ratio_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2
                },
                research_and_dev_ratio_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2
                },
                research_and_dev_ratio_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2
                },
                dividends_paid: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                dividend_yield_recent: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                basic_eps_net_income: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                net_income: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                gross_profit: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                gross_profit_fq: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                number_of_shareholders: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                float_shares_outstanding: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_shares_outstanding_fundamental: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_shares_outstanding: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_shares_diluted: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_value_traded: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_assets: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_current_assets: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_revenue: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_liabilities_fy: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                total_liabilities_fq: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                dividends_per_share_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                earnings_per_share_diluted_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                enterprise_value_ebitda_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                enterprise_value_fq: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                price_revenue_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                number_of_employees: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                last_annual_eps: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                last_annual_revenue: {
                    control: "range",
                    formatter: ke,
                    category: 2
                },
                CCI20: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["CCI20", "CCI20[1]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processCCI20Signal,
                    signalComputation: x.signalComputationFunctions.computeCCI20Signal
                },
                "DonchCh20.Upper": {
                    control: "condition",
                    conditionFields: Ue().concat(["DonchCh20.Lower"]),
                    formatter: Se,
                    category: 3
                },
                "DonchCh20.Lower": {
                    control: "condition",
                    conditionFields: Ue().concat(["DonchCh20.Upper"]),
                    formatter: Se,
                    category: 3
                },
                HullMA9: {
                    control: "condition",
                    conditionFields: Ue().concat(qe("HullMA9")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.HullMA9"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                AO: {
                    control: "condition",
                    conditionFields: [],
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["AO", "AO[1]", "AO[2]"],
                    mutateDisplayValue: x.signalDisplayFunctions.processAOSignal,
                    signalComputation: x.signalComputationFunctions.computeAOSignal
                },
                "Pivot.M.Classic.Middle": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.R1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.R2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.R3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.S1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.S2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Classic.S3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.Middle": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.R1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.R2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.R3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.S1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.S2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Fibonacci.S3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.Middle": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.R1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.R2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.R3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.S1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.S2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Camarilla.S3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.Middle": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.R1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.R2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.R3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.S1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.S2": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Woodie.S3": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Demark.Middle": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Demark.R1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                "Pivot.M.Demark.S1": {
                    formatter: we,
                    forexFormatter: Se,
                    category: 3,
                    align: "right"
                },
                candlestick: {
                    alias: "name",
                    control: "select",
                    category: 3,
                    sortableColumn: !1,
                    additionalColumns: be.map((e => e.key)),
                    mutateDisplayValue: (e, ...t) => {
                        const o = [];
                        for (let e = 0; e < be.length; ++e) t[e] && o.push(be[e]);
                        return o.length ? o.map((e => `<span class="tv-screener-table__pattern_icon apply-common-tooltip common-tooltip-fixed common-tooltip-below common-tooltip-html" data-color-theme="round-shadow" title='<div class="tv-screener-table__pattern_tooltip_container">${e.svg}<div>${e.name}</div></div>'>${e.svg}</span>`)).join(" ") : '<span class="tv-screener-table__pattern_empty">—</span>'
                    },
                    range: be.map((e => e.name)),
                    sourceRange: be,
                    customFilterCondition: e => {
                        Array.isArray(e) || (e = [e]);
                        return {
                            left: e.map((e => Le(e, be))).join(","),
                            operation: "equal",
                            right: 1
                        }
                    }
                },
                update_mode: {
                    hiddenColumn: !1,
                    hideSetupColumn: !0,
                    skipField: !0
                },
                premarket_change: {
                    title: h.t(null, void 0, o(796768)),
                    shortTitle: h.t(null, void 0, o(353211)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: ["change"],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                premarket_change_abs: {
                    title: h.t(null, void 0, o(910602)),
                    shortTitle: h.t(null, void 0, o(34990)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: ["change_abs"],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                premarket_change_from_open: {
                    title: h.t(null, void 0, o(732699)),
                    shortTitle: h.t(null, void 0, o(596880)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                premarket_change_from_open_abs: {
                    title: h.t(null, void 0, o(892667)),
                    shortTitle: h.t(null, void 0, o(899332)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                premarket_close: {
                    title: h.t(null, void 0, o(360312)),
                    shortTitle: h.t(null, void 0, o(360312)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                premarket_gap: {
                    title: h.t(null, void 0, o(652207)),
                    shortTitle: h.t(null, void 0, o(652207)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: ["gap"],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                premarket_high: {
                    title: h.t(null, void 0, o(271515)),
                    shortTitle: h.t(null, void 0, o(271515)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                premarket_low: {
                    title: h.t(null, void 0, o(551019)),
                    shortTitle: h.t(null, void 0, o(551019)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                premarket_open: {
                    title: h.t(null, void 0, o(613611)),
                    shortTitle: h.t(null, void 0, o(613611)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                premarket_volume: {
                    title: h.t(null, void 0, o(689401)),
                    shortTitle: h.t(null, void 0, o(689401)),
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                postmarket_change: {
                    title: h.t(null, void 0, o(287719)),
                    shortTitle: h.t(null, void 0, o(427921)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: ["change"],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 3,
                    highlightChange: !0
                },
                postmarket_change_abs: {
                    title: h.t(null, void 0, o(959511)),
                    shortTitle: h.t(null, void 0, o(846926)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: ["change_abs"],
                    formatter: Se,
                    forexFormatter: Se,
                    category: 3,
                    highlightChange: !0
                },
                postmarket_close: {
                    title: h.t(null, void 0, o(723752)),
                    shortTitle: h.t(null, void 0, o(723752)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                postmarket_high: {
                    title: h.t(null, void 0, o(448860)),
                    shortTitle: h.t(null, void 0, o(448860)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                postmarket_low: {
                    title: h.t(null, void 0, o(20712)),
                    shortTitle: h.t(null, void 0, o(20712)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                postmarket_open: {
                    title: h.t(null, void 0, o(95190)),
                    shortTitle: h.t(null, void 0, o(95190)),
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 1
                },
                postmarket_volume: {
                    title: h.t(null, void 0, o(999602)),
                    shortTitle: h.t(null, void 0, o(999602)),
                    control: "range",
                    formatter: ke,
                    category: 1
                },
                earnings_per_share_forecast_next_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                earnings_per_share_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                earnings_release_date: {
                    control: "select",
                    isSingle: !0,
                    category: 2,
                    sortable: !1,
                    useDefaultRange: !0,
                    defaultRange: Ee.filter((e => -1 !== Pe.indexOf(e.key))).map((e => e.name)),
                    sourceRange: Ee,
                    customFilterCondition: $e("earnings_release_date"),
                    formatter: Fe
                },
                earnings_release_next_date: {
                    control: "select",
                    isSingle: !0,
                    category: 2,
                    sortable: !1,
                    useDefaultRange: !0,
                    defaultRange: Ee.filter((e => -1 !== De.indexOf(e.key))).map((e => e.name)),
                    sourceRange: Ee,
                    customFilterCondition: $e("earnings_release_next_date"),
                    formatter: Fe
                },
                "Recommend.All": {
                    control: "select",
                    category: 3,
                    mutateDisplayValue: x.signalDisplayFunctions.processRecommendSignal,
                    signalComputation: x.signalComputationFunctions.computeRecommendSignal,
                    useDefaultRange: !0,
                    sortable: !1,
                    sortSelectedFirst: !1,
                    defaultRange: Me,
                    customFilterCondition: e => (0, x.generateRecommendsRequest)(e, "Recommend.All")
                },
                "Recommend.MA": {
                    control: "select",
                    category: 3,
                    mutateDisplayValue: x.signalDisplayFunctions.processRecommendSignal,
                    signalComputation: x.signalComputationFunctions.computeRecommendSignal,
                    useDefaultRange: !0,
                    sortable: !1,
                    sortSelectedFirst: !1,
                    defaultRange: Me,
                    customFilterCondition: e => (0, x.generateRecommendsRequest)(e, "Recommend.MA")
                },
                "Recommend.Other": {
                    control: "select",
                    category: 3,
                    mutateDisplayValue: x.signalDisplayFunctions.processRecommendSignal,
                    signalComputation: x.signalComputationFunctions.computeRecommendSignal,
                    useDefaultRange: !0,
                    sortable: !1,
                    sortSelectedFirst: !1,
                    defaultRange: Me,
                    customFilterCondition: e => (0, x.generateRecommendsRequest)(e, "Recommend.Other")
                },
                "Stoch.RSI.K": {
                    control: "condition",
                    conditionFields: ["Stoch.RSI.D"],
                    formatter: we,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.Stoch.RSI"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                "Stoch.RSI.D": {
                    control: "condition",
                    conditionFields: ["Stoch.RSI.K"],
                    formatter: we,
                    category: 3
                },
                "W.R": {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.WR"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                ROC: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3
                },
                BBPower: {
                    control: "condition",
                    conditionFields: [],
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.BBPower"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                UO: {
                    control: "condition",
                    conditionFields: [],
                    formatter: we,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.UO"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                VWAP: {
                    control: "condition",
                    conditionFields: Ue().concat(qe()),
                    formatter: Se,
                    category: 3
                },
                VWMA: {
                    control: "condition",
                    conditionFields: Ue().concat(qe()),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.VWMA"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                ADR: {
                    control: "condition",
                    conditionFields: Ue(),
                    formatter: Se,
                    category: 3
                },
                "Ichimoku.CLine": {
                    control: "condition",
                    conditionFields: Ue().concat(He("Ichimoku.CLine")),
                    formatter: Se,
                    category: 3
                },
                "Ichimoku.BLine": {
                    control: "condition",
                    conditionFields: Ue().concat(He("Ichimoku.BLine")),
                    formatter: Se,
                    category: 3,
                    displaySignal: !0,
                    additionalColumns: ["Rec.Ichimoku"],
                    mutateDisplayValue: x.signalDisplayFunctions.processSimpleSignal,
                    signalComputation: x.signalComputationFunctions.computeSimpleSignal
                },
                "Ichimoku.Lead1": {
                    control: "condition",
                    conditionFields: Ue().concat(He("Ichimoku.Lead1")),
                    formatter: Se,
                    category: 3
                },
                "Ichimoku.Lead2": {
                    control: "condition",
                    conditionFields: Ue().concat(He("Ichimoku.Lead2")),
                    formatter: Se,
                    category: 3
                },
                elements: {
                    hiddenOperators: ze,
                    title: h.t(null, void 0, o(898507)),
                    shortTitle: h.t(null, void 0, o(898507)),
                    control: "condition",
                    conditionFields: [],
                    formatter: Ce,
                    category: 1
                },
                basic_elements: {
                    hiddenOperators: ze,
                    title: h.t(null, void 0, o(921906)),
                    shortTitle: h.t(null, void 0, o(921906)),
                    control: "condition",
                    conditionFields: [],
                    formatter: Ce,
                    category: 1
                },
                dps_common_stock_prim_issue_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2
                },
                "24h_vol|5": {
                    category: 1,
                    formatter: ke,
                    control: "range",
                    title: U["24h_vol|5"][0],
                    shortTitle: U["24h_vol|5"][1]
                },
                "24h_vol_change|5": {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    category: 1,
                    highlightChange: !0
                },
                currency: {
                    control: "select",
                    defaultRange: ["USD", "USDT", "USDC", "BUSD", "BTC", "ETH", "DAI", "BNB", "WBTC", "WETH"],
                    disabled: !0,
                    category: 1,
                    hideSetupColumn: !0
                },
                total_revenue_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_revenue_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_revenue_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_revenue_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_profit_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_profit_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_profit_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                gross_profit_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                ebitda_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                ebitda_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                ebitda_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                ebitda_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                net_income_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                net_income_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                net_income_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                net_income_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                free_cash_flow_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                earnings_per_share_diluted_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                earnings_per_share_diluted_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                earnings_per_share_diluted_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                earnings_per_share_diluted_yoy_growth_ttm: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                dps_common_stock_prim_issue_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_assets_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_assets_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_assets_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_debt_yoy_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_debt_qoq_growth_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                total_debt_yoy_growth_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                },
                cash_n_equivalents_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: ke,
                    category: 2
                },
                cash_n_equivalents_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: ke,
                    category: 2
                },
                cash_n_short_term_invest_fq: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: ke,
                    category: 2
                },
                cash_n_short_term_invest_fy: {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    formatter: ke,
                    category: 2
                }
            };

            function Ke(e, t) {
                t = t.replace(/(\s+)/, "(<[^>]+>)*$1(<[^>]+>)*");
                const o = new RegExp("(" + t + ")", "gi");
                return e.replace(o, "<mark>$1</mark>")
            }

            function Ye(e, t) {
                for (let o = 0; o < e.length; ++o) {
                    const r = e[o];
                    r.left && Xe[r.left] && (r.left = E(r.left, t))
                }
            }

            function Je(e, t, o, r) {
                if (Array.isArray(t) && 0 === t.length) throw new Error("Empty value");
                let i = o && o[e] ? o[e] : t;
                if ("function" == typeof Xe[e].customFilterCondition) {
                    const t = Xe[e].customFilterCondition(i);
                    if (t) return Array.isArray(t) ? Ye(t, r) : ("candlestick" === e && (t.left = t.left.split(",").map((e => E(e, r))).join(",")), t.left && Xe[t.left] && (t.left = E(t.left, r))), t.filterOR && (Ye(t.filter, r), Ye(t.filterOR, r)), t.filter2Flag && (Ye(t.filter, r), Ye(t.filter2AndPart, r)), t
                }
                if ("function" == typeof Xe[e].mutateFilterConditionValue) {
                    const t = Xe[e].mutateFilterConditionValue(i);
                    t && (i = t)
                }
                const n = Array.isArray(i);
                if (i && "object" == typeof i && !n) {
                    const t = {
                        left: e,
                        operation: i.operator
                    };
                    return i.value && (t.right = i.value), t
                }
                return {
                    left: E(e, r),
                    operation: n ? "in_range" : "equal",
                    right: n ? i.slice() : i
                }
            }

            function Ze(e, t, o, r) {
                if (Be(t) && Be(o)) throw new Error("Empty value");
                let i, n = {};
                switch (Xe[e].control) {
                    case "range":
                        if (t && "object" == typeof t && !Array.isArray(t)) {
                            n = {
                                left: e,
                                operation: t.operator
                            }, t.value && (n.right = t.value);
                            break
                        }
                        var l = o ? Array.isArray(o[e]) && o[e].slice() || [] : t.slice();
                        n = {
                            left: E(e, r),
                            operation: "in_range",
                            right: l
                        }, 2 === l.length && (0, g.isNumber)(l[0]) && (0, g.isNumber)(l[1]) && (-1e100 == +l[0] ? n = {
                            left: E(e, r),
                            operation: "eless",
                            right: l[1]
                        } : 1e100 == +l[1] && (n = {
                            left: E(e, r),
                            operation: "egreater",
                            right: l[0]
                        }));
                        break;
                    case "condition":
                        if (Be(t.operator)) throw new Error("Empty value operator");
                        if (Be(t.value)) throw new Error("Empty value");
                        i = o && o[e].value ? o[e].value : t.value, Xe[i] && (i = E(i, r)), n = {
                            left: E(e, r),
                            operation: o && o[e].operator ? o[e].operator : t.operator,
                            right: i
                        };
                        break;
                    case "toggle":
                        n = {
                            left: E(e, r),
                            operation: o && o[e].operator ? o[e].operator : Xe[e].filter.operator,
                            right: o && o[e].value ? o[e].value : Xe[e].filter.value
                        };
                        break;
                    case "select":
                        n = Je(e, t, o, r);
                        break;
                    default:
                        "select" === Xe[e].filterCondition && (n = Je(e, t, o, r))
                }
                return n
            }

            function Qe(e, t) {
                ! function(e, t) {
                    for (const o in e) e[o].disabled = 2 === e[o].category || t.includes(o)
                }(e, (t || []).concat("type", "industry", "market_cap_basic", "beta_1_year", "Value.Traded", "MoneyFlow", "ChaikinMoneyFlow", "elements", "basic_elements", "premarket_change", "premarket_change_abs", "premarket_change_from_open", "premarket_change_from_open_abs", "premarket_close", "premarket_gap", "premarket_high", "premarket_low", "premarket_open", "premarket_volume", "postmarket_change", "postmarket_change_abs", "postmarket_close", "postmarket_high", "postmarket_low", "postmarket_open", "postmarket_volume"))
            }

            function et() {
                for (const e of Object.keys(U)) e in Xe && (Xe[e].title = Xe[e].title || U[e][0], Xe[e].shortTitle = Xe[e].shortTitle || U[e][1])
            }

            function tt(e, t) {
                if (delete Xe.name.control, et(), "forex" === e && (Xe.country.title = h.t(null, void 0, o(703556)), Xe.country.shortTitle = h.t(null, void 0, o(703556)), delete Xe.sector.control, Xe.sector.title = h.t(null, void 0, o(533064)), Xe.sector.shortTitle = h.t(null, void 0, o(533064)), Xe.sector.resettableFilter = !1, Xe.sector.mutateFilterConditionValue = e => !!e && (Array.isArray(e) ? e.map((e => Re(e, Ae))) : Re(e, Ae))), "stock" === e) {
                    Xe.sector.title = h.t(null, void 0, o(99804)), Xe.sector.shortTitle = h.t(null, void 0, o(99804)), Xe.type.customFilterCondition = I, Xe.type.defaultRange = je, Xe.name.defaultRange = je, Xe.sector.control = "select", Xe.sector.resettableFilter = !0, delete Xe.sector.mutateFilterConditionValue;
                    for (const e in Xe) Xe[e].disabled = !1
                }["stock", "crypto"].includes(e) && (Xe.name.control = "select"), "crypto" === e && (Xe.sector.title = h.t(null, void 0, o(609797)), Xe.sector.shortTitle = h.t(null, void 0, o(609797)), Xe.sector.control = "select", Xe.sector.resettableFilter = !0, delete Xe.sector.mutateFilterConditionValue, Xe.name.additionalColumns.push("exchange"),
                        Xe.type.defaultRange = Ve, Xe.name.defaultRange = Ve, Xe.type.customFilterCondition = O), "crypto" !== e && (Xe.name.additionalColumns = Xe.name.additionalColumns.filter((e => "exchange" !== e))), "crypto_mkt" === e && (Xe.sector.title = h.t(null, void 0, o(399709)), Xe.sector.shortTitle = h.t(null, void 0, o(399709))), ["crypto", "crypto_mkt"].includes(e) && (Xe.total_shares_outstanding.title = h.t(null, void 0, o(983692)), Xe.total_shares_outstanding.shortTitle = h.t(null, void 0, o(667808))), "sector" === e && (Xe.description.hiddenColumn = !1, Xe.description.title = h.t(null, void 0, o(99804)), Xe.description.shortTitle = h.t(null, void 0, o(99804)), Xe.description.mutateDisplayValue = Ge), "industry" === e && (Xe.description.hiddenColumn = !1, Xe.description.title = h.t(null, void 0, o(407727)), Xe.description.shortTitle = h.t(null, void 0, o(407727)), Xe.description.mutateDisplayValue = Ge, Xe.elements.title = h.t(null, void 0, o(921906)), Xe.elements.shortTitle = h.t(null, void 0, o(921906)), Xe.sector.control = "select", Xe.sector.resettableFilter = !0), ["sector", "industry"].includes(t) && (Xe.sector.hiddenColumn = !0), "bonds" === e && (Xe.close.title = h.t(null, {
                        context: "Bonds"
                    }, o(568461)), Xe.close.shortTitle = h.t(null, {
                        context: "Bonds"
                    }, o(568461)), Xe.coupon = {
                        title: h.t(null, void 0, o(332961)),
                        shortTitle: h.t(null, void 0, o(332961)),
                        align: "right",
                        formatter: xe
                    }, Xe.maturity_date = {
                        title: h.t(null, void 0, o(147789)),
                        shortTitle: h.t(null, void 0, o(147789)),
                        align: "right",
                        mutateDisplayValue: P.mutateSimpleDate
                    }), "continuous_futures" === e && (Xe.expiration = {
                        title: h.t(null, void 0, o(886777)),
                        shortTitle: h.t(null, void 0, o(886777)),
                        align: "right",
                        mutateDisplayValue: P.mutateSimpleDate
                    }),
                    function(e, t) {
                        switch (e) {
                            case "stock":
                                ["bid", "ask", "currency", "centralization"].forEach((e => {
                                    t[e].disabled = !0
                                }));
                                break;
                            case "forex":
                                Qe(t, ["exchange", "volume", "relative_volume_10d_calc", "relative_volume_intraday.5", "average_volume_10d_calc", "average_volume_30d_calc", "average_volume_60d_calc", "average_volume_90d_calc", "currency", "centralization"]);
                                break;
                            case "futures":
                            case "cfd":
                                Qe(t, ["bid", "ask", "centralization"]);
                                break;
                            case "crypto":
                                Qe(t, ["country", "sector"])
                        }
                    }(e, Xe);
                ["market_cap_calc", "market_cap_diluted_calc", "total_shares_outstanding", "total_shares_diluted", "total_value_traded", "24h_vol|5", "24h_vol_change|5"].forEach((t => {
                    Xe[t].disabled = !["crypto", "crypto_mkt"].includes(e)
                }));
                ["elements", "basic_elements"].forEach((t => {
                    Xe[t].disabled = !["sector", "industry"].includes(e)
                }))
            }
            et();
            const ot = [{
                    key: "-1",
                    name: h.t(null, void 0, o(710050))
                }, {
                    key: "1",
                    name: h.t(null, void 0, o(970223))
                }],
                rt = [{
                    key: "-1",
                    name: '<div class="tv-screener-table__market-icon">' + o(578507) + "</div>"
                }, {
                    key: "1",
                    name: '<div class="tv-screener-table__market-icon">' + o(289523) + "</div>"
                }];

            function it() {
                const e = (e, t, o, r) => {
                    const i = Le(e, Ee) || null,
                        n = i ? Ne(i) : null;
                    return n && n[0] <= 1e3 * t && 1e3 * t <= n[1] ? r : o
                };
                Xe.earnings_release_next_time = {
                    isSingle: !0,
                    title: h.t(null, void 0, o(312806)),
                    tooltip: (t, o, r) => {
                        const i = Xe.earnings_release_next_date.value,
                            n = e(i, t, o, r);
                        return n ? Oe((l = n).toString(), ot) || l : void 0;
                        var l
                    },
                    shortTitle: h.t(null, void 0, o(312806)),
                    disableHeaderControl: !0,
                    align: "center",
                    additionalColumns: ["earnings_release_next_date", "earnings_release_time", "earnings_release_next_time"],
                    mutateDisplayValue: (t, o, r, i) => {
                        const n = Xe.earnings_release_next_date.value,
                            l = e(n, o, r, i);
                        return l ? Oe((s = l).toString(), rt) || s : nt;
                        var s
                    },
                    category: 2
                }, Xe.close.title = h.t(null, void 0, o(7953)), Xe.close.shortTitle = h.t(null, void 0, o(7953)), Xe.earnings_release_next_date = Object.assign(Xe.earnings_release_next_date, {
                    title: h.t(null, void 0, o(722677)),
                    shortTitle: h.t(null, void 0, o(722677)),
                    noAny: !0,
                    additionalColumns: ["earnings_release_date", "earnings_release_next_date"],
                    defaultRange: Ee.map((e => e.name)),
                    resettableFilter: !1,
                    mutateDisplayValue: (e, t, o, r) => {
                        if (!o && t) return Fe.format(t);
                        if (r.value) {
                            const e = Le(r.value, Ee);
                            if (e) {
                                const r = Ne(e);
                                if (r) {
                                    if (t && lt(t, r)) return Fe.format(t);
                                    if (o && lt(o, r)) return Fe.format(o)
                                }
                            }
                        }
                        return e
                    },
                    customFilterCondition: $e()
                }), Xe.earnings_release_next_calendar_date = {
                    title: h.t(null, void 0, o(609254)),
                    shortTitle: h.t(null, void 0, o(609254)),
                    formatter: Fe,
                    category: 1,
                    additionalColumns: ["earnings_release_next_date", "earnings_release_calendar_date"],
                    mutateDisplayValue: (e, t, o) => {
                        const r = Le(Xe.earnings_release_next_date.value, Ee);
                        if (r) {
                            const o = Ne(r);
                            if (o && lt(t, o)) return e
                        }
                        return o ? Fe.format(o) : nt
                    }
                }, delete Xe.earnings_per_share_forecast_next_fq.control, Xe.earnings_per_share_forecast_next_fq.title = h.t(null, void 0, o(881220)), Xe.earnings_per_share_forecast_next_fq.shortTitle = h.t(null, void 0, o(881220)), Xe.earnings_per_share_forecast_next_fq.disableHeaderControl = !0, Xe.earnings_per_share_forecast_next_fq.align = "right", Xe.earnings_per_share_forecast_next_fq.additionalColumns = ["earnings_release_next_date", "earnings_per_share_forecast_fq"], Xe.earnings_per_share_forecast_next_fq.mutateDisplayValue = (e, t, o) => {
                    const r = Le(Xe.earnings_release_next_date.value, Ee);
                    if (r) {
                        const o = Ne(r);
                        if (o && lt(t, o)) return e
                    }
                    return o ? we.format(o) : nt
                }, Xe.earnings_per_share_fq.title = h.t(null, void 0, o(8041)), Xe.earnings_per_share_fq.shortTitle = h.t(null, void 0, o(8041)), Xe.eps_surprise_fq = {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    title: U.eps_surprise_fq[0],
                    shortTitle: U.eps_surprise_fq[1],
                    formatter: we,
                    filterFormatter: Ce,
                    category: 2,
                    highlightChange: !0
                }, Xe.eps_surprise_percent_fq = {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    title: U.eps_surprise_percent_fq[0],
                    shortTitle: U.eps_surprise_percent_fq[1],
                    formatter: xe,
                    filterFormatter: Te,
                    category: 2,
                    highlightChange: !0
                }, Xe.revenue_fq = {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    title: h.t(null, void 0, o(484933)),
                    shortTitle: h.t(null, void 0, o(484933)),
                    formatter: ke,
                    category: 1
                }, Xe.revenue_forecast_next_fq = {
                    control: "condition",
                    hiddenOperators: ze,
                    conditionFields: [],
                    title: h.t(null, void 0, o(792741)),
                    shortTitle: h.t(null, void 0, o(792741)),
                    formatter: ke,
                    category: 1,
                    additionalColumns: ["earnings_release_next_date", "revenue_forecast_fq"],
                    mutateDisplayValue: (e, t, o) => {
                        const r = Le(Xe.earnings_release_next_date.value, Ee);
                        if (r) {
                            const o = Ne(r);
                            if (o && lt(t, o)) return "0" === e ? nt : e
                        }
                        return o ? ke.format(o) : nt
                    }
                }, at()
            }
            const nt = '<span class="tv-screener-table__cell--color-normal">—</span>';

            function lt(e, t) {
                return function(e, t) {
                    const o = t[0],
                        r = t[1];
                    return o <= e && e <= r
                }(1e3 * e, t)
            }
            const st = e => {
                e.additionalColumns = ["earnings_release_next_date"], e.mutateDisplayValue = (e, t) => {
                    const o = Le(Xe.earnings_release_next_date.value, Ee);
                    if (o) {
                        const e = Ne(o);
                        if (e && lt(t, e)) return nt
                    }
                    return e
                }
            };

            function at() {
                st(Xe.earnings_per_share_fq), st(Xe.eps_surprise_fq), st(Xe.eps_surprise_percent_fq), st(Xe.revenue_fq)
            }

            function ct(e, t = "stock", o = !0) {
                if (!e) return null;
                if (["crypto_mkt"].includes(t) && e.cryptoFormatter) return e.cryptoFormatter;
                if (["forex", "crypto", "crypto_mkt", "cfd", "futures"].includes(t)) {
                    if (e.forexFilterFormatter) return e.forexFilterFormatter;
                    if (e.forexFormatter) return e.forexFormatter
                }
                return o && e.filterFormatter ? e.filterFormatter : e.formatter ? e.formatter : null
            }
            const dt = {};

            function ut(e, t, o, r) {
                const i = e + ";" + t + ";" + o + ";" + r;
                return dt[i] || (dt[i] = new m.PriceFormatter({
                    priceScale: e,
                    minMove: t,
                    fractional: o,
                    minMove2: r
                })), dt[i]
            }

            function ht(e) {
                return Xe[e] && !Xe[e].fixed && !Xe[e].disabled && !Xe[e].hideSetupColumn
            }

            function pt(e) {
                return e.filterTitle || e.title
            }
            var gt;

            function _t(e, t) {
                return Array.isArray(e) && Array.isArray(t) ? function(e, t) {
                    const o = [...e, ...t];
                    return [Math.min(...o), Math.max(...o)]
                }(e, t) : "string" != typeof e ? function(e, t) {
                    return e.operator !== t.operator ? null : "greater" === t.operator ? {
                        operator: e.operator,
                        value: Math.min(t.value, e.value)
                    } : {
                        operator: e.operator,
                        value: Math.max(e.value, t.value)
                    }
                }(e, t) : e === t ? e : null
            }! function(e) {
                e.Bonds = "bonds", e.Cfd = "cfd", e.ContinuousFutures = "continuous_futures", e.Crypto = "crypto", e.CryptoBySymbol = "crypto_by_symbol", e.CryptoMkt = "crypto_mkt", e.CryptoMktBySymbol = "crypto_mkt_by_symbol", e.Currency = "currency", e.Forex = "forex", e.Futures = "futures", e.Industry = "industry", e.PostMarket = "post_market", e.PreMarket = "pre_market", e.Sector = "sector", e.Stock = "stock", e.StockCompact = "stock_compact"
            }(gt || (gt = {}));
            const mt = {
                    forex: {
                        top_gainers: h.t(null, void 0, o(497496)),
                        top_losers: h.t(null, void 0, o(67269))
                    },
                    default: {
                        top_gainers: h.t(null, void 0, o(534822)),
                        top_losers: h.t(null, void 0, o(619430))
                    }
                },
                vt = [{
                    id: "general",
                    title: h.t(null, void 0, o(704258)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {}
                    }
                }, {
                    id: "most_capitalized",
                    title: h.t(null, void 0, o(553743)),
                    content: {
                        sort_field: "market_cap_basic",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "volume_leaders",
                    title: h.t(null, void 0, o(476709)),
                    adjustFilter: {
                        volume: [1]
                    },
                    content: {
                        sort_field: "volume",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "top_gainers",
                    title: mt.default.top_gainers,
                    adjustFilter: {
                        change: [1]
                    },
                    content: {
                        sort_field: "change",
                        sort_direction: "desc",
                        filters: {
                            change: {
                                operator: "greater",
                                value: 0
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "top_losers",
                    title: mt.default.top_losers,
                    adjustFilter: {
                        change: [0]
                    },
                    content: {
                        sort_field: "change",
                        sort_direction: "asc",
                        filters: {
                            change: {
                                operator: "less",
                                value: 0
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "ath",
                    title: h.t(null, void 0, o(561723)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            "High.All": {
                                operator: "eless",
                                value: "high"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "atl",
                    title: h.t(null, void 0, o(699864)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            "Low.All": {
                                operator: "egreater",
                                value: "low"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "high_dividend",
                    title: h.t(null, void 0, o(768450)),
                    content: {
                        sort_field: "dividend_yield_recent",
                        sort_direction: "desc",
                        filters: {
                            dividend_yield_recent: {
                                operator: "greater",
                                value: 0
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "above_52wk_high",
                    title: h.t(null, void 0, o(686478)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            price_52_week_high: {
                                operator: "eless",
                                value: "high"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "below_52wk_low",
                    title: h.t(null, void 0, o(56273)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            price_52_week_low: {
                                operator: "egreater",
                                value: "low"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "monthly_high",
                    title: h.t(null, void 0, o(708562)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            "High.1M": {
                                operator: "eless",
                                value: "high"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "monthly_low",
                    title: h.t(null, void 0, o(202388)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            "Low.1M": {
                                operator: "egreater",
                                value: "low"
                            },
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "most_volatile",
                    title: h.t(null, void 0, o(284514)),
                    adjustFilter: {
                        "Volatility.D": [1]
                    },
                    content: {
                        sort_field: "Volatility.D",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "unusual_volume",
                    title: h.t(null, void 0, o(200419)),
                    adjustFilter: {
                        relative_volume_10d_calc: [1]
                    },
                    content: {
                        sort_field: "relative_volume_10d_calc",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            relative_volume_10d_calc: null,
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "overbought",
                    title: h.t(null, void 0, o(890846)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            RSI: {
                                operator: "greater",
                                value: 70
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "oversold",
                    title: h.t(null, void 0, o(96062)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            RSI: {
                                operator: "less",
                                value: 30
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "outperforming_SMA50",
                    title: h.t(null, void 0, o(862381)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            SMA50: {
                                operator: "less",
                                value: "close"
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "underperforming_SMA50",
                    title: h.t(null, void 0, o(196067)),
                    content: {
                        sort_field: "name",
                        sort_direction: "asc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            SMA50: {
                                operator: "greater",
                                value: "close"
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "earnings_this_week",
                    title: h.t(null, void 0, o(711478)),
                    content: {
                        sort_field: "market_cap_basic",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            earnings_release_next_date: null,
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "pre_market_gainers",
                    title: h.t(null, void 0, o(171794)),
                    adjustFilter: {
                        premarket_change: [1]
                    },
                    content: {
                        sort_field: "premarket_change",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            premarket_change: {
                                operator: "greater",
                                value: 0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }, {
                    id: "after_hours_gainers",
                    title: h.t(null, void 0, o(126679)),
                    adjustFilter: {
                        postmarket_volume: [1]
                    },
                    content: {
                        sort_field: "postmarket_volume",
                        sort_direction: "desc",
                        filters: {
                            is_primary: {
                                operator: "equal",
                                value: !0
                            },
                            postmarket_volume: {
                                operator: "greater",
                                value: 0
                            },
                            active_symbol: {
                                operator: "equal",
                                value: !0
                            }
                        }
                    }
                }];

            function ft(e) {
                vt.forEach((t => {
                    if (t.disabled = !1, t.id in p.marketFilterValues.america)
                        for (const e in p.marketFilterValues.america[t.id]) t.content.filters[e] = p.marketFilterValues.america[t.id][e];
                    (t => {
                        ["forex", "crypto"].includes(e[0]) || e.includes("brazil") ? delete t.content.filters.name : t.content.filters.name = ["common", "dr", "etf"], 1 === e.length && "america" === e[0] ? t.content.filters.exchange = ["NYSE", "NASDAQ", "AMEX"] : delete t.content.filters.exchange, "general" === t.id && ("crypto" === e[0] && (t.content.sort_field = "24h_vol|5", t.content.sort_direction = "desc"), "forex" === e[0] && (t.content.sort_field = "name", t.content.sort_direction = "asc"));
                        const o = [];
                        for (const n of e) {
                            const e = p.marketFilterValues[n];
                            if (e && t.id in e)
                                if (t.disabled || null !== e[t.id]) {
                                    const n = e[t.id];
                                    for (const e in n) {
                                        const l = n[e];
                                        if (null === l || (r = t.content.filters[e], i = l, Object.prototype.toString.call(r) !== Object.prototype.toString.call(i))) delete t.content.filters[e], o.push(e);
                                        else if (!o.includes(e) && e in t.content.filters) {
                                            const r = _t(t.content.filters[e], l);
                                            r ? t.content.filters[e] = r : (delete t.content.filters[e], o.push(e))
                                        } else t.content.filters[e] = l
                                    }
                                } else t.disabled = !0
                        }
                        var r, i;
                        "forex" === e[0] ? mt.forex[t.id] && (t.title = mt.forex[t.id]) : mt.default[t.id] && (t.title = mt.default[t.id])
                    })(t), "general" === t.id && (t.disabled = "forex" !== e[0] && "crypto" !== e[0]), ["pre_market_gainers", "after_hours_gainers"].includes(t.id) && (t.disabled = !0)
                }))
            }
            const yt = JSON.parse('["BAHRAIN","BELEX","BMV","BSSE","BVB","BVL","BVMT","DFM","DSEBD","EURONEXT_AMS","EURONEXT_BRU","EURONEXT_LIS","EURONEXT_PAR","EURONEXTAMS","EURONEXTBRU","EURONEXTLIS","EURONEXTPAR","EURONEXTDUB","OSE","OSL","FSE","HKEX","HOSE","ICESG","ICEABUD","ICEUSCA","ICEENDEX","LUXSE","MOEX","MYX","NAG","NASDAQDUBAI","NSE","NSENG","NSEKE","NGM","NZX","PSE","PSX","SAPSE","SET","SGX","SZSE","SHFE","TADAWUL","TSE","TWSE","FTSEST","LME","QSE","LSE","LSIN"]');
            const bt = ["artechecom", "cincodias", "copees", "elconfidencial", "elespanolcom", "elnacionalD", "elpaisfinanciero", "elperiodicodelaenergia", "epe", "finanzasD", "lainformacioncom"],
                St = ["bovespa", "forbescombr", "genialinvestimentos", "marcopolocombr", "moneytimescombr", "NoticiasagricolaD", "poder360", "seudinheiro", "spacemoneycombr", "tradersclubbrasil", "tradersclubbrasilD", "vocesaabrilcombr", "xpicombr"];
            var wt = o(547465);
            o(112513);
            var Ct = o(61499),
                kt = o(518594);
            kt.themes[Ct.StdTheme.Light].label(), Ct.StdTheme.Light, kt.themes[Ct.StdTheme.Dark].label(), Ct.StdTheme.Dark;
            var xt;
            ! function(e) {
                e.BaseCurrencyLogoId = "base_currency_logoid", e.Change = "change", e.Country = "country", e.CurrencyLogoId = "currency_logoid", e.Description = "description", e.Industry = "industry", e.LogoId = "logoid", e.Name = "name", e.Performance1M = "Perf.1M", e.Performance3M = "Perf.3M", e.Performance6M = "Perf.6M", e.PerformanceW = "Perf.W", e.PerformanceY = "Perf.Y", e.PerformanceYTD = "Perf.YTD", e.Sector = "sector"
            }(xt || (xt = {}));
            const Tt = [{
                    id: "overview",
                    title: h.t(null, void 0, o(15797)),
                    screenerTypeContent: {
                        stock: {
                            stock: [xt.LogoId, xt.Name, "close", "change", "change_abs", "Recommend.All", "volume", "Value.Traded", "market_cap_basic", "price_earnings_ttm", "earnings_per_share_basic_ttm", "number_of_employees", xt.Sector, "description", "type"],
                            _sector: [xt.LogoId, xt.Name, "close", "change", "change_abs", "Recommend.All", "volume", "Value.Traded", "market_cap_basic", "price_earnings_ttm", "earnings_per_share_basic_ttm", "number_of_employees", "industry", "description", "type"]
                        },
                        forex: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "close", "change", "change_abs", "bid", "ask", "high", "low", "Recommend.All", "description", "type"],
                        crypto: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "close", "change", "change_abs", "high", "low", "volume", "24h_vol|5", "24h_vol_change|5", "Recommend.All", "exchange", "description"],
                        crypto_mkt: [xt.BaseCurrencyLogoId, xt.Sector, "market_cap_calc", "market_cap_diluted_calc", "close", "total_shares_outstanding", "total_shares_diluted", "total_value_traded", "change"],
                        crypto_mkt_by_symbol: [xt.CurrencyLogoId, xt.Name, "close", "change", "change_abs", "high", "low", "volume", "Recommend.All", "exchange", "description"],
                        crypto_by_symbol: [xt.CurrencyLogoId, xt.Name, "exchange", "close", "change", "change_abs", "high", "low", "volume", "Recommend.All", "description"],
                        futures: [xt.LogoId, xt.Name, "close", "change", "change_abs", "high", "low", "Recommend.All", "description"],
                        continuous_futures: [xt.LogoId, xt.Name, "expiration", "close", "change", "change_abs", "high", "low", "Recommend.All", "description"],
                        cfd: [xt.LogoId, xt.Name, "close", "change", "change_abs", "high", "low", "Recommend.All", "description"],
                        sector: ["description", "market_cap_basic", "dividend_yield_recent", "change", "volume", "elements", "basic_elements"],
                        industry: ["description", "market_cap_basic", "dividend_yield_recent", "change", "volume", xt.Sector, "elements"],
                        currency: [xt.LogoId, xt.Name, "close", "change", "change_abs", "high", "low", "Recommend.All", "description"],
                        bonds: [xt.LogoId, xt.Name, "coupon", "maturity_date", "close", "change", "change_abs", "high", "low", "Recommend.All", "description"],
                        pre_market: [xt.LogoId, xt.Name, "premarket_close", "premarket_change_abs", "premarket_change", "premarket_volume", "premarket_gap", "close", "change", "volume", "market_cap_basic"],
                        post_market: [xt.LogoId, xt.Name, "postmarket_close", "postmarket_change_abs", "postmarket_change", "postmarket_volume", "close", "change", "volume", "market_cap_basic"]
                    },
                    content: [],
                    screeners: [gt.Stock, gt.StockCompact, gt.Forex, gt.Futures, gt.ContinuousFutures, gt.Cfd, gt.Crypto, gt.CryptoMkt, gt.CryptoMktBySymbol, gt.CryptoBySymbol, gt.Sector, gt.Industry, gt.Currency, gt.Bonds, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "performance",
                    title: h.t(null, void 0, o(970074)),
                    screenerTypeContent: {
                        stock: [xt.LogoId, xt.Name, "description", "type", "change.1", "change.5", "change.15", "change.60", "change.240", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Perf.5Y", "Perf.All", "beta_1_year", "Volatility.D"],
                        futures: [xt.LogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        continuous_futures: [xt.LogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        forex: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Perf.5Y", "Perf.All", "Volatility.D"],
                        crypto: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Perf.5Y", "Perf.All", "Volatility.D"],
                        crypto_mkt: [xt.BaseCurrencyLogoId, xt.Sector, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        crypto_mkt_by_symbol: [xt.CurrencyLogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        crypto_by_symbol: [xt.CurrencyLogoId, xt.Name, "exchange", "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        cfd: [xt.LogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        sector: ["description", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y"],
                        industry: ["description", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y"],
                        currency: [xt.LogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"],
                        bonds: [xt.LogoId, xt.Name, "description", "type", "change", "change.1W", "change.1M", "Perf.3M", "Perf.6M", "Perf.YTD", "Perf.Y", "Volatility.D"]
                    },
                    content: [],
                    screeners: [gt.Stock, gt.StockCompact, gt.Forex, gt.Futures, gt.ContinuousFutures, gt.Cfd, gt.Crypto, gt.CryptoMkt, gt.CryptoBySymbol, gt.CryptoMktBySymbol, gt.Sector, gt.Industry, gt.Currency, gt.Bonds, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "extended_hours",
                    title: h.t(null, void 0, o(832349)),
                    content: [xt.LogoId, xt.Name, "description", "premarket_close", "premarket_change", "premarket_gap", "premarket_volume", "close", "change", "volume", "postmarket_close", "postmarket_change", "postmarket_volume", "Recommend.All", "market_cap_basic"],
                    screeners: [gt.Stock],
                    showOnWidget: !1
                }, {
                    id: "valuation",
                    title: h.t(null, void 0, o(201884)),
                    content: [xt.LogoId, xt.Name, "description", "type", "close", "market_cap_basic", "price_earnings_ttm", "price_revenue_ttm", "earnings_per_share_basic_ttm", "last_annual_eps", "enterprise_value_ebitda_ttm", "enterprise_value_fq", "total_shares_outstanding_fundamental"],
                    screeners: [gt.Stock, gt.StockCompact, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "dividends",
                    title: h.t(null, void 0, o(137260)),
                    content: [xt.LogoId, xt.Name, "description", "type", "close", "dividend_yield_recent", "dividends_paid", "dps_common_stock_prim_issue_fy"],
                    screeners: [gt.Stock, gt.StockCompact, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "margins",
                    title: h.t(null, {
                        context: "screener"
                    }, o(113262)),
                    content: [xt.LogoId, xt.Name, "description", "type", "gross_margin", "operating_margin", "pre_tax_margin", "after_tax_margin"],
                    screeners: [gt.Stock, gt.StockCompact, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "income_statement",
                    title: h.t(null, void 0, o(558462)),
                    content: [xt.LogoId, xt.Name, "description", "type", "basic_eps_net_income", "earnings_per_share_basic_ttm", "earnings_per_share_diluted_ttm", "ebitda", "gross_profit_fq", "gross_profit", "total_revenue", "last_annual_eps", "last_annual_revenue", "net_income"],
                    screeners: [gt.Stock, gt.StockCompact, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "balance_sheet",
                    title: h.t(null, void 0, o(902524)),
                    content: [xt.LogoId, xt.Name, "description", "type", "current_ratio", "debt_to_equity", "net_debt", "quick_ratio", "total_assets", "total_debt", "total_current_assets"],
                    screeners: [gt.Stock, gt.StockCompact, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "oscillators",
                    title: h.t(null, void 0, o(749128)),
                    screenerTypeContent: {
                        stock: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        forex: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        futures: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        continuous_futures: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        crypto: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        crypto_mkt: [xt.BaseCurrencyLogoId, xt.Sector, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        crypto_mkt_by_symbol: [xt.CurrencyLogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        crypto_by_symbol: [xt.CurrencyLogoId, xt.Name, "exchange", "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        cfd: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        currency: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"],
                        bonds: [xt.LogoId, xt.Name, "Recommend.Other", "ADX", "AO", "ATR", "CCI20", "MACD.macd", "MACD.signal", "Mom", "RSI", "Stoch.K", "Stoch.D", "description", "type"]
                    },
                    content: [],
                    screeners: [gt.Stock, gt.StockCompact, gt.Forex, gt.Futures, gt.ContinuousFutures, gt.Cfd, gt.Crypto, gt.CryptoMkt, gt.CryptoMktBySymbol, gt.CryptoBySymbol, gt.Currency, gt.Bonds, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }, {
                    id: "moving_averages",
                    title: h.t(null, void 0, o(61980)),
                    screenerTypeContent: {
                        stock: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        forex: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        futures: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        continuous_futures: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        crypto: [xt.BaseCurrencyLogoId, xt.CurrencyLogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        crypto_mkt: [xt.BaseCurrencyLogoId, xt.Sector, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        crypto_mkt_by_symbol: [xt.CurrencyLogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        crypto_by_symbol: [xt.CurrencyLogoId, xt.Name, "exchange", "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        cfd: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        currency: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"],
                        bonds: [xt.LogoId, xt.Name, "Recommend.MA", "close", "SMA20", "SMA50", "SMA200", "BB.upper", "BB.lower", "description", "type"]
                    },
                    content: [],
                    screeners: [gt.Stock, gt.StockCompact, gt.Forex, gt.Futures, gt.ContinuousFutures, gt.Cfd, gt.Crypto, gt.CryptoMkt, gt.CryptoMktBySymbol, gt.CryptoBySymbol, gt.Currency, gt.Bonds, gt.PreMarket, gt.PostMarket],
                    showOnWidget: !0
                }],
                Ft = [xt.LogoId, "name", "market_cap_basic", "earnings_per_share_forecast_next_fq", "earnings_per_share_fq", "eps_surprise_fq", "eps_surprise_percent_fq", "revenue_forecast_next_fq", "revenue_fq", "earnings_release_next_date", "earnings_release_next_calendar_date", "earnings_release_next_time", "description", "type"];

            function Mt(e) {
                const t = {
                    screenerType: gt.Stock,
                    markets: ["stock"],
                    isCompact: !1,
                    subtype: "",
                    isOnWidget: !1
                };
                let o = Tt;
                const r = Object.assign(t, e),
                    {
                        screenerType: i,
                        isCompact: l,
                        subtype: s,
                        isOnWidget: a
                    } = r,
                    {
                        markets: c
                    } = r;
                return o = o.filter((e => {
                    if (i === gt.Stock) {
                        const t = l ? `${i}_compact` : i;
                        return e.screeners.includes(t)
                    }
                    return e.screeners.includes(i)
                })), a && (o = o.filter((e => !0 === e.showOnWidget))), o.forEach((e => {
                    if (void 0 !== e.screenerTypeContent) {
                        const o = e.screenerTypeContent[(0, n.ensureDefined)(i)] || e.screenerTypeContent.stock;
                        if (t = o, Array.isArray(t)) e.content = (0, n.ensureDefined)(o);
                        else {
                            const t = Object.keys(o),
                                r = c.reduce(((e, t) => (e.push(`${(0,n.ensureDefined)(t)}_${(0,n.ensureDefined)(s)}`), e.push(`${(0,n.ensureDefined)(s)}`), e.push((0, n.ensureDefined)(t)), e)), []),
                                i = function(e, t) {
                                    for (const o of e)
                                        if (t.includes(o)) return o;
                                    return "stock"
                                }([...new Set(r)], t);
                            e.content = o[i]
                        }
                    }
                    var t;
                    a && (e.content = e.content.filter((e => "description" !== e)))
                })), o
            }
            const At = "america";

            function Et(e) {
                const t = Pt((0, p.getMarketsByScreenerType)("stock"), e),
                    o = Pt((0, p.getMarketsByScreenerType)("forex"), e),
                    r = Pt((0, p.getMarketsByScreenerType)("crypto"), e);
                return t.concat(o).concat(r)
            }

            function Pt(e, t) {
                const o = function(e) {
                    const t = yt.slice();
                    return e && St.includes(e) && t.splice(t.indexOf("BMFBOVESPA"), 1), "ambito" === e && t.splice(t.indexOf("BCBA"), 1), "hegnarno" === e && t.splice(t.indexOf("OSL"), 1), e && bt.includes(e) && t.splice(t.indexOf("BME"), 1), e && ["riyadhcapitalD", "riyadhcapitalRT"].includes(e) && (t.splice(t.indexOf("TADAWUL"), 1), t.splice(t.indexOf("DFM"), 1)), "NGX" === e && t.splice(t.indexOf("NSENG"), 1), t
                }(t);
                return Object.keys(e).filter((t => {
                    if (["forex", "crypto"].includes(t)) return !0;
                    const r = e[t];
                    return !!r && (r.stocks = r.stocks.filter((e => -1 === o.indexOf(e))), 0 !== r.stocks.length)
                })).map((t => ({
                    title: e[t] ? e[t].title + (e[t].stocks.length ? ` (${Dt(t,e)})` : "") : t,
                    value: t
                }))).sort(((e, t) => e.value === At ? -1 : t.value === At || e.title > t.title ? 1 : -1))
            }

            function Dt(e, t) {
                let o = [...t[e].stocks];
                const r = (0, p.getUnavailableWidgetExchangesMap)()[e];
                return r && (o = o.filter((e => !r.includes(e)))), o.join(", ")
            }

            function Bt(e) {
                return (0, p.getUnavailableWidgetMarkets)().includes(e)
            }
            var $t = o(762553),
                Rt = o(439563);
            var It = o(631013),
                Ot = o(931924),
                Lt = (o(617525), o(832517), o(804840), o(950107), o(695556), o(275631), o(386727), o(713710), o(423777), o(38280), o(989767), o(506438), o(144669), o(88895), o(184121), o(481316), o(758804), o(941924), o(975351), o(93807), o(588978), o(926724), o(335048)),
                Nt = o(713438);
            var Wt, jt = o(290484),
                Vt = o(207678),
                Ut = o(740203),
                qt = o(31214),
                Ht = o(242651),
                zt = (o(236550), o(337793), o(810047), o(228931)),
                Gt = (o(670431), o(707934)),
                Xt = o(779923),
                Kt = o(406103),
                Yt = o(746849),
                Jt = o(104461);
            ! function(e) {
                e[e.None = 0] = "None", e[e.Widget = 1] = "Widget", e[e.Site = 2] = "Site"
            }(Wt || (Wt = {}));
            var Zt = o(16241),
                Qt = o(833813),
                eo = o(969680),
                to = o(518643);
            class oo {
                constructor(e) {
                    this.event = "change_timeframe", this.source = "timeframe_selector", this.location = "toolbar", this.state = "", this.value = e
                }
            }
            class ro {
                constructor(e, t) {
                    this.event = "change_columnset", this.source = "columset_selector", this.location = "toolbar", this.state = "", this.value = (0, to.getColumnSetNameForSnowPlow)(t),
                        this.source = e
                }
            }
            class io {
                constructor(e, t) {
                    this.event = "change_favorite_columnsets", this.source = "columnset_star_button", this.location = "toolbar", this.value = (0, to.getColumnSetNameForSnowPlow)(t), this.state = e
                }
            }
            class no {
                constructor() {
                    this.event = "rename_custom_columnset", this.source = "columnset_pen_button", this.location = "toolbar", this.state = "", this.value = ""
                }
            }
            class lo {
                constructor(e) {
                    this.event = "change_filterset", this.source = "filterset_selector", this.location = "toolbar", this.state = "", this.value = (0, to.getFilterSetNameForSnowPlow)(e)
                }
            }
            class so {
                constructor() {
                    this.event = "rename_custom_filterset", this.source = "filterset_pen_button", this.location = "toolbar", this.state = "", this.value = ""
                }
            }
            var ao = o(957931);
            class co {
                constructor(e, t, o) {
                    this.event = "change_columns", this.source = "column_selector", this.location = "header_fields_popup" === e ? "header" : "toolbar", this.state = t ? "added" : "removed", this.value = o
                }
            }
            class uo {
                constructor(e) {
                    this.event = "column_move", this.source = "column_header", this.location = "header", this.state = ao.UserActionState.Drag, this.value = e
                }
            }
            class ho {
                constructor() {
                    this.event = "refresh_screener_data", this.source = "refresh_button", this.location = "toolbar", this.state = "", this.value = ""
                }
            }
            class po {
                constructor(e) {
                    this.event = "change_refresh_interval", this.source = "refresh_interval_selector", this.location = "toolbar", this.state = "", this.value = (0, to.getSnowPlowRefreshInterval)(e)
                }
            }
            var go = o(779893);
            const _o = o(735566).getLogger("Screener.Popups");
            class mo {
                constructor(e, t, o) {
                    this._model = e, this._view = t, this._bridge = o, this._markets = null, this._model.fieldSetSaved.subscribe(null, (() => this._view.$fieldSetsButton.removeClass("tv-screener-toolbar__button--unsaved"))), this._model.filterSetSaved.subscribe(null, (() => this._view.$filterSetsButton.removeClass("tv-screener-toolbar__button--unsaved"))), this._fieldsPopupCache = {}
                }
                showPromptDialog(e, t) {
                    return new Promise((r => {
                        (0, Xt.showRename)({
                            title: e.title,
                            text: e.label,
                            initValue: t,
                            mainButtonText: h.t(null, void 0, o(664e3)),
                            maxLength: 128,
                            onRename: ({
                                newValue: e,
                                dialogClose: t
                            }) => {
                                r(e), t()
                            },
                            onClose: r
                        })
                    }))
                }
                showMaintenanceDialog() {
                    (0, zt.showNoticeDialog)({
                        type: "modal",
                        title: h.t(null, void 0, o(900543)),
                        content: h.t(null, void 0, o(673937))
                    })
                }
                showConfirmDialog(e) {
                    return new Promise((t => {
                        (0, Xt.showConfirm)({
                            text: e,
                            onConfirm: ({
                                dialogClose: e
                            }) => {
                                t(!0), e()
                            },
                            onClose: () => t(!1)
                        })
                    }))
                }
                showNotice(e, t) {
                    (0, zt.showNoticeDialog)({
                        content: e,
                        title: t
                    })
                }
                setFieldsPopup(e, t, r) {
                    e.addClass("tv-dropdown-behavior__button");
                    const i = go(`<div class="${t||""}">`);
                    i.insertAfter(e).append(e);
                    const n = go('<div class="tv-dropdown__body tv-dropdown__body--over-trigger tv-dropdown-behavior__body tv-screener-fields-popup i-hidden">').appendTo(i);
                    r && n.addClass(r);
                    const l = go('<div class="tv-screener-fields-popup__search-wrap">').appendTo(n),
                        s = go(`<input type="text" placeholder="${h.t(null,void 0,o(574769))}" class="tv-screener-fields-popup__search-input">`).appendTo(l),
                        a = go('<div class="tv-dropdown-behavior__scroll">').appendTo(n),
                        c = go('<div class="tv-screener-fields-popup__items-wrap tv-dropdown-behavior__inscroll">').appendTo(a);
                    "header_fields-button" === e.attr("data-name") && c.attr({
                        "data-name": "header_fields_popup"
                    });
                    const d = go('<div class="tv-screener-fields-popup__item tv-screener-fields-popup__item--no-matches js-hidden">No matches</div>').appendTo(n);
                    s.on("change input", (e => {
                        const t = s.val().trim().toLowerCase();
                        t ? c.find(".js-fields-item").each((function() {
                            const e = go(this);
                            e.toggleClass("js-hidden", !~e.text().toLowerCase().indexOf(t))
                        })) : c.find(".js-fields-item").removeClass("js-hidden"), d.toggleClass("js-hidden", !!c.find(".js-fields-item:not(.js-hidden)").size()), i.tvDropdown("updateScroll")
                    })), i.on("beforeOpenMenu", (() => {
                        s.val(""), c.find(".js-fields-item").removeClass("js-hidden"), d.addClass("js-hidden"), this.resetFieldsPopup(c), a.css("maxHeight", go(window).height() - e.offset().top + go(window).scrollTop() - e.outerHeight() - l.outerHeight() - 20)
                    })).on("afterOpenMenu", (() => {
                        s.focus()
                    })).tvDropdown({
                        scroll: !0,
                        noAnimation: !0
                    }), setTimeout((() => this.resetFieldsPopup(c)), 0)
                }
                resetFieldsPopup(e) {
                    e.empty();
                    const t = e => {
                            if (e in this._fieldsPopupCache) {
                                const t = this._fieldsPopupCache[e];
                                return t.checkbox.prop("checked", Xe[e].checked), t.item
                            }
                            const t = go('<div class="tv-dropdown-behavior__item">');
                            go(`<label data-field="${e}" class="tv-control-select__option-wrap tv-screener-fields-popup__item js-fields-item">\n\t\t\t\t<input type="checkbox" name="${e}" class="js-field-checkbox"${Xe[e].checked?" checked":""}>\n\t\t\t\t<span class="tv-control-checkbox__label">${(0,V.triesTranslateScreenerData)(Xe[e].title)}</span>\n\t\t\t</label>`).appendTo(t);
                            const o = t.find(".js-field-checkbox").tvControlCheckbox();
                            return this._fieldsPopupCache[e] = {
                                item: t,
                                checkbox: o
                            }, t
                        },
                        o = this._view.sortedFields.filter(ht).sort(((e, t) => Xe[e].title.localeCompare(Xe[t].title, void 0, {
                            ignorePunctuation: !0,
                            numeric: !0
                        }))),
                        r = o.filter((e => Xe[e].checked)),
                        i = o.filter((e => !Xe[e].checked));
                    r.concat(i).forEach((o => {
                        "is_primary" !== o && t(o).appendTo(e)
                    })), e.find(".js-field-checkbox").off("change"), e.find(".js-field-checkbox").on("change", (t => {
                        const o = go(t.currentTarget),
                            r = o.attr("name");
                        Xe[r].checked = o.prop("checked");
                        const i = e.attr("data-name"),
                            n = Xe[r].checked;
                        (0, to.sendSnowPlowData)(new co(i, n, r));
                        const l = Xe[r].checked ? this._view._table.fieldsOrder.concat(r) : this._view._table.fieldsOrder.filter((e => e !== r));
                        this._model.preventPrevScanRequest(), this._model.fieldSetChanged.fire(l.filter((e => Xe[e] && !0 !== Xe[e].disabled && !0 !== Xe[e].hiddenColumn))), this._model.update(), this._view.$fieldSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", this._model.isFieldSetChanged())
                    }))
                }
                setPopup(e, t, o) {
                    e.addClass("tv-dropdown-behavior__button");
                    const r = go(`<div class="${t||""}">`);
                    r.insertAfter(e).append(e);
                    const i = go('<div class="tv-dropdown__body tv-dropdown__body--over-trigger tv-dropdown-behavior__body tv-screener-popup i-hidden">').appendTo(r);
                    o && i.addClass(o);
                    const n = go('<div class="tv-dropdown-behavior__scroll js-container">').appendTo(i);
                    return go('<div class="tv-screener-popup__items-wrap tv-dropdown-behavior__inscroll js-content">').appendTo(n), r.on("beforeOpenMenu", (() => {
                        n.css("maxHeight", go(window).height() - e.offset().top + go(window).scrollTop() - 45)
                    })).tvDropdown({
                        scroll: !0,
                        noAnimation: !0
                    })
                }
                setFieldSetsPopup(e) {
                    const t = this.setPopup(e, "tv-screener-toolbar__button-wrap");
                    t.tvDropdown("disable");
                    const r = t.find(".js-content");
                    r.on("click", ".js-set", (e => {
                        const o = go(e.currentTarget);
                        r.find(".js-item-active").removeClass("tv-screener-popup__item--active js-item-active"), o.addClass("tv-screener-popup__item--active js-item-active");
                        const i = o.attr("data-set");
                        this._model.applyFieldSet(i), this._view.adjustToolbarWidth(), t.tvDropdown("close"), (0, to.sendSnowPlowData)(new ro("columnset_selector", i))
                    })).on("click", ".js-set-delete", (e => {
                        const r = go(e.currentTarget),
                            i = this._model.getFieldSetById(r.parent().attr("data-set")),
                            n = this._model.currentFieldSetId() === i.id;
                        this.showConfirmDialog(h.t(null, void 0, o(838537)).format({
                            name: i.title
                        })).then((e => {
                            e && this._model.saveFieldSet({
                                id: i.id,
                                delete: 1
                            }, "Delete field set").then((() => {
                                this._model.removeFavoriteFieldSet(i.id), n && this._model.applyFieldSet(this._model.defaultFieldSets[0].id, null, !0), this._view.adjustToolbarWidth()
                            }))
                        })), t.tvDropdown("close"), e.stopPropagation()
                    })).on("click", ".js-set-star", (e => {
                        const t = go(e.currentTarget),
                            o = t.parent().attr("data-set");
                        t.parent().toggleClass("tv-screener-popup__item--favorite"), this._model.addFavoriteFieldSet(o), e.stopPropagation(), (0, to.sendSnowPlowData)(new io("added", o))
                    })).on("click", ".js-set-star-active", (e => {
                        const t = go(e.currentTarget),
                            o = t.parent().attr("data-set");
                        t.parent().toggleClass("tv-screener-popup__item--favorite"), this._model.removeFavoriteFieldSet(o), e.stopPropagation(), (0, to.sendSnowPlowData)(new io("removed", o))
                    })).on("click", ".js-set-rename", (e => {
                        const r = go(e.currentTarget).parent().attr("data-set"),
                            i = this._model.getFieldSetById(r);
                        this.showPromptDialog({
                            title: h.t(null, void 0, o(312286)),
                            label: h.t(null, void 0, o(576904))
                        }, i.title).then((e => {
                            e && e !== i.title && (this._model.saveFieldSet({
                                id: i.id,
                                title: e
                            }, "Rename field set"), this._view.$fieldSetsButton.removeClass("tv-screener-toolbar__button--active js-no-pointer-events"), this._model.currentFieldSetId() == i.id && this._view.$fieldSetsButton.text(e), (0, to.sendSnowPlowData)(new no))
                        })), t.tvDropdown("close"), e.stopPropagation()
                    })).on("click", ".js-save", (e => {
                        this.confirmAndSaveCurrentFieldSet().then((e => {
                            const t = this._model.getFieldSetById(e.id);
                            this._model.settingsSaver.setValue(this._model.settingKey + ".fieldSetId", e.id, {
                                forceFlush: !0
                            }), this._view.$fieldSetsButton.text(t.title);
                            const o = this.$favoritesBar && this.$favoritesBar.find(`.js-favorite-item[data-set=${e.id}]`) || go();
                            o.size() && o.removeClass("tv-screener-toolbar__favorites-item--active")
                        })).catch((e => {
                            e && _o.logError(e)
                        })), t.tvDropdown("close")
                    })), this._model.loadingComplete.subscribe(null, (() => {
                        t.tvDropdown("enable")
                    }), !0), t.on("beforeOpenMenu", (() => this.setFieldSetsPopupContent(r)))
                }
                setFieldSetsPopupContent(e) {
                    e.empty(), this._bridge.onWidget || go(`<div class="tv-control-select__option-wrap tv-screener-popup__item tv-screener-popup__item--save js-save">${(0,
Zt.appendEllipsis)(h.t(null,void 0,o(819213)))}</div>`).prepend(go(o(470088)).attr({
                        class: "tv-screener-toolbar__button-icon",
                        width: "20",
                        height: "14",
                        style: "top: -2px; margin-right: 10px;"
                    })).appendTo(e);
                    const t = go('<div class="tv-screener-popup__item--presets"></div>').appendTo(e);
                    this._model.settings.fieldSets.forEach((e => {
                        const r = go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div data-set="${e.id}"  class="tv-control-select__option-wrap tv-screener-popup__item tv-screener-popup__item--preset js-set" title="${(0,Ht.clean)(e.title)}">\n\t\t\t\t\t<span class="js-field-set-name"></span>\n\t\t\t\t\t<span class="tv-screener-popup__item-delete js-set-delete" title="${h.t(null,void 0,o(14180))}">\n\t\t\t\t\t\t${o(711732)}\n\t\t\t\t\t</span>\n\t\t\t\t\t<span class="tv-screener-popup__item-rename js-set-rename" title="${h.t(null,void 0,o(606321))}">\n\t\t\t\t\t\t${o(663719)}\n\t\t\t\t\t</span>\n\t\t\t\t\t<span class="tv-screener-popup__item-star-active js-set-star-active" title="${h.t(null,void 0,o(685106))}">\n\t\t\t\t\t\t${o(372665)}\n\t\t\t\t\t</span>\n\t\t\t\t\t<span class="tv-screener-popup__item-star js-set-star" title="${h.t(null,void 0,o(869207))}">\n\t\t\t\t\t\t${o(959597)}\n\t\t\t\t\t</span>\n\t\t\t\t</div>\n\t\t\t</div>`).appendTo(t);
                        r.find(".js-field-set-name").text(vo(e.title)), r.find(".js-set").toggleClass("tv-screener-popup__item--favorite", -1 !== this._model.favoriteFieldSets.indexOf(e.id))
                    })), this._model.defaultFieldSets.forEach((t => {
                        go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div data-set="${t.id}" class="tv-control-select__option-wrap tv-screener-popup__item js-set">\n\t\t\t\t\t${t.title}\n\t\t\t\t\t${this._bridge.onWidget?"":`<span class="tv-screener-popup__item-star-active js-set-star-active" title="${h.t(null,void 0,o(685106))}">\n\t\t\t\t\t\t\t${o(372665)}\n\t\t\t\t\t\t</span>\n\t\t\t\t\t\t<span class="tv-screener-popup__item-star js-set-star" title="${h.t(null,void 0,o(869207))}">\n\t\t\t\t\t\t\t${o(959597)}\n\t\t\t\t\t\t</span>`}\n\t\t\t\t</div>\n\t\t\t</div>`).appendTo(e).find(".js-set").toggleClass("tv-screener-popup__item--favorite", -1 !== this._model.favoriteFieldSets.indexOf(t.id))
                    })), e.find(`[data-set="${this._model.currentFieldSetId()}"]`).addClass("tv-screener-popup__item--active js-item-active")
                }
                confirmAndSaveCurrentFieldSet() {
                    const e = this._model.getFieldSetById(this._model.currentFieldSetId()),
                        t = this._view._table.fieldsOrder.slice(0);
                    if (!Xe.type.disabled && Xe.type.checked) {
                        const e = t.indexOf("name"); - 1 !== e && t.splice(e + 1, 0, "type")
                    }
                    if (!Xe.description.disabled && Xe.description.checked) {
                        const e = t.indexOf("name"); - 1 !== e && t.splice(e + 1, 0, "description")
                    }
                    const r = JSON.stringify(t),
                        i = e && !this._model.defaultFieldSets.find((t => t.id === e.id));
                    return new Promise(((t, n) => runOrSignIn((() => this.showPromptDialog({
                        title: h.t(null, void 0, o(819213)),
                        label: h.t(null, void 0, o(576904))
                    }, e && e.title || "").then((o => {
                        if (void 0 === o) return void n();
                        const l = {
                            title: (0, Ht.clean)(o),
                            content: r
                        };
                        let s = "Create field set";
                        i && e.title === o && (l.id = e.id, s = "Update field set"), this._model.saveFieldSet(l, s).then(t, n)
                    }))), {
                        source: "save columnset"
                    })))
                }
                setFilterSetsPopup(e) {
                    const t = this.setPopup(e, "tv-screener-toolbar__button-wrap", "tv-dropdown__body--position_right");
                    t.tvDropdown("disable");
                    const r = t.find(".js-content"),
                        i = this._bridge.$body;

                    function n(e) {
                        if ((0, eo.isRtl)()) e.toggleClass("tv-dropdown__body--position_right", !0);
                        else {
                            const o = t.width(),
                                r = i.find(".tv-screener-toolbar").width(),
                                n = t.position().left,
                                l = r - (o + n);
                            e.toggleClass("tv-dropdown__body--position_right", n > l)
                        }
                    }
                    r.on("click", ".js-set", (e => {
                        const i = go(e.currentTarget);
                        r.find(".js-item-active").removeClass("tv-screener-popup__item--active js-item-active"), i.addClass("tv-screener-popup__item--active js-item-active"), this._view.$filterSetsButton.toggleClass("i-disabled", !0), new Promise((e => {
                            this._bridge.onWidget ? e() : this._model.isFilterSetChanged() ? this.showConfirmDialog(h.t(null, void 0, o(484124))).then((t => {
                                t ? this.confirmAndSaveCurrentFilterSet().then(e, (t => {
                                    t && _o.logError(t), e()
                                })) : e()
                            })) : e()
                        })).then((() => {
                            const e = vo(i.attr("data-set"));
                            this._model.applyFilterSet(e), this._model.trackEvent("Apply filter set " + e), this._view.$filterSetsButton.toggleClass("i-disabled", !1), (0, to.sendSnowPlowData)(new lo(e))
                        })), setTimeout((() => t.tvDropdown("close")), 200)
                    })).on("click", ".js-set-delete", (e => {
                        const r = go(e.currentTarget),
                            i = this._model.getFilterSetById(r.parent().attr("data-set")),
                            n = this._model.currentFilterSetId() === i.id;
                        this.showConfirmDialog(h.t(null, void 0, o(810292)).format({
                            name: i.title
                        })).then((e => {
                            e && this._model.saveFilterSet({
                                id: i.id,
                                delete: 1
                            }, "Delete filter set").then((() => {
                                if (n) {
                                    const e = this._model.defaultFilterSets.find((e => !0 !== e.disabled)) || this._model.defaultFilterSets[0];
                                    this._model.applyFilterSet(e.id)
                                }
                            }))
                        })), t.tvDropdown("close"), e.stopPropagation()
                    })).on("click", ".js-set-rename", (e => {
                        const r = go(e.currentTarget).parent().attr("data-set"),
                            i = this._model.getFilterSetById(r);
                        this.showPromptDialog({
                            title: h.t(null, void 0, o(709186)),
                            label: h.t(null, void 0, o(723299))
                        }, i.title).then((e => {
                            e && e !== i.title && (this._model.saveFilterSet({
                                id: i.id,
                                title: e
                            }, "Rename filter set"), this._view.$filterSetsButton.removeClass("tv-screener-toolbar__button--active js-no-pointer-events"), this._model.currentFilterSetId() == i.id && this._view.$filterSetsButtonTitle.text(e), (0, to.sendSnowPlowData)(new so))
                        })), t.tvDropdown("close"), e.stopPropagation()
                    })).on("click", ".js-save", (e => {
                        this.confirmAndSaveCurrentFilterSet().then((e => {
                            void 0 !== e.id ? (this._model.settingsSaver.setValue(this._model.settingKey + ".filterSetId", e.id, {
                                forceFlush: !0
                            }), this._view.$filterSetsButtonTitle.text(this._model.getFilterSetById(e.id).title)) : _o.logError("Unable to get id of created set")
                        })).catch((e => {
                            e && _o.logError(e)
                        })), t.tvDropdown("close")
                    })), this.$filterSetsPopupContent = r, this._bridge.width ? (n(r.parent().parent()), this._bridge.width.subscribe((() => {
                        n(r.parent().parent())
                    }))) : go(window).on("resize", (() => {
                        n(r.parent().parent())
                    })), this._model.loadingComplete.subscribe(null, (() => {
                        t.tvDropdown("enable")
                    }), !0), t.on("beforeOpenMenu", (() => {
                        this.setFilterSetsPopupContent()
                    }))
                }
                setFilterSetsPopupContent() {
                    const e = this.$filterSetsPopupContent;
                    e.empty(), this._bridge.onWidget || go(`<div class="tv-control-select__option-wrap tv-screener-popup__item tv-screener-popup__item--save tv-screener-popup__item--space-left js-save">${(0,Zt.appendEllipsis)(h.t(null,void 0,o(432248)))}</div>`).prepend(go(o(470088)).attr({
                        class: "tv-screener-toolbar__button-icon",
                        width: "20",
                        height: "14",
                        style: "top: -2px; margin-right: 10px;"
                    })).appendTo(e);
                    const t = go('<div class="tv-screener-popup__item--presets"></div>').appendTo(e);
                    this._model.settings.filterSets.forEach((e => {
                        const r = go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div data-set="${e.id}" class="tv-control-select__option-wrap tv-screener-popup__item tv-screener-popup__item--preset tv-screener-popup__item--space-left js-set">\n\t\t\t\t\t<span class="js-filter-set-name"></span>\n\t\t\t\t\t<span class="tv-screener-popup__item-rename js-set-rename" title="${h.t(null,void 0,o(606321))}">\n\t\t\t\t\t\t${o(663719)}\n\t\t\t\t\t</span>\n\t\t\t\t\t<span class="tv-screener-popup__item-delete tv-screener-popup__item-delete--right js-set-delete" title="${h.t(null,void 0,o(14180))}">\n\t\t\t\t\t\t${o(711732)}\n\t\t\t\t\t</span>\n\t\t\t\t</div>\n\t\t\t</div>`);
                        r.find(".js-filter-set-name").text(vo(e.title)), r.appendTo(t)
                    })), this._model.defaultFilterSets.forEach((t => {
                        t.disabled || go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div data-set="${t.id}" class="tv-control-select__option-wrap tv-screener-popup__item tv-screener-popup__item--space-left js-set">\n\t\t\t\t\t${t.title}\n\t\t\t\t</div>\n\t\t\t</div>`).appendTo(e)
                    })), e.find(`[data-set="${this._model.currentFilterSetId()}"]`).addClass("tv-screener-popup__item--active js-item-active")
                }
                confirmAndSaveCurrentFilterSet() {
                    const e = this._model.getFilterSetById(this._model.currentFilterSetId()),
                        t = JSON.stringify(this._model.currentFilterState()),
                        r = e && !this._model.defaultFilterSets.find((t => t.id === e.id));
                    return new Promise(((i, n) => runOrSignIn((() => this.showPromptDialog({
                        title: h.t(null, void 0, o(432248)),
                        label: h.t(null, void 0, o(723299))
                    }, e.title).then((o => {
                        if (void 0 === o) return void n();
                        const l = {
                            title: (0, Ht.clean)(o),
                            content: t
                        };
                        let s = "Create filter set";
                        r && e.title === o && (l.id = e.id, s = "Update filter set"), this._model.saveFilterSet(l, s).then(i, n)
                    }))), {
                        source: "save screen"
                    })))
                }
                setHiddenFavoritesPopup(e, t, o, r) {
                    e.addClass("tv-dropdown-behavior__button");
                    const i = go('<div class="tv-screener-toolbar__favorites-more-wrap">');
                    i.insertAfter(e).append(e);
                    const n = go('<div class="tv-dropdown__body tv-dropdown__body--over-trigger tv-dropdown-behavior__body tv-dropdown__body--position_right i-hidden">').appendTo(i),
                        l = go('<div class="tv-dropdown-behavior__scroll js-container">').appendTo(n),
                        s = go('<div class="tv-screener-popup__items-wrap tv-dropdown-behavior__inscroll js-content">').appendTo(l);
                    s.on("click", ".js-set", (e => {
                        const t = go(e.currentTarget).attr("data-set");
                        r(t), (0, to.sendSnowPlowData)(new ro("columnset_favorites_picker", t)), i.tvDropdown("close")
                    }));
                    const a = () => {
                        s.empty(), t().forEach((e => {
                            go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t\t<div data-set="${e.id}" class="tv-control-select__option-wrap tv-screener-popup__item js-set">\n\t\t\t\t\t\t${(0,Ht.clean)(e.title)}\n\t\t\t\t\t</div>\n\t\t\t\t</div>`).toggleClass("tv-screener-popup__item--active", o(e.id)).appendTo(s)
                        })), i.tvDropdown("updateScroll")
                    };
                    return i.on("beforeOpenMenu", (() => {
                        a(), l.css("maxHeight", go(window).height() - e.offset().top + go(window).scrollTop() - 45)
                    })).on("resetContent", (() => a())).on("forceClose", (() => i.tvDropdown("close"))).tvDropdown({
                        scroll: !0,
                        noAnimation: !0
                    })
                }
                setSelectPopup(e, t) {
                    const {
                        wrapClass: o,
                        buttonClass: r,
                        dropdownClass: i
                    } = e, {
                        buttonTitle: n
                    } = t, l = go(`<div class="${o} tv-dropdown tv-dropdown--inline tv-dropdown-behavior">`), s = go(`<div class="tv-dropdown__button tv-dropdown-behavior__button ${r}" title="${n}">`).appendTo(l), a = go(`<div class="tv-dropdown__body tv-dropdown-behavior__body tv-dropdown__body--over-trigger tv-dropdown__body--position_right i-hidden ${i}">`).appendTo(l), c = go('<div class="tv-dropdown-behavior__scroll js-container">').appendTo(a), d = go('<div class="tv-dropdown-behavior__inscroll js-content">').appendTo(c);
                    return l.on("beforeOpenMenu", (() => {
                        c.css("maxHeight", go(window).height() - s.offset().top + go(window).scrollTop() - 45)
                    })).on("forceClose", (() => l.tvDropdown("close"))).tvDropdown({
                        scroll: !0,
                        $wrap: s,
                        $body: a,
                        noAnimation: !0
                    }), {
                        $wrap: l,
                        $button: s,
                        $dropdownBody: a,
                        $dropdownContent: d
                    }
                }
                setMarketsList(e) {
                    this._markets = e
                }
                updateRefreshIntervalsPopupContent() {
                    if (!this.$filterRefreshIntervalsPopup || !this.$filterRefreshIntervalsPopup.length) return;
                    this.$filterRefreshIntervalsPopup.empty();
                    const e = this._view.refreshIntervals;
                    for (let t = 0; t < e.length; ++t) {
                        const r = e[t];
                        let i = null;
                        if (-1 === r) i = h.t(null, void 0, o(642668));
                        else {
                            const e = r / 60 | 0;
                            i = 1 === e ? h.t(null, void 0, o(857257)) : e < 1 ? this._model.isFastRefresh ? h.t(null, void 0, o(892276)) : h.t(null, {
                                plural: "Refresh every {0} seconds",
                                count: r
                            }, o(881467)).format(r) : h.t(null, {
                                plural: "Refresh every {0} minutes",
                                count: e
                            }, o(386883)).format(e)
                        }
                        go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<label class="tv-control-select__option-wrap tv-screener-popup__item js-interval">\n\t\t\t\t\t<span class="tv-control-radio">\n\t\t\t\t\t\t<input type="radio" name="interval" value="${r}" class="tv-control-radio__input">\n\t\t\t\t\t\t<span class="tv-control-radio__box"></span>\n\t\t\t\t\t</span>\n\t\t\t\t\t<span class="tv-control-radio__label tv-screener-popup__refresh-interval-label">${i}</span>\n\t\t\t\t</label>\n\t\t\t</div>`).appendTo(this.$filterRefreshIntervalsPopup)
                    }
                }
                setRefreshIntervalsPopup(e) {
                    const t = this.setPopup(e, "tv-screener-toolbar__button-wrap", "tv-screener-popup__refresh-intervals");
                    e.toggleClass("js-prevent-dropdown", !window.is_authenticated), e.on("click", (() => runOrSignIn((() => {}), {
                        source: "Screener refresh mode button"
                    }))), window.loginStateChange.subscribe(null, (() => {
                        e.toggleClass("js-prevent-dropdown", !window.is_authenticated)
                    }));
                    const o = t.find(".js-content");
                    this.$filterRefreshIntervalsPopup = o, this.updateRefreshIntervalsPopupContent(), t.on("beforeOpenMenu", (() => {
                        o.find(`input[value=${this._model.refreshInterval}]`).prop("checked", !0)
                    })), o.on("click", ".js-interval", (e => {
                        e.preventDefault();
                        const r = +go(e.currentTarget).find("input").val();
                        setTimeout((() => t.tvDropdown("close")), Lt.dur / 2), r !== this._model.refreshInterval && (this._model.isFastRefresh ? (o.find(`input[value=${r}]`).prop("checked", !0), this._model.refreshInterval = r) : (0, qt.runOrGoPro)((() => {
                            o.find(`input[value=${r}]`).prop("checked", !0), this._model.refreshInterval = r
                        }), Qt.ProductFeaturesEnum.SCREENER_AUTO_REFRESH, {
                            feature: "screenerAutoRefresh"
                        }, {
                            value: -1 === r
                        }), (0, to.sendSnowPlowData)(new po(r)))
                    }))
                }
                setSelectIntervalContent(e, t, o = () => {}) {
                    t.empty();
                    const r = this._model.selectedIntervalId;
                    for (const e of F) go(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div data-interval="${e.id}" title="${e.title}" class="tv-control-select__option-wrap tv-screener-popup__item js-select-interval ${e.id===r?"tv-screener-popup__select-interval-active":""}">\n\t\t\t\t\t${e.shortTitle}\n\t\t\t\t</div>\n\t\t\t</div>`).appendTo(t);
                    e.on("afterOpenMenu", (() => {
                        t.on("click", ".js-select-interval", (r => {
                            r.preventDefault();
                            const i = this._model.selectedIntervalId;
                            let n = A(go(r.currentTarget).data("interval"));
                            if (!n || i === n.id) return;
                            const l = this._model.eodRestriction.value();
                            (0, qt.runOrGoPro)((() => {
                                l !== Wt.None && "1d" !== n.id ? ((0, Gt.createGoProDialog)({
                                    feature: "screenerIntervalsEod"
                                }), n = A("1d")) : (t.find(".tv-screener-popup__select-interval-active").removeClass("tv-screener-popup__select-interval-active"), t.find(`[data-interval='${n.id}']`).addClass("tv-screener-popup__select-interval-active"), o(n))
                            }), Qt.ProductFeaturesEnum.SCREENER_INTERVALS, {
                                feature: "screenerIntervals"
                            }, {
                                interval: n.id
                            }), setTimeout((() => {
                                e.tvDropdown("close"), t.off("click")
                            }), Lt.dur / 2), (0, to.sendSnowPlowData)(new oo(n.id))
                        }))
                    }))
                }
            }

            function vo(e) {
                return (0, Ht.clean)(e, !0)
            }
            var fo = o(920057),
                yo = o(650279);
            o(533659), o(703002);
            class bo {
                constructor(e, t) {
                    this.event = "open_filters_dialog", this.location = "toolbar", this.value = "", this.source = e, this.state = t > 0 ? "with_counter" : "without_counter"
                }
            }
            class So {
                constructor(e) {
                    this.event = "change_filter_dialog_tab", this.source = "filter_dialog_tab_button", this.location = "filter_dialog", this.value = "", this.state = e
                }
            }
            class wo {
                constructor() {
                    this.event = "filter_dialog_search_input_click", this.source = "filter_dialog_search_input", this.location = "filter_dialog", this.state = "user_clicked", this.value = ""
                }
            }
            class Co {
                constructor(e) {
                    this.event = "filter_dialog_search_no_terms_found", this.source = "filter_dialog_search_input", this.location = "filter_dialog", this.state = "empty_search_result", this.value = "", this.value = e
                }
            }
            class ko {
                constructor(e) {
                    this.event = "filter_dialog_applied_filters", this.source = "unknown", this.location = "filter_dialog", this.state = ao.UserActionState.ApplyFilters, this.value = e
                }
            }
            class xo {
                constructor(e, t, o, r) {
                    this.event = "filter_use", this.value = e, this.state = t, this.source = o, this.location = r
                }
            }
            class To {
                constructor(e) {
                    this.event = "apply_flagged_filter", this.source = "flagged_marker", this.location = "header", this.state = "enabled", this.value = e
                }
            }
            var Fo = o(779893);
            const Mo = {
                filtersSearch: `<div class="tv-screener-search js-screener-search">\n\t\t<input type="text" class="tv-screener-search__input js-search-input" placeholder="${h.t(null,void 0,o(735232))}">\n\t\t${o(326529)}\n\t\t<div class="tv-screener-search__reset js-search-reset">\n\t\t\t<span class="tv-screener-search__reset-icon">${o(966631)}</span>\n\t\t\t${h.t(null,void 0,o(591140))}\n\t\t</div>\n\t</div>`,
                filtersBody: '<div class="tv-screener-dialog js-screener-dialog">\n\t\t<div class="tv-screener-dialog__wrap js-filters-wrap"></div>\n\t</div>'
            };
            var Ao = [h.t(null, void 0, o(580066)), h.t(null, void 0, o(279304)), h.t(null, void 0, o(856135)), h.t(null, {
                context: "study"
            }, o(786575))];
            class Eo {
                constructor(e, t, o) {
                    this._model = e, this._view = t, this._bridge = o, this._dialogTitle = "screener_filters", this._categories = null
                }
                showFiltersDialog(e) {
                    return Promise.all([o.e(57335), o.e(41392), o.e(71761), o.e(64935), o.e(71353), o.e(30938), o.e(37384)]).then(o.bind(o, 858510)).then((({
                        createTabbedDialog: t
                    }) => {
                        this._categories = this._getCategories();
                        const o = this._categories.map((e => ({
                                name: Ao[e]
                            }))),
                            {
                                dialog: r,
                                tabs: i
                            } = t({
                                tabs: o,
                                additionalHeaderContent: Mo.filtersSearch,
                                width: Math.min(1400, Math.max(646, Fo(window).width() - 200)),
                                height: Math.max(450, Fo(window).height() - 200),
                                contentAddClass: "js-dialog-content",
                                doNotCreatePages: !0,
                                destroyOnClose: !0
                            }),
                            n = r.$content.find(".js-dialog-content"),
                            l = r.$content.find(".js-screener-search");
                        this.$fieldSearchInput = l.find(".js-search-input"), this.$fieldSearchInput.on("input", (0, fo.default)((e => {
                            this._view.updateFilterSearch(), r.updateScroll()
                        }), 100, {
                            leading: !1,
                            trailing: !0
                        })), this.$fieldSearchInput.on("click", (() => {
                            (0, to.sendSnowPlowData)(new wo)
                        }));
                        l.find(".js-search-reset").on("click", (e => this._view.resetAllFilters()));
                        const s = () => {
                            const e = this.$filtersPopup.get(0).clientWidth >= 1292;
                            e && !this._$filtersWrap.is(".js-2col") ? this._$filtersWrap.addClass("js-2col tv-screener-dialog__wrap--2col") : !e && this._$filtersWrap.is(".js-2col") && this._$filtersWrap.removeClass("js-2col tv-screener-dialog__wrap--2col")
                        };
                        this.$filtersPopup = Fo(Mo.filtersBody), this._$filtersWrap = this.$filtersPopup.find(".js-filters-wrap");
                        const a = [];
                        this._view.sortedFields.forEach((e => {
                            Xe[e] && !Xe[e].disabled && Xe[e].control && a.push(this._view.addFieldFilter(e, this._$filtersWrap))
                        })), Promise.all(a).then((() => this._$filtersWrap.find(".js-wrap").each(((e, t) => {
                            this._view.initFilterHandlers(Fo(t))
                        })))), this.$filtersPopup.appendTo(n), e && this._model.settingsSaver.setValue(this._model.settingKey + ".filters.tab", 0), i.tabChanged.subscribe(null, (e => {
                            this.filtersDialogTabChanged(e), r.scrollToStart(), 0 !== e && (0, to.sendSnowPlowData)(new So(e))
                        })), this._view.$filtersButton.addClass("js-no-pointer-events"), r.on("scroll", (() => {
                            r.$content.find(".js-dropdown-toggle.i-opened").trigger("resetPosition", null, n.parent())
                        }));
                        const c = this._getActiveFilters(!1).sort();
                        r.on("destroy", (e => {
                            const t = this._getActiveFilters(!1).sort();
                            for (const e in Xe) "condition" === Xe[e].control && Xe[e].value && (Be(Xe[e].value.value) || Be(Xe[e].value.operator)) && (Xe[e].value = null);
                            Fo(".tv-screener-dialog__filter-field").removeClass("js-hidden"), this.$fieldSearchInput.val(""), this.$filtersPopup.remove(), delete this.$filtersPopup, this._view.$filtersButton.removeClass("js-no-pointer-events"), delete this._dialog, Fo(window).off("resize", s), (0, yo.default)(c, t) || (0, to.sendSnowPlowData)(new ko(t.join(", ")))
                        })), this._model.trackEvent("Open filters dialog"), r.open(), Fo(window).on("resize", s), s(), this.$dialogContainer = r.$content, this._dialog = r
                    }))
                }
                filtersDialogTabChanged(e) {
                    const t = this._categories.map((e => "tv-screener-dialog--cat" + e)).join(" ");
                    this.$filtersPopup.removeClass(t).addClass("tv-screener-dialog--cat" + this._categories[e]).scrollTop(0)
                }
                destroy() {
                    this._dialog && (this._dialog.close(), delete this._dialog)
                }
                _getCategories() {
                    const e = [0];
                    return this._view.sortedFields.forEach((t => {
                        Xe[t] && !Xe[t].disabled && Xe[t].control && (e.includes(Xe[t].category) || e.push(Xe[t].category))
                    })), e.sort()
                }
                _getDefaultFiltersForCurrentFilterSet() {
                    const {
                        defaultFilterSets: e
                    } = this._model, t = this._model.currentFilterSetId();
                    return Object.values(e).filter((e => e.id === t))[0].content.filters
                }
                _fieldValueIsEqualToDefaultFilter(e) {
                    const t = this._getDefaultFiltersForCurrentFilterSet()[e],
                        o = Xe[e].value;
                    switch (Xe[e].control) {
                        case "condition":
                            return o.operator === t.operator && o.value.toString() === t.value.toString();
                        case "range":
                        case "select":
                            return o.sort().toString() === t.sort().toString();
                        default:
                            return Xe[e].value === o
                    }
                }
                _getActiveFilters(e = !0) {
                    const t = [];
                    for (const o in Xe)
                        if (Xe[o].value) {
                            if ("condition" === Xe[o].control && (Be(Xe[o].value.operator) || Be(Xe[o].value.value))) continue;
                            e ? t.push(pt(Xe[o])) : t.push(o)
                        }
                    return t
                }
            }
            var Po = o(941285),
                Do = o(927301),
                Bo = o(763532);
            class $o {
                constructor() {
                    this._handlers = []
                }
                registerHandlers(e) {
                    this._handlers.push(e)
                }
                beforeAppendSymbol(e, t) {
                    this._handlers.forEach((o => {
                        o.beforeAppendSymbol && o.beforeAppendSymbol(e, t)
                    }))
                }
                beforeAppendContextMenuItems(e) {
                    return this._handlers.reduce(((t, o) => o.beforeAppendContextMenuItems ? t.concat(o.beforeAppendContextMenuItems(e)) : t), [])
                }
                afterSymbolConfirm(e, t) {
                    this._handlers.forEach((o => {
                        o.afterSymbolConfirm && o.afterSymbolConfirm(e, t)
                    }))
                }
                beforeAppendSymbolsHeader(e) {
                    this._handlers.forEach((t => {
                        t.beforeAppendSymbolsHeader && t.beforeAppendSymbolsHeader(e)
                    }))
                }
            }
            var Ro = o(857769),
                Io = o(251954),
                Oo = o(904653);
            class Lo {
                constructor() {
                    this._retries = 5, this._cache = null, this._tryLoad = (e, t) => {
                        this._retries = this._retries - 1;
                        this._startLoading(e).then(t, 0 !== this._retries ? o => {
                            (0, Oo.isAbortError)(o) || setTimeout((() => this._tryLoad(e, t)), 3e3)
                        } : void 0)
                    }
                }
                load(e) {
                    return this._cache || (this._cache = new Promise(this._tryLoad.bind(this, e ? ? null))), this._cache
                }
            }
            class No extends Lo {
                _startLoading() {
                    return Promise.all([o.e(11553), o.e(42377)]).then(o.bind(o, 825806)).then((e => e.HammerJS))
                }
            }
            var Wo = o(50959),
                jo = o(632227),
                Vo = o(497754),
                Uo = o.n(Vo),
                qo = o(169986),
                Ho = o(45554),
                zo = o(650133);

            function Go(e) {
                const t = Object.keys(e.modes),
                    o = Object.values(e.modes),
                    [r, i] = Wo.useState(t[0]);
                return Wo.createElement(qo.CustomBehaviourContext.Provider, {
                    value: window.TradingView.onChartPage ? qo.presetPlatform : qo.presetDefault
                }, Wo.createElement(Xo, {
                    isActive: r === t[0],
                    title: o[0]
                }), Wo.createElement("span", {
                    className: zo.switcherContainer
                }, Wo.createElement(Ho.Switch, {
                    onChange: function(o) {
                        const r = o.currentTarget.checked ? t[1] : t[0];
                        i(r), e.onChange(r)
                    },
                    checked: r === t[1]
                })), Wo.createElement(Xo, {
                    isActive: r === t[1],
                    title: o[1]
                }))
            }

            function Xo(e) {
                return Wo.createElement("span", {
                    className: Uo()(zo.modeTitle, e.isActive && zo.modeTitleActive)
                }, e.title)
            }
            var Ko = o(118821),
                Yo = o(43681),
                Jo = o(389401),
                Zo = o(400236),
                Qo = o(79205),
                er = o(58407),
                tr = o(444530);

            function or(e) {
                const {
                    children: t,
                    className: o,
                    onResize: r,
                    onClick: i
                } = e, n = (0, tr.useResizeObserver)((([e]) => {
                    r(e.target.getBoundingClientRect())
                }));
                return Wo.createElement("div", {
                    ref: n,
                    className: o,
                    onClick: i
                }, t)
            }
            var rr = o(690863);
            class ir extends Wo.PureComponent {
                constructor(e) {
                    super(e), this._getDropdownHeight = () => {
                        if (!this._dropdownParent) return;
                        const e = window.innerHeight - this._dropdownParent.getBoundingClientRect().bottom - 20;
                        return e && e < 50 ? void 0 : e
                    }, this._getFirstHiddenItemIndex = () => {
                        let e;
                        if (this.state.availableWidth && !this._itemSizes.includes(null)) {
                            let t = 0;
                            for (e = 0; e < this.props.items.length; e++) {
                                const o = t + (this._itemSizes[e] || 0);
                                if (!((e === this.props.items.length - 1 ? o : o + 41) < this.state.availableWidth)) break;
                                t = o
                            }
                        } else e = this.state.availableWidth ? this.props.items.length : 0;
                        return e
                    }, this._onElementResize = ([e]) => {
                        this.setState({
                            availableWidth: e.contentRect.width,
                            isOpened: !1
                        })
                    }, this._onSelect = e => {
                        this.props.onSelect && this.props.onSelect(e), this.setState({
                            activeItem: e,
                            isOpened: !1
                        })
                    }, this._onDropdownSelect = (e, t) => {
                        this.props.onSelect && this.props.onSelect(t.actualIndex), this.setState({
                            activeItem: t.actualIndex,
                            isOpened: !1
                        })
                    }, this._onOutsideClick = e => {
                        this.state.isOpened && (this.state.isOpened && (e.preventDefault(), e.stopPropagation()), this.setState({
                            isOpened: !1
                        }))
                    }, this._onDropdownItemClick = () => {
                        this.setState({
                            isOpened: !this.state.isOpened
                        })
                    }, this._onItemResize = (e, t) => {
                        this._itemSizes[e] = t.width, this._itemSizes.includes(null) || this.forceUpdate()
                    }, this._itemSizes = this.props.items.map((e => null)), this.state = {
                        availableWidth: 0,
                        activeItem: this.props.activeItem || 0,
                        isOpened: !1
                    }
                }
                render() {
                    const e = this._getFirstHiddenItemIndex(),
                        t = this.props.items.slice(0, e),
                        o = this.props.items.slice(e),
                        r = t.map(((e, t) => {
                            const o = this.state.activeItem === t,
                                r = Vo(Ko.itemContent, {
                                    [Ko.active]: o
                                });
                            return Wo.createElement(or, {
                                key: e.title,
                                className: Vo(Ko.item, {
                                    [Ko.active]: o
                                }),
                                onClick: this._onSelect.bind(this, t),
                                onResize: this._onItemResize.bind(this, t)
                            }, Wo.createElement("div", {
                                className: r
                            }, e.title))
                        })),
                        i = o.map(((e, o) => ({
                            elem: e.title,
                            actualIndex: o + t.length
                        }))),
                        n = this.state.activeItem - e,
                        l = n >= 0,
                        s = Wo.createElement(er.OutsideEvent, {
                            handler: this._onOutsideClick,
                            click: !0
                        }, (e => Wo.createElement("div", {
                            ref: e => e && (this._dropdownParent = jo.findDOMNode(e))
                        }, Wo.createElement("div", {
                            className: Vo(Ko.item, {
                                [Ko.active]: l
                            }),
                            ref: e,
                            onClick: this._onDropdownItemClick
                        }, Wo.createElement("div", {
                            className: Vo(Ko.itemContent, Ko.dropdownItem, {
                                [Ko.active]: l
                            })
                        }, Wo.createElement(Qo.Icon, {
                            className: Vo(Ko.dropdownIcon, {
                                [Ko.active]: this.state.isOpened
                            }),
                            icon: rr
                        }), Wo.createElement(Zo.DropdownList, {
                            isOpened: this.state.isOpened,
                            items: i,
                            selected: l ? n : void 0,
                            onSelect: this._onDropdownSelect,
                            top: 27,
                            right: 0,
                            itemsClassName: Vo(Yo.bluishItem, Ko.dropdownListItem),
                            selectedClassName: this.props.selectedItemClassName,
                            maxHeight: this._getDropdownHeight()
                        }))))));
                    return Wo.createElement(Jo.Measure, {
                        onResize: this._onElementResize
                    }, (e => Wo.createElement("div", {
                        className: Vo(Ko.elementWrap, this.props.className),
                        ref: e
                    }, Wo.createElement("div", {
                        className: Ko.itemsWrap
                    }, r, o.length ? s : void 0))))
                }
            }

            function nr(e, t) {
                jo.render(Wo.createElement(ir, { ...t
                }), e)
            }
            const lr = ["country", "sector", "industry", "description"],
                sr = ["close", "bid", "ask", "candlestick"],
                ar = ["Recommend.All", "Recommend.MA", "Recommend.Other"];

            function cr(e, t) {
                return e.indexOf(t)
            }

            function dr(e) {
                return e.map((e => (0, Bo.escapeCSVValue)(e))).join(",")
            }

            function ur(e) {
                return e.map(((e, t) => Boolean(e) ? t : void 0)).filter(Boolean)
            }

            function hr(e) {
                return be.find((t => t.key === e))
            }
            var pr = o(688706),
                gr = o(608571),
                _r = o(920389),
                mr = o(508822);
            class vr {
                constructor() {
                    this.event = "export_screener_data", this.source = "export_button", this.location = "toolbar", this.state = "", this.value = ""
                }
            }
            class fr {
                constructor(e, t) {
                    this.event = "change_forex_group", this.source = "forex_group_selector", this.location = "toolbar", this.state = e, this.value = t
                }
            }
            var yr = o(531327);

            function br(e) {
                return Promise.all([o.e(96266), o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(61171), o.e(25563), o.e(97540), o.e(72232), o.e(90579), o.e(93015), o.e(44535), o.e(10445), o.e(78257), o.e(24543), o.e(52507), o.e(50083), o.e(89077), o.e(62526), o.e(46356), o.e(67911)]).then(o.bind(o, 358114)).then((t => t.showScreenerMarketDialog(e)))
            }
            const Sr = new Set(["dps_common_stock_prim_issue_yoy_growth_fy", "earnings_per_share_diluted_qoq_growth_fq", "earnings_per_share_diluted_yoy_growth_fq", "earnings_per_share_diluted_yoy_growth_fy", "earnings_per_share_diluted_yoy_growth_ttm", "ebitda_qoq_growth_fq", "ebitda_yoy_growth_fq", "ebitda_yoy_growth_fy", "ebitda_yoy_growth_ttm", "free_cash_flow_margin_fy", "free_cash_flow_margin_ttm", "free_cash_flow_qoq_growth_fq", "free_cash_flow_yoy_growth_fq", "free_cash_flow_yoy_growth_fy", "free_cash_flow_yoy_growth_ttm", "gross_profit_margin_fy", "gross_profit_qoq_growth_fq", "gross_profit_yoy_growth_fq", "gross_profit_yoy_growth_fy", "gross_profit_yoy_growth_ttm", "net_income_bef_disc_oper_margin_fy", "net_income_qoq_growth_fq", "net_income_yoy_growth_fq", "net_income_yoy_growth_fy", "net_income_yoy_growth_ttm", "oper_income_margin_fy", "total_assets_qoq_growth_fq", "total_assets_yoy_growth_fq", "total_assets_yoy_growth_fy", "total_debt_qoq_growth_fq", "total_debt_yoy_growth_fq", "total_debt_yoy_growth_fy", "total_revenue_qoq_growth_fq", "total_revenue_yoy_growth_fq", "total_revenue_yoy_growth_fy", "total_revenue_yoy_growth_ttm"]);

            function wr(e, t) {
                return !!t.title && (t.title.toLowerCase() !== t.shortTitle ? .toLowerCase() || function(e) {
                    return Sr.has(e)
                }(e))
            }
            var Cr = o(659771),
                kr = o(779e3);

            function xr(e, t) {
                const o = setInterval((() => {
                    const r = document.querySelector(e);
                    if (r) {
                        clearInterval(o);
                        new ResizeObserver(t).observe(r), t()
                    }
                }), 20)
            }
            var Tr = o(586240),
                Fr = o(779893);
            const Mr = parseInt(Tr["size-sticky-symbol-header-height"]);

            function Ar(e) {
                const {
                    $toolbar: t
                } = e, o = t.outerHeight(), r = e.table.$stickyHeader, i = document.querySelector(".js-sticky-symbol-header-container") ? 64 + Mr : 64;

                function n(t) {
                    const n = t || Fr(document).scrollTop(),
                        {
                            isSticky: l,
                            upperScrollLimit: s,
                            bottomScrollLimit: a
                        } = function(t) {
                            const n = e.table._$emptyMessage ? e.table._$emptyMessage.outerHeight() : 0,
                                l = e.$content.offset().top + e.$content.outerHeight(),
                                s = n || 48,
                                a = e.$content.offset().top - i - o,
                                c = l - s - i - o - r.outerHeight();
                            return {
                                isSticky: t >= a && t <= c,
                                bottomScrollLimit: c,
                                upperScrollLimit: a
                            }
                        }(n);
                    if (l) return "sticky";
                    return Math.abs(a - s) < 20 || n < s ? "absolute" : "bottom"
                }

                function l() {
                    const o = n(),
                        i = (0, eo.isRtl)() ? e.$content.offset().left - Fr(window).scrollLeft() : e.$content.offset().left,
                        l = e.$content.width(),
                        s = Fr(e.table._table).width(),
                        a = function(t) {
                            const o = Vt.breakpoints.tablet,
                                r = n();
                            if (Fr(window).width() > o) return "absolute" === r ? {
                                left: "",
                                right: ""
                            } : {
                                left: t,
                                right: ""
                            };
                            const i = e.$content.scrollLeft();
                            if ((0, eo.isRtl)()) {
                                const t = e._getResizerBridgeWidth();
                                return "absolute" === r ? {
                                    left: "",
                                    right: i
                                } : {
                                    left: "",
                                    right: t + i
                                }
                            }
                            return {
                                left: t - i,
                                right: ""
                            }
                        }(i),
                        c = {
                            left: i,
                            width: l
                        },
                        d = { ...a,
                            width: s
                        };
                    if (t.css({
                            left: "",
                            right: ""
                        }), r.css({
                            left: "",
                            right: ""
                        }), "absolute" === o) return t.css({
                        width: l
                    }), void r.css(d);
                    t.css(c), r.css(d)
                }

                function s(e) {
                    t.css({
                        top: e
                    });
                    const i = e + o;
                    r.css({
                        top: i
                    })
                }
                const a = function() {
                    let e = Fr(document).scrollTop(),
                        a = n(e);
                    return () => {
                        const c = Fr(document).scrollTop(),
                            u = n(c);
                        if ("bottom" === u) {
                            d(u);
                            return s(e + i - c), void(a = "bottom")
                        }
                        if (a !== u) {
                            if (d(u), "absolute" === u) return t.css({
                                top: 0
                            }), r.css({
                                top: o
                            }), l(), void(a = "absolute");
                            "sticky" === u && (l(), s(i), e = c, a = "sticky")
                        }
                    }
                }();

                function c() {
                    l(), a()
                }

                function d(e) {
                    const o = "absolute" === e;
                    t.toggleClass("tv-screener-toolbar--markets_absolute", o), r.toggleClass("tv-screener-sticky-header-wrapper--markets_absolute", o), t.toggleClass("tv-screener-toolbar--markets_sticky", !o), r.toggleClass("tv-screener-sticky-header-wrapper--standalone_sticky", !0), r.toggleClass("tv-screener-sticky-header-wrapper--markets_sticky", !o)
                }
                const u = function() {
                    let e;
                    return () => {
                        clearTimeout(e), e = setTimeout(c, 0)
                    }
                }();
                document.addEventListener("scroll", (function() {
                    a(), (0, eo.isRtl)() && l()
                }), {
                    passive: !0
                }), e.$content[0].addEventListener("scroll", l), window.addEventListener("resize", u), xr(".widgetbar-wrap", l), xr(".tv-screener-table", l), d(n()), c()
            }

            function Er(e) {
                const {
                    $before: t = null,
                    $appendTo: o = null,
                    $dropdownContainer: r = null,
                    beforeMakingSelectPopup: i = () => {},
                    makeSelectPopup: n,
                    afterMakingSelectPopup: l = () => {},
                    afterSelectPopupAppend: s = () => {}
                } = e, a = {
                    $dropdownContainer: r
                };
                i();
                const {
                    $wrap: c,
                    $button: d,
                    $dropdownContent: u
                } = n(a);
                return l(c, d, u), (t || o) && (t ? c.insertBefore(t) : c.appendTo(o), s(c, d, u)), d
            }
            var Pr, Dr = o(137674),
                Br = o(212363);
            ! function(e) {
                e[e.Header = 0] = "Header", e[e.Table = 1] = "Table"
            }(Pr || (Pr = {}));
            const $r = {
                [Pr.Header]: {
                    description: "Open header context menu",
                    prepend: !1
                },
                [Pr.Table]: {
                    description: "Open context menu",
                    prepend: !0
                }
            };

            function Rr(e, t, r) {
                return async function() {
                    const [{
                        Action: e
                    }, {
                        AddToWatchlistAction: t
                    }] = await Promise.all([o.e(34215).then(o.bind(o, 172073)), o.e(26417).then(o.bind(o, 518557))]);
                    return {
                        default: e,
                        addToWatchlist: t
                    }
                }().then((o => t(e, o))).then((t => {
                    const o = Object.values(t);
                    return $r[r].prepend ? function(e, t) {
                        return e._lifecycle.beforeAppendContextMenuItems(t.length > 0 ? "bottom" : void 0).concat(t)
                    }(e.view, o) : o
                }))
            }

            function Ir(e, t, r) {
                const {
                    view: i,
                    e: n
                } = e;
                return Rr(e, t, r).then((e => {
                    return t = e, r = n, o.e(34215).then(o.bind(o, 257381)).then((({
                        ContextMenuManager: e
                    }) => e.showMenu(t, r)));
                    var t, r
                })).then((() => {
                    const e = $r[r].description;
                    i._model.trackEvent(e)
                }))
            }
            var Or, Lr = o(990266),
                Nr = o(810978),
                Wr = o(324020),
                jr = o(779893);

            function Vr(e, t) {
                const {
                    view: o
                } = e, r = o._bridge, i = t.default, n = o._selectableList ? o._selectableList.getSelectedKeys().length : 1, l = { ...e,
                    selectedSymbolsCount: n
                };
                if ((0, kr.isExternalWidget)(r)) return { ...qr(l, i)
                };
                if ((0, kr.isScreenerPage)(r) || (0, kr.isMarketPage)(r)) {
                    return { ...0 === n ? qr(l, i) : {},
                        ...Ur(l, t.addToWatchlist)
                    }
                }
                return { ...Ur(l, t.addToWatchlist),
                    ...Hr(l, i),
                    ...zr(l, i)
                }
            }

            function Ur(e, t) {
                const {
                    view: r,
                    symbol: i,
                    shortName: n,
                    selectedSymbolsCount: l
                } = e;
                let s, a;
                0 === l ? (s = h.t(null, void 0, o(883424)).format({
                    symbolName: n
                }), a = [i]) : (s = h.t(null, void 0, o(538843)), a = r._selectableList ? r._selectableList.getSelectedKeys().slice(0) : []);
                return {
                    addToWatchListAction: new t({
                        label: s,
                        disabled: !0,
                        onExecute: () => {
                            (0, Nr.runOrSigninWithFeature)((() => {
                                const e = r._getWatchlist();
                                e && (e.addSymbols(a), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Or.AddToWatchlist, "row", !0)))
                            }), {
                                feature: "watchList",
                                source: "add symbol to watchlist"
                            })
                        }
                    })
                }
            }

            function qr(e, t) {
                const {
                    view: r
                } = e;
                return ["sector", "industry"].includes(r._model.screener_type) ? function(e, t) {
                    const {
                        e: r
                    } = e, i = jr(r.target).closest(".tv-screener-table__result-row").find(".tv-screener__symbol");
                    return {
                        openSymbolPageAction: new t({
                            actionId: "Watchlist.OpenSymbolOverview",
                            options: {
                                label: h.t(null, void 0, o(87294)).format({
                                    symbol: i.text()
                                }),
                                onExecute: () => {
                                    window.open(i.attr("href"), "_blank"), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Or.OpenSymbolPage, "row", !0))
                                }
                            }
                        })
                    }
                }(e, t) : function(e, t) {
                    const {
                        view: r,
                        shortName: i,
                        symbol: n
                    } = e;
                    return {
                        openChartAction: new t({
                            actionId: "Watchlist.OpenSymbolChart",
                            options: {
                                label: h.t(null, void 0, o(575633)).format({
                                    symbol: i
                                }),
                                onExecute: () => {
                                    const {
                                        applySymbol: e
                                    } = r._bridge;
                                    e && (e(n, !0), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Or.OpenChart, "row", !0)))
                                }
                            }
                        })
                    }
                }(e, t)
            }

            function Hr(e, t) {
                const {
                    view: r,
                    symbol: i,
                    shortName: n,
                    selectedSymbolsCount: l
                } = e;
                let s, a;
                0 === l ? (s = h.t(null, void 0, o(958471)).format({
                    symbol: n
                }), a = [i]) : (s = h.t(null, void 0, o(687186)), a = r._selectableList.getSelectedKeys());
                return {
                    compareAction: new t({
                        actionId: "Watchlist.AddSymbolToCompare",
                        options: {
                            label: s,
                            onExecute: async () => {
                                for (const e of a) await (r._bridge.chartWidgetCollection ? .activeChartWidget.value().addCompareAsOverlay(e, false))
                            }
                        }
                    })
                }
            }

            function zr(e, t) {
                const {
                    symbol: r,
                    shortName: i,
                    selectedSymbolsCount: n
                } = e;
                if (n > 0) return {};
                return {
                    addToTextNotesAction: new t({
                        actionId: "Note.Create",
                        options: {
                            icon: Wr,
                            label: h.t(null, void 0, o(133333)).format({
                                symbol: i
                            }),
                            onExecute: () => {
                                (0, _r.runOrSignIn)((() => {
                                    (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Or.AddTextNote, "row", !0)), window.widgetbar ? .setPage("base"), (0,
                                        Dr.createSymbolNote)(r)
                                }), {
                                    source: "Add text note in screener"
                                })
                            }
                        }
                    })
                }
            }! function(e) {
                e.AddToWatchlist = "add_to_watchlist", e.OpenChart = "open_chart", e.AddToCompare = "add_to_compare", e.AddTextNote = "add_text_note", e.OpenSymbolPage = "open_symbol_page"
            }(Or || (Or = {}));
            var Gr = o(820028),
                Xr = o(331633),
                Kr = o(857430),
                Yr = o(348091);

            function Jr(e) {
                const {
                    symbolHtml: t,
                    logoUrl: o,
                    symbolFirstLetter: r,
                    size: i = "xsmall"
                } = e;
                return Zr({
                    symbolHtml: t,
                    logoHtml: (0, Kr.getCircleLogoHtml)({
                        logoUrl: o,
                        size: i,
                        placeholderLetter: r,
                        className: "tv-screener-table__logo-container"
                    })
                })
            }

            function Zr(e) {
                const {
                    logoHtml: t = "",
                    symbolHtml: o = "",
                    wrapHtmlClass: r = ""
                } = e;
                return `\n\t\t<div class="tv-screener-table__symbol-container ${r}">\n\t\t\t<div class="tv-screener-table__symbol-addition"></div>\n\t\t\t${t}\n\t\t\t<div class="tv-screener-table__symbol-container-description">\n\t\t\t\t${o}\n\t\t\t</div>\n\t\t</div>\n\t`
            }
            var Qr = o(849204);
            const ei = (0, Qr.getLogoUrlResolver)();

            function ti(e) {
                if (e && "null" !== e) return ei.getSymbolLogoUrl(e, Qr.LogoSize.Medium)
            }

            function oi(e) {
                const {
                    fieldsOrder: t,
                    proSymbol: o,
                    rowData: r,
                    symbolHtml: i
                } = e, n = t.indexOf(xt.LogoId);
                if (-1 !== n) {
                    const e = r[n];
                    return Jr({
                        symbolHtml: i,
                        symbolFirstLetter: ri(o),
                        logoUrl: ti(e)
                    })
                }
                const l = t.indexOf(xt.BaseCurrencyLogoId),
                    s = -1 !== l,
                    a = t.indexOf(xt.CurrencyLogoId),
                    c = -1 !== a;
                if (s && c) {
                    const e = r[l],
                        t = r[a];
                    return function(e, t, o) {
                        return Zr({
                            symbolHtml: e,
                            logoHtml: (0, Yr.getCircleLogoPairHtml)({
                                primaryLogoUrl: t,
                                secondaryLogoUrl: o,
                                size: "xsmall",
                                className: "tv-screener-table__logo-container"
                            })
                        })
                    }(i, ti(e), ti(t))
                }
                if (s) {
                    const e = r[l];
                    return Jr({
                        symbolHtml: i,
                        symbolFirstLetter: ri(o),
                        logoUrl: ti(e)
                    })
                }
                if (c) {
                    const e = r[a];
                    return Jr({
                        symbolHtml: i,
                        symbolFirstLetter: ri(o),
                        logoUrl: ti(e)
                    })
                }
                return Zr({
                    symbolHtml: i
                })
            }

            function ri(e) {
                return (0, Br.shortName)(e)[0]
            }

            function ii(e, t, o) {
                return e.get(E(t, o))
            }
            var ni;
            ! function(e) {
                e.Bool = "bool", e.FundamentalPrice = "fundamental_price", e.Number = "number", e.Percent = "percent", e.Price = "price", e.Text = "text", e.Time = "time"
            }(ni || (ni = {}));
            const li = ["&mdash;", '<span class="tv-screener-table__cell--color-normal">—</span>'];

            function si(e, t, o, r, i) {
                if (!ci() && !i) return "";
                const n = !e && o === ni.Price || !t && o === ni.FundamentalPrice || li.includes(r),
                    l = ![ni.Price, ni.FundamentalPrice].includes(o);
                if (n || l) return "";
                let s;
                return s = o === ni.Price ? e : t, `<span class="tv-screener-table__cell-currency-value">${s}</span>`
            }
            const ai = "screener.showCurrencyLabel";

            function ci() {
                return i.getBool(ai, !0)
            }
            var di = o(366619),
                ui = o(267562),
                hi = o(182951),
                pi = o(891250),
                gi = o(779893),
                _i = o(779893);
            class mi {
                constructor(e) {
                    this._setOptions(e), this._fields = {}, this._fieldsOrder = Array.isArray(e.fieldsOrder) && e.fieldsOrder || [], this.fieldsOrderChange = new wt.Delegate, this._columnsMap = new Map, this.afterFixCols = new wt.Delegate, this._additionalColumns = [], this._hiddenColumns = 0, this._throttleFixCols = (0, fo.default)((() => {
                            "minimized" !== (this._model._bridge.bottomToolbarMode ? this._model._bridge.bottomToolbarMode.value() : "normal") && (this._unhideColumns(), this._unhideCells(), this._fixCols())
                        }), 10), this.dragStarted = new Gr.WatchedValue, this._fieldsOrderChange = !1,
                        this._updateEmptyMessageIcon = this._updateEmptyMessageIcon.bind(this), Xr.watchedTheme.subscribe(this._updateEmptyMessageIcon)
                }
                _setOptions(e) {
                    this._options = e || {}, this._model = this._options.model, this._defaultFormatter = this._options.defaultFormatter || (e => e.value), this._nullFormatter = this._options.nullFormatter || (() => "&mdash;"), this._widthChange = this._options.widthChange, this._visibilityChange = this._options.visibilityChange, this._noDataString = this._options.noDataString, this._isUnavailableWidgetMarket = this._options.isUnavailableWidgetMarket, this._disableStickyHeader = e.disableStickyHeader
                }
                updateSortField(e, t) {
                    const o = this.getTh(e);
                    e && t && o.size() && (this.$theadRow.find(".tv-screener-table__sort--desc,.tv-screener-table__sort--asc").removeClass("tv-screener-table__sort--desc tv-screener-table__sort--asc"), o.find(".js-table-sort").empty().addClass(`tv-screener-table__sort--${t}`).append("asc" === t ? hi : pi))
                }
                highlightCell(e, t, o) {
                    const r = this.$tbody[0].querySelector(`tr[data-symbol="${e}"] td[data-field-key="${t}"]`);
                    if (r) {
                        r.classList.add("tv-screener-table__cell--highlighted");
                        const e = r.querySelector("span");
                        if (e) {
                            const t = o ? "tv-screener-table__cell--growing" : "tv-screener-table__cell--falling";
                            e.classList.add(t)
                        }
                    }
                }
                flickRow(e) {
                    this.$tbody[0].querySelectorAll(`tr[data-symbol="${e}"] td`).forEach((e => {
                        const t = e.querySelector("span");
                        t && t.classList.remove("tv-screener-table__cell--growing", "tv-screener-table__cell--falling")
                    }))
                }
                _createTable() {
                    if (this._table) return;
                    const e = document.createElement("table"),
                        t = ["tv-data-table"];
                    this._options.addTableClasses && t.push(...this._options.addTableClasses), e.classList.add(...t);
                    const o = document.createElement("colgroup"),
                        r = document.createElement("thead"),
                        i = ["tv-data-table__thead"];
                    this._options.addTheadClasses && i.push(...this._options.addTheadClasses), r.classList.add(...i);
                    const n = document.createElement("tr"),
                        l = ["tv-data-table__thead-row"];
                    this._options.addTheadRowClasses && l.push(...this._options.addTheadRowClasses), n.classList.add(...l);
                    const s = document.createElement("tbody");
                    s.classList.add("tv-data-table__tbody"), e.appendChild(o), e.appendChild(r), r.appendChild(n), e.appendChild(s), this._table = e, this._colgroup = o, this._theadRow = n, this._tbody = s, window.addEventListener("resize", (() => this._throttleFixCols())), this._widthChange.subscribe(this, (() => this._throttleFixCols())), this._model._bridge.bottomToolbarMode && this._model._bridge.bottomToolbarMode.subscribe((() => this._throttleFixCols())), this._visibilityChange && this._visibilityChange.subscribe((e => {
                        e && this._throttleFixCols()
                    }))
                }
                _createStickyWrapper() {
                    if (this._stickyWrapper) return;
                    const e = ["tv-data-table-sticky-wrapper"];
                    this._options.addStickyHeaderWrapperClasses && e.push(...this._options.addStickyHeaderWrapperClasses);
                    const t = document.createElement("div");
                    t.classList.add(...e);
                    const o = this._table.cloneNode(!0);
                    t.append(o), this._stickyWrapper = t
                }
                _createHeader() {
                    const e = document.createDocumentFragment(),
                        t = document.createDocumentFragment();
                    this._disableStickyHeader || this._createStickyWrapper();
                    for (let r = 0; r < this._columnsOrder.length; ++r) {
                        const i = this._columnsOrder[r];
                        if (!this._fields[i]) continue;
                        const n = document.createElement("th");
                        n.setAttribute("data-field", i);
                        const l = ["tv-data-table__th", "tv-data-table__cell", "js-tv-data-table-th", `js-tv-data-table-th-${this._esc(i)}`];
                        if (this._options.addThClasses) {
                            const e = "function" == typeof this._options.addThClasses ? this._options.addThClasses(i, this._fields[i]) : this._options.addThClasses;
                            l.push(...e)
                        }
                        n.classList.add(...(o = l, o.filter(Boolean)));
                        const s = "function" == typeof this._options.titleFormatter ? this._options.titleFormatter(i, this._fields[i]) : this._fields[i] && (this._fields[i].content || this._fields[i].title) || i;
                        s instanceof gi ? n.append(s[0]) : n.innerHtml = s, this._setDraggable(n), t.append(n);
                        const a = document.createElement("col");
                        a.classList.add("js-tv-data-table-col", `js-tv-data-table-col-${this._esc(i)}`), e.append(a)
                    }
                    var o;
                    vi(this._colgroup), vi(this._theadRow);
                    const r = this._fields[this._model.searchField] ? this._fields[this._model.searchField].searchValue : void 0;
                    if (this._disableStickyHeader) this._colgroup.append(e), this._theadRow.append(t), this._setSearchInput(this._theadRow, r);
                    else {
                        const o = this._stickyWrapper.querySelector("table"),
                            i = o.querySelector("colgroup"),
                            n = o.querySelector("thead tr");
                        vi(i), vi(n);
                        const l = e.cloneNode(!0);
                        i.append(e), this._colgroup.append(l);
                        const s = t.cloneNode(!0);
                        n.append(t), this._theadRow.append(s), this._theadRowSticky = n, o.classList.add("tv-screener-table--fixed"), _i(this._theadRow).find(".js-table-sort").remove(), this._setSearchInput(this._theadRowSticky, r)
                    }
                }
                _setDraggable(e) {
                    const t = _i(e);
                    if (t.is(".js-draggable")) return;
                    const r = _i(this._theadRow);
                    let i = !1;
                    t.addClass("js-draggable").on("mousedown touchstart", (e => {
                        if (t.data("field") === this._model.searchField) return;
                        e.preventDefault(), t.css({
                            position: "relative",
                            left: 0
                        });
                        const n = t.offset().left;
                        let l = n;
                        const s = e.pageX || e.originalEvent.touches[0].pageX,
                            a = e => {
                                const c = (e.pageX || e.originalEvent.touches[0].pageX) - s;
                                if (!i) {
                                    if (Math.abs(c) < 10) return;
                                    o.e(34215).then(o.bind(o, 257381)).then((({
                                        ContextMenuManager: e
                                    }) => {
                                        null !== e.getShown() && (i = !1, t.css("left", "auto"), _i(window).off("mousemove touchmove", a), this._onDragStop(t))
                                    })), this._onDragStart(t), t.one("click", (e => {
                                        i && e.stopPropagation()
                                    }))
                                }
                                i = !0;
                                const d = r.offset().left,
                                    u = r.outerWidth(),
                                    h = t.outerWidth(),
                                    p = Math.max(d, Math.min(d + u - h, n + c)),
                                    g = p + h / 2;
                                let _ = _i(),
                                    m = !1;
                                const v = t.prev();
                                if (v.size() && ((0, eo.isRtl)() ? g > v.offset().left + v.outerWidth() / 2 : p <= d || g < v.offset().left + v.outerWidth() / 2)) _ = v;
                                else {
                                    const e = t.next();
                                    if (e.size() && !e.is(".i-hidden")) {
                                        (p + h >= d + u || ((0, eo.isRtl)() ? g < e.offset().left + e.outerWidth() / 2 : g > e.offset().left + e.outerWidth() / 2)) && (_ = e, m = !0)
                                    }
                                }
                                const f = _.data("field");
                                if (_.size() && "name" !== f) {
                                    const e = t.data("field"),
                                        o = _i(this._colgroup).find(`.js-tv-data-table-col-${this._esc(e)}`),
                                        r = _i(this._colgroup).find(`.js-tv-data-table-col-${this._esc(f)}`);
                                    let i = _i(),
                                        n = _i();
                                    this._stickyWrapper && (i = _i(this._stickyWrapper).find(`.js-tv-data-table-col-${this._esc(e)}`), n = _i(this._stickyWrapper).find(`.js-tv-data-table-col-${this._esc(f)}`)), m ? (o.insertAfter(r),
                                        i.size() && n.size() && i.insertAfter(n)) : (o.insertBefore(r), i.size() && n.size() && i.insertBefore(n));
                                    let s = _i(),
                                        a = _i();
                                    this._stickyWrapper && (s = _i(this._stickyWrapper).find(`.js-tv-data-table-th-${this._esc(e)}`), a = _i(this._stickyWrapper).find(`.js-tv-data-table-th-${this._esc(f)}`)), m ? (t.insertAfter(_), l = t.offset().left - _[0].offsetWidth, s.size() && a.size() && s.insertAfter(a)) : (t.insertBefore(_), l = t.offset().left + _[0].offsetWidth, s.size() && a.size() && s.insertBefore(a)), this._swapCols(e, f)
                                }
                                t.css("left", p - l)
                            };
                        _i(window).on("mousemove touchmove", a).one("mouseup touchend", (e => {
                            setTimeout((() => {
                                i = !1
                            }), 0), t.css("left", "auto"), _i(window).off("mousemove touchmove", a), i && this._onDragStop(t)
                        }))
                    }))
                }
                _setSearchInput(e, t) {
                    const o = e.querySelector(".js-search-query");
                    if (!o) return;
                    const r = o.querySelector(".js-search-input"),
                        i = o.querySelector(".js-input-reset");
                    (0, kr.isScreenerPage)(this._model._bridge) && r.focus();
                    const n = Boolean(t);
                    i.classList.toggle("i-hidden", !n), n && (r.value = t), r.addEventListener("input", (() => {
                        i.classList.toggle("i-hidden", 0 === r.value.length)
                    }));
                    const l = (0, jt.default)((() => {
                        this._fields[this._model.searchField].searchValue = r.value, this._model.loading || this._model.update()
                    }), 400);
                    r.addEventListener("input", (() => l()))
                }
                _onDragStart(e) {
                    this._model.preventPrevScanRequest(), this.dragStarted.setValue(!0);
                    const t = e.data("field"),
                        o = this._getColByField(t);
                    o && (this._options.addDraggingThClasses && e[0].classList.add(...this._options.addDraggingThClasses), this._options.addDraggingColClasses && o.classList.add(...this._options.addDraggingColClasses))
                }
                _swapCols(e, t) {
                    const o = this._columnsOrder.indexOf(e),
                        r = this._columnsOrder.indexOf(t);
                    this._columnsOrder[o] = this._columnsOrder.splice(r, 1, this._columnsOrder[o])[0], this._fieldsOrderChanged = !0;
                    const i = Math.min(o, r),
                        n = Math.max(o, r),
                        l = this._tbody.children;
                    for (let e = 0; e < l.length; e++) {
                        const t = l[e].children,
                            o = t[i];
                        t[n].after(o)
                    }
                    const s = this._fieldsOrder.indexOf(e),
                        a = this._fieldsOrder.indexOf(t);
                    this._fieldsOrder[s] = this._fieldsOrder.splice(a, 1, this._fieldsOrder[s])[0]
                }
                _onDragStop(e) {
                    this.dragStarted.setValue(!1);
                    const t = e.data("field"),
                        o = this._getColByField(t);
                    o && (this._options.addDraggingThClasses && e[0].classList.remove(...this._options.addDraggingThClasses), this._options.addDraggingColClasses && o.classList.remove(...this._options.addDraggingColClasses), this._fieldsOrderChanged && (this.fieldsOrderChange.fire(), this._fieldsOrderChanged = !1, this._model.trackEvent(`Drag and drop ${"big"===this._options.table_style?"quotes":"non-quotes"} column`), (0, to.sendSnowPlowData)(new uo(t))), this._fixCols())
                }
                _getColByField(e) {
                    return this._colgroup.querySelector(`.js-tv-data-table-col-${this._esc(e)}`)
                }
                _fixCols() {
                    const e = Array.from(this._theadRow.children);
                    if (0 === e.length) return;
                    this._table.classList.remove("tv-screener-table--fixed");
                    const t = this._table.querySelectorAll("col");
                    let o = e.map((e => Math.floor(e.getBoundingClientRect().width)));
                    const r = "big" === this._options.table_style,
                        i = window.innerWidth > Vt.breakpoints.tablet,
                        n = this._table.parentNode.offsetWidth;
                    let l = fi(o);
                    if (r && i && l > n) {
                        do {
                            l > n && (o.pop(),
                                this._hideColumn()), l = fi(o)
                        } while (l > n);
                        const e = Math.floor((n - l) / o.length);
                        o = o.map((t => t + e));
                        const t = o.length - 1,
                            r = o[t],
                            i = n - fi(o);
                        o[t] = r + i
                    }
                    if (t.forEach(((e, t) => {
                            const r = o[t];
                            r ? e.style.width = `${r}px` : e.classList.add("i-hidden")
                        })), this._stickyWrapper) {
                        const e = this._stickyWrapper,
                            t = e.querySelector("colgroup"),
                            r = e.querySelector("table"),
                            i = this._colgroup.cloneNode(!0);
                        t.replaceWith(i), r.classList.add("tv-screener-table--fixed"), this._stickyWrapper.style.width = function(e, t) {
                            if (!((0, kr.isMarketPage)(e._model._bridge) && window.innerWidth > Vt.breakpoints.phone)) return;
                            return e._stickyWrapper.querySelectorAll("th").forEach(((e, o) => {
                                t[o] ? e.classList.remove("i-hidden") : e.classList.add("i-hidden")
                            })), `${Fr(e._table).width()}px`
                        }(this, o) || `${l}px`
                    }
                    this._table.classList.add("tv-screener-table--fixed"), this.afterFixCols.fire()
                }
                _hideColumn() {
                    const e = this._theadRow.children;
                    for (let t = e.length - 1; t >= 0; t--) {
                        const o = e[t];
                        if (!o.classList.contains("i-hidden")) {
                            o.classList.add("i-hidden");
                            break
                        }
                    }
                    this._hiddenColumns++
                }
                _unhideColumns() {
                    const e = this._table.querySelectorAll("col"),
                        t = this._theadRow.querySelectorAll("th");
                    e.forEach(((e, o) => {
                        e.style.width = "", e.classList.remove("i-hidden"), t[o].classList.remove("i-hidden")
                    })), this._hiddenColumns = 0
                }
                _unhideCells() {
                    if (!this._tbody) return;
                    this._tbody.querySelectorAll("td.i-hidden").forEach((e => {
                        e.classList.remove("i-hidden")
                    }))
                }
                toggleSignals(e) {
                    const t = this._fields[e];
                    t.displaySignal = !t.displaySignal;
                    const o = this._columnsOrder.indexOf(e);
                    if (-1 === o) return;
                    const r = this._tbody.querySelectorAll(`.tv-data-table__row .tv-data-table__cell:nth-child(${o+1}) .tv-screener-table__signal`);
                    0 !== r.length && (r.forEach((e => e.classList.toggle("i-hidden", !t.displaySignal))), this._fixCols())
                }
                get $element() {
                    return this._createTable(), _i(this._table)
                }
                get $tbody() {
                    return this._createTable(), _i(this._tbody)
                }
                get $stickyHeader() {
                    return this._createTable(), this._createStickyWrapper(), _i(this._stickyWrapper)
                }
                get $theadRow() {
                    return this._disableStickyHeader ? _i(this._theadRow) : _i(this._theadRowSticky)
                }
                get additionalColumns() {
                    return this._additionalColumns
                }
                get fieldsOrder() {
                    return this._fieldsOrder
                }
                get columnsOrder() {
                    return this._columnsOrder
                }
                setColumnsMap(e) {
                    this._columnsMap = e
                }
                setFields(e) {
                    this._fieldsOrder = [], this._columnsOrder = [];
                    for (const [t, o] of Object.entries(e)) this._fieldsOrder.push(t), o.skipField || this._columnsOrder.push(t);
                    this._fields = {}, this._additionalColumns = [], this._fieldsOrder.forEach((t => {
                        this._fields[t] = e[t], e[t] && e[t].additionalColumns && e[t].additionalColumns.forEach((e => {
                            this._additionalColumns.includes(e) || this._additionalColumns.push(e)
                        }))
                    })), this.fieldsOrderChange.fire(), this._fieldsOrderChange = !0
                }
                update(e) {
                    this._fieldsOrderChange && (this._unhideColumns(), this._createTable(), this._createHeader()), this.clearData(), this.append(e), this._fieldsOrderChange && (this._fieldsOrderChange = !1), this._fixCols()
                }
                _updateEmptyMessageIcon() {
                    if (!this._$emptyMessage) return;
                    const e = function() {
                            const e = Xr.watchedTheme.value();
                            return e || (document.querySelector("html") ? .classList.contains("theme-dark") ? Ct.StdTheme.Dark : Ct.StdTheme.Light)
                        }(),
                        t = this._$emptyMessage.find("i"),
                        o = e === Ct.StdTheme.Light ? ui : di;
                    t.html(o)
                }
                _setEmptyMessage() {
                    let e, t = "";
                    (0, kr.isScreenerPage)(this._model._bridge) ? t = "tv-screener-table__empty-result--fixed": ((0, kr.isChartPage)(this._model._bridge) || (0, kr.isExternalWidget)(this._model._bridge)) && (t = "tv-screener-table__empty-result--relative"), e = this._isUnavailableWidgetMarket ? h.t(null, void 0, o(838821)).format({
                        openLink: '<a href="https://www.tradingview.com/" target="_blank" rel="noopener" class="tv-screener-table__empty-result-link">',
                        closeLink: "</a>"
                    }) : this._noDataString || h.t(null, void 0, o(476822)), this._$emptyMessage = _i(`\n\t\t\t<div class="tv-screener-table__empty-result ${t}">\n\t\t\t\t<i class="js-no-results-icon"></i>\n\t\t\t\t<div class="tv-screener-table__empty-description">${e}</div>\n\t\t\t</div>\n\t\t`).insertAfter(this._table), this._updateEmptyMessageIcon(), (0, kr.isMarketPage)(this._model._bridge) ? this._fixCols() : this._model._view.fixStandaloneWidth()
                }
                append(e) {
                    this._$emptyMessage && this._$emptyMessage.remove();
                    const t = ii(this._columnsMap, "currency", this._model.selectedIntervalId),
                        o = ii(this._columnsMap, "fundamental_currency_code", this._model.selectedIntervalId),
                        r = document.createDocumentFragment();
                    for (let i = 0; i < e.length; i++) {
                        const n = e[i];
                        if (!Array.isArray(n.d)) continue;
                        const l = n.d[t],
                            s = n.d[o],
                            a = ["tv-data-table__row"];
                        if (this._options.addRowClasses) {
                            const e = "function" == typeof this._options.addRowClasses ? this._options.addRowClasses(n) : this._options.addRowClasses;
                            a.push(...e)
                        }
                        const c = [];
                        if (this._options.addRowAttrs) {
                            const e = "function" == typeof this._options.addRowAttrs ? this._options.addRowAttrs(n) : this._options.addRowAttrs;
                            for (const [t, o] of Object.entries(e)) c.push([t, o])
                        }
                        const d = document.createDocumentFragment();
                        let u = this._hiddenColumns;
                        for (let e = this._fieldsOrder.length - 1; e >= 0; --e) {
                            const t = this._fieldsOrder[e],
                                o = this._fields[t];
                            if (!o || o.skipField) continue;
                            const r = ii(this._columnsMap, t, this._model.selectedIntervalId),
                                i = o.additionalColumns ? o.additionalColumns.map((e => yi(n.d, ii(this._columnsMap, e, this._model.selectedIntervalId)))) : [];
                            let a = "";
                            const c = ["tv-data-table__cell"];
                            let h;
                            if (o.tooltip && ("function" == typeof o.tooltip ? a = o.tooltip(...i, o) : "string" == typeof o.tooltip && (a = o.tooltip), c.push("apply-common-tooltip")), "price" === o.type && i.length >= 4) {
                                const e = i.slice(-4);
                                e[2] = "true" === e[2], h = ut(...e)
                            } else h = ct(o, this._model.screener_type, !1);
                            "name" === t && i.push(n.s);
                            const p = yi(n.d, r);
                            let g = null === p ? this._nullFormatter() : h && h.format(p) || this._defaultFormatter({
                                value: p,
                                fieldKey: t,
                                field: o,
                                rowData: n,
                                fieldsOrder: this._fieldsOrder,
                                title: a,
                                columnsMap: this._columnsMap
                            });
                            if (this._options.addCellClasses) {
                                const e = "function" == typeof this._options.addCellClasses ? this._options.addCellClasses({
                                    value: p,
                                    fieldKey: t,
                                    field: o
                                }) : this._options.addCellClasses;
                                c.push(...e)
                            }
                            const _ = o.additionalFormatter ? o.additionalFormatter(...i) : "";
                            o.mutateDisplayValue && (g = o.mutateDisplayValue(g, ...i, o)), this._model.hasMarkedSymbols() && c.push("tv-screener-table__cell--with-marker"), u > 0 && (c.push("i-hidden"), u--);
                            let m = g + _ + si(l, s, o.type, g, (0,
                                kr.isMarketPage)(this._model._bridge));
                            (t === xt.Name || t === xt.Sector && this._model.screener_type === gt.CryptoMkt) && (m = oi({
                                symbolHtml: m,
                                fieldsOrder: this._fieldsOrder,
                                rowData: n.d,
                                proSymbol: n.s
                            }));
                            const v = document.createElement("td");
                            v.classList.add(...c), v.title = a && "name" !== t ? a : "", v.setAttribute("data-field-key", t), v.innerHTML = m, d.prepend(v)
                        }
                        const h = document.createElement("tr");
                        h.classList.add(...a), c.forEach((e => h.setAttribute(...e))), h.append(d), this._options.onRowBuild && this._options.onRowBuild(h, n), r.appendChild(h)
                    }
                    this._tbody.appendChild(r), 0 === this._tbody.querySelectorAll("tr").length && this._setEmptyMessage(), this._options.onUpdate && this._options.onUpdate()
                }
                clearData(e) {
                    if (this._tbody)
                        if (e) {
                            const t = this._tbody.children,
                                o = t.length;
                            for (let r = e; r < o; r++) {
                                const o = t[e];
                                this._tbody.removeChild(o)
                            }
                        } else this._tbody.innerHTML = ""
                }
                setThContent(e, t) {
                    const o = this.getTh(e);
                    o.size() && (o.empty(), t instanceof gi ? o.append(t) : o.html(t), "name" === e && this._setSearchInput(this.$theadRow[0], this._fields[e].searchValue))
                }
                setColumnTitle(e, t) {
                    const o = this.getTh(e);
                    o.size() && o.find(".js-head-title").text(t)
                }
                setSearchText(e) {
                    const t = this.getTh(this._model.searchField);
                    t.size() && t.find(".js-field-total").text(e)
                }
                getTh(e) {
                    const t = this.$theadRow;
                    return t && t.find(`.js-tv-data-table-th-${this._esc(e)}`) || _i()
                }
                _esc(e) {
                    return e.replace(/[\.|]/g, "_")
                }
            }

            function vi(e) {
                const t = e.children;
                0 !== t.length && Array.from(t).forEach((t => e.removeChild(t)))
            }

            function fi(e) {
                return e.reduce(((e, t) => e + t))
            }

            function yi(e, t) {
                return e[t]
            }
            var bi = o(199583),
                Si = o(23203);
            const wi = {
                america: "usa",
                euronext: "europe",
                hongkong: "hong-kong",
                newzealand: "new-zealand",
                uk: "united-kingdom",
                rsa: "south-africa",
                srilanka: "sri-lanka"
            };

            function Ci(e, t, o = "sector") {
                return e && t ? (wi[t] && (t = wi[t]), `/markets/stocks-${t}/sectorandindustry-${o}/${(r=e,r.replace(/[^a-zA-Z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")).toLowerCase()}/`) : "/markets/stocks-usa/sectorandindustry-sector/";
                var r
            }

            function ki(e) {
                const t = e._model,
                    o = e._bridge,
                    r = {
                        screenerType: Mi(t),
                        market: t.markets[0],
                        utm: t.utm,
                        largeChartUrl: t.largeChartUrl,
                        tableStyle: o.table_style,
                        screenerPlacement: (0, kr.getScreenerPage)(o),
                        openChartOnSameTab: o.open_chart_on_same_tab,
                        bridgeBaseUrl: o.baseUrl,
                        selectedIntervalId: t.selectedIntervalId
                    };
                return e => function(e) {
                    switch (e.fieldKey) {
                        case xt.Name:
                            return function(e) {
                                const {
                                    value: t,
                                    title: o,
                                    screenerPlacement: r,
                                    openChartOnSameTab: i
                                } = e;
                                if ("chart" !== r) {
                                    const r = Ai(e);
                                    return `<a class="tv-screener__symbol apply-common-tooltip" title="${(0,Do.htmlEscape)(o)}" href="${(0,Do.htmlEscape)(r)}" ${i?"":'target="_blank" rel="noopener"'}>${t}</a>`
                                }
                                return `<div class="tv-screener__symbol tv-screener__symbol--text apply-common-tooltip" title="${o}">${t}</div>`
                            }(e);
                        case xt.Description:
                            return function(e) {
                                const {
                                    value: t,
                                    screenerType: o,
                                    market: r
                                } = e;
                                if (["sector", "industry"].includes(o)) {
                                    const e = xi(t);
                                    return `<a class="tv-screener__symbol" target="_blank" rel="noopener" href="${Ci(t,r,o)}">\n\t\t\t\t\t\t${e}\n\t\t\t\t\t</a>`
                                }
                                return Ti(t)
                            }(e);
                        case xt.Sector:
                            return function(e) {
                                const {
                                    value: t,
                                    fieldKey: o,
                                    screenerType: r,
                                    market: i,
                                    tableStyle: n,
                                    utm: l,
                                    openChartOnSameTab: s
                                } = e;
                                if (r === gt.CryptoMkt) {
                                    const o = Ai(e);
                                    return `<a class="tv-screener__symbol" href="${(0,Do.htmlEscape)((0,bi.addUtmToUrl)(o,l))}" ${s?"":'target="_blank" rel="noopener"'}>\n\t\t\t\t\t\t${t}\n\t\t\t\t\t</a>`
                                }
                                if ("big" === n) return Fi(t, i, o);
                                return t
                            }(e);
                        case xt.Industry:
                            return function(e) {
                                const {
                                    value: t,
                                    fieldKey: o,
                                    screenerType: r,
                                    market: i,
                                    tableStyle: n
                                } = e;
                                if ("big" === n && r !== gt.CryptoMkt) return Fi(t, i, o);
                                return Ti(t)
                            }(e);
                        case xt.Country:
                            return (0, pr.triesTranslateCountrieName)(e.value);
                        default:
                            return e.value
                    }
                }({ ...e,
                    ...r
                })
            }

            function xi(e) {
                return (0, V.triesTranslateScreenerData)(e)
            }

            function Ti(e) {
                const t = xi(e);
                return `<span class="tv-screener-table__cell--fix-width" title="${t}">${t}</span>`
            }

            function Fi(e, t, o) {
                const r = xi(e);
                return `<a class="tv-screener__symbol" target="_blank" rel="noopener" href="${Ci(e,t,o)}">\n\t\t\t\t<span class="tv-screener__symbol--secondary">${r}</span>\n\t\t\t</a>`
            }

            function Mi(e) {
                return e.screener_type
            }

            function Ai(e) {
                const {
                    rowData: t,
                    screenerType: o,
                    screenerPlacement: r,
                    utm: i,
                    largeChartUrl: n,
                    columnsMap: l,
                    selectedIntervalId: s
                } = e;
                if (o === gt.CryptoMkt) {
                    const e = {
                        proName: t.s,
                        type: "crypto"
                    };
                    return "widget" === r && n ? (0, Si.makeTemplateSymbolUrl)(n, e) : (0, Si.makeSymbolPageUrl)(e)
                }
                const a = ii(l, "exchange", s);
                let c;
                a && (c = t.d[a]);
                const d = {
                    proName: t.s,
                    exchange: c,
                    type: o
                };
                return o === gt.ContinuousFutures ? (0, Si.makeSymbolChartUrl)(d) : "widget" === r && n ? (0, Si.makeTemplateSymbolUrl)(n, d) : (0, Si.makeSymbolPageUrl)(d, i)
            }
            var Ei, Pi = o(167653);

            function Di(e) {
                const t = e._fields_order,
                    r = e._disableStickyHeader,
                    i = e._lifecycle,
                    n = e.widthChange,
                    l = e._model,
                    s = l.screener_type,
                    a = e._bridge,
                    c = a.table_style,
                    d = a.hide_controls,
                    u = a.visible,
                    p = (0, kr.getScreenerPage)(a),
                    g = Xe.description,
                    _ = {
                        model: l,
                        fieldsOrder: t,
                        titleFormatter: (t, o) => {
                            const r = e._getThContent(t, o);
                            return t === xt.Name && i.beforeAppendSymbolsHeader(r.get(0)), r
                        },
                        defaultFormatter: ki(e),
                        addTheadClasses: ["tv-screener-table__thead", r ? "tv-screener-table__thead--sticky" : "tv-screener-table__thead--regular"],
                        addThClasses: ["tv-data-table__sortable", "tv-screener-table__sortable", "tv-screener-table__th", c ? `tv-screener-table__th--${c}` : "", "widget" === p && d ? "tv-screener-table__th--no-toolbar" : ""],
                        addCellClasses: e => {
                            const {
                                value: t,
                                fieldKey: o,
                                field: r
                            } = e, i = ["tv-screener-table__cell"];
                            return i.push(... function(e) {
                                const t = [];
                                e.align === Ei.Right || e.align === Ei.Center || e.control && "select" !== e.control || t.push("tv-screener-table__cell--left");
                                e.align !== Ei.Center || e.control || t.push("tv-screener-table__cell--center");
                                return t
                            }(r)), r.highlightChange && t && i.push(t >= 0 ? "tv-screener-table__cell--up" : "tv-screener-table__cell--down"), o !== xt.Name || !g.disabled && g.checked || i.push("widget" === p ? "tv-screener-table__cell--widget-without-description" : "tv-screener-table__cell--without-description"), c && i.push(`tv-screener-table__cell--${c}`), "widget" === p && i.push(... function(e, t) {
                                const o = [];
                                e && o.push("tv-screener-table__cell--no-toolbar");
                                t === gt.CryptoMkt && o.push("tv-screener-table__cell--crypto_mkt");
                                return o
                            }(d, s)), i
                        },
                        widthChange: n,
                        visibilityChange: u,
                        table_style: c,
                        noDataString: e._noDataString,
                        isUnavailableWidgetMarket: e._isUnavailableWidgetMarket,
                        disableStickyHeader: r,
                        onRowBuild: (t, o) => {
                            const r = e._selectableList;
                            "chart" === p && Pi.linking.proSymbol.value() === o.s && r && (e._setActiveElem(t), r.focusItem(t)), i.beforeAppendSymbol(o.s, t)
                        },
                        onUpdate: () => {
                            const t = e._selectableList;
                            t && t.restore()
                        }
                    },
                    m = { ..._,
                        sortable: !0,
                        addTableClasses: ["tv-screener-table"],
                        addTheadRowClasses: ["tv-data-table__stroke", "tv-screener-table__head"],
                        addRowClasses: () => ["tv-data-table__stroke", "tv-screener-table__result-row"],
                        addRowAttrs: e => ({
                            "data-symbol": e.s
                        }),
                        addStickyHeaderWrapperClasses: ["tv-screener-sticky-header-wrapper"],
                        addDraggingThClasses: ["tv-screener-table__th--dragging"],
                        addDraggingColClasses: ["tv-screener-table__col--dragging"]
                    },
                    v = new mi(m);
                return v.setFields({
                    name: {
                        title: h.t(null, void 0, o(905791))
                    }
                }), v
            }! function(e) {
                e.Center = "center", e.Right = "right"
            }(Ei || (Ei = {}));
            var Bi, $i = o(779893);

            function Ri(e) {
                const {
                    view: t
                } = e;
                return t._bridge.hide_controls ? Promise.resolve() : Ir(e, Ii, Pr.Header)
            }

            function Ii(e, t) {
                const {
                    fieldKey: o
                } = e, r = t.default, i = Xe[o], n = { ...e,
                    field: i
                };
                return { ...Oi(n, r),
                    ...Li(n, r),
                    ...Ni(n, r),
                    ...Wi(n, r)
                }
            }

            function Oi(e, t) {
                const {
                    view: r,
                    fieldKey: n
                } = e;
                if ("name" !== n) return {};
                const l = new t({
                        actionId: "Screener.ToggleVisibility.Description",
                        options: {
                            label: !Xe.description.disabled && Xe.description.checked ? h.t(null, void 0, o(838716)) : h.t(null, void 0, o(2948)),
                            disabled: Xe.description.disabled,
                            onExecute: () => {
                                const e = !Xe.description.checked;
                                Xe.description.checked = e, r.table.update(r._data), r.$fieldSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", r._model.isFieldSetChanged()), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ToggleDescription, "header", e))
                            }
                        }
                    }),
                    s = new t({
                        actionId: "Screener.ToggleVisibility.SymbolType",
                        options: {
                            label: !Xe.type.disabled && Xe.type.checked ? h.t(null, void 0, o(750892)) : h.t(null, void 0, o(907661)),
                            disabled: Xe.type.disabled,
                            onExecute: () => {
                                const e = !Xe.type.checked;
                                Xe.type.checked = e, r.table.update(r._data), r.$fieldSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", r._model.isFieldSetChanged()), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ToggleSymbolType, "header", e))
                            }
                        }
                    }),
                    a = !["forex", "crypto"].includes(r._model.screener_type),
                    c = new t({
                        actionId: "Screener.ToggleVisibility.Currency",
                        options: {
                            label: ci() ? h.t(null, void 0, o(645946)) : h.t(null, void 0, o(557413)),
                            onExecute: () => {
                                const e = !ci();
                                var t;
                                t = e, i.setValue(ai, t), r.table.update(r._data), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ToggleShowCurrency, "header", e))
                            }
                        }
                    });
                return { ...a ? {
                        toggleCurrencyDisplayAction: c
                    } : null,
                    toggleDescriptionAction: l,
                    toggleSymbolTypeAction: s
                }
            }

            function Li(e, t) {
                const {
                    view: r,
                    fieldKey: i,
                    field: n
                } = e;
                if ("name" === i) return {};
                return {
                    removeColumnAction: new t({
                        actionId: "Screener.Column.Remove",
                        options: {
                            label: h.t(null, void 0, o(433500)),
                            onExecute: () => {
                                n.checked = !1;
                                const e = r._table.fieldsOrder.filter((e => e !== i));
                                r._model.fieldSetChanged.fire(e.filter((e => Xe[e] && !0 !== Xe[e].disabled && !0 !== Xe[e].hiddenColumn))), r._model.update(),
                                    r.$fieldSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", r._model.isFieldSetChanged()), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.RemoveColumn, "header", i))
                            }
                        }
                    })
                }
            }

            function Ni(e, t) {
                const {
                    view: r,
                    fieldKey: i,
                    field: n,
                    e: l
                } = e, s = l.currentTarget || l.target, a = new t({
                    actionId: "Screener.Filter.Reset",
                    options: {
                        label: h.t(null, void 0, o(357670)),
                        onExecute: () => {
                            r.resetFilter(i), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ResetFilter, "header", i))
                        }
                    }
                }), c = new t({
                    actionId: "Screener.Filter.Change",
                    options: {
                        label: h.t(null, void 0, o(577779)),
                        onExecute: () => {
                            const e = $i(s).closest("th");
                            r.showInplaceEditor(i, e), l.stopPropagation(), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ChangeFilter, "header", i))
                        }
                    }
                });
                if (n.control) {
                    r.fieldValueString(i) || a.update({
                        disabled: !0
                    })
                } else a.update({
                    disabled: !0
                }), c.update({
                    disabled: !0
                });
                return {
                    resetFilterAction: a,
                    changeFilterAction: c
                }
            }

            function Wi(e, t) {
                const {
                    view: r,
                    fieldKey: i,
                    field: n
                } = e;
                if (!n.hasOwnProperty("displaySignal")) return {};
                const {
                    displaySignal: l
                } = n;
                return {
                    toggleSignalAction: new t({
                        actionId: "Screener.ToggleVisibility.Rating",
                        options: {
                            label: l ? h.t(null, void 0, o(219445)) : h.t(null, void 0, o(59823)),
                            onExecute: () => {
                                r._table.toggleSignals(i), (0, to.sendSnowPlowData)(new Lr.DispatchContextMenuActionEvent(Bi.ToggleSignal, "header", !l))
                            }
                        }
                    })
                }
            }! function(e) {
                e.ActiveOnly = "active_only", e.ToggleDescription = "show_description", e.ToggleSymbolType = "show_symbol_type", e.TogglePrimaryOnly = "show_primary_only", e.RemoveColumn = "remove_column", e.ResetFilter = "reset_filter", e.ChangeFilter = "change_filter", e.ToggleSignal = "show_rating", e.ToggleShowCurrency = "toggle_show_currency"
            }(Bi || (Bi = {}));
            var ji = o(162469),
                Vi = o(35387),
                Ui = o(67905),
                qi = o(491540),
                Hi = o(779893);
            const zi = o(167653).linking;
            o(236550);
            const {
                Delegate: Gi
            } = o(547465), Xi = o(735566).getLogger("Screener.View"), {
                operators: Ki,
                fields: Yi
            } = o(606550), Ji = h.t(null, {
                context: "forex_screener_pairs_select"
            }, o(567132)), Zi = h.t(null, void 0, o(580066)), Qi = h.t(null, void 0, o(882675)), en = o(182951), tn = o(891250), on = [-1, 10, 60], rn = [-1, 10], nn = {
                bonds: {
                    yields: h.t(null, {
                        context: "Bonds"
                    }, o(393630)),
                    prices: h.t(null, {
                        context: "Bonds"
                    }, o(290229))
                },
                crypto_mkt: {
                    USD: "USD",
                    BTC: "BTC"
                }
            }, ln = `<div class="tv-screener-table__search-query js-search-query ${Xe.description.disabled||!Xe.description.checked?"tv-screener-table__search-query--without-description":""}">\n\t\t<input\n\t\t\ttype="text"\n\t\t\tautocomplete="off"\n\t\t\tclass="tv-screener-table__search-input js-search-input"\n\t\t/>\n\t\t<span class="tv-search-bar__search-icon tv-screener-table__search-icon">${o(62555)}</span>\n\t\t<span class="tv-search-bar__input-reset tv-screener-table__input-reset i-hidden js-input-reset">${o(83170)}</span>\n\t</div>`;
            class sn {
                constructor(e, t) {
                    this._bridge = e, this._model = t, this._onWidget = e.onWidget, this._activeElem = null, this._changeSymbol = (0, jt.default)(this._changeSymbol, 500), this._lifecycle = new $o, this.sortedFields = Object.keys(Xe).filter((e => Boolean(pt(Xe[e])))), this._popups = new mo(t, this, e), this._dialog = new Eo(t, this, e),
                        this._disableStickyHeader = this._bridge.disableStickyHeader, this._periodPicker = e.period_picker, this._noDataString = e.no_data_string, this._isUnavailableWidgetMarket = e.isUnavailableWidgetMarket, this._periodPickerButtons = [{
                            id: "yesterday",
                            title: h.t(null, void 0, o(943320))
                        }, {
                            id: "today",
                            title: h.t(null, void 0, o(205935))
                        }, {
                            id: "tomorrow",
                            title: h.t(null, void 0, o(315404))
                        }, {
                            id: "this_week",
                            title: h.t(null, void 0, o(847228))
                        }, {
                            id: "next_week",
                            title: h.t(null, void 0, o(116468))
                        }];
                    const r = "undefined" === this._model.settingKey ? this._model.screener_type : this._model.settingKey;
                    this._fields_order = this._model.settingsSaver.getJSON(r + ".fields_order", []), this._data = [], this._lastSetId = null, this.widthChange = new Gi, this._bridge.width && this._bridge.width.subscribe((() => {
                        this.widthChange.fire()
                    })), this._$groupSelect = null, this._preventHighlightChanges = !1, this._table = Di(this), this._model.fieldSetChanged.subscribe(null, (e => {
                        const t = {};
                        e.forEach((e => {
                            t[e] = Xe[e]
                        })), this._table.setFields(t)
                    })), this._model.filterSetChanged.subscribe(null, (() => {
                        this.$filterSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", this._model.isFilterSetChanged())
                    })), this._table.fieldsOrderChange.subscribe(null, (() => {
                        this._model.fieldsOrder.setValue(this._table.fieldsOrder), this.$fieldSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", this._model.isFieldSetChanged()), this._model.settingsSaver.setJSON(r + ".fields_order", this._table.fieldsOrder, {
                            forceFlush: !0
                        })
                    }));
                    let i = 0,
                        n = !1;
                    this._model.loadingStart.subscribe(null, (e => {
                        e ? (n = !0, this._bridge.standalone && (i = Hi(document).scrollTop()), this._showSpinner(this.$bottomLoadingScreen)) : (i = 0, this._model.isFastRefresh || this._showSpinner())
                    })), this._model.loadingStart.subscribe(null, (() => this.resetRefreshCounter(!0))), this._model.loadingComplete.subscribe(null, (() => {
                        n && this._bridge.standalone && 0 !== i && Hi(document).scrollTop() !== i ? (n = !1, Hi(document).scrollTop(i), i = 0) : this._bridge.standalone && this._isScrollBottom() && Hi(document).scrollTop(Hi(document).scrollTop() / 2), this._hideSpinner(), this.resetRefreshCounter()
                    })), this._model.eodRestriction.subscribe((() => this.updateIntervalButton()), {
                        callWithLast: !0
                    }), window.loginStateChange && window.loginStateChange.subscribe(null, (() => {
                        if (this.resetRefreshCounter(), "forex" === this._model.screener_type) {
                            const e = this._model.selectedGroups;
                            Xe.sector.value = Array.isArray(e) && e[0] === h.t(null, void 0, o(882675)) ? null : e, this._$groupSelectButton && (this._$groupSelectButton.empty(), this.updateGroupsButton(this._$groupSelectButton, e))
                        }
                    })), this._bridge.standalone && Hi(window).on("scroll", (() => {
                        Hi(".js-dropdown-toggle.i-opened").trigger("resetPosition")
                    }));
                    const l = (0, jt.default)((() => {
                            this._tempBusy = !1
                        }), 250),
                        s = () => {
                            this._tempBusy || (this._tempBusy = !0), l()
                        };
                    this._bridge.standalone && Hi(window).on("scroll", s), Hi(window).on("resize", s), this.widthChange.subscribe(this, s), this._bridge.standalone || this._model.loadingComplete.subscribe(null, (() => {
                        this.isEndReached() ? (this.$content.addClass("tv-screener__content-pane--fully-loaded"),
                            this._table.$element.css("margin-bottom", -this._contentPadding)) : (this.$content.removeClass("tv-screener__content-pane--fully-loaded"), this._table.$element.css("margin-bottom", ""))
                    })), TradingView.onChartPage && Io.subscribe("screener.selected_type_on_chart", (e => {
                        this._model.changeScreenerType(e).then((() => {
                            this._lastSetId = null, this._popups.setMarketsList((0, p.getMarketsByScreenerType)(this._model.screener_type)), "forex" === this._model.screener_type ? this._$groupSelect.removeClass("i-hidden") : this._$groupSelect.addClass("i-hidden"), this.updateIntervalButton(this._$selectIntervalButton, this._model.selectedIntervalId), this._popups.updateRefreshIntervalsPopupContent()
                        })).then((() => this.updateMarketButton())).catch((e => {
                            e && Xi.logError(e)
                        }))
                    }))
                }
                getSelectedSymbols() {
                    return this._selectableList ? this._selectableList.getSelectedKeys() : []
                }
                getFocusedSymbol() {
                    if (this._selectableList) return this._selectableList.getFocusedKey()
                }
                registerHooksHandlers(e) {
                    this._lifecycle.registerHandlers(e)
                }
                _isScrollBottom() {
                    return Hi(window).scrollTop() + Hi(window).height() === Hi(document).height()
                }
                _initSelectableList() {
                    this._selectableList = (0, Ut.createSelectableList)({
                        list: this.$content.get(0),
                        listItemClass: "tv-screener-table__result-row",
                        selectedListItemClass: "tv-screener-table__result-row--selected",
                        focusedListItemClass: "tv-screener-table__result-row--focused",
                        onNavigate: this._onSymbolsNavigate.bind(this),
                        onConfirm: this._onSymbolConfirm.bind(this),
                        getNodeKey: e => e.dataset.symbol
                    })
                }
                _getThContent(e, t) {
                    t || (t = Xe[e]);
                    const r = wr(e, t) ? Hi(`<div class="tv-screener-table__head-wrap js-head-wrap apply-common-tooltip common-tooltip-fixed" title="${t.title}" data-field="${e}">`) : Hi(`<div class="tv-screener-table__head-wrap js-head-wrap" data-field="${e}">`);
                    t.disableHeaderControl && r.addClass("tv-screener-table__head-wrap--disable-interaction");
                    const i = Hi('<div class="tv-screener-table__head-left js-head-left"></div>').appendTo(r),
                        n = Hi('<div class="tv-screener-table__head-left--text"></div>').appendTo(i),
                        l = Hi(`<div class="js-head-title">${t.shortTitle||t.title}</div>`).appendTo(n);
                    e === this._model.searchField && i.addClass(!Xe.description.disabled && Xe.description.checked ? "tv-screener-table__head-left--name-col" : this._onWidget ? "tv-screener-table__head-left--widget-name-col-without-description" : "tv-screener-table__head-left--name-col-without-description");
                    const s = Hi(`<span class="tv-screener-table__sort js-table-sort ${this._model._sortField.value()===e?`tv-screener-table__sort--${this._model._sortDirection.value()}`:""}">${"asc"===this._model._sortDirection.value()?en:tn}</span>`);
                    if (e === this._model.searchField) {
                        let e;
                        e = this._totalCount ? this._bridge.hide_load_more && this._bridge.page_size && this._totalCount >= this._bridge.page_size ? h.t(null, {
                                plural: "{number} matches",
                                count: this._bridge.page_size
                            }, o(646182)).format({
                                number: this._bridge.page_size
                            }) : h.t(null, {
                                plural: "{number} matches",
                                count: this._totalCount
                            }, o(646182)).format({
                                number: this._totalCount
                            }) : h.t(null, void 0, o(681982)), Hi(`<div class="js-field-total tv-screener-table__field-value--total">${e}</div>`).appendTo(i),
                            this._onWidget || Hi(ln).appendTo(i)
                    }
                    let a = !1;
                    if (t.control && !this._bridge.hide_controls) {
                        const t = Hi(`<i data-field="${e}" class="js-filter-button tv-screener-table__filter-button">${o(630001)}</i>`);
                        t.appendTo(r);
                        if (this.fieldValueString(e)) {
                            t.addClass("tv-screener-table__filter-button--active");
                            const o = Hi(`<span class="js-field-value tv-screener-table__field-value apply-overflow-tooltip${"name"===e?" tv-screener-table__field-value--name":""}">${this.fieldValueString(e)}</span>`);
                            i.append(o), a = !0
                        }
                    }
                    return s.appendTo(r), l.addClass(a ? "tv-screener-table__head-left--title-two-lines" : "tv-screener-table__head-left--title-three-lines"), r
                }
                _updateTableSortField() {
                    const e = this._model._sortField.value(),
                        t = this._model._sortDirection.value();
                    this._table.updateSortField(e, t)
                }
                setFieldActive(e, t, o) {
                    this._dialog.$filtersPopup && (o || (o = this._dialog.$filtersPopup.find(`.js-filter-field-${e.replace(/\W/g,"")}`)), o && o.size() && o.toggleClass("tv-screener-dialog__filter-field--active", t))
                }
                _resetSearchCount() {
                    const e = this._getThContent(this._model.searchField).find(".js-field-total").text();
                    this._table.setSearchText(e)
                }
                _resetField(e) {
                    this.setFieldActive(e, this._model.fieldActive(e));
                    const t = this._getThContent(e);
                    if ("name" === e && this._lifecycle.beforeAppendSymbolsHeader(t.get(0)), this._table.setThContent(e, t), !this._dialog.$filtersPopup && this.$inplaceEditor && e === this._inplaceEditorField) {
                        const t = !this._isFilterValueEmpty(e),
                            o = this.$inplaceEditor.find(".js-reset"),
                            r = this.$inplaceEditor.find(".js-wrap");
                        t ? (o.removeClass("i-hidden"), r.removeClass("tv-screener-inplace-editor__filter-without-reset"), this.$inplaceEditor.removeClass("tv-screener-inplace-editor__without-reset")) : (o.addClass("i-hidden"), r.addClass("tv-screener-inplace-editor__filter-without-reset"), this.$inplaceEditor.addClass("tv-screener-inplace-editor__without-reset"))
                    }
                }
                _setupStickyHeader() {
                    if (this._disableStickyHeader) return;
                    const e = this._table.$stickyHeader;
                    e.insertBefore(this.$content);
                    const t = Hi('<span class="tv-screener-sticky-header-wrapper__right-substrate"></span>').prependTo(this.$content);
                    let i = Math.round(this.$toolbar.outerHeight());
                    if (new ResizeObserver((() => this.onResizeToolbar())).observe(this.$toolbar[0]), (0, kr.isMarketPage)(this._bridge)) Ar(this);
                    else if (this._bridge.standalone) {
                        const o = 148;
                        let r;
                        this.$toolbar.toggleClass("tv-screener-toolbar--standalone_sticky", !0).css({
                            top: o
                        }), this._bridge.$body.css({
                            "padding-top": i
                        }), e.css({
                            top: i
                        });
                        const n = (r, n) => {
                                n || (n = Hi(document).scrollTop()), this._bridge.$body.css({
                                    "padding-top": i
                                }), this.$toolbar.css({
                                    top: r ? 0 : o - n
                                }), e.css({
                                    top: i
                                }), t.css({
                                    top: r ? i : 0
                                })
                            },
                            l = e => Hi(document).scrollTop() - (this.$content.offset().top - e) > 0;
                        Hi(document).on("scroll", (() => {
                            i = Math.round(this.$toolbar.outerHeight());
                            const o = Hi(document).scrollTop(),
                                s = Hi(document).scrollLeft();
                            let a;
                            this._onWidget || (a = l(i), n(a, o), this._$mainContainer.css("top", -o)), e.toggleClass("tv-screener-sticky-header-wrapper--standalone_sticky", a);
                            const c = (0, eo.isRtl)() ? document.body.clientWidth - this.$content[0].getBoundingClientRect().right : -s;
                            e.css({
                                [(0, eo.isRtl)() ? "right" : "left"]: a ? c : "auto"
                            }), t.toggleClass("tv-screener-sticky-header-wrapper__right-substrate--standalone_sticky", a), r !== a && this.updateToolbarButtons(), r = a, this.$bottomLoadingScreen.css({
                                left: s
                            })
                        })), Hi(window).on("resize", (() => {
                            this.fixStandaloneWidth(), i = Math.round(this.$toolbar.outerHeight());
                            const e = l(i);
                            n(e), this.onResizeToolbar()
                        })), this.fixStandaloneWidth(), this._table.afterFixCols.subscribe(null, (() => {
                            this.fixStandaloneHorizontalScroll()
                        }))
                    } else {
                        this._bridge.$body.css({
                            overflow: "hidden"
                        });
                        let o = !1,
                            i = !1;
                        this.onResizeToolbar();
                        const n = () => {
                            const o = Math.round(e.outerHeight());
                            t.css({
                                top: -o
                            }), this.$content.css({
                                top: o
                            }), this._table.$element.css({
                                top: -o,
                                position: "relative"
                            })
                        };
                        (TradingView.onChartPage || this._onWidget) && n(), this.$content.on("scroll", (() => {
                            (0, r.hide)(), Ro.PopupColorSelector.hide(), (0, eo.isRtl)() ? e.css("right", -(this.$content[0].scrollWidth - this.$content[0].clientWidth - (0, eo.getLTRScrollLeft)(this.$content[0]))) : e.css("left", -this.$content.scrollLeft()), this._onWidget && this._bridge.hide_controls && e.css({
                                top: 0
                            })
                        })), TradingView.onChartPage && Hi(document).on("scroll", (() => {
                            window.innerWidth <= Vt.breakpoints.tablet && (o = this.$content.get(0).getBoundingClientRect().top < 0), e.toggleClass("tv-screener-sticky-header-wrapper--standalone_sticky", o), i !== o && e.css({
                                left: o ? -this.$content.scrollLeft() : 0
                            }), i = o
                        }))
                    }
                    this._bridge.hide_controls || (this.$headerFieldsButton = Hi(`<div class="tv-screener-sticky-header-wrapper__fields-button apply-common-tooltip common-tooltip-vertical common-tooltip-otl" title="${h.t(null,void 0,o(156194))}">\n\t\t\t\t${o(407499)}\n\t\t\t</div>`).appendTo(e), this.$headerFieldsButton.attr({
                        "data-name": "header_fields-button"
                    }), this._popups.setFieldsPopup(this.$headerFieldsButton, "tv-screener-sticky-header-wrapper__fields-button-wrap", "tv-dropdown__body--position_right")), this._model.loadingComplete.subscribe(null, (() => {
                        t.show()
                    }), !0)
                }
                _showSpinner(e = this.$loadingScreen) {
                    e.removeClass("js-hidden"), clearTimeout(this._spinnerTimeoutId), this._spinner || (this._spinnerTimeoutId = setTimeout((() => {
                        this._spinner = (new Po.Spinner).spin(e.get(0))
                    }), 100))
                }
                _hideSpinner() {
                    this.$loadingScreen.addClass("js-hidden"), this.$bottomLoadingScreen.addClass("js-hidden"), clearTimeout(this._spinnerTimeoutId), this._spinner && (this._spinner.stop(), delete this._spinner)
                }
                _getResizerBridgeWidth() {
                    return window.widgetbar ? (0, yr.getWidgetBarPadding)(window.widgetbar.resizerBridge.width.value()) : 0
                }
                fixStandaloneWidth() {
                    if (this._bridge.standalone) {
                        this._bridge.$body.css({
                            "padding-right": "",
                            "padding-left": ""
                        });
                        const e = this._getResizerBridgeWidth(),
                            t = (0, eo.isRtl)() ? "padding-left" : "padding-right";
                        this.$toolbar.width(Hi(window).width() - e), this._$mainHeader.css({
                            [t]: e
                        }), this.updateToolbarButtons(), this._table && this._table._$emptyMessage && !(0, kr.isMarketPage)(this._model._bridge) && this._table._$emptyMessage.css({
                            width: `calc(100% - ${e}px`
                        }), this.widthChange.fire()
                    }
                }
                fixStandaloneHorizontalScroll() {
                    if (this._bridge.standalone) {
                        const e = this._getResizerBridgeWidth(),
                            t = this._table.$element.width() + ((0, eo.isRtl)() ? 0 : e),
                            o = Hi(window).width() < t,
                            r = (0,
                                eo.isRtl)() ? "padding-left" : "padding-right";
                        this._bridge.$body.css({
                            [r]: o ? t : ""
                        }), this.$toolbar.width(Hi(window).width() - e), this.updateToolbarButtons()
                    }
                }
                prepareLayout() {
                    this._bridge.$body.addClass("tv-screener" + (this._bridge.standalone ? " tv-screener--standalone" : "")), this.$loadingScreen = Hi(`<div class="tv-screener__loading-screen${this._bridge.standalone&&!this._bridge.table_loading_screen?" tv-screener__loading-screen--standalone":""}">`).appendTo(this._bridge.$body), this.$toolbar = Hi(`<div class="tv-screener-toolbar${this._bridge.standalone?" tv-screener-toolbar--standalone":""} ${this._disableStickyHeader?"tv-screener-toolbar--markets":""}">`).appendTo(this._bridge.$body), this.$toolbar.on("contextmenu", (function(e) {
                        e.preventDefault()
                    })), Hi(".tv-screener__content-pane").remove(), this.$content = Hi('<div class="tv-screener__content-pane" tabindex="100">').data({
                        localScroll: !this._bridge.standalone
                    }).appendTo(this._bridge.$body), this.$content.on("contextmenu", (function(e) {
                        e.target.classList.contains("tv-screener__content-pane") && e.preventDefault()
                    })), this.$bottomLoadingScreen = Hi('<div class="tv-screener__bottom-loading-screen">').appendTo(this._bridge.$body), this._$mainContainer = Hi(".tv-screener__standalone-main-container"), this._$mainHeader = this._$mainContainer.find(".tv-header"), this._onWidget || (this.$refreshButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--with-options tv-screener-toolbar__button--refresh apply-common-tooltip common-tooltip-fixed" title="${h.t(null,void 0,o(110430))}"></div>`).attr({
                        "data-name": "screener-refresh",
                        "data-role": "button"
                    }).append(Hi(o(820713)).attr({
                        class: "tv-screener-toolbar__button-icon tv-screener-toolbar__button-icon--standalone-refresh",
                        width: "18",
                        height: "18"
                    })).appendTo(this.$toolbar), this.$refreshCounter = Hi('<span class="tv-screener-toolbar__refresh-counter">').text("00:00").appendTo(this.$refreshButton), this.$refreshIntervalButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--options tv-screener-toolbar__button--space_right apply-common-tooltip common-tooltip-fixed" title="${h.t(null,void 0,o(754010))}"></div>`).attr({
                        "data-name": "screener-refresh-interval",
                        "data-role": "button"
                    }).append(Hi(o(407499)).attr({
                        width: 3,
                        height: 13,
                        class: "tv-screener-toolbar__button-icon",
                        style: "top: -1px"
                    })).appendTo(this.$toolbar));
                    const e = this._model.currentFieldSetId(),
                        t = this._model.getFieldSetById(e);
                    this.$fieldSetsButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--animated\n\t\t\ttv-screener-toolbar__button--with-options tv-screener-toolbar__button--arrow-down\n\t\t\ttv-screener-toolbar__button--with-state apply-common-tooltip common-tooltip-fixed js-field-sets" title=" ${h.t(null,void 0,o(559798))}">\n\t\t\t\t${t?t.title:""}\n\t\t\t</div>`).attr({
                            "data-name": "screener-field-sets",
                            "data-role": "button",
                            "data-field-set": e
                        }).appendTo(this.$toolbar),
                        this.$fieldsButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--options\n\t\t\ttv-screener-toolbar__button--square apply-common-tooltip common-tooltip-fixed\n\t\t\ttv-screener-toolbar__button--space_right" title=" ${h.t(null,void 0,o(156194))}">`).attr({
                            "data-name": "screener-fields",
                            "data-role": "button"
                        }).append(Hi(o(944499)).attr({
                            class: "tv-screener-toolbar__button-icon"
                        })).appendTo(this.$toolbar), this.$favoritesBar = Hi('<div class="tv-screener-toolbar__favorites">').appendTo(this.$toolbar), this.$periodPicker = Hi('<div class="tv-screener-toolbar__period-picker">').appendTo(this.$toolbar);
                    const r = nn[this._model.screener_type];
                    r && (this._createSwitch(r), this.$toolbar.addClass("tv-screener-toolbar--one-line"));
                    const i = this._model.currentFilterSetId(),
                        n = this._model.getFilterSetById(i);
                    this.$filterSetsButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--with-options\n\t\t\ttv-screener-toolbar__button--arrow-down tv-screener-toolbar__button--with-state\n\t\t\tapply-common-tooltip common-tooltip-fixed js-filter-sets" title="${h.t(null,void 0,o(196428))}">`).attr({
                        "data-name": "screener-filter-sets",
                        "data-role": "button",
                        "data-filter-set": i
                    }).appendTo(this.$toolbar), this.$filterSetsButtonTitle = Hi(`<span>${n?n.title:""}</span>`).appendTo(this.$filterSetsButton), this.$filtersButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--options tv-screener-toolbar__button--filters apply-common-tooltip i-disabled common-tooltip-fixed" title="${h.t(null,void 0,o(54494))}">${h.t(null,void 0,o(846994))}</div>`).attr({
                        "data-name": "screener-filter",
                        "data-role": "button"
                    }).append(Hi(o(630001)).attr({
                        class: "tv-screener-toolbar__button-icon tv-screener-toolbar__button-icon--filters"
                    })).appendTo(this.$toolbar), this._model.loadingComplete.subscribe(null, (() => {
                        this.$filtersButton.removeClass("i-disabled")
                    }), !0);
                    const l = Hi('<div class="tv-screener-toolbar__filter-count-wrap">').on("click", (() => {
                        this.showActiveFilters(), (0, to.sendSnowPlowData)(new bo("filter_counter_button", this._getFiltersCounterValue()))
                    })).appendTo(this.$toolbar);
                    if (this.$filterCount = Hi(`<span class="tv-screener-toolbar__filter-count js-hidden apply-common-tooltip common-tooltip-vertical common-tooltip-otl" title="${h.t(null,void 0,o(200803))}">`).attr({
                            "data-name": "screener-filter-count",
                            "data-role": "button"
                        }).appendTo(l), this._table.$element.appendTo(this.$content), this.initHandlers(), this._bridge.selection_disabled || this._initSelectableList(), this._onWidget && this._bridge.hide_controls && (this._contentPadding = this.$content.innerHeight() - this.$content.height(), this.$content.css("height", `calc(100% - ${this._contentPadding}px)`), this.$toolbar.hide()), this._bridge.hide_controls)[this.$refreshButton, this.$refreshIntervalButton, this.$fieldSetsButton, this.$fieldsButton, this.$filterSetsButton, this.$filtersButton, this.$filterCount].forEach((e => {
                        e && e.hide()
                    })), this._onWidget && (this._bridge.$body.addClass("tv-screener--hidden-toolbar"),
                        this.$loadingScreen.addClass("tv-screener__loading-screen--hidden-toolbar"));
                    else {
                        this._onWidget || (this._$selectIntervalButton = this.addIntervalSelect({
                            $before: this.$filterSetsButton
                        }).attr({
                            "data-name": "screener-time-interval",
                            "data-role": "button"
                        }), this._$downloadButton = Hi(`<div class="tv-screener-toolbar__button tv-screener-toolbar__button--space_right tv-screener-toolbar__button--export apply-common-tooltip common-tooltip-fixed i-disabled" title="${h.t(null,void 0,o(301093))}"></div>`).attr({
                            "data-name": "screener-export-data",
                            "data-role": "button"
                        }).append(Hi(o(764162)).attr({
                            class: "tv-screener-toolbar__button-icon tv-screener-toolbar__button-icon--export"
                        })), this._$downloadButton.insertBefore(this._$selectIntervalButton), this._$downloadButton.on("click", (e => {
                            (0, qt.runOrGoPro)((() => {
                                this._$downloadButton.toggleClass("i-loading", !0), this._model.getDownloadData().then((e => {
                                    const [t, ...o] = this._table.columnsOrder, r = [t, "description", ...o];
                                    try {
                                        const t = function(e, t, o, r) {
                                                const i = new Map,
                                                    n = [];
                                                for (const e of t) n.push(Xe[e].title), i.set(e, cr(o, e));
                                                const l = [n];
                                                for (const t of e) {
                                                    const e = [];
                                                    for (const [n, l] of Array.from(i.entries())) {
                                                        const i = Xe[n],
                                                            s = t.d[l];
                                                        if (null === s) e.push("");
                                                        else if (lr.includes(n)) e.push((0, V.triesTranslateScreenerData)(s));
                                                        else if ("earnings_release_date" === n || "earnings_release_next_date" === n) {
                                                            const t = ct(i, r, !1);
                                                            e.push(t.format(s))
                                                        } else if (i.signalComputation) ar.includes(n) ? e.push(i.signalComputation(s).title) : e.push(s.toString());
                                                        else {
                                                            const r = i.additionalColumns ? i.additionalColumns.map((e => t.d[cr(o, e)])) : [];
                                                            if (i.mutateDisplayValue && !sr.includes(n)) e.push(i.mutateDisplayValue(s, ...r, n));
                                                            else if ("candlestick" === n && i.additionalColumns) {
                                                                const {
                                                                    additionalColumns: t
                                                                } = i, o = ur(r);
                                                                if (0 === o.length) e.push("");
                                                                else {
                                                                    const r = o.map((e => t[e])).map(hr).filter(Boolean).map((e => e.name)).join(", ");
                                                                    e.push(r)
                                                                }
                                                            } else e.push(s.toString())
                                                        }
                                                    }
                                                    l.push(e)
                                                }
                                                return l
                                            }(e.data, r, this._model.getRequestColumns(), this._model.screener_type),
                                            o = t.map(dr).join("\r\n"),
                                            i = gr.dateFormatFunctions["yyyy-MM-dd"](new Date, !0),
                                            n = `${this._model.markets.join("_")}_${i}.csv`;
                                        (0, Bo.saveTextFile)(n, o, "text/csv")
                                    } catch (e) {
                                        Xi.logError(e.toString())
                                    }
                                    this._$downloadButton.toggleClass("i-loading", !1), this._model.trackEvent("Export screener data")
                                }))
                            }), Qt.ProductFeaturesEnum.SCREENER_EXPORT_DATA, {
                                feature: "screenerExportData"
                            }), (0, to.sendSnowPlowData)(new vr)
                        })), this._model.loadingComplete.subscribe(null, (() => {
                            this._$downloadButton.removeClass("i-disabled")
                        }), !0));
                        const e = this.addMarketSelect({
                                $before: this.$filterSetsButton
                            }),
                            t = Hi('<div class="tv-screener-toolbar__market-count-wrap">').on("click", (() => {
                                this._showMarketsDialog()
                            }));
                        this.$marketCount = Hi(`<span class="tv-screener-toolbar__filter-count tv-screener-toolbar__filter-count--market-count js-hidden apply-common-tooltip common-tooltip-vertical common-tooltip-otl" title="${h.t(null,void 0,o(482673))}">`).attr({
                                "data-name": "screener-market-count",
                                "data-role": "button"
                            }).appendTo(t), Hi(e).after(t), this._$groupSelectButton = this.addGroupSelect({
                                $before: this.$filterSetsButton
                            }),
                            this._popups.setFieldsPopup(this.$fieldsButton, "tv-screener-toolbar__button-wrap"), this._popups.setFieldSetsPopup(this.$fieldSetsButton), this._popups.setFilterSetsPopup(this.$filterSetsButton), this._onWidget || this._popups.setRefreshIntervalsPopup(this.$refreshIntervalButton)
                    }
                    var s;
                    (s = this._model.timezone) && s !== H && (H = s), this._periodPicker ? (it(), this._selectedPeriodId = "today", this._setNewEarningsPeriod(this._selectedPeriodId), this.updatePeriodPicker(), this.$favoritesBar.hide(), Xe.earnings_release_next_date.onFilterChange = e => {
                        const t = this._periodPickerButtons.find((t => t.title === e));
                        this.changeEarningsPeriod(t ? t.id : "", !0)
                    }) : this.$periodPicker.hide(), this._showSpinner(), this.updateToolbarButtons(), this.onResizeToolbar()
                }
                onResizeToolbar() {
                    if (this._disableStickyHeader) return;
                    if (this._table.$stickyHeader.position().top < 0) return;
                    const e = Math.round(this.$toolbar.outerHeight());
                    (0, kr.isExternalWidget)(this._bridge) && this._bridge.hide_controls ? this._table.$stickyHeader.css({
                        top: 0
                    }) : this._table.$stickyHeader.css({
                        top: e
                    })
                }
                showMaintenance() {
                    this._bridge.$body.html(`<div class="tv-screener__maintenance">${h.t(null,void 0,o(673937))}</div>`)
                }
                initHandlers() {
                    this.$toolbar.on("hover", this.adjustToolbarWidth.bind(this)), this.$fieldSetsButton.on("transitionend", this.updateToolbarButtons.bind(this));
                    const e = e => {
                        const t = e.data("field");
                        if (!1 === Xe[t].sortableColumn) return;
                        const o = this._model._sortField.value(),
                            r = this._model._sortDirection.value();
                        Xe[t].disableHeaderControl || (o === t && this._model._sortDirection.setValue("asc" === r ? "desc" : "asc"), this._model._sortField.setValue(t), this._model.update())
                    };
                    if (u.mobiletouch) {
                        (new No).load().then((t => {
                            const o = new t(Hi(".tv-screener")[0], {
                                touchAction: "auto"
                            });
                            o.get("press").set({
                                time: 500
                            }), o.on("press", (e => {
                                const t = Hi(e.target).closest(".js-head-wrap");
                                if (t.length) {
                                    Ri({
                                        view: this,
                                        fieldKey: Hi(t).data("field"),
                                        e: e.srcEvent
                                    })
                                }
                                e.preventDefault()
                            })), o.on("tap", (t => {
                                if (Hi(t.target).closest(".js-search-input").length) return;
                                const o = Hi(t.target).closest(".js-head-wrap");
                                o.length && e(o)
                            }))
                        }))
                    } else Hi(".tv-screener").on("click", ".js-head-wrap", (t => {
                        const o = Hi(t.currentTarget);
                        e(o), t.stopPropagation()
                    })).on("contextmenu", ".js-head-wrap", (e => {
                        Ri({
                            view: this,
                            fieldKey: Hi(e.currentTarget).data("field"),
                            e
                        }), e.preventDefault()
                    })), Hi(".tv-screener").on("click", ".js-filter-button", (e => {
                        const t = Hi(e.currentTarget).closest("th"),
                            o = t.data("field");
                        this.showInplaceEditor(o, t), e.stopPropagation()
                    }));
                    Hi(".tv-screener").on("click", ".js-search-input", (e => {
                            e.stopPropagation()
                        })), Hi(".tv-screener").on("click", ".js-input-reset", (e => {
                            Hi(e.currentTarget).addClass("i-hidden"), Hi(".tv-screener").find(".js-search-input").val(""), Xe[this._model.searchField].searchValue = "", this._model.update(), e.stopPropagation()
                        })), Hi(".tv-screener").on("click", ".js-filter-button", (e => {
                            const t = Hi(e.currentTarget).closest("th"),
                                o = t.data("field");
                            this.showInplaceEditor(o, t), e.stopPropagation()
                        })), this._bridge.table_context_menu_disabled || this._initTableContextMenu(), this.$content.on("scrolltoend", (e => {
                            this._model.loading || this._model.update(null, !0)
                        })),
                        this.$refreshButton && this.$refreshButton.click((e => {
                            (0, _r.runOrSignIn)((() => {
                                this._model.loading || this.refresh(), (0, to.sendSnowPlowData)(new ho)
                            }), {
                                source: "Screener refresh button"
                            })
                        })), this.$filtersButton.click((() => {
                            this._dialog.showFiltersDialog(), (0, to.sendSnowPlowData)(new bo("filter_button", this._getFiltersCounterValue()))
                        })), zi.proSymbol.subscribe((e => {
                            const t = this.$content.find(`[data-symbol="${e}"]`).get(0);
                            this._setActiveElem(t), this._selectableList && (t ? this._selectableList.focusItem(t) : this._selectableList.clear())
                        })), this.$fieldSetsButton.on("click", (() => {
                            this._lastSetId = null
                        })), this.$toolbar.on("click", ".js-favorite-item", (e => {
                            const t = Hi(e.currentTarget).attr("data-set");
                            this._lastSetId !== t && (this._model.preventPrevScanRequest(), this.updateSetId(t, !1, this._bridge.hide_controls)), (0, to.sendSnowPlowData)(new ro("columnset_favorites_picker", t))
                        })), this.$toolbar.on("click", ".js-period-picker-item", (e => {
                            const t = Hi(e.currentTarget).attr("data-period");
                            this.changeEarningsPeriod(t)
                        })), Hi(window).resize((e => this.updateToolbarButtons())), this._bridge.width && this._bridge.width.subscribe((() => this.updateToolbarButtons())), this._bridge.visible && this._bridge.visible.subscribe((e => {
                            e && (this.updateToolbarButtons(), this.adjustToolbarWidth())
                        })), this.updateFavoritesToolbar()
                }
                _initTableContextMenu() {
                    this.$content.on("contextmenu", ".tv-screener-table__result-row", (e => {
                        const t = Hi(e.currentTarget).data("symbol");
                        this._selectableList && this._selectableList.focusItem(e.currentTarget),
                            function(e) {
                                const t = (0, Br.ticker)(e.symbol);
                                Ir({ ...e,
                                    shortName: t
                                }, Vr, Pr.Table)
                            }({
                                view: this,
                                symbol: t,
                                e
                            }), e.preventDefault()
                    }))
                }
                _onSymbolsNavigate(e) {
                    const t = e.cursor;
                    if (t) {
                        if (TradingView.onChartPage && this._setActiveElem(t), ["sector", "industry"].includes(this._model.screener_type)) return;
                        const e = t.dataset.symbol;
                        this._changeSymbol(e)
                    }
                }
                _changeSymbol(e) {
                    const t = zi.preventFeedBySymbol;
                    zi.setPreventFeedBySymbol(!0), zi.setSymbolAndLogInitiator(e, "screener"), zi.setPreventFeedBySymbol(t), this._model.trackEvent("Change symbol from table")
                }
                _setActiveElem(e) {
                    this._activeElem && this._activeElem.classList.remove("tv-screener-table__result-row--active"), e ? (e.classList.add("tv-screener-table__result-row--active"), this._activeElem = e) : this._activeElem = null
                }
                _onSymbolConfirm(e) {
                    e.items.forEach((t => {
                        const o = t.dataset.symbol;
                        o && this._lifecycle.afterSymbolConfirm(o, e.action)
                    }))
                }
                changeEarningsPeriod(e, t = !1) {
                    if (this._selectedPeriodId === e) return;
                    this._selectedPeriodId = e, this.updatePeriodPicker(), this._model.applyFieldSetContent(Ft);
                    "tomorrow" === e || "next_week" === e ? (Xe.earnings_per_share_fq.mutateDisplayValue = () => nt, Xe.eps_surprise_fq.mutateDisplayValue = () => nt, Xe.eps_surprise_percent_fq.mutateDisplayValue = () => nt, Xe.revenue_fq.mutateDisplayValue = () => nt) : at(), t || this._setNewEarningsPeriod(e, (() => {
                        this._resetField("earnings_release_next_date"), this._model.preventPrevScanRequest(), this._model.update()
                    }))
                }
                _setNewEarningsPeriod(e, t = () => {}) {
                    const o = Xe.earnings_release_next_date.sourceRange.find((t => t.key === e));
                    o && (Xe.earnings_release_next_date.value = o.name, t())
                }
                get totalCount() {
                    return this._totalCount
                }
                get itemsCount() {
                    return this._itemsCount
                }
                set itemsCount(e) {
                    this._itemsCount = +e
                }
                set lastSetId(e) {
                    this._lastSetId = e
                }
                get popups() {
                    return this._popups
                }
                isEndReached() {
                    return 0 === this._data.length || "number" == typeof this._totalCount && this._data.length >= this._totalCount
                }
                display(e, t, o) {
                    if (this._hideSpinner(), this._setFiltersCount(), this._setMarketsCount(), this.$filterSetsButton.toggleClass("tv-screener-toolbar__button--unsaved", this._model.isFilterSetChanged()), !e || e.error || !e.data && !e.symbols) "abort" !== o && (this.resetItems(), this._table.setColumnsMap(t), this._table.update([]), this._resetField("name"), "error" === o ? Xi.logError(e.responseText || o) : e && e.error && Xi.logError(e.error));
                    else {
                        let o = e.data || e.symbols;
                        for (let e = 0; e < o.length; ++e) o[e].f && (o[e].d = o[e].f);
                        if (void 0 === this._totalCount) this._bridge.table_style || this.fixStandaloneWidth(), this._table.setColumnsMap(t), this._table.update(o), this._data = o;
                        else {
                            const e = this._getInvalidatedFrom(o);
                            0 === e ? (this._data = o, this._table.setColumnsMap(t), this._table.update(o)) : (e > 0 ? (o = o.slice(e), this._data = this._data.slice(0, e), this._table.clearData(e)) : o = o.slice(this._data.length), this._data = this._data.concat(o), this._table.setColumnsMap(t), this._table.append(o))
                        }
                        setTimeout((() => this.highlightChanges()), 0), this._totalCount = e.totalCount, this._resetSearchCount(), this._model._initialSortField && (this._model._sortField.setValue(this._model._initialSortField, !0), this._model._sortDirection.setValue(this._model._initialSortDirection, !0), delete this._model._initialSortField, delete this._model._initialSortDirection)
                    }
                }
                _getInvalidatedFrom(e) {
                    for (let t = 0; t < this._data.length; ++t) {
                        if (!e[t] || this._data[t].s !== e[t].s || !e[t].d) return t;
                        for (let o = 0; o < this._data[t].d.length; ++o)
                            if (this._data[t].d[o] !== e[t].d[o]) return t
                    }
                    return -1
                }
                get table() {
                    return this._table
                }
                resetItems() {
                    delete this._totalCount, this._data = []
                }
                _getFiltersCounterValue() {
                    const e = this._model.currentFilterState();
                    return e.filters && Object.keys(e.filters).length || 0
                }
                _setFiltersCount() {
                    const e = this._getFiltersCounterValue();
                    this.$filterCount.text(`${e}`).toggleClass("js-hidden", !e)
                }
                _setMarketsCount() {
                    const e = this._model.markets.length;
                    this.$marketCount && this.$marketCount.text(`${e}`).toggleClass("js-hidden", 1 === e || this._model.isEntireWorld)
                }
                _concatFieldValues(e, t) {
                    var o = [];
                    return e.forEach((e => {
                        o.push(this._getFieldValueFromRangeTitles(e, t))
                    })), o.join(", ")
                }
                _getFieldValueFromRangeTitles(e, t, o = !1) {
                    return Xe[t].rangeTitles && Xe[t].rangeTitles[e] ? Xe[t].rangeTitles[e][o ? 1 : 0] : "string" != typeof e ? "" : e
                }
                fieldValueString(e) {
                    const t = Xe[e].value;
                    if (Be(t) || !1 === t) return "";
                    if ("select" === Xe[e].control) {
                        const r = h.t(null, {
                            plural: "{number} items",
                            count: t.length,
                            context: "combobox_input"
                        }, o(432121)).format({
                            number: t.length
                        });
                        return Array.isArray(t) ? `<span title="${this._concatFieldValues(t,e)}" class="apply-common-tooltip">${r}</span>` : this._getFieldValueFromRangeTitles(t, e, "dr" === t && "name" === e)
                    }
                    return "range" === Xe[e].control ? Array.isArray(t) ? this._rangeLeftValue(e) + " – " + this._rangeRightValue(e) : "" : "toggle" === Xe[e].control ? -1 !== e.toLowerCase().indexOf("high") ? h.t(null, void 0, o(980121)) : h.t(null, void 0, o(478104)) : "condition" !== Xe[e].control || Be(t.operator) || Be(t.value) ? "" : "in_range" === t.operator ? t.value[0] === t.value[1] ? Ki.equal + " " + t.value[0] : -1e100 === t.value[0] || this._isLessThenMin(t.value[0], e) ? Ki.less + " " + t.value[1] : 1e100 === t.value[1] || this._isGreaterThenMax(t.value[1], e) ? Ki.greater + " " + t.value[0] : this._rangeLeftValue(e) + " – " + this._rangeRightValue(e) : "not_in_range" === t.operator ? t.value[0] === t.value[1] ? Ki.nequal + " " + t.value[0] : -1e100 === t.value[0] || this._isLessThenMin(t.value[0], e) ? Ki.greater + " " + t.value[1] : 1e100 === t.value[1] || this._isGreaterThenMax(t.value[1], e) ? Ki.less + " " + t.value[0] : `${Ki.not_in_range} ${this._rangeLeftValue(e)} – ${this._rangeRightValue(e)}` : Ki[t.operator] + " " + ("number" == typeof t.value ? t.value : Xe[t.value].title)
                }
                updateToolbarButtons() {
                    this._bridge.period_picker ? this.updatePeriodPicker() : this._bridge.originalStandalone && this.updateOldFavoritesToolbar()
                }
                updateOldFavoritesToolbar() {
                    this.$hiddenFavoritesButtonWrap && this.$hiddenFavoritesButtonWrap.hide(), this.$favoritesBar.find(".js-favorite-item").remove();
                    let e = 0;
                    this.hiddenFavorites = [];
                    const t = this.$favoritesBar.width(),
                        r = "forex" !== this._model.screener_type || this._bridge.hide_controls ? 40 : 160,
                        i = e => e === this._model.currentFieldSetId();
                    if (this._model.favoriteFieldSets) {
                        let o = null;
                        for (let n = 0; n < this._model.favoriteFieldSets.length; ++n) {
                            const l = this._model.favoriteFieldSets[n],
                                s = this._model.getFieldSetById(l);
                            if (!s) return;
                            const a = Hi(`<div class="tv-screener-toolbar__favorites-item js-favorite-item" data-set="${s.id}">\n\t\t\t\t\t${(0,Do.htmlEscape)(s.title)}\n\t\t\t\t</div>`).toggleClass("tv-screener-toolbar__favorites-item--active", i(s.id));
                            o ? a.insertAfter(o) : a.prependTo(this.$favoritesBar);
                            let c = a.outerWidth();
                            a[0].scrollWidth > c && a.addClass("apply-common-tooltip").attr("title", s.title), c += 9, e += c, e + r > t ? (e -= c, a.remove(), this.hiddenFavorites.push({
                                id: s.id,
                                title: s.title
                            })) : o = a
                        }
                    }
                    if (this.hiddenFavorites.length) {
                        if (this.hiddenFavorites.length === this._model.favoriteFieldSets.length && this.$hiddenFavoritesButtonWrap) return void this.$hiddenFavoritesButtonWrap.hide();
                        if (this.$hiddenFavoritesButtonWrap) this.$hiddenFavoritesButtonWrap.trigger("resetContent").show();
                        else {
                            const e = Hi(`<div class="tv-screener-toolbar__favorites-item tv-screener-toolbar__favorites-more apply-common-tooltip common-tooltip-fixed" title="${h.t(null,void 0,o(679584))}">`).appendTo(this.$favoritesBar);
                            this.$hiddenFavoritesButtonWrap = this._popups.setHiddenFavoritesPopup(e, (() => this.hiddenFavorites), i, (e => this.updateSetId(e, !1, this._bridge.hide_controls)))
                        }
                    }
                }
                updateSetId(e, t, o) {
                    this._lastSetId = e, this._model.applyFieldSet(e, t, o)
                }
                updateNewFavoritesToolbar() {
                    if (!this._model.favoriteFieldSets) return;
                    const e = {
                        items: this._model.favoriteFieldSets.map((e => ({
                            title: this._model.getFieldSetById(e).title
                        }))),
                        activeItem: this._model.favoriteFieldSets.indexOf(this._model.currentFieldSetId()),
                        onSelect: e => {
                            const t = this._model.favoriteFieldSets[e];
                            this._lastSetId !== t && (this._model.preventPrevScanRequest(), this.updateSetId(t, !1, this._bridge.hide_controls))
                        },
                        className: "tv-screener-toolbar__no-scroll-choicer-react-root",
                        selectedItemClassName: "tv-screener-toolbar__no-scroll-choicer-react-root-dropdown-item--selected"
                    };
                    nr(this.$favoritesBar.get(0), e)
                }
                updateFavoritesToolbar() {
                    this._onWidget || (this._bridge.originalStandalone ? this.updateOldFavoritesToolbar() : this.updateNewFavoritesToolbar())
                }
                updatePeriodPicker() {
                    const e = {
                        items: this._periodPickerButtons.map((e => ({
                            title: e.title
                        }))),
                        activeItem: this._periodPickerButtons.findIndex((e => e.id === this._selectedPeriodId)),
                        onSelect: e => {
                            const t = this._periodPickerButtons[e].id;
                            this.changeEarningsPeriod(t)
                        },
                        className: "tv-screener-toolbar__no-scroll-choicer-react-root",
                        selectedItemClassName: "tv-screener-toolbar__no-scroll-choicer-react-root-dropdown-item--selected"
                    };
                    nr(this.$periodPicker.get(0), e)
                }
                _getWatchlist() {
                    if (window.widgetbar) {
                        const t = window.widgetbar.setPage("base");
                        let o;
                        for (var e = 0; e < t.widgets.length; e++)
                            if ("watchlist" === t.widgets[e].type) {
                                o = t.widgets[e].widgetObject;
                                break
                            }
                        return o
                    }
                    return null
                }
                adjustToolbarWidth(e) {
                    const t = this.$fieldSetsButton[0].getBoundingClientRect();
                    if (e && "mouseenter" === e.type) this.$fieldSetsButton.css("width", t.width);
                    else {
                        this.$fieldSetsButton.css("width", "auto");
                        const e = this.$fieldSetsButton[0].getBoundingClientRect();
                        this.$fieldSetsButton.css("width", t.width), this.$fieldSetsButton[0].offsetWidth, this.$fieldSetsButton.css("width", e.width)
                    }
                }
                initFilterHandlers(e) {
                    const t = function() {
                            const e = {},
                                t = ao.UserActionState.Type;
                            return (o, r, i, n) => {
                                let l = i;
                                e.hasOwnProperty(o) && (e[o].state === t && (l = t), clearTimeout(e[o].sender), i === ao.UserActionState.Click && !1 === r) || (e[o] = {
                                    state: l,
                                    sender: setTimeout((() => (0, to.sendSnowPlowData)(new xo(r.toString(), i, o, n))), 1e4)
                                })
                            }
                        }(),
                        o = (e, t) => t.reduce(((t, o) => (o === e && (o -= 1), t += Math.floor(o / e / (1 / 4)))), "");
                    e.off("change.op").on("change.op", "select.js-filter-operator", (o => {
                        const r = Hi(o.target),
                            i = r.attr("name");
                        Xe[i].value || (Xe[i].value = {}), Xe[i].value.operator = r.val(), this._resetField(i), this._model.update();
                        const {
                            operator: n
                        } = Xe[i].value, l = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns";
                        t(i, n, ao.UserActionState.Click, l)
                    })), e.off("change.op-val").on("change.op-val", "select.js-filter-operator-value", (o => {
                        const r = Hi(o.target),
                            {
                                value: i
                            } = o.target,
                            n = r.attr("name");
                        Xe[n].value || (Xe[n].value = {}), Xe[n].value.value = r.val(), this._resetField(n), this._model.update();
                        let {
                            operator: l
                        } = Xe[n].value;
                        const s = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns";
                        "" !== i && (l += "." + i), t(n, l, ao.UserActionState.Click, s)
                    })), e.off("update.op-arb-val").on("update.op-arb-val", "input.js-filter-operator-arb-value", (o => {
                        const r = Hi(o.target),
                            i = r.attr("name");
                        Xe[i].value || (Xe[i].value = {});
                        let n = +r.val();
                        isFinite(n) && !Be(r.val()) || (n = null), Xe[i].value.value = n, this._resetField(i), this._model.update();
                        const {
                            operator: l
                        } = Xe[i].value, s = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns";
                        t(i, l, ao.UserActionState.Click, s)
                    }));
                    const r = e.find("input.js-filter-operator-between-left"),
                        i = e.find("input.js-filter-operator-between-right"),
                        n = e => {
                            const t = Hi(e.target).attr("name");
                            Xe[t].value || (Xe[t].value = {});
                            let o = +r.val();
                            (!isFinite(o) || Be(r.val()) || this._isLessThenMin(o, t) || this._isGreaterThenMax(o, t)) && (o = -1e100);
                            let n = +i.val();
                            if ((!isFinite(n) || Be(i.val()) || this._isLessThenMin(n, t) || this._isGreaterThenMax(n, t)) && (n = 1e100), o > n) {
                                const e = o;
                                o = n, n = e
                            }
                            Xe[t].value.value = [o, n], -1e100 === Xe[t].value.value[0] && 1e100 === Xe[t].value.value[1] && (Xe[t].value.value = ""), this._resetField(t), this._model.update()
                        };
                    e.off("update.op-between-left-val").on("update.op-between-left-val", "input.js-filter-operator-between-left", n), e.off("update.op-between-right-val").on("update.op-between-right-val", "input.js-filter-operator-between-right", n), e.off("change.toggle-val").on("change.toggle-val", "input.js-filter-toggle", (o => {
                        const r = Hi(o.target),
                            i = r.attr("name");
                        Xe[i].value = r.prop("checked"), this._resetField(i), this._model.update();
                        const n = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns";
                        t(i, r.prop("checked"), ao.UserActionState.Click, n)
                    })), e.off("click.reset").on("click.reset", ".js-reset", (e => {
                        const t = Hi(e.currentTarget).data("field");
                        this.resetFilter(t)
                    }));
                    let l = "";
                    e.off("keydown.filterInput").on("keydown.filterInput", "input:not(.js-search-input):not(.js-filter-operator-arb-value)", (e => {
                        const t = Hi(e.currentTarget);
                        l = t.val()
                    })), e.off("keyup.filterInput").on("keyup.filterInput", "input:not(.js-search-input):not(.js-filter-operator-arb-value)", (r => {
                        const i = Hi(r.currentTarget),
                            n = i.data("field"),
                            s = i.data("bound");
                        if (void 0 === n || void 0 === s || l === i.val()) return;
                        const a = [this.parseRangeValue(n, i.val(), s), Xe[n].value ? Xe[n].value[1 - s] : Xe[n].range[1 - s]].sort(this._model.numericSorter),
                            c = this.approximateSliderValues(n, a);
                        if (e.find(`.tv-slider[data-field="${n}"]`).slider("values", c), Xe[n].value = a, this._resetField(n), this._model.update(), Xe[n].values) {
                            const r = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns",
                                i = o(Xe[n].values.length + 1, c);
                            t(n, i, ao.UserActionState.Type, r)
                        }
                    }));
                    e.find(".tv-slider").off("slidechange").on("slidechange", ((e, t) => {
                        const o = Hi(e.currentTarget).data("field");
                        Xe[o].values ? 0 === t.values[0] && t.values[1] === Xe[o].values.length + 1 ? Xe[o].value = null : Xe[o].value = [0 === t.values[0] ? -1e100 : parseInt(Xe[o].values[t.values[0] - 1], 10), t.values[1] === Xe[o].values.length + 1 ? 1e100 : parseInt(Xe[o].values[t.values[1] - 1], 10)] : t.values[0] === Xe[o].range[0] && t.values[1] === Xe[o].range[1] ? Xe[o].value = null : Xe[o].value = t.values, this._resetField(o), this._model.update()
                    })).off("slide").on("slide", ((e, t) => {
                        const o = Hi(e.currentTarget),
                            r = o.data("field");
                        let i = t.values[0],
                            n = t.values[1];
                        if (i === n) return !1;
                        Xe[r].values && (i = 0 === t.values[0] ? this._rangeMinValue(r) : ct(Xe[r], this._model.screener_type).format(Xe[r].values[t.values[0] - 1]), n = t.values[1] === Xe[r].values.length + 1 ? this._rangeMaxValue(r) : ct(Xe[r], this._model.screener_type).format(Xe[r].values[t.values[1] - 1])),
                            t.value === t.values[0] ? o.find(".tv-slider__label--left").val(i) : (t.value === t.values[1] || o.find(".tv-slider__label--left").val(i), o.find(".tv-slider__label--right").val(n))
                    })).on("slidechange", ((r, i) => {
                        const n = Hi(r.currentTarget).data("field");
                        if (Xe[n].values) {
                            const r = e.hasClass("tv-screener-dialog__filter-field") ? "filter_dialog" : "columns",
                                l = o(Xe[n].values.length + 1, i.values);
                            t(n, l, ao.UserActionState.Slide, r)
                        }
                    }))
                }
                parseRangeValue(e, t, o) {
                    if (-1 !== t.indexOf("<")) return Xe[e].range[0];
                    if (-1 !== t.indexOf(">")) return Xe[e].range[1];
                    t = t.replace(/%/g, "");
                    let r = ct(Xe[e], this._model.screener_type).parse(t);
                    if (!r.res) return Xe[e].range[o];
                    const i = r.value || 0 === r.value ? r.value : r.price;
                    return r = Math.min(Xe[e].range[1], Math.max(Xe[e].range[0], i)), r
                }
                approximateSliderValues(e, t) {
                    const o = [0, 0],
                        r = [].concat(-1e100, Xe[e].values, 1e100);
                    for (let e = 0; e < 2; e++)
                        for (let i = 0; i < r.length; i++) Math.abs(t[e] - r[i]) < Math.abs(t[e] - r[o[e]]) && (o[e] = i);
                    return o
                }
                updateFilterSearch() {
                    const e = this._dialog.$fieldSearchInput.val().trim().replace(/^,\s*|\s*,$/, "").toLowerCase().split(/\s*,\s*/);
                    this._dialog.$filtersPopup.find(".js-filter-field").removeClass("js-found");
                    const t = this._dialog.$filtersPopup.find(".js-filters-wrap").get(0);
                    e.forEach((e => {
                        let o = !1;
                        for (const r in Xe) {
                            const i = Array.from(t.querySelectorAll(`.js-filter-field-${r.replace(/\W/g,"")}:not(.js-found)`)),
                                n = pt(Xe[r]),
                                l = -1 !== r.toLowerCase().indexOf(e) || Boolean(n) && -1 !== n.toLowerCase().indexOf(e);
                            l && (o = !0), i.forEach((e => {
                                e.classList.toggle("js-hidden", !l), e.classList.toggle("js-found", l)
                            }))
                        }
                        o || 0 === e.length || (0, to.sendSnowPlowData)(new Co(e))
                    }))
                }
                showActiveFilters() {
                    if (this._dialog.$filtersPopup) return;
                    const e = this._dialog._getActiveFilters();
                    this._dialog.showFiltersDialog(!0).then((() => {
                        this._dialog.$dialogContainer.find(".js-search-input").val(e.join(", ")), this.updateFilterSearch()
                    }))
                }
                resetAllFilters() {
                    this._resetAllFilters = !0;
                    for (const e in Xe) this._isFilterValueEmpty(e) || this.resetFilter(e);
                    this._dialog.$dialogContainer.find(".js-search-input").val(""), this.updateFilterSearch(), this._resetAllFilters = !1
                }
                resetFilter(e) {
                    if (!Xe[e].value || !1 === Xe[e].resettableFilter) return;
                    Xe[e].value = null;
                    const t = this._dialog.$filtersPopup || this.$inplaceEditor;
                    if (t)
                        if ("select" === Xe[e].control) t.find(`.js-filter-field-${e.replace(/\W/g,"")}`).trigger("reset");
                        else if ("condition" === Xe[e].control) t.find(`[name="${e}"]`).val("").trigger("change");
                    else if ("toggle" === Xe[e].control) t.find(`[name="${e}"]`).prop("checked", !1);
                    else if ("range" === Xe[e].control) {
                        let o = Xe[e].range;
                        Xe[e].values && (o = [0, Xe[e].values.length + 1]), t.find(`.ui-slider[data-field="${e}"]`).slider("values", o).trigger("slide", {
                            values: o
                        })
                    }
                    this._resetField(e), this._model.update()
                }
                _rangeLeftValue(e) {
                    let t = Xe[e].value;
                    return "in_range" !== t.operator && "not_in_range" !== t.operator || (t = t.value), this._isLessThenMin(t[0], e) ? this._rangeMinValue(e) : ct(Xe[e], this._model.screener_type).format(t[0])
                }
                _rangeRightValue(e) {
                    let t = Xe[e].value;
                    return "in_range" !== t.operator && "not_in_range" !== t.operator || (t = t.value),
                        this._isGreaterThenMax(t[1], e) ? this._rangeMaxValue(e) : ct(Xe[e], this._model.screener_type).format(t[1])
                }
                _isGreaterThenMax(e, t) {
                    return Xe[t].range && e >= Xe[t].range[1]
                }
                _isLessThenMin(e, t) {
                    return Xe[t].range && e <= Xe[t].range[0]
                }
                _rangeMinValue(e) {
                    return "<" + ct(Xe[e], this._model.screener_type).format(Xe[e].values[0])
                }
                _rangeMaxValue(e) {
                    return ">" + ct(Xe[e], this._model.screener_type).format(Xe[e].values[Xe[e].values.length - 1])
                }
                _highlightActiveItems(e) {
                    if (!e.find(".js-filter-checkbox:checked").size()) return e.find(".tv-control-select__option-wrap").removeClass("i-active"), void e.find(".js-item-wrap-any .tv-control-select__option-wrap").addClass("i-active");
                    e.find(".js-filter-checkbox:checked, .js-filter-checkbox-any:checked").each((function() {
                        e.find(".tv-control-select__option-wrap").removeClass("i-active"), Hi(this).closest(".tv-control-select__option-wrap").addClass("i-active")
                    }))
                }
                _closeDropdown(e) {
                    e.tvDropdown("close"), this.$inplaceEditor && this.$inplaceEditor.focus()
                }
                _createMultiSelectItems(e, t, o, r, i) {
                    const n = (Xe[e].useDefaultRange ? Xe[e].defaultRange : Xe[e].range).slice().sort(((t, o) => {
                        if (!1 !== Xe[e].sortSelectedFirst) {
                            const r = Xe[e].value === t || Array.isArray(Xe[e].value) && ~Xe[e].value.indexOf(t),
                                i = Xe[e].value === o || Array.isArray(Xe[e].value) && ~Xe[e].value.indexOf(o);
                            if (r && !i) return -1;
                            if (i && !r) return 1
                        }
                        return !1 === Xe[e].sortable ? 0 : t > o ? 1 : -1
                    }));
                    for (let l = null === o ? 0 : -1; l < n.length; ++l) {
                        let s = -1 === l ? Qi : n[l];
                        const a = Hi(`<input type="checkbox" name="${s}" class="js-filter-checkbox${-1===l?"-any":""}"${Xe[e].value===s||Array.isArray(Xe[e].value)&&~Xe[e].value.indexOf(s)?"checked":""}>`); - 1 === l && (o = a), -1 === l && i && (s = i);
                        const c = Xe[e].rangeTitles,
                            d = c && c[s] && c[s][2],
                            u = this._getFieldValueFromRangeTitles(s, e);
                        let h;
                        h = d && !0 === d.nowrap ? `<span class="tv-control-checkbox__label--nowrap">${u}</span>` : "country" === e ? (0, pr.triesTranslateCountrieName)(u) : (0, V.triesTranslateScreenerData)(u);
                        const p = Hi(`<div class="tv-dropdown-behavior__item js-item-wrap${-1===l?"-any":""}">`).appendTo(t);
                        Hi(`<label data-field="${e}" class="tv-control-select__option-wrap ${r}__dropdown-checkbox-item">`).append(a).append(`<span class="tv-control-checkbox__label">${h}</span>`).appendTo(p), a.tvControlCheckbox()
                    }
                    return o
                }
                _createMultiSelectItemsElement(e, t, o, r, i = !1, n = () => {}, l = !1, s) {
                    const a = {
                        changed: !1,
                        resetOptions: null
                    };
                    let c = Hi(),
                        d = Hi();
                    const u = "forex-group" === o.attr("data-select-name"),
                        h = o => {
                            const r = !t.find(".js-filter-checkbox:checked").size();
                            l ? c && c.prop("checked", !0) : d.prop("checked", r), i && this._highlightActiveItems(t), o || this._resetField(e), this._model.update(), a.changed = !o, n(t, r)
                        };
                    let p = Hi();
                    return a.resetOptions = o => {
                        t.empty(), d = this._createMultiSelectItems(e, t, l ? null : d, r, s), !0 !== o && (this._tryExecuteFilterChangeHandler(e), h(!0)), p = Hi()
                    }, a.resetOptions(), t.on("change", ".js-filter-checkbox", (r => {
                        const n = Hi(r.target),
                            s = n.attr("name");
                        if (i && Xe[e].value === s) return n.prop("checked", !0), void this._closeDropdown(o);
                        c = Hi(), n.prop("checked") ? (Xe[e].value ? i ? (t.find(".js-filter-checkbox").not(n).prop("checked", !1), Xe[e].value = s) : (Array.isArray(Xe[e].value) || (Xe[e].value = [Xe[e].value]),
                            Xe[e].value.push(s)) : Xe[e].value = s, u && (0, to.sendSnowPlowData)(new fr("added", s))) : (Array.isArray(Xe[e].value) ? (Xe[e].value.splice(Xe[e].value.indexOf(s), 1), 1 === Xe[e].value.length ? Xe[e].value = Xe[e].value[0] : Xe[e].value.length || (l ? (c = n, Xe[e].value = s) : Xe[e].value = null)) : l ? (c = n, Xe[e].value = s) : Xe[e].value = null, u && (0, to.sendSnowPlowData)(new fr("removed", s))), this._tryExecuteFilterChangeHandler(e), h(), i && this._closeDropdown(o)
                    })), l || t.on("click touchend", ".js-filter-checkbox-any", (r => {
                        const n = Hi(r.target).attr("name");
                        r.preventDefault(), setTimeout((() => {
                            if (!Xe[e].value) return d.prop("checked", !0), void this._closeDropdown(o);
                            d.prop("checked") ? (p.prop("checked", !0), Xe[e].value = p.toArray().map((e => e.name)), Xe[e].value.length ? 1 === Xe[e].value.length && (Xe[e].value = Xe[e].value[0]) : Xe[e].value = null) : (p = t.find(".js-filter-checkbox:checked"), t.find(".js-filter-checkbox").prop("checked", !1), Xe[e].value = null, u && (0, to.sendSnowPlowData)(new fr("added", n))), this._tryExecuteFilterChangeHandler(e), h(), i && this._closeDropdown(o)
                        }), 0)
                    })), a
                }
                _tryExecuteFilterChangeHandler(e) {
                    Xe[e].onFilterChange && Xe[e].onFilterChange(Xe[e].value)
                }
                _createMultiselectFilter(e, t, r, i, n = !1) {
                    const l = Hi(`<div class="${i}__selectbox-container js-filter-field-${e.replace(/\W/g,"")} js-dropdown-toggle">`).appendTo(t),
                        s = Hi(`<i class="${i}__selectbox-dropdown-toggle">`).append(Hi(o(376844)).attr({
                            width: 12,
                            height: 7
                        })),
                        a = Hi(`<span class="${i}__selectbox-caption ${i}__selectbox-caption--text-overflow">\n\t\t\t<span class="${i}__selectbox-caption-label js-label"></span>\n\t\t</span>`).append(s).appendTo(l),
                        c = a.find(".js-label"),
                        d = Hi('<div class="tv-dropdown__body tv-dropdown-behavior__body">');
                    let u = Hi();
                    if ((Xe[e].useDefaultRange ? Xe[e].defaultRange : Xe[e].range).length >= 16) {
                        const e = Hi(`<div class="${i}__search-wrap">`).appendTo(d);
                        u = Hi(`<input type="text" placeholder="${h.t(null,void 0,o(508573))}" class="${i}__search-input">`).appendTo(e);
                        const t = Hi(`<div class="tv-control-select__option-wrap ${i}__search-no-matches js-hidden">No matches</div>`).appendTo(d);
                        u.on("change input", (e => {
                            const o = u.val().trim().toLowerCase();
                            o ? g.find(".js-item-wrap").each((function() {
                                const e = Hi(this);
                                e.toggleClass("js-hidden", !~e.text().toLowerCase().indexOf(o))
                            })) : g.find(".js-item-wrap").removeClass("js-hidden"), g.find(".js-item-wrap-any").toggleClass("js-hidden", !!g.find(".js-item-wrap.js-hidden").size()), t.toggleClass("js-hidden", !!g.find(".js-item-wrap:not(.js-hidden)").size()), l.tvDropdown("updateScroll")
                        }))
                    }
                    const p = Hi('<div class="tv-dropdown-behavior__scroll">').appendTo(d),
                        g = Hi('<div class="tv-screener-fields-popup__items-wrap tv-dropdown-behavior__inscroll">').appendTo(p),
                        _ = this._createMultiSelectItemsElement(e, g, l, i, n, (() => {
                            c.empty(), g.find(".js-filter-checkbox:checked, .js-filter-checkbox-any:checked").each(((t, o) => {
                                c.append(Hi('<span class="tv-screener-dialog__filter-field-content-value">').text(this._getFieldValueFromRangeTitles(Hi(o).attr("name"), e)))
                            })), l.focus()
                        }), Xe[e].noAny),
                        m = e => {
                            if (!0 !== e && !l.is(".i-opened")) return;
                            const t = l.closest(".i-scrollable");
                            if (t.size() && (l.offset().top + l.height() < t.offset().top || l.offset().top > t.offset().top + t.height())) return void l.tvDropdown("close");
                            const o = r.offset(),
                                i = l.offset();
                            let n = Hi(window).height() - i.top + Hi(window).scrollTop() - 35;
                            u.size() && (n -= 45);
                            const s = Math.max(r.height() - (i.top - o.top), 60);
                            if (p.css("maxHeight", Math.min(s, n)), this._setDropdownPosition(d, l, r), d.parent().is(r)) {
                                const e = l.tvDropdown("getInstance").scroll;
                                e.updateScrollBar(), e.updateScroll()
                            } else d.appendTo(r)
                        };
                    let v;
                    l.tvDropdown({
                        $wrap: a,
                        $body: d,
                        scroll: !0,
                        closeWithEsc: !0,
                        noAnimation: !0
                    }).on("resetPosition", m).on("beforeOpenMenu", (() => {
                        _.changed && (_.resetOptions(!0), _.changed = !1), m(!0), n && (g.find(".tv-control-checkbox__box, .js-filter-checkbox, .js-filter-checkbox-any").hide(), this._highlightActiveItems(g), g.find(".tv-control-checkbox__label").css("margin-right", 0)), s.addClass(`${i}__selectbox-dropdown-toggle--open`)
                    })).on("afterOpenMenu", (() => {
                        v = g.find(".js-filter-checkbox:checked"), u.size() && setTimeout((() => {
                            u.focus().on("focusout", (function() {
                                u.focus(), setTimeout((function() {
                                    u.focus()
                                }), 10)
                            })), u.add(".tv-screener-inplace-editor__dropdown-checkbox-item").on("keypress keyup", (e => {
                                27 === e.keyCode && this._closeDropdown(l)
                            }))
                        }), 0)
                    })).on("beforeCloseMenu", (() => {
                        s.removeClass(`${i}__selectbox-dropdown-toggle--open`), u.off("focusout keypress keyup")
                    })).on("afterCloseMenu", (() => {
                        l.tvDropdown("updateScroll"), d.detach();
                        const t = g.find(".js-filter-checkbox:checked"),
                            o = "tv-screener-dialog" === i ? "filter_dialog" : "columns",
                            r = Array.from(t).map((e => e.name)).join(",");
                        r !== Array.from(v).map((e => e.name)).join(",") && (0, to.sendSnowPlowData)(new xo(r, ao.UserActionState.Click, e, o))
                    })).on("reset", _.resetOptions).on("mousedownoutside", (() => {
                        l.tvDropdown("close")
                    })), d.on("mousedown touchstart", (e => e.stopPropagation()))
                }
                _applySelectbox(e, t, r = {}) {
                    const i = r.classPrefix || "tv-screener-dialog",
                        n = Hi(`<label class="${i}__selectbox-container js-dropdown-toggle">`);
                    r.addClass && n.addClass(r.addClass), n.insertAfter(e), e.appendTo(n);
                    const l = Hi(`<i class="${i}__selectbox-dropdown-toggle">`).append(Hi(o(376844)).attr({
                            width: 12,
                            height: 7
                        })),
                        s = Hi(`<span class="${i}__selectbox-caption">\n\t\t\t<span class="${i}__selectbox-caption-label js-label"></span>\n\t\t</span>`).append(l).appendTo(n),
                        a = Hi('<div class="tv-dropdown__body tv-dropdown-behavior__body">'),
                        c = Hi('<div class="tv-dropdown-behavior__scroll">').appendTo(a),
                        d = Hi('<div class="tv-screener-fields-popup__items-wrap tv-dropdown-behavior__inscroll">').appendTo(c),
                        u = () => {
                            a.find(".js-option-selected").removeClass("i-active js-option-selected");
                            const t = a.find(`[data-value="${e.val()}"]`),
                                o = !t.data("value");
                            t.addClass("i-active js-option-selected").toggleClass(`${i}__selectbox-option--no-value`, o), s.find(".js-label").toggleClass(`${i}__selectbox-caption--no-value`, o).text(t.text())
                        },
                        h = () => {
                            d.empty();
                            const t = e.get(0).childNodes;
                            for (let e = 0; e < t.length; ++e) Hi(`<span data-value="${t[e].value}" class="tv-dropdown-behavior__item tv-control-select__option js-option">\n\t\t\t\t\t<span class="tv-control-select__option-wrap ${i}__selectbox-option-wrap">${t[e].textContent}</span>\n\t\t\t\t</span>`).appendTo(d);
                            u()
                        };
                    h(), e.on("change", u);
                    const p = e => {
                        if (!0 !== e && !n.is(".i-opened")) return;
                        const o = n.closest(".i-scrollable");
                        if (o.size() && (n.offset().top + n.height() < o.offset().top || n.offset().top > o.offset().top + o.height())) return void n.tvDropdown("close");
                        const r = t.offset(),
                            i = n.offset(),
                            l = Math.max(t.height() - (i.top - r.top), 60),
                            s = Hi(window).height() - i.top + Hi(window).scrollTop() - 35;
                        c.css("maxHeight", Math.min(l, s)), this._setDropdownPosition(a, n, t), a.appendTo(t)
                    };
                    return n.on("resetPosition", p).on("beforeOpenMenu", (() => {
                        p(!0), l.addClass(`${i}__selectbox-dropdown-toggle--open`)
                    })).on("beforeCloseMenu", (() => l.removeClass(`${i}__selectbox-dropdown-toggle--open`))).on("afterCloseMenu", (() => {
                        n.tvDropdown("updateScroll"), a.detach()
                    })).tvDropdown({
                        $wrap: s,
                        $body: a,
                        scroll: !0,
                        closeWithEsc: !0,
                        noAnimation: !0
                    }), d.on("click", ".js-option", (t => {
                        const o = Hi(t.currentTarget).data("value");
                        e.val() !== o && (e.val(o), e.trigger("change")), n.tvDropdown("close")
                    })), a.on("mousedown touchstart", (e => e.stopPropagation())), e.on("reset", h), n
                }
                _setDropdownPosition(e, t, o) {
                    const r = o.offset(),
                        i = t.offset();
                    e.css("top", i.top - r.top - 15), (0, eo.isRtl)() ? e.css("right", o[0].scrollWidth - (i.left + t.width()) + r.left - (0, eo.getLTRScrollLeft)(o[0])) : e.css("left", i.left - r.left)
                }
                _isFilterValueEmpty(e) {
                    const t = Xe[e].value;
                    return t && "condition" === Xe[e].control ? "" === t.value || null == t.value : !(t && (!Array.isArray(t) || t.length) && ("object" != typeof t || Object.keys(t).find((e => !!t[e]))))
                }
                addFieldFilter(e, t, r = "tv-screener-dialog", i) {
                    const n = Hi('<div class="' + r + "__filter-field js-filter-field js-filter-field-" + e.replace(/\W/g, "") + " " + r + "__filter-field--cat" + Xe[e].category + ' js-wrap">'),
                        l = !this._isFilterValueEmpty(e);
                    if (l) {
                        const e = t.find(".tv-screener-dialog__filter-field--active");
                        e.length > 0 ? n.insertAfter(e.last()) : t.prepend(n)
                    } else n.appendTo(t);
                    i && (l ? t.removeClass("tv-screener-inplace-editor__without-reset") : (n.addClass("tv-screener-inplace-editor__filter-without-reset"), t.addClass("tv-screener-inplace-editor__without-reset")));
                    let s = Xe[e].filterTitle || Xe[e].title;
                    "toggle" === Xe[e].control && "is_primary" !== e && "active_symbol" !== e && (s = h.t(null, void 0, o(865073)).format({
                        title: s
                    })), Hi(`<div class="${r}__filter-field-title js-filter-field-title-${e.replace(/\W/g,"")}">${s}</div>`).appendTo(n), this.setFieldActive(e, l, n);
                    const a = Hi(`<div class="${r}__filter-field-content ${r}__filter-field-content--${Xe[e].control} js-filter-field-_content">`).appendTo(n);
                    return Hi(`<div class="${r}__filter-field-reset ${l||!i?"":"i-hidden "}apply-common-tooltip js-reset" data-field="${e}" title="${h.t(null,void 0,o(658318))}">`).append(Hi(o(966631))).appendTo(n), new Promise((t => {
                        setTimeout((() => {
                            if ("select" === Xe[e].control) this._createMultiselectFilter(e, a, i ? this._bridge.$body : this._dialog.$dialogContainer, r, Xe[e].isSingle);
                            else if ("range" === Xe[e].control) {
                                const t = {
                                    range: !0
                                };
                                let o = Xe[e].range[0],
                                    r = Xe[e].range[1];
                                Xe[e].values ? (t.min = 0, t.max = Xe[e].values.length + 1, Xe[e].value && Array.isArray(Xe[e].value) ? (t.values = this.approximateSliderValues(e, Xe[e].value), o = this._rangeLeftValue(e), r = this._rangeRightValue(e)) : (t.values = [0, Xe[e].values.length + 1], o = this._rangeMinValue(e), r = this._rangeMaxValue(e))) : (t.min = Xe[e].range[0], t.max = Xe[e].range[1], t.values = Xe[e].value || [Xe[e].range[0], Xe[e].range[1]]), Hi(`<div class="tv-slider" data-field="${e}">\n\t\t\t\t\t\t<div class="tv-slider__labels">\n\t\t\t\t\t\t\t<input type="text" data-field="${e}" data-bound="0" class="tv-slider__label tv-slider__label--left" value="${o}"/>\n\t\t\t\t\t\t\t<input type="text" data-field="${e}" data-bound="1" class="tv-slider__label tv-slider__label--right" value="${r}"/>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>`).slider(t).appendTo(a)
                            } else if ("condition" === Xe[e].control) {
                                const t = Hi(`<select name="${e}" class="js-filter-operator js-hidden">`).appendTo(a);
                                let n, l = !0;
                                for (const o in Ki) Xe[e].hiddenOperators && -1 !== Xe[e].hiddenOperators.indexOf(o) || (l && !Xe[e].value && (l = !1, Xe[e].value = {
                                    operator: o
                                }), Hi(`<option value="${o}"${o===(Xe[e].value&&Xe[e].value.operator)?" selected":""}>${Ki[o]}</option>`).appendTo(t));
                                this._applySelectbox(t, i ? this._bridge.$body : this._dialog.$dialogContainer, {
                                    classPrefix: r,
                                    addClass: `${r}__filter-field-content--left`
                                }), n = Xe[e].conditionFields ? Array.isArray(Xe[e].conditionFields) ? Xe[e].conditionFields : Xe[e].conditionFields[this._model.screener_type] || Xe[e].conditionFields.default || Yi : Yi;
                                const s = Hi(`<select name="${e}" class="js-filter-operator-value js-hidden">`).appendTo(a);
                                let c;
                                if (Hi(`<option value="">${h.t(null,void 0,o(351514))}</option>`).appendTo(s), 0 === n.length) c = Hi(`<label class="${r}__selectbox-container js-dropdown-toggle ${r}__filter-field-content--middle js-hidden" tabindex="0">\n\t\t\t\t\t\t\t<span class="${r}__selectbox-caption-label js-label ${r}__selectbox-caption--no-value">${h.t(null,void 0,o(351514))}</span>\n\t\t\t\t\t\t</label>`).appendTo(a);
                                else {
                                    for (let t = 0; t < n.length; ++t) {
                                        const o = n[t];
                                        Hi(`<option value="${o}"${o===(Xe[e].value&&Xe[e].value.operator&&Xe[e].value.value)?" selected":""}>${Xe[o].title}</option>`).appendTo(s)
                                    }
                                    c = this._applySelectbox(s, i ? this._bridge.$body : this._dialog.$dialogContainer, {
                                        classPrefix: r,
                                        addClass: `${r}__filter-field-content--middle js-hidden`
                                    })
                                }
                                const d = Hi(`<input type="text" name="${e}" class="${r}__filter-field-content--right ${r}__filter-field-text js-filter-operator-arb-value">`).appendTo(a);
                                Xe[e].value && "number" == typeof Xe[e].value.value && d.val(`${Xe[e].value.value}`);
                                const u = e => {
                                        e.ctrlKey || e.metaKey || !e.charCode || !e.which || e.which < 32 || /[\d.-]/.test(String.fromCharCode(e.charCode)) || e.preventDefault()
                                    },
                                    p = e => {
                                        const t = {
                                            value: e.val()
                                        };
                                        return e.on("keypress", u).on("change input", (0, jt.default)((o => {
                                            e.val() !== t.value && (e.trigger("update", o), t.value = e.val())
                                        }), 500)), t
                                    },
                                    g = Hi(`<input type="text" name="${e}" class="${r}__filter-field-content--right ${r}__filter-between-input js-filter-operator-between-left js-hidden">`).appendTo(a);
                                !Xe[e].value || "in_range" !== Xe[e].value.operator && "not_in_range" !== Xe[e].value.operator || g.val(`${-1e100===Xe[e].value.value[0]||this._isLessThenMin(Xe[e].value.value[0],e)?"":Xe[e].value.value[0]}`);
                                const _ = p(g),
                                    m = Hi(`<span class="${r}__filter-between-separator js-hidden">—</span>`).appendTo(a),
                                    v = Hi(`<input type="text" name="${e}" class="${r}__filter-field-content--right ${r}__filter-between-input js-filter-operator-between-right js-hidden">`).appendTo(a);
                                !Xe[e].value || "in_range" !== Xe[e].value.operator && "not_in_range" !== Xe[e].value.operator || v.val(`${1e100===Xe[e].value.value[1]||this._isGreaterThenMax(Xe[e].value.value[1],e)?"":Xe[e].value.value[1]}`);
                                const f = p(v),
                                    y = p(d),
                                    b = () => {
                                        const e = t.val(),
                                            o = e && "in_range" !== e && "not_in_range" !== e;
                                        c.toggleClass("js-hidden", !o), o || (y.value = "", d.val(""), s.val("").trigger("change"))
                                    },
                                    S = e => {
                                        const o = t.val(),
                                            r = o && "in_range" !== o && "not_in_range" !== o && !s.val();
                                        d.toggleClass("js-hidden", !r), r && !0 !== e && !this._resetAllFilters && setTimeout((() => {
                                            d.focus()
                                        }), 50)
                                    },
                                    w = e => {
                                        const o = "in_range" === t.val() || "not_in_range" === t.val();
                                        g.toggleClass("js-hidden", !o), m.toggleClass("js-hidden", !o), v.toggleClass("js-hidden", !o), o && !0 !== e && !this._resetAllFilters && setTimeout((() => {
                                            g.focus()
                                        }), 50), o || !0 === e || (_.value = "", f.value = "", g.val(""), v.val(""), s.val("").trigger("change"))
                                    };
                                "in_range" === t.val() || "not_in_range" === t.val() ? w(!0) : b(), S(!0), t.on("change", b).on("change", S).on("change", w), s.on("change", S)
                            } else if ("toggle" === Xe[e].control) {
                                Hi(`<label class="${r}__filter-toggle">\n\t\t\t\t\t\t<input type="checkbox" name="${e}" class="${r}__filter-dropdown-item-input tv-screener-filter-rollup__item-input js-filter-toggle" ${Xe[e].value?"checked":""}>\n\t\t\t\t\t\t<span class="${r}__filter-toggle-checkbox-title tv-control-checkbox__label">\n\t\t\t\t\t\t\t${-1!==e.toLowerCase().indexOf("high")?h.t(null,void 0,o(980121)):h.t(null,void 0,o(478104))}\n\t\t\t\t\t\t</span>\n\t\t\t\t\t</label>`).appendTo(a).find(".js-filter-toggle").tvControlCheckbox()
                            }
                            t()
                        }), i ? 0 : Lt.dur / 3.5)
                    }))
                }
                showInplaceEditor(e, t) {
                    if (!Xe[e]) return;
                    this._inplaceEditorField = e, this.$inplaceEditorTarget = t, this.$inplaceEditor || (this.$inplaceEditor = Hi('<div class="tv-screener-inplace-editor tv-screener-inplace-editor--hidden">').on("mousedownoutside", (e => {
                            const t = Xe[this._inplaceEditorField];
                            "condition" === t.control && t.value && (Be(t.value.value) || Be(t.value.operator)) && (this.$inplaceEditor.hasClass("js-hidden") || (t.value = null));
                            const o = this.$inplaceEditor.find(".js-dropdown-toggle.i-opened");
                            o.size() ? o.one("afterCloseMenu", (() => {
                                this.$inplaceEditor.addClass("tv-screener-inplace-editor--hidden js-hidden")
                            })) : this.$inplaceEditor.addClass("tv-screener-inplace-editor--hidden js-hidden")
                        })).on("keypress keyup", (e => {
                            27 !== e.keyCode || Hi(".tv-dropdown__body.i-opened").length || this.$inplaceEditor.trigger("mousedownoutside")
                        })).attr("tabIndex", "0").appendTo(this._bridge.$body),
                        this._bridge.standalone && (this.$inplaceEditor.addClass("tv-screener-inplace-editor--standalone"), Hi(document).on("scroll", (() => {
                            this.$inplaceEditor.is(".js-hidden") || this.$inplaceEditor.css("top", this.$inplaceEditorTarget.offset().top - this._bridge.$body.offset().top)
                        })))), this.$inplaceEditor.empty().removeClass("tv-screener-inplace-editor__without-reset").removeClass("js-hidden").toggleClass("tv-screener-inplace-editor--slim", "toggle" === Xe[e].control).toggleClass("tv-screener-inplace-editor--wide", "condition" === Xe[e].control), this.addFieldFilter(e, this.$inplaceEditor, "tv-screener-inplace-editor", !0).then((() => {
                        this.initFilterHandlers(this.$inplaceEditor)
                    }));
                    const o = this.$inplaceEditor.find(".js-reset"),
                        r = Xe[e].inplaceEditorLeftOffset || 0,
                        i = this._getInplaceEditorBound(),
                        n = t.position().left;
                    if (this.$inplaceEditor.css("top", t.offset().top - this._bridge.$body.offset().top), (0, eo.isRtl)()) {
                        const e = n + t.width(),
                            l = r + Math.min(this.$content.width() - e, i) - o.width();
                        this.$inplaceEditor.css("right", Math.max(l, 0))
                    } else this.$inplaceEditor.css("left", Math.max(r + Math.min(n, i) - o.width(), 0));
                    this.$inplaceEditor.removeClass("tv-screener-inplace-editor--hidden").focus(), this._model.trackEvent("Open inplace editor")
                }
                _getInplaceEditorBound() {
                    let e = this._bridge.$body.width() - this.$inplaceEditor.outerWidth() + Hi(document).scrollLeft();
                    if (this._bridge.standalone) {
                        const t = this._getResizerBridgeWidth(),
                            o = this._table.$element.width() + t;
                        Hi(window).width() < o && (e = (0, eo.isRtl)() ? Hi(window).width() - t - this.$inplaceEditor.outerWidth() - Hi(document).scrollLeft() : Hi(window).width() - t - this.$inplaceEditor.outerWidth() + Hi(document).scrollLeft())
                    }
                    return e
                }
                setFilterSet(e) {
                    const t = this._model.getFilterSetById(e);
                    this.$filterSetsButton.removeClass("tv-screener-toolbar__button--unsaved").attr("data-filter-set", e), this.$filterSetsButtonTitle.text(t.title), this._popups.$filterSetsPopup && (this._popups.$filterSetsPopup.find(".tv-screener-popup__item").removeClass("tv-screener-popup__item--active"), this._popups.$filterSetsPopup.find(`[data-set="${e}"]`).addClass("tv-screener-popup__item--active"))
                }
                setFieldSet(e) {
                    const t = this._model.getFieldSetById(e);
                    this.$fieldSetsButton.removeClass("tv-screener-toolbar__button--unsaved").text(t.title).attr("data-field-set", e)
                }
                updateIntervalButton(e = this._$selectIntervalButton, t = this._model.selectedIntervalId) {
                    if (!e) return;
                    const o = A(t);
                    o && e.html(o.shortTitle);
                    const r = this._model.eodRestriction.value();
                    e.toggleClass("i-hidden", r === Wt.Widget)
                }
                addIntervalSelect({
                    $before: e = null,
                    $appendTo: t = null,
                    $dropdownContainer: r = null
                }) {
                    return Er({
                        $before: e,
                        $appendTo: t,
                        $dropdownContainer: r,
                        makeSelectPopup: e => {
                            const t = Object.assign({
                                buttonTitle: h.t(null, void 0, o(241173))
                            }, e);
                            return this._popups.setSelectPopup({
                                wrapClass: "tv-screener-toolbar__interval-select",
                                buttonClass: "tv-screener-toolbar__button tv-screener-toolbar__button--arrow-down tv-screener-toolbar__button--with-state apply-common-tooltip common-tooltip-fixed i-disabled"
                            }, t)
                        },
                        afterMakingSelectPopup: (e, t, o) => {
                            this._popups.setSelectIntervalContent(e, o, (e => {
                                this._model.setSelectedIntervalId(e.id),
                                    this.updateIntervalButton(t, e.id), this.updateToolbarButtons(), this.preventHighlightChanges(), this.refresh()
                            }))
                        },
                        afterSelectPopupAppend: (e, t) => {
                            this._model.loadingComplete.subscribe(null, (() => {
                                t.removeClass("i-disabled"), this.updateIntervalButton(t, this._model.selectedIntervalId)
                            }), !0)
                        }
                    })
                }
                updateGroupsButton(e, t) {
                    t.sort(((e, t) => Xe.sector.sourceRange.indexOf(e) > Xe.sector.sourceRange.indexOf(t) ? 1 : -1));
                    for (let r = 0; r < t.length; r++) {
                        const i = t[r] === Qi ? Ji : `${t[r]}${r===t.length-1?" "+h.t(null,void 0,o(389787)):""}`;
                        e.append(Hi('<span class="tv-screener-dialog__filter-field-content-value">').text(i))
                    }
                    e.attr("data-groups", t)
                }
                addGroupSelect({
                    $before: e = null,
                    $appendTo: t = null,
                    $dropdownContainer: r = null
                }) {
                    return Er({
                        $before: e,
                        $appendTo: t,
                        $dropdownContainer: r,
                        beforeMakingSelectPopup: () => {
                            if ("forex" === this._model.screener_type) {
                                const e = this._model.selectedGroups; - 1 === e.indexOf(Qi) && (Xe.sector.value = e)
                            }
                        },
                        makeSelectPopup: e => {
                            const t = {
                                wrapClass: "",
                                buttonClass: "tv-screener-toolbar__button tv-screener-toolbar__button--space_right tv-screener-toolbar__button--arrow-down tv-screener-toolbar__button--with-state apply-common-tooltip common-tooltip-fixed i-disabled"
                            };
                            "forex" !== this._model.screener_type && (t.wrapClass += " i-hidden");
                            const r = Object.assign({
                                buttonTitle: h.t(null, void 0, o(223477))
                            }, e);
                            return this._popups.setSelectPopup(t, r)
                        },
                        afterMakingSelectPopup: (e, t, o) => {
                            t.on("click", (() => {
                                o.off("change click touchend"), e.attr({
                                    "data-select-name": "forex-group"
                                }), this._createMultiSelectItemsElement("sector", o, e, "tv-screener-inplace-editor", !1, (e => {
                                    t.empty();
                                    const o = [];
                                    e.find(".js-filter-checkbox:checked, .js-filter-checkbox-any:checked").each(((e, t) => {
                                        const r = Hi(t).attr("name");
                                        o.push(r)
                                    })), this._model.setSelectedGroups(o);
                                    const r = o.map((e => Ae[e] || e));
                                    this.updateGroupsButton(t, r), this.updateToolbarButtons()
                                }), !1, Zi)
                            }))
                        },
                        afterSelectPopupAppend: (e, t) => {
                            this._$groupSelect = e, this._model.loadingComplete.subscribe(null, (() => {
                                t.removeClass("i-disabled"), t.attr({
                                    "data-name": "screener-forex-pairs",
                                    "data-role": "button"
                                }), this.updateGroupsButton(t, this._model.selectedGroups)
                            }), !0)
                        }
                    })
                }
                updateMarketButton(e) {
                    const t = this._model.markets,
                        o = Hi(".js-screener-market-button");
                    let r, i, n;
                    if (1 === t.length) {
                        const e = t[0],
                            o = (0, p.getMarketsByScreenerType)(this._model.screener_type);
                        r = t[0], i = o[e].flag ? `<img alt="${l=o[e].flag}" crossorigin src="${(0,Nt.flagUrl)(l)}" class="tv-flag-country tv-flag-country--${l}">` : o[e].icon, n = o[e].title
                    } else r = "global", n = "global", i = Hi('\n\t\t\t\t<i alt="globe" class="tv-flag-country tv-flag-country--globe">\n\t\t\t\t</i>\n\t\t\t').html(qi);
                    var l;
                    o.attr({
                        "data-name": "screener-markets",
                        "data-role": "button",
                        "data-market": r
                    }), o.html(i), o.parent().toggleClass("tv-screener-market-select--hidden", "stock" !== this._model.screener_type), e && e.append(`<span class="tv-screener-market-select__button-title">\n\t\t\t\t${n}\n\t\t\t</span><span class="tv-caret">`)
                }
                _showMarketsDialog() {
                    br(this.getScreenerMarketDialogOptions())
                }
                addMarketSelect({
                    $before: e = null,
                    $appendTo: t = null,
                    $dropdownContainer: r = null,
                    caption: i = !1,
                    classSuffix: n = null
                }) {
                    if (this._onWidget) return;
                    const l = Er({
                        $before: e,
                        $appendTo: t,
                        $dropdownContainer: r,
                        makeSelectPopup: () => {
                            const e = {
                                    wrapClass: n ? "tv-screener-market-select tv-screener-market-select" + n : "tv-screener-market-select",
                                    buttonClass: "tv-screener-market-select__button js-screener-market-button apply-common-tooltip common-tooltip-fixed"
                                },
                                {
                                    wrapClass: t,
                                    buttonClass: r
                                } = e,
                                i = Hi(`<div class="${t} tv-dropdown tv-dropdown--inline tv-dropdown-behavior">`);
                            return {
                                $wrap: i,
                                $button: Hi(`<div class="tv-dropdown__button tv-dropdown-behavior__button ${r}" title="${h.t(null,void 0,o(348424))}">`).appendTo(i)
                            }
                        }
                    });
                    return this.getScreenerMarketDialogOptions = () => ({
                        title: h.t(null, void 0, o(702322)),
                        initialSelectedMarkets: this._model.isEntireWorld ? [(0, Vi.entireWorldMarketsPreset)()] : (0, Ui.getMarketsByNames)(Cr.markets, this._model.markets),
                        autofocus: !0,
                        initialMode: (0, ji.getMarketDialogMode)(),
                        defaultMarket: Cr.defaultStockMarket,
                        onSelectComplete: e => {
                            (0, ji.saveMarketSelectModeSetting)(e.mode);
                            const t = e.markets.map((e => e.value));
                            this.$filterSetsButton.toggleClass("i-disabled", !0), this.$fieldSetsButton.toggleClass("i-disabled", !0), this.$filtersButton.toggleClass("i-disabled", !0), this._model.isEntireWorld = 1 === t.length && "entire_world" === t[0], this._model.setMarket(this._model.isEntireWorld ? [] : t).then((() => {
                                this.$filterSetsButton.toggleClass("i-disabled", !1), this.$fieldSetsButton.toggleClass("i-disabled", !1), this.$filtersButton.toggleClass("i-disabled", !1), this.updateMarketButton(i && l || null)
                            })).catch((e => {
                                e && Xi.logError(e)
                            }))
                        },
                        onClose: () => {
                            (0, to.sendSnowPlowData)(new mr.ChangeMarketEvent(this._model.markets.join(",")))
                        }
                    }), l.on("click", (() => {
                        br(this.getScreenerMarketDialogOptions())
                    })), this.updateMarketButton(i && l || null), l
                }
                refresh() {
                    document.hidden || this._tempBusy || (this._data && (this._prevData = this._data.slice()), this._model.invalidateRequest(), this._model.update(null, !1, !1, !1, !0))
                }
                get refreshIntervals() {
                    return this._model.isFastRefresh ? rn : on
                }
                resetRefreshCounter(e) {
                    if (clearInterval(this._refreshCounterIntervalId), !0 === e) return;
                    let t = this._model.refreshInterval;
                    const o = -1 === t || !user.is_pro && !this._model.isFastRefresh;
                    if (this.$refreshButton && this.$refreshButton.toggleClass("tv-screener-toolbar__button--with-counter", !o && !this._model.isFastRefresh).toggleClass("tv-screener-toolbar__button--active", !o), o) return;
                    const r = () => {
                        if (!this._model.isFastRefresh) {
                            const e = t / 60 | 0,
                                o = t % 60;
                            this.$refreshCounter.text(`${`00${e}`.slice(-2)}:${`00${o}`.slice(-2)}`)
                        }
                        t <= 0 ? this.refresh() : --t
                    };
                    r(), t >= 0 && (this._refreshCounterIntervalId = setInterval(r, 1e3))
                }
                preventHighlightChanges() {
                    this._preventHighlightChanges = !0
                }
                highlightChanges() {
                    if (this._preventHighlightChanges) return void(this._preventHighlightChanges = !1);
                    if (!this._prevData || !this._data || this._model.marketChangeProcess) return;
                    const e = {};
                    for (let t = 0; t < (this._prevData || []).length; ++t) e[this._prevData[t].s] = this._prevData[t].d;
                    if (delete this._prevData, this._model.isFastRefresh) {
                        const t = ["bid", "ask", "close"];
                        for (let o = 0; o < this._data.length; ++o) {
                            const r = this._data[o].s,
                                i = this._data[o].d,
                                n = e[r];
                            if (!n) continue;
                            const l = () => {
                                this._table.flickRow(r)
                            };
                            for (let e = 0; e < t.length; e++) {
                                const o = t[e],
                                    l = this._table.fieldsOrder.indexOf(o);
                                if (i[l] !== n[l]) {
                                    const e = i[l] > n[l];
                                    this._table.highlightCell(r, o, e)
                                }
                            }
                            setTimeout(l, 1e3)
                        }
                        return
                    }
                    const t = [];
                    for (let o = 0; o < this._data.length; ++o) {
                        const r = this._data[o].s,
                            i = this._data[o].d,
                            n = e[r];
                        if (!n) continue;
                        let l = !1;
                        for (let e = 0; e < i.length; ++e)
                            if (i[e] !== n[e]) {
                                l = !0;
                                break
                            }
                        l && t.push(r)
                    }
                    t.length && this._table.$tbody.find(`tr[data-symbol="${t.join('"],tr[data-symbol="')}"]`).addClass("tv-screener-table__result-row--flick")
                }
                _createSwitch(e) {
                    this.$switch = Hi('<div class="tv-screener-toolbar__switch">').appendTo(this.$toolbar);
                    const t = {
                        modes: e,
                        onChange: e => this._model.applySwitch(e)
                    };
                    ! function(e, t) {
                        jo.render(Wo.createElement(Go, { ...t
                        }), e)
                    }(this.$switch[0], t)
                }
                get conditionOperators() {
                    return Ki
                }
            }
            var an = o(154834),
                cn = o(345848),
                dn = o(226722),
                un = o(125226),
                hn = o(343693),
                pn = o(175203);
            class gn {
                constructor() {
                    this._localSettings = {}
                }
                getValue(e, t) {
                    return this._localSettings.hasOwnProperty(e) ? this._localSettings[e] : t
                }
                setValue(e, t) {
                    this._localSettings[e] = t
                }
                getInt(e, t) {
                    return this.getValue(e, t)
                }
                getBool(e, t) {
                    return this.getValue(e, t)
                }
                setInt(e, t) {
                    this.setValue(e, t)
                }
                getJSON(e, t) {
                    return this.getValue(e, t)
                }
                setJSON(e, t) {
                    this.setValue(e, t)
                }
                remove(e) {
                    this._localSettings.hasOwnProperty(e) && delete this._localSettings[e]
                }
            }
            var _n = o(778016),
                mn = o(184026);

            function vn(e, {
                crossOrigin: t
            }) {
                fn("preconnect", e, t)
            }

            function fn(e, t, o, r) {
                const i = document.createElement("link");
                i.rel = e, r && (i.as = r), o && (i.crossOrigin = o), i.href = String(t), document.head.appendChild(i)
            }
            let yn = !1;
            async function bn(e, t, r) {
                vn(window.SCREENER_HOST, {
                    crossOrigin: "use-credentials"
                }), !yn && window.is_authenticated && vn(window.initData.SCREENER_STORAGE_URL, {
                    crossOrigin: "use-credentials"
                });
                (await Promise.all([o.e(69325), o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(61171), o.e(61681), o.e(98933), o.e(19190), o.e(78894), o.e(98158), o.e(71450), o.e(39759), o.e(90579), o.e(73425), o.e(52186), o.e(50874), o.e(65743), o.e(19365), o.e(79317), o.e(67691), o.e(76052), o.e(14391), o.e(43329), o.e(93015), o.e(84712), o.e(40887), o.e(66113), o.e(71803), o.e(27321), o.e(50575), o.e(98412), o.e(13485), o.e(30869), o.e(99665), o.e(27702), o.e(88620), o.e(69965), o.e(41392), o.e(19715), o.e(55033), o.e(20610), o.e(72457), o.e(71761), o.e(10844), o.e(78836), o.e(6061), o.e(18639), o.e(97827), o.e(64175), o.e(99117), o.e(42893), o.e(13556), o.e(14405), o.e(33289), o.e(75674), o.e(12665), o.e(24362), o.e(55009), o.e(37556), o.e(13889), o.e(60346), o.e(18675), o.e(37644), o.e(25955), o.e(7453)]).then(o.bind(o, 162672))).ScreenerDialog.getInstance(e, r).open(t), yn = !0
            }
            var Sn = o(546014);

            function wn(e) {
                const {
                    value: t,
                    isMarketCurrency: r,
                    content: i
                } = e;
                return t === xn.SYMBOL ? h.t(null, void 0, o(25976)) : r && t === xn.MARKET ? h.t(null, void 0, o(754650)) : r ? h.t(null, void 0, o(754650)) + ` (${i})` : i
            }

            function Cn(e) {
                const {
                    isGlobal: t,
                    financialCurrency: r,
                    symbolCurrencies: i
                } = e;
                let n = [];
                t && n.push({
                    value: xn.MARKET,
                    isMarketCurrency: !0,
                    content: h.t(null, void 0, o(754650)),
                    description: h.t(null, void 0, o(497921))
                });
                const l = function(e, t) {
                    return e ? {
                        value: xn.GLOBAL,
                        isMarketCurrency: !1,
                        content: Tn.USD,
                        description: h.t(null, void 0, o(479677))
                    } : {
                        value: t,
                        isMarketCurrency: !0,
                        content: t,
                        description: h.t(null, void 0, o(497921))
                    }
                }(t, r);
                n.push(l);
                const s = Object.keys(Tn).filter((e => e !== r)),
                    a = s.map((e => ({
                        value: e,
                        isMarketCurrency: !1,
                        content: e,
                        description: void 0
                    })));
                n = [...n, ...a];
                return 1 === i.length && [r, ...s].includes(i[0]) || n.unshift({
                    value: xn.SYMBOL,
                    isMarketCurrency: !1,
                    content: h.t(null, void 0, o(25976)),
                    description: h.t(null, void 0, o(424534))
                }), {
                    defaultCurrency: l,
                    currencies: n
                }
            }
            class kn {
                constructor(e) {
                    this.event = "convert_currency", this.source = "convert_currency_selector", this.location = "toolbar", this.state = "", this.value = e
                }
            }
            var xn, Tn, Fn = o(779893);
            ! function(e) {
                e.MARKET = "market", e.SYMBOL = "symbol", e.GLOBAL = "global"
            }(xn || (xn = {})),
            function(e) {
                e.USD = "USD"
            }(Tn || (Tn = {}));
            class Mn {
                constructor(e, t, r) {
                    this.createCurrencySelect = () => ({
                        selectButton: this._initCurrencySelect({
                            $before: this._view.$filterSetsButton.parent()
                        }).attr({
                            "data-name": "screener-price-currency",
                            "data-role": "button"
                        }),
                        currencySelect: this
                    }), this.getPriceConversionObject = () => {
                        const {
                            value: e,
                            isMarketCurrency: t
                        } = this.getCurrentCurrency();
                        return e === xn.SYMBOL ? {
                            to_symbol: !0
                        } : t ? {
                            to_symbol: !1
                        } : e === xn.GLOBAL ? null : {
                            to_symbol: !1,
                            to_currency: e
                        }
                    }, this._initCurrencySelect = e => {
                        const {
                            $before: t = null,
                            $appendTo: o = null,
                            $dropdownContainer: r = null
                        } = e;
                        if (!(t || o)) throw new Error("Provide at least one of $before or $appendTo for SecreenerCurrencySelect");
                        return Er({
                            $before: t,
                            $appendTo: o,
                            $dropdownContainer: r,
                            makeSelectPopup: this._createSelectButton,
                            afterMakingSelectPopup: this._setSelectContent,
                            afterSelectPopupAppend: this._onLoad
                        })
                    }, this._createSelectButton = e => {
                        const t = {
                            buttonTitle: h.t(null, void 0, o(806682)),
                            ...e
                        };
                        return this._view._popups.setSelectPopup({
                            wrapClass: "tv-screener-toolbar__currency-select",
                            buttonClass: "tv-screener-toolbar__button tv-screener-toolbar__button--arrow-down tv-screener-toolbar__button--with-state apply-common-tooltip common-tooltip-fixed"
                        }, t)
                    }, this._setSelectContent = (e, t, o) => {
                        o.empty();
                        for (const e of this._availableCurrencies) {
                            const {
                                value: t,
                                content: r,
                                description: i
                            } = e, n = wn(e);
                            Fn(`<div class="tv-dropdown-behavior__item">\n\t\t\t\t<div\n\t\t\t\t\tdata-currency="${t}"\n\t\t\t\t\ttitle="${i||r}"\n\t\t\t\t\tclass="tv-control-select__option-wrap tv-screener-popup__item js-currency-select ${t===this._currentCurrency.value?"tv-screener-popup__currency-select--active":""}"\n\t\t\t\t>\n\t\t\t\t\t${n}\n\t\t\t\t</div>\n\t\t\t</div>`).appendTo(o)
                        }
                        e.on("afterOpenMenu", (() => {
                            o.on("click", ".js-currency-select", (t => {
                                t.preventDefault();
                                const r = this._currentCurrency.value,
                                    i = t.currentTarget.dataset.currency;
                                i && i !== r && (o.find(".tv-screener-popup__currency-select--active").removeClass("tv-screener-popup__currency-select--active"), o.find(`[data-currency='${i}']`).addClass("tv-screener-popup__currency-select--active"), this._handleSelect(i), setTimeout((() => {
                                    e.tvDropdown("close"), o.off("click")
                                }), Lt.dur / 2))
                            }))
                        }))
                    }, this._handleSelect = e => {
                        this._currentCurrency = this._availableCurrencies.filter((t => t.value === e))[0],
                            function(e) {
                                if (e.isMarketCurrency) return void(0, to.sendSnowPlowData)(new kn("market_currency"));
                                if (e.value === xn.SYMBOL) return void(0,
                                    to.sendSnowPlowData)(new kn("symbol_currency"));
                                (0, to.sendSnowPlowData)(new kn("usd"))
                            }(this._currentCurrency), this._updateSelectButton(), this._view.preventHighlightChanges(), this._view.refresh()
                    }, this._onLoad = (e, t) => {
                        this._view._model.loadingComplete.subscribe(null, (() => {
                            t.removeClass("i-disabled"), this._updateSelectButton()
                        }), !0)
                    }, this._updateSelectButton = () => {
                        const {
                            content: e
                        } = this._currentCurrency, t = h.t(null, void 0, o(588467)) + `: ${e}`;
                        this._view._$currencySelectButton.html(t)
                    }, this._availableCurrencies = e, this._currentCurrency = t, this._view = r
                }
                getCurrentCurrency() {
                    return this._currentCurrency
                }
            }

            function An(e, t, o) {
                o._$currencySelectButton && (o._$currencySelectButton.parent().remove(), o._model._currencySelect = void 0);
                const r = o._bridge;
                if (!e || (0, kr.isExternalWidget)(r) || r.hide_controls) return;
                const i = function(e) {
                        return Array.isArray(e._model.markets) && e._model.markets.length > 1
                    }(o),
                    {
                        defaultCurrency: n,
                        currencies: l
                    } = Cn({
                        isGlobal: i,
                        financialCurrency: e,
                        symbolCurrencies: t
                    });
                if (1 === l.length) return;
                const s = new Mn(l, n, o),
                    {
                        selectButton: a,
                        currencySelect: c
                    } = s.createCurrencySelect();
                o._$currencySelectButton = a, o._model._currencySelect = c
            }
            var En = o(157234);
            var Pn = o(825957),
                Dn = o(130969);
            const Bn = {
                stock: {
                    title: h.t(null, void 0, o(373909)),
                    contentText: h.t(null, void 0, o(803297)),
                    confirmAction: {
                        title: h.t(null, void 0, o(4486)),
                        handler: () => window.open("/screener/", "_blank")
                    },
                    closeAction: {
                        title: h.t(null, void 0, o(582900)),
                        handler: () => (0, Pn.showSupportDialog)({
                            solutionId: 43000718866
                        })
                    }
                },
                crypto: {
                    title: h.t(null, void 0, o(128607)),
                    contentText: h.t(null, {
                        replace: {
                            cryptoCoinsScreenerLinkStart: `<a href="/crypto-coins-screener/" class="${Dn.link}">`,
                            cexScreenerLinkStart: `<a href="/cex-screener/" class="${Dn.link}">`,
                            dexScreenerLinkStart: `<a href="/dex-screener/" class="${Dn.link}">`,
                            linkEnd: "</a>"
                        }
                    }, o(476145)),
                    confirmAction: {
                        title: h.t(null, void 0, o(295245)),
                        handler: () => window.open("/cex-screener/", "_blank")
                    },
                    closeAction: {
                        title: h.t(null, void 0, o(769934)),
                        handler: () => {}
                    }
                }
            };

            function $n(e) {
                return Promise.all([o.e(46646), o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(79317), o.e(59235), o.e(62526), o.e(12413), o.e(4263)]).then(o.bind(o, 632715)).then((t => t.showScreenerNewOnChartDialog(e)))
            }
            const Rn = {
                title: h.t(null, void 0, o(128607)),
                contentText: h.t(null, void 0, o(98886))
            };
            var In = o(496499),
                On = o(779893);
            o(695556);
            const Ln = o(167653).linking,
                {
                    Delegate: Nn
                } = o(547465),
                Wn = o(820028).WatchedValue,
                jn = o(66974),
                Vn = o(735566).getLogger("Screener.Widget"),
                Un = window.locale || "en";
            let qn = 150;
            const Hn = e => Xe[e] && !0 !== Xe[e].disabled && !0 !== Xe[e].hiddenColumn,
                zn = {
                    forex: "screener-forex",
                    crypto: "screener-crypto",
                    stock: "screener"
                },
                Gn = ["pricescale", "minmov", "fractional", "minmove2"];
            var Xn = o(779893);
            Ot.enable("widget");
            const Kn = (0, $t.extractWidgetSettings)(window.initData.widgetDefaults),
                Yn = document.querySelector("#js-screener-container"),
                Jn = Kn.locale || "en";
            ! function(e, t, o, r = {}) {
                if (null === e.parentElement) return console.warn("Can not wrap 'elWidgetContainer' because it has no parentElement"), e;
                let i = null,
                    d = document.querySelector(".js-embed-widget-body");
                const u = null !== d;
                if (u) {
                    d = (0,
                        n.ensureNotNull)(d), i = (0, n.ensureNotNull)(d.parentElement);
                    let e = document.querySelector(".js-embed-widget-head");
                    null === e && (e = document.createElement("div"), e.classList.add("tv-embed-widget-wrapper__header"), e.classList.add("js-embed-widget-head"), i.insertBefore(e, d))
                } else i = document.createElement("div"), i.classList.add("tv-embed-widget-wrapper"), i.innerHTML = '<div class="tv-embed-widget-wrapper__header js-embed-widget-head"></div><div class="tv-embed-widget-wrapper__body js-embed-widget-body"></div>', d = i.querySelector(".js-embed-widget-body");
                if (r.overflowAuto && d.classList.add("tv-embed-widget-wrapper__body--overflow_auto"), r.showBorderOnTransparent && d.classList.add("tv-embed-widget-wrapper__body--border-on-transparent"), !r.isWhiteLabel) {
                    !async function(e, t, o, r, i = {}) {
                        const d = i.isSheriffDisabled ? [] : await (0, l.getWidgetSheriffActions)(),
                            u = d.includes(c.KnownAction.LargeTradeLogo),
                            h = function(e) {
                                return ["crypto-coins-heatmap", "forex-cross-rates", "market-overview", "symbol-overview", "market-quotes", "stock-heatmap", "screener", "forex-heat-map", "crypto-mkt-screener", "events", "hotlists"].includes(e)
                            }(t),
                            p = u && h ? "large_trade" : void 0,
                            g = await (0, a.getCustomerCopyrightData)(i.customer, i.locale, (0, a.addUtmCampaignSource)(r, "logo"), p),
                            _ = p ? ? i.copyrightOptions ? .mode ? ? "small_old";
                        (0, n.ensureNotNull)(e).appendChild((0, s.createCopyrightLabel)({
                            sheriffOptions: d,
                            snapToEdge: o,
                            ...i.copyrightOptions,
                            ...g,
                            mode: _
                        }))
                    }(d, t, !document.documentElement.classList.contains("is-transparent") || Boolean(r.showBorderOnTransparent), o, r)
                }
                u || (e.parentElement.insertBefore(i, e), d.appendChild(e))
            }(Yn, "screener", (0, d.filterUtmInfo)(Kn), {
                isWhiteLabel: Kn.whitelabel,
                locale: Jn,
                overflowAuto: !0
            });
            const Zn = Xn("#js-screener-container"),
                Qn = document.querySelector(".js-embed-widget-head").getBoundingClientRect().height;
            document.querySelector(".js-embed-widget-body").style.height = `calc(100% - ${Qn}px)`, Kn.isTransparent && Zn.addClass("tv-widget-screener__container--transparent");
            const el = Et(window.TradingView.widgetCustomer).map((e => e.value)),
                tl = ["morocco"],
                ol = [];
            if (Kn.permissionOverrides ? .market ? .includes("uk") || ol.push("uk"), Kn.market) {
                const e = !el.includes(Kn.market),
                    t = tl.includes(Kn.market),
                    o = ol.includes(Kn.market);
                (e && !t || o) && (Kn.market = el[0])
            }
            var rl;
            Kn.screener_type || (Kn.screener_type = void 0 === (rl = Kn.market) ? gt.Stock : ["forex", "crypto"].includes(rl) ? rl : gt.Stock);
            const il = Kn.screener_type === gt.CryptoMkt ? "cryptomktscreener" : "forexscreener",
                nl = Kn.screener_type === gt.CryptoMkt ? "crypto-mkt-screener" : "screener";
            !async function(e) {
                (await (0, Rt.getEmbedWidgetTracker)()) ? .trackWidgetPageView(e)
            }(il);
            try {
                (0, It.trackWidgetLoadMetaInfo)({
                    widget_id: nl,
                    symbols: JSON.stringify([Kn.market]),
                    customer: Kn.customer
                })
            } catch {}
            const ll = {
                $body: Zn,
                standalone: !1,
                onWidget: !0,
                widgetSettings: Kn,
                hide_controls: !Kn.showToolbar,
                marked_symbols_disabled: !0,
                table_context_menu_disabled: !1,
                open_chart_on_same_tab: !1,
                selection_disabled: !0,
                disableStickyHeader: !1,
                isUnavailableWidgetMarket: !(!Kn.market || !Bt(Kn.market))
            };
            (0, p.getUnavailableWidgetExchangesMap)()[Kn.market] && (ll.unavailableWidgetExchanges = (0,
                p.getUnavailableWidgetExchangesMap)()[Kn.market]), new class {
                constructor(e) {
                    if (this._bridge = e, this._pendingPromise = null, !("$body" in e) && "container" in e && (this._bridge.$body = On(e.container)), this._bridge.onWidget || "big" === this._bridge.table_style ? this.settingsSaver = new gn : this.settingsSaver = i.default, this._bridge.page_size && (qn = this._bridge.page_size), this._bridge.onWidget) {
                        let t;
                        if (e.widgetSettings.largeChartUrl) {
                            t = e.widgetSettings.largeChartUrl;
                            t.match(/^https?:\/\//) || (t = "http://" + t)
                        }
                        if (this.largeChartUrl = t, this.utm = (0, d.filterUtmInfo)(e.widgetSettings), this.screener_type = e.widgetSettings.screener_type, "crypto_mkt" === this.screener_type) {
                            const t = "BTC" === e.widgetSettings.displayCurrency ? "BTC" : "USD";
                            this.switchFilter = {
                                left: "name",
                                operation: "match",
                                right: t + "$"
                            }, vt.unshift({
                                id: "crypto_mkt",
                                title: "crypto_mkt",
                                content: {
                                    sort_field: "market_cap_calc",
                                    sort_direction: "desc",
                                    filters: {
                                        sector: {
                                            operator: "nempty"
                                        }
                                    }
                                }
                            })
                        }
                    } else this._bridge.standalone ? this.screener_type = e.screener_type || "stock" : this.screener_type = gt.Crypto;
                    this.settingKey = zn[this.screener_type] || zn.stock, this._bridge.onWidget && this.settingsSaver.setValue(`${Un}.${this.settingKey}.market`, e.widgetSettings.market, {
                        forceFlush: !0
                    }), this.defaultFieldSets = Mt({
                        screenerType: this.screener_type,
                        markets: this.markets,
                        isCompact: this.isServerRender(),
                        subtype: this._screenerSubtype(),
                        isOnWidget: this._bridge.onWidget
                    }), this._bridge.onWidget && (this._widgetInitColumn = e.widgetSettings.defaultColumn || this.defaultFieldSets[0].id, this._widgetInitScreen = e.widgetSettings.defaultScreen || vt[0].id), tt(this.screener_type, this._screenerSubtype()), "forex" === this.screener_type && ft(["forex"]), this._bridge.getCurrentFilterSetId = () => this.currentFilterSetId(), this._bridge.applySymbol = (e, t = !1) => {
                        if (!0 === t || this._bridge.standalone) {
                            let t = "";
                            const o = (0, Sn.getShortNameAndProName)(e);
                            t = this._bridge.onWidget && this.largeChartUrl ? (0, Si.makeTemplateSymbolUrl)(this.largeChartUrl, o) : (0, Si.makeSymbolChartUrl)(o, this.utm), window.open(t)
                        } else Ln.setSymbolAndLogInitiator(e, "screener")
                    }, this._bridge.applyFilterSet = (e, t) => {
                        const o = !(0, yo.default)(t.sort(), this.markets.sort()),
                            r = o || e !== this.currentFilterSetId();
                        let i = o ? this.setMarket(t).then((() => this._view.updateMarketButton())) : Promise.resolve();
                        return r && (i = i.then((() => this.applyFilterSet(e)))), i
                    }, this.disabled = new Wn, this.fieldsOrder = new Wn, this._sortField = new Wn, this._sortDirection = new Wn, this.eodRestriction = new Wn(Wt.None), this._options = {}, this._initialSortField = e.sort_field || this.settingsSaver.getValue(this.settingKey + ".sort_field", "market_cap_basic"), this._initialSortDirection = e.sort_direction || this.settingsSaver.getValue(this.settingKey + ".sort_direction", "desc"), this.update = (0, jt.default)(this.updateImpl.bind(this), 100), this._sortField.subscribe((e => {
                        this._view._updateTableSortField(), this.saveFiltersSettings(), delete this._initialSortField
                    })), this._sortDirection.subscribe((e => {
                        this._view._updateTableSortField(), this.saveFiltersSettings(), delete this._initialSortDirection
                    })), this.isScreenerWidgetUpdatedImpl = !1, this._bridge.visible && (0,
                        kr.isChartPage)(this._bridge) && this._bridge.visible.subscribe((e => {
                        !this.isScreenerWidgetUpdatedImpl && e && (this.invalidateRequest(), this._bridge.disableStickyHeader ? this.updateImpl() : this.updateImpl(this._view._setupStickyHeader.bind(this._view)), this.isScreenerWidgetUpdatedImpl = !0), e && (0, un.isFeatureEnabled)("show_old_crypto_screener_on_chart_warning") && "crypto" === this.screener_type && $n({
                            notificationData: Rn,
                            onConfirm: () => bn(this._bridge.chartWidgetCollection, void 0, !0)
                        })
                    })), this.scanRequest = null, this.loadingStart = new Nn, this.loadingComplete = new Nn, this.fieldSetChanged = new Nn, this.fieldSetSaved = new Nn, this.filterSetChanged = new Nn, this.filterSetSaved = new Nn, this.filterSetDeleted = new Nn, this.maxSafeInteger = Number.MAX_SAFE_INTEGER || Math.pow(2, 53) - 1, this.minSafeInteger = Number.MIN_SAFE_INTEGER || -(Math.pow(2, 53) - 1), this._tickers = [], "continuous_futures" === this.screener_type && (this._bridge.open_chart_on_same_tab = !1), this._bridge.hide_controls || this._initXWindowHandlers(), this._view = new sn(e, this);
                    const t = [this._initMarkedSymbols(this._view)];
                    var r;
                    !this._bridge._onWidget && window.pro && t.push(window.pro.ensureValidShopConf()), Promise.all(t).then((() => {
                        if ((0, un.isFeatureEnabled)("screener-maintenance")) return void this._view.showMaintenance();
                        this._view.prepareLayout();
                        const e = () => {
                            if (this._checkCurrentSets(), this._view._selectedPeriodId && "today" === this._view._selectedPeriodId ? (this.applyFieldSetContent(Ft), this._sortField.setValue("name"), this._sortDirection.setValue("asc")) : this.applyFieldSet(this._widgetInitColumn || this.currentFieldSetId(), !0), this.applyFilterSet(this._widgetInitScreen || this.currentFilterSetId(), !0), this._updateEodRestriction(), (0, kr.isChartPage)(this._bridge) && this._bridge.visible) {
                                if (!this._bridge.visible.value()) return;
                                (0, un.isFeatureEnabled)("show_old_crypto_screener_on_chart_warning") && "crypto" === this.screener_type && $n({
                                    notificationData: Rn,
                                    onConfirm: () => bn(this._bridge.chartWidgetCollection, void 0, !0)
                                })
                            }
                            this._bridge.disableStickyHeader ? this.updateImpl() : this.updateImpl(this._view._setupStickyHeader.bind(this._view)), this.isScreenerWidgetUpdatedImpl = !0
                        };
                        if (this.isServerRender()) this.getMetaInfo(), this.getUserSettings(), e();
                        else {
                            const t = [this.getMetaInfo(), this.getUserSettings()];
                            Promise.all(t).then(e)
                        }
                        window.loginStateChange && window.loginStateChange.subscribe(null, (e => this.onLoginStateChange(e))), this._bridge.onWidget || Promise.all([o.e(21630), o.e(80349), o.e(30359)]).then(o.bind(o, 846583)).then((({
                            SupportTicketData: e
                        }) => {
                            e.setScreener(this)
                        })), jn.isProd() || (window._exposed_screenerWidget = this), this.isServerRender() && delete this._bridge.server_data
                    })), (0, to.initScreenerInstance)(this), e.standalone && ["stock", "crypto"].includes(e.screener_type) && !e.period_picker && (r = {
                        notificationData: Bn[e.screener_type]
                    }, Promise.all([o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(79317), o.e(59235), o.e(62526), o.e(12413), o.e(59269)]).then(o.bind(o, 515092)).then((e => e.showScreenerNewStandaloneDialog(r))))
                }
                async _initMarkedSymbols(e) {
                    if (!this.hasMarkedSymbols()) return;
                    const t = await Promise.all([o.e(91373), o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(79317), o.e(99665), o.e(20610), o.e(29002), o.e(62526), o.e(80349), o.e(25955), o.e(10963), o.e(74339)]).then(o.bind(o, 552968)),
                        r = await Promise.all([o.e(91373), o.e(18883), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(79317), o.e(99665), o.e(20610), o.e(29002), o.e(62526), o.e(80349), o.e(25955), o.e(10963), o.e(74339)]).then(o.bind(o, 811213));
                    this.markableSymbols = new t.MarkableSymbols({
                        symbolsView: e,
                        markerContainerSelector: ".tv-screener-table__symbol-addition",
                        activeMarkerClass: "tv-screener-table__marker--active",
                        additionalMarkerClass: "tv-screener-table__marker"
                    });
                    this._markedSymbolsFilter = new r.MarkedSymbolsFilter({
                        symbolsView: e,
                        containerSelector: ".tv-screener-table__head-left--text",
                        className: "tv-screener-table__head-left--marker",
                        disableSaveState: this._bridge.disableSaveMarkedSymbolsFilter
                    });
                    const i = this._markedSymbolsFilter.getStream();
                    this._tickers = this._initTickers || this._markedSymbolsFilter.getSymbolsForScan(), this._markedSymbolsFilter.isActive() && (this._bridge.server_data = null);
                    let n = !0;
                    i.on(r.FilterEvents.Init, (() => {
                        this._tickers = this._initTickers || this._markedSymbolsFilter.getSymbolsForScan(), n = !1
                    })), i.on(r.FilterEvents.FilterByMarkedSymbols, (e => {
                        if (!n) {
                            const e = this._markedSymbolsFilter._colorManager.getColor();
                            (0, to.sendSnowPlowData)(new To(e))
                        }
                        this._tickers = e, this._prevScanData = null, this._prevRequestData = null, this.invalidateRequest(), (0, kr.isScreenerPage)(this._bridge) && n || this.update()
                    })), i.on(r.FilterEvents.Disable, (() => {
                        this._tickers = this._initTickers || [], this.invalidateRequest(), this.update()
                    }))
                }
                _initXWindowHandlers() {
                    this._bridge.onWidget || (this._registerXWindowHandler("screener.market-changed", (() => {
                        ft(this.markets);
                        let e = this.currentFilterSetId();
                        const t = this.defaultFilterSets.find((t => t.id === e));
                        if (t && t.disabled) {
                            const t = this.defaultFilterSets.find((e => !e.disabled));
                            e = t ? t.id : ""
                        }
                        this.getUserSettings().then((() => {
                            this.applyFilterSet(e, !0), this._view.updateMarketButton(), this.invalidateRequest(), this.updateImpl()
                        }))
                    })), this._registerXWindowHandler("screener.save-field-set", (e => {
                        const t = e.setId;
                        this.getUserSettings().then((() => {
                            t && t === this.currentFieldSetId() && this._view.$fieldSetsButton.text(this.getFieldSetById(t).title)
                        }))
                    })), this._registerXWindowHandler("screener.save-filter-set", (e => {
                        const t = e.setId;
                        this.getUserSettings().then((() => {
                            t && t === this.currentFilterSetId() && this._view.$filterSetsButtonTitle.text(this.getFilterSetById(t).title)
                        }))
                    })), this._registerXWindowHandler("screener.add-field-set-to-favorites", (() => {
                        this.getUserSettings()
                    })), this._registerXWindowHandler("screener.remove-field-set-from-favorites", (() => {
                        this.getUserSettings()
                    })), this._registerXWindowHandler("screener.apply-field-set", (e => {
                        this.applyFieldSetImpl(e.setId, e.initial, !1), this._view.lastSetId = e.setId
                    })), this._registerXWindowHandler("screener.apply-filter-set", (e => {
                        this.applyFilterSet(e.setId, e.doNotUpdate, !1)
                    })), this._registerXWindowHandler("screener.change-selected-interval-id", (e => {
                        this._view.updateIntervalButton(null, e.id),
                            this.invalidateRequest(), this.updateImpl()
                    })))
                }
                _registerXWindowHandler(e, t) {
                    dn.TVXWindowEvents.on(e, (e => {
                        const o = JSON.parse(e);
                        this.settingKey === o.settingKey && t(o)
                    }))
                }
                _sendXWindowEvent(e, t) {
                    this._bridge.onWidget || "big" === this._bridge.table_style || dn.TVXWindowEvents.emit(e, t)
                }
                _checkCurrentSets() {
                    const e = this.currentFieldSetId();
                    e && !this.getFieldSetById(e) && this.settingsSaver.remove(this.settingKey + ".fieldSetId");
                    const t = this.currentFilterSetId();
                    t && !this.getFilterSetById(t) && this.settingsSaver.remove(this.settingKey + ".filterSetId")
                }
                isServerRender() {
                    return window.initData.screener_metainfo && window.initData.screener_data && this._bridge.server_data
                }
                updateMetaInfo(e) {
                    Xe.index.disabled = !0, Xe.submarket.disabled = !0, "crypto" === this.screener_type && (Xe.currency.useDefaultRange = !0, Xe.currency.disabled = !1);
                    const t = new Set,
                        o = this.markets || [this.market];
                    Xe.is_primary.disabled = ["crypto", "forex"].includes(o[0]), e.fields.forEach((e => {
                        if ("currency" === e.n && e.r.forEach((e => t.add(e))), e.n in Xe) {
                            if (Xe[e.n].type = e.t, "index" === e.n) return Xe.index.disabled = !1, Xe.index.sourceRange = e.r, void(Xe.index.range = Xe.index.sourceRange ? Xe.index.sourceRange.map((e => e.name)) : []);
                            if ("submarket" === e.n && e.r.length >= 1 && (e.r = e.r.filter((e => "" !== e)), e.r.length > 0 && (Xe.submarket.disabled = !1)), !Xe[e.n].range && Xe[e.n].useDefaultRange ? Xe[e.n].range = Xe[e.n].defaultRange : Xe[e.n].useDefaultRange || (Xe[e.n].range = e.r), "exchange" === e.n && this._bridge.unavailableWidgetExchanges && this._bridge.unavailableWidgetExchanges.length && (Xe[e.n].range = this._getFilteredExchangesForWidget(Xe[e.n].range)), function(e, t) {
                                    const o = (0, p.getMarketFieldValuesByScreenerType)(e.screener_type),
                                        r = (0, p.getMarketFieldValuesByScreenerType)(gt.Stock).america;
                                    let i, n = [];
                                    for (const a of e.markets) o[a] && (i = o[a][t] || r[t], i && Array.isArray(i) && (l = n, s = i, n = [...new Set([...l, ...s])].sort(((e, t) => e - t))));
                                    var l, s;
                                    Xe[t].values = i
                                }(this, e.n), !1 === Xe[e.n].sortable) return;
                            e.t === ni.Price && (Xe[e.n].additionalColumns ? Xe[e.n].additionalColumns = Xe[e.n].additionalColumns.concat(Gn) : Xe[e.n].additionalColumns = Gn), e.t === ni.Text && (Xe[e.n].range = Xe[e.n].range.sort()), o = e, [ni.Number, ni.FundamentalPrice].includes(o.t) && Xe[e.n].range && !Xe[e.n].useDefaultRange && (Xe[e.n].range = Xe[e.n].range.map((e => Math.min(Math.max(e, this.minSafeInteger), this.maxSafeInteger))).sort(this.numericSorter)), Xe[e.n].values && !Xe[e.n].range && (Xe[e.n].range = [this.minSafeInteger, this.maxSafeInteger]), Xe[e.n].values && Xe[e.n].range && (Xe[e.n].range[0] > Xe[e.n].values[0] && (Xe[e.n].range[0] = Xe[e.n].values[0]), Xe[e.n].range[1] < Xe[e.n].values[Xe[e.n].values.length - 1] && (Xe[e.n].range[1] = Xe[e.n].values[Xe[e.n].values.length - 1])), "range" !== Xe[e.n].control || Xe[e.n].values || Xe[e.n].range || (Xe[e.n].range = [this.minSafeInteger, this.maxSafeInteger], Xe[e.n].values = [this.minSafeInteger, 0, this.maxSafeInteger])
                        } else if (-1 !== e.n.indexOf("|")) {
                            const t = e.n.split("|");
                            Xe[t[0]] || (Xe[t[0]] = {}), Xe[t[0]].customResolutions || (Xe[t[0]].customResolutions = []), Xe[t[0]].customResolutions.push(t[1])
                        }
                        var o
                    })), An(e.financial_currency, [...t], this._view), ft(this.markets), this.defaultFilterSets = vt
                }
                getMetaInfo() {
                    if (this.isServerRender()) return this.updateMetaInfo(JSON.parse(window.initData.screener_metainfo)), Promise.resolve();
                    const e = this._getScanUrl("metainfo"),
                        t = t => ({
                            type: "POST",
                            url: e,
                            data: JSON.stringify({
                                markets: this.markets
                            }),
                            beforeSend: () => {
                                null !== this._pendingPromise && this._pendingPromise.abort()
                            },
                            success: e => {
                                this.updateMetaInfo(e), t()
                            },
                            dataType: "json",
                            xhrFields: {
                                withCredentials: !Boolean(this._bridge.onWidget)
                            }
                        });
                    return new Promise((e => {
                        this.loadingStart.fire(), this._pendingPromise = On.ajax(t(e)).fail((e => {
                            "abort" !== e.statusText && Vn.logError("Failed to load screener metainfo")
                        })).always((() => {
                            this.loadingComplete.fire(), this._pendingPromise = null
                        }))
                    }))
                }
                fieldActive(e) {
                    return !(!Xe[e] || !Xe[e].value || "condition" !== Xe[e].control || "in_range" !== Xe[e].value.operator || 2 !== Xe[e].value.value.length) || !(!Xe[e] || !Xe[e].value || "condition" === Xe[e].control && (!Xe[e].value.operator || "number" != typeof Xe[e].value.value && !Xe[e].value.value) || "range" === Xe[e].control && Xe[e].value[0] === Xe[e].range[0] && Xe[e].value[1] === Xe[e].range[1])
                }
                patchFiltersForMarketPages(e) {
                    let t = {
                        russia: [{
                            left: "typespecs",
                            operation: "has_none_of",
                            right: "foreign-issuer"
                        }],
                        brazil: [{
                            left: "typespecs",
                            operation: "has_none_of",
                            right: "odd"
                        }],
                        thailand: [{
                            left: "typespecs",
                            operation: "has_none_of",
                            right: "foreign"
                        }],
                        uk: [{
                            left: "typespecs",
                            operation: "has_none_of",
                            right: "cdi"
                        }, {
                            left: "exchange",
                            operation: "equal",
                            right: "LSE"
                        }]
                    }[this.markets[0]];
                    if (["sector", "industry"].includes(this.screener_type) && t && (t = t.filter((e => "exchange" !== e.left))), !t || 0 === t.length) return e;
                    const o = (0, an.default)(e);
                    if (!e.filter) return o.filter = [...t], o;
                    for (const e of t) {
                        0 === o.filter.filter((t => (0, yo.default)(t, e))).length && o.filter.push(e)
                    }
                    return o
                }
                getScannerParams(e) {
                    let t = null,
                        o = null,
                        r = null,
                        i = {};
                    if (e) {
                        const n = this.getFilterSetById(e);
                        t = n.content.sort_field, o = n.content.filters || {}, r = Object.keys(n.content.filters || {}), i = n.content.options
                    } else r = Object.keys(Xe).filter((e => this.fieldActive(e))), i = this._options;
                    t || (t = this._sortField.value() || this._initialSortField);
                    const n = {
                        filter: [],
                        _groups: [],
                        options: i
                    };
                    for (let e = 0; e < r.length; ++e) {
                        const t = r[e];
                        if ("condition" === Xe[t].control && !Xe[t].value) continue;
                        if ("name" === t && Array.isArray(Xe[t].value)) {
                            let e = !1;
                            const o = Xe[t].value;
                            for (let t = 0; t < o.length; ++t)
                                if ("nequal" === o[t].operator) {
                                    e = !0;
                                    break
                                }
                            if (e) continue
                        }
                        const i = Xe[t].groupFilter ? n._groups : n.filter;
                        let l = Ze(t, Xe[t].value, o, this.selectedIntervalId);
                        if (l.filter2Flag && (l.filter2AndPart.length && (n.filter2 || (n.filter2 = {
                                operator: "and",
                                operands: []
                            }), n.filter2.operands.push({
                                operation: {
                                    operator: "or",
                                    operands: l.filter2AndPart.map((e => ({
                                        expression: e
                                    })))
                                }
                            })), l = l.filter), Array.isArray(l))
                            for (let e = 0; e < l.length; ++e) i.push(l[e]);
                        else i.push(l)
                    }
                    if (this.filterSetChanged.fire(), this.eodRestriction.value() !== Wt.None && (n.options.data_restrictions = "PREV_BAR"), n.markets = this.markets, (0, kr.isMarketPage)(this._bridge)) return this.patchFiltersForMarketPages(n);
                    const l = n.filter.filter((e => "is_primary" === e.left));
                    return l && !1 === l.left && (n.filter = n.filter.filter((e => "is_primary" !== e.left))), n
                }
                updateImpl(e, t, o, r = !0, i = !1, n = !1) {
                    if (t && this._view.isEndReached()) return;
                    if (this._view.table.dragStarted.value()) return;
                    if ((0, un.isFeatureEnabled)("screener-maintenance")) return void this._view._popups.showMaintenanceDialog();
                    const l = this.generateScanRequest(),
                        s = [0, qn];
                    l.range = s.slice(), r ? (t && this._currentItemsRange ? (s[0] = this._currentItemsRange[1], s[1] = s[0] + qn, l.range[1] = s[1]) : this._view.resetItems(), this._currentItemsRange = s) : this._currentItemsRange ? l.range[1] = this._currentItemsRange[1] : this._view.resetItems(), !t && this._prevRequest && (0, yo.default)(l, this._prevRequest) ? "function" == typeof e && !0 === o && e() : (this._prevRequest = (0, g.clone)(l), "function" == typeof e && e(), this.scan(l, t, i, n))
                }
                _getSymbols() {
                    let e;
                    switch (this.screener_type) {
                        case "forex":
                            e = ["forex"];
                            break;
                        case "sector":
                            e = ["sector"];
                            break;
                        case "industry":
                            e = ["industry"];
                            break;
                        case "continuous_futures":
                            e = ["futures"];
                            break;
                        default:
                            e = this._bridge.types || []
                    }
                    return {
                        query: {
                            types: e
                        },
                        tickers: this._tickers
                    }
                }
                generateScanRequest() {
                    const e = Object.assign({}, this.getScannerParams());
                    if (e.symbols = this._getSymbols(), e.columns = this.getRequestColumns(), e.sort = {
                            sortBy: E(this._sortField.value() || this._initialSortField, this.selectedIntervalId),
                            sortOrder: this._sortDirection.value() || this._initialSortDirection
                        }, e.preset = this.preset, window.language && (e.options || (e.options = {}), e.options.lang = window.language), this._bridge.onWidget && "forex" !== this.markets[0]) {
                        const t = (0, p.getMarketsByScreenerType)(this.screener_type)[this.markets[0]];
                        t && t.stocks && t.stocks.length && (e.symbols.query.exchanges = t.stocks.map((e => "NYSE ARCA" === e ? "AMEX" : e)), this._bridge.unavailableWidgetExchanges && this._bridge.unavailableWidgetExchanges.length && (e.symbols.query.exchanges = this._getFilteredExchangesForWidget(e.symbols.query.exchanges)))
                    }
                    if (e._groups.length > 0 && (e.symbols.groups = e._groups), delete e._groups, "predefined_filter" === this.currentFilterSetId()) {
                        const t = this.getFilterSetById("predefined_filter");
                        if (e.symbols || (e.symbols = {}), (0, g.merge)(e.symbols, t.symbols), t.content && t.content.filters)
                            for (const [o, r] of Object.entries(t.content.filters))
                                if (Array.isArray(r))
                                    for (let t = 0; t < r.length; ++t) {
                                        const i = r[t];
                                        i.operator && "nequal" === i.operator && e.filter.push({
                                            left: o,
                                            operation: i.operator,
                                            right: i.value
                                        })
                                    } else {
                                        let t = {};
                                        void 0 !== r.operator && void 0 !== r.value ? t = {
                                            left: o,
                                            operation: r.operator,
                                            right: r.value
                                        } : void 0 !== r && void 0 !== r.operator ? (t = {
                                            left: o,
                                            operation: r.operator
                                        }, r.right && void 0 !== r.right && (t.right = r.right)) : void 0 !== r && (t = {
                                            left: o,
                                            operation: "equal",
                                            right: r
                                        }), "earnings_release_next_date,earnings_release_date" === t.left && (t.left = "earnings_release_date,earnings_release_next_date");
                                        e.filter.some((e => (0, yo.default)(t, e) || e.left === t.left && e.operation === t.operation)) || e.filter.push(t)
                                    }
                    }
                    for (let t = 0; t < e.columns.length; ++t) e.columns[t] = E(e.columns[t], this.selectedIntervalId);
                    if (Xe[this.searchField].searchValue) {
                        const t = {
                            left: !Xe.description.disabled && Xe.description.checked ? `${this.searchField},description` : this.searchField,
                            operation: "match",
                            right: Xe[this.searchField].searchValue
                        };
                        e.filter.push(t)
                    }
                    if (this._bridge.screener_field_match && e.filter.push({
                            left: this._bridge.screener_field_match.field,
                            operation: "match",
                            right: this._bridge.screener_field_match.pattern
                        }), this._bridge.hidden_filter && (this._bridge.hidden_filter.filter && (e.filter = e.filter.concat(this._bridge.hidden_filter.filter)), this._bridge.hidden_filter.options && (e.options = Object.assign(e.options || {}, this._bridge.hidden_filter.options))), this.switchFilter && e.filter.push(this.switchFilter), this._currencySelect) {
                        const t = this._currencySelect.getPriceConversionObject();
                        t && (e.price_conversion = t)
                    }
                    return this.eodRestriction.value() !== Wt.None ? e.options.data_restrictions = "PREV_BAR" : delete e.options.data_restrictions, e
                }
                getRequestColumns() {
                    const e = [gt.Stock, gt.Sector, gt.Industry].includes(this.screener_type) ? ["currency", "fundamental_currency_code"] : [];
                    return Array.from(new Set([...this.fieldsOrder.value(), ...this._view.table.additionalColumns, ...e]))
                }
                getDownloadData() {
                    const e = this._prevRequest ? (0, g.clone)(this._prevRequest) : this.generateScanRequest();
                    delete e.range;
                    const t = this.fieldsOrder.value().slice(0);
                    for (let o = 0; o < t.length; ++o) {
                        const r = t[o];
                        e.columns[o] = E(r, this.selectedIntervalId)
                    }
                    return new Promise((t => {
                        this._sendScanRequest(JSON.stringify(e), (e => {
                            t(JSON.parse(e))
                        }))
                    }))
                }
                scan(e, t, o, r = !1) {
                    if (!r && this._bridge.visible && !0 !== this._bridge.visible.value()) return;
                    const i = JSON.stringify(e);
                    this.loading = !0, this.loadingStart.fire(t && !o);
                    const n = Date.now(),
                        l = function(e) {
                            const t = e.map(((e, t) => [e, t]));
                            return new Map(t)
                        }(e.columns);
                    if (this._bridge.isUnavailableWidgetMarket) return void this._view.display({
                        data: []
                    }, l);
                    const s = (t, o) => {
                            this.loading = !1;
                            const r = Date.now() - n,
                                i = JSON.parse(t);
                            this._shouldRerender(t, e) && (this._view.display(i, l, o), this._prevScanData = t, this._prevRequestData = (0, g.clone)(e)), this.isServerRender() && i.request && (i.request.symbols && i.request.symbols.tickers && (this._initTickers = i.request.symbols.tickers, this._tickers = this._initTickers), this._options = i.request.options), this.loadingComplete.fire();
                            if (null !== location.pathname.match(/earnings\/{0,1}$/i) && !this.isServerRender()) {
                                const e = "error" === o ? "error" : "ok",
                                    t = void 0 !== i.status && 0 !== i.status ? i.status : "error" === e ? 400 : 200;
                                pn.telemetry.sendReport("calendars", "earnings_http_status", {
                                    value: t,
                                    additional: {
                                        source: "ScreenerWidget"
                                    }
                                }), pn.telemetry.sendReport("calendars", "earnings_response_time_frame", {
                                    value: r,
                                    additional: {
                                        source: "ScreenerWidget"
                                    }
                                }), pn.telemetry.sendReport("calendars", `earnings_${e}`)
                            }
                        },
                        a = (e, t) => {
                            const o = Date.now() - n;
                            this.loading = !1, this._view.display(e, l, t), this.loadingComplete.fire();
                            if (null !== location.pathname.match(/earnings\/{0,1}$/i) && !this.isServerRender()) {
                                const r = "error" === t ? "error" : "ok",
                                    i = void 0 !== e.status && 0 !== e.status ? e.status : "error" === r ? 400 : 200;
                                pn.telemetry.sendReport("calendars", "earnings_http_status", {
                                    value: i,
                                    additional: {
                                        source: "ScreenerWidget"
                                    }
                                }), pn.telemetry.sendReport("calendars", "earnings_response_time_frame", {
                                    value: o,
                                    additional: {
                                        source: "ScreenerWidget"
                                    }
                                }), pn.telemetry.sendReport("calendars", `earnings_${r}`)
                            }
                        };
                    this.isServerRender() ? s(window.initData.screener_data) : this._markedSymbolsFilter && this._markedSymbolsFilter.isActive() && !this._tickers.length ? this._view.display({
                        data: []
                    }, l) : (this.scanRequest && 4 !== this.scanRequest.readyState && this.scanRequest.abort(), this.scanRequest = this._sendScanRequest(i, s), this.scanRequest.fail(a), this.trackEvent("Scan request"), window.initData.filter_id && delete window.initData.filter_id)
                }
                preventPrevScanRequest() {
                    this.loading && this.scanRequest && (this.scanRequest.abort(), this.scanRequest = null)
                }
                _shouldRerender(e, t) {
                    return !this._isPrevScanDataEqual(e) || !this._isPrevRequestDataEqual(t)
                }
                _isPrevScanDataEqual(e) {
                    return this._prevScanData === e
                }
                _isPrevRequestDataEqual(e) {
                    return (0, yo.default)(e, this._prevRequestData)
                }
                isFieldSetChanged() {
                    if (this._bridge.onWidget) return !1;
                    const e = this.currentFieldSetId(),
                        t = e && this.getFieldSetById(e);
                    if (!e || !t) return !0;
                    const o = t.content.slice().filter(Hn),
                        r = this.fieldsOrder.value().slice().filter(Hn),
                        i = !Xe.type.disabled && -1 !== t.content.indexOf("type") !== Xe.type.checked,
                        n = !Xe.description.disabled && -1 !== t.content.indexOf("description") !== Xe.description.checked;
                    return o.join() !== r.join() || i || n
                }
                applyFieldSetContent(e) {
                    for (const t in Xe) Xe[t].checked = -1 !== e.indexOf(t);
                    this.fieldSetChanged.fire(e.filter((e => !0 !== Xe[e].hiddenColumn)))
                }
                applyFieldSetImpl(e, t, o = !0) {
                    const r = this.getFieldSetById(e),
                        i = r.content.filter((e => Xe[e] && !Xe[e].disabled));
                    if (this.applyFieldSetContent(i), t || this.update(), this._view.setFieldSet(e), this.settingsSaver.setValue(this.settingKey + ".fieldSetId", r.id, {
                            forceFlush: !0
                        }), this._view.updateFavoritesToolbar(), !t) {
                        const t = this.defaultFieldSets.find((t => t.id === e)) ? e : "custom";
                        this.trackEvent(`Apply field set ${t}`)
                    }
                    o && this._sendXWindowEvent("screener.apply-field-set", JSON.stringify({
                        setId: e,
                        initial: t,
                        settingKey: this.settingKey
                    }))
                }
                applyFieldSet(e, t, r) {
                    t || r || !this.isFieldSetChanged() ? this.applyFieldSetImpl(e, t) : new Promise((e => {
                        this._bridge.onWidget ? e() : this._view._popups.showConfirmDialog(o.i18next(null, void 0, o(716801))).then((t => {
                            t ? this._view.popups.confirmAndSaveCurrentFieldSet().then(e, (t => {
                                t && Vn.logError(t), e()
                            })) : e()
                        }))
                    })).then((() => {
                        this.applyFieldSetImpl(e, t)
                    }))
                }
                isFilterSetChanged() {
                    if (this._bridge.onWidget) return !1;
                    const e = this.currentFilterSetId(),
                        t = e && this.getFilterSetById(e);
                    if (!e || !t) return !0;
                    const o = this.markets || [this.market];
                    ["forex", "crypto"].includes(o[0]) && delete t.content.filters.is_primary;
                    const r = this.currentFilterState(),
                        i = {};
                    if (t.content.filters)
                        for (const e of Object.keys(t.content.filters)) {
                            const o = t.content.filters[e],
                                r = Be(o.operator),
                                n = Be(o.value);
                            (r && n || !r && !n) && (i[e] = o)
                        }
                    if (t.content.options && r.options) {
                        if (r.options.active_symbols_only !== t.content.options.active_symbols_only) return !0
                    }
                    const n = r.filters,
                        l = Object.keys(i).concat(Object.keys(n)).filter(((e, t, o) => o.indexOf(e) === t));
                    for (let e = 0; e < l.length; ++e) {
                        const t = l[e];
                        if (!i.hasOwnProperty(t) || !n.hasOwnProperty(t)) return !0;
                        if (Array.isArray(i[t]) ^ Array.isArray(n[t])) return !0;
                        if (Array.isArray(i[t]) && Array.isArray(n[t]) && i[t].sort(this.numericSorter).join() !== n[t].sort(this.numericSorter).join() || !Array.isArray(i[t]) && !(0, yo.default)(i[t], n[t])) return !0
                    }
                    return !!(t.content.sort_direction && t.content.sort_direction !== r.sort_direction || t.content.sort_field && t.content.sort_field !== r.sort_field)
                }
                currentFilterState() {
                    const e = {};
                    for (const t in Xe) {
                        const o = Xe[t].value;
                        if (["is_primary", "active_symbol"].includes(t)) {
                            if (!o) continue;
                            e[t] = {
                                operator: "equal",
                                value: !0
                            }
                        } else Xe[t].control && o && ("object" == typeof o ? "condition" === Xe[t].control ? Be(o.operator) || Be(o.value) || (e[t] = o) : Object.keys(o).some((e => !!o[e])) && (e[t] = o) : e[t] = o)
                    }
                    return {
                        filters: e,
                        sort_field: this._sortField.value() || this._initialSortField,
                        sort_direction: this._sortDirection.value() || this._initialSortDirection,
                        options: this._options
                    }
                }
                saveFieldSet(e, t) {
                    return this._view.$fieldSetsButton.toggleClass("i-disabled", !0), e.type = "fieldSet", e.screener_type = this.screener_type, this.saveSet(e, t).then((t => {
                        this._view.$fieldSetsButton.toggleClass("i-disabled", !1);
                        const o = t && t.id && `${t.id}`;
                        return e.delete || this.fieldSetSaved.fire(), this._sendXWindowEvent("screener.save-field-set", JSON.stringify({
                            setId: e.delete ? "" : o,
                            settingKey: this.settingKey
                        })), this.applyFieldSetImpl(o), t
                    }))
                }
                saveFilterSet(e, t) {
                    return this._view.$filterSetsButton.toggleClass("i-disabled", !0), e.type = "filterSet", e.screener_type = this.screener_type, e.markets = this.markets, this.saveSet(e, t).then((t => (this._view.$filterSetsButton.toggleClass("i-disabled", !1), e.setId = t && t.id && `${t.id}`, this.applyFilterSet(t.id), e.delete ? this.filterSetDeleted.fire(e.setId) : this.filterSetSaved.fire(e.setId, e.markets, !!e.content), this._sendXWindowEvent("screener.save-filter-set", JSON.stringify({
                        setId: e.delete ? "" : e.setId,
                        settingKey: this.settingKey
                    })), t)))
                }
                saveSet(e, t) {
                    return Promise.resolve({
                        type: "POST",
                        url: "/screener/save/",
                        data: e
                    }).then(On.ajax).then((e => (e.error ? Vn.logError(e.error) : t && this.trackEvent(t), this.getUserSettings().then((() => e)))))
                }
                _isExchangeRelevant(e) {
                    return Array.isArray(e.value) ? e.value.every((t => e.range.includes(t))) : e.range.includes(e.value)
                }
                _isSubmarketRelevant(e) {
                    return (Array.isArray(e.value) ? e.value : [e.value]).every((t => e.range.includes(t)))
                }
                applyFilterSet(e, t, o = !0) {
                    const r = this.getFilterSetById(e);
                    if (r) {
                        r.content.sort_field && this._sortField.setValue(r.content.sort_field), r.content.sort_direction && this._sortDirection.setValue(r.content.sort_direction), this._options = Object.assign({}, r.content.options);
                        for (const e in Xe) r.content.filters && e in r.content.filters ? ("condition" === Xe[e].control && Array.isArray(r.content.filters[e]) && 2 === r.content.filters[e].length && (r.content.filters[e] = {
                                operator: "in_range",
                                value: r.content.filters[e]
                            }), Xe[e].value = (0, g.clone)(r.content.filters[e]), "submarket" !== e || !Xe[e].disabled && this._isSubmarketRelevant(Xe[e]) || (Xe[e].value = null), "is_primary" === e && Xe[e].disabled && (Xe[e].value = null), "condition" === Xe[e].control && Xe[e].value && (Be(Xe[e].value.value) || Be(Xe[e].value.operator)) && (Xe[e].value = null),
                            "exchange" !== e || this._isExchangeRelevant(Xe[e]) || (Xe[e].value = null)) : !1 !== Xe[e].resettableFilter && (Xe[e].value = null), this._view._resetField(e, !1, !0);
                        this._options.hasOwnProperty("active_symbols_only") && (!0 === this._options.active_symbols_only && (Xe.active_symbol.value = !0), delete this._options.active_symbols_only), this.saveFiltersSettings(), !0 === t ? (this._view.setFilterSet(e), this.filterSetChanged.fire(e)) : this.updateImpl((() => {
                            this._view.setFilterSet(e), this.filterSetChanged.fire(e)
                        }), null, !0), this.settingsSaver.setValue(this.settingKey + ".filterSetId", r.id, {
                            forceFlush: !0
                        }), this.trackEvent("Apply filter set"), o && this._sendXWindowEvent("screener.apply-filter-set", JSON.stringify({
                            setId: e,
                            doNotUpdate: t,
                            settingKey: this.settingKey
                        }))
                    }
                }
                saveFiltersSettings() {
                    this.settingsSaver.setValue(this.settingKey + ".sort_direction", this._sortDirection.value() || this._initialSortDirection), this.settingsSaver.setValue(this.settingKey + ".sort_field", this._sortField.value() || this._initialSortField)
                }
                getUserSettings() {
                    const e = {
                        filterSets: [],
                        fieldSets: []
                    };
                    return this.isServerRender() ? this.favoriteFieldSets = this.defaultFieldSets.map((e => e.id)) : this.favoriteFieldSets = this.settingsSaver.getJSON(this.settingKey + ".favoriteFieldSets", this.defaultFieldSets.map((e => e.id))), window.is_authenticated ? new Promise((t => {
                        On.get("/screener/settings/", {
                            screener_type: this.screener_type
                        }).done((o => {
                            (o = o || e).filterSets = o.filterSets.map((e => {
                                const t = JSON.parse(e.content);
                                var o;
                                return t.filters = (o = t.filters, Object.keys(o).forEach((e => {
                                    const t = o[e];
                                    "market_cap_basic" === e && "nempty" === t.operation && delete o[e]
                                })), o), {
                                    id: e.id + "",
                                    title: e.title,
                                    content: t
                                }
                            })), o.fieldSets = o.fieldSets.map((e => ({
                                id: e.id + "",
                                title: e.title,
                                content: JSON.parse(e.content)
                            }))), this.settings = o, t()
                        }))
                    })) : (this.settings = e, Promise.resolve())
                }
                getFieldSetById(e) {
                    const t = t => t.id == e,
                        o = this.defaultFieldSets.find(t) || (this.settings ? this.settings.fieldSets.find(t) : null);
                    return o ? Object.assign({}, o, {
                        title: (0, Ht.clean)(o.title, !0)
                    }) : null
                }
                getFilterSetById(e) {
                    if ("predefined_filter" === e) return this._bridge.predefined_filter;
                    const t = t => t.id == e,
                        o = vt.find(t) || (this.settings ? this.settings.filterSets.find(t) : null);
                    return o ? Object.assign({}, o, {
                        title: (0, Ht.clean)(o.title, !0)
                    }) : null
                }
                addFavoriteFieldSet(e) {
                    -1 === this.favoriteFieldSets.indexOf(e) && this.favoriteFieldSets.push(e), this.settingsSaver.setJSON(this.settingKey + ".favoriteFieldSets", this.favoriteFieldSets, {
                        forceFlush: !0
                    }), this._view.updateFavoritesToolbar(), this.trackEvent("Add field set to favorites"), this._sendXWindowEvent("screener.add-field-set-to-favorites", JSON.stringify({
                        settingKey: this.settingKey,
                        date: Date.now()
                    }))
                }
                removeFavoriteFieldSet(e) {
                    this.favoriteFieldSets = this.favoriteFieldSets.filter((t => t !== e)), this.settingsSaver.setJSON(this.settingKey + ".favoriteFieldSets", this.favoriteFieldSets, {
                        forceFlush: !0
                    }), this._view.updateFavoritesToolbar(), this._sendXWindowEvent("screener.remove-field-set-from-favorites", JSON.stringify({
                        settingKey: this.settingKey,
                        date: Date.now()
                    }))
                }
                currentFieldSetId() {
                    return this.isServerRender() ? window.initData.fieldset_id : this.settingsSaver.getValue(this.settingKey + ".fieldSetId", this.defaultFieldSets[0].id)
                }
                currentFilterSetId() {
                    const e = vt.find((e => e.hasOwnProperty("disabled") && !e.disabled)) || vt[0];
                    return window.initData.filter_id || this.settingsSaver.getValue(this.settingKey + ".filterSetId", e.id)
                }
                getCurrentState() {
                    return {
                        requestParams: this._prevRequest || "none",
                        fieldSet: this.currentFieldSetId(),
                        filterSet: this.currentFilterSetId()
                    }
                }
                trackEvent(e) {
                    (0, cn.trackEvent)("Screener", e, this.markets.join(",") + " " + (this._bridge.standalone ? "standalone" : "on chart"))
                }
                numericSorter(e, t) {
                    return e > t ? 1 : -1
                }
                invalidateRequest() {
                    delete this._prevRequest
                }
                get selectedIntervalId() {
                    if (!this._bridge.hide_controls) {
                        if (this.eodRestriction.value() !== Wt.None) return "1D";
                        const e = this.settingsSaver.getValue(`${this.settingKey}.interval-id`, M);
                        return (this._bridge.onWidget || (0, _n.enabled)(Qt.ProductFeaturesEnum.SCREENER_INTERVALS) && -1 !== (0, _n.getConfig)(Qt.ProductFeaturesEnum.SCREENER_INTERVALS).interval.indexOf(e)) && A(e) ? e : M
                    }
                }
                setSelectedIntervalId(e) {
                    this.settingsSaver.setValue(`${this.settingKey}.interval-id`, e, {
                        forceFlush: !0
                    }), this._sendXWindowEvent("screener.change-selected-interval-id", JSON.stringify({
                        settingKey: this.settingKey,
                        id: e
                    }));
                    const t = A(e);
                    t && this.trackEvent(`Apply timeframe ${t.id}`)
                }
                get selectedGroups() {
                    return JSON.parse(this.settingsSaver.getValue(`${Un}.screener-forex.groups`, '["Major","Minor"]')).map((e => Ae[e] || e))
                }
                setSelectedGroups(e) {
                    const t = Object.keys(Ae),
                        o = e.map((e => t.find((t => Ae[t] === e)) || e));
                    this.settingsSaver.setValue(`${Un}.screener-forex.groups`, JSON.stringify(o), {
                        forceFlush: !0
                    }), this.trackEvent("Change selected groups")
                }
                set markets(e) {
                    const t = Array.isArray(e) ? e : [e],
                        o = JSON.stringify(t);
                    this.settingsSaver.setValue(`${Un}.${this.settingKey}.market`, o, {
                        forceFlush: !0
                    }), this.trackEvent("Change market"), this._sendXWindowEvent("screener.market-changed", JSON.stringify({
                        settingKey: this.settingKey,
                        date: Date.now()
                    }))
                }
                get preset() {
                    return window.initData.screener_preset
                }
                get markets() {
                    const e = (0, p.getDefaultMarketForLocale)(Un, this.screener_type),
                        t = Object.keys((0, p.getMarketFieldValuesByScreenerType)(this.screener_type)),
                        o = this.settingsSaver.getValue(`${Un}.${this.settingKey}.market`, JSON.stringify([e]));
                    let r;
                    if (this.settingsSaver.getBool(`${Un}.${this.settingKey}.is-entire-world`, !1)) r = t;
                    else try {
                        r = JSON.parse(o), Array.isArray(r) && !r.some((e => !t.includes(e))) || (r = [e])
                    } catch (i) {
                        r = i instanceof SyntaxError && t.includes(o) ? [o] : [e]
                    }
                    if (window.initData.screener_market) return [window.initData.screener_market];
                    if (!(0, En.isGlobalScreenerAvailable)() && r.length > 1) return r = [e], r;
                    return r.every((e => t.includes(e))) ? r : [e]
                }
                set isEntireWorld(e) {
                    this.settingsSaver.setValue(`${Un}.${this.settingKey}.is-entire-world`, e, {
                        forceFlush: !0
                    })
                }
                get isEntireWorld() {
                    const e = this.settingsSaver.getBool(`${Un}.${this.settingKey}.is-entire-world`, !1);
                    return !(!(0, En.isGlobalScreenerAvailable)() && this.markets.length > 1) && e
                }
                get timezone() {
                    return function(e) {
                        const t = (0, p.getMarketsByScreenerType)("stock")[e];
                        return t ? t.timezone : null
                    }(this.markets[0])
                }
                _verifyAllSetsChanges(e) {
                    return (!0 === e ? Promise.resolve() : new Promise(((e, t) => {
                        this._bridge.onWidget ? e() : this.isFieldSetChanged() ? this._view.popups.showConfirmDialog(o.i18next(null, void 0, o(716801))).then((t => {
                            t ? this._view.popups.confirmAndSaveCurrentFieldSet().then(e, (t => {
                                t && Vn.logError(t), e()
                            })) : e()
                        })) : e()
                    }))).then((() => !0 === e ? Promise.resolve() : new Promise(((e, t) => {
                        this._bridge.onWidget ? e() : this.isFilterSetChanged() ? this._view.popups.showConfirmDialog(o.i18next(null, void 0, o(60440))).then((t => {
                            t ? this._view.popups.confirmAndSaveCurrentFilterSet().then(e, (t => {
                                t && Vn.logError(t), e()
                            })) : e()
                        })) : e()
                    }))))
                }
                setMarket(e, t, o) {
                    const r = Array.isArray(e) ? e : [e];
                    return !0 !== t && (0, yo.default)(r, this.markets) ? Promise.reject() : (this.markets = r, this._verifyAllSetsChanges(o).then((() => this.loadingStart.fire())).then((() => this.getMetaInfo())).then((() => {
                        this.defaultFieldSets = Mt({
                            screenerType: this.screener_type,
                            isCompact: this.isServerRender(),
                            markets: this.markets,
                            subtype: "",
                            isOnWidget: this._bridge.onWidget
                        });
                        let e = this.currentFilterSetId();
                        const t = this.defaultFilterSets.find((t => t.id === e));
                        if (t && t.disabled) {
                            const t = this.defaultFilterSets.find((e => !e.disabled));
                            e = t ? t.id : ""
                        }
                        this.applyFieldSet(this.currentFieldSetId(), !0), this.applyFilterSet(e, !0), this.invalidateRequest(), this._updateEodRestriction(), this.update()
                    })))
                }
                _updateEodRestriction() {
                    const e = {
                        markets: this.markets,
                        isPro: (0, mn.isPro)(window.user),
                        isAnonymous: !window.is_authenticated,
                        screenerType: this.screener_type,
                        onWidget: (0, kr.isExternalWidget)(this._bridge)
                    };
                    this.eodRestriction.setValue(function(e) {
                        const {
                            screenerType: t,
                            markets: o,
                            onWidget: r,
                            isPro: i,
                            isAnonymous: n
                        } = e;
                        if (o.length > 1) return Wt.None;
                        if ("stock" !== t) return Wt.None;
                        const l = (0, p.getExchangesByMarkets)(o);
                        if (r) return l.every(Jt.isEmbedUnrestrictedExchange) ? Wt.None : Wt.Widget;
                        if (i) return Wt.None;
                        const s = l.map(Jt.getProductIdFromStockExchange);
                        return s.some((e => (0, Kt.isIDCExchange)(e, !0))) && (n || s.some((e => !!e && (0, Yt.isUserNeedSignAgreement)(e)))) ? Wt.Site : Wt.None
                    }(e))
                }
                changeScreenerType(e) {
                    return e === this.screener_type ? Promise.reject() : (this.trackEvent("Change screener type"), this._verifyAllSetsChanges().then((() => {
                        this.disabled.setValue(!0), this.marketChangeProcess = !0, this.screener_type = e, this.settingsSaver.setValue("screener.selected_type_on_chart", e, {
                            forceFlush: !0
                        }), this.settingKey = zn[this.screener_type] || zn.stock, this.defaultFieldSets = Mt({
                            screenerType: this.screener_type,
                            markets: this.markets,
                            isCompact: this.isServerRender(),
                            subtype: "",
                            isOnWidget: this._bridge.onWidget
                        }), tt(this.screener_type), ft(this.markets);
                        const t = this.selectedGroups;
                        Xe.sector.value = Array.isArray(t) && t[0] === o.i18next(null, void 0, o(882675)) ? null : t
                    })).then((() => this.loadingStart.fire())).then((() => this.getMetaInfo())).then((() => this.getUserSettings())).then((() => {
                        this._checkCurrentSets(), this.applyFieldSet(this.currentFieldSetId(), !0), this.applyFilterSet(this.currentFilterSetId(), !0)
                    })).then((() => {
                        let e = this.currentFilterSetId();
                        const t = this.defaultFilterSets.find((t => t.id === e));
                        if (t && t.disabled) {
                            const t = this.defaultFilterSets.find((e => !e.disabled));
                            e = t ? t.id : ""
                        }
                        this.applyFilterSet(e, !0), this.invalidateRequest(), this._updateEodRestriction(), this.updateImpl(void 0, void 0, void 0, void 0, void 0, !0), this.marketChangeProcess = !1, this.loadingComplete.subscribe(null, (() => {
                            this.disabled.setValue(!1)
                        }), !0)
                    })))
                }
                backendUrl(e) {
                    return (0, hn.getBackendUrl)(this.markets, e)
                }
                onLoginStateChange(e) {
                    e || this.getUserSettings().then((() => this.applyFieldSet(this.currentFieldSetId(), !0))).then((() => this.setMarket(this.markets, !0, !0))).then((() => this._view.updateMarketButton()))
                }
                showNoticeIfNoFilters(e) {
                    let t;
                    if (e) {
                        const o = this.getFilterSetById(e);
                        t = o && o.content
                    } else t = this.currentFilterState();
                    return (!t || !Object.keys(t.filters || {}).length) && (this._view.popups.showNotice(o.i18next(null, void 0, o(957507)), o.i18next(null, void 0, o(824902))), !0)
                }
                bindScrollToBottom(e) {
                    const t = () => {
                            this.loading || this.update(null, !0)
                        },
                        o = () => {
                            On(window).bind("scrollto", {
                                to: "bottom",
                                tolerance: e
                            }, t), this.loadingComplete.unsubscribe(null, o)
                        };
                    this.loadingComplete.subscribe(null, o)
                }
                get isFastRefresh() {
                    return ["forex", "crypto"].includes(this.screener_type)
                }
                get refreshInterval() {
                    if (this.isFastRefresh && !this._bridge.onWidget) {
                        if (this._bridge.hide_controls) return 10;
                        if (!window.is_authenticated) return -1;
                        const e = this.settingsSaver.getInt(this.settingKey + ".refreshInterval", -1) || -1;
                        return 1 === e ? 10 : e
                    }
                    return window.user && window.user.is_pro && this.settingsSaver.getInt(this.settingKey + ".refreshInterval", -1) || -1
                }
                set refreshInterval(e) {
                    this.settingsSaver.setValue(this.settingKey + ".refreshInterval", e, {
                        forceFlush: !0
                    }), this._view.resetRefreshCounter(), -1 !== e && this.trackEvent("Set refresh interval")
                }
                get view() {
                    return this._view
                }
                get searchField() {
                    return "sector" === this.screener_type || "industry" === this.screener_type ? "description" : "crypto_mkt" === this.screener_type ? "sector" : "name"
                }
                get screenerType() {
                    return this.screener_type
                }
                get screenerBridge() {
                    return this._bridge
                }
                applySwitch(e) {
                    if (delete this._bridge.screener_field_match, "crypto_mkt" === this.screener_type) this.switchFilter = {
                        left: "name",
                        operation: "match",
                        right: e + "$"
                    };
                    else if ("bonds" === this.screener_type) {
                        this.switchFilter = {
                            left: "description",
                            operation: "yields" === e ? "match" : "nmatch",
                            right: "YIELD$"
                        };
                        const t = "yields" === e ? o.i18next(null, {
                            context: "Bonds"
                        }, o(568461)) : o.i18next(null, void 0, o(862578));
                        Xe.close.title = t, Xe.close.shortTitle = t, this._view.table.setColumnTitle("close", t)
                    }
                    this.update()
                }
                hasMarkedSymbols() {
                    return Ot.enabled("marked_symbols") && !this._bridge.marked_symbols_disabled
                }
                _screenerSubtype() {
                    return this._bridge.screener_subtype || ""
                }
                _buildRequestData(e) {
                    if ("global" === this.markets[0]) {
                        const t = JSON.parse(e);
                        return delete t.markets, JSON.stringify(t)
                    }
                    return e
                }
                _sendScanRequest(e, t) {
                    const o = {
                        type: "POST",
                        url: this._getScanUrl("scan"),
                        data: this._buildRequestData(e),
                        success: t,
                        dataType: "text",
                        xhrFields: {
                            withCredentials: !Boolean(this._bridge.onWidget)
                        }
                    };
                    return On.ajax(o)
                }
                _getFilteredExchangesForWidget(e) {
                    return e.filter((e => !this._bridge.unavailableWidgetExchanges.includes(e)))
                }
                _getScanUrl(e) {
                    const t = new URL(this.backendUrl() + e),
                        o = window.TradingView && window.TradingView.widgetCustomer || "";
                    return o && In[o] ? t.searchParams.append("api_key", In[o]) : (0, kr.isExternalWidget)(this._bridge) && t.searchParams.append("api_key", "widget_user_token"), t.searchParams.append("label-product", (0, kr.isChartPage)(this._bridge) ? `underchart-screener-${this.screener_type}` : `screener-${this.screener_type}-old`), t.toString()
                }
            }(ll)
        },
        786284: (e, t, o) => {
            "use strict";
            var r = o(779893);
            const i = o(735566).getLogger("CommonUI.CreateTVBlockPlugin");
            e.exports.createTvBlockWithInstance = function(e, t) {
                if (e && t) return e = e.toString(),
                    function(n, l, s) {
                        var a, c, d;
                        return "get" === n ? a = l : (c = l, "object" == typeof n && void 0 === l ? (c = n, n = "init") : "string" != typeof n && (n = "init")), "getInstance" === n ? r(this).eq(0).data(e) : "destroy" === n ? (d = r(this).eq(0).data(e)) ? void("function" == typeof d.destroy ? (o(d, "destroy", c), r(this).eq(0).removeData(e)) : i.logError("[Block Plugin] " + e + " does not support destroy command")) : void console.warn("[Block Plugin] Trying to execute destroy method of " + e + " but it has not been inited") : "get" === n ? (d = r(this).eq(0).data(e)) ? "function" == typeof d[a] ? o(d, a, s) : d[a] : void console.warn("[Block Plugin] Trying to get prop or execute method of " + e + " but it has not been inited") : r(this).each((function() {
                            var l = r(this),
                                s = l.data(e);
                            void 0 === s && (s = void 0 === c ? t(l) : t(l, c), l.data(e, s)), "init" !== n && ("function" == typeof s[n] ? o(s, n, c) : i.logError("[Block Plugin] " + e + " does not support command " + n))
                        }))
                    };

                function o(e, t, o) {
                    return void 0 === o ? e[t]() : e[t](o)
                }
            }
        },
        337793: (e, t, o) => {
            "use strict";
            o.d(t, {
                default: () => u
            });
            var r = o(786284),
                i = (o(183928), o(779893)),
                n = o(213398),
                {
                    merge: l
                } = o(536794);
            const s = o(735566).getLogger("Ui.TvControlCheckbox"),
                a = {
                    labelWrapper: '{{#hasLabel}}<label>{{#labelLeft}}<span class="tv-control-checkbox__label {{#labelAddClass}}{{labelAddClass}}{{/labelAddClass}}">{{labelLeft}}</span>{{/labelLeft}}{{> inputWrapper }}{{#labelRight}}<span class="tv-control-checkbox__label {{#labelAddClass}}{{labelAddClass}}{{/labelAddClass}}">{{labelRight}}</span>{{/labelRight}}</label>{{/hasLabel}}{{^hasLabel}}{{> inputWrapper }}{{/hasLabel}}',
                    inputWrapper: '<{{ tag }} class="{{ customClass }}{{#disabled}} i-disabled{{/disabled}}">{{^hasCheckbox}}{{> checkbox }}{{/hasCheckbox}}{{> box }}</{{ tag }}>',
                    checkbox: '<input{{#id}} id="{{ id }}"{{/id}} class="{{> checkboxClass }}" type="checkbox"{{#name}} name="{{ name }}"{{/name}}{{#checked}} checked{{/checked}}{{#disabled}} disabled{{/disabled}}>',
                    checkboxClass: "{{ customClass }}__input",
                    box: '<span class="{{ customClass }}__box {{#boxAddClass}}{{boxAddClass}}{{/boxAddClass}}">' + o(481516) + "</span>"
                },
                c = "i-inited";
            class d {
                constructor({
                    customClass: e = "tv-control-checkbox",
                    $checkbox: t,
                    tag: o,
                    id: r,
                    name: n,
                    checked: l,
                    disabled: a,
                    labelLeft: d,
                    labelRight: u,
                    labelAddClass: h,
                    boxAddClass: p
                }) {
                    this.$el = null, void 0 === o && (o = d || u ? "span" : "label");
                    const g = t instanceof i && !!t.length;
                    if (g) {
                        if (!t.is("input[type=checkbox]")) return void s.logError("`$checkbox` need to be input[type=checkbox]");
                        if (t.hasClass(c)) return;
                        this._setInputId(t, r), this._setInputClass(t, e),
                            this._setInputName(t, n), this._setInputChecked(t, l), this._setInputDisabled(t, a), l = !!t.prop("checked"), a = !!t.attr("disabled")
                    }
                    this.$el = this.render({
                        $checkbox: t,
                        hasCheckbox: g,
                        customClass: e,
                        tag: o,
                        id: r,
                        name: n,
                        checked: l,
                        disabled: a,
                        labelLeft: d,
                        labelRight: u,
                        hasLabel: d || u,
                        labelAddClass: h,
                        boxAddClass: p
                    }), this.$checkbox = g ? t : this.$el.find("input[type=checkbox]")
                }
                _setInputId(e, t) {
                    void 0 !== t && e.attr("id", t)
                }
                _setInputClass(e, t) {
                    const o = n.render(a.checkboxClass, {
                        customClass: t
                    });
                    e.addClass(o)
                }
                _setInputName(e, t) {
                    void 0 !== t && e.attr("name", t)
                }
                _setInputChecked(e, t) {
                    void 0 !== t && e.prop("checked", !!t)
                }
                _setInputDisabled(e, t) {
                    void 0 !== t && (t ? e.setAttribute("disabled", "disabled") : e.removeAttr("disabled"))
                }
                render(e) {
                    const t = e.$checkbox,
                        o = i(n.render(a.labelWrapper, e, a));
                    if (e.hasCheckbox) {
                        o.insertBefore(t);
                        o.find("." + e.customClass).andSelf().filter("." + e.customClass).eq(0).prepend(t.detach()), t.addClass(c)
                    }
                    return o
                }
                set checked(e) {
                    this._setInputChecked(this.$checkbox, !!e)
                }
                get checked() {
                    return !!this.$checkbox.prop("checked")
                }
            }
            i.fn.tvControlCheckbox = (0, r.createTvBlockWithInstance)("tv-control-checkbox", (function(e, t = {}) {
                return new d(l(t, {
                    $checkbox: e
                }))
            }));
            const u = d
        },
        810047: (e, t, o) => {
            "use strict";
            var r = o(444372),
                i = o(778785),
                n = (o(919239), o(786284)),
                l = (o(236550), o(779893)),
                s = o(213398),
                a = o(725977);
            const c = {
                wrap: '<span class="tv-control-select__wrap tv-dropdown-behavior {{ class }}{{# touch }} tv-control-select__wrap--touch{{/ touch }}{{# disabled }} i-disabled{{/ disabled }}{{# readonly }} tv-control-select__wrap--readonly{{/ readonly}}"><span class="tv-control-select__control{{^ touch }} tv-dropdown-behavior__button{{/ touch }}{{# disabled }} i-disabled{{/ disabled }}"><span class="tv-control-select__control-inner"></span></span>{{^ touch }}<span class="tv-control-select__dropdown tv-dropdown-behavior__body {{ dropdown_class }} i-hidden"><span class="tv-control-select__scroll tv-dropdown-behavior__scroll"><span class="tv-dropdown-behavior__inscroll">{{> route }}</span></span></span>{{/ touch }}<span class="tv-control-select__caret js-dropdown-toggle"></span></span>',
                route: "{{# items }}{{# option }}{{> option }}{{/ option }}{{^ option }}{{# optgroup }}{{> optgroup }}{{/ optgroup }}{{/ option }}{{/ items }}",
                optgroup: '{{# label }}<span class="tv-dropdown-behavior__item tv-control-select__optgroup-label">{{ label }}</span>{{/ label }}{{> route }}{{# separator }}<hr class="tv-control-select__optgroup-separator">{{/ separator }}',
                option: `<span data-id="{{ id }}" class="tv-dropdown-behavior__item tv-control-select__option{{# disabled }} i-disabled{{/ disabled }}">\n\t\t\t<span class="tv-control-select__option-wrap">\n\t\t\t{{# multiple }}\n\t\t\t\t<span class="tv-control-checkbox">\n\t\t\t\t\t<input class="tv-control-checkbox__input" type="checkbox" {{# selected }} checked{{/ selected }}>\n\t\t\t\t\t<span class="tv-control-checkbox__box">${o(481516)}</span>\n\t\t\t\t</span>\n\t\t\t\t<span class="tv-control-checkbox__label">{{ label }}</span>\n\t\t\t{{/ multiple }}\n\t\t\t{{^ multiple }}\n\t\t\t\t{{ label }}\n\t\t\t{{/ multiple }}\n\t\t\t</span>\n\t\t</span>`
            };
            class d {
                constructor(e = {}) {
                    this._options = Object.assign({
                        noAnimation: !0
                    }, e), this.touch = i.mobiletouch, this.$select = this._options.$select, this._selectElement = this.$select[0], this.multiple = Boolean(this.$select.attr("multiple")), this._minDisplayCount = this._options.minDisplayCount || 1, this._emptyString = this._options.emptyString || r.t(null, {
                        context: "combobox_input"
                    }, o(589917)), this._defaultPlaceHoder = this._options.defaultPlaceHoder || !1, this.disabled = Boolean(this.$select.is(":disabled")), this.readonly = this._options.readonly, this.options = [], this.filterQuery = [], this.items = this._parseDomItems(this.$select), this._render(), e.initialValue && this.val(e.initialValue), this.$el.insertBefore(this.$select), this.$select.detach().addClass("i-inited").appendTo(this.$el)
                }
                val(e) {
                    this.multiple ? this._setMultipleValues(e) : this._setSingleValue(this._findOption(e))
                }
                enable() {
                    this.disabled = !1, this.$el.add(this.$dropdown).removeClass("i-disabled"), this.touch || (this.$el.tvDropdown("enable"), this.$control.attr("tabindex", this.$select.attr("tabindex") || 0))
                }
                disable() {
                    this.disabled = !0, this.$el.add(this.$dropdown).addClass("i-disabled"), this.touch || (this.$el.tvDropdown("disable"), this.$control.removeAttr("tabindex"))
                }
                setReadonly(e) {
                    this.readonly = e, this.$el.toggleClass("tv-control-select__wrap--readonly", e), this.$controlInner.toggleClass("tv-control-select__control-inner--readonly", e), this.$el.tvDropdown("setReadonly", e)
                }
                toggle() {
                    this.disabled || this.readonly || (this.touch ? this.$select.click() : this.$el.tvDropdown("toggle"))
                }
                open() {
                    this.disabled || this.readonly || (this.touch ? this.$select.click() : this.$el.tvDropdown("open"))
                }
                close() {
                    this.disabled || this.readonly || (this.touch ? this.$select.click() : (this._focusOption(this._selectElement.selectedIndex), this.$el.tvDropdown("close")))
                }
                destroy() {
                    this.$select.off("change"), this.$dropdown && this.$dropdown.off("click"), this.$select.removeClass("i-inited").insertBefore(this.$el), this.$el.tvDropdown("destroy"), this.$el.remove()
                }
                updateItems() {
                    this.options = [], this.items = this._parseDomItems(this.$select);
                    const e = this._renderDropdown();
                    if (!this.touch) {
                        this.$dropdown.find(".tv-control-select__option").remove();
                        const t = this.$dropdown.find(".tv-dropdown-behavior__inscroll");
                        this.$options = e.find(".tv-control-select__option");
                        for (let e = 0; e < this.$options.length; e++) {
                            const o = l(this.$options[e]),
                                r = o.data("id");
                            this.options[r] && (this.options[r].$el = o, t.append(o))
                        }
                    }
                    this.multiple ? (this._updateSelectBoxTitle(), this._updateCheckBoxes()) : this._updateSingleView(this._selectElement.selectedIndex)
                }
                _focusOption(e) {
                    const t = this.options[e].$el;
                    if (this._focusedOption = e, !this.touch) {
                        if (this._clearFocus(), t.addClass("i-active"), !this.dropdownScroll || !this.opened) return;
                        const e = this.dropdownScroll.currentPosition(),
                            o = t.outerHeight(),
                            r = t.position().top,
                            i = -e + this.dropdownScroll.getContainerHeightWithoutHeader() < r + o;
                        r < -e ? this.dropdownScroll.scrollTo(r) : i && this.dropdownScroll.scrollTo(r + o)
                    }
                }
                _setSingleValue(e) {
                    const t = this.options[e].value;
                    (this.$select.val() && this.$select.val().toString()) !== t.toString() && this.$select.val(t).trigger("change")
                }
                _updateSingleView(e) {
                    const t = this.options[e];
                    t && (this._focusOption(e), this._selectElement.selectedIndex = e, this.$controlInner.text(t.label), this.$controlInner.toggleClass("tv-control-select__control-inner--option-disabled", t.disabled))
                }
                _toggleOption(e) {
                    const t = this.options[e].value,
                        o = this.$select.val() || [],
                        r = o.indexOf(t);
                    if (-1 !== r) o.splice(r, 1);
                    else if (o.length) {
                        const e = this.options[this._findOption(t)].id,
                            r = o.find((t => this.options[this._findOption(t)].id > e));
                        o.splice(r ? o.indexOf(r) : 0, 0, t)
                    } else o.push(t);
                    this._setMultipleValues(o)
                }
                _updateCheckBoxes() {
                    const e = this.$select.val() || [];
                    for (let t = 0; t < this.items.length; t++) {
                        const o = this.items[t];
                        o.$el.find(".tv-control-checkbox__input").prop("checked", -1 !== e.indexOf(o.value))
                    }
                }
                _updateSelectBoxTitle() {
                    const e = this.$select.val() || [];
                    if (e.length && !this._defaultPlaceHoder)
                        if (e.length === this.items.length) this.$controlInner.text(r.t(null, {
                            context: "combobox_input"
                        }, o(484135)));
                        else if (e.length > this._minDisplayCount) this.$controlInner.text(r.t(null, {
                        plural: "{number} items",
                        count: e.length,
                        context: "combobox_input"
                    }, o(432121)).format(e.length));
                    else {
                        const t = e.map((e => this.options[this._findOption(e)].label));
                        this.$controlInner.text(t.join(", "))
                    } else this.$controlInner.text(this._emptyString)
                }
                _setMultipleValues(e) {
                    this.$select.find("option").prop("selected", !1);
                    for (let t = 0; t < e.length; t++) {
                        const o = e[t];
                        this.$select.find(`option[value="${o}"]`).prop("selected", !0)
                    }
                    this.$select.trigger("change")
                }
                _clearFocus() {
                    this.$options.removeClass("i-active")
                }
                _findOption(e) {
                    const t = Object.keys(this.options);
                    for (let o = 0; o < t.length; o++)
                        if (this.options[t[o]].value.toString() === e.toString()) return this.options[t[o]].id
                }
                _parseDomItems(e) {
                    const t = e.children(),
                        o = [];
                    for (let e = 0; e < t.length; e++) {
                        const r = l(t[e]);
                        let i;
                        "optgroup" === r.prop("tagName").toLowerCase() ? i = {
                            optgroup: !0,
                            separator: Boolean(this._options.showOptgroupSeparators),
                            label: r.attr("label"),
                            items: this._parseDomItems(r)
                        } : "option" === r.prop("tagName").toLowerCase() && (i = {
                            id: r[0].index,
                            option: !0,
                            label: r.text().replace(/\//g, "​$&​"),
                            value: r.attr("value"),
                            disabled: r.is(":disabled")
                        }, this.options[i.id] = i), o.push(i)
                    }
                    return o
                }
                _render() {
                    if (this.$el = this._renderDropdown(), this.$control = this.$el.find(".tv-control-select__control"), this.$controlInner = this.$el.find(".tv-control-select__control-inner"), !this.touch) {
                        this.$dropdown = this.$el.find(".tv-control-select__dropdown"), this.$options = this.$el.find(".tv-control-select__option");
                        for (let e = 0; e < this.$options.length; e++) {
                            const t = l(this.$options[e]),
                                o = t.data("id");
                            this.options[o] && (this.options[o].$el = t)
                        }
                    }
                    this.multiple ? (this._updateSelectBoxTitle(), this._updateCheckBoxes()) : (-1 === this._selectElement.selectedIndex && (this._selectElement.selectedIndex = 0), this._updateSingleView(this._selectElement.selectedIndex)), this.$select.on("change", (e => {
                        this.multiple ? (this._updateSelectBoxTitle(), this._updateCheckBoxes()) : this._updateSingleView(this._findOption(this.$select.val()))
                    })), this.touch || (this.$el.tvDropdown({
                        scroll: !0,
                        adaptBody: !0,
                        boundingElement: this._options.boundingElement,
                        maxHeight: this._options.maxHeight,
                        dropdownWidth: this._options.dropdownWidth,
                        noAnimation: this._options.noAnimation,
                        closeWithEsc: this._options.closeWithEsc
                    }), this.dropdownScroll = this.$el.tvDropdown("get", "scroll"), this.$dropdown.on("click", ".tv-control-select__option", (e => {
                        const t = parseInt(l(e.currentTarget).data("id"));
                        this.options[t] && !this.options[t].disabled && (this.multiple ? this._toggleOption(t) : (this._setSingleValue(t), this.close()))
                    })), this.$el.on("beforeOpenMenu", (() => {
                        this.opened = !0
                    })), this.$el.on("afterCloseMenu", (() => {
                        this.opened = !1, this.filterQuery = [], this.multiple || this._focusedOption.toString() === this._selectElement.selectedIndex.toString() || this._focusOption(this._selectElement.selectedIndex), this.multiple && this._clearFocus()
                    })), this.$el.on("click", (() => {
                        this.$control.focus()
                    })), this.$el.on("keydown", (e => {
                        this._filter(e)
                    })), this.disabled ? this.disable() : this.enable())
                }
                _renderDropdown() {
                    return l(s.render(c.wrap, {
                        items: this.items,
                        class: this.$select.attr("class"),
                        touch: this.touch,
                        multiple: this.multiple,
                        disabled: this.disabled,
                        readonly: this.readonly,
                        dropdown_class: this._options.addDropdownClass
                    }, c)).removeClass("tv-control-select")
                }
                _filter(e) {
                    if (9 === e.which) return void this.close();
                    if (13 === e.which && !this.opened) return;
                    if ((40 === e.which || 32 === e.which) && !this.opened) return this.open(), void e.preventDefault();
                    e.preventDefault(), this.opened || this.open();
                    const t = String.fromCharCode(e.which).toLowerCase();
                    if (t && -1 === [9, 13, 27, 38, 40].indexOf(e.which)) {
                        this.filterQuery.push(t);
                        const e = this.filterQuery.join("");
                        let o;
                        const r = Object.keys(this.options);
                        for (let t = 0; t < r.length; t++)
                            if (0 === this.options[r[t]].label.toLowerCase().indexOf(e) && !this.options[r[t]].disabled) {
                                o = this.options[r[t]].id;
                                break
                            }
                        void 0 !== o && this._focusOption(o), this.clearFilter && clearTimeout(this.clearFilter), this.clearFilter = setTimeout((() => {
                            this.filterQuery = []
                        }), 500)
                    }
                    32 !== e.which && 13 !== e.which || !this.opened || (this.multiple ? this._toggleOption(this._focusedOption) : (this._setSingleValue(this._focusedOption), this.close(), this.$el.one("keyup", (e => e.stopPropagation()))));
                    const o = e => {
                        let t;
                        if (this.options[this._focusedOption]) {
                            const o = this.options[this._focusedOption].$el[e](this.$dropdown, ".tv-control-select__option:not(.i-disabled)");
                            t = o.length ? o.data("id") : this._focusedOption
                        } else t = this.$options.first(".tv-control-select__option:not(.i-disabled)").data("id");
                        return t
                    };
                    40 === e.which && (this.filterQuery = [], this._focusOption(o("nextUntil"))), 38 === e.which && (this.filterQuery = [], this._focusOption(o("prevUntil"))), 27 === e.which && this.close()
                }
            }
            l.fn.tvControlSelect = (0, n.createTvBlockWithInstance)("tv-control-select", (function(e, t = {}) {
                return new d(a.extend(t, {
                    $select: e
                }))
            }))
        },
        236550: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                DropdownView: () => a
            });
            o(275631), o(323066);
            var r = o(786284),
                i = o(169707),
                n = o(991336),
                l = o(931924),
                s = o(779893);
            class a {
                constructor(e, t = {}) {
                    this.$el = e, this.$wrap = t.$wrap || e.find(".tv-dropdown-behavior__button"), this.$body = t.$body || e.find(".tv-dropdown-behavior__body"), this.notCloseWithCtrl = !!t.notCloseWithCtrl && t.notCloseWithCtrl, this.closeWithEsc = void 0 === t.closeWithEsc || t.closeWithEsc,
                        this.closeWithEsc && this.$el.attr("tabIndex", 0), (e.data("scroll") || t.scroll) && (this.$scroll = this.$body.find(".tv-dropdown-behavior__scroll"), this.$inScroll = this.$scroll.find(".tv-dropdown-behavior__inscroll"), this.scroll = new i.SidebarCustomScroll(this.$scroll[0], this.$inScroll[0], {
                            showTopShadow: !1,
                            showBottomShadow: !1
                        }), this.$scrollBar = s(this.scroll.getScrollBar()), this.$scrollBar && this.$scrollBar.on("mousedown.tv-dropdown-view-scroll", (() => {
                            this.offClickOutside(), s(document).on("mouseup.tv-dropdown-view-scroll", (() => {
                                this.onClickOutside(), s(document).off("mouseup.tv-dropdown-view-scroll")
                            }))
                        }))), (e.data("adaptBody") || t.adaptBody) && (this._adaptBody = !0), (e.data("adaptOnlyInScrollHeight") || t.adaptOnlyInScrollHeight) && (this._adaptOnlyInScrollHeight = !0), this._fitScreen = e.data("fitScreen") || t.fitScreen, this._maxHeight = e.data("maxHeight") || t.maxHeight, this._dropdownWidth = e.data("dropdownWidth") || t.dropdownWidth, this._boundingElement = t.boundingElement, this.$wrap.add(e.find(".js-dropdown-toggle")).on("click", (e => {
                            s(e.currentTarget).hasClass("js-prevent-dropdown") || this.toggle()
                        })), this._checkIgnoreClickOutside = [], l.enabled("embed_resizer_overrides") && n.EmbedViewportDimensionsProvider.getInstance().startListening()
                }
                toggle() {
                    this.opened ? this.close(!0) : this.open()
                }
                open() {
                    this.opened || this.disabled || this.readonly || (this.$el.trigger("beforeOpenMenu"), this.$body.removeClass("i-hidden").addClass("i-opened"), this.$wrap.addClass("i-dropped"), this.$el.addClass("i-opened"), "horz" === this._fitScreen && this.fitHorizontally(), this._adaptBody && this.adaptBody(), this.onClickOutside(), this.$el.trigger("updateScroll"), this.$el.trigger("afterOpenMenu"), this.opened = !0, this.closeWithEsc && this.$el.on("keypress keyup", (e => {
                        27 === e.keyCode && this.close(!0)
                    })))
                }
                onClickOutside() {
                    setTimeout((() => {
                        this.$body.on("clickoutside", (e => {
                            this._checkIgnoreClickOutside.length && this._checkIgnoreClickOutside.some((t => t(e))) || this.close(!0)
                        }))
                    }), 0)
                }
                offClickOutside() {
                    this.$body.off("clickoutside")
                }
                setCheckIgnoreClickOutside(e) {
                    this._checkIgnoreClickOutside.push(e)
                }
                dropCheckIgnoreClickOutside(e) {
                    var t = this._checkIgnoreClickOutside.indexOf(e); - 1 !== t && this._checkIgnoreClickOutside.splice(t, 1)
                }
                close(e = !1) {
                    !this.opened || this.disabled || this.readonly || !e && this.notCloseWithCtrl && (window.event.ctrlKey || window.event.metaKey) || (this.offClickOutside(), this.$wrap.removeClass("i-dropped"), this.$el.trigger("beforeCloseMenu"), this.$body.removeClass("i-opened").addClass("i-hidden"), this.$el.removeClass("i-opened"), this.closeWithEsc && this.$el.off("keypress keyup"), this.opened = !1, this.$el.trigger("afterCloseMenu"))
                }
                isOpened() {
                    return this.opened
                }
                updateScroll() {
                    this.scroll && (this.scroll.updateScrollBar(), this.scroll.scrollToStart())
                }
                enable() {
                    this.$wrap.removeClass("i-disabled"), this.disabled = !1
                }
                disable() {
                    this.$wrap.addClass("i-disabled"), this.disabled = !0
                }
                setReadonly(e) {
                    this.readonly = e
                }
                adaptBody() {
                    const e = this.$body,
                        t = this.$wrap.get(0).getBoundingClientRect(),
                        o = this._boundingElement ? this._boundingElement.getBoundingClientRect() : {
                            top: 0,
                            bottom: window.innerHeight,
                            height: window.innerHeight
                        };
                    if (l.enabled("embed_resizer_overrides")) {
                        const e = n.EmbedViewportDimensionsProvider.getInstance().data();
                        e && (o.top = Math.max(o.top, e.top - 32), o.height = Math.min(o.height, e.height), o.bottom = Math.min(o.bottom, e.bottom))
                    }
                    const r = parseFloat(e.css("padding-top")),
                        i = parseFloat(e.css("padding-bottom")),
                        s = this.$inScroll.outerHeight(!0) + r + i;
                    if (this.scroll && this.scroll.scrollToStart(), this._adaptOnlyInScrollHeight) {
                        const r = e.find(".js-dropdown-dummy"),
                            n = r ? parseFloat(r.css("padding-bottom")) + parseFloat(r.css("margin-bottom")) : 0,
                            l = t.top + t.height + n;
                        return void this.$el.find(".tv-dropdown-behavior__scroll").css("maxHeight", o.bottom - i - l - 25)
                    }
                    const a = this._maxHeight || s,
                        c = t.top + a + 25 <= o.bottom,
                        d = o.top + 15 + a <= t.bottom;
                    let u, h = this._maxHeight || "auto";
                    if (c) u = -r;
                    else if (d) u = -a + t.height + i;
                    else {
                        u = -t.top + o.top + 15 + 25 + r + i;
                        const e = o.height - 15 - 25 - i;
                        a > e && (h = e)
                    }
                    e.css("top", u), e.height(h), this._dropdownWidth && e.width(this._dropdownWidth)
                }
                fitHorizontally() {
                    this.$body.css("marginLeft", 0);
                    const e = document.body.getBoundingClientRect(),
                        t = parseFloat(s(document.body).css("paddingRight")),
                        o = this.$body.offset();
                    o.right = o.left + this.$body.outerWidth();
                    const r = Math.max(Math.min(0, e.right - t - o.right), e.left - o.left);
                    r && this.$body.css("marginLeft", r)
                }
                destroy() {
                    this.scroll && this.scroll.destroy(), this.offClickOutside(), this.$el.find(".js-dropdown-toggle").off("click"), this.$wrap.off("click")
                }
            }
            s.fn.tvDropdown = (0, r.createTvBlockWithInstance)("tv-dropdown", (function(e, t = {}) {
                return new a(e, t)
            }))
        },
        969680: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                detectAutoDirection: () => b,
                forceLTRStr: () => h,
                forceLTRStrSsr: () => p,
                forceRTLStr: () => _,
                getLTRScrollLeft: () => m,
                getLTRScrollLeftOffset: () => v,
                isRtl: () => i,
                startWithLTR: () => u,
                stripLTRMarks: () => d,
                stripLTRStrSsr: () => g
            });
            var r = o(64531);
            const i = () => "rtl" === window.document.dir,
                n = "‎",
                l = "‪",
                s = "‫",
                a = "‬",
                c = new RegExp(n + "|" + l + "|" + s + "|" + a, "g");

            function d(e) {
                return "" !== e && i() && null != e ? e.replace(c, "") : e
            }

            function u(e) {
                return "" !== e && i() && null != e ? n + e : e
            }

            function h(e) {
                return "" !== e && i() && null != e ? l + e + a : e
            }

            function p(e) {
                return l + e + a
            }

            function g(e) {
                return e.startsWith(l) && e.endsWith(a) ? e.slice(1, -1) : e
            }

            function _(e) {
                return "" !== e && i() && null != e ? s + e + a : e
            }

            function m(e) {
                return (0, r.getNormalizedScrollLeft)(e, "rtl")
            }

            function v(e, t) {
                const o = (0, r.detectScrollType)();
                if ("indeterminate" === o) return 0;
                switch (o) {
                    case "negative":
                        t = e.clientWidth - e.scrollWidth + t;
                        break;
                    case "reverse":
                        t = e.scrollWidth - e.clientWidth - t
                }
                return t
            }
            const f = /[^\u0000-\u0040\u005B-\u0060\u007B-\u00BF\u00D7\u00F7\u02B9-\u02FF\u2000-\u200E\u2010-\u2029\u202C\u202F-\u2BFF]/,
                y = /[\u0590-\u07FF\u200F\u202B\u202E\uFB1D-\uFDFD\uFE70-\uFEFC]/;

            function b(e) {
                const t = f.exec(e);
                return t ? y.test(t[0]) ? "rtl" : "ltr" : ""
            }
        },
        383913: (e, t, o) => {
            "use strict";
            o.d(t, {
                availableOffers: () => i
            });
            var r = o(803912);
            const i = new class {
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
                    return window.user.available_offers || (window.user.available_offers = {}), this._updateOffersPromise || (this._updateOffersPromise = (0, r.fetch)("/api/v1/offers/", {
                        method: "GET",
                        credentials: "include"
                    }).then((async e => {
                        const t = await e.json();
                        return delete this._updateOffersPromise, this._isInvalid = !1, this._offers = Object.entries(t).reduce(((e, [t, o]) => (o && (e[t] = o), e)), {}), window.user.available_offers = this._offers, t
                    })).catch((() => ({})))), this._updateOffersPromise
                }
            }
        },
        184026: (e, t, o) => {
            "use strict";
            var r;

            function i(e) {
                return !(!e || !Object.keys(e).length)
            }

            function n(e) {
                return !!e.is_trial
            }

            function l(e) {
                return !!e ? .pro_plan
            }

            function s(e) {
                return l(e) && !n(e)
            }

            function a(e) {
                return e.type === r.ProPlan
            }

            function c(e) {
                return e.type === r.Exchange
            }

            function d(e) {
                return e ? c(e) || function(e) {
                    return e.type === r.Coins
                }(e) ? e.text_id ? ? "" : e.discount_text_id ? ? e.text_id ? ? "" : ""
            }
            o.d(t, {
                    ProductType: () => r,
                    getProductId: () => d,
                    isExchange: () => c,
                    isPaidPro: () => s,
                    isPlan: () => a,
                    isPro: () => l,
                    isProductDefined: () => i,
                    isTrial: () => n
                }),
                function(e) {
                    e[e.ProPlan = 1] = "ProPlan", e[e.NewsFeed = 3] = "NewsFeed", e[e.Exchange = 4] = "Exchange", e[e.Connection = 6] = "Connection", e[e.Coins = 8] = "Coins"
                }(r || (r = {}))
        },
        707934: (e, t, o) => {
            "use strict";
            o.r(t), o.d(t, {
                createGoProDialog: () => d,
                isUpgradableFeature: () => c,
                onGoProDialog: () => s
            });
            var r = o(638456);
            const i = new Set,
                n = [],
                l = new Promise((e => {
                    window.addEventListener("load", (() => {
                        setTimeout((() => {
                            e()
                        }), 3e3)
                    })), setTimeout((() => {
                        e()
                    }), 3e3)
                }));

            function s(e, t) {
                n.push(e), t && t.forEach((e => {
                    i.add(e)
                }))
            }
            const a = ["sessionLock", "sessionLogout", "checkingNSE"];

            function c(e) {
                return !1 === a.includes(e)
            }
            async function d(e) {
                if (await l, n.forEach((t => {
                        t(e.feature)
                    })), i.has(e.feature)) return;
                if ((0, r.isSymphonyEmbed)() && c(e.feature)) {
                    const t = await Promise.all([o.e(21122), o.e(92537), o.e(87833), o.e(38452), o.e(84712), o.e(7276), o.e(47093), o.e(44581)]).then(o.bind(o, 681143));
                    e.actionsOverride = t.generateSymphonyActions({
                        feature: e.feature,
                        upgradeMessage: e.upgradeMessage,
                        additional: e.customParams
                    }), e.hideLimitTable = !0
                }
                const t = await Promise.all([o.e(83962), o.e(88974), o.e(18883), o.e(92537), o.e(19190), o.e(39759), o.e(52186), o.e(67131), o.e(82332), o.e(59546), o.e(65161), o.e(94036), o.e(7276), o.e(29396), o.e(6796), o.e(17725), o.e(39190), o.e(82321), o.e(59844), o.e(35302), o.e(7160), o.e(98230), o.e(5246)]).then(o.bind(o, 427013));
                await (window.pro ? .ensureValidShopConf()), t.renderGoproDialog(e)
            }
            window.TradingView.createGoProDialog = d
        },
        958178: (e, t, o) => {
            "use strict";
            o.d(t, {
                AggregateError: () => v,
                ApiError: () => m,
                accumulateErrors: () => n,
                checkPhoneCode: () => c,
                continuePartialAuth: () => C,
                fetchPost: () => l,
                firstLoginData: () => s,
                firstLoginDataUrl: () => i,
                recoverPassword: () => y,
                recoverPasswordUrl: () => f,
                recoveryPassword: () => d,
                resendLink: () => a,
                signin: () => p,
                signinUrl: () => u,
                signup: () => _,
                signupUrl: () => g,
                socialAuth: () => w
            });
            var r = o(803912);
            const i = "/accounts/first_login_data/";

            function n(e, t) {
                return Object.entries(e).map((e => new m(e[1].join("\n"), t, e[0])))
            }

            function l(e, t) {
                return (0, r.fetch)(e, {
                    method: "POST",
                    credentials: "include",
                    mode: "same-origin",
                    body: t
                })
            }

            function s(e) {
                return l(i, e).then((e => e.ok ? e.json() : e.json().then((t => {
                    throw new v(n(t.errors, e.status))
                }))))
            }

            function a() {
                return l("/api/v1/users/anon/change-email/resend/").then((e => e.ok ? e.json() : e.json().then((e => {
                    throw Error(e.error)
                }))))
            }

            function c(e) {
                return l("/api/v1/recover_password/check_phone_code/", e).then((e => e.ok ? e.json() : e.json().then((e => {
                    throw Error(e.error)
                }))))
            }

            function d(e) {
                return l("/api/v1/recover_password/", e).then((e => e))
            }
            const u = "/accounts/signin/";

            function h(e) {
                return e.json().then((t => {
                    if ("errors" in t && Object.keys(t.errors).length) throw new v(n(t.errors, e.status));
                    if ("error" in t && "" !== t.error || "code" in t || !e.ok) throw new m(t.error || t.detail, e.status, t.code, t.confirm_auth_data, t.two_factor_types, function(e) {
                        if (e.signature) return {
                            signature: e.signature,
                            email: e.email || "",
                            phone: e.phone || "",
                            socials: []
                        };
                        return
                    }(t));
                    return t
                }))
            }

            function p(e) {
                return l(u, e).then(h)
            }
            const g = "/accounts/signup/";

            function _(e) {
                return l(g, e).then((e => e.json().then((t => {
                    if ("errors" in t && "" !== t.errors) throw new v(n(t.errors, e.status))
                }))))
            }
            class m extends Error {
                constructor(e, t, o, r, i, n) {
                    super(e), this.type = o, this.status = t, this.secondFactorTypes = i, this.socialConfirmData = r, this.resetPasswordData = n
                }
            }
            class v extends Error {
                constructor(e) {
                    super(e.map((e => e.message)).join("\n")), this.errors = [], this.errors = e
                }
            }
            const f = "/api/v1/recover_password/search/";

            function y(e) {
                return l(f, e).then(h)
            }
            const b = "/accounts/complete/android-jwt/",
                S = {
                    Accept: "application/json"
                };

            function w(e, t) {
                const o = new URL(window.origin + b);
                return Object.entries(t).forEach((([e, t]) => t && o.searchParams.append(e, t))), (0, r.fetch)(o.href, {
                    method: "POST",
                    body: e,
                    headers: S
                }).then(h)
            }

            function C(e, t) {
                const o = new URL(window.origin + `/accounts/complete/${e}/`),
                    i = new FormData;
                return i.append("partial_token", t), (0, r.fetch)(o.href, {
                    method: "POST",
                    body: i,
                    headers: S
                }).then(h)
            }
        },
        678708: (e, t, o) => {
            "use strict";
            o.d(t, {
                isShowPromoVideo: () => u,
                isSignModalOpen: () => d,
                showSignModal: () => c
            });
            var r = o(586240),
                i = o(901896),
                n = o(490778);
            const l = r["media-mf-tablet-landscape"],
                s = r["media-mf-tablet-vertical"];
            let a = () => !1;
            async function c(e) {
                const t = Object.assign({}, e, {
                    isShowVideo: u()
                });
                if (window.TVD && window.TVD.signIn) return window.TVD.signIn(t); {
                    ! function() {
                        const e = window.matchMedia(r["media-mf-tablet-landscape"]).matches ? n : i,
                            t = document.createElement("link");
                        t.rel = "preload", t.as = "image", t.href = e, document.head.appendChild(t)
                    }();
                    const e = await Promise.all([o.e(50427), o.e(18883), o.e(98185), o.e(46195), o.e(92537), o.e(15371), o.e(32937), o.e(61171), o.e(67780), o.e(78894), o.e(87833), o.e(90579), o.e(73425), o.e(65743), o.e(76052), o.e(43329), o.e(38452), o.e(27702), o.e(59546), o.e(63585), o.e(26070), o.e(38490), o.e(87104), o.e(72297), o.e(82321), o.e(12831), o.e(14928), o.e(62526), o.e(6207), o.e(36123)]).then(o.bind(o, 758873));
                    return a = e.isSignModalOpen, e.showSignModal(t)
                }
            }

            function d() {
                return a()
            }

            function u() {
                const e = window.matchMedia(l).matches,
                    t = window.matchMedia(s).matches,
                    o = window.innerWidth,
                    r = window.innerHeight;
                return !!e || !!t && !(!e && r < o)
            }
        },
        825957: (e, t, o) => {
            "use strict";
            o.d(t, {
                showSupportDialog: () => i
            });
            o(659863);
            var r = o(383913);

            function i(e) {
                return Promise.all([o.e(31935), o.e(98185), o.e(92537), o.e(15371), o.e(83439), o.e(61171), o.e(61681), o.e(98933), o.e(67780), o.e(78894), o.e(87833), o.e(98158), o.e(90579), o.e(50874), o.e(65743), o.e(67691), o.e(98681), o.e(84587), o.e(87265), o.e(43329), o.e(38452), o.e(84712), o.e(40887), o.e(16990), o.e(19175), o.e(27702), o.e(11069), o.e(41392), o.e(19715), o.e(59546), o.e(71761), o.e(66534), o.e(11194), o.e(63585), o.e(26070), o.e(65161), o.e(38490), o.e(95542), o.e(64175), o.e(52165), o.e(91961), o.e(34709), o.e(90386), o.e(82321), o.e(47793), o.e(12831), o.e(25977), o.e(24951), o.e(18276), o.e(96170), o.e(37556), o.e(94924), o.e(88536), o.e(57084), o.e(6207), o.e(47225), o.e(55576), o.e(57274)]).then(o.bind(o, 474870)).then((t => r.availableOffers.runOrUpdate((() => new t.SupportDialog(e).open()))))
            }
        },
        991336: (e, t, o) => {
            "use strict";
            o.d(t, {
                EmbedViewportDimensionsProvider: () => i
            });
            var r = o(931924);
            class i {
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
                    return this._instance || (this._instance = new i), this._instance
                }
                _addMessageListener() {
                    this._messageReceiver && window.addEventListener("message", this._messageReceiver)
                }
                _removeMessageListener() {
                    this._messageReceiver && window.removeEventListener("message", this._messageReceiver), this._messageReceiver = null
                }
            }
            r.enabled("embed_resizer_overrides") && i.getInstance().startListening()
        },
        904653: (e, t, o) => {
            "use strict";

            function r(e) {
                let t = null;
                return (o, ...r) => (t ? .abort(), t = new AbortController, o ? .aborted ? t.abort() : o ? .addEventListener("error", (() => t ? .abort()), {
                    once: !0
                }), e(t.signal, ...r))
            }

            function i(e) {
                if (!a(e)) throw e
            }

            function n(e) {
                if (a(e)) throw e
            }

            function l(e) {
                return e ? .aborted ? Promise.reject(s()) : new Promise(((t, o) => {
                    e ? .addEventListener("abort", (() => o(s())), {
                        once: !0
                    })
                }))
            }

            function s() {
                return new DOMException("Aborted", "AbortError")
            }

            function a(e) {
                return e instanceof Error && "AbortError" === e.name
            }

            function c(e, t) {
                return Promise.race([l(e), t])
            }
            async function d(e, t) {
                let o;
                try {
                    await c(e, new Promise((e => {
                        o = setTimeout(e, t)
                    })))
                } finally {
                    clearTimeout(o)
                }
            }
            o.d(t, {
                createAbortError: () => s,
                delay: () => d,
                isAbortError: () => a,
                respectAbort: () => c,
                respectLatest: () => r,
                rethrowAbortError: () => n,
                skipAbortError: () => i
            })
        },
        199583: (e, t, o) => {
            "use strict";
            o.d(t, {
                addUtmToUrl: () => i
            });
            var r = o(283834);

            function i(e, t) {
                if (!/([a-zA-Z0-9.-]*tradingview.com)|localhost/.test(e)) return e;
                const o = (0, r.buildUtmQueryString)(t);
                if ("" === o) return e;
                const i = e.indexOf("?"),
                    n = e.indexOf("#"),
                    l = -1 !== n;
                if (-1 !== i && (!l || i < n)) {
                    return `${e.slice(0,i)}?${l?e.slice(i+1,n):e.slice(i+1)}&${o}${l?e.slice(n):""}`
                }
                if (l) {
                    return `${e.slice(0,n)}?${o}${e.slice(n)}`
                }
                return `${e}?${o}`
            }
        },
        283834: (e, t, o) => {
            "use strict";
            o.d(t, {
                buildUtmQueryString: () => s,
                buildUtmQueryStringFromUrlParams: () => a,
                filterUtmInfo: () => l
            });
            var r = o(728104),
                i = o(927301);
            const n = ["utm_source", "utm_medium", "utm_campaign"];

            function l(e) {
                const t = {};
                return n.forEach((o => {
                    const r = e[o];
                    "string" == typeof r && "" !== r && (t[o] = (0, i.htmlEscape)(r))
                })), t
            }

            function s(e, t = !1) {
                const o = (0, r.createUrlParams)(e);
                return o && t ? "?" + o : o
            }

            function a(e) {
                return s(l((0, r.getUrlParams)()), e)
            }
        },
        324020: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M15 5H6.5C5.67 5 5 5.67 5 6.5v15c0 .83.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5V16h1v5.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 4 21.5v-15A2.5 2.5 0 0 1 6.5 4H15v1Zm7.41-.3a2 2 0 0 0-2.82 0l-.94.95-7.5 7.5-1 1-.15.14V19h4.7l.15-.15 1-1 7.5-7.5.94-.94a2 2 0 0 0 0-2.82L22.41 4.7Zm-2.12.71a1 1 0 0 1 1.42 0l1.88 1.88a1 1 0 0 1 0 1.42l-.59.58-1.65-1.64L19.71 6l.58-.59Zm.36 2.94L22.29 10l-6.79 6.8-1.65-1.65-1.64-1.65L19 6.7l1.65 1.65Zm-7.5 7.5 1.64 1.65-.5.5H11v-3.3l.5-.5 1.65 1.65Z"/></svg>'
        },
        470088: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 15" width="22" height="15"><g fill="none" fill-rule="evenodd" stroke-width="2"><path stroke="#757575" d="M6.25 5.812L11 10.087l4.75-4.275M11 9.868V.315"/><path stroke="#ADAEB0" d="M21 10v4H1v-4"/></g></svg>'
        },
        820713: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><g transform="translate(-8 -7)"><path fill-rule="evenodd" d="M17 11c1.38 0 2.63.56 3.54 1.46L18 15h6V9l-2.05 2.05A6.976 6.976 0 0 0 17 9c-3.53 0-6.43 2.61-6.92 6h2.02a5 5 0 0 1 4.9-4zm6.92 6H21.9a5 5 0 0 1-4.9 4c-1.38 0-2.63-.56-3.54-1.46L16 17h-6v6l2.05-2.05A6.976 6.976 0 0 0 17 23c1.55 0 2.98-.51 4.14-1.36l1.5-1.5A6.89 6.89 0 0 0 23.92 17z"/></g></svg>'
        },
        376844: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="299 131 12 7" width="12" height="7"><path fill="none" d="M300 132l5 5 5-5"/></svg>'
        },
        959597: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="14" height="14"><path d="M9.901 9.639c-.102-.797.218-1.775.77-2.356l1.438-1.527-2.07-.395c-.784-.142-1.615-.742-2.008-1.446L7.003 2.06 5.97 3.917c-.391.702-1.222 1.301-2 1.443l-2.08.396 1.44 1.526c.547.577.866 1.549.77 2.353l-.262 2.086 1.93-.897a2.95 2.95 0 0 1 1.233-.254c.44 0 .87.085 1.233.254l1.93.897-.263-2.082zm.992-.127l.458 3.624c.014.105-.006.16-.02.176-.028.03-.109.005-.182-.03L7.812 11.73a1.973 1.973 0 0 0-.811-.16c-.302 0-.59.057-.81.16l-3.338 1.552c-.118.056-.164.051-.182.03-.014-.016-.034-.07-.02-.178L3.11 9.51c.06-.503-.162-1.18-.505-1.54L.087 5.302c-.085-.091-.09-.148-.086-.158.003-.01.04-.053.16-.077l3.621-.689c.491-.09 1.069-.506 1.315-.948L7.004 0l1.902 3.43c.246.442.824.859 1.312.947l3.617.69c.123.024.162.068.164.077.003.01-.003.066-.089.157L11.4 7.97c-.348.367-.57 1.045-.506 1.543z"/></svg>'
        },
        161379: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><g fill="none" fill-rule="evenodd"><path d="M9.5 8.5c1.105 0 2-.395 2-1.5s-.895-1.5-2-1.5h-3v3h3zm.5 4c1.38 0 2.5-.62 2.5-2s-1.12-2-2.5-2H6.5v4H10z"/><path stroke-linecap="square" d="M9.5 3.5V5m0 8v1.5m-2-1.5v1.5m-2-2H6m-.5-7H6m1.5-2V5"/><circle cx="9" cy="9" r="8.5"/></g></svg>'
        },
        481516: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 9" width="11px" height="9px"><path fill="none" fill-rule="evenodd" stroke-width="2" d="M1 3.22l3.415 3.496L10 1"/></svg>'
        },
        690863: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 9" width="6" height="9"><path fill="none" stroke="currentColor" d="M1 1l3.5 3.5L1 8"/></svg>'
        },
        663719: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><path d="M0 46l35-35 14 14-35 35H0zM39 7l6-6c5-5 19 9 14 14l-6 6z"/></svg>'
        },
        890756: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="100%" height="100%"><g fill="none" fill-rule="evenodd" stroke="currentColor"><circle cx="9" cy="9" r="8.5"/><path stroke-linecap="square" d="M5.5 13.5v-9h4m-2 4H6m3.5 1l3 4m0-4l-3 4"/></g></svg>'
        },
        491540: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M2.5 14.5c1.68-1.26 3.7-2 6.5-2s4.91.74 6.5 2m-13-11c1.68 1.26 3.7 2 6.5 2s4.91-.74 6.5-2"/><circle stroke="currentColor" cx="9" cy="9" r="8.5"/><path stroke="currentColor" d="M13.5 9c0 2.42-.55 4.58-1.4 6.12-.87 1.56-1.98 2.38-3.1 2.38s-2.23-.82-3.1-2.38c-.85-1.54-1.4-3.7-1.4-6.12s.55-4.58 1.4-6.12C6.77 1.32 7.88.5 9 .5s2.23.82 3.1 2.38c.85 1.54 1.4 3.7 1.4 6.12z"/></svg>'
        },
        83170: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 12" width="14" height="12"><g fill="none" fill-rule="evenodd" stroke="#9DB2BD"><path d="M1 0l12 12M13 0L1 12"/></g></svg>'
        },
        630001: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 22" width="19" height="22" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M5 1v9.13a4 4 0 0 1 0 7.75V21a1 1 0 1 1-2 0v-3-.12a4 4 0 0 1 0-7.75V1a1 1 0 0 1 2 0zM2 14a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm12-9.88V1a1 1 0 1 1 2 0v3.12a4 4 0 0 1 0 7.75V21a1 1 0 1 1-2 0v-9.13a4 4 0 0 1 0-7.75zM15 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>'
        },
        289523: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><path fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round" d="M8.36 3.608a6.002 6.002 0 1 0 2.755 11.672 6.01 6.01 0 0 0 4.277-4.64 5 5 0 1 1-7.03-7.03z"/></svg>'
        },
        366619: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="#B2B5BE" fill-rule="evenodd" d="M23 39a36 36 0 0 1 72 0v13.15l15.1 8.44 2.16 1.2-1.64 1.86-12.85 14.59 3.73 4.03L98.57 85 95 81.13V117H77v-12H67v9H50V95H40v22H23V81.28l-3.8 3.61-2.76-2.9 4.05-3.84-12.77-14.5-1.64-1.86 2.16-1.2L23 52.34V39Zm72 36.33 10.98-12.46L95 56.73v18.6ZM23 56.92v18.03L12.35 62.87 23 56.92ZM59 7a32 32 0 0 0-32 32v74h9V91h18v19h9v-9h18v12h10V39A32 32 0 0 0 59 7Zm-7 36a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm19 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        267562: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="#131722" fill-rule="evenodd" d="M23 39a36 36 0 0 1 72 0v13.15l15.1 8.44 2.16 1.2-1.64 1.86-12.85 14.59 3.73 4.03L98.57 85 95 81.13V117H77v-12H67v9H50V95H40v22H23V81.28l-3.8 3.61-2.76-2.9 4.05-3.84-12.77-14.5-1.64-1.86 2.16-1.2L23 52.34V39Zm72 36.33 10.98-12.46L95 56.73v18.6ZM23 56.92v18.03L12.35 62.87 23 56.92ZM59 7a32 32 0 0 0-32 32v74h9V91h18v19h9v-9h18v12h10V39A32 32 0 0 0 59 7Zm-7 36a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm19 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        62555: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><g fill="none" stroke="currentColor" stroke-width="2" transform="translate(1 1)"><circle cx="6" cy="6" r="6"/><path d="M10 10l4 4"/></g></svg>'
        },
        966631: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path d="M3.06 6.295C2.37 7.397 2 8.67 2 10c0 3.866 3.134 7 7 7s7-3.134 7-7-3.134-7-7-7V2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8c0-1.556.444-3.007 1.212-4.236l.848.53zm0 0C2.37 7.397 2 8.67 2 10c0 3.866 3.134 7 7 7s7-3.134 7-7-3.134-7-7-7V2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8c0-1.556.444-3.007 1.212-4.236l.848.53zM6 2.5L9 0v5L6 2.5z"/></svg>'
        },
        944499: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 12" width="14" height="12" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M2.71 1.29H1.3v9.42H2.7V1.3zM1.3 0C.58 0 0 .58 0 1.29v9.42C0 11.42.58 12 1.29 12H2.7C3.42 12 4 11.42 4 10.71V1.3C4 .58 3.42 0 2.71 0H1.3zM7.7 1.29H6.3v9.42H7.7V1.3zM6.3 0C5.58 0 5 .58 5 1.29v9.42c0 .71.58 1.29 1.29 1.29H7.7C8.42 12 9 11.42 9 10.71V1.3C9 .58 8.42 0 7.71 0H6.3zm5 1.29h1.42v9.42H11.3V1.3zm-1.29 0C10 .58 10.58 0 11.29 0h1.42C13.42 0 14 .58 14 1.29v9.42c0 .71-.58 1.29-1.29 1.29H11.3c-.71 0-1.29-.58-1.29-1.29V1.3z"/></svg>'
        },
        764162: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 14" width="16" height="14"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 9v4H1V9M8 9V0"/><path d="M5 6l3 3 3-3"/></g></svg>'
        },
        326529: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="#ADAEB0" fill-rule="evenodd" d="M12.5 11h-.79l-.28-.27A6.47 6.47 0 0 0 13 6.5 6.5 6.5 0 1 0 6.5 13c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L17.49 16l-4.99-5zm-6 0C4.01 11 2 8.99 2 6.5S4.01 2 6.5 2 11 4.01 11 6.5 8.99 11 6.5 11z"/></svg>'
        },
        711732: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10"><g fill="none" stroke="#758696" stroke-width="2"><path d="M1.125 9.11L9.13 1.104M1.125 1.105L9.13 9.11"/></g></svg>'
        },
        891250: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 3" width="8" height="3"><path d="M0 0 L4 3 L8 0 Z"/></svg>'
        },
        182951: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 3" width="8" height="3"><path d="M0 3 L4 0 L8 3 Z"/></svg>'
        },
        578507: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20"><g fill="none" fill-rule="evenodd" transform="translate(1 1)"><circle cx="8.5" cy="8.5" r="3"/><path stroke-linecap="square" d="M13.5 8.5h3M.5 8.5h3M8.5 3.5v-3M13 4l2-2M2 15l2-2"/><path stroke-linecap="square" stroke-linejoin="bevel" d="M2 2l2 2"/><path stroke-linecap="square" d="M13 13l2 2M8.5 16.5v-3"/></g></svg>'
        },
        407499: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 26" width="3" height="13" fill="currentColor"><circle cx="3" cy="3" r="3"/><circle cx="3" cy="13" r="3"/><circle cx="3" cy="23" r="3"/></svg>'
        },
        701131: (e, t, o) => {
            "use strict";
            e.exports = o.p + "mock-dark.16b5f3a431f502b03ae3.svg"
        },
        899411: (e, t, o) => {
            "use strict";
            e.exports = o.p + "mock-light.d201313017eb2c1b989f.svg"
        },
        490778: (e, t, o) => {
            "use strict";
            e.exports = o.p + "desktop.48bb0acc31aeb2422416.webp"
        },
        901896: (e, t, o) => {
            "use strict";
            e.exports = o.p + "tablet.5ed26c209de7e1b5845d.webp"
        },
        158841: e => {
            "use strict";
            e.exports = JSON.parse('{"us":{"title":"USA","screenerName":"america","screenerTimezone":"America/New_York","defaultExchange":"US","exchangesForHotlist":["AMEX","NASDAQ","NYSE","OTC","US"],"exchangesStocks":["NASDAQ","NYSE","NYSE ARCA","OTC"],"group":"North America","marketRoute":"usa/"},"ae":{"title":"United Arab Emirates","screenerName":"uae","screenerTimezone":"Asia/Dubai","defaultExchange":"ADX","exchangesForHotlist":["DFM","ADX"],"exchangesStocks":["DFM","ADX","NASDAQDUBAI"],"group":"Middle East / Africa","marketRoute":"uae/"},"ar":{"title":"Argentina","screenerName":"argentina","screenerTimezone":"America/Argentina/Buenos_Aires","exchangesForHotlist":["BCBA"],"exchangesStocks":["BYMA","BCBA"],"defaultExchange":"BCBA","group":"Mexico and South America","marketRoute":"argentina/"},"at":{"title":"Austria","screenerName":"austria","screenerTimezone":"Europe/Vienna","exchangesForHotlist":["VIE"],"exchangesStocks":["VIE"],"defaultExchange":"VIE","group":"Europe","marketRoute":"austria/"},"au":{"title":"Australia","screenerName":"australia","screenerTimezone":"Australia/Sydney","exchangesStocks":["ASX"],"group":"Asia / Pacific","marketRoute":"australia/"},"bd":{"title":"Bangladesh","screenerName":"bangladesh","screenerTimezone":"Asia/Dhaka","exchangesStocks":["DSEBD"],"exchangesForHotlist":["DSEBD"],"group":"Asia / Pacific","marketRoute":"bangladesh/"},"be":{"title":"Belgium","screenerName":"belgium","screenerTimezone":"Europe/Brussels","exchangesForHotlist":["EURONEXT_BRU"],"exchangesStocks":["EURONEXTBRU"],"defaultExchange":"EURONEXT_BRU","group":"Europe","marketRoute":"belgium/"},"bh":{"title":"Bahrain","screenerName":"bahrain","screenerTimezone":"Asia/Bahrain","exchangesStocks":["BAHRAIN"],"group":"Middle East / Africa","marketRoute":"bahrain/"},"br":{"title":"Brazil","screenerName":"brazil","screenerTimezone":"America/Sao_Paulo","exchangesStocks":["BMFBOVESPA"],"group":"Mexico and South America","marketRoute":"brazil/"},"ca":{"title":"Canada","screenerName":"canada","screenerTimezone":"America/Toronto","exchangesStocks":["TSX","TSXV","CSE","NEO"],"group":"North America","marketRoute":"canada/"},"ch":{"title":"Switzerland","screenerName":"switzerland","screenerTimezone":"Europe/Zurich","exchangesStocks":["SIX","BX"],"group":"Europe","marketRoute":"switzerland/"},"cl":{"title":"Chile","screenerName":"chile","screenerTimezone":"America/Santiago","exchangesStocks":["BCS"],"group":"Mexico and South America","marketRoute":"chile/"},"cn":{"title":"Mainland China","tvLocale":"zh_CN","screenerName":"china","screenerTimezone":"Asia/Hong_Kong","exchangesForHotlist":["SSE","SZSE"],"exchangesStocks":["SSE","SZSE","SHFE","ZCE","CFFEX"],"group":"Asia / Pacific","marketRoute":"china/"},"co":{"title":"Colombia","screenerName":"colombia","screenerTimezone":"America/Bogota","exchangesStocks":["BVC"],"group":"Mexico and South America","marketRoute":"colombia/"},"cy":{"title":"Cyprus","screenerName":"cyprus","screenerTimezone":"Europe/Cyprus","exchangesStocks":["CSECY"],"exchangesForHotlist":["CSECY"],"group":"Europe","marketRoute":"cyprus/"},"cz":{"title":"Czech Republic","screenerName":"czech","screenerTimezone":"Europe/Czech","exchangesStocks":["PSECZ"],"exchangesForHotlist":["PSECZ"],"group":"Europe","marketRoute":"czech/"},"de":{"title":"Germany","tvLocale":"de_DE","screenerName":"germany","screenerTimezone":"Europe/Berlin","defaultExchange":"XETR","exchangesStocks":["FWB","SWB","XETR","BER","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX","GETTEX"],"exchangesForHotlist":["FWB","SWB","XETR","BER","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX"],"group":"Europe","marketRoute":"germany/"},"dk":{"title":"Denmark","screenerName":"denmark","screenerTimezone":"Europe/Copenhagen","exchangesStocks":["OMXCOP"],"group":"Europe","marketRoute":"denmark/"},"ee":{"title":"Estonia","screenerName":"estonia","screenerTimezone":"Europe/Tallinn","exchangesStocks":["OMXTSE"],"group":"Europe","marketRoute":"estonia/"},"eg":{"title":"Egypt","screenerName":"egypt","screenerTimezone":"Africa/Cairo","exchangesStocks":["EGX"],"group":"Middle East / Africa","marketRoute":"egypt/"},"es":{"title":"Spain","screenerName":"spain","screenerTimezone":"Europe/Madrid","exchangesStocks":["BME"],"group":"Europe","marketRoute":"spain/"},"eu":{"title":"European Union","screenerName":"euronext","screenerTimezone":"Europe/Paris","exchangesForHotlist":[],"exchangesStocks":["EURONEXT","EURONEXTCOMM"],"group":"Europe"},"fi":{"title":"Finland","screenerName":"finland","screenerTimezone":"Europe/Helsinki","exchangesStocks":["OMXHEX"],"group":"Europe","marketRoute":"finland/"},"fr":{"title":"France","screenerName":"france","screenerTimezone":"Europe/Paris","exchangesForHotlist":["EURONEXT_PAR"],"exchangesStocks":["EURONEXTPAR"],"defaultExchange":"EURONEXT_PAR","group":"Europe","marketRoute":"france/"},"ge":{"title":"Georgia"},"gr":{"title":"Greece","screenerName":"greece","screenerTimezone":"Europe/Athens","exchangesStocks":["ATHEX"],"group":"Europe","marketRoute":"greece/"},"hk":{"title":"Hong Kong, China","screenerName":"hongkong","screenerTimezone":"Asia/Hong_Kong","exchangesStocks":["HKEX"],"group":"Asia / Pacific","marketRoute":"hong-kong/"},"hu":{"title":"Hungary","screenerName":"hungary","screenerTimezone":"Europe/Budapest","exchangesStocks":["BET"],"exchangesForHotlist":["BET"],"defaultExchange":"BET","group":"Europe","marketRoute":"hungary/"},"id":{"title":"Indonesia","screenerName":"indonesia","screenerTimezone":"Asia/Jakarta","exchangesStocks":["IDX"],"group":"Asia / Pacific","marketRoute":"indonesia/"},"ie":{"title":"Ireland","screenerName":"ireland","screenerTimezone":"Europe/Dublin","exchangesStocks":["EURONEXTDUB"],"group":"Europe","marketRoute":"ireland/"},"il":{"title":"Israel","tvLocale":"he_IL","screenerName":"israel","screenerTimezone":"Asia/Jerusalem","exchangesStocks":["TASE"],"group":"Middle East / Africa","marketRoute":"israel/"},"in":{"title":"India","screenerName":"india","screenerTimezone":"Asia/Kolkata","exchangesStocks":["BSE","NSE"],"group":"Asia / Pacific","marketRoute":"india/"},"ir":{"title":"Iran"},"is":{"title":"Iceland","screenerName":"iceland","screenerTimezone":"Atlantic/Reykjavik","exchangesStocks":["OMXICE"],"group":"Europe","marketRoute":"iceland/"},"it":{"title":"Italy","screenerName":"italy","screenerTimezone":"Europe/Rome","exchangesForHotlist":["MIL","EUROTLX"],"exchangesStocks":["MIL","EUROTLX"],"group":"Europe","marketRoute":"italy/"},"jp":{"title":"Japan","tvLocale":"ja","screenerName":"japan","screenerTimezone":"Asia/Tokyo","defaultExchange":"TSE","exchangesForHotlist":["NAG","TSE"],"exchangesStocks":["TSE","NAG","FSE","SAPSE"],"group":"Asia / Pacific","marketRoute":"japan/"},"ke":{"title":"Kenya","screenerName":"kenya","screenerTimezone":"Africa/Nairobi","exchangesStocks":["NSEKE"],"group":"Middle East / Africa","marketRoute":"kenya/"},"kp":{"title":"North Korea"},"kr":{"title":"South Korea","tvLocale":"kr","screenerName":"korea","screenerTimezone":"Asia/Seoul","exchangesStocks":["KRX"],"group":"Asia / Pacific","marketRoute":"korea/"},"kw":{"title":"Kuwait","screenerName":"kuwait","screenerTimezone":"Asia/Kuwait","exchangesStocks":["KSE"],"group":"Middle East / Africa","marketRoute":"kuwait/"},"lk":{"title":"Sri Lanka","screenerName":"srilanka","screenerTimezone":"Asia/Colombo","exchangesStocks":["CSELK"],"group":"Asia / Pacific","marketRoute":"sri-lanka/"},"lt":{"title":"Lithuania","screenerName":"lithuania","screenerTimezone":"Europe/Vilnius","exchangesStocks":["OMXVSE"],"group":"Europe","marketRoute":"lithuania/"},"lv":{"title":"Latvia","screenerName":"latvia","screenerTimezone":"Europe/Riga","exchangesStocks":["OMXRSE"],"group":"Europe","marketRoute":"latvia/"},"lu":{"title":"Luxembourg","screenerName":"luxembourg","screenerTimezone":"Europe/Luxembourg","exchangesStocks":["LUXSE"],"exchangesForHotlist":["LUXSE"],"defaultExchange":"LUXSE","group":"Europe","marketRoute":"luxembourg/"},"mx":{"title":"Mexico","screenerName":"mexico","screenerTimezone":"America/Mexico_City","exchangesStocks":["BMV","BIVA"],"group":"Mexico and South America","marketRoute":"mexico/"},"ma":{"title":"Morocco","screenerName":"morocco","screenerTimezone":"Africa/Morocco","exchangesStocks":["CSEMA"],"exchangesForHotlist":["CSEMA"],"group":"Middle East / Africa","marketRoute":"morocco/"},"my":{"title":"Malaysia","tvLocale":"ms_MY","screenerName":"malaysia","screenerTimezone":"Asia/Singapore","exchangesStocks":["MYX"],"group":"Asia / Pacific","marketRoute":"malaysia/"},"ng":{"title":"Nigeria","screenerName":"nigeria","screenerTimezone":"Africa/Lagos","exchangesStocks":["NSENG"],"group":"Middle East / Africa","marketRoute":"nigeria/"},"nl":{"title":"Netherlands","screenerName":"netherlands","screenerTimezone":"Europe/Amsterdam","exchangesForHotlist":["EURONEXT_AMS"],"exchangesStocks":["EURONEXTAMS"],"defaultExchange":"EURONEXT_AMS","group":"Europe","marketRoute":"netherlands/"},"no":{"title":"Norway","screenerName":"norway","screenerTimezone":"Europe/Oslo","exchangesForHotlist":["OSL"],"exchangesStocks":["EURONEXTOSE"],"defaultExchange":"OSL","group":"Europe","marketRoute":"norway/"},"nz":{"title":"New Zealand","screenerName":"newzealand","screenerTimezone":"Pacific/Auckland","exchangesStocks":["NZX"],"group":"Asia / Pacific","marketRoute":"new-zealand/"},"pe":{"title":"Peru","screenerName":"peru","screenerTimezone":"America/Lima","exchangesStocks":["BVL"],"group":"Mexico and South America","marketRoute":"peru/"},"ph":{"title":"Philippines","screenerName":"philippines","screenerTimezone":"Philippines/Manila","exchangesStocks":["PSE"],"group":"Asia / Pacific","marketRoute":"philippines/"},"pk":{"title":"Pakistan","screenerName":"pakistan","screenerTimezone":"Asia/Karachi","exchangesForHotlist":["PSX"],"exchangesStocks":["PSX"],"defaultExchange":"PSX","group":"Asia / Pacific","marketRoute":"pakistan/"},"pl":{"title":"Poland","screenerName":"poland","screenerTimezone":"Europe/Warsaw","exchangesStocks":["GPW","NEWCONNECT"],"group":"Europe","marketRoute":"poland/"},"pt":{"title":"Portugal","screenerName":"portugal","screenerTimezone":"Europe/Lisbon","exchangesForHotlist":["EURONEXT_LIS"],"exchangesStocks":["EURONEXTLIS"],"defaultExchange":"EURONEXT_LIS","group":"Europe","marketRoute":"portugal/"},"qa":{"title":"Qatar","screenerName":"qatar","screenerTimezone":"Asia/Qatar","exchangesStocks":["QSE"],"group":"Middle East / Africa","marketRoute":"qatar/"},"ro":{"title":"Romania","screenerName":"romania","screenerTimezone":"Europe/Bucharest","exchangesStocks":["BVB"],"exchangesForHotlist":["BVB"],"defaultExchange":"BVB","group":"Europe","marketRoute":"romania/"},"rs":{"title":"Serbia","screenerName":"serbia","screenerTimezone":"Europe/Belgrade","exchangesStocks":["BELEX"],"group":"Europe","marketRoute":"serbia/"},"ru":{"title":"Russia","screenerName":"russia","screenerTimezone":"Europe/Moscow","exchangesStocks":["RUS"],"group":"Europe","marketRoute":"russia/"},"sa":{"title":"Saudi Arabia","tvLocale":"ar_AE","screenerName":"ksa","screenerTimezone":"Asia/Riyadh","exchangesStocks":["TADAWUL"],"group":"Middle East / Africa","marketRoute":"ksa/"},"se":{"title":"Sweden","screenerName":"sweden","screenerTimezone":"Europe/Stockholm","exchangesStocks":["NGM","OMXSTO"],"exchangesForHotlist":["NGM","OMXSTO"],"group":"Europe","marketRoute":"sweden/"},"sg":{"title":"Singapore","screenerName":"singapore","screenerTimezone":"Asia/Singapore","exchangesStocks":["SGX"],"group":"Asia / Pacific","marketRoute":"singapore/"},"sk":{"title":"Slovakia","screenerName":"slovakia","screenerTimezone":"Europe/Bratislava","exchangesStocks":["BSSE"],"group":"Europe","marketRoute":"slovakia/"},"th":{"title":"Thailand","tvLocale":"th_TH","screenerName":"thailand","screenerTimezone":"Asia/Bangkok","exchangesStocks":["SET"],"group":"Asia / Pacific","marketRoute":"thailand/"},"tn":{"title":"Tunisia","screenerName":"tunisia","screenerTimezone":"Africa/Tunis","exchangesStocks":["BVMT"],"group":"Middle East / Africa","marketRoute":"tunisia/"},"tr":{"title":"Turkey","screenerName":"turkey","screenerTimezone":"Europe/Istanbul","exchangesStocks":["BIST"],"group":"Europe","marketRoute":"turkey/"},"tw":{"title":"Taiwan, China","tvLocale":"zh_TW","screenerName":"taiwan","screenerTimezone":"Asia/Taipei","exchangesStocks":["TWSE","TPEX"],"group":"Asia / Pacific","marketRoute":"taiwan/"},"gb":{"title":"United Kingdom","screenerName":"uk","screenerTimezone":"Europe/London","defaultExchange":"LSE","exchangesStocks":["LSE","LSIN","AQUIS"],"group":"Europe","marketRoute":"united-kingdom/"},"ve":{"title":"Venezuela","screenerName":"venezuela","screenerTimezone":"America/Caracas","exchangesStocks":["BVCV"],"group":"Mexico and South America","marketRoute":"venezuela/"},"vn":{"title":"Vietnam","tvLocale":"vi_VN","screenerName":"vietnam","screenerTimezone":"Asia/Ho_Chi_Minh","exchangesStocks":["HOSE","HNX","UPCOM"],"group":"Asia / Pacific","marketRoute":"vietnam/"},"za":{"title":"South Africa","screenerName":"rsa","screenerTimezone":"Africa/Johannesburg","exchangesStocks":["JSE"],"group":"Middle East / Africa","marketRoute":"south-africa/"},"ww":{"title":"Worldwide","screenerName":"global","exchangesStocks":[]}}')
        },
        320880: e => {
            "use strict";
            e.exports = JSON.parse('["us","ae","ar","at","au","bd","be","bh","br","ca","ch","cl","cn","co","cy","cz","de","dk","ee","eg","es","fi","fr","gr","hk","hu","id","ie","il","in","is","it","jp","ke","kr","kw","lk","lt","lv","lu","mx","ma","my","ng","nl","no","nz","pe","ph","pk","pl","pt","qa","rs","ru","ro","sa","se","sg","sk","th","tn","tr","tw","gb","ve","vn","za"]')
        },
        772187: e => {
            "use strict";
            e.exports = JSON.parse('{"NASDAQ":"exchange-nasdaq","NYSE":"exchange-nyse","NYSE ARCA":"exchange-amex","AMEX":"exchange-amex","OTC":"exchange-otc","DFM":"exchange-dfm","BCBA":"exchange-bcba","ASX":"exchange-asx","EURONEXT":"exchange-euronext_stocks","EURONEXTBRU":"exchange-euronext_stocks","EURONEXTPAR":"exchange-euronext_stocks","EURONEXTLIS":"exchange-euronext_stocks","EURONEXTAMS":"exchange-euronext_stocks","BAHRAIN":"exchange-bahrain","BMFBOVESPA":"exchange-bovespa_stocks","TSX":"exchange-tsx","TSXV":"exchange-tsxv","CSE":"exchange-cse","SIX":"exchange-six","BCS":"exchange-bcs","SSE":"exchange-sse","SZSE":"exchange-szse","BVC":"exchange-bvc","FWB":"exchange-fwb","SWB":"exchange-swb","XETR":"exchange-xetr","OMXCOP":"exchange-omxcop","OMXTSE":"exchange-omxtse","EGX":"exchange-egx","BME":"exchange-bme","OMXHEX":"exchange-omxhex","HKEX":"exchange-hkex","IDX":"exchange-idx","TASE":"exchange-tase","BSE":"exchange-bse","NSE":"exchange-nse","OMXICE":"exchange-omxice","MIL":"exchange-mil","MILSEDEX":"exchange-mil","FSE":"exchange-fse","NAG":"exchange-nag","SAPSE":"exchange-sapse","TSE":"exchange-omxtse","KRX":"exchange-krx_stocks","OMXVSE":"exchange-omxvse","OMXRSE":"exchange-omxrse","BMV":"exchange-bmv","MYX":"exchange-myx","NSENG":"exchange-nseng","NZX":"exchange-nzx","BVL":"exchange-bvl","GPW":"exchange-gpw","QSE":"exchange-qse","BELEX":"exchange-belex","MOEX":"exchange-moex_stocks","TADAWUL":"exchange-tadawul","OMXSTO":"exchange-omxsto","SGX":"exchange-sgx_stocks","SET":"exchange-set","BIST":"exchange-bist","TWSE":"exchange-twse","LSE":"exchange-lse","LSIN":"exchange-lsin","HOSE":"exchange-hose_stocks","JSE":"exchange-jse_stocks","OSE":"exchange-osl"}')
        },
        586240: e => {
            "use strict";
            e.exports = JSON.parse('{"dur":"350ms","dur-fast":"60ms","ease-in-like":"cubic-bezier(0.33, 0, 0.11, 1)","ease-out-like":"cubic-bezier(0.89, 0, 0.67, 1)","size-feed-item-width":"480px","size-feed-hident":"20px","size-feed-vident":"20px","size-base-indent":"4px","size-layout-small-horzpadding":"12px","size-layout-horzpadding":"20px","size-drawings-toolbar-item-height":"38px","size-header-linkindent":"15px","size-header-height":"64px","size-nav-header-height":"58px","size-sticky-symbol-header-height":"64px","size-dialog-fixed-header-height":"72px","size-site-widget-padding":"20px","size-site-widget-padding-tablet":"12px","size-collapse-tabs-height":"56px","size-no-scroll-choicer-height":"56px","size-main-chart-area-indent":"4px","size-main-chart-area-radius":"0","radius-embed-widget-wrapper":"3px","typography-platform-regular-16px-line-height":"24px","typography-platform-regular-18px-line-height":"28px","media-notebook":"all and (max-width: 1530px)","media-tablet":"all and (max-width: 1019px)","media-phone":"all and (max-width: 767px)","media-phone-vertical":"all and (max-width: 479px)","media-extreme-thin":"all and (max-width: 329px)","media-show-drawer":"all and (max-width: 567px)","media-mf-legacy-phone-vertical":"all and (min-width: 330px)","media-mf-legacy-phone":"all and (min-width: 480px)","media-mf-legacy-notebook":"all and (min-width: 1020px)","media-mf-legacy-desktop-medium":"all and (min-width: 1480px)","media-mf-legacy-desktop":"all and (min-width: 1531px)","media-mf-phone-vertical":"all and (min-width: 320px)","media-mf-phone-landscape":"all and (min-width: 568px)","media-mf-tablet-vertical":"all and (min-width: 768px)","media-mf-tablet-landscape":"all and (min-width: 1024px)","media-mf-laptop":"all and (min-width: 1280px)","media-mf-desktop-medium":"all and (min-width: 1440px)","media-mf-desktop-large":"all and (min-width: 1920px)","media-mf-desktop-extra-large":"all and (min-width: 2560px)","container-phone":"(max-width: 767px)","container-phone-vertical":"(max-width: 479px)","container-mf-phone-vertical":"(min-width: 320px)","container-mf-phone-landscape":"(min-width: 568px)","container-mf-tablet-vertical":"(min-width: 768px)","container-mf-tablet-landscape":"(min-width: 1024px)","container-mf-laptop":"(min-width: 1280px)","container-mf-desktop-medium":"(min-width: 1440px)","container-mf-desktop-large":"(min-width: 1920px)","container-mf-desktop-extra-large":"(min-width: 2560px)","media-laptop":"all and (min-width: 1280px) and (max-width: 1439px)","media-laptop-and-desktop-medium":"all and (min-width: 1280px) and (max-width: 1919px)","media-landscape":"all and (min-device-width: 375px) and (max-device-height: 812px) and (orientation: landscape)","media-phone-landscape":"all and (max-height: 440px) and (orientation: landscape)","media-widgetbar-breakpoint":"all and (max-width: 1064px)","z-index-content-page":1,"z-index-chart-legend":6,"z-index-chart-right-corner-controls":7,"z-index-loading-screen":8,"z-index-dropdown":99,"z-index-toolbar-popup-menu":100,"z-index-tooltip":1000,"z-index-user-link-popup":900,"z-index-sticky-search-bar":101,"z-index-resizable-drawer":800,"disabled-state-opacity":0.5}')
        }
    },
    e => {
        e.O(0, [46996, 80031, 98185, 83439, 38752, 67780, 66032, 98681, 80259, 38452, 3579, 55822, 61667, 93853, 32950, 91659, 66534, 11194, 3016, 26235, 67799, 14306, 31743, 27754, 27917, 67845, 82321, 90345, 26312, 47793, 68558, 69022, 25977, 15910, 61127, 78887, 9887, 3423, 19716, 3345, 46832, 513, 52068], (() => {
            return t = 277025, e(e.s = t);
            var t
        }));
        e.O()
    }
]);