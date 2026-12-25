(function () {
  'use strict';

  var PROSE_SELECTOR = 'main p, .editorial-row__summary, .hero__bio, .pub-summary, .system-card__desc, .update-row__text';
  var SKIP_ANCESTOR_SELECTOR = 'a, button, code, pre, nav, header, footer, h1, h2, h3, h4, h5, h6, svg, script, style, input, textarea, select, .cat-word, [data-cat-ignore]';
  var WORD_REGEX = /\b[A-Za-z]{4,}\b/g;

  function isCatRoomPage() {
    if (document.getElementById('cat-room-wrap')) return true;
    var path = window.location.pathname || '';
    return /(?:^|\/)(?:pet|cat)(?:\/|\/index\.html)?$/i.test(path);
  }

  function getPageLabel() {
    var activeNav = document.querySelector('.nav__link.is-active');
    if (activeNav && activeNav.textContent) {
      return activeNav.textContent.trim();
    }
    var path = (window.location.pathname || '/').replace(/^\/+|\/+$/g, '');
    if (!path) return 'Home';
    return path.split('/')[0];
  }

  function markNavTab(pathname) {
    var links = document.querySelectorAll('.nav__link');
    var marked = false;
    for (var i = 0; i < links.length; i += 1) {
      links[i].removeAttribute('data-cat-here');
      if (links[i].classList.contains('is-active')) {
        links[i].setAttribute('data-cat-here', 'true');
        marked = true;
      }
    }
    if (!marked && pathname) {
      for (var j = 0; j < links.length; j += 1) {
        var href = links[j].getAttribute('href') || '';
        if (href === pathname) {
          links[j].setAttribute('data-cat-here', 'true');
          break;
        }
      }
    }
  }

  function clearNavTab() {
    var links = document.querySelectorAll('.nav__link[data-cat-here]');
    for (var i = 0; i < links.length; i += 1) {
      links[i].removeAttribute('data-cat-here');
    }
  }

  function findVisibleWordCandidate() {
    var containers = document.querySelectorAll(PROSE_SELECTOR);
    if (!containers.length) return null;

    var vh = window.innerHeight;
    var vw = window.innerWidth;
    var candidates = [];

    for (var i = 0; i < containers.length; i += 1) {
      var container = containers[i];
      if (container.closest && container.closest(SKIP_ANCESTOR_SELECTOR)) continue;
      var box = container.getBoundingClientRect();
      if (box.bottom < 90 || box.top > vh - 80 || box.width < 20) continue;

      var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
      var node = walker.nextNode();
      while (node) {
        var parent = node.parentElement;
        if (parent && !(parent.closest && parent.closest(SKIP_ANCESTOR_SELECTOR))) {
          var text = node.nodeValue || '';
          WORD_REGEX.lastIndex = 0;
          var match = WORD_REGEX.exec(text);
          while (match) {
            var start = match.index;
            var word = match[0];
            var range = document.createRange();
            range.setStart(node, start);
            range.setEnd(node, start + word.length);
            var rect = range.getBoundingClientRect();
            if (
              rect.top > 90 &&
              rect.bottom < vh - 80 &&
              rect.left > 40 &&
              rect.right < vw - 40 &&
              rect.width > 12 &&
              rect.height > 8
            ) {
              candidates.push({
                node: node,
                start: start,
                end: start + word.length,
                word: word,
                rect: rect
              });
              if (candidates.length >= 60) break;
            }
            match = WORD_REGEX.exec(text);
          }
        }
        if (candidates.length >= 60) break;
        node = walker.nextNode();
      }
      if (candidates.length >= 60) break;
    }

    if (!candidates.length) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function wrapWordCandidate(candidate) {
    try {
      var textNode = candidate.node;
      if (!textNode.parentNode) return null;
      var wordNode = textNode.splitText(candidate.start);
      wordNode.splitText(candidate.word.length);

      var span = document.createElement('span');
      span.className = 'cat-word';
      span.setAttribute('data-cat-word', candidate.word);
      span.style.minWidth = candidate.rect.width.toFixed(1) + 'px';
      span.textContent = candidate.word;

      wordNode.parentNode.replaceChild(span, wordNode);
      return span;
    } catch (_) {
      return null;
    }
  }

  function unwrapWordSpan(span) {
    if (!span || !span.parentNode) return;
    var text = document.createTextNode(span.textContent || '');
    span.parentNode.replaceChild(text, span);
  }

  /* Starts roaming and returns a function that removes every trace of it, or null if the cat stays home. */
  function startRoaming() {
    var Store = window.MilesCatStore;
    var ActorFactory = window.MilesCatActor;
    if (!Store || !ActorFactory) return null;

    var now = Date.now();
    var loaded = Store.readCookieState(now);
    if (!loaded.existed || !loaded.state.roam || !loaded.state.roam.on) {
      return null;
    }

    var state = Store.applyElapsed(loaded.state, now, false, Math.random).state;
    var currentPath = window.location.pathname || '/';
    state = Store.setRoamTab(state, currentPath, now);
    Store.writeCookieState(state);

    markNavTab(currentPath);

    var layer = document.createElement('div');
    layer.className = 'cat-roam-layer';
    document.body.appendChild(layer);

    var fromLeft = Math.random() < 0.5;
    var floorY = Math.max(120, window.innerHeight - 14);
    var startX = fromLeft ? -48 : window.innerWidth + 48;
    var entryX = fromLeft ? Math.min(130, window.innerWidth * 0.25) : Math.max(window.innerWidth - 130, window.innerWidth * 0.75);

    var stage = Store.getStage(state.exp);
    var actor = ActorFactory.create({
      className: 'cat-actor--roam',
      stage: stage.id,
      sick: state.sick,
      facing: fromLeft ? 'right' : 'left',
      x: startX,
      y: floorY,
      ariaLabel: state.name + ' is roaming — click to pet or view status'
    });
    actor.mount(layer);

    /* ---------- Compact Floating Status Card ---------- */
    var card = document.createElement('div');
    card.className = 'cat-roam-card';
    card.hidden = true;
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', state.name + ' status');
    card.innerHTML =
      '<div class="cat-roam-card__head">' +
        '<span class="cat-roam-card__name"></span>' +
        '<span class="cat-roam-card__stage"></span>' +
      '</div>' +
      '<div class="cat-roam-card__stats">' +
        '<span>Hunger: <strong class="js-cat-hunger"></strong></span>' +
        '<span>Happy: <strong class="js-cat-happy"></strong></span>' +
      '</div>' +
      '<div class="cat-roam-card__actions">' +
        '<a class="cat-roam-card__btn cat-roam-card__btn--primary" href="/pet/#cat">Pet Room</a>' +
        '<button class="cat-roam-card__btn js-cat-pause" type="button">Pause Roaming</button>' +
      '</div>';
    layer.appendChild(card);

    var cardName = card.querySelector('.cat-roam-card__name');
    var cardStage = card.querySelector('.cat-roam-card__stage');
    var cardHunger = card.querySelector('.js-cat-hunger');
    var cardHappy = card.querySelector('.js-cat-happy');
    var pauseBtn = card.querySelector('.js-cat-pause');

    var cardOpen = false;
    var destroyed = false;
    var huntTimer = null;
    var activeScrollAbort = null;

    function updateCardContent() {
      var curStage = Store.getStage(state.exp);
      cardName.textContent = state.name;
      cardStage.textContent = curStage.label;
      cardHunger.textContent = Math.round(state.hunger) + '%';
      cardHappy.textContent = Math.round(state.happiness) + '%';
    }

    function positionCard() {
      var pos = actor.getPosition();
      var clampedX = Store.clamp(pos.x, 118, Math.max(118, window.innerWidth - 118));
      var topY = Math.max(128, pos.y - 96);
      card.style.left = clampedX.toFixed(0) + 'px';
      card.style.top = topY.toFixed(0) + 'px';
    }

    function openCard() {
      updateCardContent();
      positionCard();
      card.hidden = false;
      cardOpen = true;
      actor.setPaused(true);
    }

    function closeCard() {
      if (!cardOpen) return;
      card.hidden = true;
      cardOpen = false;
      actor.setPaused(false);
    }

    /* ---------- Safe Word Eating ---------- */
    function cleanupScrollAbort() {
      if (activeScrollAbort) {
        window.removeEventListener('scroll', activeScrollAbort);
        activeScrollAbort = null;
      }
    }

    function scheduleNextHunt(minMs, maxMs) {
      window.clearTimeout(huntTimer);
      huntTimer = null;
      if (destroyed) return;
      var delay = minMs + Math.random() * (maxMs - minMs);
      huntTimer = window.setTimeout(runWordHunt, delay);
    }

    var currentEatenSpan = null;

    function restoreEatenSpan(span) {
      if (!span) return;
      if (currentEatenSpan === span) currentEatenSpan = null;
      if (!span.classList.contains('cat-word--eaten')) return;
      span.classList.remove('cat-word--eaten');
      span.classList.add('cat-word--restored');
      span.removeAttribute('title');
      span.removeAttribute('role');
      span.removeAttribute('tabindex');
      window.setTimeout(function () {
        if (!span.classList.contains('cat-word--eaten')) {
          unwrapWordSpan(span);
        }
      }, 750);
    }

    function attachRestoreHandler(span) {
      function restore(evt) {
        if (evt) evt.stopPropagation();
        restoreEatenSpan(span);
      }
      span.addEventListener('click', restore);
      span.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          restore(evt);
        }
      });
    }

    function runWordHunt() {
      huntTimer = null;
      if (destroyed) return;
      if (state.sick || cardOpen || actor.isBusy()) {
        scheduleNextHunt(9000, 15000);
        return;
      }

      var candidate = findVisibleWordCandidate();
      if (!candidate) {
        scheduleNextHunt(9000, 15000);
        return;
      }

      var span = wrapWordCandidate(candidate);
      if (!span) {
        scheduleNextHunt(9000, 15000);
        return;
      }

      var word = candidate.word;
      var rect = span.getBoundingClientRect();
      var startScrollY = window.scrollY;
      var aborted = false;

      cleanupScrollAbort();
      activeScrollAbort = function () {
        if (Math.abs(window.scrollY - startScrollY) > 80) {
          aborted = true;
          cleanupScrollAbort();
          actor.stopWalking();
          unwrapWordSpan(span);
          scheduleNextHunt(9000, 15000);
        }
      };
      window.addEventListener('scroll', activeScrollAbort, { passive: true });

      var targetX = Store.clamp(rect.left + rect.width * 0.5, 48, window.innerWidth - 48);
      var targetY = Store.clamp(rect.bottom + 24, 110, window.innerHeight - 14);

      actor.walkTo(targetX, targetY, {
        gait: 'run',
        onArrive: function () {
          cleanupScrollAbort();
          if (aborted || destroyed || cardOpen) {
            if (!span.classList.contains('cat-word--eaten')) unwrapWordSpan(span);
            scheduleNextHunt(9000, 15000);
            return;
          }

          actor.setState('nibble', 1250);
          actor.spawnParticle('·', 'var(--cat-fur)');
          actor.spawnParticle('✦', 'var(--teal)');
          actor.showThought("nom '" + word + "'!", 2200);

          if (currentEatenSpan && currentEatenSpan !== span) {
            restoreEatenSpan(currentEatenSpan);
          }

          span.classList.add('cat-word--eaten');
          span.setAttribute('title', state.name + ' nibbled this word — click to restore');
          span.setAttribute('role', 'button');
          span.setAttribute('tabindex', '0');
          attachRestoreHandler(span);
          currentEatenSpan = span;

          state = Store.recordNibble(state, word, getPageLabel(), Date.now());
          Store.writeCookieState(state);
          actor.setStage(Store.getStage(state.exp).id);

          window.setTimeout(function () {
            if (destroyed || cardOpen) return;
            var patrolX = Store.clamp(targetX + (Math.random() * 140 - 70), 64, window.innerWidth - 64);
            actor.walkTo(patrolX, Math.max(120, window.innerHeight - 14));
          }, 1350);

          scheduleNextHunt(9000, 15000);
        }
      });
    }

    /* ---------- Interactions ---------- */
    function handleCatClick(evt) {
      if (evt) evt.stopPropagation();
      var res = Store.applyAction(state, 'pet', Date.now());
      if (res) {
        state = res.state;
        Store.writeCookieState(state);
        actor.setStage(Store.getStage(state.exp).id);
      }
      actor.stopWalking();
      cleanupScrollAbort();
      actor.setState('pet', 1200);
      actor.spawnParticle('♥', '#e26d7a');
      actor.showThought('purr~ +8 XP', 1400);

      if (cardOpen) {
        closeCard();
      } else {
        openCard();
      }
    }

    actor.el.addEventListener('click', handleCatClick);
    actor.el.addEventListener('keydown', function (evt) {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        handleCatClick(evt);
      }
    });

    card.addEventListener('click', function (evt) {
      evt.stopPropagation();
    });

    document.addEventListener('click', closeCard);

    pauseBtn.addEventListener('click', function (evt) {
      evt.stopPropagation();
      destroyed = true;
      window.clearTimeout(huntTimer);
      cleanupScrollAbort();
      closeCard();
      actor.stopAutoBehavior();

      state = Store.setRoamEnabled(state, false, Date.now());
      Store.writeCookieState(state);
      clearNavTab();

      actor.showThought('back to my room~', 1500);
      var pos = actor.getPosition();
      var exitX = pos.x < window.innerWidth * 0.5 ? -80 : window.innerWidth + 80;
      actor.walkTo(exitX, Math.max(120, window.innerHeight - 14), {
        speed: 170,
        onArrive: function () {
          actor.destroy();
          if (layer.parentNode) layer.parentNode.removeChild(layer);
        }
      });
    });

    window.addEventListener('resize', handleResize);

    function handleResize() {
      if (destroyed) return;
      var pos = actor.getPosition();
      var clampedX = Store.clamp(pos.x, 48, Math.max(48, window.innerWidth - 48));
      var clampedY = Store.clamp(pos.y, 110, Math.max(120, window.innerHeight - 14));
      actor.setPosition(clampedX, clampedY);
      if (cardOpen) positionCard();
    }

    /* ---------- Enter Screen & Start Patrol ---------- */
    actor.walkTo(entryX, floorY, {
      onArrive: function () {
        if (destroyed) return;
        actor.showThought(state.sick ? 'achew...' : 'hi!', 1500);
        actor.startAutoBehavior({
          minDelay: 4200,
          maxDelay: 7800,
          getBounds: function () {
            var bottomY = Math.max(120, window.innerHeight - 14);
            var exploreUp = Math.random() < 0.35;
            return {
              minX: 60,
              maxX: Math.max(80, window.innerWidth - 60),
              minY: exploreUp ? Math.max(130, bottomY - 120) : bottomY - 18,
              maxY: bottomY
            };
          },
          getMood: function () {
            if (state.sick) return 'sick';
            if (state.hunger < 30 || state.thirst < 30) return 'hungry';
            return 'idle';
          }
        });
        scheduleNextHunt(4000, 6000);
      }
    });

    return function stopRoaming() {
      destroyed = true;
      window.clearTimeout(huntTimer);
      cleanupScrollAbort();
      document.removeEventListener('click', closeCard);
      window.removeEventListener('resize', handleResize);
      actor.destroy();
      if (layer.parentNode) layer.parentNode.removeChild(layer);
      clearNavTab();
      document.querySelectorAll('.cat-word').forEach(unwrapWordSpan);
    };
  }

  function init() {
    if (isCatRoomPage()) return;

    var stopRoaming = null;

    function syncWithAnimations() {
      var enabled = document.documentElement.dataset.animations !== 'off';
      if (enabled && !stopRoaming) {
        stopRoaming = startRoaming();
      } else if (!enabled && stopRoaming) {
        stopRoaming();
        stopRoaming = null;
      }
    }

    window.addEventListener('milesqli:animations-change', syncWithAnimations);
    syncWithAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
