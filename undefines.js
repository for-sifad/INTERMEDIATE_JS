// 1
let data;
console.log(data);

// 2
function sum (a, b){
    console.log(a, b);
    const total = a+ b;
};
sum(10);

// 3
const total = sum(10, 10);
console.log(total);

// 4
const person = {name: 'Tormuj', age: 22};
console.log(person.profession);

// 5
delete person.name;
console.log(person.name);

// 6
const array = [1, 2, 3, 4, 5];
console.log(array[5]);

// 7
delete array[0];
console.log(array[0]);

// type of undefine & null
console.log(typeof undefined);
console.log(typeof null)