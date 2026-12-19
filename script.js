// Keep private resource paths inert during reviews, even when originals exist.
const reviewMode = new URLSearchParams(window.location.search).get('review') === '1';
if (!reviewMode) {
  document.querySelectorAll('img[data-private-src]').forEach(image => {
    image.addEventListener('load', () => image.classList.add('is-loaded'));
    image.addEventListener('error', () => image.classList.remove('is-loaded'));
    image.src = image.dataset.privateSrc;
  });
  // Object embedding preserves the owner's SVG animation, including script-based exports.
  // Only assign the resource outside review mode; never fetch it during automated reviews.
  document.querySelectorAll('object[data-private-object-src]').forEach(visual => {
    visual.data = visual.dataset.privateObjectSrc;
  });
}

// A small scroll offset keeps the hero photograph moving more slowly than its text.
const hero = document.querySelector('.launch-hero');
const heroImage = hero?.querySelector('.launch-photo img');

if (hero && heroImage) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 650px)');
  let visible = true;
  let frame = null;

  function renderParallax() {
    frame = null;
    if (reducedMotion.matches) {
      heroImage.style.removeProperty('--parallax-y');
      hero.classList.remove('parallax-active');
      return;
    }
    if (!visible) return;
    const bounds = hero.getBoundingClientRect();
    const distance = Math.max(0, Math.min(-bounds.top, bounds.height));
    const limit = bounds.height * (mobile.matches ? 0.06 : 0.14);
    heroImage.style.setProperty('--parallax-y', `${Math.min(distance * 0.16, limit)}px`);
    hero.classList.add('parallax-active');
  }

  function requestParallax() {
    if (frame === null) frame = window.requestAnimationFrame(renderParallax);
  }

  window.addEventListener('scroll', () => {
    if (visible && !reducedMotion.matches) requestParallax();
  }, { passive: true });
  window.addEventListener('resize', requestParallax, { passive: true });
  window.addEventListener('pageshow', requestParallax);
  reducedMotion.addEventListener('change', requestParallax);
  mobile.addEventListener('change', requestParallax);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestParallax();
      else hero.classList.remove('parallax-active');
    });
    observer.observe(hero);
  }
  requestParallax();
}

// Reveal the four tool photos and portrait frames once, without moving the layout.
// Observe wrappers only; no image contents or private file metadata are accessed.
const fadeMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !fadeMotion.matches) {
  const targets = document.querySelectorAll('.tool-row .tool-photo, .team-person .portrait-frame');
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-pending');
      fadeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -100px 0px' });

  targets.forEach(target => {
    target.classList.add('scroll-fade', 'is-pending');
    fadeObserver.observe(target);
  });

  fadeMotion.addEventListener('change', event => {
    if (!event.matches) return;
    targets.forEach(target => target.classList.remove('is-pending'));
    fadeObserver.disconnect();
  });
}
