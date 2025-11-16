/* BOOKING PAGE SCRIPT */

document.addEventListener("DOMContentLoaded", () => {

  const slotGrid = document.getElementById("slotGrid");
  const datePicker = document.getElementById("datePicker");
  const sportSelect = document.getElementById("sportSelect");

  const popup = document.getElementById("popup");
  const popupText = document.getElementById("popupText");
  const confirmBtn = document.getElementById("confirmBtn");

  /* TIME SLOTS */
  const slots = [
    "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM",
    "3:00 PM", "4:00 PM", "5:00 PM",
    "6:00 PM", "7:00 PM", "8:00 PM"
  ];

  /* Generate Slots */
  function generateSlots() {

    slotGrid.innerHTML = "";

    if (!sportSelect.value || !datePicker.value) {
      slotGrid.innerHTML = "<p>Please select sport & date.</p>";
      return;
    }

    slots.forEach(time => {
      const div = document.createElement("div");
      div.className = "slot";
      div.textContent = time;

      div.onclick = () => openPopup(time);

      slotGrid.appendChild(div);
    });
  }

  /* Popup */
  function openPopup(time) {
    popup.style.display = "flex";
    popupText.innerHTML = `
      <b>Sport:</b> ${sportSelect.value}<br>
      <b>Date:</b> ${datePicker.value}<br>
      <b>Time:</b> ${time}
    `;

    confirmBtn.onclick = () => {
      alert("Booking Confirmed!");
      popup.style.display = "none";
    };
  }

  window.closePopup = () => {
    popup.style.display = "none";
  };

  /* Re-generate slots when input changes */
  datePicker.onchange = generateSlots;
  sportSelect.onchange = generateSlots;

  /* SIDEBAR MOBILE TOGGLE */
  document.getElementById("toggleSidebar").onclick = function() {
    document.getElementById("sidebar").classList.toggle("show");
  };

});
