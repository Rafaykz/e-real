"use strict";
const storeKey = "comm-clothing-cart-v1";
const money = (cents) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const unit = (product) => Math.round(product.price * 100);
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    return Array.isArray(saved)
      ? saved.filter(
          (row) =>
            row &&
            Object.hasOwn(catalog, row.id) &&
            Array.isArray(row.options) &&
            row.options.every((value) => typeof value === "string") &&
            Number.isInteger(row.qty) &&
            row.qty > 0 &&
            row.qty <= 999,
        )
      : [];
  } catch {
    return [];
  }
}
let cart = readCart();
function saveCart(next) {
  try {
    localStorage.setItem(storeKey, JSON.stringify(next));
  } catch {
    document.querySelector("#status").textContent =
      "Cart storage is unavailable. Please allow browser storage and try again.";
    return false;
  }
  cart = next;
  renderCart();
  return true;
}
function element(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}
function renderCart() {
  document.querySelector("[data-count]").textContent = cart.reduce(
    (n, r) => n + r.qty,
    0,
  );
  const lines = document.querySelector("#lines");
  if (!lines) return;
  lines.replaceChildren();
  let subtotal = 0;
  for (const [index, row] of cart.entries()) {
    const product = catalog[row.id];
    const line = element("div", "", "cart-line");
    const img = new Image();
    img.src = product.imgs[0];
    img.alt = product.title;
    const details = element("div", "");
    const link = element("a", product.title);
    link.href = "product.html?id=" + encodeURIComponent(row.id);
    details.append(
      link,
      element("small", row.options.join(" · ")),
      element("small", money(unit(product)) + " each"),
    );
    const controls = element("div", "", "quantity-controls");
    for (const [caption, change, label] of [
      ["−", -1, "Decrease"],
      ["+", 1, "Increase"],
    ]) {
      const b = element("button", caption);
      b.type = "button";
      b.setAttribute("aria-label", label + " quantity of " + product.title);
      b.disabled = change < 0 ? row.qty === 1 : row.qty === 999;
      b.onclick = () =>
        saveCart(
          cart.map((r, i) => (i === index ? { ...r, qty: r.qty + change } : r)),
        );
      if (change > 0) controls.append(element("span", row.qty));
      controls.append(b);
    }
    const remove = element("button", "Remove", "remove");
    remove.onclick = () => saveCart(cart.filter((r, i) => i !== index));
    line.append(
      img,
      details,
      controls,
      element("strong", money(unit(product) * row.qty)),
      remove,
    );
    lines.append(line);
    subtotal += unit(product) * row.qty;
  }
  lines.append(
    element(
      "p",
      cart.length ? "Subtotal  " + money(subtotal) : "Your cart is empty.",
      "total",
    ),
  );
  const browse = element("a", "Continue shopping");
  browse.href = "shop.html";
  lines.append(browse);
}
const productForm = document.querySelector("[data-product]");
productForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!productForm.reportValidity()) return;
  const data = new FormData(productForm);
  const row = {
    id: productForm.dataset.product,
    options: data
      .getAll("option")
      .map(
        (value, index) =>
          catalog[productForm.dataset.product].fields[index].label +
          ": " +
          value.trim(),
      ),
    qty: Number(data.get("quantity")),
  };
  const next = readCart();
  const existing = next.find(
    (r) =>
      r.id === row.id &&
      JSON.stringify(r.options) === JSON.stringify(row.options),
  );
  const status = document.querySelector("#status");
  if (existing && existing.qty + row.qty > 999) {
    status.textContent = "The maximum quantity per selection is 999.";
  } else {
    if (existing) existing.qty += row.qty;
    else next.push(row);
    if (saveCart(next))
      status.textContent = catalog[row.id].title + " added to your cart.";
  }
  document.querySelector("#cart").focus();
  document.querySelector("#cart").scrollIntoView({ block: "start" });
});
window.addEventListener("pageshow", () => {
  cart = readCart();
  renderCart();
});
window.addEventListener("storage", () => {
  cart = readCart();
  renderCart();
});
document.querySelectorAll(".thumb").forEach(
  (button) =>
    (button.onclick = () => {
      document.querySelector("#photo").src = button.querySelector("img").src;
    }),
);
const search = document.querySelector("#search");
if (search) {
  const grid = document.querySelector(".tiles");
  const cards = [...grid.children];
  function filter() {
    const sort = document.querySelector("#sort").selectedIndex;
    const list = [...cards];
    if (sort)
      list.sort(
        (a, b) => (a.dataset.price - b.dataset.price) * (sort === 1 ? 1 : -1),
      );
    for (const card of list) {
      card.hidden = !card.textContent
        .toLowerCase()
        .includes(search.value.trim().toLowerCase());
      grid.append(card);
    }
    document.querySelector("#no-results").hidden = list.some(
      (card) => !card.hidden,
    );
  }
  search.oninput = filter;
  document.querySelector("#sort").onchange = filter;
}
document.querySelector("#contact")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(event.target);
  location.href =
    "mailto:support@commclothing.shop?subject=" +
    encodeURIComponent(fields.get("subject")) +
    "&body=" +
    encodeURIComponent(
      fields.get("message") +
        "\n\n" +
        fields.get("customer") +
        "\n" +
        fields.get("email"),
    );
});
renderCart();

const menuToggle = document.querySelector(".menu-toggle");
const mobileViewport = window.matchMedia("(max-width: 850px)");

function closeMobileMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  document.querySelector("#main-nav details").open = false;
}

menuToggle.addEventListener("click", () => {
  if (menuToggle.getAttribute("aria-expanded") === "true") {
    closeMobileMenu();
  } else {
    menuToggle.setAttribute("aria-expanded", "true");
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    closeMobileMenu();
    menuToggle.focus();
  }
});
mobileViewport.addEventListener("change", closeMobileMenu);
window.addEventListener("pageshow", closeMobileMenu);
