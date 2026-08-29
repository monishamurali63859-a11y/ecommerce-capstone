import {
    getProducts,
    getProduct,
    getCategories
} from "./api.js";

import {
    state,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartCount,
    getCartTotal
} from "./store.js";

import {
    homePage,
    productsPage,
    productDetailsPage,
    cartPage,
    notFoundPage,
    loadingComponent,
    errorComponent,
    productCard,
    updateCartCount
} from "./components.js";

import {
    getRoute,
    initializeRouter
} from "./router.js";

const app =
    document.getElementById("app");

async function initializeApp() {

    try {

        state.loading = true;

        app.innerHTML =
            loadingComponent();

        const [
            products,
            categories
        ] = await Promise.all([
            getProducts(),
            getCategories()
        ]);

        state.products =
            products;

        state.categories =
            categories;

        state.loading = false;

        render();

    } catch (error) {

        console.error(
            "Application error:",
            error
        );

        state.loading = false;

        app.innerHTML =
            errorComponent(
                "Unable to load products. Please check your internet connection and try again."
            );
    }
}

async function render() {

    const route =
        getRoute();

    try {

        if (route.name === "home") {

            app.innerHTML =
                homePage(
                    state.products
                );
        }

        else if (
            route.name === "products"
        ) {

            app.innerHTML =
                productsPage(
                    getFilteredProducts(),
                    state.categories,
                    state.searchQuery,
                    state.selectedCategory
                );
        }

        else if (
            route.name === "product"
        ) {

            app.innerHTML =
                loadingComponent();

            const product =
                await getProduct(
                    route.id
                );

            app.innerHTML =
                productDetailsPage(
                    product
                );
        }

        else if (
            route.name === "cart"
        ) {

            app.innerHTML =
                cartPage(
                    state.cart,
                    getCartTotal()
                );
        }

        else {

            app.innerHTML =
                notFoundPage();
        }

        updateCartCount(
            getCartCount()
        );

        attachEvents();

    } catch (error) {

        console.error(
            "Render error:",
            error
        );

        app.innerHTML =
            errorComponent(
                "Unable to display this page. Please try again."
            );
    }
}

function getFilteredProducts() {

    let products =
        [...state.products];

    if (state.searchQuery) {

        const query =
            state.searchQuery
                .toLowerCase();

        products =
            products.filter(
                product =>
                    product.title
                        .toLowerCase()
                        .includes(query)
            );
    }

    if (
        state.selectedCategory !==
        "all"
    ) {

        products =
            products.filter(
                product =>
                    product.category ===
                    state.selectedCategory
            );
    }

    return products;
}

function attachEvents() {

    document
        .querySelectorAll(
            "[data-add-cart]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.addCart
                        );

                    const product =
                        state.products.find(
                            item =>
                                item.id === id
                        );

                    if (!product) {
                        return;
                    }

                    addToCart(
                        product
                    );

                    updateCartCount(
                        getCartCount()
                    );

                    button.textContent =
                        "✓ Added";

                    button.disabled =
                        true;

                    setTimeout(() => {

                        button.textContent =
                            "Add to Cart";

                        button.disabled =
                            false;

                    }, 1000);
                }
            );
        });

    const searchInput =
        document.getElementById(
            "search-input"
        );

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            event => {

                state.searchQuery =
                    event.target.value;

                const grid =
                    document.getElementById(
                        "products-grid"
                    );

                const filtered =
                    getFilteredProducts();

                if (!filtered.length) {

                    grid.innerHTML = `
                        <div class="empty-state">

                            <div>
                                🔍
                            </div>

                            <h2>
                                No products found
                            </h2>

                            <p>
                                Try another search.
                            </p>

                        </div>
                    `;

                } else {

                    grid.innerHTML =
                        filtered
                            .map(productCard)
                            .join("");
                }

                attachEvents();
            }
        );
    }

    const categoryFilter =
        document.getElementById(
            "category-filter"
        );

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            event => {

                state.selectedCategory =
                    event.target.value;

                render();
            }
        );
    }

    document
        .querySelectorAll(
            "[data-increase]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.increase
                        );

                    const item =
                        state.cart.find(
                            item =>
                                item.id === id
                        );

                    if (item) {

                        updateQuantity(
                            id,
                            item.quantity + 1
                        );

                        render();
                    }
                }
            );
        });

    document
        .querySelectorAll(
            "[data-decrease]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.decrease
                        );

                    const item =
                        state.cart.find(
                            item =>
                                item.id === id
                        );

                    if (item) {

                        updateQuantity(
                            id,
                            item.quantity - 1
                        );

                        render();
                    }
                }
            );
        });

    document
        .querySelectorAll(
            "[data-remove]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.remove
                        );

                    removeFromCart(id);

                    render();
                }
            );
        });

    const checkoutButton =
        document.getElementById(
            "checkout-btn"
        );

    if (checkoutButton) {

        checkoutButton.addEventListener(
            "click",
            () => {

                alert(
                    "Demo checkout successful! Thank you for shopping with ShopHub."
                );
            }
        );
    }
}

initializeRouter(
    render
);

initializeApp();
