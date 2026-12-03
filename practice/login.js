const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const loginMessage = document.getElementById("login-message");
const toggleButton = document.getElementById("toggle-password");
 
const correctEmail = "student@university.edu";
const correctPassword = "Pass1234";


if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();          // stop the page from reloading
 
        // clear old messages
        emailError.textContent = "";
        passwordError.textContent = "";
        loginMessage.textContent = "";
        emailInput.classList.remove("input-error");
        passwordInput.classList.remove("input-error");
 
        // read what the user typed
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        let isValid = true;
 
        // check the email
        if (email === "") {
            emailError.textContent = "Please enter your email address.";
            emailInput.classList.add("input-error");
            isValid = false;
        } else if (!email.includes("@") || !email.includes(".")) {
            emailError.textContent = "Please enter a valid email address.";
            emailInput.classList.add("input-error");
            isValid = false;
        }
 
        // check the password
        if (password === "") {
            passwordError.textContent = "Please enter your password.";
            passwordInput.classList.add("input-error");
            isValid = false;
        } else if (password.length < 6) {
            passwordError.textContent = "Password must be at least 6 characters.";
            passwordInput.classList.add("input-error");
            isValid = false;
        }
 
        // stop here if anything is wrong
        if (!isValid) {
            return;
        }
 
        // PART C GOES HERE
                if (email.toLowerCase() === correctEmail && password === correctPassword) {
            loginMessage.textContent = "Login successful! Redirecting...";
            loginMessage.className = "login-message success";
 
            setTimeout(function () {
                window.location.href = "index.html";
            }, 1500);
        } else {
            loginMessage.textContent = "Wrong email or password. Please try again.";
            loginMessage.className = "login-message fail";
        }

        if (toggleButton && passwordInput) {
    toggleButton.addEventListener("click", function () {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleButton.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            toggleButton.textContent = "Show";
        }
    });
}

 
    });
}
