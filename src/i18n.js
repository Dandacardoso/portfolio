import { PT, EN } from './textos.js';

// A página em inglês (/en/) já sai traduzida do build; aqui só ficam os textos que o JS escreve.
export const idioma = document.documentElement.lang === 'en' ? 'en' : 'pt';

export const t = (chave) => (idioma === 'en' ? EN[chave] : undefined) ?? PT[chave] ?? chave;

export function idiomas() {
  // quem troca de idioma já viu a montagem: a outra página abre pronta
  document.querySelector('.nav__idioma')?.addEventListener('click', () => {
    try { sessionStorage.setItem('pronto', '1'); } catch {}
  });
}
