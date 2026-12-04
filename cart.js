document.addEventListener("DOMContentLoaded", () => {
    const cartDrawer = document.getElementById("cart-drawer");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartOpen = document.getElementById("cart-open");
    const cartClose = document.getElementById("cart-close");
    const continueShopping = document.getElementById("continue-shopping");
    const checkoutOpen = document.getElementById("checkout-open");

    const checkoutOverlay = document.getElementById("checkout-overlay");
    const checkoutClose = document.getElementById("checkout-close");
    const checkoutForm = document.getElementById("checkout-form");

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    const checkoutSubtotal = document.getElementById("checkout-subtotal");
    const checkoutTotal = document.getElementById("checkout-total");

    const toast = document.getElementById("toast");

    let cart = JSON.parse(localStorage.getItem("hudaBeautyCart")) || [];

    function money(amount) {
        return "GH₵" + amount.toFixed(2);
    }

    function saveCart() {
        localStorage.setItem("hudaBeautyCart", JSON.stringify(cart));
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    function openCart() {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
    }

    function closeCart() {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
    }

    function openCheckout() {
        if (cart.length === 0) {
            showToast("Your beauty bag is empty.");
            return;
        }

        closeCart();
        checkoutOverlay.classList.add("open");
        updateCheckoutTotal();
    }

    function closeCheckout() {
        checkoutOverlay.classList.remove("open");
    }

    function updateCheckoutTotal() {
        const total = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        checkoutSubtotal.textContent = money(total);
        checkoutTotal.textContent = money(total);
    }

    function renderCart() {
        const totalItems = cart.reduce((sum, item) => {
            return sum + item.quantity;
        }, 0);

        const totalPrice = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        cartCount.textContent = totalItems;
        cartTotal.textContent = money(totalPrice);

        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <p>Your beauty bag is waiting.</p>
                    <p>Add something beautiful to it.</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">

                    <div>
                        <h3>${item.name}</h3>
                        <p class="cart-item-price">${money(item.price)}</p>

                        <div class="quantity-controls">
                            <button data-action="decrease" data-id="${item.id}">−</button>
                            <span>${item.quantity}</span>
                            <button data-action="increase" data-id="${item.id}">+</button>
                            <button class="remove-item" data-action="remove" data-id="${item.id}">×</button>
                        </div>
                    </div>
                </div>
            `).join("");
        }

        updateCheckoutTotal();
    }

    function addToCart(productId) {
        const product = PRODUCTS.find(item => item.id === productId);

        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        saveCart();
        renderCart();
        showToast(product.name + " added to your beauty bag.");
    }

    function changeQuantity(productId, action) {
        const item = cart.find(product => product.id === productId);

        if (!item) return;

        if (action === "increase") {
            item.quantity++;
        }

        if (action === "decrease") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(product => product.id !== productId);
            }
        }

        if (action === "remove") {
            cart = cart.filter(product => product.id !== productId);
        }

        saveCart();
        renderCart();
    }

    document.addEventListener("click", event => {
        const addButton = event.target.closest(".add-btn");

        if (addButton) {
            addToCart(Number(addButton.dataset.id));
        }
    });

    cartItems.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        changeQuantity(
            Number(button.dataset.id),
            button.dataset.action
        );
    });

    cartOpen.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    continueShopping.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    checkoutOpen.addEventListener("click", openCheckout);
    checkoutClose.addEventListener("click", closeCheckout);

    checkoutOverlay.addEventListener("click", event => {
        if (event.target === checkoutOverlay) {
            closeCheckout();
        }
    });

    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        if (cart.length === 0) {
            showToast("Your beauty bag is empty.");
            closeCheckout();
            return;
        }

        const formData = new FormData(checkoutForm);
        const customer = Object.fromEntries(formData.entries());

        const order = {
            orderNumber: "HB" + Date.now(),
            customer,
            items: cart,
            total: cart.reduce((sum, item) => {
                return sum + item.price * item.quantity;
            }, 0),
            date: new Date().toLocaleString()
        };

        localStorage.setItem(
            "hudaBeautyLastOrder",
            JSON.stringify(order)
        );

        cart = [];
        saveCart();
        renderCart();

        checkoutForm.reset();
        closeCheckout();

        showToast("Order placed successfully! Thank you for shopping.");
    });

    document.getElementById("nav-toggle").addEventListener("click", () => {
        document.getElementById("nav-links").classList.toggle("open");
    });

    renderCart();
});