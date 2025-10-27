document.addEventListener("DOMContentLoaded", () => {
  const $id = (id) => document.getElementById(id);
  const fmtCurrency = (n) =>
    new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(n || 0);
  const formatDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return isNaN(d)
      ? iso
      : d.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
  };
  const escapeHtml = (s) =>
    s
      ? String(s).replace(/[&<>"']/g, (m) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))
      : "";

  // Retrieve saved data
  const formData = JSON.parse(localStorage.getItem("formData") || "{}");
  const lesson = JSON.parse(localStorage.getItem("lessonDetails") || "{}");
  const notes = lesson.notes || lesson.additionalNotes || localStorage.getItem("additionalNotes") || "";

  // Extract details
  const school = formData.school_name || formData.schoolName || "Not selected";
  const firstName = formData.firstName || "";
  const lastName = formData.lastName || "";
  const email = formData.email || "";
  const birthday = formData.dob || "";
  const phone = formData.phone || "";
  const licenseCode = formData.licenseCode || lesson.licenseCode || "";
  const lessonType = (lesson.lessonType || formData.lessonType || "").toLowerCase();
  const vehicleType = lesson.vehicle || formData.vehicleType || "";
  const packageName = lesson.selectedPackage || "";
  const transmission = lesson.transmission || "";
  const motorType = lesson.motorType || "";
  const lessonDate = lesson.lessonDate || "";
  const lessonTime = lesson.lessonTime || "";
  const location = lesson.location || "";
  const modeOfLesson = lesson.modeOfLesson || "Classroom";

  // Duration mapping
  const packageDuration = {
    "Beginner Package": "1 hour",
    "Intermediate Package": "2 hours",
    "Advanced Package": "3 hours",
    "Defensive Driving Package": "1.5 hours",
    "Per Hour Lesson": "1 hour",
    "Beginner Motorcycle Package": "1 hour",
    "Intermediate Motorcycle Package": "2 hours",
    "Advanced Motorcycle Package": "3 hours",
    "Defensive Riding Package": "1.5 hours",
    "Per Hour Ride": "1 hour",
  };

  const duration = lesson.duration || packageDuration[packageName] || "1 hour";
  const savedTotal = lesson.totalPrice || formData.totalAmount || 0;

  const priceLabel =
    lessonType.includes("theoretical")
      ? `Theoretical ${licenseCode === "A" || licenseCode === "A1" ? "Motorcycle" : "Car"} Course`
      : lessonType.includes("car")
      ? `Practical Car – ${packageName}`
      : lessonType.includes("motor")
      ? `Practical Motorcycle – ${packageName}`
      : "Selected Lesson";

  // Populate confirmation page info
  $id("studentInfo").innerHTML = `
    <div>
      <p><strong>First Name:</strong> ${escapeHtml(firstName)}</p>
      <p><strong>Last Name:</strong> ${escapeHtml(lastName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Birthday:</strong> ${formatDate(birthday)}</p>
    </div>
    <div>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>School:</strong> ${escapeHtml(school)}</p>
    </div>
  `;

  if (lessonType.includes("theoretical")) {
    $id("lessonInfo").innerHTML = `
      <p><strong>Lesson Type:</strong> Theoretical</p>
      <p><strong>License Code:</strong> ${escapeHtml(licenseCode)}</p>
      <p><strong>Lesson Mode:</strong> ${escapeHtml(modeOfLesson)}</p>
    `;
  } else if (lessonType.includes("car")) {
    $id("lessonInfo").innerHTML = `
      <p><strong>Lesson Type:</strong> Practical – Car</p>
      <p><strong>License Code:</strong> ${escapeHtml(licenseCode)}</p>
      <p><strong>Lesson Package:</strong> ${escapeHtml(packageName)}</p>
      <p><strong>Transmission:</strong> ${escapeHtml(transmission)}</p>
      <p><strong>Vehicle Type:</strong> ${escapeHtml(vehicleType)}</p>
    `;
  } else if (lessonType.includes("motor")) {
    $id("lessonInfo").innerHTML = `
      <p><strong>Lesson Type:</strong> Practical – Motorcycle</p>
      <p><strong>License Code:</strong> ${escapeHtml(licenseCode)}</p>
      <p><strong>Lesson Package:</strong> ${escapeHtml(packageName)}</p>
      <p><strong>Motorcycle Type:</strong> ${escapeHtml(motorType)}</p>
    `;
  }

  $id("scheduleInfo").innerHTML = `
    <p><strong>Date:</strong> ${lessonDate ? formatDate(lessonDate) : "Not set"}</p>
    <p><strong>Time Slot:</strong> ${escapeHtml(lessonTime) || "Not set"}</p>
    ${lessonType.includes("theoretical") ? "" : `<p><strong>Duration:</strong> ${escapeHtml(duration)}</p>`}
  `;

  $id("locationInfo").innerHTML = lessonType.includes("theoretical")
    ? `<p><strong>Lesson Mode:</strong> ${escapeHtml(modeOfLesson)}</p>`
    : `<p><strong>Lesson Location:</strong> ${escapeHtml(location) || "Not provided"}</p>`;

  $id("priceInfo").innerHTML = `
    <p><strong>Selected:</strong> ${escapeHtml(priceLabel)}</p>
    <p><strong>Total Price:</strong> ${fmtCurrency(savedTotal)}</p>
  `;

  $id("notesInfo").innerHTML = `<p>${notes ? escapeHtml(notes) : "No additional notes provided."}</p>`;

  // Back button
  $id("prevBtn").addEventListener("click", () => {
    window.location.href = "../html/booking-step5.html";
  });

  // ✅ Fixed: Send booking data to backend
  $id("finishBtn").addEventListener("click", async () => {
    const bookingData = {
      school_name: school,
      first_name: firstName,
      last_name: lastName,
      email: email,
      dob: birthday,
      phone: phone,
      lesson_type: lessonType,
      vehicle_type: vehicleType,
      license_code: licenseCode,
      lesson_details: {
        package: packageName,
        transmission,
        motorType,
        date: lessonDate,
        time: lessonTime,
        duration,
        location,
        modeOfLesson,
        price: savedTotal,
      },
      notes,
      status: "Upcoming",
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) throw new Error("Failed to save booking");

      const result = await response.json();
      console.log("Booking saved:", result);

      // Optional: save confirmation locally
      localStorage.setItem("lessonDetails", JSON.stringify({ ...lesson, confirmed: true, price: savedTotal }));

      // Redirect to success page
      window.location.href = "booking-success.html";
    } catch (err) {
      console.error("Error saving booking:", err);
      alert("Error saving booking. Please try again.");
    }
  });
});
