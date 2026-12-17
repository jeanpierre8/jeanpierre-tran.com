/* Only the ornament moves. Language, links and pressed state change immediately. */
;(() => {
  const picker = document.getElementById('language');
  if (!picker) return;
  picker.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 112 44" aria-hidden="true" focusable="false">
    <ellipse cx="28" cy="22" rx="23" ry="12.8" transform="rotate(-26 28 22)"/>
    <ellipse cx="84" cy="22" rx="23" ry="12.8" transform="rotate(-26 84 22)"/>
    <path class="orbit-tail" pathLength="100" stroke-dasharray="16 100" opacity="0"
      d="M48 11A23 12.8 -26 0 1 37 32C23 39 45 42 56 22C66 4 97 3 104 11"/>
    <g class="orbit-star">
      <circle r="4" fill="#6cf5ff" opacity=".22"/>
      <path d="M0 -5L1 -1 5 0 1 1 0 5-1 1-5 0-1-1Z" fill="#fff"/>
    </g>
  </svg>`);
  const trail = picker.querySelector('.orbit-tail');
  const star = picker.querySelector('.orbit-star');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const heading = document.querySelector('h1[data-fr][data-en]');
  const target = () => document.documentElement.lang === 'en' ? 1 : 0;
  let frame, titleEffect, position = target();

  function settle() {
    cancelAnimationFrame(frame);
    position = target();
    star.setAttribute('transform', position ? 'translate(104 11)' : 'translate(48 11)');
    trail.setAttribute('opacity', '0');
  }
  function stop() {
    titleEffect?.cancel();
    settle();
  }

  function change(event) {
    if (!event.detail?.interactive || reduced.matches || document.hidden || !trail.getTotalLength) {
      stop();
      return;
    }
    cancelAnimationFrame(frame);
    const from = position, to = target();
    const length = trail.getTotalLength(), start = performance.now();
    const duration = 580 * Math.abs(to - from);
    if (!duration) return settle();
    function draw(now) {
      const t = Math.max(0, (now - start) / duration);
      if (t >= 1) return settle();
      position = from + (to - from) * t;
      const point = trail.getPointAtLength(length * position);
      const pulse = Math.sin(Math.PI * t);
      star.setAttribute('transform', `translate(${point.x} ${point.y}) scale(${1 + .4 * pulse})`);
      trail.setAttribute('stroke-dashoffset', (to ? 16 : 0) - 100 * position);
      trail.setAttribute('opacity', .84 * pulse);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    titleEffect?.cancel();
    if (heading && heading.getBoundingClientRect().bottom > 0) {
      titleEffect = heading.animate?.([
        { opacity: .25, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {duration: 320, easing: 'ease-out'});
    }
  }

  settle();
  document.addEventListener('portfolio:languagechange', change);
  document.addEventListener('visibilitychange', stop);
  reduced.addEventListener?.('change', stop);
})();
