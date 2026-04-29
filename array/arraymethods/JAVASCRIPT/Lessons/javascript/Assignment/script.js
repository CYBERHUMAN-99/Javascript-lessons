// HTML IDS
const myname = document.getElementById("myname")
const myclass = document.getElementById("myclass")
const mymail = document.getElementById("mymail")
const myage = document.getElementById("myage")
const mypassword = document.getElementById("mypassword")
const myschool = document.getElementById("myschool")

//School Login Portal
function School(){

    // School Name
    let school = prompt("What is the name of your school").toLocaleLowerCase();
    if(school == "regent college" ){
        myschool.textContent = school
    }
    else{
        return alert("You are not from this School");
    }


    // Age of student
    let age = parseInt(prompt("How old are you"));
    if(age <= 14 ){
        alert("You are Welcome Junior Student");
        myage.textContent = age;
    }
    else if(age <= 18){
        alert("You are Welcome Senior Student 🙇‍♀️");
        myage.textContent = age;
    }
    else{
        return alert("You are not eligible to enter this school. You are old a enough to start a family😂");
    }

    // student name
    let studentname = prompt("What is your name").toUpperCase();
    if (studentname == "CHUKWUDI GABRIEL" || studentname == "JUDECHUKS" || studentname == "ODINAKA CHUKWUDI" || studentname =="NELSON TERDOO" || studentname == "CHINUACAHEBE" || studentname == "MENZ ONYEOCHA" || studentname == "NWIGBO CHIEMELIE" || studentname =="LEARNER" || studentname == "PHANTOM" || studentname == "OIL NWOJI") {;
        alert("Move on Your Name is in our register. State your class next");    
        myname.textContent = studentname; 
    }
    else{
        return alert("You're an Impostor ");
    }

    // State your Class
    let clas = prompt("What is your class").toLowerCase();
    if(clas == "jss1" || clas == "jss2" || clas == "jss3"  ){
        alert("Welcome to Back to School Get ready to clean toilet this coming tuesday 😂")
        myclass.textContent = clas;
    }
    else if(clas == "ss1" || clas == "ss2" || clas == "ss3"){
        alert("Boss you don land abeg submit your phones if you smugggled any bcos if I ctavh you I will seize it")
        myclass.textContent = clas;
    }
    else{
        return alert("Start afresh if you don't know your class");
    }
}
School()


// LOGIN

function login() {
    if(mymail.value == "cchukwudi@gmail.com" && mypassword.value == "Learner099" && myschool.textContent == "regent college" ){
        alert("Welcome "+myname.textContent+" You need to comport yourself this term");
    }
    else{
        return alert("Refresh and start from the beginning")
    }
}
