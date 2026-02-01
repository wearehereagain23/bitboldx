(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [15910, 75514, 24377, 45953, 27763, 20708, 91317, 38387, 78927], {
        650151: (e, t) => {
            "use strict";

            function n(e, t) {
                if (void 0 === e) throw new Error("".concat(null != t ? t : "Value", " is undefined"));
                return e
            }

            function r(e, t) {
                if (null === e) throw new Error("".concat(null != t ? t : "Value", " is null"));
                return e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ensureNever = t.ensure = t.ensureNotNull = t.ensureDefined = t.assert = void 0, t.assert = function(e, t) {
                if (!e) throw new Error("Assertion failed".concat(t ? ": ".concat(t) : ""))
            }, t.ensureDefined = n, t.ensureNotNull = r, t.ensure = function(e, t) {
                return r(n(e, t), t)
            }, t.ensureNever = function(e) {}
        },
        150335: (e, t) => {
            "use strict";

            function n(e) {
                return Math.round(1e10 * e) / 1e10
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.alignTo = t.fixComputationError = t.isNaN = t.isInteger = t.isNumber = void 0, t.isNumber = function(e) {
                return "number" == typeof e && isFinite(e)
            }, t.isInteger = function(e) {
                return "number" == typeof e && e % 1 == 0
            }, t.isNaN = function(e) {
                return !(e <= 0 || e > 0)
            }, t.fixComputationError = n, t.alignTo = function(e, t) {
                var r = e / t,
                    i = Math.floor(r),
                    o = r - i;
                return o > 2e-10 ? n(o > .5 ? (i + 1) * t : i * t) : e
            }
        },
        724377: (e, t, n) => {
            "use strict";
            var r = n(150335);

            function i(e, t, n) {
                return r.isNaN(t) || t < e ? e : t > n ? n : Math.round(t)
            }

            function o(e, t, n) {
                return r.isNaN(t) || t < e ? e : t > n ? n : Math.round(1e4 * t) / 1e4
            }

            function s(e) {
                return i(0, e, 255)
            }

            function a(e) {
                return i(0, e, 255)
            }

            function u(e) {
                return i(0, e, 255)
            }

            function l(e) {
                return o(0, e, 1)
            }

            function c(e) {
                return o(0, e, 1)
            }

            function f(e) {
                return o(0, e, 1)
            }

            function h(e) {
                return o(0, e, 1)
            }

            function d(e) {
                return o(0, e, 1)
            }

            function p(e) {
                return o(0, e, 1)
            }

            function g(e) {
                var t = e[0] / 255,
                    n = e[1] / 255,
                    r = e[2] / 255,
                    i = Math.min(t, n, r),
                    o = Math.max(t, n, r),
                    s = 0,
                    a = 0,
                    u = (i + o) / 2;
                if (i === o) s = 0, a = 0;
                else {
                    var l = o - i;
                    switch (a = u > .5 ? l / (2 - o - i) : l / (o + i), o) {
                        case t:
                            s = ((n - r) / l + (n < r ? 6 : 0)) / 6;
                            break;
                        case n:
                            s = ((r - t) / l + 2) / 6;
                            break;
                        case r:
                            s = ((t - n) / l + 4) / 6
                    }
                }
                return [s, a, u]
            }

            function v(e, t, n) {
                return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + 6 * (t - e) * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
            }

            function m(e) {
                var t, n, r, i = e[0],
                    o = e[1],
                    l = e[2];
                if (0 === o) t = n = r = l;
                else {
                    var c = l < .5 ? l * (1 + o) : l + o - l * o,
                        f = 2 * l - c;
                    t = v(f, c, i + 1 / 3), n = v(f, c, i), r = v(f, c, i - 1 / 3)
                }
                return [s(255 * t), a(255 * n), u(255 * r)]
            }
            t.normalizeAlphaComponent = l, t.rgb = function(e, t, n) {
                return [s(e), a(t), u(n)]
            }, t.areEqualRgb = function(e, t) {
                return e[0] === t[0] && e[1] === t[1] && e[2] === t[2]
            }, t.rgba = function(e, t, n, r) {
                if (Array.isArray(e)) {
                    var i = e;
                    return r = t, [i[0], i[1], i[2], l(r)]
                }
                var o = t;
                return n = n || 0, r = r || 0, [s(e), a(o), u(n), l(r)]
            }, t.areEqualRgba = function(e, t) {
                return e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3]
            }, t.rgbToHsl = g, t.hslToRgb = m;
            var b = [.199, .687, .114];

            function y(e) {
                return b[0] * e[0] + b[1] * e[1] + b[2] * e[2]
            }

            function _(e, t, n) {
                void 0 === n && (n = .05);
                var r = g(e),
                    i = r[0] + t * n;
                return r[0] = c(i - Math.floor(i)), m(r)
            }

            function w(e, t, n) {
                void 0 === n && (n = .05);
                var r = e[0],
                    i = e[1],
                    o = e[2],
                    s = e[3],
                    a = _([r, i, o], t, n);
                return [a[0], a[1], a[2], s]
            }
            t.distanceRgb = function(e, t) {
                var n = e[0],
                    r = e[1],
                    i = e[2],
                    o = t[0] - n,
                    s = t[1] - r,
                    a = t[2] - i;
                return Math.sqrt(o * o + s * s + a * a)
            }, t.invertRgb = function(e) {
                return [255 - e[0], 255 - e[1], 255 - e[2]]
            }, t.blendRgba = function(e, t) {
                var n = e[0],
                    r = e[1],
                    i = e[2],
                    o = e[3],
                    c = t[0],
                    f = t[1],
                    h = t[2],
                    d = t[3],
                    p = l(1 - (1 - d) * (1 - o));
                return [s(c * d / p + n * o * (1 - d) / p), a(f * d / p + r * o * (1 - d) / p), u(h * d / p + i * o * (1 - d) / p), p]
            }, t.shiftRgb = _, t.shiftRgba = w, t.shiftColor = function(e, t, n) {
                return void 0 === n && (n = .05), N(w(R(e), t, n))
            };
            var x, k, E, C, S = {
                aliceblue: "#f0f8ff",
                antiquewhite: "#faebd7",
                aqua: "#00ffff",
                aquamarine: "#7fffd4",
                azure: "#f0ffff",
                beige: "#f5f5dc",
                bisque: "#ffe4c4",
                black: "#000000",
                blanchedalmond: "#ffebcd",
                blue: "#0000ff",
                blueviolet: "#8a2be2",
                brown: "#a52a2a",
                burlywood: "#deb887",
                cadetblue: "#5f9ea0",
                chartreuse: "#7fff00",
                chocolate: "#d2691e",
                coral: "#ff7f50",
                cornflowerblue: "#6495ed",
                cornsilk: "#fff8dc",
                crimson: "#dc143c",
                cyan: "#00ffff",
                darkblue: "#00008b",
                darkcyan: "#008b8b",
                darkgoldenrod: "#b8860b",
                darkgray: "#a9a9a9",
                darkgreen: "#006400",
                darkkhaki: "#bdb76b",
                darkmagenta: "#8b008b",
                darkolivegreen: "#556b2f",
                darkorange: "#ff8c00",
                darkorchid: "#9932cc",
                darkred: "#8b0000",
                darksalmon: "#e9967a",
                darkseagreen: "#8fbc8f",
                darkslateblue: "#483d8b",
                darkslategray: "#2f4f4f",
                darkturquoise: "#00ced1",
                darkviolet: "#9400d3",
                deeppink: "#ff1493",
                deepskyblue: "#00bfff",
                dimgray: "#696969",
                dodgerblue: "#1e90ff",
                feldspar: "#d19275",
                firebrick: "#b22222",
                floralwhite: "#fffaf0",
                forestgreen: "#228b22",
                fuchsia: "#ff00ff",
                gainsboro: "#dcdcdc",
                ghostwhite: "#f8f8ff",
                gold: "#ffd700",
                goldenrod: "#daa520",
                gray: "#808080",
                green: "#008000",
                greenyellow: "#adff2f",
                honeydew: "#f0fff0",
                hotpink: "#ff69b4",
                indianred: "#cd5c5c",
                indigo: "#4b0082",
                ivory: "#fffff0",
                khaki: "#f0e68c",
                lavender: "#e6e6fa",
                lavenderblush: "#fff0f5",
                lawngreen: "#7cfc00",
                lemonchiffon: "#fffacd",
                lightblue: "#add8e6",
                lightcoral: "#f08080",
                lightcyan: "#e0ffff",
                lightgoldenrodyellow: "#fafad2",
                lightgreen: "#90ee90",
                lightgrey: "#d3d3d3",
                lightpink: "#ffb6c1",
                lightsalmon: "#ffa07a",
                lightseagreen: "#20b2aa",
                lightskyblue: "#87cefa",
                lightslateblue: "#8470ff",
                lightslategray: "#778899",
                lightsteelblue: "#b0c4de",
                lightyellow: "#ffffe0",
                lime: "#00ff00",
                limegreen: "#32cd32",
                linen: "#faf0e6",
                magenta: "#ff00ff",
                maroon: "#800000",
                mediumaquamarine: "#66cdaa",
                mediumblue: "#0000cd",
                mediumorchid: "#ba55d3",
                mediumpurple: "#9370d8",
                mediumseagreen: "#3cb371",
                mediumslateblue: "#7b68ee",
                mediumspringgreen: "#00fa9a",
                mediumturquoise: "#48d1cc",
                mediumvioletred: "#c71585",
                midnightblue: "#191970",
                mintcream: "#f5fffa",
                mistyrose: "#ffe4e1",
                moccasin: "#ffe4b5",
                navajowhite: "#ffdead",
                navy: "#000080",
                oldlace: "#fdf5e6",
                olive: "#808000",
                olivedrab: "#6b8e23",
                orange: "#ffa500",
                orangered: "#ff4500",
                orchid: "#da70d6",
                palegoldenrod: "#eee8aa",
                palegreen: "#98fb98",
                paleturquoise: "#afeeee",
                palevioletred: "#d87093",
                papayawhip: "#ffefd5",
                peachpuff: "#ffdab9",
                peru: "#cd853f",
                pink: "#ffc0cb",
                plum: "#dda0dd",
                powderblue: "#b0e0e6",
                purple: "#800080",
                red: "#ff0000",
                rosybrown: "#bc8f8f",
                royalblue: "#4169e1",
                saddlebrown: "#8b4513",
                salmon: "#fa8072",
                sandybrown: "#f4a460",
                seagreen: "#2e8b57",
                seashell: "#fff5ee",
                sienna: "#a0522d",
                silver: "#c0c0c0",
                skyblue: "#87ceeb",
                slateblue: "#6a5acd",
                slategray: "#708090",
                snow: "#fffafa",
                springgreen: "#00ff7f",
                steelblue: "#4682b4",
                tan: "#d2b48c",
                teal: "#008080",
                thistle: "#d8bfd8",
                tomato: "#ff6347",
                turquoise: "#40e0d0",
                violet: "#ee82ee",
                violetred: "#d02090",
                wheat: "#f5deb3",
                white: "#ffffff",
                whitesmoke: "#f5f5f5",
                yellow: "#ffff00",
                yellowgreen: "#9acd32"
            };

            function M(e, t) {
                return t in e
            }

            function O(e) {
                var t = x.re.exec(e);
                return null !== t ? x.parse(t) : null
            }

            function A(e) {
                var t = k.re.exec(e);
                return null !== t ? k.parse(t) : null
            }

            function D(e) {
                var t = E.re.exec(e);
                return null !== t ? E.parse(t) : null
            }

            function T(e) {
                var t = C.re.exec(e);
                return null !== t ? C.parse(t) : null
            }

            function N(e) {
                return "rgba(" + e[0] + ", " + e[1] + ", " + e[2] + ", " + e[3] + ")"
            }

            function P(e) {
                if (e = e.toLowerCase(), M(S, e)) {
                    var t = A(S[e]);
                    if (null !== t) return t;
                    throw new Error("Invalid named color definition")
                }
                var n = O(e);
                if (null !== n) return n;
                var r = A(e);
                if (null !== r) return r;
                var i = D(e);
                if (null !== i) return i;
                var o = T(e);
                return null !== o ? [o[0], o[1], o[2]] : null
            }

            function j(e) {
                if (e = e.toLowerCase(), M(S, e)) {
                    var t = A(S[e]);
                    if (null !== t) return [t[0], t[1], t[2], 1];
                    throw new Error("Invalid named color definition")
                }
                var n = O(e);
                if (null !== n) return [n[0], n[1], n[2], 1];
                var r = A(e);
                if (null !== r) return [r[0], r[1], r[2], 1];
                var i = D(e);
                if (null !== i) return [i[0], i[1], i[2], 1];
                var o = T(e);
                return null !== o ? o : null
            }

            function R(e) {
                var t = j(e);
                if (null !== t) return t;
                throw new Error("Passed color string does not match any of the known color representations")
            }! function(e) {
                e.re = /^rgb\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*\)$/, e.parse = function(e) {
                    return [s(parseInt(e[1], 10)), a(parseInt(e[2], 10)), u(parseInt(e[3], 10))]
                }
            }(x || (x = {})),
            function(e) {
                e.re = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/, e.parse = function(e) {
                    return [s(parseInt(e[1], 16)), a(parseInt(e[2], 16)), u(parseInt(e[3], 16))]
                }
            }(k || (k = {})), t.rgbToHexString = function(e) {
                    var t = e[0],
                        n = e[1],
                        r = e[2],
                        i = t.toString(16),
                        o = n.toString(16),
                        s = r.toString(16);
                    return "#" + (1 === i.length ? "0" : "") + i + (1 === o.length ? "0" : "") + o + (1 === s.length ? "0" : "") + s
                },
                function(e) {
                    e.re = /^#([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/, e.parse = function(e) {
                        return [s(parseInt(e[1] + e[1], 16)), a(parseInt(e[2] + e[2], 16)), u(parseInt(e[3] + e[3], 16))]
                    }
                }(E || (E = {})),
                function(e) {
                    e.re = /^rgba\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?[\d]{0,10}(?:\.\d+)?)\s*\)$/, e.parse = function(e) {
                        return [s(parseInt(e[1], 10)), a(parseInt(e[2], 10)), u(parseInt(e[3], 10)), l(parseFloat(e[4]))]
                    }
                }(C || (C = {})), t.rgbaToString = N, t.rgbToBlackWhiteString = function(e, t) {
                    if (t < 0 || t > 255) throw new Error("invalid threshold value, valid values are [0, 255]");
                    return y(e) >= t ? "white" : "black"
                }, t.tryParseRgb = P, t.parseRgb = function(e) {
                    var t = P(e);
                    if (null !== t) return t;
                    throw new Error("Passed color string does not match any of the known color representations")
                }, t.tryParseRgba = j, t.parseRgba = R
        },
        960521: function(e, t, n) {
            var r;
            ! function() {
                "use strict";
                var i, o = 1e6,
                    s = 1e6,
                    a = "[big.js] ",
                    u = a + "Invalid ",
                    l = u + "decimal places",
                    c = u + "rounding mode",
                    f = a + "Division by zero",
                    h = {},
                    d = void 0,
                    p = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;

                function g(e, t, n, r) {
                    var i = e.c;
                    if (n === d && (n = e.constructor.RM), 0 !== n && 1 !== n && 2 !== n && 3 !== n) throw Error(c);
                    if (t < 1) r = 3 === n && (r || !!i[0]) || 0 === t && (1 === n && i[0] >= 5 || 2 === n && (i[0] > 5 || 5 === i[0] && (r || i[1] !== d))), i.length = 1, r ? (e.e = e.e - t + 1, i[0] = 1) : i[0] = e.e = 0;
                    else if (t < i.length) {
                        if (r = 1 === n && i[t] >= 5 || 2 === n && (i[t] > 5 || 5 === i[t] && (r || i[t + 1] !== d || 1 & i[t - 1])) || 3 === n && (r || !!i[0]),
                            i.length = t--, r)
                            for (; ++i[t] > 9;) i[t] = 0, t-- || (++e.e, i.unshift(1));
                        for (t = i.length; !i[--t];) i.pop()
                    }
                    return e
                }

                function v(e, t, n) {
                    var r = e.e,
                        i = e.c.join(""),
                        o = i.length;
                    if (t) i = i.charAt(0) + (o > 1 ? "." + i.slice(1) : "") + (r < 0 ? "e" : "e+") + r;
                    else if (r < 0) {
                        for (; ++r;) i = "0" + i;
                        i = "0." + i
                    } else if (r > 0)
                        if (++r > o)
                            for (r -= o; r--;) i += "0";
                        else r < o && (i = i.slice(0, r) + "." + i.slice(r));
                    else o > 1 && (i = i.charAt(0) + "." + i.slice(1));
                    return e.s < 0 && n ? "-" + i : i
                }
                h.abs = function() {
                        var e = new this.constructor(this);
                        return e.s = 1, e
                    }, h.cmp = function(e) {
                        var t, n = this,
                            r = n.c,
                            i = (e = new n.constructor(e)).c,
                            o = n.s,
                            s = e.s,
                            a = n.e,
                            u = e.e;
                        if (!r[0] || !i[0]) return r[0] ? o : i[0] ? -s : 0;
                        if (o != s) return o;
                        if (t = o < 0, a != u) return a > u ^ t ? 1 : -1;
                        for (s = (a = r.length) < (u = i.length) ? a : u, o = -1; ++o < s;)
                            if (r[o] != i[o]) return r[o] > i[o] ^ t ? 1 : -1;
                        return a == u ? 0 : a > u ^ t ? 1 : -1
                    }, h.div = function(e) {
                        var t = this,
                            n = t.constructor,
                            r = t.c,
                            i = (e = new n(e)).c,
                            s = t.s == e.s ? 1 : -1,
                            a = n.DP;
                        if (a !== ~~a || a < 0 || a > o) throw Error(l);
                        if (!i[0]) throw Error(f);
                        if (!r[0]) return e.s = s, e.c = [e.e = 0], e;
                        var u, c, h, p, v, m = i.slice(),
                            b = u = i.length,
                            y = r.length,
                            _ = r.slice(0, u),
                            w = _.length,
                            x = e,
                            k = x.c = [],
                            E = 0,
                            C = a + (x.e = t.e - e.e) + 1;
                        for (x.s = s, s = C < 0 ? 0 : C, m.unshift(0); w++ < u;) _.push(0);
                        do {
                            for (h = 0; h < 10; h++) {
                                if (u != (w = _.length)) p = u > w ? 1 : -1;
                                else
                                    for (v = -1, p = 0; ++v < u;)
                                        if (i[v] != _[v]) {
                                            p = i[v] > _[v] ? 1 : -1;
                                            break
                                        } if (!(p < 0)) break;
                                for (c = w == u ? i : m; w;) {
                                    if (_[--w] < c[w]) {
                                        for (v = w; v && !_[--v];) _[v] = 9;
                                        --_[v], _[w] += 10
                                    }
                                    _[w] -= c[w]
                                }
                                for (; !_[0];) _.shift()
                            }
                            k[E++] = p ? h : ++h, _[0] && p ? _[w] = r[b] || 0 : _ = [r[b]]
                        } while ((b++ < y || _[0] !== d) && s--);
                        return k[0] || 1 == E || (k.shift(), x.e--, C--), E > C && g(x, C, n.RM, _[0] !== d), x
                    }, h.eq = function(e) {
                        return 0 === this.cmp(e)
                    }, h.gt = function(e) {
                        return this.cmp(e) > 0
                    }, h.gte = function(e) {
                        return this.cmp(e) > -1
                    }, h.lt = function(e) {
                        return this.cmp(e) < 0
                    }, h.lte = function(e) {
                        return this.cmp(e) < 1
                    }, h.minus = h.sub = function(e) {
                        var t, n, r, i, o = this,
                            s = o.constructor,
                            a = o.s,
                            u = (e = new s(e)).s;
                        if (a != u) return e.s = -u, o.plus(e);
                        var l = o.c.slice(),
                            c = o.e,
                            f = e.c,
                            h = e.e;
                        if (!l[0] || !f[0]) return f[0] ? e.s = -u : l[0] ? e = new s(o) : e.s = 1, e;
                        if (a = c - h) {
                            for ((i = a < 0) ? (a = -a, r = l) : (h = c, r = f), r.reverse(), u = a; u--;) r.push(0);
                            r.reverse()
                        } else
                            for (n = ((i = l.length < f.length) ? l : f).length, a = u = 0; u < n; u++)
                                if (l[u] != f[u]) {
                                    i = l[u] < f[u];
                                    break
                                } if (i && (r = l, l = f, f = r, e.s = -e.s), (u = (n = f.length) - (t = l.length)) > 0)
                            for (; u--;) l[t++] = 0;
                        for (u = t; n > a;) {
                            if (l[--n] < f[n]) {
                                for (t = n; t && !l[--t];) l[t] = 9;
                                --l[t], l[n] += 10
                            }
                            l[n] -= f[n]
                        }
                        for (; 0 === l[--u];) l.pop();
                        for (; 0 === l[0];) l.shift(), --h;
                        return l[0] || (e.s = 1, l = [h = 0]), e.c = l, e.e = h, e
                    }, h.mod = function(e) {
                        var t, n = this,
                            r = n.constructor,
                            i = n.s,
                            o = (e = new r(e)).s;
                        if (!e.c[0]) throw Error(f);
                        return n.s = e.s = 1, t = 1 == e.cmp(n), n.s = i, e.s = o, t ? new r(n) : (i = r.DP, o = r.RM, r.DP = r.RM = 0, n = n.div(e), r.DP = i, r.RM = o, this.minus(n.times(e)))
                    }, h.plus = h.add = function(e) {
                        var t, n, r, i = this,
                            o = i.constructor;
                        if (e = new o(e), i.s != e.s) return e.s = -e.s, i.minus(e);
                        var s = i.e,
                            a = i.c,
                            u = e.e,
                            l = e.c;
                        if (!a[0] || !l[0]) return l[0] || (a[0] ? e = new o(i) : e.s = i.s), e;
                        if (a = a.slice(), t = s - u) {
                            for (t > 0 ? (u = s, r = l) : (t = -t, r = a), r.reverse(); t--;) r.push(0);
                            r.reverse()
                        }
                        for (a.length - l.length < 0 && (r = l, l = a, a = r), t = l.length, n = 0; t; a[t] %= 10) n = (a[--t] = a[t] + l[t] + n) / 10 | 0;
                        for (n && (a.unshift(n), ++u), t = a.length; 0 === a[--t];) a.pop();
                        return e.c = a, e.e = u, e
                    }, h.pow = function(e) {
                        var t = this,
                            n = new t.constructor("1"),
                            r = n,
                            i = e < 0;
                        if (e !== ~~e || e < -1e6 || e > s) throw Error(u + "exponent");
                        for (i && (e = -e); 1 & e && (r = r.times(t)), e >>= 1;) t = t.times(t);
                        return i ? n.div(r) : r
                    }, h.prec = function(e, t) {
                        if (e !== ~~e || e < 1 || e > o) throw Error(u + "precision");
                        return g(new this.constructor(this), e, t)
                    }, h.round = function(e, t) {
                        if (e === d) e = 0;
                        else if (e !== ~~e || e < -o || e > o) throw Error(l);
                        return g(new this.constructor(this), e + this.e + 1, t)
                    }, h.sqrt = function() {
                        var e, t, n, r = this,
                            i = r.constructor,
                            o = r.s,
                            s = r.e,
                            u = new i("0.5");
                        if (!r.c[0]) return new i(r);
                        if (o < 0) throw Error(a + "No square root");
                        0 === (o = Math.sqrt(r + "")) || o === 1 / 0 ? ((t = r.c.join("")).length + s & 1 || (t += "0"), s = ((s + 1) / 2 | 0) - (s < 0 || 1 & s), e = new i(((o = Math.sqrt(t)) == 1 / 0 ? "5e" : (o = o.toExponential()).slice(0, o.indexOf("e") + 1)) + s)) : e = new i(o + ""), s = e.e + (i.DP += 4);
                        do {
                            n = e, e = u.times(n.plus(r.div(n)))
                        } while (n.c.slice(0, s).join("") !== e.c.slice(0, s).join(""));
                        return g(e, (i.DP -= 4) + e.e + 1, i.RM)
                    }, h.times = h.mul = function(e) {
                        var t, n = this,
                            r = n.constructor,
                            i = n.c,
                            o = (e = new r(e)).c,
                            s = i.length,
                            a = o.length,
                            u = n.e,
                            l = e.e;
                        if (e.s = n.s == e.s ? 1 : -1, !i[0] || !o[0]) return e.c = [e.e = 0], e;
                        for (e.e = u + l, s < a && (t = i, i = o, o = t, l = s, s = a, a = l), t = new Array(l = s + a); l--;) t[l] = 0;
                        for (u = a; u--;) {
                            for (a = 0, l = s + u; l > u;) a = t[l] + o[u] * i[l - u - 1] + a, t[l--] = a % 10, a = a / 10 | 0;
                            t[l] = a
                        }
                        for (a ? ++e.e : t.shift(), u = t.length; !t[--u];) t.pop();
                        return e.c = t, e
                    }, h.toExponential = function(e, t) {
                        var n = this,
                            r = n.c[0];
                        if (e !== d) {
                            if (e !== ~~e || e < 0 || e > o) throw Error(l);
                            for (n = g(new n.constructor(n), ++e, t); n.c.length < e;) n.c.push(0)
                        }
                        return v(n, !0, !!r)
                    }, h.toFixed = function(e, t) {
                        var n = this,
                            r = n.c[0];
                        if (e !== d) {
                            if (e !== ~~e || e < 0 || e > o) throw Error(l);
                            for (e = e + (n = g(new n.constructor(n), e + n.e + 1, t)).e + 1; n.c.length < e;) n.c.push(0)
                        }
                        return v(n, !1, !!r)
                    }, h.toJSON = h.toString = function() {
                        var e = this,
                            t = e.constructor;
                        return v(e, e.e <= t.NE || e.e >= t.PE, !!e.c[0])
                    }, h.toNumber = function() {
                        var e = Number(v(this, !0, !0));
                        if (!0 === this.constructor.strict && !this.eq(e.toString())) throw Error(a + "Imprecise conversion");
                        return e
                    }, h.toPrecision = function(e, t) {
                        var n = this,
                            r = n.constructor,
                            i = n.c[0];
                        if (e !== d) {
                            if (e !== ~~e || e < 1 || e > o) throw Error(u + "precision");
                            for (n = g(new r(n), e, t); n.c.length < e;) n.c.push(0)
                        }
                        return v(n, e <= n.e || n.e <= r.NE || n.e >= r.PE, !!i)
                    }, h.valueOf = function() {
                        var e = this,
                            t = e.constructor;
                        if (!0 === t.strict) throw Error(a + "valueOf disallowed");
                        return v(e, e.e <= t.NE || e.e >= t.PE, !0)
                    }, i = function e() {
                        function t(n) {
                            var r = this;
                            if (!(r instanceof t)) return n === d ? e() : new t(n);
                            if (n instanceof t) r.s = n.s, r.e = n.e, r.c = n.c.slice();
                            else {
                                if ("string" != typeof n) {
                                    if (!0 === t.strict) throw TypeError(u + "number");
                                    n = 0 === n && 1 / n < 0 ? "-0" : String(n)
                                }! function(e, t) {
                                    var n, r, i;
                                    if (!p.test(t)) throw Error(u + "number");
                                    e.s = "-" == t.charAt(0) ? (t = t.slice(1), -1) : 1, (n = t.indexOf(".")) > -1 && (t = t.replace(".", ""));
                                    (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length);
                                    for (i = t.length, r = 0; r < i && "0" == t.charAt(r);) ++r;
                                    if (r == i) e.c = [e.e = 0];
                                    else {
                                        for (; i > 0 && "0" == t.charAt(--i););
                                        for (e.e = n - r - 1, e.c = [], n = 0; r <= i;) e.c[n++] = +t.charAt(r++)
                                    }
                                }(r, n)
                            }
                            r.constructor = t
                        }
                        return t.prototype = h, t.DP = 20, t.RM = 1, t.NE = -7, t.PE = 21, t.strict = false, t.roundDown = 0, t.roundHalfUp = 1, t.roundHalfEven = 2, t.roundUp = 3, t
                    }(), i.default = i.Big = i,
                    void 0 === (r = function() {
                        return i
                    }.call(t, n, t, e)) || (e.exports = r)
            }()
        },
        259142: function(e, t) {
            var n, r, i;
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
                var i = "undefined" != typeof window && window.navigator && window.navigator.platform && /iP(ad|hone|od)/.test(window.navigator.platform),
                    o = [],
                    s = !1,
                    a = -1,
                    u = void 0,
                    l = void 0,
                    c = function(e) {
                        return o.some((function(t) {
                            return !(!t.options.allowTouchMove || !t.options.allowTouchMove(e))
                        }))
                    },
                    f = function(e) {
                        var t = e || window.event;
                        return !!c(t.target) || 1 < t.touches.length || (t.preventDefault && t.preventDefault(), !1)
                    },
                    h = function() {
                        setTimeout((function() {
                            void 0 !== l && (document.body.style.paddingRight = l, l = void 0), void 0 !== u && (document.body.style.overflow = u, u = void 0)
                        }))
                    };
                e.disableBodyScroll = function(e, r) {
                    if (i) {
                        if (!e) return void console.error("disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices.");
                        if (e && !o.some((function(t) {
                                return t.targetElement === e
                            }))) {
                            var h = {
                                targetElement: e,
                                options: r || {}
                            };
                            o = [].concat(t(o), [h]), e.ontouchstart = function(e) {
                                1 === e.targetTouches.length && (a = e.targetTouches[0].clientY)
                            }, e.ontouchmove = function(t) {
                                var n, r, i, o;
                                1 === t.targetTouches.length && (r = e, o = (n = t).targetTouches[0].clientY - a, !c(n.target) && (r && 0 === r.scrollTop && 0 < o || (i = r) && i.scrollHeight - i.scrollTop <= i.clientHeight && o < 0 ? f(n) : n.stopPropagation()))
                            }, s || (document.addEventListener("touchmove", f, n ? {
                                passive: !1
                            } : void 0), s = !0)
                        }
                    } else {
                        p = r, setTimeout((function() {
                            if (void 0 === l) {
                                var e = !!p && !0 === p.reserveScrollBarGap,
                                    t = window.innerWidth - document.documentElement.clientWidth;
                                e && 0 < t && (l = document.body.style.paddingRight, document.body.style.paddingRight = t + "px")
                            }
                            void 0 === u && (u = document.body.style.overflow, document.body.style.overflow = "hidden")
                        }));
                        var d = {
                            targetElement: e,
                            options: r || {}
                        };
                        o = [].concat(t(o), [d])
                    }
                    var p
                }, e.clearAllBodyScrollLocks = function() {
                    i ? (o.forEach((function(e) {
                        e.targetElement.ontouchstart = null, e.targetElement.ontouchmove = null
                    })), s && (document.removeEventListener("touchmove", f, n ? {
                        passive: !1
                    } : void 0), s = !1), o = [], a = -1) : (h(), o = [])
                }, e.enableBodyScroll = function(e) {
                    if (i) {
                        if (!e) return void console.error("enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices.");
                        e.ontouchstart = null, e.ontouchmove = null, o = o.filter((function(t) {
                            return t.targetElement !== e
                        })), s && 0 === o.length && (document.removeEventListener("touchmove", f, n ? {
                            passive: !1
                        } : void 0), s = !1)
                    } else 1 === o.length && o[0].targetElement === e ? (h(), o = []) : o = o.filter((function(t) {
                        return t.targetElement !== e
                    }))
                }
            }, void 0 === (i = "function" == typeof n ? n.apply(t, r) : n) || (e.exports = i)
        },
        497754: (e, t) => {
            var n;
            ! function() {
                "use strict";
                var r = {}.hasOwnProperty;

                function i() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var o = typeof n;
                            if ("string" === o || "number" === o) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var s = i.apply(null, n);
                                s && e.push(s)
                            } else if ("object" === o)
                                for (var a in n) r.call(n, a) && n[a] && e.push(a)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (i.default = i, e.exports = i) : void 0 === (n = function() {
                    return i
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        386727: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(834912)], void 0 === (o = "function" == typeof(r = function(e) {
                var t, n = "ui-effects-",
                    r = "ui-effects-style",
                    i = "ui-effects-animated",
                    o = e;
                return e.effects = {
                        effect: {}
                    },
                    function(e, t) {
                        var n, r = "backgroundColor borderBottomColor borderLeftColor borderRightColor borderTopColor color columnRuleColor outlineColor textDecorationColor textEmphasisColor",
                            i = /^([\-+])=\s*(\d+\.?\d*)/,
                            o = [{
                                re: /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/,
                                parse: function(e) {
                                    return [e[1], e[2], e[3], e[4]]
                                }
                            }, {
                                re: /rgba?\(\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/,
                                parse: function(e) {
                                    return [2.55 * e[1], 2.55 * e[2], 2.55 * e[3], e[4]]
                                }
                            }, {
                                re: /#([a-f0-9]{2})([a-f0-9]{2})([a-f0-9]{2})/,
                                parse: function(e) {
                                    return [parseInt(e[1], 16), parseInt(e[2], 16), parseInt(e[3], 16)]
                                }
                            }, {
                                re: /#([a-f0-9])([a-f0-9])([a-f0-9])/,
                                parse: function(e) {
                                    return [parseInt(e[1] + e[1], 16), parseInt(e[2] + e[2], 16), parseInt(e[3] + e[3], 16)]
                                }
                            }, {
                                re: /hsla?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\%\s*,\s*(\d+(?:\.\d+)?)\%\s*(?:,\s*(\d?(?:\.\d+)?)\s*)?\)/,
                                space: "hsla",
                                parse: function(e) {
                                    return [e[1], e[2] / 100, e[3] / 100, e[4]]
                                }
                            }],
                            s = e.Color = function(t, n, r, i) {
                                return new e.Color.fn.parse(t, n, r, i)
                            },
                            a = {
                                rgba: {
                                    props: {
                                        red: {
                                            idx: 0,
                                            type: "byte"
                                        },
                                        green: {
                                            idx: 1,
                                            type: "byte"
                                        },
                                        blue: {
                                            idx: 2,
                                            type: "byte"
                                        }
                                    }
                                },
                                hsla: {
                                    props: {
                                        hue: {
                                            idx: 0,
                                            type: "degrees"
                                        },
                                        saturation: {
                                            idx: 1,
                                            type: "percent"
                                        },
                                        lightness: {
                                            idx: 2,
                                            type: "percent"
                                        }
                                    }
                                }
                            },
                            u = {
                                byte: {
                                    floor: !0,
                                    max: 255
                                },
                                percent: {
                                    max: 1
                                },
                                degrees: {
                                    mod: 360,
                                    floor: !0
                                }
                            },
                            l = s.support = {},
                            c = e("<p>")[0],
                            f = e.each;

                        function h(e, t, n) {
                            var r = u[t.type] || {};
                            return null == e ? n || !t.def ? null : t.def : (e = r.floor ? ~~e : parseFloat(e), isNaN(e) ? t.def : r.mod ? (e + r.mod) % r.mod : 0 > e ? 0 : r.max < e ? r.max : e)
                        }

                        function d(t) {
                            var r = s(),
                                i = r._rgba = [];
                            return t = t.toLowerCase(), f(o, (function(e, n) {
                                var o, s = n.re.exec(t),
                                    u = s && n.parse(s),
                                    l = n.space || "rgba";
                                if (u) return o = r[l](u), r[a[l].cache] = o[a[l].cache], i = r._rgba = o._rgba, !1
                            })), i.length ? ("0,0,0,0" === i.join() && e.extend(i, n.transparent), r) : n[t]
                        }

                        function p(e, t, n) {
                            return 6 * (n = (n + 1) % 1) < 1 ? e + (t - e) * n * 6 : 2 * n < 1 ? t : 3 * n < 2 ? e + (t - e) * (2 / 3 - n) * 6 : e
                        }
                        c.style.cssText = "background-color:rgba(1,1,1,.5)", l.rgba = c.style.backgroundColor.indexOf("rgba") > -1, f(a, (function(e, t) {
                            t.cache = "_" + e, t.props.alpha = {
                                idx: 3,
                                type: "percent",
                                def: 1
                            }
                        })), s.fn = e.extend(s.prototype, {
                            parse: function(r, i, o, u) {
                                if (r === t) return this._rgba = [null, null, null, null], this;
                                (r.jquery || r.nodeType) && (r = e(r).css(i), i = t);
                                var l = this,
                                    c = e.type(r),
                                    p = this._rgba = [];
                                return i !== t && (r = [r, i, o, u], c = "array"), "string" === c ? this.parse(d(r) || n._default) : "array" === c ? (f(a.rgba.props, (function(e, t) {
                                    p[t.idx] = h(r[t.idx], t)
                                })), this) : "object" === c ? (f(a, r instanceof s ? function(e, t) {
                                    r[t.cache] && (l[t.cache] = r[t.cache].slice())
                                } : function(t, n) {
                                    var i = n.cache;
                                    f(n.props, (function(e, t) {
                                        if (!l[i] && n.to) {
                                            if ("alpha" === e || null == r[e]) return;
                                            l[i] = n.to(l._rgba)
                                        }
                                        l[i][t.idx] = h(r[e], t, !0)
                                    })), l[i] && e.inArray(null, l[i].slice(0, 3)) < 0 && (l[i][3] = 1, n.from && (l._rgba = n.from(l[i])))
                                }), this) : void 0
                            },
                            is: function(e) {
                                var t = s(e),
                                    n = !0,
                                    r = this;
                                return f(a, (function(e, i) {
                                    var o, s = t[i.cache];
                                    return s && (o = r[i.cache] || i.to && i.to(r._rgba) || [], f(i.props, (function(e, t) {
                                        if (null != s[t.idx]) return n = s[t.idx] === o[t.idx]
                                    }))), n
                                })), n
                            },
                            _space: function() {
                                var e = [],
                                    t = this;
                                return f(a, (function(n, r) {
                                    t[r.cache] && e.push(n)
                                })), e.pop()
                            },
                            transition: function(e, t) {
                                var n = s(e),
                                    r = n._space(),
                                    i = a[r],
                                    o = 0 === this.alpha() ? s("transparent") : this,
                                    l = o[i.cache] || i.to(o._rgba),
                                    c = l.slice();
                                return n = n[i.cache], f(i.props, (function(e, r) {
                                    var i = r.idx,
                                        o = l[i],
                                        s = n[i],
                                        a = u[r.type] || {};
                                    null !== s && (null === o ? c[i] = s : (a.mod && (s - o > a.mod / 2 ? o += a.mod : o - s > a.mod / 2 && (o -= a.mod)), c[i] = h((s - o) * t + o, r)))
                                })), this[r](c)
                            },
                            blend: function(t) {
                                if (1 === this._rgba[3]) return this;
                                var n = this._rgba.slice(),
                                    r = n.pop(),
                                    i = s(t)._rgba;
                                return s(e.map(n, (function(e, t) {
                                    return (1 - r) * i[t] + r * e
                                })))
                            },
                            toRgbaString: function() {
                                var t = "rgba(",
                                    n = e.map(this._rgba, (function(e, t) {
                                        return e ? ? (t > 2 ? 1 : 0)
                                    }));
                                return 1 === n[3] && (n.pop(), t = "rgb("), t + n.join() + ")"
                            },
                            toHslaString: function() {
                                var t = "hsla(",
                                    n = e.map(this.hsla(), (function(e, t) {
                                        return null == e && (e = t > 2 ? 1 : 0), t && t < 3 && (e = Math.round(100 * e) + "%"), e
                                    }));
                                return 1 === n[3] && (n.pop(), t = "hsl("), t + n.join() + ")"
                            },
                            toHexString: function(t) {
                                var n = this._rgba.slice(),
                                    r = n.pop();
                                return t && n.push(~~(255 * r)), "#" + e.map(n, (function(e) {
                                    return 1 === (e = (e || 0).toString(16)).length ? "0" + e : e
                                })).join("")
                            },
                            toString: function() {
                                return 0 === this._rgba[3] ? "transparent" : this.toRgbaString()
                            }
                        }), s.fn.parse.prototype = s.fn, a.hsla.to = function(e) {
                            if (null == e[0] || null == e[1] || null == e[2]) return [null, null, null, e[3]];
                            var t, n, r = e[0] / 255,
                                i = e[1] / 255,
                                o = e[2] / 255,
                                s = e[3],
                                a = Math.max(r, i, o),
                                u = Math.min(r, i, o),
                                l = a - u,
                                c = a + u,
                                f = .5 * c;
                            return t = u === a ? 0 : r === a ? 60 * (i - o) / l + 360 : i === a ? 60 * (o - r) / l + 120 : 60 * (r - i) / l + 240, n = 0 === l ? 0 : f <= .5 ? l / c : l / (2 - c), [Math.round(t) % 360, n, f, s ? ? 1]
                        }, a.hsla.from = function(e) {
                            if (null == e[0] || null == e[1] || null == e[2]) return [null, null, null, e[3]];
                            var t = e[0] / 360,
                                n = e[1],
                                r = e[2],
                                i = e[3],
                                o = r <= .5 ? r * (1 + n) : r + n - r * n,
                                s = 2 * r - o;
                            return [Math.round(255 * p(s, o, t + 1 / 3)), Math.round(255 * p(s, o, t)), Math.round(255 * p(s, o, t - 1 / 3)), i]
                        }, f(a, (function(n, r) {
                            var o = r.props,
                                a = r.cache,
                                u = r.to,
                                l = r.from;
                            s.fn[n] = function(n) {
                                if (u && !this[a] && (this[a] = u(this._rgba)), n === t) return this[a].slice();
                                var r, i = e.type(n),
                                    c = "array" === i || "object" === i ? n : arguments,
                                    d = this[a].slice();
                                return f(o, (function(e, t) {
                                    var n = c["object" === i ? e : t.idx];
                                    null == n && (n = d[t.idx]), d[t.idx] = h(n, t)
                                })), l ? ((r = s(l(d)))[a] = d, r) : s(d)
                            }, f(o, (function(t, r) {
                                s.fn[t] || (s.fn[t] = function(o) {
                                    var s, a = e.type(o),
                                        u = "alpha" === t ? this._hsla ? "hsla" : "rgba" : n,
                                        l = this[u](),
                                        c = l[r.idx];
                                    return "undefined" === a ? c : ("function" === a && (o = o.call(this, c), a = e.type(o)), null == o && r.empty ? this : ("string" === a && (s = i.exec(o)) && (o = c + parseFloat(s[2]) * ("+" === s[1] ? 1 : -1)), l[r.idx] = o, this[u](l)))
                                })
                            }))
                        })), s.hook = function(t) {
                            var n = t.split(" ");
                            f(n, (function(t, n) {
                                e.cssHooks[n] = {
                                    set: function(t, r) {
                                        var i, o, a = "";
                                        if ("transparent" !== r && ("string" !== e.type(r) || (i = d(r)))) {
                                            if (r = s(i || r), !l.rgba && 1 !== r._rgba[3]) {
                                                for (o = "backgroundColor" === n ? t.parentNode : t;
                                                    ("" === a || "transparent" === a) && o && o.style;) try {
                                                    a = e.css(o, "backgroundColor"), o = o.parentNode
                                                } catch (e) {}
                                                r = r.blend(a && "transparent" !== a ? a : "_default")
                                            }
                                            r = r.toRgbaString()
                                        }
                                        try {
                                            t.style[n] = r
                                        } catch (e) {}
                                    }
                                }, e.fx.step[n] = function(t) {
                                    t.colorInit || (t.start = s(t.elem, n), t.end = s(t.end), t.colorInit = !0), e.cssHooks[n].set(t.elem, t.start.transition(t.end, t.pos))
                                }
                            }))
                        }, s.hook(r), e.cssHooks.borderColor = {
                            expand: function(e) {
                                var t = {};
                                return f(["Top", "Right", "Bottom", "Left"], (function(n, r) {
                                    t["border" + r + "Color"] = e
                                })), t
                            }
                        }, n = e.Color.names = {
                            aqua: "#00ffff",
                            black: "#000000",
                            blue: "#0000ff",
                            fuchsia: "#ff00ff",
                            gray: "#808080",
                            green: "#008000",
                            lime: "#00ff00",
                            maroon: "#800000",
                            navy: "#000080",
                            olive: "#808000",
                            purple: "#800080",
                            red: "#ff0000",
                            silver: "#c0c0c0",
                            teal: "#008080",
                            white: "#ffffff",
                            yellow: "#ffff00",
                            transparent: [null, null, null, 0],
                            _default: "#ffffff"
                        }
                    }(o),
                    function() {
                        var t, n = ["add", "remove", "toggle"],
                            r = {
                                border: 1,
                                borderBottom: 1,
                                borderColor: 1,
                                borderLeft: 1,
                                borderRight: 1,
                                borderTop: 1,
                                borderWidth: 1,
                                margin: 1,
                                padding: 1
                            };

                        function i(t) {
                            var n, r, i = t.ownerDocument.defaultView ? t.ownerDocument.defaultView.getComputedStyle(t, null) : t.currentStyle,
                                o = {};
                            if (i && i.length && i[0] && i[i[0]])
                                for (r = i.length; r--;) "string" == typeof i[n = i[r]] && (o[e.camelCase(n)] = i[n]);
                            else
                                for (n in i) "string" == typeof i[n] && (o[n] = i[n]);
                            return o
                        }

                        function s(t, n) {
                            var i, o, s = {};
                            for (i in n) o = n[i], t[i] !== o && (r[i] || !e.fx.step[i] && isNaN(parseFloat(o)) || (s[i] = o));
                            return s
                        }
                        e.each(["borderLeftStyle", "borderRightStyle", "borderBottomStyle", "borderTopStyle"], (function(t, n) {
                            e.fx.step[n] = function(e) {
                                ("none" !== e.end && !e.setAttr || 1 === e.pos && !e.setAttr) && (o.style(e.elem, n, e.end), e.setAttr = !0)
                            }
                        })), e.fn.addBack || (e.fn.addBack = function(e) {
                            return this.add(null == e ? this.prevObject : this.prevObject.filter(e))
                        }), e.effects.animateClass = function(t, r, o, a) {
                            var u = e.speed(r, o, a);
                            return this.queue((function() {
                                var r, o = e(this),
                                    a = o.attr("class") || "",
                                    l = u.children ? o.find("*").addBack() : o;
                                l = l.map((function() {
                                    return {
                                        el: e(this),
                                        start: i(this)
                                    }
                                })), (r = function() {
                                    e.each(n, (function(e, n) {
                                        t[n] && o[n + "Class"](t[n])
                                    }))
                                })(), l = l.map((function() {
                                    return this.end = i(this.el[0]), this.diff = s(this.start, this.end), this
                                })), o.attr("class", a), l = l.map((function() {
                                    var t = this,
                                        n = e.Deferred(),
                                        r = e.extend({}, u, {
                                            queue: !1,
                                            complete: function() {
                                                n.resolve(t)
                                            }
                                        });
                                    return this.el.animate(this.diff, r), n.promise()
                                })), e.when.apply(e, l.get()).done((function() {
                                    r(), e.each(arguments, (function() {
                                        var t = this.el;
                                        e.each(this.diff, (function(e) {
                                            t.css(e, "")
                                        }))
                                    })), u.complete.call(o[0])
                                }))
                            }))
                        }, e.fn.extend({
                            addClass: (t = e.fn.addClass, function(n, r, i, o) {
                                return r ? e.effects.animateClass.call(this, {
                                    add: n
                                }, r, i, o) : t.apply(this, arguments)
                            }),
                            removeClass: function(t) {
                                return function(n, r, i, o) {
                                    return arguments.length > 1 ? e.effects.animateClass.call(this, {
                                        remove: n
                                    }, r, i, o) : t.apply(this, arguments)
                                }
                            }(e.fn.removeClass),
                            toggleClass: function(t) {
                                return function(n, r, i, o, s) {
                                    return "boolean" == typeof r || void 0 === r ? i ? e.effects.animateClass.call(this, r ? {
                                        add: n
                                    } : {
                                        remove: n
                                    }, i, o, s) : t.apply(this, arguments) : e.effects.animateClass.call(this, {
                                        toggle: n
                                    }, r, i, o)
                                }
                            }(e.fn.toggleClass),
                            switchClass: function(t, n, r, i, o) {
                                return e.effects.animateClass.call(this, {
                                    add: n,
                                    remove: t
                                }, r, i, o)
                            }
                        })
                    }(),
                    function() {
                        var t;

                        function o(t, n, r, i) {
                            return e.isPlainObject(t) && (n = t, t = t.effect), t = {
                                effect: t
                            }, null == n && (n = {}), e.isFunction(n) && (i = n, r = null, n = {}), ("number" == typeof n || e.fx.speeds[n]) && (i = r, r = n, n = {}), e.isFunction(r) && (i = r, r = null), n && e.extend(t, n), r = r || n.duration, t.duration = e.fx.off ? 0 : "number" == typeof r ? r : r in e.fx.speeds ? e.fx.speeds[r] : e.fx.speeds._default, t.complete = i || n.complete, t
                        }

                        function s(t) {
                            return !(t && "number" != typeof t && !e.fx.speeds[t]) || "string" == typeof t && !e.effects.effect[t] || !!e.isFunction(t) || "object" == typeof t && !t.effect
                        }

                        function a(e, t) {
                            var n = t.outerWidth(),
                                r = t.outerHeight(),
                                i = /^rect\((-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto),?\s*(-?\d*\.?\d*px|-?\d+%|auto)\)$/.exec(e) || ["", 0, n, r, 0];
                            return {
                                top: parseFloat(i[1]) || 0,
                                right: "auto" === i[2] ? n : parseFloat(i[2]),
                                bottom: "auto" === i[3] ? r : parseFloat(i[3]),
                                left: parseFloat(i[4]) || 0
                            }
                        }
                        e.expr && e.expr.filters && e.expr.filters.animated && (e.expr.filters.animated = (t = e.expr.filters.animated, function(n) {
                            return !!e(n).data(i) || t(n)
                        })), !1 !== e.uiBackCompat && e.extend(e.effects, {
                            save: function(e, t) {
                                for (var r = 0, i = t.length; r < i; r++) null !== t[r] && e.data(n + t[r], e[0].style[t[r]])
                            },
                            restore: function(e, t) {
                                for (var r, i = 0, o = t.length; i < o; i++) null !== t[i] && (r = e.data(n + t[i]), e.css(t[i], r))
                            },
                            setMode: function(e, t) {
                                return "toggle" === t && (t = e.is(":hidden") ? "show" : "hide"), t
                            },
                            createWrapper: function(t) {
                                if (t.parent().is(".ui-effects-wrapper")) return t.parent();
                                var n = {
                                        width: t.outerWidth(!0),
                                        height: t.outerHeight(!0),
                                        float: t.css("float")
                                    },
                                    r = e("<div></div>").addClass("ui-effects-wrapper").css({
                                        fontSize: "100%",
                                        background: "transparent",
                                        border: "none",
                                        margin: 0,
                                        padding: 0
                                    }),
                                    i = {
                                        width: t.width(),
                                        height: t.height()
                                    },
                                    o = document.activeElement;
                                try {
                                    o.id
                                } catch (e) {
                                    o = document.body
                                }
                                return t.wrap(r), (t[0] === o || e.contains(t[0], o)) && e(o).trigger("focus"), r = t.parent(), "static" === t.css("position") ? (r.css({
                                    position: "relative"
                                }), t.css({
                                    position: "relative"
                                })) : (e.extend(n, {
                                    position: t.css("position"),
                                    zIndex: t.css("z-index")
                                }), e.each(["top", "left", "bottom", "right"], (function(e, r) {
                                    n[r] = t.css(r), isNaN(parseInt(n[r], 10)) && (n[r] = "auto")
                                })), t.css({
                                    position: "relative",
                                    top: 0,
                                    left: 0,
                                    right: "auto",
                                    bottom: "auto"
                                })), t.css(i), r.css(n).show()
                            },
                            removeWrapper: function(t) {
                                var n = document.activeElement;
                                return t.parent().is(".ui-effects-wrapper") && (t.parent().replaceWith(t), (t[0] === n || e.contains(t[0], n)) && e(n).trigger("focus")), t
                            }
                        }), e.extend(e.effects, {
                            version: "1.12.1",
                            define: function(t, n, r) {
                                return r || (r = n, n = "effect"), e.effects.effect[t] = r, e.effects.effect[t].mode = n, r
                            },
                            scaledDimensions: function(e, t, n) {
                                if (0 === t) return {
                                    height: 0,
                                    width: 0,
                                    outerHeight: 0,
                                    outerWidth: 0
                                };
                                var r = "horizontal" !== n ? (t || 100) / 100 : 1,
                                    i = "vertical" !== n ? (t || 100) / 100 : 1;
                                return {
                                    height: e.height() * i,
                                    width: e.width() * r,
                                    outerHeight: e.outerHeight() * i,
                                    outerWidth: e.outerWidth() * r
                                }
                            },
                            clipToBox: function(e) {
                                return {
                                    width: e.clip.right - e.clip.left,
                                    height: e.clip.bottom - e.clip.top,
                                    left: e.clip.left,
                                    top: e.clip.top
                                }
                            },
                            unshift: function(e, t, n) {
                                var r = e.queue();
                                t > 1 && r.splice.apply(r, [1, 0].concat(r.splice(t, n))), e.dequeue()
                            },
                            saveStyle: function(e) {
                                e.data(r, e[0].style.cssText)
                            },
                            restoreStyle: function(e) {
                                e[0].style.cssText = e.data(r) || "", e.removeData(r)
                            },
                            mode: function(e, t) {
                                var n = e.is(":hidden");
                                return "toggle" === t && (t = n ? "show" : "hide"), (n ? "hide" === t : "show" === t) && (t = "none"), t
                            },
                            getBaseline: function(e, t) {
                                var n, r;
                                switch (e[0]) {
                                    case "top":
                                        n = 0;
                                        break;
                                    case "middle":
                                        n = .5;
                                        break;
                                    case "bottom":
                                        n = 1;
                                        break;
                                    default:
                                        n = e[0] / t.height
                                }
                                switch (e[1]) {
                                    case "left":
                                        r = 0;
                                        break;
                                    case "center":
                                        r = .5;
                                        break;
                                    case "right":
                                        r = 1;
                                        break;
                                    default:
                                        r = e[1] / t.width
                                }
                                return {
                                    x: r,
                                    y: n
                                }
                            },
                            createPlaceholder: function(t) {
                                var r, i = t.css("position"),
                                    o = t.position();
                                return t.css({
                                    marginTop: t.css("marginTop"),
                                    marginBottom: t.css("marginBottom"),
                                    marginLeft: t.css("marginLeft"),
                                    marginRight: t.css("marginRight")
                                }).outerWidth(t.outerWidth()).outerHeight(t.outerHeight()), /^(static|relative)/.test(i) && (i = "absolute", r = e("<" + t[0].nodeName + ">").insertAfter(t).css({
                                    display: /^(inline|ruby)/.test(t.css("display")) ? "inline-block" : "block",
                                    visibility: "hidden",
                                    marginTop: t.css("marginTop"),
                                    marginBottom: t.css("marginBottom"),
                                    marginLeft: t.css("marginLeft"),
                                    marginRight: t.css("marginRight"),
                                    float: t.css("float")
                                }).outerWidth(t.outerWidth()).outerHeight(t.outerHeight()).addClass("ui-effects-placeholder"), t.data(n + "placeholder", r)), t.css({
                                    position: i,
                                    left: o.left,
                                    top: o.top
                                }), r
                            },
                            removePlaceholder: function(e) {
                                var t = n + "placeholder",
                                    r = e.data(t);
                                r && (r.remove(), e.removeData(t))
                            },
                            cleanUp: function(t) {
                                e.effects.restoreStyle(t), e.effects.removePlaceholder(t)
                            },
                            setTransition: function(t, n, r, i) {
                                return i = i || {}, e.each(n, (function(e, n) {
                                    var o = t.cssUnit(n);
                                    o[0] > 0 && (i[n] = o[0] * r + o[1])
                                })), i
                            }
                        }), e.fn.extend({
                            effect: function() {
                                var t = o.apply(this, arguments),
                                    n = e.effects.effect[t.effect],
                                    r = n.mode,
                                    s = t.queue,
                                    a = s || "fx",
                                    u = t.complete,
                                    l = t.mode,
                                    c = [],
                                    f = function(t) {
                                        var n = e(this),
                                            o = e.effects.mode(n, l) || r;
                                        n.data(i, !0), c.push(o), r && ("show" === o || o === r && "hide" === o) && n.show(), r && "none" === o || e.effects.saveStyle(n), e.isFunction(t) && t()
                                    };
                                if (e.fx.off || !n) return l ? this[l](t.duration, u) : this.each((function() {
                                    u && u.call(this)
                                }));

                                function h(o) {
                                    var s = e(this);

                                    function a() {
                                        s.removeData(i), e.effects.cleanUp(s), "hide" === t.mode && s.hide(), f()
                                    }

                                    function f() {
                                        e.isFunction(u) && u.call(s[0]), e.isFunction(o) && o()
                                    }
                                    t.mode = c.shift(), !1 === e.uiBackCompat || r ? "none" === t.mode ? (s[l](), f()) : n.call(s[0], t, a) : (s.is(":hidden") ? "hide" === l : "show" === l) ? (s[l](), f()) : n.call(s[0], t, f)
                                }
                                return !1 === s ? this.each(f).each(h) : this.queue(a, f).queue(a, h)
                            },
                            show: function(e) {
                                return function(t) {
                                    if (s(t)) return e.apply(this, arguments);
                                    var n = o.apply(this, arguments);
                                    return n.mode = "show", this.effect.call(this, n)
                                }
                            }(e.fn.show),
                            hide: function(e) {
                                return function(t) {
                                    if (s(t)) return e.apply(this, arguments);
                                    var n = o.apply(this, arguments);
                                    return n.mode = "hide", this.effect.call(this, n)
                                }
                            }(e.fn.hide),
                            toggle: function(e) {
                                return function(t) {
                                    if (s(t) || "boolean" == typeof t) return e.apply(this, arguments);
                                    var n = o.apply(this, arguments);
                                    return n.mode = "toggle", this.effect.call(this, n)
                                }
                            }(e.fn.toggle),
                            cssUnit: function(t) {
                                var n = this.css(t),
                                    r = [];
                                return e.each(["em", "px", "%", "pt"], (function(e, t) {
                                    n.indexOf(t) > 0 && (r = [parseFloat(n), t])
                                })), r
                            },
                            cssClip: function(e) {
                                return e ? this.css("clip", "rect(" + e.top + "px " + e.right + "px " + e.bottom + "px " + e.left + "px)") : a(this.css("clip"), this)
                            },
                            transfer: function(t, n) {
                                var r = e(this),
                                    i = e(t.to),
                                    o = "fixed" === i.css("position"),
                                    s = e("body"),
                                    a = o ? s.scrollTop() : 0,
                                    u = o ? s.scrollLeft() : 0,
                                    l = i.offset(),
                                    c = {
                                        top: l.top - a,
                                        left: l.left - u,
                                        height: i.innerHeight(),
                                        width: i.innerWidth()
                                    },
                                    f = r.offset(),
                                    h = e("<div class='ui-effects-transfer'></div>").appendTo("body").addClass(t.className).css({
                                        top: f.top - a,
                                        left: f.left - u,
                                        height: r.innerHeight(),
                                        width: r.innerWidth(),
                                        position: o ? "fixed" : "absolute"
                                    }).animate(c, t.duration, t.easing, (function() {
                                        h.remove(), e.isFunction(n) && n()
                                    }))
                            }
                        }), e.fx.step.clip = function(t) {
                            t.clipInit || (t.start = e(t.elem).cssClip(), "string" == typeof t.end && (t.end = a(t.end, t.elem)), t.clipInit = !0), e(t.elem).cssClip({
                                top: t.pos * (t.end.top - t.start.top) + t.start.top,
                                right: t.pos * (t.end.right - t.start.right) + t.start.right,
                                bottom: t.pos * (t.end.bottom - t.start.bottom) + t.start.bottom,
                                left: t.pos * (t.end.left - t.start.left) + t.start.left
                            })
                        }
                    }(), t = {}, e.each(["Quad", "Cubic", "Quart", "Quint", "Expo"], (function(e, n) {
                        t[n] = function(t) {
                            return Math.pow(t, e + 2)
                        }
                    })), e.extend(t, {
                        Sine: function(e) {
                            return 1 - Math.cos(e * Math.PI / 2)
                        },
                        Circ: function(e) {
                            return 1 - Math.sqrt(1 - e * e)
                        },
                        Elastic: function(e) {
                            return 0 === e || 1 === e ? e : -Math.pow(2, 8 * (e - 1)) * Math.sin((80 * (e - 1) - 7.5) * Math.PI / 15)
                        },
                        Back: function(e) {
                            return e * e * (3 * e - 2)
                        },
                        Bounce: function(e) {
                            for (var t, n = 4; e < ((t = Math.pow(2, --n)) - 1) / 11;);
                            return 1 / Math.pow(4, 3 - n) - 7.5625 * Math.pow((3 * t - 2) / 22 - e, 2)
                        }
                    }), e.each(t, (function(t, n) {
                        e.easing["easeIn" + t] = n, e.easing["easeOut" + t] = function(e) {
                            return 1 - n(1 - e)
                        }, e.easing["easeInOut" + t] = function(e) {
                            return e < .5 ? n(2 * e) / 2 : 1 - n(-2 * e + 2) / 2
                        }
                    })), e.effects
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        558264: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(834912)], void 0 === (o = "function" == typeof(r = function(e) {
                return e.ui.ie = !!/msie [\w.]+/.exec(navigator.userAgent.toLowerCase())
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        720294: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(834912)], void 0 === (o = "function" == typeof(r = function(e) {
                return e.ui.keyCode = {
                    BACKSPACE: 8,
                    COMMA: 188,
                    DELETE: 46,
                    DOWN: 40,
                    END: 35,
                    ENTER: 13,
                    ESCAPE: 27,
                    HOME: 36,
                    LEFT: 37,
                    PAGE_DOWN: 34,
                    PAGE_UP: 33,
                    PERIOD: 190,
                    RIGHT: 39,
                    SPACE: 32,
                    TAB: 9,
                    UP: 38
                }
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        834912: (e, t, n) => {
            var r, i, o;
            i = [n(779893)], void 0 === (o = "function" == typeof(r = function(e) {
                return e.ui = e.ui || {}, e.ui.version = "1.12.1"
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        162066: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(834912)], void 0 === (o = "function" == typeof(r = function(e) {
                var t, n = 0,
                    r = Array.prototype.slice;
                return e.cleanData = (t = e.cleanData, function(n) {
                    var r, i, o;
                    for (o = 0; null != (i = n[o]); o++) try {
                        (r = e._data(i, "events")) && r.remove && e(i).triggerHandler("remove")
                    } catch (e) {}
                    t(n)
                }), e.widget = function(t, n, r) {
                    var i, o, s, a = {},
                        u = t.split(".")[0],
                        l = u + "-" + (t = t.split(".")[1]);
                    return r || (r = n, n = e.Widget), e.isArray(r) && (r = e.extend.apply(null, [{}].concat(r))), e.expr[":"][l.toLowerCase()] = function(t) {
                            return !!e.data(t, l)
                        }, e[u] = e[u] || {}, i = e[u][t], o = e[u][t] = function(e, t) {
                            if (!this._createWidget) return new o(e, t);
                            arguments.length && this._createWidget(e, t)
                        },
                        e.extend(o, i, {
                            version: r.version,
                            _proto: e.extend({}, r),
                            _childConstructors: []
                        }), (s = new n).options = e.widget.extend({}, s.options), e.each(r, (function(t, r) {
                            e.isFunction(r) ? a[t] = function() {
                                function e() {
                                    return n.prototype[t].apply(this, arguments)
                                }

                                function i(e) {
                                    return n.prototype[t].apply(this, e)
                                }
                                return function() {
                                    var t, n = this._super,
                                        o = this._superApply;
                                    return this._super = e, this._superApply = i, t = r.apply(this, arguments), this._super = n, this._superApply = o, t
                                }
                            }() : a[t] = r
                        })), o.prototype = e.widget.extend(s, {
                            widgetEventPrefix: i && s.widgetEventPrefix || t
                        }, a, {
                            constructor: o,
                            namespace: u,
                            widgetName: t,
                            widgetFullName: l
                        }), i ? (e.each(i._childConstructors, (function(t, n) {
                            var r = n.prototype;
                            e.widget(r.namespace + "." + r.widgetName, o, n._proto)
                        })), delete i._childConstructors) : n._childConstructors.push(o), e.widget.bridge(t, o), o
                }, e.widget.extend = function(t) {
                    for (var n, i, o = r.call(arguments, 1), s = 0, a = o.length; s < a; s++)
                        for (n in o[s]) i = o[s][n], o[s].hasOwnProperty(n) && void 0 !== i && (e.isPlainObject(i) ? t[n] = e.isPlainObject(t[n]) ? e.widget.extend({}, t[n], i) : e.widget.extend({}, i) : t[n] = i);
                    return t
                }, e.widget.bridge = function(t, n) {
                    var i = n.prototype.widgetFullName || t;
                    e.fn[t] = function(o) {
                        var s = "string" == typeof o,
                            a = r.call(arguments, 1),
                            u = this;
                        return s ? this.length || "instance" !== o ? this.each((function() {
                            var n, r = e.data(this, i);
                            return "instance" === o ? (u = r, !1) : r ? e.isFunction(r[o]) && "_" !== o.charAt(0) ? (n = r[o].apply(r, a)) !== r && void 0 !== n ? (u = n && n.jquery ? u.pushStack(n.get()) : n, !1) : void 0 : e.error("no such method '" + o + "' for " + t + " widget instance") : e.error("cannot call methods on " + t + " prior to initialization; attempted to call method '" + o + "'")
                        })) : u = void 0 : (a.length && (o = e.widget.extend.apply(null, [o].concat(a))), this.each((function() {
                            var t = e.data(this, i);
                            t ? (t.option(o || {}), t._init && t._init()) : e.data(this, i, new n(o, this))
                        }))), u
                    }
                }, e.Widget = function() {}, e.Widget._childConstructors = [], e.Widget.prototype = {
                    widgetName: "widget",
                    widgetEventPrefix: "",
                    defaultElement: "<div>",
                    options: {
                        classes: {},
                        disabled: !1,
                        create: null
                    },
                    _createWidget: function(t, r) {
                        r = e(r || this.defaultElement || this)[0], this.element = e(r), this.uuid = n++, this.eventNamespace = "." + this.widgetName + this.uuid, this.bindings = e(), this.hoverable = e(), this.focusable = e(), this.classesElementLookup = {}, r !== this && (e.data(r, this.widgetFullName, this), this._on(!0, this.element, {
                            remove: function(e) {
                                e.target === r && this.destroy()
                            }
                        }), this.document = e(r.style ? r.ownerDocument : r.document || r), this.window = e(this.document[0].defaultView || this.document[0].parentWindow)), this.options = e.widget.extend({}, this.options, this._getCreateOptions(), t), this._create(), this.options.disabled && this._setOptionDisabled(this.options.disabled), this._trigger("create", null, this._getCreateEventData()), this._init()
                    },
                    _getCreateOptions: function() {
                        return {}
                    },
                    _getCreateEventData: e.noop,
                    _create: e.noop,
                    _init: e.noop,
                    destroy: function() {
                        var t = this;
                        this._destroy(), e.each(this.classesElementLookup, (function(e, n) {
                            t._removeClass(n, e)
                        })), this.element.off(this.eventNamespace).removeData(this.widgetFullName), this.widget().off(this.eventNamespace).removeAttr("aria-disabled"), this.bindings.off(this.eventNamespace)
                    },
                    _destroy: e.noop,
                    widget: function() {
                        return this.element
                    },
                    option: function(t, n) {
                        var r, i, o, s = t;
                        if (0 === arguments.length) return e.widget.extend({}, this.options);
                        if ("string" == typeof t)
                            if (s = {}, r = t.split("."), t = r.shift(), r.length) {
                                for (i = s[t] = e.widget.extend({}, this.options[t]), o = 0; o < r.length - 1; o++) i[r[o]] = i[r[o]] || {}, i = i[r[o]];
                                if (t = r.pop(), 1 === arguments.length) return void 0 === i[t] ? null : i[t];
                                i[t] = n
                            } else {
                                if (1 === arguments.length) return void 0 === this.options[t] ? null : this.options[t];
                                s[t] = n
                            }
                        return this._setOptions(s), this
                    },
                    _setOptions: function(e) {
                        var t;
                        for (t in e) this._setOption(t, e[t]);
                        return this
                    },
                    _setOption: function(e, t) {
                        return "classes" === e && this._setOptionClasses(t), this.options[e] = t, "disabled" === e && this._setOptionDisabled(t), this
                    },
                    _setOptionClasses: function(t) {
                        var n, r, i;
                        for (n in t) i = this.classesElementLookup[n], t[n] !== this.options.classes[n] && i && i.length && (r = e(i.get()), this._removeClass(i, n), r.addClass(this._classes({
                            element: r,
                            keys: n,
                            classes: t,
                            add: !0
                        })))
                    },
                    _setOptionDisabled: function(e) {
                        this._toggleClass(this.widget(), this.widgetFullName + "-disabled", null, !!e), e && (this._removeClass(this.hoverable, null, "ui-state-hover"), this._removeClass(this.focusable, null, "ui-state-focus"))
                    },
                    enable: function() {
                        return this._setOptions({
                            disabled: !1
                        })
                    },
                    disable: function() {
                        return this._setOptions({
                            disabled: !0
                        })
                    },
                    _classes: function(t) {
                        var n = [],
                            r = this;

                        function i(i, o) {
                            var s, a;
                            for (a = 0; a < i.length; a++) s = r.classesElementLookup[i[a]] || e(), s = t.add ? e(e.unique(s.get().concat(t.element.get()))) : e(s.not(t.element).get()), r.classesElementLookup[i[a]] = s, n.push(i[a]), o && t.classes[i[a]] && n.push(t.classes[i[a]])
                        }
                        return t = e.extend({
                            element: this.element,
                            classes: this.options.classes || {}
                        }, t), this._on(t.element, {
                            remove: "_untrackClassesElement"
                        }), t.keys && i(t.keys.match(/\S+/g) || [], !0), t.extra && i(t.extra.match(/\S+/g) || []), n.join(" ")
                    },
                    _untrackClassesElement: function(t) {
                        var n = this;
                        e.each(n.classesElementLookup, (function(r, i) {
                            -1 !== e.inArray(t.target, i) && (n.classesElementLookup[r] = e(i.not(t.target).get()))
                        }))
                    },
                    _removeClass: function(e, t, n) {
                        return this._toggleClass(e, t, n, !1)
                    },
                    _addClass: function(e, t, n) {
                        return this._toggleClass(e, t, n, !0)
                    },
                    _toggleClass: function(e, t, n, r) {
                        r = "boolean" == typeof r ? r : n;
                        var i = "string" == typeof e || null === e,
                            o = {
                                extra: i ? t : n,
                                keys: i ? e : t,
                                element: i ? this.element : e,
                                add: r
                            };
                        return o.element.toggleClass(this._classes(o), r), this
                    },
                    _on: function(t, n, r) {
                        var i, o = this;
                        "boolean" != typeof t && (r = n, n = t, t = !1), r ? (n = i = e(n), this.bindings = this.bindings.add(n)) : (r = n, n = this.element, i = this.widget()), e.each(r, (function(r, s) {
                            function a() {
                                if (t || !0 !== o.options.disabled && !e(this).hasClass("ui-state-disabled")) return ("string" == typeof s ? o[s] : s).apply(o, arguments)
                            }
                            "string" != typeof s && (a.guid = s.guid = s.guid || a.guid || e.guid++);
                            var u = r.match(/^([\w:-]*)\s*(.*)$/),
                                l = u[1] + o.eventNamespace,
                                c = u[2];
                            c ? i.on(l, c, a) : n.on(l, a)
                        }))
                    },
                    _off: function(t, n) {
                        n = (n || "").split(" ").join(this.eventNamespace + " ") + this.eventNamespace, t.off(n).off(n), this.bindings = e(this.bindings.not(t).get()), this.focusable = e(this.focusable.not(t).get()), this.hoverable = e(this.hoverable.not(t).get())
                    },
                    _delay: function(e, t) {
                        function n() {
                            return ("string" == typeof e ? r[e] : e).apply(r, arguments)
                        }
                        var r = this;
                        return setTimeout(n, t || 0)
                    },
                    _hoverable: function(t) {
                        this.hoverable = this.hoverable.add(t), this._on(t, {
                            mouseenter: function(t) {
                                this._addClass(e(t.currentTarget), null, "ui-state-hover")
                            },
                            mouseleave: function(t) {
                                this._removeClass(e(t.currentTarget), null, "ui-state-hover")
                            }
                        })
                    },
                    _focusable: function(t) {
                        this.focusable = this.focusable.add(t), this._on(t, {
                            focusin: function(t) {
                                this._addClass(e(t.currentTarget), null, "ui-state-focus")
                            },
                            focusout: function(t) {
                                this._removeClass(e(t.currentTarget), null, "ui-state-focus")
                            }
                        })
                    },
                    _trigger: function(t, n, r) {
                        var i, o, s = this.options[t];
                        if (r = r || {}, (n = e.Event(n)).type = (t === this.widgetEventPrefix ? t : this.widgetEventPrefix + t).toLowerCase(), n.target = this.element[0], o = n.originalEvent)
                            for (i in o) i in n || (n[i] = o[i]);
                        return this.element.trigger(n, r), !(e.isFunction(s) && !1 === s.apply(this.element[0], [n].concat(r)) || n.isDefaultPrevented())
                    }
                }, e.each({
                    show: "fadeIn",
                    hide: "fadeOut"
                }, (function(t, n) {
                    e.Widget.prototype["_" + t] = function(r, i, o) {
                        var s;
                        "string" == typeof i && (i = {
                            effect: i
                        });
                        var a = i ? !0 === i || "number" == typeof i ? n : i.effect || n : t;
                        "number" == typeof(i = i || {}) && (i = {
                            duration: i
                        }), s = !e.isEmptyObject(i), i.complete = o, i.delay && r.delay(i.delay), s && e.effects && e.effects.effect[a] ? r[t](i) : a !== t && r[a] ? r[a](i.duration, i.easing, o) : r.queue((function(n) {
                            e(this)[t](), o && o.call(r[0]), n()
                        }))
                    }
                })), e.widget
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        452282: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(558264), n(834912), n(162066)], void 0 === (o = "function" == typeof(r = function(e) {
                var t = !1;
                return e(document).on("mouseup", (function() {
                    t = !1
                })), e.widget("ui.mouse", {
                    version: "1.12.1",
                    options: {
                        cancel: "input, textarea, button, select, option",
                        distance: 1,
                        delay: 0
                    },
                    _mouseInit: function() {
                        var t = this;
                        this.element.on("mousedown." + this.widgetName, (function(e) {
                            return t._mouseDown(e)
                        })).on("click." + this.widgetName, (function(n) {
                            if (!0 === e.data(n.target, t.widgetName + ".preventClickEvent")) return e.removeData(n.target, t.widgetName + ".preventClickEvent"), n.stopImmediatePropagation(), !1
                        })), this.started = !1
                    },
                    _mouseDestroy: function() {
                        this.element.off("." + this.widgetName), this._mouseMoveDelegate && this.document.off("mousemove." + this.widgetName, this._mouseMoveDelegate).off("mouseup." + this.widgetName, this._mouseUpDelegate)
                    },
                    _mouseDown: function(n) {
                        if (!t) {
                            this._mouseMoved = !1, this._mouseStarted && this._mouseUp(n), this._mouseDownEvent = n;
                            var r = this,
                                i = 1 === n.which,
                                o = !("string" != typeof this.options.cancel || !n.target.nodeName) && e(n.target).closest(this.options.cancel).length;
                            return !(i && !o && this._mouseCapture(n) && (this.mouseDelayMet = !this.options.delay, this.mouseDelayMet || (this._mouseDelayTimer = setTimeout((function() {
                                r.mouseDelayMet = !0
                            }), this.options.delay)), this._mouseDistanceMet(n) && this._mouseDelayMet(n) && (this._mouseStarted = !1 !== this._mouseStart(n), !this._mouseStarted) ? (n.preventDefault(), 0) : (!0 === e.data(n.target, this.widgetName + ".preventClickEvent") && e.removeData(n.target, this.widgetName + ".preventClickEvent"), this._mouseMoveDelegate = function(e) {
                                    return r._mouseMove(e)
                                }, this._mouseUpDelegate = function(e) {
                                    return r._mouseUp(e)
                                },
                                this.document.on("mousemove." + this.widgetName, this._mouseMoveDelegate).on("mouseup." + this.widgetName, this._mouseUpDelegate), n.preventDefault(), t = !0, 0)))
                        }
                    },
                    _mouseMove: function(t) {
                        if (this._mouseMoved) {
                            if (e.ui.ie && (!document.documentMode || document.documentMode < 9) && !t.button) return this._mouseUp(t);
                            if (!t.which)
                                if (t.originalEvent.altKey || t.originalEvent.ctrlKey || t.originalEvent.metaKey || t.originalEvent.shiftKey) this.ignoreMissingWhich = !0;
                                else if (!this.ignoreMissingWhich) return this._mouseUp(t)
                        }
                        return (t.which || t.button) && (this._mouseMoved = !0), this._mouseStarted ? (this._mouseDrag(t), t.preventDefault()) : (this._mouseDistanceMet(t) && this._mouseDelayMet(t) && (this._mouseStarted = !1 !== this._mouseStart(this._mouseDownEvent, t), this._mouseStarted ? this._mouseDrag(t) : this._mouseUp(t)), !this._mouseStarted)
                    },
                    _mouseUp: function(n) {
                        this.document.off("mousemove." + this.widgetName, this._mouseMoveDelegate).off("mouseup." + this.widgetName, this._mouseUpDelegate), this._mouseStarted && (this._mouseStarted = !1, n.target === this._mouseDownEvent.target && e.data(n.target, this.widgetName + ".preventClickEvent", !0), this._mouseStop(n)), this._mouseDelayTimer && (clearTimeout(this._mouseDelayTimer), delete this._mouseDelayTimer), this.ignoreMissingWhich = !1, t = !1, n.preventDefault()
                    },
                    _mouseDistanceMet: function(e) {
                        return Math.max(Math.abs(this._mouseDownEvent.pageX - e.pageX), Math.abs(this._mouseDownEvent.pageY - e.pageY)) >= this.options.distance
                    },
                    _mouseDelayMet: function() {
                        return this.mouseDelayMet
                    },
                    _mouseStart: function() {},
                    _mouseDrag: function() {},
                    _mouseStop: function() {},
                    _mouseCapture: function() {
                        return !0
                    }
                })
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        713710: (e, t, n) => {
            var r, i, o;
            i = [n(779893), n(452282), n(720294), n(834912), n(162066)], void 0 === (o = "function" == typeof(r = function(e) {
                return e.widget("ui.slider", e.ui.mouse, {
                    version: "1.12.1",
                    widgetEventPrefix: "slide",
                    options: {
                        animate: !1,
                        classes: {
                            "ui-slider": "ui-corner-all",
                            "ui-slider-handle": "ui-corner-all",
                            "ui-slider-range": "ui-corner-all ui-widget-header"
                        },
                        distance: 0,
                        max: 100,
                        min: 0,
                        orientation: "horizontal",
                        range: !1,
                        step: 1,
                        value: 0,
                        values: null,
                        change: null,
                        slide: null,
                        start: null,
                        stop: null
                    },
                    numPages: 5,
                    _create: function() {
                        this._keySliding = !1, this._mouseSliding = !1, this._animateOff = !0, this._handleIndex = null, this._detectOrientation(), this._mouseInit(), this._calculateNewMax(), this._addClass("ui-slider ui-slider-" + this.orientation, "ui-widget ui-widget-content"), this._refresh(), this._animateOff = !1
                    },
                    _refresh: function() {
                        this._createRange(), this._createHandles(), this._setupEvents(), this._refreshValue()
                    },
                    _createHandles: function() {
                        var t, n, r = this.options,
                            i = this.element.find(".ui-slider-handle"),
                            o = "<span tabindex='0'></span>",
                            s = [];
                        for (n = r.values && r.values.length || 1, i.length > n && (i.slice(n).remove(), i = i.slice(0, n)), t = i.length; t < n; t++) s.push(o);
                        this.handles = i.add(e(s.join("")).appendTo(this.element)), this._addClass(this.handles, "ui-slider-handle", "ui-state-default"), this.handle = this.handles.eq(0), this.handles.each((function(t) {
                            e(this).data("ui-slider-handle-index", t).attr("tabIndex", 0)
                        }))
                    },
                    _createRange: function() {
                        var t = this.options;
                        t.range ? (!0 === t.range && (t.values ? t.values.length && 2 !== t.values.length ? t.values = [t.values[0], t.values[0]] : e.isArray(t.values) && (t.values = t.values.slice(0)) : t.values = [this._valueMin(), this._valueMin()]), this.range && this.range.length ? (this._removeClass(this.range, "ui-slider-range-min ui-slider-range-max"), this.range.css({
                            left: "",
                            bottom: ""
                        })) : (this.range = e("<div>").appendTo(this.element), this._addClass(this.range, "ui-slider-range")), "min" !== t.range && "max" !== t.range || this._addClass(this.range, "ui-slider-range-" + t.range)) : (this.range && this.range.remove(), this.range = null)
                    },
                    _setupEvents: function() {
                        this._off(this.handles), this._on(this.handles, this._handleEvents), this._hoverable(this.handles), this._focusable(this.handles)
                    },
                    _destroy: function() {
                        this.handles.remove(), this.range && this.range.remove(), this._mouseDestroy()
                    },
                    _mouseCapture: function(t) {
                        var n, r, i, o, s, a, u, l = this,
                            c = this.options;
                        return !c.disabled && (this.elementSize = {
                            width: this.element.outerWidth(),
                            height: this.element.outerHeight()
                        }, this.elementOffset = this.element.offset(), n = {
                            x: t.pageX,
                            y: t.pageY
                        }, r = this._normValueFromMouse(n), i = this._valueMax() - this._valueMin() + 1, this.handles.each((function(t) {
                            var n = Math.abs(r - l.values(t));
                            (i > n || i === n && (t === l._lastChangedValue || l.values(t) === c.min)) && (i = n, o = e(this), s = t)
                        })), !1 !== this._start(t, s) && (this._mouseSliding = !0, this._handleIndex = s, this._addClass(o, null, "ui-state-active"), o.trigger("focus"), a = o.offset(), u = !e(t.target).parents().addBack().is(".ui-slider-handle"), this._clickOffset = u ? {
                            left: 0,
                            top: 0
                        } : {
                            left: t.pageX - a.left - o.width() / 2,
                            top: t.pageY - a.top - o.height() / 2 - (parseInt(o.css("borderTopWidth"), 10) || 0) - (parseInt(o.css("borderBottomWidth"), 10) || 0) + (parseInt(o.css("marginTop"), 10) || 0)
                        }, this.handles.hasClass("ui-state-hover") || this._slide(t, s, r), this._animateOff = !0, !0))
                    },
                    _mouseStart: function() {
                        return !0
                    },
                    _mouseDrag: function(e) {
                        var t = {
                                x: e.pageX,
                                y: e.pageY
                            },
                            n = this._normValueFromMouse(t);
                        return this._slide(e, this._handleIndex, n), !1
                    },
                    _mouseStop: function(e) {
                        return this._removeClass(this.handles, null, "ui-state-active"), this._mouseSliding = !1, this._stop(e, this._handleIndex), this._change(e, this._handleIndex), this._handleIndex = null, this._clickOffset = null, this._animateOff = !1, !1
                    },
                    _detectOrientation: function() {
                        this.orientation = "vertical" === this.options.orientation ? "vertical" : "horizontal"
                    },
                    _normValueFromMouse: function(e) {
                        var t, n, r, i, o;
                        return "horizontal" === this.orientation ? (t = this.elementSize.width, n = e.x - this.elementOffset.left - (this._clickOffset ? this._clickOffset.left : 0)) : (t = this.elementSize.height, n = e.y - this.elementOffset.top - (this._clickOffset ? this._clickOffset.top : 0)), (r = n / t) > 1 && (r = 1), r < 0 && (r = 0), "vertical" === this.orientation && (r = 1 - r), i = this._valueMax() - this._valueMin(), o = this._valueMin() + r * i, this._trimAlignValue(o)
                    },
                    _uiHash: function(e, t, n) {
                        var r = {
                            handle: this.handles[e],
                            handleIndex: e,
                            value: void 0 !== t ? t : this.value()
                        };
                        return this._hasMultipleValues() && (r.value = void 0 !== t ? t : this.values(e), r.values = n || this.values()), r
                    },
                    _hasMultipleValues: function() {
                        return this.options.values && this.options.values.length
                    },
                    _start: function(e, t) {
                        return this._trigger("start", e, this._uiHash(t))
                    },
                    _slide: function(e, t, n) {
                        var r, i = this.value(),
                            o = this.values();
                        this._hasMultipleValues() && (r = this.values(t ? 0 : 1), i = this.values(t), 2 === this.options.values.length && !0 === this.options.range && (n = 0 === t ? Math.min(r, n) : Math.max(r, n)), o[t] = n), n !== i && !1 !== this._trigger("slide", e, this._uiHash(t, n, o)) && (this._hasMultipleValues() ? this.values(t, n) : this.value(n))
                    },
                    _stop: function(e, t) {
                        this._trigger("stop", e, this._uiHash(t))
                    },
                    _change: function(e, t) {
                        this._keySliding || this._mouseSliding || (this._lastChangedValue = t, this._trigger("change", e, this._uiHash(t)))
                    },
                    value: function(e) {
                        return arguments.length ? (this.options.value = this._trimAlignValue(e), this._refreshValue(), void this._change(null, 0)) : this._value()
                    },
                    values: function(t, n) {
                        var r, i, o;
                        if (arguments.length > 1) return this.options.values[t] = this._trimAlignValue(n), this._refreshValue(), void this._change(null, t);
                        if (!arguments.length) return this._values();
                        if (!e.isArray(arguments[0])) return this._hasMultipleValues() ? this._values(t) : this.value();
                        for (r = this.options.values, i = arguments[0], o = 0; o < r.length; o += 1) r[o] = this._trimAlignValue(i[o]), this._change(null, o);
                        this._refreshValue()
                    },
                    _setOption: function(t, n) {
                        var r, i = 0;
                        switch ("range" === t && !0 === this.options.range && ("min" === n ? (this.options.value = this._values(0), this.options.values = null) : "max" === n && (this.options.value = this._values(this.options.values.length - 1), this.options.values = null)), e.isArray(this.options.values) && (i = this.options.values.length), this._super(t, n), t) {
                            case "orientation":
                                this._detectOrientation(), this._removeClass("ui-slider-horizontal ui-slider-vertical")._addClass("ui-slider-" + this.orientation), this._refreshValue(), this.options.range && this._refreshRange(n), this.handles.css("horizontal" === n ? "bottom" : "left", "");
                                break;
                            case "value":
                                this._animateOff = !0, this._refreshValue(), this._change(null, 0), this._animateOff = !1;
                                break;
                            case "values":
                                for (this._animateOff = !0, this._refreshValue(), r = i - 1; r >= 0; r--) this._change(null, r);
                                this._animateOff = !1;
                                break;
                            case "step":
                            case "min":
                            case "max":
                                this._animateOff = !0, this._calculateNewMax(), this._refreshValue(), this._animateOff = !1;
                                break;
                            case "range":
                                this._animateOff = !0, this._refresh(), this._animateOff = !1
                        }
                    },
                    _setOptionDisabled: function(e) {
                        this._super(e), this._toggleClass(null, "ui-state-disabled", !!e)
                    },
                    _value: function() {
                        var e = this.options.value;
                        return e = this._trimAlignValue(e)
                    },
                    _values: function(e) {
                        var t, n, r;
                        if (arguments.length) return t = this.options.values[e], t = this._trimAlignValue(t);
                        if (this._hasMultipleValues()) {
                            for (n = this.options.values.slice(), r = 0; r < n.length; r += 1) n[r] = this._trimAlignValue(n[r]);
                            return n
                        }
                        return []
                    },
                    _trimAlignValue: function(e) {
                        if (e <= this._valueMin()) return this._valueMin();
                        if (e >= this._valueMax()) return this._valueMax();
                        var t = this.options.step > 0 ? this.options.step : 1,
                            n = (e - this._valueMin()) % t,
                            r = e - n;
                        return 2 * Math.abs(n) >= t && (r += n > 0 ? t : -t), parseFloat(r.toFixed(5))
                    },
                    _calculateNewMax: function() {
                        var e = this.options.max,
                            t = this._valueMin(),
                            n = this.options.step;
                        (e = Math.round((e - t) / n) * n + t) > this.options.max && (e -= n), this.max = parseFloat(e.toFixed(this._precision()))
                    },
                    _precision: function() {
                        var e = this._precisionOf(this.options.step);
                        return null !== this.options.min && (e = Math.max(e, this._precisionOf(this.options.min))), e
                    },
                    _precisionOf: function(e) {
                        var t = e.toString(),
                            n = t.indexOf(".");
                        return -1 === n ? 0 : t.length - n - 1
                    },
                    _valueMin: function() {
                        return this.options.min
                    },
                    _valueMax: function() {
                        return this.max
                    },
                    _refreshRange: function(e) {
                        "vertical" === e && this.range.css({
                            width: "",
                            left: ""
                        }), "horizontal" === e && this.range.css({
                            height: "",
                            bottom: ""
                        })
                    },
                    _refreshValue: function() {
                        var t, n, r, i, o, s = this.options.range,
                            a = this.options,
                            u = this,
                            l = !this._animateOff && a.animate,
                            c = {};
                        this._hasMultipleValues() ? this.handles.each((function(r) {
                            n = (u.values(r) - u._valueMin()) / (u._valueMax() - u._valueMin()) * 100, c["horizontal" === u.orientation ? "left" : "bottom"] = n + "%", e(this).stop(1, 1)[l ? "animate" : "css"](c, a.animate), !0 === u.options.range && ("horizontal" === u.orientation ? (0 === r && u.range.stop(1, 1)[l ? "animate" : "css"]({
                                left: n + "%"
                            }, a.animate), 1 === r && u.range[l ? "animate" : "css"]({
                                width: n - t + "%"
                            }, {
                                queue: !1,
                                duration: a.animate
                            })) : (0 === r && u.range.stop(1, 1)[l ? "animate" : "css"]({
                                bottom: n + "%"
                            }, a.animate), 1 === r && u.range[l ? "animate" : "css"]({
                                height: n - t + "%"
                            }, {
                                queue: !1,
                                duration: a.animate
                            }))), t = n
                        })) : (r = this.value(), i = this._valueMin(), o = this._valueMax(), n = o !== i ? (r - i) / (o - i) * 100 : 0, c["horizontal" === this.orientation ? "left" : "bottom"] = n + "%", this.handle.stop(1, 1)[l ? "animate" : "css"](c, a.animate), "min" === s && "horizontal" === this.orientation && this.range.stop(1, 1)[l ? "animate" : "css"]({
                            width: n + "%"
                        }, a.animate), "max" === s && "horizontal" === this.orientation && this.range.stop(1, 1)[l ? "animate" : "css"]({
                            width: 100 - n + "%"
                        }, a.animate), "min" === s && "vertical" === this.orientation && this.range.stop(1, 1)[l ? "animate" : "css"]({
                            height: n + "%"
                        }, a.animate), "max" === s && "vertical" === this.orientation && this.range.stop(1, 1)[l ? "animate" : "css"]({
                            height: 100 - n + "%"
                        }, a.animate))
                    },
                    _handleEvents: {
                        keydown: function(t) {
                            var n, r, i, o = e(t.target).data("ui-slider-handle-index");
                            switch (t.keyCode) {
                                case e.ui.keyCode.HOME:
                                case e.ui.keyCode.END:
                                case e.ui.keyCode.PAGE_UP:
                                case e.ui.keyCode.PAGE_DOWN:
                                case e.ui.keyCode.UP:
                                case e.ui.keyCode.RIGHT:
                                case e.ui.keyCode.DOWN:
                                case e.ui.keyCode.LEFT:
                                    if (t.preventDefault(), !this._keySliding && (this._keySliding = !0, this._addClass(e(t.target), null, "ui-state-active"), !1 === this._start(t, o))) return
                            }
                            switch (i = this.options.step, n = r = this._hasMultipleValues() ? this.values(o) : this.value(), t.keyCode) {
                                case e.ui.keyCode.HOME:
                                    r = this._valueMin();
                                    break;
                                case e.ui.keyCode.END:
                                    r = this._valueMax();
                                    break;
                                case e.ui.keyCode.PAGE_UP:
                                    r = this._trimAlignValue(n + (this._valueMax() - this._valueMin()) / this.numPages);
                                    break;
                                case e.ui.keyCode.PAGE_DOWN:
                                    r = this._trimAlignValue(n - (this._valueMax() - this._valueMin()) / this.numPages);
                                    break;
                                case e.ui.keyCode.UP:
                                case e.ui.keyCode.RIGHT:
                                    if (n === this._valueMax()) return;
                                    r = this._trimAlignValue(n + i);
                                    break;
                                case e.ui.keyCode.DOWN:
                                case e.ui.keyCode.LEFT:
                                    if (n === this._valueMin()) return;
                                    r = this._trimAlignValue(n - i)
                            }
                            this._slide(t, o, r)
                        },
                        keyup: function(t) {
                            var n = e(t.target).data("ui-slider-handle-index");
                            this._keySliding && (this._keySliding = !1, this._stop(t, n), this._change(t, n), this._removeClass(e(t.target), null, "ui-state-active"))
                        }
                    }
                })
            }) ? r.apply(t, i) : r) || (e.exports = o)
        },
        213398: function(e, t) {
            var n, r, i, o;
            o = function(e) {
                var t = Object.prototype.toString,
                    n = Array.isArray || function(e) {
                        return "[object Array]" === t.call(e)
                    };

                function r(e) {
                    return "function" == typeof e
                }

                function i(e) {
                    return e.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&")
                }

                function o(e, t) {
                    return null != e && "object" == typeof e && t in e
                }
                var s = RegExp.prototype.test,
                    a = /\S/;

                function u(e) {
                    return ! function(e, t) {
                        return s.call(e, t)
                    }(a, e)
                }
                var l = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        '"': "&quot;",
                        "'": "&#39;",
                        "/": "&#x2F;",
                        "`": "&#x60;",
                        "=": "&#x3D;"
                    },
                    c = /\s*/,
                    f = /\s+/,
                    h = /\s*=/,
                    d = /\s*\}/,
                    p = /#|\^|\/|>|\{|&|=|!/;

                function g(e) {
                    this.string = e, this.tail = e, this.pos = 0
                }

                function v(e, t) {
                    this.view = e, this.cache = {
                        ".": this.view
                    }, this.parent = t
                }

                function m() {
                    this.cache = {}
                }
                g.prototype.eos = function() {
                    return "" === this.tail
                }, g.prototype.scan = function(e) {
                    var t = this.tail.match(e);
                    if (!t || 0 !== t.index) return "";
                    var n = t[0];
                    return this.tail = this.tail.substring(n.length), this.pos += n.length, n
                }, g.prototype.scanUntil = function(e) {
                    var t, n = this.tail.search(e);
                    switch (n) {
                        case -1:
                            t = this.tail, this.tail = "";
                            break;
                        case 0:
                            t = "";
                            break;
                        default:
                            t = this.tail.substring(0, n), this.tail = this.tail.substring(n)
                    }
                    return this.pos += t.length, t
                }, v.prototype.push = function(e) {
                    return new v(e, this)
                }, v.prototype.lookup = function(e) {
                    var t, n = this.cache;
                    if (n.hasOwnProperty(e)) t = n[e];
                    else {
                        for (var i, s, a = this, u = !1; a;) {
                            if (e.indexOf(".") > 0)
                                for (t = a.view, i = e.split("."), s = 0; null != t && s < i.length;) s === i.length - 1 && (u = o(t, i[s])), t = t[i[s++]];
                            else t = a.view[e], u = o(a.view, e);
                            if (u) break;
                            a = a.parent
                        }
                        n[e] = t
                    }
                    return r(t) && (t = t.call(this.view)), t
                }, m.prototype.clearCache = function() {
                    this.cache = {}
                }, m.prototype.parse = function(t, r) {
                    var o = this.cache,
                        s = o[t];
                    return null == s && (s = o[t] = function(t, r) {
                        if (!t) return [];
                        var o, s, a, l = [],
                            v = [],
                            m = [],
                            b = !1,
                            y = !1;

                        function _() {
                            if (b && !y)
                                for (; m.length;) delete v[m.pop()];
                            else m = [];
                            b = !1, y = !1
                        }

                        function w(e) {
                            if ("string" == typeof e && (e = e.split(f, 2)), !n(e) || 2 !== e.length) throw new Error("Invalid tags: " + e);
                            o = new RegExp(i(e[0]) + "\\s*"), s = new RegExp("\\s*" + i(e[1])), a = new RegExp("\\s*" + i("}" + e[1]))
                        }
                        w(r || e.tags);
                        for (var x, k, E, C, S, M, O = new g(t); !O.eos();) {
                            if (x = O.pos, E = O.scanUntil(o))
                                for (var A = 0, D = E.length; A < D; ++A) u(C = E.charAt(A)) ? m.push(v.length) : y = !0, v.push(["text", C, x, x + 1]), x += 1, "\n" === C && _();
                            if (!O.scan(o)) break;
                            if (b = !0, k = O.scan(p) || "name", O.scan(c), "=" === k ? (E = O.scanUntil(h), O.scan(h), O.scanUntil(s)) : "{" === k ? (E = O.scanUntil(a), O.scan(d), O.scanUntil(s), k = "&") : E = O.scanUntil(s), !O.scan(s)) throw new Error("Unclosed tag at " + O.pos);
                            if (S = [k, E, x, O.pos], v.push(S), "#" === k || "^" === k) l.push(S);
                            else if ("/" === k) {
                                if (!(M = l.pop())) throw new Error('Unopened section "' + E + '" at ' + x);
                                if (M[1] !== E) throw new Error('Unclosed section "' + M[1] + '" at ' + x)
                            } else "name" === k || "{" === k || "&" === k ? y = !0 : "=" === k && w(E)
                        }
                        if (M = l.pop()) throw new Error('Unclosed section "' + M[1] + '" at ' + O.pos);
                        return function(e) {
                            for (var t, n = [], r = n, i = [], o = 0, s = e.length; o < s; ++o) switch ((t = e[o])[0]) {
                                case "#":
                                case "^":
                                    r.push(t), i.push(t), r = t[4] = [];
                                    break;
                                case "/":
                                    i.pop()[5] = t[2], r = i.length > 0 ? i[i.length - 1][4] : n;
                                    break;
                                default:
                                    r.push(t)
                            }
                            return n
                        }(function(e) {
                            for (var t, n, r = [], i = 0, o = e.length; i < o; ++i)(t = e[i]) && ("text" === t[0] && n && "text" === n[0] ? (n[1] += t[1], n[3] = t[3]) : (r.push(t), n = t));
                            return r
                        }(v))
                    }(t, r)), s
                }, m.prototype.render = function(e, t, n) {
                    var r = this.parse(e),
                        i = t instanceof v ? t : new v(t);
                    return this.renderTokens(r, i, n, e)
                }, m.prototype.renderTokens = function(e, t, n, r) {
                    for (var i, o, s, a = "", u = 0, l = e.length; u < l; ++u) s = void 0, "#" === (o = (i = e[u])[0]) ? s = this.renderSection(i, t, n, r) : "^" === o ? s = this.renderInverted(i, t, n, r) : ">" === o ? s = this.renderPartial(i, t, n, r) : "&" === o ? s = this.unescapedValue(i, t) : "name" === o ? s = this.escapedValue(i, t) : "text" === o && (s = this.rawValue(i)), void 0 !== s && (a += s);
                    return a
                }, m.prototype.renderSection = function(e, t, i, o) {
                    var s = this,
                        a = "",
                        u = t.lookup(e[1]);
                    if (u) {
                        if (n(u))
                            for (var l = 0, c = u.length; l < c; ++l) a += this.renderTokens(e[4], t.push(u[l]), i, o);
                        else if ("object" == typeof u || "string" == typeof u || "number" == typeof u) a += this.renderTokens(e[4], t.push(u), i, o);
                        else if (r(u)) {
                            if ("string" != typeof o) throw new Error("Cannot use higher-order sections without the original template");
                            null != (u = u.call(t.view, o.slice(e[3], e[5]), (function(e) {
                                return s.render(e, t, i)
                            }))) && (a += u)
                        } else a += this.renderTokens(e[4], t, i, o);
                        return a
                    }
                }, m.prototype.renderInverted = function(e, t, r, i) {
                    var o = t.lookup(e[1]);
                    if (!o || n(o) && 0 === o.length) return this.renderTokens(e[4], t, r, i)
                }, m.prototype.renderPartial = function(e, t, n) {
                    if (n) {
                        var i = r(n) ? n(e[1]) : n[e[1]];
                        return null != i ? this.renderTokens(this.parse(i), t, n, i) : void 0
                    }
                }, m.prototype.unescapedValue = function(e, t) {
                    var n = t.lookup(e[1]);
                    if (null != n) return n
                }, m.prototype.escapedValue = function(t, n) {
                    var r = n.lookup(t[1]);
                    if (null != r) return e.escape(r)
                }, m.prototype.rawValue = function(e) {
                    return e[1]
                }, e.name = "mustache.js", e.version = "2.2.1", e.tags = ["{{", "}}"];
                var b = new m;
                e.clearCache = function() {
                    return b.clearCache()
                }, e.parse = function(e, t) {
                    return b.parse(e, t)
                }, e.render = function(e, t, r) {
                    if ("string" != typeof e) throw new TypeError('Invalid template! Template should be a "string" but "' + (n(i = e) ? "array" : typeof i) + '" was given as the first argument for mustache#render(template, view, partials)');
                    var i;
                    return b.render(e, t, r)
                }, e.to_html = function(t, n, i, o) {
                    var s = e.render(t, n, i);
                    if (!r(o)) return s;
                    o(s)
                }, e.escape = function(e) {
                    return String(e).replace(/[&<>"'`=\/]/g, (function(e) {
                        return l[e]
                    }))
                }, e.Scanner = g, e.Context = v, e.Writer = m
            }, t && "string" != typeof t.nodeName ? o(t) : (r = [t], void 0 === (i = "function" == typeof(n = o) ? n.apply(t, r) : n) || (e.exports = i))
        },
        64531: (e, t) => {
            "use strict";
            var n, r = !("undefined" == typeof window || !window.document || !window.document.createElement);

            function i() {
                if (n) return n;
                if (!r || !window.document.body) return "indeterminate";
                var e = window.document.createElement("div");
                return e.appendChild(document.createTextNode("ABCD")), e.dir = "rtl", e.style.fontSize = "14px", e.style.width = "4px", e.style.height = "1px", e.style.position = "absolute", e.style.top = "-1000px", e.style.overflow = "scroll", document.body.appendChild(e), n = "reverse", e.scrollLeft > 0 ? n = "default" : (e.scrollLeft = 1, 0 === e.scrollLeft && (n = "negative")), document.body.removeChild(e), n
            }
            t.detectScrollType = i, t.getNormalizedScrollLeft = function(e, t) {
                var n = e.scrollLeft;
                if ("rtl" !== t) return n;
                var r = i();
                if ("indeterminate" === r) return Number.NaN;
                switch (r) {
                    case "negative":
                        return e.scrollWidth - e.clientWidth + n;
                    case "reverse":
                        return e.scrollWidth - e.clientWidth - n
                }
                return n
            }
        },
        778785: (e, t, n) => {
            "use strict";
            n.d(t, {
                mobiletouch: () => i,
                setClasses: () => s,
                touch: () => o
            });
            var r = n(23482);
            const i = r.mobiletouch,
                o = r.touch;

            function s() {
                document.documentElement.classList.add(r.touch ? "feature-touch" : "feature-no-touch", r.mobiletouch ? "feature-mobiletouch" : "feature-no-mobiletouch")
            }
        },
        638456: (e, t, n) => {
            "use strict";
            n.d(t, {
                CheckMobile: () => c,
                desktopAppVersion: () => l,
                isChrome: () => p,
                isDesktopApp: () => a,
                isEdge: () => v,
                isFF: () => g,
                isLinux: () => s,
                isMac: () => o,
                isSafari: () => m,
                isSymphonyEmbed: () => u,
                onGoPro: () => b,
                onWidget: () => h,
                supportTouch: () => d
            });
            var r = n(23482);
            const i = window.TradingView = window.TradingView || {};

            function o() {
                return r.isMac
            }

            function s() {
                return r.isLinux
            }

            function a() {
                return /TVDesktop/i.test(navigator.userAgent)
            }

            function u() {
                return i.isSymphony || !1
            }

            function l() {
                const e = navigator.userAgent.match(/TVDesktop\/([^\s]+)/);
                return e && e[1]
            }
            const c = {
                Android: () => r.isAndroid,
                BlackBerry: () => r.isBlackBerry,
                iOS: () => r.isIOS,
                Opera: () => r.isOperaMini,
                isIPad: () => r.isIPad,
                any: () => r.isAnyMobile
            };
            i.isMobile = c;
            const f = new Map;

            function h() {
                const e = window.location.pathname;
                return f.has(e) || f.set(e, function(e) {
                    const t = ["^widgetembed/?$", "^cmewidgetembed/?$", "^([0-9a-zA-Z-]+)/widgetembed/?$", "^([0-9a-zA-Z-]+)/widgetstatic/?$", "^([0-9a-zA-Z-]+)?/?mediumwidgetembed/?$", "^twitter-chart/?$", "^telegram/chart/?$", "^embed/([0-9a-zA-Z]{8})/?$", "^widgetpopup/?$", "^extension/?$", "^idea-popup/?$", "^hotlistswidgetembed/?$", "^([0-9a-zA-Z-]+)/hotlistswidgetembed/?$", "^marketoverviewwidgetembed/?$", "^([0-9a-zA-Z-]+)/marketoverviewwidgetembed/?$", "^eventswidgetembed/?$", "^tickerswidgetembed/?$", "^forexcrossrateswidgetembed/?$", "^forexheatmapwidgetembed/?$", "^marketquoteswidgetembed/?$", "^screenerwidget/?$", "^cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/marketquoteswidgetembed/?$", "^technical-analysis-widget-embed/$", "^singlequotewidgetembed/?$", "^([0-9a-zA-Z-]+)/singlequotewidgetembed/?$", "^embed-widget/([0-9a-zA-Z-]+)/(([0-9a-zA-Z-]+)/)?$", "^widget-docs/([0-9a-zA-Z-]+)/([0-9a-zA-Z-/]+)?$"],
                        n = e.replace(/^\//, "");
                    let r;
                    for (let e = t.length - 1; e >= 0; e--)
                        if (r = new RegExp(t[e]), r.test(n)) return !0;
                    return !1
                }(e)), f.get(e) ? ? !1
            }

            function d() {
                return r.mobiletouch || r.touch || r.isAnyMobile
            }
            i.onWidget = h;
            const p = r.isChrome,
                g = r.isFF,
                v = r.isEdge,
                m = r.isSafari;

            function b() {
                return "/pricing/" === window.location.pathname
            }
        },
        444372: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                t: () => r.t,
                withTranslationContext: () => i
            });
            n(142492);
            var r = n(378338);

            function i(e) {
                throw new Error("Not implemented")
            }
        },
        39654: (e, t, n) => {
            "use strict";
            n.r(t), n.d(t, {
                getIsoLanguageCodeFromLanguage: () => i
            });
            const r = {
                ar_AE: "ar",
                br: "pt",
                de_DE: "de",
                ca_ES: "ca",
                he_IL: "he",
                id_ID: "id",
                in: "en",
                kr: "ko",
                ms_MY: "ms",
                sv_SE: "sv",
                th_TH: "th",
                uk: "en",
                vi_VN: "vi",
                zh_CN: "zh-Hans",
                zh_TW: "zh-Hant",
                zh: "zh-Hans",
                hu_HU: "hu-HU"
            };

            function i(e) {
                return r[e] || e
            }
        },
        904237: (e, t, n) => {
            "use strict";
            var r = n(632227);
            t.createRoot = r.createRoot,
                r.hydrateRoot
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
                i = Symbol.for("react.fragment"),
                o = Symbol.for("react.strict_mode"),
                s = Symbol.for("react.profiler"),
                a = Symbol.for("react.provider"),
                u = Symbol.for("react.context"),
                l = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                f = Symbol.for("react.memo"),
                h = Symbol.for("react.lazy"),
                d = Symbol.iterator;
            var p = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                g = Object.assign,
                v = {};

            function m(e, t, n) {
                this.props = e, this.context = t, this.refs = v, this.updater = n || p
            }

            function b() {}

            function y(e, t, n) {
                this.props = e, this.context = t, this.refs = v, this.updater = n || p
            }
            m.prototype.isReactComponent = {}, m.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, m.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, b.prototype = m.prototype;
            var _ = y.prototype = new b;
            _.constructor = y, g(_, m.prototype), _.isPureReactComponent = !0;
            var w = Array.isArray,
                x = Object.prototype.hasOwnProperty,
                k = {
                    current: null
                },
                E = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function C(e, t, r) {
                var i, o = {},
                    s = null,
                    a = null;
                if (null != t)
                    for (i in void 0 !== t.ref && (a = t.ref), void 0 !== t.key && (s = "" + t.key), t) x.call(t, i) && !E.hasOwnProperty(i) && (o[i] = t[i]);
                var u = arguments.length - 2;
                if (1 === u) o.children = r;
                else if (1 < u) {
                    for (var l = Array(u), c = 0; c < u; c++) l[c] = arguments[c + 2];
                    o.children = l
                }
                if (e && e.defaultProps)
                    for (i in u = e.defaultProps) void 0 === o[i] && (o[i] = u[i]);
                return {
                    $$typeof: n,
                    type: e,
                    key: s,
                    ref: a,
                    props: o,
                    _owner: k.current
                }
            }

            function S(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var M = /\/+/g;

            function O(e, t) {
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

            function A(e, t, i, o, s) {
                var a = typeof e;
                "undefined" !== a && "boolean" !== a || (e = null);
                var u = !1;
                if (null === e) u = !0;
                else switch (a) {
                    case "string":
                    case "number":
                        u = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case r:
                                u = !0
                        }
                }
                if (u) return s = s(u = e), e = "" === o ? "." + O(u, 0) : o, w(s) ? (i = "", null != e && (i = e.replace(M, "$&/") + "/"), A(s, t, i, "", (function(e) {
                    return e
                }))) : null != s && (S(s) && (s = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(s, i + (!s.key || u && u.key === s.key ? "" : ("" + s.key).replace(M, "$&/") + "/") + e)), t.push(s)), 1;
                if (u = 0, o = "" === o ? "." : o + ":", w(e))
                    for (var l = 0; l < e.length; l++) {
                        var c = o + O(a = e[l], l);
                        u += A(a, t, i, c, s)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = d && e[d] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e),
                            l = 0; !(a = e.next()).done;) u += A(a = a.value, t, i, c = o + O(a, l++), s);
                    else if ("object" === a) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return u
            }

            function D(e, t, n) {
                if (null == e) return e;
                var r = [],
                    i = 0;
                return A(e, r, "", "", (function(e) {
                    return t.call(n, e, i++)
                })), r
            }

            function T(e) {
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
            var N = {
                    current: null
                },
                P = {
                    transition: null
                },
                j = {
                    ReactCurrentDispatcher: N,
                    ReactCurrentBatchConfig: P,
                    ReactCurrentOwner: k
                };
            t.Children = {
                map: D,
                forEach: function(e, t, n) {
                    D(e, (function() {
                        t.apply(this, arguments)
                    }), n)
                },
                count: function(e) {
                    var t = 0;
                    return D(e, (function() {
                        t++
                    })), t
                },
                toArray: function(e) {
                    return D(e, (function(e) {
                        return e
                    })) || []
                },
                only: function(e) {
                    if (!S(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = m, t.Fragment = i, t.Profiler = s, t.PureComponent = y, t.StrictMode = o, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = j, t.cloneElement = function(e, t, r) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var i = g({}, e.props),
                    o = e.key,
                    s = e.ref,
                    a = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (s = t.ref, a = k.current), void 0 !== t.key && (o = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
                    for (l in t) x.call(t, l) && !E.hasOwnProperty(l) && (i[l] = void 0 === t[l] && void 0 !== u ? u[l] : t[l])
                }
                var l = arguments.length - 2;
                if (1 === l) i.children = r;
                else if (1 < l) {
                    u = Array(l);
                    for (var c = 0; c < l; c++) u[c] = arguments[c + 2];
                    i.children = u
                }
                return {
                    $$typeof: n,
                    type: e.type,
                    key: o,
                    ref: s,
                    props: i,
                    _owner: a
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: u,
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
            }, t.createElement = C, t.createFactory = function(e) {
                var t = C.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: l,
                    render: e
                }
            }, t.isValidElement = S, t.lazy = function(e) {
                return {
                    $$typeof: h,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: T
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: f,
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
                return N.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return N.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return N.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return N.current.useEffect(e, t)
            }, t.useId = function() {
                return N.current.useId()
            }, t.useImperativeHandle = function(e, t, n) {
                return N.current.useImperativeHandle(e, t, n)
            }, t.useInsertionEffect = function(e, t) {
                return N.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return N.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return N.current.useMemo(e, t)
            }, t.useReducer = function(e, t, n) {
                return N.current.useReducer(e, t, n)
            }, t.useRef = function(e) {
                return N.current.useRef(e)
            }, t.useState = function(e) {
                return N.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, n) {
                return N.current.useSyncExternalStore(e, t, n)
            }, t.useTransition = function() {
                return N.current.useTransition()
            }, t.version = "18.2.0"
        },
        50959: (e, t, n) => {
            "use strict";
            e.exports = n(695257)
        },
        931924: (e, t, n) => {
            "use strict";
            var r;
            n.r(t), n.d(t, {
                disable: () => f,
                enable: () => c,
                enabled: () => u,
                getAllFeatures: () => h,
                setEnabled: () => l
            });
            var i = n(6283);
            const o = new Map,
                s = new Map,
                a = new Set;

            function u(e) {
                const t = o.get(e);
                if (void 0 !== t) return t;
                const n = s.get(e);
                return !!n && n.some(u)
            }

            function l(e, t) {
                o.set(String(e), Boolean(t))
            }

            function c(e) {
                l(e, !0)
            }

            function f(e) {
                l(e, !1)
            }

            function h() {
                const e = Object.create(null);
                for (const t of a) e[t] = u(t);
                return e
            }! function() {
                for (const [e, t] of Object.entries(r || (r = n.t(i, 2))))
                    if (a.add(e), "subsets" in t)
                        for (const n of t.subsets) {
                            a.add(n);
                            let t = s.get(n);
                            void 0 === t && (t = [], s.set(n, t)), t.push(e)
                        }
                "object" == typeof __initialDisabledFeaturesets && Array.isArray(__initialDisabledFeaturesets) && __initialDisabledFeaturesets.forEach(f), "object" == typeof __initialEnabledFeaturesets && Array.isArray(__initialEnabledFeaturesets) && __initialEnabledFeaturesets.forEach(c)
            }()
        },
        142492: (e, t, n) => {
            "use strict";
            n.r(t);
            var r = n(536794);
            const i = /{(\w+)}/g,
                o = /{(\d+)}/g;
            String.prototype.format = function(...e) {
                const t = (0, r.isObject)(e[0]),
                    n = t ? i : o,
                    s = t ? (t, n) => {
                        const r = e[0];
                        return void 0 !== r[n] ? r[n] : t
                    } : (t, n) => {
                        const r = parseInt(n, 10),
                            i = e[r];
                        return void 0 !== i ? i : t
                    };
                return this.replace(n, s)
            }
        },
        275631: (e, t, n) => {
            "use strict";
            var r = n(779893),
                i = n(778785).mobiletouch;
            ! function(e, t, n) {
                function r(r, i) {
                    i = i || r + n;
                    var o = e(),
                        s = r + "." + i + "-special-event";

                    function a(t) {
                        e(o).each((function() {
                            var n = e(this);
                            this === t.target || n.has(t.target).length || n.triggerHandler(i, [t.target])
                        }))
                    }
                    e.event.special[i] = {
                        setup: function() {
                            delete(o = o.add(this)).prevObject, 1 === o.length && e(t).bind(s, a)
                        },
                        teardown: function() {
                            delete(o = o.not(this)).prevObject, 0 === o.length && e(t).unbind(s)
                        },
                        add: function(e) {
                            var t = e.handler;
                            e.handler = function(e, n) {
                                e.target = n, t.apply(this, arguments)
                            }
                        }
                    }
                }
                e.map("click dblclick mousemove mousedown mouseup mouseover mouseout change select submit keydown keypress keyup".split(" "), (function(e) {
                    r(e)
                })), r("focusin", "focus" + n), r("focusout", "blur" + n), i && (r("touchstart", "mousedown" + n), r("touchmove", "mousemove" + n), r("touchend", "mouseup" + n)), e.addOutsideEvent = r
            }(r, document, "outside")
        },
        695556: (e, t, n) => {
            "use strict";
            var r, i, o, s, a = n(779893);
            i = (r = a)(window), o = r(document), s = function(e) {
                var t = a.data(e.target);
                t.localScroll ? e.target.scrollTop > e.target.scrollHeight - r(e.target).height() - (t.tolerance || 190) && r(this).trigger("scrolltoend") : i.scrollTop() > o.height() - i.innerHeight() - (t.tolerance || 190) && r(this).trigger("scrolltoend")
            }, r.event.special.scrolltoend = {
                setup: function(e, t) {
                    r(this).bind("scroll.scrolltoend", s)
                },
                teardown: function(e) {
                    r(this).unbind("scroll.scrolltoend", s)
                }
            }, a.event.special.scrollto = {
                bindType: "scroll",
                handle: function(e) {
                    var t = e.handleObj;
                    e.scrollData || (e.scrollData = {
                        scrollTop: i.scrollTop()
                    });
                    var n = null;
                    if ("number" == typeof e.data.to) n = e.scrollData.scrollTop > e.data.to - (e.data.tolerance || 0);
                    else {
                        if ("bottom" !== e.data.to) throw new Error('Special event scrollto: property "to" has unexpected value');
                        e.scrollData.bottomOffset || (e.scrollData.bottomOffset = o.height() - i.innerHeight()), n = e.scrollData.scrollTop > e.scrollData.bottomOffset - (e.data.tolerance || 0)
                    }
                    var r = Array.prototype.slice.apply(arguments);
                    return n ? (r.push(!0), t.handler.apply(this, r)) : e.data.twoway ? (r.push(!1), t.handler.apply(this, r)) : void 0
                }
            }
        },
        728019: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function(e, t) {
                for (var n = -1, r = null == e ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
                return i
            }
        },
        549084: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var r = n(355762),
                i = n(213383);
            const o = function(e, t) {
                for (var n = 0, o = (t = (0, r.default)(t, e)).length; null != e && n < o;) e = e[(0, i.default)(t[n++])];
                return n && n == o ? e : void 0
            }
        },
        412189: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => P
            });
            var r = n(87593),
                i = n(441083);
            const o = function(e) {
                return this.__data__.set(e, "__lodash_hash_undefined__"), this
            };
            const s = function(e) {
                return this.__data__.has(e)
            };

            function a(e) {
                var t = -1,
                    n = null == e ? 0 : e.length;
                for (this.__data__ = new i.default; ++t < n;) this.add(e[t])
            }
            a.prototype.add = a.prototype.push = o, a.prototype.has = s;
            const u = a;
            const l = function(e, t) {
                for (var n = -1, r = null == e ? 0 : e.length; ++n < r;)
                    if (t(e[n], n, e)) return !0;
                return !1
            };
            const c = function(e, t) {
                return e.has(t)
            };
            const f = function(e, t, n, r, i, o) {
                var s = 1 & n,
                    a = e.length,
                    f = t.length;
                if (a != f && !(s && f > a)) return !1;
                var h = o.get(e),
                    d = o.get(t);
                if (h && d) return h == t && d == e;
                var p = -1,
                    g = !0,
                    v = 2 & n ? new u : void 0;
                for (o.set(e, t), o.set(t, e); ++p < a;) {
                    var m = e[p],
                        b = t[p];
                    if (r) var y = s ? r(b, m, p, t, e, o) : r(m, b, p, e, t, o);
                    if (void 0 !== y) {
                        if (y) continue;
                        g = !1;
                        break
                    }
                    if (v) {
                        if (!l(t, (function(e, t) {
                                if (!c(v, t) && (m === e || i(m, e, n, r, o))) return v.push(t)
                            }))) {
                            g = !1;
                            break
                        }
                    } else if (m !== b && !i(m, b, n, r, o)) {
                        g = !1;
                        break
                    }
                }
                return o.delete(e), o.delete(t), g
            };
            var h = n(366711),
                d = n(216299),
                p = n(554523);
            const g = function(e) {
                var t = -1,
                    n = Array(e.size);
                return e.forEach((function(e, r) {
                    n[++t] = [r, e]
                })), n
            };
            const v = function(e) {
                var t = -1,
                    n = Array(e.size);
                return e.forEach((function(e) {
                    n[++t] = e
                })), n
            };
            var m = h.default ? h.default.prototype : void 0,
                b = m ? m.valueOf : void 0;
            const y = function(e, t, n, r, i, o, s) {
                switch (n) {
                    case "[object DataView]":
                        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                        e = e.buffer, t = t.buffer;
                    case "[object ArrayBuffer]":
                        return !(e.byteLength != t.byteLength || !o(new d.default(e), new d.default(t)));
                    case "[object Boolean]":
                    case "[object Date]":
                    case "[object Number]":
                        return (0, p.default)(+e, +t);
                    case "[object Error]":
                        return e.name == t.name && e.message == t.message;
                    case "[object RegExp]":
                    case "[object String]":
                        return e == t + "";
                    case "[object Map]":
                        var a = g;
                    case "[object Set]":
                        var u = 1 & r;
                        if (a || (a = v), e.size != t.size && !u) return !1;
                        var l = s.get(e);
                        if (l) return l == t;
                        r |= 2, s.set(e, t);
                        var c = f(a(e), a(t), r, i, o, s);
                        return s.delete(e), c;
                    case "[object Symbol]":
                        if (b) return b.call(e) == b.call(t)
                }
                return !1
            };
            var _ = n(438366),
                w = Object.prototype.hasOwnProperty;
            const x = function(e, t, n, r, i, o) {
                var s = 1 & n,
                    a = (0, _.default)(e),
                    u = a.length;
                if (u != (0, _.default)(t).length && !s) return !1;
                for (var l = u; l--;) {
                    var c = a[l];
                    if (!(s ? c in t : w.call(t, c))) return !1
                }
                var f = o.get(e),
                    h = o.get(t);
                if (f && h) return f == t && h == e;
                var d = !0;
                o.set(e, t), o.set(t, e);
                for (var p = s; ++l < u;) {
                    var g = e[c = a[l]],
                        v = t[c];
                    if (r) var m = s ? r(v, g, c, t, e, o) : r(g, v, c, e, t, o);
                    if (!(void 0 === m ? g === v || i(g, v, n, r, o) : m)) {
                        d = !1;
                        break
                    }
                    p || (p = "constructor" == c)
                }
                if (d && !p) {
                    var b = e.constructor,
                        y = t.constructor;
                    b == y || !("constructor" in e) || !("constructor" in t) || "function" == typeof b && b instanceof b && "function" == typeof y && y instanceof y || (d = !1)
                }
                return o.delete(e), o.delete(t), d
            };
            var k = n(726617),
                E = n(456052),
                C = n(232437),
                S = n(109125),
                M = "[object Arguments]",
                O = "[object Array]",
                A = "[object Object]",
                D = Object.prototype.hasOwnProperty;
            const T = function(e, t, n, i, o, s) {
                var a = (0, E.default)(e),
                    u = (0, E.default)(t),
                    l = a ? O : (0, k.default)(e),
                    c = u ? O : (0, k.default)(t),
                    h = (l = l == M ? A : l) == A,
                    d = (c = c == M ? A : c) == A,
                    p = l == c;
                if (p && (0, C.default)(e)) {
                    if (!(0, C.default)(t)) return !1;
                    a = !0, h = !1
                }
                if (p && !h) return s || (s = new r.default), a || (0, S.default)(e) ? f(e, t, n, i, o, s) : y(e, t, l, n, i, o, s);
                if (!(1 & n)) {
                    var g = h && D.call(e, "__wrapped__"),
                        v = d && D.call(t, "__wrapped__");
                    if (g || v) {
                        var m = g ? e.value() : e,
                            b = v ? t.value() : t;
                        return s || (s = new r.default), o(m, b, n, i, s)
                    }
                }
                return !!p && (s || (s = new r.default), x(e, t, n, i, o, s))
            };
            var N = n(513795);
            const P = function e(t, n, r, i, o) {
                return t === n || (null == t || null == n || !(0, N.default)(t) && !(0, N.default)(n) ? t != t && n != n : T(t, n, r, i, e, o))
            }
        },
        638459: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = function(e, t, n) {
                var r = -1,
                    i = e.length;
                t < 0 && (t = -t > i ? 0 : i + t), (n = n > i ? i : n) < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
                for (var o = Array(i); ++r < i;) o[r] = e[r + t];
                return o
            }
        },
        130440: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => l
            });
            var r = n(355762),
                i = n(82593),
                o = n(549084),
                s = n(638459);
            const a = function(e, t) {
                return t.length < 2 ? e : (0, o.default)(e, (0, s.default)(t, 0, -1))
            };
            var u = n(213383);
            const l = function(e, t) {
                return t = (0, r.default)(t, e), null == (e = a(e, t)) || delete e[(0, u.default)((0, i.default)(t))]
            }
        },
        355762: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => v
            });
            var r = n(456052),
                i = n(261070),
                o = n(259332);
            var s = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                a = /\\(\\)?/g;
            const u = function(e) {
                var t = (0, o.default)(e, (function(e) {
                        return 500 === n.size && n.clear(), e
                    })),
                    n = t.cache;
                return t
            }((function(e) {
                var t = [];
                return 46 === e.charCodeAt(0) && t.push(""), e.replace(s, (function(e, n, r, i) {
                    t.push(r ? i.replace(a, "$1") : n || e)
                })), t
            }));
            var l = n(366711),
                c = n(728019),
                f = n(898111),
                h = l.default ? l.default.prototype : void 0,
                d = h ? h.toString : void 0;
            const p = function e(t) {
                if ("string" == typeof t) return t;
                if ((0, r.default)(t)) return (0, c.default)(t, e) + "";
                if ((0, f.default)(t)) return d ? d.call(t) : "";
                var n = t + "";
                return "0" == n && 1 / t == -1 / 0 ? "-0" : n
            };
            const g = function(e) {
                return null == e ? "" : p(e)
            };
            const v = function(e, t) {
                return (0, r.default)(e) ? e : (0, i.default)(e, t) ? [e] : u(g(e))
            }
        },
        261070: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var r = n(456052),
                i = n(898111),
                o = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                s = /^\w*$/;
            const a = function(e, t) {
                if ((0, r.default)(e)) return !1;
                var n = typeof e;
                return !("number" != n && "symbol" != n && "boolean" != n && null != e && !(0, i.default)(e)) || (s.test(e) || !o.test(e) || null != t && e in Object(t))
            }
        },
        213383: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            var r = n(898111);
            const i = function(e) {
                if ("string" == typeof e || (0, r.default)(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t
            }
        },
        683350: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var r = n(194138),
                i = n(513795);
            const o = function(e) {
                return !0 === e || !1 === e || (0, i.default)(e) && "[object Boolean]" == (0, r.default)(e)
            }
        },
        650279: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            var r = n(412189);
            const i = function(e, t) {
                return (0, r.default)(e, t)
            }
        },
        283873: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => s
            });
            var r = n(194138),
                i = n(456052),
                o = n(513795);
            const s = function(e) {
                return "string" == typeof e || !(0, i.default)(e) && (0, o.default)(e) && "[object String]" == (0, r.default)(e)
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
        936714: (e, t, n) => {
            "use strict";
            n.d(t, {
                default: () => i
            });
            var r = n(130440);
            const i = function(e, t) {
                return null == e || (0, r.default)(e, t)
            }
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