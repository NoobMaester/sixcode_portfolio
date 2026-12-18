
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const titleInput = document.getElementById("title");
const imageInput = document.getElementById("image");
const contentInput = document.getElementById("content");
const currentImage = document.getElementById("current-image");
const form = document.getElementById("editPostForm");

async function loadPost() {
    try {
        if (!localStorage.getItem("token")) {
            window.location.href = "../login.html";
            return;
        }

        // Verify authenticated user
        const userResult = await apiRequest("/auth/me");
        const currentUser = userResult.data;

        // Retrieve post
        const result = await apiRequest(`/blogs/${postId}`);
        const post = result.data;

        // Check post ownership
        if (Number(post.authorId) !== Number(currentUser.id)) {
            alert("You don't have permission to edit this post.");
            window.location.href = "index.html";
            return;
        }

        // Populate form
        titleInput.value = post.title;
        contentInput.value = post.description;
        currentImage.src = post.image_url || "";

    } catch (error) {
        console.error("Failed to load post:", error);
        alert(error.message);
        window.location.href = "index.html";
    }
}

loadPost();

// Submit updated post
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updatedTitle = titleInput.value.trim();
    const updatedContent = contentInput.value.trim();
    const imageFile = imageInput.files[0];

    if (!updatedTitle || !updatedContent) {
        alert("Please complete all required fields.");
        return;
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (imageFile && !allowedTypes.includes(imageFile.type)) {
        alert("Please select a JPG, PNG, or WEBP image.");
        return;
    }

    if (imageFile && imageFile.size > 5 * 1024 * 1024) {
        alert("Image must be smaller than 5MB.");
        return;
    }

    const formData = new FormData();
    formData.append("title", updatedTitle);
    formData.append("description", updatedContent);

    if (imageFile) {
        formData.append("image", imageFile);
    }

    try {
        const submitButton = form.querySelector('[type="submit"]');
        submitButton.disabled = true;

        await apiRequest(`/blogs/${postId}`, {
            method: "PUT",
            body: formData
        });

        alert("Post updated successfully!");
        window.location.href = "./index.html";

    } catch (error) {
        console.error("Post update failed:", error);
        alert(error.message);
    } finally {
        const submitButton = form.querySelector('[type="submit"]');
        if (submitButton) submitButton.disabled = false;
    }
});
