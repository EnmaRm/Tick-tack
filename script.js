const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;
let board = ["","","","","","","","",""];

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

cells.forEach((cell, index)=>{
    cell.addEventListener("click", ()=>handleClick(cell,index));
});

function handleClick(cell, index){
    if(board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    checkWinner();
}

function checkWinner(){
    let winnerFound = false;

    for(let pattern of winPatterns){
        const [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            winnerFound = true;
            break;
        }
    }

    if(winnerFound){
        statusText.textContent = `🎉 Jugador ${currentPlayer} gana!`;
        gameActive = false;
        return;
    }

    if(!board.includes("")){
        statusText.textContent = "😮 Empate!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Turno del jugador: ${currentPlayer}`;
}

function restartGame(){
    board = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Turno del jugador X";

    cells.forEach(cell=>{
        cell.textContent = "";
    });
}