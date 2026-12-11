// Mock database to store MOT bookings in the browser memory similar to contact logic
const allBookings = [];

// Grab the form and the success message elements
const motForm = document.getElementById('motForm');
const successMessage = document.getElementById('successMessage');

// Listen for the form submission
motForm.addEventListener('submit', function(event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Get the values from the form
    const nameValue = document.getElementById('name').value;
    const makeValue = document.getElementById('make').value;
    const modelValue = document.getElementById('model').value;
    const plateValue = document.getElementById('plate').value;
    const dateValue = document.getElementById('date').value;
    const phoneValue = document.getElementById('phone').value;

    // Create an object with the form data
    const newBooking = {
        name: nameValue,
        bikeMake: makeValue,
        bikeModel: modelValue,
        licensePlate: plateValue,
        preferredDate: dateValue,
        phoneNumber: phoneValue,
        dateSubmitted: new Date().toLocaleString()
    };

    // Save to mock database
    allBookings.push(newBooking);

    // Log to the console so you can see it worked rem Press F12
    console.log("MOT Booking Saved!", newBooking);

    // Clear the form inputs
    motForm.reset();

    // Show the success message
    successMessage.style.display = 'block';

    // Hide the success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
});