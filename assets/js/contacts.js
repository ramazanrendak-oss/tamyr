/* ТАМЫР — контакты: заявка уходит в WhatsApp с заполненным текстом.
   Чтобы принимать заявки на сервер/CRM — замените sendLead(). */
(function () {
  var WHATSAPP = '77059879010';
  var form = document.getElementById('leadForm');
  var err = document.getElementById('formErr');
  var done = document.getElementById('done');
  var wrap = document.getElementById('formWrap');

  document.querySelectorAll('.t-chip[data-group]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var group = chip.getAttribute('data-group');
      if (group === 'method') {
        document.querySelectorAll('.t-chip[data-group="method"]').forEach(function (c) {
          c.classList.remove('on'); c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('on'); chip.setAttribute('aria-pressed', 'true');
      } else {
        var on = !chip.classList.contains('on');
        chip.classList.toggle('on', on); chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  });

  function picked(group) {
    return Array.prototype.map.call(document.querySelectorAll('.t-chip[data-group="' + group + '"].on'), function (c) {
      return c.textContent.trim();
    });
  }

  function sendLead(lead) {
    var text = 'Здравствуйте! Заявка с сайта ТАМЫР.\n' +
      'Имя: ' + lead.name + '\nТелефон: ' + lead.phone +
      (lead.products.length ? '\nИнтересует: ' + lead.products.join(', ') : '') +
      '\nСвязаться: ' + lead.method +
      (lead.msg ? '\nПожелания: ' + lead.msg : '');
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();
    if (!name || phone.replace(/\D/g, '').length < 10) { err.hidden = false; return; }
    err.hidden = true;
    sendLead({ name: name, phone: phone, products: picked('product'), method: (picked('method')[0] || 'WhatsApp'), msg: form.elements.msg.value.trim() });
    wrap.hidden = true; done.hidden = false;
  });

  document.getElementById('resetBtn').addEventListener('click', function () {
    form.reset();
    document.querySelectorAll('.t-chip[data-group="product"]').forEach(function (c) { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
    done.hidden = true; wrap.hidden = false;
  });
})();
