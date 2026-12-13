
let count = Number(prompt("Có bao nhiêu người tham gia?"));

let names = [];
for (let i = 1; i <= count; i++) {
  let name = prompt("Nhập tên người thứ " + i + ":");
  names.push(name);
}

names.sort((a, b) => a.localeCompare(b));

let list = document.getElementById("list");
for (let i = 0; i < names.length; i++) {
  list.innerHTML += "<li>" + names[i] + "</li>";
}