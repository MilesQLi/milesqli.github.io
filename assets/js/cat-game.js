(function () {
  'use strict';

  var TICK_MS = 15000;
  var ROOM_W = 640;
  var ROOM_H = 380;
  var FLOOR_BOUNDS = { minX: 108, maxX: 522, minY: 292, maxY: 356 };
  var SPOTS = {
    rug: { x: 320, y: 324 },
    bowl: { x: 184, y: 334 },
    litter: { x: 432, y: 326 },
    sunbeam: { x: 254, y: 322 }
  };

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

  function init() {
    var roomWrap = document.getElementById('cat-room-wrap');
    var actorLayer = document.getElementById('cat-room-actor-layer');
    var Store = window.MilesCatStore;
    var ActorFactory = window.MilesCatActor;
    if (!roomWrap || !actorLayer || !Store || !ActorFactory) return;

    var el = {
      roomWrap: roomWrap,
      actorLayer: actorLayer,
      particles: document.getElementById('cat-particles'),
      bubble: document.getElementById('cat-bubble'),
      nameForm: document.getElementById('cat-rename-form'),
      nameInput: document.getElementById('cat-name-input'),
      stagePill: document.getElementById('cat-stage-pill'),
      cookiePill: document.getElementById('cat-cookie-pill'),
      eatenPill: document.getElementById('cat-eaten-pill'),
      roamToggle: document.getElementById('cat-roam-toggle'),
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
    var lastRoomPos = { x: SPOTS.rug.x, y: SPOTS.rug.y };

    var now = Date.now();
    var loaded = Store.readCookieState(now);
    var state = loaded.state;

    if (loaded.existed) {
      var catchup = Store.applyElapsed(state, now, false, Math.random);
      state = catchup.state;
      if (catchup.becameSick) {
        customBubble = state.name + ' caught a cold while you were away — give a gentle shot (Needle)!';
      }
    }
    state = Store.setRoamTab(state, '/cat/', now);
    Store.writeCookieState(state);

    /* ---------- Coordinate Projection ---------- */
    function getScale() {
      var w = el.actorLayer.clientWidth || ROOM_W;
      var h = el.actorLayer.clientHeight || ROOM_H;
      return { sx: w / ROOM_W, sy: h / ROOM_H, w: w, h: h };
    }

    function roomToPx(rx, ry) {
      var s = getScale();
      return { x: rx * s.sx, y: ry * s.sy };
    }

    function pxToRoom(px, py) {
      var s = getScale();
      return {
        x: s.sx > 0 ? px / s.sx : SPOTS.rug.x,
        y: s.sy > 0 ? py / s.sy : SPOTS.rug.y
      };
    }

    function syncActorScaleAndPosition() {
      var s = getScale();
      actor.el.style.setProperty('--cat-size-scale', Math.max(0.45, Math.min(1.15, s.sx)).toFixed(3));
      var p = roomToPx(lastRoomPos.x, lastRoomPos.y);
      actor.setPosition(p.x, p.y);
    }

    /* ---------- Mount Portable Cat Actor ---------- */
    var initialStage = Store.getStage(state.exp);
    var initialPx = roomToPx(SPOTS.rug.x, SPOTS.rug.y);
    var actor = ActorFactory.create({
      id: 'cat-character',
      className: 'cat-character',
      stage: initialStage.id,
      sick: state.sick,
      facing: 'right',
      x: initialPx.x,
      y: initialPx.y,
      ariaLabel: 'Pet your cat'
    });
    actor.mount(el.actorLayer);
    syncActorScaleAndPosition();

    function walkToRoomSpot(rx, ry, onArrive) {
      var clampedX = Store.clamp(rx, FLOOR_BOUNDS.minX, FLOOR_BOUNDS.maxX);
      var clampedY = Store.clamp(ry, FLOOR_BOUNDS.minY, FLOOR_BOUNDS.maxY);
      var targetPx = roomToPx(clampedX, clampedY);
      actor.walkTo(targetPx.x, targetPx.y, {
        onArrive: function () {
          lastRoomPos = { x: clampedX, y: clampedY };
          if (typeof onArrive === 'function') onArrive();
        }
      });
    }

    var prevLayerW = el.actorLayer.clientWidth || ROOM_W;
    var prevLayerH = el.actorLayer.clientHeight || ROOM_H;

    function handleRoomResize() {
      var s = getScale();
      actor.el.style.setProperty('--cat-size-scale', Math.max(0.45, Math.min(1.15, s.sx)).toFixed(3));
      if (prevLayerW > 0 && prevLayerH > 0 && (s.w !== prevLayerW || s.h !== prevLayerH)) {
        var cur = actor.getPosition();
        var nextX = (cur.x / prevLayerW) * s.w;
        var nextY = (cur.y / prevLayerH) * s.h;
        lastRoomPos = { x: nextX / s.sx, y: nextY / s.sy };
        actor.setPosition(nextX, nextY);
      }
      prevLayerW = s.w;
      prevLayerH = s.h;
    }

    if (typeof window.ResizeObserver === 'function') {
      var ro = new window.ResizeObserver(handleRoomResize);
      ro.observe(el.actorLayer);
    }
    window.addEventListener('resize', handleRoomResize);

    /* ---------- Autonomous Room Wandering ---------- */
    actor.startAutoBehavior({
      minDelay: 3800,
      maxDelay: 7400,
      getBounds: function () {
        var tl = roomToPx(FLOOR_BOUNDS.minX, FLOOR_BOUNDS.minY);
        var br = roomToPx(FLOOR_BOUNDS.maxX, FLOOR_BOUNDS.maxY);
        return { minX: tl.x, maxX: br.x, minY: tl.y, maxY: br.y };
      },
      getSunbeamSpot: function () {
        return roomToPx(SPOTS.sunbeam.x, SPOTS.sunbeam.y);
      },
      getMood: function () {
        if (state.sick) return 'sick';
        if (state.hunger < 30 || state.thirst < 30) return 'hungry';
        if (state.happiness >= 75 && state.hunger >= 55 && state.thirst >= 55) return 'content';
        if (state.happiness < 45) return 'sleepy';
        return 'idle';
      }
    });

    /* ---------- Particles & UI Helpers ---------- */
    function spawnParticles(spec) {
      if (!spec) return;
      var colorMap = {
        heart: '#e26d7a',
        sparkle: 'var(--teal)',
        xp: 'var(--accent)',
        zzz: 'var(--text-muted)'
      };
      var count = spec.kind === 'heart' || spec.kind === 'sparkle' ? 3 : 1;
      for (var i = 0; i < count; i += 1) {
        (function (delay) {
          window.setTimeout(function () {
            actor.spawnParticle(spec.text, colorMap[spec.kind] || 'var(--accent)');
          }, delay);
        })(i * 110);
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
        time.textContent = Store.formatLogTime(item.t);
        li.appendChild(msg);
        li.appendChild(time);
        el.logList.appendChild(li);
      }
    }

    function render() {
      var stage = Store.getStage(state.exp);
      var mood = transientMood || Store.deriveIdleMood(state);
      var clumps = state.cleanliness < 25 ? 3 : state.cleanliness < 45 ? 2 : state.cleanliness < 70 ? 1 : 0;

      el.roomWrap.dataset.stage = stage.id;
      el.roomWrap.dataset.mood = mood;
      el.roomWrap.dataset.sick = state.sick ? 'true' : 'false';
      el.roomWrap.dataset.bowl = transientBowl;
      el.roomWrap.dataset.clumps = String(clumps);

      actor.setStage(stage.id);
      actor.setSick(state.sick);

      if (document.activeElement !== el.nameInput) {
        el.nameInput.value = state.name;
      }
      el.stagePill.textContent = stage.label;
      el.stageTitle.textContent = stage.label;

      if (el.eatenPill) {
        var eatenCount = state.eaten || 0;
        el.eatenPill.hidden = eatenCount <= 0;
        el.eatenPill.textContent = eatenCount === 1
          ? '1 word nibbled'
          : eatenCount + ' words nibbled';
      }

      if (el.roamToggle) {
        var roamOn = Boolean(state.roam && state.roam.on);
        el.roamToggle.textContent = roamOn ? 'Roam: On' : 'Roam: Off';
        el.roamToggle.setAttribute('aria-pressed', roamOn ? 'true' : 'false');
      }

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
        var progress = Store.clamp(((state.exp - stage.minExp) / span) * 100, 0, 100);
        el.expFill.style.width = progress.toFixed(1) + '%';
        el.expText.textContent = state.exp + ' / ' + stage.nextExp + ' XP';
        el.expBar.setAttribute('aria-valuenow', String(Math.round(progress)));
      }

      el.ageText.textContent = Store.formatAge(state.bornAt, Date.now());
      el.actionsText.textContent = String(state.actions);

      updateBar('hunger', state.hunger);
      updateBar('thirst', state.thirst);
      updateBar('cleanliness', state.cleanliness);
      updateBar('happiness', state.happiness);

      el.bubble.textContent = customBubble || Store.deriveDefaultBubble(state);
      el.bubble.classList.toggle('is-alert', state.sick);

      renderLog();
    }

    function persist() {
      var ok = Store.writeCookieState(state);
      el.cookiePill.textContent = ok ? 'Saved in cookie' : 'Cookie unavailable';
    }

    function triggerAction(actionId) {
      var res = Store.applyAction(state, actionId, Date.now());
      if (!res) return;

      state = res.state;
      customBubble = res.effect.bubble;

      if (res.effect.anim && res.effect.anim !== 'idle') {
        transientMood = res.effect.anim;
        window.clearTimeout(animTimer);
        animTimer = window.setTimeout(function () {
          transientMood = null;
          render();
        }, 1800);
      }

      if (res.effect.bowl) {
        transientBowl = res.effect.bowl;
        window.clearTimeout(bowlTimer);
        bowlTimer = window.setTimeout(function () {
          transientBowl = 'empty';
          render();
        }, 3800);

        walkToRoomSpot(SPOTS.bowl.x, SPOTS.bowl.y, function () {
          actor.setFacing('left');
          actor.setState('eat', 1600);
          if (res.effect.particle) spawnParticles(res.effect.particle);
          if (res.effect.sound) sound.play(res.effect.sound);
        });
      } else {
        if (actionId === 'litter') {
          actor.setFacing('right');
          actor.setState('sparkle', 1300);
        } else if (actionId === 'pet') {
          actor.setState('pet', 1400);
        } else if (actionId === 'needle' && res.effect.anim === 'cured') {
          actor.setState('cured', 1400);
        }
        if (res.effect.particle) spawnParticles(res.effect.particle);
        if (res.effect.sound) sound.play(res.effect.sound);
      }

      if (res.effect.stageUp) {
        spawnParticles({ kind: 'sparkle', text: '✦' });
        sound.play('cure');
      }

      persist();
      render();
    }

    /* ---------- Event Bindings ---------- */
    var actionButtons = document.querySelectorAll('[data-action]');
    for (var i = 0; i < actionButtons.length; i += 1) {
      actionButtons[i].addEventListener('click', function (evt) {
        triggerAction(evt.currentTarget.getAttribute('data-action'));
      });
    }

    actor.el.addEventListener('click', function (evt) {
      evt.stopPropagation();
      triggerAction('pet');
    });
    actor.el.addEventListener('keydown', function (evt) {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        triggerAction('pet');
      }
    });

    el.roomWrap.addEventListener('click', function (evt) {
      if (evt.target && actor.el.contains(evt.target)) return;
      var rect = el.actorLayer.getBoundingClientRect();
      var clickPxX = evt.clientX - rect.left;
      var clickPxY = evt.clientY - rect.top;
      var roomPt = pxToRoom(clickPxX, clickPxY);
      if (roomPt.y < 245) roomPt.y = FLOOR_BOUNDS.minY;
      walkToRoomSpot(roomPt.x, roomPt.y, function () {
        actor.showThought('meow?', 1100);
      });
    });

    el.roomWrap.addEventListener('mousemove', function (evt) {
      actor.lookAt(evt.clientX, evt.clientY);
    });

    function commitRename() {
      var nextName = Store.sanitizeName(el.nameInput.value);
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

    if (el.roamToggle) {
      el.roamToggle.addEventListener('click', function () {
        var nextOn = !(state.roam && state.roam.on);
        state = Store.setRoamEnabled(state, nextOn, Date.now());
        customBubble = nextOn
          ? state.name + ' will now roam across other pages of the site!'
          : state.name + ' will stay cozy here in the cat room.';
        persist();
        render();
      });
    }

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

      state = Store.createInitialState(Date.now(), 'Mochi');
      transientMood = null;
      transientBowl = 'empty';
      lastRoomPos = { x: SPOTS.rug.x, y: SPOTS.rug.y };
      actor.stopWalking();
      syncActorScaleAndPosition();
      actor.setState('idle');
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
      var res = Store.applyElapsed(state, tickNow, true, Math.random);
      state = res.state;
      if (res.becameSick) {
        customBubble = state.name + ' feels unwell — give a gentle shot (Needle)!';
      } else if (Store.deriveIdleMood(state) === 'sleepy' && !transientMood) {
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
