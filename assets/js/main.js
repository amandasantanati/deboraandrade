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

  // ---- Cases em PDF: abre num pop-up na mesma tela ----
  // Celulares e navegadores sem leitor de PDF embutido mantêm o comportamento
  // padrão do link (abrir em nova aba), pois não exibem PDF dentro da página.
  var modal = document.getElementById('pdf-modal');

  if (modal && typeof modal.showModal === 'function') {
    var frame = modal.querySelector('iframe');
    var titleEl = modal.querySelector('#pdf-modal-title');
    var external = modal.querySelector('[data-pdf-external]');
    var opener = null;

    var canEmbedPdf = function () {
      return navigator.pdfViewerEnabled === true &&
        window.matchMedia('(min-width: 768px)').matches;
    };

    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[data-pdf-title]');
      if (!link || !canEmbedPdf()) return;
      // Ctrl/Cmd/Shift + clique continua abrindo em nova aba/janela
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      var title = link.getAttribute('data-pdf-title');
      titleEl.textContent = title;
      frame.title = 'Case em PDF: ' + title;
      frame.src = link.href;
      external.href = link.href;
      document.documentElement.classList.add('overflow-hidden');
      modal.showModal();
    });

    modal.querySelector('[data-pdf-close]').addEventListener('click', function () {
      modal.close();
    });

    // Clique fora do conteúdo (no fundo escuro) fecha o pop-up
    modal.addEventListener('click', function (event) {
      if (event.target === modal) modal.close();
    });

    modal.addEventListener('close', function () {
      frame.removeAttribute('src');
      document.documentElement.classList.remove('overflow-hidden');
      if (opener) opener.focus();
    });
  }
})();
