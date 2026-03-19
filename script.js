function getComputerChoice(){
    let choice=parseInt(Math.floor(Math.random() *3));
    switch(choice){
        case 0:return "rock";
                break;
        case 1:return "paper";
                break;
        case 2: return "scissors";
                break;
    }
}

function getHumanChoice(){
    let humanChoice=prompt("Enter your choice");
    return humanChoice.toLowerCase();
}

let humanScore=0;
let computerScore=0;

function playRound(humanSelection,computerSelection){
    if(humanSelection=="rock" && computerSelection=="scissors" ||
       humanSelection=="scissors" && computerSelection=="paper" ||
       humanSelection=="paper" && computerSelection=="rock" 
    ){
        alert(`You won! ${humanSelection} beats ${computerSelection}`);
        humanScore++;
    }
    else if(humanSelection===computerSelection){
        alert(`round tie: Your choice ${humanSelection} Computer choice ${computerSelection}`);
    }
    else{
        alert(`You lose! ${computerSelection} beats ${humanSelection}`);
        computerScore++;
    }
}

function playGame(){
    let i=0;
    for(i=0;i<5;i++){
        let humanSelection=getHumanChoice();
        let computerSelection=getComputerChoice();
        playRound(humanSelection,computerSelection);
    }

    if(humanScore>computerScore){
        alert("You won! Computer lose");
    }
    else if(humanScore==computerScore){
        alert("Match tied");
    }
    else{
        alert("You lose, Computer won");
    }
}

playGame();
