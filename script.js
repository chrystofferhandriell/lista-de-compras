 // ARRAY
    let listaCompras = [];

    // FUNÇÃO
    function adicionarProduto() {
      const input = document.getElementById("produtoInput");
      const nomeProduto = input.value.trim();

      // VALIDAÇÃO
      if (nomeProduto === "") {
        alert("Digite algum produto!");
        return;
      }

      // ADICIONA AO ARRAY
      listaCompras.push(nomeProduto);

      // LIMPA INPUT
      input.value = "";

      // ATUALIZA LISTA
      renderLista();
    }

    function limparLista() {
  if (listaCompras.length === 0) return;

  const confirmar = confirm("Deseja limpar toda a lista?");

  if (confirmar) {
    listaCompras = [];
    renderLista();
  }
}

    // RENDER
    function renderLista() {
      const ul = document.getElementById("lista");

      // limpa lista
      ul.innerHTML = "";

      // recria lista
      listaCompras.forEach(produto => {
        const li = document.createElement("li");
        li.textContent = produto;
        ul.appendChild(li);
      });
    }