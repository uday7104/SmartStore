const apiURL = "https://fakestoreapi.com/products/category/electronics";

const container = document.getElementById("products-container");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector("nav ul");

// Toggle mobile menu
menuToggle.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "block" ? "none" : "block";
});

// Fetch Electronic Items
async function fetchProducts() {
    container.innerHTML = `<p>Loading products...</p>`;

    try {
        const response = await fetch(apiURL);
        const products = await response.json();

        container.innerHTML = ""; // Clear loading text

        products.forEach(product => {
            container.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.title}">
                    <h3>${product.title.substring(0, 40)}...</h3>
                    <p class="price">₹ ${(product.price * 85).toFixed(2)}</p>
                    <button class="buy-btn">Buy Now</button>
                </div>
            `;
        });

    } catch (error) {
        container.innerHTML = `<p style="color:red;">Failed to load products.</p>`;
        console.error(error);
    }
}

fetchProducts();
