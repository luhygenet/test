function sum(a, b) {
  return a + b;
}

function errFun(input) {
  if (typeof input !== "number") {
    throw new Error("Invalid input: not a number");
  }
}
module.exports = { sum, errFun };
