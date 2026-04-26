import ceaserCipher from "../src/cipher.js"

test("Example 1: shift by 3 characters", () => {
  expect(ceaserCipher("abc", 3)).toBe("def")
})

test("Example 2: shift by 3 characters", () => {
  expect(ceaserCipher("def", 3)).toBe("ghi")
})

test("Wrapping from z to a", () => {
  expect(ceaserCipher("xyz", 3)).toBe("abc")
})

test("Case preservation", () => {
  expect(ceaserCipher("HeLLo", 3)).toBe("KhOOr")
})

test("Only alhabetic characters are coded", () => {
  expect(ceaserCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
})