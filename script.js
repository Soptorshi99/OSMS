document.addEventListener("DOMContentLoaded", () => {

  /* ===========================
     MOBILE MENU TOGGLE
  ============================ */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      nav.classList.toggle("open");
    });
  }

  // Close mobile nav when clicking a link
  document.querySelectorAll(".site-nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("open");
    });
  });


  /* ===========================
     PLAYER LOGIN → player.html
  ============================ */
  const userBtn = document.getElementById("userLoginBtn");
  if (userBtn) {
    ;
  }


  /* ===========================
     ADMIN LOGIN → Show Pricing
  ============================ */
  const adminBtn = document.getElementById("adminLoginBtn");
  const pricingSection = document.getElementById("pricingSection");

  if (adminBtn && pricingSection) {
    ;
  }

  /* Hide pricing by default (for players) */
  if (pricingSection) {
    pricingSection.style.display = "none";
  }


  /* ===========================
     CTA Buttons Scroll Behavior
  ============================ */
  const bookDemoBtn = document.getElementById("bookDemoBtn");
  const watchTourBtn = document.getElementById("watchTourBtn");
  const contactSection = document.getElementById("contact");

  if (bookDemoBtn && contactSection) {
    bookDemoBtn.addEventListener("click", () => {
      contactSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (watchTourBtn) {
    watchTourBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }


  /* ===========================
     SCROLL-IN ANIMATIONS
  ============================ */
  const animatedElements = document.querySelectorAll("[data-animate]");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedElements.forEach(el => observer.observe(el));


  /* ===========================
     TESTIMONIAL SLIDER
  ============================ */
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");

  let index = 0;

  function showSlide(i) {
    if (i < 0) i = slides.length - 1;
    if (i >= slides.length) i = 0;

    index = i;

    slides.forEach((slide, n) => slide.classList.toggle("active", n === index));
    dots.forEach((dot, n) => dot.classList.toggle("active", n === index));
  }

  // Button controls
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(index - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(index + 1);
    });
  }

  // Dots click
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const slideIndex = parseInt(dot.getAttribute("data-index"));
      showSlide(slideIndex);
    });
  });

  // Auto slide every 7 seconds
  setInterval(() => {
    showSlide(index + 1);
  }, 7000);


  /* ===========================
     CONTACT FORM SUBMISSION
  ============================ */
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Thank you! Our team will reach out soon.");
      contactForm.reset();
    });
  }

});
