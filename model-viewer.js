/* =========================================================
   NEXORA — INTERACTIVE 3D MODEL VIEWER MODULE
   File: js/model-viewer.js

   Responsibilities:
   - Lazy-load the model-viewer library
   - Load 3D model with IntersectionObserver
   - Enable drag, rotate, zoom and touch controls
   - Display loading and error states
   - Pause unnecessary animation outside viewport
========================================================= */


/* =========================================================
   1. MODEL VIEWER CONFIGURATION
========================================================= */

const MODEL_VIEWER_LIBRARY_URL =
    "https://ajax.googleapis.com/ajax/libs/model-viewer/4.3.1/model-viewer.min.js";


const MODEL_SOURCE =
    "assets/models/nexora-headphones.glb";


const MODEL_POSTER =
    "assets/images/hero/hero-product.webp";


const MODEL_VIEWER_ID =
    "nexoraInteractiveModel";


const LIBRARY_TIMEOUT = 20000;


/* =========================================================
   2. MODULE STATE
========================================================= */

let modelViewerSection = null;

let modelViewerMount = null;

let modelLoadingPlaceholder = null;

let modelViewerElement = null;

let sectionObserver = null;

let visibilityObserver = null;

let libraryLoadingPromise = null;

let modelLoadingStarted = false;

let modelLoadedSuccessfully = false;


/* =========================================================
   3. NOTIFICATION HELPER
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
   4. REDUCED MOTION PREFERENCE
========================================================= */

function prefersReducedMotion() {

    return window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;
}


/* =========================================================
   5. UPDATE PLACEHOLDER CONTENT
========================================================= */

function updatePlaceholder({

    icon = "bi-box",

    title = "Loading 3D experience",

    message = "Preparing the interactive product model.",

    showLoader = true,

    showRetry = false

} = {}) {

    if (!modelLoadingPlaceholder) {

        return;
    }


    modelLoadingPlaceholder.hidden = false;

    modelLoadingPlaceholder.classList.remove(
        "hidden"
    );


    modelLoadingPlaceholder.innerHTML = `

        <div class="model-placeholder-icon">

            <i class="bi ${icon}"></i>

        </div>


        <h3>
            ${title}
        </h3>


        <p>
            ${message}
        </p>


        ${
            showLoader

                ? `
                    <div
                        class="model-loader-line"
                        aria-hidden="true">
                    </div>
                `

                : ""
        }


        ${
            showRetry

                ? `
                    <button
                        class="btn nexora-btn-primary"
                        id="retryModelButton"
                        type="button">

                        <i class="bi bi-arrow-clockwise"></i>

                        Try again

                    </button>
                `

                : ""
        }
    `;


    if (showRetry) {

        const retryButton =
            document.getElementById(
                "retryModelButton"
            );


        retryButton?.addEventListener(

            "click",

            retryModelLoading,

            {

                once: true

            }

        );
    }
}


/* =========================================================
   6. HIDE PLACEHOLDER
========================================================= */

function hidePlaceholder() {

    if (!modelLoadingPlaceholder) {

        return;
    }


    modelLoadingPlaceholder.classList.add(
        "hidden"
    );


    window.setTimeout(() => {

        if (modelLoadingPlaceholder) {

            modelLoadingPlaceholder.hidden = true;
        }

    }, 320);
}


/* =========================================================
   7. LIBRARY LOAD TIMEOUT
========================================================= */

function createTimeoutPromise() {

    return new Promise((resolve, reject) => {

        window.setTimeout(() => {

            reject(

                new Error(

                    "The 3D viewer library took too long to load."

                )

            );

        }, LIBRARY_TIMEOUT);

    });
}


/* =========================================================
   8. WAIT FOR CUSTOM ELEMENT
========================================================= */

async function waitForModelViewerDefinition() {

    if (customElements.get("model-viewer")) {

        return true;
    }


    await Promise.race([

        customElements.whenDefined(
            "model-viewer"
        ),

        createTimeoutPromise()

    ]);


    return Boolean(

        customElements.get("model-viewer")

    );
}


/* =========================================================
   9. FIND EXISTING LIBRARY SCRIPT
========================================================= */

function getExistingLibraryScript() {

    return (

        document.querySelector(

            'script[data-nexora-model-viewer]'

        ) ||

        document.querySelector(

            'script[src*="model-viewer"]'

        )

    );
}


/* =========================================================
   10. LOAD MODEL-VIEWER LIBRARY
========================================================= */

function loadModelViewerLibrary() {

    if (customElements.get("model-viewer")) {

        return Promise.resolve(true);
    }


    if (libraryLoadingPromise) {

        return libraryLoadingPromise;
    }


    libraryLoadingPromise = new Promise(

        (resolve, reject) => {

            const existingScript =
                getExistingLibraryScript();


            if (existingScript) {

                waitForModelViewerDefinition()

                    .then(resolve)

                    .catch(reject);


                return;
            }


            const libraryScript =
                document.createElement("script");


            libraryScript.type = "module";


            libraryScript.src =
                MODEL_VIEWER_LIBRARY_URL;


            libraryScript.dataset
                .nexoraModelViewer = "true";


            libraryScript.addEventListener(

                "load",

                async () => {

                    try {

                        await waitForModelViewerDefinition();

                        resolve(true);

                    } catch (error) {

                        reject(error);
                    }

                },

                {

                    once: true

                }

            );


            libraryScript.addEventListener(

                "error",

                () => {

                    reject(

                        new Error(

                            "The 3D viewer library could not be downloaded."

                        )

                    );

                },

                {

                    once: true

                }

            );


            document.head.appendChild(
                libraryScript
            );
        }

    );


    return libraryLoadingPromise;
}


/* =========================================================
   11. CREATE MODEL VIEWER ELEMENT
========================================================= */

function createModelViewerElement() {

    if (!modelViewerMount) {

        return null;
    }


    const existingViewer =
        document.getElementById(
            MODEL_VIEWER_ID
        );


    if (existingViewer) {

        modelViewerElement =
            existingViewer;


        return modelViewerElement;
    }


    modelViewerElement =
        document.createElement(
            "model-viewer"
        );


    modelViewerElement.id =
        MODEL_VIEWER_ID;


    modelViewerElement.setAttribute(

        "src",

        MODEL_SOURCE

    );


    modelViewerElement.setAttribute(

        "poster",

        MODEL_POSTER

    );


    modelViewerElement.setAttribute(

        "alt",

        "Interactive 3D view of NEXORA Nova X1 wireless headphones"

    );


    modelViewerElement.setAttribute(

        "loading",

        "lazy"

    );


    modelViewerElement.setAttribute(

        "reveal",

        "auto"

    );


    modelViewerElement.setAttribute(

        "camera-controls",

        ""

    );


    modelViewerElement.setAttribute(

        "touch-action",

        "pan-y"

    );


    modelViewerElement.setAttribute(

        "disable-pan",

        ""

    );


    modelViewerElement.setAttribute(

        "auto-rotate",

        ""

    );


    modelViewerElement.setAttribute(

        "auto-rotate-delay",

        "1200"

    );


    modelViewerElement.setAttribute(

        "rotation-per-second",

        "20deg"

    );


    modelViewerElement.setAttribute(

        "shadow-intensity",

        "1.2"

    );


    modelViewerElement.setAttribute(

        "shadow-softness",

        "0.8"

    );


    modelViewerElement.setAttribute(

        "environment-image",

        "neutral"

    );


    modelViewerElement.setAttribute(

        "exposure",

        "1"

    );


    modelViewerElement.setAttribute(

        "camera-orbit",

        "0deg 75deg 105%"

    );


    modelViewerElement.setAttribute(

        "min-camera-orbit",

        "auto 35deg 75%"

    );


    modelViewerElement.setAttribute(

        "max-camera-orbit",

        "auto 105deg 180%"

    );


    modelViewerElement.setAttribute(

        "field-of-view",

        "30deg"

    );


    modelViewerElement.setAttribute(

        "interaction-prompt",

        "auto"

    );


    modelViewerElement.setAttribute(

        "interaction-prompt-threshold",

        "1500"

    );


    modelViewerElement.setAttribute(

        "aria-label",

        "Rotate and zoom the NEXORA headphones 3D model"

    );


    modelViewerElement.setAttribute(

        "aria-busy",

        "true"

    );


    if (prefersReducedMotion()) {

        modelViewerElement.removeAttribute(
            "auto-rotate"
        );
    }


    attachModelViewerEvents();


    modelViewerMount.appendChild(
        modelViewerElement
    );


    return modelViewerElement;
}


/* =========================================================
   12. MODEL LOADING PROGRESS
========================================================= */

function handleModelProgress(event) {

    const progressValue = Number(

        event.detail?.totalProgress

    );


    if (!Number.isFinite(progressValue)) {

        return;
    }


    const percentage = Math.round(

        progressValue * 100

    );


    const placeholderMessage =
        modelLoadingPlaceholder
            ?.querySelector("p");


    if (placeholderMessage) {

        placeholderMessage.textContent =

            `Loading interactive product model — ${percentage}%`;
    }
}


/* =========================================================
   13. MODEL LOAD SUCCESS
========================================================= */

function handleModelLoaded() {

    modelLoadedSuccessfully = true;


    modelViewerElement?.setAttribute(

        "aria-busy",

        "false"

    );


    hidePlaceholder();


    observeModelVisibility();


    document.dispatchEvent(

        new CustomEvent(
            "nexora:model-loaded",
            {

                detail: {

                    source: MODEL_SOURCE,

                    element:
                        modelViewerElement

                }

            }

        )

    );
}


/* =========================================================
   14. MODEL LOAD ERROR
========================================================= */

function handleModelError(event) {

    modelLoadedSuccessfully = false;


    console.error(

        "NEXORA 3D Viewer: Model loading failed.",

        event

    );


    modelViewerElement?.setAttribute(

        "aria-busy",

        "false"

    );


    updatePlaceholder({

        icon: "bi-exclamation-triangle",

        title: "3D model unavailable",

        message:
            "Confirm that nexora-headphones.glb exists inside assets/models, then try again.",

        showLoader: false,

        showRetry: true

    });


    showNotification(

        "3D model unavailable",

        "The interactive product model could not be loaded.",

        "error"

    );
}


/* =========================================================
   15. ATTACH MODEL EVENTS
========================================================= */

function attachModelViewerEvents() {

    if (!modelViewerElement) {

        return;
    }


    modelViewerElement.addEventListener(

        "progress",

        handleModelProgress

    );


    modelViewerElement.addEventListener(

        "load",

        handleModelLoaded,

        {

            once: true

        }

    );


    modelViewerElement.addEventListener(

        "error",

        handleModelError,

        {

            once: true

        }

    );
}


/* =========================================================
   16. LOAD INTERACTIVE MODEL
========================================================= */

export async function loadInteractiveModel() {

    if (modelLoadedSuccessfully) {

        return true;
    }


    if (modelLoadingStarted) {

        return false;
    }


    if (

        !modelViewerMount ||

        !modelLoadingPlaceholder

    ) {

        console.warn(

            "NEXORA 3D Viewer: Required HTML elements were not found."

        );


        return false;
    }


    modelLoadingStarted = true;


    modelViewerMount.setAttribute(

        "aria-busy",

        "true"

    );


    updatePlaceholder({

        icon: "bi-box",

        title: "Loading 3D experience",

        message:
            "Preparing drag, rotate and zoom controls.",

        showLoader: true,

        showRetry: false

    });


    try {

        await loadModelViewerLibrary();


        createModelViewerElement();


        return true;

    } catch (error) {

        console.error(

            "NEXORA 3D Viewer:",

            error

        );


        modelLoadingStarted = false;


        modelViewerMount.setAttribute(

            "aria-busy",

            "false"

        );


        updatePlaceholder({

            icon: "bi-wifi-off",

            title: "Viewer could not load",

            message:
                "Check your internet connection and try loading the 3D experience again.",

            showLoader: false,

            showRetry: true

        });


        showNotification(

            "Viewer loading failed",

            "The 3D viewer library could not be loaded.",

            "error"

        );


        return false;
    }
}


/* =========================================================
   17. RETRY MODEL LOADING
========================================================= */

function retryModelLoading() {

    modelViewerElement?.remove();


    modelViewerElement = null;

    modelLoadingStarted = false;

    modelLoadedSuccessfully = false;


    loadInteractiveModel();
}


/* =========================================================
   18. RESET MODEL CAMERA
========================================================= */

export function resetModelCamera() {

    if (!modelViewerElement) {

        return false;
    }


    modelViewerElement.cameraOrbit =
        "0deg 75deg 105%";


    modelViewerElement.fieldOfView =
        "30deg";


    modelViewerElement.jumpCameraToGoal?.();


    return true;
}


/* =========================================================
   19. MODEL VISIBILITY OPTIMIZATION
========================================================= */

function handleModelVisibility(entries) {

    entries.forEach((entry) => {

        if (!modelViewerElement) {

            return;
        }


        if (entry.isIntersecting) {

            if (!prefersReducedMotion()) {

                modelViewerElement.setAttribute(

                    "auto-rotate",

                    ""

                );
            }


            return;
        }


        modelViewerElement.removeAttribute(
            "auto-rotate"
        );

    });
}


/* =========================================================
   20. OBSERVE MODEL VISIBILITY
========================================================= */

function observeModelVisibility() {

    if (

        !modelViewerSection ||

        !("IntersectionObserver" in window)

    ) {

        return;
    }


    visibilityObserver?.disconnect();


    visibilityObserver =
        new IntersectionObserver(

            handleModelVisibility,

            {

                threshold: 0.1

            }

        );


    visibilityObserver.observe(
        modelViewerSection
    );
}


/* =========================================================
   21. LAZY-LOAD OBSERVER
========================================================= */

function initializeLazyLoadObserver() {

    if (!modelViewerSection) {

        return;
    }


    if (!("IntersectionObserver" in window)) {

        loadInteractiveModel();

        return;
    }


    sectionObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {

                        return;
                    }


                    loadInteractiveModel();


                    observer.unobserve(
                        entry.target
                    );

                });

            },

            {

                threshold: 0.05,

                rootMargin:
                    "300px 0px 300px 0px"

            }

        );


    sectionObserver.observe(
        modelViewerSection
    );
}


/* =========================================================
   22. THEME CHANGE HANDLER
========================================================= */

function handleThemeChange(event) {

    if (!modelViewerElement) {

        return;
    }


    const theme =
        event.detail?.theme;


    if (theme === "light") {

        modelViewerElement.setAttribute(

            "exposure",

            "1.15"

        );


        modelViewerElement.setAttribute(

            "shadow-intensity",

            "0.8"

        );

    } else {

        modelViewerElement.setAttribute(

            "exposure",

            "1"

        );


        modelViewerElement.setAttribute(

            "shadow-intensity",

            "1.2"

        );
    }
}


/* =========================================================
   23. KEYBOARD CONTROLS
========================================================= */

function handleViewerKeyboard(event) {

    if (!modelViewerElement) {

        return;
    }


    const activeElement =
        document.activeElement;


    const userIsTyping =

        activeElement instanceof
            HTMLInputElement ||

        activeElement instanceof
            HTMLTextAreaElement ||

        activeElement instanceof
            HTMLSelectElement;


    if (userIsTyping) {

        return;
    }


    if (

        event.key.toLowerCase() === "r" &&

        modelViewerSection?.contains(
            activeElement
        )

    ) {

        event.preventDefault();

        resetModelCamera();


        showNotification(

            "Camera reset",

            "The 3D product view returned to its original position.",

            "success"

        );
    }
}


/* =========================================================
   24. GET REQUIRED DOM ELEMENTS
========================================================= */

function getModelViewerElements() {

    modelViewerSection =
        document.getElementById(
            "modelViewerSection"
        );


    modelViewerMount =
        document.getElementById(
            "modelViewerMount"
        );


    modelLoadingPlaceholder =
        document.getElementById(
            "modelLoadingPlaceholder"
        );
}


/* =========================================================
   25. ATTACH MODULE EVENTS
========================================================= */

function attachModelModuleEvents() {

    document.addEventListener(

        "nexora:theme-changed",

        handleThemeChange

    );


    document.addEventListener(

        "keydown",

        handleViewerKeyboard

    );


    window.addEventListener(

        "pagehide",

        () => {

            sectionObserver?.disconnect();

            visibilityObserver?.disconnect();

        },

        {

            once: true

        }

    );
}


/* =========================================================
   26. INITIALIZE MODEL VIEWER MODULE
========================================================= */

export function initializeModelViewer() {

    getModelViewerElements();


    if (

        !modelViewerSection ||

        !modelViewerMount ||

        !modelLoadingPlaceholder

    ) {

        console.warn(

            "NEXORA 3D Viewer: Required viewer elements were not found."

        );


        return;
    }


    modelViewerMount.setAttribute(

        "aria-busy",

        "false"

    );


    initializeLazyLoadObserver();

    attachModelModuleEvents();
}