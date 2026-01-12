function findMax(elements) {
    if (elements.length === 0) {
        throw new Error("Array is empty");
    }
    return Math.max(...elements);
}
module.exports = findMax;
