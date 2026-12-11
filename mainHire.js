// Mock database to store Hire bookings
const allHireBookings = [];

// Grab the form and the success message elements
const hireForm = document.getElementById('hireForm');
const successMessage = document.getElementById('successMessage');

// Listen for the form submission
hireForm.addEventListener('submit', function(event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Get the values from the form
    const nameValue = document.getElementById('name').value;
    const bikeValue = document.getElementById('bike').value;
    const dateValue = document.getElementById('date').value;
    const phoneValue = document.getElementById('phone').value;

    // Create an object with the form data
    const newBooking = {
        name: nameValue,
        desiredBike: bikeValue,
        preferredDate: dateValue,
        phoneNumber: phoneValue,
        dateSubmitted: new Date().toLocaleString()
    };

    // Save to mock database
    allHireBookings.push(newBooking);

    // Log to the console so you can see it worked rem Press F12
    console.log("Hire Booking Saved!", newBooking);

    // Clear the form inputs
    hireForm.reset();

    // Show the success message
    successMessage.style.display = 'block';

    // Hide the success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
});