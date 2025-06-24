var count = 0;
let id = 0;
var i = 1;
const win = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 5, 9],
    [3, 5, 7],
    [1, 4, 7],
    [3, 6, 9],
    [2, 5, 8]
];
var player1 = [];
var player2 = [];
var players = [];

function display(block) {
    if (block.querySelector("h2").innerHTML !== "") return;
    count++;
    if (count % 2 != 0) {
        document.querySelector("h3").innerHTML = " Player 2's turn";
        block.querySelector("h2").innerHTML = "X";
        id = block.id;
        player1.push(id);
    } else {
        document.querySelector("h3").innerHTML = " Player 1's turn";
        block.querySelector("h2").innerHTML = "O";
        id = block.id;
        player2.push(id);
    }
    players.push(id);
    checkwinp1();
    checkwinp2();
    checktie();
}

function checkwinp1() {
    for (var i = 0; i < win.length; i++) {
        var wincondition = win[i];
        var count = 0;
        var winflag = 0;
        for (var j = 0; j < player1.length; j++) {
            var flag = 0;
            for (var k = 0; k < wincondition.length; k++) {
                if (player1[j] == wincondition[k]) {
                    flag = 1;
                    break;
                }
            }
            if (flag == 1) {
                count++;
            }
        }
        if (count == 3) {
            winflag = 1;
            break;
        }
    }
    if (winflag == 1) {
        document.querySelector("h3").innerHTML = " ";
        document.querySelector("h4").innerHTML = "PLAYER 1 WINS 🎉🏆";
    }
}


function checkwinp2() {
    for (var i = 0; i < win.length; i++) {
        var wincondition = win[i];
        var count = 0;
        var winflag = 0;
        for (var j = 0; j < player2.length; j++) {
            var flag = 0;
            for (var k = 0; k < wincondition.length; k++) {
                if (player2[j] == wincondition[k]) {
                    flag = 1;
                    break;
                }
            }
            if (flag == 1) {
                count++;
            }
        }
        if (count == 3) {
            winflag = 1;
            break;
        }
    }
    if (winflag == 1) {
        document.querySelector("h3").innerHTML = " ";
        document.querySelector("h4").innerHTML = "PLAYER 2 WINS 🎉🏆";
    }
}

function checktie() {
    if (players.length == 9) {
        document.querySelector("h3").innerHTML = " ";
        document.querySelector("h4").innerHTML = "it's a TIE🫂";
    }
}

function newgame() {
    document.querySelector('#RESET').addEventListener('click', () => {
        window.location.reload(true);
    })
}