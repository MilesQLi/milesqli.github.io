(function (root) {
  'use strict';

  var COOKIE_NAME = 'milesqli_cat_v1';
  var COOKIE_MAX_AGE = 31536000;
  var MAX_OFFLINE_MS = 12 * 60 * 60 * 1000;
  var PASSIVE_XP_MS = 15 * 60 * 1000;
  var CURED_MIN_NEED = 40;
  var MAX_LOG_ITEMS = 5;
  var MAX_LOG_LEN = 48;
  var MAX_NAME_LEN = 20;
  var MAX_TAB_LEN = 48;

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
    if (typeof raw !== 'string') return 'Balou';
    var cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LEN);
    return cleaned || 'Balou';
  }

  function sanitizeTab(raw) {
    if (typeof raw !== 'string') return '/pet/';
    var cleaned = raw.trim().slice(0, MAX_TAB_LEN);
    if (!cleaned || cleaned.charAt(0) !== '/') return '/pet/';
    return cleaned === '/cat/' ? '/pet/' : cleaned;
  }

  function sanitizeRoam(rawRoam) {
    if (!rawRoam || typeof rawRoam !== 'object') {
      return { on: 1, tab: '/pet/' };
    }
    return {
      on: rawRoam.on === 0 || rawRoam.on === false ? 0 : 1,
      tab: sanitizeTab(rawRoam.tab)
    };
  }

  function getStage(exp) {
    var safeExp = Number.isFinite(Number(exp)) ? Number(exp) : 0;
    var current = STAGES[0];
    for (var i = 0; i < STAGES.length; i += 1) {
      if (safeExp >= STAGES[i].minExp) current = STAGES[i];
    }
    return current;
  }

  function createInitialState(now, name) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    return {
      v: 1,
      name: sanitizeName(name || 'Balou'),
      bornAt: ts,
      lastUpdated: ts,
      hunger: 75,
      thirst: 75,
      cleanliness: 85,
      happiness: 80,
      exp: 0,
      actions: 0,
      sick: false,
      roam: { on: 1, tab: '/pet/' },
      eaten: 0,
      log: []
    };
  }

  function parseState(raw, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var fallback = createInitialState(ts);
    if (!raw || typeof raw !== 'object') return fallback;

    var bornAt = Number(raw.bornAt);
    var lastUpdated = Number(raw.lastUpdated);
    var safeBorn = Number.isFinite(bornAt) && bornAt > 0 && bornAt <= ts ? bornAt : ts;
    var safeUpdated = Number.isFinite(lastUpdated) && lastUpdated >= safeBorn && lastUpdated <= ts
      ? lastUpdated
      : ts;

    var log = [];
    if (Array.isArray(raw.log)) {
      for (var i = 0; i < raw.log.length && log.length < MAX_LOG_ITEMS; i += 1) {
        var entry = raw.log[i];
        if (entry && typeof entry.m === 'string' && Number.isFinite(Number(entry.t))) {
          log.push({ t: Number(entry.t), m: entry.m.slice(0, MAX_LOG_LEN) });
        }
      }
    }

    var eatenRaw = Number(raw.eaten);
    var eaten = Number.isFinite(eatenRaw) ? Math.max(0, Math.floor(eatenRaw)) : 0;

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
      roam: sanitizeRoam(raw.roam),
      eaten: eaten,
      log: log
    };
  }

  function serializeCompact(state) {
    var safeLog = [];
    if (Array.isArray(state.log)) {
      for (var i = 0; i < state.log.length && safeLog.length < MAX_LOG_ITEMS; i += 1) {
        var entry = state.log[i];
        if (entry && typeof entry.m === 'string') {
          safeLog.push({
            t: Math.floor(Number(entry.t) || 0),
            m: entry.m.slice(0, MAX_LOG_LEN)
          });
        }
      }
    }

    var roam = sanitizeRoam(state.roam);
    return {
      v: 1,
      name: sanitizeName(state.name),
      bornAt: Math.floor(state.bornAt),
      lastUpdated: Math.floor(state.lastUpdated),
      hunger: Math.round(clamp(state.hunger, 0, 100) * 10) / 10,
      thirst: Math.round(clamp(state.thirst, 0, 100) * 10) / 10,
      cleanliness: Math.round(clamp(state.cleanliness, 0, 100) * 10) / 10,
      happiness: Math.round(clamp(state.happiness, 0, 100) * 10) / 10,
      exp: Math.max(0, Math.floor(state.exp || 0)),
      actions: Math.max(0, Math.floor(state.actions || 0)),
      sick: state.sick ? 1 : 0,
      roam: roam,
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: safeLog
    };
  }

  function readCookieState(now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    try {
      if (typeof document === 'undefined' || !document.cookie) {
        return { state: createInitialState(ts), existed: false };
      }
      var parts = document.cookie.split(';');
      var prefix = COOKIE_NAME + '=';
      for (var i = 0; i < parts.length; i += 1) {
        var item = parts[i].trim();
        if (item.indexOf(prefix) === 0) {
          var decoded = decodeURIComponent(item.slice(prefix.length));
          return { state: parseState(JSON.parse(decoded), ts), existed: true };
        }
      }
    } catch (_) {}
    return { state: createInitialState(ts), existed: false };
  }

  function writeCookieState(state) {
    try {
      if (typeof document === 'undefined') return false;
      var compact = serializeCompact(state);
      var encoded = encodeURIComponent(JSON.stringify(compact));
      document.cookie = COOKIE_NAME + '=' + encoded + '; max-age=' + COOKIE_MAX_AGE + '; path=/; SameSite=Lax';
      return true;
    } catch (_) {
      return false;
    }
  }

  function appendLog(log, now, message) {
    var cleanMsg = String(message || '').slice(0, MAX_LOG_LEN);
    var next = [{ t: Math.floor(now), m: cleanMsg }].concat(Array.isArray(log) ? log : []);
    return next.slice(0, MAX_LOG_ITEMS);
  }

  function applyElapsed(state, now, isLiveTick, rng) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var randomFn = typeof rng === 'function' ? rng : Math.random;
    var rawDelta = Math.max(0, ts - state.lastUpdated);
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
      // Count interval boundaries crossed, so short live ticks add up to the same XP as one long absence.
      exp += Math.floor((ts - state.bornAt) / PASSIVE_XP_MS) -
        Math.floor((ts - deltaMs - state.bornAt) / PASSIVE_XP_MS);
    }

    var sick = state.sick;
    var becameSick = false;
    if (!sick) {
      var neglected = cleanliness < 25 || hunger < 20 || thirst < 20;
      var organicChance = isLiveTick && cleanliness < 65 ? 0.03 * (deltaMs / 60000) : 0;
      if (neglected || (organicChance > 0 && randomFn() < organicChance)) {
        sick = true;
        becameSick = true;
      }
    }

    var log = state.log;
    if (becameSick) {
      log = appendLog(log, ts, state.name + ' came down with a bug');
    }

    return {
      becameSick: becameSick,
      state: {
        v: 1,
        name: state.name,
        bornAt: state.bornAt,
        lastUpdated: ts,
        hunger: hunger,
        thirst: thirst,
        cleanliness: cleanliness,
        happiness: happiness,
        exp: exp,
        actions: state.actions,
        sick: sick,
        roam: sanitizeRoam(state.roam),
        eaten: Math.max(0, Math.floor(state.eaten || 0)),
        log: log
      }
    };
  }

  var ACTIONS = {
    food: function (state) {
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
        // Lift needs clear of the neglect thresholds, or the next tick makes the cat sick again.
        hunger: Math.max(CURED_MIN_NEED, state.hunger),
        thirst: Math.max(CURED_MIN_NEED, state.thirst),
        cleanliness: Math.max(CURED_MIN_NEED, state.cleanliness),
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

    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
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
      lastUpdated: ts,
      hunger: clamp(delta.hunger !== undefined ? delta.hunger : state.hunger, 0, 100),
      thirst: clamp(delta.thirst !== undefined ? delta.thirst : state.thirst, 0, 100),
      cleanliness: clamp(delta.cleanliness !== undefined ? delta.cleanliness : state.cleanliness, 0, 100),
      happiness: clamp(delta.happiness !== undefined ? delta.happiness : state.happiness, 0, 100),
      exp: Math.max(0, Math.floor(delta.exp !== undefined ? delta.exp : state.exp)),
      actions: state.actions + 1,
      sick: delta.sick !== undefined ? delta.sick : state.sick,
      roam: sanitizeRoam(state.roam),
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: appendLog(state.log, ts, delta.logText)
    };

    var nextStage = getStage(nextState.exp);
    var stageUp = nextStage.id !== prevStage.id ? nextStage : null;
    if (stageUp) {
      nextState.log = appendLog(nextState.log, ts, 'Grew into a ' + stageUp.label + '!');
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

  function recordNibble(state, word, pageLabel, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var cleanWord = String(word || 'word').replace(/\s+/g, ' ').trim().slice(0, 20) || 'word';
    var cleanPage = String(pageLabel || 'page').replace(/\s+/g, ' ').trim().slice(0, 16) || 'page';
    var entryText = ("Nibbled '" + cleanWord + "' on " + cleanPage).slice(0, MAX_LOG_LEN);

    var prevStage = getStage(state.exp);
    var nextExp = Math.max(0, Math.floor(state.exp || 0)) + 4;
    var nextLog = appendLog(state.log, ts, entryText);
    var nextStage = getStage(nextExp);
    if (nextStage.id !== prevStage.id) {
      nextLog = appendLog(nextLog, ts, 'Grew into a ' + nextStage.label + '!');
    }

    return {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: ts,
      hunger: clamp(state.hunger + 3, 0, 100),
      thirst: state.thirst,
      cleanliness: state.cleanliness,
      happiness: state.happiness,
      exp: nextExp,
      actions: state.actions,
      sick: state.sick,
      roam: sanitizeRoam(state.roam),
      eaten: Math.max(0, Math.floor(state.eaten || 0)) + 1,
      log: nextLog
    };
  }

  function recordYarnPlay(state, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var prevStage = getStage(state.exp);
    var nextExp = Math.max(0, Math.floor(state.exp || 0)) + 5;
    var nextLog = appendLog(state.log, ts, 'Played with yarn ball');
    var nextStage = getStage(nextExp);
    if (nextStage.id !== prevStage.id) {
      nextLog = appendLog(nextLog, ts, 'Grew into a ' + nextStage.label + '!');
    }

    return {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: ts,
      hunger: state.hunger,
      thirst: state.thirst,
      cleanliness: state.cleanliness,
      happiness: clamp(state.happiness + 6, 0, 100),
      exp: nextExp,
      actions: state.actions + 1,
      sick: state.sick,
      roam: sanitizeRoam(state.roam),
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: nextLog
    };
  }

  function recordLitterUse(state, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    return {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: ts,
      hunger: state.hunger,
      thirst: state.thirst,
      cleanliness: clamp(state.cleanliness - 12, 0, 100),
      happiness: state.happiness,
      exp: state.exp,
      actions: state.actions,
      sick: state.sick,
      roam: sanitizeRoam(state.roam),
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: appendLog(state.log, ts, 'Used the litter box')
    };
  }

  function setRoamEnabled(state, enabled, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var prevRoam = sanitizeRoam(state.roam);
    return {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: ts,
      hunger: state.hunger,
      thirst: state.thirst,
      cleanliness: state.cleanliness,
      happiness: state.happiness,
      exp: state.exp,
      actions: state.actions,
      sick: state.sick,
      roam: {
        on: enabled ? 1 : 0,
        tab: prevRoam.tab
      },
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: Array.isArray(state.log) ? state.log.slice(0, MAX_LOG_ITEMS) : []
    };
  }

  function setRoamTab(state, tab, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var prevRoam = sanitizeRoam(state.roam);
    return {
      v: 1,
      name: state.name,
      bornAt: state.bornAt,
      lastUpdated: ts,
      hunger: state.hunger,
      thirst: state.thirst,
      cleanliness: state.cleanliness,
      happiness: state.happiness,
      exp: state.exp,
      actions: state.actions,
      sick: state.sick,
      roam: {
        on: prevRoam.on,
        tab: sanitizeTab(tab)
      },
      eaten: Math.max(0, Math.floor(state.eaten || 0)),
      log: Array.isArray(state.log) ? state.log.slice(0, MAX_LOG_ITEMS) : []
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
    return state.name + ' is cozy and content in the sunlit room.';
  }

  function formatAge(bornAt, now) {
    var ts = typeof now === 'number' && Number.isFinite(now) ? now : Date.now();
    var diffSec = Math.max(0, Math.floor((ts - bornAt) / 1000));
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

  var api = {
    COOKIE_NAME: COOKIE_NAME,
    COOKIE_MAX_AGE: COOKIE_MAX_AGE,
    MAX_LOG_ITEMS: MAX_LOG_ITEMS,
    MAX_NAME_LEN: MAX_NAME_LEN,
    STAGES: STAGES,
    ACTIONS: ACTIONS,
    clamp: clamp,
    sanitizeName: sanitizeName,
    sanitizeTab: sanitizeTab,
    getStage: getStage,
    createInitialState: createInitialState,
    parseState: parseState,
    serializeCompact: serializeCompact,
    readCookieState: readCookieState,
    writeCookieState: writeCookieState,
    applyElapsed: applyElapsed,
    applyAction: applyAction,
    recordNibble: recordNibble,
    recordYarnPlay: recordYarnPlay,
    recordLitterUse: recordLitterUse,
    setRoamEnabled: setRoamEnabled,
    setRoamTab: setRoamTab,
    deriveIdleMood: deriveIdleMood,
    deriveDefaultBubble: deriveDefaultBubble,
    formatAge: formatAge,
    formatLogTime: formatLogTime
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MilesCatStore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
