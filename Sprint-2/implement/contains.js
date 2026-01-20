function contains(obj, key) {
    // check if the input is a valid object
    if (
        typeof obj !== "object" ||
        obj === null ||
        Array.isArray(obj)
    ) {
        return false;
    }

    // check if the key exists in the object
    return Object.prototype.hasOwnProperty.call(obj, key);
}

module.exports = contains;
