// Replace these demo details with the cafe's confirmed contact and listing links.
    const CONFIG = {
      name: "Cafe Alaska",
      address: "Hebatpur Road, Ahmedabad, Gujarat",
      phone: "",
      whatsapp: "",
      swiggy: "",
      zomato: "",
      dineout: "",
      instagram: "",
      hours: "Daily · 11:00 AM – 11:00 PM"
    };

    // Sample offers and prices are for the demo only. Confirm with the cafe before publishing.
    const SCHEMES = [
      { badge: "A little treat", title: "Coffee & a cool-down", text: "Pair any signature coffee with a dessert for your next cosy catch-up.", code: "ASK AT CAFE" },
      { badge: "The happy hour", title: "Golden-hour sips", text: "A little something special for slow afternoons and long conversations.", code: "ASK AT CAFE" },
      { badge: "Bring your people", title: "Good things, shared", text: "Make your next group hangout feel extra special at Cafe Alaska.", code: "ASK AT CAFE" }
    ];

    // Illustrative menu; update names and prices from the cafe's approved menu.
    const MENU = [
      { id: "alaska-cold-coffee", name: "Alaska Cold Coffee", description: "Slow-chilled coffee, creamy and extra cool.", category: "Coffee", price: 189 },
      { id: "caramel-latte", name: "Caramel Cloud Latte", description: "Espresso, steamed milk and a soft caramel finish.", category: "Coffee", price: 199 },
      { id: "hot-chocolate", name: "Midnight Hot Chocolate", description: "Rich cocoa for a little warmth on a cool day.", category: "Coffee", price: 179 },
      { id: "blueberry-cheesecake", name: "Blueberry Cheesecake", description: "Silky cheesecake with a bright berry ripple.", category: "Desserts", price: 229 },
      { id: "brownie-sundae", name: "Brownie Snowcap", description: "Warm chocolate brownie with a scoop of vanilla.", category: "Desserts", price: 249 },
      { id: "waffle", name: "Snowdrift Waffle", description: "Golden waffle, fresh fruit and a little sweetness.", category: "Desserts", price: 219 },
      { id: "alaska-sandwich", name: "Alaska Club Sandwich", description: "Toasted, stacked and made for sharing.", category: "Bites", price: 239 },
      { id: "loaded-fries", name: "Aurora Loaded Fries", description: "Crispy fries with a generous savoury topping.", category: "Bites", price: 189 },
      { id: "garlic-bread", name: "Cheesy Garlic Toast", description: "Golden edges, melty cheese, herby garlic.", category: "Bites", price: 169 }
    ];

const cart = new Map();
    const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3600);
    }

    function renderOffers() {
      document.getElementById("offers-grid").innerHTML = SCHEMES.map(offer => `
        <article class="offer-card">
          <span class="offer-badge">${offer.badge}</span>
          <h3>${offer.title}</h3>
          <p>${offer.text}</p>
          <span class="offer-code">Offer code <b>${offer.code}</b></span>
        </article>`).join("");
    }

    const categories = ["All", ...new Set(MENU.map(item => item.category))];
    function renderMenu(category = "All") {
      document.getElementById("menu-tabs").innerHTML = categories.map(item => `
        <button class="menu-tab${item === category ? " active" : ""}" type="button" role="tab" aria-selected="${item === category}" data-category="${item}">${item}</button>`).join("");
      const visible = category === "All" ? MENU : MENU.filter(item => item.category === category);
      document.getElementById("menu-list").innerHTML = visible.map(item => `
        <article class="menu-item">
          <div><h3>${item.name}</h3><p>${item.description}</p></div>
          <div class="menu-item-meta"><span class="price">${money.format(item.price)}</span><button class="add-btn" type="button" aria-label="Add ${item.name} to order" data-add="${item.id}">+</button></div>
        </article>`).join("");
    }

    function renderCart() {
      const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
      const total = [...cart.entries()].reduce((sum, [id, quantity]) => sum + MENU.find(item => item.id === id).price * quantity, 0);
      document.getElementById("cart-count").textContent = count;
      const body = document.getElementById("cart-body");
      if (!count) {
        body.innerHTML = '<p class="cart-empty">Your basket is taking a breather. Add a coffee, a dessert or both.</p>';
        return;
      }
      const lines = [...cart.entries()].map(([id, quantity]) => {
        const item = MENU.find(entry => entry.id === id);
        return `<div class="cart-line"><span>${item.name}</span><small>${money.format(item.price * quantity)}</small><span class="qty-control"><button class="qty-btn" type="button" aria-label="Remove one ${item.name}" data-change="${id}" data-delta="-1">−</button><span>${quantity}</span><button class="qty-btn" type="button" aria-label="Add one ${item.name}" data-change="${id}" data-delta="1">+</button></span></div>`;
      }).join("");
      body.innerHTML = `<div class="cart-lines">${lines}</div><div class="cart-total"><span>Total</span><span>${money.format(total)}</span></div><button class="btn" type="button" id="cart-order">Order on WhatsApp ↗</button>`;
    }

    function buildWhatsAppLink(message) {
      const number = (CONFIG.whatsapp || CONFIG.phone).replace(/\D/g, "");
      if (!number || number.length < 10) return null;
      return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    }

    function sendWhatsApp(message) {
      const link = buildWhatsAppLink(message);
      if (!link) {
        showToast("WhatsApp ordering is ready to connect. Add the cafe's confirmed number in CONFIG at the top of index.html.");
        return;
      }
      window.open(link, "_blank", "noopener,noreferrer");
    }

    function orderMessage() {
      const lines = [...cart.entries()].map(([id, quantity]) => {
        const item = MENU.find(entry => entry.id === id);
        return `${quantity} x ${item.name} — ${money.format(item.price * quantity)}`;
      });
      const total = [...cart.entries()].reduce((sum, [id, quantity]) => sum + MENU.find(item => item.id === id).price * quantity, 0);
      return `Hi ${CONFIG.name}! I'd like to order:\n${lines.join("\n")}\nTotal: ${money.format(total)}\n\nPlease confirm availability.`;
    }

    function applyConfig() {
      document.querySelectorAll("[data-config]").forEach(node => {
        const key = node.dataset.config;
        if (CONFIG[key]) node.textContent = CONFIG[key];
      });
      document.title = `${CONFIG.name} | Chill vibes, Ahmedabad`;
      document.getElementById("year").textContent = new Date().getFullYear();
      const dateInput = document.getElementById("visit-date");
      dateInput.min = new Date().toISOString().slice(0, 10);
    }

    document.addEventListener("click", event => {
      const addButton = event.target.closest("[data-add]");
      if (addButton) {
        const id = addButton.dataset.add;
        cart.set(id, (cart.get(id) || 0) + 1);
        renderCart();
        return;
      }
      const changeButton = event.target.closest("[data-change]");
      if (changeButton) {
        const id = changeButton.dataset.change;
        const quantity = (cart.get(id) || 0) + Number(changeButton.dataset.delta);
        if (quantity > 0) cart.set(id, quantity); else cart.delete(id);
        renderCart();
        return;
      }
      const tab = event.target.closest("[data-category]");
      if (tab) {
        renderMenu(tab.dataset.category);
        return;
      }
      if (event.target.closest("#cart-order")) {
        if (cart.size) sendWhatsApp(orderMessage());
        return;
      }
      const link = event.target.closest("[data-link]");
      if (link) {
        event.preventDefault();
        const key = link.dataset.link;
        const urls = {
          swiggy: CONFIG.swiggy,
          zomato: CONFIG.zomato,
          dineout: CONFIG.dineout,
          instagram: CONFIG.instagram,
          maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONFIG.name}, ${CONFIG.address}`)}`,
          phone: CONFIG.phone ? `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}` : ""
        };
        if (key === "whatsapp") {
          sendWhatsApp(`Hi ${CONFIG.name}! I'd like to place an order. Please share today's menu and availability.`);
        } else if (urls[key]) {
          window.open(urls[key], "_blank", "noopener,noreferrer");
        } else {
          const label = key === "dineout" ? "Dineout listing" : key === "phone" ? "cafe phone number" : `${key} link`;
          showToast(`Add the confirmed ${label} in CONFIG at the top of index.html to activate this button.`);
        }
      }
    });

    document.getElementById("reserve-form").addEventListener("submit", event => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const form = new FormData(event.currentTarget);
      const message = [
        `Hi ${CONFIG.name}! I'd like to request a table.`,
        `Name: ${form.get("name")}`,
        `Phone: ${form.get("phone")}`,
        `Date: ${form.get("date")}`,
        `Preferred time: ${form.get("time")}`,
        `Guests: ${form.get("guests")}`,
        form.get("note") ? `Note: ${form.get("note")}` : ""
      ].filter(Boolean).join("\n");
      sendWhatsApp(message);
    });

    const mobileMenu = document.querySelector(".mobile-menu");
    const navLinks = document.querySelector(".nav-links");
    mobileMenu.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenu.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
    navLinks.addEventListener("click", event => {
      if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        mobileMenu.setAttribute("aria-expanded", "false");
      }
    });

    applyConfig();
    renderOffers();
    renderMenu();
    renderCart();
