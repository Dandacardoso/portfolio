import { defineConfig } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseHTML } from 'linkedom';
import { EN } from './src/textos.js';

const SITE = 'https://devdandara.com';

const MARCA = /<!--\s*@secao\s+([\w-]+)\s*-->/g;
const inclui = (html) =>
  html.replace(MARCA, (_, nome) => inclui(readFileSync(resolve(import.meta.dirname, `src/sections/${nome}.html`), 'utf8')));
const secoes = () => ({
  name: 'secoes',
  transformIndexHtml: { order: 'pre', handler: inclui },
  handleHotUpdate({ file, server }) {
    if (file.includes('/src/sections/') && file.endsWith('.html')) server.ws.send({ type: 'full-reload' });
  },
});

// /en/ é a mesma página com os textos de src/textos.js aplicados, para o Google indexar as duas versões
function paraIngles(html) {
  const { document } = parseHTML(html);
  const $ = (sel) => document.querySelector(sel);
  const meta = (sel, valor) => $(sel)?.setAttribute('content', valor);

  document.documentElement.setAttribute('lang', 'en');
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const texto = EN[el.getAttribute('data-i18n')];
    if (texto != null) el.innerHTML = texto;
  }
  for (const [dado, attr] of [['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label'], ['data-i18n-placeholder', 'placeholder']]) {
    for (const el of document.querySelectorAll(`[${dado}]`)) {
      if (EN[el.getAttribute(dado)] != null) el.setAttribute(attr, EN[el.getAttribute(dado)]);
    }
  }

  $('title').textContent = EN['meta.titulo'];
  meta('meta[name="description"]', EN['meta.descricao']);
  meta('meta[property="og:url"]', `${SITE}/en/`);
  meta('meta[property="og:title"]', 'Dandara Cardoso · Full-stack developer');
  meta('meta[property="og:description"]', EN['meta.og']);
  meta('meta[property="og:image"]', `${SITE}/assets/og-dandara-en.jpg`);
  meta('meta[name="twitter:image"]', `${SITE}/assets/og-dandara-en.jpg`);
  meta('meta[property="og:image:alt"]', 'Dandara Cardoso, full-stack developer');
  meta('meta[property="og:locale"]', 'en_US');
  meta('meta[property="og:locale:alternate"]', 'pt_BR');
  meta('meta[name="twitter:title"]', 'Dandara Cardoso · Full-stack developer');
  meta('meta[name="twitter:description"]', EN['meta.og']);
  $('link[rel="canonical"]').setAttribute('href', `${SITE}/en/`);

  const dados = JSON.parse($('#dados').textContent);
  const [pessoa, site] = dados['@graph'];
  pessoa.jobTitle = EN['meta.cargo'];
  pessoa.knowsAbout = pessoa.knowsAbout.map((k) => (k === 'Redes de computadores' ? 'Computer networking' : k));
  site.inLanguage = 'en';
  site.url = `${SITE}/en/`;
  $('#dados').textContent = JSON.stringify(dados);

  const idioma = $('.nav__idioma');
  idioma.setAttribute('href', '/');
  idioma.setAttribute('hreflang', 'pt-BR');
  idioma.setAttribute('lang', 'pt-BR');
  idioma.setAttribute('aria-label', 'PT, versão em português');
  idioma.textContent = 'PT';

  return '<!doctype html>\n' + document.documentElement.outerHTML;
}

const ingles = () => ({
  name: 'ingles',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!/^\/en\/?(\?|$)/.test(req.url)) return next();
      const html = await server.transformIndexHtml('/', readFileSync(resolve(import.meta.dirname, 'index.html'), 'utf8'));
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(paraIngles(html));
    });
  },
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist');
    mkdirSync(resolve(dist, 'en'), { recursive: true });
    writeFileSync(resolve(dist, 'en/index.html'), paraIngles(readFileSync(resolve(dist, 'index.html'), 'utf8')));
  },
});

export default defineConfig({
  plugins: [secoes(), ingles()],
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
