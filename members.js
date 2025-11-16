/* MEMBER MANAGEMENT PANEL */

document.addEventListener("DOMContentLoaded", () => {

  /* SIDEBAR TOGGLE */
  document.getElementById("toggleSidebar").onclick = () => {
    document.getElementById("sidebar").classList.toggle("show");
  };

  /* ANIMATIONS */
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

  /* SEARCH FILTER */
  const searchInput = document.getElementById("searchInput");
  const table = document.getElementById("membersTable");

  searchInput.addEventListener("input", () => {
    let search = searchInput.value.toLowerCase();
    [...table.rows].forEach((row, index) => {
      if (index === 0) return; // skip header
      row.style.display = row.textContent.toLowerCase().includes(search)
        ? ""
        : "none";
    });
  });

  /* DROPDOWN FILTERS */
  const sportFilter = document.getElementById("sportFilter");
  const statusFilter = document.getElementById("statusFilter");

  function applyFilters() {
    [...table.rows].forEach((row, index) => {
      if (index === 0) return;
      const sport = row.cells[2].textContent;
      const status = row.cells[4].textContent;

      row.style.display =
        (sportFilter.value === "" || sport === sportFilter.value) &&
        (statusFilter.value === "" || status.includes(statusFilter.value))
          ? ""
          : "none";
    });
  }

  sportFilter.addEventListener("change", applyFilters);
  statusFilter.addEventListener("change", applyFilters);

  /* FAKED ACTIONS — replace later with real backend */
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.onclick = () => alert("Edit member (future backend action)");
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.onclick = () => confirm("Delete this member? (not implemented)");
  });

  document.getElementById("addMemberBtn").onclick = () => {
    alert("Future feature: Add new member form.");
  };

});
