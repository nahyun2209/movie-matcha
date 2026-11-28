/* Movie Matcha – 말차라떼 블렌딩 로딩 (외부 이미지 없음)
   사용법:
     await MatchaBlend.play(장르, { names: ['민지', '준호'] });  // 커플
     await MatchaBlend.play(장르, { names: ['민지'] });          // 혼자
   우유 얼음컵 → ①첫 번째 사람 취향 색(firstGenre, 없으면 말차) → ②오늘의 장르 색을 부어 컵을 채운 뒤 사라져요.
     예) MatchaBlend.play(오늘장르, { names: ['민지','준호'], firstGenre: 민지가_고른_장르들 })
   장르: '로맨스' 같은 이름, TMDB 장르 id(10749), 또는 그 배열
   phaseMs: 한 번 붓는 시간(기본 3300ms, 전체 약 7초) */
(function () {
  var MATCHA = { a: '#5f8f3e', b: '#9cc25a' };
  var TOPPINGS = {
    romance: { a: '#ffb2c5', b: '#ffd3df' },
    drama: { a: '#C98E64', b: '#E6C2A4' },
    action: { a: '#4E5138', b: '#3e2723' },
    thriller: { a: '#34404F', b: '#5C6A7C' },
    comedy: { a: '#E5DCB1', b: '#f3ecc9' },
    family: { a: '#F6C453', b: '#FBE1A0' },
    adventure: { a: '#EE8E4A', b: '#F7BE92' },
    scifi: { a: '#6FB8D6', b: '#B6DDEC' },
    horror: { a: '#8E2C3A', b: '#5A1A24' },
    music: { a: '#6FC1A0', b: '#B5E0CD' },
    mystery: { a: '#5E4B8B', b: '#8C78B8' },
    other: { a: '#B9A0DC', b: '#8C6BBE' }
  };
  var IDS = { 10749: 'romance', 18: 'drama', 28: 'action', 53: 'thriller', 80: 'thriller', 35: 'comedy', 10751: 'family', 16: 'family', 12: 'adventure', 878: 'scifi', 27: 'horror', 10402: 'music', 9648: 'mystery', 14: 'other' };
  var NAMES = [[/로맨스|멜로|romance/i, 'romance'], [/드라마|drama/i, 'drama'], [/액션|action/i, 'action'], [/스릴러|범죄|thriller|crime/i, 'thriller'], [/코미디|comedy/i, 'comedy'], [/가족|애니|family|animation/i, 'family'], [/모험|adventure/i, 'adventure'], [/SF|과학|sci/i, 'scifi'], [/공포|호러|horror/i, 'horror'], [/음악|뮤지컬|music/i, 'music'], [/미스터리|mystery/i, 'mystery']];
  function pick1(v) {
    if (typeof v === 'number' && IDS[v]) return IDS[v];
    if (typeof v === 'string') for (var j = 0; j < NAMES.length; j++) if (NAMES[j][0].test(v)) return NAMES[j][1];
    return 'other';
  }
  function pick(g) {
    var list = Array.isArray(g) ? g : [g], cnt = {}, order = [], best = 'other', bn = 0;
    for (var i = 0; i < list.length; i++) { var k = pick1(list[i]); if (!cnt[k]) { cnt[k] = 0; order.push(k); } cnt[k]++; }
    for (var o = 0; o < order.length; o++) if (cnt[order[o]] > bn) { bn = cnt[order[o]]; best = order[o]; }
    return best;
  }
  var W = 120, H = 180, BASE = 16, SKY = 130, LIQ = H - BASE;
  var css = '@keyframes mbBob{0%,100%{transform:translateY(0) rotate(var(--r))}50%{transform:translateY(-3px) rotate(calc(var(--r) + 4deg))}}' +
    '@keyframes mbRing{0%{transform:translateX(-50%) scale(.3);opacity:.9}100%{transform:translateX(-50%) scale(1.6);opacity:0}}' +
    '@keyframes mbDrop{0%{transform:translate(0,0) scale(.6);opacity:0}15%{opacity:1}50%{transform:translate(calc(var(--x) * .6),var(--y))}100%{transform:translate(var(--x),6px) scale(.4);opacity:0}}' +
    '@keyframes mbDots{0%,20%{content:"."}40%{content:".."}60%,100%{content:"..."}}' +
    '.mb-dots:after{content:"...";animation:mbDots 1.2s steps(1) infinite}';
  function ensureStyle() {
    if (document.getElementById('mb-style')) return;
    var s = document.createElement('style'); s.id = 'mb-style'; s.textContent = css; document.head.appendChild(s);
  }
  function node(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }
  function px(pct) { return LIQ * pct / 100; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var SHAPES = ['4% 10%,62% 0,100% 18%,94% 78%,40% 100%,0 70%', '0 22%,48% 0,100% 8%,92% 66%,58% 100%,6% 88%', '10% 0,88% 6%,100% 52%,80% 100%,14% 92%,0 40%', '0 8%,70% 0,100% 40%,86% 96%,22% 100%,4% 60%'];
  function iceCube(left, bottom, sz, r, d, k, op) {
    return '<span style="position:absolute;opacity:' + (op || 1) + ';left:' + left + 'px;bottom:' + bottom + 'px;width:' + sz + 'px;height:' + (sz * .92) + 'px;--r:' + r + 'deg;animation:mbBob 2.2s ease-in-out ' + d + 's infinite">' +
      '<span style="position:absolute;inset:0;clip-path:polygon(' + SHAPES[k % 4] + ');background:linear-gradient(150deg,rgba(255,255,255,.92) 0,rgba(255,255,255,.35) 22%,rgba(225,238,242,.18) 48%,rgba(255,255,255,.55) 70%,rgba(210,228,235,.3) 100%);backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px)"></span>' +
      '<span style="position:absolute;inset:0;clip-path:polygon(' + SHAPES[k % 4] + ');box-shadow:inset 0 0 0 1.2px rgba(140,158,155,.55),inset -3px -3px 4px rgba(150,170,175,.35)"></span>' +
      '<span style="position:absolute;left:18%;top:16%;width:38%;height:14%;border-radius:3px;background:rgba(255,255,255,.85);transform:rotate(-14deg);filter:blur(.6px)"></span>' +
    '</span>';
  }
  function build() {
    var ices = '', n = 0;
    var rows = [[26, 3, 1], [6, 4, 1], [-14, 3, .75], [-36, 4, .5], [-60, 3, .32], [-84, 4, .2]];
    rows.forEach(function (row, ri) {
      for (var c = 0; c < row[1]; c++) {
        var sz = 24 + ((ri * 7 + c * 11) % 4) * 3;
        var left = 2 + c * ((W - 14 - sz) / Math.max(1, row[1] - 1)) + (ri % 2 ? 6 : -2);
        ices += iceCube(left, row[0] + ((c * 13) % 9) - (ri === 0 ? 0 : 0), sz, ((ri * 37 + c * 53) % 40) - 20, ((ri + c) % 5) * .25, n++, row[2]);
      }
    });
    var BR = '0 0 50% 50% / 0 0 13px 13px';
    var logo = '<span style="position:absolute;left:0;right:0;top:44%;display:flex;flex-direction:column;align-items:center;font-family:\'Playfair Display\',Georgia,serif;font-weight:700;font-size:18px;line-height:.92;letter-spacing:-.4px;color:#5f6b45;pointer-events:none">' +
      '<span style="display:flex;align-items:baseline">M<span style="display:inline-block;width:.56em;height:.56em;margin:0 .02em;border-radius:50%;background:#5f6b45;position:relative;top:.02em"><span style="position:absolute;left:38%;top:28%;width:32%;height:44%;background:#F4F2EE;clip-path:polygon(0 0,100% 50%,0 100%)"></span></span>vie</span><span>Matcha</span></span>';
    return node(
      '<div style="position:relative;width:' + W + 'px;height:' + H + 'px">' +
        '<span style="position:absolute;left:10px;right:10px;bottom:-8px;height:16px;border-radius:50%;background:radial-gradient(rgba(55,64,47,.2),rgba(55,64,47,0) 70%)"></span>' +
        '<div data-cup style="position:absolute;inset:0;overflow:hidden;border-radius:' + BR + ';background:linear-gradient(90deg,rgba(255,255,255,.5),rgba(255,255,255,.06) 16%,rgba(255,255,255,0) 50%,rgba(255,255,255,.08) 84%,rgba(255,255,255,.45))">' +
          '<div data-liq style="position:absolute;left:3px;right:3px;top:0;bottom:' + (BASE - 6) + 'px;overflow:hidden;border-radius:0 0 50% 50% / 0 0 10px 10px">' +
            '<div style="position:absolute;left:0;right:0;bottom:0;height:50%;background:linear-gradient(90deg,#E3E1DC,#FAFAF8 18%,#FFFFFF 45%,#FCFCFA 70%,#E6E4DF)"></div>' +
            '<div data-layers style="position:absolute;inset:0"></div>' +
            '<div data-surf style="position:absolute;left:0;right:0;bottom:50%;height:0">' +
              '<span data-men style="position:absolute;left:-2px;right:-2px;bottom:-6px;height:12px;border-radius:50%;background:#FFFFFF;box-shadow:inset 0 -2px 0 rgba(190,190,182,.55);transition:background .6s"></span>' +
              ices +
            '</div>' +
          '</div>' +
          '<span style="position:absolute;left:0;right:0;bottom:0;height:' + (BASE - 4) + 'px;border-radius:' + BR + ';background:linear-gradient(rgba(228,236,234,.35),rgba(255,255,255,.75) 50%,rgba(205,216,212,.55));box-shadow:inset 0 -2px 0 rgba(160,172,166,.35)"></span>' +
          
          '<span style="position:absolute;inset:0;border-radius:' + BR + ';box-shadow:inset 1.5px 0 0 rgba(150,163,158,.55),inset -1.5px 0 0 rgba(150,163,158,.55),inset 0 -1.5px 0 rgba(150,163,158,.5),inset 4px 0 0 rgba(255,255,255,.7),inset -4px 0 0 rgba(255,255,255,.55)"></span>' +
          '<span style="position:absolute;left:11px;top:12px;bottom:' + (BASE + 8) + 'px;width:5px;border-radius:3px;background:linear-gradient(rgba(255,255,255,.9),rgba(255,255,255,.3));filter:blur(.4px)"></span>' +
          '<span style="position:absolute;left:21px;top:18px;bottom:' + (BASE + 16) + 'px;width:1.5px;background:rgba(255,255,255,.6)"></span>' +
          '<span style="position:absolute;right:10px;top:14px;bottom:' + (BASE + 10) + 'px;width:3px;border-radius:2px;background:rgba(255,255,255,.65)"></span>' +
          logo +
        '</div>' +
        '<span style="position:absolute;left:0;right:0;top:-8px;height:16px;border-radius:50%;border:1.5px solid rgba(150,163,158,.6);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.9),0 1px 0 rgba(255,255,255,.8);background:rgba(255,255,255,.06)"></span>' +
      '</div>');
  }
  function buildBeaker(col, side) {
    var left = side > 0 ? W / 2 + 26 : W / 2 - 26 - 54;
    return node('<div style="position:absolute;z-index:4;left:' + left + 'px;top:-' + (SKY - 8) + 'px;width:54px;height:58px;transform:scaleX(' + side + ')">' +
      '<div data-bk style="position:absolute;inset:0;transform-origin:2% 4%;opacity:0">' +
        '<div style="position:absolute;inset:0;border-radius:5px 5px 24px 24px / 5px 5px 20px 20px;overflow:hidden;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 1.2px rgba(140,155,150,.55),inset 2px 0 0 rgba(255,255,255,.75),0 3px 8px rgba(55,64,47,.08)">' +
          '<div data-bl style="position:absolute;left:-60%;width:220%;top:30%;height:200%;transform-origin:50% 0;background:linear-gradient(' + col.b + ' 0,' + col.a + ' 10px,' + col.a + ' 60%)">' +
            '<span style="position:absolute;left:0;right:0;top:-2px;height:5px;background:' + col.b + ';opacity:.9;filter:blur(1px)"></span></div>' +
          '<span style="position:absolute;left:5px;top:6px;bottom:12px;width:4px;border-radius:3px;background:rgba(255,255,255,.75)"></span>' +
          '<span style="position:absolute;right:6px;top:10px;height:50%;width:2px;border-radius:2px;background:rgba(255,255,255,.55)"></span>' +
        '</div>' +
        '<span style="position:absolute;left:-1px;right:-1px;top:-3px;height:6px;border-radius:50%;border:1.2px solid rgba(140,155,150,.6);border-bottom-color:rgba(255,255,255,.9)"></span>' +
        '<span style="position:absolute;left:-6px;top:-4px;width:10px;height:8px;border-radius:60% 0 0 60%;border:1.2px solid rgba(140,155,150,.6);border-right:none;background:rgba(255,255,255,.3)"></span>' +
      '</div></div>');
  }

  function pour(wrap, col, from, to, D, side) {
    var cup = wrap.querySelector('[data-cup]'), layers = cup.querySelector('[data-layers]'), surf = cup.querySelector('[data-surf]'), men = cup.querySelector('[data-men]');
    var ease = 'cubic-bezier(.45,.05,.4,1)', BL = 34, rise = 'cubic-bezier(.3,.1,.5,1)';
    var layer = node('<div style="position:absolute;left:0;right:0;bottom:calc(' + from + '% - ' + BL + 'px);height:0;background:linear-gradient(to top,' + col.a + '00 0,' + col.a + '55 ' + (BL * .45) + 'px,' + col.a + 'cc ' + (BL * .8) + 'px,' + col.a + ' ' + BL + 'px,' + col.a + ' calc(100% - 10px),' + col.b + ' 100%)"></div>');
    layers.appendChild(layer);
    var fin = (px(to - from) + BL) + 'px';
    layer.animate([{ height: BL + 'px', opacity: 0 }, { height: BL + 'px', opacity: 0, offset: .24 }, { height: (BL + 4) + 'px', opacity: 1, offset: .3 }, { height: fin, opacity: 1, offset: .82, easing: rise }, { height: fin, opacity: 1 }], { duration: D, easing: 'linear', fill: 'forwards' });
    var mix = node('<span style="position:absolute;left:0;right:0;bottom:calc(' + from + '% - 46px);height:46px;background:linear-gradient(to top,' + col.a + '00,' + col.a + '33);opacity:0"></span>');
    layers.insertBefore(mix, layer);
    mix.animate([{ opacity: 0 }, { opacity: 0, offset: .36 }, { opacity: 1 }], { duration: D * 1.4, fill: 'forwards' });
    surf.animate([{ bottom: from + '%' }, { bottom: from + '%', offset: .24 }, { bottom: (from + 1) + '%', offset: .3 }, { bottom: to + '%', offset: .82, easing: rise }, { bottom: to + '%' }], { duration: D, easing: 'linear', fill: 'forwards' });
    setTimeout(function () { men.style.background = col.b; }, D * .36);

    var pitcher = buildBeaker(col, side); wrap.appendChild(pitcher);
    var bk = pitcher.querySelector('[data-bk]');
    bk.animate([
      { opacity: 0, transform: 'translate(36px,-14px) rotate(0deg)' },
      { opacity: 1, transform: 'translate(0,0) rotate(-18deg)', offset: .12 },
      { opacity: 1, transform: 'translate(0,0) rotate(-50deg)', offset: .2 },
      { opacity: 1, transform: 'translate(-2px,2px) rotate(-70deg)', offset: .78 },
      { opacity: 1, transform: 'translate(6px,-6px) rotate(-12deg)', offset: .9 },
      { opacity: 0, transform: 'translate(36px,-14px) rotate(0deg)' }
    ], { duration: D, easing: 'ease-in-out', fill: 'forwards' });
    pitcher.querySelector('[data-bl]').animate([
      { transform: 'rotate(0deg)', top: '30%' },
      { transform: 'rotate(18deg)', top: '26%', offset: .12 },
      { transform: 'rotate(50deg)', top: '26%', offset: .2 },
      { transform: 'rotate(70deg)', top: '62%', offset: .78 },
      { transform: 'rotate(12deg)', top: '82%', offset: .9 },
      { transform: 'rotate(0deg)', top: '84%' }
    ], { duration: D, easing: 'ease-in-out', fill: 'forwards' });

    var SVGW = W + 160;
    var svg = node('<svg width="' + SVGW + '" height="' + (SKY + H) + '" style="position:absolute;z-index:3;left:-40px;top:-' + SKY + 'px;overflow:visible;pointer-events:none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="mbg' + D + col.a.slice(1) + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="' + col.a + '"/><stop offset=".45" stop-color="' + col.b + '"/><stop offset=".6" stop-color="' + col.a + '"/><stop offset="1" stop-color="' + col.a + '"/></linearGradient></defs>' +
      '<path fill="url(#mbg' + D + col.a.slice(1) + ')"/><path fill="rgba(255,255,255,.45)"/></svg>');
    wrap.appendChild(svg);
    var body = svg.querySelectorAll('path')[0], shine = svg.querySelectorAll('path')[1];
    var ripple = node('<div style="position:absolute;z-index:3;left:' + (W / 2 + side * 2) + 'px;height:0;pointer-events:none;opacity:0">' +
      '<span style="position:absolute;left:0;bottom:-4px;width:34px;height:9px;border-radius:50%;border:2px solid ' + col.b + ';animation:mbRing .5s ease-out infinite"></span>' +
      '<span style="position:absolute;left:0;bottom:-4px;width:34px;height:9px;border-radius:50%;border:2px solid ' + col.a + ';animation:mbRing .5s ease-out .25s infinite"></span>' +
      [[-12, -12, 2.5, 0], [10, -16, 2, .15], [-4, -18, 2, .3], [14, -8, 2.5, .4]].map(function (d) {
        return '<span style="position:absolute;left:0;bottom:0;width:' + d[2] * 2 + 'px;height:' + d[2] * 2 + 'px;margin-left:-' + d[2] + 'px;border-radius:50%;background:' + col.a + ';--x:' + d[0] + 'px;--y:' + d[1] + 'px;animation:mbDrop .55s ease-out ' + d[3] + 's infinite"></span>';
      }).join('') + '</div>');
    wrap.appendChild(ripple);
    var liq = cup.querySelector('[data-liq]');
    var t0 = performance.now(), sx = W / 2 + side * 21 + 40, sy = 4, ex = W / 2 + side * 2 + 40;
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    return new Promise(function (resolve) {
      function frame(now) {
        var p = (now - t0) / D;
        var surfY = SKY + (H - BASE) - parseFloat(getComputedStyle(surf).bottom || 0);
        var head = clamp((p - .21) / .08), tail = clamp((p - .78) / .1);
        ripple.style.bottom = (H - surfY + SKY) + 'px';
        ripple.style.opacity = head >= 1 && tail <= 0 ? 1 : 0;
        if (head > tail) {
          var cx = ex - side * 6, cy = sy + 4, ey = surfY, L = [], R = [], S = [], n = 22;
          for (var i = 0; i <= n; i++) {
            var s = tail + (head - tail) * i / n, u = 1 - s;
            var x = u * u * sx + 2 * u * s * cx + s * s * ex, y = u * u * sy + 2 * u * s * cy + s * s * ey;
            var dx = 2 * u * (cx - sx) + 2 * s * (ex - cx), dy = 2 * u * (cy - sy) + 2 * s * (ey - cy), m = Math.hypot(dx, dy) || 1;
            var w = (6.5 - 3 * s) * (1 + .1 * Math.sin(now / 45 + s * 14)) / 2;
            var nx = -dy / m, ny = dx / m;
            L.push((x + nx * w).toFixed(1) + ' ' + (y + ny * w).toFixed(1));
            R.unshift((x - nx * w).toFixed(1) + ' ' + (y - ny * w).toFixed(1));
            S.push((x + nx * w * .25).toFixed(1) + ' ' + (y + ny * w * .25).toFixed(1));
          }
          body.setAttribute('d', 'M' + L.join(' L') + ' L' + R.join(' L') + 'Z');
          var S2 = S.map(function (q) { var a = q.split(' '); return (parseFloat(a[0]) + .9) + ' ' + a[1]; }).reverse();
          shine.setAttribute('d', 'M' + S.join(' L') + ' L' + S2.join(' L') + 'Z');
        } else { body.setAttribute('d', ''); shine.setAttribute('d', ''); }
        if (p < 1) requestAnimationFrame(frame);
        else { svg.remove(); ripple.remove(); pitcher.remove(); resolve(); }
      }
      requestAnimationFrame(frame);
    });
  }

  function play(genre, opts) {
    if (typeof opts === 'number') opts = { phaseMs: opts / 2 };
    opts = opts || {};
    var D = opts.phaseMs || 3300, names = opts.names || [];
    ensureStyle();
    var top = opts.secondGenre != null ? TOPPINGS[pick(opts.secondGenre)] : TOPPINGS[pick(genre)];
    var first = opts.firstGenre != null ? TOPPINGS[pick(opts.firstGenre)] : MATCHA;
    var labels = opts.labels || [];
    var l1 = labels[0] || (names[0] ? names[0] + '님의 취향을 붓는 중' : '취향을 붓는 중');
    var l2 = labels[1] || (names[1] ? names[1] + '님의 취향을 붓는 중' : '오늘의 장르를 붓는 중');
    var el = document.createElement('div');
    el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;padding-top:' + SKY + 'px;' +
      'background:linear-gradient(#F4F2EE,#E9E6E0);font-family:inherit;overflow:hidden';
    var wrap = build();
    var text = node('<div style="display:flex;flex-direction:column;align-items:center;gap:4px;color:#37402F;text-align:center">' +
      '<strong data-label style="font-size:16px;font-weight:700;transition:opacity .25s"></strong>' +
      '<span style="font-size:12px;letter-spacing:1.5px;opacity:.7">' + (opts.caption || 'Blending your taste') + '</span></div>');
    el.appendChild(wrap); el.appendChild(text);
    var label = text.querySelector('[data-label]');
    function say(s) { label.style.opacity = 0; setTimeout(function () { label.innerHTML = s + '<span class="mb-dots"></span>'; label.style.opacity = 1; }, 200); }
    document.body.appendChild(el);
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'both' });
    say(l1);
    return pour(wrap, first, 50, 70, D, -1)
      .then(function () { say(l2); return pour(wrap, top, 70, 84, D, 1); })
      .then(function () { return wait(300); })
      .then(function () { return el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).finished; })
      .then(function () { el.remove(); });
  }
  // 페이지 안에 넣어 계속 반복 재생: var stop = MatchaBlend.embed(요소, { genres: ['로맨스','코미디'] })
  function embed(host, opts) {
    opts = opts || {};
    ensureStyle();
    var D = opts.phaseMs || 2600, genres = opts.genres || ['로맨스', '코미디', '판타지', '액션'], gi = 0, alive = true;
    host.style.position = host.style.position || 'relative';
    host.style.paddingTop = SKY + 'px';
    host.style.display = 'flex'; host.style.justifyContent = 'center';
    function round() {
      if (!alive || !host.isConnected) return;
      host.innerHTML = '';
      var wrap = build(); host.appendChild(wrap);
      wrap.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: 'both' });
      var g = genres[gi++ % genres.length];
      pour(wrap, MATCHA, 50, 70, D, -1)
        .then(function () { return alive && pour(wrap, TOPPINGS[pick(g)], 70, 84, D, 1); })
        .then(function () { return wait(1600); })
        .then(function () { return alive && wrap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).finished; })
        .then(round, round);
    }
    round();
    return function () { alive = false; host.innerHTML = ''; };
  }
  window.MatchaBlend = { play: play, pick: pick, embed: embed };
})();
