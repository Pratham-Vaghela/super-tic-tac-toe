// // for testing
// // const options = ["X", "O"];

// // function getRandomSymbol() {
// //   return options[Math.floor(Math.random() * options.length)];
// // }

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const gameState = {
  boards: Array.from({ length: 9 }, () => Array(9).fill("")),
  bigBoard: Array(9).fill(""),
  nextBoard : null,
  currentBoard : null
};

console.log(gameState);

const PLAYER_X = "X";
const PLAYER_O = "O";

const TURN_X = "turnX";
const TURN_O = "turnO";

const CLASS_WINNER = "winner";
const CLASS_DRAW = "draw";
const CLASS_PLAYED = "played";
const CLASS_ACTIVE = "activate";
const CLASS_DISABLED = "disabled";
const CLASS_INNER_ACTIVE = "innerActivate";

const resetBtn = document.querySelector(".reset");

const SYMBOL_DRAW = "=";

const menu = document.querySelector(".menu");

const turnContainer = document.querySelector(".turn");

const title = document.querySelector(".title");

let isBigWinner = false;
const board = document.querySelector(".board");
let turn = TURN_O;

for (let i = 1; i <= 9; i++) {
  const mainDiv = document.createElement("div");
  mainDiv.classList.add("mainSquare", `mainSquare-${i}`, CLASS_ACTIVE);
  for (let j = 1; j <= 9; j++) {
    const innerDiv = document.createElement("div");
    innerDiv.classList.add("innerSquare", `innerSquare-${j}`, CLASS_INNER_ACTIVE);
    // innerDiv.innerText = getRandomSymbol();
    mainDiv.append(innerDiv);
    mainDiv.dataset.big = i;
    innerDiv.dataset.small = j;
  }
  board.append(mainDiv);
}
console.log(turn);
turnContainer.textContent = "O";
turnContainer.classList.add("colorO")

const bigSquares = [...document.querySelectorAll(".mainSquare")];
const smallSquares = [...document.querySelectorAll(".innerSquare")];

board.addEventListener("click", (e) => {
  if (e.target.classList.contains("innerSquare")) {
    if (e.target.classList.contains(CLASS_PLAYED)) return;

    e.target.classList.add(CLASS_PLAYED);
    e.target.classList.add("pop");

    setTimeout(() => {
      e.target.classList.add("pop");
    }, 250);

    title.classList.add("hide")
    menu.classList.remove("hide")
    
    const targetedSquare = e.target;
    const bigIndex =Number(targetedSquare.closest(".mainSquare").dataset.big) - 1;
    const smallIndex = Number(targetedSquare.dataset.small) - 1;
    const currentPlayer = turn === TURN_O ? PLAYER_O : PLAYER_X;

    targetedSquare.classList.add(turn === TURN_O ? "colorO" : "colorX");

    gameState.boards[bigIndex][smallIndex] = currentPlayer;

    
    console.log(turnContainer)
    
    targetedSquare.textContent = gameState.boards[bigIndex][smallIndex];
    
    turn = turn === TURN_O ? TURN_X : TURN_O;
    turnContainer.classList.remove("colorO", "colorX")
    turnContainer.textContent = turn === TURN_O ? "O" : "X"
    turnContainer.classList.add(turn === TURN_O ? "colorO" : "colorX")

    console.log(gameState);

    findNextBoard(bigIndex, targetedSquare);
  }
});

resetBtn.addEventListener("click", () => {
  resetGame();
})

function resetGame(){
  gameState.boards = Array.from({ length: 9 }, () => Array(9).fill(""));
  gameState.bigBoard = Array(9).fill("");
  gameState.nextBoard = null;
  gameState.currentBoard = null;

  isBigWinner = false;
  console.log("reset");
  turn = TURN_X
  turnContainer.textContent = turn === TURN_X ? PLAYER_X : PLAYER_O;
  turnContainer.classList.remove("colorX", "colorO");
  turnContainer.classList.add(turn === TURN_O ? "colorO" : "colorX");


  bigSquares.forEach((square) => {
    square.classList.remove(
      CLASS_DISABLED,
      CLASS_DRAW,
      CLASS_WINNER,
      "colorX",
      "colorO",
      "hide"
    );
    square.classList.add(CLASS_ACTIVE);
  });

  document.querySelectorAll(".winner-label").forEach((label) => label.remove());

  smallSquares.forEach((square) => {
    square.classList.remove(CLASS_PLAYED, CLASS_INNER_ACTIVE, "hide");
    square.classList.add(CLASS_INNER_ACTIVE)
    square.textContent = ""
  })
  board.classList.remove("big-winner", "colorX", "colorO")
}

function findNextBoard(bigIndex, targetedSquare) {
  const nextBoardId= targetedSquare.dataset.small;
  const currentBoard = targetedSquare.closest(".mainSquare");

  gameState.nextBoard = nextBoardId;
  gameState.currentBoard = currentBoard;
  const nextBoard = bigSquares.find((el) => el.dataset.big === nextBoardId);


  checkSmallWinner(currentBoard, bigIndex);
  checkBigWinner();
  checkDraw(currentBoard, bigIndex);
  activateBoard(nextBoard)
  // console.log(typeof nextBoards);

}


function activateBoard(nextBoard){
  smallSquares.forEach((square) => {
    if (square.closest(".mainSquare") === nextBoard) {
      [...nextBoard.children].forEach((child) => {
        child.classList.add(CLASS_INNER_ACTIVE);
      });
    } else {
      square.classList.remove(CLASS_INNER_ACTIVE);
    }
  });

  bigSquares.forEach((square) =>
    square.classList.toggle(CLASS_DISABLED, square !== nextBoard),
  );
  bigSquares.forEach((square) =>
    square.classList.toggle(CLASS_ACTIVE, square === nextBoard),
  );

 if (
   nextBoard.classList.contains("winner") ||
   nextBoard.classList.contains("draw")
 ) {
   for (let square of bigSquares) {
     if (
       square.classList.contains("winner") ||
       square.classList.contains("draw")
     ) {
       continue;
     }
     square.classList.add(CLASS_ACTIVE);
     square.classList.remove(CLASS_DISABLED);
     [...square.children].forEach((child) => {
       child.classList.add(CLASS_INNER_ACTIVE);
     });
   }
   console.log("can not play here");
 } 
}

function checkSmallWinner(currentBoard, bigIndex) {

  for (let pattern of winPatterns) {
    let pos1val = gameState.boards[bigIndex][pattern[0]];
    let pos2val = gameState.boards[bigIndex][pattern[1]];
    let pos3val = gameState.boards[bigIndex][pattern[2]];
    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        if (pos1val === PLAYER_O) {
          currentBoard.classList.add("colorO");
        } else {
          currentBoard.classList.add("colorX");
        }
        gameState.bigBoard[bigIndex] = pos1val;
        [...currentBoard.children].forEach((square) => {
          square.classList.add("hide")
        })
        const label = document.createElement("div");
        label.className = "winner-label";
        label.textContent = pos1val;
        currentBoard.append(label);
        // currentBoard.textContent = pos1val;
        currentBoard.classList.add("winner");
      }
    }
  }
}

function checkBigWinner(){
  for (let pattern of winPatterns) {
    let pos1Val = bigSquares[pattern[0]].classList.contains("winner")
      ? gameState.bigBoard[pattern[0]]
      : "";
    let pos2Val = bigSquares[pattern[1]].classList.contains("winner")
      ? gameState.bigBoard[pattern[1]]
      : "";
    let pos3Val = bigSquares[pattern[2]].classList.contains("winner")
      ? gameState.bigBoard[pattern[2]]
      : "";

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        if (pos1Val === SYMBOL_DRAW) return;
        if (pos1Val === PLAYER_O) {
          console.log("big winner is O");
          board.classList.add("colorO");
        } else if (pos1Val === PLAYER_X) {
          console.log("big winner is X");
          board.classList.add("colorX");
        }
        isBigWinner = true;
        bigSquares.forEach((square) => {
          square.classList.add("hide");
        });
        const label = document.createElement("div");
        label.className = "winner-label";
        label.textContent = pos1Val;
        board.append(label);
        board.classList.add("big-winner");
      }
    }
  }
}

function checkDraw(currentBoard, bigIndex){

  let count = 0;
  // console.log(count);
  
  gameState.boards[bigIndex].forEach((square) => {
    if (square !== "") {
      count++;
    }
  });

  if (count === 9 && !currentBoard.classList.contains("winner")) {
    currentBoard.innerText = "=";
    currentBoard.classList.add("draw");
    gameState.bigBoard[bigIndex] = "=";
  }
  console.log(count);

  count = 0;

  if (isBigWinner === false && gameState.bigBoard.every((item) => item !== "")) {
    board.innerText = "=";
    board.classList.add("big-winner");
    board.classList.add("draw");
  }
}

