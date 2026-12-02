/* Yougram UI behavior: скрытие шапки и нижней навигации при прокрутке.
   Только классы на <body>, DOM приложения не трогает. */
(function () {
  'use strict';

  var HIDE_THRESHOLD = 12;   // накопленный путь вниз/вверх для переключения
  var SCROLLED = 8;          // порог «страница прокручена»

  var lastY = window.scrollY || 0;
  var accumulated = 0;
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY || 0;

    document.body.classList.toggle('yg-scrolled', y > SCROLLED);

    var delta = y - lastY;
    if (delta !== 0) {
      // копим путь в текущем направлении; смена направления сбрасывает
      if ((accumulated > 0 && delta < 0) || (accumulated < 0 && delta > 0)) {
        accumulated = 0;
      }
      accumulated += delta;

      if (accumulated > HIDE_THRESHOLD) {
        document.body.classList.add('yg-bars-hidden');
        accumulated = 0;
      } else if (accumulated < -HIDE_THRESHOLD) {
        document.body.classList.remove('yg-bars-hidden');
        accumulated = 0;
      }
    }

    lastY = y;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  // смена вкладки/возврат в начало — показать бары
  window.addEventListener('yg:reset', function () {
    lastY = window.scrollY || 0;
    accumulated = 0;
    document.body.classList.remove('yg-bars-hidden');
  });
})();
