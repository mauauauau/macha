/* ==========================================================================
   macha — Macha.Renderer : Layered Architectural Interior Canvas Engine
   Independently renders:
     1) Style-distinct architectural shell (windows, ceiling, trim, daylight)
     2) Wall finish & paint/wallpaper layer (with ambient occlusion & sun wash)
     3) Perspective flooring layer (planks, herringbone, tile, marble, concrete, hex, terrazzo)
     4) Main furniture models + independent upholstery/material finish overrides
     5) Other furniture & decorative elements (rugs, tables, lamps, plants, art, vanities)
   Outputs crisp 1200x760 architectural renders & realistic material preview tiles.
   ========================================================================== */
(function (global) {
  'use strict';
  var Macha = global.Macha = global.Macha || {};

  /* -------------------------------------------------------------------------
     Style-specific finish/color swatches (independent from model selection)
     ----------------------------------------------------------------------- */
  var FINISH_PALETTES = {
    modern: {
      walls: [
        { id: 'gallery-white', name: 'Gallery White', color: '#f1f0ec' },
        { id: 'warm-greige', name: 'Warm Greige', color: '#d5d2ca' },
        { id: 'concrete-ash', name: 'Concrete Ash', color: '#b4b3ae' },
        { id: 'slate-graphite', name: 'Slate Graphite', color: '#5b5e63' },
        { id: 'charcoal-ink', name: 'Charcoal Ink', color: '#383a3e' }
      ],
      floors: [
        { id: 'polished-stone', name: 'Light Concrete', color: '#bcbab4' },
        { id: 'smoked-oak', name: 'Smoked Oak', color: '#9c8f7e' },
        { id: 'walnut-dark', name: 'Dark Walnut', color: '#5c4636' },
        { id: 'ivory-porcelain', name: 'Ivory Porcelain', color: '#e8e6e0' },
        { id: 'basalt-slate', name: 'Basalt Slate', color: '#45474a' }
      ],
      furniture: [
        { id: 'graphite-wool', name: 'Graphite Wool', color: '#6b6f75' },
        { id: 'chalk-linen', name: 'Chalk Boucle', color: '#e6e4de' },
        { id: 'obsidian-leather', name: 'Obsidian Leather', color: '#2b2c2e' },
        { id: 'cognac-saddle', name: 'Cognac Saddle', color: '#8f5534' },
        { id: 'walnut-finish', name: 'Smoked Walnut', color: '#5e4330' }
      ]
    },
    contemporary: {
      walls: [
        { id: 'warm-alabaster', name: 'Warm Alabaster', color: '#efe9df' },
        { id: 'greige-plaster', name: 'Greige Plaster', color: '#d9cfc1' },
        { id: 'clay-sand', name: 'Clay Sand', color: '#cbb59c' },
        { id: 'mocha-earth', name: 'Mocha Earth', color: '#9c8878' },
        { id: 'muted-olive', name: 'Muted Olive', color: '#9fa48d' }
      ],
      floors: [
        { id: 'natural-oak', name: 'Natural Oak', color: '#c7a783' },
        { id: 'travertine-cream', name: 'Honed Travertine', color: '#dccab2' },
        { id: 'warm-taupe', name: 'Warm Microcement', color: '#baa894' },
        { id: 'honey-chevron', name: 'Honey Oak', color: '#b58d5e' },
        { id: 'espresso-oak', name: 'Espresso Oak', color: '#6d5440' }
      ],
      furniture: [
        { id: 'cream-boucle', name: 'Cream Boucle', color: '#ede7dd' },
        { id: 'caramel-velvet', name: 'Caramel Velvet', color: '#b58458' },
        { id: 'oatmeal-weave', name: 'Oatmeal Weave', color: '#d4c5b1' },
        { id: 'sage-velvet', name: 'Sage Velvet', color: '#9ca086' },
        { id: 'bronze-umber', name: 'Warm Umber', color: '#7a5f4b' }
      ]
    },
    scandinavian: {
      walls: [
        { id: 'nordic-white', name: 'Nordic White', color: '#f5f3ee' },
        { id: 'soft-putty', name: 'Soft Putty', color: '#e6e1d6' },
        { id: 'mist-grey', name: 'Mist Grey', color: '#d6d8d4' },
        { id: 'dusty-sage', name: 'Dusty Sage', color: '#c3cdc0' },
        { id: 'pale-birch', name: 'Pale Pine', color: '#e6d6bc' }
      ],
      floors: [
        { id: 'white-oak', name: 'White Oak', color: '#dcc6a4' },
        { id: 'whitewashed-ash', name: 'Whitewashed Ash', color: '#e9dfd0' },
        { id: 'pale-birch-floor', name: 'Pale Birch', color: '#e2cea9' },
        { id: 'warm-pine', name: 'Natural Pine', color: '#cfa97b' },
        { id: 'pebble-grey', name: 'Nordic Stone', color: '#d5d6d2' }
      ],
      furniture: [
        { id: 'oatmeal-wool', name: 'Oatmeal Wool', color: '#dad2c4' },
        { id: 'fog-linen', name: 'Fog Linen', color: '#b8bcbd' },
        { id: 'sage-cotton', name: 'Sage Cotton', color: '#a5b5a5' },
        { id: 'snow-boucle', name: 'Snow Linen', color: '#efebe2' },
        { id: 'birch-wood', name: 'Natural Birch', color: '#d8be96' }
      ]
    }
  };

  function getFinishes(styleId, catId) {
    var pal = FINISH_PALETTES[styleId] || FINISH_PALETTES.modern;
    if (catId === 'walls') return pal.walls;
    if (catId === 'floors') return pal.floors;
    return pal.furniture;
  }

  /* -------------------------------------------------------------------------
     Color math & procedural texture generators
     ----------------------------------------------------------------------- */
  function hexToRgb(hex) {
    var h = String(hex || '#cccccc').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return [200, 200, 200];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbStr(r, g, b, a) {
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));
    return a == null ? ('rgb(' + r + ',' + g + ',' + b + ')') : ('rgba(' + r + ',' + g + ',' + b + ',' + a + ')');
  }
  function shade(hex, amt) {
    var c = hexToRgb(hex);
    return rgbStr(c[0] + amt * 255, c[1] + amt * 255, c[2] + amt * 255);
  }
  function rgba(hex, a) {
    var c = hexToRgb(hex);
    return rgbStr(c[0], c[1], c[2], a);
  }
  function mixHex(hexA, hexB, t) {
    var a = hexToRgb(hexA), b = hexToRgb(hexB);
    return '#' + [0, 1, 2].map(function (i) {
      var v = Math.max(0, Math.min(255, Math.round(a[i] + (b[i] - a[i]) * t)));
      return (v < 16 ? '0' : '') + v.toString(16);
    }).join('');
  }
  function luminance(hex) {
    var c = hexToRgb(hex);
    return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
  }

  // Deterministic PRNG for procedural textures
  function mulberry32(seed) {
    return function () {
      var t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var texCache = {};
  function getNoiseCanvas(kind) {
    if (texCache[kind]) return texCache[kind];
    if (typeof document === 'undefined') return null;
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var ctx = c.getContext('2d');
    var img = ctx.createImageData(256, 256);
    var data = img.data;
    var rnd = mulberry32(kind === 'wood' ? 101 : kind === 'fabric' ? 202 : 303);

    for (var y = 0; y < 256; y++) {
      for (var x = 0; x < 256; x++) {
        var idx = (y * 256 + x) * 4;
        var v = 128;
        if (kind === 'wood') {
          var wave = Math.sin((x * 0.14) + Math.sin(y * 0.03) * 2.4) * 14;
          var streak = (rnd() - 0.5) * 10;
          v = 128 + wave + streak;
        } else if (kind === 'fabric') {
          var weave = ((x % 4 < 2) ^ (y % 4 < 2)) ? 8 : -8;
          v = 128 + weave + (rnd() - 0.5) * 22;
        } else if (kind === 'plaster') {
          var cloud = Math.sin(x * 0.03) * Math.cos(y * 0.03) * 16 + Math.sin((x + y) * 0.06) * 8;
          v = 128 + cloud + (rnd() - 0.5) * 14;
        } else {
          v = 128 + (rnd() - 0.5) * 26;
        }
        v = Math.max(0, Math.min(255, v));
        data[idx] = v; data[idx + 1] = v; data[idx + 2] = v; data[idx + 3] = 36;
      }
    }
    ctx.putImageData(img, 0, 0);
    texCache[kind] = c;
    return c;
  }

  function applyTextureOverlay(ctx, kind, x, y, w, h, alpha) {
    var nc = getNoiseCanvas(kind);
    if (!nc) return;
    ctx.save();
    ctx.globalAlpha = alpha == null ? 0.45 : alpha;
    var pat = ctx.createPattern(nc, 'repeat');
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(x, y, w, h);
    }
    ctx.restore();
  }

  /* -------------------------------------------------------------------------
     Drawing helpers (soft volumetric shading, shadows, rounded rects)
     ----------------------------------------------------------------------- */
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r || 0, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function fillShadedRect(ctx, x, y, w, h, r, color, lightDir) {
    var grad = lightDir === 'h'
      ? ctx.createLinearGradient(x, y, x + w, y)
      : ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, shade(color, 0.08));
    grad.addColorStop(0.55, color);
    grad.addColorStop(1, shade(color, -0.10));
    rrect(ctx, x, y, w, h, r);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function softShadow(ctx, cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    g.addColorStop(0, 'rgba(20,18,14,' + (alpha == null ? 0.34 : alpha) + ')');
    g.addColorStop(0.6, 'rgba(20,18,14,' + ((alpha == null ? 0.34 : alpha) * 0.45) + ')');
    g.addColorStop(1, 'rgba(20,18,14,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* -------------------------------------------------------------------------
     Resolve room selections + independent finish overrides
     ----------------------------------------------------------------------- */
  function resolveRoom(roomId, roomState) {
    var Data = Macha.Data || {};
    var styleId = (roomState && roomState.style) || 'modern';
    var style = (Data.getStyle && Data.getStyle(styleId)) || (Data.STYLES && Data.STYLES[0]) || {};
    var sel = (roomState && roomState.selections) || {};
    var finishes = (roomState && roomState.finishes) || {};
    var res = {};
    var room = Data.getRoom && Data.getRoom(roomId);
    if (room && room.categories) {
      room.categories.forEach(function (c) {
        var opt = Data.resolveOption ? Data.resolveOption(style.id, roomId, c.id, sel[c.id]) : null;
        if (opt) {
          opt = JSON.parse(JSON.stringify(opt));
          var ov = finishes[c.id];
          if (ov && ov.color) {
            if (c.id === 'walls') {
              opt.base = ov.color;
              if (opt.accent) opt.accent = shade(ov.color, -0.10);
              if (opt.line) opt.line = shade(ov.color, -0.12);
            } else if (c.id === 'floors') {
              opt.base = ov.color;
              if (opt.accent) opt.accent = shade(ov.color, -0.11);
              if (opt.grout) opt.grout = shade(ov.color, -0.14);
            } else if (c.id === 'sofa') {
              opt.fabric = ov.color;
            } else if (c.id === 'bed') {
              opt.hbColor = ov.color;
              opt.duvet = mixHex(ov.color, '#f7f5f0', 0.65);
            } else if (c.id === 'cabinet') {
              opt.color = ov.color;
            } else if (c.id === 'dining') {
              opt.top = ov.color;
              opt.seatColor = ov.color;
            } else if (c.id === 'fixtures') {
              opt.tubColor = ov.color;
            } else if (c.id === 'other' && opt.items) {
              opt.items.forEach(function (it) {
                if (it.type === 'rug' || it.type === 'bathRug') { it.base = mixHex(ov.color, '#f2efe8', 0.45); it.color = it.base; }
                if (it.type === 'armchair' || it.type === 'bench') { it.fabric = ov.color; it.color = ov.color; }
                if (it.type === 'vanity') { it.color = ov.color; }
              });
            }
          }
        }
        res[c.id] = opt;
      });
    }
    return { style: style, env: style.env || {}, sel: res };
  }

  /* -------------------------------------------------------------------------
     WALL SURFACE PAINTER (clips cleanly into back or side wall region)
     ----------------------------------------------------------------------- */
  function paintWall(ctx, opt, x, y, w, h, isSide, isRight) {
    opt = opt || { type: 'paint', base: '#efefef' };
    var base = opt.base || '#efefef';
    var baseCol = isSide ? shade(base, isRight ? -0.04 : -0.07) : base;

    ctx.fillStyle = baseCol;
    ctx.fillRect(x, y, w, h);

    if (opt.type === 'slats') {
      var step = opt.w || 14;
      var acc = opt.accent || shade(base, -0.14);
      for (var sx = x; sx < x + w; sx += step) {
        var g = ctx.createLinearGradient(sx, y, sx + step, y);
        g.addColorStop(0, shade(baseCol, 0.06));
        g.addColorStop(0.55, baseCol);
        g.addColorStop(0.85, acc);
        g.addColorStop(1, shade(acc, -0.08));
        ctx.fillStyle = g;
        ctx.fillRect(sx, y, step, h);
      }
      applyTextureOverlay(ctx, 'wood', x, y, w, h, 0.35);
    } else if (opt.type === 'stripes') {
      var sw = opt.w || 46;
      ctx.fillStyle = opt.accent || shade(baseCol, -0.07);
      for (var px = x; px < x + w; px += sw * 2) ctx.fillRect(px, y, sw, h);
    } else if (opt.type === 'concrete' || opt.type === 'plaster') {
      applyTextureOverlay(ctx, 'plaster', x, y, w, h, 0.65);
      if (opt.forms) {
        ctx.strokeStyle = rgba(opt.accent || shade(base, -0.15), 0.45);
        ctx.lineWidth = 1.5;
        for (var fy = y + 72; fy < y + h; fy += 72) {
          ctx.beginPath(); ctx.moveTo(x, fy); ctx.lineTo(x + w, fy); ctx.stroke();
        }
      }
    } else if (opt.type === 'arch' && !isSide) {
      var ac = opt.accent || shade(baseCol, -0.11);
      ctx.save();
      ctx.fillStyle = ac;
      ctx.beginPath();
      ctx.moveTo(x + 200, y + h);
      ctx.lineTo(x + 200, y + 190);
      ctx.arc(x + 410, y + 190, 210, Math.PI, 0, false);
      ctx.lineTo(x + 620, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = rgba(baseCol, 0.45);
      ctx.beginPath();
      ctx.moveTo(x + 240, y + h);
      ctx.lineTo(x + 240, y + 205);
      ctx.arc(x + 410, y + 205, 170, Math.PI, 0, false);
      ctx.lineTo(x + 580, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      applyTextureOverlay(ctx, 'plaster', x, y, w, h, 0.45);
    } else if (opt.type === 'molding') {
      var lc = opt.line || shade(baseCol, -0.13);
      var cols = isSide ? 1 : 4;
      var pad = 42, pw = Math.max(20, (w - pad * (cols + 1)) / cols);
      for (var c = 0; c < cols; c++) {
        var mx = x + pad + c * (pw + pad);
        ctx.strokeStyle = lc; ctx.lineWidth = 3;
        ctx.strokeRect(mx, y + 40, pw, h * 0.52);
        ctx.strokeStyle = shade(baseCol, 0.08); ctx.lineWidth = 1.5;
        ctx.strokeRect(mx + 4, y + 44, pw - 8, h * 0.52 - 8);
        ctx.strokeStyle = lc; ctx.lineWidth = 3;
        ctx.strokeRect(mx, y + h * 0.68, pw, h * 0.24);
      }
    } else if (opt.type === 'wainscot') {
      var wy = y + h * 0.62;
      ctx.fillStyle = opt.accent || shade(baseCol, -0.07);
      ctx.fillRect(x, wy, w, h * 0.38);
      fillShadedRect(ctx, x, wy - 6, w, 10, 0, shade(opt.accent || baseCol, 0.06));
      var wc = isSide ? 1 : 6;
      var wpw = Math.max(16, (w - 28 * (wc + 1)) / wc);
      ctx.strokeStyle = shade(opt.accent || baseCol, -0.1);
      ctx.lineWidth = 2;
      for (var k = 0; k < wc; k++) ctx.strokeRect(x + 28 + k * (wpw + 28), wy + 18, wpw, h * 0.38 - 34);
    } else if (opt.type === 'shiplap') {
      ctx.strokeStyle = opt.line || shade(baseCol, -0.11);
      ctx.lineWidth = 1.6;
      for (var sy = y + 24; sy < y + h; sy += 26) {
        ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x + w, sy); ctx.stroke();
      }
      applyTextureOverlay(ctx, 'wood', x, y, w, h, 0.28);
    } else if (opt.type === 'pattern') {
      var patC = opt.accent || shade(baseCol, -0.16);
      var ps = opt.size || 54;
      ctx.fillStyle = rgba(patC, 0.55);
      for (var py = y + 26; py < y + h - 18; py += ps) {
        for (var px2 = x + 28; px2 < x + w - 18; px2 += ps) {
          var ox = (((py / ps) | 0) % 2) ? ps * 0.5 : 0;
          ctx.beginPath();
          ctx.ellipse(px2 + ox, py, 10, 5, -0.5, 0, Math.PI * 2);
          ctx.ellipse(px2 + ox + 8, py + 7, 9, 4.5, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (opt.type === 'tile' || opt.type === 'zellige') {
      var tw = opt.w || 60, th = opt.h || 36;
      var grout = opt.grout || shade(baseCol, -0.12);
      var upTo = opt.upTo ? Math.min(h, opt.upTo) : 0;
      var topY = upTo ? (y + h - upTo) : y;
      if (upTo && opt.upper) {
        ctx.fillStyle = isSide ? shade(opt.upper, -0.05) : opt.upper;
        ctx.fillRect(x, y, w, h - upTo);
        ctx.fillStyle = baseCol;
        ctx.fillRect(x, topY, w, upTo);
      }
      ctx.strokeStyle = grout; ctx.lineWidth = 1.4;
      for (var ty = topY; ty < y + h; ty += th) {
        ctx.beginPath(); ctx.moveTo(x, ty); ctx.lineTo(x + w, ty); ctx.stroke();
        var rShift = opt.offset && ((((ty - topY) / th) | 0) % 2) ? tw / 2 : 0;
        for (var tx = x + rShift; tx < x + w; tx += tw) {
          if (opt.vary) {
            var v = (((tx * 7 + ty * 13) % 10) - 5) * 0.008;
            ctx.fillStyle = shade(baseCol, v);
            ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
          }
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, Math.min(y + h, ty + th)); ctx.stroke();
        }
      }
    } else if (opt.type === 'marble') {
      var vc = opt.accent || shade(baseCol, -0.2);
      applyTextureOverlay(ctx, 'plaster', x, y, w, h, 0.45);
      ctx.strokeStyle = rgba(vc, 0.42); ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x + 40, y + 30);
      ctx.bezierCurveTo(x + w * 0.35, y + 160, x + w * 0.6, y + 90, x + w - 30, y + h - 50);
      ctx.stroke();
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x + 120, y + h - 40);
      ctx.bezierCurveTo(x + w * 0.4, y + 260, x + w * 0.72, y + 220, x + w - 70, y + 60);
      ctx.stroke();
    } else {
      applyTextureOverlay(ctx, 'plaster', x, y, w, h, 0.25);
    }

    // Natural corner & ceiling Ambient Occlusion shading
    var topAO = ctx.createLinearGradient(x, y, x, y + 64);
    topAO.addColorStop(0, 'rgba(20,18,14,0.12)');
    topAO.addColorStop(1, 'rgba(20,18,14,0)');
    ctx.fillStyle = topAO; ctx.fillRect(x, y, w, 64);
  }

  /* -------------------------------------------------------------------------
     PERSPECTIVE FLOOR PAINTER (trapezoid 0,760 -> 170,505 -> 1030,505 -> 1200,760)
     ----------------------------------------------------------------------- */
  function floorXAt(u, y) {
    var t = (y - 505) / (760 - 505);
    var left = 170 * (1 - t);
    var right = 1030 + 170 * t;
    return left + u * (right - left);
  }

  function paintFloor(ctx, opt) {
    opt = opt || { type: 'planks', base: '#cbb392' };
    var base = opt.base || '#cbb392';
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 760); ctx.lineTo(170, 505); ctx.lineTo(1030, 505); ctx.lineTo(1200, 760);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = base;
    ctx.fillRect(0, 505, 1200, 255);

    if (opt.type === 'planks' || opt.type === 'herringbone') {
      var n = opt.type === 'herringbone' ? 22 : Math.max(10, Math.round(860 / (opt.w || 36)));
      for (var i = 0; i < n; i++) {
        var u0 = i / n, u1 = (i + 1) / n;
        var v = (((i * 7) % 5) - 2) * (opt.vary || 0.05) * 0.5;
        ctx.beginPath();
        ctx.moveTo(floorXAt(u0, 505), 505);
        ctx.lineTo(floorXAt(u1, 505), 505);
        ctx.lineTo(floorXAt(u1, 760), 760);
        ctx.lineTo(floorXAt(u0, 760), 760);
        ctx.closePath();
        ctx.fillStyle = shade(base, v);
        ctx.fill();
        ctx.strokeStyle = rgba(shade(base, -0.18), 0.55);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      var rows = opt.type === 'herringbone' ? [525, 550, 580, 616, 658, 706] : [535, 575, 625, 685];
      ctx.strokeStyle = rgba(shade(base, -0.18), 0.55);
      ctx.lineWidth = 1.2;
      rows.forEach(function (ry, rIdx) {
        if (opt.type === 'herringbone') {
          for (var c = 0; c < n; c++) {
            var cx0 = floorXAt(c / n, ry), cx1 = floorXAt((c + 1) / n, ry);
            var dy = (c % 2 === rIdx % 2) ? 10 : -10;
            ctx.beginPath(); ctx.moveTo(cx0, ry); ctx.lineTo(cx1, ry + dy); ctx.stroke();
          }
        } else {
          for (var c2 = (rIdx % 2); c2 < n; c2 += 2) {
            ctx.beginPath();
            ctx.moveTo(floorXAt(c2 / n, ry), ry);
            ctx.lineTo(floorXAt((c2 + 1) / n, ry), ry);
            ctx.stroke();
          }
        }
      });
      applyTextureOverlay(ctx, 'wood', 0, 505, 1200, 255, 0.55);
    } else if (opt.type === 'tile' || opt.type === 'marble-tile' || opt.type === 'stone') {
      var cols = Math.max(4, Math.round(860 / (opt.size || 100)));
      var grout = opt.grout || shade(base, -0.14);
      var yRows = [505, 540, 582, 634, 694, 760];
      for (var r = 0; r < yRows.length - 1; r++) {
        for (var col = 0; col < cols; col++) {
          var uA = col / cols, uB = (col + 1) / cols;
          var tv = (((col * 5 + r * 3) % 5) - 2) * 0.012;
          ctx.beginPath();
          ctx.moveTo(floorXAt(uA, yRows[r]), yRows[r]);
          ctx.lineTo(floorXAt(uB, yRows[r]), yRows[r]);
          ctx.lineTo(floorXAt(uB, yRows[r + 1]), yRows[r + 1]);
          ctx.lineTo(floorXAt(uA, yRows[r + 1]), yRows[r + 1]);
          ctx.closePath();
          ctx.fillStyle = shade(base, tv); ctx.fill();
          ctx.strokeStyle = grout; ctx.lineWidth = 1.4; ctx.stroke();
        }
      }
      if (opt.type === 'marble-tile') {
        ctx.strokeStyle = rgba(opt.vein || shade(base, -0.2), 0.42);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(180, 680); ctx.quadraticCurveTo(450, 590, 880, 650); ctx.stroke();
      }
      applyTextureOverlay(ctx, 'plaster', 0, 505, 1200, 255, 0.35);
    } else if (opt.type === 'hex') {
      var hg = opt.grout || shade(base, -0.16);
      ctx.strokeStyle = hg; ctx.lineWidth = 1.2;
      for (var hy = 515; hy < 765; hy += 24) {
        var shift = (((hy - 515) / 24) | 0) % 2 ? 18 : 0;
        for (var hx = 40 + shift; hx < 1160; hx += 36) {
          ctx.beginPath();
          ctx.moveTo(hx, hy - 10); ctx.lineTo(hx + 14, hy - 4); ctx.lineTo(hx + 14, hy + 6);
          ctx.lineTo(hx, hy + 12); ctx.lineTo(hx - 14, hy + 6); ctx.lineTo(hx - 14, hy - 4);
          ctx.closePath(); ctx.fillStyle = base; ctx.fill(); ctx.stroke();
        }
      }
    } else if (opt.type === 'terrazzo') {
      var chips = opt.chips || ['#8c8c8a', '#ffffff', '#b59b7c'];
      for (var t = 0; t < 180; t++) {
        var tx = 60 + ((t * 73) % 1080), ty = 512 + ((t * 47) % 238), tr = 3 + (t % 5);
        ctx.fillStyle = rgba(chips[t % chips.length], 0.8);
        ctx.beginPath();
        ctx.moveTo(tx, ty); ctx.lineTo(tx + tr, ty + 2); ctx.lineTo(tx + 1, ty + tr + 1);
        ctx.closePath(); ctx.fill();
      }
    } else {
      applyTextureOverlay(ctx, 'plaster', 0, 505, 1200, 255, 0.55);
      ctx.strokeStyle = rgba(shade(base, -0.12), 0.45);
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(600, 505); ctx.lineTo(600, 760); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(90, 620); ctx.lineTo(1110, 620); ctx.stroke();
    }

    // Floor baseboard AO + specular window light reflection
    var ao = ctx.createLinearGradient(0, 505, 0, 545);
    ao.addColorStop(0, 'rgba(20,18,14,0.22)');
    ao.addColorStop(1, 'rgba(20,18,14,0)');
    ctx.fillStyle = ao; ctx.fillRect(0, 505, 1200, 40);

    var sheen = ctx.createLinearGradient(740, 505, 920, 760);
    sheen.addColorStop(0, 'rgba(255,252,240,0.26)');
    sheen.addColorStop(0.6, 'rgba(255,252,240,0.08)');
    sheen.addColorStop(1, 'rgba(255,252,240,0)');
    ctx.fillStyle = sheen; ctx.fillRect(500, 505, 700, 255);

    ctx.restore();
  }

  /* -------------------------------------------------------------------------
     ARCHITECTURAL SHELL (Distinct per style: Modern vs Contemporary vs Scandi)
     ----------------------------------------------------------------------- */
  function paintShell(ctx, styleId, env, wallOpt) {
    env = env || {};
    // Ceiling
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(1200, 0); ctx.lineTo(1030, 75); ctx.lineTo(170, 75);
    ctx.closePath();
    var cg = ctx.createLinearGradient(0, 0, 0, 75);
    cg.addColorStop(0, shade(env.ceilColor || '#f4f4f2', -0.05));
    cg.addColorStop(1, env.ceilColor || '#f4f4f2');
    ctx.fillStyle = cg; ctx.fill();

    if (styleId === 'modern' || env.ceiling === 'cove') {
      // Recessed warm/cool LED cove glow
      var glow = ctx.createLinearGradient(0, 62, 0, 88);
      glow.addColorStop(0, styleId === 'modern' ? 'rgba(240,245,255,0.55)' : 'rgba(255,240,210,0.65)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow; ctx.fillRect(170, 68, 860, 22);
    }

    // Back wall
    ctx.save();
    ctx.beginPath(); ctx.rect(170, 75, 860, 430); ctx.clip();
    paintWall(ctx, wallOpt, 170, 75, 860, 430, false, false);
    ctx.restore();

    // Left wall
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(170, 75); ctx.lineTo(170, 505); ctx.lineTo(0, 760); ctx.closePath(); ctx.clip();
    paintWall(ctx, wallOpt, 0, 0, 170, 760, true, false);
    ctx.restore();

    // Right wall
    ctx.save();
    ctx.beginPath(); ctx.moveTo(1030, 75); ctx.lineTo(1200, 0); ctx.lineTo(1200, 760); ctx.lineTo(1030, 505); ctx.closePath(); ctx.clip();
    paintWall(ctx, wallOpt, 1030, 0, 170, 760, true, true);
    ctx.restore();

    // Corner shadows
    var leftEdge = ctx.createLinearGradient(170, 0, 198, 0);
    leftEdge.addColorStop(0, 'rgba(20,18,14,0.14)'); leftEdge.addColorStop(1, 'rgba(20,18,14,0)');
    ctx.fillStyle = leftEdge; ctx.fillRect(170, 75, 28, 430);
    var rightEdge = ctx.createLinearGradient(1002, 0, 1030, 0);
    rightEdge.addColorStop(0, 'rgba(20,18,14,0)'); rightEdge.addColorStop(1, 'rgba(20,18,14,0.12)');
    ctx.fillStyle = rightEdge; ctx.fillRect(1002, 75, 28, 430);

    // Baseboards
    var bb = env.baseboard || '#ecebe6';
    var bbH = styleId === 'modern' ? 9 : styleId === 'scandinavian' ? 16 : 13;
    ctx.fillStyle = bb; ctx.fillRect(170, 506 - bbH, 860, bbH);
    ctx.fillStyle = shade(bb, -0.08);
    ctx.beginPath(); ctx.moveTo(0, 760 - bbH * 1.6); ctx.lineTo(170, 506 - bbH); ctx.lineTo(170, 506); ctx.lineTo(0, 760); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1030, 506 - bbH); ctx.lineTo(1200, 760 - bbH * 1.6); ctx.lineTo(1200, 760); ctx.lineTo(1030, 506); ctx.closePath(); ctx.fill();

    // Window (Distinct geometry per style!)
    var wx = styleId === 'modern' ? 745 : 760;
    var wy = styleId === 'modern' ? 92 : 112;
    var ww = styleId === 'modern' ? 245 : 215;
    var wh = styleId === 'modern' ? 402 : 282;
    var fr = env.frame || '#1d1d1f';

    ctx.save();
    if (styleId === 'contemporary') {
      // Soft arched architectural window
      ctx.beginPath();
      ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + 100);
      ctx.arc(wx + ww / 2, wy + 100, ww / 2, Math.PI, 0, false);
      ctx.lineTo(wx + ww, wy + wh); ctx.closePath();
    } else {
      ctx.beginPath(); ctx.rect(wx, wy, ww, wh);
    }
    ctx.save(); ctx.clip();
    // Exterior sky & sunlit garden depth
    var sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sky.addColorStop(0, '#c8dfec'); sky.addColorStop(0.55, '#eef5f7'); sky.addColorStop(1, '#dce7d8');
    ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = 'rgba(130,158,120,0.55)';
    ctx.beginPath(); ctx.arc(wx + 55, wy + wh - 15, 55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(110,140,102,0.48)';
    ctx.beginPath(); ctx.arc(wx + 170, wy + wh - 10, 62, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.strokeStyle = fr; ctx.lineWidth = styleId === 'scandinavian' ? 10 : 7; ctx.stroke();

    // Mullions
    ctx.strokeStyle = fr;
    ctx.lineWidth = styleId === 'scandinavian' ? 5 : 3.5;
    ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy + (styleId === 'contemporary' ? 2 : 0)); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    if (styleId === 'scandinavian') {
      ctx.beginPath(); ctx.moveTo(wx, wy + wh * 0.5); ctx.lineTo(wx + ww, wy + wh * 0.5); ctx.stroke();
    }
    ctx.restore();

    // Drapery / Curtains
    if (env.curtains) {
      var cc = env.curtains.color || '#f4f4f2';
      var op = env.curtains.kind === 'sheer' ? 0.65 : 0.92;
      ctx.save();
      ctx.strokeStyle = fr; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wx - 22, wy - 12); ctx.lineTo(wx + ww + 22, wy - 12); ctx.stroke();
      [wx - 16, wx + ww - 26].forEach(function (cx) {
        var cg2 = ctx.createLinearGradient(cx, 0, cx + 44, 0);
        cg2.addColorStop(0, rgba(shade(cc, -0.06), op));
        cg2.addColorStop(0.45, rgba(shade(cc, 0.05), op));
        cg2.addColorStop(1, rgba(shade(cc, -0.08), op));
        ctx.fillStyle = cg2;
        ctx.beginPath();
        ctx.moveTo(cx, wy - 10); ctx.lineTo(cx + 42, wy - 10);
        ctx.quadraticCurveTo(cx + 36, 310, cx + 44, 495);
        ctx.lineTo(cx - 4, 495);
        ctx.quadraticCurveTo(cx + 6, 310, cx, wy - 10);
        ctx.fill();
      });
      ctx.restore();
    }
  }

  /* -------------------------------------------------------------------------
     FURNITURE & DECOR PAINTERS
     ----------------------------------------------------------------------- */
  function paintRug(ctx, item, cx, cy, rx, ry) {
    var b = item.base || item.color || '#dcd7ce';
    var a = item.accent || shade(b, -0.14);
    ctx.save();
    if (item.kind === 'round') {
      softShadow(ctx, cx, cy + 4, rx * 0.72, ry, 0.14);
      ctx.fillStyle = b;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.72, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 2.5; ctx.stroke();
    } else {
      var x1 = cx - rx, x2 = cx + rx, y1 = cy - ry, y2 = cy + ry;
      ctx.beginPath(); ctx.moveTo(x1 + 38, y1); ctx.lineTo(x2 - 38, y1); ctx.lineTo(x2, y2); ctx.lineTo(x1, y2); ctx.closePath();
      ctx.fillStyle = b; ctx.fill();
      applyTextureOverlay(ctx, 'fabric', x1, y1, rx * 2, ry * 2, 0.45);
      if (item.kind === 'border') {
        ctx.strokeStyle = a; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1 + 52, y1 + 12); ctx.lineTo(x2 - 52, y1 + 12); ctx.lineTo(x2 - 22, y2 - 12); ctx.lineTo(x1 + 22, y2 - 12); ctx.closePath(); ctx.stroke();
      } else if (item.kind === 'stripe') {
        ctx.strokeStyle = rgba(a, 0.7); ctx.lineWidth = 3.5;
        for (var i = 1; i <= 4; i++) {
          var sy = y1 + ((y2 - y1) * i) / 5, ins = 38 * (1 - i / 5);
          ctx.beginPath(); ctx.moveTo(x1 + ins + 8, sy); ctx.lineTo(x2 - ins - 8, sy); ctx.stroke();
        }
      } else if (item.kind === 'geometric' || item.kind === 'diamond') {
        ctx.strokeStyle = rgba(a, 0.7); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, y1 + 14); ctx.lineTo(cx + rx * 0.42, cy); ctx.lineTo(cx, y2 - 14); ctx.lineTo(cx - rx * 0.42, cy); ctx.closePath(); ctx.stroke();
      }
    }
    ctx.restore();
  }

  function paintPlant(ctx, item, x, y, sc) {
    sc = sc || 1;
    var pot = item.pot || '#e8e4dc';
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    softShadow(ctx, 0, 4, 30, 8, 0.25);
    // Planter with cylindrical gradient
    var pg = ctx.createLinearGradient(-20, 0, 20, 0);
    pg.addColorStop(0, shade(pot, 0.07)); pg.addColorStop(0.55, pot); pg.addColorStop(1, shade(pot, -0.14));
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.moveTo(-20, -44); ctx.lineTo(20, -44); ctx.lineTo(15, 2); ctx.lineTo(-15, 2); ctx.closePath(); ctx.fill();

    if (item.kind === 'snake') {
      [-10, -2, 5, 11].forEach(function (dx, idx) {
        var lh = 62 + (idx % 2) * 18;
        ctx.fillStyle = idx % 2 ? '#4d6b47' : '#65855c';
        ctx.beginPath();
        ctx.moveTo(dx, -44); ctx.quadraticCurveTo(dx - 5, -44 - lh / 2, dx + 2, -44 - lh);
        ctx.quadraticCurveTo(dx + 9, -44 - lh / 2, dx + 6, -44); ctx.fill();
      });
    } else {
      ctx.strokeStyle = '#5c4b3b'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(-2, -108); ctx.moveTo(0, -70); ctx.lineTo(-28, -106); ctx.moveTo(0, -76); ctx.lineTo(28, -112); ctx.stroke();
      [[-2, -116, 19, 13], [-30, -108, 17, 12], [29, -114, 18, 12], [-18, -88, 15, 11], [19, -92, 16, 11]].forEach(function (l, idx) {
        ctx.fillStyle = idx % 2 ? '#54724c' : '#6b8c60';
        ctx.beginPath(); ctx.ellipse(l[0], l[1], l[2], l[3], (idx - 2) * 0.25, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.restore();
  }

  function paintArt(ctx, item, cx, cy) {
    var fr = item.frame || '#1d1d1f';
    var cols = item.colors || ['#c7b29a', '#8a7b6b', '#efe8dd'];
    ctx.save();
    if (item.kind === 'mirror-round') {
      softShadow(ctx, cx + 3, cy + 5, 62, 62, 0.16);
      var mg = ctx.createLinearGradient(cx - 58, cy - 58, cx + 58, cy + 58);
      mg.addColorStop(0, '#eef4f5'); mg.addColorStop(0.5, '#d2dde0'); mg.addColorStop(1, '#c3cfd3');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(cx, cy, 58, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = fr; ctx.lineWidth = 5.5; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 28, cy - 32); ctx.lineTo(cx + 12, cy + 28); ctx.stroke();
      ctx.restore(); return;
    }
    var w = 138, h = 98, x = cx - w / 2, y = cy - h / 2;
    ctx.fillStyle = 'rgba(20,18,14,0.14)'; ctx.fillRect(x + 4, y + 6, w, h);
    ctx.fillStyle = '#faf8f3'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = fr; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h);

    if (item.kind === 'line') {
      ctx.strokeStyle = cols[0]; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + 28, y + 74); ctx.bezierCurveTo(x + 42, y + 20, x + 94, y + 20, x + 108, y + 74); ctx.stroke();
    } else if (item.kind === 'botanical') {
      ctx.strokeStyle = cols[0]; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, y + 82); ctx.quadraticCurveTo(cx, y + 42, cx + 8, y + 18); ctx.stroke();
      ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.ellipse(cx - 14, y + 48, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = cols[2] || cols[0]; ctx.beginPath(); ctx.ellipse(cx + 16, y + 38, 14, 7, 0.4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = rgba(cols[0], 0.88); ctx.beginPath(); ctx.arc(x + 48, y + 46, 23, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = rgba(cols[1] || cols[0], 0.78); rrect(ctx, x + 70, y + 28, 42, 46, 4); ctx.fill();
    }
    ctx.restore();
  }

  function paintSofa(ctx, s, x, y, w) {
    var fab = s.fabric || '#9a9a9a';
    var fr = s.frame || '#222';
    ctx.save();
    softShadow(ctx, x + w / 2, y + 158, w * 0.54, 18, 0.28);

    if (s.legs !== 'hidden' && s.legs !== 'plinth') {
      var lc = (s.legs === 'metal' || s.legs === 'sled') ? fr : (s.frame || '#b58d63');
      ctx.strokeStyle = lc; ctx.lineWidth = 7; ctx.lineCap = 'round';
      [x + 26, x + w - 26].forEach(function (lx) {
        ctx.beginPath(); ctx.moveTo(lx, y + 128); ctx.lineTo(lx, y + 156); ctx.stroke();
      });
    } else if (s.legs === 'plinth') {
      fillShadedRect(ctx, x + 16, y + 132, w - 32, 20, 4, shade(fr, -0.08));
    }

    // Backrest
    var backH = s.back === 'low' ? 62 : 76;
    if (s.back === 'curved') {
      var cg = ctx.createLinearGradient(x, y, x, y + 84);
      cg.addColorStop(0, shade(fab, 0.06)); cg.addColorStop(1, shade(fab, -0.09));
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(x, y + 84); ctx.quadraticCurveTo(x, y - 6, x + w / 2, y - 6); ctx.quadraticCurveTo(x + w, y - 6, x + w, y + 84);
      ctx.closePath(); ctx.fill();
    } else {
      fillShadedRect(ctx, x + 12, y + 78 - backH, w - 24, backH, 12, shade(fab, -0.02));
      if (s.back === 'channel') {
        ctx.strokeStyle = rgba(shade(fab, -0.2), 0.55); ctx.lineWidth = 2;
        for (var ch = x + 52; ch < x + w - 36; ch += 42) {
          ctx.beginPath(); ctx.moveTo(ch, y + 82 - backH); ctx.lineTo(ch, y + 74); ctx.stroke();
        }
      }
    }

    // Seat cushions
    var nC = s.seatCushions || 2, cw = (w - 36) / nC;
    for (var i = 0; i < nC; i++) {
      fillShadedRect(ctx, x + 18 + i * cw, y + 70, cw - 3, 42, 9, shade(fab, 0.04));
    }
    fillShadedRect(ctx, x + 10, y + 104, w - 20, 32, 6, shade(fab, -0.05));

    if (s.chaise) {
      var cx = s.chaise === 'right' ? (x + w - 132) : (x + 12);
      fillShadedRect(ctx, cx, y + 100, 120, 64, 10, shade(fab, 0.03));
    }
    if (s.arms !== 'none') {
      var aw = s.arms === 'slim' ? 20 : 32, ar = s.arms === 'round' ? 16 : 6;
      var armC = s.arms === 'wood' ? fr : fab;
      fillShadedRect(ctx, x, y + 42, aw, 94, ar, armC);
      fillShadedRect(ctx, x + w - aw, y + 42, aw, 94, ar, armC);
    }
    applyTextureOverlay(ctx, s.leather ? 'plaster' : 'fabric', x, y, w, 156, s.leather ? 0.18 : 0.35);

    // Accent pillows & throw
    var pills = s.pillows || [];
    if (pills[0]) {
      ctx.save(); ctx.translate(x + 58, y + 56); ctx.rotate(-0.14);
      fillShadedRect(ctx, -20, -18, 40, 36, 7, pills[0]); ctx.restore();
    }
    if (pills[1]) {
      ctx.save(); ctx.translate(x + w - 62, y + 56); ctx.rotate(0.14);
      fillShadedRect(ctx, -20, -18, 40, 36, 7, pills[1]); ctx.restore();
    }
    if (s.throw) {
      ctx.fillStyle = s.throw;
      ctx.beginPath();
      ctx.moveTo(x + 92, y + 72); ctx.quadraticCurveTo(x + 125, y + 92, x + 115, y + 132);
      ctx.lineTo(x + 165, y + 132); ctx.quadraticCurveTo(x + 170, y + 92, x + 145, y + 72);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function paintCoffeeTable(ctx, ct, cx, cy) {
    var top = ct.top || '#d6c3a8', leg = ct.leg || '#1d1d1f';
    ctx.save();
    softShadow(ctx, cx, cy + 36, 112, 20, 0.24);
    if (ct.kind === 'drum' || ct.kind === 'block') {
      fillShadedRect(ctx, cx - 72, cy - 18, 144, 50, ct.kind === 'drum' ? 24 : 5, shade(top, -0.06), 'h');
      ctx.fillStyle = shade(top, 0.04);
      ctx.beginPath(); ctx.ellipse(cx, cy - 16, 72, 18, 0, 0, Math.PI * 2); ctx.fill();
    } else if (ct.kind === 'round' || ct.kind === 'marble' || ct.kind === 'nesting') {
      ctx.strokeStyle = leg; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 46, cy - 12); ctx.lineTo(cx - 52, cy + 32); ctx.moveTo(cx + 46, cy - 12); ctx.lineTo(cx + 52, cy + 32); ctx.stroke();
      ctx.fillStyle = top;
      ctx.beginPath(); ctx.ellipse(cx, cy - 14, 92, 24, 0, 0, Math.PI * 2); ctx.fill();
      if (ct.kind === 'nesting') {
        ctx.fillStyle = shade(top, -0.05);
        ctx.beginPath(); ctx.ellipse(cx + 76, cy + 2, 48, 14, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.strokeStyle = leg; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 80, cy - 14); ctx.lineTo(cx - 80, cy + 30); ctx.moveTo(cx + 80, cy - 14); ctx.lineTo(cx + 80, cy + 30); ctx.stroke();
      ctx.fillStyle = ct.kind === 'glass' ? 'rgba(207,227,231,0.58)' : top;
      ctx.beginPath(); ctx.moveTo(cx - 88, cy - 22); ctx.lineTo(cx + 88, cy - 22); ctx.lineTo(cx + 104, cy + 2); ctx.lineTo(cx - 104, cy + 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = leg; ctx.lineWidth = 2; ctx.stroke();
    }
    fillShadedRect(ctx, cx - 32, cy - 18, 44, 8, 2, '#d4a373');
    fillShadedRect(ctx, cx + 22, cy - 26, 14, 16, 3, '#fffef7');
    ctx.restore();
  }

  /* -------------------------------------------------------------------------
     4 ROOM COMPOSITORS (Living, Kitchen, Bedroom, Bathroom)
     ----------------------------------------------------------------------- */
  function drawLiving(ctx, state) {
    var sel = state.sel, styleId = state.style.id;
    var sofa = sel.sofa || { fabric: '#9a9a9a', frame: '#222', arms: 'square', back: 'cushions', legs: 'metal', seatCushions: 2 };
    var other = (sel.other && sel.other.items) || [];
    var find = function (t) { for (var i = 0; i < other.length; i++) if (other[i].type === t) return other[i]; return null; };

    paintShell(ctx, styleId, state.env, sel.walls);
    paintFloor(ctx, sel.floors);

    var art = find('art'); if (art) paintArt(ctx, art, 465, 225);
    var shelf = find('shelf');
    if (shelf) {
      var sc = shelf.color || '#c49e78';
      if (shelf.kind === 'floating') fillShadedRect(ctx, 200, 210, 120, 10, 2, sc);
      else fillShadedRect(ctx, 190, 200, 96, 295, 3, sc);
    }

    var rug = find('rug'); if (rug) paintRug(ctx, rug, 520, 622, 310, 88);

    var lamp = find('floorLamp');
    if (lamp) {
      var lm = lamp.metal || '#222', ls = lamp.shade || '#fff';
      ctx.save(); ctx.strokeStyle = lm; ctx.lineWidth = 4.5;
      if (lamp.kind === 'arc') {
        ctx.beginPath(); ctx.moveTo(235, 542); ctx.lineTo(235, 340); ctx.quadraticCurveTo(238, 245, 345, 255); ctx.stroke();
        ctx.fillStyle = ls; ctx.beginPath(); ctx.arc(346, 258, 24, Math.PI, 0, false); ctx.fill();
      } else {
        ctx.beginPath(); ctx.moveTo(235, 542); ctx.lineTo(235, 330); ctx.stroke();
        ctx.fillStyle = ls;
        if (lamp.kind === 'globe') { ctx.beginPath(); ctx.arc(235, 316, 20, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.beginPath(); ctx.moveTo(212, 340); ctx.lineTo(258, 340); ctx.lineTo(248, 302); ctx.lineTo(222, 302); ctx.closePath(); ctx.fill(); }
      }
      ctx.restore();
    }

    // Style-specific sofa offset so arrangements aren't identical
    var sx = styleId === 'contemporary' ? 290 : styleId === 'scandinavian' ? 265 : 275;
    paintSofa(ctx, sofa, sx, 388, 395);

    var side = find('sideTable');
    if (side) {
      softShadow(ctx, 712, 548, 26, 8, 0.2);
      fillShadedRect(ctx, 688, 486, 48, 58, 4, side.color || '#1d1d1f', 'h');
    }
    var plant = find('plant'); if (plant) paintPlant(ctx, plant, 895, 535, 1.08);
    var chair = find('armchair');
    if (chair) {
      softShadow(ctx, 785, 583, 56, 14, 0.22);
      fillShadedRect(ctx, 741, 481, 88, 58, 16, shade(chair.fabric || '#efe9df', -0.05));
      fillShadedRect(ctx, 737, 523, 96, 30, 10, chair.fabric || '#efe9df');
    }
    var ct = find('coffeeTable'); if (ct) paintCoffeeTable(ctx, ct, 480, 588);
  }

  function drawKitchen(ctx, state) {
    var sel = state.sel, styleId = state.style.id;
    var cab = sel.cabinet || { door: 'slab', color: '#f1f1ef', counter: '#2d2d2f', backsplash: { type: 'slab', color: '#dcdcd9' }, upper: 'cabinet', hood: 'steel', appliance: 'steel' };
    var din = sel.dining || { table: 'rect', top: '#cfe3e7', leg: '#c0c0c0', chairs: 'cantilever', chairColor: '#c0c0c0', seatColor: '#2b2b2d' };
    var other = (sel.other && sel.other.items) || [];
    var find = function (t) { for (var i = 0; i < other.length; i++) if (other[i].type === t) return other[i]; return null; };

    paintShell(ctx, styleId, state.env, sel.walls);
    paintFloor(ctx, sel.floors);

    var kx = 195, kw = 485;
    var bs = cab.backsplash || { type: 'slab', color: '#dcdcd9' };
    ctx.fillStyle = bs.color || '#dcdcd9'; ctx.fillRect(kx, 248, kw, 106);

    var uCol = cab.upperColor || cab.color;
    if (cab.upper === 'open') {
      [182, 224].forEach(function (sy) {
        fillShadedRect(ctx, kx, sy, 150, 10, 2, uCol);
        fillShadedRect(ctx, kx + 325, sy, 160, 10, 2, uCol);
      });
    } else {
      [kx, kx + 76, kx + 330, kx + 408].forEach(function (ux) {
        fillShadedRect(ctx, ux, 132, 74, 116, 2, cab.upper === 'glass' ? '#b8cfd6' : uCol, 'h');
      });
    }
    if (cab.hood !== 'none') {
      var hc = cab.hood === 'black' ? '#252527' : cab.hood === 'plaster' ? (cab.hoodColor || '#e7dfd4') : '#c8cacb';
      ctx.fillStyle = hc;
      ctx.beginPath(); ctx.moveTo(415, 132); ctx.lineTo(455, 132); ctx.lineTo(488, 242); ctx.lineTo(382, 242); ctx.closePath(); ctx.fill();
    }
    fillShadedRect(ctx, kx - 4, 352, kw + 8, 14, 2, cab.counter || '#e8e6e1');
    for (var ci = 0; ci < 6; ci++) {
      var cx = kx + ci * (kw / 6), cw = kw / 6;
      if (ci === 2 || ci === 3) {
        if (ci === 2) {
          var appC = cab.appliance === 'black' ? '#252527' : cab.appliance === 'white' ? '#f5f5f3' : '#b8babd';
          fillShadedRect(ctx, cx, 366, cw * 2, 139, 0, appC);
          fillShadedRect(ctx, cx + 14, 392, cw * 2 - 28, 66, 4, '#1d1d1f');
        }
      } else {
        fillShadedRect(ctx, cx, 366, cw - 1, 139, 0, cab.color, 'h');
        if (cab.door === 'shaker') {
          ctx.strokeStyle = shade(cab.color, -0.15); ctx.lineWidth = 1.5;
          ctx.strokeRect(cx + 9, 376, cw - 19, 118);
        } else if (cab.door === 'reeded') {
          ctx.strokeStyle = shade(cab.color, -0.15); ctx.lineWidth = 1.2;
          for (var rx = cx + 10; rx < cx + cw - 8; rx += 9) { ctx.beginPath(); ctx.moveTo(rx, 370); ctx.lineTo(rx, 500); ctx.stroke(); }
        }
      }
    }

    var rug = find('rug'); if (rug) paintRug(ctx, rug, 780, 628, 220, 74);
    var plant = find('plant'); if (plant) paintPlant(ctx, plant, 130, 560, 0.95);

    // Dining set (x ~ 780, y ~ 565)
    var dx = 780, dy = 565, top = din.top || '#dcc39b', leg = din.leg || '#1d1d1f';
    var cc = din.chairColor || '#444', sc = din.seatColor || cc;
    [-70, 70].forEach(function (ox) { fillShadedRect(ctx, dx + ox - 22, dy - 74, 44, 44, 8, cc); });
    ctx.strokeStyle = leg; ctx.lineWidth = 6;
    if (din.table === 'tulip' || din.table === 'pedestal') {
      ctx.fillStyle = leg; ctx.beginPath(); ctx.moveTo(dx - 18, dy - 22); ctx.lineTo(dx - 38, dy + 58); ctx.lineTo(dx + 38, dy + 58); ctx.lineTo(dx + 18, dy - 22); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(dx - 110, dy - 18); ctx.lineTo(dx - 110, dy + 58); ctx.moveTo(dx + 110, dy - 18); ctx.lineTo(dx + 110, dy + 58); ctx.stroke();
    }
    ctx.fillStyle = din.glass ? 'rgba(207,227,231,0.68)' : top;
    if (din.table === 'round' || din.table === 'tulip') {
      ctx.beginPath(); ctx.ellipse(dx, dy - 24, 130, 30, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(dx - 125, dy - 42); ctx.lineTo(dx + 125, dy - 42); ctx.lineTo(dx + 148, dy - 8); ctx.lineTo(dx - 148, dy - 8); ctx.closePath(); ctx.fill();
    }
    [-145, 145].forEach(function (ox) {
      fillShadedRect(ctx, dx + ox - 22, dy - 36, 44, 36, 7, cc);
      fillShadedRect(ctx, dx + ox - 24, dy - 2, 48, 12, 4, sc);
      ctx.strokeStyle = din.legColor || cc; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(dx + ox - 18, dy + 10); ctx.lineTo(dx + ox - 18, dy + 62); ctx.moveTo(dx + ox + 18, dy + 10); ctx.lineTo(dx + ox + 18, dy + 62); ctx.stroke();
    });

    var pend = find('pendant');
    if (pend) {
      ctx.strokeStyle = '#2a2826'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(780, 75); ctx.lineTo(780, 210); ctx.stroke();
      ctx.fillStyle = pend.color || '#222';
      if (pend.kind === 'linear') fillShadedRect(ctx, 685, 210, 190, 10, 4, pend.color || '#222');
      else { ctx.beginPath(); ctx.arc(780, 224, 22, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  function drawBedroom(ctx, state) {
    var sel = state.sel, styleId = state.style.id;
    var bed = sel.bed || { headboard: 'panel', hbColor: '#8e9094', frame: 'platform', frameColor: '#2b2b2d', duvet: '#efefed', sheet: '#d9d9d7', pillows: ['#fff', '#8e9094'] };
    var other = (sel.other && sel.other.items) || [];
    var find = function (t) { for (var i = 0; i < other.length; i++) if (other[i].type === t) return other[i]; return null; };

    paintShell(ctx, styleId, state.env, sel.walls);
    paintFloor(ctx, sel.floors);

    var rug = find('rug'); if (rug) paintRug(ctx, rug, 480, 610, 290, 92);
    var art = find('art'); if (art) paintArt(ctx, art, 480, 195);
    var dresser = find('dresser'); if (dresser) fillShadedRect(ctx, 188, 395, 96, 110, 3, dresser.color || '#5e4330');

    var ns = find('nightstand');
    if (ns) {
      [285, 675].forEach(function (nx) {
        fillShadedRect(ctx, nx - 28, 444, 56, 64, ns.kind === 'round' ? 14 : 3, ns.color || '#c49e78');
        if (ns.lamp) {
          var sh = ns.lamp.shade || '#fff', bs = ns.lamp.base || '#b58d63';
          // Warm ambient bedside lamp glow
          var lg = ctx.createRadialGradient(nx, 412, 4, nx, 412, 58);
          lg.addColorStop(0, 'rgba(255,236,195,0.45)'); lg.addColorStop(1, 'rgba(255,236,195,0)');
          ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(nx, 412, 58, 0, Math.PI * 2); ctx.fill();
          fillShadedRect(ctx, nx - 6, 424, 12, 20, 3, bs);
          ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(nx, 414, 14, 0, Math.PI * 2); ctx.fill();
        }
      });
    }

    // Bed (x: 325, y: 290, w: 310)
    var bx = styleId === 'contemporary' ? 335 : 325, by = 290, bw = 310;
    softShadow(ctx, bx + bw / 2, 618, 195, 22, 0.25);
    var hb = bed.hbColor || '#8e9094';
    if (bed.headboard === 'arched') {
      ctx.fillStyle = hb;
      ctx.beginPath(); ctx.moveTo(bx, by + 155); ctx.lineTo(bx, by + 55); ctx.arc(bx + bw / 2, by + 55, bw / 2, Math.PI, 0, false); ctx.lineTo(bx + bw, by + 155); ctx.closePath(); ctx.fill();
    } else if (bed.headboard === 'metal' || bed.headboard === 'spindle') {
      ctx.strokeStyle = hb; ctx.lineWidth = 7;
      ctx.strokeRect(bx, by, bw, 145);
      ctx.lineWidth = 3.5;
      for (var sp = bx + 28; sp < bx + bw; sp += 32) { ctx.beginPath(); ctx.moveTo(sp, by); ctx.lineTo(sp, by + 145); ctx.stroke(); }
    } else {
      fillShadedRect(ctx, bx, bed.headboard === 'low' ? by + 40 : by, bw, bed.headboard === 'low' ? 115 : 155, 8, hb);
      if (bed.headboard === 'channel' || bed.headboard === 'slats') {
        ctx.strokeStyle = shade(hb, -0.18); ctx.lineWidth = 2;
        for (var ch = bx + 26; ch < bx + bw - 16; ch += 28) { ctx.beginPath(); ctx.moveTo(ch, by + 6); ctx.lineTo(ch, by + 146); ctx.stroke(); }
      }
    }
    ctx.fillStyle = bed.sheet || '#d9d9d7';
    ctx.beginPath(); ctx.moveTo(bx, by + 145); ctx.lineTo(bx + bw, by + 145); ctx.lineTo(bx + bw + 32, 592); ctx.lineTo(bx - 32, 592); ctx.closePath(); ctx.fill();
    var dv = bed.duvet || '#efefed';
    ctx.fillStyle = dv;
    ctx.beginPath(); ctx.moveTo(bx - 10, by + 195); ctx.lineTo(bx + bw + 10, by + 195); ctx.lineTo(bx + bw + 34, 592); ctx.lineTo(bx - 34, 592); ctx.closePath(); ctx.fill();
    applyTextureOverlay(ctx, 'fabric', bx - 34, by + 195, bw + 68, 110, 0.3);
    if (bed.throw) {
      ctx.fillStyle = bed.throw;
      ctx.beginPath(); ctx.moveTo(bx - 24, 525); ctx.lineTo(bx + bw + 24, 525); ctx.lineTo(bx + bw + 34, 580); ctx.lineTo(bx - 34, 580); ctx.closePath(); ctx.fill();
    }
    fillShadedRect(ctx, bx - 34, 592, bw + 68, 24, 4, bed.frameColor || '#2b2b2d');
    var ps = bed.pillows || ['#fff', '#d9d9d7'];
    [bx + 28, bx + bw / 2 + 12].forEach(function (px) {
      fillShadedRect(ctx, px, by + 114, bw / 2 - 40, 44, 10, ps[0]);
      if (ps[1]) fillShadedRect(ctx, px + 14, by + 126, bw / 2 - 68, 34, 8, ps[1]);
    });

    var bench = find('bench');
    if (bench) fillShadedRect(ctx, 375, 616, 210, 24, 6, bench.color || '#ece6dc');
    var plant = find('plant'); if (plant) paintPlant(ctx, plant, 880, 540, 1.05);
  }

  function drawBathroom(ctx, state) {
    var sel = state.sel, styleId = state.style.id;
    var fix = sel.fixtures || { tub: 'oval', tubColor: '#ffffff', toilet: 'wallhung', toiletColor: '#ffffff', metal: '#1d1d1f' };
    var other = (sel.other && sel.other.items) || [];
    var find = function (t) { for (var i = 0; i < other.length; i++) if (other[i].type === t) return other[i]; return null; };

    paintShell(ctx, styleId, state.env, sel.walls);
    paintFloor(ctx, sel.floors);

    var vanity = find('vanity') || { kind: 'floating', color: '#dcc39b', top: '#ffffff', sink: 'vessel', metal: '#1d1d1f' };
    var mirror = find('mirror') || { kind: 'round', frame: '#1d1d1f' };
    var mx = 345, my = 235;
    if (mirror.kind === 'backlit') {
      var halo = ctx.createRadialGradient(mx, my, 46, mx, my, 76);
      halo.addColorStop(0, 'rgba(255,244,214,0.85)'); halo.addColorStop(1, 'rgba(255,244,214,0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(mx, my, 76, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#dde6e8';
    if (mirror.kind === 'rect') {
      ctx.fillRect(mx - 54, my - 70, 108, 140);
      ctx.strokeStyle = mirror.frame || '#1d1d1f'; ctx.lineWidth = 5; ctx.strokeRect(mx - 54, my - 70, 108, 140);
    } else if (mirror.kind === 'arch' || mirror.kind === 'pill') {
      rrect(ctx, mx - 44, my - 68, 88, 136, 44); ctx.fill();
      ctx.strokeStyle = mirror.frame || '#1d1d1f'; ctx.lineWidth = 5; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(mx, my, 58, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = mirror.frame || '#1d1d1f'; ctx.lineWidth = 5; ctx.stroke();
    }
    // Specular mirror sheen
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(mx - 20, my - 30); ctx.lineTo(mx + 14, my + 24); ctx.stroke();

    var vx = 250, vw = 190;
    fillShadedRect(ctx, vx, 368, vw, 12, 2, vanity.top || '#fff');
    if (vanity.sink === 'vessel') fillShadedRect(ctx, mx - 36, 344, 72, 24, 10, '#ffffff');
    fillShadedRect(ctx, vx + 6, 380, vw - 12, vanity.kind === 'floating' ? 76 : 132, 3, vanity.color || '#dcc39b', 'h');

    var brug = find('bathRug'); if (brug) paintRug(ctx, { kind: brug.kind || 'solid', base: brug.color || '#d9d9d7', accent: brug.accent }, 440, 622, 130, 36);

    // Toilet
    var tc = fix.toiletColor || '#ffffff';
    if (fix.toilet === 'wallhung') {
      fillShadedRect(ctx, 508, 384, 44, 24, 3, fix.metal || '#cccccc');
      fillShadedRect(ctx, 498, 425, 64, 56, 16, tc);
    } else {
      fillShadedRect(ctx, 502, 370, 56, 58, 6, tc);
      fillShadedRect(ctx, 498, 428, 64, 76, 10, tc);
    }

    // Bathtub
    var tubC = fix.tubColor || '#ffffff', tubIn = fix.inner || shade(tubC, 0.08);
    softShadow(ctx, 800, 586, 168, 24, 0.25);
    ctx.strokeStyle = fix.metal || '#1d1d1f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(656, 576); ctx.lineTo(656, 418); ctx.quadraticCurveTo(656, 396, 680, 404); ctx.stroke();

    if (fix.tub === 'rect' || fix.tub === 'alcove') {
      fillShadedRect(ctx, 650, 458, 300, 124, 12, tubC, 'h');
      fillShadedRect(ctx, 668, 468, 264, 22, 8, tubIn);
      if (fix.glass) {
        ctx.fillStyle = 'rgba(210,232,238,0.34)'; ctx.fillRect(820, 240, 130, 222);
        ctx.strokeStyle = fix.metal || '#1d1d1f'; ctx.lineWidth = 3; ctx.strokeRect(820, 240, 130, 222);
      }
    } else {
      var tg = ctx.createLinearGradient(642, 468, 958, 468);
      tg.addColorStop(0, shade(tubC, 0.05)); tg.addColorStop(0.55, tubC); tg.addColorStop(1, shade(tubC, -0.10));
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.moveTo(642, 468); ctx.quadraticCurveTo(642, 584, 718, 584); ctx.lineTo(882, 584); ctx.quadraticCurveTo(958, 584, 958, 468); ctx.closePath(); ctx.fill();
      ctx.fillStyle = tubIn; ctx.beginPath(); ctx.ellipse(800, 468, 158, 26, 0, 0, Math.PI * 2); ctx.fill();
    }

    var plant = find('plant'); if (plant) paintPlant(ctx, plant, 1005, 565, 0.9);
  }

  /* -------------------------------------------------------------------------
     PUBLIC RENDERERS
     ----------------------------------------------------------------------- */
  var offscreen = null;
  function getCanvas() {
    if (typeof document === 'undefined') return null;
    if (!offscreen) {
      offscreen = document.createElement('canvas');
      offscreen.width = 1200;
      offscreen.height = 760;
    }
    return offscreen;
  }

  function renderRoom(roomId, roomState) {
    var canvas = getCanvas();
    var resolved = resolveRoom(roomId, roomState);
    if (!canvas) return '<div class="render-wrap"></div>';
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 1200, 760);

    if (roomId === 'kitchen') drawKitchen(ctx, resolved);
    else if (roomId === 'bedroom') drawBedroom(ctx, resolved);
    else if (roomId === 'bathroom') drawBathroom(ctx, resolved);
    else drawLiving(ctx, resolved);

    // Subtle overall filmic vignette for architectural depth
    var vig = ctx.createRadialGradient(600, 380, 380, 600, 380, 760);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(20,18,14,0.14)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 1200, 760);

    var url = canvas.toDataURL('image/jpeg', 0.90);
    return '<div class="render-wrap"><img class="room-render-img" src="' + url + '" alt="' + (resolved.style.name || '') + ' ' + roomId + '"></div>';
  }

  function renderOptionPreview(styleId, roomId, catId, opt) {
    if (!opt) return '';
    if (catId === 'walls') {
      var b = opt.base || '#efefef', a = opt.accent || opt.line || opt.grout || '#c7c5bf';
      var pat = b;
      if (opt.type === 'slats') pat = 'repeating-linear-gradient(90deg, ' + b + ' 0 9px, ' + a + ' 9px 14px)';
      else if (opt.type === 'stripes') pat = 'repeating-linear-gradient(90deg, ' + b + ' 0 18px, ' + a + ' 18px 36px)';
      else if (opt.type === 'shiplap') pat = 'repeating-linear-gradient(180deg, ' + b + ' 0 14px, ' + a + ' 14px 16px)';
      else if (opt.type === 'tile' || opt.type === 'zellige') pat = 'repeating-linear-gradient(0deg, transparent 0 18px, ' + a + ' 18px 20px), repeating-linear-gradient(90deg, transparent 0 28px, ' + a + ' 28px 30px), ' + b;
      else if (opt.type === 'molding') pat = 'linear-gradient(135deg, ' + b + ', ' + a + ')';
      else if (opt.type === 'wainscot') pat = 'linear-gradient(180deg, ' + b + ' 0 55%, ' + a + ' 55% 100%)';
      else if (opt.type === 'marble') pat = 'linear-gradient(130deg, ' + b + ' 20%, ' + a + ' 48%, ' + b + ' 80%)';
      else if (opt.type === 'concrete' || opt.type === 'plaster') pat = 'radial-gradient(circle at 30% 30%, ' + a + ', ' + b + ')';
      return '<div class="swatch-preview" style="background:' + pat + ';"></div>';
    }
    if (catId === 'floors') {
      var fb = opt.base || '#cbb392', fa = opt.grout || opt.accent || opt.vein || '#927b60', fpat = fb;
      if (opt.type === 'planks') fpat = 'repeating-linear-gradient(90deg, ' + fb + ' 0 18px, ' + fa + ' 18px 20px)';
      else if (opt.type === 'herringbone') fpat = 'repeating-linear-gradient(45deg, ' + fb + ' 0 12px, ' + fa + ' 12px 14px)';
      else if (opt.type === 'hex') fpat = 'radial-gradient(circle, ' + fb + ' 48%, ' + fa + ' 52%) 0 0 / 16px 16px';
      else if (opt.type === 'terrazzo') {
        var ch = opt.chips || [fa, '#ffffff'];
        fpat = 'radial-gradient(circle at 30% 35%, ' + ch[0] + ' 2.5px, transparent 3px) 0 0 / 18px 18px, ' + fb;
      } else if (opt.type === 'tile' || opt.type === 'marble-tile' || opt.type === 'stone') {
        fpat = 'repeating-linear-gradient(0deg, transparent 0 24px, ' + fa + ' 24px 26px), repeating-linear-gradient(90deg, transparent 0 36px, ' + fa + ' 36px 38px), ' + fb;
      }
      return '<div class="swatch-preview swatch-floor" style="background:' + fpat + ';"></div>';
    }
    var primary = opt.fabric || opt.color || opt.hbColor || opt.tubColor || opt.top || '#d4a373';
    var secondary = opt.frame || opt.counter || opt.duvet || opt.chairColor || opt.metal || '#f4f2ed';
    var accent = (opt.pillows && opt.pillows[0]) || opt.throw || opt.handleColor || opt.seatColor || opt.inner || secondary;
    if (opt.items && opt.items.length) {
      var cols = opt.items.slice(0, 3).map(function (it) {
        return it.base || it.top || it.color || it.fabric || it.shade || (it.colors && it.colors[0]) || '#d4a373';
      });
      primary = cols[0] || primary; secondary = cols[1] || secondary; accent = cols[2] || accent;
    }
    return '<div class="swatch-preview swatch-palette">' +
      '<span class="swatch-half" style="background:' + primary + '"></span>' +
      '<span class="swatch-quarter" style="background:' + secondary + '"></span>' +
      '<span class="swatch-quarter" style="background:' + accent + '"></span>' +
      '</div>';
  }

  Macha.Renderer = {
    renderRoom: renderRoom,
    renderOptionPreview: renderOptionPreview,
    getFinishes: getFinishes
  };
})(window);
