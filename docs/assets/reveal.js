/* Xyra Streamer Hub — animasi reveal (classic script, tanpa sintaks modern).
   Hanya menyembunyikan elemen yang benar-benar masih di bawah layar, jadi
   tanpa JS, tanpa IntersectionObserver, atau dengan reduced-motion, semua
   konten tetap terlihat. Dipakai di halaman yang punya .cards atau .steps. */

(function () {
  'use strict';

  if (!('IntersectionObserver' in window)) return;

  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq && mq.matches) return;

  var targets = document.querySelectorAll('.cards, .steps');
  if (!targets.length) return;

  var vh = window.innerHeight || document.documentElement.clientHeight;
  var pending = [];
  var i;

  for (i = 0; i < targets.length; i += 1) {
    if (targets[i].getBoundingClientRect().top > vh) {
      targets[i].className += ' reveal-pending';
      pending.push(targets[i]);
    }
  }

  if (!pending.length) return;

  function cleanup(node) {
    setTimeout(function () {
      node.className = node.className.replace(' reveal-pending', '');
    }, 1000);
  }

  var observer = new IntersectionObserver(
    function (entries) {
      var k;
      for (k = 0; k < entries.length; k += 1) {
        if (entries[k].isIntersecting) {
          entries[k].target.className += ' is-in';
          observer.unobserve(entries[k].target);
          cleanup(entries[k].target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0 }
  );

  for (i = 0; i < pending.length; i += 1) {
    observer.observe(pending[i]);
  }
})();
