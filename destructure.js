const product = {phone: 'iPhone', price: 120000};
const phone = product.phone;
const price = product.price;
console.log(phone, price);

const {name, price: phonePrice, cemera = '12PM'} = {name: 'Redmi', price: 30000, brand: 'Xaomi', cemera: ' 48MP'};
console.log(name, phonePrice, cemera);

const [first, second] = [12, 23, 34, 45];
console.log(first, second);

const numbers = [165, 45];
const [height, weight] = numbers;
console.log(height, weight);


