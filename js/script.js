/*
==============================================================================
REFERÊNCIAS PRINCIPAIS
==============================================================================
*/
const body = document.body;
const books = document.querySelectorAll(".book");
const resetButton = document.getElementById("resetButton");

/*
==============================================================================
CONFIGURAÇÃO DE TEMAS
==============================================================================
*/
const defaultTheme = "theme-default";
const themeClasses = [
    "theme-default",
    "theme-nature",
    "theme-discovery",
    "theme-peace",
    "theme-secret"
];

/*
==============================================================================
ALTERAR TEMA DO BODY
==============================================================================
*/
function setBodyTheme(theme) {
    body.classList.remove(...themeClasses);
    body.classList.add(theme);
}

/*
==============================================================================
RESETAR TEMA PADRÃO
==============================================================================
*/
function resetTheme() {
    setBodyTheme(defaultTheme);

    books.forEach((book) => {
        book.classList.remove("active-touch");
    });
}

/*
==============================================================================
TRANSIÇÃO ENTRE ESTANTE E LIVROS
==============================================================================
- procura o overlay de transição
- troca título e subtítulo
- aplica animação
- redireciona para a página do livro
==============================================================================
*/
function startBookTransition({ title, subtitle, destination }) {
    const overlay = document.getElementById("bookTransitionOverlay");
    const transitionTitle = document.getElementById("transitionTitle");
    const transitionSubtitle = document.getElementById("transitionSubtitle");

    if (!destination) return;

    if (!overlay || !transitionTitle || !transitionSubtitle) {
        window.location.href = destination;
        return;
    }

    transitionTitle.textContent = title;
    transitionSubtitle.textContent = subtitle;

    overlay.classList.add("active");

    setTimeout(() => {
        window.location.href = destination;
    }, 1600);
}

/*
==============================================================================
INTERAÇÃO DOS LIVROS
==============================================================================
- hover/focus muda o tema
- sair volta ao tema padrão
- touch ativa no celular
- click abre a transição para o livro
==============================================================================
*/
books.forEach((book) => {
    const theme = book.dataset.theme;

    book.addEventListener("mouseenter", () => {
        if (book.classList.contains("is-locked")) return;
        setBodyTheme(theme);
    });

    book.addEventListener("focus", () => {
        if (book.classList.contains("is-locked")) return;
        setBodyTheme(theme);
    });

    book.addEventListener("mouseleave", () => {
        resetTheme();
    });

    book.addEventListener("blur", () => {
        resetTheme();
    });

    book.addEventListener("touchstart", () => {
        if (book.classList.contains("is-locked")) return;

        books.forEach((item) => item.classList.remove("active-touch"));
        book.classList.add("active-touch");
        setBodyTheme(theme);
    });

    book.addEventListener("click", () => {
        if (book.classList.contains("is-locked")) return;

        const bookNumber = book.dataset.book;

        const bookConfig = {
            "1": {
                title: "Natureza",
                subtitle: "Entrando no Livro I",
                destination: "books/book1.html"
            },
            "2": {
                title: "Descoberta",
                subtitle: "Entrando no Livro II",
                destination: "books/book2.html"
            },
            "3": {
                title: "Paz",
                subtitle: "Entrando no Livro III",
                destination: "books/book3.html"
            },
            "4": {
                title: "Segredo Final",
                subtitle: "O último universo desperta",
                destination: "books/book4.html"
            }
        };

        const selectedBook = bookConfig[bookNumber];

        if (selectedBook) {
            startBookTransition(selectedBook);
        }
    });
});

/*
==============================================================================
TOQUE FORA DOS LIVROS
==============================================================================
Se tocar fora de qualquer livro, volta o tema padrão.
==============================================================================
*/
document.addEventListener("touchstart", (event) => {
    const touchedBook = event.target.closest(".book");

    if (!touchedBook) {
        resetTheme();
    }
});

/*
==============================================================================
BOTÃO DE RESET
==============================================================================
Esse botão é só para testar durante o desenvolvimento.
Depois você pode remover do presente final.
==============================================================================
*/
if (resetButton) {
    resetButton.addEventListener("click", () => {
        const confirmed = confirm("Deseja resetar todo o progresso?");
        if (!confirmed) return;

        if (typeof resetProgress === "function") {
            resetProgress();
        }

        location.reload();
    });
}
/*
==============================================================================
LIVRO 4 SECRETO - CONTROLE VISUAL
==============================================================================
*/
const secretBook = document.getElementById("book4");
const secretRevealMessage = document.getElementById("secretRevealMessage");

/*
==============================================================================
VERIFICA SE OS 3 LIVROS FORAM COMPLETOS
==============================================================================
*/
function isSecretUnlocked() {
    return (
        localStorage.getItem("book1Completed") === "true" &&
        localStorage.getItem("book2Completed") === "true" &&
        localStorage.getItem("book3Completed") === "true"
    );
}

/*
==============================================================================
REVELA O LIVRO 4 COM ANIMAÇÃO
==============================================================================
*/
function revealSecretBook(showMessage = false) {
    if (!secretBook) return;

    const alreadyRevealed = secretBook.classList.contains("revealed");

    // Remove estado oculto
    secretBook.classList.remove("hidden-book", "is-locked");

    // Força reflow pra animação funcionar
    void secretBook.offsetWidth;

    // Aplica animação
    secretBook.classList.add("revealed");

    // Mensagem cinematográfica
    if (showMessage && !alreadyRevealed && secretRevealMessage) {
        document.body.classList.add("secret-reveal-active");
        secretRevealMessage.classList.add("active");

        setBodyTheme("theme-secret");

        setTimeout(() => {
            secretRevealMessage.classList.remove("active");
            document.body.classList.remove("secret-reveal-active");
            resetTheme();
        }, 2600);
    }
}

/*
==============================================================================
APLICA ESTADO DO LIVRO 4
==============================================================================
*/
function applySecretState() {
    if (!secretBook) return;

    if (isSecretUnlocked()) {
        const firstTime =
            localStorage.getItem("secretBookRevealed") !== "true";

        revealSecretBook(firstTime);

        localStorage.setItem("secretBookRevealed", "true");
    } else {
        secretBook.classList.add("hidden-book", "is-locked");
        secretBook.classList.remove("revealed");
    }
}
/*
==============================================================================
INICIALIZAÇÃO
==============================================================================
Aplica o estado correto da estante assim que a página carrega.
==============================================================================
*/
if (typeof updateBooksState === "function") {
    updateBooksState();
}

// 👇 AQUI A MÁGICA ACONTECE
applySecretState();

resetTheme();