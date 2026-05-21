const productContainer = document.getElementById('productContainer');
const cartItemsDiv = document.getElementById('cartItems');
const wishlistItemsDiv = document.getElementById('wishlistItems');

const CATALOG_VERSION = '19';
const TRIO_ROW_IDS = [18, 19, 20];
const IMG_PARAMS = 'w=600&h=600&fit=crop&q=90&auto=format';
const FALLBACK_IMAGE = `https://images.unsplash.com/photo-1560399864-6099785bbce9?${IMG_PARAMS}`;

function productImage(photoId) {
  return `https://images.unsplash.com/${photoId}?${IMG_PARAMS}`;
}

function clearImageUrl(base) {
  if (!base || typeof base !== 'string') return FALLBACK_IMAGE;
  const match = base.match(/photo-[a-zA-Z0-9-]+/);
  return match ? productImage(match[0]) : base;
}

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Gaming Laptop',
    price: 89999,
    category: 'electronics',
    rating: 4.9,
    desc: 'ASUS ROG — RTX graphics, RGB keyboard, built for gaming.',
    image: 'images/gaming-laptop.png'
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 6999,
    category: 'audio',
    rating: 4.7,
    desc: 'Active noise cancellation with 30-hour battery life.',
    image: productImage('photo-1505740420928-5e560c06d30e')
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 9999,
    category: 'wearables',
    rating: 4.8,
    desc: 'Health tracking, GPS, and always-on AMOLED display.',
    image: productImage('photo-1546868871-7041f2a55e12')
  },
  {
    id: 4,
    name: 'Pro Smartphone',
    price: 54999,
    category: 'electronics',
    rating: 4.8,
    desc: 'Triple-camera system with 5G and all-day battery.',
    image: productImage('photo-1511707171634-5f897ff02aa9')
  },
  {
    id: 5,
    name: 'Mirrorless Camera',
    price: 42999,
    category: 'electronics',
    rating: 4.9,
    desc: '24MP sensor, 4K video — perfect for creators.',
    image: productImage('photo-1526170375885-4d8ecf77b99f')
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    price: 4499,
    category: 'audio',
    rating: 4.6,
    desc: 'SENCOR portable speaker — RGB ring light, mesh body, 12-hour playtime.',
    image: 'images/bluetooth-speaker.png'
  },
  {
    id: 7,
    name: 'Mechanical Keyboard',
    price: 5999,
    category: 'electronics',
    rating: 4.7,
    desc: 'Compact RGB mechanical keyboard with purple accents and rotary knob.',
    image: 'images/mechanical-keyboard.png'
  },
  {
    id: 8,
    name: '4K Ultra Monitor',
    price: 24999,
    category: 'electronics',
    rating: 4.8,
    desc: 'Philips 27-inch 4K display — ultra-narrow bezels, vivid IPS panel.',
    image: 'images/4k-monitor.png'
  },
  {
    id: 9,
    name: 'Wireless Earbuds',
    price: 3499,
    category: 'audio',
    rating: 4.5,
    desc: 'boAt Airdopes — glossy black TWS with fast-charge case.',
    image: 'images/wireless-earbuds.png'
  },
  {
    id: 10,
    name: 'Android Tablet',
    price: 18999,
    category: 'electronics',
    rating: 4.6,
    desc: '11-inch display, stylus support, ideal for study & work.',
    image: productImage('photo-1561154464-82e9adf32764')
  },
  {
    id: 11,
    name: 'Gaming Mouse',
    price: 2999,
    category: 'accessories',
    rating: 4.7,
    desc: 'Wired gaming mouse — blue LED accents, DPI switch, thumb buttons.',
    image: 'images/gaming-mouse.png'
  },
  {
    id: 12,
    name: 'Smart LED TV',
    price: 35999,
    category: 'electronics',
    rating: 4.8,
    desc: 'Samsung 50" Crystal 4K UHD — SmartThings, Knox Security, 7yr OS upgrades.',
    image: 'images/smart-led-tv.png'
  },
  {
    id: 13,
    name: 'Fitness Band',
    price: 2499,
    category: 'wearables',
    rating: 4.4,
    desc: 'WHOOP-style band — 24/7 heart rate, sleep & recovery tracking.',
    image: 'images/fitness-band.png'
  },
  {
    id: 14,
    name: 'Leather Handbag',
    price: 4599,
    category: 'fashion',
    rating: 4.8,
    desc: 'Tan leather tote — structured silhouette, silver-tone hardware accents.',
    image: 'images/leather-handbag.png'
  },
  {
    id: 15,
    name: 'Denim Jacket',
    price: 3299,
    category: 'fashion',
    rating: 4.7,
    desc: 'Classic blue trucker denim jacket — button front, chest flap pockets.',
    image: 'images/denim-jacket.png'
  },
  {
    id: 16,
    name: 'Running Sneakers',
    price: 4999,
    category: 'fashion',
    rating: 4.6,
    desc: 'Nike running shoes — ZoomX React cushioning, black & white mesh.',
    image: 'images/running-sneakers.png'
  },
  {
    id: 17,
    name: 'Travel Backpack',
    price: 3499,
    category: 'accessories',
    rating: 4.7,
    desc: 'Laptop compartment, water-resistant, 30L capacity.',
    image: productImage('photo-1553062407-98eeb64c6a62')
  },
  {
    id: 18,
    name: 'Polarized Sunglasses',
    price: 1999,
    category: 'fashion',
    rating: 4.5,
    desc: 'RAFA polarized shades — UV400, glossy black frame.',
    image: 'images/polarized-sunglasses.png'
  },
  
  {
    id: 19,
    name: 'Cricket Bat',
    price: 5999,
    category: 'sports',
    rating: 4.8,
    desc: 'English willow cricket bat with balanced sweet spot.',
    image: 'images/cricket-bat.png'
  },
  
  {
    id: 20,
    name: 'CSK Jersey',
    price: 1299,
    category: 'sports',
    rating: 4.9,
    desc: 'Chennai Super Kings replica jersey — breathable dry-fit.',
    image: 'images/csk-jersey.png'
  }
];

const DEFAULT_IMAGE_MAP = Object.fromEntries(
  DEFAULT_PRODUCTS.map(p => [p.id, p.image])
);

function applyDefaultImages(list) {
  return list.map(p => {
    const defaultImg = DEFAULT_IMAGE_MAP[Number(p.id)];
    const hasImage = p.image && String(p.image).trim().startsWith('http');

    return {
      ...p,
      image: defaultImg || (hasImage ? clearImageUrl(p.image) : FALLBACK_IMAGE)
    };
  });
}

function loadProducts() {
  const stored = JSON.parse(localStorage.getItem('products')) || [];
  const defaultIds = new Set(DEFAULT_PRODUCTS.map(p => p.id));
  
  let custom = stored.filter(p => !defaultIds.has(Number(p.id)));
  custom = custom.filter(p => p.name !== 'fdgvd');
  
  const merged = applyDefaultImages([...DEFAULT_PRODUCTS, ...custom]);
  localStorage.setItem('products', JSON.stringify(merged));
  localStorage.setItem('catalogVersion', CATALOG_VERSION);
  return merged;
}

let products = loadProducts();

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let activeCategory = 'all';
let promoApplied = false;

function sameId(a, b) {
  return Number(a) === Number(b);
}

/* ——— Toast Notifications ——— */

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ——— Theme Toggle ——— */

function toggleTheme() {
  document.body.classList.toggle('light-theme');
  const isLight = document.body.classList.contains('light-theme');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  document.getElementById('themeIcon').textContent = isLight ? '☀️' : '🌙';
}

function initTheme() {
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-theme');
    document.getElementById('themeIcon').textContent = '☀️';
  }
}

/* ——— Mobile Menu ——— */

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('mobileOverlay').classList.toggle('active');
  document.getElementById('menuToggle').classList.toggle('active');
}

/* ——— Promo Banner ——— */

function closePromo() {
  document.getElementById('promoBanner').style.display = 'none';
  localStorage.setItem('promoClosed', 'true');
}

/* ——— Cookie Consent ——— */

function acceptCookies() {
  localStorage.setItem('cookiesAccepted', 'true');
  document.getElementById('cookieBanner').classList.remove('visible');
}

/* ——— Product Filtering ——— */

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.category === category);
  });
  filterProducts();
}

function productMatchesFilter(product) {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const matchSearch = product.name.toLowerCase().includes(query);
  const matchCategory = activeCategory === 'all' || product.category === activeCategory;
  return matchSearch && matchCategory;
}

function getFilteredProducts(excludeTrio = false) {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const sort = document.getElementById('sortSelect')?.value || 'default';

  let list = products.filter(p => {
    if (excludeTrio && TRIO_ROW_IDS.includes(Number(p.id))) return false;
    return productMatchesFilter(p);
  });

  if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
  else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function filterProducts() {
  renderProducts();
}

function buildProductCard(product) {
  const inWishlist = wishlist.some(w => sameId(w.id, product.id));
  const saleBadge = product.price > 10000 ? '<span class="badge sale">Sale</span>' : '';
  const hotBadge = sameId(product.id, 19) ? '<span class="badge sale">Hot</span>' : '';
  const cskBadge = sameId(product.id, 20) ? '<span class="badge sale">CSK</span>' : '';
  const catLabel = (product.category || 'other').charAt(0).toUpperCase() + (product.category || 'other').slice(1);

  return `
    <div class="card" data-id="${product.id}">
      <div class="card-img-wrap">
        ${saleBadge || hotBadge || cskBadge}
        <button type="button" class="wishlist-btn ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlistItem(${product.id})" aria-label="Add to wishlist" aria-pressed="${inWishlist}">♥</button>
        <img src="${product.image || FALLBACK_IMAGE}" alt="${product.name}" loading="lazy" decoding="async" width="600" height="600" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">
      </div>
      <div class="card-content">
        <span class="card-category">${catLabel}</span>
        <h3>${product.name}</h3>
        <p class="card-desc">${product.desc || 'Premium quality product with fast delivery.'}</p>
        <div class="rating">★★★★☆ <span>${product.rating || 4.5}</span></div>
        <div class="price">₹${Number(product.price).toLocaleString('en-IN')}</div>
        <div class="card-actions">
          <button class="btn btn-sm" onclick="openQuickView(${product.id})">Quick View</button>
          <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

/* ——— Render Products ——— */

function renderProducts() {
  const list = getFilteredProducts(false);
  const noResults = document.getElementById('noResults');

  productContainer.innerHTML = '';
  noResults.hidden = list.length > 0;

  list.forEach(product => {
    productContainer.innerHTML += buildProductCard(product);
  });
}



/* ——— Quick View ——— */

function openQuickView(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  document.getElementById('qvImage').src = product.image || FALLBACK_IMAGE;
  document.getElementById('qvImage').onerror = function () {
    this.onerror = null;
    this.src = FALLBACK_IMAGE;
  };
  document.getElementById('qvImage').alt = product.name;
  document.getElementById('qvName').textContent = product.name;
  document.getElementById('qvCategory').textContent = product.category || 'Product';
  document.getElementById('qvRating').textContent = product.rating || 4.5;
  document.getElementById('qvDesc').textContent = product.desc || 'Premium quality product with fast delivery.';
  document.getElementById('qvPrice').textContent = '₹' + Number(product.price).toLocaleString('en-IN');
  document.getElementById('qvAddCart').onclick = () => { addToCart(id); closeQuickView(); };

  const qvWish = document.getElementById('qvWishlist');
  const inWish = wishlist.some(w => sameId(w.id, id));
  qvWish.onclick = () => toggleWishlistItem(id);
  qvWish.classList.toggle('active', inWish);
  qvWish.textContent = inWish ? '♥ Saved' : '♥ Wishlist';

  document.getElementById('quickViewModal').classList.add('active');
}

function closeQuickView(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('quickViewModal').classList.remove('active');
}

/* ——— Wishlist ——— */

function toggleWishlistItem(id) {
  const numId = Number(id);
  const product = products.find(p => sameId(p.id, numId));

  if (!product) {
    showToast('Product not found', 'error');
    return;
  }

  const index = wishlist.findIndex(w => sameId(w.id, numId));

  if (index >= 0) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push({ ...product });
    showToast('Added to wishlist ♥', 'success');
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlist();
  renderProducts();

  const qvBtn = document.getElementById('qvWishlist');
  if (qvBtn) {
    const active = wishlist.some(w => sameId(w.id, numId));
    qvBtn.classList.toggle('active', active);
    qvBtn.textContent = active ? '♥ Saved' : '♥ Wishlist';
  }
}

function toggleWishlist() {
  document.getElementById('wishlistPanel').classList.toggle('active');
  document.getElementById('cartPanel').classList.remove('active');
}

function updateWishlist() {
  wishlistItemsDiv.innerHTML = '';
  document.getElementById('wishlistEmpty').style.display = wishlist.length ? 'none' : 'block';
  document.getElementById('wishlistCount').textContent = wishlist.length;

  wishlist.forEach(item => {
    wishlistItemsDiv.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <div class="item-actions">
          <button class="btn btn-sm" onclick="addToCart(${item.id})">Add</button>
          <button class="icon-btn" onclick="toggleWishlistItem(${item.id})">×</button>
        </div>
      </div>
    `;
  });
}

/* ——— Cart ——— */

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
  showToast(`${item.name} added to cart`, 'success');
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.qty = (item.qty || 1) + delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
  showToast('Item removed from cart', 'info');
}

function updateCart() {
  cartItemsDiv.innerHTML = '';
  let subtotal = 0;
  const itemCount = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  document.getElementById('cartEmpty').style.display = cart.length ? 'none' : 'block';
  document.getElementById('cartSummary').style.display = cart.length ? 'block' : 'none';

  cart.forEach(item => {
    const qty = item.qty || 1;
    subtotal += item.price * qty;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-info">
          <span>${item.name}</span>
          <span class="item-price">₹${(item.price * qty).toLocaleString('en-IN')}</span>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
          <button class="icon-btn" onclick="removeFromCart(${item.id})">×</button>
        </div>
      </div>
    `;
  });

  let discount = 0;
  if (promoApplied) {
    discount = Math.round(subtotal * 0.2);
    document.getElementById('discountRow').hidden = false;
    document.getElementById('cartDiscount').textContent = discount.toLocaleString('en-IN');
  } else {
    document.getElementById('discountRow').hidden = true;
  }

  const total = subtotal - discount;

  document.getElementById('cartSubtotal').textContent = subtotal.toLocaleString('en-IN');
  document.getElementById('cartTotal').textContent = total.toLocaleString('en-IN');
  document.getElementById('cartCount').textContent = itemCount;
}

function applyPromo() {
  const code = document.getElementById('promoCode').value.trim().toUpperCase();
  if (code === 'NOVA20') {
    promoApplied = true;
    updateCart();
    showToast('Promo NOVA20 applied — 20% off!', 'success');
  } else {
    promoApplied = false;
    updateCart();
    showToast('Invalid promo code', 'error');
  }
}

function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('active');
  document.getElementById('wishlistPanel').classList.remove('active');
}

/* ——— Admin ——— */

function addProduct() {
  const name = document.getElementById('productName').value.trim();
  const price = parseInt(document.getElementById('productPrice').value, 10);
  const image = document.getElementById('productImage').value.trim();
  const category = document.getElementById('productCategory').value;

  if (name && price && image) {
    products.push({
      id: Date.now(),
      name,
      price,
      image: clearImageUrl(image),
      category,
      rating: 4.5,
      desc: 'New arrival — premium quality.'
    });

    localStorage.setItem('products', JSON.stringify(products));
    renderProducts();

    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productImage').value = '';

    showToast('Product added successfully', 'success');
  } else {
    showToast('Please fill all product fields', 'error');
  }
}

/* ——— Checkout ——— */

function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty', 'error');
    return;
  }

  const name = document.getElementById('checkoutName').value.trim();
  const address = document.getElementById('checkoutAddress').value.trim();
  const phone = document.getElementById('checkoutPhone').value.trim();

  if (!name || !address || !phone) {
    showToast('Please fill name, address & phone', 'error');
    return;
  }

  showToast(`Order placed! Thanks ${name} 🎉`, 'success');

  cart = [];
  promoApplied = false;
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
  toggleCart();
}

/* ——— Login ——— */

function openLogin() {
  document.getElementById('loginModal').style.display = 'flex';
}

function closeLogin() {
  document.getElementById('loginModal').style.display = 'none';
}

function closeLoginOnOverlay(e) {
  if (e.target.id === 'loginModal') closeLogin();
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  
  if (tab === 'login') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
  }
}

function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  if (!username || !password) {
    showToast('Please enter both username and password', 'error');
    return;
  }

  if (username === 'admin' && password === 'admin123') {
    showToast('Admin login successful', 'success');
  } else {
    showToast(`Welcome back, ${username}!`, 'success');
  }

  if (document.getElementById('rememberMe').checked) {
    localStorage.setItem('user', username);
  }

  closeLogin();
}

function signup() {
  const name = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;

  if (!name || !email || !password) {
    showToast('Please fill in all fields to create an account', 'error');
    return;
  }
  
  showToast(`Account created successfully! Welcome to NovaCart, ${name}.`, 'success');
  closeLogin();
}

/* 🔔 Newsletter 🔔 */

function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value.trim();
  if (email && email.includes('@')) {
    showToast('Subscribed! Check your inbox for deals.', 'success');
    document.getElementById('newsletterEmail').value = '';
  } else {
    showToast('Enter a valid email address', 'error');
  }
}

/* ——— Scroll ——— */

function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initScrollUI() {
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  });
}

/* ——— Init ——— */

function init() {
  products = applyDefaultImages(
    products.map(p => ({
      ...p,
      category: p.category || 'other',
      rating: p.rating || 4.5,
      price: Number(p.price),
      desc: p.desc || DEFAULT_PRODUCTS.find(d => sameId(d.id, p.id))?.desc || 'Premium quality product with fast delivery.'
    }))
  );
  localStorage.setItem('products', JSON.stringify(products));

  wishlist = wishlist
    .filter(item => item && item.id != null)
    .map(item => ({ ...item, id: Number(item.id) }));
  localStorage.setItem('wishlist', JSON.stringify(wishlist));

  initTheme();

  if (localStorage.getItem('promoClosed')) {
    document.getElementById('promoBanner').style.display = 'none';
  }

  if (!localStorage.getItem('cookiesAccepted')) {
    setTimeout(() => document.getElementById('cookieBanner').classList.add('visible'), 1500);
  }

  const savedUser = localStorage.getItem('user');
  if (savedUser) {
    document.getElementById('username').value = savedUser;
    document.getElementById('rememberMe').checked = true;
  }

  renderProducts();
  updateCart();
  updateWishlist();
  initScrollUI();
}

init();

ScrollReveal().reveal('.hero h1', { delay: 200, distance: '60px', origin: 'top', duration: 1000 });
ScrollReveal().reveal('.hero-badge, .hero p, .hero-actions, .hero-stats', { delay: 300, distance: '40px', origin: 'bottom', duration: 1000 });
ScrollReveal().reveal('.card, .feature-card, .admin-panel', { delay: 200, distance: '40px', origin: 'bottom', duration: 800, interval: 150 });
