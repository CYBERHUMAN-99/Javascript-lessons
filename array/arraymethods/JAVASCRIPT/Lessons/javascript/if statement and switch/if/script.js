/*
Tallest  300cm-400cm
Taller   200cm-299cm
Tall     100cm-199cm
Short    90cm-99cm
Shorter  80cm-89cm
Shortest 70cm-79cm
*/
let myName = prompt("What is your name");
var yourage = parseInt(prompt("How old are you"));
if (isNaN(yourage)) {
   yourage = parseInt(prompt("Number only"))
}
let height = prompt("How tall are you");

if (height >=300 ) {
    alert(myName+" you are among the tallest")
}else if (height >=200 ) {
    alert(myName+" you are among  taller people")
}else if (height >=100 ) {
    alert(myName+" you are among the tall")
}else if (height >=90 ) {
    alert(myName+" you are among the short")
}else if (height >=80 ) {
    alert(myName+" you are among  shorter people")
}else (height <=79 ) ;{
    alert(myName+" you are among the shortest ")
};

alert(yourage)




