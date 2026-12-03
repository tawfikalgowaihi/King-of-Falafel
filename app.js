// إخفاء شاشة الترحيب بسلاسة
function closeSplash() {
  const splash = document.getElementById("welcomeSplash");
  if (splash) splash.classList.add("hide");
}

const RESTAURANT_WHATSAPP = "967778363810";
const DEVELOPER_WHATSAPP = "967778363810";
const MIN_CHIPS_PRICE = 500;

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

let cart = [];
let currentCategory = "فلافل";
let orderType = "delivery";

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
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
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

function renderProducts() {
  const container = document.getElementById("products");
  const visible = products.filter(product => product.category === currentCategory);

  container.innerHTML = visible.map(product => {
    if (product.customPrice) {
      return `
        <article class="product">
          <div class="art">
            <span>${product.emoji}</span>
            <span class="tag">من 500 ريال</span>
          </div>
          <div class="info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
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

    return `
      <article class="product">
        <div class="art">
          <span>${product.emoji}</span>
          ${product.id === 2 ? '<span class="tag">الأكثر طلبًا</span>' : ""}
        </div>
        <div class="info">
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          <div class="product-bottom">
            <span class="price">${money(product.price)}</span>
            <button class="add-btn" type="button" onclick="addToCart(${product.id})">+ أضف</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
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

  const existing = cart.find(item => item.cartKey === "prod_" + id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      cartKey: "prod_" + id,
      quantity: 1
    });
  }

  renderCart();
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

  const cartKey = `custom_${id}_${enteredPrice}`;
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
      quantity: 1
    });
  }

  input.value = "";
  renderCart();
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
}

function removeFromCart(cartKey) {
  cart = cart.filter(product => product.cartKey !== cartKey);
  renderCart();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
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

// --- تفعيل القائمة المنسدلة المتحركة للمناطق ---
function initAreaDropdown() {
  const dropdown = document.getElementById("areaDropdown");
  const trigger = document.getElementById("areaTrigger");
  const triggerText = document.getElementById("areaTriggerText");
  const hiddenInput = document.getElementById("area");
  const searchInput = document.getElementById("areaSearchInput");
  const options = document.querySelectorAll("#areaOptionsList .custom-option");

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

document.getElementById("orderForm").addEventListener("submit", function (event) {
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

document.getElementById("whatsappFloat").addEventListener("click", function (event) {
  event.preventDefault();
  const devMessage = "السلام عليكم، أرغب في التواصل معكم بخصوص موقع ملك الفلافل.";
  const url = "https://wa.me/" + DEVELOPER_WHATSAPP + "?text=" + encodeURIComponent(devMessage);
  window.open(url, "_blank");
});

// تسجيل الـ Service Worker ليعمل التطبيق بدون إنترنت (Offline PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("Service Worker registered!", reg.scope))
      .catch(err => console.log("Service Worker registration failed:", err));
  });
}

initAreaDropdown();
initBankTransferCards();
renderProducts();
renderCart();
