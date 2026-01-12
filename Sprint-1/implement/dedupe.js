function dedupe(arr) {
    return Array.from(new Set(arr));
}
// The dedupe function creates a Set from the input array, which automatically removes duplicate values.
// It then converts the Set back into an array using Array.from and returns the resulting array.
module.exports = dedupe;

// I fixed the dedupe function to remove duplicate values from an array while preserving the order of first occurrences.