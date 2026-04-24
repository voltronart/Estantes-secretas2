/*
|--------------------------------------------------------------------------
| CONFIGURAÇÃO DO LIVRO 4
|--------------------------------------------------------------------------
| A palavra final pode ser montada dinamicamente com os códigos dos
| outros livros. Se por algum motivo não existirem, usamos um valor fixo.
|--------------------------------------------------------------------------
*/
const EXPECTED_SECRET = "VERDELUZABRIGO";

/*
|--------------------------------------------------------------------------
| ELEMENTOS DA PÁGINA
|--------------------------------------------------------------------------
*/
const secretForm = document.getElementById("secretForm");
const secretInput = document.getElementById("secretInput");
const feedbackBox = document.getElementById("feedbackBox");
const rewardPanel = document.getElementById("rewardPanel");
const memoryCube = document.getElementById("memoryCube");

const rotateLeftButton = document.getElementById("rotateLeftButton");
const rotateRightButton = document.getElementById("rotateRightButton");
const rotateUpButton = document.getElementById("rotateUpButton");
const rotateDownButton = document.getElementById("rotateDownButton");

/*
|--------------------------------------------------------------------------
| ÂNGULOS ATUAIS DO DADO
|--------------------------------------------------------------------------
*/
let rotateX = -18;
let rotateY = 28;

/*
|--------------------------------------------------------------------------
| EXIBIR MENSAGEM DE FEEDBACK
|--------------------------------------------------------------------------
*/
function setFeedback(message, type = "") {
    feedbackBox.textContent = message;
    feedbackBox.classList.remove("success", "error");

    if (type) {
        feedbackBox.classList.add(type);
    }
}

/*
|--------------------------------------------------------------------------
| APLICAR ROTAÇÃO AO DADO
|--------------------------------------------------------------------------
*/
function applyCubeRotation() {
    memoryCube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

/*
|--------------------------------------------------------------------------
| OBTER CHAVE FINAL DINÂMICA
|--------------------------------------------------------------------------
| Lê os códigos dos três livros no localStorage e junta tudo.
| Se não existir nada salvo, usa a chave fixa.
|--------------------------------------------------------------------------
*/
function getDynamicSecret() {
    const code1 = (localStorage.getItem("book1Code") || "").toUpperCase();
    const code2 = (localStorage.getItem("book2Code") || "").toUpperCase();
    const code3 = (localStorage.getItem("book3Code") || "").toUpperCase();

    const combined = `${code1}${code2}${code3}`;
    return combined || EXPECTED_SECRET;
}

/*
|--------------------------------------------------------------------------
| DESBLOQUEAR RECOMPENSA
|--------------------------------------------------------------------------
| Mostra o dado 3D e marca o livro 4 como concluído.
|--------------------------------------------------------------------------
*/
function unlockReward() {
    rewardPanel.classList.remove("hidden");

    if (typeof completeBook === "function") {
        completeBook(4);
    } else {
        localStorage.setItem("book4Completed", "true");
    }

    setFeedback("O segredo foi revelado.", "success");

    setTimeout(() => {
        rewardPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 180);
}

/*
|--------------------------------------------------------------------------
| SUBMIT DO FORMULÁRIO
|--------------------------------------------------------------------------
| Valida a palavra digitada e compara com a chave final.
|--------------------------------------------------------------------------
*/
secretForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const userValue = secretInput.value.trim().replace(/\s+/g, "").toUpperCase();
    const finalSecret = getDynamicSecret();

    if (!userValue) {
        setFeedback("Digite a palavra final para revelar o segredo.", "error");
        return;
    }

    if (userValue !== finalSecret) {
        setFeedback("Essa combinação não abriu o livro secreto. Tente unir corretamente os fragmentos.", "error");
        return;
    }

    unlockReward();
});

/*
|--------------------------------------------------------------------------
| BOTÕES DE ROTAÇÃO
|--------------------------------------------------------------------------
*/
rotateLeftButton.addEventListener("click", () => {
    rotateY -= 90;
    applyCubeRotation();
});

rotateRightButton.addEventListener("click", () => {
    rotateY += 90;
    applyCubeRotation();
});

rotateUpButton.addEventListener("click", () => {
    rotateX += 90;
    applyCubeRotation();
});

rotateDownButton.addEventListener("click", () => {
    rotateX -= 90;
    applyCubeRotation();
});

/*
|--------------------------------------------------------------------------
| SUPORTE A ARRASTAR NO CELULAR
|--------------------------------------------------------------------------
*/
let startX = 0;
let startY = 0;
let isDragging = false;

memoryCube.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    isDragging = true;
}, { passive: true });

memoryCube.addEventListener("touchmove", (event) => {
    if (!isDragging) return;

    const touch = event.touches[0];
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;

    rotateY += deltaX * 0.3;
    rotateX -= deltaY * 0.3;

    applyCubeRotation();

    startX = touch.clientX;
    startY = touch.clientY;
}, { passive: true });

memoryCube.addEventListener("touchend", () => {
    isDragging = false;
});

/*
|--------------------------------------------------------------------------
| ENTRADA ANIMADA DA PÁGINA
|--------------------------------------------------------------------------
| Só funciona se transitions.js estiver carregado.
|--------------------------------------------------------------------------
*/
if (typeof animatePageEntrance === "function") {
    animatePageEntrance();
}

/*
|--------------------------------------------------------------------------
| APLICA ROTAÇÃO INICIAL
|--------------------------------------------------------------------------
*/
applyCubeRotation();