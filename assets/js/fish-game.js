(function () {
  'use strict';

  const Store = window.MilesFishStore;
  const get = id => document.getElementById('fish-' + id);
  const panel = get('panel');
  const tank = get('tank');
  const actor = get('actor');
  const input = get('name-input');
  const buttons = panel.querySelectorAll('[data-fish-action]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  let state = Store.read(Date.now());
  let saved = true;
  let scale, width, height;
  let x, y, facing = 1, tilt = 0;
  let target, frame, lastTime, happyUntil = 0, nextBubble = 0;
  const flakes = [];

  function readLatest() {
    if (saved) state = Store.read(Date.now());
  }

  function render(message) {
    const stage = Store.stages.filter(item => item.xp <= state.xp).pop() || Store.stages[0];
    const next = Store.stages[Store.stages.indexOf(stage) + 1];
    scale = stage.scale;
    get('stage-title').textContent = get('stage-pill').textContent = stage.title;
    get('whiskers').style.display = next ? 'none' : '';
    get('xp').textContent = state.xp + (next ? ' / ' + next.xp : '') + ' XP';
    const progress = next ? (state.xp - stage.xp) / (next.xp - stage.xp) : 1;
    get('xp-bar').style.width = 100 * progress + '%';
    get('actions-text').textContent = state.actions;
    get('age').textContent = window.MilesCatStore.formatAge(state.bornAt);
    if (input !== document.activeElement) input.value = state.name;
    get('sound-toggle').textContent = state.sound ? 'Sound: On' : 'Sound: Off';
    get('sound-toggle').setAttribute('aria-pressed', state.sound);
    saved = Store.save(state);
    get('cookie-pill').textContent = saved ? 'Saved in cookie' : 'Session only';
    get('health-badge').textContent = state.sick ? 'Sick' : 'Healthy';
    get('health-badge').className = 'cat-health-badge ' + (state.sick ? 'is-sick' : 'is-healthy');
    panel.querySelector('[data-fish-action="medicine"]').classList.toggle('is-needed', state.sick);
    get('message').textContent = state.sick ? state.name + ' needs medicine drops.' :
      message || state.name + ' is exploring the tank.';
    for (const [key, value] of Object.entries(state.needs)) {
      const amount = Math.round(value) + '%';
      get('val-' + key).textContent = amount;
      get('bar-' + key).style.width = amount;
    }
    get('murk').setAttribute('opacity', Math.max(0, (75 - state.needs.cleanliness) / 130));
    const log = get('log');
    log.replaceChildren();
    for (const [time, id] of state.log) {
      const li = document.createElement('li');
      li.className = 'cat-log__item';
      li.textContent = Store.actions[id].message;
      const label = document.createElement('span');
      label.className = 'cat-log__time';
      label.textContent = window.MilesCatStore.formatLogTime(time);
      li.append(label);
      log.append(li);
    }
    if (!state.log.length) log.innerHTML = '<li class="cat-log__empty">No care actions yet.</li>';
    if (width) draw(performance.now());
  }

  function svg(parent, tag, attrs) {
    const element = document.createElementNS(tank.namespaceURI, tag);
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
    parent.append(element);
    return element;
  }

  function layout() {
    if (!tank.clientWidth) return;
    const w = tank.clientWidth;
    const h = tank.clientHeight;
    x = width ? x * w / width : w * .52;
    y = height ? y * h / height : h * .46;
    for (const flake of flakes) {
      flake.x *= w / width;
      flake.y *= h / height;
    }
    width = w;
    height = h;
    target = null;
    tank.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    const landscape = get('landscape');
    landscape.replaceChildren();
    get('murk').replaceChildren();
    const bed = h - 18;
    let line = 'M0 19';
    for (let i = 0; i < w; i += 100) {
      line += 'q25 -8 50 0t50 0';
      svg(landscape, 'path', { d: 'M' + (i + 25) + ' 29q12 -2 24 0', opacity: .5 });
    }
    svg(landscape, 'path', { id: 'fish-waterline', d: line });
    svg(landscape, 'path', { d: 'M2 31V' + (bed - 3) + 'q0 9 9 9h' + (w - 22) + 'q9 0 9 -9V31', opacity: .55 });
    const compact = w < 630;
    const plants = compact ? [[.11, .66], [.9, -.8], [.72, .55]] :
      [[.07, 1.1], [.16, -.75], [.38, .56], [.59, -.8], [.84, .7], [.94, -1.25]];
    plants.forEach(([position, size], i) => {
      const stem = svg(landscape, 'g', {
        transform: 'translate(' + w * position + ' ' + bed + ') scale(' + size + ' ' + Math.abs(size) + ')'
      });
      const leaf = svg(stem, 'use', { href: i % 3 === 2 ? '#fish-fern' : '#fish-kelp', class: 'fish-frond' });
      leaf.style.animationDelay = -i * 1.6 + 's';
    });
    const arch = svg(landscape, 'g', {
      transform: 'translate(' + w * (compact ? .58 : .72) + ' ' + bed + ') scale(' + (compact ? .6 : 1) + ')'
    });
    svg(arch, 'path', { d: 'M-76 0Q-79-22-62-32C-60-74-32-84-5-78Q39-89 52-49Q73-39 75 0H35C32-72-33-66-35 0ZM-61-32l20 7M52-49L34-37M-5-78l-6 13 5 6M-53-50q7-14 18-15M50-25l6 4m-5 3 6 4' });
    for (let i = 10; i < w - 16; i += 27) {
      const radius = 8 + 7 * Math.sin(i * .14);
      svg(landscape, 'ellipse', {
        cx: i, cy: bed + 3 - radius / 3, rx: radius, ry: 2 + radius / 3,
        transform: 'rotate(' + 13 * Math.sin(i) + ' ' + i + ' ' + bed + ')'
      });
    }
    svg(landscape, 'path', { d: 'M' + (w * .26 - 23) + ' ' + bed + 'q2-21 24-21t22 21zM' + (w * .26 - 9) + ' ' + (bed - 10) + 'h1m9-3h1m6 5h1' });
    for (let i = 22; i < w; i += 87) {
      svg(get('murk'), 'path', { d: 'M' + i + ' ' + (bed - 25) + 'q-20-29 1-51t-4-47m-9 91q-11-15-3-26' });
    }
    draw(performance.now());
  }

  function draw(now) {
    const size = Math.min(scale, width / 230);
    x = clamp(x, 99 * size, width - 99 * size);
    y = clamp(y, 24 + 50 * size, height - 26 - 50 * size);
    actor.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + tilt + ') scale(' + facing * size + ' ' + size + ')');
    const blinking = !reduced.matches && now % 4300 < 130;
    const smiling = !reduced.matches && happyUntil > now;
    const expressive = state.sick || smiling || blinking;
    get('eye').style.display = expressive ? 'none' : '';
    const expression = get('expression');
    expression.style.display = expressive ? '' : 'none';
    expression.setAttribute('stroke', state.sick ? 'var(--cat-danger)' : 'var(--cat-stroke)');
    expression.setAttribute('d', state.sick ? 'M37-10l8 8m0-8-8 8' : smiling ? 'M36-5Q41-13 46-5' : 'M36-6h10');
  }

  function effect(tag, attrs, frames, duration) {
    const node = svg(get('effects'), tag, attrs);
    const animation = node.animate(frames, { duration, easing: 'ease-out' });
    animation.onfinish = () => node.remove();
  }

  function bubble() {
    const rise = height - 64;
    effect('circle', { cx: width * .26 + Math.random() * 16 - 8, cy: height - 43, r: 2 + Math.random() * 5 },
      [{ opacity: .2 }, { transform: 'translate(11px,' + -rise / 2 + 'px)', opacity: .7 },
        { transform: 'translate(-9px,' + -rise + 'px)', opacity: 0 }], 3600 + Math.random() * 2300);
  }

  function swim(now) {
    const dt = Math.min(.05, (now - lastTime) / 1000);
    lastTime = now;
    if (now > nextBubble) {
      bubble();
      nextBubble = now + 1400;
    }
    for (const flake of flakes) {
      flake.y = Math.min(height - 100, flake.y + dt * 27);
      flake.x += Math.sin(now / 430 + flake.phase) * dt * 14;
      flake.node.setAttribute('transform', 'translate(' + flake.x + ' ' + flake.y + ') rotate(' + now / 15 + ')');
    }
    if (!target && !flakes.length) {
      target = { x: width * (.12 + Math.random() * .76), y: height * (.25 + Math.random() * .5), dart: Math.random() < .16 };
    }
    const goal = target || flakes[0];
    const size = Math.min(scale, width / 230);
    if (!target && !goal.direction) {
      const reach = 155 * size;
      goal.direction = goal.x < reach && goal.x < width / 2 ? -1 :
        goal.x > width - reach && goal.x > width / 2 ? 1 : Math.sign(goal.x - x) || 1;
    }
    const aimX = target ? goal.x : goal.x - goal.direction * 56 * size;
    const dx = clamp(aimX, 99 * size, width - 99 * size) - x;
    const dy = clamp(goal.y, 24 + 50 * size, height - 26 - 50 * size) - y;
    const distance = Math.hypot(dx, dy);
    const speed = !target || target.dart ? Math.max(275, width * .52) : state.sick ? 35 : 75;
    const step = Math.min(1, dt * speed / Math.max(distance, 1));
    x += dx * step;
    y += dy * step;
    const turn = target ? (Math.abs(dx) > 2 ? Math.sign(dx) : facing) : goal.direction;
    facing += clamp(turn - facing, -dt * 7, dt * 7);
    tilt += (clamp(dy / 5, -15, 15) * facing - tilt) * dt * 4;
    if (target && distance < 4) target = null;
    else if (!target && distance < 12 && Math.abs(facing - goal.direction) < .1) {
      const angle = tilt * Math.PI / 180;
      const mouthX = x + 56 * facing * size * Math.cos(angle);
      const mouthY = y + 56 * facing * size * Math.sin(angle);
      if (Math.hypot(goal.x - mouthX, goal.y - mouthY) < 8) {
        flakes.shift().node.remove();
        happyUntil = now + 1200;
      } else if (Math.abs(goal.y - mouthY) < 24) {
        goal.x += (mouthX - goal.x) * dt * 10;
        goal.y += (mouthY - goal.y) * dt * 10;
      }
    }
    draw(now);
    frame = requestAnimationFrame(swim);
  }

  function clearEffects() {
    get('effects').replaceChildren();
    flakes.length = 0;
    target = null;
    happyUntil = 0;
  }

  function react(id, point) {
    if (reduced.matches) return;
    happyUntil = performance.now() + 1600;
    if (id === 'feed') {
      target = null;
      for (let i = 0; i < 4 && flakes.length < 12; i++) {
        const node = svg(get('effects'), 'path', { d: 'M-4-2l7-1 1 5-8 1Z' });
        flakes.push({ node, x: width * (.36 + .1 * i), y: 22 + 7 * i, phase: i });
      }
    } else if (id === 'play') {
      target = point || { x: x > width / 2 ? width * .2 : width * .8, y: height * .4 };
      target.dart = true;
      const ring = svg(get('effects'), 'circle', { cx: target.x, cy: target.y, r: 12 });
      ring.style.transformOrigin = target.x + 'px ' + target.y + 'px';
      ring.setAttribute('vector-effect', 'non-scaling-stroke');
      ring.animate([{ transform: 'scale(.3)' }, { transform: 'scale(5)', opacity: 0 }],
        { duration: 950, easing: 'ease-out' }).onfinish = () => ring.remove();
    } else if (id === 'air') {
      for (let i = 0; i < 16; i++) bubble();
    } else if (id === 'water') {
      get('waterline').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(10px)' },
        { transform: 'translateY(0)' }], { duration: 1500, easing: 'ease-in-out' });
      for (let i = 0; i < 14; i++) {
        effect('path', { d: 'M' + width * Math.random() + ' ' + (65 + Math.random() * (height - 90)) + 'q0 8 6 8-6 0-6 8 0-8-6-8 6 0 6-8Z' },
          [{ opacity: 0 }, { opacity: .8 }, { opacity: 0, transform: 'translateY(-30px)' }], 900 + Math.random() * 1000);
      }
    }
  }

  let audio;
  function sound() {
    if (!state.sound || !window.AudioContext) return;
    audio = audio || new AudioContext();
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.connect(gain).connect(audio.destination);
    tone.frequency.setValueAtTime(360, audio.currentTime);
    tone.frequency.exponentialRampToValueAtTime(850, audio.currentTime + .14);
    gain.gain.setValueAtTime(.035, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .19);
    tone.start();
    tone.stop(audio.currentTime + .2);
  }

  function care(id, point) {
    if (panel.hidden) return;
    readLatest();
    if (!Store.care(state, id, Date.now())) {
      render(state.name + ' is already healthy.');
      return;
    }
    render(Store.actions[id].message + ' · +10 XP');
    react(id, point);
    sound();
  }

  buttons.forEach(button => button.addEventListener('click', () => care(button.dataset.fishAction)));
  tank.addEventListener('click', event => {
    const rect = tank.getBoundingClientRect();
    care('play', { x: event.clientX - rect.left, y: event.clientY - rect.top });
  });
  document.addEventListener('keydown', event => {
    if (panel.hidden || event.metaKey || event.ctrlKey || event.altKey ||
        event.target.matches('input, textarea, [contenteditable]') || !/^[1-5]$/.test(event.key)) return;
    event.preventDefault();
    buttons[Number(event.key) - 1].click();
  });

  let originalName;
  input.addEventListener('focus', () => { originalName = input.value; });
  input.addEventListener('blur', () => {
    readLatest();
    if (input.value !== originalName) state.name = input.value.trim() || state.name;
    input.value = state.name;
    render();
  });
  get('rename-form').addEventListener('submit', event => {
    event.preventDefault();
    input.blur();
  });
  get('sound-toggle').addEventListener('click', () => {
    readLatest();
    state.sound = !state.sound;
    render();
    sound();
  });

  const reset = get('reset-btn');
  let confirmation;
  function cancelReset() {
    clearTimeout(confirmation);
    confirmation = null;
    reset.textContent = 'Reset Tank';
  }
  reset.addEventListener('click', () => {
    if (!confirmation) {
      reset.textContent = 'Confirm Reset?';
      confirmation = setTimeout(cancelReset, 4000);
      return;
    }
    cancelReset();
    state = Store.create(Date.now());
    clearEffects();
    render();
  });

  function refresh() {
    if (panel.hidden || document.hidden) return;
    readLatest();
    Store.advance(state, Date.now());
    render();
  }

  function activate() {
    cancelAnimationFrame(frame);
    cancelReset();
    if (reduced.matches) {
      clearEffects();
      facing = 1;
      tilt = 0;
    }
    if (panel.hidden || document.hidden) return;
    refresh();
    layout();
    if (!reduced.matches) {
      lastTime = performance.now();
      frame = requestAnimationFrame(swim);
    }
  }

  new ResizeObserver(layout).observe(tank);
  new MutationObserver(activate).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  reduced.addEventListener('change', activate);
  document.addEventListener('visibilitychange', activate);
  setInterval(refresh, 15000);
  activate();
})();
