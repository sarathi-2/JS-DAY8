let allProducts = [];
let cart = [];

const productsContainer = document.getElementById("products");
const message = document.getElementById("message");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("total");

// Fetch Products
async function fetchProducts() {

  try {

    // Loading Message
    message.innerHTML = "Loading...";

    const response = await fetch("https://fakestoreapi.com/products");

    const data = await response.json();

    allProducts = data;

    // Remove Loading
    message.innerHTML = "";

    displayProducts(allProducts);

  }
  catch (error) {

    // Error Message
    message.innerHTML = "Error Fetching Data";

  }

}

// Display Products
function displayProducts(products) {

  productsContainer.innerHTML = "";

  products.forEach((product) => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `

      <img src="${product.image}" alt="product image">

      <h3>${product.title.slice(0, 20)}...</h3>

      <p>${product.description.slice(0, 50)}...</p>

      <h2>$${product.price}</h2>

      <button onclick="addToCart(${product.id})">
        Add To Cart
      </button>

      <button onclick="removeFromCart(${product.id})">
        Remove
      </button>

    `;

    productsContainer.appendChild(card);

  });

}

// Search Feature
searchInput.addEventListener("keyup", () => {

  const value = searchInput.value.toLowerCase();

  const filteredProducts = allProducts.filter((product) => {

    return product.title.toLowerCase().includes(value);

  });

  displayProducts(filteredProducts);

});

// Category Filter
function filterCategory(category) {

  if (category === "all") {

    displayProducts(allProducts);

  }
  else {

    const filtered = allProducts.filter((product) => {

      return product.category === category;

    });

    displayProducts(filtered);

  }

}

// Add To Cart
function addToCart(id) {

  const product = allProducts.find((item) => item.id === id);

  cart.push(product);

  updateCart();

}

// Remove From Cart
function removeFromCart(id) {

  const index = cart.findIndex((item) => item.id === id);

  if (index !== -1) {

    cart.splice(index, 1);

  }

  updateCart();

}

// Update Cart Count + Total Price
function updateCart() {

  // Cart Count
  cartCount.innerHTML = cart.length;

  // Total Price
  let total = 0;

  cart.forEach((item) => {

    total += item.price;

  });

  totalPrice.innerHTML = total.toFixed(2);

}

// Call Function
fetchProducts();