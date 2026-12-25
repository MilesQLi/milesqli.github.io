(function () {
  'use strict';

  const list = document.querySelector('.page-tabs');
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const key = list.dataset.storageKey;

  function select(id) {
    for (const tab of tabs) {
      const active = tab.dataset.view === id;
      tab.setAttribute('aria-selected', active);
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      panel.hidden = !active;
      const template = panel.querySelector(':scope > template');
      if (template) {
        const frame = panel.querySelector('iframe');
        if (active && !frame) panel.append(template.content.cloneNode(true));
        if (!active && frame) frame.remove();
      }
    }
    if (key) {
      try { localStorage.setItem(key, id); } catch (_) {}
    }
  }

  function restore() {
    let id = location.hash.slice(1);
    if (!id && key) {
      try { id = localStorage.getItem(key); } catch (_) {}
    }
    select(tabs.some(tab => tab.dataset.view === id) ? id : tabs[0].dataset.view);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const hash = '#' + tab.dataset.view;
      if (location.hash !== hash) history.pushState(null, '', hash);
      select(tab.dataset.view);
    });
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  });

  restore();
  if (!location.hash) history.replaceState(null, '', '#' + tabs.find(tab => !tab.tabIndex).dataset.view);
  window.addEventListener('hashchange', restore);
})();
