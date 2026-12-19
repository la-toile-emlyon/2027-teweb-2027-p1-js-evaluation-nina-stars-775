
const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))
let products = [];

fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product);
    



// ÉCRIRE VOTRE JS ICI
// LE PRODUIT RECUPERE



function afficherProduit(product) {
  
    
    // 2. Récupère le conteneur
    let containerDetail = document.querySelector('.product-page');
    // containerDetail.innerHTML = "";

    let produitDetail = `
     <nav class="product-breadcrumb" aria-label="Fil d’Ariane">
      <ol>
        <li><a href="index.html">Accueil</a></li>
        <li><a href="index.html#produits">${product.category}</a></li>
        <li aria-current="page">${product.title}</li>
      </ol>
    </nav>
    <article class="product-layout" aria-labelledby="product-title">
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${product.images[0]}" alt="${product.title}}, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${product.images[0]}" alt="${product.title}, vue 1">
          <img src="${product.images[1]}" alt="${product.title}, vue 2">
          <img src="${product.images[2]}" alt="${product.title}, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${product.brand}</p>
        <h1 id="product-title">${product.title}</h1>

        <div class="product-rating" aria-label="Note : 2,83 sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${product.rating} / 5</span>
        </div>

        <p class="product-price">${product.price}&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — 25 disponibles</p>
        <p class="product-short-description">${product.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">          
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
            <a href="cart.html?id=${product.id}" class="product-link">
          </button>
        </div>
        <p class="product-reference">Référence produit : 121</p>
      </section>
    </article>`

 
     containerDetail.insertAdjacentHTML("beforeend", produitDetail)
}
afficherProduit(product)


// // remplir le panier
// let cart = []; // [{ id, title, price, quantity }]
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
setupAddToCart(product);


});