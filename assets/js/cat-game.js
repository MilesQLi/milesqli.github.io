(function () {
  'use strict';

  var COOKIE_NAME = 'milesqli_cat_v1';
  var COOKIE_MAX_AGE = 31536000;
  var TICK_MS = 15000;
  var MAX_OFFLINE_MS = 12 * 60 * 60 * 1000;
  var MAX_LOG_ITEMS = 5;
  var MAX_NAME_LEN = 20;

  var STAGES = [
    { id: 'newborn', label: 'Newborn Kitten', minExp: 0, nextExp: 100, milkBonus: true },
    { id: 'kitten', label: 'Playful Kitten', minExp: 100, nextExp: 300, milkBonus: true },
    { id: 'young', label: 'Young Cat', minExp: 300, nextExp: 600, milkBonus: false },
    { id: 'adult', label: 'Grown Cat', minExp: 600, nextExp: null, milkBonus: false }
  ];

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function sanitizeName(raw) {
    if (typeof raw !== 'string') return 'Mochi';
    var cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LEN);
    return cleaned || 'Mochi';
  }

  function getStage(exp) {
    var current = STAGES[0];
    for (var i = 0; i < STAGES.length; i += 1) {
      if (exp >= STAGES[i].minExp) current = STAGES[i];
    }
    return current;
  }

  function createInitialState(now, name) {
    var ts = typeof now === 'number' ? now : Date.now();
    return {
      v: 1,
      name: sanitizeName(name || 'Mochi'),
      bornAt: ts,
      lastUpdated: ts,
      hunger: 75,
      thirst: 75,
      cleanliness: 85,
      happiness: 80,
      exp: 0,
      actions: 0,
      sick: false,
      log: []
    };
  }

  function parseState(raw, now) {
    var fallback = createInitialState(now);
    if (!raw || typeof raw !== 'object') return fallback;

    var bornAt = Number(raw.bornAt);
    var lastUpdated = Number(raw.lastUpdated);
    var safeBorn = Number.isFinite(bornAt) && bornAt > 0 && bornAt <= now ? bornAt : now;
    var safeUpdated = Number.isFinite(lastUpdated) && lastUpdated >= safeBorn && lastUpdated <= now
      ? lastUpdated
      : now;

    var log = [];
    if (Array.isArray(raw.log)) {
      for (var i = 0; i < raw.log.length && log.length < MAX_LOG_ITEMS; i += 1) {
        var entry = raw.log[i];
        if (entry && typeof entry.m === 'string' && Number.isFinite(Number(entry.t))) {
          log.push({ t: Number(entry.t), m: entry.m.slice(0, 48) });
        }
      }
    }

    return {
      v: 1,
      name: sanitizeName(raw.name),
      bornAt: safeBorn,
      lastUpdated: safeUpdated,
      hunger: Number.isFinite(Number(raw.hunger)) ? clamp(Number(raw.hunger), 0, 100) : fallback.hunger,
      thirst: Number.isFinite(Number(raw.thirst)) ? clamp(Number(raw.thirst), 0, 100) : fallback.thirst,
      cleanliness: Number.isFinite(Number(raw.cleanliness)) ? clamp(Number(raw.cleanliness), 0, 100) : fallback.cleanliness,
      happiness: Number.isFinite(Number(raw.happiness)) ? clamp(Number(raw.happiness), 0, 100) : fallback.happiness,
      exp: Number.isFinite(Number(raw.exp)) ? Math.max(0, Math.floor(Number(raw.exp))) : 0,
      actions: Number.isFinite(Number(raw.actions)) ? Math.max(0, Math.floor(Number(raw.actions))) : 0,
      sick: Boolean(raw.sick),
      log: log
    };
  }

  function readCookieState(now) {
    try {
      var parts = document.cookie ? document.cookie.split(';') : [];
      var prefix = COOKIE_NAME + '=';
      for (var i = 0; i < parts.length; i += 1) {
        var item = parts[i].trim();
        if (item.indexOf(prefix) === 0) {
          var decoded = decodeURIComponent(item.slice(prefix.length));
          return { state: parseState(JSON.parse(decoded), now), existed: true };
        }
      }
    } catch (_) {}
    return { state: createInitialState(now), existed: false };
  }

  function writeCookieState(state) {
    try {
      var compact = {
        v: 1,
        name: state.name,
        bornAt: Math.floor(state.bornAt),
        lastUpdated: Math.floor(state.lastUpdated),
        hunger: Math.round(state.hunger * 10) / 10,
        thirst: Math.round(state.thirst * 10) / 10,
        cleanliness: Math.round(state.cleanliness * 10) / 10,
        happiness: Math.round(state.happiness * 10) / 10,
        exp: Math.floor(state.exp),
        actions: Math.floor(state.actions),
        sick: state.sick ? 1 : 0,
        log: state.log.slice(0, MAX_LOG_ITEMS)
      };
      var encoded = encodeURIComponent(JSON.stringify(compact));
      document.cookie = COOKIE_NAME + '=' + encoded + '; max-age=' + COOKIE_MAX_AGE + '; path=/; SameSite=Lax';
      return true;
    } catch (_) {
      return false;
    }
  }

  function appendLog(log, now, message) {
    var next = [{ t: now, m: message }].concat(log);
    return next.slice(0, MAX_LOG_ITEMS);
  }

  function applyElapsed(state, now, isLiveTick, rng) {
    var rawDelta = Math.max(0, now - state.lastUpdated);
    if (rawDelta < 1000) return { state: state, becameSick: false };

    var deltaMs = Math.min(rawDelta, MAX_OFFLINE_MS);
    var hours = deltaMs / 3600000;

    var hungerRate = state.sick ? 7.5 : 5.5;
    var thirstRate = state.sick ? 8.0 : 6.5;
    var cleanRate = 4.5;
    var happyRate = state.sick ? 6.5 : 3.5;

    var hunger = clamp(state.hunger - hungerRate * hours, 0, 100);
    var thirst = clamp(state.thirst - thirstRate * hours, 0, 100);
    var cleanliness = clamp(state.cleanliness - cleanRate * hours, 0, 100);
    var happiness = clamp(state.happiness - happyRate * hours, 0, 100);

    var exp = state.exp;
    if (!state.sick && hunger >= 40 && thirst >= 40 && cleanliness >= 40) {
      exp += Math.floor(hours * 4);
    }

    var sick = state.sick;
    var becameSick = false;
    if (!sick) {
      var neglected = cleanliness < 25 || hunger < 20 || thirst < 20;
      var organicChance = isLiveTick && cleanliness < 65 ? 0.03 * (deltaMs / 60000) : 0;
      if (neglected || (organicChance > 0 && rng() < organicChance)) {
        sick = true;
        becameSick = true;
      }
    }

    var log = state.log;
    if (becameSick) {
      log = appendLog(log, now, state.name + ' came down with a bug');
    }

    return {
      becameSick: becameSick,
      state: {
        v: 1,
        name: state.name,
        bornAt: state.bornAt,
        lastUpdated: now,
        hunger: hunger,
        thirst: thirst,
        cleanliness: cleanliness,
        happiness: happiness,
        exp: exp,
        actions: state.actions,
        sick: sick,
        log: log
      }
    };
  }

  var ACTIONS = {
    food: function (state, stage) {
      return {
        hunger: state.hunger + 28,
        cleanliness: state.cleanliness - 4,
        happiness: state.happiness + 5,
        exp: state.exp + 10,
        bowl: 'food',
        anim: 'eating',
        particle: { kind: 'xp', text: '+10 XP' },
        sound: 'crunch',
        logText: 'Fed kibble',
        bubble: state.name + ' munches the kibble happily.'
      };
    },
    milk: function (state, stage) {
      var bonusXp = stage.milkBonus ? 20 : 12;
      var bonusHappy = stage.milkBonus ? 14 : 9;
      return {
        hunger: state.hunger + 20,
        thirst: state.thirst + 16,
        cleanliness: state.cleanliness - 3,
        happiness: state.happiness + bonusHappy,
        exp: state.exp + bonusXp,
        bowl: 'milk',
        anim: 'drinking',
        particle: { kind: 'xp', text: '+' + bonusXp + ' XP' },
        sound: 'lap',
        logText: stage.milkBonus ? 'Fed warm kitten milk (+bonus)' : 'Fed saucer of milk',
        bubble: stage.milkBonus
          ? state.name + ' laps up the warm kitten milk with tiny purrs!'
          : state.name + ' enjoys a creamy saucer of milk.'
      };
    },
    water: function (state) {
      return {
        thirst: state.thirst + 32,
        cleanliness: state.cleanliness - 3,
        happiness: state.happiness + 4,
        exp: state.exp + 8,
        bowl: 'water',
        anim: 'drinking',
        particle: { kind: 'xp', text: '+8 XP' },
        sound: 'lap',
        logText: 'Poured fresh water',
        bubble: state.name + ' drinks cool, fresh water.'
      };
    },
    litter: function (state) {
      return {
        cleanliness: 100,
        happiness: state.happiness + 8,
        exp: state.exp + 12,
        anim: 'sparkle',
        particle: { kind: 'sparkle', text: '✦' },
        sound: 'scoop',
        logText: 'Scooped the litter box',
        bubble: 'Fresh and tidy! ' + state.name + ' appreciates a clean litter box.'
      };
    },
    pet: function (state) {
      return {
        happiness: state.happiness + 18,
        exp: state.exp + 8,
        anim: 'purring',
        particle: { kind: 'heart', text: '♥' },
        sound: 'purr',
        logText: 'Petted ' + state.name,
        bubble: state.sick
          ? state.name + ' leans into your hand weakly. A gentle shot will help!'
          : state.name + ' is purring softly...'
      };
    },
    needle: function (state) {
      if (!state.sick) {
        return {
          noop: true,
          anim: 'idle',
          sound: 'chirp',
          bubble: state.name + " is healthy and doesn't need a shot right now."
        };
      }
      return {
        sick: false,
        happiness: state.happiness + 15,
        exp: state.exp + 25,
        anim: 'cured',
        particle: { kind: 'sparkle', text: '+25 XP ✦' },
        sound: 'cure',
        logText: 'Gave gentle shot — cured!',
        bubble: 'All better! ' + state.name + ' feels relieved and bouncy again.'
      };
    }
  };

  function applyAction(state, actionId, now) {
    var handler = ACTIONS[actionId];
    if (!handler) return null;

    var prevStage = getStage(state.exp);
    var delta = handler(state, prevStage);

    if (delta.noop) {
      return {
        state: state,
        effect: {
          anim: delta.anim,
          bowl: null,
          particle: null,
          sound: delta.sound,
          bubble: delta.bubble,
          stageUp: null
        }
      };
    }

    var nextState = {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: now,
      hunger: clamp(delta.hunger !== undefined ? delta.hunger : state.hunger, 0, 100),
      thirst: clamp(delta.thirst !== undefined ? delta.thirst : state.thirst, 0, 100),
      cleanliness: clamp(delta.cleanliness !== undefined ? delta.cleanliness : state.cleanliness, 0, 100),
      happiness: clamp(delta.happiness !== undefined ? delta.happiness : state.happiness, 0, 100),
      exp: Math.max(0, Math.floor(delta.exp !== undefined ? delta.exp : state.exp)),
      actions: state.actions + 1,
      sick: delta.sick !== undefined ? delta.sick : state.sick,
      log: appendLog(state.log, now, delta.logText)
    };

    var nextStage = getStage(nextState.exp);
    var stageUp = nextStage.id !== prevStage.id ? nextStage : null;
    if (stageUp) {
      nextState.log = appendLog(nextState.log, now, 'Grew into a ' + stageUp.label + '!');
    }

    return {
      state: nextState,
      effect: {
        anim: delta.anim,
        bowl: delta.bowl || null,
        particle: delta.particle || null,
        sound: delta.sound || null,
        bubble: stageUp
          ? state.name + ' grew into a ' + stageUp.label + '!'
          : delta.bubble,
        stageUp: stageUp
      }
    };
  }

  function deriveIdleMood(state) {
    if (state.sick) return 'sick';
    if (state.hunger < 30 || state.thirst < 30) return 'hungry';
    if (state.happiness >= 75 && state.hunger >= 60 && state.thirst >= 60) return 'idle';
    if (state.happiness < 45) return 'sleepy';
    return 'idle';
  }

  function deriveDefaultBubble(state) {
    if (state.sick) {
      return state.name + ' feels unwell — give a gentle shot (Needle)!';
    }
    if (state.cleanliness < 35) {
      return 'The litter box needs a quick scoop.';
    }
    if (state.hunger < 35) {
      return state.name + ' glances at the food bowl.';
    }
    if (state.thirst < 35) {
      return state.name + ' looks a little thirsty.';
    }
    return state.name + ' is cozy and content on the rug.';
  }

  function formatAge(bornAt, now) {
    var diffSec = Math.max(0, Math.floor((now - bornAt) / 1000));
    if (diffSec < 60) return 'Just adopted';
    var mins = Math.floor(diffSec / 60);
    if (mins < 60) return mins + 'm';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return hours + 'h ' + (mins % 60) + 'm';
    var days = Math.floor(hours / 24);
    return days + 'd ' + (hours % 24) + 'h';
  }

  function formatLogTime(ts) {
    var d = new Date(ts);
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return hh + ':' + mm;
  }

  /* ---------- Optional Web Audio Synthesizer ---------- */
  function createSoundEngine() {
    var ctx = null;
    var enabled = false;

    function ensureCtx() {
      if (!enabled) return null;
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      return ctx;
    }

    function tone(freqStart, freqEnd, duration, type, gainPeak, delay) {
      var c = ensureCtx();
      if (!c) return;
      var t0 = c.currentTime + (delay || 0);
      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freqStart, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(gainPeak || 0.06, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    }

    var SOUNDS = {
      purr: function () {
        tone(110, 125, 0.22, 'triangle', 0.05, 0);
        tone(120, 108, 0.24, 'triangle', 0.05, 0.2);
      },
      chirp: function () {
        tone(540, 740, 0.14, 'sine', 0.05, 0);
      },
      crunch: function () {
        tone(260, 150, 0.07, 'square', 0.03, 0);
        tone(300, 170, 0.07, 'square', 0.03, 0.11);
      },
      lap: function () {
        tone(420, 560, 0.08, 'sine', 0.04, 0);
        tone(460, 620, 0.08, 'sine', 0.04, 0.12);
      },
      scoop: function () {
        tone(320, 520, 0.12, 'triangle', 0.04, 0);
        tone(520, 760, 0.14, 'sine', 0.04, 0.1);
      },
      cure: function () {
        tone(523, 523, 0.12, 'sine', 0.05, 0);
        tone(659, 659, 0.12, 'sine', 0.05, 0.1);
        tone(784, 880, 0.22, 'sine', 0.055, 0.2);
      }
    };

    return {
      isEnabled: function () { return enabled; },
      toggle: function () {
        enabled = !enabled;
        if (enabled) SOUNDS.chirp();
        return enabled;
      },
      play: function (name) {
        if (enabled && SOUNDS[name]) SOUNDS[name]();
      }
    };
  }

  /* ---------- DOM Shell ---------- */
  function init() {
    var roomWrap = document.getElementById('cat-room-wrap');
    if (!roomWrap) return;

    var el = {
      roomWrap: roomWrap,
      catChar: document.getElementById('cat-character'),
      particles: document.getElementById('cat-particles'),
      bubble: document.getElementById('cat-bubble'),
      nameForm: document.getElementById('cat-rename-form'),
      nameInput: document.getElementById('cat-name-input'),
      stagePill: document.getElementById('cat-stage-pill'),
      cookiePill: document.getElementById('cat-cookie-pill'),
      soundToggle: document.getElementById('cat-sound-toggle'),
      resetBtn: document.getElementById('cat-reset-btn'),
      stageTitle: document.getElementById('cat-stage-title'),
      healthBadge: document.getElementById('cat-health-badge'),
      expBar: document.getElementById('cat-exp-progressbar'),
      expFill: document.getElementById('cat-exp-fill'),
      expText: document.getElementById('cat-exp-text'),
      ageText: document.getElementById('cat-age-text'),
      actionsText: document.getElementById('cat-actions-text'),
      needleBtn: document.getElementById('btn-needle'),
      logList: document.getElementById('cat-log'),
      bars: {
        hunger: { fill: document.getElementById('bar-hunger'), val: document.getElementById('val-hunger') },
        thirst: { fill: document.getElementById('bar-thirst'), val: document.getElementById('val-thirst') },
        cleanliness: { fill: document.getElementById('bar-cleanliness'), val: document.getElementById('val-cleanliness') },
        happiness: { fill: document.getElementById('bar-happiness'), val: document.getElementById('val-happiness') }
      }
    };

    var sound = createSoundEngine();
    var animTimer = null;
    var bowlTimer = null;
    var resetTimer = null;
    var confirmReset = false;
    var transientMood = null;
    var transientBowl = 'empty';
    var customBubble = null;

    var now = Date.now();
    var loaded = readCookieState(now);
    var state = loaded.state;

    if (loaded.existed) {
      var catchup = applyElapsed(state, now, false, Math.random);
      state = catchup.state;
      if (catchup.becameSick) {
        customBubble = state.name + ' caught a cold while you were away — give a gentle shot (Needle)!';
      }
    }
    writeCookieState(state);

    function spawnParticles(spec) {
      if (!spec || !el.particles) return;
      var count = spec.kind === 'heart' || spec.kind === 'sparkle' ? 3 : 1;
      for (var i = 0; i < count; i += 1) {
        var node = document.createElement('span');
        node.className = 'cat-particle cat-particle--' + spec.kind;
        node.textContent = spec.text;
        var offsetX = 46 + (Math.random() * 14 - 7);
        var offsetY = 44 + (Math.random() * 10 - 5);
        node.style.left = offsetX + '%';
        node.style.top = offsetY + '%';
        node.style.animationDelay = (i * 110) + 'ms';
        el.particles.appendChild(node);
        window.setTimeout(function (n) {
          if (n.parentNode) n.parentNode.removeChild(n);
        }, 1450, node);
      }
    }

    function updateBar(key, value) {
      var rounded = Math.round(value);
      var target = el.bars[key];
      if (!target) return;
      target.val.textContent = rounded + '%';
      target.fill.style.width = rounded + '%';
      target.fill.classList.toggle('is-low', rounded < 25);
      target.fill.classList.toggle('is-warn', rounded >= 25 && rounded < 45);
    }

    function renderLog() {
      el.logList.textContent = '';
      if (!state.log.length) {
        var empty = document.createElement('li');
        empty.className = 'cat-log__empty';
        empty.textContent = 'No care actions yet. Say hello to ' + state.name + '!';
        el.logList.appendChild(empty);
        return;
      }
      for (var i = 0; i < state.log.length; i += 1) {
        var item = state.log[i];
        var li = document.createElement('li');
        li.className = 'cat-log__item';
        var msg = document.createElement('span');
        msg.textContent = item.m;
        var time = document.createElement('span');
        time.className = 'cat-log__time';
        time.textContent = formatLogTime(item.t);
        li.appendChild(msg);
        li.appendChild(time);
        el.logList.appendChild(li);
      }
    }

    function render() {
      var stage = getStage(state.exp);
      var mood = transientMood || deriveIdleMood(state);
      var clumps = state.cleanliness < 25 ? 3 : state.cleanliness < 45 ? 2 : state.cleanliness < 70 ? 1 : 0;

      el.roomWrap.dataset.stage = stage.id;
      el.roomWrap.dataset.mood = mood;
      el.roomWrap.dataset.sick = state.sick ? 'true' : 'false';
      el.roomWrap.dataset.bowl = transientBowl;
      el.roomWrap.dataset.clumps = String(clumps);

      if (document.activeElement !== el.nameInput) {
        el.nameInput.value = state.name;
      }
      el.stagePill.textContent = stage.label;
      el.stageTitle.textContent = stage.label;

      el.healthBadge.textContent = state.sick ? 'Sick — needs needle!' : 'Healthy';
      el.healthBadge.classList.toggle('is-sick', state.sick);
      el.healthBadge.classList.toggle('is-healthy', !state.sick);
      el.needleBtn.classList.toggle('is-needed', state.sick);

      if (stage.nextExp === null) {
        el.expFill.style.width = '100%';
        el.expText.textContent = 'Max stage · ' + state.exp + ' XP';
        el.expBar.setAttribute('aria-valuenow', '100');
      } else {
        var span = stage.nextExp - stage.minExp;
        var progress = clamp(((state.exp - stage.minExp) / span) * 100, 0, 100);
        el.expFill.style.width = progress.toFixed(1) + '%';
        el.expText.textContent = state.exp + ' / ' + stage.nextExp + ' XP';
        el.expBar.setAttribute('aria-valuenow', String(Math.round(progress)));
      }

      el.ageText.textContent = formatAge(state.bornAt, Date.now());
      el.actionsText.textContent = String(state.actions);

      updateBar('hunger', state.hunger);
      updateBar('thirst', state.thirst);
      updateBar('cleanliness', state.cleanliness);
      updateBar('happiness', state.happiness);

      el.bubble.textContent = customBubble || deriveDefaultBubble(state);
      el.bubble.classList.toggle('is-alert', state.sick);

      renderLog();
    }

    function persist() {
      var ok = writeCookieState(state);
      el.cookiePill.textContent = ok ? 'Saved in cookie' : 'Cookie unavailable';
    }

    function triggerAction(actionId) {
      var res = applyAction(state, actionId, Date.now());
      if (!res) return;

      state = res.state;
      customBubble = res.effect.bubble;

      if (res.effect.anim && res.effect.anim !== 'idle') {
        transientMood = res.effect.anim;
        window.clearTimeout(animTimer);
        animTimer = window.setTimeout(function () {
          transientMood = null;
          render();
        }, 1600);
      }

      if (res.effect.bowl) {
        transientBowl = res.effect.bowl;
        window.clearTimeout(bowlTimer);
        bowlTimer = window.setTimeout(function () {
          transientBowl = 'empty';
          render();
        }, 3200);
      }

      if (res.effect.particle) spawnParticles(res.effect.particle);
      if (res.effect.stageUp) {
        spawnParticles({ kind: 'sparkle', text: '✦' });
        sound.play('cure');
      } else if (res.effect.sound) {
        sound.play(res.effect.sound);
      }

      persist();
      render();
    }

    /* Event bindings */
    var actionButtons = document.querySelectorAll('[data-action]');
    for (var i = 0; i < actionButtons.length; i += 1) {
      actionButtons[i].addEventListener('click', function (evt) {
        triggerAction(evt.currentTarget.getAttribute('data-action'));
      });
    }

    el.catChar.addEventListener('click', function () {
      triggerAction('pet');
    });
    el.catChar.addEventListener('keydown', function (evt) {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        triggerAction('pet');
      }
    });

    function commitRename() {
      var nextName = sanitizeName(el.nameInput.value);
      el.nameInput.value = nextName;
      if (nextName !== state.name) {
        state.name = nextName;
        state.lastUpdated = Date.now();
        customBubble = 'Hello, ' + state.name + '!';
        persist();
        render();
      }
    }

    el.nameForm.addEventListener('submit', function (evt) {
      evt.preventDefault();
      commitRename();
      el.nameInput.blur();
    });
    el.nameInput.addEventListener('blur', commitRename);

    el.soundToggle.addEventListener('click', function () {
      var on = sound.toggle();
      el.soundToggle.textContent = on ? 'Sound: On' : 'Sound: Off';
      el.soundToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    el.resetBtn.addEventListener('click', function () {
      if (!confirmReset) {
        confirmReset = true;
        el.resetBtn.textContent = 'Confirm reset?';
        el.resetBtn.classList.add('is-confirm');
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          confirmReset = false;
          el.resetBtn.textContent = 'Adopt New Kitten';
          el.resetBtn.classList.remove('is-confirm');
        }, 4000);
        return;
      }

      confirmReset = false;
      window.clearTimeout(resetTimer);
      el.resetBtn.textContent = 'Adopt New Kitten';
      el.resetBtn.classList.remove('is-confirm');

      state = createInitialState(Date.now(), 'Mochi');
      transientMood = null;
      transientBowl = 'empty';
      customBubble = 'A tiny new kitten curls up on the rug. Say hello to Mochi!';
      persist();
      render();
    });

    var KEY_MAP = {
      '1': 'food',
      '2': 'milk',
      '3': 'water',
      '4': 'litter',
      '5': 'pet',
      '6': 'needle'
    };
    document.addEventListener('keydown', function (evt) {
      var tag = evt.target && evt.target.tagName ? evt.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || evt.metaKey || evt.ctrlKey || evt.altKey) return;
      var actionId = KEY_MAP[evt.key];
      if (actionId) {
        evt.preventDefault();
        triggerAction(actionId);
      }
    });

    /* Live 15-second tick */
    window.setInterval(function () {
      var tickNow = Date.now();
      var res = applyElapsed(state, tickNow, true, Math.random);
      state = res.state;
      if (res.becameSick) {
        customBubble = state.name + ' feels unwell — give a gentle shot (Needle)!';
      } else if (deriveIdleMood(state) === 'sleepy' && !transientMood) {
        spawnParticles({ kind: 'zzz', text: 'Zzz' });
      }
      persist();
      render();
    }, TICK_MS);

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
