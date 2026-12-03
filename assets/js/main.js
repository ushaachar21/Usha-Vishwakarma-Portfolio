// Portfolio interactions: experience tabs (keyboard + #hash links) and open/close all.
// All content is in index.html, so the page still reads fully without JavaScript.
(() => {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));

  const select = (tab, focus) => {
    tabs.forEach((t, i) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      select(tab, false);
      history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
    });
    tab.addEventListener('keydown', e => {
      const n = tabs.length;
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n;
      if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = n - 1;
      if (j === null) return;
      e.preventDefault();
      select(tabs[j], true);
      history.replaceState(null, '', '#' + tabs[j].getAttribute('aria-controls'));
    });
  });

  // A link such as #exp-product opens that discipline directly.
  const fromHash = () => {
    const id = location.hash.slice(1);
    const tab = tabs.find(t => t.getAttribute('aria-controls') === id);
    if (tab) {
      select(tab, false);
      document.getElementById('experience').scrollIntoView();
    } else if (!tabs.some(t => t.getAttribute('aria-selected') === 'true' && !panels[tabs.indexOf(t)].hidden)) {
      select(tabs[0], false);
    }
  };
  select(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0], false);
  fromHash();
  window.addEventListener('hashchange', fromHash);

  document.querySelectorAll('[data-all]').forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.dataset.all === 'open';
      btn.closest('.panel').querySelectorAll('details').forEach(d => { d.open = open; });
    });
  });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
