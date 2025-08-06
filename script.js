let cart = {};
let total = 0;

function addToCart(productName, price) {
  if (cart[productName]) {
    cart[productName].quantity += 1;
  } else {
    cart[productName] = { price, quantity: 1 };
  }
  total += price;
  updateCart();
}

function removeFromCart(productName) {
  if (cart[productName]) {
    total -= cart[productName].price * cart[productName].quantity;
    delete cart[productName];
    updateCart();
  }
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalText = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");

  cartList.innerHTML = "";
  let itemCount = 0;

  for (const [name, data] of Object.entries(cart)) {
    const li = document.createElement("li");
    const subtotal = data.price * data.quantity;
    itemCount += data.quantity;

    li.innerHTML = `
      ${name} - ₹${data.price} × ${data.quantity} = ₹${subtotal}
      <button class="remove-btn" onclick="removeFromCart('${name}')">Remove</button>
    `;
    cartList.appendChild(li);
  }

  totalText.textContent = `Total: ₹${total}`;
  cartCount.textContent = itemCount;
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}


