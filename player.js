document.addEventListener("DOMContentLoaded", () => {

  /* Scroll reveal animations */
  const items = document.querySelectorAll("[data-animate]");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(i => obs.observe(i));


  /* SIDEBAR TOGGLE FOR MOBILE */
  const toggle = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");

  toggle.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

});
