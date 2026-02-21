AOS.init({ duration: 800, once: true });

const foodItems = [
    // PIZZA
    { id: 1, name: "Special Cool N Bite Pizza", category: "Pizza", price: 1450, rating: 5, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600", desc: "Our signature pizza with premium toppings and extra cheese.", popular: true },
    { id: 2, name: "Chicken Tikka Pizza", category: "Pizza", price: 1250, rating: 5, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600", desc: "Traditional tikka flavor with a spicy kick.", popular: false },
    { id: 3, name: "Fajita Delight Pizza", category: "Pizza", price: 1300, rating: 4, img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=600", desc: "Mexican style chicken with bell peppers and onions.", popular: false },

    // BURGERS
    { id: 4, name: "Mighty Zinger Burger", category: "Burger", price: 480, rating: 5, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600", desc: "Crispy chicken breast with secret sauce and lettuce.", popular: true },
    { id: 5, name: "Beef Cheese Burger", category: "Burger", price: 550, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", desc: "Juicy beef patty topped with melted cheddar.", popular: true },
    { id: 6, name: "Grilled Chicken Burger", category: "Burger", price: 450, rating: 4, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600", desc: "Healthy and delicious flame-grilled chicken.", popular: false },

    // FAST FOOD
    { id: 7, name: "Quarter Broast (Leg)", category: "FastFood", price: 420, rating: 5, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600", desc: "Classic crispy broast served with fries and bun.", popular: true },
    { id: 8, name: "Club Sandwich", category: "FastFood", price: 400, rating: 4, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600", desc: "Triple layer sandwich with chicken, egg and cheese.", popular: false },
    { id: 9, name: "Chicken Wrap", category: "FastFood", price: 350, rating: 4, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600", desc: "Spicy chicken wrapped in a soft tortilla.", popular: false },

    // FRIES
    { id: 10, name: "Masala Fries", category: "Fries", price: 180, rating: 5, img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=600", desc: "Crispy fries tossed in our secret masala.", popular: false },
    { id: 11, name: "Loaded Cheese Fries", category: "Fries", price: 350, rating: 5, img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=600", desc: "Topped with melted cheese, chicken and jalapeños.", popular: true },

    // COMBOS
    { id: 12, name: "Family Deal 1", category: "Combos", price: 2500, rating: 5, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600", desc: "2 Large Pizzas + 1.5L Soft Drink + Fries.", popular: true },
    { id: 13, name: "Zinger Combo", category: "Combos", price: 650, rating: 5, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600", desc: "Zinger Burger + Regular Fries + Drink.", popular: true },

    // ICE CREAM
    { id: 14, name: "Pista Kulfa (Premium)", category: "IceCream", price: 120, rating: 5, img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=600", desc: "Rich and creamy traditional pistachio kulfa.", popular: true },
    { id: 15, name: "Caramel Crunch Kulfa", category: "IceCream", price: 120, rating: 5, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600", desc: "Sweet caramel with crunchy almond bits.", popular: true },
    { id: 16, name: "Chocolate Lava Sundae", category: "IceCream", price: 350, rating: 5, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600", desc: "Hot cake with vanilla scoop and chocolate sauce.", popular: false },

    // BEVERAGES
    { id: 17, name: "Oreo Milkshake", category: "Beverages", price: 300, rating: 5, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600", desc: "Thick and creamy shake with Oreo chunks.", popular: true },
    { id: 18, name: "Cold Drink (Can)", category: "Beverages", price: 120, rating: 4, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600", desc: "Selection of chilled soft drinks.", popular: false }
];

let cart = [];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

    document.getElementById(pageId + '-page').classList.add('active');
    document.getElementById('link-' + pageId).classList.add('active');

    // Close mobile menu if open
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
    }

    window.scrollTo(0, 0);

    if (pageId === 'home') renderPopular();
    if (pageId === 'menu') filterMenu('all', document.querySelector('.filter-btn'));
}

function createFoodCard(item) {
    return `
        <div class="food-card" data-aos="fade-up">
            ${item.popular ? '<span class="badge-sale">HOT SELLING</span>' : ''}
            <img src="${item.img}" class="food-img" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600'">
            <div class="food-info">
                <div class="rating">${'<i class="fas fa-star"></i>'.repeat(item.rating)}</div>
                <span class="category-name">${item.category}</span>
                <h3 style="margin: 5px 0 5px; font-size:1.1rem;">${item.name}</h3>
                <p style="color:var(--text-muted); font-size:0.8rem; margin-bottom:15px; height:34px; overflow:hidden;">${item.desc || ''}</p>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:800; font-size:1.1rem; color:var(--primary);">Rs. ${item.price}</span>
                    <button onclick="addToCart(${item.id})" class="btn btn-primary" style="padding: 8px 12px; font-size:0.75rem;">ADD TO CART</button>
                </div>
            </div>
        </div>
    `;
}

function renderPopular() {
    const container = document.getElementById('popular-container');
    if (!container) return;
    container.innerHTML = foodItems.filter(i => i.popular).map(i => createFoodCard(i)).join('');
}

function filterMenu(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const container = document.getElementById('full-menu-container');
    const filtered = cat === 'all' ? foodItems : foodItems.filter(i => i.category === cat);

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:50px;">More items coming soon in ${cat}!</p>`;
    } else {
        container.innerHTML = filtered.map(i => createFoodCard(i)).join('');
    }
}

function addToCart(id) {
    const item = foodItems.find(i => i.id === id);
    const exists = cart.find(i => i.id === id);
    if (exists) exists.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((acc, curr) => acc + curr.qty, 0);
    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

    document.getElementById('cart-badge').innerText = count;
    document.getElementById('cart-total').innerText = total.toLocaleString();

    const list = document.getElementById('cart-items-list');
    list.innerHTML = cart.map(i => `
        <div style="display:flex; gap:12px; margin-bottom:15px; align-items:center; background:rgba(255,255,255,0.05); padding:10px; border-radius:10px;">
            <div style="flex:1;">
                <h4 style="font-size:0.85rem;">${i.name}</h4>
                <p style="color:var(--primary); font-size:0.8rem; font-weight:700;">${i.qty} x Rs. ${i.price}</p>
            </div>
            <i class="fas fa-trash" onclick="removeFromCart(${i.id})" style="color:#666; cursor:pointer; font-size:0.8rem;"></i>
        </div>
    `).join('');
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar.style.right === '0px') {
        sidebar.style.right = '-100%';
        overlay.style.display = 'none';
    } else {
        sidebar.style.right = '0px';
        overlay.style.display = 'block';
    }
}

function openCheckout() {
    if (cart.length === 0) return;
    toggleCart();
    document.getElementById('checkout-modal').style.display = 'flex';
    document.getElementById('form-items').value = cart.map(i => `${i.name} [x${i.qty}]`).join(', ');
    document.getElementById('form-total').value = "Rs. " + document.getElementById('cart-total').innerText;
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Logic for smooth submission and confirmation
async function confirmAndSubmit() {
    const form = document.getElementById('orderForm');
    const statusMsg = document.getElementById('order-status-msg');
    const btn = document.getElementById('submitOrderBtn');
    const backBtn = document.getElementById('backBtn');

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // UI feedback
    btn.innerText = "Submitting...";
    btn.disabled = true;
    backBtn.style.display = 'none';
    statusMsg.innerText = "Please wait, sending your order...";
    statusMsg.style.color = "var(--secondary)";

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Hide checkout and show success overlay
            document.getElementById('checkout-modal').style.display = 'none';
            document.getElementById('success-overlay').style.display = 'flex';
            cart = [];
            updateCartUI();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        statusMsg.innerText = "Oops! Something went wrong. Please try again.";
        statusMsg.style.color = "var(--primary)";
        btn.innerText = "SUBMIT ORDER";
        btn.disabled = false;
        backBtn.style.display = 'block';
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-nav').classList.toggle('active');
}

renderPopular();
