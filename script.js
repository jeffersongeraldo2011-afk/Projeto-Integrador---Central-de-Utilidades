function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function parseNumeroEntrada(texto, { permiteZero = false, exigeInteiro = false, rotulo = "valor" } = {}) {
  const normalizado = String(texto ?? "").trim().replace(",", ".");

  if (normalizado === "") {
    return { erro: `Informe ${rotulo}.` };
  }

  const numero = Number(normalizado);

  if (Number.isNaN(numero) || !Number.isFinite(numero)) {
    return { erro: `Valor inválido em ${rotulo}. Digite apenas números.` };
  }

  if (permiteZero ? numero < 0 : numero <= 0) {
    return {
      erro: permiteZero
        ? `${rotulo[0].toUpperCase() + rotulo.slice(1)} não pode ser negativo.`
        : `Informe um valor maior que zero para ${rotulo}.`
    };
  }

  if (exigeInteiro && !Number.isInteger(numero)) {
    return { erro: `${rotulo[0].toUpperCase() + rotulo.slice(1)} deve ser um número inteiro.` };
  }

  return { valor: numero };
}

/* Navegação entre os painéis das ferramentas */
const painelContainer = document.getElementById("painel-ferramentas");
const btnFecharPainel = document.getElementById("btn-fechar-painel");
const botoesFerramenta = document.querySelectorAll("[data-ferramenta]");
const paineisFerramenta = document.querySelectorAll(".painel-ferramenta");

function abrirFerramenta(nomeFerramenta) {
  let painelAlvo = null;

  paineisFerramenta.forEach((painel) => {
    const corresponde = painel.id === `ferramenta-${nomeFerramenta}`;
    painel.hidden = !corresponde;
    if (corresponde) {
      painelAlvo = painel;
    }
  });

  if (painelAlvo) {
    painelContainer.hidden = false;
    painelAlvo.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function fecharFerramentas() {
  painelContainer.hidden = true;
  paineisFerramenta.forEach((painel) => {
    painel.hidden = true;
  });
}

botoesFerramenta.forEach((botao) => {
  botao.addEventListener("click", () => {
    abrirFerramenta(botao.dataset.ferramenta);
  });
});

btnFecharPainel.addEventListener("click", fecharFerramentas);

/* 1. Calculadora de descontos */
const formDesconto = document.getElementById("form-desconto");
const inputPrecoOriginal = document.getElementById("preco-original");
const inputPercentualDesconto = document.getElementById("percentual-desconto");
const erroDesconto = document.getElementById("erro-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");
const btnLimparDesconto = document.getElementById("limpar-desconto");

function calcularValoresDesconto(preco, percentual) {
  const valorDesconto = preco * (percentual / 100);
  const precoFinal = preco - valorDesconto;
  return { valorDesconto, precoFinal };
}

formDesconto.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroDesconto.textContent = "";

  const precoRes = parseNumeroEntrada(inputPrecoOriginal.value, {
    permiteZero: false,
    rotulo: "o preço original"
  });
  if (precoRes.erro) {
    erroDesconto.textContent = precoRes.erro;
    return;
  }

  const percentualRes = parseNumeroEntrada(inputPercentualDesconto.value, {
    permiteZero: true,
    rotulo: "o percentual de desconto"
  });
  if (percentualRes.erro) {
    erroDesconto.textContent = percentualRes.erro;
    return;
  }

  if (percentualRes.valor > 100) {
    erroDesconto.textContent = "O percentual de desconto não pode ser maior que 100%.";
    return;
  }

  const { valorDesconto, precoFinal } = calcularValoresDesconto(precoRes.valor, percentualRes.valor);

  resultadoDesconto.innerHTML = `
    <h4>Resultado</h4>
    <div class="linha-resultado">
      <span>Preço original:</span>
      <strong>${formatarMoeda(precoRes.valor)}</strong>
    </div>
    <div class="linha-resultado">
      <span>Desconto (${percentualRes.valor}%):</span>
      <strong>${formatarMoeda(valorDesconto)}</strong>
    </div>
    <div class="linha-resultado linha-destaque">
      <span>Preço final:</span>
      <span>${formatarMoeda(precoFinal)}</span>
    </div>
  `;
});

btnLimparDesconto.addEventListener("click", () => {
  formDesconto.reset();
  erroDesconto.textContent = "";
  resultadoDesconto.innerHTML = `
    <h4>Resultado</h4>
    <p class="placeholder-resultado">Preencha os campos e clique em Calcular Desconto.</p>
  `;
});

/* 2. Calculadora de parcelas */
const formParcelas = document.getElementById("form-parcelas");
const inputValorTotalCompra = document.getElementById("valor-total-compra");
const inputQuantidadeParcelas = document.getElementById("quantidade-parcelas");
const erroParcelas = document.getElementById("erro-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");
const btnLimparParcelas = document.getElementById("limpar-parcelas");

function calcularValorParcela(total, parcelas) {
  return total / parcelas;
}

formParcelas.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroParcelas.textContent = "";

  const totalRes = parseNumeroEntrada(inputValorTotalCompra.value, {
    permiteZero: false,
    rotulo: "o valor total da compra"
  });
  if (totalRes.erro) {
    erroParcelas.textContent = totalRes.erro;
    return;
  }

  const parcelasRes = parseNumeroEntrada(inputQuantidadeParcelas.value, {
    permiteZero: false,
    exigeInteiro: true,
    rotulo: "a quantidade de parcelas"
  });
  if (parcelasRes.erro) {
    erroParcelas.textContent = parcelasRes.erro;
    return;
  }

  const valorParcela = calcularValorParcela(totalRes.valor, parcelasRes.valor);

  resultadoParcelas.innerHTML = `
    <h4>Resultado</h4>
    <div class="linha-resultado">
      <span>Valor total:</span>
      <strong>${formatarMoeda(totalRes.valor)}</strong>
    </div>
    <div class="linha-resultado">
      <span>Quantidade de parcelas:</span>
      <strong>${parcelasRes.valor}x</strong>
    </div>
    <div class="linha-resultado linha-destaque">
      <span>Valor de cada parcela:</span>
      <span>${formatarMoeda(valorParcela)}</span>
    </div>
  `;
});

btnLimparParcelas.addEventListener("click", () => {
  formParcelas.reset();
  erroParcelas.textContent = "";
  resultadoParcelas.innerHTML = `
    <h4>Resultado</h4>
    <p class="placeholder-resultado">Preencha os campos e clique em Calcular Parcelas.</p>
  `;
});

/* 3. Simulador de investimentos */
const formInvestimento = document.getElementById("form-investimento");
const inputValorInicial = document.getElementById("valor-inicial");
const inputAporteMensal = document.getElementById("aporte-mensal");
const inputTaxaMensal = document.getElementById("taxa-mensal");
const inputTempoMeses = document.getElementById("tempo-meses");
const erroInvestimento = document.getElementById("erro-investimento");
const resultadoInvestimento = document.getElementById("resultado-investimento");
const btnLimparInvestimento = document.getElementById("limpar-investimento");

function simularEvolucaoInvestimento(inicial, aporte, taxaPercentual, meses) {
  const taxa = taxaPercentual / 100;
  let saldo = inicial;
  let totalInvestido = inicial;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa) + aporte;
    totalInvestido += aporte;
  }

  const rendimentos = saldo - totalInvestido;
  return { saldo, totalInvestido, rendimentos };
}

formInvestimento.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroInvestimento.textContent = "";

  const inicialRes = parseNumeroEntrada(inputValorInicial.value, {
    permiteZero: true,
    rotulo: "o valor inicial"
  });
  if (inicialRes.erro) {
    erroInvestimento.textContent = inicialRes.erro;
    return;
  }

  const aporteRes = parseNumeroEntrada(inputAporteMensal.value, {
    permiteZero: true,
    rotulo: "o aporte mensal"
  });
  if (aporteRes.erro) {
    erroInvestimento.textContent = aporteRes.erro;
    return;
  }

  const taxaRes = parseNumeroEntrada(inputTaxaMensal.value, {
    permiteZero: true,
    rotulo: "a taxa de rendimento mensal"
  });
  if (taxaRes.erro) {
    erroInvestimento.textContent = taxaRes.erro;
    return;
  }

  const mesesRes = parseNumeroEntrada(inputTempoMeses.value, {
    permiteZero: false,
    exigeInteiro: true,
    rotulo: "o tempo em meses"
  });
  if (mesesRes.erro) {
    erroInvestimento.textContent = mesesRes.erro;
    return;
  }

  const { saldo, totalInvestido, rendimentos } = simularEvolucaoInvestimento(
    inicialRes.valor,
    aporteRes.valor,
    taxaRes.valor,
    mesesRes.valor
  );

  resultadoInvestimento.innerHTML = `
    <h4>Resultado da Simulação</h4>
    <div class="linha-resultado">
      <span>Total investido:</span>
      <strong>${formatarMoeda(totalInvestido)}</strong>
    </div>
    <div class="linha-resultado">
      <span>Rendimentos obtidos:</span>
      <strong>${formatarMoeda(rendimentos)}</strong>
    </div>
    <div class="linha-resultado linha-destaque">
      <span>Saldo final (${mesesRes.valor} meses):</span>
      <span>${formatarMoeda(saldo)}</span>
    </div>
  `;
});

btnLimparInvestimento.addEventListener("click", () => {
  formInvestimento.reset();
  erroInvestimento.textContent = "";
  resultadoInvestimento.innerHTML = `
    <h4>Resultado da Simulação</h4>
    <p class="placeholder-resultado">Preencha os campos e clique em Simular Investimento.</p>
  `;
});

/* 4. Divisor de despesas (Array de objetos + atualização dinâmica) */
const despesas = [];

const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const inputDescricaoDespesa = document.getElementById("descricao-despesa");
const inputValorDespesa = document.getElementById("valor-despesa");
const inputQuantidadePessoas = document.getElementById("quantidade-pessoas");
const erroDespesa = document.getElementById("erro-despesa");
const listaDespesasEl = document.getElementById("lista-despesas");
const resultadoDespesasEl = document.getElementById("resultado-despesas");
const btnLimparDespesas = document.getElementById("limpar-despesas");

function calcularTotalDespesas(lista) {
  let total = 0;
  for (let i = 0; i < lista.length; i++) {
    total += lista[i].valor;
  }
  return total;
}

function renderizarDivisorDespesas() {
  listaDespesasEl.innerHTML = "";

  if (despesas.length === 0) {
    listaDespesasEl.innerHTML = `<li class="item-vazio">Nenhuma despesa cadastrada ainda.</li>`;
  } else {
    despesas.forEach((item, indice) => {
      const li = document.createElement("li");
      li.className = "item-despesa";

      const infoDiv = document.createElement("div");
      infoDiv.className = "item-despesa-info";

      const spanDescricao = document.createElement("span");
      spanDescricao.className = "item-despesa-descricao";
      spanDescricao.textContent = item.descricao;

      const spanValor = document.createElement("span");
      spanValor.className = "item-despesa-valor";
      spanValor.textContent = formatarMoeda(item.valor);

      infoDiv.appendChild(spanDescricao);
      infoDiv.appendChild(spanValor);

      const btnRemover = document.createElement("button");
      btnRemover.type = "button";
      btnRemover.className = "botao-remover";
      btnRemover.textContent = "Remover";
      btnRemover.setAttribute("aria-label", `Remover despesa ${item.descricao}`);
      btnRemover.addEventListener("click", () => {
        despesas.splice(indice, 1);
        renderizarDivisorDespesas();
      });

      li.appendChild(infoDiv);
      li.appendChild(btnRemover);
      listaDespesasEl.appendChild(li);
    });
  }

  const pessoasRes = parseNumeroEntrada(inputQuantidadePessoas.value, {
    permiteZero: false,
    exigeInteiro: true,
    rotulo: "a quantidade de pessoas"
  });

  if (despesas.length === 0) {
    resultadoDespesasEl.innerHTML = `
      <h4>Resumo da Divisão</h4>
      <p class="placeholder-resultado">Adicione despesas e informe a quantidade de pessoas.</p>
    `;
    return;
  }

  const totalDespesas = calcularTotalDespesas(despesas);

  if (pessoasRes.erro) {
    resultadoDespesasEl.innerHTML = `
      <h4>Resumo da Divisão</h4>
      <div class="linha-resultado">
        <span>Total das despesas (${despesas.length} ${despesas.length === 1 ? "item" : "itens"}):</span>
        <strong>${formatarMoeda(totalDespesas)}</strong>
      </div>
      <p class="mensagem-erro">${pessoasRes.erro}</p>
    `;
    return;
  }

  const valorPorPessoa = totalDespesas / pessoasRes.valor;

  resultadoDespesasEl.innerHTML = `
    <h4>Resumo da Divisão</h4>
    <div class="linha-resultado">
      <span>Total das despesas (${despesas.length} ${despesas.length === 1 ? "item" : "itens"}):</span>
      <strong>${formatarMoeda(totalDespesas)}</strong>
    </div>
    <div class="linha-resultado">
      <span>Quantidade de pessoas:</span>
      <strong>${pessoasRes.valor}</strong>
    </div>
    <div class="linha-resultado linha-destaque">
      <span>Valor por pessoa:</span>
      <span>${formatarMoeda(valorPorPessoa)}</span>
    </div>
  `;
}

formAdicionarDespesa.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroDespesa.textContent = "";

  const descricaoLimpa = inputDescricaoDespesa.value.trim();
  if (descricaoLimpa === "") {
    erroDespesa.textContent = "Informe a descrição da despesa.";
    return;
  }

  const valorRes = parseNumeroEntrada(inputValorDespesa.value, {
    permiteZero: false,
    rotulo: "o valor da despesa"
  });
  if (valorRes.erro) {
    erroDespesa.textContent = valorRes.erro;
    return;
  }

  despesas.push({
    descricao: descricaoLimpa,
    valor: valorRes.valor
  });

  inputDescricaoDespesa.value = "";
  inputValorDespesa.value = "";
  inputDescricaoDespesa.focus();

  renderizarDivisorDespesas();
});

inputQuantidadePessoas.addEventListener("input", renderizarDivisorDespesas);

btnLimparDespesas.addEventListener("click", () => {
  despesas.length = 0;
  erroDespesa.textContent = "";
  renderizarDivisorDespesas();
});

renderizarDivisorDespesas();