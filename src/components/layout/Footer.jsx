import { useState } from "react";
import { ArrowUpRight, ArrowUp, Copy, Check, Mail } from "lucide-react";
import BentoCard from "../ui/BentoCard";
import CircularStamp from "../ui/CircularStamp";
import { portfolioData } from "../../data/portfolioData";

export default function Footer({ onOpenContact }) {
  const { footer, profile } = portfolioData;
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <BentoCard
      as="footer"
      className="bg-gradient-to-br from-[#18033c] via-[#130231] to-[#0c0121] px-6 py-8 sm:px-10 sm:py-10"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#6c14f5]/25 blur-[95px]"
      />

      {/* Compact Split Main Row */}
      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.availability} • {profile.location}
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {footer.headlineStart}{" "}
            <span className="relative inline-block font-serif font-normal italic text-[#b94eff]">
              {footer.headlineAccent}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#6c14f5] to-[#b94eff]"
              />
            </span>
          </h2>

          {/* Interactive Actions: Contact Modal + Copy Email */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#6c14f5] to-[#a518f0] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#6c14f5]/25 transition hover:brightness-110"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/85 transition hover:border-[#a518f0] hover:bg-[#a518f0]/15 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-[#b94eff]" />
                  <span>{profile.email}</span>
                  <Copy className="h-3 w-3 opacity-60" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Compact Rotating Stamp + Back to Top */}
        <div className="flex items-center gap-4 self-start lg:self-center">
          <CircularStamp
            text="LET'S TALK • LET'S TALK • "
            icon="up-right"
            size={72}
            onClick={onOpenContact}
          />

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white/80 transition hover:-translate-y-0.5 hover:border-[#a518f0] hover:bg-[#a518f0]/20 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Slim Bottom Metadata Bar */}
      <div className="relative z-10 mt-7 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row">
        <p>
          © {year} {profile.brandName}. {footer.copyright}
        </p>

        <div className="flex items-center gap-5">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-white"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}