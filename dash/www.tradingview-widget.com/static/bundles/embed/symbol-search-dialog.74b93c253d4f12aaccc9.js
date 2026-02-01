(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [21754, 75514, 51030, 15483, 88587, 53093], {
        617443: (e, t, n) => {
            "use strict";
            n.d(t, {
                array: () => i,
                channel: () => f,
                func: () => s,
                iterator: () => d,
                multicast: () => h,
                notUndef: () => u,
                pattern: () => l,
                promise: () => c,
                string: () => a,
                stringableFunc: () => m,
                symbol: () => p,
                undef: () => o
            });
            var r = n(45807),
                o = function(e) {
                    return null == e
                },
                u = function(e) {
                    return null != e
                },
                s = function(e) {
                    return "function" == typeof e
                },
                a = function(e) {
                    return "string" == typeof e
                },
                i = Array.isArray,
                c = function(e) {
                    return e && s(e.then)
                },
                d = function(e) {
                    return e && s(e.next) && s(e.throw)
                },
                l = function e(t) {
                    return t && (a(t) || p(t) || s(t) || i(t) && t.every(e))
                },
                f = function(e) {
                    return e && s(e.take) && s(e.close)
                },
                m = function(e) {
                    return s(e) && e.hasOwnProperty("toString")
                },
                p = function(e) {
                    return Boolean(e) && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
                },
                h = function(e) {
                    return f(e) && e[r.MULTICAST]
                }
        },
        259142: function(e, t) {
            var n, r, o;
            r = [t], n = function(e) {
                "use strict";

                function t(e) {
                    if (Array.isArray(e)) {
                        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
                        return n
                    }
                    return Array.from(e)
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                });
                var n = !1;
                if ("undefined" != typeof window) {
                    var r = {
                        get passive() {
                            n = !0
                        }
                    };
                    window.addEventListener("testPassive", null, r), window.removeEventListener("testPassive", null, r)
                }
                var o = "undefined" != typeof window && window.navigator && window.navigator.platform && /iP(ad|hone|od)/.test(window.navigator.platform),
                    u = [],
                    s = !1,
                    a = -1,
                    i = void 0,
                    c = void 0,
                    d = function(e) {
                        return u.some((function(t) {
                            return !(!t.options.allowTouchMove || !t.options.allowTouchMove(e))
                        }))
                    },
                    l = function(e) {
                        var t = e || window.event;
                        return !!d(t.target) || 1 < t.touches.length || (t.preventDefault && t.preventDefault(), !1)
                    },
                    f = function() {
                        setTimeout((function() {
                            void 0 !== c && (document.body.style.paddingRight = c, c = void 0), void 0 !== i && (document.body.style.overflow = i, i = void 0)
                        }))
                    };
                e.disableBodyScroll = function(e, r) {
                    if (o) {
                        if (!e) return void console.error("disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices.");
                        if (e && !u.some((function(t) {
                                return t.targetElement === e
                            }))) {
                            var f = {
                                targetElement: e,
                                options: r || {}
                            };
                            u = [].concat(t(u), [f]), e.ontouchstart = function(e) {
                                1 === e.targetTouches.length && (a = e.targetTouches[0].clientY)
                            }, e.ontouchmove = function(t) {
                                var n, r, o, u;
                                1 === t.targetTouches.length && (r = e, u = (n = t).targetTouches[0].clientY - a, !d(n.target) && (r && 0 === r.scrollTop && 0 < u || (o = r) && o.scrollHeight - o.scrollTop <= o.clientHeight && u < 0 ? l(n) : n.stopPropagation()))
                            }, s || (document.addEventListener("touchmove", l, n ? {
                                passive: !1
                            } : void 0), s = !0)
                        }
                    } else {
                        p = r, setTimeout((function() {
                            if (void 0 === c) {
                                var e = !!p && !0 === p.reserveScrollBarGap,
                                    t = window.innerWidth - document.documentElement.clientWidth;
                                e && 0 < t && (c = document.body.style.paddingRight, document.body.style.paddingRight = t + "px")
                            }
                            void 0 === i && (i = document.body.style.overflow, document.body.style.overflow = "hidden")
                        }));
                        var m = {
                            targetElement: e,
                            options: r || {}
                        };
                        u = [].concat(t(u), [m])
                    }
                    var p
                }, e.clearAllBodyScrollLocks = function() {
                    o ? (u.forEach((function(e) {
                            e.targetElement.ontouchstart = null, e.targetElement.ontouchmove = null
                        })),
                        s && (document.removeEventListener("touchmove", l, n ? {
                            passive: !1
                        } : void 0), s = !1), u = [], a = -1) : (f(), u = [])
                }, e.enableBodyScroll = function(e) {
                    if (o) {
                        if (!e) return void console.error("enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices.");
                        e.ontouchstart = null, e.ontouchmove = null, u = u.filter((function(t) {
                            return t.targetElement !== e
                        })), s && 0 === u.length && (document.removeEventListener("touchmove", l, n ? {
                            passive: !1
                        } : void 0), s = !1)
                    } else 1 === u.length && u[0].targetElement === e ? (f(), u = []) : u = u.filter((function(t) {
                        return t.targetElement !== e
                    }))
                }
            }, void 0 === (o = "function" == typeof n ? n.apply(t, r) : n) || (e.exports = o)
        },
        497754: (e, t) => {
            var n;
            ! function() {
                "use strict";
                var r = {}.hasOwnProperty;

                function o() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var u = typeof n;
                            if ("string" === u || "number" === u) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var s = o.apply(null, n);
                                s && e.push(s)
                            } else if ("object" === u)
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
        266783: e => {
            "use strict";
            var t = Object.prototype.hasOwnProperty;

            function n(e, t) {
                return e === t ? 0 !== e || 0 !== t || 1 / e == 1 / t : e != e && t != t
            }
            e.exports = function(e, r) {
                if (n(e, r)) return !0;
                if ("object" != typeof e || null === e || "object" != typeof r || null === r) return !1;
                var o = Object.keys(e),
                    u = Object.keys(r);
                if (o.length !== u.length) return !1;
                for (var s = 0; s < o.length; s++)
                    if (!t.call(r, o[s]) || !n(e[o[s]], r[o[s]])) return !1;
                return !0
            }
        },
        210162: e => {
            e.exports = {
                badge: "badge-PlSmolIm",
                hasChildren: "hasChildren-PlSmolIm",
                content: "content-PlSmolIm",
                leftSlot: "leftSlot-PlSmolIm",
                xsmall: "xsmall-PlSmolIm",
                small: "small-PlSmolIm",
                medium: "medium-PlSmolIm",
                large: "large-PlSmolIm",
                xlarge: "xlarge-PlSmolIm",
                xxlarge: "xxlarge-PlSmolIm"
            }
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
        370168: e => {
            e.exports = {
                button: "button-D4RPB3ZC",
                content: "content-D4RPB3ZC",
                iconOnly: "iconOnly-D4RPB3ZC",
                link: "link-D4RPB3ZC",
                brand: "brand-D4RPB3ZC",
                primary: "primary-D4RPB3ZC",
                secondary: "secondary-D4RPB3ZC",
                gray: "gray-D4RPB3ZC",
                green: "green-D4RPB3ZC",
                red: "red-D4RPB3ZC",
                black: "black-D4RPB3ZC",
                "black-friday": "black-friday-D4RPB3ZC",
                "cyber-monday": "cyber-monday-D4RPB3ZC",
                slot: "slot-D4RPB3ZC",
                xsmall: "xsmall-D4RPB3ZC",
                withStartSlot: "withStartSlot-D4RPB3ZC",
                withEndSlot: "withEndSlot-D4RPB3ZC",
                startSlotWrap: "startSlotWrap-D4RPB3ZC",
                endSlotWrap: "endSlotWrap-D4RPB3ZC",
                small: "small-D4RPB3ZC",
                medium: "medium-D4RPB3ZC",
                large: "large-D4RPB3ZC",
                xlarge: "xlarge-D4RPB3ZC",
                animated: "animated-D4RPB3ZC",
                stretch: "stretch-D4RPB3ZC",
                grouped: "grouped-D4RPB3ZC",
                adjustPosition: "adjustPosition-D4RPB3ZC",
                firstRow: "firstRow-D4RPB3ZC",
                firstCol: "firstCol-D4RPB3ZC",
                "no-corner-top-left": "no-corner-top-left-D4RPB3ZC",
                "no-corner-top-right": "no-corner-top-right-D4RPB3ZC",
                "no-corner-bottom-right": "no-corner-bottom-right-D4RPB3ZC",
                "no-corner-bottom-left": "no-corner-bottom-left-D4RPB3ZC",
                textWrap: "textWrap-D4RPB3ZC",
                multilineContent: "multilineContent-D4RPB3ZC",
                secondaryText: "secondaryText-D4RPB3ZC",
                primaryText: "primaryText-D4RPB3ZC"
            }
        },
        737643: e => {
            e.exports = {
                pair: "pair-ocURKVwI",
                xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-ocURKVwI",
                xxxxsmall: "xxxxsmall-ocURKVwI",
                xxxsmall: "xxxsmall-ocURKVwI",
                xxsmall: "xxsmall-ocURKVwI",
                xsmall: "xsmall-ocURKVwI",
                small: "small-ocURKVwI",
                medium: "medium-ocURKVwI",
                large: "large-ocURKVwI",
                xlarge: "xlarge-ocURKVwI",
                xxlarge: "xxlarge-ocURKVwI",
                xxxlarge: "xxxlarge-ocURKVwI",
                logo: "logo-ocURKVwI",
                skeleton: "skeleton-ocURKVwI",
                empty: "empty-ocURKVwI"
            }
        },
        757554: e => {
            e.exports = {
                logo: "logo-PsAlMQQF",
                hidden: "hidden-PsAlMQQF",
                xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-PsAlMQQF",
                xxxsmall: "xxxsmall-PsAlMQQF",
                xxsmall: "xxsmall-PsAlMQQF",
                xsmall: "xsmall-PsAlMQQF",
                small: "small-PsAlMQQF",
                medium: "medium-PsAlMQQF",
                large: "large-PsAlMQQF",
                xlarge: "xlarge-PsAlMQQF",
                xxlarge: "xxlarge-PsAlMQQF",
                xxxlarge: "xxxlarge-PsAlMQQF",
                skeleton: "skeleton-PsAlMQQF",
                letter: "letter-PsAlMQQF"
            }
        },
        524713: e => {
            e.exports = {
                default: "default-EZuD3gZZ",
                danger: "danger-EZuD3gZZ",
                warning: "warning-EZuD3gZZ",
                success: "success-EZuD3gZZ",
                neutral: "neutral-EZuD3gZZ",
                "neutral-light": "neutral-light-EZuD3gZZ",
                small: "small-EZuD3gZZ",
                medium: "medium-EZuD3gZZ",
                large: "large-EZuD3gZZ",
                iconWrapper: "iconWrapper-EZuD3gZZ",
                icon: "icon-EZuD3gZZ"
            }
        },
        306231: e => {
            e.exports = {
                scalableIcon: "scalableIcon-bRryNLVu"
            }
        },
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
        718545: e => {
            e.exports = {
                wrapper: "wrapper-IxbWWcJ6"
            }
        },
        488672: e => {
            e.exports = {
                wrapper: "wrapper-s8CtYxJY"
            }
        },
        653351: e => {
            e.exports = {
                wrapper: "wrapper-f5AG7ek_"
            }
        },
        118344: e => {
            e.exports = {
                wrapper: "wrapper-zdLHyPLq"
            }
        },
        116313: e => {
            e.exports = {
                wrapper: "wrapper-TJ9ObuLF",
                animated: "animated-TJ9ObuLF",
                pulsation: "pulsation-TJ9ObuLF"
            }
        },
        153895: e => {
            e.exports = {
                disableSelfPositioning: "disableSelfPositioning-dYiqkKAE"
            }
        },
        337370: e => {
            e.exports = {
                container: "container-M1mz4quA",
                pairContainer: "pairContainer-M1mz4quA",
                logo: "logo-M1mz4quA",
                hidden: "hidden-M1mz4quA"
            }
        },
        488183: e => {
            e.exports = {
                logo: "logo-d0vVmGvT"
            }
        },
        800416: e => {
            e.exports = {
                iconWrap: "iconWrap-K40dId81",
                sfWarningIcon: "sfWarningIcon-K40dId81"
            }
        },
        756611: e => {
            e.exports = {
                container: "container-d7lzfKQg"
            }
        },
        914175: e => {
            e.exports = {
                symbolList: "symbolList-zz6_SUfQ"
            }
        },
        870294: e => {
            e.exports = {
                dialog: "dialog-LfNchNNG",
                tabletDialog: "tabletDialog-LfNchNNG",
                desktopDialog: "desktopDialog-LfNchNNG"
            }
        },
        931048: e => {
            e.exports = {
                bubbles: "bubbles-Ie7o2cas",
                multiLine: "multiLine-Ie7o2cas",
                bubble: "bubble-Ie7o2cas"
            }
        },
        720174: e => {
            e.exports = {
                bubble: "bubble-zcjhaZ_y",
                animated: "animated-zcjhaZ_y",
                content: "content-zcjhaZ_y",
                "appearance-default": "appearance-default-zcjhaZ_y",
                active: "active-zcjhaZ_y",
                gray: "gray-zcjhaZ_y",
                red: "red-zcjhaZ_y",
                blue: "blue-zcjhaZ_y",
                green: "green-zcjhaZ_y",
                orange: "orange-zcjhaZ_y",
                purple: "purple-zcjhaZ_y",
                cyan: "cyan-zcjhaZ_y",
                pink: "pink-zcjhaZ_y",
                "appearance-text": "appearance-text-zcjhaZ_y",
                "fontSize-s": "fontSize-s-zcjhaZ_y",
                "fontSize-m": "fontSize-m-zcjhaZ_y",
                "size-m": "size-m-zcjhaZ_y",
                "size-l": "size-l-zcjhaZ_y"
            }
        },
        481212: e => {
            e.exports = {
                emoji: "emoji-BsERGcZ1",
                clearButton: "clearButton-BsERGcZ1"
            }
        },
        496780: e => {
            e.exports = {
                wrapper: "wrapper-mz0866M2",
                hovered: "hovered-mz0866M2"
            }
        },
        59181: e => {
            e.exports = {
                emojiWrap: "emojiWrap-R2CTpmHr",
                emoji: "emoji-R2CTpmHr",
                tooltipEmoji: "tooltipEmoji-R2CTpmHr",
                tooltipEmojiWrap: "tooltipEmojiWrap-R2CTpmHr"
            }
        },
        695864: e => {
            e.exports = {
                container: "container-yrIMi47q",
                title: "title-yrIMi47q",
                title_normal: "title_normal-yrIMi47q",
                icon: "icon-yrIMi47q",
                text: "text-yrIMi47q",
                text_large: "text_large-yrIMi47q",
                action: "action-yrIMi47q"
            }
        },
        589390: e => {
            e.exports = {
                "icon-wrapper": "icon-wrapper-dikdewwx",
                "with-link": "with-link-dikdewwx",
                "with-tooltip": "with-tooltip-dikdewwx",
                "no-active-state": "no-active-state-dikdewwx"
            }
        },
        926591: e => {
            e.exports = {
                button: "button-w6lVe_oI",
                hovered: "hovered-w6lVe_oI",
                disabled: "disabled-w6lVe_oI"
            }
        },
        690153: (e, t, n) => {
            "use strict";
            n.d(t, {
                getColoredListTitle: () => u,
                getSortByColorComparator: () => a,
                makeMarkedListFromRecord: () => s
            });
            var r = n(604e3),
                o = n(444372);

            function u(e) {
                return {
                    [r.ListColor.Red]: o.t(null, void 0, n(183338)),
                    [r.ListColor.Green]: o.t(null, void 0, n(315600)),
                    [r.ListColor.Orange]: o.t(null, void 0, n(943228)),
                    [r.ListColor.Purple]: o.t(null, void 0, n(418679)),
                    [r.ListColor.Blue]: o.t(null, void 0, n(645480)),
                    [r.ListColor.Cyan]: o.t(null, void 0, n(316867)),
                    [r.ListColor.Pink]: o.t(null, void 0, n(375743))
                }[e]
            }

            function s(e) {
                return {
                    type: "colored",
                    id: e.color,
                    color: e.color,
                    symbols: e.symbols,
                    name: e.name || u(e.color),
                    description: e.description,
                    shared: e.shared,
                    persistedState: e.persistedState
                }
            }

            function a(e) {
                const t = -1 === e ? -1 / 0 : 1 / 0;
                return (n, r) => {
                    const o = i(n, t),
                        u = i(r, t);
                    return o === u ? 0 : e * (o - u)
                }
            }

            function i(e, t) {
                return null === e ? t : r.LIST_COLORS.indexOf(e)
            }
        },
        173777: (e, t, n) => {
            "use strict";
            n.d(t, {
                SEPARATOR_PREFIX: () => r,
                isSeparatorItem: () => o
            });
            const r = "###";

            function o(e) {
                return e.startsWith(r)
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
        821534: (e, t, n) => {
            "use strict";
            n.d(t, {
                Badge: () => c
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(210162),
                a = n.n(s);

            function i({
                href: e,
                onClick: t,
                reference: n,
                ...o
            }) {
                return e ? r.createElement("a", {
                    href: e,
                    onClick: t,
                    target: "_blank",
                    ref: n,
                    ...o
                }) : t ? r.createElement("button", {
                    onClick: t,
                    ref: n,
                    ...o
                }) : r.createElement("span", {
                    ref: n,
                    ...o
                })
            }

            function c({
                className: e,
                size: t,
                leftSlot: n,
                children: o,
                ...s
            }) {
                const c = u()(e, a().badge, t && a()[t], n && a().hasLeftSlot, o && a().hasChildren);
                return r.createElement(i, {
                    className: c,
                    ...s
                }, n && r.createElement("div", {
                    className: a().leftSlot
                }, n), o && r.createElement("span", {
                    className: a().content
                }, o))
            }
        },
        377454: (e, t, n) => {
            "use strict";
            n.d(t, {
                Badge: () => r.Badge,
                BadgeSize: () => o.BadgeSize
            });
            var r = n(821534),
                o = n(105573)
        },
        105573: (e, t, n) => {
            "use strict";
            var r;
            n.d(t, {
                    BadgeSize: () => r
                }),
                function(e) {
                    e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge"
                }(r || (r = {}))
        },
        87745: (e, t, n) => {
            "use strict";

            function r(e, t) {
                return t || null == e || ("string" == typeof e || Array.isArray(e)) && 0 === e.length
            }
            n.d(t, {
                isIconOnly: () => r
            })
        },
        729926: (e, t, n) => {
            "use strict";
            n.d(t, {
                ButtonGroupContext: () => r
            });
            const r = n(50959).createContext({
                isInButtonGroup: !1,
                isGroupPrimary: !1
            })
        },
        235432: (e, t, n) => {
            "use strict";
            n.d(t, {
                ButtonGroupContext: () => r.ButtonGroupContext
            });
            var r = n(729926)
        },
        634139: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightAnchorButton: () => o.LightAnchorButton,
                LightButton: () => r.LightButton
            });
            n(275148);
            var r = n(25e3),
                o = n(417504)
        },
        417504: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightAnchorButton: () => f
            });
            var r = n(50959),
                o = n(14388),
                u = n(551080),
                s = n(275148),
                a = n(203323),
                i = n(778457),
                c = n.n(i),
                d = n(411985),
                l = n.n(d);

            function f(e) {
                const {
                    className: t,
                    isSelected: n,
                    children: i,
                    iconOnly: d,
                    ellipsis: f,
                    showCaret: m,
                    forceDirection: p,
                    endSlot: h,
                    startSlot: g,
                    color: _,
                    variant: v,
                    reference: y,
                    size: S,
                    enableActiveStateStyles: b,
                    renderComponent: E = o.CustomComponentDefaultLink,
                    typography: C,
                    textWrap: T = !1,
                    maxLines: I,
                    style: w = {},
                    isActive: A,
                    isPills: x,
                    ...N
                } = e, L = T ? I ? ? 2 : 1, O = L > 0 ? { ...w,
                    "--ui-lib-light-button-content-max-lines": L
                } : w;
                return r.createElement(E, { ...N,
                    className: (0, s.useLightButtonClasses)({ ...l(),
                        ...c()
                    }, {
                        className: t,
                        isSelected: n,
                        isActive: A,
                        isPills: x,
                        children: i,
                        iconOnly: d,
                        showCaret: m,
                        forceDirection: p,
                        color: _,
                        variant: v,
                        size: S,
                        enableActiveStateStyles: b,
                        typography: C,
                        textWrap: T,
                        isLink: !0,
                        endSlot: h,
                        startSlot: g
                    }),
                    reference: (0, u.isomorphicRef)(y),
                    style: O
                }, r.createElement(a.LightButtonContent, {
                    showCaret: m,
                    isActiveCaret: m && (x || A || n),
                    iconOnly: d,
                    ellipsis: f,
                    textWrap: T,
                    endSlot: h,
                    startSlot: g
                }, i))
            }
        },
        275148: (e, t, n) => {
            "use strict";
            n.d(t, {
                useLightButtonClasses: () => d
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(169986),
                a = n(87745),
                i = n(301792),
                c = n(235432);
            const d = (e, t, n) => {
                const o = (0,
                        r.useContext)(s.CustomBehaviourContext),
                    {
                        className: d,
                        isSelected: l,
                        children: f,
                        showCaret: m,
                        forceDirection: p,
                        iconOnly: h,
                        color: g = "gray",
                        variant: _ = "primary",
                        size: v = "medium",
                        enableActiveStateStyles: y = o.enableActiveStateStyles,
                        typography: S,
                        isLink: b = !1,
                        textWrap: E,
                        isPills: C,
                        isActive: T,
                        startSlot: I,
                        endSlot: w
                    } = t,
                    A = e[`typography-${((e,t,n)=>{if(n){const e=n.replace(/^\D+/g,"");return t?`semibold${e}`:n}switch(e){case"xsmall":return t?"semibold14px":"regular14px";case"small":case"medium":return t?"semibold16px":"regular16px";default:return""}})(v,l||C,S||void 0)}`],
                    x = (0, r.useContext)(i.ControlGroupContext),
                    {
                        isInButtonGroup: N,
                        isGroupPrimary: L
                    } = (0, r.useContext)(c.ButtonGroupContext);
                return u()(d, e.lightButton, b && e.link, T && e.active, l && e.selected, (0, a.isIconOnly)(f, h) && e.noContent, !!I && e.withStartSlot, (m || !!w) && e.withEndSlot, n && e.withGrouped, p && e[p], e[L ? "primary" : _], e[L ? "gray" : g], e[v], A, !y && e.disableActiveStateStyles, x.isGrouped && e.grouped, E && e.wrap, N && e.disableActiveOnTouch, C && e.pills)
            }
        },
        203323: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightButtonContent: () => m
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(843085),
                a = n(87745),
                i = n(79205),
                c = n(602948),
                d = n(778457),
                l = n.n(d);
            const f = e => r.createElement(i.Icon, {
                className: u()(l().caret, e && l().activeCaret),
                icon: c
            });

            function m(e) {
                const {
                    showCaret: t,
                    iconOnly: n,
                    ellipsis: o = !0,
                    textWrap: i,
                    tooltipText: c,
                    children: d,
                    endSlot: m,
                    startSlot: p,
                    isActiveCaret: h
                } = e;
                [m, t].filter((e => !!e));
                return r.createElement(r.Fragment, null, p && r.createElement("span", {
                    className: u()(l().slot, l().startSlot)
                }, p), !(0, a.isIconOnly)(d, n) && r.createElement("span", {
                    className: u()(l().content, !i && l().nowrap, "apply-overflow-tooltip", "apply-overflow-tooltip--check-children-recursively", "apply-overflow-tooltip--allow-text"),
                    "data-overflow-tooltip-text": c ? ? (0, s.getTextForTooltip)(d)
                }, i || o ? r.createElement(r.Fragment, null, r.createElement("span", {
                    className: u()(!i && o && l().ellipsisContainer, i && l().textWrapContainer, i && o && l().textWrapWithEllipsis)
                }, d), r.createElement("span", {
                    className: l().visuallyHidden,
                    "aria-hidden": !0
                }, d)) : r.createElement(r.Fragment, null, d, r.createElement("span", {
                    className: l().visuallyHidden,
                    "aria-hidden": !0
                }, d))), m && r.createElement("span", {
                    className: u()(l().slot, l().endSlot)
                }, m), t && f(h))
            }
        },
        25e3: (e, t, n) => {
            "use strict";
            n.d(t, {
                LightButton: () => l
            });
            var r = n(50959),
                o = n(301792),
                u = n(275148),
                s = n(203323),
                a = n(778457),
                i = n.n(a),
                c = n(411985),
                d = n.n(c);

            function l(e) {
                const {
                    isGrouped: t
                } = r.useContext(o.ControlGroupContext), {
                    reference: n,
                    className: a,
                    isSelected: c,
                    children: l,
                    iconOnly: f,
                    ellipsis: m,
                    showCaret: p,
                    forceDirection: h,
                    endSlot: g,
                    startSlot: _,
                    color: v,
                    variant: y,
                    size: S,
                    enableActiveStateStyles: b,
                    typography: E,
                    textWrap: C = !1,
                    maxLines: T,
                    style: I = {},
                    isPills: w,
                    isActive: A,
                    tooltipText: x,
                    role: N,
                    ...L
                } = e, O = C ? T ? ? 2 : 1, R = O > 0 ? { ...I,
                    "--ui-lib-light-button-content-max-lines": O
                } : I;
                return r.createElement("button", { ...L,
                    className: (0, u.useLightButtonClasses)({ ...d(),
                        ...i()
                    }, {
                        className: a,
                        isSelected: c,
                        children: l,
                        iconOnly: f,
                        showCaret: p,
                        forceDirection: h,
                        endSlot: g,
                        startSlot: _,
                        color: v,
                        variant: y,
                        size: S,
                        enableActiveStateStyles: b,
                        typography: E,
                        textWrap: C,
                        isPills: w,
                        isActive: A
                    }, t),
                    ref: n,
                    style: R,
                    role: N
                }, r.createElement(s.LightButtonContent, {
                    showCaret: p,
                    isActiveCaret: p && (w || A || c),
                    iconOnly: f,
                    ellipsis: m,
                    textWrap: C,
                    tooltipText: x,
                    endSlot: g,
                    startSlot: _
                }, l))
            }
        },
        183178: (e, t, n) => {
            "use strict";

            function r(e) {
                return "brand" === e ? "black" : "blue" === e ? "brand" : e
            }
            n.d(t, {
                renameColors: () => r
            })
        },
        915812: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareAnchorButton: () => o.SquareAnchorButton,
                SquareButton: () => r.SquareButton
            });
            n(221191);
            var r = n(422175),
                o = n(951144)
        },
        951144: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareAnchorButton: () => i
            });
            var r = n(50959),
                o = n(301792),
                u = n(8626),
                s = n(221191);

            function a(e) {
                const {
                    className: t,
                    color: n,
                    variant: r,
                    size: o,
                    stretch: s,
                    animated: a,
                    iconOnly: i,
                    startSlot: c,
                    endSlot: d,
                    ...l
                } = e;
                return { ...l,
                    ...(0, u.filterDataProps)(e),
                    ...(0, u.filterAriaProps)(e)
                }
            }

            function i(e) {
                const {
                    reference: t
                } = e, {
                    isGrouped: n,
                    cellState: u,
                    disablePositionAdjustment: i
                } = (0, r.useContext)(o.ControlGroupContext), c = (0, s.getSquareButtonClasses)({ ...e,
                    isGrouped: n,
                    cellState: u,
                    disablePositionAdjustment: i,
                    isAnchor: !0
                });
                return r.createElement("a", { ...a(e),
                    className: c,
                    ref: t
                }, r.createElement(s.SquareButtonContent, { ...e
                }))
            }
        },
        221191: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareButtonContent: () => f,
                getSquareButtonClasses: () => l
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(307754),
                a = n(183178),
                i = n(370168),
                c = n.n(i);
            const d = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function l(e) {
                const {
                    size: t = "medium",
                    variant: n = "primary",
                    stretch: r = !1,
                    startSlot: o,
                    endSlot: i,
                    iconOnly: l = !1,
                    className: f,
                    isGrouped: m,
                    cellState: p,
                    disablePositionAdjustment: h = !1,
                    primaryText: g,
                    secondaryText: _,
                    isAnchor: v = !1
                } = e, y = (0, a.renameColors)(e.color ? ? "brand"), S = function(e) {
                    let t = "";
                    return 0 !== e && (1 & e && (t = u()(t, c()["no-corner-top-left"])), 2 & e && (t = u()(t, c()["no-corner-top-right"])), 4 & e && (t = u()(t, c()["no-corner-bottom-right"])), 8 & e && (t = u()(t, c()["no-corner-bottom-left"]))), t
                }((0, s.getGroupCellRemoveRoundBorders)(p)), b = l && (o || i);
                return u()(f, c().button, c()[t], c()[y], c()[n], r && c().stretch, o && c().withStartIcon, i && c().withEndIcon, b && c().iconOnly, S, m && c().grouped, m && !h && c().adjustPosition, m && p.isTop && c().firstRow, m && p.isLeft && c().firstCol, g && _ && c().multilineContent, v && c().link, d)
            }

            function f(e) {
                const {
                    startSlot: t,
                    iconOnly: n,
                    children: o,
                    endSlot: s,
                    primaryText: a,
                    secondaryText: i
                } = e;
                if (t && s && n) return r.createElement("span", {
                    className: u()(c().slot, c().startSlotWrap)
                }, t);
                const l = n && (t ? ? s),
                    f = !t && !s && !n && !o && a && i;
                return r.createElement(r.Fragment, null, t && r.createElement("span", {
                    className: u()(c().slot, c().startSlotWrap)
                }, t), o && !l && r.createElement("span", {
                    className: c().content
                }, o), s && r.createElement("span", {
                    className: u()(c().slot, c().endSlotWrap)
                }, s), f && !l && function(e) {
                    return e.primaryText && e.secondaryText && r.createElement("div", {
                        className: u()(c().textWrap, d)
                    }, r.createElement("span", {
                        className: c().primaryText
                    }, " ", e.primaryText, " "), "string" == typeof e.secondaryText ? r.createElement("span", {
                        className: c().secondaryText
                    }, " ", e.secondaryText, " ") : r.createElement("span", {
                        className: c().secondaryText
                    }, r.createElement("span", null, e.secondaryText.firstLine), r.createElement("span", null, e.secondaryText.secondLine)))
                }(e))
            }
        },
        422175: (e, t, n) => {
            "use strict";
            n.d(t, {
                SquareButton: () => d
            });
            var r = n(50959),
                o = n(843085),
                u = n(301792),
                s = n(8626),
                a = n(990260),
                i = n(221191);

            function c(e) {
                const {
                    className: t,
                    color: n,
                    variant: r,
                    size: o,
                    stretch: u,
                    animated: a,
                    iconOnly: i,
                    startSlot: c,
                    endSlot: d,
                    primaryText: l,
                    secondaryText: f,
                    ...m
                } = e;
                return { ...m,
                    ...(0, s.filterDataProps)(e),
                    ...(0, s.filterAriaProps)(e)
                }
            }

            function d(e) {
                const {
                    reference: t,
                    tooltipText: n,
                    disabled: s,
                    onClick: d,
                    onMouseOver: l,
                    onMouseOut: f,
                    onMouseDown: m,
                    onMouseEnter: p,
                    "aria-disabled": h,
                    ...g
                } = e, {
                    isGrouped: _,
                    cellState: v,
                    disablePositionAdjustment: y
                } = (0, r.useContext)(u.ControlGroupContext), S = (0, i.getSquareButtonClasses)({ ...g,
                    isGrouped: _,
                    cellState: v,
                    disablePositionAdjustment: y
                }), b = n ? ? (e.primaryText ? [e.primaryText, e.secondaryText].join(" ") : (0, o.getTextForTooltip)(e.children));
                return r.createElement("button", { ...c(g),
                    "aria-disabled": s || h,
                    tabIndex: e.tabIndex ? ? (s ? -1 : 0),
                    className: S,
                    ref: t,
                    onClick: (0, a.disableEventHandlerConditionally)(d, s),
                    onMouseDown: (0, a.disableEventHandlerConditionally)(m, s),
                    onMouseOver: (0, a.disableEventHandlerConditionally)(l, s),
                    onMouseOut: (0, a.disableEventHandlerConditionally)(f, s),
                    onMouseEnter: (0, a.disableEventHandlerConditionally)(p, s),
                    "data-overflow-tooltip-text": b
                }, r.createElement(i.SquareButtonContent, { ...g
                }))
            }
        },
        115078: (e, t, n) => {
            "use strict";
            n.d(t, {
                getBlockStyleClasses: () => i,
                getLogoStyleClasses: () => c
            });
            var r = n(497754),
                o = n.n(r),
                u = n(548729),
                s = n(737643),
                a = n.n(s);

            function i(e, t) {
                return o()(a().pair, a()[e], t)
            }

            function c(e, t = 2, n = !0) {
                return o()(a().logo, a()[e], a().skeleton, u.skeletonTheme.wrapper, !n && a().empty, 1 === t && o()(u.skeletonTheme.animated))
            }
        },
        884566: (e, t, n) => {
            "use strict";
            n.d(t, {
                CircleLogo: () => a,
                hiddenCircleLogoClass: () => s
            });
            var r = n(50959),
                o = n(842060),
                u = n(757554);
            const s = n.n(u)().hidden;

            function a(e) {
                const t = (0, o.isCircleLogoWithUrlProps)(e),
                    [n, u] = (0, r.useState)(0),
                    s = (0, r.useRef)(null),
                    a = (0, o.getStyleClasses)(e.size, n, e.className),
                    i = e.alt ? ? e.title ? ? "",
                    c = t ? i[0] : e.placeholderLetter;
                return (0, r.useEffect)((() => u(s.current ? .complete ? ? !t ? 2 : 1)), [t]), t && 3 !== n ? r.createElement("img", {
                    ref: s,
                    className: a,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: i,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => u(2),
                    onError: () => u(3),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : r.createElement("span", {
                    className: a,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }, c)
            }
        },
        842060: (e, t, n) => {
            "use strict";
            n.d(t, {
                getStyleClasses: () => i,
                isCircleLogoWithUrlProps: () => c
            });
            var r = n(497754),
                o = n.n(r),
                u = n(548729),
                s = n(757554),
                a = n.n(s);

            function i(e, t = 2, n) {
                return o()(a().logo, a()[e], n, 0 === t || 1 === t ? o()(u.skeletonTheme.wrapper, a().skeleton) : a().letter, 1 === t && u.skeletonTheme.animated)
            }

            function c(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        301792: (e, t, n) => {
            "use strict";
            n.d(t, {
                ControlGroupContext: () => u,
                defaultCellState: () => o
            });
            var r = n(50959);
            const o = {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                },
                u = r.createContext({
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
        834995: (e, t, n) => {
            "use strict";

            function r(e) {
                const {
                    reference: t,
                    ...n
                } = e;
                return { ...n,
                    ref: t
                }
            }
            n.d(t, {
                renameRef: () => r
            })
        },
        14388: (e, t, n) => {
            "use strict";
            n.d(t, {
                CustomComponentDefaultLink: () => u
            });
            var r = n(50959),
                o = n(834995);

            function u(e) {
                return r.createElement("a", { ...(0, o.renameRef)(e)
                })
            }
            r.PureComponent
        },
        741083: (e, t, n) => {
            "use strict";
            n.d(t, {
                presetDefault: () => r,
                presetPlatform: () => o
            });
            const r = {
                    enableActiveStateStyles: !0
                },
                o = {
                    enableActiveStateStyles: !1
                }
        },
        267521: (e, t, n) => {
            "use strict";
            n.d(t, {
                useFunctionalRefObject: () => u
            });
            var r = n(50959),
                o = n(774218);

            function u(e) {
                const t = (0, r.useMemo)((() => function(e) {
                        const t = n => {
                            e(n), t.current = n
                        };
                        return t.current = null, t
                    }((e => {
                        a.current(e)
                    }))), []),
                    n = (0, r.useRef)(null),
                    u = t => {
                        if (null === t) return s(n.current, t), void(n.current = null);
                        n.current !== e && (n.current = e, s(n.current, t))
                    },
                    a = (0, r.useRef)(u);
                return a.current = u, (0, o.useIsomorphicLayoutEffect)((() => {
                    if (null !== t.current) return a.current(t.current), () => a.current(null)
                }), [e]), t
            }

            function s(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        662464: (e, t, n) => {
            "use strict";
            n.d(t, {
                hoverMouseEventFilter: () => u,
                useAccurateHover: () => s,
                useHover: () => o
            });
            var r = n(50959);

            function o() {
                const [e, t] = (0, r.useState)(!1);
                return [e, {
                    onMouseOver: function(e) {
                        u(e) && t(!0)
                    },
                    onMouseOut: function(e) {
                        u(e) && t(!1)
                    }
                }]
            }

            function u(e) {
                return !e.currentTarget.contains(e.relatedTarget)
            }

            function s(e) {
                const [t, n] = (0, r.useState)(!1);
                return (0, r.useEffect)((() => {
                    const t = t => {
                        if (null === e.current) return;
                        const r = e.current.contains(t.target);
                        n(r)
                    };
                    return document.addEventListener("mouseover", t), () => document.removeEventListener("mouseover", t)
                }), []), t
            }
        },
        449807: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIntersectionObserver: () => s
            });
            var r = n(50959),
                o = n(650279),
                u = n(267521);

            function s(e, t = {}, n = []) {
                const s = (0, r.useRef)(null),
                    a = (0, r.useRef)(e);
                a.current = e;
                const {
                    ref: i = null,
                    ...c
                } = t, d = (0, r.useRef)(c);
                (0, o.default)(t, d.current) || (d.current = t);
                const l = (0, u.useFunctionalRefObject)(i),
                    f = (0, r.useCallback)((e => {
                        l(e), null !== s.current && (s.current.disconnect(), null !== e && s.current.observe(e))
                    }), [l, s]);
                return (0, r.useEffect)((() => (s.current = new IntersectionObserver(((e, t) => a.current(e, t)), { ...d.current,
                    root: d.current ? .root ? .current
                }), l.current && f(l.current), () => {
                    s.current ? .disconnect()
                })), [l, d.current, ...n]), f
            }
        },
        640027: (e, t, n) => {
            "use strict";
            n.d(t, {
                useIsMounted: () => o
            });
            var r = n(50959);
            const o = () => {
                const e = (0, r.useRef)(!1);
                return (0, r.useEffect)((() => (e.current = !0, () => {
                    e.current = !1
                })), []), e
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
        222463: (e, t, n) => {
            "use strict";
            n.d(t, {
                useMatchMedia: () => u,
                useSafeMatchMedia: () => o
            });
            var r = n(50959);

            function o(e, t = !1) {
                const [n, o] = (0, r.useState)(t);
                return (0, r.useEffect)((() => {
                    const t = window.matchMedia(e);

                    function n() {
                        o(t.matches)
                    }
                    return n(), t.addEventListener("change", n), () => {
                        t.removeEventListener("change", n)
                    }
                }), [e]), n
            }

            function u(e) {
                const t = (0, r.useMemo)((() => window.matchMedia(e).matches), []);
                return o(e, t)
            }
        },
        940194: (e, t, n) => {
            "use strict";

            function r(e, t, n, r, o) {
                function u(o) {
                    if (e > o.timeStamp) return;
                    const u = o.target;
                    void 0 !== n && null !== t && null !== u && u.ownerDocument === r && (t.contains(u) || n(o))
                }
                return o.click && r.addEventListener("click", u, !1), o.mouseDown && r.addEventListener("mousedown", u, !1), o.touchEnd && r.addEventListener("touchend", u, !1), o.touchStart && r.addEventListener("touchstart", u, !1), () => {
                    r.removeEventListener("click", u, !1), r.removeEventListener("mousedown", u, !1), r.removeEventListener("touchend", u, !1), r.removeEventListener("touchstart", u, !1)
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
                useOutsideEvent: () => s
            });
            var r = n(50959),
                o = n(774218),
                u = n(940194);

            function s(e) {
                const {
                    click: t,
                    mouseDown: n,
                    touchEnd: s,
                    touchStart: a,
                    handler: i,
                    reference: c
                } = e, d = (0, r.useRef)(null), l = (0, r.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, o.useIsomorphicLayoutEffect)((() => {
                    const e = {
                            click: t,
                            mouseDown: n,
                            touchEnd: s,
                            touchStart: a
                        },
                        r = c ? c.current : d.current;
                    return (0, u.addOutsideEventListener)(l.current, r, i, document, e)
                }), [t, n, s, a, i]), c || d
            }
        },
        248770: (e, t, n) => {
            "use strict";
            n.d(t, {
                useSafeMobileTouch: () => u
            });
            var r = n(50959),
                o = n(23482);

            function u() {
                const [e, t] = (0, r.useState)(!1);
                return (0, r.useEffect)((() => {
                    t(o.mobiletouch)
                }), []), e
            }
        },
        328963: (e, t, n) => {
            "use strict";
            n.d(t, {
                IconQuestionInformation: () => _
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(8626),
                a = n(79205),
                i = n(482353),
                c = n(527941),
                d = n(499084),
                l = n(530162),
                f = n(524713),
                m = n.n(f);
            const p = "small",
                h = {
                    info: c,
                    question: i,
                    check: d,
                    exclamation: l
                },
                g = r.forwardRef(((e, t) => r.createElement("span", { ...e,
                    ref: t,
                    className: u()(e.className, m()["no-active-state"])
                }))),
                _ = r.forwardRef(((e, t) => {
                    const {
                        icon: n = "exclamation",
                        intent: o = "default",
                        ariaLabel: i,
                        tooltip: c,
                        className: d,
                        renderComponent: l = g,
                        tabIndex: f = 0,
                        size: _ = p,
                        onFocus: v,
                        onBlur: y,
                        onClick: S,
                        ...b
                    } = e, E = h[n] ? ? n;
                    return r.createElement(l, {
                        className: u()(d, m().iconWrapper, m()[o], m()[_]),
                        title: c,
                        ref: t,
                        tabIndex: f,
                        onFocus: v,
                        onBlur: y,
                        onClick: S,
                        ...(0, s.filterDataProps)(b)
                    }, r.createElement(a.Icon, {
                        "aria-hidden": !i,
                        "aria-label": i,
                        icon: E,
                        className: m().icon
                    }))
                }))
        },
        332588: (e, t, n) => {
            "use strict";
            n.d(t, {
                useTooltip: () => a
            });
            var r = n(50959),
                o = n(248770),
                u = n(267521);
            const s = 200;

            function a(e, t = null) {
                const {
                    showTooltip: n,
                    hideTooltip: a,
                    onClick: i,
                    doNotShowTooltipOnTouch: c = !1
                } = e, d = (0, u.useFunctionalRefObject)(t), l = (0, o.useSafeMobileTouch)(), f = l && c ? void 0 : e.tooltip;
                (0, r.useEffect)((() => {
                    const e = () => a && a();
                    return document.addEventListener("scroll", e, !0), () => document.removeEventListener("scroll", e, !0)
                }), [d, a]);
                return {
                    onBlur: (0, r.useCallback)((e => {
                        a && a()
                    }), [a]),
                    onFocus: (0, r.useCallback)((e => {
                        !e.target.matches(":hover") && n && e.target.matches(":focus-visible") && n(e.currentTarget, {
                            tooltipDelay: s
                        })
                    }), [n]),
                    onClick: (0, r.useCallback)((e => {
                        l && d ? .current ? .focus(), i && i(e)
                    }), [i, d, l]),
                    tooltip: f,
                    className: void 0 !== f ? "apply-common-tooltip" : void 0,
                    ref: d
                }
            }
        },
        567269: (e, t, n) => {
            "use strict";
            n.d(t, {
                CommonIcon: () => o
            });
            var r = n(50959);
            const o = r.forwardRef(((e, t) => {
                const {
                    className: n,
                    ariaLabel: o,
                    ariaLabelledby: u,
                    title: s,
                    icon: a = "",
                    ...i
                } = e, c = i, d = !(!o && !u);
                return r.createElement("span", {
                    "aria-label": o,
                    "aria-labelledby": u,
                    "aria-hidden": !d,
                    ref: t,
                    role: "img",
                    dangerouslySetInnerHTML: {
                        __html: a
                    },
                    className: n,
                    title: s,
                    ...c
                })
            }))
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
                    ariaLabel: u,
                    ariaLabelledby: s,
                    ariaHidden: a,
                    ...i
                } = e, c = !!(o || u || s);
                return r.createElement("span", {
                    role: "img",
                    ...i,
                    ref: t,
                    "aria-label": u,
                    "aria-labelledby": s,
                    "aria-hidden": a || !c,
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
        174652: (e, t, n) => {
            "use strict";
            n.d(t, {
                ScalableIcon: () => i
            });
            var r = n(497754),
                o = n.n(r),
                u = n(50959),
                s = n(567269),
                a = n(306231);
            const i = u.forwardRef(((e, t) => {
                const {
                    className: n,
                    ...r
                } = e;
                return u.createElement(s.CommonIcon, { ...r,
                    className: o()(n, a.scalableIcon),
                    ref: t
                })
            }))
        },
        265005: (e, t, n) => {
            "use strict";
            n.d(t, {
                Loader: () => r.Loader
            });
            var r = n(386290)
        },
        386290: (e, t, n) => {
            "use strict";
            n.d(t, {
                Loader: () => i
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(649107),
                a = n.n(s);

            function i(e) {
                const {
                    className: t,
                    size: n = "medium",
                    staticPosition: o,
                    color: s = "black"
                } = e, i = u()(a().item, a()[s], a()[n]);
                return r.createElement("span", {
                    className: u()(a().loader, o && a().static, t)
                }, r.createElement("span", {
                    className: i
                }), r.createElement("span", {
                    className: i
                }), r.createElement("span", {
                    className: i
                }))
            }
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
                Portal: () => c,
                PortalContext: () => d
            });
            var r = n(50959),
                o = n(632227),
                u = n(925931),
                s = n(351290),
                a = n(593110),
                i = n(474647);
            class c extends r.PureComponent {
                constructor() {
                    super(...arguments), this._uuid = (0, u.nanoid)()
                }
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "", e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(a.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), o.createPortal(r.createElement(d.Provider, {
                        value: this
                    }, this.props.children), e)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, s.getRootOverlapManager)() : this.context
                }
            }
            c.contextType = i.SlotContext;
            const d = r.createContext(null)
        },
        201930: (e, t, n) => {
            "use strict";
            n.d(t, {
                Skeleton: () => m
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(488672);
            var a = n(718545);
            const i = 24;
            var c = n(118344);
            const d = 42;
            var l = n(703303),
                f = n(116313);
            class m extends r.PureComponent {
                render() {
                    const {
                        children: e,
                        className: t,
                        animated: n = !0,
                        inputRef: o
                    } = this.props;
                    return r.createElement("div", {
                        ref: o,
                        className: u()(f.wrapper, n && f.animated, t)
                    }, e)
                }
            }
            m.Container = function(e) {
                const {
                    className: t,
                    style: n,
                    children: o
                } = e;
                return r.createElement("div", {
                    className: u()(s.wrapper, t),
                    style: n
                }, o)
            }, m.Circle = function(e) {
                const {
                    className: t,
                    style: n,
                    size: o = i
                } = e;
                return r.createElement("div", {
                    className: u()(a.wrapper, t),
                    style: {
                        height: o,
                        width: o,
                        ...n
                    }
                })
            }, m.Square = function(e) {
                const {
                    className: t,
                    style: n,
                    size: o = d
                } = e;
                return r.createElement("div", {
                    className: u()(c.wrapper, t),
                    style: {
                        width: o,
                        height: o,
                        ...n
                    }
                })
            }, m.Rectangle = l.SkeletonRectangle
        },
        703303: (e, t, n) => {
            "use strict";
            n.d(t, {
                SkeletonRectangle: () => a
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(653351);

            function a(e) {
                const {
                    className: t,
                    style: n,
                    width: o,
                    height: a
                } = e;
                return r.createElement("div", {
                    className: u()(s.wrapper, t),
                    style: {
                        width: o,
                        height: a,
                        ...n
                    }
                })
            }
        },
        548729: (e, t, n) => {
            "use strict";
            n.d(t, {
                skeletonTheme: () => o
            });
            var r = n(116313);
            const o = r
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
                SlotContext: () => u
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
            const u = r.createContext(null)
        },
        818612: (e, t, n) => {
            "use strict";
            n.d(t, {
                Spinner: () => c
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(685023),
                a = (n(140987), n(153895)),
                i = n.n(a);

            function c(e) {
                const {
                    ariaLabel: t,
                    ariaLabelledby: n,
                    className: o,
                    style: a,
                    size: c,
                    id: d,
                    disableSelfPositioning: l
                } = e;
                return r.createElement("div", {
                    className: u()(o, "tv-spinner", "tv-spinner--shown", `tv-spinner--size_${s.spinnerSizeMap[c||s.DEFAULT_SIZE]}`, l && i().disableSelfPositioning),
                    style: a,
                    role: "progressbar",
                    id: d,
                    "aria-label": t,
                    "aria-labelledby": n
                })
            }
        },
        364511: (e, t, n) => {
            "use strict";
            n.d(t, {
                SwitchGroup: () => r.SwitchGroup,
                makeSwitchGroupItem: () => o.makeSwitchGroupItem
            });
            var r = n(367254),
                o = n(771813)
        },
        973920: (e, t, n) => {
            "use strict";
            n.d(t, {
                SwitchGroupContext: () => u
            });
            var r = n(50959),
                o = n(755883);
            const u = (0, r.createContext)({
                getName: () => "",
                getValues: () => [],
                getOnChange: () => o.default,
                subscribe: o.default,
                unsubscribe: o.default
            })
        },
        771813: (e, t, n) => {
            "use strict";
            n.d(t, {
                makeSwitchGroupItem: () => u
            });
            var r = n(50959),
                o = n(973920);

            function u(e) {
                var t;
                return t = class extends r.PureComponent {
                    constructor() {
                        super(...arguments), this._onChange = e => {
                            this.context.getOnChange()(e)
                        }, this._onUpdate = e => {
                            e.includes(this.props.value) && this.forceUpdate()
                        }
                    }
                    componentDidMount() {
                        this.context.subscribe(this._onUpdate)
                    }
                    render() {
                        return r.createElement(e, { ...this.props,
                            name: this._getName(),
                            onChange: this._onChange,
                            checked: this._isChecked()
                        })
                    }
                    componentWillUnmount() {
                        this.context.unsubscribe(this._onUpdate)
                    }
                    _getName() {
                        return this.context.getName()
                    }
                    _isChecked() {
                        return this.context.getValues().includes(this.props.value)
                    }
                }, t.contextType = o.SwitchGroupContext, t
            }
        },
        367254: (e, t, n) => {
            "use strict";
            n.d(t, {
                SwitchGroup: () => u
            });
            var r = n(50959),
                o = n(973920);
            class u extends r.PureComponent {
                constructor(e) {
                    super(e),
                        this._subscriptions = new Set, this._getName = () => this.props.name, this._getValues = () => this.props.values, this._getOnChange = () => this.props.onChange, this._subscribe = e => {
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
                    return r.createElement(o.SwitchGroupContext.Provider, {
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
                    return [...t, ...e].filter((n => t.includes(n) ? !e.includes(n) : e.includes(n)))
                }
            }
        },
        246002: (e, t, n) => {
            "use strict";
            n.d(t, {
                getTabCounter: () => u,
                transformTabsWithCounters: () => s
            });
            var r = n(50959),
                o = n(941777);

            function u({
                count: e,
                color: t = "danger",
                size: n = "xsmall",
                disabled: u
            }) {
                return r.createElement(o.Counter, {
                    "aria-label": "Tab counter",
                    count: e,
                    size: n,
                    color: t,
                    borderColor: "primary",
                    disabled: u
                })
            }

            function s(e, t, n) {
                return e.map((e => {
                    const r = e.counter;
                    return r ? { ...e,
                        endUpperSlot: u({
                            count: r.count,
                            color: r.color,
                            size: n,
                            disabled: t
                        }),
                        counter: void 0
                    } : e
                }))
            }
        },
        8626: (e, t, n) => {
            "use strict";

            function r(e) {
                return u(e, s)
            }

            function o(e) {
                return u(e, a)
            }

            function u(e, t) {
                const n = Object.entries(e).filter(t),
                    r = {};
                for (const [e, t] of n) r[e] = t;
                return r
            }

            function s(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function a(e) {
                return 0 === e[0].indexOf("aria-")
            }
            n.d(t, {
                filterAriaProps: () => o,
                filterDataProps: () => r,
                filterProps: () => u,
                isAriaAttribute: () => a,
                isDataAttribute: () => s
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
        990260: (e, t, n) => {
            "use strict";

            function r(e, t) {
                return n => {
                    if (t) return n.preventDefault(), void n.stopPropagation();
                    e ? .(n)
                }
            }
            n.d(t, {
                disableEventHandlerConditionally: () => r
            })
        },
        746326: (e, t, n) => {
            "use strict";

            function r(e) {
                const {
                    paddingTop: t,
                    paddingBottom: n
                } = window.getComputedStyle(e);
                return [t, n].reduce(((e, t) => e - Number((t || "").replace("px", ""))), e.clientHeight)
            }

            function o(e, t = !1) {
                const n = getComputedStyle(e),
                    r = [n.height];
                return "border-box" !== n.boxSizing && r.push(n.paddingTop, n.paddingBottom, n.borderTopWidth, n.borderBottomWidth), t && r.push(n.marginTop, n.marginBottom), r.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }

            function u(e, t = !1) {
                const n = getComputedStyle(e),
                    r = [n.width];
                return "border-box" !== n.boxSizing && r.push(n.paddingLeft, n.paddingRight, n.borderLeftWidth, n.borderRightWidth), t && r.push(n.marginLeft, n.marginRight), r.reduce(((e, t) => e + (parseFloat(t) || 0)), 0)
            }
            n.d(t, {
                contentHeight: () => r,
                outerHeight: () => o,
                outerWidth: () => u
            })
        },
        843085: (e, t, n) => {
            "use strict";
            n.d(t, {
                getTextForTooltip: () => s
            });
            var r = n(50959);
            const o = e => (0, r.isValidElement)(e) && Boolean(e.props.children),
                u = (e, t = !0) => null == e || "boolean" == typeof e || "{}" === JSON.stringify(e) ? "" : e.toString() + (t ? " " : ""),
                s = e => Array.isArray(e) || (0, r.isValidElement)(e) ? r.Children.toArray(e).reduce(((e, t) => {
                    let n = "";
                    return n = (0, r.isValidElement)(t) && o(t) ? s(t.props.children) : (0,
                        r.isValidElement)(t) && !o(t) ? "" : u(t), e.concat(n)
                }), "").trim() : u(e, !1)
        },
        351290: (e, t, n) => {
            "use strict";
            n.d(t, {
                OverlapManager: () => s,
                getRootOverlapManager: () => i
            });
            var r = n(650151),
                o = n(593110);
            class u {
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
            class s {
                constructor(e = document) {
                    this._storage = new u, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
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

            function i(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, r.ensureDefined)(a.get(t)); {
                    const t = new s(e),
                        n = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return a.set(n, t), t.setContainer(n), e.body.appendChild(n), t
                }
            }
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
        214258: (e, t, n) => {
            "use strict";
            n.d(t, {
                solutionIds: () => r
            });
            const r = JSON.parse('{"EXTENDED_HOURS":43000502023,"PRE_MARKET":43000502023,"POST_MARKET":43000502023,"SPREAD_CHARTS":43000502298,"ALERTS":43000520149,"ALERT_ON_STRATEGY":43000481368,"ALERT_WEBHOOK":43000529348,"ALERT_DESCRIPTION_PLACEHOLDER":43000531021,"ALERT_RECEIVE_NOTIFICATIONS_OH_PHONE":43000474389,"ALERT_USE_ALTERNATIVE_EMAIL":43000474394,"ALERT_WEBHOOK_CREDENTIALS":43000722015,"ALERT_KEEP_TOASTS_VISIBLE":43000737982,"VOLUME_PROFILE":43000502040,"VOLUME_PROFILE_INDICATOR":43000557450,"RENKO":43000502284,"KAGI":43000502272,"LINE_BREAK":43000502273,"PNF":43000502276,"FINANCIAL_DATA":43000543506,"BROKER_RATING":43000542490,"CRYPTO_MARKET_CAP":43000540941,"CRYPTO_PAYMENT":43000485536,"ALERT_ON_SPREAD":43000478406,"ALERT_DEGRADED_STATE":43000739521,"ALERT_ON_LOG_SCALE":43000690942,"ALERT_ON_CUSTOM_SCRIPT":43000478415,"ALERT_FUNCTION":43000597494,"SMS_VERIFICATION":43000553429,"MAGNET_MODE":43000537270,"PRIVACY_SETTINGS":43000548335,"PUBLICATION_TYPE":43000609497,"SCRIPT_ACCESS":43000482573,"FREE_USER_FAQS":43000590947,"STRATEGY_UNREALISTIC_RESULTS":43000481029,"STRATEGY_FUTURE_DATA":43000614705,"HOW_TO_USE_PAPER":43000516466,"HOW_TO_USE_CQG":43000516372,"HOW_TO_USE_OANDA":43000516375,"HOW_TO_USE_FOREXCOM":43000516374,"FAVORITE_IDEA":43000555216,"AUTHORS_INSTRUCTIONS_PUBCLICATION":43000549951,"AUTHORS_INSTRUCTIONS_EDIT":43000614618,"SCRIPT_INSTRUCTIONS":43000482573,"BAR_REPLAY_UNAVAILABILITY":43000475470,"WHAT_IS_CBOE_BZX_EXCHANGE":43000473924,"GOPRO_UPGRADE_DESCRIPTION":43000473324,"GOPRO_DOWNGRADE_DESCRIPTION":43000485437,"GOPRO_RENEW_ANNUAL_MONTHLY_DESCRIPTION":43000644491,"FINANCIALS_OWNERSHIP":43000699479,"FINANCIALS_VALUATION_SUMMARY":43000699484,"FINANCIALS_VALUATION_RATIOS":43000699495,"FINANCIALS_GROWTH_AND_PROFITABILITY":43000699485,"FINANCIALS_REVENUE_TO_PROFIT_CONVERSION":43000699496,"FINANCIALS_REVENUE_BREAKDOWN_BY_SOURCE":43000699487,"FINANCIALS_REVENUE_BREAKDOWN_BY_COUNTRY":43000699497,"FINANCIALS_REVENUE_ESTIMATES":43000699489,"FINANCIALS_EARNINGS_ESTIMATES":43000699498,"FINANCIALS_DIVIDEND_SUMMARY":43000699500,"FINANCIALS_DIVIDEND_HISTORY":43000699501,"FINANCIALS_DEBT_LEVEL":43000699502,"FINANCIALS_POSITION":43000699503,"FIRE_CONTROL_SOLUTION":43000690939,"BROKERAGE_REVIEWS":43000591351,"LINKS_TO_SOCIAL_MEDIA":43000635806,"PINE_LIBRARY_INFO":43000638371,"HOW_DO_I_UPDATE_DESKTOP_APP":43000647779,"TECHNICAL_RATINGS":43000614331,"BACKTESTING_WIDGET":43000562362,"BACKTESTING_NO_DATA":43000478450,"BACKEND_CONNECTIONS":43000694474,"DEEP_BACKTESTING_WIDGET":43000670566,"DEEP_BACKTESTING":43000666199,"DEEP_BACKTESTING_AVAILABLE_DATA":43000668210,"BETA_BROKERS":43000673434,"VIDEO_UPLOAD_FAILED":43000666607,"VIDEO_DEVICE_ACCESS":43000677209,"PUBLIC_INVITE_ONLY_SCRIPTS":43000614617,"PRIVATE_INVITE_ONLY_SCRIPTS":43000614617,"HOW_DOES_BRACKETS_MANAGEMENT_WORK":43000631987,"HOW_TO_SEE_THE_DEEPEST_HIST_DATA":43000687053,"I_CANT_SEE_ALL_HIST_DATA_ON_RES_LOWER_THAN_DAY":43000480679,"IDEAS_ON_CHART":43000694285,"GET_A_REFUND":43000485430,"USE_SETTLEMENT_AS_CLOSE_ON_DAILY_INTREVAL":43000685268,"ADJUST_FOR_CONTRACT_CHANGES":43000685266,"SWITCHING_CONTINUOUS_FUTURES_CONTRACTS":43000689313,"ADJUST_DATA_FOR_DIVIDENDS":43000590597,"WHY_IS_MY_ACCOUNT_BANNED":43000674726,"HOW_TO_PUBLISH_A_VIDEO_IDEA":43000476752,"TELL_ME_MORE_ABOUT_THE_COMMUNITY_SCRIPTS":43000558522,"HOW_TO_POST_AWESOME_IDEAS_AND_GET_LOTS_OF_LIKES":43000603748,"ABOUT_EXPERT_PLAN":43000677382,"CONNECTIONS_LIMIT_EXCEEDED":43000693877,"ACCOUNT_RECOVERY":43000619597,"HOW_TO_SYNC_CHARTS_ON_LAYOUT":43000629992,"HOW_TO_SEE_BUILTIN_INDICATOR_SOURCE":43000481659,"MULTI_CHART_MODE":43000629990,"QUICK_SEARCH":43000659671,"WHATS_AN_INDICATOR":43000543626,"CHART_TYPES":43000703407,"DRAWING_TOOLS":43000703396,"CUSTOM_INTERVALS":43000543883,"CUSTOM_RANGE_BARS":43000474007,"CANDLESTICK_PATTERNS":43000584462,"MULTI_TIMEFRAME_CHARTS":43000502591,"BAR_REPLAY":43000712747,"PINE_SCRIPT":43000561836,"SCREENER_OVERVIEW":43000635796,"AUTO_CHART_PATTERNS":43000690464,"HOW_TO_PROTECT_YOUR_ACCOUNT":43000582277,"PLUS_BUTTON":43000645256,"PLAN_UPGRADED_BUT_DATA_STILL_DELAYED":43000471705,"WHY_TAX_HAS_BEEN_ADDED_TO_MY_BILL":43000684741,"COMPARE_SYMBOLS_TOOL":43000543053,"SAVED_CHART":43000692404,"CUSTOM_INDICATOR":43000543048,"BIST_MIXED_SUBSCRIPTION":43000609137,"WHY_RENKO_NOT_WORK":43000711502,"ALERTS_SEPARATION_BY_TYPE":43000696403,"WATCHLIST_ALERTS":43000739708,"HOW_TO_SET_UP_ALERTS":43000595315,"PINE_SCRIPT_STRATEGIES":43000562362,"PINE_SCREENER":43000742436,"ECONOMIC_CALENDAR":43000707391,"SCRIPT_PUBLISHING_RULES":43000590599,"DIFFERENCE_BETWEEN_PRO_AND_NONPRO_PLANS":43000677382,"HOW_TO_USE_MINDS":43000690226,"HOW_TO_USE_TRADINGVIEW_CHAT":43000604448,"PAPER_COMPETITION":43000593579,"PAPER_COMPETITION_ACCOUNT":43000721315,"PAPER_COMPETITION_PRIZE":43000721317,"PAPER_COMPETITION_FREE_ACCOUNT":43000721310,"PUBLISHING_AND_UPDATING_IDEAS":43000591338,"USING_MINDS":43000696301,"PUBLISH_VIDEO_IDEA":43000476752,"TAROT_DECK":43000724020,"VAT_NUMBER_GUIDE":43000721910,"AVAILABLE_COMPETITION_INSTRUMENTS":43000721311,"PINE_PERFORMANCE_PROFILER":43000725216,"PINE_LOGS_INFO":43000710876,"INDICATORS":43000474048,"CHART_DATA_EXPORT":43000537255,"TIME_PRICE_OPPORTUNITIES":43000713306,"TICK_INTERVALS":43000709225,"VOLUME_FOOTPRINT":43000726164,"VOLUME_CANDLES":43000724995,"HEIKIN_ASHI":43000619436,"HLC_AREA":43000709062,"BASELINE":43000690232,"HIGH_LOW":43000677196,"COLUMNS":43000673912,"GIFTS":43000739401,"HOW_TO_BECOME_MODERATOR":43000591356,"HOW_TO_FIND_PINE_PROGRAMMER":43000601677,"HOW_TO_CHANGE_REPLAY_INTERVAL":43000739158,"SEASONALS":43000745201,"BAR_CHARTS":43000672403,"CANDLES_CHARTS":43000745269,"HOLLOW_CANDLES_CHARTS":43000745270,"LINE_CHARTS":43000745271,"STEP_LINE_CHARTS":43000745272,"LINE_WITH_MARKERS_CHARTS":43000745273,"AREA_CHARTS":43000745274,"SESSION_VOLUME_PROFILE_CHARTS":43000745275,"TIME_PRICE_OPPORTUNITIES_CHARTS":43000725590,"SOCIAL_NETWORK_HOUSE_RULES":43000591638,"QUICK_AND_EASY_GUIDE":43000718885,"HOW_TO_USE_FILTERS":43000718745,"CHART_VIEW_MODE":43000724233,"WATCHLIST_ALERTS_OTHER":43000739708,"WATCHLIST_ALERTS_HOW":43000653369,"WATCHLIST_ALERTS_CUSTOMIZE":43000662506,"PUBLISH_AN_IDEA":43000589083,"SUPERCHARTS":43000746464,"BASICS":43000746682,"TIME_INTERVALS":43000747934,"LAYOUTS":43000746975,"CONFIGURE":43000748166,"MASTERING":43000745825,"MULTI_TIMEFRAME_ANALYSIS":43000591555,"SET_UP_ALTERNATIVE_EMAIL_ADDRESS":43000474398,"DELETE_ACCOUNT":43000550534,"SIGNATURE_ON_POSTS":43000472770,"SCREENER_DEX":43000744465,"SCREENER_CEX":43000746110,"SCREENER_CRYPTO":43000718742,"SCREENER_BOND":43000743951,"SCREENER_ETF":43000718743,"SCREENER_STOCK":43000718866,"OPTIONS_BUILDER":43000707214,"NEWS_FLOW":43000728828}')
        },
        40763: (e, t, n) => {
            "use strict";

            function r(e) {
                return e.endsWith("_dly")
            }

            function o(e) {
                return !!e && (!(void 0 === e.symbolname || !r(e.symbolname)) || Boolean("permission_denied" === e.status && e.values && void 0 !== e.values.alternative && r(e.values.alternative)))
            }
            n.d(t, {
                isSfQuoteData: () => o
            })
        },
        675128: (e, t, n) => {
            "use strict";

            function r(e) {
                let t = null;
                return () => (null === t && (t = e()), t)
            }
            n.d(t, {
                lazyValue: () => r
            })
        },
        626333: (e, t, n) => {
            "use strict";

            function r(e, t = window) {
                const n = "theme-" + e,
                    r = t.document.documentElement.classList;
                for (const e of Array.from(r)) e.startsWith("theme-") && e !== n && r.remove(e);
                r.add(n)
            }
            n.d(t, {
                applyTheme: () => r
            })
        },
        331633: (e, t, n) => {
            "use strict";
            n.d(t, {
                setTheme: () => s,
                watchedTheme: () => u
            });
            var r = n(820028),
                o = n(626333);
            const u = new r.WatchedValue;

            function s(e) {
                u.setValue(e)
            }
            u.subscribe((e => {
                (0, o.applyTheme)(e, window)
            }))
        },
        812352: (e, t, n) => {
            "use strict";
            n.d(t, {
                getLocale: () => s,
                getLocaleIso: () => a
            });
            var r = n(650151),
                o = n(829782);
            const u = function() {
                const e = document.querySelectorAll("link[rel~=link-locale][data-locale]");
                if (0 === e.length) return o;
                const t = {};
                return e.forEach((e => {
                    const n = (0, r.ensureNotNull)(e.getAttribute("data-locale"));
                    t[n] = { ...o[n],
                        href: e.href
                    }
                })), t
            }();

            function s(e) {
                return e = e || window.locale, u[e]
            }

            function a(e) {
                return e = e || window.locale, u[e] ? .iso
            }
        },
        681339: (e, t, n) => {
            "use strict";
            n.d(t, {
                CachedLogo: () => f
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(495217),
                a = n(783036),
                i = n(439378),
                c = n(438768),
                d = n(774218),
                l = n(337370);

            function f(e) {
                const {
                    className: t,
                    placeholderLetter: n,
                    url1: o,
                    url2: f,
                    size: h = "xxxsmall"
                } = e, g = (0, r.useRef)(null), _ = (0, r.useRef)(null), v = (0, r.useRef)(null), y = (0, r.useRef)(null), S = (0, r.useRef)(null), b = (0, r.useRef)(null);
                return (0, d.useIsomorphicLayoutEffect)((() => {
                    const e = void 0 === o ? [] : void 0 === f ? [o] : [o, f],
                        t = b.current = (n = e, Promise.all(n.map((e => (0, c.getImage)(`symbol_logo_${e}`, e, p).then((e => e.cloneNode()))))));
                    var n;
                    t.catch((() => [])).then((e => {
                        if (t === b.current) switch (e.length) {
                            case 0:
                                v.current ? .classList.add(l.hidden), _.current ? .classList.add(s.hiddenCircleLogoClass), g.current ? .classList.remove(s.hiddenCircleLogoClass);
                                break;
                            case 1:
                                m(_.current, e[0]), v.current ? .classList.add(l.hidden), _.current ? .classList.remove(s.hiddenCircleLogoClass), g.current ? .classList.add(s.hiddenCircleLogoClass);
                                break;
                            case 2:
                                m(y.current, e[0]), m(S.current, e[1]), v.current ? .classList.remove(l.hidden), _.current ? .classList.add(s.hiddenCircleLogoClass), g.current ? .classList.add(s.hiddenCircleLogoClass)
                        }
                    }))
                }), [o, f]), r.createElement("span", {
                    className: u()(t, l.container)
                }, r.createElement("span", {
                    ref: v,
                    className: u()(l.pairContainer, l.hidden)
                }, r.createElement("span", {
                    className: (0, i.getBlockStyleClasses)(h)
                }, r.createElement("span", {
                    ref: S,
                    className: u()(l.logo, (0, i.getLogoStyleClasses)(h))
                }), r.createElement("span", {
                    ref: y,
                    className: u()(l.logo, (0, i.getLogoStyleClasses)(h))
                }))), r.createElement("span", {
                    ref: _,
                    className: u()(l.logo, s.hiddenCircleLogoClass, (0, a.getStyleClasses)(h))
                }), r.createElement("span", {
                    ref: g,
                    className: u()(l.logo, (0, a.getStyleClasses)(h))
                }, r.createElement(s.CircleLogo, {
                    size: h,
                    placeholderLetter: n
                })))
            }

            function m(e, t) {
                e && (e.innerHTML = "", e.appendChild(t))
            }

            function p(e) {
                e.crossOrigin = "", e.decoding = "async"
            }
        },
        894729: (e, t, n) => {
            "use strict";
            n.d(t, {
                SymbolLogo: () => d
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(607546),
                a = n(849204),
                i = n(681339),
                c = n(488183);

            function d(e) {
                const {
                    logoId: t,
                    baseCurrencyLogoId: n,
                    currencyLogoId: o,
                    placeholder: d,
                    className: l,
                    size: f = "xsmall"
                } = e, m = (0, r.useMemo)((() => {
                    const e = {
                        logoid: t,
                        "currency-logoid": o,
                        "base-currency-logoid": n
                    };
                    return (0, s.removeUsdFromCryptoPairLogos)((0, s.resolveLogoUrls)(e, a.LogoSize.Medium))
                }), [t, o, n]);
                return r.createElement(i.CachedLogo, {
                    key: f,
                    className: u()(c.logo, l),
                    url1: m[0],
                    url2: m[1],
                    placeholderLetter: d,
                    size: f
                })
            }
        },
        218098: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                Components: () => Ie,
                showDefaultSearchDialog: () => Te,
                showSymbolSearchItemsDialog: () => a.showSymbolSearchItemsDialog
            });
            var r = n(167653),
                o = n(778785),
                u = n(925684),
                s = n(271587),
                a = n(831350),
                i = n(820028),
                c = n(931924),
                d = n(50959),
                l = n(650151),
                f = n(345848),
                m = n(497754),
                p = n.n(m),
                h = n(8626),
                g = n(720174);

            function _(e) {
                const {
                    title: t,
                    isActive: n,
                    isAnimated: r,
                    activeColor: o,
                    size: u = "m",
                    appearance: s = "default",
                    fontSize: a = "m",
                    grayStyles: i,
                    className: c
                } = e;
                return p()(g.bubble, n && g.active, o && g[o], t && "apply-common-tooltip", u && g[`size-${u}`], a && g[`fontSize-${a}`], s && g[`appearance-${s}`], r && g.animated, i && g.gray, c)
            }

            function v(e) {
                const {
                    id: t,
                    title: n,
                    tabIndex: r,
                    role: o,
                    contentClassName: u,
                    children: s,
                    onClick: a,
                    onMouseDown: i,
                    reference: c,
                    grayStyles: l,
                    ...f
                } = e;
                return d.createElement("span", { ...(0, h.filterAriaProps)(f),
                    ...(0, h.filterDataProps)(f),
                    id: t,
                    title: n,
                    tabIndex: r,
                    role: o,
                    className: _(e),
                    onClick: a,
                    onMouseDown: i,
                    ref: c
                }, d.createElement("span", {
                    className: p()(g.content, u)
                }, s))
            }
            var y = n(931048);

            function S(e) {
                const {
                    className: t,
                    itemClassName: n,
                    itemContentClassName: r,
                    items: o,
                    getItemTitle: u,
                    getItemTooltip: s,
                    getItemKey: a,
                    checkItemIsActive: i,
                    getItemColor: c,
                    onBubbleClick: l,
                    multiline: f,
                    children: p,
                    BubbleComponent: h = v,
                    reference: g,
                    fontSize: _,
                    grayStyles: S
                } = e;
                return d.createElement("div", {
                    className: m(t, y.bubbles, f && y.multiLine),
                    ref: g
                }, o.map(((e, t) => d.createElement(h, {
                    key: a ? a(e) : t,
                    id: a ? a(e) : t.toString(),
                    className: m(y.bubble, n),
                    contentClassName: r,
                    onClick: function() {
                        l(e)
                    },
                    onMouseDown: function(e) {
                        e.preventDefault()
                    },
                    isActive: !!i && i(e),
                    activeColor: c ? c(e) : void 0,
                    fontSize: _,
                    title: s ? s(e) : void 0,
                    grayStyles: S
                }, u(e)))), p)
            }
            const b = new Set(["type", "short_name", "exchange", "update_mode", "currency-logoid", "base-currency-logoid", "logoid", "currency_code", "typespecs", "pro_name", "language", "description", "local_description", "short_description"]);
            var E = n(236303),
                C = n(306388),
                T = n(456746),
                I = n(837657),
                w = n(891130),
                A = n(444372),
                x = n(904207),
                N = n(212363),
                L = n(709404),
                O = n(62959),
                R = n(494966),
                P = n(79205),
                D = n(519073),
                k = n(862170);
            const B = (0, n(675128).lazyValue)((() => new k.QuoteSessionSnapshoter({
                name: "symbol-search-watchlist",
                fields: [...b]
            })));
            var M, U = n(40763),
                W = n(406103),
                z = n(778016),
                F = n(670686),
                H = n(800416);

            function j(e) {
                const {
                    symbol: t,
                    onClick: o
                } = e, [u, s] = (0, d.useState)((() => {
                    const e = B().getSnapshotSync(t, b);
                    return null === e ? M.Loading : "error" === e.status ? M.Invalid : M.Resolved
                }));
                if ((0, d.useEffect)((() => {
                        if (u === M.Loading) {
                            let e = !0;
                            return B().getSnapshot(t, b).then((() => {
                                    e && s(M.Resolved)
                                })),
                                () => e = !1
                        }
                        return () => {}
                    }), []), u === M.Loading) return d.createElement(O.SymbolSearchDialogContentItem, {
                    title: (0, R.safeShortName)(t),
                    dangerousDescriptionHTML: " ",
                    onClick: C,
                    isActive: !1,
                    hideExchange: !0,
                    hideMarkedListFlag: !0,
                    shortName: (0, R.safeShortName)(t)
                });
                const a = B().getSnapshotSync(t, b);
                if (u === M.Invalid || null === a || "error" === a.status) return d.createElement(O.SymbolSearchDialogContentItem, {
                    title: (0, R.safeShortName)(t),
                    shortName: (0, R.safeShortName)(t),
                    invalid: !0
                });
                if (!(0, z.enabled)("IDC_AVAILABLE_DELAY") && ((0, U.isSfQuoteData)(a) || (0, W.isIDCExchange)((0, N.getExchange)(a.symbolname)))) return d.createElement(O.SymbolSearchDialogContentItem, {
                    title: d.createElement(V, null, (0, R.safeShortName)(t)),
                    dangerousDescriptionHTML: A.t(null, void 0, n(694289)).toUpperCase(),
                    onClick: C,
                    isActive: !1,
                    hideExchange: !0,
                    hideMarkedListFlag: !0,
                    shortName: (0, R.safeShortName)(t)
                });
                const i = a.values.update_mode,
                    {
                        type: c,
                        typespecs: l,
                        short_name: m,
                        exchange: p,
                        logoid: h,
                        "base-currency-logoid": g,
                        "currency-logoid": _
                    } = a.values,
                    v = (0, x.getTranslatedSymbolDescription)(a.values),
                    y = (0, N.getExchange)(t),
                    S = (0, L.getExchanges)().find((e => e.value === y)),
                    E = (0, D.hasCryptoTypespec)(l ? ? []) ? "crypto" : c;
                return d.createElement(O.SymbolSearchDialogContentItem, {
                    title: m,
                    fullSymbolName: t,
                    isEod: "endofday" === i && "economic" !== c,
                    dangerousDescriptionHTML: v,
                    onClick: C,
                    isActive: !1,
                    country: S ? .country,
                    providerId: S ? .providerId,
                    flag: S ? .flag,
                    exchangeName: p,
                    marketType: E,
                    hideMarkedListFlag: !0,
                    logoId: h,
                    baseCurrencyLogoId: g,
                    currencyLogoId: _,
                    type: c,
                    shortName: (0, R.safeShortName)(t)
                });

                function C() {
                    (0, f.trackEvent)("Watchlist", "Mobile SS", "Select symbol"), u !== M.Invalid && r.linking.setSymbolAndLogInitiator(t, "symbol search"), o && o()
                }
            }

            function V(e) {
                return d.createElement("div", {
                    className: H.iconWrap
                }, e.children, d.createElement(P.Icon, {
                    icon: F,
                    className: H.sfWarningIcon
                }))
            }! function(e) {
                e.Loading = "loading", e.Resolved = "resolved", e.Invalid = "invalid"
            }(M || (M = {}));
            var Z = n(756611);

            function G(e) {
                return d.createElement("div", {
                    className: Z.container
                }, e.children)
            }
            var Y = n(43965),
                $ = n(291676),
                Q = n(606113),
                K = n(89248),
                q = n(38506),
                X = n(440498),
                J = n(220274),
                ee = n(914175);
            const te = 36;

            function ne(e) {
                const [t, n] = (0, d.useState)([]), {
                    searchRef: r,
                    onClose: o
                } = (0, w.useEnsuredContext)(K.SymbolSearchItemsDialogContext), [u, s] = (0, d.useState)(null), [a, i] = (0, d.useState)([]), c = (0, d.useRef)(null), m = (0, d.useRef)(null), p = (0, d.useMemo)((() => t.map((e => (0, I.isSeparatorItem)(e) ? d.createElement(G, {
                    key: e,
                    symbol: e,
                    children: (0, T.separatorValToDisplayVal)(e)
                }) : d.createElement(j, {
                    key: e,
                    symbol: e,
                    onClick: o
                })))), [t]), h = (0, d.useCallback)((e => (0, I.isSeparatorItem)(t[e]) ? te : Y.ROW_HEIGHT), [t]);
                return (0, d.useEffect)((() => {
                        let e, t = !0;
                        return (0, C.initSymbolListService)().then((n => {
                            if (!t) return;
                            const {
                                store: r
                            } = n, o = r.getState(), u = (0, $.getGlobalActiveID)(o);
                            (0, $.getIsReadyCustomLists)(o) && null !== u ? _(o) : (e = r.subscribe((() => {
                                if (!t) return;
                                const n = r.getState(),
                                    o = (0, $.getGlobalActiveID)(n);
                                (0, $.getIsReadyCustomLists)(n) && null !== o && ((0, l.ensureDefined)(e)(), _(n))
                            })), r.dispatch((0, q.getCustomWatchlistsThunk)(null)), r.dispatch((0, q.getActiveWatchlistThunk)(null)))
                        })), () => {
                            t = !1, e && e()
                        }
                    }), []),
                    d.createElement(d.Fragment, null, d.createElement(S, {
                        itemClassName: ee.symbolList,
                        items: a,
                        getItemTitle: e => d.createElement(J.LeadingEmojiText, {
                            text: (0, T.getTranslatedListTitle)(e)
                        }),
                        getItemKey: e => e.id,
                        checkItemIsActive: e => e.id === u,
                        getItemColor: e => "custom" === e.type ? null : e.color,
                        onBubbleClick: function(e) {
                            g(e.id, e.symbols), (0, f.trackEvent)("Watchlist", "Mobile SS", "Select list")
                        },
                        grayStyles: !0
                    }), d.createElement(E.SymbolSearchFeed, {
                        virtualListKey: u || void 0,
                        listWrapRef: m,
                        listRef: c,
                        onTouchMove: function() {
                            r.current ? .blur()
                        },
                        items: p,
                        getItemSize: h
                    }));

                function g(e, t) {
                    const r = t.filter((e => !(0, I.isSeparatorItem)(e)));
                    B().getSnapshotsForAll(r, b), s(e), n(t), c.current ? .scrollTo(0)
                }

                function _(e) {
                    const t = (0, $.getGlobalActiveID)(e);
                    if (!t) return;
                    const n = [...(0, Q.getMarkedLists)(e), ...(0, $.getCustomLists)(e)].filter((e => void 0 !== e && e.symbols.length > 0)).sort(function(e) {
                        return (t, n) => (0, X.isDeletedSymbolsList)(t.id) && t.id !== e ? 1 : (0, X.isDeletedSymbolsList)(t.id) && n.id !== e || t.id === e ? -1 : n.id === e ? 1 : "colored" === t.type && "colored" !== n.type ? -1 : "colored" === n.type && "colored" !== t.type ? 1 : "custom" === t.type && "custom" === n.type ? t.name.localeCompare(n.name) : 0
                    }(t));
                    if (i(n), !n.length) return void r.current ? .focus();
                    const o = n.find((e => e.id === t)),
                        u = void 0 !== o ? o.symbols : [];
                    if (u.length) g(t, u);
                    else {
                        const e = n.find((e => e.symbols.length));
                        e && g(e.id, e.symbols)
                    }
                }
            }
            var re = n(986623),
                oe = n(723786);

            function ue(e) {
                const {
                    mode: t,
                    setMode: n,
                    searchRef: r,
                    searchSpreads: o,
                    selectedSymbolType: u,
                    selectedSearchSource: s,
                    cachedInputValue: a
                } = (0, w.useEnsuredContext)(K.SymbolSearchItemsDialogContext), {
                    resetRecommends: i,
                    updateRecommends: c,
                    listRef: l,
                    searchToken: f,
                    isBrokerChecked: m
                } = (0, w.useEnsuredContext)(oe.SymbolSearchDialogBodyContext);
                return (0, d.useEffect)((() => {
                    void 0 !== f && i && c && ("" !== f.trim() || o ? c(f, u, s) : i(), p())
                }), [f, o, u, s, m]), d.createElement(re.DialogSearch, { ...e,
                    children: void 0,
                    onCancel: "symbolSearch" === t ? function() {
                        r.current && i && (r.current.value = "", r.current.blur(), n("watchlist"), i(), p(), a && a.current && (a.current = ""))
                    } : void 0
                });

                function p() {
                    l ? .current ? .scrollTo(0)
                }
            }
            var se = n(133181);

            function ae(e) {
                const {
                    mode: t,
                    symbolSearchContent: r
                } = (0, w.useEnsuredContext)(K.SymbolSearchItemsDialogContext), {
                    emptyTextClassName: o,
                    symbolSearchState: u
                } = (0, w.useEnsuredContext)(oe.SymbolSearchDialogBodyContext);
                return "resetFilter" === u || "resetTabFilter" === u ? d.createElement(se.SymbolSearchNoResult, { ...e,
                    className: void 0
                }) : d.createElement(se.SymbolSearchNoResult, null, d.createElement("div", {
                    className: o
                }, function() {
                    if ("exchange" === t) return A.t(null, void 0, n(953182));
                    return "" !== r.token.trim() ? A.t(null, void 0, n(476822)) : A.t(null, void 0, n(305064))
                }()))
            }
            var ie = n(776734);
            async function ce(e) {
                const {
                    searchType: t,
                    searchResult: n = "",
                    inputValue: r = ""
                } = e, o = await (0, ie.getTracker)();
                o && o.trackSearchToolbar(t, r, n, function({
                    filterParams: e,
                    action: t,
                    numberInList: n,
                    target: r
                }) {
                    const o = {
                        action: t
                    };
                    void 0 !== r && (o.target = r);
                    void 0 !== n && (o.selected_idx_object = n);
                    e.result_list ? .length && (o.number_of_result_list = e.result_list.length);
                    return Object.keys(e).forEach((t => {
                            "result_list" === t ? e[t] ? .length && (o[t] = e[t]) : o[t] = e[t] ? e[t] : "All"
                        })),
                        JSON.stringify(o)
                }(e))
            }
            var de = n(552623),
                le = n(148547),
                fe = n(993544),
                me = n(398120),
                pe = n(177042),
                he = n(520255);

            function ge(e) {
                const {
                    isSelected: t,
                    existInWatchlist: r,
                    findInWatchlist: o,
                    addToWatchlist: u,
                    removeFromWatchlist: s
                } = e, {
                    selectedAction: a
                } = (0, l.ensureNotNull)((0, d.useContext)(de.SymbolSearchWatchlistContext));
                return d.createElement(d.Fragment, null, r ? d.createElement(d.Fragment, null, d.createElement(le.ListItemButton, {
                    className: p()(he.action, he.removeAction, t && 2 === a && he.selected, "apply-common-tooltip"),
                    onClick: s,
                    icon: fe,
                    title: A.t(null, void 0, n(595888))
                }), d.createElement(le.ListItemButton, {
                    className: p()(he.action, he.targetAction, t && 1 === a && he.selected, "apply-common-tooltip"),
                    onClick: o,
                    icon: pe,
                    title: A.t(null, void 0, n(23653))
                })) : d.createElement(le.ListItemButton, {
                    className: p()(he.action, he.addAction, t && 0 === a && he.selected, "apply-common-tooltip"),
                    onClick: u,
                    icon: me,
                    title: A.t(null, void 0, n(77957))
                }))
            }
            var _e = n(470316),
                ve = n(826939),
                ye = n(920389);
            var Se = n(619027),
                be = n(887208),
                Ee = n(870294);
            const Ce = (0, n(72368).isPlatformMobile)();

            function Te(e) {
                const t = new i.WatchedValue({}),
                    n = (0, s.getSymbolSearchCompleteOverrideFunction)(),
                    {
                        defaultValue: d,
                        showSpreadActions: m,
                        source: p,
                        onSearchComplete: h,
                        trackResultsOptions: g,
                        ..._
                    } = e,
                    v = { ..._,
                        showSpreadActions: m ? ? (0, u.canShowSpreadActions)(),
                        onSymbolFiltersParamsChange: g ? .trackResults ? e => t.setValue(e) : void 0,
                        onSearchComplete: (e, o) => {
                            const u = o ? .symbolType;
                            n(e[0].symbol, e[0].result).then((e => {
                                r.linking.setSymbolAndLogInitiator(e.symbol, "symbol search"), h ? .(e.symbol), (0, f.trackEvent)("New SS", "" === u ? "All" : (0, l.ensureDefined)(u), "Chart"), p && d !== e.symbol && (0, ie.getTracker)().then((t => {
                                    null !== t && t.trackChangeSymbol(e.symbol, p)
                                })), !g ? .trackResults || o ? .isSpread || "options" === u && _.enableOptionsChain || ce({ ...o,
                                    filterParams: t.value(),
                                    searchResult: e.symbol,
                                    searchType: "supercharts",
                                    action: o ? .isKeyboardEvent ? "enter" : "click"
                                })
                            }))
                        },
                        onEmptyResults: g ? .trackResults ? function(e) {
                            ce({
                                inputValue: e,
                                filterParams: t.value(),
                                searchType: (0, l.ensureDefined)(g).emptySearchType,
                                action: "empty_result"
                            })
                        } : void 0
                    };
                Ce && !c.enabled("widget") ? (0, a.showSymbolSearchItemsDialog)({ ...v,
                    initialMode: "watchlist",
                    initialScreen: ne,
                    searchInput: ue,
                    emptyState: ae,
                    fullscreen: !0,
                    dialogWidth: "fixed",
                    autofocus: !o.mobiletouch
                }) : (0, a.showSymbolSearchItemsDialog)({ ...v,
                    defaultValue: d
                })
            }
            const Ie = {
                SymbolSearchWatchlistDialogContentItem: function(e) {
                    const {
                        addToWatchlist: t,
                        removeFromWatchlist: n,
                        findInWatchlist: r,
                        existInWatchlist: u,
                        isSelected: s,
                        fullSymbolName: a,
                        ...i
                    } = e, {
                        onClose: c,
                        searchRef: m,
                        searchSpreads: p
                    } = (0, l.ensureNotNull)((0, d.useContext)(K.SymbolSearchItemsDialogContext)), {
                        setSelectedAction: h,
                        isSpreadOrMultipleMode: g,
                        addAfter: _,
                        clearTargetSymbol: v,
                        highlighted: y,
                        highlight: S
                    } = (0, l.ensureNotNull)((0, d.useContext)(de.SymbolSearchWatchlistContext)), b = g(p, m);
                    return (0, d.useLayoutEffect)((() => {
                        s && h(void 0 !== u ? u ? 2 : 0 : null)
                    }), [s, u]), d.createElement(O.SymbolSearchDialogContentItem, { ...i,
                        fullSymbolName: a,
                        onClick: b ? e.onClick : function(r) {
                            if (void 0 === a) return;
                            if (void 0 === u) return void(0, l.ensureDefined)(e.onClick)(r);
                            u ? (n(ve.WATCHLIST_WIDGET_ID, [a]),
                                C("watchlist remove click", r), _ === a && v()) : ((0, ye.runOrSignInWithPromo)("watchList", {
                                source: "add symbol to watchlist"
                            }, (() => {
                                t(ve.WATCHLIST_WIDGET_ID, [a], _), e.id && S(e.id)
                            })), C("watchlist add click", r));
                            E(r)
                        },
                        isHighlighted: y === e.id,
                        isSelected: s,
                        actions: void 0 === u || b ? void 0 : d.createElement(ge, {
                            isSelected: s,
                            existInWatchlist: u,
                            addToWatchlist: function(n) {
                                if (n.stopPropagation(), void 0 === a) return;
                                (0, ye.runOrSignInWithPromo)("watchList", {
                                    source: "add symbol to watchlist"
                                }, (() => {
                                    t(ve.WATCHLIST_WIDGET_ID, [a], _), e.id && S(e.id)
                                })), E(n), C("watchlist add button", n)
                            },
                            removeFromWatchlist: function(e) {
                                if (e.stopPropagation(), void 0 === a) return;
                                n(ve.WATCHLIST_WIDGET_ID, [a]), E(e), C("watchlist remove button", e), _ === a && v()
                            },
                            findInWatchlist: function(e) {
                                if (e.stopPropagation(), void 0 === a) return;
                                r(ve.WATCHLIST_WIDGET_ID, a), c(), C("watchlist goto button")
                            }
                        })
                    });

                    function E(e) {
                        e && (0, _e.modifiersFromEvent)(e) === _e.Modifiers.Shift ? c() : o.mobiletouch || m.current ? .select()
                    }

                    function C(e, t) {
                        let n = e;
                        t && (0, _e.modifiersFromEvent)(t) === _e.Modifiers.Shift && (n += " shift"), (0, f.trackEvent)("GUI", "SS", n)
                    }
                },
                SymbolSearchWatchlistDialog: function(e) {
                    const {
                        addToWatchlist: t,
                        removeFromWatchlist: n,
                        findInWatchlist: r,
                        ...o
                    } = e, {
                        feedItems: u,
                        searchRef: s,
                        searchSpreads: a,
                        selectedIndex: i,
                        onSubmit: c,
                        setSelectedIndex: f,
                        onClose: m,
                        isMobile: h,
                        isTablet: g,
                        mode: _,
                        setMode: v,
                        symbolSearchState: y
                    } = (0, l.ensureNotNull)((0, d.useContext)(K.SymbolSearchItemsDialogContext)), {
                        selectedAction: S,
                        setSelectedAction: b,
                        isSpreadOrMultipleMode: E,
                        addAfter: C,
                        clearTargetSymbol: T,
                        highlight: I
                    } = (0, l.ensureNotNull)((0, d.useContext)(de.SymbolSearchWatchlistContext)), w = u[i], A = "exchange" === _;
                    return d.createElement(Se.AdaptivePopupDialog, { ...o,
                        className: p()(Ee.dialog, !h && (g ? Ee.tabletDialog : Ee.desktopDialog)),
                        dataName: "watchlist-symbol-search-dialog",
                        onKeyDown: function(e) {
                            if (e.target && e.target !== s.current) return;
                            const t = (0, _e.hashFromEvent)(e);
                            switch (t) {
                                case 13:
                                    return E(a, s) ? void c(!0) : (w ? x(!1) : c(!1), void s.current ? .select());
                                case 13 + _e.Modifiers.Shift:
                                    return E(a, s) ? void c(!0) : void(w ? x(!0) : c(!0));
                                case 27:
                                    return e.preventDefault(), A ? void v("symbolSearch") : void m()
                            }
                            switch ((0, be.mapKeyCodeToDirection)(t)) {
                                case "blockPrev":
                                    if (e.preventDefault(), 0 === i || "good" !== y) return;
                                    if (-1 === i) return void f(0);
                                    f(i - 1);
                                    break;
                                case "blockNext":
                                    if (e.preventDefault(), i === u.length - 1 || "good" !== y) return;
                                    f(i + 1);
                                    break;
                                case "inlinePrev":
                                    if (!w) return;
                                    1 === S && (e.preventDefault(), b(2));
                                    break;
                                case "inlineNext":
                                    if (!w) return;
                                    2 === S && (e.preventDefault(), b(1))
                            }
                        },
                        backdrop: !0,
                        draggable: !1
                    });

                    function x(e) {
                        if (!w || void 0 === w.fullSymbolName) return;
                        const {
                            fullSymbolName: o
                        } = w;
                        switch (S) {
                            case 0:
                                (0, ye.runOrSignInWithPromo)("watchList", {
                                    source: "add symbol to watchlist"
                                }, (() => {
                                    t(ve.WATCHLIST_WIDGET_ID, [o], C), w.id && I(w.id)
                                }));
                                break;
                            case 1:
                                return r(ve.WATCHLIST_WIDGET_ID, o), void m();
                            case 2:
                                n(ve.WATCHLIST_WIDGET_ID, [o]), C === o && T()
                        }
                        e && m()
                    }
                }
            }
        },
        261309: (e, t, n) => {
            "use strict";
            n.d(t, {
                SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE: () => r
            });
            const r = {
                id: "SymbolListRepositoryBackend"
            }
        },
        440498: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                DELETED_SYMBOLS_LIST_ID: () => a,
                DeletedSymbolsList: () => d,
                isDeletedSymbolsList: () => c
            });
            var r = n(49437),
                o = n(738600);
            const u = "deleted_symbols_list",
                s = "is_deleted_symbols_list_active",
                a = "deleted_symbols_list_id",
                i = "There was an error during attempt to set local storage value",
                c = e => e === a;
            class d {
                constructor() {
                    this._logError = (e, t) => {
                        e instanceof Error ? o.logger.logError(e.message) : o.logger.logError(t)
                    }
                }
                createList(e) {
                    this._setList(e)
                }
                removeList() {
                    try {
                        r.TVLocalStorage.removeItem(u)
                    } catch (e) {
                        this._logError(e, "There was an error during local storage item removal")
                    }
                }
                addSymbols(e) {
                    const t = this.getList();
                    if (!t) return;
                    const n = new Set(t.symbols);
                    for (const t of e) n.add(t);
                    const r = Array.from(n);
                    r.length > 100 ? t.symbols = r.reverse().slice(0, 100).reverse() : t.symbols = r, this._setList(t)
                }
                removeSymbols(e) {
                    const t = this.getList();
                    if (!t) return;
                    const n = new Set(t.symbols);
                    for (const t of e) n.delete(t);
                    t.symbols = Array.from(n), this._setList(t)
                }
                replaceSymbols(e) {
                    const t = this.getList();
                    t && (t.symbols = e, this._setList(t))
                }
                getIsActive() {
                    try {
                        return "true" === r.TVLocalStorage.getItem(s)
                    } catch (e) {
                        return this._logError(e, i), !1
                    }
                }
                setIsActive(e) {
                    try {
                        r.TVLocalStorage.setItem(s, String(e))
                    } catch (e) {
                        this._logError(e, i)
                    }
                }
                getList() {
                    try {
                        const e = r.TVLocalStorage.getItem(u);
                        return e ? JSON.parse(e) : null
                    } catch (e) {
                        return this._logError(e, "There was an error during attempt to get local storage value"), null
                    }
                }
                _setList(e) {
                    try {
                        r.TVLocalStorage.setItem(u, JSON.stringify(e))
                    } catch (e) {
                        this._logError(e, i)
                    }
                }
            }
        },
        738600: (e, t, n) => {
            "use strict";
            n.d(t, {
                logger: () => r
            });
            const r = (0, n(735566).getLogger)("Platform.Model.Watchlist")
        },
        306388: (e, t, n) => {
            "use strict";
            n.d(t, {
                initSymbolListService: () => s
            });
            var r = n(564894),
                o = n(83871),
                u = n(931924);

            function s() {
                return Promise.all([Promise.all([n.e(56316), n.e(39090), n.e(18883), n.e(98185), n.e(46195), n.e(92537), n.e(15371), n.e(32937), n.e(67780), n.e(79317), n.e(82321), n.e(90345), n.e(26312), n.e(5483), n.e(25545), n.e(62526), n.e(95268), n.e(80349), n.e(31836), n.e(32106), n.e(54620), n.e(1026)]).then(n.bind(n, 999614)), Promise.all([n.e(56316), n.e(39090), n.e(18883), n.e(98185), n.e(46195), n.e(92537), n.e(15371), n.e(32937), n.e(67780), n.e(79317), n.e(82321), n.e(90345), n.e(26312), n.e(5483), n.e(25545), n.e(62526), n.e(95268), n.e(80349), n.e(31836), n.e(32106), n.e(54620), n.e(1026)]).then(n.bind(n, 38506)), Promise.all([n.e(56316), n.e(39090), n.e(18883), n.e(98185), n.e(46195), n.e(92537), n.e(15371), n.e(32937), n.e(67780), n.e(79317), n.e(82321), n.e(90345), n.e(26312), n.e(5483), n.e(25545), n.e(62526), n.e(95268), n.e(80349), n.e(31836), n.e(32106), n.e(54620), n.e(1026)]).then(n.bind(n, 850935)), Promise.all([n.e(56316), n.e(39090), n.e(18883), n.e(98185), n.e(46195), n.e(92537), n.e(15371), n.e(32937), n.e(67780), n.e(79317), n.e(82321), n.e(90345), n.e(26312), n.e(5483), n.e(25545), n.e(62526), n.e(95268), n.e(80349), n.e(31836), n.e(32106), n.e(54620), n.e(1026)]).then(n.bind(n, 244692)), u.enabled("widget") ? null : Promise.all([n.e(56316), n.e(39090), n.e(18883), n.e(98185), n.e(46195), n.e(92537), n.e(15371), n.e(32937), n.e(67780), n.e(79317), n.e(82321), n.e(90345), n.e(26312), n.e(5483), n.e(25545), n.e(62526), n.e(95268), n.e(80349), n.e(31836), n.e(32106), n.e(54620), n.e(1026)]).then(n.bind(n, 216752))]).then((([e, t, n, u, s]) => {
                    if ((0, r.hasService)(o.SYMBOL_LIST_SERVICE)) return (0, r.service)(o.SYMBOL_LIST_SERVICE);
                    const {
                        store: a,
                        runner: i
                    } = e.configureStore(), c = i.run(t.symbolListRepositorySaga);
                    (0, r.registerService)(o.SYMBOL_LIST_SERVICE, {
                        store: a,
                        runner: i,
                        actions: {
                            addSymbols: u.addSymbolsThunk,
                            initWidget: n.initWidget,
                            saveListAs: u.saveListAsThunk,
                            createNewWatchList: u.userCreateWatchlistThunk
                        },
                        task: c
                    });
                    const d = (0, r.service)(o.SYMBOL_LIST_SERVICE);
                    return null !== s && s.getCustomSymbolListSynchronizationServiceInstance(d), d
                }))
            }
        },
        826939: (e, t, n) => {
            "use strict";
            n.d(t, {
                WATCHLIST_WIDGET_ID: () => r
            });
            const r = "watchlist-widget"
        },
        552623: (e, t, n) => {
            "use strict";
            n.d(t, {
                SymbolSearchWatchlistContext: () => r
            });
            const r = n(50959).createContext(null)
        },
        837657: (e, t, n) => {
            "use strict";
            n.d(t, {
                isSeparatorItem: () => o
            });
            var r = n(173777);

            function o(e) {
                return (0, r.isSeparatorItem)(e)
            }
        },
        795394: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                resolveSymbolName: () => c,
                resolveSymbolNameForAll: () => d,
                resolveSymbolNameForAllDistinct: () => l,
                snapshoter: () => a
            });
            var r = n(862170),
                o = n(675128),
                u = n(837657);
            const s = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol"]),
                a = (0, o.lazyValue)((() => new r.QuoteSessionSnapshoter({
                    name: "basic-symbol-quotes",
                    fields: [...s]
                }))),
                i = new Set(["pro_name"]);
            async function c(e) {
                return (0,
                    u.isSeparatorItem)(e) ? e : a().getSnapshot(e, i).then((e => "error" === e.status ? e.symbolname : e.values.pro_name))
            }

            function d(e) {
                return Promise.all(e.map(c))
            }

            function l(e) {
                return d(e).then((e => [...new Set(e)]))
            }
        },
        920389: (e, t, n) => {
            "use strict";
            n.d(t, {
                runOrSignIn: () => s,
                runOrSignInWithPromo: () => a
            });
            var r = n(931924),
                o = n(810978);
            const u = r.enabled("widget");

            function s(e, t) {
                u ? e() : window.runOrSignIn(e, t)
            }

            function a(e, t, n) {
                u ? n() : (0, o.runOrSigninWithFeature)(n, { ...t,
                    feature: e
                })
            }
        },
        889267: (e, t, n) => {
            "use strict";
            n.d(t, {
                factorOutBraces: () => m,
                getTokenAtPos: () => f,
                isBinaryOperator: () => d,
                isSpread: () => l,
                parseToken: () => h,
                shortName: () => p,
                symbolTokenEscapeRe: () => s,
                tokenize: () => c
            });
            var r = n(173777),
                o = n(125226);
            const u = /(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF])(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&])*|'.+?'/,
                s = /[+\-/*]/,
                a = (e = (0, o.isFeatureEnabled)("allow_trailing_whitespace_in_number_token")) => ({
                    number: e ? /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))(?:\s*(?=\s*$))?|\.\d+(?:\s*(?=\s*$))?/ : /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                    incompleteNumber: /\./,
                    symbol: u,
                    incompleteSymbol: /'[^']*/,
                    separatorPrefix: r.SEPARATOR_PREFIX,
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
                i = (e = a()) => new RegExp(Object.values(e).map((e => {
                    return null === e ? "" : `(${"string"==typeof e?(t=e,t.replace(/[\^$()[\]{}*+?|\\]/g,"\\$&")):e.source})`;
                    var t
                })).filter((e => "" !== e)).concat(".").join("|"), "g");

            function c(e, t = a()) {
                if (!e) return [];
                const n = [],
                    r = Object.keys(t);
                let o;
                const u = i(t);
                for (; o = u.exec(e);) {
                    let e = !1;
                    for (let t = r.length; t--;)
                        if (o[t + 1]) {
                            r[t] && n.push({
                                value: o[t + 1],
                                type: r[t],
                                precedence: 0,
                                offset: o.index
                            }), e = !0;
                            break
                        }
                    e || n.push({
                        value: o[0],
                        type: "unparsed",
                        precedence: 0,
                        offset: o.index
                    })
                }
                return n
            }

            function d(e) {
                return "plus" === e || "minus" === e || "multiply" === e || "divide" === e || "power" === e
            }

            function l(e) {
                return e.length > 1 && e.some((e => d(e.type)))
            }

            function f(e, t) {
                for (let n = 0; n < e.length; n++) {
                    const r = e[n],
                        o = "symbol" === r.type || "incompleteSymbol" === r.type || "number" === r.type;
                    if (r.offset <= t && t <= r.offset + r.value.length && o) return r
                }
                return null
            }

            function m(e) {
                e = function(e) {
                    const t = [];
                    for (const n of e) "whitespace" !== n.type && t.push(n);
                    return t
                }(e);
                const t = [],
                    n = [];
                let r;
                for (let o = 0; o < e.length; o++) {
                    const u = e[o];
                    switch (u.type) {
                        case "plus":
                        case "minus":
                        case "multiply":
                        case "divide":
                        case "power":
                            n.length && n[n.length - 1].minPrecedence > u.precedence && (n[n.length - 1].minPrecedence = u.precedence);
                            break;
                        case "openBrace":
                            r = {
                                minPrecedence: 1 / 0,
                                openBraceIndex: o
                            }, n.push(r);
                            break;
                        case "closeBrace":
                            {
                                if (r = n.pop(), !r) break;
                                const u = e[r.openBraceIndex - 1],
                                    s = e[o + 1],
                                    a = u && ("plus" === u.type || "multiply" === u.type);
                                (!d(s ? .type) || s ? .precedence <= r.minPrecedence) && (!d(u ? .type) || u ? .precedence < r ? .minPrecedence || u ? .precedence === r ? .minPrecedence && a) && (t.unshift(r.openBraceIndex), t.push(o), n.length && n[n.length - 1].minPrecedence > r.minPrecedence && (n[n.length - 1].minPrecedence = r.minPrecedence))
                            }
                    }
                }
                for (let n = t.length; n--;) e.splice(t[n], 1);
                return e
            }

            function p(e) {
                return m(c(e)).reduce(((e, t) => {
                    if ("symbol" !== t.type) return e + t.value;
                    const [, n] = h(t);
                    return n ? e + n : e
                }), "")
            }

            function h(e) {
                const t = /^'?(?:([A-Z0-9_]+):)?(.*?)'?$/i.exec(e.value);
                return null === t ? [void 0, void 0] : [t[1], t[2]]
            }
        },
        607546: (e, t, n) => {
            "use strict";
            n.d(t, {
                getLogoUrlsHook: () => r.getLogoUrlsHook,
                removeUsdFromCryptoPairLogos: () => r.removeUsdFromCryptoPairLogos,
                resolveLogoUrls: () => r.resolveLogoUrls
            });
            var r = n(526639)
        },
        439378: (e, t, n) => {
            "use strict";
            n.d(t, {
                getBlockStyleClasses: () => r.getBlockStyleClasses,
                getLogoStyleClasses: () => r.getLogoStyleClasses
            });
            var r = n(115078)
        },
        526639: (e, t, n) => {
            "use strict";
            n.d(t, {
                getLogoUrlsHook: () => s,
                removeUsdFromCryptoPairLogos: () => a,
                resolveLogoUrls: () => u
            });
            var r = n(849204);
            const o = (0, r.getLogoUrlResolver)();

            function u(e, t = r.LogoSize.Medium) {
                const n = e.logoid,
                    u = e["base-currency-logoid"],
                    s = e["currency-logoid"],
                    a = n && o.getSymbolLogoUrl(n, t);
                if (a) return [a];
                const i = u && o.getSymbolLogoUrl(u, t),
                    c = s && o.getSymbolLogoUrl(s, t);
                return i && c ? [i, c] : i ? [i] : c ? [c] : []
            }

            function s(e, t) {
                let n = !1;
                return (r, o, s) => {
                    const i = r["currency-logoid"] && r["base-currency-logoid"];
                    if (!n && (r.logoid || i || s)) {
                        n = !0;
                        const o = a(u({
                            logoid: r.logoid,
                            "base-currency-logoid": r["base-currency-logoid"],
                            "currency-logoid": r["currency-logoid"]
                        }, t));
                        e(o)
                    }
                }
            }

            function a(e) {
                return 2 !== e.length ? e : function(e) {
                    return e.some((e => i(e)))
                }(e) && ! function(e) {
                    return e.some((e => e.includes("country") && !i(e)))
                }(e) ? e.filter((e => !i(e))) : e
            }

            function i(e) {
                return e.includes("country/US")
            }
        },
        783036: (e, t, n) => {
            "use strict";
            n.d(t, {
                getStyleClasses: () => r.getStyleClasses
            });
            var r = n(842060)
        },
        127500: (e, t, n) => {
            "use strict";
            n.d(t, {
                getPopupMenuPosition: () => s,
                useGetPopupMenuPosition: () => a
            });
            var r = n(50959),
                o = n(650151);
            const u = {
                x: 0,
                y: 0
            };

            function s(e, t, {
                x: n = u.x,
                y: r = u.y
            } = u) {
                const s = (0, o.ensureNotNull)(e).getBoundingClientRect(),
                    a = {
                        x: s.left + n,
                        y: s.top + s.height + r,
                        indentFromWindow: {
                            top: 4,
                            bottom: 4,
                            left: 4,
                            right: 4
                        }
                    };
                return t && (a.overrideWidth = s.width), a
            }

            function a(e, t, n) {
                return (0, r.useCallback)((() => s(e.current, t, n)), [e, t])
            }
        },
        847139: (e, t, n) => {
            "use strict";
            n.d(t, {
                EMPTY_EMOJI: () => r
            });
            const r = ""
        },
        91160: (e, t, n) => {
            "use strict";
            n.d(t, {
                emojiGroups: () => O,
                isSupportedEmoji: () => x,
                localeCompareEmojiTitles: () => L,
                removeUnavailableEmoji: () => A,
                separateEmoji: () => N
            });
            var r = n(50959),
                o = n(444372),
                u = n(927301),
                s = n(650151),
                a = n(566818),
                i = n(537603),
                c = n(232386),
                d = n(301759),
                l = n(405474),
                f = n(192177),
                m = n(983137),
                p = n(686209),
                h = n(714082),
                g = n(93826);
            const _ = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠️", "👽", "👾", "🤖", "🎃", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "👋", "🤚", "🖐", "✋", "🖖", "👌", "🤏", "✌️", "🤞", "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "👍", "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "👐", "🤲", "🤝", "🙏", "✍️", "💅", "🤳", "💪", "🦾", "🦵", "🦿", "🦶", "👂", "🦻", "👃", "🧠", "🦷", "🦴", "👀", "👁", "👅", "👄", "💋", "🩸", "👶", "🧒", "👦", "👧", "🧑", "👱", "👨", "🧔", "👨‍🦰", "👨‍🦱", "👨‍🦳", "👨‍🦲", "👩", "👩‍🦰", "🧑‍🦰", "👩‍🦱", "🧑‍🦱", "👩‍🦳", "🧑‍🦳", "👩‍🦲", "🧑‍🦲", "👱‍♀️", "👱‍♂️", "🧓", "👴", "👵", "🙍", "🙍‍♂️", "🙍‍♀️", "🙎", "🙎‍♂️", "🙎‍♀️", "🙅", "🙅‍♂️", "🙅‍♀️", "🙆", "🙆‍♂️", "🙆‍♀️", "💁", "💁‍♂️", "💁‍♀️", "🙋", "🙋‍♂️", "🙋‍♀️", "🧏", "🧏‍♂️", "🧏‍♀️", "🙇", "🙇‍♂️", "🙇‍♀️", "🤦", "🤦‍♂️", "🤦‍♀️", "🤷", "🤷‍♂️", "🤷‍♀️", "🧑‍⚕️", "👨‍⚕️", "👩‍⚕️", "🧑‍🎓", "👨‍🎓", "👩‍🎓", "🧑‍🏫", "👨‍🏫", "👩‍🏫", "🧑‍⚖️", "👨‍⚖️", "👩‍⚖️", "🧑‍🌾", "👨‍🌾", "👩‍🌾", "🧑‍🍳", "👨‍🍳", "👩‍🍳", "🧑‍🔧", "👨‍🔧", "👩‍🔧", "🧑‍🏭", "👨‍🏭", "👩‍🏭", "🧑‍💼", "👨‍💼", "👩‍💼", "🧑‍🔬", "👨‍🔬", "👩‍🔬", "🧑‍💻", "👨‍💻", "👩‍💻", "🧑‍🎤", "👨‍🎤", "👩‍🎤", "🧑‍🎨", "👨‍🎨", "👩‍🎨", "🧑‍✈️", "👨‍✈️", "👩‍✈️", "🧑‍🚀", "👨‍🚀", "👩‍🚀", "🧑‍🚒", "👨‍🚒", "👩‍🚒", "👮", "👮‍♂️", "👮‍♀️", "🕵", "🕵️‍♂️", "🕵️‍♀️", "💂", "💂‍♂️", "💂‍♀️", "👷", "👷‍♂️", "👷‍♀️", "🤴", "👸", "👳", "👳‍♂️", "👳‍♀️", "👲", "🧕", "🤵", "👰", "🤰", "🤱", "👼", "🎅", "🤶", "🦸", "🦸‍♂️", "🦸‍♀️", "🦹", "🦹‍♂️", "🦹‍♀️", "🧙", "🧙‍♂️", "🧙‍♀️", "🧚", "🧚‍♂️", "🧚‍♀️", "🧛", "🧛‍♂️", "🧛‍♀️", "🧜", "🧜‍♂️", "🧜‍♀️", "🧝", "🧝‍♂️", "🧝‍♀️", "🧞", "🧞‍♂️", "🧞‍♀️", "🧟", "🧟‍♂️", "🧟‍♀️", "💆", "💆‍♂️", "💆‍♀️", "💇", "💇‍♂️", "💇‍♀️", "🚶", "🚶‍♂️", "🚶‍♀️", "🧍", "🧍‍♂️", "🧍‍♀️", "🧎", "🧎‍♂️", "🧎‍♀️", "🧑‍🦯", "👨‍🦯", "👩‍🦯", "🧑‍🦼", "👨‍🦼", "👩‍🦼", "🧑‍🦽", "👨‍🦽", "👩‍🦽", "🏃", "🏃‍♂️", "🏃‍♀️", "💃", "🕺", "🕴", "👯", "👯‍♂️", "👯‍♀️", "🧖", "🧖‍♂️", "🧖‍♀️", "🧑‍🤝‍🧑", "👭", "👫", "👬", "💏", "👨‍❤️‍💋‍👨", "👩‍❤️‍💋‍👩", "💑", "👨‍❤️‍👨", "👩‍❤️‍👩", "👪", "👨‍👩‍👦", "👨‍👩‍👧", "👨‍👩‍👧‍👦", "👨‍👩‍👦‍👦", "👨‍👩‍👧‍👧", "👨‍👨‍👦", "👨‍👨‍👧", "👨‍👨‍👧‍👦", "👨‍👨‍👦‍👦", "👨‍👨‍👧‍👧", "👩‍👩‍👦", "👩‍👩‍👧", "👩‍👩‍👧‍👦", "👩‍👩‍👦‍👦", "👩‍👩‍👧‍👧", "👨‍👦", "👨‍👦‍👦", "👨‍👧", "👨‍👧‍👦", "👨‍👧‍👧", "👩‍👦", "👩‍👦‍👦", "👩‍👧", "👩‍👧‍👦", "👩‍👧‍👧", "🗣", "👤", "👥", "👣"],
                v = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐽", "🐸", "🐵", "🙈", "🙉", "🙊", "🐒", "🐔", "🐧", "🐦", "🐤", "🐣", "🐥", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝", "🐛", "🦋", "🐌", "🐞", "🐜", "🦟", "🦗", "🕷", "🕸", "🦂", "🐢", "🐍", "🦎", "🦖", "🦕", "🐙", "🦑", "🦐", "🦞", "🦀", "🐡", "🐠", "🐟", "🐬", "🐳", "🐋", "🦈", "🐊", "🐅", "🐆", "🦓", "🦍", "🦧", "🐘", "🦛", "🦏", "🐪", "🐫", "🦒", "🦘", "🐃", "🐂", "🐄", "🐎", "🐖", "🐏", "🐑", "🦙", "🐐", "🦌", "🐕", "🐩", "🦮", "🐕‍🦺", "🐈", "🐓", "🦃", "🦚", "🦜", "🦢", "🦩", "🕊", "🐇", "🦝", "🦨", "🦡", "🦦", "🦥", "🐁", "🐀", "🐿", "🦔", "🐾", "🐉", "🐲", "🌵", "🎄", "🌲", "🌳", "🌴", "🌱", "🌿", "☘️", "🍀", "🎍", "🎋", "🍃", "🍂", "🍁", "🍄", "🐚", "🌾", "💐", "🌷", "🌹", "🥀", "🌺", "🌸", "🌼", "🌻", "🌞", "🌝", "🌛", "🌜", "🌚", "🌕", "🌖", "🌗", "🌘", "🌑", "🌒", "🌓", "🌔", "🌙", "🌎", "🌍", "🌏", "🪐", "💫", "⭐️", "🌟", "✨", "⚡️", "☄️", "💥", "🔥", "🌪", "🌈", "☀️", "🌤", "⛅️", "🌥", "☁️", "🌦", "🌧", "⛈", "🌩", "🌨", "❄️", "☃️", "⛄️", "🌬", "💨", "💧", "💦", "☔️", "🌊", "🌫"],
                y = ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🍈", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🍆", "🥑", "🥦", "🥬", "🥒", "🌶", "🌽", "🥕", "🧄", "🧅", "🥔", "🍠", "🥐", "🥯", "🍞", "🥖", "🥨", "🧀", "🥚", "🍳", "🧈", "🥞", "🧇", "🥓", "🥩", "🍗", "🍖", "🌭", "🍔", "🍟", "🍕", "🥪", "🥙", "🧆", "🌮", "🌯", "🥗", "🥘", "🥫", "🍝", "🍜", "🍲", "🍛", "🍣", "🍱", "🥟", "🦪", "🍤", "🍙", "🍚", "🍘", "🍥", "🥠", "🥮", "🍢", "🍡", "🍧", "🍨", "🍦", "🥧", "🧁", "🍰", "🎂", "🍮", "🍭", "🍬", "🍫", "🍿", "🍩", "🍪", "🌰", "🥜", "🍯", "🥛", "🍼", "☕️", "🍵", "🧃", "🥤", "🍶", "🍺", "🍻", "🥂", "🍷", "🥃", "🍸", "🍹", "🧉", "🍾", "🧊", "🥄", "🍴", "🍽", "🥣", "🥡", "🥢", "🧂"],
                S = ["⚽️", "🏀", "🏈", "⚾️", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🪀", "🏓", "🏸", "🏒", "🏑", "🥍", "🏏", "🥅", "⛳️", "🪁", "🏹", "🎣", "🤿", "🥊", "🥋", "🎽", "🛹", "🛷", "⛸", "🥌", "🎿", "⛷", "🏂", "🪂", "🏋️", "🏋️‍♂️", "🏋️‍♀️", "🤼", "🤼‍♂️", "🤼‍♀️", "🤸‍♀️", "🤸", "🤸‍♂️", "⛹️", "⛹️‍♂️", "⛹️‍♀️", "🤺", "🤾", "🤾‍♂️", "🤾‍♀️", "🏌️", "🏌️‍♂️", "🏌️‍♀️", "🏇", "🧘", "🧘‍♂️", "🧘‍♀️", "🏄", "🏄‍♂️", "🏄‍♀️", "🏊", "🏊‍♂️", "🏊‍♀️", "🤽", "🤽‍♂️", "🤽‍♀️", "🚣", "🚣‍♂️", "🚣‍♀️", "🧗", "🧗‍♂️", "🧗‍♀️", "🚵", "🚵‍♂️", "🚵‍♀️", "🚴", "🚴‍♂️", "🚴‍♀️", "🏆", "🥇", "🥈", "🥉", "🏅", "🎖", "🏵", "🎗", "🎫", "🎟", "🎪", "🤹", "🤹‍♂️", "🤹‍♀️", "🎭", "🎨", "🎬", "🎤", "🎧", "🎼", "🎹", "🥁", "🎷", "🎺", "🎸", "🪕", "🎻", "🎲", "🎯", "🎳", "🎮", "🎰", "🧩"],
                b = ["🚗", "🚕", "🚙", "🚌", "🚎", "🏎", "🚓", "🚑", "🚒", "🚐", "🚚", "🚛", "🚜", "🦯", "🦽", "🦼", "🛴", "🚲", "🛵", "🏍", "🛺", "🚨", "🚔", "🚍", "🚘", "🚖", "🚡", "🚠", "🚟", "🚃", "🚋", "🚞", "🚝", "🚄", "🚅", "🚈", "🚂", "🚆", "🚇", "🚊", "🚉", "✈️", "🛫", "🛬", "🛩", "💺", "🛰", "🚀", "🛸", "🚁", "🛶", "⛵️", "🚤", "🛥", "🛳", "⛴", "🚢", "⚓️", "⛽️", "🚧", "🚦", "🚥", "🚏", "🗺", "🗿", "🗽", "🗼", "🏰", "🏯", "🏟", "🎡", "🎢", "🎠", "⛲️", "⛱", "🏖", "🏝", "🏜", "🌋", "⛰", "🏔", "🗻", "🏕", "⛺️", "🏠", "🏡", "🏘", "🏚", "🏗", "🏭", "🏢", "🏬", "🏣", "🏤", "🏥", "🏦", "🏨", "🏪", "🏫", "🏩", "💒", "🏛", "⛪️", "🕌", "🕍", "🛕", "🕋", "⛩", "🛤", "🛣", "🗾", "🎑", "🏞", "🌅", "🌄", "🌠", "🎇", "🎆", "🌇", "🌆", "🏙", "🌃", "🌌", "🌉", "🌁"],
                E = ["⌚️", "📱", "📲", "💻", "⌨️", "🖥", "🖨", "🖱", "🖲", "🕹", "🗜", "💽", "💾", "💿", "📀", "📼", "📷", "📸", "📹", "🎥", "📽", "🎞", "📞", "☎️", "📟", "📠", "📺", "📻", "🎙", "🎚", "🎛", "🧭", "⏱", "⏲", "⏰", "🕰", "⌛️", "⏳", "📡", "🔋", "🔌", "💡", "🔦", "🕯", "🪔", "🧯", "🛢", "💸", "💵", "💴", "💶", "💷", "💰", "💳", "💎", "⚖️", "🧰", "🔧", "🔨", "⚒", "🛠", "⛏", "🔩", "⚙️", "🧱", "⛓", "🧲", "🔫", "💣", "🧨", "🪓", "🔪", "🗡", "⚔️", "🛡", "🚬", "⚰️", "⚱️", "🏺", "🔮", "📿", "🧿", "💈", "⚗️", "🔭", "🔬", "🕳", "🩹", "🩺", "💊", "💉", "🧬", "🦠", "🧫", "🧪", "🌡", "🧹", "🧺", "🧻", "🚽", "🚰", "🚿", "🛁", "🛀", "🧼", "🪒", "🧽", "🧴", "🛎", "🔑", "🗝", "🚪", "🪑", "🛋", "🛏", "🛌", "🧸", "🖼", "🛍", "🛒", "🎁", "🎈", "🎏", "🎀", "🎊", "🎉", "🎎", "🏮", "🎐", "🧧", "✉️", "📩", "📨", "📧", "💌", "📥", "📤", "📦", "🏷", "📪", "📫", "📬", "📭", "📮", "📯", "📜", "📃", "📄", "📑", "🧾", "📊", "📈", "📉", "🗒", "🗓", "📆", "📅", "🗑", "📇", "🗃", "🗳", "🗄", "📋", "📁", "📂", "🗂", "🗞", "📰", "📓", "📔", "📒", "📕", "📗", "📘", "📙", "📚", "📖", "🔖", "🧷", "🔗", "📎", "🖇", "📐", "📏", "🧮", "📌", "📍", "✂️", "🖊", "🖋", "✒️", "🖌", "🖍", "📝", "✏️", "🔍", "🔎", "🔏", "🔐", "🔒", "🔓", "🧳", "🌂", "☂️", "🧵", "🧶", "👓", "🕶", "🥽", "🥼", "🦺", "👔", "👕", "👖", "🧣", "🧤", "🧥", "🧦", "👗", "👘", "🥻", "🩱", "🩲", "🩳", "👙", "👚", "👛", "👜", "👝", "🎒", "👞", "👟", "🥾", "🥿", "👠", "👡", "🩰", "👢", "👑", "👒", "🎩", "🎓", "🧢", "⛑", "💄", "💍", "💼"],
                C = ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💟", "☮️", "✝️", "☪️", "🕉", "☸️", "✡️", "🔯", "🕎", "☯️", "☦️", "🛐", "⛎", "♈️", "♉️", "♊️", "♋️", "♌️", "♍️", "♎️", "♏️", "♐️", "♑️", "♒️", "♓️", "🆔", "⚛️", "🉑", "☢️", "☣️", "📴", "📳", "🈶", "🈚️", "🈸", "🈺", "🈷️", "✴️", "🆚", "💮", "🉐", "㊙️", "㊗️", "🈴", "🈵", "🈹", "🈲", "🅰️", "🅱️", "🆎", "🆑", "🅾️", "🆘", "❌", "⭕️", "🛑", "⛔️", "📛", "🚫", "💯", "💢", "♨️", "🚷", "🚯", "🚳", "🚱", "🔞", "📵", "🚭", "❗️", "❕", "❓", "❔", "‼️", "⁉️", "🔅", "🔆", "〽️", "⚠️", "🚸", "🔱", "⚜️", "🔰", "♻️", "✅", "🈯️", "💹", "❇️", "✳️", "❎", "🌐", "💠", "Ⓜ️", "🌀", "💤", "🏧", "🚾", "♿️", "🅿️", "🈳", "🈂️", "🛂", "🛃", "🛄", "🛅", "🚹", "🚺", "🚼", "🚻", "🚮", "🎦", "📶", "🈁", "🔣", "ℹ️", "🔤", "🔡", "🔠", "🆖", "🆗", "🆙", "🆒", "🆕", "🆓", "0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟", "🔢", "#️⃣", "*️⃣", "⏏️", "▶️", "⏸", "⏯", "⏹", "⏺", "⏭", "⏮", "⏩", "⏪", "⏫", "⏬", "◀️", "🔼", "🔽", "➡️", "⬅️", "⬆️", "⬇️", "↗️", "↘️", "↙️", "↖️", "↕️", "↔️", "↪️", "↩️", "⤴️", "⤵️", "🔀", "🔁", "🔂", "🔄", "🔃", "🎵", "🎶", "➕", "➖", "➗", "✖️", "♾", "💲", "💱", "™️", "©️", "®️", "〰️", "➰", "➿", "🔚", "🔙", "🔛", "🔝", "🔜", "✔️", "☑️", "🔘", "🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "⚫️", "⚪️", "🟤", "🔺", "🔻", "🔸", "🔹", "🔶", "🔷", "🔳", "🔲", "▪️", "▫️", "◾️", "◽️", "◼️", "◻️", "🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "⬛️", "⬜️", "🟫", "🔈", "🔇", "🔉", "🔊", "🔔", "🔕", "📣", "📢", "👁‍🗨", "💬", "💭", "🗯", "♠️", "♣️", "♥️", "♦️", "🃏", "🎴", "🀄️", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚", "🕛", "🕜", "🕝", "🕞", "🕟", "🕠", "🕡", "🕢", "🕣", "🕤", "🕥", "🕦", "🕧"],
                T = ["🏳️", "🏴", "🏁", "🚩", "🏳️‍🌈", "🏴‍☠️", "🇦🇫", "🇦🇽", "🇦🇱", "🇩🇿", "🇦🇸", "🇦🇩", "🇦🇴", "🇦🇮", "🇦🇶", "🇦🇬", "🇦🇷", "🇦🇲", "🇦🇼", "🇦🇺", "🇦🇹", "🇦🇿", "🇧🇸", "🇧🇭", "🇧🇩", "🇧🇧", "🇧🇾", "🇧🇪", "🇧🇿", "🇧🇯", "🇧🇲", "🇧🇹", "🇧🇴", "🇧🇦", "🇧🇼", "🇧🇷", "🇮🇴", "🇻🇬", "🇧🇳", "🇧🇬", "🇧🇫", "🇧🇮", "🇰🇭", "🇨🇲", "🇨🇦", "🇮🇨", "🇨🇻", "🇧🇶", "🇰🇾", "🇨🇫", "🇹🇩", "🇨🇱", "🇨🇳", "🇨🇽", "🇨🇨", "🇨🇴", "🇰🇲", "🇨🇬", "🇨🇩", "🇨🇰", "🇨🇷", "🇨🇮", "🇭🇷", "🇨🇺", "🇨🇼", "🇨🇾", "🇨🇿", "🇩🇰", "🇩🇯", "🇩🇲", "🇩🇴", "🇪🇨", "🇪🇬", "🇸🇻", "🇬🇶", "🇪🇷", "🇪🇪", "🇪🇹", "🇪🇺", "🇫🇰", "🇫🇴", "🇫🇯", "🇫🇮", "🇫🇷", "🇬🇫", "🇵🇫", "🇹🇫", "🇬🇦", "🇬🇲", "🇬🇪", "🇩🇪", "🇬🇭", "🇬🇮", "🇬🇷", "🇬🇱", "🇬🇩", "🇬🇵", "🇬🇺", "🇬🇹", "🇬🇬", "🇬🇳", "🇬🇼", "🇬🇾", "🇭🇹", "🇭🇳", "🇭🇰", "🇭🇺", "🇮🇸", "🇮🇳", "🇮🇩", "🇮🇷", "🇮🇶", "🇮🇪", "🇮🇲", "🇮🇱", "🇮🇹", "🇯🇲", "🇯🇵", "🎌", "🇯🇪", "🇯🇴", "🇰🇿", "🇰🇪", "🇰🇮", "🇽🇰", "🇰🇼", "🇰🇬", "🇱🇦", "🇱🇻", "🇱🇧", "🇱🇸", "🇱🇷", "🇱🇾", "🇱🇮", "🇱🇹", "🇱🇺", "🇲🇴", "🇲🇰", "🇲🇬", "🇲🇼", "🇲🇾", "🇲🇻", "🇲🇱", "🇲🇹", "🇲🇭", "🇲🇶", "🇲🇷", "🇲🇺", "🇾🇹", "🇲🇽", "🇫🇲", "🇲🇩", "🇲🇨", "🇲🇳", "🇲🇪", "🇲🇸", "🇲🇦", "🇲🇿", "🇲🇲", "🇳🇦", "🇳🇷", "🇳🇵", "🇳🇱", "🇳🇨", "🇳🇿", "🇳🇮", "🇳🇪", "🇳🇬", "🇳🇺", "🇳🇫", "🇰🇵", "🇲🇵", "🇳🇴", "🇴🇲", "🇵🇰", "🇵🇼", "🇵🇸", "🇵🇦", "🇵🇬", "🇵🇾", "🇵🇪", "🇵🇭", "🇵🇳", "🇵🇱", "🇵🇹", "🇵🇷", "🇶🇦", "🇷🇪", "🇷🇴", "🇷🇺", "🇷🇼", "🇼🇸", "🇸🇲", "🇸🇦", "🇸🇳", "🇷🇸", "🇸🇨", "🇸🇱", "🇸🇬", "🇸🇽", "🇸🇰", "🇸🇮", "🇬🇸", "🇸🇧", "🇸🇴", "🇿🇦", "🇰🇷", "🇸🇸", "🇪🇸", "🇱🇰", "🇧🇱", "🇸🇭", "🇰🇳", "🇱🇨", "🇵🇲", "🇻🇨", "🇸🇩", "🇸🇷", "🇸🇿", "🇸🇪", "🇨🇭", "🇸🇾", "🇹🇼", "🇹🇯", "🇹🇿", "🇹🇭", "🇹🇱", "🇹🇬", "🇹🇰", "🇹🇴", "🇹🇹", "🇹🇳", "🇹🇷", "🇹🇲", "🇹🇨", "🇹🇻", "🇻🇮", "🇺🇬", "🇺🇦", "🇦🇪", "🇬🇧", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "🏴󠁧󠁢󠁷󠁬󠁳󠁿", "🇺🇳", "🇺🇸", "🇺🇾", "🇺🇿", "🇻🇺", "🇻🇦", "🇻🇪", "🇻🇳", "🇼🇫", "🇪🇭", "🇾🇪", "🇿🇲", "🇿🇼"],
                I = [..._, ...v, ...y, ...S, ...b, ...E, ...C, ...T],
                w = new Set(I);

            function A(e) {
                return e.filter((e => w.has(e)))
            }

            function x(e) {
                return w.has(e)
            }

            function N(e) {
                const t = (0, u.getFirstSegmentOrCodePointString)(e),
                    n = null !== t && x(t) ? t : "";
                return {
                    emoji: n,
                    emojiLessString: e.replace(n, "")
                }
            }

            function L(e, t, ...n) {
                const r = N((0, s.ensureNotNull)(e)).emojiLessString.trim(),
                    o = N((0, s.ensureNotNull)(t)).emojiLessString.trim();
                return r.localeCompare(o, ...n) || e.localeCompare(t, ...n)
            }
            const O = () => [{
                title: o.t(null, {
                    context: "emoji_group"
                }, n(188906)),
                emojis: [],
                content: r.createElement(a.IconItem, {
                    icon: i
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(843438)),
                emojis: _,
                content: r.createElement(a.IconItem, {
                    icon: c
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(653288)),
                emojis: v,
                content: r.createElement(a.IconItem, {
                    icon: d
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(590678)),
                emojis: y,
                content: r.createElement(a.IconItem, {
                    icon: l
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(821311)),
                emojis: S,
                content: r.createElement(a.IconItem, {
                    icon: f
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(628562)),
                emojis: b,
                content: r.createElement(a.IconItem, {
                    icon: m
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(998355)),
                emojis: E,
                content: r.createElement(a.IconItem, {
                    icon: p
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(140457)),
                emojis: C,
                content: r.createElement(a.IconItem, {
                    icon: h
                })
            }, {
                title: o.t(null, {
                    context: "emoji_group"
                }, n(506715)),
                emojis: T,
                content: r.createElement(a.IconItem, {
                    icon: g
                })
            }]
        },
        182251: (e, t, n) => {
            "use strict";
            n.d(t, {
                EmojiItem: () => f
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(79205),
                a = n(444372),
                i = n(787540),
                c = n(847139),
                d = n(481212),
                l = n(706138);

            function f(e) {
                const {
                    emoji: t,
                    className: o
                } = e;
                if (t === c.EMPTY_EMOJI) return r.createElement(s.Icon, {
                    className: u()(o, d.clearButton, "apply-common-tooltip"),
                    icon: l,
                    title: a.t(null, void 0, n(647550))
                });
                const f = (0, i.getTwemojiUrl)(t, "png");
                return r.createElement("img", {
                    className: u()(o, d.emoji),
                    src: f,
                    decoding: "async",
                    width: "24",
                    height: "24",
                    alt: "",
                    draggable: !1,
                    onContextMenu: function(e) {
                        if (e.target instanceof Element && e.target.closest("a")) return;
                        e.preventDefault()
                    }
                })
            }
        },
        566818: (e, t, n) => {
            "use strict";
            n.d(t, {
                IconItem: () => i
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(79205),
                a = n(496780);

            function i(e) {
                return r.createElement("div", {
                    className: u()(a.wrapper, e.className)
                }, r.createElement(s.Icon, {
                    icon: e.icon
                }))
            }
        },
        220274: (e, t, n) => {
            "use strict";
            n.d(t, {
                LeadingEmojiText: () => a
            });
            var r = n(50959),
                o = n(641078),
                u = n(182251),
                s = n(59181);

            function a(e) {
                const {
                    text: t,
                    textRender: n,
                    firstSegmentOnly: a = !1,
                    spaceAfterEmoji: i = !0
                } = e, {
                    leadingEmoji: c,
                    processedText: d
                } = (0, r.useMemo)((() => (0, o.processTextWithLeadingEmoji)({
                    text: t,
                    textRender: n,
                    firstSegmentOnly: a
                })), [t, n, a]);
                return c ? r.createElement(r.Fragment, null, r.createElement("span", {
                    className: s.emojiWrap
                }, " ", r.createElement(u.EmojiItem, {
                    className: s.emoji,
                    emoji: c
                })), "" !== d && r.createElement(r.Fragment, null, i && r.createElement(r.Fragment, null, " "), d)) : r.createElement(r.Fragment, null, d)
            }
        },
        641078: (e, t, n) => {
            "use strict";
            n.d(t, {
                getLeadingEmojiHtml: () => l,
                processTextWithLeadingEmoji: () => d
            });
            var r = n(927301),
                o = n(91160),
                u = n(847139),
                s = n(931924),
                a = n(787540),
                i = n(59181);
            const c = s.enabled("advanced_emoji_in_titles");

            function d(e) {
                const {
                    text: t,
                    textRender: n = e => e,
                    firstSegmentOnly: s = !1
                } = e, a = (0, r.getFirstSegmentOrCodePointString)(t), i = null !== a && (0, o.isSupportedEmoji)(a) ? a : u.EMPTY_EMOJI, d = s ? a || "" : t;
                if (!c || i === u.EMPTY_EMOJI) return {
                    leadingEmoji: "",
                    processedText: n(d)
                };
                return {
                    leadingEmoji: i,
                    processedText: n(d.replace(i, ""))
                }
            }

            function l(e) {
                const {
                    processedText: t,
                    leadingEmoji: n
                } = d({
                    text: e
                }), o = (0, r.htmlEscape)(t);
                if (!n) return o;
                return `${function(e){const t=(0,a.getTwemojiUrl)(e,"png");return`<span class=${i.tooltipEmojiWrap}>&nbsp<img class=${i.tooltipEmoji} src=${t} decoding="async" width="12" height="12" alt="" draggable="false"/></span>`}(n)}&nbsp;${o}`
            }
        },
        277694: (e, t, n) => {
            "use strict";
            n.d(t, {
                EmptyStateBlockTitle: () => a
            });
            var r = n(497754),
                o = n.n(r),
                u = n(50959),
                s = n(695864);

            function a(e) {
                const {
                    title: t,
                    tagName: n,
                    titleSize: r
                } = e, a = n || "strong";
                return u.createElement(a, {
                    className: o()(s.title, s[`title_${r}`])
                }, t)
            }
        },
        97275: (e, t, n) => {
            "use strict";
            n.d(t, {
                EmptyStateBlock: () => a
            });
            var r = n(50959),
                o = n(497754),
                u = n(277694),
                s = n(695864);
            const a = (0, r.forwardRef)((function(e, t) {
                return r.createElement("div", {
                    className: o(s.container, e.className),
                    ref: t
                }, r.createElement("div", {
                    className: o(s.icon, e.iconClass)
                }, e.icon), e.title && r.createElement(u.EmptyStateBlockTitle, {
                    title: e.title,
                    titleSize: e.titleSize,
                    tagName: e.titleTagName
                }), e.text && r.createElement("div", {
                    className: o(s.text, "large" === e.textSize && s.text_large)
                }, e.text), e.action && r.createElement("div", {
                    className: s.action
                }, e.action))
            }))
        },
        891130: (e, t, n) => {
            "use strict";
            n.d(t, {
                useEnsuredContext: () => u
            });
            var r = n(50959),
                o = n(650151);

            function u(e) {
                return (0, o.ensureNotNull)((0, r.useContext)(e))
            }
        },
        962624: (e, t, n) => {
            "use strict";
            n.d(t, {
                hoverMouseEventFilter: () => r.hoverMouseEventFilter,
                useAccurateHover: () => r.useAccurateHover,
                useHover: () => r.useHover
            });
            var r = n(662464)
        },
        631078: (e, t, n) => {
            "use strict";
            n.d(t, {
                useWatchedValueReadonly: () => o
            });
            var r = n(50959);
            const o = (e, t = !1, n = []) => {
                const o = "watchedValue" in e ? e.watchedValue : void 0,
                    u = "defaultValue" in e ? e.defaultValue : e.watchedValue.value(),
                    [s, a] = (0, r.useState)(o ? o.value() : u);
                return (t ? r.useLayoutEffect : r.useEffect)((() => {
                    if (o) {
                        a(o.value());
                        const e = e => a(e);
                        return o.subscribe(e), () => o.unsubscribe(e)
                    }
                    return () => {}
                }), [o, ...n]), s
            }
        },
        879921: (e, t, n) => {
            "use strict";
            n.d(t, {
                IconQuestionInformation: () => f,
                IconQuestionInformationButton: () => p,
                IconQuestionInformationLink: () => m
            });
            var r = n(50959),
                o = n(497754),
                u = n(328963),
                s = n(332588),
                a = n(673747),
                i = n(589390),
                c = n.n(i);

            function d() {
                document.removeEventListener("scroll", d), document.removeEventListener("touchstart", d), document.removeEventListener("mouseout", d), (0, a.hide)()
            }
            const l = e => {
                    (0, a.showOnElement)(e.currentTarget, {
                        tooltipDelay: 0
                    }), document.addEventListener("scroll", d), document.addEventListener("touchstart", d), document.addEventListener("mouseout", d)
                },
                f = (0, r.forwardRef)(((e, t) => {
                    const {
                        className: n,
                        onClick: i = l,
                        doNotShowTooltipOnTouch: d,
                        size: f,
                        ...m
                    } = e, {
                        tooltip: p,
                        className: h,
                        ...g
                    } = (0, s.useTooltip)({
                        tooltip: e.tooltip,
                        doNotShowTooltipOnTouch: !1,
                        showTooltip: a.showOnElement,
                        hideTooltip: a.hide,
                        onClick: i
                    }, t);
                    return r.createElement(u.IconQuestionInformation, {
                        className: o(n, c()["icon-wrapper"], p && c()["with-tooltip"], h),
                        tooltip: p,
                        size: f,
                        ...m,
                        ...g
                    })
                })),
                m = (0, r.forwardRef)(((e, t) => {
                    const {
                        className: n,
                        href: u,
                        rel: s,
                        target: a,
                        ...i
                    } = e, d = (0, r.useMemo)((() => (0, r.forwardRef)(((e, t) => r.createElement("a", {
                        href: u,
                        rel: s,
                        target: a,
                        ref: t,
                        ...e
                    })))), [u, s, a]);
                    return r.createElement(f, { ...i,
                        className: o(n, c()["with-link"]),
                        renderComponent: d,
                        ref: t,
                        doNotShowTooltipOnTouch: !0
                    })
                })),
                p = (0, r.forwardRef)(((e, t) => {
                    const {
                        className: n,
                        withActiveState: u,
                        ...s
                    } = e, a = (0, r.useMemo)((() => (0, r.forwardRef)(((e, t) => r.createElement("button", { ...e,
                        ref: t,
                        type: "button"
                    })))), []);
                    return r.createElement(f, { ...s,
                        className: o(n, !u && c()["no-active-state"]),
                        renderComponent: a,
                        ref: t
                    })
                }))
        },
        148547: (e, t, n) => {
            "use strict";
            n.d(t, {
                ListItemButton: () => i
            });
            var r = n(50959),
                o = n(497754),
                u = n.n(o),
                s = n(79205),
                a = n(926591);

            function i(e) {
                const {
                    className: t,
                    disabled: n,
                    ...o
                } = e;
                return r.createElement(s.Icon, {
                    className: u()(a.button, n && a.disabled, t),
                    ...o
                })
            }
        },
        368337: (e, t, n) => {
            "use strict";
            n.d(t, {
                makeOverlapable: () => u
            });
            var r = n(50959),
                o = n(707533);

            function u(e, t) {
                return class extends r.PureComponent {
                    render() {
                        const {
                            isOpened: n,
                            root: u
                        } = this.props;
                        if (!n) return null;
                        const s = r.createElement(e, { ...this.props,
                            ref: this.props.componentRef,
                            zIndex: 150
                        });
                        return "parent" === u ? s : r.createElement(o.Portal, {
                            shouldTrapFocus: t
                        }, s)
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
        443549: (e, t, n) => {
            "use strict";
            n.d(t, {
                Spinner: () => r.Spinner
            });
            var r = n(818612)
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
                u = Symbol.for("react.strict_mode"),
                s = Symbol.for("react.profiler"),
                a = Symbol.for("react.provider"),
                i = Symbol.for("react.context"),
                c = Symbol.for("react.forward_ref"),
                d = Symbol.for("react.suspense"),
                l = Symbol.for("react.memo"),
                f = Symbol.for("react.lazy"),
                m = Symbol.iterator;
            var p = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                h = Object.assign,
                g = {};

            function _(e, t, n) {
                this.props = e, this.context = t, this.refs = g, this.updater = n || p
            }

            function v() {}

            function y(e, t, n) {
                this.props = e, this.context = t, this.refs = g, this.updater = n || p
            }
            _.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, _.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, v.prototype = _.prototype;
            var S = y.prototype = new v;
            S.constructor = y, h(S, _.prototype), S.isPureReactComponent = !0;
            var b = Array.isArray,
                E = Object.prototype.hasOwnProperty,
                C = {
                    current: null
                },
                T = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function I(e, t, r) {
                var o, u = {},
                    s = null,
                    a = null;
                if (null != t)
                    for (o in void 0 !== t.ref && (a = t.ref), void 0 !== t.key && (s = "" + t.key), t) E.call(t, o) && !T.hasOwnProperty(o) && (u[o] = t[o]);
                var i = arguments.length - 2;
                if (1 === i) u.children = r;
                else if (1 < i) {
                    for (var c = Array(i), d = 0; d < i; d++) c[d] = arguments[d + 2];
                    u.children = c
                }
                if (e && e.defaultProps)
                    for (o in i = e.defaultProps) void 0 === u[o] && (u[o] = i[o]);
                return {
                    $$typeof: n,
                    type: e,
                    key: s,
                    ref: a,
                    props: u,
                    _owner: C.current
                }
            }

            function w(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var A = /\/+/g;

            function x(e, t) {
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

            function N(e, t, o, u, s) {
                var a = typeof e;
                "undefined" !== a && "boolean" !== a || (e = null);
                var i = !1;
                if (null === e) i = !0;
                else switch (a) {
                    case "string":
                    case "number":
                        i = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case r:
                                i = !0
                        }
                }
                if (i) return s = s(i = e), e = "" === u ? "." + x(i, 0) : u, b(s) ? (o = "", null != e && (o = e.replace(A, "$&/") + "/"), N(s, t, o, "", (function(e) {
                    return e
                }))) : null != s && (w(s) && (s = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(s, o + (!s.key || i && i.key === s.key ? "" : ("" + s.key).replace(A, "$&/") + "/") + e)), t.push(s)), 1;
                if (i = 0, u = "" === u ? "." : u + ":", b(e))
                    for (var c = 0; c < e.length; c++) {
                        var d = u + x(a = e[c], c);
                        i += N(a, t, o, d, s)
                    } else if (d = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = m && e[m] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof d)
                        for (e = d.call(e), c = 0; !(a = e.next()).done;) i += N(a = a.value, t, o, d = u + x(a, c++), s);
                    else if ("object" === a) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return i
            }

            function L(e, t, n) {
                if (null == e) return e;
                var r = [],
                    o = 0;
                return N(e, r, "", "", (function(e) {
                    return t.call(n, e, o++)
                })), r
            }

            function O(e) {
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
            var R = {
                    current: null
                },
                P = {
                    transition: null
                },
                D = {
                    ReactCurrentDispatcher: R,
                    ReactCurrentBatchConfig: P,
                    ReactCurrentOwner: C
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
                    if (!w(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = _, t.Fragment = o, t.Profiler = s, t.PureComponent = y, t.StrictMode = u, t.Suspense = d, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = D, t.cloneElement = function(e, t, r) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var o = h({}, e.props),
                    u = e.key,
                    s = e.ref,
                    a = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (s = t.ref, a = C.current), void 0 !== t.key && (u = "" + t.key), e.type && e.type.defaultProps) var i = e.type.defaultProps;
                    for (c in t) E.call(t, c) && !T.hasOwnProperty(c) && (o[c] = void 0 === t[c] && void 0 !== i ? i[c] : t[c])
                }
                var c = arguments.length - 2;
                if (1 === c) o.children = r;
                else if (1 < c) {
                    i = Array(c);
                    for (var d = 0; d < c; d++) i[d] = arguments[d + 2];
                    o.children = i
                }
                return {
                    $$typeof: n,
                    type: e.type,
                    key: u,
                    ref: s,
                    props: o,
                    _owner: a
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: i,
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
                }, e.Consumer = e
            }, t.createElement = I, t.createFactory = function(e) {
                var t = I.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: c,
                    render: e
                }
            }, t.isValidElement = w, t.lazy = function(e) {
                return {
                    $$typeof: f,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: O
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: l,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = P.transition;
                P.transition = {};
                try {
                    e()
                } finally {
                    P.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return R.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return R.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return R.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return R.current.useEffect(e, t)
            }, t.useId = function() {
                return R.current.useId()
            }, t.useImperativeHandle = function(e, t, n) {
                return R.current.useImperativeHandle(e, t, n)
            }, t.useInsertionEffect = function(e, t) {
                return R.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return R.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return R.current.useMemo(e, t)
            }, t.useReducer = function(e, t, n) {
                return R.current.useReducer(e, t, n)
            }, t.useRef = function(e) {
                return R.current.useRef(e)
            }, t.useState = function(e) {
                return R.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, n) {
                return R.current.useSyncExternalStore(e, t, n)
            }, t.useTransition = function() {
                return R.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, n) => {
            "use strict";
            e.exports = n(695257)
        },
        862170: (e, t, n) => {
            "use strict";
            n.d(t, {
                QuoteSessionSnapshoter: () => d
            });
            var r = n(547465),
                o = n(904653),
                u = n(623213),
                s = n(778003),
                a = n(235267),
                i = n(207815);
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
            class d {
                constructor(e) {
                    if (this._onSymbolData = new r.Delegate, this._incomplete = new Set, this._connected = !1, this._batcher = null, this._handler = e => {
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
                        },
                        0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = a.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(window.ChartApiInstance, ["snapshoter", e.name, (0, u.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
                getSnapshotSync(e, t) {
                    const n = d.cache.get(e);
                    return n && this._isSnapshotReady(n, t) ? n : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map((e => this.getSnapshotSync(e, t)))
                }
                getSnapshot(e, t, n) {
                    const r = n ? .signal ? ? null;
                    return new Promise(((n, u) => {
                        if (r && r.aborted) throw (0, o.createAbortError)();
                        const s = () => {
                                this._onSymbolData.unsubscribe(this, a), u((0, o.createAbortError)())
                            },
                            a = (o = e) => {
                                if (o !== e) return !1;
                                const u = d.cache.get(e);
                                return !(!u || !this._isSnapshotReady(u, t)) && (this._onSymbolData.unsubscribe(this, a), r ? .removeEventListener("abort", s), n(u), !0)
                            };
                        if (!a() && (r ? .addEventListener("abort", s, {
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
                    return d.hasAllFields(e.values, Array.from(t))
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
                    const t = d.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    d.cache.update(t, this._fields, !0), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, s.normalizeUpdateMode)(e.values);
                    const t = e.symbolname;
                    d.cache.update(e, this._fields, !1), "error" === e.status ? this._handleCompleteData(t) : this._onSymbolData.fire(t)
                }
            }
            d.cache = i.QUOTE_FIELDS_CACHE
        },
        438768: (e, t, n) => {
            "use strict";
            n.d(t, {
                getImage: () => u
            });
            const r = new Map;

            function o(e) {
                e.crossOrigin = "anonymous"
            }

            function u(e, t, n = o) {
                let u = r.get(e);
                return void 0 === u && (u = new Promise(((e, r) => {
                    const o = new Image;
                    o.onload = () => {
                        e(o), o.onload = null, o.onerror = null
                    }, o.onerror = () => {
                        r(), o.onload = null, o.onerror = null
                    }, n(o), o.src = t
                })), r.set(e, u)), u
            }
        },
        643008: (e, t, n) => {
            "use strict";

            function r(e) {
                return e.includes(":") ? e.split(":") : ["", e]
            }
            n.d(t, {
                splitSymbolName: () => r
            })
        },
        212363: e => {
            "use strict";
            var t = [{
                    d: "E-Mini S&P 500",
                    t: "ES"
                }, {
                    d: "E-Mini Nasdaq 100",
                    t: "NQ"
                }, {
                    d: "Gold",
                    t: "GC"
                }, {
                    d: "Silver",
                    t: "SI"
                }, {
                    d: "Crude Oil WTI",
                    t: "CL"
                }, {
                    d: "Natural Gas",
                    t: "NG"
                }, {
                    d: "Australian Dollar",
                    t: "6A"
                }, {
                    d: "Australian Dollar (Floor)",
                    t: "AD"
                }, {
                    d: "Euro FX",
                    t: "6E"
                }, {
                    d: "Euro FX (Floor)",
                    t: "EC"
                }, {
                    d: "Corn",
                    t: "ZC"
                }, {
                    d: "Corn (Floor)",
                    t: "C"
                }, {
                    d: "Eurodollar",
                    t: "GE"
                }, {
                    d: "Eurodollar (Floor)",
                    t: "ED"
                }],
                n = function() {
                    var e = [{
                        pattern: "(",
                        ctor: u
                    }, {
                        pattern: ")",
                        ctor: s
                    }, {
                        pattern: "+",
                        ctor: i
                    }, {
                        pattern: "-",
                        ctor: c
                    }, {
                        pattern: "*",
                        ctor: d
                    }, {
                        pattern: "/",
                        ctor: l
                    }, {
                        pattern: "^",
                        ctor: f
                    }, {
                        pattern: /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                        ctor: g
                    }, {
                        pattern: /\./,
                        ctor: y
                    }, {
                        pattern: /[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF][a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&]*|'.+?'/,
                        ctor: h
                    }, {
                        pattern: /'[^']*/,
                        ctor: v
                    }, {
                        pattern: /[\0-\x20\s]+/,
                        ctor: o
                    }];

                    function n(e, t) {
                        var n = function() {};
                        return n.prototype = t.prototype, e.prototype = new n, e
                    }

                    function r() {}

                    function o(e) {
                        this.value = e
                    }

                    function u() {}

                    function s() {}

                    function a() {}

                    function i() {}

                    function c() {}

                    function d() {}

                    function l() {}

                    function f() {}
                    r.prototype.toString = function() {
                        return this.value
                    }, n(o, r), n(u, r), u.prototype.value = "(", n(s, r), s.prototype.value = ")", n(a, r), n(i, a), i.prototype.value = "+", i.prototype.precedence = 0, i.prototype.commutative = !0, n(c, a), c.prototype.value = "-", c.prototype.precedence = 0, c.prototype.commutative = !1, n(d, a), d.prototype.value = "*", d.prototype.precedence = 1, d.prototype.commutative = !0, n(l, a), l.prototype.value = "/", l.prototype.precedence = 1, l.prototype.commutative = !1, n(f, a), f.prototype.value = "^", f.prototype.precedence = 2, f.prototype.commutative = !1;
                    var m = /^'?(?:([A-Z0-9_]+):)?(.*?)'?$/i,
                        p = /[+\-/*]/;

                    function h(e) {
                        this.value = e
                    }

                    function g(e) {
                        this.value = e
                    }

                    function _(e) {
                        this.value = e
                    }

                    function v() {
                        h.apply(this, arguments)
                    }

                    function y() {
                        g.apply(this, arguments)
                    }
                    n(h, r), h.prototype.toString = function() {
                        if (this.hasOwnProperty("_ticker")) {
                            var e = p.test(this._ticker) ? "'" : "";
                            return e + (this._exchange ? this._exchange + ":" : "") + this._ticker + e
                        }
                        return this.value
                    }, h.prototype.parse = function() {
                        var e = m.exec(this.value);
                        e[1] && (this._exchange = e[1]), this._ticker = e[2]
                    }, h.prototype.parseAsFutures = function() {
                        this.hasOwnProperty("_ticker") || this.parse();
                        for (var e = function(e) {
                                return t.some((function(t) {
                                    return t.t === e
                                }))
                            }, n = 2; n >= 1; --n) {
                            var r = this._ticker.slice(0, n);
                            if (e(r)) {
                                this._root = r, this._contract = this._ticker.slice(n);
                                break
                            }
                        }
                    }, h.prototype.exchange = function(e) {
                        if (this.hasOwnProperty("_ticker") || this.parse(), !(arguments.length > 0)) return this._exchange;
                        null == e ? delete this._exchange : this._exchange = e + ""
                    }, h.prototype.ticker = function(e) {
                        if (this.hasOwnProperty("_ticker") || this.parse(), !(arguments.length > 0)) return this._ticker;
                        null == e ? delete this._ticker : this._ticker = e + "", delete this._root, delete this._contract
                    }, h.prototype.root = function(e) {
                        if (this.hasOwnProperty("_root") || this.parseAsFutures(), !(arguments.length > 0)) return this._root;
                        null == e ? delete this._root : (this._root = e + "", this._root && (this._ticker = this._root + (this._contract || "")))
                    }, h.prototype.contract = function(e) {
                        if (this.hasOwnProperty("_contract") || this.parseAsFutures(), !(arguments.length > 0)) return this._root;
                        null == e ? delete this._contract : (this._contract = e + "", this._root && (this._ticker = this._root + this._contract))
                    }, n(g, r), g.prototype.toString = function() {
                        return this.hasOwnProperty("_normalizedValue") ? this._normalizedValue : this.value
                    }, g.prototype.parse = function() {
                        this._normalizedValue = this.value.replace(/^0+|\.0*$/g, "").replace(/(\.\d*?)0+$/, "$1").replace(/^(\.|$)/, "0$1")
                    }, _.prototype.toString = function() {
                        return this.value
                    }, n(v, h), v.prototype.isIncomplete = !0, v.prototype.incompleteSuggest = function() {
                        if ("'" !== this.value) return String("'")
                    }, n(y, g), y.prototype.isIncomplete = !0;
                    var S = new RegExp(e.map((function(e) {
                        return "(" + ("string" == typeof e.pattern ? e.pattern.replace(/[\^$()[\]{}*+?|\\]/g, "\\$&") : e.pattern.source) + ")"
                    })).concat(".").join("|"), "g");

                    function b(t, n) {
                        var r, u = [];
                        e: for (; r = S.exec(t);) {
                            for (var s = e.length; s--;)
                                if (r[s + 1]) {
                                    if (e[s].ctor) {
                                        var a = new e[s].ctor(r[s + 1]);
                                        a._offset = r.index, u.push(a)
                                    }
                                    continue e
                                }
                            var i = new _(r[0]);
                            i._offset = r.index, u.push(i)
                        }
                        if (n && n.recover) {
                            var c;
                            for (s = u.length; s--;) {
                                var d = u[s];
                                if (d instanceof g || d instanceof h) {
                                    if (void 0 !== c) {
                                        var l = new h(""),
                                            f = u.splice(s, c - s + 1, l);
                                        l.value = f.map((function(e) {
                                            return e.value
                                        })).join("")
                                    }
                                    c = s
                                } else d instanceof o || (c = void 0)
                            }
                        }
                        return u
                    }

                    function E(e) {
                        for (var t = [], n = 0; n < e.length; n++) e[n] instanceof o || t.push(e[n]);
                        return t
                    }

                    function C(e) {
                        e = E(e);
                        for (var t, n = [], r = [], o = 0; o < e.length; o++) {
                            var i = e[o];
                            if (i instanceof a) r.length && r[r.length - 1].minPrecedence > i.precedence && (r[r.length - 1].minPrecedence = i.precedence);
                            else if (i instanceof u) r.push(t = {
                                minPrecedence: 1 / 0,
                                openBraceIndex: o
                            });
                            else if (i instanceof s) {
                                var c = e[(t = r.pop()).openBraceIndex - 1],
                                    d = e[o + 1];
                                d instanceof a && !(d.precedence <= t.minPrecedence) || !(!(c instanceof a) || c.precedence < t.minPrecedence || c.precedence === t.minPrecedence && c.commutative) || (n.unshift(t.openBraceIndex), n.push(o), r.length && r[r.length - 1].minPrecedence > t.minPrecedence && (r[r.length - 1].minPrecedence = t.minPrecedence))
                            }
                        }
                        for (o = n.length; o--;) e.splice(n[o], 1);
                        return e
                    }

                    function T(e) {
                        if ("string" != typeof e) throw new TypeError("expression must be a string");
                        return (e = b(e)).filter((function(e) {
                            return e instanceof h
                        })).map((function(e) {
                            return e.exchange()
                        })).filter((function(e) {
                            return e
                        }))
                    }

                    function I(e) {
                        return 1 !== (e = T(e)).length ? null : e[0]
                    }

                    function w(e, t) {
                        return (e = T(e)).some((function(e) {
                            return t.includes((e || "").toUpperCase())
                        }))
                    }

                    function A(e) {
                        return e.join("")
                    }
                    return {
                        tokenize: b,
                        validate: function(e) {
                            for (var t = "init", n = "var", r = t, i = {
                                    warnings: [],
                                    errors: [],
                                    isEmpty: !0
                                }, c = [], d = 0; d < e.length; d++) {
                                if (!((f = e[d]) instanceof o)) {
                                    if (delete i.isEmpty, f.isIncomplete) {
                                        var l = {
                                            status: "incomplete",
                                            reason: "incomplete_token",
                                            offset: f._offset,
                                            token: f
                                        };
                                        if (f.incompleteSuggest && (l.recover = {
                                                append: f.incompleteSuggest()
                                            }), i.warnings.push(l), d !== e.length - 1) {
                                            l.status = "error";
                                            continue
                                        }
                                    }
                                    if (f instanceof h || f instanceof g) {
                                        if (r === n) {
                                            i.errors.push({
                                                status: "error",
                                                reason: "unexpected_token",
                                                offset: f._offset,
                                                token: f
                                            });
                                            continue
                                        }
                                        r = n
                                    } else if (f instanceof a) {
                                        if (r !== n) {
                                            i.errors.push({
                                                status: "error",
                                                reason: "unexpected_token",
                                                offset: f._offset,
                                                token: f
                                            });
                                            continue
                                        }
                                        r = "operator"
                                    } else if (f instanceof u) {
                                        if (r === n) {
                                            i.errors.push({
                                                status: "error",
                                                reason: "unexpected_token",
                                                offset: f._offset,
                                                token: f
                                            });
                                            continue
                                        }
                                        c.push(f), r = t
                                    } else if (f instanceof s) {
                                        if (r !== n) {
                                            i.errors.push({
                                                status: "error",
                                                reason: "unexpected_token",
                                                offset: f._offset,
                                                token: f
                                            });
                                            continue
                                        }
                                        c.pop() || i.errors.push({
                                            status: "error",
                                            reason: "unbalanced_brace",
                                            offset: f._offset,
                                            token: f,
                                            recover: {
                                                prepend: new u
                                            }
                                        }), r = n
                                    } else f instanceof _ && i.errors.push({
                                        status: "error",
                                        reason: "unparsed_entity",
                                        offset: f._offset,
                                        token: f
                                    })
                                }
                            }
                            for (i.braceBalance = c.length, r !== n && i.warnings.push({
                                    status: "incomplete"
                                }); c.length;) {
                                var f;
                                l = {
                                    status: "incomplete",
                                    reason: "unbalanced_brace",
                                    offset: (f = c.pop())._offset,
                                    token: f
                                };
                                r === n && (l.recover = {
                                    append: new s
                                }), i.warnings.push(l)
                            }
                            return i.currentState = r, 0 === i.warnings.length && delete i.warnings, 0 === i.errors.length && delete i.errors, i
                        },
                        factorOutBraces: C,
                        normalizeTokens: function(e) {
                            for (var t = 0; t < e.length; t++) e[t].parse && e[t].parse();
                            return e
                        },
                        flip: function(e) {
                            var t = function(e) {
                                for (var t, n = 0, r = 1, i = 2, c = 3, d = n, f = 0, m = 0; m < e.length; m++) {
                                    var p = e[m];
                                    if (!(p instanceof o)) switch (d) {
                                        case n:
                                            if (!(p instanceof g && 1 == +p.value)) return !1;
                                            d = r;
                                            break;
                                        case r:
                                            if (!(d === r && p instanceof l)) return !1;
                                            d = i, t = m + 1;
                                            break;
                                        case i:
                                            if (p instanceof u) d = c, f = 1;
                                            else if (p instanceof a) return !1;
                                            break;
                                        case c:
                                            p instanceof u ? f++ : p instanceof s && --f <= 0 && (d = i)
                                    }
                                }
                                return e.slice(t)
                            }(e);
                            return C(t || [new g("1"), new l, new u].concat(e).concat(new s))
                        },
                        hasBatsSymbols: function(e) {
                            return w(e, ["BATS"])
                        },
                        hasEodSymbols: function(e) {
                            return (e = I(e)) && -1 !== e.toUpperCase().indexOf("_EOD")
                        },
                        hasChxjpySymbols: function(e) {
                            return w(e, ["CHXJPY"])
                        },
                        hasFreeDelaySymbols: function(e) {
                            return w(e, pro.getProductsByType(pro.PRODUCT_TYPES.exchange).map((function(e) {
                                return e.exchange.toUpperCase() + "_DLY"
                            })))
                        },
                        getExchange: I,
                        getExchanges: T,
                        isExchange: function(e, t) {
                            return !!(e = I(e)) && e.substring(0, t.length) === t
                        },
                        SymbolToken: h,
                        IncompleteSymbolToken: v,
                        NumberToken: g,
                        BinaryOperatorToken: a,
                        OpenBraceToken: u,
                        CloseBraceToken: s,
                        ticker: function(e) {
                            return new h(e).ticker()
                        },
                        shortName: function(e) {
                            if ("string" != typeof e) throw new TypeError("expression must be a string");
                            var t = C(E(b(e)));
                            return t.forEach((function(e) {
                                e instanceof h && e.exchange(null)
                            })), A(t)
                        },
                        normalize: function(e) {
                            if ("string" != typeof e) throw new TypeError("expression must be a string");
                            return A(C(E(b(e))))
                        }
                    }
                }();
            e.exports = n
        },
        581393: (e, t, n) => {
            "use strict";
            n.d(t, {
                ActionDelegate: () => o
            });
            var r = n(547465);
            class o extends r.Delegate {
                constructor(e) {
                    super(), this._onStartListening = null, this._onStopListening = null, this._onStartListening = e || null
                }
                subscribe(e, t, n) {
                    const r = 0 === this._listeners.length;
                    super.subscribe(e, t, n), r && this._listeners.length > 0 && this._onStartListening && (this._onStopListening = this._onStartListening())
                }
                unsubscribe(e, t) {
                    const n = 0 === this._listeners.length;
                    super.unsubscribe(e, t), !n && 0 === this._listeners.length && this._onStopListening && (this._onStopListening(), this._onStopListening = null)
                }
                unsubscribeAll(e) {
                    const t = 0 === this._listeners.length;
                    super.unsubscribeAll(e), !t && 0 === this._listeners.length && this._onStopListening && (this._onStopListening(), this._onStopListening = null)
                }
                destroy() {
                    this._onStopListening && (this._onStopListening(), this._onStopListening = null), super.destroy()
                }
            }
        },
        925684: (e, t, n) => {
            "use strict";
            n.d(t, {
                canShowSpreadActions: () => o,
                globalKeypressMatches: () => u
            });
            var r = n(47312);
            n(931924);

            function o() {
                let e = !1;
                return e = "cme" !== window.TradingView.widgetCustomer && "bovespa" !== window.TradingView.widgetCustomer, e
            }

            function u(e) {
                if (e.ctrlKey) return !1;
                if (e.metaKey) return !1;
                if (!e.charCode) return !1;
                if (!e.which || e.which <= 32) return !1;
                const t = e.target;
                return (!t || !/^(input|textarea)$/i.test(t.tagName) && "listbox" !== t.getAttribute("role")) && !(0, r.isOpenedModals)()
            }
        },
        636784: (e, t, n) => {
            "use strict";

            function r(e) {
                const t = new URLSearchParams;
                for (const [n, r] of Object.entries(e)) void 0 !== r && t.set(n, String(r));
                return t
            }
            n.d(t, {
                createSearchParams: () => r
            })
        },
        556466: (e, t, n) => {
            "use strict";
            var r;
            n.d(t, {
                    ConnectionStatus: () => r
                }),
                function(e) {
                    e[e.Closed = 0] = "Closed", e[e.Connecting = 1] = "Connecting", e[e.Open = 2] = "Open"
                }(r || (r = {}))
        },
        184026: (e, t, n) => {
            "use strict";
            var r;

            function o(e) {
                return !(!e || !Object.keys(e).length)
            }

            function u(e) {
                return !!e.is_trial
            }

            function s(e) {
                return !!e ? .pro_plan
            }

            function a(e) {
                return s(e) && !u(e)
            }

            function i(e) {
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
            n.d(t, {
                    ProductType: () => r,
                    getProductId: () => d,
                    isExchange: () => c,
                    isPaidPro: () => a,
                    isPlan: () => i,
                    isPro: () => s,
                    isProductDefined: () => o,
                    isTrial: () => u
                }),
                function(e) {
                    e[e.ProPlan = 1] = "ProPlan", e[e.NewsFeed = 3] = "NewsFeed", e[e.Exchange = 4] = "Exchange", e[e.Connection = 6] = "Connection", e[e.Coins = 8] = "Coins"
                }(r || (r = {}))
        },
        912465: (e, t, n) => {
            "use strict";

            function r(e, t) {
                const n = t || window.locale || "en";
                let r = e[n] ? e[n] : e.en;
                return r = "tradingview.com" === r ? "www.tradingview.com" : r, r ? document.location.protocol + "//" + r : ""
            }
            n.d(t, {
                determineBaseUrl: () => r
            })
        },
        47312: (e, t, n) => {
            "use strict";
            n.d(t, {
                isOpenedModals: () => o,
                openedModals: () => r
            });
            const r = [];

            function o() {
                return 0 !== r.length
            }
        },
        810978: (e, t, n) => {
            "use strict";
            n.d(t, {
                runOrSigninWithFeature: () => u
            });
            var r = n(120296);
            var o = n(314802);
            const u = (e, t) => {
                {
                    if ((0, o.isOnMobileAppPage)("any")) return void window.runOrSignIn(e, t);
                    const u = [];
                    if (t.paidAccountCheck && u.push((() => (0, r.paidAccountCheck)({
                            successButtonText: t.paidAccountSuccessButtonText
                        }))), window.is_authenticated) u.reduce(((e, t) => e.then(t)), Promise.resolve()).then(e).catch((() => {}));
                    else {
                        !async function(e) {
                            (await Promise.all([n.e(83962), n.e(72495), n.e(18883), n.e(92537), n.e(19190), n.e(39759), n.e(52186), n.e(67131), n.e(82332), n.e(59546), n.e(65161), n.e(94036), n.e(7276), n.e(29396), n.e(6796), n.e(17725), n.e(82321), n.e(59844), n.e(35302), n.e(7160), n.e(98230), n.e(94913)]).then(n.bind(n, 540719))).renderRunOrSigninWithFeatureDialog(e)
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
            window.TradingView.runOrSigninWithFeature = u
        },
        120296: (e, t, n) => {
            "use strict";
            n.d(t, {
                paidAccountCheck: () => s
            });
            var r = n(49437),
                o = n(638456);
            const u = (0, n(735566).getLogger)("PaidAccountCheck");
            async function s(e) {
                const {
                    onlyCheck: t,
                    successButtonText: s,
                    isNeedCancelButton: a
                } = e, i = window.user, c = r.TVLocalStorage.getItem("previous_username");
                if (i && window.is_authenticated && !i.is_pro && c && !(0, o.isSymphonyEmbed)()) {
                    const {
                        getProfile: e
                    } = await Promise.all([n.e(35256), n.e(90254)]).then(n.bind(n, 824027));
                    try {
                        const r = await e(c);
                        if (Boolean(r.pro_plan)) {
                            if (t) return c; {
                                const {
                                    showWrongAccountDialog: e
                                } = await Promise.all([n.e(18607), n.e(85938), n.e(12019)]).then(n.bind(n, 723216));
                                return e({
                                    userName: c,
                                    isNeedCancelButton: a,
                                    successButtonText: s
                                })
                            }
                        }
                    } catch (e) {
                        u.logError(e.message)
                    }
                }
                return !1
            }
        },
        23203: (e, t, n) => {
            "use strict";
            n.d(t, {
                extractTabPath: () => v,
                getSymbolPagePath: () => c,
                makeSymbolChartUrl: () => _,
                makeSymbolPageUrl: () => g,
                makeTemplateSymbolUrl: () => p
            });
            var r = n(199583),
                o = n(912465);
            if (/^(37525|45206|53934|88261)$/.test(n.j)) var u = n(974629);
            var s = n(889267),
                a = n(519073);

            function i(e) {
                const t = { ...e
                };
                if ("spread" === t.type || "expression" === t.type) {
                    const e = t.shortName && d(t.shortName),
                        n = t.proName && d(t.proName);
                    t.type = void 0, t.shortName = e, t.proName = n
                }
                return t
            }

            function c(e, t) {
                const n = i(e);
                return f(m(n, t), l(n))
            }

            function d(e) {
                return (0, s.tokenize)(e).find((e => "symbol" === e.type)) ? .value
            }

            function l(e) {
                const t = {
                    shortName: e.shortName,
                    exchange: e.exchange,
                    proName: e.proName,
                    type: e.type,
                    typespecs: e.typespecs,
                    root: e.root
                };
                return t.proName && t.proName.includes(":") && ([t.exchange, t.shortName] = t.proName.split(":")), t
            }

            function f(e, t) {
                const n = encodeURIComponent(t.shortName || ""),
                    r = encodeURIComponent(t.exchange || ""),
                    o = encodeURIComponent(t.proName || ""),
                    u = encodeURIComponent(t.root || "");
                return e.replace("{tvexchange}", r).replace("{tvsymbol}", n).replace("{tvprosymbol}", o).replace("{tvroot}", u)
            }

            function m(e, t = "") {
                const n = l(e),
                    {
                        type: r,
                        typespecs: o,
                        shortName: u,
                        proName: s,
                        exchange: i,
                        root: c
                    } = n;
                return void 0 === u && void 0 === s ? (console.warn("Params missed"), "/") : r || o ? "commodity" === r && o && o.includes("cfd") ? "/symbols/{tvsymbol}/?exchange={tvexchange}" : !c || !o || "futures" !== r || o.includes("continuous") && u ? .endsWith("1!") || o.includes("exchange-continuous") ? i && ("forex" === r || o && (0, a.hasCryptoTypespec)(o)) ? "/symbols/{tvsymbol}/?exchange={tvexchange}" : i ? `/symbols/{tvexchange}-{tvsymbol}/${t}` : `/symbols/{tvsymbol}/${t}` : `/symbols/{tvexchange}-{tvroot}1!/${t}?contract={tvsymbol}` : i ? `/symbols/{tvexchange}-{tvsymbol}/${t}` : `/symbols/{tvsymbol}/${t}`
            }

            function p(e, t) {
                let n = e;
                if (!/{tvsymbol}|{tvexchange}|{tvprosymbol}/.test(e)) {
                    let r = "tvprosymbol";
                    void 0 === t.proName && (r = "tvsymbol"), n = `${e}?tvwidgetsymbol={${r}}`
                }
                const r = f(n, l(i(t)));
                if (!(0, u.isSafeUrl)(r)) throw new Error(`The symbol URL ${r} is not allowed.`);
                return r
            }

            function h(e, t, n, u) {
                const s = (window.locale_domains ? (0, o.determineBaseUrl)(window.locale_domains, u) : window.location.origin) + f(e, l(i(t)));
                return n ? (0, r.addUtmToUrl)(s, n) : s
            }

            function g(e, t, n, r) {
                const o = i(e);
                return h(m(o, r), o, t, n)
            }

            function _(e, t) {
                return h("/chart/?symbol={tvprosymbol}", e, t)
            }

            function v(e, t) {
                const n = c({
                    proName: e
                });
                return t.startsWith(n) ? t.replace(n.slice(0, n.length - 1), "") : null
            }
        },
        904207: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                getTranslatedSymbolDescription: () => u
            });
            var r = n(444372);

            function o(e) {
                const t = `#${e}-symbol-description`,
                    o = r.t(t, void 0, n(956316));
                return o === t ? null : o
            }

            function u(e) {
                if (void 0 !== e.pro_name) {
                    const t = o(e.pro_name);
                    if (null !== t) return t;
                    if (void 0 !== e.short_name) {
                        const t = o(e.short_name);
                        if (null !== t) return t
                    }
                }
                return "en" !== e.language && void 0 !== e.local_description && e.language === window.language || "en" === e.language && void 0 !== e.local_description && e.language === window.language ? e.local_description : e.description || ""
            }
        },
        787540: (e, t, n) => {
            "use strict";
            n.d(t, {
                getTwemojiUrl: () => o
            });
            var r = n(818438);

            function o(e, t) {
                let n = "";
                return r.default.parse(e, (e => (n = r.default.base + ("svg" === t ? `svg/${e}.svg` : `72x72/${e}.png`), !1))), n
            }
            r.default.base = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/13.0.1/"
        },
        728104: (e, t, n) => {
            "use strict";

            function r(e) {
                return decodeURIComponent(e.replace(/\+/g, " ")).replace(/<\/?[^>]+(>|$)/g, "")
            }

            function o(e) {
                const t = /([^&=]+)=?([^&]*)/g,
                    n = {};
                if (!e) return n;
                let o = t.exec(e);
                for (; o;) n[r(o[1])] = r(o[2]), o = t.exec(e);
                return n
            }

            function u() {
                return o(window.location.search.substring(1))
            }

            function s() {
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
                getUrlParams: () => u,
                removeHashFromUrl: () => s
            })
        },
        199583: (e, t, n) => {
            "use strict";
            n.d(t, {
                addUtmToUrl: () => o
            });
            var r = n(283834);

            function o(e, t) {
                if (!/([a-zA-Z0-9.-]*tradingview.com)|localhost/.test(e)) return e;
                const n = (0, r.buildUtmQueryString)(t);
                if ("" === n) return e;
                const o = e.indexOf("?"),
                    u = e.indexOf("#"),
                    s = -1 !== u;
                if (-1 !== o && (!s || o < u)) {
                    return `${e.slice(0,o)}?${s?e.slice(o+1,u):e.slice(o+1)}&${n}${s?e.slice(u):""}`
                }
                if (s) {
                    return `${e.slice(0,u)}?${n}${e.slice(u)}`
                }
                return `${e}?${n}`
            }
        },
        283834: (e, t, n) => {
            "use strict";
            n.d(t, {
                buildUtmQueryString: () => a,
                buildUtmQueryStringFromUrlParams: () => i,
                filterUtmInfo: () => s
            });
            var r = n(728104),
                o = n(927301);
            const u = ["utm_source", "utm_medium", "utm_campaign"];

            function s(e) {
                const t = {};
                return u.forEach((n => {
                    const r = e[n];
                    "string" == typeof r && "" !== r && (t[n] = (0, o.htmlEscape)(r))
                })), t
            }

            function a(e, t = !1) {
                const n = (0, r.createUrlParams)(e);
                return n && t ? "?" + n : n
            }

            function i(e) {
                return a(s((0, r.getUrlParams)()), e)
            }
        },
        602948: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.92 7.83 9 12.29l5.08-4.46-1-1.13L9 10.29l-4.09-3.6-.99 1.14Z"/></svg>'
        },
        615309: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.84 9 6.62 5.33l.76-.66L11.16 9l-3.78 4.33-.76-.66L9.84 9Z"/></svg>'
        },
        499084: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm4-9.97L11.9 6 8.3 9.82 6.1 7.46 4.99 8.5 8.32 12 13 7.03Z"/></svg>'
        },
        530162: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4Zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>'
        },
        527941: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        482353: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm-1-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm2.83-3.52c-.49.43-.97.85-1.06 1.52H8.26c.08-1.18.74-1.69 1.32-2.13.49-.38.92-.71.92-1.37C10.5 6.67 9.82 6 9 6s-1.5.67-1.5 1.5V8H6v-.5a3 3 0 1 1 6 0c0 .96-.6 1.48-1.17 1.98Z"/></svg>'
        },
        706138: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M7.332 6.548 21.42 20.704A9.962 9.962 0 0 0 24 14c0-5.523-4.477-10-10-10a9.961 9.961 0 0 0-6.668 2.548Zm13.381 14.864L6.621 7.252A9.962 9.962 0 0 0 4 14c0 5.523 4.477 10 10 10 2.584 0 4.938-.98 6.713-2.588ZM6.263 6.181A10.967 10.967 0 0 1 14 3c6.075 0 11 4.925 11 11 0 3.036-1.23 5.785-3.218 7.775A10.967 10.967 0 0 1 14 25C7.925 25 3 20.075 3 14c0-3.058 1.249-5.826 3.263-7.82Z"/></svg>'
        },
        993544: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 7h5v1h-2.01l-1.33 14.64a1.5 1.5 0 0 1-1.5 1.36H9.84a1.5 1.5 0 0 1-1.49-1.36L7.01 8H5V7h5V6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v1Zm-6-2a1 1 0 0 0-1 1v1h6V6a1 1 0 0 0-1-1h-4ZM8.02 8l1.32 14.54a.5.5 0 0 0 .5.46h8.33a.5.5 0 0 0 .5-.46L19.99 8H8.02Z"/></svg>'
        },
        670686: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none"><circle stroke="currentColor" cx="6" cy="6" r="5.5"/><path fill="currentColor" d="M5.1 2.995a.905.905 0 0 1 1.801 0L6.5 7h-1l-.4-4.005z"/><rect width="2" height="2" fill="currentColor" rx="1" x="5" y="8"/></svg>'
        },
        398120: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M13.9 14.1V22h1.2v-7.9H23v-1.2h-7.9V5h-1.2v7.9H6v1.2h7.9z"/></svg>'
        },
        192177: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M13.98 6.02L14.5 6c2.18 0 4.16.8 5.66 2.14l-5.66 5.65-2.31-2.3a8.43 8.43 0 0 0 1.55-3.64 14.01 14.01 0 0 0 .24-1.83zm-1.01.12a8.45 8.45 0 0 0-4.13 2l2.64 2.63a7.59 7.59 0 0 0 1.28-3.12c.12-.59.18-1.12.2-1.51zm-4.83 2.7a8.45 8.45 0 0 0-2 4.13c.39-.03.92-.1 1.51-.21a7.59 7.59 0 0 0 3.12-1.28L8.14 8.84zm-2.12 5.14a8.48 8.48 0 0 0 2.12 6.18l5.65-5.66-2.3-2.31a8.43 8.43 0 0 1-3.64 1.55 14.03 14.03 0 0 1-1.83.24zm2.82 6.88a8.46 8.46 0 0 0 5.13 2.12v-.07A8.95 8.95 0 0 1 16.3 17l-1.8-1.8-5.66 5.65zM14.97 23c2-.1 3.8-.9 5.19-2.13L17 17.72a7.94 7.94 0 0 0-2.04 5.27zm5.9-2.83a8.46 8.46 0 0 0 2.11-5.13h-.02a10.62 10.62 0 0 0-5.2 2l3.1 3.13zm2.12-6.13c-.1-2-.9-3.8-2.13-5.19l-5.65 5.66 1.83 1.83a11.6 11.6 0 0 1 5.95-2.3zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5z"/></svg>'
        },
        301759: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M4.54 3.2l.78-.59 5.49 4.5 1.43 1.07a5.28 5.28 0 0 1 2.19-2.3 9.19 9.19 0 0 1 1.88-.85h.04l.01-.01.14.48.42-.28v.01l.01.02a3.14 3.14 0 0 1 .16.26l.37.72c.2.45.4 1.02.5 1.64a2.13 2.13 0 0 1 1.89.46l.18.16.03.02.18.16c.22.16.42.27.81.25a5.9 5.9 0 0 0 2.2-.86l.66-.36.09.75a5.98 5.98 0 0 1-1.7 5.1 6.87 6.87 0 0 1-1.7 1.23 19.97 19.97 0 0 1 .48 2.48c.25 1.73.42 4.08.06 6.5A1.46 1.46 0 0 1 19.68 25h-7.71a1.5 1.5 0 0 1-1.4-2.06l1-2.47c-.18.02-.37.03-.58.03a3 3 0 0 1-1.53-.4 6.84 6.84 0 0 1-1.6.64c-1.08.27-2.55.29-3.72-.89a4.06 4.06 0 0 1-.96-3 5.1 5.1 0 0 1 2-3.74 98.5 98.5 0 0 0 2.7-2.24L4.55 3.2zM16.5 5.5l-.14-.48.35-.1.2.3-.41.28zm-7.87 6.06a57.48 57.48 0 0 1-2.19 1.82l.49.26c.65.37 1.48.9 1.97 1.56a5.78 5.78 0 0 1 1.14 4.07l.06.03c.19.1.49.2.9.2.68 0 .95-.11 1.03-.16v-.03l.97.19h-.5.5v.03a.75.75 0 0 1-.01.1.74.74 0 0 1-.09.21l-1.39 3.47a.5.5 0 0 0 .47.69h7.71c.24 0 .43-.17.47-.38a22 22 0 0 0-.06-6.22 24.4 24.4 0 0 0-.56-2.71 11.35 11.35 0 0 0-.94-1.52 7.1 7.1 0 0 0-2.31-2.22l-.62-.31.49-.5A3.03 3.03 0 0 0 17 8.6a1.2 1.2 0 0 0 .01-.1c0-.65-.22-1.33-.46-1.86-.1-.21-.18-.4-.26-.54a8.07 8.07 0 0 0-1.34.64c-.9.54-1.74 1.32-1.95 2.36v.03l-.02.03L12.5 9l.47.16v.02a2.97 2.97 0 0 1-.1.26 5.9 5.9 0 0 1-.31.62c-.27.46-.7 1.07-1.34 1.39-.63.31-1.38.3-1.9.23a5.83 5.83 0 0 1-.7-.12zm3.26-2.39L10.2 7.9l-.02-.01L6.3 4.7l2.57 5.88h.01c.14.04.34.08.57.11.47.06.97.05 1.34-.14.36-.18.68-.57.91-.99.08-.14.15-.27.2-.39zm8.32 4.68a5.47 5.47 0 0 0 1.37-1.02 4.88 4.88 0 0 0 1.46-3.53c-.8.39-1.41.58-1.92.61-.7.05-1.14-.18-1.49-.45a5.6 5.6 0 0 1-.22-.19l-.03-.03-.17-.13a1.4 1.4 0 0 0-.33-.22c-.18-.07-.44-.12-.93 0l-.1.4c-.1.3-.28.69-.58 1.09.87.59 1.6 1.46 2.14 2.2a14.92 14.92 0 0 1 .8 1.27zM9.05 19.19v-.09a4.78 4.78 0 0 0-.96-3.3 5.56 5.56 0 0 0-1.65-1.29c-.3-.17-.6-.3-.8-.4l-.05-.03a4.05 4.05 0 0 0-1.4 2.82 3.1 3.1 0 0 0 .66 2.25c.83.82 1.86.84 2.78.62a5.71 5.71 0 0 0 1.42-.58zm4.26-5.87c-.3.24-.74.54-1.18.66-.37.1-.81.1-1.12.08a6.95 6.95 0 0 1-.54-.06h-.05l.08-.5.08-.5.03.01a5.02 5.02 0 0 0 1.26 0c.24-.06.54-.25.83-.47a6.1 6.1 0 0 0 .42-.37l.02-.02.36.35.35.36h-.01l-.03.04a6.09 6.09 0 0 1-.5.42zM6 17h1v-1H6v1z"/></svg>'
        },
        93826: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M7.5 24v-5.5m0 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v-6m-14 6v-6m0 0v-6s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v6m-14 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1"/></svg>'
        },
        405474: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12.5 8h1.36l-.85-3.38.98-.24.9 3.62h7.64a1.34 1.34 0 0 1 .2.02c.13.02.31.07.5.16.18.09.38.24.53.46.15.24.24.52.24.86 0 .34-.09.62-.24.86a1.38 1.38 0 0 1-.79.56L22 24.54l-.03.46H6.5c-1 0-1.64-.68-1.99-1.23a4.4 4.4 0 0 1-.38-.78l-.01-.04c-.1-.03-.22-.07-.34-.13a1.36 1.36 0 0 1-.54-.46A1.51 1.51 0 0 1 3 21.5c0-.34.09-.62.24-.86.15-.22.35-.37.54-.46.1-.05.2-.09.28-.11a6.6 6.6 0 0 1 .96-2.34C5.92 16.35 7.56 15 10.5 15c.72 0 1.36.08 1.93.22l-.4-4.3a1.38 1.38 0 0 1-.8-.57A1.51 1.51 0 0 1 11 9.5c0-.34.09-.62.24-.86.15-.22.35-.37.54-.46a1.73 1.73 0 0 1 .7-.18h.02v.5V8zm.96 7.57a5.73 5.73 0 0 1 2.52 2.16 6.86 6.86 0 0 1 .95 2.34 1.38 1.38 0 0 1 .82.58c.16.23.25.51.25.85 0 .34-.09.62-.24.86-.15.22-.35.37-.54.46-.12.06-.24.1-.34.13l-.01.04a4.4 4.4 0 0 1-.54 1.01h4.7l.93-13h-8.91l.41 4.57zM14.5 9h8a.73.73 0 0 1 .28.07c.06.04.11.08.15.13.03.05.07.14.07.3 0 .16-.04.25-.07.3a.38.38 0 0 1-.15.13.73.73 0 0 1-.27.07H12.5a.73.73 0 0 1-.28-.07.38.38 0 0 1-.15-.13.52.52 0 0 1-.07-.3c0-.16.04-.25.07-.3.04-.05.09-.1.15-.13A.73.73 0 0 1 12.5 9h2.01zm1.4 11a5.8 5.8 0 0 0-.76-1.73C14.41 17.15 13.06 16 10.5 16c-2.56 0-3.91 1.15-4.64 2.27A5.86 5.86 0 0 0 5.1 20h10.78zM4.5 21a.72.72 0 0 0-.28.07.38.38 0 0 0-.15.13.52.52 0 0 0-.07.3c0 .16.04.25.07.3.04.05.09.1.15.13a.73.73 0 0 0 .27.07H16.5a.72.72 0 0 0 .28-.07.38.38 0 0 0 .15-.13.52.52 0 0 0 .07-.3.52.52 0 0 0-.07-.3.38.38 0 0 0-.15-.13.73.73 0 0 0-.27-.07H4.5zm.73 2l.13.23c.28.45.65.77 1.14.77h8c.5 0 .86-.32 1.14-.77.05-.07.1-.15.13-.23H5.23zM11 17v1h-1v-1h1zm-3 1h1v1H8v-1zm4 1v-1h1v1h-1z"/></svg>'
        },
        686209: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M9.5 21H9h.5zm8 0H17h.5zm-6-10H11v1h.5v-1zm4 1h.5v-1h-.5v1zm2 7.5h.5-.5zm.29-1.59A7.97 7.97 0 0 0 21 11.5h-1a6.97 6.97 0 0 1-2.79 5.59l.58.82zM21 11.5A7.5 7.5 0 0 0 13.5 4v1a6.5 6.5 0 0 1 6.5 6.5h1zM13.5 4A7.5 7.5 0 0 0 6 11.5h1A6.5 6.5 0 0 1 13.5 5V4zM6 11.5a7.98 7.98 0 0 0 3.21 6.41l.57-.82A6.98 6.98 0 0 1 7 11.5H6zM9 21a1 1 0 0 0 1 1v-1H9zm8 1a1 1 0 0 0 1-1h-1v1zm-6-.5V23h1v-1.5h-1zm0 1.5a1 1 0 0 0 1 1v-1h-1zm1 1h3v-1h-3v1zm3 0a1 1 0 0 0 1-1h-1v1zm1-1v-1.5h-1V23h1zm-3-11.5v6h1v-6h-1zM9.5 20h8v-1h-8v1zM9 17.5v2h1v-2H9zm0 2V21h1v-1.5H9zm9 1.5v-1.5h-1V21h1zm0-1.5v-2h-1v2h1zM9.5 18h4v-1h-4v1zm4 0h4v-1h-4v1zm-2-6h2v-1h-2v1zm2 0h2v-1h-2v1zM10 22h1.5v-1H10v1zm1.5 0h4v-1h-4v1zm4 0H17v-1h-1.5v1z"/></svg>'
        },
        537603: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5zM14 16V9h1v6h4v1h-5z"/></svg>'
        },
        232386: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5zM12 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm-6 4l-.43.26v.01l.03.03a3.55 3.55 0 0 0 .3.4 5.7 5.7 0 0 0 9.22 0 5.42 5.42 0 0 0 .28-.4l.02-.03v-.01L19 17l-.43-.26v.02a2.45 2.45 0 0 1-.24.32c-.17.21-.43.5-.78.79a4.71 4.71 0 0 1-6.88-.8 4.32 4.32 0 0 1-.23-.31l-.01-.02L10 17z"/></svg>'
        },
        714082: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M5.6 15.43A6.19 6.19 0 0 1 14 6.36a6.19 6.19 0 0 1 8.4 9.08l-.03.02-7.3 7.31a1.5 1.5 0 0 1-2.13 0l-7.3-7.3-.03-.03m.71-.7v-.01a5.19 5.19 0 0 1 7.33-7.34v.01c.2.2.51.19.7 0a5.19 5.19 0 0 1 7.34 7.33l-.03.02-7.3 7.31a.5.5 0 0 1-.71 0l-7.3-7.3-.03-.02z"/></svg>'
        },
        983137: e => {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M22.87 6.44c.09-.78-.53-1.4-1.3-1.31-1.43.15-3.43.48-5.42 1.2a11.8 11.8 0 0 0-5.23 3.44L9.86 11.9l6.24 6.24 2.13-1.06a11.8 11.8 0 0 0 3.44-5.23c.72-1.99 1.05-4 1.2-5.41zm-4.93 11.9l-1.72.86-.04.02h-.04l-2.2.67v.01a19.68 19.68 0 0 0-.13 3.33c.01.14.08.22.17.26.08.04.2.05.32-.03a18.83 18.83 0 0 0 2.79-2.26 8.18 8.18 0 0 0 .44-1.1c.16-.51.33-1.12.41-1.76zm-.44 3.16l.35.35-.01.02-.05.05a16.85 16.85 0 0 1-.83.76c-.54.47-1.3 1.08-2.1 1.61a1.3 1.3 0 0 1-2.05-.98 16.46 16.46 0 0 1 .09-3.08l-.16.05a1.5 1.5 0 0 1-1.53-.36l-3.13-3.13c-.4-.4-.54-1-.36-1.53l.05-.16-.36.04c-.7.06-1.62.11-2.54.06a1.3 1.3 0 0 1-1.13-.8c-.18-.42-.13-.94.17-1.35a87.55 87.55 0 0 1 2.15-2.8l.04-.04v-.02l.4.31-.22-.45.03-.01a5.93 5.93 0 0 1 .34-.16c.23-.1.55-.22.94-.35A9.77 9.77 0 0 1 10.26 9a12.9 12.9 0 0 1 5.55-3.61c2.09-.76 4.18-1.1 5.65-1.26 1.41-.15 2.56 1 2.4 2.41a24.04 24.04 0 0 1-1.25 5.65A12.9 12.9 0 0 1 19 17.74a9.77 9.77 0 0 1-.88 3.61 9.18 9.18 0 0 1-.16.34v.03h-.01l-.45-.22zm0 0l.45.22-.04.08-.06.05-.35-.35zm-11-11l-.4-.31.08-.09.1-.05.22.45zm3.16-.44a9.61 9.61 0 0 0-2.84.84l-.13.16a109.83 109.83 0 0 0-1.97 2.58.4.4 0 0 0-.06.38c.04.1.12.17.27.18a16.05 16.05 0 0 0 3.18-.15l.66-2.2.01-.03.02-.04.86-1.72zm5.4 8.45l-5.57-5.56-.51 1.7-.31.92a.5.5 0 0 0 .12.51l3.13 3.13a.5.5 0 0 0 .5.12l.92-.3h.02l1.7-.52zm-10.91.64l2-2 .7.7-2 2-.7-.7zm0 4l4-4 .7.7-4 4-.7-.7zm4 0l2-2 .7.7-2 2-.7-.7zM16 10.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zM17.5 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>'
        },
        818438: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function() {
                var e = {
                        base: "https://twemoji.maxcdn.com/v/13.0.1/",
                        ext: ".png",
                        size: "72x72",
                        className: "emoji",
                        convert: {
                            fromCodePoint: function(e) {
                                var t = "string" == typeof e ? parseInt(e, 16) : e;
                                if (t < 65536) return a(t);
                                return a(55296 + ((t -= 65536) >> 10), 56320 + (1023 & t))
                            },
                            toCodePoint: v
                        },
                        onerror: function() {
                            this.parentNode && this.parentNode.replaceChild(i(this.alt, !1), this)
                        },
                        parse: function(t, n) {
                            n && "function" != typeof n || (n = {
                                callback: n
                            });
                            return ("string" == typeof t ? p : m)(t, {
                                callback: n.callback || d,
                                attributes: "function" == typeof n.attributes ? n.attributes : g,
                                base: "string" == typeof n.base ? n.base : e.base,
                                ext: n.ext || e.ext,
                                size: n.folder || (r = n.size || e.size, "number" == typeof r ? r + "x" + r : r),
                                className: n.className || e.className,
                                onerror: n.onerror || e.onerror
                            });
                            var r
                        },
                        replace: _,
                        test: function(e) {
                            n.lastIndex = 0;
                            var t = n.test(e);
                            return n.lastIndex = 0, t
                        }
                    },
                    t = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        "'": "&#39;",
                        '"': "&quot;"
                    },
                    n = /(?:\ud83d\udc68\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc68\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc68\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\u200d\ud83e\udd1d\u200d\ud83e\uddd1|\ud83d\udc6b\ud83c[\udffb-\udfff]|\ud83d\udc6c\ud83c[\udffb-\udfff]|\ud83d\udc6d\ud83c[\udffb-\udfff]|\ud83d[\udc6b-\udc6d])|(?:\ud83d[\udc68\udc69]|\ud83e\uddd1)(?:\ud83c[\udffb-\udfff])?\u200d(?:\u2695\ufe0f|\u2696\ufe0f|\u2708\ufe0f|\ud83c[\udf3e\udf73\udf7c\udf84\udf93\udfa4\udfa8\udfeb\udfed]|\ud83d[\udcbb\udcbc\udd27\udd2c\ude80\ude92]|\ud83e[\uddaf-\uddb3\uddbc\uddbd])|(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75]|\u26f9)((?:\ud83c[\udffb-\udfff]|\ufe0f)\u200d[\u2640\u2642]\ufe0f)|(?:\ud83c[\udfc3\udfc4\udfca]|\ud83d[\udc6e\udc70\udc71\udc73\udc77\udc81\udc82\udc86\udc87\ude45-\ude47\ude4b\ude4d\ude4e\udea3\udeb4-\udeb6]|\ud83e[\udd26\udd35\udd37-\udd39\udd3d\udd3e\uddb8\uddb9\uddcd-\uddcf\uddd6-\udddd])(?:\ud83c[\udffb-\udfff])?\u200d[\u2640\u2642]\ufe0f|(?:\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f|\ud83c\udff3\ufe0f\u200d\ud83c\udf08|\ud83c\udff4\u200d\u2620\ufe0f|\ud83d\udc15\u200d\ud83e\uddba|\ud83d\udc3b\u200d\u2744\ufe0f|\ud83d\udc41\u200d\ud83d\udde8|\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc6f\u200d\u2640\ufe0f|\ud83d\udc6f\u200d\u2642\ufe0f|\ud83e\udd3c\u200d\u2640\ufe0f|\ud83e\udd3c\u200d\u2642\ufe0f|\ud83e\uddde\u200d\u2640\ufe0f|\ud83e\uddde\u200d\u2642\ufe0f|\ud83e\udddf\u200d\u2640\ufe0f|\ud83e\udddf\u200d\u2642\ufe0f|\ud83d\udc08\u200d\u2b1b)|[#*0-9]\ufe0f?\u20e3|(?:[©®\u2122\u265f]\ufe0f)|(?:\ud83c[\udc04\udd70\udd71\udd7e\udd7f\ude02\ude1a\ude2f\ude37\udf21\udf24-\udf2c\udf36\udf7d\udf96\udf97\udf99-\udf9b\udf9e\udf9f\udfcd\udfce\udfd4-\udfdf\udff3\udff5\udff7]|\ud83d[\udc3f\udc41\udcfd\udd49\udd4a\udd6f\udd70\udd73\udd76-\udd79\udd87\udd8a-\udd8d\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa\udecb\udecd-\udecf\udee0-\udee5\udee9\udef0\udef3]|[\u203c\u2049\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23ed-\u23ef\u23f1\u23f2\u23f8-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267b\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f8\u26fa\u26fd\u2702\u2708\u2709\u270f\u2712\u2714\u2716\u271d\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u2764\u27a1\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u303d\u3297\u3299])(?:\ufe0f|(?!\ufe0e))|(?:(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75\udd90]|[\u261d\u26f7\u26f9\u270c\u270d])(?:\ufe0f|(?!\ufe0e))|(?:\ud83c[\udf85\udfc2-\udfc4\udfc7\udfca]|\ud83d[\udc42\udc43\udc46-\udc50\udc66-\udc69\udc6e\udc70-\udc78\udc7c\udc81-\udc83\udc85-\udc87\udcaa\udd7a\udd95\udd96\ude45-\ude47\ude4b-\ude4f\udea3\udeb4-\udeb6\udec0\udecc]|\ud83e[\udd0c\udd0f\udd18-\udd1c\udd1e\udd1f\udd26\udd30-\udd39\udd3d\udd3e\udd77\uddb5\uddb6\uddb8\uddb9\uddbb\uddcd-\uddcf\uddd1-\udddd]|[\u270a\u270b]))(?:\ud83c[\udffb-\udfff])?|(?:\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc77\udb40\udc6c\udb40\udc73\udb40\udc7f|\ud83c\udde6\ud83c[\udde8-\uddec\uddee\uddf1\uddf2\uddf4\uddf6-\uddfa\uddfc\uddfd\uddff]|\ud83c\udde7\ud83c[\udde6\udde7\udde9-\uddef\uddf1-\uddf4\uddf6-\uddf9\uddfb\uddfc\uddfe\uddff]|\ud83c\udde8\ud83c[\udde6\udde8\udde9\uddeb-\uddee\uddf0-\uddf5\uddf7\uddfa-\uddff]|\ud83c\udde9\ud83c[\uddea\uddec\uddef\uddf0\uddf2\uddf4\uddff]|\ud83c\uddea\ud83c[\udde6\udde8\uddea\uddec\udded\uddf7-\uddfa]|\ud83c\uddeb\ud83c[\uddee-\uddf0\uddf2\uddf4\uddf7]|\ud83c\uddec\ud83c[\udde6\udde7\udde9-\uddee\uddf1-\uddf3\uddf5-\uddfa\uddfc\uddfe]|\ud83c\udded\ud83c[\uddf0\uddf2\uddf3\uddf7\uddf9\uddfa]|\ud83c\uddee\ud83c[\udde8-\uddea\uddf1-\uddf4\uddf6-\uddf9]|\ud83c\uddef\ud83c[\uddea\uddf2\uddf4\uddf5]|\ud83c\uddf0\ud83c[\uddea\uddec-\uddee\uddf2\uddf3\uddf5\uddf7\uddfc\uddfe\uddff]|\ud83c\uddf1\ud83c[\udde6-\udde8\uddee\uddf0\uddf7-\uddfb\uddfe]|\ud83c\uddf2\ud83c[\udde6\udde8-\udded\uddf0-\uddff]|\ud83c\uddf3\ud83c[\udde6\udde8\uddea-\uddec\uddee\uddf1\uddf4\uddf5\uddf7\uddfa\uddff]|\ud83c\uddf4\ud83c\uddf2|\ud83c\uddf5\ud83c[\udde6\uddea-\udded\uddf0-\uddf3\uddf7-\uddf9\uddfc\uddfe]|\ud83c\uddf6\ud83c\udde6|\ud83c\uddf7\ud83c[\uddea\uddf4\uddf8\uddfa\uddfc]|\ud83c\uddf8\ud83c[\udde6-\uddea\uddec-\uddf4\uddf7-\uddf9\uddfb\uddfd-\uddff]|\ud83c\uddf9\ud83c[\udde6\udde8\udde9\uddeb-\udded\uddef-\uddf4\uddf7\uddf9\uddfb\uddfc\uddff]|\ud83c\uddfa\ud83c[\udde6\uddec\uddf2\uddf3\uddf8\uddfe\uddff]|\ud83c\uddfb\ud83c[\udde6\udde8\uddea\uddec\uddee\uddf3\uddfa]|\ud83c\uddfc\ud83c[\uddeb\uddf8]|\ud83c\uddfd\ud83c\uddf0|\ud83c\uddfe\ud83c[\uddea\uddf9]|\ud83c\uddff\ud83c[\udde6\uddf2\uddfc]|\ud83c[\udccf\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude32-\ude36\ude38-\ude3a\ude50\ude51\udf00-\udf20\udf2d-\udf35\udf37-\udf7c\udf7e-\udf84\udf86-\udf93\udfa0-\udfc1\udfc5\udfc6\udfc8\udfc9\udfcf-\udfd3\udfe0-\udff0\udff4\udff8-\udfff]|\ud83d[\udc00-\udc3e\udc40\udc44\udc45\udc51-\udc65\udc6a\udc6f\udc79-\udc7b\udc7d-\udc80\udc84\udc88-\udca9\udcab-\udcfc\udcff-\udd3d\udd4b-\udd4e\udd50-\udd67\udda4\uddfb-\ude44\ude48-\ude4a\ude80-\udea2\udea4-\udeb3\udeb7-\udebf\udec1-\udec5\uded0-\uded2\uded5-\uded7\udeeb\udeec\udef4-\udefc\udfe0-\udfeb]|\ud83e[\udd0d\udd0e\udd10-\udd17\udd1d\udd20-\udd25\udd27-\udd2f\udd3a\udd3c\udd3f-\udd45\udd47-\udd76\udd78\udd7a-\uddb4\uddb7\uddba\uddbc-\uddcb\uddd0\uddde-\uddff\ude70-\ude74\ude78-\ude7a\ude80-\ude86\ude90-\udea8\udeb0-\udeb6\udec0-\udec2\uded0-\uded6]|[\u23e9-\u23ec\u23f0\u23f3\u267e\u26ce\u2705\u2728\u274c\u274e\u2753-\u2755\u2795-\u2797\u27b0\u27bf\ue50a])|\ufe0f/g,
                    r = /\uFE0F/g,
                    o = String.fromCharCode(8205),
                    u = /[&<>'"]/g,
                    s = /^(?:iframe|noframes|noscript|script|select|style|textarea)$/,
                    a = String.fromCharCode;
                return e;

                function i(e, t) {
                    return document.createTextNode(t ? e.replace(r, "") : e)
                }

                function c(e) {
                    return e.replace(u, h)
                }

                function d(e, t) {
                    return "".concat(t.base, t.size, "/", e, t.ext)
                }

                function l(e, t) {
                    for (var n, r, o = e.childNodes, u = o.length; u--;) 3 === (r = (n = o[u]).nodeType) ? t.push(n) : 1 !== r || "ownerSVGElement" in n || s.test(n.nodeName.toLowerCase()) || l(n, t);
                    return t
                }

                function f(e) {
                    return v(e.indexOf(o) < 0 ? e.replace(r, "") : e)
                }

                function m(e, t) {
                    for (var r, o, u, s, a, c, d, m, p, h, g, _, v, y = l(e, []), S = y.length; S--;) {
                        for (u = !1, s = document.createDocumentFragment(), c = (a = y[S]).nodeValue, m = 0; d = n.exec(c);) {
                            if ((p = d.index) !== m && s.appendChild(i(c.slice(m, p), !0)), _ = f(g = d[0]), m = p + g.length, v = t.callback(_, t), _ && v) {
                                for (o in (h = new Image).onerror = t.onerror, h.setAttribute("draggable", "false"), r = t.attributes(g, _)) r.hasOwnProperty(o) && 0 !== o.indexOf("on") && !h.hasAttribute(o) && h.setAttribute(o, r[o]);
                                h.className = t.className, h.alt = g, h.src = v, u = !0, s.appendChild(h)
                            }
                            h || s.appendChild(i(g, !1)), h = null
                        }
                        u && (m < c.length && s.appendChild(i(c.slice(m), !0)), a.parentNode.replaceChild(s, a))
                    }
                    return e
                }

                function p(e, t) {
                    return _(e, (function(e) {
                        var n, r, o = e,
                            u = f(e),
                            s = t.callback(u, t);
                        if (u && s) {
                            for (r in o = "<img ".concat('class="', t.className, '" ', 'draggable="false" ', 'alt="', e, '"', ' src="', s, '"'), n = t.attributes(e, u)) n.hasOwnProperty(r) && 0 !== r.indexOf("on") && -1 === o.indexOf(" " + r + "=") && (o = o.concat(" ", r, '="', c(n[r]), '"'));
                            o = o.concat("/>")
                        }
                        return o
                    }))
                }

                function h(e) {
                    return t[e]
                }

                function g() {
                    return null
                }

                function _(e, t) {
                    return String(e).replace(n, t)
                }

                function v(e, t) {
                    for (var n = [], r = 0, o = 0, u = 0; u < e.length;) r = e.charCodeAt(u++), o ? (n.push((65536 + (o - 55296 << 10) + (r - 56320)).toString(16)), o = 0) : 55296 <= r && r <= 56319 ? o = r : n.push(r.toString(16));
                    return n.join(t || "-")
                }
            }()
        },
        728019: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function(e, t) {
                for (var n = -1, r = null == e ? 0 : e.length, o = Array(r); ++n < r;) o[n] = t(e[n], n, e);
                return o
            }
        },
        549084: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var r = n(355762),
                o = n(213383);
            const u = function(e, t) {
                for (var n = 0, u = (t = (0, r.default)(t, e)).length; null != e && n < u;) e = e[(0, o.default)(t[n++])];
                return n && n == u ? e : void 0
            }
        },
        638459: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function(e, t, n) {
                var r = -1,
                    o = e.length;
                t < 0 && (t = -t > o ? 0 : o + t), (n = n > o ? o : n) < 0 && (n += o), o = t > n ? 0 : n - t >>> 0, t >>>= 0;
                for (var u = Array(o); ++r < o;) u[r] = e[r + t];
                return u
            }
        },
        130440: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => c
            });
            var r = n(355762),
                o = n(82593),
                u = n(549084),
                s = n(638459);
            const a = function(e, t) {
                return t.length < 2 ? e : (0, u.default)(e, (0, s.default)(t, 0, -1))
            };
            var i = n(213383);
            const c = function(e, t) {
                return t = (0, r.default)(t, e), null == (e = a(e, t)) || delete e[(0, i.default)((0, o.default)(t))]
            }
        },
        355762: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => g
            });
            var r = n(456052),
                o = n(261070),
                u = n(259332);
            var s = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                a = /\\(\\)?/g;
            const i = function(e) {
                var t = (0, u.default)(e, (function(e) {
                        return 500 === n.size && n.clear(), e
                    })),
                    n = t.cache;
                return t
            }((function(e) {
                var t = [];
                return 46 === e.charCodeAt(0) && t.push(""), e.replace(s, (function(e, n, r, o) {
                    t.push(r ? o.replace(a, "$1") : n || e)
                })), t
            }));
            var c = n(366711),
                d = n(728019),
                l = n(898111),
                f = c.default ? c.default.prototype : void 0,
                m = f ? f.toString : void 0;
            const p = function e(t) {
                if ("string" == typeof t) return t;
                if ((0, r.default)(t)) return (0, d.default)(t, e) + "";
                if ((0, l.default)(t)) return m ? m.call(t) : "";
                var n = t + "";
                return "0" == n && 1 / t == -1 / 0 ? "-0" : n
            };
            const h = function(e) {
                return null == e ? "" : p(e)
            };
            const g = function(e, t) {
                return (0, r.default)(e) ? e : (0, o.default)(e, t) ? [e] : i(h(e))
            }
        },
        261070: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var r = n(456052),
                o = n(898111),
                u = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                s = /^\w*$/;
            const a = function(e, t) {
                if ((0, r.default)(e)) return !1;
                var n = typeof e;
                return !("number" != n && "symbol" != n && "boolean" != n && null != e && !(0, o.default)(e)) || (s.test(e) || !u.test(e) || null != t && e in Object(t))
            }
        },
        213383: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var r = n(898111);
            const o = function(e) {
                if ("string" == typeof e || (0, r.default)(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t
            }
        },
        683350: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var r = n(194138),
                o = n(513795);
            const u = function(e) {
                return !0 === e || !1 === e || (0, o.default)(e) && "[object Boolean]" == (0, r.default)(e)
            }
        },
        283873: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => s
            });
            var r = n(194138),
                o = n(456052),
                u = n(513795);
            const s = function(e) {
                return "string" == typeof e || !(0, o.default)(e) && (0, u.default)(e) && "[object String]" == (0, r.default)(e)
            }
        },
        82593: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function(e) {
                var t = null == e ? 0 : e.length;
                return t ? e[t - 1] : void 0
            }
        },
        755883: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function() {}
        },
        481251: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var r = n(256882);
            const o = function(e, t) {
                var n;
                if ("function" != typeof t) throw new TypeError("Expected a function");
                return e = (0, r.default)(e),
                    function() {
                        return --e > 0 && (n = t.apply(this, arguments)), e <= 1 && (t = void 0), n
                    }
            };
            const u = function(e) {
                return o(2, e)
            }
        },
        256882: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => s
            });
            var r = n(678677),
                o = 1 / 0;
            const u = function(e) {
                return e ? (e = (0, r.default)(e)) === o || e === -1 / 0 ? 17976931348623157e292 * (e < 0 ? -1 : 1) : e == e ? e : 0 : 0 === e ? e : 0
            };
            const s = function(e) {
                var t = u(e),
                    n = t % 1;
                return t == t ? n ? t - n : t : 0
            }
        },
        936714: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var r = n(130440);
            const o = function(e, t) {
                return null == e || (0, r.default)(e, t)
            }
        },
        925931: (e, t, n) => {
            "use strict";
            n.d(t, {
                nanoid: () => r
            });
            let r = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce(((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_"), "")
        },
        829782: e => {
            "use strict";
            e.exports = JSON.parse('{"en":{"language":"en","language_name":"English","flag":"us","geoip_code":"us","iso":"en","iso_639_3":"eng","global_name":"English","is_only_recommended_tw_autorepost":true},"in":{"language":"en","language_name":"English ‎(India)‎","flag":"in","geoip_code":"in","iso":"en","iso_639_3":"eng","global_name":"Indian"},"de_DE":{"language":"de","language_name":"Deutsch","flag":"de","geoip_code":"de","countries_with_this_language":["at","ch"],"iso":"de","iso_639_3":"deu","global_name":"German","is_in_european_union":true},"fr":{"language":"fr","language_name":"Français","flag":"fr","geoip_code":"fr","iso":"fr","iso_639_3":"fra","global_name":"French","is_in_european_union":true},"ca_ES":{"language":"ca_ES","language_name":"Català","flag":"es","geoip_code":"es","iso":"ca","iso_639_3":"cat","global_name":"Catalan"},"es":{"language":"es","language_name":"Español","flag":"es","geoip_code":"es","countries_with_this_language":["mx","ar","ve","cl","co","pe","uy","py","cr","gt","c","bo","pa","pr"],"iso":"es","iso_639_3":"spa","global_name":"Spanish","is_in_european_union":true},"it":{"language":"it","language_name":"Italiano","flag":"it","geoip_code":"it","iso":"it","iso_639_3":"ita","global_name":"Italian","is_in_european_union":true},"pl":{"language":"pl","language_name":"Polski","flag":"pl","geoip_code":"pl","iso":"pl","iso_639_3":"pol","global_name":"Polish","is_in_european_union":true},"hu_HU":{"language":"hu_HU","language_name":"Magyar","flag":"hu","geoip_code":"hu","iso":"hu","iso_639_3":"hun","global_name":"Hungarian","is_in_european_union":true},"sv_SE":{"language":"sv","language_name":"Svenska","flag":"se","geoip_code":"se","iso":"sv","iso_639_3":"swe","global_name":"Swedish","is_in_european_union":true},"tr":{"language":"tr","language_name":"Türkçe","flag":"tr","geoip_code":"tr","iso":"tr","iso_639_3":"tur","global_name":"Turkish","is_only_recommended_tw_autorepost":true},"ru":{"language":"ru","language_name":"Русский","flag":"ru","geoip_code":"ru","countries_with_this_language":["am","by","kg","kz","md","tj","tm","uz"],"iso":"ru","iso_639_3":"rus","global_name":"Russian","is_only_recommended_tw_autorepost":true},"br":{"language":"pt","language_name":"Português","flag":"br","geoip_code":"br","iso":"pt","iso_639_3":"por","global_name":"Portuguese"},"id":{"language":"id_ID","language_name":"Bahasa Indonesia","flag":"id","geoip_code":"id","iso":"id","iso_639_3":"ind","global_name":"Indonesian"},"ms_MY":{"language":"ms_MY","language_name":"Bahasa Melayu","flag":"my","geoip_code":"my","iso":"ms","iso_639_3":"zlm","global_name":"Malaysian"},"th_TH":{"language":"th","language_name":"ภาษาไทย","flag":"th","geoip_code":"th","iso":"th","iso_639_3":"tha","global_name":"Thai"},"vi_VN":{"language":"vi","language_name":"Tiếng Việt","flag":"vn","geoip_code":"vn","iso":"vi","iso_639_3":"vie","global_name":"Vietnamese"},"ja":{"language":"ja","language_name":"日本語","flag":"jp","geoip_code":"jp","iso":"ja","iso_639_3":"jpn","global_name":"Japanese"},"kr":{"language":"ko","language_name":"한국어","flag":"kr","geoip_code":"kr","iso":"ko","iso_639_3":"kor","global_name":"Korean"},"zh_CN":{"language":"zh","language_name":"简体中文","flag":"cn","geoip_code":"cn","countries_with_this_language":["zh"],"iso":"zh-Hans","iso_639_3":"cmn","global_name":"Chinese"},"zh_TW":{"language":"zh_TW","language_name":"繁體中文","flag":"tw","geoip_code":"tw","countries_with_this_language":["hk"],"iso":"zh-Hant","iso_639_3":"cmn","global_name":"Taiwanese"},"ar_AE":{"language":"ar","language_name":"العربية","flag":"sa","geoip_code":"sa","countries_with_this_language":["ae","bh","dj","dz","eg","er","iq","jo","km","kw","lb","ly","ma","mr","om","qa","sa","sd","so","sy","td","tn","ye"],"dir":"rtl","iso":"ar","iso_639_3":"arb","global_name":"Arabic"},"he_IL":{"language":"he_IL","language_name":"עברית","flag":"il","geoip_code":"il","dir":"rtl","iso":"he","iso_639_3":"heb","global_name":"Israeli"}}')
        }
    }
]);