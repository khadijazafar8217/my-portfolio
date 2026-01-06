 document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Page reload stop

  // ===== GET INPUT VALUES =====
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // ===== SIMPLE VALIDATION =====
  if (!name || !email || !message) {
    alert("Please fill all fields!");
    return;
  }

  // ===== FETCH API TO BACKEND =====
  fetch("http://localhost:5000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message); // Success message
    form.reset();        // Reset form fields
  })
  .catch(err => {
    console.error("Error:", err);
    alert("Server error! Please try again later.");
  });
});