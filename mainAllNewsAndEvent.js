// Tag each item so we know if it's news or an event
const newsWithType = allNews.map(item => ({ ...item, type: 'news' }));
const eventsWithType = allEvents.map(item => ({ ...item, type: 'event' }));

//Combine them into one big array
const combinedData = [...newsWithType, ...eventsWithType];

// Sort by upload date (newest first)
combinedData.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));

//Render to the page
const container = document.getElementById('combinedGallery');

if (container) {
    combinedData.forEach(item => {
        // Determine the link based on the type
        let link = '';
        if (item.type === 'news') {
            link = `newsArticle.html?id=${item.id}`;
        } else {
            link = `event.html?id=${item.id}`;
        }

        // If it's an event, prepare the extra date text
        let eventDateHTML = '';
        if (item.type === 'event') {
            eventDateHTML = `<p class="eventDateText">Date: ${item.eventDate}</p>`;
        }

        // Create the card
        const card = document.createElement('a');
        card.href = link;
        card.className = 'viewCard';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="viewCardImg">
            <h3>${item.title}</h3>
            ${eventDateHTML}
            <p class="viewDesc">${item.content}</p>
        `;
        
        container.appendChild(card);
    });
}