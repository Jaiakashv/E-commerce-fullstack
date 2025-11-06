const productList = document.getElementById('product-list');
const API_URL = 'http://localhost:5000/api/products';

async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  productList.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p._id}','${p.name}',${p.price},'${p.image}')">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty++;
    else cart.push({ id, name, price, image, qty: 1 });
    localStorage.setItem('cart',JSON.stringify(cart));
    alert(`${name} added to cart`)

}

loadProducts();

