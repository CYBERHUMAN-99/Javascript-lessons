const value = document.querySelector(".value");
const button = document.querySelector("button");

button.addEventListener("click", () => {
    if (localStorage.hit) {
        localStorage.hit = Number(localStorage.hit) +1
    }
    else {
        localStorage.hit = 1
    }
    value.textContent = `You clicked the button for ${localStorage.hit} time(s) `;
});
localStorage.clear();