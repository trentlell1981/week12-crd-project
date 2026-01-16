// Base URL for the json-server API that stores our items
const API_URL = 'http://localhost:3000/items';

// Fetches all items from the API using a GET request
// This function is responsible for loading data from the server
async function getItems() {
  try {
    const response = await fetch(API_URL);
    const items = await response.json();

    // Pass the retrieved items to the render function
    renderItems(items);
  } catch (error) {
    console.error('Failed to load items:', error);
  }
}

// Renders the list of items to the DOM
// Clears the existing list and rebuilds it based on API data
function renderItems(items) {
  const list = document.getElementById('itemList');
  list.innerHTML = '';

  items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    // Display the item name
    const nameSpan = document.createElement('span');
    nameSpan.textContent = item.name;

    // Create a delete button for each item
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = 'Delete';

    // When clicked, delete the item using its unique ID
    deleteBtn.addEventListener('click', () => {
      deleteItem(item.id);
    });

    li.appendChild(nameSpan);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Sends a POST request to the API to create a new item
// After creating the item, the list is refreshed
async function addItem(name) {
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name })
    });

    // Reload items so the new one appears on the page
    getItems();
  } catch (error) {
    console.error('Failed to add item:', error);
  }
}

// Sends a DELETE request to remove an item by its ID
// After deletion, the list is refreshed
async function deleteItem(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    getItems();
  } catch (error) {
    console.error('Failed to delete item:', error);
  }
}

// Handles form submission for adding new items
// Prevents the default page refresh behavior
document.getElementById('itemForm').addEventListener('submit', event => {
  event.preventDefault();

  const input = document.getElementById('itemName');
  const name = input.value.trim();

  // Only add the item if the input is not empty
  if (name !== '') {
    addItem(name);
    input.value = '';
  }
});

// Load items from the API when the page first loads
getItems();
