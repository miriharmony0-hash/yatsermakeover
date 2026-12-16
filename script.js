// Business WhatsApp number in international format (no + and no leading 0)
const WHATSAPP = "2349038816699";

const whatsappLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

document.getElementById("whatsapp-chat").href =
  whatsappLink("Hello Yatser Makeover, I would like to book an appointment.");

// Stop people choosing a date in the past
const dateInput = document.querySelector('input[type="date"]');
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().slice(0, 10);

// "Send Booking Request" opens WhatsApp with the details filled in
document.getElementById("booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const d = Object.fromEntries(new FormData(event.target));
  const message =
`Hello Yatser Makeover, I would like to book.
Name: ${d.name}
Phone: ${d.phone}
Date: ${d.date}
Service: ${d.service}
Location: ${d.location}`;
  window.location.href = whatsappLink(message);
});

// Phone menu
const menuButton = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
const setMenu = open => {
  links.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.innerHTML = open ? "&#10005;" : "&#9776;";
};
menuButton.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
