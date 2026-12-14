function sum(a, b) {
  console.log(a, b);

  return a + b;
}

let res = sum(10, 20);

const sum2 = function (a, b, callback) {
  callback();

  return a + b;
};

const sum3 = (a, b) => {
  return a + b;
};

function callback() {
  console.log("hello man!!!");
}

console.log(res);
console.log(sum2(11, 12, callback));
console.log(sum3(123, 124));
//////////////////////////////
//////////////////////////////
//////////////////////////////
//////////////////////////////
//////////////////////////////
//////////////////////////////

console.log("=============----------==============");
console.log("=============----------==============");
console.log("=============----------==============");

const logger = function (...data) {
  console.log(...data, new Date());
};

const summa = function (a, b, logger) {
  logger(a, b);

  const sum = a + b;
  logger(sum);

  return sum;
};

summa(1, 2, logger);

console.log("======================");
console.log("======================");
console.log("======================");

const logger2 = function (data) {
  console.log(data, new Date());
};

const summa2 = function (a, b, logger) {
  logger({ a, b });

  const sum = a + b;
  logger(sum);

  return sum;
};

summa2(1, 2, logger);

console.log("======================");
console.log("======================");
console.log("======================");

const arrowSum3 = (a, b) => {
  return a + b;
};

const someRes = arrowSum3(7, 3);
console.log(someRes);

console.log("=========");

const funcExp = function (a, b, c) {
  console.log(arguments);
  return a + b + c;
};

const func = (a, b) => {
  console.log(arguments);
  return a + b;
};

const res1 = funcExp(1, 2, 3);
console.log(res1);

const res2 = func(1, 2);
console.log(res2);

console.log("======");
console.log("======");
console.log("======");

// const funcConstr = function(name,age){
//   return {name,age};
// }

const funcConstr = function (name, age) {
  this.name = name;
  this.age = age;
  console.log("----");
  console.log(this);

  this.getName = function () {
    console.log(this.name, this.age);
    
  }
};
console.log('====')
let user = new funcConstr("Aleks", 45);
let user2 = new funcConstr("Petya",4444);

console.log({ user });

user.getName();
user2.getName();



