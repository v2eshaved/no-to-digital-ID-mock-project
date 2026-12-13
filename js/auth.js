document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    // Send authentication requests to Python
    async function authenticate(endpoint, email, password) {

        const response = await fetch(endpoint, {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        // Read the response safely
        const text = await response.text();

        if (!text.trim()) {
            throw new Error(
                "The server returned an empty response."
            );
        }

        let data;

        try {
            data = JSON.parse(text);
        } catch (error) {
            throw new Error(
                "The server returned invalid JSON."
            );
        }

        if (!response.ok) {
            throw new Error(
                data.error || "Authentication failed."
            );
        }

        return data;
    }

    // LOGIN
    if (loginForm) {

        loginForm.addEventListener("submit", async function (e) {

            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            try {

                const user = await authenticate(
                    "/api/login",
                    email,
                    password
                );

                alert("Login successful!");

                console.log("Logged in:", user.email);

                window.location.href = "index.html";

            } catch (error) {

                alert(error.message);

            }
        });
    }

    // SIGN UP
    if (signupForm) {

        signupForm.addEventListener("submit", async function (e) {

            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            if (password.length < 12) {
                alert("Password must contain at least 12 characters.");
                return;
            }

            try {

                const user = await authenticate(
                    "/api/signup",
                    email,
                    password
                );

                alert("Account created successfully!");

                console.log("Registered:", user.email);

                window.location.href = "index.html";

            } catch (error) {

                alert(error.message);

            }
        });
    }

});