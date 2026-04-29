const bottons = document.querySelectorAll("article")
const output = document.querySelector("textarea")
let newarray = [];

const backspace = document.querySelector("#backspace")
const space = document.querySelector("#space")
const caps = document.querySelector("#caps")
const tab = document.querySelector("#tab")
const enterbtn = document.querySelector("#enterbtn")

bottons.forEach(btn => {
    btn.addEventListener("click" , () =>{
    if(caps.checked){
        output.value += btn.textContent.toUpperCase()
        newarray = output.value.split("")
        console.log(newarray)
    }
    else{
        output.value += btn.textContent.toLowerCase()
        newarray = output.value.split("")
        console.log(newarray)
    }
    })
})

backspace.addEventListener("click" , () =>{
  newarray.pop()
  output.value = newarray.join("")  
  console.log(newarray) 
})

space.addEventListener("click" , () => {
    newarray.push(" ")
    output.value = newarray.join("")  
    console.log(newarray) 
})

tab.addEventListener("click" , () => {
    newarray.push("     ")
    output.value = newarray.join("")  
    console.log(newarray) 
})

enterbtn.addEventListener("click" , () => {
    output.value += `\n`
    console.log(newarray) 
})