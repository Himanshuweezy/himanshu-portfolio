"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Link, Phone, Download, MapPin, Send } from "lucide-react";
import { personalInfo } from "@/lib/data";
import SectionTitle from "./ui/SectionTitle";
import ScrollReveal from "./ui/ScrollReveal";
import { ScrollRevealGroup, ScrollRevealItem } from "./ui/ScrollReveal";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fields, setFields] = useState({ name: "", email: "", query: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Mailto fallback — opens email client with pre-filled content
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.name}`);
    const body = encodeURIComponent(
      `Name: ${fields.name}\nEmail: ${fields.email}\n\nMessage:\n${fields.query}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus("sent");
      setFields({ name: "", email: "", query: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 500);
  };

  const inputStyle = {
    backgroundColor: "#0A0A0A",
    border: "1px solid #222",
    color: "#F5F5F5",
    borderRadius: "0.5rem",
    padding: "0.75rem 1rem",
    width: "100%",
    fontSize: "0.875rem",
    outline: "none",
    fontFamily: "var(--font-inter)",
    transition: "border-color 0.2s",
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#666" }}>
          Full Name
        </label>
        <input
          type="text"
          required
          value={fields.name}
          onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
          placeholder="Your name"
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,168,83,0.5)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
        />
      </div>

      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#666" }}>
          Email
        </label>
        <input
          type="email"
          required
          value={fields.email}
          onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
          placeholder="your@email.com"
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,168,83,0.5)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
        />
      </div>

      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: "#666" }}>
          Query / Message
        </label>
        <textarea
          required
          rows={5}
          value={fields.query}
          onChange={(e) => setFields((f) => ({ ...f, query: e.target.value }))}
          placeholder="Tell me about your project or challenge..."
          style={{ ...inputStyle, resize: "vertical" }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,168,83,0.5)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
        />
      </div>

      <motion.button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200"
        style={{
          backgroundColor: status === "sent" ? "#1A1A1A" : "#D4A853",
          color: status === "sent" ? "#D4A853" : "#0A0A0A",
          fontFamily: "var(--font-space-grotesk)",
          border: status === "sent" ? "1px solid rgba(212,168,83,0.3)" : "none",
          cursor: status === "sending" ? "wait" : "pointer",
        }}
        whileHover={status === "idle" ? { backgroundColor: "#E8C97A" } : {}}
        whileTap={{ scale: 0.98 }}
      >
        {status === "idle" && (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
        {status === "sending" && "Opening email client…"}
        {status === "sent" && "✓ Message ready to send"}
        {status === "error" && "Try again"}
      </motion.button>

      <p className="text-xs text-center" style={{ color: "#444" }}>
        Opens your email client with the message pre-filled.
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight"
            style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
          >
            Let&apos;s Build Something{" "}
            <span style={{ color: "#D4A853" }}>Valuable Together</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-base mb-16 max-w-xl" style={{ color: "#A0A0A0" }}>
            If you have a complex business problem that needs a thoughtful and effective digital solution, I would love to hear from you.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — contact info */}
          <ScrollRevealGroup className="space-y-6">
            <ScrollRevealItem>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                style={{ backgroundColor: "#141414", border: "1px solid #1E1E1E" }}
                whileHover={{ borderColor: "rgba(212,168,83,0.3)", y: -2 }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                >
                  <Mail size={16} style={{ color: "#D4A853" }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "#666" }}>Email</p>
                  <p className="text-sm font-medium" style={{ color: "#F5F5F5" }}>
                    {personalInfo.email}
                  </p>
                </div>
              </motion.a>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                style={{ backgroundColor: "#141414", border: "1px solid #1E1E1E" }}
                whileHover={{ borderColor: "rgba(212,168,83,0.3)", y: -2 }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                >
                  <Link size={16} style={{ color: "#D4A853" }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "#666" }}>LinkedIn</p>
                  <p className="text-sm font-medium" style={{ color: "#F5F5F5" }}>
                    himanshu-acharya-168518135
                  </p>
                </div>
              </motion.a>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <motion.a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                style={{ backgroundColor: "#141414", border: "1px solid #1E1E1E" }}
                whileHover={{ borderColor: "rgba(212,168,83,0.3)", y: -2 }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(212,168,83,0.1)" }}
                >
                  <Phone size={16} style={{ color: "#D4A853" }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "#666" }}>Phone</p>
                  <p className="text-sm font-medium" style={{ color: "#F5F5F5" }}>
                    {personalInfo.phone}
                  </p>
                </div>
              </motion.a>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <div className="flex items-center gap-2 px-1">
                <MapPin size={13} style={{ color: "#666" }} />
                <span className="text-sm" style={{ color: "#666" }}>
                  {personalInfo.location}
                </span>
              </div>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <a
                href="/cv"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200"
                style={{
                  backgroundColor: "#D4A853",
                  color: "#0A0A0A",
                  fontFamily: "var(--font-space-grotesk)",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#E8C97A")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#D4A853")}
              >
                <Download size={15} />
                View CV
              </a>
            </ScrollRevealItem>
          </ScrollRevealGroup>

          {/* Right — contact form */}
          <ScrollReveal delay={0.15}>
            <div
              className="rounded-xl p-7"
              style={{ backgroundColor: "#141414", border: "1px solid #1E1E1E" }}
            >
              <h3
                className="text-base font-semibold mb-6"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
              >
                Send a message
              </h3>
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 text-center" style={{ borderTop: "1px solid #1A1A1A" }}>
        <p className="text-xs" style={{ color: "#444" }}>
          © 2026 Himanshu Acharya. Built with purpose.
        </p>
      </div>
    </section>
  );
}
