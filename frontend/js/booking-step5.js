// Initialize step
document.addEventListener('DOMContentLoaded', () => {
  updateProgress(5);
});

// Load saved notes if any
const notes = localStorage.getItem("additionalNotes") || "";
document.getElementById("notes").value = notes;

// Save notes as they're typed
document.getElementById("notes").addEventListener("input", (e) => {
  localStorage.setItem("additionalNotes", e.target.value);
});

// Navigation
document.getElementById("prevBtn").addEventListener("click", () => {
  window.location.href = "booking-step4.html";
});

document.getElementById("nextBtn").addEventListener("click", () => {
  window.location.href = "booking-step6.html";
});