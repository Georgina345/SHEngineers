// ========================================
// SHEngineers - JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isExpanded = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isExpanded);

    });

}


// 2. AUTOMATIC FOOTER YEAR

const footerYear = document.getElementById("footer-year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


// 3. WELCOME MESSAGE IN THE BROWSER CONSOLE

console.log("Welcome to SHEngineers!");
console.log("Her Vision. Her Innovation. Her Impact.");