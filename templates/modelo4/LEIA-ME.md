# Site — Escritório de Advocacia

Site estático (HTML + CSS + JavaScript puro, sem frameworks e sem build).
Basta abrir `index.html` no navegador ou subir os arquivos em qualquer
hospedagem (Hostinger, Vercel, GitHub Pages, etc.).

## Arquivos

- `index.html` — estrutura e textos do site
- `style.css` — toda a aparência (cores, fontes, espaçamentos, imagens)
- `script.js` — configurações de contato/WhatsApp e interações
- `assets/` — pasta para as fotos reais do escritório e da equipe

## O que trocar primeiro

### 1. WhatsApp, telefone, e-mail e nome do escritório
Abra `script.js` e edite o objeto `CONFIG` no topo do arquivo. Tudo o
que aparece no site (cabeçalho, rodapé, botões, formulário) é
preenchido automaticamente a partir dali — não precisa editar o HTML.

```js
const CONFIG = {
  nomeEscritorio: "Cordeiro Martins",
  whatsapp: "5511999999999", // DDI + DDD + número, só dígitos
  telefone: "(11) 4002-8922",
  email: "contato@cordeiromartins.adv.br",
  endereco: "Av. Paulista, 1000 — Conj. 12 — São Paulo/SP",
  ...
};
```

### 2. Cores e fontes
Abra `style.css` e edite o bloco `:root` no topo (seção "1. VARIÁVEIS").
Todas as cores do site partem dali — não é preciso caçar cor por cor
no resto do arquivo.

### 3. Imagens
No mesmo bloco `:root` de `style.css`, troque os caminhos das
variáveis `--img-sobre`, `--img-membro-1`, `--img-membro-2`, etc. pelas
fotos reais, colocando os arquivos dentro de `assets/`:

- `assets/geral/sobre.jpg` — foto do escritório (proporção próxima de 4:5)
- `assets/equipe/*.jpg` — fotos de cada advogado(a) (proporção 1:1, quadradas)

Enquanto não houver foto, o layout usa automaticamente um degradê
elegante no lugar — nada quebra visualmente.

### 4. Textos (áreas de atuação, equipe, depoimentos)
Edite diretamente em `index.html` — cada seção está identificada por
comentários (`ART. 1º`, `ART. 2º`, etc.) e por `id` (`#sobre`, `#areas`,
`#equipe`...).

## Sobre o design

O site usa a estrutura de um "código" jurídico como fio condutor: as
seções são numeradas como artigos (Art. 1º a Art. 6º), e o elemento
central do topo é um selo circular giratório inspirado em selos de
cartório/sociedade. É a "assinatura" visual da página — pode ser
mantida mesmo depois de trocar cores e fotos.
