// PART E:  

const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(field, text) {
  const feedback = document.querySelector(`#${field.id}Feedback`);
  feedback.textContent = text;
  field.classList.add("is-invalid");
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const feedback = document.querySelector(`#${field.id}Feedback`);
  feedback.textContent = "";
  field.classList.remove("is-invalid");
  field.removeAttribute("aria-invalid");
}

function getError(field) {
  if (field === firstName) {
    if (firstName.value.trim() === "") {
      return "Please enter your first name.";
    }
  }
  if (field === email) {
    const value = email.value.trim();
    if (value === "") {
      return "Please enter your email address.";
    }
    if (!emailPattern.test(value)) {
      return "Please enter an email like name@example.com.";
    }
  }
  if (field === message) {
    const length = message.value.trim().length;
    if (length === 0) {
      return "Please write a message.";
    }
    if (length < 10) {
      return `Your message must be at least 10 characters (now ${length}).`;
    }
  }
  if (field === consent) {
    if (!consent.checked) {
      return "Please tick the box to agree to be contacted.";
    }
  }
  return "";
}

const fields = [firstName, email, message, consent];

function handleSubmit(event) {
  event.preventDefault();
  let firstInvalid = null;

  for (const field of fields) {
    const error = getError(field);
    if (error) {
      showError(field, error);
      if (!firstInvalid) {
        firstInvalid = field;
      }
    } else {
      clearError(field);
    }
  }

  if (firstInvalid) {
    confirmBox.classList.add("d-none");
    firstInvalid.focus();
    return;
  }

  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your message has been sent. We will reply soon.`;
  confirmBox.classList.add("alert", "theme-success");
  confirmBox.classList.remove("d-none");
  form.reset();
}
form.addEventListener("submit", handleSubmit);

function handleFix(event) {
  const field = event.target;
  if (field.classList.contains("is-invalid") && getError(field) === "") {
    clearError(field);
  }
}
for (const field of fields) {
  const eventName = field === consent ? "change" : "input";
  field.addEventListener(eventName, handleFix);
}
