function outer() {
    function inner() {
        console.log('I am from inner function!')
    };
    return inner;
};

const inner = outer();
inner();

function counter(owner) {
    let count = 0;
    function increment() {
        count++;
        console.log('Value of', owner, 'is', count);
    };
    return increment;
};

const rohimCounter = counter('Rohim');
const korimCounter = counter('Korim');
rohimCounter();
rohimCounter();
korimCounter();
korimCounter();
rohimCounter();
rohimCounter();
korimCounter();
korimCounter();