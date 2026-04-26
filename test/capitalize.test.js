import capitalize from "../src/capitalize.js"

test("Capitalize a word: Example 1", () => {
  expect(capitalize("beograd")).toBe("Beograd")
})

test("Capitalize a word: Example 2", () => {
  expect(capitalize("subotica")).toBe("Subotica")
})

test("All other letters should be lower case.", () => {
  expect(capitalize("smeDerEvo")).toBe("Smederevo")
})

test("Capitalize multiple words", () => {
  expect(capitalize("novi sad")).toBe("Novi Sad")
})

test("Returns empty string when input empty", () => {
  expect(capitalize("")).toBe("")
})