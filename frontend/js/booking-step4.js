// Step 4 logic: show correct section, handle validation, save data
document.addEventListener("DOMContentLoaded", () => {
  try { if (typeof updateProgress === "function") updateProgress(4); } catch(e) {}

  const formData = JSON.parse(localStorage.getItem("formData") || "{}");
  const saved = JSON.parse(localStorage.getItem("lessonDetails") || "{}");

  // --- Normalize lesson type and DL code ---
  let lessonType = (formData.lessonType || "").toLowerCase();
  const dl = (formData.licenseCode || "").toUpperCase();

  // --- Identify which practical section to show ---
  if (lessonType === "practical") {
    if (dl === "A" || dl === "A1") {
      lessonType = "practical-motorcycle";
    } else if (dl === "B" || dl === "B1") {
      lessonType = "practical-car";
    }
  } else if (lessonType === "theoretical") {
    lessonType = "theoretical";
  }

  // --- DOM Elements ---
  const theoSection = document.getElementById("theoreticalDetails");
  const carSection = document.getElementById("practicalCarDetails");
  const motorSection = document.getElementById("practicalMotorDetails");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const classroomBtn = document.querySelector("#theoreticalDetails .mode-option");

if (classroomBtn) {
  const priceBoxId = "theoreticalPriceBox";
  const selectedSchool = formData.schoolName || "UPS Driving School";

  // Determine if user is for car or motorcycle theoretical course
  const dl = (formData.licenseCode || "").toUpperCase();
  const isCar = dl === "B" || dl === "B1";
  const isMotorcycle = dl === "A" || dl === "A1";
  const lessonKey = isCar ? "car" : isMotorcycle ? "motorcycle" : "car";

  // Start unselected
  classroomBtn.classList.remove("active");

  function updateTheoPrice(show) {
    const oldBox = document.getElementById(priceBoxId);
    if (oldBox) oldBox.remove();

    if (show) {
      const price = packagePricing[selectedSchool].theoretical[lessonKey];
      const infoBox = document.createElement("div");
      infoBox.id = priceBoxId;
      infoBox.className = "price-info";
      infoBox.style.marginTop = "15px";
      infoBox.style.padding = "12px";
      infoBox.style.borderRadius = "10px";
      infoBox.style.background = "#222";
      infoBox.style.color = "#fff";
      infoBox.style.fontSize = "14px";
      infoBox.innerHTML = `<strong>${selectedSchool}</strong><br>Theoretical ${
        lessonKey === "car" ? "Car" : "Motorcycle"
      }: ₱${price.toLocaleString()}`;
      classroomBtn.parentElement.appendChild(infoBox);
    }
  }

  classroomBtn.addEventListener("click", () => {
    const isActive = classroomBtn.classList.toggle("active");
    updateTheoPrice(isActive);
  });
}
  
  // Hide all by default
  theoSection.style.display = "none";
  carSection.style.display = "none";
  motorSection.style.display = "none";

  // --- Show the correct section ---
  if (lessonType === "theoretical") {
    theoSection.style.display = "block";
  } else if (lessonType === "practical-car") {
    carSection.style.display = "block";
  } else if (lessonType === "practical-motorcycle") {
    motorSection.style.display = "block";
  }

  // --- Vehicle / Motorcycle options based on DL code ---
  const carTypeSelect = document.getElementById("carType");
  const motorTypeSelect = document.getElementById("motorType");

  if (dl === "A") {
    motorTypeSelect.innerHTML = `
      <option value="">Select motorcycle type</option>
      <option>Standard Motorcycle</option>
      <option>Scooter</option>
      <option>Underbone</option>
      <option>Manual Transmission Motorcycle</option>
      <option>Motorcycle with Sidecar</option>
      <option>Student's Own Motorcycle</option>`;
  } else if (dl === "A1") {
    motorTypeSelect.innerHTML = `
      <option value="">Select tricycle type</option>
      <option>Standard Tricycle</option>
      <option>Passenger Tricycle</option>
      <option>Cargo Tricycle</option>
      <option>Electric Tricycle (E-Trike)</option>
      <option>Student's Own Tricycle</option>`;
  } else if (dl === "B") {
    carTypeSelect.innerHTML = `
      <option value="">Select vehicle type</option>
      <option>Light Vehicle (Sedan)</option>
      <option>Compact Car / Hatchback</option>
      <option>SUV (below 4500kg GVW)</option>
      <option>Pickup Truck (Light Duty)</option>
      <option>Student's Own Vehicle</option>`;
  } else if (dl === "B1") {
    carTypeSelect.innerHTML = `
      <option value="">Select vehicle type</option>
      <option>Passenger Van</option>
      <option>Utility Vehicle (MPV)</option>
      <option>Mini Bus / Shuttle Type</option>
      <option>Light Delivery Van</option>
      <option>Student's Own Van</option>`;
  }

  // --- Disable past dates ---
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];

  ["carDate", "motorDate", "lessonDateTheo"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = todayStr;
  });

  // --- Lesson package fixed pricing by school ---
  const packagePricing = {
    "UPS Driving School": {
      theoretical: { car: 2400, motorcycle: 2200 },
      car: { beginner: 5300, intermediate: 6200, advanced: 7000, defensive: 5500, perHour: 1200 },
      motorcycle: { beginner: 4000, intermediate: 4800, advanced: 5500, defensive: 4500, perHour: 1000 }
    },
    "PDI Driving Institute": {
      theoretical: { car: 2300, motorcycle: 2100 },
      car: { beginner: 5000, intermediate: 5800, advanced: 6800, defensive: 5300, perHour: 1100 },
      motorcycle: { beginner: 3800, intermediate: 4700, advanced: 5400, defensive: 4200, perHour: 950 }
    },
    "Bakersfield Driving Academy": {
      theoretical: { car: 2600, motorcycle: 2400 },
      car: { beginner: 5500, intermediate: 6500, advanced: 7500, defensive: 6000, perHour: 1300 },
      motorcycle: { beginner: 4300, intermediate: 5200, advanced: 6000, defensive: 4800, perHour: 1050 }
    },
    "Blue Chip Driving School": {
      theoretical: { car: 2200, motorcycle: 2000 },
      car: { beginner: 5200, intermediate: 6300, advanced: 7200, defensive: 5800, perHour: 1250 },
      motorcycle: { beginner: 4100, intermediate: 5000, advanced: 5700, defensive: 4600, perHour: 1000 }
    }
  };

  const selectedSchool = formData.schoolName || "UPS Driving School";

  // --- Show price when a package is selected ---
function showPackagePrice(packageName, type) {
  const pkgKey = packageName.toLowerCase().includes("beginner") ? "beginner"
    : packageName.toLowerCase().includes("intermediate") ? "intermediate"
    : packageName.toLowerCase().includes("advanced") ? "advanced"
    : packageName.toLowerCase().includes("defensive") ? "defensive"
    : "perHour";

  const price = packagePricing[selectedSchool][type][pkgKey];
  const containerId = type === "car" ? "carPackages" : "motorPackages";
  const container = document.getElementById(containerId);

  // Remove any old price boxes first
  const oldInfo = container.parentElement.querySelectorAll(".price-info");
  oldInfo.forEach(el => el.remove());

  // Create a fresh one
  const infoBox = document.createElement("div");
  infoBox.className = "price-info";
  infoBox.style.marginTop = "15px";
  infoBox.style.padding = "12px";
  infoBox.style.borderRadius = "10px";
  infoBox.style.background = "#222";
  infoBox.style.color = "#fff";
  infoBox.style.fontSize = "14px";

  infoBox.innerHTML = `<strong>${selectedSchool}</strong><br>${packageName}: ₱${price.toLocaleString()}`;
  container.parentElement.appendChild(infoBox);
}

// --- Remove price display when no package is selected ---
function clearPackagePrice(type) {
  const containerId = type === "car" ? "carPackages" : "motorPackages";
  const container = document.getElementById(containerId);
  const infoBoxes = container.parentElement.querySelectorAll(".price-info");
  infoBoxes.forEach(box => box.remove());
}

// --- Wire package buttons ---
function wirePackages(containerId, type) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const buttons = container.querySelectorAll(".package-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const isActive = btn.classList.contains("active");

      // Clear all states first
      buttons.forEach(b => b.classList.remove("active"));
      clearPackagePrice(type);

      // If clicked again (to unselect), just stop here
      if (isActive) return;

      // Otherwise, mark new one and show price
      btn.classList.add("active");
      showPackagePrice(btn.dataset.package, type);
    });
  });
}

wirePackages("carPackages", "car");
wirePackages("motorPackages", "motorcycle");


  // --- Navigation ---
  prevBtn.addEventListener("click", () => window.location.href = "booking-step3.html");

  nextBtn.addEventListener("click", () => {
    const data = {};
    const todayStr = new Date().toISOString().split("T")[0];

    if (theoSection.style.display === "block") {
      const classroomBtn = document.querySelector("#theoreticalDetails .mode-option");
      const lessonDate = document.getElementById("lessonDateTheo");
      const lessonTime = document.getElementById("lessonTimeTheo");
      if (!classroomBtn.classList.contains("active")) return alert("Please select mode.");
      if (!lessonDate.value || lessonDate.value < todayStr) return alert("Please choose a valid date.");
      if (!lessonTime.value) return alert("Please choose a time.");

      data.lessonType = "theoretical";
      data.modeOfLesson = "classroom";
      data.lessonDate = lessonDate.value;
      data.lessonTime = lessonTime.value;
    } else if (carSection.style.display === "block") {
      const pkg = document.querySelector("#carPackages .package-btn.active");
      const date = document.getElementById("carDate");
      const time = document.getElementById("carTime");
      const transmission = document.getElementById("carTransmission");
      const typeSel = document.getElementById("carType");
      const loc = document.getElementById("lessonLocation");
      if (!pkg) return alert("Please select a lesson package.");
      if (!date.value || date.value < todayStr) return alert("Please choose a valid date.");
      if (!time.value) return alert("Please choose a time slot.");
      if (!transmission.value) return alert("Please choose a transmission type.");
      if (!typeSel.value) return alert("Please choose a vehicle type.");
      if (!loc.value.trim()) return alert("Please enter location.");

      data.lessonType = "practical-car";
      data.selectedPackage = pkg.dataset.package;
      data.lessonDate = date.value;
      data.lessonTime = time.value;
      data.transmission = transmission.value;
      data.vehicle = typeSel.value;
      data.location = loc.value.trim();
    } else if (motorSection.style.display === "block") {
      const pkg = document.querySelector("#motorPackages .package-btn.active");
      const date = document.getElementById("motorDate");
      const time = document.getElementById("motorTime");
      const typeSel = document.getElementById("motorType");
      const loc = document.getElementById("motorLocation");
      if (!pkg) return alert("Please select a lesson package.");
      if (!date.value || date.value < todayStr) return alert("Please choose a valid date.");
      if (!time.value) return alert("Please choose a time slot.");
      if (!typeSel.value) return alert("Please choose a motorcycle type.");
      if (!loc.value.trim()) return alert("Please enter location.");

      data.lessonType = "practical-motorcycle";
      data.selectedPackage = pkg.dataset.package;
      data.lessonDate = date.value;
      data.lessonTime = time.value;
      data.motorType = typeSel.value;
      data.location = loc.value.trim();
    }

    localStorage.setItem("lessonDetails", JSON.stringify(data));
    window.location.href = "booking-step5.html";
  });
});
