import { useEffect, useState } from "react";
import { X, Copy, Check, Send, Mail, Phone } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";

export default function ContactModal({ isOpen, onClose }) {
  const { email, phone, brandName, availability } = portfolioData.profile;
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: "", senderEmail: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      if (field === "email") {
        window.location.href = `mailto:${email}`;
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || "a visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.senderEmail}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", senderEmail: "", message: "" });
      onClose();
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="relative w-full max-w-lg rounded-[28px] border border-white/15 bg-[#160336] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#a518f0]/40 bg-[#a518f0]/15 px-3 py-1 text-xs font-medium text-[#e4c2ff]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {availability} • Reply &lt; 24h
        </span>

        <h2
          id="contact-modal-title"
          className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Let&apos;s build something{" "}
          <span className="font-serif font-normal italic text-[#b94eff]">
            great
          </span>
        </h2>
        <p className="mt-2 text-sm text-white/70">
          Have a full-stack project, IT consulting need, or contract in mind?
          Reach out to {brandName} directly.
        </p>

        {/* Direct Copy Email & Phone */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <Mail className="h-4 w-4 shrink-0 text-[#b94eff]" />
              <span className="truncate text-sm font-medium text-white/90">
                {email}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(email, "email")}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white transition hover:border-[#a518f0] hover:bg-[#a518f0]/20"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {phone && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Phone className="h-4 w-4 shrink-0 text-[#b94eff]" />
                <span className="truncate text-sm font-medium text-white/90">
                  {phone}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(phone, "phone")}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white transition hover:border-[#a518f0] hover:bg-[#a518f0]/20"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Your Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#a518f0]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Your Email
              </label>
              <input
                type="email"
                required
                value={form.senderEmail}
                onChange={(e) =>
                  setForm({ ...form, senderEmail: e.target.value })
                }
                placeholder="john@example.com"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#a518f0]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Message
            </label>
            <textarea
              rows={3}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project, timelines, or consult details..."
              className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#a518f0]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6c14f5] to-[#a518f0] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6c14f5]/25 transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            {submitted ? "Opening your email app..." : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}