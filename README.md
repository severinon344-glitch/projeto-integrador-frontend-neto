# Gigantes do Brasil

## Sobre o projeto

O Gigantes do Brasil é um site desenvolvido como parte do Projeto Integrador de Front-end, com o objetivo de apresentar a história e as principais conquistas dos grandes clubes do futebol brasileiro.

A plataforma reúne informações sobre Flamengo, Palmeiras, São Paulo, Santos e Corinthians, permitindo comparar seus títulos nas principais competições nacionais e internacionais.

## Objetivo

Proporcionar aos apaixonados por futebol uma maneira simples, organizada, interativa e acessível de conhecer a história e as conquistas dos clubes brasileiros.

O projeto também tem como objetivo aplicar os conhecimentos adquiridos durante as aulas de desenvolvimento front-end.

## Público-alvo

- Apaixonados por futebol brasileiro.
- Estudantes e pesquisadores.
- Pessoas interessadas na história e nas conquistas dos clubes brasileiros.

## Tecnologias utilizadas

- HTML5 — estruturação e organização do conteúdo.
- CSS3 — estilização, layout e responsividade.
- JavaScript — lógica de programação e interatividade.
- Git — controle de versionamento.
- GitHub — armazenamento do código e gerenciamento de branches e Pull Requests.
- Visual Studio Code — ambiente de desenvolvimento.

## Funcionalidades

- Apresentação dos clubes históricos do futebol brasileiro.
- Exibição de imagens e vídeos.
- Tabela de clubes brasileiros campeões mundiais.
- Gráfico comparativo de títulos mundiais.
- Ranking dinâmico de conquistas.
- Busca de clubes pelo nome.
- Seleção e filtragem de clubes favoritos.
- Inclusão dinâmica de novos clubes durante a sessão.
- Cálculo automático de totais e médias de títulos.
- Formulário de pesquisa sobre futebol brasileiro.
- Menu de navegação responsivo.

## Capturas de tela

### Desktop

![Página em desktop](assets/images/print-desktop.png)

### Celular

![Página em celular](assets/images/print-celular.png)

## Estrutura do projeto

```text
projeto-integrador-frontend-neto/
├── index.html
├── README.md
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   ├── grafico.js
│   ├── navegacao.js
│   ├── logica.js
│   └── script.js
└── assets/
    ├── images/
    │   ├── Corinthians_Club_World_Cup_2012.jpg
    │   ├── flamengo-poster.jpg
    │   ├── print-desktop.png
    │   └── print-celular.png
    └── videos/
        ├── flamengo-estadio.mp4
        └── flamengo-estadio.webm
```

## Como executar o projeto

1. Clone o repositório utilizando o comando:

   `git clone https://github.com/severinon344-glitch/projeto-integrador-frontend-neto.git`

2. Acesse a pasta do projeto.
3. Abra o arquivo `index.html` em um navegador.

Também é possível executar o projeto utilizando a extensão Live Server do Visual Studio Code.

Não é necessária a instalação de bibliotecas ou frameworks externos.

## Acessibilidade e responsividade

O projeto utiliza recursos que buscam proporcionar uma experiência acessível em diferentes dispositivos:

- HTML semântico.
- Textos alternativos em imagens.
- Identificação dos campos de formulário.
- Navegação pelo teclado.
- Indicadores visuais de foco.
- Atributos de acessibilidade ARIA.
- Menu mobile com suporte à tecla Escape.
- Adaptação do conteúdo para diferentes tamanhos de tela.

## Segurança e manipulação do DOM

As interações foram desenvolvidas utilizando JavaScript puro, com manipulação de elementos por meio dos métodos `createElement()` e `replaceChildren()` e da propriedade `textContent`.

A utilização de `textContent` evita que os dados inseridos pelo usuário sejam interpretados como código HTML.

## Testes realizados

- Funcionamento da busca e dos filtros.
- Atualização dinâmica dos indicadores.
- Inclusão de novos elementos.
- Delegação de eventos.
- Navegação pelo teclado.
- Abertura e fechamento do menu mobile.
- Responsividade de imagens, gráficos e vídeos.
- Verificação de erros e avisos no console do navegador.

## Limitações e melhorias futuras

O ranking contempla cinco clubes selecionados e quatro competições: Mundial, Libertadores, Campeonato Brasileiro e Copa do Brasil.

Os clubes adicionados pelo usuário e as seleções de favoritos são temporários, não sendo armazenados após o recarregamento da página.

Como melhorias futuras, pretende-se ampliar a quantidade de clubes e competições, apresentar informações detalhadas sobre as campanhas dos campeões e implementar o armazenamento das preferências do usuário.

O formulário de pesquisa possui finalidade demonstrativa e não está integrado a um banco de dados ou servidor.


## Referências

- CBF — https://www.cbf.com.br/
- CONMEBOL — https://www.conmebol.com/
- FIFA — https://www.fifa.com/
- MDN Web Docs — https://developer.mozilla.org/

Para a contagem dos títulos do Campeonato Brasileiro, o projeto adota o critério oficial da CBF.

## Direitos autorais

O projeto possui finalidade acadêmica e educacional, sem fins comerciais.

### Imagem do Corinthians campeão mundial de 2012

- Autor: Tomofumi Kitano.
- Fonte: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corinthians_Club_World_Cup_2012.jpg).
- Licença: [Creative Commons CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

### Vídeo do Flamengo

Registro de uma partida de futebol gravado diretamente das arquibancadas por um torcedor, utilizado com autorização.

### Elementos gráficos e código

O troféu em SVG, o gráfico comparativo, a estrutura, a estilização e as funcionalidades do site foram desenvolvidos durante as atividades do Projeto Integrador.

As marcas e os nomes dos clubes pertencem aos seus respectivos titulares.

## Versionamento

O desenvolvimento foi realizado de forma progressiva, utilizando branches, commits no padrão Conventional Commits e Pull Requests para integrar as atividades à branch principal.

## Status do projeto

Atividades práticas concluídas.

Projeto desenvolvido durante o Projeto Integrador de Front-end — 2026.

## Mapa dos requisitos da entrega final

| Requisito | Arquivo e seção |
|---|---|
| 2.1 — Nome e visibilidade do repositório | GitHub: projeto-integrador-frontend-neto; configurações de visibilidade |
| Estrutura de pastas | README, seção Estrutura do projeto |
| Caminhos relativos | `index.html`, links CSS, scripts e mídia; conferir Network após publicação |
| Conventional Commits, branches e PRs | Histórico de commits e Pull Requests no GitHub |
| Versão final na main | Branch main após merge da revisão |
| README completo | Este arquivo |
| 2.2 — HTML5 | `index.html`, DOCTYPE e head |
| Conteúdo básico | `index.html`, cabeçalho, #clubes, #mundiais e seção Corinthians |
| Semântica | `index.html`, header, nav, main, sections e footer |
| Formulário e validação | `index.html`, #contato, fieldset, legend, labels, required e min/max |
| Mídia | `index.html`, seção Flamengo em campo, video, poster, preload e dois sources; track não incluído |
| SVG e Canvas | `index.html`, #clubes e #graficoTitulos; `js/grafico.js`; `css/style.css`, regras svg e canvas |
| 2.3 — Reset e box-sizing | `css/reset.css`, seletor universal e pseudo-elementos; links no head |
| Variáveis CSS | `css/style.css`, :root |
| Classes, ID e combinadores | `css/style.css`, .card, .destaque, .botao, #cabecalho-principal e header h1 |
| Box model | `css/style.css`, header e section |
| Estados dos links | `css/style.css`, bloco LoVe/HAte |
| Tabela e lista | `css/style.css`, section ul, table, th e td |
| Fontes em rem | `css/style.css`, comentário inicial e declarações font-size |
| Navbar, dropdown e hambúrguer | `css/style.css`, .navbar, .menu-navegacao, .ativo, .dropdown e .menu-hamburguer; `js/navegacao.js` |
| Grid, pseudo-classe e transform | `css/style.css`, .grade-clubes, :nth-child e .card-ranking:hover |
| Responsividade | `css/style.css`, media queries, img, svg, canvas e video |
| 2.4 — Array de objetos | `js/logica.js`, clubesAnalisados; `js/script.js`, clubesDom |
| Lógica e planejamento | `js/logica.js`, comentário inicial e analisarTitulos (if/else, switch, for...of, acumulador e while) |
| Funções e escopo | `js/script.js`, calcularTotalTitulos, classificarClube e alternarFavorito (Number e const local); `js/logica.js`, analisarTitulos |
| Arrays e DOM | `js/script.js`, desenhar (map/filter), atualizarResumo (reduce) e criarCardClube (createElement, textContent e classes) |
| Eventos e teclado | `js/navegacao.js`, alternarMenu e fecharMenuComEscape; `js/script.js`, alternarFavorito e filtrarFavoritos |
| Delegação e inclusão dinâmica | `js/script.js`, listener de resultadoRanking, alternarFavorito e adicionarClube |
| Busca e resumo dinâmico | `js/script.js`, pesquisarClubes, desenhar e atualizarResumo; `index.html`, #resumoBusca com aria-live |
| Segurança do DOM | `js/script.js`, criarCardClube e adicionarClube, sem innerHTML para entrada do usuário |
| Scripts com defer | `index.html`, quatro scripts ao final do body, com nomes globais distintos |
| Console sem erros | Teste no navegador após publicação da revisão |

## Autor

- Nome: Severino Simão de Sousa Neto
- RGM: 48902811
- Curso: Superior de Tecnologia em Análise e Desenvolvimento de Sistemas
