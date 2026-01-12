// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  if (!Array.isArray(list)) 
    return null;
  const numbers = list.filter(item => typeof item === 'number');
  if (numbers.length === 0) return null;

  numbers.sort((a, b) => a - b);
  const middleIndex = Math.floor(numbers.length / 2);
  return numbers.length % 2 === 0 ? (numbers[middleIndex - 1] + numbers[middleIndex]) / 2 : numbers[middleIndex];
}
// I fixed the function to filter out non-number values from the input list. 
// It now checks if the input is an array and returns null for non-array inputs.
// It also returns null if there are no numeric values in the array.
// The sorting and median calculation logic remains the same. 
module.exports = calculateMedian;

