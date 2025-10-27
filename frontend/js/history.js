document.addEventListener("DOMContentLoaded", () => {
  const bookingList = document.getElementById("bookingList");
  const noBookings = document.getElementById("noBookings");
  const total = document.getElementById("totalBookings");
  const completed = document.getElementById("completedBookings");
  const upcoming = document.getElementById("upcomingBookings");

  function renderBookings() {
    const history = JSON.parse(localStorage.getItem("bookingHistory")) || [];

    // Stats
    total.textContent = history.length;
    completed.textContent = history.filter(b => b.status === "Completed").length;
    upcoming.textContent = history.filter(b => b.status === "Upcoming").length;

    // Handle empty
    if (history.length === 0) {
      bookingList.innerHTML = "";
      noBookings.style.display = "block";
      return;
    } else {
      noBookings.style.display = "none";
    }

    // Render booking cards
    bookingList.innerHTML = history.map((booking, index) => `
      <div class="booking-card">
        <div class="booking-info">
          <div class="icon"><i class="fa-solid fa-car-side"></i></div>
          <div class="details">
            <h4>${booking.school} 
              <span class="status ${booking.status.toLowerCase()}">${booking.status}</span>
            </h4>
            <p class="id">${booking.reference || booking.id}</p>
            <p class="lesson">${booking.package || booking.selectedPackage || "N/A"} • ₱${(booking.price || booking.total || 0).toLocaleString()}</p>
            <div class="meta">
              <span><i class="fa-regular fa-calendar"></i> ${booking.date || booking.lessonDate} at ${booking.time || booking.lessonTime}</span>
              <span><i class="fa-regular fa-user"></i> ${booking.student || booking.firstName + " " + booking.lastName}</span>
              <span><i class="fa-solid fa-location-dot"></i> ${booking.location || "N/A"}</span>
            </div>
          </div>
        </div>
        <div class="card-buttons">
          <button class="view-btn"><i class="fa-regular fa-eye"></i> View Details</button>
          <button class="delete-btn" data-index="${index}"><i class="fa-solid fa-trash"></i> Delete</button>
        </div>
      </div>
    `).join("");

    // Add delete functionality
    document.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.index;
        if (confirm("Are you sure you want to delete this booking?")) {
          history.splice(idx, 1); // Remove from array
          localStorage.setItem("bookingHistory", JSON.stringify(history)); // Update storage
          renderBookings(); // Refresh display
        }
      });
    });
  }

  renderBookings();
});
