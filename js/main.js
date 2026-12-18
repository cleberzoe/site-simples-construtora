/* Simples Construtora - interações do site */
document.documentElement.classList.remove('no-js');
(function () {
  var header = document.querySelector('.header');
  var nav = document.getElementById('menu');
  var toggle = document.querySelector('.nav__toggle');

  // Cabeçalho muda de cor ao rolar a página
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu do celular
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Animação de entrada ao rolar
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Ano atual no rodapé
  document.getElementById('ano').textContent = new Date().getFullYear();

  // Formulário: valida e abre o e-mail do visitante já preenchido
  var form = document.getElementById('form-contato');
  var status = form.querySelector('.form__status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      var valid = field.checkValidity() && field.value.trim() !== '';
      field.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      status.textContent = 'Preencha os campos obrigatórios (*).';
      return;
    }
    var d = new FormData(form);
    var subject = 'Solicitação de orçamento - ' + d.get('empresa');
    var body = [
      'Nome: ' + d.get('nome'),
      'Empresa: ' + d.get('empresa'),
      'Cargo: ' + (d.get('cargo') || '-'),
      'Segmento: ' + (d.get('segmento') || '-'),
      'E-mail: ' + d.get('email'),
      'Telefone: ' + (d.get('telefone') || '-'),
      '',
      d.get('mensagem')
    ].join('\n');
    window.location.href = 'mailto:' + form.dataset.email +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    status.textContent = 'Abrimos seu e-mail com a mensagem pronta. É só enviar!';
  });
})();
