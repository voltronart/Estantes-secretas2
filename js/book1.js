const correctSequence = ["semente", "flor", "arvore"];
const rewardCode = "ACEITA";

const natureChoices = document.querySelectorAll(".nature-choice");
const sequenceSlots = document.querySelectorAll(".slot");
const feedbackBox = document.getElementById("feedbackBox");
const rewardPanel = document.getElementById("rewardPanel");
const book1Code = document.getElementById("book1Code");
const checkAnswerButton = document.getElementById("checkAnswerButton");
const resetSequenceButton = document.getElementById("resetSequenceButton");

let selectedSequence = [];

function renderSequence() {
    sequenceSlots.forEach((slot, index) => {
        if (selectedSequence[index]) {
            slot.textContent = formatLabel(selectedSequence[index]);
        } else {
            slot.textContent = "?";
        }
    });

    updateChoiceSelectionStyle();
}

function formatLabel(value) {
    if (value === "semente") return "Semente";
    if (value === "flor") return "Flor";
    if (value === "arvore") return "Árvore";
    return value;
}

function updateChoiceSelectionStyle() {
    natureChoices.forEach((choice) => {
        const value = choice.dataset.value;
        const isSelected = selectedSequence.includes(value);
        choice.classList.toggle("selected", isSelected);
    });
}

function setFeedback(message, type = "") {
    feedbackBox.textContent = message;
    feedbackBox.classList.remove("success", "error");

    if (type) {
        feedbackBox.classList.add(type);
    }
}

function resetSequence() {
    selectedSequence = [];
    renderSequence();
    setFeedback("Escolha os três elementos na ordem correta.");
}

function handleChoiceClick(value) {
    if (selectedSequence.length >= 3) {
        setFeedback("Você já preencheu os três espaços. Confirme ou limpe para tentar novamente.", "error");
        return;
    }

    if (selectedSequence.includes(value)) {
        setFeedback("Esse elemento já foi escolhido na sequência.", "error");
        return;
    }

    selectedSequence.push(value);
    renderSequence();
    setFeedback("Sequência montada. Continue ou confirme.");
}

function isCorrectSequence() {
    return selectedSequence.length === correctSequence.length &&
        selectedSequence.every((item, index) => item === correctSequence[index]);
}

function finishBook1() {
    localStorage.setItem("book1Code", rewardCode);

    if (typeof completeBook === "function") {
        completeBook(1);
    } else {
        localStorage.setItem("book1Completed", "true");
    }

    setFeedback("Você acertou. O ciclo foi compreendido.", "success");
    book1Code.textContent = rewardCode;
    rewardPanel.classList.remove("hidden");

    setTimeout(() => {
        rewardPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 180);
}

natureChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
        handleChoiceClick(choice.dataset.value);
    });
});

checkAnswerButton.addEventListener("click", () => {
    if (selectedSequence.length < 3) {
        setFeedback("Você precisa preencher os três espaços antes de confirmar.", "error");
        return;
    }

    if (isCorrectSequence()) {
        finishBook1();
    } else {
        setFeedback("A natureza rejeitou essa ordem. Observe melhor o ciclo da vida.", "error");
    }
});

resetSequenceButton.addEventListener("click", () => {
    resetSequence();
});

renderSequence();