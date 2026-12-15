// Contact form logic, kept free of React/EmailJS so it can be unit tested.

export const CONTACT_EMAIL = "iashishishere@gmail.com";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

const ENV_KEYS = [
  "VITE_EMAILJS_SERVICE_ID",
  "VITE_EMAILJS_TEMPLATE_ID",
  "VITE_EMAILJS_PUBLIC_KEY",
];

const clean = (value) => (typeof value === "string" ? value.trim() : "");

export function validateContactForm({ name, email, message }) {
  const errors = {};

  if (!clean(name)) errors.name = "Please tell me your name.";

  if (!clean(email)) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(clean(email))) errors.email = "That email address doesn't look right.";

  if (clean(message).length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters.`;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function getEmailConfig(env) {
  const missing = ENV_KEYS.filter((key) => !clean(env?.[key]));
  if (missing.length) return { configured: false, missing };

  return {
    configured: true,
    serviceId: clean(env.VITE_EMAILJS_SERVICE_ID),
    templateId: clean(env.VITE_EMAILJS_TEMPLATE_ID),
    publicKey: clean(env.VITE_EMAILJS_PUBLIC_KEY),
  };
}

export function buildTemplateParams({ name, email, message }) {
  return {
    from_name: clean(name),
    from_email: clean(email),
    reply_to: clean(email),
    message: clean(message),
    to_name: "Ashish Singh",
    to_email: CONTACT_EMAIL,
  };
}

const STATUS_MESSAGES = {
  sent: { tone: "success", text: "Thanks! Your message is on its way. I'll get back to you soon." },
  error: { tone: "error", text: "Couldn't send right now. Email me directly at" },
  unconfigured: { tone: "error", text: "The form isn't set up yet. Email me directly at" },
};

// Message shown under the form for a status, or null when there is nothing to say.
export function statusMessage(status) {
  return STATUS_MESSAGES[status] ?? null;
}

// Editing the form clears a finished result so stale messages don't linger.
export function statusAfterEdit(status) {
  return status in STATUS_MESSAGES ? "idle" : status;
}
