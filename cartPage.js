// ---------- SHOW THE CART ----------

function showCart() {
    // 1. Load the cart from the drawer
    let cart = [];
    let saved = localStorage.getItem("cart");
    if (saved !== null) {
        cart = JSON.parse(saved);
    }

    let box = document.getElementById("cartItems");
    let totalText = document.getElementById("cartTotal");

    // 2. Clear old rows before drawing
    box.innerHTML = "";

    // 3. Empty cart? Show a message and stop
    if (cart.length === 0) {
        box.textContent = "Your cart is empty.";
        totalText.textContent = "";
        return;
    }

    // 4. Build a row for each item (safely, with textContent)
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price;

        let row = document.createElement("div");
        row.className = "cartItem";

        let title = document.createElement("h3");
        title.textContent = cart[i].name + " — " + cart[i].size;

        let details = document.createElement("p");
        details.textContent = "Delivery: " + cart[i].date;
        if (cart[i].message !== "") {
            details.textContent = details.textContent + " · Card: \"" + cart[i].message + "\"";
        }

        let price = document.createElement("p");
        price.className = "itemPrice";
        price.textContent = "$" + cart[i].price;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "✕";
        removeBtn.onclick = function () { removeFromCart(i); };

        row.appendChild(title);
        row.appendChild(details);
        row.appendChild(price);
        row.appendChild(removeBtn);
        box.appendChild(row);
    }

    // 5. Show the total
    totalText.textContent = "Total: $" + total;
}

// ---------- REMOVE AN ITEM ----------

function removeFromCart(i) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    showCart();
    updateCartCount();
}

// ---------- RUN WHEN THE PAGE OPENS ----------

showCart();