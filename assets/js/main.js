/* ТАМЫР — главная: юрта открывается, внутри предметы коллекции */
(function () {
  var ITEMS = {
    komod: { title: 'Комод', price: '241 962 ₸', x: 30.4, href: 'product.html?id=komod',
      text: 'Шесть ящиков, рельефный орнамент на каждом фасаде, золотые рейлинги. 1200 × 400 × 750 мм.' },
    bench: { title: 'Обувница', price: '102 375 ₸', x: 55.4, href: 'product.html?id=shoe',
      text: 'Мягкое сиденье и откидной фасад, внутри полки для обуви. 800 × 300 × 480 мм.' },
    tumba: { title: 'Тумба', price: '87 919 ₸', x: 73, href: 'product.html?id=tumba',
      text: 'Открытая ниша и выдвижной ящик с орнаментом, золотая ручка-кнопка. 400 × 400 × 480 мм.' }
  };
  var stage = document.getElementById('stage');
  var card = document.getElementById('card');
  var state = { open: false, active: null };
  var lockUntil = 0, timer = 0, touchY = null;

  function setActive(id) {
    state.active = id;
    var it = id ? ITEMS[id] : null;
    stage.style.setProperty('--focus', it ? it.x : 50);
    document.querySelectorAll('.hs, .tab').forEach(function (b) {
      var on = b.getAttribute('data-id') === id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (it) {
      document.getElementById('cardTitle').textContent = it.title;
      document.getElementById('cardText').textContent = it.text;
      document.getElementById('cardPrice').textContent = it.price;
    }
    card.classList.toggle('show', !!it);
  }

  function setOpen(open) {
    var now = Date.now();
    if (now < lockUntil || open === state.open) return;
    lockUntil = now + 2300;
    clearTimeout(timer);
    state.open = open;
    if (open) {
      stage.classList.add('is-open');
      stage.classList.remove('is-closing');
      timer = setTimeout(function () { if (state.open && !state.active) setActive('komod'); }, 2600);
    } else {
      setActive(null);
      stage.classList.remove('is-open');
      stage.classList.add('is-closing');
      timer = setTimeout(function () { stage.classList.remove('is-closing'); }, 2600);
    }
  }

  document.querySelectorAll('.hs, .tab').forEach(function (b) {
    b.addEventListener('click', function () { setActive(b.getAttribute('data-id')); });
  });
  document.getElementById('openBtn').addEventListener('click', function () { setOpen(true); });
  document.getElementById('closeBtn').addEventListener('click', function () { setOpen(false); });

  window.addEventListener('wheel', function (e) {
    if (e.deltaY > 4) setOpen(true); else if (e.deltaY < -4) setOpen(false);
  }, { passive: true });
  window.addEventListener('touchstart', function (e) {
    touchY = e.touches && e.touches[0] ? e.touches[0].clientY : null;
  }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (touchY == null || !e.changedTouches || !e.changedTouches[0]) return;
    var dy = touchY - e.changedTouches[0].clientY;
    touchY = null;
    if (dy > 30) setOpen(true); else if (dy < -30) setOpen(false);
  }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') setOpen(true);
    if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'Escape') setOpen(false);
  });
})();
