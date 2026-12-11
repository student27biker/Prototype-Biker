// Logic to render the two most recent news stories
function renderNews() {
    const container = document.getElementById('newsGallery');
    if (!container) return;

    // Sort newest first
    allNews.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    
    // Take the top 2
    const recentNews = allNews.slice(0, 2);

    recentNews.forEach(item => {
        const formattedDate = new Date(item.uploadDate).toLocaleDateString('en-GB', { 
            day: 'numeric', month: 'short', year: 'numeric' 
        });

        // Changed from a div to an anchor tag to make it clickable
        const card = document.createElement('a');
        card.href = `newsArticle.html?id=${item.id}`;
        card.className = 'newsCard';
        card.style.textDecoration = 'none'; // Keeps text styling clean
        card.style.color = 'inherit';
        
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="newsImg">
            <div class="newsText">
                <h3>${item.title}</h3>
                <span class="dateText">Posted: ${formattedDate}</span>
                <p>${item.content}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Run on load
renderNews();