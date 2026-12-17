// traditional
function add (a, b){
    return a + b;
};
console.log(add(10, 10));

// function expression
const add2 = function(a, b){
    return a + b;
};
console.log(add2(20, 30));

// arrow function
const add3 = (a, b) => a + b;
console.log(add3(50, 50));

const tenTimes = x => x *10 ;
console.log(tenTimes(100));

const getPi = () => Math.PI;
console.log(getPi());

const doMath = (a , b) => {
    const add = a + b;
    const sub = a- b;
    return add * sub;
};
console.log(doMath(10, 10));