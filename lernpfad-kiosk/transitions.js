// Animate only the result surface. Filters remain immediately usable.
export function createResultsTransition(surface, motion) {
  let key;
  let revision = 0;
  let animations = [];
  let pendingPaint;

  function cancelAnimations() {
    animations.forEach(animation => animation.cancel());
    animations = [];
  }

  function clearStyles() {
    surface.style.removeProperty('height');
    surface.style.removeProperty('overflow');
    surface.style.removeProperty('opacity');
    surface.removeAttribute('aria-busy');
  }

  function finishImmediately() {
    revision += 1;
    cancelAnimations();
    if (pendingPaint) pendingPaint();
    pendingPaint = undefined;
    clearStyles();
  }

  motion.addEventListener('change', event => {
    if (event.matches) finishImmediately();
  });

  return async function update(nextKey, paint) {
    if (nextKey === key) return;
    const initial = key === undefined;
    key = nextKey;
    const current = ++revision;
    pendingPaint = paint;

    if (initial || motion.matches || typeof surface.animate !== 'function') {
      finishImmediately();
      return;
    }

    const height = surface.getBoundingClientRect().height;
    const opacity = getComputedStyle(surface).opacity;
    cancelAnimations();
    surface.setAttribute('aria-busy', 'true');
    surface.style.height = `${height}px`;
    surface.style.overflow = 'hidden';
    const fadeOut = surface.animate([{opacity}, {opacity:0}], {duration:110, easing:'ease-out', fill:'forwards'});
    animations = [fadeOut];
    await fadeOut.finished.catch(() => {});
    if (current !== revision) return;

    paint();
    pendingPaint = undefined;
    surface.style.height = 'auto';
    const nextHeight = surface.getBoundingClientRect().height;
    surface.style.height = `${height}px`;
    const resize = surface.animate([{height:`${height}px`}, {height:`${nextHeight}px`}], {duration:280, easing:'cubic-bezier(.22,.61,.36,1)', fill:'forwards'});
    const fadeIn = surface.animate([{opacity:0}, {opacity:1}], {duration:240, easing:'ease-out', fill:'forwards'});
    animations = [fadeOut, resize, fadeIn];
    await Promise.allSettled([resize.finished, fadeIn.finished]);
    if (current !== revision) return;
    cancelAnimations();
    clearStyles();
  };
}
