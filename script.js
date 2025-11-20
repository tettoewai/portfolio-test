// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;
const header = document.querySelector(".header");

// Function to update header background based on theme and scroll position
function updateHeaderBackground() {
  const currentScroll = window.pageYOffset;
  const currentTheme = html.getAttribute("data-theme");

  if (currentScroll > 100) {
    if (currentTheme === "light") {
      header.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
      header.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.08)";
      header.style.borderBottom = "1px solid rgba(0, 0, 0, 0.08)";
    } else {
      header.style.backgroundColor = "rgba(10, 10, 10, 0.75)";
      header.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.35)";
      header.style.borderBottom = "1px solid rgba(255, 255, 255, 0.08)";
    }
  } else {
    if (currentTheme === "light") {
      header.style.backgroundColor = "rgba(255, 255, 255, 0.6)";
      header.style.borderBottom = "1px solid rgba(0, 0, 0, 0.08)";
    } else {
      header.style.backgroundColor = "rgba(10, 10, 10, 0.55)";
      header.style.borderBottom = "1px solid rgba(255, 255, 255, 0.08)";
    }
    header.style.boxShadow = "none";
  }
}

// Get saved theme or default to dark
const currentTheme = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", currentTheme);

// Update header on initial load
updateHeaderBackground();

// Theme toggle handler
themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  // Add transition class for smooth theme change
  html.classList.add("theme-transitioning");
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update header background immediately when theme changes
  updateHeaderBackground();

  // Remove transition class after animation
  setTimeout(() => {
    html.classList.remove("theme-transitioning");
  }, 300);

  // Add rotation animation to button
  themeToggle.style.transform = "rotate(360deg)";
  setTimeout(() => {
    themeToggle.style.transform = "";
  }, 400);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Update active navigation item on scroll
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-item");

function updateActiveNav() {
  let current = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    const href = item.getAttribute("href");
    if (href && href === `#${current}`) {
      item.classList.add("active");
    }
  });

  // Keep home active if at top
  if (scrollY < 100) {
    navItems.forEach((item) => item.classList.remove("active"));
    const homeItem = document.querySelector('a[href="#home"]');
    if (homeItem) {
      homeItem.classList.add("active");
    }
  }
}

window.addEventListener("scroll", updateActiveNav);

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll(
  ".process-step, .project-card, .testimonial-card, .contact-content"
);
animateElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Button interactions
document.querySelectorAll(".btn-primary").forEach((button) => {
  button.addEventListener("click", function (e) {
    // Create ripple effect
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple effect styles
const style = document.createElement("style");
style.textContent = `
    .btn-primary {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Sparkle animation enhancement
const sparkles = document.querySelectorAll(".sparkle");
sparkles.forEach((sparkle, index) => {
  sparkle.addEventListener("mouseenter", () => {
    sparkle.style.transform = "scale(1.5)";
    sparkle.style.transition = "transform 0.3s ease";
  });

  sparkle.addEventListener("mouseleave", () => {
    sparkle.style.transform = "scale(1)";
  });
});

// Project card hover effects
// document.querySelectorAll(".project-card").forEach((card) => {
//   card.addEventListener("mouseenter", function () {
//     this.style.transform = "translateY(-10px)";
//     this.style.transition = "transform 0.3s ease";
//   });

//   card.addEventListener("mouseleave", function () {
//     this.style.transform = "translateY(0)";
//   });
// });

// Testimonial card hover effects
document.querySelectorAll(".testimonial-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-5px)";
    this.style.transition = "transform 0.3s ease";
    this.style.boxShadow = "0 10px 30px rgba(255, 0, 0, 0.2)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)";
    this.style.boxShadow = "none";
  });
});

// Process step hover effects
document.querySelectorAll(".process-step").forEach((step) => {
  step.addEventListener("mouseenter", function () {
    const stepIcon = this.querySelector(".step-icon");
    if (stepIcon) {
      stepIcon.style.transform = "rotate(-90deg) scale(1.1)";
      stepIcon.style.transition = "transform 0.3s ease";
    }
  });

  step.addEventListener("mouseleave", function () {
    const stepIcon = this.querySelector(".step-icon");
    if (stepIcon) {
      stepIcon.style.transform = "rotate(-90deg) scale(1)";
    }
  });
});

// Social icons hover effects
document.querySelectorAll(".social-icon").forEach((icon) => {
  icon.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-3px) rotate(5deg)";
    this.style.transition = "transform 0.3s ease";
  });

  icon.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) rotate(0deg)";
  });
});

// Header scroll effect
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;
  updateHeaderBackground();
  lastScroll = currentScroll;
});

// Mobile menu toggle (if needed for smaller screens)
const createMobileMenu = () => {
  if (window.innerWidth <= 768) {
    const nav = document.querySelector(".nav");
    if (nav && !nav.classList.contains("mobile-ready")) {
      nav.classList.add("mobile-ready");
      // Add mobile menu functionality if needed
    }
  }
};

window.addEventListener("resize", createMobileMenu);
createMobileMenu();


// Smooth page load
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Console message
console.log(
  "%c👋 Welcome to Tet Toe Wai Portfolio!",
  "color: #8b5cf6; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cBuilt with HTML, CSS, and JavaScript",
  "color: #f97316; font-size: 14px;"
);
