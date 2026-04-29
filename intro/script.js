const myname=document.getElementById("name");
myname.addEventListener("click", showMessage);
function showMessage(){
    alert("Hello Nonso");
}
let d = 3 + 8;
console.log(d);
// console.log(a + " + " + b + " = " + d);

console.log(["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"].copyWithin(3));
console.log(["a", "b", "c", "d", "e", "f", "g"].copyWithin(0, 3, 4));
