(function () {
  'use strict';
  const body = document.body;
  if (!body || !body.classList.contains('arkan-creative')) return;

  // Gentle, continuous snowfall made of banknotes, coins and diamonds.
  const rain = document.createElement('div');
  rain.className = 'arkan-treasure-rain';
  rain.setAttribute('aria-hidden', 'true');
  const types = ['note', 'coin', 'diamond'];
  const count = window.matchMedia('(max-width: 600px)').matches ? 13 : 23;
  for (let i = 0; i < count; i++) {
    const item = document.createElement('span');
    const type = types[i % types.length];
    item.className = 'arkan-falling-treasure arkan-falling-' + type;
    item.style.setProperty('--left', ((i * 43 + 7) % 100) + 'vw');
    item.style.setProperty('--duration', (11 + (i % 7) * 1.35) + 's');
    item.style.setProperty('--delay', (-((i * 2.7) % 17)) + 's');
    item.style.setProperty('--drift', ((i % 2 ? 1 : -1) * (18 + (i % 5) * 9)) + 'px');
    item.style.setProperty('--spin', ((i % 2 ? 1 : -1) * (95 + (i % 4) * 45)) + 'deg');
    item.style.setProperty('--scale', (0.72 + (i % 4) * 0.13).toFixed(2));
    if (type === 'note') item.innerHTML = '<i></i><b>ARKAN</b><em>100</em>';
    else if (type === 'coin') item.textContent = 'A';
    else item.innerHTML = '<i></i>';
    rain.appendChild(item);
  }
  body.prepend(rain);

  // Diamond and banknote ornaments around the authentication panel.
  const panel = body.querySelector('main.frame') ||
    body.querySelector('.auth-container > .glass-card');
  if (panel && !panel.querySelector('.arkan-vault-frame')) {
    const frame = document.createElement('div');
    frame.className = 'arkan-vault-frame';
    frame.setAttribute('aria-hidden', 'true');
    ['top-left', 'top-right', 'bottom-left', 'bottom-right'].forEach(position => {
      const diamond = document.createElement('span');
      diamond.className = 'arkan-frame-diamond ' + position;
      frame.appendChild(diamond);
    });
    ['top-a', 'top-b', 'bottom-a', 'bottom-b'].forEach(position => {
      const note = document.createElement('span');
      note.className = 'arkan-frame-note ' + position;
      note.innerHTML = '<i></i><b>✦</b>';
      frame.appendChild(note);
    });
    panel.appendChild(frame);
    panel.classList.add('arkan-vault-panel');
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rain.classList.add('arkan-rain-paused');
  }
})();