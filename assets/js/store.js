const products = [
  {
    id: "striped-midi-dress",
    name: "Striped Midi Dress with Tie Detail",
    category: "Clothing",
    image: "photo-1525507119028-ed4c629a60a3",
    price: 58,
    oldPrice: 72,
    badge: "NEW",
    brand: "Ella Edit",
  },
  {
    id: "white-linen-blouse",
    name: "Women's White Linen Blouse",
    category: "Clothing",
    image: "photo-1487222477894-8943e31ef7b2",
    price: 42,
    oldPrice: 0,
    badge: "NEW",
    brand: "Everyday",
  },
  {
    id: "blue-check-shirt",
    name: "Blue Check Relaxed Cotton Shirt",
    category: "Clothing",
    image: "photo-1598554747436-c9293d6a588f",
    price: 49,
    oldPrice: 0,
    badge: "BESTSELLER",
    brand: "Ella Edit",
  },
  {
    id: "printed-crop-top",
    name: "Printed Cotton Crop Top",
    category: "Clothing",
    image: "photo-1503342217505-b0a15ec3261c",
    price: 32,
    oldPrice: 39,
    badge: "SALE",
    brand: "New Season",
  },
  {
    id: "soft-knit-cardigan",
    name: "Soft Knit Cardigan in Cream",
    category: "Clothing",
    image: "photo-1434389677669-e08b4cac3105",
    price: 64,
    oldPrice: 0,
    badge: "NEW",
    brand: "Everyday",
  },
  {
    id: "woven-crossbody-bag",
    name: "Woven Crossbody Summer Bag",
    category: "Accessories",
    image: "photo-1584917865442-de89df76afd3",
    price: 45,
    oldPrice: 55,
    badge: "SALE",
    brand: "Ella Accessories",
  },
  {
    id: "gold-hoop-earrings",
    name: "Everyday Gold Hoop Earrings",
    category: "Accessories",
    image: "photo-1535632066927-ab7c9ab60908",
    price: 24,
    oldPrice: 0,
    badge: "BESTSELLER",
    brand: "Ella Accessories",
  },
  {
    id: "classic-sunglasses",
    name: "Classic Tortoise Sunglasses",
    category: "Accessories",
    image: "photo-1511499767150-a48a237f0083",
    price: 29,
    oldPrice: 35,
    badge: "SALE",
    brand: "Ella Accessories",
  },
  {
    id: "weekend-tote",
    name: "The Weekend Canvas Tote",
    category: "Accessories",
    image: "photo-1544816155-12df9643f363",
    price: 36,
    oldPrice: 0,
    badge: "NEW",
    brand: "Ella Accessories",
  },
  {
    id: "summer-sandals",
    name: "Strappy Summer Sandals",
    category: "Accessories",
    image: "photo-1543163521-1bf539c55dd2",
    price: 54,
    oldPrice: 68,
    badge: "SALE",
    brand: "Ella Shoes",
  },
];

const imageUrl = (image, width = 720) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=82`;

const money = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("ella-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (item) =>
        item &&
        products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch (error) {
    console.error("Could not read the saved shopping bag.", error);
    return [];
  }
}

let cart = readCart();
let activeFilter = "All";
let searchTerm = "";
let toastTimeout;

function productCard(product) {
  const badge = product.badge
    ? `<span class="product-badge">${product.badge}</span>`
    : "";
  const price = product.oldPrice
    ? `<span class="sale-price">${money(product.price)}</span> <del>${money(product.oldPrice)}</del>`
    : money(product.price);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-photo">
        ${badge}
        <button class="wishlist-button" type="button" aria-label="Add ${product.name} to wishlist" aria-pressed="false">♡</button>
        <img src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy" />
        <button class="quick-add" type="button" data-add-to-cart="${product.id}">QUICK ADD</button>
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3>${product.name}</h3>
        <span class="product-rating" aria-label="Rated 5 out of 5 stars">★★★★★</span>
        <div class="product-price">${price}</div>
      </div>
    </article>`;
}

function renderProducts() {
  const matches = products.filter((product) => {
    const matchesCategory =
      activeFilter === "All" || product.category === activeFilter;
    const matchesSearch =
      !searchTerm ||
      `${product.name} ${product.category} ${product.brand}`
        .toLowerCase()
        .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  const newGrid = document.querySelector("#new-products");
  const featuredGrid = document.querySelector("#featured-grid");
  const emptyMessage =
    '<p class="no-products">No products match your search. Try another style.</p>';

  if (newGrid) newGrid.innerHTML = matches.length ? matches.map(productCard).join("") : emptyMessage;
  if (featuredGrid) {
    const featuredProducts = products.filter((product) => {
      const matchesCategory =
        activeFilter === "All" || product.category === activeFilter;
      const matchesSearch =
        !searchTerm ||
        `${product.name} ${product.category} ${product.brand}`
          .toLowerCase()
          .includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
    featuredGrid.innerHTML = featuredProducts.length
      ? featuredProducts.slice(0, 5).map(productCard).join("")
      : emptyMessage;
  }
}

function saveCart() {
  try {
    localStorage.setItem("ella-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag.", error);
    showToast("Your bag is available for this visit, but could not be saved.");
  }
}

function showToast(message) {
  const toast = document.querySelector(".toast-message");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = String(count);
  });
  const cartButton = document.querySelector(".cart-button");
  if (cartButton) {
    cartButton.setAttribute(
      "aria-label",
      `Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`
    );
  }

  const itemsContainer = document.querySelector(".cart-items");
  if (!itemsContainer) return;
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
  itemsContainer.innerHTML = cart
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.id);
      if (!product) return "";
      return `
        <article class="cart-item" data-cart-item="${product.id}">
          <img src="${imageUrl(product.image, 180)}" alt="" />
          <div>
            <h3>${product.name}</h3>
            <p>${product.brand}</p>
            <div class="quantity-control" aria-label="Quantity">
              <button type="button" data-quantity="-1" data-product="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-quantity="1" data-product="${product.id}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item" data-remove="${product.id}">Remove</button>
          </div>
          <span class="cart-item-price">${money(product.price * item.quantity)}</span>
        </article>`;
    })
    .join("");

  const empty = document.querySelector(".cart-empty");
  const footer = document.querySelector(".cart-drawer-footer");
  empty?.classList.toggle("is-visible", cart.length === 0);
  if (footer) footer.hidden = cart.length === 0;
  const subtotalElement = document.querySelector(".cart-subtotal");
  if (subtotalElement) subtotalElement.textContent = money(subtotal);
}

function setCartOpen(isOpen) {
  const drawer = document.querySelector(".cart-drawer");
  const overlay = document.querySelector(".cart-overlay");
  if (!drawer || !overlay) return;
  const wasOpen = drawer.classList.contains("is-open");
  if (wasOpen === isOpen) return;
  drawer.classList.toggle("is-open", isOpen);
  drawer.setAttribute("aria-hidden", String(!isOpen));
  overlay.hidden = !isOpen;
  document.body.classList.toggle("no-scroll", isOpen);
  if (isOpen) {
    document.querySelector(".cart-close")?.focus();
  } else {
    document.querySelector("[data-cart-open]")?.focus();
  }
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  renderCart();
  showToast(`${product.name} added to your bag.`);
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".primary-nav");
  menuToggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("is-open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Open menu");
    });
  });

  renderProducts();
  renderCart();

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "All";
      searchTerm = "";
      const search = document.querySelector("#store-search");
      if (search) search.value = "";
      document.querySelectorAll(".filter-chip").forEach((chip) => {
        const isActive = chip === button;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", String(isActive));
      });
      renderProducts();
    });
  });

  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.addEventListener("click", () => {
      activeFilter = link.dataset.categoryLink || "All";
      searchTerm = "";
      document.querySelectorAll(".filter-chip").forEach((chip) => {
        const isActive = chip.dataset.filter === activeFilter;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", String(isActive));
      });
      renderProducts();
    });
  });

  document.querySelector(".search-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    searchTerm = document.querySelector("#store-search")?.value.trim().toLowerCase() || "";
    activeFilter = "All";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const isActive = chip.dataset.filter === "All";
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
    document.querySelector("#new-arrivals")?.scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const addButton = target.closest("[data-add-to-cart]");
    if (addButton) {
      addToCart(addButton.dataset.addToCart);
      return;
    }

    const wishlist = target.closest(".wishlist-button");
    if (wishlist) {
      const isSaved = wishlist.getAttribute("aria-pressed") !== "true";
      wishlist.setAttribute("aria-pressed", String(isSaved));
      wishlist.classList.toggle("is-active", isSaved);
      wishlist.textContent = isSaved ? "♥" : "♡";
      wishlist.setAttribute(
        "aria-label",
        `${isSaved ? "Remove" : "Add"} ${wishlist.closest(".product-card")?.querySelector("h3")?.textContent || "item"} ${isSaved ? "from" : "to"} wishlist`
      );
      showToast(isSaved ? "Added to your wishlist." : "Removed from your wishlist.");
      return;
    }

    const quantityButton = target.closest("[data-quantity]");
    if (quantityButton) {
      const productId = quantityButton.dataset.product;
      const item = cart.find((entry) => entry.id === productId);
      if (item) {
        item.quantity += Number(quantityButton.dataset.quantity);
        cart = cart.filter((entry) => entry.quantity > 0);
        saveCart();
        renderCart();
      }
      return;
    }

    const removeButton = target.closest("[data-remove]");
    if (removeButton) {
      cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
      saveCart();
      renderCart();
      return;
    }

    if (target.closest("[data-cart-open]")) setCartOpen(true);
    if (target.closest("[data-cart-close]")) setCartOpen(false);
    if (target.closest("[data-cart-overlay]")) setCartOpen(false);
    if (target.closest(".checkout-button")) {
      showToast("Checkout is a demo only; connect a payment provider to place orders.");
    }
    if (target.closest(".account-button")) {
      showToast("Account sign-in is not connected in this storefront demo.");
    }
    if (target.closest(".currency-button")) {
      showToast("Prices are shown in US dollars.");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setCartOpen(false);
      nav?.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email")?.toString().trim();
    const message = form.querySelector(".form-message");
    if (!email || !message) return;
    message.textContent = `Thanks! The form is working, but sign-up isn't connected in this demo yet.`;
    form.reset();
  });
});
