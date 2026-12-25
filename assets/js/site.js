(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Header shrinks slightly once you scroll
  var header = document.querySelector('.site-header');

  // Background images drift at 30% of scroll speed, as on the original site
  var layers = [].slice.call(document.querySelectorAll('.parallax'));
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function update() {
    var vh = window.innerHeight;
    header.classList.toggle('shrunk', window.scrollY > 60);
    layers.forEach(function (wrap) {
      var r = wrap.getBoundingClientRect(), el = wrap.firstElementChild;
      if (still) { el.style.height = '100%'; return; }
      el.style.height = (r.height + vh * 0.3) + 'px';
      el.style.transform = 'translate3d(0,' + ((vh - r.top) * 0.3) + 'px,0)';
    });
    queued = false;
  }
  var queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  document.querySelectorAll('details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      // One panel open at a time
      if (d.open) d.parentNode.querySelectorAll('details[open]').forEach(function (o) { if (o !== d) o.open = false; });
      queue();
    });
  });
  update();
})();
