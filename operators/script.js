let a = 2; // assignment operator
let b = a + a;  // arithmetic operators
let c = b - a;  // arithmetic operators
let d = 2 * b;  // arithmetic operators
let e = d / a ;  // arithmetic operators
console.log("a =" , a);
console.log("b =" , a+" + "+a, "which is" , b);
console.log("c =" , b+" - "+a, "which is" , c);
console.log("d =" , 2+" * "+b, "which is" , d);
console.log("e =" , d+" / "+a, "which is" , e);

f = e++;
console.log("increment of" , f , "is" ,  e);
f = e--;
console.log("decrement of" , f , "is" ,  e);

//Logical Operators " AND (&&) , OR (||) , Not(!)"

// Modulus (remainder) %
c = e % 3
console.log("modulus of "+ e +" by 3 is" , c);

let v = [2 ,3 , 4, 5, 6]

//Relational Operators < , > , ==, >= , <=, !=
console.log("4 < 2 is", 4 < 2);
console.log("2 < 4 is", 2 < 4);
console.log("6 > 3 is", 6 > 3);
console.log("6 equal to 3 is", v[1] == 3);
console.log("6 is greater than or equal to 3 is", 6 >= 3);
console.log("4 is less than or equal to 2 is", 4 <= 2);
console.log("4 is not equal to 2 is", 4 != 2);