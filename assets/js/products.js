/* ==========================================================================
   THIRAL MARKET — Products Catalog, Filtering, Modal & Demo Cart
   ========================================================================== */

(function () {
  'use strict';

  const productGrid = document.getElementById('productGrid');
  if (!productGrid || !window.THIRAL_CATALOG) return;

  const searchInput = document.getElementById('filterSearch');
  const categorySelect = document.getElementById('filterCategory');
  const priceSelect = document.getElementById('filterPrice');
  const sellerSelect = document.getElementById('filterSeller');
  const sortSelect = document.getElementById('filterSort');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const productCountEl = document.getElementById('productCount');
  const emptyStateEl = document.getElementById('emptyState');
  const catTabBtns = document.querySelectorAll('[data-cat-tab]');

  // Product Detail Modal elements
  const detailModal = document.getElementById('productDetailModal');
  const detailClose = document.getElementById('productDetailClose');
  const detailImg = document.getElementById('detailImg');
  const detailCat = document.getElementById('detailCat');
  const detailTitle = document.getElementById('detailTitle');
  const detailSeller = document.getElementById('detailSeller');
  const detailLocation = document.getElementById('detailLocation');
  const detailPrice = document.getElementById('detailPrice');
  const detailDesc = document.getElementById('detailDesc');
  const detailQtyVal = document.getElementById('detailQtyVal');
  const detailQtyMinus = document.getElementById('detailQtyMinus');
  const detailQtyPlus = document.getElementById('detailQtyPlus');
  const detailAddToCart = document.getElementById('detailAddToCart');

  // Cart Drawer elements
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartItemsWrap = document.getElementById('cartItemsWrap');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartItemCountEl = document.getElementById('cartItemCount');
  const cartClearBtn = document.getElementById('cartClearBtn');
  const cartDemoNoteBtn = document.getElementById('cartDemoOrderBtn');
  const cartDemoAlert = document.getElementById('cartDemoAlert');

  let activeProduct = null;
  let modalQty = 1;

  // Populate Seller Filter Dropdown
  const sellers = [...new Set(window.THIRAL_CATALOG.map((p) => p.seller))].sort();
  if (sellerSelect) {
    sellers.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      sellerSelect.appendChild(opt);
    });
  }

  // Cart Helpers
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem('thiral_cart') || '[]');
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem('thiral_cart', JSON.stringify(cart));
    if (window.updateGlobalCartBadge) window.updateGlobalCartBadge();
    renderCart();
  }

  function addToCart(productId, qty) {
    const product = window.THIRAL_CATALOG.find((p) => p.id === productId);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        seller: product.seller,
        image: product.image,
        qty
      });
    }
    saveCart(cart);
    openCart();
  }

  function updateCartQty(productId, delta) {
    let cart = getCart();
    cart = cart
      .map((item) => item.id === productId ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0);
    saveCart(cart);
  }

  function removeFromCart(productId) {
    const cart = getCart().filter((item) => item.id !== productId);
    saveCart(cart);
  }

  function renderCart() {
    if (!cartItemsWrap) return;
    const cart = getCart();
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    if (cartItemCountEl) cartItemCountEl.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    if (cart.length === 0) {
      cartItemsWrap.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-bag" style="font-size:2rem;color:var(--muted);"></i>
          <p style="margin-top:0.75rem;color:var(--muted);">Your demonstration cart is empty. Explore handmade crafts and homemade foods to add items.</p>
        </div>
      `;
      return;
    }

    cartItemsWrap.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div style="min-width:0;">
          <h4 style="font-size:1rem;margin-bottom:0.15rem;">${item.name}</h4>
          <p style="font-size:0.78rem;color:var(--muted);margin-bottom:0.35rem;">${item.seller}</p>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <button type="button" class="btn btn-outline btn-sm" style="padding:0.2rem 0.55rem;min-height:28px;" data-cart-dec="${item.id}" aria-label="Decrease quantity">-</button>
            <span style="font-weight:600;font-size:0.88rem;">${item.qty}</span>
            <button type="button" class="btn btn-outline btn-sm" style="padding:0.2rem 0.55rem;min-height:28px;" data-cart-inc="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;margin-bottom:0.35rem;">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
          <button type="button" style="color:#8A1F17;font-size:0.82rem;text-decoration:underline;" data-cart-remove="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');

    cartItemsWrap.querySelectorAll('[data-cart-dec]').forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.cartDec, -1))
    );
    cartItemsWrap.querySelectorAll('[data-cart-inc]').forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.cartInc, 1))
    );
    cartItemsWrap.querySelectorAll('[data-cart-remove]').forEach((b) =>
      b.addEventListener('click', () => removeFromCart(b.dataset.cartRemove))
    );
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    if (cartDemoAlert) cartDemoAlert.classList.remove('show');
    renderCart();
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  });

  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  if (cartClearBtn) cartClearBtn.addEventListener('click', () => saveCart([]));
  if (cartDemoNoteBtn && cartDemoAlert) {
    cartDemoNoteBtn.addEventListener('click', () => {
      cartDemoAlert.classList.add('show');
    });
  }

  // Product Detail Modal
  function openProductModal(productId) {
    const product = window.THIRAL_CATALOG.find((p) => p.id === productId);
    if (!product || !detailModal) return;
    activeProduct = product;
    modalQty = 1;
    if (detailImg) {
      detailImg.src = product.image;
      detailImg.alt = product.name;
    }
    if (detailCat) detailCat.textContent = product.category;
    if (detailTitle) detailTitle.textContent = product.name;
    if (detailSeller) detailSeller.textContent = product.seller;
    if (detailLocation) detailLocation.textContent = product.location;
    if (detailPrice) detailPrice.textContent = `₹${product.price.toLocaleString('en-IN')}`;
    if (detailDesc) detailDesc.textContent = product.description;
    if (detailQtyVal) detailQtyVal.textContent = '1';
    detailModal.classList.add('open');
    document.body.classList.add('no-scroll');
    if (detailClose) detailClose.focus();
  }

  function closeProductModal() {
    if (!detailModal) return;
    detailModal.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  if (detailClose) detailClose.addEventListener('click', closeProductModal);
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeProductModal();
    });
  }

  if (detailQtyMinus) {
    detailQtyMinus.addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty -= 1;
        if (detailQtyVal) detailQtyVal.textContent = String(modalQty);
      }
    });
  }

  if (detailQtyPlus) {
    detailQtyPlus.addEventListener('click', () => {
      modalQty += 1;
      if (detailQtyVal) detailQtyVal.textContent = String(modalQty);
    });
  }

  if (detailAddToCart) {
    detailAddToCart.addEventListener('click', () => {
      if (!activeProduct) return;
      const id = activeProduct.id;
      const qty = modalQty;
      closeProductModal();
      addToCart(id, qty);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
    }
  });

  // Filtering & Sorting
  function applyFilters() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const cat = categorySelect ? categorySelect.value : 'All';
    const priceRange = priceSelect ? priceSelect.value : 'all';
    const seller = sellerSelect ? sellerSelect.value : 'All';
    const sortBy = sortSelect ? sortSelect.value : 'featured';

    let filtered = window.THIRAL_CATALOG.filter((p) => {
      const matchQuery = !query ||
        p.name.toLowerCase().includes(query) ||
        p.seller.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchCat = cat === 'All' || p.category === cat;
      const matchSeller = seller === 'All' || p.seller === seller;
      let matchPrice = true;
      if (priceRange === 'under-300') matchPrice = p.price < 300;
      else if (priceRange === '300-600') matchPrice = p.price >= 300 && p.price <= 600;
      else if (priceRange === 'above-600') matchPrice = p.price > 600;
      return matchQuery && matchCat && matchSeller && matchPrice;
    });

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortBy === 'alpha-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'alpha-desc') filtered.sort((a, b) => b.name.localeCompare(a.name));

    // Sync Category Tabs
    catTabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.catTab === cat);
    });

    if (productCountEl) {
      productCountEl.textContent = `Showing ${filtered.length} of ${window.THIRAL_CATALOG.length} demonstration products`;
    }

    if (filtered.length === 0) {
      productGrid.innerHTML = '';
      if (emptyStateEl) emptyStateEl.style.display = 'block';
      return;
    }

    if (emptyStateEl) emptyStateEl.style.display = 'none';
    productGrid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <span class="product-cat-tag">${p.category}</span>
        </div>
        <div class="product-card-body">
          <p class="product-seller">${p.seller} &middot; ${p.location}</p>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-card-footer">
            <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
            <div style="display:flex;gap:0.45rem;">
              <button type="button" class="btn btn-outline btn-sm" data-view-product="${p.id}">View</button>
              <button type="button" class="btn btn-primary btn-sm" data-quick-add="${p.id}" aria-label="Add ${p.name} to cart">
                <i class="bi bi-bag-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    productGrid.querySelectorAll('[data-view-product]').forEach((btn) => {
      btn.addEventListener('click', () => openProductModal(btn.dataset.viewProduct));
    });

    productGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.quickAdd, 1));
    });
  }

  catTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (categorySelect) categorySelect.value = btn.dataset.catTab;
      applyFilters();
    });
  });

  [searchInput, categorySelect, priceSelect, sellerSelect, sortSelect].forEach((el) => {
    if (el) el.addEventListener('input', applyFilters);
    if (el && el.tagName === 'SELECT') el.addEventListener('change', applyFilters);
  });

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'All';
      if (priceSelect) priceSelect.value = 'all';
      if (sellerSelect) sellerSelect.value = 'All';
      if (sortSelect) sortSelect.value = 'featured';
      applyFilters();
    });
  }

  // Handle URL Query Parameters (?category=... or ?product=...)
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  const urlProduct = params.get('product');
  if (urlCat && categorySelect) {
    const exists = [...categorySelect.options].some((o) => o.value === urlCat);
    if (exists) categorySelect.value = urlCat;
  }

  applyFilters();
  renderCart();

  if (urlProduct) {
    openProductModal(urlProduct);
  }
})();

