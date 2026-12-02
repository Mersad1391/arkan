(function () {
  'use strict';
  const body = document.body;
  if (!body || !body.classList.contains('arkan-creative')) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rain = document.createElement('div');
  rain.className = 'arkan-treasure-rain';
  rain.setAttribute('aria-hidden', 'true');

  const items = [];
  const count = window.matchMedia('(max-width: 600px)').matches ? 12 : 22;
  const types = ['note', 'coin', 'diamond'];
  const random = (min, max) => min + Math.random() * (max - min);

  for (let i = 0; i < count; i++) {
    const type = types[i % types.length];
    const el = document.createElement('span');
    el.className = 'arkan-falling-treasure arkan-falling-' + type;
    if (type === 'note') {
      el.innerHTML = '<span class="note-inner"><span class="note-seal">$</span><b>100</b><small>THE UNITED STATES OF AMERICA</small><i></i></span>';
    } else if (type === 'coin') {
      el.innerHTML = '<span class="coin-inner">$</span>';
    } else {
      el.innerHTML = '<span class="diamond-crown"></span><span class="diamond-facet"></span>';
    }
    rain.appendChild(el);
    const width = type === 'note' ? 66 : type === 'coin' ? 29 : 25;
    items.push({
      el, type, width,
      x: random(0, Math.max(1, window.innerWidth - width)),
      y: random(-window.innerHeight, window.innerHeight),
      vx: random(-18, 18),
      vy: random(24, 48),
      angle: random(-24, 24),
      spin: random(-22, 22),
      sway: random(5, 15),
      phase: random(0, Math.PI * 2),
      scale: random(.72, 1.12)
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
      const diamond = document.createElement('span');
      diamond.className = 'arkan-frame-diamond ' + pos;
      frame.appendChild(diamond);
    });
    ['top-a', 'top-b', 'bottom-a', 'bottom-b', 'left-a', 'right-a'].forEach(pos => {
      const note = document.createElement('span');
      note.className = 'arkan-frame-note ' + pos;
      note.innerHTML = '<i></i><b>$</b><small>100</small>';
      frame.appendChild(note);
    });
    panel.appendChild(frame);
    panel.classList.add('arkan-vault-panel');
  }

  if (reduceMotion) return;

  let last = performance.now();
  function animate(now) {
    const dt = Math.min((now - last) / 1000, .04);
    last = now;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const item of items) {
      item.y += item.vy * dt;
      item.x += (item.vx + Math.sin(now / 1700 + item.phase) * item.sway) * dt;
      item.angle += item.spin * dt;

      // Gentle, realistic side-wall collision: reverse horizontal velocity and dampen it.
      if (item.x <= 0) {
        item.x = 0;
        item.vx = Math.abs(item.vx) * .88 + 3;
        item.spin *= -.72;
      } else if (item.x + item.width >= w) {
        item.x = Math.max(0, w - item.width);
        item.vx = -Math.abs(item.vx) * .88 - 3;
        item.spin *= -.72;
      }
      if (item.y > h + 90) {
        item.y = random(-180, -60);
        item.x = random(0, Math.max(1, w - item.width));
        item.vx = random(-18, 18);
        item.vy = random(24, 48);
      }
      item.el.style.transform =
        'translate3d(' + item.x.toFixed(1) + 'px,' + item.y.toFixed(1) +
        'px,0) rotate(' + item.angle.toFixed(1) + 'deg) scale(' + item.scale.toFixed(2) + ')';
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  window.addEventListener('resize', () => {
    const maxX = Math.max(0, window.innerWidth - 70);
    items.forEach(item => { item.x = Math.min(item.x, maxX); });
  }, { passive: true });
})();