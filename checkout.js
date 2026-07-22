/* =========================================================
   NEXORA — MULTI-STEP CHECKOUT MODULE
   File: js/checkout.js

   Responsibilities:
   - Shipping → Billing → Review flow
   - Real-time form validation
   - Card number and expiry formatting
   - Payment method switching
   - Order review generation
   - Order confirmation
   - Order history in LocalStorage
========================================================= */


/* =========================================================
   1. IMPORT REQUIRED MODULES
========================================================= */

import {

    getCartState,

    clearCart

} from "./cart.js";


import {

    formatCurrency

} from "./products.js";


/* =========================================================
   2. CHECKOUT CONFIGURATION
========================================================= */

const CHECKOUT_TOTAL_STEPS = 3;

const ORDER_STORAGE_KEY = "nexoraOrders";


/* =========================================================
   3. CHECKOUT STATE
========================================================= */

let currentCheckoutStep = 1;

let selectedPaymentMethod = "card";


/* =========================================================
   4. DOM ELEMENT REFERENCES
========================================================= */

let checkoutForm = null;

let checkoutModalElement = null;

let checkoutNextButton = null;

let checkoutPreviousButton = null;

let placeOrderButton = null;

let checkoutProgressItems = [];

let checkoutSteps = [];

let paymentMethodInputs = [];

let paymentMethodCards = [];

let cardPaymentFields = null;

let reviewShippingDetails = null;

let reviewPaymentDetails = null;

let reviewOrderItems = null;

let reviewSubtotal = null;

let reviewTax = null;

let reviewTotal = null;

let checkoutAgreement = null;

let orderSuccessModalElement = null;

let orderNumberElement = null;


/* =========================================================
   5. FORM FIELD REFERENCES
========================================================= */

let firstNameInput = null;

let lastNameInput = null;

let checkoutEmailInput = null;

let phoneNumberInput = null;

let streetAddressInput = null;

let cityInput = null;

let provinceInput = null;

let postalCodeInput = null;

let cardholderNameInput = null;

let cardNumberInput = null;

let cardExpiryInput = null;

let cardCvvInput = null;


/* =========================================================
   6. NOTIFICATION HELPER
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
   7. HTML ESCAPE UTILITY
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
   8. GET FORM FIELD VALUE
========================================================= */

function getFieldValue(field) {

    if (!field) {

        return "";
    }

    return field.value.trim();
}


/* =========================================================
   9. TEXT FIELD VALIDATION
========================================================= */

function isValidName(value) {

    const cleanValue = String(value).trim();

    return (

        cleanValue.length >= 2 &&

        /^[a-zA-ZÀ-ÿ\s.'-]+$/.test(cleanValue)

    );
}


function isValidCity(value) {

    const cleanValue = String(value).trim();

    return (

        cleanValue.length >= 2 &&

        /^[a-zA-ZÀ-ÿ\s.'-]+$/.test(cleanValue)

    );
}


function isValidStreetAddress(value) {

    return String(value).trim().length >= 5;
}


/* =========================================================
   10. EMAIL VALIDATION
========================================================= */

function isValidEmail(value) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(
        String(value).trim()
    );
}


/* =========================================================
   11. PHONE VALIDATION
========================================================= */

function isValidPhoneNumber(value) {

    const cleanedPhone = String(value)

        .replace(/[^\d+]/g, "");


    return /^(\+)?\d{10,15}$/.test(
        cleanedPhone
    );
}


/* =========================================================
   12. POSTAL CODE VALIDATION
========================================================= */

function isValidPostalCode(value) {

    return /^\d{5}$/.test(
        String(value).trim()
    );
}


/* =========================================================
   13. CARD NUMBER VALIDATION
========================================================= */

function getCardNumberDigits(value) {

    return String(value).replace(/\D/g, "");
}


function passesLuhnCheck(cardNumber) {

    const digits =
        getCardNumberDigits(cardNumber);


    if (digits.length !== 16) {

        return false;
    }


    let total = 0;

    let shouldDouble = false;


    for (

        let index = digits.length - 1;

        index >= 0;

        index -= 1

    ) {

        let digit = Number(digits[index]);


        if (shouldDouble) {

            digit *= 2;


            if (digit > 9) {

                digit -= 9;
            }
        }


        total += digit;

        shouldDouble = !shouldDouble;
    }


    return total % 10 === 0;
}


/* =========================================================
   14. CARD EXPIRY VALIDATION
========================================================= */

function isValidCardExpiry(value) {

    const expiryPattern =
        /^(0[1-9]|1[0-2])\/\d{2}$/;


    if (!expiryPattern.test(value)) {

        return false;
    }


    const [monthText, yearText] =
        value.split("/");


    const month = Number(monthText);

    const year = 2000 + Number(yearText);


    const currentDate = new Date();

    const currentMonth =
        currentDate.getMonth() + 1;

    const currentYear =
        currentDate.getFullYear();


    if (year < currentYear) {

        return false;
    }


    if (

        year === currentYear &&

        month < currentMonth

    ) {

        return false;
    }


    return true;
}


/* =========================================================
   15. CARD CVV VALIDATION
========================================================= */

function isValidCardCvv(value) {

    return /^\d{3,4}$/.test(
        String(value).trim()
    );
}


/* =========================================================
   16. SET FIELD VALIDITY
========================================================= */

function setFieldValidity(

    field,

    isValid,

    shouldShowValidState = true

) {

    if (!field) {

        return isValid;
    }


    field.classList.remove(

        "is-valid",

        "is-invalid"

    );


    if (isValid) {

        if (shouldShowValidState) {

            field.classList.add("is-valid");
        }

    } else {

        field.classList.add("is-invalid");
    }


    field.setAttribute(

        "aria-invalid",

        String(!isValid)

    );


    return isValid;
}


/* =========================================================
   17. VALIDATE INDIVIDUAL FIELD
========================================================= */

function validateField(

    field,

    showValidState = true

) {

    if (!field) {

        return true;
    }


    const value = getFieldValue(field);

    let isValid = true;


    switch (field.id) {

        case "firstName":

        case "lastName":

            isValid = isValidName(value);

            break;


        case "checkoutEmail":

            isValid = isValidEmail(value);

            break;


        case "phoneNumber":

            isValid =
                isValidPhoneNumber(value);

            break;


        case "streetAddress":

            isValid =
                isValidStreetAddress(value);

            break;


        case "city":

            isValid = isValidCity(value);

            break;


        case "province":

            isValid = value !== "";

            break;


        case "postalCode":

            isValid =
                isValidPostalCode(value);

            break;


        case "cardholderName":

            if (

                selectedPaymentMethod ===
                "cash"

            ) {

                isValid = true;

            } else {

                isValid =
                    isValidName(value) &&

                    value.length >= 3;
            }

            break;


        case "cardNumber":

            if (

                selectedPaymentMethod ===
                "cash"

            ) {

                isValid = true;

            } else {

                isValid =
                    passesLuhnCheck(value);
            }

            break;


        case "cardExpiry":

            if (

                selectedPaymentMethod ===
                "cash"

            ) {

                isValid = true;

            } else {

                isValid =
                    isValidCardExpiry(value);
            }

            break;


        case "cardCvv":

            if (

                selectedPaymentMethod ===
                "cash"

            ) {

                isValid = true;

            } else {

                isValid =
                    isValidCardCvv(value);
            }

            break;


        default:

            if (field.required) {

                isValid =
                    field.checkValidity();
            }
    }


    return setFieldValidity(

        field,

        isValid,

        showValidState

    );
}


/* =========================================================
   18. SHIPPING FIELDS
========================================================= */

function getShippingFields() {

    return [

        firstNameInput,

        lastNameInput,

        checkoutEmailInput,

        phoneNumberInput,

        streetAddressInput,

        cityInput,

        provinceInput,

        postalCodeInput

    ].filter(Boolean);
}


/* =========================================================
   19. BILLING FIELDS
========================================================= */

function getBillingFields() {

    if (

        selectedPaymentMethod ===
        "cash"

    ) {

        return [];
    }


    return [

        cardholderNameInput,

        cardNumberInput,

        cardExpiryInput,

        cardCvvInput

    ].filter(Boolean);
}


/* =========================================================
   20. VALIDATE FIELD GROUP
========================================================= */

function validateFieldGroup(fields) {

    let firstInvalidField = null;


    const isGroupValid = fields.reduce(

        (groupIsValid, field) => {

            const fieldIsValid =
                validateField(field);


            if (

                !fieldIsValid &&

                !firstInvalidField

            ) {

                firstInvalidField = field;
            }


            return (

                groupIsValid &&

                fieldIsValid

            );

        },

        true

    );


    if (firstInvalidField) {

        firstInvalidField.focus();
    }


    return isGroupValid;
}


/* =========================================================
   21. VALIDATE CURRENT STEP
========================================================= */

function validateCurrentStep() {

    if (currentCheckoutStep === 1) {

        return validateFieldGroup(
            getShippingFields()
        );
    }


    if (currentCheckoutStep === 2) {

        return validateFieldGroup(
            getBillingFields()
        );
    }


    if (currentCheckoutStep === 3) {

        const agreementIsValid =

            Boolean(

                checkoutAgreement?.checked

            );


        if (checkoutAgreement) {

            checkoutAgreement.classList.toggle(

                "is-invalid",

                !agreementIsValid

            );
        }


        return agreementIsValid;
    }


    return true;
}


/* =========================================================
   22. UPDATE PROGRESS INDICATOR
========================================================= */

function updateCheckoutProgress() {

    checkoutProgressItems.forEach(

        (progressItem) => {

            const progressStep = Number(

                progressItem.dataset.progressStep

            );


            progressItem.classList.remove(

                "active",

                "completed"

            );


            if (

                progressStep ===
                currentCheckoutStep

            ) {

                progressItem.classList.add(
                    "active"
                );
            }


            if (

                progressStep <
                currentCheckoutStep

            ) {

                progressItem.classList.add(
                    "completed"
                );


                const numberElement =
                    progressItem.querySelector(
                        ":scope > span"
                    );


                if (numberElement) {

                    numberElement.innerHTML =

                        '<i class="bi bi-check2"></i>';
                }
            }


            if (

                progressStep >
                currentCheckoutStep

            ) {

                const numberElement =
                    progressItem.querySelector(
                        ":scope > span"
                    );


                if (numberElement) {

                    numberElement.textContent =
                        String(progressStep);
                }
            }


            if (

                progressStep ===
                currentCheckoutStep

            ) {

                const numberElement =
                    progressItem.querySelector(
                        ":scope > span"
                    );


                if (numberElement) {

                    numberElement.textContent =
                        String(progressStep);
                }
            }

        }

    );
}


/* =========================================================
   23. UPDATE CHECKOUT BUTTONS
========================================================= */

function updateCheckoutButtons() {

    if (checkoutPreviousButton) {

        checkoutPreviousButton.hidden =
            currentCheckoutStep === 1;
    }


    if (checkoutNextButton) {

        checkoutNextButton.hidden =
            currentCheckoutStep ===
            CHECKOUT_TOTAL_STEPS;


        if (currentCheckoutStep === 1) {

            checkoutNextButton.innerHTML = `

                Continue to billing

                <i class="bi bi-arrow-right"></i>
            `;

        } else if (

            currentCheckoutStep === 2

        ) {

            checkoutNextButton.innerHTML = `

                Review order

                <i class="bi bi-arrow-right"></i>
            `;
        }
    }


    if (placeOrderButton) {

        placeOrderButton.hidden =
            currentCheckoutStep !==
            CHECKOUT_TOTAL_STEPS;
    }
}


/* =========================================================
   24. DISPLAY ACTIVE CHECKOUT STEP
========================================================= */

function displayCheckoutStep(stepNumber) {

    const safeStep = Math.max(

        1,

        Math.min(

            Number(stepNumber) || 1,

            CHECKOUT_TOTAL_STEPS

        )

    );


    currentCheckoutStep = safeStep;


    checkoutSteps.forEach(

        (checkoutStep) => {

            const step =
                Number(

                    checkoutStep.dataset
                        .checkoutStep

                );


            const isActive =
                step === currentCheckoutStep;


            checkoutStep.hidden =
                !isActive;


            checkoutStep.classList.toggle(

                "active",

                isActive

            );

        }

    );


    updateCheckoutProgress();

    updateCheckoutButtons();


    const activeStep =
        checkoutSteps.find(

            (checkoutStep) =>

                Number(

                    checkoutStep.dataset
                        .checkoutStep

                ) === currentCheckoutStep

        );


    activeStep?.scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });
}


/* =========================================================
   25. NEXT STEP
========================================================= */

function goToNextCheckoutStep() {

    if (!validateCurrentStep()) {

        showNotification(

            "Check your information",

            "Please correct the highlighted fields before continuing.",

            "error"

        );


        return;
    }


    if (

        currentCheckoutStep >=
        CHECKOUT_TOTAL_STEPS

    ) {

        return;
    }


    if (currentCheckoutStep === 2) {

        renderCheckoutReview();
    }


    displayCheckoutStep(

        currentCheckoutStep + 1

    );
}


/* =========================================================
   26. PREVIOUS STEP
========================================================= */

function goToPreviousCheckoutStep() {

    if (currentCheckoutStep <= 1) {

        return;
    }


    displayCheckoutStep(

        currentCheckoutStep - 1

    );
}


/* =========================================================
   27. EDIT CHECKOUT STEP
========================================================= */

function handleEditStep(event) {

    const editButton =
        event.target.closest(
            "[data-edit-step]"
        );


    if (!editButton) {

        return;
    }


    const targetStep = Number(

        editButton.dataset.editStep

    );


    displayCheckoutStep(targetStep);
}


/* =========================================================
   28. FORMAT CARD NUMBER
========================================================= */

function formatCardNumberInput(event) {

    const digits = String(

        event.target.value

    )

        .replace(/\D/g, "")

        .slice(0, 16);


    event.target.value = digits

        .replace(/(\d{4})(?=\d)/g, "$1 ")

        .trim();
}


/* =========================================================
   29. FORMAT CARD EXPIRY
========================================================= */

function formatCardExpiryInput(event) {

    let digits = String(

        event.target.value

    )

        .replace(/\D/g, "")

        .slice(0, 4);


    if (

        digits.length >= 1 &&

        Number(digits[0]) > 1

    ) {

        digits = `0${digits}`;
    }


    if (

        digits.length >= 2

    ) {

        const month =
            Number(digits.slice(0, 2));


        if (month === 0) {

            digits =
                `01${digits.slice(2)}`;
        }


        if (month > 12) {

            digits =
                `12${digits.slice(2)}`;
        }
    }


    if (digits.length > 2) {

        event.target.value =

            `${digits.slice(0, 2)}/${digits.slice(2)}`;

    } else {

        event.target.value = digits;
    }
}


/* =========================================================
   30. FORMAT CVV
========================================================= */

function formatCardCvvInput(event) {

    event.target.value = String(

        event.target.value

    )

        .replace(/\D/g, "")

        .slice(0, 4);
}


/* =========================================================
   31. FORMAT POSTAL CODE
========================================================= */

function formatPostalCodeInput(event) {

    event.target.value = String(

        event.target.value

    )

        .replace(/\D/g, "")

        .slice(0, 5);
}


/* =========================================================
   32. FORMAT PHONE NUMBER
========================================================= */

function formatPhoneNumberInput(event) {

    let value = String(

        event.target.value

    );


    value = value

        .replace(/[^\d+\s-]/g, "")

        .replace(/(?!^)\+/g, "")

        .slice(0, 18);


    event.target.value = value;
}


/* =========================================================
   33. PAYMENT METHOD REQUIREMENTS
========================================================= */

function updateCardFieldRequirements() {

    const cardFields = [

        cardholderNameInput,

        cardNumberInput,

        cardExpiryInput,

        cardCvvInput

    ].filter(Boolean);


    const cardIsSelected =

        selectedPaymentMethod ===
        "card";


    cardFields.forEach((field) => {

        field.required = cardIsSelected;


        if (!cardIsSelected) {

            field.classList.remove(

                "is-valid",

                "is-invalid"

            );


            field.setAttribute(

                "aria-invalid",

                "false"

            );
        }

    });


    if (cardPaymentFields) {

        cardPaymentFields.hidden =
            !cardIsSelected;
    }
}


/* =========================================================
   34. PAYMENT METHOD SELECTION
========================================================= */

function handlePaymentMethodChange(event) {

    selectedPaymentMethod =
        event.target.value === "cash"
            ? "cash"
            : "card";


    paymentMethodCards.forEach(

        (paymentCard) => {

            const radioInput =
                paymentCard.querySelector(
                    'input[name="paymentMethod"]'
                );


            paymentCard.classList.toggle(

                "active",

                Boolean(radioInput?.checked)

            );

        }

    );


    updateCardFieldRequirements();
}


/* =========================================================
   35. SHIPPING REVIEW
========================================================= */

function renderShippingReview() {

    if (!reviewShippingDetails) {

        return;
    }


    const fullName = [

        getFieldValue(firstNameInput),

        getFieldValue(lastNameInput)

    ]
        .filter(Boolean)
        .join(" ");


    const addressLines = [

        fullName,

        getFieldValue(streetAddressInput),

        [

            getFieldValue(cityInput),

            getFieldValue(provinceInput),

            getFieldValue(postalCodeInput)

        ]
            .filter(Boolean)
            .join(", "),

        getFieldValue(phoneNumberInput),

        getFieldValue(checkoutEmailInput)

    ]
        .filter(Boolean)
        .map(escapeHTML);


    reviewShippingDetails.innerHTML =

        addressLines.join("<br>");
}


/* =========================================================
   36. MASK CARD NUMBER
========================================================= */

function getMaskedCardNumber() {

    const cardDigits =
        getCardNumberDigits(

            getFieldValue(cardNumberInput)

        );


    const lastFourDigits =
        cardDigits.slice(-4);


    return `•••• •••• •••• ${lastFourDigits}`;
}


/* =========================================================
   37. PAYMENT REVIEW
========================================================= */

function renderPaymentReview() {

    if (!reviewPaymentDetails) {

        return;
    }


    if (

        selectedPaymentMethod ===
        "cash"

    ) {

        reviewPaymentDetails.innerHTML = `

            <strong>
                Cash on delivery
            </strong>

            <br>

            Payment will be collected when your order arrives.
        `;


        return;
    }


    const cardholderName =
        escapeHTML(

            getFieldValue(
                cardholderNameInput
            )

        );


    const expiryDate =
        escapeHTML(

            getFieldValue(
                cardExpiryInput
            )

        );


    reviewPaymentDetails.innerHTML = `

        <strong>
            Credit or debit card
        </strong>

        <br>

        ${escapeHTML(getMaskedCardNumber())}

        <br>

        Cardholder: ${cardholderName}

        <br>

        Expiry: ${expiryDate}
    `;
}


/* =========================================================
   38. ORDER ITEMS REVIEW
========================================================= */

function renderOrderItemsReview() {

    const cartState = getCartState();


    if (reviewOrderItems) {

        reviewOrderItems.innerHTML =
            cartState.items

                .map((item) => `

                    <div class="review-order-item">

                        <span>

                            ${escapeHTML(item.name)}

                            × ${item.quantity}

                        </span>

                        <strong>

                            ${formatCurrency(
                                item.lineTotal
                            )}

                        </strong>

                    </div>

                `)

                .join("");
    }


    if (reviewSubtotal) {

        reviewSubtotal.textContent =
            formatCurrency(
                cartState.subtotal
            );
    }


    if (reviewTax) {

        reviewTax.textContent =
            formatCurrency(
                cartState.tax
            );
    }


    if (reviewTotal) {

        reviewTotal.textContent =
            formatCurrency(
                cartState.total
            );
    }
}


/* =========================================================
   39. RENDER COMPLETE REVIEW
========================================================= */

function renderCheckoutReview() {

    renderShippingReview();

    renderPaymentReview();

    renderOrderItemsReview();
}


/* =========================================================
   40. CREATE ORDER NUMBER
========================================================= */

function generateOrderNumber() {

    const datePart = new Date()

        .toISOString()

        .slice(2, 10)

        .replaceAll("-", "");


    const randomPart = Math.floor(

        1000 + Math.random() * 9000

    );


    return `NXR-${datePart}-${randomPart}`;
}


/* =========================================================
   41. CREATE ORDER OBJECT
========================================================= */

function createOrderData(orderNumber) {

    const cartState = getCartState();


    return {

        orderNumber,

        createdAt:
            new Date().toISOString(),

        customer: {

            firstName:
                getFieldValue(firstNameInput),

            lastName:
                getFieldValue(lastNameInput),

            email:
                getFieldValue(
                    checkoutEmailInput
                ),

            phone:
                getFieldValue(
                    phoneNumberInput
                )

        },

        shipping: {

            streetAddress:
                getFieldValue(
                    streetAddressInput
                ),

            city:
                getFieldValue(cityInput),

            province:
                getFieldValue(
                    provinceInput
                ),

            postalCode:
                getFieldValue(
                    postalCodeInput
                )

        },

        payment: {

            method:
                selectedPaymentMethod,

            cardLastFour:

                selectedPaymentMethod ===
                "card"

                    ? getCardNumberDigits(

                        getFieldValue(
                            cardNumberInput
                        )

                    ).slice(-4)

                    : null

        },

        items: cartState.items.map(

            (item) => ({

                id: item.id,

                name: item.name,

                price: item.price,

                quantity: item.quantity,

                lineTotal:
                    item.lineTotal

            })

        ),

        subtotal: cartState.subtotal,

        tax: cartState.tax,

        total: cartState.total,

        status: "confirmed"

    };
}


/* =========================================================
   42. SAVE ORDER HISTORY
========================================================= */

function saveOrderToHistory(orderData) {

    try {

        const savedOrders =
            window.localStorage.getItem(
                ORDER_STORAGE_KEY
            );


        const parsedOrders =
            savedOrders
                ? JSON.parse(savedOrders)
                : [];


        const orderHistory =
            Array.isArray(parsedOrders)
                ? parsedOrders
                : [];


        orderHistory.unshift(orderData);


        window.localStorage.setItem(

            ORDER_STORAGE_KEY,

            JSON.stringify(

                orderHistory.slice(0, 25)

            )

        );


        return true;

    } catch (error) {

        console.error(

            "NEXORA Checkout: Order history could not be saved.",

            error

        );


        return false;
    }
}


/* =========================================================
   43. RESET FIELD VALIDATION
========================================================= */

function resetValidationStates() {

    checkoutForm

        ?.querySelectorAll(

            ".is-valid, .is-invalid"

        )

        .forEach((element) => {

            element.classList.remove(

                "is-valid",

                "is-invalid"

            );


            element.setAttribute(

                "aria-invalid",

                "false"

            );

        });
}


/* =========================================================
   44. RESET CHECKOUT FORM
========================================================= */

function resetCheckoutForm() {

    checkoutForm?.reset();


    selectedPaymentMethod = "card";


    const cardPaymentRadio =
        checkoutForm?.querySelector(

            'input[name="paymentMethod"][value="card"]'

        );


    if (cardPaymentRadio) {

        cardPaymentRadio.checked = true;
    }


    paymentMethodCards.forEach(

        (paymentCard) => {

            const radioInput =
                paymentCard.querySelector(
                    'input[name="paymentMethod"]'
                );


            paymentCard.classList.toggle(

                "active",

                Boolean(radioInput?.checked)

            );

        }

    );


    updateCardFieldRequirements();

    resetValidationStates();


    if (checkoutAgreement) {

        checkoutAgreement.checked = false;

        checkoutAgreement.classList.remove(
            "is-invalid"
        );
    }


    displayCheckoutStep(1);
}


/* =========================================================
   45. SHOW SUCCESS MODAL
========================================================= */

function showOrderSuccess(orderNumber) {

    if (orderNumberElement) {

        orderNumberElement.textContent =
            orderNumber;
    }


    if (

        !orderSuccessModalElement ||

        !window.bootstrap?.Modal

    ) {

        showNotification(

            "Order confirmed",

            `Your order number is ${orderNumber}.`,

            "success"

        );


        return;
    }


    const successModalInstance =

        window.bootstrap.Modal
            .getOrCreateInstance(

                orderSuccessModalElement

            );


    successModalInstance.show();
}


/* =========================================================
   46. PLACE ORDER
========================================================= */

function placeOrder() {

    renderCheckoutReview();


    if (!validateCurrentStep()) {

        showNotification(

            "Confirmation required",

            "Please confirm your information and accept the terms.",

            "error"

        );


        return;
    }


    const cartState = getCartState();


    if (cartState.items.length === 0) {

        showNotification(

            "Cart is empty",

            "Your cart no longer contains any products.",

            "error"

        );


        return;
    }


    if (placeOrderButton) {

        placeOrderButton.disabled = true;


        placeOrderButton.innerHTML = `

            <span
                class="spinner-border spinner-border-sm"
                aria-hidden="true">
            </span>

            Processing order
        `;
    }


    window.setTimeout(() => {

        const orderNumber =
            generateOrderNumber();


        const orderData =
            createOrderData(orderNumber);


        saveOrderToHistory(orderData);


        clearCart(false);


        const checkoutModalInstance =

            window.bootstrap?.Modal
                ?.getInstance(
                    checkoutModalElement
                );


        checkoutModalInstance?.hide();


        window.setTimeout(() => {

            showOrderSuccess(orderNumber);

            resetCheckoutForm();


            if (placeOrderButton) {

                placeOrderButton.disabled =
                    false;


                placeOrderButton.innerHTML = `

                    <i class="bi bi-lock"></i>

                    Place secure order
                `;
            }

        }, 350);

    }, 900);
}


/* =========================================================
   47. REAL-TIME FIELD VALIDATION
========================================================= */

function handleFieldInput(event) {

    const field = event.target;


    field.classList.remove(
        "is-invalid"
    );


    if (

        field.value.trim().length > 0

    ) {

        validateField(field, false);
    }
}


function handleFieldBlur(event) {

    validateField(event.target);
}


/* =========================================================
   48. CHECKOUT REQUEST EVENT
========================================================= */

function handleCheckoutRequested() {

    resetCheckoutForm();

    renderOrderItemsReview();

    displayCheckoutStep(1);
}


/* =========================================================
   49. AGREEMENT CHANGE
========================================================= */

function handleAgreementChange() {

    if (!checkoutAgreement) {

        return;
    }


    checkoutAgreement.classList.toggle(

        "is-invalid",

        !checkoutAgreement.checked

    );
}


/* =========================================================
   50. FORM SUBMISSION PREVENTION
========================================================= */

function preventDefaultSubmission(event) {

    event.preventDefault();
}


/* =========================================================
   51. KEYBOARD SUBMISSION
========================================================= */

function handleCheckoutKeyboard(event) {

    if (event.key !== "Enter") {

        return;
    }


    if (

        event.target instanceof
        HTMLTextAreaElement

    ) {

        return;
    }


    event.preventDefault();


    if (

        currentCheckoutStep ===
        CHECKOUT_TOTAL_STEPS

    ) {

        placeOrder();

    } else {

        goToNextCheckoutStep();
    }
}


/* =========================================================
   52. ATTACH INPUT FORMATTERS
========================================================= */

function attachInputFormatters() {

    cardNumberInput?.addEventListener(

        "input",

        formatCardNumberInput

    );


    cardExpiryInput?.addEventListener(

        "input",

        formatCardExpiryInput

    );


    cardCvvInput?.addEventListener(

        "input",

        formatCardCvvInput

    );


    postalCodeInput?.addEventListener(

        "input",

        formatPostalCodeInput

    );


    phoneNumberInput?.addEventListener(

        "input",

        formatPhoneNumberInput

    );
}


/* =========================================================
   53. ATTACH VALIDATION EVENTS
========================================================= */

function attachValidationEvents() {

    const checkoutFields =
        checkoutForm?.querySelectorAll(

            "input:not([type='radio']):not([type='checkbox']), select"

        ) || [];


    checkoutFields.forEach((field) => {

        field.addEventListener(

            "input",

            handleFieldInput

        );


        field.addEventListener(

            "change",

            handleFieldInput

        );


        field.addEventListener(

            "blur",

            handleFieldBlur

        );

    });
}


/* =========================================================
   54. ATTACH CHECKOUT EVENTS
========================================================= */

function attachCheckoutEventListeners() {

    checkoutForm?.addEventListener(

        "submit",

        preventDefaultSubmission

    );


    checkoutForm?.addEventListener(

        "keydown",

        handleCheckoutKeyboard

    );


    checkoutNextButton?.addEventListener(

        "click",

        goToNextCheckoutStep

    );


    checkoutPreviousButton?.addEventListener(

        "click",

        goToPreviousCheckoutStep

    );


    placeOrderButton?.addEventListener(

        "click",

        placeOrder

    );


    checkoutAgreement?.addEventListener(

        "change",

        handleAgreementChange

    );


    paymentMethodInputs.forEach(

        (paymentInput) => {

            paymentInput.addEventListener(

                "change",

                handlePaymentMethodChange

            );

        }

    );


    document.addEventListener(

        "click",

        handleEditStep

    );


    document.addEventListener(

        "nexora:checkout-requested",

        handleCheckoutRequested

    );


    document.addEventListener(

        "nexora:cart-updated",

        () => {

            if (

                currentCheckoutStep ===
                CHECKOUT_TOTAL_STEPS

            ) {

                renderOrderItemsReview();
            }

        }

    );


    checkoutModalElement?.addEventListener(

        "hidden.bs.modal",

        () => {

            resetCheckoutForm();

        }

    );


    attachInputFormatters();

    attachValidationEvents();
}


/* =========================================================
   55. GET DOM ELEMENTS
========================================================= */

function getCheckoutElements() {

    checkoutForm =
        document.getElementById(
            "checkoutForm"
        );


    checkoutModalElement =
        document.getElementById(
            "checkoutModal"
        );


    checkoutNextButton =
        document.getElementById(
            "checkoutNextButton"
        );


    checkoutPreviousButton =
        document.getElementById(
            "checkoutPreviousButton"
        );


    placeOrderButton =
        document.getElementById(
            "placeOrderButton"
        );


    checkoutProgressItems = [

        ...document.querySelectorAll(

            "[data-progress-step]"

        )

    ];


    checkoutSteps = [

        ...document.querySelectorAll(

            "[data-checkout-step]"

        )

    ];


    paymentMethodInputs = [

        ...document.querySelectorAll(

            'input[name="paymentMethod"]'

        )

    ];


    paymentMethodCards = [

        ...document.querySelectorAll(

            ".payment-method-card"

        )

    ];


    cardPaymentFields =
        document.getElementById(
            "cardPaymentFields"
        );


    reviewShippingDetails =
        document.getElementById(
            "reviewShippingDetails"
        );


    reviewPaymentDetails =
        document.getElementById(
            "reviewPaymentDetails"
        );


    reviewOrderItems =
        document.getElementById(
            "reviewOrderItems"
        );


    reviewSubtotal =
        document.getElementById(
            "reviewSubtotal"
        );


    reviewTax =
        document.getElementById(
            "reviewTax"
        );


    reviewTotal =
        document.getElementById(
            "reviewTotal"
        );


    checkoutAgreement =
        document.getElementById(
            "checkoutAgreement"
        );


    orderSuccessModalElement =
        document.getElementById(
            "orderSuccessModal"
        );


    orderNumberElement =
        document.getElementById(
            "orderNumber"
        );


    firstNameInput =
        document.getElementById(
            "firstName"
        );


    lastNameInput =
        document.getElementById(
            "lastName"
        );


    checkoutEmailInput =
        document.getElementById(
            "checkoutEmail"
        );


    phoneNumberInput =
        document.getElementById(
            "phoneNumber"
        );


    streetAddressInput =
        document.getElementById(
            "streetAddress"
        );


    cityInput =
        document.getElementById(
            "city"
        );


    provinceInput =
        document.getElementById(
            "province"
        );


    postalCodeInput =
        document.getElementById(
            "postalCode"
        );


    cardholderNameInput =
        document.getElementById(
            "cardholderName"
        );


    cardNumberInput =
        document.getElementById(
            "cardNumber"
        );


    cardExpiryInput =
        document.getElementById(
            "cardExpiry"
        );


    cardCvvInput =
        document.getElementById(
            "cardCvv"
        );
}


/* =========================================================
   56. INITIALIZE CHECKOUT MODULE
========================================================= */

export function initializeCheckout() {

    getCheckoutElements();


    if (

        !checkoutForm ||

        !checkoutModalElement ||

        checkoutSteps.length === 0

    ) {

        console.warn(

            "NEXORA Checkout: Required checkout elements were not found."

        );


        return;
    }


    selectedPaymentMethod =

        checkoutForm.querySelector(

            'input[name="paymentMethod"]:checked'

        )?.value || "card";


    updateCardFieldRequirements();

    displayCheckoutStep(1);

    attachCheckoutEventListeners();
}