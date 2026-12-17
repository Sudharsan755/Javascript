requireRole('user');

// Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show message
function showMessage(text, success = true) {
    const msg = document.getElementById('msg');

    msg.textContent = text;
    msg.style.color = success ? 'green' : '#c0392b';
}

// Display cart products
function displayCart() {
    const cart = getCart();

    const container = document.getElementById('cartItems');

    container.innerHTML = '';

    let total = 0;

    if (cart.length === 0) {
        container.textContent = 'Your shopping cart is empty.';

        document.getElementById('cartTotal').textContent = '0.00';

        document.getElementById('checkoutBtn').disabled = true;

        return;
    }

    document.getElementById('checkoutBtn').disabled = false;

    cart.forEach((item, index) => {
        const lineTotal = item.price * item.quantity;

        total += lineTotal;

        const div = document.createElement('div');

        div.className = 'cart-item';

        const details = document.createElement('div');

        const name = document.createElement('h3');
        name.textContent = item.name;

        const price = document.createElement('p');
        price.textContent = 'Price: ₹' + item.price;

        const subtotal = document.createElement('p');
        subtotal.textContent = 'Subtotal: ₹' + lineTotal.toFixed(2);

        details.append(name, price, subtotal);

        const actions = document.createElement('div');
        actions.className = 'cart-actions';

        const quantity = document.createElement('input');

        quantity.type = 'number';
        quantity.min = 1;
        quantity.max = item.stock;
        quantity.value = item.quantity;

        quantity.addEventListener('change', () => {
            updateQuantity(index, quantity.value);
        });

        const removeButton = document.createElement('button');

        removeButton.textContent = 'Remove';

        removeButton.addEventListener('click', () => {
            removeItem(index);
        });

        actions.append(quantity, removeButton);

        div.append(details, actions);

        container.appendChild(div);
    });

    document.getElementById('cartTotal').textContent =
        total.toFixed(2);
}

// Update quantity
function updateQuantity(index, value) {
    const cart = getCart();

    const quantity = Number(value);

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > cart[index].stock
    ) {
        showMessage('Enter a valid quantity within available stock', false);
        displayCart();
        return;
    }

    cart[index].quantity = quantity;

    saveCart(cart);

    displayCart();

    showMessage('Quantity updated successfully');
}

// Remove product
function removeItem(index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    displayCart();

    showMessage('Product removed from cart');
}

// Clear entire cart
function clearCart() {
    if (getCart().length === 0) {
        showMessage('Your cart is already empty', false);
        return;
    }

    localStorage.removeItem('cart');

    displayCart();

    showMessage('Cart cleared successfully');
}

// Checkout
async function checkout() {
    const cart = getCart();

    if (cart.length === 0) {
        showMessage('Your cart is empty', false);
        return;
    }

    const items = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity
    }));

    const button = document.getElementById('checkoutBtn');

    button.disabled = true;

    try {
        const response = await authFetch('/orders', {
            method: 'POST',
            body: JSON.stringify({ items })
        });

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || 'Checkout failed', false);
            return;
        }

        // Clear cart only after successful checkout
        localStorage.removeItem('cart');

        displayCart();

        showMessage(
            'Order placed successfully! Total: ₹' +
            Number(data.order.totalPrice).toFixed(2),
            true
        );

    } catch (error) {
        showMessage('Unable to complete checkout', false);

    } finally {
        button.disabled = getCart().length === 0;
    }
}

// Checkout button
document.getElementById('checkoutBtn')
    .addEventListener('click', checkout);

// Initial display
displayCart();
