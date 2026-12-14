let cart = [];
let cartToggle = document.getElementById("cart-toggle");
let cartPanel = document.getElementById("cart-panel");

cartToggle.onclick = function() {
    cartPanel.hidden = !cartPanel.hidden;
};

let buttons = document.querySelectorAll(".add-btn");
buttons.forEach(function(button) {
    button.onclick = function() {
        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));
        let found = false;

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].name === name) {
                cart[i].quantity++;
                found = true;
                break;
            }
        }

        if (found === false) {
            cart.push({ name: name, price: price, quantity: 1 });
        }

        displayCart();
    };
});

function displayCart() {
    let items = document.getElementById("cart-items");
    let total = 0;
    let count = 0;
    items.innerHTML = "";
    if (cart.length === 0) {
        items.innerHTML = "<p>Your cart is empty.</p>";
    }

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <button onclick="changeQuantity(${i}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${i}, 1)">+</button>
                <strong>$${itemTotal.toFixed(2)}</strong>
            </div>
        `;
    }

    document.getElementById("cart-total").textContent = total.toFixed(2);
    document.getElementById("cart-count").textContent = count;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

let checkoutButton = document.getElementById("checkout-btn");
checkoutButton.onclick = function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your total is $" + document.getElementById("cart-total").textContent);
        cart = [];
        displayCart();
    }
};

let contactForm = document.getElementById("contactForm");
contactForm.onsubmit = function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    alert("Thank you " + name + "! Your message has been received.");
    contactForm.reset();
};

let menuToggle = document.getElementById("menu-toggle");
let navLinks = document.querySelector(".nav-links");

menuToggle.onclick = function() {
    let isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
};

navLinks.querySelectorAll("a").forEach(function(link) {
    link.onclick = function() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    };
});