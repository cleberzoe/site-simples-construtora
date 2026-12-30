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

/* Como trabalhamos: a "câmera" voa pelas cenas conforme a rolagem */
(function () {
  var world = document.querySelector('.world');
  if (!world) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;
  world.classList.remove('world--static');

  var map = world.querySelector('.world__map');
  var scenes = world.querySelectorAll('.world__scene');
  var steps = world.querySelectorAll('.world__steps li');
  var dots = world.querySelectorAll('.world__progress span');
  var MAP_W = 2600, MAP_H = 1500, SCENE_W = 580, SCENE_H = 490;

  // Centro de cada cena no mapa
  var centers = Array.prototype.map.call(scenes, function (img) {
    return { x: parseFloat(img.style.left) + SCENE_W / 2, y: parseFloat(img.style.top) + SCENE_H / 2 };
  });

  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var current = -1, ticking = false;

  function render() {
    ticking = false;
    if (!world.offsetHeight) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var rect = world.getBoundingClientRect();
    var total = world.offsetHeight - vh;
    var p = Math.min(1, Math.max(0, -rect.top / total));

    // Paradas da câmera: visão geral + uma por cena
    var zoomScene = Math.min(vw / (SCENE_W * 1.25), (vh * .72) / SCENE_H);
    var zoomAll = Math.min(vw / MAP_W, vh / MAP_H) * 1.05;
    var stops = [{ x: MAP_W / 2, y: MAP_H / 2, z: zoomAll }].concat(centers.map(function (c) {
      return { x: c.x, y: c.y - SCENE_H * .08, z: zoomScene };
    }));

    var seg = p * (stops.length - 1);
    var i = Math.min(stops.length - 2, Math.floor(seg));
    var t = ease(seg - i);
    var a = stops[i], b = stops[i + 1];
    var z = lerp(a.z, b.z, t);
    if (i > 0) z -= Math.sin(Math.PI * t) * zoomScene * .35; // afasta um pouco durante o voo
    var x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t);
    var offsetY = vw < 600 ? -vh * .08 : 0;
    var offsetX = vw > 900 ? vw * .14 : 0; // no computador, deixa espaço para o texto à esquerda
    map.style.transform = 'translate(' + (vw / 2 + offsetX - x * z) + 'px,' + (vh / 2 + offsetY - y * z) + 'px) scale(' + z + ')';

    var active = Math.max(0, Math.min(scenes.length - 1, Math.round(seg) - 1));
    if (seg < .5) active = 0;
    if (active !== current) {
      current = active;
      for (var k = 0; k < scenes.length; k++) {
        scenes[k].classList.toggle('is-active', k === active);
        steps[k].classList.toggle('is-active', k === active);
        dots[k].classList.toggle('is-active', k <= active);
      }
    }
  }

  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('modochange', function () { current = -1; render(); });
  render();
})();

/* Seletor de visualização: alterna entre o modo convencional e o voo de câmera */
(function () {
  var buttons = document.querySelectorAll('[data-set-modo]');
  if (!buttons.length) return;
  var conv = document.getElementById('processo-convencional') || document.getElementById('processo');
  var world = document.querySelector('.world');

  function apply(modo) {
    document.body.dataset.modo = modo;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setModo === modo)); });
    // o link "Como trabalhamos" do menu sempre leva à versão visível
    if (modo === 'voo') { conv.id = 'processo-convencional'; world.id = 'processo'; }
    else { world.id = 'processo-voo'; conv.id = 'processo'; }
    conv.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    try { localStorage.setItem('modo-visualizacao', modo); } catch (e) {}
    var url = new URL(window.location.href);
    url.searchParams.set('modo', modo);
    history.replaceState(null, '', url);
    window.dispatchEvent(new Event('modochange'));
  }

  var fromUrl = new URL(window.location.href).searchParams.get('modo');
  var saved = null;
  try { saved = localStorage.getItem('modo-visualizacao'); } catch (e) {}
  var start = fromUrl || saved || document.body.dataset.modo || 'voo';
  apply(start === 'convencional' ? 'convencional' : 'voo');

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.setModo); });
  });
})();
