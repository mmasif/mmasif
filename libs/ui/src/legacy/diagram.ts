// @ts-nocheck
/**
 * Diagram engine from the classic mmasif.com site, ported as-is (strangler-fig migration: wrap the
 * proven code first, refactor to typed Angular later). Draws nodes and edges into an SVG and plays
 * a sequence of steps. createDiagramKit() returns mount/N plus dispose() so a component can stop
 * every timer and observer when it is destroyed.
 */
export function createDiagramKit() {
  var SVGNS = 'http://www.w3.org/2000/svg';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = [];
  function el(name, attrs, parent) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function Diagram(svg, spec) {
    this.svg = svg; this.spec = spec; this.nodes = {}; this.edges = {};
    this.timer = null; this.visible = false; this.active = !spec.lazy; this.i = 0;
    this.draw();
  }
  Diagram.prototype.anchor = function (a, b, dir) {
    var ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
    var dx = bx - ax, dy = by - ay;
    if (dir === 'h' || (dir !== 'v' && Math.abs(dx) * 0.55 >= Math.abs(dy))) {
      return dx > 0 ? [[a.x + a.w, ay], [b.x, by], 'h'] : [[a.x, ay], [b.x + b.w, by], 'h'];
    }
    return dy > 0 ? [[ax, a.y + a.h], [bx, b.y], 'v'] : [[ax, a.y], [bx, b.y + b.h], 'v'];
  };
  Diagram.prototype.path = function (e) {
    var a = this.spec.nodes[e.from], b = this.spec.nodes[e.to];
    if (e.d) return e.d;
    var p = this.anchor(a, b, e.dir || this.spec.dir), s = p[0], t = p[1];
    if (p[2] === 'h') {
      var mx = (s[0] + t[0]) / 2;
      return 'M' + s[0] + ',' + s[1] + ' C' + mx + ',' + s[1] + ' ' + mx + ',' + t[1] + ' ' + t[0] + ',' + t[1];
    }
    var my = (s[1] + t[1]) / 2;
    return 'M' + s[0] + ',' + s[1] + ' C' + s[0] + ',' + my + ' ' + t[0] + ',' + my + ' ' + t[0] + ',' + t[1];
  };
  Diagram.prototype.draw = function () {
    var svg = this.svg, spec = this.spec, self = this;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', '0 0 ' + spec.w + ' ' + spec.h);
    (spec.groups || []).forEach(function (g) {
      el('rect', { class: 'group', x: g.x, y: g.y, width: g.w, height: g.h, rx: 12 }, svg);
      var t = el('text', { class: 'group-label', x: g.x + 12, y: g.y + 18 }, svg); t.textContent = g.label;
    });
    var eg = el('g', {}, svg);
    (spec.edges || []).forEach(function (e) {
      self.edges[e.id] = el('path', { class: 'edge' + (e.loop ? ' loop' : ''), d: self.path(e) }, eg);
    });
    this.packets = el('g', {}, svg);
    Object.keys(spec.nodes).forEach(function (id) {
      var n = spec.nodes[id];
      var g = el('g', { class: 'node' + (n.hub ? ' hub' : '') }, svg);
      el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 9 }, g);
      var cy = n.y + n.h / 2 + (n.sub ? -2 : 4.5);
      var t = el('text', { x: n.x + n.w / 2, y: cy, 'text-anchor': 'middle' }, g); t.textContent = n.label;
      if (n.sub) { var s = el('text', { class: 'sub', x: n.x + n.w / 2, y: cy + 15, 'text-anchor': 'middle' }, g); s.textContent = n.sub; self.nodes[id + ':sub'] = s; }
      self.nodes[id] = g;
    });
  };
  Diagram.prototype.packet = function (edgeId, back, dur) {
    var path = this.edges[edgeId]; if (!path) return;
    var len = path.getTotalLength();
    var dot = el('circle', { r: 4, class: 'packet' + (back ? ' back' : '') }, this.packets);
    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur);
      var pt = path.getPointAtLength((back ? 1 - p : p) * len);
      dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
      if (p < 1) requestAnimationFrame(step); else dot.remove();
    }
    requestAnimationFrame(step);
  };
  Diagram.prototype.clear = function () {
    var self = this;
    Object.keys(this.spec.nodes).forEach(function (id) { self.nodes[id].classList.remove('on', 'done'); });
    Object.keys(this.edges).forEach(function (id) { self.edges[id].classList.remove('on'); });
  };
  Diagram.prototype.apply = function (s) {
    var self = this;
    Object.keys(this.spec.nodes).forEach(function (id) {
      var g = self.nodes[id];
      if (g.classList.contains('on')) { g.classList.remove('on'); g.classList.add('done'); }
    });
    Object.keys(this.edges).forEach(function (id) { self.edges[id].classList.remove('on'); });
    (s.reset ? Object.keys(this.spec.nodes) : []).forEach(function (id) { self.nodes[id].classList.remove('done'); });
    (s.on || []).forEach(function (id) { self.nodes[id].classList.remove('done'); self.nodes[id].classList.add('on'); });
    (s.edges || []).forEach(function (id) {
      var back = id.charAt(0) === '<'; var eid = back ? id.slice(1) : id;
      if (self.edges[eid]) { self.edges[eid].classList.add('on'); if (!reduced) self.packet(eid, back, (s.ms || 1300) * 0.7); }
    });
    (s.subs || []).forEach(function (p) { var t = self.nodes[p[0] + ':sub']; if (t) t.textContent = p[1]; });
    if (this.spec.onStep) this.spec.onStep(s, this);
  };
  Diagram.prototype.run = function () {
    var self = this;
    this.stop();
    var steps = this.spec.steps;
    if (reduced) { this.clear(); steps.forEach(function (s) { self.apply(s); }); return; }
    function next() {
      if (!self.visible || !self.active) return;
      var s = steps[self.i % steps.length];
      if (self.i % steps.length === 0) self.clear();
      self.apply(s);
      self.i++;
      self.timer = setTimeout(next, s.ms || 1300);
    }
    next();
  };
  Diagram.prototype.stop = function () { clearTimeout(this.timer); this.timer = null; };
  Diagram.prototype.setActive = function (on) { this.active = on; if (on) this.run(); else this.stop(); };
  Diagram.prototype.restart = function (spec) { this.stop(); this.spec = spec; this.nodes = {}; this.edges = {}; this.i = 0; this.draw(); this.run(); };

  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var d = en.target.__diagram; if (!d) return;
      d.visible = en.isIntersecting;
      if (d.visible && d.active) { if (!d.timer) d.run(); } else d.stop();
    });
  }, { threshold: 0.25 });
  function mount(id, spec) {
    var svg = document.getElementById(id);
    var d = new Diagram(svg, spec);
    all.push(d);
    svg.__diagram = d;
    watcher.observe(svg);
    return d;
  }
  function N(x, y, w, h, label, sub, extra) { var n = { x: x, y: y, w: w, h: h, label: label, sub: sub }; for (var k in extra) n[k] = extra[k]; return n; }


  function dispose() { all.forEach(function (d) { d.stop(); }); watcher.disconnect(); }
  return { mount: mount, N: N, Diagram: Diagram, dispose: dispose, reduced: reduced };
}
