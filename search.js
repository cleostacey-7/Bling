// All products in one array
const products = [
  // Rings
  { name: "Ariel Ring", image: "Images/Rings/Ariel.png", price: "£100.00" },
  { name: "Cinderella Ring", image: "Images/Rings/Cinderella.png", price: "£120.00" },
  { name: "Evil Queen Ring", image: "Images/Rings/EvilQueen.png", price: "£100.00" },
  { name: "Lion King Ring", image: "Images/Rings/LionKing.png", price: "£90.00" },
  { name: "Jasmine Ring", image: "Images/Rings/Jasmine.png", price: "£120.00" },
  { name: "Rapunzel Ring", image: "Images/Rings/Rapunzel.png", price: "£100.00" },
  { name: "Minnie Ring", image: "Images/Rings/Minnie.png", price: "£70.00" },
  { name: "Beauty and the Beast Ring", image: "Images/Rings/Rose.png", price: "£100.00" },
  { name: "SnowWhite Ring", image: "Images/Rings/SnowWhite.png", price: "£80.00" },
  { name: "Stitch Ring", image: "Images/Rings/Stitch.png", price: "£60.00" },
  { name: "Tiana Ring", image: "Images/Rings/Tiana.png", price: "£80.00" },
  { name: "Eternity Ring", image: "Images/Rings/Eternity.png", price: "£95.00" },

  // Charms
  { name: "Dumbo Charm", image: "Images/Charms/Dumbo.png", price: "£80.00" },
  { name: "Stitch Charm", image: "Images/Charms/Stitch.png", price: "£70.00" },
  { name: "Angel Charm", image: "Images/Charms/Angel.png", price: "£90.00" },
  { name: "Eeyore Charm", image: "Images/Charms/Eeyore.png", price: "£50.00" },
  { name: "Olaf Charm", image: "Images/Charms/Olaf.png", price: "£76.00" },
  { name: "Mike Charm", image: "Images/Charms/Mike.png", price: "£68.00" },
  { name: "Remy Charm", image: "Images/Charms/Remy.png", price: "£46.00" },
  { name: "Lumiere Charm", image: "Images/Charms/Lumiere.png", price: "£71.00" },
  { name: "Piglet Charm", image: "Images/Charms/Piglet.png", price: "£62.00" },
  { name: "Tigger Charm", image: "Images/Charms/Tigger.png", price: "£53.00" },
  { name: "Winnie Charm", image: "Images/Charms/Winnie.png", price: "£85.00" },
  { name: "Minnie Charm", image: "Images/Charms/Minnie.png", price: "£91.00" },
  
  // Bracelets
  { name: "Avengers Bracelet", image: "Images/Bracelets/Avengers.png", price: "£120.00" },
  { name: "Beauty and the Beast Bracelet", image: "Images/Bracelets/Belle.png", price: "£90.00" },
  { name: "Cinderella Bracelet", image: "Images/Bracelets/Cinderella.png", price: "£70.00" },
  { name: "Chain Bracelet", image: "Images/Bracelets/Chain.png", price: "£60.00" },
  { name: "Gold Heart Bracelet", image: "Images/Bracelets/Goldheart.png", price: "£80.00" },
  { name: "Heart Bracelet", image: "Images/Bracelets/Heart.png", price: "£50.00" },
  { name: "Lion King Bracelet", image: "Images/Bracelets/Lionking.png", price: "£110.00" },
  { name: "Mickey Bracelet", image: "Images/Bracelets/Mickey.png", price: "£60.00" },
  { name: "Minnie Bracelet", image: "Images/Bracelets/Minnie.png", price: "£60.00" },
  { name: "Spiderman Bracelet", image: "Images/Bracelets/Spiderman.png", price: "£80.00" },
  { name: "Stitch Bracelet", image: "Images/Bracelets/Stitch.png", price: "£100.00" },
  { name: "Stranger Things Bracelet", image: "Images/Bracelets/Strangerthings.png", price: "£115.00" },

  
  // Necklaces
  { name: "Cinderella Necklace", image: "Images/Necklaces/Cinderella.png", price: "£70.00" },
  { name: "Circle Necklace", image: "Images/Necklaces/Circle.png", price: "£110.00" },
  { name: "Flower Necklace", image: "Images/Necklaces/Flower.png", price: "£90.00" },
  { name: "Green Gemstone Necklace", image: "Images/Necklaces/Green.png", price: "£120.00" },
  { name: "Heart Necklace", image: "Images/Necklaces/Heart.png", price: "£56.00" },
  { name: "Mickey Necklace", image: "Images/Necklaces/Mickey.png", price: "£60.00" },
  { name: "Moon Necklace", image: "Images/Necklaces/Moon.png", price: "£70.00" },
  { name: "Pearl Necklace", image: "Images/Necklaces/Pearl.png", price: "£75.00" },
  { name: "Pink Heart Necklace", image: "Images/Necklaces/Pinkheart.png", price: "£90.00" },
  { name: "Stitch Necklace", image: "Images/Necklaces/Stitch.png", price: "£80.00" },
  { name: "Ties Necklace", image: "Images/Necklaces/Ties.png", price: "£110.00" },
  { name: "White Gemstone Necklace", image: "Images/Necklaces/White.png", price: "£120.00" }
];

const resultsContainer = document.getElementById('resultsContainer');

// Get the search query from the URL
const params = new URLSearchParams(window.location.search);
const query = params.get('search') ? params.get('search').toLowerCase() : '';

// Display function
function displayProducts(productList) {
  resultsContainer.innerHTML = '';
  if (productList.length === 0) {
    resultsContainer.innerHTML = '<p>No results found.</p>';
    return;
  }

  productList.forEach(product => {
    const div = document.createElement('div');
    div.classList.add('col-lg-3', 'col-md-4', 'col-sm-6', 'mb-4');
    div.innerHTML = `
      <div class="shop-item card">
        <a href="Browse.html?name=${encodeURIComponent(product.name)}&price=${encodeURIComponent(product.price)}">
          <img class="shop-item-image" src="${product.image}" alt="${product.name}" width="100%">
        </a>
        <span class="shop-item-title">${product.name}</span>
        <div class="shop-item-details">
          <span class="shop-item-price">${product.price}</span>
          <button class="btn btn-primary shop-item-button" type="button">ADD TO CART</button>
        </div>
      </div>
    `;
    resultsContainer.appendChild(div);
  });
}

// Filter and display
const filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));
displayProducts(filteredProducts);
