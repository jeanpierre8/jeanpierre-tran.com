// Exécute les fichiers distribués, sans requête réseau. La mise en page est
// contrôlée séparément dans un navigateur (voir MAINTENANCE.md).
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { once } = require('node:events');
const { JSDOM } = require('jsdom');

const read = path => readFileSync(join(__dirname, '..', path.split(/[?#]/)[0]), 'utf8');
function openPage(t, path, width = 360) {
  const dom = new JSDOM(read(path), {
    url: 'https://www.jeanpierre-tran.com/' + path,
    runScripts: 'outside-only',
    pretendToBeVisual: true
  });
  const w = dom.window, d = w.document;
  t.after(() => w.close());
  w.innerWidth = width;
  w.innerHeight = width > 800 ? 390 : 694;
  w.matchMedia = query => ({
    matches: query.includes('max-width: 800px') && width <= 800,
    addEventListener() {}, removeEventListener() {}
  });
  w.requestAnimationFrame = () => 1;
  w.HTMLCanvasElement.prototype.getContext = () => null;
  w.Element.prototype.scrollIntoView = () => {};
  w.Element.prototype.animate = () => ({ cancel() {}, pause() {}, play() {} });
  w.ResizeObserver = w.IntersectionObserver = class { observe() {} };
  for (const script of d.querySelectorAll('script[src]')) {
    w.eval(read(script.getAttribute('src')));
  }
  return { w, d, $: query => d.querySelector(query) };
}

test('La transition de page laisse passer les appuis dès son début', () => {
  for (const name of ['detail', 'media', 'home']) {
    const css = read('assets/' + name + '.css');
    // Chrome can target the root of a captured page even with pointer-events:none.
    assert.ok(!/@view-transition\s*\{[^}]*navigation:\s*auto/.test(css), name);
    assert.ok(/main\s*\{\s*animation:\s*voy-enter/.test(css), name);
  }
});

test('Le logo ferme le menu et rétablit le bouton', t => {
  const { $ } = openPage(t, 'index.html#parcours');
  const toggle = $('.mobile-menu-toggle'), menu = $('#mobile-site-menu');
  toggle.click();
  assert.equal(menu.hidden, false);
  $('.nav .logo-mark').click();
  assert.equal(menu.hidden, true);
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
});

test('Précédent et Suivant restaurent langue, titre et liens', { timeout: 5000 }, async t => {
  const { w, d, $ } = openPage(t, 'index.html');
  $('#language').click();
  const changed = once(w, 'hashchange');
  w.location.hash = 'parcours';
  await changed;
  $('#language').click();
  for (const [direction, language] of [['back', 'en'], ['forward', 'fr']]) {
    const restored = once(w, 'popstate');
    w.history[direction]();
    await restored;
    assert.equal(d.documentElement.lang, language);
    assert.equal(d.title, $('title').dataset[language]);
    assert.equal($('.timeline-detail-link').search, '?lang=' + language);
    assert.equal($('.station-rig').getAttribute('aria-label'), language === 'en'
      ? 'Space station rotation' : 'Rotation de la station spatiale');
  }
});

for (const language of ['fr','en']) {
  test('Les liens conservent la langue de leur onglet · ' + language.toUpperCase(), t => {
    for (const page of ['index', 'projet', 'experience', 'media-indexer']) {
      const { w, d } = openPage(t, page + '.html?lang=' + language);
      w.localStorage.setItem('portfolio-language', language === 'fr' ? 'en' : 'fr');
      const links = d.querySelectorAll('a[href*=".html"]');
      assert.ok(links.length);
      for (const link of links) assert.equal(link.search, '?lang=' + language);
    }
  });

  test('La recherche tient compte des notes effacées · ' + language.toUpperCase(), t => {
    const { w, d, $ } = openPage(t, 'media-indexer.html?lang=' + language);
    function input(el, text) {
      el.value = text;
      el.dispatchEvent(new w.Event('input', { bubbles: true }));
    }
    const search = $('#mi-search');
    for (const value of ['testnote42', '']) {
      $('.mi-file[data-id="note"]').click();
      input($('.mi-note'), value);
      $('.mi-detail-close').click();
      if (value) {
        input(search, value);
        assert.equal(d.querySelectorAll('.mi-file').length, 1);
      }
    }
    assert.equal(d.querySelectorAll('.mi-file').length, 0);
    assert.equal(d.activeElement, search);
  });
}

for (const width of [360, 844]) {
  test('Premier appui sans charger le panorama à ' + width + ' px', t => {
    const { w, d, $ } = openPage(t, 'index.html#expertise', width);
    assert.match(read($('link[href^="assets/home.css"]').getAttribute('href')), /@keyframes star-to-card/);
    const card = $('.wave-art').closest('article'), path = $('.wave-art path');
    card.getBoundingClientRect = () => new w.DOMRect(width - 265, 85, 240, 280);
    function pointer(type) {
      path.dispatchEvent(new w.PointerEvent(type, {
        pointerType: 'touch', pointerId: 1, clientX: width - 150, clientY: 165, bubbles: true
      }));
    }
    pointer('pointerdown');
    pointer('pointercancel');
    assert.equal($('.star-bridge'), null);
    pointer('pointerdown');
    pointer('pointerup');
    assert.equal(d.querySelectorAll('.star-bridge path').length, 3);
    assert.ok(card.querySelector('.signal-hit'));
  });
}
