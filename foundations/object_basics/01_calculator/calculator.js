function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function sum(arr) {
  return arr.reduce((acc, current) => acc + current, 0);
}

function multiply(arr) {
  return arr.reduce((product, current) => product * current);
}

function power(num1, num2) {
  return num1 ** num2;
}

function factorial (num) {
  if(num === 1 || num === 0) {
    return 1;
  }

  for(i = num; i > 0; i--) {
    num *= i;
  }
}

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
