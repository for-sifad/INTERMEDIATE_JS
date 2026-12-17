const king = {name: 'Mufasa', age: 55, address: 'Panda Lands'};

// entries
const entries = Object.entries(king);
console.log(entries);

// delete
delete king.address;
console.log(king);

