let despesas = JSON.parse(localStorage.getItem("despesas")) || [];

let grafico;

function salvar() {
  localStorage.setItem("despesas", JSON.stringify(despesas));
}

function adicionarDespesa() {
  let valor = document.getElementById("valor").value;

  let categoria = document.getElementById("categoria").value;

  let data = document.getElementById("data").value;

  if (valor === "" || data === "") {
    alert("Preencha todos os campos");

    return;
  }

  let despesa = {
    valor: Number(valor),

    categoria,

    data,
  };

  despesas.push(despesa);

  salvar();

  atualizarTela();
}

function deletarDespesa(index) {
  despesas.splice(index, 1);

  salvar();

  atualizarTela();
}

function atualizarTela() {
  let lista = document.getElementById("lista");

  lista.innerHTML = "";

  let total = 0;

  despesas.forEach((d, index) => {
    let li = document.createElement("li");

    li.innerHTML = `

<span>R$ ${d.valor} - ${d.categoria} - ${d.data}</span>

<button class="delete" onclick="deletarDespesa(${index})">X</button>

`;

    lista.appendChild(li);

    total += d.valor;
  });

  document.getElementById("total").innerText = "R$ " + total;

  gerarGrafico();
}

function gerarGrafico() {
  let categorias = {};

  despesas.forEach((d) => {
    if (!categorias[d.categoria]) {
      categorias[d.categoria] = 0;
    }

    categorias[d.categoria] += d.valor;
  });

  let labels = Object.keys(categorias);

  let valores = Object.values(categorias);

  if (grafico) {
    grafico.destroy();
  }

  let ctx = document.getElementById("grafico");

  grafico = new Chart(ctx, {
    type: "doughnut",

    data: {
      labels: labels,
      datasets: [
        {
          data: valores,
        },
      ],
    },

    options: {
      plugins: {
        legend: {
          position: "top",

          labels: {
            boxWidth: 12,
            padding: 15,
            usePointStyle: true,
          },
        },
      },
    },

    layout: {
      padding: 10,
    },
  });
}

atualizarTela();
