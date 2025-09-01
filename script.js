function getComputerChoice() {
    let random_number = (Math.random() * 100);
    let choice = 0;

    if (random_number > 0 && random_number <= 33) {
        return 'rock';

    } else if (random_number > 33 && random_number <= 66) {
        return 'paper';

    } else {
        return 'scissors';

    } 
}

function getHumanChoice() {
    let choice = prompt('What is your choice?');
    let choice_lower = choice.toLowerCase()
    
    if (choice_lower == 'rock') {
        return 'rock';
     
    } else if (choice_lower == 'paper') {
        return 'paper';
     
    } else if (choice_lower == 'scissors') {
        return 'scissors';
     
    }
}


function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    let i = 0;

    function playRound(getHumanChoice, getComputerChoice) {
        if (getHumanChoice == 'rock' && getComputerChoice == 'rock') {
            humanScore += 0;
            computerScore += 0;
            console.log("It's a tie.")
        } else if (getHumanChoice == 'rock' && getComputerChoice == 'paper'){
            humanScore += 0;
            computerScore += 1;
            console.log("You lose! Paper beats Rock.")
        } else if (getHumanChoice == 'rock' && getComputerChoice == 'scissors'){
            humanScore += 1;
            computerScore += 0;
            console.log("You win! Rock beats Scissors.")
        } else if (getHumanChoice == 'paper' && getComputerChoice == 'rock'){
            humanScore += 1;
            computerScore += 0;
            console.log("You win! Paper beats Rock.")
        } else if (getHumanChoice == 'paper' && getComputerChoice == 'paper'){
            humanScore += 0;
            computerScore += 0;
            console.log("It's a tie.")
        } else if (getHumanChoice == 'paper' && getComputerChoice == 'scissors'){
            humanScore += 0;
            computerScore += 1;
            console.log("You lose! Scissors beat Paper.")
        } else if (getHumanChoice =='scissors' && getComputerChoice == 'rock'){
            humanScore += 0;
            computerScore += 1;
            console.log("You lose! Rock beats Scissors.")
        } else if (getHumanChoice == 'scissors' && getComputerChoice == 'paper'){
            humanScore += 1;
            computerScore += 0;
            console.log("You win! Scissors beats Paper.")
        } else if (getHumanChoice == 'scissors' && getComputerChoice == 'scissors'){
            humanScore += 0;
            computerScore += 0;
            console.log("It's a tie.")
        } 
    }

    while (i<5) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);

        i++;
    }

    if (humanScore > computerScore){
        console.log("Congratulations!!! You won the game.")
    } else {
        console.log("You lost. Better luck next time.")
    }
}





