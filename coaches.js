/* COACH MANAGEMENT LOGIC */

document.addEventListener("DOMContentLoaded", () => {

  // SIDEBAR TOGGLE (mobile)
  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

  // SCROLL ANIMATIONS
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

  // SEARCH FILTER (by ID or name)
  const searchInput = document.getElementById("searchInput");
  const table = document.getElementById("coachesTable");

  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    [...table.rows].forEach((row, index) => {
      if (index === 0) return; // skip header
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(term) ? "" : "none";
    });
  });

  // DROPDOWN FILTERS
  const sportFilter = document.getElementById("sportFilter");
  const statusFilter = document.getElementById("statusFilter");

  function applyFilters() {
    [...table.rows].forEach((row, index) => {
      if (index === 0) return;

      const sport = row.cells[2].textContent.trim();
      const statusText = row.cells[5].textContent.trim(); // Active / Inactive

      const sportOK = sportFilter.value === "" || sport === sportFilter.value;
      const statusOK = statusFilter.value === "" || statusText.includes(statusFilter.value);

      row.style.display = (sportOK && statusOK) ? "" : "none";
    });
  }

  sportFilter.addEventListener("change", applyFilters);
  statusFilter.addEventListener("change", applyFilters);

  // Dummy action buttons (for future backend)
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Edit coach - backend integration can go here.");
    });
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const ok = confirm("Remove this coach? (Not actually deleting, UI only for now)");
      if (ok) {
        const row = btn.closest("tr");
        row.style.opacity = 0.4;
      }
    });
  });

  // Add coach (future form)
  document.getElementById("addCoachBtn").addEventListener("click", () => {
    alert("Add Coach form can be implemented here (modal / separate page).");
  });

});
