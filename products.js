const products = [
    {
        id: 'p1',
        name: 'Havmor Rajbhog Tub',
        category: 'Ice Cream Tubs',
        sku: 'HAV-TUB-01',
        price: 850,
        moq: '1 Tub (4L)',
        stock: 45,
        image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'p2',
        name: 'Vanilla Family Pack',
        category: 'Family Packs',
        sku: 'HAV-FP-02',
        price: 1800,
        moq: '1 Carton (12 Packs)',
        stock: 120,
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'p3',
        name: 'Choco Cone Box',
        category: 'Cups & Cones',
        sku: 'HAV-CONE-03',
        price: 1440,
        moq: '1 Box (24 Cones)',
        stock: 80,
        image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'p4',
        name: 'Mango Dolly Ice Bar',
        category: 'Ice Bars',
        sku: 'HAV-BAR-04',
        price: 900,
        moq: '1 Carton (50 Bars)',
        stock: 200,
        image: 'https://images.unsplash.com/photo-1505394033343-430c7b13cd34?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'p5',
        name: 'American Nuts Tub',
        category: 'Ice Cream Tubs',
        sku: 'HAV-TUB-05',
        price: 950,
        moq: '1 Tub (4L)',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=400'
    }
];

// Initialize local storage products if not exists
if (!localStorage.getItem('havmor_products')) {
    localStorage.setItem('havmor_products', JSON.stringify(products));
}

function getProducts() {
    return JSON.parse(localStorage.getItem('havmor_products'));
}

function updateStock(productId, newStock) {
    const prods = getProducts();
    const index = prods.findIndex(p => p.id === productId);
    if (index !== -1) {
        prods[index].stock = newStock;
        localStorage.setItem('havmor_products', JSON.stringify(prods));
    }
}
