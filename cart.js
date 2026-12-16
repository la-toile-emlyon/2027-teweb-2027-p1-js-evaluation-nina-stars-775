const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))


fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product);

const containerCard = document.querySelector(".cart-page");
const cartTotal = document.querySelector("#cart-total");
const cartEmpty = document.querySelector("#cart-empty");
const cartContent = document.querySelector("#cart-content");



function cartPanier(product) {
  containerCard.innerHTML = "";
    let cartProduct =`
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

        // <h1>Votre panier</h1>
        // <p id="cart-empty" class="hidden">Votre panier est vide. <a href="index.html#produits"><strong>Voir les smartphones</strong></a></p>
        // <div id="cart-content" class="hidden">
        //     <section id="cart-items" aria-label="Produits du panier"></section>
        //     <div class="cart-summary">
        //         <button id="cart-clear" class="button button-light" type="button">Vider le panier</button>
        //         <p>Total : <span id="cart-total">${product.price} €</span></p>
        //     </div>
        // </div>`
containerCard.insertAdjacentHTML("beforeend", cartProduct)

}

// cartPanier(product)



  })
// .catch(error => {
// console.error(error);
// cartContainer.innerHTML = "<p>Impossible de charger le panier.</p>";
//   });