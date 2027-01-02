// Catalogue designs. A leaf is a string of flags: c check, s shutter below, d door, p solid panel, x wall.
const winDesigns = (() => {
  const c = (...n) => ({ c: n.map(x => Array.isArray(x) ? x : [1, x]) }), r = (...n) => ({ r: n.map(x => Array.isArray(x) ? x : [1, x]) }), T = (a = '', b = '') => r([.3, a], [.7, b]), B = r([.85, ''], [.15, 'x']);
  const two = c('', '');
  return {
    ARC100: '', ARC101: T(), ARC102: r('', '', ''), ARC103: 'c', ARC104: r([.7, 'c'], [.3, 'c']), ARC105: 's', ARC106: T('', 's'), ARC107: T('c', 'cs'),
    ARC200: two, ARC201: c('', T()), ARC202: T('', two), ARC203: c(T(), T()), ARC204: c('c', 'c'), ARC205: c('s', 's'), ARC206: c('cs', 'cs'), ARC207: c('s', T()),
    ARC300: c('', '', ''), ARC301: c('', T(), ''), ARC302: c(T(), '', T()), ARC303: c(T(), T(), T()), ARC304: c('c', 'c', 'c'), ARC305: c('s', 's', 's'), ARC306: c('s', T('', 's'), 's'),
    ARC400: c('', '', '', ''), ARC401: c('', [2, T('', two)], ''), ARC402: c(T(), '', '', T()), ARC403: c(T(), T(), T(), T()), ARC404: c('s', T(), T(), 's'), ARC405: c('cs', 'cs', 'cs', 'cs'),
    ARC500: c([1.7, T()], ''), ARC501: c('', [2, T('', two)]), ARC502: c('', [2, T(two, '')], ''), ARC503: c('s', [2, ''], 's'), ARC504: c('s', [2, T()], 's'),
    ARC600: c([.34, B], [.66, 'd']), ARC601: c([.25, B], [.5, 'd'], [.25, B]), ARC602: c([.34, ''], [.66, 'd']), ARC603: c([.27, ''], [.23, 'd'], [.23, 'd'], [.27, '']),
    ARC505: c('', [2.6, ''], ''), ARC506: c(r('', '', ''), [2.8, r('', '', '')]), ARC604: c([.27, B], [.27, B], [.23, 'd'], [.23, 'd']),
    ARC700: c('', '', ''), ARC800: c('', '', ''), ARC801: c('s', 's', 's', 's', 's', 's'), ARC900: c('', '', ''), ARC901: r([.65, c('', '')], [.35, ''])
  };
})();
// does a design contain check bars (c), shutters (s) or a partition (r)
const winHas = (d, f) => { const go = n => typeof n === 'string' ? n.includes(f) : (f === 'r' && !!n.r && !n.r.some(e => e[1] === 'x')) || (n.c || n.r).some(e => go(e[1])); return d in winDesigns && go(winDesigns[d]); };
// how many partition bars a design has: one for each extra part a panel is divided into, top to bottom
const winPartitions = d => { const go = n => typeof n === 'string' ? 0 : (n.r && !n.r.some(e => e[1] === 'x') ? n.r.length - 1 : 0) + (n.c || n.r).reduce((s, e) => s + go(e[1]), 0); return d in winDesigns ? go(winDesigns[d]) : 0; };
// front, dark side, light top
// shades measured from the ARCHSTAR brochure: front, dark side, light top
const winCols = {
  pf: { 'White': ['#f7f8f8', '#c3c9ca', '#ffffff'], 'Black': ['#222426', '#0b0c0d', '#53585b'], 'RAL Gray': ['#8b969c', '#646d72', '#aab3b8'], 'Coffee': ['#503424', '#332016', '#735241'], 'Rock Gray': ['#91897c', '#6a6459', '#ada599'] },
  wood: { 'ARC 20': ['#890806', '#6c0303', '#aa110d'], 'ARC 77': ['#995318', '#733018', '#ba7117'], 'ARC 45': ['#4c140b', '#2c0b07', '#8c230d'], 'ARC 10': ['#7f310a', '#411004', '#b55c11'], 'ARC 21 Glossy': ['#702505', '#4a1805', '#9f3b04'], 'ARC 40': ['#8e1a0d', '#560906', '#cc4915'], 'ARC 23': ['#7b3e1c', '#5b2d16', '#a65721'] }
};
// Catalogue drawings (cat.js), recoloured when another colour is chosen
const catImg = {}, catTint = {}, catReady = Promise.all(Object.entries(typeof CAT === 'undefined' ? {} : CAT).map(([k, v]) => new Promise(ok => { const i = new Image(); i.onload = () => { catImg[k] = i; ok(); }; i.onerror = ok; i.src = v; })));
// the catalogue drawing to start from, or '' when the item has none; features are drawn over it
function catKey(l) {
  const has = re => (l.ad || []).some(a => re.test(a.n)), d = l.d || '';
  if (d) return d;
  if (l.fr) return '';
  if (l.k === 'm' && !/arch|sliding/i.test(l.n)) return (l.c || 1) > 1 ? 'ARC603' : 'ARC600';
  if (l.k !== 'w' || /sliding/i.test(l.n)) return '';
  const chk = has(/check/i), shu = has(/louver|shutter/i), par = has(/partition/i), c = l.c || 1, r = l.rw || 1;
  if (/corner|bay/i.test(l.n)) return c === 3 && r === 1 && !has(/check|louver|shutter|partition|patta|tube|h[- ]?type|square rod|manjari|mesh|glass|slid/i) ? (/bay/i.test(l.n) ? 'BAY' : 'CORNER') : '';
  const M = { '': [100, 200, 300, 400], r: [101, 203, 303, 403], 3: [102], c: [103, 204, 304], s: [105, 205, 305], rs: [106], rcs: [107], cs: [0, 206, 0, 405] };
  const b = r === 3 ? '3' : r === 2 || par ? 'r' : '';
  for (const f of [b + (chk ? 'c' : '') + (shu ? 's' : ''), b + (shu ? 's' : ''), b]) { const m = M[f]; if (m && m[c - 1]) return 'ARC' + m[c - 1]; if (m && m[0]) return 'JOIN' + m[0] + '_' + c; }
  return '';
}
const catHole = {};
function catJoin(k) {
  const [b, n] = k.slice(4).split('_').map(Number), im = catImg['ARC' + b]; if (!im) return;
  const w = im.width, h = im.height, f = Math.round(w * .105), s = w - f, c = document.createElement('canvas'); c.width = s * n + f; c.height = h;
  const x = c.getContext('2d'), H = []; for (let i = 0; i < n; i++) { x.drawImage(im, i * s, 0); for (const o of CATO['ARC' + b]) H.push([(o[0] * w + i * s) / c.width, o[1], o[2] * w / c.width, o[3]]); }
  const g = Math.round(w * .2); // one unbroken rail over the joints
  for (const y of [0, h - f + 1]) x.drawImage(im, g, y, w - 2 * g, f - 1, f, y, c.width - 2 * f, f - 1);
  catHole[k] = H; return catImg[k] = c;
}
// bars of the six check types, as fractions of a pane: [x,y,w,h], w or h 0 = a line
const winCheck = (() => { const hz = (...y) => y.map(v => [0, v, 1, 0]), vt = (x, y = 0, h = 1) => [x, y, 0, h];
  return { C1: hz(.25, .5, .75), C2: hz(.14, .27, .73, .86), C3: [...hz(.16, .84), vt(.5)], C4: [...hz(.14, .25, .75, .85), vt(.5, 0, .14), vt(.5, .25, .5), vt(.5, .85, .15)], C5: [...hz(.25, .5, .75), vt(.5)], C6: [...hz(.16, .84), vt(1 / 3, 0, .16), vt(2 / 3, 0, .16), vt(1 / 3, .84, .16), vt(2 / 3, .84, .16)] }; })();
const winParts = l => [[/friction|i ?max/i, 'stay', 'Friction Stay', '/ I Max'], [/latch/i, 'latch', 'Auto Latch', '']].filter(p => (l.ad || []).some(a => p[0].test(a.n)));

// brochure textures, mirrored tiles so that the joins do not show
const texPx = {}, texReady = Promise.all(Object.entries(typeof TEX === 'undefined' ? {} : TEX).map(([n, v]) => new Promise(ok => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); texPx[n] = x.getImageData(0, 0, i.width, i.height); catTintClear(); ok(); }; i.onerror = ok; i.src = v; })));
function catTintClear() { for (const k in catTint) delete catTint[k]; }
const texName = n => { const C = winCols.wood[n]; return C && Object.keys(texPx).find(k => winCols.wood[k] === C); };
const mirror = (v, n) => { v %= 2 * n; return v < n ? v : 2 * n - 1 - v; };
// true where the piece of frame under a pixel runs sideways, so the grain can run with it
function lying(m, iw, ih) {
  const H = new Uint16Array(iw * ih), V = new Uint16Array(iw * ih);
  for (let y = 0; y < ih; y++) for (let x = 0, s = 0; x <= iw; x++) if (x === iw || !m[y * iw + x]) { for (let i = s; i < x; i++) H[y * iw + i] = x - s; s = x + 1; }
  for (let x = 0; x < iw; x++) for (let y = 0, s = 0; y <= ih; y++) if (y === ih || !m[y * iw + x]) { for (let i = s; i < y; i++) V[i * iw + x] = y - s; s = y + 1; }
  return H.map((h, i) => h > V[i] ? 1 : 0);
}

// returns false when there is no catalogue drawing, else the points where the fittings sit
function catPic(X, l, W, H) {
  const k = catKey(l); let im = catImg[k] || (k[0] === 'J' && catJoin(k)); if (!im) return false;
  const has = re => (l.ad || []).some(a => re.test(a.n)), C = winCols.wood[l.col] || winCols.pf[l.col], iw = im.width, ih = im.height, BR = C || ['#9a5426', '#5a2c10', '#bf7a46'];
  if (C) {
    const id = k + l.col + C[0], plain = !winCols.wood[l.col];
    if (!catTint[id]) {
      const c = document.createElement('canvas'); c.width = iw; c.height = ih; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const D = x.getImageData(0, 0, iw, ih), p = D.data, rgb = C.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
      const T = !plain && texPx[texName(l.col)], dim = plain && rgb[0][0] * .3 + rgb[0][1] * .59 + rgb[0][2] * .11 < 60;
      let flat = null;
      if (T) { const m = new Uint8Array(iw * ih); for (let i = 0; i < m.length; i++) m[i] = p[i * 4] - p[i * 4 + 2] > 16 && p[i * 4] > 55 ? 1 : 0; flat = lying(m, iw, ih); }
      for (let i = 0; i < p.length; i += 4) {
        const s = Math.max(0, Math.min(1, plain ? (p[i] - p[i + 2] - 3) / 12 : (p[i] - p[i + 2] - 8) / 40)); if (!s) continue;
        let v = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 98;
        const edge = v < .74;
        if (T) {
          const n = i / 4, px = n % iw, py = (n - px) / iw, tx = flat[n] ? py : px, ty = flat[n] ? px : py, o = 4 * (mirror(ty, T.height) * T.width + mirror(tx, T.width)), k = edge ? .4 : 1 + (v - 1) * .15;
          for (let j = 0; j < 3; j++) p[i + j] += (T.data[o + j] * k - p[i + j]) * s;
          continue;
        }
        // a solid colour is flat: the grain of the catalogue drawing is levelled out, its outlines stay
        if (plain) v = edge ? (dim ? 1.7 : .68) : 1;
        for (let j = 0; j < 3; j++) { const t = v < 1 ? rgb[0][j] * v : rgb[0][j] + (rgb[2][j] - rgb[0][j]) * Math.min(1, (v - 1) * 2); p[i + j] += (t - p[i + j]) * s; }
      }
      x.putImageData(D, 0, 0); catTint[id] = c;
    }
    im = catTint[id];
  }
  const flat = !/^(BAY|CORNER|ARC505|ARC700|ARC800|ARC801|ARC900)$/.test(k), st = flat ? Math.max(k[0] === 'J' ? .5 : .75, Math.min(1.35, (l.w || 1) / (l.h || 1) / (iw / ih))) : 1;
  const step = /ARC60[01]/.test(k), man = has(/manjari/i) && flat, q = Math.min((W - 70) / (iw * st), (H - 52) / ih);
  const w0 = iw * st * q, h0 = ih * q, x0 = (W - w0) / 2 + 14, y0 = (H - h0) / 2 - 12, rg = man && !step ? Math.max(7, Math.min(w0, h0) * .06) : 0;
  const x = x0 + rg, y = y0 + rg, w = w0 - 2 * rg, h = h0 - 2 * rg, line = 'rgba(0,0,0,.75)';
  X.imageSmoothingQuality = 'high';
  if (rg) for (let i = 0; i < 3; i++) { // Manjari: stepped moulding round the frame
    const a = rg * i / 3, e = rg / 3, X0 = x0 + a, Y0 = y0 + a, X1 = x0 + w0 - a, Y1 = y0 + h0 - a;
    [[[X0, Y0], [X1, Y0], [X1 - e, Y0 + e], [X0 + e, Y0 + e], 2], [[X0, Y0], [X0 + e, Y0 + e], [X0 + e, Y1 - e], [X0, Y1], 0], [[X1, Y0], [X1, Y1], [X1 - e, Y1 - e], [X1 - e, Y0 + e], 0], [[X0, Y1], [X0 + e, Y1 - e], [X1 - e, Y1 - e], [X1, Y1], 1]].forEach(p => {
      X.beginPath(); p.slice(0, 4).forEach(([a, b], j) => j ? X.lineTo(a, b) : X.moveTo(a, b)); X.closePath(); X.fillStyle = BR[p[4]]; X.fill(); X.strokeStyle = line; X.lineWidth = .8; X.stroke();
    });
  }
  X.drawImage(im, x, y, w, h);
  const pts = {};
  if (flat) {
    const base = k[0] === 'J' ? 'ARC' + k.slice(4, 7) : k, baseC = winHas(base, 'c');
    let O = (catHole[k] || CATO[k] || []).map(o => ({ x: x + o[0] * w, y: y + o[1] * h, w: o[2] * w, h: o[3] * h, f: o[3], b: o[1] + o[3] }));
    const mm = v => v / h * (l.h || 1) * { mm: 1, cm: 10, inch: 25.4, feet: 304.8 }[l.u], sw = Math.max(4, h * .035);
    const rail = (a, b, c, d) => { const g = X.createLinearGradient(0, b, 0, b + d); g.addColorStop(0, BR[2]); g.addColorStop(.35, BR[0]); g.addColorStop(1, BR[1]); X.fillStyle = g; X.fillRect(a, b, c, d); X.strokeStyle = line; X.lineWidth = .7; X.strokeRect(a, b, c, d); };
    if (has(/partition/i) && !winHas(base, 'r')) O = O.flatMap(o => { if (o.f < .6) return [o]; const t = o.h * .3; rail(o.x, o.y + t, o.w, sw); return [{ ...o, h: t, b: 0, f: .3 }, { ...o, y: o.y + t + sw, h: o.h - t - sw, f: .6 }]; });
    if (has(/louver|shutter/i) && !winHas(base, 's')) for (const o of O) if (o.b > .8) { // shutter panel in the lower part
      const p = o.h * (o.f > .4 ? .38 : .5), t = o.y + o.h - p; rail(o.x, t, o.w, sw); X.fillStyle = BR[1]; X.fillRect(o.x, t + sw, o.w, p - sw); const n = Math.max(4, Math.round((p - sw) / 3.4)), e = (p - sw) / n;
      for (let i = 0; i < n; i++) { X.fillStyle = BR[0]; X.fillRect(o.x, t + sw + i * e, o.w, e * .6); X.fillStyle = BR[2]; X.fillRect(o.x, t + sw + i * e, o.w, e * .18); } o.h -= p;
    }
    const G = has(/tube/i) ? 'tube' : has(/patta/i) ? 'patta' : has(/\bh[- ]?type/i) ? 'h' : has(/square rod/i) ? 'rod' : '', want = has(/check/i) || winHas(l.d, 'c'), ck = l.ck || 'C5';
    const gl = has(/^glass/i), mesh = has(/mesh/i), redo = G || gl || (want && (!baseC || ck !== 'C5')) || (baseC && mesh);
    O.forEach((o, i) => {
      const bar = (a, b, c, d, col, ed) => { X.fillStyle = col; X.fillRect(a, b, c, d); if (ed) { X.strokeStyle = ed; X.lineWidth = .6; X.strokeRect(a, b, c, d); } };
      const silver = (a, b, c, d) => { const v = d > c, g = v ? X.createLinearGradient(a, 0, a + c, 0) : X.createLinearGradient(0, b, 0, b + d); g.addColorStop(0, '#8b979c'); g.addColorStop(.35, '#ffffff'); g.addColorStop(.6, '#c3ccd0'); g.addColorStop(1, '#5f6b70'); X.fillStyle = g; X.fillRect(a, b, c, d); };
      if (redo) {
        X.fillStyle = '#fff'; X.fillRect(o.x, o.y, o.w, o.h);
        const n = Math.max(2, Math.round(mm(o.h) / 125)), u = o.h / n;
        if (G === 'patta' || G === 'h') {
          const up = Math.max(2, h * (G === 'h' ? .011 : .02)), t = Math.max(2, h * .011), a = o.x + o.w * .24, b = o.x + o.w * .76, m = Math.max(2, Math.round(mm(o.h) / 105));
          for (const v of [a, b]) bar(v - up / 2, o.y, up, o.h, '#2f3739');
          for (let j = 1; j < m; j++) { const v = o.y + o.h * j / m - t / 2; j % 2 ? bar(o.x, v, o.w, t, '#2f3739') : bar(a, v, b - a, t, '#2f3739'); }
        } else for (let j = 1; j < n; j++) { const b = o.y + u * j; G === 'tube' ? silver(o.x, b - Math.max(2, h * .011), o.w, Math.max(4, h * .022)) : G === 'rod' ? bar(o.x, b - 1.3, o.w, Math.max(2.6, h * .012), '#2f3739') : bar(o.x, b - 1, o.w, Math.max(2, h * .011), '#cfcfcf', '#8a8a8a'); }
      }
      if (gl) { const g = X.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h); g.addColorStop(0, 'rgba(190,226,238,.62)'); g.addColorStop(1, 'rgba(110,170,192,.62)'); X.fillStyle = g; X.fillRect(o.x, o.y, o.w, o.h); X.save(); X.beginPath(); X.rect(o.x, o.y, o.w, o.h); X.clip(); X.fillStyle = 'rgba(255,255,255,.5)'; X.beginPath(); X.moveTo(o.x, o.y + o.h * .5); X.lineTo(o.x + o.w * .6, o.y); X.lineTo(o.x + o.w * .85, o.y); X.lineTo(o.x, o.y + o.h * .72); X.fill(); X.restore(); }
      if (mesh) { X.fillStyle = 'rgba(70,78,80,.22)'; X.fillRect(o.x, o.y, o.w, o.h); X.strokeStyle = 'rgba(35,42,44,.6)'; X.lineWidth = .45; X.beginPath(); for (let a = 2.6; a < o.w; a += 2.6) { X.moveTo(o.x + a, o.y); X.lineTo(o.x + a, o.y + o.h); } for (let a = 2.6; a < o.h; a += 2.6) { X.moveTo(o.x, o.y + a); X.lineTo(o.x + o.w, o.y + a); } X.stroke(); }
      if (want && (redo || !baseC)) { const p = Math.max(2.4, h * .013); for (const [a, b, c, d] of winCheck[ck] || winCheck.C5) c ? bar(o.x, o.y + o.h * b - p / 2, o.w, p, BR[0], line) : bar(o.x + o.w * a - p / 2, o.y + o.h * b, p, o.h * d, BR[0], line); }
      if (redo) { X.strokeStyle = line; X.lineWidth = .8; X.strokeRect(o.x, o.y, o.w, o.h); }
      if (man && step) { X.strokeStyle = line; X.lineWidth = .8; for (const g of [2, 4.5, 7]) X.strokeRect(o.x - g, o.y - g, o.w + 2 * g, o.h + 2 * g); }
      if ((has(/double side slid/i) && i < 2) || (has(/single side slid/i) && !i)) { const cx = o.x + o.w / 2, cy = o.y + o.h * .8, d = o.w * .34; X.strokeStyle = '#fff'; X.lineWidth = 5; for (let j = 0; j < 2; j++) { X.beginPath(); X.moveTo(cx - d, cy); X.lineTo(cx + d, cy); for (const s of [-1, 1]) { X.moveTo(cx + s * (d - 5), cy - 4); X.lineTo(cx + s * d, cy); X.lineTo(cx + s * (d - 5), cy + 4); } X.stroke(); X.strokeStyle = '#c4201a'; X.lineWidth = 2; } }
      if (has(/friction|i ?max/i)) { // stay hinge along the top and bottom rail of each shutter
        const t = Math.max(3, h * .016), L = Math.min(o.w * .7, h * .22);
        for (const s of [1, -1]) {
          const b = s > 0 ? o.y - t * 1.1 : o.y + o.h + t * .1, e = b + t / 2;
          X.lineCap = 'round'; for (const [c, v] of [['#4e595d', t * .95], ['#eef2f3', t * .55]]) { X.strokeStyle = c; X.lineWidth = v; X.beginPath(); X.moveTo(o.x + L * .3, e); X.lineTo(o.x + L * .62, e + s * L * .3); X.lineTo(o.x + L * .95, e); X.stroke(); } X.lineCap = 'butt';
          silver(o.x, b, L, t); X.strokeStyle = '#3f494c'; X.lineWidth = .6; X.strokeRect(o.x, b, L, t); X.fillStyle = '#3f494c'; for (const f of [.1, .3, .95]) { X.beginPath(); X.arc(o.x + L * f, e, Math.max(.8, t * .2), 0, 7); X.fill(); }
        }
        pts.stay = [o.x + L * .8, o.y];
      }
      if (has(/latch/i) && (o.f > .3 || O.length < 2)) { const s = Math.max(5, h * .03), a = o.x + o.w + s * .15, b = o.y + o.h * .5; bar(a, b - s, s * .9, s * 2, '#a98436', '#4c390f'); bar(a - s * .9, b - s * .28, s * 1.7, s * .56, '#d2ad58', '#4c390f'); pts.latch = [a, b]; }
    });
  }
  winDims(X, l, x0, y0, w0, h0);
  return pts;
}
function winDims(X, l, x0, y0, w0, h0) {
  X.strokeStyle = '#c4201a'; X.lineWidth = 1.5; X.beginPath();
  for (const [a, b, c, d] of [[x0, y0 + h0 + 11, x0 + w0, y0 + h0 + 11], [x0, y0 + h0 + 7, x0, y0 + h0 + 15], [x0 + w0, y0 + h0 + 7, x0 + w0, y0 + h0 + 15], [x0 - 11, y0, x0 - 11, y0 + h0], [x0 - 15, y0, x0 - 7, y0], [x0 - 15, y0 + h0, x0 - 7, y0 + h0]]) { X.moveTo(a, b); X.lineTo(c, d); } X.stroke();
  X.fillStyle = '#10292b'; X.font = '600 13px Inter,sans-serif'; X.textAlign = 'center'; X.fillText(l.w + ' ' + l.u, x0 + w0 / 2, y0 + h0 + 28);
  X.save(); X.translate(x0 - 19, y0 + h0 / 2); X.rotate(-Math.PI / 2); X.fillText(l.h + ' ' + l.u, 0, 0); X.restore();
}
// Flat catalogue-style drawing for doors, ventilators and anything without a catalogue picture.
function winFlat(X, l, W, H) {
  const has = re => (l.ad || []).some(a => re.test(a.n)), BR = winCols.wood[l.col] || winCols.pf[l.col] || ['#9a4a22', '#5a2c10', '#bf7a46'], line = 'rgba(0,0,0,.75)';
  const MM = { mm: 1, cm: 10, inch: 25.4, feet: 304.8 }, vent = l.k === 'v', door = 'dgsf'.includes(l.k), arch = l.k === 'a';
  const ar = Math.max(.3, Math.min(3, (l.w || 1) / (l.h || 1))), q = Math.min((W - 70) / ar, H - 52);
  const w0 = ar * q, h0 = q, x0 = (W - w0) / 2 + 14, y0 = (H - h0) / 2 - 12, f = Math.max(5, Math.min(w0, h0) * .055);
  const box = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(x, y, w, h); X.strokeStyle = line; X.lineWidth = .8; X.strokeRect(x, y, w, h); };
  const seg = (a, b, c, d) => { X.beginPath(); X.moveTo(a, b); X.lineTo(c, d); X.strokeStyle = line; X.lineWidth = .8; X.stroke(); };
  const frame = (x, y, w, h, t) => { box(x, y, w, h, BR[0]); seg(x, y, x + t, y + t); seg(x + w, y, x + w - t, y + t); seg(x, y + h, x + t, y + h - t); seg(x + w, y + h, x + w - t, y + h - t); };
  const bars = (x, y, w, h) => { const mm = h / h0 * (l.h || 1) * MM[l.u], n = Math.max(2, Math.min(18, Math.round(mm / 125))), thick = has(/tube|patta/i) ? .03 : .013; for (let i = 1; i < n; i++) { const t = Math.max(2, h0 * thick); box(x, y + h * i / n - t / 2, w, t, '#cfd3d5'); } };
  const louvre = (x, y, w, h) => { X.fillStyle = BR[1]; X.fillRect(x, y, w, h); const n = Math.max(3, Math.round(h / Math.max(7, h0 * .045))), e = h / n; for (let i = 0; i < n; i++) { box(x, y + i * e, w, e * .65, BR[0]); X.fillStyle = BR[2]; X.fillRect(x, y + i * e, w, e * .18); } };
  const pane = (x, y, w, h) => {
    X.fillStyle = '#fff'; X.fillRect(x, y, w, h);
    if (has(/^glass/i) || l.fr || /sliding/i.test(l.n)) { const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#e2f1f6'); g.addColorStop(1, '#a9cfdc'); X.fillStyle = g; X.fillRect(x, y, w, h); }
    if (has(/mesh/i)) { X.strokeStyle = 'rgba(35,42,44,.45)'; X.lineWidth = .45; X.beginPath(); for (let a = 3; a < w; a += 3) { X.moveTo(x + a, y); X.lineTo(x + a, y + h); } for (let a = 3; a < h; a += 3) { X.moveTo(x, y + a); X.lineTo(x + w, y + a); } X.stroke(); }
    const shut = has(/louver|shutter/i) ? h * .36 : 0;
    if (l.ck || has(/check/i)) { const p = Math.max(2.4, h0 * .013); for (const [a, b, c, d] of winCheck[l.ck] || winCheck.C5) c ? box(x, y + (h - shut) * b - p / 2, w, p, BR[0]) : box(x + w * a - p / 2, y + (h - shut) * b, p, (h - shut) * d, BR[0]); }
    else if (!l.fr || has(/rod|tube|patta/i)) bars(x, y, w, h - shut);
    if (shut) louvre(x, y + h - shut, w, shut);
    X.strokeStyle = line; X.lineWidth = .8; X.strokeRect(x, y, w, h);
  };
  X.save();
  if (arch) { const r = Math.min(h0 * .3, w0 / 2); X.beginPath(); X.moveTo(x0, y0 + h0); X.lineTo(x0, y0 + r); X.ellipse(x0 + w0 / 2, y0 + r, w0 / 2, r, 0, Math.PI, 2 * Math.PI); X.lineTo(x0 + w0, y0 + h0); X.closePath(); X.clip(); }
  frame(x0, y0, w0, h0, f);
  const ix = x0 + f, iy = y0 + f, iw = w0 - 2 * f, ih = h0 - 2 * f;
  const glassFill = (x, y, w, h) => { const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#e6f2f6'); g.addColorStop(1, '#b7d3dd'); box(x, y, w, h, g); };
  const rod = '#22282a', th = Math.max(1.6, h0 * .008);
  const grid = (x, y, w, h, cols, rows) => { X.fillStyle = rod; for (let i = 1; i < cols; i++) X.fillRect(x + w * i / cols - th / 2, y, th, h); for (let j = 1; j < rows; j++) X.fillRect(x, y + h * j / rows - th / 2, w, th); };
  // glass squares divided by the frame itself, as on a French door
  const lights = (x, y, w, h, s, cols, rows) => { const m = s * .45, cw = (w - (cols - 1) * m) / cols, rh = (h - (rows - 1) * m) / rows; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) glassFill(x + i * (cw + m), y + j * (rh + m), cw, rh); };
  const leaf = (x, y, w, h, s, cols, rows) => { frame(x, y, w, h, s); lights(x + s, y + s, w - 2 * s, h - 2 * s, s, cols, rows); };
  const handle = (x, right, w, s) => { const hx = right ? x + w - s * .55 : x + s * .55, hy = iy + ih * .52, d = right ? -1 : 1; box(hx - 2.5, hy - s * .9, 5, s * 1.8, '#c9d1d4'); box(Math.min(hx, hx + d * s * 1.4), hy - 2, s * 1.4, 4, '#eef2f3'); };
  if (vent) { // opening shutter with a square grill; exhaust and louvres add a column on the right
    const fan = has(/exhaust|exaust|\bfan\b/i), lou = has(/louver|louvre/i), cw = fan || lou ? iw * .3 : 0, sw = iw - cw, s = f * 1.25;
    frame(ix, iy, sw, ih, s); glassFill(ix + s, iy + s, sw - 2 * s, ih - 2 * s); grid(ix + s, iy + s, sw - 2 * s, ih - 2 * s, 3, 5);
    if (cw) {
      const x = ix + sw + f * .6, w = cw - f * .6, fh = fan ? Math.min(w, ih * .5) : 0;
      box(ix + sw, iy, f * .6, ih, BR[0]);
      if (fan) {
        box(x, iy, w, fh, BR[1]);
        const d = Math.min(w, fh) - 6, cx = x + w / 2, cy = iy + fh / 2, r = d / 2 * .82;
        box(cx - d / 2, cy - d / 2, d, d, '#eef0ef');
        X.beginPath(); X.arc(cx, cy, r, 0, 7); X.fillStyle = '#9aa3a6'; X.fill(); X.strokeStyle = line; X.stroke();
        for (let i = 0; i < 7; i++) { const t = i * Math.PI * 2 / 7; X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r * .9, t, t + .55); X.closePath(); X.fillStyle = '#fff'; X.fill(); X.stroke(); }
        X.beginPath(); X.arc(cx, cy, r * .3, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke();
      }
      const y = iy + fh, h = ih - fh; // below the fan: louvres if chosen, else a plain panel
      if (h > 4) lou ? louvre(x, y, w, h) : box(x, y, w, h, BR[0]);
    }
  } else if (l.fr && l.k === 'm') { // French door between two windows, each window in two parts
    const side = iw * .2, mid = (iw - 2 * side) / 2, s = f * .8;
    for (const x of [ix, ix + iw - side]) { leaf(x, iy, side, ih / 2, s, 2, 4); leaf(x, iy + ih / 2, side, ih / 2, s, 2, 4); }
    for (let i = 0; i < 2; i++) { const x = ix + side + i * mid; leaf(x, iy, mid, ih, f, 2, 6); handle(x, !i, mid, f); }
  } else if (l.fr) {
    const n = Math.max(1, l.c || 2), lw = iw / n;
    for (let i = 0; i < n; i++) { leaf(ix + i * lw, iy, lw, ih, f * 1.15, 2, 6); if (n === 1 || i < 2) handle(ix + i * lw, n === 1 || !i, lw, f * 1.15); }
  } else if (l.k === 'g' && !l.ck && !has(/check|louver|shutter|partition/i)) { // grill door: closely spaced black bars
    const n = Math.max(1, l.c || 1), lw = iw / n, s = f * 1.3, mm = (l.h || 1) * MM[l.u];
    for (let i = 0; i < n; i++) { const x = ix + i * lw, gw = lw - 2 * s, gh = ih - 2 * s; frame(x, iy, lw, ih, s); glassFill(x + s, iy + s, gw, gh); grid(x + s, iy + s, gw, gh, 1, Math.max(6, Math.min(19, Math.round(mm / 110)))); if (n === 1 || i < 2) handle(x, n === 1 || !i, lw, s); }
  } else {
    const n = Math.max(1, Math.min(6, l.c || 1)), lw = iw / n, rows = Math.max(1, Math.min(3, l.rw || 1)), s = f * (door ? 1.15 : .8);
    for (let i = 0; i < n; i++) {
      const x = ix + i * lw; frame(x, iy, lw, ih, s);
      const gx = x + s, gw = lw - 2 * s, gy = iy + s, gh = ih - 2 * s - (door ? s * .6 : 0);
      if (l.k === 's') { box(gx, gy, gw, gh, BR[0]); for (const [a, b] of [[.06, .38], [.5, .44]]) { box(gx + gw * .14, gy + gh * a, gw * .72, gh * b, BR[2]); box(gx + gw * .14 + 4, gy + gh * a + 4, gw * .72 - 8, gh * b - 8, BR[0]); } }
      else if (has(/partition/i) || rows > 1) { const m = rows > 1 ? rows : 2, each = (gh - (m - 1) * s) / m; let y = gy; for (let j = 0; j < m; j++) { const e = m === 2 && rows < 2 ? (gh - s) * (j ? .7 : .3) : each; pane(gx, y, gw, e); y += e + s; } }
      else pane(gx, gy, gw, gh);
      if (door && (n === 1 || i < 2)) { const right = n === 1 || i === 0, hx = right ? x + lw - s * .55 : x + s * .55, hy = iy + ih * .52, d = right ? -1 : 1; box(hx - 2.5, hy - s * .9, 5, s * 1.8, '#c9d1d4'); box(Math.min(hx, hx + d * s * 1.4), hy - 2, s * 1.4, 4, '#eef2f3'); }
    }
  }
  X.restore();
  winDims(X, l, x0, y0, w0, h0);
}
// photos of the chosen fittings beside the drawing, with a line to their place
function winPic(X, l, W, H) {
  const P = winParts(l).filter(p => catImg[p[1]]), S = P.length ? 82 : 0, pts = catPic(X, l, W - S, H) || (winFlat(X, l, W - S, H), {});
  P.forEach((p, i) => {
    const im = catImg[p[1]], z = 58, cx = W - 44, cy = Math.min(H * .28, 70) + i * 100, q = Math.min(z / im.width, z / im.height) * .86, t = pts[p[1]];
    if (t) { X.strokeStyle = '#c4201a'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(t[0], t[1]); X.lineTo(cx - z / 2, cy); X.stroke(); X.fillStyle = '#c4201a'; X.beginPath(); X.arc(t[0], t[1], 2.6, 0, 7); X.fill(); }
    X.beginPath(); X.roundRect(cx - z / 2, cy - z / 2, z, z, 8); X.fillStyle = '#fff'; X.fill(); X.strokeStyle = '#c4201a'; X.lineWidth = 1.2; X.stroke(); X.drawImage(im, cx - im.width * q / 2, cy - im.height * q / 2, im.width * q, im.height * q);
    X.fillStyle = '#10292b'; X.font = '600 11px Inter,sans-serif'; X.textAlign = 'center'; X.fillText(p[2], cx, cy + z / 2 + 14); X.fillText(p[3], cx, cy + z / 2 + 27);
  });
}
// Draws one item in a 3D style on a canvas context, inside a W x H box.
// l: {n,k,c,rw,d,ck,col,w,h,u,ad:[{n}]}
function winDraw(X, l, W, H) {
  const MM = { mm: 1, cm: 10, inch: 25.4, feet: 304.8 }, w = (l.w || 1) * MM[l.u], h = (l.h || 1) * MM[l.u];
  const has = re => (l.ad || []).some(a => re.test(a.n)), corner = /corner/i.test(l.n), bay = /bay/i.test(l.n), k = l.k;
  const wood = /wood/i.test(l.n) || has(/wood/i) || !!winCols.wood[l.col];
  const FR = winCols.wood[l.col] || winCols.pf[l.col] || (wood ? ['#9a5426', '#5f2f12', '#c07c48'] : ['#4d585b', '#2a3234', '#7f8c8f']);
  const ROD = ['#4a5558', '#20282a', '#93a0a4'], SS = ['#c9d1d4', '#7d888c', '#f7fafa'];
  // extents of the whole picture for width 1
  const ex = corner ? { w: .25 * .62 + .75 * .92, s: .75 * .2, o: 0 } : bay ? { w: .82 * .94 + .18 * .55, s: .18 * .3, o: .82 * .08 } : { w: .94, s: 0, o: .08 };
  const q = Math.min((W - 88) / (w * ex.w), (H - 66) / (h + w * (ex.s + ex.o))), a = Math.max(w * q, 24), b = Math.max(h * q, 24);
  const t = Math.max(4, Math.min(12, Math.min(a, b) * .055)), D = t * 1.6;
  let K, S, dx, dy, ox, oy;
  const at = (z, f) => { X.save(); X.transform(K, S, 0, 1, ox + z * dx, oy + z * dy); f(); X.restore(); };
  const poly = (p, f) => { X.beginPath(); p.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.fillStyle = f; X.fill(); };
  // solid bars [x,y,w,h] whose front is at depth z and which go back by d
  const bars = (L, z, d, C, grain) => at(z, () => {
    const u = dx * d / K, v = dy * d - S * u;
    for (const [x, y, w, h] of L) {
      const e = dx < 0 ? x : x + w;
      poly([[e, y], [e + u, y + v], [e + u, y + h + v], [e, y + h]], C[1]);
      poly([[x, y], [x + u, y + v], [x + w + u, y + v], [x + w, y]], C[2]);
    }
    for (const [x, y, w, h] of L) {
      const hz = w > h, g = hz ? X.createLinearGradient(0, y, 0, y + h) : X.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, C[2]); g.addColorStop(.3, C[0]); g.addColorStop(.8, C[0]); g.addColorStop(1, C[1]);
      X.fillStyle = g; X.fillRect(x, y, w, h);
      if (grain && Math.min(w, h) > 3) { X.save(); X.globalAlpha = .28; X.strokeStyle = C[1]; X.lineWidth = .7; X.beginPath(); for (const f of [.35, .55, .7]) hz ? (X.moveTo(x, y + h * f), X.bezierCurveTo(x + w * .3, y + h * (f - .15), x + w * .6, y + h * (f + .18), x + w, y + h * f)) : (X.moveTo(x + w * f, y), X.bezierCurveTo(x + w * (f - .15), y + h * .3, x + w * (f + .18), y + h * .6, x + w * f, y + h)); X.stroke(); X.restore(); }
    }
    if (grain) { X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = .5; for (const [x, y, w, h] of L) X.strokeRect(x, y, w, h); }
  });
  const glass = (x, y, w, h) => {
    const g = X.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#e4f3f8'); g.addColorStop(.5, '#b5d9e6'); g.addColorStop(1, '#8dbdcf');
    X.fillStyle = g; X.fillRect(x, y, w, h);
    X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.globalAlpha = .45;
    poly([[x + w * .1, y + h * .55], [x + w * .65, y], [x + w * .9, y], [x + w * .1, y + h * .8]], '#fff'); X.restore();
  };
  const G = has(/ss tube/i) ? 'tube' : has(/patta/i) ? 'patta' : has(/grill/i) || 'wgam'.includes(k) || l.d ? 'rod' : '';
  const slideN = has(/double side slid/i) ? 2 : has(/single side slid/i) || /sliding/i.test(l.n) ? 1 : 0;
  // check bars as fractions of a pane: [x,y,w,h], w or h 0 = bar line
  const hz = (...y) => y.map(v => [0, v, 1, 0]), vt = (x, y = 0, h = 1) => [x, y, 0, h];
  const CK = { C1: hz(.25, .5, .75), C2: hz(.14, .27, .73, .86), C3: [...hz(.16, .84), vt(.5)], C4: [...hz(.14, .25, .75, .85), vt(.5, 0, .14), vt(.5, .25, .5), vt(.5, .85, .15)], C5: [...hz(.25, .5, .75), vt(.5)], C6: [...hz(.16, .84), vt(1 / 3, 0, .16), vt(2 / 3, 0, .16), vt(1 / 3, .84, .16), vt(2 / 3, .84, .16)] };

  function unit(node, a, b, arch) {
    const frame = [], cells = [], m = t * .8, r = arch ? Math.min(b * .35, a / 2) : 0;
    const lay = (n, x, y, w, h) => {
      if (typeof n === 'string') return cells.push({ f: n, x, y, w, h, i: cells.length });
      const col = !!n.c, L = n.c || n.r, sum = L.reduce((s, e) => s + e[0], 0), room = (col ? w : h) - (L.length - 1) * m; let p = col ? x : y;
      L.forEach(([g, e], i) => { const z = room * g / sum; if (i) { frame.push(col ? [p, y, m, h] : [x, p, w, m]); p += m; } col ? lay(e, p, y, z, h) : lay(e, x, p, w, z); p += z; });
    };
    const iw = a - 2 * t; frame.push([0, r, t, b - r], [a - t, r, t, b - r], [t, r, iw, t], [t, b - t, iw, t]); lay(node, t, r + t, iw, b - r - 2 * t);
    if (r) {
      const arc = g => { X.moveTo(g, r); X.ellipse(a / 2, r, a / 2 - g, r - g, 0, Math.PI, 2 * Math.PI); X.closePath(); };
      at(D * .7, () => { X.save(); X.beginPath(); arc(t * .5); X.clip(); glass(0, 0, a, r); X.restore(); });
      for (let z = D; z > 0; z -= .5) at(z, () => { X.beginPath(); arc(0); arc(t); X.fillStyle = FR[z > D * .5 ? 1 : 2]; X.fill('evenodd'); });
      at(0, () => { X.beginPath(); arc(0); arc(t); X.fillStyle = FR[0]; X.fill('evenodd'); });
    }
    for (const e of cells) {
      let { x, y, w, h, f } = e; if (w < 2 || h < 2) continue;
      if (f === 'x') { at(D * .3, () => { X.fillStyle = '#ddd8ce'; X.fillRect(x, y, w, h); }); continue; }
      const door = f.includes('d') || 'dg'.includes(k), solid = f === 'p', s = Math.min(t * (f.includes('d') ? 1.3 : .8), w * .2, h * .2), mm = v => v / q;
      const rim = [[x, y, s, h], [x + w - s, y, s, h], [x + s, y, w - 2 * s, s], [x + s, y + h - s, w - 2 * s, s]], X0 = x, W0 = w, Y0 = y, H0 = h;
      x += s; y += s; w -= 2 * s; h -= 2 * s;
      let gh = h; // glazed height, above any shutter panel
      if (solid) at(D * .7, () => {
        const g = X.createLinearGradient(X0, Y0, X0 + W0, Y0 + H0); g.addColorStop(0, FR[2]); g.addColorStop(.5, FR[0]); g.addColorStop(1, FR[1]); X.fillStyle = g; X.fillRect(X0, Y0, W0, H0);
        for (const [py, ph] of [[.08, .36], [.52, .4]]) { const a = x + w * .14, b = y + h * py, c = w * .72, d = h * ph; X.lineWidth = 1.5; X.strokeStyle = FR[1]; X.strokeRect(a, b, c, d); X.strokeStyle = FR[2]; X.strokeRect(a + 2, b + 2, c, d); }
      }); else {
        const sh = f.includes('s'); if (sh) gh = h * .64;
        const louver = f === 'v';
        at(D * .7, () => {
          glass(X0, Y0, W0, H0);
          if (has(/mesh/i)) { X.save(); X.strokeStyle = 'rgba(30,45,48,.3)'; X.lineWidth = .5; X.beginPath(); for (let i = 3; i < W0; i += 3) { X.moveTo(X0 + i, Y0); X.lineTo(X0 + i, Y0 + H0); } for (let i = 3; i < H0; i += 3) { X.moveTo(X0, Y0 + i); X.lineTo(X0 + W0, Y0 + i); } X.stroke(); X.restore(); }
        });
        if (G && !louver) {
          const p = Math.max(1.4, Math.min(3.6, t * (G === 'tube' ? .36 : .25))), L = [];
          if (G === 'patta') { // upright square rods held by flat strips
            const n = Math.max(2, Math.round(mm(w) / 110)); for (let i = 1; i < n; i++) L.push([x + w * i / n - p / 2, y, p, gh]);
            bars(L, D * .68, p, ROD); const fl = Math.min(p * 3, gh * .1); bars((mm(gh) > 700 ? [.05, .48, .92] : [.05, .92]).map(v => [x, y + (gh - fl) * v, w, fl]), D * .62, 1, ROD);
          } else { const n = Math.max(2, Math.min(20, Math.round(mm(gh) / 120))); for (let i = 1; i < n; i++) L.push([x, y + gh * i / n - p / 2, w, p]); bars(L, D * .64, p, G === 'tube' ? SS : ROD); }
        }
        if (louver) { const n = Math.max(3, Math.min(24, Math.round(mm(h) / 90))), L = []; for (let i = 0; i < n; i++) L.push([x, y + h * i / n, w, h / n * .62]); bars(L, D * .55, D * .2, FR); }
        if (sh) {
          const y1 = y + gh, h1 = h - gh; bars([[x, y1, w, s]], D * .5, D * .15, FR, wood);
          at(D * .5, () => { X.fillStyle = FR[1]; X.fillRect(x, y1 + s, w, h1 - s); const n = Math.max(4, Math.round((h1 - s) / 3.2)), d = (h1 - s) / n; for (let i = 0; i < n; i++) { X.fillStyle = FR[0]; X.fillRect(x, y1 + s + i * d, w, d * .62); X.fillStyle = FR[2]; X.fillRect(x, y1 + s + i * d, w, d * .18); } });
        }
        if (f.includes('c')) { const p = Math.max(1.6, t * .28); bars((CK[l.ck] || CK.C5).map(([a, b, c, d]) => c ? [x, y + gh * b - p / 2, w, p] : [x + w * a - p / 2, y + gh * b, p, gh * d]), D * .48, 1.5, FR); }
      }
      bars(rim, D * .45, D * .2, FR, wood);
      if (has(/manjari/i) && !solid) at(D * .45, () => { X.lineWidth = .8; for (const [g, c] of [[.3, FR[1]], [.42, FR[2]], [.65, FR[1]], [.77, FR[2]]]) { X.strokeStyle = c; X.strokeRect(X0 + s * g, Y0 + s * g, W0 - 2 * s * g, H0 - 2 * s * g); } });
      if (door || solid) { const hh = Math.min(H0 * .12, 24), hx = e.i % 2 ? X0 + s * .3 : X0 + W0 - s * .3 - 3; bars([[hx, Y0 + H0 * .52 - hh / 2, 3, hh], [e.i % 2 ? hx : hx - 7, Y0 + H0 * .52 - 1.5, 10, 2.5]], D * .2, 2, SS); }
      if (slideN && !solid && e.i < slideN) at(D * .3, () => {
        const cx = x + w / 2, cy = y + h * .8, d = Math.min(w * .3, 24); X.strokeStyle = '#fff'; X.lineWidth = 5;
        for (let j = 0; j < 2; j++) { X.beginPath(); X.moveTo(cx - d, cy); X.lineTo(cx + d, cy); X.moveTo(cx - d + 6, cy - 5); X.lineTo(cx - d, cy); X.lineTo(cx - d + 6, cy + 5); X.moveTo(cx + d - 6, cy - 5); X.lineTo(cx + d, cy); X.lineTo(cx + d - 6, cy + 5); X.stroke(); X.strokeStyle = '#c4201a'; X.lineWidth = 2; }
      });
    }
    bars(frame, 0, D, FR, wood);
    // mitred corners
    if (!r) at(0, () => { X.strokeStyle = 'rgba(0,0,0,.45)'; X.lineWidth = .7; X.beginPath(); for (const [p, o, i, j] of [[0, 0, 1, 1], [a, 0, -1, 1], [0, b, 1, -1], [a, b, -1, -1]]) { X.moveTo(p, o); X.lineTo(p + i * t, o + j * t); } X.stroke(); });
  }

  // which leaf goes where
  const add = f => { if (/[pxvd]/.test(f)) return f; if (!f.includes('c') && has(/check/i) && !dc) f += 'c'; if (!f.includes('s') && has(/louver|shutter/i) && !ds) f += 's'; return f; };
  const base = l.d in winDesigns ? winDesigns[l.d] : null, dc = winHas(l.d, 'c'), ds = winHas(l.d, 's');
  const map = n => typeof n === 'string' ? add(n) : n.c ? { c: n.c.map(([g, e]) => [g, map(e)]) } : { r: n.r.map(([g, e]) => [g, map(e)]) };
  const c = Math.max(1, l.c || 1), R = Math.max(1, l.rw || 1), rep = (n, e) => Array.from({ length: n }, () => [1, e]);
  const grid = (c, R, f) => { let col = R > 1 ? { r: rep(R, f) } : has(/partition/i) && f === '' ? { r: [[.3, ''], [.7, '']] } : f; return c > 1 ? { c: rep(c, col) } : col; };
  let node = base !== null ? base : k === 'm' ? { c: [[.6, grid(c, 1, 'p')], [.4, { r: [[.6, grid(1, R, '')], [.4, 'x']] }]] } : grid(c, R, k === 's' ? 'p' : k === 'v' ? 'v' : '');
  node = map(node);

  const pw = a * ex.w, ph = b + a * (ex.s + ex.o), px = (W - pw) / 2 + 12, py = (H - ph) / 2 - 8, C = '#c4201a';
  const label = (s, x, y, g) => { X.save(); X.translate(x, y); X.rotate(g); X.fillStyle = '#10292b'; X.font = '600 13px Inter,sans-serif'; X.textAlign = 'center'; X.fillText(s, 0, 0); X.restore(); };
  const line = (...p) => { X.strokeStyle = C; X.lineWidth = 1.5; X.beginPath(); for (const [a, b, c, d] of p) { X.moveTo(a, b); X.lineTo(c, d); } X.stroke(); };
  if (corner) { // side return on the left, main face going back to the right
    const a1 = a * .25, a2 = a * .75, cx = px + a1 * .62, cy = py + a2 * .2;
    K = .62; S = .3; dx = .5; dy = -.12; ox = px; oy = cy - a1 * .3; unit(map(''), a1, b);
    K = .92; S = -.2; dx = -.4; dy = -.22; ox = cx; oy = cy; unit(node, a2, b);
    const yb = cy + b; line([px, yb - a1 * .3 + 13, cx, yb + 13], [cx, yb + 13, cx + a2 * .92, yb - a2 * .2 + 13], [px - 11, cy - a1 * .3, px - 11, yb - a1 * .3]);
    label(l.w + ' ' + l.u, cx + a2 * .46, yb - a2 * .1 + 31, Math.atan2(-.2, .92)); label(l.h + ' ' + l.u, px - 19, cy - a1 * .3 + b / 2, -Math.PI / 2);
  } else {
    const af = bay ? a * .82 : a, oy0 = py + (bay ? Math.max(0, a * ex.s - af * .08) : 0);
    if (bay) { const as = a * .18; K = .55; S = -.3; dx = -.4; dy = -.1; ox = px + af * .94; oy = oy0 + af * .08; unit(map(''), as, b); }
    K = .94; S = .08; dx = .5; dy = -.3; ox = px; oy = oy0;
    at(0, () => { const g = X.createLinearGradient(0, b, 0, b + 9); g.addColorStop(0, 'rgba(16,41,43,.28)'); g.addColorStop(1, 'rgba(16,41,43,0)'); X.fillStyle = g; X.fillRect(0, b, af, 9); });
    unit(node, af, b, k === 'a');
    at(0, () => { line([0, b + 13, af, b + 13], [0, b + 9, 0, b + 17], [af, b + 9, af, b + 17], [-11, 0, -11, b], [-15, 0, -7, 0], [-15, b, -7, b]); label(l.w + ' ' + l.u, af / 2, b + 30, 0); label(l.h + ' ' + l.u, -19, b / 2, -Math.PI / 2); });
  }
}
