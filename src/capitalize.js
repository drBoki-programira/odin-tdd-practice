export default capitalize = function(word) {
  const words = word.split(" ")
  const processed = words.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  return processed.join(" ")
}