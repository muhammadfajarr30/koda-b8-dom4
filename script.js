const chessboard = document.createElement("div");
chessboard.classList.add("chessboard");

const title = document.createElement("h1")
title.textContent = "Chessboard Game"

for (let row = 0; row < 8; row++) {
  for (let column = 0; column < 8; column++) {
    const square = document.createElement("div");
    square.classList.add("square");

    if ((row + column) % 2 === 0) {
      square.classList.add("white");
    } else {
      square.classList.add("black");
    }
    chessboard.appendChild(square);
  }
}

document.body.append(title);
document.body.append(chessboard);
