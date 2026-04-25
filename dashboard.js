// 1. Get user data and login status from localStorage
const user = JSON.parse(localStorage.getItem("user"));
const isLoggedIn = localStorage.getItem("isLoggedIn");

// 2. Protect page: redirect if not logged in or user data missing
if (!user || isLoggedIn !== "true") {
    window.location.href = "index.html";
} else {
    // 3. Display user name safely (only if element exists)
    const userNameElement = document.getElementById("userName");

    if (userNameElement) {
        userNameElement.textContent = user.name;
    }
}

// 4. Logout function
function logout() {
    // Clear login status only
    localStorage.removeItem("isLoggedIn");

    alert("Logged out successfully!");

    // Redirect to login page
    window.location.href = "index.html";
}