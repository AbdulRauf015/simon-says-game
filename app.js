let gameSeq=[]
let userSeq=[]
let btns=["box1","box2","box3","box4"]
let h2=document.querySelector("h2");


let start=false;
let level=0;


//  Step 1 game start
document.addEventListener("keypress", function(){
    if(start==false){
        console.log("Game Started");
        start=true;
        levelUp();
    }
})

// Step 2
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`

    let randomIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randomIdx];
    let randomColorClassAcess=document.querySelector(`.${randomColor}`);
    gameFlash(randomColorClassAcess);
    gameSeq.push(randomColor);
    console.log(gameSeq)


}

function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(function(){
        btn.classList.remove("gameFlash");
    }, 1000)
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    }, 500)
}

function checkAns(index){
    // let index=level-1;

    if(gameSeq[index]===userSeq[index]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML=`Game over your high score was ${level} Try again to press any key`
        document.body.style.backgroundColor="red";
        setTimeout(function(){
            document.body.style.backgroundColor="black";
        },190)
        reset();
    }
}

//step 3
function btnPress(){
    let btn=this;
    userFlash(btn);
 
    userColor=btn.getAttribute("id")
    userSeq.push(userColor);
    
    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".box");
for(btnss of allBtns){
    btnss.addEventListener("click", btnPress);

}

function reset(){
    gameSeq=[];
    userSeq=[];
    level=0;
    start=false;
}