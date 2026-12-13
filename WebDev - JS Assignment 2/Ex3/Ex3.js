
let dogs = [];
for (let i = 1; i <= 6; i++) {
  let dog = prompt("Nhập tên con chó thứ " + i + ":");
  dogs.push(dog);
}

dogs.sort((a, b) => b.localeCompare(a));

let list = document.getElementById("list");
for (let i = 0; i < dogs.length; i++) {
  list.innerHTML += "<li>" + dogs[i] + "</li>";
}