const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll('.nav-list a[href^="#"]')];
const wideNav = window.matchMedia("(min-width: 90rem)");

const setHeaderOffset = () => {
  if (!header) return;
  const height = Math.ceil(header.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--sc-header-offset", `${height + 12}px`);
};

const setNavOpen = (open) => {
  if (!navToggle || !siteNav) return;
  siteNav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
};

if (header && navToggle && siteNav) {
  header.classList.add("is-enhanced");
  navToggle.hidden = false;

  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!open);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  const closeWhenWide = () => {
    if (wideNav.matches) setNavOpen(false);
  };
  closeWhenWide();
  wideNav.addEventListener("change", closeWhenWide);
}

if (header && "ResizeObserver" in window) {
  const headerObserver = new ResizeObserver(setHeaderOffset);
  headerObserver.observe(header);
} else if (header) {
  setHeaderOffset();
  window.addEventListener("resize", setHeaderOffset);
}

let scrollPending = false;
const syncScrolled = () => {
  if (!header || scrollPending) return;
  scrollPending = true;
  requestAnimationFrame(() => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    scrollPending = false;
  });
};
syncScrolled();
window.addEventListener("scroll", syncScrolled, { passive: true });

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setCurrent = (id) => {
  navLinks.forEach((link) => {
    const active = id && link.getAttribute("href") === `#${id}`;
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
};

if (sections.length && "IntersectionObserver" in window) {
  const ratios = new Map();
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
    });
    let bestId = null;
    let bestRatio = 0;
    ratios.forEach((ratio, id) => {
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestId = id;
      }
    });
    if (bestRatio > 0) setCurrent(bestId);
    else if (window.scrollY < 80) setCurrent(null);
  }, {
    rootMargin: "-30% 0px -40% 0px",
    threshold: [0, 0.2, 0.4, 0.6, 0.8, 1]
  });
  sections.forEach((section) => sectionObserver.observe(section));
}
