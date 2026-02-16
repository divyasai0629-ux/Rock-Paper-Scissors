let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const msgs = document.querySelector("#msg1");

const userScorePara = document.querySelector("#User-Score");
const compScorePara = document.querySelector("#Computer-score");

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msgs.innerText = `You Chose ${userChoice} and Computer chose${compChoice}`;
        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msgs.innerText = `You Chose ${userChoice} and Computer chose ${compChoice}`;
        msg.innerText = `You Lost ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";

    }
}
const drawGame = (userChoice,compChoice) => {
    msgs.innerText = `You Chose ${userChoice} and Computer chose ${compChoice}`;
    msg.innerText = "It's a Draw";

}

const genComputerChoice = () => {
    const opts = ["rock", "paper", "scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return opts[randIndx];
}
const playGame = (userChoice) => {
    const compChoice = genComputerChoice();
    if (userChoice == compChoice) {
        drawGame(userChoice,compChoice);

    }
    else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;

        }
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }


};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);

    })
})