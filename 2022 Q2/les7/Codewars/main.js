// /Сума всіх внутрішніх кутів будь-якого трикутника на площині завжди дорівнює \(180^{\circ }\).

// Формула

//Третій кут=180 - (Кут1+Кут2)

// Приклад

// Якщо два відомі кути дорівнюють 50^ і 60^:
// 1. Додайте відомі кути: 50^ + 60^ = 110^.
// 2. Відніміть результат від 180^: 180^ - 110^= 70.
// Важлива умова: сума двох заданих кутів має бути суворо меншою за 180^, інакше такий трикутник не існує./ 


// ###    Вам задано два внутрішні кути (у градусах) трикутника.

// Напишіть функцію, яка повертає третє число.

// Примітка: перевірятимуться лише додатні цілі числа.




// function otherAngle(a, b) {
//   let res = 0;
//   res = 180 - (a +b);
   
//   return res;
// }


// function otherAngle(a, b) {
//   return 180 - (a +b);
// }





// let res = otherAngle(30,60);
// console.log(res);
// res = otherAngle(60,60);
// console.log(res);
// res = otherAngle(43,78);
// console.log(res);
// res = otherAngle(10,20);
// console.log(res);



//     assert.strictEqual(otherAngle(30, 60), 90);
//     assert.strictEqual(otherAngle(60, 60), 60);
//     assert.strictEqual(otherAngle(43, 78), 59);
//     assert.strictEqual(otherAngle(10, 20), 150);
//   });




// function greet(){
  
//   return "hello world!"
// }


// let greeting = greet();
// console.log(greeting);