(function () {
  const modal = document.getElementById("optin-modal");
  const openButtons = document.querySelectorAll("[data-open-modal]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");
  const nameInput = document.getElementById("lead-name");
  const form = document.getElementById("lead-magnet-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const feedback = document.getElementById("form-feedback");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let lastTrigger = null;

  function openModal(trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (nameInput) {
      window.setTimeout(() => nameInput.focus(), 40);
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // Netlify Forms AJAX submission with graceful fallback redirect to /thank-you
  if (form && submitBtn && feedback) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      feedback.hidden = true;
      feedback.className = "form-feedback";
      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING...";

      try {
        const formData = new FormData(form);
        const body = new URLSearchParams(formData).toString();

        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });

        if (response.ok) {
          window.location.href = "/thank-you";
          return;
        }

        // Local preview servers (without Netlify Forms handler) may return 404/405/501
        if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
          feedback.textContent =
            "Preview mode: form submission works automatically once deployed to Netlify.";
          feedback.classList.add("is-success");
          feedback.hidden = false;
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
          return;
        }

        throw new Error("Submission failed. Please try again.");
      } catch (err) {
        feedback.textContent =
          err instanceof Error ? err.message : "Something went wrong. Please try again.";
        feedback.classList.add("is-error");
        feedback.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }
})();
