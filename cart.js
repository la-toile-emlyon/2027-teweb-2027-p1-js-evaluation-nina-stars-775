const params = new URLSearchParams(document.location.search)
let products = [];

// productId = params.get("id")
// console.log(productId)




const containerCard = document.querySelector(".cart-page");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");
const cartContent = document.querySelector("#cart-content");


const formatPrice = value =>
  value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

/* ---------- Panier : tableau [{ id, quantity }] dans localStorage ---------- */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
}

function updateQuantity(id, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.quantity = quantity;
  saveCart(cart);
}

/* ---------- Affichage ---------- */
function createCartLine(item, product) {
  return `
    <article class="cart-line" data-id="${product.id}">
      <img src="${product.thumbnail}" alt="${product.title}">
      <div class="cart-line-info">
        <h3><a href="product.html?id=${product.id}">${product.title}</a></h3>
        <p class="product-brand">${product.brand}</p>
        <p>${formatPrice(product.price)} l’unité</p>
      </div>
      <input class="cart-quantity" type="number" min="1" max="${product.stock}" value="${item.quantity}"
             aria-label="Quantité de ${product.title}">
      <p class="cart-line-total">${formatPrice(product.price * item.quantity)}</p>
      <button class="cart-remove" type="button" aria-label="Retirer ${product.title} du panier">
        <i class="fa-solid fa-trash" aria-hidden="true"></i>
      </button>
    </article>`;
}

function displayCart() {
  // On associe chaque ligne du panier à son produit (les lignes dont le produit n'existe plus sont ignorées)
  const lines = getCart()
    .map(item => ({ item, product: products.find(p => p.id === item.id) }))
    .filter(line => line.product);

  cartEmpty.classList.toggle("hidden", lines.length > 0);
  cartContent.classList.toggle("hidden", lines.length === 0);

  containerCard.innerHTML = lines.map(l => createCartLine(l.item, l.product)).join("");

  const total = lines.reduce((sum, l) => sum + l.product.price * l.item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

/* ---------- Interactions (délégation : les lignes sont recréées à chaque affichage) ---------- */
containerCard.addEventListener("click", event => {
  const button = event.target.closest(".cart-remove");
  if (!button) return;
  removeFromCart(Number(button.closest(".cart-line").dataset.id));
  displayCart();
});

containerCard.addEventListener("change", event => {
  if (!event.target.matches(".cart-quantity")) return;
  const id = Number(event.target.closest(".cart-line").dataset.id);
  const product = products.find(p => p.id === id);
  let quantity = Math.floor(Number(event.target.value));
  quantity = Math.max(1, Math.min(quantity || 1, product.stock)); // entre 1 et le stock
  updateQuantity(id, quantity);
  displayCart();
});

document.querySelector("#cart-clear").addEventListener("click", () => {
  saveCart([]);
  displayCart();
});

// function cartPanier(product) {
//   containerCard.innerHTML = "";
//     let cartProduct =`
//          <article class="cart-line" data-id="${product.id}">
//       <img src="${product.thumbnail}" alt="${product.title}">
//       <div class="cart-line-info">
//         <h3><a href="product.html?id=${product.id}">${product.title}</a></h3>
//         <p class="product-brand">${product.brand}</p>
//         <p>${formatPrice(product.price)} l’unité</p>
//       </div>
//       <input class="cart-quantity" type="number" min="1" max="${product.stock}" value="${item.quantity}"
//              aria-label="Quantité de ${product.title}">
//       <p class="cart-line-total">${formatPrice(product.price * item.quantity)}</p>
//       <button class="cart-remove" type="button" aria-label="Retirer ${product.title} du panier">
//         <i class="fa-solid fa-trash" aria-hidden="true"></i>
//       </button>
//     </article>`;

//         // <h1>Votre panier</h1>
//         // <p id="cart-empty" class="hidden">Votre panier est vide. <a href="index.html#produits"><strong>Voir les smartphones</strong></a></p>
//         // <div id="cart-content" class="hidden">
//         //     <section id="cart-items" aria-label="Produits du panier"></section>
//         //     <div class="cart-summary">
//         //         <button id="cart-clear" class="button button-light" type="button">Vider le panier</button>
//         //         <p>Total : <span id="cart-total">${product.price} €</span></p>
//         //     </div>
//         // </div>`
// containerCard.insertAdjacentHTML("beforeend", cartProduct)

// }

// cartPanier(product)



fetch("data/smartphones/products.JSON")
  .then(res => res.json())
  .then(data => {
   products = data.products;
  displayCart()
    // console.log(product);
    });
  
// .catch(error => {
// console.error(error);
// containerCard.innerHTML = "<p>Impossible de charger le panier.</p>";
//   });