const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "../login.html";
} else {
    const form = document.getElementById("createPostForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Get the values when the form is submitted
        const title = document.getElementById("title").value.trim();
        //const image = document.getElementById("image").value.trim();
        const imageFile = document.getElementById("image").files[0];
        const content = document.getElementById("content").value.trim();

        if (!imageFile) {
            alert("Please select a featured image.");
        }
        if (!imageFile.type.startsWith("image/")) {
            alert("Please select a valid image file.");
        }

        if (imageFile.size > 1024 * 1024) {
        alert("Image must be smaller than 1MB.");
        return;
        }

        const reader = new FileReader();



        // Get existing posts
        const posts = JSON.parse(localStorage.getItem("posts")) || [];

        // Create a new post object


        reader.onload = () => {
        const posts = JSON.parse(localStorage.getItem("posts")) || [];

        const newPost = {
            id: Date.now().toString(),
            title,
            image: reader.result,
            content,
            author: currentUser.name,
            authorId: currentUser.id,
            date: new Date().toISOString()
        };

        // Add the new post to the collection
        posts.push(newPost);

        // Save the updated collection
        localStorage.setItem("posts", JSON.stringify(posts));
        alert("Post created successfully!");
        
        // Return to the dashboard
        window.location.href = "index.html";
      };
      reader.readAsDataURL(imageFile);
    });
}