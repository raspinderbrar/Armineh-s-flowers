function showFlowers(list) {
    let flowerList = document.getElementById("flowerList");
    let html = "";

    for (let i = 0; i < list.length; i++) {
        html = html +
            "<div class='card'>" +
            "<a href='product.html?id=" + list[i].id + "'>" +
            "<img src='" + list[i].image + "' alt='" + list[i].alt + "'>" +
            "</a>" +
            "<h3>" + list[i].name + "</h3>" +
            "<p>Price: $" + list[i].price + "</p>" +
            "<a href='product.html?id=" + list[i].id + "' class='button'>view & order</a>" +
            "</div>";
    }
    flowerList.innerHTML = html;
}
function showAll() {
    showFlowers(flowers);
}

function showUnder100() {
    let cheap = flowers.filter(function (flower) {
        return flower.price < 100;
    });
    showFlowers(cheap);
}

function show100Up() {
    let pricey = flowers.filter(function (flower) {
        return flower.price >= 100;
    });
    showFlowers(pricey);
}
showFlowers(flowers);