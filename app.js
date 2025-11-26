let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productId) {
    fetch("products.json")
        .then(res => res.json())
        .then(products => {
            const product = products.find(p => p.id === productId);
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
            alert(product.name + " added to cart!");
        });
}

function loadCart() {
    const cartContainer = document.getElementById("cart-items");
    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    cart.forEach(item => {
        cartContainer.innerHTML += `
            <div class="cart-card">
                <h3>${item.name}</h3>
                <p>R${item.price}</p>
            </div>`;
    });
}
