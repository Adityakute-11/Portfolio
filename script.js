// Load each website section from its own HTML file.
async function loadPortfolioSections() {
  const placeholders = [...document.querySelectorAll("[data-include]")];

  await Promise.all(placeholders.map(async (placeholder) => {
    const file = placeholder.getAttribute("data-include");
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error(`Could not load ${file}`);
      placeholder.outerHTML = await response.text();
    } catch (error) {
      console.error(error);
      placeholder.innerHTML = `<p class="load-error">Unable to load ${file}. Run the site using a local server.</p>`;
    }
  }));

  initializePortfolio();
}

function initializePortfolio() {
  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Dynamic footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

loadPortfolioSections();
