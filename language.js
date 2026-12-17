/* One locale for the URL, page content and inter-page links. */
(() => {
  const picker = document.getElementById('language');
  if (!picker) return;
  const choices = picker.querySelectorAll('button[data-lang]');
  const detail = document.body.classList.contains('detail-page');
  const nav = document.querySelector('nav');
  const links = document.querySelectorAll('a[data-page], a[data-home], a[data-journey], a[data-projects], a[data-detail-link]');

  // A history entry without ?lang keeps its initial language, even if another
  // tab or a later language switch changes the stored preference.
  let fallback = 'fr';
  try {
    if (localStorage.getItem('portfolio-language') === 'en') fallback = 'en';
  } catch {}
  function fromLocation() {
    const lang = new URLSearchParams(location.search).get('lang');
    return lang === 'en' || lang === 'fr' ? lang : fallback;
  }

  function render(lang, interactive = false) {
    const en = lang === 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem('portfolio-language', lang) } catch {}
    document.querySelectorAll('[data-fr][data-en]').forEach(el => { el.innerHTML = el.dataset[lang] });
    if (detail) document.title = en ? document.body.dataset.titleEn : document.body.dataset.titleFr;
    picker.setAttribute('aria-label', en ? 'Language' : 'Langue');
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice.dataset.lang === lang));
    }
    nav.setAttribute('aria-label', detail
      ? (en ? 'Page navigation' : 'Navigation des pages')
      : (en ? 'Main navigation' : 'Navigation principale'));
    for (const link of links) {
      const path = link.getAttribute('href').split(/[?#]/)[0];
      const params = new URLSearchParams(link.search);
      params.set('lang', lang);
      link.href = path + '?' + params + link.hash;
    }
    document.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { interactive } }));
  }
  function restore() {
    const lang = fromLocation();
    if (lang !== document.documentElement.lang) render(lang);
  }
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      const lang = choice.dataset.lang;
      if (lang === document.documentElement.lang) return;
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      try { history.replaceState(history.state, '', url) } catch {}
      render(lang, true);
    });
  }
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  render(fromLocation());
})();
