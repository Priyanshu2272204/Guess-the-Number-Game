let randomNumber = Math.floor(Math.random() * 100) + 1;
let userGuess = Number.parseInt(prompt("Enter a number between 1 to 100"));
let Guesses = 100;
while (userGuess !== randomNumber) {
    if (userGuess > randomNumber && userGuess < 101) {
        alert("The entered number is greater than the actual number. Please enter a lesser number!");
        Guesses--;
    }
    else if (userGuess < randomNumber && userGuess > 0) {
        alert("The entered number is lesser than the actual number. Please enter a greater number!");
        Guesses--;
    }
    else {
        alert("Invalid Number. Please enter a valid number!");
        Guesses--;
    }
    userGuess = Number.parseInt(prompt("Enter a number between 1 to 100"));
}
console.log(`Congratulations! You Guessed the correct Number. Your Score is ${Guesses}`);
