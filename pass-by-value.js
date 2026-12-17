function multiply(a, b) {
    a = a - 5;
    b = b - 10;
    return a * b;
};

const x = 10;
const y = 20;

console.log('Before calling', x, y);
multiply(x, y);
console.log('After calling', x, y);

