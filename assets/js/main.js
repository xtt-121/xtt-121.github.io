(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let manual = false;
  try { manual = ['light','dark'].includes(localStorage.getItem('academic-site-theme')); } catch (_) {}
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? '切换浅色主题' : '切换深色主题');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101722' : '#fbfcfe';
  }
  applyTheme(root.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));
  themeButton.addEventListener('click', () => {
    manual = true;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('academic-site-theme', next); } catch (_) {}
  });
  systemTheme.addEventListener?.('change', event => { if (!manual) applyTheme(event.matches ? 'dark' : 'light'); });
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
  function closeMenu(focus = false) {
    nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','打开导航'); if (focus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    if (open) navLinks[0]?.focus();
  });
  navLinks.forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  window.matchMedia('(max-width: 960px)').addEventListener?.('change', () => closeMenu());
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const items = Array.from(document.querySelectorAll('.publication-item[data-category]'));
  const status = document.getElementById('filter-status');
  function filterPapers(filter) {
    let count = 0;
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
    });
    items.forEach(item => { item.hidden = filter !== 'all' && item.dataset.category !== filter; if (!item.hidden) count++; });
    status.textContent = count ? `当前显示 ${count} 条` : '该分类暂无条目';
  }
  filterButtons.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
  filterPapers('all');
  // Reset the filter for a deep link to a hidden paper, before native anchor scrolling.
  function revealPaper(hash) {
    const item = items.find(p => `#${p.id}` === hash);
    if (item?.hidden) filterPapers('all');
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]'); if (link) revealPaper(link.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => { revealPaper(location.hash); if (items.some(p => `#${p.id}` === location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView(); });
  revealPaper(location.hash);
  // Determine one current section, including short sections and the bottom of the page.
  const sections = navLinks.map(link => ({link,section:document.getElementById(link.hash.slice(1))})).filter(x => x.section);
  let scheduled = false;
  function updateNav() {
    scheduled = false;
    const top = document.querySelector('.site-header').getBoundingClientRect().height + 35;
    let current = null;
    for (const item of sections) if (item.section.getBoundingClientRect().top <= top) current = item;
    if (window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
    sections.forEach(item => {
      const active = item === current;
      item.link.classList.toggle('is-current',active);
      if (active) item.link.setAttribute('aria-current','location'); else item.link.removeAttribute('aria-current');
    });
  }
  function scheduleNav() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateNav); } }
  window.addEventListener('scroll', scheduleNav, {passive:true}); window.addEventListener('resize', scheduleNav); window.addEventListener('load',scheduleNav);
  updateNav();
  document.getElementById('current-year').textContent = new Date().getFullYear();
})();
