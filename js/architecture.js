/* Node copy and reference patterns live in index.html, including the no-JS fallback. */
(() => {
  const explorer = document.querySelector('.architecture');
  if (!explorer) return;
  const tabs = [...explorer.querySelectorAll('[role="tab"]')];
  const panels = [...explorer.querySelectorAll('.cloud-panel')];
  const detail = explorer.querySelector('.node-detail');
  const motion = explorer.querySelector('.motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;

  function selectNode(node) {
    const panel = node.closest('.cloud-panel');
    panel.querySelectorAll('[data-node]').forEach(button => {
      button.setAttribute('aria-pressed', String(button === node));
    });
    panel.querySelectorAll('.cloud-connections path').forEach(path => {
      path.classList.toggle('is-selected', path.dataset.from === node.dataset.node || path.dataset.to === node.dataset.node);
    });
    detail.querySelector('h3').textContent = `${node.dataset.title} · ${node.querySelector('.node-tech').textContent}`;
    detail.querySelector('.detail-purpose').textContent = node.dataset.purpose;
    detail.querySelector('.detail-consideration').textContent = `Design consideration: ${node.dataset.consideration}`;
  }

  function selectCloud(tab, focus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    selectNode(panel.querySelector('[aria-pressed="true"]') || panel.querySelector('[data-node]'));
    if (focus) tab.focus();
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => selectCloud(tab));
    tab.addEventListener('keydown', event => {
      let index = tabs.indexOf(tab);
      if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') index = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault();
      selectCloud(tabs[index], true);
    });
  });
  panels.forEach(panel => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${panel.id.replace('cloud-', '')}`);
    panel.querySelectorAll('[data-node]').forEach(node => {
      node.disabled = false;
      node.addEventListener('click', () => selectNode(node));
    });
  });
  function updateMotion() {
    const paused = userPaused || reducedMotion.matches;
    explorer.classList.toggle('motion-paused', paused);
    motion.setAttribute('aria-pressed', String(paused));
    motion.disabled = reducedMotion.matches;
    motion.textContent = reducedMotion.matches ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion';
  }
  motion.addEventListener('click', () => { userPaused = !userPaused; updateMotion(); });
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
  selectCloud(tabs[0]);
  detail.hidden = false;
  explorer.querySelector('.architecture-controls').hidden = false;
  explorer.classList.add('architecture-ready');
})();
