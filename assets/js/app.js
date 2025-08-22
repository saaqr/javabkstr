let cart = [];
const cartCount = document.getElementById("cartCount");

function addToCart(item) {
  cart.push(item);
  cartCount.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(item + " ditambahkan ke keranjang!");
}

// Load cart dari localStorage
window.onload = () => {
  const savedCart = JSON.parse(localStorage.getItem("cart"));
  if (savedCart) {
    cart = savedCart;
    cartCount.textContent = cart.length;
  }
};

// Kritik & Saran
const kritikForm = document.getElementById("kritikForm");
const kritikInput = document.getElementById("kritikInput");
const kritikList = document.getElementById("kritikList");

kritikForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const kritik = kritikInput.value;
  const li = document.createElement("li");
  li.textContent = kritik;
  kritikList.appendChild(li);
  let stored = JSON.parse(localStorage.getItem("kritik")) || [];
  stored.push(kritik);
  localStorage.setItem("kritik", JSON.stringify(stored));
  kritikInput.value = "";
});

// Load kritik tersimpan
window.addEventListener("load", () => {
  const stored = JSON.parse(localStorage.getItem("kritik")) || [];
  stored.forEach(k => {
    const li = document.createElement("li");
    li.textContent = k;
    kritikList.appendChild(li);
  });
});
