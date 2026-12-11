// Mock database to store Maintenance bookings
const allMaintenanceBookings = [];

// Grab the form and the success message elements
const maintenanceForm = document.getElementById('maintenanceForm');
const successMessage = document.getElementById('successMessage');

// Listen for the form submission
maintenanceForm.addEventListener('submit', function(event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Get the values from the form
    const nameValue = document.getElementById('name').value;
    const makeValue = document.getElementById('make').value;
    const modelValue = document.getElementById('model').value;
    const plateValue = document.getElementById('plate').value;
    const dateValue = document.getElementById('date').value;
    const phoneValue = document.getElementById('phone').value;
    const typeValue = document.getElementById('maintenanceType').value;

    // Create an object with the form data
    const newBooking = {
        name: nameValue,
        bikeMake: makeValue,
        bikeModel: modelValue,
        licensePlate: plateValue,
        preferredDate: dateValue,
        phoneNumber: phoneValue,
        maintenanceType: typeValue,
        dateSubmitted: new Date().toLocaleString()
    };

    // Save to mock database
    allMaintenanceBookings.push(newBooking);

    // Log to the console so you can see it worked rem Press F12
    console.log("Maintenance Booking Saved!", newBooking);

    // Clear the form inputs
    maintenanceForm.reset();

    // Show the success message
    successMessage.style.display = 'block';

    // Hide the success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
});