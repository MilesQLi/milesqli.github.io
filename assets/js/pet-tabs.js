(function () {
  'use strict';

  const tabs = Array.from(document.querySelectorAll('.pet-tabs [role="tab"]'));
  const key = 'milesqli_pet_view';

  function select(id) {
    for (const tab of tabs) {
      const active = tab.dataset.pet === id;
      tab.setAttribute('aria-selected', active);
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
    try { localStorage.setItem(key, id); } catch (_) {}
  }

  function restore() {
    let id = location.hash.slice(1);
    if (!id) {
      try { id = localStorage.getItem(key); } catch (_) {}
    }
    select(id === 'fish' ? 'fish' : 'cat');
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const hash = '#' + tab.dataset.pet;
      if (location.hash !== hash) history.pushState(null, '', hash);
      select(tab.dataset.pet);
    });
    tab.addEventListener('keydown', event => {
      const next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  });

  restore();
  if (!location.hash) history.replaceState(null, '', '#' + tabs.find(tab => !tab.tabIndex).dataset.pet);
  window.addEventListener('hashchange', restore);
})();
