
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Playful login gate only — not real security.
    const correctUsername = "Revathy";
    const correctPassword = "Secretsanta2027";

    if (
        username.toLowerCase() === correctUsername.toLowerCase() &&
        password === correctPassword
    ) {
        errorMessage.style.color = "#9cffb0";
        errorMessage.textContent = "Access granted! Welcome to the mystery 🎄";

        // Continue to the next screen
        setTimeout(function() {
            showWelcomeScreen();
        }, 1000);

    } else {
        errorMessage.style.color = "#ff8585";
        errorMessage.textContent =
            "Oops! Wrong credentials. Try again 🎅";
    }
});

function showWelcomeScreen() {
    const container = document.querySelector(".login-container");

    container.innerHTML = `
        <div class="gift">🎁</div>
        <h1>Welcome, Revathy!</h1>
        <p class="subtitle">
            Your Christmas mystery begins now.
        </p>
        <h2>Are you ready for the challenge?</h2>
        <p>Three challenges. Three clues. One mystery.</p>
        <button onclick="startGame()">
            Start My Adventure 🎮
        </button>
    `;
}


function startGame() {
    const container = document.querySelector(".login-container");

    container.innerHTML = `
        <div class="game">
            <h1>🎮 Secret Santa Challenge</h1>
            <h2>Challenge 1</h2>
            <p>Welcome, Revathy!</p>
            <p>Your first mystery awaits.</p>
            <h3>🍬 Solve the puzzle to unlock your first clue!</h3>
            <p>What has keys but cannot open locks?</p>

            <input type="text" id="answer"
                placeholder="Enter your answer">

            <button onclick="checkAnswer()">
                Submit Answer
            </button>

            <p id="feedback"></p>
        </div>
    `;
}


let currentLevel = 0;
let board = [];
let selectedCell = null;
let movesLeft = 18;
let targetMatched = 0;
let failedAttempts = [0, 0, 0];
let gameFinished = false;

const candyTypes = ["🎁", "🔔", "⭐", "🍬"];

const santaLevels = [
    {
        name: "Santa's Workshop",
        target: "🎁",
        goal: 6,
        hint: "HINT 1: Replace this with your first secret hint.",
        clue: "CLUE 1: Replace this with your first secret clue."
    },
    {
        name: "The Bell Tower",
        target: "🔔",
        goal: 6,
        hint: "HINT 2: Replace this with your second secret hint.",
        clue: "CLUE 2: Replace this with your second secret clue."
    },
    {
        name: "Starry Christmas",
        target: "⭐",
        goal: 6,
        hint: "HINT 3: Replace this with your final secret hint.",
        clue: "CLUE 3: Replace this with your final secret clue."
    }
];

function startGame() {
    currentLevel = 0;
    failedAttempts = [0, 0, 0];
    loadLevel();
}

function randomCandy() {
    return candyTypes[Math.floor(Math.random() * candyTypes.length)];
}

function createBoard() {
    board = [];

    for (let r = 0; r < 6; r++) {
        board[r] = [];

        for (let c = 0; c < 6; c++) {
            let candy;

            do {
                candy = randomCandy();
            } while (
                (c >= 2 &&
                 board[r][c - 1] === candy &&
                 board[r][c - 2] === candy) ||
                (r >= 2 &&
                 board[r - 1][c] === candy &&
                 board[r - 2][c] === candy)
            );

            board[r][c] = candy;
        }
    }
}

function loadLevel() {
    movesLeft = 18;
    targetMatched = 0;
    selectedCell = null;
    gameFinished = false;

    createBoard();

    const level = santaLevels[currentLevel];

    const container = document.querySelector(".login-container");

    container.innerHTML = `
        <div style="
            text-align:center;
            color:white;
            padding:15px;
            max-width:500px;
            margin:auto;
        ">
            <h1>🎄 Christmas Mystery Match 🎄</h1>

            <h2>${level.name}</h2>

            <p>Match 3 or more Christmas objects!</p>

            <p>
                Objective: Match ${level.goal} ${level.target} objects.
            </p>

            <h3>
                Moves: <span id="moves">18</span>
            </h3>

            <h3>
                Progress: <span id="progress">0</span>/${level.goal}
            </h3>

            <div id="board" style="
                display:grid;
                grid-template-columns:repeat(6,1fr);
                gap:5px;
                max-width:360px;
                margin:20px auto;
            "></div>

            <p id="status">
                🎅 Choose two neighbouring objects to swap!
            </p>

            <button onclick="startGame()" style="
                padding:12px 22px;
                border-radius:10px;
                border:0;
                cursor:pointer;
            ">
                Restart Game
            </button>
        </div>
    `;

    drawBoard();
}

function drawBoard() {
    const boardElement = document.getElementById("board");

    boardElement.innerHTML = "";

    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            const candy = document.createElement("button");

            candy.textContent = board[r][c];

            candy.style.cssText = `
                aspect-ratio:1;
                font-size:clamp(22px,7vw,34px);
                background:#fff4e6;
                border:2px solid #d4a84f;
                border-radius:10px;
                padding:2px;
                cursor:pointer;
            `;

            if (
                selectedCell &&
                selectedCell.r === r &&
                selectedCell.c === c
            ) {
                candy.style.border = "4px solid #ff5252";
            }

            candy.onclick = () => selectCandy(r, c);

            boardElement.appendChild(candy);
        }
    }

    document.getElementById("moves").textContent = movesLeft;

    document.getElementById("progress").textContent =
        targetMatched;
}

function selectCandy(r, c) {
    if (gameFinished) return;

    if (!selectedCell) {
        selectedCell = { r, c };
        drawBoard();
        return;
    }

    const first = selectedCell;

    if (first.r === r && first.c === c) {
        selectedCell = null;
        drawBoard();
        return;
    }

    const adjacent =
        Math.abs(first.r - r) +
        Math.abs(first.c - c) === 1;

    if (!adjacent) {
        selectedCell = { r, c };
        drawBoard();
        return;
    }

    swapCandies(first.r, first.c, r, c);

    selectedCell = null;

    const matches = findMatches();

    if (matches.size === 0) {
        swapCandies(first.r, first.c, r, c);

        document.getElementById("status").textContent =
            "Try another swap! You need a match of 3 or more.";

        drawBoard();
        return;
    }

    movesLeft--;

    const target = santaLevels[currentLevel].target;

    matches.forEach(index => {
        const row = Math.floor(index / 6);
        const col = index % 6;

        if (board[row][col] === target) {
            targetMatched++;
        }
    });

    clearMatches(matches);

    drawBoard();

    checkProgress();
}

function swapCandies(r1, c1, r2, c2) {
    const temp = board[r1][c1];

    board[r1][c1] = board[r2][c2];
    board[r2][c2] = temp;
}

function findMatches() {
    const matches = new Set();

    // Check horizontal matches
    for (let r = 0; r < 6; r++) {
        let count = 1;

        for (let c = 1; c <= 6; c++) {
            if (
                c < 6 &&
                board[r][c] === board[r][c - 1]
            ) {
                count++;
            } else {
                if (count >= 3) {
                    for (let k = c - count; k < c; k++) {
                        matches.add(r * 6 + k);
                    }
                }

                count = 1;
            }
        }
    }

    // Check vertical matches
    for (let c = 0; c < 6; c++) {
        let count = 1;

        for (let r = 1; r <= 6; r++) {
            if (
                r < 6 &&
                board[r][c] === board[r - 1][c]
            ) {
                count++;
            } else {
                if (count >= 3) {
                    for (let k = r - count; k < r; k++) {
                        matches.add(k * 6 + c);
                    }
                }

                count = 1;
            }
        }
    }

    return matches;
}

function clearMatches(matches) {
    // Apply gravity column by column
    for (let c = 0; c < 6; c++) {
        const remaining = [];

        for (let r = 5; r >= 0; r--) {
            if (!matches.has(r * 6 + c)) {
                remaining.push(board[r][c]);
            }
        }

        while (remaining.length < 6) {
            remaining.push(randomCandy());
        }

        for (let r = 5; r >= 0; r--) {
            board[r][c] = remaining[5 - r];
        }
    }
}

function checkProgress() {
    const level = santaLevels[currentLevel];

    if (targetMatched >= level.goal) {
        gameFinished = true;
        showLevelSuccess();
        return;
    }

    if (movesLeft <= 0) {
        handleFailure();
        return;
    }

    document.getElementById("status").textContent =
        "🎄 Great matching! Keep going!";
}

function showLevelSuccess() {
    const container = document.querySelector(".login-container");

    const finalLevel = currentLevel === 2;

    container.innerHTML = `
        <div style="
            text-align:center;
            color:white;
            padding:25px;
        ">
            <h1>🎉 Level Complete! 🎉</h1>

            <h2>${santaLevels[currentLevel].name}</h2>

            <p>You unlocked a secret clue!</p>

            <div style="
                background:#fff4e6;
                color:#8b1e1e;
                padding:20px;
                border-radius:15px;
                margin:20px auto;
                max-width:350px;
            ">
                <h2>🎁 Your Secret Clue</h2>
                <p>${santaLevels[currentLevel].clue}</p>
            </div>

            ${
                finalLevel
                ? `<h2>🏆 You solved all three challenges!</h2>
                   <p>Merry Christmas!</p>`
                : `<button onclick="nextLevel()" style="
                    padding:14px 25px;
                    border-radius:10px;
                    border:0;
                    cursor:pointer;
                ">Unlock Next Challenge ➜</button>`
            }
        </div>
    `;
}

function nextLevel() {
    if (currentLevel < 2) {
        currentLevel++;
        loadLevel();
    }
}

function handleFailure() {
    failedAttempts[currentLevel]++;

    gameFinished = true;

    const level = santaLevels[currentLevel];

    const hintUnlocked = failedAttempts[currentLevel] >= 2;

    const container = document.querySelector(".login-container");

    container.innerHTML = `
        <div style="
            text-align:center;
            color:white;
            padding:25px;
        ">
            <h1>🎅 Almost There!</h1>

            <h2>No moves left!</h2>

            ${
                hintUnlocked
                ? `<div style="
                    background:#fff4e6;
                    color:#8b1e1e;
                    padding:20px;
                    border-radius:15px;
                ">
                    <h2>🔓 Secret Hint Unlocked!</h2>
                    <p>${level.hint}</p>
                </div>`
                : `<p>You have used one attempt.</p>
                   <p>One more failed attempt will reveal your hint!</p>`
            }

            <button onclick="retryLevel()" style="
                padding:14px 25px;
                border-radius:10px;
                border:0;
                margin-top:20px;
                cursor:pointer;
            ">
                🔄 Try Again
            </button>
        </div>
    `;
}

function retryLevel() {
    loadLevel();
}
    
