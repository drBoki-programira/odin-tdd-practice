export default ceaserCipher = function(string, shift) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("")
  const letters = string.split("")
  let codedString = ""

  letters.forEach(letter => {
    const idx = alphabet.indexOf(letter.toLowerCase())

    if (idx !== -1) {
      const shiftedIdx = (idx + shift) % 26
      let codedLetter = alphabet[shiftedIdx]

      if (letter === letter.toUpperCase()) {
        codedLetter = codedLetter.toUpperCase()
      }

      codedString += codedLetter
    } else {
      codedString += letter
    }
    
  });

  return codedString
}
