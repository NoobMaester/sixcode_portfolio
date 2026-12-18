
const form = document.getElementById("createPostForm");

// Require a login token
if (!localStorage.getItem("token")) {
    window.location.href = "../login.html";
} else {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const content = document.getElementById("content").value.trim();
        const imageFile = document.getElementById("image").files[0];

        if (!title || !content) {
            alert("Please complete all required fields.");
            return;
        }

        if (!imageFile) {
            alert("Please select a featured image.");
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(imageFile.type)) {
            alert("Please select a JPG, PNG, or WEBP image.");
            return;
        }

        if (imageFile.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5MB.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", content);
        formData.append("image", imageFile);

        try {
            const submitButton = form.querySelector('[type="submit"]');
            submitButton.disabled = true;

            await apiRequest("/blogs", {
                method: "POST",
                body: formData
            });

            alert("Post created successfully!");
            window.location.href = "./index.html";

        } catch (error) {
            console.error("Post creation failed:", error);
            alert(error.message);
        } finally {
            const submitButton = form.querySelector('[type="submit"]');
            if (submitButton) submitButton.disabled = false;
        }
    });
}
