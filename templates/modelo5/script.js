/* ============================================================
   CONFIGURAÇÕES DO ESCRITÓRIO
   Mude apenas os valores abaixo — o site inteiro se atualiza
   sozinho (cabeçalho, rodapé, botões de WhatsApp, e-mail, etc.).
   ============================================================ */
const CONFIG = {
  nomeEscritorio: "Cordeiro Martins",
  nomeCompleto:   "Cordeiro Martins Advogados Associados",

  // Número do WhatsApp com código do país e DDD, somente números.
  // Exemplo para (11) 99999-9999 -> "5511999999999"
  whatsapp: "5511999999999",
  whatsappMensagem: "Olá! Vim pelo site e gostaria de agendar uma conversa.",

  telefone: "(11) 4002-8922",
  email:    "contato@cordeiromartins.adv.br",
  endereco: "Av. Paulista, 1000 — Conj. 12 — São Paulo/SP",

  anoFundacao: 2012,
};

/* Depoimentos exibidos no fichário da seção Nº 005 */
const DEPOIMENTOS = [
  {
    texto: "Fui atendida pela área de família com uma clareza que eu não esperava. Sabia exatamente em que fase o processo estava.",
    autor: "Camila R. — Cliente desde 2023",
  },
  {
    texto: "Como empresa, precisávamos de segurança jurídica rápida. O time entendeu o negócio antes de sugerir qualquer cláusula.",
    autor: "Diego F. — Sócio de startup atendida",
  },
  {
    texto: "O acompanhamento no processo trabalhista foi constante. Nunca precisei ligar para saber uma novidade.",
    autor: "Marcos P. — Cliente desde 2021",
  },
];


document.addEventListener("DOMContentLoaded", () => {
  preencherConfiguracoes();
  montarLinksWhatsapp();
  ativarMenuMobile();
  ativarRevelacaoAoRolar();
  ativarContadores();
  ativarFichario();
  ativarBotaoTopo();
  ativarFormularioParaWhatsapp();
  document.getElementById("anoAtual").textContent = new Date().getFullYear();
});


/* ---- Preenche todo texto marcado com data-config a partir de CONFIG ---- */
function preencherConfiguracoes(){
  document.querySelectorAll("[data-config]").forEach((el) => {
    const chave = el.getAttribute("data-config");
    if (CONFIG[chave] === undefined) return;

    if (el.hasAttribute("data-config-href")){
      const tipo = el.getAttribute("data-config-href"); // ex: "mailto"
      el.setAttribute("href", `${tipo}:${CONFIG[chave]}`);
      el.textContent = CONFIG[chave];
    } else {
      el.textContent = CONFIG[chave];
    }
  });
}


/* ---- Monta todos os links "data-whatsapp-link" com número + mensagem ---- */
function montarLinksWhatsapp(){
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMensagem)}`;
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", url);
  });
}


/* ---- Menu mobile ---- */
function ativarMenuMobile(){
  const botao = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (!botao || !nav) return;

  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    });
  });
}


/* ---- Revela elementos suavemente conforme entram na tela ---- */
function ativarRevelacaoAoRolar(){
  const alvos = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)){
    alvos.forEach((el) => el.classList.add("em-vista"));
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting){
          entrada.target.classList.add("em-vista");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  alvos.forEach((el) => observador.observe(el));
}


/* ---- Anima os números da ficha de estatísticas do hero ---- */
function ativarContadores(){
  const contadores = document.querySelectorAll("[data-contador]");
  if (!contadores.length) return;

  const anima = (el) => {
    const alvo = parseInt(el.getAttribute("data-contador"), 10) || 0;
    const duracao = 1400;
    const inicio = performance.now();

    function passo(agora){
      const progresso = Math.min((agora - inicio) / duracao, 1);
      const facilitado = 1 - Math.pow(1 - progresso, 3);
      el.textContent = Math.round(facilitado * alvo);
      if (progresso < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  };

  if (!("IntersectionObserver" in window)){
    contadores.forEach(anima);
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting){
          anima(entrada.target);
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  contadores.forEach((el) => observador.observe(el));
}


/* ---- Fichário de depoimentos (troca a ficha da frente) ---- */
function ativarFichario(){
  const texto = document.getElementById("depoimentoTexto");
  const autor = document.getElementById("depoimentoAutor");
  const ficha = document.getElementById("fichaAtual");
  const anterior = document.getElementById("depoimentoAnterior");
  const proximo = document.getElementById("depoimentoProximo");
  if (!texto || !autor || !ficha) return;

  let indice = 0;

  function mostrar(novoIndice){
    indice = (novoIndice + DEPOIMENTOS.length) % DEPOIMENTOS.length;
    ficha.style.opacity = 0;
    setTimeout(() => {
      texto.textContent = `“${DEPOIMENTOS[indice].texto}”`;
      autor.textContent = DEPOIMENTOS[indice].autor;
      ficha.style.opacity = 1;
    }, 200);
  }

  anterior?.addEventListener("click", () => mostrar(indice - 1));
  proximo?.addEventListener("click", () => mostrar(indice + 1));

  setInterval(() => mostrar(indice + 1), 7000);
}


/* ---- Mostra/esconde o botão de voltar ao topo ---- */
function ativarBotaoTopo(){
  const botao = document.getElementById("botaoTopo");
  if (!botao) return;

  window.addEventListener("scroll", () => {
    botao.classList.toggle("visivel", window.scrollY > 500);
  });

  botao.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* ---- Formulário de contato: monta a mensagem e abre o WhatsApp ---- */
function ativarFormularioParaWhatsapp(){
  const formulario = document.getElementById("formularioContato");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = formulario.nome.value.trim();
    const area = formulario.area.value;
    const mensagem = formulario.mensagem.value.trim();

    const texto =
      `Olá! Meu nome é ${nome}.\n` +
      `Área de interesse: ${area}.\n` +
      `Mensagem: ${mensagem}`;

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener");
  });
}
