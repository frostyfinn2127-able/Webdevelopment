
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

let sides = Number(prompt("The dice have many face?"));

let list = document.getElementById("list");

if (isNaN(sides) || sides < 1) {
    alert("Please enter a number:");
} else {
    let result;
    do {
        result = rollDice(sides);
        list.innerHTML += "<li>" + result + "</li>";
    } while (result !== sides);
}
