/* PLAYER PERFORMANCE DASHBOARD */

document.addEventListener("DOMContentLoaded", () => {

  // Sidebar toggle
  document.getElementById("toggleSidebar").onclick = () => {
    document.getElementById("sidebar").classList.toggle("show");
  };

  // Animate fade-in
  document.querySelectorAll("[data-animate]").forEach(el => {
    el.classList.add("visible");
  });

  // Simulated stats — replace with backend later
  const stats = {
    attended: 14,
    total: 16,
    hours: 22,
    weekly: [2, 3, 1, 4, 2, 0, 2]
  };

  // Update stats
  document.getElementById("statSessions").textContent = stats.attended;
  document.getElementById("statAttendance").textContent =
    Math.round((stats.attended / stats.total) * 100) + "%";
  document.getElementById("statHours").textContent = stats.hours + "h";

  // Draw simple line chart manually
  const ctx = document.getElementById("performanceChart").getContext("2d");

  const maxVal = Math.max(...stats.weekly);
  const barWidth = 40;
  const gap = 20;

  stats.weekly.forEach((v, i) => {
    const h = (v / maxVal) * 140 + 10;
    ctx.fillStyle = "#5a2cc7";
    ctx.fillRect(gap + i * (barWidth + gap), 180 - h, barWidth, h);
  });

  ctx.fillStyle = "#000";
  ctx.font = "14px Segoe UI";
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((d, i) => {
    ctx.fillText(d, gap + i * (barWidth + gap) + 4, 200);
  });

});
