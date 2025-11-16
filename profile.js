/* PLAYER PROFILE PAGE JS */

document.addEventListener("DOMContentLoaded", () => {

  // Sidebar toggle
  document.getElementById("toggleSidebar").onclick = function() {
    document.getElementById("sidebar").classList.toggle("show");
  };

  // Save button action
  const form = document.querySelector(".profile-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Profile Updated Successfully!");
  });

});
