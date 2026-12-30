// Get the contact form
const contactForm = document.getElementById("contactForm");

// Get the feedback message element
const formMessage = document.getElementById("formMessage");

// Listen for form submission
contactForm.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // Get the values entered by the user
  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  // Check if all fields are filled
  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all fields.";

    formMessage.style.color = "red";

    return;
  }

  // Display successful submission message
  formMessage.textContent =
    "Thank you, " + name + "! Your message has been submitted successfully.";

  formMessage.style.color = "green";

  // Clear the form fields
  contactForm.reset();
});