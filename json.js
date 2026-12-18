const person = {
    name: 'Sifad',
    age: 19,
    isRich : false,
    friends: ['Juthi', 'Jidini', 'Saiful'],
    money: 100
};
console.log(person, typeof person);

const personStr = JSON.stringify(person);
console.log(personStr, typeof personStr);

const personObj = JSON.parse(personStr);
console.log(personObj, typeof personObj);