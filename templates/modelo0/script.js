/* =========================================================================
   SCRIPT — Landing Page Advocacia
   Organizado em pequenas funções independentes, uma por funcionalidade.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  atualizarAnoRodape();
  ativarCabecalhoAoRolar();
  ativarMenuMobile();
  ativarRolagemSuave();
  ativarSelo();
  ativarContadores();
  ativarCarrosselDepoimentos();
  ativarRevelacaoAoRolar();
  ativarFormularioContato();
});

/* ---- Ano automático no rodapé ------------------------------------------ */
function atualizarAnoRodape() {
  const elementoAno = document.getElementById('anoAtual');
  if (elementoAno) elementoAno.textContent = new Date().getFullYear();
}

/* ---- Cabeçalho ganha fundo sólido ao rolar a página --------------------- */
function ativarCabecalhoAoRolar() {
  const cabecalho = document.getElementById('cabecalho');
  if (!cabecalho) return;

  const aoRolar = () => {
    cabecalho.classList.toggle('rolado', window.scrollY > 40);
  };
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });
}

/* ---- Menu mobile (abrir/fechar) ----------------------------------------- */
function ativarMenuMobile() {
  const botao = document.getElementById('botaoMenu');
  const nav = document.getElementById('navPrincipal');
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    botao.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
  });

  // fecha o menu ao clicar em qualquer link
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('aberto');
      botao.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---- Rolagem suave para os links internos (fallback extra ao CSS) ------- */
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

/* ---- Selo/carimbo: pequena animação de "carimbada" ao clicar ------------ */
function ativarSelo() {
  const selo = document.getElementById('selo');
  if (!selo) return;

  selo.addEventListener('click', () => {
    selo.classList.add('pressionado');
    setTimeout(() => selo.classList.remove('pressionado'), 180);

    const destino = document.querySelector('#contato');
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* ---- Contadores animados nas credenciais do hero ------------------------- */
function ativarContadores() {
  const elementos = document.querySelectorAll('[data-contador]');
  if (!elementos.length) return;

  const animarContador = (elemento) => {
    const alvo = parseInt(elemento.getAttribute('data-contador'), 10) || 0;
    const duracao = 1400;
    const inicio = performance.now();

    const passo = (agora) => {
      const progresso = Math.min((agora - inicio) / duracao, 1);
      const valorAtual = Math.floor(progresso * alvo);
      elemento.textContent = valorAtual;
      if (progresso < 1) requestAnimationFrame(passo);
      else elemento.textContent = alvo;
    };
    requestAnimationFrame(passo);
  };

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.6 });

  elementos.forEach((elemento) => observador.observe(elemento));
}

/* ---- Carrossel de depoimentos com swipe --------------------------------- */
function ativarCarrosselDepoimentos() {
  const depoimentos = document.querySelectorAll('.depoimento');
  const pontos = document.querySelectorAll('.depoimentos__ponto');
  const carrossel = document.querySelector('.depoimentos__carrossel');
  if (!depoimentos.length || !carrossel) return;

  let indiceAtual = 0;
  let temporizador = null;

  // Variáveis para controle do toque
  let toqueInicioX = 0;
  let toqueFimX = 0;
  let estaTocando = false;

  const mostrarDepoimento = (indice) => {
    // Limita o índice
    indice = Math.max(0, Math.min(indice, depoimentos.length - 1));
    depoimentos.forEach((el, i) => el.classList.toggle('ativo', i === indice));
    pontos.forEach((el, i) => el.classList.toggle('ativo', i === indice));
    indiceAtual = indice;
  };

  const proximoDepoimento = () => {
    mostrarDepoimento(indiceAtual + 1);
  };

  const anteriorDepoimento = () => {
    mostrarDepoimento(indiceAtual - 1);
  };

  const iniciarAutoplay = () => {
    pararAutoplay();
    temporizador = setInterval(proximoDepoimento, 6000);
  };

  const pararAutoplay = () => {
    if (temporizador) {
      clearInterval(temporizador);
      temporizador = null;
    }
  };

  // ---- Eventos de toque (swipe) ----
  carrossel.addEventListener('touchstart', (e) => {
    toqueInicioX = e.changedTouches[0].screenX;
    estaTocando = true;
    pararAutoplay(); // pausa enquanto o usuário interage
  }, { passive: true });

  carrossel.addEventListener('touchmove', (e) => {
    // Impede a rolagem da página se o movimento for predominantemente horizontal
    const deltaX = Math.abs(e.changedTouches[0].screenX - toqueInicioX);
    const deltaY = Math.abs(e.changedTouches[0].screenY - e.changedTouches[0].screenY); // não usado
    // Poderia usar deltaY se quisesse, mas deixamos simples
  }, { passive: true });

  carrossel.addEventListener('touchend', (e) => {
    toqueFimX = e.changedTouches[0].screenX;
    const diff = toqueFimX - toqueInicioX;
    const limite = 40; // sensibilidade mínima para considerar swipe

    if (Math.abs(diff) > limite) {
      if (diff > 0) {
        // Deslizou para a direita → depoimento anterior
        anteriorDepoimento();
      } else {
        // Deslizou para a esquerda → próximo depoimento
        proximoDepoimento();
      }
    }

    estaTocando = false;
    // Reinicia o autoplay após 4 segundos de inatividade
    setTimeout(() => {
      if (!estaTocando) iniciarAutoplay();
    }, 4000);
  }, { passive: true });

  // ---- Clique nos pontos ----
  pontos.forEach((ponto) => {
    ponto.addEventListener('click', () => {
      const indice = parseInt(ponto.getAttribute('data-indice'), 10);
      mostrarDepoimento(indice);
      pararAutoplay();
      iniciarAutoplay();
    });
  });

  // Inicia o autoplay
  iniciarAutoplay();
}

/* ---- Revela seções suavemente conforme entram na tela -------------------- */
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

/* ---- Formulário de contato: validação simples + envio simulado ----------- */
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
      AQUI é onde você conecta o formulário a um envio real.
      Este projeto é só HTML/CSS/JS estático, então não há backend embutido.
      Duas formas simples de fazer o envio funcionar de verdade:

      1) Serviço de e-mail para formulários estáticos (ex.: Formspree, EmailJS):
         troque o bloco abaixo por uma chamada fetch() para o endpoint do serviço.

      2) Botão "mailto": troque o <form> por um link
         mailto:contato@seudominio.com?subject=Contato do site

      Por enquanto, o código abaixo apenas simula o envio.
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
