// Smooth scroll and active nav link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Highlight active section in nav on scroll
const sections = document.querySelectorAll("main section");
const sectionMap = Array.from(sections).map((section) => ({
  id: section.id,
  top: section.offsetTop,
}));

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 140;

  let currentId = null;
  for (const s of sectionMap) {
    if (scrollPos >= s.top) currentId = s.id;
  }

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === `#${currentId}`) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinksContainer = document.getElementById("navLinks");

if (navToggle && navLinksContainer) {
  navToggle.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
  });

  navLinksContainer.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "a") {
      navLinksContainer.classList.remove("open");
    }
  });
}

// Project filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const type = card.getAttribute("data-type");
      if (filter === "all" || type === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Simple contact form validation (front-end only)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showError(fieldId, message) {
  const errorEl = document.querySelector(`.error-message[data-for="${fieldId}"]`);
  if (errorEl) errorEl.textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach((el) => {
    el.textContent = "";
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    let hasError = false;

    if (!name) {
      showError("name", "Please enter your name.");
      hasError = true;
    }

    if (!email) {
      showError("email", "Please enter your email.");
      hasError = true;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      showError("email", "Please enter a valid email address.");
      hasError = true;
    }

    if (!message) {
      showError("message", "Please enter a message.");
      hasError = true;
    }

    if (hasError) {
      if (formStatus) {
        formStatus.textContent =
          "Please fix the highlighted fields before submitting.";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent =
        "Thank you! This demo form does not send real emails, but your data was validated successfully.";
    }

    contactForm.reset();
  });
}

// Theme toggle (light / dark)
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("theme-light");
  } else {
    document.body.classList.remove("theme-light");
  }
}

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme) {
  applyTheme(storedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("theme-light");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

