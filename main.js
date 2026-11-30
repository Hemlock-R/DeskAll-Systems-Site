/* DeskAll Systems: network switch, live countdown and mobile menu. */
(function () {
  var b = document.body;
  var sw = document.getElementById('net');

  if (sw) {
    var st = document.getElementById('netState');
    var ph = document.getElementById('phoneState');

    sw.addEventListener('click', function () {
      var off = b.dataset.net !== 'off';
      b.dataset.net = off ? 'off' : 'on';
      sw.setAttribute('aria-checked', String(!off));
      st.textContent = off ? 'Network: off' : 'Network: on';
      ph.textContent = off ? 'No signal' : 'Online';
    });
  }

  var c = document.getElementById('clock');

  if (c) {
    var span = (2 * 3600 + 14 * 60 + 9) * 1000;
    var end = Date.now() + span;
    var p = function (n) {
      return (n < 10 ? '0' : '') + n;
    };
    var tick = function () {
      var left = end - Date.now();
      if (left <= 0) {
        end = Date.now() + span;
        left = span;
      }

      var t = Math.floor(left / 1000);
      c.textContent =
        p(Math.floor(t / 3600)) +
        'h ' +
        p(Math.floor((t % 3600) / 60)) +
        'm ' +
        p(t % 60) +
        's';
    };
    tick();
    setInterval(tick, 1000);
  }

  var m = document.getElementById('menuBtn');
  var n = document.getElementById('nav');

  if (m) {
    m.addEventListener('click', function () {
      m.setAttribute('aria-expanded', String(n.classList.toggle('open')));
    });
  }

  var revealTargets = document.querySelectorAll('main > section, main.doc');

  if (
    revealTargets.length &&
    'IntersectionObserver' in window &&
    window.matchMedia &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach(function (target) {
      target.setAttribute('data-reveal', '');
      revealObserver.observe(target);
    });

    document.documentElement.classList.add('motion-ready');
  }
})();
