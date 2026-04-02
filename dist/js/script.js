// ============================================================
//  PORTFOLIO UTS — BAMBANG SAPUTRA
//  JavaScript: Scroll Top, Typed Hero Animation, Navbar Scroll
// ============================================================

// ── SCROLL TO TOP ──
// Tombol muncul saat user scroll > 500px, lenyap saat kembali ke atas
const scrollUp = document.querySelector(".scroll-up");

window.onscroll = () => {
    if (window.scrollY > 500) {
        scrollUp.classList.add("scroll-active");   // Tampilkan tombol
    } else {
        scrollUp.classList.remove("scroll-active"); // Sembunyikan tombol
    }
};

// ── SOAL 6: ANIMASI HERO — Typed.js dengan nama + efek kursor ──
// Animasi mengetik nama "Bambang Saputra" di hero section
// Kursor berkedip sudah dihandle oleh CSS (.hero-cursor)
var typed = new Typed("#element", {
    strings: ["Abdur", "Rozaq", "Abdur Rozaq"],
    typeSpeed: 120,       // Kecepatan mengetik (ms per karakter)
    backSpeed: 60,        // Kecepatan menghapus
    backDelay: 1500,      // Jeda sebelum mulai menghapus
    loop: true,           // Ulangi terus menerus
    showCursor: false,    // Kursor custom dari CSS, bukan bawaan Typed.js
});

// ── NAVBAR AKTIF SAAT SCROLL ──
// Tambahkan class "scrolled" saat user scroll ke bawah
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        navbar.style.paddingTop = "14px";
        navbar.style.paddingBottom = "14px";
    } else {
        navbar.style.paddingTop = "20px";
        navbar.style.paddingBottom = "20px";
    }
}, { passive: true });

// ── SMOOTH SCROLL untuk semua anchor link ──
// Offset 80px karena navbar fixed
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: "smooth" });
        }
    });
});