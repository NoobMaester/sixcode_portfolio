
const blogPosts = document.getElementById("blogPosts");

// Retrieve all published posts
let posts = [];

async function fetchPosts() {
    try {
        const result = await apiRequest("/blogs");
        posts = result.data;
        renderPosts();
    } catch (error) {
        console.error(error);
        blogPosts.textContent = error.message;
    }
}


//sort from newest to old
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

const renderPosts = () => {

if (posts.length === 0) {
    blogPosts.textContent = "No blog posts available yet.";
} else {
    posts.forEach((post) => {
        // Create the card
        const card = document.createElement("li");
        card.classList.add("blog-post");

        // Featured image
        const image = document.createElement("img");
        image.src = post.image_url;
        image.alt = post.title;

        // Post title 
        const title = document.createElement("a");
        title.textContent = post.title;
        title.href = `dashboard/single-post.html?id=${post.id}`;


        // Article excerpt
        const excerpt = document.createElement("p");
        excerpt.textContent = post.description.length > 140
            ? post.description.slice(0, 120) + " ..."
            : post.description;

        // Author and date
        const postInfo = document.createElement("div");
        postInfo.classList.add("post-info");

        const author = document.createElement("span");
        author.textContent = `Author by ${post.author.name}`;

        const date = document.createElement("span");
        date.textContent = new Date(post.created_at).toLocaleDateString();

        postInfo.append(author, date);

        // Assemble the card
        card.append(image, title, excerpt, postInfo);

        blogPosts.appendChild(card);
    });
}
}
fetchPosts();