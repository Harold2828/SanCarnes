const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");
const navLinks = [...document.querySelectorAll('.nav-list a[href^="#"]')];

const syncChrome = () => {
  const y = window.scrollY;

  if (header) header.classList.toggle("is-scrolled", y > 12);

  if (backToTop) {
    const isVisible = y > 520;
    backToTop.classList.toggle("is-visible", isVisible);
    backToTop.setAttribute("aria-hidden", String(!isVisible));
    backToTop.tabIndex = isVisible ? 0 : -1;
  }

  const marker = y + window.innerHeight * 0.42;
  let current = null;
  sections.forEach((section) => {
    if (section.offsetTop <= marker) current = section.id;
  });
  setCurrent(current);
};

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setCurrent = (id) => {
  navLinks.forEach((link) => {
    const active = id && link.getAttribute("href") === `#${id}`;
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
};

syncChrome();
window.addEventListener("scroll", syncChrome, { passive: true });
