export default analyzeArray = function (array) {
  const average =
    array.reduce((prev, curr) => {
      return prev + curr;
    }, 0) / array.length;

  const min = array.reduce((prev, curr) => {
    const min = curr < prev ? curr : prev;
    return min;
  }, Infinity);

  const max = array.reduce((prev, curr) => {
    const max = curr > prev ? curr : prev;
    return max;
  }, -Infinity);

  const length = array.reduce((prev, curr) => {
    return prev + 1
  }, 0);

  return {
    average,
    min,
    max,
    length,
  };
};
