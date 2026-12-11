
async function loadTemplate(id, path) {
  const mount = document.getElementById(id);
  if (!mount) return;

  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load ${path}`);
  mount.innerHTML = await response.text();
}

function getSiteRoot() {
  return document.documentElement.dataset.siteRoot || "./";
}

function applyRootLinks() {
  const root = getSiteRoot();
  document.querySelectorAll("[data-root-link]").forEach((link) => {
    link.setAttribute("href", `${root}${link.dataset.rootLink}`);
  });
  document.querySelectorAll("[data-root-template]").forEach((element) => {
    element.dataset.templatePath = `${root}${element.dataset.rootTemplate}`;
  });
}

function setupMobileNavigation() {
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (!menuButton || !navLinks) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

async function initializeSite() {
  const root = getSiteRoot();
  await Promise.all([
    loadTemplate("site-header", `${root}templates/header.html`),
    loadTemplate("site-footer", `${root}templates/footer.html`),
  ]);

  applyRootLinks();
  setupMobileNavigation();

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const revealElements = document.querySelectorAll(
    ".hero-copy, .hero-art, .trust, .section-heading, .service-grid article, .featured-copy, .project-card, .cta, .footer"
  );

  revealElements.forEach((element) => element.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (header) {
      header.style.boxShadow = window.scrollY > 30
        ? "0 8px 30px rgba(0,0,0,.2)"
        : "none";
    }
  }, { passive: true });
}

initializeSite().catch((error) => console.error(error));
