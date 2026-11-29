import { ArrowUpRight } from "lucide-react";
import Logo from "../ui/Logo";
import { portfolioData } from "../../data/portfolioData";

export default function Navbar({ onOpenContact }) {
  const { brandName, socials } = portfolioData.profile;

  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0">
      {/* Left: Matte Apple-Style Brand Logo */}
      <a
        href="#top"
        aria-label={`${brandName} — Home`}
        className="group inline-flex items-center transition-opacity duration-200 hover:opacity-90"
      >
        <Logo size={36} showText />
      </a>

      {/* Center: Social Links */}
      <nav
        aria-label="Social links"
        className="order-3 flex w-full items-center justify-center gap-5 pt-2 sm:order-2 sm:w-auto sm:gap-6 sm:pt-0"
      >
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 transition hover:text-white"
          >
            <span>{social.label}</span>
            <ArrowUpRight className="h-3 w-3 text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#b94eff]" />
          </a>
        ))}
      </nav>

      {/* Right: Let's Talk Pill Button */}
      <button
        type="button"
        onClick={onOpenContact}
        className="order-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-[#a518f0] hover:bg-[#a518f0]/20 sm:order-3"
      >
        <span>Let&apos;s talk</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </header>
  );
}