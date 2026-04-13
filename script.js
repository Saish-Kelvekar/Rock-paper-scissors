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
    const rock=document.querySelector("#rock");
    const paper=document.querySelector("#paper");
    const scissor=document.querySelector("#scissor");
    
    
    rock.addEventListener("click",()=>{
        playRound("rock", getComputerChoice());
    });
    paper.addEventListener("click",()=>{
        playRound("paper", getComputerChoice());
    });
    scissor.addEventListener("click",()=>{
        playRound("scissors", getComputerChoice());
    });
    const resetBtn=document.querySelector("#reset");
    resetBtn.addEventListener('click', resetGame);
}

let humanScore=0;
let computerScore=0;
let gameEnd=false;

function playRound(humanSelection,computerSelection){
    if(gameEnd){
        if(confirm("Do you want to play once more?")){
            resetGame();
            return;
        }else{
            return;
        }
    }
    
    const you=document.querySelector("#you");
    const comp=document.querySelector("#comp");
    const rs=document.querySelector("#rs");
    
    if(humanSelection=="rock" && computerSelection=="scissors" ||
       humanSelection=="scissors" && computerSelection=="paper" ||
       humanSelection=="paper" && computerSelection=="rock" 
    ){
        
        humanScore++;
        you.textContent=humanScore;

    }
    else if(humanSelection===computerSelection){
        alert(`round tie: Your choice ${humanSelection} Computer choice ${computerSelection}`);
    }
    else{
        
        computerScore++;
        comp.textContent=computerScore;
    }
    
    if(humanScore===5){
        rs.textContent="You won!";
        gameEnd=true;
    }
    else if(computerScore===5){
        rs.textContent="Computer won!";
        gameEnd=true;
    }
}

function resetGame(){
    humanScore=0;
    computerScore=0;
    gameEnd=false;
    document.querySelector("#you").textContent="0";
    document.querySelector("#comp").textContent="0";
    document.querySelector("#rs").textContent="";
}

function playGame(){
    getHumanChoice();
}

playGame();


