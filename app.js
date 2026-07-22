/* =========================================================
   NEXORA — MAIN APPLICATION MODULE
   File: js/app.js

   Responsibilities:
   - Connect all JavaScript modules
   - Initialize complete application
   - Manage wishlist
   - Open product quick-view
   - Display toast notifications
   - Handle newsletter form
   - Manage application-level events
========================================================= */


/* =========================================================
   1. IMPORT APPLICATION MODULES
========================================================= */

import {

    products,

    getProductById,

    createProductCard,

    renderQuickView,

    initializeProducts

} from "./products.js";


import {

    initializeSearch

} from "./search.js";


import {

    initializeCart

} from "./cart.js";


import {

    initializeCheckout

} from "./checkout.js";


import {

    initializeAnimations

} from "./animations.js";


import {

    initializeModelViewer

} from "./model-viewer.js";


/* =========================================================
   2. APPLICATION CONFIGURATION
========================================================= */

const WISHLIST_STORAGE_KEY =
    "nexoraWishlist";


const FEATURED_PRODUCT_ID = 1;


/* =========================================================
   3. APPLICATION STATE
========================================================= */

let wishlist = [];

let applicationInitialized = false;


/* =========================================================
   4. DOM ELEMENT REFERENCES
========================================================= */

let wishlistCountElement = null;

let wishlistHeaderButton = null;

let heroWishlistButton = null;

let notificationToastElement = null;

let toastTitleElement = null;

let toastMessageElement = null;

let toastIconElement = null;

let toastIconWrapper = null;

let newsletterForm = null;

let newsletterEmailInput = null;

let newsletterMessage = null;

let quickViewModalElement = null;


/* =========================================================
   5. SAFE HTML ESCAPE
========================================================= */

function escapeHTML(value) {

    return String(value ?? "")

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#039;");
}


/* =========================================================
   6. SAFE LOCAL STORAGE GET
========================================================= */

function getStorageItem(key) {

    try {

        return window.localStorage.getItem(key);

    } catch (error) {

        console.warn(

            "NEXORA App: LocalStorage is unavailable.",

            error

        );

        return null;
    }
}


/* =========================================================
   7. SAFE LOCAL STORAGE SET
========================================================= */

function setStorageItem(key, value) {

    try {

        window.localStorage.setItem(

            key,

            value

        );

        return true;

    } catch (error) {

        console.warn(

            "NEXORA App: Data could not be saved.",

            error

        );

        return false;
    }
}


/* =========================================================
   8. TOAST CONFIGURATION
========================================================= */

function getToastConfiguration(type) {

    switch (type) {

        case "error":

            return {

                icon: "bi-exclamation-triangle",

                wrapperClass: "error"

            };


        case "warning":

            return {

                icon: "bi-exclamation-circle",

                wrapperClass: "error"

            };


        case "info":

            return {

                icon: "bi-info-circle",

                wrapperClass: ""

            };


        case "success":
        default:

            return {

                icon: "bi-check2",

                wrapperClass: ""

            };
    }
}


/* =========================================================
   9. DISPLAY TOAST NOTIFICATION
========================================================= */

export function showNotification({

    title = "NEXORA",

    message = "Action completed successfully.",

    type = "success"

} = {}) {

    if (

        !notificationToastElement ||

        !toastTitleElement ||

        !toastMessageElement

    ) {

        console.log(

            `${title}: ${message}`

        );

        return;
    }


    const toastConfiguration =
        getToastConfiguration(type);


    toastTitleElement.textContent =
        String(title);


    toastMessageElement.textContent =
        String(message);


    if (toastIconElement) {

        toastIconElement.className =

            `bi ${toastConfiguration.icon}`;
    }


    if (toastIconWrapper) {

        toastIconWrapper.classList.toggle(

            "error",

            toastConfiguration.wrapperClass ===
                "error"

        );
    }


    if (!window.bootstrap?.Toast) {

        return;
    }


    const toastInstance =

        window.bootstrap.Toast
            .getOrCreateInstance(

                notificationToastElement,

                {

                    delay: 3200,

                    autohide: true

                }

            );


    toastInstance.show();
}


/* =========================================================
   10. CUSTOM NOTIFICATION EVENT
========================================================= */

function handleNotificationEvent(event) {

    const notificationData =
        event.detail || {};


    showNotification({

        title:
            notificationData.title ||
            "NEXORA",

        message:
            notificationData.message ||
            "Action completed successfully.",

        type:
            notificationData.type ||
            "success"

    });
}


/* =========================================================
   11. NORMALIZE WISHLIST ID
========================================================= */

function normalizeWishlistId(value) {

    const numericId = Number(value);


    if (

        !Number.isInteger(numericId) ||

        !getProductById(numericId)

    ) {

        return null;
    }


    return numericId;
}


/* =========================================================
   12. LOAD WISHLIST
========================================================= */

function loadWishlist() {

    const savedWishlist =
        getStorageItem(
            WISHLIST_STORAGE_KEY
        );


    if (!savedWishlist) {

        wishlist = [];

        return;
    }


    try {

        const parsedWishlist =
            JSON.parse(savedWishlist);


        if (!Array.isArray(parsedWishlist)) {

            wishlist = [];

            return;
        }


        wishlist = [

            ...new Set(

                parsedWishlist

                    .map(normalizeWishlistId)

                    .filter(Boolean)

            )

        ];

    } catch (error) {

        console.warn(

            "NEXORA App: Wishlist data was invalid.",

            error

        );


        wishlist = [];
    }
}


/* =========================================================
   13. SAVE WISHLIST
========================================================= */

function saveWishlist() {

    setStorageItem(

        WISHLIST_STORAGE_KEY,

        JSON.stringify(wishlist)

    );
}


/* =========================================================
   14. CHECK WISHLIST PRODUCT
========================================================= */

export function isProductInWishlist(productId) {

    const numericProductId =
        Number(productId);


    return wishlist.includes(
        numericProductId
    );
}


/* =========================================================
   15. UPDATE WISHLIST COUNTER
========================================================= */

function updateWishlistCounter() {

    if (!wishlistCountElement) {

        return;
    }


    wishlistCountElement.textContent =
        String(wishlist.length);


    wishlistCountElement.setAttribute(

        "aria-label",

        `${wishlist.length} products in wishlist`

    );
}


/* =========================================================
   16. UPDATE ONE WISHLIST BUTTON
========================================================= */

function updateWishlistButton(button) {

    const productId =
        Number(button.dataset.productId);


    if (!productId) {

        return;
    }


    const product =
        getProductById(productId);


    const isSaved =
        isProductInWishlist(productId);


    button.classList.toggle(

        "active",

        isSaved

    );


    button.setAttribute(

        "aria-pressed",

        String(isSaved)

    );


    button.setAttribute(

        "aria-label",

        isSaved

            ? `Remove ${product?.name || "product"} from wishlist`

            : `Add ${product?.name || "product"} to wishlist`

    );


    button.setAttribute(

        "title",

        isSaved

            ? "Remove from wishlist"

            : "Add to wishlist"

    );


    const icon =
        button.querySelector("i");


    if (icon) {

        icon.className =

            isSaved

                ? "bi bi-heart-fill"

                : "bi bi-heart";
    }


    const textNodes = [

        ...button.childNodes

    ].filter(

        (node) =>
            node.nodeType ===
            Node.TEXT_NODE

    );


    if (

        button.closest(
            ".quick-view-actions"
        )

    ) {

        textNodes.forEach((node) => {

            if (node.textContent.trim()) {

                node.textContent =

                    isSaved

                        ? " Remove"

                        : " Wishlist";
            }

        });
    }
}


/* =========================================================
   17. UPDATE ALL WISHLIST BUTTONS
========================================================= */

function updateAllWishlistButtons() {

    document

        .querySelectorAll(

            '[data-action="toggle-wishlist"]'

        )

        .forEach(updateWishlistButton);


    if (heroWishlistButton) {

        const isFeaturedSaved =
            isProductInWishlist(
                FEATURED_PRODUCT_ID
            );


        heroWishlistButton.classList.toggle(

            "active",

            isFeaturedSaved

        );


        heroWishlistButton.setAttribute(

            "aria-pressed",

            String(isFeaturedSaved)

        );


        heroWishlistButton.setAttribute(

            "aria-label",

            isFeaturedSaved

                ? "Remove featured product from wishlist"

                : "Add featured product to wishlist"

        );


        const heroHeartIcon =
            heroWishlistButton.querySelector(
                "i"
            );


        if (heroHeartIcon) {

            heroHeartIcon.className =

                isFeaturedSaved

                    ? "bi bi-heart-fill"

                    : "bi bi-heart";
        }
    }
}


/* =========================================================
   18. UPDATE COMPLETE WISHLIST UI
========================================================= */

function updateWishlistUI() {

    updateWishlistCounter();

    updateAllWishlistButtons();
}


/* =========================================================
   19. TOGGLE WISHLIST PRODUCT
========================================================= */

export function toggleWishlist(productId) {

    const numericProductId =
        normalizeWishlistId(productId);


    if (!numericProductId) {

        showNotification({

            title: "Product unavailable",

            message:
                "This product could not be added to your wishlist.",

            type: "error"

        });


        return false;
    }


    const product =
        getProductById(numericProductId);


    const existingIndex =
        wishlist.indexOf(numericProductId);


    let productWasAdded = false;


    if (existingIndex >= 0) {

        wishlist.splice(existingIndex, 1);

    } else {

        wishlist.push(numericProductId);

        productWasAdded = true;
    }


    saveWishlist();

    updateWishlistUI();


    showNotification({

        title: productWasAdded

            ? "Saved to wishlist"

            : "Removed from wishlist",

        message: productWasAdded

            ? `${product.name} has been saved to your wishlist.`

            : `${product.name} has been removed from your wishlist.`,

        type: "success"

    });


    if (isWishlistModalOpen()) {

        renderWishlistModal();
    }


    document.dispatchEvent(

        new CustomEvent(
            "nexora:wishlist-updated",
            {

                detail: {

                    wishlist: [...wishlist],

                    count: wishlist.length

                }

            }

        )

    );


    return true;
}


/* =========================================================
   20. CREATE WISHLIST MODAL
========================================================= */

function createWishlistModal() {

    const existingModal =
        document.getElementById(
            "wishlistModal"
        );


    if (existingModal) {

        return existingModal;
    }


    const wishlistModal =
        document.createElement("div");


    wishlistModal.className =
        "modal fade";


    wishlistModal.id =
        "wishlistModal";


    wishlistModal.tabIndex = -1;


    wishlistModal.setAttribute(

        "aria-labelledby",

        "wishlistModalLabel"

    );


    wishlistModal.setAttribute(

        "aria-hidden",

        "true"

    );


    wishlistModal.innerHTML = `

        <div
            class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">

            <div class="modal-content nexora-modal">

                <div
                    class="modal-header"
                    style="position: static; padding: 22px 26px; border-bottom: 1px solid var(--border);">

                    <div>

                        <span class="cart-small-label">
                            Saved collection
                        </span>

                        <h2
                            class="modal-title"
                            id="wishlistModalLabel"
                            style="font-size: 24px; font-weight: 900;">

                            Your wishlist

                        </h2>

                    </div>

                    <button
                        class="btn-close"
                        type="button"
                        data-bs-dismiss="modal"
                        aria-label="Close wishlist">
                    </button>

                </div>

                <div
                    class="modal-body"
                    style="padding: 26px;">

                    <div id="wishlistModalContent"></div>

                </div>

            </div>

        </div>
    `;


    document.body.appendChild(
        wishlistModal
    );


    return wishlistModal;
}


/* =========================================================
   21. WISHLIST MODAL OPEN STATE
========================================================= */

function isWishlistModalOpen() {

    const wishlistModal =
        document.getElementById(
            "wishlistModal"
        );


    return Boolean(

        wishlistModal?.classList.contains(
            "show"
        )

    );
}


/* =========================================================
   22. EMPTY WISHLIST MARKUP
========================================================= */

function createEmptyWishlistMarkup() {

    return `

        <div
            class="empty-products-state"
            style="padding: 50px 20px;">

            <div class="empty-state-icon">

                <i class="bi bi-heart"></i>

            </div>

            <h3>
                Your wishlist is empty
            </h3>

            <p>

                Save your favourite products and
                they will appear here.

            </p>

            <button
                class="btn nexora-btn-primary"
                type="button"
                data-bs-dismiss="modal">

                Explore products

            </button>

        </div>
    `;
}


/* =========================================================
   23. RENDER WISHLIST MODAL
========================================================= */

function renderWishlistModal() {

    const wishlistModal =
        createWishlistModal();


    const wishlistContent =
        wishlistModal.querySelector(
            "#wishlistModalContent"
        );


    if (!wishlistContent) {

        return;
    }


    const wishlistProducts =
        wishlist

            .map((productId) =>
                getProductById(productId)
            )

            .filter(Boolean);


    if (wishlistProducts.length === 0) {

        wishlistContent.innerHTML =
            createEmptyWishlistMarkup();


        return;
    }


    wishlistContent.innerHTML = `

        <div class="row g-4">

            ${wishlistProducts

                .map(

                    (product, index) =>
                        createProductCard(
                            product,
                            index
                        )

                )

                .join("")}

        </div>
    `;


    wishlistContent

        .querySelectorAll(
            ".reveal-element"
        )

        .forEach((element) => {

            element.classList.add(
                "visible"
            );

        });


    updateAllWishlistButtons();
}


/* =========================================================
   24. OPEN WISHLIST MODAL
========================================================= */

function openWishlistModal() {

    renderWishlistModal();


    const wishlistModal =
        document.getElementById(
            "wishlistModal"
        );


    if (

        !wishlistModal ||

        !window.bootstrap?.Modal

    ) {

        return;
    }


    const wishlistModalInstance =

        window.bootstrap.Modal
            .getOrCreateInstance(

                wishlistModal

            );


    wishlistModalInstance.show();
}


/* =========================================================
   25. OPEN QUICK VIEW
========================================================= */

function openQuickView(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        showNotification({

            title: "Product unavailable",

            message:
                "Product details could not be loaded.",

            type: "error"

        });


        return;
    }


    const quickViewRendered =
        renderQuickView(product.id);


    if (!quickViewRendered) {

        return;
    }


    updateAllWishlistButtons();


    if (

        !quickViewModalElement ||

        !window.bootstrap?.Modal

    ) {

        return;
    }


    const quickViewModalInstance =

        window.bootstrap.Modal
            .getOrCreateInstance(

                quickViewModalElement

            );


    quickViewModalInstance.show();
}


/* =========================================================
   26. GLOBAL PRODUCT ACTION HANDLER
========================================================= */

function handleProductAction(event) {

    const actionButton =
        event.target.closest(
            "[data-action]"
        );


    if (!actionButton) {

        return;
    }


    const action =
        actionButton.dataset.action;


    const productId =
        actionButton.dataset.productId;


    if (action === "quick-view") {

        event.preventDefault();

        openQuickView(productId);

        return;
    }


    if (action === "toggle-wishlist") {

        event.preventDefault();

        toggleWishlist(productId);
    }
}


/* =========================================================
   27. HERO WISHLIST HANDLER
========================================================= */

function handleHeroWishlist() {

    toggleWishlist(
        FEATURED_PRODUCT_ID
    );
}


/* =========================================================
   28. HEADER WISHLIST HANDLER
========================================================= */

function handleHeaderWishlist() {

    openWishlistModal();
}


/* =========================================================
   29. EMAIL VALIDATION
========================================================= */

function isValidEmail(emailAddress) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


    return emailPattern.test(

        String(emailAddress)
            .trim()

    );
}


/* =========================================================
   30. NEWSLETTER MESSAGE
========================================================= */

function displayNewsletterMessage(

    message,

    type

) {

    if (!newsletterMessage) {

        return;
    }


    newsletterMessage.textContent =
        message;


    newsletterMessage.classList.remove(

        "success",

        "error"

    );


    if (type) {

        newsletterMessage.classList.add(
            type
        );
    }
}


/* =========================================================
   31. NEWSLETTER SUBMISSION
========================================================= */

function handleNewsletterSubmission(event) {

    event.preventDefault();


    if (!newsletterEmailInput) {

        return;
    }


    const emailAddress =
        newsletterEmailInput.value.trim();


    if (!isValidEmail(emailAddress)) {

        newsletterEmailInput.classList.add(
            "is-invalid"
        );


        newsletterEmailInput.classList.remove(
            "is-valid"
        );


        displayNewsletterMessage(

            "Please enter a valid email address.",

            "error"

        );


        newsletterEmailInput.focus();


        return;
    }


    newsletterEmailInput.classList.remove(
        "is-invalid"
    );


    newsletterEmailInput.classList.add(
        "is-valid"
    );


    displayNewsletterMessage(

        "Thank you! You are now subscribed to NEXORA updates.",

        "success"

    );


    showNotification({

        title: "Subscription confirmed",

        message:
            "You will now receive NEXORA product updates.",

        type: "success"

    });


    window.setTimeout(() => {

        newsletterForm?.reset();


        newsletterEmailInput.classList.remove(
            "is-valid"
        );

    }, 1000);
}


/* =========================================================
   32. NEWSLETTER INPUT HANDLER
========================================================= */

function handleNewsletterInput() {

    newsletterEmailInput?.classList.remove(

        "is-valid",

        "is-invalid"

    );


    displayNewsletterMessage("", "");
}


/* =========================================================
   33. PRODUCTS RENDERED HANDLER
========================================================= */

function handleProductsRendered() {

    window.requestAnimationFrame(() => {

        updateAllWishlistButtons();

    });
}


/* =========================================================
   34. WISHLIST STORAGE SYNCHRONIZATION
========================================================= */

function handleStorageChange(event) {

    if (

        event.key !==
        WISHLIST_STORAGE_KEY

    ) {

        return;
    }


    loadWishlist();

    updateWishlistUI();


    if (isWishlistModalOpen()) {

        renderWishlistModal();
    }
}


/* =========================================================
   35. GLOBAL ERROR HANDLER
========================================================= */

function handleApplicationError(event) {

    console.error(

        "NEXORA Application Error:",

        event.error || event.message

    );
}


/* =========================================================
   36. UNHANDLED PROMISE ERROR
========================================================= */

function handleUnhandledPromise(event) {

    console.error(

        "NEXORA Promise Error:",

        event.reason

    );
}


/* =========================================================
   37. GET APPLICATION ELEMENTS
========================================================= */

function getApplicationElements() {

    wishlistCountElement =
        document.getElementById(
            "wishlistCount"
        );


    wishlistHeaderButton =
        document.getElementById(
            "wishlistButton"
        );


    heroWishlistButton =
        document.querySelector(
            ".hero-heart-btn"
        );


    notificationToastElement =
        document.getElementById(
            "notificationToast"
        );


    toastTitleElement =
        document.getElementById(
            "toastTitle"
        );


    toastMessageElement =
        document.getElementById(
            "toastMessage"
        );


    toastIconElement =
        document.getElementById(
            "toastIcon"
        );


    toastIconWrapper =
        toastIconElement?.closest(
            ".toast-icon"
        ) || null;


    newsletterForm =
        document.getElementById(
            "newsletterForm"
        );


    newsletterEmailInput =
        document.getElementById(
            "newsletterEmail"
        );


    newsletterMessage =
        document.getElementById(
            "newsletterMessage"
        );


    quickViewModalElement =
        document.getElementById(
            "quickViewModal"
        );
}


/* =========================================================
   38. ATTACH APPLICATION EVENTS
========================================================= */

function attachApplicationEvents() {

    document.addEventListener(

        "nexora:notify",

        handleNotificationEvent

    );


    document.addEventListener(

        "nexora:products-rendered",

        handleProductsRendered

    );


    document.addEventListener(

        "click",

        handleProductAction

    );


    wishlistHeaderButton?.addEventListener(

        "click",

        handleHeaderWishlist

    );


    heroWishlistButton?.addEventListener(

        "click",

        handleHeroWishlist

    );


    newsletterForm?.addEventListener(

        "submit",

        handleNewsletterSubmission

    );


    newsletterEmailInput?.addEventListener(

        "input",

        handleNewsletterInput

    );


    window.addEventListener(

        "storage",

        handleStorageChange

    );


    window.addEventListener(

        "error",

        handleApplicationError

    );


    window.addEventListener(

        "unhandledrejection",

        handleUnhandledPromise

    );
}


/* =========================================================
   39. INITIALIZE ALL MODULES
========================================================= */

function initializeApplicationModules() {

    /*
       UI and theme initialize first so page
       styles and loader work immediately.
    */

    initializeAnimations();


    /*
       Product rendering and search system.
    */

    initializeProducts();

    initializeSearch();


    /*
       Cart must initialize before checkout,
       because checkout reads current cart data.
    */

    initializeCart();

    initializeCheckout();


    /*
       3D viewer initializes last and loads
       only when its section enters the viewport.
    */

    initializeModelViewer();
}


/* =========================================================
   40. INITIALIZE NEXORA APPLICATION
========================================================= */

function initializeApplication() {

    if (applicationInitialized) {

        return;
    }


    applicationInitialized = true;


    getApplicationElements();

    loadWishlist();

    attachApplicationEvents();

    updateWishlistUI();

    initializeApplicationModules();


    document.documentElement.classList.add(

        "nexora-ready"

    );


    document.dispatchEvent(

        new CustomEvent(
            "nexora:app-ready",
            {

                detail: {

                    productCount:
                        products.length,

                    wishlistCount:
                        wishlist.length

                }

            }

        )

    );


    console.log(

        `NEXORA initialized successfully with ${products.length} products.`

    );
}


/* =========================================================
   41. START APPLICATION
========================================================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeApplication,

        {

            once: true

        }

    );

} else {

    initializeApplication();
}