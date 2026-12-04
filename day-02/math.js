function add(a, b) {
    return a + b;
}
function multiply(a, b) {
    return a * b;
}
function average(arr) {
    const sum = arr.reduce((acc, n) => acc + n, 0);
    return sum / arr.length;
}

export { add, multiply, average };