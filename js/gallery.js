/**
 * Vigil Kerala Foundation - Gallery Page Script
 * Author: Senior Frontend Developer
 * Description: Dynamically generates the gallery grid from a JavaScript object and provides lightbox controls.
 */

// Centralized Gallery Configuration Object
// Note: To add or remove images/categories, modify only this object.
const galleryData = {
    "Environmental Awareness": [
        "images/gallery/Environmental Awareness/1.jpg",
        "images/gallery/Environmental Awareness/2.jpg"
    ],
    "Women Empowerment": [
        "images/gallery/Women Empowerment/1.jpg",
        "images/gallery/Women Empowerment/2.jpg"
    ],
    "Youth Development": [
        "images/gallery/Youth Development/1.jpg"
    ],
    "Training Programs": [
        "images/gallery/Training Programs/1.jpg"
    ],
    "Sports Activities": [
        "images/gallery/Sports Activities/1.jpg"
    ],
    "Senior Citizens": [
        "images/gallery/Senior Citizens/1.jpg"
    ],
    "Other": [
        "images/gallery/Other/1.jpg"
    ]
};

// Global variables to track state of Lightbox
let activeImagesList = [];
let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    initLightbox();
});

/**
 * Dynamically builds the gallery sections in the HTML container
 */
function renderGallery() {
    const galleryContainer = document.getElementById('gallery-container');
    if (!galleryContainer) return;

    galleryContainer.innerHTML = ''; // Clear container

    // Iterate through each category
    Object.keys(galleryData).forEach((category, catIndex) => {
        const images = galleryData[category];
        if (images.length === 0) return;

        // Create Section Element
        const section = document.createElement('section');
        section.className = 'gallery-section fade-in delay-' + ((catIndex % 4) + 1);

        // Heading with Image Count Badge
        const titleWrapper = document.createElement('div');
        titleWrapper.className = 'gallery-category-title';
        titleWrapper.innerHTML = `${category} <span>${images.length} ${images.length === 1 ? 'Image' : 'Images'}</span>`;
        section.appendChild(titleWrapper);

        // Grid Container
        const grid = document.createElement('div');
        grid.className = 'gallery-grid';

        // Add each image to the grid
        images.forEach((imgUrl, imgIndex) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            // Build simple unique description for accessibility/caption
            const description = `${category} - Action Photo ${imgIndex + 1}`;
            
            item.innerHTML = `
                <img src="${imgUrl}" alt="${description}" loading="lazy" />
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                    <span>Zoom In</span>
                </div>
            `;

            // Click event to trigger Lightbox
            item.addEventListener('click', () => {
                openLightbox(category, imgIndex);
            });

            grid.appendChild(item);
        });

        section.appendChild(grid);
        galleryContainer.appendChild(section);
    });

    // Re-run scroll animation initializer since sections are generated dynamically
    if (typeof initScrollAnimations === 'function') {
        initScrollAnimations();
    }
}

/**
 * Initializes the Lightbox modal structure dynamically and binds click/key events
 */
function initLightbox() {
    // Check if lightbox already exists (safety check)
    if (document.getElementById('lightbox')) return;

    // Create Modal HTML Structure
    const lightboxModal = document.createElement('div');
    lightboxModal.id = 'lightbox';
    lightboxModal.className = 'lightbox';
    lightboxModal.innerHTML = `
        <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
        <button class="lightbox-nav lightbox-prev" aria-label="Previous image"><i class="fas fa-chevron-left"></i></button>
        <button class="lightbox-nav lightbox-next" aria-label="Next image"><i class="fas fa-chevron-right"></i></button>
        <div class="lightbox-content-wrapper">
            <img class="lightbox-img" src="" alt="Lightbox View" />
            <div class="lightbox-caption"></div>
        </div>
    `;

    document.body.appendChild(lightboxModal);

    // Event Bindings
    const closeBtn = lightboxModal.querySelector('.lightbox-close');
    const prevBtn = lightboxModal.querySelector('.lightbox-prev');
    const nextBtn = lightboxModal.querySelector('.lightbox-next');

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close on overlay background click
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-content-wrapper')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        }
    });
}

/**
 * Opens Lightbox for a specific category and starting image index
 */
function openLightbox(category, index) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    // Load active category images list for slide navigation
    activeImagesList = galleryData[category].map((url, i) => ({
        url: url,
        caption: `${category} - Image ${i + 1} of ${galleryData[category].length}`
    }));

    currentImageIndex = index;
    updateLightboxContent();

    // Disable page scrolling when lightbox is open
    document.body.style.overflow = 'hidden';
    lightbox.classList.add('active');
}

/**
 * Closes the Lightbox modal
 */
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.classList.remove('active');
    
    // Enable page scrolling again
    document.body.style.overflow = '';
}

/**
 * Updates lightbox image src and caption based on current index
 */
function updateLightboxContent() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const img = lightbox.querySelector('.lightbox-img');
    const caption = lightbox.querySelector('.lightbox-caption');

    const currentImage = activeImagesList[currentImageIndex];

    // Smooth transition between slides
    img.style.opacity = '0';
    
    setTimeout(() => {
        img.src = currentImage.url;
        img.alt = currentImage.caption;
        caption.textContent = currentImage.caption;
        img.style.opacity = '1';
    }, 150);

    // Hide/show navigation arrows if there is only 1 image in category
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    if (activeImagesList.length <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
    }
}

/**
 * Show next image in current category active list
 */
function showNextImage() {
    if (activeImagesList.length <= 1) return;
    currentImageIndex = (currentImageIndex + 1) % activeImagesList.length;
    updateLightboxContent();
}

/**
 * Show previous image in current category active list
 */
function showPrevImage() {
    if (activeImagesList.length <= 1) return;
    currentImageIndex = (currentImageIndex - 1 + activeImagesList.length) % activeImagesList.length;
    updateLightboxContent();
}
