var box1 = document.getElementById("box1");
var box2 = document.getElementById("box2");
var box3 = document.getElementById("box3");
var box4 = document.getElementById("box4");
var box5 = document.getElementById("box5");
var box6 = document.getElementById("box6");
var box7 = document.getElementById("box7");
var box8 = document.getElementById("box8");
var box9 = document.getElementById("box9");

var text = "O";
var count = 0;

// Text Rendering 
function playerTurn() {
    if (count % 2 === 0) {
        text = "O";
    } else {
        text = "X";
    }
}

//Print O & X in boxes
function game(i) {
    if (i === "box1" && box1.innerHTML === "") {
        box1.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box2" && box2.innerHTML === "") {
        box2.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box3" && box3.innerHTML === "") {
        box3.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box4" && box4.innerHTML === "") {
        box4.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box5" && box5.innerHTML === "") {
        box5.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box6" && box6.innerHTML === "") {
        box6.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box7" && box7.innerHTML === "") {
        box7.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box8" && box8.innerHTML === "") {
        box8.innerHTML = text;
        count++;
        console.log(count);
    } else if (i === "box9" && box9.innerHTML === "") {
        box9.innerHTML = text;
        count++;
        console.log(count);
    }
    playerTurn();
    winPatterns();
}

// compare boxes for winnig patterns
function winPatterns() {
    // Player O 
    if (box1.innerHTML === "O" && box2.innerHTML === "O" && box3.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box4.innerHTML === "O" && box5.innerHTML === "O" && box6.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box7.innerHTML === "O" && box8.innerHTML === "O" && box9.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box1.innerHTML === "O" && box4.innerHTML === "O" && box7.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box2.innerHTML === "O" && box5.innerHTML === "O" && box8.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box3.innerHTML === "O" && box6.innerHTML === "O" && box9.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box1.innerHTML === "O" && box5.innerHTML === "O" && box9.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    } else if (box3.innerHTML === "O" && box5.innerHTML === "O" && box7.innerHTML === "O") {
        console.log("winner");
        alert("O is Winner")
        refresh();
    }
    // Player X 
    if (box1.innerHTML === "X" && box2.innerHTML === "X" && box3.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box4.innerHTML === "X" && box5.innerHTML === "X" && box6.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box7.innerHTML === "X" && box8.innerHTML === "X" && box9.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box1.innerHTML === "X" && box4.innerHTML === "X" && box7.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box2.innerHTML === "X" && box5.innerHTML === "X" && box8.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box3.innerHTML === "X" && box6.innerHTML === "X" && box9.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box1.innerHTML === "X" && box5.innerHTML === "X" && box9.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    } else if (box3.innerHTML === "X" && box5.innerHTML === "X" && box7.innerHTML === "X") {
        console.log("winner");
        alert("X is Winner")
        refresh();
    }
}

//Double click disable function
function refresh() {
    box1.innerHTML = "";
    box2.innerHTML = "";
    box3.innerHTML = "";
    box4.innerHTML = "";
    box5.innerHTML = "";
    box6.innerHTML = "";
    box7.innerHTML = "";
    box8.innerHTML = "";
    box9.innerHTML = "";
}