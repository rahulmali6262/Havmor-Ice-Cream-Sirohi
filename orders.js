// Order Management
if (!localStorage.getItem('havmor_orders')) {
    localStorage.setItem('havmor_orders', JSON.stringify([]));
}

let cart = JSON.parse(sessionStorage.getItem('havmor_cart')) || [];

function saveCart() {
    sessionStorage.setItem('havmor_cart', JSON.stringify(cart));
    updateCartIcon();
}

function addToCart(productId, qty) {
    const products = JSON.parse(localStorage.getItem('havmor_products'));
    const prod = products.find(p => p.id === productId);

    if (!prod) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += parseInt(qty);
    } else {
        cart.push({
            id: prod.id,
            name: prod.name,
            price: prod.price,
            qty: parseInt(qty),
            sku: prod.sku
        });
    }
    saveCart();
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function updateCartIcon() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.innerText = count;
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 40px 0;">Cart is empty</p>';
        document.getElementById('cartTotal').innerText = '₹0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f1f5f9;">
                <div>
                    <h4 style="font-size: 0.9rem;">${item.name}</h4>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">Qty: ${item.qty} | ₹${item.price}</p>
                </div>
                <div style="text-align: right;">
                    <p style="font-weight: 700;">₹${(item.price * item.qty).toLocaleString()}</p>
                    <button onclick="removeFromCart('${item.id}')" style="background: none; border: none; color: var(--danger); cursor: pointer; font-size: 0.75rem;">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('cartTotal').innerText = `₹${total.toLocaleString()}`;
}

function placeOrder(retailer, paymentMethod) {
    if (cart.length === 0) return null;

    const orders = JSON.parse(localStorage.getItem('havmor_orders'));
    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const newOrder = {
        id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toISOString(),
        retailerEmail: retailer.email,
        shopName: retailer.shopName,
        items: cart,
        total: total,
        status: 'pending',
        payment: paymentMethod
    };

    orders.push(newOrder);
    localStorage.setItem('havmor_orders', JSON.stringify(orders));

    // Simulate Notifications
    console.log(`[Email Notification] New Order ${newOrder.id} received from ${newOrder.shopName}`);
    console.log(`[WhatsApp Notification] To Distributor (Havmor Ice Cream Sirohi): Order ${newOrder.id} for ₹${newOrder.total} placed by ${newOrder.shopName}. Action required.`);

    // Clear cart
    cart = [];
    saveCart();

    return newOrder;
}
