const cells = document.querySelectorAll(".cell");

let board = ["","","","","","","","",""];

const human = "X";
const ai = "O";

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

function playerMove(e){

    let index = e.target.dataset.index;

    if(board[index] !== "") return;

    board[index] = human;
    e.target.innerText = human;

    if(checkWinner(board,human)){
        alert("You Win!");
        return;
    }

    if(isDraw()){
        alert("Draw!");
        return;
    }

    aiMove();
}

function aiMove(){

    let bestMove = minimax(board, ai).index;

    board[bestMove] = ai;

    cells[bestMove].innerText = ai;

    if(checkWinner(board, ai)){
        alert("AI Wins!");
        return;
    }

    if(isDraw()){
        alert("Draw!");
    }
}

function minimax(newBoard, player){

    let emptySpots = newBoard
    .map((val,index)=> val==="" ? index:null)
    .filter(val=>val!==null);

    if(checkWinner(newBoard,human))
        return {score:-10};

    if(checkWinner(newBoard,ai))
        return {score:10};

    if(emptySpots.length===0)
        return {score:0};

    let moves=[];

    for(let i=0;i<emptySpots.length;i++){

        let move={};
        move.index=emptySpots[i];

        newBoard[emptySpots[i]]=player;

        if(player===ai){
            let result=minimax(newBoard,human);
            move.score=result.score;
        }
        else{
            let result=minimax(newBoard,ai);
            move.score=result.score;
        }

        newBoard[emptySpots[i]]="";

        moves.push(move);
    }

    let bestMove;

    if(player===ai){

        let bestScore=-10000;

        for(let i=0;i<moves.length;i++){
            if(moves[i].score>bestScore){
                bestScore=moves[i].score;
                bestMove=i;
            }
        }

    }else{

        let bestScore=10000;

        for(let i=0;i<moves.length;i++){
            if(moves[i].score<bestScore){
                bestScore=moves[i].score;
                bestMove=i;
            }
        }
    }

    return moves[bestMove];
}

function checkWinner(board, player){

    return winPatterns.some(pattern=>{
        return pattern.every(index=>{
            return board[index]===player;
        });
    });
}

function isDraw(){
    return board.every(cell=>cell!=="");
}

function restartGame(){

    board=["","","","","","","","",""];

    cells.forEach(cell=>{
        cell.innerText="";
    });
}
let playerScore=0;
let aiScore=0;
let drawScore=0;
playerScore++;
document.getElementById("playerScore").innerText=playerScore;
aiScore++;
document.getElementById("aiScore").innerText=aiScore;
drawScore++;
document.getElementById("drawScore").innerText=drawScore;
document.getElementById("status").innerText="AI Thinking...";
document.getElementById("status").innerText="Your Turn";
function checkWinner(board,player){

    for(let pattern of winPatterns){

        if(pattern.every(index=>board[index]===player)){

            pattern.forEach(index=>{
                cells[index].classList.add("winner");
            });

            return true;
        }
    }

    return false;
}
const themeBtn=document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

});
confetti();

