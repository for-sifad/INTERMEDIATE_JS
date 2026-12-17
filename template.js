const firstName = 'Kamruzzaman';
const lastName = 'Osman';

const fullName = `My name is ${firstName} ${lastName}`;
console.log(fullName);

const calculation = `I have ${(20 + 30) + 50} tk`;
console.log(calculation);

function getCardHTML(title, description, price) {
    return `
 <div>
 <h2>${title}</h2>
 <p>${description}</p>
 <h4>${price}</h4>
 </div>
 `;
};

const card = getCardHTML('iPhone', 'This is the brand new top 1% phone', 120000);
console.log(card)