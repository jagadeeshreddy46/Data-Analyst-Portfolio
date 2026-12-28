/* =========================================================
   main.js
   Skills rendering, navbar, modals, back-to-top,
   scroll-spy and application initialization.
   Animations are handled separately by animations.js.
   ========================================================= */

"use strict";

/* ---------- Skills Data ---------- */

const SKILLS = [
  {
    category: "Programming & Query Languages",
    icon: "code-2",
    items: ["Python", "SQL", "MySQL"],
  },
  {
    category: "Data Analysis",
    icon: "search-code",
    items: [
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Manipulation",
    ],
  },
  {
    category: "Data Visualization & BI",
    icon: "bar-chart-3",
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "Dashboard Development",
      "KPI Development",
    ],
  },
  {
    category: "Productivity & Reporting",
    icon: "table-2",
    items: ["Microsoft Excel", "Google Sheets", "Data Reporting"],
  },
];

/* ---------- Render Skills ---------- */

function renderSkills() {
  const grid = document.getElementById("skillsGrid");

  if (!grid) return;

  grid.innerHTML = SKILLS.map(
    (group) => `
      <div class="skill-card reveal">
        <div class="skill-card-head">
          <i data-lucide="${group.icon}"></i>
          <h3>${group.category}</h3>
        </div>

        <div class="skill-chips">
          ${group.items
        .map(
          (item) =>
            `<span class="skill-chip"><span class="dot"></span>${item}</span>`
        )
        .join("")}
        </div>
      </div>
    `
  ).join("");
}

/* ---------- Navbar ---------- */

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link");
  const sections = [...document.querySelectorAll("main section[id]")];
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 24);

    const position = window.scrollY + 140;
    let currentId = sections[0]?.id;

    sections.forEach((section) => {
      if (section.offsetTop <= position) {
        currentId = section.id;
      }
    });

    links.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentId}`
      );
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      hamburger.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest(".nav-link")) {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* ---------- Modal Helpers ---------- */

function openModal(modal) {
  if (!modal) return;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------- Initialize Modals ---------- */

function initModals() {
  const modals = document.querySelectorAll(".modal");

  modals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modals.forEach(closeModal);
    }
  });

  document.querySelectorAll(".view-cert").forEach((button) => {
    button.addEventListener("click", () => {
      const image = document.getElementById("cmImage");
      const title = document.getElementById("cmTitle");
      const modal = document.getElementById("certModal");

      if (!image || !title || !modal) return;

      image.src = button.dataset.img || "";
      title.textContent = button.dataset.title || "Certificate";

      openModal(modal);
    });
  });
}

/* ---------- Back to Top ---------- */

function initBackToTop() {
  const button = document.getElementById("backToTop");

  if (!button) return;

  window.addEventListener(
    "scroll",
    () => {
      button.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true }
  );

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* ---------- Lucide Icons ---------- */

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

/* ---------- Application Boot ---------- */

function initPortfolio() {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Render dynamic content
  renderSkills();

  if (typeof window.initProjects === "function") {
    window.initProjects();
  }

  // Initialize interface components
  initNavbar();
  initModals();
  initBackToTop();

  // Initialize contact form only if contact.js exposes this function
  if (typeof window.initContactForm === "function") {
    window.initContactForm();
  }

  // Initialize charts if charts.js exposes this function
  if (typeof window.initCharts === "function") {
    window.initCharts();
  }

  // Render icons after dynamic content has been added
  refreshIcons();

  // Re-render dynamic icons after a short delay
  // to support scripts that add content during initialization
  requestAnimationFrame(refreshIcons);
}

/* ---------- Start Application ---------- */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio, {
    once: true,
  });
} else {
  initPortfolio();
}