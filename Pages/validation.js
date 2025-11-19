// script.js - Catherine Bakery Website Functionality
// This file contains all interactive functionality for the Catherine Bakery website

// ===== GLOBAL VARIABLES =====
// Store cart data in localStorage for persistence
let currentCart = JSON.parse(localStorage.getItem('bakeryCart')) || [];
let currentProductIndex = 0;
let filteredProducts = [];

// ===== PRODUCTS DATA =====
// Array containing all bakery products with detailed information
const products = [
    {
        id: 1,
        name: "Chocolate Cake",
        price: 150,
        oldPrice: 180,
        category: "cakes",
        image:"./assets/chocolate-cake.jpg",
        description: "Rich and moist chocolate cake topped with creamy chocolate frosting. Perfect for celebrations or everyday indulgence.",
        features: ["Rich chocolate flavor", "Creamy frosting", "Moist texture", "Feeds 8-10 people"],
        rating: 4.8,
        badge: "Best Seller",
        inStock: true
    },
    {
        id: 2,
        name: "Artisan Bread",
        price: 45,
        category: "bread",
        image: "./assets/bread.jpg",
        description: "Freshly baked artisan bread with crispy crust and soft, airy interior. Made with traditional techniques.",
        features: ["Crispy crust", "Soft interior", "Traditional recipe", "Fresh daily"],
        rating: 4.6,
        inStock: true
    },
    {
        id: 3,
        name: "Butter Croissant",
        price: 25,
        category: "pastries",
        image: "./assets/croissant.jpg",
        description: "Flaky, buttery croissant with perfect layers. The ideal companion for your morning coffee.",
        features: ["Buttery layers", "Flaky texture", "Freshly baked", "Perfect with coffee"],
        rating: 4.7,
        badge: "Popular",
        inStock: true
    },
    {
        id: 4,
        name: "Red Velvet Cake",
        price: 170,
        category: "cakes",
        image: "./assets/red-velvet-cake.jpg",
        description: "Classic red velvet cake with cream cheese frosting. A timeless favorite for special occasions.",
        features: ["Velvety texture", "Cream cheese frosting", "Moist crumb", "Feeds 10-12 people"],
        rating: 4.9,
        badge: "New",
        inStock: true
    },
    {
        id: 5,
        name: "Sourdough Loaf",
        price: 55,
        category: "bread",
        image: "./assets/sourdough.jpg",
        description: "Traditional sourdough bread with tangy flavor and chewy texture. Naturally fermented for 24 hours.",
        features: ["Natural fermentation", "Tangy flavor", "Chewy texture", "Artisan quality"],
        rating: 4.5,
        inStock: true
    },
    {
        id: 6,
        name: "Fruit Tart",
        price: 35,
        category: "pastries",
        image: "./assets/fruit-tart.jpg",
        description: "Beautiful fruit tart with vanilla custard and fresh seasonal fruits. A delightful treat for any time.",
        features: ["Seasonal fruits", "Vanilla custard", "Buttery crust", "Visually stunning"],
        rating: 4.6,
        inStock: true
    },
    {
        id: 7,
        name: "Carrot Cake",
        price: 160,
        category: "cakes",
        image: "./assets/carrot-cake.jpg",
        description: "Moist carrot cake with walnuts and cream cheese frosting. Packed with flavor and texture.",
        features: ["Fresh carrots", "Cream cheese frosting", "Walnut pieces", "Spiced flavor"],
        rating: 4.7,
        inStock: true
    },
    {
        id: 8,
        name: "Baguette",
        price: 30,
        category: "bread",
        image: "./assets/baguette.jpg",
        description: "Classic French baguette with crispy crust and soft interior. Perfect for sandwiches or as a side.",
        features: ["Crispy crust", "Soft interior", "Traditional French", "Fresh daily"],
        rating: 4.4,
        inStock: true
    }
];

// ===== WEBSITE INITIALIZATION =====
// Initialize website when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    
    // Page-specific initializations based on current page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        initHomePage();
    } else if (window.location.pathname.includes('products.html')) {
        initProductsPage();
    } else if (window.location.pathname.includes('about.html')) {
        initAboutPage();
    } else if (window.location.pathname.includes('contact.html')) {
        initContactPage();
    } else if (window.location.pathname.includes('enquiry.html')) {
        initEnquiryPage();
    }
});

// ===== GENERAL WEBSITE FUNCTIONALITY =====
/**
 * Initialize general website features that work across all pages
 */
function initializeWebsite() {
    setupNavigation();
    setupMobileMenu();
    setupCart();
    setupSmoothScrolling();
    setupActiveNavLinks();
    setupImageErrorHandling();
}

/**
 * Set up navigation highlighting and active states
 */
function setupNavigation() {
    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // normalize just the filename for comparison
        const linkFile = linkHref ? linkHref.split('/').pop() : '';
        if (linkFile === currentPage || (currentPage === '' && linkFile === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Set up mobile menu functionality
 */
function setupMobileMenu() {
    // If button already exists in markup, ensure it has a click handler
    const existingBtn = document.querySelector('.mobile-menu-btn');
    if (existingBtn && !existingBtn.dataset.listenerAttached) {
        existingBtn.addEventListener('click', toggleMobileMenu);
        existingBtn.dataset.listenerAttached = 'true';
    }

    // Create mobile menu button if it doesn't exist at all
    if (!existingBtn) {
        const headerContent = document.querySelector('.header-content');
        const mobileBtn = document.createElement('button');
        mobileBtn.className = 'mobile-menu-btn';
        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileBtn.setAttribute('aria-label', 'Toggle menu');
        
        headerContent.appendChild(mobileBtn);
        
        mobileBtn.addEventListener('click', toggleMobileMenu);
    }
}

/**
 * Toggle mobile menu open/close state
 */
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    const btn = document.querySelector('.mobile-menu-btn');
    
    if (!nav || !btn) return;
    
    nav.classList.toggle('mobile-open');
    btn.classList.toggle('active');
    
    if (nav.classList.contains('mobile-open')) {
        btn.innerHTML = '<i class="fas fa-times"></i>';
        document.body.style.overflow = 'hidden';
    } else {
        btn.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = 'auto';
    }
}

// ===== CART FUNCTIONALITY =====
/**
 * Initialize cart functionality
 */
function setupCart() {
    updateCartCount();
}

/**
 * Add product to shopping cart
 * @param {number} productId - ID of the product to add
 * @param {number} quantity - Quantity to add (default: 1)
 */
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = currentCart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        currentCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }
    
    // Save to localStorage for persistence
    localStorage.setItem('bakeryCart', JSON.stringify(currentCart));
    
    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');
}

/**
 * Remove product from shopping cart
 * @param {number} productId - ID of the product to remove
 */
function removeFromCart(productId) {
    currentCart = currentCart.filter(item => item.id !== productId);
    localStorage.setItem('bakeryCart', JSON.stringify(currentCart));
    updateCartCount();
    showNotification('Item removed from cart', 'info');
}

/**
 * Update cart count display in navigation
 */
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = currentCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

/**
 * Calculate total cart value
 * @returns {number} Total cart value
 */
function getCartTotal() {
    return currentCart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// ===== SMOOTH SCROLLING =====
/**
 * Set up smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const header = document.querySelector('header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ACTIVE NAVIGATION LINKS =====
/**
 * Set up active navigation links based on scroll position
 */
function setupActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    function highlightNavLink() {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const hrefFile = link.getAttribute('href') ? link.getAttribute('href').split('#')[0] : '';
            if (hrefFile === `#${current}` || link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
}

// ===== IMAGE ERROR HANDLING =====
/**
 * Set up error handling for images that fail to load
 */
function setupImageErrorHandling() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = './assets/placeholder.jpg';
            this.alt = 'Image not available';
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
/**
 * Show notification message to user
 * @param {string} message - Notification message
 * @param {string} type - Notification type (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.15);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                border-left: 4px solid #8B4513;
                max-width: 400px;
            }
            .notification-success { border-left-color: #4CAF50; }
            .notification-error { border-left-color: #f44336; }
            .notification-warning { border-left-color: #ff9800; }
            .notification-info { border-left-color: #2196F3; }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: #666;
                padding: 5px;
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
    }
}

/**
 * Get appropriate icon for notification type
 * @param {string} type - Notification type
 * @returns {string} Icon class name
 */
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// ===== HOME PAGE FUNCTIONALITY =====
/**
 * Initialize home page specific functionality
 */
function initHomePage() {
    setupTestimonialCarousel();
    setupFeaturedProducts();
    setupNewsletterSignup();
}

/**
 * Set up testimonial carousel for mobile devices
 */
function setupTestimonialCarousel() {
    const testimonialGrid = document.querySelector('.testimonials-grid');
    if (!testimonialGrid) return;
    
    let currentTestimonial = 0;
    const testimonials = testimonialGrid.children;
    
    function showTestimonial(index) {
        Array.from(testimonials).forEach((testimonial, i) => {
            testimonial.style.display = i === index ? 'block' : 'none';
        });
    }
    
    // Only setup carousel on mobile
    if (window.innerWidth < 768) {
        showTestimonial(0);
        
        // Auto-rotate testimonials every 5 seconds
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    }
}

/**
 * Set up featured products with quick add to cart functionality
 */
function setupFeaturedProducts() {
    // Add quick add to cart functionality to product previews
    document.querySelectorAll('.product-preview').forEach((preview, index) => {
        const addButton = document.createElement('button');
        addButton.className = 'btn btn-primary quick-add-btn';
        addButton.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
        addButton.style.marginTop = '10px';
        addButton.style.width = '100%';
        
        addButton.addEventListener('click', (e) => {
            e.stopPropagation();
            // ensure we don't exceed array bounds
            if (index >= 0 && index < products.length) addToCart(products[index].id);
        });
        
        preview.appendChild(addButton);
    });
}

/**
 * Set up newsletter signup form
 */
function setupNewsletterSignup() {
    const newsletterForm = document.querySelector('#newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput ? emailInput.value : '';
            
            // Basic validation
            if (!email || !isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'warning');
                return;
            }
            
            // Simulate newsletter signup
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        });
    }
}

// ===== PRODUCTS PAGE FUNCTIONALITY =====
/**
 * Initialize products page specific functionality
 */
function initProductsPage() {
    filteredProducts = [...products];
    displayProducts(products);
    setupSearch();
    setupFilters();
    setupModal();
    addBreadcrumb('Products');
}

/**
 * Display products in the products grid
 * @param {Array} productsToShow - Array of products to display
 */
function displayProducts(productsToShow) {
    const container = document.getElementById('productsContainer');
    const noResults = document.getElementById('noResults');
    
    if (!container) return;
    
    if (productsToShow.length === 0) {
        container.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';
    
    container.innerHTML = productsToShow.map(product => `

        <div class="product-card" onclick="openModal(${product.id})" role="button" tabindex="0">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            ${!product.inStock ? `<div class="product-badge out-of-stock">Out of Stock</div>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='./assets/placeholder.jpg'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    R${product.price}
                    ${product.oldPrice ? `<span class="product-old-price">R${product.oldPrice}</span>` : ''}
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-meta">
                    <span class="product-category">${product.category}</span>
                    <span class="product-rating">
                        <i class="fas fa-star"></i> ${product.rating}
                    </span>
                </div>
                <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Attach click handlers to add-to-cart buttons (avoids inline event issues)
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const pid = Number(this.dataset.productId);
            if (!isNaN(pid)) addToCart(pid);
        });
    });
    
    // Allow keyboard opening of modal (Enter)
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const onClick = this.getAttribute('onclick');
                if (onClick) this.click();
            }
        });
    });
}

/**
 * Set up search functionality for products
 */
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm.length === 0) {
            searchResults.style.display = 'none';
            displayProducts(filteredProducts);
            return;
        }
        
        const results = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        
        displaySearchResults(results, searchTerm);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });
}

/**
 * Display search results in dropdown
 * @param {Array} results - Search results
 * @param {string} searchTerm - Search term used
 */
function displaySearchResults(results, searchTerm) {
    const searchResults = document.getElementById('searchResults');
    
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">No products found</div>';
        searchResults.style.display = 'block';
        return;
    }
    
    searchResults.innerHTML = results.slice(0, 5).map(product => `
        <div class="search-result-item" data-name=${JSON.stringify(product.name)}>
            <img src="${product.image}" alt="${product.name}" class="search-result-image" onerror="this.src='./assets/placeholder.jpg'">
            <div class="search-result-info">
                <div class="search-result-name">${product.name}</div>
                <div class="search-result-price">R${product.price}</div>
            </div>
        </div>
    `).join('');
    
    // Attach click handlers that safely pass product name
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const name = this.dataset.name;
            selectSearchResult(name);
        });
    });
    
    searchResults.style.display = 'block';
}

/**
 * Select search result and populate search input
 * @param {string} productName - Name of selected product
 */
function selectSearchResult(productName) {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput) searchInput.value = productName;
    if (searchResults) searchResults.style.display = 'none';
    searchProducts();
}

/**
 * Perform product search and display results
 */
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm.length === 0) {
        displayProducts(filteredProducts);
        return;
    }
    
    const results = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(results);
    
    const searchResults = document.getElementById('searchResults');
    if (searchResults) searchResults.style.display = 'none';
}

/**
 * Set up category filters for products
 */
function setupFilters() {
    const categories = [...new Set(products.map(p => p.category))];
    const searchContainer = document.querySelector('.search-container');
    
    if (!searchContainer) return;
    
    const filterSection = document.createElement('div');
    filterSection.className = 'filter-section';
    filterSection.innerHTML = `
        <h3 class="filter-title">Filter by Category:</h3>
        <div class="filter-options">
            <button class="filter-btn active" onclick="filterProducts('all', this)">All Products</button>
            ${categories.map(category => `
                <button class="filter-btn" onclick="filterProducts('${category}', this)">
                    ${category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
            `).join('')}
        </div>
    `;
    
    searchContainer.parentNode.insertBefore(filterSection, searchContainer.nextSibling);
}

/**
 * Filter products by category
 * @param {string} category - Category to filter by
 * @param {Element} btn - Button element that triggered the filter (optional)
 */
function filterProducts(category, btn) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn && btn.classList) {
        btn.classList.add('active');
    }
    
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
    currentProductIndex = 0;
}

/**
 * Set up product modal functionality
 */
function setupModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    
    const closeBtn = document.getElementById('closeModal');
    const prevBtn = document.getElementById('prevProduct');
    const nextBtn = document.getElementById('nextProduct');
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', showPreviousProduct);
    if (nextBtn) nextBtn.addEventListener('click', showNextProduct);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        // use class presence to check modal visibility
        if (modal.classList.contains('show')) {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') showPreviousProduct();
            if (e.key === 'ArrowRight') showNextProduct();
        }
    });
}

/**
 * Open product modal with detailed view
 * @param {number} productId - ID of product to display
 */
function openModal(productId) {
    // Ensure filteredProducts includes the product (fallback to full list)
    if (!filteredProducts || filteredProducts.length === 0) filteredProducts = [...products];
    const productIndex = filteredProducts.findIndex(p => p.id === productId);
    if (productIndex === -1) {
        // fallback: find in full products and set filteredProducts to full list
        const fullIndex = products.findIndex(p => p.id === productId);
        if (fullIndex === -1) return;
        filteredProducts = [...products];
        currentProductIndex = fullIndex;
    } else {
        currentProductIndex = productIndex;
    }
    updateModalContent();
    
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.style.display = 'block';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

/**
 * Close product modal
 */
function closeModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.style.display = 'none';
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

/**
 * Update modal content with current product details
 */
function updateModalContent() {
    const product = filteredProducts[currentProductIndex];
    const modalContent = document.getElementById('modalProductContent');
    
    if (!modalContent || !product) return;
    
    modalContent.innerHTML = `
        <div class="modal-product">
            <div class="modal-image">
                <img src="${product.image}" alt="${product.name}" class="modal-product-img" onerror="this.src='./assets/placeholder.jpg'">
            </div>
            <div class="modal-details">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                ${!product.inStock ? `<div class="product-badge out-of-stock">Out of Stock</div>` : ''}
                <h2 class="modal-title">${product.name}</h2>
                <div class="modal-price">
                    R${product.price}
                    ${product.oldPrice ? `<span class="product-old-price">R${product.oldPrice}</span>` : ''}
                </div>
                <p class="modal-description">${product.description}</p>
                
                <div class="modal-features">
                    <h4>Features:</h4>
                    <ul>
                        ${product.features.map(feature => `
                            <li><i class="fas fa-check"></i> ${feature}</li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="product-meta">
                    <span class="product-category">${product.category}</span>
                    <span class="product-rating">
                        <i class="fas fa-star"></i> ${product.rating}
                    </span>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-primary" id="modalAddToCartBtn" ${!product.inStock ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary" id="modalContinueBtn">
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // attach listeners to new buttons
    const modalAddBtn = document.getElementById('modalAddToCartBtn');
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            addToCart(product.id);
            closeModal();
        });
    }
    const modalContinueBtn = document.getElementById('modalContinueBtn');
    if (modalContinueBtn) modalContinueBtn.addEventListener('click', closeModal);
    
    updateModalNavigation();
}

/**
 * Update modal navigation buttons state
 */
function updateModalNavigation() {
    const prevBtn = document.getElementById('prevProduct');
    const nextBtn = document.getElementById('nextProduct');
    
    if (prevBtn) prevBtn.disabled = currentProductIndex === 0;
    if (nextBtn) nextBtn.disabled = currentProductIndex === (filteredProducts ? filteredProducts.length - 1 : 0);
}

/**
 * Show previous product in modal
 */
function showPreviousProduct() {
    if (currentProductIndex > 0) {
        currentProductIndex--;
        updateModalContent();
    }
}

/**
 * Show next product in modal
 */
function showNextProduct() {
    if (currentProductIndex < filteredProducts.length - 1) {
        currentProductIndex++;
        updateModalContent();
    }
}

// ===== ABOUT PAGE FUNCTIONALITY =====
/**
 * Initialize about page specific functionality
 */
function initAboutPage() {
    setupTeamMembers();
    setupValueAnimations();
    addBreadcrumb('About Us');
}

/**
 * Set up team member interactivity
 */
function setupTeamMembers() {
    // Add team member interactivity
    document.querySelectorAll('.value-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * Set up value animations with intersection observer
 */
function setupValueAnimations() {
    const values = document.querySelectorAll('.value-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });
    
    values.forEach(value => {
        value.style.opacity = '0';
        observer.observe(value);
    });
}

// ===== CONTACT PAGE FUNCTIONALITY =====
/**
 * Initialize contact page specific functionality
 */
function initContactPage() {
    setupContactForm();
    setupMap();
    addQuickActions();
    addBreadcrumb('Contact Us');
}

/**
 * Set up contact form with validation
 */
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>Message Sent Successfully!</h3>
        <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
    `;
    successMessage.style.display = 'none';
    
    contactForm.parentNode.insertBefore(successMessage, contactForm);
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
            }
            
            // Simulate form submission
            setTimeout(() => {
                successMessage.style.display = 'block';
                contactForm.reset();
                if (submitBtn) {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 2000);
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

/**
 * Validate entire contact form
 * @returns {boolean} True if form is valid
 */
function validateContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return false;
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * Validate individual form field
 * @param {Event|Object} e - Input event or object with target
 * @returns {boolean} True if field is valid
 */
function validateField(e) {
    const field = e && e.target ? e.target : null;
    if (!field) return true;
    const value = field.value.trim();
    const formGroup = field.closest('.form-group');
    let isValid = true;
    
    clearFieldError({ target: field });
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        showFieldError(field, 'This field is required');
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        showFieldError(field, 'Please enter a valid email address');
    }
    
    if (field.type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        showFieldError(field, 'Please enter a valid phone number');
    }
    
    if (isValid && formGroup) {
        formGroup.classList.add('success');
    }
    
    return isValid;
}

/**
 * Clear field error state
 * @param {Event|Object} e - Input event or object with target
 */
function clearFieldError(e) {
    const field = e && e.target ? e.target : null;
    if (!field) return;
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    formGroup.classList.remove('error', 'success');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

/**
 * Show field error message
 * @param {Element} field - Form field element
 * @param {string} message - Error message
 */
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    formGroup.classList.add('error');
    
    const existing = formGroup.querySelector('.error-message');
    if (existing) existing.remove();
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    formGroup.appendChild(errorElement);
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone number is valid
 */
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

/**
 * Set up map functionality
 */
function setupMap() {
    // Map is already embedded, just add some interactivity
    const mapIframe = document.querySelector('.map-container iframe');
    if (mapIframe) {
        mapIframe.addEventListener('load', function() {
            console.log('Map loaded successfully');
        });
    }
}

/**
 * Add quick action buttons for contact methods
 */
function addQuickActions() {
    const contactInfo = document.querySelector('.contact-info');
    if (!contactInfo) return;
    
    const quickActions = document.createElement('div');
    quickActions.className = 'quick-actions';
    quickActions.innerHTML = `
        <a href="tel:0769731104" class="action-btn">
            <i class="fas fa-phone"></i>
            Call Now
        </a>
        <a href="https://wa.me/2769731104" class="action-btn" target="_blank" rel="noopener">
            <i class="fab fa-whatsapp"></i>
            WhatsApp
        </a>
        <a href="mailto:info@catherinebakery.co.za" class="action-btn">
            <i class="fas fa-envelope"></i>
            Email Us
        </a>
        <a href="https://maps.google.com/?q=54+Church+Street,Polokwane,0699" class="action-btn" target="_blank" rel="noopener">
            <i class="fas fa-directions"></i>
            Get Directions
        </a>
    `;
    
    // Add quick actions styles if not already added
    if (!document.querySelector('#quick-actions-styles')) {
        const styles = document.createElement('style');
        styles.id = 'quick-actions-styles';
        styles.textContent = `
            .quick-actions {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
                margin: 2rem 0;
            }
            .action-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                padding: 1rem;
                background: linear-gradient(135deg, var(--warm-light) 0%, var(--warm-accent) 100%);
                color: var(--dark);
                text-decoration: none;
                border-radius: 10px;
                font-weight: 600;
                transition: var(--transition);
                border: 2px solid transparent;
            }
            .action-btn:hover {
                background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
                color: var(--white);
                transform: translateY(-3px);
                box-shadow: 0 5px 15px rgba(139, 69, 19, 0.3);
            }
        `;
        document.head.appendChild(styles);
    }
    
    contactInfo.parentNode.insertBefore(quickActions, contactInfo.nextSibling);
}

// ===== ENQUIRY PAGE FUNCTIONALITY =====
/**
 * Initialize enquiry page specific functionality
 */
function initEnquiryPage() {
    setupMultiStepForm();
    setupFormValidation();
    setupDynamicFields();
    addBreadcrumb('Enquiry');
}

/* =======
   Utility / Missing stubs to avoid runtime errors
   - Implementations are minimal to keep pages functional.
   ======= */

/**
 * Add breadcrumb element (safe no-op if not needed)
 * @param {string} title
 */
function addBreadcrumb(title) {
    try {
        const mainContainer = document.querySelector('main .container') || document.querySelector('.container');
        if (!mainContainer) return;
        // if a breadcrumb already exists, update it
        let crumb = document.querySelector('.page-breadcrumb');
        if (!crumb) {
            crumb = document.createElement('div');
            crumb.className = 'page-breadcrumb';
            crumb.style.marginBottom = '1rem';
            crumb.style.fontSize = '0.95rem';
            crumb.style.color = 'var(--dark)';
            mainContainer.insertBefore(crumb, mainContainer.firstChild);
        }
        crumb.textContent = title;
    } catch (err) {
        // fail silently
        console.warn('addBreadcrumb error', err);
    }
}

/**
 * Minimal multi-step form setup (stub)
 * Implement full behaviour as needed later.
 */
function setupMultiStepForm() {
    // look for multi-step form markup and ensure basic navigation works
    const steps = document.querySelectorAll('.form-step');
    if (!steps.length) return;
    let current = 0;
    steps.forEach((s, i) => s.classList.toggle('active', i === current));
    document.querySelectorAll('.form-navigation .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // basic behaviour handled by specific page scripts if required
        });
    });
}

/**
 * Minimal form validation setup for enquiry page (stub)
 */
function setupFormValidation() {
    // reuse contact form validators where possible
    const form = document.querySelector('.enquiry-form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Enquiry submitted (demo).', 'success');
        form.reset();
    });
}

/**
 * Minimal dynamic fields setup for enquiry page (stub)
 */
function setupDynamicFields() {
    // placeholder
}

// ...existing code...

// ===== WEBSITE INITIALIZATION =====
// Initialize website when DOM is fully loaded
document.addEventListener('DOMContentLoaded', async function() {
    // Try to load an images mapping file (assets/images.json) so product.image paths can be overridden.
    // This allows you to maintain images in assets/products/ and map them by product id or name.
    try {
        await loadImageMap();
    } catch (err) {
        // fail silently — site will use default paths bundled in products[]
        console.warn('loadImageMap failed', err);
    }

    initializeWebsite();
    
    // Page-specific initializations based on current page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        initHomePage();
    } else if (window.location.pathname.includes('products.html')) {
        initProductsPage();
    } else if (window.location.pathname.includes('about.html')) {
        initAboutPage();
    } else if (window.location.pathname.includes('contact.html')) {
        initContactPage();
    } else if (window.location.pathname.includes('enquiry.html')) {
        initEnquiryPage();
    }
});

// ...existing code...

/* ===== Image mapping loader =====
   Place a JSON file at assets/images.json with a structure like:
   {
     "1": "assets/products/chocolate-cake.jpg",
     "2": "assets/products/artisan-bread.jpg",
     "Chocolate Cake": "assets/products/chocolate-cake.jpg"
   }
   The loader will attempt several relative locations and override products[].image when a mapping exists.
*/
async function loadImageMap() {
    const candidatePaths = [
        '/assets/images.json',
        'assets/images.json',
        './assets/images.json',
        '../assets/images.json',
        '../../assets/images.json'
    ];

    let mapping = null;

    for (const p of candidatePaths) {
        try {
            const resp = await fetch(p, { cache: 'no-store' });
            if (!resp.ok) continue;
            const json = await resp.json();
            if (json && typeof json === 'object' && Object.keys(json).length > 0) {
                mapping = json;
                console.info('Images mapping loaded from', p);
                break;
            }
        } catch (err) {
            // try next path
        }
    }

    if (!mapping) return;

    products.forEach(prod => {
        const idKey = String(prod.id);
        if (mapping[idKey]) {
            prod.image = mapping[idKey];
            return;
        }

        if (mapping[prod.name]) {
            prod.image = mapping[prod.name];
            return;
        }

        const lowerName = prod.name.toLowerCase();
        if (mapping[lowerName]) {
            prod.image = mapping[lowerName];
            return;
        }
    });
}
// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
    const refreshBtn = document.getElementById('refreshImagesBtn');
    if (refreshBtn && typeof loadImageMap === 'function') {
        refreshBtn.addEventListener('click', async () => {
            try {
                await loadImageMap();
                if (typeof displayProducts === 'function') {
                    displayProducts(filteredProducts && filteredProducts.length ? filteredProducts : products);
                }
                if (typeof showNotification === 'function') showNotification('Image mappings reloaded', 'success');
            } catch (err) {
                if (typeof showNotification === 'function') showNotification('Failed to reload image mappings', 'error');
            }
        });
    }
});
