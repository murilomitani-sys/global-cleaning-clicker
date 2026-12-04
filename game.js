// Lista das 6 fases de limpeza do planeta com conteúdo educativo de Ciências e Geografia
const FASES_LIMPEZA = [
  {
    numero: 1,
    titulo: "Fase 1: Folhas Secas",
    icone: "🍂",
    descricao: "Muitas folhas acumuladas entopem bueiros e causam alagamentos nas cidades.",
    ganhoPorClique: 1,
    custoEvolucao: 15,
    textoBotaoEvoluir: "📄 Evoluir para Papel e Poeira",
    limpezaAposConcluir: 16,
    opacidadePoluicao: 0.85,
    pergunta: "Qual é a melhor atitude ecológica para resolver o acúmulo de folhas secas?",
    opcoes: [
      {
        texto: "Fazer compostagem para virar adubo natural para plantas",
        correta: true,
        explicacao: "Isso mesmo! A compostagem transforma folhas secas em adubo rico e evita que entupam os bueiros."
      },
      {
        texto: "Queimar todas as folhas no quintal",
        correta: false,
        explicacao: "Queimar folhas solta fumaça tóxica e causa poluição do ar."
      },
      {
        texto: "Jogar as folhas dentro do rio mais próximo",
        correta: false,
        explicacao: "Jogar lixo nos rios polui a água e prejudica os peixes."
      }
    ]
  },
  {
    numero: 2,
    titulo: "Fase 2: Papel e Poeira",
    icone: "📄",
    descricao: "Papéis jogados nas ruas sujam o solo e exigem o corte de mais árvores para fazer novos.",
    ganhoPorClique: 2,
    custoEvolucao: 45,
    textoBotaoEvoluir: "🧴 Evoluir para Plásticos",
    limpezaAposConcluir: 33,
    opacidadePoluicao: 0.70,
    pergunta: "Como podemos diminuir a poluição causada pelo desperdício de papel?",
    opcoes: [
      {
        texto: "Usar os dois lados da folha e enviar para a lixeira azul (reciclagem)",
        correta: true,
        explicacao: "Perfeito! Reutilizar e reciclar papel salva muitas árvores e reduz o lixo no solo."
      },
      {
        texto: "Amassar e jogar na lixeira de lixo orgânico (restos de comida)",
        correta: false,
        explicacao: "Papel sujo com restos de comida não pode mais ser reciclado."
      },
      {
        texto: "Deixar voando na rua porque a chuva desmancha",
        correta: false,
        explicacao: "Papel na rua suja a cidade e entope a rede de esgoto."
      }
    ]
  },
  {
    numero: 3,
    titulo: "Fase 3: Plásticos nos Oceanos",
    icone: "🧴",
    descricao: "Garrafas e sacolas plásticas demoram mais de 400 anos para sumir e machucam animais marinhos.",
    ganhoPorClique: 5,
    custoEvolucao: 120,
    textoBotaoEvoluir: "🥫 Evoluir para Latas de Metal",
    limpezaAposConcluir: 50,
    opacidadePoluicao: 0.55,
    pergunta: "Qual atitude ajuda a combater a poluição por plásticos na Terra?",
    opcoes: [
      {
        texto: "Usar garrafas reutilizáveis e separar plásticos na lixeira vermelha",
        correta: true,
        explicacao: "Excelente! Recusar descartáveis e reciclar na lixeira vermelha protege os rios e oceanos."
      },
      {
        texto: "Enterrar as garrafas plásticas na areia da praia",
        correta: false,
        explicacao: "O plástico enterrado continua poluindo o solo por séculos e volta para o mar."
      },
      {
        texto: "Jogar sacolas no vaso sanitário",
        correta: false,
        explicacao: "Isso entope os canos e leva microplásticos direto para os rios."
      }
    ]
  },
  {
    numero: 4,
    titulo: "Fase 4: Latas de Metal",
    icone: "🥫",
    descricao: "Metais abandonados na natureza contaminam o solo e acumulam água parada.",
    ganhoPorClique: 12,
    custoEvolucao: 280,
    textoBotaoEvoluir: "🛢️ Evoluir para Óleo e Esgoto",
    limpezaAposConcluir: 68,
    opacidadePoluicao: 0.40,
    pergunta: "O que fazer com latas de alumínio e aço para ajudar o meio ambiente?",
    opcoes: [
      {
        texto: "Lavar, amassar e colocar na lixeira amarela da coleta seletiva",
        correta: true,
        explicacao: "Muito bem! O metal pode ser reciclado infinitas vezes, economizando energia e minérios."
      },
      {
        texto: "Deixar no terreno baldio para enferrujar",
        correta: false,
        explicacao: "Latas abertas acumulam água da chuva e viram criadouros do mosquito da dengue."
      },
      {
        texto: "Jogar junto com pilhas e baterias no lixo comum",
        correta: false,
        explicacao: "Pilhas têm metais pesados tóxicos e precisam de pontos de coleta especiais."
      }
    ]
  },
  {
    numero: 5,
    titulo: "Fase 5: Óleo e Poluição da Água",
    icone: "🛢️",
    descricao: "Um único litro de óleo de cozinha jogado no ralo pode poluir milhares de litros de água limpa.",
    ganhoPorClique: 25,
    custoEvolucao: 600,
    textoBotaoEvoluir: "☢️ Evoluir para Poluição Tóxica",
    limpezaAposConcluir: 84,
    opacidadePoluicao: 0.22,
    pergunta: "Como descartar o óleo de cozinha usado sem poluir a água do planeta?",
    opcoes: [
      {
        texto: "Guardar em uma garrafa PET fechada e entregar em ponto de coleta",
        correta: true,
        explicacao: "Acertou! Esse óleo guardado pode virar sabão ecológico ou biocombustível sem sujar os rios."
      },
      {
        texto: "Despejar na pia com bastante detergente e água quente",
        correta: false,
        explicacao: "Mesmo com detergente, o óleo chega aos rios e impede a passagem de oxigênio para os peixes."
      },
      {
        texto: "Jogar direto na terra do jardim",
        correta: false,
        explicacao: "O óleo impermeabiliza o solo e mata as raízes das plantas."
      }
    ]
  },
  {
    numero: 6,
    titulo: "Fase 6: A Maior Impureza da Terra (Poluição Tóxica e Industrial)",
    icone: "☢️",
    descricao: "Fumaça tóxica e resíduos químicos aquecem o planeta. Compre o Purificador Global para salvar a Terra!",
    ganhoPorClique: 50,
    custoEvolucao: 1200,
    textoBotaoEvoluir: "🌍✨ Comprar Purificador Global (100%)",
    limpezaAposConcluir: 100,
    opacidadePoluicao: 0.0,
    pergunta: "Para manter a Terra 100% limpa e evitar o aquecimento global, qual é a solução definitiva?",
    opcoes: [
      {
        texto: "Usar energias limpas (solar e eólica), filtrar gases e reflorestar",
        correta: true,
        explicacao: "Parabéns! Energias renováveis e florestas limpam o ar e garantem o futuro do planeta!"
      },
      {
        texto: "Esconder o lixo tóxico em cavernas fundas",
        correta: false,
        explicacao: "Os resíduos químicos vazam para os lençóis de água subterrâneos."
      },
      {
        texto: "Usar mais carvão e combustíveis fósseis nas fábricas",
        correta: false,
        explicacao: "Combustíveis fósseis aumentam os gases do efeito estufa e pioram a poluição."
      }
    ]
  }
];
// Estado atual do jogo
const estadoJogo = {
  indiceFase: 0,
  dinheiro: 0,
  nivelAjudante: 0,
  custoAjudante: 10,
  limpezaPorcentagem: 0,
  tempoRestanteSegundos: 180,
  tempoInicialMs: 0,
  jogoEncerrado: false,
  desafioAberto: false
};

// Referências dos elementos da tela
const elIndicadorFase = document.getElementById("indicador-fase");
const elValorDinheiro = document.getElementById("valor-dinheiro");
const elValorTempo = document.getElementById("valor-tempo");
const elPorcentagemLimpeza = document.getElementById("porcentagem-limpeza");
const elProgressoPreenchimento = document.getElementById("progresso-preenchimento");
const elBarraProgressoAria = document.getElementById("barra-progresso-aria");

const elBotaoPlaneta = document.getElementById("botao-planeta");
const elPlanetaVisual = document.getElementById("planeta-visual");
const elNuvemPoluicao = document.getElementById("nuvem-poluicao");
const elIconeResiduoAtual = document.getElementById("icone-residuo-atual");
const elGanhoPorClique = document.getElementById("ganho-por-clique");

const elTituloFase = document.getElementById("titulo-fase");
const elDescricaoPoluicao = document.getElementById("descricao-poluicao");
const elCaixaFeedback = document.getElementById("caixa-feedback");

const elBtnComprarAjudante = document.getElementById("btn-comprar-ajudante");
const elNivelAjudante = document.getElementById("nivel-ajudante");
const elCustoAjudante = document.getElementById("custo-ajudante");

const elBtnEvoluirFase = document.getElementById("btn-evoluir-fase");
const elTextoBtnEvoluir = document.getElementById("texto-btn-evoluir");
const elSubtextoBtnEvoluir = document.getElementById("subtexto-btn-evoluir");

const elModalDesafio = document.getElementById("modal-desafio");
const elPerguntaDesafio = document.getElementById("pergunta-desafio");
const elOpcoesDesafio = document.getElementById("opcoes-desafio");
const elFeedbackDesafio = document.getElementById("feedback-desafio");

const elModalFim = document.getElementById("modal-fim");
const elIconeFim = document.getElementById("icone-fim");
const elTituloFim = document.getElementById("titulo-fim");
const elMensagemFim = document.getElementById("mensagem-fim");
const elFinalLimpeza = document.getElementById("final-limpeza");
const elFinalTempo = document.getElementById("final-tempo");
const elFinalPontos = document.getElementById("final-pontos");
const elBtnReiniciar = document.getElementById("btn-reiniciar");
const elBotaoTema = document.getElementById("botao-tema");

let intervaloRelogio = null;

function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const restoSegundos = segundos % 60;
  return `${String(minutos).padStart(2, "0")}:${String(restoSegundos).padStart(2, "0")}`;
}

function mostrarFeedback(texto, tipo = "neutro") {
  elCaixaFeedback.textContent = texto;
  elCaixaFeedback.className = `caixa-feedback ${tipo}`;
}

function atualizarInterface() {
  const faseAtual = FASES_LIMPEZA[estadoJogo.indiceFase];

  elIndicadorFase.textContent = `Fase ${faseAtual.numero} de ${FASES_LIMPEZA.length}`;
  elValorDinheiro.textContent = `R$ ${estadoJogo.dinheiro}`;
  elValorTempo.textContent = formatarTempo(estadoJogo.tempoRestanteSegundos);

  elPorcentagemLimpeza.textContent = `${estadoJogo.limpezaPorcentagem}%`;
  elProgressoPreenchimento.style.width = `${estadoJogo.limpezaPorcentagem}%`;
  elBarraProgressoAria.setAttribute("aria-valuenow", estadoJogo.limpezaPorcentagem);

  elTituloFase.textContent = faseAtual.titulo;
  elDescricaoPoluicao.textContent = faseAtual.descricao;
  elIconeResiduoAtual.textContent = faseAtual.icone;
  elGanhoPorClique.textContent = `R$ ${faseAtual.ganhoPorClique}`;

  const opacidadeBase = 0.85 - (estadoJogo.limpezaPorcentagem / 100) * 0.85;
  elNuvemPoluicao.style.opacity = Math.max(0, opacidadeBase).toFixed(2);

  elNivelAjudante.textContent = estadoJogo.nivelAjudante;
  elCustoAjudante.textContent = `R$ ${estadoJogo.custoAjudante}`;
  elBtnComprarAjudante.disabled = estadoJogo.dinheiro < estadoJogo.custoAjudante || estadoJogo.jogoEncerrado;

  elTextoBtnEvoluir.textContent = faseAtual.textoBotaoEvoluir;
  if (estadoJogo.dinheiro >= faseAtual.custoEvolucao) {
    elBtnEvoluirFase.disabled = estadoJogo.jogoEncerrado;
    elSubtextoBtnEvoluir.textContent = `Pronto! Custo: R$ ${faseAtual.custoEvolucao} (Clique para resolver)`;
  } else {
    elBtnEvoluirFase.disabled = true;
    elSubtextoBtnEvoluir.textContent = `Junte R$ ${faseAtual.custoEvolucao} para desbloquear`;
  }

  notificarAlturaPortal();
}

function clicarNoPlaneta(evento) {
  if (evento) {
    evento.stopPropagation();
  }
  if (estadoJogo.jogoEncerrado || estadoJogo.desafioAberto) return;

  const faseAtual = FASES_LIMPEZA[estadoJogo.indiceFase];
  estadoJogo.dinheiro += faseAtual.ganhoPorClique;
  atualizarInterface();
}

function comprarAjudante() {
  if (estadoJogo.jogoEncerrado || estadoJogo.dinheiro < estadoJogo.custoAjudante) return;

  estadoJogo.dinheiro -= estadoJogo.custoAjudante;
  estadoJogo.nivelAjudante += 1;
  estadoJogo.custoAjudante = Math.round(estadoJogo.custoAjudante * 1.6);

  mostrarFeedback(
    `Robô Coletor nível ${estadoJogo.nivelAjudante} ativado! Ele ajuda a recolher resíduos todo segundo.`,
    "sucesso"
  );
  atualizarInterface();
}

function abrirDesafioFase() {
  const faseAtual = FASES_LIMPEZA[estadoJogo.indiceFase];
  if (estadoJogo.dinheiro < faseAtual.custoEvolucao || estadoJogo.jogoEncerrado) return;

  estadoJogo.desafioAberto = true;
  elFeedbackDesafio.textContent = "";
  elPerguntaDesafio.textContent = faseAtual.pergunta;
  elOpcoesDesafio.innerHTML = "";

  const opcoesEmbaralhadas = [...faseAtual.opcoes].sort(() => Math.random() - 0.5);

  opcoesEmbaralhadas.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-opcao";
    botao.textContent = opcao.texto;
    botao.addEventListener("click", () => verificarRespostaDesafio(opcao));
    elOpcoesDesafio.appendChild(botao);
  });

  elModalDesafio.classList.remove("escondido");
  notificarAlturaPortal();
}

function verificarRespostaDesafio(opcao) {
  const faseAtual = FASES_LIMPEZA[estadoJogo.indiceFase];

  if (opcao.correta) {
    estadoJogo.dinheiro -= faseAtual.custoEvolucao;
    estadoJogo.limpezaPorcentagem = faseAtual.limpezaAposConcluir;
    estadoJogo.desafioAberto = false;
    elModalDesafio.classList.add("escondido");

    mostrarFeedback(`Acertou! ${opcao.explicacao}`, "sucesso");

    if (estadoJogo.indiceFase + 1 < FASES_LIMPEZA.length) {
      estadoJogo.indiceFase += 1;
      atualizarInterface();
    } else {
      atualizarInterface();
      encerrarJogo(true);
    }
  } else {
    estadoJogo.tempoRestanteSegundos = Math.max(1, estadoJogo.tempoRestanteSegundos - 5);
    elFeedbackDesafio.style.color = "var(--cor-erro)";
    elFeedbackDesafio.textContent = `Ops! ${opcao.explicacao} (-5 segundos no relógio. Tente outra opção!)`;
    atualizarInterface();
  }
}

function iniciarCicloTempo() {
  if (intervaloRelogio) clearInterval(intervaloRelogio);

  intervaloRelogio = setInterval(() => {
    if (estadoJogo.jogoEncerrado) return;

    if (estadoJogo.nivelAjudante > 0 && !estadoJogo.desafioAberto) {
      const faseAtual = FASES_LIMPEZA[estadoJogo.indiceFase];
      const ganhoAutomatico = estadoJogo.nivelAjudante * Math.max(1, Math.ceil(faseAtual.ganhoPorClique * 0.6));
      estadoJogo.dinheiro += ganhoAutomatico;
    }

    estadoJogo.tempoRestanteSegundos -= 1;

    if (estadoJogo.tempoRestanteSegundos <= 0) {
      estadoJogo.tempoRestanteSegundos = 0;
      atualizarInterface();
      encerrarJogo(false);
      return;
    }

    atualizarInterface();
  }, 1000);
}

function encerrarJogo(venceu) {
  estadoJogo.jogoEncerrado = true;
  estadoJogo.desafioAberto = false;
  elModalDesafio.classList.add("escondido");
  clearInterval(intervaloRelogio);

  const tempoUsadoSegundos = 180 - estadoJogo.tempoRestanteSegundos;
  const tempoEmMs = Math.max(1000, Date.now() - estadoJogo.tempoInicialMs);
  const pontuacaoMaxima = 1000;
  const pontos = venceu
    ? Math.min(pontuacaoMaxima, 600 + estadoJogo.tempoRestanteSegundos * 2)
    : estadoJogo.limpezaPorcentagem * 5;

  if (venceu) {
    elIconeFim.textContent = "🌍✨";
    elTituloFim.textContent = "Parabéns! Planeta 100% Salvo!";
    elMensagemFim.textContent =
      "Você limpou todas as formas de poluição e aplicou as soluções certas para proteger a Terra!";
  } else {
    elIconeFim.textContent = "🌫️🌍";
    elTituloFim.textContent = "O tempo acabou!";
    elMensagemFim.textContent =
      "A poluição tomou conta antes da limpeza total. Tente usar o Robô Coletor mais cedo na próxima tentativa!";
  }

  elFinalLimpeza.textContent = `${estadoJogo.limpezaPorcentagem}%`;
  elFinalTempo.textContent = formatarTempo(tempoUsadoSegundos);
  elFinalPontos.textContent = `${pontos} / ${pontuacaoMaxima}`;

  elModalFim.classList.remove("escondido");
  notificarAlturaPortal();

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: pontuacaoMaxima,
      timeMs: tempoEmMs,
      detail: { jogo: "salve-o-planeta" }
    },
    "*"
  );
}

function reiniciarJogo() {
  estadoJogo.indiceFase = 0;
  estadoJogo.dinheiro = 0;
  estadoJogo.nivelAjudante = 0;
  estadoJogo.custoAjudante = 10;
  estadoJogo.limpezaPorcentagem = 0;
  estadoJogo.tempoRestanteSegundos = 180;
  estadoJogo.tempoInicialMs = Date.now();
  estadoJogo.jogoEncerrado = false;
  estadoJogo.desafioAberto = false;

  elModalFim.classList.add("escondido");
  elModalDesafio.classList.add("escondido");
  mostrarFeedback("Clique no planeta para recolher folhas e juntar dinheiro para melhorias!", "neutro");

  atualizarInterface();
  iniciarCicloTempo();
}

function aplicarTema(tema) {
  const temaFinal = tema === "light" || tema === "claro" ? "claro" : "escuro";
  document.documentElement.setAttribute("data-tema", temaFinal);
  elBotaoTema.textContent = temaFinal === "claro" ? "🌙 Escuro" : "☀️ Claro";
}

function alternarTemaManual() {
  const temaAtual = document.documentElement.getAttribute("data-tema");
  aplicarTema(temaAtual === "claro" ? "escuro" : "claro");
}

function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    notificarAlturaPortal();
  }
});

window.addEventListener("resize", notificarAlturaPortal);

elBotaoPlaneta.addEventListener("click", clicarNoPlaneta);
elPlanetaVisual.addEventListener("click", clicarNoPlaneta);
elIconeResiduoAtual.addEventListener("click", clicarNoPlaneta);

elBtnComprarAjudante.addEventListener("click", comprarAjudante);
elBtnEvoluirFase.addEventListener("click", abrirDesafioFase);
elBtnReiniciar.addEventListener("click", reiniciarJogo);
elBotaoTema.addEventListener("click", alternarTemaManual);

window.addEventListener("DOMContentLoaded", () => {
  estadoJogo.tempoInicialMs = Date.now();
  atualizarInterface();
  iniciarCicloTempo();

  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});