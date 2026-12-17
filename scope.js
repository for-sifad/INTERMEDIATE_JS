// 1. GLOBAL SCOPE
const name = "Sifad";

function greet() {
    console.log(name);  // Global variables can be accessed inside functions.
};

// 2. FUNCTION SCOPE
function myFunction() {
    let age = 18;
    console.log(age);  // Variables declared inside a function stay inside it.
};

// 3. BLOCK SCOPE
{
    let city = "Dhaka";
    const country = "Bangladesh";
    console.log(city, country);  // let and const are accessible only inside their block.
};

// 4. var IS NOT BLOCK-SCOPED
{
    var score = 100;
}
console.log(score);  // var ignores block scope.

/* 5. LEXICAL SCOPE */
function outer() {
    const message = "Hello";
    function inner() {
        console.log(message);
    };
    inner();  // Inner functions can access outer variables.
};

/* 6. SCOPE CHAIN */
const countryName = "Bangladesh";
function parent() {
    const cityName = "Dhaka";
    function child() {
        const person = "Sifad";
        // JS searches local → parent → global scope.
        console.log(person);      // Local
        console.log(cityName);    // Parent
        console.log(countryName); // Global
    };
    child();
};

/* 7. HOISTING WITH var */
console.log(a); // undefined
var a = 10;
// var is hoisted and initialized with undefined.

/* 8. HOISTING WITH let */
// console.log(b); // ReferenceError
let b = 20;
// let is hoisted but inaccessible before initialization.

/* 9. HOISTING WITH const */
// console.log(c); // ReferenceError
const c = 30;
// const also has a TDZ.

/* 10. FUNCTION HOISTING */
sayHello();
function sayHello() {
    console.log("Hello");
}
// Function declarations are fully hoisted.

/* 11. FUNCTION EXPRESSION */
// sayBye(); // TypeError
var sayBye = function () {
    console.log("Bye");
};
// The function assignment is not hoisted.

/* 12. TDZ */
{
    let price = 500; // TDZ ends here
    console.log(price); // 500
}
// TDZ = time before let/const initialization.
