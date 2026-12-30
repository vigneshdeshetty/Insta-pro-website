const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("error");

    error.textContent = "";

    if (username === "") {
        error.textContent = "Please enter your username or email.";
        return;
    }

    if (password === "") {
        error.textContent = "Please enter your password.";
        return;
    }

    if (password.length < 6) {
        error.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    // Demo navigation only.
    // Credentials are not saved or sent anywhere.
    window.location.href = "error.html";
});