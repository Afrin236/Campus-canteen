
let cart = JSON.parse(localStorage.getItem("canteenCart")) || [];

function calculateSubtotal() {
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
    }

    return subtotal;
}

const calculateGST = function(amount) {
    return amount * 0.05;
};

const calculateDiscount = amount =>
    amount >= 300 ? amount * 0.05 : 0;

function saveCart() {
    localStorage.setItem("canteenCart", JSON.stringify(cart));
}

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


function changeQuantity(name, change) {
    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeItem(name);
            return;
        }
    }

    saveCart();
    updateCart();
}


function removeItem(name) {
    cart = cart.filter(food => food.name !== name);

    saveCart();
    updateCart();
}

function clearCart() {
    cart = [];
    saveCart();
    updateCart();
    showMessage("Cart cleared.");
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = "";

        cart.forEach(item => {
            let row = document.createElement("div");
            row.className = "cart-row";

            row.innerHTML = `
                <span>
                    <b>${item.name}</b> -
                    ₹${item.price} × ${item.quantity}
                </span>

                <span>
                    <button onclick="changeQuantity('${item.name}',-1)">-</button>

                    <button onclick="changeQuantity('${item.name}',1)">+</button>

                    <button class="remove"
                    onclick="removeItem('${item.name}')">
                    Remove
                    </button>
                </span>
            `;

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

function searchFood() {
    let search = document.getElementById("foodSearch")
        .value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(card => {
        card.style.display =
            card.dataset.name.toLowerCase().includes(search)
            ? "block" : "none";
    });
}

// Display message
function showMessage(message) {
    let box = document.getElementById("menuMessage");

    if (box) {
        box.textContent = message;
    }
}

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

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("contactMessage").textContent =
            "Thank you! Your message has been received.";

        contactForm.reset();
    });
}

let searchBox = document.getElementById("foodSearch");

if (searchBox) {
    searchBox.addEventListener("focus", () => {
        searchBox.style.borderColor = "green";
    });

    searchBox.addEventListener("blur", () => {
        searchBox.style.borderColor = "#bbb";
    });

    searchBox.addEventListener("input", searchFood);
}

document.addEventListener("cartUpdated", event => {
    console.log("Cart updated:", event.detail.item);
});

document.addEventListener("orderPlaced", event => {
    console.log("Order placed by:", event.detail.name);
});

// Display saved cart
updateCart();