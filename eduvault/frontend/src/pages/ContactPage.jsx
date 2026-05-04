import React from "react";
import { Mail, Github, Twitter, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white">Contact Us</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Have questions, bugs, or feedback? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Email */}
        <a
          href="mailto:support@eduvault.app"
          className="card rounded-xl p-6 flex items-start gap-4 animate-fade-in-up stagger-1 no-underline group"
          style={{ textDecoration: "none" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}>
            <Mail size={22} style={{ color: "var(--accent-bright)" }} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-1">Email Support</h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              support@eduvault.app
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              We respond within 24 hours on business days.
            </p>
          </div>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/your-repo/eduvault"
          target="_blank"
          rel="noreferrer"
          className="card rounded-xl p-6 flex items-start gap-4 animate-fade-in-up stagger-2 no-underline"
          style={{ textDecoration: "none" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <Github size={22} style={{ color: "#10b981" }} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-1">GitHub Issues</h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              github.com/your-repo/eduvault
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              Report bugs or request features via GitHub Issues.
            </p>
          </div>
        </a>

        {/* Twitter */}
        <a
          href="https://twitter.com/eduvaultapp"
          target="_blank"
          rel="noreferrer"
          className="card rounded-xl p-6 flex items-start gap-4 animate-fade-in-up stagger-3 no-underline"
          style={{ textDecoration: "none" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.3)" }}>
            <Twitter size={22} style={{ color: "#06b6d4" }} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-1">Twitter / X</h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              @eduvaultapp
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              Follow for updates, tips, and announcements.
            </p>
          </div>
        </a>

        {/* Feedback */}
        <a
          href="mailto:feedback@eduvault.app?subject=EduVault Feedback"
          className="card rounded-xl p-6 flex items-start gap-4 animate-fade-in-up stagger-4 no-underline"
          style={{ textDecoration: "none" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(236,72,153,0.15)", border: "1px solid rgba(236,72,153,0.3)" }}>
            <MessageSquare size={22} style={{ color: "#ec4899" }} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-1">Send Feedback</h3>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              feedback@eduvault.app
            </p>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              Ideas, suggestions, or general feedback welcome!
            </p>
          </div>
        </a>
      </div>

      {/* Quick contact form via mailto */}
      <div className="card rounded-xl p-6 animate-fade-in-up stagger-4">
        <h2 className="font-display font-semibold text-white mb-4">Quick Message</h2>
        <div className="space-y-3">
          <input className="input-field" id="contact-subject" placeholder="Subject" />
          <textarea
            className="input-field resize-none"
            rows={4}
            id="contact-body"
            placeholder="Your message…"
          />
          <button
            className="btn-primary"
            onClick={() => {
              const subject = document.getElementById("contact-subject").value;
              const body = document.getElementById("contact-body").value;
              window.location.href = `mailto:support@eduvault.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            }}>
            <Mail size={14} /> Open in Mail App
          </button>
        </div>
      </div>
    </div>
  );
}
