let AllBtns = document.querySelectorAll(".btn");
let h2 = document.querySelector("h2");
let gameSeq = [];
let uesrSeq = [];
let started = false;
let level = 0;
let color = ['blue','green','red','orange'];

document.addEventListener("keypress",function(){
if(started == false){
  console.log("game started");
  started = true;
  levelUp();
}
});

let blink = function(btn){
    btn.classList.add("white");
    setTimeout(()=>{
    btn.classList.remove("white");
    },250);
}

let levelUp = function(){
    uesrSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let n = Math.floor(Math.random()*4);
    let randomColor = color[n];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
    blink(randomBtn);
}
let resetGame = function(){
    gameSeq = [];
    started = false;
    uesrSeq = []; 
    level = 0;
}
let checkAns = function(idx){
    if (uesrSeq[idx] === gameSeq[idx]) {
    if (uesrSeq.length === gameSeq.length) {
        setTimeout(levelUp, 1000);
    }
}
else{
    h2.innerHTML = `Game Over! your score was <b>${level}</b> <br> Press any key to start again`;
    let body = document.querySelector("body");
    body.classList.add("red")
    setTimeout(function(){
      body.classList.remove("red");
    },250);
    resetGame();
}
}
function btnPress(){
    let btn = this;
    blink(btn);
    let usercolor = btn.getAttribute("id");
    uesrSeq.push(usercolor);
    checkAns(uesrSeq.length-1);
};
for(let btn of AllBtns){
    btn.addEventListener("click",btnPress);
}
