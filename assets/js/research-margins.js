/* ==========================================================================
   Research Margin Diorama — State Machine, SVG Builder & Layout Controller
   Minimalist transparent monochrome line-art for research pages only.
   ========================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.ResearchMargins = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', api.init, { once: true });
      } else {
        api.init();
      }
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MIN_MARGIN_WIDTH = 185;
  var CONTENT_GAP = 8;

  var STATES = Object.freeze({
    CODING: 'CODING',
    WALK_TO_BED: 'WALK_TO_BED',
    SLEEPING: 'SLEEPING',
    WALK_TO_DESK: 'WALK_TO_DESK'
  });

  var PHASES = Object.freeze({
    ACTIVE: 'ACTIVE',
    LEFT_EXIT: 'LEFT_EXIT',
    CROSSING: 'CROSSING',
    RIGHT_ENTER: 'RIGHT_ENTER',
    RIGHT_EXIT: 'RIGHT_EXIT',
    LEFT_ENTER: 'LEFT_ENTER'
  });

  var TIMINGS = Object.freeze({
    CODING_MS: 60000,
    SLEEPING_MS: 40000,
    EXIT_MS: 950,
    CROSSING_MS: 400,
    ENTER_MS: 1000
  });

  var WALK_COORDS = Object.freeze({
    CHAIR_X: 108,
    LEFT_EDGE_OUT_X: 245,
    RIGHT_EDGE_OUT_X: -25,
    BED_X: 92
  });

  var EXCLUDED_PREFIXES = ['/portfolio', '/relax', '/pet', '/cat'];
  var INCLUDED_PREFIXES = ['/publications', '/talks', '/cv'];

  function matchesSegment(pathname, prefix) {
    return pathname === prefix || pathname.indexOf(prefix + '/') === 0;
  }

  function isResearchMarginPage(rawPathname) {
    if (typeof rawPathname !== 'string') return false;
    var path = rawPathname.split('?')[0].split('#')[0].trim().toLowerCase();
    if (!path) return false;
    if (path.charAt(0) !== '/') path = '/' + path;

    for (var i = 0; i < EXCLUDED_PREFIXES.length; i++) {
      if (matchesSegment(path, EXCLUDED_PREFIXES[i])) {
        return false;
      }
    }

    if (path === '/' || path === '/index.html') {
      return true;
    }

    for (var j = 0; j < INCLUDED_PREFIXES.length; j++) {
      if (matchesSegment(path, INCLUDED_PREFIXES[j])) {
        return true;
      }
    }

    return false;
  }

  function getVisibility(state, phase) {
    var vis = {
      coder: false,
      leftWalker: false,
      rightWalker: false,
      sleeper: false,
      dreamBubble: false,
      screenActive: false,
      emptyBedOverlay: true
    };

    if (state === STATES.CODING) {
      vis.coder = true;
      vis.screenActive = true;
    } else if (state === STATES.SLEEPING) {
      vis.sleeper = true;
      vis.dreamBubble = true;
      vis.emptyBedOverlay = false;
    } else if (state === STATES.WALK_TO_BED) {
      if (phase === PHASES.LEFT_EXIT) {
        vis.leftWalker = true;
      } else if (phase === PHASES.RIGHT_ENTER) {
        vis.rightWalker = true;
      }
    } else if (state === STATES.WALK_TO_DESK) {
      if (phase === PHASES.RIGHT_EXIT) {
        vis.rightWalker = true;
      } else if (phase === PHASES.LEFT_ENTER) {
        vis.leftWalker = true;
      }
    }

    return vis;
  }

  function countVisibleHumans(vis) {
    return (
      (vis.coder ? 1 : 0) +
      (vis.leftWalker ? 1 : 0) +
      (vis.rightWalker ? 1 : 0) +
      (vis.sleeper ? 1 : 0)
    );
  }

  function createStateMachine(options) {
    var opts = options || {};
    var setTimer = opts.setTimeout || function (fn, ms) { return setTimeout(fn, ms); };
    var clearTimer = opts.clearTimeout || function (id) { clearTimeout(id); };
    var onChange = typeof opts.onChange === 'function' ? opts.onChange : function () {};

    var state = STATES.CODING;
    var phase = PHASES.ACTIVE;
    var timerId = null;
    var destroyed = false;

    function cancelPending() {
      if (timerId !== null) {
        clearTimer(timerId);
        timerId = null;
      }
    }

    function emit(meta) {
      var vis = getVisibility(state, phase);
      onChange({
        state: state,
        phase: phase,
        visibility: vis,
        humanCount: countVisibleHumans(vis),
        meta: meta || null
      });
    }

    function schedule(fn, ms) {
      cancelPending();
      if (destroyed) return;
      timerId = setTimer(function () {
        timerId = null;
        if (!destroyed) fn();
      }, ms);
    }

    function enterCoding() {
      state = STATES.CODING;
      phase = PHASES.ACTIVE;
      emit({ durationMs: TIMINGS.CODING_MS });
      schedule(enterWalkToBed, TIMINGS.CODING_MS);
    }

    function enterWalkToBed() {
      state = STATES.WALK_TO_BED;
      phase = PHASES.LEFT_EXIT;
      emit({
        side: 'left',
        fromX: WALK_COORDS.CHAIR_X,
        toX: WALK_COORDS.LEFT_EDGE_OUT_X,
        dir: 1,
        durationMs: TIMINGS.EXIT_MS
      });

      schedule(function () {
        phase = PHASES.CROSSING;
        emit({ durationMs: TIMINGS.CROSSING_MS });

        schedule(function () {
          phase = PHASES.RIGHT_ENTER;
          emit({
            side: 'right',
            fromX: WALK_COORDS.RIGHT_EDGE_OUT_X,
            toX: WALK_COORDS.BED_X,
            dir: 1,
            durationMs: TIMINGS.ENTER_MS
          });

          schedule(enterSleeping, TIMINGS.ENTER_MS);
        }, TIMINGS.CROSSING_MS);
      }, TIMINGS.EXIT_MS);
    }

    function enterSleeping() {
      state = STATES.SLEEPING;
      phase = PHASES.ACTIVE;
      emit({ durationMs: TIMINGS.SLEEPING_MS });
      schedule(enterWalkToDesk, TIMINGS.SLEEPING_MS);
    }

    function enterWalkToDesk() {
      state = STATES.WALK_TO_DESK;
      phase = PHASES.RIGHT_EXIT;
      emit({
        side: 'right',
        fromX: WALK_COORDS.BED_X,
        toX: WALK_COORDS.RIGHT_EDGE_OUT_X,
        dir: -1,
        durationMs: TIMINGS.EXIT_MS
      });

      schedule(function () {
        phase = PHASES.CROSSING;
        emit({ durationMs: TIMINGS.CROSSING_MS });

        schedule(function () {
          phase = PHASES.LEFT_ENTER;
          emit({
            side: 'left',
            fromX: WALK_COORDS.LEFT_EDGE_OUT_X,
            toX: WALK_COORDS.CHAIR_X,
            dir: -1,
            durationMs: TIMINGS.ENTER_MS
          });

          schedule(enterCoding, TIMINGS.ENTER_MS);
        }, TIMINGS.CROSSING_MS);
      }, TIMINGS.EXIT_MS);
    }

    function start() {
      if (destroyed) return;
      enterCoding();
    }

    function triggerSleep() {
      if (destroyed || state !== STATES.CODING) return false;
      cancelPending();
      enterWalkToBed();
      return true;
    }

    function triggerCode() {
      if (destroyed || state !== STATES.SLEEPING) return false;
      cancelPending();
      enterWalkToDesk();
      return true;
    }

    function destroy() {
      destroyed = true;
      cancelPending();
    }

    return {
      start: start,
      triggerSleep: triggerSleep,
      triggerCode: triggerCode,
      destroy: destroy,
      getState: function () { return state; },
      getPhase: function () { return phase; },
      getVisibility: function () { return getVisibility(state, phase); }
    };
  }

  /* ---------- SVG Builders ---------- */

  function buildWalkerMarkup(id) {
    return (
      '<g id="' + id + '" class="rm-walker rm-actor-hidden" transform="translate(0, 0)">' +
        '<g class="rm-walker-body">' +
          /* Back arm */
          '<g class="rm-walker-arm-b">' +
            '<path class="rm-ink-thin" d="M 0 150 L -7 167 L -3 179" />' +
          '</g>' +
          /* Back leg */
          '<g class="rm-walker-leg-b">' +
            '<path class="rm-ink" d="M 0 180 L -7 204 L -10 226 L -4 226" />' +
          '</g>' +
          /* Torso */
          '<path class="rm-ink" d="M 0 144 L 0 180" />' +
          /* Head facing +X (right) */
          '<circle class="rm-ink" cx="1" cy="132" r="10" />' +
          '<path class="rm-ink-thin" d="M -5 123 Q 1 118 7 123" />' +
          '<circle class="rm-dot" cx="5.5" cy="131" r="1.2" />' +
          /* Front leg */
          '<g class="rm-walker-leg-a">' +
            '<path class="rm-ink" d="M 0 180 L 8 204 L 10 226 L 16 226" />' +
          '</g>' +
          /* Front arm */
          '<g class="rm-walker-arm-a">' +
            '<path class="rm-ink" d="M 0 150 L 8 166 L 12 178" />' +
          '</g>' +
        '</g>' +
      '</g>'
    );
  }

  function buildLeftSceneSVG() {
    return (
      '<svg class="rm-svg" viewBox="0 0 220 260" aria-hidden="true" focusable="false">' +
        /* Subtle floor baseline */
        '<line class="rm-ink-faint" x1="12" y1="228" x2="208" y2="228" />' +

        /* Desk */
        '<g class="rm-desk">' +
          /* Tabletop */
          '<rect class="rm-ink" x="14" y="178" width="84" height="5" rx="2" />' +
          /* Desk legs */
          '<line class="rm-ink" x1="22" y1="183" x2="22" y2="228" />' +
          '<line class="rm-ink" x1="90" y1="183" x2="90" y2="228" />' +
          '<line class="rm-ink-faint" x1="22" y1="215" x2="90" y2="215" />' +

          /* Coffee mug on far left of desk */
          '<g id="rm-desk-mug">' +
            '<path class="rm-ink-thin" d="M 19 169 L 19 178 L 27 178 L 27 169 Z" />' +
            '<path class="rm-ink-thin" d="M 19 171 C 15.5 171 15.5 176 19 176" />' +
            /* Steam wisps */
            '<g class="rm-steam">' +
              '<path class="rm-ink-thin rm-steam-1" d="M 22 165 Q 20 160 23 156" />' +
              '<path class="rm-ink-thin rm-steam-2" d="M 25 164 Q 27 159 24 155" />' +
            '</g>' +
          '</g>' +

          /* Desktop Monitor */
          '<rect class="rm-ink" x="32" y="130" width="46" height="35" rx="3" />' +
          '<rect class="rm-ink-faint" x="36" y="134" width="38" height="26" rx="1.5" />' +
          '<line class="rm-ink" x1="55" y1="165" x2="55" y2="174" />' +
          '<path class="rm-ink" d="M 45 174 L 65 174 L 67 178 L 43 178 Z" />' +

          /* Screen active (CODING) */
          '<g id="rm-screen-active">' +
            '<line class="rm-ink-thin rm-code-line-1" x1="40" y1="140" x2="62" y2="140" />' +
            '<line class="rm-ink-thin rm-code-line-2" x1="43" y1="145" x2="69" y2="145" />' +
            '<line class="rm-ink-thin rm-code-line-3" x1="43" y1="150" x2="59" y2="150" />' +
            '<line class="rm-ink-thin rm-code-line-4" x1="40" y1="155" x2="64" y2="155" />' +
            '<line class="rm-ink-thin rm-cursor-blink" x1="67" y1="153" x2="67" y2="158" />' +
          '</g>' +

          /* Screen idle (SLEEPING / walking) */
          '<g id="rm-screen-idle" class="rm-actor-hidden">' +
            '<line class="rm-ink-thin rm-cursor-blink" x1="43" y1="155" x2="49" y2="155" />' +
            '<text class="rm-label rm-idle-z" x="61" y="147">z</text>' +
          '</g>' +

          /* Keyboard */
          '<path class="rm-ink-thin" d="M 76 176 L 94 176 L 96 178 L 75 178 Z" />' +
        '</g>' +

        /* WC Door on right side of left margin (tall enough for standing human) */
        '<g id="rm-wc-door" class="rm-wc-door">' +
          /* Outer door frame */
          '<path class="rm-ink-thin" d="M 152 228 L 152 100 L 198 100 L 198 228" />' +
          /* Swinging door panel */
          '<g class="rm-wc-door-panel">' +
            '<rect class="rm-ink-thin" x="155" y="103" width="40" height="125" rx="1" />' +
            '<rect class="rm-ink-faint" x="162" y="114" width="26" height="14" rx="1.5" />' +
            '<text class="rm-label rm-wc-label" x="175" y="124">WC</text>' +
            '<circle class="rm-dot" cx="161" cy="172" r="1.5" />' +
          '</g>' +
        '</g>' +

        /* Desk Chair (lower seat so seated person is clearly shorter than standing) */
        '<g class="rm-chair">' +
          '<path class="rm-ink" d="M 100 198 L 128 198" />' +
          '<path class="rm-ink" d="M 127 198 Q 131 182 129 166" />' +
          '<line class="rm-ink" x1="114" y1="198" x2="114" y2="221" />' +
          '<path class="rm-ink" d="M 114 221 L 102 226 M 114 221 L 126 226 M 114 221 L 114 226" />' +
          '<circle class="rm-dot" cx="102" cy="227" r="1.4" />' +
          '<circle class="rm-dot" cx="114" cy="227" r="1.4" />' +
          '<circle class="rm-dot" cx="126" cy="227" r="1.4" />' +
        '</g>' +

        /* Seated Programmer (#rm-coder) — shorter seated legs & torso */
        '<g id="rm-coder">' +
          /* Seated legs */
          '<path class="rm-ink" d="M 114 195 L 96 198 L 93 225 L 86 225" />' +
          '<path class="rm-ink-thin" d="M 114 196 L 100 200 L 99 225 L 92 225" />' +
          /* Shorter seated torso leaning slightly toward screen */
          '<path class="rm-ink" d="M 114 195 Q 115 178 110 164" />' +
          /* Head facing left toward monitor */
          '<g class="rm-coder-head">' +
            '<circle class="rm-ink" cx="108" cy="153" r="9.5" />' +
            '<path class="rm-ink-thin" d="M 102 145 Q 108 140 114 146" />' +
            '<circle class="rm-dot" cx="103" cy="152" r="1.2" />' +
            /* Minimalist glasses glint */
            '<path class="rm-ink-thin" d="M 100 152 L 105 152" />' +
          '</g>' +
          /* Typing arms */
          '<g id="rm-coder-typing-arms">' +
            '<g class="rm-coder-arm-r">' +
              '<path class="rm-ink-thin" d="M 111 168 L 100 177 L 84 175" />' +
            '</g>' +
            '<g class="rm-coder-arm-l">' +
              '<path class="rm-ink" d="M 111 168 L 99 179 L 80 176" />' +
            '</g>' +
          '</g>' +
          /* Coffee sipping pose (shown ONLY at 20s for ~3.2s) */
          '<g id="rm-coder-sip" class="rm-coder-sip rm-actor-hidden">' +
            '<path class="rm-ink-thin" d="M 111 168 L 102 177 L 91 176" />' +
            '<path class="rm-ink" d="M 110 169 L 99 171 L 96 160" />' +
            '<path class="rm-ink-thin" d="M 88 153 L 88 162 L 96 162 L 96 153 Z" />' +
            '<path class="rm-ink-thin" d="M 96 155 C 99 155 99 160 96 160" />' +
            '<path class="rm-ink-thin rm-steam-1" d="M 91 150 Q 89 146 92 143" />' +
          '</g>' +
        '</g>' +

        /* Walking Human (#rm-left-walker) */
        buildWalkerMarkup('rm-left-walker') +
      '</svg>'
    );
  }

  function buildRightSceneSVG() {
    return (
      '<svg class="rm-svg" viewBox="0 0 220 260" aria-hidden="true" focusable="false">' +
        /* Subtle floor baseline */
        '<line class="rm-ink-faint" x1="12" y1="228" x2="208" y2="228" />' +

        /* AI Safety Nightmare Dream Bubble (#rm-dream-bubble) — visible ONLY in SLEEPING */
        '<g id="rm-dream-bubble" class="rm-actor-hidden">' +
          /* Trailing small dream bubbles from sleeper head */
          '<circle class="rm-ink-thin" cx="164" cy="158" r="3" />' +
          '<circle class="rm-ink-thin" cx="154" cy="145" r="5" />' +

          '<g class="rm-dream-float">' +
            /* Fluffy dream cloud outline */
            '<path class="rm-ink" d="' +
              'M 42 124 ' +
              'C 22 124 14 108 20 92 ' +
              'C 10 78 18 54 36 48 ' +
              'C 42 26 68 16 92 24 ' +
              'C 110 12 142 14 156 30 ' +
              'C 180 28 198 46 196 68 ' +
              'C 208 82 202 108 184 118 ' +
              'C 172 130 144 132 126 126 ' +
              'C 106 134 74 134 58 124 Z" />' +

            /* Left side of dream cloud: researcher reacting to the robot */
            '<g class="rm-dream-human">' +
              /* Shared head, hair & shoulders */
              '<circle class="rm-ink" cx="59" cy="62" r="13" />' +
              '<path class="rm-ink-thin" d="M 49 54 Q 56 47 64 49 Q 69 51 71 55" />' +
              '<path class="rm-ink" d="M 47 106 L 48 84 Q 59 78 70 84 L 71 106" />' +

              /* Phase A (Robot benign): smiling happily with relaxed arms */
              '<g class="rm-dream-safe">' +
                '<path class="rm-ink-thin" d="M 52 60 Q 54.5 57.2 57 60" />' +
                '<path class="rm-ink-thin" d="M 61 60 Q 63.5 57.2 66 60" />' +
                '<path class="rm-ink-thin" d="M 53 67 Q 59 72 65 67" />' +
                '<path class="rm-ink" d="M 48 85 Q 43 94 45 104" />' +
                '<path class="rm-ink" d="M 70 85 Q 75 94 73 104" />' +
              '</g>' +

              /* Phase B (Robot turns bad): hands on head scared */
              '<g class="rm-dream-rogue">' +
                '<path class="rm-ink-thin" d="M 50 55 L 56 53.5" />' +
                '<path class="rm-ink-thin" d="M 68 55 L 62 53.5" />' +
                '<circle class="rm-ink-thin" cx="54" cy="60" r="2.5" />' +
                '<circle class="rm-dot" cx="54" cy="60" r="0.9" />' +
                '<circle class="rm-ink-thin" cx="64" cy="60" r="2.5" />' +
                '<circle class="rm-dot" cx="64" cy="60" r="0.9" />' +
                '<ellipse class="rm-ink-thin" cx="59" cy="69" rx="3" ry="3.8" />' +
                /* Both arms raised clutching head */
                '<path class="rm-ink" d="M 48 84 Q 35 76 39 62 Q 41 55 47 54" />' +
                '<path class="rm-ink" d="M 70 84 Q 83 76 79 62 Q 77 55 71 54" />' +
                /* Shock lines above head */
                '<g class="rm-dream-spark">' +
                  '<path class="rm-danger-thin" d="M 48 43 L 45 38" />' +
                  '<path class="rm-danger-thin" d="M 59 42 L 59 36" />' +
                  '<path class="rm-danger-thin" d="M 70 43 L 73 38" />' +
                '</g>' +
              '</g>' +
            '</g>' +

            /* Center Safety Barrier — Phase A (Intact + SAFE check) */
            '<g class="rm-dream-safe">' +
              '<line class="rm-ink-thin" x1="98" y1="48" x2="98" y2="104" stroke-dasharray="3 3" />' +
              '<path class="rm-ink-thin" d="M 92 40 L 96 44 L 105 35" />' +
              '<text class="rm-label" x="98" y="115">SAFE</text>' +
            '</g>' +

            /* Center Safety Barrier — Phase B (Cracked + ! Alert) */
            '<g class="rm-dream-rogue">' +
              '<path class="rm-danger-thin" d="M 98 50 L 95 66 L 101 73" />' +
              '<path class="rm-danger-thin" d="M 95 82 L 101 90 L 97 104" />' +
              '<path class="rm-danger-thin" d="M 91 75 L 105 79" />' +
              '<text class="rm-label rm-label--danger" x="98" y="45">!</text>' +
            '</g>' +

            /* Line-Art Robot */
            '<g class="rm-robot-group">' +
              /* Antenna */
              '<line class="rm-ink-thin" x1="150" y1="49" x2="150" y2="40" />' +
              '<circle class="rm-ink-thin" cx="150" cy="38" r="2.5" />' +
              /* Robot head */
              '<rect class="rm-ink" x="131" y="49" width="38" height="27" rx="5" />' +
              /* Robot torso */
              '<rect class="rm-ink" x="136" y="79" width="28" height="24" rx="3" />' +
              /* Robot arms */
              '<path class="rm-ink-thin" d="M 136 85 L 125 91 L 123 99" />' +
              '<path class="rm-ink-thin" d="M 164 85 L 175 91 L 177 99" />' +
              /* Chest meter line */
              '<line class="rm-ink-faint" x1="143" y1="90" x2="157" y2="90" />' +
              '<line class="rm-ink-faint" x1="145" y1="95" x2="155" y2="95" />' +

              /* Phase A: Cute friendly face */
              '<g class="rm-dream-safe">' +
                '<circle class="rm-dot" cx="142" cy="60" r="2" />' +
                '<circle class="rm-dot" cx="158" cy="60" r="2" />' +
                '<path class="rm-ink-thin" d="M 143 68 Q 150 73 157 68" />' +
              '</g>' +

              /* Phase B: Rogue/bad face + lightning sparks */
              '<g class="rm-dream-rogue">' +
                /* Angry slanted eyebrows & eyes */
                '<path class="rm-danger-stroke" d="M 138 56 L 146 60" />' +
                '<path class="rm-danger-stroke" d="M 162 56 L 154 60" />' +
                '<circle class="rm-danger-dot" cx="142" cy="62" r="2" />' +
                '<circle class="rm-danger-dot" cx="158" cy="62" r="2" />' +
                /* Jagged evil grin */
                '<path class="rm-danger-thin" d="M 141 70 L 145 67 L 150 71 L 155 67 L 159 70" />' +
                /* Sparks / lightning rays around robot */
                '<g class="rm-dream-spark">' +
                  '<path class="rm-danger-thin" d="M 122 48 L 127 52 L 124 55" />' +
                  '<path class="rm-danger-thin" d="M 178 48 L 173 52 L 176 55" />' +
                  '<path class="rm-danger-thin" d="M 141 33 L 144 37" />' +
                  '<path class="rm-danger-thin" d="M 159 33 L 156 37" />' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +

        /* Bed Frame (always visible) */
        '<g class="rm-bed">' +
          /* Footboard (left) & Headboard (right) */
          '<path class="rm-ink" d="M 88 188 L 88 228" />' +
          '<path class="rm-ink" d="M 200 166 L 200 228" />' +
          '<path class="rm-ink" d="M 194 170 L 200 170" />' +
          /* Mattress & base rail */
          '<rect class="rm-ink" x="88" y="196" width="112" height="14" rx="2.5" />' +
          '<line class="rm-ink" x1="88" y1="210" x2="200" y2="210" />' +
          /* Pillow */
          '<path class="rm-ink-thin" d="M 168 196 C 170 186 192 186 195 196" />' +
          /* Empty flat blanket (shown when bed is empty) */
          '<path id="rm-empty-blanket" class="rm-ink-thin" d="M 92 196 C 110 191 146 191 164 196" />' +
        '</g>' +

        /* Sleeping Researcher (#rm-sleeper) — visible ONLY in SLEEPING */
        '<g id="rm-sleeper" class="rm-actor-hidden">' +
          /* Head resting on pillow */
          '<circle class="rm-ink" cx="178" cy="183" r="10" />' +
          '<path class="rm-ink-thin" d="M 173 175 Q 179 171 185 176" />' +
          /* Closed eyes */
          '<path class="rm-ink-thin" d="M 173 184 Q 175.5 186.5 178 184" />' +
          /* Worried sweat drop synced with nightmare Phase B */
          '<path id="rm-sleeper-sweat" class="rm-danger-thin rm-sleeper-sweat" d="M 165 171 Q 162 176 165 178 Q 168 176 165 171 Z" />' +
          /* Breathing blanket mound over sleeper body */
          '<g class="rm-sleeper-breath">' +
            '<path class="rm-ink" d="M 94 196 C 102 184 128 178 152 183 C 160 185 166 190 168 196" />' +
            '<path class="rm-ink-faint" d="M 116 184 Q 126 190 134 195" />' +
          '</g>' +
        '</g>' +

        /* Walking Human (#rm-right-walker) */
        buildWalkerMarkup('rm-right-walker') +
      '</svg>'
    );
  }

  /* ---------- DOM Controller ---------- */

  function setVisible(el, show) {
    if (!el) return;
    if (show) {
      el.classList.remove('rm-actor-hidden');
    } else {
      el.classList.add('rm-actor-hidden');
    }
  }

  function stripSvgIds(markup) {
    return markup.replace(/\bid="([^"]+)"/g, 'data-intro-id="$1"');
  }

  function flashAnimButton() {
    var btn = document.getElementById('anim-toggle');
    if (!btn) return;
    btn.classList.remove('is-flash');
    void btn.offsetWidth;
    btn.classList.add('is-flash');
    window.setTimeout(function () {
      btn.classList.remove('is-flash');
    }, 4100);
  }

  function runOpeningIntro(prefersReducedMotion) {
    var htmlEl = document.documentElement;
    if (!htmlEl.classList.contains('is-anim-intro')) return;
    if (prefersReducedMotion() || htmlEl.dataset.animations === 'on') {
      htmlEl.classList.remove('is-anim-intro', 'is-anim-intro-reveal');
      return;
    }

    try {
      sessionStorage.setItem('milesqli-intro-seen', '1');
    } catch (_) {}

    var overlay = document.createElement('div');
    overlay.id = 'rm-intro-overlay';
    overlay.className = 'rm-intro-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
      '<div class="rm-intro-piece rm-intro-piece--left">' +
        stripSvgIds(buildLeftSceneSVG()) +
      '</div>' +
      '<div class="rm-intro-piece rm-intro-piece--right">' +
        stripSvgIds(buildRightSceneSVG()) +
      '</div>';

    /* Show both live animations during the centered intro preview */
    var introSleeper = overlay.querySelector('[data-intro-id="rm-sleeper"]');
    var introDream = overlay.querySelector('[data-intro-id="rm-dream-bubble"]');
    var introEmptyBlanket = overlay.querySelector('[data-intro-id="rm-empty-blanket"]');
    if (introSleeper) introSleeper.classList.remove('rm-actor-hidden');
    if (introDream) introDream.classList.remove('rm-actor-hidden');
    if (introEmptyBlanket) introEmptyBlanket.classList.add('rm-actor-hidden');

    document.body.appendChild(overlay);

    var finished = false;
    var partTimer = null;
    var revealTimer = null;
    var endTimer = null;

    function finishIntro(shouldFlash) {
      if (finished) return;
      finished = true;
      window.clearTimeout(partTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(endTimer);
      htmlEl.classList.remove('is-anim-intro', 'is-anim-intro-reveal');
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (shouldFlash && htmlEl.dataset.animations !== 'on') {
        flashAnimButton();
      }
    }

    partTimer = window.setTimeout(function () {
      if (finished) return;
      overlay.classList.add('is-parting');
      revealTimer = window.setTimeout(function () {
        if (finished) return;
        htmlEl.classList.add('is-anim-intro-reveal');
      }, 260);
      endTimer = window.setTimeout(function () {
        finishIntro(true);
      }, 1220);
    }, 1500);

    window.addEventListener('milesqli:animations-change', function () {
      finishIntro(false);
    }, { once: true });

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape') finishIntro(true);
    }, { once: true });
  }

  function init() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return null;
    if (!isResearchMarginPage(window.location.pathname)) {
      document.documentElement.classList.remove('is-anim-intro', 'is-anim-intro-reveal');
      return null;
    }

    var pageMain = document.querySelector('.page-main');
    if (!pageMain) {
      document.documentElement.classList.remove('is-anim-intro', 'is-anim-intro-reveal');
      return null;
    }

    /* Avoid double initialization */
    if (document.getElementById('rm-diorama')) return null;

    var reducedMotionQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    function prefersReducedMotion() {
      return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    }

    runOpeningIntro(prefersReducedMotion);

    var container = document.createElement('div');
    container.id = 'rm-diorama';
    container.className = 'rm-diorama';
    container.dataset.state = STATES.CODING;
    container.hidden = true;

    container.innerHTML =
      '<div class="rm-side rm-side--left" id="rm-side-left">' +
        '<button type="button" class="rm-scene-btn" id="rm-btn-left" aria-label="Coding at desk" title="Coding at desk">' +
          buildLeftSceneSVG() +
        '</button>' +
      '</div>' +
      '<div class="rm-side rm-side--right" id="rm-side-right">' +
        '<button type="button" class="rm-scene-btn" id="rm-btn-right" aria-label="Click bed to take a nap" title="Click bed to take a nap">' +
          buildRightSceneSVG() +
        '</button>' +
      '</div>';

    document.body.appendChild(container);

    var leftSide = container.querySelector('#rm-side-left');
    var rightSide = container.querySelector('#rm-side-right');
    var leftBtn = container.querySelector('#rm-btn-left');
    var rightBtn = container.querySelector('#rm-btn-right');

    var coderEl = container.querySelector('#rm-coder');
    var leftWalkerEl = container.querySelector('#rm-left-walker');
    var rightWalkerEl = container.querySelector('#rm-right-walker');
    var sleeperEl = container.querySelector('#rm-sleeper');
    var dreamEl = container.querySelector('#rm-dream-bubble');
    var screenActiveEl = container.querySelector('#rm-screen-active');
    var screenIdleEl = container.querySelector('#rm-screen-idle');
    var emptyBlanketEl = container.querySelector('#rm-empty-blanket');
    var deskMugEl = container.querySelector('#rm-desk-mug');
    var typingArmsEl = container.querySelector('#rm-coder-typing-arms');
    var coderSipEl = container.querySelector('#rm-coder-sip');
    var wcDoorEl = container.querySelector('#rm-wc-door');

    var activeRaf = null;
    var codingEventTimers = [];

    function scheduleCodingTimer(fn, ms) {
      var id = window.setTimeout(fn, ms);
      codingEventTimers.push(id);
      return id;
    }

    function cancelCodingEvents() {
      for (var i = 0; i < codingEventTimers.length; i += 1) {
        window.clearTimeout(codingEventTimers[i]);
      }
      codingEventTimers = [];
      setVisible(deskMugEl, true);
      setVisible(typingArmsEl, true);
      setVisible(coderSipEl, false);
      if (wcDoorEl) wcDoorEl.classList.remove('is-open');
    }

    function scheduleCodingEvents() {
      cancelCodingEvents();

      /* 1. Drink coffee ONLY at 20s (~3.2s sip) */
      scheduleCodingTimer(function () {
        if (machine.getState() !== STATES.CODING) return;
        setVisible(deskMugEl, false);
        setVisible(typingArmsEl, false);
        setVisible(coderSipEl, true);

        scheduleCodingTimer(function () {
          setVisible(coderSipEl, false);
          setVisible(deskMugEl, true);
          setVisible(typingArmsEl, true);
        }, 3200);
      }, 20000);

      /* 2. Walk to WC door at 37s, stay inside 4s, then return to desk */
      scheduleCodingTimer(function () {
        if (machine.getState() !== STATES.CODING) return;
        setVisible(coderEl, false);
        setVisible(screenActiveEl, false);
        setVisible(screenIdleEl, true);
        setVisible(leftWalkerEl, true);
        animateWalker(leftWalkerEl, 114, 172, 1, 900);

        scheduleCodingTimer(function () {
          if (machine.getState() !== STATES.CODING) return;
          if (wcDoorEl) wcDoorEl.classList.add('is-open');

          scheduleCodingTimer(function () {
            if (machine.getState() !== STATES.CODING) return;
            setVisible(leftWalkerEl, false);
            if (wcDoorEl) wcDoorEl.classList.remove('is-open');

            /* Stay inside WC for 4 seconds */
            scheduleCodingTimer(function () {
              if (machine.getState() !== STATES.CODING) return;
              if (wcDoorEl) wcDoorEl.classList.add('is-open');
              setVisible(leftWalkerEl, true);
              animateWalker(leftWalkerEl, 172, 114, -1, 900);

              scheduleCodingTimer(function () {
                if (wcDoorEl) wcDoorEl.classList.remove('is-open');
              }, 350);

              scheduleCodingTimer(function () {
                if (machine.getState() !== STATES.CODING) return;
                setVisible(leftWalkerEl, false);
                setVisible(coderEl, true);
                setVisible(screenActiveEl, true);
                setVisible(screenIdleEl, false);
              }, 920);
            }, 4000);
          }, 260);
        }, 880);
      }, 37000);
    }

    function cancelWalkAnim() {
      if (activeRaf !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(activeRaf);
        activeRaf = null;
      }
    }

    function setWalkerTransform(el, x, dir) {
      if (!el) return;
      el.setAttribute('transform', 'translate(' + x.toFixed(1) + ', 0) scale(' + dir + ', 1)');
    }

    function animateWalker(el, fromX, toX, dir, durationMs) {
      cancelWalkAnim();
      if (!el) return;
      if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function' || durationMs <= 0) {
        setWalkerTransform(el, (fromX + toX) / 2, dir);
        return;
      }

      var startTs = null;
      setWalkerTransform(el, fromX, dir);

      function step(ts) {
        if (startTs === null) startTs = ts;
        var t = Math.min(1, (ts - startTs) / durationMs);
        /* Smooth ease-in-out slightly so start/stop feels natural */
        var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var x = fromX + (toX - fromX) * eased;
        setWalkerTransform(el, x, dir);
        if (t < 1) {
          activeRaf = requestAnimationFrame(step);
        } else {
          activeRaf = null;
        }
      }

      activeRaf = requestAnimationFrame(step);
    }

    function updateButtonAffordance(state) {
      if (state === STATES.CODING) {
        rightBtn.classList.add('is-clickable');
        rightBtn.setAttribute('title', 'Click bed to take a nap');
        rightBtn.setAttribute('aria-label', 'Click bed to take a nap');

        leftBtn.classList.remove('is-clickable');
        leftBtn.setAttribute('title', 'Coding at desk');
        leftBtn.setAttribute('aria-label', 'Coding at desk');
      } else if (state === STATES.SLEEPING) {
        leftBtn.classList.add('is-clickable');
        leftBtn.setAttribute('title', 'Click desk to wake up & code');
        leftBtn.setAttribute('aria-label', 'Click desk to wake up & code');

        rightBtn.classList.remove('is-clickable');
        rightBtn.setAttribute('title', 'Dreaming about AI safety');
        rightBtn.setAttribute('aria-label', 'Dreaming about AI safety');
      } else {
        leftBtn.classList.remove('is-clickable');
        rightBtn.classList.remove('is-clickable');
        leftBtn.setAttribute('title', 'Walking...');
        leftBtn.setAttribute('aria-label', 'Walking...');
        rightBtn.setAttribute('title', 'Walking...');
        rightBtn.setAttribute('aria-label', 'Walking...');
      }
    }

    var machine = createStateMachine({
      onChange: function (evt) {
        var vis = evt.visibility;
        container.dataset.state = evt.state;
        container.dataset.phase = evt.phase;

        cancelCodingEvents();

        setVisible(coderEl, vis.coder);
        setVisible(leftWalkerEl, vis.leftWalker);
        setVisible(rightWalkerEl, vis.rightWalker);
        setVisible(sleeperEl, vis.sleeper);
        setVisible(dreamEl, vis.dreamBubble);
        setVisible(screenActiveEl, vis.screenActive);
        setVisible(screenIdleEl, !vis.screenActive);
        setVisible(emptyBlanketEl, vis.emptyBedOverlay);

        updateButtonAffordance(evt.state);

        if (evt.meta && evt.meta.side === 'left') {
          animateWalker(leftWalkerEl, evt.meta.fromX, evt.meta.toX, evt.meta.dir, evt.meta.durationMs);
        } else if (evt.meta && evt.meta.side === 'right') {
          animateWalker(rightWalkerEl, evt.meta.fromX, evt.meta.toX, evt.meta.dir, evt.meta.durationMs);
        } else {
          cancelWalkAnim();
        }

        if (evt.state === STATES.CODING) {
          scheduleCodingEvents();
        }
      }
    });

    rightBtn.addEventListener('click', function () {
      machine.triggerSleep();
    });

    leftBtn.addEventListener('click', function () {
      machine.triggerCode();
    });

    function updateLayout() {
      var rect = pageMain.getBoundingClientRect();
      var vw = window.innerWidth || document.documentElement.clientWidth || 0;
      var leftMarginWidth = Math.floor(rect.left);
      var rightMarginWidth = Math.floor(vw - rect.right);

      if (leftMarginWidth < MIN_MARGIN_WIDTH || rightMarginWidth < MIN_MARGIN_WIDTH) {
        container.hidden = true;
        container.style.display = 'none';
        return;
      }

      var leftW = Math.max(0, Math.floor(rect.left - CONTENT_GAP));
      var rightLeft = Math.ceil(rect.right + CONTENT_GAP);
      var rightW = Math.max(0, Math.floor(vw - rect.right - CONTENT_GAP));

      leftSide.style.left = '0px';
      leftSide.style.width = leftW + 'px';

      rightSide.style.left = rightLeft + 'px';
      rightSide.style.width = rightW + 'px';

      container.hidden = false;
      container.style.display = '';
    }

    var resizeRaf = null;
    function scheduleLayout() {
      if (resizeRaf !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(resizeRaf);
      }
      if (typeof requestAnimationFrame === 'function') {
        resizeRaf = requestAnimationFrame(function () {
          resizeRaf = null;
          updateLayout();
        });
      } else {
        updateLayout();
      }
    }

    window.addEventListener('resize', scheduleLayout, { passive: true });
    window.addEventListener('orientationchange', scheduleLayout, { passive: true });

    if (typeof ResizeObserver === 'function') {
      var ro = new ResizeObserver(scheduleLayout);
      ro.observe(pageMain);
    }

    updateLayout();
    machine.start();

    return {
      machine: machine,
      updateLayout: updateLayout
    };
  }

  return {
    MIN_MARGIN_WIDTH: MIN_MARGIN_WIDTH,
    STATES: STATES,
    PHASES: PHASES,
    TIMINGS: TIMINGS,
    WALK_COORDS: WALK_COORDS,
    isResearchMarginPage: isResearchMarginPage,
    getVisibility: getVisibility,
    countVisibleHumans: countVisibleHumans,
    createStateMachine: createStateMachine,
    init: init
  };
});
