let cart = JSON.parse(localStorage.getItem('cart')) || [];

let total = cart.reduce((sum, item) => sum + item.price, 0);

function addToCart(name, price, imgSrc) {
  const existingItem = cart.find(item => item.name === name);

  if (!existingItem) {
    cart.push({ name, price, imgSrc, qty: 1 });
  } else {
    existingItem.qty += 1;
  }
  total += price;
  localStorage.setItem('cart', JSON.stringify(cart));

  document.getElementById("cart-count").innerText = cart.length;

  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartItems.appendChild(li);
  });

  document.getElementById("total-price").innerText =
    `Total: $${total}`;
}

// Initial render
renderCart();
document.getElementById("cart-count").innerText = cart.length;
