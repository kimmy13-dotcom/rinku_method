
"use strict";

// =========================================
// INITIALIZE ALL FUNCTIONS
// =========================================

function initializeTransformationPage() {

    initializeTransformationReveal();

    initializeTransformationCarousel();

    console.log("Transformation page initialized.");

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeTransformationPage
    );

} else {

    initializeTransformationPage();

}

// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

function initializeTransformationReveal() {

    const section = document.querySelector(
        ".client-transform-section"
    );

    if (!section) return;

    const elements = section.querySelectorAll(
        ".transform-reveal"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion ||
        !("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.05
        }
    );

    section.classList.add("transform-animation-ready");

    elements.forEach(function (element) {

        observer.observe(element);

    });

}

// =========================================
// CLIENT TRANSFORMATION CAROUSEL
// =========================================

function initializeTransformationCarousel() {

    const track = document.getElementById("transformTrack");

    const prevButton = document.getElementById("transformPrev");

    const nextButton = document.getElementById("transformNext");

    const currentCounter = document.getElementById(
        "transformCurrent"
    );

    const progressBar = document.getElementById(
        "transformProgress"
    );

    // Check required elements

    if (!track || !prevButton || !nextButton) {

        console.warn("Carousel elements not found.");

        return;

    }

    const cards = Array.from(
        track.querySelectorAll(".client-transform-card")
    );

    if (cards.length === 0) return;

    console.log("Total transformation cards:", cards.length);

    // =====================================
    // GET CARD WIDTH
    // =====================================

    function getScrollAmount() {

        const cardWidth = cards[0]
            .getBoundingClientRect().width;

        const gap = parseFloat(
            window.getComputedStyle(track).columnGap
        ) || 0;

        return cardWidth + gap;

    }

    // =====================================
    // GET MAXIMUM SCROLL
    // =====================================

    function getMaxScroll() {

        return Math.max(
            0,
            track.scrollWidth - track.clientWidth
        );

    }

    // =====================================
    // MOVE CAROUSEL
    // =====================================

    function moveCarousel(direction) {

        const amount = getScrollAmount();

        const maxScroll = getMaxScroll();

        const target = Math.max(
            0,
            Math.min(
                maxScroll,
                track.scrollLeft + direction * amount
            )
        );

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        track.scrollTo({

            left: target,

            behavior: reducedMotion ? "auto" : "smooth"

        });

    }

    // =====================================
    // NEXT BUTTON
    // =====================================

    nextButton.addEventListener("click", function () {

        console.log("Next button clicked.");

        moveCarousel(1);

    });

    // =====================================
    // PREVIOUS BUTTON
    // =====================================

    prevButton.addEventListener("click", function () {

        console.log("Previous button clicked.");

        moveCarousel(-1);

    });

    // =====================================
    // UPDATE BUTTONS AND PROGRESS
    // =====================================

    function updateCarousel() {

        const maxScroll = getMaxScroll();

        const scrollLeft = Math.max(
            0,
            track.scrollLeft
        );

        const amount = getScrollAmount();

        // Disable buttons at beginning and end

        prevButton.disabled =
            maxScroll <= 2 || scrollLeft <= 2;

        nextButton.disabled =
            maxScroll <= 2 || scrollLeft >= maxScroll - 2;

        // Update current card counter

        const currentIndex = Math.min(

            cards.length - 1,

            Math.round(scrollLeft / (amount || 1))

        );

        if (currentCounter) {

            currentCounter.textContent = String(
                currentIndex + 1
            ).padStart(2, "0");

        }

        // Update progress bar

        if (progressBar) {

            const progress = track.scrollWidth > 0

                ? Math.min(
                    100,
                    (
                        (scrollLeft + track.clientWidth) /
                        track.scrollWidth
                    ) * 100
                )

                : 100;

            progressBar.style.width = progress + "%";

        }

    }

    // =====================================
    // SCROLL EVENT
    // =====================================

    track.addEventListener(
        "scroll",
        updateCarousel,
        { passive: true }
    );

    // =====================================
    // KEYBOARD NAVIGATION
    // =====================================

    track.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            moveCarousel(1);

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            moveCarousel(-1);

        }

    });

    // =====================================
    // RESPONSIVE RESIZE
    // =====================================

    window.addEventListener("resize", updateCarousel);

    window.addEventListener("load", updateCarousel);

    if ("ResizeObserver" in window) {

        const resizeObserver = new ResizeObserver(
            updateCarousel
        );

        resizeObserver.observe(track);

    }

    // =====================================
    // INITIALIZE
    // =====================================

    updateCarousel();

    console.log("Carousel initialized successfully.");

    console.log("Available scroll distance:", getMaxScroll());

}
