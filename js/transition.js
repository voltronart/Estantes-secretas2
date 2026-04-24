/*
==============================================================================
CRIAR OVERLAY DE TRANSIÇÃO
==============================================================================
Cria a camada visual usada na entrada dos livros.
Se ela já existir, não recria.
==============================================================================
*/
function createBookTransition() {
    if (document.getElementById("bookTransitionOverlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "bookTransitionOverlay";
    overlay.className = "book-transition-overlay";

    overlay.innerHTML = `
        <div class="book-transition-light"></div>
        <div class="book-transition-content">
            <p class="book-transition-subtitle" id="transitionSubtitle">Abrindo universo</p>
            <h2 class="book-transition-title" id="transitionTitle">Livro</h2>
        </div>
    `;

    document.body.appendChild(overlay);
}

/*
==============================================================================
INICIAR TRANSIÇÃO
==============================================================================
Recebe:
- title       -> nome do universo
- subtitle    -> subtítulo da transição
- destination -> página de destino
==============================================================================
*/
function startBookTransition({ title = "Livro", subtitle = "Abrindo universo", destination = "#" }) {
    createBookTransition();

    const overlay = document.getElementById("bookTransitionOverlay");
    const titleElement = document.getElementById("transitionTitle");
    const subtitleElement = document.getElementById("transitionSubtitle");

    titleElement.textContent = title;
    subtitleElement.textContent = subtitle;

    overlay.classList.add("active");

    setTimeout(() => {
        window.location.href = destination;
    }, 1400);
}

/*
==============================================================================
ANIMAÇÃO DE ENTRADA DA PÁGINA
==============================================================================
Adiciona classes no body para a página entrar com fade + leve subida.
==============================================================================
*/
function animatePageEntrance() {
    document.body.classList.add("page-enter");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.classList.add("page-enter-active");
        });
    });
}

/*
==============================================================================
RODA A ENTRADA AUTOMÁTICA QUANDO O DOM CARREGAR
==============================================================================
*/
document.addEventListener("DOMContentLoaded", () => {
    animatePageEntrance();
});