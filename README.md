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

## Estrutura do projeto

- `index.html` — estrutura principal do site.
- `css/reset.css` — padronização dos estilos iniciais.
- `css/style.css` — estilização e responsividade.
- `js/grafico.js` — construção do gráfico.
- `js/navegacao.js` — controle da navegação.
- `js/logica.js` — aplicação da lógica de programação.
- `js/script.js` — ranking, manipulação do DOM e eventos.
- `assets/images/` — armazenamento das imagens.
- `README.md` — documentação do projeto.
- `assets/videos/` — armazenamento dos vídeos.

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