(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;

  // Expose the scroll position to CSS as --scroll. Everything else is CSS.
  function update() {
    ticking = false;
    root.style.setProperty('--scroll', (reduceMotion.matches ? 0 : window.scrollY) + 'px');
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  // Offset elements that start below the fold so their transform is zero
  // when they first scroll into view.
  function measure() {
    var scroll = window.scrollY;
    document.querySelectorAll('[class*="par-"]').forEach(function (el) {
      el.style.removeProperty('--top-position');
      el.style.transform = 'none'; // measure the untransformed position
      var top = el.getBoundingClientRect().top + scroll;
      el.style.removeProperty('transform');
      if (top > window.innerHeight) {
        el.style.setProperty('--top-position', top - window.innerHeight + 'px');
      }
    });
    update();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  reduceMotion.addEventListener('change', update);
})();
