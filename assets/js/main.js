(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  // ---- Mobile menu ----
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.classList.toggle('hidden', !open);
      menu.classList.toggle('flex', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---- Contacts (light obfuscation against simple scraping bots) ----
  var contacts = {
    whatsapp: {
      href: function () { return 'https://wa.me/' + ['55', '79', '99175', '6666'].join(''); },
      text: function () { return '(' + '79' + ') ' + '99175' + '-' + '6666'; },
    },
    email: {
      href: function () { return 'mailto:' + this.text(); },
      text: function () { return ['olaeusouadebora', 'gmail.com'].join('@'); },
    },
  };

  document.querySelectorAll('[data-contact]').forEach(function (link) {
    var contact = contacts[link.getAttribute('data-contact')];
    if (!contact) return;
    link.href = contact.href();
    var value = link.querySelector('.contact-value');
    if (value) value.textContent = contact.text();
    link.classList.remove('hidden');
  });
})();
