# devdandara.com

Meu portfólio: projetos, skills, trajetória e contato, em português (`/`) e inglês (`/en/`).

Quando a página abre, um bando de cursores coloridos monta cada bloco na sua frente, como se fosse um editor com várias pessoas trabalhando ao mesmo tempo. Quem prefere menos movimento (`prefers-reduced-motion`) recebe a página já pronta.

**No ar:** https://devdandara.com

## Feito com

- HTML, CSS e JavaScript, sem framework
- [Vite](https://vite.dev) para juntar as seções e gerar o build
- [GSAP](https://gsap.com) nas animações
- Fontes Anton, Caveat e Manrope pelo Fontsource

## Estrutura

```
index.html            esqueleto da página
src/sections/         uma seção por arquivo (HTML + CSS)
src/motion/           animação dos cursores, astronauta e interações
src/textos.js         textos em inglês, usados para gerar a página /en/
src/styles/           cores, fontes e peças em comum
public/               fotos, prints dos projetos, currículo, robots.txt, sitemap.xml e 404
```

O `vite.config.js` troca cada `<!-- @secao nome -->` do `index.html` pelo arquivo `src/sections/nome.html` e, no build, gera a `dist/en/index.html` já traduzida, com `canonical` e `hreflang` nas duas versões.

## Rodar no computador

```bash
npm install
npm run dev
```

Abre em `http://localhost:5300`. Com `?pronto` no fim do endereço, a página já abre montada.

## Publicar

O Netlify roda `npm run build` e publica a pasta `dist` a cada push na `main`.
