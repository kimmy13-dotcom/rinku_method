
document.addEventListener("DOMContentLoaded", function () {

    initializeSidebar();

    animateCounters();

});


// =====================================
// 1. MOBILE SIDEBAR
// =====================================

function initializeSidebar() {

    const menu = document.getElementById("menuToggle");
    const sidebar = document.getElementById("adminSidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (!menu || !sidebar || !overlay) {
        return;
    }

    function toggleSidebar(isOpen) {

        document.body.classList.toggle(
            "sidebar-open",
            isOpen
        );

        menu.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        overlay.hidden = !isOpen;

        if (isOpen) {
            sidebar.querySelector("a")?.focus();
        }

    }

    // Open or close sidebar
    menu.addEventListener("click", function () {

        const isOpen = document.body.classList.contains(
            "sidebar-open"
        );

        toggleSidebar(!isOpen);

    });

    // Close when clicking outside
    overlay.addEventListener("click", function () {

        toggleSidebar(false);

        menu.focus();

    });

    // Close when clicking a menu
    sidebar.querySelectorAll("nav a").forEach(function (link) {

        link.addEventListener("click", function () {

            toggleSidebar(false);

        });

    });

    // Close when pressing Escape
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            document.body.classList.contains("sidebar-open")
        ) {

            toggleSidebar(false);

            menu.focus();

        }

    });

    // Reset sidebar on desktop
    window.addEventListener("resize", function () {

        if (window.innerWidth > 1000) {

            toggleSidebar(false);

        }

    });

}


// =====================================
// 2. ANIMATED DASHBOARD COUNTERS
// =====================================

function animateCounters() {

    const counters = document.querySelectorAll(
        ".metric strong"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        return;
    }

    counters.forEach(function (counter) {

        const text = counter.textContent.trim()
            .replace(/,/g, "");

        if (!/^\d+$/.test(text)) {
            return;
        }

        const target = Number(text);

        if (!Number.isSafeInteger(target) || target <= 0) {
            return;
        }

        const duration = 900;
        const startTime = performance.now();

        counter.textContent = "0";

        function update(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const ease = 1 - Math.pow(1 - progress, 3);

            const value = Math.round(target * ease);

            counter.textContent = value.toLocaleString();

            if (progress < 1) {

                requestAnimationFrame(update);

            }

        }

        requestAnimationFrame(update);

    });

}
