// Get the form
const form = document.getElementById("registrationForm");


// Get input fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");


// Get error message elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");


// Success message
const successMessage = document.getElementById("successMessage");


// Form submit event
form.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();


    // Clear previous messages
    clearErrors();

    successMessage.textContent = "";


    // Get values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;


    // Validation status
    let isValid = true;


    // =========================
    // Name Validation
    // =========================

    // Name can contain letters and spaces
    const nameRegex = /^[A-Za-z ]+$/;

    if (name === "") {

        showError(
            nameInput,
            nameError,
            "Name is required."
        );

        isValid = false;

    } else if (!nameRegex.test(name)) {

        showError(
            nameInput,
            nameError,
            "Name should contain only letters."
        );

        isValid = false;
    }


    // =========================
    // Email Validation
    // =========================

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError(
            emailInput,
            emailError,
            "Email is required."
        );

        isValid = false;

    } else if (!emailRegex.test(email)) {

        showError(
            emailInput,
            emailError,
            "Enter a valid email address."
        );

        isValid = false;
    }


    // =========================
    // Phone Validation
    // =========================

    const phoneRegex = /^03[0-9]{9}$/;

    if (phone === "") {

        showError(
            phoneInput,
            phoneError,
            "Phone number is required."
        );

        isValid = false;

    } else if (!phoneRegex.test(phone)) {

        showError(
            phoneInput,
            phoneError,
            "Enter a valid 11-digit phone number."
        );

        isValid = false;
    }


    // =========================
    // Password Validation
    // =========================

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if (password === "") {

        showError(
            passwordInput,
            passwordError,
            "Password is required."
        );

        isValid = false;

    } else if (!passwordRegex.test(password)) {

        showError(
            passwordInput,
            passwordError,
            "Password must have 6 characters and a number."
        );

        isValid = false;
    }


    // =========================
    // Confirm Password
    // =========================

    if (confirmPassword === "") {

        showError(
            confirmPasswordInput,
            confirmPasswordError,
            "Please confirm your password."
        );

        isValid = false;

    } else if (password !== confirmPassword) {

        showError(
            confirmPasswordInput,
            confirmPasswordError,
            "Passwords do not match."
        );

        isValid = false;
    }


    // =========================
    // Final Result
    // =========================

    if (isValid) {

        successMessage.textContent =
            "Form submitted successfully!";

        // Clear form
        form.reset();
    }

});


// =========================
// Show Error Function
// =========================

function showError(input, errorElement, message) {

    errorElement.textContent = message;

    input.classList.add("error-input");
}


// =========================
// Clear Errors Function
// =========================

function clearErrors() {

    const inputs = document.querySelectorAll("input");

    const errors = document.querySelectorAll(".error");

    // Remove error borders
    inputs.forEach(function (input) {
        input.classList.remove("error-input");
    });

    // Remove error messages
    errors.forEach(function (error) {
        error.textContent = "";
    });
}