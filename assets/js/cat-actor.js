(function (root) {
  'use strict';

  var STAGE_SPEEDS = {
    newborn: 88,
    kitten: 102,
    young: 116,
    adult: 128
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
      '<svg class="cat-actor__svg" viewBox="0 0 196 176" aria-hidden="true">' +
        '<ellipse class="cat-actor-shadow" cx="96" cy="162" rx="54" ry="11" fill="var(--cat-shadow)" opacity="0.24" />' +
        '<g class="cat-actor-body">' +
          '<g class="cat-actor-tail">' +
            '<path d="M138 138 C174 138 190 106 180 80 C174 65 160 64 162 76 C164 88 164 112 138 122" fill="none" stroke="var(--cat-fur)" stroke-width="15" stroke-linecap="round" />' +
            '<path d="M180 80 C174 65 160 64 162 76" fill="none" stroke="var(--cat-fur-light)" stroke-width="15" stroke-linecap="round" />' +
            '<path d="M138 138 C174 138 190 106 180 80 C174 65 160 64 162 76" fill="none" stroke="var(--cat-outline)" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round" />' +
          '</g>' +
          '<ellipse cx="96" cy="118" rx="50" ry="42" fill="var(--cat-fur)" stroke="var(--cat-outline)" stroke-width="2.2" />' +
          '<ellipse cx="96" cy="127" rx="28" ry="27" fill="var(--cat-fur-light)" />' +
          '<g class="cat-actor-paw cat-actor-paw--left">' +
            '<ellipse cx="74" cy="152" rx="14" ry="10" fill="var(--cat-fur-light)" stroke="var(--cat-outline)" stroke-width="2" />' +
            '<line x1="71" y1="151" x2="71" y2="159" stroke="var(--cat-outline)" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round" />' +
            '<line x1="78" y1="151" x2="78" y2="159" stroke="var(--cat-outline)" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round" />' +
          '</g>' +
          '<g class="cat-actor-paw cat-actor-paw--right">' +
            '<ellipse cx="118" cy="152" rx="14" ry="10" fill="var(--cat-fur-light)" stroke="var(--cat-outline)" stroke-width="2" />' +
            '<line x1="114" y1="151" x2="114" y2="159" stroke="var(--cat-outline)" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round" />' +
            '<line x1="121" y1="151" x2="121" y2="159" stroke="var(--cat-outline)" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round" />' +
          '</g>' +
          '<g class="cat-actor-head">' +
            '<g class="cat-actor-ear cat-actor-ear--left">' +
              '<path d="M52 54 L42 10 L81 32 Z" fill="var(--cat-fur)" stroke="var(--cat-outline)" stroke-width="2.2" stroke-linejoin="round" />' +
              '<path d="M55 47 L49 21 L73 35 Z" fill="var(--cat-ear-inner)" />' +
            '</g>' +
            '<g class="cat-actor-ear cat-actor-ear--right">' +
              '<path d="M140 54 L150 10 L111 32 Z" fill="var(--cat-fur)" stroke="var(--cat-outline)" stroke-width="2.2" stroke-linejoin="round" />' +
              '<path d="M137 47 L143 21 L119 35 Z" fill="var(--cat-ear-inner)" />' +
            '</g>' +
            '<ellipse cx="96" cy="62" rx="54" ry="44" fill="var(--cat-fur)" stroke="var(--cat-outline)" stroke-width="2.2" />' +
            '<path d="M88 21 L90 34 M96 19 L96 36 M104 21 L102 34" stroke="var(--cat-stripe)" stroke-width="3" stroke-linecap="round" opacity="0.72" />' +
            '<g class="cat-actor-blush">' +
              '<ellipse cx="60" cy="74" rx="9" ry="5" fill="#e88a8a" opacity="0.45" />' +
              '<ellipse cx="132" cy="74" rx="9" ry="5" fill="#e88a8a" opacity="0.45" />' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--normal">' +
              '<g class="cat-actor-pupils">' +
                '<circle cx="74" cy="60" r="7.2" fill="var(--cat-eye)" />' +
                '<circle cx="118" cy="60" r="7.2" fill="var(--cat-eye)" />' +
                '<circle cx="71.5" cy="57.5" r="2.4" fill="#ffffff" />' +
                '<circle cx="115.5" cy="57.5" r="2.4" fill="#ffffff" />' +
                '<circle cx="76.5" cy="62.5" r="1.1" fill="#ffffff" opacity="0.8" />' +
                '<circle cx="120.5" cy="62.5" r="1.1" fill="#ffffff" opacity="0.8" />' +
              '</g>' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--happy">' +
              '<path d="M66 62 Q74 52 82 62" fill="none" stroke="var(--cat-eye)" stroke-width="3" stroke-linecap="round" />' +
              '<path d="M110 62 Q118 52 126 62" fill="none" stroke="var(--cat-eye)" stroke-width="3" stroke-linecap="round" />' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--sleepy">' +
              '<path d="M66 61 Q74 67 82 61" fill="none" stroke="var(--cat-eye)" stroke-width="2.8" stroke-linecap="round" />' +
              '<path d="M110 61 Q118 67 126 61" fill="none" stroke="var(--cat-eye)" stroke-width="2.8" stroke-linecap="round" />' +
            '</g>' +
            '<g class="cat-actor-eyes cat-actor-eyes--sick">' +
              '<path d="M68 55 L80 66 M80 55 L68 66" stroke="var(--cat-eye)" stroke-width="2.6" stroke-linecap="round" />' +
              '<path d="M112 55 L124 66 M124 55 L112 66" stroke="var(--cat-eye)" stroke-width="2.6" stroke-linecap="round" />' +
            '</g>' +
            '<polygon points="91,70 101,70 96,76" fill="#d97b7b" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--smile" d="M87 80 Q91.5 85 96 79 Q100.5 85 105 80" fill="none" stroke="var(--cat-outline)" stroke-width="2.1" stroke-linecap="round" />' +
            '<ellipse class="cat-actor-mouth cat-actor-mouth--open" cx="96" cy="82" rx="5.5" ry="4.5" fill="#c96b6b" stroke="var(--cat-outline)" stroke-width="1.6" />' +
            '<path class="cat-actor-mouth cat-actor-mouth--worried" d="M88 84 Q96 78 104 84" fill="none" stroke="var(--cat-outline)" stroke-width="2.1" stroke-linecap="round" />' +
            '<g stroke="var(--cat-outline)" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round">' +
              '<line x1="30" y1="65" x2="52" y2="68" />' +
              '<line x1="28" y1="74" x2="52" y2="74" />' +
              '<line x1="32" y1="83" x2="53" y2="80" />' +
              '<line x1="162" y1="65" x2="140" y2="68" />' +
              '<line x1="164" y1="74" x2="140" y2="74" />' +
              '<line x1="160" y1="83" x2="139" y2="80" />' +
            '</g>' +
            '<g class="cat-actor-sick-props">' +
              '<path d="M134 36 C134 36 140 44 140 48 A6 6 0 1 1 128 48 C128 44 134 36 134 36 Z" fill="#72c7df" opacity="0.9" />' +
              '<g transform="translate(100, 82) rotate(22)">' +
                '<rect x="0" y="-3" width="32" height="6" rx="3" fill="#ffffff" stroke="var(--cat-outline)" stroke-width="1.4" />' +
                '<rect x="14" y="-1.5" width="14" height="3" rx="1.5" fill="#dc4c4c" />' +
                '<circle cx="30" cy="0" r="3.5" fill="#dc4c4c" />' +
              '</g>' +
            '</g>' +
          '</g>' +
          '<g class="cat-actor-zzz" fill="var(--text-muted, #657b83)" font-family="var(--font-mono, monospace)" font-weight="600">' +
            '<text x="148" y="34" font-size="13">z</text>' +
            '<text x="160" y="20" font-size="16">Z</text>' +
            '<text x="174" y="6" font-size="11" opacity="0.8">z</text>' +
          '</g>' +
          '<g class="cat-actor-chomp">' +
            '<path d="M96 96 L99 102 L105 104 L99 106 L96 112 L93 106 L87 104 L93 102 Z" fill="var(--cat-fur-light)" stroke="var(--cat-stripe)" stroke-width="1.4" />' +
            '<circle cx="114" cy="96" r="2.6" fill="var(--cat-fur)" />' +
            '<circle cx="78" cy="98" r="2.2" fill="var(--cat-stripe)" />' +
          '</g>' +
        '</g>' +
        '<g class="cat-actor-syringe" aria-hidden="true">' +
          '<g transform="translate(138, 78) rotate(-32)">' +
            '<line x1="-14" y1="0" x2="0" y2="0" stroke="var(--text-muted, #657b83)" stroke-width="2" stroke-linecap="round" />' +
            '<rect x="0" y="-6" width="32" height="12" rx="2.5" fill="var(--surface, #fffdf7)" stroke="var(--teal, #2aa198)" stroke-width="1.8" />' +
            '<rect x="3" y="-4" width="16" height="8" rx="1" fill="var(--teal, #2aa198)" opacity="0.55" />' +
            '<line x1="32" y1="0" x2="44" y2="0" stroke="var(--teal, #2aa198)" stroke-width="2.5" />' +
            '<line x1="44" y1="-6" x2="44" y2="6" stroke="var(--teal, #2aa198)" stroke-width="2.5" stroke-linecap="round" />' +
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
      if (currentState === 'walk') {
        currentState = isSick ? 'sick' : 'idle';
        el.setAttribute('data-state', currentState);
      }
    }

    function getWalkSpeed(overrideSpeed) {
      if (typeof overrideSpeed === 'number' && overrideSpeed > 0) return overrideSpeed;
      var base = STAGE_SPEEDS[stageId] || 100;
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

      var dx = walkTarget.x - pos.x;
      var dy = walkTarget.y - pos.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var tol = walkTarget.tolerance;

      if (Math.abs(dx) > 3) {
        setFacing(dx < 0 ? 'left' : 'right');
      }

      if (dist <= tol) {
        setPosition(walkTarget.x, walkTarget.y);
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

      var speed = getWalkSpeed(walkTarget.speed);
      var step = Math.min(dist, speed * dt);
      setPosition(pos.x + (dx / dist) * step, pos.y + (dy / dist) * step);
      rafId = window.requestAnimationFrame(stepWalk);
    }

    function walkTo(x, y, walkOpts) {
      if (destroyed) return;
      stopWalking();
      window.clearTimeout(stateTimer);
      stateTimer = null;

      var onArrive = typeof walkOpts === 'function' ? walkOpts : (walkOpts && walkOpts.onArrive);
      var speed = walkOpts && typeof walkOpts === 'object' ? walkOpts.speed : null;
      var tolerance = walkOpts && typeof walkOpts === 'object' && typeof walkOpts.tolerance === 'number'
        ? walkOpts.tolerance
        : 6;

      var dx = x - pos.x;
      var dy = y - pos.y;
      if (Math.sqrt(dx * dx + dy * dy) <= tolerance) {
        setPosition(x, y);
        if (typeof onArrive === 'function') onArrive();
        return;
      }

      if (Math.abs(dx) > 3) {
        setFacing(dx < 0 ? 'left' : 'right');
      }

      walkTarget = {
        x: x,
        y: y,
        speed: speed,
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
