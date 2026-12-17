const king = {name: 'Mufasa', age: 55, address: 'Panda Lands'};
const laion = {name: 'Sheikh', age: 30, address: 'Laion Lands'};

// freeze
Object.freeze(king);
delete king.address;
king.nickName = 'paw';
king.name = 'Mufasa Sir';
console.log(king);

// seal
Object.seal(laion);
delete laion.address;
laion.nickName = 'Ulala';
laion.name = 'Sheikh Sir';
console.log(laion);