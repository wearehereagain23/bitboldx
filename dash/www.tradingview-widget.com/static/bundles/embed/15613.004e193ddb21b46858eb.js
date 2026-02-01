(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [15613, 35209, 49424], {
        656441: e => {
            e.exports = {
                intersectionZone: "intersectionZone-ZNllYKLM",
                intersectionDetector: "intersectionDetector-ZNllYKLM",
                left: "left-ZNllYKLM",
                right: "right-ZNllYKLM"
            }
        },
        811641: e => {
            e.exports = {
                block: "block-MmG1COaB",
                emptyStateIcon: "emptyStateIcon-MmG1COaB"
            }
        },
        983196: e => {
            e.exports = {
                cell: "cell-watLl1X3",
                iconWrapper: "iconWrapper-watLl1X3",
                detailArrow: "detailArrow-watLl1X3"
            }
        },
        677314: e => {
            e.exports = {
                table: "table-BcR82UGK",
                emptyStateIcon: "emptyStateIcon-BcR82UGK",
                empty: "empty-BcR82UGK"
            }
        },
        797068: e => {
            e.exports = {
                td: "td-QD7j7Kwk",
                alignRight: "alignRight-QD7j7Kwk",
                colorInTheMoney: "colorInTheMoney-QD7j7Kwk",
                center: "center-QD7j7Kwk",
                selected: "selected-QD7j7Kwk",
                navigated: "navigated-QD7j7Kwk"
            }
        },
        988126: e => {
            e.exports = {
                th: "th-onCJ9eHy",
                central: "central-onCJ9eHy",
                alignCenter: "alignCenter-onCJ9eHy",
                alignRight: "alignRight-onCJ9eHy"
            }
        },
        235949: e => {
            e.exports = {
                underlyingCell: "underlyingCell-V5zfATx2",
                underlyingBadge: "underlyingBadge-V5zfATx2"
            }
        },
        322173: e => {
            e.exports = {
                root: "root-KCA_H69G"
            }
        },
        963541: e => {
            e.exports = {
                container: "container-jOonPmbB",
                leftShadow: "leftShadow-jOonPmbB",
                rightShadow: "rightShadow-jOonPmbB",
                wrapper: "wrapper-jOonPmbB",
                table: "table-jOonPmbB",
                hoverable: "hoverable-jOonPmbB",
                cellDetail: "cellDetail-jOonPmbB",
                firstRowHead: "firstRowHead-jOonPmbB",
                secondRowHead: "secondRowHead-jOonPmbB",
                skeletonContainer: "skeletonContainer-jOonPmbB",
                skeletonRectangle: "skeletonRectangle-jOonPmbB"
            }
        },
        202719: e => {
            e.exports = {
                root: "root-VGQwaq8_",
                scrollContainer: "scrollContainer-VGQwaq8_",
                group: "group-VGQwaq8_",
                groupTitle: "groupTitle-VGQwaq8_",
                items: "items-VGQwaq8_",
                item: "item-VGQwaq8_"
            }
        },
        846811: e => {
            e.exports = {
                root: "root-jBbUvk85",
                scrollContainer: "scrollContainer-jBbUvk85",
                group: "group-jBbUvk85",
                subgroup: "subgroup-jBbUvk85",
                groupTitle: "groupTitle-jBbUvk85",
                oneGroup: "oneGroup-jBbUvk85",
                leftFade: "leftFade-jBbUvk85",
                rightFade: "rightFade-jBbUvk85",
                leftArrow: "leftArrow-jBbUvk85",
                rightArrow: "rightArrow-jBbUvk85",
                items: "items-jBbUvk85",
                item: "item-jBbUvk85",
                itemContent: "itemContent-jBbUvk85",
                counter: "counter-jBbUvk85"
            }
        },
        705164: e => {
            e.exports = {
                placeHolder: "placeHolder-ylwae_Gt",
                hidden: "hidden-ylwae_Gt"
            }
        },
        322536: e => {
            e.exports = {
                wrapper: "wrapper-K4u4Ng3Z",
                title: "title-K4u4Ng3Z",
                additionalButton: "additionalButton-K4u4Ng3Z",
                buttons: "buttons-K4u4Ng3Z",
                text: "text-K4u4Ng3Z",
                button: "button-K4u4Ng3Z"
            }
        },
        241473: (e, t, n) => {
            "use strict";
            n.d(t, {
                IntersectionZone: () => u
            });
            var r = n(50959),
                s = n(497754),
                o = n.n(s),
                i = n(449807),
                a = n(656441);
            const l = 1,
                c = {
                    [-1]: a.left,
                    1: a.right
                };

            function u(e) {
                const {
                    intersectionCb: t,
                    position: n,
                    className: s,
                    intersectionWidth: u = l,
                    root: d
                } = e, h = (0, r.useCallback)((e => t(e[e.length - 1])), []), m = (0, i.useIntersectionObserver)(h, {
                    root: d
                });
                return r.createElement("div", {
                    className: o()(a.intersectionZone, s)
                }, r.createElement("span", {
                    ref: m,
                    className: o()(a.intersectionDetector, c[n]),
                    style: {
                        width: u
                    }
                }))
            }
        },
        829448: (e, t, n) => {
            "use strict";
            n.d(t, {
                ScannerUtils: () => r
            });
            const r = new class {
                mapScannerSymbol(e, t) {
                    const n = {
                        name: t.s
                    };
                    for (let r = 0; r < e.length; r++) n[e[r]] = t.f[r];
                    return n
                }
                isOptionType(e) {
                    return "string" == typeof e && ["call", "put"].includes(e)
                }
                isExpiration(e) {
                    return "number" == typeof e
                }
                isRoot(e) {
                    return "string" == typeof e
                }
                isStrike(e) {
                    return "number" == typeof e
                }
                parseNumber(e) {
                    return "number" == typeof e ? e : null
                }
                parseString(e) {
                    return "string" == typeof e ? e : null
                }
                parseType(e) {
                    return "string" == typeof e ? e : "undefined"
                }
                parseExpiration(e) {
                    return "number" == typeof e ? e : null
                }
            }
        },
        523909: (e, t, n) => {
            "use strict";
            n.d(t, {
                EmptySymbolQuotes: () => c
            });
            var r = n(497754),
                s = n.n(r),
                o = n(444372),
                i = n(50959),
                a = n(97275),
                l = n(811641);

            function c(e) {
                const {
                    className: t,
                    symbol: r
                } = e;
                return i.createElement(a.EmptyStateBlock, {
                    className: s()(t, l.block),
                    iconClass: l.emptyStateIcon,
                    title: o.t(null, {
                        replace: {
                            symbol: r
                        }
                    }, n(328106)),
                    text: o.t(null, void 0, n(724125))
                })
            }
        },
        531821: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainPicker: () => i
            });
            var r = n(50959),
                s = n(570261),
                o = n(117102);

            function i(e) {
                const {
                    className: t,
                    state: n,
                    value: i,
                    onChange: a
                } = e, l = (0, r.useMemo)((() => [i]), [i]), c = (0, r.useCallback)((e => a(e[0])), [a]);
                return "loading" === n.state ? r.createElement(o.PickerSkeleton, null) : "error" === n.state ? null : r.createElement(s.Picker, {
                    "data-qa-id": "option-chain-picker",
                    className: t,
                    groups: n.data.groups,
                    mode: "single-select",
                    onChange: c,
                    values: l
                })
            }
        },
        422816: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainSkeleton: () => u
            });
            var r = n(774218),
                s = n(201930),
                o = n(497754),
                i = n(444372),
                a = n(50959),
                l = n(189795),
                c = n(963541);

            function u(e) {
                const {
                    centralColsCount: t = 2,
                    sideColsCount: u = 6,
                    className: d,
                    rowsCount: h = 20
                } = e, m = (0, a.useRef)(null), p = (0, a.useMemo)((() => [...Array(h).keys()]), [h]), g = (0, a.useMemo)((() => [...Array(t + 2 * u).keys()]), [t, u]);
                return (0, r.useIsomorphicLayoutEffect)((() => {
                    m.current && m.current.scrollTo((m.current.scrollWidth - m.current.clientWidth) / 2, 0)
                }), []), a.createElement(s.Skeleton, {
                    className: d
                }, a.createElement("div", {
                    ref: m,
                    className: o(c.container, c.skeletonContainer)
                }, a.createElement("table", {
                    className: c.table
                }, a.createElement("thead", null, a.createElement("tr", {
                    className: c.firstRowHead
                }, a.createElement("th", {
                    colSpan: u
                }, i.t(null, {
                    context: "options_type"
                }, n(118633))), a.createElement("th", {
                    colSpan: t
                }), a.createElement("th", {
                    colSpan: u
                }, i.t(null, {
                    context: "options_type"
                }, n(337214))))), a.createElement("tbody", null, p.map((e => a.createElement("tr", {
                    key: e
                }, g.map((e => a.createElement(l.OptionChainTd, {
                    key: e,
                    align: "center",
                    cellId: e.toString(),
                    color: "in-the-money",
                    part: "central",
                    rowId: e.toString()
                }, a.createElement(s.Skeleton.Rectangle, {
                    className: c.skeletonRectangle
                })))))))))))
            }
        },
        498499: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainStated: () => F
            });
            var r = n(497754),
                s = n.n(r),
                o = n(444372),
                i = n(50959),
                a = n(97275),
                l = n(331430),
                c = n(778785);

            function u(e, t, n, r, s) {
                const o = e ? .firstChild,
                    i = t.dataset.cellPart,
                    a = "call" === i ? r.current : "put" === i ? s.current : null;
                e && o instanceof HTMLElement && a && requestAnimationFrame((() => {
                    const r = t.getBoundingClientRect().height,
                        s = t.offsetTop,
                        i = a.offsetLeft + a.offsetWidth / 2 + "px",
                        l = s + r - 4 + "px";
                    e.style.visibility = "visible", e.style.transform = `translate(calc(${i} - 50%), calc(${l} - 50%))`, o.style.transform = `rotate(${"open"===n?"90deg":"-90deg"})`
                }))
            }

            function d(e) {
                requestAnimationFrame((() => {
                    e.style.visibility = "hidden", e.style.transform = ""
                }))
            }
            var h = n(591800),
                m = n(94811);
            var p = n(650151),
                g = n(921946);
            var f = n(774218);
            var y = n(79205),
                b = n(758478),
                C = n.n(b),
                v = n(983196);
            const _ = (0, i.forwardRef)(((e, t) => {
                const {
                    isDetailArrow: n = !1
                } = e;
                return i.createElement("tr", null, i.createElement("td", {
                    className: v.cell
                }, i.createElement("div", {
                    ref: t,
                    className: s()(v.iconWrapper, {
                        [v.detailArrow]: n
                    })
                }, i.createElement(y.Icon, {
                    icon: C()
                }))))
            }));
            var S = n(189795),
                w = n(988126);
            const k = i.memo((function(e) {
                const {
                    align: t,
                    sort: n,
                    children: r,
                    central: o
                } = e;
                return i.createElement("th", {
                    className: s()(w.th, {
                        [w.central]: o,
                        [w.alignCenter]: "center" === t,
                        [w.alignRight]: "right" === t
                    }),
                    "aria-sort": n
                }, r)
            }));
            var E = n(963541);
            const R = i.memo((function(e) {
                const {
                    className: t,
                    data: n,
                    scrollTriggerObj: r,
                    onSelect: o,
                    scrollShadows: a = !1,
                    withDetailsRows: c = !1,
                    hoverable: u = !1,
                    hiddenColumns: d
                } = e, {
                    scrollContainerRef: h,
                    scrollToRow: m
                } = function(e, t) {
                    const n = (0, i.useRef)(null),
                        r = (0, i.useCallback)((e => {
                            const t = n.current;
                            if (!t) return;
                            const r = t.querySelector(`td[data-cell-id="${e}"]`);
                            if (!(r instanceof HTMLTableCellElement)) return;
                            const s = r.closest("tr");
                            if (!(s instanceof HTMLTableRowElement)) return;
                            const o = t.querySelector("thead");
                            o instanceof HTMLTableSectionElement && t.scrollTo((t.scrollWidth - t.clientWidth) / 2, s.offsetTop - t.offsetHeight / 2 + s.offsetHeight / 2 - o.offsetHeight / 2)
                        }), []);
                    return (0, f.useIsomorphicLayoutEffect)((() => {
                        e && r(e)
                    }), [e, t]), {
                        scrollContainerRef: n,
                        scrollToRow: r
                    }
                }(n.initialScrollPositionCellId, r), [y, b] = ((e, t) => {
                    const [n, r] = (0, i.useState)(!1), [s, o] = (0, i.useState)(!1);
                    return (0, i.useEffect)((() => {
                        if (!t) return;
                        const n = e.current;
                        if (null === n) return;
                        const [s, i] = (0, g.rafThrottle)((function() {
                            const {
                                scrollLeft: e,
                                scrollWidth: t,
                                offsetWidth: s
                            } = (0, p.ensureNotNull)(n), i = t - (e + s);
                            r(e > 0), o(i >= 4)
                        }));
                        return n.addEventListener("scroll", s, {
                            passive: !0
                        }), () => {
                            n.removeEventListener("scroll", s), i()
                        }
                    }), [t, e]), [n, s]
                })(h, a);
                return i.createElement(l.OverlayScrollWrapper, {
                    "data-qa-id": "option-chain",
                    className: s()(t, E.container, {
                        [E.hoverable]: u,
                        [E.leftShadow]: y,
                        [E.rightShadow]: b
                    }),
                    wrapperClassName: E.wrapper,
                    scrollContainerRef: h
                }, i.createElement(I, {
                    data: n,
                    onSelect: o,
                    scrollToRow: m,
                    withDetailsRows: c,
                    hiddenColumns: d
                }))
            }));
            const I = i.memo((function(e) {
                const {
                    data: t,
                    onSelect: r,
                    scrollToRow: s,
                    withDetailsRows: a,
                    hiddenColumns: l
                } = e, {
                    centralCols: p,
                    centralColsData: g,
                    rows: f,
                    sideCols: y,
                    sideColsData: b
                } = t, [C, v] = (0, i.useState)(null), {
                    handleTableKeyDown: S,
                    navigatedId: w,
                    tableFocus: R,
                    selectOption: I,
                    tableRef: O,
                    tableTabIndex: x
                } = function(e, t, n, r, s) {
                    const o = (0, i.useRef)(null),
                        [a, l] = (0, i.useState)(!1),
                        [c, u] = (0, i.useState)();
                    (0, i.useEffect)((() => {
                        const e = o.current;
                        if (e) return e.addEventListener("focus", t), e.addEventListener("blur", n), () => {
                            e.removeEventListener("focus", t), e.removeEventListener("blur", n)
                        };

                        function t() {
                            l(!0)
                        }

                        function n() {
                            l(!1)
                        }
                    }), []), (0, i.useEffect)((() => {
                        r && o.current ? .focus()
                    }), [n, r]);
                    const d = (0, i.useMemo)((() => {
                            if (e) return e;
                            if (t) return t;
                            for (const e of n)
                                if ((0, m.isOptionRow)(e)) {
                                    if (e.callId) return e.callId;
                                    if (e.putId) return e.putId
                                }
                            return null
                        }), [n, e, t]),
                        p = (0, i.useMemo)((() => {
                            const e = {};
                            for (let t = 0; t < n.length; t++) {
                                const r = n[t];
                                let s = null;
                                for (let e = t - 1; e >= 0; e--) {
                                    const t = n[e];
                                    if ((0, m.isOptionRow)(t) && t.callId) {
                                        s = t.callId;
                                        break
                                    }
                                }
                                let o = null;
                                for (let e = t - 1; e >= 0; e--) {
                                    const t = n[e];
                                    if ((0, m.isOptionRow)(t) && t.putId) {
                                        o = t.putId;
                                        break
                                    }
                                }
                                let i = null;
                                for (let e = t + 1; e < n.length; e++) {
                                    const t = n[e];
                                    if ((0, m.isOptionRow)(t) && t.callId) {
                                        i = t.callId;
                                        break
                                    }
                                }
                                let a = null;
                                for (let e = t + 1; e < n.length; e++) {
                                    const t = n[e];
                                    if ((0, m.isOptionRow)(t) && t.putId) {
                                        a = t.putId;
                                        break
                                    }
                                }(0, m.isCustomRow)(r) && (e[r.id] = {
                                    38: s ? ? r.id,
                                    39: o ? ? r.id,
                                    40: i ? ? r.id,
                                    37: s ? ? r.id
                                }), (0, m.isOptionRow)(r) && (r.callId && (e[r.callId] = {
                                    38: s ? ? r.callId,
                                    39: r.putId ? ? r.callId,
                                    40: i ? ? r.callId,
                                    37: r.callId
                                }), r.putId && (e[r.putId] = {
                                    38: o ? ? r.putId,
                                    39: r.putId,
                                    40: a ? ? r.putId,
                                    37: r.callId ? ? r.putId
                                }))
                            }
                            return e
                        }), [n]),
                        g = (0, i.useCallback)((e => {
                            if (!r) return;
                            if (e.defaultPrevented) return;
                            const t = p[c ? ? d ? ? ""],
                                n = (0, h.hashFromEvent)(e);
                            switch (n) {
                                case 38:
                                case 39:
                                case 40:
                                case 37:
                                    e.preventDefault(), t && (u(t[n]), s(t[n]));
                                    break;
                                case 13:
                                    e.preventDefault(), c && r(c)
                            }
                        }), [d, r, p, c, s]),
                        f = (0, i.useCallback)((e => {
                            r && r(e)
                        }), [r]),
                        y = (0, i.useMemo)((() => r ? 0 : void 0), [r]);
                    return {
                        handleTableKeyDown: g,
                        navigatedId: c,
                        selectOption: f,
                        tableFocus: a,
                        tableRef: o,
                        tableTabIndex: y
                    }
                }(t.selectedCellId, t.initialScrollPositionCellId, t.rows, r, s), {
                    expandArrowHoverRef: F,
                    expandArrowOpenRef: M,
                    handleCellClick: T,
                    handleCellMouseEnter: P,
                    handleCellMouseLeave: B,
                    callThRef: D,
                    putThRef: L
                } = function(e, t) {
                    const n = (0, i.useRef)(null),
                        r = (0, i.useRef)(null),
                        s = (0, i.useRef)(null),
                        o = (0, i.useRef)(null),
                        a = (0, i.useRef)(e);
                    a.current = e;
                    const l = (0, i.useCallback)((() => {
                            const e = n.current;
                            t && !c.touch && e && d(e)
                        }), [t]),
                        h = (0, i.useCallback)((e => {
                            const r = n.current,
                                i = e.currentTarget.dataset.cellId;
                            t && !c.touch && r && u(r, e.currentTarget, a.current === i ? "open" : "close", s, o)
                        }), [t]),
                        m = (0, i.useCallback)((e => {
                            const i = r.current,
                                l = n.current,
                                h = e.currentTarget.dataset.cellId;
                            t && i && l && (c.touch || u(l, e.currentTarget, a.current !== h ? "open" : "close", s, o), a.current === h ? d(i) : u(i, e.currentTarget, "open", s, o))
                        }), [t]);
                    return {
                        callThRef: s,
                        expandArrowHoverRef: n,
                        expandArrowOpenRef: r,
                        handleCellClick: m,
                        handleCellMouseEnter: h,
                        handleCellMouseLeave: l,
                        putThRef: o
                    }
                }(C, a), H = (0, i.useMemo)((() => l ? y.filter((e => !0 !== l[e])) : y), [y, l]), A = (0, i.useMemo)((() => H.slice().reverse()), [H]), U = (0, i.useCallback)((e => {
                    if (e.defaultPrevented) return;
                    const t = e.currentTarget.dataset.cellId;
                    t && (I(t), a && (T(e), v((e => e === t ? null : t))))
                }), [T, I, a]), j = (0, i.useMemo)((() => f.filter((e => !(0, m.isOptionDetailRow)(e) || e.optionId === C))), [f, C]), {
                    rowsWithUnderlying: q,
                    getPartColor: G
                } = function(e, t) {
                    const [n, r] = (0, i.useState)((() => e ? e.getUnderlyingIndex(t, e.price) : -1));
                    (0, i.useEffect)((() => {
                        e && r(e.getUnderlyingIndex(t, e.price))
                    }), [t, e]);
                    const s = (0, i.useCallback)((n => {
                        e && r(e.getUnderlyingIndex(t, n))
                    }), [t, e]);
                    return {
                        rowsWithUnderlying: (0, i.useMemo)((() => {
                            if (n > 0 && n < t.length && e) {
                                const r = e.createUnderlyingRow(s),
                                    o = [...t];
                                return o.splice(n, 0, r), o
                            }
                            return t
                        }), [t, s, e, n]),
                        getPartColor: (0, i.useCallback)((t => e ? .getPartColor(t, n) ? ? null), [e, n])
                    }
                }(t.underlyingBadge, j);
                return i.createElement("table", {
                    className: E.table,
                    onKeyDown: S,
                    ref: O,
                    tabIndex: x
                }, i.createElement("thead", null, i.createElement("tr", {
                    className: E.firstRowHead
                }, H.length > 0 && i.createElement("th", {
                    ref: D,
                    colSpan: H.length
                }, o.t(null, {
                    context: "options_type"
                }, n(118633))), i.createElement("th", {
                    colSpan: t.centralCols.length
                }), H.length > 0 && i.createElement("th", {
                    ref: L,
                    colSpan: H.length
                }, o.t(null, {
                    context: "options_type"
                }, n(337214)))), i.createElement("tr", {
                    className: E.secondRowHead
                }, H.map((e => i.createElement(k, {
                    key: "call" + e,
                    align: b[e].align,
                    sort: b[e].sort
                }, b[e].title))), p.map((e => i.createElement(k, {
                    key: e,
                    align: g[e].align,
                    sort: g[e].sort,
                    central: !0
                }, g[e].title))), A.map((e => i.createElement(k, {
                    key: "put" + e,
                    align: b[e].align,
                    sort: b[e].sort
                }, b[e].title))))), i.createElement("tbody", null, q.map(((e, n) => {
                    const r = (0, m.isOptionDetailRow)(e) ? e.optionId : e.id,
                        s = (0, m.isOptionRow)(e) && (void 0 !== t.selectedCellId && e.callId === t.selectedCellId || e.callId === C),
                        o = (0, m.isOptionRow)(e) && (void 0 !== t.selectedCellId && e.putId === t.selectedCellId || e.putId === C),
                        a = (0, m.isOptionRow)(e) && R && e.callId === w,
                        l = (0, m.isOptionRow)(e) && R && e.putId === w,
                        c = G(n);
                    return i.createElement(N, {
                        key: r,
                        callPartColor: c ? .call,
                        data: t,
                        navigatedCall: a,
                        navigatedPut: l,
                        onClick: U,
                        onMouseEnter: P,
                        onMouseLeave: B,
                        displaySideCols: H,
                        putPartColor: c ? .put,
                        reverseSideCols: A,
                        rowData: e,
                        selectedCall: s,
                        selectedPut: o
                    })
                })), a && i.createElement(_, {
                    ref: M,
                    isDetailArrow: !0
                }), a && i.createElement(_, {
                    ref: F
                })))
            }));
            const N = i.memo((function(e) {
                const {
                    data: t,
                    displaySideCols: n,
                    reverseSideCols: r,
                    rowData: s,
                    callPartColor: o,
                    putPartColor: a,
                    selectedCall: l,
                    selectedPut: c,
                    onClick: u,
                    onMouseEnter: d,
                    onMouseLeave: h,
                    navigatedCall: p,
                    navigatedPut: g
                } = e, {
                    centralCols: f,
                    centralColsData: y,
                    sideColsData: b
                } = t, C = 2 * n.length + f.length, v = (0, i.useRef)(null), _ = (0, i.useCallback)((e => {
                    v.current && (v.current.dataset.hoverPart = e.currentTarget.dataset.cellPart), d(e)
                }), [d]), w = (0, i.useCallback)((e => {
                    v.current && delete v.current.dataset.hoverPart, h(e)
                }), [h]);
                return (0, m.isCustomRow)(s) ? i.createElement(i.Fragment, null, s.render({
                    totalColumns: C
                })) : (0, m.isOptionDetailRow)(s) ? i.createElement("tr", null, i.createElement("td", {
                    className: E.cellDetail,
                    colSpan: C
                }, s.render())) : i.createElement("tr", {
                    ref: v,
                    "data-row-id": s.id
                }, n.map((e => i.createElement(S.OptionChainTd, {
                    key: "call" + e,
                    align: b[e].align,
                    cellId: s.callId,
                    color: o ? ? s.callPartColor,
                    customContentRender: b[e].customContentRender,
                    navigated: p,
                    onClick: u,
                    onMouseEnter: _,
                    onMouseLeave: w,
                    part: "call",
                    rowId: s.id,
                    selected: l
                }, s.call[e]))), f.map((e => i.createElement(S.OptionChainTd, {
                    key: e,
                    align: y[e].align,
                    color: "center",
                    customContentRender: y[e].customContentRender,
                    part: "central",
                    rowId: s.id
                }, s.central[e]))), r.map((e => i.createElement(S.OptionChainTd, {
                    key: "put" + e,
                    align: b[e].align,
                    cellId: s.putId,
                    color: a ? ? s.putPartColor,
                    customContentRender: b[e].customContentRender,
                    navigated: g,
                    part: "put",
                    rowId: s.id,
                    selected: c,
                    onClick: u,
                    onMouseEnter: _,
                    onMouseLeave: w
                }, s.put[e]))))
            }));
            var O = n(422816),
                x = n(677314);

            function F(e) {
                const {
                    className: t,
                    state: s,
                    skeletonCentralColsCount: l,
                    skeletonSideColsCount: c,
                    ...u
                } = e;
                return "loading" === s.state ? i.createElement(O.OptionChainSkeleton, {
                    className: r(x.table, t),
                    centralColsCount: l,
                    sideColsCount: c
                }) : "error" === s.state ? i.createElement(a.EmptyStateBlock, {
                    className: r(x.table, x.empty, t),
                    iconClass: x.emptyStateIcon,
                    title: o.t(null, void 0, n(726241)),
                    text: o.t(null, void 0, n(629740))
                }) : i.createElement(R, {
                    className: r(x.table, t),
                    data: s.data,
                    ...u
                })
            }
        },
        189795: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainTd: () => a
            });
            var r = n(497754),
                s = n.n(r),
                o = n(50959),
                i = n(797068);
            const a = o.memo((function(e) {
                const {
                    customContentRender: t,
                    onClick: n,
                    onMouseEnter: r,
                    onMouseLeave: a,
                    ...l
                } = e, {
                    align: c = "right",
                    cellId: u,
                    children: d,
                    color: h = "in-the-money",
                    part: m,
                    rowId: p,
                    selected: g,
                    navigated: f
                } = l;
                return o.createElement("td", {
                    "data-cell-id": u,
                    "data-cell-part": u && m,
                    "data-row-id": p,
                    onClick: n,
                    onMouseEnter: r,
                    onMouseLeave: a,
                    className: s()(i.td, {
                        [i.alignRight]: "right" === c,
                        [i.selected]: g,
                        [i.navigated]: f,
                        [i.colorInTheMoney]: "in-the-money" === h,
                        [i.center]: "center" === h
                    })
                }, t ? t(l) : d)
            }))
        },
        380992: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainUnderlyingRow: () => l
            });
            var r = n(50959),
                s = n(643008),
                o = n(89831),
                i = n(716601),
                a = n(235949);
            const l = r.memo((function(e) {
                const {
                    colSpan: t,
                    price: n,
                    symbol: l
                } = e, c = (0, r.useMemo)((() => new o.PriceFormatter({
                    priceScale: 10 ** (0, i.getNumberFraction)(n).length
                }).format(n)), [n]);
                return r.createElement("tr", {
                    "data-qa-id": "option-chain-underlying-row"
                }, r.createElement("td", {
                    className: a.underlyingCell,
                    colSpan: t,
                    "data-cell-id": l
                }, r.createElement("div", {
                    className: a.underlyingBadge
                }, (0, s.splitSymbolName)(l)[1], " ", c)))
            }))
        },
        718155: (e, t, n) => {
            "use strict";
            n.d(t, {
                OptionChainWrapper: () => a
            });
            var r = n(497754),
                s = n.n(r),
                o = n(50959),
                i = n(322173);

            function a(e) {
                const {
                    children: t,
                    className: n
                } = e;
                return o.createElement("div", {
                    className: s()(i.root, n)
                }, t)
            }
        },
        94811: (e, t, n) => {
            "use strict";

            function r(e) {
                return "option" === e.type
            }

            function s(e) {
                return "custom" === e.type
            }

            function o(e) {
                return "detail" === e.type
            }
            n.d(t, {
                isCustomRow: () => s,
                isOptionDetailRow: () => o,
                isOptionRow: () => r
            })
        },
        884984: (e, t, n) => {
            "use strict";

            function r(e, t) {
                if (null == e) return "–";
                const n = t.format(e);
                return 0 === Number(n) ? "0" : n
            }

            function s(e, t) {
                return r(null == e ? null : 100 * e, t)
            }

            function o(e, t) {
                return 0 === e ? "–" : r(e, t)
            }
            n.d(t, {
                chainFormatIV: () => s,
                chainFormatNumber: () => r,
                chainFormatSpread: () => o
            })
        },
        117102: (e, t, n) => {
            "use strict";
            n.d(t, {
                PickerSkeleton: () => l
            });
            var r = n(201930),
                s = n(497754),
                o = n(50959),
                i = n(202719);
            const a = [{
                key: 1,
                items: [...Array(6).keys()]
            }, {
                key: 2,
                items: [...Array(8).keys()]
            }, {
                key: 3,
                items: [...Array(5).keys()]
            }, {
                key: 4,
                items: [...Array(4).keys()]
            }, {
                key: 5,
                items: [...Array(3).keys()]
            }, {
                key: 6,
                items: [...Array(1).keys()]
            }];

            function l(e) {
                const {
                    className: t
                } = e;
                return o.createElement(r.Skeleton, {
                    className: s(t, i.root)
                }, o.createElement("div", {
                    className: i.scrollContainer
                }, a.map((e => o.createElement("div", {
                    className: i.group,
                    key: e.key
                }, o.createElement(r.Skeleton.Rectangle, {
                    className: i.groupTitle
                }), o.createElement("div", {
                    className: i.items
                }, e.items.map((e => o.createElement(r.Skeleton.Rectangle, {
                    key: e,
                    className: i.item
                })))))))))
            }
        },
        570261: (e, t, n) => {
            "use strict";
            n.d(t, {
                Picker: () => p
            });
            var r = n(634139),
                s = n(915812),
                o = n(941777),
                i = n(449807),
                a = n(79205),
                l = n(241473),
                c = n(497754),
                u = n(50959),
                d = n(969680),
                h = n(615309),
                m = n(846811);
            const p = (0, u.memo)((function(e) {
                const {
                    className: t,
                    groups: n,
                    maxSelectedItems: d = 5,
                    mode: p = "multi-select",
                    onChange: f,
                    onRemove: y,
                    onSelect: b,
                    values: C = [],
                    ...v
                } = e, _ = (0, u.useRef)(null), [S, w] = (0,
                    u.useState)(!1), [k, E] = (0, u.useState)(!1), R = (0, i.useIntersectionObserver)(((e, t) => {
                    t.disconnect();
                    const n = e[e.length - 1];
                    n && !n.isIntersecting && null !== _.current && _.current.scrollTo({
                        left: n.target.offsetLeft - _.current.clientWidth / 2 + n.target.clientWidth / 2
                    })
                }), {
                    root: _
                });
                return u.createElement("div", {
                    className: c(t, m.root, {
                        [m.rightFade]: k,
                        [m.leftFade]: S
                    }),
                    ...v
                }, u.createElement(r.LightButton, {
                    "data-qa-id": "picker-left",
                    className: m.leftArrow,
                    size: "xsmall",
                    variant: "secondary",
                    startSlot: u.createElement(a.Icon, {
                        icon: h
                    }),
                    onClick: () => g("to-left", _.current),
                    tabIndex: S ? void 0 : -1
                }), u.createElement(r.LightButton, {
                    "data-qa-id": "picker-right",
                    className: m.rightArrow,
                    size: "xsmall",
                    variant: "secondary",
                    startSlot: u.createElement(a.Icon, {
                        icon: h
                    }),
                    onClick: () => g("to-right", _.current),
                    tabIndex: k ? void 0 : -1
                }), u.createElement("div", {
                    className: m.scrollContainer,
                    ref: _
                }, u.createElement(l.IntersectionZone, {
                    position: -1,
                    intersectionCb: function(e) {
                        w(!e.isIntersecting)
                    }
                }), n.map((e => u.createElement("div", {
                    "data-qa-id": "picker-group",
                    key: e.id,
                    className: c(m.group, {
                        [m.subgroup]: e.subgroup,
                        [m.oneGroup]: 1 === n.length
                    })
                }, u.createElement("div", {
                    "data-qa-id": "picker-group-title",
                    className: m.groupTitle
                }, u.createElement("span", null, e.title)), u.createElement("div", {
                    className: m.items
                }, e.items.map((e => e.customContent ? u.createElement("div", {
                    key: e.value,
                    className: m.item
                }, e.customContent) : u.createElement(s.SquareButton, {
                    key: e.value,
                    className: c("apply-common-tooltip", m.item),
                    color: C.includes(e.value) ? "black" : "gray",
                    disabled: C.length >= d && !C.includes(e.value),
                    onClick: t => ((e, t) => {
                        if (C.includes(t)) {
                            if (C.length <= 1) return;
                            y ? .(t), "single-select" === p ? f ? .([]) : "multi-select" === p && f ? .(C.filter((e => t !== e)))
                        } else b ? .(t), e.currentTarget.scrollIntoView({
                            behavior: "smooth",
                            inline: "nearest",
                            block: "nearest"
                        }), "single-select" === p ? f ? .([t]) : "multi-select" === p && f ? .([...C, t])
                    })(t, e.value),
                    reference: C[0] === e.value ? R : void 0,
                    size: "xsmall",
                    title: e.tooltip
                }, u.createElement("span", {
                    className: m.itemContent
                }, e.title, e.count && u.createElement(o.Counter, {
                    className: m.counter,
                    color: C.includes(e.value) ? "neutral" : "neutral-bold",
                    count: e.count,
                    size: "xsmall"
                }))))))))), u.createElement(l.IntersectionZone, {
                    position: 1,
                    intersectionCb: function(e) {
                        E(!e.isIntersecting)
                    }
                })))
            }));

            function g(e, t) {
                if (null === t) return;
                const n = .45 * t.clientWidth;
                "to-left" === e ? t.scrollTo({
                    left: (0, d.isRtl)() ? t.scrollLeft + n : t.scrollLeft - n,
                    behavior: "smooth"
                }) : "to-right" === e && t.scrollTo({
                    left: (0, d.isRtl)() ? t.scrollLeft - n : t.scrollLeft + n,
                    behavior: "smooth"
                })
            }
        },
        178927: (e, t, n) => {
            "use strict";
            n.d(t, {
                useGetSeries: () => o
            });
            var r = n(50959),
                s = n(262635);

            function o(e) {
                return (0, r.useMemo)((() => (0, s.buildSeries)(e)), [e])
            }
        },
        716601: (e, t, n) => {
            "use strict";
            n.d(t, {
                findMaxPrecision: () => c,
                findPrecisionByMaxValue: () => l,
                findPrecisionByMinValue: () => a,
                getNumberFraction: () => u
            });
            var r = n(960521);
            const s = 12,
                o = Math.pow(10, -1 * s);

            function i(e, t, n, r = 2) {
                let s = e,
                    i = 0;
                for (let e = 0; e < n.length; e++) n[e] < o || (s = t(s, Math.abs(n[e])), i = Math.max(i, u(n[e]).length));
                if (s >= 1) return r;
                const a = u(s);
                if (i === a.length && 1 === a.replace(/^0*/, "").length) return a.length;
                for (let e = 0; e < a.length; e++)
                    if ("0" !== a[e]) return e + r;
                return r
            }

            function a(e, t = 2) {
                return Math.min(s, i(1, Math.min, e, t))
            }

            function l(e, t = 2) {
                return Math.min(s, i(0, Math.max, e, t))
            }

            function c(e) {
                let t = 0;
                for (let n = 0; n < e.length; n++) {
                    const r = u(e[n]);
                    t = Math.max(t, r.length)
                }
                return Math.min(s, t)
            }

            function u(e) {
                return new r.Big(e).toFixed().split(".")[1] || ""
            }
        },
        114031: (e, t, n) => {
            "use strict";
            n.d(t, {
                getMostSuitableSerie: () => s
            });
            var r = n(540604);

            function s(e, t = 14) {
                if (0 === e.length) throw new Error("Need at least one series.");
                const n = (0, r.addDays)(new Date, t);
                let s = null,
                    o = null;
                for (const t of e) {
                    const e = Math.abs(t.expDate.getTime() - n.getTime());
                    (null === o || o > e) && (o = e, s = t)
                }
                return s ? ? e[e.length - 1]
            }
        },
        262635: (e, t, n) => {
            "use strict";
            n.d(t, {
                buildSeries: () => d,
                buildSeriesPickerGroups: () => l,
                formatExpirationDate: () => a,
                getDaysUntilExpiration: () => u
            });
            var r = n(643008),
                s = n(720237),
                o = n(532442),
                i = n(812352);

            function a(e, t = (0, i.getLocaleIso)()) {
                return new Intl.DateTimeFormat(t, {
                    year: "numeric",
                    day: "numeric",
                    month: "short"
                }).format(e)
            }

            function l(e) {
                const t = [],
                    n = function(e = (0, i.getLocaleIso)()) {
                        const t = new Intl.DateTimeFormat(e, {
                            day: "numeric"
                        });
                        return e => t.format(e)
                    }(),
                    r = function(e = (0, i.getLocaleIso)()) {
                        const t = new Intl.DateTimeFormat(e, {
                                year: "2-digit"
                            }),
                            n = new Intl.DateTimeFormat(e, {
                                month: "short"
                            });
                        return (e, r = !1) => r ? `${n.format(e)} '${t.format(e)}` : n.format(e)
                    }();
                for (let o = 0; o < e.length; o++) {
                    const i = e[o],
                        a = e[o + 1],
                        l = e[o - 1],
                        c = t[t.length - 1],
                        u = n(i.expDate),
                        d = (s = i.expDate, new Date(s.getFullYear(), s.getMonth(), 1)),
                        h = i.exp === a ? .exp || i.exp === l ? .exp,
                        m = !!l && l.expDate.getFullYear() !== i.expDate.getFullYear(),
                        p = {
                            title: h ? `${u} ${i.familyName}` : u,
                            value: i.id,
                            tooltip: i.label
                        };
                    c ? .id === d.toISOString() ? c.items.push(p) : t.push({
                        id: d.toISOString(),
                        items: [p],
                        title: r(d, m),
                        subgroup: m
                    })
                }
                var s;
                return t
            }

            function c(e, t, n) {
                const s = a(n),
                    o = u(n),
                    i = (0, r.splitSymbolName)(e)[1].replace(/20(\d\d)/, "$1");
                return `${s} (${o}) ${i===t?t:`${i} ${t}`}`
            }

            function u(e) {
                return Math.max(0, (0, s.getCalendarDaysDiff)(e, new Date))
            }

            function d(e) {
                const t = [];
                for (const n of e)
                    for (const e of n.series) {
                        const r = (0, o.getDateFromYYYYMMDD)(e.exp),
                            s = { ...e,
                                expDate: r,
                                familyName: n.name,
                                label: c(e.underlying, n.name, r)
                            };
                        t.push(s)
                    }
                return t.sort(((e, t) => e.exp - t.exp))
            }
        },
        962562: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                getCommonScanData: () => a,
                getRangedScanData: () => l,
                getScan2Data: () => u,
                getScanData: () => c
            });
            var r = n(803912),
                s = n(438874),
                o = n(685503),
                i = n(250378);

            function a(e, t, n, a, l, c = {
                Accept: "application/json"
            }) {
                const u = n.getMarkets(),
                    d = new URL((0, s.getBackendUrl)(u, a) + e);
                l && d.searchParams.append("label-product", l);
                const h = JSON.stringify(n.getParams());
                return (0, r.fetch)(d.toString(), {
                    signal: t,
                    method: "POST",
                    body: h,
                    credentials: "include",
                    headers: c
                }).then((e => {
                    if (400 === e.status) {
                        const {
                            status: t,
                            statusText: n
                        } = e;
                        return e.json().then((e => {
                            const r = e.error;
                            throw new i.BadRequestErrorResponse({
                                status: t,
                                statusText: n,
                                error: r
                            })
                        }))
                    }
                    if (e.ok) return e.json().then((e => e));
                    throw new o.HttpErrorResponse(e)
                }))
            }

            function l(e, t, n, r) {
                return a("scan", e, t, n, r, {
                    Accept: "application/vnd.tv.rangedSelection.v1+json"
                })
            }

            function c(e, t, n, r) {
                return a("scan", e, t, n, r)
            }

            function u(e, t, n, r) {
                return a("scan2", e, t, n, r)
            }
        },
        808538: (e, t, n) => {
            "use strict";
            var r;
            n.d(t, {
                    FilterCollection: () => s,
                    FilterOperation: () => r
                }),
                function(e) {
                    e.Less = "less", e.Greater = "greater", e.Equal = "equal", e.NotEqual = "nequal", e.EqualOrLess = "eless", e.EqualOrGreater = "egreater", e.InRange = "in_range", e.NotInRange = "not_in_range", e.Empty = "empty", e.NotEmpty = "nempty", e.Crosses = "crosses", e.CrossesAbove = "crosses_above", e.CrossesBelow = "crosses_below", e.Match = "match", e.NotMatch = "nmatch", e.SimpleMatch = "smatch", e.Has = "has", e.HasNoneOf = "has_none_of", e.AbovePercent = "above%", e.BelowPercent = "below%", e.InRangePercent = "in_range%", e.InDayRange = "in_day_range", e.InWeekRange = "in_week_range", e.InMonthRange = "in_month_range"
                }(r || (r = {}));
            class s {
                constructor() {
                    this._filters = new Set
                }
                isEmpty() {
                    return 0 === this._filters.size
                }
                clone() {
                    return (new s).setState(this.getState())
                }
                getState() {
                    return [...this._filters]
                }
                setState(e) {
                    return this._rewriteFilterSet(this._filters, e), this
                }
                resetState() {
                    return this._filters.clear(), this
                }
                addCondition(e) {
                    const t = Array.isArray(e) ? e : [e];
                    for (const e of t) this._filters.add(e);
                    return this
                }
                deleteCondition(e) {
                    return this._filters.delete(e), this
                }
                _rewriteFilterSet(e, t) {
                    e.clear(), t.forEach(e.add, e)
                }
            }
        },
        138433: (e, t, n) => {
            "use strict";
            n.d(t, {
                ScanParamsManager: () => d
            });
            var r = n(808538);
            class s {
                constructor() {
                    this._options = {}
                }
                setState(e) {
                    return this._options = e, this
                }
                restrictEod() {
                    return this._options.data_restrictions = "PREV_BAR", this
                }
                noEodRestriction() {
                    return delete this._options.data_restrictions, this
                }
                setLang(e) {
                    return this._options.lang = e, this
                }
                resetLang() {
                    return delete this._options.lang, this
                }
                getState() {
                    return { ...this._options
                    }
                }
                resetOptions() {
                    return this._options = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._options).length
                }
            }
            class o {
                constructor() {
                    this._priceConversion = {}
                }
                setPriceConversion(e) {
                    return this._priceConversion = e, this
                }
                getState() {
                    return { ...void 0 !== this._priceConversion.to_symbol ? {
                            to_symbol: this._priceConversion.to_symbol
                        } : {},
                        ...void 0 !== this._priceConversion.to_currency ? {
                            to_currency: this._priceConversion.to_currency
                        } : {},
                        ...void 0 !== this._priceConversion.disabled ? {
                            disabled: this._priceConversion.disabled
                        } : {}
                    }
                }
                reset() {
                    return this._priceConversion = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._priceConversion).length
                }
            }
            class i {
                constructor() {
                    this._symbols = {}
                }
                setState(e) {
                    return this._symbols = e, this
                }
                getState() {
                    const e = this._symbols.query ? {
                            query: { ...this._symbols.query
                            }
                        } : {},
                        t = this._symbols.tickers ? {
                            tickers: [...this._symbols.tickers]
                        } : [],
                        n = this._symbols.groups ? {
                            groups: this._symbols.groups.map((e => ({
                                type: e.type,
                                values: [...e.values]
                            })))
                        } : {},
                        r = this._symbols.symbolset ? {
                            symbolset: [...this._symbols.symbolset]
                        } : [],
                        s = this._symbols.watchlist ? {
                            watchlist: {
                                id: this._symbols.watchlist.id
                            }
                        } : {};
                    return { ...e,
                        ...t,
                        ...n,
                        ...r,
                        ...void 0 === this._symbols.black_list_symbols ? {} : {
                            black_list_symbols: this._symbols.black_list_symbols
                        },
                        ...s
                    }
                }
                setTickers(e) {
                    return this._symbols.tickers = e, this
                }
                resetTickers() {
                    return this._symbols.tickers = [], this
                }
                setTypes(e) {
                    return this._symbols = { ...this._symbols,
                        query: { ...this._symbols.query,
                            types: e
                        }
                    }, this
                }
                resetTypes() {
                    return this._symbols = { ...this._symbols,
                        query: { ...this._symbols.query,
                            types: []
                        }
                    }, this
                }
                resetState() {
                    return this._symbols = {}, this
                }
                setGroups(e) {
                    return this._symbols.groups = e, this
                }
                resetGroups() {
                    return delete this._symbols.groups, this
                }
                setSymbolset(e) {
                    return this._symbols.symbolset = e, this
                }
                resetSymbolset() {
                    return this._symbols.symbolset = [], this
                }
                resetWatchlist() {
                    const {
                        watchlist: e,
                        ...t
                    } = this._symbols;
                    return this._symbols = t, this
                }
                isEmpty() {
                    return 0 === Object.values(this._symbols).length
                }
            }
            class a {
                constructor() {
                    this._columns = new Set
                }
                setState(e) {
                    return this._columns.clear(), e.forEach(this._columns.add, this._columns), this
                }
                addColumn(e) {
                    return this._columns.add(e), this
                }
                deleteColumn(e) {
                    return this._columns.delete(e), this
                }
                getState() {
                    return [...this._columns]
                }
                resetState() {
                    return this._columns.clear(), this
                }
                isEmpty() {
                    return 0 === this._columns.size
                }
            }
            class l {
                constructor() {
                    this._range = []
                }
                getState() {
                    return [...this._range]
                }
                setState(e) {
                    return this._range = e, this
                }
                resetState() {
                    return this._range = [], this
                }
                isEmpty() {
                    return 0 === this._range.length
                }
            }
            class c {
                constructor() {
                    this._sort = {}
                }
                setState(e) {
                    return this._sort = e, this
                }
                getState() {
                    return { ...this._sort
                    }
                }
                sortBy(e) {
                    return this._sort.sortBy = e, this._sort.sortOrder || this.sortDesc(), this
                }
                sortAsc() {
                    return this._sort.sortBy && (this._sort.sortOrder = "asc"), this
                }
                sortDesc() {
                    return this._sort.sortBy && (this._sort.sortOrder = "desc"), this
                }
                resetState() {
                    return this._sort = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._sort).length
                }
            }
            class u {
                constructor() {
                    this._filter = void 0
                }
                resetFilter() {
                    return this._filter = void 0, this
                }
                getState() {
                    return this._filter ? JSON.parse(JSON.stringify(this._filter)) : void 0
                }
                setState(e) {
                    return this._filter = e, this
                }
                addFilter2(e) {
                    const t = this.getState();
                    if (!t) return this.setState({
                        operator: e.operator,
                        operands: e.operands
                    }), this;
                    const {
                        operator: n,
                        operands: r
                    } = t;
                    return this.setState({
                        operator: n,
                        operands: [...r, ...e.operands]
                    }), this
                }
            }
            class d {
                constructor() {
                    this._filterCollection = new r.FilterCollection, this._filterCollectionOR = new r.FilterCollection, this._columns = new a, this._ignoreUnknownFields = !1, this._options = new s, this._priceConversion = new o, this._range = new l, this._sort = new c, this._symbols = new i, this._markets = []
                }
                getParams() {
                    const e = this.getFilter2(),
                        t = e ? {
                            filter2: e
                        } : void 0,
                        n = this.getPreset(),
                        r = n ? {
                            preset: n
                        } : void 0;
                    return {
                        columns: this.isColumnsEmpty() ? void 0 : this.getColumns(),
                        filter: this.isFiltersEmpty() ? void 0 : this.getFilters(),
                        filterOR: this.isFilterOrEmpty() ? void 0 : this.getFilterOR(),
                        ignore_unknown_fields: this.getIgnoreUnknownFields(),
                        options: this.isOptionsEmpty() ? void 0 : this.getOptions(),
                        price_conversion: this.isPriceConversionsEmpty() ? void 0 : this.getPriceConversion(),
                        range: this.isRangeEmpty() ? void 0 : this.getRange(),
                        sort: this.isSortEmpty() ? void 0 : this.getSort(),
                        symbols: this.isSymbolsEmpty() ? void 0 : this.getSymbols(),
                        markets: this.isMarketsEmpty() ? void 0 : this.getMarkets(),
                        index_filters: this.getIndexFilters(),
                        ...r,
                        ...t
                    }
                }
                clone() {
                    const e = new d,
                        t = this.getParams();
                    return e.setParams(t), e
                }
                getFiltersCollectionClone() {
                    return this._filterCollection.clone()
                }
                setParams(e) {
                    const t = {
                        columns: () => this.setColumns(e.columns),
                        filter2: () => this.setFilter2(e.filter2),
                        filter: () => this.setFilters(e.filter),
                        filterOR: () => this.setFilterOR(e.filterOR),
                        ignore_unknown_fields: () => e.ignore_unknown_fields ? this.ignoreUnknownFields() : this.doNotIgnoreUnknownFields(),
                        markets: () => this.setMarkets(e.markets),
                        options: () => this.setOptions(e.options),
                        price_conversion: () => this.setPriceConversion(e.price_conversion),
                        range: () => this.setRange(e.range),
                        sort: () => this.setSort(e.sort),
                        symbols: () => this.setSymbols(e.symbols),
                        preset: () => this.setPreset(e.preset),
                        index_filters: () => this.setIndexFilters(e.index_filters)
                    };
                    for (const [n, r] of Object.entries(t)) e.hasOwnProperty(n) && void 0 !== e[n] && r();
                    return this
                }
                setFilters(e) {
                    return this._filterCollection.setState(e), this
                }
                addFilter(e) {
                    return this._filterCollection.addCondition(e), this
                }
                getFilters() {
                    return this._filterCollection.getState()
                }
                deleteFilter(e) {
                    return this._filterCollection.deleteCondition(e), this
                }
                resetFilters() {
                    return this._filterCollection.resetState(), this
                }
                isFiltersEmpty() {
                    return this._filterCollection.isEmpty()
                }
                setFilterOR(e) {
                    return this._filterCollectionOR.setState(e), this
                }
                addFilterOR(e) {
                    return this._filterCollectionOR.addCondition(e), this
                }
                getFilterOR() {
                    return this._filterCollectionOR.getState()
                }
                deleteFilterOR(e) {
                    return this._filterCollectionOR.deleteCondition(e), this
                }
                resetFilterOR() {
                    return this._filterCollectionOR.resetState(), this
                }
                isFilterOrEmpty() {
                    return this._filterCollectionOR.isEmpty()
                }
                setFilter2(e) {
                    return this._filter2 || (this._filter2 = new u), this._filter2.setState(e), this
                }
                addFilter2(e) {
                    return this._filter2 || (this._filter2 = new u), this._filter2.addFilter2(e), this
                }
                getFilter2() {
                    if (this._filter2) return this._filter2.getState()
                }
                resetFilter2() {
                    return this._filter2 && this._filter2.resetFilter(), this
                }
                getOptions() {
                    return this._options.getState()
                }
                setOptions(e) {
                    return this._options.setState(e), this
                }
                resetOptions() {
                    return this._options.resetOptions(), this
                }
                restrictEod() {
                    return this._options.restrictEod(), this
                }
                noEodRestriction() {
                    return this._options.noEodRestriction(), this
                }
                setOptionsLang(e) {
                    return this._options.setLang(e), this
                }
                resetOptionsLang() {
                    return this._options.resetLang(), this
                }
                isOptionsEmpty() {
                    return this._options.isEmpty()
                }
                getSymbols() {
                    return this._symbols.getState()
                }
                setSymbols(e) {
                    return this._symbols.setState(e), this
                }
                resetSymbols() {
                    return this._symbols.resetState(), this
                }
                setTickers(e) {
                    return this._symbols.setTickers(e), this
                }
                resetTickers() {
                    return this._symbols.resetTickers(), this
                }
                setSymbolset(e) {
                    return this._symbols.setSymbolset(e), this
                }
                resetSymbolset() {
                    return this._symbols.resetSymbolset(), this
                }
                setTypes(e) {
                    return this._symbols.setTypes(e), this
                }
                resetTypes() {
                    return this._symbols.resetTypes(), this
                }
                setGroups(e) {
                    return this._symbols.setGroups(e), this
                }
                isSymbolsEmpty() {
                    return this._symbols.isEmpty()
                }
                getColumns() {
                    return this._columns.getState()
                }
                addColumns(e) {
                    const t = Array.isArray(e) ? e : [e];
                    for (const e of t) this._columns.addColumn(e);
                    return this
                }
                setColumns(e) {
                    return this._columns.setState(e), this
                }
                resetColumns() {
                    return this._columns.resetState(), this
                }
                deleteColumn(e) {
                    return this._columns.deleteColumn(e), this
                }
                isColumnsEmpty() {
                    return this._columns.isEmpty()
                }
                setRange(e) {
                    return this._range.setState(e), this
                }
                getRange() {
                    return this._range.getState()
                }
                resetRange() {
                    return this._range.resetState(), this
                }
                isRangeEmpty() {
                    return this._range.isEmpty()
                }
                setSort(e) {
                    return this._sort.setState(e), this
                }
                getSort() {
                    return this._sort.getState()
                }
                resetSort() {
                    return this._sort.resetState(), this
                }
                sortAsc() {
                    return this._sort.sortAsc(), this
                }
                sortDesc() {
                    return this._sort.sortDesc(), this
                }
                sortBy(e) {
                    return this._sort.sortBy(e), this
                }
                isSortEmpty() {
                    return this._sort.isEmpty()
                }
                setPriceConversion(e) {
                    return this._priceConversion.setPriceConversion(e), this
                }
                getPriceConversion() {
                    return this._priceConversion.getState()
                }
                resetPriceConversion() {
                    return this._priceConversion.reset(), this
                }
                isPriceConversionsEmpty() {
                    return this._priceConversion.isEmpty()
                }
                setPreset(e) {
                    return this._preset = e, this
                }
                getPreset() {
                    return this._preset
                }
                resetPreset() {
                    return delete this._preset, this
                }
                setIndexFilters(e) {
                    return this._indexFilters = e, this
                }
                getIndexFilters() {
                    return this._indexFilters
                }
                resetIndexFilters() {
                    return delete this._indexFilters, this
                }
                doNotIgnoreUnknownFields() {
                    return this._ignoreUnknownFields = !1, this
                }
                ignoreUnknownFields() {
                    return this._ignoreUnknownFields = !0, this
                }
                getIgnoreUnknownFields() {
                    return this._ignoreUnknownFields
                }
                setMarkets(e) {
                    return this._markets = e, this
                }
                getMarkets() {
                    return this._markets
                }
                isMarketsEmpty() {
                    return 0 === this._markets.length
                }
                getWatchlist() {
                    return this.getSymbols().watchlist
                }
                setWatchlist(e) {
                    return this.setSymbols({ ...this.getSymbols(),
                        watchlist: e
                    }), this
                }
                resetWatchlist() {
                    return this._symbols.resetWatchlist(), this
                }
                resetParams() {
                    return this._filter2 = void 0, this.doNotIgnoreUnknownFields(), this.resetColumns(), this.resetFilters(), this.resetFilterOR(), this.resetOptions(), this.resetPriceConversion(), this.resetRange(), this.resetSymbols(), this.resetIndexFilters(), this.resetWatchlist(), this
                }
            }
        },
        893125: (e, t, n) => {
            "use strict";
            var r, s, o;
            n.d(t, {
                    EU_MARKETS: () => i,
                    GlobalMarket: () => o,
                    NonStockMarket: () => s,
                    StockMarket: () => r,
                    getBondMarket: () => u,
                    getCoinMarket: () => l,
                    getCryptoMarket: () => c,
                    getStockMarkets: () => a
                }),
                function(e) {
                    e.America = "america", e.Argentina = "argentina", e.Australia = "australia", e.Austria = "austria", e.Bahrain = "bahrain", e.Bangladesh = "bangladesh", e.Belgium = "belgium", e.Brazil = "brazil", e.Canada = "canada", e.Chile = "chile", e.China = "china", e.Colombia = "colombia", e.Cyprus = "cyprus", e.Czech = "czech", e.Denmark = "denmark", e.Egypt = "egypt", e.Estonia = "estonia", e.Finland = "finland", e.France = "france", e.Germany = "germany", e.Greece = "greece", e.HongKong = "hongkong", e.Hungary = "hungary", e.Iceland = "iceland", e.India = "india", e.Indonesia = "indonesia", e.Ireland = "ireland", e.Israel = "israel", e.Italy = "italy", e.Japan = "japan", e.Kenya = "kenya", e.Kuwait = "kuwait", e.Latvia = "latvia", e.Lithuania = "lithuania", e.Luxembourg = "luxembourg", e.Malaysia = "malaysia", e.Mexico = "mexico", e.Morocco = "morocco", e.Netherlands = "netherlands", e.NewZealand = "newzealand", e.Nigeria = "nigeria", e.Norway = "norway", e.Pakistan = "pakistan", e.Peru = "peru", e.Philippines = "philippines", e.Poland = "poland", e.Portugal = "portugal", e.Qatar = "qatar", e.Romania = "romania", e.Russia = "russia", e.SaudiArabia = "ksa", e.Serbia = "serbia",
                        e.Singapore = "singapore", e.Slovakia = "slovakia", e.SouthAfrica = "rsa", e.SouthKorea = "korea", e.Spain = "spain", e.SriLanka = "srilanka", e.Sweden = "sweden", e.Switzerland = "switzerland", e.Taiwan = "taiwan", e.Thailand = "thailand", e.Tunisia = "tunisia", e.Turkey = "turkey", e.UAE = "uae", e.UK = "uk", e.Venezuela = "venezuela", e.Vietnam = "vietnam"
                }(r || (r = {})),
                function(e) {
                    e.Forex = "forex", e.Crypto = "crypto", e.Coin = "coin", e.CFD = "cfd", e.Bonds = "bonds", e.Bond = "bond", e.Futures = "futures", e.Options = "options"
                }(s || (s = {})),
                function(e) {
                    e.Global = "global"
                }(o || (o = {}));
            r.Belgium, r.Cyprus, r.Denmark, r.Estonia, r.Finland, r.France, r.Germany, r.Greece, r.Hungary, r.Iceland, r.Italy, r.Latvia, r.Lithuania, r.Luxembourg, r.Netherlands, r.Norway, r.Poland, r.Portugal, r.Romania, r.Russia, r.Serbia, r.Slovakia, r.Spain, r.Sweden, r.Switzerland, r.Turkey, r.UK;
            const i = [r.Belgium, r.Cyprus, r.Denmark, r.Estonia, r.Finland, r.France, r.Germany, r.Greece, r.Hungary, r.Italy, r.Latvia, r.Lithuania, r.Luxembourg, r.Netherlands, r.Poland, r.Portugal, r.Romania, r.Slovakia, r.Spain, r.Sweden];

            function a() {
                return Object.values(r)
            }

            function l() {
                return [s.Coin]
            }

            function c() {
                return [s.Crypto]
            }

            function u() {
                return [s.Bond]
            }
        },
        729312: (e, t, n) => {
            "use strict";
            n.d(t, {
                createScanParamManager: () => i,
                isTotalCountMoreThanRange: () => o,
                mapScanSymbolDataToTableData: () => s
            });
            var r = n(138433);

            function s(e, t) {
                return e.reduce(((e, n) => (e[n.s] = n.d.reduce(((e, n, r) => (e[t[r]] = n, e)), {}), e)), {})
            }

            function o(e, t) {
                return void 0 !== e[1] && e[1] < t
            }

            function i(e) {
                const t = new r.ScanParamsManager;
                return t.setParams(e), t
            }
        },
        532442: (e, t, n) => {
            "use strict";

            function r(e) {
                const [t, n, r] = function(e) {
                    const t = e.toString();
                    return [Number(t.slice(0, 4)), Number(t.slice(4, 6)), Number(t.slice(6))]
                }(e);
                return new Date(t, n - 1, r)
            }
            n.d(t, {
                getDateFromYYYYMMDD: () => r
            })
        },
        921946: (e, t, n) => {
            "use strict";

            function r(e) {
                let t, n, r = null;
                return [function(...s) {
                    t = s, n = this, null === r && (r = requestAnimationFrame((() => {
                        r = null, e.apply(n, t)
                    })))
                }, () => {
                    null !== r && (cancelAnimationFrame(r), r = null)
                }]
            }
            n.d(t, {
                rafThrottle: () => r
            })
        },
        24154: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                HintReferenceable: () => c
            });
            var r = n(50959),
                s = n(497754),
                o = n(551080),
                i = n(399749),
                a = n(889110),
                l = n(705164);
            const c = r.forwardRef(((e, t) => {
                const {
                    theme: i,
                    placeHolderClassName: c,
                    smallPlaceHolderClassName: d,
                    settingsHintKey: h,
                    placement: m,
                    onClick: p,
                    reference: g,
                    buttonText: f,
                    closeButton: y,
                    hideButton: b,
                    onClose: C,
                    text: v,
                    title: _,
                    onAdditionalClick: S,
                    additionalButtonText: w,
                    escapeWithReference: k,
                    overflowPadding: E,
                    boundariesElement: R,
                    hintStateHandler: I = a.defaultHintStateHandler,
                    containerClassName: N,
                    hideWithReference: O = !1,
                    enableFlip: x = !0,
                    forceShowOnInit: F,
                    onOpenedStateChanged: M,
                    forceHide: T,
                    placeHolderStyle: P,
                    buttonSize: B,
                    saveHintStateByClick: D = !0,
                    saveHintStateByAdditionalClick: L = !0,
                    onButtonFocus: H,
                    buttonDataName: A,
                    isArrowHidden: U = !1
                } = e, j = (0, r.useRef)(null), [q, G] = (0, r.useState)(null), [W, K] = (0, r.useState)((() => I.getHintState(h, F))), [z, Z] = (0, r.useState)(!1), [V, Y] = (0, r.useState)(Boolean(T)), Q = (0, r.useRef)(null), $ = (0, r.useRef)(null), J = (0, r.useRef)(null), X = (0, r.useRef)(null), ee = (0, r.useMemo)((() => ({
                    close(e = !1) {
                        K(!1), e && I.setHintState(h)
                    },
                    getPopperRef: () => Q,
                    getPlaceholderRef: () => J,
                    getButtonRef: () => X,
                    update: () => $.current ? .update()
                })), [I]);
                if ((0, r.useImperativeHandle)(t, (() => ee), [ee]), (0, r.useEffect)((() => (W && (j.current = n.e(87553).then(n.bind(n, 946503)), j.current.then((e => {
                        j.current && G(e)
                    }))), () => {
                        j.current = null
                    })), []), (0, r.useEffect)((() => {
                        null !== Q.current && (Q.current.style.pointerEvents = V ? "none" : "")
                    }), [V]), (0, r.useEffect)((() => Y(Boolean(T))), [T]), (0, r.useEffect)((() => M ? .(Boolean(W))), [W]), W && q) {
                    const {
                        Manager: e,
                        Reference: t,
                        Popper: n
                    } = q;
                    return r.createElement(e, null, r.createElement(t, null, (e => r.createElement("div", {
                        style: P,
                        ref: (0, o.mergeRefs)([e.ref, J]),
                        className: s(l.placeHolder, c, z && d)
                    }))), r.createElement(n, {
                        innerRef: Q,
                        placement: m,
                        strategy: "fixed",
                        modifiers: [{
                            name: "offset",
                            options: {
                                offset: [0, 5]
                            }
                        }, {
                            name: "preventOverflow",
                            options: {
                                rootBoundary: R || "viewport",
                                altBoundary: k || !1,
                                padding: E
                            }
                        }, {
                            name: "flip",
                            enabled: x,
                            options: {
                                fallbackPlacements: ["left", "bottom"]
                            }
                        }, {
                            name: "hideWithReference",
                            enabled: O,
                            phase: "main",
                            fn: e => {
                                const {
                                    state: t
                                } = e, n = Boolean(t.modifiersData.hide ? .isReferenceHidden);
                                V !== n && Y(n)
                            }
                        }]
                    }, (e => ($.current = e, r.createElement(u, {
                        setSmallSize: Z,
                        text: v,
                        buttonText: f,
                        reference: g,
                        popperChildrenProps: e,
                        title: _,
                        theme: i,
                        arrowClassName: s((U || V) && l.hidden),
                        containerClassName: s(N, V && l.hidden),
                        onClick: b ? void 0 : te,
                        buttonSize: B,
                        onAdditionalClick: ne,
                        additionalButtonText: w,
                        buttonReference: X,
                        onButtonFocus: H,
                        buttonDataName: A,
                        onClose: b ? te : y ? re : void 0
                    })))))
                }
                return null;

                function te() {
                    ee.close(D), p && p()
                }

                function ne() {
                    ee.close(L), S && S()
                }

                function re() {
                    const {
                        saveHintStateByOnClose: t = !1
                    } = e;
                    ee.close(t), C && C()
                }
            }));

            function u(e) {
                const {
                    setSmallSize: t,
                    popperChildrenProps: n,
                    ...s
                } = e;
                return (0, r.useLayoutEffect)((() => {
                    t(n.placement && n.placement.startsWith("bottom"))
                }), [t, n]), r.createElement(i.HintWizard, { ...s,
                    popperChildrenProps: n
                })
            }
        },
        889110: (e, t, n) => {
            "use strict";
            n.d(t, {
                defaultHintStateHandler: () => s
            });
            var r = n(62802);
            const s = {
                getHintState: (e, t) => {
                    if (!e || t) return !0;
                    const n = r.getBool(e);
                    return window.is_authenticated && (n || void 0 === n)
                },
                setHintState: e => {
                    e && r.setValue(e, !1, {
                        forceFlush: !0
                    })
                }
            }
        },
        399749: (e, t, n) => {
            "use strict";
            n.d(t, {
                DEFAULT_HINT_THEME: () => l,
                HintWizard: () => c
            });
            var r = n(50959),
                s = n(444372),
                o = n(12173),
                i = n(634139),
                a = n(322536);
            const l = 25242 == n.j ? a : null;

            function c(e) {
                const {
                    popperChildrenProps: t,
                    onClick: l,
                    reference: c,
                    text: u,
                    buttonText: d,
                    additionalButtonText: h,
                    onAdditionalClick: m,
                    title: p,
                    theme: g = a,
                    containerClassName: f,
                    arrowClassName: y,
                    onClose: b,
                    buttonSize: C = "xsmall",
                    buttonReference: v,
                    onButtonFocus: _,
                    buttonDataName: S
                } = e;
                return r.createElement(o.TooltipWizard, {
                    reference: c,
                    popperChildrenProps: t,
                    containerClassName: f,
                    arrowClassName: y,
                    onClose: b,
                    role: "hint"
                }, r.createElement("div", {
                    className: g.wrapper
                }, p && r.createElement("div", {
                    className: g.title
                }, p), r.createElement("div", {
                    className: g.text
                }, u), r.createElement("div", {
                    className: g.buttons
                }, m && h && r.createElement(i.LightButton, {
                    variant: "ghost",
                    color: "gray",
                    className: g.additionalButton,
                    size: C,
                    onClick: m
                }, h), l && r.createElement(i.LightButton, {
                    "data-name": S,
                    onFocus: _,
                    reference: v,
                    variant: "primary",
                    color: "gray",
                    className: g.button,
                    size: C,
                    onClick: l
                }, d || s.t(null, void 0, n(899511))))))
            }
        },
        540604: (e, t, n) => {
            "use strict";

            function r(e, t) {
                const n = new Date(e);
                return n.setMonth(n.getMonth() + t), n
            }

            function s(e, t) {
                const n = new Date(e);
                return n.setDate(n.getDate() + t), n
            }
            n.d(t, {
                addDays: () => s,
                addMonths: () => r
            })
        },
        720237: (e, t, n) => {
            "use strict";
            n.d(t, {
                formatCalendarDaysDiff: () => i,
                getCalendarDaysDiff: () => s
            });
            var r = n(444372);

            function s(e, t, n) {
                const r = new Date(t),
                    s = new Date(e),
                    i = n ? 0 : 60 * (o(r) - o(s)) * 1e3;
                return n ? (r.setUTCHours(12, 0, 0, 0), s.setUTCHours(12, 0, 0, 0)) : (r.setHours(12, 0, 0, 0), s.setHours(12, 0, 0, 0)), (a = (s.getTime() - r.getTime() - i) / 864e5) < 0 ? Math.ceil(a) : Math.floor(a);
                var a
            }

            function o(e) {
                return 15 * -Math.round(e.getTimezoneOffset() / 15)
            }

            function i(e) {
                if (0 === e) return r.t(null, void 0, n(205935));
                if (1 === e) return r.t(null, void 0, n(315404));
                if (-1 === e) return r.t(null, void 0, n(943320));
                const t = Math.abs(e),
                    s = r.t(null, {
                        plural: "%d days",
                        count: t
                    }, n(851068)).replace("%d", String(t));
                return e > 1 ? r.t(null, {
                    context: "time_range"
                }, n(282778)).replace("%s", s) : r.t(null, {
                    context: "time_range"
                }, n(820864)).replace("%s", s)
            }
        },
        304606: (e, t, n) => {
            "use strict";
            n.d(t, {
                UserFriendlyError: () => o,
                getErrorMessage: () => a,
                getLoggerMessage: () => i
            });
            var r = n(444372),
                s = n(927301);
            class o extends Error {
                constructor({
                    detailedErrorMessage: e,
                    userFriendlyMessage: t,
                    cause: n
                }) {
                    super(t), this.name = "UserFriendlyError", this.detailedErrorMessage = e, this.cause = n
                }
            }

            function i(e) {
                return e instanceof o ? (0, s.removeTags)(e.detailedErrorMessage) : a(e)
            }

            function a(e) {
                if (void 0 === e) return r.t(null, void 0, n(411768));
                let t;
                return t = e instanceof Error ? e.message : "object" == typeof e ? JSON.stringify(e) : e.toString(), (0, s.removeTags)(t)
            }
        },
        758478: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-width="1.2" d="M7 8.5 3.85 5.35a.5.5 0 0 1 0-.7L7 1.5"/></svg>'
        }
    }
]);