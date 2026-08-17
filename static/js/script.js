// ================================
// ChatSphere - Main JavaScript
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------
    // Active Navbar Link
    // -----------------------------
    const currentPage = window.location.pathname.split("/").pop() || "profile.html";

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

    // -----------------------------
    // Smooth Scrolling
    // Works only for links like #home
    // -----------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    // -----------------------------
    // Mobile Menu (Optional)
    // -----------------------------
    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".nav-links");

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", function () {

            navMenu.classList.toggle("show");

        });

    }

    // -----------------------------
    // Welcome Message
    // -----------------------------
    console.log("🚀 Welcome to ChatSphere!");

});