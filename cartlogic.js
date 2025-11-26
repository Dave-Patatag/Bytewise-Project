const cartContainer = document.getElementById("cartItems");
const totalPriceBox = document.getElementById("totalPrice");

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalPriceBox.textContent = "";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartContainer.appendChild(div);
    });

    totalPriceBox.textContent = "Total: $" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// Checkout button
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Checkout complete! (Front-end only)");
    localStorage.removeItem("cart");
    cart = [];
    loadCart();
});

// Initial load
loadCart();