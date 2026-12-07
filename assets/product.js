// Product cards and cart lines both link to product.html?id=<catalog key>.
const productId = new URLSearchParams(location.search).get("id");
const productDetail = document.querySelector("#product-detail");

if (!Object.hasOwn(catalog, productId)) {
  productDetail.innerHTML =
    '<h1>Product unavailable</h1><a href="shop.html">Browse all products</a>';
  document.querySelector("#cart").hidden = true;
} else {
  showProduct(catalog[productId]);
}

function showProduct(product) {
  document.title = product.title + " | Comm Clothing";
  document.querySelector("#product-title").textContent = product.title;
  const collection = document.querySelector("#collection");
  collection.href = product.cat + ".html";
  collection.textContent = product.cat.replaceAll("-", " ");
  document.querySelector("#photo").src = product.imgs[0];
  document.querySelector("#photo").alt = product.title;
  if (product.imgs.length > 1) {
    product.imgs.forEach((src, index) => {
      const button = document.createElement("button");
      button.className = "thumb";
      button.type = "button";
      button.setAttribute("aria-label", "View photo " + (index + 1));
      const image = new Image();
      image.src = src;
      image.alt = "";
      button.append(image);
      document.querySelector("#photos").append(button);
    });
  }
  const price = document.querySelector(".price");
  if (product.old !== product.price) {
    const oldPrice = document.createElement("del");
    oldPrice.textContent = "$" + product.old.toFixed(2);
    price.append(oldPrice, " ");
  }
  price.append("$" + product.price.toFixed(2));
  document.querySelector("[data-product]").dataset.product = productId;
  product.fields.forEach(addRequiredField);
  // Descriptions come from the packaged catalog, never from the query string.
  document.querySelector("#description").innerHTML = product.description;
}

function addRequiredField(field) {
  const label = document.createElement("label");
  label.textContent = field.label;
  let input;
  if (field.choices.length) {
    input = document.createElement("select");
    input.className = "form-select";
    input.add(new Option("Choose an option", ""));
    field.choices.forEach((value) => input.add(new Option(value, value)));
  } else {
    input = document.createElement("input");
    input.className = "form-control";
    input.type = field.type;
    if (input.type === "number") {
      input.min = "0.01";
      input.step = "0.01";
    } else {
      input.maxLength = 80;
      input.pattern = ".*\\S.*";
    }
  }
  input.name = "option";
  input.required = true;
  label.append(input);
  document.querySelector("#options").append(label);
}
