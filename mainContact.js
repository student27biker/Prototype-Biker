// Mock database to store enquiries in the browsers memory
const allEnquiries = [];

// Grab the form and the success message elements
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

// Listen for the form submission
contactForm.addEventListener('submit', function(event) {
    // Prevent the page from reloading
    event.preventDefault();

    // Get the values from the form
    const nameValue = document.getElementById('name').value;
    const methodValue = document.getElementById('contactMethod').value;
    const detailsValue = document.getElementById('contactDetails').value;
    const enquiryValue = document.getElementById('enquiry').value;

    // Create an object with the form data
    const newEnquiry = {
        name: nameValue,
        contactMethod: methodValue,
        contactDetails: detailsValue,
        enquiry: enquiryValue,
        dateSubmitted: new Date().toLocaleString()
    };

    // Save to mock database
    allEnquiries.push(newEnquiry);

    // Log to the console so you can see it worke, Rem Press F12 
    console.log("Enquiry Saved!", newEnquiry);

    //Clear the form inputs
    contactForm.reset();

    //Show the success message
    successMessage.style.display = 'block';

    //Hide the success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
});