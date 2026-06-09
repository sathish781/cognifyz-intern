/**
 * Cognifyz Web Development Internship - Level 3 JS
 * Interactive landing page scripts including:
 * 1. Sticky navigation scroll effect
 * 2. Custom Gallery Lightbox popup (Thumbnail Enlarge)
 * 3. Custom Auto-playing Slideshow
 * 4. Apply Now modal form handling and submit notifications
 */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================================================
       1. NAV SCROLL EFFECT
       ========================================================================== */
    const navbar = document.querySelector(".main-nav");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* ==========================================================================
       2. SLIDESHOW CONFIGURATION & AUTOSTART
       ========================================================================== */
    startSlideshowTimer();

    /* ==========================================================================
       3. RESPONSIVE MENU AUTO-CLOSE
       ========================================================================== */
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Close Bootstrap collapsing navbar menu if open
            if (navbarCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });
});

/* ==========================================================================
   4. LIGHTBOX IMAGE POPUP (Thumbnail Enlarge Effect)
   ========================================================================== */
function openLightbox(wrapperElement) {
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");

    // Find the thumb img inside the clicked wrapper
    const imgElement = wrapperElement.querySelector(".gallery-thumb");
    const captionText = imgElement.alt;

    // Populate lightbox contents
    lightboxImage.src = imgElement.src;
    lightboxCaption.textContent = captionText;

    // Display Lightbox
    lightbox.style.display = "flex";
    // Trigger slide-in animation using class list delay
    setTimeout(() => {
        lightbox.classList.add("show-lightbox");
    }, 10);
}

function closeLightbox() {
    const lightbox = document.getElementById("galleryLightbox");

    lightbox.classList.remove("show-lightbox");
    // Wait for fade out transition before setting display to none
    setTimeout(() => {
        lightbox.style.display = "none";
    }, 400);
}


/* ==========================================================================
   5. NATIVE SLIDESHOW CONTROLLER
   ========================================================================== */
let currentSlideIndex = 0;
let slideshowIntervalId = null;
const slideDelay = 4000; // Auto transition duration (4 seconds)

/**
 * Triggers automatic slide advance timer.
 */
function startSlideshowTimer() {
    stopSlideshowTimer(); // Ensure no duplicate intervals run
    slideshowIntervalId = setInterval(() => {
        changeSlide(1);
    }, slideDelay);
}

function stopSlideshowTimer() {
    if (slideshowIntervalId) {
        clearInterval(slideshowIntervalId);
    }
}

/**
 * Increments or decrements slide layout.
 * @param {number} step - Direction of change (1 for next, -1 for previous)
 */
function changeSlide(step) {
    const slides = document.querySelectorAll(".slideshow-slide");
    const dots = document.querySelectorAll(".slide-dot");

    // Hide current active slide and remove active indicators
    slides[currentSlideIndex].classList.remove("active-slide");
    dots[currentSlideIndex].classList.remove("active-dot");

    // Calculate next index (cycle bounds)
    currentSlideIndex = (currentSlideIndex + step + slides.length) % slides.length;

    // Display next slide and add active indicator
    slides[currentSlideIndex].classList.add("active-slide");
    dots[currentSlideIndex].classList.add("active-dot");

    // Reset timer to prevent rapid automatic switching after manual interaction
    startSlideshowTimer();
}

/**
 * Jumps to a specific slide based on indicator dot click.
 * @param {number} slideIndex - Index of target slide (0-based)
 */
function setSlide(slideIndex) {
    const slides = document.querySelectorAll(".slideshow-slide");
    const dots = document.querySelectorAll(".slide-dot");

    slides[currentSlideIndex].classList.remove("active-slide");
    dots[currentSlideIndex].classList.remove("active-dot");

    currentSlideIndex = slideIndex;

    slides[currentSlideIndex].classList.add("active-slide");
    dots[currentSlideIndex].classList.add("active-dot");

    startSlideshowTimer();
}


/* ==========================================================================
   6. APPLICATION MODAL & SUCCESS TOAST ACTIONS
   ========================================================================== */
function openApplyModal() {
    const modal = document.getElementById("applyModal");
    modal.style.display = "flex";
    setTimeout(() => {
        modal.classList.add("show-modal");
    }, 10);
}

function closeApplyModal() {
    const modal = document.getElementById("applyModal");
    modal.classList.remove("show-modal");
    setTimeout(() => {
        modal.style.display = "none";
    }, 300);
}

/**
 * Validates, saves, and confirms application submissions.
 */
function submitApplication(event) {
    event.preventDefault(); // Stop page reload

    // Retrieve values
    const name = document.getElementById("fullName").value;
    const email = document.getElementById("emailAddr").value;
    const phone = document.getElementById("phoneNum").value;
    const tech = document.getElementById("techSkills").value;

    // Log application object for verification
    const applicationData = {
        name,
        email,
        phone,
        tech,
        date: new Date().toISOString()
    };
    console.log("New Internship Application Submitted:", applicationData);

    // Close the apply modal form
    closeApplyModal();

    // Reset form elements
    document.getElementById("internshipApplicationForm").reset();

    // Trigger Success Toast
    showToastNotification();
}

/* Toast helpers */
function showToastNotification() {
    const toast = document.getElementById("successToast");
    toast.classList.add("show-toast");

    // Auto collapse toast after 5 seconds
    setTimeout(() => {
        closeToast();
    }, 5000);
}

function closeToast() {
    const toast = document.getElementById("successToast");
    toast.classList.remove("show-toast");
}