// console.log("ENTRIES");

// console.log("entries");
// const a = ["a", "b", "c"];
// for (const [a, b] of a.entries()) {
//   console.log(a, b); // (0 'a') (1 'b') (2 'c')
// }

// console.log("entries");
const a = ["a", "b", "c"];
for ([apple, mango] of a.entries()) {
  console.log(apple, mango); // (0 'a') (1 'b') (2 'c')
}

for (as of a) {
  console.log(as);
}

console.log("Flatmap");
console.log([1, 2, 1].flatMap((num) => (num === 2 ? [2, 2] : 1)));

console.log(
  Array.from([1, 2, 3], typeof(x) => {
    return x + x;
  })
);

console.log(Array.from([1, 2, 3], (x) => x + x));

function multiply() {
  c = 2;
  b = 3;
  return 2 * 3;
}
console.log(multiply());
