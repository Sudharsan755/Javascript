
// Store all products received from the database
let products = [];

// Function to fetch products from the backend
async function loadProducts() {
    try {
        const response = await fetch('/products');

        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }

        products = await response.json();

        displayProducts();
        updateStatistics();

    } catch (error) {
        console.log('Error:', error.message);
        alert('Unable to load products');
    }
}

// Display products inside the HTML table
function displayProducts() {
    const table = document.getElementById('productTable');

    table.innerHTML = '';

    products.forEach(product => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${product.productid}</td>
            <td>${product.name}</td>
            <td>₹${product.price}</td>
            <td>${product.quantity}</td>
            <td>${product.available ? 'Available' : 'Unavailable'}</td>
            <td>Actions coming soon</td>
            <td>
    <button onclick="editProduct(${product.productid})">
        Edit
    </button>
</td>
        `;

        table.appendChild(row);
    });
}

// Calculate dashboard statistics
function updateStatistics() {
    const total = products.length;

    const available = products.filter(
        product => product.available === true
    ).length;

    const unavailable = total - available;

    document.getElementById('totalProducts').textContent = total;

    document.getElementById('availableProducts').textContent = available;

    document.getElementById('unavailableProducts').textContent = unavailable;
}
// Load products when the page opens
loadProducts();

const productForm = document.getElementById('productForm');

productForm.addEventListener('submit', async function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from the form
    const name = document.getElementById('name').value;
    const price = Number(document.getElementById('price').value);
    const quantity = Number(document.getElementById('quantity').value);
    const description = document.getElementById('description').value;
    const available = document.getElementById('available').checked;

    // Prepare product data
    const productData = {
        name,
        price,
        quantity,
        description,
        available
    };

    try {

        // Send POST request to backend
        const response = await fetch('/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Product creation failed');
        }

        alert('Product added successfully!');

        // Clear form
        productForm.reset();

        // Reload products from database
        loadProducts();

    }
    catch(error) {
        console.log('Error:', error.message);
        alert(error.message);
    }

});

async function editProduct(id) {

    // Find the selected product
    const product = products.find(p => p.productid === id);

    if (!product) {
        alert('Product not found');
        return;
    }

    // Get updated values from the user
    const name = prompt('Enter product name:', product.name);
    if (name === null) return;

    const price = prompt('Enter price:', product.price);
    if (price === null) return;

    const quantity = prompt('Enter quantity:', product.quantity);
    if (quantity === null) return;

    const description = prompt('Enter description:', product.description);
    if (description === null) return;

    const available = confirm('Is this product available?');

    // Prepare complete product data
    const updatedProduct = {
        name,
        price: Number(price),
        quantity: Number(quantity),
        description,
        available
    };

    try {
        const response = await fetch(`/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Update failed');
        }

        alert('Product updated successfully!');

        // Refresh the product table
        loadProducts();

    }
    catch(error) {
        console.log('Error:', error.message);
        alert(error.message);
    }
}



