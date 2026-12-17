requireRole('user');
document.getElementById('who').textContent =
'Hello, ' + getUserName();

let currentPage = 1;
const pageSize = 10;

let totalPages = 1;

// Show messages
function showMessage(text, success = true) {
    const msg = document.getElementById('msg');

    msg.textContent = text;
    msg.style.color = success ? 'green' : '#c0392b';
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(
        localStorage.getItem('cart') || '[]'
    );

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById('cartCount').textContent = count;
}

// Load products with search, price filter and pagination
async function loadProducts() {
    try {
        const name = document.getElementById('searchName').value.trim();
        const minPrice = document.getElementById('minPrice').value;
        const maxPrice = document.getElementById('maxPrice').value;

        const params = new URLSearchParams();

        params.set('page', currentPage);
        params.set('limit', pageSize);
        // Fetch only available products
        params.set('availableOnly', 'true');

        if (name) {
            params.set('name', name);
        }

        if (minPrice !== '') {
            params.set('minPrice', minPrice);
        }

        if (maxPrice !== '') {
            params.set('maxPrice', maxPrice);
        }

        const response = await fetch('/products?' + params.toString());

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || 'Unable to load products', false);
            return;
        }

        totalPages = Math.max(1, data.totalPages);
        displayProducts(data.products);

        document.getElementById('pageInfo').textContent =
    `Page ${currentPage} of ${totalPages}`;

    document.getElementById('prevBtn').disabled =
    currentPage <= 1;

    document.getElementById('nextBtn').disabled =
    currentPage >= totalPages;

} catch (error) {
    showMessage('Error loading products', false);
}
}

// Display products
function displayProducts(products) {
    const box = document.getElementById('productList');

    box.innerHTML = '';

    const availableProducts = products.filter(
        product => product.available && product.quantity > 0
    );

    if (availableProducts.length === 0) {
        box.textContent = 'No available products found.';
        return;
    }

    availableProducts.forEach(product => {
        const div = document.createElement('div');

        div.className = 'product-card';

        const heading = document.createElement('h3');
        heading.textContent = product.name;

        const price = document.createElement('p');
        price.textContent = 'Price: ₹' + product.price;

        const stock = document.createElement('p');
        stock.textContent = 'Stock: ' + product.quantity;

        const description = document.createElement('p');
        description.textContent = product.description || '';

        const quantity = document.createElement('input');
        quantity.type = 'number';
        quantity.min = 1;
        quantity.max = product.quantity;
        quantity.value = 1;
        quantity.id = 'qty-' + product.productid;

        const button = document.createElement('button');
        button.textContent = 'Add to Cart';

        button.addEventListener('click', () => {
            addToCart(product, quantity.value);
        });

        div.append(
            heading,
            price,
            stock,
            description,
            quantity,
            button
        );

        box.appendChild(div);
    });
}

// Add product to cart
function addToCart(product, quantity) {
    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty < 1) {
        showMessage('Enter a valid quantity', false);
        return;
    }

    if (qty > product.quantity) {
        showMessage('Requested quantity exceeds available stock', false);
        return;
    }

    const cart = JSON.parse(
        localStorage.getItem('cart') || '[]'
    );

    const existingItem = cart.find(
        item => item.productId === product.productid
    );

    const existingQuantity = existingItem
    ? existingItem.quantity
    : 0;

    if (existingQuantity + qty > product.quantity) {
        showMessage('Cart quantity exceeds available stock', false);
        return;
    }

    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({
            productId: product.productid,
            name: product.name,
            price: Number(product.price),
            quantity: qty,
            stock: product.quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();

    showMessage(product.name + ' added to cart successfully', true);
}

// Search and price filter
document.getElementById('searchBtn').addEventListener('click', () => {
    currentPage = 1;
    loadProducts();
});

// Clear filters
document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('searchName').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';

    currentPage = 1;
    loadProducts();
});

// Previous page
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        loadProducts();
    }
});

// Next page
document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        loadProducts();
    }
});


// Load customer order history
async function loadOrders() {
    try {
        const response = await authFetch('/orders/my');

        const orders = await response.json();

        if (!response.ok) {
            showMessage(orders.message || 'Unable to load orders', false);
            return;
        }

        const table = document.getElementById('orderTable');
        table.innerHTML = '';
        orders.forEach(order => {
            const row = document.createElement('tr');

            const productNames = (order.OrderItems || [])
            .map(item => {
                const name = item.Product
                ? item.Product.name
                : 'Product unavailable';

                return `${name} (Qty: ${item.quantity})`;
            })
            .join(', ');

            row.innerHTML = `
                <td>${order.orderId}</td>
                <td></td>
                <td>₹${order.totalPrice}</td>
                <td>${order.status}</td>
                <td>${new Date(order.createdAt).toLocaleString()}</td>
            `;
            row.children[1].textContent = productNames;

            table.appendChild(row);
        });
    } catch (error) {
        showMessage('Error loading order history', false);
    }
}

// Initial loading
updateCartCount();
loadProducts();
loadOrders();
// Refresh products when customer returns to the store
window.addEventListener('focus', () => {
    loadProducts();
});