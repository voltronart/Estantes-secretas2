/*
==============================================================================
CHAVES USADAS NO LOCALSTORAGE
==============================================================================
Cada item aqui representa um dado salvo no navegador:
- progresso dos livros
- códigos coletados
- revelação do livro secreto
==============================================================================
*/
const PROGRESS_KEYS = {
    book1: "book1Completed",
    book2: "book2Completed",
    book3: "book3Completed",
    book4: "book4Completed",
    code1: "book1Code",
    code2: "book2Code",
    code3: "book3Code",
    secretRevealed: "secretBookRevealed"
};

/*
==============================================================================
LER PROGRESSO
==============================================================================
Retorna um objeto com o estado atual do jogo.
==============================================================================
*/
function getProgress() {
    return {
        book1: localStorage.getItem(PROGRESS_KEYS.book1) === "true",
        book2: localStorage.getItem(PROGRESS_KEYS.book2) === "true",
        book3: localStorage.getItem(PROGRESS_KEYS.book3) === "true",
        book4: localStorage.getItem(PROGRESS_KEYS.book4) === "true",
        secretRevealed: localStorage.getItem(PROGRESS_KEYS.secretRevealed) === "true"
    };
}

/*
==============================================================================
MARCAR LIVRO COMO CONCLUÍDO
==============================================================================
Recebe o número do livro e salva como concluído.
==============================================================================
*/
function completeBook(bookNumber) {
    if (bookNumber === 1) {
        localStorage.setItem(PROGRESS_KEYS.book1, "true");
    }

    if (bookNumber === 2) {
        localStorage.setItem(PROGRESS_KEYS.book2, "true");
    }

    if (bookNumber === 3) {
        localStorage.setItem(PROGRESS_KEYS.book3, "true");
    }

    if (bookNumber === 4) {
        localStorage.setItem(PROGRESS_KEYS.book4, "true");
    }

    updateBooksState();
}

/*
==============================================================================
RESETAR TODO O PROGRESSO
==============================================================================
Limpa:
- conclusão dos livros
- códigos dos livros
- revelação do livro secreto
==============================================================================
*/
function resetProgress() {
    localStorage.removeItem(PROGRESS_KEYS.book1);
    localStorage.removeItem(PROGRESS_KEYS.book2);
    localStorage.removeItem(PROGRESS_KEYS.book3);
    localStorage.removeItem(PROGRESS_KEYS.book4);

    localStorage.removeItem(PROGRESS_KEYS.code1);
    localStorage.removeItem(PROGRESS_KEYS.code2);
    localStorage.removeItem(PROGRESS_KEYS.code3);

    localStorage.removeItem(PROGRESS_KEYS.secretRevealed);

    updateBooksState();
}

/*
==============================================================================
TOCAR CINEMÁTICA DO LIVRO 4
==============================================================================
Mostra a mensagem "Um novo livro despertou."
==============================================================================
*/
function playSecretRevealCinematic() {
    const revealMessage = document.getElementById("secretRevealMessage");

    if (!revealMessage) return;

    document.body.classList.add("secret-reveal-active");
    revealMessage.classList.add("active");

    setTimeout(() => {
        document.body.classList.remove("secret-reveal-active");
        revealMessage.classList.remove("active");
    }, 2700);
}

/*
==============================================================================
REVELAR LIVRO 4 COM EFEITO
==============================================================================
Se já foi revelado antes, só reaplica o estado visual.
Se não foi, toca a cinemática e depois revela.
==============================================================================
*/
function revealSecretBookWithEffect(book4) {
    if (!book4) return;

    const alreadyRevealed = localStorage.getItem(PROGRESS_KEYS.secretRevealed) === "true";

    if (alreadyRevealed) {
        book4.classList.add("revealed");
        book4.classList.remove("is-locked");
        return;
    }

    playSecretRevealCinematic();

    setTimeout(() => {
        book4.classList.add("revealed");
        book4.classList.remove("is-locked");
        localStorage.setItem(PROGRESS_KEYS.secretRevealed, "true");
    }, 850);
}

/*
==============================================================================
ATUALIZAR ESTADO VISUAL DOS LIVROS
==============================================================================
Essa função:
- remove estados antigos
- aplica estados novos
- bloqueia/desbloqueia livros
- revela o livro 4 quando necessário
==============================================================================
*/
function updateBooksState() {
    const progress = getProgress();

    const book1 = document.getElementById("book1");
    const book2 = document.getElementById("book2");
    const book3 = document.getElementById("book3");
    const book4 = document.getElementById("book4");

    if (!book1 || !book2 || !book3) return;

    /*
    --------------------------------------------------------------------------
    LIMPA ESTADOS VISUAIS
    --------------------------------------------------------------------------
    */
    book1.classList.remove("is-locked", "is-completed");
    book2.classList.remove("is-locked", "is-completed");
    book3.classList.remove("is-locked", "is-completed");

    if (book4) {
        book4.classList.remove("is-locked", "is-completed", "revealed");
    }

    /*
    --------------------------------------------------------------------------
    MARCA LIVROS JÁ CONCLUÍDOS
    --------------------------------------------------------------------------
    */
    if (progress.book1) book1.classList.add("is-completed");
    if (progress.book2) book2.classList.add("is-completed");
    if (progress.book3) book3.classList.add("is-completed");

    /*
    --------------------------------------------------------------------------
    REGRAS DE DESBLOQUEIO
    --------------------------------------------------------------------------
    */
    if (!progress.book1) {
        book2.classList.add("is-locked");
        book3.classList.add("is-locked");
    } else if (progress.book1 && !progress.book2) {
        book3.classList.add("is-locked");
    }

    /*
    --------------------------------------------------------------------------
    REGRAS DO LIVRO 4
    --------------------------------------------------------------------------
    */
    if (book4) {
        if (progress.book4) {
            book4.classList.add("is-completed", "revealed");
            book4.classList.remove("is-locked");
        } else if (progress.book1 && progress.book2 && progress.book3) {
            revealSecretBookWithEffect(book4);
        } else {
            book4.classList.add("is-locked");
        }
    }
}