/* =========================================================
   script.js — Chefchaouen City Guide
   ---------------------------------------------------------
   Plain JavaScript and DOM manipulation only: no frameworks
   or libraries. The file is split into small sections:

     1. Helpers
     2. Navigation menu (mobile toggle)
     3. Favourites storage and counter
     4. Attraction cards (building them with DOM methods)
     5. Detail dialog (show / hide extra information)
     6. Page setup: home, attractions, favourites, about, contact
     7. Start-up

   Each page's <body> has a data-page attribute, for example
   <body data-page="attractions">, so this one script knows
   which features to switch on.
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. Helpers
   --------------------------------------------------------- */

/** Short way to find one element. */
function $(selector, parent = document) {
  return parent.querySelector(selector);
}

/** Short way to find many elements, as a real array. */
function $all(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

/** Create an element with optional class name and text. */
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

/** Find one attraction object by its id. */
function findAttraction(id) {
  return ATTRACTIONS.find((attraction) => attraction.id === id);
}

/**
 * Screen-reader announcements.
 * Changes that only happen visually (like "added to favourites")
 * are also read out through a hidden aria-live region.
 */
function announce(message) {
  let region = $("#live-region");
  if (!region) {
    region = createElement("div", "visually-hidden");
    region.id = "live-region";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("role", "status");
    document.body.append(region);
  }
  // Clear first so the same message can be announced twice in a row.
  region.textContent = "";
  window.setTimeout(() => {
    region.textContent = message;
  }, 50);
}

/* ---------------------------------------------------------
   2. Navigation menu (mobile toggle)
   --------------------------------------------------------- */

function setUpNavigation() {
  const toggle = $(".nav-toggle");
  const menu = $("#main-menu");
  if (!toggle || !menu) return;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // If the screen grows to desktop size, reset the mobile menu.
  window.matchMedia("(min-width: 56.25em)").addEventListener("change", () => setMenu(false));
}

/* ---------------------------------------------------------
   3. Favourites storage and counter
   ---------------------------------------------------------
   Favourites are saved in localStorage (built into every
   browser) so they are still there when the visitor moves
   between pages or comes back later.
   --------------------------------------------------------- */

const STORAGE_KEY = "chaouen-favourites";

function getFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // Only keep ids that still exist in the data.
    return Array.isArray(saved) ? saved.filter(findAttraction) : [];
  } catch (error) {
    return [];
  }
}

function saveFavourites(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  updateFavouriteCount();
}

function isFavourite(id) {
  return getFavourites().includes(id);
}

function addFavourite(id) {
  const favourites = getFavourites();
  if (!favourites.includes(id)) {
    favourites.push(id);
    saveFavourites(favourites);
  }
}

function removeFavourite(id) {
  saveFavourites(getFavourites().filter((savedId) => savedId !== id));
}

/** Update every favourite counter on the page (nav badge, page totals). */
function updateFavouriteCount() {
  const total = getFavourites().length;
  $all(".js-fav-count").forEach((counter) => {
    counter.textContent = total;
  });
  $all(".js-fav-label").forEach((label) => {
    label.textContent = total === 1 ? "saved place" : "saved places";
  });
}

/** Add or remove a favourite, then update the button that was pressed. */
function toggleFavourite(id) {
  const attraction = findAttraction(id);
  if (!attraction) return;

  if (isFavourite(id)) {
    removeFavourite(id);
    announce(`${attraction.name} removed from My Places.`);
    trackEvent("favourite_remove", id);
  } else {
    addFavourite(id);
    announce(`${attraction.name} added to My Places.`);
    trackEvent("favourite_add", id);
  }

  // Keep every button for this attraction in step (card + dialog).
  $all(`[data-action="favourite"][data-id="${id}"]`).forEach(updateFavouriteButton);
}

/** Show the right text and pressed state on a favourite button. */
function updateFavouriteButton(button) {
  const saved = isFavourite(button.dataset.id);
  button.setAttribute("aria-pressed", String(saved));
  $(".btn-label", button).textContent = saved ? "Saved to My Places" : "Add to favourites";
}

/* ---------------------------------------------------------
   4. Attraction cards
   ---------------------------------------------------------
   createCard() builds one <article> with DOM methods. It is
   used by the home page, the attractions page and the
   favourites page, so every card looks and behaves the same.
   --------------------------------------------------------- */

function createCard(attraction, options = {}) {
  const card = createElement("article", "card");
  card.dataset.category = attraction.category;

  // Image
  const figure = createElement("figure", "card__media");
  const image = document.createElement("img");
  image.src = attraction.image;
  image.alt = attraction.alt;
  image.width = 800;
  image.height = 533;
  image.loading = "lazy";
  image.decoding = "async";
  figure.append(image);

  // Text content
  const body = createElement("div", "card__body");
  const badge = createElement("span", "badge", CATEGORIES[attraction.category]);
  badge.dataset.category = attraction.category;

  const heading = createElement(options.headingLevel || "h3", "card__title", attraction.name);

  const location = createElement("p", "card__location");
  const locationLabel = createElement("span", "visually-hidden", "Location: ");
  location.append(locationLabel, attraction.area);

  const summary = createElement("p", "card__summary", attraction.summary);

  // Action buttons
  const actions = createElement("div", "card__actions");

  const detailsButton = createElement("button", "btn btn--primary");
  detailsButton.type = "button";
  detailsButton.dataset.action = "details";
  detailsButton.dataset.id = attraction.id;
  detailsButton.textContent = "View details";
  // Gives each button a unique name for screen readers, e.g. "View details: Kasbah Museum".
  detailsButton.setAttribute("aria-label", `View details: ${attraction.name}`);

  const favButton = createElement("button", "btn btn--ghost btn--fav");
  favButton.type = "button";
  favButton.dataset.action = options.removeOnly ? "remove" : "favourite";
  favButton.dataset.id = attraction.id;

  const heart = createElement("span", "btn__icon");
  heart.setAttribute("aria-hidden", "true");
  heart.textContent = "♥";
  const label = createElement("span", "btn-label");
  favButton.append(heart, label);

  if (options.removeOnly) {
    label.textContent = "Remove";
    favButton.setAttribute("aria-label", `Remove ${attraction.name} from My Places`);
  } else {
    favButton.setAttribute("aria-describedby", `title-${attraction.id}-${options.idSuffix || "card"}`);
    updateFavouriteButton(favButton);
  }
  heading.id = `title-${attraction.id}-${options.idSuffix || "card"}`;

  actions.append(detailsButton, favButton);
  body.append(badge, heading, location, summary, actions);
  card.append(figure, body);
  return card;
}

/** Draw a list of attractions into a container, replacing what was there. */
function renderCards(container, attractions, options) {
  container.replaceChildren(...attractions.map((attraction) => createCard(attraction, options)));
}

/**
 * One click listener on the whole card container ("event delegation")
 * handles every button inside, including cards added later.
 */
function handleCardClicks(container, onRemove) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    if (action === "details") openDetails(id, button);
    if (action === "favourite") toggleFavourite(id);
    if (action === "remove" && onRemove) onRemove(id);
  });
}

/* ---------------------------------------------------------
   5. Detail dialog
   ---------------------------------------------------------
   The native <dialog> element traps focus and closes on the
   Escape key by itself, which keeps it accessible.
   --------------------------------------------------------- */

let lastOpener = null;

function openDetails(id, opener) {
  const dialog = $("#detail-dialog");
  const attraction = findAttraction(id);
  if (!dialog || !attraction) return;

  lastOpener = opener;

  $("#detail-title").textContent = attraction.name;
  $(".detail__category", dialog).textContent = CATEGORIES[attraction.category];
  $(".detail__area", dialog).textContent = attraction.area;

  const image = $(".detail__image", dialog);
  image.src = attraction.image;
  image.alt = attraction.alt;

  const list = $(".detail__list", dialog);
  list.replaceChildren(...attraction.details.map((point) => createElement("li", "", point)));

  $(".detail__tip-text", dialog).textContent = attraction.tip;

  const favButton = $(".detail__fav", dialog);
  favButton.dataset.id = attraction.id;
  updateFavouriteButton(favButton);

  dialog.showModal();
  trackEvent("view_details", id);
}

function setUpDetailDialog() {
  const dialog = $("#detail-dialog");
  if (!dialog) return;

  $(".detail__close", dialog).addEventListener("click", () => dialog.close());
  $(".detail__fav", dialog).addEventListener("click", (event) => {
    toggleFavourite(event.currentTarget.dataset.id);
  });

  // Clicking the dark backdrop (outside the panel) also closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Return focus to the button that opened the dialog.
  dialog.addEventListener("close", () => {
    if (lastOpener && document.body.contains(lastOpener)) lastOpener.focus();
  });
}

/* ---------------------------------------------------------
   6a. Home page: featured attractions
   --------------------------------------------------------- */

function setUpHomePage() {
  const container = $("#featured-list");
  if (!container) return;

  const featuredIds = ["outa-el-hammam", "spanish-mosque", "ras-el-maa"];
  renderCards(container, featuredIds.map(findAttraction), { idSuffix: "featured" });
  handleCardClicks(container);
}

/* ---------------------------------------------------------
   6b. Attractions page: search + category filter
   --------------------------------------------------------- */

function setUpAttractionsPage() {
  const container = $("#attraction-list");
  if (!container) return;

  const filterGroup = $("#category-filters");
  const searchInput = $("#search");
  const resultCount = $("#result-count");
  const emptyMessage = $("#no-results");

  // Start on the category in the address bar, e.g. attractions.html?category=park
  const params = new URLSearchParams(window.location.search);
  let activeCategory = CATEGORIES[params.get("category")] ? params.get("category") : "all";

  // The filter buttons are written in the HTML (so the page does not jump
  // when it loads); here we just mark the active one as pressed.
  $all("button", filterGroup).forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
  });

  /** Show only the cards that match both the category and the search words. */
  function applyFilters() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const matches = ATTRACTIONS.filter((attraction) => {
      const inCategory = activeCategory === "all" || attraction.category === activeCategory;
      const text = `${attraction.name} ${attraction.summary} ${attraction.area} ${attraction.category}`.toLowerCase();
      return inCategory && text.includes(searchTerm);
    });

    renderCards(container, matches);
    emptyMessage.hidden = matches.length > 0;

    const noun = matches.length === 1 ? "attraction" : "attractions";
    resultCount.textContent = `Showing ${matches.length} ${noun}`;
  }

  filterGroup.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    $all("button", filterGroup).forEach((other) => {
      other.setAttribute("aria-pressed", String(other === button));
    });
    applyFilters();
    trackEvent("filter", activeCategory);
  });

  searchInput.addEventListener("input", applyFilters);

  // The search form should never reload the page.
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
    trackEvent("search", searchInput.value.trim());
  });

  $("#clear-filters").addEventListener("click", () => {
    searchInput.value = "";
    $('button[data-category="all"]', filterGroup).click();
    searchInput.focus();
  });

  handleCardClicks(container);
  applyFilters();
}

/* ---------------------------------------------------------
   6c. Favourites / My Places page
   --------------------------------------------------------- */

function setUpFavouritesPage() {
  const container = $("#favourite-list");
  if (!container) return;

  const emptyState = $("#favourites-empty");
  const clearButton = $("#clear-favourites");

  function renderFavourites() {
    const saved = getFavourites().map(findAttraction);
    renderCards(container, saved, { removeOnly: true });
    emptyState.hidden = saved.length > 0;
    clearButton.hidden = saved.length === 0;
  }

  handleCardClicks(container, (id) => {
    const attraction = findAttraction(id);
    removeFavourite(id);
    renderFavourites();
    announce(`${attraction.name} removed from My Places.`);
    trackEvent("favourite_remove", id);
    // Keep keyboard focus somewhere sensible after the card disappears.
    $("#favourites-heading").focus();
  });

  clearButton.addEventListener("click", () => {
    if (!window.confirm("Remove all saved places?")) return;
    saveFavourites([]);
    renderFavourites();
    announce("All saved places removed.");
    $("#favourites-heading").focus();
  });

  // If a favourite is removed inside the detail dialog, refresh the list.
  $("#detail-dialog").addEventListener("close", renderFavourites);

  renderFavourites();
}

/* ---------------------------------------------------------
   6d. About page: show / hide visitor tips (accordion)
   --------------------------------------------------------- */

function setUpAccordion() {
  $all(".accordion__trigger").forEach((trigger) => {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));

    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  });

  const expandAll = $("#toggle-all-tips");
  if (!expandAll) return;

  expandAll.addEventListener("click", () => {
    const openAll = expandAll.getAttribute("aria-expanded") !== "true";
    $all(".accordion__trigger").forEach((trigger) => {
      trigger.setAttribute("aria-expanded", String(openAll));
      document.getElementById(trigger.getAttribute("aria-controls")).hidden = !openAll;
    });
    expandAll.setAttribute("aria-expanded", String(openAll));
    expandAll.textContent = openAll ? "Hide all tips" : "Show all tips";
  });
}

/* ---------------------------------------------------------
   6e. Contact page: form validation
   ---------------------------------------------------------
   "novalidate" on the form switches off the browser's own
   pop-ups so we can show clear, consistent messages under
   each field instead.
   --------------------------------------------------------- */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Each rule returns an error message, or "" when the value is fine. */
const VALIDATION_RULES = {
  name(value) {
    if (!value) return "Please enter your name.";
    if (value.length < 2) return "Your name must be at least 2 characters.";
    return "";
  },
  email(value) {
    if (!value) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(value)) return "Enter an email address like name@example.com.";
    return "";
  },
  topic(value) {
    return value ? "" : "Please choose what your enquiry is about.";
  },
  "visit-date"(value) {
    if (!value) return ""; // optional field
    const chosen = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return chosen < today ? "Your visit date cannot be in the past." : "";
  },
  message(value) {
    if (!value) return "Please enter a message.";
    if (value.length < 20) return `Please write at least 20 characters (you have ${value.length}).`;
    return "";
  },
  consent(value, field) {
    return field.checked ? "" : "Please agree so that we can reply to you.";
  }
};

function validateField(field) {
  const rule = VALIDATION_RULES[field.name];
  if (!rule) return true;

  const message = rule(field.value.trim(), field);
  const errorElement = document.getElementById(`${field.id}-error`);

  field.setAttribute("aria-invalid", String(Boolean(message)));
  errorElement.textContent = message;
  errorElement.hidden = !message;
  return !message;
}

function setUpContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  const fields = $all("input, select, textarea", form).filter((field) => VALIDATION_RULES[field.name]);
  const summary = $("#form-summary");
  const success = $("#form-success");
  const messageField = $("#message");
  const counter = $("#message-count");

  // Live character counter for the message box.
  messageField.addEventListener("input", () => {
    counter.textContent = `${messageField.value.trim().length} characters (minimum 20)`;
  });

  // Check a field when the visitor leaves it, and re-check while
  // they fix it, so errors disappear as soon as they are corrected.
  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
    field.addEventListener("change", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.hidden = true;

    const invalid = fields.filter((field) => !validateField(field));

    if (invalid.length > 0) {
      // Build a clickable summary of the problems at the top of the form.
      const list = $("ul", summary);
      list.replaceChildren(
        ...invalid.map((field) => {
          const item = document.createElement("li");
          const link = createElement("a", "", document.getElementById(`${field.id}-error`).textContent);
          link.href = `#${field.id}`;
          link.addEventListener("click", (clickEvent) => {
            clickEvent.preventDefault();
            field.focus();
          });
          item.append(link);
          return item;
        })
      );
      $("h2", summary).textContent =
        invalid.length === 1 ? "There is 1 problem with your enquiry" : `There are ${invalid.length} problems with your enquiry`;
      summary.hidden = false;
      summary.focus();
      trackEvent("form_error", String(invalid.length));
      return;
    }

    // No backend is used in this project, so we show a confirmation
    // message instead of sending the form anywhere.
    summary.hidden = true;
    const name = $("#name").value.trim();
    $("#success-name").textContent = name;
    success.hidden = false;
    success.focus();
    form.reset();
    counter.textContent = "0 characters (minimum 20)";
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
    trackEvent("form_submit", "contact");
  });
}

/* ---------------------------------------------------------
   7. Start-up
   --------------------------------------------------------- */

function setFooterYear() {
  $all(".js-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

/** trackEvent comes from analytics.js; this fallback keeps the site working without it. */
function trackEvent(name, detail) {
  if (window.CityAnalytics) window.CityAnalytics.track(name, detail);
}

document.addEventListener("DOMContentLoaded", () => {
  setUpNavigation();
  setUpDetailDialog();
  updateFavouriteCount();
  setFooterYear();

  // Switch on the features for the current page.
  const page = document.body.dataset.page;
  if (page === "home") setUpHomePage();
  if (page === "attractions") setUpAttractionsPage();
  if (page === "favourites") setUpFavouritesPage();
  if (page === "about") setUpAccordion();
  if (page === "contact") setUpContactForm();
});
