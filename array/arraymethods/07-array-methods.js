//====== SELF LEARNING =======
// link: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array

// 17. includes() method determines whether an array includes a certain value among its entries, returning true or false as appropriate.
// 17a. includes(searchElement)
// 17b. includes(searchElement, fromIndex)
console.log("indexof");
console.log([1, 2, 3].includes(2)); // Expected output: true
const pets = ["cat", "dog", "bat"];
console.log(pets.includes("cat")); // Expected output: true

// 22b. lastIndexOf(searchElement, fromIndex)
console.log("lastINDEXOF");

const animals = ["Dodo", "Tiger", "Penguin", "Dodo"];
console.log(animals.lastIndexOf("Dodo")); // Expected output: 3
console.log(animals.lastIndexOf("Tiger", 2)); // Expected output: 1

// 23. map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
// 23a. map(callbackFn)
// 2ba. map(callbackFn, thisArg)
const arrayTwice = [1, 4, 9, 16];
const map1 = arrayTwice.map((x) => x * 2); // Pass a function to map
console.table(map1); // Expected output: Array [2, 8, 18, 32]

// 24. Array.of() static method creates a new Array instance from a variable number of arguments, regardless of number or type of the arguments.(duplicates an array)
console.log(Array.of("foo", 2, "bar", true)); // output: Array ["foo", 2, "bar", true]
console.log(Array.of()); // output: Array []
