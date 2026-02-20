// 1. Initialize State & Data Persistence
let userScore = 0;
let compScore = 0;

// Retrieve the High Score from the browser's storage or set to 0 if new
let highScore = localStorage.getItem("rps-high-score") || 0;

// 2. Select Elements from the DOM
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const msgs = document.querySelector("#msg1");
const userScorePara = document.querySelector("#User-Score");
const compScorePara = document.querySelector("#Computer-score");
const highScorePara = document.querySelector("#High-Score");
const resetBtn = document.querySelector("#reset-btn");

// 3. Set Initial High Score Display on Page Load
if (highScorePara) {
    highScorePara.innerText = highScore;
}

// 4. Computer Choice Logic
const genComputerChoice = () => {
    const opts = ["rock", "paper", "scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return opts[randIndx];
};

// 5. Game Results Logic
const drawGame = (userChoice, compChoice) => {
    msgs.innerText = `Both chose ${userChoice}.`;
    msg.innerText = "It's a Draw!";
    msg.style.backgroundColor = "#081b31"; // Neutral theme color
    msg.style.boxShadow = "none";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        
        // NEW: Check if current score is a new High Score
        if (userScore > highScore) {
            highScore = userScore;
            // Save to browser memory permanently
            localStorage.setItem("rps-high-score", highScore);
            if (highScorePara) highScorePara.innerText = highScore;
        }

        msgs.innerText = `Your ${userChoice} beats ${compChoice}!`;
        msg.innerText = "You Won!";
        msg.style.backgroundColor = "#00cf5d"; // Neon Win Green
        msg.style.boxShadow = "0 0 30px #00cf5d";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msgs.innerText = `${compChoice} beats your ${userChoice}.`;
        msg.innerText = "You Lost!";
        msg.style.backgroundColor = "#ff4757"; // Neon Loss Red
        msg.style.boxShadow = "0 0 30px #ff4757";
    }
};

// 6. Core Game Engine
const playGame = (userChoice) => {
    const compChoice = genComputerChoice();
    if (userChoice === compChoice) {
        drawGame(userChoice, compChoice);
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

// 7. Event Listeners
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

// 8. Reset Functionality (Does not clear High Score)
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        userScore = 0;
        compScore = 0;
        userScorePara.innerText = "0";
        compScorePara.innerText = "0";
        msg.innerText = "Play Your Move";
        msg.style.backgroundColor = "#081b31";
        msg.style.boxShadow = "none";
        msgs.innerText = "Pick an option to start the game!";
    });
}