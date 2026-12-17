// 1. String vs Number
console.log(5 == "5");        // true: String "5" converts to number 5.

// 2. Boolean vs Number
console.log(true == 1);       // true: true converts to number 1.

// 3. Boolean vs String
console.log(true == "1");     // true: true and "1" both convert to number 1.

// 4. Empty String vs Number
console.log("" == 0);         // true: Empty string converts to number 0.

// 5. Null vs Undefined
console.log(null == undefined); // true: null and undefined are loosely equal.

// 6. Array vs Number
console.log([1] == 1);        // true: [1] converts to string "1", then number 1.

// 7. Array vs Boolean
console.log([] == false);     // true: [] converts to 0 and false converts to 0.

// 8. Object vs Primitive
console.log([] == "");        // true: Empty array converts to empty string.

// 9. Object vs Object
console.log({} == {});        // false: Different objects have different references.

// 10. NaN Comparison
console.log(NaN == NaN);      // false: NaN is never equal to itself.