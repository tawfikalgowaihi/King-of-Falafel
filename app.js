// إخفاء شاشة الترحيب بسلاسة
function closeSplash() {
  const splash = document.getElementById("welcomeSplash");
  if (splash) splash.classList.add("hide");
}

const RESTAURANT_WHATSAPP = "967778363810";
const DEVELOPER_WHATSAPP = "967778363810";

const products = [
  { id: 1, name: "تشكن فرايز", price: 2000, category: "وجبات", emoji: "🍗", desc: "وجبة بطعم مميز" },
  { id: 2, name: "فلافل ملكي", price: 1000, category: "فلافل", emoji: "🧆", desc: "فلافل شهية ومقرمشة" },
  { id: 3, name: "فلافل عادي", price: 500, category: "فلافل", emoji: "🥙", desc: "وجبة فلافل لذيذة" },
  { id: 4, name: "زنجر ملكي", price: 1500, category: "وجبات", emoji: "🍔", desc: "زنجر بطعم غني" },
  { id: 5, name: "زنجر عادي", price: 1000, category: "وجبات", emoji: "🍔", desc: "وجبة زنجر لذيذة" },
  { id: 6, name: "شاورما صاروخ", price: 1000, category: "شاورما", emoji: "🌯", desc: "شاورما بحجم صاروخ" },
  { id: 7, name: "شاورما كبير صاروخ", price: 1500, category: "شاورما", emoji: "🌯", desc: "شاورما حجم كبير ومميز" },
  { id: 8, name: "شاورما عادي", price: 500, category: "شاورما", emoji: "🌮", desc: "شاورما شهية" },
  { id: 9, name: "طعمية", price: 300, category: "فلافل", emoji: "🧆", desc: "طعمية طازجة" },
  { id: 10, name: "عصير مشكل", price: 1000, category: "عصائر", emoji: "🍹", desc: "مزيج منعش من الفواكه" },
  { id: 11, name: "توت عصير", price: 800, category: "عصائر", emoji: "🧃", desc: "عصير توت منعش ولذيذ" },
  { id: 12, name: "سانكويك", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 13, name: "مانجو طبيعي", price: 500, category: "عصائر", emoji: "🥭", desc: "نكهة مانجو منعشة" },
  { id: 14, name: "عصير ليمون", price: 500, category: "عصائر", emoji: "🍋", desc: "عصير ليمون منعش" },
  { id: 15, name: "فينتو", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 16, name: "شبس حسب الطلب", price: null, customPrice: true, category: "أخرى", emoji: "🍟", desc: "اكتب السعر المطلوب بالريال وأضفه للسلة" }
];

const deliveryPrices = {
  "حورة": 500,
  "سدبة": 1500,
  "بدرة": 1500,
  "ديار الصريمان": 1500,
  "الحدبة": 1500,
  "عرض المخاشن": 1500,
  "الجويب": 1500,
  "الحوطة": 2000,
  "القفل": 2000,
  "لخماس": 2000,
  "فضح": 2000,
  "الخدود": 2000,
  "منطقة أبعد": 2500
};

let cart = [];
let currentCategory = "فلافل";
let orderType = "delivery";

function setOrderType(type) {
  orderType = type;
  const btnDelivery = document.getElementById("btnDelivery");
  const btnPickup = document.getElementById("btnPickup");
  const areaGroup = document.getElementById("areaGroup");
  const addressGroup = document.getElementById("addressGroup");

  if (type === "delivery") {
    btnDelivery.classList.add("active");
    btnPickup.classList.remove("active");
    areaGroup.style.display = "block";
    addressGroup.style.display = "block";
    document.getElementById("area").required = true;
    document.getElementById("address").required = true;
  } else {
    btnPickup.classList.add("active");
    btnDelivery.classList.remove("active");
    areaGroup.style.display = "none";
    addressGroup.style.display = "none";
    document.getElementById("area").required = false;
    document.getElementById("address").required = false;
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
            <span class="tag">حسب الطلب</span>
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
                  id="customPrice-${product.id}"
                  class="custom-price-input"
                  placeholder="السعر"
                  oninput="handleCustomPriceInput(this)"
                  aria-label="أدخل السعر المطلوب للشبس"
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

  if (!enteredPrice || enteredPrice <= 0) {
    showToast("يرجى كتابة السعر المطلوب بالأرقام أولاً.");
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

function getDeliveryFee() {
  if (orderType === "pickup") return 0;
  const area = document.getElementById("area").value;
  return deliveryPrices[area] || 0;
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
  const delivery = getDeliveryFee();

  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("deliveryFee").textContent = money(delivery);
  document.getElementById("total").textContent = money(subtotal + delivery);
}

function goToCart() {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("area").addEventListener("change", updateTotals);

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

  if (!name || !phone || !payment) {
    showToast("أكمل البيانات المطلوبة.");
    return;
  }

  if (orderType === "delivery" && (!area || !address)) {
    showToast("يرجى اختيار منطقة التوصيل وكتابة العنوان.");
    return;
  }

  const subtotal = getSubtotal();
  const delivery = getDeliveryFee();
  const total = subtotal + delivery;

  let message = "🍔 *طلب جديد - ملك الفلافل*\n\n";
  message += "📍 *نوع الطلب:* " + (orderType === "delivery" ? "🛵 توصيل للبيت" : "🏪 استلام من المحل") + "\n";
  message += "👤 الاسم: " + name + "\n";
  message += "📞 هاتف العميل: " + phone + "\n";

  if (orderType === "delivery") {
    message += "📍 المنطقة: " + area + "\n";
    message += "🏠 تفاصيل الموقع: " + address + "\n";
  }

  message += "💳 طريقة الدفع: " + payment + "\n\n";
  message += "🛒 *تفاصيل الطلب:*\n";

  cart.forEach(item => {
    message += "• " + item.name + " × " + item.quantity + " = " + money(item.price * item.quantity) + "\n";
  });

  message += "\nقيمة المنتجات: " + money(subtotal) + "\n";
  if (orderType === "delivery") {
    message += "رسوم التوصيل: " + money(delivery) + "\n";
  }
  message += "💰 *الإجمالي: " + money(total) + "*\n";

  if (notes) {
    message += "\n📝 ملاحظات: " + notes + "\n";
  }

  message += "\nالمطعم: ملك الفلافل - حورة";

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

renderProducts();
renderCart();
