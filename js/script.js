// التحقق من نموذج الاتصال
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
      document.getElementById("result").textContent = "يرجى ملء جميع الحقول.";
    } else {
      document.getElementById("result").textContent = "تم التحقق من المعلومات بنجاح.";
      form.reset();
    }
  });
}
