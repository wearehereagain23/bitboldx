"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [6534], {
        794625: (e, t, o) => {
            var l;
            o.d(t, {
                    SoundGroups: () => l
                }),
                function(e) {
                    e.Classic = "classic", e.Soft = "soft", e.Nature = "nature", e.Voices = "voices", e.Funny = "funny"
                }(l || (l = {}))
        },
        901653: (e, t, o) => {
            o.r(t), o.d(t, {
                DEFAULT_SOUNDS: () => oe,
                alertSounds: () => re,
                availableSounds: () => le,
                enableAlertSoundsForMobile: () => de,
                enableForMobile: () => ce,
                extendedAlertSounds: () => ne,
                isPlaying: () => pe,
                onStopped: () => ie,
                play: () => ue,
                stop: () => se
            });
            var l = o(444372),
                a = o(314802),
                r = o(735566),
                n = o(820028);
            const u = o.p + "alarm_clock.6f8cd36a9014a21689b4.mp3";
            var s = o(794625);
            const i = o.p + "beep_beep.bab135a15f510bd98588.mp3",
                p = o.p + "alert_calling.2d30860faa6c178160ca.mp3",
                d = o.p + "chirpy.4744f7da9f927189b10d.mp3",
                c = o.p + "fault.cfc95c88bb19426a6e1b.mp3",
                f = o.p + "hand_bell.c76ac6daba598e5b2afe.mp3",
                h = o.p + "banjo.14756edf0e15bfa5da2f.mp3",
                m = o.p + "droplet.ca6d2c499e597840526b.mp3",
                g = o.p + "flickering.d6340e8e681714460c40.mp3",
                b = o.p + "hoarse.a0856f5787c157b881b7.mp3",
                v = o.p + "knock-knock.7834ace4c7d5c774771a.mp3",
                y = o.p + "promise.628a7393fa6c4af52bd8.mp3",
                P = o.p + "trumpets.8c9cd33e0117c3686ae7.mp3",
                S = o.p + "you-win.4c7ffe31282a3b914746.mp3",
                A = o.p + "bullfrog.ebd9aa7bcb8786456a9c.mp3",
                F = o.p + "cat.809cbf60395d0111bae0.mp3",
                G = o.p + "dog.7b66768410922ab03cb8.mp3",
                k = o.p + "raven.2061b593ba4877dc2083.mp3",
                w = o.p + "rooster.86da3fb02a298f618942.mp3",
                $ = o.p + "thunder.b828ea823350efb7f38d.mp3",
                N = o.p + "water-drop.bd602673fd7f064a4192.mp3",
                E = o.p + "whale.dbc6cff6622d2c62aaa0.mp3",
                _ = o.p + "attention.037647f55f2fc88f48ba.mp3",
                C = o.p + "guess-what.9cccb6a6c974aa8f1877.mp3",
                V = o.p + "hey-pssst.cf3eb0a9a71df7514049.mp3",
                M = o.p + "hey-take-a-look.c430d9f4b0838f1bd6dc.mp3",
                j = o.p + "hey.2b4aeea02149df26e468.mp3",
                L = o.p + "look-at-me.1ae78c4b443665856672.mp3",
                O = o.p + "mmm-sexy.7c5ae9baa555f8c4d937.mp3",
                T = o.p + "oh.c498fe4bef7accd3b39d.mp3",
                B = o.p + "applauses.50c6cf529e2d91b7f6e3.mp3",
                x = o.p + "breaking-some-glass.0ca905d9353c083274e7.mp3",
                D = o.p + "cash-register.f39452c88489cdb0f493.mp3",
                U = o.p + "chimes-power-down.936643d2f0b2c71f7c26.mp3",
                W = o.p + "dramatic-one-note.8a8a84c48ffe9387335e.mp3",
                q = o.p + "jackpot.8d12a9abcfb174e3f98d.mp3",
                z = o.p + "man-laughing.54140d7b0fba76214e13.mp3",
                H = o.p + "martian-gun.cc9a32aca401962ed4e6.mp3",
                I = [{
                    title: l.t(null, void 0, o(839332)),
                    path: "alert/beep_beep",
                    filePath: i,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Classic
                }, {
                    title: l.t(null, void 0, o(115638)),
                    path: "alert/calling",
                    filePath: p,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Classic
                }, {
                    title: l.t(null, void 0, o(799946)),
                    path: "alert/chirpy",
                    filePath: d,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Classic
                }, {
                    title: l.t(null, void 0, o(401103)),
                    path: "alert/fault",
                    filePath: c,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Classic
                }, {
                    title: l.t(null, void 0, o(552275)),
                    path: "alert/hand_bell",
                    filePath: f,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Classic
                }, {
                    title: l.t(null, void 0, o(365145)),
                    path: "alert/soft/banjo",
                    filePath: h,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(248502)),
                    path: "alert/soft/droplet",
                    filePath: m,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(442612)),
                    path: "alert/soft/flickering",
                    filePath: g,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(365145)),
                    path: "alert/soft/banjo",
                    filePath: h,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(697086)),
                    path: "alert/soft/hoarse",
                    filePath: b,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(898428)),
                    path: "alert/soft/knock-knock",
                    filePath: v,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(519700)),
                    path: "alert/soft/promise",
                    filePath: y,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(979552)),
                    path: "alert/soft/trumpets",
                    filePath: P,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(106065)),
                    path: "alert/soft/you-win",
                    filePath: S,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Soft
                }, {
                    title: l.t(null, void 0, o(162131)),
                    path: "alert/nature/bullfrog",
                    filePath: A,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(908113)),
                    path: "alert/nature/cat",
                    filePath: F,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(211227)),
                    path: "alert/nature/dog",
                    filePath: G,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(255972)),
                    path: "alert/nature/raven",
                    filePath: k,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(774707)),
                    path: "alert/nature/rooster",
                    filePath: w,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(32901)),
                    path: "alert/nature/thunder",
                    filePath: $,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(802808)),
                    path: "alert/nature/water-drop",
                    filePath: N,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(868420)),
                    path: "alert/nature/whale",
                    filePath: E,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Nature
                }, {
                    title: l.t(null, void 0, o(369400)),
                    path: "alert/voices/attention",
                    filePath: _,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(206107)),
                    path: "alert/voices/guess-what",
                    filePath: C,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(223991)),
                    path: "alert/voices/hey-pssst",
                    filePath: V,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(410679)),
                    path: "alert/voices/hey-take-a-look",
                    filePath: M,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(449910)),
                    path: "alert/voices/hey",
                    filePath: j,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(443081)),
                    path: "alert/voices/look-at-me",
                    filePath: L,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(187004)),
                    path: "alert/voices/mmm-sexy",
                    filePath: O,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(108765)),
                    path: "alert/voices/oh",
                    filePath: T,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Voices
                }, {
                    title: l.t(null, void 0, o(628381)),
                    path: "alert/funny/applauses",
                    filePath: B,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(155125)),
                    path: "alert/funny/breaking-some-glass",
                    filePath: x,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(235071)),
                    path: "alert/funny/cash-register",
                    filePath: D,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(574467)),
                    path: "alert/funny/chimes-power-down",
                    filePath: U,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(388555)),
                    path: "alert/funny/dramatic-one-note",
                    filePath: W,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(870057)),
                    path: "alert/funny/jackpot",
                    filePath: q,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(448820)),
                    path: "alert/funny/man-laughing",
                    filePath: z,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }, {
                    title: l.t(null, void 0, o(594684)),
                    path: "alert/funny/martian-gun",
                    filePath: H,
                    soundForAlerts: !0,
                    group: s.SoundGroups.Funny
                }],
                J = o.p + "fired.81a5ac6286515b9c6096.mp3",
                K = o.p + "3_notes_reverb.a2b1477fb3cac94fd832.mp3",
                Q = o.p + "chat_calling.067c844a001001872f78.mp3",
                R = o.p + "call.6d2888370f40fbb8cd8d.mp3",
                X = o.p + "notification.01a81746825289ed9423.mp3",
                Y = o.p + "hangup.0a486c8d934145d68c11.mp3",
                Z = o.p + "message.c44275a460737d0d50ff.mp3",
                ee = o.p + "popup.184287feaec7efccbb27.mp3",
                te = (0, r.getLogger)("Lib.Sound", {
                    color: "#dea433"
                }),
                oe = {
                    sound: "notification/notification",
                    alert: "alert/fired"
                },
                le = [{
                    title: l.t(null, void 0, o(510526)),
                    path: "alert/alarm_clock",
                    soundForAlerts: !0,
                    filePath: u,
                    group: s.SoundGroups.Classic
                }];
            le.unshift({
                path: oe.sound,
                title: l.t(null, void 0, o(916564)),
                common: !0,
                filePath: X,
                group: s.SoundGroups.Classic
            }, {
                title: l.t(null, void 0, o(27373)),
                path: "chat/message",
                filePath: Z,
                common: !0
            }, {
                title: l.t(null, void 0, o(210308)),
                path: "chat/popup",
                filePath: ee,
                common: !0
            }, {
                title: l.t(null, void 0, o(198615)),
                path: "chat/call",
                filePath: R
            }, {
                title: l.t(null, void 0, o(286949)),
                path: "chat/calling",
                filePath: Q
            }, {
                title: l.t(null, void 0, o(451133)),
                path: "chat/hangup",
                filePath: Y
            }, {
                title: l.t(null, void 0, o(201320)),
                path: oe.alert,
                filePath: J,
                soundForAlerts: !0,
                group: s.SoundGroups.Classic
            }, {
                title: l.t(null, void 0, o(723879)),
                path: "alert/3_notes_reverb",
                filePath: K,
                soundForAlerts: !0,
                group: s.SoundGroups.Classic
            }), le.push(...I);
            const ae = {};

            function re() {
                return le.filter((e => !!e.soundForAlerts && e.group === s.SoundGroups.Classic))
            }

            function ne() {
                return le.filter((e => !!e.soundForAlerts))
            }

            function ue(e = oe.sound, t, o) {
                if ((0, a.isOnMobileAppPage)("any")) return Promise.resolve();
                te.logNormal(`Sound play attempt for "${e}" duration-${t||0}s;`);
                return fe(e).play(t, o)
            }

            function se(e, t = !1) {
                if ((0, a.isOnMobileAppPage)("any")) return;
                let o = [];
                e ? o.push(fe(e)) : o = Object.values(ae), o.forEach((e => {
                    e.stop(t)
                }))
            }

            function ie(e, t) {
                (0, a.isOnMobileAppPage)("any") || fe(e).playing.subscribe((e => {
                    e || t()
                }), {
                    once: !0
                })
            }

            function pe(e) {
                return !(0, a.isOnMobileAppPage)("any") && fe(e).playing.value()
            }

            function de() {
                ce(re().map((e => e.path)))
            }

            function ce(e) {
                if ((0, a.isOnMobileAppPage)("any")) return;
                if (!e) return;
                if (!/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(window.navigator.userAgent)) return;
                if (Array.isArray(e) || (e = [e]), 0 === (e = e.filter((e => {
                        const t = fe(e);
                        return !(!t || !t.el.load || t._mobilePreloadActive) && (t._mobilePreloadActive = !0, !0)
                    }))).length) return void te.logNormal("enableForMobile no sounds passed");
                const t = () => {
                        const l = [];
                        Array.isArray(e) && e.forEach((e => {
                            const t = fe(e);
                            t.el.load();
                            const o = t.play().catch((e => {
                                if ("AbortError" !== e.name) throw te.logError(`enableForMobile for "${t.el.src}" preload error: - ${e.message}`), e
                            }));
                            t.el.pause(), l.push(o)
                        })), Promise.all(l).then((() => {
                            te.logNormal("enableForMobile sounds initialized")
                        })), o.forEach((e => {
                            document.removeEventListener(e, t, !0)
                        }))
                    },
                    o = ["click", "touchend", "keydown"];
                o.forEach((e => {
                    document.addEventListener(e, t, !0)
                }))
            }
            const fe = e => {
                if (e in ae) return ae[e];
                te.logNormal(`requested sound  ${e} not cached, building a new audio element`);
                const t = le.find((t => t.path === e));
                if (void 0 === t) throw new Error(`Cannot find sound "${e}"`);
                const o = new Audio(t.filePath),
                    l = new n.WatchedValue(t.soundForAlerts ? .5 : 1);
                let a = l;
                const r = () => {
                        o.volume = a.value(), te.logNormal(`Volume for sound ${e} is set to ${o.volume}`)
                    },
                    u = () => {
                        a.unsubscribe(r), a = l, r()
                    };
                r();
                const s = {
                    el: o,
                    playing: new n.WatchedValue(!1),
                    play: (t = 0, o) => s.playing.value() ? (te.logNormal("sound already playing"), Promise.reject("already playing")) : (s.playing.setValue(!0), new Promise(((l, n) => {
                        let u = t > 0;
                        const i = () => {
                            const t = function(e) {
                                try {
                                    te.logNormal(`"${e.el.src}" triggering html5 play method, readyState - ${e.el.readyState}; muted - ${e.el.muted}; volume - ${e.el.volume}; currentTime - ${e.el.currentTime}`);
                                    let t = e.el.play();
                                    return t || (t = Promise.resolve()), t
                                } catch (t) {
                                    return te.logError(`play method for "${e.el.src}" catch error - ${t.message}`), Promise.reject(t)
                                }
                            }(s);
                            t.catch((t => {
                                te.logNormal(`stop counting sound "${e}"; as playing due to an error: ${t.message}`), s.stop(), n(t)
                            }))
                        };
                        s._onEnded = () => {
                            u ? i() : (s.stop(), l())
                        }, s.el.addEventListener("ended", s._onEnded), u && setTimeout((() => {
                            te.logNormal(`"${e}" repeat timeout - ${t}s off`), u = !1
                        }), 1e3 * t), o && (e => {
                            a.unsubscribe(r), a = e, a.subscribe(r), r()
                        })(o), i()
                    })).finally(u)),
                    stop: (e = !1) => {
                        s.el.pause(), e && (s.el.currentTime = 0), s.playing.setValue(!1), s._onEnded && s.el.removeEventListener("ended", s._onEnded)
                    }
                };
                ae[e] = s;
                return ["canplaythrough", "error"].forEach((t => {
                    o.addEventListener(t, (() => {
                        te.logNormal(`for sound "${e}", event - ${t} is fired`)
                    }), !1)
                })), te.logNormal(`canPlayType - ${o.canPlayType("audio/mp3")}`), ae[e]
            };
            ce(le.filter((e => !!e.common)).map((e => e.path)))
        }
    }
]);