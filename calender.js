/* ADMIN BOOKING CALENDAR */
document.addEventListener("DOMContentLoaded", () => {

  const calendarContainer = document.getElementById("calendar");
  const monthLabel = document.getElementById("monthLabel");
  const popup = document.getElementById("popup");
  const popupDate = document.getElementById("popupDate");
  const popupBookings = document.getElementById("popupBookings");

  let today = new Date();
  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();

  // Sample booking data (replace later with database fetch)
  const bookings = {
    "2025-03-03": [
      { player: "Rahul", time: "6:30 AM", sport: "Football" },
      { player: "Aditi", time: "7:00 PM", sport: "Swimming" }
    ],
    "2025-03-05": [
      { player: "Sunny", time: "5:00 PM", sport: "Tennis" }
    ],
    "2025-03-09": [
      { player: "Vikram", time: "8:00 AM", sport: "Fitness" }
    ]
  };

  function loadCalendar() {
    calendarContainer.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    monthLabel.textContent = today.toLocaleString('en-US', {
      month: 'long',
      year: 'numeric'
    });

    // Blank cells
    for (let i = 0; i < firstDay; i++) {
      calendarContainer.innerHTML += `<div></div>`;
    }

    // Days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      const hasBooking = bookings[dateStr] !== undefined;

      const div = document.createElement("div");
      div.className = "day" + (hasBooking ? " has-booking" : "");
      div.textContent = d;

      if (hasBooking) {
        div.onclick = () => openPopup(dateStr);
      }

      calendarContainer.appendChild(div);
    }

    animate(calendarContainer);
  }

  // Popup
  function openPopup(dateStr) {
    popup.style.display = "flex";
    popupDate.textContent = dateStr;
    popupBookings.innerHTML = bookings[dateStr]
      .map(b => `<p>⚽ ${b.sport} — ${b.player} @ ${b.time}</p>`)
      .join("");
  }

  window.closePopup = () => popup.style.display = "none";

  // Month Navigation
  document.getElementById("prevMonth").onclick = () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    loadCalendar();
  };

  document.getElementById("nextMonth").onclick = () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    loadCalendar();
  };

  // Animations
  function animate(el) {
    el.classList.add("visible");
  }

  // Sidebar toggle
  document.getElementById("toggleSidebar").onclick = () => {
    document.getElementById("sidebar").classList.toggle("show");
  };

  loadCalendar();
});
