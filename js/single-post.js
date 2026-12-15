
//reading the url
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

//get posts
const posts = JSON.parse(localStorage.getItem("posts")) || [];


//gets the right post
const post = posts.find((post) => {
  return post.id === postId
});

//get my elements
const postTitle = document.getElementById("post-title");
const postAuthor = document.getElementById("post-author");
const postDate = document.getElementById("post-date");
const postImage = document.getElementById("post-image");
const postContent = document.getElementById("post-content");

//check post in the storage
if (!post) {
	document.querySelector(".full-article").innerHTML = "<h1>Post not found</h1><p>This article may have been deleted or does not exist.</p>";
} else {
	//display article details
	postTitle.textContent = post.title;
	postAuthor.textContent = `By ${post.author}`;
    postDate.textContent = new Date(post.date).toLocaleDateString();

    postImage.src = post.image;
    postImage.alt = post.title;

    postContent.textContent = post.content;
}