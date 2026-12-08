function updateCartCount(){
    let cart = [];
    let saved = localStorage.getItem("cart");
    if (saved !== null) {
        cart = JSON.parse(saved);
    }

    document.getElementById("cartCount").textContent = cart.length;
}

updateCartCount();