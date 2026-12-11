// Logic to render the 3 most recent events
function renderEvents() {
    const container = document.getElementById('eventsGallery');
    if (!container) return;

    // Sort newest first
    allEvents.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    
    // Take the top 3
    const recentEvents = allEvents.slice(0, 3);

    recentEvents.forEach(item => {
        // Changed from a div to an anchor tag to make it clickable
        const card = document.createElement('a');
        card.href = `event.html?id=${item.id}`;
        card.className = 'eventCard';
        card.style.textDecoration = 'none'; // Keeps text styling clean
        card.style.color = 'inherit';
        
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="eventImg">
            <div class="eventText">
                <h3>${item.title}</h3>
                <span class="dateText">Event Date: ${item.eventDate}</span>
                <p>${item.content}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Run on load
renderEvents();