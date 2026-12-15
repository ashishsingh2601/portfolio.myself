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
