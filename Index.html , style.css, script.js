<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Interactive Web Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Welcome to My Interactive Page 🚀</h1>
    <button id="themeToggle">🌙 Toggle Dark Mode</button>
  </header>

  <!-- Part 1: Event Handling Example -->
  <section>
    <h2>🎮 Counter Game</h2>
    <button id="increaseBtn">Increase</button>
    <button id="resetBtn">Reset</button>
    <p>Counter: <span id="counter">0</span></p>
  </section>

  <!-- Part 2: Interactive Element Example -->
  <section>
    <h2>📖 FAQ (Click to Toggle)</h2>
    <div class="faq-item">
      <h3 class="faq-question">What is JavaScript?</h3>
      <p class="faq-answer">JavaScript is a programming language that makes web pages interactive!</p>
    </div>
    <div class="faq-item">
      <h3 class="faq-question">Why use it?</h3>
      <p class="faq-answer">Because it makes websites dynamic, fun, and engaging!</p>
    </div>
  </section>

  <!-- Part 3: Form Validation -->
  <section>
    <h2>📋 Signup Form</h2>
    <form id="signupForm">
      <label>Name: <input type="text" id="name"></label>
      <span class="error" id="nameError"></span><br>

      <label>Email: <input type="text" id="email"></label>
      <span class="error" id="emailError"></span><br>

      <label>Password: <input type="password" id="password"></label>
      <span class="error" id="passwordError"></span><br>

      <button type="submit">Submit</button>
      <p id="formMessage"></p>
    </form>
  </section>

  <script src="script.js"></script>
</body>
</html>body {
  font-family: Arial, sans-serif;
  padding: 20px;
  background: #f4f4f4;
  transition: background 0.3s, color 0.3s;
}

body.dark {
  background: #121212;
  color: #f9f9f9;
}

header {
  margin-bottom: 20px;
}

button {
  padding: 8px 12px;
  margin: 5px;
  border-radius: 6px;
  cursor: pointer;
}

.faq-answer {
  display: none;
  margin-left: 10px;
}

.error {
  color: red;
  font-size: 12px;e
}// -----------------------------
// Part 1: Event Handling Example
// -----------------------------

// Dark/Light mode toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Counter Game
let count = 0;
const counter = document.getElementById("counter");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");

increaseBtn.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counter.textContent = count;
});

// -----------------------------
// Part 2: Interactive Elements
// -----------------------------

// FAQ Toggle
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

// -----------------------------
// Part 3: Form Validation
// -----------------------------

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop form from refreshing page
  let valid = true;

  // Name validation: must not be empty
  const name = document.getElementById("name").value.trim();
  const nameError = document.getElementById("nameError");
  if (name === "") {
    nameError.textContent = "Name is required";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Email validation: regex
  const email = document.getElementById("email").value.trim();
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.textContent = "Enter a valid email";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password validation: min 6 characters
  const password = document.getElementById("password").value;
  const passwordError = document.getElementById("passwordError");
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  // Final message
  const formMessage = document.getElementById("formMessage");
  if (valid) {
    formMessage.textContent = "✅ Form submitted successfully!";
    formMessage.style.color = "green";
    signupForm.reset();
  } else {
    formMessage.textContent = "❌ Please fix errors above.";
    formMessage.style.color = "red";
  }
});
