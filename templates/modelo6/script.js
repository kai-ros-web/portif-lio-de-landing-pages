/* =========================================================================
   SCRIPT — Landing Page Advocacia (versão orgânica)
   Organizado em pequenas funções independentes, uma por funcionalidade.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  atualizarAnoRodape();
  ativarCabecalhoAoRolar();
  ativarMenuMobile();
  ativarRolagemSuave();
  ativarRevelacaoAoRolar();
  ativarFormularioContato();
  ativarBotaoWhatsApp();
});

/* ---- Ano automático no rodapé ------------------------------------------ */
function atualizarAnoRodape() {
  const elementoAno = document.getElementById('anoAtual');
  if (elementoAno) elementoAno.textContent = new Date().getFullYear();
}

/* ---- Cabeçalho ganha fundo sólido ao rolar -------------------------------- */
function ativarCabecalhoAoRolar() {
  const cabecalho = document.getElementById('cabecalho');
  if (!cabecalho) return;
  const aoRolar = () => cabecalho.classList.toggle('rolado', window.scrollY > 30);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });
}

/* ---- Menu mobile ------------------------------------------------------------ */
function ativarMenuMobile() {
  const botao = document.getElementById('botaoMenu');
  const nav = document.getElementById('navPrincipal');
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    botao.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('aberto');
      botao.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---- Rolagem suave --------------------------------------------------------- */
function ativarRolagemSuave() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (evento) => {
      const destino = document.querySelector(link.getAttribute('href'));
      if (!destino) return;
      evento.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ---- Revela seções suavemente conforme entram na tela ---------------------- */
function ativarRevelacaoAoRolar() {
  const elementos = document.querySelectorAll('.reveal');
  if (!elementos.length) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('mostrar');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach((elemento) => observador.observe(elemento));
}

/* ---- Formulário de contato: validação simples + envio simulado ------------- */
function ativarFormularioContato() {
  const formulario = document.getElementById('formularioContato');
  const status = document.getElementById('formularioStatus');
  if (!formulario) return;

  const validarCampo = (campo) => {
    const grupo = campo.closest('.form-campo');
    let valido = campo.checkValidity();

    if (campo.type === 'email' && campo.value.trim() !== '') {
      const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      valido = padraoEmail.test(campo.value.trim());
    }

    grupo.classList.toggle('campo-erro', !valido);
    return valido;
  };

  formulario.querySelectorAll('input[required], textarea[required]').forEach((campo) => {
    campo.addEventListener('blur', () => validarCampo(campo));
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const camposObrigatorios = formulario.querySelectorAll('input[required], textarea[required]');
    let formularioValido = true;
    camposObrigatorios.forEach((campo) => {
      if (!validarCampo(campo)) formularioValido = false;
    });

    if (!formularioValido) {
      status.textContent = 'Verifique os campos destacados antes de enviar.';
      status.className = 'form-status visivel erro';
      return;
    }

    /*
      Para conectar a um envio real (Formspree, EmailJS, ou backend próprio),
      troque o bloco abaixo por uma chamada fetch() ao endpoint do serviço.
      Por enquanto, o código apenas simula o envio.
    */
    const botaoEnviar = formulario.querySelector('button[type="submit"]');
    const textoOriginal = botaoEnviar.textContent;
    botaoEnviar.textContent = 'Enviando...';
    botaoEnviar.disabled = true;

    setTimeout(() => {
      status.textContent = 'Mensagem enviada. Retornaremos o contato em breve.';
      status.className = 'form-status visivel sucesso';
      formulario.reset();
      botaoEnviar.textContent = textoOriginal;
      botaoEnviar.disabled = false;
    }, 900);
  });
}

/* ---- Botão flutuante de WhatsApp -------------------------------------------
   Comportamento:
   1) Depois de alguns segundos na página, mostra sozinho um balãozinho
      de saudação (como se alguém tivesse acabado de "mandar mensagem").
   2) O balão some sozinho depois de um tempo, ou se a pessoa clicar no X,
      ou se clicar na própria bolha do WhatsApp.
   3) A bolha se expande ao passar o mouse, revelando o texto "Falar no
      WhatsApp" — só o ícone fica visível quando fechada, para não tampar
      o conteúdo da página.
   ------------------------------------------------------------------------ */
function ativarBotaoWhatsApp() {
  const balao = document.getElementById('whatsBalao');
  const botaoFechar = document.getElementById('whatsBalaoFechar');
  const bolha = document.getElementById('whatsBolha');
  if (!balao || !botaoFechar || !bolha) return;

  const TEMPO_PARA_APARECER = 4500; // ms — quanto tempo esperar antes de mostrar o balão sozinho
  const TEMPO_PARA_SUMIR = 9000;    // ms — depois de aparecer, quanto tempo até sumir sozinho

  let temporizadorSumir = null;

  const esconderBalao = () => {
    balao.classList.remove('visivel');
    if (temporizadorSumir) clearTimeout(temporizadorSumir);
  };

  const mostrarBalao = () => {
    balao.classList.add('visivel');
    temporizadorSumir = setTimeout(esconderBalao, TEMPO_PARA_SUMIR);
  };

  setTimeout(mostrarBalao, TEMPO_PARA_APARECER);

  botaoFechar.addEventListener('click', (evento) => {
    evento.preventDefault();
    esconderBalao();
  });

  bolha.addEventListener('click', () => {
    esconderBalao();
  });
}
