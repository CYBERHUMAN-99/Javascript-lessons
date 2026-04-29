// Indefinite function bcos of no condition to stop calling it

// let counter = 0;
// function timeout(){
//     setTimeout(function(){
//         console.log("hi" , counter++)
//     }, 2000)
//     timeout()
// }
// timeout()

// Factorial

let a = parseInt(prompt("Enter a number to checck its factorial"))
function factorial(num){
    if(num > 1){
        return num * factorial (num -  1)
    }
    else{
        return 1
    }
}
console.log(factorial(a))