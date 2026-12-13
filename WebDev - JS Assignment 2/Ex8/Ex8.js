
function concat(array) {
    let text = "";
    for (let i = 0; i < array.length; i++) {
        text += array[i];
    }
    return text;
}

let bands = ["Johnny", "DeeDee", "Joey", "Marky"];

let result = concat(bands);
document.getElementById("output").innerHTML = result;
