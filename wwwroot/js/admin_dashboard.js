
document.addEventListener("DOMContentLoaded", function () {

    initializeSidebar();

    animateCounters();

    initializeApplicationFilters();

    initializeNavigation();

});


/* =========================================
   1. MOBILE SIDEBAR
========================================= */

function initializeSidebar() {

    const menuToggle =
        document.getElementById("menuToggle");

    const overlay =
        document.getElementById("sidebarOverlay");

    if (!menuToggle || !overlay) return;


    function setSidebar(isOpen) {

        document.body.classList.toggle(
            "sidebar-open",
            isOpen
        );

        overlay.hidden = !isOpen;

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    }


    menuToggle.addEventListener("click", function () {

        const isOpen =
            document.body.classList.contains("sidebar-open");

        setSidebar(!isOpen);

    });


    overlay.addEventListener("click", function () {

        setSidebar(false);

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            setSidebar(false);

        }

    });


    window.addEventListener("resize", function () {

        if (window.innerWidth > 1000) {

            setSidebar(false);

        }

    });


    document.querySelectorAll(".nav-link")
        .forEach(function (link) {

            link.addEventListener("click", function () {

                setSidebar(false);

            });

        });

}


/* =========================================
   2. ANIMATED STATISTIC COUNTERS
========================================= */

function animateCounters() {

    const counters =
        document.querySelectorAll("[data-count]");

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    counters.forEach(function (counter) {

        const target =
            Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        if (reducedMotion) {

            counter.textContent = target;

            return;

        }

        const duration = 1100;

        let startTime = null;

        counter.textContent = "0";


        function updateCounter(timestamp) {

            if (startTime === null) {

                startTime = timestamp;

            }

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easing =
                1 - Math.pow(1 - progress, 3);

            const currentValue =
                Math.floor(target * easing);

            counter.textContent =
                currentValue.toLocaleString();

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent =
                    target.toLocaleString();

            }

        }

        requestAnimationFrame(updateCounter);

    });

}


/* =========================================
   3. SEARCH AND STATUS FILTER
========================================= */

function initializeApplicationFilters() {

    const searchInput =
        document.getElementById("applicationSearch");

    const statusFilter =
        document.getElementById("statusFilter");

    const tableBody =
        document.getElementById("applicationsBody");

    const emptyState =
        document.getElementById("emptyState");

    const recordCount =
        document.getElementById("recordCount");


    if (!searchInput || !statusFilter || !tableBody) {

        return;

    }


    const rows =
        Array.from(tableBody.querySelectorAll("tr"));


    function filterApplications() {

        const searchTerm =
            searchInput.value.trim().toLowerCase();

        const selectedStatus =
            statusFilter.value;

        let visibleCount = 0;


        rows.forEach(function (row) {

            const rowText =
                row.textContent.toLowerCase();

            const rowStatus =
                row.dataset.status;

            const matchesSearch =
                rowText.includes(searchTerm);

            const matchesStatus =
                selectedStatus === "all" ||
                rowStatus === selectedStatus;

            const isVisible =
                matchesSearch && matchesStatus;

            row.hidden = !isVisible;

            if (isVisible) {

                visibleCount++;

            }

        });


        if (emptyState) {

            emptyState.hidden = visibleCount !== 0;

        }


        if (recordCount) {

            recordCount.textContent =
                `Showing ${visibleCount} of ${rows.length} applications`;

        }

    }


    searchInput.addEventListener(
        "input",
        filterApplications
    );

    statusFilter.addEventListener(
        "change",
        filterApplications
    );

}


/* =========================================
   4. SIDEBAR ACTIVE NAVIGATION
========================================= */

function initializeNavigation() {

    const links =
        document.querySelectorAll(".nav-link");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) {

                return;

            }

            links.forEach(function (item) {

                item.classList.remove("active");

            });

            link.classList.add("active");

        });

    });

}
