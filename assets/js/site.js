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
})();
