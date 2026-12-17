function sum(num1, num2) {
    console.log('arguments', arguments, arguments[1]);
    const array = [...arguments];
    console.log(array);
    return num1 + num2;
};

sum(10, 40, 56, 78, 34)