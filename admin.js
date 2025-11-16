document.addEventListener("DOMContentLoaded", () => {

  /* SIDEBAR TOGGLE FOR MOBILE */
  const toggleBtn = document.getElementById("adminToggleSidebar");
  const sidebar = document.getElementById("adminSidebar");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

  /* SCROLL ANIMATIONS */
  const items = document.querySelectorAll("[data-animate]");
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach(i => observer.observe(i));

  /* COUNTERS ANIMATION */
  const counters = document.querySelectorAll(".card .value");

  counters.forEach(counter => {
    let target = +counter.textContent.replace(/[^0-9]/g, "");
    let prefix = counter.dataset.prefix || "";
    let count = 0;

    let step = () => {
      count += Math.ceil(target / 40);
      if (count < target) {
        counter.textContent = prefix + count;
        requestAnimationFrame(step);
      } else {
        counter.textContent = prefix + target;
      }
    };

    step();
  });

});
