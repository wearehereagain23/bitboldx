(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [43385], {
        302539: t => {
            t.exports = {}
        },
        746326: (t, e, i) => {
            "use strict";

            function n(t) {
                const {
                    paddingTop: e,
                    paddingBottom: i
                } = window.getComputedStyle(t);
                return [e, i].reduce(((t, e) => t - Number((e || "").replace("px", ""))), t.clientHeight)
            }

            function r(t, e = !1) {
                const i = getComputedStyle(t),
                    n = [i.height];
                return "border-box" !== i.boxSizing && n.push(i.paddingTop, i.paddingBottom, i.borderTopWidth, i.borderBottomWidth), e && n.push(i.marginTop, i.marginBottom), n.reduce(((t, e) => t + (parseFloat(e) || 0)), 0)
            }

            function s(t, e = !1) {
                const i = getComputedStyle(t),
                    n = [i.width];
                return "border-box" !== i.boxSizing && n.push(i.paddingLeft, i.paddingRight, i.borderLeftWidth, i.borderRightWidth), e && n.push(i.marginLeft, i.marginRight), n.reduce(((t, e) => t + (parseFloat(e) || 0)), 0)
            }
            i.d(e, {
                contentHeight: () => n,
                outerHeight: () => r,
                outerWidth: () => s
            })
        },
        351290: (t, e, i) => {
            "use strict";
            i.d(e, {
                OverlapManager: () => o,
                getRootOverlapManager: () => h
            });
            var n = i(650151),
                r = i(593110);
            class s {
                constructor() {
                    this._storage = []
                }
                add(t) {
                    this._storage.push(t)
                }
                remove(t) {
                    this._storage = this._storage.filter((e => t !== e))
                }
                has(t) {
                    return this._storage.includes(t)
                }
                getItems() {
                    return this._storage
                }
            }
            class o {
                constructor(t = document) {
                    this._storage = new s, this._windows = new Map, this._index = 0, this._document = t, this._container = t.createDocumentFragment()
                }
                setContainer(t) {
                    const e = this._container,
                        i = null === t ? this._document.createDocumentFragment() : t;
                    ! function(t, e) {
                        Array.from(t.childNodes).forEach((t => {
                            t.nodeType === Node.ELEMENT_NODE && e.appendChild(t)
                        }))
                    }(e, i), this._container = i
                }
                registerWindow(t) {
                    this._storage.has(t) || this._storage.add(t)
                }
                ensureWindow(t, e = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const i = this._windows.get(t);
                    if (void 0 !== i) return i;
                    this.registerWindow(t);
                    const n = this._document.createElement("div");
                    if (n.style.position = e.position, n.style.zIndex = this._index.toString(), n.dataset.id = t, void 0 !== e.index) {
                        const t = this._container.childNodes.length;
                        if (e.index >= t) this._container.appendChild(n);
                        else if (e.index <= 0) this._container.insertBefore(n, this._container.firstChild);
                        else {
                            const t = this._container.childNodes[e.index];
                            this._container.insertBefore(n, t)
                        }
                    } else "reverse" === e.direction ? this._container.insertBefore(n, this._container.firstChild) : this._container.appendChild(n);
                    return this._windows.set(t, n), ++this._index, n
                }
                unregisterWindow(t) {
                    this._storage.remove(t);
                    const e = this._windows.get(t);
                    void 0 !== e && (null !== e.parentElement && e.parentElement.removeChild(e), this._windows.delete(t))
                }
                getZindex(t) {
                    const e = this.ensureWindow(t);
                    return parseInt(e.style.zIndex || "0")
                }
                moveLastWindowToTop() {
                    const t = this._storage.getItems(),
                        e = t[t.length - 1];
                    e && this.moveToTop(e)
                }
                moveToTop(t) {
                    if (this.getZindex(t) !== this._index) {
                        const e = this.ensureWindow(t);
                        this._windows.forEach(((t, i) => {
                            t.hasAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE) && t.setAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE, t === e ? "true" : "false")
                        })), e.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(t) {
                    this.unregisterWindow(t)
                }
            }
            const a = new WeakMap;

            function h(t = document) {
                const e = t.getElementById("overlap-manager-root");
                if (null !== e) return (0, n.ensureDefined)(a.get(e)); {
                    const e = new o(t),
                        i = function(t) {
                            const e = t.createElement("div");
                            return e.style.position = "absolute", e.style.zIndex = 150..toString(), e.style.top = "0px", e.style.left = "0px", e.id = "overlap-manager-root", e.dataset.qaId = "overlap-manager-root", e
                        }(t);
                    return a.set(i, e), e.setContainer(i), t.body.appendChild(i), e
                }
            }
        },
        404573: (t, e, i) => {
            "use strict";
            i.d(e, {
                Draggable: () => s,
                PointerBackend: () => o
            });
            var n = i(650151),
                r = i(318557);
            i(302539);
            class s {
                constructor(t) {
                    this._helper = null, this._handleDragStart = t => {
                        if (null !== this._helper) return;
                        const e = this._source;
                        e.classList.add("ui-draggable-dragging");
                        const [i, n] = [(0, r.outerWidth)(e), (0, r.outerHeight)(e)];
                        this._helper = {
                            startTop: parseFloat(e.style.top) || 0,
                            startLeft: parseFloat(e.style.left) || 0,
                            nextTop: null,
                            nextLeft: null,
                            raf: null,
                            size: [i, n],
                            containment: this._containment instanceof HTMLElement ? [parseInt(getComputedStyle(this._containment).borderLeftWidth) + parseInt(getComputedStyle(this._containment).paddingLeft), parseInt(getComputedStyle(this._containment).borderTopWidth) + parseInt(getComputedStyle(this._containment).paddingTop), this._containment.offsetWidth - parseInt(getComputedStyle(this._containment).borderRightWidth) - parseInt(getComputedStyle(this._containment).paddingRight) - parseInt(getComputedStyle(e).marginLeft) - parseInt(getComputedStyle(e).marginRight) - i, this._containment.offsetHeight - parseInt(getComputedStyle(this._containment).borderBottomWidth) - parseInt(getComputedStyle(this._containment).paddingBottom) - parseInt(getComputedStyle(e).marginTop) - parseInt(getComputedStyle(e).marginBottom) - n] : "window" === this._containment ? [window.scrollX, window.scrollY, window.scrollX + document.documentElement.offsetWidth - i, window.scrollY + document.documentElement.offsetHeight - n] : null
                        }, this._start ? .()
                    }, this._handleDragMove = t => {
                        if (null === this._helper) return;
                        const {
                            current: e,
                            initial: i
                        } = t.detail, n = this._source, r = this._helper.nextTop, s = this._helper.nextLeft, o = "y" === this._axis || !1 === this._axis || 0 !== e.movementY;
                        if (o) {
                            const t = this._helper.startTop;
                            isFinite(t) && (this._helper.nextTop = e.clientY - i.clientY + t)
                        }
                        const a = "x" === this._axis || !1 === this._axis || 0 !== e.movementY;
                        if (a) {
                            const t = this._helper.startLeft;
                            isFinite(t) && (this._helper.nextLeft = e.clientX - i.clientX + t)
                        }
                        if (null !== this._helper.containment) {
                            const [t, e, i, n] = this._helper.containment;
                            o && this._helper.nextTop && (this._helper.nextTop = Math.min(this._helper.nextTop, n), this._helper.nextTop = Math.max(this._helper.nextTop, e)), a && this._helper.nextLeft && (this._helper.nextLeft = Math.min(this._helper.nextLeft, i), this._helper.nextLeft = Math.max(this._helper.nextLeft, t))
                        }
                        null !== this._helper.raf || r === this._helper.nextTop && s === this._helper.nextLeft || (this._helper.raf = requestAnimationFrame((() => {
                            null !== this._helper && (null !== this._helper.nextTop && (n.style.top = this._helper.nextTop + "px", this._helper.nextTop = null), null !== this._helper.nextLeft && (n.style.left = this._helper.nextLeft + "px", this._helper.nextLeft = null), this._helper.raf = null)
                        }))), this._drag ? .()
                    }, this._handleDragStop = t => {
                        if (null === this._helper) return;
                        this._source.classList.remove("ui-draggable-dragging"), this._helper = null, this._stop ? .()
                    };
                    const e = this._source = t.source;
                    e.classList.add("ui-draggable");
                    const i = this._handle = (t.handle ? e.querySelector(t.handle) : null) ? ? e;
                    i.classList.add("ui-draggable-handle"), this._start = t.start, this._stop = t.stop, this._drag = t.drag, this._backend = new o({
                        handle: i,
                        onDragStart: this._handleDragStart,
                        onDragMove: this._handleDragMove,
                        onDragStop: this._handleDragStop
                    }), this._axis = t.axis ? ? !1, this._containment = t.containment
                }
                destroy() {
                    const t = this._source;
                    t.classList.remove("ui-draggable"), t.classList.remove("ui-draggable-dragging");
                    this._handle.classList.remove("ui-draggable-handle"), this._backend.destroy(), null !== this._helper && (this._helper.raf && cancelAnimationFrame(this._helper.raf), this._helper = null)
                }
            }
            class o {
                constructor(t) {
                    this._pointerStarted = !1, this._initial = null, this._handlePointerDown = t => {
                        if (null !== this._initial || 0 !== t.button) return;
                        if (!(t.target instanceof Element && this._handle.contains(t.target))) return;
                        if (this._initial = t, !this._distance && (this._pointerStart(), !this._pointerStarted)) return;
                        t.preventDefault();
                        const e = this._getEventTarget();
                        e.addEventListener("pointermove", this._handlePointerMove), e.addEventListener("pointerup", this._handlePointerUp), e.addEventListener("pointercancel", this._handlePointerUp), e.addEventListener("lostpointercapture", this._handleLostPointerCapture)
                    }, this._handleLostPointerCapture = t => {
                        this._getEventTarget() === t.target && this._handlePointerUp(t)
                    }, this._handlePointerMove = t => {
                        if (null !== this._initial && this._initial.pointerId === t.pointerId)
                            if (this._pointerStarted) this._pointerDrag(t);
                            else if (this._pointerDistanceMet(t)) {
                            if (this._pointerStart(), this._pointerStarted) return void this._pointerDrag(t);
                            this._handlePointerUp(t)
                        }
                    }, this._handlePointerUp = t => {
                        if (null === this._initial || this._initial.pointerId !== t.pointerId) return;
                        t.preventDefault();
                        const e = this._getEventTarget();
                        e.removeEventListener("pointermove", this._handlePointerMove), e.removeEventListener("pointerup", this._handlePointerUp), e.removeEventListener("pointercancel", this._handlePointerUp), e.removeEventListener("lostpointercapture", this._handlePointerUp), this._pointerStarted && (this._pointerStarted = !1, e.releasePointerCapture(this._initial.pointerId), this._dispatchEvent(this._createEvent("pointer-drag-stop", t))), this._initial = null
                    };
                    const e = this._handle = t.handle;
                    this._onDragStart = t.onDragStart, this._onDragMove = t.onDragMove, this._onDragStop = t.onDragStop, this._distance = t.distance ? ? 0, this._rootElement = t.rootElement, e.style.touchAction = "none", e.addEventListener("pointerdown", this._handlePointerDown)
                }
                destroy() {
                    const t = this._handle;
                    t.style.touchAction = "", t.removeEventListener("pointerdown", this._handlePointerDown), t.removeEventListener("pointermove", this._handlePointerMove), t.removeEventListener("pointerup", this._handlePointerUp), t.removeEventListener("pointercancel", this._handlePointerUp), t.removeEventListener("lostpointercapture", this._handlePointerUp), null !== this._initial && (t.releasePointerCapture(this._initial.pointerId), this._initial = null), this._pointerStarted = !1
                }
                _pointerStart() {
                    if (!this._initial) return;
                    const t = this._getEventTarget();
                    this._dispatchEvent(this._createEvent("pointer-drag-start", this._initial)) ? (this._pointerStarted = !0, t.setPointerCapture(this._initial.pointerId)) : this._initial = null
                }
                _pointerDrag(t) {
                    t.preventDefault(), this._dispatchEvent(this._createEvent("pointer-drag-move", t))
                }
                _pointerDistanceMet(t) {
                    return !this._initial || !this._distance || Math.max(Math.abs(this._initial.clientX - t.clientX), Math.abs(this._initial.clientY - t.clientY)) >= this._distance
                }
                _getEventTarget() {
                    return this._rootElement ? ? this._handle
                }
                _dispatchEvent(t) {
                    switch (t.type) {
                        case "pointer-drag-start":
                            this._onDragStart(t);
                            break;
                        case "pointer-drag-move":
                            this._onDragMove(t);
                            break;
                        case "pointer-drag-stop":
                            this._onDragStop(t)
                    }
                    return !t.defaultPrevented
                }
                _createEvent(t, e) {
                    return (0, n.assert)(null !== this._initial), new CustomEvent(t, {
                        bubbles: !0,
                        cancelable: !0,
                        detail: {
                            backend: this,
                            initial: this._initial,
                            current: e
                        }
                    })
                }
            }
        },
        318557: (t, e, i) => {
            "use strict";
            i.d(e, {
                contentHeight: () => r.contentHeight,
                html: () => s,
                outerHeight: () => r.outerHeight,
                outerWidth: () => r.outerWidth,
                position: () => a
            });
            var n = i(650151),
                r = i(746326);

            function s(t, e) {
                return void 0 === e || (null === e && (t.innerHTML = ""), "string" != typeof e && "number" != typeof e || (t.innerHTML = String(e))), t
            }

            function o(t) {
                if (!t.getClientRects().length) return {
                    top: 0,
                    left: 0
                };
                const e = t.getBoundingClientRect(),
                    i = (0, n.ensureNotNull)(t.ownerDocument.defaultView);
                return {
                    top: e.top + i.pageYOffset,
                    left: e.left + i.pageXOffset
                }
            }

            function a(t) {
                const e = getComputedStyle(t);
                let i, n = {
                    top: 0,
                    left: 0
                };
                if ("fixed" === e.position) i = t.getBoundingClientRect();
                else {
                    i = o(t);
                    const e = t.ownerDocument;
                    let r = t.offsetParent || e.documentElement;
                    for (; r && (r === e.body || r === e.documentElement) && "static" === getComputedStyle(r).position;) r = r.parentElement;
                    r && r !== t && 1 === r.nodeType && (n = o(r), n.top += parseFloat(getComputedStyle(r).borderTopWidth), n.left += parseFloat(getComputedStyle(r).borderLeftWidth))
                }
                return {
                    top: i.top - n.top - parseFloat(e.marginTop),
                    left: i.left - n.left - parseFloat(e.marginLeft)
                }
            }
        }
    }
]);