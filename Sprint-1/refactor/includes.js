// Refactor the implementation of includes to use a for...of loop

function includes(list, target) {
  for (const element of list) {
    if (element === target) {
      return true;
    }
  }
  return false;
}
// Export the includes function
// I fixed the includes function to use a for...of loop for better readability.
module.exports = includes;
