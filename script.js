document.getElementById("year").textContent = new Date().getFullYear();

const form = document.querySelector(".contact-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  alert(
    "Thanks for reaching out to Debug Pro. We'll get back to you within 2 business hours."
  );
  form.reset();
});
