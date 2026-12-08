let params = new URLSearchParams(window.location.search);
let id = params.get("id");

let flower = null;

for (let i = 0; i < flowers.length; i++) {
    if (flowers[i].id === id) {
        flower = flowers[i];
    }
}

let productBox = document.getElementById("productBox");

let thumbsHtml = "";

if (flower !== null) {
    for (let i = 0; i < flower.images.length; i++) {
        thumbsHtml = thumbsHtml + "<img class='thumb' src='" + flower.images[i] + "' onclick='showPhoto(" + i + ")'>";
    }
}
let includesHtml = "";

if (flower !== null) {
    for (let i = 0; i < flower.includes.length; i++) {
        includesHtml = includesHtml + "<li>" + flower.includes[i] + "</li>"
    }
}

if (flower === null) {
    productBox.innerHTML = "<p>Sorry, we couldn't find that flower.</p>";
} else {
    productBox.innerHTML =
        "<div class='product'>" +
        "<div class='productPhotos'>" +
        "<img id='mainPhoto' src='" + flower.images[0] + "' alt='" + flower.alt + "' onclick='openLightbox()'>" +
        "<div class='thumbs'>" + thumbsHtml + "</div>" +
        "</div>" +
        "<div class='productInfo'>" +
        "<h1>" + flower.name + "</h1>" +
        "<p class='price'>$" + flower.price + "</p>" +
        "<p>" + flower.description + "</p>" +
        "<details><summary>What's included</summary><ul>" + includesHtml + "</ul></details>" +
        "<details><summary>Size</summary><p>" + flower.dimensions + "</p></details>" +
        "<details><summary>Care</summary><p>Trim stems and change the water every 2 days. <a href='care.html'>More care tips</a></p></details>" +
        "<details><summary>Delivery</summary><p>Delivered across Vancouver. Choose your date when ordering.</p></details>" +
        "</div>" +
        "</div>";
}

function showPhoto(i) {
    document.getElementById("mainPhoto").src = flower.images[i];
}

function updatePrice() {
    let extra = Number(document.getElementById("size").value);
    let total = flower.price + extra;

    document.getElementById("totalPrice").textContent = "Total: $" + total;
}

function addToCart() {
    let date = document.getElementById("deliveryDate").value;
    let message = document.getElementById("cardMessage").value;
    let extra = Number(document.getElementById("size").value);

    let sizeBox = document.getElementById("size");
    let sizeText = sizeBox.options[sizeBox.selectedIndex].text;

    let cartMessage = document.getElementById("cartMessage");

    if (date === "") {
        cartMessage.textContent = "Please choose a delivery date.";
    } else {
        let cart = [];
        let saved = localStorage.getItem("cart");
        if (saved !== null) {
            cart = JSON.parse(saved);
        }

        cart.push({
            name: flower.name,
            size: sizeText,
            price: flower.price + extra,
            date: date,
            message: message
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        cartMessage.textContent = flower.name + " added to your cart! 🌸";
        updateCartCount();
    }
}

function openLightbox() {
    let bigPhoto = document.getElementById("lightboxPhoto");
    bigPhoto.src = document.getElementById("mainPhoto").src;
    document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
}

updatePrice();