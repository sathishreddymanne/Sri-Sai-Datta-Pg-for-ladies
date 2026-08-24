// Sri Sai Datta PG for Ladies — Redesigned Client Side JS

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. LIGHT MODE & DARK MODE TOGGLE SCHEME
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      if (themeToggleBtn) themeToggleBtn.innerHTML = '☀️ Light';
      if (mobileThemeToggleBtn) mobileThemeToggleBtn.innerHTML = '☀️ Light Mode';
    } else {
      document.documentElement.classList.remove('dark');
      if (themeToggleBtn) themeToggleBtn.innerHTML = '🌙 Dark';
      if (mobileThemeToggleBtn) mobileThemeToggleBtn.innerHTML = '🌙 Dark Mode';
    }
    localStorage.setItem('theme', theme);
  }

  // Initial check (Light is first preference)
  const savedTheme = localStorage.getItem('theme');
  const initialTheme = savedTheme || 'light';
  applyTheme(initialTheme);

  function handleThemeToggle() {
    const isDark = document.documentElement.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener('click', handleThemeToggle);
  if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', handleThemeToggle);


  // =========================================================================
  // 2. STICKY HEADER SCROLL HEIGHT AND COMPACTING EFFECTS
  // =========================================================================
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });


  // =========================================================================
  // 3. VIEWPORT SCROLL REVEAL (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });
  revealElements.forEach(el => revealObserver.observe(el));


  // =========================================================================
  // 4. MOBILE HAMBURGER MENU TOGGLE
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    if (isExpanded) {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('scale-y-100');
      mobileMenu.classList.add('scale-y-0');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    } else {
      menuToggle.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.remove('hidden');
      setTimeout(() => {
        mobileMenu.classList.remove('scale-y-0');
        mobileMenu.classList.add('scale-y-100');
      }, 10);
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
    }
  }

  menuToggle.addEventListener('click', toggleMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('scale-y-100');
      mobileMenu.classList.add('scale-y-0');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    });
  });


  // =========================================================================
  // 5. FAQ ACCORDION HANDLER
  // =========================================================================
  const faqButtons = document.querySelectorAll('.faq-btn');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      faqButtons.forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherBtn.nextElementSibling.classList.add('hidden');
          otherBtn.querySelector('.faq-icon').textContent = '+';
          otherBtn.querySelector('.faq-icon').classList.remove('rotate-[45deg]');
        }
      });

      if (isExpanded) {
        btn.setAttribute('aria-expanded', 'false');
        content.classList.add('hidden');
        icon.textContent = '+';
        icon.classList.remove('rotate-[45deg]');
      } else {
        btn.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        icon.textContent = '×';
        icon.classList.add('rotate-[45deg]');
      }
    });
  });


  // =========================================================================
  // 6. INTERACTIVE IMAGE LIGHTBOX WITH SLIDE ACTIONS
  // =========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryItems = document.querySelectorAll('.gallery-item');

  let activeImages = [];
  let currentImgIndex = 0;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const clickedImg = item.querySelector('img');
      
      activeImages = Array.from(galleryItems)
        .map(el => ({
          src: el.querySelector('img').src,
          alt: el.querySelector('img').alt
        }));

      currentImgIndex = activeImages.findIndex(img => img.src === clickedImg.src);
      openLightbox();
    });
  });

  function openLightbox() {
    if (activeImages.length === 0) return;
    const currentImg = activeImages[currentImgIndex];
    lightboxImg.src = currentImg.src;
    lightboxImg.alt = currentImg.alt;
    lightboxCaption.textContent = currentImg.alt;
    
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function showNextImage() {
    if (activeImages.length === 0) return;
    currentImgIndex = (currentImgIndex + 1) % activeImages.length;
    const nextImg = activeImages[currentImgIndex];
    lightboxImg.src = nextImg.src;
    lightboxImg.alt = nextImg.alt;
    lightboxCaption.textContent = nextImg.alt;
  }

  function showPrevImage() {
    if (activeImages.length === 0) return;
    currentImgIndex = (currentImgIndex - 1 + activeImages.length) % activeImages.length;
    const prevImg = activeImages[currentImgIndex];
    lightboxImg.src = prevImg.src;
    lightboxImg.alt = prevImg.alt;
    lightboxCaption.textContent = prevImg.alt;
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNextImage);
  lightboxPrev.addEventListener('click', showPrevImage);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });


  // =========================================================================
  // 7. WHATSAPP ENQUIRY FORM INTEGRATION
  // =========================================================================
  const enquiryForm = document.getElementById('enquiry-form');
  const formError = document.getElementById('form-error');

  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.classList.add('hidden');
    
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const roomType = document.getElementById('form-room').value;
    const moveInDate = document.getElementById('form-date').value;
    const userMessage = document.getElementById('form-msg').value.trim();

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      formError.textContent = 'Please enter a valid 10-digit phone number.';
      formError.classList.remove('hidden');
      return;
    }

    let messageText = `Hi, I am interested in Sri Sai Datta PG for Ladies in Hoskote. Here are my details:\n\n`;
    messageText += `🌸 Name: ${name}\n`;
    messageText += `📞 Phone: ${phone}\n`;
    messageText += `🛏️ Room Preference: ${roomType}\n`;
    
    if (moveInDate) {
      const parsedDate = new Date(moveInDate);
      const formattedDate = parsedDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
      messageText += `📅 Move-in Date: ${formattedDate}\n`;
    }
    
    if (userMessage) {
      messageText += `📝 Message: ${userMessage}\n`;
    }

    const whatsappUrl = `https://wa.me/919440175641?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, '_blank', 'noopener');
  });

});
