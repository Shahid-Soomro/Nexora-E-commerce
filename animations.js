/* =========================================================
   NEXORA — ANIMATIONS AND UI MODULE
   File: js/animations.js

   Responsibilities:
   - Page loader
   - Scroll reveal animations
   - Sticky header state
   - Active navigation links
   - Back-to-top button
   - Dark and light theme
   - Announcement bar
   - Smooth anchor scrolling
   - Premium pointer micro-interactions
========================================================= */


/* =========================================================
   1. STORAGE KEYS
========================================================= */

const THEME_STORAGE_KEY = "nexoraTheme";

const ANNOUNCEMENT_STORAGE_KEY =
    "nexoraAnnouncementClosed";


/* =========================================================
   2. DOM REFERENCES
========================================================= */

let pageLoader = null;

let mainHeader = null;

let backToTopButton = null;

let themeToggleButton = null;

let themeIcon = null;

let announcementBar = null;

let announcementCloseButton = null;

let navigationLinks = [];

let observedSections = [];

let revealObserver = null;

let sectionObserver = null;


/* =========================================================
   3. USER MOTION PREFERENCE
========================================================= */

function prefersReducedMotion() {

    return window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;
}


/* =========================================================
   4. SAFE SESSION STORAGE
========================================================= */

function getSessionStorageItem(key) {

    try {

        return window.sessionStorage.getItem(key);

    } catch (error) {

        console.warn(

            "NEXORA UI: Session storage is unavailable.",

            error

        );

        return null;
    }
}


function setSessionStorageItem(key, value) {

    try {

        window.sessionStorage.setItem(

            key,

            value

        );

    } catch (error) {

        console.warn(

            "NEXORA UI: Session storage could not be updated.",

            error

        );
    }
}


/* =========================================================
   5. SAFE LOCAL STORAGE
========================================================= */

function getLocalStorageItem(key) {

    try {

        return window.localStorage.getItem(key);

    } catch (error) {

        console.warn(

            "NEXORA UI: Local storage is unavailable.",

            error

        );

        return null;
    }
}


function setLocalStorageItem(key, value) {

    try {

        window.localStorage.setItem(

            key,

            value

        );

    } catch (error) {

        console.warn(

            "NEXORA UI: Theme preference could not be saved.",

            error

        );
    }
}


/* =========================================================
   6. PAGE LOADER
========================================================= */

function hidePageLoader() {

    if (!pageLoader) {

        return;
    }


    pageLoader.classList.add("hidden");


    window.setTimeout(() => {

        pageLoader.setAttribute(

            "aria-hidden",

            "true"

        );

    }, 500);
}


function initializePageLoader() {

    if (!pageLoader) {

        return;
    }


    if (document.readyState === "complete") {

        window.setTimeout(

            hidePageLoader,

            250

        );

        return;
    }


    window.addEventListener(

        "load",

        () => {

            window.setTimeout(

                hidePageLoader,

                250

            );

        },

        {

            once: true

        }

    );


    /*
       Safety fallback:
       Loader will never remain stuck if an asset fails.
    */

    window.setTimeout(

        hidePageLoader,

        3000

    );
}


/* =========================================================
   7. REVEAL OBSERVER
========================================================= */

function revealElementImmediately(element) {

    element.classList.add("visible");
}


function observeRevealElement(element) {

    if (!element) {

        return;
    }


    if (

        prefersReducedMotion() ||

        !("IntersectionObserver" in window)

    ) {

        revealElementImmediately(element);

        return;
    }


    revealObserver?.observe(element);
}


function createRevealObserver() {

    if (

        prefersReducedMotion() ||

        !("IntersectionObserver" in window)

    ) {

        document

            .querySelectorAll(".reveal-element")

            .forEach(revealElementImmediately);


        return;
    }


    revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {

                    return;
                }


                entry.target.classList.add(

                    "visible"

                );


                observer.unobserve(

                    entry.target

                );

            });

        },

        {

            threshold: 0.12,

            rootMargin:
                "0px 0px -70px 0px"

        }

    );


    document

        .querySelectorAll(".reveal-element")

        .forEach(observeRevealElement);
}


/* =========================================================
   8. REFRESH DYNAMIC REVEAL ELEMENTS
========================================================= */

export function refreshRevealAnimations() {

    document

        .querySelectorAll(

            ".reveal-element:not(.visible)"

        )

        .forEach(observeRevealElement);
}


/* =========================================================
   9. HEADER SCROLL STATE
========================================================= */

function updateHeaderScrollState() {

    if (!mainHeader) {

        return;
    }


    mainHeader.classList.toggle(

        "scrolled",

        window.scrollY > 20

    );
}


/* =========================================================
   10. BACK TO TOP VISIBILITY
========================================================= */

function updateBackToTopVisibility() {

    if (!backToTopButton) {

        return;
    }


    const shouldShowButton =
        window.scrollY > 550;


    backToTopButton.classList.toggle(

        "show",

        shouldShowButton

    );


    backToTopButton.setAttribute(

        "aria-hidden",

        String(!shouldShowButton)

    );


    backToTopButton.tabIndex =
        shouldShowButton ? 0 : -1;
}


/* =========================================================
   11. BACK TO TOP ACTION
========================================================= */

function scrollBackToTop() {

    window.scrollTo({

        top: 0,

        behavior: prefersReducedMotion()

            ? "auto"

            : "smooth"

    });
}


/* =========================================================
   12. THROTTLE UTILITY
========================================================= */

function throttle(callback, delay = 100) {

    let waiting = false;


    return function throttledFunction(...args) {

        if (waiting) {

            return;
        }


        waiting = true;


        callback.apply(this, args);


        window.setTimeout(() => {

            waiting = false;

        }, delay);
    };
}


/* =========================================================
   13. SCROLL EVENT
========================================================= */

const handleWindowScroll = throttle(

    () => {

        updateHeaderScrollState();

        updateBackToTopVisibility();

    },

    60

);


/* =========================================================
   14. NAVIGATION SECTION LOOKUP
========================================================= */

function getNavigationSections() {

    const sectionIds = navigationLinks

        .map((link) => {

            const href =
                link.getAttribute("href");


            if (

                !href ||

                !href.startsWith("#") ||

                href === "#"

            ) {

                return null;
            }


            return href.slice(1);

        })

        .filter(Boolean);


    observedSections = sectionIds

        .map((sectionId) =>

            document.getElementById(sectionId)

        )

        .filter(Boolean);
}


/* =========================================================
   15. SET ACTIVE NAVIGATION LINK
========================================================= */

function setActiveNavigationLink(sectionId) {

    navigationLinks.forEach((link) => {

        const isActive =

            link.getAttribute("href") ===
            `#${sectionId}`;


        link.classList.toggle(

            "active",

            isActive

        );


        if (isActive) {

            link.setAttribute(

                "aria-current",

                "page"

            );

        } else {

            link.removeAttribute(

                "aria-current"

            );
        }

    });
}


/* =========================================================
   16. ACTIVE SECTION OBSERVER
========================================================= */

function initializeSectionObserver() {

    getNavigationSections();


    if (observedSections.length === 0) {

        return;
    }


    if (!("IntersectionObserver" in window)) {

        return;
    }


    sectionObserver = new IntersectionObserver(

        (entries) => {

            const visibleSections = entries

                .filter(

                    (entry) =>
                        entry.isIntersecting

                )

                .sort(

                    (firstEntry, secondEntry) =>

                        secondEntry.intersectionRatio -
                        firstEntry.intersectionRatio

                );


            if (visibleSections.length === 0) {

                return;
            }


            setActiveNavigationLink(

                visibleSections[0].target.id

            );

        },

        {

            rootMargin:
                "-25% 0px -58% 0px",

            threshold: [

                0.05,

                0.15,

                0.3,

                0.5

            ]

        }

    );


    observedSections.forEach((section) => {

        sectionObserver.observe(section);

    });
}


/* =========================================================
   17. SMOOTH ANCHOR SCROLLING
========================================================= */

function handleAnchorClick(event) {

    const anchor = event.target.closest(

        'a[href^="#"]'

    );


    if (!anchor) {

        return;
    }


    const targetId =
        anchor.getAttribute("href");


    if (

        !targetId ||

        targetId === "#"

    ) {

        event.preventDefault();

        return;
    }


    const targetElement =
        document.querySelector(targetId);


    if (!targetElement) {

        return;
    }


    event.preventDefault();


    targetElement.scrollIntoView({

        behavior: prefersReducedMotion()

            ? "auto"

            : "smooth",

        block: "start"

    });


    window.history.replaceState(

        null,

        "",

        targetId

    );


    closeMobileNavigation();
}


/* =========================================================
   18. CLOSE MOBILE NAVIGATION
========================================================= */

function closeMobileNavigation() {

    const navbarCollapse =
        document.getElementById(
            "mainNavbar"
        );


    if (

        !navbarCollapse ||

        !navbarCollapse.classList.contains(
            "show"
        ) ||

        !window.bootstrap?.Collapse

    ) {

        return;
    }


    const collapseInstance =

        window.bootstrap.Collapse
            .getOrCreateInstance(

                navbarCollapse,

                {

                    toggle: false

                }

            );


    collapseInstance.hide();
}


/* =========================================================
   19. GET SYSTEM THEME
========================================================= */

function getSystemTheme() {

    return window.matchMedia(

        "(prefers-color-scheme: light)"

    ).matches

        ? "light"

        : "dark";
}


/* =========================================================
   20. GET SAVED THEME
========================================================= */

function getInitialTheme() {

    const savedTheme =
        getLocalStorageItem(
            THEME_STORAGE_KEY
        );


    if (

        savedTheme === "light" ||

        savedTheme === "dark"

    ) {

        return savedTheme;
    }


    return getSystemTheme();
}


/* =========================================================
   21. UPDATE THEME ICON
========================================================= */

function updateThemeIcon(theme) {

    if (!themeIcon) {

        return;
    }


    themeIcon.className =

        theme === "dark"

            ? "bi bi-sun"

            : "bi bi-moon-stars";


    if (themeToggleButton) {

        const nextTheme =

            theme === "dark"

                ? "light"

                : "dark";


        themeToggleButton.setAttribute(

            "aria-label",

            `Switch to ${nextTheme} theme`

        );


        themeToggleButton.setAttribute(

            "title",

            `Switch to ${nextTheme} theme`

        );
    }
}


/* =========================================================
   22. APPLY THEME
========================================================= */

function applyTheme(

    theme,

    savePreference = true

) {

    const validTheme =

        theme === "light"

            ? "light"

            : "dark";


    document.documentElement.setAttribute(

        "data-theme",

        validTheme

    );


    updateThemeIcon(validTheme);


    if (savePreference) {

        setLocalStorageItem(

            THEME_STORAGE_KEY,

            validTheme

        );
    }


    document.dispatchEvent(

        new CustomEvent(

            "nexora:theme-changed",

            {

                detail: {

                    theme: validTheme

                }

            }

        )

    );
}


/* =========================================================
   23. TOGGLE THEME
========================================================= */

function toggleTheme() {

    const currentTheme =

        document.documentElement
            .getAttribute("data-theme") ||
        "dark";


    const nextTheme =

        currentTheme === "dark"

            ? "light"

            : "dark";


    applyTheme(nextTheme);
}


/* =========================================================
   24. INITIALIZE THEME
========================================================= */

function initializeTheme() {

    applyTheme(

        getInitialTheme(),

        false

    );


    themeToggleButton?.addEventListener(

        "click",

        toggleTheme

    );
}


/* =========================================================
   25. SYSTEM THEME CHANGE
========================================================= */

function handleSystemThemeChange(event) {

    const savedTheme =
        getLocalStorageItem(
            THEME_STORAGE_KEY
        );


    if (

        savedTheme === "light" ||

        savedTheme === "dark"

    ) {

        return;
    }


    applyTheme(

        event.matches
            ? "light"
            : "dark",

        false

    );
}


/* =========================================================
   26. ANNOUNCEMENT BAR
========================================================= */

function hideAnnouncementBar() {

    if (!announcementBar) {

        return;
    }


    announcementBar.style.height =

        `${announcementBar.offsetHeight}px`;


    announcementBar.style.overflow =
        "hidden";


    window.requestAnimationFrame(() => {

        announcementBar.style.transition =

            "height 300ms ease, opacity 300ms ease";


        announcementBar.style.height =
            "0px";


        announcementBar.style.opacity =
            "0";

    });


    window.setTimeout(() => {

        announcementBar.hidden = true;

    }, 320);


    setSessionStorageItem(

        ANNOUNCEMENT_STORAGE_KEY,

        "true"

    );
}


function initializeAnnouncementBar() {

    if (!announcementBar) {

        return;
    }


    const wasClosed =
        getSessionStorageItem(
            ANNOUNCEMENT_STORAGE_KEY
        ) === "true";


    if (wasClosed) {

        announcementBar.hidden = true;

        return;
    }


    announcementCloseButton?.addEventListener(

        "click",

        hideAnnouncementBar

    );
}


/* =========================================================
   27. POINTER TILT EFFECT
========================================================= */

function handleTiltPointerMove(event) {

    if (prefersReducedMotion()) {

        return;
    }


    const card = event.currentTarget;

    const cardBounds =
        card.getBoundingClientRect();


    const horizontalPosition =

        event.clientX -
        cardBounds.left;


    const verticalPosition =

        event.clientY -
        cardBounds.top;


    const horizontalRatio =

        horizontalPosition /
        cardBounds.width;


    const verticalRatio =

        verticalPosition /
        cardBounds.height;


    const rotateY =

        (horizontalRatio - 0.5) * 7;


    const rotateX =

        (0.5 - verticalRatio) * 7;


    card.style.transform = `

        perspective(1000px)

        rotateX(${rotateX}deg)

        rotateY(${rotateY}deg)

        translateY(-4px)
    `;
}


/* =========================================================
   28. RESET POINTER TILT
========================================================= */

function resetTiltEffect(event) {

    event.currentTarget.style.transform = "";
}


/* =========================================================
   29. ATTACH TILT EFFECT
========================================================= */

function attachTiltEffect(element) {

    if (

        !element ||

        element.dataset.tiltReady ===
            "true"

    ) {

        return;
    }


    if (

        !window.matchMedia(

            "(hover: hover) and (pointer: fine)"

        ).matches

    ) {

        return;
    }


    element.dataset.tiltReady = "true";


    element.addEventListener(

        "pointermove",

        handleTiltPointerMove

    );


    element.addEventListener(

        "pointerleave",

        resetTiltEffect

    );
}


/* =========================================================
   30. REFRESH POINTER EFFECTS
========================================================= */

export function refreshPointerEffects() {

    document

        .querySelectorAll(

            ".hero-product-card, .product-card"

        )

        .forEach(attachTiltEffect);
}


/* =========================================================
   31. CARD SHINE POSITION
========================================================= */

function handleCardPointerPosition(event) {

    const card =
        event.target.closest(
            ".product-card, .benefit-card"
        );


    if (!card) {

        return;
    }


    const bounds =
        card.getBoundingClientRect();


    const pointerX =
        event.clientX - bounds.left;


    const pointerY =
        event.clientY - bounds.top;


    card.style.setProperty(

        "--pointer-x",

        `${pointerX}px`

    );


    card.style.setProperty(

        "--pointer-y",

        `${pointerY}px`

    );
}


/* =========================================================
   32. CURRENT YEAR
========================================================= */

function updateCurrentYear() {

    const currentYearElement =
        document.getElementById(
            "currentYear"
        );


    if (currentYearElement) {

        currentYearElement.textContent =

            String(

                new Date().getFullYear()

            );
    }
}


/* =========================================================
   33. PRODUCT RENDER EVENT
========================================================= */

function handleProductsRendered() {

    window.requestAnimationFrame(() => {

        refreshRevealAnimations();

        refreshPointerEffects();

    });
}


/* =========================================================
   34. KEYBOARD NAVIGATION ENHANCEMENT
========================================================= */

function handleKeyboardNavigation(event) {

    if (

        event.key !== "Escape"

    ) {

        return;
    }


    const navbarCollapse =
        document.getElementById(
            "mainNavbar"
        );


    if (

        navbarCollapse?.classList
            .contains("show")

    ) {

        closeMobileNavigation();
    }
}


/* =========================================================
   35. ATTACH GLOBAL EVENTS
========================================================= */

function attachAnimationEvents() {

    window.addEventListener(

        "scroll",

        handleWindowScroll,

        {

            passive: true

        }

    );


    backToTopButton?.addEventListener(

        "click",

        scrollBackToTop

    );


    document.addEventListener(

        "click",

        handleAnchorClick

    );


    document.addEventListener(

        "pointermove",

        handleCardPointerPosition,

        {

            passive: true

        }

    );


    document.addEventListener(

        "keydown",

        handleKeyboardNavigation

    );


    document.addEventListener(

        "nexora:products-rendered",

        handleProductsRendered

    );


    window

        .matchMedia(

            "(prefers-color-scheme: light)"

        )

        .addEventListener(

            "change",

            handleSystemThemeChange

        );
}


/* =========================================================
   36. GET DOM ELEMENTS
========================================================= */

function getAnimationElements() {

    pageLoader =
        document.getElementById(
            "pageLoader"
        );


    mainHeader =
        document.getElementById(
            "mainHeader"
        );


    backToTopButton =
        document.getElementById(
            "backToTop"
        );


    themeToggleButton =
        document.getElementById(
            "themeToggle"
        );


    themeIcon =
        document.getElementById(
            "themeIcon"
        );


    announcementBar =
        document.querySelector(
            ".announcement-bar"
        );


    announcementCloseButton =
        document.getElementById(
            "announcementClose"
        );


    navigationLinks = [

        ...document.querySelectorAll(

            "#mainNavbar .nav-link"

        )

    ];
}


/* =========================================================
   37. INITIALIZE ANIMATIONS MODULE
========================================================= */

export function initializeAnimations() {

    getAnimationElements();


    initializeTheme();

    initializePageLoader();

    initializeAnnouncementBar();

    createRevealObserver();

    initializeSectionObserver();

    refreshPointerEffects();

    updateHeaderScrollState();

    updateBackToTopVisibility();

    updateCurrentYear();

    attachAnimationEvents();
}