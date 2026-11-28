"use client";

import { useId, useState } from "react";
import buttonStyles from "@/components/ui/Button/Button.module.css";
import styles from "./ContactForm.module.css";

export default function ContactForm({ lang, origin, labels }) {
  const id = useId();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, origin, lang, url: window.location.href }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor={`${id}-email`}>{labels.email}</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className={styles.input} />
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-message`}>{labels.message}</label>
        <textarea id={`${id}-message`} name="message" required rows={6} className={`${styles.input} ${styles.textarea}`} />
      </div>

      {/* Honeypot anti-spam: invisible para personas */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={buttonStyles.group}>
        <button
          type="submit"
          className={`${buttonStyles.button} ${buttonStyles.primary}`}
          disabled={status === "sending"}
        >
          {status === "sending" ? labels.sending : labels.button}
        </button>
      </div>

      <p className={styles.status} role="status" aria-live="polite">
        {status === "success" && labels.success}
        {status === "error" && labels.error}
      </p>
    </form>
  );
}
