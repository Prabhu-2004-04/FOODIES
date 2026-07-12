/* ==========================================================================
   Foodies - Premium Food Delivery Javascript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize common components
    initStickyNavbar();
    initMobileMenu();
    initActiveNavHighlight();
    initScrollToTop();
    initCartSystem();
    initScrollFadeIn();
    
    // Page-specific initializations
    if (document.querySelector('.hero-slider')) {
        initHeroSlider();
    }
    if (document.querySelector('.menu-grid')) {
        initMenuFiltersAndSearch();
    }
    if (document.getElementById('contact-form')) {
        initContactFormValidation();
    }
    if (document.querySelector('.copy-btn')) {
        initCouponCopySystem();
    }
});

/* ==========================================================================
   1. Sticky Navbar
   ========================================================================== */
function initStickyNavbar() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
}

/* ==========================================================================
   2. Mobile Hamburger Menu Toggle
   ========================================================================== */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = menuToggle.querySelector('i');
    
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Toggle FontAwesome icons between bars and times
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
}

/* ==========================================================================
   3. Active Navigation Link Highlight
   ========================================================================== */
function initActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    
    // Get the filename from pathname (e.g. "menu.html")
    const filename = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Remove active class first
        link.classList.remove('active');
        
        // Add active class if it matches
        if (filename === linkHref || (filename === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ==========================================================================
   4. Scroll to Top Behavior
   ========================================================================== */
function initScrollToTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   5. Hero Image Slider (Fading Effect)
   ========================================================================== */
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Show specific slide
    function showSlide(index) {
        // Handle wrap around limits
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }
        
        // Toggle active states
        slides.forEach((slide, idx) => {
            if (idx === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Next slide trigger
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Previous slide trigger
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    // Auto-sliding initialization
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }
    
    // Event listeners for controls
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }
    
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            resetAutoSlide();
        });
    });
    
    // Initialize auto slide
    startAutoSlide();
}

/* ==========================================================================
   6. Shopping Cart & Drawer System (LocalStorage)
   ========================================================================== */
function initCartSystem() {
    const cartIconBtn = document.querySelector('.cart-icon-btn');
    const cartOverlay = document.querySelector('.cart-drawer-overlay');
    const cartCloseBtn = document.querySelector('.cart-close-btn');
    const cartBody = document.querySelector('.cart-drawer-body');
    const cartTotalVal = document.querySelector('.total-price');
    const checkoutBtn = document.querySelector('.cart-checkout-btn');
    
    // Retrieve cart items from LocalStorage
    let cart = JSON.parse(localStorage.getItem('foodies_cart')) || [];
    
    // Synchronize badges and drawer items on load
    updateCartUI();
    
    // Toggle Drawer Open/Close
    if (cartIconBtn) {
        cartIconBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartOverlay.classList.add('open');
            renderCartDrawer();
        });
    }
    
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', () => {
            cartOverlay.classList.remove('open');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove('open');
            }
        });
    }
    
    // Listen to "Add to Cart" clicks (using event delegation for flexibility)
    document.addEventListener('click', (e) => {
        const addBtn = e.target.closest('.add-to-cart-btn') || e.target.closest('.add-to-cart-action');
        if (addBtn) {
            e.preventDefault();
            const id = addBtn.getAttribute('data-id');
            const name = addBtn.getAttribute('data-name');
            const price = parseFloat(addBtn.getAttribute('data-price'));
            const image = addBtn.getAttribute('data-image');
            
            addToCart({ id, name, price, image });
        }
    });
    
    // Main Add Item function
    function addToCart(item) {
        // Check if item already exists in the cart
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }
        
        // Save back to LocalStorage
        saveCart();
        updateCartUI();
        showToast(`${item.name} added to cart!`, 'success');
        
        // Animate badge
        const badge = document.querySelector('.cart-badge');
        if (badge) {
            badge.style.transform = 'scale(1.4)';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 300);
        }
    }
    
    // Update Quantity in Cart
    window.changeQty = function(id, action) {
        const item = cart.find(cartItem => cartItem.id === id);
        if (item) {
            if (action === 'increase') {
                item.quantity += 1;
            } else if (action === 'decrease') {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    cart = cart.filter(cartItem => cartItem.id !== id);
                }
            }
            saveCart();
            updateCartUI();
            renderCartDrawer();
        }
    };
    
    // Remove Item from Cart
    window.removeFromCart = function(id) {
        const item = cart.find(cartItem => cartItem.id === id);
        cart = cart.filter(cartItem => cartItem.id !== id);
        saveCart();
        updateCartUI();
        renderCartDrawer();
        if (item) {
            showToast(`${item.name} removed from cart.`, 'info');
        }
    };
    
    // Save Cart to LocalStorage
    function saveCart() {
        localStorage.setItem('foodies_cart', JSON.stringify(cart));
    }
    
    // Update Badge and subtotal
    function updateCartUI() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        // Update badges
        const badges = document.querySelectorAll('.cart-badge');
        badges.forEach(badge => {
            badge.textContent = totalItems;
        });
        
        // Subtotal calculation
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        if (cartTotalVal) {
            cartTotalVal.textContent = `$${subtotal.toFixed(2)}`;
        }
    }
    
    // Render HTML inside Drawer
    function renderCartDrawer() {
        if (!cartBody) return;
        
        if (cart.length === 0) {
            cartBody.innerHTML = `
                <div class="cart-empty-state">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Your cart is empty.</p>
                    <p style="font-size: 0.8rem; margin-top: 5px; color: var(--light-text);">Add some delicious food to satisfy your cravings!</p>
                </div>
            `;
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }
        
        if (checkoutBtn) checkoutBtn.disabled = false;
        
        let htmlContent = '';
        cart.forEach(item => {
            htmlContent += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-detail">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="changeQty('${item.id}', 'decrease')">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="changeQty('${item.id}', 'increase')">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        });
        
        cartBody.innerHTML = htmlContent;
    }
    
    // Checkout Action
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            showToast("Order placed successfully! Delicious food is on the way. 🚀", "success");
            cart = [];
            saveCart();
            updateCartUI();
            renderCartDrawer();
            setTimeout(() => {
                cartOverlay.classList.remove('open');
            }, 1500);
        });
    }
}

/* ==========================================================================
   7. Toast Notification Utility
   ========================================================================== */
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Check type to assign icon
    let iconClass = 'fa-info-circle';
    if (type === 'success') iconClass = 'fa-check-circle';
    if (type === 'error') iconClass = 'fa-exclamation-triangle';
    
    toast.innerHTML = `
        <i class="fas ${iconClass}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Automatically remove toast after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/* ==========================================================================
   8. Search & Category Filters (Menu Sub-page)
   ========================================================================== */
function initMenuFiltersAndSearch() {
    const searchInput = document.getElementById('menu-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const foodCards = document.querySelectorAll('.food-card');
    const menuGrid = document.querySelector('.menu-grid');
    
    let activeCategory = 'all';
    let searchQuery = '';
    
    // Listen to Search query
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            filterMenu();
        });
    }
    
    // Listen to category filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active classes on buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            activeCategory = btn.getAttribute('data-category');
            filterMenu();
        });
    });
    
    // Filter function
    function filterMenu() {
        let visibleCount = 0;
        
        foodCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardName = card.querySelector('.food-title').textContent.toLowerCase();
            
            const matchesCategory = (activeCategory === 'all' || cardCategory === activeCategory);
            const matchesSearch = cardName.includes(searchQuery);
            
            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Remove existing "No Results" message if any
        const existingNoResults = document.querySelector('.no-results');
        if (existingNoResults) {
            existingNoResults.remove();
        }
        
        // Show "No Results" state if visibleCount is 0
        if (visibleCount === 0 && menuGrid) {
            const noResultsMsg = document.createElement('div');
            noResultsMsg.className = 'no-results fade-in appear';
            noResultsMsg.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No Items Found</h3>
                <p>We couldn't find anything matching "${searchQuery}". Please try another search or check your filters.</p>
            `;
            menuGrid.appendChild(noResultsMsg);
        }
    }
}

/* ==========================================================================
   9. Contact Form Basic Validation
   ========================================================================== */
function initContactFormValidation() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Select form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        
        // Validate Name
        if (nameInput.value.trim() === '') {
            showInputError(nameInput, 'Please enter your name');
            isValid = false;
        } else {
            clearInputError(nameInput);
        }
        
        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            showInputError(emailInput, 'Please enter your email address');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showInputError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearInputError(emailInput);
        }
        
        // Validate Subject
        if (subjectInput.value.trim() === '') {
            showInputError(subjectInput, 'Please enter a subject');
            isValid = false;
        } else {
            clearInputError(subjectInput);
        }
        
        // Validate Message
        if (messageInput.value.trim() === '') {
            showInputError(messageInput, 'Please enter your message');
            isValid = false;
        } else {
            clearInputError(messageInput);
        }
        
        // If form is valid, trigger success feedback
        if (isValid) {
            showToast("Message sent successfully! We will get back to you soon.", "success");
            contactForm.reset();
        }
    });
    
    function showInputError(input, message) {
        input.classList.add('error');
        const formGroup = input.parentElement;
        let errorMessage = formGroup.querySelector('.error-message');
        
        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.className = 'error-message';
            formGroup.appendChild(errorMessage);
        }
        
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }
    
    function clearInputError(input) {
        input.classList.remove('error');
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }
}

/* ==========================================================================
   10. Offers Code Copy System
   ========================================================================== */
function initCouponCopySystem() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const codeEl = btn.closest('.offer-code').querySelector('span');
            const codeText = codeEl.textContent;
            
            // Clipboard API to copy text
            navigator.clipboard.writeText(codeText)
                .then(() => {
                    showToast(`Coupon code "${codeText}" copied to clipboard!`, 'success');
                    
                    // Visual feedback on copy icon
                    btn.classList.remove('fa-copy');
                    btn.classList.add('fa-check');
                    btn.style.color = 'var(--success-color)';
                    
                    setTimeout(() => {
                        btn.classList.remove('fa-check');
                        btn.classList.add('fa-copy');
                        btn.style.color = '';
                    }, 2000);
                })
                .catch(err => {
                    showToast("Failed to copy code. Please copy manually.", 'error');
                });
        });
    });
}

/* ==========================================================================
   11. Scroll Fade-in (Intersection Observer)
   ========================================================================== */
function initScrollFadeIn() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // Viewport
            rootMargin: '0px',
            threshold: 0.15 // Triggers when 15% of the element is visible
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target); // Stop tracking once visible
                }
            });
        }, observerOptions);
        
        fadeElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        fadeElements.forEach(el => el.classList.add('appear'));
    }
}
