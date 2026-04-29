/*
Tallest  300cm-400cm
Taller   200cm-299cm
Tall     100cm-199cm
Short    90cm-99cm
Shorter  80cm-89cm
Shortest 70cm-79cm
*/
// let score = 80; 
// if (score >= 70) {
//     console.log("A");
    
// }
/////////// recap of if statements
    let name = prompt("what is your name")
        let gender = prompt("what is your gender")
    if(gender == "male") {
        console.log("welcome Mr.  "+ name);
    } else{
        console.log("welcome Mrs ."+name );
        

    }
    // const leaving = confirm("Are you sure you want to leave?")
    // if (leaving) {
    //     alert("bye! Hope to see you next time")
    // } else {
    //      alert("Thank you for staying")
    // }

 let score = Number(prompt("What is your score"))   
 function assignLetterGrades(score) {
    if (score < 0 || score > 100) {
        alert("Invalid Score"); 
    }

if (score >= 80) {
    return "Your grade is A";
} else if(score >= 70){
    alert("B- very good");
    
}else if(score >= 50){
    alert("c- good");
    
}else if(score >= 40){
    alert("d - poor");
}else if(score >= 30){
    alert("e - bad");
    
}else{
    alert("fail");
    
}
}
assignLetterGrades()

// let myName = prompt("What is your name");
// var yourage = parseInt(prompt("How old are you"));
// if (isNaN(yourage)) {
//    yourage = parseInt(prompt("Number only"))
// }
// let height = prompt("How tall are you");

// if (height >=300 ) {
//     alert(myName+" you are among the tallest")
// }else if (height >=200 ) {
//     alert(myName+" you are among  taller people")
// }else if (height >=100 ) {
//     alert(myName+" you are among the tall")
// }else if (height >=90 ) {
//     alert(myName+" you are among the short")
// }else if (height >=80 ) {
//     alert(myName+" you are among  shorter people")
// }else (height <=79 ) ;{
//     alert(myName+" you are among the shortest ")
// };

// alert(yourage)




