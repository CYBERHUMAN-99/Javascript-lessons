// Prime Number iteration debugging

const arrayNum = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
let counter = 1
function isPrime(num) {
  for (let i = 2; num > i; i++) {
    if (num % i === 0) {
        console.log(`"in the if" [i = ${i}] [num = ${num}]` )
      return false;
    }
    console.log(`"in the for" [i = ${i}] [num = ${num}]` );
  }
  console.log(`${"in the function"} [num = ${num}]`);
  console.log(`"end of elemnt" ${counter++} \n\n\n`);

  return num;
}

console.log(arrayNum.filter(isPrime)); // [2, 3, 5, 7, 11, 13]