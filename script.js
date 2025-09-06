// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(255, 255, 255, 0.95)"
    navbar.style.backdropFilter = "blur(10px)"
  } else {
    navbar.style.background = "#fff"
    navbar.style.backdropFilter = "none"
  }
})

// Active navigation link highlighting
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Menu item hover effects
document.querySelectorAll(".menu-item").forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-5px)"
    this.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)"
  })

  item.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)"
    this.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)"
  })
})

// Enhanced category item interactions
document.querySelectorAll(".category-item").forEach((category) => {
  category.addEventListener("click", function () {
    const sectionId = this.getAttribute("data-section")
    if (sectionId) {
      const targetSection = document.getElementById(sectionId)
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  })
})

// CTA button interactions
document.querySelectorAll(".cta-button").forEach((button) => {
  button.addEventListener("click", function () {
    if (this.textContent.includes("Menu")) {
      document.getElementById("appetizers").scrollIntoView({ behavior: "smooth" })
    } else if (this.textContent.includes("Reservation")) {
      openReservationModal()
    }
  })
})

// Enhanced search functionality
document.querySelector(".search-btn").addEventListener("click", () => {
  const searchTerm = prompt("Search our menu:")
  if (searchTerm) {
    const menuItems = document.querySelectorAll(".menu-item h3")
    let found = false
    const foundItems = []

    menuItems.forEach((item) => {
      if (item.textContent.toLowerCase().includes(searchTerm.toLowerCase())) {
        foundItems.push(item)
        found = true
      }
    })

    if (found) {
      // Scroll to first found item
      foundItems[0].closest(".menu-item").scrollIntoView({ behavior: "smooth" })

      // Highlight all found items
      foundItems.forEach((item) => {
        item.closest(".menu-item").style.border = "2px solid #ff6b6b"
        setTimeout(() => {
          item.closest(".menu-item").style.border = "none"
        }, 3000)
      })

      alert(`Found ${foundItems.length} item(s) matching "${searchTerm}"`)
    } else {
      alert("No menu items found matching your search.")
    }
  }
})

// Sign in button
document.querySelector(".signin-btn").addEventListener("click", () => {
  alert("Sign in functionality would be implemented here!")
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Apply animation to menu items
document.querySelectorAll(".menu-item").forEach((item) => {
  item.style.opacity = "0"
  item.style.transform = "translateY(20px)"
  item.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(item)
})

// Mobile menu toggle (enhanced implementation)
function createMobileMenu() {
  if (window.innerWidth <= 768) {
    const navContainer = document.querySelector(".nav-container")
    const existingToggle = document.querySelector(".mobile-toggle")

    if (!existingToggle) {
      const mobileToggle = document.createElement("button")
      mobileToggle.className = "mobile-toggle"
      mobileToggle.innerHTML = '<i class="fas fa-bars"></i>'
      mobileToggle.style.cssText = `
                display: block;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 10px;
            `

      navContainer.appendChild(mobileToggle)

      mobileToggle.addEventListener("click", () => {
        const navMenu = document.querySelector(".nav-menu")
        navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex"
        navMenu.style.flexDirection = "column"
        navMenu.style.position = "absolute"
        navMenu.style.top = "70px"
        navMenu.style.left = "0"
        navMenu.style.width = "100%"
        navMenu.style.background = "white"
        navMenu.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)"
        navMenu.style.padding = "20px"
        navMenu.style.zIndex = "999"
      })
    }
  }
}

// Initialize mobile menu on load and resize
window.addEventListener("load", createMobileMenu)
window.addEventListener("resize", createMobileMenu)

// Shopping Cart functionality
let cart = []
const cartTotal = 0

// Shopping Cart Functions
function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  const cartOverlay = document.getElementById("cartOverlay")

  cartSidebar.classList.toggle("open")
  cartOverlay.classList.toggle("active")
}

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1,
    })
  }

  updateCartDisplay()
  updateCartCount()

  // Show success message
  showNotification(`${name} added to cart!`)
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name)
  updateCartDisplay()
  updateCartCount()
}

function updateQuantity(name, change) {
  const item = cart.find((item) => item.name === name)
  if (item) {
    item.quantity += change
    if (item.quantity <= 0) {
      removeFromCart(name)
    } else {
      updateCartDisplay()
      updateCartCount()
    }
  }
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cartItems")
  const cartTotalElement = document.getElementById("cartTotal")

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>'
    cartTotalElement.textContent = "0.00"
    return
  }

  let total = 0
  let cartHTML = ""

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity
    total += itemTotal

    cartHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart('${item.name}')">Remove</button>
                    </div>
                </div>
                <div class="cart-item-price">
                    <strong>$${itemTotal.toFixed(2)}</strong>
                </div>
            </div>
        `
  })

  cartItems.innerHTML = cartHTML
  cartTotalElement.textContent = total.toFixed(2)
}

function updateCartCount() {
  const cartCount = document.querySelector(".cart-count")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  cartCount.textContent = totalItems
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!")
    return
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  alert(
    `Thank you for your order! Total: $${total.toFixed(2)}\n\nThis would redirect to payment processing in a real application.`,
  )

  // Clear cart after checkout
  cart = []
  updateCartDisplay()
  updateCartCount()
  toggleCart()
}

// Notification system
function showNotification(message) {
  const notification = document.createElement("div")
  notification.className = "notification"
  notification.textContent = message
  notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1003;
        animation: slideIn 0.3s ease;
    `

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.remove()
  }, 3000)
}

// Add CSS for notification animation and special section styling
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    /* Cocktails Section Special Styling */
    .cocktails-section {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
    }
    
    .cocktails-section h2 {
        color: white;
    }
    
    .cocktails-section .menu-item {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
    }
    
    .cocktails-section .menu-item:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 15px 30px rgba(102, 126, 234, 0.3);
    }
    
    /* Desserts Section Special Styling */
    .desserts-section {
        background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
    }
    
    .desserts-section .menu-item:hover {
        transform: translateY(-5px) rotate(1deg);
        box-shadow: 0 10px 25px rgba(255, 107, 107, 0.2);
    }
    
    /* Appetizers Section */
    #appetizers {
        background: #f8f9fa;
    }
    
    /* Enhanced mobile navigation */
    @media (max-width: 768px) {
        .nav-menu {
            max-height: 400px;
            overflow-y: auto;
        }
        
        .hero-categories {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        
        .category-item {
            padding: 15px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            backdrop-filter: blur(5px);
        }
    }
`
document.head.appendChild(style)

// Reservation Modal Functions
function openReservationModal() {
  const modal = document.getElementById("reservationModal")
  const overlay = document.getElementById("modalOverlay")

  modal.classList.add("active")
  overlay.classList.add("active")

  // Set minimum date to today
  const today = new Date().toISOString().split("T")[0]
  document.getElementById("resDate").setAttribute("min", today)
}

function closeReservationModal() {
  const modal = document.getElementById("reservationModal")
  const overlay = document.getElementById("modalOverlay")

  modal.classList.remove("active")
  overlay.classList.remove("active")
}

// Form Submissions
document.addEventListener("DOMContentLoaded", () => {
  // Contact Form
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const data = Object.fromEntries(formData)

      // Simulate form submission
      alert(`Thank you for your message, ${data.name}! We'll get back to you soon.`)
      this.reset()
    })
  }

  // Reservation Form
  const reservationForm = document.getElementById("reservationForm")
  if (reservationForm) {
    reservationForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const data = Object.fromEntries(formData)

      // Simulate reservation submission
      alert(`Reservation confirmed for ${data.name} on ${data.date} at ${data.time} for ${data.guests} guests!`)
      this.reset()
      closeReservationModal()
    })
  }

  // Newsletter Form
  const newsletterForm = document.querySelector(".newsletter-form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault()
      const email = this.querySelector('input[type="email"]').value
      alert(`Thank you for subscribing with ${email}!`)
      this.reset()
    })
  }

  // Special animations for cocktail and dessert sections
  const cocktailItems = document.querySelectorAll("#cocktails .menu-item")
  const dessertItems = document.querySelectorAll("#desserts .menu-item")

  // Add special hover effects for cocktail items
  cocktailItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)"
      this.style.boxShadow = "0 15px 30px rgba(102, 126, 234, 0.3)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
      this.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)"
    })
  })

  // Add special hover effects for dessert items
  dessertItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) rotate(1deg)"
      this.style.boxShadow = "0 10px 25px rgba(255, 107, 107, 0.2)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) rotate(0deg)"
      this.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)"
    })
  })
})

// Close cart when clicking outside
document.addEventListener("click", (e) => {
  const cartSidebar = document.getElementById("cartSidebar")
  const cartBtn = document.querySelector(".cart-btn")

  if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target) && cartSidebar.classList.contains("open")) {
    toggleCart()
  }
})

// Close modal when pressing Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("reservationModal")
    if (modal.classList.contains("active")) {
      closeReservationModal()
    }

    const cartSidebar = document.getElementById("cartSidebar")
    if (cartSidebar.classList.contains("open")) {
      toggleCart()
    }
  }
})

// Menu filtering functionality
function filterMenuByCategory(category) {
  const allSections = document.querySelectorAll(".menu-section")

  if (category === "all") {
    allSections.forEach((section) => {
      if (section.id !== "reservations" && section.id !== "contact") {
        section.style.display = "block"
      }
    })
  } else {
    allSections.forEach((section) => {
      if (section.id === category) {
        section.style.display = "block"
        section.scrollIntoView({ behavior: "smooth" })
      } else if (section.id !== "reservations" && section.id !== "contact") {
        section.style.display = "none"
      }
    })
  }
}

// Add scroll-to-top functionality
window.addEventListener("scroll", () => {
  const scrollButton = document.getElementById("scrollToTop")
  if (!scrollButton) {
    const button = document.createElement("button")
    button.id = "scrollToTop"
    button.innerHTML = '<i class="fas fa-arrow-up"></i>'
    button.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #ff6b6b;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            cursor: pointer;
            display: none;
            z-index: 1000;
            transition: all 0.3s ease;
        `

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })

    document.body.appendChild(button)
  }

  const scrollToTopBtn = document.getElementById("scrollToTop")
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = "block"
  } else {
    scrollToTopBtn.style.display = "none"
  }
})

// Enhanced Menu Filtering and Search
class MenuManager {
  constructor() {
    this.menuItems = document.querySelectorAll(".menu-item")
    this.sections = document.querySelectorAll(".menu-section")
    this.initializeFilters()
  }

  initializeFilters() {
    // Add filter buttons dynamically
    this.createFilterButtons()
    this.setupAdvancedSearch()
  }

  createFilterButtons() {
    const filterContainer = document.createElement("div")
    filterContainer.className = "filter-container"
    filterContainer.innerHTML = `
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">All Items</button>
                <button class="filter-btn" data-filter="appetizers">Appetizers</button>
                <button class="filter-btn" data-filter="salads">Salads</button>
                <button class="filter-btn" data-filter="mains">Main Courses</button>
                <button class="filter-btn" data-filter="cocktails">Cocktails</button>
                <button class="filter-btn" data-filter="desserts">Desserts</button>
                <button class="filter-btn" data-filter="coffee">Coffee</button>
            </div>
        `

    // Insert after hero section
    const hero = document.querySelector(".hero")
    hero.insertAdjacentElement("afterend", filterContainer)

    // Add event listeners
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.filterMenu(e.target.dataset.filter)
        this.updateActiveFilter(e.target)
      })
    })
  }

  filterMenu(category) {
    this.sections.forEach((section) => {
      if (category === "all") {
        section.style.display = "block"
      } else {
        if (section.id === category) {
          section.style.display = "block"
          section.scrollIntoView({ behavior: "smooth", block: "start" })
        } else if (!["reservations", "contact"].includes(section.id)) {
          section.style.display = "none"
        }
      }
    })
  }

  updateActiveFilter(activeBtn) {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active")
    })
    activeBtn.classList.add("active")
  }

  setupAdvancedSearch() {
    const searchContainer = document.createElement("div")
    searchContainer.className = "advanced-search"
    searchContainer.innerHTML = `
            <div class="search-container">
                <input type="text" id="menuSearch" placeholder="Search menu items...">
                <button id="searchBtn"><i class="fas fa-search"></i></button>
                <div class="search-filters">
                    <select id="priceFilter">
                        <option value="">All Prices</option>
                        <option value="0-10">$0 - $10</option>
                        <option value="10-20">$10 - $20</option>
                        <option value="20-30">$20 - $30</option>
                        <option value="30+">$30+</option>
                    </select>
                    <select id="cuisineFilter">
                        <option value="">All Cuisines</option>
                        <option value="italian">Italian</option>
                        <option value="american">American</option>
                    </select>
                </div>
            </div>
        `

    document.querySelector(".filter-container").appendChild(searchContainer)
    this.setupSearchListeners()
  }

  setupSearchListeners() {
    const searchInput = document.getElementById("menuSearch")
    const searchBtn = document.getElementById("searchBtn")
    const priceFilter = document.getElementById("priceFilter")
    const cuisineFilter = document.getElementById("cuisineFilter")

    const performSearch = () => {
      const searchTerm = searchInput.value.toLowerCase()
      const priceRange = priceFilter.value
      const cuisine = cuisineFilter.value

      this.searchMenu(searchTerm, priceRange, cuisine)
    }

    searchBtn.addEventListener("click", performSearch)
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") performSearch()
    })
    priceFilter.addEventListener("change", performSearch)
    cuisineFilter.addEventListener("change", performSearch)
  }

  searchMenu(searchTerm, priceRange, cuisine) {
    let foundItems = 0

    this.menuItems.forEach((item) => {
      const title = item.querySelector("h3").textContent.toLowerCase()
      const description = item.querySelector("p").textContent.toLowerCase()
      const priceText = item.querySelector(".price").textContent
      const price = Number.parseFloat(priceText.replace("$", ""))
      const cuisineTag = item.querySelector(".cuisine-tag")
      const itemCuisine = cuisineTag ? cuisineTag.textContent.toLowerCase() : ""

      let matches = true

      // Text search
      if (searchTerm && !title.includes(searchTerm) && !description.includes(searchTerm)) {
        matches = false
      }

      // Price filter
      if (priceRange && matches) {
        const [min, max] = priceRange.split("-").map((p) => p.replace("+", ""))
        if (priceRange.includes("+")) {
          matches = price >= Number.parseFloat(min)
        } else {
          matches = price >= Number.parseFloat(min) && price <= Number.parseFloat(max)
        }
      }

      // Cuisine filter
      if (cuisine && matches) {
        matches = itemCuisine.includes(cuisine)
      }

      // Show/hide item
      const section = item.closest(".menu-section")
      if (matches) {
        item.style.display = "block"
        section.style.display = "block"
        foundItems++

        // Highlight search terms
        if (searchTerm) {
          this.highlightText(item, searchTerm)
        }
      } else {
        item.style.display = "none"
      }
    })

    // Hide empty sections
    this.sections.forEach((section) => {
      const visibleItems = section.querySelectorAll('.menu-item[style*="block"]')
      if (visibleItems.length === 0 && !["reservations", "contact"].includes(section.id)) {
        section.style.display = "none"
      }
    })

    this.showSearchResults(foundItems, searchTerm)
  }

  highlightText(item, searchTerm) {
    const title = item.querySelector("h3")
    const description = item.querySelector("p")
    ;[title, description].forEach((element) => {
      const text = element.textContent
      const highlightedText = text.replace(new RegExp(searchTerm, "gi"), `<mark>$&</mark>`)
      element.innerHTML = highlightedText
    })

    // Remove highlights after 3 seconds
    setTimeout(() => {
      title.textContent = title.textContent
      description.textContent = description.textContent
    }, 3000)
  }

  showSearchResults(count, searchTerm) {
    const existingResult = document.querySelector(".search-results")
    if (existingResult) existingResult.remove()

    if (searchTerm || count < this.menuItems.length) {
      const resultDiv = document.createElement("div")
      resultDiv.className = "search-results"
      resultDiv.innerHTML = `
                <p>Found ${count} item(s) ${searchTerm ? `matching "${searchTerm}"` : ""}</p>
                <button onclick="this.parentElement.remove(); menuManager.clearSearch()">Clear Search</button>
            `

      document.querySelector(".advanced-search").appendChild(resultDiv)
    }
  }

  clearSearch() {
    document.getElementById("menuSearch").value = ""
    document.getElementById("priceFilter").value = ""
    document.getElementById("cuisineFilter").value = ""

    this.menuItems.forEach((item) => {
      item.style.display = "block"
    })

    this.sections.forEach((section) => {
      if (!["reservations", "contact"].includes(section.id)) {
        section.style.display = "block"
      }
    })
  }
}

// Enhanced Cart System with Local Storage
class ShoppingCart {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("restaurantCart")) || []
    this.updateCartDisplay()
    this.updateCartCount()
  }

  addItem(name, price) {
    const existingItem = this.cart.find((item) => item.name === name)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      this.cart.push({
        name: name,
        price: price,
        quantity: 1,
        id: Date.now(),
      })
    }

    this.saveCart()
    this.updateCartDisplay()
    this.updateCartCount()
    this.showNotification(`${name} added to cart!`, "success")
    this.animateCartButton()
  }

  removeItem(name) {
    this.cart = this.cart.filter((item) => item.name !== name)
    this.saveCart()
    this.updateCartDisplay()
    this.updateCartCount()
    this.showNotification(`${name} removed from cart`, "info")
  }

  updateQuantity(name, change) {
    const item = this.cart.find((item) => item.name === name)
    if (item) {
      item.quantity += change
      if (item.quantity <= 0) {
        this.removeItem(name)
      } else {
        this.saveCart()
        this.updateCartDisplay()
        this.updateCartCount()
      }
    }
  }

  saveCart() {
    localStorage.setItem("restaurantCart", JSON.stringify(this.cart))
  }

  updateCartDisplay() {
    const cartItems = document.getElementById("cartItems")
    const cartTotalElement = document.getElementById("cartTotal")

    if (this.cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>'
      cartTotalElement.textContent = "0.00"
      return
    }

    let total = 0
    let cartHTML = ""

    this.cart.forEach((item) => {
      const itemTotal = item.price * item.quantity
      total += itemTotal

      cartHTML += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} each</p>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="shoppingCart.updateQuantity('${item.name}', -1)">-</button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="shoppingCart.updateQuantity('${item.name}', 1)">+</button>
                            <button class="remove-item" onclick="shoppingCart.removeItem('${item.name}')">Remove</button>
                        </div>
                    </div>
                    <div class="cart-item-price">
                        <strong>$${itemTotal.toFixed(2)}</strong>
                    </div>
                </div>
            `
    })

    cartItems.innerHTML = cartHTML
    cartTotalElement.textContent = total.toFixed(2)
  }

  updateCartCount() {
    const cartCount = document.querySelector(".cart-count")
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0)
    cartCount.textContent = totalItems

    if (totalItems > 0) {
      cartCount.style.display = "flex"
    } else {
      cartCount.style.display = "none"
    }
  }

  animateCartButton() {
    const cartBtn = document.querySelector(".cart-btn")
    cartBtn.style.transform = "scale(1.1)"
    setTimeout(() => {
      cartBtn.style.transform = "scale(1)"
    }, 200)
  }

  checkout() {
    if (this.cart.length === 0) {
      this.showNotification("Your cart is empty!", "warning")
      return
    }

    const total = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const itemCount = this.cart.reduce((sum, item) => sum + item.quantity, 0)

    // Create checkout modal
    this.showCheckoutModal(total, itemCount)
  }

  showCheckoutModal(total, itemCount) {
    const modal = document.createElement("div")
    modal.className = "modal active"
    modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Order Summary</h3>
                    <button class="close-modal" onclick="this.closest('.modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="checkout-summary">
                    <p><strong>Items:</strong> ${itemCount}</p>
                    <p><strong>Total:</strong> $${total.toFixed(2)}</p>
                    <div class="checkout-buttons">
                        <button class="submit-btn" onclick="shoppingCart.processOrder()">
                            <i class="fas fa-credit-card"></i> Process Order
                        </button>
                        <button class="cancel-btn" onclick="this.closest('.modal').remove()">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        `

    document.body.appendChild(modal)
  }

  processOrder() {
    const total = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    // Simulate order processing
    this.showNotification("Processing your order...", "info")

    setTimeout(() => {
      this.cart = []
      this.saveCart()
      this.updateCartDisplay()
      this.updateCartCount()

      document.querySelector(".modal").remove()
      document.querySelector(".cart-sidebar").classList.remove("open")
      document.querySelector(".cart-overlay").classList.remove("active")

      this.showNotification(`Order confirmed! Total: $${total.toFixed(2)}`, "success")
    }, 2000)
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.innerHTML = `
            <i class="fas fa-${type === "success" ? "check-circle" : type === "warning" ? "exclamation-triangle" : "info-circle"}"></i>
            <span>${message}</span>
        `

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.remove()
    }, 3000)
  }
}

// Enhanced Animation System
class AnimationManager {
  constructor() {
    this.initializeAnimations()
    this.setupScrollAnimations()
  }

  initializeAnimations() {
    // Stagger menu item animations
    this.staggerMenuItems()
    this.setupParallaxEffects()
    this.initializeCounters()
  }

  staggerMenuItems() {
    const menuItems = document.querySelectorAll(".menu-item")

    menuItems.forEach((item, index) => {
      item.style.opacity = "0"
      item.style.transform = "translateY(30px)"
      item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }
        })
      },
      { threshold: 0.1 },
    )

    menuItems.forEach((item) => observer.observe(item))
  }

  setupParallaxEffects() {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll(".hero")

      parallaxElements.forEach((element) => {
        const speed = 0.5
        element.style.transform = `translateY(${scrolled * speed}px)`
      })
    })
  }

  initializeCounters() {
    const stats = [
      { element: ".happy-customers", target: 1000, suffix: "+" },
      { element: ".menu-items", target: 50, suffix: "+" },
      { element: ".years-experience", target: 15, suffix: "" },
    ]

    stats.forEach((stat) => {
      const element = document.querySelector(stat.element)
      if (element) {
        this.animateCounter(element, stat.target, stat.suffix)
      }
    })
  }

  animateCounter(element, target, suffix) {
    let current = 0
    const increment = target / 100
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        current = target
        clearInterval(timer)
      }
      element.textContent = Math.floor(current) + suffix
    }, 20)
  }

  setupScrollAnimations() {
    const sections = document.querySelectorAll(".menu-section")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.2 },
    )

    sections.forEach((section) => observer.observe(section))
  }
}

// Initialize all systems
let menuManager, shoppingCart, animationManager

document.addEventListener("DOMContentLoaded", () => {
  menuManager = new MenuManager()
  shoppingCart = new ShoppingCart()
  animationManager = new AnimationManager()

  // Update global functions to use class methods
  window.addToCart = (name, price) => shoppingCart.addItem(name, price)
  window.toggleCart = () => {
    const cartSidebar = document.getElementById("cartSidebar")
    const cartOverlay = document.getElementById("cartOverlay")
    cartSidebar.classList.toggle("open")
    cartOverlay.classList.toggle("active")
  }
  window.checkout = () => shoppingCart.checkout()
})

// Add dynamic styles for new features
const dynamicStyles = `
    .filter-container {
        background: #f8f9fa;
        padding: 20px 0;
        border-bottom: 1px solid #eee;
    }
    
    .filter-buttons {
        display: flex;
        justify-content: center;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 20px;
    }
    
    .filter-btn {
        background: white;
        border: 2px solid #ddd;
        padding: 8px 16px;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s;
    }
    
    .filter-btn:hover,
    .filter-btn.active {
        background: #ff6b6b;
        color: white;
        border-color: #ff6b6b;
    }
    
    .advanced-search {
        max-width: 800px;
        margin: 0 auto;
    }
    
    .search-container {
        display: flex;
        gap: 10px;
        align-items: center;
        flex-wrap: wrap;
        justify-content: center;
    }
    
    #menuSearch {
        flex: 1;
        min-width: 200px;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 5px;
    }
    
    #searchBtn {
        background: #ff6b6b;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
    }
    
    .search-filters {
        display: flex;
        gap: 10px;
    }
    
    .search-filters select {
        padding: 8px;
        border: 1px solid #ddd;
        border-radius: 5px;
    }
    
    .search-results {
        text-align: center;
        margin-top: 10px;
        padding: 10px;
        background: #e3f2fd;
        border-radius: 5px;
    }
    
    .search-results button {
        background: #ff6b6b;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 3px;
        cursor: pointer;
        margin-left: 10px;
    }
    
    .notification.success {
        background: #4CAF50;
    }
    
    .notification.warning {
        background: #ff9800;
    }
    
    .notification.info {
        background: #2196F3;
    }
    
    .checkout-summary {
        padding: 20px;
        text-align: center;
    }
    
    .checkout-buttons {
        display: flex;
        gap: 10px;
        justify-content: center;
        margin-top: 20px;
    }
    
    .cancel-btn {
        background: #666;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 5px;
        cursor: pointer;
    }
    
    mark {
        background: #ffeb3b;
        padding: 2px 4px;
        border-radius: 3px;
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @media (max-width: 768px) {
        .search-container {
            flex-direction: column;
        }
        
        .search-filters {
            width: 100%;
            justify-content: center;
        }
        
        .filter-buttons {
            justify-content: center;
        }
        
        .checkout-buttons {
            flex-direction: column;
        }
    }
`

const styleSheet = document.createElement("style")
styleSheet.textContent = dynamicStyles
document.head.appendChild(styleSheet)
