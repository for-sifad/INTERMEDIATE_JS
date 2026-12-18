const numbers = [89, 56, 78, 9, 34, 23, 67];
const friends = ['zabed', 'abed', 'khabed', 'nabed', 'nased'];
const students = [
    {name: 'zabed', age: 34},
    {name: 'abed', age: 20},
    {name: 'Khaled', age: 40},
    {name: 'nabed', age: 20},
    {name: 'nased', age: 31}
];

const evenNumbers = numbers.filter(num => num % 2 == 0);
console.log(evenNumbers);

const nFriend = friends.filter(friend => friend[0] == 'n');
console.log(nFriend);

const olderStds = students.filter(oldSt => oldSt.age > 30);
console.log(olderStds);
