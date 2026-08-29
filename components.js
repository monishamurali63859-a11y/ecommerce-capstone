export function productCard(product) {

    return `
        <article class="product-card">

            <a
                href="/product/${product.id}"
                data-link
                class="product-image-link"
            >

                <img
                    src="${product.thumbnail}"
                    alt="${product.title}"
                    class="product-image"
                    loading="lazy"
                >

            </a>

            <div class="product-content">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>
                    ${product.title}
                </h3>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <div class="product-bottom">

                    <strong>
                        $${product.price.toFixed(2)}
                    </strong>

                    <button
                        class="add-cart-btn"
                        data-add-cart="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </article>
    `;
}

export function loadingComponent() {

    return `
        <div class="loading-screen">

            <div class="spinner"></div>

            <p>
                Loading products...
            </p>

        </div>
    `;
}

export function errorComponent(message) {

    return `
        <section class="container">

            <div class="error-box">

                <div class="error-icon">
                    ⚠️
                </div>

                <h2>
                    Something went wrong
                </h2>

                <p>
                    ${message}
                </p>

                <button
                    onclick="location.reload()"
                    class="primary-btn"
                >
                    Try Again
                </button>

            </div>

        </section>
    `;
}

export function homePage(products) {

    const featured =
        products.slice(0, 8);

    return `

        <section class="hero">

            <div class="container hero-content">

                <div>

                    <span class="hero-badge">
                        NEW COLLECTION
                    </span>

                    <h1>
                        Discover Products
                        You’ll Love
                    </h1>

                    <p>
                        Explore our modern product
                        catalog with quality products
                        at great prices.
                    </p>

                    <a
                        href="/products"
                        data-link
                        class="primary-btn"
                    >
                        Shop Now →
                    </a>

                </div>

                <div class="hero-icon">
                    🛍️
                </div>

            </div>

        </section>

        <section class="container section">

            <div class="section-heading">

                <div>

                    <span class="section-label">
                        FEATURED
                    </span>

                    <h2>
                        Popular Products
                    </h2>

                </div>

                <a
                    href="/products"
                    data-link
                    class="view-all"
                >
                    View All →
                </a>

            </div>

            <div class="products-grid">

                ${featured
                    .map(productCard)
                    .join("")}

            </div>

        </section>
    `;
}

export function productsPage(
    products,
    categories,
    searchQuery,
    selectedCategory
) {

    return `

        <section class="container section">

            <div class="page-header">

                <span class="section-label">
                    SHOP
                </span>

                <h1>
                    All Products
                </h1>

                <p>
                    Browse our complete product catalog.
                </p>

            </div>

            <div class="filters">

                <div class="search-box">

                    <input
                        type="search"
                        id="search-input"
                        placeholder="Search products..."
                        value="${searchQuery}"
                    >

                    <span>
                        🔍
                    </span>

                </div>

                <select id="category-filter">

                    <option value="all">
                        All Categories
                    </option>

                    ${categories
                        .map(category => {

                            const value =
                                category.slug ||
                                category;

                            const name =
                                category.name ||
                                category;

                            return `
                                <option
                                    value="${value}"
                                    ${value === selectedCategory
                                        ? "selected"
                                        : ""}
                                >
                                    ${name}
                                </option>
                            `;
                        })
                        .join("")}

                </select>

            </div>

            <div
                id="products-grid"
                class="products-grid"
            >

                ${
                    products.length

                    ? products
                        .map(productCard)
                        .join("")

                    : `
                        <div class="empty-state">

                            <div>
                                🔍
                            </div>

                            <h2>
                                No products found
                            </h2>

                            <p>
                                Try another search or category.
                            </p>

                        </div>
                    `
                }

            </div>

        </section>
    `;
}

export function productDetailsPage(product) {

    return `

        <section class="container section">

            <a
                href="/products"
                data-link
                class="back-link"
            >
                ← Back to Products
            </a>

            <div class="product-details">

                <div class="details-image">

                    <img
                        src="${
                            product.images?.[0] ||
                            product.thumbnail
                        }"
                        alt="${product.title}"
                    >

                </div>

                <div class="details-content">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h1>
                        ${product.title}
                    </h1>

                    <div class="details-rating">
                        ⭐ ${product.rating}
                    </div>

                    <p class="details-description">
                        ${product.description}
                    </p>

                    <div class="details-price">
                        $${product.price.toFixed(2)}
                    </div>

                    <p class="stock">
                        ✓ ${product.stock} items available
                    </p>

                    <button
                        class="primary-btn large-btn"
                        data-add-cart="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </section>
    `;
}

export function cartPage(cart, total) {

    if (cart.length === 0) {

        return `

            <section class="container section">

                <div class="empty-state">

                    <div class="empty-cart-icon">
                        🛒
                    </div>

                    <h1>
                        Your Cart is Empty
                    </h1>

                    <p>
                        Add some products to get started.
                    </p>

                    <a
                        href="/products"
                        data-link
                        class="primary-btn"
                    >
                        Browse Products
                    </a>

                </div>

            </section>
        `;
    }

    return `

        <section class="container section">

            <div class="page-header">

                <span class="section-label">
                    SHOPPING CART
                </span>

                <h1>
                    Your Cart
                </h1>

            </div>

            <div class="cart-layout">

                <div class="cart-items">

                    ${cart
                        .map(item => `

                            <div
                                class="cart-item"
                                data-cart-item="${item.id}"
                            >

                                <img
                                    src="${item.thumbnail}"
                                    alt="${item.title}"
                                >

                                <div class="cart-item-info">

                                    <h3>
                                        ${item.title}
                                    </h3>

                                    <p>
                                        $${item.price.toFixed(2)}
                                    </p>

                                </div>

                                <div class="quantity-controls">

                                    <button
                                        data-decrease="${item.id}"
                                    >
                                        −
                                    </button>

                                    <span>
                                        ${item.quantity}
                                    </span>

                                    <button
                                        data-increase="${item.id}"
                                    >
                                        +
                                    </button>

                                </div>

                                <strong class="item-total">
                                    $${(
                                        item.price *
                                        item.quantity
                                    ).toFixed(2)}
                                </strong>

                                <button
                                    class="remove-btn"
                                    data-remove="${item.id}"
                                >
                                    ×
                                </button>

                            </div>

                        `)
                        .join("")}

                </div>

                <aside class="cart-summary">

                    <h2>
                        Order Summary
                    </h2>

                    <div class="summary-row">

                        <span>
                            Subtotal
                        </span>

                        <strong>
                            $${total.toFixed(2)}
                        </strong>

                    </div>

                    <div class="summary-row">

                        <span>
                            Shipping
                        </span>

                        <strong>
                            Free
                        </strong>

                    </div>

                    <hr>

                    <div class="summary-total">

                        <span>
                            Total
                        </span>

                        <strong>
                            $${total.toFixed(2)}
                        </strong>

                    </div>

                    <button
                        class="primary-btn checkout-btn"
                        id="checkout-btn"
                    >
                        Proceed to Checkout
                    </button>

                </aside>

            </div>

        </section>
    `;
}

export function notFoundPage() {

    return `

        <section class="container section">

            <div class="empty-state">

                <div>
                    🔎
                </div>

                <h1>
                    404
                </h1>

                <p>
                    The page you're looking for doesn't exist.
                </p>

                <a
                    href="/"
                    data-link
                    class="primary-btn"
                >
                    Go Home
                </a>

            </div>

        </section>
    `;
}

export function updateCartCount(count) {

    const cartCount =
        document.getElementById(
            "cart-count"
        );

    if (cartCount) {

        cartCount.textContent =
            count;
    }
}
