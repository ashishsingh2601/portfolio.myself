import { describe, it, expect } from "vitest";
import {
  CONTACT_EMAIL,
  validateContactForm,
  getEmailConfig,
  buildTemplateParams,
  statusMessage,
  statusAfterEdit,
} from "./contact";

const valid = { name: "Jo", email: "jo@x.io", message: "Hello there, Ashish!" };

describe("validateContactForm", () => {
  it("flags every field when all are empty", () => {
    const { valid: ok, errors } = validateContactForm({ name: "", email: "", message: "" });
    expect(ok).toBe(false);
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("treats a whitespace-only name as missing", () => {
    expect(validateContactForm({ ...valid, name: "   " }).errors.name).toBeTruthy();
  });

  it("rejects a malformed email", () => {
    expect(validateContactForm({ ...valid, email: "not-an-email" }).errors.email).toBeTruthy();
  });

  it("accepts a short but well-formed email", () => {
    expect(validateContactForm({ ...valid, email: "a@b.co" }).errors.email).toBeUndefined();
  });

  it("rejects a message under 10 characters after trimming", () => {
    expect(validateContactForm({ ...valid, message: "   hi there  " }).errors.message).toBeTruthy();
  });

  it("passes a complete, valid form", () => {
    expect(validateContactForm(valid)).toEqual({ valid: true, errors: {} });
  });
});

describe("getEmailConfig", () => {
  it("reports all three keys missing when env is empty", () => {
    expect(getEmailConfig({})).toEqual({
      configured: false,
      missing: ["VITE_EMAILJS_SERVICE_ID", "VITE_EMAILJS_TEMPLATE_ID", "VITE_EMAILJS_PUBLIC_KEY"],
    });
  });

  it("treats blank values as missing", () => {
    const cfg = getEmailConfig({
      VITE_EMAILJS_SERVICE_ID: "s",
      VITE_EMAILJS_TEMPLATE_ID: "  ",
      VITE_EMAILJS_PUBLIC_KEY: "p",
    });
    expect(cfg).toEqual({ configured: false, missing: ["VITE_EMAILJS_TEMPLATE_ID"] });
  });

  it("returns the ids when all three are set", () => {
    expect(
      getEmailConfig({
        VITE_EMAILJS_SERVICE_ID: "s",
        VITE_EMAILJS_TEMPLATE_ID: "t",
        VITE_EMAILJS_PUBLIC_KEY: "p",
      })
    ).toEqual({ configured: true, serviceId: "s", templateId: "t", publicKey: "p" });
  });
});

describe("buildTemplateParams", () => {
  it("trims input, sets reply_to, and addresses the new inbox", () => {
    expect(
      buildTemplateParams({ name: " Jo ", email: " jo@x.io ", message: " hi there friend " })
    ).toEqual({
      from_name: "Jo",
      from_email: "jo@x.io",
      reply_to: "jo@x.io",
      message: "hi there friend",
      to_name: "Ashish Singh",
      to_email: CONTACT_EMAIL,
    });
  });
});

describe("CONTACT_EMAIL", () => {
  it("is the inbox from the spec", () => {
    expect(CONTACT_EMAIL).toBe("iashishishere@gmail.com");
  });
});

describe("statusMessage", () => {
  it("returns nothing while idle or sending", () => {
    expect(statusMessage("idle")).toBeNull();
    expect(statusMessage("sending")).toBeNull();
  });

  it("says the form is not set up when keys are missing, not that sending failed", () => {
    expect(statusMessage("unconfigured")).toEqual({
      tone: "error",
      text: "The form isn't set up yet. Email me directly at",
    });
  });

  it("reports a real send failure", () => {
    expect(statusMessage("error")).toEqual({
      tone: "error",
      text: "Couldn't send right now. Email me directly at",
    });
  });

  it("confirms a sent message", () => {
    expect(statusMessage("sent")).toEqual({
      tone: "success",
      text: "Thanks! Your message is on its way. I'll get back to you soon.",
    });
  });
});

describe("statusAfterEdit", () => {
  it("clears a finished result once the visitor edits again", () => {
    expect(statusAfterEdit("sent")).toBe("idle");
    expect(statusAfterEdit("error")).toBe("idle");
    expect(statusAfterEdit("unconfigured")).toBe("idle");
  });

  it("leaves idle and sending alone", () => {
    expect(statusAfterEdit("idle")).toBe("idle");
    expect(statusAfterEdit("sending")).toBe("sending");
  });
});
