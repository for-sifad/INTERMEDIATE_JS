function add (num1, num2 = 0){
    const total = num1 + num2;
    console.log(num1, num2, total);
};

add(10);
add(10, 10);

function fullName(first, last = '') {
    const fullName = first + last;
    console.log(first, last, fullName);
};

fullName('kamruzzaman');
fullName('Kamruzzaman', ' Osman');

function multiply(num1, num2 = 1) {
    const total = num1 * num2;
    console.log(num1, num2, total);
};

multiply(10);
multiply(10, 10);