// let object_name = {};

// function fast_and_furious() {
//   console.log("fast and furious");
// }
// let myself = {
//   // properties
// firstName: "Divine",
// lastName: "Egenti",
// age: 21,
// occupation: "student",

//   //   method

//   invention: function name() {
//     console.log(myself.firstName + " " + myself.lastName + " invented a car");
//   },

//   // invention: () => {
//   //   console.log(myself.firstName + " " + myself.lastName + " invented a car");
//   // },
//   bestMovie: fast_and_furious,

//   bestfriend: { name: "david", age: 17 },
//   classmate: ["fred", "kelvin"],
//   friends: [
//     { name: paul, age: 20, height: "120cm", isMale: true,
//       paulfriends: [{name: "paul", age: 20, height: "120cm", isMale: true }]},
//     { name: peter, age: 20, height: "125cm", isMale: true },
//     { name: pascal, age: 21, height: "130cm", isMale: true },
//     { name: peace, age: 22, height: "112cm", isMale: false },
//     { name: prince, age: 23, height: "131cm", isMale: true },
//   ],
// };
// console.log(myself.firstName);
// console.log(myself.lastName);
// // console.log(myself.bestfriend);
// console.log(myself.bestfriend.name);
// console.log(myself.friends[0], paulfriends[0].name);
// myself.bestMovie();
// myself.invention();

// ------------------------------OBJECT 2---------===========================================
function fast_and_furious() {
  console.log("fast and furious");
}
function Person(a, b, c, d, e) {
  // constructor

  this.name = a;
  this.age = b;
  this.height = c;
  this.ismale = d;
  this.bestmovie = e;
}
const myself = new Person("john", 20, "120cm", true, fast_and_furious);
const myself2 = new Person("Divine", 20, "120cm", true);

console.log(myself.name);
console.log(myself.bestmovie);
myself.invention = () => {};
console.log(myself.name + " invented a car");
