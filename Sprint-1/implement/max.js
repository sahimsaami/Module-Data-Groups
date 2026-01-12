function findMax(elements) {
    if (elements.length === 0) {
        throw new Error("Array is empty");
    }
    return Math.max(...elements);
}
// The findMax function returns the largest number from an array of numbers.
module.exports = findMax;
