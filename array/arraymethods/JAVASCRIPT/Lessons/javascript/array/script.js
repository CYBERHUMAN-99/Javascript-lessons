
/* ------------------------------ARRRAY----------------------------*/
let fruit = ["Apple" , "Orange" , "Pineaple" , "Eggplant" , "strawberry" , "Gauva"];
console.log(fruit)


/*----------------ARRAY METHODS----------------------*/

// at() method for calling array
let prime_numbers = [2, 3 , 5 , 7 , 11 ,  13 ,17 , 19 , 23, 29 ]
console.log(`${prime_numbers.at(-6)}`)

// Concatination method for array
south_south = ["Rivers" , "Delta" , "Edo" , "Bayelsa" , "Cross_river" , "Akwa-Ibom"]
south_east = ["Ebonyi" , "Enugu" , "Anambra" , "Abia" , "Imo"]
north_central = ["Kogi" ,"Nasarawa" , "Plateau" , "Abuja" , "Benue" , "Kwara" ,"Niger"]
north_east = ["Adamawa" , "Bauchi" , "Borno" , "Gombe", "Taraba" , "Yobe"]
north_west = ["Jigawa" , "Kaduna" , "kano" ,"Kastina" , "Kebi" , "Sokoto" , "Zamfara"]
south_west = ["Ekiti" , "Lagos" , "Ogun" ,"Ondo" , "Oshun" ,"Oyo"]

states_in_Nigeria = south_south.concat(south_east , south_west , north_central , north_east , north_west)
console.log(states_in_Nigeria)

// entries()  show a new loop o array containing both index and elements of the array
const a = ["a", "b", "c"];
for (const [index, letter] of a.entries()) {
  console.log(index , letter); // (0 'a') (1 'b') (2 'c')
}

// copywithin
console.log("copywithin "+[1, 2, 3, 4, 5, 6, 7, 8].copyWithin(2, 3)); //[1, 2, 4, 5, 6, 7, 8, 8]
console.log("copywithin2 "+[1, 2, 3, 4, 5, 6 ,7 , 8].copyWithin(0, 3, 6));   


// every() is used to check if an array passes the test or condition given by a function. So we state a boolean function first then when using the .every()method we put the ame of the function inside the bracket  . Eg array.every(islargeenough)
function isBigEnough(element, index, array) {
  return element >= 10;
}
console.log([12, 5, 8, 130, 44].every(isBigEnough)) // false
console.log([12, 54, 18, 130, 44].every(isBigEnough)); // true

// every() second example
const isSubset = (array1, array2) =>
    array2.every((element) => array1.includes(element));

console.log("old subset")
  console.log(isSubset([1, 2, 3, 4, 5, 6, 7], [5, 7, 6])); // true
  console.log(isSubset([1, 2, 3, 4, 5, 6, 7], [5, 8, 7])); // false


// 7. fill() method changes all elements in an array to a static value, from a start index (default 0) to an end index (default array.length). It returns the modified array.
// 7a. fill(value, start, end). end = zero based, fill up to but not including
console.log([1, 2, 3, 4, 5, 7, 8, 9].fill(1, 3, 6));  // Fill with 0 from position 2 until position 4
// Expected output: Array [1, 2, 0, 0]
// 7b. fill(value, start). start = -ve starts from back
console.log([1, 2, 3, 4].fill(5, 1)); // Fill with 5 from position 1
// Expected output: Array [1, 5, 5, 5]
// 7c. fill(value)
console.log([1, 2, 3, 4].fill(6)); // Fill with 6 from position 0 until the last position
// Expected output: Array [6, 6, 6, 6]

// 8. filter() method is an iterative method. It calls a provided callbackFn function once for each element in an array, and constructs a new array of all the values for which callbackFn returns a truthy value. Array elements which do not pass the callbackFn test are not included in the new array.

// Example 2: To get prime numbers
const arrayNum = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

function isPrime(num) {
  for (let i = 2; num > i; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return num;
}
console.log(arrayNum.filter(isPrime)); // [2, 3, 5, 7, 11, 13]


function subset(arr1 , arr2){
    return arr2.every((element) => arr1.includes(element))
}
console.log("Recent subset")
console.log(subset([1, 2, 3, 4, 5, 6, 7], [5, 7, 6])); // true
console.log(subset([1, 2, 3, 4, 5, 6, 7], [5, 8, 7])); // false


// 9. find() method is an iterative method. It calls a provided callbackFn function once for each element in an array in ascending-index order, until callbackFn returns a truthy value. find() then returns that element and stops iterating through the array. If callbackFn never returns a truthy value, find() returns undefined.
// 9a. find(callbackFn)
//9b. find(callbackFn, thisArg)
// Example: To get the first element that is greater than 10
const found = [5, 12, 8, 130, 44].find(element => element > 10);
console.log(found); // Expected output: 12

// 10. findIndex() is an iterative method. It calls a provided callbackFn function once for each element in an array in ascending-index order, until callbackFn returns a truthy value. findIndex() then returns the index of that element and stops iterating through the array. If callbackFn never returns a truthy value, findIndex() returns -1.
// Examole:
const isLargeNumber = (element) => element > 13;
console.log([5, 12, 8, 130, 44].findIndex(isLargeNumber)); // Expected output: 3

// 11. findLast() method iterates the array in reverse order and returns the value of the first element that satisfies the provided testing function. If no elements satisfy the testing function, undefined is returned.
/* Not working in nodejs */
console.log([5, 12, 50, 130, 44].findLast((element) => element > 45)); // Expected output: 130


// 12. findLastIndex() method iterates the array in reverse order and returns the index of the first element that satisfies the provided testing function. If no elements satisfy the testing function, -1 is returned.
// findLastIndex(callbackFn)
// findLastIndex(callbackFn, thisArg)
/* Not working in nodejs */
const isLargeNum = (element) => element > 45;
console.log([5, 12, 50, 130, 44].findLastIndex(isLargeNum)); 
// Expected output: 3 which is the Index of element with value: 130



// 13. flat() method creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
// 13a. flat(). depth default is 1
// 13b. flat(depth). depth = The depth level specifying how deep a nested array structure should be flattened. Defaults to 1.
// Return Value: A new array with the sub-array elements concatenated into it.
// Example:

const arr1 = [0, 1, 2, [3, 4, 5, 6] ,[3, 4, 5, 8]];
console.log(arr1.flat());  // Expected output: Array [0, 1, 2, 3, 4]

const arr2 = [0, 1, 2, [[3, 4], [5,6,7]]];
console.log(arr2.flat()); // Expected output: Array [0, 1, 2, Array [3, 4] , Array[5,6,7]]


// 18. indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present.
// indexOf(searchElement)
// indexOf(searchElement, fromIndex) -ve index counts from the back
// Example:
const beasts = ['ant', 'bison', 'camel', "bison", "duck", 'duck', 'bison'];
console.log(beasts.indexOf('bison')); // Expected output: 1
console.log("bison")
console.log(beasts.indexOf('bison')); // Start from index 2 // Expected output: 4
console.log(beasts.indexOf('giraffe')); // Expected output: -1 (not found

// forEach
const arrayA = [4, 6, 5];
const ae = element => console.log(element * 4);
arrayA.forEach(ae)

// 22. lastIndexOf() method returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex. (descending order)
// 22a. lastIndexOf(searchElement)
// 22b. lastIndexOf(searchElement, fromIndex)
const animals = ['Tiger', 'Dodo', 'Penguin', 'Tiger',"Angle", "Gabin", 'Dodo'];
console.log(animals.lastIndexOf('Dodo')); // Expected output: 3
console.log(animals.lastIndexOf('Tiger', 0)); // Expected output: 1