import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import {
  CONTACT_EMAIL,
  validateContactForm,
  getEmailConfig,
  buildTemplateParams,
  statusMessage,
  statusAfterEdit,
} from "../utils/contact";

const EMPTY_FORM = { name: "", email: "", message: "" };

const inputClass =
  "bg-tertiary py-4 px-6 placeholder:text-secondary/70 text-white rounded-lg outline-none border border-transparent focus:border-[#915EFF] font-medium transition-colors";

const MailLink = () => (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className='text-white underline underline-offset-4 decoration-[#915EFF] hover:decoration-white break-all'
  >
    {CONTACT_EMAIL}
  </a>
);

const Field = ({ id, label, error, children }) => (
  <div className='flex flex-col'>
    <label htmlFor={id} className='text-white font-medium mb-3'>
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role='alert' className='mt-2 text-sm text-red-400'>
        {error}
      </p>
    )}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  // idle | sending | sent | error | unconfigured
  const [status, setStatus] = useState("idle");

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus(statusAfterEdit);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const result = validateContactForm(form);
    setErrors(result.errors);
    if (!result.valid) return;

    const config = getEmailConfig(import.meta.env);
    if (!config.configured) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        config.serviceId,
        config.templateId,
        buildTemplateParams(form),
        config.publicKey
      );
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch (error) {
      console.error("Contact form send failed:", error);
      setStatus("error");
    }
  };

  const sending = status === "sending";
  const message = statusMessage(status);

  return (
    <div className='xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden'>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-6 sm:p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form onSubmit={handleSubmit} noValidate className='mt-10 flex flex-col gap-6'>
          <Field id='contact-name' label='Your name' error={errors.name}>
            <input
              id='contact-name'
              type='text'
              name='name'
              autoComplete='name'
              value={form.name}
              onChange={handleChange}
              placeholder='Jane Doe'
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={inputClass}
            />
          </Field>

          <Field id='contact-email' label='Your email' error={errors.email}>
            <input
              id='contact-email'
              type='email'
              name='email'
              autoComplete='email'
              inputMode='email'
              value={form.email}
              onChange={handleChange}
              placeholder='you@company.com'
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={inputClass}
            />
          </Field>

          <Field id='contact-message' label='Your message' error={errors.message}>
            <textarea
              id='contact-message'
              rows={6}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What would you like to talk about?'
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className={`${inputClass} resize-y`}
            />
          </Field>

          <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
            <button
              type='submit'
              disabled={sending}
              className='bg-[#915EFF] hover:bg-[#7c47f0] disabled:opacity-60 disabled:cursor-not-allowed py-3 px-8 rounded-xl outline-none w-full sm:w-fit text-white font-bold shadow-md shadow-primary transition-colors'
            >
              {sending ? "Sending…" : "Send message"}
            </button>

            <p aria-live="polite" className="text-sm">
              {message && (
                <span className={message.tone === "success" ? "text-green-400" : "text-red-400"}>
                  {message.text}
                  {message.tone === "error" && (
                    <>
                      {" "}
                      <MailLink />.
                    </>
                  )}
                </span>
              )}
            </p>
          </div>
        </form>

        <p className='mt-8 text-secondary text-sm'>
          Prefer email? <MailLink />
        </p>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[300px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
