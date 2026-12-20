(function () {
  'use strict';
  const body = document.body;
  if (!body || !body.classList.contains('befarma-creative')) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rain = document.createElement('div');
  rain.className = 'befarma-treasure-rain';
  rain.setAttribute('aria-hidden', 'true');

  const items = [];
  const count = window.matchMedia('(max-width: 600px)').matches ? 16 : 30;
  const kinds = ['note', 'note', 'coin', 'diamond', 'note', 'coin'];
  const random = (min, max) => min + Math.random() * (max - min);
  const viewportWidth = () => document.documentElement.clientWidth;
  const viewportHeight = () => window.innerHeight;

  for (let i = 0; i < count; i++) {
    const kind = kinds[i % kinds.length];
    const el = document.createElement('span');
    el.className = 'befarma-falling-treasure befarma-falling-' + kind;
    if (kind === 'note') {
      el.innerHTML = '<span class="note-inner"><span class="note-seal">$</span><b>100</b><small>THE UNITED STATES OF AMERICA</small><i></i><span class="note-serial">A 04268193 B</span></span>';
    } else if (kind === 'coin') {
      el.innerHTML = '<span class="coin-inner"><b>$</b><i></i></span>';
    } else {
      el.innerHTML = "<svg class=\"befarma-gem-svg\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\">\n  <polygon points=\"17,17 39,5 81,5 103,17 117,43 60,115 3,43\" fill=\"#a9d9ed\" stroke=\"#fff\" stroke-width=\"2\"/>\n  <polygon points=\"39,5 81,5 91,22 29,22\" fill=\"#faffff\"/>\n  <polygon points=\"17,17 39,5 29,22 3,43\" fill=\"#d9f5ff\"/>\n  <polygon points=\"39,5 60,5 60,43 29,22\" fill=\"#fff\" fill-opacity=\".92\"/>\n  <polygon points=\"60,5 81,5 91,22 60,43\" fill=\"#8fc7e8\" fill-opacity=\".9\"/>\n  <polygon points=\"81,5 103,17 117,43 91,22\" fill=\"#c6e9f5\"/>\n  <polygon points=\"3,43 29,22 60,43 60,115\" fill=\"#f8ffff\" fill-opacity=\".78\"/>\n  <polygon points=\"29,22 60,43 60,115\" fill=\"#b9e8f7\" fill-opacity=\".88\"/>\n  <polygon points=\"60,43 91,22 117,43 60,115\" fill=\"#8c75c5\" fill-opacity=\".64\"/>\n  <polygon points=\"60,43 91,22 60,5\" fill=\"#e7f8ff\" fill-opacity=\".62\"/>\n  <path d=\"M17 17L39 5H81L103 17L117 43L60 115L3 43Z M3 43H117 M29 22H91 M60 5V43 M29 22L60 43L91 22 M60 43V115\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".78\" stroke-width=\"1.5\"/>\n  <path d=\"M13 38L25 20L40 12L55 12\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-opacity=\".88\"/>\n  <circle cx=\"25\" cy=\"21\" r=\"3.5\" fill=\"#fff\"/>\n</svg>";
    }
    rain.appendChild(el);

    const width = kind === 'note' ? 66 : kind === 'coin' ? 30 : 27;
    const x = random(0, Math.max(1, viewportWidth() - width));
    items.push({
      el, kind, width, x,
      y: random(-viewportHeight(), viewportHeight()),
      vx: random(-13, 13),
      vy: random(24, 42),
      gravity: random(1.0, 2.8),
      angle: random(-20, 20),
      spin: random(-19, 19),
      flutter: random(7, 16),
      phase: random(0, Math.PI * 2),
      scale: random(.76, 1.12),
      wobble: random(.8, 1.5)
    });
  }
  body.prepend(rain);

  const panel = body.querySelector('main.frame') ||
    body.querySelector('.auth-container > .glass-card');
  if (panel && !panel.querySelector('.befarma-vault-frame')) {
    const frame = document.createElement('div');
    frame.className = 'befarma-vault-frame';
    frame.setAttribute('aria-hidden', 'true');
    ['top-left', 'top-right', 'bottom-left', 'bottom-right'].forEach(pos => {
      const gem = document.createElement('span');
      gem.className = 'befarma-frame-diamond ' + pos;
      gem.innerHTML = "<svg class=\"befarma-gem-svg\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\">\n  <polygon points=\"17,17 39,5 81,5 103,17 117,43 60,115 3,43\" fill=\"#a9d9ed\" stroke=\"#fff\" stroke-width=\"2\"/>\n  <polygon points=\"39,5 81,5 91,22 29,22\" fill=\"#faffff\"/>\n  <polygon points=\"17,17 39,5 29,22 3,43\" fill=\"#d9f5ff\"/>\n  <polygon points=\"39,5 60,5 60,43 29,22\" fill=\"#fff\" fill-opacity=\".92\"/>\n  <polygon points=\"60,5 81,5 91,22 60,43\" fill=\"#8fc7e8\" fill-opacity=\".9\"/>\n  <polygon points=\"81,5 103,17 117,43 91,22\" fill=\"#c6e9f5\"/>\n  <polygon points=\"3,43 29,22 60,43 60,115\" fill=\"#f8ffff\" fill-opacity=\".78\"/>\n  <polygon points=\"29,22 60,43 60,115\" fill=\"#b9e8f7\" fill-opacity=\".88\"/>\n  <polygon points=\"60,43 91,22 117,43 60,115\" fill=\"#8c75c5\" fill-opacity=\".64\"/>\n  <polygon points=\"60,43 91,22 60,5\" fill=\"#e7f8ff\" fill-opacity=\".62\"/>\n  <path d=\"M17 17L39 5H81L103 17L117 43L60 115L3 43Z M3 43H117 M29 22H91 M60 5V43 M29 22L60 43L91 22 M60 43V115\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".78\" stroke-width=\"1.5\"/>\n  <path d=\"M13 38L25 20L40 12L55 12\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-opacity=\".88\"/>\n  <circle cx=\"25\" cy=\"21\" r=\"3.5\" fill=\"#fff\"/>\n</svg>";
      frame.appendChild(gem);
    });
    ['top-a', 'top-b', 'bottom-a', 'bottom-b', 'left-a', 'right-a'].forEach(pos => {
      const note = document.createElement('span');
      note.className = 'befarma-frame-note ' + pos;
      note.innerHTML = '<i></i><b>$</b><small>100</small>';
      frame.appendChild(note);
    });
    ['top-mid', 'bottom-mid', 'left-mid', 'right-mid'].forEach(pos => {
      const gem = document.createElement('span');
      gem.className = 'befarma-frame-edge-gem ' + pos;
      gem.innerHTML = "<svg class=\"befarma-gem-svg\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\">\n  <polygon points=\"17,17 39,5 81,5 103,17 117,43 60,115 3,43\" fill=\"#a9d9ed\" stroke=\"#fff\" stroke-width=\"2\"/>\n  <polygon points=\"39,5 81,5 91,22 29,22\" fill=\"#faffff\"/>\n  <polygon points=\"17,17 39,5 29,22 3,43\" fill=\"#d9f5ff\"/>\n  <polygon points=\"39,5 60,5 60,43 29,22\" fill=\"#fff\" fill-opacity=\".92\"/>\n  <polygon points=\"60,5 81,5 91,22 60,43\" fill=\"#8fc7e8\" fill-opacity=\".9\"/>\n  <polygon points=\"81,5 103,17 117,43 91,22\" fill=\"#c6e9f5\"/>\n  <polygon points=\"3,43 29,22 60,43 60,115\" fill=\"#f8ffff\" fill-opacity=\".78\"/>\n  <polygon points=\"29,22 60,43 60,115\" fill=\"#b9e8f7\" fill-opacity=\".88\"/>\n  <polygon points=\"60,43 91,22 117,43 60,115\" fill=\"#8c75c5\" fill-opacity=\".64\"/>\n  <polygon points=\"60,43 91,22 60,5\" fill=\"#e7f8ff\" fill-opacity=\".62\"/>\n  <path d=\"M17 17L39 5H81L103 17L117 43L60 115L3 43Z M3 43H117 M29 22H91 M60 5V43 M29 22L60 43L91 22 M60 43V115\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".78\" stroke-width=\"1.5\"/>\n  <path d=\"M13 38L25 20L40 12L55 12\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-opacity=\".88\"/>\n  <circle cx=\"25\" cy=\"21\" r=\"3.5\" fill=\"#fff\"/>\n</svg>";
      frame.appendChild(gem);
    });
    panel.appendChild(frame);
    panel.classList.add('befarma-vault-panel');
  }

  if (reduceMotion) return;

  let last = performance.now();
  let raf = 0;
  let paused = document.hidden;
  function animate(now) {
    if (paused) return;
    const dt = Math.min((now - last) / 1000, .035);
    last = now;
    const w = viewportWidth();
    const h = viewportHeight();

    for (const item of items) {
      const wind = Math.sin(now / 2300 + item.phase) * item.flutter;
      item.vy += item.gravity * dt;
      item.y += item.vy * dt;
      item.x += (item.vx + wind) * dt;
      item.angle += item.spin * dt * (item.kind === 'note' ? 1.25 : .72);

      // Soft side-wall impact: reverse horizontal momentum and lose a little energy.
      if (item.x <= 0) {
        item.x = 0;
        item.vx = Math.abs(item.vx) * .82 + 4;
        item.spin = Math.abs(item.spin) * .72;
      } else if (item.x + item.width >= w) {
        item.x = Math.max(0, w - item.width);
        item.vx = -Math.abs(item.vx) * .82 - 4;
        item.spin = -Math.abs(item.spin) * .72;
      }

      if (item.y > h + 100) {
        item.y = random(-210, -75);
        item.x = random(0, Math.max(1, w - item.width));
        item.vx = random(-13, 13);
        item.vy = random(25, 45);
        item.gravity = random(1.2, 3.4);
        item.angle = random(-22, 22);
      }

      const flutterAngle = item.kind === 'note'
        ? Math.sin(now / 390 + item.phase) * 13
        : Math.sin(now / 900 + item.phase) * 4;
      const flip = item.kind === 'note'
        ? ' rotateY(' + (Math.sin(now / 510 + item.phase) * 24).toFixed(1) + 'deg)'
        : '';
      item.el.style.transform =
        'translate3d(' + item.x.toFixed(1) + 'px,' + item.y.toFixed(1) +
        'px,0) rotate(' + (item.angle + flutterAngle).toFixed(1) +
        'deg) scale(' + item.scale.toFixed(2) + ')' + flip;
      item.el.style.opacity = String(Math.min(.9, .57 + item.scale * .2));
    }
    raf = requestAnimationFrame(animate);
  }

  function start() {
    if (paused || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(animate);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (paused) stop();
    else start();
  });
  window.addEventListener('resize', () => {
    const maxX = Math.max(0, viewportWidth() - 70);
    items.forEach(item => { item.x = Math.min(item.x, maxX); });
  }, { passive: true });
  start();
})();