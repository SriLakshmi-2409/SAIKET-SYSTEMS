/* =============================================
   REVIBE – Royal Fashion E-Commerce
   app.js – FIXED Complete Working JavaScript
   ============================================= */

// =============================================
// PRODUCT DATA – 55 Products
// =============================================
const allProducts = [
  { id: 1, name: "Floral Chiffon Midi Dress", category: "dresses", price: 1299, originalPrice: 2499, discount: 48, rating: 4.5, reviews: 324, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 2, name: "Velvet Wrap Evening Dress", category: "dresses", price: 2199, originalPrice: 3999, discount: 45, rating: 4.8, reviews: 198, image: "https://images.unsplash.com/photo-1566479179817-c0b8b0b4b4b4?w=400&q=80", badge: "SALE", isFlash: false },
  { id: 3, name: "Satin Slip Maxi Dress", category: "dresses", price: 1799, originalPrice: 2999, discount: 40, rating: 4.3, reviews: 87, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80", badge: "NEW", isFlash: true },
  { id: 4, name: "Boho Printed Sundress", category: "dresses", price: 899, originalPrice: 1699, discount: 47, rating: 4.6, reviews: 412, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 5, name: "Off-Shoulder Ruffle Dress", category: "dresses", price: 1499, originalPrice: 2799, discount: 46, rating: 4.4, reviews: 156, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80", badge: "SALE", isFlash: true },
  { id: 6, name: "Lace Bodycon Mini Dress", category: "dresses", price: 1199, originalPrice: 2199, discount: 45, rating: 4.7, reviews: 289, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 7, name: "Banarasi Silk Saree – Royal Blue", category: "ethnic", price: 3499, originalPrice: 6999, discount: 50, rating: 4.9, reviews: 567, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", badge: "BEST", isFlash: true },
  { id: 8, name: "Anarkali Suit – Emerald Green", category: "ethnic", price: 2299, originalPrice: 4499, discount: 49, rating: 4.7, reviews: 334, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 9, name: "Chanderi Cotton Kurta Set", category: "ethnic", price: 1299, originalPrice: 2299, discount: 43, rating: 4.5, reviews: 221, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80", badge: "NEW", isFlash: true },
  { id: 10, name: "Embroidered Patiala Suit", category: "ethnic", price: 1799, originalPrice: 3299, discount: 45, rating: 4.6, reviews: 178, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4b4b?w=400&q=80", badge: "SALE", isFlash: false },
  { id: 11, name: "Mirror Work Kurti – Rajasthani", category: "ethnic", price: 999, originalPrice: 1899, discount: 47, rating: 4.4, reviews: 445, image: "https://images.unsplash.com/photo-1614251056216-f748f76cd228?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 12, name: "Silk Palazzo Set – Rose Gold", category: "ethnic", price: 2099, originalPrice: 3999, discount: 48, rating: 4.8, reviews: 312, image: "https://images.unsplash.com/photo-1603217192634-61068e4d4bf9?w=400&q=80", badge: "BEST", isFlash: false },
  { id: 13, name: "High-Waist Cigarette Trousers", category: "western", price: 1199, originalPrice: 2199, discount: 45, rating: 4.5, reviews: 267, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 14, name: "Blazer + Crop Top Co-ord Set", category: "western", price: 2499, originalPrice: 4499, discount: 44, rating: 4.7, reviews: 189, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80", badge: "NEW", isFlash: true },
  { id: 15, name: "Denim Corset Jacket", category: "western", price: 1799, originalPrice: 3299, discount: 45, rating: 4.6, reviews: 143, image: "https://images.unsplash.com/photo-1548032885-b5e38734688a?w=400&q=80", badge: "SALE", isFlash: false },
  { id: 16, name: "Pleated Midi Skirt – Caramel", category: "western", price: 999, originalPrice: 1799, discount: 44, rating: 4.3, reviews: 378, image: "https://images.unsplash.com/photo-1511401139252-f158d3209c17?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 17, name: "Structured Shoulder Blazer", category: "western", price: 2999, originalPrice: 5499, discount: 45, rating: 4.8, reviews: 92, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80", badge: "BEST", isFlash: false },
  { id: 18, name: "Flared Palazzo Trousers", category: "western", price: 1099, originalPrice: 1999, discount: 45, rating: 4.4, reviews: 234, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80", badge: "NEW", isFlash: true },
  { id: 19, name: "Royal Red Bridal Lehenga", category: "bridal", price: 12999, originalPrice: 24999, discount: 48, rating: 4.9, reviews: 89, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80", badge: "ROYAL", isFlash: false },
  { id: 20, name: "Pastel Pink Bridal Set", category: "bridal", price: 9999, originalPrice: 18999, discount: 47, rating: 4.8, reviews: 67, image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400&q=80", badge: "BEST", isFlash: true },
  { id: 21, name: "Gold Zardosi Bridal Lehenga", category: "bridal", price: 15999, originalPrice: 29999, discount: 47, rating: 5.0, reviews: 45, image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80", badge: "ROYAL", isFlash: false },
  { id: 22, name: "Teal Silk Bridal Saree", category: "bridal", price: 7999, originalPrice: 14999, discount: 47, rating: 4.9, reviews: 112, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 23, name: "Kundan Chandbali Earrings", category: "earrings", price: 599, originalPrice: 1199, discount: 50, rating: 4.8, reviews: 892, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 24, name: "Pearl Drop Earrings", category: "earrings", price: 349, originalPrice: 699, discount: 50, rating: 4.6, reviews: 654, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80", badge: "SALE", isFlash: false },
  { id: 25, name: "Gold Jhumka Earrings", category: "earrings", price: 799, originalPrice: 1499, discount: 47, rating: 4.9, reviews: 1203, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80", badge: "BEST", isFlash: true },
  { id: 26, name: "Emerald Teardrop Earrings", category: "earrings", price: 449, originalPrice: 899, discount: 50, rating: 4.7, reviews: 423, image: "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&q=80", badge: "NEW", isFlash: false },
  { id: 27, name: "Oxidised Silver Tribal Earrings", category: "earrings", price: 299, originalPrice: 599, discount: 50, rating: 4.5, reviews: 567, image: "https://images.unsplash.com/photo-1610319925052-ab6ef2d79ab7?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 28, name: "Diamond Stud Earrings", category: "earrings", price: 2499, originalPrice: 4999, discount: 50, rating: 4.9, reviews: 234, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80", badge: "ROYAL", isFlash: false },
  { id: 29, name: "Kundan Necklace + Earring Set", category: "jewellery", price: 1499, originalPrice: 2999, discount: 50, rating: 4.8, reviews: 445, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 30, name: "Gold Plated Choker Set", category: "jewellery", price: 999, originalPrice: 1999, discount: 50, rating: 4.7, reviews: 312, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80", badge: "BEST", isFlash: false },
  { id: 31, name: "Temple Jewellery Bridal Set", category: "jewellery", price: 3499, originalPrice: 6999, discount: 50, rating: 4.9, reviews: 189, image: "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&q=80", badge: "ROYAL", isFlash: true },
  { id: 32, name: "Meenakari Jewellery Set", category: "jewellery", price: 1899, originalPrice: 3699, discount: 49, rating: 4.8, reviews: 267, image: "https://images.unsplash.com/photo-1610319925052-ab6ef2d79ab7?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 33, name: "Silver Oxidised Necklace Set", category: "jewellery", price: 799, originalPrice: 1599, discount: 50, rating: 4.6, reviews: 534, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80", badge: "SALE", isFlash: true },
  { id: 34, name: "Floral Frock – Baby Girl", category: "kids", price: 499, originalPrice: 999, discount: 50, rating: 4.7, reviews: 678, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&q=80", badge: "CUTE", isFlash: false },
  { id: 35, name: "Kids Lehenga – Festive", category: "kids", price: 799, originalPrice: 1599, discount: 50, rating: 4.8, reviews: 345, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 36, name: "Boys Kurta Pajama Set", category: "kids", price: 599, originalPrice: 1199, discount: 50, rating: 4.6, reviews: 456, image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&q=80", badge: "NEW", isFlash: false },
  { id: 37, name: "Tutu Party Dress – Pink", category: "kids", price: 649, originalPrice: 1299, discount: 50, rating: 4.9, reviews: 567, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&q=80", badge: "CUTE", isFlash: true },
  { id: 38, name: "Kids Denim Jumpsuit", category: "kids", price: 699, originalPrice: 1399, discount: 50, rating: 4.5, reviews: 289, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 39, name: "Classic Linen Kurta – White", category: "mens", price: 899, originalPrice: 1799, discount: 50, rating: 4.7, reviews: 543, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4b4b?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 40, name: "Nehru Jacket – Navy Blue", category: "mens", price: 1499, originalPrice: 2999, discount: 50, rating: 4.8, reviews: 234, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80", badge: "BEST", isFlash: false },
  { id: 41, name: "Silk Sherwani – Royal Maroon", category: "mens", price: 5999, originalPrice: 11999, discount: 50, rating: 4.9, reviews: 178, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4b4b?w=400&q=80", badge: "ROYAL", isFlash: true },
  { id: 42, name: "Casual Jogger Set", category: "mens", price: 799, originalPrice: 1599, discount: 50, rating: 4.5, reviews: 612, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80", badge: "NEW", isFlash: false },
  { id: 43, name: "Formal Blazer – Charcoal", category: "mens", price: 2999, originalPrice: 5999, discount: 50, rating: 4.7, reviews: 321, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 44, name: "Potli Bag – Embroidered", category: "accessories", price: 699, originalPrice: 1399, discount: 50, rating: 4.6, reviews: 456, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 45, name: "Silk Clutch – Gold Zari", category: "accessories", price: 999, originalPrice: 1999, discount: 50, rating: 4.8, reviews: 234, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80", badge: "BEST", isFlash: true },
  { id: 46, name: "Boho Tassel Earrings", category: "accessories", price: 249, originalPrice: 499, discount: 50, rating: 4.5, reviews: 789, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80", badge: "SALE", isFlash: false },
  { id: 47, name: "Embroidered Tote Bag", category: "accessories", price: 1299, originalPrice: 2599, discount: 50, rating: 4.7, reviews: 345, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 48, name: "Meenakari Bangles Set", category: "accessories", price: 399, originalPrice: 799, discount: 50, rating: 4.6, reviews: 678, image: "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&q=80", badge: "NEW", isFlash: false },
  { id: 49, name: "Silk Dupatta – Floral Print", category: "accessories", price: 599, originalPrice: 1199, discount: 50, rating: 4.4, reviews: 456, image: "https://images.unsplash.com/photo-1603217192634-61068e4d4bf9?w=400&q=80", badge: "HOT", isFlash: true },
  { id: 50, name: "Handcrafted Leather Sling Bag", category: "accessories", price: 1499, originalPrice: 2999, discount: 50, rating: 4.7, reviews: 289, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80", badge: "BEST", isFlash: false },
  { id: 51, name: "Organza Saree – Baby Pink", category: "ethnic", price: 2799, originalPrice: 4999, discount: 44, rating: 4.8, reviews: 412, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 52, name: "Co-ord Skirt Top Set – Floral", category: "western", price: 1599, originalPrice: 2999, discount: 47, rating: 4.6, reviews: 234, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80", badge: "NEW", isFlash: true },
  { id: 53, name: "Pearl Layered Necklace", category: "jewellery", price: 1199, originalPrice: 2399, discount: 50, rating: 4.7, reviews: 345, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80", badge: "HOT", isFlash: false },
  { id: 54, name: "Bandhani Print Saree", category: "ethnic", price: 1899, originalPrice: 3799, discount: 50, rating: 4.9, reviews: 567, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80", badge: "BEST", isFlash: true },
  { id: 55, name: "Sequin Party Top", category: "western", price: 899, originalPrice: 1799, discount: 50, rating: 4.5, reviews: 321, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80", badge: "HOT", isFlash: false },
];

// =============================================
// STATE
// =============================================
let cart = [];
let wishlist = new Set();
let visibleCount = 12;
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';
// BUG FIX: track cart open state separately — not via classList
let cartIsOpen = false;

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', function() {
  renderFlashDeals();
  renderProducts();
  startCountdown();

  // BUG FIX: close modal when clicking overlay background
  var loginModal = document.getElementById('loginModal');
  if (loginModal) {
    loginModal.addEventListener('click', function(e) {
      if (e.target === this) toggleLogin();
    });
  }

  // BUG FIX: close cart when clicking overlay
  var cartOverlay = document.getElementById('cartOverlay');
  if (cartOverlay) {
    cartOverlay.addEventListener('click', function() {
      closeCart();
    });
  }
});

// =============================================
// STARS
// =============================================
function getStars(rating) {
  var full = Math.floor(rating);
  var half = (rating % 1) >= 0.5 ? 1 : 0;
  var empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// =============================================
// PRODUCT CARD
// =============================================
function createProductCard(product) {
  var card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.id = product.id;

  var isWishlisted = wishlist.has(product.id);
  var badgeClass = '';
  if (product.badge === 'ROYAL' || product.badge === 'BEST') badgeClass = 'gold-badge';
  else if (product.badge === 'NEW' || product.badge === 'CUTE') badgeClass = 'new-badge';

  card.innerHTML =
    '<div class="product-img-wrap">' +
      '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80\'"/>' +
      '<span class="product-badge ' + badgeClass + '">' + product.badge + '</span>' +
      '<button class="product-wishlist ' + (isWishlisted ? 'active' : '') + '" onclick="toggleWishlist(' + product.id + ', this)" title="Wishlist"><i class="fas fa-heart"></i></button>' +
      '<button class="product-quick-add" onclick="addToCart(' + product.id + ')">✦ Quick Add to Bag</button>' +
    '</div>' +
    '<div class="product-body">' +
      '<div class="product-category">' + product.category.toUpperCase() + '</div>' +
      '<div class="product-name">' + product.name + '</div>' +
      '<div class="product-rating"><span class="stars">' + getStars(product.rating) + '</span><span class="rating-count">(' + product.reviews.toLocaleString() + ')</span></div>' +
      '<div class="product-pricing">' +
        '<span class="price-current">₹' + product.price.toLocaleString() + '</span>' +
        '<span class="price-original">₹' + product.originalPrice.toLocaleString() + '</span>' +
        '<span class="price-discount">' + product.discount + '% OFF</span>' +
      '</div>' +
      '<button class="add-to-cart" onclick="addToCart(' + product.id + ')"><i class="fas fa-shopping-bag"></i> Add to Bag</button>' +
    '</div>';

  return card;
}

// =============================================
// FLASH DEALS
// =============================================
function renderFlashDeals() {
  var flashGrid = document.getElementById('flashGrid');
  if (!flashGrid) return;
  flashGrid.innerHTML = '';
  var flashProducts = allProducts.filter(function(p) { return p.isFlash; }).slice(0, 6);
  flashProducts.forEach(function(p) { flashGrid.appendChild(createProductCard(p)); });
}

// =============================================
// MAIN PRODUCTS
// =============================================
function getFilteredProducts() {
  var filtered = allProducts.filter(function(p) {
    var matchCat = currentCategory === 'all' || p.category === currentCategory;
    var matchSearch = p.name.toLowerCase().indexOf(currentSearch.toLowerCase()) !== -1 ||
                      p.category.toLowerCase().indexOf(currentSearch.toLowerCase()) !== -1;
    return matchCat && matchSearch;
  });

  if (currentSort === 'priceLow')  filtered.sort(function(a,b){ return a.price - b.price; });
  if (currentSort === 'priceHigh') filtered.sort(function(a,b){ return b.price - a.price; });
  if (currentSort === 'rating')    filtered.sort(function(a,b){ return b.rating - a.rating; });
  if (currentSort === 'discount')  filtered.sort(function(a,b){ return b.discount - a.discount; });

  return filtered;
}

function renderProducts() {
  var grid = document.getElementById('productsGrid');
  var noResults = document.getElementById('noResults');
  if (!grid) return;

  var filtered = getFilteredProducts();
  var toShow = filtered.slice(0, visibleCount);

  grid.innerHTML = '';
  if (toShow.length === 0) {
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    toShow.forEach(function(p) { grid.appendChild(createProductCard(p)); });
  }

  var loadMoreBtn = document.querySelector('.load-more');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = filtered.length > visibleCount ? 'block' : 'none';
  }
}

// =============================================
// FILTER CATEGORY — BUG FIX: use data-cat attribute
// =============================================
function filterCategory(cat) {
  currentCategory = cat;
  visibleCount = 12;

  // BUG FIX: match using data attribute instead of fragile onclick string parsing
  document.querySelectorAll('.cat-link').forEach(function(link) {
    link.classList.remove('active');
    if (link.getAttribute('data-cat') === cat) {
      link.classList.add('active');
    }
  });

  renderProducts();

  var section = document.querySelector('.products-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =============================================
// SEARCH
// =============================================
function searchProducts() {
  var input = document.getElementById('searchInput');
  currentSearch = input ? input.value : '';
  visibleCount = 12;
  renderProducts();
}

// =============================================
// SORT
// =============================================
function sortProducts() {
  var select = document.getElementById('sortSelect');
  currentSort = select ? select.value : 'default';
  renderProducts();
}

// =============================================
// LOAD MORE
// =============================================
function loadMore() {
  visibleCount += 8;
  renderProducts();
  showToast('✦ More styles loaded!');
}

// =============================================
// CART — BUG FIX: separate openCart / closeCart
// toggleCart() called from HTML buttons (no args)
// toggleCart(true) called internally to force open
// =============================================
function openCart() {
  var sidebar = document.getElementById('cartSidebar');
  var overlay = document.getElementById('cartOverlay');
  if (!sidebar) return;
  cartIsOpen = true;
  sidebar.classList.add('open');
  overlay.classList.add('show');
  renderCartItems();
}

function closeCart() {
  var sidebar = document.getElementById('cartSidebar');
  var overlay = document.getElementById('cartOverlay');
  if (!sidebar) return;
  cartIsOpen = false;
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

// BUG FIX: toggleCart now ONLY toggles — no argument needed
function toggleCart() {
  if (cartIsOpen) {
    closeCart();
  } else {
    openCart();
  }
}

function addToCart(productId) {
  var product = allProducts.find(function(p) { return p.id === productId; });
  if (!product) return;

  var existing = cart.find(function(item) { return item.id === productId; });
  if (existing) {
    existing.qty += 1;
  } else {
    var item = {};
    Object.assign(item, product);
    item.qty = 1;
    cart.push(item);
  }

  updateCartBadge();
  showToast('✦ "' + product.name + '" added to your bag!');
  openCart(); // BUG FIX: always open, never toggle, on add
}

function removeFromCart(productId) {
  cart = cart.filter(function(item) { return item.id !== productId; });
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  var badge = document.getElementById('cartBadge');
  var total = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);
  if (badge) badge.textContent = total;
}

function renderCartItems() {
  var cartItemsEl = document.getElementById('cartItems');
  var cartFooter = document.getElementById('cartFooter');
  var cartTotalEl = document.getElementById('cartTotal');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    cartItemsEl.innerHTML =
      '<div class="cart-empty">' +
        '<i class="fas fa-shopping-bag"></i>' +
        '<p>Your bag is empty</p>' +
        '<span>Add some gorgeous pieces!</span>' +
      '</div>';
    if (cartFooter) cartFooter.style.display = 'none';
    return;
  }

  cartItemsEl.innerHTML = cart.map(function(item) {
    return '<div class="cart-item">' +
      '<img src="' + item.image + '" alt="' + item.name + '" onerror="this.src=\'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80\'"/>' +
      '<div class="cart-item-info">' +
        '<h4>' + item.name + '</h4>' +
        '<p>' + item.category.toUpperCase() + '</p>' +
        '<div class="cart-item-price">₹' + (item.price * item.qty).toLocaleString() +
          (item.qty > 1 ? ' <span style="font-size:0.75rem;color:var(--text-light);">×' + item.qty + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<button class="cart-item-remove" onclick="removeFromCart(' + item.id + ')" title="Remove"><i class="fas fa-times"></i></button>' +
    '</div>';
  }).join('');

  var grandTotal = cart.reduce(function(sum, item) { return sum + item.price * item.qty; }, 0);
  if (cartTotalEl) cartTotalEl.textContent = '₹' + grandTotal.toLocaleString();
  if (cartFooter) cartFooter.style.display = 'block';
}

// =============================================
// WISHLIST
// =============================================
function toggleWishlist(productId, btn) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    btn.classList.remove('active');
    showToast('💔 Removed from wishlist');
  } else {
    wishlist.add(productId);
    btn.classList.add('active');
    var product = allProducts.find(function(p) { return p.id === productId; });
    showToast('💖 "' + product.name + '" added to wishlist!');
  }
  var wishlistBadge = document.querySelector('.icon-btn[title="Wishlist"] .badge');
  if (wishlistBadge) wishlistBadge.textContent = wishlist.size;
}

// =============================================
// LOGIN MODAL
// =============================================
function toggleLogin() {
  var modal = document.getElementById('loginModal');
  if (!modal) return;
  modal.classList.toggle('show');
}

// =============================================
// TOAST
// =============================================
function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 3000);
}

// =============================================
// COUNTDOWN
// =============================================
function startCountdown() {
  var el = document.getElementById('countdown');
  if (!el) return;
  var hours = 5, minutes = 59, seconds = 59;
  setInterval(function() {
    seconds--;
    if (seconds < 0) { seconds = 59; minutes--; }
    if (minutes < 0) { minutes = 59; hours--; }
    if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
    el.textContent =
      String(hours).padStart(2,'0') + ':' +
      String(minutes).padStart(2,'0') + ':' +
      String(seconds).padStart(2,'0');
  }, 1000);
}

// =============================================
// CHECKOUT
// =============================================
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('checkout-btn')) {
    if (cart.length === 0) { showToast('🛍️ Your bag is empty!'); return; }
    showToast('✦ Proceeding to checkout… (Demo Mode)');
    setTimeout(function() {
      showToast('🎉 Order placed! Thank you, Queen! 👑');
      cart = [];
      updateCartBadge();
      renderCartItems();
      closeCart();
    }, 2000);
  }
});

// =============================================
// NEWSLETTER
// =============================================
document.addEventListener('click', function(e) {
  if (e.target.closest('.newsletter-form button')) {
    var input = document.querySelector('.newsletter-form input');
    if (!input || !input.value.trim()) { showToast('💌 Please enter your email address!'); return; }
    if (input.value.indexOf('@') === -1) { showToast('⚠️ Please enter a valid email!'); return; }
    showToast('✦ Welcome to the REVIBE Circle! 🌸');
    input.value = '';
  }
});

// =============================================
// LOGIN FORM SUBMIT
// =============================================
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-btn')) {
    var emailInput = document.querySelector('.modal-input[type="email"]');
    var passInput  = document.querySelector('.modal-input[type="password"]');
    if (!emailInput.value || !passInput.value) { showToast('⚠️ Please fill in all fields!'); return; }
    showToast('✦ Welcome back, Queen! 👑');
    toggleLogin();
  }
  var socialBtn = e.target.closest('.social-btn');
  if (socialBtn) {
    var provider = socialBtn.classList.contains('google') ? 'Google' :
                   socialBtn.classList.contains('facebook') ? 'Facebook' : 'Apple';
    showToast('✦ Signing in with ' + provider + '… (Demo Mode)');
    setTimeout(function() {
      showToast('✦ Signed in! Welcome, Queen! 👑');
      toggleLogin();
    }, 1500);
  }
});

// =============================================
// SEARCH BUTTON + ENTER KEY
// =============================================
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('search-btn')) {
    searchProducts();
    var section = document.querySelector('.products-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && document.activeElement.id === 'searchInput') {
    searchProducts();
    var section = document.querySelector('.products-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }
});

// =============================================
// LOOKBOOK BUTTON
// =============================================
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('btn-outline')) {
    showToast('📸 Lookbook coming soon! Stay tuned 🌸');
  }
});

// =============================================
// STICKY HEADER SHADOW
// =============================================
window.addEventListener('scroll', function() {
  var header = document.querySelector('.header');
  if (!header) return;
  header.style.boxShadow = window.scrollY > 60
    ? '0 4px 30px rgba(200,100,50,0.18)'
    : '0 2px 20px rgba(200,100,50,0.08)';
});