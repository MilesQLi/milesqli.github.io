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

  var HIND_LEG = '<path d="M50 78C43 92 53 98 50 109C49 115 48 120 49 123C49 127 63 127 63 123C62 120 59 118 60 111C62 101 73 98 76 84" />';
  var FORE_LEG = '<path d="M125 80C127 95 126 108 126 122C126 127 140 127 140 123C138 120 136 118 136 111C137 101 141 93 143 78" />';

  function buildCatSvgMarkup() {
    return (
      '<svg class="cat-actor__svg" viewBox="0 0 216 136" aria-hidden="true">' +
        '<rect x="28" y="20" width="164" height="108" fill="transparent" />' +
        '<path class="cat-actor-shadow" d="M48 128 Q106 130 156 128" fill="none" stroke="var(--cat-stroke)" stroke-opacity="0.22" stroke-width="1.3" stroke-linecap="round" />' +
        /* Three bodies (stand, sit, nap) share one head; CSS picks the body and places the head per state. */
        '<g class="cat-actor-body" fill="var(--bg)" stroke="var(--cat-stroke)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<g class="cat-actor-pose cat-actor-pose--stand">' +
            '<g class="cat-actor-drop"><g class="cat-actor-tail-size"><g class="cat-actor-tail">' +
              '<path d="M54 74C34 72 24 58 27 40C29 28 40 27 40 35C39 48 46 60 60 64" />' +
            '</g></g></g>' +
            '<g class="cat-actor-legs" stroke="var(--cat-far)">' +
              '<g transform="translate(12 0)"><g class="cat-actor-leg cat-actor-leg--bf">' + HIND_LEG + '</g></g>' +
              '<g transform="translate(-11 0)"><g class="cat-actor-leg cat-actor-leg--ff">' + FORE_LEG + '</g></g>' +
            '</g>' +
            '<g class="cat-actor-drop">' +
              '<path class="cat-actor-torso cat-actor-torso--up" d="M50 78C52 64 78 61 98 63C116 65 134 66 148 54L160 72C154 84 144 88 128 90C108 94 84 93 72 88C58 88 49 86 50 78Z" />' +
              '<path class="cat-actor-torso cat-actor-torso--down" d="M50 78C52 64 78 61 98 63C122 64 146 70 164 88L150 108C142 98 138 92 128 90C108 94 84 93 72 88C58 88 49 86 50 78Z" />' +
              '<path d="M82 64q3 7 1 13M96 64q3 7 1 14M110 66q3 6 1 13" fill="none" stroke="var(--cat-stripe)" />' +
            '</g>' +
            '<g class="cat-actor-legs">' +
              '<g class="cat-actor-leg cat-actor-leg--bn">' + HIND_LEG +
                '<path d="M53 79C54 86 62 89 75 87L74 78Z" stroke="none" /></g>' +
              '<g class="cat-actor-leg cat-actor-leg--fn">' + FORE_LEG +
                '<path d="M127 79L126 88L141 86L142 76Z" stroke="none" /></g>' +
            '</g>' +
          '</g>' +
          '<g class="cat-actor-pose cat-actor-pose--sit">' +
            '<path class="cat-actor-sit-tail" d="M80 118C62 128 42 124 40 112C39 103 49 101 51 108C53 116 66 112 78 104" />' +
            '<path d="M112 58C94 68 74 86 71 108C70 121 76 126 88 126L138 126C142 126 141 120 134 119C132 104 142 90 140 66Z" />' +
            '<path d="M80 88q8 1 12 6M90 77q8 1 11 6" fill="none" stroke="var(--cat-stripe)" />' +
            '<path d="M80 116C78 100 96 93 106 103C113 110 110 121 104 126M92 126h20M122 94C119 106 121 116 120 126" fill="none" />' +
          '</g>' +
          '<g class="cat-actor-pose cat-actor-pose--nap">' +
            '<path d="M54 122C40 100 62 82 98 82C138 82 160 102 152 120C151 125 148 126 142 126L62 126C58 126 56 125 54 122Z" />' +
            '<path d="M84 84q5 7 3 14M98 82q5 7 3 14M112 84q4 6 3 12" fill="none" stroke="var(--cat-stripe)" />' +
            '<path d="M66 122C62 104 80 96 94 106" fill="none" />' +
          '</g>' +
          '<g class="cat-actor-head-place"><g class="cat-actor-head">' +
            '<g class="cat-actor-ear cat-actor-ear--back">' +
              '<path d="M150 46L151 23Q160 28 166 37" />' +
              '<path d="M154 39L155 30L161 36Z" fill="var(--cat-ear-inner)" stroke="none" />' +
            '</g>' +
            '<g class="cat-actor-ear cat-actor-ear--front">' +
              '<path d="M172 37Q178 27 186 23L188 46" />' +
              '<path d="M178 36L184 29L185 39Z" fill="var(--cat-ear-inner)" stroke="none" />' +
            '</g>' +
            '<path d="M149 58C147 44 157 36 170 36C183 36 192 45 191 58C190 69 182 75 171 75C158 75 150 69 149 58Z" />' +
            '<path d="M165 38v6M171 37v8M177 38v6" stroke="var(--cat-stripe)" />' +
            '<g class="cat-actor-eyes cat-actor-eyes--normal">' +
              '<g class="cat-actor-pupils" stroke="none">' +
                '<g fill="var(--cat-eye)"><ellipse class="cat-actor-eye" cx="167" cy="56" rx="2.9" ry="3.7" /><ellipse class="cat-actor-eye" cx="182" cy="56" rx="2.4" ry="3.4" /></g>' +
                '<circle cx="168.2" cy="54.4" r="1.1" /><circle cx="183" cy="54.4" r="0.9" />' +
              '</g>' +
            '</g>' +
            '<path class="cat-actor-eyes cat-actor-eyes--happy" d="M163 58q4-5 8 0M179 58q3-4.5 6 0" fill="none" />' +
            '<path class="cat-actor-eyes cat-actor-eyes--sleepy" d="M163 57q4 4 8 0M179 57q3 3.5 6 0" fill="none" />' +
            '<path class="cat-actor-eyes cat-actor-eyes--sick" d="M164 53l6 6M170 53l-6 6M179.500 53l5 6M184.500 53l-5 6" fill="none" />' +
            '<path d="M173.500 62h4l-2 2.500Z" fill="var(--cat-ear-inner)" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--smile" d="M175.500 65q-2.500 4-5.500 1.500M175.500 65q2.500 4 5.500 1.500" fill="none" stroke-width="1.5" />' +
            '<ellipse class="cat-actor-mouth cat-actor-mouth--open" cx="175.500" cy="68.500" rx="3" ry="2.6" stroke-width="1.6" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--worried" d="M171 70q4.500-4.500 9 0" fill="none" stroke-width="1.6" />' +
            '<path d="M160 63l-15-2M160 66.500l-14 3M187 63l14-2M187 66.500l13 3" fill="none" stroke="var(--cat-far)" stroke-width="1.1" />' +
            '<g class="cat-actor-sick-props">' +
              '<path d="M140 34C140 34 144 40 144 43A4 4 0 1 1 136 43C136 40 140 34 140 34Z" stroke="var(--accent, #268bd2)" stroke-width="1.6" />' +
              '<g transform="translate(178 69) rotate(18)" stroke="var(--cat-danger)" stroke-width="1.5">' +
                '<rect x="0" y="-2.4" width="22" height="4.8" rx="2.4" />' +
                '<path d="M11 0h8" />' +
              '</g>' +
            '</g>' +
            '<path class="cat-actor-chomp" d="M197 55l7-4M205 64h9M197 73l7 4" fill="none" stroke-width="1.6" />' +
          '</g></g>' +
          '<path class="cat-actor-pose cat-actor-pose--nap" d="M56 116C48 124 58 131 74 131C94 131 112 131 122 127C128 124 124 119 118 120C102 124 80 123 66 118" />' +
          '<g class="cat-actor-zzz" fill="var(--text-muted, #657b83)" stroke="none" font-family="var(--font-mono, monospace)" font-weight="600">' +
            '<text x="166" y="66" font-size="12">z</text>' +
            '<text x="178" y="52" font-size="15">Z</text>' +
            '<text x="191" y="40" font-size="10" opacity="0.8">z</text>' +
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
          if (!destroyed) setState(walkTarget && walkTarget.gait);
        }, durationMs);
      }
    }

    function readSize() {
      var style = window.getComputedStyle(el);
      function read(name) { return parseFloat(style.getPropertyValue(name)); }
      return {
        scale: read('--cat-stage-scale') * read('--cat-size-scale'),
        length: read('--cat-length')
      };
    }

    /* Horizontal distance in px from the cat's position to its mouth while eating. */
    function getEatReach() {
      var size = readSize();
      return (60 + 56 * (size.length - 1)) * size.scale;
    }

    function stopWalking() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      walkTarget = null;
      el.style.removeProperty('--cat-gait-duration');
      if (currentState === 'walk' || currentState === 'run') {
        currentState = isSick ? 'sick' : 'idle';
        el.setAttribute('data-state', currentState);
      }
    }

    function stepWalk(ts) {
      var trip = walkTarget;
      if (destroyed || !trip) return;
      if (trip.lastFrame !== null) {
        trip.elapsed += Math.min(0.05, (ts - trip.lastFrame) / 1000);
      }
      trip.lastFrame = ts;

      var t = trip.elapsed;
      var left = trip.duration - t;
      if (left <= 0) {
        setPosition(trip.x, trip.y);
        rafId = null;
        stopWalking();
        if (typeof trip.onArrive === 'function') trip.onArrive();
        return;
      }

      // Integrate the two short linear speed ramps around a constant cruise.
      var distance;
      if (t < trip.ramp) {
        distance = trip.speed * t * t / (2 * trip.ramp);
      } else if (left < trip.ramp) {
        distance = trip.totalDist - trip.speed * left * left / (2 * trip.ramp);
      } else {
        distance = trip.speed * (t - trip.ramp / 2);
      }
      var progress = distance / trip.totalDist;
      setPosition(
        trip.startX + (trip.x - trip.startX) * progress,
        trip.startY + (trip.y - trip.startY) * progress
      );
      rafId = window.requestAnimationFrame(stepWalk);
    }

    function walkTo(x, y, walkOpts) {
      if (destroyed) return;
      stopWalking();
      window.clearTimeout(stateTimer);
      stateTimer = null;

      var optsObj = walkOpts && typeof walkOpts === 'object' ? walkOpts : {};
      var onArrive = typeof walkOpts === 'function' ? walkOpts : optsObj.onArrive;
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

      var reduced = prefersReducedMotion();
      var running = optsObj.gait === 'run' && !isSick && !reduced;
      var speed = optsObj.speed > 0 ? optsObj.speed : (STAGE_SPEEDS[stageId] || 120);
      if (running) speed *= 1.7;
      else if (!isSick && !reduced && !optsObj.speed) speed *= 0.65;
      if (isSick) speed *= 0.5;
      if (reduced) {
        speed *= 0.78;
        if (!isSick && totalDist > 380) speed *= 1.55;
      }

      // Match one cycle to the scaled stride length in the SVG.
      var size = readSize();
      var stride = (running ? 130 : 70) * size.length;
      el.style.setProperty('--cat-gait-duration', (stride * size.scale / speed) + 's');

      var ramp = Math.min(running ? 0.14 : 0.18, totalDist / speed);
      walkTarget = {
        startX: pos.x,
        startY: pos.y,
        x: x,
        y: y,
        totalDist: totalDist,
        gait: running ? 'run' : 'walk',
        speed: speed,
        ramp: ramp,
        duration: totalDist / speed + ramp,
        elapsed: 0,
        lastFrame: null,
        onArrive: onArrive
      };
      setState(walkTarget.gait);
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
          var dash = Math.abs(targetX - pos.x) > 110 && Math.random() < 0.35;
          walkTo(targetX, targetY, { gait: dash ? 'run' : 'walk' });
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
      getEatReach: getEatReach,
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
