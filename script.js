const laptops = [
  {id:"rog-g16",brand:"ASUS",model:"ROG Strix G16",category:"Gaming",price:489000,monthly:19017,down:146700,processor:"Core i7",processorFull:"Intel Core i7-13650HX",ram:"16GB",ssd:"1TB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 4060 8GB",display:"16″ QHD 165Hz",rating:"4.9",stock:"In stock",image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=82",badge:"GAMER'S PICK",featured:true},
  {id:"legion-5",brand:"Lenovo",model:"Legion 5 Pro",category:"Gaming",price:425000,monthly:16528,down:127500,processor:"Ryzen 7",processorFull:"AMD Ryzen 7 7745HX",ram:"16GB",ssd:"1TB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 4060 8GB",display:"16″ WQXGA 165Hz",rating:"4.8",stock:"In stock",image:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=82",badge:"TOP PERFORMER",featured:true},
  {id:"dell-precision",brand:"Dell",model:"Precision 3581",category:"Workstation",price:575000,monthly:22361,down:172500,processor:"Core i7",processorFull:"Intel Core i7-13700H",ram:"32GB",ssd:"1TB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX A1000 6GB",display:"15.6″ FHD",rating:"4.7",stock:"In stock",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=82",badge:"CREATOR READY",featured:true},
  {id:"hp-victus",brand:"HP",model:"Victus 16",category:"Gaming",price:319000,monthly:12406,down:95700,processor:"Ryzen 5",processorFull:"AMD Ryzen 5 8645HS",ram:"16GB",ssd:"512GB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 4050 6GB",display:"16.1″ FHD 144Hz",rating:"4.6",stock:"In stock",image:"https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=900&q=82",badge:"GREAT VALUE"},
  {id:"macbook-pro",brand:"Apple",model:"MacBook Pro 14″",category:"MacBook",price:699000,monthly:27183,down:209700,processor:"Apple M3",processorFull:"Apple M3 Pro chip",ram:"18GB",ssd:"512GB SSD",graphics:"Integrated",graphicsFull:"18-core GPU",display:"14.2″ Liquid Retina XDR",rating:"4.9",stock:"Low stock",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=82",badge:"PRO WORKFLOW"},
  {id:"thinkpad-e16",brand:"Lenovo",model:"ThinkPad E16 Gen 2",category:"Business",price:285000,monthly:11083,down:85500,processor:"Core i5",processorFull:"Intel Core Ultra 5 125U",ram:"16GB",ssd:"512GB SSD",graphics:"Integrated",graphicsFull:"Intel integrated graphics",display:"16″ WUXGA",rating:"4.7",stock:"In stock",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=82",badge:"WORK ESSENTIAL"},
  {id:"acer-nitro",brand:"Acer",model:"Nitro V 15",category:"Student",price:238000,monthly:9256,down:71400,processor:"Core i5",processorFull:"Intel Core i5-13420H",ram:"8GB",ssd:"512GB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 4050 6GB",display:"15.6″ FHD 144Hz",rating:"4.5",stock:"In stock",image:"https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=82",badge:"STUDENT FAVOURITE"},
  {id:"msi-katana",brand:"MSI",model:"Katana 15 B13V",category:"Gaming",price:398000,monthly:15478,down:119400,processor:"Core i7",processorFull:"Intel Core i7-13620H",ram:"16GB",ssd:"1TB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 4070 8GB",display:"15.6″ QHD 165Hz",rating:"4.8",stock:"Low stock",image:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=82",badge:"RTX POWER"},
  {id:"asus-vivobook",brand:"ASUS",model:"Vivobook S 16",category:"Student",price:329000,monthly:12794,down:98700,processor:"Ryzen 7",processorFull:"AMD Ryzen 7 8845HS",ram:"16GB",ssd:"1TB SSD",graphics:"AMD Radeon",graphicsFull:"AMD Radeon 780M",display:"16″ 3.2K OLED",rating:"4.6",stock:"In stock",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=82",badge:"OLED DISPLAY"},
  {id:"hp-zbook",brand:"HP",model:"ZBook Power G10",category:"Workstation",price:615000,monthly:23917,down:184500,processor:"Core i9",processorFull:"Intel Core i9-13900H",ram:"32GB",ssd:"1TB SSD",graphics:"NVIDIA RTX",graphicsFull:"RTX 2000 Ada 8GB",display:"15.6″ FHD",rating:"4.8",stock:"In stock",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=82",badge:"PRO WORKSTATION"}
];

const currency = amount => `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
const byId = id => document.getElementById(id);
let cart = loadSaved("paklaptop-cart", {});
let wishlist = new Set(loadSaved("paklaptop-wishlist", []));
let compared = new Set();
let toastTimer;

function loadSaved(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return saved ?? fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
}

function saveSaved(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    showToast("Changes couldn't be saved on this device.");
    console.warn(`Could not save ${key} to local storage.`, error);
  }
}

function laptopCard(laptop) {
  const liked = wishlist.has(laptop.id);
  const selected = compared.has(laptop.id);
  return `<article class="product-card" data-product-id="${laptop.id}">
    <div class="product-image-wrap"><img class="product-image" src="${laptop.image}" alt="${laptop.brand} ${laptop.model} laptop on installments in pakistan" loading="lazy"><span class="product-badge">${laptop.badge}</span>
      <div class="product-actions"><button class="product-action ${liked ? "active" : ""}" type="button" data-action="wishlist" aria-label="${liked ? "Remove from" : "Add to"} wishlist" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button><button class="product-action ${selected ? "active" : ""}" type="button" data-action="compare" aria-label="${selected ? "Remove from" : "Add to"} comparison" aria-pressed="${selected}">⇄</button></div>
    </div>
    <div class="product-body"><div class="product-brand">${laptop.brand} · ${laptop.category}</div><h3 class="product-title">${laptop.model}</h3>
      <div class="product-specs"><div class="spec-item"><span>⌘</span><span>${laptop.processorFull}</span></div><div class="spec-item"><span>▤</span><span>${laptop.ram} RAM · ${laptop.ssd}</span></div><div class="spec-item"><span>◈</span><span>${laptop.graphicsFull}</span></div><div class="spec-item"><span>▣</span><span>${laptop.display}</span></div></div>
      <div class="product-rating"><span class="rating-stars">★★★★★<span>${laptop.rating}</span></span><span class="stock ${laptop.stock === "Low stock" ? "low" : ""}">● ${laptop.stock}</span></div>
      <div class="product-price-row"><div class="product-price"><small>Full price</small><strong>${currency(laptop.price)}</strong></div><div class="monthly-price"><small>18-month example</small><strong>${currency(laptop.monthly)}/mo</strong></div></div><div class="down-payment">30% example down payment: ${currency(laptop.down)}</div>
      <div class="product-buttons"><button class="button button-primary" type="button" data-action="apply">Apply for Installment <span>↗</span></button><button class="button button-ghost" type="button" data-action="cart">Add to Cart <span>＋</span></button></div>
    </div></article>`;
}

function paintCatalog() {
  const term = `${byId("catalog-search").value} ${byId("header-search").value}`.trim().toLowerCase();
  const brand = byId("filter-brand").value;
  const category = byId("filter-category").value;
  const priceRange = byId("filter-price").value;
  const ram = byId("filter-ram").value;
  const processor = byId("filter-processor").value;
  const graphics = byId("filter-graphics").value;
  const filtered = laptops.filter(laptop => {
    const matchesText = !term || [laptop.brand,laptop.model,laptop.category,laptop.processorFull,laptop.ram,laptop.ssd,laptop.graphicsFull,laptop.display].join(" ").toLowerCase().includes(term);
    const matchesPrice = !priceRange || (() => { const [min,max] = priceRange.split("-").map(Number); return laptop.price >= min && laptop.price <= max; })();
    return matchesText && (!brand || laptop.brand === brand) && (!category || laptop.category === category) && matchesPrice && (!ram || laptop.ram === ram) && (!processor || laptop.processor === processor) && (!graphics || laptop.graphics === graphics);
  });
  const order = byId("sort-select").value;
  if(order === "low") filtered.sort((a,b) => a.price - b.price);
  if(order === "high") filtered.sort((a,b) => b.price - a.price);
  byId("catalog-grid").innerHTML = filtered.map(laptopCard).join("");
  byId("results-count").textContent = `Showing ${filtered.length} laptop${filtered.length === 1 ? "" : "s"}`;
  byId("empty-state").hidden = filtered.length !== 0;
  byId("catalog-grid").hidden = filtered.length === 0;
}

function paintFeatured() {
  byId("featured-grid").innerHTML = laptops.filter(laptop => laptop.featured).map(laptopCard).join("");
}

function updateCart() {
  const items = Object.entries(cart).filter(([,quantity]) => quantity > 0);
  const count = items.reduce((total,[,quantity]) => total + quantity,0);
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = count);
  byId("cart-empty").hidden = items.length > 0;
  byId("cart-footer").hidden = items.length === 0;
  byId("cart-items").innerHTML = items.map(([id,quantity]) => {
    const laptop = laptops.find(item => item.id === id);
    if(!laptop) return "";
    return `<div class="cart-line" data-cart-id="${id}"><img src="${laptop.image}" alt="" loading="lazy"><div><div class="cart-line-title">${laptop.brand} ${laptop.model}</div><div class="cart-line-price">${currency(laptop.price)} each</div><div class="quantity-control"><button type="button" data-quantity="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="1" aria-label="Increase quantity">+</button></div></div><button class="cart-remove" type="button" data-remove aria-label="Remove ${laptop.model}">×</button></div>`;
  }).join("");
  byId("cart-total").textContent = currency(items.reduce((total,[id,quantity]) => total + (laptops.find(laptop => laptop.id === id)?.price || 0) * quantity,0));
  saveSaved("paklaptop-cart",cart);
}

function updateCompareBar() {
  byId("compare-count").textContent = compared.size;
  byId("compare-bar").classList.toggle("visible",compared.size > 0);
}

function showToast(message) {
  byId("toast-message").textContent = message;
  byId("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => byId("toast").classList.remove("show"),2600);
}

function renderProducts() {
  paintFeatured();
  paintCatalog();
  updateCart();
  updateCompareBar();
}

function openCart() {
  byId("cart-drawer").classList.add("open");
  byId("cart-overlay").classList.add("open");
  byId("cart-drawer").setAttribute("aria-hidden","false");
  document.body.classList.add("drawer-open");
}

function closeCart() {
  byId("cart-drawer").classList.remove("open");
  byId("cart-overlay").classList.remove("open");
  byId("cart-drawer").setAttribute("aria-hidden","true");
  document.body.classList.remove("drawer-open");
}

function openApply(model = "", plan = "") {
  byId("apply-model").value = model;
  byId("apply-plan").value = plan ? `${plan} months` : "";
  byId("apply-form").hidden = false;
  byId("application-success").hidden = true;
  byId("apply-form").reset();
  byId("other-city-field").hidden = true;
  byId("other-city").required = false;
  byId("apply-model").value = model;
  byId("apply-plan").value = plan ? `${plan} months` : "";
  document.querySelectorAll(".field-error").forEach(error => error.textContent = "");
  byId("apply-modal").showModal();
}

function calculate() {
  const price = Math.max(0,Number(byId("calc-price").value) || 0);
  const downPercent = Number(byId("calc-down").value);
  const months = Number(byId("calc-months").value);
  const down = Math.round(price * downPercent / 100);
  const remaining = Math.max(0,price - down);
  byId("calc-monthly").innerHTML = `${currency(remaining / months)}<span>/month</span>`;
  byId("calc-down-total").textContent = currency(down);
  byId("calc-total").textContent = currency(price);
}

function clearFilters() {
  ["filter-brand","filter-category","filter-price","filter-ram","filter-processor","filter-graphics"].forEach(id => byId(id).value = "");
  byId("catalog-search").value = "";
  byId("header-search").value = "";
  byId("sort-select").value = "featured";
  paintCatalog();
}

function comparisonTable() {
  const picks = [...compared].map(id => laptops.find(laptop => laptop.id === id)).filter(Boolean);
  const rows = [
    ["Brand",laptop => laptop.brand],["Category",laptop => laptop.category],["Price",laptop => currency(laptop.price)],
    ["Processor",laptop => laptop.processorFull],["Memory",laptop => `${laptop.ram} · ${laptop.ssd}`],
    ["Graphics",laptop => laptop.graphicsFull],["Display",laptop => laptop.display],["Example monthly",laptop => `${currency(laptop.monthly)}/mo`]
  ];
  byId("compare-table").innerHTML = `<table class="compare-table"><thead><tr><td></td>${picks.map(laptop => `<th><img src="${laptop.image}" alt=""><span>${laptop.brand} ${laptop.model}</span><br><button type="button" data-uncompare="${laptop.id}">Remove ×</button></th>`).join("")}</tr></thead><tbody>${rows.map(([label,value]) => `<tr><td>${label}</td>${picks.map(laptop => `<td>${value(laptop)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

document.addEventListener("click",event => {
  const actionButton = event.target.closest("[data-action]");
  if(actionButton) {
    const card = actionButton.closest("[data-product-id]");
    const laptop = laptops.find(item => item.id === card?.dataset.productId);
    if(!laptop) return;
    if(actionButton.dataset.action === "cart") {
      cart[laptop.id] = (cart[laptop.id] || 0) + 1;
      updateCart();
      showToast(`${laptop.model} added to your cart.`);
    }
    if(actionButton.dataset.action === "wishlist") {
      wishlist.has(laptop.id) ? wishlist.delete(laptop.id) : wishlist.add(laptop.id);
      saveSaved("paklaptop-wishlist",[...wishlist]);
      renderProducts();
      showToast(wishlist.has(laptop.id) ? "Added to your wishlist." : "Removed from your wishlist.");
    }
    if(actionButton.dataset.action === "compare") {
      if(compared.has(laptop.id)) compared.delete(laptop.id);
      else if(compared.size >= 3) showToast("Compare up to 3 laptops at a time.");
      else compared.add(laptop.id);
      renderProducts();
    }
    if(actionButton.dataset.action === "apply") openApply(`${laptop.brand} ${laptop.model}`);
  }
  const categoryButton = event.target.closest("[data-category]");
  if(categoryButton) {
    byId("filter-category").value = categoryButton.dataset.category;
    paintCatalog();
    byId("laptops").scrollIntoView({behavior:"smooth"});
  }
  const applyButton = event.target.closest("[data-apply]");
  if(applyButton) openApply();
  if(event.target.closest(".cart-trigger")) openCart();
  if(event.target.closest("[data-close-cart]")) closeCart();
  if(event.target.id === "cart-overlay") closeCart();
  if(event.target.id === "clear-cart") {
    cart = {};
    updateCart();
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if(quantityButton) {
    const id = quantityButton.closest("[data-cart-id]").dataset.cartId;
    cart[id] = Math.max(0,(cart[id] || 0) + Number(quantityButton.dataset.quantity));
    if(!cart[id]) delete cart[id];
    updateCart();
  }
  const removeButton = event.target.closest("[data-remove]");
  if(removeButton) {
    delete cart[removeButton.closest("[data-cart-id]").dataset.cartId];
    updateCart();
  }
  if(event.target.id === "compare-open") {
    if(compared.size < 2) showToast("Choose at least 2 laptops to compare.");
    else { comparisonTable(); byId("compare-modal").showModal(); }
  }
  if(event.target.id === "compare-clear") {
    compared.clear();
    renderProducts();
  }
  const uncompare = event.target.closest("[data-uncompare]");
  if(uncompare) {
    compared.delete(uncompare.dataset.uncompare);
    if(compared.size < 2) byId("compare-modal").close();
    renderProducts();
  }
  if(event.target.closest("[data-close-modal]")) byId("apply-modal").close();
  if(event.target.closest("[data-close-compare]")) byId("compare-modal").close();
  const planButton = event.target.closest("[data-plan]");
  if(planButton) {
    byId("calc-months").value = planButton.dataset.plan;
    calculate();
    byId("calculator").scrollIntoView({behavior:"smooth"});
  }
});

["catalog-search","header-search"].forEach(id => byId(id).addEventListener("input",() => {
  if(id === "header-search") byId("catalog-search").value = "";
  else byId("header-search").value = "";
  paintCatalog();
}));
["filter-brand","filter-category","filter-price","filter-ram","filter-processor","filter-graphics","sort-select"].forEach(id => byId(id).addEventListener("change",paintCatalog));
["calc-price","calc-down","calc-months"].forEach(id => byId(id).addEventListener("input",calculate));
["calc-down","calc-months"].forEach(id => byId(id).addEventListener("change",calculate));
byId("clear-filters").addEventListener("click",clearFilters);
byId("empty-clear").addEventListener("click",clearFilters);
byId("mobile-filter-toggle").addEventListener("click",() => byId("laptops").querySelector(".filters").classList.toggle("mobile-open"));
document.querySelectorAll(".faq-item").forEach(item => item.addEventListener("toggle",() => {
  if(item.open) document.querySelectorAll(".faq-item").forEach(other => { if(other !== item) other.open = false; });
}));

const reviews = [
  {quote:"The clear breakdown made it much easier to understand what I could afford. I knew what questions to ask before I applied.",name:"Ayesha K.",role:"Design student · Lahore",initials:"AK"},
  {quote:"I was comparing specs for days. Having everything in one place made it simple to shortlist a machine that fits my work.",name:"Hamza R.",role:"Video editor · Karachi",initials:"HR"},
  {quote:"The installment estimator helped me set a realistic monthly budget before speaking with a provider. No surprises.",name:"Sana M.",role:"Software developer · Islamabad",initials:"SM"}
];
let reviewIndex = 0;
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  byId("review-quote").textContent = review.quote;
  byId("review-name").textContent = review.name;
  byId("review-role").textContent = review.role;
  byId("review-avatar").textContent = review.initials;
  byId("review-index").innerHTML = `0${reviewIndex + 1} <span>/ 03</span>`;
}
byId("review-prev").addEventListener("click",() => showReview(reviewIndex - 1));
byId("review-next").addEventListener("click",() => showReview(reviewIndex + 1));

byId("menu-toggle").addEventListener("click",() => {
  const menu = document.querySelector(".main-nav");
  const isOpen = menu.classList.toggle("open");
  byId("menu-toggle").setAttribute("aria-expanded",String(isOpen));
  byId("menu-toggle").setAttribute("aria-label",isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click",() => {
  document.querySelector(".main-nav").classList.remove("open");
  byId("menu-toggle").setAttribute("aria-expanded","false");
}));
document.addEventListener("keydown",event => {
  if(event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    byId("header-search").focus();
  }
  if(event.key === "Escape") closeCart();
});

byId("contact-form").addEventListener("submit",event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    `Salam PakLaptop Scheme, my name is ${String(data.get("name") || "").trim()}.`,
    `I need help with: ${data.get("topic")}.`,
    String(data.get("message") || "").trim()
  ].join("\n");
  window.open(`https://wa.me/923058205048?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  byId("contact-notice").textContent = "WhatsApp should open with your message. If it doesn’t, message 0305-8205048 directly.";
  byId("contact-form").reset();
});

byId("apply-city").addEventListener("change",event => {
  const isOther = event.target.value === "Other";
  byId("other-city-field").hidden = !isOther;
  byId("other-city").required = isOther;
});

byId("apply-form").addEventListener("submit",event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const digitsOnly = value => String(value || "").replace(/\D/g,"");
  const cnic = digitsOnly(data.get("cnic"));
  const phone = String(data.get("phone") || "").replace(/[\s()-]/g,"");
  const normalizedPhone = phone.startsWith("+92") ? `0${phone.slice(3)}` : phone;
  const city = String(data.get("city") || "");
  const otherCity = String(data.get("otherCity") || "").trim();
  const errors = {
    cnic: cnic.length === 13 ? "" : "Enter a 13-digit CNIC format.",
    phone: /^03\d{9}$/.test(normalizedPhone) ? "" : "Enter a valid Pakistani mobile number."
  };
  document.querySelectorAll(".field-error").forEach(element => element.textContent = errors[element.dataset.error] || "");
  const name = String(data.get("applicantName") || "").trim();
  const complete = name.length >= 2 && cnic.length === 13 && /^03\d{9}$/.test(normalizedPhone)
    && Boolean(city) && (city !== "Other" || otherCity.length >= 2) && String(data.get("model") || "").trim().length >= 2
    && Boolean(data.get("plan")) && form.querySelector(".modal-consent input").checked;
  if(!complete) {
    const invalidField = !name ? form.elements.namedItem("applicantName")
      : cnic.length !== 13 ? form.elements.namedItem("cnic")
      : !/^03\d{9}$/.test(normalizedPhone) ? form.elements.namedItem("phone")
      : !data.get("city") ? form.elements.namedItem("city")
      : city === "Other" && otherCity.length < 2 ? form.elements.namedItem("otherCity")
      : String(data.get("model") || "").trim().length < 2 ? form.elements.namedItem("model")
      : !data.get("plan") ? form.elements.namedItem("plan")
      : form.querySelector(".modal-consent input");
    invalidField?.focus();
    if(!name || !city || !data.get("model") || !data.get("plan") || (city === "Other" && otherCity.length < 2)) showToast("Please complete all required fields.");
    return;
  }
  const ref = `PLS-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
  byId("application-number").textContent = ref;
  form.hidden = true;
  byId("application-success").hidden = false;
});

byId("apply-form").querySelector('[name="cnic"]').addEventListener("input",event => {
  const digits = event.target.value.replace(/\D/g,"").slice(0,13);
  event.target.value = digits.length > 12 ? `${digits.slice(0,5)}-${digits.slice(5,12)}-${digits.slice(12)}` : digits.length > 5 ? `${digits.slice(0,5)}-${digits.slice(5)}` : digits;
});

renderProducts();
calculate();
