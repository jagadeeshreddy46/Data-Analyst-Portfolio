/* contact.js — client-side validation + mailto fallback.
   For real in-page sending, wire up EmailJS — see README section 10. */

function setFieldError(input, message) {
  const field = input.closest(".form-field");
  const errorEl = field.querySelector(".field-error");
  field.classList.toggle("invalid", Boolean(message));
  if (errorEl) errorEl.textContent = message || "";
}

function validateField(input) {
  const value = input.value.trim();
  let message = "";

  if (!value) {
    message = "This field is required.";
  } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = "Please enter a valid email address.";
  } else if (input.id === "cfMessage" && value.length < 10) {
    message = "Message should be at least 10 characters.";
  }

  setFieldError(input, message);
  return !message;
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const status = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  const fields = ["cfName", "cfEmail", "cfSubject", "cfMessage"].map((id) =>
    document.getElementById(id)
  );

  fields.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".form-field").classList.contains("invalid")) {
        validateField(input);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";

    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      status.textContent = "Please fix the highlighted fields and try again.";
      status.classList.add("error");
      return;
    }

    // mailto fallback — opens the visitor's email client with the message prefilled.
    const name = fields[0].value.trim();
    const email = fields[1].value.trim();
    const subject = fields[2].value.trim();
    const message = fields[3].value.trim();
    const body = `Hi Jagadeeswarreddy,\n\n${message}\n\n— ${name}\nReply to: ${email}`;
    const mailto = `mailto:mekalajagadeeswarreddy@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    status.textContent =
      "Your email client is opening with the message pre-filled. Please press send there — nothing is sent from this page directly.";
    status.classList.add("success");
    submitBtn.disabled = true;
    setTimeout(() => (submitBtn.disabled = false), 4000);
  });
}
