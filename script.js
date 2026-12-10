// Revela os elementos suavemente ao rolar a página
(function () {
  document.documentElement.classList.add('js');
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  els.forEach(function (el) { io.observe(el); });

  var hint = document.querySelector('.scroll-hint');
  if (hint) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) hint.classList.add('is-hidden');
      else if (window.scrollY < 20) hint.classList.remove('is-hidden');
    }, { passive: true });
  }
})();
