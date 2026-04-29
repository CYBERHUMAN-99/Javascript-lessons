let emeka = true;
let a;
let b;
 
// while(emeka){
//     a = String(prompt("what is your name"))
// }
let myString = "Mathematics";

console.log(myString.slice(-7, -3))

console.log(parseInt("25" , 3)); // NaN (Not a Number)

console.log("200".padEnd(6, 2)); 

// const filePath = `C:\Development\profile\aboutme.html`;
// console.log(String.raw`The file was uploaded from: ${filePath}`)

const sentence = `The sleeping dog.`; // Note: you can use RegEx, and then pas it as argument
console.log(sentence.replace('dog', 'monkey')); // The sleeping dog


// 25. search() = method executes a search for a match between a regular expression and this String object.
const paragraph = '.....The quick brown fox jumps over the lazy dog. If the dog barked, was it really lazy?';
const regEx = /[^\w\s]/g; // Any character that is not a word character or whitespace
console.log(paragraph.search(regEx)); // Expected output: 43
console.log(paragraph[paragraph.search(regEx)]); // Expected output: '.'
// Note: the "^"carate sign negate the regular expression.

c = 'new_folder'
// 21. String.raw = is used to preserve a template literal without escaping the backlashes, but ${var} is processed
const filePath = `C:\Development\\${c}\aboutme.html`;
console.log(String.raw`The file was uploaded from: ${filePath}`);