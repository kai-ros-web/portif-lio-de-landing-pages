# Landing Page — Psicóloga Jéssica Ferreira

Site estático (HTML + CSS + JavaScript puro, sem frameworks, sem build).
Feito para funcionar perfeitamente bem em celular (mobile-first) e ser fácil
de customizar mesmo sem saber programar.

## Como abrir e testar

Basta abrir o arquivo `index.html` duas vezes clicando nele — funciona offline,
direto no navegador. Para publicar de verdade, veja "Como publicar" no final.

## Estrutura de arquivos

```
├── index.html          → todo o conteúdo/textos do site
├── css/
│   └── style.css        → todas as cores, fontes e espaçamentos
├── js/
│   └── script.js        → número do WhatsApp, carrossel, FAQ
└── images/               → fotos e ícones (troque os arquivos aqui)
```

## 1. Trocar o número do WhatsApp (o mais importante!)

Abra `js/script.js` e edite as duas primeiras linhas de configuração:

```js
var CONFIG = {
  whatsappNumber: "5519999999999",   // <- coloque o número real aqui
  whatsappMessage: "Olá! Vi o site e gostaria de agendar minha sessão."
};
```

O número deve ter só dígitos, no formato: código do país (55) + DDD + número.
Exemplo para (19) 99999-9999 → `"5519999999999"`.

Esse mesmo número é usado em **todos** os botões "AGENDAR MINHA SESSÃO" da
página, no botão flutuante do WhatsApp e no bloco final do rodapé — não
precisa editar em vários lugares.

## 2. Trocar as fotos

Todas as imagens ficam na pasta `images/`. Basta substituir o arquivo
**mantendo o mesmo nome**, que o site atualiza sozinho:

| Arquivo                  | Onde aparece                          | Tamanho ideal      |
|---------------------------|----------------------------------------|---------------------|
| `foto-hero.jpg`           | Foto principal (topo do site)          | vertical, ~900×1100 |
| `foto-cansaco.jpg`        | Seção "Você acorda cansado(a)"         | quadrada, ~700×700  |
| `foto-sobre.jpg`          | Seção "Quem conduz todo o processo"    | vertical, ~800×1000 |
| `avatar-1.jpg` a `avatar-3.jpg` | Foto de perfil dos depoimentos    | quadrada, ~300×300  |
| `logo-selo.png`           | Selo circular (topo e rodapé)          | quadrado, fundo transparente |
| `favicon.png`             | Ícone da aba do navegador              | quadrado pequeno    |

As imagens que estão lá agora são **placeholders** (com um texto avisando o
que deve ser trocado) — troque todas antes de publicar o site de verdade.

Os ícones (`icon-*.png`) são decorativos e não precisam ser trocados, mas
também podem ser substituídos por outros PNGs se quiser.

## 3. Trocar textos

Todo o texto do site está em `index.html`, em português, fácil de encontrar
com Ctrl+F. Procure o trecho que quer mudar (ex: o título do Hero, as
perguntas do FAQ, os depoimentos) e edite diretamente entre as tags.

As perguntas e respostas do FAQ estão na seção `<!-- ===== FAQ ===== -->`.

## 4. Trocar cores e fontes

Abra `css/style.css` — logo no topo do arquivo (seção "1. VARIÁVEIS DE TEMA")
estão todas as cores do site, comentadas:

```css
:root {
  --color-dark: #0a2318;      /* verde escuro principal */
  --color-gold: #d9bb80;      /* dourado dos botões e destaques */
  --color-light: #eef1ec;     /* fundo das seções claras */
  ...
}
```

Mudar essas variáveis muda a cor em **todo o site de uma vez** — não é
necessário procurar cor por cor no resto do arquivo.

A fonte usada é a **Poppins** (Google Fonts), carregada automaticamente pela
internet. Para trocar, edite o link no `<head>` do `index.html` e a variável
`--font-base` no CSS.

## 5. Número de avaliações / CRP / redes sociais

- CRP: procure por `CRP 06/169109` no `index.html` (aparece 2 vezes).
- Redes sociais: no rodapé, os ícones de Instagram/Facebook/LinkedIn/YouTube
  têm `href="#"` — troque pelos links reais dos perfis.

## Como publicar

Este site não precisa de servidor especial — qualquer hospedagem de arquivos
estáticos funciona. As opções mais simples e gratuitas:

- **Netlify** ou **Vercel**: arraste a pasta inteira do site no painel deles.
- **GitHub Pages**: suba os arquivos num repositório e ative o Pages.
- Qualquer hospedagem tradicional (cPanel, etc.): envie os arquivos por FTP
  para a pasta `public_html`.

Não esqueça de trocar o número do WhatsApp e as fotos **antes** de publicar.

## Observações técnicas

- Sem dependências externas além da fonte Google Fonts (Poppins) — carrega
  rápido mesmo em conexões mais lentas.
- Testado e sem erros em telas de 360px até 1920px de largura.
- Botões "Agendar" abrem o WhatsApp em nova aba, com mensagem pré-escrita.
- O acordeão do FAQ e o carrossel de depoimentos funcionam por toque
  (swipe) no celular e por clique no computador.
- O ano do rodapé (©) atualiza sozinho todo ano — não precisa editar.
