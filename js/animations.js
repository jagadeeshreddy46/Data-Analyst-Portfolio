/* =========================================================
   animations.js
   Hero particles, typing effect, custom cursor,
   GSAP scroll reveal and CSS fallback.
   ========================================================= */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =========================================================
     1. HERO PARTICLES
     ========================================================= */

  function initHeroParticles() {
    const container = document.getElementById("heroParticles");

    if (!container || prefersReducedMotion) return;

    // Prevent duplicate particles
    if (container.children.length > 0) return;

    const particleCount = 25;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("span");

      particle.className = "particle";

      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDuration =
        10 + Math.random() * 15 + "s";
      particle.style.animationDelay =
        Math.random() * 10 + "s";
      particle.style.opacity = 0.2 + Math.random() * 0.4;

      fragment.appendChild(particle);
    }

    container.appendChild(fragment);
  }


  /* =========================================================
     2. TYPING EFFECT
     ========================================================= */

  /* =========================================================
    HERO TYPING ANIMATION
    Matches your existing HTML: #typedRole
    ========================================================= */

  function initTyping() {
    const typingElement = document.getElementById("typedRole");

    if (!typingElement) {
      console.warn("Hero typing element #typedRole not found.");
      return;
    }

    const phrases = [
      "I'm a Data Analyst",
      "I'm a Business Analyst",
      "I'm a Data Analytics Enthusiast",
      "I'm a Business Intelligence Enthusiast"
    ];

    if (prefersReducedMotion) {
      typingElement.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (!deleting) {
        characterIndex++;

        typingElement.textContent = currentPhrase.substring(
          0,
          characterIndex
        );

        if (characterIndex === currentPhrase.length) {
          deleting = true;
          setTimeout(type, 1600);
          return;
        }
      } else {
        characterIndex--;

        typingElement.textContent = currentPhrase.substring(
          0,
          characterIndex
        );

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(type, deleting ? 45 : 85);
    }

    type();
  }


  /* =========================================================
     3. CUSTOM CURSOR
     ========================================================= */

  function initCustomCursor() {
    if (
      prefersReducedMotion ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const cursorDot = document.querySelector(
      ".cursor-dot, .custom-cursor-dot"
    );

    const cursorOutline = document.querySelector(
      ".cursor-outline, .custom-cursor-outline"
    );

    if (!cursorDot && !cursorOutline) return;

    document.addEventListener("mousemove", function (event) {
      const x = event.clientX;
      const y = event.clientY;

      if (cursorDot) {
        cursorDot.style.left = x + "px";
        cursorDot.style.top = y + "px";
      }

      if (cursorOutline) {
        cursorOutline.style.left = x + "px";
        cursorOutline.style.top = y + "px";
      }
    });

    document.addEventListener("mouseover", function (event) {
      const target = event.target;

      if (!target || !target.closest) return;

      const interactive = target.closest(
        "a, button, input, textarea, select"
      );

      if (interactive) {
        document.body.classList.add("cursor-hover");
      } else {
        document.body.classList.remove("cursor-hover");
      }
    });
  }


  /* =========================================================
     4. SCROLL REVEAL
     ========================================================= */

  function initScrollReveal() {
    const heroContent = document.querySelector(".hero-content");
    const heroVisual = document.querySelector(".hero-visual");

    const items = Array.from(
      document.querySelectorAll(".reveal, .reveal-up")
    ).filter(function (item) {
      // Never hide or animate hero elements
      if (heroContent && heroContent.contains(item)) return false;
      if (heroVisual && heroVisual.contains(item)) return false;

      return true;
    });

    // Keep hero content visible immediately
    [heroContent, heroVisual].forEach(function (element) {
      if (!element) return;

      element.style.opacity = "1";
      element.style.visibility = "visible";
      element.style.transform = "none";
    });

    // No scroll animations when reduced motion is enabled
    if (prefersReducedMotion) {
      items.forEach(function (item) {
        item.classList.add("visible");
        item.style.opacity = "1";
        item.style.transform = "none";
      });

      return;
    }

    // Nothing to animate
    if (items.length === 0) return;

    /* ---------- GSAP available ---------- */

    if (window.gsap && window.ScrollTrigger) {
      try {
        gsap.registerPlugin(ScrollTrigger);

        items.forEach(function (item) {
          gsap.fromTo(
            item,
            {
              opacity: 0,
              y: 28
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: item,
                start: "top 86%",
                once: true
              }
            }
          );
        });

        return;
      } catch (error) {
        console.warn(
          "GSAP animation failed. Using CSS fallback.",
          error
        );
      }
    }

    /* ---------- CSS fallback ---------- */

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px"
        }
      );

      items.forEach(function (item) {
        observer.observe(item);
      });

    } else {
      // Older browser fallback: show everything
      items.forEach(function (item) {
        item.classList.add("visible");
      });
    }
  }


  /* =========================================================
     5. INITIALIZE ALL ANIMATIONS
     ========================================================= */

  function initAnimations() {
    initHeroParticles();
    initTyping();
    initCustomCursor();
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initAnimations,
      { once: true }
    );
  } else {
    initAnimations();
  }

})();