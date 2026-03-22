document.addEventListener("DOMContentLoaded", () => {
  const modeButton = document.getElementById("modeToggle");
  const backToTopButton = document.getElementById("backToTop");
  const yearNode = document.getElementById("year");
  const contactForm = document.getElementById("contactForm");

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  if (modeButton) {
    modeButton.textContent = document.body.classList.contains("dark-mode") ? "Light" : "Dark";
    modeButton.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const darkEnabled = document.body.classList.contains("dark-mode");
      localStorage.setItem("theme", darkEnabled ? "dark" : "light");
      modeButton.textContent = darkEnabled ? "Light" : "Dark";
    });
  }

  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }

  if (backToTopButton) {
    window.addEventListener("scroll", () => {
      backToTopButton.style.display = window.scrollY > 260 ? "block" : "none";
    });
    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");
      const feedback = document.getElementById("formFeedback");

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let valid = true;
      [name, email, message].forEach((field) => field.classList.remove("is-invalid", "is-valid"));

      if (!name.value.trim()) {
        valid = false;
        name.classList.add("is-invalid");
      } else {
        name.classList.add("is-valid");
      }

      if (!emailRegex.test(email.value.trim())) {
        valid = false;
        email.classList.add("is-invalid");
      } else {
        email.classList.add("is-valid");
      }

      if (message.value.trim().length < 10) {
        valid = false;
        message.classList.add("is-invalid");
      } else {
        message.classList.add("is-valid");
      }

      if (valid) {
        feedback.className = "mt-3 text-success";
        feedback.textContent = "Thanks! Your message is valid and ready to send.";
        contactForm.reset();
        [name, email, message].forEach((field) => field.classList.remove("is-valid"));
      } else {
        feedback.className = "mt-3 text-danger";
        feedback.textContent = "Please fix the highlighted fields.";
      }
    });
  }
});
