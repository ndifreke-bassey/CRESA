const accordions = document.querySelectorAll(".accordion");

const revealItems = document.querySelectorAll(".reveal-item");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => {
    item.classList.add("is-visible");
  });
}

accordions.forEach((accordion) => {
  const panel = accordion.nextElementSibling;
  const isExpanded = accordion.classList.contains("active");

  accordion.setAttribute("aria-expanded", String(isExpanded));
  if (panel) {
    panel.hidden = !isExpanded;
  }

  accordion.addEventListener("click", () => {
    const nextState = accordion.getAttribute("aria-expanded") !== "true";

    accordion.classList.toggle("active", nextState);
    accordion.setAttribute("aria-expanded", String(nextState));

    if (panel) {
      panel.hidden = !nextState;

      if (nextState) {
        panel.querySelectorAll(".reveal-item").forEach((item) => {
          item.classList.add("is-visible");
        });
      }
    }
  });
});

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
  const toggleBackToTopButton = () => {
    const shouldShow =
      document.body.scrollTop > 300 || document.documentElement.scrollTop > 300;

    backToTopButton.style.display = shouldShow ? "inline-flex" : "none";
  };

  window.addEventListener("scroll", toggleBackToTopButton);
  toggleBackToTopButton();

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
