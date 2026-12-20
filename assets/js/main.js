/* ==========================================================
   دار عَبَق | DAR ABAQ — Interactive Storefront Logic
   ========================================================== */

const PRODUCTS = [
  {
    id: 'oud-al-mulook',
    name: 'عود الملوك',
    category: 'oud',
    categoryLabel: 'مجموعة العود النادر',
    badge: 'الأكثر مبيعاً',
    image: 'assets/images/oud-malaki.jpg',
    shortNotes: 'عود كمبودي معتّق • زعفران إيراني • جلد فاخر',
    description: 'توليفة مهيبة صُممت للمناسبات الرفيعة والمجالس السعودية الأصيلة، تمتزج فيها نفحات العود الكمبودي المعتّق مع دفء الزعفران والجلود الفاخرة.',
    prices: { 50: 420, 100: 680 },
    pyramid: {
      top: 'زعفران أحمر، هيل أخضر، برغموت إيطالي',
      heart: 'عود كمبودي معتّق، ورد دمشقي، بخور لبان',
      base: 'جلود ناعمة، عنبر رمادي، خشب الصندل الهندي'
    },
    stats: { longevity: 96, sillage: 92, richness: 98 }
  },
  {
    id: 'amber-najd',
    name: 'عنبر نجد',
    category: 'amber',
    categoryLabel: 'مجموعة العنبر والزعفران',
    badge: 'إصدار خاص',
    image: 'assets/images/amber-najd.jpg',
    shortNotes: 'عنبر ذهبي • فانيليا مدغشقر • خشب الأرز',
    description: 'دفء صحراء نجد عند الغروب في زجاجة واحدة. عنبر غني مخملي يلتقي بلمسة عسلية ناعمة وأخشاب دافئة تمنح حضوراً آسراً يدوم طوال المساء.',
    prices: { 50: 340, 100: 540 },
    pyramid: {
      top: 'فلفل وردي، يوسفي صقلي، جوزة الطيب',
      heart: 'عنبر ذهبي دافئ، راتنج اللابدانوم، تونكا',
      base: 'فانيليا مدغشقر، خشب الأرز الأطلسي، باتشولي'
    },
    stats: { longevity: 93, sillage: 88, richness: 94 }
  },
  {
    id: 'ward-al-taif',
    name: 'ورد الطائف',
    category: 'rose',
    categoryLabel: 'مجموعة الورد الفاخر',
    badge: 'توقيع الدار',
    image: 'assets/images/ward-taif.jpg',
    shortNotes: 'ورد طائفي قطفة أولى • مسك أبيض • عود ناعم',
    description: 'مستوحى من مزارع الطائف الفجرية حيث يُقطف الورد بندى الصباح، متوازن بلمسة راقية من المسك الحريري وخشب العود الأبيض لجاذبية كلاسيكية معاصرة.',
    prices: { 50: 370, 100: 590 },
    pyramid: {
      top: 'كمثرى طازجة، ليتشي، بتلات الورد الندية',
      heart: 'ورد طائفي قطفة أولى، ياسمين أبيض، إبره الراعي',
      base: 'مسك أبيض نقي، عود ناعم، كشمير دافئ'
    },
    stats: { longevity: 89, sillage: 84, richness: 90 }
  },
  {
    id: 'musk-al-diriyah',
    name: 'مسك الدرعية',
    category: 'musk',
    categoryLabel: 'مجموعة المسك والنقاء',
    badge: 'مناسب للجنسين',
    image: 'assets/images/musk-diriyah.jpg',
    shortNotes: 'مسك غزال أبيض • أزهار القطن • صندل ناعم',
    description: 'نقاء هادئ يعبر عن الأناقة اليومية الراقية. عطر نظيف ومخملي ينسجم مع البشرة ويترك أثراً ناعماً ومريحاً في كل لحظة من اليوم.',
    prices: { 50: 295, 100: 480 },
    pyramid: {
      top: 'ألدهيدات ناعمة، شاي أبيض، زهر البرتقال',
      heart: 'مسك أبيض صافي، أزهار القطن، سوسن بودري',
      base: 'خشب الصندل، أمبروكسان، فانيليا شفافة'
    },
    stats: { longevity: 87, sillage: 78, richness: 85 }
  },
  {
    id: 'saffron-alula',
    name: 'زعفران العلا',
    category: 'amber',
    categoryLabel: 'مجموعة العنبر والزعفران',
    badge: 'جديد الموسم',
    image: 'assets/images/saffron-alula.jpg',
    shortNotes: 'زعفران فاخر • لبان حوجري • عنبر مدخّن',
    description: 'تحفة عطرية تحتفي بسحر جبال العلا وتاريخ طريق البخور. بداية حارة متألقة بالزعفران تنساب نحو قلب من اللبان الحوجري وعنبر مدخن عميق.',
    prices: { 50: 390, 100: 620 },
    pyramid: {
      top: 'زعفران فاخر، هيل أسود، قرفة سيلانية',
      heart: 'لبان حوجري عُماني، توت العليق الداكن، جلد',
      base: 'عنبر مدخّن، عود لاوسي، نجيل الهند'
    },
    stats: { longevity: 95, sillage: 91, richness: 96 }
  }
];

const FREE_SHIPPING_THRESHOLD = 350;
let cart = [];
let promoApplied = false;
let currentFilter = 'all';
let selectedSizes = {};
let activeQvProduct = null;
let activeQvSize = 100;

PRODUCTS.forEach((p) => { selectedSizes[p.id] = 100; });

try {
  const saved = localStorage.getItem('dar_abaq_cart');
  if (saved) cart = JSON.parse(saved);
} catch (e) {}

function saveCart() {
  try {
    localStorage.setItem('dar_abaq_cart', JSON.stringify(cart));
  } catch (e) {}
}

function formatSAR(amount) {
  return `${Math.round(amount).toLocaleString('en-US')} ر.س`;
}

/* Preloader */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hidden'), 650);
  initGoldParticles();
  renderProducts();
  renderPyramidSelector();
  selectPyramidProduct(PRODUCTS[0].id);
  updateCartUI();
  initRevealObserver();
  initCounterObserver();
});

/* Scroll Progress & Sticky Navbar */
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const heroBg = document.getElementById('heroBg');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (heroBg && scrollTop < window.innerHeight) {
    heroBg.style.transform = `translateY(${scrollTop * 0.16}px) scale(1.04)`;
  }
}, { passive: true });

/* Mobile Menu */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* Gold Floating Particles Canvas in Hero */
function initGoldParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const count = Math.min(48, Math.floor(window.innerWidth / 28));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.55 + 0.15,
      pulse: Math.random() * Math.PI * 2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;
      if (p.y < -10) {
        p.y = canvas.offsetHeight + 10;
        p.x = Math.random() * canvas.offsetWidth;
      }
      if (p.x < -10) p.x = canvas.offsetWidth + 10;
      if (p.x > canvas.offsetWidth + 10) p.x = -10;

      const opacity = p.alpha * (0.65 + 0.35 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(231, 203, 146, ${opacity.toFixed(3)})`;
      ctx.fill();
    });
    animId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    createParticles();
    draw();
  });
}

/* Render Products Grid */
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = PRODUCTS.map((product) => {
    const size = selectedSizes[product.id] || 100;
    const hidden = currentFilter !== 'all' && product.category !== currentFilter;
    return `
      <article class="product-card reveal visible ${hidden ? 'hidden-item' : ''}" data-category="${product.category}">
        <div class="product-media">
          <span class="product-badge">${product.badge}</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <button type="button" class="quick-view-btn" data-qv="${product.id}">معاينة سريعة</button>
        </div>
        <div class="product-body">
          <span class="product-category">${product.categoryLabel}</span>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-notes">${product.shortNotes}</p>
          <div class="size-selector">
            <button type="button" class="size-pill ${size === 50 ? 'active' : ''}" data-size-id="${product.id}" data-size="50">50 مل</button>
            <button type="button" class="size-pill ${size === 100 ? 'active' : ''}" data-size-id="${product.id}" data-size="100">100 مل</button>
          </div>
          <div class="product-footer">
            <div class="product-price">
              <strong>${formatSAR(product.prices[size])}</strong>
              <span>شامل الضريبة</span>
            </div>
            <button type="button" class="add-to-cart" data-add="${product.id}">أضف للسلة</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-size-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSizes[btn.dataset.sizeId] = Number(btn.dataset.size);
      renderProducts();
    });
  });

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.add;
      addToCart(id, selectedSizes[id] || 100);
    });
  });

  grid.querySelectorAll('[data-qv]').forEach((btn) => {
    btn.addEventListener('click', () => openQuickView(btn.dataset.qv));
  });
}

/* Filter Tabs */
document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    renderProducts();
  });
});

/* Signature Olfactory Pyramid */
function renderPyramidSelector() {
  const container = document.getElementById('pyramidSelector');
  container.innerHTML = PRODUCTS.slice(0, 4).map((p, idx) => `
    <button type="button" class="pyramid-choice ${idx === 0 ? 'active' : ''}" data-pyr="${p.id}">
      <strong>${p.name}</strong>
      <span>${p.shortNotes}</span>
    </button>
  `).join('');

  container.querySelectorAll('[data-pyr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.pyramid-choice').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectPyramidProduct(btn.dataset.pyr);
    });
  });
}

function selectPyramidProduct(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  document.getElementById('pyrTitle').textContent = p.name;
  document.getElementById('pyrCategory').textContent = p.categoryLabel;
  document.getElementById('pyrTop').textContent = p.pyramid.top;
  document.getElementById('pyrHeart').textContent = p.pyramid.heart;
  document.getElementById('pyrBase').textContent = p.pyramid.base;

  document.getElementById('barLongevityVal').textContent = `${p.stats.longevity}%`;
  document.getElementById('barSillageVal').textContent = `${p.stats.sillage}%`;
  document.getElementById('barRichnessVal').textContent = `${p.stats.richness}%`;

  const fillLongevity = document.getElementById('barLongevity');
  const fillSillage = document.getElementById('barSillage');
  const fillRichness = document.getElementById('barRichness');
  fillLongevity.style.width = '0%';
  fillSillage.style.width = '0%';
  fillRichness.style.width = '0%';
  requestAnimationFrame(() => {
    setTimeout(() => {
      fillLongevity.style.width = `${p.stats.longevity}%`;
      fillSillage.style.width = `${p.stats.sillage}%`;
      fillRichness.style.width = `${p.stats.richness}%`;
    }, 60);
  });
}

/* Cart Logic */
function addToCart(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const key = `${productId}-${size}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      size,
      price: product.prices[size],
      image: product.image,
      qty: 1
    });
  }
  saveCart();
  updateCartUI();
  bumpBadge();
  showToast(`تمت إضافة "${product.name}" (${size} مل) إلى السلة`);
}

function updateQty(key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(key) {
  cart = cart.filter((i) => i.key !== key);
  saveCart();
  updateCartUI();
}

function bumpBadge() {
  const badge = document.getElementById('cartBadge');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 300);
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = totalCount;

  const list = document.getElementById('cartItems');
  if (cart.length === 0) {
    list.innerHTML = `<div class="cart-empty">سلة التسوق فارغة حالياً.<br>استكشف مجموعتنا الفاخرة لإضافة عطرك المفضل.</div>`;
  } else {
    list.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div>
            <div class="cart-item-top">
              <h4>${item.name}</h4>
              <button type="button" class="cart-remove" data-remove="${item.key}">حذف</button>
            </div>
            <span class="cart-item-size">الحجم: ${item.size} مل</span>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-ctrl">
              <button type="button" data-qty="${item.key}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty="${item.key}" data-delta="1">+</button>
            </div>
            <span class="cart-item-price">${formatSAR(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => updateQty(btn.dataset.qty, Number(btn.dataset.delta)));
    });
    list.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.remove));
    });
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 25;
  const grandTotal = afterDiscount + shipping;

  document.getElementById('cartSubtotal').textContent = formatSAR(subtotal);
  document.getElementById('cartDiscount').textContent = discount > 0 ? `− ${formatSAR(discount)}` : '0 ر.س';
  document.getElementById('cartShipping').textContent = shipping === 0 && subtotal > 0 ? 'مجاني' : formatSAR(shipping);
  document.getElementById('cartTotal').textContent = formatSAR(grandTotal);

  const shipText = document.getElementById('shippingText');
  const shipFill = document.getElementById('shippingFill');
  if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
    shipText.textContent = 'مبروك! حصلت على شحن مجاني سريع داخل المملكة';
    shipFill.style.width = '100%';
  } else {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    shipText.textContent = `أضف ${formatSAR(remaining)} للحصول على شحن مجاني داخل المملكة`;
    shipFill.style.width = `${Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)}%`;
  }
}

/* Promo Code */
document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'ABAQ10') {
    promoApplied = true;
    updateCartUI();
    showToast('تم تطبيق كود الخصم ABAQ10 بنجاح (خصم 10%)');
  } else {
    promoApplied = false;
    updateCartUI();
    showToast('كود الخصم غير صالح — جرّب الكود: ABAQ10');
  }
});

/* Drawer & Modals */
const backdrop = document.getElementById('backdrop');
const cartDrawer = document.getElementById('cartDrawer');
const qvModal = document.getElementById('qvModal');
const checkoutModal = document.getElementById('checkoutModal');

function openDrawer() {
  closeAllOverlays();
  cartDrawer.classList.add('open');
  backdrop.classList.add('active');
}

function closeAllOverlays() {
  cartDrawer.classList.remove('open');
  qvModal.classList.remove('open');
  checkoutModal.classList.remove('open');
  backdrop.classList.remove('active');
}

document.getElementById('cartToggle').addEventListener('click', openDrawer);
document.getElementById('drawerClose').addEventListener('click', closeAllOverlays);
document.getElementById('qvClose').addEventListener('click', closeAllOverlays);
document.getElementById('checkoutClose').addEventListener('click', closeAllOverlays);
backdrop.addEventListener('click', closeAllOverlays);

/* Quick View */
function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  activeQvProduct = p;
  activeQvSize = selectedSizes[p.id] || 100;
  document.getElementById('qvImage').src = p.image;
  document.getElementById('qvImage').alt = p.name;
  document.getElementById('qvCategory').textContent = p.categoryLabel;
  document.getElementById('qvName').textContent = p.name;
  document.getElementById('qvDesc').textContent = p.description;
  document.getElementById('qvTop').textContent = p.pyramid.top;
  document.getElementById('qvHeart').textContent = p.pyramid.heart;
  document.getElementById('qvBase').textContent = p.pyramid.base;
  updateQvPrice();
  closeAllOverlays();
  qvModal.classList.add('open');
  backdrop.classList.add('active');
}

function updateQvPrice() {
  if (!activeQvProduct) return;
  document.getElementById('qvPrice').textContent = formatSAR(activeQvProduct.prices[activeQvSize]);
  document.querySelectorAll('[data-qv-size]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.qvSize) === activeQvSize);
  });
}

document.querySelectorAll('[data-qv-size]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeQvSize = Number(btn.dataset.qvSize);
    updateQvPrice();
  });
});

document.getElementById('qvAddBtn').addEventListener('click', () => {
  if (!activeQvProduct) return;
  addToCart(activeQvProduct.id, activeQvSize);
  closeAllOverlays();
  openDrawer();
});

/* Checkout Simulation */
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('السلة فارغة — أضف عطراً لإتمام الطلب');
    return;
  }
  const orderNum = 'AQ-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('orderNumber').textContent = orderNum;
  cart = [];
  promoApplied = false;
  document.getElementById('promoInput').value = '';
  saveCart();
  updateCartUI();
  closeAllOverlays();
  checkoutModal.classList.add('open');
  backdrop.classList.add('active');
});

/* Newsletter Form */
document.getElementById('vipForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('vipEmail');
  const val = input.value.trim();
  if (!val || !val.includes('@')) {
    showToast('يرجى إدخال بريد إلكتروني صحيح');
    return;
  }
  input.value = '';
  showToast('مرحباً بك في نادي دار عَبَق! كود خصمك الأول: ABAQ10');
});

/* Toast */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* Intersection Observer for Scroll Reveals */
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* Count-Up Stats Observer */
function initCounterObserver() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 28);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => observer.observe(c));
}
