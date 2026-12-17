(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  try {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: .08 });
    items.forEach(el => {
      observer.observe(el);
      const rect = el.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0) el.classList.add('reveal-pending');
    });
    document.addEventListener('focusin', event => {
      const el = event.target.closest?.('.reveal');
      if (el) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  } catch {
    items.forEach(el => {
      el.classList.add('visible');
      el.classList.remove('reveal-pending');
    });
  }
})();
