// Auth Logic
const DEFAULT_RETAILERS = [
    {
        email: 'shop@example.com',
        password: 'password123',
        shopName: 'Sirohi Sweets & Snacks',
        ownerName: 'Rahul Sharma',
        mobile: '9876543210',
        address: 'Clock Tower Road, Sirohi',
        status: 'approved',
        gst: '08AAAAA0000A1Z5'
    }
];

if (!localStorage.getItem('havmor_retailers')) {
    localStorage.setItem('havmor_retailers', JSON.stringify(DEFAULT_RETAILERS));
}

// Current User State
let currentUser = JSON.parse(sessionStorage.getItem('active_user')) || null;

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Admin Login
        if (email === 'admin@havmorsirohi.com' && password === 'admin123') {
            sessionStorage.setItem('active_user', JSON.stringify({ role: 'admin', email: email }));
            window.location.href = 'admin.html';
            return;
        }

        const retailers = JSON.parse(localStorage.getItem('havmor_retailers'));
        const user = retailers.find(r => r.email === email && r.password === password);

        if (user) {
            if (user.status === 'pending') {
                alert('Your account is awaiting admin approval. Please check back later.');
            } else {
                sessionStorage.setItem('active_user', JSON.stringify({ ...user, role: 'retailer' }));
                window.location.href = 'dashboard.html';
            }
        } else {
            alert('Invalid credentials.');
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const retailers = JSON.parse(localStorage.getItem('havmor_retailers'));

        const newRetailer = {
            shopName: document.getElementById('shopName').value,
            ownerName: document.getElementById('ownerName').value,
            mobile: document.getElementById('mobile').value,
            gst: document.getElementById('gst').value,
            address: document.getElementById('address').value,
            email: document.getElementById('regEmail').value,
            password: document.getElementById('regPassword').value,
            status: 'pending' // Mandatory admin approval
        };

        if (retailers.find(r => r.email === newRetailer.email)) {
            alert('Email already registered.');
            return;
        }

        retailers.push(newRetailer);
        localStorage.setItem('havmor_retailers', JSON.stringify(retailers));

        alert('Registration request submitted! Admin will contact you soon.');
        window.location.href = 'login.html';
    });
}

function logout() {
    sessionStorage.removeItem('active_user');
    window.location.href = 'index.html';
}
