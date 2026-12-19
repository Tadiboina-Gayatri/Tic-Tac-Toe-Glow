
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("resetScore");

const twoPlayerBtn = document.getElementById("twoPlayer");
const computerBtn = document.getElementById("computer");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let gameMode = "two";

let scoreX = 0;
let scoreO = 0;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return board[a];
        }
    }

    return null;
}

function updateScore() {
    document.getElementById("scoreX").textContent = scoreX;
    document.getElementById("scoreO").textContent = scoreO;
}

function finishGame() {
    const winner = checkWinner();

    if (winner) {
        statusText.textContent = `Player ${winner} Wins!`;

        if (winner === "X") {
            scoreX++;
        } else {
            scoreO++;
        }

        updateScore();
        gameActive = false;
        return true;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return true;
    }

    return false;
}

function makeMove(index) {
    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());
    cells[index].disabled = true;

    if (finishGame()) {
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    if (gameMode === "computer" && currentPlayer === "O") {
        gameActive = false;

        setTimeout(() => {
            computerMove();
        }, 450);
    }
}

function computerMove() {
    if (gameMode !== "computer" || !board.includes("")) {
        return;
    }

    let move = findBestMove();

    if (move !== -1) {
        board[move] = "O";
        cells[move].textContent = "O";
        cells[move].classList.add("o");
        cells[move].disabled = true;
    }

    if (finishGame()) {
        return;
    }

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Your Turn (X)";
}

function findBestMove() {
    // First, check if computer can win
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";

            if (checkWinner() === "O") {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    // Next, block player X from winning
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "X";

            if (checkWinner() === "X") {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    // Take center if available
    if (board[4] === "") {
        return 4;
    }

    // Take a corner
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => board[i] === "");

    if (availableCorners.length > 0) {
        return availableCorners[
            Math.floor(Math.random() * availableCorners.length)
        ];
    }

    // Take any remaining cell
    return board.findIndex(cell => cell === "");
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.className = "cell";
    });

    statusText.textContent = gameMode === "computer"
        ? "Your Turn (X)"
        : "Player X's Turn";
}

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        makeMove(index);
    });
});

restartBtn.addEventListener("click", restartGame);

twoPlayerBtn.addEventListener("click", () => {
    gameMode = "two";
    twoPlayerBtn.classList.add("active");
    computerBtn.classList.remove("active");
    restartGame();
});

computerBtn.addEventListener("click", () => {
    gameMode = "computer";
    computerBtn.classList.add("active");
    twoPlayerBtn.classList.remove("active");
    restartGame();
});

resetScoreBtn.addEventListener("click", () => {
    scoreX = 0;
    scoreO = 0;
    updateScore();
    restartGame();
});

twoPlayerBtn.classList.add("active");
restartGame();
