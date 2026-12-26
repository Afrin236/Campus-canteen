// TASK 3: Campus Canteen Ordering System

// 1. VARIABLES AND SCOPE

var canteenName = "Campus Canteen";
let cart = JSON.parse(localStorage.getItem("canteenCart")) || [];
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.05;


// 2. FUNCTION DECLARATION

function calculateSubtotal() {
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
    }

    return subtotal;
}


// 3. FUNCTION EXPRESSION

const calculateGST = function(amount) {
    return amount * GST_RATE;
};


// 4. ARROW FUNCTION

const calculateDiscount = amount =>
    amount >= 300 ? amount * DISCOUNT_RATE : 0;


function saveCart() {
    localStorage.setItem("canteenCart", JSON.stringify(cart));
}


// ADD FOOD TO CART

function addToCart(name, price) {
    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
    showMessage(name + " added to your cart!");

    document.dispatchEvent(
        new CustomEvent("cartUpdated", {
            detail: { item: name }
        })
    );
}


// CHANGE QUANTITY

function changeQuantity(name, change) {
    let item = cart.find(food => food.name === name);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(name);
        return;
    }

    saveCart();
    updateCart();
}


// REMOVE ITEM

function removeItem(name) {
    cart = cart.filter(food => food.name !== name);

    saveCart();
    updateCart();
    showMessage(name + " removed from your cart.");
}


// CLEAR CART

function clearCart() {
    cart = [];

    saveCart();
    updateCart();

    showMessage("Cart cleared.");
}


// DISPLAY CART

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = "";

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-row";

            const itemText = document.createElement("span");
            itemText.textContent =
                item.name + " - ₹" + item.price +
                " × " + item.quantity;

            const controls = document.createElement("span");

            const minusButton = document.createElement("button");
            minusButton.textContent = "-";
            minusButton.addEventListener("click", () => {
                changeQuantity(item.name, -1);
            });

            const plusButton = document.createElement("button");
            plusButton.textContent = "+";
            plusButton.addEventListener("click", () => {
                changeQuantity(item.name, 1);
            });

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.className = "remove";
            removeButton.addEventListener("click", () => {
                removeItem(item.name);
            });

            controls.append(minusButton, plusButton, removeButton);
            row.append(itemText, controls);
            cartItems.appendChild(row);
        });
    }

    let sub = calculateSubtotal();
    let gst = calculateGST(sub);
    let discount = calculateDiscount(sub);

    document.getElementById("subtotal").textContent =
        sub.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        (sub + gst - discount).toFixed(2);
}


// SEARCH FOOD

function searchFood() {
    const searchBox = document.getElementById("foodSearch");

    if (!searchBox) return;

    let search = searchBox.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(card => {
        card.style.display =
            card.dataset.name.toLowerCase().includes(search)
            ? "block" : "none";
    });
}


// DISPLAY MESSAGE

function showMessage(message) {
    let box = document.getElementById("menuMessage");

    if (box) {
        box.textContent = message;
    }
}


// PLACE ORDER - POPUP BOXES

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customer = prompt("Enter your name:");

    if (customer === null || customer.trim() === "") {
        return;
    }

    let sub = calculateSubtotal();

    let total = sub + calculateGST(sub) -
                calculateDiscount(sub);

    if (confirm(
        "Hello " + customer +
        "! Your total is ₹" + total.toFixed(2) +
        ". Confirm order?"
    )) {

        alert("Thank you " + customer +
              "! Your order has been placed.");

        cart = [];

        saveCart();
        updateCart();

        document.dispatchEvent(
            new CustomEvent("orderPlaced", {
                detail: { name: customer }
            })
        );
    }
}


// EVENT TRIGGER FUNCTION

function showTrigger() {
    alert("The click event was triggered successfully!");
}


// VARIABLES AND SCOPE DEMONSTRATION

const variableDemo = document.getElementById("variableDemo");

if (variableDemo) {
    variableDemo.addEventListener("click", function() {
        let samplePrice = 100;
        const sampleGST = samplePrice * GST_RATE;

        document.getElementById("variableOutput").textContent =
            "Food price = ₹" + samplePrice +
            "; GST = ₹" + sampleGST.toFixed(2) +
            "; Canteen = " + canteenName;
    });
}


// FUNCTION DEMONSTRATION

const functionDemo = document.getElementById("functionDemo");

if (functionDemo) {
    functionDemo.addEventListener("click", () => {
        const sampleBill = 200;

        document.getElementById("functionOutput").textContent =
            "Bill including 5% GST = ₹" +
            (sampleBill + calculateGST(sampleBill)).toFixed(2);
    });
}


// EVENT DEMONSTRATION

const eventDemo = document.getElementById("eventDemo");

if (eventDemo) {
    eventDemo.addEventListener("click", function() {
        document.getElementById("eventOutput").textContent =
            "Click event detected successfully!";
    });
}


// POPUP DEMONSTRATION

const popupDemo = document.getElementById("popupDemo");

if (popupDemo) {
    popupDemo.addEventListener("click", function() {
        alert("This is an alert popup.");

        const answer = confirm("Do you want to try the prompt popup?");

        if (answer) {
            const student = prompt("Enter your name:");

            document.getElementById("popupOutput").textContent =
                student && student.trim()
                ? "Hello, " + student + "!"
                : "No name entered.";
        } else {
            document.getElementById("popupOutput").textContent =
                "You selected Cancel.";
        }
    });
}


// CONSOLE DEMONSTRATION

const consoleDemo = document.getElementById("consoleDemo");

if (consoleDemo) {
    consoleDemo.addEventListener("click", function() {
        console.log("Task 3: console.log() example.");

        document.dispatchEvent(
            new CustomEvent("demoEvent")
        );
    });
}


// SEARCH BOX EVENTS

const searchBox = document.getElementById("foodSearch");

if (searchBox) {
    searchBox.addEventListener("focus", () => {
        searchBox.style.borderColor = "green";
    });

    searchBox.addEventListener("blur", () => {
        searchBox.style.borderColor = "#bbb";
    });

    searchBox.addEventListener("input", searchFood);
}


// CONTACT FORM EVENT

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("contactMessage").textContent =
            "Thank you! Your message has been received.";

        contactForm.reset();
    });
}


// CUSTOM EVENTS

document.addEventListener("cartUpdated", event => {
    console.log("Cart updated:", event.detail.item);
});

document.addEventListener("orderPlaced", event => {
    console.log("Order placed by:", event.detail.name);
});

document.addEventListener("demoEvent", () => {
    console.log("Custom demoEvent received.");
});


// DISPLAY SAVED CART

updateCart();
