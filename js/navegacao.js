// Atualiza o item ativo do menu de navegação
const linksMenu = document.querySelectorAll(".menu-navegacao > li > a");

linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        linksMenu.forEach(item => {
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");
    });
});

const botaoMenu = document.querySelector(".menu-hamburguer");
const menuPrincipal = document.querySelector("#menuPrincipal");

function definirEstadoMenu(aberto) {
    menuPrincipal.classList.toggle("aberto", aberto);

    botaoMenu.setAttribute("aria-expanded", String(aberto));

    botaoMenu.setAttribute(
        "aria-label",
        aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
}

function alternarMenu() {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";

    definirEstadoMenu(!aberto);
}

function fecharMenuComEscape(evento) {
    if (
        evento.key === "Escape" &&
        botaoMenu.getAttribute("aria-expanded") === "true"
    ) {
        definirEstadoMenu(false);
        botaoMenu.focus();
    }
}

botaoMenu.addEventListener("click", alternarMenu);
document.addEventListener("keydown", fecharMenuComEscape);