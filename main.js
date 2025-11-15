let currentPuzzle=[]; // User Interacting Sudoku Board
let finalPuzzle=[]; // Final Sudoku Solution

const boardSize=81; // Grid Size is 81 that is 9*9

const sudokuBoard=document.getElementById("sudokuBoard");
const checkAnswer=document.getElementById("checkAnswer");
const revealAnswer=document.getElementById("revealAnswer");
const newGame=document.getElementById("newGame");
const message=document.getElementById("message");

// current puzzle + final puzzle Array

function startNewSudoku(){

    // This the Final Answer of the Sudoku Puzzle
    finalPuzzle=[
        5,3,4,6,7,8,9,1,2,
        6,7,2,1,9,5,3,4,8,
        1,9,8,3,4,2,5,6,7,
        8,5,9,7,6,1,4,2,3,
        4,2,6,8,5,3,7,9,1,
        7,1,3,9,2,4,8,5,6,
        9,6,1,5,3,7,2,8,4,
        2,8,7,4,1,9,6,3,5,
        3,4,5,2,8,6,1,7,9
    ];

    // This is the Current Sudoku Board with blank Cells( 0 indicates that cell is empty)

    currentPuzzle=[
        5,3,0,0,7,0,0,0,0,
        6,0,0,1,9,5,0,0,0,
        0,9,8,0,0,0,0,6,0,
        8,0,0,0,6,0,0,0,3,
        4,0,0,8,0,3,0,0,1,
        7,0,0,0,2,0,0,0,6,
        0,6,0,0,0,0,2,8,6,
        0,0,0,4,1,9,0,0,5,
        0,0,0,0,8,0,0,7,9
    ];

}

// This is the Part that Displays the Sudoku Board

function displayBoard(){
    sudokuBoard.innerHTML='';
    message.textContent='';
    revealAnswer.disabled=false;

    for(let index=0; index<boardSize;index++){
        const cell=document.createElement('sudokuCell');
        cell.classList.add('cell');

        const startingValue=currentPuzzle[index];

        if(startingValue !== 0){
            cell.textContent=startingValue;
            cell.classList.add('given');
        }
        else{
            cell.textContent='';
            cell.classList.add('empty');
            cell.addEventListener('click',() => cellCursorClick(cell,index))
        }
        cell.dataset.index=index;
        sudokuBoard.appendChild(cell);
    }
}

// User Cursor Clicks Section

function cellCursorClick(cellElement,index){
    let currentValue=parseInt(cellElement.textContent) || 0;
    let newValue = currentValue === 9 ? 0 : currentValue+1; // User cell Clicks Starts From 0-9 after 9 blank cell is shown
    
    cellElement.textContent=newValue === 0 ? '' : newValue;
    currentPuzzle[index]=newValue;

    cellElement.classList.remove('wrong');
    message.textContent='';
    message.classList.remove('success','wrong');
}


// This Part Check the Puzzle 

function checkPuzzle(){
    let mistakes=false;
    let filled=true;
    for(let index=0;index<boardSize;index++){
        const userValue = currentPuzzle[index];
        const correctValue=finalPuzzle[index];
        const cell = sudokuBoard.children[index];

        if(userValue === 0){
            filled=false;
            cell.classList.remove('wrong');
            continue;
        }
        if(userValue !== correctValue){
            cell.classList.add('wrong');
            mistakes=true;
        }
        else{
            cell.classList.remove('wrong');
        }

    }
    if(mistakes){
        message.textContent='Oops! Mistakes Found.';
        message.classList.add('wrong');
        message.classList.remove('success');
    }
    else if(filled){
        message.textContent='🎉 Wow ! You Solved the Sudoku!';
        message.classList.add('success');
        message.classList.remove('wrong');
        revealAnswer.disabled=true;
    }
    else{
        message.textContent='Keep Going! There are Some Cells to be Filled Up.'
    }
}

// --- Reveal Answer for the Sudoku ---
function revealSudoku() {
  for (let index = 0; index <boardSize; index++) {
    const cell = sudokuBoard.children[index];
    const correctValue = finalPuzzle[index];

    cell.textContent = correctValue;
    currentPuzzle[index] = correctValue;

    cell.classList.remove('empty', 'wrong');
    cell.classList.add('given');

    cell.replaceWith(cell.cloneNode(true)); 
  }

  message.textContent = 'The puzzle is solved! Start a new game to try again.';
  message.classList.add('success');
  revealAnswer.disabled = true;
}



//  Starting the New Game 
function startNewGame(){
    startNewSudoku();
    displayBoard();
}

// Event Listeners

checkAnswer.addEventListener('click',checkPuzzle);
newGame.addEventListener('click',startNewGame);
revealAnswer.addEventListener('click',revealSudoku);

// Initializing the Game
startNewGame();