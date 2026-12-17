function firstSum(arr1, arr2) {
    arr1[0] = 400;
    arr2[0] = 600;

    const first = arr1[0];
    const second = arr2[0];

    return first + second;
};

const arr1 = [56, 88, 50, 45, 23, 85, 23];
const arr2 = [90, 67, 56, 23, 65, 98, 56];

console.log('Before calling', arr1, arr2);
firstSum(arr1, arr2);
console.log('After calling', arr1, arr2);