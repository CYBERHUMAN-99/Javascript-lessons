// function myNumbers(){
//     let a = parseInt(prompt("Select an odd number"));
//     while(a < 99){
//         a+=2;
//         console.log(a+"names")
//     }
// }
// console.log("first loop");
// myNumbers()
// console.log("third loop");
// myNumbers()
// console.log("second loop");
// myNumbers()
// arrow functon
// anonymous funtion
// function with parameter


function Area_of_a_circle(){
    let radius = 4;
    let area = 22/7 * radius * radius
    console.log(area);
}
 Area_of_a_circle()


//  Functions with parameter
function areaOfacircle(radius){
    let area = 22/7 * radius * radius
    console.log(area)
}
let a = parseInt(prompt("Give any radius"))
areaOfacircle(a)


// function that returns a value

function Circle_Area(){
    let radius = 4;
    let area = 22/7 * radius * radius
    return area;
}
let b = Circle_Area()
console.log(b)
console.log("Function" , Circle_Area())


// Anonymous Functions 
let c = function (){
    let length = parseInt(prompt("What is the lenght of the square"))
    let area = 4*length 
    return area;
}
console.log(c())