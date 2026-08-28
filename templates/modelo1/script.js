/* =========================================================================
   SCRIPT — Landing Page Advocacia (versão editorial)
   Organizado em pequenas funções independentes, uma por funcionalidade.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  atualizarAnoRodape();
  ativarCabecalhoAoRolar();
  ativarMenuMobile();
  ativarRolagemSuave();
  ativarAcordeaoAreas();
  ativarAcordeaoFaq();
  ativarRevelacaoAoRolar();
  ativarFormularioContato();
});

/* ---- Ano automático no rodapé ------------------------------------------ */
function atualizarAnoRodape() {
  const elementoAno = document.getElementById('anoAtual');
  if (elementoAno) elementoAno.textContent = new Date().getFullYear();
}

/* ---- Cabeçalho ganha borda ao rolar a página ---------------------------- */
function ativarCabecalhoAoRolar() {
  const cabecalho = document.getElementById('cabecalho');
  if (!cabecalho) return;

  const aoRolar = () => cabecalho.classList.toggle('rolado', window.scrollY > 30);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });
}

/* ---- Menu mobile ---------------------------------------------------------- */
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

/* ---- Rolagem suave para links internos ------------------------------------ */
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

/* ---- Acordeão das áreas de atuação ---------------------------------------- */
function ativarAcordeaoAreas() {
  const lista = document.getElementById('listaAreas');
  if (!lista) return;

  lista.querySelectorAll('.area-linha__cabecalho').forEach((cabecalho) => {
    cabecalho.addEventListener('click', () => {
      const linha = cabecalho.closest('.area-linha');
      const jaAberta = linha.classList.contains('aberta');
      linha.classList.toggle('aberta', !jaAberta);
      cabecalho.setAttribute('aria-expanded', String(!jaAberta));
    });
  });
}

/* ---- Acordeão do FAQ (permite só um item aberto por vez) ------------------- */
function ativarAcordeaoFaq() {
  const lista = document.getElementById('listaFaq');
  if (!lista) return;

  const itens = lista.querySelectorAll('.faq-item');

  itens.forEach((item) => {
    const pergunta = item.querySelector('.faq-item__pergunta');
    pergunta.addEventListener('click', () => {
      const jaAberto = item.classList.contains('aberta');
      itens.forEach((outro) => {
        outro.classList.remove('aberta');
        outro.querySelector('.faq-item__pergunta').setAttribute('aria-expanded', 'false');
      });
      if (!jaAberto) {
        item.classList.add('aberta');
        pergunta.setAttribute('aria-expanded', 'true');
      }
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
