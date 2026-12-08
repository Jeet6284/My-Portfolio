
// ===== Mobile Navigation Menu =====

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

if (menuButton && navMenu) {
    menuButton.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        menuButton.textContent =
            navMenu.classList.contains("active") ? "Close" : "Menu";
    });
}


// ===== Show / Hide Password =====

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (passwordInput && togglePassword) {
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
        }

    });
}


// ===== Confirm Password Validation =====

const confirmPassword = document.getElementById("confirmPassword");

if (passwordInput && confirmPassword) {
    confirmPassword.addEventListener("input", function () {

        if (passwordInput.value === confirmPassword.value) {
            confirmPassword.setCustomValidity("");
        } else {
            confirmPassword.setCustomValidity("Passwords do not match!");
        }

    });
}


// ===== Password Strength Checker =====

const passwordStrength = document.getElementById("passwordStrength");

if (passwordInput && passwordStrength) {
    passwordInput.addEventListener("input", function () {

        const password = passwordInput.value;
        let strength = 0;

        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        if (password.length === 0) {
            passwordStrength.textContent = "";
        } else if (strength <= 2) {
            passwordStrength.textContent = "Weak Password";
        } else if (strength <= 4) {
            passwordStrength.textContent = "Medium Password";
        } else {
            passwordStrength.textContent = "Strong Password";
        }

    });
}


// ===== Contact Form Validation =====

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you! Your form has been submitted.");

        contactForm.reset();
    });
}


// ===== Registration Form Validation =====

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Registration form submitted successfully!");

        registrationForm.reset();
    });
}


// ===== Automatic Current Year =====

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ===== Smooth Scrolling =====

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ===== Back To Top Button =====

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
