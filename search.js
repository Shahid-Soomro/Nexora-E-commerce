/* =========================================================
   NEXORA — SEARCH AND FILTER MODULE
   File: js/search.js

   Responsibilities:
   - Instant product search
   - Category filtering
   - Product sorting
   - Search clear button
   - Reset filters
   - Keyboard support
========================================================= */


/* =========================================================
   1. IMPORT PRODUCT FUNCTIONS
========================================================= */

import {

    filterProducts,

    renderProducts

} from "./products.js";


/* =========================================================
   2. SEARCH STATE
========================================================= */

const searchState = {

    searchTerm: "",

    category: "all",

    sortValue: "featured"

};


/* =========================================================
   3. DOM ELEMENT REFERENCES
========================================================= */

let productSearchInput = null;

let clearSearchButton = null;

let categoryFilter = null;

let sortFilter = null;

let resetFiltersButton = null;

let emptyResetButton = null;


/* =========================================================
   4. DEBOUNCE UTILITY
========================================================= */

function debounce(callback, delay = 250) {

    let timeoutId = null;

    return function debouncedFunction(...argumentsList) {

        window.clearTimeout(timeoutId);

        timeoutId = window.setTimeout(() => {

            callback.apply(this, argumentsList);

        }, delay);
    };
}


/* =========================================================
   5. NORMALIZE SEARCH TEXT
========================================================= */

function normalizeSearchTerm(value) {

    return String(value || "")
        .trim()
        .replace(/\s+/g, " ");
}


/* =========================================================
   6. UPDATE CLEAR BUTTON
========================================================= */

function updateClearSearchButton() {

    if (!clearSearchButton || !productSearchInput) {

        return;
    }

    clearSearchButton.hidden =
        productSearchInput.value.trim().length === 0;
}


/* =========================================================
   7. UPDATE RESET BUTTON
========================================================= */

function updateResetButtonState() {

    if (!resetFiltersButton) {

        return;
    }

    const hasActiveFilters =

        searchState.searchTerm !== "" ||

        searchState.category !== "all" ||

        searchState.sortValue !== "featured";


    resetFiltersButton.disabled = !hasActiveFilters;

    resetFiltersButton.setAttribute(

        "aria-disabled",

        String(!hasActiveFilters)

    );
}


/* =========================================================
   8. APPLY SEARCH AND FILTERS
========================================================= */

function applyProductFilters() {

    const filteredProducts = filterProducts({

        searchTerm: searchState.searchTerm,

        category: searchState.category,

        sortValue: searchState.sortValue

    });


    renderProducts(filteredProducts, {

        searchTerm: searchState.searchTerm,

        category: searchState.category,

        sortValue: searchState.sortValue

    });


    updateClearSearchButton();

    updateResetButtonState();


    document.dispatchEvent(

        new CustomEvent("nexora:filters-updated", {

            detail: {

                ...searchState,

                resultCount: filteredProducts.length

            }

        })

    );
}


/* =========================================================
   9. SEARCH INPUT HANDLER
========================================================= */

function handleSearchInput(event) {

    searchState.searchTerm =
        normalizeSearchTerm(event.target.value);

    applyProductFilters();
}


/* =========================================================
   10. DEBOUNCED SEARCH
========================================================= */

const debouncedSearchHandler = debounce(

    handleSearchInput,

    220

);


/* =========================================================
   11. CATEGORY FILTER HANDLER
========================================================= */

function handleCategoryChange(event) {

    searchState.category =
        event.target.value || "all";

    applyProductFilters();
}


/* =========================================================
   12. SORT FILTER HANDLER
========================================================= */

function handleSortChange(event) {

    searchState.sortValue =
        event.target.value || "featured";

    applyProductFilters();
}


/* =========================================================
   13. CLEAR SEARCH
========================================================= */

function clearProductSearch() {

    if (!productSearchInput) {

        return;
    }

    productSearchInput.value = "";

    searchState.searchTerm = "";

    updateClearSearchButton();

    applyProductFilters();

    productSearchInput.focus();
}


/* =========================================================
   14. RESET ALL FILTERS
========================================================= */

export function resetProductFilters() {

    searchState.searchTerm = "";

    searchState.category = "all";

    searchState.sortValue = "featured";


    if (productSearchInput) {

        productSearchInput.value = "";
    }


    if (categoryFilter) {

        categoryFilter.value = "all";
    }


    if (sortFilter) {

        sortFilter.value = "featured";
    }


    applyProductFilters();


    if (productSearchInput) {

        productSearchInput.focus();
    }
}


/* =========================================================
   15. SEARCH KEYBOARD HANDLER
========================================================= */

function handleSearchKeyboard(event) {

    if (event.key === "Escape") {

        clearProductSearch();
    }
}


/* =========================================================
   16. PRODUCT SEARCH SHORTCUT
========================================================= */

function handleGlobalSearchShortcut(event) {

    const activeElement = document.activeElement;

    const isTypingElement =

        activeElement instanceof HTMLInputElement ||

        activeElement instanceof HTMLTextAreaElement ||

        activeElement instanceof HTMLSelectElement ||

        activeElement?.isContentEditable;


    if (isTypingElement) {

        return;
    }


    if (

        event.key === "/" &&

        !event.ctrlKey &&

        !event.metaKey &&

        !event.altKey

    ) {

        event.preventDefault();

        productSearchInput?.focus();
    }
}


/* =========================================================
   17. CLOSE MOBILE NAVIGATION
========================================================= */

function closeMobileNavigation() {

    const navbarElement =
        document.getElementById("mainNavbar");


    if (!navbarElement) {

        return;
    }


    if (

        navbarElement.classList.contains("show") &&

        window.bootstrap?.Collapse

    ) {

        const collapseInstance =

            window.bootstrap.Collapse.getOrCreateInstance(

                navbarElement,

                {

                    toggle: false

                }

            );


        collapseInstance.hide();
    }
}


/* =========================================================
   18. SCROLL TO PRODUCTS
========================================================= */

function scrollToProductsSection() {

    const productsSection =
        document.getElementById("products");


    if (!productsSection) {

        return;
    }


    productsSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });
}


/* =========================================================
   19. SEARCH FROM EXTERNAL MODULE
========================================================= */

export function setProductSearch(searchTerm = "") {

    const cleanSearchTerm =
        normalizeSearchTerm(searchTerm);


    searchState.searchTerm = cleanSearchTerm;


    if (productSearchInput) {

        productSearchInput.value = cleanSearchTerm;
    }


    applyProductFilters();

    scrollToProductsSection();
}


/* =========================================================
   20. SET CATEGORY FROM EXTERNAL MODULE
========================================================= */

export function setProductCategory(category = "all") {

    const validCategories = [

        "all",

        "audio",

        "wearables",

        "gaming",

        "workspace",

        "mobile",

        "lifestyle"

    ];


    const selectedCategory =

        validCategories.includes(category)

            ? category

            : "all";


    searchState.category = selectedCategory;


    if (categoryFilter) {

        categoryFilter.value = selectedCategory;
    }


    applyProductFilters();

    scrollToProductsSection();
}


/* =========================================================
   21. GET CURRENT SEARCH STATE
========================================================= */

export function getSearchState() {

    return {

        ...searchState

    };
}


/* =========================================================
   22. EVENT LISTENERS
========================================================= */

function attachSearchEventListeners() {

    productSearchInput?.addEventListener(

        "input",

        debouncedSearchHandler

    );


    productSearchInput?.addEventListener(

        "keydown",

        handleSearchKeyboard

    );


    clearSearchButton?.addEventListener(

        "click",

        clearProductSearch

    );


    categoryFilter?.addEventListener(

        "change",

        handleCategoryChange

    );


    sortFilter?.addEventListener(

        "change",

        handleSortChange

    );


    resetFiltersButton?.addEventListener(

        "click",

        resetProductFilters

    );


    emptyResetButton?.addEventListener(

        "click",

        resetProductFilters

    );


    document.addEventListener(

        "keydown",

        handleGlobalSearchShortcut

    );


    document
        .querySelectorAll("#mainNavbar .nav-link")
        .forEach((navigationLink) => {

            navigationLink.addEventListener(

                "click",

                closeMobileNavigation

            );

        });
}


/* =========================================================
   23. INITIALIZE SEARCH MODULE
========================================================= */

export function initializeSearch() {

    productSearchInput =
        document.getElementById("productSearch");


    clearSearchButton =
        document.getElementById("clearSearch");


    categoryFilter =
        document.getElementById("categoryFilter");


    sortFilter =
        document.getElementById("sortFilter");


    resetFiltersButton =
        document.getElementById("resetFilters");


    emptyResetButton =
        document.getElementById("emptyResetButton");


    if (

        !productSearchInput ||

        !categoryFilter ||

        !sortFilter

    ) {

        console.warn(

            "NEXORA Search: Required search elements were not found."

        );

        return;
    }


    searchState.searchTerm =
        normalizeSearchTerm(productSearchInput.value);


    searchState.category =
        categoryFilter.value || "all";


    searchState.sortValue =
        sortFilter.value || "featured";


    updateClearSearchButton();

    updateResetButtonState();

    attachSearchEventListeners();
}