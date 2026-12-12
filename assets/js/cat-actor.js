(function (root) {
  'use strict';

  var STAGE_SPEEDS = {
    newborn: 92,
    kitten: 112,
    young: 132,
    adult: 148
  };

  function prefersReducedMotion() {
    return Boolean(
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function buildCatSvgMarkup() {
    return (
      '<svg class="cat-actor__svg" viewBox="0 0 216 136" aria-hidden="true">' +
        '<rect x="28" y="20" width="164" height="108" fill="transparent" />' +
        '<path class="cat-actor-shadow" d="M48 128 Q106 130 156 128" fill="none" stroke="var(--cat-stroke)" stroke-opacity="0.22" stroke-width="1.3" stroke-linecap="round" />' +
        '<g class="cat-actor-body" fill="none" stroke="var(--cat-stroke)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<g class="cat-actor-tail">' +
            '<path d="M52 74 C30 70 16 52 21 34 C25 20 39 18 42 29 C44 37 35 43 30 39" stroke-width="2.3" />' +
          '</g>' +
          '<g class="cat-actor-leg cat-actor-leg--bf" opacity="0.54">' +
            '<path d="M66 86 C62 97 59 107 63 119 C64 123 66 126 73 126" stroke-width="2.0" />' +
          '</g>' +
          '<g class="cat-actor-leg cat-actor-leg--ff" opacity="0.54">' +
            '<path d="M138 86 C141 99 141 110 140 120 C140 124 142 126 149 126" stroke-width="2.0" />' +
          '</g>' +
          '<g class="cat-actor-torso">' +
            '<path d="M52 74 C66 59 108 59 132 67 C138 69 144 67 148 62" stroke-width="2.3" />' +
            '<path d="M67 86 C86 92 112 92 128 86" stroke-width="2.1" />' +
            '<path d="M138 86 C148 82 153 74 154 66" stroke-width="2.1" />' +
            '<path d="M52 74 C49 79 51 83 56 85" stroke-width="2.1" />' +
          '</g>' +
          '<g class="cat-actor-leg cat-actor-leg--bn">' +
            '<path d="M56 84 C50 96 49 107 54 119 C55 123 58 126 65 126" stroke-width="2.2" />' +
          '</g>' +
          '<g class="cat-actor-leg cat-actor-leg--fn">' +
            '<path d="M128 86 C130 99 129 110 128 120 C128 124 130 126 137 126" stroke-width="2.2" />' +
          '</g>' +
          '<g class="cat-actor-head">' +
            '<g class="cat-actor-ear cat-actor-ear--back" opacity="0.58">' +
              '<path d="M147 45 L150 26 L161 40" stroke-width="2.0" />' +
            '</g>' +
            '<g class="cat-actor-ear cat-actor-ear--front">' +
              '<path d="M159 41 L168 22 L175 43" stroke-width="2.2" />' +
            '</g>' +
            '<path d="M146 53 C147 43 157 38 169 40 C180 42 188 49 189 58 C190 66 183 73 174 74 C164 75 154 72 149 65" stroke-width="2.2" />' +
            '<g class="cat-actor-eyes cat-actor-eyes--normal">' +
              '<g class="cat-actor-pupils">' +
                '<ellipse cx="174" cy="54" rx="2.6" ry="3.2" stroke-width="1.8" />' +
                '<ellipse cx="183.5" cy="53.5" rx="1.8" ry="2.5" stroke-width="1.5" opacity="0.72" />' +
              '</g>' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--happy">' +
              '<path d="M170 55 Q174 50 178 55" stroke-width="2.0" />' +
              '<path d="M181 54.5 Q183.5 51 186 54.5" stroke-width="1.8" opacity="0.75" />' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--sleepy">' +
              '<path d="M170 54 Q174 58 178 54" stroke-width="1.9" />' +
              '<path d="M181 54 Q183.5 57 186 54" stroke-width="1.7" opacity="0.75" />' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--sick">' +
              '<path d="M171 51 L177 57 M177 51 L171 57" stroke-width="1.9" />' +
              '<path d="M181 51 L185.5 56 M185.5 51 L181 56" stroke-width="1.6" opacity="0.75" />' +
            '</g>' +
            '<path d="M186 59 L189.5 59 L187.8 61.8 Z" stroke-width="1.5" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--smile" d="M182 65 Q185.5 67.5 188 64.5" stroke-width="1.7" />' +
            '<ellipse class="cat-actor-mouth cat-actor-mouth--open" cx="185.5" cy="66.5" rx="3.1" ry="2.5" stroke-width="1.6" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--worried" d="M181 67 Q185 64 188.5 67" stroke-width="1.7" />' +
            '<g stroke-opacity="0.65" stroke-width="1.3">' +
              '<line x1="186" y1="61" x2="203" y2="58" />' +
              '<line x1="186" y1="63.5" x2="205" y2="64" />' +
              '<line x1="185" y1="66" x2="202" y2="69.5" />' +
              '<line x1="165" y1="62" x2="152" y2="61" />' +
              '<line x1="165" y1="65" x2="153" y2="67" />' +
            '</g>' +
            '<g class="cat-actor-sick-props">' +
              '<path d="M142 36 C142 36 146 42 146 45 A4 4 0 1 1 138 45 C138 42 142 36 142 36 Z" stroke="var(--accent, #268bd2)" stroke-width="1.6" />' +
              '<g transform="translate(186, 66) rotate(18)">' +
                '<rect x="0" y="-2.4" width="22" height="4.8" rx="2.4" stroke="var(--cat-danger)" stroke-width="1.5" />' +
                '<line x1="11" y1="0" x2="19" y2="0" stroke="var(--cat-danger)" stroke-width="1.5" />' +
              '</g>' +
            '</g>' +
            '<g class="cat-actor-chomp" stroke="var(--cat-stroke)" stroke-width="1.6">' +
              '<line x1="194" y1="58" x2="201" y2="54" />' +
              '<line x1="196" y1="64" x2="205" y2="64" />' +
              '<line x1="194" y1="70" x2="201" y2="74" />' +
            '</g>' +
          '</g>' +
          '<g class="cat-actor-zzz" fill="var(--text-muted, #657b83)" stroke="none" font-family="var(--font-mono, monospace)" font-weight="600">' +
            '<text x="178" y="30" font-size="12">z</text>' +
            '<text x="190" y="18" font-size="15">Z</text>' +
            '<text x="203" y="8" font-size="10" opacity="0.8">z</text>' +
          '</g>' +
        '</g>' +
        '<g class="cat-actor-syringe" fill="none" aria-hidden="true">' +
          '<g transform="translate(108, 36) rotate(28)">' +
            '<line x1="-12" y1="0" x2="0" y2="0" stroke="var(--text-muted, #657b83)" stroke-width="1.8" stroke-linecap="round" />' +
            '<rect x="0" y="-5" width="28" height="10" rx="2" stroke="var(--teal, #2aa198)" stroke-width="1.8" />' +
            '<line x1="6" y1="-5" x2="6" y2="5" stroke="var(--teal, #2aa198)" stroke-width="1.4" />' +
            '<line x1="14" y1="-5" x2="14" y2="5" stroke="var(--teal, #2aa198)" stroke-width="1.4" />' +
            '<line x1="28" y1="0" x2="38" y2="0" stroke="var(--teal, #2aa198)" stroke-width="2" />' +
            '<line x1="38" y1="-5" x2="38" y2="5" stroke="var(--teal, #2aa198)" stroke-width="2" stroke-linecap="round" />' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  function createActor(options) {
    var opts = options || {};
    var el = document.createElement('div');
    el.className = 'cat-actor' + (opts.className ? ' ' + opts.className : '');
    if (opts.id) el.id = opts.id;
    el.setAttribute('data-stage', opts.stage || 'newborn');
    el.setAttribute('data-facing', opts.facing || 'right');
    el.setAttribute('data-state', opts.state || 'idle');
    el.setAttribute('data-sick', opts.sick ? 'true' : 'false');
    if (opts.interactive !== false) {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', opts.ariaLabel || 'Pet your cat');
    }

    el.innerHTML =
      '<div class="cat-actor__thought" aria-live="polite"></div>' +
      '<div class="cat-actor__particles" aria-hidden="true"></div>' +
      '<div class="cat-actor__anchor">' +
        '<div class="cat-actor__scale">' +
          '<div class="cat-actor__flip">' +
            buildCatSvgMarkup() +
          '</div>' +
        '</div>' +
      '</div>';

    var thoughtEl = el.querySelector('.cat-actor__thought');
    var particlesEl = el.querySelector('.cat-actor__particles');
    var pupilsEl = el.querySelector('.cat-actor-pupils');

    var pos = { x: opts.x || 0, y: opts.y || 0 };
    var stageId = opts.stage || 'newborn';
    var isSick = Boolean(opts.sick);
    var facing = opts.facing || 'right';
    var currentState = opts.state || 'idle';
    var stateTimer = null;
    var thoughtTimer = null;
    var rafId = null;
    var walkTarget = null;
    var lastFrameTs = 0;
    var destroyed = false;
    var paused = false;
    var autoConfig = null;
    var autoTimer = null;

    function applyTransform() {
      el.style.transform = 'translate3d(' + pos.x.toFixed(1) + 'px, ' + pos.y.toFixed(1) + 'px, 0)';
    }

    function setPosition(x, y) {
      pos.x = Number(x) || 0;
      pos.y = Number(y) || 0;
      applyTransform();
    }

    function getPosition() {
      return { x: pos.x, y: pos.y };
    }

    function setFacing(dir) {
      facing = dir === 'left' ? 'left' : 'right';
      el.setAttribute('data-facing', facing);
    }

    function setStage(nextStage) {
      stageId = nextStage || 'newborn';
      el.setAttribute('data-stage', stageId);
    }

    function setSick(flag) {
      isSick = Boolean(flag);
      el.setAttribute('data-sick', isSick ? 'true' : 'false');
      if (isSick && (currentState === 'idle' || currentState === 'nap')) {
        currentState = 'sick';
        el.setAttribute('data-state', 'sick');
      } else if (!isSick && currentState === 'sick') {
        currentState = 'idle';
        el.setAttribute('data-state', 'idle');
      }
    }

    function setState(state, durationMs) {
      window.clearTimeout(stateTimer);
      stateTimer = null;
      currentState = state || (isSick ? 'sick' : 'idle');
      el.setAttribute('data-state', currentState);
      if (typeof durationMs === 'number' && durationMs > 0) {
        stateTimer = window.setTimeout(function () {
          stateTimer = null;
          if (destroyed || walkTarget) return;
          currentState = isSick ? 'sick' : 'idle';
          el.setAttribute('data-state', currentState);
        }, durationMs);
      }
    }

    function stopWalking() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      walkTarget = null;
      lastFrameTs = 0;
      el.style.removeProperty('--cat-gait-duration');
      if (currentState === 'walk') {
        currentState = isSick ? 'sick' : 'idle';
        el.setAttribute('data-state', currentState);
      }
    }

    function getWalkSpeed(overrideSpeed, gait) {
      var base = (typeof overrideSpeed === 'number' && overrideSpeed > 0)
        ? overrideSpeed
        : (STAGE_SPEEDS[stageId] || 120);
      if (gait === 'trot') base *= 1.55;
      else if (gait === 'stalk') base *= 0.72;
      if (isSick) base *= 0.5;
      if (prefersReducedMotion()) base *= 0.78;
      return base;
    }

    function stepWalk(ts) {
      if (destroyed || !walkTarget) {
        rafId = null;
        return;
      }
      if (!lastFrameTs) lastFrameTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000));
      lastFrameTs = ts;

      // Handle brief curious mid-stroll pause
      if (walkTarget.pauseLeft > 0) {
        walkTarget.pauseLeft -= dt;
        if (walkTarget.pauseLeft <= 0) {
          walkTarget.pauseLeft = 0;
          currentState = 'walk';
          el.setAttribute('data-state', 'walk');
        }
        rafId = window.requestAnimationFrame(stepWalk);
        return;
      }

      var total = walkTarget.totalDist;
      var remaining = Math.max(0, total - walkTarget.traveled);

      if (remaining <= walkTarget.tolerance) {
        setPosition(walkTarget.x, walkTarget.y);
        el.style.removeProperty('--cat-gait-duration');
        var arrived = walkTarget;
        walkTarget = null;
        rafId = null;
        lastFrameTs = 0;
        currentState = isSick ? 'sick' : 'idle';
        el.setAttribute('data-state', currentState);
        if (typeof arrived.onArrive === 'function') {
          arrived.onArrive();
        }
        return;
      }

      var progress = total > 0 ? walkTarget.traveled / total : 1;

      // Trigger one optional brief curious pause mid-stroll
      if (walkTarget.pauseAt > 0 && !walkTarget.didPause && progress >= walkTarget.pauseAt) {
        walkTarget.didPause = true;
        walkTarget.pauseLeft = 0.42 + Math.random() * 0.48;
        currentState = 'idle';
        el.setAttribute('data-state', 'idle');
        rafId = window.requestAnimationFrame(stepWalk);
        return;
      }

      // Smooth acceleration (ease-in) and natural braking (ease-out)
      var accelRamp = Math.min(1, walkTarget.traveled / 58);
      var easeIn = 0.34 + 0.66 * (1 - Math.pow(1 - accelRamp, 2));
      var decelWindow = walkTarget.gait === 'stalk' ? 110 : 78;
      var decelRamp = Math.min(1, remaining / decelWindow);
      var easeOut = 0.26 + 0.74 * Math.sqrt(decelRamp);

      // Rhythmic hind-leg push-off pulse coupled to stride phase
      var baseSpeed = walkTarget.baseSpeed * walkTarget.moodFactor;
      var strideFreq = walkTarget.gait === 'trot' ? 17.5 : (walkTarget.gait === 'stalk' ? 9.5 : 12.8);
      walkTarget.stridePhase += dt * strideFreq * Math.max(0.45, Math.min(easeIn, easeOut));
      var pulseAmp = prefersReducedMotion() ? 0 : (walkTarget.gait === 'trot' ? 0.2 : 0.14);
      var stridePulse = 1 + pulseAmp * Math.sin(walkTarget.stridePhase);

      var curSpeed = Math.max(22, baseSpeed * Math.min(easeIn, easeOut) * stridePulse);

      // Sync CSS four-leg gait duration to instantaneous speed (prevents ice-skating)
      var gaitSec = Math.max(0.24, Math.min(0.64, 54 / curSpeed));
      el.style.setProperty('--cat-gait-duration', gaitSec.toFixed(3) + 's');

      var step = Math.min(remaining, curSpeed * dt);
      walkTarget.traveled += step;

      var t = total > 0 ? Math.min(1, walkTarget.traveled / total) : 1;
      var arcOffset = walkTarget.arcAmp * Math.sin(t * Math.PI);
      var nextX = walkTarget.startX + walkTarget.dirX * walkTarget.traveled + walkTarget.perpX * arcOffset;
      var nextY = walkTarget.startY + walkTarget.dirY * walkTarget.traveled + walkTarget.perpY * arcOffset;

      var moveDx = nextX - pos.x;
      if (Math.abs(moveDx) > 0.4) {
        setFacing(moveDx < 0 ? 'left' : 'right');
      }

      setPosition(nextX, nextY);
      rafId = window.requestAnimationFrame(stepWalk);
    }

    function walkTo(x, y, walkOpts) {
      if (destroyed) return;
      stopWalking();
      window.clearTimeout(stateTimer);
      stateTimer = null;

      var optsObj = walkOpts && typeof walkOpts === 'object' ? walkOpts : {};
      var onArrive = typeof walkOpts === 'function' ? walkOpts : optsObj.onArrive;
      var speed = optsObj.speed || null;
      var tolerance = typeof optsObj.tolerance === 'number' ? optsObj.tolerance : 6;

      var dx = x - pos.x;
      var dy = y - pos.y;
      var totalDist = Math.sqrt(dx * dx + dy * dy);
      if (totalDist <= tolerance) {
        setPosition(x, y);
        if (typeof onArrive === 'function') onArrive();
        return;
      }

      if (Math.abs(dx) > 3) {
        setFacing(dx < 0 ? 'left' : 'right');
      }

      var gait = optsObj.gait || (totalDist > 380 && !isSick ? 'trot' : 'stroll');
      var baseSpeed = getWalkSpeed(speed, gait);
      var dirX = dx / totalDist;
      var dirY = dy / totalDist;
      var perpX = -dirY;
      var perpY = dirX;
      var arcAmp = (!prefersReducedMotion() && totalDist > 90)
        ? Math.min(22, totalDist * 0.065) * (Math.random() < 0.5 ? 1 : -1)
        : 0;
      var allowPause = !optsObj.noPause && gait === 'stroll' && !isSick && totalDist > 240 && Math.random() < 0.35;

      walkTarget = {
        startX: pos.x,
        startY: pos.y,
        x: x,
        y: y,
        dirX: dirX,
        dirY: dirY,
        perpX: perpX,
        perpY: perpY,
        totalDist: totalDist,
        traveled: 0,
        arcAmp: arcAmp,
        gait: gait,
        baseSpeed: baseSpeed,
        moodFactor: 0.88 + Math.random() * 0.28,
        stridePhase: Math.random() * Math.PI * 2,
        pauseAt: allowPause ? (0.35 + Math.random() * 0.3) : 0,
        didPause: false,
        pauseLeft: 0,
        tolerance: tolerance,
        onArrive: onArrive
      };
      currentState = 'walk';
      el.setAttribute('data-state', 'walk');
      lastFrameTs = 0;
      rafId = window.requestAnimationFrame(stepWalk);
    }

    function lookAt(clientX, clientY) {
      if (destroyed || !pupilsEl) return;
      var rect = el.getBoundingClientRect();
      var dx = clientX - rect.left;
      var dy = clientY - (rect.top - 52);
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var maxOffset = 2.6;
      var ox = (dx / dist) * maxOffset;
      var oy = (dy / dist) * (maxOffset * 0.7);
      if (facing === 'left') ox = -ox;
      pupilsEl.style.transform = 'translate(' + ox.toFixed(2) + 'px, ' + oy.toFixed(2) + 'px)';
    }

    function spawnParticle(symbol, color) {
      if (destroyed || !particlesEl) return;
      var node = document.createElement('span');
      node.className = 'cat-actor__particle';
      node.textContent = symbol || '♥';
      if (color) node.style.color = color;
      node.style.left = ((Math.random() * 28) - 14).toFixed(1) + 'px';
      node.style.top = ((Math.random() * 10) - 5).toFixed(1) + 'px';
      particlesEl.appendChild(node);
      window.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 1250);
    }

    function showThought(text, durationMs) {
      if (destroyed || !thoughtEl) return;
      window.clearTimeout(thoughtTimer);
      if (!text) {
        thoughtEl.classList.remove('is-visible');
        return;
      }
      thoughtEl.textContent = text;
      thoughtEl.classList.add('is-visible');
      var ms = typeof durationMs === 'number' ? durationMs : 2200;
      if (ms > 0) {
        thoughtTimer = window.setTimeout(function () {
          thoughtEl.classList.remove('is-visible');
        }, ms);
      }
    }

    function isBusy() {
      return Boolean(walkTarget) || Boolean(stateTimer);
    }

    function scheduleAutoTick() {
      window.clearTimeout(autoTimer);
      autoTimer = null;
      if (destroyed || !autoConfig) return;

      var minDelay = autoConfig.minDelay || 3600;
      var maxDelay = autoConfig.maxDelay || 7200;
      var delay = minDelay + Math.random() * (maxDelay - minDelay);

      autoTimer = window.setTimeout(function () {
        autoTimer = null;
        if (destroyed || !autoConfig) return;
        if (paused || isBusy()) {
          scheduleAutoTick();
          return;
        }

        var mood = typeof autoConfig.getMood === 'function' ? autoConfig.getMood() : (isSick ? 'sick' : 'idle');
        var bounds = typeof autoConfig.getBounds === 'function' ? autoConfig.getBounds() : null;
        if (!bounds) {
          scheduleAutoTick();
          return;
        }

        if (isSick || mood === 'sick') {
          setState('sick');
          if (Math.random() < 0.25) {
            var cx = (bounds.minX + bounds.maxX) * 0.5 + (Math.random() * 36 - 18);
            var cy = (bounds.minY + bounds.maxY) * 0.5 + (Math.random() * 14 - 7);
            walkTo(cx, cy, { onArrive: function () { setState('sick'); } });
          }
          scheduleAutoTick();
          return;
        }

        var roll = Math.random();
        var sunbeam = typeof autoConfig.getSunbeamSpot === 'function' ? autoConfig.getSunbeamSpot() : null;

        if (sunbeam && (mood === 'content' || mood === 'sleepy') && roll < 0.24) {
          walkTo(sunbeam.x, sunbeam.y, {
            onArrive: function () {
              if (!isSick && !paused) {
                setState('nap', 6200);
              }
            }
          });
        } else if (roll < 0.84) {
          var targetX = bounds.minX + Math.random() * Math.max(1, bounds.maxX - bounds.minX);
          var targetY = bounds.minY + Math.random() * Math.max(1, bounds.maxY - bounds.minY);
          walkTo(targetX, targetY);
        } else {
          setState(mood === 'hungry' ? 'hungry' : 'idle');
        }

        scheduleAutoTick();
      }, delay);
    }

    function startAutoBehavior(config) {
      autoConfig = config || null;
      scheduleAutoTick();
    }

    function stopAutoBehavior() {
      autoConfig = null;
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }

    function setPaused(flag) {
      paused = Boolean(flag);
    }

    function mount(container) {
      if (!container) return api;
      container.appendChild(el);
      applyTransform();
      return api;
    }

    function destroy() {
      destroyed = true;
      stopWalking();
      stopAutoBehavior();
      window.clearTimeout(stateTimer);
      window.clearTimeout(thoughtTimer);
      if (el.parentNode) el.parentNode.removeChild(el);
    }

    var api = {
      el: el,
      mount: mount,
      destroy: destroy,
      setPosition: setPosition,
      getPosition: getPosition,
      walkTo: walkTo,
      stopWalking: stopWalking,
      setState: setState,
      setStage: setStage,
      setSick: setSick,
      setFacing: setFacing,
      lookAt: lookAt,
      spawnParticle: spawnParticle,
      showThought: showThought,
      startAutoBehavior: startAutoBehavior,
      stopAutoBehavior: stopAutoBehavior,
      setPaused: setPaused,
      isBusy: isBusy
    };

    return api;
  }

  var MilesCatActor = {
    create: createActor,
    STAGE_SPEEDS: STAGE_SPEEDS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MilesCatActor;
  }
  if (root) {
    root.MilesCatActor = MilesCatActor;
  }
})(typeof window !== 'undefined' ? window : globalThis);
