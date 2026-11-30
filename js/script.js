/*
    Projeto Integrador: Gigantes do Brasil
    Aulas 11 e 12 - Funções e DOM Básico

    Tema: Análise visual dos títulos mundiais.
    Objetivo: Processar, classificar e apresentar
    os resultados diretamente na página.
*/

// Dados para análise visual
const clubesDom = [
    {
        id: 1,
        nome: "Flamengo",
        estado: "RJ",
        mundial: 1,
        libertadores: 4,
        brasileirao: 9,
        copaDoBrasil: 5,
        favorito: false
    },
    {
        id: 2,
        nome: "Palmeiras",
        estado: "SP",
        mundial: 0,
        libertadores: 4,
        brasileirao: 12,
        copaDoBrasil: 4,
        favorito: false
    },
    {
        id: 3,
        nome: "São Paulo",
        estado: "SP",
        mundial: 3,
        libertadores: 3,
        brasileirao: 6,
        copaDoBrasil: 1,
        favorito: false
    },
    {
        id: 4,
        nome: "Santos",
        estado: "SP",
        mundial: 2,
        libertadores: 3,
        brasileirao: 8,
        copaDoBrasil: 1,
        favorito: false
    },
    {
        id: 5,
        nome: "Corinthians",
        estado: "SP",
        mundial: 2,
        libertadores: 1,
        brasileirao: 7,
        copaDoBrasil: 4,
        favorito: false
    }
];

let apenasFavoritos = false;
let proximoId = 6;

const campoBusca = document.querySelector("#buscaClube");
const btnFavoritos = document.querySelector("#btnFavoritos");
const resumoBusca = document.querySelector("#resumoBusca");
const formAdicionarClube = document.querySelector("#formAdicionarClube");
const nomeNovoClube = document.querySelector("#nomeNovoClube");
// Função para calcular o total de títulos de cada clube
function calcularTotalTitulos(clube, peso = 1) {
    return (
        clube.mundial +
        clube.libertadores +
        clube.brasileirao +
        clube.copaDoBrasil
    ) * peso;
}

// Classificação interna por quantidade de títulos
function classificarClube(totalTitulos) {
    if (totalTitulos >= 20) {
        return "faixa-a";
    } else if (totalTitulos >= 15) {
        return "faixa-b";
    } else if (totalTitulos >= 10) {
        return "faixa-c";
    } else {
        return "faixa-d";
    }
}
// Cria uma nova lista com os resultados da análise


    function atualizarResumo(clubes) {
    const resumoTitulos = document.querySelector("#resumoTitulos");

    const somaTitulos = clubes.reduce(
        (total, clube) => total + clube.totalTitulos, 0
    );

    const mediaTitulos = clubes.length > 0
        ? somaTitulos / clubes.length
        : 0;

    const indicadores = [
        {
            nome: "Clubes exibidos",
            valor: clubes.length
        },
        {
            nome: "Títulos conquistados",
            valor: somaTitulos
        },
        {
            nome: "Média por clube",
            valor: mediaTitulos.toFixed(2).replace(".", ",")
        }
    ];

    resumoTitulos.replaceChildren();

    indicadores.forEach(indicador => {
        const item = document.createElement("div");
        item.classList.add("card-resumo");

        const valor = document.createElement("strong");
        valor.textContent = indicador.valor;

        const nome = document.createElement("span");
        nome.textContent = indicador.nome;

        item.append(valor, nome);
        resumoTitulos.append(item);
    });
}

// Função para criar o card de cada clube
function criarCardClube(clube) {
    const card = document.createElement("article");
    card.classList.add("card-ranking");

    const nome = document.createElement("h3");
    nome.textContent = clube.nome;

    const total = document.createElement("p");
    total.textContent = `Total: ${clube.totalTitulos} títulos`;

    const conquistas = document.createElement("div");
conquistas.classList.add("grade-conquistas");

const competicoes = [
    { nome: "Mundial", quantidade: clube.mundial },
    { nome: "Libertadores", quantidade: clube.libertadores },
    { nome: "Brasileirão", quantidade: clube.brasileirao },
    { nome: "Copa do Brasil", quantidade: clube.copaDoBrasil }
];

competicoes.forEach(competicao => {
    const item = document.createElement("div");
    item.classList.add("item-conquista");

    const quantidade = document.createElement("strong");
    quantidade.textContent = competicao.quantidade;

    const nomeCompeticao = document.createElement("span");
    nomeCompeticao.textContent = competicao.nome;

    item.append(quantidade, nomeCompeticao);
    conquistas.append(item);
});



    card.classList.add(clube.classificacao);

    const botaoFavorito = document.createElement("button");

botaoFavorito.type = "button";
botaoFavorito.classList.add("btn-favorito");
botaoFavorito.dataset.id = clube.id;

botaoFavorito.setAttribute(
    "aria-pressed",
    String(clube.favorito)
);

botaoFavorito.textContent = clube.favorito
    ? "★ Favorito"
    : "☆ Favoritar";

card.append(nome, total, conquistas, botaoFavorito);

    return card;
}

// Seleciona a área de resultados
const resultadoRanking = document.querySelector("#resultado");

function desenhar() {
    const busca = campoBusca.value.trim().toLowerCase();

    const clubesProcessados = clubesDom.map(clube => {
        const totalTitulos = calcularTotalTitulos(clube);

        return {
            ...clube,
            totalTitulos: totalTitulos,
            classificacao: classificarClube(totalTitulos)
        };
    });

    const clubesFiltrados = clubesProcessados.filter(clube => {
        const correspondeBusca = clube.nome.toLowerCase().includes(busca);
        const correspondeFavorito = !apenasFavoritos || clube.favorito;

        return correspondeBusca && correspondeFavorito;
    });

    clubesFiltrados.sort((a, b) => b.totalTitulos - a.totalTitulos);

    resultadoRanking.replaceChildren();

    clubesFiltrados.forEach(clube => {
        resultadoRanking.append(criarCardClube(clube));
    });

    atualizarResumo(clubesFiltrados);

    resumoBusca.textContent = clubesFiltrados.length > 0
        ? `Exibindo ${clubesFiltrados.length} de ${clubesDom.length} clubes.`
        : "Nenhum clube encontrado.";
}
function pesquisarClubes() {
    desenhar();
}

campoBusca.addEventListener("input", pesquisarClubes);


function alternarFavorito(evento) {
    const botao = evento.target.closest(".btn-favorito");

    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.id);

    const clube = clubesDom.find(clube => clube.id === id);

    if (clube) {
        clube.favorito = !clube.favorito;

        desenhar();

        const novoBotao = resultadoRanking.querySelector(
            `.btn-favorito[data-id="${id}"]`
        );

        if (novoBotao) {
            novoBotao.focus();
        } else {
            btnFavoritos.focus();
        }
    }
}

resultadoRanking.addEventListener("click", alternarFavorito);


function filtrarFavoritos() {
    apenasFavoritos = !apenasFavoritos;

    btnFavoritos.setAttribute(
        "aria-pressed",
        String(apenasFavoritos)
    );

    btnFavoritos.textContent = apenasFavoritos
        ? "Mostrar todos os clubes"
        : "Mostrar apenas favoritos";

    desenhar();
}

btnFavoritos.addEventListener("click", filtrarFavoritos);

function adicionarClube(evento) {
    evento.preventDefault();

    const nome = nomeNovoClube.value.trim();

    if (nome === "") {
        nomeNovoClube.focus();
        return;
    }

    clubesDom.push({
        id: proximoId++,
        nome: nome,
        estado: "",
        mundial: 0,
        libertadores: 0,
        brasileirao: 0,
        copaDoBrasil: 0,
        favorito: false
    });

    formAdicionarClube.reset();

    campoBusca.value = "";
    apenasFavoritos = false;

    btnFavoritos.setAttribute("aria-pressed", "false");
    btnFavoritos.textContent = "Mostrar apenas favoritos";

    desenhar();

    nomeNovoClube.focus();
}

formAdicionarClube.addEventListener("submit", adicionarClube);


desenhar();