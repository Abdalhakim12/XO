let turn = "X";
let title = document.getElementById("title");
let item1 = document.getElementById("item1");
let item2 = document.getElementById("item2");
let item3 = document.getElementById("item3");
let item4 = document.getElementById("item4");
let item5 = document.getElementById("item5");
let item6 = document.getElementById("item6");
let item7 = document.getElementById("item7");
let item8 = document.getElementById("item8");
let item9 = document.getElementById("item9");
let win = document.getElementById("win");
let playerx = document.getElementById("playerx");
let palyero = document.getElementById("playero");

function winner() {
  if (
    item1.innerText === item2.innerText &&
    item2.innerText === item3.innerText &&
    item1.innerText != ""
  ) {
    win.play();
    console.log("Winner");

    item1.style.backgroundColor = "black";
    item2.style.backgroundColor = "black";
    item3.style.backgroundColor = "black";
    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    title.innerText = item1.innerText + " Winner";
    setTimeout(function () {
      location.reload();
    }, 3000);
  } else if (
    item4.innerText === item5.innerText &&
    item5.innerText === item6.innerText &&
    item4.innerText != ""
  ) {
    win.play();

    console.log("Winner");

    item4.style.backgroundColor = "black";
    item5.style.backgroundColor = "black";
    item6.style.backgroundColor = "black";
    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item4.innerText + " Winner";
  } else if (
    item7.innerText === item8.innerText &&
    item8.innerText === item9.innerText &&
    item7.innerText != ""
  ) {
    console.log("Winner");
    win.play();

    item7.style.backgroundColor = "black";
    item8.style.backgroundColor = "black";
    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    item9.style.backgroundColor = "black";
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item7.innerText + " Winner";
  } else if (
    item1.innerText === item4.innerText &&
    item4.innerText === item7.innerText &&
    item1.innerText != ""
  ) {
    console.log("Winner");
    win.play();

    item1.style.backgroundColor = "black";
    item4.style.backgroundColor = "black";
    item7.style.backgroundColor = "black";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item1.innerText + " Winner";
  } else if (
    item2.innerText === item5.innerText &&
    item5.innerText === item8.innerText &&
    item2.innerText != ""
  ) {
    console.log("Winner");
    win.play();

    item2.style.backgroundColor = "black";
    item5.style.backgroundColor = "black";
    item8.style.backgroundColor = "black";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item2.innerText + " Winner";
  } else if (
    item3.innerText === item6.innerText &&
    item6.innerText === item9.innerText &&
    item9.innerText != ""
  ) {
    console.log("Winner");
    win.play();

    item3.style.backgroundColor = "black";
    item6.style.backgroundColor = "black";
    item9.style.backgroundColor = "black";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item3.innerText + " Winner";
  } else if (
    item1.innerText === item5.innerText &&
    item5.innerText === item9.innerText &&
    item1.innerText != ""
  ) {
    console.log("Winner");
    win.play();

    item1.style.backgroundColor = "black";
    item5.style.backgroundColor = "black";
    item9.style.backgroundColor = "black";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item1.innerText + " Winner";
  } else if (
    item3.innerText === item5.innerText &&
    item5.innerText === item7.innerText &&
    item3.innerText != ""
  ) {
    console.log("Winner");

    win.play();
    item3.style.backgroundColor = "black";
    item5.style.backgroundColor = "black";
    item7.style.backgroundColor = "black";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = item3.innerText + " Winner";
  } else if (
    item1.innerText != "" &&
    item2.innerText != "" &&
    item3.innerText != "" &&
    item4.innerText != "" &&
    item5.innerText != "" &&
    item6.innerText != "" &&
    item7.innerText != "" &&
    item8.innerText != "" &&
    item9.innerText != ""
  ) {
    setTimeout(function () {
      location.reload();
    }, 3000);
    title.innerText = "Play Again";

    setInterval(function () {
      title.innerText += ".";
    }, 1000);
  }
}

function game(id) {
  let element = document.getElementById(id);
  if (turn === "X" && element.innerText === "") {
    element.innerText = "X";
    turn = "O";
    title.innerText = "O";
  } else if (turn === "O" && element.innerText === "") {
    element.innerText = "O";
    turn = "X";
    title.innerText = "X";
  }
  winner();
}
