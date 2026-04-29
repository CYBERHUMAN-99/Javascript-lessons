//  Temperature Converter

const number_box = document.getElementById("numberbox");
const tofah = document.getElementById("tofah"); 
const toCels = document.getElementById("toCels"); 
const result = document.getElementById("result");
let temperature;

function convert() {
    // to fahrenheit command
    if (tofah.checked) {
        temperature = parseInt(number_box.value);
        temperature = temperature * 9 / 5 +32;
        result.textContent = temperature.toFixed(1) + "F"
    }
    // to Celcius Command 
    else if (toCels.checked) {
        temperature = parseInt(number_box.value);
        temperature = (temperature - 32) * (5 / 9) ;
        result.textContent = temperature.toFixed(1) + "C"
    }
    // Default without any unit
    else{
        result.textContent = "Select either to fah or to Cels"
    }
}