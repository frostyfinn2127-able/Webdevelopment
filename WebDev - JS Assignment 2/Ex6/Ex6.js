
function rollDice() {

    return Math.floor(Math.random() * 6) + 1;
}

let list = document.getElementById("list");
let result;

do {
    result = rollDice();
    list.innerHTML += "<li>" + result + "</li>";
} while (result !== 6);
