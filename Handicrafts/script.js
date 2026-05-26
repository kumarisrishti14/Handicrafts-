/**
 * Artisan Heritage — Interactive behaviors
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHeaderScroll();
  initSmoothScroll();
  initProductFilter();
  initCategoryLinks();
  initQuickViewModal();
  initFAQ();
  initContactForm();
  initInquireButtons();
  initScrollReveal();
  initActiveNav();
});

/* ===== Mobile Navigation ===== */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    });
  });
}

/* ===== Header Scroll Effect ===== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ===== Smooth Scroll ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ===== Product Filter ===== */
function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const noResults = document.getElementById('noResults');

  if (!filterBtns.length) return;

  function applyFilter(filter) {
    let visibleCount = 0;

    productCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;
      card.classList.toggle('hidden-card', !show);
      if (show) visibleCount++;
    });

    if (noResults) {
      noResults.classList.toggle('hidden', visibleCount > 0);
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  window.applyProductFilter = applyFilter;
}

/* ===== Category & Footer Filter Links ===== */
function initCategoryLinks() {
  document.querySelectorAll('[data-filter]').forEach(link => {
    if (link.classList.contains('filter-btn')) return;

    link.addEventListener('click', e => {
      const filter = link.dataset.filter;
      if (!filter) return;

      e.preventDefault();

      if (filter === 'decor') {
        document.getElementById('home-decor')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }

      setTimeout(() => {
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
        if (filterBtn) filterBtn.click();
      }, 400);
    });
  });
}

/* ===== Quick View Modal ===== */
const productData = {
  1: { name: 'Patola Ikat Saree', category: 'Handlooms', desc: 'Gujarat double ikat silk saree with elephant motifs, geometric patterns, and a rich gold zari border — handwoven using ancestral Patola techniques.', price: '₹2,499', imageUrl: 'images/patola-saree.png' },
  2: { name: 'Assamese Heritage Craft', category: 'Handicrafts', desc: 'Hand-carved wooden display featuring jaapi, one-horned rhino, dhol and pepa — iconic symbols of Assamese culture.', price: '₹1,299', imageUrl: 'images/assam-wooden-craft.png' },
  3: { name: 'Folk Art Terracotta Pots', category: 'Handicrafts', desc: 'Vibrant Madhubani-inspired hand-painted clay vases featuring dancers, musicians, and fish motifs — crafted by market artisans.', price: '₹799', imageUrl: 'images/terracotta-pots.png' },
  4: { name: 'Tribal Art Decor Collection', category: 'Home Decor', desc: 'Hand-painted tribal lamps, marble plaques, and ambient lighting — a curated set for elegant living spaces.', price: '₹4,999', imageUrl: 'images/tribal-decor-collection.png' },
  5: { name: 'Assam Mekhela Chador Set', category: 'Handlooms', desc: 'Traditional Muga silk mekhela chador with red and green woven motifs, paired with a handwoven jaapi hat adorned with tokou paat.', price: '₹3,499', imageUrl: 'images/assam-jaapi-mekhela.png' },
  6: { name: 'Handwoven Straw Basket', category: 'Handicrafts', desc: 'Tightly woven natural straw basket with a decorative braided rim — perfect for storage or as a gift.', price: '₹549', imageUrl: 'images/woven-straw-basket.png' },
  7: { name: 'Stone Tribal Face Carving', category: 'Artifacts', desc: 'Hand-carved stone artifact with stylized tribal face, geometric motifs, and ancient folk artistry.', price: '₹1,899', imageUrl: 'images/stone-face-artifact.png' },
  8: { name: 'Woven Textile Runner', category: 'Handlooms', desc: 'Handwoven cream fabric with a bold black geometric band, yellow grid pattern, and delicate tassels.', price: '₹449', imageUrl: 'images/woven-textile-runner.png' },
  9: { name: 'Metal Musician Trio', category: 'Home Decor', desc: 'Three stylized Dhokra-inspired metal figurines playing traditional instruments — hand-painted in vibrant folk colors.', price: '₹1,299', imageUrl: 'images/musician-trio.png' },
  10: { name: 'Metal Musician Duo', category: 'Home Decor', desc: 'Pair of Bastar-style wrought iron musicians with intricate dot patterns — perfect as a shelf or console display.', price: '₹899', imageUrl: 'images/musician-duo.png' },
  11: { name: 'Warli Wall Painting', category: 'Home Decor', desc: 'Traditional Maharashtra Warli folk art depicting dancing figures, elephants, and community life in timeless monochrome style.', price: '₹1,199', imageUrl: 'images/warli-painting.png' },
  12: { name: 'Jute Craft Collection', category: 'Handicrafts', desc: 'Eco-friendly handmade jute box, tray, and hexagonal basket set adorned with pearl floral accents.', price: '₹749', imageUrl: 'images/jute-crafts-set.png' },
  13: { name: 'Beaded Jute Tote Bag', category: 'Handicrafts', desc: 'Bohemian natural jute tote with hand-beaded mandala centerpiece and elegant fringed detailing.', price: '₹599', imageUrl: 'images/jute-tote-bag.png' },
  14: { name: 'Jute Storage Basket', category: 'Home Decor', desc: 'Spiral-woven natural jute storage basket with matching lid, handle, and decorative coiled feet.', price: '₹499', imageUrl: 'images/jute-storage-basket.png' }
};

function initQuickViewModal() {
  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('quickViewModal');
  const closeBtn = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPrice = document.getElementById('modalPrice');
  const modalInquire = document.getElementById('modalInquire');

  if (!overlay) return;

  function openModal(productId) {
    const product = productData[productId];
    if (!product) return;

    if (product.imageUrl) {
      modalImage.className = 'modal-image';
      modalImage.style.backgroundImage = '';
      modalImage.innerHTML = `<img src="${product.imageUrl}" alt="${product.name}">`;
    } else {
      modalImage.innerHTML = '';
      modalImage.style.backgroundImage = '';
      modalImage.className = `modal-image ${product.imageClass || ''}`;
    }
    modalCategory.textContent = product.category;
    modalTitle.textContent = product.name;
    modalDesc.textContent = product.desc;
    modalPrice.textContent = product.price;

    modalInquire.onclick = () => {
      closeModal();
      scrollToContact(product.name);
    };

    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const card = btn.closest('.product-card, .decor-card');
      if (card) openModal(card.dataset.id);
    });
  });

  closeBtn?.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/* ===== FAQ Accordion ===== */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ===== Contact Form ===== */
const SUBJECT_LABELS = {
  order: 'Product Inquiry',
  custom: 'Custom Order',
  bulk: 'Bulk / Corporate',
  partnership: 'Artisan Partnership',
  other: 'Other',
};

function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const errorMsg = document.getElementById('formError');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (!form) return;

  const config = window.CONTACT_FORM_CONFIG || {};
  const accessKey = config.web3formsAccessKey?.trim() || '';
  const autoReplyEnabled = Boolean(
    window.emailjs &&
      config.emailjsPublicKey?.trim() &&
      config.emailjsServiceId?.trim() &&
      config.emailjsAutoReplyTemplateId?.trim()
  );

  if (window.emailjs && config.emailjsPublicKey?.trim()) {
    emailjs.init({ publicKey: config.emailjsPublicKey.trim() });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    successMsg?.classList.add('hidden');
    errorMsg?.classList.add('hidden');

    if (!accessKey) {
      if (errorMsg) {
        errorMsg.textContent =
          'Email is not configured yet. Add your Web3Forms access key in config.js (see instructions in that file).';
        errorMsg.classList.remove('hidden');
      }
      return;
    }

    const formData = new FormData(form);
    const subjectKey = formData.get('subject');
    const subjectLabel = SUBJECT_LABELS[subjectKey] || subjectKey;

    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const businessName = config.businessName || 'Artisan Heritage';
    const businessEmail = config.businessEmail || 'hello@artisanheritage.in';

    const payload = {
      access_key: accessKey,
      name,
      email,
      subject: `Artisan Heritage — ${subjectLabel}`,
      message,
      from_name: `${businessName} Website`,
    };

    const defaultLabel = submitBtn?.textContent || 'Send Message';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message. Please try again.');
      }

      if (autoReplyEnabled) {
        await emailjs.send(
          config.emailjsServiceId.trim(),
          config.emailjsAutoReplyTemplateId.trim(),
          {
            to_name: name,
            to_email: email,
            subject: `We received your ${subjectLabel.toLowerCase()}`,
            message,
            reply_message: `Thank you for contacting ${businessName}. We received your inquiry and our team will get back to you shortly. For anything urgent, you can email us at ${businessEmail}.`,
            business_name: businessName,
            business_email: businessEmail,
          }
        );
      }

      form.reset();
      if (successMsg) {
        successMsg.textContent = autoReplyEnabled
          ? 'Thank you! We received your inquiry and sent a confirmation email to you.'
          : 'Thank you! We received your inquiry. Customer auto-reply is not configured yet.';
        successMsg.classList.remove('hidden');
        setTimeout(() => successMsg.classList.add('hidden'), 8000);
      }
    } catch (err) {
      if (errorMsg) {
        errorMsg.textContent =
          err.message || 'Something went wrong. Please try again or email us directly.';
        errorMsg.classList.remove('hidden');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  });
}

/* ===== Inquire Buttons ===== */
function initInquireButtons() {
  document.querySelectorAll('.inquire-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card, .decor-card');
      const name = card?.querySelector('.product-name, .decor-card-body h3')?.textContent || '';
      scrollToContact(name);
    });
  });
}

function scrollToContact(productName) {
  const contact = document.getElementById('contact');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  contact?.scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    if (subject) subject.value = 'order';
    if (message && productName) {
      message.value = `I'm interested in the ${productName}. Please share availability and details.`;
      message.focus();
    }
  }, 500);
}

/* ===== Scroll Reveal ===== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.category-card, .product-card, .decor-card, .story-card, .testimonial-card, .story-visual, .story-content, .faq-intro, .faq-list, .contact-info, .contact-form'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* ===== Active Nav on Scroll ===== */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-link--cta)');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72}px 0px -50% 0px` }
  );

  sections.forEach(section => observer.observe(section));
}
