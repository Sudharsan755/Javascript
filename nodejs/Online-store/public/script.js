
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
            <td>
    <button onclick="editProduct(${product.productid})">
        Edit
    </button>
            <button onclick="deleteProduct(${product.productid})">
        Delete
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

//add products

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
        const isEditing=editingProductId !== null;
        const url = isEditing 
        ? `/products/${editingProductId}`
        : '/products';

        const method= isEditing ? 'PUT' : 'POST';

        // Send POST request to backend
        const response = await fetch(url,{
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Product creation failed');
        }

        alert(
            isEditing
            ? 'Product updated successfully!'
            : 'Product added successfully!');

        // Clear form
        productForm.reset();

        editingProductId=null;
        document.getElementById('submitBtn').textContent='Add Product';
        document.getElementById('formTitle').textContent='Add Product';
        document.getElementById('cancelBtn').style.display='none';
        // Reload products from database
        await loadProducts();

    }
    catch(error) {
        console.log('Error:', error.message);
        alert(error.message);
    }

});

let editingProductId=null;

function editProduct(id) {

    // Find the selected product
    const product = products.find(p => p.productid === id);

    if (!product) {
        alert('Product not found');
        return;
    }

    // Get updated values from the user

    editingProductId=id;
    document.getElementById('name').value=product.name;
    document.getElementById('price').value=product.price;
    document.getElementById('quantity').value=product.quantity;
    document.getElementById('description').value=product.description;
    document.getElementById('available').checked=product.available;
    
    //change form heading

    document.getElementById('formTitle').textContent='Edit Product';
    //change button text
    document.getElementById('submitBtn').textContent='Update Product';
    //show cancel button
    document.getElementById('cancelBtn').style.display='inline-block';

    document.getElementById('productForm').scrollIntoView({behavior:'smooth'});
}


// cancel edit

document.getElementById('cancelBtn').addEventListener('click',function(){
    productForm.reset();
    editingProductId = null;
    document.getElementById('formTitle').textContent='Add Product';
    document.getElementById('submitBtn').textContent='Add Product';
    document.getElementById('cancelBtn').style.display='none';

});

//delete in site


async function deleteProduct(id) {

    // Ask confirmation before deleting
    const confirmDelete = confirm(
        'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/products/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Delete failed');
        }

        alert('Product deleted successfully!');

        // Refresh product list and statistics
        await loadProducts();

    }
    catch(error) {
        console.log('Error:', error.message);
        alert(error.message);
    }
}

// Load products when the page opens
loadProducts();