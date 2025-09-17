let userscore =0;
let compscore = 0;
const choices=document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userscoredemo = document.querySelector("#user-score");
let compscoredemo = document.querySelector("#comp-score");
let tag= document.querySelector("#tag");


const playGame= (userChoice) =>{//we  will generate random choice from compyter after that we will determine whether computer will win or user.and update the score.
console.log("user choice=",userChoice);
//now Generate computer choice //* moduler way of programming make --functions ruseable , so make seperate functions.
const compchoice =genCompChoice();
console.log("comp Choice=", compchoice);
if(userChoice === compchoice){
drawGame();
}else{
    let userwin = true;
    if(userChoice ==="rock"){
        //comp choice will be paper or scissor
       userwin= compchoice === "paper" ? false : true;// this is compact way
    }
    else if (userChoice === "paper"){
        //comp choice will be rock or scissor
        userwin = compchoice === "scissors" ? false:true;
    }
    else{
        //remaining userchoice is scissors  and compchoice remaing is rock and paper  
      userwin = compchoice === "rock" ? false: true;
    }
showWinner(userwin, userChoice ,compchoice);
    
}
}
const genCompChoice = ()=> {
    //rock sciccor stone
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}
// write function for draw ga!me uif comp user value is same 
const drawGame = () =>{
    
       // console.log("game was draw");
        msg.innerText ="Game draw, Play agian";
        msg.style.backgroundColor ="black";
    }
    
    const showWinner =(userwin, userChoice, compchoice) =>{
        if(userwin== true){
            userscore++;
            userscoredemo.innerText = userscore;
            console.log("You win");
            msg.innerText =`You win! Your ${userChoice}  beats ${compchoice}`;
            msg.style.backgroundColor = "green";

        }
        else{
           // console.log("You lose");
            compscore++;
            compscoredemo.innerText = compscore;

            msg.innerText =`You lost, ${compchoice} beats your ${userChoice}`;
            msg.style.backgroundColor ="red";
        }

    }


choices.forEach((choice) =>{
    console.log(choice);
choice.addEventListener("click",()=>{
    const userChoice= choice.getAttribute("id");
    //console.log(" choice was clicked", userChoice );
   playGame(userChoice);

});
});
window.alert("welcome to Ghazalli network");
//const demoOpr= ()=>{
    tag.addEventListener("click" , ()=>{
tag.innerText= "xyz";
    })

