//logic to make a dynamic page based on what user has clicked

//Grab the ID from the URL
const urlParams = new URLSearchParams(window.location.search);
const itemId = parseInt(urlParams.get('id'));

//Find the item in the database
const item = allMerch.find(i => i.id === itemId);

//Render the item details if it exists
if (item) {
    document.getElementById('itemHeader').textContent = item.name;
    document.getElementById('itemName').textContent = item.name;
    document.getElementById('itemCategory').textContent = item.category;
    document.getElementById('itemPrice').textContent = `£${item.price.toFixed(2)}`;
    document.getElementById('itemDesc').textContent = item.description;
    
    const imgElement = document.getElementById('itemImg');
    imgElement.src = item.image;
    imgElement.alt = item.name;
}

// Handle trolley logic
const addToTrolleyBtn = document.getElementById('addToTrolleyBtn');

addToTrolleyBtn.addEventListener('click', () => {
    if (!item) return;

    // Get the existing trolley from localStorage or make an empty array
    let trolley = JSON.parse(localStorage.getItem('bikerTrolley')) || [];

    // Check if item is already in the trolley
    const existingItemIndex = trolley.findIndex(trolleyItem => trolleyItem.id === item.id);

    if (existingItemIndex > -1) {
        // If it exists just increase the quantity
        trolley[existingItemIndex].quantity += 1;
    } else {
        // If it's new, add it to the array with a quantity of 1
        trolley.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }

    // Save the updated trolley back to localStorage
    localStorage.setItem('bikerTrolley', JSON.stringify(trolley));

    // Change button text temporarily to show success
    addToTrolleyBtn.textContent = "Added to Trolley!";
    addToTrolleyBtn.style.backgroundColor = "#141301"; 
    addToTrolleyBtn.style.color = "#fff";

    setTimeout(() => {
        addToTrolleyBtn.textContent = "Add to Trolley";
        addToTrolleyBtn.style.backgroundColor = "#B80C09"; // Resets to the brand red
        addToTrolleyBtn.style.color = "#fff";
    }, 2000);
});