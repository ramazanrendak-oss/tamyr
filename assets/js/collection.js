/* ТАМЫР — коллекция: видео товара перематывается скроллом */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scenes = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
  var raf = 0;
  function clamp(x) { return Math.min(1, Math.max(0, x)); }
  function ease(x) { return 1 - Math.pow(1 - x, 3); }
  /* поворот к зрителю → короткая пауза → открытие ящиков */
  function videoMap(p) {
    if (p < .38) return p / .38 * .42;
    if (p < .72) return .42 + (p - .38) / .34 * .08;
    return .50 + (p - .72) / .28 * .50;
  }
  function update() {
    var vh = window.innerHeight;
    scenes.forEach(function (sec, i) {
      var r = sec.getBoundingClientRect();
      var top = r.top, span = sec.offsetHeight - vh;
      if (top >= vh || top + sec.offsetHeight <= 0) return;
      var p = clamp(-top / span);
      var enter = reduce ? 1 : ease(clamp((vh - top) / vh));
      var exit = reduce ? 0 : clamp((p - .9) / .1);
      var dir = i === 0 ? 1 : (i === 1 ? -1 : 0);
      var a = enter * (1 - exit);
      var prod = sec.querySelector('[data-product]');
      prod.style.opacity = String(a);
      prod.style.transform = 'translate(' + (dir * (1 - enter) * 8 + dir * exit * 6) + '%,' + ((1 - enter) * 40) + 'px) scale(' +
        (i === 2 ? (1.06 - .06 * enter - .03 * exit) : (1 - .04 * exit)) + ')';
      sec.querySelector('[data-lattice]').style.transform = 'translate(' + (-p * 4 * (dir || 1)) + '%,' + (-p * 2) + '%)';
      sec.querySelector('[data-bar]').style.transform = 'scaleX(' + p + ')';
      var copy = sec.querySelector('[data-copy]');
      copy.classList.toggle('in', p > .06 && p < .9);
      copy.classList.toggle('out', p >= .9);
      var v = sec.querySelector('video');
      if (v && v.duration) {
        var t = videoMap(clamp((p - .04) / .86)) * (v.duration - .05);
        if (Math.abs(v.currentTime - t) > 0.04) { try { v.currentTime = t; } catch (e) {} }
      }
    });
  }
  function onScroll() { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  scenes.forEach(function (sec) {
    var v = sec.querySelector('video');
    if (v) {
      v.muted = true;
      /* грузим ролик целиком в память: перемотка становится мгновенной и не зависит от сервера */
      if (window.fetch && window.URL && URL.createObjectURL) {
        var url = v.currentSrc || v.src;
        fetch(url).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
          if (b) { v.src = URL.createObjectURL(b); v.load(); }
        }).catch(function () {});
      }
      v.addEventListener('loadedmetadata', update);
      /* iOS: прогреваем видео, чтобы перемотка работала без play() */
      v.addEventListener('loadeddata', function () { try { v.pause(); } catch (e) {} });
    }
  });
  update();
})();
