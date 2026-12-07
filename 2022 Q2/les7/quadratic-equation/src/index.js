// module.exports = function solveEquation(equation) {

//   const equationArguments = equation.split(" ");

//   const a = equationArguments[0];
//   const b = equationArguments[4];
//   const c = equationArguments[8];

//   console.log(equationArguments);

//   const desc = b**2 - 4 * a * c;

//   const x1 = (-b + Math.sqrt(desc)) / (2 * a);
//   const x2 = (-b - Math.sqrt(desc)) / (2 * a);

//   return [x1, x2];
// };

// console.log(module.exports("294 * x^2 - 141195558 * x - 1600964090384736"));





module.exports = function solveEquation(equation) {
  const parts = equation.split(' ');

  const a = Number(parts[0]);
  // const b = Number(parts[3] + parts[4]);
  const b = Number(parts[3]=== "-" ?  parts[4] * -1 : parts[4]);
  // const c = Number(parts[7] + parts[8]);
  const c = Number(parts[7] === '-' ? parts[8] * -1 : parts[8]);

  const desc = b ** 2 - 4 * a * c;

  const x1 = Math.round((-b + Math.sqrt(desc)) / (2 * a));
  const x2 = Math.round((-b - Math.sqrt(desc)) / (2 * a));

  return [x1, x2].sort((left, right) => left - right);
};

