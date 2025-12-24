let userScore = 0 ; 
let compScore = 0 ; 

const choices = document.querySelectorAll(".choice") ;
const msg = document.querySelector("#msg") ;

const userScorePara = document.querySelector("#userScore") ;
const computerScorePara = document.querySelector("#ComputerScore");

const generateCompChoice = ()=>{
    const options = ["rock", "paper", "scissors"] ;
    const randomIndex = Math.floor(Math.random() * 3) // to get numbers between 0 and 3 
    return options[randomIndex] ;
}

const drawGame = (compChoice) => {
    console.log("Game was draw")
    msg.innerText = `Game draw, computer chose ${compChoice}` ;
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, compChoice) =>{
    if(userWin){
        userScore++; 
        userScorePara.innerText = userScore ;
        console.log("you win");
        msg.innerText = `You win, computer chose ${compChoice}` ;
        msg.style.backgroundColor = "green" ;
    }else{
        compScore++; 
        computerScorePara.innerText = compScore ;
        console.log("you lose") ;
        msg.innerText = `You lose, computer chose ${compChoice}` ;
        msg.style.backgroundColor = "red" ;
    }
}

const playGame = (userChoice)=> {
     const compChoice = generateCompChoice() ;
     console.log(compChoice) ;

     if(userChoice === compChoice){
        drawGame(compChoice) ;

     }else{
        let userWin = true ; 
        if(userChoice === "rock" ){
            // scissors or paper
            userWin = (compChoice === "paper") ? false : true ; 
        }else if(userChoice === "scissors"){
            //rock, paper 
            userWin = (compChoice === "rock") ? false : true ; 
        }else{ //paper
            //rock , scissors
            userWin = (compChoice === "rock") ? true : false ;
        }

        showWinner(userWin, compChoice) ;
     }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const choiceId = choice.getAttribute("id");
        console.log(`${choiceId} was clicked`)
        playGame(choiceId);
    });
});