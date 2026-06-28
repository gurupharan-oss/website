
/* =========================================================
   1. MOBILE NAVIGATION TOGGLE
========================================================= */

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

/* =========================================================
   2. NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* =========================================================
   3. FAQ TOGGLE SYSTEM
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.addEventListener("click", () => {
        const answer = item.querySelector(".faq-answer");

        if (!answer) return;

        const isOpen = answer.style.display === "block";

        // close all
        document.querySelectorAll(".faq-answer").forEach(a => {
            a.style.display = "none";
        });

        // toggle current
        answer.style.display = isOpen ? "none" : "block";
    });
});

/* =========================================================
   4. SIMPLE SEARCH SYSTEM (STATIC FRONTEND VERSION)
========================================================= */

const searchInput = document.querySelector(".search-box input");

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const value = e.target.value.toLowerCase();

        console.log("Searching:", value);

        // Later: connect to blog posts JSON or API
    });
}

/* =========================================================
   5. NEWSLETTER VALIDATION (NO BACKEND YET)
========================================================= */

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = newsletterForm.querySelector("input").value;

        if (!email.includes("@")) {
            alert("Voer een geldig e-mail adres in");
            return;
        }

        alert("Succes! Je bent toegevoegd: " + email);
        newsletterForm.reset();
    });
}

/* =========================================================
   6. SCROLL REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

/* =========================================================
   7. INITIAL LOAD ANIMATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    revealOnScroll();
});