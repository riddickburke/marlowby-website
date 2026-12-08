const cityPage = (slug) => `city-${slug}.html`;
const page = document.body.dataset.page || "home";

const headerSlot = document.querySelector("[data-site-header]");
if (headerSlot) {
  headerSlot.innerHTML = `
    <div class="announcement"><span class="announcement-dot"></span> One new city. A whole lot of local. <a href="how-it-works.html">Take a look <span aria-hidden="true">↗</span></a></div>
    <header class="site-header">
      <a class="wordmark" href="index.html" aria-label="Marlowby home">marlowby<span class="wordmark-period">.</span></a>
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button>
      <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
        <a class="${page === "how" ? "active" : ""}" href="how-it-works.html">How it works</a>
        <a class="${page === "cities" || page.startsWith("city-") ? "active" : ""}" href="cities.html">Cities</a>
        <a class="${page === "membership" ? "active" : ""}" href="membership.html">Membership</a>
        <a class="${page === "about" ? "active" : ""}" href="about.html">Our story</a>
      </nav>
      <a class="header-cta" href="signup.html">Join the list <span aria-hidden="true">↗</span></a>
    </header>`;
}

const footerSlot = document.querySelector("[data-site-footer]");
if (footerSlot) {
  footerSlot.innerHTML = `
    <footer class="site-footer">
      <div class="footer-top"><a class="wordmark" href="index.html">marlowby<span class="wordmark-period">.</span></a><p>Made for the love of a place<br />you haven’t been yet.</p><a class="back-top" href="#main-content">Back to the top ↑</a></div>
      <div class="footer-links"><a href="how-it-works.html">How it works</a><a href="cities.html">Cities</a><a href="membership.html">Membership</a><a href="signup.html">Join the list</a></div>
      <div class="footer-bottom"><span>© 2026 MARLOWBY STUDIO</span><span>MADE WITH A LITTLE LOCAL LOVE <b>✳</b></span><a href="mailto:hello@marlowby.com">SAY HELLO ↗</a></div>
    </footer>`;
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  nav?.classList.toggle("is-open", !open);
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}));

const cities = window.MARLOWBY?.cities || [];
const plans = window.MARLOWBY?.plans || [];
const cityCard = (city, index) => `
  <article class="city-card polaroid-card" style="--tilt:${[-2.2,1.6,-1.1,2.1,-1.8,1.3,-2][index % 7]}deg">
    <button class="polaroid-button" type="button" data-city="${city.slug}" aria-label="Open the ${city.name} photo and description">
      <span class="polaroid-photo"><img src="${city.image}" alt="${city.alt}" loading="lazy" /><span class="polaroid-number">${String(index + 1).padStart(2,"0")}</span></span>
      <span class="polaroid-caption"><strong>${city.name}</strong><small>${city.state} · ${city.theme}</small></span>
    </button>
    <span class="polaroid-hint">tap to take a closer look <b aria-hidden="true">↗</b></span>
  </article>`;

const homeCities = document.querySelector("#home-cities");
if (homeCities) homeCities.innerHTML = cities.slice(0, 3).map(cityCard).join("");
const allCities = document.querySelector("#all-cities");
if (allCities) allCities.innerHTML = cities.map(cityCard).join("");

const modal = document.createElement("dialog");
modal.className = "city-modal";
modal.setAttribute("aria-label", "City photo and description");
document.body.append(modal);
document.addEventListener("click", (event) => {
  const button = event.target.closest(".polaroid-button");
  if (!button || modal.open) return;
  const city = cities.find((item) => item.slug === button.dataset.city);
  if (!city) return;
  const card = button.closest(".polaroid-card");
  card?.classList.add("is-opening");
  window.setTimeout(() => {
    modal.innerHTML = `
      <button class="city-modal-close" type="button" aria-label="Close city preview">×</button>
      <div class="city-modal-photo"><img src="${city.image}" alt="${city.alt}" /></div>
      <div class="city-modal-copy"><p class="eyebrow"><span class="eyebrow-line"></span> ${city.theme} · ${city.state}</p><h2 id="city-modal-title">${city.name}<em>.</em></h2><p class="modal-issue">${city.issue}</p><p class="modal-description">${city.description}</p>
      <ul class="modal-finds">${city.finds.map((find) => `<li>${find}</li>`).join("")}</ul>
      <a class="text-link" href="${cityPage(city.slug)}">Open the full city note <span aria-hidden="true">→</span></a>
      <a class="modal-credit" href="${city.creditUrl}" target="_blank" rel="noreferrer">${city.credit}</a></div>`;
    modal.setAttribute("aria-labelledby", "city-modal-title");
    modal.showModal();
    modal.querySelector(".city-modal-close")?.focus();
    card?.classList.remove("is-opening");
  }, 220);
});
modal.addEventListener("click", (event) => {
  if (event.target === modal || event.target.closest(".city-modal-close")) modal.close();
});

const planCard = (plan) => `
  <article class="plan-card ${plan.featured ? "plan-featured" : ""}">
    ${plan.featured ? '<span class="popular-tag">THE BEST LITTLE RITUAL</span>' : ""}
    <span class="plan-label">${plan.label}</span><h3>${plan.name}</h3><p class="plan-description">${plan.summary}</p>
    <div class="plan-price"><strong>$${plan.price}</strong><span>/ ${plan.cadence}</span></div>
    <ul>${plan.perks.map((perk) => `<li>${perk}</li>`).join("")}</ul>
    <a class="button ${plan.featured ? "button-light" : "button-outline"}" href="checkout.html?plan=${encodeURIComponent(plan.id)}">Choose this plan <span aria-hidden="true">→</span></a>
  </article>`;
const planGrid = document.querySelector("#plan-grid");
if (planGrid) planGrid.innerHTML = plans.map(planCard).join("");

const checkoutPlanSelect = document.querySelector("#checkout-plan");
const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutPrice = document.querySelector("#checkout-price");
const checkoutPriceCopy = document.querySelector("#checkout-price-copy");
if (checkoutPlanSelect) {
  checkoutPlanSelect.innerHTML = plans.map((plan) => `<option value="${plan.id}">${plan.name} — $${plan.price} ${plan.cadence === "per month" ? "/ month" : plan.cadence === "per year" ? "/ year" : "one time"}</option>`).join("");
  const requested = new URLSearchParams(window.location.search).get("plan");
  if (plans.some((plan) => plan.id === requested)) checkoutPlanSelect.value = requested;
  const updateCheckout = () => {
    const selected = plans.find((plan) => plan.id === checkoutPlanSelect.value) || plans[0];
    if (checkoutSummary) checkoutSummary.textContent = `${selected.name} · ${selected.cadence}`;
    if (checkoutPrice) checkoutPrice.textContent = `$${selected.price}`;
    if (checkoutPriceCopy) checkoutPriceCopy.textContent = "Demo price";
  };
  checkoutPlanSelect.addEventListener("change", updateCheckout);
  updateCheckout();
}

document.querySelector("#signup-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("#signup-note");
  if (note) note.textContent = "Demo complete. Your example signup wasn’t sent or saved.";
});

document.querySelector("#checkout-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("#checkout-note");
  if (note) note.textContent = "Demo order complete. No payment was taken and your details weren’t sent or saved.";
  document.querySelector("#checkout-confirmation")?.classList.add("is-visible");
});
