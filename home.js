document.addEventListener("DOMContentLoaded", () => {
    const homeProducts = document.getElementById("home-products");

    const featuredProducts = PRODUCTS.filter(product => product.featured === 1);

    homeProducts.innerHTML = featuredProducts.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">

                ${product.badge ? `
                    <span class="product-badge">${product.badge}</span>
                ` : ""}
            </div>

            <div class="product-info">
                <p class="product-category">${product.category}</p>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">
                    <span class="product-price">
                        GH₵${product.price.toFixed(2)}
                    </span>

                    <button class="add-btn" data-id="${product.id}">
                        ADD TO BAG +
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    document.getElementById("newsletter-form").addEventListener("submit", event => {
        event.preventDefault();

        const toast = document.getElementById("toast");

        toast.textContent = "Thank you for joining the Huda Beauty world!";
        toast.classList.add("show");

        event.target.reset();

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    });
});