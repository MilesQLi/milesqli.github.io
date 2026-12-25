(function () {
  'use strict';

  const cookie = 'milesqli_fish_v1=';
  const decay = { hunger: 7, cleanliness: 5, oxygen: 6, happiness: 4 };
  const stages = [
    { title: 'Tiny Fry', xp: 0, scale: 0.72 },
    { title: 'Young Fish', xp: 60, scale: 0.92 },
    { title: 'Graceful Fish', xp: 180, scale: 1.08 },
    { title: 'Royal Koi', xp: 360, scale: 1.22 }
  ];
  const actions = {
    feed: { message: 'Scattered flakes', change: { hunger: 32, cleanliness: -4 } },
    water: { message: 'Changed the water', change: { cleanliness: 100 } },
    air: { message: 'Released bubbles', change: { oxygen: 35, happiness: 8 } },
    play: { message: 'Played at the glass', change: { happiness: 24 } },
    medicine: { message: 'Gave medicine drops', change: { happiness: 10 } }
  };

  function create(now) {
    return {
      name: 'Bubbles', bornAt: now, updatedAt: now, xp: 0, actions: 0,
      sick: false, sound: false, log: [],
      needs: { hunger: 72, cleanliness: 90, oxygen: 78, happiness: 80 }
    };
  }

  function read(now) {
    try {
      const raw = document.cookie.split('; ').find(part => part.startsWith(cookie));
      if (raw) {
        const state = JSON.parse(decodeURIComponent(raw.slice(cookie.length)));
        if (typeof state.name === 'string' && state.name.length <= 20 &&
            [state.bornAt, state.updatedAt, state.xp, state.actions].every(Number.isSafeInteger) &&
            typeof state.sick === 'boolean' && typeof state.sound === 'boolean' &&
            Object.keys(decay).every(key => Number.isFinite(state.needs[key]) &&
              state.needs[key] >= 0 && state.needs[key] <= 100) &&
            Array.isArray(state.log) && state.log.length <= 4 &&
            state.log.every(([time, id]) => Number.isSafeInteger(time) && Object.hasOwn(actions, id))) {
          return state;
        }
      }
    } catch (_) {}
    return create(now);
  }

  function save(state) {
    try {
      const entry = cookie + encodeURIComponent(JSON.stringify(state));
      document.cookie = entry + '; max-age=31536000; path=/; SameSite=Lax';
      return document.cookie.split('; ').includes(entry);
    } catch (_) {
      return false;
    }
  }

  function advance(state, now) {
    const hours = Math.max(0, Math.min(12, (now - state.updatedAt) / 3600000));
    state.updatedAt = now;
    for (const key of Object.keys(decay)) {
      state.needs[key] = Math.max(0, state.needs[key] - hours * decay[key]);
    }
    if (Object.values(state.needs).some(value => value < 12)) state.sick = true;
  }

  function care(state, id, now) {
    advance(state, now);
    if (id === 'medicine') {
      if (!state.sick) return false;
      state.sick = false;
      for (const key of Object.keys(decay)) {
        state.needs[key] = Math.max(25, state.needs[key]);
      }
    }
    for (const [key, delta] of Object.entries(actions[id].change)) {
      state.needs[key] = Math.max(0, Math.min(100, state.needs[key] + delta));
    }
    state.actions++;
    state.xp += 10;
    state.log.unshift([now, id]);
    state.log.length = Math.min(4, state.log.length);
    return true;
  }

  window.MilesFishStore = { create, read, save, advance, care, actions, stages };
})();
