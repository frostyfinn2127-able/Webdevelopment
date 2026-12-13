
let numbers = [];

for (let i = 1; i <= 5; i++) {
  let num = Number(prompt("Nhập số thứ " + i + ":"));
  numbers.push(num);
}

for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}