let countdown = document.getElementById("countdown");
let increasebtn = document.getElementById("increasebtn");
let resetbtn = document.getElementById("resetbtn");
let decreasebtn = document.getElementById("decreasebtn");
let counting = 0;

increasebtn.onclick = function () {
    counting++
    countdown.textContent = counting
} 
decreasebtn.onclick = function () {
    counting--
    countdown.textContent = counting
} 
resetbtn.onclick = function () {
     counting = 0
    countdown.textContent = counting
} 