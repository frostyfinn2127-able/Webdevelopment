
let numbers = [];

while (true) {
  let num = Number(prompt("Nhập một số:"));

  if (numbers.includes(num)) {
    alert("Số " + num + " đã được nhập rồi!");
    console.log("Số " + num + " đã được nhập rồi!");
    break; // dừng chương trình nhập
  }

  numbers.push(num);
}

numbers.sort((a, b) => a - b);

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}