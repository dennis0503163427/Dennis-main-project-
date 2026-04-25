document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            // Select inputs by the new IDs we added to the HTML
            const userField = document.getElementById("loginUser");
            const passField = document.getElementById("loginPass");

            if (!userField || !passField) {
                console.error("Could not find login input fields. Check your HTML IDs.");
                return;
            }

            let username = userField.value.trim();
            let password = passField.value;

            // Get the user data you saved during registration
            let storedUser = JSON.parse(localStorage.getItem("user"));

            if (storedUser) {
                // Check if username matches email OR phone, and password matches
                if ((username === storedUser.email || username === storedUser.phone) && password === storedUser.password) {
                    alert("Login Successful!");
                    localStorage.setItem("isLoggedIn", "true");
                    window.location.href = "dashboard.html";
                } else {
                    alert("Invalid username or password!");
                }
            } else {
                alert("No account found! Please register first.");
            }
        });
    }
});