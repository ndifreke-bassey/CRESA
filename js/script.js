const accordions = document.querySelectorAll(".accordion");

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
