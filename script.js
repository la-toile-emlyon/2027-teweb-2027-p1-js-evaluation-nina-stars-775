const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
     // Affiche la barre de contrôle
  document.querySelector(".controls").classList.remove("hidden");
  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  // console.log(products);
// let product = products[0];
let containerCard = document.querySelector('#productsContainer');



 
 


let favorites = [];

const sortSelect = document.querySelector("#sort-products");
const brandRadios = document.querySelectorAll('input[name="brand"]');
const maxPriceInput = document.querySelector("#max-price");
const searchInput = document.querySelector("#search-products");

function createProductCard(products) {
 containerCard.innerHTML= ""; 

  const isFavorite = favorites.includes(products.id);
  
    products.forEach(product => {
  
    let cardProduct = `<article class="product-card">
          <div class="product-image">
     
            <img src="${product.thumbnail}" alt="${product.title}, vue de face">
          </div>
          <div class="product-info">
            <p class="product-brand">${product.brand}</p>
            <a href="product.html?id=${product.id}" class="product-link">  
            <h3>${product.title}</h3></a>
            <p class="product-description">${product.description}</p>
            <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
                <span class="product-stock">${product.stock} en stock</span>
            </div>
            <p class="product-price">${product.price} €</p>
          </div>
        
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
    </article>`;

    containerCard.insertAdjacentHTML("beforeend", cardProduct);
  });

    // 3.a Bouton ajouter aux favoris        
      let buttonFavoris = document.querySelectorAll(".favorite-button");     
      buttonFavoris.forEach(button => {
        button.addEventListener("click", () => {
          let carte = button.closest(".product-card");
          carte.classList.toggle("is-favorite");
    
           });
   
      });
  }
  

createProductCard(products);

    
   
// Trier les produits
// barre de recherche
document.getElementById('search-products').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    createProductCard(products.filter((p) => p.name.includes(texte)));
});
 






function updateProducts() {
  const texte = searchInput.value.trim().toLowerCase();
  const brand = document.querySelector('input[name="brand"]:checked')?.value;
  const maxPrice = Number(maxPriceInput.value);     
  // filter() renvoie un nouveau tableau : products n'est jamais modifié
  const result = products.filter(p =>
    p.title.toLowerCase().includes(texte) &&
    (!brand || p.brand === brand) &&
    p.price <= maxPrice
  );

  switch (sortSelect.value) {
    case "price-ascending":   result.sort((a, b) => a.price - b.price); break;
    case "price-descending":  result.sort((a, b) => b.price - a.price); break;
    case "rating-ascending":  result.sort((a, b) => a.rating - b.rating); break;
    case "rating-descending": result.sort((a, b) => b.rating - a.rating); break;
    case "alphabetical":      result.sort((a, b) => a.title.localeCompare(b.title)); break;
  }

  createProductCard(result);
}
      

// Les écouteurs sont posés une seule fois, hors du fetch ; ils lisent l'état actuel des contrôles
searchInput.addEventListener("input", updateProducts);
sortSelect.addEventListener("change", updateProducts);
brandRadios.forEach(radio => radio.addEventListener("change", updateProducts));
maxPriceInput.addEventListener("input", updateProducts);


});
