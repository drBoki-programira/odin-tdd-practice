import Calculator from "../src/calculator.js";

const calc = Calculator()

test("Adds two numbers", () =>{
  expect(calc.add(5, 8)).toBe(13)
})

test("Subtracts two numbers", () =>{
  expect(calc.sub(42, 18)).toBe(24)
})

test("Multiplies two numbers", () =>{
  expect(calc.mul(2, 4)).toBe(8)
})

test("Divides two numbers", () =>{
  expect(calc.div(16, 4)).toBe(4)
})