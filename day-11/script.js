document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  // Full Name
  const name = document.getElementById("fullname").value.trim();
  if (name === "") {
    showError("fullnameError", "Full name is required");
    isValid = false;
  } else {
    hideError("fullnameError");
  }

  // Email
  const email = document.getElementById("email").value.trim();
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailRegex.test(email)) {
    showError("emailError", "Enter a valid email");
    isValid = false;
  } else {
    hideError("emailError");
  }

  // Password
  const password = document.getElementById("password").value;
  const passwordRegex = /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    showError("passwordError", "Minimum 8 characters, at least 1 letter & 1 number");
    isValid = false;
  } else {
    hideError("passwordError");
  }

  // Phone
  const phone = document.getElementById("phone").value.trim();
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    showError("phoneError", "Enter a valid 10-digit number");
    isValid = false;
  } else {
    hideError("phoneError");
  }

  // Terms
  const terms = document.getElementById("terms");
  if (!terms.checked) {
    showError("termsError", "You must agree to the terms");
    isValid = false;
  } else {
    hideError("termsError");
  }

  // If all valid
  if (isValid) {
    document.getElementById("successMessage").textContent = "Successfully Registered!";
    document.getElementById("successMessage").style.display = "block";
    this.reset();
  }
});

// Show/Hide password
document.getElementById("togglePassword").addEventListener("click", () => {
  const password = document.getElementById("password");
  const type = password.type === "password" ? "text" : "password";
  password.type = type;
  document.getElementById("togglePassword").textContent = type === "password" ? "Show" : "Hide";
});

// Utility functions
function showError(id, message) {
  const el = document.getElementById(id);
  el.textContent = message;
  el.style.display = "block";
}

function hideError(id) {
  const el = document.getElementById(id);
  el.textContent = "";
  el.style.display="none";
}