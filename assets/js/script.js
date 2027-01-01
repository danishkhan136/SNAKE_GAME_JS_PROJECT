const board = document.querySelector(".board");
const blockHeight = 30
const blockWidth = 30

const cols = Math.floor(board.clientWidth / blockWidth)
const rows = Math.floor(board.clientHeight / blockHeight)

// for(let i = 0;i<rows*cols;i++){
//     const block = document.createElement("div");
//     block.classList.add("block");
//     board.appendChild(block);
// }

// total blocks: any number rows *cols
// ex: 4*3 =12
// for every i or block to find postion we calcute :
// row : Math.floor(a/b) to get exact number without decimal point 
// col : 0%4 to find this we use this formula a-(b*Math.floor(a/b))
// Visual result:
// i=0  i=1  i=2  i=3   → row 0
// i=4  i=5  i=6  i=7   → row 1
// i=8  i=9  i=10 i=11  → row 2
//remember here we calculate postion not the count of rows and cols
// postion variable are row and col
// example
// const row = Math.floor(i / cols);
// i = 6;
// 6 / 4 = 1.5;
// Math.floor(1.5) = 1;
// const col = i % cols;
// 6 % 4 = 2;
// On i 6 the row and col will be :
// i = 6;
// row = 1;
// col = 2;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    }
}

// block.dataset.row = row;
// block.dataset.col = col;