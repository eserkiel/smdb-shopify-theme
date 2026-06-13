let cart = [];
let pendingProduct = null;
let selectedSize = null;

function openSizeModal(productId, productName, productPrice, sizesString) {
  pendingProduct = {
    id: productId,
    name: productName,
    price: productPrice
  };
  selectedSize = null;
  
  document.getElementById('sizeModalTitle').textContent = productName;
  document.getElementById('sizeModalPrice').textContent = productPrice + ' EUR';
  
  const sizes = sizesString.split(',').filter(s => s.trim());
  const optionsEl = document.getElementById('sizeOptions');
  optionsEl.innerHTML = sizes.map(function(s) {
    return '<button class="size-option" onclick="selectSize(\'' + s.trim() + '\', this)">' + s.trim() + '</button>';
  }).join('');
  
  document.getElementById('sizeModal').classList.add('open');
}

function selectSize(size, el) {
  selectedSize = size;
  document.querySelectorAll('.size-option').forEach(function(b) { b.classList.remove('selected'); });
  el.classList.add('selected');
}

function addToCartConfirm() {
  if (!selectedSize) { 
    showToast('Bitte Groesse waehlen'); 
    return; 
  }
  addToCart(pendingProduct, selectedSize);
  document.getElementById('sizeModal').classList.remove('open');
  showToast(pendingProduct.name + ' hinzugefuegt');
}

document.getElementById('sizeModal').addEventListener('click', function(e) {
  if (e.target === this) this.classList.remove('open');
});

function addToCart(product, size) {
  const existingIndex = cart.findIndex(i => i.id === product.id && i.size === size);
  if (existingIndex > -1) {
    cart[existingIndex].qty++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size: size,
      qty: 1
    });
  }
  updateCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCart();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty < 1) cart.splice(idx, 1);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  
  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  if (count > 0) {
    countEl.classList.add('visible');
  } else {
    countEl.classList.remove('visible');
  }
  
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Dein Warenkorb ist leer</div>';
    footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map((item, i) => {
      const price = typeof item.price === 'string' ? parseFloat(item.price.replace(' EUR', '')) : item.price;
      return '<div class="cart-item">' +
        '<div class="cart-item-img">SMDB</div>' +
        '<div class="cart-item-info">' +
        '<div class="cart-item-name">' + item.name + '</div>' +
        '<div class="cart-item-size">Groesse: ' + item.size + '</div>' +
        '<div class="cart-item-qty"><button onclick="changeQty(' + i + ', -1)">-</button><span>' + item.qty + '</span><button onclick="changeQty(' + i + ', 1)">+</button></div>' +
        '<button class="cart-item-remove" onclick="removeFromCart(' + i + ')">Entfernen</button>' +
        '</div>' +
        '<div class="cart-item-price">' + (price * item.qty).toFixed(2) + ' EUR</div></div>';
    }).join('');
    footerEl.style.display = 'block';
    const totalPrice = cart.reduce((s, i) => {
      const price = typeof i.price === 'string' ? parseFloat(i.price.replace(' EUR', '')) : i.price;
      return s + (price * i.qty);
    }, 0);
    document.getElementById('cartTotal').textContent = totalPrice.toFixed(2) + ' EUR';
  }
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
  } else {
    links.style.display = 'flex';
    links.style.position = 'fixed';
    links.style.top = '80px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = 'rgba(255,255,255,0.95)';
    links.style.backdropFilter = 'blur(20px)';
    links.style.flexDirection = 'column';
    links.style.padding = '24px';
    links.style.gap = '20px';
    links.style.zIndex = '999';
    links.style.borderBottom = '1px solid rgba(0,0,0,0.08)';
  }
}

window.addEventListener('scroll', function() {
  const nav = document.querySelector('.nav');
  if (nav) {
    nav.style.background = window.scrollY > 60 ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)';
  }
});

function filterProducts(cat) {
  console.log('Filter: ' + cat);
}
