const correctSequence = ["noite", "areia", "mar", "abrigo"];
const finalWord = "ABRIGO";
const rewardCode = "COMIGO?";

const symbolCards = document.querySelectorAll(".symbol-card");
const letterTiles = document.querySelectorAll(".letter-tile");
const feedbackBox = document.getElementById("feedbackBox");
const phaseTwo = document.getElementById("phaseTwo");
const rewardPanel = document.getElementById("rewardPanel");
const checkSequenceButton = document.getElementById("checkSequenceButton");
const resetSequenceButton = document.getElementById("resetSequenceButton");
const checkWordButton = document.getElementById("checkWordButton");
const resetWordButton = document.getElementById("resetWordButton");
const book3Code = document.getElementById("book3Code");

const slotElements = [
    document.getElementById("slot0"),
    document.getElementById("slot1"),
    document.getElementById("slot2"),
    document.getElementById("slot3")
];

const wordSlotsContainer = document.getElementById("wordSlots");

let selectedSequence = [];
let builtWord = [];

function formatLabel(value) {
    const labels = {
        vento: "Vento",
        noite: "Noite",
        areia: "Areia",
        mar: "Mar",
        abrigo: "Abrigo",
        fome: "Fome"
    };

    return labels[value] || value;
}

function setFeedback(message, type = "") {
    feedbackBox.textContent = message;
    feedbackBox.classList.remove("success", "error");

    if (type) {
        feedbackBox.classList.add(type);
    }
}

function renderSequence() {
    slotElements.forEach((slot, index) => {
        slot.textContent = selectedSequence[index] ? formatLabel(selectedSequence[index]) : "?";
    });

    symbolCards.forEach((card) => {
        const value = card.dataset.value;
        card.classList.toggle("selected", selectedSequence.includes(value));
    });
}

function handleSymbolClick(value) {
    if (selectedSequence.length >= 4) {
        setFeedback("A sequência já está completa. Confirme ou limpe para tentar novamente.", "error");
        return;
    }

    if (selectedSequence.includes(value)) {
        setFeedback("Esse símbolo já foi escolhido na sequência.", "error");
        return;
    }

    selectedSequence.push(value);
    renderSequence();
    setFeedback("Símbolo adicionado. Continue a travessia.");
}

function resetSequence() {
    selectedSequence = [];
    renderSequence();
    setFeedback("Recomece a travessia. Observe a ordem do enigma.");
}

function isSequenceCorrect() {
    return selectedSequence.length === correctSequence.length &&
        selectedSequence.every((item, index) => item === correctSequence[index]);
}

function renderBuiltWord() {
    const slots = wordSlotsContainer.querySelectorAll(".word-slot");

    slots.forEach((slot, index) => {
        slot.textContent = builtWord[index] || "_";
    });
}

function handleLetterClick(button) {
    if (builtWord.length >= finalWord.length) {
        setFeedback("A palavra já está completa. Confirme ou limpe para tentar novamente.", "error");
        return;
    }

    const letter = button.dataset.letter;
    builtWord.push(letter);
    button.classList.add("used");
    renderBuiltWord();
    setFeedback("Letra adicionada. Monte a palavra final.");
}

function resetWord() {
    builtWord = [];
    letterTiles.forEach((tile) => tile.classList.remove("used"));
    renderBuiltWord();
    setFeedback("As letras foram liberadas novamente. Tente formar a palavra do destino.");
}

function finishBook3() {
    localStorage.setItem("book3Code", rewardCode);
    localStorage.removeItem("secretBookRevealed");

    if (typeof completeBook === "function") {
        completeBook(3);
    } else {
        localStorage.setItem("book3Completed", "true");
    }

    book3Code.textContent = rewardCode;
    rewardPanel.classList.remove("hidden");
    setFeedback("Você encontrou o abrigo. A travessia terminou em paz.", "success");

    setTimeout(() => {
        rewardPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 180);
}

symbolCards.forEach((card) => {
    card.addEventListener("click", () => {
        handleSymbolClick(card.dataset.value);
    });
});

letterTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
        handleLetterClick(tile);
    });
});

checkSequenceButton.addEventListener("click", () => {
    if (selectedSequence.length < 4) {
        setFeedback("Você ainda não completou a sequência da travessia.", "error");
        return;
    }

    if (!isSequenceCorrect()) {
        setFeedback("A travessia foi interrompida. Repare melhor na ordem do enigma.", "error");
        return;
    }

    phaseTwo.classList.remove("hidden");
    setFeedback("A travessia foi compreendida. Agora forme a palavra final.", "success");

    setTimeout(() => {
        phaseTwo.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 180);
});

resetSequenceButton.addEventListener("click", () => {
    resetSequence();
});

checkWordButton.addEventListener("click", () => {
    const currentWord = builtWord.join("");

    if (builtWord.length < finalWord.length) {
        setFeedback("A palavra ainda não está completa.", "error");
        return;
    }

    if (currentWord !== finalWord) {
        setFeedback("Essa não é a palavra certa. Pense no destino final da travessia.", "error");
        return;
    }

    finishBook3();
});

resetWordButton.addEventListener("click", () => {
    resetWord();
});

renderSequence();
renderBuiltWord();