// Prices for each dessert category
const prices = {
    cake: 30.00,
    cupcake: 5.00,
    cookie: 4.00,
    cakepop: 2.50
};

// Counter and total
let count = Number(localStorage.getItem("count")) || 0;
let total = Number(localStorage.getItem("total")) || 0;

const cartCounter = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

if (cartCounter) {
    cartCounter.textContent = count;
}

if (cartTotal) {
    cartTotal.textContent = total.toFixed(2);
}

const buttons = document.querySelectorAll(".AddtoCart");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const category = button.dataset.type;

        // NEW: if the category isn't in the price list, don't add a broken price
        if (prices[category] === undefined) {
            return;
        }

        count++;
        total += prices[category];

        button.textContent = "Added!";
        button.style.backgroundColor = "green";

        localStorage.setItem("count", count);
        localStorage.setItem("total", total);

        if (cartCounter) {
            cartCounter.textContent = count;
        }

        if (cartTotal) {
            cartTotal.textContent = total.toFixed(2);
        }
    });
});

// new by Samantha M.-: Clear Cart button (only exists on cart.html)
const clearButton = document.getElementById("clear-cart");

if (clearButton) {
    clearButton.addEventListener("click", function () {
        count = 0;
        total = 0;
        localStorage.setItem("count", 0);
        localStorage.setItem("total", 0);

        if (cartCounter) cartCounter.textContent = 0;
        if (cartTotal) cartTotal.textContent = "0.00";
    });
}