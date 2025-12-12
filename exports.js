function sum(a, b) {
  return a + b;
}

function errFun(input) {
  if (typeof input !== "number") {
    throw new Error("Invalid input: not a number");
  }
}

function fetchError(callback) {
  setTimeout(() => {
    callback("peanut butter");
  }, 1000);
}

function errorPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("peanut butter"), 1000);
  });
}

module.exports = { sum, errFun, fetchError, errorPromise };
