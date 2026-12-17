/* One locale for the URL, page content and inter-page links. */
(() => {
  const button = document.getElementById('language');
  if (!button) return;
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

  function render(lang) {
    const en = lang === 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem('portfolio-language', lang) } catch {}
    document.querySelectorAll('[data-fr][data-en]').forEach(el => { el.innerHTML = el.dataset[lang] });
    if (detail) document.title = en ? document.body.dataset.titleEn : document.body.dataset.titleFr;
    button.innerHTML = en ? 'EN <span>/ FR</span>' : 'FR <span>/ EN</span>';
    button.setAttribute('aria-label', en ? 'EN / FR — Passer en français' : 'FR / EN — Switch to English');
    nav.setAttribute('aria-label', detail
      ? (en ? 'Page navigation' : 'Navigation des pages')
      : (en ? 'Main navigation' : 'Navigation principale'));
    for (const link of links) {
      const path = link.getAttribute('href').split(/[?#]/)[0];
      const params = new URLSearchParams(link.search);
      params.set('lang', lang);
      link.href = path + '?' + params + link.hash;
    }
    document.dispatchEvent(new Event('portfolio:languagechange'));
  }
  function restore() {
    const lang = fromLocation();
    if (lang !== document.documentElement.lang) render(lang);
  }
  button.addEventListener('click', () => {
    const lang = document.documentElement.lang === 'en' ? 'fr' : 'en';
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    try { history.replaceState(history.state, '', url) } catch {}
    render(lang);
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  render(fromLocation());
})();
