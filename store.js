const CART_KEY = "shophub-cart";

function loadCart() {

    try {

        const savedCart =
            localStorage.getItem(CART_KEY);

        return savedCart
            ? JSON.parse(savedCart)
            : [];

    } catch (error) {

        console.error(
            "Could not load cart:",
            error
        );

        return [];
    }
}

export const state = {

    products: [],

    categories: [],

    cart: loadCart(),

    searchQuery: "",

    selectedCategory: "all",

    loading: false,

    error: null
};

function saveCart() {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(state.cart)
    );
}

export function addToCart(product) {

    const existingItem =
        state.cart.find(
            item => item.id === product.id
        );

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        state.cart.push({

            id: product.id,

            title: product.title,

            price: product.price,

            thumbnail: product.thumbnail,

            quantity: 1
        });
    }

    saveCart();
}

export function removeFromCart(id) {

    state.cart =
        state.cart.filter(
            item => item.id !== id
        );

    saveCart();
}

export function updateQuantity(id, quantity) {

    const item =
        state.cart.find(
            item => item.id === id
        );

    if (!item) {
        return;
    }

    if (quantity <= 0) {

        removeFromCart(id);

        return;
    }

    item.quantity = quantity;

    saveCart();
}

export function getCartCount() {

    return state.cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );
}

export function getCartTotal() {

    return state.cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );
}
