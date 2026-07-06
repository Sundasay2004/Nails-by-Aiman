/* ==========================================
   NAILS BY AIMAN - APPLICATION JAVASCRIPT
   Dynamic Catalog, Cart State, Reviews & Checkout
   ========================================== */

// --- PRODUCT DATA INITIALIZATION ---
// Generate stable product database with random prices PKR 700-800
const CATEGORIES = ['Pastel', 'Chrome', 'Classic', 'Luxury', 'Glitter'];

const AI_NAMES = [
  "Chic Pastel Rose Marble",
  "Holographic Unicorn Chrome",
  "Midnight Lace & Jewels",
  "Classic Crimson Autumn",
  "Neon Streetwear French",
  "Glitter Lilac Lavender",
  "Emerald Forest Foil",
  "Bridal White Pearl",
  "Boho Sunburst Terracotta",
  "Cosmic Starry Blue",
  "Sweet Peach & Rose Ombré",
  "Burgundy Velvet Cat-Eye"
];

const WHATSAPP_NAMES = [
  "Pink Glossy Gel Almond",
  "Classic French Blush",
  "Rose Gold Glitter Speckle",
  "Purple Aura Glow Press-on",
  "Luxury Gold-Leaf Marble",
  "Matte Forest Green Coffin",
  "Baby Blue Shimmer Round",
  "Vanilla Glazed Donut Nail",
  "Peach Sorbet Gel Press-on",
  "Abstract Pastel Swirls",
  "Silver Glitter Quartz",
  "Matte Mauve Elegance",
  "Royal Blue Velvet Cat-Eye",
  "Soft Cream Nude Classic",
  "Holographic Starry Pink",
  "Lilac Lavender Chrome",
  "Cherry Wine Glossy Oval",
  "Sunset Terracotta Matte",
  "Emerald & Gold Swirls",
  "Bridal White Lace Coffin",
  "Glitter Sage Green Stiletto",
  "Sweet Orange Gel Tips",
  "Luxury Ruby Rhinestone Set",
  "Mermaid Pearl Chrome",
  "Boho Brown Matte Lines",
  "Party Glitter Disco Blue"
];

// Initialize Products Array
function initProducts() {
  let stored = localStorage.getItem('nail_by_aiman_products');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing stored products, regenerating.", e);
    }
  }

  const products = [];
  
  // 1. Add 12 AI products
  for (let i = 1; i <= 12; i++) {
    const randomPrice = Math.floor(Math.random() * (800 - 700 + 1)) + 700; // PKR 700 to 800
    const randomRating = (Math.random() * (5.0 - 4.7) + 4.7).toFixed(1);
    const cat = CATEGORIES[i % CATEGORIES.length];
    
    products.push({
      id: `ai_${i}`,
      name: AI_NAMES[i - 1],
      price: randomPrice,
      rating: parseFloat(randomRating),
      image: `images/ai_nail_${i}.png`,
      category: cat,
      isAI: true,
      tag: i === 1 || i === 12 ? 'Best Seller' : (i % 3 === 0 ? 'New' : '')
    });
  }

  // 2. Add 26 WhatsApp products
  for (let i = 1; i <= 26; i++) {
    const randomPrice = Math.floor(Math.random() * (800 - 700 + 1)) + 700; // PKR 700 to 800
    const randomRating = (Math.random() * (4.9 - 4.5) + 4.5).toFixed(1);
    const cat = CATEGORIES[(i + 2) % CATEGORIES.length];

    products.push({
      id: `wa_${i}`,
      name: WHATSAPP_NAMES[i - 1] || `WhatsApp Design #${i}`,
      price: randomPrice,
      rating: parseFloat(randomRating),
      image: `images/whatsapp_${i}.jpeg`,
      category: cat,
      isAI: false,
      tag: i % 7 === 0 ? 'Best Seller' : (i % 9 === 0 ? 'Trending' : '')
    });
  }

  localStorage.setItem('nail_by_aiman_products', JSON.stringify(products));
  return products;
}

const PRODUCTS = initProducts();

// --- INSTAGRAM REVIEWS DATA ---
const INSTA_REVIEWS = [
  {
    name: "Zainab Malik",
    username: "zainabbb.m",
    rating: 5,
    text: "Honestly, Nails by Aiman is a lifesaver! These press-ons look exactly like acrylic extension salons but cost a fraction of the price. Super sturdy, lasted me 18 days perfectly! 💖",
    date: "2 days ago",
    avatar: "ZM"
  },
  {
    name: "Sara Sheikh",
    username: "sarasheikh_co",
    rating: 5,
    text: "OMG! Just received my custom box and they fit like a glove. Aiman helped me measure my nails on Instagram DM, the process was so smooth. Definitely ordering again! ✨",
    date: "1 week ago",
    avatar: "SS"
  },
  {
    name: "Nimra Chaudhry",
    username: "nimraa_ch",
    rating: 5,
    text: "Highly recommend the Chrome sets! The holographic reflection is unreal under sunlight. I used the adhesive tabs for a wedding and took them off easily. Ready to reuse! 💅",
    date: "3 days ago",
    avatar: "NC"
  },
  {
    name: "Alizeh Fatima",
    username: "alizeh_aesthetic",
    rating: 4,
    text: "The marble patterns are so aesthetic. High-quality details, the topcoat feels like proper hard gel. Delivery to Lahore was super quick too, under 3 days.",
    date: "2 weeks ago",
    avatar: "AF"
  },
  {
    name: "Kiran Riaz",
    username: "kiran_riaz99",
    rating: 5,
    text: "So obsessed with the Velvet Cat-Eye design! In Pakistan, it's so hard to find salons that do this perfectly, but Aiman's press-ons are flawless. 10/10 recommendation! 🔥",
    date: "4 days ago",
    avatar: "KR"
  },
  {
    name: "Maheen Khan",
    username: "maheen_k",
    rating: 5,
    text: "Aiman is absolute darling! The custom sizing kit is a must-buy. The nails are very thick and don't bend at all. Literally feels like luxury. Shukriya! ❤️",
    date: "1 month ago",
    avatar: "MK"
  }
];

// --- SHOPPING CART STATE ---
let cart = [];

function loadCart() {
  const stored = localStorage.getItem('nail_by_aiman_cart');
  if (stored) {
    try {
      cart = JSON.parse(stored);
    } catch(e) {
      cart = [];
    }
  }
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('nail_by_aiman_cart', JSON.stringify(cart));
  updateCartUI();
}

// --- DOM ELEMENTS ---
const productsGrid = document.getElementById('productsGrid');
const filterTagsContainer = document.getElementById('filterTagsContainer');
const searchInput = document.getElementById('searchInput');
const sortBySelect = document.getElementById('sortBySelect');
const resultsCount = document.getElementById('resultsCount');
const activeFiltersInfo = document.getElementById('activeFiltersInfo');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartBadge = document.getElementById('cartBadge');
const cartCountHeader = document.getElementById('cartCountHeader');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartDrawerFooter = document.getElementById('cartDrawerFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');

const checkoutModal = document.getElementById('checkoutModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutItemsCount = document.getElementById('checkoutItemsCount');
const checkoutForm = document.getElementById('checkoutForm');
const modalSubtotal = document.getElementById('modalSubtotal');
const modalTotal = document.getElementById('modalTotal');
const checkoutModalBody = document.getElementById('checkoutModalBody');

const toastContainer = document.getElementById('toastContainer');
const reviewsGrid = document.getElementById('reviewsGrid');

// Current filter states
let activeCategory = 'All';
let searchQuery = '';
let currentSort = 'default';

// --- INITIALIZE APPLICATION ---
document.addEventListener('DOMContentLoaded', () => {
  // Setup sticky header shadow
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Render Filters, Products, Reviews
  renderFilterButtons();
  renderProducts();
  renderReviews();
  loadCart();

  // Bind Shop Filtering Events
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  sortBySelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  clearFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    activeCategory = 'All';
    currentSort = 'default';
    sortBySelect.value = 'default';
    
    // reset active class on buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      if (btn.dataset.category === 'All') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    renderProducts();
  });

  // Bind Drawer Events
  cartToggleBtn.addEventListener('click', openCartDrawer);
  cartCloseBtn.addEventListener('click', closeCartDrawer);
  cartOverlay.addEventListener('click', closeCartDrawer);
  
  const startShoppingBtn = document.getElementById('startShoppingBtn');
  if (startShoppingBtn) {
    startShoppingBtn.addEventListener('click', closeCartDrawer);
  }

  // Bind Checkout Events
  checkoutBtn.addEventListener('click', openCheckoutModal);
  modalCloseBtn.addEventListener('click', closeCheckoutModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });

  checkoutForm.addEventListener('submit', handlePlaceOrder);

  // Bind FAQ Accordions
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all first
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('active');
        el.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
});

// --- RENDER DYNAMIC PRODUCTS ---
function renderFilterButtons() {
  const cats = ['All', ...CATEGORIES, 'AI Generated'];
  filterTagsContainer.innerHTML = cats.map(c => `
    <button class="filter-btn ${c === 'All' ? 'active' : ''}" data-category="${c}">
      ${c}
    </button>
  `).join('');

  // Bind click handlers
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });
}

function renderProducts() {
  // Filter products
  let filtered = [...PRODUCTS];

  // Category filter
  if (activeCategory !== 'All') {
    if (activeCategory === 'AI Generated') {
      filtered = filtered.filter(p => p.isAI);
    } else {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
  }

  // Search filter
  if (searchQuery) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchQuery) || 
      p.category.toLowerCase().includes(searchQuery)
    );
  }

  // Sorting
  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Update Toolbar status
  if (activeCategory !== 'All' || searchQuery !== '') {
    activeFiltersInfo.style.display = 'flex';
    resultsCount.textContent = `Found ${filtered.length} designs matching your filters`;
  } else {
    activeFiltersInfo.style.display = 'none';
  }

  // Render cards
  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-shop-state" style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: var(--color-text-muted);">
        <i class="fa-solid fa-wand-magic-sparkles" style="font-size: 48px; margin-bottom: 16px; color: var(--color-primary);"></i>
        <h3>No nail designs found</h3>
        <p>Try clearing your filters or search query.</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered.map(p => {
    const starHTML = Array(5).fill(0).map((_, i) => {
      if (i < Math.floor(p.rating)) return `<i class="fa-solid fa-star"></i>`;
      return `<i class="fa-regular fa-star"></i>`;
    }).join('');

    const badgeHTML = p.tag ? `<span class="badge-tag">${p.tag}</span>` : (p.isAI ? `<span class="badge-tag ai-tag">AI Design</span>` : '');

    return `
      <article class="product-card" id="product-${p.id}">
        <div class="product-img-container">
          ${badgeHTML}
          <img src="${p.image}" alt="${p.name}" class="product-img ${p.isAI ? 'ai-img' : 'whatsapp-img'}" loading="lazy">
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span class="product-category">${p.category}</span>
            <div class="product-rating">
              ${starHTML}
              <span>${p.rating}</span>
            </div>
          </div>
          <h3 class="product-title">${p.name}</h3>
          
          <div class="product-footer">
            <div class="product-price-box">
              <span class="price-label">Price</span>
              <span class="price-value">PKR ${p.price}</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart('${p.id}')" aria-label="Add ${p.name} to Cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// --- RENDER DYNAMIC REVIEWS ---
function renderReviews() {
  reviewsGrid.innerHTML = INSTA_REVIEWS.map(r => {
    const starHTML = Array(5).fill(0).map((_, i) => {
      if (i < r.rating) return `<i class="fa-solid fa-star"></i>`;
      return `<i class="fa-regular fa-star"></i>`;
    }).join('');

    return `
      <div class="review-card">
        <div class="review-header">
          <div class="review-user-info">
            <div class="review-avatar">${r.avatar}</div>
            <div class="review-name-wrap">
              <h4>${r.name} <i class="fa-solid fa-circle-check" title="Verified Customer"></i></h4>
              <span class="review-username">@${r.username}</span>
            </div>
          </div>
          <div class="review-rating-stars">
            ${starHTML}
          </div>
        </div>
        <p class="review-body">"${r.text}"</p>
        <div class="review-footer">
          <span class="review-date">${r.date}</span>
          <span class="review-platform"><i class="fab fa-instagram"></i> Instagram DM</span>
        </div>
      </div>
    `;
  }).join('');
}

// --- CART LOGIC FUNCTIONS ---
function openCartDrawer() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scrolling
}

function closeCartDrawer() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

window.addToCart = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  showToast(`Added "${product.name}" to cart!`);
  
  // Quick visual bounce on cart badge
  cartBadge.style.transform = 'scale(1.3)';
  setTimeout(() => {
    cartBadge.style.transform = 'scale(1)';
  }, 200);
};

window.removeFromCart = function(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
};

window.updateQty = function(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
    showToast(`Removed item from cart`);
  } else {
    showToast(`Updated quantity`);
  }
  saveCart();
};

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalCount;
  cartCountHeader.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <i class="fa-solid fa-bag-shopping empty-icon"></i>
        <p>Your shopping cart is empty</p>
        <button class="btn btn-primary" onclick="closeCartDrawer()">Start Shopping</button>
      </div>
    `;
    cartDrawerFooter.style.display = 'none';
  } else {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-price">PKR ${item.price}</span>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty('${item.id}', -1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQty('${item.id}', 1)" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join('');
    
    // Subtotal and Grandtotal calculation
    const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingFee = 250; // Nationwide shipping PKR 250
    const totalVal = subtotalVal + shippingFee;

    cartSubtotal.textContent = `PKR ${subtotalVal}`;
    cartTotal.textContent = `PKR ${totalVal}`;
    cartDrawerFooter.style.display = 'block';
  }
}

// --- CHECKOUT ACTIONS ---
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }
  
  closeCartDrawer();
  
  // Calculate totals
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = 250;
  const totalVal = subtotalVal + shippingFee;

  checkoutItemsCount.textContent = `${totalCount} item${totalCount > 1 ? 's' : ''}`;
  modalSubtotal.textContent = `PKR ${subtotalVal}`;
  modalTotal.textContent = `PKR ${totalVal}`;
  
  checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('active');
  document.body.style.overflow = '';
  
  // Restore form body if it was replaced with success state
  setTimeout(() => {
    checkoutModalBody.innerHTML = `
      <div class="checkout-steps">
        <div class="step-badge active">1</div>
        <div class="step-line"></div>
        <div class="step-badge">2</div>
      </div>
      
      <h2>Shipping Details</h2>
      <p class="subtitle">Complete your order of <strong id="checkoutItemsCount">0 items</strong></p>
      
      <form class="checkout-form" id="checkoutForm">
        <div class="form-group-row">
          <div class="form-group">
            <label for="firstName">First Name *</label>
            <input type="text" id="firstName" required placeholder="Aiman">
          </div>
          <div class="form-group">
            <label for="lastName">Last Name *</label>
            <input type="text" id="lastName" required placeholder="Khan">
          </div>
        </div>
        
        <div class="form-group">
          <label for="phoneNumber">WhatsApp Number (For Order Confirmation) *</label>
          <div class="phone-input-wrapper">
            <span class="country-code">+92</span>
            <input type="tel" id="phoneNumber" required pattern="[0-9]{10}" placeholder="3001234567">
          </div>
          <small>We'll message you on WhatsApp to confirm your size selection.</small>
        </div>
        
        <div class="form-group">
          <label for="shippingAddress">Delivery Address *</label>
          <input type="text" id="shippingAddress" required placeholder="House No, Street, Area...">
        </div>
        
        <div class="form-group-row">
          <div class="form-group">
            <label for="citySelect">City *</label>
            <select id="citySelect" required>
              <option value="" disabled selected>Select your city</option>
              <option value="Karachi">Karachi</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Multan">Multan</option>
              <option value="Peshawar">Peshawar</option>
              <option value="Quetta">Quetta</option>
              <option value="Sialkot">Sialkot</option>
              <option value="Gujranwala">Gujranwala</option>
            </select>
          </div>
          <div class="form-group">
            <label for="paymentMethod">Payment Method</label>
            <input type="text" id="paymentMethod" readonly value="Cash on Delivery (COD)">
          </div>
        </div>
        
        <div class="order-summary-box">
          <div class="summary-line">
            <span>Subtotal</span>
            <span id="modalSubtotal">PKR 0</span>
          </div>
          <div class="summary-line">
            <span>Shipping Fee</span>
            <span>PKR 250</span>
          </div>
          <div class="summary-line total">
            <span>Grand Total</span>
            <span id="modalTotal">PKR 0</span>
          </div>
        </div>
        
        <button type="submit" class="btn btn-primary place-order-btn" id="placeOrderBtn">
          Confirm Order (COD) <i class="fa-solid fa-circle-check"></i>
        </button>
      </form>
    `;
    // Rebind form submit since the HTML was re-injected
    document.getElementById('checkoutForm').addEventListener('submit', handlePlaceOrder);
  }, 400);
}

function handlePlaceOrder(e) {
  e.preventDefault();
  
  const fName = document.getElementById('firstName').value;
  const lName = document.getElementById('lastName').value;
  const phone = document.getElementById('phoneNumber').value;
  const address = document.getElementById('shippingAddress').value;
  const city = document.getElementById('citySelect').value;
  
  // Compute totals for receipt
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalVal = subtotalVal + 250;

  // Generate random order tracking ID
  const trackingId = "NBA-" + Math.floor(100000 + Math.random() * 900000);

  // Build WhatsApp Message
  let msg = `✨ *NEW ORDER - NAILS BY AIMAN* ✨\n\n`;
  msg += `*Order ID:* ${trackingId}\n`;
  msg += `*Customer Name:* ${fName} ${lName}\n`;
  msg += `*WhatsApp Number:* +92 ${phone}\n`;
  msg += `*Shipping Address:* ${address}, ${city}\n\n`;
  msg += `*Items Ordered:*\n`;
  
  cart.forEach(item => {
    msg += `• ${item.name} (Qty: ${item.quantity}) - PKR ${item.price * item.quantity}\n`;
  });
  
  msg += `\n*Subtotal:* PKR ${subtotalVal}\n`;
  msg += `*Shipping Fee:* PKR 250\n`;
  msg += `*Grand Total:* PKR ${totalVal} (COD)\n\n`;
  msg += `Please confirm my order and contact me regarding my custom nail sizes. Thank you!`;

  const whatsappUrl = `https://wa.me/923199316655?text=${encodeURIComponent(msg)}`;

  // Open WhatsApp in new tab automatically
  window.open(whatsappUrl, '_blank');

  // Clear cart
  cart = [];
  saveCart();

  // Render Success UI in modal
  checkoutModalBody.innerHTML = `
    <div class="success-state">
      <div class="success-icon-wrap">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for shopping with <strong>Nails by Aiman</strong>! We have received your order details.</p>
      
      <div class="success-details">
        <div class="success-row">
          <span>Tracking ID:</span>
          <span>${trackingId}</span>
        </div>
        <div class="success-row">
          <span>Customer Name:</span>
          <span>${fName} ${lName}</span>
        </div>
        <div class="success-row">
          <span>WhatsApp Phone:</span>
          <span>+92 ${phone}</span>
        </div>
        <div class="success-row">
          <span>Shipping City:</span>
          <span>${city}</span>
        </div>
        <div class="success-row">
          <span>Order Size:</span>
          <span>${totalCount} items</span>
        </div>
        <div class="success-row" style="border-top: 1px solid var(--color-border); padding-top: 8px; margin-top: 8px;">
          <span style="font-weight: 700;">Grand Total:</span>
          <span style="color: var(--color-primary); font-weight: 800;">PKR ${totalVal} (COD)</span>
        </div>
      </div>
      
      <div style="margin-bottom: 24px;">
        <a href="${whatsappUrl}" target="_blank" class="btn btn-secondary" style="border-color: #25d366; color: #25d366; background: rgba(37, 211, 102, 0.05); border-radius: 30px; display: inline-flex; align-items: center; gap: 8px; font-weight: 600; padding: 12px 24px;">
          <i class="fab fa-whatsapp" style="font-size: 18px;"></i> Click to Message Aiman on WhatsApp
        </a>
      </div>

      <p style="font-size: 13px; color: var(--color-text-muted); max-width: 440px; margin: 0 auto 30px auto; line-height: 1.5;">
        If the WhatsApp tab didn't open automatically, please click the button above to send the pre-filled order text message to verify your custom nail sizes (XS, S, M, L) and confirm dispatch.
      </p>

      <button class="btn btn-primary" onclick="closeCheckoutModal()">Continue Shopping</button>
    </div>
  `;
}

// --- UTILITY TOAST NOTIFICATION ---
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  
  if (message.includes('Added') || message.includes('Placed') || message.includes('Confirm')) {
    toast.className = 'toast toast-success';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
  } else {
    toast.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> ${message}`;
  }

  toastContainer.appendChild(toast);

  // Fade out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 2600);
}
