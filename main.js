// This is the logic for the registered bike section, deciding what gets displayed

// Grab the empty container from the HTML
const galleryContainer = document.getElementById('bikeGallery');

// Sort the bikes array by dateAdded (Newest first)
allBikes.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

// Get only the first 4 bikes
const recentBikes = allBikes.slice(0, 4);

// Loop through the 4 bikes and create the HTML for each
recentBikes.forEach(bike => {
    // Create a new div for the card
    const card = document.createElement('div');
    card.className = 'bikeCard';

    // Fill the card with the image, title, and description
    card.innerHTML = `
        <img src="${bike.image}" alt="${bike.name}" class="bikeImage">
        <h3>${bike.name}</h3>
        <p>${bike.description}</p>
    `;

    // Add the card to the gallery container
    galleryContainer.appendChild(card);
});