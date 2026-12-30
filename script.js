document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.querySelector(".hero");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (heroSection && !prefersReducedMotion) {
    try {
      if (!sessionStorage.getItem("heroAnimated")) {
        sessionStorage.setItem("heroAnimated", "1");
        heroSection.classList.add("hero-animate");
      }
    } catch {
      heroSection.classList.add("hero-animate");
    }
  }

  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // Mobile nav toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Delivery route line scroll progress & stop highlights
  const routeFill = document.getElementById("routeFill");
  const routeStops = document.querySelectorAll(".route-stop");
  const stopIds = ["profile", "skills", "work", "experience", "contact"];
  const stopEls = stopIds.map((id) => document.getElementById(id)).filter(Boolean);

  function updateRouteProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (routeFill) {
      routeFill.style.width = `${progress}%`;
      routeFill.style.setProperty("--route-progress", `${progress}%`);
    }

    let activeIndex = 0;
    stopEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        activeIndex = idx;
      }
    });

    routeStops.forEach((stop, idx) => {
      stop.classList.toggle("is-active", idx === activeIndex);
      stop.classList.toggle("is-passed", idx < activeIndex);
    });
  }

  window.addEventListener("scroll", updateRouteProgress, { passive: true });
  updateRouteProgress();

  // Interactive cardboard skill boxes
  const boxLids = document.querySelectorAll(".box-lid");
  boxLids.forEach((lid) => {
    lid.addEventListener("click", () => {
      const isExpanded = lid.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;
      lid.setAttribute("aria-expanded", String(nextState));

      const stateLabel = lid.querySelector(".box-state");
      if (stateLabel) {
        stateLabel.textContent = nextState ? "Opened" : "Tap to open";
      }

      const content = lid.nextElementSibling;
      if (content) {
        content.hidden = !nextState;
      }
    });
  });

  // Returns Desk reverse parcel animation on scroll
  const returnsCard = document.getElementById("returnsDeskCard");
  if (returnsCard && "IntersectionObserver" in window) {
    const returnsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            returnsCard.classList.add("is-resolved");
            returnsObserver.unobserve(returnsCard);
          }
        });
      },
      { threshold: 0.3 }
    );
    returnsObserver.observe(returnsCard);
  } else if (returnsCard) {
    returnsCard.classList.add("is-resolved");
  }

  // Recruiter Express View Modal
  const expressBtn = document.getElementById("expressBtn");
  const expressModal = document.getElementById("expressModal");
  const expressClose = document.getElementById("expressClose");
  const expressBackdrop = document.getElementById("expressBackdrop");

  function openExpressModal() {
    if (!expressModal) return;
    expressModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (expressClose) expressClose.focus();
  }

  function closeExpressModal() {
    if (!expressModal) return;
    expressModal.hidden = true;
    document.body.style.overflow = "";
    if (expressBtn) expressBtn.focus();
  }

  if (expressBtn) expressBtn.addEventListener("click", openExpressModal);
  if (expressClose) expressClose.addEventListener("click", closeExpressModal);
  if (expressBackdrop) expressBackdrop.addEventListener("click", closeExpressModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && expressModal && !expressModal.hidden) {
      closeExpressModal();
    }
  });
});
