import reverseString from "../src/reverseString.js";

test("Reverse a single word", () => {
  expect(reverseString("poliklinika")).toBe("akinilkilop")
})

test("Reverse a single word 2", () => {
  expect(reverseString("spam")).toBe("maps")
})

test("Reverse multiple words", () => {
  expect(reverseString("spam eggs bacon")).toBe("nocab sgge maps")
})

test("Works with numbers", () => {
  expect(reverseString("8oo8s")).toBe("s8oo8")
})