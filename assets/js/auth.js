/* ==========================================================================
   THIRAL MARKET — Contact Form, Seller Login & Multi-Step Registration
   Frontend Demonstration Only (localStorage persistence)
   ========================================================================== */

(function () {
  'use strict';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9+\-\s()]{8,15}$/;

  function setFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg || '';
  }

  // 1. CONTACT PAGE FORM & REASON PILLS
  const contactForm = document.getElementById('contactForm');
  const reasonPills = document.querySelectorAll('[data-reason]');
  const subjectInput = document.getElementById('contactSubject');

  if (reasonPills.length && subjectInput) {
    reasonPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        reasonPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        subjectInput.value = pill.dataset.reason;
        subjectInput.focus();
      });
    });
  }

  if (contactForm) {
    const contactAlert = document.getElementById('contactAlert');
    const contactResetBtn = document.getElementById('contactResetBtn');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const role = document.getElementById('contactRole').value;
      const message = document.getElementById('contactMessage').value.trim();

      setFieldError('errContactName', '');
      setFieldError('errContactEmail', '');
      setFieldError('errContactPhone', '');
      setFieldError('errContactSubject', '');
      setFieldError('errContactRole', '');
      setFieldError('errContactMessage', '');

      if (name.length < 2) {
        setFieldError('errContactName', 'Please enter your full name.');
        valid = false;
      }
      if (!emailRegex.test(email)) {
        setFieldError('errContactEmail', 'Please enter a valid email address.');
        valid = false;
      }
      if (!phoneRegex.test(phone)) {
        setFieldError('errContactPhone', 'Please enter a valid phone number (8–15 digits).');
        valid = false;
      }
      if (subject.length < 3) {
        setFieldError('errContactSubject', 'Please enter a subject for your enquiry.');
        valid = false;
      }
      if (!role) {
        setFieldError('errContactRole', 'Please select your role.');
        valid = false;
      }
      if (message.length < 10) {
        setFieldError('errContactMessage', 'Please write a short message (at least 10 characters).');
        valid = false;
      }

      if (!valid) return;

      if (contactAlert) {
        contactAlert.className = 'form-alert success show';
        contactAlert.textContent = 'Thank you for your message. This is a frontend demonstration form — no external email or server submission has been sent.';
      }
      contactForm.reset();
      reasonPills.forEach((p) => p.classList.remove('active'));
    });

    if (contactResetBtn) {
      contactResetBtn.addEventListener('click', () => {
        contactForm.reset();
        reasonPills.forEach((p) => p.classList.remove('active'));
        document.querySelectorAll('#contactForm .field-error').forEach((el) => (el.textContent = ''));
        if (contactAlert) contactAlert.className = 'form-alert';
      });
    }
  }

  // 2. PASSWORD VISIBILITY TOGGLES
  document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.togglePassword;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      btn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isPass ? 'bi bi-eye-slash' : 'bi bi-eye';
      }
    });
  });

  // 2.5 DEMO SOCIAL BUTTONS (login.html & register.html)
  document.querySelectorAll('[data-demo-social]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetAlert = document.getElementById('loginAlert') || document.getElementById('regSocialAlert');
      if (targetAlert) {
        targetAlert.className = 'form-alert info show';
        targetAlert.textContent = `Frontend Demo Notice: ${btn.dataset.demoSocial} sign-in is a UI demonstration only. Please use email & password (demo: seller@example.com / demo123).`;
      }
    });
  });

  // 3. SELLER LOGIN PAGE (login.html)
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const loginAlert = document.getElementById('loginAlert');
    const forgotBtn = document.getElementById('forgotPasswordBtn');

    if (forgotBtn && loginAlert) {
      forgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginAlert.className = 'form-alert info show';
        loginAlert.textContent = 'Frontend Demo Notice: No recovery email has been sent. Please use the demo credentials (seller@example.com / demo123) or your locally registered demo account.';
      });
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const remember = document.getElementById('loginRemember').checked;

      setFieldError('errLoginEmail', '');
      setFieldError('errLoginPassword', '');
      if (loginAlert) loginAlert.className = 'form-alert';

      if (!emailRegex.test(email)) {
        setFieldError('errLoginEmail', 'Please enter a valid email address.');
        return;
      }
      if (!password) {
        setFieldError('errLoginPassword', 'Please enter your password.');
        return;
      }

      let registered = null;
      try {
        registered = JSON.parse(localStorage.getItem('thiral_registered_seller') || 'null');
      } catch {
        registered = null;
      }

      const isDefaultDemo = email === 'seller@example.com' && password === 'demo123';
      const isRegisteredDemo =
        registered &&
        registered.email &&
        registered.email.toLowerCase() === email &&
        registered.password === password;

      if (!isDefaultDemo && !isRegisteredDemo) {
        if (loginAlert) {
          loginAlert.className = 'form-alert error show';
          loginAlert.textContent = 'Invalid email or password. Use demo credentials: seller@example.com / demo123.';
        }
        return;
      }

      const session = {
        loggedIn: true,
        email,
        remember,
        groupName: isRegisteredDemo ? registered.groupName : 'Mullai Women Collective (Demo)',
        contactPerson: isRegisteredDemo ? registered.contactPerson : 'Meenakshi Sundaram',
        district: isRegisteredDemo ? registered.district : 'Tirunelveli',
        phone: isRegisteredDemo ? registered.phone : '+91 00000 00000 (Demo)',
        category: isRegisteredDemo ? registered.category : 'Handmade Crafts',
        description: isRegisteredDemo
          ? registered.description
          : 'Women-led Self Help Group crafting palm leaf baskets, jute totes, and natural home essentials.',
        loginAt: new Date().toISOString()
      };

      localStorage.setItem('thiral_session', JSON.stringify(session));
      window.location.href = 'dashboard.html';
    });
  }

  // 4. SELLER REGISTRATION FORM (register.html)
  const regForm = document.getElementById('registerForm');
  if (regForm) {
    const regSuccessBox = document.getElementById('regSuccessBox');

    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      document.querySelectorAll('#registerForm .field-error').forEach((el) => (el.textContent = ''));

      const groupName = document.getElementById('regGroupName').value.trim();
      const contactPerson = document.getElementById('regContactPerson').value.trim();
      const district = document.getElementById('regDistrict').value.trim();
      const category = document.getElementById('regCategory').value;
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const phone = document.getElementById('regPhone').value.trim();
      const pass = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regConfirmPassword').value;
      const terms = document.getElementById('regTerms').checked;

      if (groupName.length < 2) {
        setFieldError('errRegGroupName', 'Enter your Self Help Group or business name.');
        ok = false;
      }
      if (contactPerson.length < 2) {
        setFieldError('errRegContactPerson', 'Enter contact person name.');
        ok = false;
      }
      if (district.length < 2) {
        setFieldError('errRegDistrict', 'Enter your district or town.');
        ok = false;
      }
      if (!category) {
        setFieldError('errRegCategory', 'Select your main product category.');
        ok = false;
      }
      if (!emailRegex.test(email)) {
        setFieldError('errRegEmail', 'Enter a valid email address.');
        ok = false;
      }
      if (!phoneRegex.test(phone)) {
        setFieldError('errRegPhone', 'Enter a valid phone number.');
        ok = false;
      }
      if (pass.length < 6) {
        setFieldError('errRegPassword', 'Password must be at least 6 characters.');
        ok = false;
      }
      if (pass !== confirm) {
        setFieldError('errRegConfirmPassword', 'Passwords do not match.');
        ok = false;
      }
      if (!terms) {
        setFieldError('errRegTerms', 'Please accept the terms to continue.');
        ok = false;
      }

      if (!ok) return;

      const demoSeller = {
        groupName,
        contactPerson,
        district,
        category,
        email,
        phone,
        description: `${groupName} — ${category} collective based in ${district}.`,
        password: pass
      };

      localStorage.setItem('thiral_registered_seller', JSON.stringify(demoSeller));
      regForm.style.display = 'none';
      if (regSuccessBox) {
        regSuccessBox.style.display = 'block';
        const savedEmailEl = document.getElementById('regSavedEmail');
        if (savedEmailEl) savedEmailEl.textContent = demoSeller.email;
      }
    });
  }
})();

