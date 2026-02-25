// Retailer Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(sessionStorage.getItem('active_user'));
    if (!user || user.role !== 'retailer') {
        window.location.href = 'login.html';
        return;
    }

    // Set Header info
    document.getElementById('userName').innerText = user.ownerName;
    document.getElementById('shopName').innerText = user.shopName;

    // View Switching
    const views = {
        products: document.getElementById('productsView'),
        orders: document.getElementById('ordersView'),
        invoice: document.getElementById('invoiceView')
    };

    function showView(viewName) {
        Object.keys(views).forEach(key => {
            views[key].style.display = key === viewName ? 'block' : 'none';
        });
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.getElementById('menu' + viewName.charAt(0).toUpperCase() + viewName.slice(1)).classList.add('active');
    }

    document.getElementById('menuProducts').addEventListener('click', (e) => { e.preventDefault(); showView('products'); });
    document.getElementById('menuOrders').addEventListener('click', (e) => { e.preventDefault(); showView('orders'); renderOrders(); });
    document.getElementById('menuInvoice').addEventListener('click', (e) => { e.preventDefault(); showView('invoice'); });

    // Render Products
    const productGrid = document.getElementById('productGrid');
    const prods = JSON.parse(localStorage.getItem('havmor_products'));

    function renderProducts() {
        productGrid.innerHTML = prods.map(p => `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}" class="product-img">
                <div class="product-info">
                    <span class="product-tag">${p.category}</span>
                    <h3 style="margin-bottom: 5px;">${p.name}</h3>
                    <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 15px;">SKU: ${p.sku} | MOQ: ${p.moq}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                        <span class="wholesale-price">₹${p.price.toLocaleString()}</span>
                        <span class="stock-badge ${p.stock < 10 ? 'text-danger' : ''}">${p.stock} units in stock</span>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <input type="number" id="qty-${p.id}" class="qty-input" value="1" min="1">
                        <button class="btn btn-primary" style="flex: 1; padding: 8px;" onclick="addToCart('${p.id}', document.getElementById('qty-${p.id}').value)">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderOrders() {
        const orders = JSON.parse(localStorage.getItem('havmor_orders')).filter(o => o.retailerEmail === user.email);
        const list = document.getElementById('orderHistory');

        if (orders.length === 0) {
            list.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">No orders found.</td></tr>';
            return;
        }

        list.innerHTML = orders.reverse().map(o => `
            <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 15px 20px; font-weight: 600;">${o.id}</td>
                <td style="padding: 15px 20px;">${new Date(o.date).toLocaleDateString()}</td>
                <td style="padding: 15px 20px;">₹${o.total.toLocaleString()}</td>
                <td style="padding: 15px 20px;"><span class="badge-pending" style="padding: 4px 10px; border-radius: 100px; font-size: 0.75rem;">${o.status.toUpperCase()}</span></td>
                <td style="padding: 15px 20px; text-align: right;">
                    <button class="btn btn-outline btn-sm" style="padding: 5px 10px;">View</button>
                </td>
            </tr>
        `).join('');
    }

    // Cart Drawer Toggle
    const cartDrawer = document.getElementById('cartDrawer');
    document.getElementById('cartBtn').addEventListener('click', () => {
        cartDrawer.classList.add('open');
        renderCart();
    });
    document.getElementById('closeCart').addEventListener('click', () => {
        cartDrawer.classList.remove('open');
    });

    renderProducts();
    updateCartIcon();
});
