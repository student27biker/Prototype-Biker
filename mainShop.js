// Grab elements
const gallery = document.getElementById('productGallery');
const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('filterSelect');
const sortSelect = document.getElementById('sortSelect');
const pageTitle = document.getElementById('pageTitle');

// Global state to track what is currently being displayed
let currentSearch = '';
let currentCategory = 'all';
let currentSort = 'newest';

// Check the URL for a category parameter
const urlParams = new URLSearchParams(window.location.search);
const urlCategory = urlParams.get('category');

if (urlCategory) {
    currentCategory = urlCategory;
    filterSelect.value = urlCategory; // Set the dropdown to match
    // Capitalize the first letter for the title
    pageTitle.textContent = urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1) + " Results";
}

// The main rendering function
function renderShop() {
    // Start with the full database
    let items = [...allMerch];

    // Apply Search Filter
    if (currentSearch !== '') {
        items = items.filter(item => 
            item.name.toLowerCase().includes(currentSearch.toLowerCase()) || 
            item.description.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }

    // Apply Category Filter
    if (currentCategory !== 'all') {
        items = items.filter(item => item.category === currentCategory);
    }

    // Apply Sorting
    if (currentSort === 'newest') {
        items.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    } else if (currentSort === 'price-low') {
        items.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        items.sort((a, b) => b.price - a.price);
    }

    // Render to the page
    gallery.innerHTML = ''; // Clear existing cards

    if (items.length === 0) {
        gallery.innerHTML = '<p style="color: white; font-size: 20px;">No products found matching your criteria.</p>';
        return;
    }

    items.forEach(item => {
        const card = document.createElement('a');
        card.href = `item.html?id=${item.id}`; // Links to the new page
        card.className = 'shopCard';
        card.style.textDecoration = 'none'; // Ensures text stays black
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="shopCardImg">
            <h3>${item.name}</h3>
            <p class="shopPrice">£${item.price.toFixed(2)}</p>
            <p class="shopDesc">${item.description}</p>
        `;
        gallery.appendChild(card);
    });
}

// Add Event Listeners for interactivity
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderShop();
});

filterSelect.addEventListener('change', (e) => {
    currentCategory = e.target.value;
    
    // Update the page title dynamically
    if (currentCategory === 'all') {
        pageTitle.textContent = "Search Results";
    } else {
        pageTitle.textContent = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1) + " Results";
    }
    
    renderShop();
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderShop();
});

//Initial Render on Page Load
renderShop();