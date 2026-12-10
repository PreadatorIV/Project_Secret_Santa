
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

function checkAnswer() {
    const answer = document.getElementById("answer").value
        .trim().toLowerCase();

    const feedback = document.getElementById("feedback");

    if (answer === "piano") {
        feedback.textContent = "🎉 Correct! Your first clue is unlocked!";
    } else {
        feedback.textContent = "❌ Not quite! Try again!";
    }
}
