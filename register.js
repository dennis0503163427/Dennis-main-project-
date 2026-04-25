const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // 1. Get password values for comparison
        let password = document.getElementById("password").value;
        let confirm = document.getElementById("confirmPassword").value;

        // 2. Simple Validation
        if (password.length < 6) {
            alert("Password must be at least 6 characters long!");
            return;
        }

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        // 3. Create the user object
        // I added .trim() to email and phone to prevent accidental spaces
        let user = {
            name: document.getElementById("name").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: password,
            security: [
                {
                    question: document.getElementById("q1").value,
                    answer: document.getElementById("a1").value.trim().toLowerCase()
                },
                {
                    question: document.getElementById("q2").value,
                    answer: document.getElementById("a2").value.trim().toLowerCase()
                }
            ]
        };

        // 4. Save to LocalStorage
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful!");
        
        // 5. Redirect to Login page
        window.location.href = "index.html";
    });
}