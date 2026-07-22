/* =========================================================
   NEXORA — PRODUCTS MODULE
   File: js/products.js

   Responsibilities:
   - Product database
   - Product card rendering
   - Product lookup
   - Currency formatting
   - Quick-view content
========================================================= */


/* =========================================================
   1. PRODUCT DATABASE
========================================================= */

export const products = [

    /* =========================
       AUDIO PRODUCTS
    ========================== */

    {
        id: 1,
        name: "Nova X1 Headphones",
        category: "audio",
        categoryLabel: "Audio",
        price: 299,
        oldPrice: 349,
        rating: 4.9,
        reviews: 248,
        badge: "Hot",
        badgeClass: "hot",
        image: "assets/images/products/product-01.webp",
        description:
            "Premium wireless headphones with spatial audio, adaptive noise cancellation and 40-hour battery life.",
        features: [
            "Adaptive noise cancellation",
            "40-hour battery life",
            "Spatial audio technology",
            "Fast USB-C charging"
        ],
        keywords:
            "headphones wireless audio music noise cancellation bluetooth nova",
        featured: true,
        dateAdded: "2026-07-20"
    },

    {
        id: 2,
        name: "Pulse Mini Earbuds",
        category: "audio",
        categoryLabel: "Audio",
        price: 129,
        oldPrice: 149,
        rating: 4.7,
        reviews: 184,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-02.webp",
        description:
            "Compact wireless earbuds with crystal-clear calls, deep bass and an ultra-light charging case.",
        features: [
            "Active noise cancellation",
            "24-hour total battery",
            "Low-latency gaming mode",
            "IPX5 water resistance"
        ],
        keywords:
            "earbuds wireless bluetooth mini audio calls music pulse",
        featured: true,
        dateAdded: "2026-07-18"
    },

    {
        id: 3,
        name: "EchoSphere Speaker",
        category: "audio",
        categoryLabel: "Audio",
        price: 189,
        oldPrice: null,
        rating: 4.8,
        reviews: 136,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-03.webp",
        description:
            "A smart portable speaker delivering immersive 360-degree sound and rich room-filling bass.",
        features: [
            "360-degree sound",
            "Voice assistant support",
            "Multi-room audio",
            "18-hour battery"
        ],
        keywords:
            "speaker smart portable sound audio bass wireless echosphere",
        featured: false,
        dateAdded: "2026-06-28"
    },

    {
        id: 4,
        name: "StudioBeam Microphone",
        category: "audio",
        categoryLabel: "Audio",
        price: 219,
        oldPrice: 259,
        rating: 4.8,
        reviews: 92,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-04.webp",
        description:
            "Professional USB microphone designed for streaming, podcasting, gaming and studio recording.",
        features: [
            "Cardioid recording pattern",
            "Real-time monitoring",
            "USB-C connectivity",
            "Adjustable gain control"
        ],
        keywords:
            "microphone podcast streaming gaming studio recording usb",
        featured: false,
        dateAdded: "2026-06-16"
    },

    {
        id: 5,
        name: "WaveLink Soundbar",
        category: "audio",
        categoryLabel: "Audio",
        price: 349,
        oldPrice: 399,
        rating: 4.6,
        reviews: 109,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-05.webp",
        description:
            "Cinematic home soundbar with deep bass, clear dialogue and immersive virtual surround sound.",
        features: [
            "Virtual surround sound",
            "Wireless subwoofer support",
            "HDMI ARC connectivity",
            "Cinema and music modes"
        ],
        keywords:
            "soundbar television home cinema sound audio surround wavelink",
        featured: false,
        dateAdded: "2026-05-21"
    },


    /* =========================
       WEARABLE PRODUCTS
    ========================== */

    {
        id: 6,
        name: "Astra Pro Smartwatch",
        category: "wearables",
        categoryLabel: "Wearables",
        price: 279,
        oldPrice: 319,
        rating: 4.9,
        reviews: 301,
        badge: "Hot",
        badgeClass: "hot",
        image: "assets/images/products/product-06.webp",
        description:
            "Advanced smartwatch with health tracking, AMOLED display and intelligent activity coaching.",
        features: [
            "AMOLED always-on display",
            "Heart-rate monitoring",
            "Built-in GPS",
            "Seven-day battery life"
        ],
        keywords:
            "smartwatch watch wearable fitness health gps astra",
        featured: true,
        dateAdded: "2026-07-15"
    },

    {
        id: 7,
        name: "VitaFit Smart Ring",
        category: "wearables",
        categoryLabel: "Wearables",
        price: 199,
        oldPrice: null,
        rating: 4.7,
        reviews: 87,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-07.webp",
        description:
            "Minimal smart ring that tracks sleep, recovery, movement and wellness throughout the day.",
        features: [
            "Sleep and recovery tracking",
            "Water-resistant design",
            "Seven-day battery",
            "Lightweight titanium body"
        ],
        keywords:
            "smart ring wearable health sleep activity vitafit titanium",
        featured: true,
        dateAdded: "2026-07-19"
    },

    {
        id: 8,
        name: "MotionBand Elite",
        category: "wearables",
        categoryLabel: "Wearables",
        price: 99,
        oldPrice: 119,
        rating: 4.5,
        reviews: 174,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-08.webp",
        description:
            "Slim fitness band with continuous health monitoring and personalized daily activity goals.",
        features: [
            "24-hour heart-rate tracking",
            "Sleep monitoring",
            "Workout detection",
            "Ten-day battery life"
        ],
        keywords:
            "fitness band wearable health activity tracking motionband",
        featured: false,
        dateAdded: "2026-05-30"
    },

    {
        id: 9,
        name: "VisionAir Smart Glasses",
        category: "wearables",
        categoryLabel: "Wearables",
        price: 449,
        oldPrice: 499,
        rating: 4.6,
        reviews: 63,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-09.webp",
        description:
            "Lightweight smart glasses with open-ear audio, camera controls and intelligent notifications.",
        features: [
            "Open-ear directional audio",
            "Hands-free photo capture",
            "Voice assistant controls",
            "UV-protected lenses"
        ],
        keywords:
            "smart glasses wearable camera audio visionair premium",
        featured: false,
        dateAdded: "2026-06-30"
    },

    {
        id: 10,
        name: "CoreSense Chest Monitor",
        category: "wearables",
        categoryLabel: "Wearables",
        price: 149,
        oldPrice: null,
        rating: 4.8,
        reviews: 116,
        badge: "Athlete",
        badgeClass: "",
        image: "assets/images/products/product-10.webp",
        description:
            "High-accuracy heart-rate monitor created for athletes, runners and performance-focused training.",
        features: [
            "ECG-level heart monitoring",
            "Bluetooth and ANT+",
            "Water-resistant construction",
            "Replaceable battery"
        ],
        keywords:
            "heart monitor athlete sports wearable chest fitness coresense",
        featured: false,
        dateAdded: "2026-04-25"
    },


    /* =========================
       GAMING PRODUCTS
    ========================== */

    {
        id: 11,
        name: "Phantom GX Controller",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 119,
        oldPrice: 139,
        rating: 4.8,
        reviews: 225,
        badge: "Hot",
        badgeClass: "hot",
        image: "assets/images/products/product-11.webp",
        description:
            "Responsive wireless gaming controller with customizable triggers and precision haptic feedback.",
        features: [
            "Precision haptic feedback",
            "Customizable rear controls",
            "Low-latency wireless mode",
            "Multi-platform support"
        ],
        keywords:
            "gaming controller gamepad console pc phantom wireless",
        featured: true,
        dateAdded: "2026-07-12"
    },

    {
        id: 12,
        name: "Nebula Mechanical Keyboard",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 169,
        oldPrice: 199,
        rating: 4.9,
        reviews: 278,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-12.webp",
        description:
            "Premium mechanical keyboard with hot-swappable switches, RGB lighting and acoustic dampening.",
        features: [
            "Hot-swappable switches",
            "Per-key RGB lighting",
            "Wireless and wired modes",
            "Sound-dampening foam"
        ],
        keywords:
            "keyboard mechanical gaming rgb wireless nebula switches",
        featured: true,
        dateAdded: "2026-06-25"
    },

    {
        id: 13,
        name: "StrikePoint Gaming Mouse",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 89,
        oldPrice: 109,
        rating: 4.7,
        reviews: 198,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-13.webp",
        description:
            "Ultra-light gaming mouse featuring a high-precision sensor and customizable wireless performance.",
        features: [
            "26K optical sensor",
            "Ultra-lightweight body",
            "Programmable buttons",
            "70-hour battery life"
        ],
        keywords:
            "gaming mouse wireless rgb sensor lightweight strikepoint",
        featured: false,
        dateAdded: "2026-07-17"
    },

    {
        id: 14,
        name: "ArcVision Gaming Monitor",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 599,
        oldPrice: 679,
        rating: 4.8,
        reviews: 143,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-14.webp",
        description:
            "Fast curved gaming monitor with vivid QHD resolution and an ultra-smooth high-refresh display.",
        features: [
            "34-inch curved display",
            "165Hz refresh rate",
            "QHD resolution",
            "Adaptive sync support"
        ],
        keywords:
            "gaming monitor display curved qhd 165hz arcvision",
        featured: false,
        dateAdded: "2026-05-19"
    },

    {
        id: 15,
        name: "TitanCore Gaming Chair",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 329,
        oldPrice: 379,
        rating: 4.6,
        reviews: 121,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-15.webp",
        description:
            "Ergonomic gaming chair with adjustable lumbar support, breathable fabric and reclining comfort.",
        features: [
            "Adjustable lumbar support",
            "Four-dimensional armrests",
            "Reclining backrest",
            "Breathable performance fabric"
        ],
        keywords:
            "gaming chair ergonomic furniture seat titancore",
        featured: false,
        dateAdded: "2026-04-18"
    },


    /* =========================
       WORKSPACE PRODUCTS
    ========================== */

    {
        id: 16,
        name: "FlexDesk Pro",
        category: "workspace",
        categoryLabel: "Workspace",
        price: 749,
        oldPrice: 849,
        rating: 4.9,
        reviews: 167,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-16.webp",
        description:
            "Motorized standing desk with memory positions, cable management and a spacious premium surface.",
        features: [
            "Dual-motor height adjustment",
            "Four memory presets",
            "Integrated cable management",
            "Anti-collision system"
        ],
        keywords:
            "standing desk workspace office furniture adjustable flexdesk",
        featured: true,
        dateAdded: "2026-06-14"
    },

    {
        id: 17,
        name: "ErgoFlow Office Chair",
        category: "workspace",
        categoryLabel: "Workspace",
        price: 429,
        oldPrice: 499,
        rating: 4.8,
        reviews: 203,
        badge: "Hot",
        badgeClass: "hot",
        image: "assets/images/products/product-17.webp",
        description:
            "Adaptive ergonomic office chair engineered for all-day comfort, posture and focused productivity.",
        features: [
            "Dynamic lumbar support",
            "Breathable mesh design",
            "Adjustable headrest",
            "Multi-angle recline"
        ],
        keywords:
            "office chair ergonomic workspace furniture ergoflow posture",
        featured: true,
        dateAdded: "2026-07-10"
    },

    {
        id: 18,
        name: "HaloDesk Smart Lamp",
        category: "workspace",
        categoryLabel: "Workspace",
        price: 139,
        oldPrice: 159,
        rating: 4.7,
        reviews: 154,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-18.webp",
        description:
            "Smart desk lamp with adaptive brightness, wireless charging and customizable color temperature.",
        features: [
            "Adaptive ambient lighting",
            "Wireless phone charging",
            "Touch controls",
            "Adjustable color temperature"
        ],
        keywords:
            "desk lamp workspace light smart wireless charging halodesk",
        featured: false,
        dateAdded: "2026-07-16"
    },

    {
        id: 19,
        name: "DockSphere 12-in-1 Hub",
        category: "workspace",
        categoryLabel: "Workspace",
        price: 159,
        oldPrice: 189,
        rating: 4.6,
        reviews: 132,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-19.webp",
        description:
            "Versatile desktop hub with high-speed ports, display output and powerful laptop charging.",
        features: [
            "Twelve connectivity ports",
            "Dual-display support",
            "100W power delivery",
            "High-speed card reader"
        ],
        keywords:
            "usb hub docking station workspace laptop ports docksphere",
        featured: false,
        dateAdded: "2026-05-27"
    },

    {
        id: 20,
        name: "QuietType Keyboard",
        category: "workspace",
        categoryLabel: "Workspace",
        price: 109,
        oldPrice: null,
        rating: 4.5,
        reviews: 118,
        badge: "Office",
        badgeClass: "",
        image: "assets/images/products/product-20.webp",
        description:
            "Silent low-profile wireless keyboard designed for comfortable typing and distraction-free work.",
        features: [
            "Low-profile silent keys",
            "Multi-device switching",
            "Rechargeable battery",
            "Ergonomic key spacing"
        ],
        keywords:
            "keyboard office workspace silent wireless quiettype typing",
        featured: false,
        dateAdded: "2026-03-21"
    },


    /* =========================
       MOBILE PRODUCTS
    ========================== */

    {
        id: 21,
        name: "NexaPhone Ultra",
        category: "mobile",
        categoryLabel: "Mobile",
        price: 999,
        oldPrice: 1099,
        rating: 4.9,
        reviews: 327,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-21.webp",
        description:
            "Flagship smartphone with an intelligent camera system, vivid display and all-day performance.",
        features: [
            "6.8-inch OLED display",
            "AI-powered camera system",
            "All-day adaptive battery",
            "Fast wireless charging"
        ],
        keywords:
            "smartphone mobile phone camera oled nexaphone flagship",
        featured: true,
        dateAdded: "2026-07-21"
    },

    {
        id: 22,
        name: "MagVolt Power Bank",
        category: "mobile",
        categoryLabel: "Mobile",
        price: 79,
        oldPrice: 99,
        rating: 4.7,
        reviews: 241,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-22.webp",
        description:
            "Slim magnetic power bank providing fast wireless charging and convenient portable power.",
        features: [
            "Magnetic wireless charging",
            "10,000mAh capacity",
            "USB-C fast charging",
            "Digital battery indicator"
        ],
        keywords:
            "power bank charger battery mobile magnetic magvolt wireless",
        featured: true,
        dateAdded: "2026-06-22"
    },

    {
        id: 23,
        name: "OrbitFold Phone Stand",
        category: "mobile",
        categoryLabel: "Mobile",
        price: 49,
        oldPrice: null,
        rating: 4.5,
        reviews: 104,
        badge: "Popular",
        badgeClass: "",
        image: "assets/images/products/product-23.webp",
        description:
            "Portable aluminum phone stand with adjustable viewing angles and a compact folding design.",
        features: [
            "Adjustable viewing angle",
            "Foldable travel design",
            "Premium aluminum body",
            "Non-slip silicone base"
        ],
        keywords:
            "phone stand mobile holder aluminum foldable orbitfold",
        featured: false,
        dateAdded: "2026-04-30"
    },

    {
        id: 24,
        name: "SnapLens Mobile Kit",
        category: "mobile",
        categoryLabel: "Mobile",
        price: 119,
        oldPrice: 139,
        rating: 4.6,
        reviews: 96,
        badge: "Creator",
        badgeClass: "",
        image: "assets/images/products/product-24.webp",
        description:
            "Premium mobile photography kit featuring wide, macro and portrait lenses for creators.",
        features: [
            "Wide-angle lens",
            "Macro photography lens",
            "Portrait lens",
            "Protective travel case"
        ],
        keywords:
            "mobile camera lens photography creator snaplens phone",
        featured: false,
        dateAdded: "2026-05-14"
    },

    {
        id: 25,
        name: "VoltDock Charging Station",
        category: "mobile",
        categoryLabel: "Mobile",
        price: 149,
        oldPrice: 179,
        rating: 4.8,
        reviews: 187,
        badge: "Hot",
        badgeClass: "hot",
        image: "assets/images/products/product-25.webp",
        description:
            "Three-in-one wireless charging station for your phone, smartwatch and wireless earbuds.",
        features: [
            "Three-device charging",
            "Fast wireless output",
            "Foreign-object detection",
            "Compact desktop design"
        ],
        keywords:
            "charging station wireless mobile watch earbuds voltdock",
        featured: false,
        dateAdded: "2026-06-09"
    },


    /* =========================
       LIFESTYLE PRODUCTS
    ========================== */

    {
        id: 26,
        name: "UrbanX Smart Backpack",
        category: "lifestyle",
        categoryLabel: "Lifestyle",
        price: 189,
        oldPrice: 219,
        rating: 4.8,
        reviews: 174,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-26.webp",
        description:
            "Modern anti-theft backpack with device protection, USB charging and weather-resistant materials.",
        features: [
            "Padded laptop compartment",
            "Anti-theft construction",
            "Integrated USB charging port",
            "Water-resistant exterior"
        ],
        keywords:
            "backpack bag travel lifestyle laptop urbanx smart",
        featured: true,
        dateAdded: "2026-06-29"
    },

    {
        id: 27,
        name: "AeroStep Sneakers",
        category: "lifestyle",
        categoryLabel: "Lifestyle",
        price: 159,
        oldPrice: 189,
        rating: 4.7,
        reviews: 212,
        badge: "New",
        badgeClass: "new",
        image: "assets/images/products/product-27.webp",
        description:
            "Lightweight premium sneakers with responsive cushioning and breathable everyday comfort.",
        features: [
            "Responsive foam cushioning",
            "Breathable knit upper",
            "Flexible rubber outsole",
            "Lightweight construction"
        ],
        keywords:
            "shoes sneakers lifestyle fashion footwear aerostep",
        featured: true,
        dateAdded: "2026-07-14"
    },

    {
        id: 28,
        name: "ThermoSip Smart Bottle",
        category: "lifestyle",
        categoryLabel: "Lifestyle",
        price: 69,
        oldPrice: 79,
        rating: 4.6,
        reviews: 165,
        badge: "Sale",
        badgeClass: "sale",
        image: "assets/images/products/product-28.webp",
        description:
            "Insulated smart bottle with temperature display and hydration reminders for active lifestyles.",
        features: [
            "Temperature display",
            "Hydration reminders",
            "Vacuum insulation",
            "Leak-proof lid"
        ],
        keywords:
            "bottle water lifestyle temperature smart thermosip hydration",
        featured: false,
        dateAdded: "2026-05-08"
    },

    {
        id: 29,
        name: "LumaFrame Digital Display",
        category: "lifestyle",
        categoryLabel: "Lifestyle",
        price: 229,
        oldPrice: 269,
        rating: 4.7,
        reviews: 89,
        badge: "Premium",
        badgeClass: "",
        image: "assets/images/products/product-29.webp",
        description:
            "Elegant digital photo frame with cloud albums, automatic brightness and remote sharing.",
        features: [
            "High-resolution display",
            "Cloud album syncing",
            "Automatic brightness",
            "Remote family sharing"
        ],
        keywords:
            "digital frame photos home lifestyle display lumaframe",
        featured: false,
        dateAdded: "2026-04-15"
    },

    {
        id: 30,
        name: "BrewMate Smart Mug",
        category: "lifestyle",
        categoryLabel: "Lifestyle",
        price: 99,
        oldPrice: 119,
        rating: 4.5,
        reviews: 143,
        badge: "Popular",
        badgeClass: "",
        image: "assets/images/products/product-30.webp",
        description:
            "Temperature-controlled smart mug that keeps coffee and tea perfectly warm for longer.",
        features: [
            "Adjustable drink temperature",
            "Wireless charging coaster",
            "Automatic sleep mode",
            "App-based controls"
        ],
        keywords:
            "smart mug coffee tea lifestyle temperature brewmate",
        featured: false,
        dateAdded: "2026-03-29"
    }

];


/* =========================================================
   2. CURRENCY FORMATTER
========================================================= */

const currencyFormatter = new Intl.NumberFormat("en-US", {

    style: "currency",

    currency: "USD",

    minimumFractionDigits: 2,

    maximumFractionDigits: 2

});


export function formatCurrency(value) {

    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {

        return "$0.00";
    }

    return currencyFormatter.format(numericValue);
}


/* =========================================================
   3. PRODUCT LOOKUP FUNCTIONS
========================================================= */

export function getProductById(productId) {

    const numericId = Number(productId);

    return products.find((product) => product.id === numericId) || null;
}


export function getFeaturedProducts() {

    return products.filter((product) => product.featured);
}


export function getProductsByCategory(category) {

    if (!category || category === "all") {

        return [...products];
    }

    return products.filter(
        (product) => product.category === category
    );
}


/* =========================================================
   4. PRODUCT BADGE MARKUP
========================================================= */

function createBadgeMarkup(product) {

    if (!product.badge) {

        return "";
    }

    const badgeClass = product.badgeClass
        ? ` ${product.badgeClass}`
        : "";

    return `
        <span class="product-badge${badgeClass}">
            ${product.badge}
        </span>
    `;
}


/* =========================================================
   5. OLD PRICE MARKUP
========================================================= */

function createOldPriceMarkup(product) {

    if (!product.oldPrice) {

        return "";
    }

    return `
        <span class="product-old-price">
            ${formatCurrency(product.oldPrice)}
        </span>
    `;
}


/* =========================================================
   6. SINGLE PRODUCT CARD
========================================================= */

export function createProductCard(product, index = 0) {

    const imageLoading = index < 4 ? "eager" : "lazy";

    const imagePriority = index < 4 ? "high" : "auto";

    return `
        <div class="col-sm-6 col-lg-4 col-xl-3 reveal-element">

            <article
                class="product-card"
                data-product-card
                data-product-id="${product.id}"
                data-category="${product.category}">

                <div class="product-media">

                    ${createBadgeMarkup(product)}

                    <div class="product-actions">

                        <button
                            class="product-action-btn"
                            type="button"
                            data-action="quick-view"
                            data-product-id="${product.id}"
                            aria-label="Quick view ${product.name}"
                            title="Quick view">

                            <i class="bi bi-eye"></i>

                        </button>

                        <button
                            class="product-action-btn"
                            type="button"
                            data-action="toggle-wishlist"
                            data-product-id="${product.id}"
                            aria-label="Add ${product.name} to wishlist"
                            aria-pressed="false"
                            title="Add to wishlist">

                            <i class="bi bi-heart"></i>

                        </button>

                    </div>

                    <img
                        class="product-image"
                        src="${product.image}"
                        alt="${product.name}"
                        width="420"
                        height="420"
                        loading="${imageLoading}"
                        fetchpriority="${imagePriority}"
                        decoding="async">

                </div>

                <div class="product-content">

                    <div class="product-topline">

                        <span class="product-card-category">
                            ${product.categoryLabel}
                        </span>

                        <div
                            class="product-rating"
                            aria-label="${product.rating} out of 5 stars">

                            <i class="bi bi-star-fill"></i>

                            ${product.rating}

                            <span>
                                (${product.reviews})
                            </span>

                        </div>

                    </div>

                    <h3 class="product-title">
                        ${product.name}
                    </h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-footer">

                        <div class="product-price-wrapper">

                            ${createOldPriceMarkup(product)}

                            <span class="product-price">
                                ${formatCurrency(product.price)}
                            </span>

                        </div>

                        <button
                            class="add-cart-btn"
                            type="button"
                            data-action="add-to-cart"
                            data-product-id="${product.id}"
                            aria-label="Add ${product.name} to cart"
                            title="Add to cart">

                            <i class="bi bi-bag-plus"></i>

                        </button>

                    </div>

                </div>

            </article>

        </div>
    `;
}


/* =========================================================
   7. PRODUCT SKELETONS
========================================================= */

export function renderProductSkeletons(amount = 8) {

    const productsGrid = document.getElementById("productsGrid");

    if (!productsGrid) {

        return;
    }

    const safeAmount = Math.max(
        1,
        Math.min(Number(amount) || 8, 12)
    );

    productsGrid.innerHTML = Array.from(
        { length: safeAmount },
        () => `
            <div class="col-sm-6 col-lg-4 col-xl-3">

                <div
                    class="product-skeleton"
                    aria-hidden="true">

                    <div class="skeleton-media"></div>

                    <div class="skeleton-content">

                        <div class="skeleton-line short"></div>

                        <div class="skeleton-line medium"></div>

                        <div class="skeleton-line"></div>

                        <div class="skeleton-line short"></div>

                    </div>

                </div>

            </div>
        `
    ).join("");
}


/* =========================================================
   8. RENDER PRODUCT COLLECTION
========================================================= */

export function renderProducts(
    productCollection = products,
    options = {}
) {

    const productsGrid =
        document.getElementById("productsGrid");

    const emptyProductsState =
        document.getElementById("emptyProductsState");

    const productResultText =
        document.getElementById("productResultText");

    if (!productsGrid) {

        return;
    }

    const safeCollection = Array.isArray(productCollection)
        ? productCollection
        : [];

    const {
        searchTerm = "",
        category = "all"
    } = options;


    if (safeCollection.length === 0) {

        productsGrid.innerHTML = "";

        if (emptyProductsState) {

            emptyProductsState.hidden = false;
        }

        if (productResultText) {

            productResultText.textContent =
                "No products match your current search.";
        }

        return;
    }


    if (emptyProductsState) {

        emptyProductsState.hidden = true;
    }


    productsGrid.innerHTML = safeCollection
        .map((product, index) =>
            createProductCard(product, index)
        )
        .join("");


    if (productResultText) {

        const productWord =
            safeCollection.length === 1
                ? "product"
                : "products";

        const cleanSearchTerm = String(searchTerm).trim();

        if (cleanSearchTerm) {

            productResultText.textContent =
                `Showing ${safeCollection.length} ${productWord} for "${cleanSearchTerm}"`;

        } else if (category && category !== "all") {

            const categoryName =
                safeCollection[0]?.categoryLabel || category;

            productResultText.textContent =
                `Showing ${safeCollection.length} ${categoryName} ${productWord}`;

        } else {

            productResultText.textContent =
                `Showing all ${safeCollection.length} products`;
        }
    }


    document.dispatchEvent(
        new CustomEvent("nexora:products-rendered", {

            detail: {

                products: safeCollection,

                count: safeCollection.length
            }

        })
    );
}


/* =========================================================
   9. QUICK VIEW FEATURES MARKUP
========================================================= */

function createQuickViewFeatures(features) {

    if (!Array.isArray(features)) {

        return "";
    }

    return features
        .map(
            (feature) => `
                <li>

                    <i class="bi bi-check2-circle"></i>

                    ${feature}

                </li>
            `
        )
        .join("");
}


/* =========================================================
   10. QUICK VIEW CONTENT
========================================================= */

export function renderQuickView(productId) {

    const quickViewContent =
        document.getElementById("quickViewContent");

    const product = getProductById(productId);

    if (!quickViewContent || !product) {

        return false;
    }

    quickViewContent.innerHTML = `

        <div class="quick-view-grid">

            <div class="quick-view-media">

                ${createBadgeMarkup(product)}

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    width="650"
                    height="650"
                    decoding="async">

            </div>


            <div class="quick-view-details">

                <span class="quick-view-category">
                    ${product.categoryLabel}
                </span>

                <h2>
                    ${product.name}
                </h2>

                <div
                    class="quick-view-rating"
                    aria-label="${product.rating} out of 5 stars">

                    <i class="bi bi-star-fill"></i>

                    <i class="bi bi-star-fill"></i>

                    <i class="bi bi-star-fill"></i>

                    <i class="bi bi-star-fill"></i>

                    <i class="bi bi-star-fill"></i>

                    <span>
                        ${product.rating} (${product.reviews} reviews)
                    </span>

                </div>

                <p class="quick-view-description">
                    ${product.description}
                </p>

                <div class="quick-view-price">

                    <span class="quick-view-current-price">
                        ${formatCurrency(product.price)}
                    </span>

                    ${
                        product.oldPrice
                            ? `
                                <span class="quick-view-old-price">
                                    ${formatCurrency(product.oldPrice)}
                                </span>
                            `
                            : ""
                    }

                </div>

                <ul class="quick-view-features">

                    ${createQuickViewFeatures(product.features)}

                </ul>

                <div class="quick-view-actions">

                    <button
                        class="btn nexora-btn-primary"
                        type="button"
                        data-action="add-to-cart"
                        data-product-id="${product.id}">

                        <i class="bi bi-bag-plus"></i>

                        Add to cart

                    </button>

                    <button
                        class="btn nexora-btn-secondary"
                        type="button"
                        data-action="toggle-wishlist"
                        data-product-id="${product.id}"
                        aria-pressed="false">

                        <i class="bi bi-heart"></i>

                        Wishlist

                    </button>

                </div>

            </div>

        </div>
    `;

    return true;
}


/* =========================================================
   11. PRODUCT SEARCH HELPER
========================================================= */

export function searchProducts(searchTerm) {

    const normalizedTerm =
        String(searchTerm)
            .trim()
            .toLowerCase();

    if (!normalizedTerm) {

        return [...products];
    }

    return products.filter((product) => {

        const searchableContent = [

            product.name,

            product.category,

            product.categoryLabel,

            product.description,

            product.keywords,

            ...(product.features || [])

        ]
            .join(" ")
            .toLowerCase();

        return searchableContent.includes(normalizedTerm);
    });
}


/* =========================================================
   12. SORT PRODUCTS HELPER
========================================================= */

export function sortProducts(
    productCollection,
    sortValue = "featured"
) {

    const safeCollection = Array.isArray(productCollection)
        ? [...productCollection]
        : [];

    switch (sortValue) {

        case "price-low":

            return safeCollection.sort(
                (firstProduct, secondProduct) =>
                    firstProduct.price - secondProduct.price
            );


        case "price-high":

            return safeCollection.sort(
                (firstProduct, secondProduct) =>
                    secondProduct.price - firstProduct.price
            );


        case "rating":

            return safeCollection.sort(
                (firstProduct, secondProduct) => {

                    if (
                        secondProduct.rating ===
                        firstProduct.rating
                    ) {

                        return (
                            secondProduct.reviews -
                            firstProduct.reviews
                        );
                    }

                    return (
                        secondProduct.rating -
                        firstProduct.rating
                    );
                }
            );


        case "newest":

            return safeCollection.sort(
                (firstProduct, secondProduct) =>
                    new Date(secondProduct.dateAdded) -
                    new Date(firstProduct.dateAdded)
            );


        case "featured":
        default:

            return safeCollection.sort(
                (firstProduct, secondProduct) => {

                    if (
                        firstProduct.featured !==
                        secondProduct.featured
                    ) {

                        return Number(secondProduct.featured) -
                            Number(firstProduct.featured);
                    }

                    return (
                        secondProduct.rating -
                        firstProduct.rating
                    );
                }
            );
    }
}


/* =========================================================
   13. COMBINED FILTER HELPER
========================================================= */

export function filterProducts({

    searchTerm = "",

    category = "all",

    sortValue = "featured"

} = {}) {

    const normalizedSearch =
        String(searchTerm)
            .trim()
            .toLowerCase();

    let filteredProducts = [...products];


    if (normalizedSearch) {

        filteredProducts = filteredProducts.filter(
            (product) => {

                const searchableContent = [

                    product.name,

                    product.category,

                    product.categoryLabel,

                    product.description,

                    product.keywords,

                    ...(product.features || [])

                ]
                    .join(" ")
                    .toLowerCase();

                return searchableContent.includes(
                    normalizedSearch
                );
            }
        );
    }


    if (category && category !== "all") {

        filteredProducts = filteredProducts.filter(
            (product) =>
                product.category === category
        );
    }


    return sortProducts(
        filteredProducts,
        sortValue
    );
}


/* =========================================================
   14. INITIAL PRODUCT RENDER
========================================================= */

export function initializeProducts() {

    renderProductSkeletons(8);

    window.setTimeout(() => {

        const initialProducts = sortProducts(
            products,
            "featured"
        );

        renderProducts(initialProducts);

    }, 350);
}