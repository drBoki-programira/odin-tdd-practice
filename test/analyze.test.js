import analyzeArray from "../src/analyze.js";

test("Example 1", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});

test("Example 2", () => {
  expect(analyzeArray([6, 4, -3, 7])).toEqual({
    average: 3.5,
    min: -3,
    max: 7,
    length: 4,
  });
});
