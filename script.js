// 1. Ввід двох чисел та перевірка кратності 5
function checkSumMod5() {
  let input1 = prompt("Введіть перше число:");
  let num1 = Number(input1);

  let input2 = prompt("Введіть друге число:");
  let num2 = Number(input2);

  let sum = num1 + num2;
  console.log('num1=', num1, 'num2=', num2, 'sum=', sum);

  if (sum % 5 === 0) {
    alert("Сума кратна 5");
  } else {
    alert("Сума не кратна 5");
  }
}

// 2. Функція для площі квадрата
function squareArea(side) {
  return side * side;
}

function handleSquareArea() {
  let s = Number(prompt("Введіть сторону квадрата:"));
  let area = squareArea(s);
  console.log('side=', s, 'area=', area);
  alert('Площа квадрата: ' + area);
}

// 3. Меню з switch-case
function drinkMenu() {
  let choice = prompt("1 - Чай\n2 - Кава\n3 - Сік\n4 - Вода");

  switch (choice) {
    case "1":
      alert("Ви обрали чай");
      break;
    case "2":
      alert("Ви обрали каву");
      break;
    case "3":
      alert("Ви обрали сік");
      break;
    case "4":
      alert("Ви обрали воду");
      break;
    default:
      alert("Такого напою у нас нема");
  }
}

// 4. Обчислення знижки (тернарний оператор)
function finalAmountWithDiscount(amount) {
  let discount = amount > 800 ? 0.05 : amount > 500 ? 0.03 : 0;
  return amount - amount * discount;
}

function handleDiscount() {
  let amount = Number(prompt("Введіть суму покупки (грн):"));
  let finalPrice = finalAmountWithDiscount(amount);
  console.log('original=', amount, 'final=', finalPrice);
  alert('До оплати: ' + finalPrice.toFixed(2) + ' грн');
}

// 5. Перевірка ділення націло
function isDivisible(a, b) {
  if (b === 0) {
    console.warn('Ділення на нуль!');
    return false;
  }
  return a % b === 0;
}

function handleIsDivisible() {
  let a = Number(prompt('Введіть ділене (a):'));
  let b = Number(prompt('Введіть дільник (b):'));
  let result = isDivisible(a, b);
  console.log(a + ' % ' + b + ' === 0 ? ->', result);
  alert(result ? 'Ділиться націло (true)' : 'Не ділиться націло (false)');
}

// 6. Розв'язання квадратного рівняння
function solveQuadratic(a, b, c) {
  console.log('Розв\'язуємо: ', a + 'x^2 + ' + b + 'x + ' + c);
  if (a === 0) {
    console.log('Це не квадратне рівняння (a === 0)');
    alert('a = 0 — це не квадратне рівняння');
    return;
  }

  let d = b * b - 4 * a * c;

  if (d < 0) {
    console.log('Дискримінант =', d, '-- коренів немає (комплексні)');
    alert('Коренів немає (дискримінант < 0). Перевірте консоль для деталей.');
  } else if (d === 0) {
    let x = -b / (2 * a);
    console.log('Дискримінант =', d, '-- один корінь:', x);
    alert('Один корінь: ' + x);
  } else {
    let x1 = (-b + Math.sqrt(d)) / (2 * a);
    let x2 = (-b - Math.sqrt(d)) / (2 * a);
    console.log('Дискримінант =', d, '-- два корені:', x1, x2);
    alert('Два корені: ' + x1 + ', ' + x2);
  }
}

function handleQuadratic() {
  let a = Number(prompt('Введіть коефіцієнт a:'));
  let b = Number(prompt('Введіть коефіцієнт b:'));
  let c = Number(prompt('Введіть коефіцієнт c:'));
  solveQuadratic(a, b, c);
}

// Прив'язка кнопок
document.getElementById('btn-sum-mod5').addEventListener('click', checkSumMod5);
document.getElementById('btn-square-area').addEventListener('click', handleSquareArea);
document.getElementById('btn-drink-menu').addEventListener('click', drinkMenu);
document.getElementById('btn-discount').addEventListener('click', handleDiscount);
document.getElementById('btn-is-divisible').addEventListener('click', handleIsDivisible);
document.getElementById('btn-quadratic').addEventListener('click', handleQuadratic);
