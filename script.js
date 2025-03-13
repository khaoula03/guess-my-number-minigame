const btnAgain = document.querySelector(".again");
const btnCheck = document.querySelector(".check");
const guessNumber = document.querySelector(".guess");
const startGuessing = document.querySelector(".message");
const score = document.querySelector(".score");
const highscore = document.querySelector(".highscore");
const number = document.querySelector(".number");

let secretNumber = Math.trunc(Math.random() * 20) + 1; //generating a random number between 1 and 20

let scoreValue = 20;
let highscoreValue = 0;

function CheckNumber() {
  const guessValue = Number(guessNumber.value); // so that the guessValue variable would take the input as a value
  scoreValue--; //decrement the score value everytime we click on check
  score.textContent = scoreValue; //the score display would take the new decremented scoreValue as its value
  if (scoreValue >= 1) {
    //check if the player is eligible to play
    if (guessValue === secretNumber) {
      //method displayMessage('You Are Right !!');
      startGuessing.textContent = "You Are Right !!";
      number.textContent = secretNumber;
      document.body.style.backgroundColor = "#60b347"; //green background for victory
      if (scoreValue > highscoreValue) {
        highscoreValue = scoreValue;
        highscore.textContent = scoreValue;
      }
    } else if (guessValue !== secretNumber) {
      score.textContent = scoreValue;
      if (guessValue < secretNumber) {
        //method displayMessage('Too Low !');
        startGuessing.textContent = "Too Low !";
      } else {
        //method displayMessage('Too High !');
        startGuessing.textContent = "Too High !";
      }
    }
  } else {
    //if the score reaches 0 aka game lost
    //method displayMessage('You lost the game');
    startGuessing.textContent = "GAME OVER !!";
    document.body.style.backgroundColor = "#fe0000f9"; //red background for when you lose
  }
}

btnCheck.addEventListener("click", CheckNumber);

function resetGame() {
  scoreValue = 20;
  score.textContent = scoreValue;
  //method displayMessage('Start guessing...');
  startGuessing.textContent = "Start guessing...";
  guessNumber.value = ""; //to clear the input field
  number.textContent = "?";
  document.body.style.backgroundColor = "#222"; //back to the original background color
  secretNumber = Math.trunc(Math.random() * 20) + 1;
}

btnAgain.addEventListener("click", resetGame);
