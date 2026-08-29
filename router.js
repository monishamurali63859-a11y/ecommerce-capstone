export function navigate(path) {

    history.pushState(
        {},
        "",
        path
    );

    window.dispatchEvent(
        new PopStateEvent("popstate")
    );
}

export function getRoute() {

    const path =
        window.location.pathname;

    if (path === "/") {

        return {
            name: "home"
        };
    }

    if (path === "/products") {

        return {
            name: "products"
        };
    }

    if (path === "/cart") {

        return {
            name: "cart"
        };
    }

    if (path.startsWith("/product/")) {

        return {
            name: "product",
            id: path.split("/")[2]
        };
    }

    return {
        name: "404"
    };
}

export function initializeRouter(render) {

    document.addEventListener(
        "click",
        event => {

            const link =
                event.target.closest(
                    "[data-link]"
                );

            if (!link) {
                return;
            }

            const url =
                new URL(
                    link.href,
                    window.location.origin
                );

            if (
                url.origin !==
                window.location.origin
            ) {
                return;
            }

            event.preventDefault();

            navigate(
                url.pathname
            );
        }
    );

    window.addEventListener(
        "popstate",
        render
    );
}
