// Grab elements
const trolleyGallery = document.getElementById('trolleyGallery');
const trolleyTotal = document.getElementById('trolleyTotal');
const emptyMessage = document.getElementById('emptyMessage');
const paymentSection = document.getElementById('paymentSection');
const submitPaymentBtn = document.getElementById('submitPaymentBtn');

// Get trolley from localStorage
let trolley = JSON.parse(localStorage.getItem('bikerTrolley')) || [];

// Function to render the trolley
function renderTrolley() {
    trolleyGallery.innerHTML = ''; // Clear current display
    
    if (trolley.length === 0) {
        // Show empty message, hide payment stuff
        emptyMessage.style.display = 'block';
        paymentSection.style.display = 'none';
        trolleyGallery.style.display = 'none';
        return;
    }

    // Hide empty message, show payment stuff
    emptyMessage.style.display = 'none';
    paymentSection.style.display = 'block';
    trolleyGallery.style.display = 'grid';

    let totalPrice = 0;

    trolley.forEach(item => {
        // Calculate total
        totalPrice += (item.price * item.quantity);

        // Render item card
        const card = document.createElement('div');
        card.className = 'trolleyItem';
        
        // If quantity > 1 add it to the name
        const quantityText = item.quantity > 1 ? ` (x${item.quantity})` : '';

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="trolleyItemImg">
            <h3>${item.name}${quantityText}</h3>
        `;
        trolleyGallery.appendChild(card);
    });

    // Update Total text
    trolleyTotal.textContent = `£${totalPrice.toFixed(2)}`;
}

// Initial render
renderTrolley();

// Handle Payment Button Click
submitPaymentBtn.addEventListener('click', () => {
    // Change button appearance
    submitPaymentBtn.textContent = "Payment Successful!";
    submitPaymentBtn.style.backgroundColor = "#155724"; // Dark green for success
    submitPaymentBtn.style.color = "#fff";
    submitPaymentBtn.disabled = true; // Prevent multiple clicks

    // Clear the trolley data
    localStorage.removeItem('bikerTrolley');
    
    // clear the visual trolley after a short delay so they see the success message
    setTimeout(() => {
        trolley = []; // Empty the local array
        renderTrolley(); // Rerender
        
        // Reset button for future use
        submitPaymentBtn.textContent = "Submit Payment";
        submitPaymentBtn.style.backgroundColor = "#B80C09";
        submitPaymentBtn.disabled = false;
    }, 1500);
});