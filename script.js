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

function calcularTotalDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function formatarDetalhamentoDespesas(listaDespesas) {
  let detalhamento = "";
  for (let i = 0; i < listaDespesas.length; i++) {
    detalhamento += `- ${listaDespesas[i].descricao}: R$ ${listaDespesas[i].valor.toFixed(2)}\n`;
  }
  return detalhamento;
}

function dividirDespesas() {
  const despesas = [];
  let continuar = true;

  do {
    const entradaDescricao = prompt(
      `Divisor de despesas\n` +
      `Despesa #${despesas.length + 1} - Informe a descrição (ou deixe vazio/Cancele para encerrar):`
    );

    if (entradaDescricao === null || entradaDescricao.trim() === "") {
      continuar = false;
    } else {
      const descricaoLimpa = entradaDescricao.trim();
      const valor = lerNumero(`Divisor de despesas\nInforme o valor de "${descricaoLimpa}":`);

      if (valor === null) {
        continuar = false;
      } else {
        despesas.push({
          descricao: descricaoLimpa,
          valor: valor
        });
        continuar = confirm("Deseja adicionar outra despesa?");
      }
    }
  } while (continuar);

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const pessoas = lerNumero("Divisor de despesas\nInforme a quantidade de pessoas:");
  if (pessoas === null) return;

  if (!Number.isInteger(pessoas) || pessoas <= 0) {
    alert("A quantidade de pessoas deve ser um número inteiro maior que zero.");
    return;
  }

  const totalDespesas = calcularTotalDespesas(despesas);
  const valorPorPessoa = totalDespesas / pessoas;
  const detalhamento = formatarDetalhamentoDespesas(despesas);

  alert(
    "Divisor de despesas\n" +
    detalhamento +
    `\nTotal de despesas (${despesas.length} itens): R$ ${totalDespesas.toFixed(2)}\n` +
    `Pessoas: ${pessoas}\n` +
    `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
  );
}