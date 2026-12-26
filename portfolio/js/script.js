// ========================================
// WAAS WEBSITE JAVASCRIPT
// ========================================

// ========================================
// ASCENSION INTRO ANIMATION
// ========================================

const introScreen = document.querySelector("#intro-screen");

if (introScreen) {
  const hasSeenIntro = sessionStorage.getItem("ascension-intro-seen");

  document.body.classList.add("intro-active");

  // First visit: slower introduction
  // Returning visit: shorter introduction
  const introDuration = hasSeenIntro ? 1800 : 6500;

  if (hasSeenIntro) {
    introScreen.classList.add("intro-fast");
  }

  const finishIntro = () => {
    introScreen.classList.add("intro-finished");
    document.body.classList.remove("intro-active");

    sessionStorage.setItem("ascension-intro-seen", "true");

    setTimeout(() => {
      introScreen.remove();
    }, 900);
  };

  setTimeout(finishIntro, introDuration);
}

// MOBILE NAVIGATION
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ========================================
// THEME TOGGLE
// ========================================

const themeToggle = document.querySelector("[data-theme-toggle]");
const html = document.documentElement;

if (themeToggle) {
  // Load saved theme
  const savedTheme = localStorage.getItem("waas-theme");

  if (savedTheme) {
    html.setAttribute("data-theme", savedTheme);
  }

  // Set correct icon
  function updateThemeIcon() {
    const icon = themeToggle.querySelector("[data-lucide]");

    if (!icon) return;

    icon.setAttribute(
      "data-lucide",
      html.getAttribute("data-theme") === "dark" ? "sun" : "moon",
    );

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  updateThemeIcon();

  themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", newTheme);

    themeToggle.setAttribute(
      "aria-label",
      newTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
    );

    localStorage.setItem("waas-theme", newTheme);

    updateThemeIcon();
  });
}

// ========================================
// FAQ ACCORDION
// ========================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  if (!question) return;

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    // Close all questions
    faqItems.forEach((faq) => {
      faq.classList.remove("active");

      const faqQuestion = faq.querySelector(".faq-question");

      if (faqQuestion) {
        faqQuestion.setAttribute("aria-expanded", "false");
      }
    });

    // Open selected question
    if (!isOpen) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
    }
  });
});

// ========================================
// CURRENT YEAR
// ========================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ========================================
// CONTACT FORM SUBMISSION
// ========================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const formStatus = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector(".form-submit");

  if (!formStatus || !submitButton) {
    console.error("Contact form elements are missing.");
  } else {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      formStatus.className = "form-status";
      formStatus.textContent = "";

      submitButton.disabled = true;
      submitButton.innerHTML = "Sending...";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }

        formStatus.textContent =
          "Your enquiry has been sent successfully. We'll be in touch soon.";

        formStatus.className = "form-status success";

        contactForm.reset();
      } catch (error) {
        formStatus.textContent = "Something went wrong. Please try again.";

        formStatus.className = "form-status error";
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML =
          'Send enquiry <i data-lucide="arrow-up-right"></i>';

        if (window.lucide) {
          lucide.createIcons();
        }
      }
    });
  }
}

// AUTOMATIC PRICING PLAN SELECTION

document.addEventListener("click", (event) => {
  const planButton = event.target.closest("[data-plan]");
  if (!planButton) return;

  const selectedPlan = document.querySelector("#selected-plan");
  const planDisplay = document.querySelector("#selected-plan-display");
  const planName = document.querySelector("#selected-plan-name");
  const managementToggle = document.querySelector("#management-toggle");

  if (!selectedPlan || !planDisplay || !planName) return;

  const plan = planButton.dataset.plan;
  const managementChoice = managementToggle?.checked
    ? "Monthly management"
    : "One-time website build";

  selectedPlan.value = plan;
  planName.textContent = `${plan} · ${managementChoice}`;
  planDisplay.hidden = false;
});

// ========================================
// PRICING MANAGEMENT TOGGLE
// ========================================

const managementToggle = document.querySelector("#management-toggle");
const managementDescription = document.querySelector("#management-description");

const selectedManagement = document.querySelector("#selected-management");
const selectedPlanInput = document.querySelector("#selected-plan");
const selectedPlanDisplay = document.querySelector("#selected-plan-display");
const selectedPlanName = document.querySelector("#selected-plan-name");

function updatePricingMode() {
  if (!managementToggle) return;

  const isManaged = managementToggle.checked;

  // UPDATE DESCRIPTION
  if (managementDescription) {
    managementDescription.textContent = isManaged
      ? "We build, host and manage your website through a predictable monthly subscription."
      : "We build your website and hand it over. You handle hosting, updates and ongoing maintenance.";
  }

  // UPDATE PRICING CARDS
  document.querySelectorAll(".pricing-card").forEach((card) => {
    const amount = card.querySelector(".price-amount");
    const period = card.querySelector(".price-period");

    // Update displayed price
    if (amount) {
      amount.textContent = isManaged
        ? amount.dataset.managedPrice
        : amount.dataset.onetimePrice;
    }

    // Update pricing period
    if (period) {
      period.textContent = isManaged ? "/ month" : "";
    }

    // Show or hide setup fees
    card.querySelectorAll(".setup-fee").forEach((setupFee) => {
      setupFee.hidden = !isManaged;
    });

    // Show or hide management-only features
    card.querySelectorAll("[data-management-only]").forEach((feature) => {
      feature.hidden = !isManaged;
    });
  });

  // UPDATE CONTACT FORM MANAGEMENT SELECTION
  const managementChoice = isManaged
    ? "Monthly management"
    : "One-time website build";

  if (selectedManagement) {
    selectedManagement.value = managementChoice;
  }

  if (selectedPlanInput?.value && selectedPlanDisplay && selectedPlanName) {
    selectedPlanName.textContent = `${selectedPlanInput.value} · ${managementChoice}`;
  }
}

// LISTEN FOR TOGGLE CHANGES
if (managementToggle) {
  managementToggle.addEventListener("change", updatePricingMode);
  updatePricingMode();
}

// ========================================
// LUCIDE ICONS
// ========================================

if (window.lucide) {
  lucide.createIcons();
}
