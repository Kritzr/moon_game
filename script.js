const moons = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
const cards = document.querySelectorAll('.card');
const board = document.getElementById('board');
const playerScoreEl = document.getElementById('playerScore');
const aiScoreEl = document.getElementById('aiScore');
const newGameBtn = document.getElementById('newGameBtn');
const skipBtn = document.getElementById('skipBtn');
const gameOverModal = document.getElementById('gameOverModal');
const playAgainBtn = document.getElementById('playAgainBtn');
const currentMoonEl = document.getElementById('currentMoon');
const finalResultEl = document.getElementById('finalResult');
const finalScoreEl = document.getElementById('finalScore');

let gameState = {
    board: Array(9).fill(null),
    playerScore: 0,
    aiScore: 0,
    playerMoon: '🌕',
    aiMoon: '🌗',
    isPlayerTurn: true,
    gameActive: true
};

function initGame() {
    gameState = {
        board: Array(9).fill(null),
        playerScore: 0,
        aiScore: 0,
        playerMoon: '🌕',
        aiMoon: '🌗',
        isPlayerTurn: true,
        gameActive: true
    };
    gameOverModal.classList.remove('show');
    renderBoard();
    updateScore();
}

function renderBoard() {
    cards.forEach((card, idx) => {
        const value = gameState.board[idx];
        card.textContent = value || '';
        card.classList.remove('selected', 'disabled');
        if (value) {
            card.classList.add('disabled');
        }
        card.onclick = () => handleCardClick(idx);
    });
}

function handleCardClick(idx) {
    if (!gameState.gameActive || !gameState.isPlayerTurn || gameState.board[idx]) return;

    gameState.board[idx] = gameState.playerMoon;
    gameState.playerScore += calculatePoints(idx);
    gameState.isPlayerTurn = false;
    renderBoard();
    updateScore();

    setTimeout(() => {
        if (gameState.gameActive) aiMove();
    }, 800);
}

function calculatePoints(idx) {
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    let points = 1;

    // Check row
    let rowComplete = gameState.board[row * 3] && gameState.board[row * 3 + 1] && gameState.board[row * 3 + 2];
    if (rowComplete) points += 3;

    // Check column
    let colComplete = gameState.board[col] && gameState.board[col + 3] && gameState.board[col + 6];
    if (colComplete) points += 3;

    // Check diagonals
    let diag1Complete = gameState.board[0] && gameState.board[4] && gameState.board[8];
    if (idx % 4 === 0 && diag1Complete) points += 3;

    let diag2Complete = gameState.board[2] && gameState.board[4] && gameState.board[6];
    if ((idx === 2 || idx === 4 || idx === 6) && diag2Complete) points += 3;

    return points;
}

function aiMove() {
    const availableSlots = gameState.board
        .map((val, idx) => val === null ? idx : null)
        .filter(val => val !== null);

    if (availableSlots.length === 0) {
        endGame();
        return;
    }

    const bestMove = availableSlots[Math.floor(Math.random() * availableSlots.length)];
    gameState.board[bestMove] = gameState.aiMoon;
    gameState.aiScore += calculatePoints(bestMove);

    renderBoard();
    updateScore();

    if (gameState.board.every(cell => cell !== null)) {
        endGame();
    } else {
        gameState.isPlayerTurn = true;
    }
}

function updateScore() {
    playerScoreEl.textContent = String(gameState.playerScore).padStart(2, '0');
    aiScoreEl.textContent = String(gameState.aiScore).padStart(2, '0');
}

function endGame() {
    gameState.gameActive = false;
    let result, finalScore;

    if (gameState.playerScore > gameState.aiScore) {
        result = 'You Won!';
        finalScore = `${gameState.playerScore} - ${gameState.aiScore}`;
    } else if (gameState.aiScore > gameState.playerScore) {
        result = 'AI Won!';
        finalScore = `${gameState.aiScore} - ${gameState.playerScore}`;
    } else {
        result = "It's a Tie!";
        finalScore = `${gameState.playerScore} - ${gameState.aiScore}`;
    }

    finalResultEl.textContent = result;
    finalScoreEl.textContent = `Final Score: ${finalScore}`;
    gameOverModal.classList.add('show');
}

newGameBtn.addEventListener('click', initGame);
skipBtn.addEventListener('click', () => {
    if (gameState.isPlayerTurn && gameState.gameActive) {
        gameState.isPlayerTurn = false;
        setTimeout(() => {
            if (gameState.gameActive) aiMove();
        }, 500);
    }
});
playAgainBtn.addEventListener('click', initGame);

initGame();