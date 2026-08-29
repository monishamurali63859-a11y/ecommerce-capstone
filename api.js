const API_URL = "https://dummyjson.com";

async function request(endpoint) {

    const response = await fetch(
        `${API_URL}${endpoint}`
    );

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status}`
        );
    }

    return await response.json();
}

export async function getProducts() {

    const data = await request(
        "/products?limit=100"
    );

    return data.products;
}

export async function getProduct(id) {

    return await request(
        `/products/${id}`
    );
}

export async function getCategories() {

    return await request(
        "/products/categories"
    );
}
