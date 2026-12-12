(function () {
  'use strict';

  var TICK_MS = 15000;
  var BOWL_VISIBLE_MS = 5500;
  var ROOM_W = 1040;
  var ROOM_H = 460;
  var FLOOR_BOUNDS = { minX: 60, maxX: 980, minY: 270, maxY: 438 };
  var YARN_BOUNDS = { minX: 110, maxX: 930, minY: 288, maxY: 430 };
  var SPOTS = {
    rug: { x: 420, y: 374 },
    foodBowl: { x: 184, y: 386 },
    drinkBowl: { x: 274, y: 396 },
    litter: { x: 895, y: 362 },
    sunbeam: { x: 420, y: 370 }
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
      roomSvg: document.getElementById('cat-room-svg'),
      actorLayer: actorLayer,
      windowGroup: document.getElementById('room-window-group'),
      shelfGroup: document.getElementById('room-shelf-group'),
      rugGroup: document.getElementById('room-rug-group'),
      sunbeam1: document.getElementById('sunbeam-1'),
      sunbeam2: document.getElementById('sunbeam-2'),
      sunbeam3: document.getElementById('sunbeam-3'),
      foodBowl: document.getElementById('cat-food-bowl'),
      drinkBowl: document.getElementById('cat-drink-bowl'),
      litterBox: document.getElementById('cat-litter-box'),
      yarnBall: document.getElementById('cat-yarn-ball'),
      yarnSphere: document.querySelector('#cat-yarn-ball .cat-yarn-ball__sphere'),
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
    var foodBowlTimer = null;
    var drinkBowlTimer = null;
    var resetTimer = null;
    var activityTimer = null;
    var postMealLitterTimer = null;
    var roomBehaviorTimer = null;
    var yarnRollRaf = null;
    var confirmReset = false;
    var transientMood = null;
    var transientFoodBowl = 'empty';
    var transientDrinkBowl = 'empty';
    var customBubble = null;
    var lastRoomPos = { x: SPOTS.rug.x, y: SPOTS.rug.y };
    var yarnPos = { x: Math.round(ROOM_W * 0.62), y: Math.min(YARN_BOUNDS.maxY, ROOM_H - 64) };
    var yarnRot = 0;
    var activeSequence = null;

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
    state = Store.setRoamTab(state, '/pet/', now);
    Store.writeCookieState(state);

    /* ---------- Dynamic 1:1 Pixel Coordinate Layout ---------- */
    function layoutDynamicRoom() {
      var w = Math.max(320, Math.round(el.roomWrap.clientWidth || 1040));
      var h = Math.max(320, Math.round(el.roomWrap.clientHeight || 460));
      var prevW = ROOM_W || w;
      var prevH = ROOM_H || h;
      ROOM_W = w;
      ROOM_H = h;

      if (el.roomSvg) {
        el.roomSvg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      }

      var isCompact = w < 640;
      var floorTop = Math.round(h * 0.56);
      var floorBottom = h - 22;

      FLOOR_BOUNDS = {
        minX: Math.min(54, Math.round(w * 0.08)),
        maxX: Math.max(260, w - 54),
        minY: floorTop,
        maxY: floorBottom
      };

      YARN_BOUNDS = {
        minX: Math.min(72, Math.round(w * 0.1)),
        maxX: Math.max(240, w - 72),
        minY: floorTop + 14,
        maxY: floorBottom - 8
      };

      // Place natural 1:1 props cleanly across the full width
      var winX = Math.max(20, Math.round(w * 0.12));
      var winY = 22;
      if (el.windowGroup) {
        el.windowGroup.setAttribute('transform', 'translate(' + winX + ', ' + winY + ')');
      }

      var shelfX = Math.max(winX + 230, Math.round(w * 0.78) - 78);
      if (shelfX + 164 > w - 16) shelfX = Math.max(20, w - 176);
      var shelfY = 50;
      if (el.shelfGroup) {
        el.shelfGroup.setAttribute('transform', 'translate(' + shelfX + ', ' + shelfY + ')');
        el.shelfGroup.style.display = isCompact ? 'none' : '';
      }

      var rugX = Math.round(w * (isCompact ? 0.5 : 0.38));
      var rugY = h - 78;
      if (el.rugGroup) {
        el.rugGroup.setAttribute('transform', 'translate(' + rugX + ', ' + rugY + ')');
      }

      if (el.sunbeam1 && el.sunbeam2 && el.sunbeam3) {
        var sy = winY + 134;
        el.sunbeam1.setAttribute('x1', String(winX + 28));
        el.sunbeam1.setAttribute('y1', String(sy));
        el.sunbeam1.setAttribute('x2', String(rugX - 108));
        el.sunbeam1.setAttribute('y2', String(rugY + 2));

        el.sunbeam2.setAttribute('x1', String(winX + 100));
        el.sunbeam2.setAttribute('y1', String(sy));
        el.sunbeam2.setAttribute('x2', String(rugX - 8));
        el.sunbeam2.setAttribute('y2', String(rugY + 16));

        el.sunbeam3.setAttribute('x1', String(winX + 172));
        el.sunbeam3.setAttribute('y1', String(sy));
        el.sunbeam3.setAttribute('x2', String(rugX + 98));
        el.sunbeam3.setAttribute('y2', String(rugY + 6));
      }

      var foodX = Math.max(20, Math.round(w * 0.06));
      var foodY = h - 92;
      if (el.foodBowl) {
        el.foodBowl.setAttribute('transform', 'translate(' + foodX + ', ' + foodY + ')');
      }

      var drinkX = foodX + (isCompact ? 80 : 94);
      var drinkY = h - 80;
      if (el.drinkBowl) {
        el.drinkBowl.setAttribute('transform', 'translate(' + drinkX + ', ' + drinkY + ')');
      }

      var litterX = Math.max(drinkX + 110, w - Math.max(150, Math.round(w * 0.11)));
      if (litterX + 128 > w - 16) litterX = Math.max(180, w - 144);
      var litterY = h - 114;
      if (el.litterBox) {
        el.litterBox.setAttribute('transform', 'translate(' + litterX + ', ' + litterY + ')');
      }

      SPOTS.rug = { x: rugX, y: rugY + 6 };
      SPOTS.sunbeam = { x: rugX, y: rugY + 2 };
      SPOTS.foodBowl = { x: foodX + 100, y: foodY + 34 };
      SPOTS.drinkBowl = { x: drinkX + 90, y: drinkY + 30 };
      SPOTS.litter = { x: litterX + 54, y: litterY + 40 };

      // Keep yarn and cat smoothly scaled/clamped when viewport resizes
      if (typeof yarnPos !== 'undefined' && yarnPos) {
        yarnPos.x = Store.clamp((yarnPos.x / prevW) * w, YARN_BOUNDS.minX, YARN_BOUNDS.maxX);
        yarnPos.y = Store.clamp((yarnPos.y / prevH) * h, YARN_BOUNDS.minY, YARN_BOUNDS.maxY);
      }
      if (typeof lastRoomPos !== 'undefined' && lastRoomPos) {
        lastRoomPos.x = Store.clamp((lastRoomPos.x / prevW) * w, FLOOR_BOUNDS.minX, FLOOR_BOUNDS.maxX);
        lastRoomPos.y = Store.clamp((lastRoomPos.y / prevH) * h, FLOOR_BOUNDS.minY, FLOOR_BOUNDS.maxY);
      }
    }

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

    function computeCatScale() {
      return ROOM_W < 640 ? '0.82' : '0.92';
    }

    function syncActorScaleAndPosition() {
      layoutDynamicRoom();
      actor.el.style.setProperty('--cat-size-scale', computeCatScale());
      var p = roomToPx(lastRoomPos.x, lastRoomPos.y);
      actor.setPosition(p.x, p.y);
      applyYarnTransform();
    }

    layoutDynamicRoom();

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

    function walkToRoomSpot(rx, ry, onArrive, extraOpts) {
      var clampedX = Store.clamp(rx, FLOOR_BOUNDS.minX, FLOOR_BOUNDS.maxX);
      var clampedY = Store.clamp(ry, FLOOR_BOUNDS.minY, FLOOR_BOUNDS.maxY);
      var targetPx = roomToPx(clampedX, clampedY);
      var walkOpts = {
        onArrive: function () {
          lastRoomPos = { x: clampedX, y: clampedY };
          if (typeof onArrive === 'function') onArrive();
        }
      };
      if (extraOpts && typeof extraOpts === 'object') {
        if (extraOpts.gait) walkOpts.gait = extraOpts.gait;
        if (extraOpts.noPause) walkOpts.noPause = extraOpts.noPause;
      }
      actor.walkTo(targetPx.x, targetPx.y, walkOpts);
    }

    var prevLayerW = el.actorLayer.clientWidth || ROOM_W;
    var prevLayerH = el.actorLayer.clientHeight || ROOM_H;

    function handleRoomResize() {
      var curW = el.roomWrap.clientWidth || ROOM_W;
      var curH = el.roomWrap.clientHeight || ROOM_H;
      if (curW !== prevLayerW || curH !== prevLayerH) {
        syncActorScaleAndPosition();
        prevLayerW = curW;
        prevLayerH = curH;
      }
    }

    if (typeof window.ResizeObserver === 'function') {
      var ro = new window.ResizeObserver(handleRoomResize);
      ro.observe(el.actorLayer);
    }
    window.addEventListener('resize', handleRoomResize);

    /* ---------- Yarn Ball & Litter Box Sequences ---------- */
    function applyYarnTransform() {
      if (el.yarnBall) {
        el.yarnBall.setAttribute('transform', 'translate(' + yarnPos.x.toFixed(1) + ', ' + yarnPos.y.toFixed(1) + ')');
      }
      if (el.yarnSphere) {
        el.yarnSphere.setAttribute('transform', 'rotate(' + yarnRot.toFixed(1) + ')');
      }
    }

    function stopYarnRoll() {
      if (yarnRollRaf !== null) {
        window.cancelAnimationFrame(yarnRollRaf);
        yarnRollRaf = null;
      }
    }

    function rollYarnTo(targetX, targetY) {
      stopYarnRoll();
      var startX = yarnPos.x;
      var startY = yarnPos.y;
      var startRot = yarnRot;
      var dx = targetX - startX;
      var dy = targetY - startY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var rotDelta = (dx >= 0 ? 1 : -1) * Math.max(160, dist * 1.65);
      var duration = 680;
      var startTs = 0;

      function step(ts) {
        if (!startTs) startTs = ts;
        var t = Math.min(1, (ts - startTs) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        yarnPos.x = startX + dx * eased;
        yarnPos.y = startY + dy * eased;
        yarnRot = startRot + rotDelta * eased;
        applyYarnTransform();
        if (t < 1) {
          yarnRollRaf = window.requestAnimationFrame(step);
        } else {
          yarnRollRaf = null;
        }
      }

      yarnRollRaf = window.requestAnimationFrame(step);
    }

    function pickKickTarget(fromX, fromY) {
      var dx = yarnPos.x - fromX;
      var dy = yarnPos.y - fromY;
      var len = Math.sqrt(dx * dx + dy * dy);
      var dirX = len > 1 ? dx / len : (Math.random() < 0.5 ? 1 : -1);
      var dirY = len > 1 ? dy / len : (Math.random() * 0.6 - 0.3);
      var kickDist = 190 + Math.random() * 170;
      var jitterY = (Math.random() - 0.5) * 76;

      var targetX = yarnPos.x + dirX * kickDist;
      var targetY = yarnPos.y + dirY * (kickDist * 0.45) + jitterY;

      // Soft bounce off open-space edges if kicked near a side
      if (targetX < YARN_BOUNDS.minX) {
        targetX = YARN_BOUNDS.minX + Math.min(220, YARN_BOUNDS.minX - targetX + 70);
      } else if (targetX > YARN_BOUNDS.maxX) {
        targetX = YARN_BOUNDS.maxX - Math.min(220, targetX - YARN_BOUNDS.maxX + 70);
      }
      targetX = Store.clamp(targetX, YARN_BOUNDS.minX, YARN_BOUNDS.maxX);
      targetY = Store.clamp(targetY, YARN_BOUNDS.minY, YARN_BOUNDS.maxY);

      if (Math.abs(targetX - yarnPos.x) < 90) {
        targetX = yarnPos.x > (YARN_BOUNDS.minX + YARN_BOUNDS.maxX) / 2
          ? Store.clamp(yarnPos.x - 220, YARN_BOUNDS.minX, YARN_BOUNDS.maxX)
          : Store.clamp(yarnPos.x + 220, YARN_BOUNDS.minX, YARN_BOUNDS.maxX);
      }
      return { x: targetX, y: targetY };
    }

    var lastBumpKickAt = 0;

    function triggerYarnKick(kickerX, kickerY, isUserOrPlay) {
      var nextSpot = pickKickTarget(kickerX, kickerY);
      rollYarnTo(nextSpot.x, nextSpot.y);

      var prevStage = Store.getStage(state.exp);
      state = Store.recordYarnPlay(state, Date.now());
      var nextStage = Store.getStage(state.exp);
      var stageUp = nextStage.id !== prevStage.id ? nextStage : null;
      customBubble = stageUp
        ? state.name + ' grew into a ' + stageUp.label + '!'
        : state.name + ' kicks the ball of yarn across the space!';
      spawnParticles({ kind: 'xp', text: '+5 XP' });
      if (stageUp) {
        spawnParticles({ kind: 'sparkle', text: '✦' });
        sound.play('cure');
      } else if (isUserOrPlay) {
        sound.play('chirp');
      }
      persist();
      render();
      return nextSpot;
    }

    // Automatically kick the yarn ball if the cat bumps into it while roaming
    window.setInterval(function () {
      if (state.sick || yarnRollRaf !== null || activeSequence === 'yarn') return;
      var nowTs = Date.now();
      if (nowTs - lastBumpKickAt < 2200) return;
      var curPx = actor.getPosition();
      var curRoom = pxToRoom(curPx.x, curPx.y);
      var dx = yarnPos.x - curRoom.x;
      var dy = yarnPos.y - curRoom.y;
      if (Math.sqrt(dx * dx + dy * dy) < 48) {
        lastBumpKickAt = nowTs;
        actor.showThought('kick!', 800);
        triggerYarnKick(curRoom.x, curRoom.y, false);
      }
    }, 240);

    function cancelActiveSequence() {
      window.clearTimeout(activityTimer);
      activityTimer = null;
      if (activeSequence) {
        activeSequence = null;
        actor.setPaused(false);
      }
    }

    function playWithYarn(isUserInitiated) {
      if (state.sick) {
        if (isUserInitiated) {
          customBubble = state.name + ' feels too unwell to play right now — try Needle first!';
          render();
        }
        return;
      }
      if (activeSequence === 'yarn') return;
      cancelActiveSequence();
      activeSequence = 'yarn';
      actor.setPaused(true);

      var curPx = actor.getPosition();
      var curRoom = pxToRoom(curPx.x, curPx.y);
      var approachSide = curRoom.x <= yarnPos.x ? -44 : 44;
      var approachX = Store.clamp(yarnPos.x + approachSide, FLOOR_BOUNDS.minX, FLOOR_BOUNDS.maxX);
      var approachY = Store.clamp(yarnPos.y + 4, FLOOR_BOUNDS.minY, FLOOR_BOUNDS.maxY);

      walkToRoomSpot(approachX, approachY, function () {
        if (activeSequence !== 'yarn') return;
        actor.setFacing(yarnPos.x >= approachX ? 'right' : 'left');
        actor.setState('play', 920);
        actor.showThought('bat!', 900);
        sound.play('chirp');

        activityTimer = window.setTimeout(function () {
          if (activeSequence !== 'yarn') return;
          lastBumpKickAt = Date.now();
          var nextSpot = triggerYarnKick(approachX, approachY, true);

          activityTimer = window.setTimeout(function () {
            if (activeSequence !== 'yarn') return;
            var chaseOffset = nextSpot.x >= approachX ? -42 : 42;
            var chaseX = Store.clamp(nextSpot.x + chaseOffset, FLOOR_BOUNDS.minX, FLOOR_BOUNDS.maxX);
            var chaseY = Store.clamp(nextSpot.y + 4, FLOOR_BOUNDS.minY, FLOOR_BOUNDS.maxY);
            walkToRoomSpot(chaseX, chaseY, function () {
              if (activeSequence !== 'yarn') return;
              actor.setFacing(nextSpot.x >= chaseX ? 'right' : 'left');
              actor.setState('idle');
              activeSequence = null;
              actor.setPaused(false);
            }, { gait: 'trot', noPause: true });
          }, 560);
        }, 320);
      }, { gait: 'trot', noPause: true });
    }

    function visitLitterBox() {
      if (state.sick || activeSequence || state.cleanliness <= 15) return;
      activeSequence = 'litter';
      actor.setPaused(true);

      walkToRoomSpot(SPOTS.litter.x, SPOTS.litter.y, function () {
        if (activeSequence !== 'litter') return;
        actor.setFacing(Math.random() < 0.5 ? 'left' : 'right');
        actor.setState('litter', 2600);
        actor.showThought('...', 2500);

        activityTimer = window.setTimeout(function () {
          if (activeSequence !== 'litter') return;
          state = Store.recordLitterUse(state, Date.now());
          customBubble = state.name + ' used the litter box.';
          persist();
          render();

          var exitX = 680 + (Math.random() * 110 - 55);
          var exitY = 382 + (Math.random() * 34 - 17);
          walkToRoomSpot(exitX, exitY, function () {
            if (activeSequence !== 'litter') return;
            actor.setState('idle');
            activeSequence = null;
            actor.setPaused(false);
          });
        }, 2600);
      });
    }

    function schedulePostMealLitter() {
      if (postMealLitterTimer !== null) return;
      var delay = 25000 + Math.random() * 20000;
      postMealLitterTimer = window.setTimeout(function () {
        postMealLitterTimer = null;
        if (!state.sick && !activeSequence && !actor.isBusy() && state.cleanliness > 15) {
          visitLitterBox();
        }
      }, delay);
    }

    function scheduleRoomActivities() {
      window.clearTimeout(roomBehaviorTimer);
      var delay = 14000 + Math.random() * 14000;
      roomBehaviorTimer = window.setTimeout(function () {
        if (!state.sick && !activeSequence && !actor.isBusy()) {
          var roll = Math.random();
          if (roll < 0.32 && state.happiness > 30) {
            playWithYarn(false);
          } else if (roll < 0.52 && state.cleanliness > 15) {
            visitLitterBox();
          } else if (roll < 0.72) {
            walkToRoomSpot(SPOTS.rug.x + (Math.random() * 44 - 22), SPOTS.rug.y + (Math.random() * 14 - 7), function () {
              if (!state.sick && !activeSequence) {
                actor.setState('nap', 6400);
              }
            });
          }
        }
        scheduleRoomActivities();
      }, delay);
    }

    applyYarnTransform();
    scheduleRoomActivities();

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
        return roomToPx(SPOTS.rug.x, SPOTS.rug.y);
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
      el.roomWrap.dataset.foodBowl = transientFoodBowl;
      el.roomWrap.dataset.drinkBowl = transientDrinkBowl;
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

      cancelActiveSequence();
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

      if (res.effect.bowl === 'food') {
        transientFoodBowl = 'food';
        window.clearTimeout(foodBowlTimer);
        foodBowlTimer = window.setTimeout(function () {
          transientFoodBowl = 'empty';
          render();
        }, BOWL_VISIBLE_MS);

        walkToRoomSpot(SPOTS.foodBowl.x, SPOTS.foodBowl.y, function () {
          actor.setFacing('left');
          actor.setState('eat', 1800);
          if (res.effect.particle) spawnParticles(res.effect.particle);
          if (res.effect.sound) sound.play(res.effect.sound);
        });
        schedulePostMealLitter();
      } else if (res.effect.bowl === 'milk' || res.effect.bowl === 'water') {
        transientDrinkBowl = res.effect.bowl;
        window.clearTimeout(drinkBowlTimer);
        drinkBowlTimer = window.setTimeout(function () {
          transientDrinkBowl = 'empty';
          render();
        }, BOWL_VISIBLE_MS);

        walkToRoomSpot(SPOTS.drinkBowl.x, SPOTS.drinkBowl.y, function () {
          actor.setFacing('left');
          actor.setState('eat', 1800);
          if (res.effect.particle) spawnParticles(res.effect.particle);
          if (res.effect.sound) sound.play(res.effect.sound);
        });
        schedulePostMealLitter();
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

    if (el.yarnBall) {
      el.yarnBall.addEventListener('click', function (evt) {
        evt.stopPropagation();
        playWithYarn(true);
      });
      el.yarnBall.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          evt.stopPropagation();
          playWithYarn(true);
        }
      });
    }

    el.roomWrap.addEventListener('click', function (evt) {
      if (evt.target && actor.el.contains(evt.target)) return;
      if (evt.target && el.yarnBall && el.yarnBall.contains(evt.target)) return;
      cancelActiveSequence();
      var rect = el.actorLayer.getBoundingClientRect();
      var clickPxX = evt.clientX - rect.left;
      var clickPxY = evt.clientY - rect.top;
      var roomPt = pxToRoom(clickPxX, clickPxY);
      if (roomPt.y < 280) roomPt.y = FLOOR_BOUNDS.minY;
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
          : state.name + ' will stay cozy here in the pet room.';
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
          el.resetBtn.textContent = 'Adopt New Pet';
          el.resetBtn.classList.remove('is-confirm');
        }, 4000);
        return;
      }

      confirmReset = false;
      window.clearTimeout(resetTimer);
      el.resetBtn.textContent = 'Adopt New Pet';
      el.resetBtn.classList.remove('is-confirm');

      cancelActiveSequence();
      stopYarnRoll();
      window.clearTimeout(foodBowlTimer);
      window.clearTimeout(drinkBowlTimer);
      window.clearTimeout(postMealLitterTimer);
      postMealLitterTimer = null;

      state = Store.createInitialState(Date.now(), 'Mochi');
      transientMood = null;
      transientFoodBowl = 'empty';
      transientDrinkBowl = 'empty';
      lastRoomPos = { x: SPOTS.rug.x, y: SPOTS.rug.y };
      yarnPos = { x: 650, y: 386 };
      yarnRot = 0;
      applyYarnTransform();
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
