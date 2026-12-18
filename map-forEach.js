const numbers = [78, 56, 90, 67, 45, 34];
const firends = ['Zabed', 'Sabed', 'Khaled', 'Nabed'];
const products = [
    { name: 'iPhone', price: 120000 },
    { name: 'Xaomi', price: 30000 },
    { name: 'Oppo', price: 20000 },
]

const doubleIt = num => num * 2;
const doubled = numbers.map(doubleIt);
console.log(doubled);

const squred = numbers.map(num => num * num);
console.log(squred);

const firstLetter = firends.map(firend => firend[0]);
console.log(firstLetter);

const productPrice = products.map(product => product.price);
console.log(productPrice);

const doubleProductPrice = products.map(product => product.price * 2);
console.log(doubleProductPrice);

const uppercaseName = products.map((product, i, arr) => {
    name = product.name.toUpperCase();
    console.log(i, arr)
    return name;
})
console.log(uppercaseName);

const firstLtr = firends.forEach(firend => console.log(firend[0]));
console.log(firstLtr);
