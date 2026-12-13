# devdandara.com

Meu portfólio: projetos, skills, trajetória e contato, em português e inglês.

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
src/i18n.js           textos em inglês e o botão PT/EN
src/styles/           cores, fontes e peças em comum
public/               fotos, prints dos projetos e currículo
```

O `vite.config.js` troca cada `<!-- @secao nome -->` do `index.html` pelo arquivo `src/sections/nome.html`.

## Rodar no computador

```bash
npm install
npm run dev
```

Abre em `http://localhost:5300`. Com `?pronto` no fim do endereço, a página já abre montada.

## Publicar

O Netlify roda `npm run build` e publica a pasta `dist` a cada push na `main`.
