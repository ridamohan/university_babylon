// Open and close the mobile navigation menu.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

// Display the current year in every footer.
document.querySelectorAll(".current-year").forEach(function (yearElement) {
  yearElement.textContent = new Date().getFullYear();
});

// Check the contact form and show a confirmation message.
// This demonstration does not send the message to an email server.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const visitorName = document.querySelector("#name").value.trim();
    const statusMessage = document.querySelector("#form-status");
    statusMessage.textContent = "Thank you, " + visitorName + ". Your form has been checked successfully.";
    contactForm.reset();
  });
}
