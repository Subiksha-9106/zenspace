// 🌿 ZenSpace - script.js
// Adds smooth navigation, login, contact form alerts, and animations.

// -------- Smooth Scroll for Navigation Links -------- //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// -------- Navbar Active State -------- //
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// -------- Login Form Validation -------- //
const loginForm = document.querySelector("form.login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value.trim();

    if (email === "" || password === "") {
      alert("Please fill out all fields before logging in.");
      return;
    }

    if (email === "user@zenspace.com" && password === "yoga123") {
      alert("Welcome back to ZenSpace 🧘‍♀️✨");
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials. Try user@zenspace.com / yoga123");
    }
  });
}

// -------- Contact Form Submission -------- //
const contactForm = document.querySelector("form.contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = contactForm.querySelector('input[name="name"]').value.trim();
    const email = contactForm.querySelector('input[name="email"]').value.trim();
    const message = contactForm.querySelector('textarea[name="message"]').value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill out all fields before sending your message.");
      return;
    }

    // Show success message popup
    alert("Your message has been sent successfully! 🧘‍♀️ Thank you for contacting ZenSpace.");
    contactForm.reset(); // Clear form after submission
  });
}

// -------- Scroll Animation for Elements -------- //
const animatedElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });

animatedElements.forEach(el => observer.observe(el));

// -------- Mobile Menu (optional) -------- //
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });
}