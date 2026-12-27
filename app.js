(() => {
  'use strict';

  const WHATSAPP_ADMIN = '6282399364490';
  const WIT_TIME_ZONE = 'Asia/Jayapura';
  const WIT_OFFSET_MS = 9 * 60 * 60 * 1000;
  const DISTRICTS = ['Ternate Tengah', 'Ternate Utara', 'Ternate Selatan'];
  const STORAGE_KEYS = {
    products: 'sweetchoco_products_v1', cart: 'sweetchoco_cart_v1',
    shopHours: 'sweetchoco_hours_v1', districtFees: 'sweetchoco_district_fees_v1',
    heroSlides: 'sweetchoco_hero_slides_v1', qris: 'sweetchoco_qris_settings_v1'
  };
  const DEFAULT_SHOP_HOURS = { open: '09:00', close: '00:00' };
  const DEFAULT_HERO_SLIDES = [
    { id: 'hero-brand', src: 'assets/hero-sweetchoco.webp', alt: 'Logo SweetChoco' },
    { id: 'hero-pisang', src: 'assets/pisang-coklat.webp', alt: 'Pisang coklat SweetChoco' },
    { id: 'hero-minuman', src: 'assets/coconut-latte.webp', alt: 'Minuman segar SweetChoco' },
    { id: 'hero-lemon', src: 'assets/lemon-tea.webp', alt: 'Lemon tea SweetChoco' }
  ];
 
  const seedProducts = [
    { id: 'pisang-original', name: 'Pisang Coklat Original', category: 'pisang', description: 'Pisang pilihan dibalut kulit renyah dengan cokelat lumer yang bikin nagih.', price: 12000, image: 'assets/pisang-coklat.webp', badge: 'BEST SELLER', best: true, stock: 25, available: true, soon: false },
    { id: 'pisang-keju', name: 'Pisang Coklat Keju', category: 'pisang', description: 'Perpaduan cokelat lumer dan taburan keju yang gurih.', price: 14000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 20, available: true, soon: false },
    { id: 'pisang-tiramisu', name: 'Pisang Coklat Tiramisu', category: 'pisang', description: 'Sensasi manis cokelat dengan sentuhan rasa tiramisu.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'MUST TRY', best: false, stock: 18, available: true, soon: false },
    { id: 'pisang-matcha', name: 'Pisang Coklat Matcha', category: 'pisang', description: 'Paduan pisang, cokelat, dan matcha yang segera hadir.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'COMING SOON', best: false, stock: 0, available: false, soon: true },
    { id: 'pisang-oreo', name: 'Pisang Coklat Oreo', category: 'pisang', description: 'Cokelat lumer bertemu renyahnya remahan Oreo.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 16, available: true, soon: false },
    { id: 'es-cokelat', name: 'Es Cokelat', category: 'minuman', description: 'Minuman cokelat dingin dengan rasa cokelat yang nikmat.', price: 10000, image: 'assets/pisang-coklat.webp', badge: 'CHoco TIME', best: true, stock: 30, available: true, soon: false },
    { id: 'matcha-latte', name: 'Matcha Latte', category: 'minuman', description: 'Matcha creamy dengan sensasi segar untuk menemani harimu.', price: 13000, image: 'assets/coconut-latte.webp', badge: 'CREAMY', best: false, stock: 20, available: true, soon: false },
    { id: 'milk-tea', name: 'Milk Tea', category: 'minuman', description: 'Teh susu lembut yang pas dinikmati kapan saja.', price: 10000, image: 'assets/coconut-latte.webp', badge: '', best: false, stock: 24, available: true, soon: false },
    { id: 'thai-tea', name: 'Thai Tea', category: 'minuman', description: 'Teh ala Thailand dengan rasa manis dan creamy.', price: 10000, image: 'assets/lemon-tea.webp', badge: 'FAVORIT', best: false, stock: 24, available: true, soon: false },
    { id: 'lemon-tea', name: 'Lemon Tea', category: 'minuman', description: 'Teh lemon segar dengan rasa citrus yang menyenangkan.', price: 8000, image: 'assets/lemon-tea.webp', badge: 'FRESH', best: false, stock: 25, available: true, soon: false },
    { id: 'coconut-latte', name: 'Coconut Latte', category: 'minuman', description: 'Latte lembut dengan sentuhan kelapa dan kopi.', price: 14000, image: 'assets/coconut-latte.webp', badge: 'SPECIAL', best: false, stock: 16, available: true, soon: false },
    { id: 'kopi-susu', name: 'Kopi Susu', category: 'minuman', description: 'Paduan kopi dan susu yang bisa kamu atur tingkat pahitnya.', price: 12000, image: 'assets/coconut-latte.webp', badge: 'COFFEE', best: false, stock: 18, available: true, soon: false },
    { id: 'paket-hemat-solo', name: 'Paket Hemat Solo', category: 'bundling', description: '1 Pisang Coklat Original + 1 Lemon Tea. Harga paket lebih hemat daripada beli satuan!', price: 18000, image: 'assets/pisang-coklat.webp', badge: 'HEMAT Rp2.000', best: true, stock: 15, available: true, soon: false },
    { id: 'paket-hemat-berdua', name: 'Paket Hemat Berdua', category: 'bundling', description: '2 Pisang Coklat Original + 2 Es Cokelat. Pas untuk dinikmati berdua.', price: 39000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 10, available: true, soon: false },
    { id: 'paket-rame', name: 'Paket Rame-Rame', category: 'bundling', description: '3 Pisang Coklat Original + 3 Lemon Tea. Cocok untuk kumpul dan santai bersama teman.', price: 55000, image: 'assets/pisang-coklat.webp', badge: 'PAKET KOMPLIT', best: false, stock: 8, available: true, soon: false }
  ];

  const bundleSeedProducts = seedProducts.filter(product => product.category === 'bundling');

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const rupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value) || 0);
  const safeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const readStorage = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  };
  const saveStorage = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { showToast('Penyimpanan browser penuh. Coba gunakan foto yang lebih kecil.'); return false; }
  };

  let products = readStorage(STORAGE_KEYS.products, null);

if (!Array.isArray(products)) products = [];

products = products.filter(product =>
  product &&
  typeof product === 'object' &&
  !Array.isArray(product) &&
  typeof product.name === 'string' &&
  typeof product.category === 'string'
);

if (!products.length) {
  products = seedProducts.map(product => ({ ...product }));
  saveStorage(STORAGE_KEYS.products, products);
}

  // One-time catalog migration: add starter bundles to existing browser catalogs
  // without overwriting any products or re-adding bundles removed by the admin later.
  try {
    if (!localStorage.getItem('sweetchoco_bundles_migrated_v1')) {
      const existingIds = new Set(products.map(product => product.id));
      bundleSeedProducts.forEach(product => { if (!existingIds.has(product.id)) products.push({ ...product }); });
      saveStorage(STORAGE_KEYS.products, products);
      localStorage.setItem('sweetchoco_bundles_migrated_v1', '1');
    }
  } catch { /* Browser storage may be unavailable; the current page still works. */ }
  let cart = readStorage(STORAGE_KEYS.cart, []);

if (!Array.isArray(cart)) cart = [];

cart = cart.filter(item =>
  item &&
  typeof item === 'object' &&
  typeof item.productId === 'string'
);

let selectedCartKeys = new Set(
  cart.map(item => item.key).filter(Boolean)
);
  let checkoutItems = null;
  let productLabelFilter = 'all';
  let shopHours = readStorage(STORAGE_KEYS.shopHours, DEFAULT_SHOP_HOURS);
  if (!shopHours || !/^\d{2}:\d{2}$/.test(shopHours.open || '') || !/^\d{2}:\d{2}$/.test(shopHours.close || '')) {
    shopHours = { ...DEFAULT_SHOP_HOURS };
  }
  let districtFees = readStorage(STORAGE_KEYS.districtFees, {});
  if (!districtFees || typeof districtFees !== 'object' || Array.isArray(districtFees)) districtFees = {};
  let heroSlides = readStorage(STORAGE_KEYS.heroSlides, null);
  if (!Array.isArray(heroSlides)) heroSlides = DEFAULT_HERO_SLIDES.map(slide => ({ ...slide }));
  let qrisSettings = readStorage(STORAGE_KEYS.qris, { image: '', merchantName: 'SweetChoco' });
  if (!qrisSettings || typeof qrisSettings !== 'object' || Array.isArray(qrisSettings)) qrisSettings = { image: '', merchantName: 'SweetChoco' };
  qrisSettings = { image: typeof qrisSettings.image === 'string' ? qrisSettings.image : '', merchantName: String(qrisSettings.merchantName || 'SweetChoco') };
  let heroSlideIndex = 0;
  let heroSliderTimer = null;
  let pendingQrisImage = qrisSettings.image;
  let activeCategory = 'all';
  let searchTerm = '';
  let selectedProduct = null;
  let selectedToppings = [];
  let selectedIce = 'Normal';
  let selectedSweetness = 'Normal';
  let selectedCoffee = 'Sedang';
  let detailQuantity = 1;
  let toastTimer = null;
  let adminEditingId = null;
  let adminLoggedIn = false;
  let adminAccessToken = null;
  let pendingAdminImage = '';
  let editingDeliveryZoneId = null;
  let revealObserver = null;
  const DEFAULT_SHOP_OPTIONS = {
    toppings: [
      { name: 'Keju', price: 3000 }, { name: 'Oreo', price: 3000 },
      { name: 'Almond', price: 3000 }, { name: 'Extra Cokelat', price: 2500 }, { name: 'Meses', price: 2000 }
    ],
    iceLevels: ['Normal', 'Less Ice', 'No Ice']
  };
  let shopOptions = readStorage('sweetchoco_options_v1', DEFAULT_SHOP_OPTIONS);
  if (!shopOptions || !Array.isArray(shopOptions.toppings) || !Array.isArray(shopOptions.iceLevels)) {
    shopOptions = JSON.parse(JSON.stringify(DEFAULT_SHOP_OPTIONS));
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  async function saveHeroSlides() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/hero-slides',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify({ heroSlides })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Gagal menyimpan foto slide');
    }

    saveStorage(STORAGE_KEYS.heroSlides, heroSlides);
    return true;
  } catch (error) {
    console.error('SAVE HERO SLIDES ERROR:', error);
    showToast('Gagal menyimpan foto slide ke server.');
    return false;
  }
}
  function saveQrisSettings() { return saveStorage(STORAGE_KEYS.qris, qrisSettings); }
  function renderHeroCarousel() {
    const slidesEl = $('#heroSlides');
    const dotsEl = $('#heroSlideDots');
    if (!slidesEl || !dotsEl) return;
    if (!heroSlides.length) {
      slidesEl.innerHTML = '<div class="hero-slide is-active"><img src="assets/hero-sweetchoco.webp" alt="SweetChoco"></div>';
      dotsEl.innerHTML = '';
      return;
    }
    heroSlideIndex = ((heroSlideIndex % heroSlides.length) + heroSlides.length) % heroSlides.length;
    slidesEl.innerHTML = heroSlides.map((slide, index) => `<div class="hero-slide ${index === heroSlideIndex ? 'is-active' : ''}" aria-hidden="${index !== heroSlideIndex}"><img src="${safeText(slide.src)}" alt="${safeText(slide.alt || 'Foto SweetChoco')}" loading="${index === 0 ? 'eager' : 'lazy'}"></div>`).join('');
    dotsEl.innerHTML = heroSlides.length > 1 ? heroSlides.map((slide, index) => `<button type="button" class="hero-slide-dot ${index === heroSlideIndex ? 'is-active' : ''}" data-hero-dot="${index}" aria-label="Tampilkan foto ${index + 1}" aria-current="${index === heroSlideIndex ? 'true' : 'false'}"></button>`).join('') : '';
    const prev = $('#heroSlidePrev'); const next = $('#heroSlideNext');
    if (prev) prev.classList.toggle('hidden', heroSlides.length < 2);
    if (next) next.classList.toggle('hidden', heroSlides.length < 2);
  }
  function setHeroSlide(index) {
    if (!heroSlides.length) return;
    heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
    renderHeroCarousel();
  }
  function startHeroSlider() {
    renderHeroCarousel();
    if (heroSliderTimer) clearInterval(heroSliderTimer);
    if (heroSlides.length > 1) heroSliderTimer = window.setInterval(() => setHeroSlide(heroSlideIndex + 1), 4200);
  }
  function renderAdminHeroSlides() {
    const list = $('#adminHeroSlideList');
    if (!list) return;
    list.innerHTML = heroSlides.map((slide, index) => `<div class="admin-hero-slide"><img src="${safeText(slide.src)}" alt=""><div><strong>Foto ${index + 1}</strong><small>${safeText(slide.alt || 'Foto SweetChoco')}</small></div><button type="button" class="table-action delete" data-delete-hero-slide="${safeText(slide.id)}" ${heroSlides.length <= 1 ? 'disabled title="Minimal satu foto harus tersedia"' : ''}>Hapus</button></div>`).join('') || '<p class="zone-empty">Belum ada foto. Tambahkan minimal satu foto untuk area utama.</p>';
$$('[data-delete-hero-slide]', list).forEach(button => button.addEventListener('click', async () => {
      if (heroSlides.length <= 1) { showToast('Minimal satu foto harus tersedia di halaman utama.'); return; }
      heroSlides = heroSlides.filter(slide => slide.id !== button.dataset.deleteHeroSlide);
      heroSlideIndex = Math.min(heroSlideIndex, heroSlides.length - 1);
     if (await saveHeroSlides()) {
  startHeroSlider();
  renderAdminHeroSlides();
  showToast('Foto slide berhasil dihapus.');
}
    }));
  }
  async function handleAdminHeroFiles(event) {
    const files = [...(event.target.files || [])];
    if (!files.length) return;
    const remaining = Math.max(0, 8 - heroSlides.length);
    if (!remaining) { showToast('Maksimal 8 foto slide. Hapus foto lama untuk menambahkan foto baru.'); event.target.value = ''; return; }
    let added = 0;
    for (const file of files.slice(0, remaining)) {
      if (!file.type.startsWith('image/')) continue;
      if (file.size > 5 * 1024 * 1024) { showToast(`${file.name}: ukuran maksimal 5 MB.`); continue; }
      try {
       const formData = new FormData();
formData.append('image', file);

const uploadResponse = await fetch(
  'https://sweetchoco-backend-2.vercel.app/api/admin/products/upload-image',
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${adminAccessToken}`
    },
    body: formData
  }
);

const uploadResult = await uploadResponse.json();

if (!uploadResponse.ok || !uploadResult.image_url) {
  throw new Error(uploadResult.error || 'Gagal mengunggah foto');
}

const item = {
  id: `hero-${Date.now()}-${added}`,
  src: uploadResult.image_url,
  alt: file.name.replace(/\.[^.]+$/, '').slice(0, 80) || 'Foto SweetChoco'
};
        heroSlides.push(item);
       if (!(await saveHeroSlides())) {
  heroSlides.pop();
  break;
}
        added += 1;
      } catch { showToast(`Foto ${file.name} tidak dapat diproses.`); }
    }
    event.target.value = '';
    if (added) { startHeroSlider(); renderAdminHeroSlides(); showToast(`${added} foto berhasil ditambahkan ke slide halaman utama.`); }
  }
  function readImageDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(String(reader.result || ''));
      reader.readAsDataURL(file);
    });
  }
  function renderAdminQrisPreview() {
    const preview = $('#adminQrisPreview');
    if (!preview) return;
    preview.innerHTML = pendingQrisImage ? `<img src="${safeText(pendingQrisImage)}" alt="Pratinjau QRIS"><span>QRIS siap digunakan</span>` : '<span class="qris-admin-empty">Belum ada gambar QRIS yang diunggah.</span>';
  }
async function handleAdminQrisUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Pilih berkas gambar QRIS yang valid.');
    event.target.value = '';
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showToast('Ukuran gambar QRIS maksimal 5 MB.');
    event.target.value = '';
    return;
  }

  try {
    showToast('Mengunggah gambar QRIS...');

    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/products/upload-image',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: formData
      }
    );

    const result = await response.json();

    if (!response.ok || !result.image_url) {
      throw new Error(result.message || 'Gagal mengunggah gambar QRIS.');
    }

    pendingQrisImage = result.image_url;
    renderAdminQrisPreview();
    showToast('Gambar QRIS berhasil diunggah.');
  } catch (err) {
    console.error('Upload QRIS error:', err);
    showToast(err.message || 'Gambar QRIS gagal diunggah.');
  }

  event.target.value = '';
}
async function saveAdminQrisSettings(event) {
  event.preventDefault();

  const merchantName = $('#adminQrisMerchant').value.trim() || 'SweetChoco';

  qrisSettings = {
    image: pendingQrisImage,
    merchantName
  };

  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/qris-settings',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify(qrisSettings)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal menyimpan pengaturan QRIS.');
    }

    saveQrisSettings();
    renderCheckoutReview();
    renderAdminQrisPreview();
    showToast('Pengaturan QRIS berhasil disimpan.');
  } catch (err) {
    console.error('Save QRIS settings error:', err);
    showToast(err.message || 'Pengaturan QRIS gagal disimpan.');
  }
}
  async function removeAdminQrisImage() {
  pendingQrisImage = '';

  qrisSettings = {
    ...qrisSettings,
    image: ''
  };

  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/qris-settings',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify(qrisSettings)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal menghapus gambar QRIS.');
    }

    saveQrisSettings();
    renderAdminQrisPreview();
    renderCheckoutReview();
    showToast('Gambar QRIS berhasil dihapus.');
  } catch (err) {
    console.error('Remove QRIS image error:', err);
    showToast(err.message || 'Gagal menghapus gambar QRIS.');
  }
}

  function getProduct(id) { return products.find(product => product.id === id); }
  function totalQtyForProduct(id) { return cart.filter(item => item.productId === id).reduce((sum, item) => sum + item.qty, 0); }
  function availableStock(product) { return Math.max(0, Number(product?.stock || 0) - totalQtyForProduct(product?.id)); }
  function isCoffee(product) { return ['kopi-susu', 'coconut-latte'].includes(product?.id) || /kopi|coffee/i.test(product?.name || ''); }
  function productImage(product) { return product?.image || 'assets/pisang-coklat.webp'; }
  function saveProducts() { saveStorage(STORAGE_KEYS.products, products); }
  async function syncProductsFromServer() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/products',
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();

    if (!result.success || !Array.isArray(result.products)) {
      throw new Error('Format data produk tidak valid');
    }

    products = result.products.map(row => {
      const old = [...seedProducts, ...bundleSeedProducts]
        .find(product => product.id === row.id) || {};

      const category = old.category ||
        (row.id.startsWith('pisang-') ? 'pisang' :
        row.id.startsWith('paket-') ? 'bundling' : 'minuman');

      return {
        ...old,
        id: row.id,
        name: row.name,
        category,
        description: row.description || old.description || '',
        price: Number(row.price),
        image: row.image_url || old.image ||
          (category === 'pisang' || category === 'bundling'
            ? 'assets/pisang-coklat.webp'
            : 'assets/lemon-tea.webp'),
        stock: Number(row.stock) || 0,
        available: row.is_active === true,
        soon: false
      };
    });

    saveProducts();
    renderProducts();
    renderCart();

    console.log('Produk berhasil dimuat dari Supabase:', products);
  } catch (error) {
    console.error('PRODUCT API ERROR:', error);
    showToast('Produk online belum dapat dimuat. Katalog tersimpan tetap digunakan.');
  }
}
  function saveCart() { saveStorage(STORAGE_KEYS.cart, cart); }
  async function saveShopHours() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/shop-hours',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify(shopHours)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Gagal menyimpan jam operasional');
    }

    saveStorage(STORAGE_KEYS.shopHours, shopHours);
    return true;
  } catch (error) {
    console.error('SAVE SHOP HOURS ERROR:', error);
    showToast('Gagal menyimpan jam operasional ke server.');
    return false;
  }
}
  function saveDistrictFees() { saveStorage(STORAGE_KEYS.districtFees, districtFees); }
  function getShippingForDistrict(district) {
    if (!DISTRICTS.includes(district)) return null;
    const storedFee = districtFees[district];
    if (storedFee === null || storedFee === undefined || storedFee === '') return null;
    const fee = Number(storedFee);
    if (!Number.isFinite(fee) || fee < 0) return null;
    return { zone: { name: district }, fee: Math.floor(fee) };
  }
  function getCartSubtotal(items = (checkoutItems || cart)) { return items.reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.qty || 0), 0); }
  function getSelectedCartItems() { return cart.filter(item => selectedCartKeys.has(item.key)); }
  function getProductLabel(product) { return String(product.badge || (product.soon ? 'COMING SOON' : (product.best ? 'BEST SELLER' : 'FRESH DAILY'))).trim(); }

  function getWitParts(timestamp = Date.now()) {
    const date = new Date(timestamp + WIT_OFFSET_MS);
    return {
      year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate(),
      hours: date.getUTCHours(), minutes: date.getUTCMinutes(), seconds: date.getUTCSeconds()
    };
  }
  function pad2(value) { return String(value).padStart(2, '0'); }
  function parseClockMinutes(value, fallback) {
    if (!/^\d{2}:\d{2}$/.test(String(value || ''))) return fallback;
    const [hours, minutes] = value.split(':').map(Number);
    if (hours > 23 || minutes > 59) return fallback;
    return hours * 60 + minutes;
  }
  function formatClock(value) { return String(value || '09:00').replace(':', '.'); }
  function witDateTimeInput(timestamp = Date.now()) {
    const p = getWitParts(timestamp);
    return `${p.year}-${pad2(p.month)}-${pad2(p.day)}T${pad2(p.hours)}:${pad2(p.minutes)}`;
  }
  function parseWitDateTime(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(String(value || ''));
    if (!match) return NaN;
    const [, year, month, day, hours, minutes] = match;
    return Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes)) - WIT_OFFSET_MS;
  }
  function getShopClockState(timestamp = Date.now()) {
    const p = getWitParts(timestamp);
    const currentMinutes = p.hours * 60 + p.minutes;
    const openMinutes = parseClockMinutes(shopHours.open, 9 * 60);
    const closeMinutes = parseClockMinutes(shopHours.close, 0);
    const isOpen = openMinutes < closeMinutes
      ? currentMinutes >= openMinutes && currentMinutes < closeMinutes
      : openMinutes > closeMinutes
        ? currentMinutes >= openMinutes || currentMinutes < closeMinutes
        : false;
    let daysUntilOpen = 0;
    if (openMinutes < closeMinutes) daysUntilOpen = currentMinutes < openMinutes ? 0 : 1;
    else if (openMinutes > closeMinutes) daysUntilOpen = currentMinutes >= closeMinutes && currentMinutes < openMinutes ? 0 : 1;
    else daysUntilOpen = currentMinutes < openMinutes ? 0 : 1;
    const midnightWit = Date.UTC(p.year, p.month - 1, p.day + daysUntilOpen, 0, 0, 0);
    const nextOpen = midnightWit + openMinutes * 60000 - WIT_OFFSET_MS;
    return { isOpen, nextOpen, openMinutes, closeMinutes, currentMinutes };
  }
  function formatCountdown(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${days ? `${days}h ` : ''}${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  }
  function updateShopClock() {
    const now = Date.now();
    const state = getShopClockState(now);
    const clock = new Intl.DateTimeFormat('id-ID', { timeZone: WIT_TIME_ZONE, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    const date = new Intl.DateTimeFormat('id-ID', { timeZone: WIT_TIME_ZONE, weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    if ($('#witClock')) $('#witClock').textContent = clock.format(new Date(now));
    if ($('#witDate')) $('#witDate').textContent = date.format(new Date(now));
    const hoursText = `Setiap hari, ${formatClock(shopHours.open)}–${formatClock(shopHours.close)} WIT`;
    if ($('#witShopHours')) $('#witShopHours').textContent = hoursText;
    if ($('#contactShopHours')) $('#contactShopHours').textContent = hoursText;
    if ($('#witShopStatus')) $('#witShopStatus').textContent = state.isOpen ? 'Toko sedang buka' : `Toko tutup · buka ${formatClock(shopHours.open)} WIT`;
    if ($('#witStatusDot')) $('#witStatusDot').classList.toggle('is-closed', !state.isOpen);
    if ($('#contactShopStatus')) {
      const statusText = state.isOpen ? 'Sedang menerima pesanan' : `Tutup · buka ${formatClock(shopHours.open)} WIT`;
      $('#contactShopStatus').innerHTML = `<i></i> ${safeText(statusText)}`;
      $('#contactShopStatus').classList.toggle('is-closed', !state.isOpen);
    }
    if ($('#closedShopCountdown')) $('#closedShopCountdown').textContent = state.isOpen ? '00:00:00' : formatCountdown(state.nextOpen - now);
    if ($('#closedShopNextOpen')) {
      const nextDate = new Intl.DateTimeFormat('id-ID', { timeZone: WIT_TIME_ZONE, weekday: 'long', day: '2-digit', month: 'long' }).format(new Date(state.nextOpen));
      $('#closedShopNextOpen').textContent = `Buka ${nextDate}, pukul ${formatClock(shopHours.open)} WIT`;
    }
    return state;
  }
  async function loadShopHours() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/shop-hours',
      { cache: 'no-store' }
    );

    const result = await response.json();

    if (!response.ok || !result.success || !result.shopHours) {
      throw new Error('Gagal memuat jam operasional');
    }

    shopHours = result.shopHours;
    saveStorage(STORAGE_KEYS.shopHours, shopHours);
    updateShopClock();

  } catch (error) {
    console.error('LOAD SHOP HOURS ERROR:', error);
  }
}
  async function loadHeroSlides() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/hero-slides',
      { cache: 'no-store' }
    );

    const result = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.heroSlides)) {
      throw new Error('Gagal memuat foto slide');
    }

    if (result.heroSlides.length > 0) {
      heroSlides = result.heroSlides;
      saveStorage(STORAGE_KEYS.heroSlides, heroSlides);
    }

  } catch (error) {
    console.error('LOAD HERO SLIDES ERROR:', error);
  }
}
async function loadQrisSettings() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/qris-settings',
      { cache: 'no-store' }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error('Gagal memuat pengaturan QRIS');
    }

    if (result.qrisSettings && typeof result.qrisSettings === 'object') {
      qrisSettings = {
        image: typeof result.qrisSettings.image === 'string'
          ? result.qrisSettings.image
          : '',
        merchantName: String(result.qrisSettings.merchantName || 'SweetChoco')
      };

      pendingQrisImage = qrisSettings.image;

      saveQrisSettings();
    }

  } catch (error) {
    console.error('LOAD QRIS SETTINGS ERROR:', error);
  }
}
  function openClosedShopNotice() {
    updateShopClock();
    if (!$('#closedShopModal')?.classList.contains('open')) openModal('closedShopModal');
  }
  function ensureShopOpen() {
    if (getShopClockState().isOpen) return true;
    openClosedShopNotice();
    return false;
  }
  function startShopClock() {
    let wasOpen = updateShopClock().isOpen;
    if (!wasOpen) openClosedShopNotice();
    window.setInterval(() => {
      const state = updateShopClock();
      if (!wasOpen && state.isOpen) {
        closeModal('closedShopModal');
        showToast('SweetChoco sudah buka. Selamat memesan!');
      } else if (wasOpen && !state.isOpen) {
        openClosedShopNotice();
      }
      wasOpen = state.isOpen;
    }, 1000);
  }

  function productCard(product, index) {
    const stock = Number(product.stock || 0);
    const isAvailable = product.available && stock > 0 && !product.soon;
    const badge = product.badge || (product.soon ? 'COMING SOON' : (product.best ? 'BEST SELLER' : 'FRESH DAILY'));
    const badgeClass = product.soon || /coming soon/i.test(badge) ? 'soon' : (product.best || /best seller/i.test(badge) ? 'best' : '');
    const stockLabel = product.soon ? 'Segera hadir' : (stock <= 0 || !product.available ? 'Habis' : `Stok ${stock}`);
    const categoryLabel = product.category === 'pisang' ? 'Pisang Coklat' : (product.category === 'bundling' ? 'Bundling / Paket Hemat' : 'Minuman Segar');
    return `<article class="product-card" data-product-card="${safeText(product.id)}" role="button" tabindex="0" aria-label="Lihat detail ${safeText(product.name)}" style="animation-delay:${Math.min(index * 45, 280)}ms">
      <div class="product-image ${product.category === 'pisang' || product.category === 'bundling' ? 'image-fit-contain' : ''}">
        ${badge ? `<span class="product-badge ${badgeClass}">${safeText(badge)}</span>` : ''}
        <span class="stock-chip ${isAvailable ? '' : 'out'}">${safeText(stockLabel)}</span>
        <img src="${safeText(productImage(product))}" alt="${safeText(product.name)}" loading="lazy" onerror="this.src='assets/brand-logo.webp'">
      </div>
      <div class="product-info">
        <span class="product-category">${categoryLabel}</span>
        <h3>${safeText(product.name)}</h3><p>${safeText(product.description || '')}</p>
        <div class="product-card-bottom"><div class="product-price"><strong>${rupiah(product.price)}</strong><small>${isAvailable ? 'Harga per porsi' : (product.soon ? 'Segera tersedia' : 'Tidak tersedia')}</small></div><button class="add-button" data-add="${safeText(product.id)}" aria-label="Lihat detail ${safeText(product.name)}" ${isAvailable ? '' : 'disabled'}>↗</button></div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const labelSelect = $('#productLabelFilter');
    const existingLabelValue = productLabelFilter;
    const labels = [...new Set(products.map(getProductLabel).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
    if (labelSelect) {
      labelSelect.innerHTML = '<option value="all">Semua label</option>' + labels.map(label => `<option value="${safeText(label)}">${safeText(label)}</option>`).join('');
      labelSelect.value = labels.includes(existingLabelValue) ? existingLabelValue : 'all';
      productLabelFilter = labelSelect.value;
    }
    let filtered = products.filter(product => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const text = `${product.name} ${product.description || ''} ${product.category} ${getProductLabel(product)}`.toLowerCase();
      const matchesLabel = productLabelFilter === 'all' || getProductLabel(product) === productLabelFilter;
      return matchesCategory && matchesLabel && text.includes(searchTerm.toLowerCase());
    });
    $('#productGrid').innerHTML = filtered.map(productCard).join('');
    if (revealObserver) { $$('.product-card', $('#productGrid')).forEach(item => item.classList.add('reveal')); observeRevealItems($('#productGrid')); }
    $('#emptyProducts').classList.toggle('hidden', filtered.length > 0);
    $('#allCount').textContent = products.length;
    $$('.category-tab').forEach(button => button.classList.toggle('active', button.dataset.category === activeCategory));
  }

  function openModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const focusable = $('input,button,textarea,select,a', backdrop);
    if (focusable) setTimeout(() => focusable.focus(), 100);
  }
  function closeModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!$$('.modal-backdrop.open,.drawer-backdrop.open').length) document.body.classList.remove('no-scroll');
  }
  function openCart() { renderCart(); openModal('cartBackdrop'); }
  function closeCart() { closeModal('cartBackdrop'); }

  function getToppingPrice() { return selectedToppings.reduce((sum, topping) => sum + topping.price, 0); }
  function getBundleSummary(product) {
    if (!Array.isArray(product?.bundleItems) || !product.bundleItems.length) return product?.description || 'Isi paket dikonfirmasi admin.';
    return product.bundleItems.map(component => {
      const item = getProduct(component.productId);
      return `${Number(component.qty) || 1} × ${item?.name || 'Produk'}`;
    }).join(' + ');
  }
  function getProductOptionText(options) {
    if (!options) return 'Standar';
    const parts = [];
    if (options.bundle && options.bundleSummary) parts.push(`Isi paket: ${options.bundleSummary}`);
    if (options.toppings?.length) parts.push(`Topping: ${options.toppings.map(t => `${t.name} (+${rupiah(t.price)})`).join(', ')}`);
    if (options.ice) parts.push(`Level es: ${options.ice}`);
    if (options.sweetness) parts.push(`Tingkat kemanisan: ${options.sweetness}`);
    if (options.coffee) parts.push(`Kepahitan kopi: ${options.coffee}`);
    return parts.join(' • ') || 'Standar';
  }
  function makeOrderLine(product, quantity, options, key = `order-${product.id}-${Date.now()}`) {
    const copiedOptions = {
      ...(options || {}),
      toppings: Array.isArray(options?.toppings) ? options.toppings.map(item => ({ ...item })) : []
    };
    const basePrice = Number(product.price) || 0;
    const toppingPrice = copiedOptions.toppings.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    return {
      key, productId: product.id, name: product.name, image: productImage(product),
      basePrice, unitPrice: basePrice + toppingPrice, qty: quantity,
      options: copiedOptions, configKey: JSON.stringify(copiedOptions)
    };
  }
  function getItemBreakdownHtml(item) {
    const product = getProduct(item.productId);
    const basePrice = Number(item.basePrice ?? (Number(item.unitPrice || 0) - (item.options?.toppings || []).reduce((sum, topping) => sum + Number(topping.price || 0), 0)));
    const qty = Number(item.qty || 1);
    const lines = [`<div>Harga dasar: ${rupiah(basePrice)} × ${qty} = ${rupiah(basePrice * qty)}</div>`];
    (item.options?.toppings || []).forEach(topping => lines.push(`<div>Topping ${safeText(topping.name)}: +${rupiah(topping.price)} × ${qty} = ${rupiah(Number(topping.price || 0) * qty)}</div>`));
    if (item.options?.ice) lines.push(`<div>Level es: ${safeText(item.options.ice)}</div>`);
    if (item.options?.sweetness) lines.push(`<div>Tingkat kemanisan: ${safeText(item.options.sweetness)}</div>`);
    if (item.options?.coffee) lines.push(`<div>Tingkat kepahitan kopi: ${safeText(item.options.coffee)}</div>`);
    if (item.options?.bundleSummary) lines.push(`<div>Isi paket: ${safeText(item.options.bundleSummary)}</div>`);
    if (!product) lines.push('<div>Produk tersimpan dari katalog sebelumnya</div>');
    return `<div class="review-item-details">${lines.join('')}</div>`;
  }
  function getItemMessageBreakdown(item) {
    const qty = Number(item.qty || 1);
    const basePrice = Number(item.basePrice ?? (Number(item.unitPrice || 0) - (item.options?.toppings || []).reduce((sum, topping) => sum + Number(topping.price || 0), 0)));
    const lines = [`  Harga dasar: ${rupiah(basePrice)} × ${qty} = ${rupiah(basePrice * qty)}`];
    (item.options?.toppings || []).forEach(topping => lines.push(`  Topping ${topping.name}: +${rupiah(topping.price)} × ${qty} = ${rupiah(Number(topping.price || 0) * qty)}`));
    if (item.options?.ice) lines.push(`  Level es: ${item.options.ice}`);
    if (item.options?.sweetness) lines.push(`  Tingkat kemanisan: ${item.options.sweetness}`);
    if (item.options?.coffee) lines.push(`  Tingkat kepahitan kopi: ${item.options.coffee}`);
    if (item.options?.bundleSummary) lines.push(`  Isi paket: ${item.options.bundleSummary}`);
    lines.push(`  Total item: ${rupiah(Number(item.unitPrice || 0) * qty)}`);
    return lines.join('\n');
  }

  function renderProductModal(product) {
    selectedProduct = product;
    selectedToppings = [];
    selectedIce = shopOptions.iceLevels[0] || 'Normal';
    selectedSweetness = 'Normal';
    selectedCoffee = 'Sedang';
    detailQuantity = 1;
    const banana = product.category === 'pisang';
    const drink = product.category === 'minuman';
    const bundle = product.category === 'bundling';
    const coffee = drink && isCoffee(product);
    const available = product.available && Number(product.stock) > 0 && !product.soon;
    const categoryTitle = banana ? 'PISANG COKLAT' : (bundle ? 'BUNDLING / PAKET HEMAT' : 'MINUMAN SEGAR');
    const topOptions = shopOptions.toppings;
    const bundleSummary = bundle ? getBundleSummary(product) : '';
    $('#productModalContent').innerHTML = `<div class="product-detail-grid">
      <div class="detail-image"><img src="${safeText(productImage(product))}" alt="${safeText(product.name)}" onerror="this.src='assets/brand-logo.webp'"></div>
      <div class="detail-info"><span class="eyebrow">${categoryTitle}</span><h2 id="productModalTitle">${safeText(product.name)}</h2><p>${safeText(product.description || '')}</p><div class="detail-price" id="detailPrice">${rupiah(product.price)}</div>
        ${bundle ? `<div class="option-group"><h4>Isi paket</h4><p class="bundle-summary">${safeText(bundleSummary)}</p>${Number(product.discountValue || 0) > 0 ? `<small class="discount-note">Harga paket sudah termasuk potongan ${product.discountType === 'percent' ? `${Number(product.discountValue)}%` : rupiah(product.discountValue)}.</small>` : ''}</div>` : ''}
        ${banana ? `<div class="option-group"><h4>Variasi topping <small style="font-weight:500;color:#a18c7b">(opsional)</small></h4><div class="option-list">${topOptions.map((item, index) => `<button type="button" class="option-chip" data-topping="${index}">${safeText(item.name)} +${rupiah(item.price)}</button>`).join('')}</div></div>` : ''}
        ${(drink || bundle) ? `<div class="option-group"><h4>Level es</h4><div class="option-list">${shopOptions.iceLevels.map((value, index) => `<button type="button" class="option-chip ${index === 0 ? 'selected' : ''}" data-ice="${safeText(value)}">${safeText(value)}</button>`).join('')}</div></div>` : ''}
        ${drink ? `<div class="option-group"><h4>Tingkat kemanisan</h4><div class="option-list">${['Normal', 'Less Sugar', 'No Sugar'].map(value => `<button type="button" class="option-chip ${value === 'Normal' ? 'selected' : ''}" data-sweetness="${value}">${value}</button>`).join('')}</div></div>` : ''}
        ${coffee ? `<div class="option-group"><h4>Tingkat kepahitan kopi</h4><div class="option-list">${['Ringan', 'Sedang', 'Kuat'].map(value => `<button type="button" class="option-chip ${value === 'Sedang' ? 'selected' : ''}" data-coffee="${value}">${value}</button>`).join('')}</div></div>` : ''}
        <div class="detail-qty"><span style="font-size:10px;font-weight:800;color:#806b5b">Jumlah</span><div class="qty-control"><button type="button" id="detailMinus" aria-label="Kurangi jumlah">−</button><strong id="detailQty">1</strong><button type="button" id="detailPlus" aria-label="Tambah jumlah">+</button></div><small class="detail-stock">Stok tersedia: ${availableStock(product)}</small></div>
        <div class="detail-actions"><button type="button" class="button button-outline" id="detailBuy" ${available ? '' : 'disabled'}>Beli Sekarang</button><button type="button" class="button button-primary detail-add" id="detailAdd" ${available ? '' : 'disabled'}>Tambah ke Keranjang <span>→</span></button></div>
        ${available ? '' : `<p class="unavailable-note">${product.soon ? 'Produk segera hadir.' : 'Maaf, produk sedang tidak tersedia.'}</p>`}
      </div>
    </div>`;
    const updatePrice = () => { $('#detailPrice').textContent = rupiah((Number(product.price) + getToppingPrice()) * detailQuantity); $('#detailQty').textContent = detailQuantity; };
    $$('[data-topping]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => {
      const topping = topOptions[Number(button.dataset.topping)];
      if (!topping) return;
      const index = selectedToppings.findIndex(item => item.name === topping.name);
      if (index >= 0) { selectedToppings.splice(index, 1); button.classList.remove('selected'); }
      else { selectedToppings.push(topping); button.classList.add('selected'); }
      updatePrice();
    }));
    $$('[data-ice]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedIce = button.dataset.ice; $$('[data-ice]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $$('[data-sweetness]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedSweetness = button.dataset.sweetness; $$('[data-sweetness]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $$('[data-coffee]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedCoffee = button.dataset.coffee; $$('[data-coffee]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $('#detailMinus').addEventListener('click', () => { detailQuantity = Math.max(1, detailQuantity - 1); updatePrice(); });
    $('#detailPlus').addEventListener('click', () => { detailQuantity = Math.min(availableStock(product), detailQuantity + 1); updatePrice(); });
    const makeOptions = () => ({ bundle, bundleSummary, toppings: banana ? selectedToppings.map(item => ({ ...item })) : [], ice: (drink || bundle) ? selectedIce : '', sweetness: drink ? selectedSweetness : '', coffee: coffee ? selectedCoffee : '' });
    $('#detailAdd').addEventListener('click', () => addToCart(product, detailQuantity, makeOptions()));
    $('#detailBuy').addEventListener('click', () => {
      if (!available || detailQuantity > Number(product.stock || 0)) { showToast('Stok produk tidak mencukupi.'); return; }
      const directLine = makeOrderLine(product, detailQuantity, makeOptions(), `direct-${product.id}-${Date.now()}`);
      closeModal('productModal');
      openCheckout([directLine]);
    });
    updatePrice();
    openModal('productModal');
  }

  function addToCart(product, quantity, options) {
    if (!product || !product.available || product.soon || Number(product.stock) <= 0) { showToast('Maaf, menu ini sedang tidak tersedia.'); return false; }
    const remaining = availableStock(product);
    if (quantity > remaining || remaining <= 0) { showToast(`Stok ${product.name} yang tersedia ${remaining} porsi.`); return false; }
    const newLine = makeOrderLine(product, quantity, options, `${product.id}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`);
    const existing = cart.find(item => item.productId === product.id && item.configKey === newLine.configKey);
    if (existing) {
      existing.qty += quantity;
      if (existing.basePrice == null) existing.basePrice = newLine.basePrice;
      selectedCartKeys.add(existing.key);
    } else {
      cart.push(newLine);
      selectedCartKeys.add(newLine.key);
    }
    saveCart();
    renderCart();
    renderProducts();
    closeModal('productModal');
    showToast(`${product.name} berhasil ditambahkan ke keranjang!`);
    return true;
  }

  function renderCart() {
    const itemsEl = $('#cartItems');
    const empty = cart.length === 0;
    $('#cartEmpty').classList.toggle('hidden', !empty);
    $('#cartSummary').classList.toggle('hidden', empty);
    itemsEl.classList.toggle('hidden', empty);
    selectedCartKeys = new Set([...selectedCartKeys].filter(key => cart.some(item => item.key === key)));
    $('#cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    itemsEl.innerHTML = cart.map(item => `<div class="cart-item">
      <label class="cart-select" aria-label="Pilih ${safeText(item.name)} untuk checkout"><input type="checkbox" data-cart-select="${safeText(item.key)}" ${selectedCartKeys.has(item.key) ? 'checked' : ''}><span></span></label>
      <div class="cart-item-image"><img src="${safeText(item.image || 'assets/pisang-coklat.webp')}" alt="${safeText(item.name)}" onerror="this.src='assets/brand-logo.webp'"></div>
      <div class="cart-item-info"><h4>${safeText(item.name)}</h4><small>${safeText(getProductOptionText(item.options))}</small><strong>${rupiah(item.unitPrice * item.qty)}</strong></div>
      <div class="cart-item-controls"><button type="button" data-cart-minus="${safeText(item.key)}" aria-label="Kurangi">−</button><span style="font-size:10px;font-weight:800">${item.qty}</span><button type="button" data-cart-plus="${safeText(item.key)}" aria-label="Tambah">+</button><button type="button" class="remove-item" data-cart-remove="${safeText(item.key)}" aria-label="Hapus">×</button></div>
    </div>`).join('');
    const selectedItems = getSelectedCartItems();
    const selectedTotal = getCartSubtotal(selectedItems);
    $('#cartSubtotal').textContent = rupiah(selectedTotal);
    $('#cartTotal').textContent = rupiah(selectedTotal);
    $('#checkoutOpen').disabled = !selectedItems.length;
    $('#checkoutOpen').textContent = selectedItems.length ? `Lanjut Pesan (${selectedItems.length} item) →` : 'Pilih produk untuk dipesan';
    saveCart();
  }

  function updateCartItem(key, delta) {
    const item = cart.find(entry => entry.key === key);
    if (!item) return;
    const product = getProduct(item.productId);
    const totalInCart = cart.filter(entry => entry.productId === item.productId).reduce((sum, entry) => sum + entry.qty, 0);
    if (delta > 0 && totalInCart >= Number(product?.stock || 0)) { showToast(`Stok ${item.name} hanya ${product?.stock || 0} porsi.`); return; }
    item.qty += delta;
    if (item.qty <= 0) { cart = cart.filter(entry => entry.key !== key); selectedCartKeys.delete(key); }
    saveCart(); renderCart(); renderProducts();
  }
  function removeCartItem(key) { cart = cart.filter(item => item.key !== key); selectedCartKeys.delete(key); saveCart(); renderCart(); renderProducts(); showToast('Produk dihapus dari keranjang.'); }

  function openCheckout(items = getSelectedCartItems()) {
    if (!ensureShopOpen()) return;
    if (!Array.isArray(items) || !items.length) { showToast('Pilih minimal satu produk untuk checkout.'); return; }
    checkoutItems = items.map(item => ({ ...item, options: { ...(item.options || {}), toppings: (item.options?.toppings || []).map(topping => ({ ...topping })) } }));
    closeCart();
    syncAddressField();
    renderCheckoutReview();
    $('#checkoutError').textContent = '';
    openModal('checkoutModal');
  }
  function renderCheckoutReview() {
    const items = checkoutItems || [];
    const subtotal = getCartSubtotal(items);
    const fulfillment = $('input[name="fulfillment"]:checked')?.value || 'Diantar';
    const district = $('#customerDistrict')?.value || '';
    const isDelivery = fulfillment === 'Diantar';
    const shipping = isDelivery ? getShippingForDistrict(district) : { fee: 0, zone: { name: 'Ambil sendiri' } };
    const hasFee = !!shipping;
    const total = subtotal + (hasFee ? shipping.fee : 0);
    const shippingLabel = !isDelivery ? 'Gratis (ambil sendiri)' : (hasFee ? `${rupiah(shipping.fee)} · ${shipping.zone.name}` : 'Menunggu konfirmasi admin');
    const totalLabel = hasFee ? rupiah(total) : `${rupiah(subtotal)} + ongkir`;
    const rows = items.map(item => `<div class="review-order-item"><div class="review-line"><span><strong>${safeText(item.name)} × ${item.qty}</strong></span><strong>${rupiah(item.unitPrice * item.qty)}</strong></div>${getItemBreakdownHtml(item)}</div>`).join('');
    const note = isDelivery && !hasFee
      ? '<p class="shipping-note">Tarif ongkir kecamatan ini belum diatur. Admin akan mengonfirmasi ongkir melalui WhatsApp sebelum pesanan diproses.</p>'
      : '';
    $('#checkoutReview').innerHTML = rows +
      `<div class="review-line"><span>Subtotal produk</span><strong>${rupiah(subtotal)}</strong></div>` +
      `<div class="review-line"><span>Ongkir</span><strong>${shippingLabel}</strong></div>` +
      `<div class="review-line review-total"><span>${hasFee ? 'Total pesanan' : 'Total sementara'}</span><strong>${totalLabel}</strong></div>${note}`;
    const paymentMethod = $('input[name="paymentMethod"]:checked')?.value || 'cash';
    const qrisPanel = $('#qrisPaymentPanel');
    if (qrisPanel) {
      qrisPanel.classList.toggle('hidden', paymentMethod !== 'qris');
      const image = $('#checkoutQrisImage');
      const message = $('#qrisCheckoutMessage');
      if ($('#qrisCheckoutAmount')) $('#qrisCheckoutAmount').textContent = hasFee ? rupiah(total) : 'Menunggu ongkir';
      if ($('#qrisMerchantCheckout')) $('#qrisMerchantCheckout').textContent = qrisSettings.merchantName || 'SweetChoco';
      if (image) {
        image.classList.toggle('hidden', !qrisSettings.image || !hasFee);
        if (qrisSettings.image) image.src = qrisSettings.image;
      }
      if (message) {
        if (!qrisSettings.image) message.textContent = 'QRIS SweetChoco sedang dalam proses verifikasi. Silakan buat pesanan terlebih dahulu. Admin akan menginformasikan prosedur pembayaran setelah QRIS aktif.';
        else if (!hasFee) message.textContent = 'Nominal akhir belum dapat dihitung karena tarif ongkir kecamatan ini belum diatur admin.';
        else message.textContent = 'Pindai QRIS BCA SweetChoco dan masukkan nominal pembayaran persis sesuai total pesanan. Setelah membayar, klik tombol WhatsApp untuk mengirim konfirmasi dan lampirkan bukti pembayaran.';
      }
    }
  }

  function localDateTimeMin() { return witDateTimeInput(); }
  function syncAddressField() {
    const isDelivery = $('input[name="fulfillment"]:checked')?.value === 'Diantar';
    $('#addressField').classList.toggle('hidden', !isDelivery);
    $('#customerDistrict').required = isDelivery;
    $('#customerAddress').required = isDelivery;
    $('#deliveryTimeField').classList.toggle('hidden', !isDelivery);
    const scheduleSelected = $('input[name="deliveryTiming"]:checked')?.value === 'schedule';
    $('#deliveryDateTimeField').classList.toggle('hidden', !isDelivery || !scheduleSelected);
    $('#deliveryDateTime').required = isDelivery && scheduleSelected;
    $('#deliveryDateTime').min = localDateTimeMin();
    if ($('#checkoutReview') && $('#checkoutModal')?.classList.contains('open')) renderCheckoutReview();
  }

  
async function submitCheckout(event) {
  event.preventDefault();
  if (!ensureShopOpen()) return;

  const name = $('#customerName').value.trim();
  const phone = $('#customerPhone').value.replace(/[^0-9+]/g, '').trim();
  const fulfillment = $('input[name="fulfillment"]:checked')?.value || 'Diantar';
  const deliveryTiming = $('input[name="deliveryTiming"]:checked')?.value || 'now';
  const deliveryDateTime = $('#deliveryDateTime').value;
  const district = $('#customerDistrict').value;
  const addressDetail = $('#customerAddress').value.trim();
  const fullAddress = `${district}, ${addressDetail}`;
  const note = $('#customerNote').value.trim();
  const error = $('#checkoutError');

  error.textContent = '';

  if (name.length < 2) {
    error.textContent = 'Masukkan nama lengkap (minimal 2 karakter).';
    $('#customerName').focus();
    return;
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    error.textContent = 'Periksa kembali nomor WhatsApp kamu.';
    $('#customerPhone').focus();
    return;
  }

  if (fulfillment === 'Diantar' && !DISTRICTS.includes(district)) {
    error.textContent = 'Pilih kecamatan tujuan pengantaran.';
    $('#customerDistrict').focus();
    return;
  }

  if (fulfillment === 'Diantar' && addressDetail.length < 5) {
    error.textContent = 'Masukkan detail alamat yang jelas.';
    $('#customerAddress').focus();
    return;
  }

  if (fulfillment === 'Diantar' && deliveryTiming === 'schedule') {
    const scheduledTimestamp = parseWitDateTime(deliveryDateTime);
    if (!deliveryDateTime || !Number.isFinite(scheduledTimestamp) || scheduledTimestamp <= Date.now()) {
      error.textContent = 'Pilih jadwal pengantaran pada waktu mendatang.';
      $('#deliveryDateTime').focus();
      return;
    }
  }

  if (!checkoutItems?.length) {
    error.textContent = 'Belum ada produk yang dipilih.';
    return;
  }

  const checkoutQtyByProduct = checkoutItems.reduce(
    (map, item) => map.set(item.productId, (map.get(item.productId) || 0) + item.qty),
    new Map()
  );

  for (const [productId, requestedQty] of checkoutQtyByProduct) {
    const item = checkoutItems.find(entry => entry.productId === productId);
    const product = getProduct(productId);

    if (!product || !product.available || product.soon || Number(product.stock) < requestedQty) {
      error.textContent = `Stok ${item.name} berubah. Silakan periksa keranjang.`;
      return;
    }
  }

  const subtotal = getCartSubtotal(checkoutItems);
  const shipping = fulfillment === 'Diantar'
    ? getShippingForDistrict(district)
    : { fee: 0, zone: { name: 'Ambil sendiri' } };

  const shippingFee = shipping ? shipping.fee : null;
  const total = subtotal + (shippingFee ?? 0);
  const paymentMethod = $('input[name="paymentMethod"]:checked')?.value || 'cash';

  
  // PEMBAYARAN QRIS BCA STATIS
  if (paymentMethod === 'qris') {
    if (!qrisSettings.image) {
      error.textContent = 'Gambar QRIS BCA belum tersedia. Silakan hubungi admin.';
      return;
    }

    error.textContent = 'Sedang membuat pesanan...';

    try {
      const response = await fetch(
        'https://sweetchoco-backend-2.vercel.app/api/orders',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            customer_name: name,
            customer_phone: phone,
            district: fulfillment === 'Diantar' ? district : 'Ambil sendiri',
            address: fulfillment === 'Diantar' ? fullAddress : '',
            fulfillment: fulfillment,
            items: checkoutItems.map(item => ({
              product_id: item.productId,
              quantity: item.qty
            }))
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Gagal membuat pesanan.');
      }

      if (!data.order_id || !data.total) {
        throw new Error('Data pesanan tidak lengkap.');
      }

      const qrisPanel = $('#qrisPaymentPanel');
      const qrisImage = $('#checkoutQrisImage');
      const qrisAmount = $('#qrisCheckoutAmount');
      const qrisMerchant = $('#qrisMerchantCheckout');
      const qrisMessage = $('#qrisCheckoutMessage');

      if (!qrisPanel || !qrisImage || !qrisMessage) {
        throw new Error('Panel pembayaran QRIS tidak ditemukan.');
      }

      // Tampilkan QRIS BCA
      qrisPanel.classList.remove('hidden');
      qrisImage.src = qrisSettings.image;
      qrisImage.classList.remove('hidden');

      if (qrisAmount) {
        qrisAmount.textContent = rupiah(data.total);
      }

      if (qrisMerchant) {
        qrisMerchant.textContent = qrisSettings.merchantName || 'SweetChoco';
      }

      qrisMessage.textContent =
        'Silakan pindai QRIS BCA di atas dan masukkan nominal pembayaran persis sebesar total pesanan. Setelah membayar, kirim bukti pembayaran melalui WhatsApp. Pembayaran menunggu verifikasi admin.';

      // Siapkan pesan konfirmasi WhatsApp
      const qrisMessageText = [
        'Halo SweetChoco! Saya sudah melakukan pembayaran QRIS.',
        `Nomor Pesanan: ${data.order_id}`,
        `Nama: ${name}`,
        `Total Pembayaran: ${rupiah(data.total)}`,
        'Metode Pembayaran: QRIS BCA',
        'Saya akan mengirimkan bukti pembayaran untuk diverifikasi.',
        'Terima kasih!'
      ].join('\n');

      const qrisUrl =
        `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(qrisMessageText)}`;

      // Buat tombol WhatsApp
      let whatsappButton = $('#qrisWhatsappButton');

      if (!whatsappButton) {
        whatsappButton = document.createElement('a');
        whatsappButton.id = 'qrisWhatsappButton';
        whatsappButton.className = 'button button-primary';
        whatsappButton.textContent = 'Kirim Konfirmasi WhatsApp ↗';
        whatsappButton.target = '_blank';
        whatsappButton.rel = 'noopener';
        qrisPanel.appendChild(whatsappButton);
      }

      whatsappButton.href = qrisUrl;
      whatsappButton.classList.remove('hidden');

     
      // Nonaktifkan tombol submit agar tidak membuat pesanan ganda
      const submitButton = $('#checkoutForm button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Pesanan Berhasil Dibuat';
      }

      error.textContent = '';
      qrisPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });

      return;

    } catch (err) {
      console.error('Checkout QRIS error:', err);
      error.textContent =
        err.message || 'Terjadi kesalahan saat membuat pembayaran.';
      return;
    }
  }

  // PEMBAYARAN TUNAI MELALUI WHATSAPP
  const orderLines = checkoutItems.map(
    item => `• ${item.name} × ${item.qty}\n${getItemMessageBreakdown(item)}`
  ).join('\n');

  const message = [
    'Halo SweetChoco! Saya ingin memesan:',
    '',
    `Nama: ${name}`,
    `Nomor WhatsApp: ${phone}`,
    'Daftar Pesanan:',
    orderLines,
    '',
    `Subtotal Produk: ${rupiah(subtotal)}`,
    `Ongkir: ${fulfillment !== 'Diantar' ? 'Rp0 (ambil sendiri)' : (shippingFee === null ? 'Menunggu konfirmasi admin' : `${rupiah(shippingFee)} (${shipping.zone.name})`)}`,
    `Total Pesanan: ${rupiah(total)}`,
    `Kecamatan: ${fulfillment === 'Diantar' ? district : '-'}`,
    `Detail Alamat: ${fulfillment === 'Diantar' ? addressDetail : '-'}`,
    `Alamat Lengkap: ${fulfillment === 'Diantar' ? fullAddress : 'Ambil sendiri di lokasi SweetChoco, Tabahawa, Kel. Salahuddin'}`,
    `Metode Pesanan: ${fulfillment}`,
    'Metode Pembayaran: Bayar saat diterima',
    ...(fulfillment === 'Diantar' ? [
      `Waktu Pengantaran (WIT): ${
        deliveryTiming === 'now'
          ? 'Antar sekarang / secepatnya'
          : new Intl.DateTimeFormat('id-ID', {
              timeZone: WIT_TIME_ZONE,
              dateStyle: 'full',
              timeStyle: 'short'
            }).format(new Date(parseWitDateTime(deliveryDateTime)))
      }`
    ] : []),
    `Catatan: ${note || '-'}`,
    '',
    'Mohon konfirmasi pesanan saya. Terima kasih!'
  ].join('\n');

  const url = `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(message)}`;
  const opened = window.open(url, '_blank');

  if (opened) opened.opener = null;
  else window.location.href = url;

  showToast('WhatsApp terbuka. Periksa pesanan lalu tekan Kirim.');
}
  
  /* Admin demo — edits are saved in this browser only. */
 function renderAdminLogin() {
  adminLoggedIn = false;

  $('#adminContent').innerHTML = `
    <div class="admin-login">
      <img class="admin-mark" src="assets/brand-logo.webp" alt="SweetChoco">
      <span class="eyebrow">AREA KHUSUS PEMILIK</span>
      <h2 id="adminTitle">Admin <span>SweetChoco.</span></h2>
      <p>Masuk untuk mengelola produk, paket hemat, harga, dan stok.</p>

      <form id="adminLoginForm">
        <label class="form-field">
          <span>Email</span>
          <input id="adminEmail" type="email" autocomplete="username"
            placeholder="Email admin" required>
        </label>

        <label class="form-field">
          <span>Password</span>
          <input id="adminPassword" type="password"
            autocomplete="current-password" placeholder="Password" required>
        </label>

        <p class="form-error" id="adminLoginError"></p>
        <button class="button button-primary" type="submit">
          Masuk Dashboard <span>→</span>
        </button>
      </form>
    </div>`;

  $('#adminLoginForm').addEventListener('submit', async event => {
    event.preventDefault();

    const button = event.currentTarget.querySelector('button');
    const errorElement = $('#adminLoginError');

    button.disabled = true;
    errorElement.textContent = 'Memverifikasi login...';

    try {
      const response = await fetch(
        'https://sweetchoco-backend-2.vercel.app/api/admin/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: $('#adminEmail').value.trim(),
            password: $('#adminPassword').value
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Login gagal');
      }

      adminAccessToken = result.access_token;
      adminLoggedIn = true;
      renderAdminDashboard();

    } catch (error) {
      errorElement.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
}

  function renderAdminDashboard() {
    if (!adminLoggedIn) { renderAdminLogin(); return; }
    const totalProducts = products.length;
    const availableProducts = products.filter(product => product.available && product.stock > 0 && !product.soon).length;
    const totalStock = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
    $('#adminContent').innerHTML = `<div class="admin-dashboard-head"><div><span class="eyebrow">PENGELOLAAN TOKO</span><h2 id="adminTitle">Dashboard <span>Admin.</span></h2></div><button type="button" class="admin-logout" id="adminLogout">Keluar</button></div>
      <div class="admin-stat-grid"><div class="admin-stat"><small>TOTAL PRODUK</small><strong>${totalProducts}</strong></div><div class="admin-stat"><small>PRODUK AKTIF</small><strong>${availableProducts}</strong></div><div class="admin-stat"><small>TOTAL STOK</small><strong>${totalStock}</strong></div></div>
      <form class="admin-product-form" id="adminProductForm"><h3 id="adminFormTitle">Tambah produk baru</h3><div class="admin-fields">
        <label>Nama produk<input id="adminProductName" required maxlength="70" placeholder="Nama produk"></label>
        <label>Kategori<select id="adminProductCategory"><option value="pisang">Pisang Coklat</option><option value="minuman">Minuman</option><option value="bundling">Bundling / Paket Hemat</option></select></label>
        <label>Harga (Rupiah)<input id="adminProductPrice" required type="number" min="0" step="500" placeholder="12000"></label>
        <label>Stok tersedia<input id="adminProductStock" required type="number" min="0" step="1" placeholder="20"></label>
        <label class="full">Deskripsi<textarea id="adminProductDescription" rows="2" maxlength="180" placeholder="Deskripsi singkat produk"></textarea></label>
        <label>Label produk<input id="adminProductBadge" maxlength="28" placeholder="COMING SOON, BEST SELLER, NEW, PROMO, dll."></label>
        <label>Gambar produk<input id="adminProductImageFile" type="file" accept="image/*"><small style="font-size:8px;color:#a18b78;font-weight:500">Atau masukkan path gambar di bawah.</small></label>
        <label class="full">Path gambar / URL<input id="adminProductImage" placeholder="assets/foto-produk.webp"></label>
        <label class="full admin-check"><input id="adminProductAvailable" type="checkbox" checked> Produk tersedia untuk dipesan</label>
        <label class="full admin-check"><input id="adminProductSoon" type="checkbox"> Tandai Coming Soon (tidak bisa dipesan)</label>
      </div>
      <div class="bundle-builder hidden" id="bundleBuilder"><h4>Isi paket bundling</h4><p>Pilih produk yang menjadi isi paket, lalu tentukan jumlah tiap produk.</p><div id="bundleComponentRows"></div><div class="bundle-discount-fields"><label>Jenis potongan<select id="bundleDiscountType"><option value="percent">Persen (%)</option><option value="fixed">Nominal (Rp)</option></select></label><label>Nilai potongan<input id="bundleDiscountValue" type="number" min="0" step="500" value="0"></label></div><small id="bundleBasePrice" class="bundle-base-price">Pilih produk untuk menghitung harga normal paket.</small></div>
      <div class="admin-form-actions"><button class="button button-primary" type="submit" id="adminSaveButton">Simpan Produk</button><button class="admin-logout hidden" type="button" id="adminCancelEdit">Batal edit</button></div><p class="form-error" id="adminProductError"></p></form>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>PRODUK</th><th>HARGA</th><th>STOK</th><th>AKTIF</th><th>AKSI</th></tr></thead><tbody id="adminProductRows"></tbody></table></div>
      <section class="admin-options-panel"><h3>Atur variasi topping & level es</h3><p>Perubahan opsi ini langsung berlaku pada katalog.</p><div class="admin-option-columns"><div><h4>Variasi topping</h4><div id="adminToppingRows"></div><button type="button" class="table-action" id="addToppingOption">+ Tambah topping</button></div><div><h4>Level es</h4><div id="adminIceRows"></div><button type="button" class="table-action" id="addIceOption">+ Tambah level es</button></div></div><button type="button" class="button button-primary admin-options-save" id="saveShopOptions">Simpan pengaturan variasi</button></section>
      <section class="admin-options-panel admin-hours-panel"><h3>Jam operasional toko (WIT)</h3><p>Jam ini berlaku setiap hari dan dipakai untuk status toko, pop-up tutup, hitung mundur, serta pembatasan checkout dan WhatsApp.</p>
        <form id="shopHoursForm" class="zone-form"><div class="admin-fields"><label>Jam buka (WIT)<input id="shopOpenTime" type="time" required value="${safeText(shopHours.open)}"></label><label>Jam tutup (WIT)<input id="shopCloseTime" type="time" required value="${safeText(shopHours.close)}"></label></div><div class="admin-form-actions"><button class="button button-primary" type="submit">Simpan jam operasional</button></div><p class="form-error" id="shopHoursError"></p></form>
      </section>
      <section class="admin-options-panel admin-zone-panel"><h3>Atur ongkir per kecamatan</h3><p>Masukkan tarif pengantaran untuk setiap kecamatan. Kosongkan bila tarif belum ditentukan; pembeli akan melihat pemberitahuan bahwa ongkir menunggu konfirmasi admin.</p>
        <form id="districtFeeForm" class="zone-form"><div class="admin-fields">${DISTRICTS.map((district, index) => `<label>${safeText(district)} (Rupiah)<input id="districtFee${index}" type="number" min="0" step="500" inputmode="numeric" placeholder="Masukkan ongkir" value="${districtFees[district] === null || districtFees[district] === undefined ? '' : safeText(districtFees[district])}"></label>`).join('')}</div><div class="admin-form-actions"><button class="button button-primary" type="submit">Simpan tarif ongkir</button></div><p id="districtFeeError" class="form-error"></p></form>
      </section>
      <section class="admin-options-panel admin-hero-panel"><h3>Kelola foto slide halaman utama</h3><p>Foto akan berputar otomatis pada area gambar utama. Kamu dapat menambahkan sampai 8 foto dan menghapus foto yang tidak digunakan.</p>
        <label class="admin-upload-label">Tambah foto slide<input id="adminHeroImageFiles" type="file" accept="image/*" multiple><small>Format gambar umum, maksimal 8 MB per foto. Foto dioptimalkan otomatis.</small></label>
        <div id="adminHeroSlideList" class="admin-hero-slide-list"></div>
      </section>
      <section class="admin-options-panel admin-qris-panel"><h3>Pengaturan pembayaran QRIS</h3><p>Unggah gambar QRIS milik toko dan tentukan nama merchant yang ditampilkan saat checkout.</p>
        <form id="qrisSettingsForm" class="zone-form"><div class="admin-fields"><label>Nama merchant<input id="adminQrisMerchant" maxlength="70" value="${safeText(qrisSettings.merchantName)}" placeholder="SweetChoco"></label><label>Gambar QRIS<input id="adminQrisImageFile" type="file" accept="image/*"><small>PNG/JPG, maksimal 1,5 MB agar QR terbaca jelas.</small></label></div><div id="adminQrisPreview" class="admin-qris-preview"></div><div class="admin-form-actions"><button class="button button-primary" type="submit">Simpan pengaturan QRIS</button><button class="admin-logout" type="button" id="removeAdminQris">Hapus QRIS</button></div></form>
        <div class="admin-warning qris-warning">Catatan: gambar yang diunggah adalah QRIS statis. Total pesanan ditampilkan otomatis, tetapi pembeli harus memasukkan nominal itu secara manual pada aplikasi pembayaran. Nominal yang tertanam otomatis di dalam QR memerlukan integrasi QRIS dinamis dari penyedia pembayaran (API dan backend).</div>
      </section>
      <div class="admin-warning">Catatan: situs ini masih berjalan sebagai frontend statis tanpa backend. Pengaturan foto slide, QRIS, jam operasional, dan tarif ongkir disimpan di browser admin ini saja, belum otomatis tersinkron ke perangkat pelanggan lain. Untuk mengelola secara terpusat di semua perangkat, situs perlu dihubungkan ke database/backend bersama.</div>`;
    $('#adminLogout').addEventListener('click', () => {
  adminLoggedIn = false;
  adminAccessToken = null;
  adminEditingId = null;
  renderAdminLogin();
});
    $('#adminCancelEdit').addEventListener('click', resetAdminForm);
    $('#adminProductForm').addEventListener('submit', saveAdminProduct);
    $('#shopHoursForm').addEventListener('submit', saveShopHoursSettings);
    $('#districtFeeForm').addEventListener('submit', saveDistrictFeeSettings);
    $('#adminProductImageFile').addEventListener('change', handleAdminImageFile);
    $('#adminHeroImageFiles').addEventListener('change', handleAdminHeroFiles);
    $('#qrisSettingsForm').addEventListener('submit', saveAdminQrisSettings);
    $('#adminQrisImageFile').addEventListener('change', handleAdminQrisUpload);
    $('#removeAdminQris').addEventListener('click', removeAdminQrisImage);
    $('#adminProductCategory').addEventListener('change', () => syncBundleBuilder());
    $('#bundleDiscountType').addEventListener('change', updateBundlePricePreview);
    $('#bundleDiscountValue').addEventListener('input', updateBundlePricePreview);
    renderAdminOptionSettings();
    renderAdminHeroSlides();
    pendingQrisImage = qrisSettings.image;
    renderAdminQrisPreview();
    syncBundleBuilder();
   loadAdminProducts();
    $$('.admin-stat-grid, .admin-product-form, .admin-table-wrap, .admin-options-panel').forEach(item => item.classList.add('reveal'));
    observeRevealItems($('#adminContent'));
  }

async function saveShopHoursSettings(event) {
  event.preventDefault();

  const open = $('#shopOpenTime').value;
  const close = $('#shopCloseTime').value;

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(open) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(close) || open === close) {
    $('#shopHoursError').textContent = 'Masukkan jam buka dan tutup yang valid dan tidak boleh sama.';
    return;
  }

  shopHours = { open, close };

  const saved = await saveShopHours();

  if (!saved) return;

  updateShopClock();
  showToast('Jam operasional WIT berhasil diperbarui.');
}
  function saveDistrictFeeSettings(event) {
    event.preventDefault();
    const updated = {};
    for (const [index, district] of DISTRICTS.entries()) {
      const raw = $(`#districtFee${index}`).value.trim();
      if (!raw) { updated[district] = null; continue; }
      const fee = Number(raw);
      if (!Number.isFinite(fee) || fee < 0) {
        $('#districtFeeError').textContent = `Tarif untuk ${district} harus berupa angka nol atau lebih.`;
        $(`#districtFee${index}`).focus();
        return;
      }
      updated[district] = Math.floor(fee);
    }
    districtFees = updated;
    saveDistrictFees();
    if ($('#checkoutModal')?.classList.contains('open')) renderCheckoutReview();
    showToast('Tarif ongkir per kecamatan berhasil disimpan.');
  }

  async function loadAdminProducts() {
  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/products',
      {
        headers: {
          Authorization: `Bearer ${adminAccessToken}`
        },
        cache: 'no-store'
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal memuat produk admin');
    }

    products = result.products.map(row => {
      const old = [...seedProducts, ...bundleSeedProducts]
        .find(product => product.id === row.id) || {};

      return {
        ...old,
        id: row.id,
        name: row.name,
        price: Number(row.price),
        stock: Number(row.stock) || 0,
        description: row.description || '',
        image: row.image_url || old.image || '',
        available: row.is_active === true,
        category: old.category || 'minuman',
        soon: false
      };
    });

    renderAdminRows();
    renderProducts();
    renderCart();

  } catch (error) {
    console.error('ADMIN PRODUCT ERROR:', error);
    showToast(error.message);
  }
}
  function renderAdminRows() {
    const rows = $('#adminProductRows');
    if (!rows) return;
    rows.innerHTML = products.map(product => `<tr data-admin-row="${safeText(product.id)}"><td><strong>${safeText(product.name)}</strong><span>${product.category === 'pisang' ? 'Pisang Coklat' : (product.category === 'bundling' ? 'Bundling / Paket Hemat' : 'Minuman')}</span></td><td>${rupiah(product.price)}</td><td><input type="number" min="0" step="1" value="${Number(product.stock || 0)}" data-stock-input="${safeText(product.id)}" aria-label="Stok ${safeText(product.name)}"></td><td><input type="checkbox" class="status-toggle" data-status-input="${safeText(product.id)}" ${product.available ? 'checked' : ''} aria-label="Status ${safeText(product.name)}"></td><td><button class="table-action" type="button" data-edit-product="${safeText(product.id)}">Edit</button><button class="table-action delete" type="button" data-delete-product="${safeText(product.id)}">Hapus</button></td></tr>`).join('');
   $$('[data-stock-input]', rows).forEach(input => input.addEventListener('change', async () => {
  const product = getProduct(input.dataset.stockInput);
  if (!product) return;

  const newStock = Math.max(0, Math.floor(Number(input.value) || 0));
  input.disabled = true;

  try {
    const response = await fetch(
      `https://sweetchoco-backend-2.vercel.app/api/admin/products/${encodeURIComponent(product.id)}/stock`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify({ stock: newStock })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal memperbarui stok.');
    }

    await loadAdminProducts();
    renderCart();
    showToast('Stok produk berhasil diperbarui.');
  } catch (error) {
    console.error('UPDATE STOCK ERROR:', error);
    input.value = product.stock;
    showToast(error.message || 'Gagal memperbarui stok.');
  } finally {
    input.disabled = false;
  }
}));
   $$('[data-status-input]', rows).forEach(input => input.addEventListener('change', async () => {
  const product = getProduct(input.dataset.statusInput);
  if (!product) return;

  input.disabled = true;

  try {
    const response = await fetch(
      `https://sweetchoco-backend-2.vercel.app/api/admin/products/${encodeURIComponent(product.id)}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify({
          is_active: input.checked
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal memperbarui status.');
    }

    await loadAdminProducts();
    showToast('Status ketersediaan diperbarui.');
  } catch (err) {
    input.checked = !input.checked;
    showToast(err.message || 'Gagal memperbarui status.');
  } finally {
    input.disabled = false;
  }
}));
    $$('[data-edit-product]', rows).forEach(button => button.addEventListener('click', () => editAdminProduct(button.dataset.editProduct)));
    $$('[data-delete-product]', rows).forEach(button => button.addEventListener('click', () => deleteAdminProduct(button.dataset.deleteProduct)));
  }

  function resetAdminForm() {
    const form = $('#adminProductForm');
    if (form) form.reset();
    adminEditingId = null; pendingAdminImage = '';
    if ($('#adminFormTitle')) $('#adminFormTitle').textContent = 'Tambah produk baru';
    if ($('#adminSaveButton')) $('#adminSaveButton').textContent = 'Simpan Produk';
    if ($('#adminCancelEdit')) $('#adminCancelEdit').classList.add('hidden');
    if ($('#adminProductAvailable')) $('#adminProductAvailable').checked = true;
    if ($('#adminProductSoon')) $('#adminProductSoon').checked = false;
    if ($('#bundleDiscountValue')) $('#bundleDiscountValue').value = 0;
    if ($('#adminProductError')) $('#adminProductError').textContent = '';
  }
  function editAdminProduct(id) {
    const product = getProduct(id); if (!product) return;
    adminEditingId = id;
    $('#adminProductName').value = product.name;
    $('#adminProductCategory').value = product.category;
    $('#adminProductPrice').value = product.price;
    $('#adminProductStock').value = product.stock;
    $('#adminProductDescription').value = product.description || '';
    $('#adminProductBadge').value = product.badge || '';
    $('#adminProductImage').value = product.image || '';
    $('#adminProductAvailable').checked = !!product.available;
    $('#adminProductSoon').checked = !!product.soon;
    $('#adminFormTitle').textContent = `Edit: ${product.name}`;
    $('#adminSaveButton').textContent = 'Simpan Perubahan';
    $('#adminCancelEdit').classList.remove('hidden');
    syncBundleBuilder(product);
    $('#adminProductForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
 async function deleteAdminProduct(id) {
  const product = getProduct(id);
  if (!product) return;

  if (!window.confirm(`Hapus produk "${product.name}" dari katalog?`)) return;

  try {
    const response = await fetch(
      `https://sweetchoco-backend-2.vercel.app/api/admin/products/${encodeURIComponent(id)}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${adminAccessToken}`
        }
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal menghapus produk.');
    }

    cart = cart.filter(item => item.productId !== id);
    saveCart();

    await loadAdminProducts();
    renderProducts();
    renderCart();

    showToast('Produk berhasil dihapus dari database.');
  } catch (error) {
    console.error('DELETE PRODUCT ERROR:', error);
    showToast(error.message || 'Gagal menghapus produk.');
  }
}
 async function handleAdminImageFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    $('#adminProductError').textContent = 'Format gambar harus JPG, PNG, atau WebP.';
    event.target.value = '';
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    $('#adminProductError').textContent = 'Ukuran gambar maksimal 5 MB.';
    event.target.value = '';
    return;
  }

  try {
    $('#adminProductError').textContent = 'Sedang mengunggah gambar...';

    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/products/upload-image',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: formData
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal mengunggah gambar.');
    }

    pendingAdminImage = result.image_url;
    $('#adminProductError').textContent = 'Gambar berhasil diunggah ke penyimpanan online.';
    event.target.value = '';

  } catch (error) {
    $('#adminProductError').textContent = error.message || 'Gagal mengunggah gambar.';
    event.target.value = '';
  }
}
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const image = new Image();
        image.onerror = reject;
        image.onload = () => {
          const scale = Math.min(1, 900 / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext('2d');
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/webp', 0.78));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  function getSelectedBundleItems() {
    return $$('[data-bundle-component]:checked', $('#bundleComponentRows')).map(input => ({
      productId: input.dataset.bundleComponent,
      qty: Math.max(1, Math.floor(Number($(`[data-bundle-qty="${input.dataset.bundleComponent}"]`, $('#bundleComponentRows'))?.value) || 1))
    }));
  }
  function syncBundleBuilder(product = null) {
    const isBundle = $('#adminProductCategory')?.value === 'bundling';
    $('#bundleBuilder')?.classList.toggle('hidden', !isBundle);
    if ($('#adminProductPrice')) { $('#adminProductPrice').readOnly = isBundle; $('#adminProductPrice').required = !isBundle; if (isBundle) $('#adminProductPrice').placeholder = 'Dihitung dari isi paket'; else $('#adminProductPrice').placeholder = '12000'; }
    if (!isBundle) return;
    const selected = new Map((product?.bundleItems || []).map(item => [item.productId, Number(item.qty) || 1]));
    const rows = products.filter(item => item.category !== 'bundling' && item.id !== adminEditingId && ((item.available && !item.soon && Number(item.stock) > 0) || selected.has(item.id)));
    $('#bundleComponentRows').innerHTML = rows.map(item => `<label class="bundle-component"><input type="checkbox" data-bundle-component="${safeText(item.id)}" ${selected.has(item.id) ? 'checked' : ''}><span><strong>${safeText(item.name)}</strong><small>${rupiah(item.price)} · Stok ${Number(item.stock || 0)}</small></span><input type="number" min="1" max="99" value="${selected.get(item.id) || 1}" data-bundle-qty="${safeText(item.id)}" aria-label="Jumlah ${safeText(item.name)}"></label>`).join('') || '<p class="bundle-empty">Tambahkan produk pisang/minuman terlebih dahulu.</p>';
    $('#bundleDiscountType').value = product?.discountType || 'percent';
    $('#bundleDiscountValue').value = Number(product?.discountValue || 0);
    $$('[data-bundle-component], [data-bundle-qty]', $('#bundleComponentRows')).forEach(input => input.addEventListener('change', updateBundlePricePreview));
    updateBundlePricePreview();
  }
  function updateBundlePricePreview() {
    if (!$('#bundleBasePrice')) return;
    const items = getSelectedBundleItems();
    const base = items.reduce((sum, entry) => sum + Number(getProduct(entry.productId)?.price || 0) * entry.qty, 0);
    const type = $('#bundleDiscountType')?.value || 'percent';
    const value = Math.max(0, Number($('#bundleDiscountValue')?.value || 0));
    const discount = type === 'percent' ? Math.min(base, Math.round(base * Math.min(value, 100) / 100)) : Math.min(base, value);
    const finalPrice = Math.max(0, base - discount);
    $('#bundleBasePrice').textContent = `Harga normal: ${rupiah(base)} · Potongan: ${rupiah(discount)} · Harga paket: ${rupiah(finalPrice)}`;
    if ($('#adminProductPrice')) $('#adminProductPrice').value = finalPrice;
  }
  function captureShopOptionDrafts() {
    const toppingRows = $('#adminToppingRows');
    const iceRows = $('#adminIceRows');
    if (!toppingRows || !iceRows) return;
    shopOptions = {
      toppings: $$('[data-option-topping-name]', toppingRows).map((input, index) => ({
        name: input.value.trim(),
        price: Math.max(0, Math.floor(Number($(`[data-option-topping-price="${index}"]`, toppingRows)?.value || 0)))
      })).filter(item => item.name),
      iceLevels: $$('[data-option-ice]', iceRows).map(input => input.value.trim()).filter(Boolean)
    };
  }
  function renderAdminOptionSettings() {
    const toppingRows = $('#adminToppingRows');
    const iceRows = $('#adminIceRows');
    if (!toppingRows || !iceRows) return;
    toppingRows.innerHTML = shopOptions.toppings.map((item, index) => `<div class="admin-option-row"><input data-option-topping-name="${index}" value="${safeText(item.name)}" placeholder="Nama topping"><input data-option-topping-price="${index}" type="number" min="0" step="500" value="${Number(item.price) || 0}" aria-label="Harga ${safeText(item.name)}"><button type="button" data-remove-topping="${index}" aria-label="Hapus topping">×</button></div>`).join('');
    iceRows.innerHTML = shopOptions.iceLevels.map((value, index) => `<div class="admin-option-row"><input data-option-ice="${index}" value="${safeText(value)}" placeholder="Nama level es"><button type="button" data-remove-ice="${index}" aria-label="Hapus level es">×</button></div>`).join('');
    $$('[data-remove-topping]', toppingRows).forEach(button => button.addEventListener('click', () => { captureShopOptionDrafts(); shopOptions.toppings.splice(Number(button.dataset.removeTopping), 1); renderAdminOptionSettings(); }));
    $$('[data-remove-ice]', iceRows).forEach(button => button.addEventListener('click', () => { captureShopOptionDrafts(); shopOptions.iceLevels.splice(Number(button.dataset.removeIce), 1); renderAdminOptionSettings(); }));
    $('#addToppingOption').onclick = () => { captureShopOptionDrafts(); shopOptions.toppings.push({ name: '', price: 0 }); renderAdminOptionSettings(); };
    $('#addIceOption').onclick = () => { captureShopOptionDrafts(); shopOptions.iceLevels.push(''); renderAdminOptionSettings(); };
    $('#saveShopOptions').onclick = saveShopOptions;
  }
  function saveShopOptions() {
    const toppings = $$('[data-option-topping-name]', $('#adminToppingRows')).map((input, index) => ({
      name: input.value.trim(), price: Math.max(0, Math.floor(Number($(`[data-option-topping-price="${index}"]`, $('#adminToppingRows'))?.value || 0)))
    })).filter(item => item.name);
    const iceLevels = $$('[data-option-ice]', $('#adminIceRows')).map(input => input.value.trim()).filter(Boolean);
    if (!iceLevels.length) { showToast('Minimal harus ada satu pilihan level es.'); return; }
    shopOptions = { toppings, iceLevels };
    saveStorage('sweetchoco_options_v1', shopOptions);
    showToast('Variasi topping dan level es berhasil disimpan.');
    if (selectedProduct && $('#productModal').classList.contains('open')) renderProductModal(selectedProduct);
  }
  async function saveAdminProduct(event) {
  event.preventDefault();

  const name = $('#adminProductName').value.trim();
  const category = $('#adminProductCategory').value;
  let price = Math.floor(Number($('#adminProductPrice').value));
  const stock = Math.floor(Number($('#adminProductStock').value));
  let description = $('#adminProductDescription').value.trim();
  const badge = $('#adminProductBadge').value.trim();
  const imagePath = $('#adminProductImage').value.trim();
  const available = $('#adminProductAvailable').checked;
  const soon = $('#adminProductSoon').checked;
  const error = $('#adminProductError');

  error.textContent = '';

  if (
    name.length < 2 ||
    !Number.isSafeInteger(price) ||
    price < 0 ||
    !Number.isSafeInteger(stock) ||
    stock < 0
  ) {
    error.textContent = 'Periksa nama, harga, dan stok produk.';
    return;
  }

  let bundleItems = [];
  let discountType = null;
  let discountValue = null;

  if (category === 'bundling') {
    bundleItems = getSelectedBundleItems();

    if (!bundleItems.length) {
      error.textContent = 'Pilih minimal satu produk untuk isi paket bundling.';
      return;
    }

    const basePrice = bundleItems.reduce(
      (sum, entry) =>
        sum + Number(getProduct(entry.productId)?.price || 0) * entry.qty,
      0
    );

    discountType = $('#bundleDiscountType').value;
    discountValue = Math.max(
      0,
      Number($('#bundleDiscountValue').value) || 0
    );

    if (discountType === 'percent') {
      discountValue = Math.min(100, discountValue);
    } else {
      discountValue = Math.min(basePrice, discountValue);
    }

    const discount = discountType === 'percent'
      ? Math.round(basePrice * discountValue / 100)
      : discountValue;

    price = Math.max(0, basePrice - discount);

    const summary = bundleItems.map(entry =>
      `${entry.qty} × ${getProduct(entry.productId)?.name || 'Produk'}`
    ).join(' + ');

    if (!description || description.startsWith('Paket hemat berisi ')) {
      description = `Paket hemat berisi ${summary}.`;
    }
  }

  const image = pendingAdminImage ||
    imagePath ||
    (adminEditingId
      ? getProduct(adminEditingId)?.image
      : (category === 'pisang' || category === 'bundling'
          ? 'assets/pisang-coklat.webp'
          : 'assets/lemon-tea.webp'));

  let id = adminEditingId;

  if (!id) {
    const baseId = name.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'produk';

    id = baseId;
    let suffix = 2;

    while (getProduct(id)) {
      id = `${baseId}-${suffix++}`;
    }
  }

  const button = event.submitter;
  if (button) button.disabled = true;

  try {
    const response = await fetch(
      'https://sweetchoco-backend-2.vercel.app/api/admin/products',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminAccessToken}`
        },
        body: JSON.stringify({
          id,
          name,
          price,
          stock,
          description,
          image_url: image || '',
          category,
          badge,
          is_active: available,
          is_coming_soon: soon,
          bundle_items: category === 'bundling' ? bundleItems : null,
          discount_type: discountType,
          discount_value: discountValue
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Gagal menyimpan produk.');
    }

    resetAdminForm();
    await loadAdminProducts();

    showToast('Produk berhasil disimpan ke database.');

  } catch (err) {
    console.error('SAVE ADMIN PRODUCT ERROR:', err);
    error.textContent = err.message || 'Gagal menyimpan produk.';
  } finally {
    if (button) button.disabled = false;
  }
}

  function setupNavigation() {
    $('#mobileMenuButton').addEventListener('click', () => {
      const nav = $('#mobileNav'); const open = nav.classList.toggle('open');
      $('#mobileMenuButton').setAttribute('aria-expanded', String(open));
      $('#mobileMenuButton').textContent = open ? '×' : '☰';
    });
    $$('#mobileNav a').forEach(link => link.addEventListener('click', () => { $('#mobileNav').classList.remove('open'); $('#mobileMenuButton').setAttribute('aria-expanded', 'false'); $('#mobileMenuButton').textContent = '☰'; }));
    $$('.nav-link').forEach(link => link.addEventListener('click', () => { $$('.nav-link').forEach(item => item.classList.toggle('active', item === link)); }));
    $('#cartOpen').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    $('#startShopping').addEventListener('click', () => { closeCart(); document.getElementById('produk').scrollIntoView({ behavior: 'smooth' }); });
    $('#checkoutOpen').addEventListener('click', () => openCheckout());
    $('#checkoutForm').addEventListener('submit', submitCheckout);
    $$('input[name="fulfillment"], input[name="deliveryTiming"]').forEach(input => input.addEventListener('change', syncAddressField));
    $('#customerAddress').addEventListener('input', renderCheckoutReview);
    $('#customerDistrict').addEventListener('change', renderCheckoutReview);
    $$('input[name="paymentMethod"]').forEach(input => input.addEventListener('change', renderCheckoutReview));
    $('#heroSlidePrev').addEventListener('click', () => setHeroSlide(heroSlideIndex - 1));
    $('#heroSlideNext').addEventListener('click', () => setHeroSlide(heroSlideIndex + 1));
    $('#heroSlideDots').addEventListener('click', event => { const dot = event.target.closest('[data-hero-dot]'); if (dot) setHeroSlide(Number(dot.dataset.heroDot)); });
    $$('[data-shop-contact], [data-shop-order]').forEach(link => link.addEventListener('click', event => {
      if (!ensureShopOpen()) event.preventDefault();
    }));
    syncAddressField();
   console.log('Tombol Admin ditemukan:', $('#adminOpen'));

$('#adminOpen').addEventListener('click', () => {
  console.log('Tombol Admin diklik');
  renderAdminLogin();
  openModal('adminModal');
});
}

  function setupInteractions() {
    $$('.category-tab').forEach(button => button.addEventListener('click', () => { activeCategory = button.dataset.category; renderProducts(); }));
    $$('[data-show-category]').forEach(link => link.addEventListener('click', () => {
      activeCategory = link.dataset.showCategory;
      searchTerm = '';
      $('#productSearch').value = '';
      renderProducts();
    }));
    $('#productSearch').addEventListener('input', event => { searchTerm = event.target.value.trim(); renderProducts(); });
    $('#productLabelFilter').addEventListener('change', event => { productLabelFilter = event.target.value; renderProducts(); });
    $('#productGrid').addEventListener('click', event => {
      const card = event.target.closest('[data-product-card]'); if (!card) return;
      const product = getProduct(card.dataset.productCard); if (product) renderProductModal(product);
    });
    $('#productGrid').addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('[data-product-card]'); if (!card) return;
      event.preventDefault(); const product = getProduct(card.dataset.productCard); if (product) renderProductModal(product);
    });
    $('#cartItems').addEventListener('change', event => {
      const selector = event.target.closest('[data-cart-select]');
      if (!selector) return;
      if (selector.checked) selectedCartKeys.add(selector.dataset.cartSelect);
      else selectedCartKeys.delete(selector.dataset.cartSelect);
      renderCart();
    });
    $('#cartItems').addEventListener('click', event => {
      const minus = event.target.closest('[data-cart-minus]');
      const plus = event.target.closest('[data-cart-plus]');
      const remove = event.target.closest('[data-cart-remove]');
      if (minus) updateCartItem(minus.dataset.cartMinus, -1);
      if (plus) updateCartItem(plus.dataset.cartPlus, 1);
      if (remove) removeCartItem(remove.dataset.cartRemove);
    });
    $$('[data-close]').forEach(button => button.addEventListener('click', () => closeModal(button.dataset.close)));
    $$('.modal-backdrop').forEach(backdrop => backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(backdrop.id); }));
    $('#cartBackdrop').addEventListener('click', event => { if (event.target === $('#cartBackdrop')) closeCart(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { ['productModal','checkoutModal','adminModal','cartBackdrop'].forEach(closeModal); } });
  }

  function observeRevealItems(root = document) {
    const revealItems = $$('.reveal', root);
    if (!revealObserver) { revealItems.forEach(item => item.classList.add('visible')); return; }
    revealItems.forEach(item => {
      if (item.dataset.revealObserved === '1') return;
      item.dataset.revealObserved = '1';
      revealObserver.observe(item);
    });
  }
  function revealVisibleFallback() {
    const cutoff = (window.innerHeight || document.documentElement.clientHeight) * 0.94;
    $$('.reveal:not(.visible)').forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top <= cutoff && rect.bottom >= -30) item.classList.add('visible');
    });
  }
  function setupReveal() {
    const animatedSelectors = '.section-heading, .catalog-toolbar, .product-card, .promo-card, .why-visual, .why-copy, .benefit-card, .contact-copy, .contact-item, .footer-main';
    $$(animatedSelectors).forEach(item => item.classList.add('reveal'));
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(item => item.classList.add('visible')); return; }
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.01, rootMargin: '140px 0px 140px 0px' });
    document.documentElement.classList.add('reveal-ready');
    observeRevealItems(document);
    // Safari/iOS fallback: reveal elements based on their viewport position as the page scrolls.
    window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    window.addEventListener('resize', revealVisibleFallback, { passive: true });
    requestAnimationFrame(revealVisibleFallback);
    setTimeout(revealVisibleFallback, 350);
  }

  function init() {
    $('#year').textContent = new Date().getFullYear();
   renderProducts();
renderCart();
setupNavigation();
setupInteractions();
setupReveal();

loadShopHours().then(() => {
  startShopClock();
});

loadHeroSlides().then(() => {
  startHeroSlider();
});
  loadQrisSettings().then(() => {
  renderCheckoutReview();
});

syncProductsFromServer();
    // A small keyboard shortcut makes search convenient on desktop.
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#productSearch').focus(); document.getElementById('produk').scrollIntoView({ behavior: 'smooth' }); }
    });
  }

  init();
})();
