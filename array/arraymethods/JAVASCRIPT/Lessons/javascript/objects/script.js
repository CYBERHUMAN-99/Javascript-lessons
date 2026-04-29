// Object
// Creating an objct using a constructor
// function School(name,location,population,principal){
//     this.name = name;
//     this.location = location;
//     this.population = population;
//     this.principal = principal;
// }

// const school1 = new School("Edufun" , "6 ridge road" , 134 , "mrs uche" )

// const school2 = {
    // Property
    // name:"regent college",
    // students: parseInt(prompt("What is the number of students")),
    // owner: "rita ochai",
    // classroom: parseInt(prompt("input number of classroom")),

    // Method
//     waec_eligibility: function (){
//         if (this.students > 1 && this.classroom >= 10){
//             alert("Classroom is enough")
//         }
//         else{
//             alert("There is no space")
//         }
//     } 
// }
// console.log(school2.name.toLocaleUpperCase())
// school2.waec_eligibility()



// Assignment
// const alerter = document.querySelector("article");
// const alerting = document.querySelector("p");

function Food(food, table , numberoforder , date, myname,price){
    this.date = date;
    this.numberoforder =numberoforder;
    this.food = food;
    this.table = table;
    this.myname = myname;
    this.price = price;
}

const Food1 = new Food(
    prompt("Which food would you like to order").toLowerCase(),
    parseInt(prompt("How many tables are you ordering today")),
    parseInt(prompt("How many times have you ordered this food from our company")),
    prompt("What is your date for delivery or order (month only)"),
    prompt("What is your name"),
    parseInt(prompt("Type the price you saw on our menu"))
)

console.log(Food1.food, "was ordered on", Food1.date ,"by" , Food1.myname , "for " ,Food1.table+"tables", ".This order is making it" ,Food1.myname+'\'s', Food1.numberoforder+"th", "time of ordering this food")

Food1.promo = function (){
    if(this.food === "jellof rice" && this.date ==="July" && this.numberoforder >= 3){
        
        console.log(document.getElementById("output"))
        document.getElementById("output").textContent = "Congratulations you qualified for our promo because you ordered on the CEO's birth month an you are a true Nigerian";

        Price2 = this.price -  (0.1 * this.price);

        document.getElementById("output2").textContent =`You will pay ${Price2} instead of ${Food1.price}`;
    }
    else{
        document.getElementById("output").textContent = "Sorry you did not qualify for our promo this month thank you";
    }
}

Food1.promo()
