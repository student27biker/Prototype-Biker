// Grab the ID from the URL (e.g., newsArticle.html?id=2)
const urlParams = new URLSearchParams(window.location.search);
const articleId = parseInt(urlParams.get('id'));

// Find the article in the database
const article = allNews.find(a => a.id === articleId);

// Render the article details if it exists
if (article) {
    // 1. Set the title
    document.getElementById('articleTitle').textContent = article.title;
    
    // 2. Format and set the date (DD/MM/YYYY)
    const formattedDate = new Date(article.uploadDate).toLocaleDateString('en-GB');
    document.getElementById('articleDate').textContent = `Date Posted: ${formattedDate}`;
    
    // 3. Set the content
    document.getElementById('articleContent').textContent = article.content;
    
    // 4. Set the image
    const imgElement = document.getElementById('articleImg');
    imgElement.src = article.image;
    imgElement.alt = article.title;
} else {
    // Fallback if someone types a bad ID in the URL
    document.getElementById('articleTitle').textContent = "Article Not Found";
    document.getElementById('articleLayout').style.display = 'none';
}