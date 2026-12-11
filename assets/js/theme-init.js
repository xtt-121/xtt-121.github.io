/* Run before rendering to avoid a theme flash. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  let saved;
  try { saved = localStorage.getItem('academic-site-theme'); } catch (_) {}
  root.dataset.theme = ['light', 'dark'].includes(saved) ? saved :
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
