const products = [
    {
        id: 1,
        name: "McBook Air",
        price: 90000,
        desc: "A high-end gaming system with RTX graphics.",
        img: "images/air.jpeg"
    },
    {
        id: 2,
        name: "Asus Tuf Gaming A15",
        price: 60000,
        desc: "Lightweight and powerful laptop for professionals.",
        img: "images/asus-removebg-preview.png"
    },
    {
        id: 3,
        name: "Workstation Pro",
        price: 1999,
        desc: "Built for creators who need maximum performance.",
        img: "assets/img/pc3.jpg"
    }
];


// GET PRODUCT ID FROM URL
const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));

// FIND PRODUCT
const product = products.find(p => p.id === productId);

// POPULATE PAGE
if (product) {
    document.getElementById("productName").textContent = product.name;
    document.getElementById("productPrice").textContent = "$" + product.price;
    document.getElementById("productDesc").textContent = product.desc;
    document.getElementById("productImage").src = product.img;
}


// ADD TO CART
document.getElementById("addToCart").addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
});