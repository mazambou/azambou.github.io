const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");
if (form && statusMessage) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    statusMessage.textContent =
      "Your email application is opening. Review your message before sending it.";
    window.location.href = `mailto:mazambou@gmail.com?subject=${subject}&body=${body}`;
  });
}
