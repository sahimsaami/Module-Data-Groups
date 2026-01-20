function tally(items) {
  if (!Array.isArray(items)) {
    throw new Error("Input must be an array");
  }

  const counts = {};

  for (const item of items) {
    if (counts[item]) {
      counts[item] += 1;
    } else {
      counts[item] = 1;
    }
  }

  return counts;
}

module.exports = tally;
// The tally function takes an array of items and returns an object that counts the frequency of each unique item in the array. If the input is not an array, it throws an error.