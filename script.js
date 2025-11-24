let cardContainer = document.querySelector(".card-container");
let dados = []

async function buscarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa o container para evitar duplicatas
    for (let dado of dados) {
        let article = document.createElement("article")
        article.classList.add("card")
        article.innerHTML = `
          <img src="${dado.imagem}" alt="Capa do jogo ${dado.nome}">
          <h2>${dado.nome}</h2>
          <p>${dado.ano}</p>
          <p>${dado.descricao}</p>
          <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

function iniciarBusca() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keyup', () => {
        const termoBusca = searchInput.value.toLowerCase();

        const dadosFiltrados = dados.filter(dado => {
            return dado.nome.toLowerCase().includes(termoBusca) ||
                   dado.descricao.toLowerCase().includes(termoBusca);
        });

        renderizarCards(dadosFiltrados);
    });
}

buscarDados();
iniciarBusca();
