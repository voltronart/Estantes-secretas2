const GRID_SIZE = 4;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
const IMAGE_PATH = "/images/livro-3.jpg";
const REWARD_CODE = "SAIR";

const puzzleBoard = document.getElementById("puzzleBoard");
const feedbackBox = document.getElementById("feedbackBox");
const rewardPanel = document.getElementById("rewardPanel");
const moveCounter = document.getElementById("moveCounter");
const correctCounter = document.getElementById("correctCounter");
const selectedStatus = document.getElementById("selectedStatus");
const shuffleButton = document.getElementById("shuffleButton");
const hintButton = document.getElementById("hintButton");
const rotateSelectedButton = document.getElementById("rotateSelectedButton");
const previewWrapper = document.getElementById("previewWrapper");
const book2Code = document.getElementById("book2Code");

let tiles = [];
let selectedTileId = null;
let moves = 0;

function createInitialTiles() {
    tiles = [];

    for (let i = 0; i < TOTAL_TILES; i++) {
        tiles.push({
            id: i,
            correctIndex: i,
            currentIndex: i,
            rotation: 0
        });
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
}

function randomRotation() {
    const rotations = [0, 90, 180, 270];
    return rotations[Math.floor(Math.random() * rotations.length)];
}

function getTileByCurrentIndex(currentIndex) {
    return tiles.find((tile) => tile.currentIndex === currentIndex);
}

function isTileCorrect(tile) {
    return tile.currentIndex === tile.correctIndex && tile.rotation === 0;
}

function countCorrectTiles() {
    return tiles.filter((tile) => isTileCorrect(tile)).length;
}

function updateMoveCounter() {
    moveCounter.textContent = moves;
}

function updateCorrectCounter() {
    const correct = countCorrectTiles();
    correctCounter.textContent = `${correct} / ${TOTAL_TILES}`;
}

function updateSelectedStatus() {
    if (selectedTileId === null) {
        selectedStatus.textContent = "Nenhuma";
        return;
    }

    const selectedTile = tiles.find((tile) => tile.id === selectedTileId);
    selectedStatus.textContent = `Peça ${selectedTile.correctIndex + 1}`;
}

function setFeedback(message, type = "") {
    feedbackBox.textContent = message;
    feedbackBox.classList.remove("success", "error");

    if (type) {
        feedbackBox.classList.add(type);
    }
}

function renderBoard() {
    puzzleBoard.innerHTML = "";

    for (let i = 0; i < TOTAL_TILES; i++) {
        const tile = getTileByCurrentIndex(i);
        const tileElement = document.createElement("button");

        tileElement.className = "puzzle-tile";
        tileElement.dataset.id = tile.id;
        tileElement.type = "button";

        if (tile.id === selectedTileId) {
            tileElement.classList.add("selected");
        }

        if (isTileCorrect(tile)) {
            tileElement.classList.add("correct");
        }

        const row = Math.floor(tile.correctIndex / GRID_SIZE);
        const col = tile.correctIndex % GRID_SIZE;

        tileElement.style.backgroundImage = `url('${IMAGE_PATH}')`;
        tileElement.style.backgroundPosition = `${(col / (GRID_SIZE - 1)) * 100}% ${(row / (GRID_SIZE - 1)) * 100}%`;
        tileElement.style.transform = `rotate(${tile.rotation}deg)`;

        const tileNumber = document.createElement("span");
        tileNumber.className = "tile-number";
        tileNumber.textContent = tile.correctIndex + 1;

        tileElement.appendChild(tileNumber);

        tileElement.addEventListener("click", () => {
            handleTileClick(tile.id);
        });

        puzzleBoard.appendChild(tileElement);
    }
}

function swapTiles(firstTileId, secondTileId) {
    const firstTile = tiles.find((tile) => tile.id === firstTileId);
    const secondTile = tiles.find((tile) => tile.id === secondTileId);

    const tempIndex = firstTile.currentIndex;
    firstTile.currentIndex = secondTile.currentIndex;
    secondTile.currentIndex = tempIndex;

    setFeedback("Peças trocadas. Continue.");
}

function handleTileClick(tileId) {
    if (selectedTileId === null) {
        selectedTileId = tileId;
        updateSelectedStatus();
        renderBoard();
        setFeedback("Peça selecionada. Agora escolha outra para trocar ou use o botão para girar.");
        return;
    }

    if (selectedTileId === tileId) {
        selectedTileId = null;
        updateSelectedStatus();
        renderBoard();
        setFeedback("Seleção cancelada.");
        return;
    }

    swapTiles(selectedTileId, tileId);
    selectedTileId = null;
    moves++;
    updateMoveCounter();
    updateSelectedStatus();
    renderBoard();
    updateCorrectCounter();
    checkPuzzleCompletion();
}

function rotateSelectedTile() {
    if (selectedTileId === null) {
        setFeedback("Selecione uma peça antes de girar.", "error");
        return;
    }

    const tile = tiles.find((piece) => piece.id === selectedTileId);
    tile.rotation = (tile.rotation + 90) % 360;

    moves++;
    updateMoveCounter();
    renderBoard();
    updateCorrectCounter();
    setFeedback("Peça girada.");
    checkPuzzleCompletion();
}

function checkPuzzleCompletion() {
    const completed = tiles.every((tile) => isTileCorrect(tile));

    if (!completed) {
        return;
    }

    localStorage.setItem("book2Code", REWARD_CODE);

    if (typeof completeBook === "function") {
        completeBook(2);
    } else {
        localStorage.setItem("book2Completed", "true");
    }

    book2Code.textContent = REWARD_CODE;
    rewardPanel.classList.remove("hidden");
    setFeedback("Você completou a imagem. O brilho foi revelado.", "success");

    setTimeout(() => {
        rewardPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 180);
}

function shuffleTiles() {
    const positions = [...Array(TOTAL_TILES).keys()];
    shuffleArray(positions);

    tiles.forEach((tile, index) => {
        tile.currentIndex = positions[index];
        tile.rotation = randomRotation();
    });

    selectedTileId = null;
    moves = 0;
    updateMoveCounter();
    updateCorrectCounter();
    updateSelectedStatus();
    renderBoard();
    setFeedback("Peças embaralhadas. Agora revele o sorriso brilhante.");
}

shuffleButton.addEventListener("click", () => {
    shuffleTiles();
});

hintButton.addEventListener("click", () => {
    previewWrapper.classList.toggle("hidden");
});

rotateSelectedButton.addEventListener("click", () => {
    rotateSelectedTile();
});

createInitialTiles();
shuffleTiles();