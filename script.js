let cart = [];

const whatsappNumber = "233552815647";
const storageKey = "glowmoraCart";

// ADD PRODUCTS TO CART
function addToCart(productName, price, colourSelectId = null) {

    let selectedColour = "";

    // Check whether the product needs a hair colour
    if (colourSelectId) {
        const colourDropdown = document.getElementById(colourSelectId);

        if (!colourDropdown || !colourDropdown.value) {
            alert("Please select a hair colour before adding this product.");
            return;
        }

        selectedColour = colourDropdown.value;
    }

    // Match both product name and colour
    let existingProduct = cart.find(item =>
        item.name === productName &&
        (item.colour || "") === selectedColour
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            colour: selectedColour,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(productName + " has been added to your cart!");
}

// DISPLAY SHOPPING CART
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    let totalItems = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        totalItems += item.quantity;

        let subtotal = item.price * item.quantity;
        totalPrice += subtotal;

        let colourDetails = item.colour
            ? `<p>Hair Colour: ${item.colour}</p>`
            : "";

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <p class="cart-item-name">${item.name}</p>

                    ${colourDetails}

                    <p>Price: GH₵${item.price.toFixed(2)} each</p>

                    <p>Subtotal: GH₵${subtotal.toFixed(2)}</p>
                </div>

                <div class="quantity-controls">

                    <button type="button"
                        onclick="changeQuantity(${index}, -1)">−</button>

                    <strong>${item.quantity}</strong>

                    <button type="button"
                        onclick="changeQuantity(${index}, 1)">+</button>

                </div>

                <button type="button"
                    class="remove-button"
                    onclick="removeFromCart(${index})">

                    Remove

                </button>

            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Start shopping!</p>';
    }

    document.getElementById("cart-count").innerText = totalItems;

    document.getElementById("nav-cart-count").innerText = totalItems;

    document.getElementById("cart-total").innerText =
        "GH₵" + totalPrice.toFixed(2);
}

// CHANGE PRODUCT QUANTITY
function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// REMOVE AN ITEM
function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// CLEAR ENTIRE CART
function clearCart() {

    if (cart.length === 0) {
        alert("Your cart is already empty.");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {

        cart = [];

        saveCart();
        displayCart();
    }
}

// SAVE CART
function saveCart() {

    localStorage.setItem(storageKey, JSON.stringify(cart));
}

// LOAD CART
function loadCart() {

    const savedCart = localStorage.getItem(storageKey);

    if (savedCart) {

        try {
            cart = JSON.parse(savedCart);

            if (!Array.isArray(cart)) {
                cart = [];
            }

        } catch (error) {
            cart = [];
        }
    }

    displayCart();
}

// DELIVERY AND PICKUP OPTIONS
function updateFulfilment() {

    const selectedOption =
        document.querySelector('input[name="fulfilment"]:checked');

    const addressBox =
        document.getElementById("delivery-address-box");

    const pickupMessage =
        document.getElementById("pickup-message");

    const addressInput =
        document.getElementById("delivery-address");

    if (!selectedOption) return;

    if (selectedOption.value === "Delivery") {

        addressBox.classList.remove("hidden");

        pickupMessage.classList.add("hidden");

        addressInput.required = true;

    } else {

        addressBox.classList.add("hidden");

        pickupMessage.classList.remove("hidden");

        addressInput.required = false;
    }
}

// WHATSAPP CHECKOUT
function checkout(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your shopping cart is empty. Please add products first.");
        return;
    }

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const selectedOption =
        document.querySelector('input[name="fulfilment"]:checked');

    const address =
        document.getElementById("delivery-address").value.trim();

    if (!selectedOption) {
        alert("Please select Delivery or Pickup.");
        return;
    }

    if (selectedOption.value === "Delivery" && !address) {
        alert("Please enter your delivery address.");
        return;
    }

    let totalPrice = 0;

    let message =
        "Hello GLOWMORA! I would like to place an order.\n\n";

    message += "CUSTOMER DETAILS\n";

    message += "Name: " + customerName + "\n";

    message += "Phone: " + customerPhone + "\n";

    message += "Order method: " + selectedOption.value + "\n";

    if (selectedOption.value === "Delivery") {

        message += "Delivery address: " + address + "\n";

    } else {

        message += "Pickup: Please confirm pickup arrangements.\n";
    }

    message += "\nORDER DETAILS\n";

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;

        totalPrice += subtotal;

        message += "\nProduct: " + item.name + "\n";

        if (item.colour) {
            message += "Hair Colour: " + item.colour + "\n";
        }

        message += "Quantity: " + item.quantity + "\n";

        message += "Unit Price: GH₵" + item.price.toFixed(2) + "\n";

        message += "Subtotal: GH₵" + subtotal.toFixed(2) + "\n";
    });

    message += "\nTOTAL: GH₵" + totalPrice.toFixed(2);

    message += "\nDelivery charges, if applicable, to be confirmed.";

    message += "\n\nThank you!";

    const whatsappLink =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappLink, "_blank");
}

// START WEBSITE
loadCart();