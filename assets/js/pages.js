async function loadPageTemplate() {
  const mount = document.querySelector("[data-page-template]");
  if (!mount) return;

  const root = document.documentElement.dataset.siteRoot || "./";
  const templateResponse = await fetch(`${root}templates/page.html`);
  if (!templateResponse.ok) throw new Error("Could not load page template");
  mount.innerHTML = await templateResponse.text();

  const contentResponse = await fetch(`${root}${mount.dataset.content}`);
  if (!contentResponse.ok) throw new Error("Could not load page content");
  document.getElementById("page-content").innerHTML = await contentResponse.text();

  await Promise.all([
    loadPartialTemplate("site-header", `${root}templates/header.html`),
    loadPartialTemplate("site-footer", `${root}templates/footer.html`),
  ]);

  applyPartialRootLinks(root);
  setupPageNavigation();
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

async function loadPartialTemplate(id, path) {
  const mount = document.getElementById(id);
  if (!mount) return;
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load ${path}`);
  mount.innerHTML = await response.text();
}

function applyPartialRootLinks(root) {
  document.querySelectorAll("[data-root-link]").forEach((link) => {
    link.setAttribute("href", `${root}${link.dataset.rootLink}`);
  });
}

function setupPageNavigation() {
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");
  if (!menuButton || !navLinks) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

loadPageTemplate().catch((error) => console.error(error));
