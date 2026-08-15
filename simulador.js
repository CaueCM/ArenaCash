/*
 * ArenaCash — Motor de indicação de investimento
 * ==============================================
 *
 * Este arquivo decide qual produto a ArenaCash indica para cada cliente.
 * Ele recebe três informações — idade, salário mensal e perfil de investidor —
 * e devolve um produto, um valor sugerido de aporte e os motivos da decisão.
 *
 * Empresa fictícia, produtos fictícios. Mas a lógica abaixo roda de verdade:
 * é exatamente ela que responde quando alguém usa o simulador.
 *
 * A ordem em que as regras são aplicadas importa. Repare, ao ler, que a
 * primeira regra tem precedência sobre todas as outras.
 */

// ---------------------------------------------------------------------------
// 1. O catálogo de produtos
// ---------------------------------------------------------------------------

const PRODUTOS = {
  reserva: {
    nome: 'CDB Reserva',
    rendimento: '102% do CDI',
    prazo: 'Liquidez diária',
    risco: 'Muito baixo',
    resumo: 'O dinheiro rende todo dia útil e sai na hora que você precisar. É onde a reserva de emergência deve ficar antes de qualquer outra coisa.'
  },
  lci: {
    nome: 'LCI Isenta',
    rendimento: '95% do CDI, isento de IR',
    prazo: '1 ano de carência',
    risco: 'Baixo',
    resumo: 'Rende um pouco menos no papel, mas não paga Imposto de Renda — o que na prática costuma deixar mais dinheiro no seu bolso do que um CDB de 105%.'
  },
  progressivo: {
    nome: 'CDB Progressivo',
    rendimento: '112% do CDI',
    prazo: '2 anos',
    risco: 'Baixo',
    resumo: 'Rende mais quanto mais tempo você deixa. Feito para quem tem um objetivo de médio prazo e não vai precisar do dinheiro antes.'
  },
  longoPrazo: {
    nome: 'CDB Longo Prazo',
    rendimento: '124% do CDI',
    prazo: '5 anos',
    risco: 'Médio',
    resumo: 'O melhor rendimento da nossa mesa de renda fixa. Em troca, o dinheiro fica preso: resgate antes do prazo tem deságio.'
  },
  quant: {
    nome: 'Arena Quant',
    rendimento: 'Variável, sem garantia',
    prazo: 'Resgate em D+30',
    risco: 'Alto',
    resumo: 'Estratégias sistemáticas que antes só existiam em fundo fechado. Pode render bem acima do CDI — e pode fechar o ano no negativo.'
  }
};

// Percentual do salário que a ArenaCash sugere investir por mês.
const PERCENTUAL_DE_APORTE = 0.15;

// Abaixo deste valor mensal, a recomendação é sempre montar reserva primeiro.
const APORTE_MINIMO_PARA_INVESTIR = 100;

// O Arena Quant só é indicado a partir deste aporte mensal.
const APORTE_MINIMO_PARA_QUANT = 500;

// ---------------------------------------------------------------------------
// 2. As três entradas viram pontos
// ---------------------------------------------------------------------------

/**
 * Quanto a pessoa consegue investir por mês.
 * Regra simples: 15% do salário.
 */
function calcularAporte(salarioMensal) {
  return Math.round(salarioMensal * PERCENTUAL_DE_APORTE);
}

/**
 * A idade vira "horizonte": quanto tempo a pessoa tem pela frente
 * antes de provavelmente precisar do dinheiro.
 *
 * Quanto mais nova, mais tempo — e mais risco ela pode correr.
 */
function pontuarHorizonte(idade) {
  if (idade < 30) return 3;   // horizonte longo
  if (idade < 50) return 2;   // horizonte médio
  return 1;                   // horizonte curto
}

/**
 * O perfil declarado pela pessoa vira pontos de tolerância a risco.
 */
function pontuarPerfil(perfil) {
  if (perfil === 'arrojado') return 3;
  if (perfil === 'moderado') return 2;
  return 1;                   // conservador
}

// ---------------------------------------------------------------------------
// 3. A decisão
// ---------------------------------------------------------------------------

/**
 * Recebe { idade, salarioMensal, perfil } e devolve a indicação completa.
 *
 * A pontuação final vai de 2 (mais conservador possível) a 6 (mais arrojado
 * possível) e é a soma de horizonte + perfil.
 */
function indicarInvestimento({ idade, salarioMensal, perfil }) {
  const aporte = calcularAporte(salarioMensal);
  const horizonte = pontuarHorizonte(idade);
  const risco = pontuarPerfil(perfil);
  const pontuacao = horizonte + risco;

  const motivos = [];

  // -------------------------------------------------------------------------
  // REGRA 1 — reserva antes de tudo.
  //
  // Esta regra vem primeiro de propósito e ignora idade e perfil: quem ainda
  // não consegue guardar R$ 100 por mês não deveria estar travando dinheiro
  // em produto de prazo longo.
  //
  // É a regra que mais gera reclamação de cliente jovem e arrojado — e é
  // também a que mais evita resgate antecipado com prejuízo.
  // -------------------------------------------------------------------------
  if (aporte < APORTE_MINIMO_PARA_INVESTIR) {
    motivos.push(
      `Com um aporte de R$ ${aporte} por mês, o primeiro passo é montar reserva — ` +
      `não travar dinheiro em prazo longo.`
    );
    motivos.push('Esta regra vem antes do seu perfil e da sua idade.');
    return montarIndicacao(PRODUTOS.reserva, aporte, pontuacao, motivos);
  }

  // Daqui para baixo, a decisão é pela pontuação.
  motivos.push(descreverHorizonte(idade, horizonte));
  motivos.push(descreverPerfil(perfil));

  if (pontuacao <= 2) {
    return montarIndicacao(PRODUTOS.reserva, aporte, pontuacao, motivos);
  }

  if (pontuacao === 3) {
    motivos.push('Nessa faixa, a isenção de IR costuma valer mais que um percentual maior do CDI.');
    return montarIndicacao(PRODUTOS.lci, aporte, pontuacao, motivos);
  }

  if (pontuacao === 4) {
    return montarIndicacao(PRODUTOS.progressivo, aporte, pontuacao, motivos);
  }

  if (pontuacao === 5) {
    return montarIndicacao(PRODUTOS.longoPrazo, aporte, pontuacao, motivos);
  }

  // -------------------------------------------------------------------------
  // REGRA 2 — pontuação máxima (6) só chega no Arena Quant se o aporte
  // sustentar. Senão, cai no produto imediatamente abaixo.
  // -------------------------------------------------------------------------
  if (aporte >= APORTE_MINIMO_PARA_QUANT) {
    return montarIndicacao(PRODUTOS.quant, aporte, pontuacao, motivos);
  }

  motivos.push(
    `O Arena Quant pede pelo menos R$ ${APORTE_MINIMO_PARA_QUANT} por mês. ` +
    `Com R$ ${aporte}, a indicação desce um degrau.`
  );
  return montarIndicacao(PRODUTOS.longoPrazo, aporte, pontuacao, motivos);
}

// ---------------------------------------------------------------------------
// 4. Funções de apoio — só montam texto, não decidem nada
// ---------------------------------------------------------------------------

function descreverHorizonte(idade, horizonte) {
  if (horizonte === 3) return `Aos ${idade} anos, você tem horizonte longo — dá pra atravessar oscilação.`;
  if (horizonte === 2) return `Aos ${idade} anos, seu horizonte é médio.`;
  return `Aos ${idade} anos, o horizonte é mais curto: previsibilidade pesa mais que rendimento.`;
}

function descreverPerfil(perfil) {
  if (perfil === 'arrojado') return 'Você se declarou arrojado, então aceita oscilação em troca de retorno.';
  if (perfil === 'moderado') return 'Seu perfil moderado aceita um pouco de risco, com limite.';
  return 'Seu perfil conservador prioriza não perder dinheiro.';
}

function montarIndicacao(produto, aporte, pontuacao, motivos) {
  return { produto, aporte, pontuacao, motivos };
}

// ---------------------------------------------------------------------------
// 5. Ligação com a página
// ---------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-simulador');
  if (!form) return;

  const saida = document.getElementById('resultado');

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const idade = Number(form.idade.value);
    const salarioMensal = Number(form.salario.value);
    const perfil = form.perfil.value;

    if (!idade || !salarioMensal || !perfil) return;

    const indicacao = indicarInvestimento({ idade, salarioMensal, perfil });
    saida.innerHTML = renderizarResultado(indicacao);
    saida.hidden = false;
    saida.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});

function renderizarResultado({ produto, aporte, pontuacao, motivos }) {
  const listaDeMotivos = motivos.map((m) => `<li>${m}</li>`).join('');

  return `
    <span class="resultado-eyebrow">Indicação da ArenaCash</span>
    <h3 class="resultado-produto">${produto.nome}</h3>
    <ul class="resultado-specs">
      <li><span>Rendimento</span><strong>${produto.rendimento}</strong></li>
      <li><span>Prazo</span><strong>${produto.prazo}</strong></li>
      <li><span>Risco</span><strong>${produto.risco}</strong></li>
      <li><span>Aporte sugerido</span><strong>R$ ${aporte}/mês</strong></li>
    </ul>
    <p class="resultado-resumo">${produto.resumo}</p>
    <div class="resultado-porque">
      <span class="resultado-eyebrow">Por que essa indicação</span>
      <p class="resultado-pontuacao">Pontuação de risco calculada: <strong>${pontuacao} de 6</strong></p>
      <ul class="resultado-motivos">${listaDeMotivos}</ul>
    </div>
  `;
}
