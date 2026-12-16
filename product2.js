const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))


fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product);
});
// ÉCRIRE VOTRE JS ICI
const folderName = "smartphones";



const formatPrice = value =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const formatRating = value => value.toLocaleString("fr-FR", { minimumFractionDigits: 2 });

/**
 * Rôle : remplace le contenu de product.html par les données du produit
 * Paramètre : product (Object) - le produit à afficher
 */
function displayProduct(product) {
  document.title = `${product.title} — La Toile`;
  document.querySelector('meta[name="description"]')
    ?.setAttribute("content", `Découvrez ${product.title} ${product.brand} dans la boutique La Toile.`);

  document.querySelector('[aria-current="page"]').textContent = product.title;

  // Galerie
  const mainImage = document.querySelector(".product-main-image img");
  mainImage.src = product.images[0];
  mainImage.alt = `${product.title}, vue principale`;

  const thumbnails = document.querySelector(".product-thumbnails");
  thumbnails.innerHTML = product.images
    .map((src, i) => `<img src="${src}" alt="${product.title}, vue ${i + 1}">`)
    .join("");
  thumbnails.addEventListener("click", event => {
    if (event.target.tagName !== "IMG") return;
    mainImage.src = event.target.src;
    mainImage.alt = event.target.alt;
  });

  // Résumé
  document.querySelector(".product-summary .product-brand").textContent = product.brand;
  document.querySelector("#product-title").textContent = product.title;

  // Note : étoiles pleines / vides
  const fullStars = Math.round(product.rating);
  document.querySelector(".product-rating").setAttribute("aria-label", `Note : ${formatRating(product.rating)} sur 5`);
  document.querySelector(".rating-stars").innerHTML = [1, 2, 3, 4, 5]
    .map(n => `<i class="${n <= fullStars ? "fa-solid" : "fa-regular"} fa-star"></i>`)
    .join("");
  document.querySelector(".product-rating > span:last-child").textContent = `${formatRating(product.rating)} / 5`;

  document.querySelector(".product-summary .product-price").textContent = formatPrice(product.price);

  const availability = document.querySelector(".product-availability");
  availability.innerHTML = product.stock > 0
    ? `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${product.stock} disponibles`
    : `<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> Rupture de stock`;

  document.querySelector(".product-short-description").textContent = product.description;

  const quantity = document.querySelector("#quantity");
  quantity.max = product.stock;
  document.querySelector(".product-add-button").disabled = product.stock === 0;

  document.querySelector(".product-reference").textContent = `Référence produit : ${product.id}`;
}

function displayNotFound() {
  document.title = "Produit introuvable — La Toile";
  document.querySelector(".product-page").innerHTML = `
    <h1>Produit introuvable</h1>
    <p>Ce produit n’existe pas. <a href="index.html#produits">Retour au catalogue</a></p>`;
}

fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId);
    if (product) {
      displayProduct(product);
      setupAddToCart(product);
    } else {
      displayNotFound();
    }
  })
  .catch(error => {
    console.error(error);
    displayNotFound();
  });

/* ---------- Panier (partagé avec cart.html via localStorage) ---------- */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/**
 * Rôle : ajoute un produit au panier (cumule la quantité sans dépasser le stock)
 */
function addToCart(product, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === product.id);
  if (item) {
    item.quantity = Math.min(item.quantity + quantity, product.stock);
  } else {
    cart.push({ id: product.id, quantity });
  }
  saveCart(cart);
}

function setupAddToCart(product) {
  const addButton = document.querySelector(".product-add-button");
  const quantityInput = document.querySelector("#quantity");
  const originalHTML = addButton.innerHTML;

  addButton.addEventListener("click", () => {
    const quantity = Number(quantityInput.value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
      alert(`Quantité invalide (1 à ${product.stock}).`);
      return;
    }
    addToCart(product, quantity);
    addButton.textContent = "Ajouté ✔";
    setTimeout(() => (addButton.innerHTML = originalHTML), 1500);
  });
}
