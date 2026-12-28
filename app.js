// إخفاء شاشة الترحيب بسلاسة وضمان عدم إعاقة النقرات
function closeSplash() {
  const splash = document.getElementById("welcomeSplash");
  if (!splash || splash.dataset.closing === "1") return;
  splash.dataset.closing = "1";
  splash.classList.add("hide");
  splash.style.pointerEvents = "none";
  setTimeout(() => {
    splash.style.display = "none";
  }, 480);
}

function initSplashButton() {
  const splash = document.getElementById("welcomeSplash");
  const enterBtn = document.getElementById("enterSiteBtn");
  if (enterBtn) {
    enterBtn.addEventListener("click", closeSplash);
  }
  if (splash) {
    splash.addEventListener("click", (e) => {
      if (e.target === splash) closeSplash();
    });
  }
}

const RESTAURANT_WHATSAPP = "967778363810";
const DEVELOPER_WHATSAPP = "967778363810";
const MIN_CHIPS_PRICE = 500;

// قائمة الأصناف بنفس الأسماء والأسعار الأصلية
const products = [
  { id: 1, name: "تشكن فرايز", price: 2200, category: "وجبات", emoji: "🍗", desc: "وجبة بطعم مميز" },
  { id: 2, name: "فلافل ملكي", price: 1000, category: "فلافل", emoji: "🧆", desc: "فلافل شهية ومقرمشة" },
  { id: 3, name: "فلافل عادي", price: 500, category: "فلافل", emoji: "🥙", desc: "وجبة فلافل لذيذة" },
  { id: 4, name: "زنجر دبل", price: 1700, category: "وجبات", emoji: "🍔", desc: "زنجر دبل بطعم غني" },
  { id: 5, name: "زنجر", price: 1300, category: "وجبات", emoji: "🍔", desc: "وجبة زنجر لذيذة" },
  { id: 6, name: "شاورما صاروخ", price: 1000, category: "شاورما", emoji: "🌯", desc: "شاورما بحجم صاروخ" },
  { id: 7, name: "شاورما كبير صاروخ", price: 1500, category: "شاورما", emoji: "🌯", desc: "شاورما حجم كبير ومميز" },
  { id: 8, name: "شاورما عادي", price: 500, category: "شاورما", emoji: "🌮", desc: "شاورما شهية" },
  { id: 17, name: "شاورما صحن", price: 2300, category: "شاورما", emoji: "🍽️", desc: "صحن شاورما متكامل وشهي" },
  { id: 18, name: "شاورما نص صحن", price: 1200, category: "شاورما", emoji: "🥙", desc: "نص صحن شاورما لذيذ" },
  { id: 9, name: "طعمية", price: 300, category: "فلافل", emoji: "🧆", desc: "طعمية طازجة" },
  { id: 10, name: "عصير مشكل", price: 1000, category: "عصائر", emoji: "🍹", desc: "مزيج منعش من الفواكه" },
  { id: 11, name: "توت عصير", price: 800, category: "عصائر", emoji: "🧃", desc: "عصير توت منعش ولذيذ" },
  { id: 12, name: "سانكويك", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 13, name: "مانجو طبيعي", price: 500, category: "عصائر", emoji: "🥭", desc: "نكهة مانجو منعشة" },
  { id: 14, name: "عصير ليمون", price: 500, category: "عصائر", emoji: "🍋", desc: "عصير ليمون منعش" },
  { id: 15, name: "فينتو", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 16, name: "شبس حسب الطلب", price: null, customPrice: true, minPrice: MIN_CHIPS_PRICE, category: "أخرى", emoji: "🍟", desc: "أقل سعر 500 ريال — اكتب السعر المطلوب وأضفه للسلة" }
];

// علب المكونات والصوصات الست بمقياس: بدون / طرح شوي / طرح جَم
const sauceIngredients = [
  {
    id: "hot_sauce",
    name: "الشطة",
    shortName: "الشطة",
    color: "#ff453a",
    topColor: "#ff8078",
    glow: "rgba(255, 69, 58, 0.28)"
  },
  {
    id: "mayo",
    name: "المايونيز",
    shortName: "المايونيز",
    color: "#f5ebd0",
    topColor: "#fffdf5",
    glow: "rgba(245, 235, 208, 0.25)"
  },
  {
    id: "ketchup",
    name: "الكاتشب",
    shortName: "الكاتشب",
    color: "#e02424",
    topColor: "#ff6666",
    glow: "rgba(224, 36, 36, 0.28)"
  },
  {
    id: "yellow_mix",
    name: "الخليط الأصفر",
    shortName: "خليط أصفر",
    color: "#ffc247",
    topColor: "#ffe296",
    glow: "rgba(255, 194, 71, 0.32)"
  },
  {
    id: "green_mix",
    name: "الخليط الأخضر",
    shortName: "خليط أخضر",
    color: "#22c55e",
    topColor: "#6ee79c",
    glow: "rgba(34, 197, 94, 0.30)"
  },
  {
    id: "red_pepper",
    name: "الأحمر (بسباس أحمر)",
    shortName: "بسباس أحمر",
    color: "#b91c1c",
    topColor: "#ef4444",
    glow: "rgba(185, 28, 28, 0.32)"
  }
];

const SAUCE_LEVEL_ORDER = ["none", "light", "plenty"];
const SAUCE_LEVEL_LABELS = {
  none: "بدون",
  light: "طرح شوي",
  plenty: "طرح جَم"
};

// حالة المكونات المختارة لكل صنف قبل إضافته للسلة
const cardSaucesState = {};

let cart = [];
let currentCategory = "فلافل";
let orderType = "delivery";

function productSupportsSauces(product) {
  return product && product.category !== "عصائر";
}

function createEmptySauces() {
  return {
    hot_sauce: "none",
    mayo: "none",
    ketchup: "none",
    yellow_mix: "none",
    green_mix: "none",
    red_pepper: "none"
  };
}

function getCardSauces(productId) {
  if (!cardSaucesState[productId]) {
    cardSaucesState[productId] = createEmptySauces();
  }
  return cardSaucesState[productId];
}

function buildSauceSignature(saucesObj) {
  if (!saucesObj) return "plain";
  const parts = sauceIngredients
    .filter(s => saucesObj[s.id] && saucesObj[s.id] !== "none")
    .map(s => `${s.id}:${saucesObj[s.id]}`);
  return parts.length ? parts.join("|") : "plain";
}

function getActiveSaucesList(saucesObj) {
  if (!saucesObj) return [];
  return sauceIngredients
    .filter(s => saucesObj[s.id] && saucesObj[s.id] !== "none")
    .map(s => ({
      ...s,
      level: saucesObj[s.id],
      levelLabel: SAUCE_LEVEL_LABELS[saucesObj[s.id]]
    }));
}

function getProductCartKey(product, saucesObj) {
  const sig = productSupportsSauces(product) ? buildSauceSignature(saucesObj) : "plain";
  return `prod_${product.id}__${sig}`;
}

function getProductTotalInCart(productId) {
  return cart
    .filter(item => item.id === productId)
    .reduce((sum, item) => sum + item.quantity, 0);
}

function setOrderType(type) {
  orderType = type;
  const btnDelivery = document.getElementById("btnDelivery");
  const btnPickup = document.getElementById("btnPickup");
  const areaGroup = document.getElementById("areaGroup");
  const addressGroup = document.getElementById("addressGroup");
  const deliveryFeeText = document.getElementById("deliveryFeeText");

  if (type === "delivery") {
    btnDelivery.classList.add("active");
    btnPickup.classList.remove("active");
    areaGroup.style.display = "block";
    addressGroup.style.display = "block";
    document.getElementById("address").required = true;
    deliveryFeeText.textContent = "تُحدد عبر واتساب";
  } else {
    btnPickup.classList.add("active");
    btnDelivery.classList.remove("active");
    areaGroup.style.display = "none";
    addressGroup.style.display = "none";
    document.getElementById("address").required = false;
    deliveryFeeText.textContent = "استلام من المحل (0 ريال)";
  }
  updateTotals();
}

function money(amount) {
  return Number(amount).toLocaleString("en-US") + " ريال";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function bumpCartButton() {
  const btn = document.getElementById("cartTopBtn");
  if (!btn) return;
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

// تحويل الأرقام العربية/الفارسية إلى إنجليزية وتنظيف أي رموز غير رقمية
function normalizeDigits(value) {
  const arabicNums = "٠١٢٣٤٥٦٧٨٩";
  const persianNums = "۰۱۲۳۴۵۶۷۸۹";
  return String(value)
    .replace(/[٠-٩]/g, d => arabicNums.indexOf(d))
    .replace(/[۰-۹]/g, d => persianNums.indexOf(d))
    .replace(/[^0-9]/g, "");
}

function handleCustomPriceInput(input) {
  input.value = normalizeDigits(input.value);
}

// بناء علب المكونات المصغرة داخل بطاقة كل صنف
function renderCardSaucesHtml(productId) {
  const sauces = getCardSauces(productId);
  const cupsHtml = sauceIngredients.map(sauce => {
    const level = sauces[sauce.id] || "none";
    const levelLabel = SAUCE_LEVEL_LABELS[level];
    const clipId = `mClip-${productId}-${sauce.id}`;
    return `
      <button
        type="button"
        class="mini-cup-btn"
        id="miniCup-${productId}-${sauce.id}"
        data-level="${level}"
        style="--sauce-color: ${sauce.color}; --sauce-top: ${sauce.topColor}; --sauce-glow: ${sauce.glow};"
        onclick="cycleCardSauce(${productId}, '${sauce.id}')"
        aria-label="${sauce.name}: ${levelLabel}"
      >
        <span class="mini-cup-svg-box">
          <svg viewBox="0 0 24 28" width="16" height="20" aria-hidden="true">
            <defs>
              <clipPath id="${clipId}">
                <path d="M4 7 L20 7 L18 24 C17.8 25.2 16.8 26 15.6 26 L8.4 26 C7.2 26 6.2 25.2 6 24 Z" />
              </clipPath>
            </defs>
            <path d="M3.5 6.5 L20.5 6.5 L18.2 24.2 C18 25.5 16.9 26.5 15.6 26.5 L8.4 26.5 C7.1 26.5 6 25.5 5.8 24.2 Z"
                  fill="#121610" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" />
            <g clip-path="url(#${clipId})">
              <rect class="mini-cup-fill" x="2" y="7" width="20" height="21" fill="${sauce.color}" />
            </g>
            <ellipse class="mini-cup-lid" cx="12" cy="4.5" rx="9" ry="1.8"
                     fill="#2a3126" stroke="#ffc247" stroke-opacity="0.65" stroke-width="1" />
          </svg>
        </span>
        <span class="mini-cup-meta">
          <span class="mini-cup-name">${sauce.shortName}</span>
          <span class="mini-cup-level">${levelLabel}</span>
        </span>
        <span class="mini-cup-bars" aria-hidden="true"><i></i><i></i></span>
      </button>
    `;
  }).join("");

  return `
    <div class="card-sauces-wrap">
      <div class="card-sauces-head">
        <span class="card-sauces-label">🥫 علب المكونات <small>(اضغط لتغيير الكمية)</small></span>
        <div class="card-sauces-mini-actions">
          <button type="button" class="mini-preset-btn" onclick="applyCardSaucePreset(${productId}, 'royal')">✨ خلطة</button>
          <button type="button" class="mini-preset-btn reset" onclick="applyCardSaucePreset(${productId}, 'none')" aria-label="تصفير المكونات">🔄</button>
        </div>
      </div>
      <div class="card-sauces-grid">${cupsHtml}</div>
    </div>
  `;
}

function syncMiniCupDom(productId, sauceId) {
  const btn = document.getElementById(`miniCup-${productId}-${sauceId}`);
  if (!btn) return;
  const sauces = getCardSauces(productId);
  const level = sauces[sauceId] || "none";
  const sauce = sauceIngredients.find(s => s.id === sauceId);
  const label = SAUCE_LEVEL_LABELS[level];

  btn.setAttribute("data-level", level);
  if (sauce) {
    btn.setAttribute("aria-label", `${sauce.name}: ${label}`);
  }
  const levelEl = btn.querySelector(".mini-cup-level");
  if (levelEl) levelEl.textContent = label;
}

function syncCardActionArea(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || product.customPrice) return;
  const actionWrap = document.getElementById(`cardAction-${productId}`);
  if (!actionWrap) return;

  const sauces = getCardSauces(productId);
  const cartKey = getProductCartKey(product, sauces);
  const inCartItem = cart.find(item => item.cartKey === cartKey);
  const qty = inCartItem ? inCartItem.quantity : 0;

  actionWrap.innerHTML = qty > 0 ? `
    <div class="inline-qty-bar" aria-label="تعديل كمية ${product.name}">
      <button class="inline-qty-btn minus" type="button" onclick="changeQuantity('${cartKey}', -1)" aria-label="إنقاص">−</button>
      <span class="inline-qty-val">${qty}</span>
      <button class="inline-qty-btn" type="button" onclick="changeQuantity('${cartKey}', 1)" aria-label="زيادة">+</button>
    </div>
  ` : `
    <button class="add-btn" type="button" onclick="addToCart(${product.id})">+ أضف</button>
  `;
}

function cycleCardSauce(productId, sauceId) {
  const sauces = getCardSauces(productId);
  const current = sauces[sauceId] || "none";
  const nextIndex = (SAUCE_LEVEL_ORDER.indexOf(current) + 1) % SAUCE_LEVEL_ORDER.length;
  sauces[sauceId] = SAUCE_LEVEL_ORDER[nextIndex];
  syncMiniCupDom(productId, sauceId);
  syncCardActionArea(productId);
}

function applyCardSaucePreset(productId, preset) {
  const presets = {
    royal: { hot_sauce: "light", mayo: "light", ketchup: "light", yellow_mix: "plenty", green_mix: "plenty", red_pepper: "light" },
    none: createEmptySauces()
  };
  const chosen = presets[preset];
  if (!chosen) return;

  cardSaucesState[productId] = { ...chosen };
  sauceIngredients.forEach(s => syncMiniCupDom(productId, s.id));
  syncCardActionArea(productId);
}

function renderProducts() {
  const container = document.getElementById("products");
  const existingCustomInput = document.getElementById("customPrice-16");
  const preservedCustomVal = existingCustomInput ? existingCustomInput.value : "";

  const visible = products.filter(product => product.category === currentCategory);

  container.innerHTML = visible.map(product => {
    const totalInCart = getProductTotalInCart(product.id);
    const saucesBlock = productSupportsSauces(product) ? renderCardSaucesHtml(product.id) : "";

    if (product.customPrice) {
      return `
        <article class="product ${totalInCart > 0 ? "in-cart" : ""}">
          <div class="art">
            <div class="art-orb-3d"><span>${product.emoji}</span></div>
            <span class="tag">من 500 ريال</span>
            ${totalInCart > 0 ? `<span class="in-cart-badge">في السلة: ${totalInCart}</span>` : ""}
          </div>
          <div class="info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            ${saucesBlock}
            <div class="custom-price-row">
              <div class="custom-price-input-wrap">
                <input
                  type="tel"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  min="${MIN_CHIPS_PRICE}"
                  id="customPrice-${product.id}"
                  class="custom-price-input"
                  placeholder="500+"
                  value="${preservedCustomVal}"
                  oninput="handleCustomPriceInput(this)"
                  aria-label="أدخل السعر المطلوب للشبس (أقل سعر 500 ريال)"
                >
                <span class="currency-suffix">ريال</span>
              </div>
              <button class="add-btn" type="button" onclick="addCustomPriceToCart(${product.id})">+ أضف</button>
            </div>
          </div>
        </article>
      `;
    }

    const activeDraftSauces = getCardSauces(product.id);
    const cartKey = getProductCartKey(product, activeDraftSauces);
    const matchedItem = cart.find(item => item.cartKey === cartKey);
    const matchedQty = matchedItem ? matchedItem.quantity : 0;

    return `
      <article class="product ${totalInCart > 0 ? "in-cart" : ""}">
        <div class="art">
          <div class="art-orb-3d"><span>${product.emoji}</span></div>
          ${product.id === 2 ? '<span class="tag">الأكثر طلبًا</span>' : ""}
          ${totalInCart > 0 ? `<span class="in-cart-badge">في السلة: ${totalInCart}</span>` : ""}
        </div>
        <div class="info">
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          ${saucesBlock}
          <div class="product-bottom">
            <span class="price">${money(product.price)}</span>
            <div id="cardAction-${product.id}">
              ${matchedQty > 0 ? `
                <div class="inline-qty-bar" aria-label="تعديل كمية ${product.name}">
                  <button class="inline-qty-btn minus" type="button" onclick="changeQuantity('${cartKey}', -1)" aria-label="إنقاص">−</button>
                  <span class="inline-qty-val">${matchedQty}</span>
                  <button class="inline-qty-btn" type="button" onclick="changeQuantity('${cartKey}', 1)" aria-label="زيادة">+</button>
                </div>
              ` : `
                <button class="add-btn" type="button" onclick="addToCart(${product.id})">+ أضف</button>
              `}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  attach3DTiltToCards();
}

function filterProducts(category, button) {
  currentCategory = category;
  document.querySelectorAll(".category-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  button.classList.add("active");
  renderProducts();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product || product.price === null) return;

  const saucesSnapshot = productSupportsSauces(product)
    ? { ...getCardSauces(id) }
    : createEmptySauces();
  const cartKey = getProductCartKey(product, saucesSnapshot);

  const existing = cart.find(item => item.cartKey === cartKey);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      cartKey: cartKey,
      sauces: saucesSnapshot,
      quantity: 1
    });
  }

  renderCart();
  renderProducts();
  bumpCartButton();
  showToast("تمت إضافة " + product.name + " إلى السلة");
}

function addCustomPriceToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const input = document.getElementById("customPrice-" + id);
  const cleanValue = normalizeDigits(input ? input.value : "");
  const enteredPrice = parseInt(cleanValue, 10);

  if (!enteredPrice || enteredPrice < MIN_CHIPS_PRICE) {
    showToast(`أقل سعر للشبس ${MIN_CHIPS_PRICE} ريال. يرجى كتابة سعر يبدأ من 500 ريال.`);
    if (input) input.focus();
    return;
  }

  const saucesSnapshot = { ...getCardSauces(id) };
  const cartKey = `custom_${id}_${enteredPrice}__${buildSauceSignature(saucesSnapshot)}`;
  const existing = cart.find(item => item.cartKey === cartKey);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      cartKey: cartKey,
      name: `شبس (بقيمة ${Number(enteredPrice).toLocaleString("en-US")} ريال)`,
      price: enteredPrice,
      emoji: product.emoji,
      sauces: saucesSnapshot,
      quantity: 1
    });
  }

  input.value = "";
  renderCart();
  renderProducts();
  bumpCartButton();
  showToast(`تمت إضافة شبس بقيمة ${money(enteredPrice)} إلى السلة`);
}

function changeQuantity(cartKey, change) {
  const item = cart.find(product => product.cartKey === cartKey);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.cartKey !== cartKey);
  }
  renderCart();
  renderProducts();
}

function removeFromCart(cartKey) {
  cart = cart.filter(product => product.cartKey !== cartKey);
  renderCart();
  renderProducts();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCartItemSaucesHtml(saucesObj) {
  const active = getActiveSaucesList(saucesObj);
  if (active.length === 0) return "";
  return `
    <div class="cart-item-sauces">
      ${active.map(s => `
        <span class="cart-sauce-pill">
          <span class="cart-sauce-dot" style="background: ${s.color};"></span>
          <span>${s.shortName}: ${s.levelLabel}</span>
        </span>
      `).join("")}
    </div>
  `;
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty">
        🛍️<br>سلتك فارغة حاليًا<br>
        اختر وجباتك من القائمة أولًا.
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <div class="item-name">${item.emoji} ${item.name}</div>
          <small>${money(item.price)} للواحد</small>
          <div class="quantity">
            <button type="button" onclick="changeQuantity('${item.cartKey}', -1)">−</button>
            <strong>${item.quantity}</strong>
            <button type="button" onclick="changeQuantity('${item.cartKey}', 1)">+</button>
          </div>
          ${renderCartItemSaucesHtml(item.sauces)}
          <button class="remove-btn" type="button" onclick="removeFromCart('${item.cartKey}')">حذف الصنف</button>
        </div>
        <strong class="price">
          ${money(item.price * item.quantity)}
        </strong>
      </div>
    `).join("");
  }

  updateTotals();
}

function updateTotals() {
  const subtotal = getSubtotal();
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("total").textContent = money(subtotal);
}

function goToCart() {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// --- تفعيل التفاعل ثلاثي الأبعاد بالماوس على الشاشات الكبيرة ---
function attachTiltHandler(el, maxDeg) {
  if (!el || el.dataset.tiltBound === "1") return;
  el.dataset.tiltBound = "1";

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = ((x - 0.5) * 2 * maxDeg).toFixed(2) + "deg";
    const rx = ((0.5 - y) * 2 * maxDeg).toFixed(2) + "deg";
    el.style.setProperty("--rx", rx);
    el.style.setProperty("--ry", ry);
    el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  });

  el.addEventListener("mouseleave", () => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}

function attach3DTiltToCards() {
  const canHover = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduceMotion) return;

  attachTiltHandler(document.getElementById("heroStage3d"), 4);
  document.querySelectorAll(".product").forEach(card => attachTiltHandler(card, 4));
}

// --- تفعيل القائمة المنسدلة المتحركة للمناطق ---
function initAreaDropdown() {
  const dropdown = document.getElementById("areaDropdown");
  const trigger = document.getElementById("areaTrigger");
  const triggerText = document.getElementById("areaTriggerText");
  const hiddenInput = document.getElementById("area");
  const searchInput = document.getElementById("areaSearchInput");
  const options = document.querySelectorAll("#areaOptionsList .custom-option");
  if (!dropdown || !trigger) return;

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("open");
    trigger.setAttribute("aria-expanded", isOpen);
    if (isOpen && searchInput) {
      searchInput.value = "";
      options.forEach(opt => opt.style.display = "flex");
      setTimeout(() => searchInput.focus(), 100);
    }
  });

  options.forEach(option => {
    option.addEventListener("click", () => {
      const value = option.getAttribute("data-value");
      hiddenInput.value = value;
      triggerText.textContent = "📍 " + value;
      triggerText.classList.remove("placeholder");

      options.forEach(opt => opt.classList.remove("selected"));
      option.classList.add("selected");

      dropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim();
      options.forEach(opt => {
        const text = opt.textContent;
        opt.style.display = text.includes(query) ? "flex" : "none";
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

// --- تفعيل بطاقات التحويل البنكي الذهبية ---
function initBankTransferCards() {
  const transferBox = document.querySelector(".bank-transfer-box");
  const toggleBtn = document.getElementById("bankToggleBtn");
  const bankCards = document.querySelectorAll(".bank-card");
  const paymentInput = document.getElementById("payment");
  if (!transferBox || !toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const collapsed = transferBox.classList.toggle("collapsed");
    toggleBtn.setAttribute("aria-expanded", !collapsed);
  });

  bankCards.forEach(card => {
    card.addEventListener("click", () => {
      bankCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      paymentInput.value = card.getAttribute("data-bank");
    });
  });
}

// --- نسخ رقم الحساب البنكي ---
function copyAccount(event, accountNumber, bankName) {
  event.stopPropagation();
  const card = event.target.closest(".bank-card");
  if (card) {
    document.querySelectorAll(".bank-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    document.getElementById("payment").value = card.getAttribute("data-bank");
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(accountNumber).then(() => {
      showToast(`تم نسخ حساب ${bankName}: ${accountNumber}`);
    }).catch(() => {
      fallbackCopy(accountNumber, bankName);
    });
  } else {
    fallbackCopy(accountNumber, bankName);
  }
}

function fallbackCopy(text, bankName) {
  const temp = document.createElement("input");
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
  showToast(`تم نسخ حساب ${bankName}: ${text}`);
}

const orderFormEl = document.getElementById("orderForm");
if (orderFormEl) {
  orderFormEl.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
      showToast("أضف وجبة واحدة على الأقل إلى السلة أولًا.");
      goToCart();
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const area = document.getElementById("area").value;
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;
    const notes = document.getElementById("notes").value.trim();

    if (!name || !phone) {
      showToast("يرجى إدخال الاسم ورقم الهاتف.");
      return;
    }

    if (orderType === "delivery" && (!area || !address)) {
      showToast("يرجى اختيار منطقة التوصيل وكتابة العنوان.");
      return;
    }

    if (!payment) {
      showToast("يرجى اختيار البنك للتحويل أولاً.");
      return;
    }

    const subtotal = getSubtotal();

    let message = "🍔 *طلب جديد - ملك الفلافل*\n\n";
    message += "📍 *نوع الطلب:* " + (orderType === "delivery" ? "🛵 توصيل للبيت" : "🏪 استلام من المحل") + "\n";
    message += "👤 الاسم: " + name + "\n";
    message += "📞 هاتف العميل: " + phone + "\n";

    if (orderType === "delivery") {
      message += "📍 المنطقة: " + area + "\n";
      message += "🏠 تفاصيل الموقع: " + address + "\n";
    }

    message += "🏦 *طريقة الدفع:* تحويل بنكي عبر " + payment + "\n\n";
    message += "🛒 *تفاصيل الطلب:*\n";

    cart.forEach(item => {
      message += "• " + item.name + " × " + item.quantity + " = " + money(item.price * item.quantity) + "\n";
      const activeSauces = getActiveSaucesList(item.sauces);
      if (activeSauces.length > 0) {
        const formatted = activeSauces.map(s => `${s.name} (${s.levelLabel})`).join("، ");
        message += "  🥫 المكونات: " + formatted + "\n";
      }
    });

    message += "\n💰 *إجمالي الطلبات:* " + money(subtotal) + "\n";
    if (orderType === "delivery") {
      message += "🛵 *رسوم التوصيل:* تُضاف حسب المنطقة عند التواصل\n";
    }

    if (notes) {
      message += "\n📝 ملاحظات: " + notes + "\n";
    }

    message += "\n📎 *(مرفق صورة سند الإيداع / الحوالة لتأكيد الطلب)*\n";
    message += "المطعم: ملك الفلافل - حورة";

    const url = "https://wa.me/" + RESTAURANT_WHATSAPP + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
  });
}

const whatsappFloatEl = document.getElementById("whatsappFloat");
if (whatsappFloatEl) {
  whatsappFloatEl.addEventListener("click", function (event) {
    event.preventDefault();
    const devMessage = "السلام عليكم، أرغب في التواصل معكم بخصوص موقع ملك الفلافل.";
    const url = "https://wa.me/" + DEVELOPER_WHATSAPP + "?text=" + encodeURIComponent(devMessage);
    window.open(url, "_blank");
  });
}

// --- تهيئة بانر إعلان خدمة حفر المجاري والبيارات ---
function initExcavationAd() {
  const mediaBox = document.getElementById("adMediaBox");
  const img = document.getElementById("adBannerImg");
  const waBtn = document.getElementById("adWhatsappBtn");
  const callBtn = document.getElementById("adCallBtn");

  if (mediaBox && img) {
    const rawSrc = (img.getAttribute("src") || "").trim();
    const isPlaceholder =
      !rawSrc ||
      rawSrc === "#" ||
      rawSrc.includes("الصق_رابط") ||
      rawSrc.includes("الصق الرابط");

    const showFallback = () => {
      mediaBox.classList.remove("has-image");
      img.style.display = "none";
    };

    const showImage = () => {
      if (img.naturalWidth > 0) {
        img.style.display = "block";
        mediaBox.classList.add("has-image");
      } else {
        showFallback();
      }
    };

    if (isPlaceholder) {
      showFallback();
    } else {
      img.addEventListener("load", showImage);
      img.addEventListener("error", showFallback);
      if (img.complete) {
        showImage();
      }
    }
  }

  const trackAdClick = (actionType) => {
    if (typeof gtag === "function") {
      gtag("event", "ad_click", {
        event_category: "excavation_ad",
        event_label: actionType
      });
    }
  };

  if (waBtn) {
    waBtn.addEventListener("click", () => trackAdClick("whatsapp"));
  }
  if (callBtn) {
    callBtn.addEventListener("click", () => trackAdClick("phone_call"));
  }
}

// تسجيل الـ Service Worker ليعمل التطبيق بدون إنترنت (Offline PWA)
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("Service Worker registered!", reg.scope))
      .catch(err => console.log("Service Worker registration failed:", err));
  });
}

initSplashButton();
initExcavationAd();
initAreaDropdown();
initBankTransferCards();
renderProducts();
renderCart();
