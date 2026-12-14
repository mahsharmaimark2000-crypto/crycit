const infoPages = {
  about: {
    title: "A little more about Ella",
    eyebrow: "OUR STORY",
    intro: "Everyday style should feel personal, easy, and ready for wherever the day takes you.",
    sections: [
      ["Made for real life", "Ella brings together wearable favorites and fresh seasonal finds, so putting together a look feels simple."],
      ["A thoughtful edit", "Explore clothing, shoes, accessories, and beauty in one place. Start with the pieces you love and make them your own."],
      ["Here to help", "Questions about a style or your order? Our customer care team is happy to help."],
    ],
    action: ["Explore the collection", "./collection.html"],
  },
  "customer-service": {
    title: "We're here to help",
    eyebrow: "CUSTOMER SERVICE",
    intro: "Find quick answers about orders, delivery, returns, or reach out to our team directly.",
    sections: [
      ["Orders and returns", "Check the order and returns page for the latest guidance on order status, delivery, and return eligibility."],
      ["Shipping", "Standard delivery is free on orders over $99. Delivery options and any applicable charges are shown before checkout."],
      ["Talk to us", "Email hello@ella.example or call +1 (415) 555-0199. Please include your order number when asking about an order."],
    ],
    action: ["Contact customer care", "./info.html?topic=contact"],
  },
  rewards: {
    title: "A little extra for being here",
    eyebrow: "ELLA REWARDS",
    intro: "Our rewards program is being prepared. This preview explains what to expect when it becomes available.",
    sections: [
      ["Your account", "A future rewards account will keep your points and member perks together. Account features are not active in this demo."],
      ["Earn and enjoy", "When the program launches, eligible purchases and special moments will help members unlock rewards."],
      ["Stay in the loop", "Join the newsletter on our home page for updates about new arrivals and future Ella offers."],
    ],
    action: ["Join the newsletter", "./index.html#newsletter"],
  },
  "shipping-returns": {
    title: "Shipping & returns",
    eyebrow: "THE DETAILS",
    intro: "A few straightforward details to help your new favorites make their way to you.",
    sections: [
      ["Shipping", "Standard shipping is free on orders over $99. Available delivery options and any charges are shown at checkout."],
      ["Easy returns", "Eligible items can be returned within 30 days of delivery. Keep items in their original condition and include order details when contacting us."],
      ["Need help?", "For questions about an order or return, email hello@ella.example with your order number."],
    ],
    action: ["Questions? Contact us", "./info.html?topic=contact"],
  },
  privacy: {
    title: "Privacy policy",
    eyebrow: "YOUR PRIVACY",
    intro: "We believe you should know what this storefront does with information you share.",
    sections: [
      ["This is a demo store", "Newsletter signup and checkout are demonstrations only and are not connected to a live service. Do not submit sensitive personal or payment information."],
      ["Local preferences", "Your browser may store wishlist items and your shopping bag on this device so they remain available during later visits."],
      ["Questions", "For privacy questions, contact hello@ella.example. This demo page is informational and is not a substitute for a finalized legal policy."],
    ],
    action: ["Contact us", "./info.html?topic=contact"],
  },
  terms: {
    title: "Terms & conditions",
    eyebrow: "THE FINE PRINT",
    intro: "These notes explain how to use this Ella storefront demo.",
    sections: [
      ["Store experience", "Product details, prices, and availability are illustrative and may change. The storefront is provided as a browsing demo."],
      ["Orders and payment", "Checkout is not connected to a payment provider, and placing an order is not currently possible through this demo."],
      ["Using the site", "Please use the site lawfully and do not interfere with its operation. Contact us if you need help or spot an issue."],
    ],
    action: ["Get in touch", "./info.html?topic=contact"],
  },
  blog: {
    title: "The Ella edit",
    eyebrow: "NOTES ON PERSONAL STYLE",
    intro: "Fresh ideas, easy outfit inspiration, and little details worth noticing.",
    sections: [
      ["The everyday uniform", "Build a wardrobe around pieces you can wear on repeat, then let one favorite color or accessory make it yours."],
      ["A lighter layer", "A relaxed shirt or soft knit can move from a slow morning to an evening out with a quick change of shoes."],
      ["Small details, big mood", "A bag, a pair of hoops, or a favorite shade can give familiar pieces an entirely new feel."],
    ],
    action: ["Find your next favorite", "./collection.html?sort=new"],
  },
  search: {
    title: "Search the Ella edit",
    eyebrow: "FIND YOUR NEXT FAVORITE",
    intro: "Try a category below or use the search bar at the top of the page to look for a particular style.",
    sections: [
      ["Dresses", "Easy silhouettes for everyday plans and special moments.", "./collection.html?category=Dresses"],
      ["Clothing", "The layers and essentials that make getting dressed easier.", "./collection.html?category=Clothing"],
      ["Accessories", "Finishing touches, from everyday bags to favorite details.", "./collection.html?category=Accessories"],
    ],
    action: ["Browse everything", "./collection.html"],
  },
  faqs: {
    title: "Frequently asked questions",
    eyebrow: "QUICK ANSWERS",
    intro: "A few answers to the things customers ask us most.",
    sections: [
      ["How much is shipping?", "Standard shipping is free on orders over $99. Any other available options are shown at checkout."],
      ["Can I return an item?", "Eligible items may be returned within 30 days of delivery. Contact customer care for help with a return."],
      ["How do I reach Ella?", "Email hello@ella.example or call +1 (415) 555-0199. This storefront demo does not currently process orders."],
    ],
    action: ["More customer support", "./info.html?topic=customer-service"],
  },
  "orders-returns": {
    title: "Orders & returns",
    eyebrow: "ORDER SUPPORT",
    intro: "Need a hand with an order or a return? Here are the next steps.",
    sections: [
      ["Order status", "This storefront is a demo and does not currently create or track real orders. If you have a question, contact customer care."],
      ["Start a return", "Eligible items may be returned within 30 days of delivery. Email hello@ella.example with your order number and the item you would like to return."],
      ["Return condition", "Please keep items in their original condition and packaging while your return is being arranged."],
    ],
    action: ["Contact customer care", "./info.html?topic=contact"],
  },
  contact: {
    title: "Say hello",
    eyebrow: "CONTACT ELLA",
    intro: "Our team is happy to help with product questions, store information, or order support.",
    sections: [
      ["Email", "hello@ella.example", "mailto:hello@ella.example"],
      ["Call", "+1 (415) 555-0199", "tel:+14155550199"],
      ["Visit", "65 Pacific Street, San Francisco, CA 94111, United States", "./info.html?topic=locations"],
    ],
    action: ["Browse the latest", "./collection.html?sort=new"],
  },
  locations: {
    title: "Find Ella",
    eyebrow: "STORE LOCATION",
    intro: "Come say hello at our San Francisco location.",
    sections: [
      ["Ella San Francisco", "65 Pacific Street<br />San Francisco, CA 94111<br />United States"],
      ["Before you visit", "For current store hours or accessibility questions, please contact our team before making your trip."],
      ["Get in touch", "hello@ella.example<br />+1 (415) 555-0199"],
    ],
    action: ["Contact the team", "./info.html?topic=contact"],
  },
};

const requestedTopic = new URLSearchParams(window.location.search).get("topic");
const page = infoPages[requestedTopic] || infoPages.about;
const content = document.querySelector("#info-content");

if (content) {
  document.title = `${page.title} | Ella`;
  content.innerHTML = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="./index.html">Home</a><span> / </span><span>${page.title}</span></nav>
    <header class="info-hero">
      <p class="eyebrow-label">${page.eyebrow}</p>
      <h1>${page.title}</h1>
      <p>${page.intro}</p>
    </header>
    <section class="info-cards" aria-label="${page.title} information">
      ${page.sections.map(([title, text, href]) => `
        <article class="info-card">
          <span class="info-card-mark" aria-hidden="true">✳</span>
          <h2>${title}</h2>
          <p>${text}</p>
          ${href ? `<a href="${href}">Explore ${title.toLowerCase()} <span aria-hidden="true">→</span></a>` : ""}
        </article>`).join("")}
    </section>
    <div class="info-action"><a class="button button-black" href="${page.action[1]}">${page.action[0]}</a></div>`;
}
