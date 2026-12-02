(function () {
  'use strict';
  const body = document.body;
  if (!body || !body.classList.contains('arkan-creative')) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rain = document.createElement('div');
  rain.className = 'arkan-treasure-rain';
  rain.setAttribute('aria-hidden', 'true');

  const items = [];
  const count = window.matchMedia('(max-width: 600px)').matches ? 13 : 25;
  const kinds = ['note', 'coin', 'diamond'];
  const random = (min, max) => min + Math.random() * (max - min);
  const viewportWidth = () => document.documentElement.clientWidth;
  const viewportHeight = () => window.innerHeight;

  for (let i = 0; i < count; i++) {
    const kind = kinds[i % kinds.length];
    const el = document.createElement('span');
    el.className = 'arkan-falling-treasure arkan-falling-' + kind;
    if (kind === 'note') {
      el.innerHTML = '<span class="note-inner"><span class="note-seal">$</span><b>100</b><small>THE UNITED STATES OF AMERICA</small><i></i><span class="note-serial">A 04268193 B</span></span>';
    } else if (kind === 'coin') {
      el.innerHTML = '<span class="coin-inner"><b>$</b><i></i></span>';
    } else {
      el.innerHTML = '<span class="diamond-crown"></span><span class="diamond-facet"></span><span class="diamond-glint"></span>';
    }
    rain.appendChild(el);

    const width = kind === 'note' ? 66 : kind === 'coin' ? 30 : 27;
    const x = random(0, Math.max(1, viewportWidth() - width));
    items.push({
      el, kind, width, x,
      y: random(-viewportHeight(), viewportHeight()),
      vx: random(-13, 13),
      vy: random(27, 49),
      gravity: random(1.2, 3.4),
      angle: random(-20, 20),
      spin: random(-19, 19),
      flutter: random(5, 13),
      phase: random(0, Math.PI * 2),
      scale: random(.76, 1.12),
      wobble: random(.8, 1.5)
    });
  }
  body.prepend(rain);

  const panel = body.querySelector('main.frame') ||
    body.querySelector('.auth-container > .glass-card');
  if (panel && !panel.querySelector('.arkan-vault-frame')) {
    const frame = document.createElement('div');
    frame.className = 'arkan-vault-frame';
    frame.setAttribute('aria-hidden', 'true');
    ['top-left', 'top-right', 'bottom-left', 'bottom-right'].forEach(pos => {
      const gem = document.createElement('span');
      gem.className = 'arkan-frame-diamond ' + pos;
      frame.appendChild(gem);
    });
    ['top-a', 'top-b', 'bottom-a', 'bottom-b', 'left-a', 'right-a'].forEach(pos => {
      const note = document.createElement('span');
      note.className = 'arkan-frame-note ' + pos;
      note.innerHTML = '<i></i><b>$</b><small>100</small>';
      frame.appendChild(note);
    });
    ['top-mid', 'bottom-mid', 'left-mid', 'right-mid'].forEach(pos => {
      const gem = document.createElement('span');
      gem.className = 'arkan-frame-edge-gem ' + pos;
      frame.appendChild(gem);
    });
    panel.appendChild(frame);
    panel.classList.add('arkan-vault-panel');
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