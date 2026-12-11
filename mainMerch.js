function renderMerchCategory(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error("Container not found: " + containerId);
        return;
    }

    // Filter by category
    const items = allMerch.filter(item => item.category === category);

    // Sort by upload date
    items.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));

    // Take only the first three
    const topThree = items.slice(0, 3);

    // Render each card image and name
    topThree.forEach(item => {
        const card = document.createElement('a');
        card.href = `item.html?id=${item.id}`;
        card.className = 'productCard';
        card.style.textDecoration = 'none';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="merchCardImg">
            <h3>${item.name}</h3>
        `;
        container.appendChild(card);
    });
}

// For page loading
renderMerchCategory('helmets', 'helmetsGallery');
renderMerchCategory('badges',  'badgesGallery');
renderMerchCategory('gloves',  'glovesGallery');