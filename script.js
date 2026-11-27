const searchInput = document.querySelector("#destination-search");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.name.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  noResults.hidden = visibleCount > 0;
  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "destination" : "destinations"} found`
    : "";
});

const form = document.querySelector("#enquiry-form");
const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  destination: document.querySelector("#destination"),
};
const formMessage = document.querySelector("#form-message");

function showError(fieldName, message) {
  document.querySelector(`#${fieldName}-error`).textContent = message;
  fields[fieldName].setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.classList.remove("error");

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const destination = fields.destination.value;
  const errors = {
    name: name.length < 2 ? "Please enter your name (at least 2 characters)." : "",
    email: fields.email.validity.typeMismatch || !email
      ? "Please enter a valid email address."
      : "",
    destination: destination ? "" : "Please choose a destination.",
  };

  Object.entries(errors).forEach(([fieldName, message]) => showError(fieldName, message));
  const firstInvalidField = Object.keys(errors).find((fieldName) => errors[fieldName]);

  if (firstInvalidField) {
    fields[firstInvalidField].focus();
    formMessage.textContent = "Please check the highlighted fields and try again.";
    formMessage.classList.add("error");
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your enquiry about ${destination} is ready. We’ll be in touch soon.`;
  form.reset();
  Object.keys(errors).forEach((fieldName) => showError(fieldName, ""));
});

Object.entries(fields).forEach(([fieldName, field]) => {
  field.addEventListener("input", () => showError(fieldName, ""));
  field.addEventListener("change", () => showError(fieldName, ""));
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});
