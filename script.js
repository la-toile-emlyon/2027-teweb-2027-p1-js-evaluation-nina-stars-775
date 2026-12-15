const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  console.log(products);
// let product = products[0];
let containerCard = document.querySelector('#productsContainer');

function createProductCard() {
  containerCard.innerHTML = '';
  products.forEach(product => {
  let card = `
     <article class="product-card">
          <div class="product-image">
     
            <img src="${product.thumbnail}" alt="${product.title}, vue de face">
          </div>
          <div class="product-info">
            <p class="product-brand">${product.brand}</p>
            <a href="product.html" class="product-link">  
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
    </article>`
    containerCard.insertAdjacentHTML('beforeend', card)

    // 3.a Bouton ajouter aux favoris
    
     });
    
        
      let buttonFavoris = document.querySelectorAll(".favorite-button");
      // console.log(buttonFavoris);
      // console.log(buttonFavoris.length);
      
      buttonFavoris.forEach(button => {
        button.addEventListener("click", () => {
          let carte = button.closest(".product-card");
          carte.classList.toggle("is-favorite");
    
          // const idproduct = Number(button.dataset.id);
          // let favoris = getFavorites();
          // if (favoris.includes(idproduct)) {
          // const position = favoris.indexOf(idproduct); 
          // favoris.splice(position, 1); 
          // } else {
          // favoris.push(idproduct);
          // }

          // saveFavorites(favoris);
           });
   
        
 });
  };

    
      createProductCard()

    
   
// Trier les produits
// barre de recherche
document.getElementById('search-products').addEventListener('input', (event) => {
    const texte = event.target.value.toLowerCase();
    createProductCard(products.filter((p) => p.name.includes(texte)));
});
 
// let buttonPrixCroissant = document.getElementById('sort-products');
// if (buttonPrixCroissant.value="price-ascending") {
//   buttonPrixCroissant.addEventListener('click', function() {
//   products.sort((a, b) => a.id - b.id);
 
//   createProductCard(products);
// });
// }





     
        
        let prixCroissant = document.querySelector('#sort-products');
        if (prixCroissants.value === "price-ascending") {
        
          // containerCard.innerHTML="";
        // Écouter le changement de sélection par l'utilisateur
           prixCroissant.addEventListener('change', function() {
            products.sort((a, b) => a.price - b.price);
 
            // createProductCard();
             });
          };
          if (prixCroissant.value === "price-descending") {
            // containerCard.innerHTML="";
          // Écouter le changement de sélection par l'utilisateur
             prixCroissant.addEventListener('change', function() {
              products.sort((a, b) => b.price - a.price);
             })
            }
            if (prixCroissant.value === "rating-descending") {
              // containerCard.innerHTML="";
            // Écouter le changement de sélection par l'utilisateur
               prixCroissant.addEventListener('change', function() {
                products.sort((a, b) => b.rating - a.rating);
               })
              }
              if(prixCroissant.value === "rating-ascending") {
                // containerCard.innerHTML="";
              // Écouter le changement de sélection par l'utilisateur
                 prixCroissant.addEventListener('change', function() {
                  products.sort((a, b) => a.rating - b.rating);
                 })
                }
                if(prixcroissant.value === "alphabetical"){
                  // containerCard.innerHTML="";
                // Écouter le changement de sélection par l'utilisateur
                   prixCroissant.addEventListener('change', function() {
                    products.sort((a, b) => a.title.localeCompare(b.title));
                   })
                  }
      
    




      products.forEach(product => {
        
        let brandTrie = document.querySelector('.brand-options');
        if (brandTrie.value === product.brand.value) {
        
      // container.innerHTML="";
        // Écouter le changement de sélection par l'utilisateur
        brandTrie.addEventListener('change', createProductCard);
        };
        });
      

});