/* Movie Matcha – 말차 × 딸기우유 마블링 반복 애니메이션 (위에서 내려다본 잔)
   두 취향(연두 말차 + 핑크 딸기우유)이 소용돌이로 섞여 한 잔이 됨
   사용: var stop = LatteArt.embed(요소, { size: 300 }) */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#37402F', PINK = '#F4B4C4', PINK2 = '#E994AB', CREAM = '#FFF6EE';
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); }
  function inout(t) { t = Math.max(0, Math.min(1, t)); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function seg(now, a, b) { return Math.max(0, Math.min(1, (now - a) / (b - a))); }
  function circ(cx, cy, r, wob, ph) {
    var d = '';
    for (var i = 0; i <= 72; i++) {
      var t = i / 72 * Math.PI * 2, w = 1 + wob * Math.sin(t * 3 + ph);
      d += (i ? 'L' : 'M') + (cx + Math.cos(t) * r * w).toFixed(1) + ' ' + (cy + Math.sin(t) * r * w).toFixed(1);
    }
    return d + 'Z';
  }
  // 소용돌이 팔: 중심에서 바깥으로 꼬이며 끝이 가늘어지는 띠
  function arm(cx, cy, a0, L, W, tw) {
    var N = 40, pts = [];
    for (var i = 0; i <= N; i++) {
      var u = i / N, r = u * L, a = a0 + tw * Math.pow(u, .85);
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, W * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15 + .08)), .7) * (1 - u * .55)]);
    }
    var L1 = [], L2 = [];
    for (i = 0; i <= N; i++) {
      var p = pts[i], q = pts[Math.min(N, i + 1)], o = pts[Math.max(0, i - 1)];
      var dx = q[0] - o[0], dy = q[1] - o[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
      L1.push((p[0] + nx * p[2]).toFixed(1) + ' ' + (p[1] + ny * p[2]).toFixed(1));
      L2.unshift((p[0] - nx * p[2]).toFixed(1) + ' ' + (p[1] - ny * p[2]).toFixed(1));
    }
    return 'M' + L1.join(' L') + ' L' + L2.join(' L') + 'Z';
  }

  function embed(host, opts) {
    opts = opts || {};
    var S = opts.size || 300, C = S / 2, LOOP = 7000, uid = 'la' + Math.random().toString(36).slice(2, 7);
    host.innerHTML = '';
    var svg = el('svg', { width: S, height: S, viewBox: '0 0 ' + S + ' ' + S, style: 'display:block;overflow:visible' }, host);
    var defs = el('defs', {}, svg);
    var grad = el('radialGradient', { id: uid + 'G', cx: '50%', cy: '45%', r: '60%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#9DC15C' }, grad); el('stop', { offset: '.75', 'stop-color': '#83AB43' }, grad); el('stop', { offset: '1', 'stop-color': '#6E9534' }, grad);
    var blur = el('filter', { id: uid + 'B', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    var blurN = el('feGaussianBlur', { stdDeviation: S * .006 }, blur);
    var haze = el('filter', { id: uid + 'H', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    el('feGaussianBlur', { stdDeviation: S * .02 }, haze);
    var clip = el('clipPath', { id: uid + 'C' }, defs);
    el('circle', { cx: C, cy: C, r: S * .36 }, clip);
    // 컵
    el('rect', { x: C + S * .37, y: C - S * .05, width: S * .14, height: S * .1, rx: S * .05, fill: '#fff', stroke: INK, 'stroke-width': 2.5 }, svg);
    el('circle', { cx: C + 6, cy: C + 7, r: S * .41, fill: '#B5DB6A' }, svg);
    el('circle', { cx: C, cy: C, r: S * .41, fill: '#fff', stroke: INK, 'stroke-width': 2.5 }, svg);
    el('circle', { cx: C, cy: C, r: S * .36, fill: 'url(#' + uid + 'G)' }, svg);
    var art = el('g', { 'clip-path': 'url(#' + uid + 'C)' }, svg);
    var mix = el('circle', { cx: C, cy: C, r: S * .36, fill: '#C9C98E', opacity: 0 }, art);
    var spin = el('g', {}, art);
    var haloG = el('g', { filter: 'url(#' + uid + 'H)', opacity: .22 }, spin);
    var bodyG = el('g', { filter: 'url(#' + uid + 'B)' }, spin);
    var halo = el('path', { d: '', fill: PINK }, haloG);
    var blob = el('path', { d: '', fill: PINK }, bodyG);
    var K = 2, arms = [], veins = [];
    for (var i = 0; i < K; i++) arms.push(el('path', { d: '', fill: i % 2 ? PINK2 : PINK, opacity: .9 }, bodyG));
    for (i = 0; i < 4; i++) veins.push(el('path', { d: '', fill: PINK, opacity: .55 }, bodyG));
    var core = el('circle', { cx: C, cy: C, r: 0, fill: CREAM }, bodyG);
    var stream = el('path', { d: '', fill: 'none', stroke: PINK2, 'stroke-linecap': 'round', 'stroke-width': S * .022 }, svg);
    var spoonSub = el('g', { opacity: 0 }, art);
    el('rect', { x: -S * .009, y: -S * .07, width: S * .018, height: S * .05, rx: S * .009, fill: '#F2F2EE' }, spoonSub);
    el('ellipse', { cx: 0, cy: 0, rx: S * .032, ry: S * .045, fill: '#F2F2EE' }, spoonSub);
    el('ellipse', { cx: 0, cy: -S * .065, rx: S * .026, ry: S * .012, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1.4, opacity: .9 }, spoonSub);
    var spoon = el('g', { opacity: 0 }, svg);
    var spoonIn = el('g', {}, spoon);
    el('rect', { x: -S * .01, y: -S * .25, width: S * .02, height: S * .185, rx: S * .01, fill: '#E9EBE6', stroke: INK, 'stroke-width': 2 }, spoonIn);
    var ring = el('circle', { cx: C, cy: C, r: 0, fill: 'none', stroke: '#FBD3DE', 'stroke-width': 1.5 }, art);

    var t0 = performance.now(), raf, alive = true, R = S * .2;
    function frame(now) {
      if (!alive || !host.isConnected) return;
      var t = Math.min((now - t0) * 1.4, 6250), done = t >= 6250;
      svg.setAttribute('opacity', '1');
      var back = 1;
      // 1) 0.3~2.6초: 가운데에 딸기우유를 부어 핑크 원이 퍼짐  2) 2.6~5.8초: 소용돌이로 말차와 섞임
      var g = ease(seg(t, 300, 2600)), s = inout(seg(t, 2600, 5200)), dz = inout(seg(t, 4900, 6200));
      var rb = R * (.1 + .9 * g), ph = t / 260;
      var k = ease(seg(t, 300, 2900)), bx = C - R * .75 * (1 - k), by = C - R * .6 * (1 - k);
      var sx0 = C - S * .52, sy0 = C - S * .5, rt = ease(seg(t, 2300, 2700)), sw = ease(seg(t, 250, 600));
      var ax = sx0 + (bx - sx0) * rt, ay = sy0 + (by - sy0) * rt, ex = sx0 + (bx - sx0) * sw, ey = sy0 + (by - sy0) * sw;
      // 스푼: 2.3초에 들어와서 원을 그리며 젓고, 5.2초 이후 빠져나감
      var sin_ = ease(seg(t, 2200, 2700)), sout = ease(seg(t, 5100, 5600)), sv = sin_ * (1 - sout);
      var sa = -Math.PI / 2 + s * Math.PI * 2 * 3, sr = S * .12 * (.4 + .6 * Math.min(1, s * 4));
      var spx = C + Math.cos(sa) * sr + (1 - sv) * S * .25, spy = C + Math.sin(sa) * sr - (1 - sv) * S * .25;
      var lean = 35 + Math.cos(sa) * 10;
      spoon.setAttribute('opacity', sv.toFixed(3));
      spoonSub.setAttribute('opacity', (sv * .45).toFixed(3));
      var stf = 'translate(' + spx.toFixed(1) + ' ' + spy.toFixed(1) + ') rotate(' + lean.toFixed(1) + ')';
      spoon.setAttribute('transform', stf); spoonSub.setAttribute('transform', stf);
      stream.setAttribute('d', '');
      stream.setAttribute('stroke-width', (S * (.016 + .003 * Math.sin(t / 70))).toFixed(1));
      var rp = (t % 700) / 700;
      ring.setAttribute('cx', bx.toFixed(1)); ring.setAttribute('cy', by.toFixed(1));
      ring.setAttribute('r', t > 400 && t < 2600 ? (rb * (.9 + rp * .6)).toFixed(1) : 0);
      ring.setAttribute('opacity', ((1 - rp) * .7).toFixed(2));
      blurN.setAttribute('stdDeviation', (S * (.006 + .03 * (1 - g))).toFixed(2));
      bodyG.setAttribute('opacity', Math.min(1, g * 1.6).toFixed(3));
      blob.setAttribute('d', g > 0 && s < .7 ? circ(bx, by, rb * (1 - s / .7), .04 * (1 - s), ph) : '');
      halo.setAttribute('d', g > 0 ? circ(bx, by, rb * (1.1 + s * .4), .03, ph + 1) : '');
      haloG.setAttribute('opacity', (.22 * (1 - s)).toFixed(3));
      spin.setAttribute('transform', 'rotate(' + (s * 220 + t / 1000 * 8).toFixed(1) + ' ' + C + ' ' + C + ')');
      var L = S * .31 * (.3 + .7 * s), tw = Math.PI * (.8 + 2.6 * s);
      for (var i = 0; i < K; i++) {
        var a0 = i / K * Math.PI * 2;
        arms[i].setAttribute('d', s > 0 ? arm(C, C, a0, L, S * (.034 - .014 * s) * Math.min(1, s * 5), tw) : '');
      }
      for (i = 0; i < 4; i++) {
        var v = seg(s, .25 + i * .08, .85);
        veins[i].setAttribute('d', v > 0 ? arm(C, C, i * Math.PI / 2 + .8, L * (.8 + i * .05), S * .007 * v, tw * (.95 + i * .03)) : '');
      }
      core.setAttribute('r', 0);
      spin.setAttribute('opacity', (1 - dz).toFixed(3));
      mix.setAttribute('opacity', (dz * .92 * back).toFixed(3));
      if (done) return;
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return function () { alive = false; cancelAnimationFrame(raf); host.innerHTML = ''; };
  }
  window.LatteArt = { embed: embed };
})();
