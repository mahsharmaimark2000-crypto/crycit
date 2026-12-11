async function loadBlogPost() {
  const mount = document.querySelector("[data-blog-template]");
  if (!mount || !window.BLOG_POST) return;

  const root = document.documentElement.dataset.siteRoot || "../";
  const templateResponse = await fetch(`${root}templates/blog-post.html`);
  if (!templateResponse.ok) throw new Error("Could not load blog post template");
  mount.innerHTML = await templateResponse.text();

  const post = window.BLOG_POST;
  document.querySelector("[data-post-category]").textContent = post.category;
  document.querySelector("[data-post-title]").innerHTML = post.title;
  document.querySelector("[data-post-summary]").textContent = post.summary;
  document.querySelector("[data-post-byline]").textContent = post.byline;
  document.querySelector("[data-post-icon]").textContent = post.icon || "✳";
  document.querySelector("[data-post-art-label]").textContent = post.artLabel || "THINK → MAKE → LEARN";

  const toc = document.querySelector("[data-post-toc]");
  toc.innerHTML = `<p>IN THIS ARTICLE</p>${post.sections.map((section) =>
    `<a href="#${section.id}">${section.title}</a>`
  ).join("")}`;

  document.querySelector("[data-post-content]").innerHTML = post.sections.map((section) =>
    `<h2 id="${section.id}">${section.title}</h2>${section.content.map((paragraph) => {
      if (paragraph.startsWith("<")) return paragraph;
      return `<p>${paragraph}</p>`;
    }).join("")}`
  ).join("") +
  `<div class="article-end"><strong>Have an idea taking shape?</strong><p><a href="#" data-root-link="pages/services.html#contact">Let’s talk about what it could become →</a></p></div>`;

  document.querySelectorAll("[data-root-link]").forEach((link) => {
    link.setAttribute("href", `${root}${link.dataset.rootLink}`);
  });
}

loadBlogPost().catch((error) => console.error(error));
