# Site — Escritório de Advocacia (versão "Protocolo")

Segunda opção de design para o mesmo escritório, com identidade visual
totalmente diferente da primeira versão: preto/branco/vermelho, tipografia
grotesca, e um conceito de "ficha de protocolo" (ticket perfurado, carimbo,
crachás de identificação, tabela tipo pauta processual) em vez do conceito
de "código jurídico" com selo de cartório da primeira versão.

Site estático (HTML + CSS + JavaScript puro, sem frameworks e sem build).
Basta abrir `index.html` no navegador ou subir os arquivos em qualquer
hospedagem.

## Arquivos

- `index.html` — estrutura e textos do site
- `style.css` — toda a aparência (cores, fontes, espaçamentos, imagens)
- `script.js` — configurações de contato/WhatsApp e interações
- `assets/` — pasta para as fotos reais do escritório e da equipe

## O que trocar primeiro

### 1. WhatsApp, telefone, e-mail e nome do escritório
Edite o objeto `CONFIG` no topo de `script.js`. Tudo no site (cabeçalho,
rodapé, botões, formulário) é preenchido automaticamente a partir dali.

### 2. Cores e fontes
Edite o bloco `:root` no topo de `style.css` (seção "1. VARIÁVEIS").
Nesta versão a paleta é: preto (`--c-tinta`), branco/papel (`--c-papel`)
e vermelho de carimbo (`--c-vermelho`) como único acento de cor.

### 3. Imagens
Ainda no bloco `:root` de `style.css`, troque `--img-sobre`,
`--img-membro-1` etc. pelas fotos reais, salvas dentro de `assets/`.
Sem foto, entra automaticamente um degradê no lugar — nada quebra.
Fotos da equipe: proporção 3:4 (crachá vertical).

### 4. Depoimentos
Edite o array `DEPOIMENTOS` no topo de `script.js` — o fichário troca
o texto e autor automaticamente, sem precisar tocar no HTML.

### 5. Áreas de atuação e textos
Direto em `index.html`, seções identificadas por comentários
(`Nº 001` a `Nº 006`) e por `id` (`#sobre`, `#areas`, `#equipe`...).

## Sobre o design

O fio condutor aqui é a linguagem visual de um processo em tramitação:
ficha de atendimento com borda perfurada, carimbo circular no hero,
tabela de áreas no formato de pauta processual, equipe apresentada como
crachás de identificação com código de barras decorativo, e uma barra
de "andamento" com carimbos numerados (Protocolado → Em análise →
Em andamento → Concluído) no lugar de uma timeline genérica.
