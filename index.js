// Display element ko select karna
const display = document.getElementById('display');

// 1. Display mein numbers ya operators add karne ke liye
function append(input) {
    display.value += input;
}

// 2. Display ko pura saaf (clear) karne ke liye
function clearDisplay() {
    display.value = "";
}

// 3. Calculation karne ke liye
function calculate() {
    try {
        // eval() function string ko math expression ki tarah solve karta hai
        display.value = eval(display.value);
    } catch (error) {
        // Agar kuch galat type ho jaye (jaise '5++5'), toh Error dikhayega
        display.value = "Error";
    }
}