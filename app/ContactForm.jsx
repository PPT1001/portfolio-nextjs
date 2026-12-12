"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const messages = {
  sending: "Sending…",
  sent: "Message sent. I'll get back to you soon.",
  error: "Couldn't send that. Please try again or email me directly.",
};

const field =
  "w-full bg-transparent border-b border-smoke py-4 text-ivory placeholder:text-stone/50 outline-none transition-colors focus:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_4jpf04h", "template_b7ckbcb", form, {
        publicKey: process.env.NEXT_PUBLIC_EMAILJS_KEY,
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input name="user_name" required placeholder="Name" aria-label="Name" className={field} />
      <input name="user_email" type="email" required placeholder="Email" aria-label="Email" className={field} />
      <textarea name="message" required rows={5} placeholder="Message" aria-label="Message" className={`${field} resize-none`} />
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button type="submit" disabled={status === "sending"} className="bracket cursor-pointer disabled:opacity-50">
          Send message
        </button>
        <p aria-live="polite" className={`label ${status === "error" ? "text-accent" : "text-stone"}`}>
          {messages[status]}
        </p>
      </div>
    </form>
  );
}
