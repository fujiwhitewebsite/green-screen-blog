// search.js

// Sample data of blog posts
const blogPosts = [
    { id: 1, title: 'First Post', content: 'This is the first blog post.' },
    { id: 2, title: 'Second Post', content: 'This is the second blog post.' },
    { id: 3, title: 'Third Post', content: 'This is the third blog post.' },
];

// Function to search blog posts
function searchPosts(query) {
    return blogPosts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase())
    );
}

// Example usage:
const searchTerm = 'first'; // Replace with desired search term
const results = searchPosts(searchTerm);
console.log(results);