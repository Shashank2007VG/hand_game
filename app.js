let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorePara=document.querySelector("#user-score")
const CompscorePara=document.querySelector("#comp-score")

const compChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};
const drawgame=()=>{
    console.log("It's a draw");
    msg.innerText=`Game Draw ! Play Again`;
    msg.style.backgroundColor="Brown";
};
const showWinner=(userWin,userchoice,CompChoice)=>{
    if(userWin){
        userscore++;
        userscorePara.innerText=userscore;
        msg.innerText=`You Win !! Your ${userchoice} beats ${CompChoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++;
        CompscorePara.innerText=compscore
        msg.innerText=`You Lose !! ${CompChoice} beats Your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}

const playgame=(userchoice)=>{
  console.log("User Choice =",userchoice);
  const CompChoice=compChoice();
  console.log("Comp Choice =",CompChoice);

  if(userchoice===CompChoice){
    drawgame();
  }else{
    let userWin=true;
    if(userchoice==="rock"){
        userWin=CompChoice==="paper"?false:true;
    }else if(userchoice==="paper"){
        userWin=CompChoice==="scissors"?false:true;
    }else{
        userWin=CompChoice==="rock"?false:true;
    }
    showWinner(userWin,userchoice,CompChoice);
  }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);  
    })
});