let cart = [];

const whatsappNumber = "233552815647";

function addToCart(productName, price) {
    let existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
    alert(productName + " has been added to your cart!");
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let totalItems = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <p class="cart-item-name">${item.name}</p>
                    <p>GH₵${item.price} each</p>
                    <p>Subtotal: GH₵${item.price * item.quantity}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <strong>${item.quantity}</strong>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button class="remove-button"
                    onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    document.getElementById("cart-count").innerText = totalItems;
    document.getElementById("nav-cart-count").innerText = totalItems;

    document.getElementById("cart-total").innerText =
        "Total: GH₵" + totalPrice.toFixed(2);
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function clearCart() {
    if (cart.length === 0) {
        alert("Your shopping cart is already empty.");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        saveCart();
        displayCart();
    }
}

function saveCart() {
    localStorage.setItem("glowAndGlamCart", JSON.stringify(cart));
}

function loadCart() {
    let savedCart = localStorage.getItem("glowAndGlamCart");

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let totalPrice = 0;

    let message = "Hello GLOW & GLAM! I would like to place an order.\n\n";

    cart.forEach(function(item) {
        let subtotal = item.price * item.quantity;
        totalPrice += subtotal;

        message += item.name +
            " x " + item.quantity +
            " - GH₵" + subtotal + "\n";
    });

    message += "\nTotal: GH₵" + totalPrice.toFixed(2);
    message += "\n\nThank you!";

    let whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappLink, "_blank");
}

loadCart();