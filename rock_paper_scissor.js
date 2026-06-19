let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let user = document.querySelector("#user-score");
let comp = document.querySelector("#comp-score");
let resetBtn = document.querySelector("#reset");

resetBtn.addEventListener("click", () => {
  msg.innerText = "Play your move";
  user.innerText = "0";
  comp.innerText = "0";
  msg.style.backgroundColor = "#081b31"
});

let showWinner = (win, compChoice, userChoice) => {
  if (win) {
    console.log("You win!");
    msg.innerText = `You win! your ${userChoice} beats ${compChoice}`;
    userScore++;
    user.innerText = userScore;
    msg.style.backgroundColor = "green";
  } else {
    console.log("You Lose!");
    msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}`;
    compScore++;
    comp.innerText = compScore;
    msg.style.backgroundColor = "red";
  }
};

const checkWinner = (compChoice, userChoice) => {
  if (compChoice === userChoice) {
    console.log("Game was draw");
    msg.innerText = "Game was draw";
    msg.style.backgroundColor = "#081b31";
  } else {
    let win = true;
    if (userChoice === "rock") {
      win = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      win = compChoice === "scissor" ? false : true;
    } else {
      win = compChoice === "paper" ? true : false;
    }
    showWinner(win, compChoice, userChoice);
  }
};

const playGame = (userChoice) => {
  const options = ["rock", "paper", "scissor"];
  // Math.random(); // it gives the random function form 0 to 1
  // Math.random() * 3; // it gives the random function from 0 to 2
  // Math.floor(Math.random() * 3); // it gives the random function from 0 to 2 without decimal values
  let idx = Math.floor(Math.random() * 3);
  let compChoice = options[idx];
  console.log("Comp choice", compChoice);
  checkWinner(compChoice, userChoice);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    console.log("user choice", userChoice);
    playGame(userChoice);
  });
});
