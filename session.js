/* PLAYER SESSION HISTORY PAGE */

document.addEventListener("DOMContentLoaded", () => {

  // Sidebar toggle
  document.getElementById("toggleSidebar").onclick = () => {
    document.getElementById("sidebar").classList.toggle("show");
  };

  // Animate items
  const animated = document.querySelectorAll("[data-animate]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  animated.forEach(el => observer.observe(el));

  const table = document.getElementById("sessionTable");
  const searchInput = document.getElementById("searchInput");
  const sportFilter = document.getElementById("sportFilter");
  const statusFilter = document.getElementById("statusFilter");

  // Search
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();
    [...table.rows].forEach((row, index) => {
      if (index === 0) return;
      row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
    });
  });

  // Filters
  function applyFilters() {
    [...table.rows].forEach((row, index) => {
      if (index === 0) return;

      const sport = row.cells[1].textContent;
      const status = row.cells[4].textContent;

      row.style.display =
        (sportFilter.value === "" || sport === sportFilter.value) &&
        (statusFilter.value === "" || status.includes(statusFilter.value))
          ? ""
          : "none";
    });
  }

  sportFilter.onchange = applyFilters;
  statusFilter.onchange = applyFilters;
});
