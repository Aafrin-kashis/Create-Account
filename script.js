// ======================
// DOM Elements
// ======================

const form = document.getElementById("signup-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const confirmError = document.getElementById("confirm-error");

const summary = document.getElementById("summary");
const button = document.getElementById("submitBtn");

const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");

// ======================
// Load Saved Data
// ======================

loadData();

// ======================
// Events
// ======================

nameInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);
passwordInput.addEventListener("input", validateForm);
confirmInput.addEventListener("input", validateForm);

// ======================
// Helper Functions
// ======================

function showError(input, errorElement, message) {

    input.classList.remove("valid");
    input.classList.add("invalid");

    errorElement.textContent = message;
}

function showSuccess(input, errorElement) {

    input.classList.remove("invalid");
    input.classList.add("valid");

    errorElement.textContent = "";
}

// ======================
// Name Validation
// ======================

function validateName() {

    const name = nameInput.value.trim();

    if (name === "") {

        showError(nameInput, nameError, "Name is required");
        return false;

    }

    if (name.length < 3) {

        showError(nameInput, nameError, "Minimum 3 characters");
        return false;

    }

    showSuccess(nameInput, nameError);

    return true;
}

// ======================
// Email Validation
// ======================

function validateEmail() {

    const email = emailInput.value.trim();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError(emailInput, emailError, "Email is required");
        return false;

    }

    if (!pattern.test(email)) {

        showError(emailInput, emailError, "Enter a valid email");
        return false;

    }

    showSuccess(emailInput, emailError);

    return true;
}

// ======================
// Password Validation
// ======================

function validatePassword() {

    const password = passwordInput.value;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

    // Strength Meter

    if (score <= 2) {

        strengthBar.style.width = "33%";
        strengthBar.style.background = "#ef4444";
        strengthText.textContent = "Weak Password";

    }

    else if (score <= 4) {

        strengthBar.style.width = "66%";
        strengthBar.style.background = "#f59e0b";
        strengthText.textContent = "Medium Password";

    }

    else {

        strengthBar.style.width = "100%";
        strengthBar.style.background = "#22c55e";
        strengthText.textContent = "Strong Password";

    }

    if (password === "") {

        showError(passwordInput, passwordError, "Password is required");
        return false;

    }

    if (password.length < 8) {

        showError(passwordInput, passwordError, "Minimum 8 characters");
        return false;

    }

    if (score < 5) {

        showError(
            passwordInput,
            passwordError,
            "Use uppercase, lowercase, number & special character"
        );

        return false;

    }

    showSuccess(passwordInput, passwordError);

    return true;
}

// ======================
// Confirm Password
// ======================

function validateConfirmPassword() {

    if (confirmInput.value === "") {

        showError(confirmInput, confirmError, "Confirm your password");
        return false;

    }

    if (confirmInput.value !== passwordInput.value) {

        showError(confirmInput, confirmError, "Passwords do not match");
        return false;

    }

    showSuccess(confirmInput, confirmError);

    return true;
}

// ======================
// Validate Entire Form
// ======================

function validateForm() {

    const validName = validateName();
    const validEmail = validateEmail();
    const validPassword = validatePassword();
    const validConfirm = validateConfirmPassword();

    let errors = [];

    if (!validName) errors.push("Name");
    if (!validEmail) errors.push("Email");
    if (!validPassword) errors.push("Password");
    if (!validConfirm) errors.push("Confirm Password");

    if (errors.length === 0) {

        summary.style.background = "#dcfce7";
        summary.style.color = "#166534";
        summary.innerHTML = "✅ All fields are valid.";

        button.disabled = false;

    }

    else {

        summary.style.background = "#fee2e2";
        summary.style.color = "#991b1b";
        summary.innerHTML =
            "⚠ Please fix: <b>" + errors.join(", ") + "</b>";

        button.disabled = true;

    }

    saveData();
}

// ======================
// Submit
// ======================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    validateForm();

    if (button.disabled) return;

    alert("Registration Successful!");

    localStorage.removeItem("signupData");

    form.reset();

    strengthBar.style.width = "0%";
    strengthText.textContent = "";

    summary.style.background = "#fef3c7";
    summary.style.color = "#92400e";
    summary.innerHTML = "Please fill all required fields.";

    button.disabled = true;

    document.querySelectorAll("input").forEach(input => {

        input.classList.remove("valid");
        input.classList.remove("invalid");

    });

    document.querySelectorAll(".error").forEach(error => {

        error.textContent = "";

    });

});

// ======================
// Local Storage
// ======================

function saveData() {

    const data = {

        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
        confirm: confirmInput.value

    };

    localStorage.setItem("signupData", JSON.stringify(data));

}

function loadData() {

    const saved = JSON.parse(localStorage.getItem("signupData"));

    if (!saved) return;

    nameInput.value = saved.name || "";
    emailInput.value = saved.email || "";
    passwordInput.value = saved.password || "";
    confirmInput.value = saved.confirm || "";

    validateForm();

}