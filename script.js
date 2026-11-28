function lerNumero(mensagem, permiteZero = false) {
  while (true) {
    const entrada = prompt(mensagem);
    if (entrada === null) {
      return null;
    }

    const normalizado = entrada.trim().replace(",", ".");
    if (normalizado === "") {
      alert("Digite um valor válido.");
      continue;
    }

    const numero = Number(normalizado);
    if (Number.isNaN(numero) || !Number.isFinite(numero)) {
      alert("Valor inválido. Digite apenas números.");
      continue;
    }

    if (permiteZero ? numero < 0 : numero <= 0) {
      alert(permiteZero ? "O valor não pode ser negativo." : "Digite um valor maior que zero.");
      continue;
    }

    return numero;
  }
}

function calcularDesconto() {
  const preco = lerNumero("Calculadora de descontos\nInforme o preço original:");
  if (preco === null) return;

  const percentual = lerNumero("Calculadora de descontos\nInforme o percentual de desconto (%):", true);
  if (percentual === null) return;

  const valorDesconto = preco * (percentual / 100);
  const precoFinal = preco - valorDesconto;

  alert(
    "Calculadora de descontos\n" +
    `Preço original: R$ ${preco.toFixed(2)}\n` +
    `Desconto (${percentual}%): R$ ${valorDesconto.toFixed(2)}\n` +
    `Preço final: R$ ${precoFinal.toFixed(2)}`
  );
}

function calcularParcelas() {
  const total = lerNumero("Calculadora de parcelas\nInforme o valor total da compra:");
  if (total === null) return;

  const parcelas = lerNumero("Calculadora de parcelas\nInforme a quantidade de parcelas:");
  if (parcelas === null) return;

  if (!Number.isInteger(parcelas)) {
    alert("A quantidade de parcelas deve ser um número inteiro.");
    return;
  }

  const valorParcela = total / parcelas;

  alert(
    "Calculadora de parcelas\n" +
    `Valor total: R$ ${total.toFixed(2)}\n` +
    `Quantidade de parcelas: ${parcelas}x\n` +
    `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
  );
}

function simularInvestimento() {
  const inicial = lerNumero("Simulador de investimentos\nInforme o valor inicial:", true);
  if (inicial === null) return;

  const aporte = lerNumero("Simulador de investimentos\nInforme o aporte mensal:", true);
  if (aporte === null) return;

  const taxaPercentual = lerNumero("Simulador de investimentos\nInforme a taxa de juros mensal (%):", true);
  if (taxaPercentual === null) return;

  const meses = lerNumero("Simulador de investimentos\nInforme o tempo em meses:");
  if (meses === null) return;

  if (!Number.isInteger(meses)) {
    alert("O tempo em meses deve ser um número inteiro.");
    return;
  }

  const taxa = taxaPercentual / 100;
  let saldo = inicial;
  let totalInvestido = inicial;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa) + aporte;
    totalInvestido += aporte;
  }

  const rendimentos = saldo - totalInvestido;

  alert(
    "Simulador de investimentos\n" +
    `Total investido: R$ ${totalInvestido.toFixed(2)}\n` +
    `Rendimentos: R$ ${rendimentos.toFixed(2)}\n` +
    `Saldo final (${meses} meses): R$ ${saldo.toFixed(2)}`
  );
}

function dividirDespesas() {
  let totalDespesas = 0;
  let qtdDespesas = 0;

  while (true) {
    const entrada = prompt(
      `Divisor de despesas\n` +
      `Despesa #${qtdDespesas + 1} (digite 0 para encerrar):`
    );

    if (entrada === null) {
      return;
    }

    const normalizado = entrada.trim().replace(",", ".");
    const valor = Number(normalizado);

    if (normalizado === "" || Number.isNaN(valor) || !Number.isFinite(valor) || valor < 0) {
      alert("Digite um valor válido igual ou maior que zero.");
      continue;
    }

    if (valor === 0) {
      break;
    }

    totalDespesas += valor;
    qtdDespesas++;
  }

  if (qtdDespesas === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const pessoas = lerNumero("Divisor de despesas\nInforme a quantidade de pessoas:");
  if (pessoas === null) return;

  if (!Number.isInteger(pessoas)) {
    alert("A quantidade de pessoas deve ser um número inteiro.");
    return;
  }

  const valorPorPessoa = totalDespesas / pessoas;

  alert(
    "Divisor de despesas\n" +
    `Total de despesas (${qtdDespesas} itens): R$ ${totalDespesas.toFixed(2)}\n` +
    `Pessoas: ${pessoas}\n` +
    `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
  );
}