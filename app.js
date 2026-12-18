const FB_URL = 'https://web.facebook.com/profile.php?id=61594283265475&locale=ar_AR';
const STORAGE_KEY = 'tulip_store_v1';

const CATEGORY_LABELS = {
  all: 'الكل',
  sets: 'أطقم هدايا',
  crochet: 'باقات كروشيه',
  satin: 'ورد ساتان',
  home: 'كوسترات وأكواب'
};

const DEFAULT_PRODUCTS = [
  {
    id: 'blue-tulip-set',
    title: 'باقة التوليب الأزرق مع طقم الكوب والكوستر',
    category: 'sets',
    badge: 'طقم مميز',
    price: null,
    images: [
      './assets/blue-tulip-5.jpg',
      './assets/blue-tulip-3.jpg',
      './assets/blue-tulip-4.jpg',
      './assets/blue-tulip-2.jpg',
      './assets/blue-tulip-1.jpg'
    ],
    description: 'طقم هدية صباحي يجمع بين باقة توليب كروشيه بالأزرق الملكي مع تلبيسة كوب وكوستر سماوي مزين بورود صفراء يدوية.',
    caption: 'لِلْأَشْيَاءِ الْبَسِيطَةِ سِحْرٌ لَا يُقَاوَمُ، فَالْجَمَالُ يَسْكُنُ أَبْسَطَ التَّفَاصِيلِ، وَالْمَحَبَّةُ تَكْمُنُ فِي أَصْغَرِهَا 💙💛\nوَثَمَّةَ قُلُوبٌ لَا تُهْدِيكَ الْوَرْدَ فَحَسْبُ، بَلْ تَجْعَلُكَ تَشْعُرُ أَنَّ الْعَالَمَ كُلَّهُ قَدْ أَزْهَرَ 🌷'
  },
  {
    id: 'burgundy-mixed-bouquet',
    title: 'باقة الكروشيه الملكية — عنابي ووردي وأبيض',
    category: 'crochet',
    badge: 'الأكثر فخامة',
    price: null,
    images: [
      './assets/burgundy-bouquet-1.jpg',
      './assets/burgundy-bouquet-2.jpg',
      './assets/burgundy-bouquet-4.jpg'
    ],
    description: 'باقة كروشيه كبيرة بتناغم العنابي والوردي والأبيض العاجي مع أزهار صغيرة وفراشة ذهبية، بتغليف أنيق بحواف ذهبية وشريط عنابي.',
    caption: 'لمن يستحقون شيئًا يشبه جمالهم… وردة 🌷🩷'
  },
  {
    id: 'pink-satin-bouquet',
    title: 'باقة ورد الساتان الوردي مع الفراشة الذهبية',
    category: 'satin',
    badge: 'هدايا المناسبات',
    price: null,
    images: [
      './assets/satin-pink-4.jpg',
      './assets/satin-pink-2.jpg'
    ],
    description: 'باقة دائرية فاخرة من ورود الساتان الوردية المصنوعة يدوياً مع أطراف دانتيل أبيض، فراشة ذهبية، وتغليف بحواف ذهبية.',
    caption: 'لأنَّ بعض المشاعر لا تُقال… تُهدى على هيئة ورد 🌷🎀'
  },
  {
    id: 'blue-tulip-mini',
    title: 'باقة التوليب الأزرق الصغيرة',
    category: 'crochet',
    badge: 'مناسبة للتخرج',
    price: null,
    images: [
      './assets/blue-tulip-2.jpg',
      './assets/blue-tulip-1.jpg'
    ],
    description: 'باقة توليب كروشيه لطيفة بلون أزرق ملكي وأوراق خضراء وزهيرات بيضاء صغيرة، مغلفة بورق شفاف بحواف ذهبية وشريط ساتان أزرق.',
    caption: 'هدية بسيطة تحمل الكثير من الدفء والجمال… لا تذبل أبداً 💙🌷'
  },
  {
    id: 'coffee-cozy-coaster',
    title: 'طقم تلبيسة الكوب والكوستر بالورد الأصفر',
    category: 'home',
    badge: 'لمحبي القهوة',
    price: null,
    images: [
      './assets/blue-tulip-5.jpg',
      './assets/blue-tulip-3.jpg',
      './assets/blue-tulip-4.jpg'
    ],
    description: 'كوستر وتلبيسة كوب محاكة بالكروشيه بلون أزرق سماوي مع إطار أخضر وصف من الورود الصفراء الصغيرة لإضافة لمسة مبهجة لزاوية القهوة.',
    caption: 'تفاصيل صغيرة تحوّل كوب قهوتك الصباحي إلى لحظة دافئة ومميزة ☕💛'
  }
];

const GALLERY_ITEMS = [
  { src: './assets/blue-tulip-5.jpg', cat: 'blue', label: 'طقم التوليب الأزرق مع تلبيسة الكوب والكوستر' },
  { src: './assets/burgundy-bouquet-1.jpg', cat: 'burgundy', label: 'باقة الكروشيه الملكية — عنابي ووردي وأبيض' },
  { src: './assets/satin-pink-4.jpg', cat: 'satin', label: 'باقة ورد الساتان الوردي مع الفراشة الذهبية' },
  { src: './assets/blue-tulip-2.jpg', cat: 'blue', label: 'باقة التوليب الأزرق بتغليف ذهبي وشريط أزرق' },
  { src: './assets/burgundy-bouquet-4.jpg', cat: 'burgundy', label: 'تفاصيل عن قُرب لغرز الكروشيه والفراشة الذهبية' },
  { src: './assets/satin-pink-2.jpg', cat: 'satin', label: 'لقطة قريبة لبتلات الساتان الوردي والدانتيل' },
  { src: './assets/blue-tulip-3.jpg', cat: 'blue', label: 'كوستر الكروشيه بالورود الصفراء مع الباقة' },
  { src: './assets/blue-tulip-4.jpg', cat: 'blue', label: 'تنسيق الكوب السيراميك مع الكوستر اليدوي' },
  { src: './assets/burgundy-bouquet-2.jpg', cat: 'burgundy', label: 'باقة الكروشيه الكبيرة — مناسبة للتخرج والهدايا' },
  { src: './assets/blue-tulip-1.jpg', cat: 'blue', label: 'توليب كروشيه أزرق ملكي يدوم للأبد' }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : structuredClone(DEFAULT_PRODUCTS),
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        settings: Object.assign({ whatsapp: '', instagram: '', deliveryAqaba: '', deliveryOther: '' }, parsed.settings || {})
      };
    }
  } catch (e) {
    console.warn('Could not read state', e);
  }
  return {
    products: structuredClone(DEFAULT_PRODUCTS),
    cart: [],
    orders: [],
    settings: { whatsapp: '', instagram: '', deliveryAqaba: '', deliveryOther: '' }
  };
}

let state = loadState();
let currentHomeCat = 'all';
let currentGalleryCat = 'all';

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Storage full or unavailable', e);
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function formatPrice(p) {
  if (p === null || p === undefined || p === '' || Number(p) <= 0) {
    return { text: 'السعر عند الطلب', isCustom: true };
  }
  return { text: `${Number(p).toFixed(2)} د.أ`, isCustom: false };
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[s]);
}

// Navigation
function switchView(view) {
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`view-${view}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-view]').forEach(btn => {
    if (btn.classList.contains('nav-btn') || btn.classList.contains('bnav-btn')) {
      btn.classList.toggle('active', btn.dataset.view === view);
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (view === 'custom') updateCustomPreview();
  if (view === 'studio') renderStudio();
}

document.addEventListener('click', e => {
  const viewBtn = e.target.closest('[data-view]');
  if (viewBtn) {
    switchView(viewBtn.dataset.view);
  }
});

// Products Grid
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list = currentHomeCat === 'all'
    ? state.products
    : state.products.filter(p => p.category === currentHomeCat);

  if (!list.length) {
    grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;">لا توجد منتجات في هذا القسم حالياً.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const price = formatPrice(p.price);
    const imgCount = (p.images || []).length;
    return `
      <article class="product-card">
        <div class="product-media" data-open-product="${escapeHtml(p.id)}">
          <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" loading="lazy" />
          ${p.badge ? `<span class="product-badge">${escapeHtml(p.badge)}</span>` : ''}
          ${imgCount > 1 ? `<span class="photo-count">📷 ${imgCount} صور</span>` : ''}
        </div>
        <div class="product-body">
          <div class="product-cat">${escapeHtml(CATEGORY_LABELS[p.category] || 'هدايا يدوية')}</div>
          <h3 class="product-title">${escapeHtml(p.title)}</h3>
          <p class="product-desc">${escapeHtml(p.description)}</p>
          <div class="product-footer">
            <span class="price-tag ${price.isCustom ? 'custom' : ''}">${price.text}</span>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-outline btn-sm" data-open-product="${escapeHtml(p.id)}">التفاصيل</button>
              <button class="btn btn-primary btn-sm" data-add-cart="${escapeHtml(p.id)}">أضيفي +</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

document.getElementById('homeFilters').addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  document.querySelectorAll('#homeFilters .filter-pill').forEach(b => b.classList.remove('active'));
  pill.classList.add('active');
  currentHomeCat = pill.dataset.cat;
  renderProducts();
});

// Product Modal
function openProductModal(id) {
  const p = state.products.find(item => item.id === id);
  if (!p) return;
  const price = formatPrice(p.price);
  const modal = document.getElementById('productModal');
  const content = document.getElementById('productModalContent');

  content.innerHTML = `
    <div class="pd-gallery">
      <img class="pd-main-img" id="pdMainImg" src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" />
      <div class="pd-thumbs">
        ${p.images.map((src, i) => `
          <img class="pd-thumb ${i === 0 ? 'active' : ''}" src="${escapeHtml(src)}" data-pd-src="${escapeHtml(src)}" alt="صورة ${i + 1}" />
        `).join('')}
      </div>
    </div>
    <div class="pd-info">
      <div class="product-cat" style="font-size:0.85rem;">${escapeHtml(CATEGORY_LABELS[p.category] || 'هدايا يدوية')}</div>
      <h2 style="font-size:1.35rem;color:var(--burgundy);line-height:1.3;">${escapeHtml(p.title)}</h2>
      <div class="price-tag ${price.isCustom ? 'custom' : ''}" style="font-size:1.2rem;">${price.text}</div>
      <p style="font-size:0.93rem;color:var(--muted);">${escapeHtml(p.description)}</p>
      ${p.caption ? `<div class="pd-caption">${escapeHtml(p.caption)}</div>` : ''}
      <div class="field">
        <label for="pdNote">ملاحظة أو لون مفضل (اختياري)</label>
        <input type="text" id="pdNote" placeholder="مثلاً: بنفس الألوان أو لون وردي مع أبيض..." />
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:6px;">
        <button class="btn btn-primary" style="flex:1;" id="pdAddBtn">إضافة للسلة 🛍️</button>
        <button class="btn btn-soft" id="pdCustomizeBtn">تخصيص كامل</button>
      </div>
    </div>
  `;

  content.querySelectorAll('.pd-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.getElementById('pdMainImg').src = thumb.dataset.pdSrc;
      content.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  document.getElementById('pdAddBtn').addEventListener('click', () => {
    const note = document.getElementById('pdNote').value.trim();
    addToCart(p.id, note);
    modal.classList.remove('open');
  });

  document.getElementById('pdCustomizeBtn').addEventListener('click', () => {
    modal.classList.remove('open');
    switchView('custom');
  });

  modal.classList.add('open');
}

document.getElementById('closeProductModal').addEventListener('click', () => {
  document.getElementById('productModal').classList.remove('open');
});
document.getElementById('productModal').addEventListener('click', e => {
  if (e.target.id === 'productModal') e.currentTarget.classList.remove('open');
});

document.body.addEventListener('click', e => {
  const openBtn = e.target.closest('[data-open-product]');
  if (openBtn) openProductModal(openBtn.dataset.openProduct);
  const addBtn = e.target.closest('[data-add-cart]');
  if (addBtn) addToCart(addBtn.dataset.addCart, '');
});

// Gallery
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const items = currentGalleryCat === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.cat === currentGalleryCat);

  grid.innerHTML = items.map(item => `
    <div class="gallery-item" data-lightbox-src="${escapeHtml(item.src)}" data-lightbox-cap="${escapeHtml(item.label)}">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.label)}" loading="lazy" />
      <div class="gallery-caption">${escapeHtml(item.label)}</div>
    </div>
  `).join('');
}

document.getElementById('galleryFilters').addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  document.querySelectorAll('#galleryFilters .filter-pill').forEach(b => b.classList.remove('active'));
  pill.classList.add('active');
  currentGalleryCat = pill.dataset.gcat;
  renderGallery();
});

document.getElementById('galleryGrid').addEventListener('click', e => {
  const item = e.target.closest('[data-lightbox-src]');
  if (!item) return;
  document.getElementById('lightboxImg').src = item.dataset.lightboxSrc;
  document.getElementById('lightboxCaption').textContent = item.dataset.lightboxCap;
  document.getElementById('lightboxModal').classList.add('open');
});

document.getElementById('closeLightbox').addEventListener('click', () => {
  document.getElementById('lightboxModal').classList.remove('open');
});
document.getElementById('lightboxModal').addEventListener('click', e => {
  if (e.target.id === 'lightboxModal') e.currentTarget.classList.remove('open');
});

// Cart
function addToCart(productId, note) {
  const existing = state.cart.find(i => i.productId === productId && (i.note || '') === (note || ''));
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, note: note || '', qty: 1 });
  }
  saveState();
  updateCartBadge();
  showToast('تمت الإضافة إلى السلة 🌷');
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
}

function buildCartMessage() {
  const lines = ['مرحباً Tulip the magic of art 🌷', 'أود طلب المنتجات التالية:'];
  let total = 0;
  let hasUnpriced = false;

  state.cart.forEach((item, idx) => {
    const p = state.products.find(x => x.id === item.productId);
    if (!p) return;
    const price = p.price && Number(p.price) > 0 ? Number(p.price) : null;
    if (price) total += price * item.qty;
    else hasUnpriced = true;
    lines.push(`${idx + 1}. ${p.title} × ${item.qty}${price ? ` (${(price * item.qty).toFixed(2)} د.أ)` : ' (تحديد السعر)'}${item.note ? ` — ملاحظة: ${item.note}` : ''}`);
  });

  if (total > 0) {
    lines.push(`المجموع المبدئي: ${total.toFixed(2)} د.أ${hasUnpriced ? ' + قطع حسب الطلب' : ''}`);
  }
  lines.push('شكراً لكم 🤍');
  return lines.join('\n');
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');

  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:40px 10px;color:var(--muted);">سلة الطلبات فارغة حالياً 🌷<br/><br/><button class="btn btn-soft btn-sm" id="emptyCartBrowse">تصفحي الأعمال</button></div>`;
    foot.innerHTML = '';
    const b = document.getElementById('emptyCartBrowse');
    if (b) b.addEventListener('click', () => {
      document.getElementById('cartDrawer').classList.remove('open');
      switchView('home');
    });
    return;
  }

  let total = 0;
  let hasUnpriced = false;

  body.innerHTML = state.cart.map((item, idx) => {
    const p = state.products.find(x => x.id === item.productId);
    if (!p) return '';
    const price = formatPrice(p.price);
    if (!price.isCustom) total += Number(p.price) * item.qty;
    else hasUnpriced = true;
    return `
      <div class="cart-item">
        <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}" />
        <div style="flex:1;">
          <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(p.title)}</div>
          <div style="font-size:0.82rem;color:var(--burgundy);font-weight:700;">${price.text}</div>
          ${item.note ? `<div style="font-size:0.78rem;color:var(--muted);">ملاحظة: ${escapeHtml(item.note)}</div>` : ''}
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div class="qty-row">
              <button data-qty-dec="${idx}">-</button>
              <span style="font-size:0.86rem;font-weight:700;">${item.qty}</span>
              <button data-qty-inc="${idx}">+</button>
            </div>
            <button data-qty-del="${idx}" style="font-size:0.8rem;color:var(--muted);">حذف</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  foot.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:700;">
      <span>الإجمالي المبدئي</span>
      <span style="color:var(--burgundy);">${total > 0 ? `${total.toFixed(2)} د.أ${hasUnpriced ? ' + عند الطلب' : ''}` : 'يُحدّد عند التأكيد'}</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button class="btn btn-primary" id="cartCopyOrder">نسخ الطلب وحفظه في السجل 📋</button>
      <button class="btn btn-soft" id="cartWaOrder">إرسال الطلب عبر واتساب 💬</button>
      <a class="btn btn-outline" href="${FB_URL}" target="_blank" rel="noopener noreferrer">إرسال عبر رسائل فيسبوك ↗</a>
    </div>
  `;

  document.getElementById('cartCopyOrder').addEventListener('click', () => {
    const msg = buildCartMessage();
    copyText(msg);
    state.orders.unshift({
      id: Date.now(),
      date: new Date().toLocaleDateString('ar-JO'),
      type: 'طلب من السلة',
      summary: msg,
      status: 'جديد'
    });
    saveState();
    showToast('تم نسخ رسالة الطلب وحفظها في السجل ✅');
  });

  document.getElementById('cartWaOrder').addEventListener('click', () => {
    sendWhatsApp(buildCartMessage());
  });
}

document.getElementById('cartBody').addEventListener('click', e => {
  const inc = e.target.closest('[data-qty-inc]');
  const dec = e.target.closest('[data-qty-dec]');
  const del = e.target.closest('[data-qty-del]');
  if (inc) { state.cart[Number(inc.dataset.qtyInc)].qty += 1; }
  else if (dec) {
    const i = Number(dec.dataset.qtyDec);
    if (state.cart[i].qty > 1) state.cart[i].qty -= 1;
    else state.cart.splice(i, 1);
  } else if (del) {
    state.cart.splice(Number(del.dataset.qtyDel), 1);
  } else return;
  saveState();
  updateCartBadge();
  renderCart();
});

document.getElementById('openCartBtn').addEventListener('click', () => {
  renderCart();
  document.getElementById('cartDrawer').classList.add('open');
});
document.getElementById('closeCartBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.remove('open');
});
document.getElementById('cartDrawer').addEventListener('click', e => {
  if (e.target.id === 'cartDrawer') e.currentTarget.classList.remove('open');
});

// Helpers: Copy & WhatsApp
function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

function sendWhatsApp(msg) {
  const num = (state.settings.whatsapp || '').replace(/\D/g, '');
  if (!num) {
    copyText(msg);
    showToast('أضيفي رقم الواتساب من «إدارة المتجر»، وتم نسخ الرسالة الآن 📋');
    return;
  }
  const url = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// Custom Order Builder
function buildCustomMessage() {
  const type = document.getElementById('coType').value;
  const occ = document.getElementById('coOccasion').value;
  const size = document.getElementById('coSize').value;
  const city = document.getElementById('coCity').value;
  const name = document.getElementById('coName').value.trim();
  const phone = document.getElementById('coPhone').value.trim();
  const wrap = document.getElementById('coWrap').value.trim();
  const card = document.getElementById('coCard').value.trim();
  const colors = [...document.querySelectorAll('#coColors .swatch-btn.selected')].map(b => b.dataset.color);

  const lines = [
    'مرحباً Tulip the magic of art 🌷',
    'أرغب بتنفيذ طلب مخصص:',
    `• النوع: ${type}`,
    `• المناسبة: ${occ}`,
    `• الحجم: ${size}`,
    `• الألوان: ${colors.length ? colors.join('، ') : 'حسب اقتراحكم'}`,
    `• التوصيل إلى: ${city}`
  ];
  if (wrap) lines.push(`• التغليف والإضافات: ${wrap}`);
  if (card) lines.push(`• عبارة البطاقة: "${card}"`);
  if (name) lines.push(`• الاسم: ${name}`);
  if (phone) lines.push(`• رقم الهاتف: ${phone}`);
  lines.push('بانتظار تأكيد السعر ومدة التجهيز 🤍');
  return lines.join('\n');
}

function updateCustomPreview() {
  document.getElementById('customPreview').textContent = buildCustomMessage();
  const hint = document.getElementById('waHint');
  hint.textContent = state.settings.whatsapp
    ? `واتساب المتجر مفعّل على الرقم: ${state.settings.whatsapp}`
    : 'لإرسال واتساب مباشرةً، أدخلي رقمك في تبويب «إدارة المتجر ← إعدادات التواصل».';
}

document.querySelectorAll('#coColors .swatch-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('selected');
    updateCustomPreview();
  });
});

['coType', 'coOccasion', 'coSize', 'coCity', 'coName', 'coPhone', 'coWrap', 'coCard'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateCustomPreview);
  document.getElementById(id).addEventListener('change', updateCustomPreview);
});

document.getElementById('saveCustomOrderBtn').addEventListener('click', () => {
  const msg = buildCustomMessage();
  copyText(msg);
  state.orders.unshift({
    id: Date.now(),
    date: new Date().toLocaleDateString('ar-JO'),
    type: document.getElementById('coType').value,
    summary: msg,
    status: 'جديد'
  });
  saveState();
  showToast('تم حفظ الطلب ونسخ الرسالة لإرسالها 📋');
});

document.getElementById('sendCustomWaBtn').addEventListener('click', () => {
  sendWhatsApp(buildCustomMessage());
});

// Owner Studio
document.querySelectorAll('.studio-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.studio-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.studio-pane').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`stab-${tab.dataset.stab}`).classList.add('active');
  });
});

function renderStudio() {
  const tbody = document.getElementById('studioProductsTable');
  tbody.innerHTML = state.products.map(p => `
    <tr>
      <td><img class="mini-thumb" src="${escapeHtml(p.images[0])}" alt="" /></td>
      <td style="font-weight:700;">${escapeHtml(p.title)}</td>
      <td>${escapeHtml(CATEGORY_LABELS[p.category] || p.category)}</td>
      <td>
        <input type="number" step="0.5" min="0" value="${p.price !== null && p.price !== undefined ? p.price : ''}"
          placeholder="عند الطلب" data-price-input="${escapeHtml(p.id)}"
          style="width:100px;padding:6px 10px;border:1px solid var(--border);border-radius:10px;background:var(--cream);" />
      </td>
      <td>
        <button class="btn btn-outline btn-sm" data-del-product="${escapeHtml(p.id)}">حذف</button>
      </td>
    </tr>
  `).join('');

  const ordersBox = document.getElementById('ordersList');
  if (!state.orders.length) {
    ordersBox.innerHTML = `<p style="color:var(--muted);text-align:center;padding:24px;">لا توجد طلبات محفوظة بعد. عند إرسال أي طلب من السلة أو صفحة الطلب المخصص سيظهر هنا تلقائياً.</p>`;
  } else {
    ordersBox.innerHTML = state.orders.map((o, idx) => `
      <div style="border:1px solid var(--border);border-radius:14px;padding:14px;margin-bottom:12px;background:var(--cream);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong>${escapeHtml(o.type)} — ${escapeHtml(o.date)}</strong>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="status-badge ${o.status === 'تم التسليم' ? 'done' : ''}">${escapeHtml(o.status)}</span>
            <select data-order-status="${idx}" style="padding:4px 8px;border-radius:8px;border:1px solid var(--border);font-size:0.8rem;">
              ${['جديد', 'قيد التنفيذ', 'جاهز للتوصيل', 'تم التسليم'].map(st => `<option ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
            <button data-order-del="${idx}" style="font-size:0.8rem;color:var(--muted);">حذف</button>
          </div>
        </div>
        <div style="white-space:pre-line;font-size:0.85rem;color:var(--ink);">${escapeHtml(o.summary)}</div>
      </div>
    `).join('');
  }

  document.getElementById('sWhatsapp').value = state.settings.whatsapp || '';
  document.getElementById('sInstagram').value = state.settings.instagram || '';
  document.getElementById('sDeliveryAqaba').value = state.settings.deliveryAqaba || '';
  document.getElementById('sDeliveryOther').value = state.settings.deliveryOther || '';
  updateCalc();
}

document.getElementById('studioProductsTable').addEventListener('change', e => {
  const input = e.target.closest('[data-price-input]');
  if (!input) return;
  const prod = state.products.find(p => p.id === input.dataset.priceInput);
  if (!prod) return;
  prod.price = input.value === '' ? null : Number(input.value);
  saveState();
  renderProducts();
  showToast('تم تحديث السعر ✅');
});

document.getElementById('studioProductsTable').addEventListener('click', e => {
  const del = e.target.closest('[data-del-product]');
  if (!del) return;
  state.products = state.products.filter(p => p.id !== del.dataset.delProduct);
  saveState();
  renderProducts();
  renderStudio();
  showToast('تم حذف المنتج');
});

document.getElementById('ordersList').addEventListener('change', e => {
  const sel = e.target.closest('[data-order-status]');
  if (!sel) return;
  state.orders[Number(sel.dataset.orderStatus)].status = sel.value;
  saveState();
  renderStudio();
});

document.getElementById('ordersList').addEventListener('click', e => {
  const del = e.target.closest('[data-order-del]');
  if (!del) return;
  state.orders.splice(Number(del.dataset.orderDel), 1);
  saveState();
  renderStudio();
});

document.getElementById('addProductBtn').addEventListener('click', () => {
  const title = document.getElementById('npTitle').value.trim();
  const cat = document.getElementById('npCat').value;
  const priceRaw = document.getElementById('npPrice').value;
  const desc = document.getElementById('npDesc').value.trim() || 'قطعة يدوية مصنوعة بحب في Tulip the magic of art.';
  const fileInput = document.getElementById('npImage');

  if (!title) {
    showToast('الرجاء إدخال اسم المنتج أولاً');
    return;
  }

  const finalize = imgSrc => {
    state.products.unshift({
      id: `custom-${Date.now()}`,
      title,
      category: cat,
      badge: 'جديد',
      price: priceRaw === '' ? null : Number(priceRaw),
      images: [imgSrc],
      description: desc,
      caption: ''
    });
    saveState();
    renderProducts();
    renderStudio();
    document.getElementById('npTitle').value = '';
    document.getElementById('npPrice').value = '';
    document.getElementById('npDesc').value = '';
    fileInput.value = '';
    showToast('تمت إضافة المنتج إلى المتجر بنجاح ✨');
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = ev => finalize(ev.target.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finalize('./assets/tulip-cover.jpg');
  }
});

// Pricing Calculator
function updateCalc() {
  const yarn = Number(document.getElementById('cYarn').value) || 0;
  const wrap = Number(document.getElementById('cWrap').value) || 0;
  const hours = Number(document.getElementById('cHours').value) || 0;
  const rate = Number(document.getElementById('cRate').value) || 0;
  const extra = Number(document.getElementById('cExtra').value) || 0;
  const margin = Number(document.getElementById('cMargin').value) || 0;

  const materials = yarn + wrap + extra;
  const labor = hours * rate;
  const totalCost = materials + labor;
  const profit = totalCost * (margin / 100);
  const sell = totalCost + profit;

  document.getElementById('cMaterials').textContent = `${materials.toFixed(2)} د.أ`;
  document.getElementById('cLabor').textContent = `${labor.toFixed(2)} د.أ`;
  document.getElementById('cTotalCost').textContent = `${totalCost.toFixed(2)} د.أ`;
  document.getElementById('cProfit').textContent = `${profit.toFixed(2)} د.أ`;
  document.getElementById('cSellPrice').textContent = `${sell.toFixed(2)} د.أ`;
}

['cYarn', 'cWrap', 'cHours', 'cRate', 'cExtra', 'cMargin'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateCalc);
});

// Settings
document.getElementById('saveSettingsBtn').addEventListener('click', () => {
  state.settings.whatsapp = document.getElementById('sWhatsapp').value.trim();
  state.settings.instagram = document.getElementById('sInstagram').value.trim();
  state.settings.deliveryAqaba = document.getElementById('sDeliveryAqaba').value.trim();
  state.settings.deliveryOther = document.getElementById('sDeliveryOther').value.trim();
  saveState();
  updateCustomPreview();
  showToast('تم حفظ إعدادات التواصل بنجاح ✅');
});

document.getElementById('resetDataBtn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  renderProducts();
  renderStudio();
  updateCartBadge();
  showToast('تمت استعادة البيانات الافتراضية');
});

// Initial Render
renderProducts();
renderGallery();
updateCartBadge();
updateCustomPreview();
updateCalc();
