// @ts-nocheck
/**
 * Small animation helpers from the classic site. Each returns a dispose function so components
 * can clean up timers, animation frames and listeners when they are destroyed (important in a
 * single-page app, where pages come and go without a reload).
 */
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Hero background: a living network of agents that reacts to the pointer. */
export function networkBackground(canvas: HTMLCanvasElement, hoverArea: HTMLElement): () => void {
  var ctx = canvas.getContext('2d'), root = document.documentElement, alive = true, raf = 0;
  var pts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), mouse = { x: -999, y: -999 };
  function size() {
    var r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, W * H / 16000));
    pts = [];
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, hot: Math.random() < .12 });
  }
  function colors() {
    var light = root.getAttribute('data-theme') === 'light';
    return { line: light ? '109,62,240' : '167,139,250', dot: light ? 'rgba(27,23,19,.35)' : 'rgba(245,241,234,.45)', hot: light ? '#d9572f' : '#f07a54' };
  }
  function draw() {
    if (!alive) return;
    var c = colors(), still = reduced();
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!still) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { p.x += dx * .012; p.y += dy * .012; }
      }
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, dist = Math.sqrt(ex * ex + ey * ey);
        if (dist < 130) {
          ctx.strokeStyle = 'rgba(' + c.line + ',' + (1 - dist / 130) * .35 + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    for (var k = 0; k < pts.length; k++) {
      var o = pts[k];
      ctx.fillStyle = o.hot ? c.hot : c.dot;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.hot ? 2.4 : 1.5, 0, Math.PI * 2); ctx.fill();
    }
    if (!still) raf = requestAnimationFrame(draw);
  }
  function move(e) { var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }
  size(); draw();
  window.addEventListener('resize', size);
  hoverArea.addEventListener('pointermove', move);
  return function () { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', size); hoverArea.removeEventListener('pointermove', move); };
}

/** Typing tagline that cycles through words. */
export function typeWords(el: HTMLElement, words: string[]): () => void {
  var timer = 0, w = 0, i = words[0].length, deleting = true;
  if (reduced()) return function () {};
  function tick() {
    var word = words[w];
    if (deleting) { i--; if (i <= 0) { deleting = false; w = (w + 1) % words.length; } }
    else { i++; if (i >= words[w].length) { deleting = true; el.textContent = words[w]; timer = setTimeout(tick, 2200); return; } }
    el.textContent = words[w].slice(0, Math.max(0, i)) || '\u200b';
    timer = setTimeout(tick, deleting ? 35 : 70);
  }
  timer = setTimeout(tick, 2600);
  return function () { clearTimeout(timer); };
}

/** Counts a number up from 0 (elements with data-count and optional data-suffix). */
export function countUp(root: ParentNode, delay = 700): () => void {
  var t = setTimeout(function () {
    root.querySelectorAll('[data-count]').forEach(function (el) {
      var target = +el.getAttribute('data-count'), suffix = el.getAttribute('data-suffix') || '';
      if (reduced()) { el.textContent = target + suffix; return; }
      var start = null;
      function step(now) { if (!start) start = now; var p = Math.min(1, (now - start) / 1600); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }, delay);
  return function () { clearTimeout(t); };
}

/** Fades elements with .reveal in as they scroll into view (and draws the #flow line). */
export function reveal(root: ParentNode): () => void {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.id === 'flow') en.target.style.setProperty('--p', 1);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  root.querySelectorAll('.reveal, #flow').forEach(function (el) { io.observe(el); });
  return function () { io.disconnect(); };
}
