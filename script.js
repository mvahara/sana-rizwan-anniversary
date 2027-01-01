
document.addEventListener("DOMContentLoaded", () => {

  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".nav-link")];

  const previousButton = document.getElementById("previousPage");
  const nextButton = document.getElementById("nextPage");
  const pageIndicator = document.getElementById("pageIndicator");

  const envelope = document.getElementById("envelope");
  const openEnvelope = document.getElementById("openEnvelope");

  let currentPage = 0;

  // SHOW SELECTED SECTION
  function showPage(index) {

    if (index < 0 || index >= pages.length) return;

    currentPage = index;

    pages.forEach((page, i) => {
      page.classList.toggle("active", i === currentPage);
    });

    navLinks.forEach((link, i) => {
      link.classList.toggle("active", i === currentPage);
    });

    const number = String(currentPage + 1).padStart(2, "0");
    pageIndicator.textContent = `${number} / 05`;

    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;

    previousButton.style.opacity = currentPage === 0 ? "0.35" : "1";
    nextButton.style.opacity =
      currentPage === pages.length - 1 ? "0.35" : "1";

    // Update browser hash
    const sectionIds = ["home", "letter", "memories", "reasons", "forever"];
    history.replaceState(null, "", "#" + sectionIds[currentPage]);
  }

  // TOP NAVIGATION
  navLinks.forEach((link, index) => {
    link.addEventListener("click", () => {
      showPage(index);
    });
  });

  // PREVIOUS BUTTON
  previousButton.addEventListener("click", () => {
    showPage(currentPage - 1);
  });

  // NEXT BUTTON
  nextButton.addEventListener("click", () => {
    showPage(currentPage + 1);
  });

  // OPEN ENVELOPE
  openEnvelope.addEventListener("click", () => {

    if (envelope.classList.contains("open")) {
      showPage(1);
      return;
    }

    envelope.classList.add("open");
    openEnvelope.textContent = "Enter Our Story ♥";

    setTimeout(() => {
      showPage(1);
    }, 1800);

  });

  // CLICK ENVELOPE DIRECTLY
  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    openEnvelope.textContent = "Enter Our Story ♥";
  });

  // REASON CARDS
  document.querySelectorAll(".reason-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("selected");
    });
  });

  // KEYBOARD NAVIGATION
  document.addEventListener("keydown", event => {

    if (event.key === "ArrowRight") {
      showPage(Math.min(currentPage + 1, pages.length - 1));
    }

    if (event.key === "ArrowLeft") {
      showPage(Math.max(currentPage - 1, 0));
    }

  });

  // TOUCH SWIPE NAVIGATION
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener("touchend", event => {
    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 70) return;

    if (difference > 0) {
      showPage(Math.min(currentPage + 1, pages.length - 1));
    } else {
      showPage(Math.max(currentPage - 1, 0));
    }

  }, { passive: true });

  // START WEBSITE
  showPage(0);

});
