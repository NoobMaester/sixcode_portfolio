
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");



//get posts and the losgged in user
const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
const posts = JSON.parse(localStorage.getItem("posts")) || [];

const post = posts.find((post) => {
  return post.id === postId && post.authorId === currentUser?.id;
});



//select fields
const titleInput = document.getElementById("title");
const imageInput = document.getElementById("image");
const contentInput = document.getElementById("content");
const currentImage = document.getElementById("current-image")

if (!currentUser) {
  window.location.href = "../login.html";
} else if (!post) {
  alert("Post not found or you don't have permission to edit it.");
  window.location.href = "index.html";
} else {
  titleInput.value = post.title;
  contentInput.value = post.content;
  currentImage.src = post.image;

  //submit
  const form = document.getElementById("editPostForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const updatedTitle = titleInput.value.trim();
    const updatedContent = contentInput.value.trim();
    const imageFile = imageInput.files[0];

    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        return
      }

      if (imageFile.size > 1024 * 1024) {
        alert("Image must be smaller than 1MB.");
        return;
      }
    }

    //update the post using selected image or keep the existing one
    function updatePost(updatedImage){

      // Get the latest posts from Local Storage
      const latestPosts = JSON.parse(localStorage.getItem("posts")) || [];

      // Find the post we want to update
      const postIndex = latestPosts.findIndex((post)=> {
        return post.id === postId && post.authorId === currentUser.id;
      });
      if (postIndex === -1) {
        alert("Post not found you don't have permission to edit it.");
        return;
      }

      // Update the post
      latestPosts[postIndex] = {
        ...latestPosts[postIndex],
        title: updatedTitle,
        image: updatedImage,
        content: updatedContent
      };

      // Save the updated collection
      localStorage.setItem("posts", JSON.stringify(latestPosts));
      alert("Post updated successfully");
      window.location.href = "index.html";
    }

    if (imageFile) {
            const reader = new FileReader();

            reader.onload = () => {
                updatePost(reader.result);
            };

            reader.onerror = () => {
                alert("There was a problem reading the selected image.");
            };

            reader.readAsDataURL(imageFile);
        } else {
            //keep the existing image
            updatePost(post.image);
        }    
  });
}
