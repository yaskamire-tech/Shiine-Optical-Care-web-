// Shopping Cart Management

// Get cart from localStorage
function getCart() {
  const cart = localStorage.getItem("shiineOpticalCart")
  return cart ? JSON.parse(cart) : []
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("shiineOpticalCart", JSON.stringify(cart))
  updateCartBadge()
}

// Add to cart
function addToCart(productId) {
  const products = [
    {
      id: 1,
      name: "Classic Rectangular Glasses",
      category: "Prescription",
      price: 89.99,
      image: "public/classic-rectangular-glasses.jpg",
    },
    {
      id: 2,
      name: "Modern Round Frames",
      category: "Fashion",
      price: 79.99,
      image: "public/modern-round-frames.jpg",
    },
    {
      id: 3,
      name: "Aviator Sunglasses",
      category: "Sunglasses",
      price: 99.99,
      image: "public/classic-aviator-sunglasses.jpg",
    },
    {
      id: 4,
      name: "Cat Eye Frames",
      category: "Fashion",
      price: 85.99,
      image: "public/cat-eye-tortoise-frames.jpg",
    },
    {
      id: 5,
      name: "Sports Performance Glasses",
      category: "Sports",
      price: 119.99,
      image: "public/sports-performance-glasses.jpg",
    },
    {
      id: 6,
      name: "Reading Glasses",
      category: "Reading",
      price: 49.99,
      image: "public/reading-glasses-brown.jpg",
    },
    {
      id: 7,
      name: "Wayfarer Sunglasses",
      category: "Sunglasses",
      price: 95.99,
      image: "public/wayfarer-sunglasses.jpg",
    },
    {
      id: 8,
      name: "Titanium Frames",
      category: "Premium",
      price: 149.99,
      image: "public/titanium-lightweight-frames.jpg",
    },
  ]

  const product = products.find((p) => p.id === productId)
  if (!product) return

  const cart = getCart()
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ ...product, quantity: 1 })
  }

  saveCart(cart)
  alert(`${product.name} added to cart!`)
}

// Remove from cart
function removeFromCart(productId) {
  const cart = getCart()
  const updatedCart = cart.filter((item) => item.id !== productId)
  saveCart(updatedCart)
  updateCartDisplay()
}

// Update quantity
function updateQuantity(productId, change) {
  const cart = getCart()
  const item = cart.find((item) => item.id === productId)

  if (item) {
    item.quantity += change
    if (item.quantity <= 0) {
      removeFromCart(productId)
    } else {
      saveCart(cart)
      updateCartDisplay()
    }
  }
}

// Update cart badge
function updateCartBadge() {
  const cart = getCart()
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const badge = document.getElementById("cartBadge")
  if (badge) {
    badge.textContent = totalItems
  }
}

// Update cart display
function updateCartDisplay() {
  const cart = getCart()
  const cartItems = document.getElementById("cartItems")
  const cartTotal = document.getElementById("cartTotal")

  if (!cartItems) return

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; padding: 40px; color: var(--text-light);">Your cart is empty</p>'
    if (cartTotal) cartTotal.textContent = "$0.00"
    return
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="padding: 0 10px;">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="margin-left: auto;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  if (cartTotal) {
    cartTotal.textContent = `$${total.toFixed(2)}`
  }
}

// Clear cart
function clearCart() {
  if (confirm("Are you sure you want to clear your cart?")) {
    localStorage.removeItem("shiineOpticalCart")
    updateCartBadge()
    updateCartDisplay()
  }
}
