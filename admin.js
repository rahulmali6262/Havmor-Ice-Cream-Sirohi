// Admin Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(sessionStorage.getItem('active_user'));
    if (!user || user.role !== 'admin') {
        window.location.href = 'login.html';
        return;
    }

    // View Switching
    const views = {
        orders: document.getElementById('adminOrdersView'),
        retailers: document.getElementById('adminRetailerView'),
        stock: document.getElementById('adminStockView')
    };

    function showView(viewName) {
        Object.keys(views).forEach(key => {
            views[key].style.display = key === viewName ? 'block' : 'none';
        });
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        document.getElementById('adminMenu' + viewName.charAt(0).toUpperCase() + viewName.slice(1)).classList.add('active');
    }

    document.getElementById('adminMenuOrders').addEventListener('click', (e) => { e.preventDefault(); showView('orders'); renderOrders(); });
    document.getElementById('adminMenuRetailers').addEventListener('click', (e) => { e.preventDefault(); showView('retailers'); renderRetailers(); });
    document.getElementById('adminMenuStock').addEventListener('click', (e) => { e.preventDefault(); showView('stock'); renderStock(); });

    function renderOrders() {
        const orders = JSON.parse(localStorage.getItem('havmor_orders')) || [];
        const table = document.getElementById('adminOrderTable');

        // Stats
        document.getElementById('statTotalOrders').innerText = orders.length;
        document.getElementById('statPendingOrders').innerText = orders.filter(o => o.status === 'pending').length;

        const todayPrice = orders
            .filter(o => new Date(o.date).toDateString() === new Date().toDateString())
            .reduce((acc, o) => acc + o.total, 0);
        document.getElementById('statDaySales').innerText = `₹${todayPrice.toLocaleString()}`;

        if (orders.length === 0) {
            table.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px;">No orders yet.</td></tr>';
            return;
        }

        table.innerHTML = orders.reverse().map(o => `
            <tr style="border-bottom: 1px solid #f1f5f9; background: white;">
                <td style="padding: 15px 20px; font-weight: 600;">${o.id}</td>
                <td style="padding: 15px 20px;">${o.shopName}</td>
                <td style="padding: 15px 20px;">₹${o.total.toLocaleString()}</td>
                <td style="padding: 15px 20px;"><span class="badge badge-${o.status}">${o.status.toUpperCase()}</span></td>
                <td style="padding: 15px 20px; text-align: right;">
                    <select onchange="updateOrderStatus('${o.id}', this.value)" class="form-control" style="width: 140px; display: inline-block; padding: 5px;">
                        <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="approved" ${o.status === 'approved' ? 'selected' : ''}>Approved</option>
                        <option value="dispatched" ${o.status === 'dispatched' ? 'selected' : ''}>Dispatched</option>
                        <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </td>
            </tr>
        `).join('');
    }

    function renderRetailers() {
        const retailers = JSON.parse(localStorage.getItem('havmor_retailers')) || [];
        const table = document.getElementById('adminRetailerTable');

        document.getElementById('statNewRetailers').innerText = retailers.filter(r => r.status === 'pending').length;

        table.innerHTML = retailers.map(r => `
            <tr style="border-bottom: 1px solid #f1f5f9; background: white;">
                <td style="padding: 15px 20px;">
                    <div style="font-weight: 600;">${r.shopName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${r.email}</div>
                </td>
                <td style="padding: 15px 20px;">${r.ownerName}</td>
                <td style="padding: 15px 20px;">${r.address}</td>
                <td style="padding: 15px 20px; text-align: right;">
                    ${r.status === 'pending' ?
                `<button onclick="approveRetailer('${r.email}')" class="btn btn-primary btn-sm">Approve</button>` :
                `<span class="badge badge-approved">Active</span>`}
                </td>
            </tr>
        `).join('');
    }

    function renderStock() {
        const prods = JSON.parse(localStorage.getItem('havmor_products'));
        const container = document.getElementById('adminStockList');

        container.innerHTML = prods.map(p => `
            <div class="card" style="margin-bottom: 10px;">
                <div style="display: flex; gap: 15px;">
                    <img src="${p.image}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
                    <div style="flex: 1;">
                        <h4 style="margin-bottom: 5px;">${p.name}</h4>
                        <div style="display: flex; gap: 10px; align-items: center;">
                            <span style="font-size: 0.8rem; color: var(--text-muted);">Stock:</span>
                            <input type="number" value="${p.stock}" onchange="updateStockLevel('${p.id}', this.value)" style="width: 60px; padding: 4px; border: 1px solid var(--border-color); border-radius: 4px;">
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    window.updateOrderStatus = (orderId, newStatus) => {
        const orders = JSON.parse(localStorage.getItem('havmor_orders'));
        const index = orders.findIndex(o => o.id === orderId);
        if (index !== -1) {
            orders[index].status = newStatus;
            localStorage.setItem('havmor_orders', JSON.stringify(orders));
            renderOrders();
        }
    };

    window.approveRetailer = (email) => {
        const retailers = JSON.parse(localStorage.getItem('havmor_retailers'));
        const index = retailers.findIndex(r => r.email === email);
        if (index !== -1) {
            retailers[index].status = 'approved';
            localStorage.setItem('havmor_retailers', JSON.stringify(retailers));
            renderRetailers();
            alert('Retailer approved! They can now log in.');
        }
    };

    window.updateStockLevel = (productId, newLevel) => {
        const prods = JSON.parse(localStorage.getItem('havmor_products'));
        const index = prods.findIndex(p => p.id === productId);
        if (index !== -1) {
            prods[index].stock = parseInt(newLevel);
            localStorage.setItem('havmor_products', JSON.stringify(prods));
            alert('Stock updated!');
        }
    };

    renderOrders();
});
