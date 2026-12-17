let data;

// falsy
data = '';
data = false;
data = undefined;
data = null;
data = NaN;
 if(data){
    console.log('Truthy!');
 }
else {
    console.log('Falsy');
};

let price = 22;
if(!price){
    console.log('Price is Truthy!');
}
else{
    console.log('I am confused!');
};

let nextPrice = 63;
if(!!nextPrice){
    console.log('Price is Truthy!');
}
else{
    console.log('I am made!')
}