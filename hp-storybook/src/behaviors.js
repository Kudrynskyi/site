// Delegated behaviours for interactive components. Installed once (Storybook preview or any page).
let installed = false;

export function installBehaviors(root = document) {
  if (installed) return;
  installed = true;

  root.addEventListener('click', (e) => {
    // Accordion
    const acc = e.target.closest('[data-hp-accordion]');
    if (acc) {
      const open = acc.getAttribute('aria-expanded') !== 'true';
      acc.setAttribute('aria-expanded', String(open));
      const body = document.getElementById(acc.getAttribute('aria-controls'));
      if (body) body.hidden = !open;
      return;
    }
    // Generic expanded toggle (e.g. "Related links")
    const tog = e.target.closest('[data-hp-toggle-expanded]');
    if (tog) { tog.setAttribute('aria-expanded', String(tog.getAttribute('aria-expanded') !== 'true')); return; }

    // Filter chip
    const chip = e.target.closest('[data-hp-chip]');
    if (chip) { chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true')); return; }

    // Tabs
    const tab = e.target.closest('[data-hp-tabs] [role="tab"]');
    if (tab) { selectTab(tab); return; }

    // Quantity stepper
    const step = e.target.closest('[data-hp-stepper] [data-step]');
    if (step) {
      const wrap = step.closest('[data-hp-stepper]');
      const out = wrap.querySelector('output');
      const min = Number(wrap.dataset.min ?? 1);
      const max = Number(wrap.dataset.max ?? 99);
      const next = Math.min(max, Math.max(min, Number(out.textContent) + Number(step.dataset.step)));
      out.textContent = String(next);
      wrap.querySelector('[data-step="-1"]').disabled = next <= min;
      wrap.querySelector('[data-step="1"]').disabled = next >= max;
      return;
    }

    // Dismissible promo bar
    const dismiss = e.target.closest('[data-hp-dismiss]');
    if (dismiss) { dismiss.closest('[data-hp-promo]').hidden = true; return; }

    // Keep demo links from navigating the Storybook iframe
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  // Arrow-key navigation for tabs
  root.addEventListener('keydown', (e) => {
    const tab = e.target.closest?.('[data-hp-tabs] [role="tab"]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
    let i = tabs.indexOf(tab);
    if (e.key === 'ArrowRight') i = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') i = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') i = 0;
    if (e.key === 'End') i = tabs.length - 1;
    selectTab(tabs[i]);
    tabs[i].focus();
  });

  // Countdown timers (Replica / Store bar)
  setInterval(() => {
    document.querySelectorAll('[data-hp-countdown]').forEach((el) => {
      let left = Math.max(0, Number(el.dataset.hpCountdown) - 1);
      el.dataset.hpCountdown = String(left);
      const pad = (n) => String(n).padStart(2, '0');
      const h = Math.floor(left / 3600); left -= h * 3600;
      const m = Math.floor(left / 60); const s = left - m * 60;
      el.querySelector('[data-unit="h"]').textContent = pad(h);
      el.querySelector('[data-unit="m"]').textContent = pad(m);
      el.querySelector('[data-unit="s"]').textContent = pad(s);
    });
  }, 1000);
}

function selectTab(tab) {
  tab.parentElement.querySelectorAll('[role="tab"]').forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
}
