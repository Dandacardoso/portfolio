import { t } from '../i18n.js';

const marcaToque = (el) => {
  const f = () => { el.dataset.tocado = ''; };
  el.addEventListener('pointerdown', f);
  el.addEventListener('keydown', f);
};
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

function projetos(sec) {
  const grupo = sec.querySelector('.filtro');
  const botoes = [...grupo.querySelectorAll('[data-filtro]')];
  const cards = [...sec.querySelectorAll('.projeto')];
  const campo = sec.querySelector('.busca__campo');
  const vazio = sec.querySelector('.projetos__vazio');
  let filtro = 'todos';

  const aplica = () => {
    const busca = semAcento(campo.value);
    let algum = false;
    for (const card of cards) {
      const bate = !busca || semAcento(card.dataset.busca + ' ' + card.textContent).includes(busca);
      card.classList.toggle('some', !bate);
      card.classList.toggle('fora', bate && filtro !== 'todos' && card.dataset.tipo !== filtro);
      algum ||= bate;
    }
    vazio.hidden = algum;
  };

  botoes.forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.filtro;
    botoes.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    aplica();
  }));
  campo.addEventListener('input', aplica);
  sec.querySelector('.projetos__limpa').addEventListener('click', () => {
    campo.value = '';
    aplica();
    campo.focus();
  });
  marcaToque(grupo);
}

function sanfona(lista) {
  const cabecalhos = [...lista.querySelectorAll('.sanfona__cab')];
  cabecalhos.forEach((cab) => cab.addEventListener('click', () => {
    const abre = cab.getAttribute('aria-expanded') !== 'true';
    for (const c of cabecalhos) {
      const aberta = c === cab && abre;
      c.setAttribute('aria-expanded', String(aberta));
      const corpo = document.getElementById(c.getAttribute('aria-controls'));
      if (aberta && corpo.hidden) {
        corpo.hidden = false;
        corpo.classList.remove('entra');
        void corpo.offsetWidth;
        corpo.classList.add('entra');
      } else if (!aberta) {
        corpo.hidden = true;
      }
    }
  }));
  marcaToque(lista);
}

function formulario(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const corpo = `${t('form.nome')}: ${d.get('nome')}\nE-mail: ${d.get('email')}\n\n${d.get('mensagem')}`;
    const assunto = encodeURIComponent(t('form.assunto'));
    location.href = `mailto:cardosodandara726@gmail.com?subject=${assunto}&body=${encodeURIComponent(corpo)}`;
  });
}

function videos() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const obs = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.35 });
  document.querySelectorAll('video[data-auto]').forEach((v) => obs.observe(v));
}

export function interface_() {
  document.querySelectorAll('.projetos').forEach(projetos);
  document.querySelectorAll('.sanfona').forEach(sanfona);
  document.querySelectorAll('.form__corpo').forEach(formulario);
  videos();
  document.querySelector('.replay__play')?.addEventListener('click', () => document.querySelector('.barra__refaz')?.click());
}
