(() => {
  const repositories = document.querySelectorAll('a.academic-link');
  if (!repositories.length) return;
  function labelRepositories() {
    repositories.forEach(link => {
      const title = link.closest('.academic-card, .project-grid')?.querySelector('h3, .project-card-top [data-fr]');
      if (title) link.setAttribute('aria-label', link.textContent.replace(/\s*↗$/, '') + ' — ' + title.textContent.trim());
    });
  }
  document.addEventListener('portfolio:languagechange', labelRepositories);
  labelRepositories();
})();
