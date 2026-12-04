document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("product-grid");
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");
    const filters = document.getElementById("filters");
    const resultCount = document.getElementById("result-count");

    const params = new URLSearchParams(location.search);

    let activeCategory = CATEGORIES.includes(params.get("category"))
        ? params.get("category")
        : "All";

    filters.innerHTML = ["All", ...CATEGORIES].map(category => `
        <button
            class="chip ${activeCategory === category ? "active" : ""}"
            data-category="${category}">
            ${category}
        </button>
    `).join("");

    function renderProducts() {
        const term = search.value.trim().toLowerCase();

        let list = PRODUCTS.filter(product => {
            const matchesCategory =
                activeCategory === "All" ||
                product.category === activeCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(term) ||
                product.description.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term);

            return matchesCategory && matchesSearch;
        });

        const sorters = {
            featured: (a, b) => b.featured - a.featured || a.id - b.id,
            "price-low": (a, b) => a.price - b.price,
            "price-high": (a, b) => b.price - a.price,
            name: (a, b) => a.name.localeCompare(b.name)
        };

        list.sort(sorters[sort.value]);

        resultCount.textContent = `${list.length} products found`;

        if (list.length === 0) {
            grid.innerHTML = `
                <div class="empty-products">
                    <h2>No products found</h2>
                    <p>Try another search or category.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = list.map(product => `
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
    }

    filters.addEventListener("click", event => {
        const button = event.target.closest(".chip");

        if (!button) return;

        activeCategory = button.dataset.category;

        filters.querySelectorAll(".chip").forEach(chip => {
            chip.classList.toggle(
                "active",
                chip.dataset.category === activeCategory
            );
        });

        renderProducts();
    });

    search.addEventListener("input", renderProducts);
    sort.addEventListener("change", renderProducts);

    renderProducts();
});