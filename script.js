// Vintage Blog Search Functionality

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const postsContainer = document.getElementById('postsContainer');
    const posts = Array.from(postsContainer.querySelectorAll('.post'));
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            
            posts.forEach(post => {
                const title = post.querySelector('.post-title').textContent.toLowerCase();
                const content = post.querySelector('.post-content').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || content.includes(searchTerm)) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    }
});

// Sample function to add new posts dynamically (optional)
function addPost(title, date, content) {
    const postsContainer = document.getElementById('postsContainer');
    const article = document.createElement('article');
    article.className = 'post';
    
    article.innerHTML = `
        <h2 class="post-title">] ${title}</h2>
        <p class="post-date">${date}</p>
        <p class="post-content">${content}</p>
    `;
    
    postsContainer.appendChild(article);
}