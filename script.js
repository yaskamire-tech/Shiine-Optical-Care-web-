// Best Sellers Products Data
const bestSellers = [
  {
    id: 1,
    name: "Classic Rectangular Glasses",
    category: "Prescription",
    price: 89.99,
    image: "public/classic-rectangular-glasses.jpg",
    gender: "unisex",
  },
  {
    id: 2,
    name: "Modern Round Frames",
    category: "Fashion",
    price: 79.99,
    image: "public/modern-round-frames.jpg",
    gender: "unisex",
  },
  {
    id: 3,
    name: "Aviator Sunglasses",
    category: "Sunglasses",
    price: 99.99,
    image: "public/classic-aviator-sunglasses.jpg",
    gender: "unisex",
  },
  {
    id: 4,
    name: "Cat Eye Frames",
    category: "Fashion",
    price: 85.99,
    image: "public/cat-eye-tortoise-frames.jpg",
    gender: "female",
  },
  {
    id: 5,
    name: "Sports Performance Glasses",
    category: "Sports",
    price: 119.99,
    image: "public/sports-performance-glasses.jpg",
    gender: "unisex",
  },
  {
    id: 6,
    name: "Reading Glasses",
    category: "Reading",
    price: 49.99,
    image: "public/reading-glasses-brown.jpg",
    gender: "unisex",
  },
  {
    id: 7,
    name: "Wayfarer Sunglasses",
    category: "Sunglasses",
    price: 95.99,
    image: "public/wayfarer-sunglasses.jpg",
    gender: "unisex",
  },
  {
    id: 8,
    name: "Titanium Frames",
    category: "Premium",
    price: 149.99,
    image: "public/titanium-lightweight-frames.jpg",
    gender: "male",
  },
]

// Load Best Sellers
function loadBestSellers() {
  const grid = document.getElementById("bestSellersGrid")
  if (!grid) return

  grid.innerHTML = bestSellers
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="action-btn" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-badge">${product.category}</span>
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.gender}</div>
                <div class="product-price">$${product.price}</div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Modal Functions
function openModal(modalId) {
  document.getElementById(modalId).classList.add("active")
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

// Search Functionality
document.getElementById("searchBtn")?.addEventListener("click", () => {
  openModal("searchModal")
})

document.getElementById("closeSearch")?.addEventListener("click", () => {
  closeModal("searchModal")
})

document.getElementById("searchInput")?.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase()
  const results = bestSellers.filter(
    (product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query),
  )

  const resultsDiv = document.getElementById("searchResults")
  resultsDiv.innerHTML = results
    .map(
      (product) => `
        <div class="search-result-item" style="padding: 15px; border-bottom: 1px solid var(--border); cursor: pointer;">
            <strong>${product.name}</strong>
            <div style="color: var(--text-light); font-size: 14px;">${product.category} - $${product.price}</div>
        </div>
    `,
    )
    .join("")
})

// Login Modal
document.getElementById("userBtn")?.addEventListener("click", () => {
  openModal("loginModal")
})

document.getElementById("closeLogin")?.addEventListener("click", () => {
  closeModal("loginModal")
})

document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault()
  alert("Login functionality will be implemented with backend")
  closeModal("loginModal")
})

// Cart Functions
document.getElementById("cartBtn")?.addEventListener("click", () => {
  document.getElementById("cartSidebar").classList.add("active")
  // Placeholder for updateCartDisplay function
  function updateCartDisplay() {
    console.log("Update cart display functionality will be implemented")
  }
  updateCartDisplay()
})

document.getElementById("closeCart")?.addEventListener("click", () => {
  document.getElementById("cartSidebar").classList.remove("active")
})

// View Product
function viewProduct(id) {
  const product = bestSellers.find((p) => p.id === id)
  alert(`Viewing: ${product.name}\nPrice: $${product.price}\nCategory: ${product.category}`)
}

// Mobile Menu
document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
  const nav = document.querySelector(".nav")
  nav.style.display = nav.style.display === "flex" ? "none" : "flex"
})

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadBestSellers()
  // Placeholder for updateCartBadge function
  function updateCartBadge() {
    console.log("Update cart badge functionality will be implemented")
  }
  updateCartBadge()
})
