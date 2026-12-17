const numbers = [12, 23, 34, 45, 56, 67, 78, 89, 90];
const max = Math.max(...numbers);
console.log(max);

const params = [10, 34, 56];
function addition (a, b, c) {
    return a + b+ c;
};
console.log(addition(...params));

const arr = [12, 23, 34, 45, 56, 67, 78, 89, 90];
const arr2 = [...arr];
arr2.push(100);
console.log(arr, arr2);

const person = {name: 'Sifad', age: 19};
const person2 = {...person, designation: 'Baker'};
console.log(person, person2)