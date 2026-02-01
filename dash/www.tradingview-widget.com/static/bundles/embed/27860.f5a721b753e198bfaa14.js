"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [27860], {
        771419: (e, t, i) => {
            i.d(t, {
                TextImageCachesContainer: () => c
            });
            var n = i(650151),
                r = i(700571),
                o = i(837462),
                s = i(871934),
                a = i(688857);
            const h = (0, a.createDisconnectedCanvas)(document, (0, s.size)({
                width: 0,
                height: 0
            }), 1);
            class l {
                constructor(e, t, i, r, s, a = "center", l = 0) {
                    this._lines = e.split(/[^\S\r\n]*(?:\r\n|\r|\n)/), this._font = function(e, t, i, n) {
                        return (0, o.makeFont)(n, i, `${e?"bold ":""}${t?"italic ":""}`)
                    }(t, i, r, s), this._fontSize = s, this._verticalPadding = ~~(s / 6), this._textAlign = a, this._lineSpacing = l;
                    const c = (0, n.ensureNotNull)(h.getContext("2d"));
                    c.font = this._font, c.textBaseline = "top";
                    let d = 0;
                    for (let e = 0; e < this._lines.length; ++e) {
                        const t = this._lines[e],
                            i = c.measureText(t).width;
                        d = Math.max(d, i)
                    }
                    this.textImageWidth = d + 1, this.textImageHeight = this._lines.length * s + (this._lines.length - 1) * this._lineSpacing + this._verticalPadding
                }
                paintTo(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e;
                    i.save();
                    const o = t.location;
                    i.translate(Math.round(function(e, t, i) {
                        let n = e;
                        switch (t) {
                            case "left":
                                break;
                            case "right":
                                n -= i;
                                break;
                            case "center":
                                n -= i / 2
                        }
                        return Math.round(n)
                    }(o.x, o.horzAlign, this.textImageWidth) * n), Math.round(function(e, t, i) {
                        let n = e;
                        switch (t) {
                            case "top":
                                break;
                            case "bottom":
                                n -= i;
                                break;
                            case "middle":
                                n -= i / 2
                        }
                        return Math.round(n)
                    }(o.y, o.vertAlign, this.textImageHeight) * r));
                    const s = t.style;
                    let h;
                    switch (i.textBaseline = "top", i.font = this._font, i.lineJoin = "round", i.fillStyle = s.fillStyle, s.strokeStyle && (i.strokeStyle = s.strokeStyle), s.lineWidth && (i.lineWidth = s.lineWidth), this._textAlign) {
                        case "left":
                            h = 0, i.textAlign = "left";
                            break;
                        case "right":
                            h = this.textImageWidth - 1, i.textAlign = "right";
                            break;
                        default:
                            h = this.textImageWidth / 2, i.textAlign = "center"
                    }
                    let l = this._verticalPadding;
                    (0, a.drawScaled)(i, n, r, (() => {
                        for (const e of this._lines) s.strokeStyle && i.strokeText(e, h, l), i.fillText(e, h, l), l += this._fontSize, l += this._lineSpacing
                    })), i.restore()
                }
            }
            class c extends r.AbstractMapContainer {
                constructor(e) {
                    super(), this._maxSize = e, this._keysQueue = []
                }
                get(e) {
                    const {
                        fontSize: t,
                        text: i,
                        align: n,
                        font: s,
                        bold: a,
                        italic: h,
                        lineSpacing: c = 0
                    } = e;
                    if (!i || !t || !n) return null;
                    const d = (0, o.makeFont)(t, s, h ? "italic" : "", a ? "bold" : ""),
                        f = (0, r.getDefault3)(this._map, c, n, d, new Map);
                    let _ = f.get(i);
                    return void 0 !== _ || (this._size >= this._maxSize ? this._deleteFirstKey() : ++this._size, this._keysQueue.push([d, n, c, i]), _ = new l(i, a, h, s, t, n, c), f.set(i, _)), _
                }
                _deleteFirstKey() {
                    const e = this._keysQueue.shift(),
                        [t, i, r, o] = e,
                        s = (0, n.ensureDefined)(this._map.get(r)),
                        a = (0, n.ensureDefined)(s.get(i)),
                        h = (0, n.ensureDefined)(a.get(t));
                    h.delete(o), 0 === h.size && a.delete(t), 0 === a.size && s.delete(i), 0 === s.size && this._map.delete(r)
                }
            }
        },
        329879: (e, t, i) => {
            i.d(t, {
                DwgLabelPaneViewConstants: () => n,
                calculateDwgLabelsMargins: () => a,
                calculateLabelHeight: () => s
            });
            var n, r = i(974145),
                o = i(367221);

            function s(e, t, i) {
                let o = i;
                switch (t) {
                    case r.PlotSymbolSize.Tiny:
                        o = .6 * e;
                        break;
                    case r.PlotSymbolSize.Small:
                        o = .8 * e;
                        break;
                    case r.PlotSymbolSize.Normal:
                        o = e;
                        break;
                    case r.PlotSymbolSize.Large:
                        o = 1.5 * e;
                        break;
                    case r.PlotSymbolSize.Huge:
                        o = 2 * e;
                        break;
                    default:
                        "number" == typeof t && t > 0 && (o = t / n.FONT_SIZE_MULT)
                }
                return o
            }

            function a(e, t, i) {
                const r = e.model().timeScale().barSpacing(),
                    a = Math.round(r * n.AUTO_SIZE_MULT),
                    h = s(n.NORMAL_SIZE, t.size, a) * n.SHAPE_HEIGHT_MULT,
                    l = Math.round(h / 2);
                switch (t.style) {
                    case o.DwgLabelStyle.LabelUp:
                    case o.DwgLabelStyle.LabelLeftUp:
                    case o.DwgLabelStyle.LabelRightUp:
                        return {
                            bottomPixelMargin: l,
                            topPixelMargin: 0
                        };
                    case o.DwgLabelStyle.LabelDown:
                    case o.DwgLabelStyle.LabelLeftDown:
                    case o.DwgLabelStyle.LabelRightDown:
                        return {
                            bottomPixelMargin: 0,
                            topPixelMargin: l
                        };
                    case o.DwgLabelStyle.LabelLeft:
                    case o.DwgLabelStyle.LabelRight:
                    case o.DwgLabelStyle.LabelCenter:
                        return {
                            bottomPixelMargin: l,
                            topPixelMargin: l
                        }
                }
                return {
                    bottomPixelMargin: 0,
                    topPixelMargin: 0
                }
            }! function(e) {
                e.NORMAL_SIZE = 50, e.AUTO_SIZE_MULT = 1, e.SHAPE_HEIGHT_MULT = .5, e.SHAPE_WIDTH_MULT = .6, e.FONT_SIZE_MULT = .24
            }(n || (n = {}))
        },
        876172: (e, t, i) => {
            i.d(t, {
                PaneRendererAbstractFillStrokeShape: () => u,
                PaneRendererAbstractShape: () => g,
                PaneRendererAbstractStrokeShape: () => x
            });
            var n = i(650151),
                r = i(86441),
                o = i(934026),
                s = i(150335),
                a = i(560770),
                h = i(731974),
                l = i(771419),
                c = i(910282),
                d = i(320994),
                f = i(688857),
                _ = i(638456);
            class g extends d.BitmapCoordinatesPaneRenderer {
                constructor(e, t = {
                    skipRenderingOptimizations: !1
                }) {
                    super(), this._items = [], this._barSpacing = 0, this._vertOffset = 0, this._textCache = t.textCache || new l.TextImageCachesContainer(5e3), this._drawOperation = t.skipRenderingOptimizations ? this._drawWithoutOptimizations.bind(this) : this._drawWithOptimizations.bind(this), null !== e && this.setData(e)
                }
                hitTest(e) {
                    const t = h.HitTarget.Regular;
                    let i = null;
                    for (const n of this._items) {
                        if (!n) continue;
                        const r = this._calcBoundingBox(n);
                        if (r && (0, o.pointInBox)(e, r)) {
                            const e = {
                                tooltip: this._getTooltip(n, r)
                            };
                            i = new h.HitTestResult(t, e)
                        }
                    }
                    return i
                }
                setData(e) {
                    if (this._height = void 0 !== e.height ? e.height : e.width, this._width = void 0 !== e.width ? e.width : e.height, this._color = e.color, this._borderColor = e.borderColor, this._vertOffset = e.vertOffset || 0, e.text && (this._text = e.text, this._fontSize = e.fontSize, this._lineSpacing = e.lineSpacing, this._textColor = e.textColor, this._textAlign = e.textAlign || "center"), void 0 !== e.items && void 0 !== e.barSpacing) {
                        const t = e.visibleItemsRange ? .startItemIndex ? ? 0,
                            i = e.visibleItemsRange ? .endItemIndex ? ? e.items.length;
                        this.setItems(i > t ? e.items.slice(t, i) : [], e.barSpacing)
                    }
                }
                setItems(e, t) {
                    this._setBaseData(e, t)
                }
                _drawImpl(e) {
                    this._preDrawInit(), this._drawOperation(e)
                }
                _calcBoundingBox(e) {
                    const t = e.vertOffset,
                        i = this._getTextCache(e);
                    if (!i) return;
                    const n = i.textImageWidth,
                        o = i.textImageHeight,
                        s = n / 2,
                        a = e.y + t + e.textVertOffset,
                        h = t > 0 ? 0 : -o,
                        l = t > 0 ? o : 0,
                        c = new r.Point(e.center - s, a + h),
                        d = new r.Point(e.center + s, a + l);
                    return (0, r.box)(c, d)
                }
                _unionBox(e, t) {
                    const i = Math.min(e.min.x, t.min.x),
                        n = Math.max(e.max.x, t.max.x),
                        o = Math.min(e.min.y, t.min.y),
                        s = Math.max(e.max.y, t.max.y),
                        a = new r.Point(i, o),
                        h = new r.Point(n, s);
                    return (0, r.box)(a, h)
                }
                _getTooltip(e, t) {
                    if (e.tooltip) return {
                        content: {
                            type: "text",
                            data: e.tooltip
                        },
                        tooltipDelay: 200,
                        extendMargin: !0,
                        rect: {
                            x: t.min.x,
                            y: t.min.y,
                            w: Math.abs(t.max.x - t.min.x),
                            h: Math.abs(t.max.y - t.min.y)
                        }
                    }
                }
                _setBaseData(e, t) {
                    this._items.length = 0, this._barSpacing = t;
                    for (const t of e) {
                        if ((0, s.isNaN)(t.y)) continue;
                        const e = void 0 === t.width ? (0, n.ensureDefined)(this._width) : t.width,
                            i = void 0 === t.height ? (0, n.ensureDefined)(this._height) : t.height,
                            r = void 0 === t.vertOffset ? this._vertOffset : t.vertOffset,
                            o = r > 0 ? i : -i;
                        this._items.push({
                            width: e,
                            height: i,
                            vertOffset: r,
                            textVertOffset: o,
                            shapeWidth: 0,
                            shapeHeight: 0,
                            stepX: 0,
                            stepY: 0,
                            ...t
                        })
                    }
                }
                _drawItemText(e, t) {
                    const i = this._getTextCache(t);
                    if (null === i) return;
                    const n = t.center,
                        r = t.vertOffset,
                        o = t.y + r + t.textVertOffset;
                    let s;
                    s = t.style && void 0 !== t.style.textColor ? t.style.textColor : this._textColor;
                    const h = {
                        style: {
                            fillStyle: s
                        },
                        location: {
                            x: n,
                            y: o,
                            horzAlign: a.HorizontalAlign.Center,
                            vertAlign: r > 0 ? a.VerticalAlign.Top : a.VerticalAlign.Bottom
                        }
                    };
                    i.paintTo(e, h)
                }
                _drawWithOptimizations(e) {
                    let t, i, n = null,
                        r = !1;
                    for (const o of this._items)(0, s.isNaN)(o.y) || (o.style && void 0 !== o.style.color ? (t = o.style.color || "rgba(0, 0, 0, 0)", i = o.style.borderColor || "rgba(0, 0, 0, 0)") : (t = this._color, i = this._borderColor), (n !== t || _.isSafari) && (n = t, r && this._endPath(e), this._startPath(e, t, i)), this._drawItemShape(e, o), r = !0);
                    r && this._endPath(e);
                    for (const t of this._items)(0, s.isNaN)(t.y) || this._drawItemText(e, t)
                }
                _drawWithoutOptimizations(e) {
                    let t, i;
                    for (const r of this._items) {
                        if ((0, s.isNaN)(r.y)) continue;
                        const o = (0, n.ensureDefined)(r.style);
                        t = o.color || "rgba(0, 0, 0, 0)", i = o.borderColor || "rgba(0, 0, 0, 0)", this._startPath(e, t, i), this._drawItemShape(e, r), this._endPath(e), this._drawItemText(e, r)
                    }
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e;
                    (0, f.drawScaled)(i, n, r, (() => this._drawItemShapeUsingCSSPixels(i, t)))
                }
                _drawItemShapeUsingCSSPixels(e, t) {}
                _preDrawInit() {}
                _startPath(e, t, i) {}
                _endPath(e) {}
                _getTextCache(e) {
                    const t = e.text || this._text,
                        i = e.fontSize || this._fontSize,
                        n = e.lineSpacing ? ? this._lineSpacing,
                        r = e.textAlign || this._textAlign,
                        o = e.font ? ? c.CHART_FONT_FAMILY,
                        s = e.bold ? ? !1,
                        a = e.italic ? ? !1;
                    return this._textCache.get({
                        text: t,
                        bold: s,
                        italic: a,
                        font: o,
                        fontSize: i,
                        lineSpacing: n,
                        align: r
                    })
                }
            }
            class x extends g {
                _startPath(e, t, i) {
                    const n = e.context;
                    n.beginPath(), n.lineWidth = this._lineWidth(e), n.lineCap = "butt", n.strokeStyle = t
                }
                _endPath(e) {
                    e.context.stroke()
                }
                _lineWidth(e) {
                    return Math.max(1, Math.floor(2 * e.horizontalPixelRatio))
                }
            }
            class u extends g {
                _startPath(e, t, i) {
                    const n = e.context;
                    n.beginPath(), n.lineWidth = this._lineWidth(e), n.lineCap = "butt", n.fillStyle = t, n.strokeStyle = i
                }
                _endPath(e) {
                    const t = e.context;
                    t.fill(), t.stroke()
                }
                _lineWidth(e) {
                    return Math.max(1, Math.floor(e.horizontalPixelRatio))
                }
            }
        },
        985142: (e, t, i) => {
            i.d(t, {
                PaneRendererArrowDown: () => h,
                PaneRendererArrowUp: () => a
            });
            var n = i(86441),
                r = i(876172),
                o = i(982367);
            class s extends r.PaneRendererAbstractFillStrokeShape {
                constructor() {
                    super(...arguments), this._sign = 0, this._thinArrow = !1, this._thinArrowLineWidth = 0, this._headHeight = 0, this._arrowWidth = 0
                }
                setItems(e, t) {
                    this._setBaseData(e, t)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = this._sign, h = this._arrowWidth, l = this._headHeight, c = Math.abs(t.height), d = Math.round(t.center * n) + s, f = t.vertOffset, _ = Math.round((t.y + f + a * c / 2) * r) + s, g = (0,
                        o.ceiledEven)(h * n), x = g / 2, u = Math.round(c * r), w = Math.round(l * r);
                    i.translate(d, _), this._thinArrow ? (i.moveTo(0, 0), i.lineTo(-x, -x * a), i.moveTo(0, 0), i.lineTo(x, -x * a), i.moveTo(0, 0), i.lineTo(0, -u * a), i.moveTo(-x, -u * a), i.lineTo(x, -u * a)) : (i.moveTo(0, 0), u < w ? (i.lineTo(g, -u * a), i.lineTo(-g, -u * a)) : (i.lineTo(g, -w * a), i.lineTo(x, -w * a), i.lineTo(x, -u * a), i.lineTo(-x, -u * a), i.lineTo(-x, -w * a), i.lineTo(-g, -w * a)), i.lineTo(0, 0)), i.translate(-d, -_)
                }
                _preDrawInit() {
                    const e = this._calculateWidth();
                    this._arrowWidth = e, this._sign = this._isUp() ? -1 : 1, this._thinArrow = e < 4, this._thinArrowLineWidth = Math.max(e / 2, 1), this._headHeight = Math.round(e)
                }
                _startPath(e, t, i) {
                    const n = e.context;
                    n.beginPath(), n.fillStyle = t, n.strokeStyle = i, n.lineWidth = this._lineWidth(e)
                }
                _lineWidth(e) {
                    return this._thinArrow ? this._thinArrowLineWidth : super._lineWidth(e)
                }
                _calcBoundingBox(e) {
                    const t = e.vertOffset,
                        i = this._sign,
                        r = this._arrowWidth,
                        o = this._headHeight,
                        s = Math.abs(e.height),
                        a = e.center - r,
                        h = a + 2 * r,
                        l = e.y + t + i * Math.round(s / 2),
                        c = l + (-s - o) * i,
                        d = new n.Point(a, l),
                        f = new n.Point(h, c);
                    let _ = (0, n.box)(d, f);
                    const g = super._calcBoundingBox(e);
                    return g && (_ = this._unionBox(_, g)), _
                }
                _calculateWidth() {
                    return Math.round(this._barSpacing / 4)
                }
            }
            class a extends s {
                _isUp() {
                    return !0
                }
            }
            class h extends s {
                _isUp() {
                    return !1
                }
            }
        },
        826790: (e, t, i) => {
            i.d(t, {
                PaneRendererCircleShape: () => s
            });
            var n = i(86441),
                r = i(876172);
            const o = 2 * Math.PI;
            class s extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(e, t) {
                    const i = Math.max(t.width, t.height) / 2,
                        n = t.center,
                        r = t.vertOffset,
                        s = t.y + r;
                    e.moveTo(n + i, s), e.arc(n, s, i, 0, o, !1)
                }
                _calcBoundingBox(e) {
                    const t = Math.max(e.width, e.height) / 2,
                        i = e.center,
                        r = e.vertOffset,
                        o = e.y + r,
                        s = i - t,
                        a = i + t,
                        h = o - t,
                        l = o + t,
                        c = new n.Point(s, h),
                        d = new n.Point(a, l);
                    let f = (0, n.box)(c, d);
                    const _ = super._calcBoundingBox(e);
                    return _ && (f = this._unionBox(f, _)), f
                }
            }
        },
        569429: (e, t, i) => {
            i.d(t, {
                PaneRendererCrossShape: () => o
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractStrokeShape {
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = t.width, s = t.height, a = t.center - o / 2, h = t.vertOffset, l = t.y - s / 2 + h, c = this._lineWidth(e), d = c % 2 ? .5 : 0, f = Math.round(a * n);
                    let _ = Math.round((a + o) * n);
                    (_ - f) % 2 != c % 2 && (_ += 1);
                    const g = Math.floor((f + _) / 2) + d,
                        x = Math.round(l * r);
                    let u = Math.round((l + s) * r);
                    (u - x) % 2 != c % 2 && (u += 1);
                    const w = Math.floor((x + u) / 2) + d;
                    i.moveTo(g, x), i.lineTo(g, u), i.moveTo(f, w), i.lineTo(_, w)
                }
                _calcBoundingBox(e) {
                    const t = e.width,
                        i = e.height,
                        r = e.center - t / 2,
                        o = e.vertOffset,
                        s = e.y - i / 2 + o,
                        a = r,
                        h = r + t,
                        l = s,
                        c = s + i,
                        d = new n.Point(a, l),
                        f = new n.Point(h, c);
                    let _ = (0, n.box)(d, f);
                    const g = super._calcBoundingBox(e);
                    return g && (_ = this._unionBox(_, g)), _
                }
            }
        },
        945751: (e, t, i) => {
            i.d(t, {
                PaneRendererDiamond: () => o
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(e, t) {
                    const i = Math.round(t.height / 2),
                        n = t.center,
                        r = t.vertOffset,
                        o = t.y + r;
                    e.moveTo(n, o - i), e.lineTo(n + i, o), e.lineTo(n, o + i), e.lineTo(n - i, o), e.lineTo(n, o - i)
                }
                _calcBoundingBox(e) {
                    const t = Math.round(e.height / 2),
                        i = e.center,
                        r = e.vertOffset,
                        o = e.y + r,
                        s = i - t,
                        a = i + t,
                        h = o - t,
                        l = o + t,
                        c = new n.Point(s, h),
                        d = new n.Point(a, l);
                    let f = (0, n.box)(c, d);
                    const _ = super._calcBoundingBox(e);
                    return _ && (f = this._unionBox(f, _)), f
                }
            }
        },
        978705: (e, t, i) => {
            i.d(t, {
                PaneRendererFlagShape: () => o
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(e, t) {
                    const i = t.width,
                        n = t.height,
                        r = n / 2,
                        o = (i - 3) / 3,
                        s = t.center - i / 2,
                        a = t.vertOffset,
                        h = t.y - r + a;
                    e.moveTo(s, h), e.lineTo(s + 3, h), e.bezierCurveTo(s + o, h - o, s + 2 * o, h + o, s + i, h), e.lineTo(s + i, h + r), e.bezierCurveTo(s + i - o, h + r + o, s + i - 2 * o, h + r - o, s + 3, h + r), e.lineTo(s + 3, h + n), e.lineTo(s, h + n), e.lineTo(s, h)
                }
                _calcBoundingBox(e) {
                    const t = e.width,
                        i = e.height,
                        r = i / 2,
                        o = e.center - t / 2,
                        s = e.vertOffset,
                        a = e.y - r + s,
                        h = o,
                        l = o + t,
                        c = a,
                        d = a + i,
                        f = new n.Point(h, c),
                        _ = new n.Point(l, d);
                    let g = (0, n.box)(f, _);
                    const x = super._calcBoundingBox(e);
                    return x && (g = this._unionBox(g, x)), g
                }
            }
        },
        527439: (e, t, i) => {
            i.d(t, {
                CornerVectorsClockwise: () => n,
                PaneRendererLabelBase: () => a
            });
            var n, r = i(650151),
                o = i(560770),
                s = i(876172);
            class a extends s.PaneRendererAbstractFillStrokeShape {
                setItems(e, t) {
                    this._setBaseData(e, t);
                    for (const e of this._items) {
                        if (e.fontSize) {
                            const t = e.fontSize;
                            e.stepX = Math.round(t / 1.5), e.stepY = Math.round(t / 2) - 1
                        } else {
                            const t = e.height;
                            e.stepX = Math.round(t / 2 * .65) + .5, e.stepY = e.stepX
                        }
                        e.vertOffset = this._calcVertOffset(e);
                        const t = this._getTextCache(e);
                        if (null === t) {
                            e.shapeWidth = 2 * e.stepX, e.shapeHeight = 2.5 * e.stepY;
                            continue
                        }
                        const i = t.textImageWidth,
                            n = t.textImageHeight;
                        e.shapeWidth = i + 2 * e.stepX, e.shapeHeight = n + 2 * e.stepY, e.vertOffset = this._calcVertOffset(e), e.textHorizOffset = this._getHorizontalTextOffset(e), e.textVertOffset = this._getVerticalTextOffset(e)
                    }
                }
                _calcVertOffset(e) {
                    return e.vertOffset
                }
                _drawCorner(e, t, i, n) {
                    const {
                        context: r,
                        horizontalPixelRatio: o
                    } = e, s = Math.max(1, Math.floor(2 * o));
                    r.lineTo(t - s * n.prevPointSignX, i - s * n.prevPointSignY), r.arcTo(t, i, t + s * n.nextPointSignX, i + s * n.nextPointSignY, s)
                }
                _getArrowSize(e) {
                    return e.stepX
                }
                _getHorizontalTextOffset(e) {
                    return 0
                }
                _getVerticalTextOffset(e) {
                    return 0
                }
                _hasText(e) {
                    return Boolean(e.text) || Boolean(this._text)
                }
                _drawItemText(e, t) {
                    const i = this._getTextCache(t);
                    if (null === i) return;
                    const n = t.textHorizOffset || 0,
                        s = t.center + n,
                        a = t.vertOffset,
                        h = t.y + a + t.textVertOffset,
                        l = t.style ? .textColor || this._textColor,
                        c = {
                            style: {
                                fillStyle: (0, r.ensureDefined)(l)
                            },
                            location: {
                                x: s,
                                y: Math.floor(h),
                                horzAlign: o.HorizontalAlign.Center,
                                vertAlign: o.VerticalAlign.Middle
                            }
                        };
                    i.paintTo(e, c)
                }
            }
            class h {
                constructor(e, t, i, n) {
                    this.prevPointSignX = e, this.prevPointSignY = t, this.nextPointSignX = i, this.nextPointSignY = n
                }
            }! function(e) {
                e.rightUp = new h(1, 0, 0, 1), e.rightDown = new h(0, 1, -1, 0), e.leftDown = new h(-1, 0, 0, -1), e.leftUp = new h(0, -1, 1, 0)
            }(n || (n = {}))
        },
        45233: (e, t, i) => {
            i.d(t, {
                PaneRendererLabelCenter: () => l,
                PaneRendererLabelDown: () => s,
                PaneRendererLabelLeft: () => a,
                PaneRendererLabelRight: () => h,
                PaneRendererLabelUp: () => o
            });
            var n = i(86441),
                r = i(527439);
            class o extends r.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth / 2,
                        i = e.center + e.shapeWidth / 2,
                        r = e.y + e.vertOffset,
                        o = e.y + e.shapeHeight + e.vertOffset,
                        s = new n.Point(t, r),
                        a = new n.Point(i, o);
                    return (0, n.box)(s, a)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: o
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = Math.max(1, Math.floor(n)) % 2 ? .5 : 0, h = this._getArrowSize(t);
                    let l = Math.round(h * n);
                    (a + l) % 1 != s % 1 && (l += .5);
                    let c = Math.round(t.shapeWidth / 2 * n);
                    (a + c) % 1 != s % 1 && (c += .5);
                    const d = Math.round(t.center * n) + a,
                        f = Math.round((t.y + t.vertOffset) * o) + s,
                        _ = d - l,
                        g = Math.round((t.y + t.vertOffset + h) * o) + s,
                        x = d + l,
                        u = d + c,
                        w = Math.round((t.y + t.vertOffset + h + t.shapeHeight) * o) + s,
                        p = d - c;
                    i.moveTo(_, g), i.lineTo(d, f), i.lineTo(x, g), t.shapeWidth <= 2 * h ? (i.lineTo(u, g), this._drawCorner(e, u, w, r.CornerVectorsClockwise.rightDown), this._drawCorner(e, p, w, r.CornerVectorsClockwise.leftDown), i.lineTo(p, g)) : (this._drawCorner(e, u, g, r.CornerVectorsClockwise.rightUp), this._drawCorner(e, u, w, r.CornerVectorsClockwise.rightDown), this._drawCorner(e, p, w, r.CornerVectorsClockwise.leftDown), this._drawCorner(e, p, g, r.CornerVectorsClockwise.leftUp)), i.lineTo(_, g)
                }
                _getVerticalTextOffset(e) {
                    return e.shapeHeight / 2 + this._getArrowSize(e)
                }
                _calcVertOffset(e) {
                    return Math.sign(e.vertOffset) >= 0 ? e.vertOffset : e.vertOffset - e.shapeHeight
                }
            }
            class s extends r.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth / 2,
                        i = e.center + e.shapeWidth / 2,
                        r = e.y - e.shapeHeight + e.vertOffset,
                        o = e.y + e.vertOffset,
                        s = new n.Point(t, r),
                        a = new n.Point(i, o);
                    return (0, n.box)(s, a)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: o
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = Math.max(1, Math.floor(n)) % 2 ? .5 : 0, h = this._getArrowSize(t);
                    let l = Math.round(h * n);
                    (a + l) % 1 != s % 1 && (l += .5);
                    let c = Math.round(t.shapeWidth / 2 * n);
                    (a + c) % 1 != s % 1 && (c += .5);
                    const d = Math.round(t.center * n) + a,
                        f = Math.round((t.y + t.vertOffset) * o) + s,
                        _ = d + l,
                        g = Math.round((t.y + t.vertOffset - h) * o) + s,
                        x = d - l,
                        u = d + c,
                        w = Math.round((t.y + t.vertOffset - t.shapeHeight - h) * o) + s,
                        p = d - c;
                    i.moveTo(_, g), i.lineTo(d, f), i.lineTo(x, g), t.shapeWidth <= 2 * h ? (i.lineTo(p, g), this._drawCorner(e, p, w, r.CornerVectorsClockwise.leftUp), this._drawCorner(e, u, w, r.CornerVectorsClockwise.rightUp), i.lineTo(u, g)) : (this._drawCorner(e, p, g, r.CornerVectorsClockwise.leftDown), this._drawCorner(e, p, w, r.CornerVectorsClockwise.leftUp), this._drawCorner(e, u, w, r.CornerVectorsClockwise.rightUp), this._drawCorner(e, u, g, r.CornerVectorsClockwise.rightDown)), i.lineTo(_, g)
                }
                _getVerticalTextOffset(e) {
                    return -e.shapeHeight / 2 - this._getArrowSize(e)
                }
                _calcVertOffset(e) {
                    return Math.sign(e.vertOffset) <= 0 ? e.vertOffset : e.vertOffset + e.shapeHeight
                }
            }
            class a extends r.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center,
                        i = e.center + e.shapeWidth,
                        r = e.y - e.shapeHeight / 2 + e.vertOffset,
                        o = e.y + e.shapeHeight / 2 + e.vertOffset,
                        s = new n.Point(t, r),
                        a = new n.Point(i, o);
                    return (0, n.box)(s, a)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: o
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = this._getArrowSize(t), h = this._hasText(t), l = h ? t.shapeHeight / 2 : a, c = Math.round(t.center * n) + s, d = Math.round((t.y + t.vertOffset) * o) + s, f = Math.round((t.center + a) * n) + s, _ = Math.round((t.y + t.vertOffset + a) * o) + s, g = Math.round((t.y + t.vertOffset - a) * o) + s, x = Math.round((t.y + t.vertOffset - l) * o) + s, u = Math.round((t.center + t.shapeWidth + a) * n) + s, w = Math.round((t.y + t.vertOffset + l) * o) + s;
                    i.moveTo(f, _),
                        i.lineTo(c, d), i.lineTo(f, g), h ? this._drawCorner(e, f, x, r.CornerVectorsClockwise.leftUp) : i.lineTo(f, x), this._drawCorner(e, u, x, r.CornerVectorsClockwise.rightUp), this._drawCorner(e, u, w, r.CornerVectorsClockwise.rightDown), h ? this._drawCorner(e, f, w, r.CornerVectorsClockwise.leftDown) : i.lineTo(f, w), i.lineTo(f, _)
                }
                _getHorizontalTextOffset(e) {
                    return e.shapeWidth / 2 + this._getArrowSize(e)
                }
            }
            class h extends r.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth,
                        i = e.center,
                        r = e.y - e.shapeHeight / 2 + e.vertOffset,
                        o = e.y + e.shapeHeight / 2 + e.vertOffset,
                        s = new n.Point(t, r),
                        a = new n.Point(i, o);
                    return (0, n.box)(s, a)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: o
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = this._getArrowSize(t), h = this._hasText(t), l = h ? t.shapeHeight / 2 : a, c = Math.round(t.center * n) + s, d = Math.round((t.y + t.vertOffset) * o) + s, f = Math.round((t.center - a) * n) + s, _ = Math.round((t.y + t.vertOffset - a) * o) + s, g = Math.round((t.y + t.vertOffset + a) * o) + s, x = Math.round((t.y + t.vertOffset - l) * o) + s, u = Math.round((t.center - t.shapeWidth - a) * n) + s, w = Math.round((t.y + t.vertOffset + l) * o) + s;
                    i.moveTo(f, _), i.lineTo(c, d), i.lineTo(f, g), h ? this._drawCorner(e, f, w, r.CornerVectorsClockwise.rightDown) : i.lineTo(f, w), this._drawCorner(e, u, w, r.CornerVectorsClockwise.leftDown), this._drawCorner(e, u, x, r.CornerVectorsClockwise.leftUp), h ? this._drawCorner(e, f, x, r.CornerVectorsClockwise.rightUp) : i.lineTo(f, x), i.lineTo(f, _)
                }
                _getHorizontalTextOffset(e) {
                    return -e.shapeWidth / 2 - this._getArrowSize(e)
                }
            }
            class l extends r.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth / 2,
                        i = e.center + e.shapeWidth / 2,
                        r = e.y - e.shapeHeight / 2 + e.vertOffset,
                        o = e.y + e.shapeHeight / 2 + e.vertOffset,
                        s = new n.Point(t, r),
                        a = new n.Point(i, o);
                    return (0, n.box)(s, a)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: o
                    } = e, s = this._lineWidth(e) % 2 ? .5 : 0, a = t.shapeHeight / 2, h = t.shapeWidth / 2, l = Math.round(t.center * n) + s, c = Math.round((t.center - h) * n) + s, d = Math.round((t.center + h) * n) + s, f = Math.round((t.y + t.vertOffset - a) * o) + s, _ = Math.round((t.y + t.vertOffset + a) * o) + s;
                    i.moveTo(l, f), this._drawCorner(e, d, f, r.CornerVectorsClockwise.rightUp), this._drawCorner(e, d, _, r.CornerVectorsClockwise.rightDown), this._drawCorner(e, c, _, r.CornerVectorsClockwise.leftDown), this._drawCorner(e, c, f, r.CornerVectorsClockwise.leftUp), i.lineTo(l, f)
                }
            }
        },
        184375: (e, t, i) => {
            i.d(t, {
                PaneRendererSquare: () => o
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = Math.max(1, Math.floor(n)) % 2 ? .5 : 0, s = this._lineWidth(e) % 2 ? .5 : 0;
                    let a = Math.round(t.height / 2 * r);
                    (o + a) % 1 != s % 1 && (a += .5);
                    const h = Math.round(t.center * n) + o,
                        l = Math.round((t.y + t.vertOffset) * r) + o,
                        c = h - a,
                        d = l - a,
                        f = h + a,
                        _ = l + a;
                    i.rect(c, d, f - c, _ - d)
                }
                _calcBoundingBox(e) {
                    const t = e.height,
                        i = Math.round(t / 2),
                        r = e.center - i,
                        o = e.vertOffset,
                        s = e.y + o - i,
                        a = r,
                        h = r + t,
                        l = s,
                        c = s + t,
                        d = new n.Point(a, l),
                        f = new n.Point(h, c);
                    let _ = (0, n.box)(d, f);
                    const g = super._calcBoundingBox(e);
                    return g && (_ = this._unionBox(_, g)), _
                }
            }
        },
        880664: (e, t, i) => {
            i.d(t, {
                PaneRendererTriangleApexDown: () => a,
                PaneRendererTriangleApexUp: () => s
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractFillStrokeShape {
                _calcBoundingBox(e) {
                    const t = e.width,
                        i = e.height,
                        r = t / 2,
                        o = Math.round(i / 3),
                        s = e.center,
                        a = e.vertOffset - 2 * o,
                        h = e.y + a,
                        l = s - r,
                        c = s + r,
                        d = h,
                        f = h + i,
                        _ = new n.Point(l, d),
                        g = new n.Point(c, f);
                    let x = (0, n.box)(_, g);
                    const u = super._calcBoundingBox(e);
                    return u && (x = this._unionBox(x, u)), x
                }
            }
            class s extends o {
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = t.width, s = t.height, a = Math.round(s / 3), h = t.vertOffset - 2 * a, l = this._lineWidth(e) % 2 ? .5 : 0, c = Math.max(1, Math.floor(n)), d = c % 2 ? .5 : 0;
                    let f = Math.round(o * n);
                    f % 2 != c % 2 && (f += 1);
                    const _ = Math.round(t.center * n) + d,
                        g = Math.round((t.y + h) * r),
                        x = _ + f / 2,
                        u = Math.round((t.y + h + s) * r) + l,
                        w = _ - f / 2;
                    i.moveTo(_, g), i.lineTo(x, u), i.lineTo(w, u), i.lineTo(_, g)
                }
            }
            class a extends o {
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = t.width, s = t.height, a = Math.round(s / 3), h = t.vertOffset - a, l = this._lineWidth(e) % 2 ? .5 : 0, c = Math.max(1, Math.floor(n)), d = c % 2 ? .5 : 0;
                    let f = Math.round(o * n);
                    f % 2 != c % 2 && (f += 1);
                    const _ = Math.round(t.center * n) + d,
                        g = Math.round((t.y + h) * r) + l,
                        x = _ + f / 2,
                        u = Math.round((t.y + h + s) * r),
                        w = _ - f / 2;
                    i.moveTo(w, g), i.lineTo(x, g), i.lineTo(_, u), i.lineTo(w, g)
                }
            }
        },
        58850: (e, t, i) => {
            i.d(t, {
                PaneRendererXCross: () => o
            });
            var n = i(86441),
                r = i(876172);
            class o extends r.PaneRendererAbstractStrokeShape {
                _drawItemShapeUsingCSSPixels(e, t) {
                    const i = t.width,
                        n = t.height,
                        r = t.center - i / 2,
                        o = t.vertOffset,
                        s = t.y - n / 2 + o;
                    e.moveTo(r, s), e.lineTo(r + i, s + n), e.moveTo(r, s + n), e.lineTo(r + i, s)
                }
                _calcBoundingBox(e) {
                    const t = e.width,
                        i = e.height,
                        r = e.center - t / 2,
                        o = e.vertOffset,
                        s = e.y - i / 2 + o,
                        a = r,
                        h = r + t,
                        l = s,
                        c = s + i,
                        d = new n.Point(a, l),
                        f = new n.Point(h, c);
                    let _ = (0, n.box)(d, f);
                    const g = super._calcBoundingBox(e);
                    return g && (_ = this._unionBox(_, g)), _
                }
            }
        }
    }
]);