const canteen = "Campus Canteen";
const gst = 5;

let cart = [];

// Function declaration
function addCart(name, price) {
    let item = cart.find(x => x.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({name, price, quantity: 1});
    }
    alert(name + " added to cart!");

    displayCart();
}

// Arrow function for discount
const discount = total => total * 0.10;

// Display cart
function displayCart() {
    let total = 0;
    let output = "";

    cart.forEach(item => {
        let sub = item.price * item.quantity;
        total += sub;

        output += `
            <p>${item.name} - ${item.quantity}
            <button onclick="changeQty('${item.name}',1)">+</button>
            <button onclick="changeQty('${item.name}',-1)">-</button>
            <button onclick="removeItem('${item.name}')">Remove</button>
            ₹${sub}</p>
        `;
    });

    let finalTotal = total + (total * gst / 100) - discount(total);

    document.getElementById("cart").innerHTML = output;
    document.getElementById("bill").innerHTML =
        "Total including GST and discount: ₹" + finalTotal;
}

// Change quantity
function changeQty(name, value) {
    let item = cart.find(x => x.name === name);
    item.quantity += value;

    if (item.quantity <= 0) {
        removeItem(name);
    } else {
        displayCart();
    }
}

// Remove item
function removeItem(name) {
    cart = cart.filter(x => x.name !== name);
    displayCart();
}

// Function expression
let placeOrder = function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let confirmOrder = confirm("Do you want to place the order?");

    if (confirmOrder) {
        let customer = prompt("Enter your name:");

        if (customer) {
            alert("Thank you " + customer + "! Order placed successfully.");
            cart = [];
            displayCart();
        }
    }
};

// IIFE
(function() {
    console.log("Welcome to " + canteen);
})();

// Initialize libraries
AOS.init({
    duration: 1000,
    once: false
}

);
VanillaTilt.init(document.querySelectorAll(".food"));
document.addEventListener("DOMContentLoaded", function() {
var typed=new Typed("#typing",{
    strings:[
        "Hii! Glad to see you here.",
        "Order your favorite food items.",
        "Enjoy your meal!"
        
    ],
    typeSpeed:50,
    backSpeed:50,
    loop:true,
    showCursor:false
    });
});