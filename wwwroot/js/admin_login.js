
document.addEventListener("DOMContentLoaded", function () {

    const passwordInput =
        document.getElementById("passwordInput");

    const passwordToggle =
        document.getElementById("passwordToggle");

    const loginForm =
        document.getElementById("loginForm");

    const loginButton =
        document.getElementById("loginButton");


    // =====================================
    // 1. SHOW / HIDE PASSWORD
    // =====================================

    passwordToggle?.addEventListener("click", function () {

        if (!passwordInput) return;

        const isPassword =
            passwordInput.type === "password";

        passwordInput.type =
            isPassword ? "text" : "password";

        passwordToggle.setAttribute(
            "aria-label",
            isPassword ? "Hide password" : "Show password"
        );

        passwordToggle.setAttribute(
            "aria-pressed",
            String(isPassword)
        );

        passwordToggle.innerHTML = isPassword
            ? `
                <svg viewBox="0 0 24 24">
                    <path d="m3 3 18 18"/>
                    <path d="M10.6 10.7a2 2 0 0 0 2.7 2.7"/>
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3 3.8"/>
                    <path d="M6.2 6.2C3.5 8.1 2 12 2 12s3.5 7 10 7a11 11 0 0 0 5-1.2"/>
                </svg>
            `
            : `
                <svg viewBox="0 0 24 24">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
            `;

    });


    // =====================================
    // 2. LOADING ANIMATION
    // =====================================

    function setLoading(isLoading) {

        if (!loginButton) return;

        loginButton.disabled = isLoading;

        loginButton.classList.toggle(
            "loading",
            isLoading
        );

        loginButton.setAttribute(
            "aria-busy",
            String(isLoading)
        );

        const buttonText =
            loginButton.querySelector(".button-text");

        if (buttonText) {

            buttonText.textContent = isLoading
                ? "Signing in..."
                : "Sign in to dashboard";

        }

    }


    // =====================================
    // 3. SUBMIT LOGIN FORM
    // =====================================

    loginForm?.addEventListener("submit", function (event) {

        if (event.defaultPrevented ||
            !loginForm.checkValidity()) {
            return;
        }

        setLoading(true);

    });


    // =====================================
    // 4. RESET LOADING
    // =====================================

    window.addEventListener("pageshow", function () {

        setLoading(false);

    });

});
