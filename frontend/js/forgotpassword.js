const emailForm = document.getElementById("emailForm");
const otpForm = document.getElementById("otpForm");
const passwordForm = document.getElementById("passwordForm");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const emailInput = document.getElementById("email");
const displayEmail = document.getElementById("displayEmail");
const error1 = document.getElementById("error1");
const error2 = document.getElementById("error2");
const error3 = document.getElementById("error3");

const otpInputs = document.querySelectorAll(".otp");
let otpCode = "";
let email = "";

// Regex for password
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Step 1: Send OTP
emailForm.addEventListener("submit", (e) => {
  e.preventDefault();
  email = emailInput.value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error1.textContent = "Enter a valid email";
    return;
  }

  error1.textContent = "";
  step1.classList.add("hidden");
  step2.classList.remove("hidden");
  displayEmail.textContent = email;

  otpInputs[0].focus();
});

// OTP input auto move
otpInputs.forEach((input, index) => {
  input.addEventListener("input", (e) => {
    if (/^[0-9]$/.test(e.target.value)) {
      if (index < otpInputs.length - 1) otpInputs[index + 1].focus();
    } else {
      e.target.value = "";
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !input.value && index > 0) {
      otpInputs[index - 1].focus();
    }
  });
});

// Step 2: Verify OTP
otpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  otpCode = Array.from(otpInputs).map((i) => i.value).join("");

  if (otpCode.length !== 5) {
    error2.textContent = "Please enter all 5 digits of OTP.";
    return;
  }

  if (otpCode === "12345") {
    error2.textContent = "";
    step2.classList.add("hidden");
    step3.classList.remove("hidden");
  } else {
    error2.textContent = "Invalid OTP. Please try again.";
  }
});

// Step 3: Reset Password
passwordForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!passwordRegex.test(password)) {
    error3.textContent =
      "Password must have 8+ chars, one capital letter, one number, and one symbol.";
    return;
  }
  if (password !== confirmPassword) {
    error3.textContent = "Passwords do not match.";
    return;
  }

  error3.textContent = "";
  alert("Password successfully reset! Redirecting to dashboard...");
  window.location.href = "dashboard.html";
});

// Resend OTP
document.getElementById("resendOtp").addEventListener("click", () => {
  alert("Resend OTP clicked (backend placeholder)");
});
