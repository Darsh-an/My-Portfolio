// Contact form alert (safe-guarded)
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! I'll get back to you soon.");
    this.reset();
  });
}

// Mobile menu toggle (safe-guarded)
const mobileToggle = document.querySelector(".mobile-menu"); // container/button
const mobileIcon = mobileToggle ? mobileToggle.querySelector("i") : null;
const mobileDropdown = document.querySelector(".mobile-dropdown");

if (mobileIcon && mobileDropdown) {
  mobileIcon.addEventListener("click", () => {
    mobileDropdown.classList.toggle("active");
    mobileIcon.classList.toggle("fa-bars");
    mobileIcon.classList.toggle("fa-times");
  });

  document.querySelectorAll(".mobile-dropdown a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDropdown.classList.remove("active");
      mobileIcon.classList.remove("fa-times");
      mobileIcon.classList.add("fa-bars");
    });
  });
}

// Intersection Observer animations (safe-guarded)
if ("IntersectionObserver" in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    observer.observe(section);
  });

  const hero = document.querySelector(".hero");
  if (hero) {
    hero.style.opacity = "1";
    hero.style.transform = "translateY(0)";
  }
} else {
  // Fallback: make sections visible if IntersectionObserver not supported
  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "1";
    section.style.transform = "translateY(0)";
  });
}
