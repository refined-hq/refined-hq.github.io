/* Refined HQ — progressive reveal + outbound click event (no cookies, ~0.8KB) */
(function () {
  var cards = document.querySelectorAll('.card');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !('IntersectionObserver' in window)) {
    for (var i = 0; i < cards.length; i++) cards[i].classList.add('reveal');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('reveal');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    cards.forEach(function (c) { io.observe(c); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[data-card]') : null;
    if (!a) return;
    try {
      window.dispatchEvent(new CustomEvent('refined:outbound', {
        detail: { card: a.getAttribute('data-card'), href: a.href }
      }));
    } catch (e) {}
  });
})();
