/* =====================================================================
   Salt Shaker Studio: motion layer. Loads after js/site.js.
   Nothing is hidden unless this script runs, so without JavaScript (or
   with reduced motion turned on) the page is simply the static site.
   ===================================================================== */
(function () {
  'use strict';
  if (!window.SSS || window.SSS.reducedMotion || !('IntersectionObserver' in window)) return;
  if (!window.CSS || !CSS.supports('translate', '0px')) return;

  function all(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  var scrollLinked = CSS.supports('animation-timeline', 'view()');
  document.documentElement.classList.add('fx');

  /* ---------- Wallpaper microbes (one-colour pixel grids) ---------- */
  var BUGS = [
    ['.....#.....', '.#...#...#.', '..#.###.#..', '...#####...', '..##.####..', '#######.###', '..#######..', '...#.###...', '..#.###.#..', '.#...#...#.', '.....#.....'],
    ['..###......', '.#####.##..', '.##.######.', '.######.##.', '..########.', '.####.###..', '##.#####...', '#########..', '.###.#.###.', '.....#####.', '......###..'],
    ['.......###.', '......#####', '.....##.###', '....##.###.', '...######..', '..######...', '.##.###....', '##.###.....', '#####......', '.###.......', '...........']
  ];
  /* kind, x %, y vh, size px, opacity, travel vh, spin deg. Bigger = closer = faster. */
  var FIELD = [
    [0, 3, 22, 66, .13, -90, 50], [1, 91, 12, 44, .09, -45, -30], [2, 47, 60, 55, .10, -70, 40],
    [1, 5, 95, 88, .13, -130, -60], [2, 93, 80, 77, .13, -110, 70], [0, 60, 104, 33, .08, -40, 30],
    [0, 92, 150, 99, .13, -150, -80], [2, 2, 158, 44, .09, -80, 60], [1, 40, 140, 55, .10, -95, -40],
    [2, 6, 215, 88, .12, -160, 90], [1, 94, 205, 66, .11, -130, 50]
  ];
  var wall = document.createElement('div');
  wall.className = 'fx-wall';
  wall.setAttribute('aria-hidden', 'true');
  wall.innerHTML = FIELD.map(function (f) {
    var d = '';
    BUGS[f[0]].forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) if (row[x] === '#') d += 'M' + x + ' ' + y + 'h1v1h-1z';
    });
    return '<span class="fx-bug" style="--x:' + f[1] + '%;--y:' + f[2] + 'vh;--s:' + f[3] + 'px;--o:' + f[4] + ';--t:' + f[5] + 'vh;--r:' + f[6] + 'deg">' +
      '<svg viewBox="0 0 11 11" shape-rendering="crispEdges"><path fill="currentColor" d="' + d + '"/></svg></span>';
  }).join('');
  document.body.insertBefore(wall, document.body.firstChild);

  /* ---------- Entrances ----------
     Only things still below the fold are hidden; they play once on arrival. */
  var watch = [];
  function enter(sel, cls, onGo) { all(sel).forEach(function (el) { watch.push({ el: el, cls: cls, onGo: onGo }); }); }

  function onceEnds(el, classes) {
    el.addEventListener('animationend', function done(e) {
      if (e.target !== el || e.pseudoElement) return;
      el.removeEventListener('animationend', done);
      el.classList.remove.apply(el.classList, classes);
    });
  }
  function play(el, cls) { if (el) { el.classList.add(cls); onceEnds(el, [cls]); } }

  enter('.sec-h', 'fx-head');
  enter('#softwareGrid .card', 'fx-card', function (el) { play(el.querySelector('.meter-track i'), 'fx-fill'); });
  enter('.sl-promo', 'fx-shade', typeDir);
  enter('#devblog .window', 'fx-shade');
  enter('.about', 'fx-shade', function (el) { play(el.querySelector('.about-photo'), 'fx-dialup'); });
  enter('.quarter', 'fx-card', function (el) {
    var tasks = el.querySelectorAll('.task');
    for (var i = 0; i < tasks.length; i++) tasks[i].style.setProperty('--fx-i', i);
    el.classList.add('fx-check');
    setTimeout(function () { el.classList.remove('fx-check'); }, 1000 + tasks.length * 80);
  });
  if (!scrollLinked || window.innerWidth < 961) enter('.quotes .entry', 'fx-card');
  enter('.connect .btn, .b88', 'fx-pop');

  /* Detail pages. Downloads, install commands and warning notices are left out
     on purpose: nobody should wait for those. */
  enter('.detail-body h2', 'fx-head');
  enter('.feature, .stat, .step3, .rk, .col, .shot-slider, .ba-before', 'fx-card');
  enter('.ba-after', 'fx-card', function (el) {
    var marks = el.querySelectorAll('mark');
    for (var i = 0; i < marks.length; i++) marks[i].style.setProperty('--fx-i', i);
    el.classList.add('fx-redact');
    setTimeout(function () { el.classList.remove('fx-redact'); }, 1200 + marks.length * 180);
  });
  enter('ol.steps li, ol.numbered li', 'fx-pop');

  /* ID papers. Charts are left alone: paper-charts.js already draws them on arrival. */
  enter('.paper-grid .card', 'fx-card');
  enter('.pp .window.reveal', 'fx-shade');

  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target, w = el._fx;
      io.unobserve(el);
      el.style.setProperty('--fx-d', (n++ * 0.07) + 's');
      onceEnds(el, [w.cls, 'fx-go']);
      el.classList.add('fx-go');
      if (w.onGo) w.onGo(el);
    });
  }, { rootMargin: '0px 0px -80px 0px' });

  /* measure everything first, then write, so the page lays out only once */
  var fold = window.innerHeight;
  watch.filter(function (w) {
    var r = w.el.getBoundingClientRect();
    return r.top > fold || (r.width === 0 && r.height === 0);
  }).forEach(function (w) {
    w.el._fx = w;
    w.el.classList.add(w.cls);
    io.observe(w.el);
  });

  /* ---------- Seasoning Lab: the DOS prompt runs "dir" ---------- */
  function typeDir(win) {
    var pre = win.querySelector('.sl-dir');
    if (!pre || !pre.offsetHeight) return;
    var full = pre.textContent, prompt = 'C:\\LAB> ', cmd = 'dir';
    if (full.indexOf(prompt + cmd) !== 0) return;
    var rest = full.slice(prompt.length + cmd.length).split('\n');
    pre.style.minHeight = pre.offsetHeight + 'px';
    pre.textContent = prompt;
    pre.classList.add('fx-cursor');
    var typed = 0, line = 0;
    setTimeout(function step() {
      if (typed < cmd.length) { pre.textContent += cmd[typed++]; setTimeout(step, 130); return; }
      if (++line < rest.length) { pre.textContent += '\n' + rest[line]; setTimeout(step, 140); return; }
      pre.classList.remove('fx-cursor');
      pre.style.minHeight = '';
    }, 750);
  }

  /* ---------- Software tabs: cards slide to their new places ---------- */
  var tabs = document.getElementById('filterTabs');
  if (tabs) {
    var before = null;
    var cards = all('#softwareGrid .card');
    tabs.addEventListener('click', function () {            /* capture: before the filter runs */
      before = cards.map(function (c) { return c.hidden ? null : c.getBoundingClientRect(); });
    }, true);
    tabs.addEventListener('click', function () {            /* bubble: after it ran */
      if (!before) return;
      var after = cards.map(function (c) { return c.hidden ? null : c.getBoundingClientRect(); });
      cards.forEach(function (c, i) {
        var a = before[i], b = after[i];
        if (!b || c.classList.contains('fx-card')) return;
        var ease = { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' };
        if (!a) c.animate([{ opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1 }], ease);
        else if (a.left !== b.left || a.top !== b.top) {
          c.animate([{ translate: (a.left - b.left) + 'px ' + (a.top - b.top) + 'px' }, { translate: '0px 0px' }], ease);
        }
      });
      before = null;
    });
  }

  /* ---------- Quiz: a right answer earns a shake of salt ---------- */
  var opts = document.getElementById('opts');
  if (opts) opts.addEventListener('click', function (e) {
    var b = e.target.closest('.opt');
    if (!b) return;
    setTimeout(function () {                                /* let the quiz mark the answer first */
      if (!b.classList.contains('is-right')) return;
      var r = b.getBoundingClientRect(), colours = ['#fff', '#fff', '#fff', '#ffd23f', '#86efac'];
      for (var i = 0; i < 22; i++) {
        var g = document.createElement('i');
        g.className = 'fx-grain';
        g.style.background = colours[i % colours.length];
        g.style.left = (r.left + r.width * Math.random()) + 'px';
        g.style.top = r.top + 'px';
        document.body.appendChild(g);
        var dx = (Math.random() - 0.5) * 160, up = -40 - Math.random() * 90;
        g.animate([
          { translate: '0px 0px', easing: 'cubic-bezier(.2,.7,.5,1)' },
          { translate: dx * 0.6 + 'px ' + up + 'px', offset: 0.35, easing: 'cubic-bezier(.5,0,.9,.6)' },
          { translate: dx + 'px 190px', opacity: 0 }
        ], { duration: 800 + Math.random() * 400, fill: 'forwards' }).onfinish = function () { this.remove(); }.bind(g);
      }
    }, 0);
  });

  /* ---------- The salt line ----------
     A shaker walks along the taskbar with your scroll position, leaving a
     line of salt: a progress bar in table salt. The canvas is tiny (one pixel
     per 3x3 cell, scaled up) and the loop sleeps whenever nothing moves. */
  var bar = document.querySelector('.taskbar');
  if (!bar) return;
  var CELL = 3;
  var rail = document.createElement('div');
  rail.className = 'fx-salt';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<canvas></canvas><span class="pix" data-pix="shaker"></span>';
  bar.insertBefore(rail, bar.firstChild);
  window.SSS.paintIcons(rail);
  var cv = rail.firstChild, ctx = cv.getContext('2d'), shaker = rail.lastChild;

  var W = 0, H = 0, widthPx = 0, maxScroll = 1, size = 32;
  var heap = [], shape = [], speck = [], grains = [];
  var pos = 0, pour = 0, raf = 0, last = 0;
  var MICROBES = ['#1f82e0', '#15994a', '#d97706', '#7b3fb5'];

  function measure() {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (rail.clientWidth !== widthPx) {
      widthPx = rail.clientWidth;
      W = cv.width = Math.floor(widthPx / CELL);
      size = shaker.offsetWidth;
      H = cv.height = Math.floor(rail.clientHeight / CELL);
      heap = []; shape = []; speck = [];
      for (var x = 0; x < W; x++) {
        heap[x] = 0;
        shape[x] = Math.min(2.8 + Math.sin(x * 0.13) * 0.9 + Math.sin(x * 0.047 + 2) * 1.1, (x + 1) * 0.5, (W - x) * 0.5);
        speck[x] = Math.random() < 0.09 ? MICROBES[Math.floor(Math.random() * 4)] : '';
      }
    }
    wake();
  }
  function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

  function frame(now) {
    var dt = last ? Math.min(3, (now - last) / 16.7) : 1;   /* 1 = one 60 Hz frame */
    last = now;
    var goal = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    var gap = goal - pos;
    pos = Math.abs(gap) < 0.0004 ? goal : pos + gap * (1 - Math.pow(0.86, dt));
    var want = gap > 0.0012 ? 1 : gap < -0.0012 ? -0.18 : 0;
    pour += (want - pour) * (1 - Math.pow(0.84, dt));
    if (Math.abs(pour) < 0.004 && want === 0) pour = 0;

    /* shaker: upright at rest, tipped over while pouring */
    var sx = pos * (widthPx - size - 2), lift = Math.max(0, pour) * size * 0.75, tilt = pour * 128;
    shaker.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + (-lift).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(1) + 'deg)';

    var rad = tilt * Math.PI / 180;
    var spoutX = (sx + size / 2 + Math.sin(rad) * size * 0.44) / CELL;
    var spoutY = H - (size / 2 + lift + Math.cos(rad) * size * 0.44) / CELL;
    if (pour > 0.55 && grains.length < 70) {
      for (var k = 0; k < 2; k++) grains.push({
        x: spoutX + Math.random() * 3 - 1, y: spoutY, vx: Math.random() * 0.5 - 0.1, vy: 0.1,
        c: Math.random() < 0.14 ? MICROBES[Math.floor(Math.random() * 4)] : '#fff'
      });
    }

    ctx.clearRect(0, 0, W, H);
    var edge = (sx + size / 2) / CELL, moving = false, x, h;
    for (x = 0; x < W; x++) {
      var t = Math.max(0, Math.min(shape[x], (edge - x) * 0.45));
      var d = t - heap[x];
      if (Math.abs(d) > 0.05) { heap[x] += d * (1 - Math.pow(0.88, dt)); moving = true; } else heap[x] = t;
    }
    ctx.fillStyle = '#141a24';                              /* outline, one cell thicker than the salt */
    for (x = 0; x < W; x++) {
      h = Math.max(Math.round(heap[x]), Math.round(heap[x - 1] || 0), Math.round(heap[x + 1] || 0));
      if (h > 0) ctx.fillRect(x, H - h - 1, 1, h + 1);
    }
    ctx.fillStyle = '#fff';
    for (x = 0; x < W; x++) { h = Math.round(heap[x]); if (h > 0) ctx.fillRect(x, H - h, 1, h); }
    for (x = 0; x < W; x++) if (speck[x] && heap[x] > 1.5) { ctx.fillStyle = speck[x]; ctx.fillRect(x, H - 1 - (x % 2), 1, 1); }

    for (var i = grains.length - 1; i >= 0; i--) {
      var g = grains[i];
      g.vy += 0.09 * dt; g.x += g.vx * dt; g.y += g.vy * dt;
      if (g.y >= H - (heap[Math.round(g.x)] || 0) || g.x < 0 || g.x >= W) { grains.splice(i, 1); continue; }
      ctx.fillStyle = '#141a24'; ctx.fillRect(Math.round(g.x), Math.round(g.y) + 1, 1, 1);
      ctx.fillStyle = g.c; ctx.fillRect(Math.round(g.x), Math.round(g.y), 1, 1);
    }

    raf = (pos !== goal || pour !== 0 || moving || grains.length) ? requestAnimationFrame(frame) : 0;
  }

  window.addEventListener('scroll', wake, { passive: true });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(measure);
    ro.observe(document.body);
    ro.observe(rail);
  } else {
    window.addEventListener('resize', measure);
    measure();
  }
})();
