const products = [
    {
        id: 1,
        name: "Wireless ANC Headphones",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
        id: 2,
        name: "Mechanical Keyboard",
        price: 149.50,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
        id: 3,
        name: "Smart Watch Pro",
        price: 399.00,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
        id: 4,
        name: "Ultralight Gaming Mouse",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1527814050087-379381547330?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
        id: 5,
        name: "4K Desktop Monitor",
        price: 549.99,
        image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
        id: 6,
        name: "Portable SSD 1TB",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1563857321685-23c3b018e698?auto=format&fit=crop&q=80&w=400&h=300"
    }
];

let cart = [];

// DOM Elements
const productsList = document.getElementById('products-list');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountElement = document.getElementById('cart-count');
const totalItemsElement = document.getElementById('total-items');
const grandTotalElement = document.getElementById('grand-total');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize the app
function init() {
    renderProducts();
    renderCart();
}

// Render Products
function renderProducts() {
    productsList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Render Cart
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">$${item.price.toFixed(2)} each</span>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove item">🗑️</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    updateCartSummary();
}

// Update Totals and Count
function updateCartSummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const grandTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCountElement.textContent = totalItems;
    totalItemsElement.textContent = totalItems;
    grandTotalElement.textContent = '$' + grandTotal.toFixed(2);
}

// Add Item to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    renderCart();
    
    // Animate the cart badge for visual feedback
    cartCountElement.style.transform = 'scale(1.4)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
}

// Update Item Quantity
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    
    renderCart();
}

// Remove Item Entirely
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

// Run init
init();
