// Creating an element in html 

// Create element
const pp = document.createElement("p")
const po = document.createElement("article")

// Create Node writeup
const paragarphcontenet = document.createTextNode("Pragrap in JavaScript") 
const articletext = document.createTextNode("Pragrap in JavaScript") 
// pp.appendChild("") 
// Append it
pp.appendChild(paragarphcontenet)
po.appendChild(articletext)
// eg
document.querySelector("body").appendChild(pp)
document.querySelector("body").appendChild(po)


// Assignment
const Body = document.querySelector("body")
const section = document.createElement("section")
const article1 = document.createElement("article")
const article2 = document.createElement("article")
const container = document.createElement("div")
const ptag = document.createElement("p")
const Heading1 = document.createElement("h1")
const circle = document.createElement("div")
const aside1 = document.createElement("aside")
const aside2 = document.createElement("aside")

// Apend them
// Append section
Body.appendChild(section)

// Append two articles to the section
section.appendChild(article1)
section.appendChild(article2)


// Article1
// Append h1 and ptag1 to article1 
article1.appendChild(Heading1)
article1.appendChild(container)
article1.appendChild(circle)
container.appendChild(aside1)
container.appendChild(aside2)
// Create text node for the h1 and ptag1 and append it to them
Heading1.appendChild(document.createTextNode("JavaScript"))
aside1.appendChild(document.createTextNode("Programming Language"))
aside2.appendChild(document.createTextNode("Learner it"))
circle.appendChild(document.createTextNode("||"))

// Article2
article2.appendChild(ptag)
// Create text node for ptag3 and append it to them
ptag.appendChild(document.createTextNode("JavaScript is Simple so Learn it. It helps you understand other languages peefectly with ease. If you are not lerning it, you are missing out the fun. Things to do with javascript are so numerous that you can't even count them. By learning it, it adds to skill knowledge and helps develop your passion for coding. Don't miss out this great opportunity. Dial *303# to borrow airtime from MTN or Dial *904*airtime amount# to buy airtime directly from your bank"))


// Parent Node Sibling Elemnent
