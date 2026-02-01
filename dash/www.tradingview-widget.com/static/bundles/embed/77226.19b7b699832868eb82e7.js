(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [77226], {
        638456: (e, t, i) => {
            "use strict";
            i.r(t), i.d(t, {
                CheckMobile: () => l,
                appVersion: () => u,
                checkPageType: () => m,
                desktopAppVersion: () => h,
                isChrome: () => p,
                isDesktopApp: () => s,
                isEdge: () => k,
                isFF: () => _,
                isLinux: () => c,
                isMac: () => n,
                isSafari: () => w,
                isSymphonyEmbed: () => d,
                isWindows: () => r,
                onGoPro: () => y,
                onMainPage: () => b,
                onWidget: () => g,
                supportTouch: () => v
            });
            var o = i(23482);
            const a = window.TradingView = window.TradingView || {};

            function n() {
                return o.isMac
            }

            function r() {
                return o.isWindows
            }

            function c() {
                return o.isLinux
            }

            function s() {
                return /TVDesktop/i.test(navigator.userAgent)
            }

            function d() {
                return a.isSymphony || !1
            }

            function h() {
                const e = navigator.userAgent.match(/TVDesktop\/([^\s]+)/);
                return e && e[1]
            }

            function u() {
                const e = navigator.userAgent.match(/TradingView\/([^\s]+)/);
                return e && e[1]
            }
            const l = {
                Android: () => o.isAndroid,
                BlackBerry: () => o.isBlackBerry,
                iOS: () => o.isIOS,
                Opera: () => o.isOperaMini,
                isIPad: () => o.isIPad,
                any: () => o.isAnyMobile
            };
            a.isMobile = l;
            const f = new Map;

            function g() {
                const e = window.location.pathname;
                return f.has(e) || f.set(e, function(e) {
                    const t = ["^widgetembed/?$", "^cmewidgetembed/?$", "^([0-9a-zA-Z-]+)/widgetembed/?$", "^([0-9a-zA-Z-]+)/widgetstatic/?$", "^([0-9a-zA-Z-]+)?/?mediumwidgetembed/?$", "^twitter-chart/?$", "^telegram/chart/?$", "^embed/([0-9a-zA-Z]{8})/?$", "^widgetpopup/?$", "^extension/?$", "^idea-popup/?$", "^hotlistswidgetembed/?$", "^([0-9a-zA-Z-]+)/hotlistswidgetembed/?$", "^marketoverviewwidgetembed/?$", "^([0-9a-zA-Z-]+)/marketoverviewwidgetembed/?$", "^eventswidgetembed/?$", "^tickerswidgetembed/?$", "^forexcrossrateswidgetembed/?$", "^forexheatmapwidgetembed/?$", "^marketquoteswidgetembed/?$", "^screenerwidget/?$", "^cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/marketquoteswidgetembed/?$", "^technical-analysis-widget-embed/$", "^singlequotewidgetembed/?$", "^([0-9a-zA-Z-]+)/singlequotewidgetembed/?$", "^embed-widget/([0-9a-zA-Z-]+)/(([0-9a-zA-Z-]+)/)?$", "^widget-docs/([0-9a-zA-Z-]+)/([0-9a-zA-Z-/]+)?$"],
                        i = e.replace(/^\//, "");
                    let o;
                    for (let e = t.length - 1; e >= 0; e--)
                        if (o = new RegExp(t[e]), o.test(i)) return !0;
                    return !1
                }(e)), f.get(e) ? ? !1
            }

            function v() {
                return o.mobiletouch || o.touch || o.isAnyMobile
            }

            function m(e) {
                return new URLSearchParams(window.location.search).get("page_type") === e
            }
            a.onWidget = g;
            const p = o.isChrome,
                _ = o.isFF,
                k = o.isEdge,
                w = o.isSafari;

            function y() {
                return "/pricing/" === window.location.pathname
            }

            function b() {
                return "/" === window.location.pathname
            }
        },
        106395: () => {
            try {
                ! function(e) {
                    "use strict";
                    var t, i, o = e.document,
                        a = e.Image,
                        n = e.globalStorage,
                        r = e.swfobject;
                    try {
                        var c = e.localStorage
                    } catch (e) {}
                    try {
                        var s = e.sessionStorage
                    } catch (e) {}
                    var d = {
                            history: !1,
                            java: !1,
                            tests: 10,
                            baseurl: "",
                            lso: !0,
                            silverlight: !1,
                            domain: "",
                            authPath: !1,
                            pngCookieName: "png",
                            pngPath: "/ec/png",
                            etagCookieName: "etg",
                            etagPath: "/ec/etag",
                            cacheCookieName: "cachec",
                            cachePath: "/ec/cache",
                            staticurl: "/static/images/"
                        },
                        h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                    e._evercookie_flash_var = function(e) {
                            t = e;
                            var i = o.getElementById("myswf");
                            i && i.parentNode && i.parentNode.removeChild(i)
                        },
                        e.evercookie = e.Evercookie = function(u) {
                            u = u || {};
                            var l = {};
                            for (var f in d) {
                                var g = u[f];
                                l[f] = void 0 !== g ? g : d[f]
                            }
                            "function" == typeof l.domain && (l.domain = l.domain(e));
                            var v = l.history,
                                m = l.java,
                                p = l.tests,
                                _ = l.baseurl,
                                k = l.staticurl,
                                w = l.domain,
                                y = this;
                            this._ec = {}, this.get = function(e, t, i) {
                                y._evercookie(e, t, void 0, void 0, i)
                            }, this.set = function(e, t) {
                                y._evercookie(e, (function() {}), t)
                            }, this._evercookie = function(a, n, r, c, s) {
                                if (void 0 === y._evercookie && (y = this), void 0 === c && (c = 0), 0 === c && (y.evercookie_database_storage(a, r), y.evercookie_indexdb_storage(a, r), y.evercookie_png(a, r), y.evercookie_etag(a, r), y.evercookie_cache(a, r), l.lso && y.evercookie_lso(a, r), l.silverlight && y.evercookie_silverlight(a, r), l.authPath && y.evercookie_auth(a, r), m && y.evercookie_java(a, r), y._ec.userData = y.evercookie_userdata(a, r), y._ec.cookieData = y.evercookie_cookie(a, r), y._ec.localData = y.evercookie_local_storage(a, r), y._ec.globalData = y.evercookie_global_storage(a, r), y._ec.sessionData = y.evercookie_session_storage(a, r), y._ec.windowData = y.evercookie_window(a, r), v && (y._ec.historyData = y.evercookie_history(a, r))), void 0 !== r)(void 0 === t || void 0 === i) && c++ < p && setTimeout((function() {
                                    y._evercookie(a, n, r, c, s)
                                }), 300);
                                else if ((e.openDatabase && void 0 === y._ec.dbData || ("indexedDB" in e || (e.indexedDB = e.indexedDB || e.mozIndexedDB || e.webkitIndexedDB || e.msIndexedDB)) && (void 0 === y._ec.idbData || "" === y._ec.idbData) || void 0 === t || void 0 === y._ec.etagData || void 0 === y._ec.cacheData || void 0 === y._ec.javaData || o.createElement("canvas").getContext && (void 0 === y._ec.pngData || "" === y._ec.pngData) || void 0 === i) && c++ < p) setTimeout((function() {
                                    y._evercookie(a, n, r, c, s)
                                }), 300);
                                else {
                                    y._ec.lsoData = y.getFromStr(a, t), t = void 0, y._ec.slData = y.getFromStr(a, i), i = void 0;
                                    var d, h, u = y._ec,
                                        f = [],
                                        g = 0;
                                    for (h in y._ec = {}, u) u[h] && "null" !== u[h] && "undefined" !== u[h] && (f[u[h]] = void 0 === f[u[h]] ? 1 : f[u[h]] + 1);
                                    for (h in f) f[h] > g && (g = f[h], d = h);
                                    void 0 === d || void 0 !== s && 1 === s || y.set(a, d), "function" == typeof n && n(d, u)
                                }
                            }, this.evercookie_window = function(t, i) {
                                try {
                                    if (void 0 === i) return this.getFromStr(t, e.name);
                                    e.name = function(e, t, i) {
                                        if (e.indexOf("&" + t + "=") > -1 || 0 === e.indexOf(t + "=")) {
                                            var o, a = e.indexOf("&" + t + "=");
                                            return -1 === a && (a = e.indexOf(t + "=")), -1 !== (o = e.indexOf("&", a + 1)) ? e.substr(0, a) + e.substr(o + (a ? 0 : 1)) + "&" + t + "=" + i : e.substr(0, a) + "&" + t + "=" + i
                                        }
                                        return e + "&" + t + "=" + i
                                    }(e.name, t, i)
                                } catch (e) {}
                            }, this.evercookie_userdata = function(e, t) {
                                try {
                                    var i = this.createElem("div", "userdata_el", 1);
                                    if (i.style.behavior = "url(#default#userData)", void 0 === t) return i.load(e), i.getAttribute(e);
                                    i.setAttribute(e, t), i.save(e)
                                } catch (e) {}
                            }, this.ajax = function(e) {
                                var t, i, o, a, n, r;
                                for (t = {
                                        "X-Requested-With": "XMLHttpRequest",
                                        Accept: "text/javascript, text/html, application/xml, text/xml, */*"
                                    }, n = 0, r = (o = [function() {
                                        return new XMLHttpRequest
                                    }, function() {
                                        return new ActiveXObject("Msxml2.XMLHTTP")
                                    }, function() {
                                        return new ActiveXObject("Microsoft.XMLHTTP")
                                    }]).length; n < r; n++) {
                                    a = o[n];
                                    try {
                                        a = a();
                                        break
                                    } catch (e) {
                                        console.error(e)
                                    }
                                }
                                for (i in a.onreadystatechange = function() {
                                        4 !== a.readyState || a.status >= 400 || e.success(a.responseText)
                                    }, a.open("get", e.url, !0), t) a.setRequestHeader(i, t[i]);
                                try {
                                    a.send()
                                } catch (e) {
                                    console.error(e)
                                }
                            }, this.evercookie_cache = function(e, t) {
                                if (void 0 !== t) o.cookie = l.cacheCookieName + "=" + t + "; path=/; domain=" + w, y.ajax({
                                    url: _ + l.cachePath + "?name=" + e,
                                    success: function(e) {}
                                });
                                else {
                                    var i = this.getFromStr(l.cacheCookieName, o.cookie);
                                    y._ec.cacheData = void 0, o.cookie = l.cacheCookieName + "=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/; domain=" + w, y.ajax({
                                        url: _ + l.cachePath + "?name=" + e,
                                        success: function(e) {
                                            o.cookie = l.cacheCookieName + "=" + i + "; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/; domain=" + w, y._ec.cacheData = e
                                        }
                                    })
                                }
                            }, this.evercookie_auth = function(e, t) {
                                var i, o;
                                void 0 !== t ? (i = "//" + t + "@" + location.host + _ + l.authPath + "?name=" + e, (o = new a).style.visibility = "hidden", o.style.position = "absolute", o.src = i) : y.ajax({
                                    url: _ + l.authPath + "?name=" + e,
                                    success: function(e) {
                                        y._ec.authData = e
                                    }
                                })
                            }, this.evercookie_etag = function(e, t) {
                                if (void 0 !== t) o.cookie = l.etagCookieName + "=" + t + "; path=/; domain=" + w, y.ajax({
                                    url: _ + l.etagPath + "?name=" + e,
                                    success: function(e) {}
                                });
                                else {
                                    var i = this.getFromStr(l.etagCookieName, o.cookie);
                                    y._ec.etagData = void 0, o.cookie = l.etagCookieName + "=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/; domain=" + w, y.ajax({
                                        url: _ + l.etagPath + "?name=" + e,
                                        success: function(e) {
                                            o.cookie = l.etagCookieName + "=" + i + "; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/; domain=" + w, y._ec.etagData = e
                                        }
                                    })
                                }
                            }, this.evercookie_java = function(e, t) {
                                var i = o.getElementById("ecAppletContainer");

                                function a(i) {
                                    var a = o.getElementById(i);
                                    void 0 !== t ? a.set(e, t) : y._ec.javaData = a.get(e)
                                }
                                "undefined" != typeof dtjava && (null != i && i.length || ((i = o.createElement("div")).setAttribute("id", "ecAppletContainer"), i.style.position = "absolute", i.style.top = "-3000px", i.style.left = "-3000px", i.style.width = "1px", i.style.height = "1px", o.body.appendChild(i)), "undefined" == typeof ecApplet ? dtjava.embed({
                                    id: "ecApplet",
                                    url: k + "evercookie.jnlp",
                                    width: "1px",
                                    height: "1px",
                                    placeholder: "ecAppletContainer"
                                }, {}, {
                                    onJavascriptReady: a
                                }) : a("ecApplet"))
                            }, this.evercookie_lso = function(e, t) {
                                var i = o.getElementById("swfcontainer"),
                                    a = {},
                                    n = {},
                                    c = {};
                                null != i && i.length || ((i = o.createElement("div")).setAttribute("id", "swfcontainer"), o.body.appendChild(i)), void 0 !== t && (a.everdata = e + "=" + t), n.swliveconnect = "true", c.id = "myswf", c.name = "myswf", r.embedSWF(k + "evercookie.swf", "swfcontainer", "1", "1", "9.0.0", !1, a, n, c)
                            }, this.evercookie_png = function(e, t) {
                                var i, n, r, c = o.createElement("canvas");
                                c.style.visibility = "hidden", c.style.position = "absolute", c.width = 200, c.height = 1, c && c.getContext && ((i = new a).style.visibility = "hidden", i.style.position = "absolute", void 0 !== t ? o.cookie = l.pngCookieName + "=" + t + "; path=/; domain=" + w : (y._ec.pngData = void 0, n = c.getContext("2d"), r = this.getFromStr(l.pngCookieName, o.cookie), o.cookie = l.pngCookieName + "=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/; domain=" + w, i.onload = function() {
                                    o.cookie = l.pngCookieName + "=" + r + "; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/; domain=" + w, y._ec.pngData = "", n.drawImage(i, 0, 0);
                                    var e, t, a = n.getImageData(0, 0, 200, 1).data;
                                    for (e = 0, t = a.length; e < t && 0 !== a[e] && (y._ec.pngData += String.fromCharCode(a[e]), 0 !== a[e + 1]) && (y._ec.pngData += String.fromCharCode(a[e + 1]),
                                            0 !== a[e + 2]); e += 4) y._ec.pngData += String.fromCharCode(a[e + 2])
                                }), i.src = _ + l.pngPath + "?name=" + e)
                            }, this.evercookie_local_storage = function(e, t) {
                                try {
                                    if (c) {
                                        if (void 0 === t) return c.getItem(e);
                                        c.setItem(e, t)
                                    }
                                } catch (e) {}
                            }, this.evercookie_database_storage = function(t, i) {
                                try {
                                    if (e.openDatabase) {
                                        var o = e.openDatabase("sqlite_evercookie", "", "evercookie", 1048576);
                                        void 0 !== i ? o.transaction((function(e) {
                                            e.executeSql("CREATE TABLE IF NOT EXISTS cache(id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, value TEXT NOT NULL, UNIQUE (name))", [], (function(e, t) {}), (function(e, t) {})), e.executeSql("INSERT OR REPLACE INTO cache(name, value) VALUES(?, ?)", [t, i], (function(e, t) {}), (function(e, t) {}))
                                        })) : o.transaction((function(e) {
                                            e.executeSql("SELECT value FROM cache WHERE name=?", [t], (function(e, t) {
                                                t.rows.length >= 1 ? y._ec.dbData = t.rows.item(0).value : y._ec.dbData = ""
                                            }), (function(e, t) {}))
                                        }))
                                    }
                                } catch (e) {}
                            }, this.evercookie_indexdb_storage = function(t, i) {
                                try {
                                    if ("indexedDB" in e || (indexedDB = e.indexedDB || e.mozIndexedDB || e.webkitIndexedDB || e.msIndexedDB, IDBTransaction = e.IDBTransaction || e.webkitIDBTransaction || e.msIDBTransaction, IDBKeyRange = e.IDBKeyRange || e.webkitIDBKeyRange || e.msIDBKeyRange), indexedDB) {
                                        var o = indexedDB.open("idb_evercookie", 1);
                                        o.onerror = function(e) {}, o.onupgradeneeded = function(e) {
                                            e.target.result.createObjectStore("evercookie", {
                                                keyPath: "name",
                                                unique: !1
                                            })
                                        }, o.onsuccess = void 0 !== i ? function(e) {
                                            var o = e.target.result;
                                            if (o.objectStoreNames.contains("evercookie")) o.transaction(["evercookie"], "readwrite").objectStore("evercookie").put({
                                                name: t,
                                                value: i
                                            });
                                            o.close()
                                        } : function(e) {
                                            var i = e.target.result;
                                            if (i.objectStoreNames.contains("evercookie")) {
                                                var o = i.transaction(["evercookie"]).objectStore("evercookie").get(t);
                                                o.onsuccess = function(e) {
                                                    void 0 === o.result ? y._ec.idbData = void 0 : y._ec.idbData = o.result.value
                                                }
                                            } else y._ec.idbData = void 0;
                                            i.close()
                                        }
                                    }
                                } catch (e) {}
                            }, this.evercookie_session_storage = function(e, t) {
                                try {
                                    if (s) {
                                        if (void 0 === t) return s.getItem(e);
                                        s.setItem(e, t)
                                    }
                                } catch (e) {}
                            }, this.evercookie_global_storage = function(e, t) {
                                if (n) {
                                    var i = this.getHost();
                                    try {
                                        if (void 0 === t) return n[i][e];
                                        n[i][e] = t
                                    } catch (e) {}
                                }
                            }, this.evercookie_silverlight = function(e, t) {
                                var i, a = "4.0.50401.0",
                                    n = "";
                                void 0 !== t && (n = '<param name="initParams" value="' + e + "=" + t + '" />'), i = '<object style="position:absolute;left:-500px;top:-500px" data="data:application/x-silverlight-2," type="application/x-silverlight-2" id="mysilverlight" width="0" height="0">' + n + '<param name="source" value="' + (k + "evercookie.xap") + '"/><param name="onLoad" value="onSilverlightLoad"/><param name="onError" value="onSilverlightError"/><param name="background" value="Transparent"/><param name="windowless" value="true"/><param name="minRuntimeVersion" value="' + a + '"/><param name="autoUpgrade" value="false"/><a href="http://go.microsoft.com/fwlink/?LinkID=149156&v=' + a + '" style="display:none">Get Microsoft Silverlight</a></object>';
                                try {
                                    o.body.appendChild(i)
                                } catch (e) {}
                            }, this.encode = function(e) {
                                var t, i, o, a, n, r, c, s = "",
                                    d = 0;
                                for (e = this._utf8_encode(e); d < e.length;) a = (t = e.charCodeAt(d++)) >> 2, n = (3 & t) << 4 | (i = e.charCodeAt(d++)) >> 4,
                                    r = (15 & i) << 2 | (o = e.charCodeAt(d++)) >> 6, c = 63 & o, isNaN(i) ? r = c = 64 : isNaN(o) && (c = 64), s = s + h.charAt(a) + h.charAt(n) + h.charAt(r) + h.charAt(c);
                                return s
                            }, this.decode = function(e) {
                                var t, i, o, a, n, r, c = "",
                                    s = 0;
                                for (e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); s < e.length;) t = h.indexOf(e.charAt(s++)) << 2 | (a = h.indexOf(e.charAt(s++))) >> 4, i = (15 & a) << 4 | (n = h.indexOf(e.charAt(s++))) >> 2, o = (3 & n) << 6 | (r = h.indexOf(e.charAt(s++))), c += String.fromCharCode(t), 64 !== n && (c += String.fromCharCode(i)), 64 !== r && (c += String.fromCharCode(o));
                                return c = this._utf8_decode(c)
                            }, this._utf8_encode = function(e) {
                                for (var t, i = "", o = 0, a = (e = e.replace(/\r\n/g, "\n")).length; o < a; o++)(t = e.charCodeAt(o)) < 128 ? i += String.fromCharCode(t) : t > 127 && t < 2048 ? (i += String.fromCharCode(t >> 6 | 192), i += String.fromCharCode(63 & t | 128)) : (i += String.fromCharCode(t >> 12 | 224), i += String.fromCharCode(t >> 6 & 63 | 128), i += String.fromCharCode(63 & t | 128));
                                return i
                            }, this._utf8_decode = function(e) {
                                for (var t = "", i = 0, o = e.length, a = 0, n = 0, r = 0; i < o;)(a = e.charCodeAt(i)) < 128 ? (t += String.fromCharCode(a), i += 1) : a > 191 && a < 224 ? (n = e.charCodeAt(i + 1), t += String.fromCharCode((31 & a) << 6 | 63 & n), i += 2) : (n = e.charCodeAt(i + 1), r = e.charCodeAt(i + 2), t += String.fromCharCode((15 & a) << 12 | (63 & n) << 6 | 63 & r), i += 3);
                                return t
                            }, this.evercookie_history = function(e, t) {
                                var i, o, a = (h + "-").split(""),
                                    n = "http://www.google.com/evercookie/cache/" + this.getHost() + "/" + e,
                                    r = "",
                                    c = "",
                                    s = 1;
                                if (void 0 !== t) {
                                    if (this.hasVisited(n)) return;
                                    for (this.createIframe(n, "if"), n += "/", o = this.encode(t).split(""), i = 0; i < o.length; i++) n += o[i], this.createIframe(n, "if" + i);
                                    n += "-", this.createIframe(n, "if_")
                                } else if (this.hasVisited(n)) {
                                    for (n += "/";
                                        "-" !== r && 1 === s;)
                                        for (s = 0, i = 0; i < a.length; i++)
                                            if (this.hasVisited(n + a[i])) {
                                                "-" !== (r = a[i]) && (c += r), n += r, s = 1;
                                                break
                                            }
                                    return this.decode(c)
                                }
                            }, this.createElem = function(e, t, i) {
                                var a;
                                return (a = void 0 !== t && o.getElementById(t) ? o.getElementById(t) : o.createElement(e)).style.visibility = "hidden", a.style.position = "absolute", t && a.setAttribute("id", t), i && o.body.appendChild(a), a
                            }, this.createIframe = function(e, t) {
                                var i = this.createElem("iframe", t, 1);
                                return i.setAttribute("src", e), i
                            };
                            var b = this.waitForSwf = function(e) {
                                void 0 === e ? e = 0 : e++, e < p && void 0 === r && setTimeout((function() {
                                    b(e)
                                }), 300)
                            };
                            this.evercookie_cookie = function(e, t) {
                                if (void 0 === t) return this.getFromStr(e, o.cookie);
                                o.cookie = e + "=; expires=Mon, 20 Sep 2010 00:00:00 UTC; path=/; domain=" + w, o.cookie = e + "=" + t + "; expires=Tue, 31 Dec 2030 00:00:00 UTC; path=/; domain=" + w
                            }, this.getFromStr = function(e, t) {
                                if ("string" == typeof t) {
                                    var i, o, a = e + "=",
                                        n = t.split(/[;&]/);
                                    for (i = 0; i < n.length; i++) {
                                        for (o = n[i];
                                            " " === o.charAt(0);) o = o.substring(1, o.length);
                                        if (0 === o.indexOf(a)) return o.substring(a.length, o.length)
                                    }
                                }
                            }, this.getHost = function() {
                                return e.location.host.replace(/:\d+/, "")
                            }, this.toHex = function(e) {
                                for (var t, i = "", o = e.length, a = 0; a < o;) {
                                    for (t = e.charCodeAt(a++).toString(16); t.length < 2;) t = "0" + t;
                                    i += t
                                }
                                return i
                            }, this.fromHex = function(e) {
                                for (var t, i = "", o = e.length; o >= 0;) t = o - 2, i = String.fromCharCode("0x" + e.substring(t, o)) + i, o = t;
                                return i
                            }, this.hasVisited = function(e) {
                                -1 === this.no_color && (-1 === this._getRGB("http://samy-was-here-this-should-never-be-visited.com", -1) && (this.no_color = this._getRGB("http://samy-was-here-" + Math.floor(9999999 * Math.random()) + "rand.com")));
                                return 0 === e.indexOf("https:") || 0 === e.indexOf("http:") ? this._testURL(e, this.no_color) : this._testURL("http://" + e, this.no_color) || this._testURL("https://" + e, this.no_color) || this._testURL("http://www." + e, this.no_color) || this._testURL("https://www." + e, this.no_color)
                            };
                            var C, x, D = this.createElem("a", "_ec_rgb_link"),
                                S = "#_ec_rgb_link:visited{display:none;color:#FF0000}";
                            try {
                                C = 1, (x = o.createElement("style")).styleSheet ? x.styleSheet.innerHTML = S : x.innerHTML ? x.innerHTML = S : x.appendChild(o.createTextNode(S))
                            } catch (e) {
                                C = 0
                            }
                            this._getRGB = function(e, t) {
                                return t && 0 === C ? -1 : (D.href = e, D.innerHTML = e, o.body.appendChild(x), o.body.appendChild(D), o.defaultView ? o.defaultView.getComputedStyle(D, null).getPropertyValue("color") : D.currentStyle.color)
                            }, this._testURL = function(e, t) {
                                var i = this._getRGB(e);
                                return "rgb(255, 0, 0)" === i || "#ff0000" === i || t && i !== t ? 1 : 0
                            }
                        }
                }(window)
            } catch (e) {}
        },
        431021: () => {
            "use strict";
            var e, t, i, o, a, n;
            window.parent !== window && window.CanvasRenderingContext2D && window.TextMetrics && (t = window.CanvasRenderingContext2D.prototype) && t.hasOwnProperty("font") && t.hasOwnProperty("mozTextStyle") && "function" == typeof t.__lookupSetter__ && (i = t.__lookupSetter__("font")) && (t.__defineSetter__("font", (function(e) {
                try {
                    return i.call(this, e)
                } catch (e) {
                    if ("NS_ERROR_FAILURE" !== e.name) throw e
                }
            })), o = t.measureText, e = function() {
                this.width = 0, this.isFake = !0, this.__proto__ = window.TextMetrics.prototype
            }, t.measureText = function(t) {
                try {
                    return o.apply(this, arguments)
                } catch (t) {
                    if ("NS_ERROR_FAILURE" !== t.name) throw t;
                    return new e
                }
            }, a = t.fillText, t.fillText = function(e, t, i, o) {
                try {
                    a.apply(this, arguments)
                } catch (e) {
                    if ("NS_ERROR_FAILURE" !== e.name) throw e
                }
            }, n = t.strokeText, t.strokeText = function(e, t, i, o) {
                try {
                    n.apply(this, arguments)
                } catch (e) {
                    if ("NS_ERROR_FAILURE" !== e.name) throw e
                }
            })
        }
    }
]);