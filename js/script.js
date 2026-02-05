// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // In a real application, you would send the form data to a server here
        // For this static example, we'll just show a success message
        
        // Show success message
        showFormMessage('Thank you for your inquiry! Our adventure specialist will contact you within 24 hours.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Scroll to the success message
        document.getElementById('formMessage').scrollIntoView({ behavior: 'smooth' });
    });
}

// Show form message
function showFormMessage(text, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = 'form-message';
    }, 5000);
}

// Custom Pricing Calculator
function initPricingCalculator() {
    const weekOptions = document.querySelectorAll('.week-option');
    const customWeeksInput = document.getElementById('customWeeks');
    const groupSizeSelect = document.getElementById('groupSize');
    const accommodationOptions = document.querySelectorAll('.acc-option');
    const addonCheckboxes = document.querySelectorAll('.addon-checkbox');
    const bookCustomBtn = document.getElementById('bookCustom');
    
    // Price variables
    let basePricePerWeek = 799;
    let selectedWeeks = 1;
    let groupSize = 2;
    let accommodationLevel = 'standard';
    let photographyAddon = false;
    let languageAddon = false;
    let equipmentAddon = false;
    
    // Update price function
    function updatePrice() {
        // Calculate base price
        let totalBasePrice = basePricePerWeek * selectedWeeks;
        
        // Apply group discounts
        let groupDiscount = 0;
        if (groupSize >= 4 && groupSize < 8) {
            groupDiscount = totalBasePrice * 0.10; // 10% discount
        } else if (groupSize >= 8 && groupSize < 15) {
            groupDiscount = totalBasePrice * 0.15; // 15% discount
        } else if (groupSize >= 15) {
            groupDiscount = totalBasePrice * 0.20; // 20% discount
        }
        
        // Accommodation upgrade cost
        let accommodationUpgrade = 0;
        if (accommodationLevel === 'comfort') {
            accommodationUpgrade = 150 * selectedWeeks;
        } else if (accommodationLevel === 'luxury') {
            accommodationUpgrade = 300 * selectedWeeks;
        }
        
        // Add-on costs
        let addonsCost = 0;
        if (photographyAddon) addonsCost += 299;
        if (languageAddon) addonsCost += (199 * selectedWeeks);
        if (equipmentAddon) addonsCost += (150 * selectedWeeks);
        
        // Calculate final price per person
        let pricePerPerson = totalBasePrice - groupDiscount + accommodationUpgrade + addonsCost;
        
        // Update display
        document.getElementById('basePrice').textContent = 'PKR ' + totalBasePrice;
        document.getElementById('groupDiscount').textContent = '-PKR ' + groupDiscount;
        document.getElementById('accommodationUpgrade').textContent = '+PKR ' + accommodationUpgrade;
        document.getElementById('addOns').textContent = '+PKR ' + addonsCost;
        document.getElementById('totalPrice').textContent = 'PKR ' + pricePerPerson.toFixed(0);
        
        // Group total
        let groupTotal = pricePerPerson * groupSize;
        document.getElementById('groupTotal').textContent = 'PKR ' + groupTotal.toFixed(0);
    }
    
    // Week selection
    weekOptions.forEach(option => {
        option.addEventListener('click', () => {
            weekOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            selectedWeeks = parseInt(option.dataset.weeks);
            customWeeksInput.value = selectedWeeks;
            updatePrice();
        });
    });
    
    // Custom weeks input
    if (customWeeksInput) {
        customWeeksInput.addEventListener('change', () => {
            const value = parseInt(customWeeksInput.value);
            if (value >= 1 && value <= 20) {
                selectedWeeks = value;
                weekOptions.forEach(opt => opt.classList.remove('active'));
                updatePrice();
            }
        });
        
        customWeeksInput.addEventListener('input', () => {
            const value = parseInt(customWeeksInput.value);
            if (value >= 1 && value <= 20) {
                selectedWeeks = value;
                weekOptions.forEach(opt => opt.classList.remove('active'));
                updatePrice();
            }
        });
    }
    
    // Group size selection
    if (groupSizeSelect) {
        groupSizeSelect.addEventListener('change', () => {
            groupSize = parseInt(groupSizeSelect.value);
            updatePrice();
        });
    }
    
    // Accommodation selection
    accommodationOptions.forEach(option => {
        option.addEventListener('click', () => {
            accommodationOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            accommodationLevel = option.dataset.level;
            updatePrice();
        });
    });
    
    // Add-ons selection
    addonCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox.id === 'photography') {
                photographyAddon = checkbox.checked;
            } else if (checkbox.id === 'language') {
                languageAddon = checkbox.checked;
            } else if (checkbox.id === 'equipment') {
                equipmentAddon = checkbox.checked;
            }
            updatePrice();
        });
    });
    
    // Book custom package button
    if (bookCustomBtn) {
        bookCustomBtn.addEventListener('click', () => {
            // Calculate final price for confirmation
            let totalBasePrice = basePricePerWeek * selectedWeeks;
            let groupDiscount = 0;
            if (groupSize >= 4 && groupSize < 8) {
                groupDiscount = totalBasePrice * 0.10;
            } else if (groupSize >= 8 && groupSize < 15) {
                groupDiscount = totalBasePrice * 0.15;
            } else if (groupSize >= 15) {
                groupDiscount = totalBasePrice * 0.20;
            }
            
            let accommodationUpgrade = 0;
            if (accommodationLevel === 'comfort') {
                accommodationUpgrade = 150 * selectedWeeks;
            } else if (accommodationLevel === 'luxury') {
                accommodationUpgrade = 300 * selectedWeeks;
            }
            
            let addonsCost = 0;
            if (photographyAddon) addonsCost += 299;
            if (languageAddon) addonsCost += (199 * selectedWeeks);
            if (equipmentAddon) addonsCost += (150 * selectedWeeks);
            
            let pricePerPerson = totalBasePrice - groupDiscount + accommodationUpgrade + addonsCost;
            let groupTotal = pricePerPerson * groupSize;
            
            // Create summary message
            const summary = `
Custom Package Summary:
- Duration: PKR {selectedWeeks} weekPKR {selectedWeeks > 1 ? 's' : ''}
- Group Size: PKR {groupSize} personPKR {groupSize > 1 ? 's' : ''}
- Accommodation: PKR {accommodationLevel.charAt(0).toUpperCase() + accommodationLevel.slice(1)}
- Add-ons: PKR {photographyAddon ? 'Photography, ' : ''}PKR {languageAddon ? 'Language Assistant, ' : ''}PKR {equipmentAddon ? 'Premium Equipment' : ''}PKR {!photographyAddon && !languageAddon && !equipmentAddon ? 'None' : ''}
- Price per person: PKR PKR {pricePerPerson.toFixed(0)}
- Total for group: PKR PKR {groupTotal.toFixed(0)}
            `;
            
            alert(summary + "\n\nYou will be redirected to the contact page to complete your booking.");
            window.location.href = 'contact.html';
        });
    }
    
    // Initialize price on page load
    updatePrice();
}

// Gallery Filtering
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Gallery Lightbox
function initLightbox() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const lightbox = document.getElementById('lightbox');
    const closeLightbox = document.querySelector('.close-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const imageCounter = document.getElementById('image-counter');
    
    let currentImageIndex = 0;
    const galleryImages = Array.from(viewButtons).map(btn => ({
        src: btn.dataset.image,
        title: btn.dataset.title,
        desc: btn.dataset.desc
    }));
    
    // Open lightbox
    viewButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            currentImageIndex = index;
            updateLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });
    
    // Close lightbox
    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Previous image
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightbox();
    });
    
    // Next image
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightbox();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        } else if (e.key === 'ArrowLeft') {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            updateLightbox();
        } else if (e.key === 'ArrowRight') {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            updateLightbox();
        }
    });
    
    function updateLightbox() {
        const image = galleryImages[currentImageIndex];
        lightboxImg.src = 'assets/' + image.src;
        lightboxImg.alt = image.title;
        lightboxTitle.textContent = image.title;
        lightboxDesc.textContent = image.desc;
        imageCounter.textContent = `PKR {currentImageIndex + 1} of PKR {galleryImages.length}`;
    }
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize pricing calculator if on services page
    if (window.location.pathname.includes('services.html')) {
        initPricingCalculator();
    }
    
    // Initialize gallery if on gallery page
    if (window.location.pathname.includes('gallery.html')) {
        initGalleryFilter();
        initLightbox();
    }
    
    // Initialize FAQ if on contact page
    if (window.location.pathname.includes('contact.html')) {
        initFAQ();
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Newsletter Form Submission
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            alert('Thank you for subscribing to our adventure newsletter!');
            emailInput.value = '';
        }
    });
});