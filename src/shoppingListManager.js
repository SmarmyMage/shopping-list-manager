// shoppingListManager.js
const shoppingList = [];

function addItem(item) {
    if (typeof item === 'string' && item.trim()) {
        shoppingList.push(item.trim());
    }
}

function removeItem(index) {
    if (index >= 0 && index < shoppingList.length) {
        shoppingList.splice(index, 1);
    }
}

function getItems() {
    return shoppingList;
}

function clearList() {
    shoppingList.length = 0;
}

// Function to add a hardcoded item (called by the button)
window.addNewItem = function() {
    addItem('Milk');
    console.log('Added Milk. Current list:', getItems());
};

// Function to display items
window.displayItems = function() {
    const container = document.getElementById('list-container');
    container.innerHTML = ''; // Clear existing list

    const items = getItems();
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
         container.appendChild(li);
    });
};

module.exports = { addItem, removeItem, getItems, clearList };