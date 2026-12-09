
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
        <div class="gift">🧩</div>
        <h1>Your Mission Begins!</h1>
        <p class="subtitle">
            Solve the challenges to uncover your mystery.
        </p>
        <h2>Challenge 1</h2>
        <p>Something exciting is waiting for you...</p>
        <p>Game coming in the next development stage!</p>
    `;
}
