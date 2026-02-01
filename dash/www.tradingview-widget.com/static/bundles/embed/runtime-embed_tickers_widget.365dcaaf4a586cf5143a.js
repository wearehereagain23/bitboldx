(() => {
    "use strict";
    var e, t, r, a, n, d = {},
        c = {};

    function l(e) {
        var t = c[e];
        if (void 0 !== t) return t.exports;
        var r = c[e] = {
            id: e,
            loaded: !1,
            exports: {}
        };
        return d[e].call(r.exports, r, r.exports, l), r.loaded = !0, r.exports
    }
    l.m = d, l._plural = {
        ar: (e, t = 6, r = (0 == e ? 0 : 1 == e ? 1 : 2 == e ? 2 : e % 100 >= 3 && e % 100 <= 10 ? 3 : e % 100 >= 11 && e % 100 <= 99 ? 4 : 5)) => null == e ? 0 : +r,
        cs: (e, t = 3, r = (1 == e ? 0 : e >= 2 && e <= 4 ? 1 : 2)) => null == e ? 0 : +r,
        ru: (e, t = 3, r = (e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2)) => null == e ? 0 : +r,
        ro: (e, t = 3, r = (1 == e ? 0 : e % 100 > 19 || e % 100 == 0 && 0 != e ? 2 : 1)) => null == e ? 0 : +r,
        pl: (e, t = 3, r = (1 == e ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2)) => null == e ? 0 : +r,
        pt: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        de: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        en: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        es: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        sv: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        it: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        tr: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        el: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        fr: (e, t = 2, r = e > 1) => null == e ? 0 : +r,
        fa: (e, t = 1, r = 0) => null == e ? 0 : +r,
        ja: (e, t = 1, r = 0) => null == e ? 0 : +r,
        ko: (e, t = 1, r = 0) => null == e ? 0 : +r,
        th: (e, t = 1, r = 0) => null == e ? 0 : +r,
        vi: (e, t = 1, r = 0) => null == e ? 0 : +r,
        zh: (e, t = 1, r = 0) => null == e ? 0 : +r,
        he_IL: (e, t = 4, r = (1 == e ? 0 : 2 == e ? 1 : e > 10 && e % 10 == 0 ? 2 : 3)) => null == e ? 0 : +r,
        ca_ES: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        nl_NL: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
        hu_HU: (e, t = 1, r = 0) => null == e ? 0 : +r,
        id_ID: (e, t = 1, r = 0) => null == e ? 0 : +r,
        ms_MY: (e, t = 1, r = 0) => null == e ? 0 : +r,
        zh_TW: (e, t = 1, r = 0) => null == e ? 0 : +r
    }, e = [], l.O = (t, r, a, n) => {
        if (!r) {
            var d = 1 / 0;
            for (f = 0; f < e.length; f++) {
                for (var [r, a, n] = e[f], c = !0, i = 0; i < r.length; i++)(!1 & n || d >= n) && Object.keys(l.O).every((e => l.O[e](r[i]))) ? r.splice(i--, 1) : (c = !1, n < d && (d = n));
                if (c) {
                    e.splice(f--, 1);
                    var o = a();
                    void 0 !== o && (t = o)
                }
            }
            return t
        }
        n = n || 0;
        for (var f = e.length; f > 0 && e[f - 1][2] > n; f--) e[f] = e[f - 1];
        e[f] = [r, a, n]
    }, l.n = e => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return l.d(t, {
            a: t
        }), t
    }, r = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__, l.t = function(e, a) {
        if (1 & a && (e = this(e)), 8 & a) return e;
        if ("object" == typeof e && e) {
            if (4 & a && e.__esModule) return e;
            if (16 & a && "function" == typeof e.then) return e
        }
        var n = Object.create(null);
        l.r(n);
        var d = {};
        t = t || [null, r({}), r([]), r(r)];
        for (var c = 2 & a && e;
            "object" == typeof c && !~t.indexOf(c); c = r(c)) Object.getOwnPropertyNames(c).forEach((t => d[t] = () => e[t]));
        return d.default = () => e, l.d(n, d), n
    }, l.d = (e, t) => {
        for (var r in t) l.o(t, r) && !l.o(e, r) && Object.defineProperty(e, r, {
            enumerable: !0,
            get: t[r]
        })
    }, l.f = {}, l.e = e => Promise.all(Object.keys(l.f).reduce(((t, r) => (l.f[r](e, t), t)), [])), l.u = e => 61560 === e ? "__LANG__." + e + ".90a288e6a0416e4d30c3.js" : 43878 === e ? "__LANG__." + e + ".5bc677df45e2b79d8265.js" : ({
        1523: "lentaru-copyright-data-impl",
        3844: "social-pages-period-formatter",
        30362: "clear-old-settings",
        34604: "pushstream-multiplexer",
        36228: "tradingview-copyright-new-data-impl",
        36683: "snowplow-embed-widget-tracker",
        37753: "tradingview-copyright-with-border-data-impl",
        38890: "simple-dialog",
        42091: "cmoneycomtw-copyright-data-impl",
        47259: "tradingview-copyright-trade-with-data-impl",
        53259: "tradingview-copyright-data-impl"
    }[e] || e) + "." + {
        1523: "85b4967f3ef5ba0ebb7a",
        3567: "342d26ea1c71536724e1",
        3844: "d3ef3a77d61f7c8905db",
        9323: "dd7d6e1bcd754d2b0e8c",
        13672: "8341ebdf1dfb9df2d9a7",
        15371: "00ff2a41a6fa725c8853",
        18883: "8a77370386b8ed9c4ea6",
        29614: "ef31f79e2b05e8f8b2ae",
        30158: "aff94a065070a0047fb4",
        30362: "f52a8ab859e92d183e81",
        30683: "976a0bb3a8312c742364",
        32937: "f31e81e19de007d8fc25",
        34604: "3ca88a37ad3336a94099",
        36228: "0d175981d3643cc123f4",
        36683: "9b5dc56cfde1d15d071a",
        37753: "1df55fb4a0f1c07db021",
        38890: "31a335ad62219c52c746",
        42091: "7271027cf66e3565b12b",
        44213: "764772bdd089dd65325d",
        46195: "f6e44b1d246fb84137e8",
        47259: "1506334b321e3bfad158",
        47597: "9f03fab2c9b8369d9ba9",
        48661: "cfc44838b9a87083fb89",
        52431: "cbffcb565fe01782d9b9",
        53259: "98b6cc4d3e97dee809ed",
        60159: "bdbcc14fca476133dd5e",
        61144: "1d3664a9eed2c59c1a9a",
        61171: "63c7756e5f057ca54d40",
        61681: "7f04346e3fc2b81d5879",
        62526: "b21145cc6392d138ed34",
        62764: "644aea9da7689a56e7bd",
        65743: "2ee4a277d849c0a3ef89",
        66032: "5ccd1bd5d90c67203c58",
        67780: "673e6c050827a4d82467",
        73034: "ad60b83f4348cc8c1c06",
        78894: "f7a4cb3552b774c5b755",
        79317: "9cd6ad7e7d343442e54c",
        80349: "bcb118487afd37cfdf83",
        81108: "801f23458e9cc9ac3737",
        87473: "fe657f8d55452af5be97",
        88380: "59fe8d3f1c2c72d96003",
        90431: "32f5a6713a521ddc3920",
        92537: "0f35bf291cd383d9b915",
        98185: "d00e5391184812f5ac68",
        99578: "85cc7a29360f75945ac4",
        99778: "dacf261e5189777f39a5"
    }[e] + ".js", l.miniCssF = e => 88380 === e ? e + ".a76f1f682e0770622a51.css" : 18883 === e ? e + ".f564c360556ae7966a42.css" : 98185 === e ? e + ".fbb750fd312778403036.css" : 46195 === e ? e + ".5d0098bab0d2d4ea02e5.css" : 92537 === e ? e + ".c3e3ac0d52ec0b50ef58.css" : 32937 === e ? e + ".e2248aecf1ad4e148d65.css" : 61171 === e ? e + ".824ce6ce2a34d678a7bc.css" : 61681 === e ? e + ".4fd36ce21282490a58e5.css" : 67780 === e ? e + ".02fa14b40733d5717623.css" : 78894 === e ? e + ".99d03d8f14dae6be376c.css" : 66032 === e ? e + ".1ea6f7872fe820a1d9f0.css" : 13672 === e ? e + ".362fa6a7ab1f3e3b06c4.css" : e + "." + {
        9323: "a7a2d74b089d7a24775e",
        15371: "9016a1fd6e12c426a1cc",
        30158: "7bc9ff894cd07686e3a0",
        30683: "9ce134321e5f7ed1c4ad",
        44213: "023e78d26034048854d9",
        47597: "2a706db14b6877be8e14",
        52431: "a4e904a797c19fa55841",
        60159: "4a56cc6d4e135e50f14c",
        61144: "3bcf3e2b04d67b8ca804",
        62764: "32f66dc6e6b17cb00df8",
        65743: "036a29a26c132b49f814",
        79317: "f154dbaf2db33adf7006",
        90431: "c4d5f08a9b7f191daf9d",
        99578: "82cdbe2d4faf62dc601a",
        99778: "426891fd221f6d5bccbb"
    }[e] + ".css", l.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || new Function("return this")()
        } catch (e) {
            if ("object" == typeof window) return window
        }
    }(), l.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), a = {}, n = "tradingview:", l.l = (e, t, r, d) => {
        if (a[e]) a[e].push(t);
        else {
            var c, i;
            if (void 0 !== r)
                for (var o = document.getElementsByTagName("script"), f = 0; f < o.length; f++) {
                    var s = o[f];
                    if (s.getAttribute("src") == e || s.getAttribute("data-webpack") == n + r) {
                        c = s;
                        break
                    }
                }
            c || (i = !0, (c = document.createElement("script")).charset = "utf-8", c.timeout = 120, l.nc && c.setAttribute("nonce", l.nc), c.setAttribute("data-webpack", n + r), c.src = e, 0 !== c.src.indexOf(window.location.origin + "/") && (c.crossOrigin = "anonymous")), a[e] = [t];
            var u = (t, r) => {
                    c.onerror = c.onload = null, clearTimeout(b);
                    var n = a[e];
                    if (delete a[e], c.parentNode && c.parentNode.removeChild(c), n && n.forEach((e => e(r))), t) return t(r)
                },
                b = setTimeout(u.bind(null, void 0, {
                    type: "timeout",
                    target: c
                }), 12e4);
            c.onerror = u.bind(null, c.onerror), c.onload = u.bind(null, c.onload), i && document.head.appendChild(c)
        }
    }, l.r = e => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(e, "__esModule", {
            value: !0
        })
    }, l.nmd = e => (e.paths = [], e.children || (e.children = []), e), l.j = 16361, (() => {
        var e;
        l.g.importScripts && (e = l.g.location + "");
        var t = l.g.document;
        if (!e && t && (t.currentScript && (e = t.currentScript.src), !e)) {
            var r = t.getElementsByTagName("script");
            r.length && (e = r[r.length - 1].src)
        }
        if (!e) throw new Error("Automatic publicPath is not supported in this browser");
        e = e.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/"), l.p = e
    })(), l.g.location && l.p.startsWith(l.g.location.origin) && (l.p = l.p.slice(l.g.location.origin.length)), (() => {
        const e = l.u;
        l.u = t => e(t).replace("__LANG__", l.g.language)
    })(), l.p = l.g.WEBPACK_PUBLIC_PATH || l.p;
    var i = l.e,
        o = Object.create(null);

    function f(e, t) {
        return i(e).catch((function() {
            return new Promise((function(r) {
                var a = function() {
                    self.removeEventListener("online", a, !1), !1 === navigator.onLine ? self.addEventListener("online", a, !1) : r(t < 2 ? f(e, t + 1) : i(e))
                };
                setTimeout(a, t * t * 1e3)
            }))
        }))
    }
    l.e = function(e) {
        if (!o[e]) {
            o[e] = f(e, 0);
            var t = function() {
                delete o[e]
            };
            o[e].then(t, t)
        }
        return o[e]
    }, (() => {
        if ("undefined" != typeof document) {
            var e = e => new Promise(((t, r) => {
                    var a = l.miniCssF(e),
                        n = l.p + a;
                    if (((e, t) => {
                            for (var r = document.getElementsByTagName("link"), a = 0; a < r.length; a++) {
                                var n = (c = r[a]).getAttribute("data-href") || c.getAttribute("href");
                                if ("stylesheet" === c.rel && (n === e || n === t)) return c
                            }
                            var d = document.getElementsByTagName("style");
                            for (a = 0; a < d.length; a++) {
                                var c;
                                if ((n = (c = d[a]).getAttribute("data-href")) === e || n === t) return c
                            }
                        })(a, n)) return t();
                    ((e, t, r, a, n) => {
                        var d = document.createElement("link");
                        d.rel = "stylesheet", d.type = "text/css", d.onerror = d.onload = r => {
                            if (d.onerror = d.onload = null, "load" === r.type) a();
                            else {
                                var c = r && ("load" === r.type ? "missing" : r.type),
                                    l = r && r.target && r.target.href || t,
                                    i = new Error("Loading CSS chunk " + e + " failed.\n(" + l + ")");
                                i.code = "CSS_CHUNK_LOAD_FAILED", i.type = c, i.request = l, d.parentNode && d.parentNode.removeChild(d), n(i)
                            }
                        }, d.href = t, 0 !== d.href.indexOf(window.location.origin + "/") && (d.crossOrigin = "anonymous"), r ? r.parentNode.insertBefore(d, r.nextSibling) : document.head.appendChild(d)
                    })(e, n, null, t, r)
                })),
                t = {
                    16361: 0
                };
            l.f.miniCss = (r, a) => {
                t[r] ? a.push(t[r]) : 0 !== t[r] && {
                    9323: 1,
                    13672: 1,
                    15371: 1,
                    18883: 1,
                    30158: 1,
                    30683: 1,
                    32937: 1,
                    44213: 1,
                    46195: 1,
                    47597: 1,
                    52431: 1,
                    60159: 1,
                    61144: 1,
                    61171: 1,
                    61681: 1,
                    62764: 1,
                    65743: 1,
                    66032: 1,
                    67780: 1,
                    78894: 1,
                    79317: 1,
                    88380: 1,
                    90431: 1,
                    92537: 1,
                    98185: 1,
                    99578: 1,
                    99778: 1
                }[r] && a.push(t[r] = e(r).then((() => {
                    t[r] = 0
                }), (e => {
                    throw delete t[r], e
                })))
            }
        }
    })(), l.i18next = (e, t = {}, r, a = l.g.language) => {
        if (null === e) {
            if (Array.isArray(r)) return r[void 0 === t.count ? 0 : l._plural[a](t.count)].replace(/{(\w+)}/g, ((e, r) => void 0 !== (t.replace || t)[r] ? (t.replace || t)[r] : e));
            if ("object" == typeof r) return r[l.g.language] ? l.i18next(null, t, r[l.g.language]) : l.i18next(null, t, r.en, "en")
        } else if (r && e) {
            const a = `${e}${t.context?`_${t.context}`:""}`;
            if (r[a]) return l.i18next(null, t, r[a])
        }
        return "number" == typeof e ? e.toString() : "string" != typeof e ? "" : e
    }, (() => {
        var e = {
            16361: 0,
            83439: 0,
            38752: 0,
            98681: 0,
            80259: 0,
            3579: 0,
            55822: 0,
            44883: 0,
            46038: 0
        };
        l.f.j = (t, r) => {
            var a = l.o(e, t) ? e[t] : void 0;
            if (0 !== a)
                if (a) r.push(a[2]);
                else if (/^(3(6(228|511|683)|0362|3786|4604|567|7132|7753|844|8890)|4(2091|2824|3878|5953|7259|8661)|6(1127|1560|2526|3985|8558|9022)|8(0349|1108|4707|7473)|1523|29614|53259|56316|73034|78326|93579)$/.test(t)) {
                var n = new Promise(((r, n) => a = e[t] = [r, n]));
                r.push(a[2] = n);
                var d = l.p + l.u(t),
                    c = new Error;
                l.l(d, (r => {
                    if (l.o(e, t) && (0 !== (a = e[t]) && (e[t] = void 0), a)) {
                        var n = r && ("load" === r.type ? "missing" : r.type),
                            d = r && r.target && r.target.src;
                        c.message = "Loading chunk " + t + " failed.\n(" + n + ": " + d + ")", c.name = "ChunkLoadError", c.type = n, c.request = d, a[1](c)
                    }
                }), "chunk-" + t, t)
            } else e[t] = 0
        }, l.O.j = t => 0 === e[t];
        var t = (t, r) => {
                var a, n, [d, c, i] = r,
                    o = 0;
                if (d.some((t => 0 !== e[t]))) {
                    for (a in c) l.o(c, a) && (l.m[a] = c[a]);
                    if (i) var f = i(l)
                }
                for (t && t(r); o < d.length; o++) n = d[o], l.o(e, n) && e[n] && e[n][0](), e[n] = 0;
                return l.O(f)
            },
            r = self.webpackChunktradingview = self.webpackChunktradingview || [];
        r.forEach(t.bind(null, 0)), r.push = t.bind(null, r.push.bind(r))
    })(), (() => {
        const {
            miniCssF: e
        } = l;
        l.miniCssF = t => self.document && "rtl" === self.document.dir ? e(t).replace(/\.css$/, ".rtl.css") : e(t)
    })()
})();