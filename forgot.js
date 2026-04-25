// This wrapper ensures the code only runs if the form actually exists on the page
const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
    forgotForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // 1. Retrieve the stored user from localStorage
        let user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("No account found! Please register first.");
            return;
        }

        // 2. Get the values from your HTML inputs
        let input = document.getElementById("userInput").value.trim();
        let ans1 = document.getElementById("ans1").value.trim().toLowerCase();
        let ans2 = document.getElementById("ans2").value.trim().toLowerCase();
        let newPass = document.getElementById("newPass").value;

        // 3. Validation: Make sure password isn't too short
        if (newPass.length < 6) {
            alert("New password must be at least 6 characters.");
            return;
        }

        // 4. Match credentials against the stored user object
        // Note: This assumes your user object has a .security array with .answer properties
        if (
            (input === user.email || input === user.phone) &&
            user.security && 
            ans1 === user.security[0].answer.toLowerCase() &&
            ans2 === user.security[1].answer.toLowerCase()
        ) {
            // Update the password in the object
            user.password = newPass;
            
            // Save the updated user back to localStorage
            localStorage.setItem("user", JSON.stringify(user));

            alert("Password changed successfully!");
            window.location.href = "index.html"; // Redirect to login
        } else {
            alert("Incorrect details! Please check your Email/Phone and Security Answers.");
        }
    });
}