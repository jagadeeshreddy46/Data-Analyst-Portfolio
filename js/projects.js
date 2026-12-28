/* =========================================================
   projects.js
   Project data, dynamic card rendering and detail modal
   ========================================================= */


/* =========================================================
   PROJECT DATA
   ========================================================= */

const PROJECTS = [

  /* ---------------------------------------------------------
     1. AMAZON SALES DASHBOARD
     --------------------------------------------------------- */

  {
    title: "Amazon Sales Dashboard",

    image: "assets/projects/amazon sales dashabord.png",

    imageAlt:
      "Amazon Sales Performance Dashboard created using Power BI",

    description:
      "An interactive Power BI dashboard developed to explore Amazon sales performance and transform sales data into meaningful business insights. The project focuses on visualizing sales trends, comparing product categories, and presenting performance information through clear and interactive reports.",

    tech: [
      "Power BI",
      "Excel",
      "Data Visualization"
    ],

    features: [
      "Developed interactive Power BI reports for sales performance analysis",
      "Visualized sales trends across product categories and time periods",
      "Created chart-based reports to make business performance easier to understand",
      "Presented sales information through an organized dashboard interface"
    ],

    github:
      "https://github.com/jagadeeshreddy46/Amazon-Monthly-Sales-Dashboard",

    demo: null,
  },


  /* ---------------------------------------------------------
     2. HR ATTRITION ANALYSIS
     --------------------------------------------------------- */

  {
    title: "HR Attrition Risk & Workforce Retention Analytics",

    image: "assets/projects/hr attrition dashbaord.png",

    imageAlt:
      "HR Attrition Risk and Workforce Retention Analytics dashboard",

    description:
      "An HR analytics project developed in Power BI to examine employee attrition patterns and workforce trends. The dashboard uses data transformation, DAX calculations, and interactive visualizations to help explore employee turnover and understand factors associated with workforce retention.",

    tech: [
      "Power BI",
      "DAX",
      "Power Query",
      "Data Analytics"
    ],

    features: [
      "Analyzed employee attrition patterns and workforce information",
      "Used Power Query for data cleaning and transformation",
      "Developed DAX measures to support HR analytics",
      "Created interactive visualizations for workforce trend analysis",
      "Presented attrition-related insights through an organized dashboard"
    ],

    github:
      "https://github.com/jagadeeshreddy46/HR_Attritiion_Analysis",

    demo: null,
  },


  /* ---------------------------------------------------------
     3. CHOCOLATE SALES ANALYSIS
     --------------------------------------------------------- */

  {
    title: "Chocolate Sales Analysis Dashboard",

    image: "assets/projects/chocolates sales dashabrdo.png",

    imageAlt:
      "Chocolate Sales Analysis Dashboard created using Excel",

    description:
      "An Excel-based sales analytics project focused on exploring chocolate sales data and identifying meaningful business trends. The project uses data analysis, spreadsheet operations, and visual reporting to examine sales performance and present product-level insights in an easy-to-understand dashboard.",

    tech: [
      "Microsoft Excel",
      "Data Cleaning",
      "Data Analysis",
      "Data Visualization"
    ],

    features: [
      "Explored and analyzed chocolate sales data using Excel",
      "Organized sales information for meaningful analysis",
      "Identified sales trends and product performance patterns",
      "Created interactive charts and visual summaries",
      "Presented findings through a structured sales dashboard"
    ],

    github: "https://github.com/jagadeeshreddy46/powerbi-sales-performance-dashboard",

    demo: null,
  },


  /* ---------------------------------------------------------
     4. EXAM HELPER
     --------------------------------------------------------- */

  {
    title: "Exam Helper",

    image: "assets/projects/examhelper.png",

    imageAlt:
      "Exam Helper educational web platform",

    description:
      "A student-focused educational web platform designed to make exam-related learning resources easier to access. The project emphasizes a simple user experience, organized learning content, and convenient navigation to help students find relevant academic resources.",

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Development"
    ],

    features: [
      "Provides a centralized platform for exam-related learning resources",
      "Offers a simple and student-friendly interface",
      "Organizes educational content for convenient access",
      "Designed with straightforward navigation and usability",
      "Deployed as a publicly accessible web application"
    ],

    github: null,

    demo: "https://examhelpeer.netlify.app/",
  },


  /* ---------------------------------------------------------
     5. SENTIMENTAI
     --------------------------------------------------------- */

  {
    title: "SentimentAI – Sentiment-Based Product Recommendation System",

    image: "assets/projects/sentimentai.png",

    imageAlt:
      "SentimentAI product recommendation application with customer review analysis",

    description:
      "A full-stack AI-powered product recommendation platform that analyzes customer reviews to generate sentiment insights and support product discovery. The system combines sentiment analysis, Bayesian ratings, and review-based ranking to help users evaluate products using customer feedback. It includes user authentication, product catalogues, review analysis, recommendation features, and an analytics dashboard.",

    tech: [
      "Python",
      "FastAPI",
      "React.js",
      "Vite",
      "PostgreSQL",
      "NLP",
      "JWT Authentication"
    ],

    features: [
      "Analyzes customer reviews to generate sentiment-based insights",
      "Uses Bayesian ratings and review-based ranking for product evaluation",
      "Provides product catalogues and product recommendation functionality",
      "Includes review prediction and customer feedback analysis",
      "Supports CSV and Excel data uploads for review analysis",
      "Provides dashboard analytics and recommendation views",
      "Implements JWT-based user authentication",
      "Uses PostgreSQL through Neon for database management",
      "Deploys the frontend on Vercel and the FastAPI backend on Render"
    ],

    github:
      "https://github.com/jagadeeshreddy46/Sentiment-Based-Product-Recommendation-System",

    demo:
      "https://sentimentai-one.vercel.app/",
  },


  /* ---------------------------------------------------------
     6. GLOBAL RETAIL PERFORMANCE DASHBOARD
     --------------------------------------------------------- */

  {
    title: "Global Retail Performance Dashboard",

    image: "assets/projects/global retail.png",

    imageAlt:
      "Global Retail Performance Dashboard developed using Power BI",

    description:
      "An end-to-end retail data analytics project based on the Global Store Sales dataset containing 51,290 records. The project combines Python-based exploratory data analysis, SQL querying, and Power BI dashboard development to examine retail sales data, explore business performance, and communicate analytical findings through interactive visualizations and data storytelling.",

    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "SQLite",
      "Power BI",
      "DAX",
      "Jupyter Notebook"
    ],

    features: [
      "Performed exploratory data analysis using Python, Pandas, and NumPy",
      "Queried and analyzed retail sales data using SQL and SQLite",
      "Worked with the global_store_sales dataset containing 51,290 records",
      "Prepared data for business analysis and visualization",
      "Developed Power BI dashboard reports for retail performance analysis",
      "Used DAX to support analytical calculations and KPI reporting",
      "Explored business trends through data storytelling and hypothesis testing",
      "Presented analytical findings through visual reports and structured analysis"
    ],

    github:
      "https://github.com/jagadeeshreddy46/DATA_ANALYTICS_TASK--3",

    demo: null,
  },

];


/* =========================================================
   HTML ESCAPING
   ========================================================= */

function escapeProjectHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}


/* =========================================================
   PROJECT CARD RENDERING
   ========================================================= */

function projectCardHTML(project, index) {

  const gh = project.github
    ? `
      <a
        class="btn btn-ghost btn-sm"
        href="${escapeProjectHTML(project.github)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i data-lucide="github"></i>
        GitHub
      </a>
    `
    : "";

  const demo = project.demo
    ? `
      <a
        class="btn btn-ghost btn-sm"
        href="${escapeProjectHTML(project.demo)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i data-lucide="external-link"></i>
        Live Demo
      </a>
    `
    : "";

  return `
    <article class="project-card reveal" data-index="${index}">

      <div class="project-media">
        <img
          src="${escapeProjectHTML(project.image)}"
          alt="${escapeProjectHTML(project.imageAlt)}"
          loading="lazy"
        />
      </div>

      <div class="project-body">

        <h3>${escapeProjectHTML(project.title)}</h3>

        <p class="project-desc">
          ${escapeProjectHTML(project.description)}
        </p>

        <div class="project-tags">
          ${project.tech
      .map((tech) => `<span>${escapeProjectHTML(tech)}</span>`)
      .join("")}
        </div>

        <div class="project-actions">

          <button
            class="btn btn-outline btn-sm open-project"
            data-index="${index}"
            type="button"
          >
            <i data-lucide="eye"></i>
            View Details
          </button>

          ${gh}
          ${demo}

        </div>

      </div>

    </article>
  `;
}


/* =========================================================
   PROJECT DETAIL MODAL
   ========================================================= */

function openProjectModal(project) {

  const modal = document.getElementById("projectModal");

  if (!modal || !project) return;

  const img = document.getElementById("pmImage");
  const title = document.getElementById("pmTitle");
  const description = document.getElementById("pmDesc");
  const features = document.getElementById("pmFeatures");
  const tags = document.getElementById("pmTags");
  const actionsContainer = document.getElementById("pmActions");

  if (
    !img ||
    !title ||
    !description ||
    !features ||
    !tags ||
    !actionsContainer
  ) {
    console.error("Project modal elements are missing from HTML.");
    return;
  }

  img.src = project.image;
  img.alt = project.imageAlt;

  title.textContent = project.title;

  description.textContent = project.description;

  features.innerHTML = project.features
    .map((feature) => `<li>${escapeProjectHTML(feature)}</li>`)
    .join("");

  tags.innerHTML = project.tech
    .map((tech) => `<span>${escapeProjectHTML(tech)}</span>`)
    .join("");


  /* Modal action buttons */

  const actions = [];

  if (project.github) {
    actions.push(`
      <a
        class="btn btn-primary btn-sm"
        href="${escapeProjectHTML(project.github)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i data-lucide="github"></i>
        View on GitHub
      </a>
    `);
  }

  if (project.demo) {
    actions.push(`
      <a
        class="btn btn-outline btn-sm"
        href="${escapeProjectHTML(project.demo)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i data-lucide="external-link"></i>
        Live Demo
      </a>
    `);
  }

  actions.push(`
    <button
      class="btn btn-ghost btn-sm"
      data-close-modal
      type="button"
    >
      Close
    </button>
  `);

  actionsContainer.innerHTML = actions.join("");

  if (window.lucide) {
    lucide.createIcons();
  }

  if (typeof openModal === "function") {
    openModal(modal);
  } else {
    console.error("openModal() function is not available.");
  }
}


/* =========================================================
   INITIALIZE PROJECTS
   ========================================================= */

function initProjects() {

  const grid = document.getElementById("projectsGrid");

  if (!grid) return;

  // Render all project cards
  grid.innerHTML = PROJECTS
    .map((project, index) => projectCardHTML(project, index))
    .join("");

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Prevent duplicate event listeners
  if (grid.dataset.projectsInitialized === "true") {
    return;
  }

  grid.dataset.projectsInitialized = "true";

  // Handle View Details button clicks
  grid.addEventListener("click", function (event) {

    const button = event.target.closest(".open-project");

    if (!button) return;

    const index = Number(button.dataset.index);

    const selectedProject = PROJECTS[index];

    if (!selectedProject) return;

    openProjectModal(selectedProject);

  });

}


/* =========================================================
   AUTOMATIC INITIALIZATION
   ========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initProjects,
    { once: true }
  );

} else {

  initProjects();

}