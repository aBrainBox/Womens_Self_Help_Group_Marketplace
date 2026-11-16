/* ==========================================================================
   THIRAL MARKET — Seller Dashboard Dynamic Views (dashboard.html)
   Frontend Demonstration Only (localStorage persistence)
   ========================================================================== */

(function () {
  'use strict';

  // 1. Initialize Demo Session if not signed in (allows direct Dashboard navigation)
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem('thiral_session') || 'null');
  } catch {
    session = null;
  }

  if (!session || !session.loggedIn) {
    session = {
      loggedIn: true,
      groupName: 'Kaveri Women Collective',
      contactPerson: 'Meenakshi Sundaram',
      phone: '+91 98400 12345',
      email: 'kaveri.collective@thiralmarket.demo',
      district: 'Thanjavur, Tamil Nadu',
      category: 'Handmade Crafts',
      description: 'Women-led Self Help Group crafting palmyra palm baskets, handloom textiles, and small-batch kitchen staples.'
    };
    localStorage.setItem('thiral_session', JSON.stringify(session));
  }

  // 2. Seed Demo Data in localStorage if absent
  const DEFAULT_PRODUCTS = [
    {
      id: 'dp-1',
      name: 'Palm Leaf Basket',
      category: 'Handmade Crafts',
      price: 480,
      stock: 18,
      status: 'Active',
      image: 'assets/images/handmade-crafts/palm-leaf-basket.jpg',
      description: 'Handwoven from sun-dried palmyra palm leaves using traditional South Indian plaiting.'
    },
    {
      id: 'dp-2',
      name: 'Handmade Jute Bag',
      category: 'Handmade Crafts',
      price: 540,
      stock: 24,
      status: 'Active',
      image: 'assets/images/handmade-crafts/jute-bag.jpg',
      description: 'Natural golden jute tote with reinforced cotton handles.'
    },
    {
      id: 'dp-3',
      name: 'Traditional Mango Pickle',
      category: 'Homemade Foods',
      price: 260,
      stock: 32,
      status: 'Active',
      image: 'assets/images/homemade-food/mango-pickle.jpg',
      description: 'Small-batch raw mango pickle cured in cold-pressed gingelly oil.'
    },
    {
      id: 'dp-4',
      name: 'Handwoven Cotton Saree',
      category: 'Clothing & Textiles',
      price: 2450,
      stock: 7,
      status: 'Active',
      image: 'assets/images/textiles/cotton-saree.jpg',
      description: 'Breathable 80-count combed cotton saree with harvest gold border.'
    },
    {
      id: 'dp-5',
      name: 'Cotton Stole',
      category: 'Clothing & Textiles',
      price: 680,
      stock: 14,
      status: 'Draft',
      image: 'assets/images/textiles/cotton-stole.jpg',
      description: 'Soft handloom organic cotton stole with ikat weave.'
    }
  ];

  const DEFAULT_ORDERS = [
    { id: 'ORD-2401', customer: 'Lakshmi Narayanan', product: 'Palm Leaf Basket', qty: 2, date: '2026-11-12', amount: 960, status: 'New' },
    { id: 'ORD-2402', customer: 'Anitha Krishnan', product: 'Handwoven Cotton Saree', qty: 1, date: '2026-11-10', amount: 2450, status: 'Processing' },
    { id: 'ORD-2403', customer: 'Priya Venkatesh', product: 'Traditional Mango Pickle', qty: 3, date: '2026-11-08', amount: 780, status: 'Ready' },
    { id: 'ORD-2404', customer: 'Divya Subramanian', product: 'Handmade Jute Bag', qty: 2, date: '2026-11-03', amount: 1080, status: 'Completed' },
    { id: 'ORD-2405', customer: 'Karthik Raj', product: 'Cotton Stole', qty: 1, date: '2026-10-28', amount: 680, status: 'Completed' }
  ];

  const SAMPLE_TRANSACTIONS = [
    { id: 'TXN-901', date: '2026-11-10', desc: 'Settlement — ORD-2404 (Demo)', amount: 1080, status: 'Completed' },
    { id: 'TXN-902', date: '2026-11-04', desc: 'Settlement — ORD-2405 (Demo)', amount: 680, status: 'Completed' },
    { id: 'TXN-903', date: '2026-11-12', desc: 'Pending — ORD-2401 & ORD-2402 (Demo)', amount: 3410, status: 'Pending' },
    { id: 'TXN-904', date: '2026-10-20', desc: 'Monthly Craft Fair Payout (Demo)', amount: 4250, status: 'Completed' }
  ];

  function getProducts() {
    const raw = localStorage.getItem('thiral_dash_products');
    if (raw) {
      try { return JSON.parse(raw); } catch { /* fallback */ }
    }
    localStorage.setItem('thiral_dash_products', JSON.stringify(DEFAULT_PRODUCTS));
    return [...DEFAULT_PRODUCTS];
  }

  function saveProducts(list) {
    localStorage.setItem('thiral_dash_products', JSON.stringify(list));
  }

  function getOrders() {
    const raw = localStorage.getItem('thiral_dash_orders');
    if (raw) {
      try { return JSON.parse(raw); } catch { /* fallback */ }
    }
    localStorage.setItem('thiral_dash_orders', JSON.stringify(DEFAULT_ORDERS));
    return [...DEFAULT_ORDERS];
  }

  function saveOrders(list) {
    localStorage.setItem('thiral_dash_orders', JSON.stringify(list));
  }

  // 3. Shell Elements & Mobile Sidebar Drawer
  const dashSidebar = document.getElementById('dashSidebar');
  const dashBackdrop = document.getElementById('dashBackdrop');
  const dashMenuToggle = document.getElementById('dashMenuToggle');
  const dashViewTitle = document.getElementById('dashViewTitle');
  const dashContent = document.getElementById('dashContent');
  const dashUserName = document.getElementById('dashUserName');
  const dashUserGroup = document.getElementById('dashUserGroup');
  const dashTopbarName = document.getElementById('dashTopbarName');
  const dashMenuUserName = document.getElementById('dashMenuUserName');
  const dashMenuUserGroup = document.getElementById('dashMenuUserGroup');
  const navButtons = document.querySelectorAll('[data-dash-view]');

  function syncSidebarUser() {
    const person = session.contactPerson || 'Demo Seller';
    const group = session.groupName || 'SHG Collective';
    if (dashUserName) dashUserName.textContent = person;
    if (dashUserGroup) dashUserGroup.textContent = group;
    if (dashTopbarName) dashTopbarName.textContent = person.split(' ')[0];
    if (dashMenuUserName) dashMenuUserName.textContent = person;
    if (dashMenuUserGroup) dashMenuUserGroup.textContent = group;
  }
  syncSidebarUser();

  // Topbar Notifications & Profile Dropdowns
  const dashNotifBtn = document.getElementById('dashNotifBtn');
  const dashNotifMenu = document.getElementById('dashNotifMenu');
  const dashNotifBadge = document.getElementById('dashNotifBadge');
  const dashMarkReadBtn = document.getElementById('dashMarkReadBtn');
  const dashProfileBtn = document.getElementById('dashProfileBtn');
  const dashProfileMenu = document.getElementById('dashProfileMenu');

  function closeTopbarMenus() {
    if (dashNotifMenu) dashNotifMenu.hidden = true;
    if (dashNotifBtn) dashNotifBtn.setAttribute('aria-expanded', 'false');
    if (dashProfileMenu) dashProfileMenu.hidden = true;
    if (dashProfileBtn) dashProfileBtn.setAttribute('aria-expanded', 'false');
  }

  if (dashNotifBtn && dashNotifMenu) {
    dashNotifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dashNotifMenu.hidden;
      closeTopbarMenus();
      dashNotifMenu.hidden = !willOpen;
      dashNotifBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  if (dashProfileBtn && dashProfileMenu) {
    dashProfileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dashProfileMenu.hidden;
      closeTopbarMenus();
      dashProfileMenu.hidden = !willOpen;
      dashProfileBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  if (dashMarkReadBtn) {
    dashMarkReadBtn.addEventListener('click', () => {
      document.querySelectorAll('.dash-notif-item.unread').forEach((item) => {
        item.classList.remove('unread');
      });
      if (dashNotifBadge) dashNotifBadge.hidden = true;
    });
  }

  document.querySelectorAll('[data-profile-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeTopbarMenus();
      setActiveView(btn.dataset.profileAction);
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dash-dropdown-wrap')) {
      closeTopbarMenus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeTopbarMenus();
  });

  function closeSidebar() {
    if (dashSidebar) dashSidebar.classList.remove('open');
    if (dashBackdrop) dashBackdrop.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  if (dashMenuToggle) {
    dashMenuToggle.addEventListener('click', () => {
      if (dashSidebar) dashSidebar.classList.toggle('open');
      if (dashBackdrop) dashBackdrop.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
  }
  if (dashBackdrop) dashBackdrop.addEventListener('click', closeSidebar);

  let currentView = 'overview';
  let editingProductId = null;

  function setActiveView(viewName, editId = null) {
    if (viewName === 'logout') {
      localStorage.removeItem('thiral_session');
      window.location.href = 'index.html';
      return;
    }

    currentView = viewName;
    editingProductId = editId;

    navButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.dashView === viewName);
    });

    closeSidebar();
    renderView(viewName);
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => setActiveView(btn.dataset.dashView));
  });

  function statusBadgeClass(status) {
    const s = String(status).toLowerCase();
    if (s === 'active' || s === 'completed') return 'status-active';
    if (s === 'new' || s === 'ready' || s === 'pending') return 'status-new';
    if (s === 'processing') return 'status-processing';
    return 'status-draft';
  }

  // 4. Render Views
  function renderView(view) {
    const products = getProducts();
    const orders = getOrders();
    const activeCount = products.filter((p) => p.status === 'Active').length;
    const newOrdersCount = orders.filter((o) => o.status === 'New').length;
    const totalEarnings = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + Number(o.amount || 0), 0);

    if (view === 'overview') {
      if (dashViewTitle) dashViewTitle.textContent = 'Dashboard Overview';
      const monthlyBars = [
        { label: 'Jun', val: 3200, pct: 48 },
        { label: 'Jul', val: 4100, pct: 62 },
        { label: 'Aug', val: 3850, pct: 58 },
        { label: 'Sep', val: 5200, pct: 78 },
        { label: 'Oct', val: 4930, pct: 74 },
        { label: 'Nov', val: totalEarnings, pct: 90 }
      ];

      dashContent.innerHTML = `
        <div class="dash-panel" style="background:var(--plum);color:var(--ivory);border:none;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
            <div>
              <p style="color:var(--gold);font-size:0.78rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;margin-bottom:0.35rem;">Frontend Seller Management Demo</p>
              <h1 style="color:var(--ivory);font-size:clamp(1.6rem,3vw,2.25rem);margin-bottom:0.25rem;">GOOD MORNING, SELLER!</h1>
              <p style="color:rgba(248,244,236,0.82);">Signed in as <strong>${session.groupName}</strong>. All figures below are sample demonstration data.</p>
            </div>
            <div class="btn-group dash-welcome-cta">
              <button type="button" class="btn btn-primary btn-sm" id="quickAddProdBtn"><i class="bi bi-plus-lg"></i> Add Product</button>
              <button type="button" class="btn btn-outline-light btn-sm" id="quickOrdersBtn">View Orders</button>
            </div>
          </div>
        </div>

        <div class="dash-kpi-grid">
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Total Products</div>
            <div class="dash-kpi-value">${products.length}</div>
            <div class="dash-kpi-note">Sample catalog items</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Active Products</div>
            <div class="dash-kpi-value">${activeCount}</div>
            <div class="dash-kpi-note">Visible in demo list</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">New Orders</div>
            <div class="dash-kpi-value">${newOrdersCount}</div>
            <div class="dash-kpi-note">Awaiting processing</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Total Earnings (Demo)</div>
            <div class="dash-kpi-value">₹${totalEarnings.toLocaleString('en-IN')}</div>
            <div class="dash-kpi-note">Simulated order value</div>
          </div>
        </div>

        <div class="dash-two-col">
          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Sales Overview (Sample Data)</h3>
              <span class="dash-demo-pill">INR · Demo Chart</span>
            </div>
            <div class="css-bar-chart" aria-label="Sample monthly sales bar chart">
              ${monthlyBars.map((b) => `
                <div class="bar-col">
                  <span class="bar-val">₹${b.val.toLocaleString('en-IN')}</span>
                  <div class="bar-fill" style="height:${b.pct}%;" title="${b.label}: ₹${b.val}"></div>
                  <span class="bar-label">${b.label}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Top Products (Demo)</h3>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              ${products.slice(0, 3).map((p) => `
                <div style="display:flex;align-items:center;gap:0.85rem;padding-bottom:0.75rem;border-bottom:1px solid var(--beige);">
                  <img src="${p.image}" alt="${p.name}" class="dash-thumb">
                  <div style="flex:1;min-width:0;">
                    <strong style="display:block;font-size:0.95rem;">${p.name}</strong>
                    <span style="font-size:0.8rem;color:var(--muted);">${p.category} · Stock: ${p.stock}</span>
                  </div>
                  <strong style="color:var(--plum);">₹${p.price.toLocaleString('en-IN')}</strong>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="dash-two-col">
          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Recent Orders (Demo)</h3>
              <button type="button" class="btn btn-outline btn-sm" id="overviewSeeAllOrders">Manage Orders</button>
            </div>
            <div class="table-wrap">
              <table class="dash-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  ${orders.slice(0, 4).map((o) => `
                    <tr>
                      <td><strong>${o.id}</strong></td>
                      <td>${o.customer}</td>
                      <td>${o.product}</td>
                      <td>₹${o.amount.toLocaleString('en-IN')}</td>
                      <td><span class="status-badge ${statusBadgeClass(o.status)}">${o.status}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Recent Activity</h3>
            </div>
            <ul style="display:flex;flex-direction:column;gap:0.85rem;font-size:0.9rem;">
              <li><i class="bi bi-check-circle" style="color:var(--plum);"></i> Demo session started for <strong>${session.groupName}</strong>.</li>
              <li><i class="bi bi-bag-check" style="color:var(--gold-dark);"></i> Order <strong>ORD-2401</strong> marked as New (sample).</li>
              <li><i class="bi bi-box-seam" style="color:var(--plum);"></i> ${activeCount} products currently active in seller catalog.</li>
              <li><i class="bi bi-info-circle" style="color:var(--muted);"></i> Changes save locally in your browser's localStorage.</li>
            </ul>
          </div>
        </div>
      `;

      document.getElementById('quickAddProdBtn')?.addEventListener('click', () => setActiveView('add-product'));
      document.getElementById('quickOrdersBtn')?.addEventListener('click', () => setActiveView('orders'));
      document.getElementById('overviewSeeAllOrders')?.addEventListener('click', () => setActiveView('orders'));
      return;
    }

    if (view === 'products') {
      if (dashViewTitle) dashViewTitle.textContent = 'My Products';
      dashContent.innerHTML = `
        <div class="dash-panel">
          <div class="dash-panel-header">
            <div>
              <h3>Product Management (Demo)</h3>
              <p style="font-size:0.86rem;color:var(--muted);">Add, edit, or remove products stored in localStorage.</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="dashAddNewProdBtn"><i class="bi bi-plus-lg"></i> Add Product</button>
          </div>
          <div class="dash-filter-bar">
            <input type="search" id="dashProdSearch" class="input-control" placeholder="Search product name...">
            <select id="dashProdCatFilter" class="input-control">
              <option value="All">All Categories</option>
              <option value="Handmade Crafts">Handmade Crafts</option>
              <option value="Homemade Foods">Homemade Foods</option>
              <option value="Clothing & Textiles">Clothing & Textiles</option>
              <option value="Beauty & Lifestyle">Beauty & Lifestyle</option>
              <option value="Agriculture Products">Agriculture Products</option>
              <option value="Home Essentials">Home Essentials</option>
            </select>
          </div>
          <div class="table-wrap">
            <table class="dash-table">
              <thead>
                <tr>
                  <th>Image</th><th>Product Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody id="dashProdTableBody"></tbody>
            </table>
          </div>
        </div>
      `;

      const tbody = document.getElementById('dashProdTableBody');
      const searchEl = document.getElementById('dashProdSearch');
      const catEl = document.getElementById('dashProdCatFilter');

      function renderProdRows() {
        const q = searchEl.value.trim().toLowerCase();
        const c = catEl.value;
        const list = getProducts().filter((p) => {
          const mq = !q || p.name.toLowerCase().includes(q);
          const mc = c === 'All' || p.category === c;
          return mq && mc;
        });

        tbody.innerHTML = list.length ? list.map((p) => `
          <tr>
            <td><img src="${p.image}" alt="${p.name}" class="dash-thumb"></td>
            <td><strong>${p.name}</strong></td>
            <td>${p.category}</td>
            <td>₹${Number(p.price).toLocaleString('en-IN')}</td>
            <td>${p.stock}</td>
            <td><span class="status-badge ${statusBadgeClass(p.status)}">${p.status}</span></td>
            <td>
              <div style="display:flex;gap:0.45rem;">
                <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${p.id}">Edit</button>
                <button type="button" class="btn btn-outline btn-sm" style="border-color:#B3261E;color:#B3261E;" data-del-prod="${p.id}">Delete</button>
              </div>
            </td>
          </tr>
        `).join('') : `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:2rem;">No matching products found.</td></tr>`;

        tbody.querySelectorAll('[data-edit-prod]').forEach((b) =>
          b.addEventListener('click', () => setActiveView('add-product', b.dataset.editProd))
        );
        tbody.querySelectorAll('[data-del-prod]').forEach((b) =>
          b.addEventListener('click', () => {
            const updated = getProducts().filter((item) => item.id !== b.dataset.delProd);
            saveProducts(updated);
            renderProdRows();
          })
        );
      }

      renderProdRows();
      searchEl.addEventListener('input', renderProdRows);
      catEl.addEventListener('change', renderProdRows);
      document.getElementById('dashAddNewProdBtn')?.addEventListener('click', () => setActiveView('add-product'));
      return;
    }

    if (view === 'add-product') {
      const existing = editingProductId ? products.find((p) => p.id === editingProductId) : null;
      if (dashViewTitle) dashViewTitle.textContent = existing ? 'Edit Product' : 'Add Product';

      const defaultImg = existing ? existing.image : 'assets/images/handmade-crafts/palm-leaf-basket.jpg';

      dashContent.innerHTML = `
        <div class="dash-panel" style="max-width:860px;">
          <div class="dash-panel-header">
            <h3>${existing ? 'Edit Product Details' : 'Add New Product (Demo)'}</h3>
            <span class="dash-demo-pill">Saved to localStorage</span>
          </div>
          <div id="dashProdAlert" class="form-alert"></div>
          <form id="dashProductForm" novalidate>
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label" for="dpName">Product Name *</label>
                <input type="text" id="dpName" class="input-control" value="${existing ? existing.name : ''}" placeholder="e.g. Handwoven Palm Basket">
                <span class="field-error" id="errDpName"></span>
              </div>
              <div class="form-group">
                <label class="form-label" for="dpCategory">Category *</label>
                <select id="dpCategory" class="input-control">
                  ${['Handmade Crafts', 'Homemade Foods', 'Clothing & Textiles', 'Beauty & Lifestyle', 'Agriculture Products', 'Home Essentials'].map((c) => `
                    <option value="${c}" ${existing && existing.category === c ? 'selected' : ''}>${c}</option>
                  `).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="dpPrice">Price (INR ₹) *</label>
                <input type="number" id="dpPrice" class="input-control" min="1" value="${existing ? existing.price : ''}" placeholder="450">
                <span class="field-error" id="errDpPrice"></span>
              </div>
              <div class="form-group">
                <label class="form-label" for="dpStock">Available Stock *</label>
                <input type="number" id="dpStock" class="input-control" min="0" value="${existing ? existing.stock : '10'}">
                <span class="field-error" id="errDpStock"></span>
              </div>
              <div class="form-group">
                <label class="form-label" for="dpImage">Product Image URL / Path *</label>
                <input type="text" id="dpImage" class="input-control" value="${defaultImg}">
                <span class="field-error" id="errDpImage"></span>
              </div>
              <div class="form-group">
                <label class="form-label" for="dpStatus">Product Status</label>
                <select id="dpStatus" class="input-control">
                  <option value="Active" ${!existing || existing.status === 'Active' ? 'selected' : ''}>Active</option>
                  <option value="Draft" ${existing && existing.status === 'Draft' ? 'selected' : ''}>Draft</option>
                </select>
              </div>
              <div class="form-group full">
                <label class="form-label" for="dpDesc">Product Description *</label>
                <textarea id="dpDesc" rows="3" class="input-control" placeholder="Describe materials, craft process, and dimensions...">${existing ? existing.description : ''}</textarea>
                <span class="field-error" id="errDpDesc"></span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;padding:1rem;background:var(--ivory);border-radius:var(--radius-sm);border:1px solid var(--beige);">
              <img id="dpPreviewImg" src="${defaultImg}" alt="Product preview" style="width:86px;height:86px;object-fit:cover;border-radius:var(--radius-sm);border:1px solid var(--beige);">
              <div>
                <strong style="display:block;font-size:0.9rem;">Live Image Preview</strong>
                <span style="font-size:0.82rem;color:var(--muted);">Enter a valid image path or URL above to preview.</span>
              </div>
            </div>
            <div class="btn-group">
              <button type="submit" class="btn btn-primary">${existing ? 'Save Changes' : 'Save Product'}</button>
              <button type="button" class="btn btn-outline" id="dpCancelBtn">Cancel</button>
            </div>
          </form>
        </div>
      `;

      const imgInput = document.getElementById('dpImage');
      const previewImg = document.getElementById('dpPreviewImg');
      imgInput.addEventListener('input', () => {
        if (imgInput.value.trim()) previewImg.src = imgInput.value.trim();
      });

      document.getElementById('dpCancelBtn').addEventListener('click', () => setActiveView('products'));

      document.getElementById('dashProductForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('dpName').value.trim();
        const category = document.getElementById('dpCategory').value;
        const price = Number(document.getElementById('dpPrice').value);
        const stock = Number(document.getElementById('dpStock').value);
        const image = document.getElementById('dpImage').value.trim();
        const status = document.getElementById('dpStatus').value;
        const description = document.getElementById('dpDesc').value.trim();

        let ok = true;
        ['errDpName', 'errDpPrice', 'errDpStock', 'errDpImage', 'errDpDesc'].forEach((id) => {
          document.getElementById(id).textContent = '';
        });

        if (name.length < 2) { document.getElementById('errDpName').textContent = 'Enter a product name.'; ok = false; }
        if (!price || price <= 0) { document.getElementById('errDpPrice').textContent = 'Enter a valid price.'; ok = false; }
        if (isNaN(stock) || stock < 0) { document.getElementById('errDpStock').textContent = 'Enter valid stock quantity.'; ok = false; }
        if (!image) { document.getElementById('errDpImage').textContent = 'Provide an image path or URL.'; ok = false; }
        if (description.length < 8) { document.getElementById('errDpDesc').textContent = 'Enter a short description.'; ok = false; }
        if (!ok) return;

        const list = getProducts();
        if (existing) {
          const idx = list.findIndex((p) => p.id === existing.id);
          if (idx !== -1) list[idx] = { ...existing, name, category, price, stock, image, status, description };
        } else {
          list.unshift({ id: 'dp-' + Date.now(), name, category, price, stock, image, status, description });
        }
        saveProducts(list);
        setActiveView('products');
      });
      return;
    }

    if (view === 'orders') {
      if (dashViewTitle) dashViewTitle.textContent = 'Orders';
      dashContent.innerHTML = `
        <div class="dash-panel">
          <div class="dash-panel-header">
            <div>
              <h3>Order Management (Sample Demo Data)</h3>
              <p style="font-size:0.86rem;color:var(--muted);">Update demonstration order statuses; changes persist in localStorage.</p>
            </div>
          </div>
          <div class="dash-filter-bar">
            <input type="search" id="orderSearchInput" class="input-control" placeholder="Search order ID, customer, or product...">
            <select id="orderStatusFilter" class="input-control">
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Processing">Processing</option>
              <option value="Ready">Ready</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div class="table-wrap">
            <table class="dash-table">
              <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Qty</th><th>Date</th><th>Amount</th><th>Status</th><th>Update</th></tr>
              </thead>
              <tbody id="ordersTableBody"></tbody>
            </table>
          </div>
        </div>
      `;

      const tbody = document.getElementById('ordersTableBody');
      const oSearch = document.getElementById('orderSearchInput');
      const oFilter = document.getElementById('orderStatusFilter');

      function renderOrderRows() {
        const q = oSearch.value.trim().toLowerCase();
        const st = oFilter.value;
        const list = getOrders().filter((o) => {
          const mq = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q);
          const ms = st === 'All' || o.status === st;
          return mq && ms;
        });

        tbody.innerHTML = list.length ? list.map((o) => `
          <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customer}</td>
            <td>${o.product}</td>
            <td>${o.qty}</td>
            <td>${o.date}</td>
            <td>₹${Number(o.amount).toLocaleString('en-IN')}</td>
            <td><span class="status-badge ${statusBadgeClass(o.status)}">${o.status}</span></td>
            <td>
              <select class="input-control" style="min-height:34px;padding:0.25rem 0.5rem;" data-order-status="${o.id}" aria-label="Update status for ${o.id}">
                ${['New', 'Processing', 'Ready', 'Completed', 'Cancelled'].map((s) => `
                  <option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>
                `).join('')}
              </select>
            </td>
          </tr>
        `).join('') : `<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:2rem;">No orders match your filter.</td></tr>`;

        tbody.querySelectorAll('[data-order-status]').forEach((sel) => {
          sel.addEventListener('change', () => {
            const updated = getOrders().map((o) => o.id === sel.dataset.orderStatus ? { ...o, status: sel.value } : o);
            saveOrders(updated);
            renderOrderRows();
          });
        });
      }

      renderOrderRows();
      oSearch.addEventListener('input', renderOrderRows);
      oFilter.addEventListener('change', renderOrderRows);
      return;
    }

    if (view === 'earnings') {
      if (dashViewTitle) dashViewTitle.textContent = 'Earnings';
      const completedTotal = SAMPLE_TRANSACTIONS.filter((t) => t.status === 'Completed').reduce((s, t) => s + t.amount, 0);
      const pendingTotal = SAMPLE_TRANSACTIONS.filter((t) => t.status === 'Pending').reduce((s, t) => s + t.amount, 0);
      const completedOrdersCount = orders.filter((o) => o.status === 'Completed').length;

      dashContent.innerHTML = `
        <div class="dash-kpi-grid">
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Total Earnings (Demo)</div>
            <div class="dash-kpi-value">₹${(completedTotal + pendingTotal).toLocaleString('en-IN')}</div>
            <div class="dash-kpi-note">Sample cumulative figure</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Monthly Earnings (Demo)</div>
            <div class="dash-kpi-value">₹${totalEarnings.toLocaleString('en-IN')}</div>
            <div class="dash-kpi-note">Current demo cycle</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Pending Amount (Demo)</div>
            <div class="dash-kpi-value">₹${pendingTotal.toLocaleString('en-IN')}</div>
            <div class="dash-kpi-note">Simulated settlement</div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-label">Completed Orders</div>
            <div class="dash-kpi-value">${completedOrdersCount}</div>
            <div class="dash-kpi-note">Out of ${orders.length} demo orders</div>
          </div>
        </div>

        <div class="dash-panel">
          <div class="dash-panel-header">
            <h3>Transaction History (Sample Demo Data)</h3>
            <select id="txnDateFilter" class="input-control" style="max-width:220px;">
              <option value="all">All Dates</option>
              <option value="2026-11">November 2026</option>
              <option value="2026-10">October 2026</option>
            </select>
          </div>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Transaction ID</th><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody id="txnTableBody"></tbody>
            </table>
          </div>
        </div>
      `;

      const txnBody = document.getElementById('txnTableBody');
      const dateSel = document.getElementById('txnDateFilter');

      function renderTxns() {
        const val = dateSel.value;
        const rows = SAMPLE_TRANSACTIONS.filter((t) => val === 'all' || t.date.startsWith(val));
        txnBody.innerHTML = rows.map((t) => `
          <tr>
            <td><strong>${t.id}</strong></td>
            <td>${t.date}</td>
            <td>${t.desc}</td>
            <td>₹${t.amount.toLocaleString('en-IN')}</td>
            <td><span class="status-badge ${statusBadgeClass(t.status)}">${t.status}</span></td>
          </tr>
        `).join('');
      }
      renderTxns();
      dateSel.addEventListener('change', renderTxns);
      return;
    }

    if (view === 'profile') {
      if (dashViewTitle) dashViewTitle.textContent = 'My Profile';
      dashContent.innerHTML = `
        <div class="dash-panel" style="max-width:820px;">
          <div class="dash-panel-header">
            <h3>Seller Group Profile (Demo)</h3>
            <span class="dash-demo-pill">Saved locally</span>
          </div>
          <div id="profileAlert" class="form-alert"></div>
          <form id="dashProfileForm">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label" for="profGroup">Group / Business Name</label>
                <input type="text" id="profGroup" class="input-control" value="${session.groupName || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="profPerson">Contact Person</label>
                <input type="text" id="profPerson" class="input-control" value="${session.contactPerson || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="profPhone">Phone Number</label>
                <input type="text" id="profPhone" class="input-control" value="${session.phone || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="profEmail">Email Address</label>
                <input type="email" id="profEmail" class="input-control" value="${session.email || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="profDistrict">District</label>
                <input type="text" id="profDistrict" class="input-control" value="${session.district || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="profCategory">Primary Product Category</label>
                <select id="profCategory" class="input-control">
                  ${['Handmade Crafts', 'Homemade Foods', 'Clothing & Textiles', 'Beauty & Lifestyle', 'Agriculture Products', 'Home Essentials'].map((c) => `
                    <option value="${c}" ${session.category === c ? 'selected' : ''}>${c}</option>
                  `).join('')}
                </select>
              </div>
              <div class="form-group full">
                <label class="form-label" for="profDesc">Business Description</label>
                <textarea id="profDesc" rows="3" class="input-control">${session.description || ''}</textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-primary">Save Profile Changes</button>
          </form>
        </div>
      `;

      document.getElementById('dashProfileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        session.groupName = document.getElementById('profGroup').value.trim();
        session.contactPerson = document.getElementById('profPerson').value.trim();
        session.phone = document.getElementById('profPhone').value.trim();
        session.email = document.getElementById('profEmail').value.trim();
        session.district = document.getElementById('profDistrict').value.trim();
        session.category = document.getElementById('profCategory').value;
        session.description = document.getElementById('profDesc').value.trim();
        localStorage.setItem('thiral_session', JSON.stringify(session));
        syncSidebarUser();
        const alert = document.getElementById('profileAlert');
        alert.className = 'form-alert success show';
        alert.textContent = 'Profile updated in localStorage (frontend demonstration).';
      });
      return;
    }

    if (view === 'support') {
      if (dashViewTitle) dashViewTitle.textContent = 'Help & Support';
      dashContent.innerHTML = `
        <div class="dash-two-col">
          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Seller Guidance & FAQs</h3>
            </div>
            <div class="faq-item open">
              <button type="button" class="faq-trigger">How do I list a new product? <i class="bi bi-chevron-down"></i></button>
              <div class="faq-body">Select "Add Product" from the sidebar, enter clear product details, set an INR price, and preview your product image before saving.</div>
            </div>
            <div class="faq-item">
              <button type="button" class="faq-trigger">How should we photograph handmade products? <i class="bi bi-chevron-down"></i></button>
              <div class="faq-body">Use natural morning or afternoon daylight near a window, place items on a clean wooden or ivory cloth surface, and avoid text overlays.</div>
            </div>
            <div class="faq-item">
              <button type="button" class="faq-trigger">How do I update an order's status? <i class="bi bi-chevron-down"></i></button>
              <div class="faq-body">Open "Orders" in the sidebar and use the status dropdown beside any order to move it from New to Processing, Ready, or Completed.</div>
            </div>
            <div class="faq-item">
              <button type="button" class="faq-trigger">Is this dashboard connected to a live server? <i class="bi bi-chevron-down"></i></button>
              <div class="faq-body">No. This is a frontend-only demonstration using browser localStorage. Frontend login protection is not production-grade security.</div>
            </div>
          </div>

          <div class="dash-panel">
            <div class="dash-panel-header">
              <h3>Contact Support (Demo)</h3>
            </div>
            <div id="supportAlert" class="form-alert"></div>
            <form id="supportForm">
              <div class="form-group">
                <label class="form-label" for="supSubject">Topic</label>
                <input type="text" id="supSubject" class="input-control" placeholder="e.g. Product listing help" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="supMsg">Message</label>
                <textarea id="supMsg" rows="4" class="input-control" placeholder="Describe how we can assist your SHG..." required></textarea>
              </div>
              <button type="submit" class="btn btn-plum">Send Demo Enquiry</button>
            </form>
          </div>
        </div>
      `;

      dashContent.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.closest('.faq-item').classList.toggle('open');
        });
      });

      document.getElementById('supportForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const alert = document.getElementById('supportAlert');
        alert.className = 'form-alert success show';
        alert.textContent = 'Support enquiry recorded in this frontend demonstration. No real support ticket was transmitted.';
        e.target.reset();
      });
    }
  }

  renderView('overview');
})();

