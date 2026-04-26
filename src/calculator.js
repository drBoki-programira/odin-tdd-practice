export default Calculator = function() {
  const add = function(a, b) {
    return a + b
  }

  const sub = function(a, b) {
    return a - b
  }

  const mul = function(a, b) {
    return a * b
  }

  const div = function(a, b) {
    return a / b
  }

  return { add, sub, mul, div }
}