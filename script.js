
/* =========================================
   SANA & RIZWAN — ANNIVERSARY WEBSITE
   JAVASCRIPT INTERACTIONS
========================================= */


/* =========================================
   1. ELEMENTS
========================================= */

const envelope = document.getElementById("envelope");
const openEnvelope = document.getElementById("openEnvelope");

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const backToTop = document.getElementById("backToTop");

const particles = document.getElementById("particles");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

const lightboxCounter = document.getElementById("lightboxCounter");


/* =========================================
   2. 3D ENVELOPE OPENING
========================================= */

let envelopeOpened = false;

openEnvelope.addEventListener("click", function () {

    if (envelopeOpened) {
        document.getElementById("letter").scrollIntoView({
            behavior: "smooth"
        });

        return;
    }

    envelopeOpened = true;

    // Open the envelope
    envelope.classList.add("open");

    // Change hint
    const hint = document.querySelector(".envelope-hint");

    hint.textContent = "A LITTLE LOVE IS WAITING FOR YOU...";

    // Move to the letter after animation
    setTimeout(function () {

        document.getElementById("letter").scrollIntoView({
            behavior: "smooth"
        });

    }, 1500);

});


/* =========================================
   3. MOBILE NAVIGATION
========================================= */

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* Close menu when navigation link clicked */

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* Close menu when clicking outside */

document.addEventListener("click", function (event) {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* =========================================
   4. NAVBAR SCROLL EFFECT
========================================= */

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =========================================
   5. BACK TO TOP BUTTON
========================================= */

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   6. FLOATING PARTICLES
========================================= */

function createParticles() {

    if (!particles) return;

    particles.innerHTML = "";

    const particleCount = window.innerWidth < 600 ? 18 : 35;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 3 + 1;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (Math.random() * 12 + 8) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        particles.appendChild(particle);

    }

}

createParticles();


/* =========================================
   7. PHOTO GALLERY LIGHTBOX
========================================= */

const galleryPhotos = Array.from(
    document.querySelectorAll(".photo-item img")
);

let currentPhotoIndex = 0;


/* Open selected photograph */

galleryPhotos.forEach(function (photo, index) {

    photo.parentElement.addEventListener("click", function () {

        currentPhotoIndex = index;

        showPhoto(currentPhotoIndex);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* Display photograph */

function showPhoto(index) {

    if (!galleryPhotos.length) return;

    currentPhotoIndex =
        (index + galleryPhotos.length) % galleryPhotos.length;

    const selectedPhoto = galleryPhotos[currentPhotoIndex];

    lightboxImage.src = selectedPhoto.src;

    lightboxImage.alt = selectedPhoto.alt;

    lightboxCounter.textContent =
        String(currentPhotoIndex + 1).padStart(2, "0") +
        " / " +
        String(galleryPhotos.length).padStart(2, "0");

}


/* Previous photograph */

lightboxPrev.addEventListener("click", function () {

    showPhoto(currentPhotoIndex - 1);

});


/* Next photograph */

lightboxNext.addEventListener("click", function () {

    showPhoto(currentPhotoIndex + 1);

});


/* Close photograph */

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);


/* Close when clicking background */

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Keyboard controls */

document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        showPhoto(currentPhotoIndex + 1);

    }

    if (event.key === "ArrowLeft") {

        showPhoto(currentPhotoIndex - 1);

    }

});


/* =========================================
   8. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .love-letter, .photo-item, " +
    ".reason-card, .reasons-quote, .forever-content"
);


revealElements.forEach(function (element) {

    element.style.opacity = "0";

    element.style.transform = "translateY(35px)";

    element.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

});


const revealObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* =========================================
   9. ACTIVE NAVIGATION HIGHLIGHT
========================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-link"
);


const sectionObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                navigationLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach(function (section) {

    sectionObserver.observe(section);

});


/* =========================================
   10. SMOOTH NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   11. REASONS CARD INTERACTIONS
========================================= */

const reasonCards = document.querySelectorAll(".reason-card");


reasonCards.forEach(function (card) {

    card.addEventListener("click", function () {

        card.classList.toggle("selected");

    });

});


/* =========================================
   12. RESIZE PARTICLES
========================================= */

let resizeTimer;

window.addEventListener("resize", function () {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {

        createParticles();

    }, 250);

});


/* =========================================
   13. INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log(
        "%cSana & Rizwan ❤️",
        "color:#d77b91;font-size:25px;font-weight:bold;"
    );

    console.log(
        "%cA little website made with a lot of love.",
        "color:#c8a477;font-size:13px;"
    );

});

