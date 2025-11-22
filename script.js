let cart = [];

// Add all menu items here so every button works
let menuQuantities = {
    popcorn: 0,
    water: 0,
    coke: 0,
    coffee: 0,
    sandwich: 0
};

// Quantity buttons on menu
function menuQty(id, delta) {
    menuQuantities[id] = Math.max(0, menuQuantities[id] + delta);
    document.getElementById(`qty-${id}`).textContent = menuQuantities[id];
}

// Add items from menu to cart
function addToCartFromMenu(name, price, id) {
    const qty = menuQuantities[id];
    if (qty === 0) return alert("Please select a quantity.");

    let item = cart.find(i => i.name === name);

    if (item) {
        item.quantity += qty;
    } else {
        cart.push({ name, price, quantity: qty });
    }

    // Reset qty on menu
    menuQuantities[id] = 0;
    document.getElementById(`qty-${id}`).textContent = "0";

    updateCart();
}

// Update cart display
function updateCart() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    cart.forEach((item, i) => {
        const el = document.createElement("div");
        el.classList.add("cart-item");

        el.innerHTML = `
            <span>${item.name}</span>
            <span>₱${(item.price * item.quantity).toFixed(2)}</span>

            <div class="qty-controls">
                <button onclick="changeQty(${i}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${i}, 1)">+</button>
            </div>

            <button class="remove" onclick="removeItem(${i})">Remove</button>
        `;

        container.appendChild(el);
    });

    updateTotal();
}

// Change quantity inside cart
function changeQty(index, delta) {
    cart[index].quantity += delta;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update total + cart icon counter
function updateTotal() {
    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    document.getElementById("cart-total").textContent =
        `Total: ₱${total.toFixed(2)}`;

    document.getElementById("cart-count").textContent =
        cart.reduce((sum, i) => sum + i.quantity, 0);
}

// Cart slide toggle
function toggleCart() {
    document.getElementById("cart-section").classList.toggle("open");
}

// Checkout
function goCheckout() {
    if (cart.length === 0) return alert("Your cart is empty.");

    localStorage.setItem("cinebites-cart", JSON.stringify(cart));

    window.location.href = "receipt.html";
}
