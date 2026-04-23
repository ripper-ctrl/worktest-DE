// Dummy Product Data with color-image mapping
const dummyProducts = [
    {
        id: 1,
        title: "Sony WH-1000XM4 Noise Cancelling Headphones",
        price: "$199",
        distance: "1.2 mi",
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
        delay: "0.1s",
        category: "Gadgets",
        description: "Industry leading noise canceling with Dual Noise Sensor technology. Next-level music with Edge-AI. Excellent condition, barely used.",
        condition: "Like New",
        seller: { name: "Alex Johnson", rating: "4.9" },
        accentColor: "#3b82f6", // Blue
        colors: [
            { color: "#000000", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80" }, // Black
            { color: "#e5e7eb", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80" }  // Silver
        ]
    },
    {
        id: 2,
        title: "Keychron K2 Wireless Mechanical Keyboard",
        price: "$65",
        distance: "0.8 mi",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
        delay: "0.2s",
        category: "Gadgets",
        description: "75% layout (84-key) RGB backlight Bluetooth mechanical keyboard. Aluminum frame. Comes with original box and cable.",
        condition: "Good",
        seller: { name: "Sarah Smith", rating: "4.7" },
        accentColor: "#ec4899", // Pink
        colors: [
            { color: "#374151", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80" }, // Dark Gray
            { color: "#ffffff", image: "https://images.unsplash.com/photo-1600100397608-f010f4ccbb71?auto=format&fit=crop&w=600&q=80" }  // White
        ]
    },
    {
        id: 3,
        title: "Minimalist Leather Smart Watch",
        price: "$120",
        distance: "2.5 mi",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        delay: "0.3s",
        category: "Fashion",
        description: "Elegant hybrid smartwatch with genuine leather strap. Tracks steps, sleep, and delivers notifications.",
        condition: "Brand New",
        seller: { name: "Watch Depot", rating: "5.0" },
        accentColor: "#f59e0b", // Amber
        colors: [
            { color: "#8b4513", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" }, // Brown
            { color: "#000000", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80" }  // Black
        ]
    },
    {
        id: 4,
        title: "Vintage 35mm Film Camera SLR",
        price: "$150",
        distance: "3.0 mi",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
        delay: "0.4s",
        category: "Gadgets",
        description: "Classic analog SLR camera. Fully tested and functional. Includes a 50mm f/1.8 lens. Perfect for photography enthusiasts.",
        condition: "Used",
        seller: { name: "Vintage Tech", rating: "4.8" },
        accentColor: "#10b981", // Emerald
        colors: [
            { color: "#c0c0c0", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80" } // Silver
        ]
    },
    {
        id: 5,
        title: "Modern Wooden Coffee Table",
        price: "$85",
        distance: "4.2 mi",
        image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=600&q=80",
        delay: "0.5s",
        category: "Furniture",
        description: "Solid oak coffee table with a minimalist design. Perfect for modern living rooms. Minor scratches on the bottom.",
        condition: "Good",
        seller: { name: "Home Goods", rating: "4.5" },
        accentColor: "#8b5cf6", // Violet
        colors: [
            { color: "#d2b48c", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=600&q=80" } // Wood
        ]
    },
    {
        id: 6,
        title: "Mountain Bike 21-Speed",
        price: "$250",
        distance: "1.5 mi",
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80",
        delay: "0.6s",
        category: "Sports",
        description: "Lightweight aluminum frame mountain bike. 21-speed Shimano gears, dual disc brakes. Ready for the trails.",
        condition: "Like New",
        seller: { name: "Mike Rider", rating: "4.9" },
        accentColor: "#ef4444", // Red
        colors: [
            { color: "#ef4444", image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80" }, // Red
            { color: "#000000", image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=600&q=80" }  // Black
        ]
    }
];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const categoryPills = document.querySelectorAll('.category-pill');
const searchInput = document.getElementById('search-input');

// View Elements
const allViews = document.querySelectorAll('.app-view');

// Modal Elements
const modal = document.getElementById('product-modal');
const modalBodyContent = document.getElementById('modal-body-content');
const closeModalBtn = document.querySelector('.close-modal');

// Toast Container
const toastContainer = document.getElementById('toast-container');

// State
let currentCategory = "All";
let currentSearch = "";
let isInitialLoad = true;

// Initialize the app
function init() {
    renderSkeletons(6);
    setupEventListeners();
    fetchProducts();
}

// Render loading skeletons
function renderSkeletons(count) {
    productGrid.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const skeletonHTML = `
            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-content">
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                    <div class="skeleton-line price"></div>
                </div>
            </div>
        `;
        productGrid.innerHTML += skeletonHTML;
    }
}

// Simulate API Fetch
function fetchProducts() {
    setTimeout(() => {
        isInitialLoad = false;
        filterAndRenderProducts();
    }, 1500);
}

// Filter and render
function filterAndRenderProducts() {
    let filtered = dummyProducts;
    
    // Category Filter
    if (currentCategory !== "All") {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    // Search Filter
    if (currentSearch.trim() !== "") {
        const term = currentSearch.toLowerCase();
        filtered = filtered.filter(p => p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
    }
    
    renderProducts(filtered);
}

// Render actual products
function renderProducts(products) {
    productGrid.innerHTML = ''; // Clear skeletons

    if (products.length === 0) {
        productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">No items found.</div>`;
        return;
    }

    products.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = product.delay;
        card.style.setProperty('--card-accent', product.accentColor);

        const cardColorsHTML = product.colors.map((colorObj, idx) => 
            `<div class="card-color-dot ${idx === 0 ? 'active' : ''}" 
                  style="background-color: ${colorObj.color};" 
                  data-img="${colorObj.image}"></div>`
        ).join('');

        card.innerHTML = `
            <div class="card-image">
                <img src="${product.colors[0].image}" alt="${product.title}" loading="lazy">
                <div class="card-colors">
                    ${cardColorsHTML}
                </div>
                <button class="favorite-btn icon-btn-click" aria-label="Add to favorites">
                    <i class="ph ph-heart"></i>
                </button>
                <div class="distance-badge">
                    <i class="ph ph-map-pin"></i>
                    ${product.distance}
                </div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${product.title}</h3>
                <span class="card-price">${product.price}</span>
            </div>
        `;

        // Inline color click logic
        const colorDots = card.querySelectorAll('.card-color-dot');
        const imgEl = card.querySelector('.card-image img');
        colorDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent modal from opening
                colorDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                imgEl.src = dot.getAttribute('data-img');
            });
        });

        // Click to open modal
        card.addEventListener('click', () => openModal(product));

        // Favorite button interaction
        const favBtn = card.querySelector('.favorite-btn');
        favBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent opening modal
            const icon = favBtn.querySelector('i');
            if (icon.classList.contains('ph-heart')) {
                icon.classList.replace('ph-heart', 'ph-heart-fill');
                icon.style.color = '#f43f5e';
                showToast("Added to favorites");
            } else {
                icon.classList.replace('ph-heart-fill', 'ph-heart');
                icon.style.color = '';
                showToast("Removed from favorites");
            }
        });

        productGrid.appendChild(card);
    });
}

// Modal Logic
function openModal(product) {
    // Generate color swatches HTML
    const colorsHTML = product.colors.map((colorObj, index) => 
        `<div class="color-swatch ${index === 0 ? 'active' : ''}" 
              style="background-color: ${colorObj.color};" 
              data-img="${colorObj.image}" 
              onclick="selectColor(this)"></div>`
    ).join('');

    modalBodyContent.innerHTML = `
        <div class="modal-info-row">
            <div>
                <h2 class="modal-title">${product.title}</h2>
                <div class="modal-price">${product.price}</div>
            </div>
        </div>
        
        <div class="modal-image-container">
            <img id="modal-main-img" src="${product.colors[0].image}" alt="${product.title}">
        </div>

        <div class="modal-info-row" style="margin-top: 10px;">
            <div class="seller-badge">
                <div class="seller-avatar">${product.seller.name.charAt(0)}</div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--text-primary); font-weight: 500;">${product.seller.name}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);"><i class="ph-fill ph-star" style="color: #fbbf24;"></i> ${product.seller.rating}</div>
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-size: 0.85rem; color: var(--text-secondary);">Condition</div>
                <div style="font-size: 0.95rem; color: var(--text-primary); font-weight: 500;">${product.condition}</div>
            </div>
        </div>

        <div>
            <h3 class="modal-section-title">Colors Available</h3>
            <div class="color-options">
                ${colorsHTML}
            </div>
        </div>

        <div>
            <h3 class="modal-section-title">Description</h3>
            <p class="modal-desc">${product.description}</p>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Global function for color selection in modal
window.selectColor = function(element) {
    // Update active class
    const swatches = element.parentElement.querySelectorAll('.color-swatch');
    swatches.forEach(s => s.classList.remove('active'));
    element.classList.add('active');

    // Update main modal image
    const newImgSrc = element.getAttribute('data-img');
    const mainImg = document.getElementById('modal-main-img');
    
    // Smooth transition
    mainImg.style.opacity = 0;
    setTimeout(() => {
        mainImg.src = newImgSrc;
        mainImg.onload = () => { mainImg.style.opacity = 1; };
    }, 200);
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// View Switching Logic
function switchView(viewId) {
    allViews.forEach(view => {
        view.classList.remove('active');
    });
    const targetView = document.getElementById(viewId);
    if(targetView) {
        targetView.classList.add('active');
        window.scrollTo(0, 0); // Scroll to top when switching views
    }
}

// Toast Notifications
function showToast(message, icon = 'ph-info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="ph ${icon}"></i> <span>${message}</span>`;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        if (toastContainer.contains(toast)) {
            toastContainer.removeChild(toast);
        }
    }, 3000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Category Selection
    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            categoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            
            currentCategory = pill.textContent.trim();
            if(!isInitialLoad) {
                renderSkeletons(4);
                setTimeout(filterAndRenderProducts, 500);
            }
        });
    });

    // Search Input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            if(!isInitialLoad) {
                filterAndRenderProducts();
            }
        });
    }

    // Modal Close
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Header & Generic Icons
    const allIconBtns = document.querySelectorAll('.app-header .icon-btn, .filter-btn, .section-header .text-btn');
    allIconBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const label = btn.getAttribute('aria-label') || btn.textContent.trim() || "Action";
            showToast(`${label} clicked`);
        });
    });

    // Bottom Nav - View Switching
    const navItems = document.querySelectorAll('.nav-item:not(.add-btn)');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Update UI Active State
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Switch View Based on Text
            const label = item.querySelector('span').textContent.toLowerCase();
            switchView(`view-${label}`);
        });
    });

    // Listing Modal Elements
    const listingModal = document.getElementById('listing-modal');
    const closeListingBtn = document.querySelector('.close-listing');
    const newListingForm = document.getElementById('new-listing-form');

    // Add Button in Bottom Nav
    const addBtn = document.querySelector('.add-btn');
    if (addBtn) {
        addBtn.addEventListener('click', (e) => {
            e.preventDefault();
            listingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close Listing Modal
    if (closeListingBtn) {
        closeListingBtn.addEventListener('click', () => {
            listingModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    if (listingModal) {
        listingModal.addEventListener('click', (e) => {
            if (e.target === listingModal) {
                listingModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Handle form submit
    if (newListingForm) {
        newListingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast("Publishing listing...", "ph-spinner-gap");
            setTimeout(() => {
                showToast("Listing published!", "ph-check-circle");
                listingModal.classList.remove('active');
                document.body.style.overflow = '';
                newListingForm.reset();
            }, 1500);
        });
    }

    // Modal Footer Buttons
    document.addEventListener('click', (e) => {
        if (e.target.id === 'buy-now-btn') {
            showToast("Processing payment...", "ph-spinner-gap");
            setTimeout(() => {
                showToast("Purchase Successful!", "ph-check-circle");
                closeModal();
            }, 1500);
        } else if (e.target.closest('.modal-footer .icon-btn-click')) {
            showToast("Opening chat with seller", "ph-chat-circle-dots");
        }
    });
}

// Add CSS transition for smooth image swapping
document.head.insertAdjacentHTML("beforeend", `<style>#modal-main-img { transition: opacity 0.2s ease; }</style>`);

// Start app
document.addEventListener('DOMContentLoaded', init);
