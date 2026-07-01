let num = "allla";
if (num == null || isNaN(num)) {
  console.log("Ошибка: введено не число.");
} else {
  if (+num % 2 === 0) {
    console.log("Число чётное.");
  } else {
    console.log("Число нечётное.");
  }

  if (num > 0) {
    console.log("Число положительное.");
  } else if (num < 0) {
    console.log("Число отрицательное.");
  } else if (num === 0) {
    console.log("Число равно нулю.");
  }
}
