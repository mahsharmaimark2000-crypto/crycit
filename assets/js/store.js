const products = [
  {
    id: "striped-midi-dress",
    name: "Striped Midi Dress with Tie Detail",
    category: "Dresses",
    collection: "Summer Edit",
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
    collection: "Essentials",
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
    collection: "Summer Edit",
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
    collection: "Summer Edit",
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
    collection: "Essentials",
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
    collection: "Summer Edit",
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
    collection: "Essentials",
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
    collection: "Essentials",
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
    collection: "Summer Edit",
    image: "photo-1544816155-12df9643f363",
    price: 36,
    oldPrice: 0,
    badge: "NEW",
    brand: "Ella Accessories",
  },
  {
    id: "summer-sandals",
    name: "Strappy Summer Sandals",
    category: "Shoes",
    collection: "Summer Edit",
    image: "photo-1543163521-1bf539c55dd2",
    price: 54,
    oldPrice: 68,
    badge: "SALE",
    brand: "Ella Shoes",
  },
  {
    id: "rose-tint-lipstick",
    name: "Rose Tint Satin Lipstick",
    category: "Beauty",
    collection: "Beauty Edit",
    image: "photo-1586495777744-4413f21062fa",
    price: 22,
    oldPrice: 0,
    badge: "NEW",
    brand: "Ella Beauty",
  },
  {
    id: "soft-glow-palette",
    name: "Soft Glow Face Palette",
    category: "Beauty",
    collection: "Beauty Edit",
    image: "photo-1596462502278-27bfdc403348",
    price: 34,
    oldPrice: 40,
    badge: "SALE",
    brand: "Ella Beauty",
  },
  {
    id: "daily-skin-serum",
    name: "Daily Skin Glow Serum",
    category: "Beauty",
    collection: "Beauty Edit",
    image: "photo-1608248543803-ba4f8c70ae0b",
    price: 39,
    oldPrice: 0,
    badge: "BESTSELLER",
    brand: "Ella Beauty",
  },
];

const imageUrl = (image, width = 720) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=82`;

const money = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

document.addEventListener(
  "error",
  (event) => {
    if (event.target instanceof HTMLImageElement) {
      event.target.classList.add("image-unavailable");
    }
  },
  true
);

function readWishlist() {
  try {
    const stored = JSON.parse(localStorage.getItem("ella-wishlist") || "[]");
    return Array.isArray(stored)
      ? stored.filter((id) => products.some((product) => product.id === id))
      : [];
  } catch (error) {
    console.error("Could not read the saved wishlist.", error);
    return [];
  }
}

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
let wishlist = readWishlist();
let activeFilter = new URLSearchParams(window.location.search).get("category") || "All";
let searchTerm = new URLSearchParams(window.location.search).get("q")?.trim().toLowerCase() || "";
let toastTimeout;

function matchesCategory(product) {
  if (activeFilter === "All") return true;
  if (activeFilter === "Sale") return Boolean(product.oldPrice);
  if (activeFilter === "Collections") return product.collection === "Summer Edit";
  return product.category === activeFilter;
}

function productCard(product) {
  const badge = product.badge
    ? `<span class="product-badge">${product.badge}</span>`
    : "";
  const price = product.oldPrice
    ? `<span class="sale-price">${money(product.price)}</span> <del>${money(product.oldPrice)}</del>`
    : money(product.price);

  const isWishlisted = wishlist.includes(product.id);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-photo">
        ${badge}
        <button class="wishlist-button${isWishlisted ? " is-active" : ""}" type="button" data-wishlist-id="${product.id}" aria-label="${isWishlisted ? "Remove" : "Add"} ${product.name} ${isWishlisted ? "from" : "to"} wishlist" aria-pressed="${isWishlisted}">${isWishlisted ? "♥" : "♡"}</button>
        <a class="product-image-link" href="./product.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy" />
        </a>
        <button class="quick-add" type="button" data-add-to-cart="${product.id}">QUICK ADD</button>
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3><a class="product-title" href="./product.html?id=${product.id}">${product.name}</a></h3>
        <span class="product-rating" aria-label="Rated 5 out of 5 stars">★★★★★</span>
        <div class="product-price">${price}</div>
      </div>
    </article>`;
}

function renderProducts() {
  let matches = products.filter((product) => {
    const matchesSearch =
      !searchTerm ||
      `${product.name} ${product.category} ${product.brand}`
        .toLowerCase()
        .includes(searchTerm);
    return matchesCategory(product) && matchesSearch;
  });
  const newGrid = document.querySelector("#new-products");
  const featuredGrid = document.querySelector("#featured-grid");
  const collectionGrid = document.querySelector("#collection-grid");
  const emptyMessage =
    '<p class="no-products">No products match your search. Try another style.</p>';

  if (newGrid) newGrid.innerHTML = matches.length ? matches.map(productCard).join("") : emptyMessage;
  if (featuredGrid) {
    featuredGrid.innerHTML = matches.length
      ? matches.slice(0, 5).map(productCard).join("")
      : emptyMessage;
  }
  if (collectionGrid) {
    const sort = document.querySelector("#collection-sort")?.value || "featured";
    matches = [...matches];
    if (sort === "price-low") matches.sort((a, b) => a.price - b.price);
    if (sort === "price-high") matches.sort((a, b) => b.price - a.price);
    if (sort === "new") matches.sort((a, b) => Number(b.badge === "NEW") - Number(a.badge === "NEW"));
    if (sort === "sale") matches.sort((a, b) => Number(Boolean(b.oldPrice)) - Number(Boolean(a.oldPrice)));
    collectionGrid.innerHTML = matches.length
      ? matches.map(productCard).join("")
      : emptyMessage;
    const count = document.querySelector("#collection-count");
    if (count) count.textContent = `${matches.length} ${matches.length === 1 ? "style" : "styles"}`;
  }
}

function renderWishlist() {
  const count = wishlist.length;
  document.querySelectorAll(".wishlist-count").forEach((element) => {
    element.textContent = String(count);
  });
  const grid = document.querySelector("#wishlist-grid");
  if (!grid) return;
  const savedProducts = wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
  const emptyState = document.querySelector("#wishlist-empty");
  const countLabel = document.querySelector("#wishlist-count-label");
  if (emptyState) emptyState.hidden = savedProducts.length > 0;
  if (countLabel) {
    countLabel.textContent = `${savedProducts.length} ${savedProducts.length === 1 ? "saved item" : "saved items"}`;
  }
  grid.innerHTML = savedProducts.map(productCard).join("");
}

function renderProductDetail() {
  const container = document.querySelector("#product-detail");
  if (!container) return;
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = products.find((item) => item.id === productId);
  const breadcrumb = document.querySelector("#product-breadcrumb");
  const related = document.querySelector("#related-products");

  if (!product) {
    container.innerHTML = `
      <div class="product-not-found">
        <h1>We couldn’t find that style</h1>
        <p>Browse our collection to find your next favorite.</p>
        <a class="button button-black" href="./collection.html">SHOP ALL</a>
      </div>`;
    if (related) related.innerHTML = products.slice(0, 4).map(productCard).join("");
    return;
  }

  const isWishlisted = wishlist.includes(product.id);
  const productIndex = products.findIndex((item) => item.id === product.id);
  const colorImages = {
    cream: product.image,
    blue: products[(productIndex + 1) % products.length].image,
    black: products[(productIndex + 2) % products.length].image,
  };
  const gallery = [...new Set([
    colorImages.cream,
    colorImages.blue,
    colorImages.black,
    ...products.filter((item) => item.id !== product.id).map((item) => item.image),
  ])].slice(0, 4);
  const price = product.oldPrice
    ? `<span class="sale-price">${money(product.price)}</span> <del>${money(product.oldPrice)}</del>`
    : money(product.price);
  const sizes = ["Clothing", "Dresses"].includes(product.category)
    ? `<div class="product-option">
        <div class="product-option-label"><span>Size</span><a href="#size-guide">Size guide</a></div>
        <div class="size-options" role="group" aria-label="Choose a size">
          ${["XS", "S", "M", "L", "XL"].map((size) => `<button class="size-option" type="button" data-size-option="${size}" aria-pressed="${size === "M"}">${size}</button>`).join("")}
        </div>
      </div>`
    : "";

  container.innerHTML = `
    <div class="product-gallery">
      <div class="product-gallery-main">
        <img src="${imageUrl(gallery[0], 1200)}" alt="${product.name}" data-active-image-index="0" />
        <button class="gallery-arrow gallery-prev" type="button" data-gallery-step="-1" aria-label="Previous product image">‹</button>
        <button class="gallery-arrow gallery-next" type="button" data-gallery-step="1" aria-label="Next product image">›</button>
        <span class="gallery-image-count">1 / ${gallery.length}</span>
      </div>
      <div class="product-thumbnails" role="group" aria-label="Product images">
        ${gallery.map((image, index) => `
          <button class="product-thumbnail${index === 0 ? " is-active" : ""}" type="button" data-gallery-image="${image}" data-gallery-index="${index}" aria-label="View product image ${index + 1}">
            <img src="${imageUrl(image, 240)}" alt="" loading="lazy" />
          </button>`).join("")}
      </div>
    </div>
    <section class="product-information">
      <span class="product-brand">${product.brand}</span>
      <h1>${product.name}</h1>
      <span class="product-rating" aria-label="Rated 5 out of 5 stars">★★★★★</span>
      <span class="review-count"> (24 reviews)</span>
      <div class="product-detail-price">${price}</div>
      <p class="product-description">A fresh take on an everyday favorite. Designed for easy styling, comfortable wear, and all the moments in between.</p>
      ${sizes}
      <div class="product-option">
        <div class="product-option-label"><span>Color</span><span class="selected-color-name">Cream</span></div>
        <div class="color-options" role="group" aria-label="Choose a color">
          <button class="color-option" type="button" data-color="cream" data-gallery-image="${colorImages.cream}" aria-label="Cream" aria-pressed="true"></button>
          <button class="color-option" type="button" data-color="blue" data-gallery-image="${colorImages.blue}" aria-label="Blue" aria-pressed="false"></button>
          <button class="color-option" type="button" data-color="black" data-gallery-image="${colorImages.black}" aria-label="Black" aria-pressed="false"></button>
        </div>
      </div>
      <div class="product-purchase-row">
        <div class="product-quantity">
          <button type="button" data-product-quantity="-1" aria-label="Decrease quantity">−</button>
          <input id="product-quantity" type="number" value="1" min="1" max="10" aria-label="Quantity" />
          <button type="button" data-product-quantity="1" aria-label="Increase quantity">+</button>
        </div>
        <button class="button button-black product-add-button" type="button" data-add-to-cart="${product.id}">ADD TO BAG</button>
      </div>
      <button class="wishlist-button product-wishlist${isWishlisted ? " is-active" : ""}" type="button" data-wishlist-id="${product.id}" aria-pressed="${isWishlisted}" aria-label="${isWishlisted ? "Remove from" : "Add to"} wishlist">${isWishlisted ? "♥ SAVED TO WISHLIST" : "♡ ADD TO WISHLIST"}</button>
      <div class="product-service-notes"><span><b>Free shipping</b>On orders over $99</span><span><b>Easy returns</b>30-day return window</span></div>
      <div class="product-accordion">
        <details open><summary>Product details</summary><p>${product.name}. A versatile ${product.category.toLowerCase()} piece from ${product.brand}, made to mix into your everyday wardrobe.</p></details>
        <details id="size-guide"><summary>Size &amp; fit</summary><p>Designed for a comfortable fit. Choose your usual size, or size up for a more relaxed feel.</p></details>
        <details><summary>Shipping &amp; returns</summary><p>Free shipping on orders over $99. Returns are accepted within 30 days of delivery.</p></details>
      </div>
    </section>`;

  if (breadcrumb) breadcrumb.textContent = product.name;
  document.title = `${product.name} - Ella`;
  if (related) {
    related.innerHTML = products
      .filter((item) => item.id !== product.id)
      .slice(0, 4)
      .map(productCard)
      .join("");
  }
}

function selectGalleryImage(index) {
  const thumbnails = [...document.querySelectorAll(".product-thumbnail")];
  if (!thumbnails.length) return;
  const activeIndex = (index + thumbnails.length) % thumbnails.length;
  const thumbnail = thumbnails[activeIndex];
  const mainImage = document.querySelector(".product-gallery-main img");
  if (!mainImage) return;
  mainImage.src = imageUrl(thumbnail.dataset.galleryImage, 1200);
  mainImage.classList.remove("image-unavailable");
  mainImage.dataset.activeImageIndex = String(activeIndex);
  thumbnails.forEach((button, buttonIndex) => {
    button.classList.toggle("is-active", buttonIndex === activeIndex);
  });
  const counter = document.querySelector(".gallery-image-count");
  if (counter) counter.textContent = `${activeIndex + 1} / ${thumbnails.length}`;
}

function selectGalleryImageBySource(image) {
  const thumbnail = [...document.querySelectorAll(".product-thumbnail")]
    .find((button) => button.dataset.galleryImage === image);
  if (thumbnail) selectGalleryImage(Number(thumbnail.dataset.galleryIndex));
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

async function loadStoreFooter() {
  const mount = document.querySelector("[data-store-footer]");
  if (!mount) return;

  const response = await fetch("../templates/store-footer.html");
  if (!response.ok) throw new Error("Could not load the Ella storefront footer.");
  mount.innerHTML = await response.text();
  mount.querySelectorAll("[data-store-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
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
      const itemKey = cartItemKey(item);
      const variant = [item.size && `Size: ${item.size}`, item.color && `Color: ${item.color[0].toUpperCase()}${item.color.slice(1)}`]
        .filter(Boolean)
        .join(" · ");
      return `
        <article class="cart-item" data-cart-item="${itemKey}">
          <img src="${imageUrl(product.image, 180)}" alt="" />
          <div>
            <h3>${product.name}</h3>
            <p>${variant || product.brand}</p>
            <div class="quantity-control" aria-label="Quantity">
              <button type="button" data-quantity="-1" data-cart-key="${itemKey}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-quantity="1" data-cart-key="${itemKey}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item" data-remove="${itemKey}">Remove</button>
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

function cartItemKey(item) {
  return `${item.id}|${item.size || ""}|${item.color || ""}`;
}

function saveWishlist() {
  try {
    localStorage.setItem("ella-wishlist", JSON.stringify(wishlist));
  } catch (error) {
    console.error("Could not save the wishlist.", error);
    showToast("Your wishlist could not be saved on this device.");
  }
}

function toggleWishlist(productId) {
  if (!products.some((product) => product.id === productId)) return;
  const isSaved = wishlist.includes(productId);
  wishlist = isSaved
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];
  saveWishlist();

  document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach((button) => {
    const saved = wishlist.includes(productId);
    button.setAttribute("aria-pressed", String(saved));
    button.classList.toggle("is-active", saved);
    button.textContent = button.classList.contains("product-wishlist")
      ? saved
        ? "♥ SAVED TO WISHLIST"
        : "♡ ADD TO WISHLIST"
      : saved
        ? "♥"
        : "♡";
    button.setAttribute(
      "aria-label",
      `${saved ? "Remove" : "Add"} ${products.find((product) => product.id === productId).name} ${saved ? "from" : "to"} wishlist`
    );
  });
  renderWishlist();
  showToast(isSaved ? "Removed from your wishlist." : "Added to your wishlist.");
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

function addToCart(productId, quantity = 1, options = {}) {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    showToast("That style is no longer available.");
    return;
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    showToast("Choose a quantity between 1 and 10.");
    return;
  }
  const variant = { id: productId, size: options.size || "", color: options.color || "" };
  const existing = cart.find((item) => cartItemKey(item) === cartItemKey(variant));
  if (existing) existing.quantity += quantity;
  else cart.push({ ...variant, quantity });
  saveCart();
  renderCart();
  showToast(`${product.name} added to your bag.`);
}

document.addEventListener("DOMContentLoaded", () => {
  loadStoreFooter().catch((error) => console.error(error));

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

  const categorySelect = document.querySelector("#collection-category");
  if (categorySelect) {
    const optionExists = [...categorySelect.options].some(
      (option) => option.value === activeFilter
    );
    if (!optionExists) activeFilter = "All";
    categorySelect.value = activeFilter;
  }
  const sortSelect = document.querySelector("#collection-sort");
  const requestedSort = new URLSearchParams(window.location.search).get("sort");
  if (sortSelect) {
    if ([...sortSelect.options].some((option) => option.value === requestedSort)) {
      sortSelect.value = requestedSort;
    }
  }
  const collectionHeading = document.querySelector("#collection-title");
  if (collectionHeading) {
    const title = activeFilter !== "All"
      ? activeFilter === "Collections"
        ? "Collections"
        : activeFilter
      : requestedSort === "new"
        ? "New In"
        : "Shop All";
    collectionHeading.textContent = title;
    document.title = `${title} - Ella`;
    const breadcrumb = document.querySelector("#collection-breadcrumb");
    if (breadcrumb) breadcrumb.textContent = title;
    const description = document.querySelector("#collection-description");
    if (description) {
      description.textContent = title === "Sale"
        ? "Discover limited-time offers and save on your favorite Ella styles."
        : title === "New In"
          ? "Meet the latest arrivals, fresh from the Ella collection."
          : `Explore Ella ${title.toLowerCase()} styles, curated for your everyday wardrobe.`;
    }
  }
  const searchInput = document.querySelector("#store-search");
  if (searchInput) searchInput.value = searchTerm;

  renderProducts();
  renderCart();
  renderWishlist();
  renderProductDetail();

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

  categorySelect?.addEventListener("change", () => {
    activeFilter = categorySelect.value;
    renderProducts();
  });
  sortSelect?.addEventListener("change", renderProducts);

  document.querySelector(".search-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    searchTerm = document.querySelector("#store-search")?.value.trim().toLowerCase() || "";
    activeFilter = "All";
    if (categorySelect) categorySelect.value = "All";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const isActive = chip.dataset.filter === "All";
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
    if (document.querySelector("#new-arrivals") || document.querySelector("#collection-grid")) {
      renderProducts();
      document.querySelector("#new-arrivals, #collection-grid")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `./collection.html?q=${encodeURIComponent(searchTerm)}`;
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const addButton = target.closest("[data-add-to-cart]");
    if (addButton) {
      const detail = addButton.closest(".product-detail");
      const quantity = detail
        ? Number(detail.querySelector("#product-quantity")?.value || 1)
        : 1;
      const size = detail?.querySelector('[data-size-option][aria-pressed="true"]')?.dataset.sizeOption || "";
      const color = detail?.querySelector('[data-color][aria-pressed="true"]')?.dataset.color || "";
      addToCart(addButton.dataset.addToCart, quantity, { size, color });
      return;
    }

    const wishlist = target.closest(".wishlist-button");
    if (wishlist) {
      const productId = wishlist.dataset.wishlistId || wishlist.closest(".product-card")?.dataset.productId;
      if (productId) toggleWishlist(productId);
      return;
    }

    const sizeOption = target.closest("[data-size-option]");
    if (sizeOption) {
      sizeOption.closest(".size-options")?.querySelectorAll("[data-size-option]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button === sizeOption));
      });
      return;
    }

    const colorOption = target.closest("[data-color]");
    if (colorOption) {
      colorOption.closest(".color-options")?.querySelectorAll("[data-color]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button === colorOption));
      });
      const colorName = document.querySelector(".selected-color-name");
      if (colorName) colorName.textContent = colorOption.getAttribute("aria-label") || colorOption.dataset.color;
      selectGalleryImageBySource(colorOption.dataset.galleryImage);
      return;
    }

    const galleryImage = target.closest("[data-gallery-image]");
    if (galleryImage) {
      selectGalleryImage(Number(galleryImage.dataset.galleryIndex));
      return;
    }

    const galleryStep = target.closest("[data-gallery-step]");
    if (galleryStep) {
      const mainImage = document.querySelector(".product-gallery-main img");
      const currentIndex = Number(mainImage?.dataset.activeImageIndex || 0);
      selectGalleryImage(currentIndex + Number(galleryStep.dataset.galleryStep));
      return;
    }

    const productQuantityButton = target.closest("[data-product-quantity]");
    if (productQuantityButton) {
      const input = document.querySelector("#product-quantity");
      if (input) {
        const nextQuantity = Number(input.value) + Number(productQuantityButton.dataset.productQuantity);
        input.value = String(Math.max(1, Math.min(10, nextQuantity)));
      }
      return;
    }

    const quantityButton = target.closest("[data-quantity]");
    if (quantityButton) {
      const item = cart.find((entry) => cartItemKey(entry) === quantityButton.dataset.cartKey);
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
      cart = cart.filter((item) => cartItemKey(item) !== removeButton.dataset.remove);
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
