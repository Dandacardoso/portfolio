// O português fica no próprio HTML. Aqui ficam o inglês e os textos que só aparecem pelo JS.
const PT = {
  'form.nome': 'Nome',
  'form.assunto': 'Contato pelo portfólio',
  'barra.emTour': 'Em tour',
  'barra.velocidade': 'Velocidade dos agentes',
  'idioma.botao': 'EN',
  'idioma.rotulo': 'Switch to English',
};

const EN = {
  'meta.titulo': 'Dandara Cardoso · Full-stack developer',
  'meta.descricao': 'Portfolio of Dandara Cardoso, a full-stack developer in training: projects, skills, experience and contact.',
  'form.nome': 'Name',
  'form.assunto': 'Contact from your portfolio',
  'barra.emTour': 'Touring',
  'barra.velocidade': 'Agent speed',
  'idioma.botao': 'PT',
  'idioma.rotulo': 'Mudar para português',

  'nav.inicio': 'Dandara Cardoso, back to the top',
  'nav.secoes': 'Sections',
  'nav.projetos': 'Projects',
  'nav.sobre': 'About',
  'nav.trajetoria': 'Journey',
  'nav.contato': 'Contact',
  'nav.cta': "Let's talk",

  'hero.papel1': 'Full-stack developer',
  'hero.papel2': 'ADS at Unip · DevClub',
  'hero.status': 'Open to opportunities',
  'hero.titulo': 'PORTFOLIO',
  'hero.fotoAlt': 'Dandara Cardoso smiling, with her hair down',
  'hero.ola': "Hi, I'm",
  'hero.cargo': 'Full-stack<br />developer',
  'hero.texto': 'Systems Analysis &amp; Development student moving into tech. I bring 3 years of corporate experience, an analytical eye and the drive to build products that actually work.',
  'hero.verProjetos': 'View projects',
  'hero.cv': 'Download résumé',
  'hero.local': 'São Paulo, Brazil',
  'hero.lema': 'From admin work<br />to code.',
  'hero.num1': 'Years of corporate<br />experience',
  'hero.num2': 'Certificates<br />completed',
  'hero.num3': 'ADS graduation<br />at Unip',
  'hero.caso': 'See a project up close',
  'hero.casoTipo': 'Hermes · PIM II',
  'hero.anos': 'Selected projects / 2025–2026',

  'proj.rotulo': '01 / Featured',
  'proj.titulo': 'Projects',
  'proj.github': 'My GitHub',
  'proj.filtrar': 'Filter projects',
  'proj.todos': 'All',
  'proj.academico': 'Academic',
  'proj.empresa': 'For a company',
  'proj.andamento': 'In progress',
  'proj.buscar': 'Search',
  'proj.buscaDica': 'Name or technology',
  'proj.codigo': 'Code',
  'proj.verSite': 'Live site',
  'proj.verProjeto': 'View project',
  'proj.central': 'Operations Center',
  'proj.vazio': 'No project with that name.',
  'proj.limpar': 'Clear search',
  'proj.hermes.selo': 'Academic project',
  'proj.hermes.alt': 'Hermes Logística operations center, with the route map and live events',
  'proj.hermes.desc': 'A fictional freight company built from scratch by my team: company website with shipment tracking and online quotes, an operations center dashboard and the company network design, which was my part.',
  'proj.hermes.tec': 'HTML · CSS · JavaScript · SVG · Networking (VLANs, FortiGate, SD-WAN)',
  'proj.aicare.selo': 'Company project',
  'proj.aicare.alt': 'aiCare home page switching between Portuguese, English and Spanish',
  'proj.aicare.meta': 'Company website · PT, EN and ES',
  'proj.aicare.desc': 'Website for aiCare, an Apple products and support company for people and businesses. Apple product showcase, separate areas for individuals and companies, Portuguese, English and Spanish versions, 3D iPhone and laptop animations and a login page for staff and clients.',
  'proj.aicare.tec': 'HTML · CSS · JavaScript · CSS and JS animations · three languages',
  'proj.neura.selo': 'In progress',
  'proj.neura.alt': 'NEURA sign-in screen, with the Neuro mascot and the headline Your second brain',
  'proj.neura.meta': 'Web platform / 2026',
  'proj.neura.desc': 'A personal study and IT career platform with Neuro, its mascot. It organizes routine, goals, exams and tasks, and plans the study week inside free time slots, respecting time limits and deadlines. Invite-only accounts with per-user data isolation.',
  'proj.neura.nota': 'Invite-only · private code',

  'estudos.rotulo': 'Study projects',
  'estudos.titulo': 'Where it all started.',
  'estudos.doafacil': 'Landing page for an NGO, designed to make donating easier',
  'estudos.loginNome': 'Creative login',
  'estudos.login': 'A creative login screen in HTML and CSS',
  'estudos.dnc': 'My first landing page, from the Escola DNC basic module',
  'estudos.desafioNome': 'Challenge 01',
  'estudos.desafio': 'Landing page with JavaScript interactions',

  'sobre.rotulo': '02 / About me',
  'sobre.titulo1': 'From admin work',
  'sobre.titulo2': 'to <span class="destaque">code.</span>',
  'sobre.bio': "I'm 23 and study Systems Analysis &amp; Development at Unip, graduating in 2028. Before code, I built a solid foundation in the corporate world: organization, communication and problem-solving across administrative, financial and tech-support routines. That background is already turning into projects: in Unip's PIM II I owned the network design for Hermes, and today I'm building NEURA, my own study platform. My goal is clear: my first role as a full-stack developer.",
  'sobre.diaADia': 'Everyday tools',
  'sobre.jaUsei': 'Used in projects',
  'sobre.estudando': 'Learning now',
  'sobre.git': 'Git and GitHub',
  'sobre.redes': 'Networking: VLANs and FortiGate',
  'sobre.ferramentas': 'Tools',
  'sobre.certificados': 'Certificates',
  'sobre.frase1': 'From admin work to code,',
  'sobre.frase2': 'with purpose.',
  'sobre.cardPe': "Let's build<br />something together?",
  'cert.logica': 'Programming Logic',
  'cert.informatica': 'Basic Computing',
  'cert.excel': 'Basic Excel',
  'cert.c': 'C Programming',
  'cert.cursando': 'In progress',

  'traj.rotulo': '03 / Journey',
  'traj.titulo': 'Experience and education',
  'traj.lado': '4 companies · 4 schools',
  'traj.cargoAdm': 'Administrative assistant',
  'traj.e1.ano': 'Sep 2025 · now',
  'traj.e1.desc': 'Support for administrative and tech routines: organizing information, managing equipment inventory, basic Windows and macOS machine setup and direct user support.',
  'traj.e2.ano': 'Apr 2024 · Apr 2025',
  'traj.e2.desc': 'Financial and administrative support: accounts payable and receivable, payroll and PPE control. In HR, résumé screening, interview scheduling and onboarding new hires.',
  'traj.e3.ano': 'Apr 2023 · Dec 2023',
  'traj.e3.desc': 'Customer service, inventory control, meeting scheduling and order logistics. Order and payment records, plus sales and loyalty actions.',
  'traj.e4.ano': 'Dec 2022 · Apr 2023',
  'traj.e4.cargo': 'Cashier',
  'traj.e4.desc': 'Opening and closing the register, payments and invoices, always in direct contact with customers.',
  'traj.formacao': 'Education',
  'traj.sempre': 'Always',
  'traj.estudando': 'learning.',
  'traj.f1.curso': 'Systems Analysis and Development',
  'traj.f1.onde': 'Unip · expected 2028',
  'traj.f2.curso': 'Full-stack, AI and Software Architecture',
  'traj.f2.onde': 'DevClub · in progress',
  'traj.f3.curso': 'Programming and Data',
  'traj.f4.curso': 'Technical courses',

  'contato.rotulo': '04 / Contact',
  'contato.titulo1': "Let's work",
  'contato.titulo2': 'together',
  'contato.texto': "I'm looking for my first opportunity in tech. If you need someone curious, committed and quick to learn, let's talk.",
  'contato.cta': 'Send an email',
  'contato.curriculo': 'Résumé',
  'contato.baixarPdf': 'Download PDF',
  'contato.onde': 'Where',
  'contato.noAr': 'Live',
  'contato.montada': 'Built',
  'contato.aoVivo': 'live.',
  'contato.feita': 'Made',
  'contato.aMao': 'by hand.',
  'contato.remontar': 'Build the page again',
  'contato.verProjetos': 'See the projects',
  'contato.legenda': 'This page · built by agents',
  'contato.legendaSem': 'This page · made by me',
  'contato.form': 'Send me a message',
  'contato.nome': 'Name',
  'contato.mensagem': 'Message',
  'contato.enviar': 'Send',
  'rodape.texto': '© 2026 Dandara Cardoso · Made with code, coffee and a will to learn.',
  'rodape.topo': 'Back to top',

  'barra.grupo': 'Agents building the page',
  'barra.escaneando': 'Scanning the page…',
  'barra.agentes': 'agents',
  'barra.camadas': ' layers',
  'barra.montadaPor': 'Built by ',
  'barra.agentesEm': 'agents in',
  'barra.vel1': 'Agent speed: 1×',
};

const lido = (() => {
  try { return localStorage.getItem('idioma'); } catch { return null; }
})();

export const idioma = lido === 'en' ? 'en' : 'pt';

export const t = (chave) => (idioma === 'en' ? EN[chave] : undefined) ?? PT[chave] ?? chave;

const ATRIBUTOS = [
  ['data-i18n-alt', 'alt'],
  ['data-i18n-aria', 'aria-label'],
  ['data-i18n-placeholder', 'placeholder'],
];

export function traduz() {
  const raiz = document.documentElement;

  if (idioma === 'en') {
    raiz.lang = 'en';
    document.title = EN['meta.titulo'];
    document.querySelector('meta[name="description"]')?.setAttribute('content', EN['meta.descricao']);
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const texto = EN[el.dataset.i18n];
      if (texto != null) el.innerHTML = texto;
    }
    for (const [dado, attr] of ATRIBUTOS) {
      for (const el of document.querySelectorAll(`[${dado}]`)) {
        const texto = EN[el.getAttribute(dado)];
        if (texto != null) el.setAttribute(attr, texto);
      }
    }
  }

  const botao = document.querySelector('.nav__idioma');
  if (!botao) return;
  botao.textContent = t('idioma.botao');
  botao.lang = idioma === 'en' ? 'pt-BR' : 'en';
  botao.setAttribute('aria-label', t('idioma.rotulo'));
  botao.addEventListener('click', () => {
    try {
      localStorage.setItem('idioma', idioma === 'en' ? 'pt' : 'en');
      sessionStorage.setItem('pronto', '1');
    } catch {}
    location.reload();
  });
}
