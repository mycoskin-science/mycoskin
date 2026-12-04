// =========================================
// MYCOSKIN - MAIN JAVASCRIPT
// =========================================


// =========================================
// 1. NAVBAR MOBILE
// =========================================

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", function () {

        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

    // Tutup menu setelah link navbar diklik
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


// =========================================
// 2. SIDEBAR NAVIGATION
// =========================================

// Ambil semua link sidebar
const sidebarLinks = Array.from(
    document.querySelectorAll(".sidebar-link")
);


// Hubungkan link dengan bagian materi berdasarkan ID HTML
const sidebarSections = sidebarLinks
    .map(function (link) {

        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) {
            return null;
        }

        const section = document.getElementById(href.slice(1));

        if (!section) {
            return null;
        }

        return {
            link: link,
            section: section
        };

    })
    .filter(Boolean);


// Menyimpan materi yang baru saja diklik
let requestedSection = null;
let requestedDirection = null;


// =========================================
// 3. AKTIFKAN SATU MENU SAJA
// =========================================

function setActiveSidebar(activeLink) {

    sidebarLinks.forEach(function (link) {

        const isActive = link === activeLink;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// =========================================
// 4. KLIK MENU SIDEBAR
// =========================================

sidebarSections.forEach(function (item) {

    item.link.addEventListener("click", function (event) {

        // Mencegah navigasi anchor bawaan
        event.preventDefault();

        const target = item.section;

        const startingPosition =
            target.getBoundingClientRect().top;

        // Simpan tujuan dan arah perpindahan
        requestedSection = item;

        requestedDirection =
            startingPosition > 180 ? "down" : "up";

        // Langsung pindahkan warna hijau
        setActiveSidebar(item.link);

        // Perbarui alamat hash browser
        history.replaceState(
            null,
            "",
            "#" + target.id
        );

        // Scroll menuju materi yang dipilih
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// =========================================
// 5. DETEKSI MATERI SAAT SCROLL
// =========================================

function updateActiveSidebar() {

    if (sidebarSections.length === 0) {
        return;
    }

    const activationLine = 180;

    // Jika pengguna baru saja mengeklik menu,
    // pertahankan sorotan selama proses scroll.
    if (requestedSection) {

        const targetTop =
            requestedSection.section.getBoundingClientRect().top;

        if (requestedDirection === "down" &&
            targetTop > activationLine) {

            return;

        }

        if (requestedDirection === "up" &&
            targetTop < -activationLine) {

            return;

        }

        // Tujuan sudah sampai di area pembacaan.
        requestedSection = null;
        requestedDirection = null;

    }


    // Cari materi yang sedang berada di area pembacaan
    let currentItem = sidebarSections[0];

    sidebarSections.forEach(function (item) {

        const sectionTop =
            item.section.getBoundingClientRect().top;

        if (sectionTop <= activationLine) {

            currentItem = item;

        }

    });

    setActiveSidebar(currentItem.link);

}


// =========================================
// 6. UPDATE SAAT HALAMAN BERGERAK
// =========================================

window.addEventListener(
    "scroll",
    updateActiveSidebar,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateActiveSidebar
);

window.addEventListener(
    "load",
    updateActiveSidebar
);

window.addEventListener(
    "pageshow",
    updateActiveSidebar
);


// Ketika proses smooth scrolling selesai
window.addEventListener("scrollend", function () {

    requestedSection = null;
    requestedDirection = null;

    updateActiveSidebar();

});


// ======================================
// MYCOSKIN - SWIPE PAGE NAVIGATION
// Mobile + Laptop
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const pages = [
        "index.html",
        "dunia-jamur.html",
        "kulit-manusia.html",
        "infeksi-jamur.html",
        "pencegahan.html",
        "tentang.html",
        "referensi.html"
    ];

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const currentIndex = pages.indexOf(currentPage);

    let startX = 0;
    let startY = 0;
    let isDragging = false;

    const swipeThreshold = 100;

    function isInteractive(target) {
        return target.closest(
            "a, button, input, textarea, select, label, .nav-menu"
        );
    }

    function navigate(endX, endY) {

        const diffX = endX - startX;
        const diffY = endY - startY;

        if (
            Math.abs(diffX) < swipeThreshold ||
            Math.abs(diffX) < Math.abs(diffY) * 1.3
        ) return;

        if (diffX < 0 && currentIndex < pages.length - 1) {
            window.location.href = pages[currentIndex + 1];
        }

        if (diffX > 0 && currentIndex > 0) {
            window.location.href = pages[currentIndex - 1];
        }
    }

    // HP dan tablet
    document.addEventListener("touchstart", function (e) {
        if (isInteractive(e.target)) return;

        startX = e.changedTouches[0].screenX;
        startY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener("touchend", function (e) {
        if (!startX) return;

        navigate(
            e.changedTouches[0].screenX,
            e.changedTouches[0].screenY
        );

        startX = 0;
        startY = 0;
    }, { passive: true });

    // Laptop: klik dan tahan mouse, lalu geser
    document.addEventListener("mousedown", function (e) {
        if (e.button !== 0 || isInteractive(e.target)) return;

        startX = e.clientX;
        startY = e.clientY;
        isDragging = true;
    });

    document.addEventListener("mouseup", function (e) {
        if (!isDragging) return;

        isDragging = false;
        navigate(e.clientX, e.clientY);

        startX = 0;
        startY = 0;
    });

});


// Jalankan saat pertama kali halaman dibuka
updateActiveSidebar();