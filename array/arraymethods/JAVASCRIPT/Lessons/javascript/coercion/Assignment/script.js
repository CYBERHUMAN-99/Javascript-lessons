let myName = prompt("What is Your name");

age = parseInt(prompt("How old are you"));

if (isNaN(age)) {
    parseInt(prompt("How old are you (number only)"))
}

let myEmail = prompt("Your Email");

let phone = parseInt(prompt("Your Phone Number"));

if (isNaN(phone)) {
    parseInt(prompt("Your Phone Number (number only)"))
}

let date_of_birth = prompt("Date of birth (Write in this format : \'MM/DD/YY\")");

let time_of_reservation = prompt("Time for Reservaton (Write in this format : \'24:00\"");

let number_of_reservations = parseInt(prompt("How many reservation"))

if (isNaN(number_of_reservations)) {
    parseInt(prompt("How many reservation (number only)"))
}

// console.log(
//     "Name:", myName ,
//     "Age:", age ,
//     "Email:", myEmail ,
//     "Phone:", phone ,
//     "Date of birth:", date_of_birth ,
//     "Reservation time:", time_of_reservation 
// )
console.log("Name:", myName )
console.log("Age:", age )
console.log("Email:", myEmail )
console.log("Phone:", phone )
console.log("Date of birth:", date_of_birth )
console.log("Reservation time:", time_of_reservation)

alert( myName)
alert( age )
alert( myEmail )
alert( phone )
alert(date_of_birth )
alert(time_of_reservation)
// alert("Name:", myName , "Age:", age ,"Email:", myEmail,"Phone:", phone ,"Date of birth:", date_of_birth ,"Reservation time:", time_of_reservation )