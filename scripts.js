/* ================================================
   REAL ESTATE LANDING PAGE - JAVASCRIPT
   ================================================

   TABLE OF CONTENTS:
   1. Sample Property Data
   2. Mobile Menu Toggle
   3. Smooth Scrolling Navigation
   4. Property Rendering
   5. Search & Filter Functionality
   6. Property Modal
   7. Contact Form Validation
   8. Intersection Observer (Fade-in animations)
   9. Initialization
   ================================================ */

/* ================================================
   1. SAMPLE PROPERTY DATA ARRAY
   ================================================ */

const properties = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        location: "Manhattan, New York",
        price: 850000,
        area: 1200,
        beds: 2,
        baths: 2,
        type: "apartment",
        images: [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Stunning modern apartment in the heart of Manhattan with breathtaking city views. Features include hardwood floors, stainless steel appliances, and floor-to-ceiling windows. Walking distance to Central Park and major subway lines."
    },
    {
        id: 2,
        title: "Luxury Beachfront Villa",
        location: "Malibu, California",
        price: 2500000,
        area: 3500,
        beds: 4,
        baths: 4,
        type: "villa",
        images: [
            "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2131652/pexels-photo-2131652.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Exclusive beachfront villa with direct ocean access. This architectural masterpiece offers panoramic ocean views, infinity pool, private beach access, and state-of-the-art smart home technology. Perfect for luxury living."
    },
    {
        id: 3,
        title: "Charming Suburban House",
        location: "Austin, Texas",
        price: 475000,
        area: 2200,
        beds: 3,
        baths: 2,
        type: "house",
        images: [
            "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Beautiful family home in a quiet neighborhood with excellent schools. Features a spacious backyard, updated kitchen with granite countertops, open floor plan, and two-car garage. Perfect for growing families."
    },
    {
        id: 4,
        title: "Contemporary Downtown Condo",
        location: "Chicago, Illinois",
        price: 625000,
        area: 1500,
        beds: 2,
        baths: 2,
        type: "condo",
        images: [
            "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2290753/pexels-photo-2290753.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Sophisticated condo in a premier downtown building. Enjoy modern amenities including 24/7 concierge, fitness center, and rooftop terrace. Walking distance to restaurants, shopping, and entertainment."
    },
    {
        id: 5,
        title: "Spacious Family House",
        location: "Seattle, Washington",
        price: 725000,
        area: 2800,
        beds: 4,
        baths: 3,
        type: "house",
        images: [
            "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Immaculate family home with mountain views. Features include gourmet kitchen, master suite with spa-like bathroom, home office, and beautifully landscaped yard. Located in top-rated school district."
    },
    {
        id: 6,
        title: "Urban Loft Apartment",
        location: "Brooklyn, New York",
        price: 550000,
        area: 1100,
        beds: 1,
        baths: 1,
        type: "apartment",
        images: [
            "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=800",
            "https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800"
        ],
        description: "Stylish loft with exposed brick and high ceilings in trendy Brooklyn neighborhood. Open concept living space perfect for entertaining. Close to cafes, art galleries, and public transportation."
    }
];

/* ================================================
   2. MOBILE MENU TOGGLE
   ================================================ */

function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

/* ================================================
   3. SMOOTH SCROLLING NAVIGATION
   ================================================ */

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const browseBtn = document.getElementById('browse-properties');
    if (browseBtn) {
        browseBtn.addEventListener('click', () => {
            const listingsSection = document.getElementById('listings');
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = listingsSection.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    }
}

/* ================================================
   4. PROPERTY RENDERING
   ================================================ */

function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(price);
}

function createPropertyCard(property) {
    const card = document.createElement('article');
    card.className = 'property-card';
    card.innerHTML = `
        <img src="${property.images[0]}" alt="${property.title}" class="property-image">
        <div class="property-info">
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                ${property.location}
            </p>
            <div class="property-price">${formatPrice(property.price)}</div>
            <div class="property-details">
                <span class="property-detail">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="3" x2="9" y2="21"></line>
                    </svg>
                    ${property.area} sqft
                </span>
                <span class="property-detail">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9"></path>
                        <path d="M9 22V12h6v10M2 10.6L12 2l10 8.6"></path>
                    </svg>
                    ${property.beds} beds
                </span>
                <span class="property-detail">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                        <line x1="9" y1="9" x2="9.01" y2="9"></line>
                        <line x1="15" y1="9" x2="15.01" y2="9"></line>
                    </svg>
                    ${property.baths} baths
                </span>
            </div>
            <button class="btn btn-details" data-property-id="${property.id}">View Details</button>
        </div>
    `;

    return card;
}

function renderProperties(propertiesToRender) {
    const listingsGrid = document.getElementById('listings-grid');
    const noResults = document.getElementById('no-results');

    if (!listingsGrid) return;

    listingsGrid.innerHTML = '';

    if (propertiesToRender.length === 0) {
        noResults.style.display = 'block';
        listingsGrid.style.display = 'none';
    } else {
        noResults.style.display = 'none';
        listingsGrid.style.display = 'grid';

        propertiesToRender.forEach(property => {
            const card = createPropertyCard(property);
            listingsGrid.appendChild(card);
        });

        document.querySelectorAll('.btn-details').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const propertyId = parseInt(e.target.dataset.propertyId);
                openPropertyModal(propertyId);
            });
        });
    }
}

/* ================================================
   5. SEARCH & FILTER FUNCTIONALITY
   ================================================ */

function filterProperties() {
    const location = document.getElementById('search-location').value.toLowerCase();
    const type = document.getElementById('property-type').value.toLowerCase();
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;

    const filtered = properties.filter(property => {
        const matchesLocation = !location ||
            property.location.toLowerCase().includes(location) ||
            property.title.toLowerCase().includes(location);
        const matchesType = !type || property.type === type;
        const matchesPrice = property.price >= minPrice && property.price <= maxPrice;

        return matchesLocation && matchesType && matchesPrice;
    });

    renderProperties(filtered);
}

function initSearch() {
    const searchBtn = document.getElementById('search-btn');

    if (searchBtn) {
        searchBtn.addEventListener('click', filterProperties);
    }

    ['search-location', 'property-type', 'min-price', 'max-price'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    filterProperties();
                }
            });
        }
    });
}

/* ================================================
   6. PROPERTY MODAL
   ================================================ */

function openPropertyModal(propertyId) {
    const property = properties.find(p => p.id === propertyId);

    if (!property) return;

    const modal = document.getElementById('property-modal');
    const modalBody = document.getElementById('modal-body');

    const imagesHTML = property.images.map(img =>
        `<img src="${img}" alt="${property.title}">`
    ).join('');

    modalBody.innerHTML = `
        <div class="modal-images">
            ${imagesHTML}
        </div>
        <h2 class="modal-title">${property.title}</h2>
        <p class="modal-location">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: inline-block; vertical-align: middle; margin-right: 4px;">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${property.location}
        </p>
        <div class="modal-price">${formatPrice(property.price)}</div>
        <div class="modal-details">
            <div class="property-detail">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="9" y1="3" x2="9" y2="21"></line>
                </svg>
                <div>
                    <strong>${property.area} sqft</strong><br>
                    <span style="color: #767676; font-size: 0.9rem;">Living Area</span>
                </div>
            </div>
            <div class="property-detail">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9"></path>
                    <path d="M9 22V12h6v10M2 10.6L12 2l10 8.6"></path>
                </svg>
                <div>
                    <strong>${property.beds} Bedrooms</strong><br>
                    <span style="color: #767676; font-size: 0.9rem;">Spacious rooms</span>
                </div>
            </div>
            <div class="property-detail">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" y1="9" x2="9.01" y2="9"></line>
                    <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
                <div>
                    <strong>${property.baths} Bathrooms</strong><br>
                    <span style="color: #767676; font-size: 0.9rem;">Modern fixtures</span>
                </div>
            </div>
        </div>
        <div class="modal-description">
            <h3 style="margin-bottom: 12px; color: #1a1a1a;">About This Property</h3>
            <p>${property.description}</p>
        </div>
        <button class="btn btn-primary" style="width: 100%;">Schedule a Viewing</button>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePropertyModal() {
    const modal = document.getElementById('property-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function initModal() {
    const modal = document.getElementById('property-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    if (modalClose) {
        modalClose.addEventListener('click', closePropertyModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closePropertyModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closePropertyModal();
        }
    });
}

/* ================================================
   7. CONTACT FORM VALIDATION
   ================================================ */

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    const inputElement = document.getElementById(fieldId);

    if (errorElement) {
        errorElement.textContent = message;
    }

    if (inputElement) {
        inputElement.style.borderColor = 'var(--error-color)';
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    const inputElement = document.getElementById(fieldId);

    if (errorElement) {
        errorElement.textContent = '';
    }

    if (inputElement) {
        inputElement.style.borderColor = 'var(--border-color)';
    }
}

function validateForm() {
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    if (name.length < 2) {
        showError('name', 'Please enter a valid name (at least 2 characters)');
        isValid = false;
    } else {
        clearError('name');
    }

    const email = document.getElementById('email').value.trim();
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError('email');
    }

    const phone = document.getElementById('phone').value.trim();
    if (!validatePhone(phone)) {
        showError('phone', 'Please enter a valid phone number (at least 10 digits)');
        isValid = false;
    } else {
        clearError('phone');
    }

    const message = document.getElementById('message').value.trim();
    if (message.length < 10) {
        showError('message', 'Please enter a message (at least 10 characters)');
        isValid = false;
    } else {
        clearError('message');
    }

    return isValid;
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (validateForm()) {
                const successMessage = document.getElementById('success-message');
                successMessage.style.display = 'block';

                contactForm.reset();

                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });

        ['name', 'email', 'phone', 'message'].forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('input', () => {
                    clearError(fieldId);
                });
            }
        });
    }
}

/* ================================================
   8. INTERSECTION OBSERVER (Fade-in animations)
   ================================================ */

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.step-card, .property-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

/* ================================================
   9. INITIALIZATION - Called when DOM is ready
   ================================================ */

function init() {
    renderProperties(properties);
    initMobileMenu();
    initSmoothScrolling();
    initSearch();
    initModal();
    initContactForm();

    setTimeout(() => {
        initScrollAnimations();
    }, 100);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
