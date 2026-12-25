(() => {
  const STORAGE_KEY = 'milesqli-theme';
  const htmlEl = document.documentElement;

  /* ---------- 1. Light / Dark Theme Toggle ---------- */
  const themeBtn = document.getElementById('theme-toggle');

  function currentTheme() {
    return htmlEl.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    htmlEl.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (_) {}
    }
    if (themeBtn) {
      const isDark = theme === 'dark';
      themeBtn.textContent = isDark ? 'Light' : 'Dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  applyTheme(currentTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------- 1b. Site-Wide Animations Toggle ---------- */
  const ANIM_STORAGE_KEY = 'milesqli-animations-v2';
  const animBtn = document.getElementById('anim-toggle');

  function currentAnimations() {
    return htmlEl.dataset.animations === 'on' ? 'on' : 'off';
  }

  function applyAnimations(mode, persist) {
    const enabled = mode !== 'off';
    htmlEl.dataset.animations = enabled ? 'on' : 'off';
    if (persist) {
      try {
        localStorage.setItem(ANIM_STORAGE_KEY, enabled ? 'on' : 'off');
      } catch (_) {}
    }
    if (animBtn) {
      animBtn.textContent = enabled ? 'Anim: On' : 'Anim: Off';
      animBtn.setAttribute('aria-pressed', String(enabled));
      animBtn.setAttribute('aria-label', enabled ? 'Turn animations off' : 'Turn animations on');
    }
    try {
      window.dispatchEvent(new CustomEvent('milesqli:animations-change', { detail: { enabled } }));
    } catch (_) {}
  }

  applyAnimations(currentAnimations(), false);

  if (animBtn) {
    animBtn.addEventListener('click', () => {
      applyAnimations(currentAnimations() === 'on' ? 'off' : 'on', true);
    });
  }

  /* ---------- 2. Inline [summary] & [cite] Publication Drawers ---------- */
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-drawer-toggle]');
    if (!toggle) return;

    const row = toggle.closest('.editorial-row');
    if (!row) return;

    const mode = toggle.dataset.drawerToggle;
    const targetDrawer = row.querySelector(`[data-drawer="${mode}"]`);
    if (!targetDrawer) return;

    const willOpen = targetDrawer.hidden;

    row.querySelectorAll('[data-drawer]').forEach((el) => {
      el.hidden = true;
    });
    row.querySelectorAll('[data-drawer-toggle]').forEach((btn) => {
      const m = btn.dataset.drawerToggle;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = m === 'summary' ? '[summary]' : '[cite]';
    });

    if (willOpen) {
      targetDrawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.textContent = mode === 'summary' ? '[hide summary]' : '[hide cite]';
    }
  });

  /* ---------- 3. Publications Page Filter, Sort & Live Search ---------- */
  const pubList = document.getElementById('pub-list');
  if (pubList) {
    let activeFilter = 'All';
    let activeSort = 'rank';
    let searchQuery = '';

    const rows = Array.from(pubList.querySelectorAll('.editorial-row'));
    const totalCount = rows.length;
    const countEl = document.getElementById('pub-count');
    const emptyEl = document.getElementById('pub-empty');
    const searchInput = document.getElementById('pub-search');
    const filterButtons = Array.from(document.querySelectorAll('[data-pub-filter]'));
    const sortButtons = Array.from(document.querySelectorAll('[data-pub-sort]'));

    function updatePublications() {
      const q = searchQuery.trim().toLowerCase();

      const sorted = rows.slice().sort((a, b) => {
        if (activeSort === 'date') {
          const cmp = String(b.dataset.date || '').localeCompare(String(a.dataset.date || ''));
          if (cmp !== 0) return cmp;
        }
        return (Number(a.dataset.rank) || 999) - (Number(b.dataset.rank) || 999);
      });

      let visible = 0;
      const frag = document.createDocumentFragment();
      sorted.forEach((row) => {
        const catOk = activeFilter === 'All' || row.dataset.category === activeFilter;
        const textOk = !q || (row.dataset.search || '').includes(q);
        const show = catOk && textOk;
        row.hidden = !show;
        if (show) visible += 1;
        frag.appendChild(row);
      });
      pubList.appendChild(frag);

      if (countEl) {
        countEl.textContent = `(${visible} of ${totalCount})`;
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.pubFilter;
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        updatePublications();
      });
    });

    sortButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSort = btn.dataset.pubSort;
        sortButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        updatePublications();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        updatePublications();
      });
    }
  }

  /* ---------- 4. Photo Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-lightbox-src]');
    if (!card) return;
    openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches('[data-lightbox-src]')) {
      e.preventDefault();
      openLightbox(e.target.dataset.lightboxSrc, e.target.dataset.lightboxCaption);
      return;
    }

    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }

    const tag = e.target ? e.target.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'd' || e.key === 'D') {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------- 5. Ambient Margin Atmosphere (/relax/ & /portfolio/) ---------- */
  const path = window.location.pathname;
  const ambientScene = path.startsWith('/relax')
    ? 'relax'
    : path.startsWith('/portfolio')
      ? 'photography'
      : '';

  if (ambientScene) {
    document.body.classList.add('has-ambient');

    const layer = document.createElement('div');
    layer.className = 'ambient-layer';
    layer.dataset.ambientScene = ambientScene;
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML =
      '<div class="ambient-wash">' +
      '<div class="ambient-orb ambient-orb--1"></div>' +
      '<div class="ambient-orb ambient-orb--2"></div>' +
      '<div class="ambient-orb ambient-orb--3"></div>' +
      '<div class="ambient-orb ambient-orb--4"></div>' +
      '</div>' +
      '<canvas class="ambient-canvas"></canvas>';
    document.body.prepend(layer);
    requestAnimationFrame(() => {
      layer.classList.add('is-ready');
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('/') || href.startsWith('//')) return;
      if (href.startsWith('/relax') || href.startsWith('/portfolio')) return;

      const supportsCrossDocVT =
        typeof CSS !== 'undefined' &&
        CSS.supports &&
        CSS.supports('view-transition-name: test') &&
        'onpageswap' in window;
      if (!supportsCrossDocVT) {
        e.preventDefault();
        layer.classList.add('is-exiting');
        setTimeout(() => {
          window.location.href = link.href;
        }, 320);
      }
    });

    const canvas = layer.querySelector('.ambient-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (ctx && !reducedMotion) {
      let width = 0;
      let height = 0;
      let particles = [];

      const marginX = (side) => {
        const marginW = Math.max(120, (width - 1050) / 2);
        return side === 0 ? Math.random() * (marginW + 40) : width - Math.random() * (marginW + 40);
      };

      const initParticles = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from({ length: 44 }, (_, i) => {
          const side = i % 2;
          return {
            side,
            x: marginX(side),
            y: Math.random() * height,
            r: 1.4 + Math.random() * 2.8,
            vx: (Math.random() - 0.5) * 0.22,
            vy: -0.12 - Math.random() * 0.26,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.22 + Math.random() * 0.34,
            warm: i % 3 === 0,
          };
        });
      };

      initParticles();
      window.addEventListener('resize', initParticles);

      let rafId = 0;
      const tick = (ts) => {
        rafId = requestAnimationFrame(tick);
        if (width <= 960) {
          ctx.clearRect(0, 0, width, height);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        const isDark = htmlEl.dataset.theme === 'dark';
        const primaryRgb =
          ambientScene === 'relax'
            ? isDark ? '125, 211, 252' : '28, 117, 180'
            : isDark ? '45, 212, 191' : '42, 161, 152';
        const warmRgb =
          ambientScene === 'relax'
            ? isDark ? '253, 224, 155' : '196, 148, 58'
            : isDark ? '245, 180, 120' : '196, 116, 56';

        for (const p of particles) {
          p.x += p.vx + Math.sin(ts * 0.0007 + p.phase) * 0.12;
          p.y += p.vy;
          if (p.y < -20) {
            p.y = height + 16;
            p.x = marginX(p.side);
          }
          const pulse = 0.65 + 0.35 * Math.sin(ts * 0.0014 + p.phase);
          const a = p.alpha * pulse * 0.9;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.warm ? warmRgb : primaryRgb}, ${a.toFixed(3)})`;
          ctx.fill();
        }
      };

      rafId = requestAnimationFrame(tick);
      window.addEventListener('pagehide', () => cancelAnimationFrame(rafId));
    }
  }

  /* ---------- 6. Hero Avatar Wink (2s every 60s) ---------- */
  const avatarImg = document.querySelector('img.hero-editorial__avatar[data-wink-src]');
  if (avatarImg) {
    const normalSrc = avatarImg.getAttribute('src');
    const winkSrc = avatarImg.getAttribute('data-wink-src');
    if (normalSrc && winkSrc) {
      const preload = new Image();
      preload.src = winkSrc;

      let winkRestoreTimer = null;
      const reducedMotion = () =>
        Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

      const endWink = () => {
        if (winkRestoreTimer !== null) {
          clearTimeout(winkRestoreTimer);
          winkRestoreTimer = null;
        }
        if (avatarImg.getAttribute('src') !== normalSrc) {
          avatarImg.setAttribute('src', normalSrc);
        }
      };

      const triggerWink = () => {
        if (currentAnimations() === 'off' || reducedMotion() || document.visibilityState === 'hidden') {
          return;
        }
        avatarImg.setAttribute('src', winkSrc);
        if (winkRestoreTimer !== null) clearTimeout(winkRestoreTimer);
        winkRestoreTimer = setTimeout(endWink, 1000);
      };

      const winkInterval = setInterval(triggerWink, 60000);

      window.addEventListener('milesqli:animations-change', (evt) => {
        if (evt && evt.detail && !evt.detail.enabled) {
          endWink();
        }
      });
      window.addEventListener('pagehide', () => {
        clearInterval(winkInterval);
        endWink();
      });
    }
  }

  /* ---------- 7. Floating Bottom-Left MP3 Player (Quiet Tide) ---------- */
  const musicFloat = document.getElementById('music-float');
  const musicAudio = document.getElementById('site-bgm');
  const musicBtn = document.getElementById('music-toggle');
  const musicTimeEl = document.getElementById('music-time');
  const musicTrackEl = document.getElementById('music-progress');
  const musicFillEl = document.getElementById('music-progress-fill');

  if (musicFloat && musicAudio && musicBtn) {
    const MUSIC_COOKIE = 'milesqli_music_v1';
    const MUSIC_TIME_KEY = 'milesqli-music-time';
    const isRelaxPage = (window.location.pathname || '').startsWith('/relax');

    const readMusicCookie = () => {
      try {
        const parts = document.cookie ? document.cookie.split(';') : [];
        const prefix = MUSIC_COOKIE + '=';
        for (let i = 0; i < parts.length; i += 1) {
          const item = parts[i].trim();
          if (item.startsWith(prefix)) {
            return decodeURIComponent(item.slice(prefix.length));
          }
        }
      } catch (_) {}
      return null;
    };

    const writeMusicCookie = (val) => {
      try {
        document.cookie = `${MUSIC_COOKIE}=${encodeURIComponent(val)}; max-age=31536000; path=/; SameSite=Lax`;
      } catch (_) {}
    };

    const formatClock = (sec) => {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const updateUI = () => {
      const playing = !musicAudio.paused && !musicAudio.ended;
      musicFloat.classList.toggle('is-playing', playing);
      if (playing) musicFloat.classList.remove('is-prompt');
      musicBtn.setAttribute('aria-pressed', String(playing));
      musicBtn.setAttribute('aria-label', playing ? 'Pause Quiet Tide' : 'Play Quiet Tide');
      musicBtn.setAttribute('title', playing ? 'Pause Quiet Tide' : 'Play Quiet Tide');
      if (musicTimeEl) {
        musicTimeEl.textContent = formatClock(musicAudio.currentTime);
      }
      if (musicFillEl && Number.isFinite(musicAudio.duration) && musicAudio.duration > 0) {
        const pct = Math.min(100, Math.max(0, (musicAudio.currentTime / musicAudio.duration) * 100));
        musicFillEl.style.width = `${pct.toFixed(1)}%`;
        if (musicTrackEl) musicTrackEl.setAttribute('aria-valuenow', String(Math.round(pct)));
      }
    };

    const saveTimestamp = () => {
      try {
        if (Number.isFinite(musicAudio.currentTime) && musicAudio.currentTime > 0) {
          sessionStorage.setItem(MUSIC_TIME_KEY, String(musicAudio.currentTime));
        }
      } catch (_) {}
    };

    // Restore saved playback position across tab navigations
    const restoreTimestamp = () => {
      try {
        const savedTime = parseFloat(sessionStorage.getItem(MUSIC_TIME_KEY) || '0');
        if (Number.isFinite(savedTime) && savedTime > 0) {
          if (Number.isFinite(musicAudio.duration) && musicAudio.duration > 0) {
            musicAudio.currentTime = savedTime % musicAudio.duration;
          } else {
            musicAudio.currentTime = savedTime;
          }
        }
      } catch (_) {}
    };

    musicAudio.addEventListener('loadedmetadata', () => {
      restoreTimestamp();
      updateUI();
    });
    musicAudio.addEventListener('play', updateUI);
    musicAudio.addEventListener('pause', () => {
      saveTimestamp();
      updateUI();
    });
    musicAudio.addEventListener('timeupdate', () => {
      updateUI();
      saveTimestamp();
    });
    window.addEventListener('pagehide', saveTimestamp);

    const startPlayback = (persistOnSuccess) => {
      restoreTimestamp();
      const promise = musicAudio.play();
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => {
            if (persistOnSuccess) writeMusicCookie('on');
            updateUI();
          })
          .catch(() => {
            // Browser blocked autoplay; gently highlight play button so 1 click starts it
            musicFloat.classList.add('is-prompt');
            updateUI();
          });
      }
    };

    musicBtn.addEventListener('click', () => {
      if (musicAudio.paused) {
        writeMusicCookie('on');
        startPlayback(true);
      } else {
        writeMusicCookie('off');
        musicAudio.pause();
      }
    });

    if (musicTrackEl) {
      musicTrackEl.addEventListener('click', (evt) => {
        if (!Number.isFinite(musicAudio.duration) || musicAudio.duration <= 0) return;
        const rect = musicTrackEl.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
        musicAudio.currentTime = ratio * musicAudio.duration;
        saveTimestamp();
        updateUI();
      });
    }

    // Option 1: silent by default; cookie remembers user's choice; /relax/ activates if unset
    const savedPref = readMusicCookie();
    if (savedPref === 'on') {
      startPlayback(false);
    } else if (savedPref === null && isRelaxPage) {
      startPlayback(true);
    } else {
      updateUI();
    }
  }
})();
