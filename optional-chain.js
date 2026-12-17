const employee = {
    name: 'Sifad islam',
    age: 19,
    address: 'Chandpur',
    family: {
        members: 4,
        mother: {
            name: 'Fatem Begum',
            age: 40,
        },
    },
};

const mother = employee.family?.mother?.name;
console.log(mother);