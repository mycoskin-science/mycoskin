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


// Jalankan saat pertama kali halaman dibuka
updateActiveSidebar();