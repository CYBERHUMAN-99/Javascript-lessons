const output = document.querySelector("#output")


// first row
const minussign = document.querySelector("#minussign")
const n1 = document.querySelector("#n1")
const n2 = document.querySelector("#n2")
const n3 = document.querySelector("#n3")
const n4 = document.querySelector("#n4")
const n5 = document.querySelector("#n5")
const n6 = document.querySelector("#n6")
const n7 = document.querySelector("#n7")
const n8 = document.querySelector("#n8")
const n9 = document.querySelector("#n9")
const fullstop = document.querySelector("#fullstop")
const equalto = document.querySelector("#equalto")


const backspace = document.querySelector("#backspace")

// second row
const tab = document.querySelector("#tab")


const q = document.querySelector("#q")
const w = document.querySelector("#w")
const e = document.querySelector("#e")
const r = document.querySelector("#r")
const t = document.querySelector("#t")
const y = document.querySelector("#y")
const u = document.querySelector("#u")
const i = document.querySelector("#i")
const o = document.querySelector("#o")
const p = document.querySelector("#p")
const block1 = document.querySelector("#block1")
const block2 = document.querySelector("#block2")
const colon1 = document.querySelector("#colon1")
const backwardslash = document.querySelector("#backwardslash")

// third row

const caps = document.querySelector("#caps")

const a = document.querySelector("#a")
const s = document.querySelector("#s")
const d = document.querySelector("#d")
const f = document.querySelector("#f")
const g = document.querySelector("#g")
const h = document.querySelector("#h")
const j = document.querySelector("#j")
const k = document.querySelector("#k")
const l = document.querySelector("#l")
const semicolon = document.querySelector("#semicolon")
const snake = document.querySelector("#snake")
const airmark = document.querySelector("#airmark")


const enterbtn = document.querySelector("#enterbtn")



// fourth row
const exclamation = document.querySelector("#exclamation")
const atsymbol = document.querySelector("#atsymbol")
const z = document.querySelector("#z")
const x = document.querySelector("#x")
const c = document.querySelector("#c")
const v = document.querySelector("#v")
const b = document.querySelector("#b")
const n = document.querySelector("#n")
const m = document.querySelector("#m")
const airmark2 = document.querySelector("#airmark2")
const codeb1 = document.querySelector("#codeb1")
const codeb2 = document.querySelector("#codeb2")
const questionmark = document.querySelector("#questionmark")
const comma = document.querySelector("#comma")
const forwardslash = document.querySelector("#forwardslash")



const space = document.querySelector("#space")
// fifth row
const hashtag = document.querySelector("#hashtag")
const dollarsign = document.querySelector("#dollarsign")
const modulussign = document.querySelector("#modulussign")
const catarate = document.querySelector("#catarate")
const andsign = document.querySelector("#andsign")
const astericks = document.querySelector("#astericks")
const circleb = document.querySelector("#circleb")
const underscore = document.querySelector("#underscore")
const plussign = document.querySelector("#plussign")
const curlyb = document.querySelector("#curlyb")
const slash = document.querySelector("#slash")


const btns = [minussign, n1, n2, n3, n4, n5, n6, n7, n8, n9, n0, fullstop, equalto, q, w, e, r, t, y, u, i, o, p, block1, block2, colon1, backwardslash, a, s, d, f, g, h, j, k, l, snake, semicolon, airmark, exclamation, atsymbol, z, x, c, v, b, n, m, airmark2, codeb1, codeb2, questionmark, forwardslash, comma, hashtag, dollarsign, modulussign, catarate, andsign, astericks, circleb, underscore, plussign, curlyb, slash]


// working function
minussign.addEventListener('click' ,() => {
    output.textContent += minussign.textContent
})
n1.addEventListener("click" ,() => {
    output.textContent += n1.textContent
})
n2.addEventListener("click" ,() => {
    output.textContent += n2.textContent
})
n3.addEventListener("click" ,() => {
    output.textContent += n3.textContent
})
n4.addEventListener("click" ,() => {
    output.textContent += n4.textContent
})
n5.addEventListener("click" ,() => {
    output.textContent += n5.textContent
})
n6.addEventListener("click" ,() => {
    output.textContent += n6.textContent
})
n7.addEventListener("click" ,() => {
    output.textContent += n7.textContent
})
n8.addEventListener("click" ,() => {
    output.textContent += n8.textContent
})
n9.addEventListener("click" ,() => {
    output.textContent += n9.textContent
})
n0.addEventListener("click" ,() => {
    output.textContent += n0.textContent
})
fullstop.addEventListener("click" ,() => {
    output.textContent += fullstop.textContent
})
equalto.addEventListener("click" ,() => {
    output.textContent += equalto.textContent
})
q.addEventListener("click" ,() => {
    output.textContent += q.textContent.toLowerCase()
})
w.addEventListener("click" ,() => {
    output.textContent += w.textContent.toLowerCase()
})
e.addEventListener("click" ,() => {
    output.textContent += e.textContent.toLowerCase()
})
r.addEventListener("click" ,() => {
    output.textContent += r.textContent.toLowerCase()
})
t.addEventListener("click" ,() => {
    output.textContent += t.textContent.toLowerCase()
})
y.addEventListener("click" ,() => {
    output.textContent += y.textContent.toLowerCase()
})
u.addEventListener("click" ,() => {
    output.textContent += u.textContent.toLowerCase()
})
i.addEventListener("click" ,() => {
    output.textContent += i.textContent.toLowerCase()
})
o.addEventListener("click" ,() => {
    output.textContent += o.textContent.toLowerCase()
})
p.addEventListener("click" ,() => {
    output.textContent += p.textContent.toLowerCase()
})
block1.addEventListener("click" ,() => {
    output.textContent += block1.textContent.toLowerCase()
})
block2.addEventListener("click" ,() => {
    output.textContent += block2.textContent.toLowerCase()
})
colon1.addEventListener("click" ,() => {
    output.textContent += colon1.textContent.toLowerCase()
})
backwardslash.addEventListener("click" ,() => {
    output.textContent += backwardslash.textContent.toLowerCase()
})
a.addEventListener("click" ,() => {
    output.textContent += a.textContent.toLowerCase()
})
s.addEventListener("click" ,() => {
    output.textContent += s.textContent.toLowerCase()
})
d.addEventListener("click" ,() => {
    output.textContent += d.textContent.toLowerCase()
})
f.addEventListener("click" ,() => {
    output.textContent += f.textContent.toLowerCase()
})
g.addEventListener("click" ,() => {
    output.textContent += g.textContent.toLowerCase()
})
h.addEventListener("click" ,() => {
    output.textContent += h.textContent.toLowerCase()
})
j.addEventListener("click" ,() => {
    output.textContent += j.textContent.toLowerCase()
})
k.addEventListener("click" ,() => {
    output.textContent += k.textContent.toLowerCase()
})
l.addEventListener("click" ,() => {
    output.textContent += l.textContent.toLowerCase()
})
snake.addEventListener("click" ,() => {
    output.textContent += snake.textContent.toLowerCase()
})
semicolon.addEventListener("click" ,() => {
    output.textContent += semicolon.textContent.toLowerCase()
})
airmark.addEventListener("click" ,() => {
    output.textContent += airmark.textContent.toLowerCase()
})
exclamation.addEventListener("click" ,() => {
    output.textContent += exclamation.textContent.toLowerCase()
})
atsymbol.addEventListener("click" ,() => {
    output.textContent += atsymbol.textContent.toLowerCase()
})
z.addEventListener("click" ,() => {
    output.textContent += z.textContent.toLowerCase()
})
x.addEventListener("click" ,() => {
    output.textContent += x.textContent.toLowerCase()
})
c.addEventListener("click" ,() => {
    output.textContent += c.textContent.toLowerCase()
})
v.addEventListener("click" ,() => {
    output.textContent += v.textContent.toLowerCase()
})
b.addEventListener("click" ,() => {
    output.textContent += b.textContent.toLowerCase()
})
n.addEventListener("click" ,() => {
    output.textContent += n.textContent.toLowerCase()
})
m.addEventListener("click" ,() => {
    output.textContent += m.textContent.toLowerCase()
})
airmark2.addEventListener("click" ,() => {
    output.textContent += airmark2.textContent.toLowerCase()
})
codeb1.addEventListener("click" ,() => {
    output.textContent += codeb1.textContent.toLowerCase()
})
codeb2.addEventListener("click" ,() => {
    output.textContent += codeb2.textContent.toLowerCase()
})
questionmark.addEventListener("click" ,() => {
    output.textContent += questionmark.textContent.toLowerCase()
})
forwardslash.addEventListener("click" ,() => {
    output.textContent += forwardslash.textContent.toLowerCase()
})
comma.addEventListener("click" ,() => {
    output.textContent += comma.textContent.toLowerCase()
})
hashtag.addEventListener("click" ,() => {
    output.textContent += hashtag.textContent.toLowerCase()
})
dollarsign.addEventListener("click" ,() => {
    output.textContent += dollarsign.textContent.toLowerCase()
})
modulussign.addEventListener("click" ,() => {
    output.textContent += modulussign.textContent.toLowerCase()
})
catarate.addEventListener("click" ,() => {
    output.textContent += catarate.textContent.toLowerCase()
})
andsign.addEventListener("click" ,() => {
    output.textContent += andsign.textContent.toLowerCase()
})
astericks.addEventListener("click" ,() => {
    output.textContent += astericks.textContent.toLowerCase()
})
circleb.addEventListener("click" ,() => {
    output.textContent += circleb.textContent.toLowerCase()
})
curlyb.addEventListener("click" ,() => {
    output.textContent += curlyb.textContent.toLowerCase()
})
underscore.addEventListener("click" ,() => {
    output.textContent += underscore.textContent.toLowerCase()
})
plussign.addEventListener("click" ,() => {
    output.textContent += plussign.textContent.toLowerCase()
})
slash.addEventListener("click" ,() => {
    output.textContent += slash.textContent.toLowerCase()
})
// circleb.addEventListener("click" ,() => {
//     output.textContent += circleb.textContent.toLowerCase()
// })
// circleb.addEventListener("click" ,() => {
//     output.textContent += circleb.textContent.toLowerCase()
// })
