// Small enhancement: update the year and demonstrate accessible form feedback.
document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    status.textContent = "Thank you! Your form has been checked. Connect this form to a backend to send messages.";
    contactForm.reset();
  });
}
