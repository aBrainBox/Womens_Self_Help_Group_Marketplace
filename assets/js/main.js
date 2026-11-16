/* ==========================================================================
   THIRAL MARKET — Shared Navigation, Animations, Lightbox & Demo Catalog
   ========================================================================== */

(function () {
  'use strict';

  // 0. Theme (Light / Dark) & Direction (LTR / RTL) Persistence
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem('thiral_theme') || 'light';
  const savedDir = localStorage.getItem('thiral_dir') || 'ltr';
  rootEl.setAttribute('data-theme', savedTheme);
  rootEl.setAttribute('dir', savedDir);

  function syncUtilityButtons() {
    const isDark = rootEl.getAttribute('data-theme') === 'dark';
    const isRtl = rootEl.getAttribute('dir') === 'rtl';
    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      const icon = btn.querySelector('i');
      if (icon) icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon-stars';
    });
    document.querySelectorAll('[data-toggle-rtl]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isRtl));
      btn.setAttribute('title', isRtl ? 'Switch to LTR' : 'Switch to RTL');
    });
  }

  document.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('[data-toggle-theme]');
    if (themeBtn) {
      const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      rootEl.setAttribute('data-theme', next);
      localStorage.setItem('thiral_theme', next);
      syncUtilityButtons();
      return;
    }
    const rtlBtn = e.target.closest('[data-toggle-rtl]');
    if (rtlBtn) {
      const next = rootEl.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
      rootEl.setAttribute('dir', next);
      localStorage.setItem('thiral_dir', next);
      syncUtilityButtons();
    }
  });

  syncUtilityButtons();

  // Demo Product Catalog (Frontend Demonstration Data)
  window.THIRAL_CATALOG = [
    // HANDMADE CRAFTS (4)
    {
      id: 'tm-101',
      name: 'Palm Leaf Basket',
      category: 'Handmade Crafts',
      price: 480,
      seller: 'Mullai Women Collective',
      location: 'Tirunelveli, Tamil Nadu',
      image: 'assets/images/handmade-crafts/palm-leaf-basket.jpg',
      description: 'Handwoven from sun-dried palmyra palm leaves using traditional South Indian plaiting techniques. Ideal for bread, fruit, or tabletop storage.'
    },
    {
      id: 'tm-102',
      name: 'Handmade Jute Bag',
      category: 'Handmade Crafts',
      price: 540,
      seller: 'Kaveri Craft SHG',
      location: 'Thanjavur, Tamil Nadu',
      image: 'assets/images/handmade-crafts/jute-bag.jpg',
      description: 'Sturdy natural golden jute tote with reinforced cotton webbing handles and a subtle handwoven border for everyday market errands.'
    },
    {
      id: 'tm-103',
      name: 'Bamboo Utility Basket',
      category: 'Handmade Crafts',
      price: 620,
      seller: 'Nilgiri Vanam Artisans',
      location: 'Gudalur, Tamil Nadu',
      image: 'assets/images/handmade-crafts/bamboo-basket.jpg',
      description: 'Fine-split seasoned bamboo utility basket crafted with tight rim binding for kitchen, pantry, or living room organization.'
    },
    {
      id: 'tm-104',
      name: 'Handcrafted Decor Set',
      category: 'Handmade Crafts',
      price: 790,
      seller: 'Chettinad Clay & Weave',
      location: 'Karaikudi, Tamil Nadu',
      image: 'assets/images/community/shg-crafts-group.jpg',
      description: 'Artisan-painted terracotta vessels and woven grass accents crafted by a seven-member women collective in Karaikudi.'
    },

    // HOMEMADE FOODS (5)
    {
      id: 'tm-201',
      name: 'Traditional Mango Pickle',
      category: 'Homemade Foods',
      price: 260,
      seller: 'Annapoorani Kitchen SHG',
      location: 'Madurai, Tamil Nadu',
      image: 'assets/images/homemade-food/mango-pickle.jpg',
      description: 'Small-batch raw mango avakkai cured in cold-pressed gingelly oil with stone-ground mustard, fenugreek, and sun-dried Guntur chillies.'
    },
    {
      id: 'tm-202',
      name: 'Lemon Pickle',
      category: 'Homemade Foods',
      price: 230,
      seller: 'Narmada Mahila Foods',
      location: 'Coimbatore, Tamil Nadu',
      image: 'assets/images/homemade-food/lemon-pickle.jpg',
      description: 'Tangy, naturally matured country lemon pickle prepared in hygienic community kitchens with zero artificial preservatives.'
    },
    {
      id: 'tm-203',
      name: 'Homemade Papad',
      category: 'Homemade Foods',
      price: 180,
      seller: 'Vaigai Home Makers',
      location: 'Dindigul, Tamil Nadu',
      image: 'assets/images/homemade-food/homemade-papad.jpg',
      description: 'Hand-rolled black gram appalam sun-dried on woven bamboo mats for an airy, crisp crunch.'
    },
    {
      id: 'tm-204',
      name: 'Traditional Spice Mix',
      category: 'Homemade Foods',
      price: 295,
      seller: 'Annapoorani Kitchen SHG',
      location: 'Madurai, Tamil Nadu',
      image: 'assets/images/women-stories/food-prep-lemons.jpg',
      description: 'Slow-roasted and freshly milled South Indian sambar & kulambu masala blend made from whole farm-sourced spices.'
    },
    {
      id: 'tm-205',
      name: 'Millet Snacks',
      category: 'Homemade Foods',
      price: 210,
      seller: 'Thamarai Rural Foods',
      location: 'Salem, Tamil Nadu',
      image: 'assets/images/women-stories/community-kitchen.jpg',
      description: 'Crunchy hand-pressed ragi and foxtail millet murukku seasoned with cumin, sesame, and cold-pressed groundnut oil.'
    },

    // CLOTHING & TEXTILES (4)
    {
      id: 'tm-301',
      name: 'Handwoven Cotton Saree',
      category: 'Clothing & Textiles',
      price: 2450,
      seller: 'Sengai Handloom Weavers',
      location: 'Kanchipuram, Tamil Nadu',
      image: 'assets/images/textiles/cotton-saree.jpg',
      description: 'Breathable 80-count combed cotton saree woven on pit looms with a classic plum body and harvest gold zari border.'
    },
    {
      id: 'tm-302',
      name: 'Cotton Stole',
      category: 'Clothing & Textiles',
      price: 680,
      seller: 'Poompuhar Women Looms',
      location: 'Erode, Tamil Nadu',
      image: 'assets/images/textiles/cotton-stole.jpg',
      description: 'Feather-light organic cotton stole featuring delicate ikat motifs and hand-knotted fringes.'
    },
    {
      id: 'tm-303',
      name: 'Handmade Table Runner',
      category: 'Clothing & Textiles',
      price: 750,
      seller: 'Kaveri Craft SHG',
      location: 'Karur, Tamil Nadu',
      image: 'assets/images/textiles/table-runner.jpg',
      description: 'Heavyweight handloom cotton dining runner with geometric temple borders in warm earthy tones.'
    },
    {
      id: 'tm-304',
      name: 'Traditional Fabric Bag',
      category: 'Clothing & Textiles',
      price: 490,
      seller: 'Thenral Tailoring Unit',
      location: 'Trichy, Tamil Nadu',
      image: 'assets/images/textiles/fabric-bag.jpg',
      description: 'Quilted, block-printed cotton shoulder bag stitched by women tailors with an inner pocket and brass snap.'
    },

    // BEAUTY & LIFESTYLE (4)
    {
      id: 'tm-401',
      name: 'Handmade Herbal Soap',
      category: 'Beauty & Lifestyle',
      price: 195,
      seller: 'Vana Botanicals SHG',
      location: 'Palakkad, Kerala',
      image: 'assets/images/packaging/women-packaging.jpg',
      description: 'Cold-process bathing bars crafted with coconut oil, wild turmeric, neem leaf extract, and vetiver.'
    },
    {
      id: 'tm-402',
      name: 'Natural Bath Powder',
      category: 'Beauty & Lifestyle',
      price: 240,
      seller: 'Vana Botanicals SHG',
      location: 'Palakkad, Kerala',
      image: 'assets/images/women-stories/women-weaving-textiles.jpg',
      description: 'Traditional nalangu maavu herbal ubtan blended from green gram, kasturi manjal, rose petals, and sandalwood.'
    },
    {
      id: 'tm-403',
      name: 'Handmade Candles',
      category: 'Beauty & Lifestyle',
      price: 380,
      seller: 'Deepam Women Enterprise',
      location: 'Pondicherry',
      image: 'assets/images/hero/hero-editorial-main.jpg',
      description: 'Hand-poured beeswax and soy pillar candles infused with lemongrass and cardamom essential oils.'
    },
    {
      id: 'tm-404',
      name: 'Herbal Hair Care Oil',
      category: 'Beauty & Lifestyle',
      price: 320,
      seller: 'Kaveri Botanicals',
      location: 'Thanjavur, Tamil Nadu',
      image: 'assets/images/community/market-stalls.jpg',
      description: 'Slow-infused virgin coconut oil simmered with fresh hibiscus, curry leaves, amla, and bhringraj.'
    },

    // AGRICULTURE PRODUCTS (4)
    {
      id: 'tm-501',
      name: 'Traditional Millet Products',
      category: 'Agriculture Products',
      price: 220,
      seller: 'Pasumai Farmers SHG',
      location: 'Dharmapuri, Tamil Nadu',
      image: 'assets/images/community/digital-training.jpg',
      description: 'Unpolished foxtail, little, and kodo millet grains grown by women-led dryland farming collectives.'
    },
    {
      id: 'tm-502',
      name: 'Native Seeds Pack',
      category: 'Agriculture Products',
      price: 160,
      seller: 'Pasumai Farmers SHG',
      location: 'Dharmapuri, Tamil Nadu',
      image: 'assets/images/hero/shg-meeting-hero.jpg',
      description: 'Open-pollinated heirloom kitchen garden seed kit featuring country brinjal, okra, and greens.'
    },
    {
      id: 'tm-503',
      name: 'Dried Culinary Herbs',
      category: 'Agriculture Products',
      price: 190,
      seller: 'Nilgiri Vanam Artisans',
      location: 'Kotagiri, Tamil Nadu',
      image: 'assets/images/women-stories/artisan-tassels-workshop.jpg',
      description: 'Shade-dried tulsi, curry leaves, and moringa leaf powder harvested at peak aroma.'
    },
    {
      id: 'tm-504',
      name: 'Natural Farm Produce',
      category: 'Agriculture Products',
      price: 340,
      seller: 'Kaveri Agro Collective',
      location: 'Erode, Tamil Nadu',
      image: 'assets/images/community/women-entrepreneurs-laptop.jpg',
      description: 'Sun-cured Erode turmeric fingers, palm jaggery blocks, and seedless farm tamarind.'
    },

    // HOME ESSENTIALS (4)
    {
      id: 'tm-601',
      name: 'Handmade Korai Mats',
      category: 'Home Essentials',
      price: 890,
      seller: 'Pattamadai Weavers SHG',
      location: 'Tirunelveli, Tamil Nadu',
      image: 'assets/images/handmade-crafts/palm-leaf-basket.jpg',
      description: 'Cool, breathable river-grass korai floor mat woven on traditional looms with cotton warp.'
    },
    {
      id: 'tm-602',
      name: 'Natural Coir Products',
      category: 'Home Essentials',
      price: 360,
      seller: 'Alleppey Coir Sisters',
      location: 'Alappuzha, Kerala',
      image: 'assets/images/handmade-crafts/bamboo-basket.jpg',
      description: 'Biodegradable braided coconut coir planters and kitchen scrubbers spun by coastal women artisans.'
    },
    {
      id: 'tm-603',
      name: 'Reusable Storage Bags',
      category: 'Home Essentials',
      price: 310,
      seller: 'Thenral Tailoring Unit',
      location: 'Trichy, Tamil Nadu',
      image: 'assets/images/textiles/fabric-bag.jpg',
      description: 'Set of four unbleached cotton drawstring pouches for zero-waste pantry and produce storage.'
    },
    {
      id: 'tm-604',
      name: 'Decorative Home Accessories',
      category: 'Home Essentials',
      price: 580,
      seller: 'Chettinad Clay & Weave',
      location: 'Karaikudi, Tamil Nadu',
      image: 'assets/images/women-stories/tailoring-studio.jpg',
      description: 'Hand-finished cotton tassels, table coasters, and woven wall accents for warm South Indian interiors.'
    },
    {
      id: 'tm-605',
      name: 'Handcrafted Cotton Tassels',
      category: 'Handmade Crafts',
      price: 290,
      seller: 'Nila Craft Collective',
      location: 'Coimbatore, Tamil Nadu',
      image: 'assets/images/women-stories/artisan-tassels-workshop.jpg',
      description: 'Vibrant hand-knotted cotton and zari doorway tassels crafted by women artisans for festive decor.'
    },
    {
      id: 'tm-606',
      name: 'Botanical Gift Box Set',
      category: 'Beauty & Lifestyle',
      price: 640,
      seller: 'Vana Herbal Collective',
      location: 'Salem, Tamil Nadu',
      image: 'assets/images/packaging/women-packaging.jpg',
      description: 'Curated eco-kraft gift box with cold-processed herbal soaps, vetiver bath scrub, and botanical oil.'
    },
    {
      id: 'tm-607',
      name: 'Ikat Handloom Cotton Stole',
      category: 'Clothing & Textiles',
      price: 720,
      seller: 'Sengai Handloom Weavers',
      location: 'Kanchipuram, Tamil Nadu',
      image: 'assets/images/textiles/cotton-stole.jpg',
      description: 'Lightweight pit-loom cotton stole featuring traditional geometric ikat motifs and hand-twisted fringes.'
    }
  ];

  // 1. Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const mobileClose = document.getElementById('mobileClose');

  function openDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (mobileClose) mobileClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeLightbox();
    }
  });

  // 3. Cart Badge Sync
  window.updateGlobalCartBadge = function () {
    const badges = document.querySelectorAll('[data-cart-count]');
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('thiral_cart') || '[]');
    } catch {
      cart = [];
    }
    const count = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    badges.forEach((b) => {
      b.textContent = String(count);
    });
  };
  window.updateGlobalCartBadge();

  // 4. Scroll-Triggered Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. Counter Animation (Home Section 02)
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && 'IntersectionObserver' in window) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10) || 0;
        const suffix = el.dataset.suffix || '';
        if (prefersReduced) {
          el.textContent = target.toLocaleString('en-IN') + suffix;
          counterObserver.unobserve(el);
          return;
        }
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 42));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target.toLocaleString('en-IN') + suffix;
            clearInterval(timer);
          } else {
            el.textContent = current.toLocaleString('en-IN') + suffix;
          }
        }, 28);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.35 });

    counters.forEach((c) => counterObserver.observe(c));
  }

  // 6. Accessible Lightbox (Home, Home 2, About)
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxStory = document.getElementById('lightboxStory');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, title, story) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Community story photograph';
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    if (lightboxStory) lightboxStory.textContent = story || '';
    lightboxModal.classList.add('open');
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    lightboxModal.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      const src = trigger.dataset.src || (img ? img.src : '');
      const title = trigger.dataset.title || '';
      const story = trigger.dataset.story || '';
      openLightbox(src, title, story);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // 7. Home Page Interactive Sections (Tabbed Slider, Expandable Makers, Testimonial Carousel)
  const homeSliderTrack = document.getElementById('homeSliderTrack');
  const homeTabBtns = document.querySelectorAll('[data-home-cat]');
  const homeDotsWrap = document.getElementById('homeSliderDots');
  const homePrevBtn = document.getElementById('homeSliderPrev');
  const homeNextBtn = document.getElementById('homeSliderNext');

  function renderHomeSlider(category) {
    if (!homeSliderTrack) return;
    const items = window.THIRAL_CATALOG.filter((p) => p.category === category);
    homeSliderTrack.innerHTML = items.map((p) => `
      <article class="product-card">
        <div class="product-card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <span class="product-cat-tag">${p.category}</span>
        </div>
        <div class="product-card-body">
          <p class="product-seller">${p.seller}</p>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-card-footer">
            <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
            <a href="products.html?product=${encodeURIComponent(p.id)}" class="btn btn-outline btn-sm">View Product</a>
          </div>
        </div>
      </article>
    `).join('');
    homeSliderTrack.scrollLeft = 0;

    if (homeDotsWrap) {
      homeDotsWrap.innerHTML = items.map((_, i) => `
        <button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" aria-label="Slide ${i + 1}" data-slide-idx="${i}"></button>
      `).join('');
      homeDotsWrap.querySelectorAll('.slider-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = Number(dot.dataset.slideIdx);
          const card = homeSliderTrack.children[idx];
          if (card) homeSliderTrack.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
        });
      });
    }
  }

  if (homeSliderTrack && homeTabBtns.length) {
    renderHomeSlider(homeTabBtns[0].dataset.homeCat);
    homeTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        homeTabBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderHomeSlider(btn.dataset.homeCat);
      });
    });

    if (homePrevBtn) {
      homePrevBtn.addEventListener('click', () => {
        homeSliderTrack.scrollBy({ left: -340, behavior: 'smooth' });
      });
    }
    if (homeNextBtn) {
      homeNextBtn.addEventListener('click', () => {
        homeSliderTrack.scrollBy({ left: 340, behavior: 'smooth' });
      });
    }
  }

  // Expandable Maker Profiles (Home Section 05)
  document.querySelectorAll('.maker-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.maker-card');
      const isExpanded = card.classList.contains('expanded');
      document.querySelectorAll('.maker-card').forEach((c) => {
        c.classList.remove('expanded');
        const btn = c.querySelector('.maker-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isExpanded) {
        card.classList.add('expanded');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Testimonial Carousel (Home Section 07)
  const tSlides = document.querySelectorAll('.testimonial-slide');
  const tPrev = document.getElementById('testimonialPrev');
  const tNext = document.getElementById('testimonialNext');
  const tCounter = document.getElementById('testimonialCounter');
  let tIdx = 0;

  function showTestimonial(idx) {
    if (!tSlides.length) return;
    tIdx = (idx + tSlides.length) % tSlides.length;
    tSlides.forEach((s, i) => s.classList.toggle('active', i === tIdx));
    if (tCounter) tCounter.textContent = `${tIdx + 1} / ${tSlides.length}`;
  }

  if (tSlides.length) {
    if (tPrev) tPrev.addEventListener('click', () => showTestimonial(tIdx - 1));
    if (tNext) tNext.addEventListener('click', () => showTestimonial(tIdx + 1));
  }

  // 8. Home 2 Subtle Desktop Parallax
  const h2ParallaxBg = document.querySelector('.h2-hero-bg');
  if (h2ParallaxBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      if (window.innerWidth > 1024 && window.scrollY < 900) {
        h2ParallaxBg.style.transform = `translateY(${window.scrollY * 0.16}px)`;
      } else {
        h2ParallaxBg.style.transform = 'translateY(0)';
      }
    }, { passive: true });
  }

  // 9. About Page Interactive Values Tabs
  const valueTabs = document.querySelectorAll('[data-value-tab]');
  const valueTitle = document.getElementById('valueDetailTitle');
  const valueText = document.getElementById('valueDetailText');
  const valuePoint = document.getElementById('valueDetailPoint');

  if (valueTabs.length && valueTitle && valueText) {
    valueTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        valueTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        valueTitle.textContent = tab.dataset.title || '';
        valueText.textContent = tab.dataset.desc || '';
        if (valuePoint) valuePoint.textContent = tab.dataset.point || '';
      });
    });
  }

  // 10. Home Page 3D Book-Page Flip Hero
  const heroStage = document.getElementById('heroBookStage');
  if (heroStage) {
    const pages = Array.from(heroStage.querySelectorAll('.hero-book-page'));
    const storyEl = document.getElementById('heroPageStory');
    const countEl = document.getElementById('heroPageCount');
    const barEl = document.getElementById('heroPageBar');
    const nextBtn = document.getElementById('heroPageNext');
    const DURATION = 4200;
    let activeIdx = 0;
    let timerId = null;
    let isTurning = false;

    function restartProgress() {
      if (!barEl) return;
      barEl.style.transition = 'none';
      barEl.style.width = '0%';
      void barEl.offsetWidth;
      barEl.style.transition = `width ${DURATION}ms linear`;
      barEl.style.width = '100%';
    }

    function turnPage() {
      if (isTurning || pages.length < 2) return;
      isTurning = true;

      const current = pages[activeIdx];
      const nextIdx = (activeIdx + 1) % pages.length;
      const next = pages[nextIdx];

      pages.forEach((p) => p.classList.remove('is-next', 'is-turning'));
      next.classList.add('is-next');
      void next.offsetWidth;

      current.classList.remove('is-active');
      current.classList.add('is-turning');
      next.classList.remove('is-next');
      next.classList.add('is-active');

      activeIdx = nextIdx;
      if (storyEl) storyEl.textContent = next.dataset.story || '';
      if (countEl) countEl.textContent = `0${activeIdx + 1} / 0${pages.length}`;
      restartProgress();

      window.setTimeout(() => {
        current.classList.remove('is-turning');
        isTurning = false;
      }, 960);
    }

    function startAutoFlip() {
      if (timerId) window.clearInterval(timerId);
      restartProgress();
      timerId = window.setInterval(turnPage, DURATION);
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startAutoFlip();
      heroStage.addEventListener('mouseenter', () => {
        if (timerId) window.clearInterval(timerId);
      });
      heroStage.addEventListener('mouseleave', startAutoFlip);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        turnPage();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          startAutoFlip();
        }
      });
    }
  }

  // 11. Authentic Craftsmanship Open Book Spread
  const craftBook = document.getElementById('craftBook');
  if (craftBook) {
    const tabs = Array.from(craftBook.querySelectorAll('.craft-tab'));
    const chapterEl = document.getElementById('craftBookChapter');
    const titleEl = document.getElementById('craftBookTitle');
    const subEl = document.getElementById('craftBookSub');
    const storyEl = document.getElementById('craftBookStory');
    const copyEl = document.getElementById('craftBookCopy');
    const leafEl = document.getElementById('craftBookLeaf');
    const leafImgEl = document.getElementById('craftLeafImg');
    const imgEl = document.getElementById('craftBookImg');
    const zoomBtn = document.getElementById('craftBookZoomBtn');
    const folioEl = document.getElementById('craftBookFolio');
    const prevBtn = document.getElementById('craftBookPrev');
    const nextBookBtn = document.getElementById('craftBookNext');
    let bookIdx = 0;
    let isBookFlipping = false;

    function openChapter(idx, dir = 1) {
      if (!tabs.length || isBookFlipping) return;
      const targetIdx = (idx + tabs.length) % tabs.length;
      if (targetIdx === bookIdx) return;

      const prevTab = tabs[bookIdx];
      const nextTab = tabs[targetIdx];
      const isForward = dir >= 0;
      bookIdx = targetIdx;

      tabs.forEach((t, i) => {
        const isCurrent = i === bookIdx;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });

      if (leafEl && leafImgEl) {
        isBookFlipping = true;
        leafEl.classList.remove('is-flip-next', 'is-flip-prev');
        leafImgEl.src = (isForward ? prevTab.dataset.img : nextTab.dataset.img) || '';

        if (isForward && imgEl) {
          imgEl.src = nextTab.dataset.img || '';
          imgEl.alt = nextTab.dataset.alt || '';
        }

        if (copyEl) copyEl.classList.add('is-turning');
        void leafEl.offsetWidth;
        leafEl.classList.add(isForward ? 'is-flip-next' : 'is-flip-prev');

        window.setTimeout(() => {
          if (chapterEl) chapterEl.textContent = nextTab.dataset.chapter || '';
          if (titleEl) titleEl.textContent = nextTab.dataset.title || '';
          if (subEl) subEl.textContent = nextTab.dataset.sub || '';
          if (storyEl) storyEl.textContent = nextTab.dataset.story || '';
          if (zoomBtn) {
            zoomBtn.dataset.title = nextTab.dataset.title || '';
            zoomBtn.dataset.story = nextTab.dataset.story || '';
          }
          if (folioEl) {
            folioEl.textContent = `Page 0${bookIdx + 1} / 0${tabs.length}`;
          }
          if (copyEl) copyEl.classList.remove('is-turning');
        }, 360);

        window.setTimeout(() => {
          if (!isForward && imgEl) {
            imgEl.src = nextTab.dataset.img || '';
            imgEl.alt = nextTab.dataset.alt || '';
          }
          leafEl.classList.remove('is-flip-next', 'is-flip-prev');
          isBookFlipping = false;
        }, 800);
      }
    }

    let bookTimerId = null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function startBookAutoFlip() {
      if (reduceMotion) return;
      if (bookTimerId) window.clearInterval(bookTimerId);
      bookTimerId = window.setInterval(() => {
        openChapter(bookIdx + 1, 1);
      }, 4500);
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        openChapter(i, i >= bookIdx ? 1 : -1);
        startBookAutoFlip();
      });
    });
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        openChapter(bookIdx - 1, -1);
        startBookAutoFlip();
      });
    }
    if (nextBookBtn) {
      nextBookBtn.addEventListener('click', () => {
        openChapter(bookIdx + 1, 1);
        startBookAutoFlip();
      });
    }

    if (!reduceMotion) {
      startBookAutoFlip();
      craftBook.addEventListener('mouseenter', () => {
        if (bookTimerId) window.clearInterval(bookTimerId);
      });
      craftBook.addEventListener('mouseleave', startBookAutoFlip);
    }
  }

  // 12. Home 2 Community Voices Testimonials
  const voiceTabs = Array.from(document.querySelectorAll('.h2-voice-tab'));
  const voiceQuote = document.getElementById('h2VoiceQuote');
  if (voiceTabs.length && voiceQuote) {
    let voiceIdx = 0;

    function selectVoice(idx) {
      voiceIdx = (idx + voiceTabs.length) % voiceTabs.length;
      const targetTab = voiceTabs[voiceIdx];
      voiceTabs.forEach((t, i) => {
        const active = i === voiceIdx;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      voiceQuote.classList.add('is-swapping');
      window.setTimeout(() => {
        voiceQuote.textContent = targetTab.dataset.quote || '';
        voiceQuote.classList.remove('is-swapping');
      }, 220);
    }

    voiceTabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectVoice(i));
    });
  }

  // 13. Floating Circular Back-to-Top Button (Visible Across All Sections, Except Auth Pages)
  if (!document.body.classList.contains('auth-portal-body') && !document.querySelector('.floating-top-btn')) {
    const floatTopBtn = document.createElement('button');
    floatTopBtn.type = 'button';
    floatTopBtn.className = 'floating-top-btn';
    floatTopBtn.setAttribute('aria-label', 'Back to top');
    floatTopBtn.setAttribute('title', 'Back to top');
    floatTopBtn.innerHTML = '<i class="bi bi-arrow-up" aria-hidden="true"></i>';
    floatTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(floatTopBtn);
  }

  // 14. About Page Interactive Expanding Photo Ribbon
  const actionRibbon = document.getElementById('actionRibbon');
  if (actionRibbon) {
    const ribbonPanels = Array.from(actionRibbon.querySelectorAll('.action-ribbon-panel'));
    function openRibbonPanel(target) {
      ribbonPanels.forEach((p) => p.classList.toggle('is-open', p === target));
    }
    ribbonPanels.forEach((panel) => {
      panel.addEventListener('mouseenter', () => openRibbonPanel(panel));
      panel.addEventListener('focusin', () => openRibbonPanel(panel));
      panel.addEventListener('click', (e) => {
        if (!e.target.closest('[data-lightbox]')) {
          openRibbonPanel(panel);
        }
      });
    });
  }
})();

