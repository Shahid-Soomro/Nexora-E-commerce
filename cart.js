/* =========================================================
   NEXORA — SHOPPING CART MODULE
   File: js/cart.js

   Responsibilities:
   - Add products to cart
   - Save cart in LocalStorage
   - Render Bootstrap offcanvas cart
   - Increase and decrease quantity
   - Remove products
   - Calculate subtotal, tax and total
   - Open multi-step checkout
========================================================= */


/* =========================================================
   1. IMPORT PRODUCT DATA
========================================================= */

import {

    getProductById,

    formatCurrency

} from "./products.js";


/* =========================================================
   2. CART CONFIGURATION
========================================================= */

const CART_STORAGE_KEY = "nexoraCart";

const CART_TAX_RATE = 0.08;

const MAX_PRODUCT_QUANTITY = 20;


/* =========================================================
   3. CART STATE
========================================================= */

let cart = [];


/* =========================================================
   4. DOM ELEMENT REFERENCES
========================================================= */

let cartItemsContainer = null;

let emptyCartState = null;

let cartSummary = null;

let cartSubtotalElement = null;

let cartTaxElement = null;

let cartTotalElement = null;

let desktopCartCount = null;

let mobileCartCount = null;

let clearCartButton = null;

let openCheckoutButton = null;

let addFeaturedToCartButton = null;


/* =========================================================
   5. NOTIFICATION EVENT
========================================================= */

function showNotification(

    title,

    message,

    type = "success"

) {

    document.dispatchEvent(

        new CustomEvent("nexora:notify", {

            detail: {

                title,

                message,

                type

            }

        })

    );
}


/* =========================================================
   6. SAFE NUMBER UTILITY
========================================================= */

function getSafeNumber(value, fallback = 0) {

    const numericValue = Number(value);

    return Number.isFinite(numericValue)
        ? numericValue
        : fallback;
}


/* =========================================================
   7. VALIDATE CART ITEM
========================================================= */

function normalizeCartItem(item) {

    if (!item || typeof item !== "object") {

        return null;
    }


    const productId = getSafeNumber(item.id);

    const product = getProductById(productId);


    if (!product) {

        return null;
    }


    const quantity = Math.max(

        1,

        Math.min(

            Math.floor(getSafeNumber(item.quantity, 1)),

            MAX_PRODUCT_QUANTITY

        )

    );


    return {

        id: productId,

        quantity

    };
}


/* =========================================================
   8. LOAD CART FROM LOCALSTORAGE
========================================================= */

function loadCartFromStorage() {

    try {

        const savedCart =
            window.localStorage.getItem(
                CART_STORAGE_KEY
            );


        if (!savedCart) {

            cart = [];

            return;
        }


        const parsedCart = JSON.parse(savedCart);


        if (!Array.isArray(parsedCart)) {

            cart = [];

            return;
        }


        cart = parsedCart

            .map(normalizeCartItem)

            .filter(Boolean);

    } catch (error) {

        console.error(

            "NEXORA Cart: Unable to load cart data.",

            error

        );


        cart = [];

    }
}


/* =========================================================
   9. SAVE CART TO LOCALSTORAGE
========================================================= */

function saveCartToStorage() {

    try {

        window.localStorage.setItem(

            CART_STORAGE_KEY,

            JSON.stringify(cart)

        );

    } catch (error) {

        console.error(

            "NEXORA Cart: Unable to save cart data.",

            error

        );


        showNotification(

            "Storage error",

            "Your cart could not be saved in this browser.",

            "error"

        );
    }
}


/* =========================================================
   10. GET CART ITEM COUNT
========================================================= */

export function getCartItemCount() {

    return cart.reduce(

        (totalQuantity, cartItem) => {

            return totalQuantity + cartItem.quantity;

        },

        0

    );
}


/* =========================================================
   11. GET CART SUBTOTAL
========================================================= */

export function getCartSubtotal() {

    return cart.reduce(

        (subtotal, cartItem) => {

            const product =
                getProductById(cartItem.id);


            if (!product) {

                return subtotal;
            }


            return (

                subtotal +

                product.price * cartItem.quantity

            );

        },

        0

    );
}


/* =========================================================
   12. GET CART TAX
========================================================= */

export function getCartTax() {

    return getCartSubtotal() * CART_TAX_RATE;
}


/* =========================================================
   13. GET CART TOTAL
========================================================= */

export function getCartTotal() {

    return getCartSubtotal() + getCartTax();
}


/* =========================================================
   14. GET COMPLETE CART STATE
========================================================= */

export function getCartState() {

    const items = cart

        .map((cartItem) => {

            const product =
                getProductById(cartItem.id);


            if (!product) {

                return null;
            }


            return {

                ...product,

                quantity: cartItem.quantity,

                lineTotal:
                    product.price * cartItem.quantity

            };

        })

        .filter(Boolean);


    return {

        items,

        itemCount: getCartItemCount(),

        subtotal: getCartSubtotal(),

        tax: getCartTax(),

        taxRate: CART_TAX_RATE,

        total: getCartTotal()

    };
}


/* =========================================================
   15. UPDATE CART COUNTERS
========================================================= */

function updateCartCounters() {

    const itemCount = getCartItemCount();


    if (desktopCartCount) {

        desktopCartCount.textContent =
            String(itemCount);


        desktopCartCount.setAttribute(

            "aria-label",

            `${itemCount} items in cart`

        );
    }


    if (mobileCartCount) {

        mobileCartCount.textContent =
            String(itemCount);


        mobileCartCount.setAttribute(

            "aria-label",

            `${itemCount} items in cart`

        );
    }
}


/* =========================================================
   16. CART ITEM HTML
========================================================= */

function createCartItemMarkup(cartItem) {

    const product =
        getProductById(cartItem.id);


    if (!product) {

        return "";
    }


    const lineTotal =
        product.price * cartItem.quantity;


    return `

        <article
            class="cart-item"
            data-cart-item
            data-product-id="${product.id}">


            <div class="cart-item-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    width="100"
                    height="100"
                    loading="lazy"
                    decoding="async">

            </div>


            <div class="cart-item-info">

                <h3>
                    ${product.name}
                </h3>


                <span class="cart-item-category">
                    ${product.categoryLabel}
                </span>


                <span class="cart-item-price">
                    ${formatCurrency(lineTotal)}
                </span>


                <div
                    class="cart-item-quantity"
                    aria-label="Quantity controls for ${product.name}">


                    <button
                        class="quantity-btn"
                        type="button"
                        data-cart-action="decrease"
                        data-product-id="${product.id}"
                        aria-label="Decrease quantity of ${product.name}">

                        <i class="bi bi-dash"></i>

                    </button>


                    <strong
                        aria-live="polite">

                        ${cartItem.quantity}

                    </strong>


                    <button
                        class="quantity-btn"
                        type="button"
                        data-cart-action="increase"
                        data-product-id="${product.id}"
                        aria-label="Increase quantity of ${product.name}">

                        <i class="bi bi-plus"></i>

                    </button>

                </div>

            </div>


            <button
                class="remove-cart-item"
                type="button"
                data-cart-action="remove"
                data-product-id="${product.id}"
                aria-label="Remove ${product.name} from cart"
                title="Remove item">

                <i class="bi bi-trash3"></i>

            </button>

        </article>
    `;
}


/* =========================================================
   17. UPDATE CART SUMMARY
========================================================= */

function updateCartSummary() {

    const subtotal = getCartSubtotal();

    const tax = getCartTax();

    const total = getCartTotal();


    if (cartSubtotalElement) {

        cartSubtotalElement.textContent =
            formatCurrency(subtotal);
    }


    if (cartTaxElement) {

        cartTaxElement.textContent =
            formatCurrency(tax);
    }


    if (cartTotalElement) {

        cartTotalElement.textContent =
            formatCurrency(total);
    }
}


/* =========================================================
   18. UPDATE EMPTY CART STATE
========================================================= */

function updateEmptyCartState() {

    const isCartEmpty = cart.length === 0;


    if (emptyCartState) {

        emptyCartState.hidden = !isCartEmpty;
    }


    if (cartItemsContainer) {

        cartItemsContainer.hidden = isCartEmpty;
    }


    if (cartSummary) {

        cartSummary.hidden = isCartEmpty;
    }
}


/* =========================================================
   19. DISPATCH CART UPDATED EVENT
========================================================= */

function dispatchCartUpdatedEvent() {

    document.dispatchEvent(

        new CustomEvent("nexora:cart-updated", {

            detail: getCartState()

        })

    );
}


/* =========================================================
   20. RENDER CART
========================================================= */

export function renderCart() {

    if (!cartItemsContainer) {

        return;
    }


    cartItemsContainer.innerHTML = cart

        .map(createCartItemMarkup)

        .join("");


    updateCartCounters();

    updateCartSummary();

    updateEmptyCartState();

    dispatchCartUpdatedEvent();
}


/* =========================================================
   21. COMPLETE CART UPDATE
========================================================= */

function commitCartUpdate() {

    saveCartToStorage();

    renderCart();
}


/* =========================================================
   22. ADD PRODUCT TO CART
========================================================= */

export function addToCart(

    productId,

    quantity = 1

) {

    const numericProductId =
        getSafeNumber(productId);


    const product =
        getProductById(numericProductId);


    if (!product) {

        showNotification(

            "Product unavailable",

            "This product could not be added to your cart.",

            "error"

        );


        return false;
    }


    const requestedQuantity = Math.max(

        1,

        Math.floor(
            getSafeNumber(quantity, 1)
        )

    );


    const existingCartItem = cart.find(

        (cartItem) =>
            cartItem.id === numericProductId

    );


    if (existingCartItem) {

        const newQuantity = Math.min(

            existingCartItem.quantity +
                requestedQuantity,

            MAX_PRODUCT_QUANTITY

        );


        if (

            existingCartItem.quantity ===
            MAX_PRODUCT_QUANTITY

        ) {

            showNotification(

                "Maximum quantity reached",

                `You can add up to ${MAX_PRODUCT_QUANTITY} units of one product.`,

                "error"

            );


            return false;
        }


        existingCartItem.quantity = newQuantity;

    } else {

        cart.push({

            id: numericProductId,

            quantity: Math.min(

                requestedQuantity,

                MAX_PRODUCT_QUANTITY

            )

        });
    }


    commitCartUpdate();


    showNotification(

        "Added to cart",

        `${product.name} has been added to your cart.`,

        "success"

    );


    return true;
}


/* =========================================================
   23. INCREASE PRODUCT QUANTITY
========================================================= */

export function increaseCartQuantity(productId) {

    const numericProductId =
        getSafeNumber(productId);


    const cartItem = cart.find(

        (item) =>
            item.id === numericProductId

    );


    if (!cartItem) {

        return false;
    }


    if (

        cartItem.quantity >=
        MAX_PRODUCT_QUANTITY

    ) {

        showNotification(

            "Maximum quantity reached",

            `The maximum quantity is ${MAX_PRODUCT_QUANTITY}.`,

            "error"

        );


        return false;
    }


    cartItem.quantity += 1;


    commitCartUpdate();


    return true;
}


/* =========================================================
   24. DECREASE PRODUCT QUANTITY
========================================================= */

export function decreaseCartQuantity(productId) {

    const numericProductId =
        getSafeNumber(productId);


    const cartItem = cart.find(

        (item) =>
            item.id === numericProductId

    );


    if (!cartItem) {

        return false;
    }


    if (cartItem.quantity <= 1) {

        return removeFromCart(numericProductId);
    }


    cartItem.quantity -= 1;


    commitCartUpdate();


    return true;
}


/* =========================================================
   25. REMOVE PRODUCT FROM CART
========================================================= */

export function removeFromCart(productId) {

    const numericProductId =
        getSafeNumber(productId);


    const product =
        getProductById(numericProductId);


    const previousLength = cart.length;


    cart = cart.filter(

        (cartItem) =>
            cartItem.id !== numericProductId

    );


    if (cart.length === previousLength) {

        return false;
    }


    commitCartUpdate();


    showNotification(

        "Removed from cart",

        product
            ? `${product.name} was removed from your cart.`
            : "The product was removed from your cart.",

        "success"

    );


    return true;
}


/* =========================================================
   26. CLEAR COMPLETE CART
========================================================= */

export function clearCart(

    showMessage = true

) {

    if (cart.length === 0) {

        return false;
    }


    cart = [];


    commitCartUpdate();


    if (showMessage) {

        showNotification(

            "Cart cleared",

            "All products were removed from your cart.",

            "success"

        );
    }


    return true;
}


/* =========================================================
   27. OPEN CART OFFCANVAS
========================================================= */

export function openCartOffcanvas() {

    const cartOffcanvasElement =
        document.getElementById(
            "cartOffcanvas"
        );


    if (

        !cartOffcanvasElement ||

        !window.bootstrap?.Offcanvas

    ) {

        return;
    }


    const offcanvasInstance =

        window.bootstrap.Offcanvas.getOrCreateInstance(

            cartOffcanvasElement

        );


    offcanvasInstance.show();
}


/* =========================================================
   28. CLOSE CART OFFCANVAS
========================================================= */

function closeCartOffcanvas() {

    const cartOffcanvasElement =
        document.getElementById(
            "cartOffcanvas"
        );


    if (

        !cartOffcanvasElement ||

        !window.bootstrap?.Offcanvas

    ) {

        return;
    }


    const offcanvasInstance =

        window.bootstrap.Offcanvas.getInstance(

            cartOffcanvasElement

        );


    offcanvasInstance?.hide();
}


/* =========================================================
   29. OPEN CHECKOUT MODAL
========================================================= */

function openCheckoutModal() {

    if (cart.length === 0) {

        showNotification(

            "Cart is empty",

            "Add at least one product before checkout.",

            "error"

        );


        return;
    }


    const checkoutModalElement =
        document.getElementById(
            "checkoutModal"
        );


    if (

        !checkoutModalElement ||

        !window.bootstrap?.Modal

    ) {

        console.warn(

            "NEXORA Cart: Checkout modal is unavailable."

        );


        return;
    }


    closeCartOffcanvas();


    window.setTimeout(() => {

        document.dispatchEvent(

            new CustomEvent(
                "nexora:checkout-requested",
                {

                    detail: getCartState()

                }
            )

        );


        const checkoutModalInstance =

            window.bootstrap.Modal.getOrCreateInstance(

                checkoutModalElement

            );


        checkoutModalInstance.show();

    }, 300);
}


/* =========================================================
   30. CART ACTION CLICK HANDLER
========================================================= */

function handleCartItemsClick(event) {

    const actionButton =
        event.target.closest(
            "[data-cart-action]"
        );


    if (!actionButton) {

        return;
    }


    const productId =
        actionButton.dataset.productId;


    const action =
        actionButton.dataset.cartAction;


    switch (action) {

        case "increase":

            increaseCartQuantity(productId);

            break;


        case "decrease":

            decreaseCartQuantity(productId);

            break;


        case "remove":

            removeFromCart(productId);

            break;


        default:

            console.warn(

                `NEXORA Cart: Unknown action "${action}".`

            );
    }
}


/* =========================================================
   31. GLOBAL PRODUCT ACTION HANDLER
========================================================= */

function handleGlobalProductAction(event) {

    const addToCartButton =
        event.target.closest(

            '[data-action="add-to-cart"]'

        );


    if (!addToCartButton) {

        return;
    }


    event.preventDefault();


    const productId =
        addToCartButton.dataset.productId;


    const productAdded =
        addToCart(productId);


    if (!productAdded) {

        return;
    }


    const originalMarkup =
        addToCartButton.innerHTML;


    addToCartButton.disabled = true;


    addToCartButton.innerHTML = `

        <i class="bi bi-check2"></i>

        ${
            addToCartButton.classList.contains(
                "add-cart-btn"
            )
                ? ""
                : "Added"
        }
    `;


    window.setTimeout(() => {

        addToCartButton.disabled = false;

        addToCartButton.innerHTML =
            originalMarkup;

    }, 900);
}


/* =========================================================
   32. FEATURED PRODUCT HANDLER
========================================================= */

function handleFeaturedProductAdd() {

    const featuredProductId = 1;


    const productAdded =
        addToCart(featuredProductId);


    if (!productAdded) {

        return;
    }


    const originalMarkup =
        addFeaturedToCartButton.innerHTML;


    addFeaturedToCartButton.disabled = true;


    addFeaturedToCartButton.innerHTML = `

        <i class="bi bi-check2"></i>

        Added to cart
    `;


    window.setTimeout(() => {

        addFeaturedToCartButton.disabled = false;

        addFeaturedToCartButton.innerHTML =
            originalMarkup;

    }, 1000);
}


/* =========================================================
   33. CLEAR CART HANDLER
========================================================= */

function handleClearCart() {

    if (cart.length === 0) {

        return;
    }


    const shouldClearCart =
        window.confirm(

            "Remove all products from your cart?"

        );


    if (!shouldClearCart) {

        return;
    }


    clearCart();
}


/* =========================================================
   34. STORAGE SYNCHRONIZATION
========================================================= */

function handleStorageChange(event) {

    if (

        event.key !== CART_STORAGE_KEY

    ) {

        return;
    }


    loadCartFromStorage();

    renderCart();
}


/* =========================================================
   35. ATTACH EVENT LISTENERS
========================================================= */

function attachCartEventListeners() {

    document.addEventListener(

        "click",

        handleGlobalProductAction

    );


    cartItemsContainer?.addEventListener(

        "click",

        handleCartItemsClick

    );


    clearCartButton?.addEventListener(

        "click",

        handleClearCart

    );


    openCheckoutButton?.addEventListener(

        "click",

        openCheckoutModal

    );


    addFeaturedToCartButton?.addEventListener(

        "click",

        handleFeaturedProductAdd

    );


    window.addEventListener(

        "storage",

        handleStorageChange

    );
}


/* =========================================================
   36. INITIALIZE CART MODULE
========================================================= */

export function initializeCart() {

    cartItemsContainer =
        document.getElementById(
            "cartItems"
        );


    emptyCartState =
        document.getElementById(
            "emptyCart"
        );


    cartSummary =
        document.getElementById(
            "cartSummary"
        );


    cartSubtotalElement =
        document.getElementById(
            "cartSubtotal"
        );


    cartTaxElement =
        document.getElementById(
            "cartTax"
        );


    cartTotalElement =
        document.getElementById(
            "cartTotal"
        );


    desktopCartCount =
        document.getElementById(
            "cartCount"
        );


    mobileCartCount =
        document.getElementById(
            "mobileCartCount"
        );


    clearCartButton =
        document.getElementById(
            "clearCartButton"
        );


    openCheckoutButton =
        document.getElementById(
            "openCheckoutButton"
        );


    addFeaturedToCartButton =
        document.getElementById(
            "addFeaturedToCart"
        );


    if (!cartItemsContainer) {

        console.warn(

            "NEXORA Cart: Cart container was not found."

        );


        return;
    }


    loadCartFromStorage();

    renderCart();

    attachCartEventListeners();
}