"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [54663], {
        54663: (e, t, i) => {
            i.r(t), i.d(t, {
                notifications: () => b
            });
            var s = i(650151),
                o = i(901653),
                n = i(226722),
                r = i(155040),
                a = i(180349),
                c = i(820028),
                u = i(547465),
                _ = i(803912),
                h = i(64834),
                l = i(378338);

            function p(e) {
                switch (e) {
                    case h.NotificationsGroup.All:
                        return [];
                    case h.NotificationsGroup.Comments:
                        return ["broker_reply", "mind_commented", "comment", "comment_pine"];
                    case h.NotificationsGroup.Boosts:
                        return ["vote", "vote_pine"];
                    case h.NotificationsGroup.Mentions:
                        return ["mention_in_chat", "mention_in_ideas_comment", "mention_in_script_comment", "mind_mentioned_in_comment"];
                    case h.NotificationsGroup.Follows:
                        return ["follow_user"];
                    case h.NotificationsGroup.Broker:
                        return ["broker_review", "broker_review_update"];
                    case h.NotificationsGroup.Accesses:
                        return ["access_to_script"];
                    default:
                        return []
                }
            }

            function d(e) {
                return ["broker_reply", "mind_commented", "comment", "comment_pine"].includes(e.type) ? h.NotificationsGroup.Comments : ["vote", "vote_pine"].includes(e.type) ? h.NotificationsGroup.Boosts : ["mention_in_chat", "mention_in_ideas_comment", "mention_in_script_comment", "mind_mentioned_in_comment"].includes(e.type) ? h.NotificationsGroup.Mentions : "follow_user" === e.type ? h.NotificationsGroup.Follows : ["broker_review", "broker_review_update"].includes(e.type) && window.user.is_broker ? h.NotificationsGroup.Broker : "access_to_script" === e.type ? h.NotificationsGroup.Accesses : h.NotificationsGroup.All
            }

            function m(e) {
                const t = function(e) {
                        const t = e.user.username;
                        switch (e.type) {
                            case "access_to_script":
                                return l.t(null, void 0, i(323485));
                            case "broker_reply":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(151156));
                            case "broker_review":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(977165));
                            case "broker_review_update":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(563611));
                            case "comment":
                                return l.t(null, {
                                    replace: {
                                        username: t,
                                        name: e.chart_title || ""
                                    }
                                }, i(358115));
                            case "vote":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(712330));
                            case "follow_user":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(345565));
                            case "mind_commented":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(566539));
                            case "vote_pine":
                                return l.t(null, {
                                    replace: {
                                        username: t,
                                        title: e.chart_title || ""
                                    }
                                }, i(184929));
                            case "mind_mentioned_in_comment":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(860381));
                            case "mention_in_script_comment":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(345994));
                            case "mention_in_ideas_comment":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(316101));
                            case "mention_in_chat":
                                return l.t(null, {
                                    replace: {
                                        username: t
                                    }
                                }, i(695154));
                            case "comment_pine":
                                return l.t(null, {
                                    replace: {
                                        username: t,
                                        name: e.chart_title || ""
                                    }
                                }, i(711872));
                            default:
                                return ""
                        }
                    }(e),
                    s = function(e) {
                        if ("follow_user" === e.type) return l.t(null, void 0, i(983343));
                        if (["vote", "vote_pine"].includes(e.type)) return e.chart_title ? ? "";
                        if ("access_to_script" === e.type) return e.script_name ? ? "";
                        return e.description ? ? ""
                    }(e).trim().slice(0, 256);
                return {
                    title: t,
                    trackingLabel: "follow_user" === e.type ? e.user.id.toString() : "",
                    text: s
                }
            }
            class f {
                constructor(e) {
                    this._listeners = new Map, this._buckets = [], this._totalListeners = [], this.addNotification = e => {
                        const t = [];
                        this._buckets.forEach((i => {
                            const s = i.getGroup();
                            (p(s).includes(e.type) || s === h.NotificationsGroup.All) && (t.push(s), this.setState((t => {
                                const s = null !== i.get().next,
                                    o = { ...t
                                    };
                                return o.counter++, o.received[e.type] || (o.received[e.type] = 0), o.received[e.type]++, s && (o.notifications = [{ ...e,
                                    unread: !0
                                }, ...t.notifications]), o
                            }), s))
                        })), t.forEach((e => this.emit(e)))
                    }, this.setState = (e, t) => {
                        const i = this._getBucket(t);
                        i.set(e(i.get()))
                    }, this.getState = e => this._getBucket(e).get(), this.getTotalState = () => this._totalState, this.subscribe = (e, t) => {
                        this._listeners.has(t) || this._listeners.set(t, []);
                        const i = (0, s.ensureDefined)(this._listeners.get(t));
                        return i.push(e), () => {
                            this._listeners.set(t, i.filter((t => t !== e)))
                        }
                    }, this.subscribeTotal = e => (this._totalListeners.push(e), () => {
                        this._totalListeners = this._totalListeners.filter((t => t !== e))
                    }), this.emit = e => {
                        this._totalState = this._computeTotalState(), this._listeners.has(e) && this._listeners.get(e) ? .forEach((e => e())), this._totalListeners.forEach((e => e()))
                    }, this._buckets = this._createBuckets(e), this._totalState = this._computeTotalState()
                }
                markUnread(e) {
                    this.setState((e => {
                        const t = { ...e.received
                            },
                            i = e.notifications.map((e => e && t[e.type] ? (t[e.type]--, { ...e,
                                unread: !0
                            }) : e));
                        return { ...e,
                            notifications: i
                        }
                    }), e)
                }
                _computeTotalState() {
                    return this._buckets.reduce(((e, t) => (e[t.getGroup()] = t.get(), e)), {})
                }
                _createBuckets(e) {
                    const t = [];
                    return e.forEach((e => {
                        t.push(new g(e))
                    })), t
                }
                _getBucket(e) {
                    return (0, s.ensureDefined)(this._buckets.find((t => t.getGroup() === e)))
                }
            }
            class g {
                constructor(e) {
                    this._state = {
                        notifications: [],
                        next: null,
                        counter: 0,
                        received: {}
                    }, this._group = e, this._state.counter = this._getCount(), this._state.received = this._getReceived()
                }
                set(e) {
                    this._state = e
                }
                get() {
                    return this._state
                }
                getGroup() {
                    return this._group
                }
                _getCount() {
                    const e = p(this._group),
                        t = window.user ? .notification_count ? .user || {};
                    return Object.keys(t).reduce(((i, s) => e.includes(s) && t[s] || this._group === h.NotificationsGroup.All ? i + Number(t[s]) : i), 0)
                }
                _getReceived() {
                    const e = p(this._group),
                        t = window.user ? .notification_count ? .user || {};
                    return Object.keys(t).reduce(((i, s) => ((e.includes(s) && t[s] || this._group === h.NotificationsGroup.All) && (i[s] = Number(t[s])), i)), {})
                }
            }
            class w {
                constructor() {
                    this._viewed = new Set, this._read = new Set, this._queue = [], this._timer = null, this._xEventPrefix = "notification-center-", this._xEventReadFromOtherTab = this._xEventPrefix + "read_from_other_tab", this._onNotificationsReadFromOtherTab = e => {
                        JSON.parse(e).forEach((e => this._viewed.add(e)))
                    }, n.TVXWindowEvents.on(this._xEventReadFromOtherTab, this._onNotificationsReadFromOtherTab)
                }
                destroy() {
                    this._timer && clearTimeout(this._timer), n.TVXWindowEvents.off(this._xEventReadFromOtherTab, this._onNotificationsReadFromOtherTab)
                }
                isRead(e) {
                    return this._read.has(e.id)
                }
                view(e) {
                    this._viewed.add(e.id), this._send(e.id)
                }
                markViewedAsRead() {
                    this._viewed.forEach((e => {
                        this._read.add(e)
                    }))
                }
                _send(e) {
                    this._timer && clearTimeout(this._timer), this._queue.push(e), this._timer = setTimeout((() => {
                        n.TVXWindowEvents.emit(this._xEventReadFromOtherTab, JSON.stringify(this._queue)), this._queue = [], this._timer = null
                    }), 1e3)
                }
            }
            class v {
                constructor(e) {
                    this._pushStreamChannel = "notification:user",
                        this._messageReceived = new u.Delegate, this._reader = new w, this._xEventPrefix = "notification-center-", this._xEventResetNotificationTab = this._xEventPrefix + "reset-notification-tab", this.resetAll = async () => {
                            await this._reset(h.NotificationsGroup.All), this.resetCounter(h.NotificationsGroup.All), n.TVXWindowEvents.emit(this._xEventResetNotificationTab, JSON.stringify(h.NotificationsGroup.All))
                        }, this._onMessage = e => {
                            this._storage.addNotification(e), this._updateCounter(), this._messageReceived.fire(e)
                        }, this._storage = new f(this.groups()), this._counter = e, this._updateCounter()
                }
                init() {
                    this._connect()
                }
                destroy() {
                    this._disconnect(), this._reader.destroy()
                }
                storage() {
                    return this._storage
                }
                reader() {
                    return this._reader
                }
                markRead() {
                    this._reader.markViewedAsRead()
                }
                groups() {
                    const e = [h.NotificationsGroup.All, h.NotificationsGroup.Comments, h.NotificationsGroup.Mentions, h.NotificationsGroup.Follows, h.NotificationsGroup.Boosts];
                    return window.user.is_broker && e.push(h.NotificationsGroup.Broker), e.push(h.NotificationsGroup.Accesses), e
                }
                async getNotifications(e) {
                    const t = new URL("/api/v1/user/onsite_notifications/", window.location.origin),
                        i = p(e);
                    t.searchParams.append("type", "user"), i.length && t.searchParams.append("subtypes", i.join(","));
                    const s = await (0, _.fetch)(t.href, {
                            method: "GET"
                        }),
                        o = await s.json();
                    this._storage.setState((e => ({ ...e,
                        notifications: [...e.notifications, ...o.results],
                        next: o.next
                    })), e), this._storage.markUnread(e), this._storage.emit(e)
                }
                async getNext(e, t) {
                    const i = await (0, _.fetch)(e, {
                            method: "GET"
                        }),
                        s = await i.json();
                    this._storage.setState((e => ({ ...e,
                        notifications: [...e.notifications, ...s.results],
                        next: s.next
                    })), t), this._storage.markUnread(t), this._storage.emit(t)
                }
                async resetGroupCounter(e) {
                    await this._reset(e), this.resetCounter(e)
                }
                onMessageReceived() {
                    return this._messageReceived
                }
                resetCounter(e) {
                    if (e === h.NotificationsGroup.All) this.groups().forEach((e => {
                        this._storage.setState((e => ({ ...e,
                            counter: 0
                        })), e), this._storage.emit(e)
                    }));
                    else {
                        const t = this._storage.getState(e).counter;
                        this._storage.setState((e => ({ ...e,
                            counter: 0
                        })), e), this._storage.setState((e => ({ ...e,
                            counter: e.counter - t
                        })), h.NotificationsGroup.All), this._storage.emit(e), this._storage.emit(h.NotificationsGroup.All)
                    }
                    this._updateCounter()
                }
                async _reset(e) {
                    const t = new URL("/api/v1/user/onsite_notifications/reset/", window.location.origin),
                        i = p(e);
                    t.searchParams.append("type", "user"), i.length && t.searchParams.append("subtypes", i.join(",")), await (0, _.fetch)(t.href, {
                        method: "POST",
                        credentials: "include"
                    })
                }
                _updateCounter() {
                    this._counter.setValue(this._storage.getState(h.NotificationsGroup.All).counter)
                }
                _connect() {
                    a.pushStreamMultiplexer.on(this._pushStreamChannel, this._onMessage)
                }
                _disconnect() {
                    a.pushStreamMultiplexer.off(this._pushStreamChannel, this._onMessage)
                }
            }
            class N {
                constructor() {
                    this._counter = new c.WatchedValue(0), this._groupChangeDelegate = new u.Delegate, this._activeGroup = new c.WatchedValue(h.NotificationsGroup.All), this._model = null, this._xEventPrefix = "notification-center-", this._xEventResetNotificationTab = this._xEventPrefix + "reset-notification-tab", this._isDialogOpen = !1, this._onMessage = e => {
                        const t = a.pushStreamMultiplexer.ownPushStream();
                        if (window.user.notification_popup && t && this._showDesktopNotification(e), this._isDialogOpen) {
                            const t = d(e);
                            t === this._activeGroup.value() && this._reset(t)
                        } else window.user.notification_sound && t && (0, o.play)(o.DEFAULT_SOUNDS.sound)
                    }, this._onLoginStateChange = () => {
                        window.is_authenticated ? this._creteModel() : (this._counter.setValue(0), this._closeDialog && this._closeDialog(), this._destroyModel())
                    }, this._onSelectGroup = e => {
                        this._activeGroup.setValue(e), this._reset(e)
                    }, this._onResetGroup = e => {
                        const t = JSON.parse(e);
                        this._model ? .resetCounter(t)
                    }, n.TVXWindowEvents.on(this._xEventResetNotificationTab, this._onResetGroup), this._init()
                }
                destroy() {
                    window.loginStateChange.unsubscribe(null, this._onLoginStateChange), n.TVXWindowEvents.off(this._xEventResetNotificationTab, this._onResetGroup), this._destroyModel()
                }
                openNotificationCenter() {
                    var e;
                    this._isDialogOpen || (this._model || this._creteModel(), this._model ? .markRead(), e = {
                        model: (0, s.ensureNotNull)(this._model),
                        activeTabValue: this._activeGroup.value(),
                        changeGroupDelegate: this._groupChangeDelegate,
                        onSelectGroup: this._onSelectGroup,
                        onClose: () => {
                            this._isDialogOpen = !1, this._closeDialog = void 0
                        },
                        onOpen: e => {
                            this._isDialogOpen = !0, this._closeDialog = e
                        },
                        onDestroy: () => {
                            this._activeGroup.setValue(h.NotificationsGroup.All)
                        }
                    }, Promise.all([i.e(32222), i.e(98185), i.e(92537), i.e(15371), i.e(83439), i.e(61171), i.e(61681), i.e(98933), i.e(19190), i.e(87833), i.e(98158), i.e(50874), i.e(93240), i.e(82332), i.e(30869), i.e(88620), i.e(41392), i.e(71761), i.e(66534), i.e(11194), i.e(85014), i.e(38110), i.e(64175), i.e(55380), i.e(82321), i.e(47793), i.e(25977), i.e(38387), i.e(37556), i.e(5435)]).then(i.bind(i, 437379)).then((t => {
                        new t.NotificationsDialog(e).open()
                    })))
                }
                counter() {
                    return this._counter.readonly()
                }
                static getInstance() {
                    return this._instance || (this._instance = new N), this._instance
                }
                _creteModel() {
                    this._model = new v(this._counter), this._model.init(), this._model.onMessageReceived().subscribe(null, this._onMessage)
                }
                _destroyModel() {
                    this._model ? .onMessageReceived().unsubscribe(null, this._onMessage), this._model ? .destroy(), this._model = null
                }
                _init() {
                    this._onLoginStateChange(), window.loginStateChange.subscribe(null, this._onLoginStateChange)
                }
                _showDesktopNotification(e) {
                    if ("visible" === document.visibilityState) return;
                    const t = m(e),
                        i = d(e);
                    (0, r.show)(t.title, t.text, e.user.mid_picture_url, (() => {
                        this._activeGroup.setValue(i, !0), this._reset(i), this._groupChangeDelegate.fire(i), this._isDialogOpen || this.openNotificationCenter()
                    }), [e.type, t.trackingLabel])
                }
                _reset(e) {
                    e !== h.NotificationsGroup.All && (this._model ? .resetGroupCounter(e), n.TVXWindowEvents.emit(this._xEventResetNotificationTab, JSON.stringify(e)))
                }
            }
            N._instance = null;
            const b = N.getInstance()
        },
        64834: (e, t, i) => {
            var s;
            i.d(t, {
                    NotificationsGroup: () => s
                }),
                function(e) {
                    e.All = "all", e.Comments = "comments", e.Boosts = "boosts", e.Mentions = "mentions", e.Follows = "follows", e.Broker = "broker", e.Accesses = "accesses"
                }(s || (s = {}))
        }
    }
]);