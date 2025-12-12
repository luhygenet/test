const { sum, errFun, fetchError, errorPromise } = require("./exports");

// Matchers
// toBe: tests equality of primitive values(numbers, strings, booleans)
// test("adds 1 + 2 equals ", () => {
//   expect(sum(1, 2)).toBe(3);
// });

// // toEqual: tests equality of complex data structures(objects,arrays)

// test("object asignmet", () => {
//   const data = { name: "Liya" };
//   data["age"] = 22;

//   expect(data).toEqual({ name: "Liya", age: 22 });
// });

// toBeFalsy: checks if a value is falsy

// test("zero is falsy", () => {
//   expect(0).toBeFalsy();
// });

// toBeTruthy: checks if a value is truthy

// test("one is tuthy", () => {
//   expect(1).toBeTruthy();
// });

// throws: checks if a function throws an error
// test("cheks if errorFun throws when given invalid input", () => {
//   expect(() => errFun("invalid input")).toThrow();
// });

//test async code with done()
// test("the data is peanut butter", (done) => {
//   function callback(dtaa) {
//     try {
//       expect(dtaa).toBe("peanut butter");
//       done();
//     } catch (error) {
//       done(error);
//     }
//   }
//   fetchError(callback);
// });

// test promises
// test("testing peanut butter with promises", () => {
//   return expect(errorPromise()).resolves.toBe("peanut butter");
// });

// test("testing peanut butter fails cuz it doesn't reject promises", () => {
//   return expect(errorPromise()).rejects.toBe("peanut butter");
// });

// test async await
// test("testing peanut butter with async await", async() => {
//    const data = await errorPromise()
//    expect(data).toBe("peanut butter")
// })

// test mocks
// test("testing a mock function,", () => {
//   const mockCallBack = jest.fn((x) => 42 + x);

//   expect(mockCallBack(1)).toBe(43);
//   expect(mockCallBack).toHaveBeenCalledWith(1);
// });

// testing spies
test("testing a spy,", () => {
  const video = {
    play() {
      return true;
    },
  };

  const spy = jest.spyOn(video, "play");
  video.play();
  expect(spy).toHaveBeenCalled();
  spy.mockRestore();
});
