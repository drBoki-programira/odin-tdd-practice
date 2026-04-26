export default reverseString = function(string) {
  const letters = string.split("")
  const reversed = []
  while (letters.length > 0) {
    const letter = letters.pop()
    reversed.push(letter)
  }
  return reversed.join("")
}