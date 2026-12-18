
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    
    try {
        message.textContent = "Logging in...";
        message.classList.remove("error", "success");
        
        const result = await apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });

        localStorage.setItem("token", result.token);

        const userResult = await apiRequest("/auth/me");

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(userResult.data)
        );


        message.textContent = "Login successful!";
        
        message.classList.add("success");

        form.reset();

        window.location.href = "/dashboard/index.html";
        
    } catch (error) {
        message.textContent = error.message;
        message.classList.add("error");
    }
});