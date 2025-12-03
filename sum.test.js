const {sum, errFun} = require("./exports");

// Matchers
// toBe: tests equality of primitive values(numbers, strings, booleans)
test("adds 1 + 2 equals ", () => {
  expect(sum(1, 2)).toBe(3);
});

// toEqual: tests equality of complex data structures(objects,arrays)

test("object asignmet", () => {
  const data = { name: "Liya" };
  data["age"] = 22;

  expect(data).toEqual({ name: "Liya", age: 22 });
});

// toBeFalsy: checks if a value is falsy

test("zero is falsy", () => {
  expect(0).toBeFalsy();
});

// toBeTruthy: checks if a value is truthy

test("one is tuthy", () => {
  expect(1).toBeTruthy();
});

// throws: checks if a function throws an error
test("cheks if errorFun throws when given invalid input", () => {
  expect(() => errFun("invalid input")).toThrow();
});
    