// 1. Grab the ID from the URL (e.g., event.html?id=2)
const urlParams = new URLSearchParams(window.location.search);
const eventId = parseInt(urlParams.get('id'));

// 2. Find the event in the database
const eventItem = allEvents.find(e => e.id === eventId);

// 3. Render the event details if it exists
if (eventItem) {
    // Set the title
    document.getElementById('eventTitle').textContent = eventItem.title;
    
    // Format and set the upload date
    const uploadDate = new Date(eventItem.uploadDate).toLocaleDateString('en-GB');
    document.getElementById('eventUploadDate').textContent = uploadDate;
    
    // Set the event date
    document.getElementById('eventDate').textContent = eventItem.eventDate;
    
    // Set the content
    document.getElementById('eventContent').textContent = eventItem.content;
    
    // Set the image
    const imgElement = document.getElementById('eventImg');
    imgElement.src = eventItem.image;
    imgElement.alt = eventItem.title;
} else {
    // Fallback if the event ID doesn't exist
    document.getElementById('eventTitle').textContent = "Event Not Found";
    document.getElementById('eventLayout').style.display = 'none';
    document.getElementById('registerSection').style.display = 'none';
}

// 4. Handle the "Register Your Interest" form
const eventForm = document.getElementById('eventForm');
const successMessage = document.getElementById('successMessage');

if (eventForm) {
    eventForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop page reload

        // Get values
        const nameValue = document.getElementById('name').value;
        const phoneValue = document.getElementById('phone').value;

        // Log to console (simulating database save)
        console.log(`Registered interest for ${eventItem.title}`, { name: nameValue, phone: phoneValue });

        // Clear the form
        eventForm.reset();

        // Show success message
        successMessage.style.display = 'block';

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    });
}