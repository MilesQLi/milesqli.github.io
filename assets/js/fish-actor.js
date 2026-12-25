(function () {
  'use strict';

  /* The fish is drawn facing right with its middle at (0, 0). Each path is sampled into points once,
     then every frame the points are bent along the spine, so the body can swim and turn. */

  const TAILS = [
    'M-35-6C-46-20-58-22-68-28C-68-14-62-5-54 0C-62 3-66 12-70 18C-54 20-44 12-35 6Z',
    'M-35-6C-52-28-73-22-91-39C-89-19-74-4-55 0C-69 1-77 19-94 25C-64 35-49 15-35 6Z',
    'M-35-6C-52-30-78-30-108-46C-104-22-82-6-58 0C-78 4-92 24-112 32C-74 42-50 18-35 6Z'
  ];
  const BODY = 'M-35-6C-9-19 6-33 38-19Q52-13 57-2Q60 1 55 3Q58 6 50 10C16 37-14 11-35 6Z';
  const PATCHES = [
    'M4-24Q20-30 34-20Q30-8 18-8Q6-10 4-24Z',
    'M-22-11Q-10-16-4-18Q-2-4-12 0Q-22-2-22-11Z',
    'M-14 13Q-4 10 6 14Q8 20 0 21Q-10 19-14 13Z'
  ];
  const EXPRESSIONS = {
    blink: 'M36-6h10',
    happy: 'M36-5Q41-13 46-5',
    sick: 'M37-10l8 8M45-10l-8 8'
  };

  const TAIL_X = -114;
  const NOSE_X = 72;
  const SPINE_STEPS = 93;
  const SPINE_STEP = (NOSE_X - TAIL_X) / SPINE_STEPS;
  const TURN_LAG = 1.1;

  const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

  /* Parts in paint order for one growth stage (0 = fry, 3 = royal koi). */
  function partsFor(stage) {
    const ink = 'var(--cat-stroke)', paper = 'var(--bg)', koi = 'var(--fish-koi)';
    const eye = stage ? 4.6 : 6.2;
    return [
      { d: TAILS[[0, 1, 1, 2][stage]], fill: stage >= 2 ? koi : paper },
      { d: 'M-26-11Q-22-34-1-37Q-9-30 11-31Q20-30 25-21Z', fill: stage === 3 ? koi : paper },
      { d: 'M-20 11Q-26 31-37 27L-31 6Z', fill: paper },
      { d: BODY, fill: paper },
      ...PATCHES.slice(0, stage).map(d => ({ d, fill: koi, stroke: 'none' })),
      { d: BODY },
      { d: 'M29-14Q18-5 29 9' },
      ...(stage ? [{ d: 'M12-10q-6 4 0 8q-6 4 0 8M1-10q-6 4 0 8M-9-7q-6 4 0 8', stroke: 'var(--cat-far)', width: 1.2 }] : []),
      { d: 'M17 5Q-1 3-14 31Q11 30 17 5Z', fill: paper, fin: true },
      { d: circle(41, -6, eye), fill: paper, width: 1.6, look: 'open' },
      { d: circle(42, -6, eye * 0.52), fill: ink, stroke: 'none', look: 'open' },
      ...Object.entries(EXPRESSIONS).map(([look, d]) => ({ d, look, stroke: look === 'sick' ? 'var(--cat-danger)' : ink })),
      { d: 'M54 4Q48 8 43 4', width: 1.7 },
      ...(stage === 3 ? [{ d: 'M53 6q13 2 16 10M50 9q9 3 9 12', width: 1.5 }] : [])
    ].map(part => ({ fill: 'none', stroke: ink, width: 2.2, ...part }));
  }

  function create(group) {
    const el = (tag, attrs) => {
      const node = document.createElementNS(group.namespaceURI, tag);
      for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
      return node;
    };

    function sample(d) {
      return d.match(/M[^M]+/g).map(piece => {
        const path = el('path', { d: piece });
        const length = path.getTotalLength();
        const count = Math.max(6, Math.ceil(length / 4));
        return Array.from({ length: count + 1 }, (_, i) => {
          const point = path.getPointAtLength(length * i / count);
          return [point.x, point.y];
        });
      });
    }

    let stage = null;
    let parts = [];

    function setStage(next) {
      if (next === stage) return;
      stage = next;
      parts = partsFor(stage).map(part => ({
        ...part,
        node: el('path', { fill: part.fill, stroke: part.stroke, 'stroke-width': part.width }),
        lines: sample(part.d),
        end: part.d.endsWith('Z') ? 'Z' : ''
      }));
      group.replaceChildren(...parts.map(part => part.node));
    }

    /* turn: 0 = facing right, 1 = facing left. The head leads and the tail follows,
       so the body is never edge-on all at once. */
    function pose({ turn, phase, sway, look }) {
      const xs = [0], depths = [0];
      for (let i = 1; i <= SPINE_STEPS; i++) {
        const along = (i - 0.5) / SPINE_STEPS;
        const t = Math.min(1, Math.max(0, turn * (1 + TURN_LAG) - TURN_LAG * (1 - along)));
        const heading = Math.PI * t * t * (3 - 2 * t);
        xs.push(xs[i - 1] + SPINE_STEP * Math.cos(heading));
        depths.push(depths[i - 1] + SPINE_STEP * Math.sin(heading));
      }
      const at = (values, x) => {
        const v = (x - TAIL_X) / SPINE_STEP;
        const i = Math.min(SPINE_STEPS - 1, Math.max(0, Math.floor(v)));
        return values[i] + (values[i + 1] - values[i]) * (v - i);
      };
      const midX = at(xs, 0), midDepth = at(depths, 0);
      const flap = 1 + 0.14 * sway / 7 * Math.sin(phase * 0.7);

      for (const part of parts) {
        const hidden = part.look && part.look !== look;
        part.node.style.display = hidden ? 'none' : '';
        if (hidden) continue;
        part.node.setAttribute('d', part.lines.map(line => 'M' + line.map(([x, y]) => {
          const bend = Math.sin(phase + x / 38) * sway * Math.max(0, (40 - x) / 130);
          const lift = part.fin ? 5 + (y - 5) * flap : y;
          return (at(xs, x) - midX).toFixed(1) + ' ' +
            (lift + (at(depths, x) - midDepth) * 0.16 + bend).toFixed(1);
        }).join('L') + part.end).join(''));
      }
    }

    return { setStage, pose };
  }

  window.MilesFishActor = { create };
})();
