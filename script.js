/*
  Green Horizon Landscaping
  Editable areas:
  - Phone/email/social links are in the HTML footer and contact page.
  - Form service: contact.html sends to Formspree.
  - Analytics: paste your Vercel Web Analytics script path below.
  - Speed Insights: paste your Vercel Speed Insights script path below.
*/
const VERCEL_ANALYTICS_SCRIPT_PATH = "";
const VERCEL_SPEED_INSIGHTS_SCRIPT_PATH = "";

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const backToTop = document.querySelector(".back-to-top");
const revealItems = document.querySelectorAll(".reveal");

if (VERCEL_ANALYTICS_SCRIPT_PATH) {
  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };
  const analyticsScript = document.createElement("script");
  analyticsScript.defer = true;
  analyticsScript.src = VERCEL_ANALYTICS_SCRIPT_PATH;
  document.head.appendChild(analyticsScript);
}

if (VERCEL_SPEED_INSIGHTS_SCRIPT_PATH) {
  window.si = window.si || function () {
    (window.siq = window.siq || []).push(arguments);
  };
  const speedInsightsScript = document.createElement("script");
  speedInsightsScript.defer = true;
  speedInsightsScript.src = VERCEL_SPEED_INSIGHTS_SCRIPT_PATH;
  document.head.appendChild(speedInsightsScript);
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 520);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
