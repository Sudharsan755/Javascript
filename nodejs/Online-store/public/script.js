requireRole('admin');
let products = [];
let editingProductId = null;
let currentPage=1;
const pageSize=10;
let totalPages=1;

// Load products from backend
async function loadProducts() {
    try {
        const response = await authFetch(
        `/products?page=${currentPage}&limit=${pageSize}`
    );
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch products');
        }

        // Backend returns paginated data
        products = data.products;
        totalPages = Math.max(1,data.totalPages);
        
        displayProducts();
        updateStatistics(data.statistics);

// Update pagination information
        document.getElementById('adminPageInfo').textContent =
    `Page ${currentPage} of ${totalPages}`;

    document.getElementById('prevProductBtn').disabled =
    currentPage === 1;

    document.getElementById('nextProductBtn').disabled =
    currentPage === totalPages;

} catch (error) {
    console.log('Error:', error.message);
    alert('Unable to load products');
}
}

// Display products
function displayProducts() {
    const table = document.getElementById('productTable');

    table.innerHTML = '';

    products.forEach(product => {
        const row = document.createElement('tr');

        const values = [
            product.productid,
            product.name,
            '₹' + product.price,
            product.quantity,
            product.available ? 'Available' : 'Unavailable'
        ];

        values.forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement('td');

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', () => editProduct(product.productid));

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => deleteProduct(product.productid));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// Update product statistics
// Update admin dashboard statistics
function updateStatistics(statistics) {

    document.getElementById('totalProducts').textContent =
    statistics.totalProducts;

    document.getElementById('availableProducts').textContent =
    statistics.availableProducts;

    document.getElementById('unavailableProducts').textContent =
    statistics.unavailableProducts;
}

// Add or update product
const productForm = document.getElementById('productForm');

productForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const productData = {
        name: document.getElementById('name').value.trim(),
        price: Number(document.getElementById('price').value),
        quantity: Number(document.getElementById('quantity').value),
        description: document.getElementById('description').value.trim(),
        available: document.getElementById('available').checked
    };

    try {
        const isEditing = editingProductId !== null;

        const url = isEditing
        ? `/products/${editingProductId}`
        : '/products';

        const method = isEditing ? 'PUT' : 'POST';

        const response = await authFetch(url, {
            method,
            body: JSON.stringify(productData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Operation failed');
        }

        alert(isEditing
            ? 'Product updated successfully!'
            : 'Product added successfully!');

        resetForm();

        await loadProducts();

    } catch (error) {
        alert(error.message);
    }
});

// Edit product
function editProduct(id) {
    const product = products.find(p => p.productid === id);

    if (!product) {
        alert('Product not found');
        return;
    }

    editingProductId = id;

    document.getElementById('name').value = product.name;
    document.getElementById('price').value = product.price;
    document.getElementById('quantity').value = product.quantity;
    document.getElementById('description').value = product.description || '';
    document.getElementById('available').checked = product.available;

    document.getElementById('formTitle').textContent = 'Edit Product';
    document.getElementById('submitBtn').textContent = 'Update Product';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    productForm.scrollIntoView({ behavior: 'smooth' });
}

// Reset form
function resetForm() {
    productForm.reset();

    editingProductId = null;

    document.getElementById('formTitle').textContent = 'Add Product';
    document.getElementById('submitBtn').textContent = 'Add Product';
    document.getElementById('cancelBtn').style.display = 'none';
}

// Cancel edit
document.getElementById('cancelBtn').addEventListener('click', resetForm);

// Delete product
async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    try {
        const response = await authFetch(`/products/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Delete failed');
        }

        alert('Product deleted successfully!');

// Move to previous page if the current page becomes empty
        if (products.length === 1 && currentPage > 1) {
            currentPage--;
        }

        await loadProducts();;

    } catch (error) {
        alert(error.message);
    }
}

// Load order statistics
async function loadOrderStats() {
    try {
        const response = await authFetch('/orders');

        if (!response.ok) {
            throw new Error('Unable to load orders');
        }

        const orders = await response.json();

        document.getElementById('totalOrders').textContent = orders.length;

        const revenue = orders.reduce(
            (sum, order) => sum + Number(order.totalPrice),
            0
        );

        document.getElementById('totalRevenue').textContent =
        '₹' + revenue.toFixed(2);

    } catch (error) {
        console.log('Order statistics error:', error.message);
    }
}
// Previous page
document.getElementById('prevProductBtn')
.addEventListener('click', () => {

    if (currentPage > 1) {
        currentPage--;
        loadProducts();
    }
});

// Next page
document.getElementById('nextProductBtn')
.addEventListener('click', () => {

    if (currentPage < totalPages) {
        currentPage++;
        loadProducts();
    }
});

// Initial loading
loadProducts();
loadOrderStats();
// Initial loading
loadProducts();
loadOrderStats();
