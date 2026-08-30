# Dr NeuroVet — Landing Page

Site estático em HTML + CSS + JavaScript puro (sem frameworks, sem build).
Mobile-first e otimizado para conversão.

## Estrutura de arquivos

```
index.html          → toda a estrutura e o texto da página
css/style.css        → todo o visual (cores, fontes, espaçamentos)
js/script.js          → menu mobile, WhatsApp, animações, etc.
images/              → fotos (hoje são placeholders — troque pelas reais)
```

## Como trocar as cores e fontes

Abra `css/style.css` e edite apenas o bloco `:root` no topo do arquivo.
Todas as cores do site (fundo, botões, textos, seções escuras) estão
centralizadas ali em variáveis — o resto do CSS não precisa ser tocado:

```css
:root {
  --color-primary: #457d82;   /* cor principal dos botões */
  --color-bg: #eef6f6;        /* fundo da página */
  ...
}
```

Para trocar as fontes, edite `--font-heading` e `--font-body` no mesmo
bloco, e troque o link do Google Fonts no `<head>` do `index.html`.

## Como trocar as imagens

Todas as fotos estão em `images/` como placeholders (indicam o tamanho
recomendado). Basta **substituir o arquivo pelo nome exato** que já
está no HTML — não precisa editar nenhum código:

| Arquivo                       | Onde aparece                    | Tamanho sugerido |
|--------------------------------|----------------------------------|-------------------|
| `hero-doctor.jpg`              | Foto principal do topo           | 800×900px         |
| `about-doctor.jpg`             | Retrato na seção "Sobre mim"     | 700×860px         |
| `avatar-doctor-small.jpg`      | Miniatura do Dr. Thiago (chat/legenda) | 120×120px   |
| `avatar-1.jpg` a `avatar-4.jpg`| Avatares "+450 atendimentos"     | 120×120px         |
| `treatment-1.jpg`              | Foto grande da seção Tratamento  | 620×520px         |
| `treatment-2.jpg`              | Foto pequena da seção Tratamento | 420×420px         |
| `final-cta-dog.jpg`            | Foto grande do banner final      | 1000×500px        |

Dica: exporte as fotos já comprimidas (JPG, qualidade ~80%) para manter
o site rápido no celular.

## Como trocar o número do WhatsApp

Todos os botões "Agende uma consulta" já geram automaticamente um link
para o WhatsApp. Para configurar, abra `js/script.js` e edite as duas
primeiras linhas úteis do arquivo:

```js
const CONFIG = {
  whatsappNumber: "5511999999999", // DDI + DDD + número, só dígitos
  defaultMessage: "Olá! Gostaria de agendar uma consulta.",
};
```

Cada botão também pode ter sua própria mensagem — isso já está definido
no HTML através do atributo `data-wa-message`.

## Como testar localmente

Como o site usa `fetch`/caminhos relativos, o ideal é abrir com um
servidor local em vez de abrir o `index.html` direto no navegador.
Se tiver Python instalado, dentro da pasta do site rode:

```
python3 -m http.server 8000
```

E acesse `http://localhost:8000` no navegador.

## Publicando o site

É um site 100% estático — basta subir a pasta inteira (mantendo as
subpastas `css/`, `js/` e `images/`) em qualquer serviço de hospedagem
(Hostinger, Vercel, Netlify, cPanel, etc.).
