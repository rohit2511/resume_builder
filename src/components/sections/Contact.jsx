import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import GlassCard from "../ui/GlassCard.jsx";
import GlowButton from "../ui/GlowButton.jsx";
import { profile } from "../../data/portfolio.js";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.state === "loading") return;
    setStatus({ state: "loading", message: "" });

    try {
      await emailjs.send(
        "your_service_id",
        "your_template_id",
        {
          from_name: form.name,
          reply_to: form.email,
          subject: form.subject,
          message: form.message
        },
        "your_public_key"
      );
      setStatus({ state: "success", message: "Message sent successfully." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({
        state: "error",
        message: "Failed to send. Please try again or email directly."
      });
    }
  };

  return (
    <section
      id="contact"
      className="section relative py-20 sm:py-24 lg:py-28"
      aria-label="Contact"
    >
      <div className="mx-auto w-[min(1120px,100%-1.75rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-accent text-xs uppercase tracking-[0.26em] text-[var(--neon-cyan)]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-2xl text-[var(--text-primary)] sm:text-3xl">
              Let&apos;s discuss{" "}
              <span className="text-[var(--neon-cyan)]">data platforms, DevOps, or ML systems</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-[0.8rem]">
            Share a brief about your stack and challenges—Rohit can help architect solutions from
            pipeline orchestration to semantic search and automation.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <GlassCard className="p-5 sm:p-6 lg:p-7">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[var(--text-secondary)]" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-[rgba(0,245,255,0.3)] bg-[rgba(5,5,16,0.95)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none ring-0 transition-shadow focus:shadow-[0_0_16px_rgba(0,245,255,0.8)]"
                    aria-label="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)]" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-[rgba(0,245,255,0.3)] bg-[rgba(5,5,16,0.95)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none ring-0 transition-shadow focus:shadow-[0_0_16px_rgba(0,245,255,0.8)]"
                    aria-label="Your email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)]" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-[rgba(0,245,255,0.3)] bg-[rgba(5,5,16,0.95)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none ring-0 transition-shadow focus:shadow-[0_0_16px_rgba(0,245,255,0.8)]"
                  aria-label="Subject"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--text-secondary)]" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full resize-none rounded-lg border border-[rgba(0,245,255,0.3)] bg-[rgba(5,5,16,0.95)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none ring-0 transition-shadow focus:shadow-[0_0_16px_rgba(0,245,255,0.8)]"
                  aria-label="Message"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <GlowButton
                  className="cursor-hover"
                  type="submit"
                  aria-label="Send message"
                  disabled={status.state === "loading"}
                >
                  {status.state === "loading" ? "Sending..." : "Send Message"}
                </GlowButton>
                {status.message && (
                  <p
                    className={`text-[0.7rem] ${
                      status.state === "error"
                        ? "text-red-400"
                        : "text-[var(--neon-green)]"
                    }`}
                    aria-live="polite"
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </GlassCard>

          <GlassCard className="p-5 sm:p-6 lg:p-7">
            <p className="font-accent text-[0.7rem] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              Direct Contact
            </p>
            <div className="mt-3 space-y-3 text-xs text-[var(--text-secondary)]">
              <div>
                <p className="text-[var(--text-primary)]">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="cursor-hover text-[var(--neon-cyan)] underline-offset-2 hover:underline"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="text-[var(--text-primary)]">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="cursor-hover text-[var(--neon-cyan)] underline-offset-2 hover:underline"
                >
                  {profile.phone}
                </a>
              </div>
              <div>
                <p className="text-[var(--text-primary)]">LinkedIn</p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-hover text-[var(--neon-cyan)] underline-offset-2 hover:underline"
                >
                  View profile
                </a>
              </div>
            </div>
            <div className="mt-5 border-t border-[rgba(0,245,255,0.2)] pt-4 text-[0.7rem] text-[var(--text-secondary)]">
              <p>
                Open to senior engineering roles focused on data platforms, cloud-native systems,
                DevOps, and ML-powered infrastructure in Austin, TX and remote-friendly teams.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;

